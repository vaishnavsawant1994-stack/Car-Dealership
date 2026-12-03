import 'dotenv/config'

import { spawnSync } from 'node:child_process'
import { stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { basename, relative, resolve, sep } from 'node:path'
import { Pool } from 'pg'
import { assertAllowedDatabaseUrl } from '../lib/config/isolation'

const sourceDatabaseName = 'car_dealership_test'
const restoreDatabaseName = 'car_dealership_test_restore'
const connectionString = process.env.DATABASE_URL

if (process.env.CI !== 'true' || process.env.APP_ENV !== 'test' || process.env.NODE_ENV !== 'test' || !connectionString) {
  throw new Error('Database backup/restore verification is restricted to the isolated CI test environment.')
}
const sourceConnectionString = connectionString

assertAllowedDatabaseUrl(sourceConnectionString, 'CI backup source')
const sourceUrl = new URL(sourceConnectionString)
if (!['localhost', '127.0.0.1', '::1'].includes(sourceUrl.hostname) ||
    decodeURIComponent(sourceUrl.pathname.slice(1)) !== sourceDatabaseName) {
  throw new Error('Backup source must be car_dealership_test on loopback.')
}

const restoreUrl = new URL(sourceUrl)
restoreUrl.pathname = `/${restoreDatabaseName}`
assertAllowedDatabaseUrl(restoreUrl.toString(), 'CI restore target')

const runnerTemp = process.env.RUNNER_TEMP ? resolve(process.env.RUNNER_TEMP) : resolve(tmpdir())
const backupPath = resolve(process.argv[2] || resolve(runnerTemp, `car-dealership-${process.pid}.dump`))
const relativeBackupPath = relative(runnerTemp, backupPath)
if (!relativeBackupPath || relativeBackupPath.startsWith(`..${sep}`) || relativeBackupPath === '..') {
  throw new Error('CI backup output must remain inside the ephemeral runner temp directory.')
}
const containerBackupPath = `/backup/${basename(backupPath)}`

function runPostgresTool(program: 'pg_dump' | 'pg_restore', args: string[]): void {
  const result = spawnSync('docker', [
    'run', '--rm', '--network', 'host',
    '--env', `PGPASSWORD=${decodeURIComponent(sourceUrl.password)}`,
    '--volume', `${runnerTemp}:/backup`,
    'postgres:16', program,
    '--host', '127.0.0.1', '--port', sourceUrl.port || '5432',
    '--username', decodeURIComponent(sourceUrl.username),
    ...args,
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
  if (result.error || result.status !== 0) {
    throw new Error(`PostgreSQL 16 ${program} container failed with exit code ${result.status ?? 'unknown'}.`)
  }
}

async function getPublicTableCounts(databaseUrl: string): Promise<Record<string, string>> {
  const pool = new Pool({ connectionString: databaseUrl, max: 1, connectionTimeoutMillis: 10_000 })
  try {
    const tableRows = await pool.query<{ table_name: string }>(
      `SELECT table_name
       FROM information_schema.tables
       WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
       ORDER BY table_name`,
    )
    const counts: Record<string, string> = {}
    for (const { table_name } of tableRows.rows) {
      const quotedTableName = `"${table_name.replaceAll('"', '""')}"`
      const result = await pool.query<{ count: string }>(`SELECT count(*)::text AS count FROM public.${quotedTableName}`)
      counts[table_name] = result.rows[0]?.count ?? '0'
    }
    return counts
  } finally {
    await pool.end()
  }
}

async function verifyBackupRestore(): Promise<void> {
  const adminPool = new Pool({ connectionString: sourceConnectionString, max: 1, connectionTimeoutMillis: 10_000 })
  try {
    await adminPool.query(`CREATE DATABASE "${restoreDatabaseName}" TEMPLATE template0`)
  } finally {
    await adminPool.end()
  }

  runPostgresTool('pg_dump', [
    '--format=custom', '--no-owner', '--no-privileges', '--file', containerBackupPath,
    '--dbname', sourceDatabaseName,
  ])
  const backup = await stat(backupPath)
  if (backup.size === 0) throw new Error('The custom-format backup file is empty.')

  runPostgresTool('pg_restore', [
    '--exit-on-error', '--no-owner', '--no-privileges', '--dbname', restoreDatabaseName, containerBackupPath,
  ])

  const [sourceCounts, restoredCounts] = await Promise.all([
    getPublicTableCounts(sourceConnectionString),
    getPublicTableCounts(restoreUrl.toString()),
  ])
  if (JSON.stringify(sourceCounts) !== JSON.stringify(restoredCounts)) {
    throw new Error('Restored public table row counts do not match the source backup.')
  }

  const migrationCount = sourceCounts._prisma_migrations
  if (!migrationCount || migrationCount === '0') {
    throw new Error('The isolated source database has no applied Prisma migration history.')
  }

  const totalRows = Object.values(sourceCounts).reduce((total, count) => total + BigInt(count), 0n)
  console.info(`Isolated PostgreSQL backup/restore verified: ${Object.keys(sourceCounts).length} tables, ${totalRows} rows, ${migrationCount} Prisma migrations.`)
}

verifyBackupRestore().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Isolated PostgreSQL backup/restore verification failed.')
  process.exitCode = 1
})

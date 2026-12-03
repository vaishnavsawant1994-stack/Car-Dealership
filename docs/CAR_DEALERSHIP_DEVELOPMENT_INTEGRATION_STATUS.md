# Car Dealership development integration status

Phases P6–P20 and the follow-up engineering changes are integrated in dependency order on `integration/phase1-phase5-development`. Aggregate PR #38 remains open to `main`; no application migration or deployment has been applied to protected staging or production.

## Verified engineering evidence

- The candidate has exact-head CI for isolated PostgreSQL migration/seed, lint, TypeScript, tests, production build, and browser acceptance.
- Migration hardening PRs #67 and #68 passed exact-head quality and full-history secret scan checks. The preflight now runs before the P1-05 showroom ownership backfill and stops on ambiguous active-primary state; the follow-up unique index enforces the invariant.
- P6–P20 feature PRs #39–#52 and follow-up showroom, dependency-security, secret-scanning, database-isolation, and documentation PRs are integrated. See [the P6–P20 release ledger](CAR_DEALERSHIP_P6-P20_RELEASE_LEDGER.md) and [production readiness](PRODUCTION_READINESS.md) for phase evidence and release boundaries.
- Vercel staging remains SSO-protected. The latest staging deployment is still the earlier main build; no candidate deployment has been created.

## F: worktree reconciliation

- F: main is clean on `codex/remove-seeded-password-default` at `7d79a05`.
- F: P1-05 is clean on `codex/p1-05-role-access-matrix` at `719a111`; functional source commit `2232201` is integrated.
- Both worktrees and the local database were inspected read-only and left unchanged.

## Remaining before release

- Validate Prisma migration-engine history against a confirmed isolated preview runtime.
- Recover the staging administrator through the private recovery path.
- Verify image storage against an isolated provider account and complete backup/restore, monitoring, and rollback evidence.
- Complete protected staging browser, responsive, and role acceptance while preserving SSO.
- Obtain explicit owner release acceptance before staging migration, production deployment, or a client-facing demo.


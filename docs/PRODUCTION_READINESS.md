# Production readiness

**State: development integration candidate; not approved for staging migration, production release, or a public client demo.** Aggregate PR #38 remains open to `main`. Phase work P6–P20 and follow-up engineering PRs #59, #60, #63–#69 are in the development integration. The repository remains public at the owner's direction. No app migration or deployment has been made to protected staging or production.

## Implemented product work

- Responsive public inventory and vehicle pages, customer and staff applications, authentication, admin operations, and role/showroom policy foundations.
- Internal deal lifecycle, finance worksheets and non-tax invoice drafts, disabled-by-default deterministic payment simulation, delivery preparation, workshop, parts inventory, and after-sales tasks.
- Verified customer purchase status, audited consent withdrawal, and manual data-rights request intake. Marketing signup and campaign delivery remain disabled.
- Showroom-scoped operational metrics exclude customer PII and financial amounts.
- Image processing and retryable cleanup for local/S3 adapters are implemented. Provider behavior has not yet been verified against an isolated storage account.
- Current aggregate PR #38 head `2264065800338a3c848306f69f4705b52f221053` passed exact-head CI, including isolated PostgreSQL migration/seed, lint, type-check, tests, production build, and browser acceptance: [run 47091026026](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47091026026). The exact-head full-history secret scan passed: [run 47091025468](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47091025468).
- P1-05 migration safety is hardened: PR #68 preflights ambiguous active primary showrooms before the legacy ownership backfill, and PR #67 enforces the single-active-primary invariant at the database level. Both are merged into the development integration and validated by isolated CI.
- Follow-up PR #71 adds a disposable CI backup/restore drill; exact-head run [47097849215](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47097849215) passed. It restores a seeded test database and verifies table row counts and Prisma history. This does not replace an operational staging restore drill.

## F: checkout and P1-05 reconciliation

- The F: main checkout is clean on `codex/remove-seeded-password-default` at `7d79a05`; its seeded-password-removal commit is in the integrated history.
- The separate P1-05 checkout is clean on `codex/p1-05-role-access-matrix` at `719a111`. Functional source commit `2232201` is integrated; the latest local commit only updates documentation.
- Both F: worktrees and the local database were inspected read-only and left unchanged. Integrated role and showroom UI has since expanded, so older local UI was not copied over current code.

## Remaining before release

- Validate Prisma migration-engine history on a confirmed isolated preview runtime. The protected preview project has no deployment and the fresh isolated database branch is empty; no hosted migration has been run.
- Recover the staging administrator through the private recovery path.
- Configure isolated storage credentials and verify image upload, variants, cleanup, access policy, scanning, retention, and backup against an isolated storage account.
- Produce operational backup/restore, monitoring, and rollback evidence; CI-only backup/restore coverage is now available in PR #71.
- Complete protected staging browser, responsive, and role acceptance while preserving SSO.
- Obtain explicit owner release acceptance before any staging migration, production deployment, or client-facing demo.

Live payment capture and external messaging remain unavailable in this development candidate. No production readiness is claimed.

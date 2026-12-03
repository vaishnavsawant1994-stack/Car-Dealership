# Production readiness

**State: development integration candidate; not approved for staging migration, production release, or a public client demo.** P7–P19 are merged into `integration/phase1-phase5-development`; aggregate PR #38 remains open to `main`. No production or existing protected staging configuration or database was changed.

## Implemented product work

- Existing public inventory and vehicle experience, responsive customer and staff applications, authentication, admin operations, and role/showroom policy foundations.
- Internal deal lifecycle, finance worksheets, deterministic sandbox payment simulation, delivery preparation, workshop, parts inventory, and after-sales tasks.
- Verified customer purchase status and audited channel consent controls. Marketing signup and campaign delivery remain disabled.
- Showroom-scoped operational counts that exclude customer PII and financial values; current filters follow linked showroom ownership through sales deal, inquiry, vehicle, delivery, and after-sales relationships.
- Image processing and cleanup for local/S3 adapters, with retryable database cleanup if object deletion fails. Provider behavior has not been verified against an isolated bucket.
- CI covers disposable PostgreSQL migration/seed, lint, type checks, tests, production build, and browser acceptance. These checks do not replace protected staging acceptance.

## Release gates

- [ ] Reconcile and verify the preserved F: P1-05 edits; the current session cannot access F:.
- [ ] Finish the broader resource, assignment, and derived-record showroom isolation audit. Follow-ups #53/#55 are integrated; P23 follow-up #59 remains open.
- [ ] Complete historical credential scanning and remediate confirmed exposures (PR #60).
- [ ] Complete secure staging administrator recovery through private masked input.
- [ ] Validate image upload/storage/variants/cleanup against an isolated S3-compatible account with approved credentials.
- [ ] Validate Prisma migration-engine bookkeeping against a confirmed isolated preview runtime. The current preview database URL points to an empty branch; the SQL validation child is not a runtime target.
- [ ] Complete protected desktop/mobile/browser/role acceptance while preserving Vercel SSO.
- [ ] Complete backup/restore, monitoring, and tested rollback evidence.
- [ ] Obtain explicit release acceptance before staging migration, production deployment, or public demo.

Live payment capture, external messaging, newsletter delivery, and production migrations remain unavailable in the development integration. See [CAR_DEALERSHIP_P6-P20_RELEASE_LEDGER.md](CAR_DEALERSHIP_P6-P20_RELEASE_LEDGER.md) for phase evidence and current boundaries.

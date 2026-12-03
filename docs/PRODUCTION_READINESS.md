# Production readiness

**State: development integration candidate; not approved for staging migration, production release, or a public client demo.** P6–P20 and follow-up engineering changes are integrated on `integration/phase1-phase5-development` at `7776e196d4e679a2e2d250c5e253cd71f674185f`. Aggregate PR #38 remains open to `main`. No application changes, migrations, or deployments have been applied to production or protected staging.

## Implemented product work

- Existing public inventory and vehicle experience, responsive customer and staff applications, authentication, admin operations, and role/showroom policy foundations.
- Internal deal lifecycle, finance worksheets and invoice drafts, disabled-by-default deterministic payment simulation, delivery preparation, workshop, parts inventory, and after-sales tasks.
- Verified customer purchase status and audited channel consent controls. Marketing signup and campaign delivery remain disabled.
- Showroom-scoped operational counts that exclude customer PII and financial values; filters follow linked showroom ownership through sales deals, inquiries, vehicles, delivery, and after-sales relationships.
- Image processing and cleanup for local/S3 adapters, with retryable database cleanup when object deletion fails. Provider behavior has not been verified against an isolated bucket.
- CI covers disposable PostgreSQL migration/seed, lint, type checks, tests, production build, and browser acceptance. P20 exact-head run [47077407833](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47077407833) passed.
- Delivery/workshop operational write scope fix PR #59 is merged; its exact-head isolated PostgreSQL, lint, type-check, build, and browser checks passed in [46127706180](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46127706180).
- Patched Prisma's vulnerable Effect dependency PR #63 is merged. Exact-head CI [47078842553](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47078842553) passed with zero dependency audit findings.
- Full-history Gitleaks PR #60 is merged. Exact-head CI [47079762310](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47079762310) and history scan [47079762402](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47079762402) passed; the three exact test-data/environment-name fingerprints are narrowly suppressed.

## Remaining release gates

- [ ] Inspect and reconcile the preserved F: checkout and local database, including the owner's P1-05 edits. This session has no access to F:, and did not change it. The integrated repository includes P1-05 role/access matrix and showroom-scoped controls; local equivalence is unverified.
- [ ] Finish the production commercial database target configuration. PR #54 remains unmerged on `main`; commercial access must stay denied until the exact approved host/name, project identity, and owner launch acceptance are configured.
- [ ] Validate Prisma migration-engine history against a confirmed isolated preview runtime. The current preview database URL points to an empty branch; the SQL validation child lacks Prisma migration history and is not a runtime target.
- [ ] Recover the staging administrator through private masked input.
- [ ] Validate image upload, variants, cleanup, IAM, CDN, scanning, retention, and backup against an isolated S3-compatible account.
- [ ] Produce backup/restore, monitoring, and rollback evidence.
- [ ] Run protected staging browser, responsive, and role acceptance while preserving Vercel SSO.
- [ ] Obtain explicit owner release acceptance before staging migration, production deployment, or a client-facing demo.

Live payment capture, external messaging, newsletter delivery, and production migrations remain unavailable in the development integration. No release readiness is claimed. See [CAR_DEALERSHIP_P6-P20_RELEASE_LEDGER.md](CAR_DEALERSHIP_P6-P20_RELEASE_LEDGER.md) for phase evidence and environment boundaries.

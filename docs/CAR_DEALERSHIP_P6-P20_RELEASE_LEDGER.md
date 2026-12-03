# Car Dealership P6–P20 release ledger

**Updated 2026-12-03.** P6–P20 and follow-up hardening PRs #39–#52, #53/#55/#59, and #60–#69 are merged on `integration/phase1-phase5-development`. Aggregate PR #38 remains open to `main`; nothing has been merged to `main`, staging, or production. Current integration head `2264065800338a3c848306f69f4705b52f221053` passed exact-head CI [47091026026](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47091026026), including isolated database migration/seed, lint, type-check, tests, production build, and browser acceptance; full-history secret scan [47091025468](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47091025468) passed.

## Dependency-ordered slices

| Phase | Work | PR | Current state and evidence |
|---|---|---:|---|
| P6 | Phase integration, role matrix, showroom isolation foundation | [#38](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/38) | Cumulative development branch; open to `main`. The F: main checkout and separate P1-05 worktree were inspected read-only and both are clean. Local P1-05 source commit `223220110243bb7415dc22d5bd1634cdead5b7e0` and seeded-password-removal commit `7d79a0541ce3bf599e6348a819cea4a112284127` are in the integrated commit history. |
| P7 | Internal sales deal lifecycle | [#39](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/39) | Merged to development integration; CI [47071793476](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47071793476) passed. |
| P8 | Internal finance worksheets and invoice drafts | [#40](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/40) | Merged to development integration; current-base CI [46132407297](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46132407297) passed. |
| P9 | Disabled-by-default deterministic payment sandbox | [#41](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/41) | Merged to development integration; current-base CI [46133645610](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46133645610) passed. No provider or funds movement. |
| P10 | Delivery and ownership-transfer preparation | [#42](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/42) | Merged to development integration; current-base CI [46134012125](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46134012125) passed. |
| P11 | Workshop orders and checklists | [#43](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/43) | Merged to development integration; current-base CI [46134275254](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46134275254) passed. |
| P12 | Parts stock ledger and workshop issues | [#44](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/44) | Merged to development integration; current-base CI [46134547537](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46134547537) passed. |
| P13 | Internal after-sales tasks | [#45](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/45) | Merged to development integration; current-base CI [46134831518](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46134831518) passed. |
| P14 | Verified customer purchase portal | [#46](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/46) | Merged to development integration; current-base CI [46135095389](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46135095389) passed. |
| P15 | Customer consent, opt-out, and preference history | [#47](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/47) | Merged to development integration; CI [47074315702](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47074315702) passed after correcting re-opt-in timestamps to record the latest consent. |
| P16 | Marketing enrollment and campaign delivery disabled | [#48](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/48) | Merged to development integration; current-base CI [46135626916](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46135626916) passed. |
| P17 | Showroom-scoped operations counts | [#49](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/49) | Merged to development integration; CI [47075242987](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47075242987) passed after adding full linked showroom filters. |
| P18 | Image variants and retryable local/S3 object cleanup | [#50](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/50) | Merged to development integration; current-base CI [46141567603](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46141567603) passed. No live bucket or credentials were used. |
| P19 | Playwright acceptance against production build and disposable database | [#51](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/51) | Merged to development integration; CI [46136737714](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/46136737714) passed browser acceptance. |
| P20 | Release evidence and remaining-gate ledger | [#52](https://github.com/vaishnavsawant1994-stack/Car-Dealership/pull/52) | Merged to development integration; exact-head CI [47077407833](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47077407833) passed isolated migrations/seed, lint, type-check, tests, production build, and browser acceptance. |

These checks cover isolated PostgreSQL migration/seed, lint, type-check, tests, production build, and browser acceptance where noted. They validate engineering changes; they do not prove a protected staging or production release.

## Data, repository, and deployment boundaries

- The repository remains public per the owner's instruction. Full-history Gitleaks scan PR #60 is merged; exact-head quality CI [47079762310](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47079762310) and full-history scan [47079762402](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47079762402) both passed. Three reviewed deterministic/test-data fingerprints are narrowly suppressed; the scan reported no confirmed credential.
- CI database changes use disposable PostgreSQL with synthetic fixtures. No migration was applied to existing staging or production.
- Vercel staging remains SSO-protected and was not changed. The separate roadmap preview remains protected and has no deployment.
- The Vercel preview project remains SSO-protected and has no deployment. The fresh isolated preview database branch is empty and has no Prisma migration history; no migration has been run there. The separate SQL validation child is not a validated runtime database. Do not deploy the current preview configuration.
- No live payment processing, customer messaging, or campaign delivery is enabled. No provider storage credentials or live S3 bucket were used.
- No branch-specific migration/runtime configuration has been activated. Preview storage validation also remains pending because isolated provider credentials have not been configured.
- CI-only database backup/restore follow-up PR #71 passed exact-head run [47097849215](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47097849215), including comparison of every public table's row count and Prisma migration history after restore. Operational recovery evidence remains pending.
- Showroom/assignment follow-ups #53/#55 and operational-write scope fix #59 are merged. Dependency security fix #63 is merged; exact-head CI [47078842553](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47078842553) passed with zero dependency audit findings. PR #61 was closed as superseded. Commercial database preflight #65 is merged with exact project/host/database checks; its CI and history scan [47082068014](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47082068014) and [47082067996](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47082067996) passed. Old PR #54 was closed as superseded. No commercial target is configured.
- F: main checkout `codex/remove-seeded-password-default` is clean at `7d79a05`; the separate P1-05 worktree `codex/p1-05-role-access-matrix` is clean at `719a111`. P1-05 functional source commit `2232201` is an ancestor of the integration branch. Its latest local commit `719a111` changes only the P1-05 status document and remains local; both worktrees and the local database were left untouched. The integrated access matrix includes later role additions, so the older local UI was not overlaid.

## Post-P20 migration safety follow-up

- PR #67 enforces at most one active primary showroom at the database boundary; exact-head isolated CI passed.
- PR #68 places a fail-closed duplicate-primary preflight before the P1-05 showroom ownership backfill, preventing ambiguous records from being assigned by an arbitrary primary-showroom choice. Exact-head isolated migration/seed, lint, type-check, tests, production build, and browser CI passed in [run 47089166842](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47089166842); the full-history secret scan passed in [run 47089167050](https://github.com/vaishnavsawant1994-stack/Car-Dealership/actions/runs/47089167050).
- F: main and P1-05 worktrees remain clean and the local database remains untouched. The public repository remains public per the owner’s direction.

## Remaining release work

- The committed P1-05 source is reconciled into development integration. Preserve the local-only documentation commit `719a111` unless its status details are incorporated into the repository record. Run protected staging role acceptance before release; integrated fixes cover showroom/assignment scope, including operational delivery/workshop writes.
- Validate Prisma migration-engine history on a confirmed isolated preview runtime before configuring it as the app runtime.
- Recover the staging administrator through private masked input.
- Validate image upload, variants, cleanup, IAM, CDN, scanning, retention, and backup against an isolated storage account.
- Produce backup/restore, monitoring, and rollback evidence.
- Run protected staging browser, responsive, and role acceptance while preserving SSO.
- Obtain explicit release acceptance before staging migration, production deployment, or a client-facing demo.

No production readiness is claimed.

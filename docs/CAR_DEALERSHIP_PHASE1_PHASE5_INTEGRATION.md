# Car Dealership — Phase 1–5 foundation within the cumulative development integration

Branch: `integration/phase1-phase5-development`

The cumulative development branch includes P6–P19 feature work at `965770f5b3948236904568edfb9304b42e615667`. Aggregate PR #38 remains open to `main`. Existing Vercel staging remains SSO-protected and unchanged; no hosted database was migrated.

## Included work

- Phase 1–5 foundation: canonical routes, showroom/staff associations, staff lifecycle, role-permission matrix, procurement, inspections, Customer 360, consent withdrawal, sales follow-up, and indicative INR quote drafts.
- P6/P1-05: server-enforced role permissions, showroom assignments, resource scoping, and migration/CI coverage.
- P7–P9: audited deal lifecycle, restricted internal finance worksheets, and deterministic payment simulation with no real provider or funds movement.
- P10–P13: delivery preparation and transfer checklist, workshop orders, branch parts ledger, and internal after-sales tasks.
- P14–P16: verified-customer purchase status and consent controls; newsletter enrollment and campaign delivery remain disabled.
- P17–P19: showroom-scoped operational counts, retryable local/S3 image cleanup, and browser acceptance against the production build using disposable CI data.
- P21/P22 follow-ups: showroom and assignment checks for inspection/quote history and private sell-request attachments.

## Remaining before release

- Reconcile the preserved F: P1-05 work when that checkout can be accessed; complete the broader resource, assignment, and derived-record isolation audit.
- Validate Prisma migration-engine history on a confirmed isolated preview runtime and validate image storage against an isolated provider account.
- Complete secure staging administrator recovery, backup/restore, monitoring, rollback, and protected desktop/mobile/role acceptance.
- Obtain explicit release acceptance before staging migration, production deployment, or a public demo.

No real customer messaging, payment capture, newsletter delivery, public demo, or staging schema deployment is enabled.

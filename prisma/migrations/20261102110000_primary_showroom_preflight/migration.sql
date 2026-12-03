-- This must run before 20261102120000_resource_showroom_scope, whose
-- backfill assigns legacy operational rows to the active primary showroom.
-- Fail before any scope columns or ownership values are changed if the source
-- database has ambiguous primary-showroom state.
DO $$
DECLARE active_primary_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO active_primary_count
  FROM "Showroom"
  WHERE "isPrimary" = true AND "active" = true;

  IF active_primary_count > 1 THEN
    RAISE EXCEPTION 'P1-05 requires at most one active primary showroom before backfill; resolve duplicates before migration';
  END IF;
END $$;

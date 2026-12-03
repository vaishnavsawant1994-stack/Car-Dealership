-- Fail closed if existing data has more than one active primary showroom.
-- P1-05 uses the primary showroom to backfill legacy operational records;
-- assigning those records arbitrarily would create ambiguous ownership.
DO $$
DECLARE active_primary_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO active_primary_count
  FROM "Showroom"
  WHERE "isPrimary" = true AND "active" = true;

  IF active_primary_count > 1 THEN
    RAISE EXCEPTION 'P1-03 requires at most one active primary showroom; resolve duplicates before migration';
  END IF;
END $$;

-- Keep the primary-showroom invariant true after migration, including writes
-- outside the showroom service.
CREATE UNIQUE INDEX "Showroom_one_active_primary_key"
  ON "Showroom" ("isPrimary")
  WHERE "isPrimary" = true AND "active" = true;

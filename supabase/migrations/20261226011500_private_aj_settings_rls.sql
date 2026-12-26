-- AI Jothidar is on hold and private.aj_settings lives in the non-exposed private schema.
-- Turn on row level security so that, even if the private schema were ever exposed,
-- anon/authenticated roles get no rows (no policies are defined on purpose).
-- The table owner (postgres) and service_role bypass RLS, and private.aj_net_hash is
-- SECURITY DEFINER owned by postgres, so existing server-side access is unchanged.
alter table if exists private.aj_settings enable row level security;

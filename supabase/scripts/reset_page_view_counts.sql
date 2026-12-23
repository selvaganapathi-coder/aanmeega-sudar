-- OPTIONAL. Not a migration. Do not run unless the owner chooses to clear counts
-- before the public launch.
--
-- This deletes every recorded page view, unique visitor row and daily total.
-- It does not change tables, functions or grants.
--
-- Run only on the Aanmeega Sudar project, after the unique-visitor migration
-- has been applied. Never run this on any other Supabase project.

begin;

delete from public.page_view_page_visitor;
delete from public.page_view_site_visitor;
delete from public.page_view_daily;

commit;

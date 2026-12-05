-- RLS and grants: anon/authenticated read published rows only; admins have full CRUD.

alter table public.rasi_palan enable row level security;
alter table public.panchangam enable row level security;
alter table public.posts enable row level security;
alter table public.videos enable row level security;
alter table public.consultations enable row level security;
alter table public.site_settings enable row level security;

revoke all on table
  public.rasi_catalog,
  public.rasi_palan,
  public.panchangam,
  public.posts,
  public.videos,
  public.consultations,
  public.site_settings
  from public, anon, authenticated;

grant usage on schema public to anon, authenticated, service_role;

grant select on table
  public.rasi_catalog,
  public.rasi_palan,
  public.panchangam,
  public.posts,
  public.videos,
  public.consultations,
  public.site_settings
  to anon, authenticated, service_role;

-- rasi_catalog is reference data: no app writes. service_role / postgres can still change it.
grant insert, update, delete on table
  public.rasi_palan,
  public.panchangam,
  public.posts,
  public.videos,
  public.consultations,
  public.site_settings
  to authenticated, service_role;

-- rasi_catalog ----------------------------------------------------------------
create policy rasi_catalog_select
  on public.rasi_catalog
  for select
  to anon, authenticated
  using (true);

-- rasi_palan ------------------------------------------------------------------
create policy rasi_palan_select_published
  on public.rasi_palan
  for select
  to anon, authenticated
  using (published = true);

create policy rasi_palan_admin_select
  on public.rasi_palan
  for select
  to authenticated
  using ((select private.is_admin()));

create policy rasi_palan_admin_insert
  on public.rasi_palan
  for insert
  to authenticated
  with check ((select private.is_admin()));

create policy rasi_palan_admin_update
  on public.rasi_palan
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy rasi_palan_admin_delete
  on public.rasi_palan
  for delete
  to authenticated
  using ((select private.is_admin()));

-- panchangam ------------------------------------------------------------------
create policy panchangam_select_published
  on public.panchangam
  for select
  to anon, authenticated
  using (published = true);

create policy panchangam_admin_select
  on public.panchangam
  for select
  to authenticated
  using ((select private.is_admin()));

create policy panchangam_admin_insert
  on public.panchangam
  for insert
  to authenticated
  with check ((select private.is_admin()));

create policy panchangam_admin_update
  on public.panchangam
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy panchangam_admin_delete
  on public.panchangam
  for delete
  to authenticated
  using ((select private.is_admin()));

-- posts: published_at not null and not in the future --------------------------
create policy posts_select_published
  on public.posts
  for select
  to anon, authenticated
  using (published_at is not null and published_at <= now());

create policy posts_admin_select
  on public.posts
  for select
  to authenticated
  using ((select private.is_admin()));

create policy posts_admin_insert
  on public.posts
  for insert
  to authenticated
  with check ((select private.is_admin()));

create policy posts_admin_update
  on public.posts
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy posts_admin_delete
  on public.posts
  for delete
  to authenticated
  using ((select private.is_admin()));

-- videos ----------------------------------------------------------------------
create policy videos_select_published
  on public.videos
  for select
  to anon, authenticated
  using (published = true);

create policy videos_admin_select
  on public.videos
  for select
  to authenticated
  using ((select private.is_admin()));

create policy videos_admin_insert
  on public.videos
  for insert
  to authenticated
  with check ((select private.is_admin()));

create policy videos_admin_update
  on public.videos
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy videos_admin_delete
  on public.videos
  for delete
  to authenticated
  using ((select private.is_admin()));

-- consultations ---------------------------------------------------------------
create policy consultations_select_published
  on public.consultations
  for select
  to anon, authenticated
  using (published = true);

create policy consultations_admin_select
  on public.consultations
  for select
  to authenticated
  using ((select private.is_admin()));

create policy consultations_admin_insert
  on public.consultations
  for insert
  to authenticated
  with check ((select private.is_admin()));

create policy consultations_admin_update
  on public.consultations
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy consultations_admin_delete
  on public.consultations
  for delete
  to authenticated
  using ((select private.is_admin()));

-- site_settings: the single row is public to read; only admins can change it --
create policy site_settings_select
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

create policy site_settings_admin_insert
  on public.site_settings
  for insert
  to authenticated
  with check ((select private.is_admin()));

create policy site_settings_admin_update
  on public.site_settings
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy site_settings_admin_delete
  on public.site_settings
  for delete
  to authenticated
  using ((select private.is_admin()));

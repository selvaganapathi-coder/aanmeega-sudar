-- Admin-editable overrides for the 4 SEO hubs (Guru, Rahu-Ketu, Sani Peyarchi + Aanmeegam) across all 9 languages.
-- Static prerendered content remains the instant fallback; published rows merge cleanly on top at runtime.

create table if not exists public.seo_hub_overrides (
  hub_key text not null check (hub_key in ('guru', 'rahuKetu', 'sani', 'aanmeegam')),
  scope text not null default 'hub' check (
    scope = 'hub' or scope in (
      'mesham', 'rishabam', 'mithunam', 'kadagam', 'simmam', 'kanni',
      'thulam', 'viruchigam', 'dhanusu', 'magaram', 'kumbam', 'meenam'
    )
  ),
  lang text not null check (lang in ('ta', 'en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu')),
  data jsonb not null default '{}'::jsonb,
  published boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (hub_key, scope, lang)
);

comment on table public.seo_hub_overrides is
  'Optional admin-managed content overrides for Peyarchi (guru, rahuKetu, sani) and Aanmeegam SEO hubs across 9 languages.';

create index if not exists seo_hub_overrides_published_idx
  on public.seo_hub_overrides (hub_key, scope, lang)
  where published = true;

drop trigger if exists seo_hub_overrides_set_updated_at on public.seo_hub_overrides;
create trigger seo_hub_overrides_set_updated_at
  before update on public.seo_hub_overrides
  for each row
  execute function private.set_updated_at();

alter table public.seo_hub_overrides enable row level security;

revoke all on table public.seo_hub_overrides from public, anon, authenticated;
grant select on table public.seo_hub_overrides to anon, authenticated, service_role;
grant insert, update, delete on table public.seo_hub_overrides to authenticated, service_role;

drop policy if exists seo_hub_overrides_select_published on public.seo_hub_overrides;
create policy seo_hub_overrides_select_published
  on public.seo_hub_overrides
  for select
  to anon, authenticated
  using (published = true);

drop policy if exists seo_hub_overrides_admin_select on public.seo_hub_overrides;
create policy seo_hub_overrides_admin_select
  on public.seo_hub_overrides
  for select
  to authenticated
  using ((select private.is_admin()));

drop policy if exists seo_hub_overrides_admin_insert on public.seo_hub_overrides;
create policy seo_hub_overrides_admin_insert
  on public.seo_hub_overrides
  for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists seo_hub_overrides_admin_update on public.seo_hub_overrides;
create policy seo_hub_overrides_admin_update
  on public.seo_hub_overrides
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists seo_hub_overrides_admin_delete on public.seo_hub_overrides;
create policy seo_hub_overrides_admin_delete
  on public.seo_hub_overrides
  for delete
  to authenticated
  using ((select private.is_admin()));

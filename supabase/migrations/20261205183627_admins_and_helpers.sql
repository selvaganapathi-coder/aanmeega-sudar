-- private helpers, admin allow-list, rasi enum and catalog.

create schema if not exists private;

revoke all on schema private from public;
revoke all on schema private from anon, authenticated;

comment on schema private is
  'Internal helpers and admin membership. Not exposed on the Data API.';

create or replace function private.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke all on function private.set_updated_at() from public, anon, authenticated;

create table private.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table private.admins is
  'Admin allow-list. After creating the Auth user, run: insert into private.admins (user_id) values (''<auth.users.id>'');';

create trigger admins_set_updated_at
  before update on private.admins
  for each row
  execute function private.set_updated_at();

alter table private.admins enable row level security;

revoke all on table private.admins from public, anon, authenticated;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from private.admins a
    where a.user_id = (select auth.uid())
  );
$$;

comment on function private.is_admin() is
  'True when auth.uid() is in private.admins. SECURITY DEFINER; execute granted only to authenticated.';

revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;
grant usage on schema private to authenticated;

-- Thin invoker wrapper so the admin UI can ask "am I an admin?" without exposing private.
create or replace function public.is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select private.is_admin();
$$;

comment on function public.is_admin() is
  'Invoker wrapper around private.is_admin(). Granted only to authenticated.';

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Latin keys; Tamil names live in rasi_catalog and in the type comment.
create type public.rasi as enum (
  'mesham',
  'rishabam',
  'mithunam',
  'kadagam',
  'simmam',
  'kanni',
  'thulam',
  'viruchigam',
  'dhanusu',
  'magaram',
  'kumbam',
  'meenam'
);

comment on type public.rasi is
  '12 Tamil rasis: mesham மேஷம், rishabam ரிஷபம், mithunam மிதுனம், kadagam கடகம், simmam சிம்மம், kanni கன்னி, thulam துலாம், viruchigam விருச்சிகம், dhanusu தனுசு, magaram மகரம், kumbam கும்பம், meenam மீனம்.';

create type public.rasi_period as enum ('daily', 'weekly', 'monthly');

comment on type public.rasi_period is
  'Palan period: daily (தினசரி), weekly (வார), monthly (மாத).';

grant usage on type public.rasi to anon, authenticated, service_role;
grant usage on type public.rasi_period to anon, authenticated, service_role;

create table public.rasi_catalog (
  rasi public.rasi primary key,
  name_ta text not null,
  name_en text not null,
  sort_order smallint not null unique
);

comment on table public.rasi_catalog is
  'Read-only lookup of the 12 rasis with Tamil and English names.';

insert into public.rasi_catalog (rasi, name_ta, name_en, sort_order) values
  ('mesham',     'மேஷம்',        'Aries',       1),
  ('rishabam',   'ரிஷபம்',       'Taurus',      2),
  ('mithunam',   'மிதுனம்',       'Gemini',      3),
  ('kadagam',    'கடகம்',        'Cancer',      4),
  ('simmam',     'சிம்மம்',       'Leo',         5),
  ('kanni',      'கன்னி',        'Virgo',       6),
  ('thulam',     'துலாம்',        'Libra',       7),
  ('viruchigam', 'விருச்சிகம்',    'Scorpio',     8),
  ('dhanusu',    'தனுசு',        'Sagittarius', 9),
  ('magaram',    'மகரம்',        'Capricorn',  10),
  ('kumbam',     'கும்பம்',       'Aquarius',   11),
  ('meenam',     'மீனம்',        'Pisces',     12);

alter table public.rasi_catalog enable row level security;

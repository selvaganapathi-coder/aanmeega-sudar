-- Unique anonymous visitors for public page views.
-- This file is committed for later review. Do not apply it from this change set
-- against production or any other Supabase project.
-- Existing page_view_daily rows are kept. Unique counts start after this runs.

alter table public.page_view_daily
  add column if not exists unique_views bigint not null default 0;

alter table public.page_view_daily
  drop constraint if exists page_view_daily_unique_views_chk;
alter table public.page_view_daily
  add constraint page_view_daily_unique_views_chk check (unique_views >= 0);

comment on column public.page_view_daily.unique_views is
  'First-time visitors for this IST day, path and language. Site-wide unique visitors live in page_view_site_visitor.';

create table if not exists public.page_view_page_visitor (
  view_date date not null,
  path text not null,
  visitor_id uuid not null,
  primary key (view_date, path, visitor_id),
  constraint page_view_page_visitor_path_chk check (char_length(path) between 1 and 200)
);

comment on table public.page_view_page_visitor is
  'One row per anonymous visitor, public path and IST day. No IP address or personal data.';

create table if not exists public.page_view_site_visitor (
  view_date date not null,
  visitor_id uuid not null,
  views integer not null default 0,
  pages integer not null default 0,
  primary key (view_date, visitor_id),
  constraint page_view_site_visitor_views_chk check (views >= 0),
  constraint page_view_site_visitor_pages_chk check (pages >= 0)
);

comment on table public.page_view_site_visitor is
  'One row per anonymous visitor per IST day, with daily caps used to limit RPC spam.';

create index if not exists page_view_page_visitor_path_date_idx
  on public.page_view_page_visitor (path, view_date);

create index if not exists page_view_site_visitor_date_idx
  on public.page_view_site_visitor (view_date);

alter table public.page_view_page_visitor enable row level security;
alter table public.page_view_site_visitor enable row level security;

revoke all on table public.page_view_page_visitor from public, anon, authenticated;
revoke all on table public.page_view_site_visitor from public, anon, authenticated;
grant select on table public.page_view_page_visitor to service_role;
grant select on table public.page_view_site_visitor to service_role;

create or replace function private.is_trackable_path(p_path text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select
    p_path in (
      '/', '/jathagam', '/rasi-palan', '/blog', '/videos', '/consultation', '/pricing',
      '/about', '/contact', '/terms', '/privacy', '/refund-policy', '/service-delivery', '/disclaimer'
    )
    or p_path ~ '^/rasi-palan/(mesham|rishabam|mithunam|kadagam|simmam|kanni|thulam|viruchigam|dhanusu|magaram|kumbam|meenam)$'
    or p_path ~ '^/blog/[a-z0-9]+(-[a-z0-9]+)*$';
$$;

revoke all on function private.is_trackable_path(text) from public, anon, authenticated;

-- Old two-argument RPC counted every hit and is no longer used.
drop function if exists public.record_page_view(text, text);

create or replace function public.record_page_view(p_path text, p_lang text, p_visitor_id text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_path text;
  v_lang text;
  v_date date;
  v_visitor uuid;
  v_inserted_page boolean := false;
  v_row_count integer;
  v_views integer;
  v_pages integer;
begin
  -- Signed-in admins are never counted.
  if (select auth.uid()) is not null and (select private.is_admin()) then
    return;
  end if;

  if p_visitor_id is null or p_visitor_id !~* '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$' then
    return;
  end if;
  v_visitor := p_visitor_id::uuid;

  v_path := left(btrim(coalesce(p_path, '/')), 200);
  if v_path = '' then
    v_path := '/';
  end if;
  if left(v_path, 1) <> '/' then
    v_path := '/' || v_path;
  end if;
  if v_path <> '/' then
    v_path := regexp_replace(v_path, '/+$', '');
  end if;
  if not private.is_trackable_path(v_path) then
    return;
  end if;

  v_lang := lower(left(coalesce(nullif(btrim(p_lang), ''), 'ta'), 8));
  if v_lang not in ('ta', 'en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu') then
    return;
  end if;

  v_date := (timezone('Asia/Kolkata', now()))::date;

  insert into public.page_view_site_visitor (view_date, visitor_id, views, pages)
  values (v_date, v_visitor, 0, 0)
  on conflict (view_date, visitor_id) do nothing;

  select s.views, s.pages
    into v_views, v_pages
  from public.page_view_site_visitor s
  where s.view_date = v_date and s.visitor_id = v_visitor
  for update;

  if v_views >= 80 then
    return;
  end if;

  insert into public.page_view_page_visitor (view_date, path, visitor_id)
  values (v_date, v_path, v_visitor)
  on conflict (view_date, path, visitor_id) do nothing;
  get diagnostics v_row_count = row_count;
  v_inserted_page := v_row_count > 0;

  if v_inserted_page and v_pages >= 40 then
    delete from public.page_view_page_visitor
    where view_date = v_date and path = v_path and visitor_id = v_visitor;
    return;
  end if;

  insert into public.page_view_daily (view_date, path, lang, views, unique_views)
  values (v_date, v_path, v_lang, 1, case when v_inserted_page then 1 else 0 end)
  on conflict (view_date, path, lang)
  do update set
    views = public.page_view_daily.views + 1,
    unique_views = public.page_view_daily.unique_views + case when v_inserted_page then 1 else 0 end;

  update public.page_view_site_visitor
  set
    views = views + 1,
    pages = pages + case when v_inserted_page then 1 else 0 end
  where view_date = v_date and visitor_id = v_visitor;
end;
$$;

revoke all on function public.record_page_view(text, text, text) from public;
grant execute on function public.record_page_view(text, text, text) to anon, authenticated, service_role;

comment on function public.record_page_view(text, text, text) is
  'Record a public page view for an anonymous visitor id. Dedupes unique visitors per page per IST day and ignores invalid input.';

create or replace function public.page_view_stats(p_days integer default 7)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_today date;
  v_from date;
  v_trend_from date;
  v_unique bigint;
  v_views bigint;
  v_by_path jsonb;
  v_by_lang jsonb;
  v_daily jsonb;
begin
  if not (select private.is_admin()) then
    raise exception 'not an admin' using errcode = '42501';
  end if;

  v_today := (timezone('Asia/Kolkata', now()))::date;
  if p_days is null or p_days <= 0 then
    select min(d.view_date) into v_from from public.page_view_daily d;
    if v_from is null then
      v_from := v_today;
    end if;
  else
    v_from := v_today - (least(p_days, 3660) - 1);
  end if;
  v_trend_from := greatest(v_from, v_today - 29);

  select count(distinct s.visitor_id) into v_unique
  from public.page_view_site_visitor s
  where s.view_date between v_from and v_today;

  select coalesce(sum(d.views), 0) into v_views
  from public.page_view_daily d
  where d.view_date between v_from and v_today;

  select coalesce(jsonb_agg(row_to_json(x)::jsonb order by x.unique_visitors desc, x.views desc, x.path), '[]'::jsonb)
    into v_by_path
  from (
    select
      p.path,
      count(distinct p.visitor_id)::bigint as unique_visitors,
      coalesce((
        select sum(d.views) from public.page_view_daily d
        where d.path = p.path and d.view_date between v_from and v_today
      ), 0)::bigint as views
    from public.page_view_page_visitor p
    where p.view_date between v_from and v_today
    group by p.path
    union
    select
      d.path,
      0::bigint as unique_visitors,
      sum(d.views)::bigint as views
    from public.page_view_daily d
    where d.view_date between v_from and v_today
      and not exists (
        select 1 from public.page_view_page_visitor p
        where p.path = d.path and p.view_date between v_from and v_today
      )
    group by d.path
  ) x;

  select coalesce(jsonb_agg(row_to_json(x)::jsonb order by x.views desc, x.lang), '[]'::jsonb)
    into v_by_lang
  from (
    select d.lang, sum(d.views)::bigint as views
    from public.page_view_daily d
    where d.view_date between v_from and v_today
    group by d.lang
  ) x;

  select coalesce(jsonb_agg(row_to_json(x)::jsonb order by x.view_date), '[]'::jsonb)
    into v_daily
  from (
    select
      gs::date as view_date,
      coalesce((
        select count(distinct s.visitor_id) from public.page_view_site_visitor s
        where s.view_date = gs::date
      ), 0)::bigint as unique_visitors,
      coalesce((
        select sum(d.views) from public.page_view_daily d
        where d.view_date = gs::date
      ), 0)::bigint as views
    from generate_series(v_trend_from, v_today, interval '1 day') gs
  ) x;

  return jsonb_build_object(
    'unique_visitors', coalesce(v_unique, 0),
    'total_views', coalesce(v_views, 0),
    'from_date', v_from,
    'to_date', v_today,
    'by_path', v_by_path,
    'by_lang', v_by_lang,
    'daily', v_daily
  );
end;
$$;

revoke all on function public.page_view_stats(integer) from public, anon;
grant execute on function public.page_view_stats(integer) to authenticated, service_role;

comment on function public.page_view_stats(integer) is
  'Admin-only unique visitors, total views, per-page unique counts and a daily trend. p_days 1/7/30, or 0 for all time.';

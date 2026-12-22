-- Daily aggregated page views for the public site.
-- This file is committed for later review. Do not apply it from this change set
-- against production or any other Supabase project.

create table if not exists public.page_view_daily (
  view_date date not null,
  path text not null,
  lang text not null,
  views bigint not null default 0,
  primary key (view_date, path, lang),
  constraint page_view_daily_lang_chk check (lang in ('ta', 'en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu')),
  constraint page_view_daily_path_chk check (char_length(path) between 1 and 200),
  constraint page_view_daily_views_chk check (views >= 0)
);

comment on table public.page_view_daily is
  'One row per IST day, public path and language. Incremented by record_page_view().';

alter table public.page_view_daily enable row level security;

revoke all on table public.page_view_daily from public, anon, authenticated;
grant select on table public.page_view_daily to authenticated, service_role;

drop policy if exists page_view_daily_admin_select on public.page_view_daily;
create policy page_view_daily_admin_select
  on public.page_view_daily
  for select
  to authenticated
  using ((select private.is_admin()));

create or replace function public.record_page_view(p_path text, p_lang text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_path text;
  v_lang text;
  v_date date;
begin
  v_path := left(btrim(coalesce(p_path, '/')), 200);
  if v_path = '' then
    v_path := '/';
  end if;
  if left(v_path, 1) <> '/' then
    v_path := '/' || v_path;
  end if;
  -- Never record admin, API or asset paths.
  if v_path like '/admin%' or v_path like '/assets/%' or v_path like '/functions/%' then
    return;
  end if;

  v_lang := lower(left(coalesce(nullif(btrim(p_lang), ''), 'ta'), 8));
  if v_lang not in ('ta', 'en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu') then
    v_lang := 'ta';
  end if;

  v_date := (timezone('Asia/Kolkata', now()))::date;

  insert into public.page_view_daily (view_date, path, lang, views)
  values (v_date, v_path, v_lang, 1)
  on conflict (view_date, path, lang)
  do update set views = public.page_view_daily.views + 1;
end;
$$;

revoke all on function public.record_page_view(text, text) from public;
grant execute on function public.record_page_view(text, text) to anon, authenticated, service_role;

comment on function public.record_page_view(text, text) is
  'Atomically increment today''s page view for a public path and language. Callable by anon.';

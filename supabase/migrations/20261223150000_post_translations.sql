-- Per-language blog translations. Existing posts keep their Tamil text with no data loss.
-- Do not drop the original posts columns: they remain the Tamil source of truth for rollback
-- and for any reader that has not switched to post_translations yet.

create table public.post_translations (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  lang text not null,
  title text not null,
  excerpt text,
  body text,
  seo_title text,
  seo_description text,
  cover_alt text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint post_translations_lang_chk check (lang in ('ta', 'en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu')),
  constraint post_translations_title_chk check (char_length(trim(title)) > 0),
  constraint post_translations_unique unique (post_id, lang)
);

comment on table public.post_translations is
  'One manually written language version of a blog post. Tamil is required. Other languages are optional.';
comment on column public.post_translations.published is
  'Language-level publish flag. Public readers also require the parent post to be published.';
comment on column public.post_translations.cover_alt is
  'Accessible description of the shared cover image, in this language.';

create index post_translations_post_id_idx
  on public.post_translations (post_id);

create index post_translations_published_lang_idx
  on public.post_translations (lang, post_id)
  where published;

create trigger post_translations_set_updated_at
  before update on public.post_translations
  for each row
  execute function private.set_updated_at();

-- Copy every existing article into a Tamil translation. Cover alt falls back to the Tamil title.
insert into public.post_translations (
  post_id, lang, title, excerpt, body, seo_title, seo_description, cover_alt, published
)
select
  p.id,
  'ta',
  p.title_ta,
  p.excerpt,
  p.body,
  p.seo_title,
  p.seo_description,
  p.title_ta,
  (p.published_at is not null)
from public.posts p
on conflict (post_id, lang) do nothing;

-- Every post must keep a Tamil row. Other languages stay optional.
create or replace function private.ensure_tamil_translation()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if tg_op = 'DELETE' and old.lang = 'ta' then
    raise exception 'Tamil translation is required and cannot be deleted';
  end if;
  return coalesce(new, old);
end;
$$;

revoke all on function private.ensure_tamil_translation() from public, anon, authenticated;

create trigger post_translations_keep_tamil
  before delete on public.post_translations
  for each row
  execute function private.ensure_tamil_translation();

alter table public.post_translations enable row level security;

revoke all on table public.post_translations from public, anon, authenticated;

grant select on table public.post_translations to anon, authenticated, service_role;
grant insert, update, delete on table public.post_translations to authenticated, service_role;

-- Public readers see a translation only when it is published and the parent post is live.
create policy post_translations_select_published
  on public.post_translations
  for select
  to anon, authenticated
  using (
    published = true
    and exists (
      select 1
      from public.posts p
      where p.id = post_id
        and p.published_at is not null
        and p.published_at <= now()
    )
  );

create policy post_translations_admin_select
  on public.post_translations
  for select
  to authenticated
  using ((select private.is_admin()));

create policy post_translations_admin_insert
  on public.post_translations
  for insert
  to authenticated
  with check ((select private.is_admin()));

create policy post_translations_admin_update
  on public.post_translations
  for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy post_translations_admin_delete
  on public.post_translations
  for delete
  to authenticated
  using ((select private.is_admin()) and lang <> 'ta');

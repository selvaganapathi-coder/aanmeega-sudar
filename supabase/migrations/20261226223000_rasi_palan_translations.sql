-- Multi-language forecast text for rasi_palan (en, hi, te, ml, kn, mr, bn, gu).
-- Tamil text_ta remains the primary / fallback column so existing readers never break.

alter table public.rasi_palan
  add column if not exists translations jsonb not null default '{}'::jsonb;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'rasi_palan_translations_object'
      and conrelid = 'public.rasi_palan'::regclass
  ) then
    alter table public.rasi_palan
      add constraint rasi_palan_translations_object
      check (jsonb_typeof(translations) = 'object');
  end if;
end $$;

comment on column public.rasi_palan.translations is
  'Localized forecast text keyed by language code (en, hi, te, ml, kn, mr, bn, gu). Tamil text_ta remains primary/fallback.';

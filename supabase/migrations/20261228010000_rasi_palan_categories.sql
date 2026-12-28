-- Category-wise rasi palan: health, money, relationship, career, education, remedy.
-- Existing overview-only rows keep working: categories stays NULL and chandrashtamam defaults to false.
-- translations JSONB remains an object; values may be a legacy overview string or a nested pack:
--   { "overview": "...", "categories": { "health": "...", ... }, "chandrashtamam_days": "..." }

alter table public.rasi_palan
  add column if not exists categories jsonb,
  add column if not exists chandrashtamam boolean not null default false,
  add column if not exists chandrashtamam_days_ta text;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'rasi_palan_categories_object'
      and conrelid = 'public.rasi_palan'::regclass
  ) then
    alter table public.rasi_palan
      add constraint rasi_palan_categories_object
      check (categories is null or jsonb_typeof(categories) = 'object');
  end if;
end $$;

comment on column public.rasi_palan.categories is
  'Optional Tamil category-wise forecast: health/money/relationship/career {text, rating 1-5}, education/remedy {text}. NULL on legacy overview-only rows.';
comment on column public.rasi_palan.chandrashtamam is
  'True when this rasi has Chandrashtamam in the period (sunrise reckoning; weekly rows may cover a partial window).';
comment on column public.rasi_palan.chandrashtamam_days_ta is
  'Optional Tamil description of Chandrashtamam days/times within a weekly (or daily) period.';
comment on column public.rasi_palan.translations is
  'Localized forecast keyed by language code (en, hi, te, ml, kn, mr, bn, gu). Each value is either a legacy overview string or an object { overview, categories, chandrashtamam_days }. Tamil text_ta / categories remain primary.';

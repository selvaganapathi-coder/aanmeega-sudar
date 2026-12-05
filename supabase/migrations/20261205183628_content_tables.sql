-- Content tables for ஆன்மீகச் சுடர்.

create table public.rasi_palan (
  id uuid primary key default gen_random_uuid(),
  rasi public.rasi not null,
  period public.rasi_period not null,
  start_date date not null,
  end_date date not null,
  text_ta text not null,
  lucky_number text,
  lucky_colour_ta text,
  lucky_direction_ta text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint rasi_palan_dates_chk check (end_date >= start_date),
  constraint rasi_palan_unique unique (rasi, period, start_date)
);

comment on table public.rasi_palan is
  'Daily, weekly and monthly rasi palan. Unique on (rasi, period, start_date).';
comment on column public.rasi_palan.lucky_number is
  'Optional lucky number (அதிர்ஷ்ட எண்) shown on the rasi palan page.';
comment on column public.rasi_palan.lucky_colour_ta is
  'Optional lucky colour (அதிர்ஷ்ட நிறம்).';
comment on column public.rasi_palan.lucky_direction_ta is
  'Optional lucky direction (அதிர்ஷ்ட திசை).';

create index rasi_palan_published_lookup_idx
  on public.rasi_palan (rasi, period, start_date)
  where published;

create trigger rasi_palan_set_updated_at
  before update on public.rasi_palan
  for each row
  execute function private.set_updated_at();

create table public.panchangam (
  id uuid primary key default gen_random_uuid(),
  date date not null unique,
  thithi text,
  nakshatram text,
  yogam text,
  rahu_kalam text,
  yamagandam text,
  nalla_neram text,
  notes text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.panchangam is
  'One panchangam row per calendar date.';

create index panchangam_published_date_idx
  on public.panchangam (date)
  where published;

create trigger panchangam_set_updated_at
  before update on public.panchangam
  for each row
  execute function private.set_updated_at();

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  title_ta text not null,
  slug text not null unique,
  excerpt text,
  body text,
  cover_image text,
  category text,
  tags text[] not null default '{}'::text[],
  published_at timestamptz,
  seo_title text,
  seo_description text,
  og_image text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint posts_slug_chk check (char_length(trim(slug)) > 0)
);

comment on table public.posts is
  'Articles. published_at null means draft; a future published_at is scheduled.';
comment on column public.posts.body is
  'Markdown or HTML text.';
comment on column public.posts.cover_image is
  'Storage path in the images bucket, or an absolute URL.';
comment on column public.posts.og_image is
  'Storage path or absolute URL for Open Graph.';

create index posts_published_at_idx
  on public.posts (published_at desc)
  where published_at is not null;

create trigger posts_set_updated_at
  before update on public.posts
  for each row
  execute function private.set_updated_at();

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  youtube_url text not null,
  title text not null,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint videos_youtube_url_chk check (
    youtube_url ~* '^https://([a-z0-9-]+\.)?(youtube\.com|youtu\.be)/.+'
  )
);

comment on table public.videos is
  'YouTube videos shown on the home page. youtube_url must be an https YouTube or youtu.be link.';

create index videos_published_sort_idx
  on public.videos (sort_order, created_at)
  where published;

create trigger videos_set_updated_at
  before update on public.videos
  for each row
  execute function private.set_updated_at();

create table public.consultations (
  id uuid primary key default gen_random_uuid(),
  service text not null,
  description text,
  whatsapp_text text,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.consultations is
  'Consultation services. whatsapp_text is the pre-filled message for the WhatsApp button.';

create index consultations_published_sort_idx
  on public.consultations (sort_order, created_at)
  where published;

create trigger consultations_set_updated_at
  before update on public.consultations
  for each row
  execute function private.set_updated_at();

create table public.site_settings (
  id boolean primary key default true check (id),
  site_name text not null default 'ஆன்மீகச் சுடர்',
  tagline text,
  whatsapp_number text,
  social_links jsonb not null default '{}'::jsonb,
  footer_text text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.site_settings is
  'Single-row site settings. Primary key is always true, so only one row can exist.';
comment on column public.site_settings.social_links is
  'JSON object of social URLs, e.g. {"youtube":"","instagram":"","facebook":""}.';

insert into public.site_settings (id, site_name, tagline, footer_text)
values (
  true,
  'ஆன்மீகச் சுடர்',
  'by மோக்ஷிதா ஜோதிடம் (Mokshitha Jothidam)',
  'ஆன்மீகச் சுடர் · மோக்ஷிதா ஜோதிடம்'
);

create trigger site_settings_set_updated_at
  before update on public.site_settings
  for each row
  execute function private.set_updated_at();

-- Clearly labelled SAMPLE / மாதிரி data only. Safe to re-run (idempotent upserts).
-- Nothing here is a real prediction, contact number, or published article.

-- Site settings: placeholder contact only.
update public.site_settings
set
  whatsapp_number = '[மாதிரி / SAMPLE] +91 XXXXX XXXXX',
  social_links = jsonb_build_object(
    'youtube', '',
    'instagram', '',
    'facebook', ''
  ),
  footer_text = '[மாதிரி / SAMPLE] இது ஒரு மாதிரி வடிவமைப்பு. பலன், பஞ்சாங்கம் மற்றும் கட்டுரை உரை அனைத்தும் மாதிரி மட்டும் — உண்மையான கணிப்பு அல்ல.',
  tagline = 'by மோக்ஷிதா ஜோதிடம் (Mokshitha Jothidam)'
where id = true;

-- Today's sample panchangam (IST calendar date 6 Dec 2026) plus one unpublished draft day.
insert into public.panchangam (
  date, thithi, nakshatram, yogam, rahu_kalam, yamagandam, nalla_neram, notes, published
) values
  (
    '2026-12-06',
    '[மாதிரி / SAMPLE] திதி',
    '[மாதிரி / SAMPLE] நட்சத்திரம்',
    '[மாதிரி / SAMPLE] யோகம்',
    '[மாதிரி / SAMPLE] ராகு காலம்',
    '[மாதிரி / SAMPLE] எமகண்டம்',
    '[மாதிரி / SAMPLE] நல்ல நேரம்',
    '[மாதிரி / SAMPLE] இவை மாதிரி மதிப்புகள் — உண்மையான பஞ்சாங்கம் அல்ல.',
    true
  ),
  (
    '2026-12-07',
    '[மாதிரி / SAMPLE] வரைவு திதி',
    '[மாதிரி / SAMPLE] வரைவு நட்சத்திரம்',
    '[மாதிரி / SAMPLE] வரைவு யோகம்',
    '[மாதிரி / SAMPLE] வரைவு ராகு காலம்',
    '[மாதிரி / SAMPLE] வரைவு எமகண்டம்',
    '[மாதிரி / SAMPLE] வரைவு நல்ல நேரம்',
    '[மாதிரி / SAMPLE] unpublished draft for tests',
    false
  )
on conflict (date) do update
set
  thithi = excluded.thithi,
  nakshatram = excluded.nakshatram,
  yogam = excluded.yogam,
  rahu_kalam = excluded.rahu_kalam,
  yamagandam = excluded.yamagandam,
  nalla_neram = excluded.nalla_neram,
  notes = excluded.notes,
  published = excluded.published;

-- 12 rasis × daily / weekly / monthly for the sample window, all published.
insert into public.rasi_palan (
  rasi, period, start_date, end_date, text_ta,
  lucky_number, lucky_colour_ta, lucky_direction_ta, published
)
select
  c.rasi,
  p.period,
  p.start_date,
  p.end_date,
  format(
    '[மாதிரி / SAMPLE] %s பலன் · %s. மாதிரி உரை — இங்கே பலன் வரும். இது உண்மையான கணிப்பு அல்ல.',
    p.label_ta,
    c.name_ta
  ),
  '[மாதிரி / SAMPLE] எண்',
  '[மாதிரி / SAMPLE] நிறம்',
  '[மாதிரி / SAMPLE] திசை',
  true
from public.rasi_catalog c
cross join (
  values
    ('daily'::public.rasi_period,   date '2026-12-06', date '2026-12-06', 'தினசரி'),
    ('weekly'::public.rasi_period,  date '2026-12-06', date '2026-12-12', 'வார'),
    ('monthly'::public.rasi_period, date '2026-12-01', date '2026-12-31', 'மாத')
) as p(period, start_date, end_date, label_ta)
on conflict (rasi, period, start_date) do update
set
  end_date = excluded.end_date,
  text_ta = excluded.text_ta,
  lucky_number = excluded.lucky_number,
  lucky_colour_ta = excluded.lucky_colour_ta,
  lucky_direction_ta = excluded.lucky_direction_ta,
  published = excluded.published;

-- One unpublished palan so RLS tests have a draft row.
insert into public.rasi_palan (
  rasi, period, start_date, end_date, text_ta, published
) values (
  'mesham',
  'daily',
  '2026-12-07',
  '2026-12-07',
  '[மாதிரி / SAMPLE] unpublished draft palan — tests only',
  false
)
on conflict (rasi, period, start_date) do update
set
  end_date = excluded.end_date,
  text_ta = excluded.text_ta,
  published = excluded.published;

insert into public.posts (
  title_ta, slug, excerpt, body, cover_image, category, tags,
  published_at, seo_title, seo_description, og_image
) values
  (
    '[மாதிரி / SAMPLE] மாதிரிக் கட்டுரை — இங்கே தலைப்பு வரும்',
    'sample-article-one',
    '[மாதிரி / SAMPLE] இது ஒரு மாதிரி சுருக்கம் மட்டும்.',
    E'# [மாதிரி / SAMPLE]\n\nஇது மாதிரி உரை மட்டும். உண்மையான கட்டுரை இங்கே வரும்.\n\nஇங்கே மேலும் பத்திகள் வரும்.',
    'posts/sample-article-one/cover.webp',
    '[மாதிரி / SAMPLE] பொது',
    array['[மாதிரி / SAMPLE]', 'ஜோதிடம்'],
    timestamptz '2026-12-05 10:00:00+05:30',
    '[மாதிரி / SAMPLE] மாதிரிக் கட்டுரை — ஆன்மீகச் சுடர்',
    '[மாதிரி / SAMPLE] மாதிரி விளக்கம் — உண்மையான கட்டுரை அல்ல.',
    'posts/sample-article-one/og.webp'
  ),
  (
    '[மாதிரி / SAMPLE] மாதிரிக் கட்டுரை — இரண்டாம் தலைப்பு இங்கே வரும்',
    'sample-article-two',
    '[மாதிரி / SAMPLE] இரண்டாம் கட்டுரையின் மாதிரி சுருக்கம்.',
    E'# [மாதிரி / SAMPLE]\n\nஇரண்டாம் மாதிரி கட்டுரை உரை.',
    'posts/sample-article-two/cover.webp',
    '[மாதிரி / SAMPLE] பரிகாரம்',
    array['[மாதிரி / SAMPLE]'],
    timestamptz '2026-12-04 10:00:00+05:30',
    '[மாதிரி / SAMPLE] இரண்டாம் தலைப்பு',
    '[மாதிரி / SAMPLE] மாதிரி விளக்கம்.',
    'posts/sample-article-two/og.webp'
  ),
  (
    '[மாதிரி / SAMPLE] மாதிரிக் கட்டுரை — மூன்றாம் தலைப்பு இங்கே வரும்',
    'sample-article-three',
    '[மாதிரி / SAMPLE] மூன்றாம் கட்டுரையின் மாதிரி சுருக்கம்.',
    E'# [மாதிரி / SAMPLE]\n\nமூன்றாம் மாதிரி கட்டுரை உரை.',
    'posts/sample-article-three/cover.webp',
    '[மாதிரி / SAMPLE] கிரகங்கள்',
    array['[மாதிரி / SAMPLE]'],
    timestamptz '2026-12-03 10:00:00+05:30',
    '[மாதிரி / SAMPLE] மூன்றாம் தலைப்பு',
    '[மாதிரி / SAMPLE] மாதிரி விளக்கம்.',
    'posts/sample-article-three/og.webp'
  ),
  (
    '[மாதிரி / SAMPLE] வரைவுக் கட்டுரை (unpublished)',
    'sample-draft-unpublished',
    '[மாதிரி / SAMPLE] இந்த வரைவு அநாமதேய வாசிப்பவருக்கு தெரியக்கூடாது.',
    E'# [மாதிரி / SAMPLE]\n\nDraft body for RLS tests.',
    'posts/sample-draft-unpublished/cover.webp',
    '[மாதிரி / SAMPLE] வரைவு',
    array['[மாதிரி / SAMPLE]', 'draft'],
    null,
    null,
    null,
    null
  )
on conflict (slug) do update
set
  title_ta = excluded.title_ta,
  excerpt = excluded.excerpt,
  body = excluded.body,
  cover_image = excluded.cover_image,
  category = excluded.category,
  tags = excluded.tags,
  published_at = excluded.published_at,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  og_image = excluded.og_image;

-- Tamil translations for every seeded post. Other languages stay empty until the owner writes them.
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
on conflict (post_id, lang) do update
set
  title = excluded.title,
  excerpt = excluded.excerpt,
  body = excluded.body,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  cover_alt = excluded.cover_alt,
  published = excluded.published;

-- Placeholder YouTube URLs (first YouTube video) so the URL check passes; titles are sample only.
insert into public.videos (youtube_url, title, published, sort_order)
select v.youtube_url, v.title, v.published, v.sort_order
from (
  values
    ('https://www.youtube.com/watch?v=jNQXAC9IVRw', '[மாதிரி / SAMPLE] மாதிரி வீடியோ — இங்கே தலைப்பு வரும்', true, 1),
    ('https://youtu.be/jNQXAC9IVRw', '[மாதிரி / SAMPLE] மாதிரி வீடியோ — இரண்டாம் தலைப்பு', true, 2),
    ('https://www.youtube.com/watch?v=jNQXAC9IVRw', '[மாதிரி / SAMPLE] மாதிரி வீடியோ — மூன்றாம் தலைப்பு', true, 3),
    ('https://www.youtube.com/watch?v=jNQXAC9IVRw', '[மாதிரி / SAMPLE] unpublished draft video', false, 99)
) as v(youtube_url, title, published, sort_order)
where not exists (
  select 1 from public.videos existing
  where existing.title = v.title
);

insert into public.consultations (service, description, whatsapp_text, published, sort_order)
select c.service, c.description, c.whatsapp_text, c.published, c.sort_order
from (
  values
    (
      '[மாதிரி / SAMPLE] ஜாதகம் பார்த்தல்',
      '[மாதிரி / SAMPLE] மாதிரி உரை — இங்கே சேவை விவரம் வரும்.',
      '[மாதிரி / SAMPLE] வணக்கம், ஜாதகம் பார்த்தல் குறித்து அறிய விரும்புகிறேன்.',
      true, 1
    ),
    (
      '[மாதிரி / SAMPLE] திருமண பொருத்தம்',
      '[மாதிரி / SAMPLE] மாதிரி உரை — இங்கே சேவை விவரம் வரும்.',
      '[மாதிரி / SAMPLE] வணக்கம், திருமண பொருத்தம் குறித்து அறிய விரும்புகிறேன்.',
      true, 2
    ),
    (
      '[மாதிரி / SAMPLE] பெயர் சூட்டுதல்',
      '[மாதிரி / SAMPLE] மாதிரி உரை — இங்கே சேவை விவரம் வரும்.',
      '[மாதிரி / SAMPLE] வணக்கம், பெயர் சூட்டுதல் குறித்து அறிய விரும்புகிறேன்.',
      true, 3
    ),
    (
      '[மாதிரி / SAMPLE] unpublished draft service',
      '[மாதிரி / SAMPLE] should be hidden from anon',
      '[மாதிரி / SAMPLE]',
      false, 99
    )
) as c(service, description, whatsapp_text, published, sort_order)
where not exists (
  select 1 from public.consultations existing
  where existing.service = c.service
);

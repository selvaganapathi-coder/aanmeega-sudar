# Content contract — ஆன்மீகச் சுடர் (Aanmeega Sudar)

This file describes the Supabase contract the frontend uses. It follows Backend's contract
(`aanmeega-sudar-backend/docs/API.md`, 6 Dec 2026) — the schema, RLS and storage live in the
migrations copied into `supabase/migrations/` (source of truth: Backend's repo). Frontend code:
`src/content/supabaseAdapter.ts`.

**Status (6 Dec 2026, evening):** Backend's project is live at
`https://wniriysjehrkypcodnuz.supabase.co` (free tier, `ap-south-1`). This frontend still
defaults to the **sample adapter** until Cloudflare Pages is given both env vars below.
Do not put the service role key, the database password, or the test admin password in
Pages, git, or chat. The publishable / anon key only.

Live contract: `aanmeega-sudar-backend/docs/API.md` (also `/workspace/share/aanmeega-sudar-backend/API.md`).

## Switching adapters

| Env var | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | `https://<project-ref>.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | publishable / anon key **only** (never `service_role`) |

Both empty → sample adapter (default). Both set → Supabase adapter. The Supabase client is
lazy-loaded, so the sample build doesn't ship it. No secrets are committed; see `.env.example`.

## Auth (admin)

- Supabase Auth, email + password: `supabase.auth.signInWithPassword({ email, password })`.
- Public sign-up stays **off**; users are created in the Supabase dashboard.
- A user is an admin only when their `auth.users.id` is in `private.admins` (SQL only).
- After sign-in the UI calls `rpc('is_admin')`; non-admins see "not an admin" and cannot write
  (RLS enforces it anyway).

## Tables used (public read via RLS, admin write)

| Table | Anon reads | Frontend query | Admin screen |
| --- | --- | --- | --- |
| `rasi_palan` | `published = true` | latest `start_date <= today (IST)` per rasi & period | Rasi palan (12 rasis × daily / weekly / monthly) |
| `panchangam` | `published = true` | latest `date <= today` | Panchangam |
| `posts` | `published_at <= now()` | list by `published_at desc`; one by `slug` | Blogs (rich text, cover) |
| `videos` | `published = true` | `order by sort_order` | Videos (YouTube links) |
| `consultations` | `published = true` | `order by sort_order` | Consultation cards |
| `rasi_catalog` | all | not read (the 12 rasis are static in `src/content/rasi.ts`, same keys) | — |
| `site_settings` | single row | not read in v1 (business details come from `src/config/site.ts`) | — |

### Column mapping

| Table.column | UI field | Notes |
| --- | --- | --- |
| `rasi_palan.rasi / period / start_date` | `rasi / period / periodStart` | Upsert on `(rasi, period, start_date)`. Weekly start = Monday; monthly start = 1st. |
| `rasi_palan.end_date` | — | Computed by the frontend on save (same day / +6 days / last day of month). |
| `rasi_palan.text_ta` | `body` | |
| `rasi_palan.lucky_number / lucky_colour_ta / lucky_direction_ta` | lucky tiles | Optional. |
| `rasi_palan.published` | — | Admin saves with `published = true` (no draft palan in v1). |
| `panchangam.date, thithi, nakshatram, yogam, rahu_kalam, yamagandam, nalla_neram, notes, published` | same | Home strip shows thithi, nakshatram, rahu kalam, nalla neram. Upsert on `date`. |
| `posts.title_ta, slug, excerpt, body, category, tags, seo_title, seo_description, og_image` | same | `body` is sanitised HTML from the admin editor (DOMPurify on save and on render). |
| `posts.published_at` | `status` + date | `null` = draft; Publish sets it to the chosen date. |
| `posts.cover_image` | cover | Stored as a bucket path (`posts/{slug}/cover-<ts>.webp`); absolute URLs also accepted. |
| `videos.youtube_url, title, published, sort_order` | same | Admin accepts youtube.com / youtu.be links and saves `https://www.youtube.com/watch?v=<id>`. Thumbnail from `i.ytimg.com`. |
| `consultations.service, description, whatsapp_text, published, sort_order` | card title, text, WhatsApp button | WhatsApp link: `https://wa.me/919894958643?text=<whatsapp_text>`. |

Sample rows: Backend's seed prefixes text with `[மாதிரி / SAMPLE]`; the frontend detects that
prefix and shows the "மாதிரி உள்ளடக்கம் / Sample content" label.

## Storage

Bucket `images` — public read; admin-only insert / update / delete; 5 MiB; jpeg, png, webp, gif, svg.
The admin resizes covers in the browser (max 1600 px, WebP) before upload to
`posts/{slug}/cover-<timestamp>.webp`, then stores that path in `posts.cover_image`.
Public URL: `{SUPABASE_URL}/storage/v1/object/public/images/{path}`.

## Build-time use

`scripts/postbuild.mjs` (on Cloudflare Pages builds with the env vars set) reads published posts
with the anon key via REST to prerender article meta / OG tags and list them in `sitemap.xml`.

## Gaps between Backend's contract and the UI (for Backend)

1. **`consultations` has no price, English text, image or "featured" flag.** The Services & Pricing
   page and the policy pages therefore use the owner's price list in `src/config/services.ts`
   (₹100 / 200 / 300 / 400 / 300 / 1000). If prices should be editable from the admin, add
   `price_inr int`, `service_en text`, `description_en text`, `image text`, `featured boolean`.
2. **`site_settings` has no email, phone, address or legal name.** Verification pages need these
   spelled identically everywhere, so they live in `src/config/site.ts`. `site_settings` is not read in v1.
   If they should be admin-editable, add `email`, `phone`, `address`, `legal_name`.
3. **`posts`** has no `author`, `cover_alt` or read time: author is fixed to மோக்ஷிதா ஜோதிடம், the
   alt text falls back to the title, and read time is computed from the body. A `cover_alt text`
   column would help accessibility.
4. **`videos`** has no duration, description or published date: cards show the YouTube thumbnail and
   title only; `created_at` stands in for the date.
5. **No `is_sample` column:** sample detection relies on the `[மாதிரி` prefix.
6. **`rasi_palan.published`:** the admin always publishes. Say so if a draft/schedule flow is wanted.

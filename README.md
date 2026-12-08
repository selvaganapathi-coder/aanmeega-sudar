# ஆன்மீகச் சுடர் (Aanmeega Sudar) — website

Tamil-first astrology content site by **Mokshitha Jothidam** (மோக்ஷிதா ஜோதிடம்).
React 19 + Vite + TypeScript, static hosting on Cloudflare Pages, content from Supabase
(or built-in labelled sample content until Supabase is connected).

## Scripts

```bash
npm ci
npm run dev          # local dev server
npm run typecheck    # tsc
npm run lint         # eslint
npm run build        # tsc + vite build + scripts/postbuild.mjs (per-route meta, sitemap.xml, robots.txt)
npx vite preview --port 4173 & node scripts/screenshots.mjs screenshots   # Playwright, 1440 + 390
```

## Where things are

| Path | What |
| --- | --- |
| `src/config/site.ts` | Business name, legal name, address, email, phone/WhatsApp, delivery & refund terms. **Placeholders `[ADDRESS]`, `[LEGAL NAME]` live here.** |
| `src/config/services.ts` | Owner's price list (INR) for Services & Pricing and the policy pages. |
| `src/content/policies.ts` | Full Tamil + English text of Terms, Privacy, Refund & Cancellation, Service Delivery, Disclaimer. |
| `src/content/` | Typed content repo: `repo.ts` (interfaces), `sampleAdapter.ts` (default), `supabaseAdapter.ts`. |
| `src/admin/` | Admin panel (`/admin`) — rasi palan, panchangam, blogs (rich text + cover), videos, consultation. |
| `src/styles/design.css` | Approved Theme 1 Original design CSS (from the design pack). |
| `docs/CONTENT_CONTRACT.md` | Supabase tables / RLS / storage the frontend expects, and open gaps. |
| `supabase/` | Backend's migrations, seed and RLS tests (copied from `aanmeega-sudar-backend`). |

## Routes

`/`, `/rasi-palan`, `/rasi-palan/:rasi` (mesham … meenam), `/blog`, `/blog/:slug`, `/videos`,
`/consultation`, `/pricing`, `/about`, `/contact`, `/terms`, `/privacy`, `/refund-policy`,
`/service-delivery`, `/disclaimer`, `/admin`.

## Cloudflare Pages settings (connect the GitHub repo in the Cloudflare dashboard)

| Setting | Value |
| --- | --- |
| Framework preset | None (or "Vite") |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node version | env var `NODE_VERSION` = `24` (needs 22.18+; the postbuild script imports .ts files) |
| Env vars (preview) | `VITE_NOINDEX=1`, `VITE_SITE_URL=https://aanmeega-sudar.pages.dev` |
| Env vars (later, Supabase) | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (anon/publishable key only) |

- SPA fallback: `public/_redirects` → `/*  /index.html  200` (prerendered `*.html` files are served first).
- Headers: `public/_headers` (cache rules; preview builds add `X-Robots-Tag: noindex`).
- Preview builds (`VITE_NOINDEX` unset or `1`) add `<meta name="robots" content="noindex, nofollow">`
  and `robots.txt` → `Disallow: /`. Set `VITE_NOINDEX=0` only when the site is approved to go public
  on its own domain.
- Manual deploy alternative: `npx wrangler pages deploy dist --project-name aanmeega-sudar` (needs a
  logged-in Cloudflare account or `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`).

No custom domain is connected. No payment gateway is integrated.

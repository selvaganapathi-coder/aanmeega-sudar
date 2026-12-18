# AI ஜோதிடர் (/ai-jothidar)

New page inside the existing site. Code: `src/features/ai-jothidar/`. Existing pages are unchanged; wiring only:
route in `src/App.tsx`, nav + footer link in `Layout.tsx`, admin tab in `AdminApp.tsx`, SEO entry in `src/seo/routes.ts`,
admin shell copy in `scripts/postbuild.mjs`, deps `astronomy-engine`, `jspdf`, `html2canvas-pro`.

## What customers get
- Birth form (place search over 1,100+ Indian towns, or lat/lon) → Lahiri sidereal chart: lagna, rasi, nakshatra/pada,
  planet table, South-Indian rasi + navamsa charts, Vimshottari dasa/bhukti, today's transits, lagna palan.
- Q&A in the owner's fixed answer format (Tamil default / English), AI (Gemini via Edge Function) with a rule-based fallback.
- Jathagam PDF (Tamil, rendered via canvas), 2027 palan, one-time menu (₹100 … ₹1,700), manual UPI/Razorpay.me/WhatsApp
  payment + UTR, admin approval.

## Subscription plans (owner's final list, 16 Dec 2026) — seeded in `aj_config` key `plans`
| Plan | Price / 30 days | AI questions per day | Jathagam PDF / month |
|---|---|---|---|
| m99 | ₹99 | 1 | – |
| m199 | ₹199 | 3 | – |
| m500 (Most popular) | ₹500 | 8 | 1 |
| m1000 | ₹1000 | "வரம்பற்ற கேள்விகள்" (hidden fair-use cap, default 30/day) | 1 |

- Daily allowance resets at 00:00 IST; unused questions do not carry over.
- One-time ₹100 question credits stack on top (used after the day's plan allowance).
- Chat shows **இன்று மீதம்: X/Y கேள்விகள்** (unlimited plan shows **வரம்பற்ற கேள்விகள்**, never the cap).
- Site-wide daily AI cap (`globalDailyAiCap`, default 300): after it, answers come from the rule engine.
- Renewal extends from the current expiry. Admin edits plans, prices, fair-use cap and AI cap in **/admin/ai-jothidar → திட்டங்கள்**.
- All limits are enforced in SECURITY DEFINER SQL (`aj_reserve_question`, `aj_use_pdf`, `aj_approve_order`); order amounts
  are reset to the server price by a trigger, UTRs are unique.
- Auto-debit later: swap `SUBSCRIPTION_PROVIDER` in `subscriptions.ts` to Razorpay Subscriptions and call
  `aj_approve_order` from the webhook.

## Setup / live status (16 Dec 2026)
Done on Supabase project `wniriysjehrkypcodnuz` (preview testing; the public site does not link to it until merge):
1. Migration `supabase/migrations/20261216180000_ai_jothidar.sql` applied (also in the backend repo; recorded in `supabase_migrations.schema_migrations`). It only adds `aj_*` tables/functions.
2. Auth: **Anonymous sign-ins on**, "Allow new users to sign up" on (required by Supabase for anonymous users). Email sign-ups still need email confirmation, and every existing table's writes stay admin-only (`private.is_admin()`).
3. Edge Function `ai-jothidar` deployed (verify_jwt on). Secrets: `GEMINI_API_KEY`, `GEMINI_MODEL` (gemini-3.5-flash, thinking level low), `GEMINI_FALLBACK_MODEL` (gemini-3.5-flash-lite), `AJ_AI_PER_MINUTE` (4). gemini-2.5-flash is not available to new keys.
4. Payment buttons: `VITE_AJ_RAZORPAY_ME_URL` (default https://razorpay.me/@onservice — Chairman to confirm) and `VITE_AJ_UPI_ID` (empty → UPI button hidden). WhatsApp booking is always shown. Approval is manual (UTR); Razorpay Subscriptions auto-debit is a later step the Chairman manages.

Edge Function design: the Tamil system prompt is fixed on the server; the browser sends only the computed chart facts; the question text and language are read from the reserved `aj_questions` row; each question can use Gemini once; at most `AJ_AI_PER_MINUTE` AI answers per user per minute; CORS is limited to the Pages site, its previews and localhost; Gemini 429/5xx/timeouts are retried (primary → fallback → primary within 40 s), then the browser shows the rule-based answer (it waits up to 50 s).

## Tests
- SQL: `psql -f supabase/tests/002_ai_jothidar.sql` after migrations (plans, IST reset, stacking, fair-use cap, PDF allowance, RLS).
- E2E (sample mode, mock AI): `npm run build && npm run preview` then `node scripts/e2e-ai-jothidar.mjs http://localhost:4173`.

// Subscription SYSTEM, fully data-driven. Plans (name, price, period, daily AI question limit, monthly credits,
// features and gated content) and the global daily AI cap come from the settings document
// `aj_config` key 'plans' (Supabase) — or the local sample store — and are edited by the admin.
// Manual renewals today: pay (Razorpay link / UPI) → UTR → admin approves → plan active until expiresAt.
// Later: Razorpay Subscriptions (auto-debit) can call the same SQL activation (aj_activate_subscription)
// from a server webhook instead of the admin button — set SUBSCRIPTION_PROVIDER to 'razorpay' then.
import * as A from 'astronomy-engine'
import type { Chart } from './astro/core.ts'
import { fmtDate, sidereal } from './astro/core.ts'
import { dailyPalan, panchangAt } from './astro/panchang.ts'
import { NAK_TA, RASI_TA, WEEKDAY_TA, PLANET_TA, type PlanetKey } from './astro/names.ts'

export type Gate = 'daily_palan' | 'monthly_palan' | 'good_days' | 'palan2027' | 'festival_parihara'
export const GATE_TA: Record<Gate, string> = { daily_palan: 'தினசரி நட்சத்திர பலன்', monthly_palan: 'மாத பலன்', good_days: 'நல்ல நாட்கள்', palan2027: '2027 பலன்', festival_parihara: 'பண்டிகை பரிகாரம்' }
export interface Plan {
  id: string; nameTa: string; nameEn: string; price: number; periodDays: number
  dailyQuestions: number          // AI questions per day (resets 00:00 IST, no carry-over)
  unlimited?: boolean             // shown as "வரம்பற்ற கேள்விகள்"; a hidden fair-use cap applies (fairUseCap)
  pdfPerMonth?: number            // Jathagam PDFs included per 30-day period
  popular?: boolean               // "most popular" badge
  monthlyCredits: number          // extra one-time credits granted per 30 days (0 = none)
  gates: Gate[]                   // plan-gated content
  features: string[]              // marketing bullet points (Tamil)
  active: boolean
}
export interface PlansConfig { plans: Plan[]; globalDailyAiCap: number; fairUseCap: number; placeholder?: boolean; updatedAt?: string }

/** Owner's final plans (16 Dec 2026). All monthly (30 days). Admin edits them in /admin/ai-jothidar → திட்டங்கள். */
export const DEFAULT_PLANS: PlansConfig = {
  globalDailyAiCap: 300,   // all AI answers per day across the site (protects the Gemini quota); rule-based answers after that
  fairUseCap: 30,          // hidden daily cap for "unlimited" plans
  plans: [
    { id: 'm99', nameTa: 'தினம் 1 கேள்வி', nameEn: '1 question a day', price: 99, periodDays: 30, dailyQuestions: 1, monthlyCredits: 0, gates: [], features: ['தினமும் 1 AI கேள்வி'], active: true },
    { id: 'm199', nameTa: 'தினம் 3 கேள்விகள்', nameEn: '3 questions a day', price: 199, periodDays: 30, dailyQuestions: 3, monthlyCredits: 0, gates: [], features: ['தினமும் 3 AI கேள்விகள்'], active: true },
    { id: 'm500', nameTa: 'தினம் 8 கேள்விகள் + ஜாதக PDF', nameEn: '8 questions a day + Jathagam PDF', price: 500, periodDays: 30, dailyQuestions: 8, monthlyCredits: 0, pdfPerMonth: 1, popular: true, gates: [], features: ['தினமும் 8 AI கேள்விகள்', 'மாதம் 1 ஜாதக PDF'], active: true },
    { id: 'm1000', nameTa: 'வரம்பற்ற கேள்விகள் + ஜாதக PDF', nameEn: 'Unlimited questions + Jathagam PDF', price: 1000, periodDays: 30, dailyQuestions: 30, unlimited: true, monthlyCredits: 0, pdfPerMonth: 1, gates: [], features: ['வரம்பற்ற AI கேள்விகள்', 'மாதம் 1 ஜாதக PDF'], active: true },
  ],
}
export const SUBSCRIPTION_PROVIDER: 'manual' | 'razorpay' = 'manual'
export const planItemId = (planId: string) => 'plan:' + planId

export interface SubState { expiresAt: number; startedAt: number; lastCreditAt: number }
export type Subs = Record<string, SubState>
const DAY = 86400000

export function validatePlans(x: unknown): PlansConfig {
  const c = x as PlansConfig
  if (!c || !Array.isArray(c.plans)) throw new Error('plans must be an array')
  for (const p of c.plans) {
    if (!/^[a-z0-9_-]{2,30}$/.test(p.id)) throw new Error('bad plan id: ' + p.id)
    if (!(p.price > 0) || !(p.periodDays > 0) || !(p.dailyQuestions >= 0)) throw new Error('bad numbers in ' + p.id)
    p.monthlyCredits ??= 0; p.gates ??= []; p.features ??= []; p.active ??= true
  }
  if (!(c.globalDailyAiCap >= 0)) throw new Error('globalDailyAiCap must be >= 0')
  c.fairUseCap ??= 30
  if (!(c.fairUseCap >= 1)) throw new Error('fairUseCap must be >= 1')
  return c
}

/** Active plans, best first (highest daily limit, then price). */
export function activePlans(cfg: PlansConfig, subs: Subs | undefined, now = Date.now()): Plan[] {
  return cfg.plans.filter((p) => (subs?.[p.id]?.expiresAt ?? 0) > now).sort((a, b) => Number(!!b.unlimited) - Number(!!a.unlimited) || b.dailyQuestions - a.dailyQuestions || b.price - a.price)
}
/** Effective daily allowance; unlimited plans use the hidden fair-use cap. */
export const dailyLimit = (cfg: PlansConfig, subs: Subs | undefined, now = Date.now()) => Math.max(0, ...activePlans(cfg, subs, now).map((p) => (p.unlimited ? cfg.fairUseCap : p.dailyQuestions)))
export const isUnlimitedPlan = (cfg: PlansConfig, subs: Subs | undefined, now = Date.now()) => activePlans(cfg, subs, now).some((p) => p.unlimited)
export const pdfAllowance = (cfg: PlansConfig, subs: Subs | undefined, now = Date.now()) => Math.max(0, ...activePlans(cfg, subs, now).map((p) => p.pdfPerMonth ?? 0))
/** Start of the current 30-day period of the best PDF plan (for counting monthly PDFs). */
export const pdfPeriodStart = (cfg: PlansConfig, subs: Subs | undefined, now = Date.now()) => {
  const p = activePlans(cfg, subs, now).filter((x) => (x.pdfPerMonth ?? 0) > 0)[0]; const st = p ? subs![p.id].startedAt : now
  return st + Math.floor((now - st) / (30 * DAY)) * 30 * DAY
}
export const canSee = (cfg: PlansConfig, subs: Subs | undefined, gate: Gate, now = Date.now()) => activePlans(cfg, subs, now).some((p) => p.gates.includes(gate))

/** Banner: a plan expiring within 3 days, or (with no active plan) one that expired in the last 7 days. */
export function expiryNotice(cfg: PlansConfig, subs: Subs | undefined, now = Date.now()): { plan: Plan; days: number; expired: boolean } | null {
  const act = activePlans(cfg, subs, now)
  for (const p of cfg.plans) {
    const s = subs?.[p.id]; if (!s) continue
    const left = (s.expiresAt - now) / DAY
    if (left > 0 && left <= 3) return { plan: p, days: Math.ceil(left), expired: false }
    if (left <= 0 && left > -7 && !act.length) return { plan: p, days: 0, expired: true }
  }
  return null
}
export function activate(subs: Subs | undefined, plan: Plan, now = Date.now()): Subs {
  const cur = subs?.[plan.id]; const live = cur && cur.expiresAt > now
  return { ...subs, [plan.id]: { startedAt: live ? cur.startedAt : now, expiresAt: (live ? cur.expiresAt : now) + plan.periodDays * DAY, lastCreditAt: now } }
}
/** Optional monthly credits for plans that define monthlyCredits (one grant per 30 days while active). */
export function monthlyCreditsDue(cfg: PlansConfig, subs: Subs | undefined, now = Date.now()): { add: number; subs: Subs } {
  let add = 0; const out: Subs = { ...subs }
  for (const p of cfg.plans) {
    const s = out[p.id]; if (!s || !p.monthlyCredits) continue
    let last = s.lastCreditAt
    while (last + 30 * DAY <= Math.min(now, s.expiresAt) && add < 24) { last += 30 * DAY; add += p.monthlyCredits }
    out[p.id] = { ...s, lastCreditAt: last }
  }
  return { add, subs: out }
}
/** Start of today in IST (the daily counter resets at 00:00 IST). */
export const istDayStart = (now = Date.now()) => { const ist = now + 5.5 * 3600000; return ist - (ist % DAY) - 5.5 * 3600000 }

// ---------- plan-gated content ----------
export function todayPalan(c: Chart, now = Date.now()) {
  const p = panchangAt(now)
  return { ...dailyPalan(c.planets.mo.nak, c.planets.mo.rasi, p, 'ta'), nak: NAK_TA[p.nak], weekday: WEEKDAY_TA[p.weekday] }
}
/** Good days in a month: favourable tara bala and no chandrashtamam (moon at 6 AM IST). */
export function goodDays(c: Chart, year: number, month: number) {
  const out: { date: string; weekday: string; nak: string }[] = []
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  for (let d = 1; d <= days; d++) {
    const ms = Date.UTC(year, month, d, 0, 30)
    const p = panchangAt(ms); const dp = dailyPalan(c.planets.mo.nak, c.planets.mo.rasi, p, 'ta')
    if (dp.good) out.push({ date: fmtDate(ms), weekday: WEEKDAY_TA[p.weekday], nak: NAK_TA[p.nak] })
  }
  return out
}
const SUN_TA: Record<number, string> = { 1: 'உடல் சோர்வு; ஓய்வு அவசியம்', 2: 'செலவுகள் கூடும்; பேச்சில் கவனம்', 3: 'முயற்சிகள் வெற்றி', 4: 'வீட்டில் சிறு சலசலப்பு', 5: 'மனக்குழப்பம்; நிதானம்', 6: 'எதிர்ப்புகள் விலகும்; நல்ல மாதம்', 7: 'பயணங்கள்; உறவில் பொறுமை', 8: 'உடல்நலத்தில் கவனம்', 9: 'பெரியோர்களுடன் இணக்கம் தேவை', 10: 'வேலையில் முன்னேற்றம்', 11: 'லாபம், மகிழ்ச்சி', 12: 'சுப செலவுகள்' }
const GOOD: Record<string, number[]> = { su: [3, 6, 10, 11], ju: [2, 5, 7, 9, 11], sa: [3, 6, 11] }
export function monthlyPalan(c: Chart, year: number, month: number) {
  const t = A.MakeTime(new Date(Date.UTC(year, month, 15, 6)))
  const moon = c.planets.mo.rasi
  const lines: string[] = []; let score = 0
  for (const k of ['su', 'ju', 'sa'] as PlanetKey[]) {
    const r = Math.floor(sidereal(k, t) / 30); const h = ((r - moon + 12) % 12) + 1; const good = GOOD[k].includes(h)
    if (good) score++
    lines.push(PLANET_TA[k] + ' ' + RASI_TA[r] + ' — உங்கள் ராசிக்கு ' + h + '-ம் வீடு: ' + (k === 'su' ? SUN_TA[h] : good ? 'சாதகமான நிலை' : 'பொறுமை தேவை'))
  }
  const summary = score >= 2 ? 'இந்த மாதம் பொதுவாக நல்ல முன்னேற்றம் தரும்; முக்கிய முயற்சிகளை நல்ல நாட்களில் தொடங்குங்கள்.' : score === 1 ? 'கலவையான மாதம்; நிதானமாகத் திட்டமிட்டுச் செயல்படுங்கள்.' : 'பொறுமை தேவைப்படும் மாதம்; பெரிய முடிவுகளை நல்ல நாட்களில் மட்டும் எடுங்கள்.'
  return { summary, lines }
}
export const FESTIVAL_PARIHARA = [
  'தை அமாவாசை — முன்னோர் வழிபாடு, அன்னதானம்', 'மகா சிவராத்திரி — சிவன் கோவிலில் நெய் தீபம், வில்வ அர்ச்சனை', 'பங்குனி உத்திரம் — முருகன் கோவில் வழிபாடு',
  'ஆடிப் பெருக்கு — அம்மன் வழிபாடு', 'விநாயகர் சதுர்த்தி — அருகம்புல் மாலை, மோதகம்', 'நவராத்திரி — தினமும் மாலை விளக்கு', 'கார்த்திகை தீபம் — வீட்டில் 27 அகல் விளக்கு', 'வைகுண்ட ஏகாதசி — பெருமாள் தரிசனம்',
]
/** Monthly recurring revenue (₹): each active subscription's price spread over its period, in 30-day months. */
export function mrr(cfg: PlansConfig, subscribers: { plan: string; expiresAt: number }[], now = Date.now()) {
  return Math.round(subscribers.filter((s) => s.expiresAt > now).reduce((a, s) => { const p = cfg.plans.find((x) => x.id === s.plan); return a + (p ? (p.price * 30) / p.periodDays : 0) }, 0))
}

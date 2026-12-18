// Data layer for AI ஜோதிடர், following the site's pattern: Supabase when it is configured, otherwise a
// labelled sample/local mode that keeps everything in this browser (like src/content/sampleAdapter.ts).
// In Supabase mode every limit (credits, daily plan allowance, global AI cap, prices, plan activation)
// is enforced inside SECURITY DEFINER SQL functions (supabase/migrations/*_ai_jothidar.sql).
import type { SupabaseClient } from '@supabase/supabase-js'
import { CONTENT_MODE, SUPABASE_ANON_KEY, SUPABASE_URL } from '../../content/index.ts'
import { ajItem, type Grant } from './catalog.ts'
import { DEFAULT_PLANS, activate, dailyLimit, isUnlimitedPlan, istDayStart, monthlyCreditsDue, pdfAllowance, pdfPeriodStart, validatePlans, type PlansConfig, type Subs } from './subscriptions.ts'

export interface Account { credits: number; unlocks: Record<string, number | boolean>; unlimitedUntil: number; subs: Subs }
export interface Usage {
  dailyLimit: number; usedToday: number; credits: number; unlimited: boolean; unlimitedPlan: boolean; pdfLeft: number; freeLeft: number; freeTotal: number
  /** 1+1 free chats: guest (not logged in) gets guestFreeTotal (1); after Google sign-in, + signupBonus (1), so freeTotal 2. */
  isGuest: boolean; guestFreeTotal: number; signupBonus: number
}
/** Razorpay automatic monthly subscription (rows written only by the server). */
export interface AutoSub { id: string; plan: string; status: string; paidCount: number; currentEnd: number; chargeAt: number; cancelAtCycleEnd: boolean; createdAt: number }
export interface AutoStart { subscriptionId: string; keyId: string; amount: number }
export interface AutoPayApi {
  /** Server creates (or reuses) an unpaid Razorpay subscription for the site plan; price comes from the server. */
  start(plan: string): Promise<AutoStart>
  /** Server verifies the Checkout signature and the payment, then activates the plan. */
  verify(r: { razorpay_payment_id: string; razorpay_subscription_id: string; razorpay_signature: string }): Promise<void>
  /** Cancels the caller's own subscription at the end of the paid period. */
  cancel(): Promise<number>
  list(): Promise<AutoSub[]>
}
/** Free chats without login (guest). */
export const GUEST_FREE_CHATS = 1
/** Extra free chat after Google sign-in. */
export const SIGNUP_FREE_CHATS = 1
export const FREE_QUESTIONS = GUEST_FREE_CHATS
export type OrderStatus = 'pending' | 'approved' | 'rejected'
export interface Order { id: string; userId: string; email: string; itemId: string; amount: number; utr: string; phone: string; note: string; status: OrderStatus; delivered: boolean; createdAt: string }
export interface QRow { id: string; userId: string; profileName: string; question: string; lang: string; topic: string; status: string; answerText?: string; answer?: string; engine?: string; createdAt: string }
export interface AnswerLog { question: string; topic: string; lang: string; profileName: string; chartFacts: unknown; body: unknown; model: string; removedSentences: number; aiError: string | null }
export interface Subscriber { userId: string; email: string; plan: string; startedAt: number; expiresAt: number }
export interface Reserved { qid: string; source: 'daily' | 'credit' | 'unlimited' | 'trial'; aiAllowed: boolean }

export interface Backend {
  mode: 'local' | 'supabase'
  init(): Promise<void>
  uid(): string
  email(): string
  isGuest(): boolean
  plans(): Promise<PlansConfig>
  account(): Promise<Account>
  usage(): Promise<Usage>
  signInGoogle(): Promise<void>
  signOut(): Promise<void>
  createOrder(itemId: string, utr: string, phone: string, note: string): Promise<void>
  myOrders(): Promise<Order[]>
  /** Uses today's plan allowance first, then a purchased credit; creates the question atomically.
   *  Throws 'limit' when nothing is left. aiAllowed=false once the global daily AI cap is reached. */
  reserveQuestion(profileName: string, question: string, lang: string, topic: string): Promise<Reserved>
  saveAnswer(qid: string, a: { answerText: string; answer: string; engine: string }, log: AnswerLog): Promise<void>
  myQuestions(): Promise<QRow[]>
  claimMonthlyCredits(): Promise<number>
  /** True if a Jathagam PDF may be generated now: one-time Jathagam unlock, or the plan's monthly PDF allowance (consumed). */
  usePdf(): Promise<boolean>
  invokeAi?(qid: string, system: string, user: string): Promise<string>
  /** Automatic monthly subscriptions (Supabase mode only). */
  autoPay?: AutoPayApi
}
export interface AdminBackend {
  orders(status: OrderStatus): Promise<Order[]>
  approve(id: string): Promise<void>
  reject(id: string, reason: string): Promise<void>
  markDelivered(id: string): Promise<void>
  questions(): Promise<QRow[]>
  reanswer(qid: string, text: string): Promise<void>
  exportAnswers(): Promise<string>
  subscribers(): Promise<Subscriber[]>
  plans(): Promise<PlansConfig>
  savePlans(cfg: PlansConfig): Promise<void>
}

export const unlockedIn = (a: Account, k: string) => { const v = a.unlocks?.[k]; return typeof v === 'number' ? v > Date.now() : !!v }
export const hasUnlimited = (a: Account) => (a.unlimitedUntil ?? 0) > Date.now()
/** Price of an order item: one-time menu item or 'plan:<id>'. */
export const itemPrice = (itemId: string, cfg: PlansConfig) => itemId.startsWith('plan:') ? cfg.plans.find((p) => 'plan:' + p.id === itemId)?.price : ajItem(itemId)?.price
export const itemTitle = (itemId: string, cfg: PlansConfig) => itemId.startsWith('plan:') ? (cfg.plans.find((p) => 'plan:' + p.id === itemId)?.nameTa ?? itemId) + ' (சந்தா)' : ajItem(itemId)?.ta ?? itemId

export function applyGrant(a: Account, g: Grant, now = Date.now()): Account {
  const unlocks = { ...a.unlocks }
  for (const u of g.unlock ?? []) unlocks[u] = true
  if (g.family) unlocks.family = Number(unlocks.family ?? 0) + g.family
  return { ...a, credits: a.credits + (g.credits ?? 0), unlocks, unlimitedUntil: g.unlimitedDays ? Math.max(a.unlimitedUntil, now) + g.unlimitedDays * 86400000 : a.unlimitedUntil }
}

// ---------------- local (sample) mode ----------------
const LK = 'aj.local.v2'
type LogRow = AnswerLog & { id: string; uid: string; engine: string; answerText: string; createdAt: string }
interface LocalDb { uid: string; account: Account; orders: Order[]; questions: (QRow & { source?: string })[]; answers: LogRow[]; plans: PlansConfig; pdfs?: number[]; freeUsed?: number }
const fresh = (): LocalDb => ({ uid: 'local-' + Math.random().toString(36).slice(2, 10), account: { credits: 0, unlocks: {}, unlimitedUntil: 0, subs: {} }, orders: [], questions: [], answers: [], plans: structuredClone(DEFAULT_PLANS) })
const loadLocal = (): LocalDb => {
  try { const d = JSON.parse(localStorage.getItem(LK) || 'null') as LocalDb | null; if (d) return d } catch { /* fresh */ }
  return fresh()
}
const saveLocal = (d: LocalDb) => localStorage.setItem(LK, JSON.stringify(d))
const nid = () => Math.random().toString(36).slice(2) + Date.now().toString(36)
const todayCount = (d: LocalDb, pred: (q: LocalDb['questions'][number]) => boolean) => { const s = istDayStart(); return d.questions.filter((q) => Date.parse(q.createdAt) >= s && pred(q)).length }

export function createLocalBackend(): Backend & { admin: AdminBackend } {
  saveLocal(loadLocal())
  const tx = <T,>(f: (d: LocalDb) => T): T => { const d = loadLocal(); const r = f(d); saveLocal(d); return r }
  const admin: AdminBackend = {
    async orders(status) { return loadLocal().orders.filter((o) => o.status === status).reverse() },
    async approve(oid) {
      tx((d) => {
        const o = d.orders.find((x) => x.id === oid); if (!o || o.status !== 'pending') return
        o.status = 'approved'
        if (o.itemId.startsWith('plan:')) { const p = d.plans.plans.find((x) => 'plan:' + x.id === o.itemId); if (p) d.account.subs = activate(d.account.subs, p) }
        else { const it = ajItem(o.itemId); if (it) d.account = applyGrant(d.account, it.grant) }
      })
    },
    async reject(oid) { tx((d) => { const o = d.orders.find((x) => x.id === oid); if (o) o.status = 'rejected' }) },
    async markDelivered(oid) { tx((d) => { const o = d.orders.find((x) => x.id === oid); if (o) o.delivered = true }) },
    async questions() { return [...loadLocal().questions].reverse() },
    async reanswer(qid, text) { tx((d) => { const q = d.questions.find((x) => x.id === qid); if (q) { q.answerText = text; q.engine = 'jothidar'; q.status = 'answered' } }) },
    async exportAnswers() { return loadLocal().answers.map((a) => JSON.stringify(a)).join('\n') + '\n' },
    async subscribers() { const d = loadLocal(); return Object.entries(d.account.subs ?? {}).map(([plan, s]) => ({ userId: d.uid, email: '', plan, startedAt: s.startedAt, expiresAt: s.expiresAt })) },
    async plans() { return loadLocal().plans },
    async savePlans(cfg) { const v = validatePlans(cfg); tx((d) => { d.plans = { ...v, updatedAt: new Date().toISOString() } }) },
  }
  return {
    mode: 'local', admin,
    async init() { /* nothing to connect */ },
    uid: () => loadLocal().uid, email: () => '', isGuest: () => true,
    async plans() { return loadLocal().plans },
    async account() { return loadLocal().account },
    async usage() {
      const d = loadLocal()
      const ps = pdfPeriodStart(d.plans, d.account.subs)
      return { dailyLimit: dailyLimit(d.plans, d.account.subs), usedToday: todayCount(d, (q) => q.source === 'daily'), credits: d.account.credits, unlimited: hasUnlimited(d.account), unlimitedPlan: isUnlimitedPlan(d.plans, d.account.subs), pdfLeft: Math.max(0, pdfAllowance(d.plans, d.account.subs) - (d.pdfs ?? []).filter((t) => t >= ps).length), freeLeft: Math.max(0, GUEST_FREE_CHATS - (d.freeUsed ?? 0)), freeTotal: GUEST_FREE_CHATS, isGuest: true, guestFreeTotal: GUEST_FREE_CHATS, signupBonus: SIGNUP_FREE_CHATS }
    },
    async signInGoogle() { throw new Error('Google sign-in needs Supabase (sample mode)') },
    async signOut() { /* local */ },
    async createOrder(itemId, utr, phone, note) {
      const d0 = loadLocal(); const amount = itemPrice(itemId, d0.plans); if (!amount) throw new Error('unknown item')
      tx((d) => { d.orders.push({ id: nid(), userId: d.uid, email: '', itemId, amount, utr, phone, note, status: 'pending', delivered: false, createdAt: new Date().toISOString() }) })
    },
    async myOrders() { return [...loadLocal().orders].reverse() },
    async reserveQuestion(profileName, question, lang, topic) {
      return tx((d) => {
        let source: Reserved['source']
        if (hasUnlimited(d.account)) source = 'unlimited'
        else if (todayCount(d, (q) => q.source === 'daily') < dailyLimit(d.plans, d.account.subs)) source = 'daily'
        else if ((d.freeUsed ?? 0) < GUEST_FREE_CHATS) { d.freeUsed = (d.freeUsed ?? 0) + 1; source = 'trial' }
        else if (d.account.credits >= 1) { d.account.credits -= 1; source = 'credit' }
        else throw new Error('limit: guest free chat used; sign in for 1 more free chat')
        const aiAllowed = todayCount(d, () => true) < d.plans.globalDailyAiCap
        const qid = nid(); d.questions.push({ id: qid, userId: d.uid, profileName, question, lang, topic, status: 'asked', createdAt: new Date().toISOString(), source })
        return { qid, source, aiAllowed }
      })
    },
    async saveAnswer(qid, a, log) {
      tx((d) => {
        const q = d.questions.find((x) => x.id === qid); if (q) Object.assign(q, a, { status: 'answered' })
        d.answers.push({ id: qid, uid: d.uid, ...log, engine: a.engine, answerText: a.answerText, createdAt: new Date().toISOString() })
      })
    },
    async myQuestions() { return loadLocal().questions },
    async usePdf() {
      return tx((d) => {
        if (unlockedIn(d.account, 'jathagam')) return true
        const ps = pdfPeriodStart(d.plans, d.account.subs); const used = (d.pdfs ?? []).filter((t) => t >= ps).length
        if (used < pdfAllowance(d.plans, d.account.subs)) { d.pdfs = [...(d.pdfs ?? []), Date.now()]; return true }
        return false
      })
    },
    async claimMonthlyCredits() { return tx((d) => { const r = monthlyCreditsDue(d.plans, d.account.subs); d.account.subs = r.subs; d.account.credits += r.add; return r.add }) },
  }
}

// ---------------- Supabase mode ----------------
type Row = Record<string, unknown>
const s = (v: unknown) => (v == null ? '' : String(v))
const toOrder = (r: Row): Order => ({ id: s(r.id), userId: s(r.user_id), email: s(r.email), itemId: s(r.item_id), amount: Number(r.amount), utr: s(r.utr), phone: s(r.phone), note: s(r.note), status: r.status as OrderStatus, delivered: !!r.delivered, createdAt: s(r.created_at) })
const toQ = (r: Row): QRow => ({ id: s(r.id), userId: s(r.user_id), profileName: s(r.profile_name), question: s(r.question), lang: s(r.lang), topic: s(r.topic), status: s(r.status), answerText: r.answer_text ? s(r.answer_text) : undefined, answer: r.answer ? JSON.stringify(r.answer) : undefined, engine: r.engine ? s(r.engine) : undefined, createdAt: s(r.created_at) })
function check<T>(r: { data: T; error: { message: string } | null }): T { if (r.error) throw new Error(r.error.message); return r.data }
const loadPlans = async (sb: SupabaseClient): Promise<PlansConfig> => {
  const r = check(await sb.from('aj_config').select('value').eq('key', 'plans').maybeSingle()) as Row | null
  try { return r?.value ? validatePlans(r.value) : DEFAULT_PLANS } catch { return DEFAULT_PLANS }
}

let customerClient: Promise<SupabaseClient> | null = null
/** Customer session uses its own storage key so it never mixes with an admin's /admin session. */
const customer = () => (customerClient ??= import('@supabase/supabase-js').then((m) => m.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'aj-customer-auth', detectSessionInUrl: true } })))

export function createSupabaseBackend(): Backend {
  let sb: SupabaseClient; let uid = ''; let email = ''; let anon = true
  const refresh = async () => { const { data } = await sb.auth.getUser(); uid = data.user?.id ?? ''; email = data.user?.email ?? ''; anon = !data.user || !!data.user.is_anonymous }
  return {
    mode: 'supabase',
    async init() {
      sb = await customer()
      const { data } = await sb.auth.getSession()
      // Back from a failed Google link (this Google account already belongs to an existing user): sign in to it.
      const back = new URLSearchParams(location.search + '&' + location.hash.replace(/^#/, ''))
      if (/identity_already_exists|already/i.test((back.get('error_code') ?? '') + ' ' + (back.get('error_description') ?? '')) && sessionStorage.getItem('aj.linkTried') !== '1') {
        sessionStorage.setItem('aj.linkTried', '1')
        await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/ai-jothidar?tab=ask' } })
        return
      }
      if (data.session && !data.session.user.is_anonymous) sessionStorage.removeItem('aj.linkTried')
      if (!data.session) check(await sb.auth.signInAnonymously())
      await refresh()
      check(await sb.rpc('aj_ensure_account'))
    },
    uid: () => uid, email: () => email, isGuest: () => anon,
    plans: () => loadPlans(sb),
    async account() {
      const r = check(await sb.from('aj_accounts').select('credits, unlocks, unlimited_until').eq('user_id', uid).maybeSingle()) as Row | null
      const rows = check(await sb.from('aj_subscriptions').select('plan, started_at, expires_at, last_credit_at').eq('user_id', uid)) as Row[]
      const subs: Subs = {}
      for (const x of rows) subs[s(x.plan)] = { startedAt: Date.parse(s(x.started_at)), expiresAt: Date.parse(s(x.expires_at)), lastCreditAt: Date.parse(s(x.last_credit_at)) }
      return { credits: Number(r?.credits ?? 0), unlocks: (r?.unlocks as Account['unlocks']) ?? {}, unlimitedUntil: r?.unlimited_until ? Date.parse(s(r.unlimited_until)) : 0, subs }
    },
    async usage() {
      const u = check(await sb.rpc('aj_usage_today')) as Row
      return { dailyLimit: Number(u.daily_limit ?? 0), usedToday: Number(u.used_today ?? 0), credits: Number(u.credits ?? 0), unlimited: !!u.unlimited, unlimitedPlan: !!u.unlimited_plan, pdfLeft: Number(u.pdf_left ?? 0), freeLeft: Number(u.free_left ?? 0), freeTotal: Number(u.free_total ?? (anon ? GUEST_FREE_CHATS : GUEST_FREE_CHATS + SIGNUP_FREE_CHATS)),
        isGuest: u.is_guest == null ? anon : !!u.is_guest, guestFreeTotal: Number(u.guest_free_total ?? GUEST_FREE_CHATS), signupBonus: Number(u.signup_bonus ?? SIGNUP_FREE_CHATS) }
    },
    async signInGoogle() {
      // Come back to the AI chat the customer was using.
      const redirectTo = location.origin + '/ai-jothidar?tab=ask'
      if (anon) {
        // Link Google to the guest session so the guest's questions and free-chat count carry over.
        const { error } = await sb.auth.linkIdentity({ provider: 'google', options: { redirectTo } })
        if (!error) return
        // Returning Google user: that Google account already exists, so sign in to it instead of getting stuck.
        if (/already|exists|linked/i.test(error.message + ' ' + (error.code ?? ''))) {
          const r2 = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })
          if (r2.error) throw new Error(r2.error.message)
          return
        }
        throw new Error(error.message)
      }
      const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })
      if (error) throw new Error(error.message)
    },
    async signOut() { await sb.auth.signOut(); check(await sb.auth.signInAnonymously()); await refresh(); check(await sb.rpc('aj_ensure_account')) },
    async createOrder(itemId, utr, phone, note) {
      // amount is checked server-side against aj_prices / aj_config plans (trigger aj_orders_check_price)
      const cfg = await loadPlans(sb); const amount = itemPrice(itemId, cfg); if (!amount) throw new Error('unknown item')
      check(await sb.from('aj_orders').insert({ item_id: itemId, item_title: itemTitle(itemId, cfg), amount, utr: utr.trim(), phone, note, email }))
    },
    async myOrders() { return (check(await sb.from('aj_orders').select('*').eq('user_id', uid).order('created_at', { ascending: false }).limit(50)) as Row[]).map(toOrder) },
    async reserveQuestion(profileName, question, lang, topic) {
      const r = check(await sb.rpc('aj_reserve_question', { p_profile_name: profileName, p_question: question, p_lang: lang, p_topic: topic })) as Row
      return { qid: s(r.qid ?? r.question_id), source: r.source as Reserved['source'], aiAllowed: !!r.ai_allowed }
    },
    async saveAnswer(qid, a, log) { check(await sb.rpc('aj_save_answer', { p_question_id: qid, p_answer_text: a.answerText, p_answer: JSON.parse(a.answer), p_engine: a.engine, p_log: log })) },
    async myQuestions() { return (check(await sb.from('aj_questions').select('*').eq('user_id', uid).order('created_at', { ascending: true }).limit(100)) as Row[]).map(toQ) },
    async claimMonthlyCredits() { return Number(check(await sb.rpc('aj_claim_monthly_credits')) ?? 0) },
    async usePdf() { return !!check(await sb.rpc('aj_use_pdf')) },
    async invokeAi(qid, _system, user) {
      // The system prompt lives in the Edge Function; only the computed chart facts are sent.
      const { data, error } = await sb.functions.invoke('ai-jothidar', { body: { questionId: qid, user } })
      if (error) throw new Error(error.message)
      return s((data as Row).text)
    },
    autoPay: {
      async start(plan) {
        const { data, error } = await sb.functions.invoke('aj-subscribe', { body: { action: 'create', plan } })
        if (error) throw new Error(await fnError(error))
        const d = data as Row
        return { subscriptionId: s(d.subscriptionId), keyId: s(d.keyId), amount: Number(d.amount) }
      },
      async verify(r) {
        const { error } = await sb.functions.invoke('aj-subscribe', { body: { action: 'verify', ...r } })
        if (error) throw new Error(await fnError(error))
      },
      async cancel() {
        const { data, error } = await sb.functions.invoke('aj-subscribe', { body: { action: 'cancel' } })
        if (error) throw new Error(await fnError(error))
        return Number((data as Row).cancelled ?? 0)
      },
      async list() {
        const rows = check(await sb.from('aj_rzp_subscriptions').select('id, plan, status, paid_count, current_end, charge_at, cancel_at_cycle_end, created_at').eq('user_id', uid).order('created_at', { ascending: false }).limit(20)) as Row[]
        const t = (v: unknown) => (v ? Date.parse(s(v)) : 0)
        return rows.map((x) => ({ id: s(x.id), plan: s(x.plan), status: s(x.status), paidCount: Number(x.paid_count ?? 0), currentEnd: t(x.current_end), chargeAt: t(x.charge_at), cancelAtCycleEnd: !!x.cancel_at_cycle_end, createdAt: t(x.created_at) }))
      },
    },
  }
}
/** Error code from an Edge Function error response (e.g. 'already_active'). */
async function fnError(e: unknown): Promise<string> {
  const ctx = (e as { context?: Response }).context
  try { if (ctx && typeof ctx.json === 'function') { const b = (await ctx.json()) as Row; if (b?.error) return s(b.error) } } catch { /* fall through */ }
  return (e as Error).message || 'error'
}

/** Admin side uses the site's existing admin session (default Supabase storage key, same as /admin) and private.is_admin() RLS. */
export function createSupabaseAdmin(): AdminBackend {
  let c: Promise<SupabaseClient> | null = null
  const sb = () => (c ??= import('@supabase/supabase-js').then((m) => m.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true } })))
  return {
    async orders(status) { return (check(await (await sb()).from('aj_orders').select('*').eq('status', status).order('created_at', { ascending: false }).limit(300)) as Row[]).map(toOrder) },
    async approve(oid) { check(await (await sb()).rpc('aj_approve_order', { p_order_id: oid })) },
    async reject(oid, reason) { check(await (await sb()).from('aj_orders').update({ status: 'rejected', reject_reason: reason }).eq('id', oid)) },
    async markDelivered(oid) { check(await (await sb()).from('aj_orders').update({ delivered: true }).eq('id', oid)) },
    async questions() { return (check(await (await sb()).from('aj_questions').select('*').order('created_at', { ascending: false }).limit(200)) as Row[]).map(toQ) },
    async reanswer(qid, text) { check(await (await sb()).from('aj_questions').update({ answer_text: text, engine: 'jothidar', status: 'answered' }).eq('id', qid)) },
    async exportAnswers() { return (check(await (await sb()).from('aj_answers').select('*').order('created_at', { ascending: false }).limit(10000)) as Row[]).map((r) => JSON.stringify(r)).join('\n') + '\n' },
    async subscribers() {
      const rows = check(await (await sb()).from('aj_subscriptions').select('user_id, email, plan, started_at, expires_at').order('expires_at', { ascending: true }).limit(5000)) as Row[]
      return rows.map((x) => ({ userId: s(x.user_id), email: s(x.email), plan: s(x.plan), startedAt: Date.parse(s(x.started_at)), expiresAt: Date.parse(s(x.expires_at)) }))
    },
    plans: async () => loadPlans(await sb()),
    async savePlans(cfg) { const v = validatePlans(cfg); check(await (await sb()).from('aj_config').upsert({ key: 'plans', value: { ...v, updatedAt: new Date().toISOString() } })) },
  }
}

let backend: Backend | null = null
export const getBackend = () => (backend ??= CONTENT_MODE === 'supabase' ? createSupabaseBackend() : createLocalBackend())
export const getAdminBackend = (): AdminBackend => (CONTENT_MODE === 'supabase' ? createSupabaseAdmin() : createLocalBackend().admin)

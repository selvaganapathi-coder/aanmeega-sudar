// Signed-payload tests: Razorpay subscription payment activates the plan automatically, exactly once per payment.
// No real payment. Prints no secrets.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHmac, randomBytes } from 'node:crypto'
const envf = (f) => Object.fromEntries(readFileSync(f, 'utf8').split('\n').filter((l) => l.includes('=') && !l.startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim().replace(/^"|"$/g, '')]))
const env = envf('/workspace/secrets/aanmeega-sudar.env'); const U = env.SUPABASE_URL, K = env.SUPABASE_ANON_KEY
const WH = envf('/workspace/secrets/aanmeega-razorpay-webhook.env').RAZORPAY_WEBHOOK_SECRET
const KS = process.env.RAZORPAY_KEY_SECRET, KID = process.env.RAZORPAY_KEY_ID
const sql = async (q) => { const r = await fetch('https://api.supabase.com/v1/projects/wniriysjehrkypcodnuz/database/query', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.SUPABASE_ACCESS_TOKEN, 'Content-Type': 'application/json', 'User-Agent': 'aj/1.0' }, body: JSON.stringify({ query: q }) }); return r.json() }
const res = []; const ok = (n, c, d = '') => { res.push({ n, pass: !!c, d: String(d).slice(0, 300) }); console.log((c ? 'PASS ' : 'FAIL ') + n + (d ? ' -> ' + String(d).slice(0, 220) : '')) }
const signup = async () => { const s = await (await fetch(U + '/auth/v1/signup', { method: 'POST', headers: { apikey: K, 'Content-Type': 'application/json' }, body: '{"data":{}}' })).json(); return { tok: s.access_token, uid: s.user.id } }
const H = (t) => ({ apikey: K, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' })
const rpc = async (t, n, b = {}) => { const r = await fetch(U + '/rest/v1/rpc/' + n, { method: 'POST', headers: H(t), body: JSON.stringify(b) }); return [r.status, await r.text()] }
const fn = async (t, body) => { const r = await fetch(U + '/functions/v1/aj-subscribe', { method: 'POST', headers: { ...H(t), Origin: 'https://feature-ai-jothidar.aanmeega-sudar.pages.dev' }, body: JSON.stringify(body) }); return [r.status, await r.json().catch(() => ({}))] }
const hook = async (obj, { secret = WH, id = 'evt_test_' + randomBytes(6).toString('hex') } = {}) => { const raw = JSON.stringify(obj); const sig = createHmac('sha256', secret).update(raw).digest('hex'); const r = await fetch(U + '/functions/v1/aj-razorpay-webhook', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-razorpay-signature': sig, 'x-razorpay-event-id': id }, body: raw }); return [r.status, await r.json().catch(() => ({}))] }

const A = await signup(); const SID = 'sub_AUTOTEST' + randomBytes(4).toString('hex'); const now = Math.floor(Date.now() / 1000)
const exp = async () => (await sql("select expires_at from public.aj_subscriptions where user_id = '" + A.uid + "' and plan = 'm199'"))[0]?.expires_at
const days = (t) => t ? Math.round((new Date(t) - Date.now()) / 864e5) : null
const ev = (event, payId, end, extra = {}) => ({ entity: 'event', event, payload: { subscription: { entity: { id: SID, plan_id: 'plan_UD0RcE4LiebbFM', status: 'active', current_start: now, current_end: end, charge_at: end, notes: { user_id: A.uid, site_plan: 'm199' } } }, ...(payId ? { payment: { entity: { id: payId, amount: 19900, currency: 'INR', status: 'captured', subscription_id: SID, ...extra } } } : {}) } })
try {
  await rpc(A.tok, 'aj_ensure_account')
  await sql("insert into public.aj_rzp_subscriptions (id, user_id, plan, rzp_plan_id, status) values ('" + SID + "', '" + A.uid + "', 'm199', 'plan_UD0RcE4LiebbFM', 'created')")
  ok('before payment: no plan', (await exp()) === undefined)
  const end1 = now + 30 * 86400
  let [s1, b1] = await hook(ev('subscription.activated', 'pay_AUTO000001', end1))
  let e1 = await exp(); ok('webhook subscription.activated with payment -> plan m199 active instantly (no admin, no UTR)', s1 === 200 && b1.applied?.applied === true && days(e1) === 30, JSON.stringify(b1) + ' days=' + days(e1))
  const st = await sql("select status, paid_count from public.aj_rzp_subscriptions where id = '" + SID + "'"); ok('subscription row active, paid_count 1', st[0]?.status === 'active' && st[0]?.paid_count === 1, JSON.stringify(st))
  let r = await rpc(A.tok, 'aj_reserve_question', { p_profile_name: 'T', p_question: 'தொழில் எப்படி?', p_lang: 'ta', p_topic: 'career' })
  ok('customer can ask right away on the plan (not trial)', r[0] === 200 && JSON.parse(r[1]).source !== 'trial', r[1])
  let [s2, b2] = await hook(ev('subscription.charged', 'pay_AUTO000001', end1)); ok('same payment again via subscription.charged -> not applied twice', s2 === 200 && b2.applied?.applied === false && (await exp()) === e1, JSON.stringify(b2))
  const raw = ev('subscription.charged', 'pay_AUTO000001', end1); let [s3, b3] = await hook(raw, { id: 'evt_AUTO_SAME' }); let [s4, b4] = await hook(raw, { id: 'evt_AUTO_SAME' }); ok('same event id resent -> duplicate ignored', s4 === 200 && b4.duplicate === true, JSON.stringify(b4))
  // Checkout success path: aj-subscribe verify calls the same aj_rzp_apply_payment(source checkout) after the signature + payment checks.
  const c = await sql("select public.aj_rzp_apply_payment('pay_AUTO000002', '" + SID + "', 19900, null, 'checkout') r"); const e2 = await exp()
  ok('checkout verify path applies payment 2 -> +30 days', c[0]?.r?.applied === true && days(e2) === 60, JSON.stringify(c) + ' days=' + days(e2))
  let [s5, b5] = await hook(ev('subscription.charged', 'pay_AUTO000002', now + 60 * 86400)); ok('webhook for the payment already applied by checkout -> not applied twice', s5 === 200 && b5.applied?.applied === false && (await exp()) === e2, JSON.stringify(b5))
  let [s6, b6] = await hook(ev('subscription.charged', 'pay_AUTO000003', now + 90 * 86400)); const e3 = await exp(); ok('monthly renewal charge (new payment) -> extended automatically by 30 days', s6 === 200 && b6.applied?.applied === true && days(e3) === 90, JSON.stringify(b6) + ' days=' + days(e3))
  let [s7, b7] = await hook(ev('subscription.charged', 'pay_AUTO000004', now + 120 * 86400, { amount: 100 })); ok('charge with wrong amount -> not applied', s7 === 200 && b7.applied?.applied === false && (await exp()) === e3, JSON.stringify(b7))
  const raw8 = JSON.stringify(ev('subscription.charged', 'pay_AUTO000005', now + 120 * 86400)); const r8 = await fetch(U + '/functions/v1/aj-razorpay-webhook', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-razorpay-signature': createHmac('sha256', 'wrong-secret').update(raw8).digest('hex') }, body: raw8 }); ok('forged signature -> 401, nothing applied', r8.status === 401 && (await exp()) === e3, r8.status)
  const p = await sql("select count(*)::int n, string_agg(source, ',' order by payment_id) s from public.aj_rzp_payments where subscription_id = '" + SID + "'"); ok('exactly 3 payments recorded (webhook, checkout, webhook)', p[0]?.n === 3, JSON.stringify(p))
  const adm = await sql("select count(*)::int n from public.aj_subscriptions where user_id = '" + A.uid + "' and plan = 'm199'"); ok('one subscription row, no pending approval needed', adm[0]?.n === 1)
} catch (e) { ok('exception', false, String(e)) }
console.log('CLEANUP', JSON.stringify(await sql("delete from public.aj_rzp_events where subscription_id = '" + SID + "'; delete from public.aj_rzp_payments where subscription_id = '" + SID + "'; delete from auth.users where id = '" + A.uid + "'; select count(*) n from public.aj_rzp_subscriptions where id = '" + SID + "'")))
console.log('TOTAL', res.length, 'FAIL', res.filter((x) => !x.pass).length)
writeFileSync('/workspace/aanmeega-ai-jothidar-test/auto-activate-results.json', JSON.stringify({ at: new Date().toISOString(), res }, null, 1))

// API tests: 2 free questions (server-side) + Razorpay subscription functions + webhook (locally signed payloads).
// No real payment is made. Creates at most one unpaid Razorpay subscription and cancels it. Prints no secrets.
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
const rzpGet = async (p) => (await fetch('https://api.razorpay.com/v1' + p, { headers: { Authorization: 'Basic ' + Buffer.from(KID + ':' + KS).toString('base64') } })).json()
const created = []
const A = await signup(), B = await signup()
try {
  // ---------------- free trial
  await rpc(A.tok, 'aj_ensure_account'); await rpc(B.tok, 'aj_ensure_account')
  let u = JSON.parse((await rpc(A.tok, 'aj_usage_today'))[1]); ok('new account: 2 free questions', u.free_left === 2 && u.free_total === 2, JSON.stringify(u))
  const q = (t, s) => rpc(t, 'aj_reserve_question', { p_profile_name: 'T', p_question: s, p_lang: 'ta', p_topic: 'marriage' })
  let r1 = await q(A.tok, 'எனக்கு எப்போது திருமணம்?'); ok('free question 1 reserved (source trial)', r1[0] === 200 && JSON.parse(r1[1]).source === 'trial', r1[1])
  u = JSON.parse((await rpc(A.tok, 'aj_usage_today'))[1]); ok('after 1: இலவச கேள்விகள் 1 மீதம்', u.free_left === 1)
  let r2 = await q(A.tok, 'அரசு வேலை கிடைக்குமா?'); ok('free question 2 reserved', r2[0] === 200 && JSON.parse(r2[1]).source === 'trial', r2[1])
  let r3 = await q(A.tok, 'மூன்றாவது கேள்வி?'); ok('3rd question blocked (limit) after 2 free', r3[0] === 400 && r3[1].includes('limit'), r3[1])
  u = JSON.parse((await rpc(A.tok, 'aj_usage_today'))[1]); ok('free_left 0, stored on account', u.free_left === 0)
  const nh = await sql("select count(*) filter (where net_hash is not null) n, count(*) t from public.aj_questions where user_id = '" + A.uid + "' and source = 'trial'")
  ok('trial questions tagged with hashed network (anti-reset)', nh[0]?.n === 2, JSON.stringify(nh))
  const fu = await sql("select free_used from public.aj_accounts where user_id = '" + A.uid + "'"); ok('free_used counted server-side', fu[0]?.free_used === 2, JSON.stringify(fu))
  let rr = await fetch(U + '/rest/v1/aj_accounts?user_id=eq.' + A.uid, { method: 'PATCH', headers: { ...H(A.tok), Prefer: 'return=representation' }, body: '{"free_used":0}' }); ok('customer cannot reset free_used', rr.status >= 400 || (await rr.json()).length === 0, rr.status)

  // ---------------- subscription create / verify / cancel (live API, unpaid object only)
  let [s1, c1] = await fn(A.tok, { action: 'create', plan: 'hack' }); ok('unknown plan rejected', s1 === 400 && c1.error === 'unknown_plan', JSON.stringify(c1))
  let [s2, c2] = await fn(A.tok, { action: 'create', plan: 'm99', amount: 1 }); ok('create: unpaid Razorpay subscription for m99', s2 === 200 && /^sub_/.test(c2.subscriptionId) && c2.keyId === KID && c2.amount === 9900, JSON.stringify({ ...c2, keyId: c2.keyId ? 'rzp_live_…' : null }))
  const SID = c2.subscriptionId; if (SID) created.push(SID)
  const rs = SID ? await rzpGet('/subscriptions/' + SID) : {}
  ok('Razorpay shows it as created (unpaid), plan_UD0R4X9Q1L4Ohn, notes.user_id = caller', rs.status === 'created' && rs.plan_id === 'plan_UD0R4X9Q1L4Ohn' && rs.notes?.user_id === A.uid && rs.paid_count === 0, rs.status + ' ' + rs.plan_id)
  let [s3, c3] = await fn(A.tok, { action: 'create', plan: 'm99' }); ok('second create reuses the unpaid subscription', s3 === 200 && c3.subscriptionId === SID && c3.reused, JSON.stringify(c3))
  let [s4, c4] = await fn(A.tok, { action: 'verify', razorpay_payment_id: 'pay_TEST1234567890', razorpay_subscription_id: SID, razorpay_signature: 'a'.repeat(64) }); ok('verify: wrong signature rejected', s4 === 400 && c4.error === 'bad_signature', JSON.stringify(c4))
  const good = createHmac('sha256', KS).update('pay_TEST1234567890|' + SID).digest('hex')
  let [s5, c5] = await fn(A.tok, { action: 'verify', razorpay_payment_id: 'pay_TEST1234567890', razorpay_subscription_id: SID, razorpay_signature: good }); ok('verify: correct signature but no real payment -> not activated', s5 === 400 && c5.error === 'payment_not_found', JSON.stringify(c5))
  let [s6, c6] = await fn(B.tok, { action: 'verify', razorpay_payment_id: 'pay_TEST1234567890', razorpay_subscription_id: SID, razorpay_signature: good }); ok("verify: another user cannot use this subscription", s6 === 404, JSON.stringify(c6))
  const subsA0 = await sql("select count(*) n from public.aj_subscriptions where user_id = '" + A.uid + "'"); ok('no plan activated without payment', subsA0[0]?.n === 0)
  const rlsB = await (await fetch(U + '/rest/v1/aj_rzp_subscriptions?select=id', { headers: H(B.tok) })).json(); ok('RLS: other user cannot see the subscription', Array.isArray(rlsB) && rlsB.length === 0, JSON.stringify(rlsB))
  const rlsA = await (await fetch(U + '/rest/v1/aj_rzp_subscriptions?select=id,status', { headers: H(A.tok) })).json(); ok('owner can see own subscription', rlsA.length === 1 && rlsA[0].id === SID)
  let [s7, c7] = await fn(B.tok, { action: 'cancel' }); ok("cancel by another user touches nothing", s7 === 200 && c7.cancelled === 0, JSON.stringify(c7))
  let [s8, c8] = await fn(A.tok, { action: 'cancel' }); ok('owner cancel -> Razorpay cancels own subscription', s8 === 200 && c8.cancelled === 1, JSON.stringify(c8))
  const rs2 = SID ? await rzpGet('/subscriptions/' + SID) : {}; ok('Razorpay status now cancelled', rs2.status === 'cancelled', rs2.status)

  // ---------------- webhook (locally signed with the stored secret)
  const now = Math.floor(Date.now() / 1000)
  const charged = (pid, amount = 9900) => ({ entity: 'event', event: 'subscription.charged', payload: { subscription: { entity: { id: SID, plan_id: 'plan_UD0R4X9Q1L4Ohn', status: 'active', current_start: now, current_end: now + 31 * 86400, charge_at: now + 31 * 86400, notes: { user_id: A.uid, site_plan: 'm99' } } }, payment: { entity: { id: pid, amount, status: 'captured' } } } })
  let [w0] = await hook(charged('pay_WHTEST000001'), { secret: 'wrong-secret' }); ok('webhook: bad signature -> 401', w0 === 401)
  let [w0b] = await (async () => { const r = await fetch(U + '/functions/v1/aj-razorpay-webhook', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(charged('pay_WHTEST000001')) }); return [r.status] })(); ok('webhook: no signature -> 401', w0b === 401)
  const evId = 'evt_test_' + randomBytes(6).toString('hex')
  let [w1, b1] = await hook(charged('pay_WHTEST000001'), { id: evId }); ok('webhook subscription.charged -> plan m99 active ~31 days', w1 === 200 && b1.applied?.applied === true, JSON.stringify(b1))
  const e1 = await sql("select expires_at from public.aj_subscriptions where user_id = '" + A.uid + "' and plan = 'm99'"); const exp1 = Date.parse(e1[0]?.expires_at)
  ok('expiry = Razorpay cycle end (31 days)', Math.abs(exp1 - (now + 31 * 86400) * 1000) < 120000, e1[0]?.expires_at)
  u = JSON.parse((await rpc(A.tok, 'aj_usage_today'))[1]); ok('subscriber gets daily limit 1', u.daily_limit === 1)
  let r4 = await q(A.tok, 'சந்தா கேள்வி?'); ok('subscriber question reserved from daily plan', r4[0] === 200 && JSON.parse(r4[1]).source === 'daily', r4[1])
  let [w2, b2] = await hook(charged('pay_WHTEST000001'), { id: evId }); ok('same event again -> ignored (duplicate)', w2 === 200 && b2.duplicate === true)
  let [w3, b3] = await hook(charged('pay_WHTEST000001')); ok('same payment, new event id -> not applied twice', w3 === 200 && b3.applied?.applied === false)
  let [w4, b4] = await hook(charged('pay_WHTEST000002')); const e2 = await sql("select expires_at from public.aj_subscriptions where user_id = '" + A.uid + "' and plan = 'm99'")
  ok('next monthly charge extends by the paid period (+30 days)', w4 === 200 && b4.applied?.applied === true && Math.abs(Date.parse(e2[0]?.expires_at) - exp1 - 30 * 86400000) < 120000, e2[0]?.expires_at)
  let [w5, b5] = await hook(charged('pay_WHTEST000003', 100)); ok('wrong amount -> not applied', w5 === 200 && b5.applied?.applied === false, JSON.stringify(b5))
  for (const ev of ['subscription.pending', 'subscription.halted', 'subscription.cancelled', 'subscription.completed', 'subscription.activated']) {
    const st = ev.split('.')[1] === 'activated' ? 'active' : ev.split('.')[1]
    let [w, bb] = await hook({ entity: 'event', event: ev, payload: { subscription: { entity: { id: SID, plan_id: 'plan_UD0R4X9Q1L4Ohn', status: st, current_end: now + 31 * 86400, notes: { user_id: A.uid, site_plan: 'm99' } } } } })
    const row = await sql("select status from public.aj_rzp_subscriptions where id = '" + SID + "'"); const e3 = await sql("select expires_at from public.aj_subscriptions where user_id = '" + A.uid + "' and plan = 'm99'")
    ok('webhook ' + ev + ' -> status ' + st + ', paid access kept', w === 200 && row[0]?.status === st && e3[0]?.expires_at === e2[0]?.expires_at, JSON.stringify(bb))
  }
  let [w6, b6] = await hook({ entity: 'event', event: 'payment.failed', payload: { payment: { entity: { id: 'pay_WHFAIL000001', amount: 9900, status: 'failed' } } } }); ok('webhook payment.failed -> recorded, nothing granted', w6 === 200 && b6.ok, JSON.stringify(b6))
  let [w7, b7] = await hook({ entity: 'event', event: 'subscription.charged', payload: { subscription: { entity: { id: 'sub_UNKNOWN12345', plan_id: 'plan_UD0R4X9Q1L4Ohn', status: 'active', notes: { user_id: B.uid, site_plan: 'm1000' } } }, payment: { entity: { id: 'pay_WHTEST000009', amount: 9900, status: 'captured' } } } })
  const bs = await sql("select count(*) n from public.aj_subscriptions where user_id = '" + B.uid + "'"); ok('webhook: unknown subscription with mismatched plan -> ignored', w7 === 200 && bs[0]?.n === 0, JSON.stringify(b7))
} catch (e) { ok('exception', false, String(e)) }
console.log('CLEANUP', JSON.stringify(await sql("delete from public.aj_rzp_events where subscription_id = any(array['" + created.join("','") + "','sub_UNKNOWN12345']) or (event = 'payment.failed' and payload::text like '%pay_WHFAIL000001%'); delete from auth.users where id in ('" + A.uid + "','" + B.uid + "') returning id")).length, 'test users removed')
console.log('TEST_SUBSCRIPTIONS', JSON.stringify(created))
console.log('TOTAL', res.length, 'FAIL', res.filter((r) => !r.pass).length)
writeFileSync('/workspace/aanmeega-ai-jothidar-test/autopay-api-results.json', JSON.stringify({ at: new Date().toISOString(), created, res }, null, 1))

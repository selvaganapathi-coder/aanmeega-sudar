// Supabase Edge Function "aj-subscribe": automatic monthly AI ஜோதிடர் subscriptions with Razorpay.
// Caller must be a signed-in Supabase user (anonymous sessions count). Actions (POST JSON):
//   { action: 'create', plan: 'm199' }  → creates (or reuses) an unpaid Razorpay subscription for the caller's plan
//                                          and returns { subscriptionId, keyId } for Razorpay Checkout.
//   { action: 'verify', razorpay_payment_id, razorpay_subscription_id, razorpay_signature }
//                                       → verifies the Checkout signature with the key secret, checks the payment with
//                                          Razorpay (status + amount), then activates/extends the plan exactly once.
//   { action: 'cancel' }                → cancels the caller's own subscription at the end of the paid period.
// Plan prices live in Razorpay plans and PLAN_MAP (server); the client only names the site plan.
import { createClient } from 'npm:@supabase/supabase-js@2.49.4'
import { PLAN_MAP, allowOrigin, hmacHex, rzp, safeEqual, ts } from '../_shared/razorpay.ts'

const ACTIVE = ['authenticated', 'active', 'pending']

Deno.serve(async (req) => {
  const cors = { 'Access-Control-Allow-Origin': allowOrigin(req.headers.get('Origin')), 'Vary': 'Origin', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' }
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ error: 'method' }, 405)
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } })
  const jwt = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '')
  const { data: u, error: ue } = await admin.auth.getUser(jwt)
  if (ue || !u?.user) return json({ error: 'auth' }, 401)
  const uid = u.user.id
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return json({ error: 'bad_request' }, 400) }
  const keyId = Deno.env.get('RAZORPAY_KEY_ID') ?? ''
  const secret = Deno.env.get('RAZORPAY_KEY_SECRET') ?? ''
  if (!keyId || !secret) return json({ error: 'razorpay_not_configured' }, 503)

  if (body.action === 'create') {
    const plan = String(body.plan ?? '')
    const m = PLAN_MAP[plan]
    if (!m) return json({ error: 'unknown_plan' }, 400)
    const { data: mine } = await admin.from('aj_rzp_subscriptions').select('id, plan, status, cancel_at_cycle_end, created_at').eq('user_id', uid).order('created_at', { ascending: false }).limit(20)
    if ((mine ?? []).some((s) => ACTIVE.includes(s.status) && !s.cancel_at_cycle_end)) return json({ error: 'already_active' }, 409)
    // Reuse a recent unpaid subscription for the same plan instead of creating many.
    const reuse = (mine ?? []).find((s) => s.plan === plan && s.status === 'created' && Date.now() - Date.parse(s.created_at) < 6 * 3600_000)
    if (reuse) return json({ subscriptionId: reuse.id, keyId, plan, amount: m.amount, reused: true })
    if ((mine ?? []).filter((s) => Date.now() - Date.parse(s.created_at) < 86400_000).length >= 6) return json({ error: 'too_many' }, 429)
    const r = await rzp('/subscriptions', { method: 'POST', body: { plan_id: m.rzp, total_count: 120, quantity: 1, customer_notify: 1, notes: { user_id: uid, site_plan: plan, site: 'aanmeega-sudar' } } })
    if (!r.ok) return json({ error: 'razorpay_error', status: r.status }, 502)
    const sid = String(r.data.id)
    const { error } = await admin.from('aj_rzp_subscriptions').insert({ id: sid, user_id: uid, plan, rzp_plan_id: m.rzp, status: String(r.data.status ?? 'created'), charge_at: ts(r.data.charge_at) })
    if (error) return json({ error: 'db', message: error.message }, 500)
    return json({ subscriptionId: sid, keyId, plan, amount: m.amount })
  }

  if (body.action === 'verify') {
    const pid = String(body.razorpay_payment_id ?? ''), sid = String(body.razorpay_subscription_id ?? ''), sig = String(body.razorpay_signature ?? '')
    if (!/^pay_[A-Za-z0-9]{6,40}$/.test(pid) || !/^sub_[A-Za-z0-9]{6,40}$/.test(sid) || !/^[0-9a-f]{64}$/.test(sig)) return json({ error: 'bad_request' }, 400)
    const { data: row } = await admin.from('aj_rzp_subscriptions').select('*').eq('id', sid).eq('user_id', uid).maybeSingle()
    if (!row) return json({ error: 'not_found' }, 404)
    if (!safeEqual(await hmacHex(secret, pid + '|' + sid), sig)) return json({ error: 'bad_signature' }, 400)
    const p = await rzp('/payments/' + pid)
    const m = PLAN_MAP[row.plan]
    if (!p.ok) return json({ error: 'payment_not_found' }, 400)
    if (!['captured', 'authorized'].includes(String(p.data.status)) || Number(p.data.amount) !== m?.amount) return json({ error: 'payment_not_ok', status: p.data.status }, 400)
    const s = await rzp('/subscriptions/' + sid)
    const curEnd = s.ok ? ts(s.data.current_end) : null
    const { data: ap, error } = await admin.rpc('aj_rzp_apply_payment', { p_payment_id: pid, p_subscription_id: sid, p_amount: Number(p.data.amount), p_current_end: curEnd, p_source: 'checkout' })
    if (error) return json({ error: 'db', message: error.message }, 500)
    if (s.ok) await admin.from('aj_rzp_subscriptions').update({ status: String(s.data.status), current_end: curEnd, charge_at: ts(s.data.charge_at) }).eq('id', sid)
    return json({ ok: true, ...(ap as Record<string, unknown>) })
  }

  if (body.action === 'cancel') {
    const { data: mine } = await admin.from('aj_rzp_subscriptions').select('id, status').eq('user_id', uid).in('status', ['created', ...ACTIVE, 'halted']).eq('cancel_at_cycle_end', false)
    const done: string[] = []
    for (const s of mine ?? []) {
      const atEnd = s.status === 'active' ? 1 : 0
      const r = await rzp('/subscriptions/' + s.id + '/cancel', { method: 'POST', body: { cancel_at_cycle_end: atEnd } })
      if (!r.ok) return json({ error: 'razorpay_error', status: r.status, done }, 502)
      await admin.from('aj_rzp_subscriptions').update({ status: String(r.data.status ?? (atEnd ? s.status : 'cancelled')), cancel_at_cycle_end: true }).eq('id', s.id)
      done.push(s.id)
    }
    return json({ ok: true, cancelled: done.length })
  }
  return json({ error: 'bad_request' }, 400)
})

// Supabase Edge Function "aj-razorpay-webhook": Razorpay webhook for AI ஜோதிடர் automatic subscriptions.
// Deployed with verify_jwt = false (Razorpay cannot send a Supabase token); every request must carry a valid
// X-Razorpay-Signature = HMAC-SHA256(raw body, RAZORPAY_WEBHOOK_SECRET). Each event id is processed once.
// Events: subscription.authenticated / activated / charged / pending / halted / cancelled / completed / paused /
// resumed, payment.failed. A paid activated/charged event extends the site plan once per payment (shared with Checkout verify).
// Cancellation, halt and completion never shorten access already paid for.
import { createClient } from 'npm:@supabase/supabase-js@2.49.4'
import { PLAN_MAP, hmacHex, safeEqual, ts } from '../_shared/razorpay.ts'

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405)
  const secret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET') ?? ''
  if (!secret) return json({ error: 'not_configured' }, 503)
  const raw = await req.text()
  if (raw.length > 200_000) return json({ error: 'too_large' }, 413)
  const sig = req.headers.get('x-razorpay-signature') ?? ''
  if (!safeEqual(await hmacHex(secret, raw), sig)) return json({ error: 'bad_signature' }, 401)
  let ev: { event?: string; payload?: Record<string, { entity?: Record<string, unknown> }> }
  try { ev = JSON.parse(raw) } catch { return json({ error: 'bad_request' }, 400) }
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } })
  const name = String(ev.event ?? '')
  const sub = ev.payload?.subscription?.entity
  const pay = ev.payload?.payment?.entity
  const sid = sub?.id ? String(sub.id) : (pay?.subscription_id ? String(pay.subscription_id) : null)
  const eventId = req.headers.get('x-razorpay-event-id') || ('h_' + (await hmacHex('event-id', raw)).slice(0, 40))
  const { error: dupErr } = await admin.from('aj_rzp_events').insert({ event_id: eventId, event: name, subscription_id: sid, payload: ev })
  if (dupErr) {
    if (dupErr.code === '23505') return json({ ok: true, duplicate: true })
    return json({ error: 'db' }, 500)
  }
  if (!sid) return json({ ok: true, ignored: name })

  let { data: row } = await admin.from('aj_rzp_subscriptions').select('*').eq('id', sid).maybeSingle()
  if (!row && sub) {
    // Subscription created outside the site flow: accept only if it carries our notes and a known plan.
    const notes = (sub.notes ?? {}) as Record<string, string>
    const m = PLAN_MAP[notes.site_plan ?? '']
    if (m && m.rzp === sub.plan_id && /^[0-9a-f-]{36}$/i.test(notes.user_id ?? '')) {
      const ins = await admin.from('aj_rzp_subscriptions').insert({ id: sid, user_id: notes.user_id, plan: notes.site_plan, rzp_plan_id: m.rzp, status: String(sub.status ?? 'created') }).select('*').single()
      row = ins.data
    }
  }
  if (!row) return json({ ok: true, ignored: 'unknown_subscription' })

  const patch: Record<string, unknown> = {}
  if (sub?.status) patch.status = String(sub.status)
  if (sub?.current_end) patch.current_end = ts(sub.current_end)
  if (sub?.charge_at !== undefined) patch.charge_at = ts(sub.charge_at)
  if (name === 'subscription.cancelled') patch.cancel_at_cycle_end = true

  let applied: unknown = null
  // A paid charge activates/extends the plan automatically (no admin approval, no UTR). Razorpay sends the first
  // payment with subscription.activated and/or subscription.charged; aj_rzp_apply_payment applies each payment id once.
  if ((name === 'subscription.charged' || name === 'subscription.activated') && pay?.id) {
    const m = PLAN_MAP[row.plan]
    if (Number(pay.amount) === m?.amount && ['captured', 'authorized'].includes(String(pay.status ?? 'captured'))) {
      const { data, error } = await admin.rpc('aj_rzp_apply_payment', { p_payment_id: String(pay.id), p_subscription_id: sid, p_amount: Number(pay.amount), p_current_end: ts(sub?.current_end), p_source: 'webhook' })
      if (error) {
        // Let Razorpay retry this event: forget the event id so the retry is not treated as a duplicate.
        await admin.from('aj_rzp_events').delete().eq('event_id', eventId)
        return json({ error: 'db' }, 500)
      }
      applied = data
    } else applied = { applied: false, reason: 'amount_or_status' }
  }
  if (Object.keys(patch).length) await admin.from('aj_rzp_subscriptions').update(patch).eq('id', sid)
  return json({ ok: true, event: name, applied })
})

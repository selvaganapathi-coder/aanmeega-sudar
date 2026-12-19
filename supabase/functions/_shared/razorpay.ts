// Shared Razorpay helpers for the AI ஜோதிடர் subscription Edge Functions. Server-side only.
// Secrets (Edge Function secrets): RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET.

/** Site plan id → Razorpay plan id and its fixed monthly amount (paise). Server config: the browser only sends
 *  the site plan id, so the price can never be changed from the client. Override with AJ_RZP_PLAN_MAP (JSON). */
export const PLAN_MAP: Record<string, { rzp: string; amount: number }> = (() => {
  const def = {
    m99: { rzp: 'plan_UD0R4X9Q1L4Ohn', amount: 9900 },
    m199: { rzp: 'plan_UD0RcE4LiebbFM', amount: 19900 },
    m500: { rzp: 'plan_UD0SDt4jmwnYDU', amount: 50000 },
    m1000: { rzp: 'plan_UD0SdDApMbzJVD', amount: 100000 },
  }
  try { const o = JSON.parse(Deno.env.get('AJ_RZP_PLAN_MAP') ?? 'null'); return o && typeof o === 'object' ? o : def } catch { return def }
})()

const enc = new TextEncoder()
export async function hmacHex(secret: string, msg: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(msg)))
  return Array.from(sig, (b) => b.toString(16).padStart(2, '0')).join('')
}
/** Constant-time comparison of two hex strings. */
export function safeEqual(a: string, b: string): boolean {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false
  let d = 0
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return d === 0
}

export async function rzp(path: string, init: { method?: string; body?: unknown } = {}): Promise<{ ok: boolean; status: number; data: Record<string, unknown> }> {
  const id = Deno.env.get('RAZORPAY_KEY_ID') ?? '', secret = Deno.env.get('RAZORPAY_KEY_SECRET') ?? ''
  if (!id || !secret) return { ok: false, status: 503, data: { error: 'razorpay_not_configured' } }
  const r = await fetch('https://api.razorpay.com/v1' + path, {
    method: init.method ?? 'GET',
    headers: { Authorization: 'Basic ' + btoa(id + ':' + secret), 'Content-Type': 'application/json' },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  })
  let data: Record<string, unknown> = {}
  try { data = await r.json() } catch { /* empty */ }
  return { ok: r.ok, status: r.status, data }
}

export const ts = (v: unknown) => (typeof v === 'number' && v > 0 ? new Date(v * 1000).toISOString() : null)

const DEFAULT_ORIGINS = [/^https:\/\/aanmeega-sudar\.pages\.dev$/, /^https:\/\/[a-z0-9-]+\.aanmeega-sudar\.pages\.dev$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/]
export function allowOrigin(origin: string | null): string {
  if (!origin) return 'https://aanmeega-sudar.pages.dev'
  const extra = (Deno.env.get('AJ_ALLOWED_ORIGINS') ?? '').split(',').map((s) => s.trim()).filter(Boolean)
  if (extra.includes(origin) || DEFAULT_ORIGINS.some((r) => r.test(origin))) return origin
  return 'https://aanmeega-sudar.pages.dev'
}

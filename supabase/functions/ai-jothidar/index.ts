// Supabase Edge Function: answers one reserved AI Jothidar question with Gemini. The Gemini key stays here.
// Only a question that the caller owns, that aj_reserve_question marked ai_allowed (site-wide daily cap),
// and that has not used the AI yet can be answered — so the AI quota is bounded by paid/plan questions.
// Secrets: GEMINI_API_KEY (required), GEMINI_MODEL (optional, default gemini-2.5-flash).
// Deploy: supabase functions deploy ai-jothidar
import { createClient } from 'npm:@supabase/supabase-js@2'

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' }
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ error: 'method' }, 405)
  const key = Deno.env.get('GEMINI_API_KEY')
  if (!key) return json({ error: 'GEMINI_API_KEY not set' }, 503)
  const url = Deno.env.get('SUPABASE_URL')!, service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const admin = createClient(url, service, { auth: { persistSession: false } })
  const jwt = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '')
  const { data: u, error: ue } = await admin.auth.getUser(jwt)
  if (ue || !u.user) return json({ error: 'auth' }, 401)

  let body: { questionId?: string; system?: string; user?: string }
  try { body = await req.json() } catch { return json({ error: 'bad json' }, 400) }
  const { questionId, system, user } = body
  if (!questionId || !system || !user || system.length > 12000 || user.length > 20000) return json({ error: 'bad request' }, 400)

  // Claim the question atomically: owner, AI allowed, not used yet.
  const { data: q, error: qe } = await admin.from('aj_questions').update({ ai_used: true })
    .eq('id', questionId).eq('user_id', u.user.id).eq('ai_allowed', true).eq('ai_used', false).eq('status', 'asked')
    .select('id').maybeSingle()
  if (qe) return json({ error: qe.message }, 500)
  if (!q) return json({ error: 'question not eligible for AI' }, 403)

  const model = Deno.env.get('GEMINI_MODEL') || 'gemini-2.5-flash'
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: { temperature: 0.6, responseMimeType: 'application/json', maxOutputTokens: 4096 },
    }),
  })
  if (!r.ok) return json({ error: 'gemini ' + r.status }, 502)
  const g = await r.json()
  const text = (g?.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? '').join('')
  if (!text) return json({ error: 'empty' }, 502)
  return json({ text, model })
})

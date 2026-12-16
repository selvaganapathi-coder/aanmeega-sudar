// AI layer behind one interface: Supabase Edge Function (Gemini, key on the server), an OpenAI-compatible
// self-hosted model (Gemma / Llama), the offline rule-based jothidar, and a mock for local tests (?mockai=1 on localhost).
import { AJ_CONFIG } from './config.ts'
import type { Backend } from './backend.ts'
import { factsForPrompt, type Facts } from './astro/facts.ts'
import { SYSTEM_PROMPT, rulesBody, validateBody, type AnswerBody } from './astro/answer.ts'

export interface AiProvider { id: string; model: string; generate(qid: string, system: string, userJson: string): Promise<string> }

const edge = (b: Backend): AiProvider => ({ id: 'supabase-edge', model: 'gemini (server)', generate: (qid, sys, u) => b.invokeAi!(qid, sys, u) })
const openai = (): AiProvider => ({
  id: 'openai-compatible', model: AJ_CONFIG.openai.model,
  async generate(_qid, system, userJson) {
    const res = await fetch(AJ_CONFIG.openai.baseUrl.replace(/\/$/, '') + '/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: AJ_CONFIG.openai.model, temperature: 0.6, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: system }, { role: 'user', content: userJson }] }),
    })
    if (!res.ok) throw new Error('LLM HTTP ' + res.status)
    const j = await res.json(); return j.choices[0].message.content as string
  },
})
const mock = (): AiProvider => ({
  id: 'mock', model: 'mock-jothidar',
  async generate(_q, _s, userJson) {
    const p = JSON.parse(userJson); const ta = p.lang === 'ta'
    return JSON.stringify({
      shortAnswer: ta ? 'உங்கள் ஜாதகத்தில் ' + p.facts.currentDasa.split(' ')[0] + ' தசை நடக்கிறது; தொடர்புடைய வீட்டு அதிபதிகளின் நிலை முயற்சிக்கு ஆதரவு தருகிறது. பொறுமையுடன் முயன்றால் நல்ல மாற்றம் வரும்.' : 'Your chart runs ' + p.facts.currentDasa.split(' ')[0] + ' dasa; steady effort will be rewarded.',
      chartPoints: p.facts.relevantHouses.map(() => (ta ? 'முயற்சிக்கு ஏற்ற பலன் தரும் அமைப்பு.' : 'Supports your efforts.')),
      transitMeaning: { ju: ta ? 'குருவின் பார்வை நம்பிக்கை தரும்.' : 'Jupiter brings hope.', sa: ta ? 'சனி பொறுமையைக் கற்பிக்கிறார்.' : 'Saturn teaches patience.', rk: ta ? 'புதிய வாய்ப்புகளில் கவனம்.' : 'Watch for new openings.' },
      windows: p.facts.candidateWindows.slice(0, 3).map((w: { id: string }) => ({ id: w.id, reason: ta ? 'முயற்சிக்கு உகந்த காலம்' : 'good for effort' })),
      advice: ta ? ['சாதகமான காலங்களில் முயற்சிகளைத் தீவிரப்படுத்துங்கள்.', 'பெரியோர்களின் ஆலோசனை பெறுங்கள்.'] : ['Push efforts in the favourable periods.', "Seek elders' advice."],
      pariharam: ta ? ['வியாழக்கிழமை தட்சிணாமூர்த்திக்கு நெய் தீபம் ஏற்றுங்கள்.', 'சனிக்கிழமை ஆஞ்சநேயர் கோவிலில் வழிபடுங்கள்.'] : ['Light a ghee lamp for Dakshinamurthy on Thursdays.', 'Pray at a Hanuman temple on Saturdays.'],
    })
  },
})

export function getProvider(b: Backend): AiProvider | null {
  const local = ['localhost', '127.0.0.1'].includes(location.hostname)
  if (local && (new URLSearchParams(location.search).has('mockai') || localStorage.getItem('aj.mockai') === '1')) return mock()
  if (AJ_CONFIG.aiProvider === 'supabase-edge' && b.invokeAi) return edge(b)
  if (AJ_CONFIG.aiProvider === 'openai-compatible' && AJ_CONFIG.openai.baseUrl) return openai()
  return null
}

function parseJson(s: string): AnswerBody {
  const a = s.indexOf('{'), z = s.lastIndexOf('}')
  return JSON.parse(s.slice(a, z + 1)) as AnswerBody
}

export interface GenResult { body: AnswerBody; engine: 'ai' | 'rules'; model: string; promptFacts: unknown; removed: number; error?: string }

export async function generateAnswer(b: Backend, qid: string, f: Facts, aiAllowed = true): Promise<GenResult> {
  const promptFacts = factsForPrompt(f)
  const userJson = JSON.stringify({ lang: f.lang, facts: promptFacts })
  const p = aiAllowed ? getProvider(b) : null
  let error: string | undefined = aiAllowed ? undefined : 'global daily AI cap reached'
  if (p) {
    try {
      const raw = await Promise.race([p.generate(qid, SYSTEM_PROMPT, userJson), new Promise<string>((_, rej) => setTimeout(() => rej(new Error('timeout')), 45000))])
      const v = validateBody(parseJson(raw), f)
      return { body: v.body, engine: 'ai', model: p.id + ':' + p.model, promptFacts, removed: v.removed }
    } catch (e) { error = String((e as Error)?.message ?? e).slice(0, 300); console.warn('AI failed, using rules', e) }
  }
  if (!AJ_CONFIG.fallbackToRules && p) throw new Error(error)
  return { body: rulesBody(f), engine: 'rules', model: 'rules-v1', promptFacts, removed: 0, error }
}

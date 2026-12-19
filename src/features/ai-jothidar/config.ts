// AI ஜோதிடர் settings. Everything the owner may change for this feature lives here or in env vars.
import { CONTENT_MODE } from '../../content/index.ts'

const env = import.meta.env as Record<string, string | undefined>

export type AiProviderId = 'supabase-edge' | 'openai-compatible' | 'rules'

export const AJ_CONFIG = {
  /** Where answers come from. Default: the Supabase Edge Function `ai-jothidar` (Gemini key stays on the server)
   *  when Supabase is connected, else the offline rule-based jothidar text. */
  aiProvider: ((env.VITE_AJ_AI_PROVIDER as AiProviderId | undefined) || (CONTENT_MODE === 'supabase' ? 'supabase-edge' : 'rules')) as AiProviderId,
  /** Self-hosted open model (Gemma / Llama via vLLM, Ollama, llama.cpp) behind your own HTTPS endpoint. */
  openai: { baseUrl: env.VITE_AJ_LLM_BASE_URL || '', model: env.VITE_AJ_LLM_MODEL || 'gemma-3-27b-it' },
  /** Fall back to the rule-based answer if the AI call fails (the customer always gets an answer for a spent credit). */
  fallbackToRules: true,
  /** Payment link shown in the buy sheet (owner asked for Razorpay link / UPI + UTR). Set VITE_AJ_RAZORPAY_ME_URL='' to hide. */
  razorpayMeUrl: env.VITE_AJ_RAZORPAY_ME_URL ?? 'https://razorpay.me/@onservice',
  /** UPI ID for a direct UPI button (leave empty to hide). Payee name is shown for manual UPI. */
  upiVpa: env.VITE_AJ_UPI_ID || '',
  upiName: 'SELVAGANAPATHI MANI',
  /** Places list for the birth-place search (Indian towns, offline). */
  placesUrl: '/ai-jothidar/in-places.json',
}

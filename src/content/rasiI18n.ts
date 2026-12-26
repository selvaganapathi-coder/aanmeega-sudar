import { isLang, type Lang } from '../i18n/languages.ts'
import type { RasiPalan } from './types.ts'

export function parseRasiTranslations(raw: unknown): Partial<Record<Lang, string>> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const out: Partial<Record<Lang, string>> = {}
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (isLang(k) && k !== 'ta' && typeof v === 'string' && v.trim()) {
      out[k] = v.trim()
    }
  }
  return out
}

export function cleanRasiTranslations(
  input: Partial<Record<Lang, string>> | undefined,
): Record<string, string> {
  if (!input) return {}
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(input)) {
    if (isLang(k) && k !== 'ta' && typeof v === 'string' && v.trim()) {
      out[k] = v.trim()
    }
  }
  return out
}

export function resolveRasiBody(
  entry: RasiPalan | null | undefined,
  lang: Lang,
): { text: string; contentLang: Lang; fallback: boolean } {
  if (!entry) return { text: '', contentLang: lang, fallback: false }
  if (lang === 'ta') return { text: entry.body, contentLang: 'ta', fallback: false }
  const translated = entry.translations?.[lang]?.trim()
  if (translated) return { text: translated, contentLang: lang, fallback: false }
  return { text: entry.body, contentLang: 'ta', fallback: Boolean(entry.body.trim()) }
}

/** Shown only if a specific future rasi_palan row has not been translated into the selected language yet. */
export const PALAN_FALLBACK_NOTE: Record<Lang, string> = {
  ta: '',
  en: 'This forecast is not yet available in English; showing the published Tamil version below.',
  hi: 'यह राशिफल अभी हिन्दी में उपलब्ध नहीं है; नीचे प्रकाशित तमिल संस्करण दिखाया जा रहा है।',
  te: 'ఈ రాశిఫలం ఇంకా తెలుగులో అందుబాటులో లేదు; క్రింద ప్రచురించిన తమిళ పాఠం చూపబడుతోంది.',
  ml: 'ഈ രാശിഫലം ഇതുവരെ മലയാളത്തിൽ ലഭ്യമല്ല; പ്രസിദ്ധീകരിച്ച തമിഴ് പതിപ്പ് താഴെ കാണിക്കുന്നു.',
  kn: 'ಈ ರಾಶಿಫಲ ಇನ್ನೂ ಕನ್ನಡದಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ; ಪ್ರಕಟವಾದ ತಮಿಳು ಆವೃತ್ತಿಯನ್ನು ಕೆಳಗೆ ತೋರಿಸಲಾಗಿದೆ.',
  mr: 'हे राशीभविष्य अद्याप मराठीत उपलब्ध नाही; खाली प्रकाशित तमिळ आवृत्ती दाखवली आहे.',
  bn: 'এই রাশিফল এখনো বাংলায় উপলব্ধ নয়; নিচে প্রকাশিত তামিল সংস্করণ দেখানো হচ্ছে।',
  gu: 'આ રાશિફળ હજુ ગુજરાતીમાં ઉપલબ્ધ નથી; નીચે પ્રકાશિત તમિલ આવૃત્તિ બતાવવામાં આવી છે.',
}

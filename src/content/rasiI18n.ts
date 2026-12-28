import { isLang, type Lang } from '../i18n/languages.ts'
import {
  RASI_CATEGORY_KEYS,
  RASI_RATED_CATEGORY_KEYS,
  type RasiCategories,
  type RasiCategoryKey,
  type RasiCategoryTexts,
  type RasiPalan,
  type RasiRatedCategoryKey,
} from './types.ts'

export interface ParsedRasiTranslations {
  translations: Partial<Record<Lang, string>>
  categoryTranslations: Partial<Record<Lang, RasiCategoryTexts>>
  chandrashtamamDaysTranslations: Partial<Record<Lang, string>>
}

const asText = (v: unknown): string => (typeof v === 'string' ? v.trim() : '')

function parseCategoryTexts(raw: unknown): RasiCategoryTexts {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const src = raw as Record<string, unknown>
  const nested = src.categories && typeof src.categories === 'object' && !Array.isArray(src.categories)
    ? (src.categories as Record<string, unknown>)
    : src
  const out: RasiCategoryTexts = {}
  for (const key of RASI_CATEGORY_KEYS) {
    const value = nested[key]
    if (typeof value === 'string' && value.trim()) out[key] = value.trim()
    else if (value && typeof value === 'object' && !Array.isArray(value)) {
      const text = asText((value as { text?: unknown }).text)
      if (text) out[key] = text
    }
  }
  return out
}

/** Accepts legacy `{ en: "overview" }` and nested `{ en: { overview, categories, chandrashtamam_days } }`. */
export function parseRasiTranslationPack(raw: unknown): ParsedRasiTranslations {
  const translations: ParsedRasiTranslations['translations'] = {}
  const categoryTranslations: ParsedRasiTranslations['categoryTranslations'] = {}
  const chandrashtamamDaysTranslations: ParsedRasiTranslations['chandrashtamamDaysTranslations'] = {}
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { translations, categoryTranslations, chandrashtamamDaysTranslations }
  }
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!isLang(k) || k === 'ta') continue
    if (typeof v === 'string' && v.trim()) {
      translations[k] = v.trim()
      continue
    }
    if (!v || typeof v !== 'object' || Array.isArray(v)) continue
    const pack = v as Record<string, unknown>
    const overview = asText(pack.overview) || asText(pack.text) || asText(pack.body)
    if (overview) translations[k] = overview
    const cats = parseCategoryTexts(pack)
    if (Object.keys(cats).length) categoryTranslations[k] = cats
    const days = asText(pack.chandrashtamam_days) || asText(pack.chandrashtamamDays)
    if (days) chandrashtamamDaysTranslations[k] = days
  }
  return { translations, categoryTranslations, chandrashtamamDaysTranslations }
}

export function parseRasiTranslations(raw: unknown): Partial<Record<Lang, string>> {
  return parseRasiTranslationPack(raw).translations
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

export function serializeRasiTranslations(entry: Pick<RasiPalan, 'translations' | 'categoryTranslations' | 'chandrashtamamDaysTranslations'>): Record<string, unknown> {
  const langs = new Set<Lang>()
  for (const src of [entry.translations, entry.categoryTranslations, entry.chandrashtamamDaysTranslations]) {
    if (!src) continue
    for (const k of Object.keys(src)) {
      if (isLang(k) && k !== 'ta') langs.add(k)
    }
  }
  const out: Record<string, unknown> = {}
  for (const lang of langs) {
    const overview = entry.translations?.[lang]?.trim() ?? ''
    const cats = entry.categoryTranslations?.[lang]
    const days = entry.chandrashtamamDaysTranslations?.[lang]?.trim() ?? ''
    const catOut: Record<string, string> = {}
    if (cats) {
      for (const key of RASI_CATEGORY_KEYS) {
        const text = cats[key]?.trim()
        if (text) catOut[key] = text
      }
    }
    if (!overview && !Object.keys(catOut).length && !days) continue
    if (!Object.keys(catOut).length && !days) {
      out[lang] = overview
      continue
    }
    out[lang] = {
      ...(overview ? { overview } : {}),
      ...(Object.keys(catOut).length ? { categories: catOut } : {}),
      ...(days ? { chandrashtamam_days: days } : {}),
    }
  }
  return out
}

const clampRating = (n: unknown): number => {
  const v = typeof n === 'number' ? n : Number(n)
  if (!Number.isFinite(v)) return 3
  return Math.min(5, Math.max(1, Math.round(v)))
}

export function parseRasiCategories(raw: unknown): RasiCategories | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const src = raw as Record<string, unknown>
  const rated = (key: RasiRatedCategoryKey) => {
    const v = src[key]
    if (typeof v === 'string' && v.trim()) return { text: v.trim(), rating: 3 }
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null
    const text = asText((v as { text?: unknown }).text)
    if (!text) return null
    return { text, rating: clampRating((v as { rating?: unknown }).rating) }
  }
  const plain = (key: 'education' | 'remedy') => {
    const v = src[key]
    if (typeof v === 'string' && v.trim()) return { text: v.trim() }
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null
    const text = asText((v as { text?: unknown }).text)
    return text ? { text } : null
  }
  const health = rated('health')
  const money = rated('money')
  const relationship = rated('relationship')
  const career = rated('career')
  const education = plain('education')
  const remedy = plain('remedy')
  if (!health || !money || !relationship || !career || !education || !remedy) return null
  return { health, money, relationship, career, education, remedy }
}

export function emptyRasiCategories(): RasiCategories {
  return {
    health: { text: '', rating: 3 },
    money: { text: '', rating: 3 },
    relationship: { text: '', rating: 3 },
    career: { text: '', rating: 3 },
    education: { text: '' },
    remedy: { text: '' },
  }
}

export function categoriesHaveText(categories: RasiCategories | null | undefined): boolean {
  if (!categories) return false
  return RASI_CATEGORY_KEYS.some((key) => categories[key].text.trim())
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

export interface ResolvedRasiCategory {
  key: RasiCategoryKey
  text: string
  rating?: number
  fallback: boolean
}

export function resolveRasiCategories(
  entry: RasiPalan | null | undefined,
  lang: Lang,
): { items: ResolvedRasiCategory[]; fallback: boolean } {
  const cats = entry?.categories
  if (!cats || !categoriesHaveText(cats)) return { items: [], fallback: false }
  const items: ResolvedRasiCategory[] = []
  let fallback = false
  for (const key of RASI_CATEGORY_KEYS) {
    const tamil = cats[key].text.trim()
    const rating = (RASI_RATED_CATEGORY_KEYS as readonly string[]).includes(key)
      ? (cats[key as RasiRatedCategoryKey].rating)
      : undefined
    if (lang === 'ta') {
      if (tamil) items.push({ key, text: tamil, rating, fallback: false })
      continue
    }
    const translated = entry?.categoryTranslations?.[lang]?.[key]?.trim()
    if (translated) items.push({ key, text: translated, rating, fallback: false })
    else if (tamil) {
      items.push({ key, text: tamil, rating, fallback: true })
      fallback = true
    }
  }
  return { items, fallback }
}

export function resolveChandrashtamamDays(
  entry: RasiPalan | null | undefined,
  lang: Lang,
): { text: string; fallback: boolean } {
  const tamil = entry?.chandrashtamamDays?.trim() ?? ''
  if (!tamil || tamil === 'இல்லை') return { text: '', fallback: false }
  if (lang === 'ta') return { text: tamil, fallback: false }
  const translated = entry?.chandrashtamamDaysTranslations?.[lang]?.trim()
  if (translated && translated.toLowerCase() !== 'none') return { text: translated, fallback: false }
  return { text: tamil, fallback: true }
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

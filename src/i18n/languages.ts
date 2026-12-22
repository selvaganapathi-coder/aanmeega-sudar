/** Nine Indian languages supported across the public site. Pure module (also used by postbuild). */
export const LANGS = ['ta', 'en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu'] as const
export type Lang = (typeof LANGS)[number]

export const DEFAULT_LANG: Lang = 'ta'

export interface LangInfo {
  code: Lang
  /** BCP 47 tag used in <html lang> and hreflang. */
  html: string
  /** Open Graph locale. */
  og: string
  /** Native-script name shown in the language switcher. */
  native: string
  /** English name. */
  english: string
  dir: 'ltr'
}

export const LANG_INFO: Record<Lang, LangInfo> = {
  ta: { code: 'ta', html: 'ta-IN', og: 'ta_IN', native: 'தமிழ்', english: 'Tamil', dir: 'ltr' },
  en: { code: 'en', html: 'en-IN', og: 'en_IN', native: 'English', english: 'English', dir: 'ltr' },
  hi: { code: 'hi', html: 'hi-IN', og: 'hi_IN', native: 'हिन्दी', english: 'Hindi', dir: 'ltr' },
  te: { code: 'te', html: 'te-IN', og: 'te_IN', native: 'తెలుగు', english: 'Telugu', dir: 'ltr' },
  ml: { code: 'ml', html: 'ml-IN', og: 'ml_IN', native: 'മലയാളം', english: 'Malayalam', dir: 'ltr' },
  kn: { code: 'kn', html: 'kn-IN', og: 'kn_IN', native: 'ಕನ್ನಡ', english: 'Kannada', dir: 'ltr' },
  mr: { code: 'mr', html: 'mr-IN', og: 'mr_IN', native: 'मराठी', english: 'Marathi', dir: 'ltr' },
  bn: { code: 'bn', html: 'bn-IN', og: 'bn_IN', native: 'বাংলা', english: 'Bengali', dir: 'ltr' },
  gu: { code: 'gu', html: 'gu-IN', og: 'gu_IN', native: 'ગુજરાતી', english: 'Gujarati', dir: 'ltr' },
}

export const isLang = (s: string | undefined | null): s is Lang => !!s && (LANGS as readonly string[]).includes(s)

/** Prefixed languages (Tamil stays on unprefixed URLs so existing links keep working). */
export const PREFIXED_LANGS: Lang[] = LANGS.filter((l) => l !== DEFAULT_LANG)

export const LANG_STORAGE_KEY = 'as.lang'

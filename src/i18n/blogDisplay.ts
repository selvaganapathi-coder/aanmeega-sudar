import { BUSINESS } from './brand.ts'
import { LANG_INFO, type Lang } from './languages.ts'
import { MESSAGES } from './messages.ts'

const CATEGORY: Record<string, Record<Lang, string>> = {
  கட்டுரை: { ta: 'கட்டுரை', en: 'Article', hi: 'लेख', te: 'వ్యాసం', ml: 'ലേഖനം', kn: 'ಲೇಖನ', mr: 'लेख', bn: 'নিবন্ধ', gu: 'લેખ' },
  article: { ta: 'கட்டுரை', en: 'Article', hi: 'लेख', te: 'వ్యాసం', ml: 'ലേഖനം', kn: 'ಲೇಖನ', mr: 'लेख', bn: 'নিবন্ধ', gu: 'લેખ' },
  பஞ்சாங்கம்: { ta: 'பஞ்சாங்கம்', en: 'Panchang', hi: 'पंचांग', te: 'పంచాంగం', ml: 'പഞ്ചാംഗം', kn: 'ಪಂಚಾಂಗ', mr: 'पंचांग', bn: 'পঞ্জিকা', gu: 'પંચાંગ' },
  panchangam: { ta: 'பஞ்சாங்கம்', en: 'Panchang', hi: 'पंचांग', te: 'పంచాంగం', ml: 'പഞ്ചാംഗം', kn: 'ಪಂಚಾಂಗ', mr: 'पंचांग', bn: 'পঞ্জিকা', gu: 'પંચાંગ' },
  ஆலோசனை: { ta: 'ஆலோசனை', en: 'Consultation', hi: 'परामर्श', te: 'సంప్రదింపు', ml: 'ആലോചന', kn: 'ಸಮಾಲೋಚನೆ', mr: 'सल्ला', bn: 'পরামর্শ', gu: 'સલાહ' },
  consultation: { ta: 'ஆலோசனை', en: 'Consultation', hi: 'परामर्श', te: 'సంప్రదింపు', ml: 'ആലോചന', kn: 'ಸಮಾಲೋಚನೆ', mr: 'सल्ला', bn: 'পরামর্শ', gu: 'સલાહ' },
  பரிகாரம்: { ta: 'பரிகாரம்', en: 'Remedies', hi: 'उपाय', te: 'పరిహారాలు', ml: 'പരിഹാരം', kn: 'ಪರಿಹಾರ', mr: 'उपाय', bn: 'প্রতিকার', gu: 'ઉપાય' },
  remedies: { ta: 'பரிகாரம்', en: 'Remedies', hi: 'उपाय', te: 'పరిహారాలు', ml: 'പരിഹാരം', kn: 'ಪರಿಹಾರ', mr: 'उपाय', bn: 'প্রতিকার', gu: 'ઉપાય' },
}

const TAMIL_SCRIPT = /[\u0B80-\u0BFF]/

export function displayLangForPost(pageLang: Lang, fallback: boolean, contentLang?: Lang): Lang {
  if (fallback || pageLang === 'ta') return 'ta'
  return contentLang ?? pageLang
}

export function blogAuthor(lang: Lang): string {
  return BUSINESS[lang]
}

export function blogDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(LANG_INFO[lang].html, { day: 'numeric', month: 'long', year: 'numeric' })
}

export function blogReadTime(minutes: number, lang: Lang): string {
  return `${minutes} ${MESSAGES[lang].readTimeMin}`
}

export function blogCategory(category: string, lang: Lang, fallbackLabel: string): string {
  const clean = category.replace(/^\s*\[மாதிரி\s*\/\s*SAMPLE\]\s*/, '').trim()
  if (!clean) return fallbackLabel
  const mapped = CATEGORY[clean.toLowerCase()] ?? CATEGORY[clean]
  if (mapped) return mapped[lang]
  if (lang !== 'ta' && TAMIL_SCRIPT.test(clean)) return fallbackLabel
  return clean
}

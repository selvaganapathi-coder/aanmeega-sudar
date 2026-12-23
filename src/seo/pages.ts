import { SITE } from '../config/site.ts'
import { RASIS } from '../content/rasi.ts'
import { POLICIES } from '../content/policies.ts'
import { PRICE_LIST } from '../config/services.ts'
import { LANGS, LANG_INFO, type Lang } from '../i18n/languages.ts'
import { localizePath } from '../i18n/paths.ts'
import { MESSAGES } from '../i18n/messages.ts'
import { rasiName, RASI_VEDIC_EN } from '../i18n/rasiNames.ts'
import { BRAND } from '../i18n/brand.ts'
import { DEFAULT_OG_IMAGE } from './meta.ts'

export interface PageSeo {
  path: string
  lang: Lang
  title: string
  description: string
  image: string
  type?: 'website' | 'article'
  priority: number
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly'
  h1: string
  /** When set, hreflang lists only these languages (blog articles). */
  hreflangLangs?: Lang[]
  /** Override html lang / JSON-LD inLanguage when the body is in another language. */
  contentLang?: Lang
  /** Fallback language URLs stay reachable but must not be indexed. */
  noindex?: boolean
  /** Canonical path when it differs from `path` (Tamil URL on a fallback page). */
  canonicalPath?: string
}

const brandLine = (lang: Lang) => `${BRAND[lang]} · ${SITE.brandEn} · ${SITE.businessName}`

function page(lang: Lang, path: string, title: string, description: string, h1: string, priority: number, changefreq: PageSeo['changefreq'], image = DEFAULT_OG_IMAGE, type: PageSeo['type'] = 'website'): PageSeo {
  return { path: localizePath(lang, path), lang, title, description, image, type, priority, changefreq, h1 }
}

/** Unique, keyword-rich titles and descriptions for every public route and language. */
export function seoFor(lang: Lang, barePath: string, extra?: { title?: string; description?: string; h1?: string; image?: string; type?: 'website' | 'article' }): PageSeo {
  const m = MESSAGES[lang]
  const b = brandLine(lang)
  const rasiMatch = barePath.match(/^\/rasi-palan\/([a-z]+)$/)
  if (rasiMatch) {
    const slug = rasiMatch[1] as (typeof RASIS)[number]['slug']
    const info = RASIS.find((r) => r.slug === slug)
    if (info) {
      const name = rasiName(lang, info.slug)
      const titles: Record<Lang, string> = {
        ta: `${name} ராசி பலன் இன்று · ${RASI_VEDIC_EN[info.slug]} horoscope`,
        en: `${name} horoscope today · ${RASI_VEDIC_EN[info.slug]} rashifal`,
        hi: `${name} राशिफल आज · ${name} राशि का आज का फल`,
        te: `${name} రాశి ఫలం ఈరోజు · ${name} horoscope`,
        ml: `${name} രാശിഫലം ഇന്ന് · ${name} horoscope`,
        kn: `${name} ರಾಶಿ ಭವಿಷ್ಯ ಇಂದು · ${name} horoscope`,
        mr: `${name} राशिभविष्य आज · ${name} horoscope`,
        bn: `${name} রাশিফল আজ · ${name} horoscope`,
        gu: `${name} રાશિફળ આજે · ${name} horoscope`,
      }
      const desc: Record<Lang, string> = {
        ta: `${name} (${info.en}) — தினசரி, வார, மாத ராசி பலன். ${b}. உரிமையாளர் ${SITE.ownerName}.`,
        en: `${name} (${RASI_VEDIC_EN[info.slug]}) daily, weekly and monthly horoscope. ${b}. Owner ${SITE.ownerName}.`,
        hi: `${name} राशि का आज का राशिफल, साप्ताहिक और मासिक फल। ${b}। स्वामी ${SITE.ownerName}।`,
        te: `${name} రాశి — రోజువారీ, వార, నెల ఫలాలు. ${b}. యజమాని ${SITE.ownerName}.`,
        ml: `${name} രാശി — ദൈനംദിന, ആഴ്ച, മാസ ഫലം. ${b}. ഉടമ ${SITE.ownerName}.`,
        kn: `${name} ರಾಶಿ — ದೈನಂದಿನ, ವಾರ ಮತ್ತು ಮಾಸಿಕ ಭವಿಷ್ಯ. ${b}. ಮಾಲೀಕರು ${SITE.ownerName}.`,
        mr: `${name} रास — दैनिक, साप्ताहिक आणि मासिक भविष्य. ${b}. मालक ${SITE.ownerName}.`,
        bn: `${name} রাশি — দৈনিক, সাপ্তাহিক ও মাসিক রাশিফল। ${b}। মালিক ${SITE.ownerName}।`,
        gu: `${name} રાશિ — દૈનિક, સાપ્તાહિક અને માસિક રાશિફળ. ${b}. માલિક ${SITE.ownerName}.`,
      }
      return page(lang, barePath, `${titles[lang]} · ${SITE.brandEn}`, desc[lang], `${name} ${m.rasiPalanTitle}`, 0.8, 'daily')
    }
  }

  const table: Record<string, () => PageSeo> = {
    '/': () => page(lang, '/', homeTitle(lang), homeDesc(lang), BRAND[lang], 1, 'daily'),
    '/jathagam': () => page(lang, '/jathagam', jathagamTitle(lang), jathagamDesc(lang), m.jathagamTitle, 0.95, 'weekly'),
    '/rasi-palan': () => page(lang, '/rasi-palan', rasiTitle(lang), rasiDesc(lang), m.rasiPalanTitle, 0.9, 'daily'),
    '/blog': () => page(lang, '/blog', `${m.navBlog} · ${SITE.brandEn}`, m.blogsLead + ' ' + b, m.navBlog, 0.7, 'weekly'),
    '/videos': () => page(lang, '/videos', `${m.navVideos} · ${SITE.brandEn}`, m.videosLead + ' ' + b, m.videosTitle, 0.5, 'weekly'),
    '/consultation': () => page(lang, '/consultation', `${m.consultPageTitle} · ${SITE.brandEn}`, `${m.consultPageLead} ${SITE.businessName}. WhatsApp ${SITE.phone}. Owner ${SITE.ownerName}.`, m.consultPageTitle, 0.8, 'monthly'),
    '/pricing': () => page(lang, '/pricing', `${m.priceTitle} · ${SITE.brandEn}`, `${m.priceLead} ${PRICE_LIST.map((s) => `${s.titleEn} ₹${s.priceInr}`).join(', ')}. ${SITE.businessName}.`, m.priceTitle, 0.8, 'monthly'),
    '/about': () => page(lang, '/about', `${m.aboutTitle} · ${SITE.brandEn}`, m.aboutLead, m.aboutTitle, 0.6, 'yearly'),
    '/contact': () => page(lang, '/contact', `${m.contactTitle} · ${SITE.brandEn}`, `${m.contactLead} ${SITE.email} · ${SITE.phone}. ${SITE.businessName}.`, m.contactTitle, 0.6, 'yearly'),
  }
  if (table[barePath]) {
    const base = table[barePath]()
    return extra ? { ...base, title: extra.title ?? base.title, description: extra.description ?? base.description, h1: extra.h1 ?? base.h1, image: extra.image ?? base.image, type: extra.type ?? base.type } : base
  }
  const policy = Object.values(POLICIES).find((p) => p.path === barePath)
  if (policy) {
    const title = lang === 'ta' ? `${policy.titleTa} · ${SITE.brandEn}` : `${policy.titleEn} · ${SITE.brandEn}`
    return page(lang, barePath, title, policy.descriptionEn, lang === 'ta' ? policy.titleTa : policy.titleEn, 0.3, 'yearly')
  }
  if (barePath.startsWith('/blog/')) {
    return page(lang, barePath, extra?.title || `${m.navBlog} · ${SITE.brandEn}`, extra?.description || m.blogsLead, extra?.h1 || extra?.title || m.navBlog, 0.6, 'monthly', extra?.image, 'article')
  }
  return page(lang, barePath, extra?.title || brandLine(lang), extra?.description || m.seoLanding, extra?.h1 || BRAND[lang], 0.4, 'monthly')
}

function jathagamTitle(lang: Lang): string {
  const map: Record<Lang, string> = {
    ta: 'இலவச ஜாதகம் · Free Jathagam / Kundli',
    en: 'Free Kundli / Jathagam · Vedic birth chart',
    hi: 'मुफ़्त कुंडली · Free Kundli online',
    te: 'ఉచిత జాతకం · Free Kundli / Jathagam',
    ml: 'സൗജന്യ ജാതകം · Free Kundli',
    kn: 'ಉಚಿತ ಜಾತಕ · Free Kundli',
    mr: 'मोफत कुंडली · Free Kundli',
    bn: 'বিনামূল্যে কুষ্ঠি · Free Kundli',
    gu: 'મફત કુંડળી · Free Kundli',
  }
  return `${map[lang]} · ${SITE.brandEn}`
}
function jathagamDesc(lang: Lang): string {
  const map: Record<Lang, string> = {
    ta: `ஜாதகம் / குண்ட்லி அறிக்கை, திருமணப் பொருத்தம் மற்றும் ஆன்லைன் ஆலோசனை. ${SITE.brandTa} · ${SITE.businessName}. உரிமையாளர் ${SITE.ownerNameTa}.`,
    en: `Jathagam / kundli report, marriage matching and online consultation. ${SITE.brandEn} by ${SITE.businessName}. Owner ${SITE.ownerName}.`,
    hi: `कुंडली रिपोर्ट, विवाह मिलान और ऑनलाइन परामर्श। ${SITE.brandEn} · ${SITE.businessName}। स्वामी ${SITE.ownerName}।`,
    te: `జాతక నివేదిక, వివాహ పొంతన మరియు ఆన్‌లైన్ సంప్రదింపు. ${SITE.brandEn} · ${SITE.businessName}. యజమాని ${SITE.ownerName}.`,
    ml: `ജാതക റിപ്പോർട്ട്, വിവാഹ പൊരുത്തം, ഓൺലൈൻ ആലോചന. ${SITE.brandEn} · ${SITE.businessName}. ഉടമ ${SITE.ownerName}.`,
    kn: `ಜಾತಕ ವರದಿ, ವಿವಾಹ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ಸಮಾಲೋಚನೆ. ${SITE.brandEn} · ${SITE.businessName}. ಮಾಲೀಕರು ${SITE.ownerName}.`,
    mr: `कुंडली अहवाल, विवाह जुळवणी आणि ऑनलाइन सल्ला. ${SITE.brandEn} · ${SITE.businessName}. मालक ${SITE.ownerName}.`,
    bn: `কুষ্ঠি রিপোর্ট, বিবাহ মিল ও অনলাইন পরামর্শ। ${SITE.brandEn} · ${SITE.businessName}। মালিক ${SITE.ownerName}।`,
    gu: `કુંડળી અહેવાલ, લગ્ન મેળ અને ઑનલાઇન સલાહ. ${SITE.brandEn} · ${SITE.businessName}. માલિક ${SITE.ownerName}.`,
  }
  return map[lang]
}
function homeTitle(lang: Lang): string {
  const map: Record<Lang, string> = {
    ta: 'ஆன்மீகச் சுடர் · ராசி பலன், பஞ்சாங்கம், ஜாதகம்',
    en: 'Aanmeega Sudar · Horoscope, Panchang, Kundli',
    hi: 'Aanmeega Sudar · राशिफल, पंचांग, कुंडली',
    te: 'Aanmeega Sudar · రాశి ఫలాలు, పంచాంగం, జాతకం',
    ml: 'Aanmeega Sudar · രാശിഫലം, പഞ്ചാംഗം, ജാതകം',
    kn: 'Aanmeega Sudar · ರಾಶಿ ಭವಿಷ್ಯ, ಪಂಚಾಂಗ, ಜಾತಕ',
    mr: 'Aanmeega Sudar · राशिभविष्य, पंचांग, कुंडली',
    bn: 'Aanmeega Sudar · রাশিফল, পঞ্জিকা, কুষ্ঠি',
    gu: 'Aanmeega Sudar · રાશિફળ, પંચાંગ, કુંડળી',
  }
  return `${map[lang]} · ${SITE.businessName}`
}
function homeDesc(lang: Lang): string {
  return MESSAGES[lang].seoLanding
}
function rasiTitle(lang: Lang): string {
  const map: Record<Lang, string> = {
    ta: 'இன்றைய ராசி பலன் · 12 ராசிகள்',
    en: 'Today’s horoscope · Rashifal for 12 signs',
    hi: 'आज का राशिफल · 12 राशियाँ',
    te: 'నేటి రాశి ఫలాలు · 12 రాశులు',
    ml: 'ഇന്നത്തെ രാശിഫലം · 12 രാശികൾ',
    kn: 'ಇಂದಿನ ರಾಶಿ ಭವಿಷ್ಯ · 12 ರಾಶಿಗಳು',
    mr: 'आजचे राशिभविष्य · १२ राशी',
    bn: 'আজকের রাশিফল · ১২ রাশি',
    gu: 'આજનું રાશિફળ · 12 રાશિ',
  }
  return `${map[lang]} · ${SITE.brandEn}`
}
function rasiDesc(lang: Lang): string {
  return `${MESSAGES[lang].rasiPalanLead} ${SITE.brandEn} by ${SITE.businessName}. Owner ${SITE.ownerName}.`
}

export function publicBarePaths(): string[] {
  return [
    '/',
    '/jathagam',
    '/rasi-palan',
    ...RASIS.map((r) => `/rasi-palan/${r.slug}`),
    '/blog',
    '/videos',
    '/consultation',
    '/pricing',
    '/about',
    '/contact',
    ...Object.values(POLICIES).map((p) => p.path),
  ]
}

export function allLocalizedPages(): PageSeo[] {
  const out: PageSeo[] = []
  for (const lang of LANGS) {
    for (const path of publicBarePaths()) out.push(seoFor(lang, path))
  }
  return out
}

export function hreflangLinks(barePath: string, origin: string, langs: readonly Lang[] = LANGS): { hreflang: string; href: string }[] {
  const list = langs.length ? langs : LANGS
  const links = list.map((lang) => ({ hreflang: LANG_INFO[lang].html, href: origin + localizePath(lang, barePath) }))
  links.push({ hreflang: 'x-default', href: origin + localizePath('ta', barePath) })
  return links
}

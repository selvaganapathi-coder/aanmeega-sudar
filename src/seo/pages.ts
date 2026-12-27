import { SITE } from '../config/site.ts'
import { RASIS } from '../content/rasi.ts'
import { POLICIES, policyDescription, policyTitle } from '../content/policies.ts'
import { PRICE_LIST } from '../config/services.ts'
import { LANGS, LANG_INFO, type Lang } from '../i18n/languages.ts'
import { localizePath } from '../i18n/paths.ts'
import { MESSAGES } from '../i18n/messages.ts'
import { rasiName, RASI_VEDIC_EN } from '../i18n/rasiNames.ts'
import { BRAND } from '../i18n/brand.ts'
import { DEFAULT_OG_IMAGE } from './meta.ts'
import { PANCHANGAM_COPY } from './panchangamCopy.ts'
import { TAMIL_CALENDAR_COPY } from './tamilCalendarCopy.ts'
import { ABOUT_COPY, CONSULT_COPY, HOME_COPY, JATHAGAM_COPY, RASI_HUB_COPY, rasiCopy } from './pageCopy.ts'
import { MONTHLY_SEO, PORUTHAM_SEO, WEEKLY_SEO, YEAR_SEO } from './guideCopy.ts'
import { PEYARCHI_PATHS } from '../content/peyarchiData.ts'
import { aanmeegamSeo, matchPeyarchiBarePath, peyarchiHubSeo, peyarchiRasiSeo } from './peyarchiSeo.ts'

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
  datePublished?: string
  dateModified?: string
}

const brandLine = (lang: Lang) => `${BRAND[lang]} · ${SITE.brandEn} · ${SITE.businessName}`

/**
 * Tamil titles end with the Tamil brand "ஆன்மீகச் சுடர்". Latin-script searches such as
 * "aanmeega" / "aanmeega sudar" cannot match Tamil script, so add the Latin brand beside it.
 */
export function withLatinBrand(lang: Lang, title: string): string {
  if (lang !== 'ta' || title.includes(SITE.brandEn)) return title
  if (title.includes(SITE.brandTa)) return title.replace(SITE.brandTa, SITE.brandTa + ' – ' + SITE.brandEn)
  return title + ' | ' + SITE.brandTa + ' – ' + SITE.brandEn
}

function page(lang: Lang, path: string, title: string, description: string, h1: string, priority: number, changefreq: PageSeo['changefreq'], image = DEFAULT_OG_IMAGE, type: PageSeo['type'] = 'website'): PageSeo {
  return { path: localizePath(lang, path), lang, title: withLatinBrand(lang, title), description, image, type, priority, changefreq, h1 }
}

/** Unique, keyword-rich titles and descriptions for every public route and language. */
export function seoFor(lang: Lang, barePath: string, extra?: { title?: string; description?: string; h1?: string; image?: string; type?: 'website' | 'article' }): PageSeo {
  const m = MESSAGES[lang]
  const b = brandLine(lang)
  if (barePath === '/aanmeegam') {
    const c = aanmeegamSeo(lang)
    return page(lang, '/aanmeegam', c.title, c.description, c.h1, 0.9, 'monthly', DEFAULT_OG_IMAGE, 'article')
  }
  const peyarchiMatch = matchPeyarchiBarePath(barePath)
  if (peyarchiMatch) {
    if (!peyarchiMatch.rasi) {
      const c = peyarchiHubSeo(peyarchiMatch.key, lang)
      return page(lang, barePath, c.title, c.description, c.h1, 0.9, 'weekly', DEFAULT_OG_IMAGE, 'article')
    }
    const info = RASIS.find((r) => r.slug === peyarchiMatch.rasi)
    if (info) {
      const c = peyarchiRasiSeo(peyarchiMatch.key, info.slug, lang)
      return page(lang, barePath, c.title, c.description, c.h1, 0.85, 'monthly', DEFAULT_OG_IMAGE, 'article')
    }
  }
  const rasiMatch = barePath.match(/^\/rasi-palan\/([a-z]+)$/)
  if (rasiMatch) {
    const slug = rasiMatch[1] as (typeof RASIS)[number]['slug']
    const info = RASIS.find((r) => r.slug === slug)
    if (info) {
      const name = rasiName(lang, info.slug)
      const copy = rasiCopy(lang, info.slug, name, RASI_VEDIC_EN[info.slug], lang === 'ta' ? SITE.brandTa : SITE.brandEn)
      return page(lang, barePath, copy.title, copy.description, copy.h1, 0.8, 'daily')
    }
  }

  const table: Record<string, () => PageSeo> = {
    '/': () => page(lang, '/', HOME_COPY[lang].title, HOME_COPY[lang].description, HOME_COPY[lang].h1, 1, 'daily'),
    '/panchangam': () => page(lang, '/panchangam', PANCHANGAM_COPY[lang].title.includes('|') ? PANCHANGAM_COPY[lang].title : `${PANCHANGAM_COPY[lang].title} | ${SITE.brandEn}`, PANCHANGAM_COPY[lang].description, PANCHANGAM_COPY[lang].h1, 0.9, 'daily'),
    '/tamil-calendar': () => page(lang, '/tamil-calendar', TAMIL_CALENDAR_COPY[lang].title, TAMIL_CALENDAR_COPY[lang].description, TAMIL_CALENDAR_COPY[lang].h1, 0.9, 'daily'),
    '/jathagam': () => page(lang, '/jathagam', JATHAGAM_COPY[lang].title, JATHAGAM_COPY[lang].description, JATHAGAM_COPY[lang].h1, 0.95, 'weekly'),
    '/rasi-palan': () => page(lang, '/rasi-palan', RASI_HUB_COPY[lang].title, RASI_HUB_COPY[lang].description, RASI_HUB_COPY[lang].h1, 0.9, 'daily'),
    '/rasi-palan/vara-palan': () => page(lang, '/rasi-palan/vara-palan', WEEKLY_SEO[lang].title, WEEKLY_SEO[lang].description, WEEKLY_SEO[lang].h1, 0.8, 'weekly'),
    '/rasi-palan/matha-palan': () => page(lang, '/rasi-palan/matha-palan', MONTHLY_SEO[lang].title, MONTHLY_SEO[lang].description, MONTHLY_SEO[lang].h1, 0.8, 'monthly'),
    '/rasi-palan-2027': () => page(lang, '/rasi-palan-2027', YEAR_SEO[lang].title, YEAR_SEO[lang].description, YEAR_SEO[lang].h1, 0.8, 'yearly'),
    '/thirumana-porutham': () => page(lang, '/thirumana-porutham', PORUTHAM_SEO[lang].title, PORUTHAM_SEO[lang].description, PORUTHAM_SEO[lang].h1, 0.8, 'monthly'),
    '/blog': () => page(lang, '/blog', `${m.navBlog} · ${SITE.brandEn}`, m.blogsLead + ' ' + b, m.navBlog, 0.7, 'weekly'),
    '/videos': () => page(lang, '/videos', `${m.navVideos} · ${SITE.brandEn}`, m.videosLead + ' ' + b, m.videosTitle, 0.5, 'weekly'),
    '/consultation': () => page(lang, '/consultation', CONSULT_COPY[lang].title, CONSULT_COPY[lang].description, CONSULT_COPY[lang].h1, 0.8, 'monthly'),
    '/pricing': () => page(lang, '/pricing', `${m.priceTitle} · ${SITE.brandEn}`, `${m.priceLead} ${PRICE_LIST.map((s) => `${s.titleEn} ₹${s.priceInr}`).join(', ')}. ${SITE.businessName}.`, m.priceTitle, 0.8, 'monthly'),
    '/about': () => page(lang, '/about', ABOUT_COPY[lang].title, ABOUT_COPY[lang].description, ABOUT_COPY[lang].h1, 0.6, 'yearly'),
    '/contact': () => page(lang, '/contact', `${m.contactTitle} · ${SITE.brandEn}`, `${m.contactLead} ${SITE.email} · ${SITE.phone}. ${SITE.businessName}.`, m.contactTitle, 0.6, 'yearly'),
  }
  if (table[barePath]) {
    const base = table[barePath]()
    return extra ? { ...base, title: extra.title ?? base.title, description: extra.description ?? base.description, h1: extra.h1 ?? base.h1, image: extra.image ?? base.image, type: extra.type ?? base.type } : base
  }
  const policy = Object.values(POLICIES).find((p) => p.path === barePath)
  if (policy) {
    const id = (Object.keys(POLICIES) as (keyof typeof POLICIES)[]).find((k) => POLICIES[k].path === barePath)!
    const heading = policyTitle(id, lang)
    return page(lang, barePath, `${heading} · ${SITE.brandEn}`, policyDescription(id, lang), heading, 0.3, 'yearly')
  }
  if (barePath.startsWith('/blog/')) {
    return page(lang, barePath, extra?.title || `${m.navBlog} · ${SITE.brandEn}`, extra?.description || m.blogsLead, extra?.h1 || extra?.title || m.navBlog, 0.6, 'monthly', extra?.image, 'article')
  }
  return page(lang, barePath, extra?.title || brandLine(lang), extra?.description || m.seoLanding, extra?.h1 || BRAND[lang], 0.4, 'monthly')
}


export function publicBarePaths(): string[] {
  return [
    '/',
    '/jathagam',
    '/panchangam',
    '/tamil-calendar',
    '/rasi-palan',
    '/rasi-palan/vara-palan',
    '/rasi-palan/matha-palan',
    ...RASIS.map((r) => `/rasi-palan/${r.slug}`),
    '/rasi-palan-2027',
    PEYARCHI_PATHS.guru,
    ...RASIS.map((r) => PEYARCHI_PATHS.guru + '/' + r.slug),
    PEYARCHI_PATHS.rahuKetu,
    ...RASIS.map((r) => PEYARCHI_PATHS.rahuKetu + '/' + r.slug),
    PEYARCHI_PATHS.sani,
    ...RASIS.map((r) => PEYARCHI_PATHS.sani + '/' + r.slug),
    '/aanmeegam',
    '/thirumana-porutham',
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

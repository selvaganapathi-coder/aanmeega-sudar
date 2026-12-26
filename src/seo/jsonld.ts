import { SITE, SOCIAL } from '../config/site.ts'
import { faqsFor } from '../i18n/faq.ts'
import { LANG_INFO, type Lang } from '../i18n/languages.ts'
import { localizePath } from '../i18n/paths.ts'
import { BRAND } from '../i18n/brand.ts'
import { isRasiSlug } from '../content/rasi.ts'
import { PEYARCHI_HUBS } from '../content/peyarchiData.ts'
import { buildRasiPeyarchiGuide } from '../content/peyarchiEngine.ts'
import { AANMEEGAM_COPY } from '../content/aanmeegam.ts'
import { matchPeyarchiBarePath } from './peyarchiSeo.ts'
import type { PageSeo } from './pages.ts'

const originOf = (origin: string) => origin.replace(/\/$/, '')

export function organizationLd(origin: string, lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.brandEn,
    alternateName: [SITE.brandTa, BRAND[lang], SITE.businessName, SITE.businessNameTa],
    url: originOf(origin) + '/',
    logo: originOf(origin) + '/brand/icon-512.png',
    email: SITE.email,
    telephone: SITE.phone,
    founder: { '@type': 'Person', name: SITE.ownerName, alternateName: SITE.ownerNameTa },
    legalName: SITE.legalName,
    areaServed: 'IN',
    sameAs: [SOCIAL.instagram, SOCIAL.facebook, SOCIAL.youtube],
  }
}

export function websiteLd(origin: string, lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.brandEn,
    alternateName: SITE.brandTa,
    url: originOf(origin) + localizePath(lang, '/'),
    inLanguage: LANG_INFO[lang].html,
    publisher: { '@type': 'Organization', name: SITE.businessName },
  }
}

export function breadcrumbLd(origin: string, lang: Lang, crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: originOf(origin) + localizePath(lang, c.path),
    })),
  }
}

export function faqLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqsFor(lang).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function serviceLd(origin: string, lang: Lang, seo: PageSeo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${SITE.brandEn} · ${SITE.businessName}`,
    description: seo.description,
    url: originOf(origin) + seo.path,
    areaServed: 'IN',
    provider: { '@type': 'Organization', name: SITE.businessName, founder: SITE.ownerName },
    availableLanguage: ['ta', 'en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu'],
    inLanguage: LANG_INFO[lang].html,
  }
}

export function articleLd(origin: string, lang: Lang, seo: PageSeo) {
  const contentLang = seo.contentLang ?? lang
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: seo.h1,
    description: seo.description,
    image: seo.image.startsWith('http') ? seo.image : originOf(origin) + seo.image,
    inLanguage: LANG_INFO[contentLang].html,
    author: { '@type': 'Person', name: SITE.ownerName, url: originOf(origin) + '/about' },
    ...(seo.datePublished ? { datePublished: seo.datePublished } : {}),
    ...(seo.dateModified ? { dateModified: seo.dateModified } : {}),
    publisher: { '@type': 'Organization', name: SITE.brandEn, logo: { '@type': 'ImageObject', url: originOf(origin) + '/brand/icon-512.png' } },
    mainEntityOfPage: originOf(origin) + seo.path,
  }
}

function customFaqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function jsonLdFor(origin: string, seo: PageSeo): object[] {
  const lang = seo.lang
  const bare = seo.path.replace(new RegExp(`^/${lang}(?=/|$)`), '') || '/'
  const peyarchi = matchPeyarchiBarePath(bare)
  const crumbs = [{ name: BRAND[lang], path: '/' }]
  if (peyarchi && peyarchi.rasi && isRasiSlug(peyarchi.rasi)) {
    const hub = PEYARCHI_HUBS[peyarchi.key]
    crumbs.push({ name: hub.shortName[lang], path: hub.basePath })
    crumbs.push({ name: seo.h1, path: bare })
  } else if (bare !== '/') {
    crumbs.push({ name: seo.h1, path: bare })
  }
  const blocks: object[] = [organizationLd(origin, lang), websiteLd(origin, lang), breadcrumbLd(origin, lang, crumbs)]
  if (bare === '/' || bare === '/jathagam' || bare === '/rasi-palan') {
    blocks.push(faqLd(lang))
  } else if (bare === '/aanmeegam') {
    blocks.push(customFaqLd(AANMEEGAM_COPY[lang].faqs))
  } else if (peyarchi) {
    if (peyarchi.rasi && isRasiSlug(peyarchi.rasi)) {
      blocks.push(customFaqLd(buildRasiPeyarchiGuide(peyarchi.key, peyarchi.rasi, lang).faqs))
    } else {
      blocks.push(customFaqLd(PEYARCHI_HUBS[peyarchi.key].faqs[lang]))
    }
  }
  if (bare === '/pricing' || bare === '/consultation' || bare === '/jathagam') blocks.push(serviceLd(origin, lang, seo))
  if (seo.type === 'article') blocks.push(articleLd(origin, lang, seo))
  return blocks
}

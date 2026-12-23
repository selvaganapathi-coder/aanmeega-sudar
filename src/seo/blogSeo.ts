import { DEFAULT_LANG, LANG_INFO, type Lang } from '../i18n/languages.ts'
import { localizePath } from '../i18n/paths.ts'

export interface ArticleSeoInput {
  pageLang: Lang
  slug: string
  availableLangs: Lang[]
  fallback: boolean
}

export interface ArticleSeoDecision {
  /** Language of the article body actually shown. */
  contentLang: Lang
  fallback: boolean
  noindex: boolean
  /** Bare path used for the canonical URL (Tamil when falling back). */
  canonicalBarePath: string
  canonicalPath: string
  hreflangLangs: Lang[]
}

/** Fallback article pages stay reachable, but Google should index the Tamil URL. */
export function articleSeoDecision(input: ArticleSeoInput): ArticleSeoDecision {
  const available = input.availableLangs.includes(DEFAULT_LANG) ? input.availableLangs : [DEFAULT_LANG, ...input.availableLangs]
  const fallback = input.fallback || (input.pageLang !== DEFAULT_LANG && !available.includes(input.pageLang))
  const contentLang = fallback ? DEFAULT_LANG : input.pageLang
  const bare = `/blog/${input.slug}`
  const canonicalBarePath = bare
  const canonicalPath = fallback ? localizePath(DEFAULT_LANG, bare) : localizePath(input.pageLang, bare)
  return {
    contentLang,
    fallback,
    noindex: fallback,
    canonicalBarePath,
    canonicalPath,
    hreflangLangs: available,
  }
}

export function articleHreflangLinks(slug: string, origin: string, langs: Lang[]): { hreflang: string; href: string }[] {
  const unique = langs.includes(DEFAULT_LANG) ? langs : [DEFAULT_LANG, ...langs]
  const links = unique.map((lang) => ({ hreflang: LANG_INFO[lang].html, href: origin + localizePath(lang, `/blog/${slug}`) }))
  links.push({ hreflang: 'x-default', href: origin + localizePath(DEFAULT_LANG, `/blog/${slug}`) })
  return links
}

export function articleSitemapLangs(availableLangs: Lang[]): Lang[] {
  return availableLangs.includes(DEFAULT_LANG) ? availableLangs : [DEFAULT_LANG, ...availableLangs]
}

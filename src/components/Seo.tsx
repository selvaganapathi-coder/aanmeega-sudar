import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE } from '../config/site.ts'
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE } from '../seo/meta.ts'
import { seoFor, withLatinBrand } from '../seo/pages.ts'
import { hreflangLinks } from '../seo/pages.ts'
import { jsonLdFor } from '../seo/jsonld.ts'
import { LANG_INFO, LANGS, type Lang } from '../i18n/languages.ts'
import { langFromPathname, stripLangPrefix } from '../i18n/paths.ts'

const ORIGIN = ((import.meta.env.VITE_SITE_URL as string | undefined) || SITE.siteUrl).replace(/\/$/, '')
const VERIFY = (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION as string | undefined) || ''

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const sel = extra?.hreflang ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]` : `link[rel="${rel}"]`
  let link = document.head.querySelector<HTMLLinkElement>(sel)
  if (!link) {
    link = document.createElement('link')
    link.rel = rel
    if (extra) for (const [k, v] of Object.entries(extra)) link.setAttribute(k, v)
    document.head.appendChild(link)
  }
  link.href = href
}

export const absUrl = (p: string) => (/^(https?:|data:)/.test(p) ? p : ORIGIN + (p.startsWith('/') ? p : `/${p}`))

function isPreviewHost(): boolean {
  if (typeof location === 'undefined') return false
  return location.hostname.endsWith('.pages.dev')
}

export interface SeoProps {
  title?: string
  description?: string
  image?: string
  path: string
  type?: 'website' | 'article'
  noindex?: boolean
  canonicalPath?: string
  hreflangLangs?: Lang[]
  contentLang?: Lang
  datePublished?: string
  dateModified?: string
}

/** Updates title, description, canonical, hreflang, Open Graph, Twitter and JSON-LD. */
export function Seo({ title, description, image, path, type = 'website', noindex: forceNoindex, canonicalPath, hreflangLangs, contentLang, datePublished, dateModified }: SeoProps) {
  const { pathname } = useLocation()
  const hreflangKey = hreflangLangs?.join(',') ?? ''
  useEffect(() => {
    const lang = langFromPathname(pathname)
    const htmlLang = contentLang ?? lang
    const bare = stripLangPrefix(path.startsWith('/') ? path : pathname).path
    const seo = seoFor(lang, bare === '/404' ? '/home' : bare, { title, description, image, type })
    const t = withLatinBrand(lang, title ? (title.includes(SITE.brandEn) || title.includes(SITE.brandTa) ? title : `${title} · ${SITE.brandEn}`) : seo.title)
    const d = description || seo.description || DEFAULT_DESCRIPTION
    const img = image && !image.startsWith('data:') ? absUrl(image) : absUrl(seo.image || DEFAULT_OG_IMAGE)
    const canonical = absUrl(canonicalPath || seo.path)
    document.title = t
    document.documentElement.dataset.contentLang = htmlLang
    document.documentElement.lang = LANG_INFO[htmlLang].html
    setMeta('name', 'description', d)
    setMeta('property', 'og:site_name', `${SITE.brandEn} · ${SITE.businessName}`)
    setMeta('property', 'og:title', t)
    setMeta('property', 'og:description', d)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:locale', LANG_INFO[htmlLang].og)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', t)
    setMeta('name', 'twitter:description', d)
    setMeta('name', 'twitter:image', img)
    setMeta('property', 'og:image:alt', t)
    for (const other of LANGS.filter((l) => l !== lang)) {
      setMeta('property', 'og:locale:alternate', LANG_INFO[other].og)
    }
    const noindex = forceNoindex || import.meta.env.VITE_NOINDEX === '1' || isPreviewHost() || pathname.startsWith('/admin')
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    if (VERIFY) setMeta('name', 'google-site-verification', VERIFY)
    upsertLink('canonical', canonical)
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove())
    const langs = hreflangKey ? (hreflangKey.split(',') as Lang[]) : undefined
    const alts = hreflangLinks(bare === '/404' ? '/' : bare, ORIGIN, langs)
    for (const alt of alts) {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = alt.hreflang
      link.href = alt.href
      document.head.appendChild(link)
    }
    document.head.querySelectorAll('script[data-seo-jsonld]').forEach((n) => n.remove())
    for (const block of jsonLdFor(ORIGIN, { ...seo, title: t, description: d, image: img, type, contentLang: htmlLang, path: canonicalPath || seo.path, datePublished, dateModified })) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.dataset.seoJsonld = '1'
      s.textContent = JSON.stringify(block)
      document.head.appendChild(s)
    }
  }, [title, description, image, path, type, pathname, forceNoindex, canonicalPath, hreflangKey, contentLang, datePublished, dateModified])
  return null
}

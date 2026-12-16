import { useEffect } from 'react'
import { SITE } from '../config/site.ts'
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, pageTitle } from '../seo/meta.ts'

const ORIGIN = ((import.meta.env.VITE_SITE_URL as string | undefined) || SITE.siteUrl).replace(/\/$/, '')

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

export const absUrl = (p: string) => (/^(https?:|data:)/.test(p) ? p : ORIGIN + (p.startsWith('/') ? p : `/${p}`))

/** Updates title, description, canonical and Open Graph tags for client-side navigation. */
export function Seo({ title, description, image, path, type = 'website' }: { title?: string; description?: string; image?: string; path: string; type?: 'website' | 'article' }) {
  useEffect(() => {
    const t = pageTitle(title)
    const d = description || DEFAULT_DESCRIPTION
    const img = image && !image.startsWith('data:') ? absUrl(image) : absUrl(DEFAULT_OG_IMAGE)
    document.title = t
    setMeta('name', 'description', d)
    setMeta('property', 'og:title', t)
    setMeta('property', 'og:description', d)
    setMeta('property', 'og:type', type)
    setMeta('property', 'og:url', absUrl(path))
    setMeta('property', 'og:image', img)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', t)
    setMeta('name', 'twitter:description', d)
    setMeta('name', 'twitter:image', img)
    setMeta('property', 'og:image:alt', t)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = absUrl(path)
  }, [title, description, image, path, type])
  return null
}

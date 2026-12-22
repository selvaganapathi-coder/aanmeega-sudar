/**
 * Static route list for prerendered meta tags and sitemap.xml (used by scripts/postbuild.mjs).
 * Pure module: no JSX, no import.meta.env.
 */
import { sampleBlogPosts } from '../content/sampleData.ts'
import { allLocalizedPages, seoFor, type PageSeo } from './pages.ts'
import { LANGS } from '../i18n/languages.ts'

export type { PageSeo }

export interface PostMeta {
  slug: string
  title: string
  excerpt: string
  image: string
}

export function staticRoutes(): PageSeo[] {
  return allLocalizedPages()
}

export function samplePosts(): PostMeta[] {
  return sampleBlogPosts().map((p) => ({ slug: p.slug, title: p.title, excerpt: p.seoDescription || p.excerpt, image: p.coverUrl }))
}

export function localizedPostRoutes(posts: PostMeta[]): PageSeo[] {
  const out: PageSeo[] = []
  for (const lang of LANGS) {
    for (const p of posts) {
      out.push(seoFor(lang, `/blog/${p.slug}`, { title: `${p.title} · Aanmeega Sudar`, description: p.excerpt, h1: p.title, image: p.image, type: 'article' }))
    }
  }
  return out
}

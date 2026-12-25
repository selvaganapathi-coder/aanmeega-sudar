/**
 * Static route list for prerendered meta tags and sitemap.xml (used by scripts/postbuild.mjs).
 * Pure module: no JSX, no import.meta.env.
 */
import { sampleBlogPosts } from '../content/sampleData.ts'
import { publicLangs } from '../content/blogI18n.ts'
import { allLocalizedPages, seoFor, type PageSeo } from './pages.ts'
import { DEFAULT_LANG, LANGS, type Lang } from '../i18n/languages.ts'
import { localizePath } from '../i18n/paths.ts'
import { articleSitemapLangs } from './blogSeo.ts'

export type { PageSeo }

export interface PostLangMeta {
  title: string
  excerpt: string
}

export interface PostMeta {
  slug: string
  title: string
  excerpt: string
  image: string
  langs: Lang[]
  byLang?: Partial<Record<Lang, PostLangMeta>>
  publishedAt?: string
  updatedAt?: string
}

export function staticRoutes(): PageSeo[] {
  return allLocalizedPages()
}

export function samplePosts(): PostMeta[] {
  return sampleBlogPosts().map((p) => {
    const langs = publicLangs(p)
    const byLang: PostMeta['byLang'] = {}
    for (const lang of langs) {
      const t = p.translations[lang]
      if (!t) continue
      byLang[lang] = { title: t.seoTitle || t.title, excerpt: t.seoDescription || t.excerpt }
    }
    return { slug: p.slug, title: p.title, excerpt: p.seoDescription || p.excerpt, image: p.coverUrl, langs, byLang, publishedAt: p.publishedAt }
  })
}

export function localizedPostRoutes(posts: PostMeta[]): PageSeo[] {
  const out: PageSeo[] = []
  for (const p of posts) {
    const langs = articleSitemapLangs(p.langs?.length ? p.langs : ['ta'])
    for (const lang of langs) {
      const loc = p.byLang?.[lang]
      const title = loc?.title || p.title
      const excerpt = loc?.excerpt || p.excerpt
      const seo = seoFor(lang, `/blog/${p.slug}`, { title: `${title} · Aanmeega Sudar`, description: excerpt, h1: title, image: p.image, type: 'article' })
      out.push({ ...seo, hreflangLangs: langs, contentLang: lang, datePublished: p.publishedAt, dateModified: p.updatedAt || p.publishedAt })
    }
  }
  return out
}

/** Missing language URLs still return 200 with the Tamil article. They stay out of the sitemap. */
export function localizedFallbackRoutes(posts: PostMeta[]): PageSeo[] {
  const out: PageSeo[] = []
  for (const p of posts) {
    const langs = articleSitemapLangs(p.langs?.length ? p.langs : ['ta'])
    for (const lang of LANGS) {
      if (lang === DEFAULT_LANG || langs.includes(lang)) continue
      const title = p.byLang?.ta?.title || p.title
      const excerpt = p.byLang?.ta?.excerpt || p.excerpt
      const seo = seoFor(lang, `/blog/${p.slug}`, { title: `${title} · Aanmeega Sudar`, description: excerpt, h1: title, image: p.image, type: 'article' })
      out.push({
        ...seo,
        datePublished: p.publishedAt,
        dateModified: p.updatedAt || p.publishedAt,
        hreflangLangs: langs,
        contentLang: DEFAULT_LANG,
        noindex: true,
        canonicalPath: localizePath(DEFAULT_LANG, `/blog/${p.slug}`),
      })
    }
  }
  return out
}

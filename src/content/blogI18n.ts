import { DEFAULT_LANG, LANGS, type Lang } from '../i18n/languages.ts'
import type { BlogPost, BlogTranslation } from './types.ts'

export type LangFill = 'missing' | 'draft' | 'published'

export const emptyTranslation = (lang: Lang): BlogTranslation => ({
  lang,
  title: '',
  excerpt: '',
  bodyHtml: '',
  coverAlt: '',
  seoTitle: '',
  seoDescription: '',
  published: lang === DEFAULT_LANG,
})

export const translationFilled = (t: BlogTranslation | undefined): boolean =>
  !!t && t.title.trim().length > 0 && t.bodyHtml.replace(/<[^>]+>/g, ' ').trim().length > 0

/** Tamil follows the post publish state. Other languages use their own published flag. */
export function isLangPublic(post: Pick<BlogPost, 'status' | 'translations'>, lang: Lang): boolean {
  if (post.status !== 'published') return false
  const t = post.translations[lang]
  if (!translationFilled(t) || !t) return false
  if (lang === DEFAULT_LANG) return true
  return t.published
}

export function publicLangs(post: Pick<BlogPost, 'status' | 'translations'>): Lang[] {
  return LANGS.filter((lang) => isLangPublic(post, lang))
}

export function langFill(post: Pick<BlogPost, 'status' | 'translations'>, lang: Lang): LangFill {
  const t = post.translations[lang]
  if (!translationFilled(t) || !t) return 'missing'
  if (lang === DEFAULT_LANG) return post.status === 'published' ? 'published' : 'draft'
  return t.published && post.status === 'published' ? 'published' : 'draft'
}

export function tamilTranslation(post: BlogPost): BlogTranslation {
  const ta = post.translations.ta
  if (ta && translationFilled(ta)) return ta
  return {
    lang: 'ta',
    title: post.title,
    excerpt: post.excerpt,
    bodyHtml: post.bodyHtml,
    coverAlt: post.coverAlt,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    published: post.status === 'published',
  }
}

/**
 * Resolve a post for a public language.
 * Missing or unpublished language versions fall back to Tamil.
 */
export function resolveBlogPost(post: BlogPost, lang: Lang): BlogPost {
  const availableLangs = publicLangs(post)
  const tamil = tamilTranslation(post)
  const wanted = post.translations[lang]
  const useNative = lang === DEFAULT_LANG || isLangPublic(post, lang)
  const version = useNative && wanted && translationFilled(wanted) ? wanted : tamil
  const fallback = lang !== DEFAULT_LANG && !useNative
  return {
    ...post,
    title: version.title,
    excerpt: version.excerpt,
    bodyHtml: version.bodyHtml,
    coverAlt: version.coverAlt || version.title,
    seoTitle: version.seoTitle,
    seoDescription: version.seoDescription,
    contentLang: fallback ? DEFAULT_LANG : lang,
    fallback,
    availableLangs,
  }
}

/** Ensure older in-memory / localStorage posts still have a Tamil translation. */
export function ensurePostTranslations(post: BlogPost): BlogPost {
  const translations = { ...(post.translations ?? {}) }
  if (!translations.ta || !translations.ta.title) {
    translations.ta = {
      lang: 'ta',
      title: post.title,
      excerpt: post.excerpt,
      bodyHtml: post.bodyHtml,
      coverAlt: post.coverAlt || post.title,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      published: post.status === 'published',
    }
  }
  const next: BlogPost = {
    ...post,
    translations,
    contentLang: post.contentLang ?? 'ta',
    fallback: post.fallback ?? false,
    availableLangs: post.availableLangs ?? [],
  }
  return resolveBlogPost(next, 'ta')
}

export function withTamilDisplay(post: BlogPost): BlogPost {
  return resolveBlogPost(ensurePostTranslations(post), 'ta')
}

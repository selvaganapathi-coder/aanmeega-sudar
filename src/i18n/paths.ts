import { DEFAULT_LANG, isLang, type Lang } from './languages.ts'

/** Strip a language prefix from a pathname. Tamil URLs are unprefixed. */
export function stripLangPrefix(pathname: string): { lang: Lang; path: string } {
  const clean = pathname.split('?')[0].split('#')[0] || '/'
  const parts = clean.split('/').filter(Boolean)
  if (parts[0] && isLang(parts[0]) && parts[0] !== DEFAULT_LANG) {
    const rest = '/' + parts.slice(1).join('/')
    return { lang: parts[0], path: rest === '/' ? '/' : rest.replace(/\/$/, '') || '/' }
  }
  if (parts[0] === DEFAULT_LANG) {
    const rest = '/' + parts.slice(1).join('/')
    return { lang: DEFAULT_LANG, path: rest === '/' ? '/' : rest.replace(/\/$/, '') || '/' }
  }
  return { lang: DEFAULT_LANG, path: clean === '' ? '/' : clean }
}

/** Prefix a site path for a language. Tamil stays unprefixed. Hash and query are preserved. */
export function localizePath(lang: Lang, path: string): string {
  const hashIdx = path.indexOf('#')
  const qIdx = path.indexOf('?')
  let cut = path.length
  if (hashIdx >= 0) cut = Math.min(cut, hashIdx)
  if (qIdx >= 0) cut = Math.min(cut, qIdx)
  const raw = path.slice(0, cut) || '/'
  const suffix = path.slice(cut)
  const bare = stripLangPrefix(raw.startsWith('/') ? raw : `/${raw}`).path
  if (lang === DEFAULT_LANG) return (bare === '' ? '/' : bare) + suffix
  if (bare === '/') return `/${lang}${suffix}`
  return `/${lang}${bare}${suffix}`
}

/** Detect language from a full URL pathname (used by the SPA and prerender). */
export function langFromPathname(pathname: string): Lang {
  return stripLangPrefix(pathname).lang
}

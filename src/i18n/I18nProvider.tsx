import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { isLang, LANG_INFO, LANG_STORAGE_KEY, type Lang } from './languages.ts'
import { langFromPathname, localizePath } from './paths.ts'
import { MESSAGES, type Messages } from './messages.ts'
import { applyLanguageFonts } from './fonts.ts'
import { BRAND, BUSINESS, OWNER } from './brand.ts'
import { rasiName } from './rasiNames.ts'
import type { RasiSlug } from '../content/types.ts'

interface I18nValue {
  lang: Lang
  t: Messages
  htmlLang: string
  brand: string
  business: string
  owner: string
  lp: (path: string) => string
  rasi: (slug: RasiSlug) => string
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const lang = langFromPathname(pathname)
  const value = useMemo<I18nValue>(() => ({
    lang,
    t: MESSAGES[lang],
    htmlLang: LANG_INFO[lang].html,
    brand: BRAND[lang],
    business: BUSINESS[lang],
    owner: OWNER[lang],
    lp: (path: string) => localizePath(lang, path),
    rasi: (slug: RasiSlug) => rasiName(lang, slug),
  }), [lang])

  useEffect(() => {
    const contentLang = document.documentElement.dataset.contentLang
    document.documentElement.lang = LANG_INFO[isLang(contentLang) ? contentLang : lang].html
    document.documentElement.setAttribute('data-lang', lang)
    applyLanguageFonts(lang)
    try { localStorage.setItem(LANG_STORAGE_KEY, lang) } catch { /* private mode */ }
  }, [lang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}

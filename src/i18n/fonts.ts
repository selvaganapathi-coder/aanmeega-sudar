import { LANG_INFO, type Lang } from './languages.ts'

/**
 * Regional Google Fonts loaded one family-pair at a time (font-display: swap).
 * Tamil and English keep the self-hosted files already in /fonts so the default
 * language never waits on a third-party stylesheet.
 */
const GOOGLE: Partial<Record<Lang, string>> = {
  hi: 'Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Serif+Devanagari:wght@600;700',
  mr: 'Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Serif+Devanagari:wght@600;700',
  te: 'Noto+Sans+Telugu:wght@400;600;700&family=Noto+Serif+Telugu:wght@600;700',
  ml: 'Noto+Sans+Malayalam:wght@400;600;700&family=Noto+Serif+Malayalam:wght@600;700',
  kn: 'Noto+Sans+Kannada:wght@400;600;700&family=Noto+Serif+Kannada:wght@600;700',
  bn: 'Noto+Sans+Bengali:wght@400;600;700&family=Noto+Serif+Bengali:wght@600;700',
  gu: 'Noto+Sans+Gujarati:wght@400;600;700&family=Noto+Serif+Gujarati:wght@600;700',
}

const FONT_STACK: Record<Lang, { display: string; body: string; ui: string }> = {
  ta: { display: 'NotoSerifTamil,Catamaran,serif', body: 'MuktaMalar,sans-serif', ui: 'Catamaran,sans-serif' },
  en: { display: 'Catamaran,NotoSerifTamil,serif', body: 'Catamaran,MuktaMalar,sans-serif', ui: 'Catamaran,sans-serif' },
  hi: { display: '"Noto Serif Devanagari",serif', body: '"Noto Sans Devanagari",sans-serif', ui: '"Noto Sans Devanagari",sans-serif' },
  mr: { display: '"Noto Serif Devanagari",serif', body: '"Noto Sans Devanagari",sans-serif', ui: '"Noto Sans Devanagari",sans-serif' },
  te: { display: '"Noto Serif Telugu",serif', body: '"Noto Sans Telugu",sans-serif', ui: '"Noto Sans Telugu",sans-serif' },
  ml: { display: '"Noto Serif Malayalam",serif', body: '"Noto Sans Malayalam",sans-serif', ui: '"Noto Sans Malayalam",sans-serif' },
  kn: { display: '"Noto Serif Kannada",serif', body: '"Noto Sans Kannada",sans-serif', ui: '"Noto Sans Kannada",sans-serif' },
  bn: { display: '"Noto Serif Bengali",serif', body: '"Noto Sans Bengali",sans-serif', ui: '"Noto Sans Bengali",sans-serif' },
  gu: { display: '"Noto Serif Gujarati",serif', body: '"Noto Sans Gujarati",sans-serif', ui: '"Noto Sans Gujarati",sans-serif' },
}

const LINK_ID = 'as-regional-font'

export function applyLanguageFonts(lang: Lang): void {
  const stack = FONT_STACK[lang]
  const root = document.documentElement
  root.style.setProperty('--display', stack.display)
  root.style.setProperty('--body', stack.body)
  root.style.setProperty('--ui', stack.ui)
  root.lang = LANG_INFO[lang].html
  root.dataset.lang = lang

  const spec = GOOGLE[lang]
  const existing = document.getElementById(LINK_ID) as HTMLLinkElement | null
  if (!spec) {
    existing?.remove()
    document.getElementById(LINK_ID + '-pre')?.remove()
    return
  }
  const href = `https://fonts.googleapis.com/css2?family=${spec}&display=swap`
  if (existing?.href === href) return
  existing?.remove()
  document.getElementById(LINK_ID + '-pre')?.remove()

  const pre1 = document.createElement('link')
  pre1.id = LINK_ID + '-pre'
  pre1.rel = 'preconnect'
  pre1.href = 'https://fonts.googleapis.com'
  document.head.appendChild(pre1)
  const pre2 = document.createElement('link')
  pre2.rel = 'preconnect'
  pre2.href = 'https://fonts.gstatic.com'
  pre2.crossOrigin = 'anonymous'
  document.head.appendChild(pre2)

  const link = document.createElement('link')
  link.id = LINK_ID
  link.rel = 'stylesheet'
  link.href = href
  document.head.appendChild(link)
}

/** Google Fonts URL for a language, used by the prerenderer so HTML is self-describing. */
export function googleFontHref(lang: Lang): string | null {
  const spec = GOOGLE[lang]
  return spec ? `https://fonts.googleapis.com/css2?family=${spec}&display=swap` : null
}

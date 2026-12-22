import { useLocation } from 'react-router-dom'
import { LANGS, LANG_INFO, LANG_STORAGE_KEY, type Lang } from '../i18n/languages.ts'
import { localizePath, stripLangPrefix } from '../i18n/paths.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

/** Crawlable language switcher: each option is a real localized URL. Preference is remembered, never auto-redirected. */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useI18n()
  const { pathname, search, hash } = useLocation()
  const bare = stripLangPrefix(pathname).path + search + hash

  const remember = (next: Lang) => {
    try { localStorage.setItem(LANG_STORAGE_KEY, next) } catch { /* ignore */ }
  }

  return (
    <label className={`lang-switch${compact ? ' lang-switch-compact' : ''}`}>
      <span className="sr-only">{t.chooseLanguage}</span>
      <select
        aria-label={t.chooseLanguage}
        value={lang}
        onChange={(e) => {
          const next = e.target.value as Lang
          remember(next)
          window.location.assign(localizePath(next, bare))
        }}
      >
        {LANGS.map((code) => (
          <option key={code} value={code}>{LANG_INFO[code].native}</option>
        ))}
      </select>
      {/* Crawlable alternate links so Google can discover every language URL without using the select. */}
      <span className="lang-switch-links">
        {LANGS.filter((code) => code !== lang).map((code) => (
          <a key={code} href={localizePath(code, bare)} hrefLang={LANG_INFO[code].html} onClick={() => remember(code)}>
            {LANG_INFO[code].native}
          </a>
        ))}
      </span>
    </label>
  )
}

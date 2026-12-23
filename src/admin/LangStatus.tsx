import { LANGS, LANG_INFO, type Lang } from '../i18n/languages.ts'
import { langFill, type LangFill } from '../content/blogI18n.ts'
import type { BlogPost } from '../content/types.ts'

const LABEL: Record<LangFill, string> = {
  published: 'வெளியீடு',
  draft: 'வரைவு',
  missing: 'இல்லை',
}

export function LangStatus({ post, compact = false }: { post: BlogPost; compact?: boolean }) {
  return (
    <ul className={`lang-status${compact ? ' compact' : ''}`} aria-label="மொழி நிலை · Language status">
      {LANGS.map((lang) => {
        const fill = langFill(post, lang)
        return (
          <li key={lang} className={`lang-chip ${fill}`}>
            <strong>{LANG_INFO[lang].native}</strong>
            <small>{LABEL[fill]}</small>
          </li>
        )
      })}
    </ul>
  )
}

export function langTabLabel(lang: Lang, fill: LangFill): string {
  return `${LANG_INFO[lang].native} · ${LABEL[fill]}`
}

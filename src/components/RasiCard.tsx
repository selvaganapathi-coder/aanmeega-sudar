import { rasiArt, type RasiInfo } from '../content/rasi.ts'
import type { Period, RasiSlug } from '../content/types.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import type { Lang } from '../i18n/languages.ts'
import { RASI_VEDIC_EN, rasiName } from '../i18n/rasiNames.ts'
import { LLink } from './LLink.tsx'

const RASI_WORD: Record<Lang, string> = {
  ta: 'ராசி', en: '', hi: 'राशि', te: 'రాశి', ml: 'രാശി', kn: 'ರಾಶಿ', mr: 'रास', bn: 'রাশি', gu: 'રાશિ',
}

/** Secondary card label in the page language. English keeps the Vedic name beside the Western heading. */
export function rasiCardSubtitle(lang: Lang, slug: RasiSlug): string {
  if (lang === 'en') return RASI_VEDIC_EN[slug]
  return `${rasiName(lang, slug)} ${RASI_WORD[lang]}`
}

export const rasiPalanHref = (slug: string, period: Period) =>
  `/rasi-palan/${slug}${period === 'daily' ? '' : `?period=${period}`}`

export function RasiCard({ rasi, period, excerpt, loading, eager }: {
  rasi: RasiInfo
  period: Period
  excerpt?: string
  loading?: boolean
  eager?: boolean
}) {
  const { t, rasi: rasiLabel, lang } = useI18n()
  const name = rasiLabel(rasi.slug)
  const subtitle = excerpt !== undefined || loading
    ? (excerpt || (loading ? '…' : t.palanSoon))
    : rasiCardSubtitle(lang, rasi.slug)
  return (
    <LLink className={`rasi-card c-${rasi.accent}`} to={rasiPalanHref(rasi.slug, period)}>
      <div className="rasi-card-media">
        <img
          src={rasiArt(rasi.slug, 160)}
          srcSet={`${rasiArt(rasi.slug, 160)} 160w, ${rasiArt(rasi.slug, 640)} 640w`}
          sizes="56px"
          alt={name}
          width={56}
          height={56}
          loading={eager ? 'eager' : 'lazy'}
        />
      </div>
      <h3>{name}</h3>
      <p>{subtitle}</p>
    </LLink>
  )
}

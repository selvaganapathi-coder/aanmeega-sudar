import { RasiChip } from './RasiIcon.tsx'
import { rasiArt, type RasiInfo } from '../content/rasi.ts'
import type { Period } from '../content/types.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { LLink } from './LLink.tsx'

export const rasiPalanHref = (slug: string, period: Period) =>
  `/rasi-palan/${slug}${period === 'daily' ? '' : `?period=${period}`}`

export function RasiCard({ rasi, period, excerpt, loading }: {
  rasi: RasiInfo
  period: Period
  excerpt?: string
  loading?: boolean
}) {
  const { t, rasi: rasiLabel } = useI18n()
  const name = rasiLabel(rasi.slug)
  const body = excerpt !== undefined || loading
    ? (excerpt || (loading ? '…' : t.palanSoon))
    : rasi.en
  return (
    <LLink className={`rasi-card c-${rasi.accent}`} to={rasiPalanHref(rasi.slug, period)}>
      <div className="rasi-card-media">
        <img
          src={rasiArt(rasi.slug, 640)}
          alt={name}
          width={640}
          height={640}
          loading="lazy"
        />
        <span className="rasi-card-badge">
          <RasiChip slug={rasi.slug} accent={rasi.accent} size={36} />
        </span>
      </div>
      <h3>{name}</h3>
      <p>{body}</p>
    </LLink>
  )
}

import { Link } from 'react-router-dom'
import { RasiChip } from './RasiIcon.tsx'
import { rasiArt, type RasiInfo } from '../content/rasi.ts'
import type { Period } from '../content/types.ts'

export const rasiPalanHref = (slug: string, period: Period) =>
  `/rasi-palan/${slug}${period === 'daily' ? '' : `?period=${period}`}`

export function RasiCard({ rasi, period, excerpt, loading }: {
  rasi: RasiInfo
  period: Period
  excerpt?: string
  loading?: boolean
}) {
  const body = excerpt !== undefined || loading
    ? (excerpt || (loading ? '…' : 'பலன் விரைவில்'))
    : rasi.en
  return (
    <Link className={`rasi-card c-${rasi.accent}`} to={rasiPalanHref(rasi.slug, period)}>
      <div className="rasi-card-media">
        <img
          src={rasiArt(rasi.slug, 640)}
          alt={`${rasi.ta} ராசி சின்னம்`}
          width={640}
          height={640}
          loading="lazy"
        />
        <span className="rasi-card-badge">
          <RasiChip slug={rasi.slug} accent={rasi.accent} size={36} />
        </span>
      </div>
      <h3>{rasi.ta}</h3>
      <p>{body}</p>
    </Link>
  )
}

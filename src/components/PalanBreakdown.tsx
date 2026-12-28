import type { RasiPalan } from '../content/types.ts'
import { resolveChandrashtamamDays, resolveRasiCategories } from '../content/rasiI18n.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import type { Messages } from '../i18n/messages.ts'
import type { RasiCategoryKey } from '../content/types.ts'

const CAT_LABEL: Record<RasiCategoryKey, keyof Messages> = {
  health: 'catHealth',
  money: 'catMoney',
  relationship: 'catRelationship',
  career: 'catCareer',
  education: 'catEducation',
  remedy: 'catRemedy',
}

function RatingMeter({ rating, label }: { rating: number; label: string }) {
  const n = Math.min(5, Math.max(1, Math.round(rating)))
  return (
    <div className="palan-rating" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`palan-rating-seg${i < n ? ' on' : ''}`} />
      ))}
      <span className="palan-rating-num">{n}/5</span>
    </div>
  )
}

export function ChandrashtamamBadge({ entry }: { entry: RasiPalan | null | undefined }) {
  const { t, lang } = useI18n()
  if (!entry?.chandrashtamam) return null
  const days = resolveChandrashtamamDays(entry, lang)
  return (
    <div className="chandra-alert" role="status">
      <strong>{t.chandrashtamam}</strong>
      {days.text ? <span lang={days.fallback ? 'ta' : undefined}>{t.chandrashtamamDays}: {days.text}</span> : <span>{t.chandrashtamamHint}</span>}
    </div>
  )
}

export function PalanBreakdown({ entry, compact = false }: { entry: RasiPalan | null | undefined; compact?: boolean }) {
  const { t, lang } = useI18n()
  const resolved = resolveRasiCategories(entry, lang)
  if (!resolved.items.length) return null
  const rated = resolved.items.filter((item) => item.rating != null)
  const support = resolved.items.filter((item) => item.rating == null)
  return (
    <section className={`palan-cats${compact ? ' compact' : ''}`} aria-label={t.categoryBreakdown}>
      {!compact && <h2 className="palan-cats-title">{t.categoryBreakdown}</h2>}
      <div className="palan-cat-grid">
        {rated.map((item) => (
          <article key={item.key} className={`palan-cat palan-cat-${item.key}`}>
            <header>
              <h3>{t[CAT_LABEL[item.key]]}</h3>
              <RatingMeter rating={item.rating ?? 3} label={t.ratingAria.replace('{n}', String(item.rating ?? 3))} />
            </header>
            <p lang={item.fallback ? 'ta' : undefined}>{item.text}</p>
          </article>
        ))}
      </div>
      {support.length > 0 && (
        <div className="palan-cat-support">
          {support.map((item) => (
            <article key={item.key} className={`palan-cat palan-cat-${item.key}`}>
              <header>
                <h3>{t[CAT_LABEL[item.key]]}</h3>
              </header>
              <p lang={item.fallback ? 'ta' : undefined}>{item.text}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

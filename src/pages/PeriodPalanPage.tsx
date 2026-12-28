import { Seo } from '../components/Seo.tsx'
import { PageHead, ErrorNote, Loading } from '../components/Decor.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { useContent } from '../lib/useContent.ts'
import { RASIS, rasiArt } from '../content/rasi.ts'
import type { Period } from '../content/types.ts'
import { addDays, formatLong } from '../lib/dates.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import type { Lang } from '../i18n/languages.ts'
import { MONTHLY_SEO, WEEKLY_SEO, YEAR_SEO } from '../seo/guideCopy.ts'
import { PALAN_FALLBACK_NOTE, resolveRasiBody, resolveRasiCategories } from '../content/rasiI18n.ts'
import { ChandrashtamamBadge, PalanBreakdown } from '../components/PalanBreakdown.tsx'

function monthLabel(start: string, lang: string): string {
  const [y, m] = start.split('-').map(Number)
  return new Date(y, m - 1, 1).toLocaleDateString(lang === 'ta' ? 'ta-IN' : lang + '-IN', { month: 'long', year: 'numeric' })
}

export default function PeriodPalanPage({ period }: { period: 'weekly' | 'monthly' }) {
  const { data, loading, error } = useContent((r) => r.listRasiPalan(period), 'period-' + period)
  const { t, lp, rasi, lang } = useI18n()
  const l = lang as Lang
  const copy = (period === 'weekly' ? WEEKLY_SEO : MONTHLY_SEO)[l]
  const path = period === 'weekly' ? '/rasi-palan/vara-palan' : '/rasi-palan/matha-palan'
  const start = data?.find((p) => p.periodStart)?.periodStart
  const range = !start ? '' : period === 'weekly'
    ? formatLong(start, lang) + ' – ' + formatLong(addDays(start, 6), lang)
    : monthLabel(start, lang)
  const bySlug = new Map((data ?? []).map((p) => [p.rasi, p]))
  const hasFallback = RASIS.some((r) => resolveRasiBody(bySlug.get(r.slug), l).fallback || resolveRasiCategories(bySlug.get(r.slug), l).fallback)
  return (
    <>
      <Seo path={lp(path)} />
      <PageHead kicker={t.navRasi} title={copy.h1} lead={copy.lead} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          {range && <p className="date-badge" data-period-range="">{range}</p>}
          {hasFallback && PALAN_FALLBACK_NOTE[l] && <p className="lead" data-palan-fallback="">{PALAN_FALLBACK_NOTE[l]}</p>}
          {loading && <Loading />}
          {error && <ErrorNote message={error} />}
          <div className="card-grid period-palan-grid" data-period-palan={period}>
            {RASIS.map((r) => {
              const entry = bySlug.get(r.slug)
              const resolved = resolveRasiBody(entry, l)
              const name = rasi(r.slug)
              return (
                <article className={'card c-' + r.accent} key={r.slug}>
                  <div className="body">
                    <h2>
                      <img src={rasiArt(r.slug, 160)} alt={name} width={40} height={40} loading="lazy" />
                      {' '}
                      <LLink to={'/rasi-palan/' + r.slug + ('?period=' + period)}>{name}</LLink>
                    </h2>
                    <ChandrashtamamBadge entry={entry} />
                    <p lang={resolved.fallback ? 'ta' : undefined}>{resolved.text || (loading ? '' : t.palanSoon)}</p>
                    <PalanBreakdown entry={entry} compact />
                  </div>
                </article>
              )
            })}
          </div>
          <p className="more-link">
            <LLink className="btn btn-ghost" to="/rasi-palan">{t.navRasi}</LLink>{' '}
            <LLink className="btn btn-ghost" to={period === 'weekly' ? '/rasi-palan/matha-palan' : '/rasi-palan/vara-palan'}>{period === 'weekly' ? MONTHLY_SEO[l].h1 : WEEKLY_SEO[l].h1}</LLink>{' '}
            <LLink className="btn btn-ghost" to="/rasi-palan-2027">{YEAR_SEO[l].h1}</LLink>
          </p>
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

export function WeeklyPalanPage() {
  return <PeriodPalanPage period="weekly" />
}
export function MonthlyPalanPage() {
  return <PeriodPalanPage period="monthly" />
}

export type { Period }

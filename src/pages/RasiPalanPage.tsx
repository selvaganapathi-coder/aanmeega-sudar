import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { Seo, absUrl } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Loading, PageHero, SampleNotice } from '../components/Decor.tsx'
import { ShareButtons } from '../components/ShareButtons.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { getRepo } from '../content/index.ts'
import { RasiCard } from '../components/RasiCard.tsx'
import { rasiArt } from '../content/rasi.ts'
import { useContent } from '../lib/useContent.ts'
import { RASIS, RASI_BY_SLUG, isRasiSlug } from '../content/rasi.ts'
import type { Period, RasiPalan } from '../content/types.ts'
import { addDays, formatLong } from '../lib/dates.ts'
import { SITE } from '../config/site.ts'
import { CONTENT_MODE } from '../content/index.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

const isPeriod = (p: string | null): p is Period => p === 'daily' || p === 'weekly' || p === 'monthly'

export default function RasiPalanPage() {
  const { rasi: slugParam } = useParams()
  const [params, setParams] = useSearchParams()
  const [copied, setCopied] = useState(false)
  const { lp } = useI18n()
  if (slugParam && !isRasiSlug(slugParam)) return <Navigate to={lp('/rasi-palan')} replace />
  const slug = isRasiSlug(slugParam) ? slugParam : 'mesham'
  const rasi = RASI_BY_SLUG[slug]
  const qp = params.get('period')
  const period: Period = isPeriod(qp) ? qp : 'daily'
  return <Inner key={slug} slug={slug} rasiTa={rasi.ta} rasiEn={rasi.en} period={period} isRoot={!slugParam}
    setPeriod={(p) => setParams(p === 'daily' ? {} : { period: p }, { replace: true })} copied={copied} setCopied={setCopied} />
}

function periodDateLabel(period: Period, start: string, lang: string): string {
  if (period === 'weekly') return `${formatLong(start, lang)} – ${formatLong(addDays(start, 6), lang)}`
  if (period === 'monthly') {
    const [y, m] = start.split('-').map(Number)
    return new Date(y, m - 1, 1).toLocaleDateString(lang === 'ta' ? 'ta-IN' : `${lang}-IN`, { month: 'long', year: 'numeric' })
  }
  return formatLong(start, lang)
}

function Inner({ slug, period, isRoot, setPeriod, copied, setCopied }: {
  slug: keyof typeof RASI_BY_SLUG; rasiTa: string; rasiEn: string; period: Period; isRoot: boolean
  setPeriod: (p: Period) => void; copied: boolean; setCopied: (b: boolean) => void
}) {
  const { data, loading, error } = useContent((r) => r.getRasiPalan(slug), `rasi-${slug}`)
  const { t, lp, rasi, lang } = useI18n()
  const path = lp(`/rasi-palan/${slug}`)
  const shareUrl = absUrl(path)
  const pillsRef = useRef<HTMLElement | null>(null)
  const periods: { key: Period; label: string; heading: string }[] = [
    { key: 'daily', label: t.periodDaily, heading: t.periodDailyHeading },
    { key: 'weekly', label: t.periodWeekly, heading: t.periodWeeklyHeading },
    { key: 'monthly', label: t.periodMonthly, heading: t.periodMonthlyHeading },
  ]
  const others = periods.filter((p) => p.key !== period)
  const main: RasiPalan | null | undefined = data?.[period]
  const pInfo = (k: Period) => periods.find((p) => p.key === k)!
  const name = rasi(slug)
  const idx = RASIS.findIndex((r) => r.slug === slug)
  const prev = RASIS[(idx + RASIS.length - 1) % RASIS.length]
  const next = RASIS[(idx + 1) % RASIS.length]
  const hrefFor = (s: string) => `${lp(`/rasi-palan/${s}`)}${period === 'daily' ? '' : `?period=${period}`}`
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked */ }
  }

  useEffect(() => {
    const on = pillsRef.current?.querySelector<HTMLElement>('.rasi-pill.on')
    on?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [slug])

  return (
    <>
      <Seo
        path={isRoot ? lp('/rasi-palan') : path}
        title={isRoot ? t.rasiPalanTitle : `${name} ${t.rasiPalanTitle}`}
        description={`${name} — ${t.rasiPalanLead} ${SITE.brandEn} · ${SITE.businessName}.`}
      />
      <PageHero
        compact={!isRoot}
        badge={CONTENT_MODE === 'sample' ? t.sampleBanner : undefined}
        kicker={`${t.navRasi} · ${SITE.businessName}`}
        title={isRoot ? t.rasiPalanTitle : `${name} ${t.rasiPalanTitle}`}
        lead={t.rasiPalanLead}
        rasi={!isRoot ? { slug, accent: RASI_BY_SLUG[slug].accent, title: name } : undefined}
      />
      <section className="block rasi-read-block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          {isRoot ? (
            <>
              <div className="tabs" role="tablist" aria-label={t.navRasi}>
                {periods.map((p) => (
                  <button key={p.key} type="button" role="tab" aria-selected={period === p.key} className={`tab${period === p.key ? ' on' : ''}`} onClick={() => setPeriod(p.key)}>
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="rasi-grid">
                {RASIS.map((r) => (
                  <div key={r.slug} className="rasi-grid-item">
                    <RasiCard rasi={r} period={period} />
                    <ShareButtons
                      compact
                      rasi={r}
                      period={period}
                      url={absUrl(lp(`/rasi-palan/${r.slug}`))}
                      getEntry={async () => (await (await getRepo()).getRasiPalan(r.slug))[period] ?? null}
                    />
                  </div>
                ))}
              </div>
            </>
          ) : (
          <>
          <p className="rasi-switch-label">{t.chooseRasi}</p>
          <nav className="rasi-pills" aria-label={t.chooseRasi} ref={pillsRef}>
            {RASIS.map((r) => (
              <Link
                key={r.slug}
                className={`rasi-pill c-${r.accent}${r.slug === slug ? ' on' : ''}`}
                to={hrefFor(r.slug)}
                aria-current={r.slug === slug ? 'page' : undefined}
              >
                <img src={rasiArt(r.slug, 640)} alt="" width={40} height={40} loading="lazy" />
                <span>{rasi(r.slug)}</span>
              </Link>
            ))}
          </nav>
          <div className="tabs rasi-period-tabs" role="tablist" aria-label={t.navRasi}>
            {periods.map((p) => (
              <button key={p.key} type="button" role="tab" aria-selected={period === p.key} className={`tab${period === p.key ? ' on' : ''}`} onClick={() => setPeriod(p.key)}>
                {p.label}
              </button>
            ))}
          </div>
          <article className="palan-panel palan-read" id="palan">
            {loading && <Loading />}
            {error && <ErrorNote message={error} />}
            {data && (
              <>
                <header className="palan-read-head">
                  <img className="palan-read-art" src={rasiArt(slug, 640)} alt="" width={88} height={88} />
                  <div>
                    <p className="kicker">{SITE.businessName} · {SITE.ownerName}</p>
                    <h2>{pInfo(period).heading}</h2>
                    <p className="palan-sign">{name}</p>
                    {main && <p className="palan-date">{periodDateLabel(period, main.periodStart, lang)}</p>}
                    {main?.isSample && <SampleNotice />}
                  </div>
                </header>
                <p className="palan-body">{main ? main.body : t.palanSoon}</p>
                {main && (main.luckyNumber || main.luckyColour || main.luckyDirection) && (
                  <div className="lucky">
                    <div className="tile c-pink"><div className="k">{t.luckyNumber}</div><div className="v">{main.luckyNumber || '—'}</div></div>
                    <div className="tile c-gold"><div className="k">{t.luckyColour}</div><div className="v">{main.luckyColour || '—'}</div></div>
                    <div className="tile c-teal"><div className="k">{t.luckyDirection}</div><div className="v">{main.luckyDirection || '—'}</div></div>
                  </div>
                )}
                <div className="palan-other">
                  <h3>{t.otherPeriods}</h3>
                  {others.map((p) => {
                    const e = data[p.key]
                    return (
                      <section key={p.key} className="palan-entry">
                        <p className="palan-heading">
                          <strong>{p.heading}</strong>
                          {e && <span className="palan-date">{periodDateLabel(p.key, e.periodStart, lang)}</span>}
                          {e?.isSample && <SampleNotice />}
                        </p>
                        <p>{e ? e.body : t.palanSoon}</p>
                      </section>
                    )
                  })}
                </div>
              </>
            )}
            <ShareButtons rasi={RASI_BY_SLUG[slug]} period={period} entry={main} url={shareUrl} />
            <div className="share-row">
              <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">{copied ? t.copied : t.copyLink}</button>
            </div>
            <nav className="rasi-step" aria-label={t.chooseRasi}>
              <Link className="btn btn-ghost" to={hrefFor(prev.slug)}>← {t.prevRasi}: {rasi(prev.slug)}</Link>
              <Link className="btn btn-primary" to={hrefFor(next.slug)}>{t.nextRasi}: {rasi(next.slug)} →</Link>
            </nav>
          </article>
          </>
          )}
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

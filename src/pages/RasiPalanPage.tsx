import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { Seo, absUrl } from '../components/Seo.tsx'
import { RASI_HUB_COPY, rasiCopy } from '../seo/pageCopy.ts'
import { RASI_VEDIC_EN } from '../i18n/rasiNames.ts'
import { ErrorNote, Loading, SampleNotice } from '../components/Decor.tsx'
import { ShareButtons } from '../components/ShareButtons.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { SHARED_UI } from '../i18n/servicesI18n.ts'
import { RasiCard } from '../components/RasiCard.tsx'
import { rasiArt } from '../content/rasi.ts'
import { useContent } from '../lib/useContent.ts'
import { RASIS, RASI_BY_SLUG, isRasiSlug } from '../content/rasi.ts'
import type { Period, RasiPalan } from '../content/types.ts'
import { addDays, formatLong, todayIST } from '../lib/dates.ts'
import { SITE } from '../config/site.ts'
import { CONTENT_MODE } from '../content/index.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { localizeLuckyColour, localizeLuckyDirection, localizeLuckyNumber, luckySwatch } from '../i18n/lucky.ts'
import { PALAN_FALLBACK_NOTE, resolveRasiBody, resolveRasiCategories } from '../content/rasiI18n.ts'
import { ChandrashtamamBadge, PalanBreakdown } from '../components/PalanBreakdown.tsx'

const isPeriod = (p: string | null): p is Period => p === 'daily' || p === 'weekly' || p === 'monthly'

export default function RasiPalanPage() {
  const { rasi: slugParam } = useParams()
  const [params, setParams] = useSearchParams()
  const [copied, setCopied] = useState(false)
  const { lp } = useI18n()
  if (slugParam && !isRasiSlug(slugParam)) return <Navigate to={lp('/rasi-palan')} replace />
  const slug = isRasiSlug(slugParam) ? slugParam : 'mesham'
  const qp = params.get('period')
  const period: Period = isPeriod(qp) ? qp : 'daily'
  return <Inner key={slug} slug={slug} period={period} isRoot={!slugParam}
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

function glanceOf(body: string): string {
  const clean = body.replace(/\s+/g, ' ').trim()
  const cut = clean.split(/(?<=[.!?।])\s+/)[0] || clean
  return cut.length > 180 ? `${cut.slice(0, 177).trim()}…` : cut
}

function Inner({ slug, period, isRoot, setPeriod, copied, setCopied }: {
  slug: keyof typeof RASI_BY_SLUG; period: Period; isRoot: boolean
  setPeriod: (p: Period) => void; copied: boolean; setCopied: (b: boolean) => void
}) {
  const { data, loading, error } = useContent((r) => r.getRasiPalan(slug), `rasi-${slug}`)
  const { t, lp, rasi, lang } = useI18n()
  const path = lp(`/rasi-palan/${slug}`)
  const shareUrl = absUrl(path)
  const pillsRef = useRef<HTMLElement | null>(null)
  const [sheet, setSheet] = useState(false)
  const periods: { key: Period; label: string; heading: string }[] = [
    { key: 'daily', label: t.periodDaily, heading: t.periodDailyHeading },
    { key: 'weekly', label: t.periodWeekly, heading: t.periodWeeklyHeading },
    { key: 'monthly', label: t.periodMonthly, heading: t.periodMonthlyHeading },
  ]
  const others = periods.filter((p) => p.key !== period)
  const main: RasiPalan | null | undefined = data?.[period]
  const mainResolved = resolveRasiBody(main, lang)
  const mainCats = resolveRasiCategories(main, lang)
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
  const indexTitle = period === 'daily' ? t.heroCtaRasi : `${pInfo(period).heading}`

  useEffect(() => {
    const on = pillsRef.current?.querySelector<HTMLElement>('.rasi-pill.on')
    on?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [slug])

  useEffect(() => {
    if (!sheet) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSheet(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [sheet])

  return (
    <>
      <Seo
        path={isRoot ? lp('/rasi-palan') : path}
        title={isRoot ? RASI_HUB_COPY[lang].title : rasiCopy(lang, slug, name, RASI_VEDIC_EN[slug], lang === 'ta' ? SITE.brandTa : SITE.brandEn).title}
        description={isRoot ? RASI_HUB_COPY[lang].description : rasiCopy(lang, slug, name, RASI_VEDIC_EN[slug], lang === 'ta' ? SITE.brandTa : SITE.brandEn).description}
      />
      {isRoot ? (
        <section className="rasi-index-head">
          <div className="wrap">
            {CONTENT_MODE === 'sample' && <span className="badge">{t.sampleBanner}</span>}
            <p className="kicker">{t.navRasi} · {SITE.businessName}</p>
            <h1>{period === 'daily' ? RASI_HUB_COPY[lang].h1 : indexTitle}</h1>
            <span className="date-badge" data-today-date="">{formatLong(todayIST(), lang)}</span>
          </div>
        </section>
      ) : null}
      <section className="block rasi-read-block" style={{ paddingTop: isRoot ? 8 : 4 }}>
        <div className="wrap">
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
                {RASIS.map((r, i) => (
                  <RasiCard key={r.slug} rasi={r} period={period} eager={i < 6} />
                ))}
              </div>
              <p className="more-link"><LLink className="btn btn-ghost" to="/rasi-palan-2027">{SHARED_UI[lang].yearlyRasi2027}</LLink></p>
            </>
          ) : (
          <>
          <div className="rasi-switcher">
            <div className="rasi-pills-wrap">
              <nav className="rasi-pills" aria-label={t.chooseRasi} ref={pillsRef}>
                {RASIS.map((r) => (
                  <Link
                    key={r.slug}
                    className={`rasi-pill c-${r.accent}${r.slug === slug ? ' on' : ''}`}
                    to={hrefFor(r.slug)}
                    aria-current={r.slug === slug ? 'page' : undefined}
                  >
                    <img src={rasiArt(r.slug, 160)} alt={rasi(r.slug)} width={30} height={30} loading="lazy" />
                    <span>{rasi(r.slug)}</span>
                  </Link>
                ))}
              </nav>
            </div>
            <button type="button" className="rasi-all-btn" aria-expanded={sheet} aria-controls="rasi-all-sheet" onClick={() => setSheet(true)}>
              {t.allRasis} ▾
            </button>
          </div>
          {sheet && (
            <>
              <div className="rasi-sheet-backdrop" onClick={() => setSheet(false)} />
              <div className="rasi-sheet" id="rasi-all-sheet" role="dialog" aria-modal="true" aria-label={t.allRasis}>
                <h2>{t.allRasis}</h2>
                <div className="rasi-sheet-grid">
                  {RASIS.map((r) => (
                    <Link key={r.slug} to={hrefFor(r.slug)} className={r.slug === slug ? 'on' : ''} onClick={() => setSheet(false)}>
                      <img src={rasiArt(r.slug, 160)} alt={rasi(r.slug)} width={40} height={40} />
                      <span>{rasi(r.slug)}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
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
                  <img className="palan-read-art" src={rasiArt(slug, 160)} alt={name} width={64} height={64} />
                  <div>
                    <h1>{period === 'daily' ? rasiCopy(lang, slug, name, RASI_VEDIC_EN[slug], '').h1 : `${name} — ${pInfo(period).heading}`}</h1>
                    {main && <p className="palan-date-pill" {...(period === 'daily' ? { 'data-daily-date': '' } : {})}>{periodDateLabel(period, main.periodStart, lang)}</p>}
                    <p className="palan-credit">{SITE.businessName}</p>
                    {main?.isSample && <SampleNotice />}
                  </div>
                </header>
                {(mainResolved.fallback || mainCats.fallback) && PALAN_FALLBACK_NOTE[lang] && (
                  <p className="muted small" data-palan-fallback="">{PALAN_FALLBACK_NOTE[lang]}</p>
                )}
                <ChandrashtamamBadge entry={main} />
                {mainResolved.text && (
                  <p className="palan-glance" lang={mainResolved.fallback ? 'ta' : undefined}><strong>{t.atAGlance}</strong>{glanceOf(mainResolved.text)}</p>
                )}
                <p className="palan-body" lang={mainResolved.fallback ? 'ta' : undefined}>{mainResolved.text || t.palanSoon}</p>
                {main && (main.luckyNumber || main.luckyColour || main.luckyDirection) && (
                  <div className="lucky">
                    <div className="tile c-pink"><div className="k">{t.luckyNumber}</div><div className="v">{localizeLuckyNumber(main.luckyNumber, lang) || '—'}</div></div>
                    <div className="tile c-gold">
                      <div className="k">{t.luckyColour}</div>
                      <div className="v"><span className="swatch" style={{ background: luckySwatch(main.luckyColour) }} aria-hidden="true" />{localizeLuckyColour(main.luckyColour, lang) || '—'}</div>
                    </div>
                    <div className="tile c-teal"><div className="k">{t.luckyDirection}</div><div className="v">{localizeLuckyDirection(main.luckyDirection, lang) || '—'}</div></div>
                  </div>
                )}
                <PalanBreakdown entry={main} />
                <div className="palan-other">
                  <h3>{t.otherPeriods}</h3>
                  {others.map((p) => {
                    const e = data[p.key]
                    const er = resolveRasiBody(e, lang)
                    return (
                      <details key={p.key}>
                        <summary>
                          <span>{p.heading}</span>
                          {e && <span className="palan-date-pill">{periodDateLabel(p.key, e.periodStart, lang)}</span>}
                        </summary>
                        <section className="palan-entry">
                          {e?.isSample && <SampleNotice />}
                          <ChandrashtamamBadge entry={e} />
                          <p lang={er.fallback ? 'ta' : undefined}>{er.text || t.palanSoon}</p>
                          <PalanBreakdown entry={e} compact />
                        </section>
                      </details>
                    )
                  })}
                </div>
              </>
            )}
            <p className="more-link"><LLink className="btn btn-ghost" to={'/rasi-palan-2027#' + slug}>{rasi(slug)} — {SHARED_UI[lang].yearlyRasi2027}</LLink></p>
            <ShareButtons rasi={RASI_BY_SLUG[slug]} period={period} entry={main} url={shareUrl} onCopy={copy} copied={copied} />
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

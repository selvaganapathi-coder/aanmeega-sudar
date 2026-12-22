import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { Seo, absUrl } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Loading, PageHero, SampleNotice } from '../components/Decor.tsx'
import { ShareButtons } from '../components/ShareButtons.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { getRepo } from '../content/index.ts'
import { RasiIcon } from '../components/RasiIcon.tsx'
import { RasiCard } from '../components/RasiCard.tsx'
import { rasiArt } from '../content/rasi.ts'
import { useContent } from '../lib/useContent.ts'
import { RASIS, RASI_BY_SLUG, isRasiSlug } from '../content/rasi.ts'
import type { Period, RasiPalan } from '../content/types.ts'
import { formatTa } from '../lib/dates.ts'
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

function Inner({ slug, period, isRoot, setPeriod, copied, setCopied }: {
  slug: keyof typeof RASI_BY_SLUG; rasiTa: string; rasiEn: string; period: Period; isRoot: boolean
  setPeriod: (p: Period) => void; copied: boolean; setCopied: (b: boolean) => void
}) {
  const { data, loading, error } = useContent((r) => r.getRasiPalan(slug), `rasi-${slug}`)
  const { t, lp, rasi } = useI18n()
  const path = lp(`/rasi-palan/${slug}`)
  const shareUrl = absUrl(path)
  const periods: { key: Period; label: string; heading: string }[] = [
    { key: 'daily', label: t.periodDaily, heading: t.periodDailyHeading },
    { key: 'weekly', label: t.periodWeekly, heading: t.periodWeeklyHeading },
    { key: 'monthly', label: t.periodMonthly, heading: t.periodMonthlyHeading },
  ]
  const ordered = [period, ...periods.map((p) => p.key).filter((k) => k !== period)]
  const main: RasiPalan | null | undefined = data?.[period]
  const pInfo = (k: Period) => periods.find((p) => p.key === k)!
  const name = rasi(slug)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked */ }
  }

  return (
    <>
      <Seo
        path={isRoot ? lp('/rasi-palan') : path}
        title={isRoot ? t.rasiPalanTitle : `${name} ${t.rasiPalanTitle}`}
        description={`${name} — ${t.rasiPalanLead} ${SITE.brandEn} · ${SITE.businessName}.`}
      />
      <PageHero
        badge={CONTENT_MODE === 'sample' ? t.sampleBanner : undefined}
        kicker={`${t.navRasi} · ${SITE.businessName}`}
        title={isRoot ? t.rasiPalanTitle : `${name} ${t.rasiPalanTitle}`}
        lead={t.rasiPalanLead}
        rasi={!isRoot ? { slug, accent: RASI_BY_SLUG[slug].accent, title: name } : undefined}
      />
      <section className="block" style={{ paddingTop: 12 }}>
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
          <nav className="rasi-selector" aria-label={t.chooseRasi}>
            {RASIS.map((r) => (
              <Link key={r.slug} className={`c-${r.accent}${r.slug === slug ? ' on' : ''}`} to={`${lp(`/rasi-palan/${r.slug}`)}${period === 'daily' ? '' : `?period=${period}`}`} aria-current={r.slug === slug ? 'page' : undefined}>
                <img className="rasi-sel-art" src={rasiArt(r.slug, 640)} alt="" width={80} height={80} loading="lazy" />
                {rasi(r.slug)}
              </Link>
            ))}
          </nav>
          <div className="tabs" role="tablist" aria-label={t.navRasi}>
            {periods.map((p) => (
              <button key={p.key} type="button" role="tab" aria-selected={period === p.key} className={`tab${period === p.key ? ' on' : ''}`} onClick={() => setPeriod(p.key)}>
                {p.label}
              </button>
            ))}
          </div>
          <div className="palan-panel" id="palan">
            {loading && <Loading />}
            {error && <ErrorNote message={error} />}
            {data && (
              <>
                {ordered.map((k, i) => {
                  const e = data[k]
                  return (
                    <div key={k} className="palan-entry">
                      <p className="palan-heading">
                        {i === 0 && <RasiIcon slug={slug} accent={RASI_BY_SLUG[slug].accent} size={36} title={name} />}
                        <strong>{i === 0 ? `${pInfo(k).heading} · ${name}` : pInfo(k).heading}</strong>{' '}
                        {e && <span className="palan-date">{formatTa(e.periodStart)}</span>}
                        {e?.isSample && <SampleNotice />}
                      </p>
                      <p>{e ? e.body : t.palanSoon}</p>
                    </div>
                  )
                })}
                {main && (main.luckyNumber || main.luckyColour || main.luckyDirection) && (
                  <div className="lucky">
                    <div className="tile c-pink"><div className="k">{t.luckyNumber}</div><div className="v">{main.luckyNumber || '—'}</div></div>
                    <div className="tile c-gold"><div className="k">{t.luckyColour}</div><div className="v">{main.luckyColour || '—'}</div></div>
                    <div className="tile c-teal"><div className="k">{t.luckyDirection}</div><div className="v">{main.luckyDirection || '—'}</div></div>
                  </div>
                )}
              </>
            )}
            <ShareButtons rasi={RASI_BY_SLUG[slug]} period={period} entry={main} url={shareUrl} />
            <div className="share-row">
              <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">{copied ? t.copied : t.copyLink}</button>
            </div>
          </div>
          </>
          )}
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

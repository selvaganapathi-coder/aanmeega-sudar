import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { Seo, absUrl } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Loading, PageHero, SampleNotice, WaIcon } from '../components/Decor.tsx'
import { RasiIcon } from '../components/RasiIcon.tsx'
import { RasiCard } from '../components/RasiCard.tsx'
import { rasiArt } from '../content/rasi.ts'
import { useContent } from '../lib/useContent.ts'
import { PERIODS, RASIS, RASI_BY_SLUG, isRasiSlug } from '../content/rasi.ts'
import type { Period, RasiPalan } from '../content/types.ts'
import { formatTa } from '../lib/dates.ts'
import { SITE } from '../config/site.ts'
import { CONTENT_MODE } from '../content/index.ts'

const isPeriod = (p: string | null): p is Period => p === 'daily' || p === 'weekly' || p === 'monthly'

export default function RasiPalanPage() {
  const { rasi: slugParam } = useParams()
  const [params, setParams] = useSearchParams()
  const [copied, setCopied] = useState(false)
  if (slugParam && !isRasiSlug(slugParam)) return <Navigate to="/rasi-palan" replace />
  const slug = isRasiSlug(slugParam) ? slugParam : 'mesham'
  const rasi = RASI_BY_SLUG[slug]
  const qp = params.get('period')
  const period: Period = isPeriod(qp) ? qp : 'daily'
  return <Inner key={slug} slug={slug} rasiTa={rasi.ta} rasiEn={rasi.en} period={period} isRoot={!slugParam}
    setPeriod={(p) => setParams(p === 'daily' ? {} : { period: p }, { replace: true })} copied={copied} setCopied={setCopied} />
}

function Inner({ slug, rasiTa, rasiEn, period, isRoot, setPeriod, copied, setCopied }: {
  slug: keyof typeof RASI_BY_SLUG; rasiTa: string; rasiEn: string; period: Period; isRoot: boolean
  setPeriod: (p: Period) => void; copied: boolean; setCopied: (b: boolean) => void
}) {
  const { data, loading, error } = useContent((r) => r.getRasiPalan(slug), `rasi-${slug}`)
  const path = `/rasi-palan/${slug}`
  const shareUrl = absUrl(path)
  const ordered = [period, ...PERIODS.map((p) => p.key).filter((k) => k !== period)]
  const main: RasiPalan | null | undefined = data?.[period]
  const pInfo = (k: Period) => PERIODS.find((p) => p.key === k)!
  const shareText = `${rasiTa} ராசி பலன் — ${SITE.brandTa}\n${shareUrl}`

  const share = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: `${rasiTa} ராசி பலன்`, text: `${rasiTa} ராசி பலன் — ${SITE.brandTa}`, url: shareUrl }) } catch { /* cancelled */ }
    } else {
      await copy()
    }
  }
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
        path={isRoot ? '/rasi-palan' : path}
        title={isRoot ? 'ராசி பலன்' : `${rasiTa} ராசி பலன் · ${rasiEn}`}
        description={`${rasiTa} (${rasiEn}) — தினசரி, வார, மாத ராசி பலன். ${SITE.brandTa} · ${SITE.businessName}.`}
      />
      <PageHero
        badge={CONTENT_MODE === 'sample' ? 'மாதிரி உள்ளடக்கம்' : undefined}
        kicker={`Rasi palan · ${SITE.businessNameTa}`}
        title={isRoot ? 'ராசி பலன்' : `${rasiTa} ராசி பலன்`}
        lead="மேஷம் முதல் மீனம் வரை — ஒரு ராசியைத் தேர்ந்தெடுக்கவும். தினசரி, வார, மாத பலன்களை இங்கே படிக்கலாம்."
        rasi={!isRoot ? { slug, accent: RASI_BY_SLUG[slug].accent, title: `${rasiTa} · ${rasiEn}` } : undefined}
      />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          {isRoot ? (
            <>
              <div className="tabs" role="tablist" aria-label="பலன் காலம்">
                {PERIODS.map((p) => (
                  <button key={p.key} type="button" role="tab" aria-selected={period === p.key} className={`tab${period === p.key ? ' on' : ''}`} onClick={() => setPeriod(p.key)}>
                    {p.ta}
                  </button>
                ))}
              </div>
              <div className="rasi-grid">
                {RASIS.map((r) => <RasiCard key={r.slug} rasi={r} period={period} />)}
              </div>
            </>
          ) : (
          <>
          <nav className="rasi-selector" aria-label="ராசி தேர்வு">
            {RASIS.map((r) => (
              <Link key={r.slug} className={`c-${r.accent}${r.slug === slug ? ' on' : ''}`} to={`/rasi-palan/${r.slug}${period === 'daily' ? '' : `?period=${period}`}`} aria-current={r.slug === slug ? 'page' : undefined}>
                <img className="rasi-sel-art" src={rasiArt(r.slug, 640)} alt="" width={80} height={80} loading="lazy" />
                {r.ta}
              </Link>
            ))}
          </nav>
          <div className="tabs" role="tablist" aria-label="பலன் காலம்">
            {PERIODS.map((p) => (
              <button key={p.key} type="button" role="tab" aria-selected={period === p.key} className={`tab${period === p.key ? ' on' : ''}`} onClick={() => setPeriod(p.key)}>
                {p.ta}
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
                        {i === 0 && <RasiIcon slug={slug} accent={RASI_BY_SLUG[slug].accent} size={36} title={`${rasiTa} சின்னம்`} />}
                        <strong>{i === 0 ? `${pInfo(k).heading} · ${rasiTa}` : pInfo(k).heading}</strong>{' '}
                        {e && <span className="palan-date">{formatTa(e.periodStart)}</span>}
                        {e?.isSample && <SampleNotice />}
                      </p>
                      <p>{e ? e.body : 'இந்தக் காலத்திற்கான பலன் விரைவில் பதிவேற்றப்படும்.'}</p>
                    </div>
                  )
                })}
                {main && (main.luckyNumber || main.luckyColour || main.luckyDirection) && (
                  <div className="lucky">
                    <div className="tile c-pink"><div className="k">அதிர்ஷ்ட எண்</div><div className="v">{main.luckyNumber || '—'}</div><p className="note">Lucky number{main.isSample ? ' · sample' : ''}</p></div>
                    <div className="tile c-gold"><div className="k">அதிர்ஷ்ட நிறம்</div><div className="v">{main.luckyColour || '—'}</div><p className="note">Lucky colour{main.isSample ? ' · sample' : ''}</p></div>
                    <div className="tile c-teal"><div className="k">அதிர்ஷ்ட திசை</div><div className="v">{main.luckyDirection || '—'}</div><p className="note">Lucky direction{main.isSample ? ' · sample' : ''}</p></div>
                  </div>
                )}
              </>
            )}
            <div className="share-row">
              <span>பகிர்க</span>
              <button type="button" className="btn btn-ghost" onClick={share}>பகிர்</button>
              <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">{copied ? 'நகலெடுக்கப்பட்டது ✓' : 'நகலெடு'}</button>
              <a className="btn btn-wa" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener">
                <WaIcon /> வாட்ஸ்அப்
              </a>
            </div>
          </div>
          </>
          )}
        </div>
      </section>
    </>
  )
}

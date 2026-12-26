import { Seo } from '../components/Seo.tsx'
import { LLink } from '../components/LLink.tsx'
import { SITE } from '../config/site.ts'
import { RASIS, rasiArt } from '../content/rasi.ts'
import { PEYARCHI_HUBS, PEYARCHI_KEYS, PEYARCHI_PATHS, PEYARCHI_UI, type PeyarchiKey } from '../content/peyarchiData.ts'
import { buildRasiPeyarchiGuide } from '../content/peyarchiEngine.ts'
import { rasiName } from '../i18n/rasiNames.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { peyarchiHubSeo } from '../seo/peyarchiSeo.ts'
import { useSeoHubOverride } from '../lib/useSeoHubOverride.ts'

export function PeyarchiHubPage({ peyarchiKey }: { peyarchiKey: PeyarchiKey }) {
  const { lang } = useI18n()
  const hub = PEYARCHI_HUBS[peyarchiKey]
  const ui = PEYARCHI_UI[lang]
  const seo = peyarchiHubSeo(peyarchiKey, lang)
  const ov = useSeoHubOverride(peyarchiKey, 'hub', lang)
  const leadText = ov?.lead || hub.lead[lang]
  const overviewList = ov?.overview?.length ? ov.overview : hub.overview[lang]
  const vakyaText = ov?.vakyaNote || hub.vakyaNote[lang]
  const parigaramList = ov?.parigaram?.length ? ov.parigaram : hub.parigaramItems[lang]
  const otherKeys = PEYARCHI_KEYS.filter((k) => k !== peyarchiKey)

  const heroClass = hub.accent === 'teal' ? 'hub-hero hub-hero-teal' : hub.accent === 'maroon' ? 'hub-hero hub-hero-maroon' : 'hub-hero'
  const symClass = hub.accent === 'teal' ? 'hub-symbol hub-symbol-teal' : hub.accent === 'gold' ? 'hub-symbol hub-symbol-gold' : 'hub-symbol'

  return (
    <div className="hub-page">
      <Seo title={seo.title} description={seo.description} path={hub.basePath} type="article" />

      <section className={heroClass}>
        <div className="wrap">
          <nav className="hub-breadcrumb" aria-label="Breadcrumb">
            <LLink to="/">{ui.breadcrumbHome}</LLink>
            <span aria-hidden="true">/</span>
            <span>{hub.shortName[lang]}</span>
          </nav>

          <div className="hub-hero-head">
            <div className={symClass} aria-hidden="true">{hub.planetSymbol}</div>
            <div className="hub-hero-copy">
              <p className="kicker">{hub.kicker[lang]}</p>
              <h1>{hub.h1[lang]}</h1>
              <p className="lead">{leadText}</p>
              <div className="hub-byline">
                <span><strong>{SITE.ownerName}</strong> · {ui.bylineRole}</span>
                <span>{ui.bylineMethod}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <div className="hub-card">
            <h2>{ui.datesHeading}</h2>
            <div className="hub-table-wrap">
              <table className="hub-table">
                <thead>
                  <tr>
                    <th>{ui.colDate}</th>
                    <th>{ui.colTransit}</th>
                    <th>{ui.colPhase}</th>
                    <th>{ui.colNotes}</th>
                  </tr>
                </thead>
                <tbody>
                  {hub.phases.map((p) => (
                    <tr key={p.dateIso + p.sign}>
                      <td><strong>{p.dateLabel[lang]}</strong></td>
                      <td>
                        {rasiName(lang, p.sign)}
                        {p.secondarySign ? ' / ' + rasiName(lang, p.secondarySign) : ''}
                      </td>
                      <td>{p.phaseLabel[lang]}</td>
                      <td>{p.note[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="hub-vakya-note">{vakyaText}</p>

            <div style={{ marginTop: 18 }}>
              {overviewList.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="hub-section" id="rasi-predictions">
        <div className="wrap">
          <h2>{ui.rasiGridHeading}</h2>
          <p className="lead">{ui.rasiGridLead}</p>

          <div className="peyarchi-rasi-grid">
            {RASIS.map((r) => {
              const g = buildRasiPeyarchiGuide(peyarchiKey, r.slug, lang)
              return (
                <article className="peyarchi-rasi-card" key={r.slug}>
                  <div>
                    <div className="peyarchi-rasi-top">
                      <img src={rasiArt(r.slug, 160)} alt={g.rasiLabel} width={48} height={48} loading="lazy" />
                      <div>
                        <h3>{g.rasiLabel}</h3>
                        <span className={'tone-pill tone-' + g.overallTone}>{ui.toneLabels[g.overallTone]}</span>
                      </div>
                    </div>
                    {g.specialTag && <div className="special-sani-tag">{g.specialTag}</div>}
                    <div className="peyarchi-houses">
                      {g.phases.map((ph, idx) => (
                        <span className="peyarchi-house-chip" key={idx}>
                          {ph.signName}: {ph.houseText}
                        </span>
                      ))}
                    </div>
                    <p className="peyarchi-rasi-summary">{g.summary}</p>
                  </div>
                  <LLink className="peyarchi-rasi-link" to={hub.basePath + '/' + r.slug}>
                    {ui.readFullRasi}
                  </LLink>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <div className="hub-card">
            <h2>{hub.parigaramTitle[lang]}</h2>
            <ul className="parigaram-list">
              {parigaramList.map((item) => (
                <li key={item}>
                  <span className="parigaram-dot" aria-hidden="true">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <h2>{ui.faqHeading}</h2>
          <div className="hub-faq-list">
            {hub.faqs[lang].map((f, idx) => (
              <details className="hub-faq-item" key={f.q} open={idx === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2>{ui.ctaTitle}</h2>
              <p>{ui.ctaBody}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <LLink className="btn btn-primary" to="/jathagam">{ui.ctaJathagam}</LLink>
              <LLink className="btn btn-ghost" to="/consultation">{ui.ctaConsult}</LLink>
            </div>
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <div className="hub-card">
            <h3>{ui.otherPeyarchis}</h3>
            <div className="hub-links-row">
              {otherKeys.map((k) => (
                <LLink key={k} className="hub-link-pill" to={PEYARCHI_PATHS[k]}>
                  {PEYARCHI_HUBS[k].shortName[lang]}
                </LLink>
              ))}
              <LLink className="hub-link-pill" to="/aanmeegam">
                {lang === 'ta' ? 'ஆன்மீகம் & விரத வழிகாட்டி' : 'Aanmeegam & Spiritual Hub'}
              </LLink>
              <LLink className="hub-link-pill" to="/rasi-palan-2027">
                {lang === 'ta' ? '2027 வருட ராசி பலன்' : '2027 Rasi Palan'}
              </LLink>
              <LLink className="hub-link-pill" to="/tamil-calendar">
                {lang === 'ta' ? 'தமிழ் தினசரி காலண்டர்' : 'Tamil Daily Calendar'}
              </LLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function GuruPeyarchiHub() { return <PeyarchiHubPage peyarchiKey="guru" /> }
export function RahuKetuPeyarchiHub() { return <PeyarchiHubPage peyarchiKey="rahuKetu" /> }
export function SaniPeyarchiHub() { return <PeyarchiHubPage peyarchiKey="sani" /> }

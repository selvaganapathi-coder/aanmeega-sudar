import { Seo } from '../components/Seo.tsx'
import { LLink } from '../components/LLink.tsx'
import { SITE } from '../config/site.ts'
import { AANMEEGAM_COPY } from '../content/aanmeegam.ts'
import { PEYARCHI_HUBS, PEYARCHI_KEYS, PEYARCHI_PATHS, PEYARCHI_UI } from '../content/peyarchiData.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { useSeoHubOverride } from '../lib/useSeoHubOverride.ts'

export default function AanmeegamPage() {
  const { lang } = useI18n()
  const c = AANMEEGAM_COPY[lang]
  const ui = PEYARCHI_UI[lang]
  const ov = useSeoHubOverride('aanmeegam', 'hub', lang)
  const leadText = ov?.lead || c.lead
  const introList = ov?.intro?.length ? ov.intro : c.intro

  return (
    <div className="hub-page">
      <Seo title={c.seoTitle} description={c.seoDescription} path="/aanmeegam" type="article" />

      <section className="hub-hero">
        <div className="wrap">
          <nav className="hub-breadcrumb" aria-label="Breadcrumb">
            <LLink to="/">{ui.breadcrumbHome}</LLink>
            <span aria-hidden="true">/</span>
            <span>{lang === 'ta' ? 'ஆன்மீகம்' : 'Aanmeegam'}</span>
          </nav>

          <div className="hub-hero-head">
            <div className="hub-symbol hub-symbol-gold" aria-hidden="true">{lang === 'ta' ? 'ௐ' : 'ॐ'}</div>
            <div className="hub-hero-copy">
              <p className="kicker">{c.kicker}</p>
              <h1>{c.h1}</h1>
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
            {introList.map((p) => <p key={p}>{p}</p>)}
            <div className="hub-links-row">
              <LLink className="btn btn-primary" to="/tamil-calendar">{c.calendarCta}</LLink>
              <LLink className="btn btn-ghost" to="/panchangam">{c.panchangamCta}</LLink>
            </div>
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <h2>{c.viradhamHeading}</h2>
          <p className="lead">{c.viradhamLead}</p>
          <div className="viradham-grid">
            {c.monthlyViradhams.map((v) => (
              <article className="hub-card" key={v.name}>
                <h3 style={{ color: 'var(--heading)', marginBottom: 6 }}>{v.name}</h3>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 15 }}>{v.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <div className="hub-card">
            <h2>{c.festivalsHeading}</h2>
            <p className="lead">{c.festivalsLead}</p>
            <div className="hub-table-wrap">
              <table className="hub-table">
                <thead>
                  <tr>
                    <th>{ui.colDate}</th>
                    <th>{c.festivalColHeader || (lang === 'ta' ? 'விரதம் / திருவிழா' : 'Viradham / Festival')}</th>
                    <th>{ui.colNotes}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.festivals.map((f) => (
                    <tr key={f.month + f.name}>
                      <td><strong>{f.month}</strong></td>
                      <td><strong>{f.name}</strong></td>
                      <td>{f.significance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <h2>{c.slokasHeading}</h2>
          <p className="lead">{c.slokasLead}</p>
          <div className="sloka-grid">
            {c.slokas.map((s) => (
              <article className="sloka-card" key={s.id}>
                <div className="sloka-meta">
                  <span className="sloka-deity">{s.deity}</span>
                  <span className="sloka-day">{s.bestDay}</span>
                </div>
                <h3>{s.title}</h3>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 15 }}>{s.practice}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <h2>{c.peyarchiHeading}</h2>
          <p className="lead">{c.peyarchiLead}</p>
          <div className="viradham-grid">
            {PEYARCHI_KEYS.map((k) => {
              const hub = PEYARCHI_HUBS[k]
              return (
                <article className="peyarchi-rasi-card" key={k}>
                  <div>
                    <p className="kicker">{hub.kicker[lang]}</p>
                    <h3 style={{ color: 'var(--heading)', marginBottom: 8 }}>{hub.shortName[lang]}</h3>
                    <p className="peyarchi-rasi-summary">{hub.lead[lang]}</p>
                  </div>
                  <LLink className="peyarchi-rasi-link" to={PEYARCHI_PATHS[k]}>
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
            <h2>{c.astrologyHeading}</h2>
            <p className="lead">{c.astrologyLead}</p>
            <div className="hub-links-row">
              <LLink className="hub-link-pill" to="/rasi-palan">{c.links.rasiPalan}</LLink>
              <LLink className="hub-link-pill" to="/rasi-palan-2027">{c.links.rasi2027}</LLink>
              <LLink className="hub-link-pill" to="/jathagam">{c.links.jathagam}</LLink>
              <LLink className="hub-link-pill" to="/thirumana-porutham">{c.links.porutham}</LLink>
              <LLink className="hub-link-pill" to="/blog">{c.links.blog}</LLink>
              <LLink className="hub-link-pill" to="/consultation">{c.links.consultation}</LLink>
            </div>
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <h2>{ui.faqHeading}</h2>
          <div className="hub-faq-list">
            {c.faqs.map((f, i) => (
              <details className="hub-faq-item" key={f.q} open={i === 0}>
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
    </div>
  )
}

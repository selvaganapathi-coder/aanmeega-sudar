import { useParams } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'
import { LLink } from '../components/LLink.tsx'
import { SITE } from '../config/site.ts'
import { isRasiSlug, RASIS, rasiArt } from '../content/rasi.ts'
import { PEYARCHI_HUBS, PEYARCHI_KEYS, PEYARCHI_PATHS, PEYARCHI_UI, type PeyarchiKey } from '../content/peyarchiData.ts'
import { buildRasiPeyarchiGuide } from '../content/peyarchiEngine.ts'
import { rasiName } from '../i18n/rasiNames.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { peyarchiRasiSeo } from '../seo/peyarchiSeo.ts'
import { useSeoHubOverride } from '../lib/useSeoHubOverride.ts'
import NotFound from './NotFound.tsx'

export function PeyarchiRasiPage({ peyarchiKey }: { peyarchiKey: PeyarchiKey }) {
  const { rasi: raw } = useParams()
  const { lang } = useI18n()
  const validSlug = isRasiSlug(raw) ? raw : 'mesham'
  const ov = useSeoHubOverride(peyarchiKey, validSlug, lang)

  if (!isRasiSlug(raw)) return <NotFound />

  const hub = PEYARCHI_HUBS[peyarchiKey]
  const ui = PEYARCHI_UI[lang]
  const baseGuide = buildRasiPeyarchiGuide(peyarchiKey, raw, lang)
  const guide = ov
    ? {
        ...baseGuide,
        summary: ov.summary || baseGuide.summary,
        career: ov.career || baseGuide.career,
        finance: ov.finance || baseGuide.finance,
        family: ov.family || baseGuide.family,
        health: ov.health || baseGuide.health,
        spiritual: ov.spiritual || baseGuide.spiritual,
        parigaram: ov.parigaram?.length ? ov.parigaram : baseGuide.parigaram,
      }
    : baseGuide
  const seo = peyarchiRasiSeo(peyarchiKey, raw, lang)
  const idx = RASIS.findIndex((r) => r.slug === raw)
  const prev = RASIS[(idx + RASIS.length - 1) % RASIS.length]
  const next = RASIS[(idx + 1) % RASIS.length]
  const otherKeys = PEYARCHI_KEYS.filter((k) => k !== peyarchiKey)

  const heroClass = hub.accent === 'teal' ? 'hub-hero hub-hero-teal' : hub.accent === 'maroon' ? 'hub-hero hub-hero-maroon' : 'hub-hero'

  return (
    <div className="hub-page">
      <Seo title={seo.title} description={seo.description} path={hub.basePath + '/' + raw} type="article" />

      <section className={heroClass}>
        <div className="wrap">
          <nav className="hub-breadcrumb" aria-label="Breadcrumb">
            <LLink to="/">{ui.breadcrumbHome}</LLink>
            <span aria-hidden="true">/</span>
            <LLink to={hub.basePath}>{hub.shortName[lang]}</LLink>
            <span aria-hidden="true">/</span>
            <span>{guide.rasiLabel}</span>
          </nav>

          <div className="hub-hero-head">
            <img
              src={rasiArt(raw, 160)}
              alt={guide.rasiLabel}
              width={68}
              height={68}
              style={{ borderRadius: 16, border: '2px solid var(--line-strong)', flexShrink: 0 }}
            />
            <div className="hub-hero-copy">
              <p className="kicker">{hub.kicker[lang]}</p>
              <h1>{seo.h1}</h1>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                <span className={'tone-pill tone-' + guide.overallTone}>{ui.toneLabels[guide.overallTone]}</span>
                {guide.specialTag && <span className="special-sani-tag" style={{ marginTop: 0 }}>{guide.specialTag}</span>}
              </div>
              <p className="lead">{guide.summary}</p>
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
          <h2>{ui.phasesForRasiHeading}</h2>
          <div className="phase-cards">
            {guide.phases.map((ph, i) => (
              <div className="phase-card" key={i}>
                <div className="phase-card-date">{ph.dateLabel}</div>
                <div className="phase-card-sign">
                  {ph.signName}{ph.secondarySignName ? ' / ' + ph.secondarySignName : ''}
                </div>
                <div style={{ marginBottom: 8 }}>
                  <span className={'tone-pill tone-' + ph.tone}>{ph.houseText}</span>
                </div>
                <p className="note" style={{ margin: 0 }}>{ph.phaseLabel}</p>
              </div>
            ))}
          </div>
          <p className="hub-vakya-note">{hub.vakyaNote[lang]}</p>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <div className="aspect-grid">
            <article className="aspect-card">
              <h3>{ui.sectionCareer}</h3>
              <p>{guide.career}</p>
            </article>
            <article className="aspect-card aspect-gold">
              <h3>{ui.sectionFinance}</h3>
              <p>{guide.finance}</p>
            </article>
            <article className="aspect-card aspect-maroon">
              <h3>{ui.sectionFamily}</h3>
              <p>{guide.family}</p>
            </article>
            <article className="aspect-card">
              <h3>{ui.sectionHealth}</h3>
              <p>{guide.health}</p>
            </article>
          </div>
          <div className="hub-card" style={{ marginTop: 16 }}>
            <h3>{ui.sectionSpiritual}</h3>
            <p style={{ margin: 0 }}>{guide.spiritual}</p>
          </div>
        </div>
      </section>

      <section className="hub-section">
        <div className="wrap">
          <div className="hub-card">
            <h2>{ui.parigaramHeading} — {guide.rasiLabel}</h2>
            <ul className="parigaram-list">
              {guide.parigaram.map((item) => (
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
            {guide.faqs.map((f, i) => (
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

          <nav className="rasi-pager" aria-label="Rasi navigation">
            <LLink to={hub.basePath + '/' + prev.slug}>← {ui.prevRasi}: {rasiName(lang, prev.slug)}</LLink>
            <LLink to={hub.basePath}>{ui.backToHub}</LLink>
            <LLink to={hub.basePath + '/' + next.slug}>{ui.nextRasi}: {rasiName(lang, next.slug)} →</LLink>
          </nav>

          <div className="hub-card" style={{ marginTop: 20 }}>
            <h3>{ui.relatedLinks} — {guide.rasiLabel}</h3>
            <div className="hub-links-row">
              <LLink className="hub-link-pill" to={'/rasi-palan/' + raw}>
                {guide.rasiLabel} · {lang === 'ta' ? 'இன்றைய ராசி பலன்' : 'Daily Rasi Palan'}
              </LLink>
              {otherKeys.map((k) => (
                <LLink key={k} className="hub-link-pill" to={PEYARCHI_PATHS[k] + '/' + raw}>
                  {guide.rasiLabel} · {PEYARCHI_HUBS[k].shortName[lang]}
                </LLink>
              ))}
              <LLink className="hub-link-pill" to="/aanmeegam">
                {lang === 'ta' ? 'ஆன்மீகம் & விரத வழிகாட்டி' : 'Aanmeegam Hub'}
              </LLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function GuruPeyarchiRasi() { return <PeyarchiRasiPage peyarchiKey="guru" /> }
export function RahuKetuPeyarchiRasi() { return <PeyarchiRasiPage peyarchiKey="rahuKetu" /> }
export function SaniPeyarchiRasi() { return <PeyarchiRasiPage peyarchiKey="sani" /> }

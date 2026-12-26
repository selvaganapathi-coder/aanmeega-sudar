import { Seo } from '../components/Seo.tsx'
import { PageHead } from '../components/Decor.tsx'
import { PanchangamCard } from '../components/PanchangamCard.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { CONTENT_MODE } from '../content/index.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import type { Lang } from '../i18n/languages.ts'
import { PANCHANGAM_COPY } from '../seo/panchangamCopy.ts'

export default function PanchangamPage() {
  const { t, lp, lang } = useI18n()
  const c = PANCHANGAM_COPY[lang as Lang] ?? PANCHANGAM_COPY.ta
  return (
    <>
      <Seo path={lp('/panchangam')} />
      <PageHead badge={CONTENT_MODE === 'sample' ? t.sampleBanner : undefined} kicker={t.navPanchangam} title={c.h1} lead={c.lead} />
      <section className="panchangam" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <PanchangamCard />
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <div className="section-head">
            <h2>{c.aboutTitle}</h2>
          </div>
          <p className="lead">{c.about}</p>
          <div className="card-grid">
            {c.parts.map((p) => (
              <div className="card" key={p.name}>
                <div className="body">
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="more-link">
            <LLink className="btn btn-primary" to="/tamil-calendar">📅 {t.navCalendar} (2023–2027)</LLink>{' '}
            <LLink className="btn btn-ghost" to="/rasi-palan">{t.navRasi}</LLink>{' '}
            <LLink className="btn btn-ghost" to="/blog">{t.navBlog}</LLink>
          </p>
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

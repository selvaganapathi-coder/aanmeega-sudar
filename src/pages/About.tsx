import { Seo } from '../components/Seo.tsx'
import { ABOUT_COPY } from '../seo/pageCopy.ts'
import { PageHead } from '../components/Decor.tsx'
import { BusinessDetails } from '../components/BusinessCard.tsx'
import { LLink } from '../components/LLink.tsx'
import { SITE } from '../config/site.ts'
import { PRICE_LIST } from '../config/services.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { getServiceLocale, SHARED_UI } from '../i18n/servicesI18n.ts'

export default function About() {
  const { t, lp, lang, business } = useI18n()
  const ui = SHARED_UI[lang]
  return (
    <>
      <Seo path={lp('/about')} />
      <PageHead kicker={`${t.aboutTitle} · ${SITE.businessName}`} title={ABOUT_COPY[lang].h1} lead={t.aboutLead} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="palan-panel policy-panel">
            <h2>{business}</h2>
            <p>{ui.aboutIntro}</p>
            <p>{ui.aboutSub}</p>
            <h3>{ui.aboutServicesHead}</h3>
            <ul>
              {PRICE_LIST.map((s) => {
                const loc = getServiceLocale(s.slug, lang)
                return <li key={s.slug}>{loc.title} — ₹{s.priceInr}</li>
              })}
            </ul>
            <p><LLink to="/pricing">{t.navServices}</LLink></p>
            <div className="about-media">
              <img src="/brand/hero-art-440.webp" width="440" height="553" alt={`${SITE.brandEn} · ${SITE.businessName}`} loading="lazy" />
              <img src="/images/about-manuscripts.webp" width="1152" height="864" alt={SITE.businessName} loading="lazy" />
            </div>
            <h2 className="biz-head">{business}</h2>
            <BusinessDetails />
          </div>
        </div>
      </section>
    </>
  )
}

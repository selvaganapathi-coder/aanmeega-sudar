import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, PageHero } from '../components/Decor.tsx'
import { BilingualBlocks, LangJump } from '../components/Bilingual.tsx'
import { BusinessDetails } from '../components/BusinessCard.tsx'
import { LLink } from '../components/LLink.tsx'
import { SITE } from '../config/site.ts'
import { PRICE_LIST } from '../config/services.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function About() {
  const { t, lp, lang, brand } = useI18n()
  return (
    <>
      <Seo path={lp('/about')} title={t.aboutTitle} description={t.aboutLead} />
      <PageHero kicker={`${t.aboutTitle} · ${SITE.businessName}`} title={t.aboutTitle} lead={t.aboutLead} />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          <div className="palan-panel policy-panel">
            {lang === 'ta' || lang === 'en' ? <LangJump /> : null}
            {lang === 'ta' || lang === 'en' ? (
              <BilingualBlocks
                ta={
                  <>
                    <h2>{SITE.businessNameTa}</h2>
                    <p><strong>{SITE.brandTa}</strong> ({SITE.brandEn}) என்பது <strong>{SITE.businessName}</strong> ({SITE.businessNameTa}) வழங்கும் ஜோதிட இணையதளம். உரிமையாளர்: {SITE.ownerNameTa} ({SITE.ownerName}).</p>
                    <p>ராசி பலன், பஞ்சாங்கம், ஜாதக அறிக்கை மற்றும் ஆன்லைன் ஆலோசனை சேவைகளை வழங்குகிறோம்.</p>
                    <h3>எங்கள் சேவைகள்</h3>
                    <ul>{PRICE_LIST.map((s) => <li key={s.slug}>{s.titleTa} — ₹{s.priceInr}</li>)}</ul>
                    <p><LLink to="/pricing">{t.navServices}</LLink></p>
                  </>
                }
                en={
                  <>
                    <h2>{SITE.businessName}</h2>
                    <p><strong>{SITE.brandEn}</strong> ({SITE.brandTa}) is the astrology website of <strong>{SITE.businessName}</strong>. Owner: {SITE.ownerName}.</p>
                    <p>We publish horoscope, panchang, jathagam / kundli reports and online consultation for families across India.</p>
                    <h3>Our services</h3>
                    <ul>{PRICE_LIST.map((s) => <li key={s.slug}>{s.titleEn} — ₹{s.priceInr}</li>)}</ul>
                    <p><LLink to="/pricing">{t.navServices}</LLink></p>
                  </>
                }
              />
            ) : (
              <>
                <h2>{brand}</h2>
                <p>{t.aboutLead}</p>
                <p>{SITE.brandEn} · {SITE.businessName} · {t.ownerLabel}: {SITE.ownerName}</p>
                <h3>{t.navServices}</h3>
                <ul>{PRICE_LIST.map((s) => <li key={s.slug}>{s.titleEn} — ₹{s.priceInr}</li>)}</ul>
                <p><LLink to="/pricing">{t.navServices}</LLink></p>
              </>
            )}
            <div className="about-media">
              <img src="/brand/hero-art-440.webp" width="440" height="553" alt={`${SITE.brandEn} · ${SITE.businessName}`} loading="lazy" />
              <img src="/images/about-manuscripts.webp" width="1152" height="864" alt={`${SITE.businessName}`} loading="lazy" />
            </div>
            <h2 className="biz-head">{SITE.businessName}</h2>
            <BusinessDetails />
          </div>
        </div>
      </section>
    </>
  )
}

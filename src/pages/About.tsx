import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, PageHero } from '../components/Decor.tsx'
import { BilingualBlocks, LangJump } from '../components/Bilingual.tsx'
import { BusinessDetails } from '../components/BusinessCard.tsx'
import { SITE } from '../config/site.ts'
import { PRICE_LIST } from '../config/services.ts'

export default function About() {
  return (
    <>
      <Seo path="/about" title="எங்களைப் பற்றி · About Us" description={`About ${SITE.businessName} (${SITE.businessNameTa}) — Tamil astrology guidance and online consultations, publisher of ${SITE.brandEn}.`} />
      <PageHero kicker={`About Us · ${SITE.businessName}`} title="எங்களைப் பற்றி" lead="About Us" />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          <div className="palan-panel policy-panel">
            <LangJump />
            <BilingualBlocks
              ta={
                <>
                  <h2>{SITE.businessNameTa}</h2>
                  <p><strong>{SITE.businessName}</strong> ({SITE.businessNameTa}) ஒரு தமிழ் ஜோதிட ஆலோசனைச் சேவை. {SITE.brandTa} இணையதளத்தின் மூலம் ராசி பலன், பஞ்சாங்கம், ஆன்மீகக் கட்டுரைகள் மற்றும் வீடியோக்களை எளிய தமிழில் வழங்குகிறோம்.</p>
                  <p>ஜாதகம், திருமணப் பொருத்தம், வருட பலன் மற்றும் நேரடி ஆலோசனை போன்ற தனிப்பட்ட சேவைகளை முழுவதும் ஆன்லைனில் — வாட்ஸ்அப், மின்னஞ்சல் மற்றும் தொலைபேசி அழைப்பு மூலம் — வழங்குகிறோம்.</p>
                  <h3>எங்கள் சேவைகள்</h3>
                  <ul>{PRICE_LIST.map((s) => <li key={s.slug}>{s.titleTa} — ₹{s.priceInr}</li>)}</ul>
                  <p>விலை மற்றும் வழங்கும் முறைக்கு <Link to="/pricing">சேவைகள் & கட்டணம்</Link> பக்கத்தைப் பார்க்கவும்.</p>
                </>
              }
              en={
                <>
                  <h2>{SITE.businessName}</h2>
                  <p><strong>{SITE.businessName}</strong> ({SITE.businessNameTa}) is a Tamil astrology consultation service. Through the {SITE.brandEn} ({SITE.brandTa}) website we publish rasi palan, panchangam, spiritual articles and videos in simple Tamil.</p>
                  <p>We offer personal services — horoscope reports, marriage matching, yearly forecasts and live consultations — entirely online, over WhatsApp, email and phone calls. Nothing physical is shipped.</p>
                  <h3>Our services</h3>
                  <ul>{PRICE_LIST.map((s) => <li key={s.slug}>{s.titleEn} — ₹{s.priceInr}</li>)}</ul>
                  <p>See <Link to="/pricing">Services &amp; Pricing</Link> for prices and how each service is delivered.</p>
                </>
              }
            />
            <div className="about-media">
              <img src="/brand/hero-art-440.webp" width="440" height="553" alt="தீபம், தாமரை, கோபுரம் — ஆன்மீகச் சுடர் சின்னம்" loading="lazy" />
              <img src="/images/about-manuscripts.webp" width="1152" height="864" alt="சுவடிகளும் விளக்கும் — மோக்ஷிதா ஜோதிடம், அசல் சித்திரம்" loading="lazy" />
            </div>
            <h2 className="biz-head">வணிக விவரங்கள் · Business details</h2>
            <BusinessDetails />
          </div>
        </div>
      </section>
    </>
  )
}

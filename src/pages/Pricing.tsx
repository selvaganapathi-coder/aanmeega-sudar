import { Seo } from '../components/Seo.tsx'
import { PageHead, WaIcon } from '../components/Decor.tsx'
import { HowToBook } from '../components/HowToBook.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { PRICE_LIST } from '../config/services.ts'
import { bookingMessage } from '../config/booking.ts'
import { SITE, whatsappLink } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { getServiceLocale, SHARED_UI } from '../i18n/servicesI18n.ts'

export default function Pricing() {
  const { t, lp, lang } = useI18n()
  const ui = SHARED_UI[lang]
  return (
    <>
      <Seo path={lp('/pricing')} title={t.priceTitle} description={`${t.priceLead} ${PRICE_LIST.map((s) => `${s.titleEn} ₹${s.priceInr}`).join(', ')}.`} />
      <PageHead kicker={`${t.navServices} · ${SITE.businessName}`} title={t.priceTitle} lead={t.interiorTrust} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="price-grid">
            {PRICE_LIST.map((s, i) => {
              const loc = getServiceLocale(s.slug, lang)
              return (
              <article key={s.slug} className={`price-card${i === 0 ? ' featured' : ''}`} id={s.slug}>
                <div className="price-tag">₹{s.priceInr.toLocaleString('en-IN')}</div>
                <div className="price-body">
                  {i === 0 && <span className="popular-pill">{t.mostPopular}</span>}
                  <h3>{loc.title}</h3>
                  <p>{loc.desc}</p>
                  <dl className="price-meta">
                    <div><dt>{t.navServices}</dt><dd>{loc.deliverable}</dd></div>
                    <div><dt>{ui.online}</dt><dd>{ui.onlineDelivery}</dd></div>
                  </dl>
                  <a className="btn btn-wa" href={whatsappLink(bookingMessage(s))} target="_blank" rel="noopener">
                    <WaIcon /> {t.bookWa}
                  </a>
                </div>
              </article>
              )
            })}
          </div>
          <p className="price-note">{t.priceLead}</p>
          <div className="how-book-steps">
            <article><b>1. {t.navServices}</b><span>{t.bookWa}</span></article>
            <article><b>2. {t.birthDetails}</b><span>WhatsApp</span></article>
            <article><b>3. {t.trustReply}</b><span>{SITE.businessName}</span></article>
          </div>
          <div className="palan-panel"><HowToBook /></div>
          <p className="policy-links">
            <LLink to="/service-delivery">{t.footerPolicies}</LLink> ·{' '}
            <LLink to="/refund-policy">{t.footerPolicies}</LLink> ·{' '}
            <LLink to="/terms">{t.footerPolicies}</LLink> · <LLink to="/disclaimer">{t.footerDisclaimer}</LLink>
          </p>
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

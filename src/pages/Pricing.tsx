import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, PageHero, WaIcon } from '../components/Decor.tsx'
import { HowToBook } from '../components/HowToBook.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { PRICE_LIST } from '../config/services.ts'
import { bookingMessage } from '../config/booking.ts'
import { SITE, whatsappLink } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function Pricing() {
  const { t, lp, lang } = useI18n()
  return (
    <>
      <Seo path={lp('/pricing')} title={t.priceTitle} description={`${t.priceLead} ${PRICE_LIST.map((s) => `${s.titleEn} ₹${s.priceInr}`).join(', ')}.`} />
      <PageHero kicker={`${t.navServices} · ${SITE.businessName}`} title={t.priceTitle} lead={t.priceLead} />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          <div className="price-grid">
            {PRICE_LIST.map((s) => (
              <article key={s.slug} className="price-card" id={s.slug}>
                <div className="price-tag">₹{s.priceInr.toLocaleString('en-IN')}</div>
                <div className="price-body">
                  <h3>{lang === 'ta' ? s.titleTa : s.titleEn}</h3>
                  <p className="en-title" lang="en">{s.titleEn}</p>
                  <p>{lang === 'ta' ? s.descTa : s.descEn}</p>
                  <dl className="price-meta">
                    <div><dt>{t.navServices}</dt><dd>{lang === 'ta' ? s.deliverableTa : s.deliverableEn}</dd></div>
                    <div><dt>Online</dt><dd>Online — WhatsApp / email / phone</dd></div>
                  </dl>
                  <a className="btn btn-wa" href={whatsappLink(bookingMessage(s))} target="_blank" rel="noopener">
                    <WaIcon /> {t.bookWa}
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="price-note">{t.priceLead}</p>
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

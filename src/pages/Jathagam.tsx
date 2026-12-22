import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, PageHero, WaIcon } from '../components/Decor.tsx'
import { FaqBlock, RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { HowToBook } from '../components/HowToBook.tsx'
import { PRICE_LIST } from '../config/services.ts'
import { SITE, whatsappLink } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function Jathagam() {
  const { t, lp, lang } = useI18n()
  const report = PRICE_LIST.find((s) => s.slug === 'horoscope-report') ?? PRICE_LIST[0]
  return (
    <>
      <Seo path={lp('/jathagam')} />
      <PageHero kicker={`${t.navAi} · ${SITE.businessName}`} title={t.jathagamTitle} lead={t.jathagamLead} />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          <div className="palan-panel">
            <h2>{lang === 'ta' ? report.titleTa : report.titleEn}</h2>
            <p>{lang === 'ta' ? report.descTa : report.descEn}</p>
            <p><strong>₹{report.priceInr}</strong> · {SITE.brandEn} · {SITE.businessName} · {t.ownerLabel}: {SITE.ownerName}</p>
            <div className="hero-actions">
              <a className="btn btn-wa" href={whatsappLink(`Vanakkam ${SITE.businessName}. I would like a jathagam / kundli report.`)} target="_blank" rel="noopener">
                <WaIcon /> {t.bookWa}
              </a>
              <LLink className="btn btn-secondary" to="/consultation">{t.heroCtaConsult}</LLink>
              <LLink className="btn btn-ghost" to="/pricing">{t.navServices}</LLink>
            </div>
          </div>
          <div className="palan-panel"><HowToBook /></div>
        </div>
      </section>
      <FaqBlock />
      <RelatedLinks />
    </>
  )
}

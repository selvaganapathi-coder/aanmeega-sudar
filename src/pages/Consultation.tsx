import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Loading, PageHero } from '../components/Decor.tsx'
import { ConsultCard } from '../components/Cards.tsx'
import { HowToBook } from '../components/HowToBook.tsx'
import { InquiryForm } from '../components/InquiryForm.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { useContent } from '../lib/useContent.ts'
import { SITE } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function Consultation() {
  const { data, loading, error } = useContent((r) => r.listServices(), 'services')
  const { t, lp } = useI18n()
  return (
    <>
      <Seo path={lp('/consultation')} title={t.consultPageTitle} description={`${t.consultPageLead} ${SITE.businessName}. WhatsApp ${SITE.phone}.`} />
      <PageHero kicker={t.navConsult} title={t.consultPageTitle} lead={`${t.consultPageLead} WhatsApp: ${SITE.phone}.`} />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          {loading && <Loading />}
          {error && <ErrorNote message={error} />}
          <div className="card-grid">{data?.map((s, i) => <ConsultCard key={s.id} service={s} index={i} />)}</div>
          <p className="more-link"><LLink className="btn btn-primary" to="/pricing">{t.priceTitle}</LLink></p>
          <div id="book"><InquiryForm /></div>
          <div className="palan-panel"><HowToBook /></div>
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

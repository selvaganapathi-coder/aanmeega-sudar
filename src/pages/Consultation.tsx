import { Seo } from '../components/Seo.tsx'
import { CONSULT_COPY } from '../seo/pageCopy.ts'
import { ErrorNote, Loading, PageHead } from '../components/Decor.tsx'
import { ConsultCard } from '../components/Cards.tsx'
import { HowToBook } from '../components/HowToBook.tsx'
import { InquiryForm } from '../components/InquiryForm.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { useContent } from '../lib/useContent.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function Consultation() {
  const { data, loading, error } = useContent((r) => r.listServices(), 'services')
  const { t, lp, lang } = useI18n()
  return (
    <>
      <Seo path={lp('/consultation')} />
      <PageHead kicker={t.navConsult} title={CONSULT_COPY[lang].h1} lead={t.interiorTrust} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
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

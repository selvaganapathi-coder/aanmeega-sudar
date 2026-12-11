import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Loading, PageHero } from '../components/Decor.tsx'
import { ConsultCard } from '../components/Cards.tsx'
import { HowToBook } from '../components/HowToBook.tsx'
import { InquiryForm } from '../components/InquiryForm.tsx'
import { useContent } from '../lib/useContent.ts'
import { SITE } from '../config/site.ts'

export default function Consultation() {
  const { data, loading, error } = useContent((r) => r.listServices(), 'services')
  return (
    <>
      <Seo path="/consultation" title="ஆலோசனை · Consultation" description={`Online astrology consultation with ${SITE.businessName} on WhatsApp, email and phone.`} />
      <PageHero kicker="Consultation" title="ஜோதிட ஆலோசனை" lead={`அனைத்துச் சேவைகளும் ஆன்லைனில் — வாட்ஸ்அப்: ${SITE.phone}. All consultations are online.`} />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          {loading && <Loading />}
          {error && <ErrorNote message={error} />}
          <div className="card-grid">{data?.map((s, i) => <ConsultCard key={s.id} service={s} index={i} />)}</div>
          <p className="more-link"><Link className="btn btn-primary" to="/pricing">முழு கட்டணப் பட்டியல் · Services & Pricing</Link></p>
          <div id="book"><InquiryForm /></div>
          <div className="palan-panel"><HowToBook /></div>
        </div>
      </section>
    </>
  )
}

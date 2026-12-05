import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, PageHero, WaIcon } from '../components/Decor.tsx'
import { HowToBook } from '../components/HowToBook.tsx'
import { PRICE_LIST } from '../config/services.ts'
import { bookingMessage } from '../config/booking.ts'
import { SITE, whatsappLink } from '../config/site.ts'
import type { DeliveryMode } from '../content/types.ts'

const MODE: Record<DeliveryMode, string> = { whatsapp: 'வாட்ஸ்அப் · WhatsApp', email: 'மின்னஞ்சல் · Email', phone: 'அழைப்பு · Call', online: 'ஆன்லைன் · Online' }

export default function Pricing() {
  return (
    <>
      <Seo path="/pricing" title="சேவைகள் & கட்டணம் · Services & Pricing" description={`Online astrology services and prices in INR from ${SITE.businessName}: ${PRICE_LIST.map((s) => `${s.titleEn} ₹${s.priceInr}`).join(', ')}.`} />
      <PageHero kicker={`Services & Pricing · ${SITE.businessName}`} title="சேவைகள் & கட்டணம்" lead="Services & Pricing — அனைத்துச் சேவைகளும் ஆன்லைனில். All services are online; prices are in Indian Rupees (INR)." />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          <div className="price-grid">
            {PRICE_LIST.map((s) => (
              <article key={s.slug} className="price-card" id={s.slug}>
                <div className="price-tag">₹{s.priceInr.toLocaleString('en-IN')}</div>
                <div className="price-body">
                  <h3>{s.titleTa}</h3>
                  <p className="en-title" lang="en">{s.titleEn}</p>
                  <p>{s.descTa}</p>
                  <p className="en-desc" lang="en">{s.descEn}</p>
                  <dl className="price-meta">
                    <div><dt>வழங்கல் · Delivered as</dt><dd>{s.deliverableTa} · <span lang="en">{s.deliverableEn}</span></dd></div>
                    <div><dt>முறை · Mode</dt><dd>ஆன்லைன் · Online — {s.deliveryModes.map((m) => MODE[m]).join(', ')}</dd></div>
                  </dl>
                  <a className="btn btn-wa" href={whatsappLink(bookingMessage(s))} target="_blank" rel="noopener">
                    <WaIcon /> வாட்ஸ்அப்பில் முன்பதிவு · Book on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="price-note">
            விலைகள் இந்திய ரூபாயில் (INR); காட்டப்படும் விலையே இறுதியானது, கூடுதல் கட்டணம் இல்லை. / Prices are in INR and are final; there are no extra charges.
          </p>
          <div className="palan-panel"><HowToBook /></div>
          <p className="policy-links">
            <Link to="/service-delivery">சேவை வழங்கல் கொள்கை · Service Delivery</Link> ·{' '}
            <Link to="/refund-policy">பணம் திருப்பல் & ரத்து · Refund & Cancellation</Link> ·{' '}
            <Link to="/terms">விதிமுறைகள் · Terms</Link> · <Link to="/disclaimer">பொறுப்புத் துறப்பு · Disclaimer</Link>
          </p>
        </div>
      </section>
    </>
  )
}

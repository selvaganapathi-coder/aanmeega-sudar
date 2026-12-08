import { SITE, whatsappLink } from '../config/site.ts'
import { WaIcon } from './Decor.tsx'

/** Business identity block — same spelling everywhere (verification requirement). */
export function BusinessDetails() {
  return (
    <dl className="biz">
      <div><dt>வணிகப் பெயர் · Business name</dt><dd>{SITE.businessName} ({SITE.businessNameTa})</dd></div>
      <div><dt>சட்டப்பூர்வ பெயர் · Legal name</dt><dd>{SITE.legalName}</dd></div>
      <div><dt>முகவரி · Address</dt><dd>{SITE.address}</dd></div>
      <div><dt>மின்னஞ்சல் · Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
      <div><dt>தொலைபேசி / வாட்ஸ்அப் · Phone / WhatsApp</dt><dd><a href={`tel:+${SITE.whatsappNumber}`}>{SITE.phone}</a></dd></div>
      <div><dt>இணையதளம் · Website</dt><dd>{SITE.brandTa} ({SITE.brandEn})</dd></div>
      <div className="biz-actions">
        <a className="btn btn-wa" href={whatsappLink(`வணக்கம் ${SITE.businessName}`)} target="_blank" rel="noopener"><WaIcon /> வாட்ஸ்அப் · WhatsApp</a>
      </div>
    </dl>
  )
}

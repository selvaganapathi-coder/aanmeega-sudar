import { SITE, whatsappLink } from '../config/site.ts'
import { WaIcon } from './Decor.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { SHARED_UI } from '../i18n/servicesI18n.ts'

/** Business identity block — same spelling everywhere (verification requirement). */
export function BusinessDetails() {
  const { t, lang, brand, business } = useI18n()
  const ui = SHARED_UI[lang]
  return (
    <dl className="biz">
      <div><dt>{business}</dt><dd>{lang === 'ta' ? `${SITE.businessNameTa} (${SITE.businessName})` : lang === 'en' ? SITE.businessName : `${business} (${SITE.businessName})`}</dd></div>
      <div><dt>{ui.legalName}</dt><dd>{lang === 'ta' ? `${SITE.legalNameTa} (${SITE.legalName})` : SITE.legalName}</dd></div>
      <div><dt>{t.ownerLabel}</dt><dd>{lang === 'ta' ? `${SITE.ownerNameTa} (${SITE.ownerName})` : SITE.ownerName}</dd></div>
      <div><dt>{t.email}</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
      <div><dt>{t.whatsappPhone}</dt><dd><a href={`tel:+${SITE.whatsappNumber}`}>{SITE.phone}</a></dd></div>
      <div><dt>{ui.website}</dt><dd>{lang === 'ta' ? `${SITE.brandTa} (${SITE.brandEn})` : lang === 'en' ? SITE.brandEn : `${brand} (${SITE.brandEn})`}</dd></div>
      <div className="biz-actions">
        <a className="btn btn-wa" href={whatsappLink(`Vanakkam ${SITE.businessName}`)} target="_blank" rel="noopener"><WaIcon /> WhatsApp</a>
      </div>
    </dl>
  )
}

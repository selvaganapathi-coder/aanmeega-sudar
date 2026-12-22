import { SITE, whatsappLink } from '../config/site.ts'
import { WaIcon } from './Decor.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'

/** Business identity block — same spelling everywhere (verification requirement). */
export function BusinessDetails() {
  const { t } = useI18n()
  return (
    <dl className="biz">
      <div><dt>{SITE.businessName}</dt><dd>{SITE.businessName} ({SITE.businessNameTa})</dd></div>
      <div><dt>Legal name</dt><dd>{SITE.legalName} ({SITE.legalNameTa})</dd></div>
      <div><dt>{t.ownerLabel}</dt><dd>{SITE.ownerName} ({SITE.ownerNameTa})</dd></div>
      <div><dt>{t.email}</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
      <div><dt>{t.whatsappPhone}</dt><dd><a href={`tel:+${SITE.whatsappNumber}`}>{SITE.phone}</a></dd></div>
      <div><dt>Website</dt><dd>{SITE.brandEn} ({SITE.brandTa})</dd></div>
      <div className="biz-actions">
        <a className="btn btn-wa" href={whatsappLink(`Vanakkam ${SITE.businessName}`)} target="_blank" rel="noopener"><WaIcon /> WhatsApp</a>
      </div>
    </dl>
  )
}

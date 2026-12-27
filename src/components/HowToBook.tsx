import { useI18n } from '../i18n/I18nProvider.tsx'
import { SHARED_UI } from '../i18n/servicesI18n.ts'

export function HowToBook() {
  const { t, lang } = useI18n()
  const ui = SHARED_UI[lang]
  return (
    <div className="how-book">
      <h2>{t.bookWa}</h2>
      <ol>
        <li>
          <strong>{t.navServices}</strong>
          <span>{t.bookWa}</span>
        </li>
        <li>
          <strong>{t.birthDetails}</strong>
          <span>WhatsApp</span>
        </li>
        <li>
          <strong>{ui.withinTwoHours}</strong>
          <span>{ui.onlineDelivery}</span>
        </li>
      </ol>
    </div>
  )
}

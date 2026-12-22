import { DELIVERY } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export function HowToBook() {
  const { t, lang } = useI18n()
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
          <strong>{lang === 'ta' ? DELIVERY.replyTa : DELIVERY.replyEn}</strong>
          <span>{lang === 'ta' ? DELIVERY.channelsTa : DELIVERY.channelsEn}</span>
        </li>
      </ol>
    </div>
  )
}

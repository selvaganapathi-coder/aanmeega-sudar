import { faqsFor } from '../i18n/faq.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { LLink } from './LLink.tsx'

export function FaqBlock() {
  const { lang, t } = useI18n()
  const items = faqsFor(lang)
  return (
    <section className="block faq-block" id="faq">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">FAQ</p>
          <h2>{t.faqTitle}</h2>
        </div>
        <div className="faq-list">
          {items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function RelatedLinks() {
  const { t } = useI18n()
  return (
    <nav className="related-links wrap" aria-label={t.relatedLinks}>
      <p className="kicker">{t.relatedLinks}</p>
      <ul>
        <li><LLink to="/">{t.linkHome}</LLink></li>
        <li><LLink to="/jathagam">{t.linkJathagam}</LLink></li>
        <li><LLink to="/rasi-palan">{t.linkRasi}</LLink></li>
        <li><LLink to="/consultation">{t.navConsult}</LLink></li>
        <li><LLink to="/pricing">{t.linkServices}</LLink></li>
      </ul>
    </nav>
  )
}

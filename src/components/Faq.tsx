import { faqsFor } from '../i18n/faq.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { LLink } from './LLink.tsx'
import { PEYARCHI_HUBS } from '../content/peyarchiData.ts'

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
  const { t, lang } = useI18n()
  return (
    <nav className="related-links wrap" aria-label={t.relatedLinks}>
      <p className="kicker">{t.relatedLinks}</p>
      <ul>
        <li><LLink to="/">{t.linkHome}</LLink></li>
        <li><LLink to="/jathagam">{t.linkJathagam}</LLink></li>
        <li><LLink to="/rasi-palan">{t.linkRasi}</LLink></li>
        <li><LLink to="/panchangam">{t.navPanchangam}</LLink></li>
        <li><LLink to="/rasi-palan/vara-palan">{lang === 'ta' ? 'வார ராசி பலன்' : 'Weekly rasi palan'}</LLink></li>
        <li><LLink to="/rasi-palan/matha-palan">{lang === 'ta' ? 'மாத ராசி பலன்' : 'Monthly rasi palan'}</LLink></li>
        <li><LLink to="/tamil-calendar">{t.navCalendar}</LLink></li>
        <li><LLink to="/rasi-palan-2027">{lang === 'ta' ? '2027 ராசி பலன்' : '2027 rasi palan'}</LLink></li>
        <li><LLink to="/guru-peyarchi-2027">{PEYARCHI_HUBS.guru.shortName[lang]}</LLink></li>
        <li><LLink to="/rahu-ketu-peyarchi-2026-2028">{PEYARCHI_HUBS.rahuKetu.shortName[lang]}</LLink></li>
        <li><LLink to="/sani-peyarchi-2027-2028">{PEYARCHI_HUBS.sani.shortName[lang]}</LLink></li>
        <li><LLink to="/aanmeegam">{lang === 'ta' ? 'ஆன்மீகம் & விரத வழிகாட்டி' : 'Aanmeegam'}</LLink></li>
        <li><LLink to="/thirumana-porutham">{lang === 'ta' ? 'திருமண பொருத்தம்' : 'Marriage matching'}</LLink></li>
        <li><LLink to="/consultation">{t.navConsult}</LLink></li>
        <li><LLink to="/pricing">{t.linkServices}</LLink></li>
      </ul>
    </nav>
  )
}

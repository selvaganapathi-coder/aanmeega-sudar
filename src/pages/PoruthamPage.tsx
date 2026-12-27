import { Seo } from '../components/Seo.tsx'
import { PageHead } from '../components/Decor.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { PRICE_LIST } from '../config/services.ts'
import { whatsappLink } from '../config/site.ts'
import { bookingMessage } from '../config/booking.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import type { Lang } from '../i18n/languages.ts'
import { PORUTHAM_SEO } from '../seo/guideCopy.ts'
import { PORUTHAM_I18N } from '../i18n/poruthamI18n.ts'
import { translatePanchangamText } from '../i18n/panchangamTerms.ts'

const STARS_TA = [
  'அசுவினி', 'பரணி', 'கார்த்திகை', 'ரோகிணி', 'மிருகசீரிடம்', 'திருவாதிரை', 'புனர்பூசம்', 'பூசம்', 'ஆயில்யம்',
  'மகம்', 'பூரம்', 'உத்திரம்', 'ஹஸ்தம்', 'சித்திரை', 'சுவாதி', 'விசாகம்', 'அனுஷம்', 'கேட்டை',
  'மூலம்', 'பூராடம்', 'உத்திராடம்', 'திருவோணம்', 'அவிட்டம்', 'சதயம்', 'பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி',
]

export default function PoruthamPage() {
  const { lp, lang, t } = useI18n()
  const seo = PORUTHAM_SEO[lang as Lang]
  const copy = PORUTHAM_I18N[lang as Lang] ?? PORUTHAM_I18N.en
  const matching = PRICE_LIST.find((s) => s.slug === 'marriage-matching')!

  return (
    <>
      <Seo path={lp('/thirumana-porutham')} />
      <PageHead kicker={t.navServices} title={seo.h1} lead={seo.lead} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="palan-panel">
            <h2>{copy.tenHeading}</h2>
            <ol className="porutham-list">
              {copy.items.map((p) => (
                <li key={p.name}>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="palan-panel" style={{ marginTop: 22 }}>
            <h2>{copy.starsHeading}</h2>
            <p className="muted">{copy.starsLead}</p>
            <ul className="star-chips">
              {STARS_TA.map((s) => <li key={s}>{translatePanchangamText(s, lang)}</li>)}
            </ul>
          </div>

          <div className="palan-panel" style={{ marginTop: 22 }}>
            <h2>{copy.askHeading}</h2>
            <p>{copy.askBody}</p>
            <div className="hero-actions" style={{ marginTop: 14 }}>
              <a className="btn btn-wa" href={whatsappLink(bookingMessage(matching))} target="_blank" rel="noopener">
                {copy.askWa} · ₹{matching.priceInr}
              </a>
              <LLink className="btn btn-secondary" to="/consultation">{copy.consultPage}</LLink>
            </div>
          </div>
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

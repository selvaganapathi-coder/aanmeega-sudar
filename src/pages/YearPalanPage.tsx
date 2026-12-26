import { Seo } from '../components/Seo.tsx'
import { PageHead } from '../components/Decor.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { RASIS, rasiArt } from '../content/rasi.ts'
import { PRICE_LIST } from '../config/services.ts'
import { whatsappLink } from '../config/site.ts'
import { bookingMessage } from '../config/booking.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import type { Lang } from '../i18n/languages.ts'
import type { RasiSlug } from '../content/types.ts'
import { YEAR_SEO } from '../seo/guideCopy.ts'
import { YEAR_PALAN_2027 } from '../i18n/yearPalan2027.ts'

const ORDER: RasiSlug[] = ['mesham', 'rishabam', 'mithunam', 'kadagam', 'simmam', 'kanni', 'thulam', 'viruchigam', 'dhanusu', 'magaram', 'kumbam', 'meenam']

function house(from: RasiSlug, planet: RasiSlug): number {
  return (ORDER.indexOf(planet) - ORDER.indexOf(from) + 12) % 12 + 1
}

export default function YearPalanPage() {
  const { t, lp, rasi, lang } = useI18n()
  const l = lang as Lang
  const copy = YEAR_SEO[l] ?? YEAR_SEO.ta
  const yp = YEAR_PALAN_2027[l] ?? YEAR_PALAN_2027.ta
  const service = PRICE_LIST.find((s) => s.slug === 'yearly-forecast-2027')
  const wa = service ? whatsappLink(bookingMessage(service)) : whatsappLink()
  return (
    <>
      <Seo path={lp('/rasi-palan-2027')} />
      <PageHead kicker={t.navRasi} title={copy.h1} lead={copy.lead} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="section-head"><h2>{yp.sectionTransits}</h2></div>
          <div className="transit-table-wrap">
            <table className="transit-table">
              <thead>
                <tr>
                  <th scope="col">{yp.colPlanet}</th>
                  <th scope="col">{yp.colPeriod}</th>
                  <th scope="col">{yp.colSign}</th>
                </tr>
              </thead>
              <tbody>
                {yp.transitRows.map((row) => (
                  <tr key={row.planet + row.period}>
                    <th scope="row" data-label={yp.colPlanet}>{row.planet}</th>
                    <td data-label={yp.colPeriod}>{row.period}</td>
                    <td data-label={yp.colSign}>{row.sign}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lead transit-note">{yp.lahiriNote}</p>
          <div className="card-grid year-palan-grid">
            {RASIS.map((r) => {
              const name = rasi(r.slug)
              const lines = yp.buildGuidance({
                gLeo: house(r.slug, 'simmam'),
                gCan: house(r.slug, 'kadagam'),
                gVir: house(r.slug, 'kanni'),
                sPis: house(r.slug, 'meenam'),
                sAri: house(r.slug, 'mesham'),
                rahu: house(r.slug, 'magaram'),
                ketu: house(r.slug, 'kadagam'),
              })
              return (
                <article className={'card c-' + r.accent} key={r.slug} id={r.slug}>
                  <div className="body">
                    <h2>
                      <img src={rasiArt(r.slug, 160)} alt={name} width={40} height={40} loading="lazy" />
                      {' '}{name}
                    </h2>
                    <div className="year-guidance">{lines.map((line) => <p key={line}>{line}</p>)}</div>
                    <p><LLink to={'/rasi-palan/' + r.slug}>{name} — {t.navRasi}</LLink></p>
                  </div>
                </article>
              )
            })}
          </div>
          <div className="cta-band" style={{ marginTop: 28 }}>
            <div>
              <h2>{yp.ctaTitle}</h2>
              <p>{yp.ctaBody}{service ? ' ₹' + service.priceInr + '.' : ''}</p>
            </div>
            <div>
              <a className="btn btn-primary" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>{' '}
              <LLink className="btn btn-ghost" to="/pricing">{yp.ctaPricing}</LLink>
            </div>
          </div>
          <p className="more-link">
            <LLink className="btn btn-ghost" to="/rasi-palan">{t.navRasi}</LLink>{' '}
            <LLink className="btn btn-ghost" to="/rasi-palan/vara-palan">{yp.weeklyLabel}</LLink>{' '}
            <LLink className="btn btn-ghost" to="/rasi-palan/matha-palan">{yp.monthlyLabel}</LLink>
          </p>
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

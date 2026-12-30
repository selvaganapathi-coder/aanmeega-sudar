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
import type { Messages } from '../i18n/messages.ts'
import { YEAR_SEO } from '../seo/guideCopy.ts'
import { YEAR_PALAN_2027 } from '../i18n/yearPalan2027.ts'
import { localizeLuckyColour, localizeLuckyNumber, luckySwatch } from '../i18n/lucky.ts'
import { DAY_2027, YEAR_2027_LABELS, day2027, month2027 } from '../i18n/yearPalan2027Labels.ts'
import { RASI_PALAN_2027, VAKYA_NOTE_2027, YEAR_2027_CATEGORIES, type Year2027Category } from '../content/rasiPalan2027.ts'

const CAT_LABEL: Record<Year2027Category, keyof Messages> = {
  health: 'catHealth',
  money: 'catMoney',
  relationship: 'catRelationship',
  career: 'catCareer',
  education: 'catEducation',
}

function RatingMeter({ rating, label }: { rating: number; label: string }) {
  const n = Math.min(5, Math.max(1, Math.round(rating)))
  return (
    <div className="palan-rating" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`palan-rating-seg${i < n ? ' on' : ''}`} />
      ))}
      <span className="palan-rating-num">{n}/5</span>
    </div>
  )
}

export default function YearPalanPage() {
  const { t, lp, rasi, lang } = useI18n()
  const l = lang as Lang
  const copy = YEAR_SEO[l] ?? YEAR_SEO.ta
  const yp = YEAR_PALAN_2027[l] ?? YEAR_PALAN_2027.ta
  const lb = YEAR_2027_LABELS[l] ?? YEAR_2027_LABELS.ta
  const service = PRICE_LIST.find((s) => s.slug === 'yearly-forecast-2027')
  const wa = service ? whatsappLink(bookingMessage(service)) : whatsappLink()
  const accentOf = (slug: string) => RASIS.find((r) => r.slug === slug)?.accent ?? 'gold'
  return (
    <>
      <Seo path={lp('/rasi-palan-2027')} />
      <PageHead kicker={t.navRasi} title={copy.h1} lead={copy.lead} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <p className="year-credit">{lb.credit}</p>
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
          <p className="lead transit-note">{lb.transitNote}</p>
          <aside className="year-vakya" aria-labelledby="vakya-note-title">
            <h3 id="vakya-note-title">{lb.vakyaTitle}</h3>
            <p>{VAKYA_NOTE_2027[l] ?? VAKYA_NOTE_2027.ta}</p>
          </aside>

          <nav className="year-jump" aria-label={lb.jumpLabel}>
            {RASI_PALAN_2027.map((entry) => (
              <a key={entry.slug} className={`year-jump-pill c-${accentOf(entry.slug)}`} href={`#${entry.slug}`}>
                <img src={rasiArt(entry.slug, 160)} alt="" width={28} height={28} loading="lazy" />
                <span>{rasi(entry.slug)}</span>
              </a>
            ))}
          </nav>

          <div className="year-rasi-list">
            {RASI_PALAN_2027.map((entry) => {
              const name = rasi(entry.slug)
              const tx = entry.text[l] ?? entry.text.ta
              const colourKey = entry.luckyColourTa === 'வெள்ளி நிறம்' ? 'வெள்ளி' : entry.luckyColourTa
              return (
                <article className={`year-rasi c-${accentOf(entry.slug)}`} key={entry.slug} id={entry.slug}>
                  <header className="year-rasi-head">
                    <img src={rasiArt(entry.slug, 160)} alt="" width={56} height={56} loading="lazy" />
                    <h2>{name} — 2027</h2>
                  </header>
                  <p className="year-rasi-overview">{tx.overview}</p>

                  <section className="palan-cats" aria-label={t.categoryBreakdown}>
                    <h3 className="palan-cats-title">{t.categoryBreakdown}</h3>
                    <div className="palan-cat-grid">
                      {YEAR_2027_CATEGORIES.map((key) => {
                        const rating = entry.ratings[key]
                        return (
                          <article key={key} className={`palan-cat palan-cat-${key}`}>
                            <header>
                              <h4>{t[CAT_LABEL[key]]}</h4>
                              <RatingMeter rating={rating} label={t.ratingAria.replace('{n}', String(rating))} />
                            </header>
                            <p>{tx[key]}</p>
                          </article>
                        )
                      })}
                    </div>
                    <div className="palan-cat-support">
                      <article className="palan-cat palan-cat-remedy">
                        <header><h4>{t.catRemedy}</h4></header>
                        <p>{tx.remedy}</p>
                      </article>
                    </div>
                  </section>

                  <div className="year-months">
                    <div className="year-month-group good">
                      <h4>{lb.goodMonths}</h4>
                      <ul>{entry.goodMonthsTa.map((m) => <li key={m}>{month2027(m, l)}</li>)}</ul>
                    </div>
                    <div className="year-month-group careful">
                      <h4>{lb.carefulMonths}</h4>
                      <ul>{entry.carefulMonthsTa.map((m) => <li key={m}>{month2027(m, l)}</li>)}</ul>
                    </div>
                  </div>

                  <div className="lucky year-lucky">
                    <div className="tile c-pink"><div className="k">{t.luckyNumber}</div><div className="v">{localizeLuckyNumber(String(entry.luckyNumber), l)}</div></div>
                    <div className="tile c-gold">
                      <div className="k">{t.luckyColour}</div>
                      <div className="v"><span className="swatch" style={{ background: luckySwatch(colourKey) }} aria-hidden="true" />{localizeLuckyColour(colourKey, l)}</div>
                    </div>
                    <div className="tile c-teal"><div className="k">{lb.luckyDay}</div><div className="v">{DAY_2027[entry.luckyDayTa] ? day2027(entry.luckyDayTa, l) : entry.luckyDayTa}</div></div>
                  </div>

                  <p className="year-rasi-more"><LLink to={'/rasi-palan/' + entry.slug}>{name} — {t.navRasi}</LLink></p>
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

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

const ORDER: RasiSlug[] = ['mesham', 'rishabam', 'mithunam', 'kadagam', 'simmam', 'kanni', 'thulam', 'viruchigam', 'dhanusu', 'magaram', 'kumbam', 'meenam']

function house(from: RasiSlug, planet: RasiSlug): number {
  return (ORDER.indexOf(planet) - ORDER.indexOf(from) + 12) % 12 + 1
}

const HOUSE_TA = ['', 'ஜென்ம ராசி', 'இரண்டாம் இடம்', 'மூன்றாம் இடம்', 'நான்காம் இடம்', 'ஐந்தாம் இடம்', 'ஆறாம் இடம்', 'ஏழாம் இடம்', 'எட்டாம் இடம்', 'ஒன்பதாம் இடம்', 'பத்தாம் இடம்', 'பதினொன்றாம் இடம்', 'பன்னிரண்டாம் இடம்']

const GURU_NOTE: Record<number, string> = {
  1: 'குரு ஜென்ம ராசியில் இருக்கும் காலம் பொறுப்பையும் சுயபரிசீலனையையும் கேட்கும். புதிய தொடக்கங்களை அவசரப்படாமல் திட்டமிடுவது நல்லது.',
  2: 'குரு இரண்டாம் இடத்தில் இருக்கும்போது குடும்பம், சேமிப்பு, பேச்சு ஆகியவற்றில் நிதானம் பயன் தரும் என்று மரபு கூறுகிறது.',
  3: 'குரு மூன்றாம் இடத்தில் இருக்கும் காலம் முயற்சி, சகோதர உறவு, குறுகிய பயணம் ஆகியவற்றில் பொறுமை தேவைப்படும் காலமாகப் பார்க்கப்படுகிறது.',
  4: 'குரு நான்காம் இடத்தில் இருக்கும்போது வீடு, தாய், மன அமைதி தொடர்பான விஷயங்களில் கவனம் தேவை என்று கூறப்படுகிறது.',
  5: 'குரு ஐந்தாம் இடத்தில் இருப்பது கல்வி, பிள்ளைகள், நல்ல ஆலோசனைக்கு ஆதரவான இடமாக மரபில் பார்க்கப்படுகிறது.',
  6: 'குரு ஆறாம் இடத்தில் இருக்கும் காலம் போட்டி, கடன், உடல்நலம் ஆகியவற்றில் கவனமாக இருக்க வேண்டிய காலம்.',
  7: 'குரு ஏழாம் இடத்தில் இருப்பது திருமணம், கூட்டு முயற்சி, உறவுகளில் நல்ல ஆலோசனைக்கு உதவும் இடமாகக் கருதப்படுகிறது.',
  8: 'குரு எட்டாம் இடத்தில் இருக்கும் காலம் திடீர் செலவு, மாற்றம் ஆகியவற்றில் எச்சரிக்கையுடன் இருக்கச் சொல்லும் காலம்.',
  9: 'குரு ஒன்பதாம் இடத்தில் இருப்பது பாக்கியம், ஆசிரியர், ஆன்மீக ஈடுபாட்டிற்கு ஆதரவான இடமாகப் பார்க்கப்படுகிறது.',
  10: 'குரு பத்தாம் இடத்தில் இருக்கும்போது தொழில், பொறுப்பு ஆகியவற்றில் நிதானமான முன்னேற்றம் எதிர்பார்க்கப்படுகிறது.',
  11: 'குரு பதினொன்றாம் இடத்தில் இருப்பது வருமானம், நண்பர்கள், நிறைவேறும் முயற்சிகளுக்கு ஆதரவான இடமாக மரபு கூறுகிறது.',
  12: 'குரு பன்னிரண்டாம் இடத்தில் இருக்கும் காலம் செலவு, ஓய்வு, வெளியூர் தொடர்புகளில் அளவோடு இருக்க வேண்டிய காலம்.',
}

const SANI_NOTE: Record<number, string> = {
  1: 'சனி ஜென்ம ராசியில் இருப்பது ஏழரைச் சனியின் நடுப் பகுதியாகப் பார்க்கப்படுகிறது. பொறுமையும் ஒழுங்கான உழைப்பும் முக்கியம்.',
  2: 'சனி இரண்டாம் இடத்தில் இருப்பது ஏழரைச் சனியின் இறுதிப் பகுதியாகக் கருதப்படுகிறது. குடும்பச் செலவில் கவனம் தேவை.',
  3: 'சனி மூன்றாம் இடத்தில் இருப்பது முயற்சிக்கு பலன் தரும் இடமாகப் பல மரபுகளில் கூறப்படுகிறது.',
  4: 'சனி நான்காம் இடத்தில் இருக்கும்போது வீடு, மன அமைதி தொடர்பாக பொறுமை தேவைப்படும்.',
  5: 'சனி ஐந்தாம் இடத்தில் இருக்கும் காலம் கல்வி, பிள்ளைகள் விஷயத்தில் நிதானம் கேட்கும்.',
  6: 'சனி ஆறாம் இடத்தில் இருப்பது போட்டிகளை எதிர்கொள்ளும் வலிமை தரும் இடமாகப் பார்க்கப்படுகிறது.',
  7: 'சனி ஏழாம் இடத்தில் இருக்கும்போது உறவு, கூட்டுத் தொழிலில் பொறுப்புடன் நடப்பது நல்லது.',
  8: 'சனி எட்டாம் இடத்தில் இருப்பது அஷ்டமச் சனி என்று அழைக்கப்படுகிறது. அவசர முடிவுகளைத் தவிர்ப்பது நல்லது.',
  9: 'சனி ஒன்பதாம் இடத்தில் இருக்கும் காலம் தந்தை, பயணம், தர்ம காரியங்களில் நிதானம் கேட்கும்.',
  10: 'சனி பத்தாம் இடத்தில் இருப்பது தொழில் பொறுப்பை அதிகரிக்கும் இடமாகப் பார்க்கப்படுகிறது.',
  11: 'சனி பதினொன்றாம் இடத்தில் இருப்பது உழைப்புக்கு வருமானம் தரும் இடமாக மரபில் கூறப்படுகிறது.',
  12: 'சனி பன்னிரண்டாம் இடத்தில் இருப்பது ஏழரைச் சனியின் தொடக்கப் பகுதியாகக் கருதப்படுகிறது. செலவையும் ஓய்வையும் கவனிக்க வேண்டும்.',
}

function guidanceTa(slug: RasiSlug): string[] {
  const gLeo = house(slug, 'simmam')
  const gCan = house(slug, 'kadagam')
  const gVir = house(slug, 'kanni')
  const sPis = house(slug, 'meenam')
  const sAri = house(slug, 'mesham')
  const rahu = house(slug, 'magaram')
  const ketu = house(slug, 'kadagam')
  return [
    '2027 தொடக்கத்தில் குரு சிம்மத்தில் இருப்பார்: உங்கள் ராசியிலிருந்து ' + HOUSE_TA[gLeo] + '. ' + GURU_NOTE[gLeo],
    '25 ஜனவரி 2027 முதல் 26 ஜூன் 2027 வரை குரு கடகத்தில் இருப்பார்: ' + HOUSE_TA[gCan] + '. ' + GURU_NOTE[gCan],
    '26 ஜூன் 2027 முதல் 26 நவம்பர் 2027 வரை குரு மீண்டும் சிம்மத்தில் இருப்பார்.',
    '26 நவம்பர் 2027 முதல் ஆண்டு இறுதி வரை குரு கன்னியில் இருப்பார்: ' + HOUSE_TA[gVir] + '. ' + GURU_NOTE[gVir],
    'சனி 3 ஜூன் 2027 வரை மீனத்தில் இருப்பார்: ' + HOUSE_TA[sPis] + '. ' + SANI_NOTE[sPis],
    '3 ஜூன் 2027 முதல் 20 அக்டோபர் 2027 வரை சனி மேஷத்தில் இருப்பார்: ' + HOUSE_TA[sAri] + '. ' + SANI_NOTE[sAri],
    '20 அக்டோபர் 2027 முதல் ஆண்டு இறுதி வரை சனி மீண்டும் மீனத்தில் இருப்பார்.',
    '2027 முழுவதும் ராகு மகரத்தில், கேது கடகத்தில் இருப்பர்: உங்கள் ராசியிலிருந்து ராகு ' + HOUSE_TA[rahu] + ', கேது ' + HOUSE_TA[ketu] + '.',
  ]
}

const TRANSIT_ROWS = [
  { planet: 'குரு', period: '25 ஜனவரி 2027 வரை', sign: 'சிம்மம்' },
  { planet: 'குரு', period: '25 ஜனவரி 2027 முதல் 26 ஜூன் 2027 வரை', sign: 'கடகம் (வக்ரத் திருப்பம்)' },
  { planet: 'குரு', period: '26 ஜூன் 2027 முதல் 26 நவம்பர் 2027 வரை', sign: 'சிம்மம்' },
  { planet: 'குரு', period: '26 நவம்பர் 2027 முதல் ஆண்டு இறுதி வரை', sign: 'கன்னி' },
  { planet: 'சனி', period: '3 ஜூன் 2027 வரை', sign: 'மீனம்' },
  { planet: 'சனி', period: '3 ஜூன் 2027 முதல் 20 அக்டோபர் 2027 வரை', sign: 'மேஷம்' },
  { planet: 'சனி', period: '20 அக்டோபர் 2027 முதல் ஆண்டு இறுதி வரை', sign: 'மீண்டும் மீனம்' },
  { planet: 'ராகு', period: '5 டிசம்பர் 2026 முதல், 2027 முழுவதும்', sign: 'மகரம்' },
  { planet: 'கேது', period: '5 டிசம்பர் 2026 முதல், 2027 முழுவதும்', sign: 'கடகம்' },
]

export default function YearPalanPage() {
  const { t, lp, rasi, lang } = useI18n()
  const copy = YEAR_SEO[lang as Lang] ?? YEAR_SEO.ta
  const service = PRICE_LIST.find((s) => s.slug === 'yearly-forecast-2027')
  const wa = service ? whatsappLink(bookingMessage(service)) : whatsappLink()
  const tamil = lang === 'ta'
  return (
    <>
      <Seo path={lp('/rasi-palan-2027')} />
      <PageHead kicker={t.navRasi} title={copy.h1} lead={copy.lead} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="section-head"><h2>{tamil ? '2027 கிரகப் பெயர்ச்சி' : '2027 planetary transits'}</h2></div>
          <div className="transit-table-wrap" lang="ta">
            <table className="transit-table">
              <thead>
                <tr><th scope="col">கிரகம்</th><th scope="col">காலம்</th><th scope="col">ராசி</th></tr>
              </thead>
              <tbody>
                {TRANSIT_ROWS.map((row) => (
                  <tr key={row.planet + row.period}>
                    <th scope="row" data-label="கிரகம்">{row.planet}</th>
                    <td data-label="காலம்">{row.period}</td>
                    <td data-label="ராசி">{row.sign}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="lead transit-note" lang="ta">இவை லாஹிரி கணிப்புத் தேதிகள். வாக்கிய பஞ்சாங்க நாள் வேறுபடலாம்.</p>
          {!tamil && <p className="lead">The rasi notes below are written in Tamil. Dates above are Lahiri computed transit dates.</p>}
          <div className="card-grid year-palan-grid">
            {RASIS.map((r) => {
              const name = rasi(r.slug)
              return (
                <article className={'card c-' + r.accent} key={r.slug} id={r.slug}>
                  <div className="body">
                    <h2>
                      <img src={rasiArt(r.slug, 160)} alt={name + ' ராசி'} width={40} height={40} loading="lazy" />
                      {' '}{name}
                    </h2>
                    <div className="year-guidance" lang="ta">{guidanceTa(r.slug).map((line) => <p key={line}>{line}</p>)}</div>
                    <p><LLink to={'/rasi-palan/' + r.slug}>{name} — {t.navRasi}</LLink></p>
                  </div>
                </article>
              )
            })}
          </div>
          <div className="cta-band" style={{ marginTop: 28 }}>
            <div>
              <h2>{tamil ? 'தனிப்பட்ட 2027 வருட பலன்' : 'Personal 2027 yearly forecast'}</h2>
              <p>{tamil ? 'உங்கள் ஜாதக அடிப்படையிலான வருட பலன் தனி அறிக்கை. இந்தப் பக்கம் பொதுவான ராசி வழிகாட்டல் மட்டும்.' : 'A personal 2027 forecast is prepared from your horoscope. This page is general rasi guidance only.'}{service ? ' ₹' + service.priceInr + '.' : ''}</p>
            </div>
            <div>
              <a className="btn btn-primary" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>{' '}
              <LLink className="btn btn-ghost" to="/pricing">{tamil ? 'சேவைகள் & கட்டணம்' : 'Services & pricing'}</LLink>
            </div>
          </div>
          <p className="more-link">
            <LLink className="btn btn-ghost" to="/rasi-palan">{t.navRasi}</LLink>{' '}
            <LLink className="btn btn-ghost" to="/rasi-palan/vara-palan">{tamil ? 'வார ராசி பலன்' : 'Weekly rasi palan'}</LLink>{' '}
            <LLink className="btn btn-ghost" to="/rasi-palan/matha-palan">{tamil ? 'மாத ராசி பலன்' : 'Monthly rasi palan'}</LLink>
          </p>
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

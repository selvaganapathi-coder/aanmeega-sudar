import { Seo } from '../components/Seo.tsx'
import { PageHead } from '../components/Decor.tsx'
import { Sections } from '../components/Bilingual.tsx'
import { POLICIES } from '../content/policies.ts'
import { SITE } from '../config/site.ts'
import { formatLong } from '../lib/dates.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { SHARED_UI } from '../i18n/servicesI18n.ts'
import type { Lang } from '../i18n/languages.ts'

const POLICY_UI_KEY = {
  terms: 'policyTerms',
  privacy: 'policyPrivacy',
  refund: 'policyRefund',
  delivery: 'policyDelivery',
  disclaimer: 'policyDisclaimer',
} as const

const LEGAL_NOTICE: Partial<Record<Lang, string>> = {
  hi: 'यह नीति सभी भाषाओं के उपयोगकर्ताओं पर समान रूप से लागू होती है। आधिकारिक कानूनी पाठ नीचे अंग्रेज़ी में दिया गया है।',
  te: 'ఈ విధానం అన్ని భాషల వినియోగదారులకు సమానంగా వర్తిస్తుంది. అధికారిక చట్టపరమైన పాఠ్యం క్రింద ఆంగ్లంలో ఇవ్వబడింది.',
  ml: 'ഈ നയം എല്ലാ ഭാഷകളിലെയും ഉപയോക്താക്കൾക്ക് ഒരുപോലെ ബാധകമാണ്. ഔദ്യോഗിക നിയമ പാഠം താഴെ ഇംഗ്ലീഷിൽ നൽകിയിരിക്കുന്നു.',
  kn: 'ಈ ನೀತಿಯು ಎಲ್ಲಾ ಭಾಷೆಗಳ ಬಳಕೆದಾರರಿಗೆ ಸಮಾನವಾಗಿ ಅನ್ವಯಿಸುತ್ತದೆ. ಅಧಿಕೃತ ಕಾನೂನು ಪಠ್ಯವನ್ನು ಕೆಳಗೆ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ನೀಡಲಾಗಿದೆ.',
  mr: 'हे धोरण सर्व भाषांमधील वापरकर्त्यांना समान लागू होते. अधिकृत कायदेशीर मजकूर खाली इंग्रजीत दिला आहे.',
  bn: 'এই নীতিটি সকল ভাষার ব্যবহারকারীদের জন্য সমানভাবে প্রযোজ্য। অফিসিয়াল আইনি বিবরণ নিচে ইংরেজিতে দেওয়া হয়েছে।',
  gu: 'આ નીતિ તમામ ભાષાઓના વપરાશકર્તાઓને સમાન રીતે લાગુ પડે છે. સત્તાવાર કાનૂની લખાણ નીચે અંગ્રેજીમાં આપવામાં આવ્યું છે.',
}

export default function PolicyPage({ id }: { id: keyof typeof POLICIES }) {
  const p = POLICIES[id]
  const { lp, lang, t, brand, business } = useI18n()
  const ui = SHARED_UI[lang]
  const title = ui[POLICY_UI_KEY[id]]
  const isTa = lang === 'ta'
  const notice = LEGAL_NOTICE[lang]

  return (
    <>
      <Seo path={lp(p.path)} title={title} description={p.descriptionEn} />
      <PageHead kicker={`${title} · ${business}`} title={title} lead={`${brand} · ${t.ownerLabel}: ${SITE.ownerName}`} />
      <section className="block policy-page" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="palan-panel policy-panel">
            <p className="meta">
              {ui.lastUpdated}: {formatLong(SITE.policiesUpdated, lang)}
            </p>
            <p className="note">{brand} · {business} · {t.ownerLabel}: {SITE.ownerName}</p>
            {notice && <p className="muted">{notice}</p>}
            {isTa ? (
              <div lang="ta">
                <h2>{p.titleTa}</h2>
                <Sections sections={p.ta} />
              </div>
            ) : (
              <div lang="en">
                <h2>{p.titleEn}</h2>
                <Sections sections={p.en} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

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

const PORUTHAMS = [
  { ta: 'தினப் பொருத்தம்', en: 'Dina porutham', textTa: 'மணமகன், மணமகள் நட்சத்திரங்களுக்கு இடையிலான எண்ணிக்கையை வைத்து ஆரோக்கியம், நீண்ட ஆயுள் தொடர்பாகப் பார்க்கப்படும் பொருத்தம்.', textEn: 'Counted from the bride’s star to the groom’s star. It is traditionally read for health and longevity.' },
  { ta: 'கணப் பொருத்தம்', en: 'Gana porutham', textTa: 'நட்சத்திரங்கள் தேவ, மனுஷ, ராட்சச கணங்களாகப் பிரிக்கப்படுகின்றன. இருவரின் குண இயல்பு ஒத்துப்போகிறதா என்பதை இது பார்க்கிறது.', textEn: 'Stars are grouped as deva, manushya or rakshasa gana. It is read for temperament between the two people.' },
  { ta: 'மகேந்திரப் பொருத்தம்', en: 'Mahendra porutham', textTa: 'வம்சம், குழந்தை பாக்கியம் தொடர்பாக நட்சத்திர எண்ணிக்கையை வைத்துப் பார்க்கப்படும் பொருத்தம்.', textEn: 'A star-count check traditionally linked with family continuity and children.' },
  { ta: 'ஸ்திரீ தீர்க்கப் பொருத்தம்', en: 'Stree deergha porutham', textTa: 'மணமகளின் நலன், செல்வம் நீடிக்குமா என்பதை நட்சத்திர இடைவெளியை வைத்துப் பார்க்கும் பொருத்தம்.', textEn: 'A star-distance check traditionally linked with the bride’s wellbeing and prosperity.' },
  { ta: 'யோனிப் பொருத்தம்', en: 'Yoni porutham', textTa: 'ஒவ்வொரு நட்சத்திரத்திற்கும் ஒரு யோனி விலங்கு உண்டு. இருவரின் யோனி நட்பு, பகை அடிப்படையில் உடல், மன ஒற்றுமை பார்க்கப்படுகிறது.', textEn: 'Each star has a yoni animal. Friendship or hostility between the two yonis is read for physical and emotional accord.' },
  { ta: 'ராசிப் பொருத்தம்', en: 'Rasi porutham', textTa: 'இருவரின் ராசிகளுக்கு இடையிலான இட எண்ணிக்கையை வைத்து குடும்ப ஒற்றுமை, வளம் பார்க்கப்படுகிறது.', textEn: 'Counted between the two moon signs. It is traditionally read for family harmony and prosperity.' },
  { ta: 'ராசி அதிபதி பொருத்தம்', en: 'Rasi adhipathi porutham', textTa: 'இரு ராசிகளின் அதிபதி கிரகங்கள் நட்பா, சமமா, பகையா என்பதை வைத்து மன ஒற்றுமை பார்க்கப்படுகிறது.', textEn: 'Looks at whether the lords of the two moon signs are friends, neutral or enemies, for mental accord.' },
  { ta: 'வசியப் பொருத்தம்', en: 'Vasya porutham', textTa: 'ஒரு ராசிக்கு வசியமான ராசிகள் உண்டு. ஈர்ப்பு, பரஸ்பர அன்பு தொடர்பாக இது பார்க்கப்படுகிறது.', textEn: 'Each rasi has signs it is said to attract. It is read for mutual affection.' },
  { ta: 'ரஜ்ஜுப் பொருத்தம்', en: 'Rajju porutham', textTa: 'நட்சத்திரங்கள் ரஜ்ஜு பிரிவுகளாக உள்ளன. இருவரும் ஒரே ரஜ்ஜுவில் இருந்தால் பொருத்தம் இல்லை என்று மரபில் கருதப்படுகிறது. இது முக்கியமாகப் பார்க்கப்படும் பொருத்தம்.', textEn: 'Stars fall in rajju groups. Tradition treats the same rajju for both as a mismatch. It is one of the poruthams given particular weight.' },
  { ta: 'வேதைப் பொருத்தம்', en: 'Vedha porutham', textTa: 'சில நட்சத்திர ஜோடிகள் ஒன்றுக்கொன்று வேதை என்று கூறப்படுகின்றன. அத்தகைய ஜோடி தவிர்க்கப்படுகிறதா என்பதை இது பார்க்கிறது.', textEn: 'Some star pairs are called vedha, or mutually afflicting. This check sees whether the two stars form such a pair.' },
]

const STARS = ['அசுவினி', 'பரணி', 'கார்த்திகை', 'ரோகிணி', 'மிருகசீரிடம்', 'திருவாதிரை', 'புனர்பூசம்', 'பூசம்', 'ஆயில்யம்', 'மகம்', 'பூரம்', 'உத்திரம்', 'அஸ்தம்', 'சித்திரை', 'சுவாதி', 'விசாகம்', 'அனுஷம்', 'கேட்டை', 'மூலம்', 'பூராடம்', 'உத்திராடம்', 'திருவோணம்', 'அவிட்டம்', 'சதயம்', 'பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி']

const HOW: Record<Lang, { title: string; body: string[] }> = {
  ta: { title: 'பொருத்தம் எப்படிப் பார்க்கப்படுகிறது', body: [
    'திருமண பொருத்தம் பொதுவாக இருவரின் பிறந்த நட்சத்திரம், அந்த நட்சத்திரத்தின் ராசியை வைத்துப் பார்க்கப்படுகிறது. பிறந்த தேதி, நேரம், இடம் தெரிந்தால் ஜாதகக் கட்டமும் சேர்த்துப் பார்க்கப்படும்.',
    'பத்து பொருத்தங்களும் ஒரே எடையுடன் பார்க்கப்படுவதில்லை. ரஜ்ஜு, கணம் போன்றவை பல மரபுகளில் முக்கியமாகக் கருதப்படுகின்றன. ஒரு பொருத்தம் இல்லாததால் மட்டும் முடிவு சொல்லப்படுவதில்லை.',
    'இந்தப் பக்கம் விளக்கம் மட்டும். இங்கே இருவர் விவரத்தை உள்ளிட்டு தானியங்கி பொருத்தம் கணக்கிடப்படாது. முழுப் பொருத்தம் ஜோதிடர் இரு ஜாதகங்களையும் பார்த்துச் சொல்வது.',
  ] },
  en: { title: 'How matching is read', body: [
    'Marriage matching is usually read from each person’s birth star and the rasi of that star. When the date, time and place of birth are known, both horoscope charts are also considered.',
    'The ten poruthams are not all given the same weight. Rajju and gana are treated as important in many traditions. One missing porutham is not, by itself, a final answer.',
    'This page is an explanation only. It does not calculate a match from two people’s details. A full matching is read by the astrologer from both charts.',
  ] },
  hi: { title: 'मिलान कैसे देखा जाता है', body: [
    'विवाह मिलान आमतौर पर दोनों के जन्म नक्षत्र और उस नक्षत्र की राशि से देखा जाता है। जन्म तिथि, समय और स्थान पता हों तो दोनों कुंडलियाँ भी देखी जाती हैं।',
    'दसों पोरुथम का भार समान नहीं माना जाता। कई परंपराओं में रज्जु और गण महत्वपूर्ण हैं। एक पोरुथम न मिलने से ही अंतिम निर्णय नहीं होता।',
    'यह पृष्ठ केवल व्याख्या है। यहाँ दो लोगों का विवरण डालकर स्वचालित मिलान नहीं होता। पूरा मिलान ज्योतिषी दोनों कुंडलियाँ देखकर बताते हैं।',
  ] },
  te: { title: 'పొంతన ఎలా చూస్తారు', body: [
    'వివాహ పొంతన సాధారణంగా ఇద్దరి జన్మ నక్షత్రం, ఆ నక్షత్రపు రాశి ఆధారంగా చూస్తారు. పుట్టిన తేదీ, సమయం, స్థలం తెలిస్తే రెండు జాతకాలను కూడా పరిశీలిస్తారు.',
    'పది పొరుత్తాలకు ఒకే బరువు ఉండదు. చాలా సంప్రదాయాల్లో రజ్జు, గణం ముఖ్యం. ఒక పొరుత్తం లేకపోవడమే తుది నిర్ణయం కాదు.',
    'ఈ పేజీ వివరణ మాత్రమే. ఇద్దరి వివరాలు ఇచ్చి ఆటోమేటిక్ పొంతన ఇక్కడ లెక్కించబడదు. పూర్తి పొంతనను జ్యోతిష్కుడు రెండు జాతకాలు చూసి చెబుతారు.',
  ] },
  ml: { title: 'പൊരുത്തം എങ്ങനെ നോക്കുന്നു', body: [
    'വിവാഹ പൊരുത്തം സാധാരണയായി ഇരുവരുടെയും ജന്മനക്ഷത്രവും ആ നക്ഷത്രത്തിന്റെ രാശിയും വെച്ചാണ് നോക്കുന്നത്. ജനന തീയതി, സമയം, സ്ഥലം അറിയാമെങ്കിൽ രണ്ട് ജാതകങ്ങളും കൂടി നോക്കും.',
    'പത്ത് പൊരുത്തങ്ങൾക്കും ഒരേ ഭാരമല്ല. പല പാരമ്പര്യങ്ങളിലും രജ്ജുവും ഗണവും പ്രധാനമാണ്. ഒരു പൊരുത്തം ഇല്ലെന്നത് മാത്രം അന്തിമ തീരുമാനമല്ല.',
    'ഈ പേജ് വിശദീകരണം മാത്രമാണ്. രണ്ടുപേരുടെ വിവരം നൽകി ഇവിടെ സ്വയം പൊരുത്തം കണക്കാക്കില്ല. പൂർണ പൊരുത്തം ജ്യോതിഷി രണ്ട് ജാതകവും നോക്കി പറയുന്നതാണ്.',
  ] },
  kn: { title: 'ಹೊಂದಾಣಿಕೆಯನ್ನು ಹೇಗೆ ನೋಡುತ್ತಾರೆ', body: [
    'ವಿವಾಹ ಹೊಂದಾಣಿಕೆಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಇಬ್ಬರ ಜನ್ಮ ನಕ್ಷತ್ರ ಮತ್ತು ಆ ನಕ್ಷತ್ರದ ರಾಶಿಯಿಂದ ನೋಡಲಾಗುತ್ತದೆ. ಜನ್ಮ ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ ತಿಳಿದಿದ್ದರೆ ಎರಡೂ ಜಾತಕಗಳನ್ನೂ ನೋಡಲಾಗುತ್ತದೆ.',
    'ಹತ್ತು ಪೊರುತ್ತಗಳಿಗೆ ಒಂದೇ ತೂಕವಿಲ್ಲ. ಹಲವು ಸಂಪ್ರದಾಯಗಳಲ್ಲಿ ರಜ್ಜು ಮತ್ತು ಗಣ ಮುಖ್ಯ. ಒಂದು ಪೊರುತ್ತ ಇಲ್ಲದಿದ್ದಷ್ಟೇ ಅಂತಿಮ ನಿರ್ಧಾರವಲ್ಲ.',
    'ಈ ಪುಟ ವಿವರಣೆ ಮಾತ್ರ. ಇಬ್ಬರ ವಿವರ ನೀಡಿ ಇಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತ ಹೊಂದಾಣಿಕೆ ಲೆಕ್ಕವಾಗುವುದಿಲ್ಲ. ಪೂರ್ಣ ಹೊಂದಾಣಿಕೆಯನ್ನು ಜ್ಯೋತಿಷಿ ಎರಡೂ ಜಾತಕ ನೋಡಿ ಹೇಳುತ್ತಾರೆ.',
  ] },
  mr: { title: 'जुळवणी कशी पाहिली जाते', body: [
    'विवाह जुळवणी साधारणपणे दोघांच्या जन्म नक्षत्र आणि त्या नक्षत्राच्या राशीवरून पाहिली जाते. जन्म तारीख, वेळ आणि ठिकाण माहीत असल्यास दोन्ही कुंडल्याही पाहिल्या जातात.',
    'दहा पोरुथमना समान वजन दिले जात नाही. अनेक परंपरांत रज्जू आणि गण महत्त्वाचे मानले जातात. एक पोरुथम नसणे हेच अंतिम उत्तर नाही.',
    'हे पान फक्त स्पष्टीकरण आहे. दोघांची माहिती टाकून येथे आपोआप जुळवणी होत नाही. पूर्ण जुळवणी ज्योतिषी दोन्ही कुंडल्या पाहून सांगतात.',
  ] },
  bn: { title: 'মিল কীভাবে দেখা হয়', body: [
    'বিবাহ মিল সাধারণত দুজনের জন্ম নক্ষত্র ও সেই নক্ষত্রের রাশি দেখে করা হয়। জন্মতারিখ, সময় ও স্থান জানা থাকলে দুটি কুষ্ঠিও দেখা হয়।',
    'দশটি পোরুথামের গুরুত্ব সমান নয়। বহু ঐতিহ্যে রজ্জু ও গণ গুরুত্বপূর্ণ। একটি পোরুথাম না মিললেই শেষ সিদ্ধান্ত হয় না।',
    'এই পাতা শুধু ব্যাখ্যা। দুজনের তথ্য দিয়ে এখানে স্বয়ংক্রিয় মিল গণনা হয় না। পূর্ণ মিল জ্যোতিষী দুটি কুষ্ঠি দেখে বলেন।',
  ] },
  gu: { title: 'મેળ કેવી રીતે જોવાય છે', body: [
    'લગ્ન મેળ સામાન્ય રીતે બંનેના જન્મ નક્ષત્ર અને તે નક્ષત્રની રાશિ પરથી જોવાય છે. જન્મ તારીખ, સમય અને સ્થળ ખબર હોય તો બંને કુંડળી પણ જોવાય છે.',
    'દસ પોરુથમને સરખું વજન અપાતું નથી. ઘણી પરંપરામાં રજ્જુ અને ગણ મહત્વના છે. એક પોરુથમ ન હોવું એ જ અંતિમ નિર્ણય નથી.',
    'આ પાનું માત્ર સમજૂતી છે. બંનેની વિગત નાખીને અહીં આપમેળે મેળ ગણાતો નથી. પૂરો મેળ જ્યોતિષી બંને કુંડળી જોઈને કહે છે.',
  ] },
}

export default function PoruthamPage() {
  const { lang, lp } = useI18n()
  const L = lang as Lang
  const c = PORUTHAM_SEO[L] ?? PORUTHAM_SEO.ta
  const how = HOW[L] ?? HOW.ta
  const service = PRICE_LIST.find((s) => s.slug === 'marriage-matching')
  const wa = service ? whatsappLink(bookingMessage(service)) : whatsappLink()
  const tamil = lang === 'ta'
  return (
    <>
      <Seo path={lp('/thirumana-porutham')} />
      <PageHead kicker={tamil ? 'திருமண பொருத்தம்' : 'Marriage matching'} title={c.h1} lead={c.lead} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="section-head"><h2>{tamil ? '10 பொருத்தங்கள்' : 'The 10 poruthams'}</h2></div>
          <div className="card-grid">
            {PORUTHAMS.map((p, i) => (
              <article className="card" key={p.en}>
                <div className="body">
                  <h3>{i + 1}. {tamil ? p.ta : p.en}</h3>
                  <p>{tamil ? p.textTa : p.textEn}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="block alt">
        <div className="wrap">
          <div className="section-head"><h2>{how.title}</h2></div>
          {how.body.map((p) => <p className="lead" key={p}>{p}</p>)}
          <div className="section-head" style={{ marginTop: 28 }}><h2>{tamil ? '27 நட்சத்திரங்கள்' : 'The 27 birth stars'}</h2></div>
          <p className="lead">{tamil ? 'பொருத்தம் இந்த நட்சத்திரங்களை வைத்துப் பார்க்கப்படுகிறது. ஜோடி வாரியான மதிப்பெண் அட்டவணை இங்கே தரப்படவில்லை; முழுப் பொருத்தம் இருவர் விவரத்தை வைத்து ஜோதிடர் பார்ப்பது.' : 'Matching is read from these birth stars. A pair-by-pair score table is not published here; a full matching is read by the astrologer from both people’s details.'}</p>
          <ol className="porutham-stars">
            {STARS.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}
          </ol>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2>{tamil ? 'திருமண பொருத்தம் கேட்க' : 'Ask for marriage matching'}</h2>
              <p>{tamil ? 'இருவரின் பிறந்த தேதி, நேரம், இடம் அல்லது நட்சத்திரத்தை வாட்ஸ்அப்பில் அனுப்புங்கள். திருமண பொருத்தம் PDF அறிக்கையாக வழங்கப்படுகிறது.' : 'Send both people’s date, time and place of birth, or their birth stars, on WhatsApp. Marriage matching is delivered as a PDF.'}{service ? ' ₹' + service.priceInr + '.' : ''}</p>
            </div>
            <div>
              <a className="btn btn-primary" href={wa} target="_blank" rel="noopener noreferrer">{tamil ? 'வாட்ஸ்அப்பில் கேளுங்கள்' : 'Ask on WhatsApp'}</a>{' '}
              <LLink className="btn btn-ghost" to="/consultation">{tamil ? 'ஆலோசனைப் பக்கம்' : 'Consultation page'}</LLink>
            </div>
          </div>
          <div className="section-head" style={{ marginTop: 28 }}><h2>FAQ</h2></div>
          <div className="faq-list">
            <details className="faq-item">
              <summary>{tamil ? 'திருமண பொருத்தத்திற்கு என்ன விவரம் தேவை?' : 'What details are needed for marriage matching?'}</summary>
              <p>{tamil ? 'இருவரின் பிறந்த நட்சத்திரம் போதும் என்று சிலர் பார்க்கிறார்கள். பிறந்த தேதி, நேரம், இடம் இருந்தால் இரு ஜாதகங்களையும் சேர்த்துப் பார்க்கலாம்.' : 'Some readings use the two birth stars. If the date, time and place of birth are available, both charts can be read as well.'}</p>
            </details>
            <details className="faq-item">
              <summary>{tamil ? 'இந்தப் பக்கத்தில் பொருத்தம் கணக்கிட முடியுமா?' : 'Can this page calculate a match?'}</summary>
              <p>{tamil ? 'இல்லை. இது 10 பொருத்தங்களின் விளக்கப் பக்கம். தானியங்கி கணிப்பான் இல்லை.' : 'No. This is a guide to the 10 poruthams. There is no automatic calculator on this page.'}</p>
            </details>
            <details className="faq-item">
              <summary>{tamil ? 'பொருத்தம் பார்க்க எப்படிக் கேட்பது?' : 'How do I ask for a matching?'}</summary>
              <p>{tamil ? 'வாட்ஸ்அப்பில் இருவரின் பிறந்த விவரங்களை அனுப்பி திருமண பொருத்தம் கேட்கலாம். கட்டணம் சேவைகள் பக்கத்தில் உள்ள திருமண பொருத்தக் கட்டணம்.' : 'Send both people’s birth details on WhatsApp and ask for marriage matching. The fee is the marriage-matching fee listed on the services page.'}</p>
            </details>
          </div>
          <p className="more-link">
            <LLink className="btn btn-ghost" to="/jathagam">{tamil ? 'ஜாதக அறிக்கை' : 'Jathagam report'}</LLink>{' '}
            <LLink className="btn btn-ghost" to="/pricing">{tamil ? 'சேவைகள் & கட்டணம்' : 'Services & pricing'}</LLink>
          </p>
        </div>
      </section>
      <RelatedLinks />
    </>
  )
}

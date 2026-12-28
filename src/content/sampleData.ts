import type { BlogPost, BlogTranslation, ConsultationService, Panchangam, RasiCategories, RasiPalan, Video } from './types.ts'
import { resolveBlogPost } from './blogI18n.ts'
import { PRICE_LIST } from '../config/services.ts'
import { bookingMessage } from '../config/booking.ts'
import { RASIS, PERIODS, SAMPLE_LABEL } from './rasi.ts'
import { PREFIXED_LANGS, type Lang } from '../i18n/languages.ts'
import { MESSAGES } from '../i18n/messages.ts'
import { rasiName } from '../i18n/rasiNames.ts'
import { addDays, startOfMonth, startOfWeek, todayIST } from '../lib/dates.ts'
import { weekRasiPalan } from './rasiPalanWeek.ts'

/**
 * Built-in sample content, used until Supabase is connected.
 * Panchangam and out-of-week palan rows stay labelled sample placeholders.
 * Daily and weekly palan for 28 Dec 2026 – 3 Jan 2027 use the Mokshitha Jothidam week dataset
 * so the category-wise UI can render without a live database.
 * Service names and prices are the owner's real price list (6 Dec 2026).
 */

const SAMPLE_PALAN_TEXT: Record<Exclude<Lang, 'ta'>, (sign: string, heading: string) => string> = {
  en: (sign, heading) => `Sample content — ${heading} for ${sign} will appear here. This is placeholder copy for layout preview only, not a real forecast.`,
  hi: (sign, heading) => `नमूना सामग्री — यहाँ ${sign} का ${heading} दिखाई देगा। यह वास्तविक भविष्यवाणी नहीं है, केवल लेआउट देखने के लिए है।`,
  te: (sign, heading) => `నమూనా సమాచారం — ఇక్కడ ${sign} రాశి ${heading} కనిపిస్తుంది. ఇది నిజమైన జ్యోతిష్య ఫలితం కాదు, లేఅవుట్ పరిశీలన కోసం మాత్రమే.`,
  ml: (sign, heading) => `സാമ്പിൾ ഉള്ളടക്കം — ഇവിടെ ${sign} രാശിയുടെ ${heading} കാണാം. ഇത് യഥാർത്ഥ പ്രവചനമല്ല; ലേഔട്ട് പരിശോധിക്കാൻ മാത്രമാണ്.`,
  kn: (sign, heading) => `ಮಾದರಿ ವಿಷಯ — ಇಲ್ಲಿ ${sign} ರಾಶಿಯ ${heading} ಕಾಣಿಸುತ್ತದೆ. ಇದು ನಿಜವಾದ ಭವಿಷ್ಯವಾಣಿಯಲ್ಲ; ವಿನ್ಯಾಸವನ್ನು ನೋಡಲು ಮಾತ್ರ.`,
  mr: (sign, heading) => `नमुना मजकूर — येथे ${sign} राशीचे ${heading} दिसेल. हे प्रत्यक्ष भविष्यकथन नाही; फक्त मांडणी पाहण्यासाठी आहे.`,
  bn: (sign, heading) => `নমুনা বিষয়বস্তু — এখানে ${sign} রাশির ${heading} দেখা যাবে। এটি প্রকৃত পূর্বাভাস নয়, কেবল লেআউট দেখার জন্য।`,
  gu: (sign, heading) => `નમૂના સામગ્રી — અહીં ${sign} રાશિનું ${heading} દેખાશે. આ વાસ્તવિક આગાહી નથી, ફક્ત લેઆઉટ જોવા માટે છે.`,
}

const SAMPLE_CATEGORIES_TA: RasiCategories = {
  health: { text: 'மாதிரி உள்ளடக்கம் — ஆரோக்கியப் பலன் இங்கே வரும்.', rating: 3 },
  money: { text: 'மாதிரி உள்ளடக்கம் — பணம் / நிதிப் பலன் இங்கே வரும்.', rating: 3 },
  relationship: { text: 'மாதிரி உள்ளடக்கம் — உறவு / குடும்பப் பலன் இங்கே வரும்.', rating: 3 },
  career: { text: 'மாதிரி உள்ளடக்கம் — தொழில் / வேலைப் பலன் இங்கே வரும்.', rating: 3 },
  education: { text: 'மாதிரி உள்ளடக்கம் — கல்விப் பலன் இங்கே வரும்.' },
  remedy: { text: 'மாதிரி உள்ளடக்கம் — ஆன்மீகப் பரிகாரம் இங்கே வரும்.' },
}

const SAMPLE_CATEGORY_I18N: Record<Exclude<Lang, 'ta'>, RasiCategories> = {
  en: {
    health: { text: 'Sample content — the health forecast will appear here.', rating: 3 },
    money: { text: 'Sample content — the money forecast will appear here.', rating: 3 },
    relationship: { text: 'Sample content — the relationship forecast will appear here.', rating: 3 },
    career: { text: 'Sample content — the career forecast will appear here.', rating: 3 },
    education: { text: 'Sample content — the education forecast will appear here.' },
    remedy: { text: 'Sample content — the spiritual remedy will appear here.' },
  },
  hi: {
    health: { text: 'नमूना सामग्री — स्वास्थ्य फल यहाँ दिखेगा।', rating: 3 },
    money: { text: 'नमूना सामग्री — धन फल यहाँ दिखेगा।', rating: 3 },
    relationship: { text: 'नमूना सामग्री — संबंध फल यहाँ दिखेगा।', rating: 3 },
    career: { text: 'नमूना सामग्री — करियर फल यहाँ दिखेगा।', rating: 3 },
    education: { text: 'नमूना सामग्री — शिक्षा फल यहाँ दिखेगा।' },
    remedy: { text: 'नमूना सामग्री — आध्यात्मिक उपाय यहाँ दिखेगा।' },
  },
  te: {
    health: { text: 'నమూనా సమాచారం — ఆరోగ్య ఫలం ఇక్కడ కనిపిస్తుంది.', rating: 3 },
    money: { text: 'నమూనా సమాచారం — ధన ఫలం ఇక్కడ కనిపిస్తుంది.', rating: 3 },
    relationship: { text: 'నమూనా సమాచారం — సంబంధాల ఫలం ఇక్కడ కనిపిస్తుంది.', rating: 3 },
    career: { text: 'నమూనా సమాచారం — వృత్తి ఫలం ఇక్కడ కనిపిస్తుంది.', rating: 3 },
    education: { text: 'నమూనా సమాచారం — విద్యా ఫలం ఇక్కడ కనిపిస్తుంది.' },
    remedy: { text: 'నమూనా సమాచారం — ఆధ్యాత్మిక పరిహారం ఇక్కడ కనిపిస్తుంది.' },
  },
  ml: {
    health: { text: 'സാമ്പിൾ ഉള്ളടക്കം — ആരോഗ്യ ഫലം ഇവിടെ കാണാം.', rating: 3 },
    money: { text: 'സാമ്പിൾ ഉള്ളടക്കം — ധന ഫലം ഇവിടെ കാണാം.', rating: 3 },
    relationship: { text: 'സാമ്പിൾ ഉള്ളടക്കം — ബന്ധ ഫലം ഇവിടെ കാണാം.', rating: 3 },
    career: { text: 'സാമ്പിൾ ഉള്ളടക്കം — തൊഴിൽ ഫലം ഇവിടെ കാണാം.', rating: 3 },
    education: { text: 'സാമ്പിൾ ഉള്ളടക്കം — വിദ്യാഭ്യാസ ഫലം ഇവിടെ കാണാം.' },
    remedy: { text: 'സാമ്പിൾ ഉള്ളടക്കം — ആത്മീയ പരിഹാരം ഇവിടെ കാണാം.' },
  },
  kn: {
    health: { text: 'ಮಾದರಿ ವಿಷಯ — ಆರೋಗ್ಯ ಫಲ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.', rating: 3 },
    money: { text: 'ಮಾದರಿ ವಿಷಯ — ಹಣಕಾಸು ಫಲ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.', rating: 3 },
    relationship: { text: 'ಮಾದರಿ ವಿಷಯ — ಸಂಬಂಧ ಫಲ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.', rating: 3 },
    career: { text: 'ಮಾದರಿ ವಿಷಯ — ವೃತ್ತಿ ಫಲ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.', rating: 3 },
    education: { text: 'ಮಾದರಿ ವಿಷಯ — ಶಿಕ್ಷಣ ಫಲ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.' },
    remedy: { text: 'ಮಾದರಿ ವಿಷಯ — ಆಧ್ಯಾತ್ಮಿಕ ಪರಿಹಾರ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.' },
  },
  mr: {
    health: { text: 'नमुना मजकूर — आरोग्य भविष्य येथे दिसेल.', rating: 3 },
    money: { text: 'नमुना मजकूर — आर्थिक भविष्य येथे दिसेल.', rating: 3 },
    relationship: { text: 'नमुना मजकूर — नातेसंबंध भविष्य येथे दिसेल.', rating: 3 },
    career: { text: 'नमुना मजकूर — करिअर भविष्य येथे दिसेल.', rating: 3 },
    education: { text: 'नमुना मजकूर — शिक्षण भविष्य येथे दिसेल.' },
    remedy: { text: 'नमुना मजकूर — आध्यात्मिक उपाय येथे दिसेल.' },
  },
  bn: {
    health: { text: 'নমুনা বিষয়বস্তু — স্বাস্থ্য ফল এখানে দেখা যাবে।', rating: 3 },
    money: { text: 'নমুনা বিষয়বস্তু — অর্থ ফল এখানে দেখা যাবে।', rating: 3 },
    relationship: { text: 'নমুনা বিষয়বস্তু — সম্পর্কের ফল এখানে দেখা যাবে।', rating: 3 },
    career: { text: 'নমুনা বিষয়বস্তু — কর্মফল এখানে দেখা যাবে।', rating: 3 },
    education: { text: 'নমুনা বিষয়বস্তু — শিক্ষার ফল এখানে দেখা যাবে।' },
    remedy: { text: 'নমুনা বিষয়বস্তু — আধ্যাত্মিক প্রতিকার এখানে দেখা যাবে।' },
  },
  gu: {
    health: { text: 'નમૂના સામગ્રી — આરોગ્ય ફળ અહીં દેખાશે.', rating: 3 },
    money: { text: 'નમૂના સામગ્રી — નાણાકીય ફળ અહીં દેખાશે.', rating: 3 },
    relationship: { text: 'નમૂના સામગ્રી — સંબંધ ફળ અહીં દેખાશે.', rating: 3 },
    career: { text: 'નમૂના સામગ્રી — કારકિર્દી ફળ અહીં દેખાશે.', rating: 3 },
    education: { text: 'નમૂના સામગ્રી — શિક્ષણ ફળ અહીં દેખાશે.' },
    remedy: { text: 'નમૂના સામગ્રી — આધ્યાત્મિક ઉપાય અહીં દેખાશે.' },
  },
}

function sampleCategoryTranslations(): RasiPalan['categoryTranslations'] {
  const out: NonNullable<RasiPalan['categoryTranslations']> = {}
  for (const l of PREFIXED_LANGS) {
    const c = SAMPLE_CATEGORY_I18N[l as Exclude<Lang, 'ta'>]
    out[l] = {
      health: c.health.text, money: c.money.text, relationship: c.relationship.text,
      career: c.career.text, education: c.education.text, remedy: c.remedy.text,
    }
  }
  return out
}

export function sampleRasiPalan(today = todayIST()): RasiPalan[] {
  const starts = { daily: today, weekly: startOfWeek(today), monthly: startOfMonth(today) }
  const week = weekRasiPalan()
  const weekKeys = new Set(week.map((p) => `${p.rasi}|${p.period}|${p.periodStart}`))
  const out: RasiPalan[] = [...week]
  for (const r of RASIS) {
    for (const p of PERIODS) {
      const key = `${r.slug}|${p.key}|${starts[p.key]}`
      if (weekKeys.has(key)) continue
      const translations: Partial<Record<Lang, string>> = {}
      for (const l of PREFIXED_LANGS) {
        const m = MESSAGES[l]
        const heading = p.key === 'daily' ? m.periodDailyHeading : p.key === 'weekly' ? m.periodWeeklyHeading : m.periodMonthlyHeading
        translations[l] = SAMPLE_PALAN_TEXT[l as Exclude<Lang, 'ta'>](rasiName(l, r.slug), heading)
      }
      out.push({
        rasi: r.slug,
        period: p.key,
        periodStart: starts[p.key],
        body: `மாதிரி உள்ளடக்கம் — இங்கே ${r.ta} ராசிக்கான ${p.heading} வரும். இது உண்மையான கணிப்பு அல்ல; வடிவமைப்பைப் பார்க்க மட்டுமே.`,
        translations,
        categories: SAMPLE_CATEGORIES_TA,
        categoryTranslations: sampleCategoryTranslations(),
        luckyNumber: 'மாதிரி எண்',
        luckyColour: 'மாதிரி நிறம்',
        luckyDirection: 'மாதிரி திசை',
        isSample: true,
      })
    }
  }
  return out
}

export function samplePanchangam(today = todayIST()): Panchangam[] {
  return [0, -1, -2].map((d) => ({
    id: `sample-pan-${d}`,
    date: addDays(today, d),
    tithi: 'மாதிரி திதி',
    nakshatram: 'மாதிரி நட்சத்திரம்',
    yogam: 'மாதிரி யோகம்',
    rahuKalam: 'மாதிரி நேரம்',
    yamagandam: 'மாதிரி நேரம்',
    nallaNeram: 'மாதிரி நேரம்',
    published: true,
    notes: `${SAMPLE_LABEL} — உண்மையான பஞ்சாங்கம் இங்கே வரும்.`,
    isSample: true,
  }))
}

const sampleBody = (n: string) => `
<p>${SAMPLE_LABEL} — இங்கே கட்டுரையின் முதல் பத்தி வரும். இதில் எந்த ஜோதிடக் கணிப்பும் இல்லை; வடிவமைப்பைப் பார்க்க மட்டுமே இந்த உரை உள்ளது.</p>
<p>மாதிரி உரை — இங்கே ${n} பத்தி வரும். தமிழ் உடல் எழுத்து இங்கே சுமார் 1.8 வரி இடைவெளியில், படிக்க எளிதாக அமையும். உண்மையான கட்டுரை பதிவதற்கு முன் இந்த இடம் மாதிரியாகவே இருக்கும்.</p>
<h2>மாதிரி துணைத் தலைப்பு</h2>
<p>மாதிரி உரை — கோயில், பூஜை, நவக்கிரகம் மற்றும் பரிகாரம் குறித்த உண்மையான உள்ளடக்கம் பின்னர் சேர்க்கப்படும்.</p>
<ul><li>மாதிரி பட்டியல் உருப்படி ஒன்று</li><li>மாதிரி பட்டியல் உருப்படி இரண்டு</li></ul>`

const taVersion = (title: string, excerpt: string, bodyHtml: string, coverAlt: string, seoDescription?: string): BlogTranslation => ({
  lang: 'ta', title, excerpt, bodyHtml, coverAlt, seoDescription, published: true,
})

const SAMPLE_BLOG_COPY: Record<Exclude<Lang, 'ta'>, { title: (n: string) => string; excerpt: string; body: (n: string) => string; cover: string }> = {
  en: {
    title: (n) => `Sample article — ${n}`,
    excerpt: 'Sample English text for the article layout. This is not a real prediction.',
    body: (n) => `<p>${SAMPLE_LABEL} — This English sample shows how a manually written article looks. It is placeholder copy for layout only.</p>
<p>Sample paragraph ${n}. Real articles appear here after they are written.</p>
<h2>Sample subheading</h2>
<p>Temple, puja, navagraha and remedy articles will appear here after they are written.</p>
<ul><li>Sample list item one</li><li>Sample list item two</li></ul>`,
    cover: 'Sample article image',
  },
  hi: {
    title: (n) => `नमूना लेख — ${n}`,
    excerpt: 'लेख लेआउट के लिए नमूना हिन्दी पाठ। यह वास्तविक भविष्यवाणी नहीं है।',
    body: (n) => `<p>नमूना सामग्री — यह हिन्दी नमूना दिखाता है कि हाथ से लिखा लेख कैसा दिखता है। यह केवल लेआउट के लिए है।</p>
<p>नमूना अनुच्छेद ${n}। वास्तविक लेख लिखे जाने के बाद यहाँ आएँगे।</p>
<h2>नमूना उपशीर्षक</h2>
<p>मंदिर, पूजा, नवग्रह और उपाय लेख लिखे जाने के बाद यहाँ दिखेंगे।</p>
<ul><li>नमूना सूची आइटम एक</li><li>नमूना सूची आइटम दो</li></ul>`,
    cover: 'नमूना लेख चित्र',
  },
  te: {
    title: (n) => `నమూనా వ్యాసం — ${n}`,
    excerpt: 'వ్యాస లేఅవుట్ కోసం నమూనా తెలుగు పాఠం. ఇది నిజమైన జ్యోతిష్య ఫలితం కాదు.',
    body: (n) => `<p>నమూనా సమాచారం — ఈ తెలుగు నమూనా చేతితో రాసిన వ్యాసం ఎలా కనిపిస్తుందో చూపుతుంది. ఇది లేఅవుట్ కోసం మాత్రమే.</p>
<p>నమూనా పేరా ${n}. నిజమైన వ్యాసాలు రాసిన తర్వాత ఇక్కడ కనిపిస్తాయి.</p>
<h2>నమూనా ఉపశీర్షిక</h2>
<p>ఆలయం, పూజ, నవగ్రహం మరియు పరిహార వ్యాసాలు రాసిన తర్వాత ఇక్కడ కనిపిస్తాయి.</p>
<ul><li>నమూనా జాబితా అంశం ఒకటి</li><li>నమూనా జాబితా అంశం రెండు</li></ul>`,
    cover: 'నమూనా వ్యాస చిత్రం',
  },
  ml: {
    title: (n) => `സാമ്പിൾ ലേഖനം — ${n}`,
    excerpt: 'ലേഖന ലേഔട്ടിനുള്ള സാമ്പിൾ മലയാള പാഠം. ഇത് യഥാർത്ഥ പ്രവചനമല്ല.',
    body: (n) => `<p>സാമ്പിൾ ഉള്ളടക്കം — ഈ മലയാള സാമ്പിൾ കൈയെഴുത്ത് ലേഖനം എങ്ങനെ കാണപ്പെടുമെന്ന് കാണിക്കുന്നു. ഇത് ലേഔട്ടിന് മാത്രമാണ്.</p>
<p>സാമ്പിൾ ഖണ്ഡിക ${n}. യഥാർത്ഥ ലേഖനങ്ങൾ എഴുതിയ ശേഷം ഇവിടെ കാണാം.</p>
<h2>സാമ്പിൾ ഉപശീർഷകം</h2>
<p>ക്ഷേത്രം, പൂജ, നവഗ്രഹം, പരിഹാര ലേഖനങ്ങൾ എഴുതിയ ശേഷം ഇവിടെ കാണാം.</p>
<ul><li>സാമ്പിൾ ലിസ്റ്റ് ഇനം ഒന്ന്</li><li>സാമ്പിൾ ലിസ്റ്റ് ഇനം രണ്ട്</li></ul>`,
    cover: 'സാമ്പിൾ ലേഖന ചിത്രം',
  },
  kn: {
    title: (n) => `ಮಾದರಿ ಲೇಖನ — ${n}`,
    excerpt: 'ಲೇಖನ ವಿನ್ಯಾಸಕ್ಕಾಗಿ ಮಾದರಿ ಕನ್ನಡ ಪಠ್ಯ. ಇದು ನಿಜವಾದ ಭವಿಷ್ಯವಾಣಿಯಲ್ಲ.',
    body: (n) => `<p>ಮಾದರಿ ವಿಷಯ — ಈ ಕನ್ನಡ ಮಾದರಿ ಕೈಬರಹದ ಲೇಖನ ಹೇಗೆ ಕಾಣುತ್ತದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ. ಇದು ವಿನ್ಯಾಸಕ್ಕೆ ಮಾತ್ರ.</p>
<p>ಮಾದರಿ ಪ್ಯಾರಾ ${n}. ನಿಜವಾದ ಲೇಖನಗಳು ಬರೆದ ನಂತರ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.</p>
<h2>ಮಾದರಿ ಉಪಶೀರ್ಷಿಕೆ</h2>
<p>ದೇವಾಲಯ, ಪೂಜೆ, ನವಗ್ರಹ ಮತ್ತು ಪರಿಹಾರ ಲೇಖನಗಳು ಬರೆದ ನಂತರ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.</p>
<ul><li>ಮಾದರಿ ಪಟ್ಟಿ ಅಂಶ ಒಂದು</li><li>ಮಾದರಿ ಪಟ್ಟಿ ಅಂಶ ಎರಡು</li></ul>`,
    cover: 'ಮಾದರಿ ಲೇಖನ ಚಿತ್ರ',
  },
  mr: {
    title: (n) => `नमुना लेख — ${n}`,
    excerpt: 'लेख मांडणीसाठी नमुना मराठी मजकूर. हे प्रत्यक्ष भविष्यकथन नाही.',
    body: (n) => `<p>नमुना मजकूर — हा मराठी नमुना हाताने लिहिलेला लेख कसा दिसतो ते दाखवतो. हा फक्त मांडणीसाठी आहे.</p>
<p>नमुना परिच्छेद ${n}. खरे लेख लिहिल्यानंतर येथे दिसतील.</p>
<h2>नमुना उपशीर्षक</h2>
<p>मंदिर, पूजा, नवग्रह आणि उपाय लेख लिहिल्यानंतर येथे दिसतील.</p>
<ul><li>नमुना यादी घटक एक</li><li>नमुना यादी घटक दोन</li></ul>`,
    cover: 'नमुना लेख चित्र',
  },
  bn: {
    title: (n) => `নমুনা প্রবন্ধ — ${n}`,
    excerpt: 'প্রবন্ধের লেআউটের জন্য নমুনা বাংলা পাঠ। এটি প্রকৃত পূর্বাভাস নয়।',
    body: (n) => `<p>নমুনা বিষয়বস্তু — এই বাংলা নমুনা হাতে লেখা প্রবন্ধ কেমন দেখায় তা দেখায়। এটি শুধু লেআউটের জন্য।</p>
<p>নমুনা অনুচ্ছেদ ${n}। প্রকৃত প্রবন্ধ লেখার পর এখানে দেখা যাবে।</p>
<h2>নমুনা উপশিরোনাম</h2>
<p>মন্দির, পূজা, নবগ্রহ ও প্রতিকার প্রবন্ধ লেখার পর এখানে দেখা যাবে।</p>
<ul><li>নমুনা তালিকা আইটেম এক</li><li>নমুনা তালিকা আইটেম দুই</li></ul>`,
    cover: 'নমুনা প্রবন্ধ ছবি',
  },
  gu: {
    title: (n) => `નમૂના લેખ — ${n}`,
    excerpt: 'લેખ લેઆઉટ માટે નમૂના ગુજરાતી લખાણ. આ વાસ્તવિક આગાહી નથી.',
    body: (n) => `<p>નમૂના સામગ્રી — આ ગુજરાતી નમૂનો હાથે લખેલો લેખ કેવો દેખાય છે તે બતાવે છે. આ ફક્ત લેઆઉટ માટે છે.</p>
<p>નમૂના ફકરો ${n}. સાચા લેખો લખ્યા પછી અહીં દેખાશે.</p>
<h2>નમૂના ઉપશીર્ષક</h2>
<p>મંદિર, પૂજા, નવગ્રહ અને ઉપાય લેખો લખ્યા પછી અહીં દેખાશે.</p>
<ul><li>નમૂના યાદી આઇટમ એક</li><li>નમૂના યાદી આઇટમ બે</li></ul>`,
    cover: 'નમૂના લેખ ચિત્ર',
  },
}

const sampleLangVersions = (labels: Record<Exclude<Lang, 'ta'>, string>): BlogTranslation[] =>
  (Object.keys(SAMPLE_BLOG_COPY) as Exclude<Lang, 'ta'>[]).map((lang) => {
    const c = SAMPLE_BLOG_COPY[lang]
    const title = c.title(labels[lang])
    return {
      lang,
      title,
      excerpt: c.excerpt,
      bodyHtml: c.body(labels[lang]),
      coverAlt: c.cover,
      seoTitle: `${title} · Aanmeega Sudar`,
      seoDescription: c.excerpt,
      published: true,
    }
  })

function samplePost(
  partial: Omit<BlogPost, 'translations' | 'contentLang' | 'fallback' | 'availableLangs' | 'title' | 'excerpt' | 'bodyHtml' | 'coverAlt'> & {
    ta: BlogTranslation
    extra?: BlogTranslation[]
  },
): BlogPost {
  const translations: BlogPost['translations'] = { ta: partial.ta }
  for (const t of partial.extra ?? []) translations[t.lang] = t
  const { ta, extra: _extra, ...rest } = partial
  void _extra
  return resolveBlogPost({
    ...rest,
    title: ta.title,
    excerpt: ta.excerpt,
    bodyHtml: ta.bodyHtml,
    coverAlt: ta.coverAlt,
    seoDescription: ta.seoDescription,
    translations,
    contentLang: 'ta',
    fallback: false,
    availableLangs: [],
  }, 'ta')
}

export function sampleBlogPosts(today = todayIST()): BlogPost[] {
  const base = { author: 'மோக்ஷிதா ஜோதிடம்', status: 'published' as const, isSample: true, readMinutes: 3 }
  return [
    samplePost({ ...base, id: 'sample-1', slug: 'sample-article-temple', coverUrl: '/images/blog-temple.webp', category: 'கட்டுரை', publishedAt: today, ta: taVersion('மாதிரிக் கட்டுரை — இங்கே தலைப்பு வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('இரண்டாம்'), 'தென்னிந்திய கோபுரம் — பொன் ஒளி, மாதிரி படம்', 'மாதிரிக் கட்டுரை — ஆன்மீகச் சுடர் (Sample article).'), extra: sampleLangVersions({ en: 'temple lamps', hi: 'मंदिर दीप', te: 'ఆలయ దీపాలు', ml: 'ക്ഷേത്ര ദീപങ്ങൾ', kn: 'ದೇವಾಲಯ ದೀಪಗಳು', mr: 'मंदिर दिवे', bn: 'মন্দির প্রদীপ', gu: 'મંદિર દીવા' }) }),
    samplePost({ ...base, id: 'sample-2', slug: 'sample-article-pooja', coverUrl: '/images/blog-pooja.webp', category: 'பஞ்சாங்கம்', publishedAt: addDays(today, -3), ta: taVersion('மாதிரிக் கட்டுரை — இரண்டாம் தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('இரண்டாம்'), 'பூஜை அலங்காரம் — விளக்குகளும் பூக்களும், மாதிரி படம்'), extra: sampleLangVersions({ en: 'pooja lamps', hi: 'पूजा दीप', te: 'పూజ దీపాలు', ml: 'പൂജാ ദീപങ്ങൾ', kn: 'ಪೂಜಾ ದೀಪಗಳು', mr: 'पूजा दिवे', bn: 'পূজার প্রদীপ', gu: 'પૂજા દીવા' }) }),
    samplePost({ ...base, id: 'sample-3', slug: 'sample-article-planets', coverUrl: '/images/blog-planets.webp', category: 'ஆலோசனை', publishedAt: addDays(today, -7), ta: taVersion('மாதிரிக் கட்டுரை — மூன்றாம் தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('மூன்றாம்'), 'நவக்கிரகத் தோற்றம் — பொன் கோள்கள், மாதிரி படம்'), extra: sampleLangVersions({ en: 'planets', hi: 'ग्रह', te: 'గ్రహాలు', ml: 'ഗ്രഹങ്ങൾ', kn: 'ಗ್ರಹಗಳು', mr: 'ग्रह', bn: 'গ্রহ', gu: 'ગ્રહો' }) }),
    samplePost({ ...base, id: 'sample-4', slug: 'sample-article-remedies', coverUrl: '/images/blog-remedies.webp', category: 'பரிகாரம்', publishedAt: addDays(today, -15), ta: taVersion('மாதிரிக் கட்டுரை — நான்காம் தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('நான்காம்'), 'பரிகாரப் பொருட்கள் — மாதிரி படம்'), extra: sampleLangVersions({ en: 'remedies', hi: 'उपाय', te: 'పరిహారాలు', ml: 'പരിഹാരങ്ങൾ', kn: 'ಪರಿಹಾರಗಳು', mr: 'उपाय', bn: 'প্রতিকার', gu: 'ઉપાયો' }) }),
    samplePost({ ...base, id: 'sample-5', slug: 'sample-article-kolam', coverUrl: '/images/blog-kolam.webp', category: 'பஞ்சாங்கம்', publishedAt: addDays(today, -20), ta: taVersion('மாதிரிக் கட்டுரை — கோலம் பற்றிய தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('ஐந்தாம்'), 'காலைக் கோலமும் விளக்கும் — மாதிரி படம், அசல் சித்திரம்'), extra: sampleLangVersions({ en: 'kolam', hi: 'रंगोली', te: 'ముగ్గు', ml: 'കോലം', kn: 'ರಂಗೋಲಿ', mr: 'रांगोळी', bn: 'আলপনা', gu: 'રંગોળી' }) }),
    samplePost({ ...base, id: 'sample-6', slug: 'sample-article-lamps', coverUrl: '/images/blog-river-lamps.webp', category: 'கட்டுரை', publishedAt: addDays(today, -25), ta: taVersion('மாதிரிக் கட்டுரை — தீபங்கள் பற்றிய தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('ஆறாம்'), 'ஆற்றில் மிதக்கும் விளக்குகள் — மாதிரி படம், அசல் சித்திரம்'), extra: sampleLangVersions({ en: 'river lamps', hi: 'नदी दीप', te: 'నది దీపాలు', ml: 'നദി ദീപങ്ങൾ', kn: 'ನದಿ ದೀಪಗಳು', mr: 'नदी दिवे', bn: 'নদীর প্রদীপ', gu: 'નદી દીવા' }) }),
  ]
}

export function sampleVideos(today = todayIST()): Video[] {
  return [
    { id: 'sample-v1', youtubeId: '', title: 'மாதிரி வீடியோ — இங்கே தலைப்பு வரும்', durationLabel: 'மாதிரி நேரம் 00:00', thumbnailUrl: '/images/video-festival-lamps-640.webp', publishedAt: today, sortOrder: 1, published: true, isSample: true },
    { id: 'sample-v2', youtubeId: '', title: 'மாதிரி வீடியோ — இரண்டாம் தலைப்பு', durationLabel: 'மாதிரி நேரம் 00:00', thumbnailUrl: '/images/blog-remedies-640.webp', publishedAt: addDays(today, -4), sortOrder: 2, published: true, isSample: true },
    { id: 'sample-v3', youtubeId: '', title: 'மாதிரி வீடியோ — மூன்றாம் தலைப்பு', durationLabel: 'மாதிரி நேரம் 00:00', thumbnailUrl: '/images/hero-deepam-640.webp', publishedAt: addDays(today, -9), sortOrder: 3, published: true, isSample: true },
  ]
}

/** Consultation cards in sample mode: generated from the owner's price list. */
export function sampleConsultations(): ConsultationService[] {
  return PRICE_LIST.map((p, i) => ({
    id: `svc-${p.slug}`,
    titleTa: p.titleTa,
    titleEn: p.titleEn,
    descTa: p.descTa,
    whatsappText: bookingMessage(p),
    priceInr: p.priceInr,
    imageUrl: p.imageUrl,
    featured: p.featured,
    sortOrder: i + 1,
    active: true,
  }))
}

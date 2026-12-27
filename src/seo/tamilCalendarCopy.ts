import type { Lang } from '../i18n/languages.ts'

export interface TamilCalendarCopy {
  title: string
  description: string
  h1: string
  kicker: string
  lead: string
  rangeBadge: string
  prevDay: string
  today: string
  nextDay: string
  monthCalendarBtn: string
  yearLabel: string
  monthLabel: string
  dateLabel: string
  auspiciousTitle: string
  cautionTitle: string
  nallaNeram: string
  gowriNallaNeram: string
  rahuKalam: string
  yamagandam: string
  kuligai: string
  sunrise: string
  sunset: string
  tithi: string
  nakshatram: string
  sraardhaTithi: string
  lagnam: string
  chandirashtamam: string
  naalAndSoolam: string
  subakariyam: string
  untilWord: string
  thenWord: string
  remainingNazhigai: string
  vinadi: string
  soolamLabel: string
  parigaramLabel: string
  sheetNote: string
  rasiStripTitle: string
  rasiStripLead: string
  rasiViewAll: string
  quickYearTitle: string
  monthlyHeading: string
  monthlyHint: string
  viradhamCardTitle: string
  festivalsCardTitle: string
  muhurthamCardTitle: string
  noEventsThisMonth: string
  noMuhurthamNote: string
  muhurthamRefNote: string
  monthsGuideTitle: string
  monthsGuideLead: string
  ctaTitle: string
  ctaLead: string
  ctaBtn: string
  legend: {
    amavasai: string
    pournami: string
    holiday: string
    muhurtham: string
    karinaal: string
  }
  months: readonly string[]
  weekdaysShort: readonly string[]
}

const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const
const TA_MONTHS = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்'] as const
const EN_WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const
const TA_WD = ['ஞா', 'தி', 'செ', 'பு', 'வி', 'வெ', 'ச'] as const

const EN_BASE: TamilCalendarCopy = {
  title: 'Tamil Calendar 2027 – Panchangam, Nalla Neram & Rasi Palan | Aanmeega Sudar',
  description: 'Interactive Tamil Daily & Monthly Calendar (2023–2027) with Thirukanidham Panchangam (Chennai IST): Tithi, Nakshatram, Nalla Neram, Gowri Nalla Neram, Rahu Kalam, Chandirashtamam, daily 12-Rasi keywords, Viradham & Subha Muhurtham.',
  h1: 'Tamil Daily Calendar 2023 – 2027',
  kicker: 'Aanmeega Sudar · Thirukanidham Panchangam (Chennai IST)',
  lead: 'Daily Tamil calendar sheet with Tithi, Nakshatram, Nalla Neram, Rahu Kalam, Chandirashtamam, 12-Rasi short predictions, Viradham & Subha Muhurtham.',
  rangeBadge: '2023 – 2027 · 5 Years',
  prevDay: '← Prev Day',
  today: 'Today',
  nextDay: 'Next Day →',
  monthCalendarBtn: 'Month Calendar',
  yearLabel: 'Year',
  monthLabel: 'Month',
  dateLabel: 'Date',
  auspiciousTitle: 'Auspicious Timings',
  cautionTitle: 'Caution Timings',
  nallaNeram: 'Nalla Neram',
  gowriNallaNeram: 'Gowri Nalla Neram',
  rahuKalam: 'Raahu Kaalam',
  yamagandam: 'Yemagandam',
  kuligai: 'Kuligai',
  sunrise: 'Sunrise',
  sunset: 'Sunset',
  tithi: 'Tithi',
  nakshatram: 'Nakshatram',
  sraardhaTithi: 'Sraardha Tithi',
  lagnam: 'Sunrise Lagnam',
  chandirashtamam: 'Chandirashtamam',
  naalAndSoolam: 'Naal & Soolam',
  subakariyam: 'Subakariyam Guidance',
  untilWord: 'up to',
  thenWord: 'then',
  remainingNazhigai: 'Nazhigai',
  vinadi: 'Vinadi',
  soolamLabel: 'Soolam',
  parigaramLabel: 'Parigaram',
  sheetNote: 'Computed via Thirukanidham (Lahiri Ayanamsa, Chennai IST). Vakya panchangam timings may vary slightly.',
  rasiStripTitle: 'Today’s Rasi Palan (12 Rasi Short Words)',
  rasiStripLead: 'Tap any Rasi for full daily, weekly & monthly predictions',
  rasiViewAll: 'Full Rasi Palan →',
  quickYearTitle: 'Quick Year Jump (2023 – 2027)',
  monthlyHeading: 'Monthly Viradham, Holidays & Subha Muhurtham',
  monthlyHint: 'Tap any date to open its daily calendar sheet',
  viradhamCardTitle: 'Viradham Days',
  festivalsCardTitle: 'Festivals & TN Holidays',
  muhurthamCardTitle: 'Subha Muhurtham Days',
  noEventsThisMonth: 'No major entries listed for this month.',
  noMuhurthamNote: 'No general wedding muhurtham days in this month (traditional Aadi / Purattasi / Margazhi observance).',
  muhurthamRefNote: 'Thirukanidham reference dates. Consult Mokshitha Jothidam for personalized horoscope muhurtham.',
  monthsGuideTitle: '12 Tamil Months Reference (Chithirai – Panguni)',
  monthsGuideLead: 'Traditional Tamil solar months based on the Sun’s transit through the 12 zodiac signs (Mesham to Meenam).',
  ctaTitle: 'Need a Personalized Subha Muhurtham or Jathagam?',
  ctaLead: 'Get tailored marriage, housewarming, or business muhurtham dates from Selvaganapathi (Mokshitha Jothidam).',
  ctaBtn: 'Book Consultation',
  legend: { amavasai: 'Amavasai', pournami: 'Pournami', holiday: 'Holiday / Festival', muhurtham: 'Muhurtham', karinaal: 'Kari Naal' },
  months: EN_MONTHS,
  weekdaysShort: EN_WD,
}

export const TAMIL_CALENDAR_COPY: Record<Lang, TamilCalendarCopy> = {
  ta: {
    title: 'தமிழ் தினசரி காலண்டர் 2023 – 2027 · இன்றைய பஞ்சாங்கம், நல்ல நேரம் & ராசி பலன் | ஆன்மீகச் சுடர்',
    description: 'தமிழ் தினசரி மற்றும் மாத காலண்டர் (2023–2027): திதி, நட்சத்திரம், நல்ல நேரம், கௌரி நல்ல நேரம், இராகு காலம், எமகண்டம், சந்திராஷ்டமம், 12 ராசி பலன், விரத நாட்கள் & சுப முகூர்த்தம் – சென்னை நேரம்.',
    h1: 'தமிழ் தினசரி காலண்டர் 2023 – 2027',
    kicker: 'ஆன்மீகச் சுடர் · திருக்கணித பஞ்சாங்கம் (சென்னை IST)',
    lead: 'திதி, நட்சத்திரம், நல்ல நேரம், இராகு காலம், சந்திராஷ்டமம், இன்றைய 12 ராசி பலன், விரத நாட்கள் & சுப முகூர்த்தம் — ஒரே பார்வையில்.',
    rangeBadge: '2023 – 2027 · 5 ஆண்டுகள்',
    prevDay: '← முந்தைய நாள்',
    today: 'இன்று',
    nextDay: 'அடுத்த நாள் →',
    monthCalendarBtn: 'மாத காலண்டர்',
    yearLabel: 'ஆண்டு',
    monthLabel: 'மாதம்',
    dateLabel: 'தேதி',
    auspiciousTitle: 'சுப நேரங்கள்',
    cautionTitle: 'தவிர்க்க வேண்டிய நேரம்',
    nallaNeram: 'நல்ல நேரம்',
    gowriNallaNeram: 'கௌரி நல்ல நேரம்',
    rahuKalam: 'இராகு காலம்',
    yamagandam: 'எமகண்டம்',
    kuligai: 'குளிகை',
    sunrise: 'சூரிய உதயம்',
    sunset: 'அஸ்தமனம்',
    tithi: 'திதி',
    nakshatram: 'நட்சத்திரம்',
    sraardhaTithi: 'ஸ்ரார்த திதி',
    lagnam: 'சூரிய உதய லக்னம்',
    chandirashtamam: 'சந்திராஷ்டமம்',
    naalAndSoolam: 'நாள் & சூலம்',
    subakariyam: 'சுபகாரியம்',
    untilWord: 'வரை',
    thenWord: 'பிறகு',
    remainingNazhigai: 'இருப்பு நாழிகை',
    vinadi: 'வினாடி',
    soolamLabel: 'சூலம்',
    parigaramLabel: 'பரிகாரம்',
    sheetNote: 'திருக்கணித பஞ்சாங்கம் (சென்னை IST) அடிப்படையில் கணிக்கப்பட்டது. வாக்கிய பஞ்சாங்க நேரங்கள் சிறிது மாறுபடலாம்.',
    rasiStripTitle: 'இன்றைய ராசி பலன் (12 ராசி சுருக்கப் பலன்)',
    rasiStripLead: 'முழு ராசி பலன் காண உங்கள் ராசியைத் தொடவும்',
    rasiViewAll: 'முழு ராசி பலன் →',
    quickYearTitle: 'ஆண்டு தேர்வு (2023 – 2027)',
    monthlyHeading: 'முக்கிய விரத நாட்கள், விடுமுறை & சுப முகூர்த்தம்',
    monthlyHint: 'தேதியைத் தொட்டால் அன்றைய முழு காலண்டர் விபரம் தோன்றும்',
    viradhamCardTitle: 'விரத நாட்கள்',
    festivalsCardTitle: 'பண்டிகைகள் & அரசு விடுமுறை',
    muhurthamCardTitle: 'சுப முகூர்த்த நாட்கள்',
    noEventsThisMonth: 'இந்த மாதத்திற்கு முக்கிய குறிப்புகள் இல்லை.',
    noMuhurthamNote: 'ஆடி / புரட்டாசி / மார்கழி மாதங்களில் பொதுவாக திருமண முகூர்த்தம் இல்லை.',
    muhurthamRefNote: 'திருக்கணித அடிப்படை முகூர்த்த நாட்கள். தனிப்பட்ட ஜாதக முகூர்த்தத்திற்கு மோக்ஷிதா ஜோதிடம் ஆலோசனையைப் பெறுங்கள்.',
    monthsGuideTitle: '12 தமிழ் மாதங்கள் (சித்திரை – பங்குனி)',
    monthsGuideLead: 'சூரியன் மேஷம் முதல் மீனம் வரை 12 ராசிகளில் சஞ்சரிக்கும் காலமே 12 தமிழ் மாதங்களாகும்.',
    ctaTitle: 'தனிப்பட்ட சுப முகூர்த்தம் அல்லது ஜாதக ஆலோசனை வேண்டுமா?',
    ctaLead: 'திருமணம், கிரஹப்பிரவேசம் மற்றும் தொழில் தொடங்க உகந்த முகூர்த்தம் அறிய செல்வகணபதி (மோக்ஷிதா ஜோதிடம்) அவர்களைத் தொடர்பு கொள்ளவும்.',
    ctaBtn: 'ஆலோசனை முன்பதிவு',
    legend: { amavasai: 'அமாவாசை', pournami: 'பௌர்ணமி', holiday: 'விடுமுறை / பண்டிகை', muhurtham: 'சுப முகூர்த்தம்', karinaal: 'கரிநாள்' },
    months: TA_MONTHS,
    weekdaysShort: TA_WD,
  },
  en: EN_BASE,
  hi: {
    ...EN_BASE,
    lead: 'तिथि, नक्षत्र, शुभ समय, राहु काल, चंद्राष्टम, 12 राशियों का संक्षिप्त राशिफल, व्रत और शुभ मुहूर्त के साथ दैनिक तमिल कैलेंडर।',
    title: 'तमिल दैनिक कैलेंडर 2023 – 2027 · आज का पंचांग, शुभ समय और राशिफल | Aanmeega Sudar',
    description: 'तमिल दैनिक व मासिक कैलेंडर (2023–2027): तिथि, नक्षत्र, शुभ समय, राहु काल, चंद्राष्टम, 12 राशि फल, व्रत और शुभ मुहूर्त (चेन्नई IST)।',
    h1: 'तमिल दैनिक कैलेंडर 2023 – 2027',
    rangeBadge: '2023 – 2027 · 5 वर्ष',
    prevDay: '← पिछला दिन',
    today: 'आज',
    nextDay: 'अगला दिन →',
    monthCalendarBtn: 'मासिक कैलेंडर',
    rasiStripTitle: 'आज का राशिफल (12 राशि संक्षिप्त संकेत)',
    rasiViewAll: 'पूरा राशिफल →',
  },
  te: {
    ...EN_BASE,
    lead: 'తిథి, నక్షత్రం, నల్ల నేరం, రాహు కాలం, చంద్రాష్టమం, 12 రాశుల సంక్షిప్త ఫలాలు, వ్రతాలు & శుభ ముహూర్తాలతో కూడిన రోజువారీ తమిళ క్యాలెండర్.',
    title: 'తమిళ దినసరి క్యాలెండర్ 2023 – 2027 · పంచాంగం, శుభ సమయం & రాశి ఫలాలు | Aanmeega Sudar',
    description: 'తమిళ దినసరి & నెలవారీ క్యాలెండర్ (2023–2027): తిథి, నక్షత్రం, నల్ల నేరం, రాహు కాలం, చంద్రాష్టమం, 12 రాశుల ఫలాలు & శుభ ముహూర్తాలు.',
    h1: 'తమిళ దినసరి క్యాలెండర్ 2023 – 2027',
    rangeBadge: '2023 – 2027 · 5 ఏళ్ళు',
    prevDay: '← నిన్న',
    today: 'ఈరోజు',
    nextDay: 'రేపు →',
    monthCalendarBtn: 'నెల క్యాలెండర్',
    rasiStripTitle: 'ఈరోజు రాశి ఫలాలు (12 రాశులు)',
    rasiViewAll: 'పూర్తి రాశి ఫలాలు →',
  },
  ml: {
    ...EN_BASE,
    lead: 'തിഥി, നക്ഷത്രം, നല്ല നേരം, രാഹുകാലം, ചന്ദ്രാഷ്ടമം, 12 രാശികളുടെ ചുരുക്ക ഫലം, വ്രതങ്ങൾ & ശുഭ മുഹൂർത്തം എന്നിവയടങ്ങിയ ദിവസേനയുള്ള തമിഴ് കലണ്ടർ.',
    title: 'തമിഴ് ദിനസരി കലണ്ടർ 2023 – 2027 · പഞ്ചാംഗം, നല്ല നേരം & രാശിഫലം | Aanmeega Sudar',
    description: 'തമിഴ് ദിനസരി & മാസ കലണ്ടർ (2023–2027): തിഥി, നക്ഷത്രം, നല്ല നേരം, രാഹുകാലം, ചന്ദ്രാഷ്ടമം, 12 രാശിഫലം & ശുഭമുഹൂർത്തം.',
    h1: 'തമിഴ് ദിനസരി കലണ്ടർ 2023 – 2027',
    rangeBadge: '2023 – 2027 · 5 വർഷം',
    prevDay: '← ഇന്നലെ',
    today: 'ഇന്ന്',
    nextDay: 'നാളെ →',
    monthCalendarBtn: 'മാസ കലണ്ടർ',
    rasiStripTitle: 'ഇന്നത്തെ രാശിഫലം (12 രാശികൾ)',
    rasiViewAll: 'പൂർണ്ണ രാശിഫലം →',
  },
  kn: {
    ...EN_BASE,
    lead: 'ತಿಥಿ, ನಕ್ಷತ್ರ, ಶುಭ ಸಮಯ, ರಾಹು ಕಾಲ, ಚಂದ್ರಾಷ್ಟಮ, 12 ರಾಶಿಗಳ ಸಂಕ್ಷಿಪ್ತ ಭವಿಷ್ಯ, ವ್ರತಗಳು ಮತ್ತು ಶುಭ ಮುಹೂರ್ತಗಳೊಂದಿಗೆ ದೈನಂದಿನ ತಮಿಳು ಕ್ಯಾಲೆಂಡರ್.',
    title: 'ತಮಿಳು ದೈನಂದಿನ ಕ್ಯಾಲೆಂಡರ್ 2023 – 2027 · ಪಂಚಾಂಗ, ಶುಭ ಸಮಯ & ರಾಶಿ ಭವಿಷ್ಯ | Aanmeega Sudar',
    description: 'ತಮಿಳು ದೈನಂದಿನ ಮತ್ತು ಮಾಸಿಕ ಕ್ಯಾಲೆಂಡರ್ (2023–2027): ತಿಥಿ, ನಕ್ಷತ್ರ, ಒಳ್ಳೆಯ ಸಮಯ, ರಾಹು ಕಾಲ, ಚಂದ್ರಾಷ್ಟಮ, 12 ರಾಶಿ ಫಲ & ಶುಭ ಮುಹೂರ್ತ.',
    h1: 'ತಮಿಳು ದೈನಂದಿನ ಕ್ಯಾಲೆಂಡರ್ 2023 – 2027',
    rangeBadge: '2023 – 2027 · 5 ವರ್ಷಗಳು',
    prevDay: '← ಹಿಂದಿನ ದಿನ',
    today: 'ಇಂದು',
    nextDay: 'ಮುಂದಿನ ದಿನ →',
    monthCalendarBtn: 'ಮಾಸಿಕ ಕ್ಯಾಲೆಂಡರ್',
    rasiStripTitle: 'ಇಂದಿನ ರಾಶಿ ಭವಿಷ್ಯ (12 ರಾಶಿಗಳು)',
    rasiViewAll: 'ಪೂರ್ಣ ರಾಶಿ ಭವಿಷ್ಯ →',
  },
  mr: {
    ...EN_BASE,
    lead: 'तिथी, नक्षत्र, शुभ वेळ, राहुकाळ, चंद्राष्टम, १२ राशींचे संक्षिप्त भविष्य, व्रते आणि शुभ मुहूर्त यांसह दैनिक तमिळ दिनदर्शिका.',
    title: 'तमिळ दैनिक दिनदर्शिका 2023 – 2027 · पंचांग, शुभ वेळ आणि राशिभविष्य | Aanmeega Sudar',
    description: 'तमिळ दैनिक व मासिक दिनदर्शिका (2023–2027): तिथी, नक्षत्र, शुभ वेळ, राहू काळ, चंद्राष्टम, 12 राशी संकेत आणि शुभ मुहूर्त.',
    h1: 'तमिळ दैनिक दिनदर्शिका 2023 – 2027',
    rangeBadge: '2023 – 2027 · 5 वर्षे',
    prevDay: '← काल',
    today: 'आज',
    nextDay: 'उद्या →',
    monthCalendarBtn: 'मासिक दिनदर्शिका',
    rasiStripTitle: 'आजचे राशिभविष्य (12 राशी)',
    rasiViewAll: 'संपूर्ण राशिभविष्य →',
  },
  bn: {
    ...EN_BASE,
    lead: 'তিথি, নক্ষত্র, শুভ সময়, রাহুকাল, চন্দ্রাষ্টম, ১২ রাশির সংক্ষিপ্ত রাশিফল, ব্রত ও শুভ মুহূর্তসহ দৈনিক তামিল ক্যালেন্ডার।',
    title: 'তামিল দৈনিক ক্যালেন্ডার 2023 – 2027 · পঞ্জিকা, শুভ সময় ও রাশিফল | Aanmeega Sudar',
    description: 'তামিল দৈনিক ও মাসিক ক্যালেন্ডার (2023–2027): তিথি, নক্ষত্র, শুভ সময়, রাহুকাল, চন্দ্রাষ্টম, ১২ রাশিফল এবং শুভ মুহূর্ত।',
    h1: 'তামিল দৈনিক ক্যালেন্ডার 2023 – 2027',
    rangeBadge: '2023 – 2027 · ৫ বছর',
    prevDay: '← আগের দিন',
    today: 'আজ',
    nextDay: 'পরের দিন →',
    monthCalendarBtn: 'মাসিক ক্যালেন্ডার',
    rasiStripTitle: 'আজকের রাশিফল (১২ রাশি)',
    rasiViewAll: 'সম্পূর্ণ রাশিফল →',
  },
  gu: {
    ...EN_BASE,
    lead: 'તિથિ, નક્ષત્ર, શુભ સમય, રાહુ કાળ, ચંદ્રાષ્ટમ, ૧૨ રાશિના ટૂંકા રાશિફળ, વ્રત અને શુભ મુહૂર્ત સાથેનું દૈનિક તમિલ કેલેન્ડર.',
    title: 'તમિલ દૈનિક કેલેન્ડર 2023 – 2027 · પંચાંગ, શુભ સમય અને રાશિફળ | Aanmeega Sudar',
    description: 'તમિલ દૈનિક અને માસિક કેલેન્ડર (2023–2027): તિથિ, નક્ષત્ર, શુભ સમય, રાહુ કાળ, ચંદ્રાષ્ટમ, ૧૨ રાશિફળ અને શુભ મુહૂર્ત.',
    h1: 'તમિલ દૈનિક કેલેન્ડર 2023 – 2027',
    rangeBadge: '2023 – 2027 · ૫ વર્ષ',
    prevDay: '← પાછલો દિવસ',
    today: 'આજે',
    nextDay: 'આગલો દિવસ →',
    monthCalendarBtn: 'માસિક કેલેન્ડર',
    rasiStripTitle: 'આજનું રાશિફળ (૧૨ રાશિ)',
    rasiViewAll: 'સંપૂર્ણ રાશિફળ →',
  },
}

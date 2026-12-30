import type { Lang } from '../i18n/languages.ts'
import type { RasiSlug } from '../content/types.ts'

/**
 * Title, meta description and H1 rewrites recommended by the SEO audit (Dec 25, 2026),
 * written per language. Tamil follows the audit table; the other languages carry the
 * same keywords in their own wording. Brand suffix uses " | " as the audit suggests.
 */
export interface PageCopy {
  title: string
  description: string
  h1: string
}

type ByLang = Record<Lang, PageCopy>

export const HOME_COPY: ByLang = {
  ta: { title: 'இன்றைய பஞ்சாங்கம், ராசி பலன், ஜாதகம் | ஆன்மீகச் சுடர்', description: 'இன்றைய தமிழ் பஞ்சாங்கம், நல்ல நேரம், ராகு காலம், 12 ராசிகளுக்கான இன்றைய ராசி பலன் (Rasi Palan), 2027 ராசி பலன்கள் மற்றும் ஜாதக ஆலோசனை – மோக்ஷிதா ஜோதிடம்.', h1: 'இன்றைய பஞ்சாங்கம் & ராசி பலன் – ஆன்மீகச் சுடர்' },
  en: { title: 'Rasi Palan Today, Panchangam & Jathagam | Aanmeega Sudar', description: 'Read Rasi Palan today for all 12 signs and explore 2027 Rasi Palangal. Check today’s Tamil panchangam, nalla neram and Rahu kalam – Mokshitha Jothidam.', h1: 'Today’s Panchangam & Horoscope – Aanmeega Sudar' },
  hi: { title: 'आज का पंचांग, राशिफल, कुंडली | Aanmeega Sudar', description: 'आज का तमिल पंचांग, तिथि, नक्षत्र, शुभ समय, राहु काल, 12 राशियों का राशिफल और कुंडली परामर्श – Mokshitha Jothidam।', h1: 'आज का पंचांग और राशिफल – Aanmeega Sudar' },
  te: { title: 'నేటి పంచాంగం, రాశి ఫలాలు, జాతకం | Aanmeega Sudar', description: 'నేటి తమిళ పంచాంగం, తిథి, నక్షత్రం, శుభ సమయం, రాహు కాలం, 12 రాశుల ఫలాలు మరియు జాతక సంప్రదింపు – Mokshitha Jothidam.', h1: 'నేటి పంచాంగం & రాశి ఫలాలు – Aanmeega Sudar' },
  ml: { title: 'ഇന്നത്തെ പഞ്ചാംഗം, രാശിഫലം, ജാതകം | Aanmeega Sudar', description: 'ഇന്നത്തെ തമിഴ് പഞ്ചാംഗം, തിഥി, നക്ഷത്രം, ശുഭസമയം, രാഹുകാലം, 12 രാശിഫലം, ജാതക ആലോചന – Mokshitha Jothidam.', h1: 'ഇന്നത്തെ പഞ്ചാംഗം & രാശിഫലം – Aanmeega Sudar' },
  kn: { title: 'ಇಂದಿನ ಪಂಚಾಂಗ, ರಾಶಿ ಭವಿಷ್ಯ, ಜಾತಕ | Aanmeega Sudar', description: 'ಇಂದಿನ ತಮಿಳು ಪಂಚಾಂಗ, ತಿಥಿ, ನಕ್ಷತ್ರ, ಶುಭ ಸಮಯ, ರಾಹು ಕಾಲ, 12 ರಾಶಿ ಭವಿಷ್ಯ ಮತ್ತು ಜಾತಕ ಸಮಾಲೋಚನೆ – Mokshitha Jothidam.', h1: 'ಇಂದಿನ ಪಂಚಾಂಗ & ರಾಶಿ ಭವಿಷ್ಯ – Aanmeega Sudar' },
  mr: { title: 'आजचे पंचांग, राशिभविष्य, कुंडली | Aanmeega Sudar', description: 'आजचे तमिळ पंचांग, तिथी, नक्षत्र, शुभ वेळ, राहुकाळ, १२ राशींचे राशिभविष्य आणि कुंडली सल्ला – Mokshitha Jothidam.', h1: 'आजचे पंचांग आणि राशिभविष्य – Aanmeega Sudar' },
  bn: { title: 'আজকের পঞ্জিকা, রাশিফল, কুষ্ঠি | Aanmeega Sudar', description: 'আজকের তামিল পঞ্জিকা, তিথি, নক্ষত্র, শুভ সময়, রাহুকাল, ১২ রাশির রাশিফল ও কুষ্ঠি পরামর্শ – Mokshitha Jothidam।', h1: 'আজকের পঞ্জিকা ও রাশিফল – Aanmeega Sudar' },
  gu: { title: 'આજનું પંચાંગ, રાશિફળ, કુંડળી | Aanmeega Sudar', description: 'આજનું તમિલ પંચાંગ, તિથિ, નક્ષત્ર, શુભ સમય, રાહુકાળ, 12 રાશિનું રાશિફળ અને કુંડળી સલાહ – Mokshitha Jothidam.', h1: 'આજનું પંચાંગ અને રાશિફળ – Aanmeega Sudar' },
}

export const RASI_HUB_COPY: ByLang = {
  ta: { title: 'இன்றைய ராசி பலன் – 12 ராசிகளுக்கும் தினசரி பலன் | ஆன்மீகச் சுடர்', description: 'இன்றைய ராசி பலன் தமிழில் (Rasi Palan Today): மேஷம் முதல் மீனம் வரை 12 ராசிகளுக்கும் இன்றைய பலன், அதிர்ஷ்ட எண், நிறம். வார, மாத பலனும் இங்கே.', h1: 'இன்றைய ராசி பலன் – 12 ராசிகள்' },
  en: { title: 'Rasi Palan Today – Daily Horoscope for 12 Signs | Aanmeega Sudar', description: 'Rasi Palan today: daily horoscope for all 12 signs from Mesham (Aries) to Meenam (Pisces), with lucky number and colour. Weekly and monthly forecasts too.', h1: 'Today’s Rasi Palan – 12 Signs' },
  hi: { title: 'आज का राशिफल हिंदी में – 12 राशियों का दैनिक फल | Aanmeega Sudar', description: 'आज का राशिफल (Aaj Ka Rashifal) हिंदी में: मेष से मीन तक 12 राशियों का आज का फल, लकी नंबर और रंग। साप्ताहिक और मासिक फल भी यहीं।', h1: 'आज का राशिफल – 12 राशियाँ' },
  te: { title: 'ఈరోజు రాశి ఫలాలు తెలుగులో – 12 రాశుల రోజువారీ ఫలం | Aanmeega Sudar', description: 'ఈరోజు రాశి ఫలాలు తెలుగులో: మేషం నుంచి మీనం వరకు 12 రాశుల నేటి ఫలం, అదృష్ట సంఖ్య, రంగు. వార, నెల ఫలాలు కూడా ఇక్కడే.', h1: 'నేటి రాశి ఫలాలు – 12 రాశులు' },
  ml: { title: 'ഇന്നത്തെ രാശിഫലം മലയാളത്തിൽ – 12 രാശികളുടെ ദിനഫലം | Aanmeega Sudar', description: 'ഇന്നത്തെ രാശിഫലം മലയാളത്തിൽ: മേടം മുതൽ മീനം വരെ 12 രാശികളുടെ ഇന്നത്തെ ഫലം, ഭാഗ്യ നമ്പർ, നിറം. ആഴ്ച, മാസ ഫലവും ഇവിടെ.', h1: 'ഇന്നത്തെ രാശിഫലം – 12 രാശികൾ' },
  kn: { title: 'ಇಂದಿನ ರಾಶಿ ಭವಿಷ್ಯ ಕನ್ನಡದಲ್ಲಿ – 12 ರಾಶಿಗಳ ದೈನಂದಿನ ಫಲ | Aanmeega Sudar', description: 'ಇಂದಿನ ರಾಶಿ ಭವಿಷ್ಯ ಕನ್ನಡದಲ್ಲಿ: ಮೇಷದಿಂದ ಮೀನದವರೆಗೆ 12 ರಾಶಿಗಳ ಇಂದಿನ ಫಲ, ಅದೃಷ್ಟ ಸಂಖ್ಯೆ, ಬಣ್ಣ. ವಾರ, ಮಾಸಿಕ ಫಲವೂ ಇಲ್ಲಿದೆ.', h1: 'ಇಂದಿನ ರಾಶಿ ಭವಿಷ್ಯ – 12 ರಾಶಿಗಳು' },
  mr: { title: 'आजचे राशिभविष्य मराठी – १२ राशींचे दैनिक भविष्य | Aanmeega Sudar', description: 'आजचे राशिभविष्य मराठीत: मेष ते मीन १२ राशींचे आजचे भविष्य, लकी नंबर, रंग. साप्ताहिक आणि मासिक भविष्यही येथे.', h1: 'आजचे राशिभविष्य – १२ राशी' },
  bn: { title: 'আজকের রাশিফল বাংলায় – ১২ রাশির দৈনিক ফল | Aanmeega Sudar', description: 'আজকের রাশিফল (Ajker Rashifal) বাংলায়: মেষ থেকে মীন ১২ রাশির আজকের ফল, লাকি নম্বর, রং। সাপ্তাহিক ও মাসিক ফলও এখানে।', h1: 'আজকের রাশিফল – ১২ রাশি' },
  gu: { title: 'દૈનિક રાશિફળ ગુજરાતીમાં – 12 રાશિનું આજનું ફળ | Aanmeega Sudar', description: 'આજનું રાશિફળ ગુજરાતીમાં: મેષથી મીન સુધી 12 રાશિનું આજનું ફળ, લકી નંબર, રંગ. સાપ્તાહિક અને માસિક ફળ પણ અહીં.', h1: 'આજનું રાશિફળ – 12 રાશિ' },
}

export const JATHAGAM_COPY: ByLang = {
  ta: { title: 'ஜாதகம் பார்க்க – ஜாதக அறிக்கை ஆன்லைனில் | ஆன்மீகச் சுடர்', description: 'பிறந்த தேதி, நேரம், ஊர் அனுப்பி தமிழில் முழு ஜாதக PDF அறிக்கை பெறுங்கள். லாஹிரி அயனாம்சம் – மோக்ஷிதா ஜோதிடம்.', h1: 'ஜாதகம் பார்க்க – ஜாதக அறிக்கை' },
  en: { title: 'Jathagam Online – Horoscope Report by Date of Birth | Aanmeega Sudar', description: 'Send your date, time and place of birth and receive a full jathagam / kundli PDF report. Lahiri ayanamsa – Mokshitha Jothidam.', h1: 'Jathagam / Kundli Report' },
  hi: { title: 'कुंडली रिपोर्ट ऑनलाइन – जन्म विवरण से | Aanmeega Sudar', description: 'जन्म तिथि, समय और स्थान भेजकर पूरी कुंडली PDF रिपोर्ट पाएँ। लाहिड़ी अयनांश – Mokshitha Jothidam।', h1: 'कुंडली रिपोर्ट' },
  te: { title: 'జాతకం చూడండి – జాతక నివేదిక ఆన్‌లైన్ | Aanmeega Sudar', description: 'పుట్టిన తేదీ, సమయం, ఊరు పంపి పూర్తి జాతక PDF నివేదిక పొందండి. లాహిరి అయనాంశం – Mokshitha Jothidam.', h1: 'జాతకం చూడండి – జాతక నివేదిక' },
  ml: { title: 'ജാതകം – ജാതക റിപ്പോർട്ട് ഓൺലൈൻ | Aanmeega Sudar', description: 'ജനന തീയതി, സമയം, സ്ഥലം അയച്ച് പൂർണ്ണ ജാതക PDF റിപ്പോർട്ട് നേടൂ. ലാഹിരി അയനാംശം – Mokshitha Jothidam.', h1: 'ജാതകം – ജാതക റിപ്പോർട്ട്' },
  kn: { title: 'ಜಾತಕ – ಜಾತಕ ವರದಿ ಆನ್‌ಲೈನ್ | Aanmeega Sudar', description: 'ಜನ್ಮ ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ ಕಳುಹಿಸಿ ಪೂರ್ಣ ಜಾತಕ PDF ವರದಿ ಪಡೆಯಿರಿ. ಲಾಹಿರಿ ಅಯನಾಂಶ – Mokshitha Jothidam.', h1: 'ಜಾತಕ – ಜಾತಕ ವರದಿ' },
  mr: { title: 'कुंडली अहवाल ऑनलाइन – जन्म तपशीलांवरून | Aanmeega Sudar', description: 'जन्मतारीख, वेळ आणि स्थान पाठवून संपूर्ण कुंडली PDF अहवाल मिळवा. लाहिरी अयनांश – Mokshitha Jothidam.', h1: 'कुंडली अहवाल' },
  bn: { title: 'কুষ্ঠি রিপোর্ট অনলাইনে – জন্মতথ্য থেকে | Aanmeega Sudar', description: 'জন্ম তারিখ, সময় ও স্থান পাঠিয়ে সম্পূর্ণ কুষ্ঠি PDF রিপোর্ট পান। লাহিড়ী অয়নাংশ – Mokshitha Jothidam।', h1: 'কুষ্ঠি রিপোর্ট' },
  gu: { title: 'કુંડળી અહેવાલ ઑનલાઇન – જન્મ વિગતો પરથી | Aanmeega Sudar', description: 'જન્મ તારીખ, સમય અને સ્થળ મોકલીને સંપૂર્ણ કુંડળી PDF અહેવાલ મેળવો. લાહિરી અયનાંશ – Mokshitha Jothidam.', h1: 'કુંડળી અહેવાલ' },
}

export const CONSULT_COPY: ByLang = {
  ta: { title: 'தமிழ் ஜோதிட ஆலோசனை ஆன்லைன் – WhatsApp & Live Call | ஆன்மீகச் சுடர்', description: 'ஆன்லைன் தமிழ் ஜோதிட ஆலோசனை: ஒரு கேள்விக்கு பதில், ஜாதக அறிக்கை, திருமண பொருத்தம், 2027 வருட பலன், நேரடி அழைப்பு ஆலோசனை. கட்டணம் வெளிப்படை.', h1: 'ஆன்லைன் தமிழ் ஜோதிட ஆலோசனை' },
  en: { title: 'Tamil Astrologer Online – WhatsApp & Live Call Consultation | Aanmeega Sudar', description: 'Online Tamil astrology consultation: answer to one question, horoscope report, marriage matching, 2027 yearly forecast and live call consultation. Transparent pricing.', h1: 'Online Tamil Astrology Consultation' },
  hi: { title: 'तमिल ज्योतिष परामर्श ऑनलाइन – WhatsApp और Live Call | Aanmeega Sudar', description: 'ऑनलाइन तमिल ज्योतिष परामर्श: एक प्रश्न का उत्तर, कुंडली रिपोर्ट, विवाह मिलान, 2027 वार्षिक फल, लाइव कॉल परामर्श। शुल्क पारदर्शी।', h1: 'ऑनलाइन तमिल ज्योतिष परामर्श' },
  te: { title: 'తమిళ జ్యోతిష సంప్రదింపు ఆన్‌లైన్ – WhatsApp & Live Call | Aanmeega Sudar', description: 'ఆన్‌లైన్ తమిళ జ్యోతిష సంప్రదింపు: ఒక ప్రశ్నకు సమాధానం, జాతక నివేదిక, వివాహ పొంతన, 2027 సంవత్సర ఫలం, లైవ్ కాల్ సంప్రదింపు. రుసుము పారదర్శకం.', h1: 'ఆన్‌లైన్ తమిళ జ్యోతిష సంప్రదింపు' },
  ml: { title: 'തമിഴ് ജ്യോതിഷ ആലോചന ഓൺലൈൻ – WhatsApp & Live Call | Aanmeega Sudar', description: 'ഓൺലൈൻ തമിഴ് ജ്യോതിഷ ആലോചന: ഒരു ചോദ്യത്തിന് ഉത്തരം, ജാതക റിപ്പോർട്ട്, വിവാഹ പൊരുത്തം, 2027 വർഷഫലം, ലൈവ് കോൾ ആലോചന. ഫീസ് സുതാര്യം.', h1: 'ഓൺലൈൻ തമിഴ് ജ്യോതിഷ ആലോചന' },
  kn: { title: 'ತಮಿಳು ಜ್ಯೋತಿಷ್ಯ ಸಮಾಲೋಚನೆ ಆನ್‌ಲೈನ್ – WhatsApp & Live Call | Aanmeega Sudar', description: 'ಆನ್‌ಲೈನ್ ತಮಿಳು ಜ್ಯೋತಿಷ್ಯ ಸಮಾಲೋಚನೆ: ಒಂದು ಪ್ರಶ್ನೆಗೆ ಉತ್ತರ, ಜಾತಕ ವರದಿ, ವಿವಾಹ ಹೊಂದಾಣಿಕೆ, 2027 ವಾರ್ಷಿಕ ಭವಿಷ್ಯ, ಲೈವ್ ಕರೆ ಸಮಾಲೋಚನೆ. ಶುಲ್ಕ ಪಾರದರ್ಶಕ.', h1: 'ಆನ್‌ಲೈನ್ ತಮಿಳು ಜ್ಯೋತಿಷ್ಯ ಸಮಾಲೋಚನೆ' },
  mr: { title: 'तमिळ ज्योतिष सल्ला ऑनलाइन – WhatsApp आणि Live Call | Aanmeega Sudar', description: 'ऑनलाइन तमिळ ज्योतिष सल्ला: एका प्रश्नाचे उत्तर, कुंडली अहवाल, विवाह जुळवणी, २०२७ वार्षिक भविष्य, लाइव्ह कॉल सल्ला. शुल्क पारदर्शक.', h1: 'ऑनलाइन तमिळ ज्योतिष सल्ला' },
  bn: { title: 'তামিল জ্যোতিষ পরামর্শ অনলাইনে – WhatsApp ও Live Call | Aanmeega Sudar', description: 'অনলাইন তামিল জ্যোতিষ পরামর্শ: একটি প্রশ্নের উত্তর, কুষ্ঠি রিপোর্ট, বিবাহ মিল, ২০২৭ বার্ষিক ফল, লাইভ কল পরামর্শ। ফি স্বচ্ছ।', h1: 'অনলাইন তামিল জ্যোতিষ পরামর্শ' },
  gu: { title: 'તમિલ જ્યોતિષ સલાહ ઑનલાઇન – WhatsApp અને Live Call | Aanmeega Sudar', description: 'ઑનલાઇન તમિલ જ્યોતિષ સલાહ: એક પ્રશ્નનો જવાબ, કુંડળી અહેવાલ, લગ્ન મેળ, 2027 વાર્ષિક ફળ, લાઇવ કૉલ સલાહ. ફી પારદર્શક.', h1: 'ઑનલાઇન તમિલ જ્યોતિષ સલાહ' },
}

export const ABOUT_COPY: ByLang = {
  ta: { title: 'மோக்ஷிதா ஜோதிடம் – செல்வகணபதி, ஜோதிடர் | ஆன்மீகச் சுடர்', description: 'ஆன்மீகச் சுடர் மற்றும் மோக்ஷிதா ஜோதிடம் பற்றி: ஜோதிடர் அறிமுகம், அனுபவம், கணிப்பு முறை (லஹிரி அயனாம்சம்), தொடர்பு விவரம்.', h1: 'எங்களைப் பற்றி – மோக்ஷிதா ஜோதிடம்' },
  en: { title: 'Mokshitha Jothidam – Selvaganapathi, Astrologer | Aanmeega Sudar', description: 'About Aanmeega Sudar and Mokshitha Jothidam: the astrologer, experience, calculation method (Lahiri ayanamsa) and contact details.', h1: 'About us – Mokshitha Jothidam' },
  hi: { title: 'Mokshitha Jothidam – Selvaganapathi, ज्योतिषी | Aanmeega Sudar', description: 'Aanmeega Sudar और Mokshitha Jothidam के बारे में: ज्योतिषी परिचय, अनुभव, गणना पद्धति (लाहिड़ी अयनांश), संपर्क विवरण।', h1: 'हमारे बारे में – Mokshitha Jothidam' },
  te: { title: 'Mokshitha Jothidam – Selvaganapathi, జ్యోతిష్కుడు | Aanmeega Sudar', description: 'Aanmeega Sudar మరియు Mokshitha Jothidam గురించి: జ్యోతిష్కుడి పరిచయం, అనుభవం, గణన పద్ధతి (లాహిరి అయనాంశం), సంప్రదింపు వివరాలు.', h1: 'మా గురించి – Mokshitha Jothidam' },
  ml: { title: 'Mokshitha Jothidam – Selvaganapathi, ജ്യോതിഷി | Aanmeega Sudar', description: 'Aanmeega Sudar, Mokshitha Jothidam എന്നിവയെക്കുറിച്ച്: ജ്യോതിഷി പരിചയം, പരിചയസമ്പത്ത്, ഗണന രീതി (ലാഹിരി അയനാംശം), ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ.', h1: 'ഞങ്ങളെക്കുറിച്ച് – Mokshitha Jothidam' },
  kn: { title: 'Mokshitha Jothidam – Selvaganapathi, ಜ್ಯೋತಿಷಿ | Aanmeega Sudar', description: 'Aanmeega Sudar ಮತ್ತು Mokshitha Jothidam ಬಗ್ಗೆ: ಜ್ಯೋತಿಷಿ ಪರಿಚಯ, ಅನುಭವ, ಲೆಕ್ಕಾಚಾರ ವಿಧಾನ (ಲಾಹಿರಿ ಅಯನಾಂಶ), ಸಂಪರ್ಕ ವಿವರ.', h1: 'ನಮ್ಮ ಬಗ್ಗೆ – Mokshitha Jothidam' },
  mr: { title: 'Mokshitha Jothidam – Selvaganapathi, ज्योतिषी | Aanmeega Sudar', description: 'Aanmeega Sudar आणि Mokshitha Jothidam बद्दल: ज्योतिषी परिचय, अनुभव, गणना पद्धत (लाहिरी अयनांश), संपर्क तपशील.', h1: 'आमच्याबद्दल – Mokshitha Jothidam' },
  bn: { title: 'Mokshitha Jothidam – Selvaganapathi, জ্যোতিষী | Aanmeega Sudar', description: 'Aanmeega Sudar ও Mokshitha Jothidam সম্পর্কে: জ্যোতিষীর পরিচয়, অভিজ্ঞতা, গণনা পদ্ধতি (লাহিড়ী অয়নাংশ), যোগাযোগের তথ্য।', h1: 'আমাদের সম্পর্কে – Mokshitha Jothidam' },
  gu: { title: 'Mokshitha Jothidam – Selvaganapathi, જ્યોતિષી | Aanmeega Sudar', description: 'Aanmeega Sudar અને Mokshitha Jothidam વિશે: જ્યોતિષી પરિચય, અનુભવ, ગણતરી પદ્ધતિ (લાહિરી અયનાંશ), સંપર્ક વિગત.', h1: 'અમારા વિશે – Mokshitha Jothidam' },
}

const TA_STEM: Record<RasiSlug, string> = {
  mesham: 'மேஷ', rishabam: 'ரிஷப', mithunam: 'மிதுன', kadagam: 'கடக', simmam: 'சிம்ம', kanni: 'கன்னி',
  thulam: 'துலா', viruchigam: 'விருச்சிக', dhanusu: 'தனுசு', magaram: 'மகர', kumbam: 'கும்ப', meenam: 'மீன',
}

/** Unique title, description and H1 for each of the 12 rasi pages. */
export function rasiCopy(lang: Lang, slug: RasiSlug, name: string, vedic: string, brand: string): PageCopy {
  switch (lang) {
    case 'ta':
      return {
        title: `${name} ராசி பலன் இன்று – தினசரி, வார, மாத பலன் | ${brand}`,
        description: `${TA_STEM[slug]} ராசி பலன் இன்று: வேலை, பணம், குடும்பம், உடல்நலம், அதிர்ஷ்ட எண், நிறம், திசை. இந்த வார மற்றும் இந்த மாத ${TA_STEM[slug]} பலனும்.`,
        h1: `${name} ராசி பலன் இன்று`,
      }
    case 'en':
      return {
        title: `${name} (${vedic}) Rasi Palan Today – Daily, Weekly, Monthly | ${brand}`,
        description: `${vedic} horoscope today (${name} rasi palan): career, money, family, health, lucky number, colour and direction. This week’s and this month’s ${vedic} forecast too.`,
        h1: `${name} Rasi Palan Today`,
      }
    case 'hi':
      return { title: `${name} राशि आज का राशिफल – दैनिक, साप्ताहिक, मासिक | ${brand}`, description: `${name} राशिफल आज: करियर, धन, परिवार, स्वास्थ्य, लकी नंबर, रंग, दिशा। इस सप्ताह और इस महीने का ${name} राशिफल भी।`, h1: `${name} राशिफल आज` }
    case 'te':
      return { title: `${name} రాశి ఫలం ఈరోజు – రోజువారీ, వార, నెల | ${brand}`, description: `${name} రాశి ఫలం ఈరోజు: ఉద్యోగం, డబ్బు, కుటుంబం, ఆరోగ్యం, అదృష్ట సంఖ్య, రంగు, దిక్కు. ఈ వారం, ఈ నెల ${name} ఫలం కూడా.`, h1: `${name} రాశి ఫలం ఈరోజు` }
    case 'ml':
      return { title: `${name} രാശിഫലം ഇന്ന് – ദിന, ആഴ്ച, മാസ ഫലം | ${brand}`, description: `${name} രാശിഫലം ഇന്ന്: ജോലി, പണം, കുടുംബം, ആരോഗ്യം, ഭാഗ്യ നമ്പർ, നിറം, ദിശ. ഈ ആഴ്ചയിലെയും ഈ മാസത്തെയും ${name} ഫലവും.`, h1: `${name} രാശിഫലം ഇന്ന്` }
    case 'kn':
      return { title: `${name} ರಾಶಿ ಭವಿಷ್ಯ ಇಂದು – ದೈನಂದಿನ, ವಾರ, ಮಾಸಿಕ | ${brand}`, description: `${name} ರಾಶಿ ಭವಿಷ್ಯ ಇಂದು: ಕೆಲಸ, ಹಣ, ಕುಟುಂಬ, ಆರೋಗ್ಯ, ಅದೃಷ್ಟ ಸಂಖ್ಯೆ, ಬಣ್ಣ, ದಿಕ್ಕು. ಈ ವಾರ ಮತ್ತು ಈ ತಿಂಗಳ ${name} ಫಲವೂ.`, h1: `${name} ರಾಶಿ ಭವಿಷ್ಯ ಇಂದು` }
    case 'mr':
      return { title: `${name} राशिभविष्य आज – दैनिक, साप्ताहिक, मासिक | ${brand}`, description: `${name} राशिभविष्य आज: करिअर, पैसा, कुटुंब, आरोग्य, लकी नंबर, रंग, दिशा. या आठवड्याचे आणि या महिन्याचे ${name} भविष्यही.`, h1: `${name} राशिभविष्य आज` }
    case 'bn':
      return { title: `${name} রাশি আজকের দিন কেমন যাবে – আজকের রাশিফল | ${brand}`, description: `${name} রাশিফল আজ: কর্মজীবন, অর্থ, পরিবার, স্বাস্থ্য, লাকি নম্বর, রং, দিক। এই সপ্তাহ ও এই মাসের ${name} রাশিফলও।`, h1: `${name} রাশিফল আজ` }
    case 'gu':
      return { title: `${name} રાશિફળ આજે – દૈનિક, સાપ્તાહિક, માસિક | ${brand}`, description: `${name} રાશિફળ આજે: કારકિર્દી, પૈસા, પરિવાર, સ્વાસ્થ્ય, લકી નંબર, રંગ, દિશા. આ અઠવાડિયા અને આ મહિનાનું ${name} રાશિફળ પણ.`, h1: `${name} રાશિફળ આજે` }
  }
}

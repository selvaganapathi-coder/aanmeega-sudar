import type { Lang } from '../i18n/languages.ts'
import type { RasiSlug } from './types.ts'

export type PeyarchiKey = 'guru' | 'rahuKetu' | 'sani'

export type TransitTone = 'auspicious' | 'balanced' | 'caution'

export interface TransitPhase {
  dateIso: string
  dateLabel: Record<Lang, string>
  sign: RasiSlug
  secondarySign?: RasiSlug
  phaseLabel: Record<Lang, string>
  note: Record<Lang, string>
}

export interface PeyarchiFaqItem {
  q: string
  a: string
}

export interface PeyarchiHubMeta {
  key: PeyarchiKey
  basePath: string
  yearsLabel: string
  planetSymbol: string
  accent: 'gold' | 'teal' | 'maroon'
  phases: TransitPhase[]
  title: Record<Lang, string>
  h1: Record<Lang, string>
  shortName: Record<Lang, string>
  kicker: Record<Lang, string>
  lead: Record<Lang, string>
  overview: Record<Lang, string[]>
  vakyaNote: Record<Lang, string>
  parigaramTitle: Record<Lang, string>
  parigaramItems: Record<Lang, string[]>
  faqs: Record<Lang, PeyarchiFaqItem[]>
}

export const PEYARCHI_PATHS: Record<PeyarchiKey, string> = {
  guru: '/guru-peyarchi-2027',
  rahuKetu: '/rahu-ketu-peyarchi-2026-2028',
  sani: '/sani-peyarchi-2027-2028',
}

export const PEYARCHI_KEYS: PeyarchiKey[] = ['guru', 'rahuKetu', 'sani']

export interface PeyarchiUiStrings {
  breadcrumbHome: string
  datesHeading: string
  colDate: string
  colTransit: string
  colPhase: string
  colNotes: string
  rasiGridHeading: string
  rasiGridLead: string
  readFullRasi: string
  houseLabel: (n: number) => string
  rahuHouseLabel: (n: number) => string
  ketuHouseLabel: (n: number) => string
  toneLabels: Record<TransitTone, string>
  bylineRole: string
  bylineMethod: string
  faqHeading: string
  ctaTitle: string
  ctaBody: string
  ctaJathagam: string
  ctaConsult: string
  backToHub: string
  prevRasi: string
  nextRasi: string
  otherPeyarchis: string
  relatedLinks: string
  sectionCareer: string
  sectionFinance: string
  sectionFamily: string
  sectionHealth: string
  sectionSpiritual: string
  parigaramHeading: string
  phasesForRasiHeading: string
  saniTags: {
    janma: string
    viraya: string
    patha: string
    ashtama: string
    ardhashtama: string
    kandaka: string
    favorable: string
    steady: string
  }
}

const enOrd = (n: number) => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th')

export const PEYARCHI_UI: Record<Lang, PeyarchiUiStrings> = {
  ta: {
    breadcrumbHome: 'முகப்பு',
    datesHeading: 'பெயர்ச்சி தேதிகள் (திருக்கணித பஞ்சாங்கம்)',
    colDate: 'தேதி',
    colTransit: 'பெயர்ச்சி ராசி',
    colPhase: 'நிலை',
    colNotes: 'விளக்கம்',
    rasiGridHeading: '12 ராசிகளுக்கான பலன்கள்',
    rasiGridLead: 'உங்கள் சந்திர ராசியைத் தேர்ந்தெடுத்து விரிவான பலன்கள், தொழில், நிதி, குடும்பம், ஆரோக்கியம் மற்றும் பரிகாரங்களைப் படிக்கவும்.',
    readFullRasi: 'முழு பலன் படிக்க →',
    houseLabel: (n) => n + '-ஆம் இடம்',
    rahuHouseLabel: (n) => 'ராகு ' + n + '-ஆம் இடம்',
    ketuHouseLabel: (n) => 'கேது ' + n + '-ஆம் இடம்',
    toneLabels: { auspicious: 'நற்பலன் (சாதகம்)', balanced: 'மிதமான பலன்', caution: 'கவனம் & பரிகாரம்' },
    bylineRole: 'ஜோதிடர் · மோக்ஷிதா ஜோதிடம்',
    bylineMethod: 'திருக்கணித (லஹிரி) கணிப்பு · வாக்கிய பஞ்சாங்கக் குறிப்புடன்',
    faqHeading: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    ctaTitle: 'உங்கள் பிறப்பு ஜாதகத்தின்படி துல்லியமான பெயர்ச்சி பலன் வேண்டுமா?',
    ctaBody: 'கோச்சார பெயர்ச்சி பலன்கள் பொதுவானவை. உங்கள் தசா–புக்தி மற்றும் ஜாதக அமைப்புடன் கூடிய தனிப்பட்ட ஜாதக அறிக்கை (₹200) அல்லது நேரடி ஜோதிட ஆலோசனை பெறுங்கள்.',
    ctaJathagam: 'ஜாதக அறிக்கை (₹200)',
    ctaConsult: 'நேரடி ஆலோசனை',
    backToHub: 'அனைத்து 12 ராசிகளுக்கும் திரும்பு',
    prevRasi: 'முந்தைய ராசி',
    nextRasi: 'அடுத்த ராசி',
    otherPeyarchis: 'மற்ற பெயர்ச்சி வழிகாட்டிகள்',
    relatedLinks: 'தொடர்புடைய பக்கங்கள்',
    sectionCareer: 'தொழில் & உத்தியோகம்',
    sectionFinance: 'நிதி & செல்வம்',
    sectionFamily: 'குடும்பம் & உறவுகள்',
    sectionHealth: 'ஆரோக்கியம்',
    sectionSpiritual: 'ஆன்மீக வழிகாட்டல்',
    parigaramHeading: 'பாரம்பரிய பரிகாரங்கள்',
    phasesForRasiHeading: 'உங்கள் ராசிக்கான பெயர்ச்சி நிலைகள்',
    saniTags: {
      janma: 'ஜென்ம சனி (ஏழரைச் சனி)',
      viraya: 'விரய சனி (ஏழரைச் சனி தொடக்கம்)',
      patha: 'பாத சனி (ஏழரைச் சனி நிறைவு)',
      ashtama: 'அஷ்டம சனி (8-ஆம் இடம்)',
      ardhashtama: 'அர்த்தாஷ்டம சனி (4-ஆம் இடம்)',
      kandaka: 'கண்டக சனி (7-ஆம் இடம்)',
      favorable: 'யோக சனி (சாதக நிலை)',
      steady: 'மிதமான சனி நிலை',
    },
  },
  en: {
    breadcrumbHome: 'Home',
    datesHeading: 'Transit Dates (Thirukanidham / Lahiri Panchangam)',
    colDate: 'Date',
    colTransit: 'Transit Sign',
    colPhase: 'Phase',
    colNotes: 'Details',
    rasiGridHeading: '12 Rasi Predictions & House Positions',
    rasiGridLead: 'Select your Moon sign (Janma Rasi) to read detailed career, finance, family, health, and traditional parigaram remedies.',
    readFullRasi: 'Read full Rasi guide →',
    houseLabel: (n) => enOrd(n) + ' House',
    rahuHouseLabel: (n) => 'Rahu in ' + enOrd(n),
    ketuHouseLabel: (n) => 'Ketu in ' + enOrd(n),
    toneLabels: { auspicious: 'Favorable', balanced: 'Balanced & Steady', caution: 'Mindful & Remedial' },
    bylineRole: 'Vedic Astrologer · Mokshitha Jothidam',
    bylineMethod: 'Thirukanidham (Lahiri Ayanamsa) · With Vakya Panchangam note',
    faqHeading: 'Frequently Asked Questions',
    ctaTitle: 'Want a personal transit reading based on your birth chart?',
    ctaBody: 'Gochara transit effects are general Moon-sign indications. Combine them with your Dasha–Bhukti in a personalised Jathagam Report (₹200) or 1-on-1 Consultation.',
    ctaJathagam: 'Jathagam Report (₹200)',
    ctaConsult: 'Book Consultation',
    backToHub: 'Back to all 12 Rasis',
    prevRasi: 'Previous Rasi',
    nextRasi: 'Next Rasi',
    otherPeyarchis: 'Other Planetary Transit Guides',
    relatedLinks: 'Related Astrology Guides',
    sectionCareer: 'Career & Work',
    sectionFinance: 'Finance & Wealth',
    sectionFamily: 'Family & Relationships',
    sectionHealth: 'Health & Wellbeing',
    sectionSpiritual: 'Spiritual Guidance',
    parigaramHeading: 'Traditional Parigaram (Remedies)',
    phasesForRasiHeading: 'Transit House Positions for Your Rasi',
    saniTags: {
      janma: 'Janma Sani (Peak Sade Sati)',
      viraya: 'Viraya Sani (Rising Sade Sati)',
      patha: 'Patha Sani (Setting Sade Sati)',
      ashtama: 'Ashtama Sani (8th House)',
      ardhashtama: 'Ardhashtama Sani (4th House)',
      kandaka: 'Kandaka Sani (7th House)',
      favorable: 'Favorable Saturn Transit',
      steady: 'Steady Saturn Transit',
    },
  },
  hi: {
    breadcrumbHome: 'मुख्य पृष्ठ',
    datesHeading: 'गोचर तिथियाँ (तिरुकनिदम / लाहिड़ी पंचांग)',
    colDate: 'तिथि',
    colTransit: 'गोचर राशि',
    colPhase: 'चरण',
    colNotes: 'विवरण',
    rasiGridHeading: 'सभी 12 राशियों का गोचर फल',
    rasiGridLead: 'अपनी चंद्र राशि चुनें और करियर, धन, परिवार, स्वास्थ्य तथा पारंपरिक उपाय विस्तार से पढ़ें।',
    readFullRasi: 'पूरा राशिफल पढ़ें →',
    houseLabel: (n) => n + 'वाँ भाव',
    rahuHouseLabel: (n) => 'राहु ' + n + 'वें भाव में',
    ketuHouseLabel: (n) => 'केतु ' + n + 'वें भाव में',
    toneLabels: { auspicious: 'शुभ फल', balanced: 'संतुलित फल', caution: 'सावधानी एवं उपाय' },
    bylineRole: 'वैदिक ज्योतिषी · मोक्षिता ज्योतिषम',
    bylineMethod: 'लाहिड़ी (तिरुकनिदम) गणना · वाक्य पंचांग नोट सहित',
    faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
    ctaTitle: 'अपनी जन्म कुंडली के अनुसार सटीक गोचर फल जानना चाहते हैं?',
    ctaBody: 'गोचर फल सामान्य चंद्र राशि पर आधारित होते हैं। अपनी दशा-अंतर्दशा के अनुसार व्यक्तिगत जन्म कुंडली रिपोर्ट (₹200) या ज्योतिष परामर्श प्राप्त करें।',
    ctaJathagam: 'कुंडली रिपोर्ट (₹200)',
    ctaConsult: 'परामर्श बुक करें',
    backToHub: 'सभी 12 राशियों पर लौटें',
    prevRasi: 'पिछली राशि',
    nextRasi: 'अगली राशि',
    otherPeyarchis: 'अन्य ग्रह गोचर मार्गदर्शिकाएँ',
    relatedLinks: 'संबंधित पृष्ठ',
    sectionCareer: 'करियर एवं व्यवसाय',
    sectionFinance: 'धन एवं वित्त',
    sectionFamily: 'परिवार एवं संबंध',
    sectionHealth: 'स्वास्थ्य',
    sectionSpiritual: 'आध्यात्मिक मार्गदर्शन',
    parigaramHeading: 'पारंपरिक उपाय (परिहार)',
    phasesForRasiHeading: 'आपकी राशि के लिए गोचर भाव स्थिति',
    saniTags: {
      janma: 'जन्म शनि (साढ़ेसाती मध्य चरण)',
      viraya: 'व्यय शनि (साढ़ेसाती प्रथम चरण)',
      patha: 'पाद शनि (साढ़ेसाती अंतिम चरण)',
      ashtama: 'अष्टम शनि (ढैय्या / 8वाँ भाव)',
      ardhashtama: 'अर्थाष्टम शनि (ढैय्या / 4था भाव)',
      kandaka: 'कंटक शनि (7वाँ भाव)',
      favorable: 'शुभ शनि गोचर',
      steady: 'संतुलित शनि गोचर',
    },
  },
  te: {
    breadcrumbHome: 'హోమ్',
    datesHeading: 'గోచార తేదీలు (తిరుగణిత / లాహిరి పంచాంగం)',
    colDate: 'తేదీ',
    colTransit: 'గోచార రాశి',
    colPhase: 'దశ',
    colNotes: 'వివరాలు',
    rasiGridHeading: '12 రాశుల గోచార ఫలితాలు',
    rasiGridLead: 'మీ జన్మ రాశిని ఎంచుకుని ఉద్యోగం, ఆర్థికం, కుటుంబం, ఆరోగ్యం మరియు పరిహారాలు వివరంగా చదవండి.',
    readFullRasi: 'పూర్తి ఫలితాలు చదవండి →',
    houseLabel: (n) => n + 'వ స్థానం',
    rahuHouseLabel: (n) => 'రాహువు ' + n + 'వ స్థానం',
    ketuHouseLabel: (n) => 'కేతువు ' + n + 'వ స్థానం',
    toneLabels: { auspicious: 'శుభ ఫలితం', balanced: 'మిశ్రమ ఫలితం', caution: 'జాగ్రత్త & పరిహారం' },
    bylineRole: 'వేద జ్యోతిష్యులు · మోక్షిత జ్యోతిషం',
    bylineMethod: 'తిరుగణిత (లాహిరి) గణన · వాక్య పంచాంగ గమనికతో',
    faqHeading: 'తరచుగా అడిగే ప్రశ్నలు',
    ctaTitle: 'మీ జన్మ జాతకం ప్రకారం వ్యక్తిగత గోచార ఫలితం కావాలా?',
    ctaBody: 'గోచార ఫలితాలు సాధారణ రాశి సూచనలు మాత్రమే. మీ దశా-అంతర్దశ ఆధారంగా జాతక నివేదిక (₹200) లేదా వ్యక్తిగత సంప్రదింపు పొందండి.',
    ctaJathagam: 'జాతక నివేదిక (₹200)',
    ctaConsult: 'సంప్రదింపు బుక్ చేయండి',
    backToHub: 'అన్ని 12 రాశులకు తిరిగి వెళ్ళండి',
    prevRasi: 'మునుపటి రాశి',
    nextRasi: 'తదుపరి రాశి',
    otherPeyarchis: 'ఇతర గ్రహ గోచారాలు',
    relatedLinks: 'సంబంధిత పేజీలు',
    sectionCareer: 'ఉద్యోగం & వ్యాపారం',
    sectionFinance: 'ఆర్థికం & ధనం',
    sectionFamily: 'కుటుంబం & సంబంధాలు',
    sectionHealth: 'ఆరోగ్యం',
    sectionSpiritual: 'ఆధ్యాత్మిక మార్గదర్శనం',
    parigaramHeading: 'సంప్రదాయ పరిహారాలు',
    phasesForRasiHeading: 'మీ రాశికి గోచార స్థాన వివరాలు',
    saniTags: {
      janma: 'జన్మ శని (ఏలినాటి శని మధ్య దశ)',
      viraya: 'వ్యయ శని (ఏలినాటి శని ప్రారంభం)',
      patha: 'పాద శని (ఏలినాటి శని చివరి దశ)',
      ashtama: 'అష్టమ శని (8వ స్థానం)',
      ardhashtama: 'అర్ధాష్టమ శని (4వ స్థానం)',
      kandaka: 'కంటక శని (7వ స్థానం)',
      favorable: 'శుభ శని గోచారం',
      steady: 'మిశ్రమ శని గోచారం',
    },
  },
  ml: {
    breadcrumbHome: 'ഹോം',
    datesHeading: 'ഗ്രഹ മാറ്റ തീയതികൾ (തിരുക്കണിത / ലാഹിരി പഞ്ചാംഗം)',
    colDate: 'തീയതി',
    colTransit: 'മാറ്റം സംഭവിക്കുന്ന രാശി',
    colPhase: 'ഘട്ടം',
    colNotes: 'വിശദാംശങ്ങൾ',
    rasiGridHeading: '12 രാശികളുടെ ഫലങ്ങൾ',
    rasiGridLead: 'നിങ്ങളുടെ ജന്മരാശി തിരഞ്ഞെടുത്ത് തൊഴിൽ, ധനം, കുടുംബം, ആരോഗ്യം, പരിഹാരങ്ങൾ എന്നിവ വിശദമായി വായിക്കുക.',
    readFullRasi: 'പൂർണ്ണ ഫലം വായിക്കുക →',
    houseLabel: (n) => n + '-ാം ഭാവം',
    rahuHouseLabel: (n) => 'രാഹു ' + n + '-ാം ഭാവത്തിൽ',
    ketuHouseLabel: (n) => 'കേതു ' + n + '-ാം ഭാവത്തിൽ',
    toneLabels: { auspicious: 'ശുഭ ഫലം', balanced: 'മിശ്ര ഫലം', caution: 'ശ്രദ്ധയും പരിഹാരവും' },
    bylineRole: 'വേദ ജ്യോതിഷി · മോക്ഷിത ജ്യോതിഷം',
    bylineMethod: 'തിരുക്കണിത (ലാഹിരി) ഗണന · വാക്യ പഞ്ചാംഗ കുറിപ്പോടെ',
    faqHeading: 'പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ',
    ctaTitle: 'നിങ്ങളുടെ ജാതകം അടിസ്ഥാനമാക്കിയുള്ള കൃത്യമായ ഫലം വേണോ?',
    ctaBody: 'ഗോചാര ഫലങ്ങൾ പൊതുവായ രാശി സൂചനകളാണ്. ദശാ-അപഹാരങ്ങൾ ഉൾപ്പെടുത്തിയ വ്യക്തിഗത ജാതക റിപ്പോർട്ട് (₹200) അല്ലെങ്കിൽ കൺസൾട്ടേഷൻ നേടുക.',
    ctaJathagam: 'ജാതക റിപ്പോർട്ട് (₹200)',
    ctaConsult: 'കൺസൾട്ടേഷൻ ബുക്ക് ചെയ്യുക',
    backToHub: 'എല്ലാ 12 രാശികളിലേക്കും മടങ്ങുക',
    prevRasi: 'മുമ്പത്തെ രാശി',
    nextRasi: 'അടുത്ത രാശി',
    otherPeyarchis: 'മറ്റു ഗ്രഹ മാറ്റ ഗൈഡുകൾ',
    relatedLinks: 'ബന്ധപ്പെട്ട പേജുകൾ',
    sectionCareer: 'തൊഴിലും ബിസിനസും',
    sectionFinance: 'ധനവും സാമ്പത്തികവും',
    sectionFamily: 'കുടുംബവും ബന്ധങ്ങളും',
    sectionHealth: 'ആരോഗ്യം',
    sectionSpiritual: 'ആധ്യാത്മിക മാർഗ്ഗനിർദ്ദേശം',
    parigaramHeading: 'പരമ്പരാഗത പരിഹാരങ്ങൾ',
    phasesForRasiHeading: 'നിങ്ങളുടെ രാശിക്കുള്ള ഗ്രഹ ഭാവ നിലകൾ',
    saniTags: {
      janma: 'ജന്മ ശനി (ഏഴരശ്ശനി മധ്യഘട്ടം)',
      viraya: 'വ്യയ ശനി (ഏഴരശ്ശനി ആരംഭം)',
      patha: 'പാദ ശനി (ഏഴരശ്ശനി അവസാനഘട്ടം)',
      ashtama: 'അഷ്ടമ ശനി (8-ാം ഭാവം)',
      ardhashtama: 'അർദ്ധാഷ്ടമ ശനി (4-ാം ഭാവം)',
      kandaka: 'കണ്ടക ശനി (7-ാം ഭാവം)',
      favorable: 'അനുകൂല ശനി മാറ്റം',
      steady: 'മിശ്ര ശനി മാറ്റം',
    },
  },
  kn: {
    breadcrumbHome: 'ಮುಖಪುಟ',
    datesHeading: 'ಗೋಚಾರ ದಿನಾಂಕಗಳು (ತಿರುಗಣಿತ / ಲಾಹಿರಿ ಪಂಚಾಂಗ)',
    colDate: 'ದಿನಾಂಕ',
    colTransit: 'ಗೋಚಾರ ರಾಶಿ',
    colPhase: 'ಹಂತ',
    colNotes: 'ವಿವರಗಳು',
    rasiGridHeading: '12 ರಾಶಿಗಳ ಗೋಚಾರ ಫಲಗಳು',
    rasiGridLead: 'ನಿಮ್ಮ ಚಂದ್ರ ರಾಶಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ವೃತ್ತಿ, ಆರ್ಥಿಕ, ಕುಟುಂಬ, ಆರೋಗ್ಯ ಮತ್ತು ಪರಿಹಾರಗಳನ್ನು ಓದಿ.',
    readFullRasi: 'ಪೂರ್ಣ ಫಲ ಓದಿ →',
    houseLabel: (n) => n + 'ನೇ ಮನೆ',
    rahuHouseLabel: (n) => 'ರಾಹು ' + n + 'ನೇ ಮನೆಯಲ್ಲಿ',
    ketuHouseLabel: (n) => 'ಕೇತು ' + n + 'ನೇ ಮನೆಯಲ್ಲಿ',
    toneLabels: { auspicious: 'ಶುಭ ಫಲ', balanced: 'ಮಿಶ್ರ ಫಲ', caution: 'ಎಚ್ಚರಿಕೆ & ಪರಿಹಾರ' },
    bylineRole: 'ವೇದ ಜ್ಯೋತಿಷಿ · ಮೋಕ್ಷಿತಾ ಜ್ಯೋತಿಷ್ಯಂ',
    bylineMethod: 'ತಿರುಗಣಿತ (ಲಾಹಿರಿ) ಗಣನೆ · ವಾಕ್ಯ ಪಂಚಾಂಗ ಟಿಪ್ಪಣಿಯೊಂದಿಗೆ',
    faqHeading: 'ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
    ctaTitle: 'ನಿಮ್ಮ ಜನ್ಮ ಜಾತಕದ ಆಧಾರದ ಮೇಲೆ ನಿಖರ ಗೋಚಾರ ಫಲ ಬೇಕೇ?',
    ctaBody: 'ಗೋಚಾರ ಫಲಗಳು ಸಾಮಾನ್ಯ ರಾಶಿ ಸೂಚನೆಗಳಾಗಿವೆ. ದಶಾ-ಭುಕ್ತಿ ಒಳಗೊಂಡ ವೈಯಕ್ತಿಕ ಜಾತಕ ವರದಿ (₹200) ಅಥವಾ ಜ್ಯೋತಿಷ್ಯ ಸಲಹೆ ಪಡೆಯಿರಿ.',
    ctaJathagam: 'ಜಾತಕ ವರದಿ (₹200)',
    ctaConsult: 'ಸಲಹೆ ಬುಕ್ ಮಾಡಿ',
    backToHub: 'ಎಲ್ಲಾ 12 ರಾಶಿಗಳಿಗೆ ಹಿಂತಿರುಗಿ',
    prevRasi: 'ಹಿಂದಿನ ರಾಶಿ',
    nextRasi: 'ಮುಂದಿನ ರಾಶಿ',
    otherPeyarchis: 'ಇತರ ಗ್ರಹ ಗೋಚಾರ ಮಾರ್ಗದರ್ಶಿಗಳು',
    relatedLinks: 'ಸಂಬಂಧಿತ ಪುಟಗಳು',
    sectionCareer: 'ವೃತ್ತಿ & ಉದ್ಯೋಗ',
    sectionFinance: 'ಆರ್ಥಿಕ & ಧನ',
    sectionFamily: 'ಕುಟುಂಬ & ಸಂಬಂಧಗಳು',
    sectionHealth: 'ಆರೋಗ್ಯ',
    sectionSpiritual: 'ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶನ',
    parigaramHeading: 'ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳು',
    phasesForRasiHeading: 'ನಿಮ್ಮ ರಾಶಿಗೆ ಗೋಚಾರ ಮನೆ ಸ್ಥಿತಿ',
    saniTags: {
      janma: 'ಜನ್ಮ ಶನಿ (ಸಾಡೇಸಾತಿ ಮಧ್ಯ ಹಂತ)',
      viraya: 'ವ್ಯಯ ಶನಿ (ಸಾಡೇಸಾತಿ ಆರಂಭ)',
      patha: 'ಪಾದ ಶನಿ (ಸಾಡೇಸಾತಿ ಅಂತಿಮ ಹಂತ)',
      ashtama: 'ಅಷ್ಟಮ ಶನಿ (8ನೇ ಮನೆ)',
      ardhashtama: 'ಅರ್ಧಾಷ್ಟಮ ಶನಿ (4ನೇ ಮನೆ)',
      kandaka: 'ಕಂಟಕ ಶನಿ (7ನೇ ಮನೆ)',
      favorable: 'ಶುಭ ಶನಿ ಗೋಚಾರ',
      steady: 'ಸಮತೋಲಿತ ಶನಿ ಗೋಚಾರ',
    },
  },
  mr: {
    breadcrumbHome: 'मुख्यपृष्ठ',
    datesHeading: 'गोचर तारखा (तिरुकनिदम / लाहिरी पंचांग)',
    colDate: 'तारीख',
    colTransit: 'गोचर राशी',
    colPhase: 'टप्पा',
    colNotes: 'तपशील',
    rasiGridHeading: 'सर्व 12 राशींचे गोचर फळ',
    rasiGridLead: 'तुमची चंद्र राशी निवडा आणि करिअर, अर्थ, कुटुंब, आरोग्य व पारंपरिक उपाय सविस्तर वाचा.',
    readFullRasi: 'संपूर्ण राशीभविष्य वाचा →',
    houseLabel: (n) => n + 'वे स्थान',
    rahuHouseLabel: (n) => 'राहू ' + n + 'व्या स्थानी',
    ketuHouseLabel: (n) => 'केतू ' + n + 'व्या स्थानी',
    toneLabels: { auspicious: 'शुभ फळ', balanced: 'संतुलित फळ', caution: 'काळजी व उपाय' },
    bylineRole: 'वैदिक ज्योतिषी · मोक्षिता ज्योतिषम',
    bylineMethod: 'लाहिरी (तिरुकनिदम) गणना · वाक्य पंचांग टीपसह',
    faqHeading: 'नेहमी विचारले जाणारे प्रश्न',
    ctaTitle: 'तुमच्या जन्मकुंडलीनुसार अचूक गोचर फळ हवे आहे का?',
    ctaBody: 'गोचर फळ हे सामान्य चंद्र राशीचे संकेत आहेत. दशा-अंतर्दशेसह वैयक्तिक जन्मकुंडली अहवाल (₹200) किंवा ज्योतिष सल्ला मिळवा.',
    ctaJathagam: 'कुंडली अहवाल (₹200)',
    ctaConsult: 'सल्लामसलत बुक करा',
    backToHub: 'सर्व 12 राशींवर परत जा',
    prevRasi: 'मागील राशी',
    nextRasi: 'पुढील राशी',
    otherPeyarchis: 'इतर ग्रह गोचर मार्गदर्शक',
    relatedLinks: 'संबंधित पृष्ठे',
    sectionCareer: 'करिअर व व्यवसाय',
    sectionFinance: 'आर्थिक व संपत्ती',
    sectionFamily: 'कुटुंब व नातेसंबंध',
    sectionHealth: 'आरोग्य',
    sectionSpiritual: 'आध्यात्मिक मार्गदर्शन',
    parigaramHeading: 'पारंपरिक उपाय',
    phasesForRasiHeading: 'तुमच्या राशीसाठी गोचर स्थान स्थिती',
    saniTags: {
      janma: 'जन्म शनी (साडेसाती मधला टप्पा)',
      viraya: 'व्यय शनी (साडेसाती पहिला टप्पा)',
      patha: 'पाद शनी (साडेसाती शेवटचा टप्पा)',
      ashtama: 'अष्टम शनी (8वे स्थान)',
      ardhashtama: 'अर्धाष्टम शनी (4थे स्थान)',
      kandaka: 'कंटक शनी (7वे स्थान)',
      favorable: 'शुभ शनी गोचर',
      steady: 'संतुलित शनी गोचर',
    },
  },
  bn: {
    breadcrumbHome: 'হোম',
    datesHeading: 'গোচর তারিখ (তিরুকণিতম / লাহিড়ী পঞ্জিকা)',
    colDate: 'তারিখ',
    colTransit: 'গোচর রাশি',
    colPhase: 'পর্যায়',
    colNotes: 'বিবরণ',
    rasiGridHeading: '১২টি রাশির গোচর ফল',
    rasiGridLead: 'আপনার চন্দ্র রাশি নির্বাচন করুন এবং কর্মজীবন, অর্থ, পরিবার, স্বাস্থ্য ও প্রতিকার বিস্তারিত পড়ুন।',
    readFullRasi: 'সম্পূর্ণ রাশিফল পড়ুন →',
    houseLabel: (n) => n + 'ম ভাব',
    rahuHouseLabel: (n) => 'রাহু ' + n + 'ম ভাবে',
    ketuHouseLabel: (n) => 'কেতু ' + n + 'ম ভাবে',
    toneLabels: { auspicious: 'শুভ ফল', balanced: 'মিশ্র ও স্থিতিশীল', caution: 'সতর্কতা ও প্রতিকার' },
    bylineRole: 'বৈদিক জ্যোতিষী · মোক্ষিতা জ্যোতিষম',
    bylineMethod: 'লাহিড়ী (তিরুকণিতম) গণনা · বাক্য পঞ্জিকার নোটসহ',
    faqHeading: 'সাধারণ জিজ্ঞাসিত প্রশ্নাবলী',
    ctaTitle: 'আপনার জন্ম কুষ্ঠি অনুযায়ী ব্যক্তিগত গোচর ফল জানতে চান?',
    ctaBody: 'গোচর ফল সাধারণ চন্দ্র রাশির ইঙ্গিত। আপনার দশা-অন্তর্দশা অনুযায়ী ব্যক্তিগত জন্ম কুষ্ঠি রিপোর্ট (₹200) বা পরামর্শ নিন।',
    ctaJathagam: 'কুষ্ঠি রিপোর্ট (₹200)',
    ctaConsult: 'পরামর্শ বুক করুন',
    backToHub: 'সব ১২টি রাশিতে ফিরুন',
    prevRasi: 'পূর্ববর্তী রাশি',
    nextRasi: 'পরবর্তী রাশি',
    otherPeyarchis: 'অন্যান্য গ্রহ গোচর নির্দেশিকা',
    relatedLinks: 'সম্পর্কিত পৃষ্ঠা',
    sectionCareer: 'কর্মজীবন ও ব্যবসা',
    sectionFinance: 'অর্থ ও সম্পদ',
    sectionFamily: 'পরিবার ও সম্পর্ক',
    sectionHealth: 'স্বাস্থ্য',
    sectionSpiritual: 'আধ্যাত্মিক নির্দেশনা',
    parigaramHeading: 'ঐতিহ্যবাহী প্রতিকার',
    phasesForRasiHeading: 'আপনার রাশির জন্য গোচর ভাব অবস্থান',
    saniTags: {
      janma: 'জন্ম শনি (সাড়ে সাতির মধ্য পর্যায়)',
      viraya: 'ব্যয় শনি (সাড়ে সাতির প্রথম পর্যায়)',
      patha: 'পাদ শনি (সাড়ে সাতির শেষ পর্যায়)',
      ashtama: 'অষ্টম শনি (৮ম ভাব)',
      ardhashtama: 'অর্ধাষ্টম শনি (৪র্থ ভাব)',
      kandaka: 'কণ্টক শনি (৭ম ভাব)',
      favorable: 'শুভ শনি গোচর',
      steady: 'সুষম শনি গোচর',
    },
  },
  gu: {
    breadcrumbHome: 'હોમ',
    datesHeading: 'ગોચર તારીખો (તિરુકનિદમ / લાહિરી પંચાંગ)',
    colDate: 'તારીખ',
    colTransit: 'ગોચર રાશિ',
    colPhase: 'તબક્કો',
    colNotes: 'વિગતો',
    rasiGridHeading: 'તમામ 12 રાશિઓનું ગોચર ફળ',
    rasiGridLead: 'તમારી ચંદ્ર રાશિ પસંદ કરો અને કારકિર્દી, નાણાં, પરિવાર, આરોગ્ય અને પરંપરાગત ઉપાયો વિગતવાર વાંચો.',
    readFullRasi: 'સંપૂર્ણ રાશિફળ વાંચો →',
    houseLabel: (n) => n + 'મું સ્થાન',
    rahuHouseLabel: (n) => 'રાહુ ' + n + 'મા સ્થાને',
    ketuHouseLabel: (n) => 'કેતુ ' + n + 'મા સ્થાને',
    toneLabels: { auspicious: 'શુભ ફળ', balanced: 'સંતુલિત ફળ', caution: 'સાવચેતી અને ઉપાય' },
    bylineRole: 'વૈદિક જ્યોતિષી · મોક્ષિતા જ્યોતિષમ',
    bylineMethod: 'લાહિરી (તિરુકનિદમ) ગણતરી · વાક્ય પંચાંગ નોંધ સાથે',
    faqHeading: 'વારંવાર પૂછાતા પ્રશ્નો',
    ctaTitle: 'તમારી જન્મ કુંડળી મુજબ સચોટ ગોચર ફળ જાણવું છે?',
    ctaBody: 'ગોચર ફળ સામાન્ય ચંદ્ર રાશિના સંકેત છે. તમારી દશા-અંતર્દશા મુજબ વ્યક્તિગત જન્મ કુંડળી રિપોર્ટ (₹200) અથવા સલાહ મેળવો.',
    ctaJathagam: 'કુંડળી રિપોર્ટ (₹200)',
    ctaConsult: 'સલાહ બુક કરો',
    backToHub: 'બધી 12 રાશિઓ પર પાછા જાઓ',
    prevRasi: 'અગાઉની રાશિ',
    nextRasi: 'આગળની રાશિ',
    otherPeyarchis: 'અન્ય ગ્રહ ગોચર માર્ગદર્શિકા',
    relatedLinks: 'સંબંધિત પૃષ્ઠો',
    sectionCareer: 'કારકિર્દી અને વ્યવસાય',
    sectionFinance: 'નાણાં અને સંપત્તિ',
    sectionFamily: 'પરિવાર અને સંબંધો',
    sectionHealth: 'આરોગ્ય',
    sectionSpiritual: 'આધ્યાત્મિક માર્ગદર્શન',
    parigaramHeading: 'પરંપરાગત ઉપાયો',
    phasesForRasiHeading: 'તમારી રાશિ માટે ગોચર સ્થાન સ્થિતિ',
    saniTags: {
      janma: 'જન્મ શનિ (સાડાસાતી મધ્ય તબક્કો)',
      viraya: 'વ્યય શનિ (સાડાસાતી પ્રથમ તબક્કો)',
      patha: 'પાદ શનિ (સાડાસાતી અંતિમ તબક્કો)',
      ashtama: 'અષ્ટમ શનિ (8મું સ્થાન)',
      ardhashtama: 'અર્ધાષ્ટમ શનિ (4થું સ્થાન)',
      kandaka: 'કંટક શનિ (7મું સ્થાન)',
      favorable: 'શુભ શનિ ગોચર',
      steady: 'સંતુલિત શનિ ગોચર',
    },
  },
}

export const PEYARCHI_HUBS: Record<PeyarchiKey, PeyarchiHubMeta> = {
  guru: {
    key: 'guru',
    basePath: '/guru-peyarchi-2027',
    yearsLabel: '2027',
    planetSymbol: '♃',
    accent: 'gold',
    phases: [
      {
        dateIso: '2027-01-25',
        dateLabel: {
          ta: '25 ஜனவரி 2027', en: '25 Jan 2027', hi: '25 जनवरी 2027', te: '25 జనవరి 2027',
          ml: '25 ജനുവരി 2027', kn: '25 ಜನವರಿ 2027', mr: '25 जानेवारी 2027', bn: '২৫ জানুয়ারি ২০২৭', gu: '25 જાન્યુઆરી 2027',
        },
        sign: 'kadagam',
        phaseLabel: {
          ta: 'வக்ர பெயர்ச்சி (உச்சம்)', en: 'Retrograde Entry (Exalted)', hi: 'वक्री प्रवेश (उच्च राशि)', te: 'వక్ర ప్రవేశం (ఉచ్చ రాశి)',
          ml: 'വക്ര പ്രവേശം (ഉച്ച രാശി)', kn: 'ವಕ್ರ ಪ್ರವೇಶ (ಉಚ್ಚ ರಾಶಿ)', mr: 'वक्री प्रवेश (उच्च राशी)', bn: 'বক্রী প্রবেশ (তুঙ্গী রাশি)', gu: 'વક્રી પ્રવેશ (ઉચ્ચ રાશિ)',
        },
        note: {
          ta: 'குரு பகவான் வக்ர கதியில் கடக ராசிக்குள் (உச்ச வீடு) மீண்டும் பிரவேசிக்கிறார்.',
          en: 'Jupiter moves retrograde into exalted Cancer (Kadagam), reviving spiritual wisdom and family support.',
          hi: 'बृहस्पति वक्री गति से अपनी उच्च राशि कर्क में प्रवेश करते हैं।',
          te: 'గురువు వక్ర గతిలో తన ఉచ్చ రాశి అయిన కర్కాటకంలోకి ప్రవేశిస్తారు.',
          ml: 'വ്യാഴം വക്രഗതിയിൽ ഉച്ചരാശിയായ കർക്കടകത്തിലേക്ക് പ്രവേശിക്കുന്നു.',
          kn: 'ಗುರು ವಕ್ರಗತಿಯಲ್ಲಿ ಉಚ್ಚ ರಾಶಿಯಾದ ಕರ್ಕಾಟಕಕ್ಕೆ ಪ್ರವೇಶಿಸುತ್ತಾರೆ.',
          mr: 'गुरू वक्री गतीने उच्च राशी असलेल्या कर्क राशीत प्रवेश करतात.',
          bn: 'বৃহস্পতি বক্রী গতিতে তুঙ্গী রাশি কর্কটে প্রবেশ করেন।',
          gu: 'ગુરુ વક્રી ગતિએ ઉચ્ચ રાશિ કર્કમાં પ્રવેશ કરે છે.',
        },
      },
      {
        dateIso: '2027-06-26',
        dateLabel: {
          ta: '26 ஜூன் 2027', en: '26 Jun 2027', hi: '26 जून 2027', te: '26 జూన్ 2027',
          ml: '26 ജൂൺ 2027', kn: '26 ಜೂನ್ 2027', mr: '26 जून 2027', bn: '২৬ জুন ২০২৭', gu: '26 જૂન 2027',
        },
        sign: 'simmam',
        phaseLabel: {
          ta: 'நேர் கதி பெயர்ச்சி', en: 'Direct Re-entry', hi: 'मार्गी पुनः प्रवेश', te: 'మార్గి పునః ప్రవేశం',
          ml: 'നേർഗതി പുനഃപ്രവേശം', kn: 'ನೇರ ಗತಿ ಪುನಃ ಪ್ರವೇಶ', mr: 'मार्गी पुन्हा प्रवेश', bn: 'মার্গী পুনঃপ্রবেশ', gu: 'માર્ગી પુનઃ પ્રવેશ',
        },
        note: {
          ta: 'குரு பகவான் நேர் கதியில் சிம்ம ராசிக்குள் மீண்டும் நுழைகிறார்; தலைமைத்துவம், கல்வி மற்றும் சுப காரியங்களுக்கு வலுவான காலம்.',
          en: 'Jupiter re-enters Leo (Simham) in direct motion, activating leadership, confidence, and auspicious ceremonies.',
          hi: 'बृहस्पति मार्गी होकर सिंह राशि में पुनः प्रवेश करते हैं; नेतृत्व और शुभ कार्यों का समय।',
          te: 'గురువు నేరుగా సింహ రాశిలోకి తిరిగి ప్రవేశిస్తారు; శుభ కార్యాలకు అనుకూల కాలం.',
          ml: 'വ്യാഴം നേർഗതിയിൽ ചിങ്ങം രാശിയിലേക്ക് വീണ്ടും പ്രവേശിക്കുന്നു.',
          kn: 'ಗುರು ನೇರ ಗತಿಯಲ್ಲಿ ಸಿಂಹ ರಾಶಿಗೆ ಮರಳುತ್ತಾರೆ; ಶುಭ ಕಾರ್ಯಗಳಿಗೆ ಉತ್ತಮ ಕಾಲ.',
          mr: 'गुरू मार्गी गतीने सिंह राशीत पुन्हा प्रवेश करतात; नेतृत्व आणि शुभ कार्यांचा काळ.',
          bn: 'বৃহস্পতি মার্গী গতিতে পুনরায় সিংহ রাশিতে প্রবেশ করেন।',
          gu: 'ગુરુ માર્ગી ગતિએ સિંહ રાશિમાં પુનઃ પ્રવેશ કરે છે.',
        },
      },
      {
        dateIso: '2027-11-26',
        dateLabel: {
          ta: '26 நவம்பர் 2027', en: '26 Nov 2027', hi: '26 नवंबर 2027', te: '26 నవంబర్ 2027',
          ml: '26 നവംബർ 2027', kn: '26 ನವೆಂಬರ್ 2027', mr: '26 नोव्हेंबर 2027', bn: '২৬ নভেম্বর ২০২৭', gu: '26 નવેમ્બર 2027',
        },
        sign: 'kanni',
        phaseLabel: {
          ta: 'அதிசார / புதிய பெயர்ச்சி', en: 'Entry into Virgo', hi: 'कन्या राशि प्रवेश', te: 'కన్య రాశి ప్రవేశం',
          ml: 'കന്നി രാശി പ്രവേശം', kn: 'ಕನ್ಯಾ ರಾಶಿ ಪ್ರವೇಶ', mr: 'कन्या राशीत प्रवेश', bn: 'কন্যা রাশিতে প্রবেশ', gu: 'કન્યા રાશિ પ્રવેશ',
        },
        note: {
          ta: 'குரு பகவான் கன்னி ராசிக்குள் பிரவேசிக்கிறார்; திட்டமிடல், சேவை, திறன் மேம்பாடு மற்றும் ஒழுக்கமான வளர்ச்சிக்கு முக்கியம்.',
          en: 'Jupiter enters Virgo (Kanni), emphasizing careful planning, skill mastery, service, and steady financial discipline.',
          hi: 'बृहस्पति कन्या राशि में प्रवेश करते हैं; योजना, कौशल और अनुशासित प्रगति का समय।',
          te: 'గురువు కన్య రాశిలోకి ప్రవేశిస్తారు; ప్రణాళిక మరియు ఆర్థిక క్రమశిక్షణకు ప్రాధాన్యం.',
          ml: 'വ്യാഴം കന്നി രാശിയിലേക്ക് പ്രവേശിക്കുന്നു; ആസൂത്രണവും സാമ്പത്തിക അച്ചടക്കവും പ്രധാനം.',
          kn: 'ಗುರು ಕನ್ಯಾ ರಾಶಿಗೆ ಪ್ರವೇಶಿಸುತ್ತಾರೆ; ಯೋಜನೆ ಮತ್ತು ಕೌಶಲ್ಯ ವೃದ್ಧಿಗೆ ಮಹತ್ವ.',
          mr: 'गुरू कन्या राशीत प्रवेश करतात; नियोजन आणि शिस्तबद्ध प्रगतीचा काळ.',
          bn: 'বৃহস্পতি কন্যা রাশিতে প্রবেশ করেন; পরিকল্পনা ও দক্ষতা বৃদ্ধির সময়।',
          gu: 'ગુરુ કન્યા રાશિમાં પ્રવેશ કરે છે; આયોજન અને નાણાકીય શિસ્તનો સમય.',
        },
      },
    ],
    title: {
      ta: 'குரு பெயர்ச்சி 2027 பலன்கள் – 12 ராசிகளுக்கும் தேதி & பரிகாரம் | Aanmeega Sudar',
      en: 'Guru Peyarchi 2027 Dates & Predictions for 12 Rasis | Aanmeega Sudar',
      hi: 'गुरु गोचर 2027: तिथि और 12 राशियों का राशिफल | Aanmeega Sudar',
      te: 'గురు గోచారం 2027: తేదీలు & 12 రాశుల ఫలితాలు | Aanmeega Sudar',
      ml: 'വ്യാഴ മാറ്റം 2027: തീയതിയും 12 രാശികളുടെ ഫലവും | Aanmeega Sudar',
      kn: 'ಗುರು ಗೋಚಾರ 2027: ದಿನಾಂಕ & 12 ರಾಶಿಗಳ ಫಲ | Aanmeega Sudar',
      mr: 'गुरू गोचर 2027: तारीख आणि 12 राशींचे भविष्य | Aanmeega Sudar',
      bn: 'বৃহস্পতি গোচর ২০২৭: তারিখ ও ১২ রাশির রাশিফল | Aanmeega Sudar',
      gu: 'ગુરુ ગોચર 2027: તારીખ અને 12 રાશિઓનું રાશિફળ | Aanmeega Sudar',
    },
    h1: {
      ta: 'குரு பெயர்ச்சி 2027: தேதிகள் மற்றும் 12 ராசி பலன்கள்',
      en: 'Guru Peyarchi 2027 (Jupiter Transit): Dates & 12 Rasi Palan',
      hi: 'गुरु गोचर 2027: सही तारीख और सभी 12 राशियों पर प्रभाव',
      te: 'గురు గోచారం 2027 (గురు పెయర్చి): తేదీలు మరియు రాశి ఫలాలు',
      ml: 'വ്യാഴ മാറ്റം 2027 (ഗുരു പെയർച്ചി): 12 രാശി ഫലം',
      kn: 'ಗುರು ಗೋಚಾರ 2027: ದಿನಾಂಕಗಳು ಮತ್ತು 12 ರಾಶಿ ಫಲಗಳು',
      mr: 'गुरू गोचर 2027: तारखा आणि 12 राशींचे संपूर्ण फळ',
      bn: 'বৃহস্পতি গোচর ২০২৭: তারিখ ও ১২ রাশির বিস্তারিত ফল',
      gu: 'ગુરુ ગોચર 2027: તારીખો અને 12 રાશિઓનું સંપૂર્ણ ફળ',
    },
    shortName: {
      ta: 'குரு பெயர்ச்சி 2027', en: 'Guru Peyarchi 2027', hi: 'गुरु गोचर 2027', te: 'గురు గోచారం 2027',
      ml: 'വ്യാഴ മാറ്റം 2027', kn: 'ಗುರು ಗೋಚಾರ 2027', mr: 'गुरू गोचर 2027', bn: 'বৃহস্পতি গোচর ২০২৭', gu: 'ગુરુ ગોચર 2027',
    },
    kicker: {
      ta: 'குரு பெயர்ச்சி வழிகாட்டி · 2027', en: 'Jupiter Transit Guide · 2027', hi: 'बृहस्पति गोचर मार्गदर्शिका · 2027',
      te: 'గురు గోచార మార్గదర్శి · 2027', ml: 'വ്യാഴ മാറ്റ ഗൈഡ് · 2027', kn: 'ಗುರು ಗೋಚಾರ ಮಾರ್ಗದರ್ಶಿ · 2027',
      mr: 'गुरू गोचर मार्गदर्शक · 2027', bn: 'বৃহস্পতি গোচর নির্দেশিকা · ২০২৭', gu: 'ગુરુ ગોચર માર્ગદર્શિકા · 2027',
    },
    lead: {
      ta: '2027-ஆம் ஆண்டில் குரு பகவான் கடகம் (ஜனவரி 25), சிம்மம் (ஜூன் 26), மற்றும் கன்னி (நவம்பர் 26) ஆகிய மூன்று ராசிகளில் சஞ்சரிக்கிறார். திருக்கணித பஞ்சாங்க அடிப்படையில் 12 ராசிகளுக்கான பலன்கள் மற்றும் பாரம்பரிய பரிகாரங்கள்.',
      en: 'In 2027, Jupiter transits three zodiac signs—Cancer (25 Jan), Leo (26 Jun), and Virgo (26 Nov) per Thirukanidham (Lahiri) Panchangam. Explore exact house positions, predictions, and traditional remedies for all 12 Rasis.',
      hi: 'वर्ष 2027 में देवगुरु बृहस्पति कर्क (25 जनवरी), सिंह (26 जून) और कन्या (26 नवंबर) राशियों में गोचर करेंगे। लाहिड़ी पंचांग के अनुसार सभी 12 राशियों का फल और उपाय पढ़ें।',
      te: '2027లో గురు గ్రహం కర్కాటకం (జనవరి 25), సింహం (జూన్ 26), కన్య (నవంబర్ 26) రాశులలో సంచరిస్తుంది. తిరుగణిత పంచాంగం ప్రకారం 12 రాశుల ఫలితాలు మరియు పరిహారాలు.',
      ml: '2027-ൽ വ്യാഴം കർക്കടകം (ജനുവരി 25), ചിങ്ങം (ജൂൺ 26), കന്നി (നവംബർ 26) രാശികളിലൂടെ സഞ്ചരിക്കുന്നു. തിരുക്കണിത പഞ്ചാംഗപ്രകാരം 12 രാശികളുടെ ഫലവും പരിഹാരങ്ങളും.',
      kn: '2027ರಲ್ಲಿ ಗುರು ಗ್ರಹವು ಕರ್ಕಾಟಕ (ಜನವರಿ 25), ಸಿಂಹ (ಜೂನ್ 26) ಮತ್ತು ಕನ್ಯಾ (ನವೆಂಬರ್ 26) ರಾಶಿಗಳಲ್ಲಿ ಸಂಚರಿಸುತ್ತದೆ. ತಿರುಗಣಿತ ಪಂಚಾಂಗದ ಪ್ರಕಾರ 12 ರಾಶಿಗಳ ಫಲ ಮತ್ತು ಪರಿಹಾರಗಳು.',
      mr: '2027 मध्ये गुरू ग्रह कर्क (25 जानेवारी), सिंह (26 जून) आणि कन्या (26 नोव्हेंबर) राशींत गोचर करेल. लाहिरी पंचांगानुसार सर्व 12 राशींचे फळ व उपाय.',
      bn: '২০২৭ সালে বৃহস্পতি কর্কট (২৫ জানুয়ারি), সিংহ (২৬ জুন) এবং কন্যা (২৬ নভেম্বর) রাশিতে গোচর করবেন। লাহিড়ী পঞ্জিকা অনুযায়ী ১২টি রাশির ফল ও প্রতিকার।',
      gu: '2027 માં ગુરુ ગ્રહ કર્ક (25 જાન્યુઆરી), સિંહ (26 જૂન) અને કન્યા (26 નવેમ્બર) રાશિઓમાં ગોચર કરશે. લાહિરી પંચાંગ મુજબ 12 રાશિઓનું ફળ અને ઉપાયો.',
    },
    overview: {
      ta: [
        'வேத ஜோதிடத்தில் குரு பகவான் தனம், புத்திரம், கல்வி, ஆன்மீகம், திருமணம் மற்றும் சுப காரியங்களுக்கு அதிபதியாக விளங்குகிறார். சந்திர ராசியிலிருந்து 2, 5, 7, 9, 11 ஆகிய இடங்களில் குரு சஞ்சரிக்கும்போது மிகுந்த நற்பலன்கள் ஏற்படும்.',
        '2027-ஆம் ஆண்டு குரு பகவானின் மூன்று கட்ட சஞ்சாரம் காரணமாக ஒவ்வொரு ராசிக்கும் ஆண்டின் முற்பகுதி, மத்திய பகுதி மற்றும் இறுதிப் பகுதியில் மாறுபட்ட வாய்ப்புகளும் பாடங்களும் அமையும். குறிப்பாக குருவின் 5, 7, 9-ஆம் பார்வைகள் பல ராசிகளுக்கு தோஷ நிவர்த்தி தரும்.',
      ],
      en: [
        'In Vedic astrology, Guru (Jupiter) governs wisdom, wealth, children, marriage, dharma, and auspicious expansion. When Jupiter transits the 2nd, 5th, 7th, 9th, or 11th house from your Moon sign (Janma Rasi), it traditionally brings growth, clarity, and timely support.',
        'Because 2027 features three distinct Jupiter phases across Cancer, Leo, and Virgo, each Rasi experiences shifting momentum through the year. Even when Jupiter occupies a challenging house, its benefic 5th, 7th, and 9th aspects soften hurdles and guide constructive effort.',
      ],
      hi: [
        'वैदिक ज्योतिष में देवगुरु बृहस्पति ज्ञान, धन, संतान, विवाह और धर्म के कारक हैं। चंद्र राशि से 2, 5, 7, 9 और 11वें भाव में गुरु का गोचर अत्यंत शुभ माना जाता है।',
        '2027 में कर्क, सिंह और कन्या—तीन राशियों में गुरु का संचरण हर राशि को वर्ष के अलग-अलग महीनों में नए अवसर और सीख देगा।',
      ],
      te: [
        'వేద జ్యోతిష్యంలో గురువు ధనం, విద్య, సంతానం, వివాహం మరియు శుభ కార్యాలకు కారకుడు. జన్మ రాశి నుండి 2, 5, 7, 9, 11 స్థానాలలో గురు సంచారం విశేష శుభ ఫలితాలను ఇస్తుంది.',
        '2027లో గురువు మూడు రాశులలో మారుతుండటంతో సంవత్సరంలోని వివిధ నెలలలో కొత్త అవకాశాలు కలుగుతాయి.',
      ],
      ml: [
        'വേദ ജ്യോതിഷത്തിൽ വ്യാഴം ജ്ഞാനം, ധനം, സന്താനം, വിവാഹം, ധർമ്മം എന്നിവയുടെ കാരകനാണ്. ജന്മരാശിയിൽ നിന്ന് 2, 5, 7, 9, 11 ഭാവങ്ങളിലെ വ്യാഴ സഞ്ചാരം ശുഭകരമാണ്.',
        '2027-ലെ മൂന്ന് ഘട്ടങ്ങളിലായുള്ള വ്യാഴ മാറ്റം ഓരോ രാശിക്കും വർഷത്തിൽ വ്യത്യസ്ത അവസരങ്ങൾ നൽകുന്നു.',
      ],
      kn: [
        'ವೇದ ಜ್ಯೋತಿಷ್ಯದಲ್ಲಿ ಗುರು ಜ್ಞಾನ, ಧನ, ಸಂತಾನ, ವಿವಾಹ ಮತ್ತು ಶುಭ ಕಾರ್ಯಗಳ ಕಾರಕ. ಚಂದ್ರ ರಾಶಿಯಿಂದ 2, 5, 7, 9, 11ನೇ ಮನೆಗಳಲ್ಲಿ ಗುರು ಸಂಚಾರ ಅತ್ಯಂತ ಶುಭ.',
        '2027ರಲ್ಲಿ ಮೂರು ರಾಶಿಗಳಲ್ಲಿ ಗುರು ಸಂಚಾರ ಇರುವುದರಿಂದ ವರ್ಷದ ವಿವಿಧ ತಿಂಗಳುಗಳಲ್ಲಿ ಹೊಸ ಅವಕಾಶಗಳು ದೊರೆಯುತ್ತವೆ.',
      ],
      mr: [
        'वैदिक ज्योतिषशास्त्रात गुरू ज्ञान, संपत्ती, संतती, विवाह आणि धर्माचे कारक आहेत. चंद्र राशीपासून 2, 5, 7, 9 आणि 11व्या स्थानी गुरूचे गोचर शुभ मानले जाते.',
        '2027 मधील तीन टप्प्यांतील गुरू गोचरामुळे वर्षाच्या विविध महिन्यांत प्रत्येक राशीला नव्या संधी मिळतात.',
      ],
      bn: [
        'বৈদিক জ্যোতিষে বৃহস্পতি জ্ঞান, সম্পদ, সন্তান, বিবাহ ও ধর্মের কারক। চন্দ্র রাশি থেকে ২, ৫, ৭, ৯ ও ১১শ ভাবে বৃহস্পতির গোচর অত্যন্ত শুভ।',
        '২০২৭ সালে তিনটি রাশিতে বৃহস্পতির সঞ্চার বছরের বিভিন্ন সময়ে প্রতিটি রাশির জন্য নতুন সুযোগ এনে দেবে।',
      ],
      gu: [
        'વૈદિક જ્યોતિષમાં ગુરુ જ્ઞાન, સંપત્તિ, સંતાન, વિવાહ અને ધર્મના કારક છે. ચંદ્ર રાશિથી 2, 5, 7, 9 અને 11મા સ્થાને ગુરુનું ગોચર અત્યંત શુભ ગણાય છે.',
        '2027 માં ત્રણ તબક્કામાં ગુરુ ગોચર દરેક રાશિને વર્ષ દરમિયાન નવી તકો અને માર્ગદર્શન આપે છે.',
      ],
    },
    vakyaNote: {
      ta: 'குறிப்பு: மேலே உள்ள தேதிகள் திருக்கணித (லஹிரி) பஞ்சாங்க கணிப்பு. வாக்கிய பஞ்சாங்கத்தைப் பின்பற்றும் கோயில்களில் பெயர்ச்சி தேதி சில நாட்கள் அல்லது வாரங்கள் மாறுபடலாம்.',
      en: 'Note: Dates above follow Thirukanidham (Lahiri Ayanamsa). Temples following Vakya Panchangam may observe the transit date a few days or weeks differently.',
      hi: 'नोट: उपरोक्त तिथियाँ तिरुकनिदम (लाहिड़ी अयनांश) पंचांग पर आधारित हैं। वाक्य पंचांग मानने वाले मंदिरों में तिथि कुछ दिन भिन्न हो सकती है।',
      te: 'గమనిక: పై తేదీలు తిరుగణిత (లాహిరి) పంచాంగం ప్రకారం గణించబడ్డాయి. వాక్య పంచాంగ తేదీలు కొన్ని రోజులు మారవచ్చు.',
      ml: 'കുറിപ്പ്: മുകളിലെ തീയതികൾ തിരുക്കണിത (ലാഹിരി) പഞ്ചാംഗം അനുസരിച്ചാണ്. വാക്യ പഞ്ചാംഗ പ്രകാരം തീയതിയിൽ ചെറിയ വ്യത്യാസം ഉണ്ടാകാം.',
      kn: 'ಗಮನಿಸಿ: ಮೇಲಿನ ದಿನಾಂಕಗಳು ತಿರುಗಣಿತ (ಲಾಹಿರಿ) ಪಂಚಾಂಗದ ಪ್ರಕಾರ ಇವೆ. ವಾಕ್ಯ ಪಂಚಾಂಗದ ದಿನಾಂಕಗಳು ಸ್ವಲ್ಪ ಭಿನ್ನವಾಗಿರಬಹುದು.',
      mr: 'टीप: वरील तारखा तिरुकनिदम (लाहिरी) पंचांगानुसार आहेत. वाक्य पंचांगानुसार तारखेत काही दिवसांचा फरक असू शकतो.',
      bn: 'দ্রষ্টব্য: উপরের তারিখগুলি লাহিড়ী (তিরুকণিতম) পঞ্জিকা অনুযায়ী। বাক্য পঞ্জিকায় তারিখের সামান্য পার্থক্য থাকতে পারে।',
      gu: 'નોંધ: ઉપરોક્ત તારીખો તિરુકનિદમ (લાહિરી) પંચાંગ મુજબ છે. વાક્ય પંચાંગ મુજબ તારીખમાં થોડો ફેરફાર હોઈ શકે છે.',
    },
    parigaramTitle: {
      ta: 'குரு பெயர்ச்சி 2027 பொதுவான பாரம்பரிய பரிகாரங்கள்',
      en: 'Traditional Guru Peyarchi 2027 Remedies (Parigaram)',
      hi: 'गुरु गोचर 2027 के पारंपरिक उपाय',
      te: 'గురు గోచారం 2027 సంప్రదాయ పరిహారాలు',
      ml: 'വ്യാഴ മാറ്റം 2027 പരമ്പരാഗത പരിഹാരങ്ങൾ',
      kn: 'ಗುರು ಗೋಚಾರ 2027 ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳು',
      mr: 'गुरू गोचर 2027 साठी पारंपरिक उपाय',
      bn: 'বৃহস্পতি গোচর ২০২৭-এর ঐতিহ্যবাহী প্রতিকার',
      gu: 'ગુરુ ગોચર 2027 માટે પરંપરાગત ઉપાયો',
    },
    parigaramItems: {
      ta: [
        'வியாழக்கிழமைகளில் ஸ்ரீ தட்சிணாமூர்த்தி அல்லது குரு பகவானுக்கு கொண்டைக்கடலை மாலை சாற்றி நெய் தீபம் ஏற்றி வழிபடவும்.',
        'ஆலங்குடி குரு தலம், திருச்செந்தூர் முருகன் அல்லது அருகிலுள்ள சிவன் கோயிலில் வியாழன் அன்று தரிசனம் செய்யவும்.',
        'குரு ஸ்தோத்திரம் அல்லது ஸ்ரீ தட்சிணாமூர்த்தி அஷ்டகம் பாராயணம் செய்வது மன அமைதியும் தெளிவும் தரும்.',
        'ஆசிரியர்கள், வேத பண்டிதர்கள், பெரியோர்களை மதித்து, மாணவர்களுக்கு கல்வி உதவி அல்லது அன்னதானம் செய்யவும்.',
      ],
      en: [
        'Offer a ghee lamp and yellow flowers or chickpea garland to Sri Dakshinamurthy / Guru Bhagavan on Thursdays.',
        'Visit Alangudi Guru Sthalam, Thiruchendur, or a nearby Shiva temple on Thursdays for peaceful darshan.',
        'Chant Guru Stotram or Dakshinamurthy Ashtakam regularly for wisdom and clarity.',
        'Respect teachers and elders, and support students with books, education aid, or anna danam.',
      ],
      hi: [
        'गुरुवार को भगवान विष्णु, बृहस्पति देव या श्री दक्षिणामूर्ति के समक्ष घी का दीपक जलाएँ और पीले पुष्प अर्पित करें।',
        'गुरु स्तोत्र या विष्णु सहस्रनाम का पाठ करें।',
        'शिक्षकों और बुजुर्गों का सम्मान करें तथा विद्यार्थियों को पुस्तकें या चने की दाल का दान करें।',
        'गुरुवार को गुरु स्तोत्र या दक्षिणामूर्ति अष्टकम का पाठ करें और विद्यार्थियों को शिक्षा सहायता दें।',
      ],
      te: [
        'గురువారాల్లో శ్రీ దక్షిణామూర్తి లేదా గురు భగవానునికి నేతి దీపం వెలిగించి శనగలు, పసుపు పుష్పాలు సమర్పించండి.',
        'గురు స్తోత్రం లేదా దక్షిణామూర్తి అష్టకం పఠించండి.',
        'గురువులను, పెద్దలను గౌరవించి విద్యార్థులకు విద్యా సహాయం లేదా అన్నదానం చేయండి.',
        'గురువారాల్లో గురు స్తోత్రం లేదా దక్షిణామూర్తి అష్టకం పఠించి విద్యార్థులకు విద్యా సహాయం చేయండి.',
      ],
      ml: [
        'വ്യാഴാഴ്ചകളിൽ ശ്രീ ദക്ഷിണാമൂർത്തിക്കും മഹാവിഷ്ണുവിനും നെയ്വിളക്ക് തെളിയിച്ച് മഞ്ഞപ്പൂക്കൾ സമർപ്പിക്കുക.',
        'ഗുരു സ്തോത്രം അല്ലെങ്കിൽ വിഷ്ണു സഹസ്രനാമം ജപിക്കുക.',
        'ഗുരുക്കന്മാരെയും മുതിർന്നവരെയും ആദരിക്കുകയും വിദ്യാർത്ഥികൾക്ക് സഹായം നൽകുകയും ചെയ്യുക.',
        'വ്യാഴാഴ്ചകളിൽ ഗുരു സ്തോത്രം അല്ലെങ്കിൽ ദക്ഷിണാമൂർത്തി അഷ്ടകം ജപിച്ച് വിദ്യാർത്ഥികൾക്ക് വിദ്യാഭ്യാസ സഹായം നൽകുക.',
      ],
      kn: [
        'ಗುರುವಾರ ಶ್ರೀ ದಕ್ಷಿಣಾಮೂರ್ತಿ ಅಥವಾ ಗುರು ಭಗವಾನರಿಗೆ ತುಪ್ಪದ ದೀಪ ಹಚ್ಚಿ ಹಳದಿ ಹೂವು, ಕಡಲೆಕಾಳು ಅರ್ಪಿಸಿ.',
        'ಗುರು ಸ್ತೋತ್ರ ಅಥವಾ ದಕ್ಷಿಣಾಮೂರ್ತಿ ಅಷ್ಟಕ ಪಠಿಸಿ.',
        'ಗುರುಗಳು ಮತ್ತು ಹಿರಿಯರಿಗೆ ಗೌರವ ನೀಡಿ, ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾದಾನ ಅಥವಾ ಅನ್ನದಾನ ಮಾಡಿ.',
        'ಗುರುವಾರದಂದು ಗುರು ಸ್ತೋತ್ರ ಅಥವಾ ದಕ್ಷಿಣಾಮೂರ್ತಿ ಅಷ್ಟಕಂ ಪಠಿಸಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶಿಕ್ಷಣ ನೆರವು ನೀಡಿ.',
      ],
      mr: [
        'गुरुवारी श्री दत्तगुरू किंवा श्री दक्षिणामूर्तींसमोर तुपाचा दिवा लावून पिवळी फुले अर्पण करा.',
        'गुरू स्तोत्र किंवा दत्त बावनीचे पठण करा.',
        'शिक्षक व वडीलधाऱ्यांचा सन्मान करा आणि विद्यार्थ्यांना शैक्षणिक मदत करा.',
        'गुरुवारी गुरु स्तोत्र किंवा दक्षिणामूर्ती अष्टकम पठण करा आणि विद्यार्थ्यांना शैक्षणिक मदत द्या.',
      ],
      bn: [
        'বৃহস্পতিবার ভগবান বিষ্ণু বা শ্রী দক্ষিণামূর্তির সামনে ঘি-এর প্রদীপ জ্বালান ও হলুদ ফুল নিবেদন করুন।',
        'গুরু স্তোত্র বা বিষ্ণু সহস্রনাম পাঠ করুন।',
        'শিক্ষক ও গুরুজনদের সম্মান করুন এবং শিক্ষার্থীদের শিক্ষায় সহায়তা করুন।',
        'বৃহস্পতিবার গুরু স্তোত্র বা দক্ষিণামূর্তি অষ্টকম পাঠ করুন এবং শিক্ষার্থীদের শিক্ষায় সহায়তা দিন।',
      ],
      gu: [
        'ગુરુવારે ભગવાન વિષ્ણુ અથવા શ્રી દક્ષિણામૂર્તિ સમક્ષ ઘીનો દીવો કરી પીળા ફૂલ અર્પણ કરો.',
        'ગુરુ સ્તોત્ર અથવા વિષ્ણુ સહસ્રનામનો પાઠ કરો.',
        'શિક્ષકો અને વડીલોનું સન્માન કરો તથા વિદ્યાર્થીઓને શૈક્ષણિક સહાય કરો.',
        'ગુરુવારે ગુરુ સ્તોત્ર અથવા દક્ષિણામૂર્તિ અષ્ટકમનો પાઠ કરો અને વિદ્યાર્થીઓને શૈક્ષણિક સહાય આપો.',
      ],
    },
    faqs: {
      ta: [
        { q: '2027-ஆம் ஆண்டில் குரு பெயர்ச்சி எப்போது நடைபெறுகிறது?', a: 'திருக்கணித (லஹிரி) பஞ்சாங்கத்தின்படி குரு பகவான் 25 ஜனவரி 2027 அன்று வக்ர கதியில் கடக ராசிக்கும், 26 ஜூன் 2027 அன்று சிம்ம ராசிக்கும், 26 நவம்பர் 2027 அன்று கன்னி ராசிக்கும் பெயர்ச்சியாகிறார்.' },
        { q: 'திருக்கணிதத்திற்கும் வாக்கிய பஞ்சாங்கத்திற்கும் என்ன வித்தியாசம்?', a: 'திருக்கணிதம் நவீன வானியல் கணக்கீட்டை (லஹிரி அயனாம்சம்) பின்பற்றுகிறது. வாக்கிய பஞ்சாங்கம் பாரம்பரிய கோயில் கணிப்பு முறையாகும்; இதனால் பெயர்ச்சி தேதி சில நாட்கள் அல்லது வாரங்கள் மாறுபடலாம்.' },
        { q: 'குரு பெயர்ச்சி எந்த ராசிகளுக்கு சாதகமாக இருக்கும்?', a: 'சந்திர ராசியிலிருந்து 2, 5, 7, 9, 11 ஆகிய இடங்களில் குரு சஞ்சரிக்கும் ராசிகளுக்கு சிறப்பு நற்பலன்கள் கிடைக்கும். 2027-இல் குரு மூன்று ராசிகளில் மாறுவதால் ஒவ்வொரு ராசிக்கும் வெவ்வேறு மாதங்களில் சாதகமான காலம் வரும்.' },
      ],
      en: [
        { q: 'When is Guru Peyarchi in 2027?', a: 'Per Thirukanidham (Lahiri) Panchangam, Jupiter moves retrograde into Cancer on 25 Jan 2027, re-enters Leo on 26 Jun 2027, and enters Virgo on 26 Nov 2027.' },
        { q: 'Why do Thirukanidham and Vakya Guru Peyarchi dates differ?', a: 'Thirukanidham uses modern astronomical ephemeris (Lahiri Ayanamsa), while Vakya Panchangam uses traditional temple calculation tables, which can differ by days or weeks.' },
        { q: 'Which houses are most favorable during Jupiter transit?', a: 'Traditionally, Jupiter transiting the 2nd, 5th, 7th, 9th, or 11th house from your Moon sign (Janma Rasi) brings the strongest auspicious results.' },
      ],
      hi: [
        { q: '2027 में गुरु गोचर कब हो रहा है?', a: 'लाहिड़ी पंचांग के अनुसार बृहस्पति 25 जनवरी 2027 को वक्री होकर कर्क राशि में, 26 जून 2027 को सिंह राशि में और 26 नवंबर 2027 को कन्या राशि में प्रवेश करेंगे।' },
        { q: 'गुरु गोचर किन भावों में शुभ फल देता है?', a: 'वैदिक ज्योतिष के अनुसार चंद्र राशि से 2, 5, 7, 9 और 11वें भाव में गुरु का गोचर अत्यंत शुभ होता है।' },
        { q: 'गुरु गोचर 2027 किन राशियों के लिए सबसे शुभ है?', a: 'चंद्र राशि से 2, 5, 7, 9 और 11वें भाव में गुरु का गोचर अत्यंत शुभ माना जाता है; विस्तृत फल के लिए ऊपर अपनी राशि चुनें।' },
      ],
      te: [
        { q: '2027లో గురు గోచారం ఎప్పుడు జరుగుతుంది?', a: 'తిరుగణిత పంచాంగం ప్రకారం గురువు 25 జనవరి 2027న కర్కాటకంలోకి, 26 జూన్ 2027న సింహంలోకి, 26 నవంబర్ 2027న కన్య రాశిలోకి ప్రవేశిస్తారు.' },
        { q: 'గురు గోచారం ఏ స్థానాలలో శుభ ఫలితాలను ఇస్తుంది?', a: 'జన్మ రాశి నుండి 2, 5, 7, 9, 11 స్థానాలలో గురు సంచారం విశేష శుభ ఫలితాలను ఇస్తుంది.' },
        { q: '2027 గురు గోచారం ఏ రాశులకు అత్యంత శుభప్రదం?', a: 'చంద్ర రాశి నుండి 2, 5, 7, 9 మరియు 11వ భావాలలో గురు సంచారం శుభప్రదంగా పరిగణించబడుతుంది; పూర్తి ఫలాల కోసం పైన మీ రాశిని ఎంచుకోండి.' },
      ],
      ml: [
        { q: '2027-ൽ വ്യാഴ മാറ്റം എപ്പോഴാണ്?', a: 'തിരുക്കണിത പഞ്ചാംഗപ്രകാരം വ്യാഴം 25 ജനുവരി 2027-ന് കർക്കടകത്തിലേക്കും, 26 ജൂൺ 2027-ന് ചിങ്ങത്തിലേക്കും, 26 നവംബർ 2027-ന് കന്നിയിലേക്കും മാറുന്നു.' },
        { q: 'ഏത് ഭാവങ്ങളിലാണ് വ്യാഴം അനുകൂല ഫലം നൽകുന്നത്?', a: 'ജന്മരാശിയിൽ നിന്ന് 2, 5, 7, 9, 11 ഭാവങ്ങളിലെ വ്യാഴ സഞ്ചാരം ഏറ്റവും ശുഭകരമാണ്.' },
        { q: '2027 വ്യാഴമാറ്റം ഏതൊക്കെ രാശികൾക്ക് ഏറ്റവും ശുഭമാണ്?', a: 'ചന്ദ്രരാശിയിൽ നിന്ന് 2, 5, 7, 9, 11 ഭാവങ്ങളിലെ വ്യാഴസഞ്ചാരം ശുഭകരമാണ്; വിശദമായ ഫലത്തിന് മുകളിൽ നിങ്ങളുടെ രാശി തിരഞ്ഞെടുക്കുക.' },
      ],
      kn: [
        { q: '2027ರಲ್ಲಿ ಗುರು ಗೋಚಾರ ಯಾವಾಗ ನಡೆಯುತ್ತದೆ?', a: 'ತಿರುಗಣಿತ ಪಂಚಾಂಗದ ಪ್ರಕಾರ ಗುರು 25 ಜನವರಿ 2027ರಂದು ಕರ್ಕಾಟಕಕ್ಕೆ, 26 ಜೂನ್ 2027ರಂದು ಸಿಂಹಕ್ಕೆ ಮತ್ತು 26 ನವೆಂಬರ್ 2027ರಂದು ಕನ್ಯಾ ರಾಶಿಗೆ ಪ್ರವೇಶಿಸುತ್ತಾರೆ.' },
        { q: 'ಗುರು ಗೋಚಾರ ಯಾವ ಮನೆಗಳಲ್ಲಿ ಶುಭ?', a: 'ಚಂದ್ರ ರಾಶಿಯಿಂದ 2, 5, 7, 9 ಮತ್ತು 11ನೇ ಮನೆಗಳಲ್ಲಿ ಗುರು ಸಂಚಾರ ಅತ್ಯಂತ ಶುಭ.' },
        { q: '2027 ಗುರು ಸಂಚಾರ ಯಾವ ರಾಶಿಗಳಿಗೆ ಅತ್ಯಂತ ಶುಭ?', a: 'ಚಂದ್ರ ರಾಶಿಯಿಂದ 2, 5, 7, 9 ಮತ್ತು 11ನೇ ಭಾವಗಳಲ್ಲಿ ಗುರು ಸಂಚಾರ ಶುಭಫಲ ನೀಡುತ್ತದೆ; ವಿವರಗಳಿಗಾಗಿ ಮೇಲೆ ನಿಮ್ಮ ರಾಶಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.' },
      ],
      mr: [
        { q: '2027 मध्ये गुरू गोचर कधी होत आहे?', a: 'लाहिरी पंचांगानुसार गुरू 25 जानेवारी 2027 रोजी कर्क राशीत, 26 जून 2027 रोजी सिंह राशीत आणि 26 नोव्हेंबर 2027 रोजी कन्या राशीत प्रवेश करतील.' },
        { q: 'कोणत्या स्थानांत गुरू गोचर शुभ असते?', a: 'चंद्र राशीपासून 2, 5, 7, 9 आणि 11व्या स्थानांतील गुरू गोचर विशेष शुभ मानले जाते.' },
        { q: '2027 गुरु गोचर कोणत्या राशींसाठी सर्वाधिक शुभ आहे?', a: 'चंद्र राशीपासून 2, 5, 7, 9 आणि 11व्या स्थानातील गुरु गोचर शुभ मानले जाते; सविस्तर फलासाठी वर तुमची राशी निवडा.' },
      ],
      bn: [
        { q: '২০২৭ সালে বৃহস্পতি গোচর কবে হচ্ছে?', a: 'লাহিড়ী পঞ্জিকা অনুযায়ী বৃহস্পতি ২৫ জানুয়ারি ২০২৭ কর্কটে, ২৬ জুন ২০২৭ সিংহে এবং ২৬ নভেম্বর ২০২৭ কন্যা রাশিতে প্রবেশ করবেন।' },
        { q: 'কোন ভাবগুলিতে বৃহস্পতি গোচর শুভ?', a: 'চন্দ্র রাশি থেকে ২, ৫, ৭, ৯ এবং ১১শ ভাবে বৃহস্পতির গোচর অত্যন্ত শুভ।' },
        { q: '2027 বৃহস্পতি গোচর কোন রাশিগুলির জন্য সবচেয়ে শুভ?', a: 'চন্দ্র রাশি থেকে 2, 5, 7, 9 এবং 11তম স্থানে বৃহস্পতির গোচর শুভ বলে গণ্য হয়; বিস্তারিত ফলের জন্য উপরে আপনার রাশি বেছে নিন।' },
      ],
      gu: [
        { q: '2027 માં ગુરુ ગોચર ક્યારે થાય છે?', a: 'લાહિરી પંચાંગ મુજબ ગુરુ 25 જાન્યુઆરી 2027 ના રોજ કર્ક રાશિમાં, 26 જૂન 2027 ના રોજ સિંહ રાશિમાં અને 26 નવેમ્બર 2027 ના રોજ કન્યા રાશિમાં પ્રવેશ કરશે.' },
        { q: 'કયા સ્થાનોમાં ગુરુ ગોચર શુભ ગણાય છે?', a: 'ચંદ્ર રાશિથી 2, 5, 7, 9 અને 11મા સ્થાને ગુરુ ગોચર અત્યંત શુભ ફળ આપે છે.' },
        { q: '2027 ગુરુ ગોચર કઈ રાશિઓ માટે સૌથી શુભ છે?', a: 'ચંદ્ર રાશિથી 2, 5, 7, 9 અને 11મા ભાવમાં ગુરુ ગોચર શુભ ગણાય છે; વિગતવાર ફળ માટે ઉપર તમારી રાશિ પસંદ કરો.' },
      ],
    },
  },

  rahuKetu: {
    key: 'rahuKetu',
    basePath: '/rahu-ketu-peyarchi-2026-2028',
    yearsLabel: '2026–2028',
    planetSymbol: '☊☋',
    accent: 'maroon',
    phases: [
      {
        dateIso: '2026-12-05',
        dateLabel: {
          ta: '5 டிசம்பர் 2026 – 24 ஜூன் 2028', en: '5 Dec 2026 – 24 Jun 2028', hi: '5 दिसंबर 2026 – 24 जून 2028',
          te: '5 డిసెంబర్ 2026 – 24 జూన్ 2028', ml: '5 ഡിസംബർ 2026 – 24 ജൂൺ 2028', kn: '5 ಡಿಸೆಂಬರ್ 2026 – 24 ಜೂನ್ 2028',
          mr: '5 डिसेंबर 2026 – 24 जून 2028', bn: '৫ ডিসেম্বর ২০২৬ – ২৪ জুন ২০২৮', gu: '5 ડિસેમ્બર 2026 – 24 જૂન 2028',
        },
        sign: 'magaram',
        secondarySign: 'kadagam',
        phaseLabel: {
          ta: 'நடப்பு 18 மாத சஞ்சாரம்', en: 'Active 18-Month Transit', hi: 'सक्रिय 18 माह का गोचर', te: 'ప్రస్తుత 18 నెలల గోచారం',
          ml: 'നിലവിലെ 18 മാസത്തെ മാറ്റം', kn: 'ಪ್ರಸ್ತುತ 18 ತಿಂಗಳ ಗೋಚಾರ', mr: 'सध्याचे 18 महिन्यांचे गोचर', bn: 'চলমান ১৮ মাসের গোচর', gu: 'સક્રિય 18 મહિનાનું ગોચર',
        },
        note: {
          ta: 'ராகு பகவான் மகர ராசியிலும், கேது பகவான் கடக ராசியிலும் 18 மாதங்கள் சஞ்சரிக்கின்றனர்.',
          en: 'Rahu transits Capricorn (Magaram) and Ketu transits Cancer (Kadagam) for 18 months—balancing practical ambition with inner peace.',
          hi: 'राहु मकर राशि में और केतु कर्क राशि में 18 महीने तक संचरण करेंगे।',
          te: 'రాహువు మకర రాశిలో, కేతువు కర్కాటక రాశిలో 18 నెలల పాటు సంచరిస్తారు.',
          ml: 'രാഹു മകരം രാശിയിലും കേതു കർക്കടകം രാശിയിലും 18 മാസം സഞ്ചരിക്കുന്നു.',
          kn: 'ರಾಹು ಮಕರ ರಾಶಿಯಲ್ಲಿ ಮತ್ತು ಕೇತು ಕರ್ಕಾಟಕ ರಾಶಿಯಲ್ಲಿ 18 ತಿಂಗಳು ಸಂಚರಿಸುತ್ತಾರೆ.',
          mr: 'राहू मकर राशीत आणि केतू कर्क राशीत 18 महिने गोचर करतात.',
          bn: 'রাহু মকর রাশিতে এবং কেতু কর্কট রাশিতে ১৮ মাস অবস্থান করবেন।',
          gu: 'રાહુ મકર રાશિમાં અને કેતુ કર્ક રાશિમાં 18 મહિના ગોચર કરે છે.',
        },
      },
    ],
    title: {
      ta: 'ராகு கேது பெயர்ச்சி 2026–2028 பலன்கள் – 12 ராசி & பரிகாரம் | Aanmeega Sudar',
      en: 'Rahu Ketu Peyarchi 2026–2028 Dates & 12 Rasi Predictions | Aanmeega Sudar',
      hi: 'राहु केतु गोचर 2026–2028: तिथि और 12 राशियों का राशिफल | Aanmeega Sudar',
      te: 'రాహు కేతు గోచారం 2026–2028: తేదీలు & 12 రాశుల ఫలితాలు | Aanmeega Sudar',
      ml: 'രാഹു കേതു മാറ്റം 2026–2028: തീയതിയും 12 രാശി ഫലവും | Aanmeega Sudar',
      kn: 'ರಾಹು ಕೇತು ಗೋಚಾರ 2026–2028: ದಿನಾಂಕ & 12 ರಾಶಿ ಫಲ | Aanmeega Sudar',
      mr: 'राहू केतू गोचर 2026–2028: तारीख आणि 12 राशींचे भविष्य | Aanmeega Sudar',
      bn: 'রাহু কেতু গোচর ২০২৬–২০২৮: তারিখ ও ১২ রাশির ফল | Aanmeega Sudar',
      gu: 'રાહુ કેતુ ગોચર 2026–2028: તારીખ અને 12 રાશિઓનું ફળ | Aanmeega Sudar',
    },
    h1: {
      ta: 'ராகு கேது பெயர்ச்சி 2026–2028: 12 ராசி பலன்கள் மற்றும் பரிகாரம்',
      en: 'Rahu–Ketu Peyarchi 2026–2028: Dates, 12 Rasi Palan & Remedies',
      hi: 'राहु केतु गोचर 2026–2028: मकर में राहु, कर्क में केतु — 12 राशियों का फल',
      te: 'రాహు కేతు గోచారం 2026–2028: 12 రాశుల ఫలితాలు & పరిహారాలు',
      ml: 'രാഹു കേതു മാറ്റം 2026–2028: 12 രാശി ഫലവും പരിഹാരങ്ങളും',
      kn: 'ರಾಹು ಕೇತು ಗೋಚಾರ 2026–2028: 12 ರಾಶಿ ಫಲಗಳು ಮತ್ತು ಪರಿಹಾರ',
      mr: 'राहू केतू गोचर 2026–2028: 12 राशींचे संपूर्ण फळ व उपाय',
      bn: 'রাহু কেতু গোচর ২০২৬–২০২৮: ১২ রাশির ফল ও প্রতিকার',
      gu: 'રાહુ કેતુ ગોચર 2026–2028: 12 રાશિઓનું ફળ અને ઉપાય',
    },
    shortName: {
      ta: 'ராகு கேது பெயர்ச்சி 2026–2028', en: 'Rahu–Ketu Peyarchi 2026–2028', hi: 'राहु केतु गोचर 2026–2028',
      te: 'రాహు కేతు గోచారం 2026–2028', ml: 'രാഹു കേതു മാറ്റം 2026–2028', kn: 'ರಾಹು ಕೇತು ಗೋಚಾರ 2026–2028',
      mr: 'राहू केतू गोचर 2026–2028', bn: 'রাহু কেতু গোচর ২০২৬–২০২৮', gu: 'રાહુ કેતુ ગોચર 2026–2028',
    },
    kicker: {
      ta: 'ராகு கேது பெயர்ச்சி · நடப்பு சஞ்சாரம் 2026–2028', en: 'Active Nodal Transit · 2026–2028',
      hi: 'सक्रिय राहु-केतु गोचर · 2026–2028', te: 'ప్రస్తుత రాహు-కేతు గోచారం · 2026–2028',
      ml: 'നിലവിലെ രാഹു-കേതു മാറ്റം · 2026–2028', kn: 'ಪ್ರಸ್ತುತ ರಾಹು-ಕೇತು ಗೋಚಾರ · 2026–2028',
      mr: 'सध्याचे राहू-केतू गोचर · 2026–2028', bn: 'চলমান রাহু-কেতু গোচর · ২০২৬–২০২৮',
      gu: 'સક્રિય રાહુ-કેતુ ગોચર · 2026–2028',
    },
    lead: {
      ta: '5 டிசம்பர் 2026 முதல் 24 ஜூன் 2028 வரை ராகு பகவான் மகர ராசியிலும், கேது பகவான் கடக ராசியிலும் சஞ்சரிக்கின்றனர். திருக்கணித பஞ்சாங்க அடிப்படையில் 12 ராசிகளுக்கும் துல்லியமான பலன்கள் மற்றும் பரிகாரங்கள்.',
      en: 'From 5 Dec 2026 through 24 Jun 2028, Rahu transits Capricorn (Magaram) and Ketu transits Cancer (Kadagam). Read exact nodal house positions, career and spiritual insights, and traditional remedies for all 12 Rasis.',
      hi: '5 दिसंबर 2026 से 24 जून 2028 तक राहु मकर राशि में और केतु कर्क राशि में गोचर कर रहे हैं। सभी 12 राशियों के लिए सटीक भाव स्थिति और उपाय पढ़ें।',
      te: '5 డిసెంబర్ 2026 నుండి 24 జూన్ 2028 వరకు రాహువు మకరంలో, కేతువు కర్కాటకంలో సంచరిస్తున్నారు. 12 రాశుల ఫలితాలు మరియు పరిహారాలు.',
      ml: '5 ഡിസംബർ 2026 മുതൽ 24 ജൂൺ 2028 വരെ രാഹു മകരത്തിലും കേതു കർക്കടകത്തിലും സഞ്ചരിക്കുന്നു. 12 രാശികളുടെ ഫലവും പരിഹാരങ്ങളും.',
      kn: '5 ಡಿಸೆಂಬರ್ 2026 ರಿಂದ 24 ಜೂನ್ 2028 ರವರೆಗೆ ರಾಹು ಮಕರದಲ್ಲಿ ಮತ್ತು ಕೇತು ಕರ್ಕಾಟಕದಲ್ಲಿ ಸಂಚರಿಸುತ್ತಿದ್ದಾರೆ. 12 ರಾಶಿಗಳ ಫಲ ಮತ್ತು ಪರಿಹಾರಗಳು.',
      mr: '5 डिसेंबर 2026 पासून 24 जून 2028 पर्यंत राहू मकर राशीत आणि केतू कर्क राशीत गोचर करत आहेत. सर्व 12 राशींचे फळ व उपाय वाचा.',
      bn: '৫ ডিসেম্বর ২০২৬ থেকে ২৪ জুন ২০২৮ পর্যন্ত রাহু মকর রাশিতে এবং কেতু কর্কট রাশিতে গোচর করছেন। ১২টি রাশির ফল ও প্রতিকার পড়ুন।',
      gu: '5 ડિસેમ્બર 2026 થી 24 જૂન 2028 સુધી રાહુ મકર રાશિમાં અને કેતુ કર્ક રાશિમાં ગોચર કરી રહ્યા છે. 12 રાશિઓનું ફળ અને ઉપાય વાંચો.',
    },
    overview: {
      ta: [
        'சாயா கிரகங்களான ராகுவும் கேதுவும் சுமார் 18 மாதங்களுக்கு ஒருமுறை பின்னோக்கி (வக்ர கதியில்) பெயர்ச்சியாகின்றன. ராகு லௌகீக முன்னேற்றம், தொழில்நுட்பம், வெளிநாட்டு வாய்ப்புகள் மற்றும் துணிச்சலைத் தருபவர்; கேது ஆன்மீகம், ஞானம், தியானம் மற்றும் உள் அமைதியைத் தருபவர்.',
        'சந்திர ராசியிலிருந்து 3, 6, 11 ஆகிய இடங்களில் ராகு அல்லது கேது சஞ்சரிக்கும்போது மிகுந்த முன்னேற்றமும் வெற்றியும் கிடைக்கும். 1–7, 8, 12 ஆகிய இடங்களில் சஞ்சரிக்கும்போது நிதானம், உறவுகளில் பொறுமை மற்றும் ஆன்மீக வழிபாடு சிறந்தது.',
      ],
      en: [
        'The lunar nodes Rahu and Ketu move steadily retrograde, changing signs roughly every 18 months. Rahu drives worldly ambition, technology, foreign opportunities, and bold breakthroughs; Ketu deepens spirituality, intuition, detachment, and inner mastery.',
        'Transits through the 3rd, 6th, and 11th houses from your Moon sign are traditionally highly favorable for courage, overcoming obstacles, and gains. When the axis touches the 1st/7th, 8th, or 12th houses, mindful decisions, calm relationships, and devotional grounding bring the best results.',
      ],
      hi: [
        'छाया ग्रह राहु और केतु लगभग 18 महीने में वक्री गति से राशि परिवर्तन करते हैं। राहु करियर, तकनीक और महत्वाकांक्षा को बढ़ावा देता है, जबकि केतु आध्यात्म और अंतर्ज्ञान जगाता है।',
        'चंद्र राशि से 3, 6 और 11वें भाव में राहु-केतु का गोचर विशेष लाभकारी होता है, जबकि 1-7, 8 या 12वें भाव में धैर्य और आध्यात्मिक अभ्यास लाभ देते हैं।',
      ],
      te: [
        'ఛాయా గ్రహాలైన రాహు-కేతువులు సుమారు 18 నెలలకు ఒకసారి వక్ర గతిలో రాశి మారుతారు. 3, 6, 11 స్థానాలలో వీరి సంచారం విశేష విజయాన్ని ఇస్తుంది.',
        '1-7, 8, 12 స్థానాలలో ఉన్నప్పుడు ఓర్పు, ఆధ్యాత్మిక సాధన మరియు దుర్గా-వినాయక ఆరాధన శుభకరం.',
      ],
      ml: [
        'ഛായാഗ്രഹങ്ങളായ രാഹുവും കേതുവും ഏകദേശം 18 മാസത്തിലൊരിക്കൽ രാശി മാറുന്നു. ജന്മരാശിയിൽ നിന്ന് 3, 6, 11 ഭാവങ്ങളിലെ സഞ്ചാരം ഏറ്റവും അനുകൂലമാണ്.',
        '1-7, 8, 12 ഭാവങ്ങളിൽ സംയമനവും ദുർഗ്ഗാ-ഗണപതി ഭജനവും ഉത്തമം.',
      ],
      kn: [
        'ಛಾಯಾ ಗ್ರಹಗಳಾದ ರಾಹು ಮತ್ತು ಕೇತು ಸುಮಾರು 18 ತಿಂಗಳಿಗೊಮ್ಮೆ ರಾಶಿ ಬದಲಿಸುತ್ತಾರೆ. 3, 6, 11ನೇ ಮನೆಗಳಲ್ಲಿ ಇವರ ಸಂಚಾರ ಅತ್ಯಂತ ಶುಭ.',
        '1-7, 8, 12ನೇ ಮನೆಗಳಲ್ಲಿ ತಾಳ್ಮೆ, ದುರ್ಗಾ ಮತ್ತು ಗಣಪತಿ ಆರಾಧನೆ ಉತ್ತಮ ಫಲ ನೀಡುತ್ತದೆ.',
      ],
      mr: [
        'छाया ग्रह राहू आणि केतू साधारण 18 महिन्यांनी वक्री गतीने राशी बदलतात. 3, 6 आणि 11व्या स्थानांतील गोचर विशेष प्रगतीकारक असते.',
        '1-7, 8 किंवा 12व्या स्थानात संयम आणि दुर्गा-गणपती उपासना लाभदायक ठरते.',
      ],
      bn: [
        'ছায়া গ্রহ রাহু ও কেতু প্রায় ১৮ মাস অন্তর বক্রী গতিতে রাশি পরিবর্তন করেন। চন্দ্র রাশি থেকে ৩, ৬ ও ১১শ ভাবে এদের গোচর অত্যন্ত শুভ।',
        '১-৭, ৮ বা ১২শ ভাবে ধৈর্য ও দুর্গা-গণেশ আরাধনা শান্তি ও সুরক্ষা দেয়।',
      ],
      gu: [
        'છાયા ગ્રહ રાહુ અને કેતુ લગભગ 18 મહિને વક્રી ગતિએ રાશિ બદલે છે. ચંદ્ર રાશિથી 3, 6 અને 11મા સ્થાને તેમનું ગોચર અત્યંત શુભ ગણાય છે.',
        '1-7, 8 કે 12મા સ્થાને ધીરજ અને દુર્ગા-ગણેશ ઉપાસના શ્રેષ્ઠ ફળ આપે છે.',
      ],
    },
    vakyaNote: {
      ta: 'குறிப்பு: 5 டிசம்பர் 2026 – 24 ஜூன் 2028 என்பது திருக்கணித (லஹிரி) கணிப்பு. வாக்கிய பஞ்சாங்க தேதிகள் சில நாட்கள் மாறுபடலாம்.',
      en: 'Note: 5 Dec 2026 – 24 Jun 2028 follows Thirukanidham (Lahiri Ayanamsa). Vakya Panchangam dates may differ slightly.',
      hi: 'नोट: 5 दिसंबर 2026 – 24 जून 2028 लाहिड़ी (तिरुकनिदम) गणना है; वाक्य पंचांग की तिथि थोड़ी भिन्न हो सकती है।',
      te: 'గమనిక: 5 డిసెంబర్ 2026 – 24 జూన్ 2028 తిరుగణిత (లాహిరి) గణన; వాక్య పంచాంగ తేదీలు కొద్దిగా మారవచ్చు.',
      ml: 'കുറിപ്പ്: 5 ഡിസംബർ 2026 – 24 ജൂൺ 2028 തിരുക്കണിത (ലാഹിരി) ഗണനയാണ്; വാക്യ പഞ്ചാംഗ തീയതിയിൽ ചെറിയ വ്യത്യാസം ഉണ്ടാകാം.',
      kn: 'ಗಮನಿಸಿ: 5 ಡಿಸೆಂಬರ್ 2026 – 24 ಜೂನ್ 2028 ತಿರುಗಣಿತ (ಲಾಹಿರಿ) ಗಣನೆಯಾಗಿದೆ; ವಾಕ್ಯ ಪಂಚಾಂಗ ದಿನಾಂಕ ಸ್ವಲ್ಪ ಭಿನ್ನವಾಗಿರಬಹುದು.',
      mr: 'टीप: 5 डिसेंबर 2026 – 24 जून 2028 ही लाहिरी गणना आहे; वाक्य पंचांगातील तारीख थोडी वेगळी असू शकते.',
      bn: 'দ্রষ্টব্য: ৫ ডিসেম্বর ২০২৬ – ২৪ জুন ২০২৮ লাহিড়ী গণনা অনুযায়ী; বাক্য পঞ্জিকায় তারিখের সামান্য পার্থক্য থাকতে পারে।',
      gu: 'નોંધ: 5 ડિસેમ્બર 2026 – 24 જૂન 2028 લાહિરી ગણતરી મુજબ છે; વાક્ય પંચાંગ તારીખમાં થોડો ફેરફાર હોઈ શકે છે.',
    },
    parigaramTitle: {
      ta: 'ராகு–கேது பெயர்ச்சி 2026–2028 பாரம்பரிய பரிகாரங்கள்',
      en: 'Traditional Rahu–Ketu Peyarchi 2026–2028 Remedies',
      hi: 'राहु-केतु गोचर 2026–2028 के पारंपरिक उपाय',
      te: 'రాహు-కేతు గోచారం 2026–2028 సంప్రదాయ పరిహారాలు',
      ml: 'രാഹു-കേതു മാറ്റം 2026–2028 പരമ്പരാഗത പരിഹാരങ്ങൾ',
      kn: 'ರಾಹು-ಕೇತು ಗೋಚಾರ 2026–2028 ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳು',
      mr: 'राहू-केतू गोचर 2026–2028 साठी पारंपरिक उपाय',
      bn: 'রাহু-কেতু গোচর ২০২৬–২০২৮-এর প্রতিকার',
      gu: 'રાહુ-કેતુ ગોચર 2026–2028 ના પરંપરાગત ઉપાયો',
    },
    parigaramItems: {
      ta: [
        'ராகு தோஷ நிவர்த்திக்கு செவ்வாய் மற்றும் வெள்ளிக்கிழமை ராகு காலத்தில் துர்க்கை அம்மனுக்கு எலுமிச்சை அல்லது நெய் தீபம் ஏற்றி வழிபடவும்.',
        'கேது அருள் பெற தினமும் அல்லது சதுர்த்தி நாளில் விநாயகப் பெருமானுக்கு அருகம்புல் சாற்றி வழிபடவும்.',
        'திருநாகேஸ்வரம், கீழப்பெரும்பள்ளம், காளஹஸ்தி அல்லது அருகிலுள்ள நவக்கிரக சந்நிதியில் வழிபாடு செய்யலாம்.',
        'ஏழைகளுக்கு உளுந்து, கொள்ளு அல்லது அன்னதானம் வழங்குவதும், முதியோருக்கு உதவுவதும் சிறந்த பரிகாரம்.',
      ],
      en: [
        'Light a ghee or lemon lamp for Goddess Durga during Rahu Kalam on Tuesdays or Fridays for Rahu balance.',
        'Offer Arugampul (Durva grass) and prayers to Lord Vinayagar (Ganesha) on Chaturthi or daily for Ketu grace.',
        'Visit Thirunageswaram, Keezhaperumpallam, Srikalahasti, or a nearby Navagraha shrine when convenient.',
        'Practice charity with black gram, horse gram, or anna danam to the needy.',
      ],
      hi: [
        'राहु शांति के लिए मंगलवार या शुक्रवार को राहुकाल में माँ दुर्गा के समक्ष दीप जलाएँ।',
        'केतु की कृपा हेतु भगवान गणेश को दूर्वा अर्पित करें और गणपति अथर्वशीर्ष का पाठ करें।',
        'जरूरतमंदों को अन्न, काले तिल या उड़द का दान करें।',
        'शनिवार या राहुकाल में जरूरतमंदों को अन्नदान करें और शांत मन से ध्यान का अभ्यास करें।',
      ],
      te: [
        'రాహు శాంతి కోసం మంగళ, శుక్రవారాల్లో రాహుకాలంలో దుర్గాదేవికి దీపం వెలిగించండి.',
        'కేతు అనుగ్రహం కోసం వినాయకునికి గరిక సమర్పించి ప్రార్థించండి.',
        'శ్రీకాళహస్తి లేదా సమీప నవగ్రహ ఆలయ దర్శనం మరియు అన్నదానం శుభకరం.',
        'శనివారం లేదా రాహుకాలంలో పేదలకు అన్నదానం చేసి ప్రశాంతంగా ధ్యానం చేయండి.',
      ],
      ml: [
        'രാഹു ദോഷ ശാന്തിക്കായി ചൊവ്വ, വെള്ളി ദിവസങ്ങളിൽ രാഹുകാലത്ത് ദുർഗ്ഗാ ദേവിക്ക് വിളക്ക് തെളിയിക്കുക.',
        'കേതു പ്രീതിക്കായി ഗണപതിക്ക് കറുകമാല സമർപ്പിച്ച് പ്രാർത്ഥിക്കുക.',
        'അന്നദാനവും നവഗ്രഹ ദർശനവും ഉത്തമം.',
        'ശനിയാഴ്ചയോ രാഹുകാലത്തോ അന്നദാനം നടത്തുകയും ശാന്തമായി ധ്യാനം ശീലിക്കുകയും ചെയ്യുക.',
      ],
      kn: [
        'ರಾಹು ಶಾಂತಿಗಾಗಿ ಮಂಗಳವಾರ ಅಥವಾ ಶುಕ್ರವಾರ ರಾಹುಕಾಲದಲ್ಲಿ ದುರ್ಗಾ ದೇವಿಗೆ ದೀಪ ಹಚ್ಚಿ.',
        'ಕೇತು ಅನುಗ್ರಹಕ್ಕಾಗಿ ಗಣಪತಿಗೆ ಗರಿಕೆ ಅರ್ಪಿಸಿ ಪ್ರಾರ್ಥಿಸಿ.',
        'ನವಗ್ರಹ ದರ್ಶನ ಹಾಗೂ ಅಗತ್ಯವಿರುವವರಿಗೆ ಅನ್ನದಾನ ಮಾಡಿ.',
        'ಶನಿವಾರ ಅಥವಾ ರಾಹುಕಾಲದಲ್ಲಿ ಅನ್ನದಾನ ಮಾಡಿ ಶಾಂತ ಮನಸ್ಸಿನಿಂದ ಧ್ಯಾನ ಅಭ್ಯಾಸ ಮಾಡಿ.',
      ],
      mr: [
        'राहू शांतीसाठी मंगळवार किंवा शुक्रवारी राहूकाळात दुर्गा देवीसमोर दिवा लावा.',
        'केतू कृपेसाठी श्री गणपतीला दुर्वा अर्पण करा.',
        'गरजूंना अन्नदान व काळ्या उडदाचे दान करा.',
        'शनिवारी किंवा राहुकाळात गरजूंना अन्नदान करा आणि शांत मनाने ध्यानाचा सराव करा.',
      ],
      bn: [
        'রাহু শান্তির জন্য মঙ্গল বা শুক্রবার রাহুকালে মা দুর্গার সামনে প্রদীপ জ্বালান।',
        'কেতুর কৃপার জন্য ভগবান গণেশকে দূর্বা নিবেদন করুন।',
        'দরিদ্রদের অন্নদান ও নবগ্রহ দর্শন করুন।',
        'শনিবার বা রাহুকালে অসহায়দের অন্নদান করুন এবং শান্ত মনে ধ্যান অভ্যাস করুন।',
      ],
      gu: [
        'રાહુ શાંતિ માટે મંગળવાર કે શુક્રવારે રાહુકાળમાં મા દુર્ગા સમક્ષ દીવો કરો.',
        'કેતુની કૃપા માટે ભગવાન ગણેશને દુર્વા અર્પણ કરો.',
        'જરૂરિયાતમંદોને અન્નદાન અને નવગ્રહ દર્શન કરો.',
        'શનિવારે અથવા રાહુકાળમાં જરૂરિયાતમંદોને અન્નદાન કરો અને શાંત મનથી ધ્યાનનો અભ્યાસ કરો.',
      ],
    },
    faqs: {
      ta: [
        { q: 'ராகு–கேது பெயர்ச்சி 2026–2028 எப்போது முதல் எப்போது வரை?', a: 'திருக்கணித பஞ்சாங்கப்படி 5 டிசம்பர் 2026 முதல் 24 ஜூன் 2028 வரை ராகு மகர ராசியிலும், கேது கடக ராசியிலும் சஞ்சரிக்கின்றனர்.' },
        { q: 'ராகு–கேது பெயர்ச்சியில் எந்த ராசிகளுக்கு அதிக நற்பலன்?', a: 'சந்திர ராசியிலிருந்து 3, 6, 11 ஆகிய இடங்களில் ராகு அல்லது கேது சஞ்சரிக்கும் ராசிகளுக்கு (விருச்சிகம், சிம்மம், மீனம், ரிஷபம், கும்பம், கன்னி) துணிச்சலும் முன்னேற்றமும் சிறப்பாக இருக்கும்.' },
      ],
      en: [
        { q: 'When is Rahu–Ketu Peyarchi 2026–2028 active?', a: 'Per Thirukanidham (Lahiri) Panchangam, Rahu is in Capricorn and Ketu is in Cancer from 5 Dec 2026 through 24 Jun 2028.' },
        { q: 'Which houses give the best results for Rahu and Ketu?', a: 'Traditionally, Rahu or Ketu transiting the 3rd, 6th, or 11th house from your Moon sign yields strong courage, breakthroughs, and material or spiritual gains.' },
      ],
      hi: [
        { q: 'राहु-केतु गोचर 2026–2028 कब से कब तक है?', a: 'लाहिड़ी पंचांग के अनुसार 5 दिसंबर 2026 से 24 जून 2028 तक राहु मकर राशि और केतु कर्क राशि में रहेंगे।' },
        { q: 'राहु-केतु गोचर के दौरान क्या सरल उपाय किए जा सकते हैं?', a: 'दुर्गा अष्टोत्तरम, गणेश प्रार्थना, राहुकाल में दीप प्रज्वलन और अन्नदान पारंपरिक एवं प्रभावी उपाय हैं।' },
      ],
      te: [
        { q: 'రాహు-కేతు గోచారం 2026–2028 ఎప్పటి నుండి ఎప్పటి వరకు?', a: '5 డిసెంబర్ 2026 నుండి 24 జూన్ 2028 వరకు రాహువు మకరంలో మరియు కేతువు కర్కాటకంలో సంచరిస్తారు.' },
        { q: 'రాహు-కేతు గోచార సమయంలో ఏ సాధారణ పరిహారాలు చేయవచ్చు?', a: 'దుర్గా పూజ, గణపతి ఆరాధన, రాహుకాలంలో దీపారాధన మరియు అన్నదానం సంప్రదాయ శుభ పరిహారాలు.' },
      ],
      ml: [
        { q: 'രാഹു-കേതു മാറ്റം 2026–2028 എപ്പോൾ മുതൽ എപ്പോൾ വരെ?', a: '5 ഡിസംബർ 2026 മുതൽ 24 ജൂൺ 2028 വരെ രാഹു മകരത്തിലും കേതു കർക്കടകത്തിലും സഞ്ചരിക്കുന്നു.' },
        { q: 'രാഹു-കേതു മാറ്റ സമയത്ത് ചെയ്യാവുന്ന ലളിതമായ പരിഹാരങ്ങൾ ഏവ?', a: 'ദുർഗ്ഗാ പ്രാർത്ഥന, ഗണപതി ആരാധന, രാഹുകാല ദീപാരാധന, അന്നദാനം എന്നിവ പരമ്പരാഗത പരിഹാരങ്ങളാണ്.' },
      ],
      kn: [
        { q: 'ರಾಹು-ಕೇತು ಗೋಚಾರ 2026–2028 ಯಾವಾಗದಿಂದ ಯಾವಾಗದವರೆಗೆ?', a: '5 ಡಿಸೆಂಬರ್ 2026 ರಿಂದ 24 ಜೂನ್ 2028 ರವರೆಗೆ ರಾಹು ಮಕರದಲ್ಲಿ ಮತ್ತು ಕೇತು ಕರ್ಕಾಟಕದಲ್ಲಿ ಇರುತ್ತಾರೆ.' },
        { q: 'ರಾಹು-ಕೇತು ಸಂಚಾರದ ಸಮಯದಲ್ಲಿ ಯಾವ ಸರಳ ಪರಿಹಾರಗಳನ್ನು ಮಾಡಬಹುದು?', a: 'ದುರ್ಗಾ ಪೂಜೆ, ಗಣಪತಿ ಪ್ರಾರ್ಥನೆ, ರಾಹುಕಾಲದಲ್ಲಿ ದೀಪ ಹಚ್ಚುವುದು ಮತ್ತು ಅನ್ನದಾನ ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳಾಗಿವೆ.' },
      ],
      mr: [
        { q: 'राहू-केतू गोचर 2026–2028 कधीपासून कधीपर्यंत आहे?', a: '5 डिसेंबर 2026 पासून 24 जून 2028 पर्यंत राहू मकर आणि केतू कर्क राशीत राहतील.' },
        { q: 'राहु-केतु गोचर काळात कोणते सोपे उपाय करावेत?', a: 'दुर्गा उपासना, गणेश प्रार्थना, राहुकाळात दीपप्रज्वलन आणि अन्नदान हे पारंपरिक उपाय आहेत.' },
      ],
      bn: [
        { q: 'রাহু-কেতু গোচর ২০২৬–২০২৮ কবে থেকে কবে পর্যন্ত?', a: '৫ ডিসেম্বর ২০২৬ থেকে ২৪ জুন ২০২৮ পর্যন্ত রাহু মকর এবং কেতু কর্কট রাশিতে থাকবেন।' },
        { q: 'রাহু-কেতু গোচরের সময় কী সহজ প্রতিকার করা যায়?', a: 'দুর্গা আরাধনা, গণেশ প্রার্থনা, রাহুকালে প্রদীপ প্রদীপ প্রজ্বলন এবং অন্নদান ঐতিহ্যবাহী শান্তি প্রতিকার।' },
      ],
      gu: [
        { q: 'રાહુ-કેતુ ગોચર 2026–2028 ક્યારથી ક્યાં સુધી છે?', a: '5 ડિસેમ્બર 2026 થી 24 જૂન 2028 સુધી રાહુ મકર અને કેતુ કર્ક રાશિમાં રહેશે.' },
        { q: 'રાહુ-કેતુ ગોચર દરમિયાન કયા સરળ ઉપાયો કરી શકાય?', a: 'દુર્ગા ઉપાસના, ગણેશ પ્રાર્થના, રાહુકાળમાં દીપ પ્રગટાવવો અને અન્નદાન પરંપરાગત ઉપાયો છે.' },
      ],
    },
  },

  sani: {
    key: 'sani',
    basePath: '/sani-peyarchi-2027-2028',
    yearsLabel: '2027–2028',
    planetSymbol: '♄',
    accent: 'teal',
    phases: [
      {
        dateIso: '2027-06-03',
        dateLabel: {
          ta: '3 ஜூன் 2027', en: '3 Jun 2027', hi: '3 जून 2027', te: '3 జూన్ 2027',
          ml: '3 ജൂൺ 2027', kn: '3 ಜೂನ್ 2027', mr: '3 जून 2027', bn: '৩ জুন ২০২৭', gu: '3 જૂન 2027',
        },
        sign: 'mesham',
        phaseLabel: {
          ta: 'அதிசார பெயர்ச்சி (மேஷம்)', en: 'Athisaram Entry (Aries)', hi: 'अतिचार प्रवेश (मेष)', te: 'అతిచార ప్రవేశం (మేషం)',
          ml: 'അതിചാര പ്രവേശം (മേടം)', kn: 'ಅತಿಚಾರ ಪ್ರವೇಶ (ಮೇಷ)', mr: 'अतिचार प्रवेश (मेष)', bn: 'অতিচার প্রবেশ (মেষ)', gu: 'અતિચાર પ્રવેશ (મેષ)',
        },
        note: {
          ta: 'சனி பகவான் முதன்முறையாக மேஷ ராசிக்குள் அதிசாரமாக நுழைகிறார்; புதிய பொறுப்புகளும் ஒழுக்கமும் தொடங்கும்.',
          en: 'Saturn first enters Aries (Mesham) in Athisaram motion, giving a preview of new karmic duties and discipline.',
          hi: 'शनि देव पहली बार मेष राशि में प्रवेश करते हैं; नए दायित्वों और अनुशासन की शुरुआत।',
          te: 'శని భగవానుడు మొదటిసారిగా మేష రాశిలోకి అతిచారంగా ప్రవేశిస్తారు.',
          ml: 'ശനി ആദ്യമായി മേടം രാശിയിലേക്ക് അതിചാരമായി പ്രവേശിക്കുന്നു.',
          kn: 'ಶನಿ ಮೊದಲ ಬಾರಿಗೆ ಮೇಷ ರಾಶಿಗೆ ಅತಿಚಾರ ಪ್ರವೇಶ ಮಾಡುತ್ತಾರೆ.',
          mr: 'शनी देव प्रथम मेष राशीत प्रवेश करतात; नव्या जबाबदाऱ्यांची सुरुवात.',
          bn: 'শনি প্রথমবার মেষ রাশিতে অতিচার প্রবেশ করেন।',
          gu: 'શનિ દેવ પ્રથમવાર મેષ રાશિમાં અતિચાર પ્રવેશ કરે છે.',
        },
      },
      {
        dateIso: '2027-10-20',
        dateLabel: {
          ta: '20 அக்டோபர் 2027', en: '20 Oct 2027', hi: '20 अक्टूबर 2027', te: '20 అక్టోబర్ 2027',
          ml: '20 ഒക്ടോബർ 2027', kn: '20 ಅಕ್ಟೋಬರ್ 2027', mr: '20 ऑक्टोबर 2027', bn: '২০ অক্টোবর ২০২৭', gu: '20 ઓક્ટોબર 2027',
        },
        sign: 'meenam',
        phaseLabel: {
          ta: 'வக்ர மீள்பிரவேசம் (மீனம்)', en: 'Retrograde Return (Pisces)', hi: 'वक्री वापसी (मीन)', te: 'వక్ర పునరాగమనం (మీనం)',
          ml: 'വക്ര മടക്കം (മീനം)', kn: 'ವಕ್ರ ಮರಳುವಿಕೆ (ಮೀನ)', mr: 'वक्री परतीचा प्रवास (मीन)', bn: 'বক্রী প্রত্যাবর্তন (মীন)', gu: 'વક્રી વાપસી (મીન)',
        },
        note: {
          ta: 'சனி பகவான் வக்ர கதியில் மீன ராசிக்குத் திரும்புகிறார்; நிலுவையில் உள்ள பணிகளை நிறைவு செய்ய வாய்ப்பு.',
          en: 'Saturn returns retrograde to Pisces (Meenam), offering time to complete pending commitments before the full shift.',
          hi: 'शनि वक्री होकर मीन राशि में लौटते हैं; अधूरे कार्यों को पूरा करने का अवसर।',
          te: 'శని వక్ర గతిలో మీన రాశికి తిరిగి వస్తారు; పెండింగ్ పనులు పూర్తి చేయడానికి అనుకూలం.',
          ml: 'ശനി വക്രഗതിയിൽ മീനം രാശിയിലേക്ക് മടങ്ങുന്നു.',
          kn: 'ಶನಿ ವಕ್ರಗತಿಯಲ್ಲಿ ಮೀನ ರಾಶಿಗೆ ಮರಳುತ್ತಾರೆ.',
          mr: 'शनी वक्री गतीने मीन राशीत परततात; प्रलंबित कामे पूर्ण करण्याची संधी.',
          bn: 'শনি বক্রী গতিতে মীন রাশিতে ফিরে আসেন।',
          gu: 'શનિ વક્રી ગતિએ મીન રાશિમાં પાછા ફરે છે.',
        },
      },
      {
        dateIso: '2028-02-23',
        dateLabel: {
          ta: '23 பிப்ரவரி 2028', en: '23 Feb 2028', hi: '23 फरवरी 2028', te: '23 ఫిబ్రవరి 2028',
          ml: '23 ഫെബ്രുവരി 2028', kn: '23 ಫೆಬ್ರವರಿ 2028', mr: '23 फेब्रुवारी 2028', bn: '২৩ ফেব্রুয়ারি ২০২৮', gu: '23 ફેબ્રુઆરી 2028',
        },
        sign: 'mesham',
        phaseLabel: {
          ta: 'முழு சனி பெயர்ச்சி (மேஷம்)', en: 'Settled Transit (Aries)', hi: 'पूर्ण शनि गोचर (मेष)', te: 'పూర్తి శని గోచారం (మేషం)',
          ml: 'പൂർണ്ണ ശനി മാറ്റം (മേടം)', kn: 'ಪೂರ್ಣ ಶನಿ ಗೋಚಾರ (ಮೇಷ)', mr: 'पूर्ण शनी गोचर (मेष)', bn: 'সম্পূর্ণ শনি গোচর (মেষ)', gu: 'પૂર્ણ શનિ ગોચર (મેષ)',
        },
        note: {
          ta: 'சனி பகவான் மேஷ ராசியில் நிலைபெற்று 2.5 ஆண்டுகளுக்கான பலன்களை முழுமையாக வழங்குகிறார்.',
          en: 'Saturn settles permanently in Aries (Mesham) for its 2.5-year cycle, defining Sade Sati and Ashtama/Ardhashtama Sani alignments.',
          hi: 'शनि देव मेष राशि में स्थायी रूप से प्रवेश कर 2.5 वर्षों का गोचर फल प्रदान करते हैं।',
          te: 'శని మేష రాశిలో స్థిరపడి 2.5 సంవత్సరాల ఫలితాలను అందిస్తారు.',
          ml: 'ശനി മേടം രാശിയിൽ സ്ഥിരമായി പ്രവേശിക്കുന്നു.',
          kn: 'ಶನಿ ಮೇಷ ರಾಶಿಯಲ್ಲಿ ಸ್ಥಿರವಾಗಿ 2.5 ವರ್ಷಗಳ ಫಲ ನೀಡುತ್ತಾರೆ.',
          mr: 'शनी मेष राशीत स्थिरावून पुढील अडीच वर्षांचे फळ देतात.',
          bn: 'শনি মেষ রাশিতে স্থায়ীভাবে অবস্থান করে আড়াই বছরের ফল প্রদান করেন।',
          gu: 'શનિ મેષ રાશિમાં સ્થિર થઈ 2.5 વર્ષનું ફળ પ્રદાન કરે છે.',
        },
      },
    ],
    title: {
      ta: 'சனி பெயர்ச்சி 2027–2028 பலன்கள் – ஏழரை, அஷ்டம சனி & பரிகாரம் | Aanmeega Sudar',
      en: 'Sani Peyarchi 2027–2028 Dates, Sade Sati & 12 Rasi Predictions | Aanmeega Sudar',
      hi: 'शनि गोचर 2027–2028: साढ़ेसाती, ढैय्या और 12 राशियों का फल | Aanmeega Sudar',
      te: 'శని గోచారం 2027–2028: ఏలినాటి శని & 12 రాశుల ఫలితాలు | Aanmeega Sudar',
      ml: 'ശനി മാറ്റം 2027–2028: ഏഴരശ്ശനി & 12 രാശി ഫലം | Aanmeega Sudar',
      kn: 'ಶನಿ ಗೋಚಾರ 2027–2028: ಸಾಡೇಸಾತಿ & 12 ರಾಶಿ ಫಲ | Aanmeega Sudar',
      mr: 'शनी गोचर 2027–2028: साडेसाती व 12 राशींचे भविष्य | Aanmeega Sudar',
      bn: 'শনি গোচর ২০২৭–২০২৮: সাড়ে সাতি ও ১২ রাশির রাশিফল | Aanmeega Sudar',
      gu: 'શનિ ગોચર 2027–2028: સાડાસાતી અને 12 રાશિઓનું રાશિફળ | Aanmeega Sudar',
    },
    h1: {
      ta: 'சனி பெயர்ச்சி 2027–2028: தேதிகள், ஏழரை சனி & 12 ராசி பலன்கள்',
      en: 'Sani Peyarchi 2027–2028 (Saturn Transit): Dates, Sade Sati & 12 Rasi Palan',
      hi: 'शनि गोचर 2027–2028: मेष में शनि, साढ़ेसाती व सभी 12 राशियों का फल',
      te: 'శని గోచారం 2027–2028: తేదీలు, ఏలినాటి శని & 12 రాశుల ఫలితాలు',
      ml: 'ശനി മാറ്റം 2027–2028: തീയതികൾ, ഏഴരശ്ശനി & 12 രാശി ഫലം',
      kn: 'ಶನಿ ಗೋಚಾರ 2027–2028: ದಿನಾಂಕಗಳು, ಸಾಡೇಸಾತಿ & 12 ರಾಶಿ ಫಲ',
      mr: 'शनी गोचर 2027–2028: तारखा, साडेसाती आणि 12 राशींचे फळ',
      bn: 'শনি গোচর ২০২৭–২০২৮: তারিখ, সাড়ে সাতি ও ১২ রাশির ফল',
      gu: 'શનિ ગોચર 2027–2028: તારીખો, સાડાસાતી અને 12 રાશિઓનું ફળ',
    },
    shortName: {
      ta: 'சனி பெயர்ச்சி 2027–2028', en: 'Sani Peyarchi 2027–2028', hi: 'शनि गोचर 2027–2028',
      te: 'శని గోచారం 2027–2028', ml: 'ശനി മാറ്റം 2027–2028', kn: 'ಶನಿ ಗೋಚಾರ 2027–2028',
      mr: 'शनी गोचर 2027–2028', bn: 'শনি গোচর ২০২৭–২০২৮', gu: 'શનિ ગોચર 2027–2028',
    },
    kicker: {
      ta: 'சனி பெயர்ச்சி வழிகாட்டி · 2027–2028', en: 'Saturn Transit & Sade Sati Guide · 2027–2028',
      hi: 'शनि गोचर एवं साढ़ेसाती मार्गदर्शिका · 2027–2028', te: 'శని గోచార & ఏలినాటి శని గైడ్ · 2027–2028',
      ml: 'ശനി മാറ്റം & ഏഴരശ്ശനി ഗൈഡ് · 2027–2028', kn: 'ಶನಿ ಗೋಚಾರ & ಸಾಡೇಸಾತಿ ಮಾರ್ಗದರ್ಶಿ · 2027–2028',
      mr: 'शनी गोचर आणि साडेसाती मार्गदर्शक · 2027–2028', bn: 'শনি গোচর ও সাড়ে সাতি নির্দেশিকা · ২০২৭–২০২৮',
      gu: 'શનિ ગોચર અને સાડાસાતી માર્ગદર્શિકા · 2027–2028',
    },
    lead: {
      ta: 'சனி பகவான் 3 ஜூன் 2027 அன்று மேஷ ராசியில் அதிசாரமாக நுழைந்து, 20 அக்டோபர் 2027 அன்று மீனத்திற்குத் திரும்பி, 23 பிப்ரவரி 2028 அன்று மேஷத்தில் நிலைபெறுகிறார். ஏழரைச் சனி, அஷ்டம சனி, அர்த்தாஷ்டம சனி மற்றும் 12 ராசி பலன்களை அறியுங்கள்.',
      en: 'Saturn enters Aries on 3 Jun 2027 (Athisaram), returns to Pisces on 20 Oct 2027, and settles in Aries on 23 Feb 2028. Check Ezharai Sani (Sade Sati), Ashtama Sani, Ardhashtama Sani, Kandaka Sani, and remedies for all 12 Rasis.',
      hi: 'शनि देव 3 जून 2027 को मेष राशि में अतिचार प्रवेश कर, 20 अक्टूबर 2027 को मीन में लौटेंगे और 23 फरवरी 2028 को मेष में स्थिर होंगे। साढ़ेसाती, ढैय्या और 12 राशियों का फल पढ़ें।',
      te: 'శని 3 జూన్ 2027న మేషంలోకి ప్రవేశించి, 20 అక్టోబర్ 2027న మీనానికి తిరిగి వచ్చి, 23 ఫిబ్రవరి 2028న మేషంలో స్థిరపడతారు. ఏలినాటి శని మరియు 12 రాశుల ఫలితాలు.',
      ml: 'ശനി 3 ജൂൺ 2027-ന് മേടത്തിൽ പ്രവേശിച്ച്, 20 ഒക്ടോബർ 2027-ന് മീനത്തിലേക്ക് മടങ്ങി, 23 ഫെബ്രുവരി 2028-ന് മേടത്തിൽ സ്ഥിരമാകുന്നു. ഏഴരശ്ശനിയും 12 രാശി ഫലവും വായിക്കുക.',
      kn: 'ಶನಿ 3 ಜೂನ್ 2027ರಂದು ಮೇಷಕ್ಕೆ ಪ್ರವೇಶಿಸಿ, 20 ಅಕ್ಟೋಬರ್ 2027ರಂದು ಮೀನಕ್ಕೆ ಮರಳಿ, 23 ಫೆಬ್ರವರಿ 2028ರಂದು ಮೇಷದಲ್ಲಿ ಸ್ಥಿರವಾಗುತ್ತಾರೆ. ಸಾಡೇಸಾತಿ ಮತ್ತು 12 ರಾಶಿ ಫಲ ಓದಿ.',
      mr: 'शनी 3 जून 2027 रोजी मेष राशीत प्रवेश करून, 20 ऑक्टोबर 2027 रोजी मीन राशीत परततील आणि 23 फेब्रुवारी 2028 रोजी मेष राशीत स्थिरावतील. साडेसाती व 12 राशींचे फळ वाचा.',
      bn: 'শনি ৩ জুন ২০২৭ মেষ রাশিতে প্রবেশ করে, ২০ অক্টোবর ২০২৭ মীনে ফিরে আসবেন এবং ২৩ ফেব্রুয়ারি ২০২৮ মেষ রাশিতে স্থায়ী হবেন। সাড়ে সাতি ও ১২ রাশির ফল পড়ুন।',
      gu: 'શનિ 3 જૂન 2027 ના રોજ મેષ રાશિમાં પ્રવેશી, 20 ઓક્ટોબર 2027 ના રોજ મીનમાં પાછા ફરશે અને 23 ફેબ્રુઆરી 2028 ના રોજ મેષમાં સ્થિર થશે. સાડાસાતી અને 12 રાશિઓનું ફળ વાંચો.',
    },
    overview: {
      ta: [
        'சனி பகவான் நீதிமான், உழைப்பு, ஒழுக்கம் மற்றும் நீண்டகால வெற்றியின் காரகர். சனி மேஷ ராசியில் சஞ்சரிக்கும்போது மீனம் (பாத சனி), மேஷம் (ஜென்ம சனி), ரிஷபம் (விரய சனி) ஆகிய மூன்று ராசிகளுக்கு ஏழரைச் சனி நடைபெறும்; கும்பம் ராசிக்கு ஏழரைச் சனி முழுமையாக விலகுகிறது.',
        'மேலும் கன்னி ராசிக்கு அஷ்டம சனி (8), மகர ராசிக்கு அர்த்தாஷ்டம சனி (4), துலாம் ராசிக்கு கண்டக சனி (7) அமையும். மிதுனம் (11), விருச்சிகம் (6), கும்பம் (3) ராசிகளுக்கு சனி மிகுந்த யோக பலன்களைத் தருவார்.',
      ],
      en: [
        'Saturn (Sani Bhagavan) is the karmic teacher of discipline, patience, and enduring achievement. When Saturn settles in Aries (Mesham), Ezharai Sani (Sade Sati) operates for Pisces (Patha/setting), Aries (Janma/peak), and Taurus (Viraya/rising), while Aquarius completes its 7.5-year Sade Sati cycle.',
        'Virgo experiences Ashtama Sani (8th), Capricorn experiences Ardhashtama Sani (4th), and Libra experiences Kandaka Sani (7th). Meanwhile, Gemini (11th), Scorpio (6th), and Aquarius (3rd) enjoy strong, rewarding Saturn transits.',
      ],
      hi: [
        'शनि देव कर्म, अनुशासन और स्थायी सफलता के कारक हैं। मेष में शनि के गोचर से मीन (अंतिम चरण), मेष (मध्य चरण) और वृषभ (प्रथम चरण) पर साढ़ेसाती रहेगी, जबकि कुंभ राशि साढ़ेसाती से मुक्त होगी।',
        'कन्या पर अष्टम ढैय्या, मकर पर अर्धाष्टम ढैय्या और तुला पर कंटक शनि रहेगा। मिथुन, वृश्चिक और कुंभ के लिए यह गोचर अत्यंत शुभ रहेगा।',
      ],
      te: [
        'శని కర్మ, క్రమశిక్షణ మరియు శాశ్వత విజయానికి కారకుడు. మేషంలో శని సంచారంతో మీనం, మేషం, వృషభ రాశులకు ఏలినాటి శని ఉంటుంది; కుంభ రాశికి ఏలినాటి శని పూర్తిగా తొలగిపోతుంది.',
        'కన్యకు అష్టమ శని, మకరానికి అర్ధాష్టమ శని, తులకు కంటక శని ఉంటుంది. మిథునం, వృశ్చికం, కుంభ రాశులకు శుభ యోగం.',
      ],
      ml: [
        'ശനി കർമ്മത്തിന്റെയും അച്ചടക്കത്തിന്റെയും കാരകനാണ്. മേടം രാശിയിലെ ശനി മാറ്റത്തോടെ മീനം, മേടം, ഇടവം രാശികൾക്ക് ഏഴരശ്ശനി ഉണ്ടാകും; കുംഭം രാശി ഏഴരശ്ശനിയിൽ നിന്ന് മോചിതമാകും.',
        'കന്നിക്ക് അഷ്ടമ ശനിയും മകരത്തിന് അർദ്ധാഷ്ടമ ശനിയും തുലാത്തിന് കണ്ടക ശനിയും ഉണ്ടാകും. മിഥുനം, വൃശ്ചികം, കുംഭം രാശികൾക്ക് അനുകൂലം.',
      ],
      kn: [
        'ಶನಿ ಕರ್ಮ, ಶಿಸ್ತು ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ಯಶಸ್ಸಿನ ಕಾರಕ. ಮೇಷದಲ್ಲಿ ಶನಿ ಸಂಚಾರದಿಂದ ಮೀನ, ಮೇಷ, ವೃಷಭ ರಾಶಿಗಳಿಗೆ ಸಾಡೇಸಾತಿ ನಡೆಯುತ್ತದೆ; ಕುಂಭ ರಾಶಿ ಸಾಡೇಸಾತಿಯಿಂದ ಮುಕ್ತವಾಗುತ್ತದೆ.',
        'ಕನ್ಯಾಗೆ ಅಷ್ಟಮ ಶನಿ, ಮಕರಕ್ಕೆ ಅರ್ಧಾಷ್ಟಮ ಶನಿ, ತುಲಾಗೆ ಕಂಟಕ ಶನಿ ಇರುತ್ತದೆ. ಮಿಥುನ, ವೃಶ್ಚಿಕ, ಕುಂಭ ರಾಶಿಗಳಿಗೆ ಶುಭ ಫಲ.',
      ],
      mr: [
        'शनी देव कर्म, शिस्त आणि शाश्वत यशाचे कारक आहेत. मेष राशीतील शनी गोचरामुळे मीन, मेष आणि वृषभ राशींना साडेसाती राहील, तर कुंभ राशीची साडेसाती पूर्णपणे संपेल.',
        'कन्येला अष्टम शनी, मकरला अर्धाष्टम शनी आणि तूळ राशीला कंटक शनी असेल. मिथुन, वृश्चिक व कुंभ राशींसाठी हे गोचर शुभ आहे.',
      ],
      bn: [
        'শনি কর্ম, শৃঙ্খলা ও দীর্ঘস্থায়ী সাফল্যের কারক। মেষ রাশিতে শনির গোচরে মীন, মেষ ও বৃষ রাশির সাড়ে সাতি চলবে এবং কুম্ভ রাশি সাড়ে সাতি থেকে মুক্ত হবে।',
        'কন্যার অষ্টম শনি, মকরের অর্ধাষ্টম শনি ও তুলার কণ্টক শনি থাকবে। মিথুন, বৃশ্চিক ও কুম্ভ রাশির জন্য এটি অত্যন্ত শুভ।',
      ],
      gu: [
        'શનિ દેવ કર્મ, શિસ્ત અને સ્થાયી સફળતાના કારક છે. મેષમાં શનિના ગોચરથી મીન, મેષ અને વૃષભ રાશિને સાડાસાતી રહેશે, જ્યારે કુંભ રાશિ સાડાસાતીથી મુક્ત થશે.',
        'કન્યાને અષ્ટમ શનિ, મકરને અર્ધાષ્ટમ શનિ અને તુલાને કંટક શનિ રહેશે. મિથુન, વૃશ્ચિક અને કુંભ માટે આ ગોચર શુભ છે.',
      ],
    },
    vakyaNote: {
      ta: 'குறிப்பு: 3 ஜூன் 2027, 20 அக்டோபர் 2027 மற்றும் 23 பிப்ரவரி 2028 ஆகியவை திருக்கணித (லஹிரி) தேதிகள். திருநள்ளாறு போன்ற வாக்கிய பஞ்சாங்க கோயில்களில் சனி பெயர்ச்சி விழா தேதி மாறுபடலாம்.',
      en: 'Note: 3 Jun 2027, 20 Oct 2027, and 23 Feb 2028 follow Thirukanidham (Lahiri Ayanamsa). Temples such as Thirunallar observing Vakya Panchangam may celebrate Sani Peyarchi on a different date.',
      hi: 'नोट: उपरोक्त तिथियाँ लाहिड़ी (तिरुकनिदम) पंचांग पर आधारित हैं। वाक्य पंचांग मानने वाले मंदिरों में तिथि भिन्न हो सकती है।',
      te: 'గమనిక: పై తేదీలు తిరుగణిత (లాహిరి) పంచాంగం ప్రకారం గణించబడ్డాయి. వాక్య పంచాంగ ఆలయ తేదీలు మారవచ్చు.',
      ml: 'കുറിപ്പ്: മുകളിലെ തീയതികൾ തിരുക്കണിത (ലാഹിരി) പഞ്ചാംഗം അനുസരിച്ചാണ്. വാക്യ പഞ്ചാംഗ ക്ഷേത്ര തീയതികൾ വ്യത്യാസപ്പെടാം.',
      kn: 'ಗಮನಿಸಿ: ಮೇಲಿನ ದಿನಾಂಕಗಳು ತಿರುಗಣಿತ (ಲಾಹಿರಿ) ಪಂಚಾಂಗದ ಪ್ರಕಾರ ಇವೆ. ವಾಕ್ಯ ಪಂಚಾಂಗ ದೇವಾಲಯದ ದಿನಾಂಕಗಳು ಭಿನ್ನವಾಗಿರಬಹುದು.',
      mr: 'टीप: वरील तारखा लाहिरी पंचांगानुसार आहेत. वाक्य पंचांगानुसार तारखेत फरक असू शकतो.',
      bn: 'দ্রষ্টব্য: উপরের তারিখগুলি লাহিড়ী পঞ্জিকা অনুযায়ী। বাক্য পঞ্জিকায় তারিখের পার্থক্য থাকতে পারে।',
      gu: 'નોંધ: ઉપરોક્ત તારીખો લાહિરી પંચાંગ મુજબ છે. વાક્ય પંચાંગ મુજબ તારીખમાં ફેરફાર હોઈ શકે છે.',
    },
    parigaramTitle: {
      ta: 'சனி பெயர்ச்சி 2027–2028 பாரம்பரிய பரிகாரங்கள்',
      en: 'Traditional Sani Peyarchi 2027–2028 Remedies',
      hi: 'शनि गोचर 2027–2028 के पारंपरिक उपाय',
      te: 'శని గోచారం 2027–2028 సంప్రదాయ పరిహారాలు',
      ml: 'ശനി മാറ്റം 2027–2028 പരമ്പരാഗത പരിഹാരങ്ങൾ',
      kn: 'ಶನಿ ಗೋಚಾರ 2027–2028 ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳು',
      mr: 'शनी गोचर 2027–2028 साठी पारंपरिक उपाय',
      bn: 'শনি গোচর ২০২৭–২০২৮-এর ঐতিহ্যবাহী প্রতিকার',
      gu: 'શનિ ગોચર 2027–2028 ના પરંપરાગત ઉપાયો',
    },
    parigaramItems: {
      ta: [
        'சனிக்கிழமைகளில் ஸ்ரீ ஆஞ்சநேயர் (அனுமன்) அல்லது ஸ்ரீ விநாயகரை வழிபட்டு வெற்றிலை மாலை / துளசி மாலை சாற்றவும்.',
        'சிவன் கோயிலில் நவக்கிரக சந்நிதியில் சனி பகவானுக்கு எள் எண்ணெய் தீபம் ஏற்றி வழிபடவும்.',
        'திருநள்ளாறு தர்ப்பாரண்யேஸ்வரர், குச்சனூர் அல்லது அருகிலுள்ள சனி தலங்களில் தரிசனம் செய்யலாம்.',
        'உழைக்கும் தொழிலாளர்கள், மாற்றுத்திறனாளிகள் மற்றும் முதியோருக்கு உணவு, உடை அல்லது எள் சாதம் தானம் செய்வது மிக உயர்ந்த பரிகாரம்.',
      ],
      en: [
        'Worship Lord Hanuman (Anjaneyar) or Lord Vinayagar on Saturdays and chant Hanuman Chalisa or Kolaru Pathigam.',
        'Light a sesame oil (gingelly) lamp at a Shiva or Navagraha shrine on Saturdays.',
        'Visit Thirunallar, Kuchanur, or a nearby Lord Shiva temple for peaceful darshan.',
        'Support hardworking laborers, differently-abled persons, and elders with food, clothes, or respectful help—the highest remedy for Saturn.',
      ],
      hi: [
        'शनिवार को भगवान हनुमान की पूजा करें और हनुमान चालीसा या सुंदरकांड का पाठ करें।',
        'शनि मंदिर या पीपल के नीचे सरसों/तिल के तेल का दीपक जलाएँ।',
        'श्रमिकों, बुजुर्गों और दिव्यांगजनों की सहायता व अन्नदान करें।',
        'वृद्धों, श्रमिकों और दिव्यांगजनों की सेवा करें तथा प्रतिदिन अनुशासन व धैर्य बनाए रखें।',
      ],
      te: [
        'శనివారాల్లో ఆంజనేయ స్వామిని ఆరాధించి హనుమాన్ చాలీసా పఠించండి.',
        'శివాలయంలో లేదా నవగ్రహ సన్నిధిలో నువ్వుల నూనె దీపం వెలిగించండి.',
        'కార్మికులకు, వృద్ధులకు అన్నదానం మరియు సహాయం చేయడం ఉత్తమ పరిహారం.',
        'వృద్ధులు, శ్రామికులు మరియు అవసరమైన వారికి సహాయం చేసి క్రమశిక్షణ, ఓర్పుతో ముందుకు సాగండి.',
      ],
      ml: [
        'ശനിയാഴ്ചകളിൽ ഹനുമാൻ സ്വാമിയെയും അയ്യപ്പസ്വാമിയെയും ശിവനെയും ഭജിക്കുക.',
        'നവഗ്രഹ സന്നിധിയിൽ എള്ളെണ്ണ വിളക്ക് തെളിയിക്കുക.',
        'മുതിർന്നവർക്കും അധ്വാനിക്കുന്നവർക്കും ഭക്ഷണവും സഹായവും നൽകുക.',
        'വയോജനങ്ങളെയും അധ്വാനിക്കുന്നവരെയും സഹായിക്കുകയും ദൈനംദിന അച്ചടക്കവും ക്ഷമയും പാലിക്കുകയും ചെയ്യുക.',
      ],
      kn: [
        'ಶನಿವಾರ ಹನುಮಾನ್ ಚಾಲೀಸಾ ಪಠಿಸಿ ಆಂಜನೇಯ ಸ್ವಾಮಿಯನ್ನು ಆರಾಧಿಸಿ.',
        'ಶಿವಾಲಯ ಅಥವಾ ನವಗ್ರಹ ಸನ್ನಿಧಿಯಲ್ಲಿ ಎಳ್ಳೆಣ್ಣೆ ದೀಪ ಹಚ್ಚಿ.',
        'ಹಿರಿಯರು ಮತ್ತು ಶ್ರಮಿಕರಿಗೆ ಅನ್ನದಾನ ಹಾಗೂ ನೆರವು ನೀಡಿ.',
        'ವೃದ್ಧರು, ಶ್ರಮಿಕರು ಮತ್ತು ಅಗತ್ಯವಿರುವವರಿಗೆ ನೆರವಾಗಿ ಶಿಸ್ತು ಹಾಗೂ ತಾಳ್ಮೆಯನ್ನು ಪಾಲಿಸಿ.',
      ],
      mr: [
        'शनिवारी श्री हनुमान व मारुती स्तोत्राचे पठण करा.',
        'शनि मंदिरात किंवा पिंपळाजवळ तिळाच्या तेलाचा दिवा लावा.',
        'कष्टकरी व वृद्धांना अन्नदान आणि मदत करा.',
        'वृद्ध, कष्टकरी आणि गरजूंची सेवा करा तसेच दररोज शिस्त व संयम राखा.',
      ],
      bn: [
        'শনিবার ভগবান হনুমান ও শিবের পূজা করুন এবং হনুমান চালিসা পাঠ করুন।',
        'নবগ্রহ বা শনি মন্দিরে তিলের তেলের প্রদীপ জ্বালান।',
        'শ্রমিক, প্রবীণ ও দরিদ্রদের অন্নদান ও সহায়তা করুন।',
        'বয়স্ক, শ্রমজীবী ও অসহায়দের সেবা করুন এবং প্রতিদিন শৃঙ্খলা ও ধৈর্য বজায় রাখুন।',
      ],
      gu: [
        'શનિવારે શ્રી હનુમાનજીની પૂજા કરો અને હનુમાન ચાલીસાનો પાઠ કરો.',
        'શિવ મંદિર અથવા નવગ્રહ સન્નિધિમાં તલના તેલનો દીવો કરો.',
        'શ્રમિકો અને વડીલોને અન્નદાન તથા મદદ કરો.',
        'વૃદ્ધો, શ્રમિકો અને જરૂરિયાતમંદોની સેવા કરો તથા દરરોજ શિસ્ત અને ધીરજ જાળવો.',
      ],
    },
    faqs: {
      ta: [
        { q: '2027–2028 சனி பெயர்ச்சி எப்போது நடைபெறுகிறது?', a: 'திருக்கணித பஞ்சாங்கத்தின்படி சனி பகவான் 3 ஜூன் 2027 அன்று மேஷ ராசியில் அதிசாரமாக நுழைந்து, 20 அக்டோபர் 2027 அன்று மீனத்திற்குத் திரும்பி, 23 பிப்ரவரி 2028 அன்று மேஷத்தில் நிலைபெறுகிறார்.' },
        { q: 'சனி மேஷத்தில் சஞ்சரிக்கும்போது எந்த ராசிகளுக்கு ஏழரைச் சனி?', a: 'மீனம் (பாத சனி), மேஷம் (ஜென்ம சனி), ரிஷபம் (விரய சனி) ஆகிய மூன்று ராசிகளுக்கு ஏழரைச் சனி நடைபெறும். கும்பம் ராசிக்கு ஏழரைச் சனி நிறைவடைகிறது.' },
      ],
      en: [
        { q: 'When does Sani Peyarchi 2027–2028 happen?', a: 'Per Thirukanidham (Lahiri) Panchangam, Saturn enters Aries on 3 Jun 2027 (Athisaram), returns retrograde to Pisces on 20 Oct 2027, and settles in Aries on 23 Feb 2028.' },
        { q: 'Which Rasis have Sade Sati (Ezharai Sani) when Saturn is in Aries?', a: 'Pisces (Patha/setting), Aries (Janma/peak), and Taurus (Viraya/rising) are in Sade Sati. Aquarius finishes its 7.5-year Sade Sati cycle.' },
      ],
      hi: [
        { q: 'शनि गोचर 2027–2028 कब होगा?', a: 'लाहिड़ी पंचांग के अनुसार शनि 3 जून 2027 को मेष में प्रवेश करेंगे, 20 अक्टूबर 2027 को मीन में लौटेंगे और 23 फरवरी 2028 को मेष में स्थिर होंगे।' },
        { q: 'शनि गोचर 2027–2028 में साढ़े साती व ढैय्या का प्रभाव कैसे कम करें?', a: 'शनिवार को तिल के तेल का दीप जलाना, हनुमान चालीसा पाठ, अनुशासन और अन्नदान से शनि के शुभ फल बढ़ते हैं।' },
      ],
      te: [
        { q: 'శని గోచారం 2027–2028 ఎప్పుడు జరుగుతుంది?', a: '3 జూన్ 2027న శని మేషంలోకి ప్రవేశించి, 20 అక్టోబర్ 2027న మీనానికి తిరిగి వచ్చి, 23 ఫిబ్రవరి 2028న మేషంలో స్థిరపడతారు.' },
        { q: 'శని గోచారం 2027–2028 లో ఏలినాటి శని, అష్టమ శని ప్రభావాన్ని ఎలా తగ్గించుకోవాలి?', a: 'శనివారం నువ్వుల నూనె దీపం వెలిగించడం, హనుమాన్ చాలీసా పారాయణం, క్రమశిక్షణ మరియు అన్నదానం శుభ ఫలితాలను ఇస్తాయి.' },
      ],
      ml: [
        { q: 'ശനി മാറ്റം 2027–2028 എപ്പോഴാണ്?', a: '3 ജൂൺ 2027-ന് ശനി മേടത്തിൽ പ്രവേശിച്ച്, 20 ഒക്ടോബർ 2027-ന് മീനത്തിലേക്ക് മടങ്ങി, 23 ഫെബ്രുവരി 2028-ന് മേടത്തിൽ സ്ഥിരമാകുന്നു.' },
        { q: 'ശനിമാറ്റം 2027–2028 കാലത്ത് ഏഴരശനി, കണ്ടകശനി ദോഷങ്ങൾ എങ്ങനെ കുറയ്ക്കാം?', a: 'ശനിയാഴ്ച എള്ളെണ്ണ വിളക്ക് തെളിയിക്കൽ, ഹനുമാൻ ചാലീസ ജപം, അച്ചടക്കം, അന്നദാനം എന്നിവ ശനി കൃപ നൽകും.' },
      ],
      kn: [
        { q: 'ಶನಿ ಗೋಚಾರ 2027–2028 ಯಾವಾಗ ನಡೆಯುತ್ತದೆ?', a: '3 ಜೂನ್ 2027ರಂದು ಶನಿ ಮೇಷಕ್ಕೆ ಪ್ರವೇಶಿಸಿ, 20 ಅಕ್ಟೋಬರ್ 2027ರಂದು ಮೀನಕ್ಕೆ ಮರಳಿ, 23 ಫೆಬ್ರವರಿ 2028ರಂದು ಮೇಷದಲ್ಲಿ ಸ್ಥಿರವಾಗುತ್ತಾರೆ.' },
        { q: 'ಶನಿ ಸಂಚಾರ 2027–2028 ರಲ್ಲಿ ಸಾಡೇಸಾತಿ ಮತ್ತು ಅಷ್ಟಮ ಶನಿ ಪ್ರಭಾವ ಕಡಿಮೆ ಮಾಡುವುದು ಹೇಗೆ?', a: 'ಶನಿವಾರ ಎಳ್ಳೆಣ್ಣೆ ದೀಪ ಹಚ್ಚುವುದು, ಹನುಮಾನ್ ಚಾಲೀಸಾ ಪಠಣ, ಶಿಸ್ತು ಮತ್ತು ಅನ್ನದಾನ ಶುಭ ಫಲ ನೀಡುತ್ತದೆ.' },
      ],
      mr: [
        { q: 'शनी गोचर 2027–2028 कधी आहे?', a: '3 जून 2027 रोजी शनी मेष राशीत प्रवेश करतील, 20 ऑक्टोबर 2027 रोजी मीन राशीत परततील आणि 23 फेब्रुवारी 2028 रोजी मेष राशीत स्थिरावतील.' },
        { q: 'शनी गोचर 2027–2028 मध्ये साडेसाती व अडीचकीचा प्रभाव कसा कमी करावा?', a: 'शनिवारी तिळाच्या तेलाचा दिवा लावणे, हनुमान चालीसा पठण, शिस्त आणि अन्नदान केल्याने शुभ फळ मिळते.' },
      ],
      bn: [
        { q: 'শনি গোচর ২০২৭–২০২৮ কবে ঘটবে?', a: '৩ জুন ২০২৭ শনি মেষে প্রবেশ করবেন, ২০ অক্টোবর ২০২৭ মীনে ফিরবেন এবং ২৩ ফেব্রুয়ারি ২০২৮ মেষ রাশিতে স্থায়ী হবেন।' },
        { q: 'শনি গোচর 2027–2028-এ সাড়ে সাতি ও ঢাইয়ার প্রভাব কীভাবে কমাবেন?', a: 'শনিবার তিলের তেলের প্রদীপ জ্বালানো, হনুমান চালিসা পাঠ, শৃঙ্খলা এবং অন্নদান শুভ ফল বাড়ায়।' },
      ],
      gu: [
        { q: 'શનિ ગોચર 2027–2028 ક્યારે છે?', a: '3 જૂન 2027 ના રોજ શનિ મેષ રાશિમાં પ્રવેશશે, 20 ઓક્ટોબર 2027 ના રોજ મીનમાં પાછા ફરશે અને 23 ફેબ્રુઆરી 2028 ના રોજ મેષમાં સ્થિર થશે.' },
        { q: 'શનિ ગોચર 2027–2028 માં સાડાસાતી અને ઢૈયાનો પ્રભાવ કેવી રીતે ઘટાડવો?', a: 'શનિવારે તલના તેલનો દીવો પ્રગટાવવો, હનુમાન ચાલીસા પાઠ, શિસ્ત અને અન્નદાનથી શુભ ફળ વધે છે.' },
      ],
    },
  },
}

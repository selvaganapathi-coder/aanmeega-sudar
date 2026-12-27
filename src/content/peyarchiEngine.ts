import { RASIS } from './rasi.ts'
import type { RasiSlug } from './types.ts'
import type { Lang } from '../i18n/languages.ts'
import { rasiName } from '../i18n/rasiNames.ts'
import { PEYARCHI_HUBS, PEYARCHI_UI, type PeyarchiFaqItem, type PeyarchiKey, type TransitTone } from './peyarchiData.ts'

const RASI_INDEX: Record<RasiSlug, number> = Object.fromEntries(
  RASIS.map((r, i) => [r.slug, i]),
) as Record<RasiSlug, number>

/** Standard Vedic Gochara house count (1..12) from Janma Rasi (moon sign) to transit sign. */
export function houseFromRasi(rasi: RasiSlug, transitSign: RasiSlug): number {
  return ((RASI_INDEX[transitSign] - RASI_INDEX[rasi] + 12) % 12) + 1
}

export interface RasiPhaseDetail {
  dateLabel: string
  signName: string
  secondarySignName?: string
  phaseLabel: string
  house: number
  secondaryHouse?: number
  houseText: string
  tone: TransitTone
}

export interface RasiPeyarchiGuide {
  key: PeyarchiKey
  rasi: RasiSlug
  rasiLabel: string
  overallTone: TransitTone
  specialTag?: string
  summary: string
  phases: RasiPhaseDetail[]
  career: string
  finance: string
  family: string
  health: string
  spiritual: string
  parigaram: string[]
  faqs: PeyarchiFaqItem[]
}

function guruToneForHouse(h: number): TransitTone {
  if (h === 2 || h === 5 || h === 7 || h === 9 || h === 11) return 'auspicious'
  if (h === 6 || h === 8 || h === 12) return 'caution'
  return 'balanced'
}

function rahuKetuToneForHouse(rahuH: number, ketuH: number): TransitTone {
  if (rahuH === 3 || rahuH === 6 || rahuH === 11 || ketuH === 3 || ketuH === 6 || ketuH === 11) return 'auspicious'
  if (rahuH === 1 || rahuH === 7 || rahuH === 8 || rahuH === 12) return 'caution'
  return 'balanced'
}

function saniToneAndTag(meshamHouse: number, lang: Lang): { tone: TransitTone; tag: string } {
  const tags = PEYARCHI_UI[lang].saniTags
  if (meshamHouse === 1) return { tone: 'caution', tag: tags.janma }
  if (meshamHouse === 12) return { tone: 'caution', tag: tags.viraya }
  if (meshamHouse === 2) return { tone: 'balanced', tag: tags.patha }
  if (meshamHouse === 8) return { tone: 'caution', tag: tags.ashtama }
  if (meshamHouse === 4) return { tone: 'caution', tag: tags.ardhashtama }
  if (meshamHouse === 7) return { tone: 'balanced', tag: tags.kandaka }
  if (meshamHouse === 3 || meshamHouse === 6 || meshamHouse === 11) return { tone: 'auspicious', tag: tags.favorable }
  return { tone: 'balanced', tag: tags.steady }
}

interface ToneTemplates {
  summary: (rasi: string, transit: string, hText: string) => string
  career: (rasi: string, hText: string) => string
  finance: (rasi: string, hText: string) => string
  family: (rasi: string, hText: string) => string
  health: (rasi: string) => string
  spiritual: (rasi: string) => string
}

const TEMPLATES: Record<Lang, Record<TransitTone, ToneTemplates>> = {
  ta: {
    auspicious: {
      summary: (r, tr, h) => r + ' ராசிக்கு ' + tr + ' (' + h + ') சாதகமான பலன்களைத் தரும்; வளர்ச்சி, சுப காரியங்கள் மற்றும் முயற்சிகளில் வெற்றி கிடைக்கும்.',
      career: (r, h) => r + ' ராசியினருக்கு ' + h + ' சஞ்சாரம் தொழில் மற்றும் உத்தியோகத்தில் புதிய பதவி, பாராட்டு மற்றும் விரிவாக்க வாய்ப்புகளைத் தரும். நீண்ட நாள் திட்டங்களை செயல்படுத்த உகந்த காலம்.',
      finance: (r, h) => h + ' சாதகமாக உள்ளதால் ' + r + ' ராசியினருக்கு வருமான உயர்வு, சேமிப்பு மற்றும் சொத்து சார்ந்த நன்மைகள் அதிகரிக்கும். முதலீடுகளைத் திட்டமிட்டுச் செய்யலாம்.',
      family: (r) => r + ' ராசியினர் குடும்பத்தில் மகிழ்ச்சி, சுப நிகழ்ச்சிகள் மற்றும் உறவினர்களின் ஒத்துழைப்பைப் பெறுவார்கள். திருமண முயற்சிகள் மற்றும் குழந்தை பாக்கியம் கைகூடும்.',
      health: (r) => r + ' ராசியினருக்கு மன உற்சாகமும் உடல் ஆரோக்கியமும் மேம்படும். வழக்கமான நடைப்பயிற்சி மற்றும் சாத்வீக உணவு ஆற்றலைத் தக்கவைக்கும்.',
      spiritual: (r) => 'நன்றியுணர்வுடன் இஷ்ட தெய்வ வழிபாடு, கோயில் தரிசனம் மற்றும் அன்னதானம் செய்வது ' + r + ' ராசியினருக்கு கிடைக்கும் நற்பலன்களை மேலும் நிலைப்படுத்தும்.',
    },
    balanced: {
      summary: (r, tr, h) => r + ' ராசிக்கு ' + tr + ' (' + h + ') மிதமான மற்றும் படிப்படியான முன்னேற்றத்தைத் தரும்; திட்டமிட்ட உழைப்பு நல்ல பலனை அளிக்கும்.',
      career: (r, h) => r + ' ராசியினருக்கு ' + h + ' சஞ்சாரம் நிலையான முன்னேற்றத்தைத் தரும். அவசர முடிவுகளைத் தவிர்த்து, திறன் மேம்பாடு மற்றும் பொறுமையான உழைப்பில் கவனம் செலுத்தவும்.',
      finance: (r, h) => h + ' அமைப்பால் ' + r + ' ராசியினருக்கு வரவும் செலவும் சமநிலையாக இருக்கும். தேவையற்ற கடன் அல்லது ஆபத்தான முதலீடுகளைத் தவிர்த்து சேமிப்பில் கவனம் செலுத்தவும்.',
      family: (r) => r + ' ராசியினர் குடும்ப உறுப்பினர்களுடன் மனம் விட்டுப் பேசுவதன் மூலம் புரிதலை வலுப்படுத்தலாம். பெரியோர்களின் ஆலோசனை நல்ல வழிகாட்டியாக அமையும்.',
      health: (r) => 'வேலை அழுத்தத்தைக் குறைத்து போதிய ஓய்வு எடுப்பது ' + r + ' ராசியினருக்கு அவசியம். தியானமும் பிராணாயாமமும் மன அமைதியைத் தரும்.',
      spiritual: (r) => 'வாரம் ஒருமுறை கோயிலுக்குச் சென்று தீபம் ஏற்றுவதும், தினசரி 10 நிமிடம் இறை சிந்தனையுடன் இருப்பதும் ' + r + ' ராசியினருக்கு தெளிவைத் தரும்.',
    },
    caution: {
      summary: (r, tr, h) => r + ' ராசிக்கு ' + tr + ' (' + h + ') பொறுமை, திட்டமிடல் மற்றும் ஆன்மீகப் பரிகாரங்கள் மூலம் தடைகளை வெல்லும் காலமாகும்.',
      career: (r, h) => r + ' ராசியினருக்கு ' + h + ' சஞ்சாரம் கூடுதல் பொறுப்புகளையும் சோதனைகளையும் தரலாம். பணியிடத்தில் வாக்குவாதங்களைத் தவிர்த்து, ஒழுக்கமான உழைப்பால் முன்னேறவும்.',
      finance: (r, h) => h + ' அமைப்பால் ' + r + ' ராசியினருக்கு எதிர்பாராத செலவுகள் ஏற்படலாம். ஜாமீன் கையெழுத்து, அவசரக் கடன் மற்றும் பெரிய முதலீடுகளில் மிகுந்த எச்சரிக்கை தேவை.',
      family: (r) => 'குடும்பத்தில் விட்டுக்கொடுத்துப் போவதும், கனிவான பேச்சும் ' + r + ' ராசியினருக்கு அமைதியைக் காக்கும். முக்கிய குடும்ப முடிவுகளைப் பெரியோருடன் கலந்து ஆலோசிக்கவும்.',
      health: (r) => r + ' ராசியினர் உணவு நேரம், உறக்கம் மற்றும் மருத்துவப் பரிசோதனைகளில் அக்கறை காட்ட வேண்டும். மன அழுத்தத்தைத் தவிர்க்கவும்.',
      spiritual: (r) => 'பாரம்பரிய பரிகாரங்கள், கோயில் வழிபாடு மற்றும் ஏழைகளுக்கு உதவுவது ' + r + ' ராசியினருக்கு சவால்களை மன அமைதியுடன் கடக்கப் பேருதவி புரியும்.',
    },
  },
  en: {
    auspicious: {
      summary: (r, tr, h) => 'For ' + r + ', ' + tr + ' (' + h + ') brings supportive momentum—favoring growth, auspicious milestones, and recognition.',
      career: (r, h) => 'With the transit activating the ' + h + ' for ' + r + ', professional visibility, leadership opportunities, and long-awaited breakthroughs gain traction. Ideal period to execute well-prepared plans.',
      finance: (r, h) => 'This favorable ' + h + ' alignment strengthens cash flow, savings, and long-term asset building for ' + r + '. Disciplined investments and debt reduction yield solid returns.',
      family: (r) => 'Warm harmony, auspicious family celebrations, and supportive elders bless ' + r + ' natives. Marriage proposals, home upgrades, or family reunions progress smoothly.',
      health: (r) => 'Vitality and mental clarity remain upbeat for ' + r + '. Maintaining regular morning walks and balanced meals sustains this positive energy.',
      spiritual: (r) => 'Express gratitude through temple darshan, lamp lighting, and quiet charity—magnifying the blessings available to ' + r + ' during this cycle.',
    },
    balanced: {
      summary: (r, tr, h) => 'For ' + r + ', ' + tr + ' (' + h + ') offers steady, earned progress—rewarding patience, skill building, and measured decisions.',
      career: (r, h) => 'The ' + h + ' transit encourages ' + r + ' natives to focus on consistency, upskilling, and reliable teamwork. Avoid hasty job switches; steady execution pays off.',
      finance: (r, h) => 'Income and expenses stay balanced for ' + r + ' under this ' + h + ' placement. Prioritize emergency savings and avoid speculative risks.',
      family: (r) => 'Clear, empathetic communication keeps domestic life peaceful for ' + r + '. Seek counsel from elders before major household commitments.',
      health: (r) => 'Pace your workload and protect sleep quality. Simple pranayama and mindful routines help ' + r + ' stay centered.',
      spiritual: (r) => 'Weekly temple visits and 10 minutes of daily japa or quiet reflection bring clarity and inner steadiness for ' + r + '.',
    },
    caution: {
      summary: (r, tr, h) => 'For ' + r + ', ' + tr + ' (' + h + ') calls for patience, prudent planning, and devotional grounding to turn tests into lasting strength.',
      career: (r, h) => 'The ' + h + ' transit may bring extra responsibilities or workspace tests for ' + r + '. Stay calm, document agreements clearly, and let disciplined work speak for you.',
      finance: (r, h) => 'Budget thoughtfully for ' + r + ' while the ' + h + ' is active. Avoid standing surety for loans, impulsive borrowing, or unverified ventures.',
      family: (r) => 'Gentle speech and patience preserve harmony at home for ' + r + '. Listen with empathy and postpone avoidable arguments.',
      health: (r) => 'Prioritize timely meals, restorative sleep, and routine health checkups for ' + r + '. Manage stress with daily prayer or walking.',
      spiritual: (r) => 'Traditional remedies, Saturday/Thursday lamp worship, and charitable giving bring strong inner protection and calm for ' + r + '.',
    },
  },
  hi: {
    auspicious: {
      summary: (r, tr, h) => r + ' राशि के लिए ' + tr + ' (' + h + ') शुभ फलदायी है—प्रगति, शुभ कार्य और प्रयासों में सफलता के संकेत हैं।',
      career: (r, h) => r + ' राशि वालों के लिए ' + h + ' में गोचर कार्यक्षेत्र में पदोन्नति, सम्मान और नए अवसर लेकर आएगा।',
      finance: (r, h) => h + ' की शुभ स्थिति से ' + r + ' राशि की आय और बचत में वृद्धि होगी। सोच-समझकर किया गया निवेश लाभ देगा।',
      family: (r) => r + ' राशि के परिवार में सुख-शांति, मांगलिक कार्य और अपनों का सहयोग बढ़ेगा।',
      health: (r) => r + ' राशि वालों का उत्साह और स्वास्थ्य बेहतर रहेगा; नियमित योग और सात्विक आहार लाभकारी रहेगा।',
      spiritual: (r) => 'इष्ट देव की आराधना, मंदिर दर्शन और अन्नदान से ' + r + ' राशि को मिलने वाले शुभ फल और स्थिर होंगे।',
    },
    balanced: {
      summary: (r, tr, h) => r + ' राशि के लिए ' + tr + ' (' + h + ') संतुलित और क्रमिक प्रगति का समय है—धैर्य व परिश्रम से सफलता मिलेगी।',
      career: (r, h) => r + ' राशि के लिए ' + h + ' का गोचर नियमित प्रयास और कौशल विकास से स्थिर उन्नति देगा। जल्दबाजी से बचें।',
      finance: (r, h) => h + ' में गोचर के कारण ' + r + ' राशि की आय और व्यय संतुलित रहेंगे। सुरक्षित बचत को प्राथमिकता दें।',
      family: (r) => r + ' राशि वाले संवाद और धैर्य से पारिवारिक सौहार्द बनाए रखें। बड़ों की सलाह उपयोगी रहेगी।',
      health: (r) => 'काम के साथ पर्याप्त विश्राम और प्राणायाम ' + r + ' राशि के लिए लाभदायक रहेगा।',
      spiritual: (r) => 'साप्ताहिक मंदिर दर्शन और नियमित मंत्र जप ' + r + ' राशि को मानसिक शांति और स्पष्टता प्रदान करेंगे।',
    },
    caution: {
      summary: (r, tr, h) => r + ' राशि के लिए ' + tr + ' (' + h + ') धैर्य, अनुशासन और पारंपरिक उपायों से चुनौतियों को पार करने का समय है।',
      career: (r, h) => r + ' राशि के लिए ' + h + ' में गोचर अतिरिक्त जिम्मेदारी ला सकता है। कार्यस्थल पर संयम और अनुशासन बनाए रखें।',
      finance: (r, h) => h + ' के प्रभाव से ' + r + ' राशि को अनावश्यक खर्च और जोखिम भरे निवेश से बचना चाहिए।',
      family: (r) => 'मधुर वाणी और समझदारी से ' + r + ' राशि के पारिवारिक संबंध सुरक्षित और शांत रहेंगे।',
      health: (r) => r + ' राशि वाले नियमित दिनचर्या, संतुलित भोजन और पर्याप्त नींद पर ध्यान दें।',
      spiritual: (r) => 'पारंपरिक उपाय, दीपदान और जरूरतमंदों की सेवा ' + r + ' राशि को धैर्य और रक्षा प्रदान करेगी।',
    },
  },
  te: {
    auspicious: {
      summary: (r, tr, h) => r + ' రాశి వారికి ' + tr + ' (' + h + ') శుభ ఫలితాలను ఇస్తుంది—అభివృద్ధి, శుభ కార్యాలు మరియు విజయాలు కలుగుతాయి.',
      career: (r, h) => r + ' రాశి వారికి ' + h + ' సంచారం ఉద్యోగంలో పురోగతి, గుర్తింపు మరియు వ్యాపార విస్తరణకు తోడ్పడుతుంది.',
      finance: (r, h) => h + ' అనుకూలంగా ఉండటంతో ' + r + ' రాశి వారికి ఆదాయం, పొదుపు మరియు ఆస్తి వృద్ధి మెరుగుపడతాయి.',
      family: (r) => r + ' రాశి వారి కుటుంబంలో ఆనందం, శుభ కార్యాలు మరియు పెద్దల ఆశీస్సులు లభిస్తాయి.',
      health: (r) => r + ' రాశి వారికి ఉత్సాహం మరియు ఆరోగ్యం బాగుంటాయి; క్రమమైన నడక మంచిది.',
      spiritual: (r) => 'ఆలయ దర్శనం, దీపారాధన మరియు అన్నదానం ' + r + ' రాశి వారికి శుభ ఫలితాలను రెట్టింపు చేస్తాయి.',
    },
    balanced: {
      summary: (r, tr, h) => r + ' రాశి వారికి ' + tr + ' (' + h + ') మిశ్రమ మరియు క్రమమైన పురోగతిని ఇస్తుంది—ఓర్పుతో మంచి ఫలితాలు వస్తాయి.',
      career: (r, h) => r + ' రాశి వారికి ' + h + ' సంచారం నిరంతర శ్రమ ద్వారా స్థిరమైన వృద్ధిని ఇస్తుంది. తొందరపాటు నిర్ణయాలు వద్దు.',
      finance: (r, h) => h + ' స్థితి వల్ల ' + r + ' రాశి వారికి ఆదాయం, ఖర్చులు సమంగా ఉంటాయి. పొదుపుపై దృష్టి పెట్టండి.',
      family: (r) => 'కుటుంబ సభ్యులతో స్నేహపూర్వక సంభాషణ ' + r + ' రాశి వారికి శాంతిని కలిగిస్తుంది.',
      health: (r) => 'తగిన విశ్రాంతి, ధ్యానం మరియు సమయపాలన ' + r + ' రాశి వారికి మేలు చేస్తాయి.',
      spiritual: (r) => 'వారానికి ఒకసారి ఆలయ దర్శనం మరియు నిత్య ప్రార్థన ' + r + ' రాశి వారికి మనశ్శాంతిని ఇస్తాయి.',
    },
    caution: {
      summary: (r, tr, h) => r + ' రాశి వారికి ' + tr + ' (' + h + ') ఓర్పు, ప్రణాళిక మరియు పరిహారాల ద్వారా సవాళ్లను అధిగమించే కాలం.',
      career: (r, h) => r + ' రాశి వారికి ' + h + ' సంచారం అదనపు బాధ్యతలను తెస్తుంది. పని ప్రదేశంలో ప్రశాంతంగా వ్యవహరించండి.',
      finance: (r, h) => h + ' ప్రభావంతో ' + r + ' రాశి వారు అనవసర ఖర్చులు, పెద్ద అప్పులకు దూరంగా ఉండటం శ్రేయస్కరం.',
      family: (r) => 'సహనం మరియు మృదువైన మాటలు ' + r + ' రాశి వారి కుటుంబంలో సామరస్యాన్ని కాపాడుతాయి.',
      health: (r) => r + ' రాశి వారు ఆహార నియమాలు, నిద్ర మరియు ఆరోగ్య పరీక్షలపై శ్రദ്ധ పెట్టాలి.',
      spiritual: (r) => 'సంప్రదాయ పరిహారాలు, దీపారాధన మరియు దానాలు ' + r + ' రాశి వారికి రక్షణ, ప్రశాంతతను అందిస్తాయి.',
    },
  },
  ml: {
    auspicious: {
      summary: (r, tr, h) => r + ' രാശിക്കാർക്ക് ' + tr + ' (' + h + ') അനുകൂല ഫലങ്ങൾ നൽകും—വളർച്ചയും ശുഭകാര്യങ്ങളും കൈവരും.',
      career: (r, h) => r + ' രാശിക്കാർക്ക് ' + h + ' സഞ്ചാരം തൊഴിൽ പുരോഗതിയും അംഗീകാരവും പുതിയ അവസരങ്ങളും നൽകും.',
      finance: (r, h) => h + ' അനുകൂലമായതിനാൽ ' + r + ' രാശിക്കാർക്ക് വരുമാന വർധനയും സമ്പാദ്യവും മെച്ചപ്പെടും.',
      family: (r) => r + ' രാശിക്കാരുടെ കുടുംബത്തിൽ സന്തോഷവും മംഗളകർമ്മങ്ങളും ഉണ്ടാകും.',
      health: (r) => r + ' രാശിക്കാർക്ക് ഉന്മേഷവും നല്ല ആരോഗ്യവും നിലനിൽക്കും.',
      spiritual: (r) => 'ക്ഷേത്ര ദർശനവും അന്നദാനവും ' + r + ' രാശിക്കാർക്ക് ശുഭഫലങ്ങൾ വർധിപ്പിക്കും.',
    },
    balanced: {
      summary: (r, tr, h) => r + ' രാശിക്കാർക്ക് ' + tr + ' (' + h + ') മിശ്രവും ക്രമവുമായ പുരോഗതി നൽകുന്ന കാലമാണ്.',
      career: (r, h) => r + ' രാശിക്കാർക്ക് ' + h + ' സഞ്ചാരം സ്ഥിരതയുള്ള അധ്വാനത്തിലൂടെ നേട്ടങ്ങൾ നൽകും. തിടുക്കമുള്ള തീരുമാനങ്ങൾ ഒഴിവാക്കുക.',
      finance: (r, h) => h + ' നില അനുസരിച്ച് ' + r + ' രാശിക്കാർക്ക് വരവും ചെലവും സമനിലയിലായിരിക്കും.',
      family: (r) => 'കുടുംബാംഗങ്ങളുമായുള്ള നല്ല ആശയവിനിമയം ' + r + ' രാശിക്കാർക്ക് സമാധാനം നൽകും.',
      health: (r) => 'മതിയായ വിശ്രമവും പ്രാണായാമവും ' + r + ' രാശിക്കാർക്ക് ഗുണം ചെയ്യും.',
      spiritual: (r) => 'നിത്യപ്രാർത്ഥനയും ആഴ്ചയിലൊരിക്കൽ ക്ഷേത്രദർശനവും ' + r + ' രാശിക്കാർക്ക് മനസ്സമാധാനം നൽകും.',
    },
    caution: {
      summary: (r, tr, h) => r + ' രാശിക്കാർക്ക് ' + tr + ' (' + h + ') ക്ഷമയും പരിഹാരങ്ങളും വഴി തടസ്സങ്ങൾ മറികടക്കേണ്ട കാലമാണ്.',
      career: (r, h) => r + ' രാശിക്കാർക്ക് ' + h + ' സഞ്ചാരം അധിക ഉത്തരവാദിത്തങ്ങൾ നൽകാം; ശാന്തതയോടെ പ്രവർത്തിക്കുക.',
      finance: (r, h) => h + ' സ്വാധീനത്താൽ ' + r + ' രാശിക്കാർ അനാവശ്യ ചെലവുകളും വലിയ കടങ്ങളും ഒഴിവാക്കുക.',
      family: (r) => 'സഹനശീലവും സൗമ്യമായ സംസാരവും ' + r + ' രാശിക്കാരുടെ കുടുംബസമാധാനം കാക്കും.',
      health: (r) => r + ' രാശിക്കാർ ഭക്ഷണക്രമത്തിലും ഉറക്കത്തിലും ശ്രദ്ധ പുലർത്തുക.',
      spiritual: (r) => 'പരമ്പരാഗത പരിഹാരങ്ങളും വിളക്ക് തെളിയിക്കലും ദാനധർമ്മങ്ങളും ' + r + ' രാശിക്കാർക്ക് ആത്മബലം നൽകും.',
    },
  },
  kn: {
    auspicious: {
      summary: (r, tr, h) => r + ' ರಾಶಿಯವರಿಗೆ ' + tr + ' (' + h + ') ಶುಭ ಫಲಗಳನ್ನು ನೀಡುತ್ತದೆ—ಪ್ರಗತಿ ಮತ್ತು ಶುಭ ಕಾರ್ಯಗಳಿಗೆ ಅನುಕೂಲ.',
      career: (r, h) => r + ' ರಾಶಿಯವರಿಗೆ ' + h + ' ಸಂಚಾರ ವೃತ್ತಿಯಲ್ಲಿ ಬಡ್ತಿ, ಗೌರವ ಮತ್ತು ಹೊಸ ಅವಕಾಶಗಳನ್ನು ತರುತ್ತದೆ.',
      finance: (r, h) => h + ' ಅನುಕೂಲವಾಗಿರುವುದರಿಂದ ' + r + ' ರಾಶಿಯವರಿಗೆ ಆದಾಯ ಮತ್ತು ಉಳಿತಾಯ ಹೆಚ್ಚುತ್ತದೆ.',
      family: (r) => r + ' ರಾಶಿಯವರ ಕುಟುಂಬದಲ್ಲಿ ಸಂತೋಷ, ಶುಭ ಕಾರ್ಯಗಳು ಮತ್ತು ಹಿರಿಯರ ಆಶೀರ್ವಾದ ದೊರೆಯುತ್ತದೆ.',
      health: (r) => r + ' ರಾಶಿಯವರಿಗೆ ಉತ್ಸಾಹ ಮತ್ತು ಉತ್ತಮ ಆರೋಗ್ಯ ಇರುತ್ತದೆ.',
      spiritual: (r) => 'ದೇವಾಲಯ ದರ್ಶನ ಮತ್ತು ಅನ್ನದಾನ ' + r + ' ರಾಶಿಯವರಿಗೆ ಶುಭ ಫಲಗಳನ್ನು ಸ್ಥಿರಗೊಳಿಸುತ್ತದೆ.',
    },
    balanced: {
      summary: (r, tr, h) => r + ' ರಾಶಿಯವರಿಗೆ ' + tr + ' (' + h + ') ಮಿಶ್ರ ಮತ್ತು ಕ್ರಮೇಣ ಪ್ರಗತಿಯ ಕಾಲವಾಗಿದೆ.',
      career: (r, h) => r + ' ರಾಶಿಯವರಿಗೆ ' + h + ' ಸಂಚಾರ ನಿರಂತರ ಶ್ರಮದಿಂದ ಸ್ಥಿರ ಯಶಸ್ಸನ್ನು ನೀಡುತ್ತದೆ.',
      finance: (r, h) => h + ' ಸ್ಥಿತಿಯಿಂದ ' + r + ' ರಾಶಿಯವರಿಗೆ ಆದಾಯ-ವೆಚ್ಚ ಸಮತೋಲನದಲ್ಲಿರುತ್ತದೆ.',
      family: (r) => 'ಕುಟುಂಬದವರೊಂದಿಗೆ ಸೌಹಾರ್ದ ಸಂಭಾಷಣೆ ' + r + ' ರಾಶಿಯವರಿಗೆ ಶಾಂತಿ ತರುತ್ತದೆ.',
      health: (r) => 'ಸಮರ್ಪಕ ವಿಶ್ರಾಂತಿ ಮತ್ತು ಧ್ಯಾನ ' + r + ' ರಾಶಿಯವರಿಗೆ ಒಳ್ಳೆಯದು.',
      spiritual: (r) => 'ನಿಯಮಿತ ಪ್ರಾರ್ಥನೆ ಮತ್ತು ದೇವಾಲಯ ಭೇಟಿ ' + r + ' ರಾಶಿಯವರಿಗೆ ಮನಃಶಾಂತಿ ನೀಡುತ್ತದೆ.',
    },
    caution: {
      summary: (r, tr, h) => r + ' ರಾಶಿಯವರಿಗೆ ' + tr + ' (' + h + ') ತಾಳ್ಮೆ, ಶಿಸ್ತು ಮತ್ತು ಪರಿಹಾರಗಳ ಮೂಲಕ ಮುನ್ನಡೆಯುವ ಕಾಲ.',
      career: (r, h) => r + ' ರಾಶಿಯವರಿಗೆ ' + h + ' ಸಂಚಾರ ಹೆಚ್ಚುವರಿ ಜವಾಬ್ದಾರಿ ತರಬಹುದು; ಶಾಂತವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಿ.',
      finance: (r, h) => h + ' ಪ್ರಭಾವದಿಂದ ' + r + ' ರಾಶಿಯವರು ಅನಗತ್ಯ ವೆಚ್ಚ ಮತ್ತು ಸಾಲದಿಂದ ದೂರವಿರಬೇಕು.',
      family: (r) => 'ಸಹನೆ ಮತ್ತು ಮೃದು ಮಾತು ' + r + ' ರಾಶಿಯವರ ಕುಟುಂಬದಲ್ಲಿ ಶಾಂತಿ ಕಾಪಾಡುತ್ತದೆ.',
      health: (r) => r + ' ರಾಶಿಯವರು ಆಹಾರ, ನಿದ್ರೆ ಮತ್ತು ಆರೋಗ್ಯದ ಕಡೆ ವಿಶೇಷ ಗಮನ ನೀಡಿ.',
      spiritual: (r) => 'ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳು ಮತ್ತು ದಾನಧರ್ಮ ' + r + ' ರಾಶಿಯವರಿಗೆ ರಕ್ಷಣೆ ಮತ್ತು ಧೈರ್ಯ ನೀಡುತ್ತದೆ.',
    },
  },
  mr: {
    auspicious: {
      summary: (r, tr, h) => r + ' राशीसाठी ' + tr + ' (' + h + ') शुभ फलदायी आहे—प्रगती, शुभ कार्ये आणि यशाचे योग आहेत.',
      career: (r, h) => r + ' राशीसाठी ' + h + ' गोचर करिअरमध्ये बढती, सन्मान आणि नव्या संधी देईल.',
      finance: (r, h) => h + ' अनुकूल असल्याने ' + r + ' राशीची आर्थिक स्थिती व बचत मजबूत होईल.',
      family: (r) => r + ' राशीच्या कुटुंबात आनंद, मंगल कार्ये आणि आप्तांचे सहकार्य लाभेल.',
      health: (r) => r + ' राशीसाठी आरोग्य आणि उत्साह उत्तम राहील.',
      spiritual: (r) => 'मंदिर दर्शन, दीपप्रज्वलन आणि अन्नदान ' + r + ' राशीचे शुभ फळ अधिक दृढ करेल.',
    },
    balanced: {
      summary: (r, tr, h) => r + ' राशीसाठी ' + tr + ' (' + h + ') संतुलित व सातत्यपूर्ण प्रगतीचा काळ आहे.',
      career: (r, h) => r + ' राशीसाठी ' + h + ' गोचर सातत्यपूर्ण कष्टातून स्थिर यश देईल; घाई टाळा.',
      finance: (r, h) => h + ' स्थितीमुळे ' + r + ' राशीचा जमा-खर्च संतुलित राहील.',
      family: (r) => 'सुसंवाद व समजूतदारपणाने ' + r + ' राशीचे कौटुंबिक वातावरण शांत राहील.',
      health: (r) => 'पुरेशी विश्रांती व प्राणायाम ' + r + ' राशीसाठी फायदेशीर ठरेल.',
      spiritual: (r) => 'नियमित नामस्मरण आणि मंदिर भेट ' + r + ' राशीला मानसिक स्पष्टता देईल.',
    },
    caution: {
      summary: (r, tr, h) => r + ' राशीसाठी ' + tr + ' (' + h + ') संयम, नियोजन आणि पारंपरिक उपायांनी अडचणींवर मात करण्याचा काळ आहे.',
      career: (r, h) => r + ' राशीसाठी ' + h + ' गोचर अतिरिक्त जबाबदाऱ्या आणू शकते; शांतपणे काम करा.',
      finance: (r, h) => h + ' प्रभावामुळे ' + r + ' राशीने अनावश्यक खर्च व जोखमीची गुंतवणूक टाळावी.',
      family: (r) => 'संयम आणि गोड बोलण्याने ' + r + ' राशीतील कौटुंबिक सौहार्द टिकून राहील.',
      health: (r) => r + ' राशीने वेळेवर आहार, झोप आणि आरोग्याची काळजी घ्यावी.',
      spiritual: (r) => 'पारंपरिक उपाय आणि गरजूंना मदत ' + r + ' राशीला आंतरिक बळ आणि शांती देईल.',
    },
  },
  bn: {
    auspicious: {
      summary: (r, tr, h) => r + ' রাশির জন্য ' + tr + ' (' + h + ') শুভ ফলদায়ক—অগ্রগতি, শুভ কাজ ও সাফল্যের যোগ রয়েছে।',
      career: (r, h) => r + ' রাশির জন্য ' + h + ' গোচর কর্মক্ষেত্রে উন্নতি, সম্মান ও নতুন সুযোগ এনে দেবে।',
      finance: (r, h) => h + ' অনুকূল হওয়ায় ' + r + ' রাশির আয় ও সঞ্চয় বৃদ্ধি পাবে।',
      family: (r) => r + ' রাশির পরিবারে আনন্দ, শুভ অনুষ্ঠান ও গুরুজনদের আশীর্বাদ থাকবে।',
      health: (r) => r + ' রাশির স্বাস্থ্য ও মানসিক উৎসাহ ভালো থাকবে।',
      spiritual: (r) => 'মন্দির দর্শন ও অন্নদান ' + r + ' রাশির শুভ ফলকে আরও স্থায়ী করবে।',
    },
    balanced: {
      summary: (r, tr, h) => r + ' রাশির জন্য ' + tr + ' (' + h + ') মিশ্র ও ধারাবাহিক উন্নতির সময়।',
      career: (r, h) => r + ' রাশির জন্য ' + h + ' গোচর নিয়মিত পরিশ্রমের মাধ্যমে স্থিতিশীল অগ্রগতি দেবে।',
      finance: (r, h) => h + ' অবস্থানের কারণে ' + r + ' রাশির আয় ও ব্যয় ভারসাম্যপূর্ণ থাকবে।',
      family: (r) => 'পারিবারিক আলোচনায় ধৈর্য ও সহানুভূতি ' + r + ' রাশির শান্তি বজায় রাখবে।',
      health: (r) => 'পর্যাপ্ত বিশ্রাম ও প্রাণায়াম ' + r + ' রাশির জন্য উপকারী।',
      spiritual: (r) => 'নিয়মিত প্রার্থনা ও মন্দির দর্শন ' + r + ' রাশিকে মানসিক শান্তি দেবে।',
    },
    caution: {
      summary: (r, tr, h) => r + ' রাশির জন্য ' + tr + ' (' + h + ') ধৈর্য, শৃঙ্খলা ও প্রতিকারের মাধ্যমে বাধা অতিক্রমের সময়।',
      career: (r, h) => r + ' রাশির জন্য ' + h + ' গোচর বাড়তি দায়িত্ব আনতে পারে; শান্ত থেকে কাজ করুন।',
      finance: (r, h) => h + ' প্রভাবে ' + r + ' রাশিকে অপ্রয়োজনীয় ব্যয় ও ঝুঁকিপূর্ণ বিনিয়োগ এড়াতে হবে।',
      family: (r) => 'সংযত কথাবার্তা ও ধৈর্য ' + r + ' রাশির পারিবারিক সম্প্রীতি রক্ষা করবে।',
      health: (r) => r + ' রাশির নিয়মিত ঘুম, খাদ্যাভ্যাস ও স্বাস্থ্যের যত্ন নেওয়া জরুরি।',
      spiritual: (r) => 'ঐতিহ্যবাহী প্রতিকার ও দানধর্ম ' + r + ' রাশিকে মানসিক শক্তি ও সুরক্ষা দেবে।',
    },
  },
  gu: {
    auspicious: {
      summary: (r, tr, h) => r + ' રાશિ માટે ' + tr + ' (' + h + ') શુભ ફળદાયી છે—પ્રગતિ, શુભ કાર્યો અને સફળતાના યોગ છે.',
      career: (r, h) => r + ' રાશિ માટે ' + h + ' ગોચર કારકિર્દીમાં પ્રગતિ, સન્માન અને નવી તકો લાવશે.',
      finance: (r, h) => h + ' અનુકૂળ હોવાથી ' + r + ' રાશિની આવક અને બચતમાં વધારો થશે.',
      family: (r) => r + ' રાશિના પરિવારમાં આનંદ, શુભ પ્રસંગો અને વડીલોના આશીર્વાદ રહેશે.',
      health: (r) => r + ' રાશિ માટે ઉત્સાહ અને આરોગ્ય સારું રહેશે.',
      spiritual: (r) => 'મંદિર દર્શન અને અન્નદાન ' + r + ' રાશિના શુભ ફળને વધુ સ્થિર કરશે.',
    },
    balanced: {
      summary: (r, tr, h) => r + ' રાશિ માટે ' + tr + ' (' + h + ') સંતુલિત અને ક્રમશઃ પ્રગતિનો સમય છે.',
      career: (r, h) => r + ' રાશિ માટે ' + h + ' ગોચર નિયમિત મહેનતથી સ્થિર સફળતા આપશે; ઉતાવળ ટાળો.',
      finance: (r, h) => h + ' સ્થિતિથી ' + r + ' રાશિની આવક અને ખર્ચ સંતુલિત રહેશે.',
      family: (r) => 'પરિવાર સાથે શાંત સંવાદ ' + r + ' રાશિમાં સુમેળ જાળવી રાખશે.',
      health: (r) => 'પૂરતો આરામ અને પ્રાણાયામ ' + r + ' રાશિ માટે લાભદાયી રહેશે.',
      spiritual: (r) => 'નિયમિત પ્રાર્થના અને મંદિર દર્શન ' + r + ' રાશિને માનસિક શાંતિ આપશે.',
    },
    caution: {
      summary: (r, tr, h) => r + ' રાશિ માટે ' + tr + ' (' + h + ') ધીરજ, આયોજન અને પરંપરાગત ઉપાયોથી પડકારો પાર કરવાનો સમય છે.',
      career: (r, h) => r + ' રાશિ માટે ' + h + ' ગોચર વધારાની જવાબદારી લાવી શકે છે; શાંતિથી કામ કરો.',
      finance: (r, h) => h + ' અસરથી ' + r + ' રાશિએ બિનજરૂરી ખર્ચ અને જોખમી રોકાણથી બચવું.',
      family: (r) => 'નમ્ર વાણી અને ધીરજ ' + r + ' રાશિના પરિવારમાં શાંતિ જાળવશે.',
      health: (r) => r + ' રાશિએ સમયસર ભોજન, ઊંઘ અને આરોગ્યની કાળજી લેવી.',
      spiritual: (r) => 'પરંપરાગત ઉપાયો અને જરૂરિયાતમંદોને મદદ ' + r + ' રાશિને આંતરિક બળ અને શાંતિ આપશે.',
    },
  },
}

export function buildRasiPeyarchiGuide(key: PeyarchiKey, rasi: RasiSlug, lang: Lang): RasiPeyarchiGuide {
  const hub = PEYARCHI_HUBS[key]
  const ui = PEYARCHI_UI[lang]
  const rasiLabel = rasiName(lang, rasi)

  const phases: RasiPhaseDetail[] = hub.phases.map((p) => {
    const house = houseFromRasi(rasi, p.sign)
    const secondaryHouse = p.secondarySign ? houseFromRasi(rasi, p.secondarySign) : undefined
    let tone: TransitTone = 'balanced'
    let houseText = ui.houseLabel(house)

    if (key === 'guru') {
      tone = guruToneForHouse(house)
    } else if (key === 'rahuKetu' && secondaryHouse !== undefined) {
      tone = rahuKetuToneForHouse(house, secondaryHouse)
      houseText = ui.rahuHouseLabel(house) + ' · ' + ui.ketuHouseLabel(secondaryHouse)
    } else if (key === 'sani') {
      tone = saniToneAndTag(house, lang).tone
    }

    return {
      dateLabel: p.dateLabel[lang],
      signName: rasiName(lang, p.sign),
      secondarySignName: p.secondarySign ? rasiName(lang, p.secondarySign) : undefined,
      phaseLabel: p.phaseLabel[lang],
      house,
      secondaryHouse,
      houseText,
      tone,
    }
  })

  // Primary phase for overall tone: for Guru, middle direct phase (Simmam) weighted with any auspicious phase; for Sani, settled Mesham phase (last); for Rahu-Ketu, single active phase.
  let overallTone: TransitTone = phases[0].tone
  let specialTag: string | undefined
  let primaryHouseText = phases[0].houseText

  if (key === 'guru') {
    const tones = phases.map((p) => p.tone)
    overallTone = tones.includes('auspicious') ? 'auspicious' : tones.filter((t) => t === 'caution').length >= 2 ? 'caution' : 'balanced'
    primaryHouseText = phases.map((p) => ui.houseLabel(p.house)).join(' → ')
  } else if (key === 'sani') {
    const settled = phases[phases.length - 1]
    const info = saniToneAndTag(settled.house, lang)
    overallTone = info.tone
    specialTag = info.tag
    primaryHouseText = ui.houseLabel(settled.house)
  }

  const tpl = TEMPLATES[lang][overallTone]
  const shortTransit = hub.shortName[lang]

  const faqs: PeyarchiFaqItem[] = [
    {
      q: lang === 'ta'
        ? rasiLabel + ' ராசிக்கு ' + shortTransit + ' எப்படி இருக்கும்?'
        : lang === 'en'
          ? 'How is ' + shortTransit + ' for ' + rasiLabel + ' Rasi?'
          : rasiLabel + ' — ' + shortTransit + '?',
      a: tpl.summary(rasiLabel, shortTransit, primaryHouseText),
    },
    ...hub.faqs[lang].slice(0, 2),
  ]

  return {
    key,
    rasi,
    rasiLabel,
    overallTone,
    specialTag,
    summary: tpl.summary(rasiLabel, shortTransit, primaryHouseText),
    phases,
    career: tpl.career(rasiLabel, primaryHouseText),
    finance: tpl.finance(rasiLabel, primaryHouseText),
    family: tpl.family(rasiLabel, primaryHouseText),
    health: tpl.health(rasiLabel),
    spiritual: tpl.spiritual(rasiLabel),
    parigaram: hub.parigaramItems[lang],
    faqs,
  }
}

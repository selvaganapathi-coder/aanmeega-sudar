import type { Lang } from '../i18n/languages.ts'
import { AANMEEGAM_LOCALES, type ExtraLang } from './aanmeegamLocales.ts'

export interface FestivalRow {
  month: string
  name: string
  significance: string
}

export interface DevotionalCard {
  id: string
  deity: string
  title: string
  practice: string
  bestDay: string
}

export interface AanmeegamFaq {
  q: string
  a: string
}

export interface AanmeegamCopy {
  festivalColHeader?: string
  breadcrumbName: string
  seoTitle: string
  seoDescription: string
  h1: string
  kicker: string
  lead: string
  intro: string[]
  viradhamHeading: string
  viradhamLead: string
  monthlyViradhams: { name: string; desc: string }[]
  festivalsHeading: string
  festivalsLead: string
  festivals: FestivalRow[]
  calendarCta: string
  panchangamCta: string
  slokasHeading: string
  slokasLead: string
  slokas: DevotionalCard[]
  peyarchiHeading: string
  peyarchiLead: string
  astrologyHeading: string
  astrologyLead: string
  links: {
    rasiPalan: string
    rasi2027: string
    jathagam: string
    porutham: string
    blog: string
    consultation: string
  }
  faqs: AanmeegamFaq[]
}

const FESTIVALS_EN: FestivalRow[] = [
  { month: 'Jan 2027', name: 'Thai Pongal & Thaipusam', significance: 'Harvest thanksgiving to Surya Bhagavan and grand Murugan kavadi & vel worship.' },
  { month: 'Mar 2027', name: 'Maha Shivaratri', significance: 'All-night Shiva vigil (four-kala abhishekam & Bilva archana) for inner stillness.' },
  { month: '14 Apr 2027', name: 'Tamil New Year (Puthandu) / Vishu', significance: 'Sun enters Mesham (Chithirai 1); Panchangam reading, kani darshan, and family blessings.' },
  { month: 'Apr 2027', name: 'Chithra Pournami', significance: 'Full moon in Chithra nakshatra; sacred to Chithragupta, Shiva temples, and charitable giving.' },
  { month: 'May 2027', name: 'Vaikasi Visakam', significance: 'Incarnation day of Lord Murugan; milk pot offerings and Kanda Sashti Kavacham chanting.' },
  { month: 'Aug 2027', name: 'Aadi Perukku & Aadi Velli', significance: 'Gratitude to sacred rivers, Goddess Amman worship, and lamp offerings on Fridays.' },
  { month: 'Sep 2027', name: 'Vinayagar Chathurthi', significance: 'Auspicious worship of Lord Ganesha with Arugampul and Kozhukattai for removing obstacles.' },
  { month: 'Oct 2027', name: 'Navaratri & Vijayadashami', significance: 'Nine nights of Durga, Lakshmi, and Saraswati worship culminating in Vidyarambham.' },
  { month: 'Oct 2027', name: 'Deepavali', significance: 'Festival of lamps, Ganga Snanam oil bath before dawn, and Lakshmi Narayana prayers.' },
  { month: 'Nov 2027', name: 'Skanda Sashti & Soorasamharam', significance: 'Six-day Murugan viradham for courage, protection, and victory over inner negativity.' },
  { month: 'Nov / Dec 2027', name: 'Karthigai Deepam', significance: 'Sacred lamp festival at Thiruvannamalai and homes, honoring Lord Shiva as eternal light.' },
]

const FESTIVALS_TA: FestivalRow[] = [
  { month: 'ஜனவரி 2027', name: 'தைப் பொங்கல் & தைப்பூசம்', significance: 'சூரிய பகவான் வழிபாடு மற்றும் முருகப் பெருமானுக்கு காவடி, வேல் வழிபாடு.' },
  { month: 'மார்ச் 2027', name: 'மகா சிவராத்திரி', significance: 'நான்கு கால சிவ அபிஷேகம், வில்வ அர்ச்சனை மற்றும் இரவு விழிப்பு தியானம்.' },
  { month: '14 ஏப்ரல் 2027', name: 'தமிழ் புத்தாண்டு (சித்திரை 1)', significance: 'சூரியன் மேஷ ராசியில் பிரவேசிக்கும் புனித நாள்; பஞ்சாங்கம் படித்தல் மற்றும் கோயில் தரிசனம்.' },
  { month: 'ஏப்ரல் 2027', name: 'சித்ரா பௌர்ணமி', significance: 'சித்திரை நட்சத்திர பௌர்ணமி; சித்ரகுப்தன் வழிபாடு, கிரிவலம் மற்றும் அன்னதானம்.' },
  { month: 'மே 2027', name: 'வைகாசி விசாகம்', significance: 'முருகப் பெருமான் அவதாரத் திருநாள்; பால்குடம் மற்றும் கந்த சஷ்டி கவசம் பாராயணம்.' },
  { month: 'ஆகஸ்ட் 2027', name: 'ஆடிப்பெருக்கு & ஆடி வெள்ளி', significance: 'நதி வழிபாடு, அம்மன் கோயில்களில் விளக்கு பூஜை மற்றும் கூழ் வார்த்தல்.' },
  { month: 'செப்டம்பர் 2027', name: 'விநாயகர் சதுர்த்தி', significance: 'அருகம்புல், கொழுக்கட்டை படைத்து தடைகளை நீக்கும் விநாயகப் பெருமான் வழிபாடு.' },
  { month: 'அக்டோபர் 2027', name: 'நவராத்திரி & விஜயதசமி', significance: 'துர்க்கை, லட்சுமி, சரஸ்வதி ஒன்பது நாள் வழிபாடு மற்றும் வித்யாரம்பம்.' },
  { month: 'அக்டோபர் 2027', name: 'தீபாவளி', significance: 'அதிகாலை கங்கா ஸ்நானம், தீப ஒளி வழிபாடு மற்றும் குடும்ப மகிழ்ச்சி.' },
  { month: 'நவம்பர் 2027', name: 'கந்த சஷ்டி & சூரசம்ஹாரம்', significance: 'ஆறு நாள் முருகன் விரதம்; தைரியம், ஆரோக்கியம் மற்றும் ஆன்மீக வெற்றி தரும்.' },
  { month: 'நவ / டிச 2027', name: 'திருக்கார்த்திகை தீபம்', significance: 'திருவண்ணாமலை மகாதீபம் மற்றும் இல்லங்களில் அகல் விளக்கு ஏற்றி ஜோதி வழிபாடு.' },
]

const MONTHLY_EN = [
  { name: 'Pradosham (Trayodashi)', desc: 'Observed twice a month during sunset (4:30–6:00 PM) with Shiva & Nandi abhishekam for inner peace and karmic relief.' },
  { name: 'Ekadasi', desc: '11th lunar day dedicated to Lord Maha Vishnu; light sattvic fasting and Vishnu Sahasranama chanting.' },
  { name: 'Pournami (Full Moon)', desc: 'Ideal for Satyanarayana Puja, Girivalam, Devi Lalitha Sahasranama, and serene meditation.' },
  { name: 'Amavasai (New Moon)', desc: 'Sacred day for Pitru Tharpanam (ancestral gratitude), charity, and silent prayer.' },
  { name: 'Sashti & Krithigai', desc: 'Monthly Murugan viradham days for courage, focus, and family harmony.' },
  { name: 'Sankatahara Chathurthi', desc: '4th lunar day after Full Moon dedicated to Lord Vinayagar for clearing life hurdles.' },
]

const MONTHLY_TA = [
  { name: 'பிரதோஷம் (திரயோதசி)', desc: 'மாதம் இருமுறை மாலை 4:30–6:00 மணிக்கு நந்தி மற்றும் சிவபெருமான் வழிபாடு; மன அமைதியும் பாவ நிவர்த்தியும் தரும்.' },
  { name: 'ஏகாதசி', desc: 'மகா விஷ்ணுவுக்கு உகந்த விரத நாள்; எளிய சாத்வீக உணவு மற்றும் விஷ்ணு சஹஸ்ரநாமம் பாராயணம்.' },
  { name: 'பௌர்ணமி', desc: 'கிரிவலம், சத்தியநாராயண பூஜை, லலிதா சஹஸ்ரநாமம் மற்றும் தியானத்திற்கு மிகச் சிறந்த நாள்.' },
  { name: 'அமாவாசை', desc: 'முன்னோர் தர்ப்பணம் (பித்ரு வழிபாடு), அன்னதானம் மற்றும் அமைதியான பிரார்த்தனைக்கு உரிய நாள்.' },
  { name: 'சஷ்டி & கிருத்திகை', desc: 'முருகப் பெருமான் அருள் பெற மாதந்தோறும் கடைப்பிடிக்கும் விரத நாட்கள்.' },
  { name: 'சங்கடஹர சதுர்த்தி', desc: 'பௌர்ணமிக்குப் பின் வரும் சதுர்த்தி நாளில் விநாயகர் வழிபாடு தடைகளை நீக்கும்.' },
]

const SLOKAS_EN: DevotionalCard[] = [
  { id: 'ganapathi', deity: 'Lord Vinayagar', title: 'Ganapathi Vandana (Obstacle Remover)', practice: 'Begin every morning or new task with "Shuklambaradharam Vishnum…" or "Vakratunda Mahakaya…" and light a small ghee/oil lamp.', bestDay: 'Daily morning & Chaturthi' },
  { id: 'murugan', deity: 'Lord Murugan', title: 'Kanda Sashti Kavacham & Vel Maral', practice: 'Recite Kanda Sashti Kavacham or "Om Saravana Bhava" 108 times for mental strength, protection, and family wellbeing.', bestDay: 'Tuesdays, Sashti & Krithigai' },
  { id: 'shiva', deity: 'Lord Shiva', title: 'Panchakshara & Pradosham Prayer', practice: 'Chant "Om Namah Shivaya" calmly during twilight; recite Kolaru Pathigam when facing planetary stress.', bestDay: 'Mondays & Pradosham' },
  { id: 'navagraha', deity: 'Navagraha', title: 'Navagraha Stotram & Planetary Balance', practice: 'Offer quiet prayers to Surya and the nine grahas, pairing devotion with ethical conduct and charity to the needy.', bestDay: 'Sundays & Transit days' },
  { id: 'gayatri', deity: 'Surya & Gayatri', title: 'Morning Deepam & Gayatri Meditation', practice: 'Face East after bath at sunrise, light a lamp at the home altar, and meditate on the Gayatri Mantra for clarity and wisdom.', bestDay: 'Every morning at sunrise' },
]

const SLOKAS_TA: DevotionalCard[] = [
  { id: 'ganapathi', deity: 'ஸ்ரீ விநாயகர்', title: 'விநாயகர் அகவல் & சுக்லாம்பரதரம்', practice: 'ஒவ்வொரு நாள் காலையிலும் புதிய முயற்சிக்கு முன்பும் விநாயகரை நினைத்து தீபம் ஏற்றி வழிபட தடைகள் நீங்கும்.', bestDay: 'தினமும் காலை & சதுர்த்தி' },
  { id: 'murugan', deity: 'ஸ்ரீ முருகப் பெருமான்', title: 'கந்த சஷ்டி கவசம் & சரவணபவ ஜபம்', practice: 'தினமும் கந்த சஷ்டி கவசம் அல்லது "ஓம் சரவண பவ" 108 முறை பாராயணம் செய்வது தைரியமும் பாதுகாப்பும் தரும்.', bestDay: 'செவ்வாய், சஷ்டி & கிருத்திகை' },
  { id: 'shiva', deity: 'ஸ்ரீ சிவபெருமான்', title: 'திருவைந்தெழுத்து & கோளறு பதிகம்', practice: 'பிரதோஷ மாலை நேரத்தில் "ஓம் நமசிவாய" ஜபம் மற்றும் திருஞானசம்பந்தர் அருளிய கோளறு பதிகம் படிக்க கிரக தோஷம் விலகும்.', bestDay: 'திங்கள் & பிரதோஷம்' },
  { id: 'navagraha', deity: 'நவக்கிரகங்கள்', title: 'நவக்கிரக ஸ்தோத்திரம் & தர்மம்', practice: 'கிரக பெயர்ச்சி காலங்களில் நவக்கிரக வழிபாட்டுடன் அன்னதானம் மற்றும் பெரியோருக்கு உதவுவது சிறந்த பலன் தரும்.', bestDay: 'ஞாயிறு & பெயர்ச்சி நாட்கள்' },
  { id: 'gayatri', deity: 'சூரியன் & காயத்ரி', title: 'காலை தீப வழிபாடு & காயத்ரி மந்திரம்', practice: 'அதிகாலை நீராடி கிழக்கு நோக்கி தீபம் ஏற்றி காயத்ரி மந்திரம் தியானம் செய்வது புத்தித் தெளிவும் அமைதியும் தரும்.', bestDay: 'தினமும் சூரிய உதயத்தில்' },
]

function makeLocalizedAanmeegam(
  lang: Lang,
  over: {
    breadcrumbName?: string
    seoTitle: string
    seoDescription: string
    h1: string
    kicker: string
    lead: string
    intro: string[]
    viradhamHeading: string
    viradhamLead: string
    festivalsHeading: string
    festivalsLead: string
    calendarCta: string
    panchangamCta: string
    slokasHeading: string
    slokasLead: string
    peyarchiHeading: string
    peyarchiLead: string
    astrologyHeading: string
    astrologyLead: string
    links: AanmeegamCopy['links']
    faqs: AanmeegamFaq[]
  },
): AanmeegamCopy {
  if (lang === 'ta') {
    return { ...over, breadcrumbName: 'ஆன்மீகம்', festivalColHeader: 'விரதம் / திருவிழா', monthlyViradhams: MONTHLY_TA, festivals: FESTIVALS_TA, slokas: SLOKAS_TA }
  }
  if (lang === 'en') {
    return { ...over, breadcrumbName: 'Aanmeegam', festivalColHeader: 'Viradham / Festival', monthlyViradhams: MONTHLY_EN, festivals: FESTIVALS_EN, slokas: SLOKAS_EN }
  }
  const pack = AANMEEGAM_LOCALES[lang as ExtraLang]
  const faqs = over.faqs.length < 2 ? [...over.faqs, pack.secondFaq] : over.faqs
  return {
    ...over,
    breadcrumbName: pack.breadcrumbName,
    festivalColHeader: pack.festivalColHeader,
    monthlyViradhams: pack.monthlyViradhams,
    festivals: pack.festivals,
    slokas: pack.slokas,
    faqs,
  }
}

export const AANMEEGAM_COPY: Record<Lang, AanmeegamCopy> = {
  ta: makeLocalizedAanmeegam('ta', {
    seoTitle: 'ஆன்மீகம் / Aanmeegam – 2027 விரத நாட்கள், ஸ்லோகங்கள் | ஆன்மீகச் சுடர்',
    seoDescription: '2027 விரத நாட்கள் (பிரதோஷம், ஏகாதசி, பௌர்ணமி, அமாவாசை), திருவிழாக்கள், தினசரி ஸ்லோகங்கள் மற்றும் கிரக பெயர்ச்சி வழிகாட்டி — ஆன்மீகச் சுடர்.',
    h1: 'ஆன்மீகம்: 2027 விரத நாட்கள், ஸ்லோகங்கள் மற்றும் வழிபாட்டு வழிகாட்டி',
    kicker: 'ஆன்மீக வழிகாட்டி · மோக்ஷிதா ஜோதிடம்',
    lead: 'தமிழ் ஆன்மீக மரபுப்படி 2027 விரத நாட்கள், முக்கிய திருவிழாக்கள், தினசரி ஸ்லோக வழிபாடு மற்றும் கிரக பெயர்ச்சி பரிகாரங்களை ஒரே இடத்தில் அறியுங்கள்.',
    intro: [
      'ஆன்மீகம் என்பது அன்றாட வாழ்க்கையில் ஒழுக்கம், நன்றியுணர்வு, அமைதி மற்றும் இறை நம்பிக்கையை வளர்க்கும் பாரம்பரிய வாழ்வியல் ஆகும். காலை தீப வழிபாடு, மாத விரதங்கள் மற்றும் கோயில் தரிசனம் மனத் தெளிவைத் தருகின்றன.',
      'இப்பக்கத்தில் 2027-ஆம் ஆண்டின் முக்கிய விரதங்கள், திருவிழாக்கள், தினசரி பாராயண வழிகாட்டல்கள் மற்றும் திருக்கணித பஞ்சாங்க இணைப்புகளைத் தொகுத்துள்ளோம்.',
    ],
    viradhamHeading: 'மாதந்தோறும் கடைப்பிடிக்கும் முக்கிய விரதங்கள்',
    viradhamLead: 'ஒவ்வொரு மாதமும் வரும் இந்த ஆறு புனித நாட்களின் துல்லியமான தேதிகளை நமது தமிழ் தினசரி காலண்டரில் பார்க்கலாம்.',
    festivalsHeading: '2027 முக்கிய விரத & திருவிழா வழிகாட்டி',
    festivalsLead: '2027-ஆம் ஆண்டின் முக்கிய ஆன்மீக விழாக்கள் மற்றும் வழிபாட்டு சிறப்புகள் (திருக்கணித பஞ்சாங்கம்).',
    calendarCta: '2027 தமிழ் காலண்டர் பார்க்க',
    panchangamCta: 'இன்றைய பஞ்சாங்கம்',
    slokasHeading: 'தினசரி வழிபாடு & புனித ஸ்லோக வழிகாட்டி',
    slokasLead: 'வீட்டிலேயே அமைதியாகக் கடைப்பிடிக்கக்கூடிய எளிய, பாரம்பரிய ஆன்மீக வழிமுறைகள்.',
    peyarchiHeading: '2026–2028 கிரக பெயர்ச்சி வழிகாட்டிகள்',
    peyarchiLead: 'குரு, ராகு–கேது மற்றும் சனி பெயர்ச்சிகளுக்கான 12 ராசி பலன்கள் மற்றும் பாரம்பரிய பரிகாரங்கள்.',
    astrologyHeading: 'ஜோதிடம் & ஆன்மீக சேவைகள்',
    astrologyLead: 'உங்கள் ஜாதகம், திருமண பொருத்தம் மற்றும் தினசரி ராசி பலன்களை நேரடியாக அறியுங்கள்.',
    links: {
      rasiPalan: 'இன்றைய ராசி பலன்',
      rasi2027: '2027 வருட ராசி பலன்',
      jathagam: 'ஆன்லைன் ஜாதகம் (₹200)',
      porutham: 'திருமண பொருத்தம்',
      blog: 'ஆன்மீக கட்டுரைகள்',
      consultation: 'நேரடி ஜோதிட ஆலோசனை',
    },
    faqs: [
      { q: '2027 பிரதோஷம், ஏகாதசி மற்றும் பௌர்ணமி தேதிகளை எங்கே பார்க்கலாம்?', a: 'நமது தமிழ் தினசரி காலண்டர் (/tamil-calendar) பக்கத்தில் 2023 முதல் 2027 வரை ஒவ்வொரு மாதத்திற்கும் பிரதோஷம், ஏகாதசி, பௌர்ணமி, அமாவாசை மற்றும் சுப முகூர்த்த தேதிகளைப் பார்க்கலாம்.' },
      { q: 'வீட்டில் தினசரி எளிய ஆன்மீக வழிபாட்டை எப்படித் தொடங்குவது?', a: 'அதிகாலை குளித்து பூஜை அறையில் நல்லெண்ணெய் அல்லது நெய் தீபம் ஏற்றி, விநாயகர் துதி, இஷ்ட தெய்வ நாமம் அல்லது கந்த சஷ்டி கவசம் 10 நிமிடம் அமைதியாகப் படிப்பது சிறந்தது.' },
    ],
  }),
  en: makeLocalizedAanmeegam('en', {
    seoTitle: 'Aanmeegam / Spiritual – 2027 Viradham, Slokas & Temple Guides | Aanmeega Sudar',
    seoDescription: 'Complete Aanmeegam spiritual hub: 2027 Viradham & festival guide (Pradosham, Ekadasi, Pournami, Thaipusam, Shivaratri), daily slokas, and 2026–2028 Peyarchi remedies.',
    h1: 'Aanmeegam & Hindu Spiritual Guides: 2027 Viradham, Slokas & Remedies',
    kicker: 'Spiritual Hub · Mokshitha Jothidam',
    lead: 'Explore authentic Tamil & Vedic devotional practices, 2027 Viradham and festival highlights, daily sloka routines, and planetary transit (Peyarchi) guides.',
    intro: [
      'Aanmeegam is the living practice of gratitude, mindful discipline, and devotion in everyday life. Lighting a morning lamp, observing monthly viradham days, and chanting sacred verses cultivate calm clarity.',
      'This hub brings together 2027 festival highlights, monthly fasting guides, simple home prayers, and direct links to our Thirukanidham Panchangam and 2023–2027 Tamil Daily Calendar.',
    ],
    viradhamHeading: 'Monthly Sacred Viradham Days',
    viradhamLead: 'Check exact monthly dates for every Pradosham, Ekadasi, Pournami, and Amavasai in our interactive Tamil Daily Calendar.',
    festivalsHeading: '2027 Key Viradham & Festival Guide',
    festivalsLead: 'Major Tamil and Hindu spiritual observances through 2027 with their devotional significance.',
    calendarCta: 'Open 2027 Tamil Calendar',
    panchangamCta: "Today's Panchangam",
    slokasHeading: 'Daily Devotional Practices & Sacred Slokas',
    slokasLead: 'Simple, authentic devotional habits you can follow peacefully at home.',
    peyarchiHeading: '2026–2028 Planetary Transit Guides (Peyarchi)',
    peyarchiLead: 'Read Thirukanidham dates, 12-Rasi house effects, and traditional remedies for Jupiter, Rahu–Ketu, and Saturn.',
    astrologyHeading: 'Vedic Astrology & Temple Guidance',
    astrologyLead: 'Combine spiritual practice with personalized horoscope, matching, and daily Rasi guidance.',
    links: {
      rasiPalan: 'Daily Rasi Palan',
      rasi2027: '2027 Yearly Rasi Palan',
      jathagam: 'Online Jathagam Report (₹200)',
      porutham: 'Thirumana Porutham',
      blog: 'Spiritual Articles',
      consultation: '1-on-1 Consultation',
    },
    faqs: [
      { q: 'Where can I check exact 2027 Pradosham, Ekadasi, and Muhurtham dates?', a: 'Open our interactive Tamil Daily Calendar (/en/tamil-calendar) to view month-by-month Pradosham, Ekadasi, Pournami, Amavasai, and Subha Muhurtham dates from 2023 to 2027.' },
      { q: 'What is a simple daily Aanmeegam routine for busy families?', a: 'Light a ghee or sesame oil lamp each morning, offer a brief prayer to Lord Vinayagar and your Ishta Devata, and spend 5–10 minutes chanting a familiar stotram or practicing quiet gratitude.' },
    ],
  }),
  hi: makeLocalizedAanmeegam('hi', {
    seoTitle: 'आध्यात्म / Aanmeegam – 2027 व्रत, मंत्र एवं मंदिर मार्गदर्शिका | Aanmeega Sudar',
    seoDescription: '2027 के प्रमुख व्रत और त्योहार (प्रदोष, एकादशी, पूर्णिमा, महाशिवरात्रि), दैनिक स्तोत्र-मंत्र और ग्रह गोचर उपाय — आन्मीग सुडर।',
    h1: 'आध्यात्म: 2027 व्रत-त्योहार, दैनिक स्तोत्र एवं भक्ति मार्गदर्शिका',
    kicker: 'आध्यात्मिक केंद्र · मोक्षिता ज्योतिषम',
    lead: 'वर्ष 2027 के प्रमुख व्रत, त्योहार, दैनिक पूजा-पाठ, मंत्र साधना और ग्रह गोचर उपायों की प्रामाणिक मार्गदर्शिका।',
    intro: [
      'आध्यात्म दैनिक जीवन में शांति, अनुशासन और ईश्वर के प्रति कृतज्ञता का मार्ग है। प्रातः दीप प्रज्वलन, मासिक व्रत और स्तोत्र पाठ मन को स्थिर और सकारात्मक बनाते हैं।',
      'यहाँ 2027 के प्रमुख पर्व, मासिक व्रत और ग्रह गोचर मार्गदर्शिकाओं को एक साथ संकलित किया गया है।',
    ],
    viradhamHeading: 'मासिक प्रमुख व्रत एवं पवित्र तिथियाँ',
    viradhamLead: 'प्रदोष, एकादशी, पूर्णिमा और अमावस्या की सटीक तिथियाँ हमारे दैनिक कैलेंडर में देखें।',
    festivalsHeading: '2027 के प्रमुख व्रत एवं पर्व मार्गदर्शिका',
    festivalsLead: 'वर्ष 2027 के महत्वपूर्ण आध्यात्मिक उत्सव और उनका महत्व।',
    calendarCta: '2027 दैनिक कैलेंडर देखें',
    panchangamCta: 'आज का पंचांग',
    slokasHeading: 'दैनिक भक्ति साधना एवं पवित्र स्तोत्र',
    slokasLead: 'घर पर प्रतिदिन आसानी से किए जाने वाले पारंपरिक आध्यात्मिक अभ्यास।',
    peyarchiHeading: '2026–2028 ग्रह गोचर मार्गदर्शिकाएँ',
    peyarchiLead: 'गुरु, राहु-केतु और शनि गोचर के लिए 12 राशियों का फल और पारंपरिक उपाय।',
    astrologyHeading: 'ज्योतिष एवं परामर्श सेवाएँ',
    astrologyLead: 'दैनिक राशिफल, जन्म कुंडली रिपोर्ट और विवाह मिलान के लिए सीधे जुड़ें।',
    links: {
      rasiPalan: 'आज का राशिफल',
      rasi2027: 'वार्षिक राशिफल 2027',
      jathagam: 'ऑनलाइन जन्म कुंडली (₹200)',
      porutham: 'विवाह कुंडली मिलान',
      blog: 'आध्यात्मिक लेख',
      consultation: 'ज्योतिष परामर्श',
    },
    faqs: [
      { q: '2027 के प्रदोष, एकादशी और पूर्णिमा की सटीक तिथियाँ कहाँ देखें?', a: 'आप हमारे 2023–2027 दैनिक कैलेंडर (/hi/tamil-calendar) में हर महीने के प्रदोष, एकादशी, पूर्णिमा, अमावस्या और शुभ मुहूर्त देख सकते हैं।' },
    ],
  }),
  te: makeLocalizedAanmeegam('te', {
    seoTitle: 'ఆధ్యాత్మికం / Aanmeegam – 2027 వ్రతాలు, మంత్రాలు & ఆలయాలు | Aanmeega Sudar',
    seoDescription: '2027 ముఖ్య వ్రతాలు, పండుగలు (ప్రదోషం, ఏకాదశి, పౌర్ణమి, శివరాత్రి), నిత్య స్తోత్రాలు మరియు గ్రహ గోచార పరిహారాలు — ఆన్మీగ సుడర్.',
    h1: 'ఆధ్యాత్మికం: 2027 వ్రతాలు, మంత్రాలు మరియు భక్తి మార్గదర్శి',
    kicker: 'ఆధ్యాత్మిక కేంద్రం · మోక్షిత జ్యోతిషం',
    lead: '2027 ముఖ్య వ్రతాలు, పండుగలు, నిత్య స్తోత్ర పారాయణం మరియు గ్రహ గోచార పరిహారాల సమగ్ర మార్గదర్శి.',
    intro: [
      'ఆధ్యాత్మికం అంటే రోజువారీ జీవితంలో ప్రశాంతత, భక్తి మరియు ధర్మాన్ని పాటించడం. ఉదయం దీపారాధన, మాస వ్రతాలు మరియు స్తోత్ర పారాయణం మనసుకు బలాన్ని ఇస్తాయి.',
      'ఈ కేంద్రం 2027 పండుగలు, మాస వ్రతాలు, ఇంటి ప్రార్థనలు మరియు మా పంచాంగం, 2023–2027 దినసరి క్యాలెండర్ లింకులను ఒకచోట చేర్చుతుంది.',
    ],
    viradhamHeading: 'మాసిక ముఖ్య వ్రత దినాలు',
    viradhamLead: 'ప్రదోషం, ఏకాదశి, పౌర్ణమి, అమావాస్య తేదీలను మా క్యాలెండర్‌లో చూడండి.',
    festivalsHeading: '2027 ముఖ్య వ్రత & పండుగల మార్గదర్శి',
    festivalsLead: '2027 సంవత్సరంలోని ప్రధాన ఆధ్యాత్మిక పండుగలు మరియు వాటి ప్రాముఖ్యత.',
    calendarCta: '2027 క్యాలెండర్ చూడండి',
    panchangamCta: 'ఈరోజు పంచాంగం',
    slokasHeading: 'నిత్య భక్తి సాధన & పవిత్ర స్తోత్రాలు',
    slokasLead: 'ఇంట్లోనే ప్రశాంతంగా పాటించదగిన సంప్రదాయ ఆధ్యాత్మిక నియమాలు.',
    peyarchiHeading: '2026–2028 గ్రహ గోచార మార్గదర్శులు',
    peyarchiLead: 'గురు, రాహు-కేతు మరియు శని గోచార ఫలితాలు మరియు పరిహారాలు.',
    astrologyHeading: 'జ్యోతిష్య & ఆధ్యాత్మిక సేవలు',
    astrologyLead: 'రాశి ఫలాలు, జాతక నివేదిక మరియు వివాహ పొంతన సేవలు.',
    links: {
      rasiPalan: 'ఈరోజు రాశి ఫలాలు',
      rasi2027: '2027 వార్షిక రాశి ఫలాలు',
      jathagam: 'ఆన్‌లైన్ జాతకం (₹200)',
      porutham: 'వివాహ పొంతన',
      blog: 'ఆధ్యాత్మిక వ్యాసాలు',
      consultation: 'జ్యోతిష్య సంప్రదింపు',
    },
    faqs: [
      { q: '2027 ప్రదోషం, ఏకాదశి తేదీలు ఎక్కడ చూడవచ్చు?', a: 'మా డైలీ క్యాలెండర్ (/te/tamil-calendar) లో 2023 నుండి 2027 వరకు ప్రతి నెల వ్రతాలు మరియు ముహూర్తాలు చూడవచ్చు.' },
    ],
  }),
  ml: makeLocalizedAanmeegam('ml', {
    seoTitle: 'ആധ്യാത്മികം / Aanmeegam – 2027 വ്രതങ്ങൾ, മന്ത്രങ്ങൾ & ക്ഷേത്രങ്ങൾ | Aanmeega Sudar',
    seoDescription: '2027 പ്രധാന വ്രതങ്ങളും ഉത്സവങ്ങളും (പ്രദോഷം, ഏകാദശി, പൗർണ്ണമി, ശിവരാത്രി), നിത്യ സ്തോത്രങ്ങളും ഗ്രഹ മാറ്റ പരിഹാരങ്ങളും.',
    h1: 'ആധ്യാത്മികം: 2027 വ്രതങ്ങൾ, സ്തോത്രങ്ങൾ & ഭക്തി മാർഗ്ഗനിർദ്ദേശം',
    kicker: 'ആധ്യാത്മിക കേന്ദ്രം · മോക്ഷിത ജ്യോതിഷം',
    lead: '2027-ലെ പ്രധാന വ്രതങ്ങൾ, ഉത്സവങ്ങൾ, നിത്യ പ്രാർത്ഥനകൾ, ഗ്രഹ മാറ്റ പരിഹാരങ്ങൾ എന്നിവ ഒരിടത്ത്.',
    intro: [
      'ആധ്യാത്മികത ദൈനംദിന ജീവിതത്തിൽ സമാധാനവും ഭക്തിയും അച്ചടക്കവും നൽകുന്നു. പ്രഭാത വിളക്ക് തെളിയിക്കലും മാസവ്രതങ്ങളും മനസ്സിന് തെളിച്ചം നൽകുന്നു.',
      'ഈ കേന്ദ്രം 2027-ലെ ഉത്സവങ്ങൾ, മാസവ്രതങ്ങൾ, ലളിതമായ വീട്ടുപ്രാർത്ഥനകൾ, പഞ്ചാംഗവും 2023–2027 ദിനസരി കലണ്ടറും ഒരുമിച്ച് നൽകുന്നു.',
    ],
    viradhamHeading: 'മാസത്തിലെ പ്രധാന വ്രത ദിനങ്ങൾ',
    viradhamLead: 'പ്രദോഷം, ഏകാദശി, പൗർണ്ണമി, അമാവാസി തീയതികൾ കലണ്ടറിൽ കാണാം.',
    festivalsHeading: '2027 പ്രധാന വ്രതങ്ങളും ഉത്സവങ്ങളും',
    festivalsLead: '2027-ലെ പ്രധാന ആധ്യാത്മിക ദിനങ്ങളും അവയുടെ പ്രാധാന്യവും.',
    calendarCta: '2027 കലണ്ടർ തുറക്കുക',
    panchangamCta: 'ഇന്നത്തെ പഞ്ചാംഗം',
    slokasHeading: 'നിത്യ ഭക്തി ശീലങ്ങളും സ്തോത്രങ്ങളും',
    slokasLead: 'വീട്ടിൽ ശാന്തമായി അനുഷ്ഠിക്കാവുന്ന പരമ്പരാഗത ഭക്തി രീതികൾ.',
    peyarchiHeading: '2026–2028 ഗ്രഹ മാറ്റ ഗൈഡുകൾ',
    peyarchiLead: 'വ്യാഴം, രാഹു-കേതു, ശനി മാറ്റ ഫലങ്ങളും പരിഹാരങ്ങളും.',
    astrologyHeading: 'ജ്യോതിഷ സേവനങ്ങൾ',
    astrologyLead: 'രാശിഫലം, ജാതക റിപ്പോർട്ട്, വിവാഹ പൊരുത്തം എന്നിവയ്ക്കായി ബന്ധപ്പെടുക.',
    links: {
      rasiPalan: 'ഇന്നത്തെ രാശിഫലം',
      rasi2027: '2027 വാർഷിക രാശിഫലം',
      jathagam: 'ഓൺലൈൻ ജാതകം (₹200)',
      porutham: 'വിവാഹ പൊരുത്തം',
      blog: 'ലേഖനങ്ങൾ',
      consultation: 'ജ്യോതിഷ കൺസൾട്ടേഷൻ',
    },
    faqs: [
      { q: '2027 പ്രദോഷം, ഏകാദശി തീയതികൾ എവിടെ കാണാം?', a: 'ഞങ്ങളുടെ കലണ്ടർ പേജിൽ (/ml/tamil-calendar) 2023–2027 വരെയുള്ള എല്ലാ വ്രതങ്ങളും മുഹൂർത്തങ്ങളും കാണാം.' },
    ],
  }),
  kn: makeLocalizedAanmeegam('kn', {
    seoTitle: 'ಆಧ್ಯಾತ್ಮ / Aanmeegam – 2027 ವ್ರತಗಳು, ಮಂತ್ರಗಳು & ದೇವಾಲಯ | Aanmeega Sudar',
    seoDescription: '2027 ಪ್ರಮುಖ ವ್ರತಗಳು, ಹಬ್ಬಗಳು (ಪ್ರದೋಷ, ಏಕಾದಶಿ, ಹುಣ್ಣಿಮೆ, ಶಿವರಾತ್ರಿ), ನಿತ್ಯ ಸ್ತೋತ್ರಗಳು ಮತ್ತು ಗ್ರಹ ಗೋಚಾರ ಪರಿಹಾರಗಳು.',
    h1: 'ಆಧ್ಯಾತ್ಮ: 2027 ವ್ರತಗಳು, ಸ್ತೋತ್ರಗಳು ಮತ್ತು ಭಕ್ತಿ ಮಾರ್ಗದರ್ಶಿ',
    kicker: 'ಆಧ್ಯಾತ್ಮಿಕ ಕೇಂದ್ರ · ಮೋಕ್ಷಿತಾ ಜ್ಯೋತಿಷ್ಯಂ',
    lead: '2027ರ ಪ್ರಮುಖ ವ್ರತಗಳು, ಹಬ್ಬಗಳು, ದೈನಂದಿನ ಸ್ತೋತ್ರ ಪಠಣ ಮತ್ತು ಗ್ರಹ ಗೋಚಾರ ಪರಿಹಾರಗಳ ಸಮಗ್ರ ಮಾರ್ಗದರ್ಶಿ.',
    intro: [
      'ಆಧ್ಯಾತ್ಮವು ದೈನಂದಿನ ಜೀವನದಲ್ಲಿ ಶಾಂತಿ, ಶಿಸ್ತು ಮತ್ತು ಭಕ್ತಿಯನ್ನು ಬೆಳೆಸುತ್ತದೆ. ಬೆಳಗಿನ ದೀಪಾರಾಧನೆ ಮತ್ತು ಮಾಸಿಕ ವ್ರತಗಳು ಮನಸ್ಸಿಗೆ ಸ್ಪಷ್ಟತೆ ನೀಡುತ್ತವೆ.',
      'ಈ ಕೇಂದ್ರವು 2027ರ ಹಬ್ಬಗಳು, ಮಾಸಿಕ ವ್ರತಗಳು, ಸರಳ ಮನೆ ಪ್ರಾರ್ಥನೆಗಳು ಮತ್ತು ನಮ್ಮ ಪಂಚಾಂಗ ಹಾಗೂ 2023–2027 ದೈನಂದಿನ ಕ್ಯಾಲೆಂಡರ್ ಲಿಂಕ್‌ಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ.',
    ],
    viradhamHeading: 'ಮಾಸಿಕ ಪ್ರಮುಖ ವ್ರತ ದಿನಗಳು',
    viradhamLead: 'ಪ್ರದೋಷ, ಏಕಾದಶಿ, ಹುಣ್ಣಿಮೆ ಮತ್ತು ಅಮಾವಾಸ್ಯೆ ದಿನಾಂಕಗಳನ್ನು ಕ್ಯಾಲೆಂಡರ್‌ನಲ್ಲಿ ನೋಡಿ.',
    festivalsHeading: '2027 ಪ್ರಮುಖ ವ್ರತ & ಹಬ್ಬಗಳ ಮಾರ್ಗದರ್ಶಿ',
    festivalsLead: '2027ರ ಪ್ರಮುಖ ಆಧ್ಯಾತ್ಮಿಕ ಹಬ್ಬಗಳು ಮತ್ತು ಅವುಗಳ ಮಹತ್ವ.',
    calendarCta: '2027 ಕ್ಯಾಲೆಂಡರ್ ನೋಡಿ',
    panchangamCta: 'ಇಂದಿನ ಪಂಚಾಂಗ',
    slokasHeading: 'ದೈನಂದಿನ ಭಕ್ತಿ ಆಚರಣೆ & ಪವಿತ್ರ ಸ್ತೋತ್ರಗಳು',
    slokasLead: 'ಮನೆಯಲ್ಲಿ ಪ್ರತಿದಿನ ಶಾಂತವಾಗಿ ಪಾಲಿಸಬಹುದಾದ ಸಾಂಪ್ರದಾಯಿಕ ಭಕ್ತಿ ಮಾರ್ಗಗಳು.',
    peyarchiHeading: '2026–2028 ಗ್ರಹ ಗೋಚಾರ ಮಾರ್ಗದರ್ಶಿಗಳು',
    peyarchiLead: 'ಗುರು, ರಾಹು-ಕೇತು ಮತ್ತು ಶನಿ ಗೋಚಾರ ಫಲಗಳು ಹಾಗೂ ಪರಿಹಾರಗಳು.',
    astrologyHeading: 'ಜ್ಯೋತಿಷ್ಯ & ಸಲಹಾ ಸೇವೆಗಳು',
    astrologyLead: 'ರಾಶಿ ಭವಿಷ್ಯ, ಜಾತಕ ವರದಿ ಮತ್ತು ವಿವಾಹ ಹೊಂದಾಣಿಕೆ ಸೇವೆಗಳು.',
    links: {
      rasiPalan: 'ಇಂದಿನ ರಾಶಿ ಭವಿಷ್ಯ',
      rasi2027: '2027 ವಾರ್ಷಿಕ ರಾಶಿ ಭವಿಷ್ಯ',
      jathagam: 'ಆನ್‌ಲೈನ್ ಜಾತಕ (₹200)',
      porutham: 'ವಿವಾಹ ಹೊಂದಾಣಿಕೆ',
      blog: 'ಆಧ್ಯಾತ್ಮಿಕ ಲೇಖನಗಳು',
      consultation: 'ಜ್ಯೋತಿಷ್ಯ ಸಲಹೆ',
    },
    faqs: [
      { q: '2027 ಪ್ರದೋಷ, ಏಕಾದಶಿ ದಿನಾಂಕಗಳನ್ನು ಎಲ್ಲಿ ನೋಡಬಹುದು?', a: 'ನಮ್ಮ ಕ್ಯಾಲೆಂಡರ್ ಪುಟದಲ್ಲಿ (/kn/tamil-calendar) 2023–2027ರ ಪ್ರತಿ ತಿಂಗಳ ವ್ರತ ಮತ್ತು ಮುಹೂರ್ತ ದಿನಾಂಕಗಳನ್ನು ನೋಡಬಹುದು.' },
    ],
  }),
  mr: makeLocalizedAanmeegam('mr', {
    seoTitle: 'आध्यात्म / Aanmeegam – 2027 व्रते, मंत्र आणि मंदिर माहिती | Aanmeega Sudar',
    seoDescription: '2027 मधील प्रमुख व्रतवैकल्ये, सण (प्रदोष, एकादशी, पौर्णिमा, महाशिवरात्री), दैनंदिन स्तोत्रे व ग्रह गोचर उपाय — आन्मीग सुडर.',
    h1: 'आध्यात्म: 2027 व्रतवैकल्ये, स्तोत्रे आणि भक्ती मार्गदर्शक',
    kicker: 'आध्यात्मिक केंद्र · मोक्षिता ज्योतिषम',
    lead: '2027 मधील प्रमुख व्रते, सण, दैनंदिन स्तोत्रपठण आणि ग्रह गोचर उपायांचे विश्वसनीय मार्गदर्शन.',
    intro: [
      'आध्यात्म म्हणजे दैनंदिन जीवनात शांतता, कृतज्ञता आणि भक्तीची साधना. सकाळचा दिवा, मासिक व्रते आणि स्तोत्रपठण मनाला स्थैर्य देते.',
      'हे केंद्र 2027 मधील सण, मासिक व्रते, सोप्या घरच्या प्रार्थना आणि आमचे पंचांग व 2023–2027 दैनिक कॅलेंडर दुवे एकत्र आणते.',
    ],
    viradhamHeading: 'मासिक प्रमुख व्रतदिवस',
    viradhamLead: 'प्रदोष, एकादशी, पौर्णिमा व अमावास्येच्या अचूक तारखा आमच्या कॅलेंडरमध्ये पहा.',
    festivalsHeading: '2027 प्रमुख व्रत आणि सण मार्गदर्शक',
    festivalsLead: '2027 मधील महत्त्वाचे आध्यात्मिक सण आणि त्यांचे महत्त्व.',
    calendarCta: '2027 कॅलेंडर पहा',
    panchangamCta: 'आजचे पंचांग',
    slokasHeading: 'दैनंदिन भक्ती साधना व पवित्र स्तोत्रे',
    slokasLead: 'घरी सहज करता येण्याजोग्या पारंपरिक आध्यात्मिक सवयी.',
    peyarchiHeading: '2026–2028 ग्रह गोचर मार्गदर्शक',
    peyarchiLead: 'गुरू, राहू-केतू आणि शनी गोचर फळ व पारंपरिक उपाय.',
    astrologyHeading: 'ज्योतिष व सल्लामसलत सेवा',
    astrologyLead: 'राशीभविष्य, जन्मकुंडली अहवाल आणि विवाह गुणमिलन सेवा.',
    links: {
      rasiPalan: 'आजचे राशीभविष्य',
      rasi2027: 'वार्षिक राशीभविष्य 2027',
      jathagam: 'ऑनलाइन जन्मकुंडली (₹200)',
      porutham: 'विवाह गुणमिलन',
      blog: 'आध्यात्मिक लेख',
      consultation: 'ज्योतिष सल्लामसलत',
    },
    faqs: [
      { q: '2027 मधील प्रदोष व एकादशी तारखा कोठे पहाव्यात?', a: 'आमच्या कॅलेंडर पृष्ठावर (/mr/tamil-calendar) 2023–2027 मधील सर्व व्रते आणि शुभ मुहूर्त पाहता येतात.' },
    ],
  }),
  bn: makeLocalizedAanmeegam('bn', {
    seoTitle: 'আধ্যাত্মিকতা / Aanmeegam – ২০২৭ ব্রত, মন্ত্র ও মন্দির | Aanmeega Sudar',
    seoDescription: '২০২৭ সালের প্রধান ব্রত ও উৎসব (প্রদোষ, একাদশী, পূর্ণিমা, মহাশিবরাত্রি), দৈনিক স্তোত্র ও গ্রহ গোচর প্রতিকার।',
    h1: 'আধ্যাত্মিকতা: ২০২৭ ব্রত, স্তোত্র ও ভক্তি নির্দেশিকা',
    kicker: 'আধ্যাত্মিক কেন্দ্র · মোক্ষিতা জ্যোতিষম',
    lead: '২০২৭ সালের প্রধান ব্রত, উৎসব, দৈনিক প্রার্থনা ও গ্রহ গোচর প্রতিকারের সম্পূর্ণ নির্দেশিকা।',
    intro: [
      'আধ্যাত্মিকতা দৈনন্দিন জীবনে শান্তি, শৃঙ্খলা ও ভক্তির পথ দেখায়। সকালের প্রদীপ, মাসিক ব্রত ও স্তোত্র পাঠ মনকে স্থির রাখে।',
      'এই কেন্দ্র ২০২৭ সালের উৎসব, মাসিক ব্রত, সহজ ঘরোয়া প্রার্থনা এবং আমাদের পঞ্জিকা ও ২০২৩–২০২৭ দৈনিক ক্যালেন্ডারের লিংক একত্র করে।',
    ],
    viradhamHeading: 'মাসিক প্রধান ব্রত দিনগুলি',
    viradhamLead: 'প্রদোষ, একাদশী, পূর্ণিমা ও অমাবস্যার তারিখ আমাদের ক্যালেন্ডারে দেখুন।',
    festivalsHeading: '২০২৭ প্রধান ব্রত ও উৎসব নির্দেশিকা',
    festivalsLead: '২০২৭ সালের গুরুত্বপূর্ণ আধ্যাত্মিক উৎসব ও তাদের তাৎপর্য।',
    calendarCta: '২০২৭ ক্যালেন্ডার দেখুন',
    panchangamCta: 'আজকের পঞ্জিকা',
    slokasHeading: 'দৈনিক ভক্তি অনুশীলন ও পবিত্র স্তোত্র',
    slokasLead: 'বাড়িতে শান্তভাবে অনুসরণযোগ্য ঐতিহ্যবাহী আধ্যাত্মিক অভ্যাস।',
    peyarchiHeading: '২০২৬–২০২৮ গ্রহ গোচর নির্দেশিকা',
    peyarchiLead: 'বৃহস্পতি, রাহু-কেতু ও শনি গোচরের ১২ রাশির ফল ও প্রতিকার।',
    astrologyHeading: 'জ্যোতিষ ও পরামর্শ পরিষেবা',
    astrologyLead: 'দৈনিক রাশিফল, জন্ম কুষ্ঠি রিপোর্ট ও বিবাহ যোটক বিচার।',
    links: {
      rasiPalan: 'আজকের রাশিফল',
      rasi2027: 'বার্ষিক রাশিফল ২০২৭',
      jathagam: 'অনলাইন জন্ম কুষ্ঠি (₹200)',
      porutham: 'বিবাহ যোটক বিচার',
      blog: 'আধ্যাত্মিক প্রবন্ধ',
      consultation: 'জ্যোতিষ পরামর্শ',
    },
    faqs: [
      { q: '২০২৭ সালের প্রদোষ ও একাদশী তারিখ কোথায় দেখব?', a: 'আমাদের ক্যালেন্ডার পৃষ্ঠায় (/bn/tamil-calendar) ২০২৩–২০২৭ সালের সমস্ত ব্রত ও শুভ মুহূর্ত দেখতে পারবেন।' },
    ],
  }),
  gu: makeLocalizedAanmeegam('gu', {
    seoTitle: 'આધ્યાત્મ / Aanmeegam – 2027 વ્રત, મંત્રો અને મંદિર માર્ગદર્શિકા | Aanmeega Sudar',
    seoDescription: '2027 ના મુખ્ય વ્રત અને તહેવારો (પ્રદોષ, એકાદશી, પૂનમ, મહાશિવરાત્રી), દૈનિક સ્તોત્રો અને ગ્રહ ગોચર ઉપાયો.',
    h1: 'આધ્યાત્મ: 2027 વ્રત-તહેવારો, સ્તોત્રો અને ભક્તિ માર્ગદર્શિકા',
    kicker: 'આધ્યાત્મિક કેન્દ્ર · મોક્ષિતા જ્યોતિષમ',
    lead: '2027 ના મુખ્ય વ્રતો, તહેવારો, દૈનિક પૂજા-પાઠ અને ગ્રહ ગોચર ઉપાયોની વિશ્વસનીય માર્ગદર્શિકા.',
    intro: [
      'આધ્યાત્મ રોજિંદા જીવનમાં શાંતિ, શિસ્ત અને ભક્તિની સાધના છે. સવારનો દીવો, માસિક વ્રત અને સ્તોત્ર પાઠ મનને સ્થિર રાખે છે.',
      'આ કેન્દ્ર 2027ના તહેવારો, માસિક વ્રતો, સરળ ઘરની પ્રાર્થનાઓ અને અમારા પંચાંગ તથા 2023–2027 દૈનિક કેલેન્ડરની લિંક્સ એકસાથે લાવે છે.',
    ],
    viradhamHeading: 'માસિક મુખ્ય વ્રત દિવસો',
    viradhamLead: 'પ્રદોષ, એકાદશી, પૂનમ અને અમાસની તારીખો અમારા કેલેન્ડરમાં જુઓ.',
    festivalsHeading: '2027 મુખ્ય વ્રત અને તહેવાર માર્ગદર્શિકા',
    festivalsLead: '2027 ના મહત્વપૂર્ણ આધ્યાત્મિક ઉત્સવો અને તેમનું મહત્વ.',
    calendarCta: '2027 કેલેન્ડર જુઓ',
    panchangamCta: 'આજનું પંચાંગ',
    slokasHeading: 'દૈનિક ભક્તિ સાધના અને પવિત્ર સ્તોત્રો',
    slokasLead: 'ઘરે શાંતિથી અપનાવી શકાય તેવી પરંપરાગત આધ્યાત્મિક રીતો.',
    peyarchiHeading: '2026–2028 ગ્રહ ગોચર માર્ગદર્શિકા',
    peyarchiLead: 'ગુરુ, રાહુ-કેતુ અને શનિ ગોચરના 12 રાશિના ફળ અને ઉપાયો.',
    astrologyHeading: 'જ્યોતિષ અને સલાહ સેવાઓ',
    astrologyLead: 'દૈનિક રાશિફળ, જન્મ કુંડળી રિપોર્ટ અને વિવાહ ગુણમિલન.',
    links: {
      rasiPalan: 'આજનું રાશિફળ',
      rasi2027: 'વાર્ષિક રાશિફળ 2027',
      jathagam: 'ઓનલાઇન જન્મ કુંડળી (₹200)',
      porutham: 'વિવાહ ગુણમિલન',
      blog: 'આધ્યાત્મિક લેખો',
      consultation: 'જ્યોતિષ સલાહ',
    },
    faqs: [
      { q: '2027 ના પ્રદોષ અને એકાદશીની તારીખો ક્યાં જોવી?', a: 'અમારા કેલેન્ડર પેજ (/gu/tamil-calendar) પર 2023–2027 ના તમામ વ્રત અને શુભ મુહૂર્ત જોઈ શકાય છે.' },
    ],
  }),
}

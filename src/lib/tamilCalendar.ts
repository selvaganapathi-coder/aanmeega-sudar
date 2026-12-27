import * as Astronomy from 'astronomy-engine'
import type { RasiSlug } from '../content/types.ts'
import type { Lang } from '../i18n/languages.ts'

/**
 * Astronomical Tamil Daily Calendar Engine (2023–2027)
 * Thirukanidham (Lahiri / Chitrapaksha Ayanamsa), Chennai IST (13.0827° N, 80.2707° E, UTC+5:30).
 */

export const MIN_YEAR = 2023
export const MAX_YEAR = 2027

const CHENNAI_LAT = 13.0827
const CHENNAI_LON = 80.2707
const CHENNAI_ELEV = 15
const CHENNAI_OBSERVER = new Astronomy.Observer(CHENNAI_LAT, CHENNAI_LON, CHENNAI_ELEV)
const IST_OFFSET_MS = 5.5 * 3600 * 1000
const DAY_MS = 24 * 3600 * 1000

export interface Bilingual {
  ta: string
  en: string
}

export const RASI_SLUGS: readonly RasiSlug[] = [
  'mesham', 'rishabam', 'mithunam', 'kadagam', 'simmam', 'kanni',
  'thulam', 'viruchigam', 'dhanusu', 'magaram', 'kumbam', 'meenam',
]

export const TAMIL_YEARS_60: readonly Bilingual[] = [
  { ta: 'பிரபவ', en: 'Prabhava' }, { ta: 'விபவ', en: 'Vibhava' }, { ta: 'சுக்கில', en: 'Sukla' },
  { ta: 'பிரமோதூத', en: 'Pramodhoota' }, { ta: 'பிரஜோற்பத்தி', en: 'Prajorpaththi' }, { ta: 'ஆங்கீரச', en: 'Aangirasa' },
  { ta: 'ஸ்ரீமுக', en: 'Srimukha' }, { ta: 'பவ', en: 'Bhava' }, { ta: 'யுவ', en: 'Yuva' },
  { ta: 'தாது', en: 'Dhaatu' }, { ta: 'ஈஸ்வர', en: 'Eeswara' }, { ta: 'வெகுதான்ய', en: 'Vehudhanya' },
  { ta: 'பிரமாதி', en: 'Pramathi' }, { ta: 'விக்கிரம', en: 'Vikrama' }, { ta: 'விஷு', en: 'Vishu' },
  { ta: 'சித்திரபானு', en: 'Chitrabhanu' }, { ta: 'சுபானு', en: 'Subhanu' }, { ta: 'தாரண', en: 'Dharana' },
  { ta: 'பார்த்திப', en: 'Parthiba' }, { ta: 'விய', en: 'Viya' }, { ta: 'சர்வஜித்', en: 'Sarvajit' },
  { ta: 'சர்வதாரி', en: 'Sarvadhari' }, { ta: 'விரோதி', en: 'Virodhi' }, { ta: 'விக்ருதி', en: 'Vikruthi' },
  { ta: 'கர', en: 'Kara' }, { ta: 'நந்தன', en: 'Nandana' }, { ta: 'விஜய', en: 'Vijaya' },
  { ta: 'ஜய', en: 'Jaya' }, { ta: 'மன்மத', en: 'Manmatha' }, { ta: 'துர்முகி', en: 'Durmukhi' },
  { ta: 'ஹேவிளம்பி', en: 'Hevilambi' }, { ta: 'விளம்பி', en: 'Vilambi' }, { ta: 'விகாரி', en: 'Vikari' },
  { ta: 'சார்வரி', en: 'Sarvari' }, { ta: 'பிலவ', en: 'Plava' }, { ta: 'சுபகிருது', en: 'Subhakruthu' },
  { ta: 'சோபகிருது', en: 'Sobhakruthu' }, { ta: 'குரோதி', en: 'Krodhi' }, { ta: 'விசுவாவசு', en: 'Visuvavasu' },
  { ta: 'பராபவ', en: 'Parabhava' }, { ta: 'பிலவங்க', en: 'Plavanga' }, { ta: 'கீலக', en: 'Keelaka' },
  { ta: 'சௌமிய', en: 'Saumya' }, { ta: 'சாதாரண', en: 'Sadharana' }, { ta: 'விரோதிகிருது', en: 'Virodhikruthu' },
  { ta: 'பரிதாபி', en: 'Paridhabi' }, { ta: 'பிரமாதீச', en: 'Pramadheesa' }, { ta: 'ஆனந்த', en: 'Ananda' },
  { ta: 'ராட்சச', en: 'Rakshasa' }, { ta: 'நள', en: 'Nala' }, { ta: 'பிங்கள', en: 'Pingala' },
  { ta: 'காளயுக்தி', en: 'Kalayukthi' }, { ta: 'சித்தார்த்தி', en: 'Siddharthi' }, { ta: 'ரௌத்திரி', en: 'Raudhri' },
  { ta: 'துர்மதி', en: 'Durmathi' }, { ta: 'துந்துபி', en: 'Dundhubhi' }, { ta: 'ருத்ரோத்காரி', en: 'Rudhrodhgari' },
  { ta: 'ரக்தாட்சி', en: 'Raktakshi' }, { ta: 'குரோதன', en: 'Krodhana' }, { ta: 'அட்சய', en: 'Akshaya' },
]

export const TAMIL_MONTHS: readonly (Bilingual & { shortTa: string; season: Bilingual; gregorianSpan: string })[] = [
  { ta: 'சித்திரை', en: 'Chithirai', shortTa: 'சித்', season: { ta: 'இளவேனில்', en: 'Early Summer' }, gregorianSpan: 'Apr 14 – May 14' },
  { ta: 'வைகாசி', en: 'Vaikasi', shortTa: 'வைகா', season: { ta: 'இளவேனில்', en: 'Late Spring' }, gregorianSpan: 'May 15 – Jun 14' },
  { ta: 'ஆனி', en: 'Aani', shortTa: 'ஆனி', season: { ta: 'முதுவேனில்', en: 'Peak Summer' }, gregorianSpan: 'Jun 15 – Jul 16' },
  { ta: 'ஆடி', en: 'Aadi', shortTa: 'ஆடி', season: { ta: 'முதுவேனில்', en: 'Monsoon Onset' }, gregorianSpan: 'Jul 17 – Aug 16' },
  { ta: 'ஆவணி', en: 'Aavani', shortTa: 'ஆவ', season: { ta: 'கார்காலம்', en: 'Early Monsoon' }, gregorianSpan: 'Aug 17 – Sep 16' },
  { ta: 'புரட்டாசி', en: 'Purattasi', shortTa: 'புர', season: { ta: 'கார்காலம்', en: 'Monsoon' }, gregorianSpan: 'Sep 17 – Oct 17' },
  { ta: 'ஐப்பசி', en: 'Aippasi', shortTa: 'ஐப்', season: { ta: 'கூதிர்காலம்', en: 'NE Monsoon' }, gregorianSpan: 'Oct 18 – Nov 16' },
  { ta: 'கார்த்திகை', en: 'Karthigai', shortTa: 'கார்', season: { ta: 'கூதிர்காலம்', en: 'Late Autumn' }, gregorianSpan: 'Nov 17 – Dec 15' },
  { ta: 'மார்கழி', en: 'Margazhi', shortTa: 'மார்', season: { ta: 'முன்பனி', en: 'Early Winter' }, gregorianSpan: 'Dec 16 – Jan 13' },
  { ta: 'தை', en: 'Thai', shortTa: 'தை', season: { ta: 'முன்பனி', en: 'Harvest' }, gregorianSpan: 'Jan 14 – Feb 12' },
  { ta: 'மாசி', en: 'Maasi', shortTa: 'மாசி', season: { ta: 'பின்பனி', en: 'Late Winter' }, gregorianSpan: 'Feb 13 – Mar 14' },
  { ta: 'பங்குனி', en: 'Panguni', shortTa: 'பங்', season: { ta: 'பின்பனி', en: 'Spring' }, gregorianSpan: 'Mar 15 – Apr 13' },
]

export const WEEKDAYS: readonly (Bilingual & { shortTa: string; shortEn: string })[] = [
  { ta: 'ஞாயிற்றுக்கிழமை', en: 'Sunday', shortTa: 'ஞா', shortEn: 'Sun' },
  { ta: 'திங்கட்கிழமை', en: 'Monday', shortTa: 'தி', shortEn: 'Mon' },
  { ta: 'செவ்வாய்க்கிழமை', en: 'Tuesday', shortTa: 'செ', shortEn: 'Tue' },
  { ta: 'புதன்கிழமை', en: 'Wednesday', shortTa: 'பு', shortEn: 'Wed' },
  { ta: 'வியாழக்கிழமை', en: 'Thursday', shortTa: 'வி', shortEn: 'Thu' },
  { ta: 'வெள்ளிக்கிழமை', en: 'Friday', shortTa: 'வெ', shortEn: 'Fri' },
  { ta: 'சனிக்கிழமை', en: 'Saturday', shortTa: 'ச', shortEn: 'Sat' },
]

export const TITHI_NAMES: readonly Bilingual[] = [
  { ta: 'பிரதமை', en: 'Prathamai' }, { ta: 'துவிதியை', en: 'Dwithiyai' }, { ta: 'திருதியை', en: 'Thrithiyai' },
  { ta: 'சதுர்த்தி', en: 'Chathurthi' }, { ta: 'பஞ்சமி', en: 'Panchami' }, { ta: 'சஷ்டி', en: 'Sashti' },
  { ta: 'சப்தமி', en: 'Sapthami' }, { ta: 'அஷ்டமி', en: 'Ashtami' }, { ta: 'நவமி', en: 'Navami' },
  { ta: 'தசமி', en: 'Dasami' }, { ta: 'ஏகாதசி', en: 'Ekadasi' }, { ta: 'துவாதசி', en: 'Dwadasi' },
  { ta: 'திரயோதசி', en: 'Thrayodasi' }, { ta: 'சதுர்தசி', en: 'Chathurdasi' }, { ta: 'பௌர்ணமி', en: 'Pournami' },
  { ta: 'அமாவாசை', en: 'Amavasai' },
]

export const NAKSHATRA_NAMES: readonly Bilingual[] = [
  { ta: 'அசுவினி', en: 'Aswini' }, { ta: 'பரணி', en: 'Bharani' }, { ta: 'கார்த்திகை', en: 'Karthigai' },
  { ta: 'ரோகிணி', en: 'Rohini' }, { ta: 'மிருகசீரிடம்', en: 'Mirugasheeridam' }, { ta: 'திருவாதிரை', en: 'Thiruvathirai' },
  { ta: 'புனர்பூசம்', en: 'Punarpoosam' }, { ta: 'பூசம்', en: 'Poosam' }, { ta: 'ஆயில்யம்', en: 'Aayilyam' },
  { ta: 'மகம்', en: 'Magam' }, { ta: 'பூரம்', en: 'Pooram' }, { ta: 'உத்திரம்', en: 'Uthiram' },
  { ta: 'அஸ்தம்', en: 'Astham' }, { ta: 'சித்திரை', en: 'Chithirai' }, { ta: 'சுவாதி', en: 'Swathi' },
  { ta: 'விசாகம்', en: 'Visagam' }, { ta: 'அனுஷம்', en: 'Anusham' }, { ta: 'கேட்டை', en: 'Kettai' },
  { ta: 'மூலம்', en: 'Moolam' }, { ta: 'பூராடம்', en: 'Pooradam' }, { ta: 'உத்திராடம்', en: 'Uthiradam' },
  { ta: 'திருவோணம்', en: 'Thiruvonam' }, { ta: 'அவிட்டம்', en: 'Avittam' }, { ta: 'சதயம்', en: 'Sathayam' },
  { ta: 'பூரட்டாதி', en: 'Poorattadhi' }, { ta: 'உத்திரட்டாதி', en: 'Uthirattadhi' }, { ta: 'ரேவதி', en: 'Revathi' },
]

export const RASI_NAMES_BI: readonly Bilingual[] = [
  { ta: 'மேஷம்', en: 'Mesham' }, { ta: 'ரிஷபம்', en: 'Rishabam' }, { ta: 'மிதுனம்', en: 'Mithunam' },
  { ta: 'கடகம்', en: 'Kadagam' }, { ta: 'சிம்மம்', en: 'Simmam' }, { ta: 'கன்னி', en: 'Kanni' },
  { ta: 'துலாம்', en: 'Thulam' }, { ta: 'விருச்சிகம்', en: 'Viruchigam' }, { ta: 'தனுசு', en: 'Dhanusu' },
  { ta: 'மகரம்', en: 'Magaram' }, { ta: 'கும்பம்', en: 'Kumbam' }, { ta: 'மீனம்', en: 'Meenam' },
]

const RASI_STARS: readonly Bilingual[] = [
  { ta: 'அசுவினி, பரணி, கார்த்திகை 1', en: 'Aswini, Bharani, Karthigai 1' },
  { ta: 'கார்த்திகை 2-4, ரோகிணி, மிருகசீரிடம் 1-2', en: 'Karthigai 2-4, Rohini, Mirugasheeridam 1-2' },
  { ta: 'மிருகசீரிடம் 3-4, திருவாதிரை, புனர்பூசம் 1-3', en: 'Mirugasheeridam 3-4, Thiruvathirai, Punarpoosam 1-3' },
  { ta: 'புனர்பூசம் 4, பூசம், ஆயில்யம்', en: 'Punarpoosam 4, Poosam, Aayilyam' },
  { ta: 'மகம், பூரம், உத்திரம் 1', en: 'Magam, Pooram, Uthiram 1' },
  { ta: 'உத்திரம் 2-4, அஸ்தம், சித்திரை 1-2', en: 'Uthiram 2-4, Astham, Chithirai 1-2' },
  { ta: 'சித்திரை 3-4, சுவாதி, விசாகம் 1-3', en: 'Chithirai 3-4, Swathi, Visagam 1-3' },
  { ta: 'விசாகம் 4, அனுஷம், கேட்டை', en: 'Visagam 4, Anusham, Kettai' },
  { ta: 'மூலம், பூராடம், உத்திராடம் 1', en: 'Moolam, Pooradam, Uthiradam 1' },
  { ta: 'உத்திராடம் 2-4, திருவோணம், அவிட்டம் 1-2', en: 'Uthiradam 2-4, Thiruvonam, Avittam 1-2' },
  { ta: 'அவிட்டம் 3-4, சதயம், பூரட்டாதி 1-3', en: 'Avittam 3-4, Sathayam, Poorattadhi 1-3' },
  { ta: 'பூரட்டாதி 4, உத்திரட்டாதி, ரேவதி', en: 'Poorattadhi 4, Uthirattadhi, Revathi' },
]

// Traditional 1-word Rasi keywords in all 9 languages
export type RasiWordKey =
  | 'effort' | 'income' | 'victory' | 'calm' | 'joy' | 'support'
  | 'merit' | 'caution' | 'growth' | 'progress' | 'gain' | 'expense'
  | 'wellness' | 'patience'

export const RASI_WORD_I18N: Record<RasiWordKey, Record<Lang, string>> = {
  effort:   { ta: 'முயற்சி', en: 'Effort',   hi: 'प्रयास',  te: 'ప్రయత్నం', ml: 'ശ്രമം',    kn: 'ಪ್ರಯತ್ನ', mr: 'प्रयत्न', bn: 'চেষ্টা',  gu: 'પ્રયાસ' },
  income:   { ta: 'வரவு',    en: 'Income',   hi: 'आय',     te: 'ఆదాయం',   ml: 'വരവ്',    kn: 'ಆದಾಯ',   mr: 'उत्पन्न', bn: 'আয়',     gu: 'આવક' },
  victory:  { ta: 'வெற்றி',  en: 'Victory',  hi: 'विजय',   te: 'విజయం',   ml: 'വിജയം',   kn: 'ವಿಜಯ',   mr: 'विजय',   bn: 'বিজয়',   gu: 'વિજય' },
  calm:     { ta: 'அமைதி',   en: 'Calm',     hi: 'शांति',  te: 'శాంతి',   ml: 'ശാന്തി',  kn: 'ಶಾಂತಿ',  mr: 'शांतता', bn: 'শান্তি',  gu: 'શાંતિ' },
  joy:      { ta: 'மகிழ்ச்சி', en: 'Joy',     hi: 'आनंद',   te: 'ఆనందం',   ml: 'സന്തോഷം', kn: 'ಆನಂದ',   mr: 'आनंद',   bn: 'আনন্দ',   gu: 'આનંદ' },
  support:  { ta: 'ஆதரவு',   en: 'Support',  hi: 'सहयोग',  te: 'మద్దతు',  ml: 'പിന്തുണ', kn: 'ಬೆಂಬಲ',  mr: 'पाठिंबा', bn: 'সমর্থন', gu: 'સહકાર' },
  merit:    { ta: 'சிறப்பு', en: 'Favorable', hi: 'शुभ',   te: 'శుభం',    ml: 'ശുഭം',    kn: 'ಶುಭ',    mr: 'शुभ',    bn: 'শুভ',     gu: 'શુભ' },
  caution:  { ta: 'கவனம்',   en: 'Caution',  hi: 'सावधान', te: 'జాగ్రత్త', ml: 'ശ്രദ്ധ', kn: 'ಎಚ್ಚರ',  mr: 'सावधान', bn: 'সতর্কতা', gu: 'સાવચેતી' },
  growth:   { ta: 'உயர்வு',  en: 'Growth',   hi: 'उन्नति', te: 'అభివృద్ధి', ml: 'ഉയർച്ച', kn: 'ಉನ್ನತಿ', mr: 'प्रगती', bn: 'উন্নতি', gu: 'પ્રગતિ' },
  progress: { ta: 'நன்மை',   en: 'Good',     hi: 'लाभप्रद', te: 'మంచిది',  ml: 'നന്മ',    kn: 'ಒಳಿತು',  mr: 'चांगले', bn: 'শুভফল',  gu: 'શુભફળ' },
  gain:     { ta: 'லாபம்',   en: 'Gain',     hi: 'लाभ',    te: 'లాభం',    ml: 'ലാഭം',    kn: 'ಲಾಭ',    mr: 'लाभ',    bn: 'লাভ',     gu: 'લાભ' },
  expense:  { ta: 'செலவு',   en: 'Expense',  hi: 'खर्च',   te: 'ఖర్చు',   ml: 'ചെലവ്',   kn: 'ವೆಚ್ಚ',  mr: 'खर्च',   bn: 'ব্যয়',   gu: 'ખર્ચ' },
  wellness: { ta: 'நலம்',    en: 'Wellness', hi: 'स्वास्थ्य', te: 'ఆరోగ్యం', ml: 'സുഖം',  kn: 'ಕ್ಷೇಮ',  mr: 'आरोग्य', bn: 'মঙ্গল',   gu: 'સુખ' },
  patience: { ta: 'பொறுமை',  en: 'Patience', hi: 'धैर्य',  te: 'ఓర్పు',   ml: 'ക്ഷമ',    kn: 'ತಾಳ್ಮೆ', mr: 'संयम',   bn: 'ধৈর্য',   gu: 'ધીરજ' },
}

// Chandra Gochara (Moon house 1..12 from Janma Rasi) -> traditional daily short word
const GOCHARA_WORDS: Record<number, { primary: RasiWordKey; alt: RasiWordKey; tone: 'good' | 'neutral' | 'caution' }> = {
  1:  { primary: 'effort',   alt: 'wellness', tone: 'neutral' },
  2:  { primary: 'income',   alt: 'progress', tone: 'neutral' },
  3:  { primary: 'victory',  alt: 'growth',   tone: 'good' },
  4:  { primary: 'calm',     alt: 'wellness', tone: 'neutral' },
  5:  { primary: 'joy',      alt: 'progress', tone: 'neutral' },
  6:  { primary: 'support',  alt: 'victory',  tone: 'good' },
  7:  { primary: 'merit',    alt: 'joy',      tone: 'good' },
  8:  { primary: 'caution',  alt: 'caution',  tone: 'caution' },
  9:  { primary: 'growth',   alt: 'merit',    tone: 'neutral' },
  10: { primary: 'progress', alt: 'growth',   tone: 'good' },
  11: { primary: 'gain',     alt: 'income',   tone: 'good' },
  12: { primary: 'expense',  alt: 'patience', tone: 'neutral' },
}

export interface DailyRasiShort {
  slug: RasiSlug
  rasiIndex: number
  house: number
  wordKey: RasiWordKey
  tone: 'good' | 'neutral' | 'caution'
  isChandirashtamam: boolean
}

const NALLA_NERAM: readonly { morning: string; evening: string }[] = [
  { morning: '07:30 - 08:30 AM', evening: '03:30 - 04:30 PM' },
  { morning: '06:30 - 07:30 AM', evening: '04:30 - 05:30 PM' },
  { morning: '07:30 - 08:30 AM', evening: '04:30 - 05:30 PM' },
  { morning: '09:30 - 10:30 AM', evening: '04:30 - 05:30 PM' },
  { morning: '10:30 - 11:30 AM', evening: '12:30 - 01:30 PM' },
  { morning: '09:30 - 10:30 AM', evening: '04:30 - 05:30 PM' },
  { morning: '07:30 - 08:30 AM', evening: '04:30 - 05:30 PM' },
]

const GOWRI_NALLA_NERAM: readonly { morning: string; evening: string }[] = [
  { morning: '10:30 - 11:30 AM', evening: '01:30 - 02:30 PM' },
  { morning: '09:30 - 10:30 AM', evening: '07:30 - 08:30 PM' },
  { morning: '11:30 - 12:30 PM', evening: '07:30 - 08:30 PM' },
  { morning: '10:30 - 11:30 AM', evening: '06:30 - 07:30 PM' },
  { morning: '12:30 - 01:30 PM', evening: '06:30 - 07:30 PM' },
  { morning: '12:30 - 01:30 PM', evening: '06:30 - 07:30 PM' },
  { morning: '10:30 - 11:30 AM', evening: '09:30 - 10:30 PM' },
]

const RAHU_KALAM: readonly string[] = [
  '04:30 - 06:00 PM', '07:30 - 09:00 AM', '03:00 - 04:30 PM',
  '12:00 - 01:30 PM', '01:30 - 03:00 PM', '10:30 - 12:00 PM', '09:00 - 10:30 AM',
]

const YAMAGANDAM: readonly string[] = [
  '12:00 - 01:30 PM', '10:30 - 12:00 PM', '09:00 - 10:30 AM',
  '07:30 - 09:00 AM', '06:00 - 07:30 AM', '03:00 - 04:30 PM', '01:30 - 03:00 PM',
]

const KULIGAI: readonly string[] = [
  '03:00 - 04:30 PM', '01:30 - 03:00 PM', '12:00 - 01:30 PM',
  '10:30 - 12:00 PM', '09:00 - 10:30 AM', '07:30 - 09:00 AM', '06:00 - 07:30 AM',
]

const SOOLAM: readonly { dir: Bilingual; parigaram: Bilingual }[] = [
  { dir: { ta: 'மேற்கு', en: 'West' },  parigaram: { ta: 'வெல்லம்', en: 'Jaggery' } },
  { dir: { ta: 'கிழக்கு', en: 'East' }, parigaram: { ta: 'தயிர்', en: 'Curd' } },
  { dir: { ta: 'வடக்கு', en: 'North' }, parigaram: { ta: 'பால்', en: 'Milk' } },
  { dir: { ta: 'வடக்கு', en: 'North' }, parigaram: { ta: 'பால்', en: 'Milk' } },
  { dir: { ta: 'தெற்கு', en: 'South' }, parigaram: { ta: 'தைலம்', en: 'Oil' } },
  { dir: { ta: 'மேற்கு', en: 'West' },  parigaram: { ta: 'வெல்லம்', en: 'Jaggery' } },
  { dir: { ta: 'கிழக்கு', en: 'East' }, parigaram: { ta: 'தயிர்', en: 'Curd' } },
]

const KARI_NAAL_DAYS: readonly (readonly number[])[] = [
  [6, 15], [7, 16, 17], [1, 6], [2, 10, 20], [2, 9, 28], [16, 29],
  [6, 20], [1, 10, 17], [6, 9, 11], [1, 2, 3, 11, 17], [15, 16, 17], [6, 15, 19],
]

const MEL_NOKKU = new Set([3, 5, 7, 11, 20, 21, 22, 23, 25])
const KEEZH_NOKKU = new Set([1, 2, 8, 9, 10, 15, 18, 19, 24])
const MUHURTHAM_STARS = new Set([3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26])
const MUHURTHAM_AVOID_TITHI = new Set([0, 3, 7, 8, 13, 14, 15, 18, 22, 23, 28, 29])
const MUHURTHAM_AVOID_MONTHS = new Set([3, 5, 8])

function norm360(deg: number): number {
  const r = deg % 360
  return r < 0 ? r + 360 : r
}

function angleDiff(a: number, b: number): number {
  let d = (a - b) % 360
  if (d > 180) d -= 360
  if (d < -180) d += 360
  return d
}

export function lahiriAyanamsa(time: Astronomy.AstroTime): number {
  const T = time.tt / 36525.0
  return 23.85709233 + 1.396971278 * T + 0.0003086 * T * T
}

function siderealSunLon(date: Date): number {
  const t = Astronomy.MakeTime(date)
  return norm360(Astronomy.SunPosition(t).elon - lahiriAyanamsa(t))
}

function siderealMoonLon(date: Date): number {
  const t = Astronomy.MakeTime(date)
  return norm360(Astronomy.EclipticGeoMoon(t).lon - lahiriAyanamsa(t))
}

function lunarSolarElongation(date: Date): number {
  const t = Astronomy.MakeTime(date)
  return norm360(Astronomy.EclipticGeoMoon(t).lon - Astronomy.SunPosition(t).elon)
}

function istMidnightMs(year: number, month: number, day: number): number {
  return Date.UTC(year, month - 1, day, 0, 0, 0) - IST_OFFSET_MS
}

function toISTParts(date: Date): { year: number; month: number; day: number; hour: number; minute: number } {
  const ist = new Date(date.getTime() + IST_OFFSET_MS)
  return {
    year: ist.getUTCFullYear(),
    month: ist.getUTCMonth() + 1,
    day: ist.getUTCDate(),
    hour: ist.getUTCHours(),
    minute: ist.getUTCMinutes(),
  }
}

export function formatIsoDate(year: number, month: number, day: number): string {
  return String(year) + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0')
}

export function parseIsoDate(iso: string): { year: number; month: number; day: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim())
  if (!m) return null
  const year = Number(m[1])
  const month = Number(m[2])
  const day = Number(m[3])
  if (year < MIN_YEAR || year > MAX_YEAR || month < 1 || month > 12) return null
  const maxDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
  if (day < 1 || day > maxDay) return null
  return { year, month, day }
}

function formatISTTime(date: Date): { time12: string; taLabel: string; enLabel: string; hour: number; minute: number } {
  const { hour, minute } = toISTParts(date)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const h12 = hour % 12 === 0 ? 12 : hour % 12
  const hh = String(h12).padStart(2, '0')
  const mm = String(minute).padStart(2, '0')
  let taPeriod = 'இரவு'
  if (hour >= 4 && hour < 12) taPeriod = 'காலை'
  else if (hour >= 12 && hour < 16) taPeriod = 'மதியம்'
  else if (hour >= 16 && hour < 19) taPeriod = 'மாலை'
  const time12 = hh + ':' + mm + ' ' + ampm
  return {
    time12,
    taLabel: taPeriod + ' ' + hh + ':' + mm + ' (' + ampm + ')',
    enLabel: time12,
    hour,
    minute,
  }
}

const TIME_PERIOD: Record<Lang, { morning: string; afternoon: string; evening: string; night: string }> = {
  ta: { morning: 'காலை', afternoon: 'மதியம்', evening: 'மாலை', night: 'இரவு' },
  en: { morning: 'AM', afternoon: 'PM', evening: 'PM', night: 'AM' },
  hi: { morning: 'सुबह', afternoon: 'दोपहर', evening: 'शाम', night: 'रात' },
  te: { morning: 'ఉదయం', afternoon: 'మధ్యాహ్నం', evening: 'సాయంత్రం', night: 'రాత్రి' },
  ml: { morning: 'രാവിലെ', afternoon: 'ഉച്ചയ്ക്ക്', evening: 'വൈകുന്നേരം', night: 'രാത്രി' },
  kn: { morning: 'ಬೆಳಿಗ್ಗೆ', afternoon: 'ಮಧ್ಯಾಹ್ನ', evening: 'ಸಂಜೆ', night: 'ರಾತ್ರಿ' },
  mr: { morning: 'सकाळी', afternoon: 'दुपारी', evening: 'संध्याकाळी', night: 'रात्री' },
  bn: { morning: 'সকাল', afternoon: 'দুপুর', evening: 'সন্ধ্যা', night: 'রাত' },
  gu: { morning: 'સવારે', afternoon: 'બપોરે', evening: 'સાંજે', night: 'રાત્રે' },
}

/** Local clock label for tithi / nakshatra end times. */
export function formatCalendarEndTime(endTa: string, endEn: string, lang: Lang): string {
  if (lang === 'ta') return endTa
  if (lang === 'en') return endEn
  const m = endEn.match(/^(\d{2}):(\d{2})\s*(AM|PM)$/)
  if (!m) return endEn
  let hour = Number(m[1]) % 12
  if (m[3] === 'PM') hour += 12
  const minute = m[2]
  const hh = m[1]
  const period = TIME_PERIOD[lang]
  let word = period.night
  if (hour >= 4 && hour < 12) word = period.morning
  else if (hour >= 12 && hour < 16) word = period.afternoon
  else if (hour >= 16 && hour < 19) word = period.evening
  return `${word} ${hh}:${minute}`
}

/** Replace English AM/PM markers in calendar clock ranges with the page language. */
export function localizeClockText(text: string, lang: Lang): string {
  if (lang === 'en') return text
  const period = TIME_PERIOD[lang]
  return text.replace(/\bAM\b/g, period.morning).replace(/\bPM\b/g, period.evening)
}

function findCrossingTime(
  fn: (d: Date) => number,
  targetDeg: number,
  tStartMs: number,
  tEndMs: number,
  iterations = 18,
): Date {
  let lo = tStartMs
  let hi = tEndMs
  for (let i = 0; i < iterations; i++) {
    const mid = (lo + hi) / 2
    const diff = angleDiff(fn(new Date(mid)), targetDeg)
    if (diff < 0) lo = mid
    else hi = mid
  }
  return new Date((lo + hi) / 2)
}

function getSunTimes(year: number, month: number, day: number): { sunrise: Date; sunset: Date } {
  const startMs = istMidnightMs(year, month, day)
  const rise = Astronomy.SearchRiseSet(Astronomy.Body.Sun, CHENNAI_OBSERVER, +1, new Date(startMs), 1)
  const sunrise = rise ? rise.date : new Date(startMs + 6 * 3600 * 1000)
  const set = Astronomy.SearchRiseSet(Astronomy.Body.Sun, CHENNAI_OBSERVER, -1, sunrise, 1)
  const sunset = set ? set.date : new Date(startMs + 18 * 3600 * 1000)
  return { sunrise, sunset }
}

function siderealAscendant(date: Date): number {
  const t = Astronomy.MakeTime(date)
  const gast = Astronomy.SiderealTime(t)
  const ramcDeg = norm360(gast * 15 + CHENNAI_LON)
  const ramc = (ramcDeg * Math.PI) / 180
  const eps = (Astronomy.e_tilt(t).tobl * Math.PI) / 180
  const lat = (CHENNAI_LAT * Math.PI) / 180
  const y = Math.cos(ramc)
  const x = -(Math.sin(eps) * Math.tan(lat) + Math.cos(eps) * Math.sin(ramc))
  const tropicalAsc = norm360((Math.atan2(y, x) * 180) / Math.PI)
  return norm360(tropicalAsc - lahiriAyanamsa(t))
}

interface SankrantiEntry {
  tamilMonthIndex: number
  tamilYearStartGregorian: number
  startUtcDayNum: number
}

const sankrantiCache = new Map<number, SankrantiEntry[]>()

function civilDayNumber(year: number, month: number, day: number): number {
  return Math.floor(Date.UTC(year, month - 1, day) / DAY_MS)
}

function getYearSankrantis(gYear: number): SankrantiEntry[] {
  const cached = sankrantiCache.get(gYear)
  if (cached) return cached

  const approx: [number, number][] = [
    [9, 1], [10, 2], [11, 3], [0, 4], [1, 5], [2, 6],
    [3, 7], [4, 8], [5, 9], [6, 10], [7, 11], [8, 12],
  ]
  const entries: SankrantiEntry[] = []
  for (const [tMonth, gMonth] of approx) {
    const targetLon = tMonth * 30
    const t0 = istMidnightMs(gYear, gMonth, 10)
    const t1 = istMidnightMs(gYear, gMonth, 20)
    const cross = findCrossingTime(siderealSunLon, targetLon, t0, t1, 20)
    const p = toISTParts(cross)
    const { sunset } = getSunTimes(p.year, p.month, p.day)
    let startDayNum = civilDayNumber(p.year, p.month, p.day)
    const cutoffMs = tMonth === 9 ? sunset.getTime() - 3 * 3600 * 1000 : sunset.getTime()
    if (cross.getTime() >= cutoffMs) startDayNum += 1
    const tamilYearStartGregorian = tMonth >= 9 ? gYear - 1 : gYear
    entries.push({ tamilMonthIndex: tMonth, tamilYearStartGregorian, startUtcDayNum: startDayNum })
  }
  entries.sort((a, b) => a.startUtcDayNum - b.startUtcDayNum)
  sankrantiCache.set(gYear, entries)
  return entries
}

function getTamilSolarDate(year: number, month: number, day: number) {
  const dayNum = civilDayNumber(year, month, day)
  const candidates = [
    ...getYearSankrantis(year - 1),
    ...getYearSankrantis(year),
    ...getYearSankrantis(year + 1),
  ]
  let current = candidates[0]
  for (const c of candidates) {
    if (c.startUtcDayNum <= dayNum) current = c
    else break
  }
  const tamilDay = dayNum - current.startUtcDayNum + 1
  const tamilYearIndex = ((current.tamilYearStartGregorian - 1987) % 60 + 60) % 60
  const tm = TAMIL_MONTHS[current.tamilMonthIndex]
  return {
    tamilYearIndex,
    tamilYear: TAMIL_YEARS_60[tamilYearIndex],
    tamilMonthIndex: current.tamilMonthIndex,
    tamilMonth: { ta: tm.ta, en: tm.en, shortTa: tm.shortTa },
    tamilDay,
  }
}

export interface TransitionInfo {
  current: Bilingual
  next: Bilingual
  endTime12: string
  endTa: string
  endEn: string
  isNextDay: boolean
  paksham?: Bilingual
  nextPaksham?: Bilingual
}

export interface SpecialEvent {
  type: 'festival' | 'holiday' | 'viradham' | 'karinaal' | 'muhurtham'
  ta: string
  en: string
}

export type ViradhamKey =
  | 'amavasai' | 'pournami' | 'karthigai' | 'sashti'
  | 'sankataharaChathurthi' | 'chathurthi' | 'pradosham'
  | 'thiruvonam' | 'maadhaSivarathiri' | 'ekadasi' | 'ashtami' | 'navami'

export interface TamilCalendarDay {
  iso: string
  year: number
  month: number
  day: number
  weekdayIndex: number
  weekday: Bilingual & { shortTa: string; shortEn: string }
  tamilYear: Bilingual
  tamilMonthIndex: number
  tamilMonth: Bilingual & { shortTa: string }
  tamilDay: number
  sunrise: string
  sunset: string
  tithiIndex: number
  tithi: TransitionInfo
  sraardhaTithi: Bilingual & { paksham: Bilingual }
  nakshatraIndex: number
  nakshatra: TransitionInfo
  moonRasiIndex: number
  moonRasi: Bilingual
  chandirashtamam: {
    rasiIndex: number
    rasi: Bilingual
    stars: Bilingual
    secondary?: { rasi: Bilingual; stars: Bilingual; fromTime12: string }
  }
  lagnam: { rasi: Bilingual; nazhigai: number; vinadi: number }
  nallaNeram: { morning: string; evening: string }
  gowriNallaNeram: { morning: string; evening: string }
  rahuKalam: string
  yamagandam: string
  kuligai: string
  soolam: Bilingual
  parigaram: Bilingual
  naal: Bilingual & { kind: 'mel' | 'keezh' | 'sama' }
  isKariNaal: boolean
  isMuhurtham: boolean
  muhurthamPaksham: Bilingual | null
  subakariyam: Bilingual
  viradhams: { key: ViradhamKey; ta: string; en: string }[]
  festivals: SpecialEvent[]
  govtHolidays: SpecialEvent[]
  specialBadges: SpecialEvent[]
  dailyRasiWords: DailyRasiShort[]
}

function tithiNameFromIndex(idx30: number): { name: Bilingual; paksham: Bilingual } {
  const norm = ((idx30 % 30) + 30) % 30
  if (norm === 14) return { name: TITHI_NAMES[14], paksham: { ta: 'வளர்பிறை', en: 'Valarpirai' } }
  if (norm === 29) return { name: TITHI_NAMES[15], paksham: { ta: 'தேய்பிறை', en: 'Theipirai' } }
  if (norm < 14) return { name: TITHI_NAMES[norm], paksham: { ta: 'வளர்பிறை', en: 'Valarpirai' } }
  return { name: TITHI_NAMES[norm - 15], paksham: { ta: 'தேய்பிறை', en: 'Theipirai' } }
}

function getTithiAt(date: Date): number {
  return Math.floor(lunarSolarElongation(date) / 12) % 30
}

const dayCache = new Map<string, TamilCalendarDay>()

export function getTamilCalendarDay(year: number, month: number, day: number): TamilCalendarDay {
  const iso = formatIsoDate(year, month, day)
  const cached = dayCache.get(iso)
  if (cached) return cached

  const weekdayIndex = new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  const weekday = WEEKDAYS[weekdayIndex]
  const solar = getTamilSolarDate(year, month, day)
  const { sunrise, sunset } = getSunTimes(year, month, day)
  const sunriseMs = sunrise.getTime()
  const sunsetMs = sunset.getTime()
  const nextMidnightMs = istMidnightMs(year, month, day) + DAY_MS

  // Tithi
  const elongSunrise = lunarSolarElongation(sunrise)
  const tithiIndex = Math.floor(elongSunrise / 12) % 30
  const nextTithiIndex = (tithiIndex + 1) % 30
  const tithiTargetDeg = (nextTithiIndex * 12) % 360
  const degToNextTithi = norm360(tithiTargetDeg - elongSunrise)
  const estTithiMs = (degToNextTithi / 12.19) * DAY_MS
  const tithiEndDate = findCrossingTime(
    lunarSolarElongation, tithiTargetDeg,
    sunriseMs + Math.max(0, estTithiMs * 0.45),
    sunriseMs + Math.min(DAY_MS * 1.4, estTithiMs * 1.6 + 2 * 3600 * 1000),
    18,
  )
  const tithiEndFmt = formatISTTime(tithiEndDate)
  const tithiIsNextDay = toISTParts(tithiEndDate).day !== day
  const curTithiObj = tithiNameFromIndex(tithiIndex)
  const nextTithiObj = tithiNameFromIndex(nextTithiIndex)

  const aparahnaDate = new Date(sunriseMs + (sunsetMs - sunriseMs) * 0.65)
  const sraardhaIdx = getTithiAt(aparahnaDate)
  const sraardhaObj = tithiNameFromIndex(sraardhaIdx)

  // Nakshatra
  const moonLonSunrise = siderealMoonLon(sunrise)
  const nakSpan = 360 / 27
  const nakshatraIndex = Math.floor(moonLonSunrise / nakSpan) % 27
  const nextNakIndex = (nakshatraIndex + 1) % 27
  const nakTargetDeg = (nextNakIndex * nakSpan) % 360
  const degToNextNak = norm360(nakTargetDeg - moonLonSunrise)
  const estNakMs = (degToNextNak / 13.176) * DAY_MS
  const nakEndDate = findCrossingTime(
    siderealMoonLon, nakTargetDeg,
    sunriseMs + Math.max(0, estNakMs * 0.45),
    sunriseMs + Math.min(DAY_MS * 1.35, estNakMs * 1.6 + 2 * 3600 * 1000),
    18,
  )
  const nakEndFmt = formatISTTime(nakEndDate)
  const nakIsNextDay = toISTParts(nakEndDate).day !== day

  // Moon Rasi & Chandirashtamam
  const moonRasiIndex = Math.floor(moonLonSunrise / 30) % 12
  const chandraRasiIdx = (moonRasiIndex + 5) % 12
  const moonLonEndOfDay = siderealMoonLon(new Date(nextMidnightMs - 60000))
  const moonRasiEnd = Math.floor(moonLonEndOfDay / 30) % 12
  let secondaryChandra: TamilCalendarDay['chandirashtamam']['secondary'] | undefined
  if (moonRasiEnd !== moonRasiIndex) {
    const nextRasiDeg = ((moonRasiIndex + 1) % 12) * 30
    const rasiCross = findCrossingTime(siderealMoonLon, nextRasiDeg, sunriseMs, nextMidnightMs, 16)
    const secIdx = (moonRasiEnd + 5) % 12
    secondaryChandra = {
      rasi: RASI_NAMES_BI[secIdx],
      stars: RASI_STARS[secIdx],
      fromTime12: formatISTTime(rasiCross).time12,
    }
  }

  // Sunrise Lagnam
  const ascSunrise = siderealAscendant(sunrise)
  const lagnaRasiIndex = Math.floor(ascSunrise / 30) % 12
  const nextLagnaDeg = ((lagnaRasiIndex + 1) % 12) * 30
  const lagnaEndDate = findCrossingTime(siderealAscendant, nextLagnaDeg, sunriseMs, sunriseMs + 3.2 * 3600 * 1000, 16)
  const remMin = Math.max(0, (lagnaEndDate.getTime() - sunriseMs) / 60000)
  let nazhigai = Math.floor(remMin / 24)
  let vinadi = Math.round((remMin - nazhigai * 24) / 0.4)
  if (vinadi >= 60) { nazhigai += 1; vinadi -= 60 }

  // Naal & Kari Naal
  const naal: TamilCalendarDay['naal'] = MEL_NOKKU.has(nakshatraIndex)
    ? { ta: 'மேல் நோக்கு நாள்', en: 'Mel Nokku Naal (Upward)', kind: 'mel' }
    : KEEZH_NOKKU.has(nakshatraIndex)
      ? { ta: 'கீழ் நோக்கு நாள்', en: 'Keezh Nokku Naal (Downward)', kind: 'keezh' }
      : { ta: 'சம நோக்கு நாள்', en: 'Sama Nokku Naal (Level)', kind: 'sama' }
  const isKariNaal = KARI_NAAL_DAYS[solar.tamilMonthIndex].includes(solar.tamilDay)

  // Viradham
  const viradhams: TamilCalendarDay['viradhams'] = []
  const tithiEvening = getTithiAt(new Date(sunsetMs))
  const tithiMidnight = getTithiAt(new Date(nextMidnightMs - 10 * 60000))
  if (sraardhaIdx === 29 || (tithiIndex === 29 && tithiEndDate.getTime() > sunriseMs + 3 * 3600 * 1000))
    viradhams.push({ key: 'amavasai', ta: 'அமாவாசை', en: 'Amavasai' })
  if (sraardhaIdx === 14 || (tithiIndex === 14 && tithiEndDate.getTime() > sunriseMs + 3 * 3600 * 1000))
    viradhams.push({ key: 'pournami', ta: 'பௌர்ணமி', en: 'Pournami' })
  if (nakshatraIndex === 2) viradhams.push({ key: 'karthigai', ta: 'கிருத்திகை', en: 'Karthigai' })
  if (tithiIndex === 5 || tithiIndex === 20) viradhams.push({ key: 'sashti', ta: 'சஷ்டி விரதம்', en: 'Sashti Viradham' })
  if (tithiIndex === 18 || (tithiEvening === 18 && tithiIndex === 17))
    viradhams.push({ key: 'sankataharaChathurthi', ta: 'சங்கடஹர சதுர்த்தி', en: 'Sankatahara Chathurthi' })
  if (tithiIndex === 3) viradhams.push({ key: 'chathurthi', ta: 'சதுர்த்தி', en: 'Chathurthi' })
  if (tithiEvening === 12 || tithiEvening === 27) viradhams.push({ key: 'pradosham', ta: 'பிரதோஷம்', en: 'Pradosham' })
  if (nakshatraIndex === 21) viradhams.push({ key: 'thiruvonam', ta: 'திருவோணம்', en: 'Thiruvonam' })
  if (tithiMidnight === 28) viradhams.push({ key: 'maadhaSivarathiri', ta: 'மாத சிவராத்திரி', en: 'Maadha Sivarathiri' })
  if (tithiIndex === 10 || tithiIndex === 25) viradhams.push({ key: 'ekadasi', ta: 'ஏகாதசி', en: 'Ekadasi' })
  if (tithiIndex === 7 || tithiIndex === 22) viradhams.push({ key: 'ashtami', ta: 'அஷ்டமி', en: 'Ashtami' })
  if (tithiIndex === 8 || tithiIndex === 23) viradhams.push({ key: 'navami', ta: 'நவமி', en: 'Navami' })

  // Festivals & TN Govt Holidays
  const festivals: SpecialEvent[] = []
  const govtHolidays: SpecialEvent[] = []
  if (month === 1 && day === 1) festivals.push({ type: 'festival', ta: 'ஆங்கிலப் புத்தாண்டு', en: 'New Year Day' })
  if (month === 1 && day === 26) govtHolidays.push({ type: 'holiday', ta: 'குடியரசு தினம்', en: 'Republic Day' })
  if (month === 4 && day === 14) govtHolidays.push({ type: 'holiday', ta: 'அம்பேத்கர் பிறந்தநாள்', en: 'Dr. Ambedkar Jayanti' })
  if (month === 5 && day === 1) govtHolidays.push({ type: 'holiday', ta: 'மே தினம்', en: 'May Day' })
  if (month === 8 && day === 15) govtHolidays.push({ type: 'holiday', ta: 'சுதந்திர தினம்', en: 'Independence Day' })
  if (month === 10 && day === 2) govtHolidays.push({ type: 'holiday', ta: 'காந்தி ஜெயந்தி', en: 'Gandhi Jayanti' })
  if (month === 12 && day === 25) govtHolidays.push({ type: 'holiday', ta: 'கிறிஸ்துமஸ்', en: 'Christmas' })

  if (solar.tamilMonthIndex === 0 && solar.tamilDay === 1) {
    const ev: SpecialEvent = { type: 'holiday', ta: 'தமிழ் புத்தாண்டு', en: 'Tamil New Year' }
    festivals.push(ev); govtHolidays.push(ev)
  }
  if (solar.tamilMonthIndex === 9 && solar.tamilDay === 1) {
    const ev: SpecialEvent = { type: 'holiday', ta: 'தைப் பொங்கல்', en: 'Thai Pongal' }
    festivals.push(ev); govtHolidays.push(ev)
  }
  if (solar.tamilMonthIndex === 9 && solar.tamilDay === 2) {
    const ev: SpecialEvent = { type: 'holiday', ta: 'மாட்டுப் பொங்கல் / திருவள்ளுவர் தினம்', en: 'Mattu Pongal / Thiruvalluvar Day' }
    festivals.push(ev); govtHolidays.push(ev)
  }
  if (solar.tamilMonthIndex === 9 && solar.tamilDay === 3) {
    const ev: SpecialEvent = { type: 'holiday', ta: 'உழவர் திருநாள் / காணும் பொங்கல்', en: 'Uzhavar Thirunal / Kaanum Pongal' }
    festivals.push(ev); govtHolidays.push(ev)
  }
  if (solar.tamilMonthIndex === 3 && solar.tamilDay === 18) festivals.push({ type: 'festival', ta: 'ஆடிப்பெருக்கு', en: 'Aadi Perukku' })
  if (solar.tamilMonthIndex === 9 && nakshatraIndex === 7) {
    const ev: SpecialEvent = { type: 'holiday', ta: 'தைப்பூசம்', en: 'Thai Poosam' }
    festivals.push(ev); govtHolidays.push(ev)
  }
  if (solar.tamilMonthIndex === 10 && nakshatraIndex === 9) festivals.push({ type: 'festival', ta: 'மாசி மகம்', en: 'Maasi Magam' })
  if (solar.tamilMonthIndex === 11 && nakshatraIndex === 11) festivals.push({ type: 'festival', ta: 'பங்குனி உத்திரம்', en: 'Panguni Uthiram' })
  if (solar.tamilMonthIndex === 0 && (tithiIndex === 14 || sraardhaIdx === 14)) festivals.push({ type: 'festival', ta: 'சித்ரா பௌர்ணமி', en: 'Chithra Pournami' })
  if (solar.tamilMonthIndex === 1 && nakshatraIndex === 15) festivals.push({ type: 'festival', ta: 'வைகாசி விசாகம்', en: 'Vaikasi Visakam' })
  if (solar.tamilMonthIndex === 3 && (sraardhaIdx === 29 || tithiIndex === 29)) festivals.push({ type: 'festival', ta: 'ஆடி அமாவாசை', en: 'Aadi Amavasai' })
  if (solar.tamilMonthIndex === 9 && (sraardhaIdx === 29 || tithiIndex === 29)) festivals.push({ type: 'festival', ta: 'தை அமாவாசை', en: 'Thai Amavasai' })
  if (solar.tamilMonthIndex === 5 && (sraardhaIdx === 29 || tithiIndex === 29)) festivals.push({ type: 'festival', ta: 'மகாளய அமாவாசை', en: 'Mahalaya Amavasai' })
  if (solar.tamilMonthIndex === 10 && tithiMidnight === 28) festivals.push({ type: 'festival', ta: 'மகா சிவராத்திரி', en: 'Maha Shivaratri' })
  if ((month === 8 || month === 9) && (solar.tamilMonthIndex === 4 || (solar.tamilMonthIndex === 5 && solar.tamilDay <= 5)) && tithiIndex === 3) {
    const ev: SpecialEvent = { type: 'holiday', ta: 'விநாயகர் சதுர்த்தி', en: 'Vinayagar Chathurthi' }
    festivals.push(ev); govtHolidays.push(ev)
  }
  if ((month === 9 || month === 10) && (solar.tamilMonthIndex === 5 || (solar.tamilMonthIndex === 6 && solar.tamilDay <= 10))) {
    if (tithiIndex === 8) {
      const ev: SpecialEvent = { type: 'holiday', ta: 'ஆயுத பூஜை / சரஸ்வதி பூஜை', en: 'Ayudha Pooja / Saraswathi Pooja' }
      festivals.push(ev); govtHolidays.push(ev)
    }
    if (tithiIndex === 9) {
      const ev: SpecialEvent = { type: 'holiday', ta: 'விஜயதசமி', en: 'Vijayadashami' }
      festivals.push(ev); govtHolidays.push(ev)
    }
  }
  if ((month === 10 || month === 11) && solar.tamilMonthIndex === 6 && tithiIndex === 28) {
    const ev: SpecialEvent = { type: 'holiday', ta: 'தீபாவளி', en: 'Deepavali' }
    festivals.push(ev); govtHolidays.push(ev)
  }
  if (solar.tamilMonthIndex === 6 && tithiIndex === 5) festivals.push({ type: 'festival', ta: 'கந்த சஷ்டி / சூரசம்ஹாரம்', en: 'Kanda Sashti / Soorasamharam' })
  if (solar.tamilMonthIndex === 7 && nakshatraIndex === 2) festivals.push({ type: 'festival', ta: 'திருக்கார்த்திகை தீபம்', en: 'Karthigai Deepam' })
  if (solar.tamilMonthIndex === 8 && tithiIndex === 10) festivals.push({ type: 'festival', ta: 'வைகுண்ட ஏகாதசி', en: 'Vaikunta Ekadasi' })
  if (solar.tamilMonthIndex === 8 && nakshatraIndex === 5) festivals.push({ type: 'festival', ta: 'ஆருத்ரா தரிசனம்', en: 'Arudra Darisanam' })

  // Muhurtham
  const isMuhurtham = !isKariNaal && !MUHURTHAM_AVOID_MONTHS.has(solar.tamilMonthIndex) && weekdayIndex !== 2 && weekdayIndex !== 6 && MUHURTHAM_STARS.has(nakshatraIndex) && !MUHURTHAM_AVOID_TITHI.has(tithiIndex)
  const muhurthamPaksham: Bilingual | null = isMuhurtham ? curTithiObj.paksham : null

  // Subakariyam
  let subakariyam: Bilingual
  if (isKariNaal) {
    subakariyam = {
      ta: 'கரிநாள் என்பதால் திருமணம் மற்றும் புதிய சுபகாரியங்களைத் தவிர்ப்பது நல்லது; வழக்கமான பணிகள் மற்றும் வழிபாடு செய்யலாம்.',
      en: 'Kari Naal — avoid weddings and major new auspicious beginnings; routine work and daily prayers are fine.',
    }
  } else if (isMuhurtham) {
    subakariyam = {
      ta: 'சுப முகூர்த்த தினம் — திருமணம், கிரஹப்பிரவேசம், நிச்சயதார்த்தம், புதிய தொழில் தொடக்கம் மற்றும் சுபகாரியங்களுக்கு உகந்த நாள்.',
      en: 'Auspicious Muhurtham day — suitable for weddings, housewarming, engagements, new business ventures, and ceremonies.',
    }
  } else if (tithiIndex === 29) {
    subakariyam = {
      ta: 'அமாவாசை — பித்ரு தர்ப்பணம், தான தர்மம் மற்றும் ஆன்மீக வழிபாட்டிற்கு மிகச் சிறந்த நாள்.',
      en: 'Amavasai — auspicious for ancestral offerings (Tharpanam), charity, and spiritual worship.',
    }
  } else if (tithiIndex === 14) {
    subakariyam = {
      ta: 'பௌர்ணமி — சத்தியநாராயண பூஜை, கிரிவலம், தியானம் மற்றும் கோவில் வழிபாட்டிற்கு மிக உகந்த நாள்.',
      en: 'Pournami — ideal for Satyanarayana Pooja, Girivalam, meditation, and temple worship.',
    }
  } else if (naal.kind === 'mel') {
    subakariyam = {
      ta: 'மேல் நோக்கு நாள் — கட்டிடம் கட்டுதல், விதை விதைத்தல், கல்வி தொடக்கம் மற்றும் நற்காரியங்களுக்கு ஏற்றது.',
      en: 'Mel Nokku Naal — favorable for construction, planting, starting studies, and upward-growth tasks.',
    }
  } else if (naal.kind === 'keezh') {
    subakariyam = {
      ta: 'கீழ் நோக்கு நாள் — கிணறு தோண்டுதல், அடித்தளம் அமைத்தல், விவசாயம் மற்றும் நிலம் சார்ந்த பணிகளுக்கு உகந்தது.',
      en: 'Keezh Nokku Naal — suitable for digging wells, laying foundations, agriculture, and earth-related work.',
    }
  } else {
    subakariyam = {
      ta: 'சம நோக்கு நாள் — பயணம், வியாபாரம், ஒப்பந்தம், வாகனம் வாங்குதல் மற்றும் அன்றாட சுப முயற்சிகளுக்கு நன்று.',
      en: 'Sama Nokku Naal — favorable for travel, trade, agreements, buying vehicles, and everyday auspicious tasks.',
    }
  }

  // Special Badges
  const specialBadges: SpecialEvent[] = []
  if (isKariNaal) specialBadges.push({ type: 'karinaal', ta: 'கரிநாள்', en: 'Kari Naal' })
  for (const f of festivals) specialBadges.push(f)
  for (const h of govtHolidays) { if (!specialBadges.some((b) => b.en === h.en)) specialBadges.push(h) }
  if (isMuhurtham) {
    specialBadges.push({
      type: 'muhurtham',
      ta: 'சுப முகூர்த்தம் (' + curTithiObj.paksham.ta + ')',
      en: 'Subha Muhurtham (' + curTithiObj.paksham.en + ')',
    })
  }
  for (const v of viradhams) {
    if (['amavasai', 'pournami', 'pradosham', 'ekadasi', 'sankataharaChathurthi', 'sashti'].includes(v.key)) {
      specialBadges.push({ type: 'viradham', ta: v.ta, en: v.en })
    }
  }

  // Deterministic Gochara-based 12-Rasi daily short words
  const useAlt = (nakshatraIndex + weekdayIndex) % 2 === 1
  const dailyRasiWords: DailyRasiShort[] = RASI_SLUGS.map((slug, rasiIndex) => {
    const house = ((moonRasiIndex - rasiIndex + 12) % 12) + 1
    const g = GOCHARA_WORDS[house]
    return {
      slug,
      rasiIndex,
      house,
      wordKey: useAlt ? g.alt : g.primary,
      tone: g.tone,
      isChandirashtamam: house === 8,
    }
  })

  const result: TamilCalendarDay = {
    iso, year, month, day, weekdayIndex, weekday,
    tamilYear: solar.tamilYear,
    tamilMonthIndex: solar.tamilMonthIndex,
    tamilMonth: solar.tamilMonth,
    tamilDay: solar.tamilDay,
    sunrise: formatISTTime(sunrise).time12,
    sunset: formatISTTime(sunset).time12,
    tithiIndex,
    tithi: {
      current: curTithiObj.name, next: nextTithiObj.name,
      paksham: curTithiObj.paksham, nextPaksham: nextTithiObj.paksham,
      endTime12: tithiEndFmt.time12, endTa: tithiEndFmt.taLabel, endEn: tithiEndFmt.enLabel,
      isNextDay: tithiIsNextDay,
    },
    sraardhaTithi: { ta: sraardhaObj.name.ta, en: sraardhaObj.name.en, paksham: sraardhaObj.paksham },
    nakshatraIndex,
    nakshatra: {
      current: NAKSHATRA_NAMES[nakshatraIndex], next: NAKSHATRA_NAMES[nextNakIndex],
      endTime12: nakEndFmt.time12, endTa: nakEndFmt.taLabel, endEn: nakEndFmt.enLabel,
      isNextDay: nakIsNextDay,
    },
    moonRasiIndex,
    moonRasi: RASI_NAMES_BI[moonRasiIndex],
    chandirashtamam: {
      rasiIndex: chandraRasiIdx,
      rasi: RASI_NAMES_BI[chandraRasiIdx],
      stars: RASI_STARS[chandraRasiIdx],
      secondary: secondaryChandra,
    },
    lagnam: { rasi: RASI_NAMES_BI[lagnaRasiIndex], nazhigai, vinadi },
    nallaNeram: NALLA_NERAM[weekdayIndex],
    gowriNallaNeram: GOWRI_NALLA_NERAM[weekdayIndex],
    rahuKalam: RAHU_KALAM[weekdayIndex],
    yamagandam: YAMAGANDAM[weekdayIndex],
    kuligai: KULIGAI[weekdayIndex],
    soolam: SOOLAM[weekdayIndex].dir,
    parigaram: SOOLAM[weekdayIndex].parigaram,
    naal, isKariNaal, isMuhurtham, muhurthamPaksham, subakariyam,
    viradhams, festivals, govtHolidays, specialBadges, dailyRasiWords,
  }

  dayCache.set(iso, result)
  return result
}

export interface MonthlyDateItem {
  iso: string
  day: number
  weekday: Bilingual & { shortTa: string; shortEn: string }
  tamilDateTa: string
  tamilDateEn: string
  labelTa?: string
  labelEn?: string
}

export interface TamilCalendarMonth {
  year: number
  month: number
  daysInMonth: number
  firstWeekday: number
  days: TamilCalendarDay[]
  tamilMonthsSpanned: Bilingual[]
  tamilYearsSpanned: Bilingual[]
  viradhamLists: Record<ViradhamKey, MonthlyDateItem[]>
  festivals: MonthlyDateItem[]
  govtHolidays: MonthlyDateItem[]
  muhurthamDays: MonthlyDateItem[]
  kariNaalDays: MonthlyDateItem[]
}

const monthCache = new Map<string, TamilCalendarMonth>()

export function getTamilCalendarMonth(year: number, month: number): TamilCalendarMonth {
  const key = String(year) + '-' + String(month).padStart(2, '0')
  const cached = monthCache.get(key)
  if (cached) return cached

  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate()
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay()
  const days: TamilCalendarDay[] = []
  const viradhamLists: Record<ViradhamKey, MonthlyDateItem[]> = {
    amavasai: [], pournami: [], karthigai: [], sashti: [],
    sankataharaChathurthi: [], chathurthi: [], pradosham: [],
    thiruvonam: [], maadhaSivarathiri: [], ekadasi: [], ashtami: [], navami: [],
  }
  const festivals: MonthlyDateItem[] = []
  const govtHolidays: MonthlyDateItem[] = []
  const muhurthamDays: MonthlyDateItem[] = []
  const kariNaalDays: MonthlyDateItem[] = []
  const tamilMonthSet = new Map<string, Bilingual>()
  const tamilYearSet = new Map<string, Bilingual>()

  for (let d = 1; d <= daysInMonth; d++) {
    const info = getTamilCalendarDay(year, month, d)
    days.push(info)
    tamilMonthSet.set(info.tamilMonth.en, info.tamilMonth)
    tamilYearSet.set(info.tamilYear.en, info.tamilYear)
    const base: MonthlyDateItem = {
      iso: info.iso, day: d, weekday: info.weekday,
      tamilDateTa: info.tamilMonth.ta + ' ' + info.tamilDay,
      tamilDateEn: info.tamilMonth.en + ' ' + info.tamilDay,
    }
    for (const v of info.viradhams) viradhamLists[v.key].push(base)
    for (const f of info.festivals) festivals.push({ ...base, labelTa: f.ta, labelEn: f.en })
    for (const h of info.govtHolidays) govtHolidays.push({ ...base, labelTa: h.ta, labelEn: h.en })
    if (info.isMuhurtham && info.muhurthamPaksham) {
      muhurthamDays.push({ ...base, labelTa: info.muhurthamPaksham.ta, labelEn: info.muhurthamPaksham.en })
    }
    if (info.isKariNaal) kariNaalDays.push(base)
  }

  const out: TamilCalendarMonth = {
    year, month, daysInMonth, firstWeekday, days,
    tamilMonthsSpanned: [...tamilMonthSet.values()],
    tamilYearsSpanned: [...tamilYearSet.values()],
    viradhamLists, festivals, govtHolidays, muhurthamDays, kariNaalDays,
  }
  monthCache.set(key, out)
  return out
}

export function addDaysIso(iso: string, delta: number): string {
  const p = parseIsoDate(iso)
  if (!p) return iso
  const d = new Date(Date.UTC(p.year, p.month - 1, p.day + delta))
  const y = d.getUTCFullYear()
  if (y < MIN_YEAR) return String(MIN_YEAR) + '-01-01'
  if (y > MAX_YEAR) return String(MAX_YEAR) + '-12-31'
  return formatIsoDate(y, d.getUTCMonth() + 1, d.getUTCDate())
}

export function clampDateIso(iso: string): string {
  const p = parseIsoDate(iso)
  if (p) return formatIsoDate(p.year, p.month, p.day)
  return '2026-12-26'
}

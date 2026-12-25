import type { Lang } from './languages.ts'
import { translatePanchangamText } from './panchangamTerms.ts'

type Dict = Record<Lang, string>

const COLOURS: Record<string, Dict> = {
  ரோஜா: { ta: 'ரோஜா', en: 'Rose', hi: 'गुलाबी', te: 'గులాబీ', ml: 'റോസ്', kn: 'ಗುಲಾಬಿ', mr: 'गुलाबी', bn: 'গোলাপি', gu: 'ગુલાબી' },
  rose: { ta: 'ரோஜா', en: 'Rose', hi: 'गुलाबी', te: 'గులాబీ', ml: 'റോസ്', kn: 'ಗುಲಾಬಿ', mr: 'गुलाबी', bn: 'গোলাপি', gu: 'ગુલાબી' },
  சிவப்பு: { ta: 'சிவப்பு', en: 'Red', hi: 'लाल', te: 'ఎరుపు', ml: 'ചുവപ്പ്', kn: 'ಕೆಂಪು', mr: 'लाल', bn: 'লাল', gu: 'લાલ' },
  red: { ta: 'சிவப்பு', en: 'Red', hi: 'लाल', te: 'ఎరుపు', ml: 'ചുവപ്പ്', kn: 'ಕೆಂಪು', mr: 'लाल', bn: 'লাল', gu: 'લાલ' },
  பச்சை: { ta: 'பச்சை', en: 'Green', hi: 'हरा', te: 'ఆకుపచ్చ', ml: 'പച്ച', kn: 'ಹಸಿರು', mr: 'हिरवा', bn: 'সবুজ', gu: 'લીલો' },
  green: { ta: 'பச்சை', en: 'Green', hi: 'हरा', te: 'ఆకుపచ్చ', ml: 'പച്ച', kn: 'ಹಸಿರು', mr: 'हिरवा', bn: 'সবুজ', gu: 'લીલો' },
  நீலம்: { ta: 'நீலம்', en: 'Blue', hi: 'नीला', te: 'నీలం', ml: 'നീല', kn: 'ನೀಲಿ', mr: 'निळा', bn: 'নীল', gu: 'વાદળી' },
  blue: { ta: 'நீலம்', en: 'Blue', hi: 'नीला', te: 'నీలం', ml: 'നീല', kn: 'ನೀಲಿ', mr: 'निळा', bn: 'নীল', gu: 'વાદળી' },
  மஞ்சள்: { ta: 'மஞ்சள்', en: 'Yellow', hi: 'पीला', te: 'పసుపు', ml: 'മഞ്ഞ', kn: 'ಹಳದಿ', mr: 'पिवळा', bn: 'হলুদ', gu: 'પીળો' },
  yellow: { ta: 'மஞ்சள்', en: 'Yellow', hi: 'पीला', te: 'పసుపు', ml: 'മഞ്ഞ', kn: 'ಹಳದಿ', mr: 'पिवळा', bn: 'হলুদ', gu: 'પીળો' },
  வெள்ளை: { ta: 'வெள்ளை', en: 'White', hi: 'सफ़ेद', te: 'తెలుపు', ml: 'വെള്ള', kn: 'ಬಿಳಿ', mr: 'पांढरा', bn: 'সাদা', gu: 'સફેદ' },
  white: { ta: 'வெள்ளை', en: 'White', hi: 'सफ़ेद', te: 'తెలుపు', ml: 'വെള്ള', kn: 'ಬಿಳಿ', mr: 'पांढरा', bn: 'সাদা', gu: 'સફેદ' },
  கருப்பு: { ta: 'கருப்பு', en: 'Black', hi: 'काला', te: 'నలుపు', ml: 'കറുപ്പ്', kn: 'ಕಪ್ಪು', mr: 'काळा', bn: 'কালো', gu: 'કાળો' },
  black: { ta: 'கருப்பு', en: 'Black', hi: 'काला', te: 'నలుపు', ml: 'കറുപ്പ്', kn: 'ಕಪ್ಪು', mr: 'काळा', bn: 'কালো', gu: 'કાળો' },
  ஆரஞ்சு: { ta: 'ஆரஞ்சு', en: 'Orange', hi: 'नारंगी', te: 'నారింజ', ml: 'ഓറഞ്ച്', kn: 'ಕಿತ್ತಳೆ', mr: 'नारिंगी', bn: 'কমলা', gu: 'નારંગી' },
  orange: { ta: 'ஆரஞ்சு', en: 'Orange', hi: 'नारंगी', te: 'నారింజ', ml: 'ഓറഞ്ച്', kn: 'ಕಿತ್ತಳೆ', mr: 'नारिंगी', bn: 'কমলা', gu: 'નારંગી' },
  தங்கம்: { ta: 'தங்கம்', en: 'Gold', hi: 'सुनहरा', te: 'బంగారు', ml: 'സ്വർണം', kn: 'ಚಿನ್ನ', mr: 'सोनेरी', bn: 'সোনালি', gu: 'સોનેરી' },
  gold: { ta: 'தங்கம்', en: 'Gold', hi: 'सुनहरा', te: 'బంగారు', ml: 'സ്വർണം', kn: 'ಚಿನ್ನ', mr: 'सोनेरी', bn: 'সোনালি', gu: 'સોનેરી' },
  வெள்ளி: { ta: 'வெள்ளி', en: 'Silver', hi: 'चाँदी', te: 'వెండి', ml: 'വെള്ളി', kn: 'ಬೆಳ್ಳಿ', mr: 'चांदी', bn: 'রূপা', gu: 'ચાંદી' },
  silver: { ta: 'வெள்ளி', en: 'Silver', hi: 'चाँदी', te: 'వెండి', ml: 'വെള്ളി', kn: 'ಬೆಳ್ಳಿ', mr: 'चांदी', bn: 'রূপা', gu: 'ચાંદી' },
  'மாதிரி நிறம்': { ta: 'மாதிரி நிறம்', en: 'Sample colour', hi: 'नमूना रंग', te: 'నమూనా రంగు', ml: 'സാമ്പിൾ നിറം', kn: 'ಮಾದರಿ ಬಣ್ಣ', mr: 'नमुना रंग', bn: 'নমুনা রং', gu: 'નમૂના રંગ' },
}

const DIRECTIONS: Record<string, Dict> = {
  தெற்கு: { ta: 'தெற்கு', en: 'South', hi: 'दक्षिण', te: 'దక్షిణం', ml: 'തെക്ക്', kn: 'ದಕ್ಷಿಣ', mr: 'दक्षिण', bn: 'দক্ষিণ', gu: 'દક્ષિણ' },
  south: { ta: 'தெற்கு', en: 'South', hi: 'दक्षिण', te: 'దక్షిణం', ml: 'തെക്ക്', kn: 'ದಕ್ಷಿಣ', mr: 'दक्षिण', bn: 'দক্ষিণ', gu: 'દક્ષિણ' },
  வடக்கு: { ta: 'வடக்கு', en: 'North', hi: 'उत्तर', te: 'ఉత్తరం', ml: 'വടക്ക്', kn: 'ಉತ್ತರ', mr: 'उत्तर', bn: 'উত্তর', gu: 'ઉત્તર' },
  north: { ta: 'வடக்கு', en: 'North', hi: 'उत्तर', te: 'ఉత్తరం', ml: 'വടക്ക്', kn: 'ಉತ್ತರ', mr: 'उत्तर', bn: 'উত্তর', gu: 'ઉત્તર' },
  கிழக்கு: { ta: 'கிழக்கு', en: 'East', hi: 'पूर्व', te: 'తూర్పు', ml: 'കിഴക്ക്', kn: 'ಪೂರ್ವ', mr: 'पूर्व', bn: 'পূর্ব', gu: 'પૂર્વ' },
  east: { ta: 'கிழக்கு', en: 'East', hi: 'पूर्व', te: 'తూర్పు', ml: 'കിഴക്ക്', kn: 'ಪೂರ್ವ', mr: 'पूर्व', bn: 'পূর্ব', gu: 'પૂર્વ' },
  மேற்கு: { ta: 'மேற்கு', en: 'West', hi: 'पश्चिम', te: 'పడమర', ml: 'പടിഞ്ഞാറ്', kn: 'ಪಶ್ಚಿಮ', mr: 'पश्चिम', bn: 'পশ্চিম', gu: 'પશ્ચિમ' },
  west: { ta: 'மேற்கு', en: 'West', hi: 'पश्चिम', te: 'పడమర', ml: 'പടിഞ്ഞാറ്', kn: 'ಪಶ್ಚಿಮ', mr: 'पश्चिम', bn: 'পশ্চিম', gu: 'પશ્ચિમ' },
  'வடகிழக்கு': { ta: 'வடகிழக்கு', en: 'North-east', hi: 'ईशान', te: 'ఈశాన్యం', ml: 'വടക്കുകിഴക്ക്', kn: 'ಈಶಾನ್ಯ', mr: 'ईशान्य', bn: 'ঈশান', gu: 'ઈશાન' },
  'தென்கிழக்கு': { ta: 'தென்கிழக்கு', en: 'South-east', hi: 'आग्नेय', te: 'ఆగ్నేయం', ml: 'തെക്കുകിഴക്ക്', kn: 'ಆಗ್ನೇಯ', mr: 'आग्नेय', bn: 'অগ্নি', gu: 'અગ્નિ' },
  'தென்மேற்கு': { ta: 'தென்மேற்கு', en: 'South-west', hi: 'नैऋत्य', te: 'నైరుతి', ml: 'തെക്കുപടിഞ്ഞാറ്', kn: 'ನೈಋತ್ಯ', mr: 'नैऋत्य', bn: 'নৈঋত', gu: 'નૈઋત્ય' },
  'வடமேற்கு': { ta: 'வடமேற்கு', en: 'North-west', hi: 'वायव्य', te: 'వాయవ్యం', ml: 'വടക്കുപടിഞ്ഞാറ്', kn: 'ವಾಯವ್ಯ', mr: 'वायव्य', bn: 'বায়ব্য', gu: 'વાયવ્ય' },
  'மாதிரி திசை': { ta: 'மாதிரி திசை', en: 'Sample direction', hi: 'नमूना दिशा', te: 'నమూనా దిశ', ml: 'സാമ്പിൾ ദിശ', kn: 'ಮಾದರಿ ದಿಕ್ಕು', mr: 'नमुना दिशा', bn: 'নমুনা দিক', gu: 'નમૂના દિશા' },
}

const NUMBERS: Record<string, Dict> = {
  'மாதிரி எண்': { ta: 'மாதிரி எண்', en: 'Sample number', hi: 'नमूना अंक', te: 'నమూనా సంఖ్య', ml: 'സാമ്പിൾ നമ്പർ', kn: 'ಮಾದರಿ ಸಂಖ್ಯೆ', mr: 'नमुना अंक', bn: 'নমুনা সংখ্যা', gu: 'નમૂના અંક' },
}

const SWATCH: Record<string, string> = {
  rose: '#C45C6A', ரோஜா: '#C45C6A', red: '#B42318', சிவப்பு: '#B42318',
  green: '#1F7A3A', பச்சை: '#1F7A3A', blue: '#1D4E89', நீலம்: '#1D4E89',
  yellow: '#D4A017', மஞ்சள்: '#D4A017', white: '#F4F0E6', வெள்ளை: '#F4F0E6',
  black: '#1F1815', கருப்பு: '#1F1815', orange: '#D97706', ஆரஞ்சு: '#D97706',
  gold: '#C4932E', தங்கம்: '#C4932E', silver: '#9AA3AD', வெள்ளி: '#9AA3AD',
}

const keyOf = (value: string) => value.trim().toLowerCase()

function lookup(map: Record<string, Dict>, value: string, lang: Lang): string {
  const hit = map[value.trim()] || map[keyOf(value)]
  return hit?.[lang] ?? value
}

export const localizeLuckyColour = (value: string | undefined, lang: Lang) => (value ? lookup(COLOURS, value, lang) : '')
export const localizeLuckyDirection = (value: string | undefined, lang: Lang) => (value ? lookup(DIRECTIONS, value, lang) : '')
export const localizeLuckyNumber = (value: string | undefined, lang: Lang) => (value ? lookup(NUMBERS, value, lang) : '')
export const luckySwatch = (value: string | undefined) => {
  if (!value) return '#C4932E'
  return SWATCH[value.trim()] || SWATCH[keyOf(value)] || '#C4932E'
}

const SAMPLE_PAN: Record<string, Dict> = {
  'மாதிரி திதி': { ta: 'மாதிரி திதி', en: 'Sample tithi', hi: 'नमूना तिथि', te: 'నమూనా తిథి', ml: 'സാമ്പിൾ തിഥി', kn: 'ಮಾದರಿ ತಿಥಿ', mr: 'नमुना तिथी', bn: 'নমুনা তিথি', gu: 'નમૂના તિથિ' },
  'மாதிரி நட்சத்திரம்': { ta: 'மாதிரி நட்சத்திரம்', en: 'Sample nakshatra', hi: 'नमूना नक्षत्र', te: 'నమూనా నక్షత్రం', ml: 'സാമ്പിൾ നക്ഷത്രം', kn: 'ಮಾದರಿ ನಕ್ಷತ್ರ', mr: 'नमुना नक्षत्र', bn: 'নমুনা নক্ষত্র', gu: 'નમૂના નક્ષત્ર' },
  'மாதிரி நேரம்': { ta: 'மாதிரி நேரம்', en: 'Sample time', hi: 'नमूना समय', te: 'నమూనా సమయం', ml: 'സാമ്പിൾ സമയം', kn: 'ಮಾದರಿ ಸಮಯ', mr: 'नमुना वेळ', bn: 'নমুনা সময়', gu: 'નમૂના સમય' },
}

export const localizePanchangamValue = (value: string | undefined, lang: Lang) => {
  if (!value) return ''
  const cleaned = value.replace(/^\s*\[மாதிரி\s*\/\s*SAMPLE\]\s*/, '')
  return SAMPLE_PAN[cleaned]?.[lang] ?? translatePanchangamText(cleaned, lang)
}

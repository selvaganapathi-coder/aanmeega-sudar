
import type { Lang } from './languages.ts'

/** UI labels for the 2027 yearly Rasi Palan sections (Mokshitha Jothidam content). */
export interface Year2027Labels {
  credit: string
  jumpLabel: string
  overview: string
  goodMonths: string
  carefulMonths: string
  luckyDay: string
  vakyaTitle: string
  transitNote: string
}

export const YEAR_2027_LABELS: Record<Lang, Year2027Labels> = {
  ta: { credit: 'மோக்ஷிதா ஜோதிடம் வழங்கிய 2027 ராசி பலன்', jumpLabel: 'உங்கள் ராசியைத் தேர்ந்தெடுங்கள்', overview: '2027 பொதுப் பலன்', goodMonths: 'நல்ல மாதங்கள்', carefulMonths: 'கவனம் தேவையான மாதங்கள்', luckyDay: 'அதிர்ஷ்ட நாள்', vakyaTitle: 'வாக்கிய பஞ்சாங்கம் குறிப்பு', transitNote: 'இவை திருக்கணித (லாஹிரி) கணிப்புத் தேதிகள், இந்திய நேரப்படி.' },
  en: { credit: '2027 Rasi Palan by Mokshitha Jothidam', jumpLabel: 'Choose your rasi', overview: '2027 overview', goodMonths: 'Good months', carefulMonths: 'Months to be careful', luckyDay: 'Lucky day', vakyaTitle: 'Note on Vakya panchangam', transitNote: 'These are Thirukanitha (Lahiri) calculated dates, in Indian Standard Time.' },
  hi: { credit: 'मोक्षिता ज्योतिषम द्वारा 2027 राशिफल', jumpLabel: 'अपनी राशि चुनें', overview: '2027 सामान्य फल', goodMonths: 'शुभ महीने', carefulMonths: 'सावधानी के महीने', luckyDay: 'शुभ दिन', vakyaTitle: 'वाक्य पंचांग पर टिप्पणी', transitNote: 'ये तिरुकणित (लाहिड़ी) गणना की तिथियाँ हैं, भारतीय मानक समय के अनुसार।' },
  te: { credit: 'మోక్షితా జ్యోతిడం అందించిన 2027 రాశి ఫలాలు', jumpLabel: 'మీ రాశిని ఎంచుకోండి', overview: '2027 సాధారణ ఫలం', goodMonths: 'మంచి నెలలు', carefulMonths: 'జాగ్రత్త అవసరమైన నెలలు', luckyDay: 'అదృష్ట వారం', vakyaTitle: 'వాక్య పంచాంగం గురించి గమనిక', transitNote: 'ఇవి తిరుక్కణిత (లాహిరి) గణన తేదీలు, భారత కాలమానం ప్రకారం.' },
  ml: { credit: 'മോക്ഷിത ജ്യോതിടം നൽകിയ 2027 രാശിഫലം', jumpLabel: 'നിങ്ങളുടെ രാശി തിരഞ്ഞെടുക്കുക', overview: '2027 പൊതു ഫലം', goodMonths: 'നല്ല മാസങ്ങൾ', carefulMonths: 'ശ്രദ്ധിക്കേണ്ട മാസങ്ങൾ', luckyDay: 'ഭാഗ്യ ദിവസം', vakyaTitle: 'വാക്യ പഞ്ചാംഗത്തെക്കുറിച്ചുള്ള കുറിപ്പ്', transitNote: 'ഇവ തിരുക്കണിത (ലഹിരി) ഗണന തീയതികളാണ്, ഇന്ത്യൻ സമയം അനുസരിച്ച്.' },
  kn: { credit: 'ಮೋಕ್ಷಿತಾ ಜ್ಯೋತಿಡಂ ನೀಡಿದ 2027 ರಾಶಿ ಭವಿಷ್ಯ', jumpLabel: 'ನಿಮ್ಮ ರಾಶಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ', overview: '2027 ಸಾಮಾನ್ಯ ಫಲ', goodMonths: 'ಒಳ್ಳೆಯ ತಿಂಗಳುಗಳು', carefulMonths: 'ಎಚ್ಚರಿಕೆ ಅಗತ್ಯವಿರುವ ತಿಂಗಳುಗಳು', luckyDay: 'ಅದೃಷ್ಟ ದಿನ', vakyaTitle: 'ವಾಕ್ಯ ಪಂಚಾಂಗದ ಬಗ್ಗೆ ಟಿಪ್ಪಣಿ', transitNote: 'ಇವು ತಿರುಕ್ಕಣಿತ (ಲಾಹಿರಿ) ಗಣನೆಯ ದಿನಾಂಕಗಳು, ಭಾರತೀಯ ಕಾಲಮಾನದ ಪ್ರಕಾರ.' },
  mr: { credit: 'मोक्षिता ज्योतिडम यांनी दिलेले 2027 राशिभविष्य', jumpLabel: 'तुमची रास निवडा', overview: '2027 सामान्य भविष्य', goodMonths: 'चांगले महिने', carefulMonths: 'काळजी घ्यावयाचे महिने', luckyDay: 'शुभ वार', vakyaTitle: 'वाक्य पंचांगाबद्दल टीप', transitNote: 'या तिरुकणित (लाहिरी) गणनेच्या तारखा आहेत, भारतीय प्रमाण वेळेनुसार.' },
  bn: { credit: 'মোক্ষিতা জ্যোতিদম প্রদত্ত ২০২৭ রাশিফল', jumpLabel: 'আপনার রাশি বেছে নিন', overview: '২০২৭ সাধারণ ফল', goodMonths: 'ভালো মাস', carefulMonths: 'সতর্ক থাকার মাস', luckyDay: 'শুভ বার', vakyaTitle: 'বাক্য পঞ্জিকা সম্পর্কে নোট', transitNote: 'এগুলি তিরুক্কণিত (লাহিড়ি) গণনার তারিখ, ভারতীয় মান সময় অনুযায়ী।' },
  gu: { credit: 'મોક્ષિતા જ્યોતિડમ દ્વારા 2027 રાશિફળ', jumpLabel: 'તમારી રાશિ પસંદ કરો', overview: '2027 સામાન્ય ફળ', goodMonths: 'સારા મહિના', carefulMonths: 'સાવધાની રાખવાના મહિના', luckyDay: 'શુભ વાર', vakyaTitle: 'વાક્ય પંચાંગ વિશે નોંધ', transitNote: 'આ તિરુક્કણિત (લાહિરી) ગણતરીની તારીખો છે, ભારતીય સમય મુજબ.' },
}

type Dict = Record<Lang, string>

export const MONTH_2027: Record<string, Dict> = {
  'ஜனவரி': { ta: 'ஜனவரி', en: 'January', hi: 'जनवरी', te: 'జనవరి', ml: 'ജനുവരി', kn: 'ಜನವರಿ', mr: 'जानेवारी', bn: 'জানুয়ারি', gu: 'જાન્યુઆરી' },
  'பிப்ரவரி': { ta: 'பிப்ரவரி', en: 'February', hi: 'फरवरी', te: 'ఫిబ్రవరి', ml: 'ഫെബ്രുവരി', kn: 'ಫೆಬ್ರವರಿ', mr: 'फेब्रुवारी', bn: 'ফেব্রুয়ারি', gu: 'ફેબ્રુઆરી' },
  'மார்ச்': { ta: 'மார்ச்', en: 'March', hi: 'मार्च', te: 'మార్చి', ml: 'മാർച്ച്', kn: 'ಮಾರ್ಚ್', mr: 'मार्च', bn: 'মার্চ', gu: 'માર્ચ' },
  'ஏப்ரல்': { ta: 'ஏப்ரல்', en: 'April', hi: 'अप्रैल', te: 'ఏప్రిల్', ml: 'ഏപ്രിൽ', kn: 'ಏಪ್ರಿಲ್', mr: 'एप्रिल', bn: 'এপ্রিল', gu: 'એપ્રિલ' },
  'மே': { ta: 'மே', en: 'May', hi: 'मई', te: 'మే', ml: 'മെയ്', kn: 'ಮೇ', mr: 'मे', bn: 'মে', gu: 'મે' },
  'ஜூன்': { ta: 'ஜூன்', en: 'June', hi: 'जून', te: 'జూన్', ml: 'ജൂൺ', kn: 'ಜೂನ್', mr: 'जून', bn: 'জুন', gu: 'જૂન' },
  'ஜூலை': { ta: 'ஜூலை', en: 'July', hi: 'जुलाई', te: 'జూలై', ml: 'ജൂലൈ', kn: 'ಜುಲೈ', mr: 'जुलै', bn: 'জুলাই', gu: 'જુલાઈ' },
  'ஆகஸ்ட்': { ta: 'ஆகஸ்ட்', en: 'August', hi: 'अगस्त', te: 'ఆగస్టు', ml: 'ഓഗസ്റ്റ്', kn: 'ಆಗಸ್ಟ್', mr: 'ऑगस्ट', bn: 'আগস্ট', gu: 'ઑગસ્ટ' },
  'செப்டம்பர்': { ta: 'செப்டம்பர்', en: 'September', hi: 'सितंबर', te: 'సెప్టెంబర్', ml: 'സെപ്റ്റംബർ', kn: 'ಸೆಪ್ಟೆಂಬರ್', mr: 'सप्टेंबर', bn: 'সেপ্টেম্বর', gu: 'સપ્ટેમ્બર' },
  'அக்டோபர்': { ta: 'அக்டோபர்', en: 'October', hi: 'अक्टूबर', te: 'అక్టోబర్', ml: 'ഒക്ടോബർ', kn: 'ಅಕ್ಟೋಬರ್', mr: 'ऑक्टोबर', bn: 'অক্টোবর', gu: 'ઑક્ટોબર' },
  'நவம்பர்': { ta: 'நவம்பர்', en: 'November', hi: 'नवंबर', te: 'నవంబర్', ml: 'നവംബർ', kn: 'ನವೆಂಬರ್', mr: 'नोव्हेंबर', bn: 'নভেম্বর', gu: 'નવેમ્બર' },
  'டிசம்பர்': { ta: 'டிசம்பர்', en: 'December', hi: 'दिसंबर', te: 'డిసెంబర్', ml: 'ഡിസംബർ', kn: 'ಡಿಸೆಂಬರ್', mr: 'डिसेंबर', bn: 'ডিসেম্বর', gu: 'ડિસેમ્બર' },
}

export const DAY_2027: Record<string, Dict> = {
  'ஞாயிறு': { ta: 'ஞாயிறு', en: 'Sunday', hi: 'रविवार', te: 'ఆదివారం', ml: 'ഞായറാഴ്ച', kn: 'ಭಾನುವಾರ', mr: 'रविवार', bn: 'রবিবার', gu: 'રવિવાર' },
  'திங்கள்': { ta: 'திங்கள்', en: 'Monday', hi: 'सोमवार', te: 'సోమవారం', ml: 'തിങ്കളാഴ്ച', kn: 'ಸೋಮವಾರ', mr: 'सोमवार', bn: 'সোমবার', gu: 'સોમવાર' },
  'செவ்வாய்': { ta: 'செவ்வாய்', en: 'Tuesday', hi: 'मंगलवार', te: 'మంగళవారం', ml: 'ചൊവ്വാഴ്ച', kn: 'ಮಂಗಳವಾರ', mr: 'मंगळवार', bn: 'মঙ্গলবার', gu: 'મંગળવાર' },
  'புதன்': { ta: 'புதன்', en: 'Wednesday', hi: 'बुधवार', te: 'బుధవారం', ml: 'ബുധനാഴ്ച', kn: 'ಬುಧವಾರ', mr: 'बुधवार', bn: 'বুধবার', gu: 'બુધવાર' },
  'வியாழன்': { ta: 'வியாழன்', en: 'Thursday', hi: 'गुरुवार', te: 'గురువారం', ml: 'വ്യാഴാഴ്ച', kn: 'ಗುರುವಾರ', mr: 'गुरुवार', bn: 'বৃহস্পতিবার', gu: 'ગુરુવાર' },
  'வெள்ளி': { ta: 'வெள்ளி', en: 'Friday', hi: 'शुक्रवार', te: 'శుక్రవారం', ml: 'വെള്ളിയാഴ്ച', kn: 'ಶುಕ್ರವಾರ', mr: 'शुक्रवार', bn: 'শুক্রবার', gu: 'શુક્રવાર' },
  'சனி': { ta: 'சனி', en: 'Saturday', hi: 'शनिवार', te: 'శనివారం', ml: 'ശനിയാഴ്ച', kn: 'ಶನಿವಾರ', mr: 'शनिवार', bn: 'শনিবার', gu: 'શનિવાર' },
}

export const month2027 = (ta: string, lang: Lang) => MONTH_2027[ta]?.[lang] ?? ta
export const day2027 = (ta: string, lang: Lang) => DAY_2027[ta]?.[lang] ?? ta

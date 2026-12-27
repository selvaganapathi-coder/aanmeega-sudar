import type { Lang } from './languages.ts'

export interface UsefulLinkItem {
  to: string
  label: string
  badge?: string
}

export interface UsefulLinkGroup {
  id: 'peyarchi' | 'rasi' | 'spiritual' | 'services' | 'about'
  heading: string
  items: UsefulLinkItem[]
}

export interface UsefulLinksCopy {
  triggerLabel: string
  ariaLabel: string
  groups: UsefulLinkGroup[]
}

export const USEFUL_LINKS: Record<Lang, UsefulLinksCopy> = {
  ta: {
    triggerLabel: 'பயனுள்ள இணைப்புகள்',
    ariaLabel: 'பயனுள்ள இணைப்புகள் பட்டியல்',
    groups: [
      {
        id: 'peyarchi',
        heading: 'கிரக பெயர்ச்சிகள்',
        items: [
          { to: '/guru-peyarchi-2027', label: 'குரு பெயர்ச்சி 2027', badge: '2027' },
          { to: '/rahu-ketu-peyarchi-2026-2028', label: 'ராகு கேது பெயர்ச்சி 2026–2028' },
          { to: '/sani-peyarchi-2027-2028', label: 'சனி பெயர்ச்சி 2027–2028' },
        ],
      },
      {
        id: 'rasi',
        heading: 'ராசி பலன்கள்',
        items: [
          { to: '/rasi-palan-2027', label: '2027 வருட ராசி பலன்' },
          { to: '/rasi-palan/vara-palan', label: 'வார ராசி பலன்' },
          { to: '/rasi-palan/matha-palan', label: 'மாத ராசி பலன்' },
        ],
      },
      {
        id: 'spiritual',
        heading: 'ஆன்மீகம் & வழிகாட்டிகள்',
        items: [
          { to: '/aanmeegam', label: 'ஆன்மீகம் & விரத வழிகாட்டி' },
          { to: '/blog', label: 'ஆன்மீக கட்டுரைகள்' },
          { to: '/videos', label: 'ஆன்மீக வீடியோக்கள்' },
        ],
      },
      {
        id: 'services',
        heading: 'ஜோதிட சேவைகள்',
        items: [
          { to: '/thirumana-porutham', label: 'திருமண பொருத்தம்' },
          { to: '/pricing', label: 'சேவைகள் & கட்டணம்' },
        ],
      },
      {
        id: 'about',
        heading: 'தகவல் & தொடர்பு',
        items: [
          { to: '/about', label: 'எங்களைப் பற்றி' },
          { to: '/contact', label: 'தொடர்பு கொள்ள' },
        ],
      },
    ],
  },
  en: {
    triggerLabel: 'Useful Links',
    ariaLabel: 'Useful links menu',
    groups: [
      {
        id: 'peyarchi',
        heading: 'Planetary Transits (Peyarchi)',
        items: [
          { to: '/guru-peyarchi-2027', label: 'Guru Peyarchi 2027', badge: '2027' },
          { to: '/rahu-ketu-peyarchi-2026-2028', label: 'Rahu–Ketu Peyarchi 2026–2028' },
          { to: '/sani-peyarchi-2027-2028', label: 'Sani Peyarchi 2027–2028' },
        ],
      },
      {
        id: 'rasi',
        heading: 'Rasi Palan',
        items: [
          { to: '/rasi-palan-2027', label: '2027 Yearly Rasi Palan' },
          { to: '/rasi-palan/vara-palan', label: 'Weekly Rasi Palan' },
          { to: '/rasi-palan/matha-palan', label: 'Monthly Rasi Palan' },
        ],
      },
      {
        id: 'spiritual',
        heading: 'Spiritual & Guides',
        items: [
          { to: '/aanmeegam', label: 'Aanmeegam & Viradham Hub' },
          { to: '/blog', label: 'Spiritual Articles (Blog)' },
          { to: '/videos', label: 'Spiritual Videos' },
        ],
      },
      {
        id: 'services',
        heading: 'Astrology Services',
        items: [
          { to: '/thirumana-porutham', label: 'Thirumana Porutham' },
          { to: '/pricing', label: 'Services & Pricing' },
        ],
      },
      {
        id: 'about',
        heading: 'About & Contact',
        items: [
          { to: '/about', label: 'About Mokshitha Jothidam' },
          { to: '/contact', label: 'Contact Us' },
        ],
      },
    ],
  },
  hi: {
    triggerLabel: 'उपयोगी लिंक',
    ariaLabel: 'उपयोगी लिंक सूची',
    groups: [
      {
        id: 'peyarchi',
        heading: 'ग्रह गोचर',
        items: [
          { to: '/guru-peyarchi-2027', label: 'गुरु गोचर 2027', badge: '2027' },
          { to: '/rahu-ketu-peyarchi-2026-2028', label: 'राहु केतु गोचर 2026–2028' },
          { to: '/sani-peyarchi-2027-2028', label: 'शनि गोचर 2027–2028' },
        ],
      },
      {
        id: 'rasi',
        heading: 'राशिफल',
        items: [
          { to: '/rasi-palan-2027', label: 'वार्षिक राशिफल 2027' },
          { to: '/rasi-palan/vara-palan', label: 'साप्ताहिक राशिफल' },
          { to: '/rasi-palan/matha-palan', label: 'मासिक राशिफल' },
        ],
      },
      {
        id: 'spiritual',
        heading: 'आध्यात्म एवं लेख',
        items: [
          { to: '/aanmeegam', label: 'आध्यात्म एवं व्रत मार्गदर्शिका' },
          { to: '/blog', label: 'आध्यात्मिक लेख' },
          { to: '/videos', label: 'वीडियो' },
        ],
      },
      {
        id: 'services',
        heading: 'ज्योतिष सेवाएँ',
        items: [
          { to: '/thirumana-porutham', label: 'कुंडली मिलान (विवाह)' },
          { to: '/pricing', label: 'सेवाएँ एवं शुल्क' },
        ],
      },
      {
        id: 'about',
        heading: 'परिचय एवं संपर्क',
        items: [
          { to: '/about', label: 'हमारे बारे में' },
          { to: '/contact', label: 'संपर्क करें' },
        ],
      },
    ],
  },
  te: {
    triggerLabel: 'ఉపయోగకర లింకులు',
    ariaLabel: 'ఉపయోగకర లింకుల జాబితా',
    groups: [
      {
        id: 'peyarchi',
        heading: 'గ్రహ గోచారాలు',
        items: [
          { to: '/guru-peyarchi-2027', label: 'గురు గోచారం 2027', badge: '2027' },
          { to: '/rahu-ketu-peyarchi-2026-2028', label: 'రాహు కేతు గోచారం 2026–2028' },
          { to: '/sani-peyarchi-2027-2028', label: 'శని గోచారం 2027–2028' },
        ],
      },
      {
        id: 'rasi',
        heading: 'రాశి ఫలాలు',
        items: [
          { to: '/rasi-palan-2027', label: '2027 వార్షిక రాశి ఫలాలు' },
          { to: '/rasi-palan/vara-palan', label: 'వార రాశి ఫలాలు' },
          { to: '/rasi-palan/matha-palan', label: 'మాస రాశి ఫలాలు' },
        ],
      },
      {
        id: 'spiritual',
        heading: 'ఆధ్యాత్మికం & వ్యాసాలు',
        items: [
          { to: '/aanmeegam', label: 'ఆధ్యాత్మికం & వ్రతాలు' },
          { to: '/blog', label: 'ఆధ్యాత్మిక వ్యాసాలు' },
          { to: '/videos', label: 'వీడియోలు' },
        ],
      },
      {
        id: 'services',
        heading: 'జ్యోతిష్య సేవలు',
        items: [
          { to: '/thirumana-porutham', label: 'వివాహ పొంతన' },
          { to: '/pricing', label: 'సేవలు & ధరలు' },
        ],
      },
      {
        id: 'about',
        heading: 'సమాచారం & సంప్రదింపు',
        items: [
          { to: '/about', label: 'మా గురించి' },
          { to: '/contact', label: 'సంప్రదించండి' },
        ],
      },
    ],
  },
  ml: {
    triggerLabel: 'പ്രധാന ലിങ്കുകൾ',
    ariaLabel: 'പ്രധാന ലിങ്കുകളുടെ പട്ടിക',
    groups: [
      {
        id: 'peyarchi',
        heading: 'ഗ്രഹ മാറ്റങ്ങൾ',
        items: [
          { to: '/guru-peyarchi-2027', label: 'വ്യാഴ മാറ്റം 2027', badge: '2027' },
          { to: '/rahu-ketu-peyarchi-2026-2028', label: 'രാഹു കേതു മാറ്റം 2026–2028' },
          { to: '/sani-peyarchi-2027-2028', label: 'ശനി മാറ്റം 2027–2028' },
        ],
      },
      {
        id: 'rasi',
        heading: 'രാശിഫലം',
        items: [
          { to: '/rasi-palan-2027', label: '2027 വാർഷിക രാശിഫലം' },
          { to: '/rasi-palan/vara-palan', label: 'വാരഫലം' },
          { to: '/rasi-palan/matha-palan', label: 'മാസഫലം' },
        ],
      },
      {
        id: 'spiritual',
        heading: 'ആധ്യാത്മികം & ലേഖനങ്ങൾ',
        items: [
          { to: '/aanmeegam', label: 'ആധ്യാത്മികം & വ്രതങ്ങൾ' },
          { to: '/blog', label: 'ലേഖനങ്ങൾ' },
          { to: '/videos', label: 'വീഡിയോകൾ' },
        ],
      },
      {
        id: 'services',
        heading: 'ജ്യോതിഷ സേവനങ്ങൾ',
        items: [
          { to: '/thirumana-porutham', label: 'വിവാഹ പൊരുത്തം' },
          { to: '/pricing', label: 'സേവനങ്ങളും നിരക്കുകളും' },
        ],
      },
      {
        id: 'about',
        heading: 'വിവരങ്ങളും ബന്ധപ്പെടലും',
        items: [
          { to: '/about', label: 'ഞങ്ങളെക്കുറിച്ച്' },
          { to: '/contact', label: 'ബന്ധപ്പെടുക' },
        ],
      },
    ],
  },
  kn: {
    triggerLabel: 'ಉಪಯುಕ್ತ ಲಿಂಕ್‌ಗಳು',
    ariaLabel: 'ಉಪಯುಕ್ತ ಲಿಂಕ್‌ಗಳ ಪಟ್ಟಿ',
    groups: [
      {
        id: 'peyarchi',
        heading: 'ಗ್ರಹ ಗೋಚಾರಗಳು',
        items: [
          { to: '/guru-peyarchi-2027', label: 'ಗುರು ಗೋಚಾರ 2027', badge: '2027' },
          { to: '/rahu-ketu-peyarchi-2026-2028', label: 'ರಾಹು ಕೇತು ಗೋಚಾರ 2026–2028' },
          { to: '/sani-peyarchi-2027-2028', label: 'ಶನಿ ಗೋಚಾರ 2027–2028' },
        ],
      },
      {
        id: 'rasi',
        heading: 'ರಾಶಿ ಭವಿಷ್ಯ',
        items: [
          { to: '/rasi-palan-2027', label: '2027 ವಾರ್ಷಿಕ ರಾಶಿ ಭವಿಷ್ಯ' },
          { to: '/rasi-palan/vara-palan', label: 'ವಾರದ ರಾಶಿ ಭವಿಷ್ಯ' },
          { to: '/rasi-palan/matha-palan', label: 'ಮಾಸಿಕ ರಾಶಿ ಭವಿಷ್ಯ' },
        ],
      },
      {
        id: 'spiritual',
        heading: 'ಆಧ್ಯಾತ್ಮ & ಲೇಖನಗಳು',
        items: [
          { to: '/aanmeegam', label: 'ಆಧ್ಯಾತ್ಮ & ವ್ರತ ಮಾರ್ಗದರ್ಶಿ' },
          { to: '/blog', label: 'ಆಧ್ಯಾತ್ಮಿಕ ಲೇಖನಗಳು' },
          { to: '/videos', label: 'ವೀಡಿಯೊಗಳು' },
        ],
      },
      {
        id: 'services',
        heading: 'ಜ್ಯೋತಿಷ್ಯ ಸೇವೆಗಳು',
        items: [
          { to: '/thirumana-porutham', label: 'ವಿವಾಹ ಹೊಂದಾಣಿಕೆ' },
          { to: '/pricing', label: 'ಸೇವೆಗಳು & ದರಗಳು' },
        ],
      },
      {
        id: 'about',
        heading: 'ಮಾಹಿತಿ & ಸಂಪರ್ಕ',
        items: [
          { to: '/about', label: 'ನಮ್ಮ ಬಗ್ಗೆ' },
          { to: '/contact', label: 'ಸಂಪರ್ಕಿಸಿ' },
        ],
      },
    ],
  },
  mr: {
    triggerLabel: 'उपयुक्त दुवे',
    ariaLabel: 'उपयुक्त दुव्यांची यादी',
    groups: [
      {
        id: 'peyarchi',
        heading: 'ग्रह गोचर',
        items: [
          { to: '/guru-peyarchi-2027', label: 'गुरू गोचर 2027', badge: '2027' },
          { to: '/rahu-ketu-peyarchi-2026-2028', label: 'राहू केतू गोचर 2026–2028' },
          { to: '/sani-peyarchi-2027-2028', label: 'शनी गोचर 2027–2028' },
        ],
      },
      {
        id: 'rasi',
        heading: 'राशीभविष्य',
        items: [
          { to: '/rasi-palan-2027', label: 'वार्षिक राशीभविष्य 2027' },
          { to: '/rasi-palan/vara-palan', label: 'साप्ताहिक राशीभविष्य' },
          { to: '/rasi-palan/matha-palan', label: 'मासिक राशीभविष्य' },
        ],
      },
      {
        id: 'spiritual',
        heading: 'आध्यात्म व लेख',
        items: [
          { to: '/aanmeegam', label: 'आध्यात्म आणि व्रतवैकल्ये' },
          { to: '/blog', label: 'आध्यात्मिक लेख' },
          { to: '/videos', label: 'व्हिडिओ' },
        ],
      },
      {
        id: 'services',
        heading: 'ज्योतिष सेवा',
        items: [
          { to: '/thirumana-porutham', label: 'विवाह गुणमिलन' },
          { to: '/pricing', label: 'सेवा आणि शुल्क' },
        ],
      },
      {
        id: 'about',
        heading: 'माहिती व संपर्क',
        items: [
          { to: '/about', label: 'आमच्याबद्दल' },
          { to: '/contact', label: 'संपर्क साधा' },
        ],
      },
    ],
  },
  bn: {
    triggerLabel: 'প্রয়োজনীয় লিংক',
    ariaLabel: 'প্রয়োজনীয় লিংকের তালিকা',
    groups: [
      {
        id: 'peyarchi',
        heading: 'গ্রহ গোচর',
        items: [
          { to: '/guru-peyarchi-2027', label: 'বৃহস্পতি গোচর ২০২৭', badge: '2027' },
          { to: '/rahu-ketu-peyarchi-2026-2028', label: 'রাহু কেতু গোচর ২০২৬–২০২৮' },
          { to: '/sani-peyarchi-2027-2028', label: 'শনি গোচর ২০২৭–২০২৮' },
        ],
      },
      {
        id: 'rasi',
        heading: 'রাশিফল',
        items: [
          { to: '/rasi-palan-2027', label: 'বার্ষিক রাশিফল ২০২৭' },
          { to: '/rasi-palan/vara-palan', label: 'সাপ্তাহিক রাশিফল' },
          { to: '/rasi-palan/matha-palan', label: 'মাসিক রাশিফল' },
        ],
      },
      {
        id: 'spiritual',
        heading: 'আধ্যাত্মিকতা ও প্রবন্ধ',
        items: [
          { to: '/aanmeegam', label: 'আধ্যাত্মিকতা ও ব্রত নির্দেশিকা' },
          { to: '/blog', label: 'আধ্যাত্মিক প্রবন্ধ' },
          { to: '/videos', label: 'ভিডিও' },
        ],
      },
      {
        id: 'services',
        heading: 'জ্যোতিষ পরিষেবা',
        items: [
          { to: '/thirumana-porutham', label: 'বিবাহ যোটক বিচার' },
          { to: '/pricing', label: 'পরিষেবা ও ফি' },
        ],
      },
      {
        id: 'about',
        heading: 'তথ্য ও যোগাযোগ',
        items: [
          { to: '/about', label: 'আমাদের সম্পর্কে' },
          { to: '/contact', label: 'যোগাযোগ করুন' },
        ],
      },
    ],
  },
  gu: {
    triggerLabel: 'ઉપયોગી લિંક્સ',
    ariaLabel: 'ઉપયોગી લિંક્સની યાદી',
    groups: [
      {
        id: 'peyarchi',
        heading: 'ગ્રહ ગોચર',
        items: [
          { to: '/guru-peyarchi-2027', label: 'ગુરુ ગોચર 2027', badge: '2027' },
          { to: '/rahu-ketu-peyarchi-2026-2028', label: 'રાહુ કેતુ ગોચર 2026–2028' },
          { to: '/sani-peyarchi-2027-2028', label: 'શનિ ગોચર 2027–2028' },
        ],
      },
      {
        id: 'rasi',
        heading: 'રાશિફળ',
        items: [
          { to: '/rasi-palan-2027', label: 'વાર્ષિક રાશિફળ 2027' },
          { to: '/rasi-palan/vara-palan', label: 'સાપ્તાહિક રાશિફળ' },
          { to: '/rasi-palan/matha-palan', label: 'માસિક રાશિફળ' },
        ],
      },
      {
        id: 'spiritual',
        heading: 'આધ્યાત્મ અને લેખો',
        items: [
          { to: '/aanmeegam', label: 'આધ્યાત્મ અને વ્રત માર્ગદર્શિકા' },
          { to: '/blog', label: 'આધ્યાત્મિક લેખો' },
          { to: '/videos', label: 'વીડિયો' },
        ],
      },
      {
        id: 'services',
        heading: 'જ્યોતિષ સેવાઓ',
        items: [
          { to: '/thirumana-porutham', label: 'વિવાહ ગુણમિલન' },
          { to: '/pricing', label: 'સેવાઓ અને ફી' },
        ],
      },
      {
        id: 'about',
        heading: 'માહિતી અને સંપર્ક',
        items: [
          { to: '/about', label: 'અમારા વિશે' },
          { to: '/contact', label: 'સંપર્ક કરો' },
        ],
      },
    ],
  },
}

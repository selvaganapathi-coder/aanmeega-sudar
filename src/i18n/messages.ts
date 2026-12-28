import { LANGS, type Lang } from './languages.ts'

/** UI copy for navigation, hero, horoscope, jathagam, services, FAQ chrome and footer. */
export interface Messages {
  navHome: string
  navRasi: string
  navPanchangam: string
  navCalendar: string
  navBlog: string
  navVideos: string
  navConsult: string
  navAi: string
  navContact: string
  navServices: string
  book: string
  bookWa: string
  openMenu: string
  closeMenu: string
  close: string
  backToTop: string
  waConsult: string
  language: string
  chooseLanguage: string
  footerPages: string
  footerPolicies: string
  footerNote: string
  footerDisclaimer: string
  ownerLabel: string
  byBusiness: string
  whatsappPhone: string
  email: string
  sampleBanner: string
  sampleTag: string
  loading: string
  heroKicker: string
  heroLead: string
  heroCtaRasi: string
  heroCtaConsult: string
  heroCtaJathagam: string
  quote: string
  quoteSub: string
  pillPanchangam: string
  pillRasi: string
  pillConsult: string
  panchangamKicker: string
  tithi: string
  nakshatra: string
  rahuKalam: string
  nallaNeram: string
  panchangamSoon: string
  rasiSectionTitle: string
  rasiSectionLead: string
  periodDaily: string
  periodWeekly: string
  periodMonthly: string
  periodDailyHeading: string
  periodWeeklyHeading: string
  periodMonthlyHeading: string
  periodLeadDaily: string
  periodLeadWeekly: string
  periodLeadMonthly: string
  blogsTitle: string
  blogsAll: string
  videosTitle: string
  videosLead: string
  consultTitle: string
  consultLead: string
  servicesAll: string
  aboutKicker: string
  aboutLead: string
  aboutMore: string
  trustOnline: string
  trustReply: string
  trustMatch: string
  aboutBody: string
  aboutHlReport: string
  aboutHlMatch: string
  aboutHlLang: string
  aboutHlWa: string
  followUs: string
  youtubeChannel: string
  readMore: string
  readTimeMin: string
  rasiPalanTitle: string
  rasiPalanLead: string
  chooseRasi: string
  palanSoon: string
  luckyNumber: string
  luckyColour: string
  luckyDirection: string
  copyLink: string
  copied: string
  prevRasi: string
  nextRasi: string
  otherPeriods: string
  shareImageCard: string
  shareWhatsApp: string
  shareInstagram: string
  shareFacebook: string
  shareFailed: string
  shareIgHint: string
  blogsLead: string
  blogsSoon: string
  articleTamilOnly: string
  videosSoon: string
  consultPageTitle: string
  consultPageLead: string
  priceTitle: string
  priceLead: string
  aboutTitle: string
  contactTitle: string
  contactLead: string
  sendMessage: string
  name: string
  phone: string
  message: string
  sendWa: string
  sendEmail: string
  formNote: string
  nameMessageRequired: string
  notFoundTitle: string
  notFoundLead: string
  goHome: string
  jathagamTitle: string
  jathagamLead: string
  jathagamReady: string
  birthDetails: string
  genderM: string
  genderF: string
  birthDate: string
  birthTime: string
  birthPlace: string
  computeChart: string
  cancel: string
  aiConsultTitle: string
  aiConsultLead: string
  freeChat: string
  askAi: string
  lagna: string
  rasi: string
  dasaBhukti: string
  rasiChart: string
  navamsa: string
  planets: string
  planet: string
  degree: string
  house: string
  strength: string
  vimshottari: string
  transitsToday: string
  generalPalan: string
  downloadPdf: string
  edit: string
  newPerson: string
  plans: string
  services: string
  account: string
  questionPlaceholder: string
  send: string
  greetingAi: string
  tapOne: string
  aiDisclaimer: string
  analysing: string
  faqTitle: string
  relatedLinks: string
  linkHome: string
  linkJathagam: string
  linkRasi: string
  linkAi: string
  linkServices: string
  seoLanding: string
  allRasis: string
  atAGlance: string
  downloadCard: string
  founderAstrologer: string
  interiorTrust: string
  yamagandam: string
  mostPopular: string
  sendBirthDetails: string
  categoryBreakdown: string
  catHealth: string
  catMoney: string
  catRelationship: string
  catCareer: string
  catEducation: string
  catRemedy: string
  ratingAria: string
  chandrashtamam: string
  chandrashtamamDays: string
  chandrashtamamHint: string
}

type Pack = Record<keyof Messages, string>

const ta: Pack = {
  navHome: 'முகப்பு', navRasi: 'ராசி பலன்', navPanchangam: 'பஞ்சாங்கம்', navCalendar: 'தமிழ் காலண்டர்', navBlog: 'கட்டுரைகள்', navVideos: 'வீடியோக்கள்', navConsult: 'ஆலோசனை', navAi: 'ஜாதகம்', navContact: 'தொடர்பு', navServices: 'சேவைகள் & கட்டணம்',
  book: 'முன்பதிவு', bookWa: 'வாட்ஸ்அப்பில் முன்பதிவு', openMenu: 'மெனு', closeMenu: 'மெனுவை மூடு', close: 'மூடு', backToTop: 'மேலே செல்', waConsult: 'வாட்ஸ்அப் ஆலோசனை', language: 'மொழி', chooseLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
  footerPages: 'பக்கங்கள்', footerPolicies: 'கொள்கைகள்', footerNote: 'குறிப்பு', footerDisclaimer: 'ஜோதிட வழிகாட்டல் ஆலோசனை மட்டுமே; மருத்துவ, சட்ட அல்லது நிதி ஆலோசனை அல்ல.', ownerLabel: 'உரிமையாளர்', byBusiness: 'வழங்கும்', whatsappPhone: 'வாட்ஸ்அப் / தொலைபேசி', email: 'மின்னஞ்சல்',
  sampleBanner: 'மாதிரி உள்ளடக்கம்', sampleTag: 'மாதிரி', loading: 'ஏற்றுகிறது…',
  heroKicker: 'மோக்ஷிதா ஜோதிடம் வழங்கும்', heroLead: 'ஜாதகம், இன்றைய ராசி பலன், பஞ்சாங்கம் மற்றும் ஜாதக ஆலோசனை — தமிழில், தெளிவாக.', heroCtaRasi: 'இன்றைய ராசி பலன்', heroCtaConsult: 'ஆலோசனை பெறுக', heroCtaJathagam: 'ஜாதக அறிக்கை',
  quote: '“தீபம் போல் ஒளிரட்டும் உங்கள் வாழ்க்கை — நம்பிக்கையுடன் ஒவ்வொரு நாளும்.”', quoteSub: 'தெளிவான தமிழ் ஜோதிட வழிகாட்டல் · Aanmeega Sudar by Mokshitha Jothidam',
  pillPanchangam: 'இன்றைய பஞ்சாங்கம்', pillRasi: '12 ராசி பலன்கள்', pillConsult: 'நேரடி ஆலோசனை',
  panchangamKicker: 'இன்றைய பஞ்சாங்கம்', tithi: 'திதி', nakshatra: 'நட்சத்திரம்', rahuKalam: 'ராகு காலம்', nallaNeram: 'நல்ல நேரம்', panchangamSoon: 'இன்றைய பஞ்சாங்கம் விரைவில் பதிவேற்றப்படும்.',
  rasiSectionTitle: 'ராசி பலன்', rasiSectionLead: 'மேஷம் முதல் மீனம் வரை — உங்கள் ராசியைத் தொட்டு முழு பலனைப் படிக்கவும்.',
  periodDaily: 'தினசரி', periodWeekly: 'வார', periodMonthly: 'மாத', periodDailyHeading: 'தினசரி பலன்', periodWeeklyHeading: 'வார பலன்', periodMonthlyHeading: 'மாத பலன்',
  periodLeadDaily: 'இன்றைய', periodLeadWeekly: 'இந்த வார', periodLeadMonthly: 'இந்த மாத',
  blogsTitle: 'சமீபத்திய கட்டுரைகள்', blogsAll: 'அனைத்து கட்டுரைகளும்', videosTitle: 'வீடியோக்கள்', videosLead: 'எங்கள் YouTube சேனலிலிருந்து சமீபத்திய வீடியோக்கள்.',
  consultTitle: 'ஆலோசனை', consultLead: 'அனைத்து சேவைகளும் ஆன்லைனில்.', servicesAll: 'அனைத்து சேவைகளும் கட்டணமும்',
  aboutKicker: 'எங்களைப் பற்றி', aboutLead: 'ஆன்மீகச் சுடர் என்பது மோக்ஷிதா ஜோதிடம் (Mokshitha Jothidam) வழங்கும் ஜோதிட இணையதளம். உரிமையாளர்: செல்வகணபதி.', aboutMore: 'மேலும் அறிய',
  trustOnline: '100% ஆன்லைன் அறிக்கைகள்', trustReply: '2 மணி நேரத்தில் பதில்', trustMatch: '10 பொருத்தம் & முழு ஜாதகம்',
  readMore: 'மேலும் படிக்க', readTimeMin: 'நிமிடம்', rasiPalanTitle: 'ராசி பலன்', rasiPalanLead: 'மேஷம் முதல் மீனம் வரை — ஒரு ராசியைத் தேர்ந்தெடுக்கவும். தினசரி, வார, மாத பலன்களை இங்கே படிக்கலாம்.',
  chooseRasi: 'ராசி தேர்வு', palanSoon: 'இந்தக் காலத்திற்கான பலன் விரைவில் பதிவேற்றப்படும்.', luckyNumber: 'அதிர்ஷ்ட எண்', luckyColour: 'அதிர்ஷ்ட நிறம்', luckyDirection: 'அதிர்ஷ்ட திசை', copyLink: 'இணைப்பை நகலெடு', copied: 'நகலெடுக்கப்பட்டது',
  prevRasi: 'முந்தைய ராசி', nextRasi: 'அடுத்த ராசி', otherPeriods: 'மற்ற கால பலன்கள்', shareImageCard: 'பட அட்டையுடன் பகிர்க', shareWhatsApp: 'வாட்ஸ்அப்', shareInstagram: 'Instagram', shareFacebook: 'Facebook', shareFailed: 'பகிர முடியவில்லை. மீண்டும் முயற்சிக்கவும்.', shareIgHint: 'படம் பதிவிறக்கப்பட்டது — Instagram-இல் பதிவிடவும்.',
  blogsLead: 'ஆன்மீகம், கோயில், பூஜை, நவக்கிரகம் மற்றும் பரிகாரம் பற்றிய கட்டுரைகள்.', blogsSoon: 'கட்டுரைகள் விரைவில்.', articleTamilOnly: 'இந்தக் கட்டுரை இப்போது தமிழில் மட்டும் உள்ளது.', videosSoon: 'வீடியோக்கள் விரைவில்.',
  consultPageTitle: 'ஜோதிட ஆலோசனை', consultPageLead: 'அனைத்துச் சேவைகளும் ஆன்லைனில்.', priceTitle: 'சேவைகள் & கட்டணம்', priceLead: 'அனைத்துச் சேவைகளும் ஆன்லைனில்; விலை இந்திய ரூபாயில்.',
  aboutTitle: 'எங்களைப் பற்றி', contactTitle: 'தொடர்பு கொள்ள', contactLead: 'வாட்ஸ்அப், மின்னஞ்சல் அல்லது படிவம் மூலம் தொடர்பு கொள்ளுங்கள்.',
  sendMessage: 'செய்தி அனுப்புக', name: 'பெயர்', phone: 'தொலைபேசி', message: 'செய்தி', sendWa: 'வாட்ஸ்அப்பில் அனுப்பு', sendEmail: 'மின்னஞ்சலில் அனுப்பு', formNote: 'இந்தப் படிவம் உங்கள் வாட்ஸ்அப் அல்லது மின்னஞ்சல் செயலியைத் திறக்கும்.',
  nameMessageRequired: 'பெயரும் செய்தியும் தேவை.', notFoundTitle: 'பக்கம் கிடைக்கவில்லை', notFoundLead: 'நீங்கள் தேடிய பக்கம் இல்லை அல்லது நகர்த்தப்பட்டுள்ளது.', goHome: 'முகப்புக்குச் செல்',
  jathagamTitle: 'ஜாதகம் பார்க்க – ஜாதக அறிக்கை', jathagamLead: 'பிறந்த தேதி, நேரம், ஊர் அனுப்பி முழு ஜாதக அறிக்கை பெறுங்கள். மோக்ஷிதா ஜோதிடம் ஆன்லைனில் தயாரிக்கும்.', jathagamReady: 'உங்கள் ஜாதகம் · ஜாதக ஆலோசனை',
  birthDetails: 'பிறப்பு விவரங்கள்', genderM: 'ஆண்', genderF: 'பெண்', birthDate: 'பிறந்த தேதி', birthTime: 'பிறந்த நேரம்', birthPlace: 'பிறந்த ஊர்', computeChart: 'ஜாதகம் கணி', cancel: 'ரத்து',
  aiConsultTitle: 'ஜாதக ஆலோசனை', aiConsultLead: 'உங்கள் ஜாதகத்தைப் பார்த்து ஜாதகம் உங்கள் மொழியில் பதில் சொல்லும்.', freeChat: '1 இலவச அரட்டை · கட்டணம் இல்லை', askAi: 'Jathagam ஜோதிடரிடம் கேளுங்கள்',
  lagna: 'லக்னம்', rasi: 'ராசி', dasaBhukti: 'நடப்பு தசை / புக்தி', rasiChart: 'ராசி கட்டம்', navamsa: 'நவாம்சம்', planets: 'கிரக நிலைகள்', planet: 'கிரகம்', degree: 'பாகை', house: 'பாவம்', strength: 'பலம்',
  vimshottari: 'விம்சோத்தரி தசா புக்தி', transitsToday: 'இன்றைய கோசாரம்', generalPalan: 'பொதுப் பலன்', downloadPdf: 'ஜாதக PDF', edit: 'திருத்து', newPerson: 'புதிய நபர்',
  plans: 'சந்தா திட்டங்கள்', services: 'சேவைகள்', account: 'என் கணக்கு', questionPlaceholder: 'உங்கள் கேள்வியை எழுதுங்கள்…', send: 'அனுப்பு',
  greetingAi: 'வணக்கம்! நான் மோக்ஷிதா ஜோதிடம் ஜாதகம். உங்கள் ஜாதகத்தைப் பற்றி என்ன கேட்க விரும்புகிறீர்கள்?', tapOne: 'இவற்றில் ஒன்றைத் தொடுங்கள்:', aiDisclaimer: 'ஜோதிட பதில்கள் ஜோதிட வழிகாட்டல் மட்டுமே — உத்தரவாதம் அல்ல.', analysing: 'ஜாதகத்தை ஆராய்கிறேன்…',
  faqTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்', relatedLinks: 'தொடர்புடைய பக்கங்கள்', linkHome: 'முகப்பு', linkJathagam: 'ஜாதகம் / ஜாதக அறிக்கை', linkRasi: 'இன்றைய ராசி பலன்', linkAi: 'ஆலோசனை', linkServices: 'சேவைகள்',
  seoLanding: 'ஆன்மீகச் சுடர் · Aanmeega Sudar — மோக்ஷிதா ஜோதிடம் (Mokshitha Jothidam), உரிமையாளர் செல்வகணபதி. ஜாதகம், ராசி பலன், பஞ்சாங்கம் மற்றும் ஜாதக ஆலோசனை.',
  allRasis: '12 ராசிகள்', atAGlance: 'ஒரு பார்வையில்', downloadCard: 'அட்டையைப் பதிவிறக்கு', founderAstrologer: 'நிறுவனர் & ஜோதிடர்', interiorTrust: '100% ஆன்லைன் · வெளிப்படையான இந்திய ரூபாய் கட்டணம் · செல்வகணபதியின் நேரடி வழிகாட்டல்', yamagandam: 'எமகண்டம்', mostPopular: 'அதிகம் தேர்வு', sendBirthDetails: 'பிறப்பு விவரங்களை அனுப்புக',
  aboutBody: 'செல்வகணபதி வழிநடத்தும் மோக்ஷிதா ஜோதிடம், பாரம்பரிய வேத ஜோதிடத்தை எளிய, தெளிவான முறையில் ஆன்லைனில் வழங்குகிறது. ஜாதகம், 10 பொருத்தத் திருமணப் பொருத்தம், தினசரி பஞ்சாங்கம் மற்றும் ராசி பலன் — இந்தியா முழுவதும் உள்ள குடும்பங்களுக்காக.', aboutHlReport: 'தனிப்பயன் ஜாதக அறிக்கை · ₹200', aboutHlMatch: '10 பொருத்தத் திருமணப் பொருத்தம் · ₹400', aboutHlLang: '9 இந்திய மொழிகளில் தெளிவான வழிகாட்டல்', aboutHlWa: 'நேரடி வாட்ஸ்அப் ஆதரவு', followUs: 'எங்களைப் பின்தொடருங்கள்', youtubeChannel: 'YouTube சேனலைப் பார்க்க',
  categoryBreakdown: 'வகை வாரியான பலன்', catHealth: 'ஆரோக்கியம்', catMoney: 'பணம் / நிதி', catRelationship: 'உறவு / குடும்பம்', catCareer: 'தொழில் / வேலை', catEducation: 'கல்வி', catRemedy: 'ஆன்மீகப் பரிகாரம்', ratingAria: 'மதிப்பீடு {n} / 5', chandrashtamam: 'சந்திராஷ்டமம்', chandrashtamamDays: 'சந்திராஷ்டம நாட்கள்', chandrashtamamHint: 'இந்தக் காலத்தில் சந்திராஷ்டமம் உள்ளது. பயணம் மற்றும் முக்கிய முடிவுகளில் கவனம் தேவை.',
}

const en: Pack = {
  navHome: 'Home', navRasi: 'Horoscope', navPanchangam: 'Panchang', navCalendar: 'Tamil Calendar', navBlog: 'Articles', navVideos: 'Videos', navConsult: 'Consultation', navAi: 'Kundli', navContact: 'Contact', navServices: 'Services & Pricing',
  book: 'Book', bookWa: 'Book on WhatsApp', openMenu: 'Open menu', closeMenu: 'Close menu', close: 'Close', backToTop: 'Back to top', waConsult: 'WhatsApp consultation', language: 'Language', chooseLanguage: 'Choose language',
  footerPages: 'Pages', footerPolicies: 'Policies', footerNote: 'Note', footerDisclaimer: 'Astrology guidance is advisory only; it is not medical, legal or financial advice.', ownerLabel: 'Owner', byBusiness: 'by', whatsappPhone: 'WhatsApp / phone', email: 'Email',
  sampleBanner: 'Sample content', sampleTag: 'Sample', loading: 'Loading…',
  heroKicker: 'by Mokshitha Jothidam', heroLead: 'Kundli, today horoscope, panchang and jathagam consultation — clear Vedic guidance for families across India.', heroCtaRasi: 'Today’s horoscope', heroCtaConsult: 'Get consultation', heroCtaJathagam: 'Kundli report',
  quote: '“May your life glow like the sacred lamp — with hope, every day.”', quoteSub: 'Clear Vedic astrology guidance · Aanmeega Sudar by Mokshitha Jothidam',
  pillPanchangam: 'Today’s panchang', pillRasi: '12 rashifal signs', pillConsult: 'Live consultation',
  panchangamKicker: 'Today’s panchang', tithi: 'Tithi', nakshatra: 'Nakshatra', rahuKalam: 'Rahu kalam', nallaNeram: 'Auspicious time', panchangamSoon: 'Today’s panchang will be published shortly.',
  rasiSectionTitle: 'Horoscope / Rashifal', rasiSectionLead: 'From Aries to Pisces — tap your sign to read the full forecast.',
  periodDaily: 'Daily', periodWeekly: 'Weekly', periodMonthly: 'Monthly', periodDailyHeading: 'Daily forecast', periodWeeklyHeading: 'Weekly forecast', periodMonthlyHeading: 'Monthly forecast',
  periodLeadDaily: 'Today’s', periodLeadWeekly: 'This week’s', periodLeadMonthly: 'This month’s',
  blogsTitle: 'Latest articles', blogsAll: 'All articles', videosTitle: 'Videos', videosLead: 'Recent videos from our YouTube channel.',
  consultTitle: 'Consultation', consultLead: 'Every service is online.', servicesAll: 'All services and prices',
  aboutKicker: 'About us', aboutLead: 'Aanmeega Sudar is the astrology website of Mokshitha Jothidam. Owner: Selvaganapathi.', aboutMore: 'Learn more',
  trustOnline: '100% online reports', trustReply: 'Reply within 2 hours', trustMatch: 'Marriage matching & full kundli',
  readMore: 'Read more', readTimeMin: 'min', rasiPalanTitle: 'Horoscope / Rashifal', rasiPalanLead: 'From Aries to Pisces — choose a sign. Read daily, weekly and monthly forecasts here.',
  chooseRasi: 'Choose a sign', palanSoon: 'The forecast for this period will be published shortly.', luckyNumber: 'Lucky number', luckyColour: 'Lucky colour', luckyDirection: 'Lucky direction', copyLink: 'Copy link', copied: 'Copied',
  prevRasi: 'Previous sign', nextRasi: 'Next sign', otherPeriods: 'Other periods', shareImageCard: 'Share image card', shareWhatsApp: 'WhatsApp', shareInstagram: 'Instagram', shareFacebook: 'Facebook', shareFailed: 'Could not share, please try again.', shareIgHint: 'Image downloaded — post it on Instagram.',
  blogsLead: 'Articles on spirituality, temples, puja, navagraha and remedies.', blogsSoon: 'Articles coming soon.', articleTamilOnly: 'This article is currently available in Tamil.', videosSoon: 'Videos coming soon.',
  consultPageTitle: 'Astrology consultation', consultPageLead: 'All consultations are online.', priceTitle: 'Services & Pricing', priceLead: 'All services are online; prices are in Indian Rupees (INR).',
  aboutTitle: 'About us', contactTitle: 'Contact us', contactLead: 'Reach us on WhatsApp, by email, or with the form below.',
  sendMessage: 'Send a message', name: 'Name', phone: 'Phone', message: 'Message', sendWa: 'Send on WhatsApp', sendEmail: 'Send by email', formNote: 'This form opens your WhatsApp or email app; the website does not store anything.',
  nameMessageRequired: 'Name and message are required.', notFoundTitle: 'Page not found', notFoundLead: 'The page you asked for is missing or has moved.', goHome: 'Go to home',
  jathagamTitle: 'Jathagam / Kundli report', jathagamLead: 'Send date, time and place of birth to receive a full jathagam / kundli report from Mokshitha Jothidam.', jathagamReady: 'Your kundli · jathagam consultation',
  birthDetails: 'Birth details', genderM: 'Male', genderF: 'Female', birthDate: 'Date of birth', birthTime: 'Time of birth', birthPlace: 'Place of birth', computeChart: 'Compute chart', cancel: 'Cancel',
  aiConsultTitle: 'jathagam consultation', aiConsultLead: 'The jathagam reads your chart and answers in your language.', freeChat: '1 free chat · no payment', askAi: 'Ask the jathagam',
  lagna: 'Lagna', rasi: 'Moon sign', dasaBhukti: 'Current dasa / bhukti', rasiChart: 'Rasi chart', navamsa: 'Navamsa', planets: 'Planetary positions', planet: 'Planet', degree: 'Degree', house: 'House', strength: 'Strength',
  vimshottari: 'Vimshottari dasa bhukti', transitsToday: 'Today’s transits', generalPalan: 'General reading', downloadPdf: 'Kundli PDF', edit: 'Edit', newPerson: 'New person',
  plans: 'Subscription plans', services: 'Services', account: 'My account', questionPlaceholder: 'Write your question…', send: 'Send',
  greetingAi: 'Hello! I am the Mokshitha Jothidam jathagam. What would you like to ask about your chart?', tapOne: 'Tap one of these:', aiDisclaimer: 'Astrology answers are astrology guidance only — not a guarantee.', analysing: 'Reading your chart…',
  faqTitle: 'Frequently asked questions', relatedLinks: 'Related pages', linkHome: 'Home', linkJathagam: 'Jathagam / kundli report', linkRasi: 'Today’s horoscope', linkAi: 'Consultation', linkServices: 'Services',
  seoLanding: 'Aanmeega Sudar by Mokshitha Jothidam, owner Selvaganapathi. Kundli, daily horoscope, panchang and jathagam consultation for India.',
  allRasis: 'All 12', atAGlance: 'At a glance', downloadCard: 'Download card', founderAstrologer: 'Founder & Astrologer', interiorTrust: '100% Online · Transparent INR Pricing · Direct Guidance by Selvaganapathi', yamagandam: 'Yamagandam', mostPopular: 'Most popular', sendBirthDetails: 'Send birth details',
  aboutBody: 'Mokshitha Jothidam, led by Selvaganapathi, brings traditional Vedic astrology online in a clear, simple way — horoscope (Jathagam) reports, 10-porutham marriage matching, the daily Panchangam and Rasi Palan — for families across India.', aboutHlReport: 'Personalised horoscope report · ₹200', aboutHlMatch: '10-porutham marriage matching · ₹400', aboutHlLang: 'Clear guidance in 9 Indian languages', aboutHlWa: 'Direct WhatsApp support', followUs: 'Follow us', youtubeChannel: 'Visit our YouTube channel',
  categoryBreakdown: 'Category-wise forecast', catHealth: 'Health', catMoney: 'Money / Finance', catRelationship: 'Relationship / Family', catCareer: 'Career / Work', catEducation: 'Education', catRemedy: 'Spiritual remedy (Pariharam)', ratingAria: 'Rating {n} of 5', chandrashtamam: 'Chandrashtamam', chandrashtamamDays: 'Chandrashtamam days', chandrashtamamHint: 'Chandrashtamam falls in this period. Take extra care with travel and important decisions.',
}

const hi: Pack = {
  navHome: 'होम', navRasi: 'राशिफल', navPanchangam: 'पंचांग', navCalendar: 'तमिल कैलेंडर', navBlog: 'लेख', navVideos: 'वीडियो', navConsult: 'परामर्श', navAi: 'कुंडली', navContact: 'संपर्क', navServices: 'सेवाएँ और शुल्क',
  book: 'बुक करें', bookWa: 'व्हाट्सऐप पर बुक करें', openMenu: 'मेनू खोलें', closeMenu: 'मेनू बंद करें', close: 'बंद करें', backToTop: 'ऊपर जाएँ', waConsult: 'व्हाट्सऐप परामर्श', language: 'भाषा', chooseLanguage: 'भाषा चुनें',
  footerPages: 'पृष्ठ', footerPolicies: 'नीतियाँ', footerNote: 'नोट', footerDisclaimer: 'ज्योतिष मार्गदर्शन केवल सलाह है; यह चिकित्सा, कानूनी या वित्तीय सलाह नहीं है।', ownerLabel: 'स्वामी', byBusiness: 'द्वारा', whatsappPhone: 'व्हाट्सऐप / फ़ोन', email: 'ईमेल',
  sampleBanner: 'नमूना सामग्री', sampleTag: 'नमूना', loading: 'लोड हो रहा है…',
  heroKicker: 'मोक्षिता ज्योतिषम द्वारा', heroLead: 'कुंडली, आज का राशिफल, पंचांग और कुंडली परामर्श — पूरे भारत के परिवारों के लिए स्पष्ट वैदिक मार्गदर्शन।', heroCtaRasi: 'आज का राशिफल', heroCtaConsult: 'परामर्श लें', heroCtaJathagam: 'कुंडली रिपोर्ट',
  quote: '“आपका जीवन दीप की तरह जगमगाए — हर दिन आशा के साथ।”', quoteSub: 'स्पष्ट वैदिक ज्योतिष मार्गदर्शन · Aanmeega Sudar by Mokshitha Jothidam',
  pillPanchangam: 'आज का पंचांग', pillRasi: '12 राशियों का फल', pillConsult: 'सीधा परामर्श',
  panchangamKicker: 'आज का पंचांग', tithi: 'तिथि', nakshatra: 'नक्षत्र', rahuKalam: 'राहु काल', nallaNeram: 'शुभ समय', panchangamSoon: 'आज का पंचांग शीघ्र प्रकाशित होगा।',
  rasiSectionTitle: 'राशिफल', rasiSectionLead: 'मेष से मीन तक — अपनी राशि चुनकर पूरा फल पढ़ें।',
  periodDaily: 'दैनिक', periodWeekly: 'साप्ताहिक', periodMonthly: 'मासिक', periodDailyHeading: 'दैनिक फल', periodWeeklyHeading: 'साप्ताहिक फल', periodMonthlyHeading: 'मासिक फल',
  periodLeadDaily: 'आज का', periodLeadWeekly: 'इस सप्ताह का', periodLeadMonthly: 'इस माह का',
  blogsTitle: 'नवीनतम लेख', blogsAll: 'सभी लेख', videosTitle: 'वीडियो', videosLead: 'हमारे यूट्यूब चैनल के नए वीडियो।',
  consultTitle: 'परामर्श', consultLead: 'सभी सेवाएँ ऑनलाइन हैं।', servicesAll: 'सभी सेवाएँ और शुल्क',
  aboutKicker: 'हमारे बारे में', aboutLead: 'Aanmeega Sudar, Mokshitha Jothidam की ज्योतिष वेबसाइट है। स्वामी: Selvaganapathi।', aboutMore: 'और जानें',
  trustOnline: '100% ऑनलाइन रिपोर्ट', trustReply: '2 घंटे में उत्तर', trustMatch: 'विवाह मिलान और पूरी कुंडली',
  readMore: 'और पढ़ें', readTimeMin: 'मिनट', rasiPalanTitle: 'राशिफल', rasiPalanLead: 'मेष से मीन तक — एक राशि चुनें। दैनिक, साप्ताहिक और मासिक फल यहाँ पढ़ें।',
  chooseRasi: 'राशि चुनें', palanSoon: 'इस अवधि का फल शीघ्र प्रकाशित होगा।', luckyNumber: 'शुभ अंक', luckyColour: 'शुभ रंग', luckyDirection: 'शुभ दिशा', copyLink: 'लिंक कॉपी करें', copied: 'कॉपी हो गया',
  prevRasi: 'पिछली राशि', nextRasi: 'अगली राशि', otherPeriods: 'अन्य अवधियाँ', shareImageCard: 'चित्र कार्ड साझा करें', shareWhatsApp: 'व्हाट्सऐप', shareInstagram: 'Instagram', shareFacebook: 'Facebook', shareFailed: 'साझा नहीं हो सका। फिर कोशिश करें।', shareIgHint: 'चित्र डाउनलोड हो गया — Instagram पर पोस्ट करें।',
  blogsLead: 'आध्यात्म, मंदिर, पूजा, नवग्रह और उपाय पर लेख।', blogsSoon: 'लेख शीघ्र आएँगे।', articleTamilOnly: 'यह लेख अभी तमिल में उपलब्ध है।', videosSoon: 'वीडियो शीघ्र आएँगे।',
  consultPageTitle: 'ज्योतिष परामर्श', consultPageLead: 'सभी परामर्श ऑनलाइन हैं।', priceTitle: 'सेवाएँ और शुल्क', priceLead: 'सभी सेवाएँ ऑनलाइन हैं; शुल्क भारतीय रुपये में हैं।',
  aboutTitle: 'हमारे बारे में', contactTitle: 'संपर्क करें', contactLead: 'व्हाट्सऐप, ईमेल या नीचे दिए फ़ॉर्म से संपर्क करें।',
  sendMessage: 'संदेश भेजें', name: 'नाम', phone: 'फ़ोन', message: 'संदेश', sendWa: 'व्हाट्सऐप पर भेजें', sendEmail: 'ईमेल से भेजें', formNote: 'यह फ़ॉर्म आपका व्हाट्सऐप या ईमेल ऐप खोलता है।',
  nameMessageRequired: 'नाम और संदेश आवश्यक हैं।', notFoundTitle: 'पृष्ठ नहीं मिला', notFoundLead: 'आप जिस पृष्ठ को खोज रहे हैं वह उपलब्ध नहीं है।', goHome: 'होम पर जाएँ',
  jathagamTitle: 'कुंडली रिपोर्ट', jathagamLead: 'जन्म तिथि, समय और स्थान भेजकर पूरी कुंडली रिपोर्ट प्राप्त करें।', jathagamReady: 'आपकी कुंडली · कुंडली परामर्श',
  birthDetails: 'जन्म विवरण', genderM: 'पुरुष', genderF: 'महिला', birthDate: 'जन्म तिथि', birthTime: 'जन्म समय', birthPlace: 'जन्म स्थान', computeChart: 'कुंडली बनाएँ', cancel: 'रद्द करें',
  aiConsultTitle: 'कुंडली परामर्श', aiConsultLead: 'कुंडली आपकी कुंडली देखकर आपकी भाषा में उत्तर देता है।', freeChat: '1 निःशुल्क चैट · कोई भुगतान नहीं', askAi: 'कुंडली से पूछें',
  lagna: 'लग्न', rasi: 'राशि', dasaBhukti: 'वर्तमान दशा / भुक्ति', rasiChart: 'राशि चक्र', navamsa: 'नवमांश', planets: 'ग्रह स्थिति', planet: 'ग्रह', degree: 'अंश', house: 'भाव', strength: 'बल',
  vimshottari: 'विंशोत्तरी दशा भुक्ति', transitsToday: 'आज का गोचर', generalPalan: 'सामान्य फल', downloadPdf: 'कुंडली PDF', edit: 'संपादित करें', newPerson: 'नया व्यक्ति',
  plans: 'सदस्यता योजनाएँ', services: 'सेवाएँ', account: 'मेरा खाता', questionPlaceholder: 'अपना प्रश्न लिखें…', send: 'भेजें',
  greetingAi: 'नमस्कार! मैं मोक्षिता ज्योतिषम का कुंडली हूँ। अपनी कुंडली के बारे में क्या पूछना चाहते हैं?', tapOne: 'इनमें से एक चुनें:', aiDisclaimer: 'Jathagam उत्तर केवल ज्योतिष मार्गदर्शन हैं — गारंटी नहीं।', analysing: 'आपकी कुंडली देख रहा हूँ…',
  faqTitle: 'अक्सर पूछे जाने वाले प्रश्न', relatedLinks: 'संबंधित पृष्ठ', linkHome: 'होम', linkJathagam: 'कुंडली रिपोर्ट', linkRasi: 'आज का राशिफल', linkAi: 'परामर्श', linkServices: 'सेवाएँ',
  seoLanding: 'Aanmeega Sudar, Mokshitha Jothidam द्वारा, स्वामी Selvaganapathi। कुंडली, आज का राशिफल, पंचांग और कुंडली परामर्श।',
  allRasis: 'सभी 12', atAGlance: 'एक नज़र में', downloadCard: 'कार्ड डाउनलोड करें', founderAstrologer: 'संस्थापक और ज्योतिषी', interiorTrust: '100% ऑनलाइन · पारदर्शी INR शुल्क · Selvaganapathi का सीधा मार्गदर्शन', yamagandam: 'यमगंड', mostPopular: 'सबसे लोकप्रिय', sendBirthDetails: 'जन्म विवरण भेजें',
  aboutBody: 'Selvaganapathi के नेतृत्व में Mokshitha Jothidam पारंपरिक वैदिक ज्योतिष को सरल और स्पष्ट रूप में ऑनलाइन प्रस्तुत करता है — जन्म कुंडली, 10 पोरुथम विवाह मिलान, दैनिक पंचांग और राशिफल — पूरे भारत के परिवारों के लिए।', aboutHlReport: 'व्यक्तिगत कुंडली रिपोर्ट · ₹200', aboutHlMatch: '10 पोरुथम विवाह मिलान · ₹400', aboutHlLang: '9 भारतीय भाषाओं में स्पष्ट मार्गदर्शन', aboutHlWa: 'सीधा WhatsApp सहयोग', followUs: 'हमें फ़ॉलो करें', youtubeChannel: 'हमारा YouTube चैनल देखें',
  categoryBreakdown: 'श्रेणीवार फल', catHealth: 'स्वास्थ्य', catMoney: 'धन / वित्त', catRelationship: 'संबंध / परिवार', catCareer: 'करियर / कार्य', catEducation: 'शिक्षा', catRemedy: 'आध्यात्मिक उपाय (परिहार)', ratingAria: 'रेटिंग {n} / 5', chandrashtamam: 'चंद्राष्टम', chandrashtamamDays: 'चंद्राष्टम दिन', chandrashtamamHint: 'इस अवधि में चंद्राष्टम है। यात्रा और महत्वपूर्ण निर्णयों में सावधानी रखें।',
}

const te: Pack = {
  navHome: 'హోమ్', navRasi: 'రాశి ఫలాలు', navPanchangam: 'పంచాంగం', navCalendar: 'తమిళ క్యాలెండర్', navBlog: 'వ్యాసాలు', navVideos: 'వీడియోలు', navConsult: 'సంప్రదింపు', navAi: 'జాతకం', navContact: 'సంప్రదించండి', navServices: 'సేవలు & ధరలు',
  book: 'బుక్ చేయండి', bookWa: 'వాట్సాప్‌లో బుక్ చేయండి', openMenu: 'మెనూ తెరవండి', closeMenu: 'మెనూ మూసివేయండి', close: 'మూసివేయి', backToTop: 'పైకి వెళ్ళండి', waConsult: 'వాట్సాప్ సంప్రదింపు', language: 'భాష', chooseLanguage: 'భాషను ఎంచుకోండి',
  footerPages: 'పేజీలు', footerPolicies: 'విధానాలు', footerNote: 'గమనిక', footerDisclaimer: 'జ్యోతిష మార్గదర్శకం సలహా మాత్రమే; ఇది వైద్య, న్యాయ లేదా ఆర్థిక సలహా కాదు.', ownerLabel: 'యజమాని', byBusiness: 'ద్వారా', whatsappPhone: 'వాట్సాప్ / ఫోన్', email: 'ఇమెయిల్',
  sampleBanner: 'నమూనా విషయం', sampleTag: 'నమూనా', loading: 'లోడ్ అవుతోంది…',
  heroKicker: 'మోక్షిత జ్యోతిడమ్ అందిస్తోంది', heroLead: 'జాతకం, నేటి రాశి ఫలం, పంచాంగం మరియు జాతక సంప్రదింపు — భారతదేశ కుటుంబాలకు స్పష్టమైన వైదిక మార్గదర్శకం.', heroCtaRasi: 'నేటి రాశి ఫలం', heroCtaConsult: 'సంప్రదింపు పొందండి', heroCtaJathagam: 'జాతక నివేదిక',
  quote: '“మీ జీవితం దీపంలా వెలగాలి — ప్రతి రోజూ ఆశతో.”', quoteSub: 'స్పష్టమైన వైదిక జ్యోతిష మార్గదర్శకం · Aanmeega Sudar by Mokshitha Jothidam',
  pillPanchangam: 'నేటి పంచాంగం', pillRasi: '12 రాశుల ఫలాలు', pillConsult: 'ప్రత్యక్ష సంప్రదింపు',
  panchangamKicker: 'నేటి పంచాంగం', tithi: 'తిథి', nakshatra: 'నక్షత్రం', rahuKalam: 'రాహు కాలం', nallaNeram: 'శుభ సమయం', panchangamSoon: 'నేటి పంచాంగం త్వరలో ప్రచురితమవుతుంది.',
  rasiSectionTitle: 'రాశి ఫలాలు', rasiSectionLead: 'మేషం నుంచి మీనం వరకు — మీ రాశిని తాకి పూర్తి ఫలం చదవండి.',
  periodDaily: 'రోజువారీ', periodWeekly: 'వారం', periodMonthly: 'నెల', periodDailyHeading: 'రోజువారీ ఫలం', periodWeeklyHeading: 'వార ఫలం', periodMonthlyHeading: 'నెల ఫలం',
  periodLeadDaily: 'నేటి', periodLeadWeekly: 'ఈ వారపు', periodLeadMonthly: 'ఈ నెల',
  blogsTitle: 'తాజా వ్యాసాలు', blogsAll: 'అన్ని వ్యాసాలు', videosTitle: 'వీడియోలు', videosLead: 'మా యూట్యూబ్ ఛానెల్ తాజా వీడియోలు.',
  consultTitle: 'సంప్రదింపు', consultLead: 'అన్ని సేవలు ఆన్‌లైన్‌లో.', servicesAll: 'అన్ని సేవలు మరియు ధరలు',
  aboutKicker: 'మా గురించి', aboutLead: 'Aanmeega Sudar అనేది Mokshitha Jothidam జ్యోతిష వెబ్‌సైట్. యజమాని: Selvaganapathi.', aboutMore: 'మరింత తెలుసుకోండి',
  trustOnline: '100% ఆన్‌లైన్ నివేదికలు', trustReply: '2 గంటల్లో సమాధానం', trustMatch: 'వివాహ పొంతన & పూర్తి జాతకం',
  readMore: 'ఇంకా చదవండి', readTimeMin: 'నిమి.', rasiPalanTitle: 'రాశి ఫలాలు', rasiPalanLead: 'మేషం నుంచి మీనం వరకు — ఒక రాశిని ఎంచుకోండి. రోజువారీ, వార, నెల ఫలాలు ఇక్కడ చదవండి.',
  chooseRasi: 'రాశి ఎంపిక', palanSoon: 'ఈ కాలానికి ఫలం త్వరలో ప్రచురితమవుతుంది.', luckyNumber: 'అదృష్ట సంఖ్య', luckyColour: 'అదృష్ట రంగు', luckyDirection: 'అదృష్ట దిశ', copyLink: 'లింక్ కాపీ చేయండి', copied: 'కాపీ అయింది',
  prevRasi: 'మునుపటి రాశి', nextRasi: 'తదుపరి రాశి', otherPeriods: 'ఇతర కాలాలు', shareImageCard: 'చిత్ర కార్డుతో పంచుకోండి', shareWhatsApp: 'వాట్సాప్', shareInstagram: 'Instagram', shareFacebook: 'Facebook', shareFailed: 'పంచుకోలేకపోయాం. మళ్లీ ప్రయత్నించండి.', shareIgHint: 'చిత్రం డౌన్‌లోడ్ అయింది — Instagramలో పోస్ట్ చేయండి.',
  blogsLead: 'ఆధ్యాత్మికత, ఆలయం, పూజ, నవగ్రహం మరియు పరిహారాలపై వ్యాసాలు.', blogsSoon: 'వ్యాసాలు త్వరలో.', articleTamilOnly: 'ఈ వ్యాసం ప్రస్తుతం తమిళంలో మాత్రమే అందుబాటులో ఉంది.', videosSoon: 'వీడియోలు త్వరలో.',
  consultPageTitle: 'జ్యోతిష సంప్రదింపు', consultPageLead: 'అన్ని సంప్రదింపులు ఆన్‌లైన్‌లో.', priceTitle: 'సేవలు & ధరలు', priceLead: 'అన్ని సేవలు ఆన్‌లైన్‌లో; ధరలు భారతీయ రూపాయల్లో.',
  aboutTitle: 'మా గురించి', contactTitle: 'సంప్రదించండి', contactLead: 'వాట్సాప్, ఇమెయిల్ లేదా క్రింది ఫారమ్ ద్వారా సంప్రదించండి.',
  sendMessage: 'సందేశం పంపండి', name: 'పేరు', phone: 'ఫోన్', message: 'సందేశం', sendWa: 'వాట్సాప్‌లో పంపండి', sendEmail: 'ఇమెయిల్‌లో పంపండి', formNote: 'ఈ ఫారమ్ మీ వాట్సాప్ లేదా ఇమెయిల్ యాప్‌ను తెరుస్తుంది.',
  nameMessageRequired: 'పేరు మరియు సందేశం అవసరం.', notFoundTitle: 'పేజీ కనబడలేదు', notFoundLead: 'మీరు వెతికిన పేజీ లేదు లేదా తరలించబడింది.', goHome: 'హోమ్‌కు వెళ్ళండి',
  jathagamTitle: 'జాతకం చూడండి – జాతక నివేదిక', jathagamLead: 'పుట్టిన తేదీ, సమయం, ఊరు పంపి పూర్తి జాతక నివేదిక పొందండి.', jathagamReady: 'మీ జాతకం · జాతక సంప్రదింపు',
  birthDetails: 'జనన వివరాలు', genderM: 'పురుషుడు', genderF: 'స్త్రీ', birthDate: 'పుట్టిన తేదీ', birthTime: 'పుట్టిన సమయం', birthPlace: 'పుట్టిన ఊరు', computeChart: 'జాతకం లెక్కించు', cancel: 'రద్దు',
  aiConsultTitle: 'జాతక సంప్రదింపు', aiConsultLead: 'జాతకం మీ జాతకం చూసి మీ భాషలో సమాధానం ఇస్తాడు.', freeChat: '1 ఉచిత చాట్ · చెల్లింపు లేదు', askAi: 'Jathagam జ్యోతిష్కుడిని అడగండి',
  lagna: 'లగ్నం', rasi: 'రాశి', dasaBhukti: 'ప్రస్తుత దశ / భుక్తి', rasiChart: 'రాశి చక్రం', navamsa: 'నవాంశ', planets: 'గ్రహ స్థితులు', planet: 'గ్రహం', degree: 'డిగ్రీ', house: 'భావం', strength: 'బలం',
  vimshottari: 'వింశోత్తరి దశ భుక్తి', transitsToday: 'నేటి గోచారం', generalPalan: 'సాధారణ ఫలం', downloadPdf: 'జాతక PDF', edit: 'సవరించు', newPerson: 'కొత్త వ్యక్తి',
  plans: 'చందా పథకాలు', services: 'సేవలు', account: 'నా ఖాతా', questionPlaceholder: 'మీ ప్రశ్న రాయండి…', send: 'పంపండి',
  greetingAi: 'నమస్కారం! నేను మోక్షిత జ్యోతిడమ్ Jathagam జ్యోతిష్కుడిని. మీ జాతకం గురించి ఏమి అడగాలనుకుంటున్నారు?', tapOne: 'వీటిలో ఒకదాన్ని తాకండి:', aiDisclaimer: 'Jathagam సమాధానాలు జ్యోతిష మార్గదర్శకం మాత్రమే — హామీ కాదు.', analysing: 'మీ జాతకాన్ని పరిశీలిస్తున్నాను…',
  faqTitle: 'తరచుగా అడిగే ప్రశ్నలు', relatedLinks: 'సంబంధిత పేజీలు', linkHome: 'హోమ్', linkJathagam: 'జాతక నివేదిక', linkRasi: 'నేటి రాశి ఫలం', linkAi: 'సంప్రదింపు', linkServices: 'సేవలు',
  seoLanding: 'Aanmeega Sudar, Mokshitha Jothidam ద్వారా, యజమాని Selvaganapathi. జాతకం, రాశి ఫలాలు, పంచాంగం మరియు జాతక సంప్రదింపు.',
  allRasis: '12 రాశులు', atAGlance: 'ఒక చూపులో', downloadCard: 'కార్డు డౌన్‌లోడ్', founderAstrologer: 'వ్యవస్థాపకుడు & జ్యోతిష్కుడు', interiorTrust: '100% ఆన్‌లైన్ · పారదర్శక INR ధరలు · Selvaganapathi ప్రత్యక్ష మార్గదర్శకం', yamagandam: 'యమగండం', mostPopular: 'అత్యంత ప్రాచుర్యం', sendBirthDetails: 'జనన వివరాలు పంపండి',
  aboutBody: 'Selvaganapathi నడిపే Mokshitha Jothidam సంప్రదాయ వేద జ్యోతిష్యాన్ని సరళంగా, స్పష్టంగా ఆన్‌లైన్‌లో అందిస్తుంది — జాతకం, 10 పొరుత్తాల వివాహ పొంతన, రోజువారీ పంచాంగం మరియు రాశి ఫలాలు — భారతదేశం అంతటా ఉన్న కుటుంబాల కోసం.', aboutHlReport: 'వ్యక్తిగత జాతక నివేదిక · ₹200', aboutHlMatch: '10 పొరుత్తాల వివాహ పొంతన · ₹400', aboutHlLang: '9 భారతీయ భాషల్లో స్పష్టమైన మార్గదర్శకత్వం', aboutHlWa: 'నేరుగా WhatsApp సహాయం', followUs: 'మమ్మల్ని అనుసరించండి', youtubeChannel: 'మా YouTube ఛానెల్‌ను చూడండి',
  categoryBreakdown: 'వర్గాల వారీ ఫలం', catHealth: 'ఆరోగ్యం', catMoney: 'ధనం / ఆర్థికం', catRelationship: 'సంబంధాలు / కుటుంబం', catCareer: 'వృత్తి / పని', catEducation: 'విద్య', catRemedy: 'ఆధ్యాత్మిక పరిహారం', ratingAria: 'రేటింగ్ {n} / 5', chandrashtamam: 'చంద్రాష్టమం', chandrashtamamDays: 'చంద్రాష్టమ రోజులు', chandrashtamamHint: 'ఈ కాలంలో చంద్రాష్టమం ఉంది. ప్రయాణం మరియు ముఖ్య నిర్ణయాల్లో జాగ్రత్త అవసరం.',
}

const ml: Pack = {
  navHome: 'ഹോം', navRasi: 'രാശിഫലം', navPanchangam: 'പഞ്ചാംഗം', navCalendar: 'തമിഴ് കലണ്ടർ', navBlog: 'ലേഖനങ്ങൾ', navVideos: 'വീഡിയോകൾ', navConsult: 'ആലോചന', navAi: 'ജാതകം', navContact: 'ബന്ധപ്പെടുക', navServices: 'സേവനങ്ങളും നിരക്കും',
  book: 'ബുക്ക് ചെയ്യുക', bookWa: 'വാട്ട്‌സ്ആപ്പിൽ ബുക്ക് ചെയ്യുക', openMenu: 'മെനു തുറക്കുക', closeMenu: 'മെനു അടയ്ക്കുക', close: 'അടയ്ക്കുക', backToTop: 'മുകളിലേക്ക്', waConsult: 'വാട്ട്‌സ്ആപ്പ് ആലോചന', language: 'ഭാഷ', chooseLanguage: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
  footerPages: 'പേജുകൾ', footerPolicies: 'നയങ്ങൾ', footerNote: 'കുറിപ്പ്', footerDisclaimer: 'ജ്യോതിഷ മാർഗനിർദേശം ഉപദേശം മാത്രമാണ്; ഇത് വൈദ്യ, നിയമ അല്ലെങ്കിൽ സാമ്പത്തിക ഉപദേശമല്ല.', ownerLabel: 'ഉടമ', byBusiness: 'നൽകുന്നത്', whatsappPhone: 'വാട്ട്‌സ്ആപ്പ് / ഫോൺ', email: 'ഇമെയിൽ',
  sampleBanner: 'സാമ്പിൾ ഉള്ളടക്കം', sampleTag: 'സാമ്പിൾ', loading: 'ലോഡ് ചെയ്യുന്നു…',
  heroKicker: 'മോക്ഷിത ജ്യോതിഡം നൽകുന്നത്', heroLead: 'ജാതകം, ഇന്നത്തെ രാശിഫലം, പഞ്ചാംഗം, ജാതക ആലോചന — ഇന്ത്യയിലെ കുടുംബങ്ങൾക്ക് വ്യക്തമായ വൈദിക മാർഗനിർദേശം.', heroCtaRasi: 'ഇന്നത്തെ രാശിഫലം', heroCtaConsult: 'ആലോചന നേടുക', heroCtaJathagam: 'ജാതക റിപ്പോർട്ട്',
  quote: '“നിങ്ങളുടെ ജീവിതം വിളക്കുപോലെ പ്രകാശിക്കട്ടെ — ഓരോ ദിവസവും പ്രത്യാശയോടെ.”', quoteSub: 'വ്യക്തമായ വൈദിക ജ്യോതിഷ മാർഗനിർദേശം · Aanmeega Sudar by Mokshitha Jothidam',
  pillPanchangam: 'ഇന്നത്തെ പഞ്ചാംഗം', pillRasi: '12 രാശിഫലങ്ങൾ', pillConsult: 'നേരിട്ടുള്ള ആലോചന',
  panchangamKicker: 'ഇന്നത്തെ പഞ്ചാംഗം', tithi: 'തിഥി', nakshatra: 'നക്ഷത്രം', rahuKalam: 'രാഹുകാലം', nallaNeram: 'ശുഭസമയം', panchangamSoon: 'ഇന്നത്തെ പഞ്ചാംഗം ഉടൻ പ്രസിദ്ധീകരിക്കും.',
  rasiSectionTitle: 'രാശിഫലം', rasiSectionLead: 'മേടം മുതൽ മീനം വരെ — നിങ്ങളുടെ രാശി തൊട്ട് മുഴുവൻ ഫലം വായിക്കുക.',
  periodDaily: 'ദൈനംദിന', periodWeekly: 'ആഴ്ച', periodMonthly: 'മാസം', periodDailyHeading: 'ദൈനംദിന ഫലം', periodWeeklyHeading: 'ആഴ്ച ഫലം', periodMonthlyHeading: 'മാസ ഫലം',
  periodLeadDaily: 'ഇന്നത്തെ', periodLeadWeekly: 'ഈ ആഴ്ചയിലെ', periodLeadMonthly: 'ഈ മാസത്തെ',
  blogsTitle: 'പുതിയ ലേഖനങ്ങൾ', blogsAll: 'എല്ലാ ലേഖനങ്ങളും', videosTitle: 'വീഡിയോകൾ', videosLead: 'ഞങ്ങളുടെ യൂട്യൂബ് ചാനലിലെ പുതിയ വീഡിയോകൾ.',
  consultTitle: 'ആലോചന', consultLead: 'എല്ലാ സേവനങ്ങളും ഓൺലൈനിൽ.', servicesAll: 'എല്ലാ സേവനങ്ങളും നിരക്കും',
  aboutKicker: 'ഞങ്ങളെക്കുറിച്ച്', aboutLead: 'Aanmeega Sudar എന്നത് Mokshitha Jothidam ന്റെ ജ്യോതിഷ വെബ്സൈറ്റാണ്. ഉടമ: Selvaganapathi.', aboutMore: 'കൂടുതൽ അറിയുക',
  trustOnline: '100% ഓൺലൈൻ റിപ്പോർട്ടുകൾ', trustReply: '2 മണിക്കൂറിനുള്ളിൽ മറുപടി', trustMatch: 'വിവാഹ പൊരുത്തവും പൂർണ ജാതകവും',
  readMore: 'കൂടുതൽ വായിക്കുക', readTimeMin: 'മിനിറ്റ്', rasiPalanTitle: 'രാശിഫലം', rasiPalanLead: 'മേടം മുതൽ മീനം വരെ — ഒരു രാശി തിരഞ്ഞെടുക്കുക. ദൈനംദിന, ആഴ്ച, മാസ ഫലങ്ങൾ ഇവിടെ വായിക്കാം.',
  chooseRasi: 'രാശി തിരഞ്ഞെടുക്കുക', palanSoon: 'ഈ കാലയളവിലെ ഫലം ഉടൻ പ്രസിദ്ധീകരിക്കും.', luckyNumber: 'ഭാഗ്യ നമ്പർ', luckyColour: 'ഭാഗ്യ നിറം', luckyDirection: 'ഭാഗ്യ ദിശ', copyLink: 'ലിങ്ക് പകർത്തുക', copied: 'പകർത്തി',
  prevRasi: 'മുമ്പത്തെ രാശി', nextRasi: 'അടുത്ത രാശി', otherPeriods: 'മറ്റ് കാലയളവുകൾ', shareImageCard: 'ചിത്ര കാർഡ് പങ്കിടുക', shareWhatsApp: 'വാട്ട്‌സ്ആപ്പ്', shareInstagram: 'Instagram', shareFacebook: 'Facebook', shareFailed: 'പങ്കിടാനായില്ല. വീണ്ടും ശ്രമിക്കുക.', shareIgHint: 'ചിത്രം ഡൗൺലോഡ് ചെയ്തു — Instagram-ൽ പോസ്റ്റ് ചെയ്യുക.',
  blogsLead: 'ആത്മീയത, ക്ഷേത്രം, പൂജ, നവഗ്രഹം, പരിഹാരം എന്നിവയെക്കുറിച്ചുള്ള ലേഖനങ്ങൾ.', blogsSoon: 'ലേഖനങ്ങൾ ഉടൻ.', articleTamilOnly: 'ഈ ലേഖനം ഇപ്പോൾ തമിഴിൽ മാത്രമാണ് ലഭ്യം.', videosSoon: 'വീഡിയോകൾ ഉടൻ.',
  consultPageTitle: 'ജ്യോതിഷ ആലോചന', consultPageLead: 'എല്ലാ ആലോചനകളും ഓൺലൈനിൽ.', priceTitle: 'സേവനങ്ങളും നിരക്കും', priceLead: 'എല്ലാ സേവനങ്ങളും ഓൺലൈനിൽ; നിരക്ക് ഇന്ത്യൻ രൂപയിൽ.',
  aboutTitle: 'ഞങ്ങളെക്കുറിച്ച്', contactTitle: 'ബന്ധപ്പെടുക', contactLead: 'വാട്ട്‌സ്ആപ്പ്, ഇമെയിൽ അല്ലെങ്കിൽ താഴെയുള്ള ഫോം വഴി ബന്ധപ്പെടുക.',
  sendMessage: 'സന്ദേശം അയയ്ക്കുക', name: 'പേര്', phone: 'ഫോൺ', message: 'സന്ദേശം', sendWa: 'വാട്ട്‌സ്ആപ്പിൽ അയയ്ക്കുക', sendEmail: 'ഇമെയിലിൽ അയയ്ക്കുക', formNote: 'ഈ ഫോം നിങ്ങളുടെ വാട്ട്‌സ്ആപ്പ് അല്ലെങ്കിൽ ഇമെയിൽ ആപ്പ് തുറക്കും.',
  nameMessageRequired: 'പേരും സന്ദേശവും ആവശ്യമാണ്.', notFoundTitle: 'പേജ് കണ്ടെത്തിയില്ല', notFoundLead: 'നിങ്ങൾ തിരഞ്ഞ പേജ് ഇല്ല അല്ലെങ്കിൽ മാറ്റിയിരിക്കുന്നു.', goHome: 'ഹോമിലേക്ക് പോകുക',
  jathagamTitle: 'ജാതകം – ജാതക റിപ്പോർട്ട്', jathagamLead: 'ജനന വിവരങ്ങൾ നൽകുക. ലാഹിരി അയനാംശത്തിൽ ജാതകം ഉടൻ തയ്യാറാകും.', jathagamReady: 'നിങ്ങളുടെ ജാതകം · ജാതക ആലോചന',
  birthDetails: 'ജനന വിവരങ്ങൾ', genderM: 'പുരുഷൻ', genderF: 'സ്ത്രീ', birthDate: 'ജനന തീയതി', birthTime: 'ജനന സമയം', birthPlace: 'ജനന സ്ഥലം', computeChart: 'ജാതകം കണക്കാക്കുക', cancel: 'റദ്ദാക്കുക',
  aiConsultTitle: 'ജാതക ആലോചന', aiConsultLead: 'ജാതകം നിങ്ങളുടെ ജാതകം നോക്കി നിങ്ങളുടെ ഭാഷയിൽ മറുപടി നൽകും.', freeChat: '1 സൗജന്യ ചാറ്റ് · പണമടയ്ക്കേണ്ട', askAi: 'ജാതകംയോട് ചോദിക്കുക',
  lagna: 'ലഗ്നം', rasi: 'രാശി', dasaBhukti: 'നിലവിലെ ദശ / ഭുക്തി', rasiChart: 'രാശി ചക്രം', navamsa: 'നവാംശം', planets: 'ഗ്രഹനിലകൾ', planet: 'ഗ്രഹം', degree: 'ഡിഗ്രി', house: 'ഭാവം', strength: 'ബലം',
  vimshottari: 'വിംശോത്തരി ദശ ഭുക്തി', transitsToday: 'ഇന്നത്തെ ഗോചരം', generalPalan: 'പൊതു ഫലം', downloadPdf: 'ജാതക PDF', edit: 'തിരുത്തുക', newPerson: 'പുതിയ വ്യക്തി',
  plans: 'സബ്സ്ക്രിപ്ഷൻ പ്ലാനുകൾ', services: 'സേവനങ്ങൾ', account: 'എന്റെ അക്കൗണ്ട്', questionPlaceholder: 'നിങ്ങളുടെ ചോദ്യം എഴുതുക…', send: 'അയയ്ക്കുക',
  greetingAi: 'നമസ്കാരം! ഞാൻ മോക്ഷിത ജ്യോതിഡത്തിന്റെ ജാതകംയാണ്. നിങ്ങളുടെ ജാതകത്തെക്കുറിച്ച് എന്ത് ചോദിക്കാൻ ആഗ്രഹിക്കുന്നു?', tapOne: 'ഇവയിൽ ഒന്ന് തൊടുക:', aiDisclaimer: 'Jathagam മറുപടികൾ ജ്യോതിഷ മാർഗനിർദേശം മാത്രം — ഉറപ്പല്ല.', analysing: 'നിങ്ങളുടെ ജാതകം പരിശോധിക്കുന്നു…',
  faqTitle: 'പതിവ് ചോദ്യങ്ങൾ', relatedLinks: 'ബന്ധപ്പെട്ട പേജുകൾ', linkHome: 'ഹോം', linkJathagam: 'ജാതക റിപ്പോർട്ട്', linkRasi: 'ഇന്നത്തെ രാശിഫലം', linkAi: 'ആലോചന', linkServices: 'സേവനങ്ങൾ',
  seoLanding: 'Aanmeega Sudar, Mokshitha Jothidam നൽകുന്നത്, ഉടമ Selvaganapathi. ജാതകം, രാശിഫലം, പഞ്ചാംഗം, ജാതക ആലോചന.',
  allRasis: '12 രാശികൾ', atAGlance: 'ഒറ്റനോട്ടത്തിൽ', downloadCard: 'കാർഡ് ഡൗൺലോഡ്', founderAstrologer: 'സ്ഥാപകനും ജ്യോതിഷിയും', interiorTrust: '100% ഓൺലൈൻ · വ്യക്തമായ INR നിരക്ക് · Selvaganapathiയുടെ നേരിട്ടുള്ള മാർഗനിർദേശം', yamagandam: 'യമകണ്ടം', mostPopular: 'ഏറ്റവും ജനപ്രിയം', sendBirthDetails: 'ജനന വിവരങ്ങൾ അയയ്ക്കുക',
  aboutBody: 'Selvaganapathi നയിക്കുന്ന Mokshitha Jothidam പരമ്പരാഗത വൈദിക ജ്യോതിഷം ലളിതവും വ്യക്തവുമായി ഓൺലൈനായി നൽകുന്നു — ജാതകം, 10 പൊരുത്ത വിവാഹ പൊരുത്തം, ദിവസേനയുള്ള പഞ്ചാംഗം, രാശിഫലം — ഇന്ത്യയിലുടനീളമുള്ള കുടുംബങ്ങൾക്കായി.', aboutHlReport: 'വ്യക്തിഗത ജാതക റിപ്പോർട്ട് · ₹200', aboutHlMatch: '10 പൊരുത്ത വിവാഹ പൊരുത്തം · ₹400', aboutHlLang: '9 ഇന്ത്യൻ ഭാഷകളിൽ വ്യക്തമായ മാർഗനിർദേശം', aboutHlWa: 'നേരിട്ടുള്ള WhatsApp സഹായം', followUs: 'ഞങ്ങളെ പിന്തുടരുക', youtubeChannel: 'ഞങ്ങളുടെ YouTube ചാനൽ കാണുക',
  categoryBreakdown: 'വിഭാഗം തിരിച്ചുള്ള ഫലം', catHealth: 'ആരോഗ്യം', catMoney: 'പണം / സാമ്പത്തികം', catRelationship: 'ബന്ധങ്ങൾ / കുടുംബം', catCareer: 'തൊഴിൽ / ജോലി', catEducation: 'വിദ്യാഭ്യാസം', catRemedy: 'ആത്മീയ പരിഹാരം', ratingAria: 'റേറ്റിംഗ് {n} / 5', chandrashtamam: 'ചന്ദ്രാഷ്ടമം', chandrashtamamDays: 'ചന്ദ്രാഷ്ടമ ദിവസങ്ങൾ', chandrashtamamHint: 'ഈ കാലയളവിൽ ചന്ദ്രാഷ്ടമമുണ്ട്. യാത്രയിലും പ്രധാന തീരുമാനങ്ങളിലും ശ്രദ്ധിക്കുക.',
}

const kn: Pack = {
  navHome: 'ಮುಖಪುಟ', navRasi: 'ರಾಶಿ ಭವಿಷ್ಯ', navPanchangam: 'ಪಂಚಾಂಗ', navCalendar: 'ತಮಿಳು ಕ್ಯಾಲೆಂಡರ್', navBlog: 'ಲೇಖನಗಳು', navVideos: 'ವೀಡಿಯೊಗಳು', navConsult: 'ಸಮಾಲೋಚನೆ', navAi: 'ಜಾತಕ', navContact: 'ಸಂಪರ್ಕ', navServices: 'ಸೇವೆಗಳು ಮತ್ತು ಶುಲ್ಕ',
  book: 'ಬುಕ್ ಮಾಡಿ', bookWa: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ', openMenu: 'ಮೆನು ತೆರೆಯಿರಿ', closeMenu: 'ಮೆನು ಮುಚ್ಚಿ', close: 'ಮುಚ್ಚಿ', backToTop: 'ಮೇಲಕ್ಕೆ', waConsult: 'ವಾಟ್ಸಾಪ್ ಸಮಾಲೋಚನೆ', language: 'ಭಾಷೆ', chooseLanguage: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
  footerPages: 'ಪುಟಗಳು', footerPolicies: 'ನೀತಿಗಳು', footerNote: 'ಟಿಪ್ಪಣಿ', footerDisclaimer: 'ಜ್ಯೋತಿಷ್ಯ ಮಾರ್ಗದರ್ಶನವು ಸಲಹೆ ಮಾತ್ರ; ಇದು ವೈದ್ಯಕೀಯ, ಕಾನೂನು ಅಥವಾ ಹಣಕಾಸು ಸಲಹೆಯಲ್ಲ.', ownerLabel: 'ಮಾಲೀಕರು', byBusiness: 'ಇವರಿಂದ', whatsappPhone: 'ವಾಟ್ಸಾಪ್ / ದೂರವಾಣಿ', email: 'ಇಮೇಲ್',
  sampleBanner: 'ಮಾದರಿ ವಿಷಯ', sampleTag: 'ಮಾದರಿ', loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
  heroKicker: 'ಮೋಕ್ಷಿತ ಜ್ಯೋತಿಡಮ್ ನೀಡುವುದು', heroLead: 'ಜಾತಕ, ಇಂದಿನ ರಾಶಿ ಭವಿಷ್ಯ, ಪಂಚಾಂಗ ಮತ್ತು ಜಾತಕ ಸಮಾಲೋಚನೆ — ಭಾರತದ ಕುಟುಂಬಗಳಿಗೆ ಸ್ಪಷ್ಟ ವೈದಿಕ ಮಾರ್ಗದರ್ಶನ.', heroCtaRasi: 'ಇಂದಿನ ರಾಶಿ ಭವಿಷ್ಯ', heroCtaConsult: 'ಸಮಾಲೋಚನೆ ಪಡೆಯಿರಿ', heroCtaJathagam: 'ಜಾತಕ ವರದಿ',
  quote: '“ನಿಮ್ಮ ಜೀವನ ದೀಪದಂತೆ ಬೆಳಗಲಿ — ಪ್ರತಿದಿನ ಭರವಸೆಯೊಂದಿಗೆ.”', quoteSub: 'ಸ್ಪಷ್ಟ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ ಮಾರ್ಗದರ್ಶನ · Aanmeega Sudar by Mokshitha Jothidam',
  pillPanchangam: 'ಇಂದಿನ ಪಂಚಾಂಗ', pillRasi: '12 ರಾಶಿ ಭವಿಷ್ಯ', pillConsult: 'ನೇರ ಸಮಾಲೋಚನೆ',
  panchangamKicker: 'ಇಂದಿನ ಪಂಚಾಂಗ', tithi: 'ತಿಥಿ', nakshatra: 'ನಕ್ಷತ್ರ', rahuKalam: 'ರಾಹು ಕಾಲ', nallaNeram: 'ಶುಭ ಸಮಯ', panchangamSoon: 'ಇಂದಿನ ಪಂಚಾಂಗ ಶೀಘ್ರದಲ್ಲಿ ಪ್ರಕಟವಾಗುತ್ತದೆ.',
  rasiSectionTitle: 'ರಾಶಿ ಭವಿಷ್ಯ', rasiSectionLead: 'ಮೇಷದಿಂದ ಮೀನದವರೆಗೆ — ನಿಮ್ಮ ರಾಶಿಯನ್ನು ಒತ್ತಿ ಪೂರ್ಣ ಫಲ ಓದಿ.',
  periodDaily: 'ದೈನಂದಿನ', periodWeekly: 'ವಾರ', periodMonthly: 'ತಿಂಗಳು', periodDailyHeading: 'ದೈನಂದಿನ ಫಲ', periodWeeklyHeading: 'ವಾರದ ಫಲ', periodMonthlyHeading: 'ಮಾಸಿಕ ಫಲ',
  periodLeadDaily: 'ಇಂದಿನ', periodLeadWeekly: 'ಈ ವಾರದ', periodLeadMonthly: 'ಈ ತಿಂಗಳ',
  blogsTitle: 'ಇತ್ತೀಚಿನ ಲೇಖನಗಳು', blogsAll: 'ಎಲ್ಲಾ ಲೇಖನಗಳು', videosTitle: 'ವೀಡಿಯೊಗಳು', videosLead: 'ನಮ್ಮ ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್‌ನ ಇತ್ತೀಚಿನ ವೀಡಿಯೊಗಳು.',
  consultTitle: 'ಸಮಾಲೋಚನೆ', consultLead: 'ಎಲ್ಲಾ ಸೇವೆಗಳು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ.', servicesAll: 'ಎಲ್ಲಾ ಸೇವೆಗಳು ಮತ್ತು ಶುಲ್ಕ',
  aboutKicker: 'ನಮ್ಮ ಬಗ್ಗೆ', aboutLead: 'Aanmeega Sudar ಎಂಬುದು Mokshitha Jothidam ನ ಜ್ಯೋತಿಷ್ಯ ವೆಬ್‌ಸೈಟ್. ಮಾಲೀಕರು: Selvaganapathi.', aboutMore: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
  trustOnline: '100% ಆನ್‌ಲೈನ್ ವರದಿಗಳು', trustReply: '2 ಗಂಟೆಯಲ್ಲಿ ಉತ್ತರ', trustMatch: 'ವಿವಾಹ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಪೂರ್ಣ ಜಾತಕ',
  readMore: 'ಇನ್ನಷ್ಟು ಓದಿ', readTimeMin: 'ನಿಮಿಷ', rasiPalanTitle: 'ರಾಶಿ ಭವಿಷ್ಯ', rasiPalanLead: 'ಮೇಷದಿಂದ ಮೀನದವರೆಗೆ — ಒಂದು ರಾಶಿ ಆಯ್ಕೆಮಾಡಿ. ದೈನಂದಿನ, ವಾರ ಮತ್ತು ಮಾಸಿಕ ಫಲ ಇಲ್ಲಿ ಓದಿ.',
  chooseRasi: 'ರಾಶಿ ಆಯ್ಕೆ', palanSoon: 'ಈ ಅವಧಿಯ ಫಲ ಶೀಘ್ರದಲ್ಲಿ ಪ್ರಕಟವಾಗುತ್ತದೆ.', luckyNumber: 'ಅದೃಷ್ಟ ಸಂಖ್ಯೆ', luckyColour: 'ಅದೃಷ್ಟ ಬಣ್ಣ', luckyDirection: 'ಅದೃಷ್ಟ ದಿಕ್ಕು', copyLink: 'ಲಿಂಕ್ ನಕಲಿಸಿ', copied: 'ನಕಲಿಸಲಾಗಿದೆ',
  prevRasi: 'ಹಿಂದಿನ ರಾಶಿ', nextRasi: 'ಮುಂದಿನ ರಾಶಿ', otherPeriods: 'ಇತರ ಅವಧಿಗಳು', shareImageCard: 'ಚಿತ್ರ ಕಾರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಿ', shareWhatsApp: 'ವಾಟ್ಸಾಪ್', shareInstagram: 'Instagram', shareFacebook: 'Facebook', shareFailed: 'ಹಂಚಿಕೊಳ್ಳಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', shareIgHint: 'ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ — Instagram ನಲ್ಲಿ ಪೋಸ್ಟ್ ಮಾಡಿ.',
  blogsLead: 'ಆಧ್ಯಾತ್ಮ, ದೇವಾಲಯ, ಪೂಜೆ, ನವಗ್ರಹ ಮತ್ತು ಪರಿಹಾರಗಳ ಕುರಿತ ಲೇಖನಗಳು.', blogsSoon: 'ಲೇಖನಗಳು ಶೀಘ್ರದಲ್ಲಿ.', articleTamilOnly: 'ಈ ಲೇಖನ ಈಗ ತಮಿಳಿನಲ್ಲಿ ಮಾತ್ರ ಲಭ್ಯವಿದೆ.', videosSoon: 'ವೀಡಿಯೊಗಳು ಶೀಘ್ರದಲ್ಲಿ.',
  consultPageTitle: 'ಜ್ಯೋತಿಷ್ಯ ಸಮಾಲೋಚನೆ', consultPageLead: 'ಎಲ್ಲಾ ಸಮಾಲೋಚನೆಗಳು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ.', priceTitle: 'ಸೇವೆಗಳು ಮತ್ತು ಶುಲ್ಕ', priceLead: 'ಎಲ್ಲಾ ಸೇವೆಗಳು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ; ಶುಲ್ಕ ಭಾರತೀಯ ರೂಪಾಯಿಯಲ್ಲಿ.',
  aboutTitle: 'ನಮ್ಮ ಬಗ್ಗೆ', contactTitle: 'ಸಂಪರ್ಕಿಸಿ', contactLead: 'ವಾಟ್ಸಾಪ್, ಇಮೇಲ್ ಅಥವಾ ಕೆಳಗಿನ ಫಾರ್ಮ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.',
  sendMessage: 'ಸಂದೇಶ ಕಳುಹಿಸಿ', name: 'ಹೆಸರು', phone: 'ದೂರವಾಣಿ', message: 'ಸಂದೇಶ', sendWa: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ', sendEmail: 'ಇಮೇಲ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ', formNote: 'ಈ ಫಾರ್ಮ್ ನಿಮ್ಮ ವಾಟ್ಸಾಪ್ ಅಥವಾ ಇಮೇಲ್ ಅಪ್ಲಿಕೇಶನ್ ತೆರೆಯುತ್ತದೆ.',
  nameMessageRequired: 'ಹೆಸರು ಮತ್ತು ಸಂದೇಶ ಅಗತ್ಯ.', notFoundTitle: 'ಪುಟ ಸಿಗಲಿಲ್ಲ', notFoundLead: 'ನೀವು ಹುಡುಕಿದ ಪುಟ ಇಲ್ಲ ಅಥವಾ ಸ್ಥಳಾಂತರಗೊಂಡಿದೆ.', goHome: 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
  jathagamTitle: 'ಜಾತಕ – ಜಾತಕ ವರದಿ', jathagamLead: 'ಜನನ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ. ಲಾಹಿರಿ ಅಯನಾಂಶದಲ್ಲಿ ಜಾತಕ ತಕ್ಷಣ ಸಿದ್ಧ.', jathagamReady: 'ನಿಮ್ಮ ಜಾತಕ · ಜಾತಕ ಸಮಾಲೋಚನೆ',
  birthDetails: 'ಜನನ ವಿವರಗಳು', genderM: 'ಪುರುಷ', genderF: 'ಮಹಿಳೆ', birthDate: 'ಜನ್ಮ ದಿನಾಂಕ', birthTime: 'ಜನ್ಮ ಸಮಯ', birthPlace: 'ಜನ್ಮ ಸ್ಥಳ', computeChart: 'ಜಾತಕ ಲೆಕ್ಕಹಾಕಿ', cancel: 'ರದ್ದು',
  aiConsultTitle: 'ಜಾತಕ ಸಮಾಲೋಚನೆ', aiConsultLead: 'ಜಾತಕ ನಿಮ್ಮ ಜಾತಕ ನೋಡಿ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಉತ್ತರಿಸುತ್ತಾರೆ.', freeChat: '1 ಉಚಿತ ಚಾಟ್ · ಪಾವತಿ ಇಲ್ಲ', askAi: 'ಜಾತಕಯನ್ನು ಕೇಳಿ',
  lagna: 'ಲಗ್ನ', rasi: 'ರಾಶಿ', dasaBhukti: 'ಪ್ರಸ್ತುತ ದಶಾ / ಭುಕ್ತಿ', rasiChart: 'ರಾಶಿ ಚಕ್ರ', navamsa: 'ನವಾಂಶ', planets: 'ಗ್ರಹ ಸ್ಥಿತಿ', planet: 'ಗ್ರಹ', degree: 'ಡಿಗ್ರಿ', house: 'ಭಾವ', strength: 'ಬಲ',
  vimshottari: 'ವಿಂಶೋತ್ತರಿ ದಶಾ ಭುಕ್ತಿ', transitsToday: 'ಇಂದಿನ ಗೋಚಾರ', generalPalan: 'ಸಾಮಾನ್ಯ ಫಲ', downloadPdf: 'ಜಾತಕ PDF', edit: 'ಸಂಪಾದಿಸಿ', newPerson: 'ಹೊಸ ವ್ಯಕ್ತಿ',
  plans: 'ಚಂದಾ ಯೋಜನೆಗಳು', services: 'ಸೇವೆಗಳು', account: 'ನನ್ನ ಖಾತೆ', questionPlaceholder: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ…', send: 'ಕಳುಹಿಸಿ',
  greetingAi: 'ನಮಸ್ಕಾರ! ನಾನು ಮೋಕ್ಷಿತ ಜ್ಯೋತಿಡಮ್‌ನ ಜಾತಕ. ನಿಮ್ಮ ಜಾತಕದ ಬಗ್ಗೆ ಏನು ಕೇಳಲು ಬಯಸುತ್ತೀರಿ?', tapOne: 'ಇವುಗಳಲ್ಲಿ ಒಂದನ್ನು ಒತ್ತಿ:', aiDisclaimer: 'Jathagam ಉತ್ತರಗಳು ಜ್ಯೋತಿಷ್ಯ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ — ಖಾತರಿ ಅಲ್ಲ.', analysing: 'ನಿಮ್ಮ ಜಾತಕವನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇನೆ…',
  faqTitle: 'ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು', relatedLinks: 'ಸಂಬಂಧಿತ ಪುಟಗಳು', linkHome: 'ಮುಖಪುಟ', linkJathagam: 'ಜಾತಕ ವರದಿ', linkRasi: 'ಇಂದಿನ ರಾಶಿ ಭವಿಷ್ಯ', linkAi: 'ಸಮಾಲೋಚನೆ', linkServices: 'ಸೇವೆಗಳು',
  seoLanding: 'Aanmeega Sudar, Mokshitha Jothidam ನೀಡುವುದು, ಮಾಲೀಕರು Selvaganapathi. ಜಾತಕ, ರಾಶಿ ಭವಿಷ್ಯ, ಪಂಚಾಂಗ ಮತ್ತು ಜಾತಕ ಸಮಾಲೋಚನೆ.',
  allRasis: '12 ರಾಶಿಗಳು', atAGlance: 'ಒಂದು ನೋಟದಲ್ಲಿ', downloadCard: 'ಕಾರ್ಡ್ ಡೌನ್‌ಲೋಡ್', founderAstrologer: 'ಸಂಸ್ಥಾಪಕ ಮತ್ತು ಜ್ಯೋತಿಷಿ', interiorTrust: '100% ಆನ್‌ಲೈನ್ · ಪಾರದರ್ಶಕ INR ಶುಲ್ಕ · Selvaganapathi ನೇರ ಮಾರ್ಗದರ್ಶನ', yamagandam: 'ಯಮಗಂಡ', mostPopular: 'ಅತ್ಯಂತ ಜನಪ್ರಿಯ', sendBirthDetails: 'ಜನನ ವಿವರ ಕಳುಹಿಸಿ',
  aboutBody: 'Selvaganapathi ನೇತೃತ್ವದ Mokshitha Jothidam ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯವನ್ನು ಸರಳವಾಗಿ, ಸ್ಪಷ್ಟವಾಗಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನೀಡುತ್ತದೆ — ಜಾತಕ, 10 ಪೊರುತ್ತಮ ವಿವಾಹ ಹೊಂದಾಣಿಕೆ, ದೈನಂದಿನ ಪಂಚಾಂಗ ಮತ್ತು ರಾಶಿ ಭವಿಷ್ಯ — ಭಾರತದಾದ್ಯಂತದ ಕುಟುಂಬಗಳಿಗಾಗಿ.', aboutHlReport: 'ವೈಯಕ್ತಿಕ ಜಾತಕ ವರದಿ · ₹200', aboutHlMatch: '10 ಪೊರುತ್ತಮ ವಿವಾಹ ಹೊಂದಾಣಿಕೆ · ₹400', aboutHlLang: '9 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ', aboutHlWa: 'ನೇರ WhatsApp ಬೆಂಬಲ', followUs: 'ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ', youtubeChannel: 'ನಮ್ಮ YouTube ಚಾನೆಲ್ ವೀಕ್ಷಿಸಿ',
  categoryBreakdown: 'ವರ್ಗವಾರು ಫಲ', catHealth: 'ಆರೋಗ್ಯ', catMoney: 'ಹಣ / ಹಣಕಾಸು', catRelationship: 'ಸಂಬಂಧ / ಕುಟುಂಬ', catCareer: 'ವೃತ್ತಿ / ಕೆಲಸ', catEducation: 'ಶಿಕ್ಷಣ', catRemedy: 'ಆಧ್ಯಾತ್ಮಿಕ ಪರಿಹಾರ', ratingAria: 'ರೇಟಿಂಗ್ {n} / 5', chandrashtamam: 'ಚಂದ್ರಾಷ್ಟಮ', chandrashtamamDays: 'ಚಂದ್ರಾಷ್ಟಮ ದಿನಗಳು', chandrashtamamHint: 'ಈ ಅವಧಿಯಲ್ಲಿ ಚಂದ್ರಾಷ್ಟಮವಿದೆ. ಪ್ರಯಾಣ ಮತ್ತು ಪ್ರಮುಖ ನಿರ್ಧಾರಗಳಲ್ಲಿ ಎಚ್ಚರ ವಹಿಸಿ.',
}

const mr: Pack = {
  navHome: 'मुख्यपृष्ठ', navRasi: 'राशिभविष्य', navPanchangam: 'पंचांग', navCalendar: 'तमिळ दिनदर्शिका', navBlog: 'लेख', navVideos: 'व्हिडिओ', navConsult: 'सल्ला', navAi: 'कुंडली', navContact: 'संपर्क', navServices: 'सेवा आणि शुल्क',
  book: 'बुक करा', bookWa: 'व्हॉट्सअ‍ॅपवर बुक करा', openMenu: 'मेनू उघडा', closeMenu: 'मेनू बंद करा', close: 'बंद करा', backToTop: 'वर जा', waConsult: 'व्हॉट्सअ‍ॅप सल्ला', language: 'भाषा', chooseLanguage: 'भाषा निवडा',
  footerPages: 'पृष्ठे', footerPolicies: 'धोरणे', footerNote: 'टीप', footerDisclaimer: 'ज्योतिष मार्गदर्शन केवळ सल्ला आहे; ही वैद्यकीय, कायदेशीर किंवा आर्थिक सल्ला नाही.', ownerLabel: 'मालक', byBusiness: 'यांच्याकडून', whatsappPhone: 'व्हॉट्सअ‍ॅप / फोन', email: 'ईमेल',
  sampleBanner: 'नमुना मजकूर', sampleTag: 'नमुना', loading: 'लोड होत आहे…',
  heroKicker: 'मोक्षिता ज्योतिषम कडून', heroLead: 'कुंडली, आजचे राशिभविष्य, पंचांग आणि कुंडली सल्ला — भारतातील कुटुंबांसाठी स्पष्ट वैदिक मार्गदर्शन.', heroCtaRasi: 'आजचे राशिभविष्य', heroCtaConsult: 'सल्ला घ्या', heroCtaJathagam: 'कुंडली अहवाल',
  quote: '“तुमचे जीवन दिव्यासारखे उजळो — प्रत्येक दिवशी आशेने.”', quoteSub: 'स्पष्ट वैदिक ज्योतिष मार्गदर्शन · Aanmeega Sudar by Mokshitha Jothidam',
  pillPanchangam: 'आजचे पंचांग', pillRasi: '१२ राशींचे भविष्य', pillConsult: 'थेट सल्ला',
  panchangamKicker: 'आजचे पंचांग', tithi: 'तिथी', nakshatra: 'नक्षत्र', rahuKalam: 'राहुकाळ', nallaNeram: 'शुभ वेळ', panchangamSoon: 'आजचे पंचांग लवकरच प्रकाशित होईल.',
  rasiSectionTitle: 'राशिभविष्य', rasiSectionLead: 'मेष ते मीन — तुमची रास निवडून पूर्ण भविष्य वाचा.',
  periodDaily: 'दैनिक', periodWeekly: 'साप्ताहिक', periodMonthly: 'मासिक', periodDailyHeading: 'दैनिक भविष्य', periodWeeklyHeading: 'साप्ताहिक भविष्य', periodMonthlyHeading: 'मासिक भविष्य',
  periodLeadDaily: 'आजचे', periodLeadWeekly: 'या आठवड्याचे', periodLeadMonthly: 'या महिन्याचे',
  blogsTitle: 'नवीन लेख', blogsAll: 'सर्व लेख', videosTitle: 'व्हिडिओ', videosLead: 'आमच्या यूट्यूब चॅनेलवरील नवीन व्हिडिओ.',
  consultTitle: 'सल्ला', consultLead: 'सर्व सेवा ऑनलाइन आहेत.', servicesAll: 'सर्व सेवा आणि शुल्क',
  aboutKicker: 'आमच्याबद्दल', aboutLead: 'Aanmeega Sudar ही Mokshitha Jothidam ची ज्योतिष वेबसाइट आहे. मालक: Selvaganapathi.', aboutMore: 'अधिक जाणून घ्या',
  trustOnline: '१००% ऑनलाइन अहवाल', trustReply: '२ तासांत उत्तर', trustMatch: 'विवाह जुळवणी आणि पूर्ण कुंडली',
  readMore: 'अधिक वाचा', readTimeMin: 'मिनिटे', rasiPalanTitle: 'राशिभविष्य', rasiPalanLead: 'मेष ते मीन — एक रास निवडा. दैनिक, साप्ताहिक आणि मासिक भविष्य येथे वाचा.',
  chooseRasi: 'रास निवडा', palanSoon: 'या कालावधीचे भविष्य लवकरच प्रकाशित होईल.', luckyNumber: 'शुभ अंक', luckyColour: 'शुभ रंग', luckyDirection: 'शुभ दिशा', copyLink: 'लिंक कॉपी करा', copied: 'कॉपी झाले',
  prevRasi: 'मागील रास', nextRasi: 'पुढील रास', otherPeriods: 'इतर कालावधी', shareImageCard: 'चित्र कार्ड शेअर करा', shareWhatsApp: 'व्हॉट्सअॅप', shareInstagram: 'Instagram', shareFacebook: 'Facebook', shareFailed: 'शेअर करता आले नाही. पुन्हा प्रयत्न करा.', shareIgHint: 'चित्र डाउनलोड झाले — Instagram वर पोस्ट करा.',
  blogsLead: 'अध्यात्म, मंदिर, पूजा, नवग्रह आणि उपाय यावरील लेख.', blogsSoon: 'लेख लवकरच.', articleTamilOnly: 'हा लेख सध्या फक्त तमिळमध्ये उपलब्ध आहे.', videosSoon: 'व्हिडिओ लवकरच.',
  consultPageTitle: 'ज्योतिष सल्ला', consultPageLead: 'सर्व सल्ला ऑनलाइन आहे.', priceTitle: 'सेवा आणि शुल्क', priceLead: 'सर्व सेवा ऑनलाइन आहेत; शुल्क भारतीय रुपयांत आहे.',
  aboutTitle: 'आमच्याबद्दल', contactTitle: 'संपर्क करा', contactLead: 'व्हॉट्सअ‍ॅप, ईमेल किंवा खालील फॉर्मने संपर्क करा.',
  sendMessage: 'संदेश पाठवा', name: 'नाव', phone: 'फोन', message: 'संदेश', sendWa: 'व्हॉट्सअ‍ॅपवर पाठवा', sendEmail: 'ईमेलने पाठवा', formNote: 'हा फॉर्म तुमचे व्हॉट्सअ‍ॅप किंवा ईमेल अ‍ॅप उघडतो.',
  nameMessageRequired: 'नाव आणि संदेश आवश्यक आहेत.', notFoundTitle: 'पृष्ठ सापडले नाही', notFoundLead: 'तुम्ही शोधलेले पृष्ठ उपलब्ध नाही किंवा हलवले आहे.', goHome: 'मुख्यपृष्ठावर जा',
  jathagamTitle: 'कुंडली अहवाल', jathagamLead: 'जन्म तपशील भरा. लाहिरी अयनांशानुसार कुंडली लगेच तयार होते.', jathagamReady: 'तुमची कुंडली · कुंडली सल्ला',
  birthDetails: 'जन्म तपशील', genderM: 'पुरुष', genderF: 'स्त्री', birthDate: 'जन्मतारीख', birthTime: 'जन्मवेळ', birthPlace: 'जन्मस्थान', computeChart: 'कुंडली तयार करा', cancel: 'रद्द करा',
  aiConsultTitle: 'कुंडली सल्ला', aiConsultLead: 'कुंडली तुमची कुंडली पाहून तुमच्या भाषेत उत्तर देतो.', freeChat: '१ मोफत चॅट · पेमेंट नाही', askAi: 'कुंडलीला विचारा',
  lagna: 'लग्न', rasi: 'रास', dasaBhukti: 'सध्याची दशा / भुक्ती', rasiChart: 'रास चक्र', navamsa: 'नवांश', planets: 'ग्रहस्थिती', planet: 'ग्रह', degree: 'अंश', house: 'भाव', strength: 'बल',
  vimshottari: 'विंशोत्तरी दशा भुक्ती', transitsToday: 'आजचे गोचर', generalPalan: 'सामान्य भविष्य', downloadPdf: 'कुंडली PDF', edit: 'संपादित करा', newPerson: 'नवीन व्यक्ती',
  plans: 'सदस्यता योजना', services: 'सेवा', account: 'माझे खाते', questionPlaceholder: 'तुमचा प्रश्न लिहा…', send: 'पाठवा',
  greetingAi: 'नमस्कार! मी मोक्षिता ज्योतिषमचा कुंडली आहे. तुमच्या कुंडलीबद्दल काय विचारायचे आहे?', tapOne: 'यापैकी एक निवडा:', aiDisclaimer: 'Jathagam उत्तरे केवळ ज्योतिष मार्गदर्शन आहेत — हमी नाही.', analysing: 'तुमची कुंडली पाहत आहे…',
  faqTitle: 'नेहमी विचारले जाणारे प्रश्न', relatedLinks: 'संबंधित पृष्ठे', linkHome: 'मुख्यपृष्ठ', linkJathagam: 'कुंडली अहवाल', linkRasi: 'आजचे राशिभविष्य', linkAi: 'परामर्श', linkServices: 'सेवा',
  seoLanding: 'Aanmeega Sudar, Mokshitha Jothidam कडून, मालक Selvaganapathi. कुंडली, राशिभविष्य, पंचांग आणि कुंडली सल्ला.',
  allRasis: 'सर्व १२', atAGlance: 'एका दृष्टिक्षेपात', downloadCard: 'कार्ड डाउनलोड करा', founderAstrologer: 'संस्थापक आणि ज्योतिषी', interiorTrust: '१००% ऑनलाइन · पारदर्शक INR शुल्क · Selvaganapathi यांचे थेट मार्गदर्शन', yamagandam: 'यमगंड', mostPopular: 'सर्वाधिक लोकप्रिय', sendBirthDetails: 'जन्म तपशील पाठवा',
  aboutBody: 'Selvaganapathi यांच्या नेतृत्वाखालील Mokshitha Jothidam पारंपरिक वैदिक ज्योतिष सोप्या आणि स्पष्ट पद्धतीने ऑनलाइन सादर करते — जन्मपत्रिका, 10 पोरुथम विवाह जुळवणी, दैनिक पंचांग आणि राशिभविष्य — संपूर्ण भारतातील कुटुंबांसाठी.', aboutHlReport: 'वैयक्तिक जन्मपत्रिका अहवाल · ₹200', aboutHlMatch: '10 पोरुथम विवाह जुळवणी · ₹400', aboutHlLang: '9 भारतीय भाषांमध्ये स्पष्ट मार्गदर्शन', aboutHlWa: 'थेट WhatsApp सहाय्य', followUs: 'आम्हाला फॉलो करा', youtubeChannel: 'आमचे YouTube चॅनेल पहा',
  categoryBreakdown: 'श्रेणीनुसार भविष्य', catHealth: 'आरोग्य', catMoney: 'पैसा / वित्त', catRelationship: 'नाते / कुटुंब', catCareer: 'करिअर / काम', catEducation: 'शिक्षण', catRemedy: 'आध्यात्मिक उपाय (परिहार)', ratingAria: 'मूल्यांकन {n} / 5', chandrashtamam: 'चंद्राष्टम', chandrashtamamDays: 'चंद्राष्टम दिवस', chandrashtamamHint: 'या कालावधीत चंद्राष्टम आहे. प्रवास आणि महत्त्वाच्या निर्णयांत काळजी घ्या.',
}

const bn: Pack = {
  navHome: 'হোম', navRasi: 'রাশিফল', navPanchangam: 'পঞ্জিকা', navCalendar: 'তামিল ক্যালেন্ডার', navBlog: 'নিবন্ধ', navVideos: 'ভিডিও', navConsult: 'পরামর্শ', navAi: 'কুষ্ঠি', navContact: 'যোগাযোগ', navServices: 'সেবা ও মূল্য',
  book: 'বুক করুন', bookWa: 'হোয়াটসঅ্যাপে বুক করুন', openMenu: 'মেনু খুলুন', closeMenu: 'মেনু বন্ধ করুন', close: 'বন্ধ করুন', backToTop: 'উপরে যান', waConsult: 'হোয়াটসঅ্যাপ পরামর্শ', language: 'ভাষা', chooseLanguage: 'ভাষা বেছে নিন',
  footerPages: 'পাতা', footerPolicies: 'নীতিমালা', footerNote: 'নোট', footerDisclaimer: 'জ্যোতিষ নির্দেশনা শুধুই পরামর্শ; এটি চিকিৎসা, আইনি বা আর্থিক পরামর্শ নয়।', ownerLabel: 'মালিক', byBusiness: 'দ্বারা', whatsappPhone: 'হোয়াটসঅ্যাপ / ফোন', email: 'ইমেইল',
  sampleBanner: 'নমুনা বিষয়বস্তু', sampleTag: 'নমুনা', loading: 'লোড হচ্ছে…',
  heroKicker: 'মোক্ষিতা জ্যোতিদম প্রদত্ত', heroLead: 'কুষ্ঠি, আজকের রাশিফল, পঞ্জিকা এবং কুষ্ঠি পরামর্শ — সারা ভারতের পরিবারের জন্য স্পষ্ট বৈদিক নির্দেশনা।', heroCtaRasi: 'আজকের রাশিফল', heroCtaConsult: 'পরামর্শ নিন', heroCtaJathagam: 'কুষ্ঠি রিপোর্ট',
  quote: '“আপনার জীবন প্রদীপের মতো জ্বলুক — প্রতিদিন আশা নিয়ে।”', quoteSub: 'স্পষ্ট বৈদিক জ্যোতিষ নির্দেশনা · Aanmeega Sudar by Mokshitha Jothidam',
  pillPanchangam: 'আজকের পঞ্জিকা', pillRasi: '১২ রাশির ফল', pillConsult: 'সরাসরি পরামর্শ',
  panchangamKicker: 'আজকের পঞ্জিকা', tithi: 'তিথি', nakshatra: 'নক্ষত্র', rahuKalam: 'রাহুকাল', nallaNeram: 'শুভ সময়', panchangamSoon: 'আজকের পঞ্জিকা শিগগির প্রকাশিত হবে।',
  rasiSectionTitle: 'রাশিফল', rasiSectionLead: 'মেষ থেকে মীন — আপনার রাশি বেছে পুরো ফল পড়ুন।',
  periodDaily: 'দৈনিক', periodWeekly: 'সাপ্তাহিক', periodMonthly: 'মাসিক', periodDailyHeading: 'দৈনিক ফল', periodWeeklyHeading: 'সাপ্তাহিক ফল', periodMonthlyHeading: 'মাসিক ফল',
  periodLeadDaily: 'আজকের', periodLeadWeekly: 'এই সপ্তাহের', periodLeadMonthly: 'এই মাসের',
  blogsTitle: 'সাম্প্রতিক নিবন্ধ', blogsAll: 'সব নিবন্ধ', videosTitle: 'ভিডিও', videosLead: 'আমাদের ইউটিউব চ্যানেলের সাম্প্রতিক ভিডিও।',
  consultTitle: 'পরামর্শ', consultLead: 'সব সেবা অনলাইনে।', servicesAll: 'সব সেবা ও মূল্য',
  aboutKicker: 'আমাদের সম্পর্কে', aboutLead: 'Aanmeega Sudar হলো Mokshitha Jothidam-এর জ্যোতিষ ওয়েবসাইট। মালিক: Selvaganapathi।', aboutMore: 'আরও জানুন',
  trustOnline: '১০০% অনলাইন রিপোর্ট', trustReply: '২ ঘণ্টায় উত্তর', trustMatch: 'বিবাহ মিল ও পূর্ণ কুষ্ঠি',
  readMore: 'আরও পড়ুন', readTimeMin: 'মিনিট', rasiPalanTitle: 'রাশিফল', rasiPalanLead: 'মেষ থেকে মীন — একটি রাশি বেছে নিন। দৈনিক, সাপ্তাহিক ও মাসিক ফল এখানে পড়ুন।',
  chooseRasi: 'রাশি বেছে নিন', palanSoon: 'এই সময়ের ফল শিগগির প্রকাশিত হবে।', luckyNumber: 'শুভ সংখ্যা', luckyColour: 'শুভ রং', luckyDirection: 'শুভ দিক', copyLink: 'লিংক কপি করুন', copied: 'কপি হয়েছে',
  prevRasi: 'আগের রাশি', nextRasi: 'পরের রাশি', otherPeriods: 'অন্যান্য সময়', shareImageCard: 'ছবি কার্ড শেয়ার করুন', shareWhatsApp: 'হোয়াটসঅ্যাপ', shareInstagram: 'Instagram', shareFacebook: 'Facebook', shareFailed: 'শেয়ার করা যায়নি। আবার চেষ্টা করুন।', shareIgHint: 'ছবি ডাউনলোড হয়েছে — Instagram-এ পোস্ট করুন।',
  blogsLead: 'আধ্যাত্মিকতা, মন্দির, পূজা, নবগ্রহ ও প্রতিকার নিয়ে নিবন্ধ।', blogsSoon: 'নিবন্ধ শিগগির আসছে।', articleTamilOnly: 'এই নিবন্ধটি এখন শুধু তামিল ভাষায় পাওয়া যাচ্ছে।', videosSoon: 'ভিডিও শিগগির আসছে।',
  consultPageTitle: 'জ্যোতিষ পরামর্শ', consultPageLead: 'সব পরামর্শ অনলাইনে।', priceTitle: 'সেবা ও মূল্য', priceLead: 'সব সেবা অনলাইনে; মূল্য ভারতীয় টাকায়।',
  aboutTitle: 'আমাদের সম্পর্কে', contactTitle: 'যোগাযোগ করুন', contactLead: 'হোয়াটসঅ্যাপ, ইমেইল বা নিচের ফর্ম দিয়ে যোগাযোগ করুন।',
  sendMessage: 'বার্তা পাঠান', name: 'নাম', phone: 'ফোন', message: 'বার্তা', sendWa: 'হোয়াটসঅ্যাপে পাঠান', sendEmail: 'ইমেইলে পাঠান', formNote: 'এই ফর্ম আপনার হোয়াটসঅ্যাপ বা ইমেইল অ্যাপ খোলে।',
  nameMessageRequired: 'নাম ও বার্তা প্রয়োজন।', notFoundTitle: 'পাতা পাওয়া যায়নি', notFoundLead: 'আপনি যে পাতা খুঁজছেন তা নেই বা সরানো হয়েছে।', goHome: 'হোমে যান',
  jathagamTitle: 'কুষ্ঠি রিপোর্ট', jathagamLead: 'জন্মের তথ্য দিন। লাহিড়ী অয়নাংশে কুষ্ঠি সঙ্গে সঙ্গে তৈরি হয়।', jathagamReady: 'আপনার কুষ্ঠি · কুষ্ঠি পরামর্শ',
  birthDetails: 'জন্মের তথ্য', genderM: 'পুরুষ', genderF: 'নারী', birthDate: 'জন্ম তারিখ', birthTime: 'জন্ম সময়', birthPlace: 'জন্মস্থান', computeChart: 'কুষ্ঠি তৈরি করুন', cancel: 'বাতিল',
  aiConsultTitle: 'কুষ্ঠি পরামর্শ', aiConsultLead: 'কুষ্ঠি আপনার কুষ্ঠি দেখে আপনার ভাষায় উত্তর দেন।', freeChat: '১টি বিনামূল্যে চ্যাট · কোনো পেমেন্ট নেই', askAi: 'কুষ্ঠিকে জিজ্ঞাসা করুন',
  lagna: 'লগ্ন', rasi: 'রাশি', dasaBhukti: 'বর্তমান দশা / ভুক্তি', rasiChart: 'রাশিচক্র', navamsa: 'নবাংশ', planets: 'গ্রহের অবস্থান', planet: 'গ্রহ', degree: 'ডিগ্রি', house: 'ভাব', strength: 'বল',
  vimshottari: 'বিংশোত্তরী দশা ভুক্তি', transitsToday: 'আজকের গোচর', generalPalan: 'সাধারণ ফল', downloadPdf: 'কুষ্ঠি PDF', edit: 'সম্পাদনা', newPerson: 'নতুন ব্যক্তি',
  plans: 'সাবস্ক্রিপশন পরিকল্পনা', services: 'সেবা', account: 'আমার অ্যাকাউন্ট', questionPlaceholder: 'আপনার প্রশ্ন লিখুন…', send: 'পাঠান',
  greetingAi: 'নমস্কার! আমি মোক্ষিতা জ্যোতিদমের কুষ্ঠি। আপনার কুষ্ঠি নিয়ে কী জানতে চান?', tapOne: 'এগুলোর একটি বেছে নিন:', aiDisclaimer: 'Jathagam উত্তর শুধুই জ্যোতিষ নির্দেশনা — নিশ্চয়তা নয়।', analysing: 'আপনার কুষ্ঠি দেখছি…',
  faqTitle: 'প্রায়শই জিজ্ঞাসিত প্রশ্ন', relatedLinks: 'সম্পর্কিত পাতা', linkHome: 'হোম', linkJathagam: 'কুষ্ঠি রিপোর্ট', linkRasi: 'আজকের রাশিফল', linkAi: 'কুষ্ঠি', linkServices: 'সেবা',
  seoLanding: 'Aanmeega Sudar, Mokshitha Jothidam প্রদত্ত, মালিক Selvaganapathi। কুষ্ঠি, রাশিফল, পঞ্জিকা এবং কুষ্ঠি পরামর্শ।',
  allRasis: '১২ রাশি', atAGlance: 'এক নজরে', downloadCard: 'কার্ড ডাউনলোড', founderAstrologer: 'প্রতিষ্ঠাতা ও জ্যোতিষী', interiorTrust: '১০০% অনলাইন · স্বচ্ছ INR মূল্য · Selvaganapathi-এর সরাসরি নির্দেশনা', yamagandam: 'যমগণ্ড', mostPopular: 'সবচেয়ে জনপ্রিয়', sendBirthDetails: 'জন্মের তথ্য পাঠান',
  aboutBody: 'Selvaganapathi-র নেতৃত্বে Mokshitha Jothidam ঐতিহ্যবাহী বৈদিক জ্যোতিষ সহজ ও স্পষ্টভাবে অনলাইনে পৌঁছে দেয় — কোষ্ঠী (জাতক), 10 পোরুথাম বিবাহ মিল, দৈনিক পঞ্জিকা এবং রাশিফল — সারা ভারতের পরিবারগুলির জন্য।', aboutHlReport: 'ব্যক্তিগত কোষ্ঠী রিপোর্ট · ₹200', aboutHlMatch: '10 পোরুথাম বিবাহ মিল · ₹400', aboutHlLang: '9টি ভারতীয় ভাষায় স্পষ্ট নির্দেশনা', aboutHlWa: 'সরাসরি WhatsApp সহায়তা', followUs: 'আমাদের অনুসরণ করুন', youtubeChannel: 'আমাদের YouTube চ্যানেল দেখুন',
  categoryBreakdown: 'বিভাগভিত্তিক ফল', catHealth: 'স্বাস্থ্য', catMoney: 'অর্থ / আর্থিক', catRelationship: 'সম্পর্ক / পরিবার', catCareer: 'কর্ম / পেশা', catEducation: 'শিক্ষা', catRemedy: 'আধ্যাত্মিক প্রতিকার', ratingAria: 'রেটিং {n} / ৫', chandrashtamam: 'চন্দ্রাষ্টম', chandrashtamamDays: 'চন্দ্রাষ্টম দিন', chandrashtamamHint: 'এই সময়ে চন্দ্রাষ্টম রয়েছে। ভ্রমণ ও গুরুত্বপূর্ণ সিদ্ধান্তে সতর্ক থাকুন।',
}

const gu: Pack = {
  navHome: 'હોમ', navRasi: 'રાશિફળ', navPanchangam: 'પંચાંગ', navCalendar: 'તમિલ કેલેન્ડર', navBlog: 'લેખો', navVideos: 'વીડિયો', navConsult: 'સલાહ', navAi: 'કુંડળી', navContact: 'સંપર્ક', navServices: 'સેવાઓ અને શુલ્ક',
  book: 'બુક કરો', bookWa: 'વોટ્સએપ પર બુક કરો', openMenu: 'મેનુ ખોલો', closeMenu: 'મેનુ બંધ કરો', close: 'બંધ કરો', backToTop: 'ઉપર જાઓ', waConsult: 'વોટ્સએપ સલાહ', language: 'ભાષા', chooseLanguage: 'ભાષા પસંદ કરો',
  footerPages: 'પૃષ્ઠો', footerPolicies: 'નીતિઓ', footerNote: 'નોંધ', footerDisclaimer: 'જ્યોતિષ માર્ગદર્શન માત્ર સલાહ છે; આ તબીબી, કાનૂની કે નાણાકીય સલાહ નથી.', ownerLabel: 'માલિક', byBusiness: 'દ્વારા', whatsappPhone: 'વોટ્સએપ / ફોન', email: 'ઈમેલ',
  sampleBanner: 'નમૂના સામગ્રી', sampleTag: 'નમૂનો', loading: 'લોડ થઈ રહ્યું છે…',
  heroKicker: 'મોક્ષિતા જ્યોતિડમ દ્વારા', heroLead: 'કુંડળી, આજનું રાશિફળ, પંચાંગ અને કુંડળી સલાહ — ભારતના પરિવારો માટે સ્પષ્ટ વૈદિક માર્ગદર્શન.', heroCtaRasi: 'આજનું રાશિફળ', heroCtaConsult: 'સલાહ લો', heroCtaJathagam: 'કુંડળી અહેવાલ',
  quote: '“તમારું જીવન દીવાની જેમ ઝળહળે — દરરોજ આશા સાથે.”', quoteSub: 'સ્પષ્ટ વૈદિક જ્યોતિષ માર્ગદર્શન · Aanmeega Sudar by Mokshitha Jothidam',
  pillPanchangam: 'આજનું પંચાંગ', pillRasi: '12 રાશિનું ફળ', pillConsult: 'સીધી સલાહ',
  panchangamKicker: 'આજનું પંચાંગ', tithi: 'તિથિ', nakshatra: 'નક્ષત્ર', rahuKalam: 'રાહુકાળ', nallaNeram: 'શુભ સમય', panchangamSoon: 'આજનું પંચાંગ ટૂંક સમયમાં પ્રકાશિત થશે.',
  rasiSectionTitle: 'રાશિફળ', rasiSectionLead: 'મેષથી મીન સુધી — તમારી રાશિ પસંદ કરીને પૂરું ફળ વાંચો.',
  periodDaily: 'દૈનિક', periodWeekly: 'સાપ્તાહિક', periodMonthly: 'માસિક', periodDailyHeading: 'દૈનિક ફળ', periodWeeklyHeading: 'સાપ્તાહિક ફળ', periodMonthlyHeading: 'માસિક ફળ',
  periodLeadDaily: 'આજનું', periodLeadWeekly: 'આ અઠવાડિયાનું', periodLeadMonthly: 'આ મહિનાનું',
  blogsTitle: 'તાજા લેખો', blogsAll: 'બધા લેખો', videosTitle: 'વીડિયો', videosLead: 'અમારી યુટ્યુબ ચેનલના તાજા વીડિયો.',
  consultTitle: 'સલાહ', consultLead: 'બધી સેવાઓ ઑનલાઇન છે.', servicesAll: 'બધી સેવાઓ અને શુલ્ક',
  aboutKicker: 'અમારા વિશે', aboutLead: 'Aanmeega Sudar એ Mokshitha Jothidam ની જ્યોતિષ વેબસાઇટ છે. માલિક: Selvaganapathi.', aboutMore: 'વધુ જાણો',
  trustOnline: '100% ઑનલાઇન અહેવાલ', trustReply: '2 કલાકમાં જવાબ', trustMatch: 'લગ્ન મેળ અને પૂરી કુંડળી',
  readMore: 'વધુ વાંચો', readTimeMin: 'મિનિટ', rasiPalanTitle: 'રાશિફળ', rasiPalanLead: 'મેષથી મીન સુધી — એક રાશિ પસંદ કરો. દૈનિક, સાપ્તાહિક અને માસિક ફળ અહીં વાંચો.',
  chooseRasi: 'રાશિ પસંદ કરો', palanSoon: 'આ સમયગાળાનું ફળ ટૂંક સમયમાં પ્રકાશિત થશે.', luckyNumber: 'શુભ અંક', luckyColour: 'શુભ રંગ', luckyDirection: 'શુભ દિશા', copyLink: 'લિંક કૉપિ કરો', copied: 'કૉપિ થયું',
  prevRasi: 'પાછલી રાશિ', nextRasi: 'આગલી રાશિ', otherPeriods: 'અન્ય સમયગાળા', shareImageCard: 'ચિત્ર કાર્ડ શેર કરો', shareWhatsApp: 'વોટ્સએપ', shareInstagram: 'Instagram', shareFacebook: 'Facebook', shareFailed: 'શેર થઈ શક્યું નહીં. ફરી પ્રયાસ કરો.', shareIgHint: 'ચિત્ર ડાઉનલોડ થયું — Instagram પર પોસ્ટ કરો.',
  blogsLead: 'અધ્યાત્મ, મંદિર, પૂજા, નવગ્રહ અને ઉપાય પરના લેખો.', blogsSoon: 'લેખો ટૂંક સમયમાં.', articleTamilOnly: 'આ લેખ હાલમાં ફક્ત તમિલમાં ઉપલબ્ધ છે.', videosSoon: 'વીડિયો ટૂંક સમયમાં.',
  consultPageTitle: 'જ્યોતિષ સલાહ', consultPageLead: 'બધી સલાહ ઑનલાઇન છે.', priceTitle: 'સેવાઓ અને શુલ્ક', priceLead: 'બધી સેવાઓ ઑનલાઇન છે; શુલ્ક ભારતીય રૂપિયામાં છે.',
  aboutTitle: 'અમારા વિશે', contactTitle: 'સંપર્ક કરો', contactLead: 'વોટ્સએપ, ઈમેલ અથવા નીચેના ફોર્મથી સંપર્ક કરો.',
  sendMessage: 'સંદેશ મોકલો', name: 'નામ', phone: 'ફોન', message: 'સંદેશ', sendWa: 'વોટ્સએપ પર મોકલો', sendEmail: 'ઈમેલથી મોકલો', formNote: 'આ ફોર્મ તમારી વોટ્સએપ અથવા ઈમેલ એપ ખોલે છે.',
  nameMessageRequired: 'નામ અને સંદેશ જરૂરી છે.', notFoundTitle: 'પૃષ્ઠ મળ્યું નથી', notFoundLead: 'તમે શોધેલું પૃષ્ઠ ઉપલબ્ધ નથી અથવા ખસેડાયું છે.', goHome: 'હોમ પર જાઓ',
  jathagamTitle: 'કુંડળી અહેવાલ', jathagamLead: 'જન્મ વિગતો ભરો. લાહિરી અયનાંશ પર કુંડળી તરત તૈયાર થાય છે.', jathagamReady: 'તમારી કુંડળી · કુંડળી સલાહ',
  birthDetails: 'જન્મ વિગતો', genderM: 'પુરુષ', genderF: 'સ્ત્રી', birthDate: 'જન્મ તારીખ', birthTime: 'જન્મ સમય', birthPlace: 'જન્મ સ્થળ', computeChart: 'કુંડળી બનાવો', cancel: 'રદ કરો',
  aiConsultTitle: 'કુંડળી સલાહ', aiConsultLead: 'કુંડળી તમારી કુંડળી જોઈને તમારી ભાષામાં જવાબ આપે છે.', freeChat: '1 મફત ચેટ · કોઈ ચુકવણી નહીં', askAi: 'કુંડળીને પૂછો',
  lagna: 'લગ્ન', rasi: 'રાશિ', dasaBhukti: 'હાલની દશા / ભુક્તિ', rasiChart: 'રાશિ ચક્ર', navamsa: 'નવમાંશ', planets: 'ગ્રહ સ્થિતિ', planet: 'ગ્રહ', degree: 'અંશ', house: 'ભાવ', strength: 'બળ',
  vimshottari: 'વિંશોત્તરી દશા ભુક્તિ', transitsToday: 'આજનું ગોચર', generalPalan: 'સામાન્ય ફળ', downloadPdf: 'કુંડળી PDF', edit: 'સંપાદિત કરો', newPerson: 'નવી વ્યક્તિ',
  plans: 'સબ્સ્ક્રિપ્શન યોજનાઓ', services: 'સેવાઓ', account: 'મારું ખાતું', questionPlaceholder: 'તમારો પ્રશ્ન લખો…', send: 'મોકલો',
  greetingAi: 'નમસ્તે! હું મોક્ષિતા જ્યોતિડમનો કુંડળી છું. તમારી કુંડળી વિશે શું પૂછવું છે?', tapOne: 'આમાંથી એક પસંદ કરો:', aiDisclaimer: 'Jathagam જવાબો માત્ર જ્યોતિષ માર્ગદર્શન છે — ખાતરી નથી.', analysing: 'તમારી કુંડળી જોઈ રહ્યો છું…',
  faqTitle: 'વારંવાર પૂછાતા પ્રશ્નો', relatedLinks: 'સંબંધિત પૃષ્ઠો', linkHome: 'હોમ', linkJathagam: 'કુંડળી અહેવાલ', linkRasi: 'આજનું રાશિફળ', linkAi: 'કુંડળી', linkServices: 'સેવાઓ',
  seoLanding: 'Aanmeega Sudar, Mokshitha Jothidam દ્વારા, માલિક Selvaganapathi. કુંડળી, રાશિફળ, પંચાંગ અને કુંડળી સલાહ.',
  allRasis: '12 રાશિ', atAGlance: 'એક નજરમાં', downloadCard: 'કાર્ડ ડાઉનલોડ', founderAstrologer: 'સ્થાપક અને જ્યોતિષી', interiorTrust: '100% ઑનલાઇન · પારદર્શક INR શુલ્ક · Selvaganapathiનું સીધું માર્ગદર્શન', yamagandam: 'યમગંડ', mostPopular: 'સૌથી લોકપ્રિય', sendBirthDetails: 'જન્મ વિગતો મોકલો',
  aboutBody: 'Selvaganapathiના નેતૃત્વ હેઠળ Mokshitha Jothidam પરંપરાગત વૈદિક જ્યોતિષને સરળ અને સ્પષ્ટ રીતે ઑનલાઇન રજૂ કરે છે — જન્માક્ષર (જાતક), 10 પોરુથમ લગ્ન મેળ, દૈનિક પંચાંગ અને રાશિફળ — સમગ્ર ભારતના પરિવારો માટે.', aboutHlReport: 'વ્યક્તિગત જન્માક્ષર અહેવાલ · ₹200', aboutHlMatch: '10 પોરુથમ લગ્ન મેળ · ₹400', aboutHlLang: '9 ભારતીય ભાષાઓમાં સ્પષ્ટ માર્ગદર્શન', aboutHlWa: 'સીધો WhatsApp સહયોગ', followUs: 'અમને ફૉલો કરો', youtubeChannel: 'અમારી YouTube ચેનલ જુઓ',
  categoryBreakdown: 'શ્રેણીવાર ફળ', catHealth: 'આરોગ્ય', catMoney: 'નાણાં / ધન', catRelationship: 'સંબંધ / પરિવાર', catCareer: 'કારકિર્દી / કામ', catEducation: 'શિક્ષણ', catRemedy: 'આધ્યાત્મિક ઉપાય (પરિહાર)', ratingAria: 'રેટિંગ {n} / 5', chandrashtamam: 'ચંદ્રાષ્ટમ', chandrashtamamDays: 'ચંદ્રાષ્ટમ દિવસો', chandrashtamamHint: 'આ સમયગાળામાં ચંદ્રાષ્ટમ છે. પ્રવાસ અને મહત્વના નિર્ણયોમાં સાવધાની રાખો.',
}

export const MESSAGES: Record<Lang, Messages> = { ta, en, hi, te, ml, kn, mr, bn, gu }

export function t(lang: Lang, key: keyof Messages): string {
  return MESSAGES[lang][key] || MESSAGES.en[key] || MESSAGES.ta[key]
}

export function assertMessagesComplete(): void {
  const keys = Object.keys(ta) as (keyof Messages)[]
  for (const lang of LANGS) {
    for (const k of keys) {
      if (!MESSAGES[lang][k]) throw new Error(`Missing translation ${lang}.${k}`)
    }
  }
}

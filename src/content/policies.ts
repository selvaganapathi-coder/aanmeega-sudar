import { DELIVERY, REFUND, SITE } from '../config/site.ts'
import { PRICE_LIST } from '../config/services.ts'
import type { Lang } from '../i18n/languages.ts'
import { isExtraPolicyLang, POLICY_I18N } from './policiesI18n.ts'

/**
 * Full text of the website-verification pages (Terms, Privacy, Refund & Cancellation,
 * Service Delivery, Disclaimer). Tamil first, then English. Business facts come from
 * src/config/site.ts so they are spelled the same everywhere.
 * Inline markup: **bold** only.
 */
export interface PolicySection {
  h: string
  p: string[]
}
export interface Policy {
  path: string
  titleTa: string
  titleEn: string
  descriptionEn: string
  ta: PolicySection[]
  en: PolicySection[]
}

const B = SITE.businessName
const BT = SITE.businessNameTa
const days = REFUND.undeliveredRefundBusinessDays
const contactTa = `மின்னஞ்சல்: ${SITE.email} · வாட்ஸ்அப் / தொலைபேசி: ${SITE.phone}`
const contactEn = `Email: ${SITE.email} · WhatsApp / phone: ${SITE.phone}`
const priceLineEn = PRICE_LIST.map((s) => `${s.titleEn} — ₹${s.priceInr}`).join('; ')
const priceLineTa = PRICE_LIST.map((s) => `${s.titleTa} — ₹${s.priceInr}`).join('; ')

const cancelTa = REFUND.refundOnCancelBeforeWork
  ? `பணி தொடங்குவதற்கு முன் ரத்து செய்தால், செலுத்திய முழுத் தொகையும் ${days} வேலை நாட்களுக்குள் திருப்பி அளிக்கப்படும்.`
  : 'கீழே உள்ள "சேவை வழங்க இயலாத நிலை" தவிர, செலுத்திய தொகை திருப்பி அளிக்கப்படாது.'
const cancelEn = REFUND.refundOnCancelBeforeWork
  ? `If you cancel before work starts, the full amount paid is refunded within ${days} business days.`
  : 'Apart from the undelivered-service case described below, payments are not refundable.'

export const POLICIES: Record<'terms' | 'privacy' | 'refund' | 'delivery' | 'disclaimer', Policy> = {
  terms: {
    path: '/terms',
    titleTa: 'விதிமுறைகள் மற்றும் நிபந்தனைகள்',
    titleEn: 'Terms & Conditions',
    descriptionEn: `Terms and conditions for using the ${SITE.brandEn} website and booking online astrology services from ${B}.`,
    ta: [
      { h: '1. அறிமுகம்', p: [`இந்த இணையதளம் (${SITE.brandTa} / ${SITE.brandEn}) **${B}** (${BT}) நிறுவனத்தால் நடத்தப்படுகிறது. சட்டப்பூர்வ பெயர்: ${SITE.legalNameTa}. இந்த இணையதளத்தைப் பயன்படுத்துவதன் மூலமோ, எங்கள் சேவையை முன்பதிவு செய்வதன் மூலமோ, கீழே உள்ள விதிமுறைகளை நீங்கள் ஏற்றுக்கொள்கிறீர்கள்.`] },
      { h: '2. சேவைகள்', p: [`நாங்கள் ஆன்லைன் ஜோதிட சேவைகளை வழங்குகிறோம்: ${priceLineTa}. அனைத்துச் சேவைகளும் டிஜிட்டல் / ஆன்லைன் முறையில் மட்டுமே வழங்கப்படும்; எந்தப் பொருளும் அனுப்பப்படுவதில்லை.`] },
      { h: '3. தகுதி', p: ['சேவையை முன்பதிவு செய்ய நீங்கள் 18 வயது நிரம்பியவராக இருக்க வேண்டும். குழந்தைகள் அல்லது பிறருக்காக முன்பதிவு செய்தால், அவர்களின் விவரங்களைப் பகிர உங்களுக்கு அனுமதி இருக்க வேண்டும்.'] },
      { h: '4. முன்பதிவு மற்றும் கட்டணம்', p: ['அனைத்து விலைகளும் இந்திய ரூபாயில் (INR) குறிப்பிடப்பட்டுள்ளன; காட்டப்படும் விலையே இறுதியானது. சேவை தொடங்கும் முன் முழுத் தொகையும் முன்கூட்டியே செலுத்தப்பட வேண்டும்.', 'முன்பதிவு செய்ய: (1) முன்பதிவின்போது வழங்கப்படும் கட்டண முறையில் பணம் செலுத்தவும்; (2) பணம் செலுத்திய ஸ்கிரீன்ஷாட், பிறந்த தேதி, நேரம், இடம் ஆகியவற்றை வாட்ஸ்அப்பில் அனுப்பவும்; (3) பணம் உறுதியான பின் சேவை வழங்கப்படும்.'] },
      { h: '5. நீங்கள் தரும் தகவல்', p: ['ஜாதகக் கணிப்பு நீங்கள் தரும் பிறந்த தேதி, நேரம், இடம் ஆகியவற்றின் துல்லியத்தைச் சார்ந்தது. தவறான அல்லது முழுமையற்ற விவரங்களால் ஏற்படும் பிழைகளுக்கு நாங்கள் பொறுப்பல்ல.'] },
      { h: '6. சேவை வழங்கல்', p: [`அறிக்கைகள் மற்றும் பதில்கள் ${DELIVERY.replyTa} ${DELIVERY.channelsTa} மூலம் வழங்கப்படும். நேரடி அழைப்பு ஆலோசனைக்கான நேரம் வாட்ஸ்அப்பில் முடிவு செய்யப்படும். விவரங்களுக்கு "சேவை வழங்கல் கொள்கை" பக்கத்தைப் பார்க்கவும்.`] },
      { h: '7. ரத்து மற்றும் பணம் திருப்பல்', p: ['டிஜிட்டல் சேவை வழங்கப்பட்ட பின் பணம் திருப்பி அளிக்கப்படாது. பணி தொடங்குவதற்கு முன் மட்டுமே ரத்து செய்ய முடியும். முழு விவரங்களுக்கு "பணம் திருப்பல் மற்றும் ரத்துக் கொள்கை" பக்கத்தைப் பார்க்கவும்.'] },
      { h: '8. ஜோதிட வழிகாட்டலின் தன்மை', p: ['எங்கள் பதில்கள் பாரம்பரிய ஜோதிட அடிப்படையிலான வழிகாட்டல் மட்டுமே. அவை மருத்துவ, சட்ட, நிதி அல்லது உளவியல் ஆலோசனை அல்ல; எந்த முடிவுக்கும் உத்தரவாதம் இல்லை. "பொறுப்புத் துறப்பு" பக்கத்தைப் பார்க்கவும்.'] },
      { h: '9. ஏற்கத்தக்க பயன்பாடு', p: ['இணையதளத்தைச் சட்டவிரோதமாகவோ, பிறருக்குத் தீங்கு விளைவிக்கும் வகையிலோ, தளத்தின் செயல்பாட்டைப் பாதிக்கும் வகையிலோ பயன்படுத்தக் கூடாது. ஆலோசனையின்போது மரியாதையான மொழியைப் பயன்படுத்தவும்.'] },
      { h: '10. அறிவுசார் சொத்து', p: [`இணையதளத்தில் உள்ள உரை, படங்கள், சின்னம் மற்றும் அறிக்கைகள் ${B} நிறுவனத்துக்கு உரியவை. உங்களுக்கு வழங்கப்படும் அறிக்கை உங்கள் தனிப்பட்ட பயன்பாட்டுக்கு மட்டுமே; வணிக நோக்கில் மறுவெளியீடு செய்யக் கூடாது.`] },
      { h: '11. பொறுப்பு வரம்பு', p: ['சட்டம் அனுமதிக்கும் அளவுக்கு, எந்தச் சேவை தொடர்பான எங்கள் மொத்தப் பொறுப்பும் அந்தச் சேவைக்கு நீங்கள் செலுத்திய தொகையைத் தாண்டாது. எங்கள் வழிகாட்டலின் அடிப்படையில் நீங்கள் எடுக்கும் முடிவுகளால் ஏற்படும் மறைமுக இழப்புகளுக்கு நாங்கள் பொறுப்பல்ல.'] },
      { h: '12. தனியுரிமை', p: ['உங்கள் தனிப்பட்ட தகவல்களை எவ்வாறு கையாள்கிறோம் என்பது "தனியுரிமைக் கொள்கை" பக்கத்தில் விளக்கப்பட்டுள்ளது.'] },
      { h: '13. மாற்றங்கள்', p: ['இந்த விதிமுறைகளை அவ்வப்போது புதுப்பிக்கலாம். புதுப்பிக்கப்பட்ட தேதி இந்தப் பக்கத்தில் காட்டப்படும். ஏற்கனவே பணம் செலுத்திய முன்பதிவுகளுக்கு, அப்போது இருந்த விதிமுறைகளே பொருந்தும்.'] },
      { h: '14. ஆளும் சட்டம்', p: ['இந்த விதிமுறைகள் இந்தியச் சட்டங்களுக்கு உட்பட்டவை. எந்தத் தகராறும் இந்தியாவில் உள்ள உரிய நீதிமன்றங்களின் அதிகார வரம்புக்கு உட்பட்டது.'] },
      { h: '15. தொடர்பு', p: [contactTa] },
    ],
    en: [
      { h: '1. Introduction', p: [`This website (${SITE.brandEn} / ${SITE.brandTa}) is operated by **${B}** (${BT}). Legal name: ${SITE.legalName}. By using this website or booking any of our services, you agree to these Terms & Conditions.`] },
      { h: '2. Services', p: [`We provide online astrology services: ${priceLineEn}. All services are digital and delivered online only; no physical goods are shipped.`] },
      { h: '3. Eligibility', p: ['You must be at least 18 years old to book a service. If you book on behalf of a child or another person, you confirm that you are allowed to share their details with us.'] },
      { h: '4. Booking and payment', p: ['All prices are in Indian Rupees (INR) and the price shown is the final price. The full amount is payable in advance, before the service begins.', 'To book: (1) pay using the payment method provided at the time of booking; (2) send the payment screenshot together with the date, time and place of birth on WhatsApp; (3) the service begins once the payment is confirmed.'] },
      { h: '5. Information you provide', p: ['Astrological work depends on the accuracy of the date, time and place of birth you give us. We are not responsible for errors caused by incorrect or incomplete details.'] },
      { h: '6. Delivery', p: [`Reports and written answers are delivered on ${DELIVERY.channelsEn} ${DELIVERY.replyEn}. Live call consultations are scheduled with you over WhatsApp. See our Service Delivery Policy for details.`] },
      { h: '7. Cancellation and refunds', p: ['Payments are not refunded once a digital service has been delivered. A booking can be cancelled only before work on it starts. See our Refund & Cancellation Policy for full details.'] },
      { h: '8. Nature of astrology guidance', p: ['Our answers are guidance based on traditional astrology. They are not medical, legal, financial or psychological advice, and no particular outcome is guaranteed. Please read our Disclaimer.'] },
      { h: '9. Acceptable use', p: ['You must not use this website unlawfully, to harm others, or in any way that disrupts the site. Please use respectful language during consultations.'] },
      { h: '10. Intellectual property', p: [`The text, images, logo and reports on this website belong to ${B}. Reports delivered to you are for your personal use only and may not be republished commercially.`] },
      { h: '11. Limitation of liability', p: ['To the extent permitted by law, our total liability for any service is limited to the amount you paid for that service. We are not liable for indirect losses arising from decisions you make based on our guidance.'] },
      { h: '12. Privacy', p: ['How we handle your personal information is explained in our Privacy Policy.'] },
      { h: '13. Changes', p: ['We may update these terms from time to time; the date of the last update is shown on this page. Bookings already paid for are governed by the terms in force at the time of payment.'] },
      { h: '14. Governing law', p: ['These terms are governed by the laws of India. Any dispute is subject to the jurisdiction of the competent courts in India.'] },
      { h: '15. Contact', p: [contactEn] },
    ],
  },

  privacy: {
    path: '/privacy',
    titleTa: 'தனியுரிமைக் கொள்கை',
    titleEn: 'Privacy Policy',
    descriptionEn: `How ${B} collects, uses and protects your personal information.`,
    ta: [
      { h: '1. யார் நாங்கள்', p: [`இந்த இணையதளமும் சேவைகளும் **${B}** (${BT}) நிறுவனத்தால் வழங்கப்படுகின்றன. சட்டப்பூர்வ பெயர்: ${SITE.legalNameTa}. உங்கள் தனிப்பட்ட தகவல்களுக்குப் பொறுப்பானவர்கள் நாங்களே.`] },
      { h: '2. நாங்கள் சேகரிக்கும் தகவல்கள்', p: ['பெயர், வாட்ஸ்அப் / தொலைபேசி எண், மின்னஞ்சல்; பிறந்த தேதி, நேரம், இடம்; திருமணப் பொருத்தம் / தம்பதிகள் அறிக்கைக்கு இருவரின் பிறப்பு விவரங்கள்; நீங்கள் கேட்கும் கேள்வி; பணம் செலுத்திய ஸ்கிரீன்ஷாட் அல்லது பரிவர்த்தனை எண்.', 'உங்கள் கார்டு, வங்கிக் கணக்கு அல்லது UPI PIN விவரங்களை நாங்கள் சேகரிப்பதோ சேமிப்பதோ இல்லை.'] },
      { h: '3. தகவலைப் பயன்படுத்தும் விதம்', p: ['நீங்கள் கேட்ட சேவையை வழங்க, பணம் செலுத்தியதை உறுதிசெய்ய, உங்களைத் தொடர்புகொள்ள, சட்டப்படி தேவையான பதிவுகளைப் பராமரிக்க மட்டுமே பயன்படுத்துகிறோம். உங்கள் அனுமதியின்றி விளம்பரச் செய்திகளை அனுப்ப மாட்டோம்.'] },
      { h: '4. தகவல் பகிர்வு', p: ['உங்கள் தகவல்களை நாங்கள் விற்பதில்லை. சேவை வழங்கத் தேவையான அளவுக்கு மட்டுமே பின்வருவோருடன் பகிரப்படலாம்: வாட்ஸ்அப் (Meta), மின்னஞ்சல் சேவை (Google), இணையதள ஹோஸ்டிங் மற்றும் தரவுத்தள சேவைகள் (Cloudflare, Supabase), கட்டணச் சேவை வழங்குநர்கள்; சட்டப்படி கோரப்பட்டால் அரசு அமைப்புகள்.'] },
      { h: '5. சேமிப்புக் காலம்', p: ['சேவை வழங்கவும், அதைத் தொடர்ந்த கேள்விகளுக்குப் பதிலளிக்கவும் தேவையான காலம் வரை — அதிகபட்சம் 12 மாதங்கள் — பிறப்பு விவரங்களையும் அறிக்கைகளையும் வைத்திருப்போம்; நீங்கள் கேட்டால் முன்னதாகவே நீக்குவோம். பணப் பரிவர்த்தனைப் பதிவுகள் சட்டம் கோரும் காலம் வரை வைக்கப்படும்.'] },
      { h: '6. பாதுகாப்பு', p: ['உங்கள் தகவல்களைப் பாதுகாக்க நியாயமான தொழில்நுட்ப மற்றும் நிர்வாக நடவடிக்கைகளை எடுக்கிறோம். இணையதளம் HTTPS மூலம் இயங்குகிறது; நிர்வாகப் பகுதி கடவுச்சொல் மூலம் பாதுகாக்கப்பட்டுள்ளது.'] },
      { h: '7. உங்கள் உரிமைகள்', p: ['டிஜிட்டல் தனிநபர் தரவுப் பாதுகாப்புச் சட்டம், 2023-இன் படி, உங்கள் தகவல்களைப் பார்க்க, திருத்த, நீக்கக் கோர, ஒப்புதலைத் திரும்பப் பெற உங்களுக்கு உரிமை உண்டு. கோரிக்கையை மின்னஞ்சல் அல்லது வாட்ஸ்அப்பில் அனுப்பவும்; 30 நாட்களுக்குள் பதிலளிப்போம்.'] },
      { h: '8. குக்கீகள் மற்றும் பார்வையாளர் பகுப்பாய்வு', p: ['நிர்வாக உள்நுழைவு, வேகமான ஏற்றம், மற்றும் தனிப் பார்வையாளர்களை எண்ணுவதற்காக உலாவியின் சேமிப்பை (local storage / cache) பயன்படுத்துகிறோம். பார்வையாளர் எண் சாதனத்தில் உருவாக்கப்படும் சீரற்ற குறியீடு மட்டுமே; பெயர், தொலைபேசி, மின்னஞ்சல் அல்லது IP முகவரி இந்த எண்ணிக்கைக்காக சேமிக்கப்படுவதில்லை.', 'இணையதளத்தை மேம்படுத்த, பார்வையாளர்கள் எங்கிருந்து வருகிறார்கள், எந்தப் பக்கங்களைப் பார்க்கிறார்கள், சாதனம், மொழி, வருகை மூலம், எங்கு தட்டுகிறார்கள் மற்றும் உருட்டுகிறார்கள் என்பதை அறிய Google Analytics 4 மற்றும் Microsoft Clarity (வெப்ப வரைபடம் மற்றும் அமர்வுப் பதிவு) ஆகிய இலவச கருவிகளைப் பயன்படுத்தலாம். இவை குக்கீகளைப் பயன்படுத்தலாம். பெயர், தொலைபேசி, மின்னஞ்சல், பிறப்பு விவரம் போன்ற தனிப்பட்ட தகவல்கள் இந்தப் பகுப்பாய்வுக்கு அனுப்பப்படுவதில்லை; பதிவுகளில் படிவ உள்ளீடுகள் மறைக்கப்படும். தனிப்பட்ட தரவு விற்கப்படுவதில்லை. நிர்வாகப் பக்கங்கள் கண்காணிக்கப்படுவதில்லை.'] },
      { h: '9. குழந்தைகள்', p: ['18 வயதுக்குட்பட்டவர்களின் விவரங்கள் பெற்றோர் அல்லது பாதுகாவலர் மூலம் மட்டுமே பெறப்படும்.'] },
      { h: '10. குறைதீர்ப்பு அலுவலர் மற்றும் தொடர்பு', p: [`குறைதீர்ப்பு அலுவலர்: ${SITE.legalNameTa}. ${contactTa}`] },
      { h: '11. மாற்றங்கள்', p: ['இந்தக் கொள்கையைப் புதுப்பித்தால், புதிய தேதியுடன் இந்தப் பக்கத்தில் வெளியிடுவோம்.'] },
    ],
    en: [
      { h: '1. Who we are', p: [`This website and its services are provided by **${B}** (${BT}). Legal name: ${SITE.legalName}. We are responsible for your personal information.`] },
      { h: '2. Information we collect', p: ['Your name, WhatsApp / phone number and email; date, time and place of birth; for marriage matching or the couple report, the birth details of both people; the question you ask; and the payment screenshot or transaction reference.', 'We do not collect or store your card, bank account or UPI PIN details.'] },
      { h: '3. How we use it', p: ['Only to deliver the service you asked for, confirm your payment, contact you about your request, and keep records required by law. We will not send you promotional messages without your consent.'] },
      { h: '4. Sharing', p: ['We do not sell your information. It is shared only as needed to provide the service, with: WhatsApp (Meta), our email provider (Google), website hosting and database providers (Cloudflare, Supabase), payment service providers, and government authorities when required by law.'] },
      { h: '5. Retention', p: ['We keep birth details and reports only as long as needed to deliver the service and answer follow-up questions, and for no more than 12 months, or less if you ask us to delete them. Payment records are kept for as long as the law requires.'] },
      { h: '6. Security', p: ['We take reasonable technical and organisational measures to protect your information. The website is served over HTTPS and the admin area is password-protected.'] },
      { h: '7. Your rights', p: ['Under the Digital Personal Data Protection Act, 2023, you may ask to access, correct or delete your information, or withdraw your consent. Send your request by email or WhatsApp; we will reply within 30 days.'] },
      { h: '8. Cookies and visitor analytics', p: ['We use browser storage (local storage / cache) for admin sign-in, faster loading, and counting unique visitors. The visitor id is a random code created on the device. No name, phone number, email or IP address is stored for this count.', 'To improve the website we may use free visitor analytics from Google Analytics 4 and Microsoft Clarity (heatmaps and session recordings). These tools show where visitors come from, which pages they open, device, language, traffic source, and where people tap and scroll. They may use cookies. We do not send personal data such as names, phone numbers, email addresses or birth details to these tools, and form inputs are masked in recordings. We do not sell personal data. Admin pages are not tracked.'] },
      { h: '9. Children', p: ['Details of anyone under 18 are accepted only from a parent or guardian.'] },
      { h: '10. Grievance officer and contact', p: [`Grievance officer: ${SITE.legalName}. ${contactEn}`] },
      { h: '11. Changes', p: ['If we update this policy, we will publish the new version on this page with its date.'] },
    ],
  },

  refund: {
    path: '/refund-policy',
    titleTa: 'பணம் திருப்பல் மற்றும் ரத்துக் கொள்கை',
    titleEn: 'Refund & Cancellation Policy',
    descriptionEn: `Refund and cancellation policy for online astrology services from ${B}.`,
    ta: [
      { h: '1. பொது', p: [`**${B}** வழங்கும் அனைத்துச் சேவைகளும் உங்கள் பிறப்பு விவரங்களின் அடிப்படையில் தனிப்பட்ட முறையில் தயாரிக்கப்படும் டிஜிட்டல் சேவைகள்.`] },
      { h: '2. சேவை வழங்கப்பட்ட பின் பணம் திருப்பல் இல்லை', p: ['அறிக்கை, பதில் அல்லது நேரடி அழைப்பு ஆலோசனை வழங்கப்பட்ட பின், எந்தச் சூழலிலும் பணம் திருப்பி அளிக்கப்படாது.'] },
      { h: '3. ரத்து', p: ['பணி தொடங்குவதற்கு முன் மட்டுமே முன்பதிவை ரத்து செய்ய முடியும். ரத்து செய்ய வாட்ஸ்அப் அல்லது மின்னஞ்சலில் தெரிவிக்கவும். பணி தொடங்கிய பின் ரத்து செய்ய இயலாது.', cancelTa] },
      { h: '4. சேவை வழங்க இயலாத நிலை', p: [`பணம் செலுத்திய சேவையை எங்களால் வழங்க இயலவில்லை என்றால், செலுத்திய முழுத் தொகையும் ${days} வேலை நாட்களுக்குள் நீங்கள் பணம் செலுத்திய அதே முறைக்குத் திருப்பி அளிக்கப்படும்.`] },
      { h: '5. கோரிக்கை அனுப்புவது எப்படி', p: [`பணம் செலுத்திய ஸ்கிரீன்ஷாட் அல்லது பரிவர்த்தனை எண்ணுடன் ${SITE.email} என்ற மின்னஞ்சலுக்கு அல்லது வாட்ஸ்அப் ${SITE.phone} எண்ணுக்கு அனுப்பவும்.`] },
      { h: '6. தொடர்பு', p: [contactTa] },
    ],
    en: [
      { h: '1. General', p: [`All services from **${B}** are digital services prepared personally from your birth details.`] },
      { h: '2. No refunds once delivered', p: ['Once a report, answer or live call consultation has been delivered, the payment is not refundable under any circumstances.'] },
      { h: '3. Cancellation', p: ['A booking can be cancelled only before work on it starts. To cancel, message us on WhatsApp or email. Once work has started, the booking cannot be cancelled.', cancelEn] },
      { h: '4. If we cannot deliver the service', p: [`If we are unable to deliver a service you have paid for, we will refund the full amount to your original payment method within ${days} business days.`] },
      { h: '5. How to make a request', p: [`Email ${SITE.email} or WhatsApp ${SITE.phone} with your payment screenshot or transaction reference.`] },
      { h: '6. Contact', p: [contactEn] },
    ],
  },

  delivery: {
    path: '/service-delivery',
    titleTa: 'சேவை வழங்கல் கொள்கை',
    titleEn: 'Service Delivery Policy',
    descriptionEn: `How and when ${B} delivers its online astrology services. Digital only; nothing is shipped.`,
    ta: [
      { h: '1. டிஜிட்டல் சேவை மட்டும்', p: [`**${B}** வழங்கும் அனைத்துச் சேவைகளும் டிஜிட்டல் / ஆன்லைன் சேவைகள். எந்தப் பொருளும் அஞ்சல் அல்லது கூரியர் மூலம் அனுப்பப்படுவதில்லை; எனவே கப்பல் / டெலிவரிக் கட்டணம் இல்லை.`] },
      { h: '2. வழங்கும் முறை', p: [`அறிக்கைகள் (PDF உட்பட) மற்றும் எழுத்துப் பதில்கள் ${DELIVERY.channelsTa} மூலம் அனுப்பப்படும். நேரடி ஜோதிட ஆலோசனை தொலைபேசி அல்லது வாட்ஸ்அப் அழைப்பில் நடைபெறும்.`] },
      { h: '3. வழங்கும் காலம்', p: [`பணம் செலுத்திய ஸ்கிரீன்ஷாட், பிறந்த தேதி, நேரம், இடம் ஆகியவை வாட்ஸ்அப்பில் கிடைத்து, பணம் உறுதியான பின், ${DELIVERY.replyHours} மணி நேரத்துக்குள் பதில் வழங்கப்படும்.`, 'நேரடி அழைப்பு ஆலோசனைக்கான நேரம் வாட்ஸ்அப்பில் உங்களுடன் கலந்து முடிவு செய்யப்படும்.'] },
      { h: '4. தாமதம்', p: [`எதிர்பாராத காரணத்தால் தாமதமானால், உடனே வாட்ஸ்அப் அல்லது மின்னஞ்சலில் தெரிவிப்போம். சேவையை வழங்கவே இயலவில்லை என்றால், முழுத் தொகையும் ${days} வேலை நாட்களுக்குள் திருப்பி அளிக்கப்படும் ("பணம் திருப்பல் மற்றும் ரத்துக் கொள்கை" பார்க்கவும்).`] },
      { h: '5. உங்கள் பொறுப்பு', p: ['சரியான வாட்ஸ்அப் எண், மின்னஞ்சல் மற்றும் முழுமையான பிறப்பு விவரங்களைத் தரவும். விவரங்கள் முழுமையாகக் கிடைத்த பின்பே வழங்கும் காலம் தொடங்கும்.'] },
      { h: '6. தொடர்பு', p: [contactTa] },
    ],
    en: [
      { h: '1. Digital services only', p: [`All services from **${B}** are digital, online services. Nothing physical is shipped by post or courier, so there are no shipping charges.`] },
      { h: '2. How we deliver', p: [`Reports (including PDFs) and written answers are sent on ${DELIVERY.channelsEn}. Live astrology consultations take place on a phone or WhatsApp call.`] },
      { h: '3. Delivery time', p: [`Once we have your payment screenshot and your date, time and place of birth on WhatsApp, and the payment is confirmed, the reply is delivered within ${DELIVERY.replyHours} hours.`, 'Live call consultations are scheduled with you over WhatsApp at a mutually agreed time.'] },
      { h: '4. Delays', p: [`If an unexpected delay occurs, we will tell you promptly on WhatsApp or email. If we cannot deliver the service at all, the full amount is refunded within ${days} business days (see our Refund & Cancellation Policy).`] },
      { h: '5. Your part', p: ['Please give a correct WhatsApp number and email and complete birth details. The delivery time starts once we have complete details.'] },
      { h: '6. Contact', p: [contactEn] },
    ],
  },

  disclaimer: {
    path: '/disclaimer',
    titleTa: 'பொறுப்புத் துறப்பு',
    titleEn: 'Disclaimer',
    descriptionEn: `Astrology guidance from ${B} is not medical, legal or financial advice.`,
    ta: [
      { h: '1. வழிகாட்டல் மட்டுமே', p: [`**${B}** வழங்கும் ஜோதிடப் பதில்கள், அறிக்கைகள், ராசி பலன் மற்றும் பஞ்சாங்கம் ஆகியவை பாரம்பரிய ஜோதிட நம்பிக்கைகளின் அடிப்படையிலான ஆன்மீக வழிகாட்டல் மட்டுமே.`] },
      { h: '2. தொழில்முறை ஆலோசனை அல்ல', p: ['ஜோதிட வழிகாட்டல் மருத்துவ, சட்ட, நிதி அல்லது உளவியல் ஆலோசனை அல்ல; அவற்றுக்கு மாற்றும் அல்ல. உடல்நலம், சட்டம், பணம், முதலீடு தொடர்பான முடிவுகளுக்குத் தகுதியான மருத்துவர், வழக்கறிஞர் அல்லது நிதி ஆலோசகரை அணுகவும்.', 'ஆரோக்கியம் பற்றிய கேள்விக்கான பதில் மருத்துவ நோயறிதலோ சிகிச்சையோ அல்ல. மருத்துவ அவசரநிலையில் உடனே மருத்துவரை அணுகவும்.'] },
      { h: '3. உத்தரவாதம் இல்லை', p: ['எந்தக் குறிப்பிட்ட முடிவும் நிகழும் என்று நாங்கள் உத்தரவாதம் தருவதில்லை. எங்கள் வழிகாட்டலின் அடிப்படையில் எடுக்கும் முடிவுகள் முழுவதும் உங்கள் பொறுப்பு.'] },
      { h: '4. பொதுவான உள்ளடக்கம்', p: ['இணையதளத்தில் வரும் ராசி பலன் அனைவருக்குமான பொதுவான பலன்; தனிப்பட்ட ஜாதகத்தைப் பொறுத்து மாறுபடலாம்.'] },
      { h: '5. தொடர்பு', p: [contactTa] },
    ],
    en: [
      { h: '1. Guidance only', p: [`The astrology answers, reports, rasi palan and panchangam from **${B}** are spiritual guidance based on traditional astrological beliefs.`] },
      { h: '2. Not professional advice', p: ['Astrology guidance is not medical, legal, financial or psychological advice, and is not a substitute for it. For decisions about health, legal matters, money or investments, please consult a qualified doctor, lawyer or financial adviser.', 'An answer to a health question is not a medical diagnosis or treatment. In a medical emergency, contact a doctor immediately.'] },
      { h: '3. No guarantee', p: ['We do not guarantee any particular outcome. Decisions you make based on our guidance are entirely your own responsibility.'] },
      { h: '4. General content', p: ['Rasi palan published on this website is general and may differ from what an individual horoscope shows.'] },
      { h: '5. Contact', p: [contactEn] },
    ],
  },
}

export type PolicyId = keyof typeof POLICIES

export function policyTitle(id: PolicyId, lang: Lang): string {
  const p = POLICIES[id]
  if (lang === 'ta') return p.titleTa
  if (lang === 'en') return p.titleEn
  return isExtraPolicyLang(lang) ? POLICY_I18N[lang].title[id] : p.titleEn
}

export function policyDescription(id: PolicyId, lang: Lang): string {
  const p = POLICIES[id]
  if (lang === 'ta' || lang === 'en') return p.descriptionEn
  return isExtraPolicyLang(lang) ? POLICY_I18N[lang].description[id] : p.descriptionEn
}

export function policySections(id: PolicyId, lang: Lang): PolicySection[] {
  const p = POLICIES[id]
  if (lang === 'ta') return p.ta
  if (lang === 'en') return p.en
  return isExtraPolicyLang(lang) ? POLICY_I18N[lang][id] : p.en
}

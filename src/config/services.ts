import type { PricedService } from '../content/types.ts'

/**
 * The owner's price list (Chairman, 6 Dec 2026). All services are online. Used by the
 * Services & Pricing page, the policy pages and the sample consultation cards.
 * Edit prices here. No GST is charged (the business is not GST-registered).
 */
export const PRICE_LIST: PricedService[] = [
  {
    slug: 'one-question', featured: false, priceInr: 100,
    titleTa: 'ஒரு கேள்விக்கு பதில்', titleEn: 'Answer to one question',
    descTa: 'வேலை / திருமணம் / பணம் / ஆரோக்கியம் — இவற்றில் ஏதேனும் ஒரு கேள்விக்கு ஜாதக அடிப்படையில் பதில்.',
    descEn: 'An answer, based on your horoscope, to one question about job, marriage, money or health.',
    deliverableTa: 'வாட்ஸ்அப் அல்லது மின்னஞ்சலில் எழுத்துப் பதில்', deliverableEn: 'Written reply on WhatsApp or email',
    deliveryModes: ['whatsapp', 'email'], imageUrl: '/images/service-question-640.webp',
  },
  {
    slug: 'horoscope-report', featured: true, priceInr: 200,
    titleTa: 'முழு ஜாதக அறிக்கை', titleEn: 'Full horoscope report',
    descTa: 'உங்கள் பிறந்த தேதி, நேரம், இடம் அடிப்படையில் முழு ஜாதக அறிக்கை — தமிழ் PDF.',
    descEn: 'A complete horoscope report from your date, time and place of birth, as a Tamil PDF.',
    deliverableTa: 'தமிழ் PDF — வாட்ஸ்அப் / மின்னஞ்சல்', deliverableEn: 'Tamil PDF on WhatsApp or email',
    deliveryModes: ['whatsapp', 'email'], imageUrl: '/images/consult-jathagam-640.webp',
  },
  {
    slug: 'yearly-forecast-2027', featured: false, priceInr: 300,
    titleTa: 'வருட பலன் 2027', titleEn: 'Yearly forecast 2027',
    descTa: '2027 ஆம் ஆண்டுக்கான உங்கள் ஜாதக அடிப்படையிலான வருட பலன்.',
    descEn: 'Your personal yearly forecast for 2027, based on your horoscope.',
    deliverableTa: 'வாட்ஸ்அப் அல்லது மின்னஞ்சலில் அறிக்கை', deliverableEn: 'Report on WhatsApp or email',
    deliveryModes: ['whatsapp', 'email'], imageUrl: '/images/service-yearly-640.webp',
  },
  {
    slug: 'marriage-matching', featured: true, priceInr: 400,
    titleTa: 'திருமண பொருத்தம்', titleEn: 'Marriage matching',
    descTa: '10 பொருத்தங்கள் மற்றும் மணமகன், மணமகள் இருவரின் ஜாதகமும் — PDF.',
    descEn: 'Ten-porutham compatibility check with both horoscopes, as a PDF.',
    deliverableTa: 'PDF — வாட்ஸ்அப் / மின்னஞ்சல்', deliverableEn: 'PDF on WhatsApp or email',
    deliveryModes: ['whatsapp', 'email'], imageUrl: '/images/consult-wedding-640.webp',
  },
  {
    slug: 'couple-report', featured: false, priceInr: 300,
    titleTa: 'தம்பதிகள் இருவருக்கும் முழு அறிக்கை + உறவு ஆய்வு', titleEn: 'Full report for both partners + relationship analysis',
    descTa: 'கணவன், மனைவி இருவருக்கும் முழு ஜாதக அறிக்கை மற்றும் உறவு ஆய்வு.',
    descEn: 'Full horoscope reports for both partners, plus an analysis of the relationship.',
    deliverableTa: 'வாட்ஸ்அப் அல்லது மின்னஞ்சலில் அறிக்கை', deliverableEn: 'Report on WhatsApp or email',
    deliveryModes: ['whatsapp', 'email'], imageUrl: '/images/service-couple-640.webp',
  },
  {
    slug: 'live-consultation', featured: true, priceInr: 1000,
    titleTa: 'நேரடி ஜோதிட ஆலோசனை (Live Call)', titleEn: 'Live astrology consultation by call',
    descTa: 'உங்கள் கேள்விகளுக்கு தொலைபேசி / வாட்ஸ்அப் அழைப்பில் நேரடியாக பதில். நேரம் வாட்ஸ்அப்பில் முன்பதிவு செய்யப்படும்.',
    descEn: 'Your questions answered live on a phone or WhatsApp call. The call time is scheduled over WhatsApp.',
    deliverableTa: 'தொலைபேசி / வாட்ஸ்அப் அழைப்பு', deliverableEn: 'Phone or WhatsApp call',
    deliveryModes: ['phone', 'whatsapp'], imageUrl: '/images/hero-deepam-640.webp',
  },
]

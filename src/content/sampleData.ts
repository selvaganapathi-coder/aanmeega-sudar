import type { BlogPost, BlogTranslation, ConsultationService, Panchangam, RasiPalan, Video } from './types.ts'
import { resolveBlogPost } from './blogI18n.ts'
import { PRICE_LIST } from '../config/services.ts'
import { bookingMessage } from '../config/booking.ts'
import { RASIS, PERIODS, SAMPLE_LABEL } from './rasi.ts'
import { PREFIXED_LANGS, type Lang } from '../i18n/languages.ts'
import { MESSAGES } from '../i18n/messages.ts'
import { rasiName } from '../i18n/rasiNames.ts'
import { addDays, startOfMonth, startOfWeek, todayIST } from '../lib/dates.ts'

/**
 * Built-in sample content, used until Supabase is connected.
 * Every prediction and panchangam value is placeholder text, labelled "மாதிரி உள்ளடக்கம் / Sample content".
 * Service names and prices are the owner's real price list (6 Dec 2026).
 */

const SAMPLE_PALAN_TEXT: Record<Exclude<Lang, 'ta'>, (sign: string, heading: string) => string> = {
  en: (sign, heading) => `Sample content — ${heading} for ${sign} will appear here. This is placeholder copy for layout preview only, not a real forecast.`,
  hi: (sign, heading) => `नमूना सामग्री — यहाँ ${sign} का ${heading} दिखाई देगा। यह वास्तविक भविष्यवाणी नहीं है, केवल लेआउट देखने के लिए है।`,
  te: (sign, heading) => `నమూనా సమాచారం — ఇక్కడ ${sign} రాశి ${heading} కనిపిస్తుంది. ఇది నిజమైన జ్యోతిష్య ఫలితం కాదు, లేఅవుట్ పరిశీలన కోసం మాత్రమే.`,
  ml: (sign, heading) => `സാമ്പിൾ ഉള്ളടക്കം — ഇവിടെ ${sign} രാശിയുടെ ${heading} കാണാം. ഇത് യഥാർത്ഥ പ്രവചനമല്ല; ലേഔട്ട് പരിശോധിക്കാൻ മാത്രമാണ്.`,
  kn: (sign, heading) => `ಮಾದರಿ ವಿಷಯ — ಇಲ್ಲಿ ${sign} ರಾಶಿಯ ${heading} ಕಾಣಿಸುತ್ತದೆ. ಇದು ನಿಜವಾದ ಭವಿಷ್ಯವಾಣಿಯಲ್ಲ; ವಿನ್ಯಾಸವನ್ನು ನೋಡಲು ಮಾತ್ರ.`,
  mr: (sign, heading) => `नमुना मजकूर — येथे ${sign} राशीचे ${heading} दिसेल. हे प्रत्यक्ष भविष्यकथन नाही; फक्त मांडणी पाहण्यासाठी आहे.`,
  bn: (sign, heading) => `নমুনা বিষয়বস্তু — এখানে ${sign} রাশির ${heading} দেখা যাবে। এটি প্রকৃত পূর্বাভাস নয়, কেবল লেআউট দেখার জন্য।`,
  gu: (sign, heading) => `નમૂના સામગ્રી — અહીં ${sign} રાશિનું ${heading} દેખાશે. આ વાસ્તવિક આગાહી નથી, ફક્ત લેઆઉટ જોવા માટે છે.`,
}

export function sampleRasiPalan(today = todayIST()): RasiPalan[] {
  const starts = { daily: today, weekly: startOfWeek(today), monthly: startOfMonth(today) }
  const out: RasiPalan[] = []
  for (const r of RASIS) {
    for (const p of PERIODS) {
      const translations: Partial<Record<Lang, string>> = {}
      for (const l of PREFIXED_LANGS) {
        const m = MESSAGES[l]
        const heading = p.key === 'daily' ? m.periodDailyHeading : p.key === 'weekly' ? m.periodWeeklyHeading : m.periodMonthlyHeading
        translations[l] = SAMPLE_PALAN_TEXT[l as Exclude<Lang, 'ta'>](rasiName(l, r.slug), heading)
      }
      out.push({
        rasi: r.slug,
        period: p.key,
        periodStart: starts[p.key],
        body: `மாதிரி உள்ளடக்கம் — இங்கே ${r.ta} ராசிக்கான ${p.heading} வரும். இது உண்மையான கணிப்பு அல்ல; வடிவமைப்பைப் பார்க்க மட்டுமே.`,
        translations,
        luckyNumber: 'மாதிரி எண்',
        luckyColour: 'மாதிரி நிறம்',
        luckyDirection: 'மாதிரி திசை',
        isSample: true,
      })
    }
  }
  return out
}

export function samplePanchangam(today = todayIST()): Panchangam[] {
  return [0, -1, -2].map((d) => ({
    id: `sample-pan-${d}`,
    date: addDays(today, d),
    tithi: 'மாதிரி திதி',
    nakshatram: 'மாதிரி நட்சத்திரம்',
    yogam: 'மாதிரி யோகம்',
    rahuKalam: 'மாதிரி நேரம்',
    yamagandam: 'மாதிரி நேரம்',
    nallaNeram: 'மாதிரி நேரம்',
    published: true,
    notes: `${SAMPLE_LABEL} — உண்மையான பஞ்சாங்கம் இங்கே வரும்.`,
    isSample: true,
  }))
}

const sampleBody = (n: string) => `
<p>${SAMPLE_LABEL} — இங்கே கட்டுரையின் முதல் பத்தி வரும். இதில் எந்த ஜோதிடக் கணிப்பும் இல்லை; வடிவமைப்பைப் பார்க்க மட்டுமே இந்த உரை உள்ளது.</p>
<p>மாதிரி உரை — இங்கே ${n} பத்தி வரும். தமிழ் உடல் எழுத்து இங்கே சுமார் 1.8 வரி இடைவெளியில், படிக்க எளிதாக அமையும். உண்மையான கட்டுரை பதிவதற்கு முன் இந்த இடம் மாதிரியாகவே இருக்கும்.</p>
<h2>மாதிரி துணைத் தலைப்பு</h2>
<p>மாதிரி உரை — கோயில், பூஜை, நவக்கிரகம் மற்றும் பரிகாரம் குறித்த உண்மையான உள்ளடக்கம் பின்னர் சேர்க்கப்படும்.</p>
<ul><li>மாதிரி பட்டியல் உருப்படி ஒன்று</li><li>மாதிரி பட்டியல் உருப்படி இரண்டு</li></ul>`

const taVersion = (title: string, excerpt: string, bodyHtml: string, coverAlt: string, seoDescription?: string): BlogTranslation => ({
  lang: 'ta', title, excerpt, bodyHtml, coverAlt, seoDescription, published: true,
})

/** Labelled English sample written for layout checks. Other languages stay empty until the owner writes them. */
const sampleEnglishTemple = (): BlogTranslation => ({
  lang: 'en',
  title: 'Sample article — temple lamps',
  excerpt: 'Sample English text for the article layout. This is not a real prediction.',
  bodyHtml: `<p>${SAMPLE_LABEL} — This English sample shows how a manually written article looks. It is placeholder copy for layout only.</p>
<p>The owner writes each language in the admin panel. Empty languages stay unpublished until that writing is saved.</p>
<h2>Sample subheading</h2>
<p>Temple, puja, navagraha and remedy articles will appear here after they are written.</p>
<ul><li>Sample list item one</li><li>Sample list item two</li></ul>`,
  coverAlt: 'South Indian temple gopuram in golden light — sample image',
  seoTitle: 'Sample article — temple lamps · Aanmeega Sudar',
  seoDescription: 'Sample English article for Aanmeega Sudar layout checks.',
  published: true,
})

function samplePost(
  partial: Omit<BlogPost, 'translations' | 'contentLang' | 'fallback' | 'availableLangs' | 'title' | 'excerpt' | 'bodyHtml' | 'coverAlt'> & {
    ta: BlogTranslation
    extra?: BlogTranslation[]
  },
): BlogPost {
  const translations: BlogPost['translations'] = { ta: partial.ta }
  for (const t of partial.extra ?? []) translations[t.lang] = t
  const { ta, extra: _extra, ...rest } = partial
  void _extra
  return resolveBlogPost({
    ...rest,
    title: ta.title,
    excerpt: ta.excerpt,
    bodyHtml: ta.bodyHtml,
    coverAlt: ta.coverAlt,
    seoDescription: ta.seoDescription,
    translations,
    contentLang: 'ta',
    fallback: false,
    availableLangs: [],
  }, 'ta')
}

export function sampleBlogPosts(today = todayIST()): BlogPost[] {
  const base = { author: 'மோக்ஷிதா ஜோதிடம்', status: 'published' as const, isSample: true, readMinutes: 3 }
  return [
    samplePost({ ...base, id: 'sample-1', slug: 'sample-article-temple', coverUrl: '/images/blog-temple.webp', category: 'கட்டுரை', publishedAt: today, ta: taVersion('மாதிரிக் கட்டுரை — இங்கே தலைப்பு வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('இரண்டாம்'), 'தென்னிந்திய கோபுரம் — பொன் ஒளி, மாதிரி படம்', 'மாதிரிக் கட்டுரை — ஆன்மீகச் சுடர் (Sample article).'), extra: [sampleEnglishTemple()] }),
    samplePost({ ...base, id: 'sample-2', slug: 'sample-article-pooja', coverUrl: '/images/blog-pooja.webp', category: 'பஞ்சாங்கம்', publishedAt: addDays(today, -3), ta: taVersion('மாதிரிக் கட்டுரை — இரண்டாம் தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('இரண்டாம்'), 'பூஜை அலங்காரம் — விளக்குகளும் பூக்களும், மாதிரி படம்') }),
    samplePost({ ...base, id: 'sample-3', slug: 'sample-article-planets', coverUrl: '/images/blog-planets.webp', category: 'ஆலோசனை', publishedAt: addDays(today, -7), ta: taVersion('மாதிரிக் கட்டுரை — மூன்றாம் தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('மூன்றாம்'), 'நவக்கிரகத் தோற்றம் — பொன் கோள்கள், மாதிரி படம்') }),
    samplePost({ ...base, id: 'sample-4', slug: 'sample-article-remedies', coverUrl: '/images/blog-remedies.webp', category: 'பரிகாரம்', publishedAt: addDays(today, -15), ta: taVersion('மாதிரிக் கட்டுரை — நான்காம் தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('நான்காம்'), 'பரிகாரப் பொருட்கள் — மாதிரி படம்') }),
    samplePost({ ...base, id: 'sample-5', slug: 'sample-article-kolam', coverUrl: '/images/blog-kolam.webp', category: 'பஞ்சாங்கம்', publishedAt: addDays(today, -20), ta: taVersion('மாதிரிக் கட்டுரை — கோலம் பற்றிய தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('ஐந்தாம்'), 'காலைக் கோலமும் விளக்கும் — மாதிரி படம், அசல் சித்திரம்') }),
    samplePost({ ...base, id: 'sample-6', slug: 'sample-article-lamps', coverUrl: '/images/blog-river-lamps.webp', category: 'கட்டுரை', publishedAt: addDays(today, -25), ta: taVersion('மாதிரிக் கட்டுரை — தீபங்கள் பற்றிய தலைப்பு இங்கே வரும்', 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', sampleBody('ஆறாம்'), 'ஆற்றில் மிதக்கும் விளக்குகள் — மாதிரி படம், அசல் சித்திரம்') }),
  ]
}

export function sampleVideos(today = todayIST()): Video[] {
  return [
    { id: 'sample-v1', youtubeId: '', title: 'மாதிரி வீடியோ — இங்கே தலைப்பு வரும்', durationLabel: 'மாதிரி நேரம் 00:00', thumbnailUrl: '/images/video-festival-lamps-640.webp', publishedAt: today, sortOrder: 1, published: true, isSample: true },
    { id: 'sample-v2', youtubeId: '', title: 'மாதிரி வீடியோ — இரண்டாம் தலைப்பு', durationLabel: 'மாதிரி நேரம் 00:00', thumbnailUrl: '/images/blog-remedies-640.webp', publishedAt: addDays(today, -4), sortOrder: 2, published: true, isSample: true },
    { id: 'sample-v3', youtubeId: '', title: 'மாதிரி வீடியோ — மூன்றாம் தலைப்பு', durationLabel: 'மாதிரி நேரம் 00:00', thumbnailUrl: '/images/hero-deepam-640.webp', publishedAt: addDays(today, -9), sortOrder: 3, published: true, isSample: true },
  ]
}

/** Consultation cards in sample mode: generated from the owner's price list. */
export function sampleConsultations(): ConsultationService[] {
  return PRICE_LIST.map((p, i) => ({
    id: `svc-${p.slug}`,
    titleTa: p.titleTa,
    titleEn: p.titleEn,
    descTa: p.descTa,
    whatsappText: bookingMessage(p),
    priceInr: p.priceInr,
    imageUrl: p.imageUrl,
    featured: p.featured,
    sortOrder: i + 1,
    active: true,
  }))
}

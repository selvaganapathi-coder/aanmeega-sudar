import type { BlogPost, ConsultationService, Panchangam, RasiPalan, Video } from './types.ts'
import { PRICE_LIST } from '../config/services.ts'
import { bookingMessage } from '../config/booking.ts'
import { RASIS, PERIODS, SAMPLE_LABEL } from './rasi.ts'
import { addDays, startOfMonth, startOfWeek, todayIST } from '../lib/dates.ts'

/**
 * Built-in sample content, used until Supabase is connected.
 * Every prediction and panchangam value is placeholder text, labelled "மாதிரி உள்ளடக்கம் / Sample content".
 * Service names and prices are the owner's real price list (6 Dec 2026).
 */

export function sampleRasiPalan(today = todayIST()): RasiPalan[] {
  const starts = { daily: today, weekly: startOfWeek(today), monthly: startOfMonth(today) }
  const out: RasiPalan[] = []
  for (const r of RASIS) {
    for (const p of PERIODS) {
      out.push({
        rasi: r.slug,
        period: p.key,
        periodStart: starts[p.key],
        body: `${SAMPLE_LABEL} — இங்கே ${r.ta} ராசிக்கான ${p.heading} வரும். இது உண்மையான கணிப்பு அல்ல; வடிவமைப்பைப் பார்க்க மட்டுமே.`,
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

export function sampleBlogPosts(today = todayIST()): BlogPost[] {
  const base = { author: 'மோக்ஷிதா ஜோதிடம்', status: 'published' as const, isSample: true, readMinutes: 3 }
  return [
    { ...base, id: 'sample-1', slug: 'sample-article-temple', title: 'மாதிரிக் கட்டுரை — இங்கே தலைப்பு வரும்', excerpt: 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', bodyHtml: sampleBody('இரண்டாம்'), coverUrl: '/images/blog-temple.webp', coverAlt: 'தென்னிந்திய கோபுரம் — பொன் ஒளி, மாதிரி படம்', category: 'கட்டுரை', publishedAt: today, seoDescription: 'மாதிரிக் கட்டுரை — ஆன்மீகச் சுடர் (Sample article).' },
    { ...base, id: 'sample-2', slug: 'sample-article-pooja', title: 'மாதிரிக் கட்டுரை — இரண்டாம் தலைப்பு இங்கே வரும்', excerpt: 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', bodyHtml: sampleBody('இரண்டாம்'), coverUrl: '/images/blog-pooja.webp', coverAlt: 'பூஜை அலங்காரம் — விளக்குகளும் பூக்களும், மாதிரி படம்', category: 'பஞ்சாங்கம்', publishedAt: addDays(today, -3) },
    { ...base, id: 'sample-3', slug: 'sample-article-planets', title: 'மாதிரிக் கட்டுரை — மூன்றாம் தலைப்பு இங்கே வரும்', excerpt: 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', bodyHtml: sampleBody('மூன்றாம்'), coverUrl: '/images/blog-planets.webp', coverAlt: 'நவக்கிரகத் தோற்றம் — பொன் கோள்கள், மாதிரி படம்', category: 'ஆலோசனை', publishedAt: addDays(today, -7) },
    { ...base, id: 'sample-4', slug: 'sample-article-remedies', title: 'மாதிரிக் கட்டுரை — நான்காம் தலைப்பு இங்கே வரும்', excerpt: 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', bodyHtml: sampleBody('நான்காம்'), coverUrl: '/images/blog-remedies.webp', coverAlt: 'பரிகாரப் பொருட்கள் — மாதிரி படம்', category: 'பரிகாரம்', publishedAt: addDays(today, -15) },
    { ...base, id: 'sample-5', slug: 'sample-article-kolam', title: 'மாதிரிக் கட்டுரை — கோலம் பற்றிய தலைப்பு இங்கே வரும்', excerpt: 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', bodyHtml: sampleBody('ஐந்தாம்'), coverUrl: '/images/blog-kolam.webp', coverAlt: 'காலைக் கோலமும் விளக்கும் — மாதிரி படம், அசல் சித்திரம்', category: 'பஞ்சாங்கம்', publishedAt: addDays(today, -20) },
    { ...base, id: 'sample-6', slug: 'sample-article-lamps', title: 'மாதிரிக் கட்டுரை — தீபங்கள் பற்றிய தலைப்பு இங்கே வரும்', excerpt: 'மாதிரி உரை — இங்கே சுருக்கமான அறிமுகம் வரும்.', bodyHtml: sampleBody('ஆறாம்'), coverUrl: '/images/blog-river-lamps.webp', coverAlt: 'ஆற்றில் மிதக்கும் விளக்குகள் — மாதிரி படம், அசல் சித்திரம்', category: 'கட்டுரை', publishedAt: addDays(today, -25) },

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

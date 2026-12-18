/**
 * Static route list for prerendered meta tags and sitemap.xml (used by scripts/postbuild.mjs).
 * Pure module: no JSX, no import.meta.env.
 */
import { SITE } from '../config/site.ts'
import { PRICE_LIST } from '../config/services.ts'
import { POLICIES } from '../content/policies.ts'
import { RASIS } from '../content/rasi.ts'
import { sampleBlogPosts } from '../content/sampleData.ts'
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, pageTitle } from './meta.ts'

export interface RouteMeta {
  path: string
  title: string
  description: string
  image: string
  type?: 'website' | 'article'
  priority: number
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly'
}

export interface PostMeta {
  slug: string
  title: string
  excerpt: string
  image: string
}

export function staticRoutes(): RouteMeta[] {
  const r = (path: string, t: string | undefined, description: string, priority: number, changefreq: RouteMeta['changefreq'], image = DEFAULT_OG_IMAGE): RouteMeta => ({
    path, title: pageTitle(t), description, image, priority, changefreq,
  })
  return [
    r('/', undefined, DEFAULT_DESCRIPTION, 1, 'daily', DEFAULT_OG_IMAGE),
    r('/home', undefined, DEFAULT_DESCRIPTION, 0.5, 'daily', DEFAULT_OG_IMAGE),
    r('/rasi-palan', 'ராசி பலன்', 'மேஷம் முதல் மீனம் வரை — தினசரி, வார, மாத ராசி பலன். ஆன்மீகச் சுடர் · Mokshitha Jothidam.', 0.9, 'daily'),
    ...RASIS.map((x) => r(`/rasi-palan/${x.slug}`, `${x.ta} ராசி பலன் · ${x.en}`, `${x.ta} (${x.en}) — தினசரி, வார, மாத ராசி பலன். ${SITE.brandTa} · ${SITE.businessName}.`, 0.8, 'daily')),
    r('/blog', 'கட்டுரைகள்', 'ஆன்மீகம், கோயில், பூஜை, நவக்கிரகம், பரிகாரம் — ஆன்மீகச் சுடர் தமிழ்க் கட்டுரைகள்.', 0.8, 'weekly'),
    r('/videos', 'வீடியோக்கள்', 'ஆன்மீகச் சுடர் YouTube வீடியோக்கள்.', 0.6, 'weekly'),
    r('/consultation', 'ஆலோசனை · Consultation', `Online astrology consultation with ${SITE.businessName} on WhatsApp, email and phone.`, 0.8, 'monthly'),
    r('/pricing', 'சேவைகள் & கட்டணம் · Services & Pricing', `Online astrology services and prices in INR from ${SITE.businessName}: ${PRICE_LIST.map((s) => `${s.titleEn} ₹${s.priceInr}`).join(', ')}.`, 0.8, 'monthly'),
    r('/ai-jothidar', 'AI ஜோதிடர் · AI Jothidar', `AI Jothidar by ${SITE.businessName}: exact Lahiri (sidereal) Tamil horoscope chart, dasa-bhukti, transits, answers to your questions in Tamil, Jathagam PDF and monthly plans from ₹99.`, 0.8, 'weekly'),
    r('/about', 'எங்களைப் பற்றி · About Us', `About ${SITE.businessName} (${SITE.businessNameTa}) — Tamil astrology guidance and online consultations.`, 0.6, 'yearly'),
    r('/contact', 'தொடர்பு · Contact Us', `Contact ${SITE.businessName}: email ${SITE.email}, WhatsApp / phone ${SITE.phone}.`, 0.6, 'yearly'),
    ...Object.values(POLICIES).map((p) => r(p.path, `${p.titleTa} · ${p.titleEn}`, p.descriptionEn, 0.3, 'yearly')),
  ]
}

export function samplePosts(): PostMeta[] {
  return sampleBlogPosts().map((p) => ({ slug: p.slug, title: p.title, excerpt: p.seoDescription || p.excerpt, image: p.coverUrl }))
}

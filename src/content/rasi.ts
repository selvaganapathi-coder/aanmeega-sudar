import type { RasiSlug, Period } from './types.ts'
export type { RasiSlug, Period }

export type Accent = 'pink' | 'teal' | 'gold' | 'orange'

export interface RasiInfo {
  slug: RasiSlug
  ta: string
  en: string
  accent: Accent
}

export const RASIS: RasiInfo[] = [
  { slug: 'mesham', ta: 'மேஷம்', en: 'Mesham (Aries)', accent: 'pink' },
  { slug: 'rishabam', ta: 'ரிஷபம்', en: 'Rishabam (Taurus)', accent: 'teal' },
  { slug: 'mithunam', ta: 'மிதுனம்', en: 'Mithunam (Gemini)', accent: 'gold' },
  { slug: 'kadagam', ta: 'கடகம்', en: 'Kadagam (Cancer)', accent: 'orange' },
  { slug: 'simmam', ta: 'சிம்மம்', en: 'Simmam (Leo)', accent: 'gold' },
  { slug: 'kanni', ta: 'கன்னி', en: 'Kanni (Virgo)', accent: 'teal' },
  { slug: 'thulam', ta: 'துலாம்', en: 'Thulam (Libra)', accent: 'gold' },
  { slug: 'viruchigam', ta: 'விருச்சிகம்', en: 'Viruchigam (Scorpio)', accent: 'pink' },
  { slug: 'dhanusu', ta: 'தனுசு', en: 'Dhanusu (Sagittarius)', accent: 'orange' },
  { slug: 'magaram', ta: 'மகரம்', en: 'Magaram (Capricorn)', accent: 'teal' },
  { slug: 'kumbam', ta: 'கும்பம்', en: 'Kumbam (Aquarius)', accent: 'gold' },
  { slug: 'meenam', ta: 'மீனம்', en: 'Meenam (Pisces)', accent: 'teal' },
]

export const RASI_BY_SLUG: Record<RasiSlug, RasiInfo> = Object.fromEntries(
  RASIS.map((r) => [r.slug, r]),
) as Record<RasiSlug, RasiInfo>

export const isRasiSlug = (s: string | undefined): s is RasiSlug => !!s && s in RASI_BY_SLUG

export const PERIODS: { key: Period; ta: string; heading: string; en: string }[] = [
  { key: 'daily', ta: 'தினசரி', heading: 'தினசரி பலன்', en: 'Daily' },
  { key: 'weekly', ta: 'வார', heading: 'வார பலன்', en: 'Weekly' },
  { key: 'monthly', ta: 'மாத', heading: 'மாத பலன்', en: 'Monthly' },
]

export const SAMPLE_LABEL = 'மாதிரி உள்ளடக்கம் / Sample content'

/** Illustrated rasi art: full (hero) or 640px (cards, lazy-loaded). */
export const rasiArt = (slug: RasiSlug, size: 160 | 640 | 'full' = 'full') =>
  size === 160 ? `/images/rasi-${slug}-160.webp` : size === 640 ? `/images/rasi-${slug}-640.webp` : `/images/rasi-${slug}.webp`


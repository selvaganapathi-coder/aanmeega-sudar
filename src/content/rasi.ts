import type { RasiSlug, Period } from './types.ts'

export type Accent = 'pink' | 'teal' | 'gold' | 'orange'

export interface RasiInfo {
  slug: RasiSlug
  ta: string
  en: string
  accent: Accent
  /** SVG markup (32×32 viewBox, stroke icons) from the approved design. */
  icon: string
}

export const RASIS: RasiInfo[] = [
  { slug: 'mesham', ta: 'மேஷம்', en: 'Mesham (Aries)', accent: 'pink', icon: '<path d="M5 25C8 7 13 7 16 18C19 7 24 7 27 25"/>' },
  { slug: 'rishabam', ta: 'ரிஷபம்', en: 'Rishabam (Taurus)', accent: 'teal', icon: '<circle cx="16" cy="21" r="6"/><path d="M7 16C7 7 25 7 25 16"/>' },
  { slug: 'mithunam', ta: 'மிதுனம்', en: 'Mithunam (Gemini)', accent: 'gold', icon: '<path d="M10 7v18M22 7v18M7 7h18M7 25h18"/>' },
  { slug: 'kadagam', ta: 'கடகம்', en: 'Kadagam (Cancer)', accent: 'orange', icon: '<path d="M15 9a5.2 5.2 0 1 0-1.2 7.2C16.5 17.5 19 17 21 15"/><path d="M17 23a5.2 5.2 0 1 0 1.2-7.2C15.5 14.5 13 15 11 17"/>' },
  { slug: 'simmam', ta: 'சிம்மம்', en: 'Simmam (Leo)', accent: 'gold', icon: '<circle cx="12" cy="13" r="4.2"/><path d="M16.2 13c7.5 0 10 6 6.2 10-2.8 3-.6 6.2 3.2 5.2"/>' },
  { slug: 'kanni', ta: 'கன்னி', en: 'Kanni (Virgo)', accent: 'teal', icon: '<path d="M7 7v18M7 7c4.2 0 4.6 6.5 0 8.5M15.5 7v18M15.5 7c4.2 0 4.6 6.5 0 8.5M24 7v11c0 6-3.8 8.5-8 6"/>' },
  { slug: 'thulam', ta: 'துலாம்', en: 'Thulam (Libra)', accent: 'gold', icon: '<path d="M16 6v9M7 15h18M5 23h22"/>' },
  { slug: 'viruchigam', ta: 'விருச்சிகம்', en: 'Viruchigam (Scorpio)', accent: 'pink', icon: '<path d="M7 7v18M7 7c4.2 0 4.6 6.5 0 8.5M15.5 7v18M15.5 7c4.2 0 4.6 6.5 0 8.5M24 7v13l5-3"/><path d="M24 20l5 3"/>' },
  { slug: 'dhanusu', ta: 'தனுசு', en: 'Dhanusu (Sagittarius)', accent: 'orange', icon: '<path d="M8 24L24 8M15 8h9v9M11 16l5 5"/>' },
  { slug: 'magaram', ta: 'மகரம்', en: 'Magaram (Capricorn)', accent: 'teal', icon: '<path d="M6 20L15 8l6 10"/><path d="M21 18c4.5 0 7 3.2 4.8 6.4-2.8 4-8.5 1.8-6.2-2.2"/>' },
  { slug: 'kumbam', ta: 'கும்பம்', en: 'Kumbam (Aquarius)', accent: 'gold', icon: '<path d="M5 12l4.2-3.2L13.5 12l4.2-3.2L22 12l4.2-3.2"/><path d="M5 21l4.2-3.2L13.5 21l4.2-3.2L22 21l4.2-3.2"/>' },
  { slug: 'meenam', ta: 'மீனம்', en: 'Meenam (Pisces)', accent: 'teal', icon: '<path d="M10 6c-6.5 6-6.5 14 0 20"/><path d="M22 6c6.5 6 6.5 14 0 20"/><path d="M7 16h18"/>' },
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

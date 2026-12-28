import type { Lang } from '../i18n/languages.ts'
import { PREFIXED_LANGS } from '../i18n/languages.ts'
import type { RasiCategories, RasiCategoryTexts, RasiPalan, RasiSlug } from './types.ts'
import week from './data/rasiPalanWeek.ts'

const SLUG_MAP: Record<string, RasiSlug> = {
  mesham: 'mesham', rishabam: 'rishabam', mithunam: 'mithunam', kadagam: 'kadagam',
  simmam: 'simmam', kanni: 'kanni', thulam: 'thulam', viruchigam: 'viruchigam',
  dhanusu: 'dhanusu', makaram: 'magaram', magaram: 'magaram', kumbam: 'kumbam', meenam: 'meenam',
}

type WeekI18n = Partial<Record<Exclude<Lang, 'ta'>, {
  overview: string
  health: string
  money: string
  relationship: string
  career: string
  education: string
  remedy: string
  chandrashtamam_days?: string
}>>

interface WeekEntry {
  overview: string
  chandrashtamam: boolean
  chandrashtamam_days_ta?: string
  categories: RasiCategories
  lucky_number: number | string
  lucky_colour_ta: string
  lucky_direction_ta: string
  i18n?: WeekI18n
}

interface WeekFile {
  weekly: { week_start: string; rasis: Record<string, WeekEntry> }
  daily: { date: string; rasis: Record<string, WeekEntry> }[]
}

const data = week as WeekFile

function toPalan(slug: string, period: RasiPalan['period'], periodStart: string, entry: WeekEntry): RasiPalan {
  const rasi = SLUG_MAP[slug]
  if (!rasi) throw new Error(`Unknown rasi slug in week dataset: ${slug}`)
  const translations: Partial<Record<Lang, string>> = {}
  const categoryTranslations: Partial<Record<Lang, RasiCategoryTexts>> = {}
  const chandrashtamamDaysTranslations: Partial<Record<Lang, string>> = {}
  for (const lang of PREFIXED_LANGS) {
    if (lang === 'ta') continue
    const pack = entry.i18n?.[lang]
    if (!pack) continue
    if (pack.overview?.trim()) translations[lang] = pack.overview.trim()
    categoryTranslations[lang] = {
      health: pack.health, money: pack.money, relationship: pack.relationship,
      career: pack.career, education: pack.education, remedy: pack.remedy,
    }
    if (pack.chandrashtamam_days?.trim()) chandrashtamamDaysTranslations[lang] = pack.chandrashtamam_days.trim()
  }
  return {
    rasi,
    period,
    periodStart,
    body: entry.overview,
    translations,
    categoryTranslations,
    chandrashtamamDaysTranslations,
    categories: entry.categories,
    chandrashtamam: Boolean(entry.chandrashtamam),
    chandrashtamamDays: entry.chandrashtamam_days_ta && entry.chandrashtamam_days_ta !== 'இல்லை' ? entry.chandrashtamam_days_ta : undefined,
    luckyNumber: String(entry.lucky_number),
    luckyColour: entry.lucky_colour_ta,
    luckyDirection: entry.lucky_direction_ta,
    isSample: false,
  }
}

export const WEEK_START = data.weekly.week_start
export const WEEK_DATES = data.daily.map((d) => d.date)

export function weekRasiPalan(): RasiPalan[] {
  const out: RasiPalan[] = []
  for (const [slug, entry] of Object.entries(data.weekly.rasis)) {
    out.push(toPalan(slug, 'weekly', data.weekly.week_start, entry))
  }
  for (const day of data.daily) {
    for (const [slug, entry] of Object.entries(day.rasis)) {
      out.push(toPalan(slug, 'daily', day.date, entry))
    }
  }
  return out
}

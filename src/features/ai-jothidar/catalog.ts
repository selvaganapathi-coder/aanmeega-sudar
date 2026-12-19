// The AI ஜோதிடர் menu (owner's official menu, 6 Dec 2026). Items that also exist on the site's
// Services & Pricing page take their price from src/config/services.ts so there is one source of truth.
// Subscription plans are NOT here: they are data-driven (subscriptions.ts / aj_config 'plans').
// Prices and grants are mirrored server-side in supabase/migrations/*_ai_jothidar.sql (aj_prices).
import { PRICE_LIST } from '../../config/services.ts'

export interface Grant { credits?: number; unlock?: ('jathagam' | 'palan2027' | 'couple' | 'porutham' | 'call')[]; unlimitedDays?: number; family?: number }
export interface AjItem { id: string; price: number; ta: string; en: string; descTa: string; group: 'q' | 'report' | 'call' | 'family'; grant: Grant; manual?: boolean; siteSlug?: string; featured?: boolean }

const p = (slug: string, fallback: number) => PRICE_LIST.find((s) => s.slug === slug)?.priceInr ?? fallback

export const AJ_MENU: AjItem[] = [
  { id: 'q1', siteSlug: 'one-question', price: p('one-question', 100), group: 'q', ta: '1 கேள்வி', en: '1 question', descTa: 'உங்கள் ஜாதகப்படி விரிவான பதில்', grant: { credits: 1 } },
  { id: 'jathagam', siteSlug: 'horoscope-report', price: p('horoscope-report', 200), group: 'report', featured: true, ta: 'முழு ஜாதகம் + 1 கேள்வி', en: 'Full Jathagam + 1 question', descTa: 'ஜாதக PDF (ராசி, நவாம்சம், தசா புக்தி)', grant: { credits: 1, unlock: ['jathagam'] } },
  { id: 'palan2027', siteSlug: 'yearly-forecast-2027', price: p('yearly-forecast-2027', 300), group: 'report', ta: '2027 பலன் + 2 கேள்விகள்', en: '2027 palan + 2 questions', descTa: '2027 ஆண்டு கோசார பலன்', grant: { credits: 2, unlock: ['palan2027'] } },
  { id: 'couple', siteSlug: 'couple-report', price: p('couple-report', 300), group: 'report', manual: true, ta: 'தம்பதி அறிக்கை + 1 கேள்வி', en: 'Couple report + 1 question', descTa: 'கணவன்-மனைவி ஜாதக அறிக்கை (வாட்ஸ்அப்பில்)', grant: { credits: 1, unlock: ['couple'] } },
  { id: 'porutham', siteSlug: 'marriage-matching', price: p('marriage-matching', 400), group: 'report', manual: true, ta: 'திருமணப் பொருத்தம் + 2 கேள்விகள்', en: 'Porutham + 2 questions', descTa: '10 பொருத்தம் விரிவாக (வாட்ஸ்அப்பில்)', grant: { credits: 2, unlock: ['porutham'] } },
  { id: 'combo', price: 450, group: 'report', featured: true, ta: 'காம்போ: ஜாதகம் + 2027 பலன் + 2 கேள்விகள்', en: 'Combo: Jathagam + 2027 palan + 2 questions', descTa: 'சிறந்த மதிப்பு', grant: { credits: 2, unlock: ['jathagam', 'palan2027'] } },
  { id: 'call10', price: 800, group: 'call', manual: true, ta: '10 நிமிட அழைப்பு + ஜாதகம் + 3 கேள்விகள்', en: '10-min call + Jathagam + 3 questions', descTa: 'ஜோதிடருடன் நேரடி அழைப்பு', grant: { credits: 3, unlock: ['jathagam', 'call'] } },
  { id: 'call45', siteSlug: 'live-consultation', price: p('live-consultation', 1000), group: 'call', manual: true, featured: true, ta: '15–45 நிமிட அழைப்பு + அனைத்து அறிக்கைகள் + வரம்பற்ற கேள்விகள்', en: '15–45 min call + all reports + unlimited questions', descTa: '30 நாட்கள் வரம்பற்ற கேள்விகள்', grant: { unlock: ['jathagam', 'palan2027', 'couple', 'porutham', 'call'], unlimitedDays: 30 } },
  { id: 'family3', price: 1500, group: 'family', manual: true, ta: 'குடும்பத் தொகுப்பு – 3 பேர்', en: 'Family package – 3 people', descTa: 'ஒவ்வொருவருக்கும் ஜாதகம் + 2027 பலன்', grant: { unlock: ['jathagam', 'palan2027'], family: 3 } },
  { id: 'family4', price: 1700, group: 'family', manual: true, ta: 'குடும்பத் தொகுப்பு – 4 பேர்', en: 'Family package – 4 people', descTa: 'ஒவ்வொருவருக்கும் ஜாதகம் + 2027 பலன்', grant: { unlock: ['jathagam', 'palan2027'], family: 4 } },
  { id: 'family_extra', price: 200, group: 'family', manual: true, ta: 'கூடுதல் நபர்', en: 'Extra person', descTa: 'குடும்பத் தொகுப்பில் +1 நபர்', grant: { family: 1 } },
]
export const ajItem = (id: string) => AJ_MENU.find((m) => m.id === id)
export const AJ_GROUPS: [AjItem['group'], string][] = [['q', 'கேள்விகள்'], ['report', 'அறிக்கைகள்'], ['call', 'நேரடி அழைப்பு'], ['family', 'குடும்பத் தொகுப்பு']]

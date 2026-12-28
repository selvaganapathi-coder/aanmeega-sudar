// Unit checks for category-wise rasi palan parsing, language fallback, and week sample data.
import { parseRasiCategories, parseRasiTranslationPack, resolveRasiBody, resolveRasiCategories, serializeRasiTranslations } from '../src/content/rasiI18n.ts'
import { sampleRasiPalan } from '../src/content/sampleData.ts'
import { weekRasiPalan } from '../src/content/rasiPalanWeek.ts'
import { MESSAGES } from '../src/i18n/messages.ts'
import { LANGS } from '../src/i18n/languages.ts'

const fail = []
const ok = (cond, msg) => { if (!cond) fail.push(msg); else console.log('PASS', msg) }

const legacy = parseRasiTranslationPack({ en: 'English overview', hi: 'हिन्दी अवलोकन' })
ok(legacy.translations.en === 'English overview', 'legacy string translations still parse as overview')
ok(!legacy.categoryTranslations.en, 'legacy translations have no category pack')

const nested = parseRasiTranslationPack({
  en: { overview: 'Overview', categories: { health: 'Health text', money: 'Money text' }, chandrashtamam_days: '3 January afternoon' },
})
ok(nested.translations.en === 'Overview', 'nested translations expose overview')
ok(nested.categoryTranslations.en?.health === 'Health text', 'nested translations expose category text')
ok(nested.chandrashtamamDaysTranslations.en === '3 January afternoon', 'nested translations expose Chandrashtamam days')

ok(parseRasiCategories(null) === null, 'null categories stay null for legacy rows')
const cats = parseRasiCategories({
  health: { text: 'ok', rating: 4 },
  money: { text: 'ok', rating: 9 },
  relationship: { text: 'ok', rating: 0 },
  career: { text: 'ok', rating: 3 },
  education: { text: 'study' },
  remedy: { text: 'pray' },
})
ok(cats?.health.rating === 4 && cats.money.rating === 5 && cats.relationship.rating === 1, 'ratings clamp to 1–5')

const entry = {
  rasi: 'mesham', period: 'daily', periodStart: '2026-12-28', body: 'தமிழ் பலன்',
  translations: { en: 'English overview' },
  categories: cats,
  categoryTranslations: { en: { health: 'Health EN', money: 'Money EN', relationship: 'Rel EN', career: 'Career EN', education: 'Edu EN', remedy: 'Remedy EN' } },
  isSample: false,
}
ok(resolveRasiBody(entry, 'en').text === 'English overview', 'English overview resolves without Tamil fallback')
ok(resolveRasiCategories(entry, 'en').items.every((i) => !i.fallback), 'English categories resolve without Tamil fallback')
ok(resolveRasiCategories({ ...entry, categoryTranslations: {} }, 'en').fallback, 'missing category translations fall back to Tamil')

const serialized = serializeRasiTranslations(entry)
ok(typeof serialized.en === 'object' && serialized.en.overview === 'English overview', 'save writes nested translation packs when categories exist')

const week = weekRasiPalan()
ok(week.length === 96, `week dataset has 96 rows, got ${week.length}`)
ok(week.every((r) => r.categories && r.body), 'every week row has overview and categories')
ok(week.filter((r) => r.period === 'daily').length === 84, 'week dataset has 84 daily rows')
ok(week.filter((r) => r.period === 'weekly').length === 12, 'week dataset has 12 weekly rows')
ok(week.some((r) => r.rasi === 'magaram'), 'makaram source slug maps to magaram')
ok(week.some((r) => r.chandrashtamam), 'week dataset includes Chandrashtamam rows')
ok(week.every((r) => ['en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu'].every((lang) => r.translations?.[lang] && r.categoryTranslations?.[lang]?.health && r.categoryTranslations?.[lang]?.remedy)), 'every week row has overview and category translations in all 8 non-Tamil languages')

const sample = sampleRasiPalan('2026-12-28')
const dailyMesham = sample.find((r) => r.rasi === 'mesham' && r.period === 'daily' && r.periodStart === '2026-12-28')
ok(Boolean(dailyMesham?.categories?.health.text), 'sample fallback for 28 Dec 2026 includes category-wise daily palan')
ok(!dailyMesham?.isSample, 'authoritative week rows are not labelled as sample placeholders')

for (const lang of LANGS) {
  const m = MESSAGES[lang]
  ok(Boolean(m.categoryBreakdown && m.catHealth && m.catMoney && m.catRelationship && m.catCareer && m.catEducation && m.catRemedy && m.ratingAria && m.chandrashtamam), `${lang} has category UI strings`)
}

if (fail.length) {
  console.error('FAILED')
  for (const f of fail) console.error(' -', f)
  process.exit(1)
}
console.log('All rasi palan checks passed')

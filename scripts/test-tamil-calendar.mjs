import assert from 'node:assert/strict'
import { performance } from 'node:perf_hooks'
import { getTamilCalendarDay, getTamilCalendarMonth, addDaysIso, parseIsoDate, RASI_WORD_I18N } from '../src/lib/tamilCalendar.ts'

// 1. Spot check: 2026-12-26 (Saturday, Margazhi 11, Parabhava)
const dec26 = getTamilCalendarDay(2026, 12, 26)
console.log('2026-12-26:', JSON.stringify({
  weekday: dec26.weekday.en,
  tamilYear: dec26.tamilYear.ta,
  tamilMonth: dec26.tamilMonth.ta,
  tamilDay: dec26.tamilDay,
  sunrise: dec26.sunrise,
  sunset: dec26.sunset,
  tithi: dec26.tithi.current.ta + ' -> ' + dec26.tithi.next.ta + ' (' + dec26.tithi.endTime12 + ')',
  sraardhaTithi: dec26.sraardhaTithi.ta,
  nakshatra: dec26.nakshatra.current.ta + ' -> ' + dec26.nakshatra.next.ta + ' (' + dec26.nakshatra.endTime12 + ')',
  chandirashtamam: dec26.chandirashtamam.rasi.ta + ' (' + dec26.chandirashtamam.stars.ta + ')',
  lagnam: dec26.lagnam.rasi.ta + ' ' + dec26.lagnam.nazhigai + 'நா ' + dec26.lagnam.vinadi + 'வி',
  isKariNaal: dec26.isKariNaal,
  rahuKalam: dec26.rahuKalam,
  rasiWordsCount: dec26.dailyRasiWords.length,
  chandraWord: dec26.dailyRasiWords.find(r => r.isChandirashtamam),
}, null, 2))

assert.equal(dec26.weekdayIndex, 6)
assert.equal(dec26.tamilYear.ta, 'பராபவ')
assert.equal(dec26.tamilMonth.ta, 'மார்கழி')
assert.equal(dec26.tamilDay, 11)
assert.equal(dec26.isKariNaal, true)
assert.match(dec26.sunrise, /^06:2[678] AM$/)
assert.equal(dec26.rahuKalam, '09:00 - 10:30 AM')
assert.equal(dec26.yamagandam, '01:30 - 03:00 PM')
assert.equal(dec26.kuligai, '06:00 - 07:30 AM')
assert.equal(dec26.soolam.en, 'East')
assert.equal(dec26.parigaram.en, 'Curd')
assert.equal(dec26.dailyRasiWords.length, 12)
const chandraRasi = dec26.dailyRasiWords.find(r => r.isChandirashtamam)
assert.ok(chandraRasi && chandraRasi.wordKey === 'caution' && chandraRasi.tone === 'caution')
assert.equal(RASI_WORD_I18N[chandraRasi.wordKey].ta, 'கவனம்')

// 2. Spot check: 2026-01-15 (Thai 1 / Thai Pongal)
const jan15 = getTamilCalendarDay(2026, 1, 15)
console.log('2026-01-15:', jan15.tamilYear.ta, jan15.tamilMonth.ta, jan15.tamilDay, jan15.festivals.map(f => f.en))
assert.equal(jan15.tamilYear.ta, 'விசுவாவசு')
assert.equal(jan15.tamilMonth.ta, 'தை')
assert.equal(jan15.tamilDay, 1)
assert.ok(jan15.festivals.some(f => f.en === 'Thai Pongal'))

// 3. Spot check: 2026-04-14 (Chithirai 1 / Parabhava Tamil New Year)
const apr14 = getTamilCalendarDay(2026, 4, 14)
console.log('2026-04-14:', apr14.tamilYear.ta, apr14.tamilMonth.ta, apr14.tamilDay, apr14.festivals.map(f => f.en))
assert.equal(apr14.tamilYear.ta, 'பராபவ')
assert.equal(apr14.tamilMonth.ta, 'சித்திரை')
assert.equal(apr14.tamilDay, 1)
assert.ok(apr14.festivals.some(f => f.en === 'Tamil New Year'))

// 4. 5-year boundaries: 2023-01-01 and 2027-12-31 (and 2022 rejected)
assert.equal(parseIsoDate('2022-12-31'), null, 'Years before 2023 rejected')
assert.equal(parseIsoDate('2028-01-01'), null, 'Years after 2027 rejected')
const d2023 = getTamilCalendarDay(2023, 1, 1)
const d2027 = getTamilCalendarDay(2027, 12, 31)
console.log('2023-01-01:', d2023.tamilYear.ta, d2023.tamilMonth.ta, d2023.tamilDay, d2023.sunrise)
console.log('2027-12-31:', d2027.tamilYear.ta, d2027.tamilMonth.ta, d2027.tamilDay, d2027.sunrise)
assert.equal(d2023.tamilYear.ta, 'சுபகிருது')
assert.equal(d2023.tamilMonth.ta, 'மார்கழி')
assert.equal(d2027.tamilYear.ta, 'பிலவங்க')
assert.equal(d2027.tamilMonth.ta, 'மார்கழி')
assert.equal(addDaysIso('2023-01-01', -1), '2023-01-01')
assert.equal(addDaysIso('2027-12-31', 1), '2027-12-31')

// 5. Performance: uncached month < 50ms
const t0 = performance.now()
const m2027 = getTamilCalendarMonth(2027, 5)
const elapsed = performance.now() - t0
console.log('Month 2027-05 computed in ' + elapsed.toFixed(2) + ' ms (days=' + m2027.days.length + ', muhurtham=' + m2027.muhurthamDays.length + ')')
assert.ok(elapsed < 50, 'Expected < 50ms, got ' + elapsed.toFixed(2) + 'ms')
console.log('ALL TAMIL CALENDAR ENGINE TESTS PASSED!')

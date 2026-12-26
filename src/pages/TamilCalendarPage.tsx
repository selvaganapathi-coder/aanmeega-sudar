import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'
import { LLink } from '../components/LLink.tsx'
import { RelatedLinks } from '../components/Faq.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import type { Lang } from '../i18n/languages.ts'
import { rasiName } from '../i18n/rasiNames.ts'
import { todayIST } from '../lib/dates.ts'
import {
  MIN_YEAR,
  MAX_YEAR,
  TAMIL_MONTHS,
  RASI_WORD_I18N,
  addDaysIso,
  clampDateIso,
  formatIsoDate,
  getTamilCalendarDay,
  getTamilCalendarMonth,
  parseIsoDate,
  type ViradhamKey,
} from '../lib/tamilCalendar.ts'
import { TAMIL_CALENDAR_COPY } from '../seo/tamilCalendarCopy.ts'
import '../styles/tamil-calendar.css'

const YEARS = [2027, 2026, 2025, 2024, 2023] as const
const MONTH_EN_SHORT = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'] as const

const VIRADHAM_ROWS: { key: ViradhamKey; ta: string; en: string }[] = [
  { key: 'amavasai', ta: 'அமாவாசை', en: 'Amavasai' },
  { key: 'pournami', ta: 'பௌர்ணமி', en: 'Pournami' },
  { key: 'pradosham', ta: 'பிரதோஷம்', en: 'Pradosham' },
  { key: 'ekadasi', ta: 'ஏகாதசி', en: 'Ekadasi' },
  { key: 'sashti', ta: 'சஷ்டி விரதம்', en: 'Sashti Viradham' },
  { key: 'sankataharaChathurthi', ta: 'சங்கடஹர சதுர்த்தி', en: 'Sankatahara Chathurthi' },
  { key: 'karthigai', ta: 'கிருத்திகை', en: 'Karthigai' },
  { key: 'thiruvonam', ta: 'திருவோணம்', en: 'Thiruvonam' },
  { key: 'maadhaSivarathiri', ta: 'மாத சிவராத்திரி', en: 'Maadha Sivarathiri' },
  { key: 'chathurthi', ta: 'சதுர்த்தி', en: 'Chathurthi' },
  { key: 'ashtami', ta: 'அஷ்டமி', en: 'Ashtami' },
  { key: 'navami', ta: 'நவமி', en: 'Navami' },
]

export default function TamilCalendarPage() {
  const { lp, lang } = useI18n()
  const c = TAMIL_CALENDAR_COPY[lang as Lang] ?? TAMIL_CALENDAR_COPY.ta
  const isTa = lang === 'ta'
  const [searchParams, setSearchParams] = useSearchParams()

  const todayIso = useMemo(() => clampDateIso(todayIST()), [])
  const dateParam = searchParams.get('date')
  const selectedIso = useMemo(() => {
    if (dateParam && parseIsoDate(dateParam)) return dateParam
    return todayIso
  }, [dateParam, todayIso])

  const parsed = useMemo(() => parseIsoDate(selectedIso) ?? { year: 2026, month: 12, day: 26 }, [selectedIso])
  const dayData = useMemo(() => getTamilCalendarDay(parsed.year, parsed.month, parsed.day), [parsed.year, parsed.month, parsed.day])
  const monthData = useMemo(() => getTamilCalendarMonth(parsed.year, parsed.month), [parsed.year, parsed.month])

  const selectIso = (iso: string, scrollToSheet = false) => {
    const valid = clampDateIso(iso)
    setSearchParams({ date: valid }, { replace: false })
    if (scrollToSheet) {
      document.getElementById('daily-sheet')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const jumpToMonthCalendar = () => {
    document.getElementById('month-calendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const shiftMonth = (delta: number) => {
    let y = parsed.year
    let m = parsed.month + delta
    if (m < 1) { m = 12; y -= 1 }
    if (m > 12) { m = 1; y += 1 }
    if (y < MIN_YEAR || y > MAX_YEAR) return
    const maxD = new Date(Date.UTC(y, m, 0)).getUTCDate()
    selectIso(formatIsoDate(y, m, Math.min(parsed.day, maxD)))
  }

  const onYearChange = (y: number) => {
    const maxD = new Date(Date.UTC(y, parsed.month, 0)).getUTCDate()
    selectIso(formatIsoDate(y, parsed.month, Math.min(parsed.day, maxD)))
  }

  const onMonthChange = (m: number) => {
    const maxD = new Date(Date.UTC(parsed.year, m, 0)).getUTCDate()
    selectIso(formatIsoDate(parsed.year, m, Math.min(parsed.day, maxD)))
  }

  const canPrevDay = selectedIso > MIN_YEAR + '-01-01'
  const canNextDay = selectedIso < MAX_YEAR + '-12-31'
  const canPrevMonth = !(parsed.year === MIN_YEAR && parsed.month === 1)
  const canNextMonth = !(parsed.year === MAX_YEAR && parsed.month === 12)

  const monthTitle = c.months[parsed.month - 1] + ' ' + parsed.year
  const tamilMonthsSpan = monthData.tamilMonthsSpanned.map((m) => (isTa ? m.ta : m.en)).join(' – ')
  const tamilYearsSpan = monthData.tamilYearsSpanned.map((y) => (isTa ? y.ta : y.en)).join(' / ')

  const formatShortDate = (d: number) => String(d).padStart(2, '0') + '-' + MONTH_EN_SHORT[parsed.month - 1]

  return (
    <>
      <Seo path={lp('/tamil-calendar')} />
      <div className="tcal-page">
        <div className="wrap">
          <header className="tcal-intro">
            <div>
              <p className="kicker">{c.kicker}</p>
              <h1>{c.h1}</h1>
              <p className="lead">{c.lead}</p>
            </div>
            <span className="tcal-range-badge">📅 {c.rangeBadge}</span>
          </header>

          {/* Top Controls Bar (includes prominent Mobile/Desktop Month Calendar jump button) */}
          <section className="tcal-controls" aria-label="Calendar controls">
            <div className="tcal-nav-btns">
              <button
                type="button"
                className="tcal-btn"
                disabled={!canPrevDay}
                onClick={() => selectIso(addDaysIso(selectedIso, -1))}
              >
                {c.prevDay}
              </button>
              <button
                type="button"
                className="tcal-btn primary"
                onClick={() => selectIso(todayIso)}
              >
                {c.today}
              </button>
              <button
                type="button"
                className="tcal-btn"
                disabled={!canNextDay}
                onClick={() => selectIso(addDaysIso(selectedIso, 1))}
              >
                {c.nextDay}
              </button>
              <button
                type="button"
                className="tcal-btn month-jump"
                onClick={jumpToMonthCalendar}
              >
                📅 {c.monthCalendarBtn}
              </button>
            </div>

            <div className="tcal-pickers">
              <div className="tcal-field">
                <label htmlFor="tcal-year">{c.yearLabel}</label>
                <select
                  id="tcal-year"
                  value={parsed.year}
                  onChange={(e) => onYearChange(Number(e.target.value))}
                >
                  {YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
              <div className="tcal-field">
                <label htmlFor="tcal-month">{c.monthLabel}</label>
                <select
                  id="tcal-month"
                  value={parsed.month}
                  onChange={(e) => onMonthChange(Number(e.target.value))}
                >
                  {c.months.map((mName, idx) => (
                    <option key={idx + 1} value={idx + 1}>{mName}</option>
                  ))}
                </select>
              </div>
              <div className="tcal-field date-field">
                <label htmlFor="tcal-date">{c.dateLabel}</label>
                <input
                  id="tcal-date"
                  type="date"
                  min={MIN_YEAR + '-01-01'}
                  max={MAX_YEAR + '-12-31'}
                  value={selectedIso}
                  onChange={(e) => { if (e.target.value) selectIso(e.target.value) }}
                />
              </div>
            </div>
          </section>

          {/* Main 2-Column Stage: Daily Tear-Off Sheet + Monthly Calendar Grid */}
          <div className="tcal-stage">
            <article className="tcal-sheet" id="daily-sheet">
              <div className="tcal-sheet-top">
                <div className="tcal-sheet-top-row">
                  <div className="tcal-date-hero">
                    <div className="tcal-date-big">
                      <span className="num">{String(dayData.day).padStart(2, '0')}</span>
                      <span className="mon">{MONTH_EN_SHORT[dayData.month - 1]} {dayData.year}</span>
                    </div>
                    <div className="tcal-tamil-block">
                      <div className="yr">{dayData.tamilYear.ta} · {dayData.tamilYear.en}</div>
                      <h2 className="tm">{dayData.tamilMonth.ta} {dayData.tamilDay}</h2>
                      <div className="wk">{dayData.weekday.ta} · {dayData.weekday.en}</div>
                    </div>
                  </div>
                  {dayData.specialBadges.length > 0 && (
                    <div className="tcal-badges">
                      {dayData.specialBadges.slice(0, 2).map((b, i) => (
                        <span key={i} className="tcal-special-pill">
                          {b.type === 'karinaal' ? '⚠ ' : b.type === 'muhurtham' ? '💍 ' : '✦ '}
                          {isTa ? b.ta : b.en}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="tcal-sun-strip">
                  <div className="tcal-sun-items">
                    <span>☀ {c.sunrise}: <strong>{dayData.sunrise}</strong></span>
                    <span>🌇 {c.sunset}: <strong>{dayData.sunset}</strong></span>
                  </div>
                  <span>{isTa ? 'சென்னை IST' : 'Chennai IST'}</span>
                </div>
              </div>

              <div className="tcal-sheet-body">
                {/* Auspicious & Caution Timings */}
                <div className="tcal-timings">
                  <div className="tcal-tbox aus">
                    <h3 className="tcal-thead">✦ {c.auspiciousTitle}</h3>
                    <div className="tcal-trow">
                      <span className="tcal-tlbl">
                        {c.nallaNeram}
                        {isTa && <small>Nalla Neram</small>}
                      </span>
                      <span className="tcal-tval">
                        {dayData.nallaNeram.morning}<br />{dayData.nallaNeram.evening}
                      </span>
                    </div>
                    <div className="tcal-trow">
                      <span className="tcal-tlbl">
                        {c.gowriNallaNeram}
                        {isTa && <small>Gowri Nalla Neram</small>}
                      </span>
                      <span className="tcal-tval">
                        {dayData.gowriNallaNeram.morning}<br />{dayData.gowriNallaNeram.evening}
                      </span>
                    </div>
                  </div>

                  <div className="tcal-tbox cau">
                    <h3 className="tcal-thead">◈ {c.cautionTitle}</h3>
                    <div className="tcal-trow">
                      <span className="tcal-tlbl">
                        {c.rahuKalam}
                        {isTa && <small>Raahu Kaalam</small>}
                      </span>
                      <span className="tcal-tval">{dayData.rahuKalam}</span>
                    </div>
                    <div className="tcal-trow">
                      <span className="tcal-tlbl">
                        {c.yamagandam}
                        {isTa && <small>Yemagandam</small>}
                      </span>
                      <span className="tcal-tval">{dayData.yamagandam}</span>
                    </div>
                    <div className="tcal-trow">
                      <span className="tcal-tlbl">
                        {c.kuligai}
                        {isTa && <small>Kuligai</small>}
                      </span>
                      <span className="tcal-tval">{dayData.kuligai}</span>
                    </div>
                  </div>
                </div>

                {/* Detailed Panchangam Grid */}
                <div className="tcal-pgrid">
                  <div className="tcal-pcell">
                    <div className="tcal-pk">{c.tithi} {isTa && <small>Tithi</small>}</div>
                    <div className="tcal-pv">
                      {isTa ? dayData.tithi.paksham?.ta + ' ' + dayData.tithi.current.ta : dayData.tithi.paksham?.en + ' ' + dayData.tithi.current.en}{' '}
                      <span className="muted-note">
                        ({isTa ? dayData.tithi.endTa + ' ' + c.untilWord : c.untilWord + ' ' + dayData.tithi.endEn}), {c.thenWord}{' '}
                        {isTa ? dayData.tithi.next.ta : dayData.tithi.next.en}
                      </span>
                    </div>
                  </div>

                  <div className="tcal-pcell">
                    <div className="tcal-pk">{c.nakshatram} {isTa && <small>Nakshatram</small>}</div>
                    <div className="tcal-pv">
                      {isTa ? dayData.nakshatra.current.ta : dayData.nakshatra.current.en}{' '}
                      <span className="muted-note">
                        ({isTa ? dayData.nakshatra.endTa + ' ' + c.untilWord : c.untilWord + ' ' + dayData.nakshatra.endEn}), {c.thenWord}{' '}
                        {isTa ? dayData.nakshatra.next.ta : dayData.nakshatra.next.en}
                      </span>
                    </div>
                  </div>

                  <div className="tcal-pcell">
                    <div className="tcal-pk">{c.sraardhaTithi} {isTa && <small>Sraardha Tithi</small>}</div>
                    <div className="tcal-pv">
                      {isTa ? dayData.sraardhaTithi.paksham.ta + ' ' + dayData.sraardhaTithi.ta : dayData.sraardhaTithi.paksham.en + ' ' + dayData.sraardhaTithi.en}
                    </div>
                  </div>

                  <div className="tcal-pcell">
                    <div className="tcal-pk">{c.lagnam} {isTa && <small>Sunrise Lagnam</small>}</div>
                    <div className="tcal-pv">
                      {isTa ? dayData.lagnam.rasi.ta + ' லக்னம்' : dayData.lagnam.rasi.en + ' Lagnam'}{' '}
                      <span className="muted-note">
                        · {c.remainingNazhigai} {String(dayData.lagnam.nazhigai).padStart(2, '0')} {c.vinadi} {String(dayData.lagnam.vinadi).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <div className="tcal-pcell">
                    <div className="tcal-pk">{c.chandirashtamam} {isTa && <small>Chandirashtamam</small>}</div>
                    <div className="tcal-pv">
                      {isTa ? dayData.chandirashtamam.rasi.ta : dayData.chandirashtamam.rasi.en}{' '}
                      <span className="muted-note">({isTa ? dayData.chandirashtamam.stars.ta : dayData.chandirashtamam.stars.en})</span>
                    </div>
                  </div>

                  <div className="tcal-pcell">
                    <div className="tcal-pk">{c.naalAndSoolam} {isTa && <small>Naal & Soolam</small>}</div>
                    <div className="tcal-pv">
                      {isTa ? dayData.naal.ta : dayData.naal.en}{' '}
                      <span className="muted-note">
                        · {c.soolamLabel}: {isTa ? dayData.soolam.ta : dayData.soolam.en} · {c.parigaramLabel}: {isTa ? dayData.parigaram.ta : dayData.parigaram.en}
                      </span>
                    </div>
                  </div>

                  <div className="tcal-pcell full">
                    <div className="tcal-pk">{c.subakariyam} {isTa && <small>Subakariyam</small>}</div>
                    <div className="tcal-pv">
                      <span className="muted-note">{isTa ? dayData.subakariyam.ta : dayData.subakariyam.en}</span>
                    </div>
                  </div>
                </div>

                {/* 12-Rasi Daily Short Words Strip linking directly to Rasi Palan */}
                <section className="tcal-rasi-strip" aria-label={c.rasiStripTitle}>
                  <div className="tcal-rasi-head">
                    <h3>{c.rasiStripTitle}</h3>
                    <LLink className="tcal-rasi-all" to="/rasi-palan">{c.rasiViewAll}</LLink>
                  </div>
                  <p className="tcal-rasi-lead">{c.rasiStripLead}</p>
                  <div className="tcal-rasi-grid">
                    {dayData.dailyRasiWords.map((item) => (
                      <LLink
                        key={item.slug}
                        to={'/rasi-palan/' + item.slug}
                        className={'tcal-rasi-tile ' + item.tone}
                      >
                        <span className="tcal-rasi-name">{rasiName(lang as Lang, item.slug)}</span>
                        <span className="tcal-rasi-word">{RASI_WORD_I18N[item.wordKey][lang as Lang]}</span>
                      </LLink>
                    ))}
                  </div>
                </section>

                <div className="tcal-sheet-foot">
                  <span>※ {c.sheetNote}</span>
                  <span>{isTa ? 'மோக்ஷிதா ஜோதிடம்' : 'Mokshitha Jothidam'}</span>
                </div>
              </div>
            </article>

            {/* Right Column: Interactive Monthly Calendar Grid + 5-Year Quick Jump */}
            <div className="tcal-right-col">
              <section className="tcal-month-card" id="month-calendar">
                <div className="tcal-month-head">
                  <div>
                    <h2>{monthTitle}</h2>
                    <div className="tcal-month-sub">{tamilMonthsSpan} · {tamilYearsSpan}</div>
                  </div>
                  <div className="tcal-month-arrows">
                    <button
                      type="button"
                      className="tcal-icon-btn"
                      aria-label="Previous month"
                      disabled={!canPrevMonth}
                      onClick={() => shiftMonth(-1)}
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="tcal-icon-btn"
                      aria-label="Next month"
                      disabled={!canNextMonth}
                      onClick={() => shiftMonth(1)}
                    >
                      ›
                    </button>
                  </div>
                </div>

                <div className="tcal-wk-head">
                  {c.weekdaysShort.map((wd, i) => (
                    <div key={wd} className={i === 0 ? 'sun' : ''}>{wd}</div>
                  ))}
                </div>

                <div className="tcal-days-grid">
                  {Array.from({ length: monthData.firstWeekday }).map((_, i) => (
                    <div key={'e-' + i} className="tcal-dtile empty" aria-hidden="true" />
                  ))}
                  {monthData.days.map((d) => {
                    const isSelected = d.iso === selectedIso
                    const isToday = d.iso === todayIso
                    const hasAmavasai = d.viradhams.some((v) => v.key === 'amavasai')
                    const hasPournami = d.viradhams.some((v) => v.key === 'pournami')
                    const hasHoliday = d.govtHolidays.length > 0 || d.festivals.length > 0
                    const tagText = d.festivals[0]
                      ? (isTa ? d.festivals[0].ta : d.festivals[0].en)
                      : d.govtHolidays[0]
                        ? (isTa ? d.govtHolidays[0].ta : d.govtHolidays[0].en)
                        : hasAmavasai
                          ? (isTa ? 'அமாவாசை' : 'Amavasai')
                          : hasPournami
                            ? (isTa ? 'பௌர்ணமி' : 'Pournami')
                            : d.isKariNaal
                              ? (isTa ? 'கரிநாள்' : 'Kari')
                              : ''

                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => selectIso(d.iso, false)}
                        className={
                          'tcal-dtile' +
                          (d.weekdayIndex === 0 ? ' sun' : '') +
                          (isToday ? ' today' : '') +
                          (isSelected ? ' selected' : '')
                        }
                        aria-pressed={isSelected}
                      >
                        <div className="d-top">
                          <span className="en-d">{d.day}</span>
                          <span className="dots">
                            {hasAmavasai && <span className="tcal-dot amavasai" />}
                            {hasPournami && <span className="tcal-dot pournami" />}
                            {hasHoliday && <span className="tcal-dot holiday" />}
                            {d.isMuhurtham && <span className="tcal-dot muhurtham" />}
                            {d.isKariNaal && <span className="tcal-dot kari" />}
                          </span>
                        </div>
                        <div>
                          {tagText && <div className="d-tag">{tagText}</div>}
                          <div className="ta-d">{d.tamilMonth.shortTa} {d.tamilDay}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="tcal-legend">
                  <span className="tcal-leg-item"><span className="tcal-dot amavasai" />{c.legend.amavasai}</span>
                  <span className="tcal-leg-item"><span className="tcal-dot pournami" />{c.legend.pournami}</span>
                  <span className="tcal-leg-item"><span className="tcal-dot holiday" />{c.legend.holiday}</span>
                  <span className="tcal-leg-item"><span className="tcal-dot muhurtham" />{c.legend.muhurtham}</span>
                  <span className="tcal-leg-item"><span className="tcal-dot kari" />{c.legend.karinaal}</span>
                </div>
              </section>

              <section className="tcal-quick-jump">
                <h3>{c.quickYearTitle}</h3>
                <div className="tcal-year-chips">
                  {YEARS.map((y) => (
                    <button
                      key={y}
                      type="button"
                      className={'tcal-ychip' + (y === parsed.year ? ' active' : '')}
                      onClick={() => onYearChange(y)}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Monthly Viradham, Festivals & Subha Muhurtham Summary */}
          <section aria-label={c.monthlyHeading}>
            <div className="tcal-sum-head">
              <h2>{monthTitle} — {c.monthlyHeading}</h2>
              <span>{c.monthlyHint}</span>
            </div>

            <div className="tcal-sum-grid">
              <div className="tcal-sum-card">
                <h3>🪔 {c.viradhamCardTitle}</h3>
                <ul className="tcal-sum-list">
                  {VIRADHAM_ROWS.filter((r) => monthData.viradhamLists[r.key].length > 0).map((r) => (
                    <li key={r.key}>
                      <span className="tcal-sum-name">{isTa ? r.ta : r.en}</span>
                      <span className="tcal-sum-dates">
                        {monthData.viradhamLists[r.key].map((item) => (
                          <button
                            key={item.iso}
                            type="button"
                            className="tcal-date-link"
                            onClick={() => selectIso(item.iso, true)}
                          >
                            {formatShortDate(item.day)}
                          </button>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tcal-sum-card">
                <h3>🎉 {c.festivalsCardTitle}</h3>
                {monthData.festivals.length === 0 && monthData.govtHolidays.length === 0 ? (
                  <p className="muted">{c.noEventsThisMonth}</p>
                ) : (
                  <ul className="tcal-sum-list">
                    {[
                      ...monthData.festivals,
                      ...monthData.govtHolidays.filter((h) => !monthData.festivals.some((f) => f.iso === h.iso && f.labelEn === h.labelEn)),
                    ]
                      .sort((a, b) => a.day - b.day)
                      .map((ev, idx) => (
                        <li key={ev.iso + '-' + idx}>
                          <span className="tcal-sum-name">{isTa ? ev.labelTa : ev.labelEn}</span>
                          <button
                            type="button"
                            className="tcal-date-link red"
                            onClick={() => selectIso(ev.iso, true)}
                          >
                            {formatShortDate(ev.day)} ({isTa ? ev.weekday.shortTa : ev.weekday.shortEn})
                          </button>
                        </li>
                      ))}
                  </ul>
                )}
              </div>

              <div className="tcal-sum-card">
                <h3>💍 {c.muhurthamCardTitle}</h3>
                {monthData.muhurthamDays.length === 0 ? (
                  <p className="muted">{c.noMuhurthamNote}</p>
                ) : (
                  <ul className="tcal-sum-list">
                    {monthData.muhurthamDays.map((m) => (
                      <li key={m.iso}>
                        <button
                          type="button"
                          className="tcal-date-link"
                          onClick={() => selectIso(m.iso, true)}
                        >
                          {formatShortDate(m.day)} ({isTa ? m.weekday.shortTa : m.weekday.shortEn})
                        </button>
                        <span className="tcal-date-link green">{isTa ? m.labelTa : m.labelEn}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="tcal-muh-note">{c.muhurthamRefNote}</div>
              </div>
            </div>
          </section>

          {/* 12 Tamil Months Reference */}
          <section aria-label={c.monthsGuideTitle}>
            <div className="tcal-sum-head">
              <h2>{c.monthsGuideTitle}</h2>
              <span>{c.monthsGuideLead}</span>
            </div>
            <div className="tcal-months-grid">
              {TAMIL_MONTHS.map((m, idx) => (
                <div className="tcal-mcard" key={m.en}>
                  <strong>{idx + 1}. {m.ta} ({m.en})</strong>
                  <span>{isTa ? m.season.ta : m.season.en}</span>
                  <small>{m.gregorianSpan}</small>
                </div>
              ))}
            </div>
          </section>

          {/* Mokshitha Jothidam CTA */}
          <section className="tcal-cta">
            <div>
              <h2>{c.ctaTitle}</h2>
              <p>{c.ctaLead}</p>
            </div>
            <LLink className="tcal-cta-btn" to="/consultation">{c.ctaBtn}</LLink>
          </section>
        </div>
      </div>
      <RelatedLinks />
    </>
  )
}

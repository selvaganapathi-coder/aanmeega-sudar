import { useEffect, useMemo, useState } from 'react'
import { AdminHead } from './ui.tsx'
import { CONTENT_MODE } from '../content/index.ts'
import {
  isAdminDevice,
  isExcludeDevice,
  loadViewSummary,
  seedSampleAdminViews,
  setExcludeDevice,
  type ViewRange,
  type ViewSummary,
} from '../lib/pageViews.ts'
import { LANG_INFO, isLang } from '../i18n/languages.ts'

const RANGES: { id: ViewRange; ta: string; en: string }[] = [
  { id: 'today', ta: 'இன்று', en: 'Today' },
  { id: '7d', ta: '7 நாள்', en: '7 days' },
  { id: '30d', ta: '30 நாள்', en: '30 days' },
  { id: 'all', ta: 'எல்லாம்', en: 'All time' },
]

const empty: ViewSummary = { unique: 0, views: 0, byPath: [], byLang: [], daily: [] }

function formatDay(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

function PathLabel({ path }: { path: string }) {
  const parts = path.split('/').filter(Boolean)
  if (parts.length === 0) return <>/</>
  return (
    <>
      {parts.map((part, i) => (
        <span key={`${part}-${i}`}>
          /<wbr />
          {part}
        </span>
      ))}
    </>
  )
}

export default function PageViewsAdmin() {
  const [range, setRange] = useState<ViewRange>('7d')
  const [summary, setSummary] = useState<ViewSummary>(empty)
  const [loadedRange, setLoadedRange] = useState<ViewRange | null>(null)
  const [exclude, setExclude] = useState(() => isExcludeDevice())
  const adminDevice = isAdminDevice()
  const ready = loadedRange === range

  useEffect(() => {
    seedSampleAdminViews()
    let cancelled = false
    loadViewSummary(range)
      .then((next) => { if (!cancelled) setSummary(next) })
      .catch(() => { if (!cancelled) setSummary(empty) })
      .finally(() => { if (!cancelled) setLoadedRange(range) })
    return () => { cancelled = true }
  }, [range])

  const maxUnique = useMemo(() => Math.max(1, ...summary.daily.map((d) => d.unique)), [summary.daily])

  return (
    <>
      <AdminHead title="பார்வைகள்" en={`Unique visitors · ${CONTENT_MODE === 'sample' ? 'sample / this browser' : 'Supabase'}`} />

      <div className="admin-card pv-exclude" data-testid="pv-exclude-card">
        <label className="check pv-exclude-toggle">
          <input
            type="checkbox"
            data-testid="pv-exclude-toggle"
            checked={exclude}
            onChange={(e) => {
              const on = e.target.checked
              setExcludeDevice(on)
              setExclude(on)
            }}
          />
          <span>
            <strong>இந்தச் சாதனத்தில் என் பார்வைகளை எண்ண வேண்டாம்</strong>
            <small>Don’t count my visits on this device</small>
          </span>
        </label>
        <p className="muted small">
          {exclude || adminDevice
            ? 'இந்தச் சாதனத்தின் பார்வைகள் எண்ணப்படாது. உள்நுழையாமல் தளத்தைப் பார்த்தாலும் எண்ணப்படாது. / Visits from this device are not counted, even when you are signed out.'
            : 'உங்கள் தொலைபேசி அல்லது கணினியில் இதை இயக்கவும். / Turn this on for your phone or computer.'}
        </p>
        {adminDevice && (
          <p className="muted small">நிர்வாக உள்நுழைவு செய்த சாதனம் தானாக விலக்கப்படும். / A device that has signed in as admin is already left out.</p>
        )}
      </div>

      <div className="pv-range" role="tablist" aria-label="கால அளவு">
        {RANGES.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={range === r.id}
            className={range === r.id ? 'on' : ''}
            data-testid={`pv-range-${r.id}`}
            onClick={() => setRange(r.id)}
          >
            <span>{r.ta}</span>
            <small>{r.en}</small>
          </button>
        ))}
      </div>

      <div className="admin-grid pv-stats" data-testid="pv-stats">
        <div className="admin-card pv-stat">
          <p className="muted">தனிப் பார்வையாளர்கள்</p>
          <strong data-testid="pv-unique">{summary.unique}</strong>
          <p className="muted small">Unique visitors</p>
        </div>
        <div className="admin-card pv-stat">
          <p className="muted">மொத்தப் பார்வைகள்</p>
          <strong data-testid="pv-total">{summary.views}</strong>
          <p className="muted small">Total views</p>
        </div>
      </div>

      {!ready && <p className="muted">ஏற்றுகிறது… / Loading…</p>}

      <div className="admin-card">
        <h2>நாள் வாரியாக <small>Daily trend</small></h2>
        {summary.daily.length === 0 ? <p className="muted">இன்னும் பார்வை இல்லை. / No visits in this period yet.</p> : (
          <ul className="pv-trend" data-testid="pv-trend">
            {summary.daily.slice(-30).map((d) => (
              <li key={d.date}>
                <span className="pv-trend-day">{formatDay(d.date)}</span>
                <span className="pv-trend-bar" aria-hidden="true"><span style={{ width: `${Math.max(8, Math.round((d.unique / maxUnique) * 100))}%` }} /></span>
                <span className="pv-trend-n">{d.unique}<small> / {d.views}</small></span>
              </li>
            ))}
          </ul>
        )}
        <p className="muted small">பெரிய எண்: தனிப் பார்வையாளர்கள். சிறிய எண்: மொத்தப் பார்வைகள். / Large number: unique visitors. Small number: total views.</p>
      </div>

      <div className="admin-card">
        <h2>பக்கம் வாரியாக <small>By page</small></h2>
        {summary.byPath.length === 0 ? <p className="muted">இன்னும் பார்வை இல்லை. / No public page views recorded yet.</p> : (
          <div className="pv-table-wrap">
            <table className="pv-table" data-testid="pv-by-path">
              <thead>
                <tr>
                  <th>பக்கம் · Page</th>
                  <th>தனி · Unique</th>
                  <th>மொத்தம் · Views</th>
                </tr>
              </thead>
              <tbody>
                {summary.byPath.map((row) => (
                  <tr key={row.path}>
                    <td><PathLabel path={row.path} /></td>
                    <td>{row.unique}</td>
                    <td>{row.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="admin-card">
        <h2>மொழி வாரியாக <small>By language</small></h2>
        {summary.byLang.length === 0 ? <p className="muted">மொழி விவரம் இல்லை. / No language breakdown yet.</p> : (
          <div className="pv-table-wrap">
            <table className="pv-table" data-testid="pv-by-lang">
              <thead><tr><th>மொழி · Language</th><th>பார்வை · Views</th></tr></thead>
              <tbody>
                {summary.byLang.map((row) => (
                  <tr key={row.lang}>
                    <td>{isLang(row.lang) ? `${LANG_INFO[row.lang].native} · ${row.lang}` : row.lang}</td>
                    <td>{row.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}

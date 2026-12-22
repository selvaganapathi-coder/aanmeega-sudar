import { useEffect, useState } from 'react'
import { AdminHead } from './ui.tsx'
import { CONTENT_MODE } from '../content/index.ts'
import { loadPageViews, summarizeViews, type PageViewRow } from '../lib/pageViews.ts'
import { LANG_INFO, isLang } from '../i18n/languages.ts'

export default function PageViewsAdmin() {
  const [rows, setRows] = useState<PageViewRow[]>([])
  const [ready, setReady] = useState(false)
  useEffect(() => {
    loadPageViews().then(setRows).catch(() => setRows([])).finally(() => setReady(true))
  }, [])
  const s = summarizeViews(rows)
  return (
    <>
      <AdminHead title="பார்வைகள்" en={`Page views · ${CONTENT_MODE === 'sample' ? 'sample / this browser' : 'Supabase'}`} />
      <div className="admin-grid pv-stats" data-testid="pv-stats">
        <div className="admin-card pv-stat"><p className="muted">Total views</p><strong data-testid="pv-total">{s.total}</strong></div>
        <div className="admin-card pv-stat"><p className="muted">Today</p><strong data-testid="pv-today">{s.today}</strong></div>
        <div className="admin-card pv-stat"><p className="muted">Last 7 days</p><strong data-testid="pv-week">{s.week}</strong></div>
      </div>
      {!ready && <p className="muted">Loading…</p>}
      <div className="admin-card">
        <h2>By page</h2>
        {s.byPath.length === 0 ? <p className="muted">No public page views recorded yet.</p> : (
          <div className="pv-table-wrap">
            <table className="pv-table" data-testid="pv-by-path">
              <thead><tr><th>Path</th><th>Views</th></tr></thead>
              <tbody>{s.byPath.map(([path, views]) => <tr key={path}><td>{path}</td><td>{views}</td></tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
      <div className="admin-card">
        <h2>By language</h2>
        {s.byLang.length === 0 ? <p className="muted">No language breakdown yet.</p> : (
          <div className="pv-table-wrap">
            <table className="pv-table" data-testid="pv-by-lang">
              <thead><tr><th>Language</th><th>Views</th></tr></thead>
              <tbody>{s.byLang.map(([lang, views]) => <tr key={lang}><td>{isLang(lang) ? `${LANG_INFO[lang].native} · ${lang}` : lang}</td><td>{views}</td></tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}

import { useEffect, useState } from 'react'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { getRepo } from '../content/index.ts'
import { PERIODS, RASIS } from '../content/rasi.ts'
import type { Period, RasiPalan, RasiSlug } from '../content/types.ts'
import { startOfMonth, startOfWeek, todayIST } from '../lib/dates.ts'

type Draft = Record<RasiSlug, RasiPalan>

const normalise = (period: Period, d: string) => (period === 'weekly' ? startOfWeek(d) : period === 'monthly' ? startOfMonth(d) : d)

export default function RasiPalanAdmin() {
  const [period, setPeriod] = useState<Period>('daily')
  const [date, setDate] = useState(todayIST())
  const [draft, setDraft] = useState<Draft | null>(null)
  const [open, setOpen] = useState<RasiSlug | null>('mesham')
  const { busy, status, setStatus, run } = useSaver()
  const start = normalise(period, date)

  useEffect(() => {
    let alive = true
    getRepo()
      .then((r) => r.getRasiPalanFor(period, start))
      .then((rows) => {
        if (!alive) return
        const d = {} as Draft
        for (const r of RASIS) {
          d[r.slug] = rows.find((x) => x.rasi === r.slug) ?? { rasi: r.slug, period, periodStart: start, body: '', isSample: false }
        }
        setDraft(d)
      })
      .catch((e: unknown) => alive && setStatus({ kind: 'err', text: String(e) }))
    return () => {
      alive = false
    }
  }, [period, start, setStatus])

  const set = (slug: RasiSlug, patch: Partial<RasiPalan>) => setDraft((d) => (d ? { ...d, [slug]: { ...d[slug], ...patch, isSample: false } } : d))
  const filled = draft ? RASIS.filter((r) => draft[r.slug].body.trim()).length : 0

  const save = () =>
    draft &&
    run(async () => {
      const entries = RASIS.map((r) => draft[r.slug]).filter((e) => e.body.trim())
      if (!entries.length) throw new Error('குறைந்தது ஒரு ராசிக்கு பலன் எழுதவும். / Write at least one palan.')
      await (await getRepo()).saveRasiPalan(entries)
    }, `சேமிக்கப்பட்டது ✓ ${filled}/12 ராசிகள்`)

  return (
    <>
      <AdminHead title="ராசி பலன்" en="Rasi palan — daily, weekly, monthly for all 12 rasis" />
      <div className="admin-card form-row">
        <div className="seg" role="tablist">
          {PERIODS.map((p) => (
            <button key={p.key} type="button" className={period === p.key ? 'on' : ''} onClick={() => setPeriod(p.key)}>{p.ta}<small>{p.en}</small></button>
          ))}
        </div>
        <label>
          {period === 'daily' ? 'தேதி · Date' : period === 'weekly' ? 'வாரம் (திங்கள் முதல்) · Week of' : 'மாதம் · Month'}
          <input type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} />
        </label>
        <p className="muted small">தொடக்கம் / Start: {start} · {filled}/12 நிரப்பப்பட்டது</p>
      </div>
      {draft &&
        RASIS.map((r) => {
          const e = draft[r.slug]
          const isOpen = open === r.slug
          return (
            <section key={r.slug} className={`admin-card rasi-edit${isOpen ? ' open' : ''}`}>
              <button type="button" className="rasi-edit-head" onClick={() => setOpen(isOpen ? null : r.slug)} aria-expanded={isOpen}>
                <span>{r.ta} <small>{r.en}</small></span>
                <span className={e.body.trim() ? 'dot ok' : 'dot'}>{e.body.trim() ? '✓' : '—'}</span>
              </button>
              {isOpen && (
                <div className="rasi-edit-body">
                  <label>பலன் · Palan text<textarea rows={6} value={e.body} onChange={(ev) => set(r.slug, { body: ev.target.value })} /></label>
                  <div className="three">
                    <label>அதிர்ஷ்ட எண்<input value={e.luckyNumber ?? ''} onChange={(ev) => set(r.slug, { luckyNumber: ev.target.value })} /></label>
                    <label>அதிர்ஷ்ட நிறம்<input value={e.luckyColour ?? ''} onChange={(ev) => set(r.slug, { luckyColour: ev.target.value })} /></label>
                    <label>அதிர்ஷ்ட திசை<input value={e.luckyDirection ?? ''} onChange={(ev) => set(r.slug, { luckyDirection: ev.target.value })} /></label>
                  </div>
                </div>
              )}
            </section>
          )
        })}
      <div className="sticky-save">
        <StatusLine status={status} />
        <button type="button" className="btn btn-primary" disabled={busy || !draft} onClick={save}>{busy ? 'சேமிக்கிறது…' : 'அனைத்தையும் சேமி · Save all'}</button>
      </div>
    </>
  )
}

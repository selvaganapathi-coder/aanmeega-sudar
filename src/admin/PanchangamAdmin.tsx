import { useEffect, useState } from 'react'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { getRepo } from '../content/index.ts'
import type { Panchangam } from '../content/types.ts'
import { formatTa, todayIST } from '../lib/dates.ts'

const empty = (): Panchangam => ({ date: todayIST(), tithi: '', nakshatram: '', yogam: '', rahuKalam: '', yamagandam: '', nallaNeram: '', notes: '', published: true, isSample: false })

const FIELDS: { k: keyof Panchangam; ta: string; en: string }[] = [
  { k: 'tithi', ta: 'திதி', en: 'Thithi' },
  { k: 'nakshatram', ta: 'நட்சத்திரம்', en: 'Nakshatram' },
  { k: 'yogam', ta: 'யோகம்', en: 'Yogam' },
  { k: 'rahuKalam', ta: 'ராகு காலம்', en: 'Rahu kalam' },
  { k: 'yamagandam', ta: 'எமகண்டம்', en: 'Yamagandam' },
  { k: 'nallaNeram', ta: 'நல்ல நேரம்', en: 'Nalla neram' },
]

export default function PanchangamAdmin() {
  const [list, setList] = useState<Panchangam[]>([])
  const [form, setForm] = useState<Panchangam>(empty())
  const { busy, status, run } = useSaver()
  const load = () => getRepo().then((r) => r.listPanchangam()).then(setList)
  useEffect(() => {
    load()
  }, [])

  const save = () =>
    run(async () => {
      if (!form.date || !form.tithi.trim() || !form.nakshatram.trim()) throw new Error('தேதி, திதி, நட்சத்திரம் தேவை. / Date, thithi and nakshatram are required.')
      const existing = list.find((x) => x.date === form.date && x.id !== form.id)
      await (await getRepo()).savePanchangam({ ...form, id: form.id ?? existing?.id, isSample: false })
      setForm(empty())
      await load()
    })
  const del = (p: Panchangam) =>
    p.id && window.confirm(`${formatTa(p.date)} — நீக்கவா? Delete?`) && run(async () => { await (await getRepo()).deletePanchangam(p.id!); await load() }, 'நீக்கப்பட்டது ✓ Deleted')

  return (
    <>
      <AdminHead title="பஞ்சாங்கம்" en="Panchangam entries (one per date)" />
      <form className="admin-card" onSubmit={(e) => { e.preventDefault(); save() }}>
        <h2>{form.id ? 'திருத்து · Edit' : 'புதிய பதிவு · New entry'}</h2>
        <label>தேதி · Date<input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></label>
        <div className="two">
          {FIELDS.map((f) => (
            <label key={f.k}>{f.ta} · {f.en}<input value={String(form[f.k] ?? '')} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} /></label>
          ))}
        </div>
        <label>குறிப்பு · Notes<textarea rows={2} value={form.notes ?? ''} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
        <label className="check"><input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /> வெளியிடு · Published</label>
        <StatusLine status={status} />
        <div className="form-actions">
          <button className="btn btn-primary" disabled={busy}>{busy ? 'சேமிக்கிறது…' : 'சேமி · Save'}</button>
          {form.id && <button type="button" className="btn btn-ghost" onClick={() => setForm(empty())}>ரத்து · Cancel</button>}
        </div>
      </form>
      <div className="admin-list">
        {list.map((p) => (
          <div key={p.id ?? p.date} className="admin-row">
            <div>
              <strong>{formatTa(p.date)}</strong> {p.isSample && <span className="sample-tag">மாதிரி</span>} {!p.published && <span className="sample-tag">வரைவு</span>}
              <p className="muted small">{p.tithi} · {p.nakshatram}</p>
            </div>
            <div className="row-actions">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setForm({ ...empty(), ...p }); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>திருத்து</button>
              <button type="button" className="btn btn-ghost btn-sm danger" onClick={() => del(p)}>நீக்கு</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

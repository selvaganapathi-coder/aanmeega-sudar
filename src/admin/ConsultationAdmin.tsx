import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { getRepo } from '../content/index.ts'
import { newId } from '../content/repo.ts'
import type { ConsultationService } from '../content/types.ts'

const blank = (n: number): ConsultationService => ({ id: newId(), titleTa: '', descTa: '', whatsappText: '', sortOrder: n, active: true, featured: true })

export default function ConsultationAdmin() {
  const [list, setList] = useState<ConsultationService[]>([])
  const [form, setForm] = useState<ConsultationService | null>(null)
  const { busy, status, run } = useSaver()
  const load = () => getRepo().then((r) => r.listAllServices()).then(setList)
  useEffect(() => {
    load()
  }, [])
  const save = () =>
    form &&
    run(async () => {
      if (!form.titleTa.trim()) throw new Error('சேவையின் பெயர் தேவை. / Service name is required.')
      await (await getRepo()).saveService(form)
      setForm(null)
      await load()
    })
  const del = (s: ConsultationService) => window.confirm(`"${s.titleTa}" — நீக்கவா? Delete?`) && run(async () => { await (await getRepo()).deleteService(s.id); await load() }, 'நீக்கப்பட்டது ✓ Deleted')

  return (
    <>
      <AdminHead title="ஆலோசனை" en="Consultation cards (home & Consultation page)">
        {!form && <button type="button" className="btn btn-primary" onClick={() => setForm(blank((list.at(-1)?.sortOrder ?? 0) + 1))}>+ புதியது · New</button>}
      </AdminHead>
      <p className="admin-banner subtle">விலைப் பட்டியல் (Services &amp; Pricing) மற்றும் கொள்கைப் பக்கங்கள் இணையதளக் குறியீட்டில் உள்ளன (src/config/services.ts). <Link to="/pricing" target="_blank">பார்க்க ↗</Link></p>
      {form && (
        <form className="admin-card" onSubmit={(e) => { e.preventDefault(); save() }}>
          <label>சேவை · Service<input value={form.titleTa} onChange={(e) => setForm({ ...form, titleTa: e.target.value })} /></label>
          <label>விவரம் · Description<textarea rows={3} value={form.descTa} onChange={(e) => setForm({ ...form, descTa: e.target.value })} /></label>
          <label>வாட்ஸ்அப் செய்தி · Pre-filled WhatsApp message<textarea rows={2} value={form.whatsappText ?? ''} onChange={(e) => setForm({ ...form, whatsappText: e.target.value })} /></label>
          <div className="two">
            <label>வரிசை · Order<input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} /></label>
            <label className="check"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> வெளியிடு · Published</label>
          </div>
          <StatusLine status={status} />
          <div className="form-actions">
            <button className="btn btn-primary" disabled={busy}>சேமி · Save</button>
            <button type="button" className="btn btn-ghost" onClick={() => setForm(null)}>ரத்து</button>
          </div>
        </form>
      )}
      {!form && <StatusLine status={status} />}
      <div className="admin-list">
        {list.map((s) => (
          <div key={s.id} className="admin-row">
            <div className="grow">
              <strong>{s.titleTa}</strong> {s.priceInr ? <span className="sample-tag">₹{s.priceInr}</span> : null}
              <p className="muted small">{s.active ? 'வெளியிடப்பட்டது' : 'மறைக்கப்பட்டது · Hidden'} · #{s.sortOrder}</p>
            </div>
            <div className="row-actions">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setForm({ ...s })}>திருத்து</button>
              <button type="button" className="btn btn-ghost btn-sm danger" onClick={() => del(s)}>நீக்கு</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

// /admin/ai-jothidar — payment approvals, questions (re-answer), subscribers + MRR, and the plans editor.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AdminHead, StatusLine, useSaver } from '../../admin/ui.tsx'
import { whatsappLinkTo } from '../../admin/wa.ts'
import { getAdminBackend, itemTitle, type Order, type OrderStatus, type QRow, type Subscriber } from './backend.ts'
import { DEFAULT_PLANS, mrr, validatePlans, type Plan, type PlansConfig } from './subscriptions.ts'
import { fmtDate } from './astro/core.ts'

type View = 'orders' | 'questions' | 'subs' | 'plans'
const VIEWS: [View, string][] = [['orders', 'கட்டணங்கள் · Payments'], ['questions', 'கேள்விகள் · Questions'], ['subs', 'சந்தாதாரர்கள் · Subscribers'], ['plans', 'திட்டங்கள் · Plans']]

export default function AiJothidarAdmin() {
  const admin = useMemo(() => getAdminBackend(), [])
  const [view, setView] = useState<View>('orders')
  const [plans, setPlans] = useState<PlansConfig>(DEFAULT_PLANS)
  const saver = useSaver()
  const { setStatus } = saver
  const loadPlans = useCallback(() => admin.plans().then(setPlans).catch((e: Error) => setStatus({ kind: 'err', text: e.message })), [admin, setStatus])
  useEffect(() => { void loadPlans() }, [loadPlans])
  return (
    <>
      <AdminHead title="AI ஜோதிடர்" en="Payments, questions, subscribers and plans">
        <select aria-label="View" value={view} onChange={(e) => setView(e.target.value as View)}>{VIEWS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      </AdminHead>
      <StatusLine status={saver.status} />
      {view === 'orders' && <Orders admin={admin} plans={plans} saver={saver} />}
      {view === 'questions' && <Questions admin={admin} saver={saver} />}
      {view === 'subs' && <Subs admin={admin} plans={plans} saver={saver} />}
      {view === 'plans' && <PlansEditor key={plans.updatedAt ?? 'default'} plans={plans} saver={saver} onSave={async (c) => { await admin.savePlans(c); await loadPlans() }} />}
    </>
  )
}
type Admin = ReturnType<typeof getAdminBackend>
type Saver = ReturnType<typeof useSaver>

function Orders({ admin, plans, saver }: { admin: Admin; plans: PlansConfig; saver: Saver }) {
  const [st, setSt] = useState<OrderStatus>('pending')
  const [list, setList] = useState<Order[]>([])
  const { setStatus } = saver
  const load = useCallback(() => admin.orders(st).then(setList).catch((e: Error) => setStatus({ kind: 'err', text: e.message })), [admin, st, setStatus])
  useEffect(() => { void load() }, [load])
  return (
    <>
      <div className="admin-head-actions" style={{ marginBottom: 12 }}>
        {(['pending', 'approved', 'rejected'] as OrderStatus[]).map((s) => <button key={s} type="button" className={`btn btn-sm ${st === s ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setSt(s)}>{s === 'pending' ? 'சரிபார்க்க · Pending' : s === 'approved' ? 'அனுமதி · Approved' : 'நிராகரிப்பு · Rejected'}</button>)}
      </div>
      {list.length === 0 && <p className="muted">ஆர்டர்கள் இல்லை. / No orders.</p>}
      <div className="admin-list">
        {list.map((o) => (
          <div key={o.id} className="admin-row" data-testid="aj-order">
            <div className="grow">
              <strong>{itemTitle(o.itemId, plans)}</strong> · ₹{o.amount}
              <p className="muted">UTR <b>{o.utr}</b> · <a href={whatsappLinkTo(o.phone, 'வணக்கம். மோக்ஷிதா ஜோதிடம் AI ஜோதிடர் ஆர்டர் பற்றி.')} target="_blank" rel="noopener">{o.phone}</a>{o.email && <> · {o.email}</>} · {new Date(o.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
              {o.note && <p>{o.note}</p>}
              <p className="muted">user {o.userId.slice(0, 8)}{o.delivered ? ' · ✓ delivered' : ''}</p>
            </div>
            {o.status === 'pending' && <>
              <button type="button" className="btn btn-primary btn-sm" disabled={saver.busy} onClick={() => window.confirm(`₹${o.amount} — UTR ${o.utr} பணம் வந்ததா? Approve?`) && saver.run(async () => { await admin.approve(o.id); await load() }, 'அனுமதிக்கப்பட்டது ✓ Approved')}>அனுமதி · Approve</button>
              <button type="button" className="btn btn-ghost btn-sm" disabled={saver.busy} onClick={() => { const r = window.prompt('காரணம் / Reason', 'UTR not found'); if (r !== null) void saver.run(async () => { await admin.reject(o.id, r); await load() }, 'நிராகரிக்கப்பட்டது') }}>நிராகரி · Reject</button>
            </>}
            {o.status === 'approved' && !o.delivered && <button type="button" className="btn btn-ghost btn-sm" onClick={() => saver.run(async () => { await admin.markDelivered(o.id); await load() })}>வழங்கப்பட்டது · Delivered</button>}
          </div>
        ))}
      </div>
    </>
  )
}

function Questions({ admin, saver }: { admin: Admin; saver: Saver }) {
  const [list, setList] = useState<QRow[]>([])
  const [edit, setEdit] = useState<Record<string, string>>({})
  const { setStatus } = saver
  const load = useCallback(() => admin.questions().then(setList).catch((e: Error) => setStatus({ kind: 'err', text: e.message })), [admin, setStatus])
  useEffect(() => { void load() }, [load])
  const exportAll = () => saver.run(async () => {
    const t = await admin.exportAnswers(); const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([t], { type: 'application/x-ndjson' })); a.download = 'ai-jothidar-answers.jsonl'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1500)
  }, 'பதிவிறக்கப்பட்டது ✓')
  return (
    <>
      <div className="admin-head-actions" style={{ marginBottom: 12 }}><button type="button" className="btn btn-ghost btn-sm" onClick={exportAll}>பதில்கள் JSONL · Export (training)</button></div>
      <div className="admin-list">
        {list.map((q) => (
          <div key={q.id} className="admin-row">
            <div className="grow">
              <strong>{q.profileName}</strong> · {q.topic} · {q.engine ?? q.status} · {new Date(q.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
              <p>{q.question}</p>
              {edit[q.id] !== undefined ? <>
                <textarea rows={8} style={{ width: '100%' }} value={edit[q.id]} onChange={(e) => setEdit({ ...edit, [q.id]: e.target.value })} />
                <button type="button" className="btn btn-primary btn-sm" onClick={() => saver.run(async () => { await admin.reanswer(q.id, edit[q.id]); setEdit((x) => { const y = { ...x }; delete y[q.id]; return y }); await load() })}>சேமி · Save answer</button>
              </> : <details><summary className="muted">பதில் · Answer</summary><pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{q.answerText}</pre></details>}
            </div>
            {edit[q.id] === undefined && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEdit({ ...edit, [q.id]: q.answerText ?? '' })}>திருத்து · Re-answer</button>}
          </div>
        ))}
      </div>
    </>
  )
}

function Subs({ admin, plans, saver }: { admin: Admin; plans: PlansConfig; saver: Saver }) {
  const [list, setList] = useState<Subscriber[]>([])
  const { setStatus } = saver
  useEffect(() => { admin.subscribers().then(setList).catch((e: Error) => setStatus({ kind: 'err', text: e.message })) }, [admin, setStatus])
  const [now] = useState(() => Date.now())
  const active = list.filter((s) => s.expiresAt > now)
  return (
    <>
      <div className="admin-card"><h2>MRR ₹{mrr(plans, list, now).toLocaleString('en-IN')}</h2>
        <p className="muted">செயலில் {active.length} · {plans.plans.map((p) => `${p.nameEn}: ${active.filter((s) => s.plan === p.id).length}`).join(' · ')}</p>
        <p className="muted">7 நாளில் முடிவு / expiring in 7 days: {active.filter((s) => s.expiresAt - now < 7 * 86400000).length}</p></div>
      <div className="admin-list">
        {list.map((s) => (
          <div key={s.userId + s.plan} className="admin-row"><div className="grow"><strong>{plans.plans.find((p) => p.id === s.plan)?.nameTa ?? s.plan}</strong> · {s.email || s.userId.slice(0, 8)}
            <p className="muted">{fmtDate(s.startedAt)} → {fmtDate(s.expiresAt)} {s.expiresAt > now ? '' : '· முடிந்தது / expired'}</p></div></div>
        ))}
      </div>
    </>
  )
}

function PlansEditor({ plans, saver, onSave }: { plans: PlansConfig; saver: Saver; onSave: (c: PlansConfig) => Promise<void> }) {
  const [cfg, setCfg] = useState<PlansConfig>(plans)
  const [json, setJson] = useState('')
  const set = (i: number, patch: Partial<Plan>) => setCfg((c) => ({ ...c, plans: c.plans.map((p, j) => (j === i ? { ...p, ...patch } : p)) }))
  const num = (v: string) => Math.max(0, Math.floor(Number(v) || 0))
  return (
    <>
      <div className="admin-card">
        <h2>பொது வரம்புகள் · Limits</h2>
        <label>"வரம்பற்ற" திட்ட மறைமுக தினசரி வரம்பு · Fair-use cap / day<input type="number" min={1} value={cfg.fairUseCap} onChange={(e) => setCfg({ ...cfg, fairUseCap: num(e.target.value) })} /></label>
        <label>தளம் முழுவதும் தினசரி AI பதில் வரம்பு · Global daily AI cap (after this: rule-based answers)<input type="number" min={0} value={cfg.globalDailyAiCap} onChange={(e) => setCfg({ ...cfg, globalDailyAiCap: num(e.target.value) })} /></label>
      </div>
      {cfg.plans.map((p, i) => (
        <div key={p.id} className="admin-card" data-testid="aj-plan-edit">
          <h2>{p.nameTa} <small className="muted">({p.id})</small></h2>
          <label>பெயர் (தமிழ்)<input value={p.nameTa} onChange={(e) => set(i, { nameTa: e.target.value })} /></label>
          <label>Name (English)<input value={p.nameEn} onChange={(e) => set(i, { nameEn: e.target.value })} /></label>
          <label>விலை ₹ · Price<input type="number" min={1} value={p.price} onChange={(e) => set(i, { price: num(e.target.value) })} /></label>
          <label>நாட்கள் · Period days<input type="number" min={1} value={p.periodDays} onChange={(e) => set(i, { periodDays: num(e.target.value) })} /></label>
          <label className="check"><input type="checkbox" checked={!!p.unlimited} onChange={(e) => set(i, { unlimited: e.target.checked })} /> வரம்பற்ற கேள்விகள் (fair-use cap applies)</label>
          {!p.unlimited && <label>தினசரி கேள்விகள் · Questions / day<input type="number" min={0} value={p.dailyQuestions} onChange={(e) => set(i, { dailyQuestions: num(e.target.value) })} /></label>}
          <label>மாதம் ஜாதக PDF · Jathagam PDFs / month<input type="number" min={0} value={p.pdfPerMonth ?? 0} onChange={(e) => set(i, { pdfPerMonth: num(e.target.value) })} /></label>
          <label>அம்சங்கள் (ஒரு வரிக்கு ஒன்று) · Features<textarea rows={3} value={p.features.join('\n')} onChange={(e) => set(i, { features: e.target.value.split('\n').map((x) => x.trim()).filter(Boolean) })} /></label>
          <label className="check"><input type="checkbox" checked={!!p.popular} onChange={(e) => setCfg((c) => ({ ...c, plans: c.plans.map((x, j) => ({ ...x, popular: j === i ? e.target.checked : e.target.checked ? false : x.popular })) }))} /> மிகப் பிரபலம் · Most popular</label>
          <label className="check"><input type="checkbox" checked={p.active} onChange={(e) => set(i, { active: e.target.checked })} /> விற்பனையில் · On sale</label>
        </div>
      ))}
      <div className="admin-head-actions">
        <button type="button" className="btn btn-primary" disabled={saver.busy} onClick={() => saver.run(async () => onSave(validatePlans(cfg)))}>திட்டங்களைச் சேமி · Save plans</button>
        <button type="button" className="btn btn-ghost" onClick={() => setJson(JSON.stringify(cfg, null, 2))}>JSON</button>
      </div>
      {json && <div className="admin-card"><label>Advanced JSON (add / remove plans)<textarea rows={18} value={json} onChange={(e) => setJson(e.target.value)} style={{ fontFamily: 'monospace', fontSize: 13 }} /></label>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => saver.run(async () => { const c = validatePlans(JSON.parse(json)); await onSave(c); setJson('') })}>JSON சேமி · Save JSON</button></div>}
      <p className="muted">மாற்றங்கள் புதிய சந்தாக்களுக்கு மட்டும்; ஏற்கனவே உள்ள சந்தாக்களின் முடிவு தேதி மாறாது. Changes apply to new purchases; existing expiry dates stay.</p>
    </>
  )
}

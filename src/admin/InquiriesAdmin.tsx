import { useEffect, useState } from 'react'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { getRepo } from '../content/index.ts'
import type { ConsultationInquiry, InquiryStatus } from '../content/types.ts'
import { whatsappLinkTo } from './wa.ts'

const STATUSES: { v: InquiryStatus; ta: string }[] = [
  { v: 'new', ta: 'புதியது · New' },
  { v: 'contacted', ta: 'தொடர்பு கொண்டது · Contacted' },
  { v: 'completed', ta: 'முடிந்தது · Completed' },
  { v: 'cancelled', ta: 'ரத்து · Cancelled' },
]

export default function InquiriesAdmin() {
  const [list, setList] = useState<ConsultationInquiry[]>([])
  const [filter, setFilter] = useState<InquiryStatus | 'all'>('all')
  const { status, setStatus, run } = useSaver()
  const load = () => getRepo().then((r) => r.listInquiries()).then(setList).catch((e: unknown) => setStatus({ kind: 'err', text: e instanceof Error ? e.message : String(e) }))
  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const shown = filter === 'all' ? list : list.filter((i) => i.status === filter)
  const setSt = (i: ConsultationInquiry, s: InquiryStatus) => run(async () => { await (await getRepo()).updateInquiryStatus(i.id, s); await load() })
  const del = (i: ConsultationInquiry) => window.confirm(`${i.customerName} — நீக்கவா? Delete?`) && run(async () => { await (await getRepo()).deleteInquiry(i.id); await load() }, 'நீக்கப்பட்டது ✓ Deleted')
  return (
    <>
      <AdminHead title="முன்பதிவுகள்" en={`Booking inquiries · ${list.filter((i) => i.status === 'new').length} new`}>
        <select aria-label="Filter" value={filter} onChange={(e) => setFilter(e.target.value as InquiryStatus | 'all')}>
          <option value="all">அனைத்தும் · All ({list.length})</option>
          {STATUSES.map((s) => <option key={s.v} value={s.v}>{s.ta} ({list.filter((i) => i.status === s.v).length})</option>)}
        </select>
      </AdminHead>
      <StatusLine status={status} />
      {shown.length === 0 && <p className="muted">கோரிக்கைகள் இல்லை. / No inquiries yet.</p>}
      <div className="admin-list">
        {shown.map((i) => (
          <div key={i.id} className="admin-row" data-testid="inquiry-row">
            <div className="grow">
              <strong>{i.customerName}</strong> · <a href={`tel:${i.phone}`}>{i.phone}</a>{i.email && <> · <a href={`mailto:${i.email}`}>{i.email}</a></>}
              <p className="small">{i.serviceName}</p>
              {i.birthDetails && <p className="muted small">பிறப்பு: {i.birthDetails}</p>}
              {i.message && <p className="muted small">{i.message}</p>}
              <p className="muted small">{new Date(i.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
            </div>
            <div className="row-actions">
              <select aria-label="Status" value={i.status} onChange={(e) => setSt(i, e.target.value as InquiryStatus)}>
                {STATUSES.map((s) => <option key={s.v} value={s.v}>{s.ta}</option>)}
              </select>
              <a className="btn btn-ghost btn-sm" href={whatsappLinkTo(i.phone, `வணக்கம் ${i.customerName}, உங்கள் "${i.serviceName}" கோரிக்கை தொடர்பாக…`)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <button type="button" className="btn btn-ghost btn-sm danger" onClick={() => del(i)}>நீக்கு</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

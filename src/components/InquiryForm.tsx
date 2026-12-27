import { useState, type FormEvent } from 'react'
import { getRepo } from '../content/index.ts'
import { PRICE_LIST } from '../config/services.ts'
import { SITE, whatsappLink } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { getServiceLocale, SHARED_UI } from '../i18n/servicesI18n.ts'

/** Public booking inquiry form: saves to `consultation_inquiries`, then offers a pre-filled WhatsApp hand-off. */
export function InquiryForm() {
  const { lang, t } = useI18n()
  const ui = SHARED_UI[lang]
  const defaultSvc = getServiceLocale(PRICE_LIST[0].slug, lang)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState(`${defaultSvc.title} (₹${PRICE_LIST[0].priceInr})`)
  const [birth, setBirth] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const waText = `Vanakkam ${SITE.businessName}. ${name} — "${service}".${birth ? ` ${t.birthDetails}: ${birth}.` : ''}${message ? ` ${message}` : ''}`

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!name.trim() || !/^[+\d][\d\s-]{5,19}$/.test(phone.trim())) return setError(ui.inqErrRequired)
    if (email && !/^\S+@\S+\.\S+$/.test(email)) return setError(ui.inqErrRequired)
    setBusy(true)
    try {
      await (await getRepo()).submitInquiry({ customerName: name, phone, email, serviceName: service, birthDetails: birth, message })
      setDone(true)
    } catch {
      setError(ui.inqErrGeneric)
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <div className="palan-panel inq-done">
        <h2>{ui.inqSentTitle}</h2>
        <p>{ui.inqSentBody}</p>
        <a className="btn btn-wa" href={whatsappLink(waText)} target="_blank" rel="noopener">WhatsApp</a>
      </div>
    )
  }

  return (
    <form className="palan-panel inq-form" onSubmit={submit} aria-labelledby="inq-title" data-clarity-mask="true">
      <h2 id="inq-title">{ui.inqTitle}</h2>
      <p className="muted">{ui.inqLead}</p>
      <div className="inq-grid">
        <label>{ui.inqName}<input name="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} required /></label>
        <label>{ui.inqPhone}<input name="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} required /></label>
        <label>{ui.inqEmail}<input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} /></label>
        <label>{ui.inqService}
          <select name="service" value={service} onChange={(e) => setService(e.target.value)}>
            {PRICE_LIST.map((p) => {
              const loc = getServiceLocale(p.slug, lang)
              return <option key={p.slug} value={`${loc.title} (₹${p.priceInr})`}>{loc.title} — ₹{p.priceInr}</option>
            })}
          </select>
        </label>
      </div>
      <label>{ui.inqBirth}<textarea name="birth" rows={2} value={birth} onChange={(e) => setBirth(e.target.value)} maxLength={1000} /></label>
      <label>{ui.inqMessage}<textarea name="message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={2000} /></label>
      {error && <p className="error-note" role="alert">{error}</p>}
      <button className="btn btn-primary" disabled={busy}>{busy ? ui.inqSending : ui.inqSubmit}</button>
    </form>
  )
}

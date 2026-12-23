import { useState, type FormEvent } from 'react'
import { getRepo } from '../content/index.ts'
import { PRICE_LIST } from '../config/services.ts'
import { SITE, whatsappLink } from '../config/site.ts'

/** Public booking inquiry form: saves to `consultation_inquiries`, then offers a pre-filled WhatsApp hand-off. */
export function InquiryForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState(`${PRICE_LIST[0].titleTa} (₹${PRICE_LIST[0].priceInr})`)
  const [birth, setBirth] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const waText = `வணக்கம் ${SITE.businessName}. நான் ${name}. "${service}" சேவைக்கு முன்பதிவு கோரிக்கை அனுப்பியுள்ளேன்.${birth ? ` பிறப்பு விவரம்: ${birth}.` : ''}${message ? ` ${message}` : ''}`

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!name.trim()) return setError('பெயர் தேவை. / Name is required.')
    if (!/^[+\d][\d\s-]{5,19}$/.test(phone.trim())) return setError('சரியான தொலைபேசி எண் தேவை. / Enter a valid phone number.')
    if (email && !/^\S+@\S+\.\S+$/.test(email)) return setError('சரியான மின்னஞ்சல் தேவை. / Enter a valid email.')
    setBusy(true)
    try {
      await (await getRepo()).submitInquiry({ customerName: name, phone, email, serviceName: service, birthDetails: birth, message })
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }

  if (done)
    return (
      <div className="inquiry-card" role="status" data-testid="inquiry-done">
        <h2>நன்றி! கோரிக்கை பெறப்பட்டது ✓</h2>
        <p>Thank you — your booking inquiry has been received. We will contact you on WhatsApp or phone. Replies come {`within ${2} hours of payment confirmation`}.</p>
        <a className="btn btn-primary" href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">வாட்ஸ்அப்பில் தொடரவும் · Continue on WhatsApp</a>
      </div>
    )

  return (
    <form className="inquiry-card" onSubmit={submit} aria-labelledby="inq-title" data-testid="inquiry-form" data-clarity-mask="true">
      <h2 id="inq-title">முன்பதிவு கோரிக்கை · Booking inquiry</h2>
      <p className="muted">விவரங்களை அனுப்புங்கள் — நாங்கள் தொடர்புகொள்வோம். பணம் இங்கே வசூலிக்கப்படாது. / Send your details and we will contact you. No payment is taken here.</p>
      <div className="inq-grid">
        <label>பெயர் · Name *<input name="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} required /></label>
        <label>தொலைபேசி / வாட்ஸ்அப் · Phone *<input name="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} required /></label>
        <label>மின்னஞ்சல் · Email<input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} /></label>
        <label>சேவை · Service *
          <select name="service" value={service} onChange={(e) => setService(e.target.value)}>
            {PRICE_LIST.map((p) => <option key={p.slug} value={`${p.titleTa} (₹${p.priceInr})`}>{p.titleTa} — ₹{p.priceInr}</option>)}
          </select>
        </label>
      </div>
      <label>பிறந்த தேதி, நேரம், இடம் · Birth date, time & place<textarea name="birth" rows={2} value={birth} onChange={(e) => setBirth(e.target.value)} maxLength={1000} /></label>
      <label>உங்கள் கேள்வி / செய்தி · Message<textarea name="message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={2000} /></label>
      {error && <p className="error-note" role="alert">{error}</p>}
      <button className="btn btn-primary" disabled={busy}>{busy ? 'அனுப்புகிறது…' : 'கோரிக்கை அனுப்பு · Send inquiry'}</button>
    </form>
  )
}

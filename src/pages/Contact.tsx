import { useState, type FormEvent } from 'react'
import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, PageHero, WaIcon } from '../components/Decor.tsx'
import { BusinessDetails } from '../components/BusinessCard.tsx'
import { SITE, mailtoLink, whatsappLink } from '../config/site.ts'

export default function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [err, setErr] = useState('')

  const compose = () =>
    `பெயர் / Name: ${name}\nதொலைபேசி / Phone: ${phone}${email ? `\nமின்னஞ்சல் / Email: ${email}` : ''}\n\n${message}`

  const send = (via: 'whatsapp' | 'email') => (e?: FormEvent) => {
    e?.preventDefault()
    if (!name.trim() || !message.trim()) {
      setErr('பெயரும் செய்தியும் தேவை. / Name and message are required.')
      return
    }
    setErr('')
    const url = via === 'whatsapp' ? whatsappLink(compose()) : mailtoLink(`${SITE.brandEn} — enquiry from ${name}`, compose())
    window.open(url, via === 'whatsapp' ? '_blank' : '_self', 'noopener')
  }

  return (
    <>
      <Seo path="/contact" title="தொடர்பு · Contact Us" description={`Contact ${SITE.businessName}: email ${SITE.email}, WhatsApp / phone ${SITE.phone}.`} />
      <PageHero kicker={`Contact Us · ${SITE.businessName}`} title="தொடர்பு கொள்ள" lead="Contact Us — வாட்ஸ்அப், மின்னஞ்சல் அல்லது கீழே உள்ள படிவம் மூலம் தொடர்பு கொள்ளுங்கள். / Reach us on WhatsApp, by email, or with the form below." />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          <div className="contact-grid">
            <div className="palan-panel">
              <h2>வணிக விவரங்கள் <span className="en-sub">Business details</span></h2>
              <BusinessDetails />
            </div>
            <form className="palan-panel contact-form" onSubmit={send('whatsapp')} noValidate>
              <h2>செய்தி அனுப்புக <span className="en-sub">Send a message</span></h2>
              <label>பெயர் · Name *<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required /></label>
              <label>தொலைபேசி · Phone<input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" /></label>
              <label>மின்னஞ்சல் · Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
              <label>செய்தி · Message *<textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required /></label>
              {err && <p className="error-note" role="alert">{err}</p>}
              <div className="form-actions">
                <button type="submit" className="btn btn-wa"><WaIcon /> வாட்ஸ்அப்பில் அனுப்பு · Send on WhatsApp</button>
                <button type="button" className="btn btn-ghost" onClick={send('email')}>மின்னஞ்சலில் அனுப்பு · Send by email</button>
              </div>
              <p className="note">இந்தப் படிவம் உங்கள் வாட்ஸ்அப் அல்லது மின்னஞ்சல் செயலியைத் திறக்கும்; இணையதளம் எதையும் சேமிப்பதில்லை. / This form opens your WhatsApp or email app; the website does not store anything.</p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

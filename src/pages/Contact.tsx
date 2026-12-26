import { useState, type FormEvent } from 'react'
import { Seo } from '../components/Seo.tsx'
import { PageHead, WaIcon } from '../components/Decor.tsx'
import { BusinessDetails } from '../components/BusinessCard.tsx'
import { SITE, mailtoLink, whatsappLink } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { SocialLinks } from '../components/SocialLinks.tsx'

export default function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [err, setErr] = useState('')
  const { t, lp } = useI18n()

  const compose = () =>
    `${t.name}: ${name}\n${t.phone}: ${phone}${email ? `\n${t.email}: ${email}` : ''}\n\n${message}`

  const send = (via: 'whatsapp' | 'email') => (e?: FormEvent) => {
    e?.preventDefault()
    if (!name.trim() || !message.trim()) {
      setErr(t.nameMessageRequired)
      return
    }
    setErr('')
    const url = via === 'whatsapp' ? whatsappLink(compose()) : mailtoLink(`${SITE.brandEn} — enquiry from ${name}`, compose())
    window.open(url, via === 'whatsapp' ? '_blank' : '_self', 'noopener')
  }

  return (
    <>
      <Seo path={lp('/contact')} title={t.contactTitle} description={`${t.contactLead} ${SITE.email}, ${SITE.phone}.`} />
      <PageHead kicker={`${t.contactTitle} · ${SITE.businessName}`} title={t.contactTitle} lead={t.contactLead} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="contact-grid">
            <div className="palan-panel">
              <h2>{SITE.businessName}</h2>
              <div className="contact-actions">
                <a href={whatsappLink()} target="_blank" rel="noopener">{t.whatsappPhone}: {SITE.phone}</a>
                <a href={`mailto:${SITE.email}`}>{t.email}: {SITE.email}</a>
              </div>
              <BusinessDetails />
              <SocialLinks className="contact-social" />
            </div>
            <form className="palan-panel contact-form" onSubmit={send('whatsapp')} noValidate data-clarity-mask="true">
              <h2>{t.sendMessage}</h2>
              <label>{t.name} *<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required /></label>
              <label>{t.phone}<input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" /></label>
              <label>{t.email}<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
              <label>{t.message} *<textarea rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required /></label>
              {err && <p className="error-note" role="alert">{err}</p>}
              <div className="form-actions">
                <button type="submit" className="btn btn-wa"><WaIcon /> {t.sendWa}</button>
                <button type="button" className="btn btn-ghost" onClick={send('email')}>{t.sendEmail}</button>
              </div>
              <p className="note">{t.formNote}</p>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

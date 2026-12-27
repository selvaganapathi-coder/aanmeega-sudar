import { useState, type FormEvent } from 'react'
import { Seo } from '../components/Seo.tsx'
import { JATHAGAM_COPY } from '../seo/pageCopy.ts'
import { PageHead, WaIcon } from '../components/Decor.tsx'
import { FaqBlock, RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { HowToBook } from '../components/HowToBook.tsx'
import { PRICE_LIST } from '../config/services.ts'
import { SITE, whatsappLink } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { getServiceLocale } from '../i18n/servicesI18n.ts'

export default function Jathagam() {
  const { t, lp, lang } = useI18n()
  const report = PRICE_LIST.find((s) => s.slug === 'horoscope-report') ?? PRICE_LIST[0]
  const loc = getServiceLocale(report.slug, lang)
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [birthTime, setBirthTime] = useState('')
  const [birthPlace, setBirthPlace] = useState('')
  const [phone, setPhone] = useState('')

  const send = (e: FormEvent) => {
    e.preventDefault()
    const text = `Vanakkam ${SITE.businessName}. I would like a jathagam / kundli report.\n${t.name}: ${name}\n${t.birthDate}: ${birthDate}\n${t.birthTime}: ${birthTime}\n${t.birthPlace}: ${birthPlace}${phone ? `\n${t.phone}: ${phone}` : ''}`
    window.open(whatsappLink(text), '_blank', 'noopener')
  }

  return (
    <>
      <Seo path={lp('/jathagam')} />
      <PageHead kicker={`${t.navAi} · ${SITE.businessName}`} title={JATHAGAM_COPY[lang].h1} lead={t.interiorTrust} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <form className="jathagam-form" onSubmit={send} data-clarity-mask="true">
            <h2>{loc.title}</h2>
            <p>{loc.desc}</p>
            <p><strong>₹{report.priceInr}</strong> · {SITE.brandEn} · {SITE.businessName} · {t.ownerLabel}: {SITE.ownerName}</p>
            <label>{t.name}<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required /></label>
            <label>{t.birthDate}<input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} required /></label>
            <label>{t.birthTime}<input type="time" value={birthTime} onChange={(e) => setBirthTime(e.target.value)} /></label>
            <label>{t.birthPlace}<input value={birthPlace} onChange={(e) => setBirthPlace(e.target.value)} autoComplete="address-level2" /></label>
            <label>{t.whatsappPhone}<input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" /></label>
            <button type="submit" className="btn btn-wa"><WaIcon /> {t.sendBirthDetails}</button>
            <div className="hero-actions">
              <LLink className="btn btn-secondary" to="/consultation">{t.heroCtaConsult}</LLink>
              <LLink className="btn btn-ghost" to="/pricing">{t.navServices}</LLink>
            </div>
          </form>
          <div className="palan-panel" style={{ marginTop: 20 }}><HowToBook /></div>
        </div>
      </section>
      <FaqBlock />
      <RelatedLinks />
    </>
  )
}

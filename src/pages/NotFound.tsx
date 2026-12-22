import { Seo } from '../components/Seo.tsx'
import { LLink } from '../components/LLink.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <section className="block">
      <Seo path="/404" title={t.notFoundTitle} description={t.notFoundLead} />
      <div className="wrap section-head">
        <p className="kicker">404</p>
        <h1>{t.notFoundTitle}</h1>
        <p className="lead">{t.notFoundLead}</p>
        <LLink className="btn btn-primary" to="/">{t.goHome}</LLink>
      </div>
    </section>
  )
}

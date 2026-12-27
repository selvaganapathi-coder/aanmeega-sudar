import { Seo } from '../components/Seo.tsx'
import { PageHead } from '../components/Decor.tsx'
import { Sections } from '../components/Bilingual.tsx'
import { POLICIES, policyDescription, policySections, policyTitle } from '../content/policies.ts'
import { SITE } from '../config/site.ts'
import { formatLong } from '../lib/dates.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { SHARED_UI } from '../i18n/servicesI18n.ts'

const POLICY_UI_KEY = {
  terms: 'policyTerms',
  privacy: 'policyPrivacy',
  refund: 'policyRefund',
  delivery: 'policyDelivery',
  disclaimer: 'policyDisclaimer',
} as const

export default function PolicyPage({ id }: { id: keyof typeof POLICIES }) {
  const p = POLICIES[id]
  const { lp, lang, t, brand, business } = useI18n()
  const ui = SHARED_UI[lang]
  const title = ui[POLICY_UI_KEY[id]]
  const heading = policyTitle(id, lang)
  const sections = policySections(id, lang)

  return (
    <>
      <Seo path={lp(p.path)} title={title} description={policyDescription(id, lang)} />
      <PageHead kicker={`${title} · ${business}`} title={title} lead={`${brand} · ${t.ownerLabel}: ${SITE.ownerName}`} />
      <section className="block policy-page" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="palan-panel policy-panel">
            <p className="meta">
              {ui.lastUpdated}: {formatLong(SITE.policiesUpdated, lang)}
            </p>
            <p className="note">{brand} · {business} · {t.ownerLabel}: {SITE.ownerName}</p>
            <div lang={lang}>
              <h2>{heading}</h2>
              <Sections sections={sections} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, PageHero } from '../components/Decor.tsx'
import { BilingualBlocks, LangJump, Sections } from '../components/Bilingual.tsx'
import { POLICIES } from '../content/policies.ts'
import { SITE } from '../config/site.ts'
import { formatEn, formatTa } from '../lib/dates.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function PolicyPage({ id }: { id: keyof typeof POLICIES }) {
  const p = POLICIES[id]
  const { lp, lang, t } = useI18n()
  const title = lang === 'ta' ? p.titleTa : p.titleEn
  return (
    <>
      <Seo path={lp(p.path)} title={title} description={p.descriptionEn} />
      <PageHero kicker={`${p.titleEn} · ${SITE.businessName}`} title={title} lead={`${SITE.brandEn} · Owner ${SITE.ownerName}`} />
      <section className="block policy-page" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          <div className="palan-panel policy-panel">
            <p className="meta">
              {formatTa(SITE.policiesUpdated)} · Last updated: {formatEn(SITE.policiesUpdated)}
            </p>
            <p className="note">{SITE.brandEn} · {SITE.businessName} · {t.ownerLabel}: {SITE.ownerName}</p>
            <LangJump />
            <BilingualBlocks
              ta={<><h2>{p.titleTa}</h2><Sections sections={p.ta} /></>}
              en={<><h2>{p.titleEn}</h2><Sections sections={p.en} /></>}
            />
          </div>
        </div>
      </section>
    </>
  )
}

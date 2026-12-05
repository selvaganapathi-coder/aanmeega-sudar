import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, PageHero } from '../components/Decor.tsx'
import { BilingualBlocks, LangJump, Sections } from '../components/Bilingual.tsx'
import { POLICIES } from '../content/policies.ts'
import { SITE } from '../config/site.ts'
import { formatEn, formatTa } from '../lib/dates.ts'

export default function PolicyPage({ id }: { id: keyof typeof POLICIES }) {
  const p = POLICIES[id]
  return (
    <>
      <Seo path={p.path} title={`${p.titleTa} · ${p.titleEn}`} description={p.descriptionEn} />
      <PageHero kicker={`${p.titleEn} · ${SITE.businessName}`} title={p.titleTa} lead={p.titleEn} />
      <section className="block policy-page" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          <div className="palan-panel policy-panel">
            <p className="meta">
              புதுப்பிக்கப்பட்டது: {formatTa(SITE.policiesUpdated)} · Last updated: {formatEn(SITE.policiesUpdated)}
            </p>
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

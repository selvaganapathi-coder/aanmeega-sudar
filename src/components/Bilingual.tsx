import type { ReactNode } from 'react'
import type { PolicySection } from '../content/policies.ts'

/** Renders **bold** inline markup. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return <>{parts.map((p, i) => (p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p))}</>
}

export function LangJump() {
  return (
    <p className="lang-jump">
      <a href="#ta">தமிழ்</a> · <a href="#en">English</a>
    </p>
  )
}

export function Sections({ sections }: { sections: PolicySection[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.h} className="policy-sec">
          <h3>{s.h}</h3>
          {s.p.map((p, i) => (
            <p key={i}><Rich text={p} /></p>
          ))}
        </section>
      ))}
    </>
  )
}

/** Tamil block first, then English (reviewers read English). */
export function BilingualBlocks({ ta, en }: { ta: ReactNode; en: ReactNode }) {
  return (
    <div className="bi">
      <div className="bi-block" id="ta" lang="ta">
        <p className="bi-label">தமிழ்</p>
        {ta}
      </div>
      <div className="bi-block" id="en" lang="en">
        <p className="bi-label">English</p>
        {en}
      </div>
    </div>
  )
}

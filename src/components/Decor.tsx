export { RasiChip, RasiIcon } from './RasiIcon.tsx'
import { SAMPLE_LABEL, rasiArt } from '../content/rasi.ts'
import type { Accent, RasiSlug } from '../content/rasi.ts'

export function Toranam() {
  return (
    <div className="toranam" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" height="36" width="100%" preserveAspectRatio="xMidYMin slice" viewBox="0 0 1120 36">
        <defs>
          <pattern id="toranamPat" width="56" height="36" patternUnits="userSpaceOnUse">
            <path d="M4 2 Q10 20 16 2" fill="var(--toranam-a)" stroke="var(--toranam-stroke)" strokeWidth=".6" />
            <path d="M16 2 Q22 22 28 2" fill="var(--toranam-b)" stroke="var(--toranam-stroke)" strokeWidth=".6" />
            <path d="M28 2 Q34 20 40 2" fill="var(--toranam-a)" stroke="var(--toranam-stroke)" strokeWidth=".6" />
            <path d="M40 2 Q46 22 52 2" fill="var(--toranam-b)" stroke="var(--toranam-stroke)" strokeWidth=".6" />
            <circle cx="16" cy="3" r="1.4" fill="var(--bead)" />
            <circle cx="28" cy="3" r="1.4" fill="var(--bead)" />
            <circle cx="40" cy="3" r="1.4" fill="var(--bead)" />
          </pattern>
        </defs>
        <rect width="100%" height="36" fill="url(#toranamPat)" />
      </svg>
    </div>
  )
}

export function Kolam() {
  return (
    <div className="kolam" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" height="18" width="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 960 18">
        <defs>
          <pattern id="kolamPat" width="48" height="18" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="9" r="1.6" fill="var(--bead)" />
            <circle cx="24" cy="9" r="1.6" fill="var(--bead)" />
            <circle cx="42" cy="9" r="1.6" fill="var(--bead)" />
            <path d="M6 9 L15 4 L24 9 L33 4 L42 9 L33 14 L24 9 L15 14 Z" fill="none" stroke="var(--kolam-stroke)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="18" fill="url(#kolamPat)" />
      </svg>
    </div>
  )
}

export function DeepamDivider() {
  return (
    <div className="deepam-div" aria-hidden="true">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path fill="#FF7A00" d="M16 2c2 6 8 9 8 15a8 8 0 1 1-16 0c0-6 6-9 8-15z" />
        <path fill="#E0A100" d="M16 11c1 3 4 4.2 4 7a4 4 0 1 1-8 0c0-2.8 3-4 4-7z" />
        <path fill="#B3122E" d="M6 24h20c0 4-4 6-10 6s-10-2-10-6z" />
      </svg>
    </div>
  )
}

export function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M4 3.5h16A2.5 2.5 0 0 1 22.5 6v9A2.5 2.5 0 0 1 20 17.5H9.2L4.8 21.2a.8.8 0 0 1-1.3-.6V6A2.5 2.5 0 0 1 4 3.5Z" />
    </svg>
  )
}

export function SampleTag({ children = 'மாதிரி உரை' }: { children?: string }) {
  return <span className="sample-tag">{children}</span>
}

/** The mandatory label on every sample prediction. */
export function SampleNotice() {
  return <span className="sample-tag sample-strong">{SAMPLE_LABEL}</span>
}

export function SectionHead({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <div className="section-head">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}

export function PageHero({ kicker, title, lead, badge, rasi, compact }: { kicker: string; title: string; lead?: string; badge?: string; rasi?: { slug: RasiSlug; accent: Accent; title: string }; compact?: boolean }) {
  return (
    <>
      <section className={`page-hero${compact ? ' page-hero-compact' : ''}`}>
        <div className={`wrap page-hero-grid${rasi ? " rasi-hero-layout" : ""}`}>
          <div className="page-hero-art">
            {rasi ? (
              <img
                className="rasi-hero-illu"
                src={rasiArt(rasi.slug)}
                width={1024}
                height={1024}
                alt={rasi.title}
              />
            ) : (
              <img src="/brand/hero-art-440.webp" width="440" height="553" alt="தீபம், தாமரை, கோபுரம் — ஆன்மீகச் சுடர் சின்னம்" />
            )}
          </div>
          <div className="page-hero-copy">
            {badge && <span className="badge">{badge}</span>}
            <p className="kicker">{kicker}</p>
            <h1>{title}</h1>
            {lead && <p className="lead">{lead}</p>}
          </div>
        </div>
      </section>
      <Kolam />
    </>
  )
}

export function Loading() {
  return <p className="loading" role="status">ஏற்றுகிறது… / Loading…</p>
}

export function ErrorNote({ message }: { message: string }) {
  return <p className="error-note" role="alert">உள்ளடக்கத்தை ஏற்ற முடியவில்லை. / Could not load content. <small>{message}</small></p>
}

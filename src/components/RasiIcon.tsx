import type { ReactNode } from 'react'
import type { Accent, RasiSlug } from '../content/rasi.ts'

/**
 * Original hand-drawn SVG icons for the 12 rasis. Drawn for this site (Theme 1 Original:
 * cream, teal, gold, lotus pink, deepam orange). Not taken from clip-art or symbol fonts.
 */
const ICONS: Record<RasiSlug, (c: string) => ReactNode> = {
  mesham: (c) => (
    <>
      <path d="M10 46c4-22 12-24 22-10 10-14 18-12 22 10" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M20 28c-9-14-4-20 6-11" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M44 28c9-14 4-20-6-11" fill="none" stroke={c} strokeWidth="2.5" />
      <circle cx="27" cy="36" r="1.8" fill={c} />
      <circle cx="37" cy="36" r="1.8" fill={c} />
      <path d="M30 42c1.5 2.2 3.5 2.2 5 0" fill="none" stroke={c} strokeWidth="1.8" />
    </>
  ),
  rishabam: (c) => (
    <>
      <circle cx="32" cy="36" r="13" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M15 28c0-16 34-16 34 0" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M20 16l-5-8M44 16l5-8" fill="none" stroke={c} strokeWidth="2.4" />
      <circle cx="27" cy="34" r="1.7" fill={c} />
      <circle cx="37" cy="34" r="1.7" fill={c} />
    </>
  ),
  mithunam: (c) => (
    <>
      <path d="M20 10v44M44 10v44M12 10h40M12 54h40" fill="none" stroke={c} strokeWidth="2.5" />
      <circle cx="20" cy="20" r="3.4" fill={c} />
      <circle cx="44" cy="20" r="3.4" fill={c} />
    </>
  ),
  kadagam: (c) => (
    <>
      <path d="M30 16a10 10 0 1 0-2 14c6 2 14 0 18-6" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M34 48a10 10 0 1 0 2-14c-6-2-14 0-18 6" fill="none" stroke={c} strokeWidth="2.5" />
      <circle cx="24" cy="18" r="2" fill={c} />
      <circle cx="40" cy="46" r="2" fill={c} />
    </>
  ),
  simmam: (c) => (
    <>
      <path d="M26 13c4-6 13-5 14 4M15 20c-7-2-7 11 0 13M14 36c-5 6 4 13 11 10M38 16c9-3 13 8 6 14" fill="none" stroke={c} strokeWidth="2.2" />
      <circle cx="26" cy="28" r="10" fill="none" stroke={c} strokeWidth="2.5" />
      <circle cx="22.5" cy="26" r="1.6" fill={c} />
      <circle cx="29.5" cy="26" r="1.6" fill={c} />
      <path d="M24 32c1.2 2 3 2 4.2 0" fill="none" stroke={c} strokeWidth="1.7" />
      <path d="M36 30c14 2 16 14 6 18-4 1.6-2 8 6 6" fill="none" stroke={c} strokeWidth="2.5" />
    </>
  ),
  kanni: (c) => (
    <>
      <path d="M16 10v44M16 10c8 0 9 14 0 18M33 10v44M33 10c8 0 9 14 0 18M50 10v24c0 12-7 16-16 11" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M44 42l7 12 7-5" fill="none" stroke={c} strokeWidth="2.3" />
    </>
  ),
  thulam: (c) => (
    <>
      <path d="M32 8v20" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M12 28h40" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M8 48h48" fill="none" stroke={c} strokeWidth="2.6" />
      <path d="M18 28l-7 16h18l-7-16M46 28l-7 16h18l-7-16" fill="none" stroke={c} strokeWidth="2.3" />
      <circle cx="32" cy="28" r="2.6" fill={c} />
    </>
  ),
  viruchigam: (c) => (
    <>
      <path d="M14 10v44M14 10c8 0 9 14 0 18M31 10v44M31 10c8 0 9 14 0 18M48 10v28l10-6" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M48 38l10 6" fill="none" stroke={c} strokeWidth="2.5" />
      <circle cx="58" cy="46" r="2.6" fill={c} />
    </>
  ),
  dhanusu: (c) => (
    <>
      <path d="M12 52L52 12" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M34 12h18v18" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M22 36l10 10" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M16 20c10-14 30-8 34 12" fill="none" stroke={c} strokeWidth="2.3" />
    </>
  ),
  magaram: (c) => (
    <>
      <path d="M10 40L30 14l14 22" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M44 36c10 0 14 8 8 14-6 8-18 3-12-5" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M10 40c0 10 12 14 20 6" fill="none" stroke={c} strokeWidth="2.3" />
      <circle cx="26" cy="20" r="1.8" fill={c} />
    </>
  ),
  kumbam: (c) => (
    <>
      <path d="M24 16c0-7 16-7 16 0v5c0 3-3 5-8 5s-8-2-8-5z" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M24 26c-5 7-5 16 0 22h16c5-6 5-15 0-22" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M14 54l6-6 6 6 6-6 6 6 6-6" fill="none" stroke={c} strokeWidth="2.3" />
      <path d="M22 10h20" fill="none" stroke={c} strokeWidth="2.3" />
    </>
  ),
  meenam: (c) => (
    <>
      <path d="M20 12c-14 12-14 28 0 40" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M44 12c14 12 14 28 0 40" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M12 32h40" fill="none" stroke={c} strokeWidth="2.5" />
      <circle cx="22" cy="20" r="1.8" fill={c} />
      <circle cx="42" cy="44" r="1.8" fill={c} />
    </>
  ),
}

const STROKE: Record<Accent, string> = {
  pink: 'var(--pink-text)',
  teal: 'var(--teal)',
  gold: 'var(--gold-text)',
  orange: 'var(--gold-text)',
}

export function RasiIcon({ slug, accent, size = 32, title, framed = false }: { slug: RasiSlug; accent: Accent; size?: number; title?: string; framed?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`rasi-icon rasi-icon-${accent}`}
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {framed && <circle cx="32" cy="32" r="30" fill="var(--chip)" stroke="none" />}
      {ICONS[slug](STROKE[accent])}
    </svg>
  )
}

export function RasiChip({ slug, accent, size = 48 }: { slug: RasiSlug; accent: Accent; size?: number }) {
  return (
    <span className={`chip rasi-chip c-${accent}`} aria-hidden="true">
      <RasiIcon slug={slug} accent={accent} size={Math.round(size * 0.78)} />
    </span>
  )
}

import { SOCIAL, SOCIAL_LINKS } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

type SocialKey = (typeof SOCIAL_LINKS)[number]['key']

/** Brand glyphs (Simple Icons paths, CC0), drawn in currentColor. */
export function SocialIcon({ name }: { name: SocialKey }) {
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.52.01-4.77.07-2.25.1-3.3 1.17-3.4 3.4-.06 1.25-.07 1.62-.07 4.77s.01 3.52.07 4.77c.1 2.22 1.15 3.3 3.4 3.4 1.25.06 1.62.07 4.77.07s3.52-.01 4.77-.07c2.24-.1 3.3-1.17 3.4-3.4.06-1.25.07-1.62.07-4.77s-.01-3.52-.07-4.77c-.1-2.23-1.16-3.3-3.4-3.4-1.25-.06-1.62-.07-4.77-.07Zm0 3.06a4.98 4.98 0 1 1 0 9.96 4.98 4.98 0 0 1 0-9.96Zm0 1.8a3.18 3.18 0 1 0 0 6.36 3.18 3.18 0 0 0 0-6.36Zm5.17-3.2a1.16 1.16 0 1 1 0 2.33 1.16 1.16 0 0 1 0-2.33Z" />
      </svg>
    )
  }
  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  )
}

/**
 * Row of official social profile links.
 * variant "light" for cream page sections, "dark" for the maroon footer.
 */
export function SocialLinks({ variant = 'light', showLabel = true, only, className = '' }: { variant?: 'light' | 'dark'; showLabel?: boolean; only?: SocialKey[]; className?: string }) {
  const { t } = useI18n()
  const links = only ? SOCIAL_LINKS.filter((l) => only.includes(l.key)) : SOCIAL_LINKS
  return (
    <div className={`social-row social-row-${variant} ${className}`.trim()} data-testid="social-links">
      {showLabel && <span className="social-row-label">{t.followUs}</span>}
      <ul className="social-list" aria-label={t.followUs}>
        {links.map((l) => (
          <li key={l.key}>
            <a className={`social-link social-${l.key}`} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label} — ${t.followUs}`} title={l.label}>
              <SocialIcon name={l.key} />
              <span>{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { SOCIAL }

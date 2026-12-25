import { SITE, whatsappLink } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { WaIcon } from './Decor.tsx'

/** Luxury founder and trust band: brand, business, owner, and one-tap contact pills. */
export function OwnerHighlight({ className = '' }: { razorpayNote?: boolean; className?: string }) {
  const { t, business, owner } = useI18n()
  return (
    <div className={`owner-highlight ${className}`.trim()} data-testid="owner-highlight">
      <div className="owner-highlight-grid">
        <div className="owner-identity">
          <span className="owner-emblem" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="34" height="34">
              <path fill="#E8C476" d="M24 6c2.2 6.2 8.4 9.2 8.4 15.4A8.4 8.4 0 1 1 15.6 21.4C15.6 15.2 21.8 12.2 24 6z" />
              <path fill="#F3D7A1" d="M24 16.2c1.1 3.1 4.2 4.4 4.2 7.3a4.2 4.2 0 1 1-8.4 0c0-2.9 3.1-4.2 4.2-7.3z" />
              <path fill="#C4932E" d="M12 33.2h24c0 4.2-4.6 6.6-12 6.6s-12-2.4-12-6.6z" />
            </svg>
          </span>
          <div>
            <b className="owner-highlight-brand">{SITE.brandEn} · <span lang="ta">{SITE.brandTa}</span></b>
            <span className="owner-highlight-biz">{SITE.businessName} · <span lang="ta">{business === SITE.businessNameTa ? business : SITE.businessNameTa}</span></span>
            <span className="owner-highlight-owner">{t.founderAstrologer}: {SITE.ownerName} · {t.ownerLabel}: {owner}</span>
          </div>
        </div>
        <div className="owner-contacts">
          <a className="footer-contact-pill" href={whatsappLink()} rel="noopener" target="_blank">
            <span className="dot" aria-hidden="true" />
            <WaIcon /> {SITE.phone}
          </a>
          <a className="footer-contact-pill owner-email" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
    </div>
  )
}

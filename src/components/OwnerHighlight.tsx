import { SITE } from '../config/site.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

/** Highlighted business name + owner, so customers see whose service they use and pay for.
 *  Always shows Aanmeega Sudar, Mokshitha Jothidam and Selvaganapathi. */
export function OwnerHighlight({ className = '' }: { razorpayNote?: boolean; className?: string }) {
  const { t, business, owner } = useI18n()
  return (
    <div className={`owner-highlight ${className}`.trim()} data-testid="owner-highlight">
      <b className="owner-highlight-biz">{SITE.brandEn} · {business} · <span lang="en">{SITE.businessName}</span></b>
      <span className="owner-highlight-owner">{t.ownerLabel}: {owner} · <span lang="en">Owner: {SITE.ownerName}</span></span>
    </div>
  )
}

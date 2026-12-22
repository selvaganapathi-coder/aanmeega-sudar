import { SITE } from '../config/site.ts'
import { MESSAGES } from '../i18n/messages.ts'

/** Site-wide SEO defaults. Pure module (also imported by scripts/postbuild.mjs). */
export const DEFAULT_TITLE = `${SITE.brandTa} · ${SITE.brandEn} · ${SITE.businessName}`
export const DEFAULT_DESCRIPTION = MESSAGES.ta.seoLanding
export const DEFAULT_OG_IMAGE = '/og-default.jpg'

export const pageTitle = (t?: string) => (t ? `${t} · ${SITE.brandEn}` : DEFAULT_TITLE)

import { SITE } from '../config/site.ts'

/** Site-wide SEO defaults. Pure module (also imported by scripts/postbuild.mjs). */
export const DEFAULT_TITLE = `${SITE.brandTa} · ${SITE.businessName}`
export const DEFAULT_DESCRIPTION =
  'ஆன்மீகச் சுடர் — மோக்ஷிதா ஜோதிடம் (Mokshitha Jothidam): ராசி பலன், பஞ்சாங்கம், ஆன்மீகக் கட்டுரைகள் மற்றும் ஆன்லைன் ஜோதிட ஆலோசனை — தமிழில்.'
export const DEFAULT_OG_IMAGE = '/og-default.jpg'

export const pageTitle = (t?: string) => (t ? `${t} · ${SITE.brandTa}` : DEFAULT_TITLE)

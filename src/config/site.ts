/**
 * Business details shown on every page (header, footer, Contact, Pricing and the policy pages).
 * Edit this one file to change them. No postal address is published (owner's decision, 16 Dec 2026).
 *
 * Do NOT add a GST number (the business is not GST-registered), a UPI ID or a payment link here.
 */
export const SITE = {
  /** Brand of the website */
  brandTa: 'ஆன்மீகச் சுடர்',
  brandEn: 'Aanmeega Sudar',
  /** Trading / business name — must be spelled exactly like this everywhere. */
  businessName: 'Mokshitha Jothidam',
  businessNameTa: 'மோக்ஷிதா ஜோதிடம்',
  /** Owner's display name, shown on every public page. */
  ownerName: 'Selvaganapathi',
  ownerNameTa: 'செல்வகணபதி',
  /** Registered legal name of the proprietor / entity. */
  legalName: 'Mokshitha Jothidam',
  legalNameTa: 'மோக்ஷிதா ஜோதிடம்',
  email: 'selvaganapathi.consultant@gmail.com',
  /** Display phone (also the WhatsApp number). */
  phone: '+91 98949 58643',
  /** WhatsApp number in international format, digits only (used for wa.me links). */
  whatsappNumber: '919894958643',
  /** Public origin, used for canonical URLs, OG tags and sitemap. Overridden by VITE_SITE_URL. */
  siteUrl: 'https://aanmeegasudar.in',
  /** Policy "last updated" date (ISO). */
  policiesUpdated: '2026-12-23',
  gstRegistered: false,
} as const

/**
 * Service delivery commitments (Service Delivery Policy, Pricing, Terms).
 */
export const DELIVERY = {
  /** Reply time after payment is confirmed, for report / question services. */
  replyHours: 2,
  replyTa: 'பணம் உறுதியான 2 மணி நேரத்தில்',
  replyEn: 'within 2 hours of payment confirmation',
  channelsTa: 'வாட்ஸ்அப் அல்லது மின்னஞ்சல்',
  channelsEn: 'WhatsApp or email',
} as const

/**
 * Refund & Cancellation terms (owner-confirmed, 6 Dec 2026): no refund once delivered; cancellation only
 * before work starts; full refund within 5–7 business days if the service cannot be delivered.
 */
export const REFUND = {
  undeliveredRefundBusinessDays: '5–7',
  /**
   * NOT CONFIRMED by the owner. The owner said "No refunds" and "cancellation only before work starts",
   * without saying whether a cancelled booking is refunded. Leave false until confirmed; true adds
   * "a cancellation before work starts is refunded in full within 5–7 business days" to the policy.
   */
  refundOnCancelBeforeWork: false,
} as const

/**
 * Official social media pages (Chairman, 26 Dec 2026). Shown in the footer, Home About section,
 * Contact and Videos pages, and listed in the Organization JSON-LD `sameAs`.
 */
export const SOCIAL = {
  instagram: 'https://www.instagram.com/anmikambymokshitha/',
  facebook: 'https://www.facebook.com/profile.php?id=61584647470284',
  youtube: 'https://www.youtube.com/@AnmikamByMokshitha',
} as const

export const SOCIAL_LINKS = [
  { key: 'instagram', label: 'Instagram', href: SOCIAL.instagram },
  { key: 'facebook', label: 'Facebook', href: SOCIAL.facebook },
  { key: 'youtube', label: 'YouTube', href: SOCIAL.youtube },
] as const

export const whatsappLink = (text?: string): string =>
  `https://wa.me/${SITE.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const mailtoLink = (subject: string, body?: string): string =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

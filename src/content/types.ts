import type { Lang } from '../i18n/languages.ts'

export type RasiSlug =
  | 'mesham' | 'rishabam' | 'mithunam' | 'kadagam' | 'simmam' | 'kanni'
  | 'thulam' | 'viruchigam' | 'dhanusu' | 'magaram' | 'kumbam' | 'meenam'

export type Period = 'daily' | 'weekly' | 'monthly'

export const RASI_CATEGORY_KEYS = ['health', 'money', 'relationship', 'career', 'education', 'remedy'] as const
export type RasiCategoryKey = (typeof RASI_CATEGORY_KEYS)[number]
export const RASI_RATED_CATEGORY_KEYS = ['health', 'money', 'relationship', 'career'] as const
export type RasiRatedCategoryKey = (typeof RASI_RATED_CATEGORY_KEYS)[number]

export interface RasiRatedCategory {
  text: string
  /** Integer 1–5. */
  rating: number
}

export interface RasiTextCategory {
  text: string
}

/** Tamil category-wise forecast. Null/undefined keeps older overview-only rows working. */
export interface RasiCategories {
  health: RasiRatedCategory
  money: RasiRatedCategory
  relationship: RasiRatedCategory
  career: RasiRatedCategory
  education: RasiTextCategory
  remedy: RasiTextCategory
}

export type RasiCategoryTexts = Partial<Record<RasiCategoryKey, string>>

export interface RasiPalan {
  rasi: RasiSlug
  period: Period
  /** ISO date (YYYY-MM-DD): the day, the Monday of the week, or the 1st of the month. */
  periodStart: string
  body: string
  /** Optional localized overview texts keyed by non-Tamil language code. */
  translations?: Partial<Record<Lang, string>>
  luckyNumber?: string
  luckyColour?: string
  luckyDirection?: string
  isSample: boolean
  /** Tamil category-wise breakdown. Absent on legacy rows. */
  categories?: RasiCategories | null
  /** Localized category prose keyed by non-Tamil language. Ratings stay on `categories`. */
  categoryTranslations?: Partial<Record<Lang, RasiCategoryTexts>>
  chandrashtamam?: boolean
  /** Tamil Chandrashtamam window, mainly for weekly rows. */
  chandrashtamamDays?: string
  chandrashtamamDaysTranslations?: Partial<Record<Lang, string>>
}

export interface Panchangam {
  id?: string
  date: string
  tithi: string
  nakshatram: string
  yogam?: string
  rahuKalam: string
  yamagandam?: string
  nallaNeram: string
  notes?: string
  published: boolean
  isSample: boolean
}

export interface BlogTranslation {
  lang: Lang
  title: string
  excerpt: string
  /** Sanitised HTML from the admin rich-text editor. */
  bodyHtml: string
  coverAlt: string
  seoTitle?: string
  seoDescription?: string
  /** Language-level publish flag. Tamil follows the post publish state. */
  published: boolean
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  /** Sanitised HTML from the admin rich-text editor. */
  bodyHtml: string
  coverUrl: string
  coverAlt: string
  category: string
  author: string
  /** ISO date-time */
  publishedAt: string
  readMinutes: number
  status: 'draft' | 'published'
  seoTitle?: string
  seoDescription?: string
  ogImage?: string
  tags?: string[]
  isSample: boolean
  /** Manual language versions. Tamil is required. */
  translations: Partial<Record<Lang, BlogTranslation>>
  /** Language of the title/body currently shown. */
  contentLang: Lang
  /** True when the requested language was missing and Tamil is shown instead. */
  fallback: boolean
  /** Languages that have a published public version. */
  availableLangs: Lang[]
}

export interface Video {
  id: string
  youtubeId: string
  title: string
  durationLabel?: string
  /** Optional custom thumbnail (sample mode); defaults to the YouTube thumbnail. */
  thumbnailUrl?: string
  publishedAt: string
  sortOrder: number
  published: boolean
  isSample: boolean
}

export type DeliveryMode = 'whatsapp' | 'email' | 'phone' | 'online'

/** A priced service from the owner's price list (src/config/services.ts). */
export interface PricedService {
  slug: string
  titleTa: string
  titleEn: string
  descTa: string
  descEn: string
  /** Price in whole rupees (INR). */
  priceInr: number
  deliverableTa: string
  deliverableEn: string
  deliveryModes: DeliveryMode[]
  imageUrl: string
  /** Shown as a card on the home page. */
  featured: boolean
}

/**
 * A consultation card managed in the admin (Supabase table `consultations`).
 * Price and English fields are optional because the backend table does not have them yet.
 */
export interface ConsultationService {
  id: string
  titleTa: string
  descTa: string
  /** Pre-filled WhatsApp message for the card's button. */
  whatsappText?: string
  sortOrder: number
  active: boolean
  priceInr?: number
  titleEn?: string
  imageUrl?: string
  featured?: boolean
}

export interface AdminSession {
  email: string
  isAdmin: boolean
}

export type InquiryStatus = 'new' | 'contacted' | 'completed' | 'cancelled'

/** A booking inquiry from the public Consultation form (Supabase table `consultation_inquiries`). */
export interface ConsultationInquiry {
  id: string
  customerName: string
  phone: string
  email?: string
  serviceName: string
  birthDetails?: string
  message?: string
  status: InquiryStatus
  createdAt: string
}

export type NewInquiry = Omit<ConsultationInquiry, 'id' | 'status' | 'createdAt'>

/** Single-row site settings (Supabase table `site_settings`). */
export interface SiteSettings {
  siteName: string
  tagline: string
  whatsappNumber: string
  socialLinks: { youtube?: string; instagram?: string; facebook?: string }
  footerText: string
}

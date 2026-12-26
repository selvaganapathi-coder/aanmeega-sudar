import type { Lang } from '../i18n/languages.ts'
import type { SeoHubKey, SeoHubOverrideRecord, SeoHubScope } from './seoHubOverrides.ts'
import type { AdminSession, ConsultationInquiry, InquiryStatus, NewInquiry, SiteSettings, BlogPost, ConsultationService, Panchangam, Period, RasiPalan, RasiSlug, Video } from './types.ts'

/** Read side used by the public site. */
export interface ContentReader {
  readonly mode: 'sample' | 'supabase'
  /** Latest published palan (period_start ≤ today) for every rasi, for one period. */
  listRasiPalan(period: Period): Promise<RasiPalan[]>
  /** Latest daily, weekly and monthly palan for one rasi. */
  getRasiPalan(rasi: RasiSlug): Promise<Record<Period, RasiPalan | null>>
  /** Panchangam for today (IST), or the most recent earlier entry. */
  getTodayPanchangam(): Promise<Panchangam | null>
  listBlogPosts(opts?: { limit?: number; lang?: Lang }): Promise<BlogPost[]>
  getBlogPost(slug: string, lang?: Lang): Promise<BlogPost | null>
  listVideos(opts?: { limit?: number }): Promise<Video[]>
  listServices(): Promise<ConsultationService[]>
  /** Public booking inquiry (insert-only for visitors). */
  submitInquiry(i: NewInquiry): Promise<void>
  getSiteSettings(): Promise<SiteSettings | null>
  getSeoHubOverride(hubKey: SeoHubKey, scope: SeoHubScope, lang: Lang): Promise<SeoHubOverrideRecord | null>
}

/** Write side used by the admin panel. Writes are allowed only for an admin session (RLS-enforced on Supabase). */
export interface ContentWriter {
  /** Entries for one period and period start, all 12 rasis. */
  getRasiPalanFor(period: Period, periodStart: string): Promise<RasiPalan[]>
  saveRasiPalan(entries: RasiPalan[]): Promise<void>
  listPanchangam(): Promise<Panchangam[]>
  savePanchangam(p: Panchangam): Promise<Panchangam>
  deletePanchangam(id: string): Promise<void>
  listAllBlogPosts(): Promise<BlogPost[]>
  getBlogPostById(id: string): Promise<BlogPost | null>
  saveBlogPost(p: BlogPost): Promise<BlogPost>
  deleteBlogPost(id: string): Promise<void>
  /** Uploads a blog cover image and returns its public URL. */
  uploadCover(file: Blob, filename: string): Promise<string>
  listAllVideos(): Promise<Video[]>
  saveVideo(v: Video): Promise<Video>
  deleteVideo(id: string): Promise<void>
  listAllServices(): Promise<ConsultationService[]>
  saveService(s: ConsultationService): Promise<ConsultationService>
  deleteService(id: string): Promise<void>
  listInquiries(): Promise<ConsultationInquiry[]>
  updateInquiryStatus(id: string, status: InquiryStatus): Promise<void>
  deleteInquiry(id: string): Promise<void>
  saveSiteSettings(s: SiteSettings): Promise<void>
  listSeoHubOverrides(hubKey: SeoHubKey): Promise<SeoHubOverrideRecord[]>
  saveSeoHubOverride(rec: SeoHubOverrideRecord): Promise<SeoHubOverrideRecord>
  deleteSeoHubOverride(hubKey: SeoHubKey, scope: SeoHubScope, lang: Lang): Promise<void>
}

export interface AuthAdapter {
  getSession(): Promise<AdminSession | null>
  signIn(email: string, password: string): Promise<AdminSession>
  signOut(): Promise<void>
}

export type ContentRepo = ContentReader & ContentWriter & { auth: AuthAdapter }

export const newId = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

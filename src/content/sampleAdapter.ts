import type { ContentRepo } from './repo.ts'
import type { SeoHubKey, SeoHubOverrideRecord, SeoHubScope } from './seoHubOverrides.ts'
import { newId } from './repo.ts'
import type { ConsultationInquiry, SiteSettings, BlogPost, ConsultationService, Panchangam, Period, RasiPalan, RasiSlug, Video } from './types.ts'
import { sampleConsultations, sampleBlogPosts, samplePanchangam, sampleRasiPalan, sampleVideos } from './sampleData.ts'
import { todayIST } from '../lib/dates.ts'
import { DEFAULT_LANG, type Lang } from '../i18n/languages.ts'
import { ensurePostTranslations, isLangPublic, resolveBlogPost, withTamilDisplay } from './blogI18n.ts'

/**
 * Sample adapter (default). Content lives in memory, seeded with labelled sample data.
 * Admin edits are kept in this browser's localStorage only, so the preview admin can be tried
 * without a backend. Nothing is sent anywhere.
 */
const KEY = 'aanmeega-sudar:sample:v1'
const INQ_KEY = 'aanmeega-sudar:sample:inquiries'
const SETTINGS_KEY = 'aanmeega-sudar:sample:settings'
const readJson = <T,>(k: string, d: T): T => {
  try {
    return typeof localStorage === 'undefined' ? d : ((JSON.parse(localStorage.getItem(k) ?? 'null') as T | null) ?? d)
  } catch {
    return d
  }
}
const writeJson = (k: string, v: unknown) => {
  if (typeof localStorage !== 'undefined') localStorage.setItem(k, JSON.stringify(v))
}
const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'ஆன்மீகச் சுடர்', tagline: 'by மோக்ஷிதா ஜோதிடம் (Mokshitha Jothidam)', whatsappNumber: '9894958643', socialLinks: {},
  footerText: 'ஆன்மீகச் சுடர் · மோக்ஷிதா ஜோதிடம்',
}
const SESSION_KEY = 'aanmeega-sudar:sample-session'

interface Store {
  palan: RasiPalan[]
  panchangam: Panchangam[]
  posts: BlogPost[]
  videos: Video[]
  services: ConsultationService[]
}

function seed(): Store {
  return {
    palan: sampleRasiPalan(),
    panchangam: samplePanchangam(),
    posts: sampleBlogPosts(),
    videos: sampleVideos(),
    services: sampleConsultations(),
  }
}

function load(): Store {
  const fresh = seed()
  if (typeof localStorage === 'undefined') return fresh
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return fresh
    const saved = JSON.parse(raw) as Partial<Store>
    // Saved admin edits win; sample rows are regenerated so the dates stay current.
    const keyP = (p: RasiPalan) => `${p.rasi}|${p.period}|${p.periodStart}`
    const savedPalan = saved.palan ?? []
    const savedKeys = new Set(savedPalan.map(keyP))
    return {
      palan: [...savedPalan, ...fresh.palan.filter((p) => !savedKeys.has(keyP(p)))],
      panchangam: mergeById(saved.panchangam, fresh.panchangam, (p) => p.id ?? p.date),
      posts: mergeById(saved.posts, fresh.posts, (p) => p.id).map((p) => withTamilDisplay(ensurePostTranslations(p))),
      videos: mergeById(saved.videos, fresh.videos, (v) => v.id),
      services: saved.services ?? fresh.services,
    }
  } catch {
    return fresh
  }
}

function mergeById<T>(saved: T[] | undefined, fresh: T[], id: (t: T) => string): T[] {
  if (!saved) return fresh
  const ids = new Set(saved.map(id))
  const deleted = new Set<string>(JSON.parse(localStorage.getItem(KEY + ':deleted') ?? '[]'))
  return [...saved, ...fresh.filter((f) => !ids.has(id(f)) && !deleted.has(id(f)))]
}

export function createSampleRepo(): ContentRepo {
  let store = load()
  const persist = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(store))
    } catch {
      throw new Error('உலாவி சேமிப்பு நிரம்பியது (browser storage is full). சிறிய படத்தைப் பயன்படுத்தவும்.')
    }
  }
  const markDeleted = (id: string) => {
    const k = KEY + ':deleted'
    const d = new Set<string>(JSON.parse(localStorage.getItem(k) ?? '[]'))
    d.add(id)
    localStorage.setItem(k, JSON.stringify([...d]))
  }
  const today = () => todayIST()
  const latest = (rasi: RasiSlug, period: Period): RasiPalan | null =>
    store.palan
      .filter((p) => p.rasi === rasi && p.period === period && p.periodStart <= today())
      .sort((a, b) => b.periodStart.localeCompare(a.periodStart))[0] ?? null
  const published = () =>
    store.posts
      .filter((p) => p.status === 'published' && p.publishedAt.slice(0, 10) <= today())
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  const ok = <T,>(v: T) => Promise.resolve(structuredClone(v))

  return {
    mode: 'sample',
    async listRasiPalan(period) {
      const rasis = [...new Set(store.palan.map((p) => p.rasi))]
      return ok(rasis.map((r) => latest(r, period)).filter((p): p is RasiPalan => !!p))
    },
    async getRasiPalan(rasi) {
      return ok({ daily: latest(rasi, 'daily'), weekly: latest(rasi, 'weekly'), monthly: latest(rasi, 'monthly') })
    },
    async getTodayPanchangam() {
      const p = store.panchangam.filter((x) => x.published && x.date <= today()).sort((a, b) => b.date.localeCompare(a.date))[0]
      return ok(p ?? null)
    },
    async listBlogPosts(opts) {
      const lang: Lang = opts?.lang ?? DEFAULT_LANG
      const list = published()
        .filter((p) => isLangPublic(p, lang))
        .map((p) => resolveBlogPost(p, lang))
      return ok(opts?.limit ? list.slice(0, opts.limit) : list)
    },
    async getBlogPost(slug, lang = DEFAULT_LANG) {
      const found = published().find((p) => p.slug === slug)
      return ok(found ? resolveBlogPost(found, lang) : null)
    },
    async listVideos(opts) {
      const list = store.videos.filter((v) => v.published).sort((a, b) => a.sortOrder - b.sortOrder || b.publishedAt.localeCompare(a.publishedAt))
      return ok(opts?.limit ? list.slice(0, opts.limit) : list)
    },
    async listServices() {
      return ok(store.services.filter((s) => s.active).sort((a, b) => a.sortOrder - b.sortOrder))
    },

    async getRasiPalanFor(period, periodStart) {
      return ok(store.palan.filter((p) => p.period === period && p.periodStart === periodStart))
    },
    async saveRasiPalan(entries) {
      for (const e of entries) {
        store.palan = store.palan.filter((p) => !(p.rasi === e.rasi && p.period === e.period && p.periodStart === e.periodStart))
        store.palan.push({ ...e })
      }
      persist()
    },
    async listPanchangam() {
      return ok([...store.panchangam].sort((a, b) => b.date.localeCompare(a.date)))
    },
    async savePanchangam(p) {
      const row = { ...p, id: p.id ?? newId() }
      store.panchangam = [...store.panchangam.filter((x) => x.id !== row.id), row]
      persist()
      return ok(row)
    },
    async deletePanchangam(id) {
      store.panchangam = store.panchangam.filter((x) => x.id !== id)
      markDeleted(id)
      persist()
    },
    async listAllBlogPosts() {
      return ok([...store.posts].map(withTamilDisplay).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)))
    },
    async getBlogPostById(id) {
      const found = store.posts.find((p) => p.id === id)
      return ok(found ? withTamilDisplay(found) : null)
    },
    async saveBlogPost(p) {
      if (store.posts.some((x) => x.slug === p.slug && x.id !== p.id)) throw new Error('இந்த URL (slug) ஏற்கனவே உள்ளது. This slug is already used.')
      const saved = withTamilDisplay(ensurePostTranslations(p))
      store.posts = [...store.posts.filter((x) => x.id !== p.id), saved]
      persist()
      return ok(saved)
    },
    async deleteBlogPost(id) {
      store.posts = store.posts.filter((x) => x.id !== id)
      markDeleted(id)
      persist()
    },
    async uploadCover(file) {
      return new Promise<string>((resolve, reject) => {
        const r = new FileReader()
        r.onload = () => resolve(String(r.result))
        r.onerror = () => reject(r.error)
        r.readAsDataURL(file)
      })
    },
    async listAllVideos() {
      return ok([...store.videos].sort((a, b) => a.sortOrder - b.sortOrder))
    },
    async saveVideo(v) {
      store.videos = [...store.videos.filter((x) => x.id !== v.id), { ...v }]
      persist()
      return ok(v)
    },
    async deleteVideo(id) {
      store.videos = store.videos.filter((x) => x.id !== id)
      markDeleted(id)
      persist()
    },
    async listAllServices() {
      return ok([...store.services].sort((a, b) => a.sortOrder - b.sortOrder))
    },
    async saveService(s) {
      store.services = [...store.services.filter((x) => x.id !== s.id), { ...s }]
      persist()
      return ok(s)
    },
    async deleteService(id) {
      store.services = store.services.filter((x) => x.id !== id)
      persist()
    },
    async submitInquiry(i) {
      const list = readJson<ConsultationInquiry[]>(INQ_KEY, [])
      writeJson(INQ_KEY, [{ ...i, id: newId(), status: 'new', createdAt: new Date().toISOString() }, ...list])
    },
    async getSiteSettings() {
      return readJson<SiteSettings>(SETTINGS_KEY, DEFAULT_SETTINGS)
    },
    async listInquiries() {
      return readJson<ConsultationInquiry[]>(INQ_KEY, [])
    },
    async updateInquiryStatus(id, status) {
      writeJson(INQ_KEY, readJson<ConsultationInquiry[]>(INQ_KEY, []).map((x) => (x.id === id ? { ...x, status } : x)))
    },
    async deleteInquiry(id) {
      writeJson(INQ_KEY, readJson<ConsultationInquiry[]>(INQ_KEY, []).filter((x) => x.id !== id))
    },
    async saveSiteSettings(v) {
      writeJson(SETTINGS_KEY, v)
    },
    async getSeoHubOverride(hubKey: SeoHubKey, scope: SeoHubScope, lang) {
      const list = readJson<SeoHubOverrideRecord[]>('as_seo_hub_overrides_v1', [])
      return list.find((r) => r.hubKey === hubKey && r.scope === scope && r.lang === lang && r.published) ?? null
    },
    async listSeoHubOverrides(hubKey: SeoHubKey) {
      return readJson<SeoHubOverrideRecord[]>('as_seo_hub_overrides_v1', []).filter((r) => r.hubKey === hubKey)
    },
    async saveSeoHubOverride(rec: SeoHubOverrideRecord) {
      const list = readJson<SeoHubOverrideRecord[]>('as_seo_hub_overrides_v1', [])
      const next = { ...rec, updatedAt: new Date().toISOString() }
      const filtered = list.filter((r) => !(r.hubKey === rec.hubKey && r.scope === rec.scope && r.lang === rec.lang))
      writeJson('as_seo_hub_overrides_v1', [next, ...filtered])
      return next
    },
    async deleteSeoHubOverride(hubKey: SeoHubKey, scope: SeoHubScope, lang) {
      const list = readJson<SeoHubOverrideRecord[]>('as_seo_hub_overrides_v1', [])
      writeJson('as_seo_hub_overrides_v1', list.filter((r) => !(r.hubKey === hubKey && r.scope === scope && r.lang === lang)))
    },
    auth: {
      async getSession() {
        const email = sessionStorage.getItem(SESSION_KEY)
        return email ? { email, isAdmin: true } : null
      },
      async signIn(email) {
        const e = email.trim() || 'sample-admin@preview'
        sessionStorage.setItem(SESSION_KEY, e)
        return { email: e, isAdmin: true }
      },
      async signOut() {
        sessionStorage.removeItem(SESSION_KEY)
        store = load()
      },
    },
  }
}

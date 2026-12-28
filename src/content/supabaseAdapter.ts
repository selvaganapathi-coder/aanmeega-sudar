import { parseRasiCategories, parseRasiTranslationPack, serializeRasiTranslations } from './rasiI18n.ts'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { ContentRepo } from './repo.ts'
import type { SeoHubKey, SeoHubOverrideData, SeoHubOverrideRecord, SeoHubScope } from './seoHubOverrides.ts'
import type { ConsultationInquiry, SiteSettings, BlogPost, BlogTranslation, ConsultationService, Panchangam, Period, RasiPalan, RasiSlug, Video } from './types.ts'
import { addDays, todayIST } from '../lib/dates.ts'
import { SITE } from '../config/site.ts'
import { DEFAULT_LANG, isLang, LANGS, type Lang } from '../i18n/languages.ts'
import { ensurePostTranslations, isLangPublic, resolveBlogPost, translationFilled, withTamilDisplay } from './blogI18n.ts'

/**
 * Supabase adapter, built against Backend's contract (docs/CONTENT_CONTRACT.md, from
 * aanmeega-sudar-backend/docs/API.md). Enabled when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
 * are set. Publishable / anon key only; RLS (private.admins via is_admin()) enforces writes.
 */
type Row = Record<string, unknown>
const s = (v: unknown): string => (v == null ? '' : String(v))
const so = (v: unknown): string | undefined => (v == null || v === '' ? undefined : String(v))
const nul = (v: string | undefined | null) => (v == null || v.trim() === '' ? null : v)
/** Backend seed rows start with "[மாதிரி / SAMPLE]". */
const looksSample = (t: unknown) => /^\s*\[மாதிரி/.test(s(t))

export function youtubeIdFromUrl(url: string): string {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{6,})/)
  return m ? m[1] : ''
}

function endDate(period: Period, start: string): string {
  if (period === 'daily') return start
  if (period === 'weekly') return addDays(start, 6)
  const [y, m] = start.split('-').map(Number)
  const last = new Date(y, m, 0).getDate()
  return `${start.slice(0, 8)}${String(last).padStart(2, '0')}`
}

const readMinutes = (html: string) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 150))

export function createSupabaseRepo(url: string, anonKey: string): ContentRepo {
  const sb: SupabaseClient = createClient(url, anonKey, { auth: { persistSession: true, autoRefreshToken: true } })
  const today = () => todayIST()
  const publicUrl = (pathOrUrl: string) =>
    !pathOrUrl ? '' : /^(https?:|data:|\/)/.test(pathOrUrl) ? pathOrUrl : sb.storage.from('images').getPublicUrl(pathOrUrl).data.publicUrl

  const toPalan = (r: Row): RasiPalan => {
    const pack = parseRasiTranslationPack(r.translations)
    return {
      rasi: r.rasi as RasiSlug, period: r.period as Period, periodStart: s(r.start_date), body: s(r.text_ta),
      translations: pack.translations,
      categoryTranslations: pack.categoryTranslations,
      chandrashtamamDaysTranslations: pack.chandrashtamamDaysTranslations,
      categories: parseRasiCategories(r.categories),
      chandrashtamam: r.chandrashtamam === true,
      chandrashtamamDays: so(r.chandrashtamam_days_ta),
      luckyNumber: so(r.lucky_number), luckyColour: so(r.lucky_colour_ta), luckyDirection: so(r.lucky_direction_ta), isSample: looksSample(r.text_ta),
    }
  }
  const fromPalan = (p: RasiPalan): Row => ({
    rasi: p.rasi, period: p.period, start_date: p.periodStart, end_date: endDate(p.period, p.periodStart), text_ta: p.body,
    translations: serializeRasiTranslations(p),
    categories: p.categories ?? null,
    chandrashtamam: p.chandrashtamam === true,
    chandrashtamam_days_ta: nul(p.chandrashtamamDays),
    lucky_number: nul(p.luckyNumber), lucky_colour_ta: nul(p.luckyColour), lucky_direction_ta: nul(p.luckyDirection), published: true,
  })
  const toPan = (r: Row): Panchangam => ({
    id: s(r.id), date: s(r.date), tithi: s(r.thithi), nakshatram: s(r.nakshatram), yogam: so(r.yogam), rahuKalam: s(r.rahu_kalam),
    yamagandam: so(r.yamagandam), nallaNeram: s(r.nalla_neram), notes: so(r.notes), published: !!r.published,
    isSample: looksSample(r.notes) || looksSample(r.thithi),
  })
  const fromPan = (p: Panchangam): Row => ({
    ...(p.id ? { id: p.id } : {}), date: p.date, thithi: nul(p.tithi), nakshatram: nul(p.nakshatram), yogam: nul(p.yogam),
    rahu_kalam: nul(p.rahuKalam), yamagandam: nul(p.yamagandam), nalla_neram: nul(p.nallaNeram), notes: nul(p.notes), published: p.published,
  })
  const toTranslation = (r: Row): BlogTranslation | null => {
    const lang = s(r.lang)
    if (!isLang(lang)) return null
    return {
      lang, title: s(r.title), excerpt: s(r.excerpt), bodyHtml: s(r.body), coverAlt: s(r.cover_alt) || s(r.title),
      seoTitle: so(r.seo_title), seoDescription: so(r.seo_description), published: !!r.published,
    }
  }
  const translationsFromRow = (r: Row): BlogPost['translations'] => {
    const nested = r.post_translations
    const out: BlogPost['translations'] = {}
    if (Array.isArray(nested)) {
      for (const item of nested) {
        const t = toTranslation(item as Row)
        if (t) out[t.lang] = t
      }
    }
    if (!out.ta) {
      out.ta = {
        lang: 'ta', title: s(r.title_ta), excerpt: s(r.excerpt), bodyHtml: s(r.body), coverAlt: s(r.title_ta),
        seoTitle: so(r.seo_title), seoDescription: so(r.seo_description), published: !!r.published_at,
      }
    }
    return out
  }
  const toPost = (r: Row): BlogPost => {
    const translations = translationsFromRow(r)
    const tamil = translations.ta
    const body = tamil?.bodyHtml || s(r.body)
    return withTamilDisplay({
      id: s(r.id), slug: s(r.slug), title: tamil?.title || s(r.title_ta), excerpt: tamil?.excerpt || s(r.excerpt), bodyHtml: body,
      coverUrl: publicUrl(s(r.cover_image)), coverAlt: tamil?.coverAlt || s(r.title_ta), category: s(r.category), author: SITE.businessNameTa,
      publishedAt: s(r.published_at ?? r.created_at), readMinutes: readMinutes(body), status: r.published_at ? 'published' : 'draft',
      seoTitle: tamil?.seoTitle ?? so(r.seo_title), seoDescription: tamil?.seoDescription ?? so(r.seo_description),
      ogImage: r.og_image ? publicUrl(s(r.og_image)) : undefined, tags: (r.tags as string[] | null) ?? [],
      isSample: looksSample(tamil?.title || r.title_ta), translations, contentLang: 'ta', fallback: false, availableLangs: [],
    })
  }
  const fromPost = (p: BlogPost): Row => {
    const tamil = p.translations.ta
    return {
      ...(p.id ? { id: p.id } : {}), title_ta: tamil?.title || p.title, slug: p.slug, excerpt: nul(tamil?.excerpt || p.excerpt), body: tamil?.bodyHtml || p.bodyHtml,
      cover_image: nul(p.coverUrl), category: nul(p.category), tags: p.tags ?? [],
      published_at: p.status === 'published' ? new Date(p.publishedAt).toISOString() : null,
      seo_title: nul(tamil?.seoTitle || p.seoTitle), seo_description: nul(tamil?.seoDescription || p.seoDescription), og_image: nul(p.ogImage),
    }
  }
  const fromTranslation = (postId: string, t: BlogTranslation, postPublished: boolean): Row => ({
    post_id: postId, lang: t.lang, title: t.title.trim(), excerpt: nul(t.excerpt), body: t.bodyHtml,
    seo_title: nul(t.seoTitle), seo_description: nul(t.seoDescription), cover_alt: nul(t.coverAlt),
    published: t.lang === 'ta' ? postPublished : t.published,
  })
  const missingTranslations = (error: { message: string } | null) =>
    !!error && /post_translations|schema cache|does not exist/i.test(error.message)
  const POST_SELECT = '*, post_translations(*)'
  const POST_SELECT_LEGACY = '*'
  const toVideo = (r: Row): Video => ({
    id: s(r.id), youtubeId: youtubeIdFromUrl(s(r.youtube_url)), title: s(r.title), publishedAt: s(r.created_at),
    sortOrder: Number(r.sort_order ?? 0), published: !!r.published, isSample: looksSample(r.title),
  })
  const fromVideo = (v: Video): Row => ({
    ...(v.id ? { id: v.id } : {}), youtube_url: `https://www.youtube.com/watch?v=${v.youtubeId}`, title: v.title, published: v.published, sort_order: v.sortOrder,
  })
  const toService = (r: Row): ConsultationService => ({
    id: s(r.id), titleTa: s(r.service), descTa: s(r.description), whatsappText: so(r.whatsapp_text), sortOrder: Number(r.sort_order ?? 0),
    active: !!r.published, featured: true,
  })
  const fromService = (v: ConsultationService): Row => ({
    ...(v.id ? { id: v.id } : {}), service: v.titleTa, description: nul(v.descTa), whatsapp_text: nul(v.whatsappText), published: v.active, sort_order: v.sortOrder,
  })
  const check = <T,>(res: { data: T | null; error: { message: string } | null }): T => {
    if (res.error) throw new Error(res.error.message)
    return res.data as T
  }
  const rows = (res: { data: unknown; error: { message: string } | null }) => (check(res) as Row[] | null) ?? []
  const one = (res: { data: unknown; error: { message: string } | null }) => rows(res)[0]

  return {
    mode: 'supabase',
    async listRasiPalan(period) {
      const list = rows(await sb.from('rasi_palan').select('*').eq('published', true).eq('period', period).lte('start_date', today()).order('start_date', { ascending: false }).limit(120)).map(toPalan)
      const seen = new Map<string, RasiPalan>()
      for (const r of list) if (!seen.has(r.rasi)) seen.set(r.rasi, r)
      return [...seen.values()]
    },
    async getRasiPalan(rasi) {
      const list = rows(await sb.from('rasi_palan').select('*').eq('published', true).eq('rasi', rasi).lte('start_date', today()).order('start_date', { ascending: false }).limit(40)).map(toPalan)
      const pick = (p: Period) => list.find((r) => r.period === p) ?? null
      return { daily: pick('daily'), weekly: pick('weekly'), monthly: pick('monthly') }
    },
    async getTodayPanchangam() {
      const r = one(await sb.from('panchangam').select('*').eq('published', true).lte('date', today()).order('date', { ascending: false }).limit(1))
      return r ? toPan(r) : null
    },
    async listBlogPosts(opts) {
      const lang: Lang = opts?.lang ?? DEFAULT_LANG
      const run = (select: string) => {
        let q = sb.from('posts').select(select).not('published_at', 'is', null).lte('published_at', new Date().toISOString()).order('published_at', { ascending: false })
        if (opts?.limit && lang === DEFAULT_LANG) q = q.limit(opts.limit)
        return q
      }
      let res = await run(POST_SELECT)
      if (missingTranslations(res.error)) res = await run(POST_SELECT_LEGACY)
      const list = rows(res).map(toPost).filter((p) => isLangPublic(p, lang)).map((p) => resolveBlogPost(p, lang))
      return opts?.limit ? list.slice(0, opts.limit) : list
    },
    async getBlogPost(slug, lang = DEFAULT_LANG) {
      const run = (select: string) => sb.from('posts').select(select).eq('slug', slug).not('published_at', 'is', null).lte('published_at', new Date().toISOString()).limit(1)
      let res = await run(POST_SELECT)
      if (missingTranslations(res.error)) res = await run(POST_SELECT_LEGACY)
      const r = one(res)
      return r ? resolveBlogPost(toPost(r), lang) : null
    },
    async listVideos(opts) {
      let q = sb.from('videos').select('*').eq('published', true).order('sort_order').order('created_at', { ascending: false })
      if (opts?.limit) q = q.limit(opts.limit)
      return rows(await q).map(toVideo)
    },
    async listServices() {
      return rows(await sb.from('consultations').select('*').eq('published', true).order('sort_order')).map(toService)
    },

    async submitInquiry(i) {
      // Insert only: visitors cannot read inquiries back (RLS), so no .select().
      check(await sb.from('consultation_inquiries').insert({
        customer_name: i.customerName.trim(), phone: i.phone.trim(), email: nul(i.email), service_name: i.serviceName,
        birth_details: nul(i.birthDetails), message: nul(i.message),
      }))
    },
    async getSiteSettings() {
      const r = one(await sb.from('site_settings').select('*').limit(1))
      if (!r) return null
      return {
        siteName: s(r.site_name), tagline: s(r.tagline), whatsappNumber: s(r.whatsapp_number),
        socialLinks: (r.social_links as SiteSettings['socialLinks'] | null) ?? {}, footerText: s(r.footer_text),
      }
    },
    async listInquiries() {
      return rows(await sb.from('consultation_inquiries').select('*').order('created_at', { ascending: false }).limit(500)).map(
        (r): ConsultationInquiry => ({
          id: s(r.id), customerName: s(r.customer_name), phone: s(r.phone), email: so(r.email), serviceName: s(r.service_name),
          birthDetails: so(r.birth_details), message: so(r.message), status: r.status as ConsultationInquiry['status'], createdAt: s(r.created_at),
        }),
      )
    },
    async updateInquiryStatus(id, status) {
      check(await sb.from('consultation_inquiries').update({ status }).eq('id', id))
    },
    async deleteInquiry(id) {
      check(await sb.from('consultation_inquiries').delete().eq('id', id))
    },
    async saveSiteSettings(v) {
      check(await sb.from('site_settings').update({
        site_name: v.siteName, tagline: nul(v.tagline), whatsapp_number: nul(v.whatsappNumber), social_links: v.socialLinks, footer_text: nul(v.footerText),
      }).eq('id', true))
    },

    async getRasiPalanFor(period, periodStart) {
      return rows(await sb.from('rasi_palan').select('*').eq('period', period).eq('start_date', periodStart)).map(toPalan)
    },
    async saveRasiPalan(entries) {
      check(await sb.from('rasi_palan').upsert(entries.map(fromPalan), { onConflict: 'rasi,period,start_date' }))
    },
    async listPanchangam() {
      return rows(await sb.from('panchangam').select('*').order('date', { ascending: false }).limit(60)).map(toPan)
    },
    async savePanchangam(p) {
      return toPan(one(await sb.from('panchangam').upsert(fromPan(p), { onConflict: 'date' }).select()))
    },
    async deletePanchangam(id) {
      check(await sb.from('panchangam').delete().eq('id', id))
    },
    async listAllBlogPosts() {
      let res = await sb.from('posts').select(POST_SELECT).order('published_at', { ascending: false, nullsFirst: true })
      if (missingTranslations(res.error)) res = await sb.from('posts').select(POST_SELECT_LEGACY).order('published_at', { ascending: false, nullsFirst: true })
      return rows(res).map(toPost)
    },
    async getBlogPostById(id) {
      let res = await sb.from('posts').select(POST_SELECT).eq('id', id).limit(1)
      if (missingTranslations(res.error)) res = await sb.from('posts').select(POST_SELECT_LEGACY).eq('id', id).limit(1)
      const r = one(res)
      return r ? toPost(r) : null
    },
    async saveBlogPost(p) {
      // Store bucket paths (not full URLs) when the cover is in our images bucket.
      const marker = '/storage/v1/object/public/images/'
      const cover = p.coverUrl.includes(marker) ? p.coverUrl.split(marker)[1] : p.coverUrl
      const ready = withTamilDisplay(ensurePostTranslations({ ...p, coverUrl: cover }))
      const savedRow = one(await sb.from('posts').upsert(fromPost(ready)).select())
      const postId = s(savedRow.id)
      const postPublished = ready.status === 'published'
      const filled = LANGS.map((lang) => ready.translations[lang]).filter((t): t is BlogTranslation => !!t && translationFilled(t))
      const upsert = await sb.from('post_translations').upsert(filled.map((t) => fromTranslation(postId, t, postPublished)), { onConflict: 'post_id,lang' })
      if (upsert.error && !missingTranslations(upsert.error)) throw new Error(upsert.error.message)
      if (!upsert.error) {
        const keep = new Set(filled.map((t) => t.lang))
        const existing = rows(await sb.from('post_translations').select('lang').eq('post_id', postId))
        for (const row of existing) {
          const lang = s(row.lang)
          if (lang !== 'ta' && isLang(lang) && !keep.has(lang)) {
            check(await sb.from('post_translations').delete().eq('post_id', postId).eq('lang', lang))
          }
        }
      }
      const reload = await sb.from('posts').select(POST_SELECT).eq('id', postId).limit(1)
      return toPost(missingTranslations(reload.error) ? savedRow : (one(reload) ?? savedRow))
    },
    async deleteBlogPost(id) {
      check(await sb.from('posts').delete().eq('id', id))
    },
    async uploadCover(file, filename) {
      // filename is "<slug>.<ext>" → posts/{slug}/cover.{ext}
      const ext = (filename.split('.').pop() || 'webp').toLowerCase().replace(/[^a-z0-9]/g, '')
      const slug = filename.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-]/gi, '-') || 'post'
      const path = `posts/${slug}/cover-${Date.now().toString(36)}.${ext}`
      check(await sb.storage.from('images').upload(path, file, { upsert: true, contentType: file.type || `image/${ext}` }))
      return sb.storage.from('images').getPublicUrl(path).data.publicUrl
    },
    async listAllVideos() {
      return rows(await sb.from('videos').select('*').order('sort_order')).map(toVideo)
    },
    async saveVideo(v) {
      return toVideo(one(await sb.from('videos').upsert(fromVideo(v)).select()))
    },
    async deleteVideo(id) {
      check(await sb.from('videos').delete().eq('id', id))
    },
    async listAllServices() {
      return rows(await sb.from('consultations').select('*').order('sort_order')).map(toService)
    },
    async saveService(v) {
      return toService(one(await sb.from('consultations').upsert(fromService(v)).select()))
    },
    async deleteService(id) {
      check(await sb.from('consultations').delete().eq('id', id))
    },
    async getSeoHubOverride(hubKey: SeoHubKey, scope: SeoHubScope, lang: Lang) {
      const { data, error } = await sb
        .from('seo_hub_overrides')
        .select('*')
        .eq('hub_key', hubKey)
        .eq('scope', scope)
        .eq('lang', lang)
        .eq('published', true)
        .maybeSingle()
      if (error || !data) return null
      const r = data as Row
      return {
        hubKey: s(r.hub_key) as SeoHubKey,
        scope: s(r.scope) as SeoHubScope,
        lang: s(r.lang) as Lang,
        data: (r.data && typeof r.data === 'object' ? r.data : {}) as SeoHubOverrideData,
        published: !!r.published,
        updatedAt: so(r.updated_at),
      }
    },
    async listSeoHubOverrides(hubKey: SeoHubKey) {
      const list = rows(await sb.from('seo_hub_overrides').select('*').eq('hub_key', hubKey))
      return list.map((r) => ({
        hubKey: s(r.hub_key) as SeoHubKey,
        scope: s(r.scope) as SeoHubScope,
        lang: s(r.lang) as Lang,
        data: (r.data && typeof r.data === 'object' ? r.data : {}) as SeoHubOverrideData,
        published: !!r.published,
        updatedAt: so(r.updated_at),
      }))
    },
    async saveSeoHubOverride(rec: SeoHubOverrideRecord) {
      const payload = {
        hub_key: rec.hubKey,
        scope: rec.scope,
        lang: rec.lang,
        data: rec.data,
        published: rec.published,
      }
      const r = one(await sb.from('seo_hub_overrides').upsert(payload, { onConflict: 'hub_key,scope,lang' }).select())
      return {
        hubKey: s(r.hub_key) as SeoHubKey,
        scope: s(r.scope) as SeoHubScope,
        lang: s(r.lang) as Lang,
        data: (r.data && typeof r.data === 'object' ? r.data : {}) as SeoHubOverrideData,
        published: !!r.published,
        updatedAt: so(r.updated_at),
      }
    },
    async deleteSeoHubOverride(hubKey: SeoHubKey, scope: SeoHubScope, lang: Lang) {
      check(await sb.from('seo_hub_overrides').delete().eq('hub_key', hubKey).eq('scope', scope).eq('lang', lang))
    },
    auth: {
      async getSession() {
        const { data } = await sb.auth.getSession()
        if (!data.session) return null
        const { data: isAdmin } = await sb.rpc('is_admin')
        return { email: data.session.user.email ?? '', isAdmin: isAdmin === true }
      },
      async signIn(email, password) {
        const { data, error } = await sb.auth.signInWithPassword({ email, password })
        if (error) throw new Error(error.message)
        const { data: isAdmin } = await sb.rpc('is_admin')
        return { email: data.user?.email ?? email, isAdmin: isAdmin === true }
      },
      async signOut() {
        await sb.auth.signOut()
      },
    },
  }
}

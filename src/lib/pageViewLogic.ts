/** Pure page-view rules shared by the tracker, admin summary, and tests. */
import { stripLangPrefix } from '../i18n/paths.ts'

export const PRODUCTION_HOSTS = ['aanmeegasudar.in', 'www.aanmeegasudar.in', 'aanmeega-sudar.pages.dev'] as const

export const VISITOR_KEY = 'as.pv.vid'
export const ADMIN_DEVICE_KEY = 'as.pv.adminDevice'
export const EXCLUDE_DEVICE_KEY = 'as.pv.excludeDevice'
export const LOCAL_STORE_KEY = 'as.pageviews.v2'
export const LEGACY_LOCAL_KEY = 'as.pageviews.v1'
export const SAMPLE_SESSION_KEY = 'aanmeega-sudar:sample-session'

export const LANGS = ['ta', 'en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu'] as const
export type ViewLang = (typeof LANGS)[number]

export const RASI_SLUGS = [
  'mesham', 'rishabam', 'mithunam', 'kadagam', 'simmam', 'kanni',
  'thulam', 'viruchigam', 'dhanusu', 'magaram', 'kumbam', 'meenam',
] as const

const STATIC_PATHS = new Set([
  '/', '/jathagam', '/rasi-palan', '/blog', '/videos', '/consultation', '/pricing',
  '/about', '/contact', '/terms', '/privacy', '/refund-policy', '/service-delivery', '/disclaimer',
])

const BOT_UA =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|whatsapp|telegrambot|googlebot|bingbot|yandex|baidu|duckduckbot|semrush|ahrefs|mj12bot|dotbot|petalbot|bytespider|gptbot|claudebot|anthropic|headlesschrome|headless|lighthouse|pagespeed|phantomjs|selenium|puppeteer|playwright|chrome-lighthouse|pingdom|gtmetrix|statuscake|preview|prerender/i

const VISITOR_ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export const MAX_VIEWS_PER_VISITOR_DAY = 80
export const MAX_PAGES_PER_VISITOR_DAY = 40

export interface DailyCountRow {
  view_date: string
  path: string
  lang: string
  views: number
}

export interface PageVisitorRow {
  view_date: string
  path: string
  visitor_id: string
}

export interface SiteVisitorRow {
  view_date: string
  visitor_id: string
  views: number
}

export interface LocalViewStore {
  daily: DailyCountRow[]
  pageVisitors: PageVisitorRow[]
  siteVisitors: SiteVisitorRow[]
}

export interface PathStat {
  path: string
  unique: number
  views: number
}

export interface LangStat {
  lang: string
  views: number
}

export interface DayStat {
  date: string
  unique: number
  views: number
}

export interface ViewSummary {
  unique: number
  views: number
  byPath: PathStat[]
  byLang: LangStat[]
  daily: DayStat[]
}

export type ViewRange = 'today' | '7d' | '30d' | 'all'

export function isProductionHost(hostname: string): boolean {
  return (PRODUCTION_HOSTS as readonly string[]).includes(hostname.trim().toLowerCase())
}

export function isBotUserAgent(ua: string): boolean {
  const value = ua.trim()
  if (!value) return true
  return BOT_UA.test(value)
}

export function isAutomatedBrowser(nav: { webdriver?: boolean; userAgent?: string } | undefined): boolean {
  if (!nav) return true
  if (nav.webdriver) return true
  return isBotUserAgent(nav.userAgent || '')
}

export function isValidVisitorId(id: string | null | undefined): boolean {
  return !!id && VISITOR_ID_RE.test(id)
}

export function isViewLang(lang: string): lang is ViewLang {
  return (LANGS as readonly string[]).includes(lang)
}

/** Public content paths only. Language prefixes must already be stripped. */
export function isTrackablePath(path: string): boolean {
  if (!path.startsWith('/') || path.length > 200) return false
  if (path.includes('?') || path.includes('#') || path.includes('//')) return false
  if (STATIC_PATHS.has(path)) return true
  const rasi = path.match(/^\/rasi-palan\/([a-z]+)$/)
  if (rasi && (RASI_SLUGS as readonly string[]).includes(rasi[1])) return true
  return /^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path)
}

export function normalizeTrackPath(pathname: string): string {
  const clean = (pathname.split('?')[0].split('#')[0] || '/').replace(/\/+$/, '') || '/'
  return clean.startsWith('/') ? clean : `/${clean}`
}

export function shouldSkipTracking(opts: {
  hostname: string
  pathname: string
  webdriver?: boolean
  userAgent?: string
  adminDevice?: boolean
  excludeDevice?: boolean
  signedInAdmin?: boolean
  allowTestHarness?: boolean
}): boolean {
  if (opts.pathname.startsWith('/admin')) return true
  if (opts.adminDevice || opts.excludeDevice || opts.signedInAdmin) return true
  if (!opts.allowTestHarness) {
    if (!isProductionHost(opts.hostname)) return true
    if (isAutomatedBrowser({ webdriver: opts.webdriver, userAgent: opts.userAgent })) return true
  }
  return false
}

/** Language-prefixed article URLs, including Tamil fallbacks, share one counter payload. */
export function recordPageViewArgs(pathname: string, lang: string, visitorId: string): {
  p_path: string
  p_lang: string
  p_visitor_id: string
} {
  return {
    p_path: stripLangPrefix(pathname).path || '/',
    p_lang: lang,
    p_visitor_id: visitorId,
  }
}

export function emptyStore(): LocalViewStore {
  return { daily: [], pageVisitors: [], siteVisitors: [] }
}

export function rangeStart(range: ViewRange, today: string): string | null {
  if (range === 'all') return null
  const days = range === 'today' ? 0 : range === '7d' ? 6 : 29
  const [y, m, d] = today.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  dt.setDate(dt.getDate() - days)
  const yy = dt.getFullYear()
  const mm = String(dt.getMonth() + 1).padStart(2, '0')
  const dd = String(dt.getDate()).padStart(2, '0')
  return `${yy}-${mm}-${dd}`
}

export function inRange(date: string, start: string | null, today: string): boolean {
  if (date > today) return false
  if (!start) return true
  return date >= start
}

/** Record one visit. Unique visitors are counted once per page per day, and once site-wide per day. */
export function applyLocalPageView(
  store: LocalViewStore,
  input: { date: string; path: string; lang: string; visitorId: string },
): LocalViewStore {
  if (!isValidVisitorId(input.visitorId) || !isTrackablePath(input.path) || !isViewLang(input.lang)) return store

  const site = store.siteVisitors.find((r) => r.view_date === input.date && r.visitor_id === input.visitorId)
  if (site && site.views >= MAX_VIEWS_PER_VISITOR_DAY) return store

  const pagesToday = store.pageVisitors.filter((r) => r.view_date === input.date && r.visitor_id === input.visitorId).length
  const alreadyPage = store.pageVisitors.some(
    (r) => r.view_date === input.date && r.path === input.path && r.visitor_id === input.visitorId,
  )
  if (!alreadyPage && pagesToday >= MAX_PAGES_PER_VISITOR_DAY) return store

  const next: LocalViewStore = {
    daily: store.daily.map((r) => ({ ...r })),
    pageVisitors: store.pageVisitors.map((r) => ({ ...r })),
    siteVisitors: store.siteVisitors.map((r) => ({ ...r })),
  }

  const daily = next.daily.find((r) => r.view_date === input.date && r.path === input.path && r.lang === input.lang)
  if (daily) daily.views += 1
  else next.daily.push({ view_date: input.date, path: input.path, lang: input.lang, views: 1 })

  if (!alreadyPage) next.pageVisitors.push({ view_date: input.date, path: input.path, visitor_id: input.visitorId })

  const siteRow = next.siteVisitors.find((r) => r.view_date === input.date && r.visitor_id === input.visitorId)
  if (siteRow) siteRow.views += 1
  else next.siteVisitors.push({ view_date: input.date, visitor_id: input.visitorId, views: 1 })

  return next
}

export function summarizeStore(store: LocalViewStore, range: ViewRange, today: string): ViewSummary {
  const start = rangeStart(range, today)
  const dailyRows = store.daily.filter((r) => inRange(r.view_date, start, today))
  const pageRows = store.pageVisitors.filter((r) => inRange(r.view_date, start, today))
  const siteRows = store.siteVisitors.filter((r) => inRange(r.view_date, start, today))

  const unique = new Set(siteRows.map((r) => r.visitor_id)).size
  const views = dailyRows.reduce((n, r) => n + r.views, 0)

  const pathViews = new Map<string, number>()
  const pathUnique = new Map<string, Set<string>>()
  for (const r of dailyRows) pathViews.set(r.path, (pathViews.get(r.path) ?? 0) + r.views)
  for (const r of pageRows) {
    const set = pathUnique.get(r.path) ?? new Set<string>()
    set.add(r.visitor_id)
    pathUnique.set(r.path, set)
  }
  const paths = new Set([...pathViews.keys(), ...pathUnique.keys()])
  const byPath = [...paths]
    .map((path) => ({ path, unique: pathUnique.get(path)?.size ?? 0, views: pathViews.get(path) ?? 0 }))
    .sort((a, b) => b.unique - a.unique || b.views - a.views || a.path.localeCompare(b.path))

  const langViews = new Map<string, number>()
  for (const r of dailyRows) langViews.set(r.lang, (langViews.get(r.lang) ?? 0) + r.views)
  const byLang = [...langViews.entries()]
    .map(([lang, langCount]) => ({ lang, views: langCount }))
    .sort((a, b) => b.views - a.views || a.lang.localeCompare(b.lang))

  const dayViews = new Map<string, number>()
  const dayUnique = new Map<string, Set<string>>()
  for (const r of dailyRows) dayViews.set(r.view_date, (dayViews.get(r.view_date) ?? 0) + r.views)
  for (const r of siteRows) {
    const set = dayUnique.get(r.view_date) ?? new Set<string>()
    set.add(r.visitor_id)
    dayUnique.set(r.view_date, set)
  }

  const dates = [...new Set([...dayViews.keys(), ...dayUnique.keys()])].sort()
  const daily = dates.map((date) => ({
    date,
    unique: dayUnique.get(date)?.size ?? 0,
    views: dayViews.get(date) ?? 0,
  }))

  return { unique, views, byPath, byLang, daily }
}

/** Sample numbers for local admin screenshots. Not used on the live site. */
export function sampleAdminStore(today: string): LocalViewStore {
  const ids = [
    '11111111-1111-4111-8111-111111111111',
    '22222222-2222-4222-8222-222222222222',
    '33333333-3333-4333-8333-333333333333',
    '44444444-4444-4444-8444-444444444444',
    '55555555-5555-4555-8555-555555555555',
    '66666666-6666-4666-8666-666666666666',
  ]
  const [y, m, d] = today.split('-').map(Number)
  const day = (offset: number) => {
    const dt = new Date(y, m - 1, d)
    dt.setDate(dt.getDate() - offset)
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
  }
  let store = emptyStore()
  const hits: Array<[number, string, string, number]> = [
    [0, '/', 'ta', 0], [0, '/', 'ta', 1], [0, '/', 'en', 2], [0, '/rasi-palan', 'ta', 0],
    [0, '/rasi-palan/mesham', 'ta', 1], [0, '/jathagam', 'ta', 3], [0, '/pricing', 'hi', 4],
    [1, '/', 'ta', 0], [1, '/', 'ta', 5], [1, '/blog', 'ta', 2], [1, '/contact', 'ta', 1],
    [2, '/rasi-palan', 'ta', 0], [2, '/rasi-palan/simmam', 'te', 3], [2, '/', 'ta', 4],
    [4, '/', 'en', 1], [4, '/about', 'ta', 5], [6, '/consultation', 'ta', 2],
    [8, '/', 'ta', 0], [12, '/videos', 'ml', 4], [20, '/jathagam', 'ta', 1],
  ]
  for (const [offset, path, lang, who] of hits) {
    store = applyLocalPageView(store, { date: day(offset), path, lang, visitorId: ids[who] })
  }
  // Repeat visits raise total views without raising unique visitors.
  store = applyLocalPageView(store, { date: day(0), path: '/', lang: 'ta', visitorId: ids[0] })
  store = applyLocalPageView(store, { date: day(0), path: '/', lang: 'ta', visitorId: ids[0] })
  return store
}

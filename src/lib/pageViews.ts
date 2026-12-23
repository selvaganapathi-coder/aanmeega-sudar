import { CONTENT_MODE, SUPABASE_ANON_KEY, SUPABASE_URL } from '../content/index.ts'
import { todayIST } from './dates.ts'
import type { Lang } from '../i18n/languages.ts'
import { stripLangPrefix } from '../i18n/paths.ts'
import {
  ADMIN_DEVICE_KEY,
  EXCLUDE_DEVICE_KEY,
  LEGACY_LOCAL_KEY,
  LOCAL_STORE_KEY,
  SAMPLE_SESSION_KEY,
  VISITOR_KEY,
  applyLocalPageView,
  emptyStore,
  isTrackablePath,
  isValidVisitorId,
  recordPageViewArgs,
  sampleAdminStore,
  shouldSkipTracking,
  summarizeStore,
  type LocalViewStore,
  type ViewRange,
  type ViewSummary,
} from './pageViewLogic.ts'

export type { ViewRange, ViewSummary, PathStat, LangStat, DayStat } from './pageViewLogic.ts'
export { ADMIN_DEVICE_KEY, EXCLUDE_DEVICE_KEY, LOCAL_STORE_KEY, sampleAdminStore }

const recent = new Map<string, number>()

function storageGet(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function storageSet(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage blocked */
  }
}

function storageRemove(key: string) {
  try {
    localStorage.removeItem(key)
  } catch {
    /* storage blocked */
  }
}

export function markAdminDevice(): void {
  storageSet(ADMIN_DEVICE_KEY, '1')
}

export function isAdminDevice(): boolean {
  return storageGet(ADMIN_DEVICE_KEY) === '1'
}

export function isExcludeDevice(): boolean {
  return storageGet(EXCLUDE_DEVICE_KEY) === '1'
}

export function setExcludeDevice(on: boolean): void {
  if (on) storageSet(EXCLUDE_DEVICE_KEY, '1')
  else storageRemove(EXCLUDE_DEVICE_KEY)
}

function signedInOnThisBrowser(): boolean {
  try {
    if (sessionStorage.getItem(SAMPLE_SESSION_KEY)) return true
  } catch {
    /* ignore */
  }
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i)
      if (key && /^sb-.*-auth-token$/.test(key) && localStorage.getItem(key)) return true
    }
  } catch {
    /* ignore */
  }
  return false
}

function visitorId(): string | null {
  const existing = storageGet(VISITOR_KEY)
  if (isValidVisitorId(existing)) return existing
  try {
    const id = crypto.randomUUID()
    storageSet(VISITOR_KEY, id)
    return id
  } catch {
    return null
  }
}

function readStore(): LocalViewStore {
  try {
    const raw = localStorage.getItem(LOCAL_STORE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as LocalViewStore
      return {
        daily: Array.isArray(parsed.daily) ? parsed.daily : [],
        pageVisitors: Array.isArray(parsed.pageVisitors) ? parsed.pageVisitors : [],
        siteVisitors: Array.isArray(parsed.siteVisitors) ? parsed.siteVisitors : [],
      }
    }
  } catch {
    /* ignore */
  }
  return emptyStore()
}

function writeStore(store: LocalViewStore) {
  localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(store))
}

function bumpLocal(path: string, lang: string, id: string) {
  writeStore(applyLocalPageView(readStore(), { date: todayIST(), path, lang, visitorId: id }))
}

function pageViewTestHarness(): boolean {
  return typeof window !== 'undefined' && Boolean((window as Window & { __AS_PAGEVIEW_TEST__?: boolean }).__AS_PAGEVIEW_TEST__)
}

function skipNow(pathname: string): boolean {
  if (typeof window === 'undefined') return true
  return shouldSkipTracking({
    hostname: window.location.hostname,
    pathname,
    webdriver: navigator.webdriver,
    userAgent: navigator.userAgent || '',
    adminDevice: isAdminDevice(),
    excludeDevice: isExcludeDevice(),
    signedInAdmin: signedInOnThisBrowser(),
    allowTestHarness: pageViewTestHarness(),
  })
}

export { recordPageViewArgs }

/** Fire-and-forget public page view. Never throws into the UI. */
export function trackPageView(pathname: string, lang: Lang): void {
  if (typeof window === 'undefined') return
  if (skipNow(pathname)) return
  const path = stripLangPrefix(pathname).path || '/'
  if (!isTrackablePath(path)) return
  const stamp = `${path}|${lang}`
  const now = Date.now()
  if ((recent.get(stamp) ?? 0) > now - 2000) return
  recent.set(stamp, now)

  const run = () => {
    try {
      if (skipNow(pathname)) return
      const id = visitorId()
      if (!id) return
      const args = recordPageViewArgs(pathname, lang, id)
      if (CONTENT_MODE !== 'supabase') {
        bumpLocal(args.p_path, args.p_lang, args.p_visitor_id)
        return
      }
      void import('@supabase/supabase-js').then(({ createClient }) => {
        const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false } })
        return sb.rpc('record_page_view', args)
      }).catch(() => {
        try { bumpLocal(args.p_path, args.p_lang, args.p_visitor_id) } catch { /* storage blocked */ }
      })
    } catch {
      /* never break the page */
    }
  }
  const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback
  if (ric) ric(run, { timeout: 2500 })
  else window.setTimeout(run, 0)
}

function daysFor(range: ViewRange): number {
  if (range === 'today') return 1
  if (range === '7d') return 7
  if (range === '30d') return 30
  return 0
}

function fromRpc(data: Record<string, unknown>): ViewSummary {
  const byPath = Array.isArray(data.by_path) ? data.by_path as Array<Record<string, unknown>> : []
  const byLang = Array.isArray(data.by_lang) ? data.by_lang as Array<Record<string, unknown>> : []
  const daily = Array.isArray(data.daily) ? data.daily as Array<Record<string, unknown>> : []
  return {
    unique: Number(data.unique_visitors) || 0,
    views: Number(data.total_views) || 0,
    byPath: byPath.map((r) => ({
      path: String(r.path ?? '/'),
      unique: Number(r.unique_visitors) || 0,
      views: Number(r.views) || 0,
    })),
    byLang: byLang.map((r) => ({ lang: String(r.lang ?? ''), views: Number(r.views) || 0 })),
    daily: daily.map((r) => ({
      date: String(r.view_date ?? r.date ?? ''),
      unique: Number(r.unique_visitors) || 0,
      views: Number(r.views) || 0,
    })),
  }
}

async function loadLegacyTotals(range: ViewRange): Promise<ViewSummary> {
  const { createClient } = await import('@supabase/supabase-js')
  const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  const { data, error } = await sb.from('page_view_daily').select('view_date, path, lang, views').order('view_date', { ascending: false }).limit(5000)
  if (error) throw error
  const store = emptyStore()
  store.daily = (data ?? []).map((r) => ({
    view_date: String(r.view_date),
    path: String(r.path),
    lang: String(r.lang),
    views: Number(r.views) || 0,
  }))
  return summarizeStore(store, range, todayIST())
}

export async function loadViewSummary(range: ViewRange): Promise<ViewSummary> {
  if (CONTENT_MODE !== 'supabase') return summarizeStore(readStore(), range, todayIST())
  try {
    const { createClient } = await import('@supabase/supabase-js')
    const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    const { data, error } = await sb.rpc('page_view_stats', { p_days: daysFor(range) })
    if (error) throw error
    return fromRpc((data ?? {}) as Record<string, unknown>)
  } catch {
    try {
      return await loadLegacyTotals(range)
    } catch {
      return summarizeStore(readStore(), range, todayIST())
    }
  }
}

export function seedSampleAdminViews(): void {
  if (CONTENT_MODE === 'supabase') return
  const store = readStore()
  if (store.daily.length || store.siteVisitors.length) return
  writeStore(sampleAdminStore(todayIST()))
}

export function localViewCount(): number {
  const store = readStore()
  const legacy = (() => {
    try {
      const rows = JSON.parse(localStorage.getItem(LEGACY_LOCAL_KEY) || '[]') as Array<{ views?: number }>
      return rows.reduce((n, r) => n + (Number(r.views) || 0), 0)
    } catch {
      return 0
    }
  })()
  return store.daily.reduce((n, r) => n + r.views, 0) + legacy
}

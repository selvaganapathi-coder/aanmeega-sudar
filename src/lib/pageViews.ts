import { CONTENT_MODE, SUPABASE_ANON_KEY, SUPABASE_URL } from '../content/index.ts'
import { todayIST } from './dates.ts'
import { isLang, type Lang } from '../i18n/languages.ts'
import { stripLangPrefix } from '../i18n/paths.ts'

export interface PageViewRow {
  view_date: string
  path: string
  lang: string
  views: number
}

const LOCAL_KEY = 'as.pageviews.v1'
const BOT = /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|whatsapp|telegrambot|googlebot|bingbot|yandex|baidu|duckduckbot|semrush|ahrefs|mj12bot|dotbot|petalbot|bytespider|gptbot|claudebot|anthropic/i

function isBot(): boolean {
  if (typeof navigator === 'undefined') return true
  return BOT.test(navigator.userAgent || '')
}

function readLocal(): PageViewRow[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]') as PageViewRow[]
  } catch {
    return []
  }
}

function writeLocal(rows: PageViewRow[]) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(rows))
}

function bumpLocal(path: string, lang: string) {
  const date = todayIST()
  const rows = readLocal()
  const hit = rows.find((r) => r.view_date === date && r.path === path && r.lang === lang)
  if (hit) hit.views += 1
  else rows.push({ view_date: date, path, lang, views: 1 })
  writeLocal(rows)
}

/** Fire-and-forget public page view. Never throws into the UI. */
export function trackPageView(pathname: string, lang: Lang): void {
  if (typeof window === 'undefined') return
  if (pathname.startsWith('/admin')) return
  if (isBot()) return
  const path = stripLangPrefix(pathname).path || '/'
  const run = () => {
    try {
      if (CONTENT_MODE !== 'supabase') {
        bumpLocal(path, lang)
        return
      }
      void import('@supabase/supabase-js').then(({ createClient }) => {
        const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false } })
        return sb.rpc('record_page_view', { p_path: path, p_lang: lang })
      }).catch(() => {
        bumpLocal(path, lang)
      })
    } catch {
      try { bumpLocal(path, lang) } catch { /* storage blocked */ }
    }
  }
  const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback
  if (ric) ric(run, { timeout: 2500 })
  else window.setTimeout(run, 0)
}

export async function loadPageViews(): Promise<PageViewRow[]> {
  if (CONTENT_MODE !== 'supabase') return readLocal()
  try {
    const { createClient } = await import('@supabase/supabase-js')
    const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    const { data, error } = await sb.from('page_view_daily').select('view_date, path, lang, views').order('view_date', { ascending: false }).limit(5000)
    if (error) throw error
    return (data ?? []).map((r) => ({ view_date: String(r.view_date), path: String(r.path), lang: String(r.lang), views: Number(r.views) || 0 }))
  } catch {
    return readLocal()
  }
}

export function summarizeViews(rows: PageViewRow[], today = todayIST()) {
  const weekStart = (() => {
    const d = new Date(today + 'T00:00:00')
    d.setDate(d.getDate() - 6)
    return d.toISOString().slice(0, 10)
  })()
  let total = 0
  let todayViews = 0
  let week = 0
  const byPath = new Map<string, number>()
  const byLang = new Map<string, number>()
  for (const r of rows) {
    total += r.views
    if (r.view_date === today) todayViews += r.views
    if (r.view_date >= weekStart) week += r.views
    byPath.set(r.path, (byPath.get(r.path) ?? 0) + r.views)
    const lang = isLang(r.lang) ? r.lang : r.lang
    byLang.set(lang, (byLang.get(lang) ?? 0) + r.views)
  }
  return {
    total,
    today: todayViews,
    week,
    byPath: [...byPath.entries()].sort((a, b) => b[1] - a[1]),
    byLang: [...byLang.entries()].sort((a, b) => b[1] - a[1]),
  }
}

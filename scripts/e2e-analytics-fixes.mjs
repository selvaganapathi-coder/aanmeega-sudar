// Live-check regressions: one GA4 page_view on first load, no analytics on /admin,
// and fallback article URLs use the unique-count page-view payload.
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'
import { recordPageViewArgs } from '../src/lib/pageViewLogic.ts'
import { fallbackTarget } from './e2e-fallback-target.mjs'

const target = fallbackTarget()
const FALLBACK = target ? `/${target.lang}/blog/${target.slug}` : '/en/blog/sample-article-temple'
const FALLBACK_LANG = target ? target.lang : 'en'
const FALLBACK_SLUG = target ? target.slug : 'sample-article-temple'

const PORT = process.env.PORT || '4175'
const BASE = process.env.BASE_URL || `http://127.0.0.1:${PORT}`
const fail = []
const ok = (cond, msg) => { if (!cond) fail.push(msg); else console.log('PASS', msg) }

async function waitForServer(url, tries = 40) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url)
      if (res.ok || res.status === 404) return
    } catch { /* retry */ }
    await new Promise((r) => setTimeout(r, 150))
  }
  throw new Error(`server did not start at ${url}`)
}

const server = process.env.BASE_URL
  ? null
  : spawn(process.execPath, ['scripts/pages-preview.mjs'], { stdio: 'inherit', env: { ...process.env, PORT } })

try {
  await waitForServer(BASE + '/')
  const browser = await chromium.launch()
  const context = await browser.newContext({ serviceWorkers: 'block' })
  await context.addInitScript(() => {
    window.__AS_ANALYTICS_TEST__ = true
    window.__AS_PAGEVIEW_TEST__ = true
    window.__AS_GA4_ID__ = 'G-TEST1234'
    window.__AS_CLARITY_ID__ = 'testclarity'
    window.__AS_CLARITY_CALLS__ = []
    const orig = window.clarity
    window.clarity = function clarity() {
      window.__AS_CLARITY_CALLS__.push(Array.from(arguments))
      if (typeof orig === 'function') return orig.apply(this, arguments)
    }
  })
  await context.route(/googletagmanager\.com|clarity\.ms|google-analytics\.com|c\.bing\.com/i, (route) =>
    route.fulfill({ status: 200, contentType: 'application/javascript', body: '/* analytics stub */' }),
  )

  const page = await context.newPage()
  const collectHits = []
  page.on('request', (req) => {
    if (/clarity\.ms\/.*collect|google-analytics\.com\/g\/collect|analytics\.google\.com/i.test(req.url())) {
      collectHits.push(req.url())
    }
  })

  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#main h1', { timeout: 15000 })
  await page.waitForTimeout(4500)
  const firstLoad = await page.evaluate(() => ({
    pageViews: (window.dataLayer || []).filter((entry) => {
      const row = Array.from(entry || [])
      return row[0] === 'event' && row[1] === 'page_view'
    }).length,
    configNoAuto: (window.dataLayer || []).some((entry) => {
      const row = Array.from(entry || [])
      return row[0] === 'config' && row[2] && row[2].send_page_view === false
    }),
  }))
  ok(firstLoad.configNoAuto, 'gtag config sets send_page_view false')
  ok(firstLoad.pageViews === 1, `initial load sends exactly one gtag page_view (got ${firstLoad.pageViews})`)

  await page.evaluate(() => {
    window.history.pushState({}, '', '/pricing')
    window.dispatchEvent(new PopStateEvent('popstate'))
  })
  await page.waitForTimeout(1200)
  const afterRoute = await page.evaluate(() => (window.dataLayer || []).filter((entry) => {
    const row = Array.from(entry || [])
    return row[0] === 'event' && row[1] === 'page_view'
  }).length)
  ok(afterRoute === 2, `client route change adds one page_view (got ${afterRoute})`)

  const beforeAdmin = await page.evaluate(() => ({
    pageViews: (window.dataLayer || []).filter((entry) => Array.from(entry || [])[0] === 'event' && Array.from(entry || [])[1] === 'page_view').length,
    clarity: (window.__AS_CLARITY_CALLS__ || []).length,
    gaDisabled: window['ga-disable-G-TEST1234'] === true,
  }))
  await page.evaluate(() => {
    window.history.pushState({}, '', '/admin')
    window.dispatchEvent(new PopStateEvent('popstate'))
  })
  await page.waitForTimeout(2000)
  const afterAdmin = await page.evaluate(() => ({
    path: location.pathname,
    pageViews: (window.dataLayer || []).filter((entry) => Array.from(entry || [])[0] === 'event' && Array.from(entry || [])[1] === 'page_view').length,
    clarityCalls: window.__AS_CLARITY_CALLS__ || [],
    gaDisabled: window['ga-disable-G-TEST1234'] === true,
  }))
  ok(afterAdmin.path.startsWith('/admin'), `client navigation reached admin (${afterAdmin.path})`)
  ok(afterAdmin.pageViews === beforeAdmin.pageViews, `no extra GA4 page_view on /admin (${afterAdmin.pageViews})`)
  ok(afterAdmin.gaDisabled, 'GA4 is disabled after entering /admin')
  ok(afterAdmin.clarityCalls.some((c) => c[0] === 'stop'), 'Clarity stop is called on /admin')
  const clarityAfterStop = afterAdmin.clarityCalls.slice(afterAdmin.clarityCalls.findIndex((c) => c[0] === 'stop') + 1)
  ok(!clarityAfterStop.some((c) => c[0] === 'event' || c[0] === 'set'), 'no Clarity analytics calls after stop')
  ok(collectHits.length === 0, `no analytics collect requests after admin navigation (${collectHits[0] || 'none'})`)

  const fallback = await context.newPage()
  // Production-content builds send page views to Supabase instead of localStorage.
  // Capture that RPC call and answer it locally, so the test never writes to the live counter.
  const rpcCalls = []
  await fallback.route(/\/rest\/v1\/rpc\/record_page_view/, async (route) => {
    try { rpcCalls.push(JSON.parse(route.request().postData() || '{}')) } catch { rpcCalls.push({}) }
    await route.fulfill({ status: 200, contentType: 'application/json', body: 'null' })
  })
  await fallback.goto(BASE + FALLBACK, { waitUntil: 'domcontentloaded' })
  await fallback.waitForSelector('#main h1', { timeout: 15000 })
  await fallback.waitForTimeout(3200)
  const stored = await fallback.evaluate(() => {
    const store = JSON.parse(localStorage.getItem('as.pageviews.v2') || '{"daily":[],"pageVisitors":[]}')
    const vid = localStorage.getItem('as.pv.vid')
    return { store, vid, path: location.pathname }
  })
  const expected = recordPageViewArgs(FALLBACK, FALLBACK_LANG, stored.vid || '')
  const expectedLang = target ? 'en' : FALLBACK_LANG
  const localHit = (stored.store.daily || []).find((r) => r.path === expected.p_path && r.lang === expectedLang)
  const localVisitor = (stored.store.pageVisitors || []).find((r) => r.path === expected.p_path && r.visitor_id === stored.vid)
  const rpcHit = rpcCalls.find((c) => c.p_path === expected.p_path && c.p_lang === expectedLang)
  const hit = localHit || rpcHit
  const visitor = localVisitor || rpcCalls.find((c) => c.p_path === expected.p_path && c.p_visitor_id && c.p_visitor_id === stored.vid)
  ok(stored.path === FALLBACK, 'article URL stays on the language path')
  ok(Boolean(hit), `article recorded on the shared counter (${JSON.stringify(stored.store.daily)} local, ${rpcCalls.length} server calls)`)
  ok(Boolean(visitor), 'article stored the visitor id used by unique counts')
  ok(expected.p_visitor_id === stored.vid && expected.p_path === `/blog/${FALLBACK_SLUG}`, 'article payload matches the shared counter args')

  await browser.close()
} finally {
  if (server) server.kill('SIGTERM')
}

if (fail.length) {
  console.error('FAILED:\n' + fail.join('\n'))
  process.exit(1)
}
console.log('e2e-analytics-fixes: all checks passed')

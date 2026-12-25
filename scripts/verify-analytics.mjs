// Analytics must stay fully absent when IDs are unset, and must never load on /admin.
import { createServer } from 'node:http'
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'
import {
  canLoadAnalytics,
  isAdminPath,
  normalizeClarityId,
  normalizeGa4Id,
} from '../src/lib/analyticsGate.ts'

const dist = join(process.cwd(), 'dist')
function envFileValue(name) {
  for (const f of ['.env.production.local', '.env.production', '.env.local', '.env']) {
    const p = join(process.cwd(), f)
    if (!existsSync(p)) continue
    const m = readFileSync(p, 'utf8').match(new RegExp(`^\\s*${name}\\s*=\\s*(.*)\\s*$`, 'm'))
    if (m) return m[1].replace(/^['"]|['"]$/g, '')
  }
  return ''
}
const fail = []
const ok = (cond, msg) => { if (!cond) fail.push(msg); else console.log('PASS', msg) }

ok(normalizeGa4Id('') === '' && normalizeGa4Id('G-ABC123') === 'G-ABC123', 'GA4 ID normalizer accepts G- IDs only')
ok(normalizeClarityId('') === '' && normalizeClarityId('abcd1234') === 'abcd1234', 'Clarity ID normalizer rejects empty values')
ok(isAdminPath('/admin') && isAdminPath('/admin/login') && !isAdminPath('/'), 'admin path detection')

const base = {
  ga4Id: 'G-TEST123',
  clarityId: 'testclarity',
  pathname: '/',
  hostname: 'aanmeegasudar.in',
  webdriver: false,
  userAgent: 'Mozilla/5.0',
  adminSignedIn: false,
}
ok(canLoadAnalytics(base), 'public visit with IDs may load analytics')
ok(!canLoadAnalytics({ ...base, ga4Id: '', clarityId: '' }), 'no load when both IDs are unset')
ok(!canLoadAnalytics({ ...base, pathname: '/admin' }), 'no load on /admin even when IDs are set')
ok(!canLoadAnalytics({ ...base, pathname: '/admin/login' }), 'no load on /admin/login even when IDs are set')
ok(!canLoadAnalytics({ ...base, adminSignedIn: true }), 'no load when an admin is signed in')
ok(!canLoadAnalytics({ ...base, hostname: 'localhost' }), 'no load on localhost')
ok(!canLoadAnalytics({ ...base, hostname: '127.0.0.1' }), 'no load on 127.0.0.1')
ok(!canLoadAnalytics({ ...base, webdriver: true }), 'no load when navigator.webdriver is set')
ok(!canLoadAnalytics({ ...base, userAgent: 'Googlebot/2.1' }), 'no load for obvious bots')
ok(canLoadAnalytics({ ...base, hostname: '127.0.0.1', webdriver: true, allowTestHarness: true }), 'test harness may load analytics on localhost')
ok(!canLoadAnalytics({ ...base, pathname: '/admin', hostname: '127.0.0.1', webdriver: true, allowTestHarness: true }), 'test harness still blocks /admin')

ok(existsSync(join(dist, 'index.html')), 'dist/index.html exists (run npm run build first)')

const htmlFiles = ['index.html', 'admin.html', 'privacy.html', 'en.html']
for (const file of htmlFiles) {
  const p = join(dist, file)
  if (!existsSync(p)) { ok(false, `${file} exists`); continue }
  const html = readFileSync(p, 'utf8')
  ok(!/googletagmanager\.com|google-analytics\.com|clarity\.ms/i.test(html), `${file} has no analytics script tags`)
}

const assets = existsSync(join(dist, 'assets')) ? readdirSync(join(dist, 'assets')).filter((f) => f.endsWith('.js')) : []
ok(assets.length > 0, 'built JS assets exist')
const bundled = assets.map((f) => readFileSync(join(dist, 'assets', f), 'utf8')).join('\n')
// The GA4 ID is public and is baked in on purpose for production builds (VITE_GA4_ID).
// Only the configured ID may appear; with no ID configured, none may appear.
const configuredGa4 = (process.env.VITE_GA4_ID || envFileValue('VITE_GA4_ID') || '').trim()
const ga4IdsInBundle = [...new Set(bundled.match(/G-[A-Z0-9]{8,}/g) || [])]
ok(ga4IdsInBundle.every((id) => id === configuredGa4), configuredGa4 ? `bundle contains only the configured GA4 ID (${ga4IdsInBundle.join(', ') || 'none'})` : 'bundle has no real GA4 measurement ID')

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' }

function fileFor(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0])
  const candidates = [
    join(dist, clean),
    join(dist, clean, 'index.html'),
    join(dist, clean.replace(/\/$/, '') + '.html'),
    join(dist, 'index.html'),
  ]
  for (const c of candidates) {
    if (existsSync(c) && statSync(c).isFile()) return c
  }
  return join(dist, 'index.html')
}

const server = createServer((req, res) => {
  const file = fileFor(req.url || '/')
  const type = MIME[extname(file)] || 'application/octet-stream'
  res.writeHead(200, { 'Content-Type': type })
  res.end(readFileSync(file))
})

await new Promise((resolve) => server.listen(4188, '127.0.0.1', resolve))
const BASE = 'http://127.0.0.1:4188'

const browser = await chromium.launch()
const page = await browser.newPage()
const hits = []
page.on('request', (req) => {
  const url = req.url()
  if (/googletagmanager\.com|google-analytics\.com|analytics\.google\.com|clarity\.ms|c\.bing\.com/i.test(url)) hits.push(url)
})

async function visit(path) {
  hits.length = 0
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded', timeout: 30000 })
  await page.waitForTimeout(2500)
  const scripts = await page.evaluate(() =>
    [...document.scripts].map((s) => s.src).filter((src) => /googletagmanager|google-analytics|clarity\.ms/i.test(src)),
  )
  ok(hits.length === 0, `${path} makes no GA4/Clarity network requests (IDs unset)`)
  ok(scripts.length === 0, `${path} injects no GA4/Clarity script tags`)
}

await visit('/')
await visit('/en/jathagam')
await visit('/privacy')
await visit('/admin')
await visit('/admin/login')

await browser.close()
server.close()

if (fail.length) {
  console.error('FAILED:\n' + fail.join('\n'))
  process.exit(1)
}
console.log('verify-analytics: all checks passed')

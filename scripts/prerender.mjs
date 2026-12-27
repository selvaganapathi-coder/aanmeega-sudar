// Capture fully rendered HTML for every public localized route so Googlebot sees real content without JS.
import { createServer } from 'node:http'
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const routes = JSON.parse(readFileSync(join(dist, 'seo-routes.json'), 'utf8'))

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

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const port = server.address().port
const BASE = 'http://127.0.0.1:' + port
const startedAt = Date.now()
const CONCURRENCY = Math.max(1, Math.min(8, Number(process.env.PRERENDER_CONCURRENCY || 6)))

const browser = await chromium.launch()
const previewNoindex = process.env.VITE_NOINDEX === '1'
// The daily Rasi date pill carries the build day's forecast date. Static HTML is served for days
// afterwards, so the snapshot gets an evergreen "Today" label; the edge worker
// (functions/_middleware.ts) writes the live IST date into [data-daily-date] on every request.
const TODAY_LABEL = { ta: 'இன்று', en: 'Today', hi: 'आज', te: 'ఈరోజు', ml: 'ഇന്ന്', kn: 'ಇಂದು', mr: 'आज', bn: 'আজ', gu: 'આજે' }
const NOSCRIPT = {
  ta: 'Aanmeega Sudar · Mokshitha Jothidam. JavaScript தேவை.',
  en: 'Aanmeega Sudar · Mokshitha Jothidam. Please enable JavaScript.',
  hi: 'Aanmeega Sudar · Mokshitha Jothidam. कृपया JavaScript चालू करें।',
  te: 'Aanmeega Sudar · Mokshitha Jothidam. దయచేసి JavaScriptను ప్రారంభించండి.',
  ml: 'Aanmeega Sudar · Mokshitha Jothidam. ദയവായി JavaScript ഓണാക്കുക.',
  kn: 'Aanmeega Sudar · Mokshitha Jothidam. ದಯವಿಟ್ಟು JavaScript ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.',
  mr: 'Aanmeega Sudar · Mokshitha Jothidam. कृपया JavaScript सुरू करा.',
  bn: 'Aanmeega Sudar · Mokshitha Jothidam. অনুগ্রহ করে JavaScript চালু করুন।',
  gu: 'Aanmeega Sudar · Mokshitha Jothidam. કૃપા કરીને JavaScript ચાલુ કરો.',
}
function evergreenDailyDate(html, path) {
  const m = path.match(/^\/(en|hi|te|ml|kn|mr|bn|gu)(?:\/|$)/)
  const label = TODAY_LABEL[m ? m[1] : 'ta']
  return html.replace(/(<p class="palan-date-pill" data-daily-date="">)[^<]*(<\/p>)/g, '$1' + label + '$2')
}
let cursor = 0
let ok = 0

async function worker() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const page = await ctx.newPage()
  await page.route('**/*', (route) => {
    const url = route.request().url()
    const isSupabaseGet = route.request().method() === 'GET' && /^https:\/\/[^/]+\.supabase\.co\//.test(url)
    if (url.startsWith(BASE) || url.startsWith('data:') || url.startsWith('blob:') || isSupabaseGet) return route.continue()
    return route.abort()
  })

  while (cursor < routes.length) {
    const path = routes[cursor++]
    const url = BASE + (path === '/' ? '/' : path)
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
    await page.waitForSelector('.site-header', { timeout: 20000 })
    await page.waitForSelector('#main h1', { timeout: 20000 })
    await page.waitForFunction(() => !document.querySelector('.loading'), { timeout: 12000 }).catch(() => {})
    await page.waitForTimeout(80)
    let html = evergreenDailyDate(await page.content(), path)
    html = html.replace(/<script type="module" src="\/src\/main.tsx"><\/script>/, '')
    html = html.replaceAll(BASE, '').replaceAll('http://localhost:' + port, '')
    const pageNoindex = /<meta name="robots" content="[^"]*noindex/i.test(html)
    html = html.replace(/<meta name="robots" content="[^"]*"\s*\/?>/, previewNoindex || pageNoindex ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow">')
    const liveLang = await page.evaluate(() => document.documentElement.lang)
    const langMatch = path.match(/^\/(en|hi|te|ml|kn|mr|bn|gu)(?:\/|$)/)
    const htmlLang = liveLang || (langMatch ? langMatch[1] + '-IN' : 'ta-IN')
    html = html.replace(/<html lang="[^"]*"/, '<html lang="' + htmlLang + '"')
    const pageLang = langMatch ? langMatch[1] : 'ta'
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, '<noscript><p style="padding:24px;font-family:sans-serif">' + NOSCRIPT[pageLang] + '</p></noscript>')
    const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1) + '.html')
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
    const dirIndex = path === '/' ? null : join(dist, path.slice(1), 'index.html')
    if (dirIndex) {
      mkdirSync(dirname(dirIndex), { recursive: true })
      writeFileSync(dirIndex, html)
    }
    ok++
  }
  await ctx.close()
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()))
await browser.close()
server.close()
const secs = ((Date.now() - startedAt) / 1000).toFixed(1)
console.log('prerender: wrote visible HTML for ' + ok + ' routes in ' + secs + 's (concurrency=' + CONCURRENCY + ')')

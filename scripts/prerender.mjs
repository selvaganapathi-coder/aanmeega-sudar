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

await new Promise((resolve) => server.listen(4179, '127.0.0.1', resolve))
const BASE = 'http://127.0.0.1:4179'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
let ok = 0
for (const path of routes) {
  const url = BASE + (path === '/' ? '/' : path)
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
  await page.waitForSelector('.site-header', { timeout: 20000 })
  await page.waitForSelector('#main h1', { timeout: 20000 })
  await page.waitForFunction(() => !document.querySelector('.loading'), { timeout: 12000 }).catch(() => {})
  await page.waitForTimeout(250)
  let html = await page.content()
  html = html.replace(/<script type="module" src="\/src\/main.tsx"><\/script>/, '')
  html = html.replaceAll('http://127.0.0.1:4179', '').replaceAll('http://localhost:4179', '')
  const previewNoindex = process.env.VITE_NOINDEX === '1'
  const pageNoindex = /<meta name="robots" content="[^"]*noindex/i.test(html)
  html = html.replace(/<meta name="robots" content="[^"]*"\s*\/?>/, previewNoindex || pageNoindex ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow">')
  const liveLang = await page.evaluate(() => document.documentElement.lang)
  const langMatch = path.match(/^\/(en|hi|te|ml|kn|mr|bn|gu)(?:\/|$)/)
  const htmlLang = liveLang || (langMatch ? `${langMatch[1]}-IN` : 'ta-IN')
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${htmlLang}"`)
  const file = path === '/' ? join(dist, 'index.html') : join(dist, `${path.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  const dirIndex = path === '/' ? null : join(dist, path.slice(1), 'index.html')
  if (dirIndex) {
    mkdirSync(dirname(dirIndex), { recursive: true })
    writeFileSync(dirIndex, html)
  }
  ok++
}
await browser.close()
server.close()
console.log(`prerender: wrote visible HTML for ${ok} routes`)

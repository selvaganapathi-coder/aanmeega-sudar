// Direct-load checks for language fallback article URLs and unknown-slug 404s.
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'
import { fallbackTarget } from './e2e-fallback-target.mjs'

const target = fallbackTarget()
const FALLBACK = target ? `/${target.lang}/blog/${target.slug}` : null
const TAMIL = target ? `https://aanmeegasudar.in/blog/${target.slug}` : null

const PORT = process.env.PORT || '4174'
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
  if (!FALLBACK || !TAMIL) {
    ok(true, 'sample articles are published in all 9 languages; no fallback URL to check')
  } else {
    const fallback = await fetch(BASE + FALLBACK)
    const fallbackHtml = await fallback.text()
    ok(fallback.status === 200, `fallback URL returns 200 (got ${fallback.status})`)
    ok(/noindex/i.test(fallbackHtml), 'fallback HTML is noindex')
    ok(fallbackHtml.includes(`rel="canonical" href="${TAMIL}"`), 'fallback canonical points to Tamil')
    ok(!/Page not found/i.test(fallbackHtml), 'fallback HTML is not the 404 page')
  }

  const missing = await fetch(BASE + '/en/blog/does-not-exist')
  ok(missing.status === 404, `unknown slug returns 404 (got ${missing.status})`)

  const browser = await chromium.launch()
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  if (FALLBACK && TAMIL) {
    const res = await page.goto(BASE + FALLBACK, { waitUntil: 'networkidle' })
    await page.waitForSelector('#main h1', { timeout: 15000 })
    const robots = await page.locator('meta[name="robots"]').getAttribute('content')
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    const note = await page.locator('.article-fallback-note').innerText().catch(() => '')
    const h1 = await page.locator('h1').first().innerText()
    ok(res?.status() === 200, `browser fallback status 200 (got ${res?.status()})`)
    ok(robots === 'noindex, nofollow', `browser fallback robots (${robots})`)
    ok(canonical === TAMIL, `browser fallback canonical (${canonical})`)
    ok(/currently available in Tamil/i.test(note), `browser fallback note (${note})`)
    ok(h1.length > 0 && !/not found/i.test(h1), `browser fallback title (${h1})`)
    ok(errors.length === 0, `browser fallback has no console errors (${errors[0] || ''})`)
  }

  const missingPage = await page.goto(BASE + '/en/blog/does-not-exist', { waitUntil: 'domcontentloaded' })
  ok(missingPage?.status() === 404, `browser unknown slug status 404 (got ${missingPage?.status()})`)
  await browser.close()
} finally {
  if (server) server.kill('SIGTERM')
}

if (fail.length) {
  console.error('FAILED:\n' + fail.join('\n'))
  process.exit(1)
}
console.log('e2e-blog-fallback: all checks passed')

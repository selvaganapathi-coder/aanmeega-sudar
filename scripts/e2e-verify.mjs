// Thorough local verification of public pages, languages, SEO artifacts, 404, and admin page views.
import { chromium } from 'playwright'
import { mkdirSync, readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const BASE = process.argv[2] || 'http://127.0.0.1:4173'
const OUT = process.argv[3] || '/opt/cursor/artifacts/seo-shots'
mkdirSync(OUT, { recursive: true })

const results = []
const ok = (name, cond, info = '') => {
  results.push({ name, pass: !!cond, info: String(info).slice(0, 240) })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (info ? ' -> ' + String(info).slice(0, 180) : ''))
}

const PUBLIC = [
  '/', '/jathagam', '/rasi-palan', '/rasi-palan/mesham', '/rasi-palan/simmam', '/blog', '/blog/sample-article-temple',
  '/videos', '/consultation', '/pricing', '/about', '/contact', '/terms', '/privacy',
  '/en', '/en/jathagam', '/en/rasi-palan', '/en/pricing',
  '/hi', '/hi/jathagam', '/hi/rasi-palan', '/hi/pricing',
  '/te', '/te/rasi-palan/mesham', '/ml', '/kn', '/mr', '/bn', '/gu',
]

const browser = await chromium.launch()
for (const vp of [{ w: 390, h: 844, tag: 'mobile' }, { w: 1440, h: 900, tag: 'desktop' }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, serviceWorkers: 'block' })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  for (const path of PUBLIC) {
    errors.length = 0
    const res = await page.goto(BASE + path, { waitUntil: 'domcontentloaded' }).catch(() => null)
    await page.waitForSelector('#main h1', { timeout: 15000 }).catch(() => null)
    await page.waitForTimeout(250)
    const h1 = await page.locator('h1').first().innerText().catch(() => '')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    const status = res ? res.status() : 0
    const body = await page.locator('body').innerText()
    const aiLeak = /AI Jothidar|AI ஜோதிடர்|ai-jothidar/i.test(body)
    ok(`${vp.tag} ${path}`, status === 200 && h1.length > 0 && overflow <= 2 && errors.length === 0 && !aiLeak, `status=${status} h1=${h1.slice(0, 40)} overflow=${overflow} err=${errors[0] || ''} ai=${aiLeak}`)
    if (['/', '/hi', '/en', '/te', '/jathagam', '/hi/jathagam'].includes(path)) {
      const name = path.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'root'
      await page.screenshot({ path: join(OUT, `${name}-${vp.tag}-${vp.w}.png`), fullPage: false })
    }
  }

  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('.lang-switch select')
  await Promise.all([
    page.waitForURL(/\/hi\/?$/),
    page.selectOption('.lang-switch select', 'hi'),
  ])
  ok(`${vp.tag} language switcher`, /\/hi\/?$/.test(new URL(page.url()).pathname) && /[\u0900-\u097F]/.test(await page.locator('h1').innerText()), page.url())

  await page.goto(BASE + '/jathagam', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#main h1')
  ok(`${vp.tag} jathagam page`, (await page.locator('#main').innerText()).includes('Mokshitha Jothidam') || (await page.locator('h1').innerText()).length > 0)

  await page.goto(BASE + '/rasi-palan/mesham', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#palan, .palan-panel')
  ok(`${vp.tag} rasi palan`, /மேஷம்|Aries|मेष|మేషం/.test(await page.locator('h1').innerText()))

  await page.goto(BASE + '/pricing', { waitUntil: 'domcontentloaded' })
  ok(`${vp.tag} services`, await page.locator('.price-card').count() >= 4)

  await ctx.close()
}

const ctx404 = await browser.newContext({ viewport: { width: 390, height: 844 } })
const p404 = await ctx404.newPage()
await p404.goto(BASE + '/this-page-does-not-exist-xyz', { waitUntil: 'domcontentloaded' })
await p404.waitForSelector('h1', { timeout: 10000 })
const nf = await p404.locator('h1').innerText()
ok('404 view', /கிடைக்கவில்லை|not found|नहीं मिला/i.test(nf), nf)
await ctx404.close()

ok('404.html exists', existsSync('dist/404.html') && readFileSync('dist/404.html', 'utf8').includes('noindex'))
ok('no ai-jothidar route in dist', !existsSync('dist/ai-jothidar.html'))

const adminCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })
const ap = await adminCtx.newPage()
await ap.goto(BASE + '/', { waitUntil: 'domcontentloaded' })
await ap.waitForSelector('#main h1')
await ap.waitForTimeout(2800)
await ap.goto(BASE + '/hi/rasi-palan', { waitUntil: 'domcontentloaded' })
await ap.waitForSelector('#main h1')
await ap.waitForTimeout(2800)
const recorded = await ap.evaluate(() => {
  const v2 = JSON.parse(localStorage.getItem('as.pageviews.v2') || '{"daily":[]}')
  const v1 = JSON.parse(localStorage.getItem('as.pageviews.v1') || '[]')
  const v2n = (v2.daily || []).reduce((a, r) => a + (r.views || 0), 0)
  const v1n = (v1 || []).reduce((a, r) => a + (r.views || 0), 0)
  return { v2n, v1n, webdriver: navigator.webdriver === true, host: location.hostname }
})
ok('automated public visit is not counted', recorded.v2n === 0 && recorded.v1n === 0, JSON.stringify(recorded))

await ap.goto(BASE + '/admin/login', { waitUntil: 'domcontentloaded' })
await ap.fill('input[type=email]', 'preview@sample.test')
await ap.click('button[type=submit]')
await ap.waitForURL(/\/admin$/)
await ap.goto(BASE + '/admin/page-views', { waitUntil: 'domcontentloaded' })
await ap.waitForSelector('[data-testid=pv-total]')
await ap.waitForSelector('[data-testid=pv-unique]')
const unique = Number(await ap.locator('[data-testid=pv-unique]').innerText())
const total = Number(await ap.locator('[data-testid=pv-total]').innerText())
ok('admin shows unique visitors and total views', unique >= 1 && total >= unique, `unique=${unique} total=${total}`)
ok('admin device is marked after sign-in', await ap.evaluate(() => localStorage.getItem('as.pv.adminDevice') === '1'))
await ap.locator('[data-testid=pv-exclude-toggle]').check()
ok('dont-count toggle stays on', await ap.locator('[data-testid=pv-exclude-toggle]').isChecked() && await ap.evaluate(() => localStorage.getItem('as.pv.excludeDevice') === '1'))
const overflow390 = await ap.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
ok('admin page views fit 390px', overflow390 <= 2, 'overflow=' + overflow390)
await ap.screenshot({ path: join(OUT, 'admin-page-views-mobile-390.png'), fullPage: true })
await ap.setViewportSize({ width: 360, height: 800 })
const overflow360 = await ap.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
ok('admin page views fit 360px', overflow360 <= 2, 'overflow=' + overflow360)
await ap.setViewportSize({ width: 1440, height: 900 })
const overflow1440 = await ap.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
ok('admin page views fit 1440px', overflow1440 <= 2, 'overflow=' + overflow1440)
await ap.screenshot({ path: join(OUT, 'admin-page-views-desktop-1440.png'), fullPage: true })
await ap.locator('[data-testid=pv-exclude-card]').screenshot({ path: join(OUT, 'admin-page-views-exclude-toggle.png') })
await adminCtx.close()

await browser.close()

const fails = results.filter((r) => !r.pass)
console.log(`\n${results.length - fails.length}/${results.length} passed`)
if (fails.length) process.exit(1)

// Full-page screenshots at 1440 and 390 of every public page and the admin views.
// Usage: npm run build && npx vite preview --port 4173 &  then  node scripts/screenshots.mjs [outDir]
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const BASE = process.env.BASE_URL || 'http://localhost:4173'
const OUT = process.argv[2] || 'screenshots'
mkdirSync(OUT, { recursive: true })

const PUBLIC = [
  ['home', '/'],
  ['rasi-palan', '/rasi-palan'],
  ['rasi-simmam', '/rasi-palan/simmam'],
  ['blog-list', '/blog'],
  ['blog-article', '/blog/sample-article-temple'],
  ['videos', '/videos'],
  ['consultation', '/consultation'],
  ['pricing', '/pricing'],
  ['about', '/about'],
  ['contact', '/contact'],
  ['terms', '/terms'],
  ['privacy', '/privacy'],
  ['refund-policy', '/refund-policy'],
  ['service-delivery', '/service-delivery'],
  ['disclaimer', '/disclaimer'],
]
const ADMIN = [
  ['admin-dashboard', '/admin'],
  ['admin-rasi-palan', '/admin/rasi-palan'],
  ['admin-panchangam', '/admin/panchangam'],
  ['admin-blogs', '/admin/blogs'],
  ['admin-blog-editor', '/admin/blogs/sample-1'],
  ['admin-videos', '/admin/videos'],
  ['admin-consultation', '/admin/consultation'],
]
const SIZES = [
  ['desktop-1440', { width: 1440, height: 900 }],
  ['mobile-390', { width: 390, height: 844 }],
]

const settle = async (page) => {
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(250)
}

const browser = await chromium.launch()
const errors = []
for (const [sizeName, viewport] of SIZES) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, serviceWorkers: 'block', locale: 'ta-IN', timezoneId: 'Asia/Kolkata' })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => errors.push(`${sizeName} ${page.url()}: ${e.message}`))
  page.on('console', (m) => m.type() === 'error' && errors.push(`${sizeName} ${page.url()}: console ${m.text()}`))
  for (const [name, path] of PUBLIC) {
    await page.goto(BASE + path)
    await settle(page)
    await page.screenshot({ path: `${OUT}/${name}-${sizeName}.png`, fullPage: true })
  }
  await page.goto(BASE + '/admin/login')
  await settle(page)
  await page.screenshot({ path: `${OUT}/admin-login-${sizeName}.png`, fullPage: true })
  await page.fill('input[type=email]', 'preview@sample.test')
  await page.click('button[type=submit]')
  await page.waitForURL(/\/admin$/)
  for (const [name, path] of ADMIN) {
    await page.goto(BASE + path)
    await settle(page)
    await page.screenshot({ path: `${OUT}/${name}-${sizeName}.png`, fullPage: true })
  }
  await ctx.close()
}
await browser.close()
if (errors.length) {
  console.error('Page errors:\n' + errors.join('\n'))
  process.exitCode = 1
}
console.log(`screenshots written to ${OUT}`)

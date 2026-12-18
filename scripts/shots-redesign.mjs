
import { chromium } from 'playwright'
const BASE = process.argv[2] || 'http://localhost:4173'
const OUT = process.argv[3] || '/workspace/aj-shots-local'
import { mkdirSync } from 'node:fs'
mkdirSync(OUT, { recursive: true })
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'ta-IN' })
const page = await ctx.newPage(); const errs = []
page.on('pageerror', (e) => errs.push('pageerror ' + e))
page.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text()) })
await page.goto(BASE + '/', { waitUntil: 'networkidle' }); await page.waitForTimeout(1500)
console.log('after / ->', page.url())
console.log('promo:', await page.locator('[data-testid=aj-promo]').innerText().catch(() => 'none'))
await page.screenshot({ path: OUT + '/01-entry-jathagam.png' })
// fill birth form
await page.fill('input[name=name]', 'மீனாட்சி')
await page.fill('input[name=date]', '1980-05-12')
await page.fill('input[name=time]', '06:30')
await page.fill('#aj-place-in', 'மதுரை'); await page.waitForTimeout(800)
const hit = page.locator('.aj-sugg button').first()
if (await hit.count()) await hit.click(); else { await page.fill('#aj-place-in', 'Madurai'); await page.waitForTimeout(800); await page.locator('.aj-sugg button').first().click() }
await page.click('button[type=submit]:has-text("ஜாதகம் கணி")')
await page.waitForSelector('.aj-chart', { timeout: 15000 }); await page.waitForTimeout(800)
await page.evaluate(() => window.scrollTo(0, 0))
await page.screenshot({ path: OUT + '/02-after-jathagam.png' })
await page.click('[data-testid=aj-promo-cta]')
await page.waitForSelector('[data-testid=aj-chat]', { timeout: 10000 }); await page.waitForTimeout(1500)
console.log('chat url', page.url())
console.log('status:', await page.locator('[data-testid=aj-quota]').innerText())
await page.screenshot({ path: OUT + '/03a-chat-before.png' })
await page.fill('.aj-askform textarea', 'என் மகனுக்கு வேலை எப்போது கிடைக்கும்?')
await page.click('.aj-send')
await page.waitForSelector('.aj-ans, .aj-plain, .aj-warnmsg', { timeout: 90000 }).catch(() => {}); await page.waitForTimeout(1500)
console.log('status after:', await page.locator('[data-testid=aj-quota]').innerText())
console.log('chat text:', (await page.locator('[data-testid=aj-chat]').innerText()).slice(0, 900)); console.log('answers:', await page.locator('.aj-ans, .aj-plain').count())
await page.fill('.aj-askform textarea', 'திருமணம் எப்போது நடக்கும்?')
await page.click('.aj-send')
await page.waitForTimeout(3000)
console.log('guest signin shown:', await page.locator('[data-testid=aj-guest-signin]').count())
console.log('status after2:', await page.locator('[data-testid=aj-quota]').innerText())
await page.evaluate(() => { const b = document.querySelector('.aj-chat-body'); const c = document.querySelector('[data-testid=aj-guest-signin]'); if (b && c) b.scrollTop += c.getBoundingClientRect().top - b.getBoundingClientRect().top - 8 })
await page.screenshot({ path: OUT + '/03b-chat-after.png' })
// overlap check: last answer bottom vs composer top
const ov = await page.evaluate(() => { const c = document.querySelector('.aj-composer').getBoundingClientRect(); const items = [...document.querySelectorAll('.aj-chat-body .aj-ans, .aj-chat-body .aj-plain, .aj-chat-body .aj-signin-card')]; const last = items[items.length - 1]?.getBoundingClientRect(); return { composerTop: c.top, lastBottom: last?.bottom } })
console.log('overlap', JSON.stringify(ov))
// other routes
for (const p of ['/home', '/rasi-palan', '/blog', '/videos', '/consultation', '/pricing', '/about', '/contact', '/panchangam']) {
  const r = await page.goto(BASE + p, { waitUntil: 'networkidle' }).catch(() => null); await page.waitForTimeout(500)
  console.log(p, r?.status(), '->', page.url(), (await page.title()).slice(0, 40))
}
console.log('errors:', JSON.stringify(errs))
await b.close()

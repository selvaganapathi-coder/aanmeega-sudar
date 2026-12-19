// E2E for /ai-jothidar in sample (local) mode with the mock AI: node scripts/e2e-ai-jothidar.mjs [baseUrl] [shotsDir]
// Needs a built site served by `npm run preview` and Chrome. Exits non-zero on any failure.
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
const BASE = process.argv[2] || 'http://localhost:4173'
const SHOTS = process.argv[3] || 'test-results/ai-jothidar'
mkdirSync(SHOTS, { recursive: true })
const out = []; let fails = 0
const ok = (name, cond, info = '') => { out.push((cond ? 'PASS ' : 'FAIL ') + name + (info ? ' -> ' + info : '')); if (!cond) fails++ }
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const ctx = await b.newContext({ viewport: { width: 400, height: 860 }, deviceScaleFactor: 2, acceptDownloads: true, locale: 'ta-IN' })
const page = await ctx.newPage()
const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('dialog', (d) => d.accept())
const shot = (n, full = true) => page.screenshot({ path: `${SHOTS}/${n}.png`, fullPage: full })
try {
  await page.goto(BASE + '/ai-jothidar?mockai=1')
  await page.evaluate(() => localStorage.setItem('aj.mockai', '1'))
  await page.waitForSelector('form.aj-form')
  ok('nav link', await page.locator('a[href="/ai-jothidar"]').count() > 0)
  await shot('01-birth-form')
  await page.fill('input[name=name]', 'Ranjani')
  await page.locator('input[name=gender][value=f]').check()
  await page.fill('input[name=date]', '2001-04-12')
  await page.fill('input[name=time]', '15:00')
  await page.fill('input[name=place]', 'Ammaiyar')
  await page.waitForSelector('.aj-sugg button'); await page.locator('.aj-sugg button').first().click()
  await page.click('form.aj-form button[type=submit]')
  await page.waitForSelector('.aj-stats')
  const stats = await page.locator('.aj-stats').innerText()
  ok('lagna simmam', stats.includes('சிம்மம்'), stats.split('\n').slice(0, 3).join(' '))
  ok('rasi vrischikam + kettai', stats.includes('விருச்சிகம்') && stats.includes('கேட்டை'))
  ok('navamsa locked', await page.locator('.aj-lock').count() > 0)
  await shot('02-chart')

  await page.click('button.tab:has-text("கேள்வி-பதில்")')
  await page.waitForSelector('[data-testid=aj-quota]')
  ok('no plan quota', (await page.locator('[data-testid=aj-quota]').innerText()).includes('சந்தா இல்லை'))
  await page.fill('.aj-askform textarea', 'எனக்கு எப்போது அரசு வேலை கிடைக்கும்?')
  await page.click('.aj-askform button')
  const lim = await page.waitForSelector('.aj-limit', { timeout: 15000 }).catch(() => null)
  const limText = lim ? await lim.textContent() : ''
  ok('limit shown without plan', !!lim && /₹\s*\d+/.test(limText) && /திட்ட/.test(limText))

  await page.click('button.tab:has-text("சந்தா திட்டங்கள்")')
  await page.waitForSelector('.aj-plan')
  const cards = await page.locator('.aj-plan .price-tag').allInnerTexts()
  ok('4 plan cards', cards.length === 4 && cards.join('|').includes('₹99') && cards.join('|').includes('₹1,000'), cards.join(' | '))
  const pop = await page.locator('.aj-popular .price-tag').innerText()
  ok('500 most popular', pop.includes('₹500') && await page.locator('.aj-popular .aj-badge').count() === 1)
  ok('unlimited label', (await page.locator('.aj-plan').nth(3).innerText()).includes('வரம்பற்ற கேள்விகள்'))
  ok('fair-use cap hidden', !/\b30\b/.test(await page.locator('.aj-plan').nth(3).innerText()))
  await shot('03-plans')
  await page.setViewportSize({ width: 1280, height: 900 }); await shot('03b-plans-desktop', false); await page.setViewportSize({ width: 400, height: 860 })

  // subscribe ₹199 (3/day) and buy one ₹100 question
  await page.locator('.aj-plan').nth(1).locator('button').click()
  await page.waitForSelector('.aj-modal'); await shot('04-pay', false)
  await page.fill('.aj-modal input[name=utr]', 'UTR199TEST01'); await page.fill('.aj-modal input[name=phone]', '9876543210')
  await page.click('.aj-modal button[type=submit]'); await page.waitForSelector('.aj-modal >> text=சரிபார்ப்பில்')
  await page.click('.aj-modal .btn-primary')
  await page.click('button.tab:has-text("சேவைகள்")'); await page.locator('.aj-menu .price-card').first().locator('button').click()
  await page.fill('.aj-modal input[name=utr]', 'UTRQ1TEST001'); await page.fill('.aj-modal input[name=phone]', '9876543210')
  await page.click('.aj-modal button[type=submit]'); await page.click('.aj-modal .btn-primary')

  // admin approves both
  await page.goto(BASE + '/admin/login')
  await page.fill('input[type=email]', 'owner@example.com'); await page.click('button[type=submit]')
  await page.waitForURL(/\/admin$/)
  await page.goto(BASE + '/admin/ai-jothidar'); await page.waitForSelector('[data-testid=aj-order]')
  ok('admin sees 2 pending', await page.locator('[data-testid=aj-order]').count() === 2)
  await shot('05-admin-orders')
  for (let i = 0; i < 2; i++) { await page.locator('[data-testid=aj-order] button:has-text("Approve")').first().click(); await page.waitForTimeout(400) }
  ok('approved', await page.locator('[data-testid=aj-order]').count() === 0)
  await page.selectOption('.admin-head select', 'subs'); await page.waitForSelector('text=MRR')
  ok('MRR 199', (await page.locator('.admin-card h2').first().innerText()).includes('199'))
  await page.selectOption('.admin-head select', 'plans'); await page.waitForSelector('[data-testid=aj-plan-edit]')
  ok('plans editor 4', await page.locator('[data-testid=aj-plan-edit]').count() === 4)
  await shot('06-admin-plans')

  // customer: 3 daily + 1 credit, then limit
  await page.goto(BASE + '/ai-jothidar?tab=ask&mockai=1')
  await page.waitForSelector('[data-testid=aj-quota]:has-text("3/3")')
  ok('quota 3/3 + credit', (await page.locator('[data-testid=aj-quota]').innerText()).includes('கூடுதல் கிரெடிட்: 1'))
  for (let i = 1; i <= 4; i++) {
    await page.fill('.aj-askform textarea', 'தொழில் முன்னேற்றம் எப்போது? ' + i)
    await page.click('.aj-askform button'); await page.waitForFunction((n) => document.querySelectorAll('.aj-ans').length >= n, i, { timeout: 20000 })
  }
  ok('4 answers', await page.locator('.aj-ans').count() === 4)
  const q = await page.locator('[data-testid=aj-quota]').innerText()
  ok('quota 0/3 no credit', q.includes('0/3') && !q.includes('கிரெடிட்'), q)
  ok('answer template', (await page.locator('.aj-ans').first().innerText()).includes('பரிகார'))
  await page.locator('.aj-ans').first().screenshot({ path: SHOTS + '/07-answer.png' })
  await page.fill('.aj-askform textarea', 'இன்னொரு கேள்வி உண்டு?'); await page.click('.aj-askform button')
  await page.waitForSelector('.aj-limit'); ok('limit after 3 + 1', true)
  await shot('08-ask')
  // simulate next IST day: move today's questions to yesterday
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('aj.local.v2')); for (const q of d.questions) q.createdAt = new Date(Date.now() - 2 * 86400000).toISOString(); localStorage.setItem('aj.local.v2', JSON.stringify(d)) })
  await page.reload(); await page.waitForSelector('[data-testid=aj-quota]:has-text("3/3")'); ok('daily reset, no carry-over', true)
} catch (e) { ok('exception', false, String(e).slice(0, 400)); await shot('99-error') }
ok('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '))
console.log(out.join('\n'))
await b.close()
process.exit(fails ? 1 : 0)

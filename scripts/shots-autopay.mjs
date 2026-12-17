// 390px screenshots for the 2 free questions + Razorpay autopay subscription (PREVIEW, no real payment).
import { chromium } from 'playwright'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const BASE = process.argv[2] || 'https://feature-ai-jothidar.aanmeega-sudar.pages.dev'
const OUT = '/workspace/share/aanmeega-sudar/subscription-autopay'; mkdirSync(OUT, { recursive: true })
const envf = (f) => Object.fromEntries(readFileSync(f, 'utf8').split('\n').filter((l) => l.includes('=') && !l.startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim().replace(/^"|"$/g, '')]))
const env = envf('/workspace/secrets/aanmeega-sudar.env'); const U = env.SUPABASE_URL, K = env.SUPABASE_ANON_KEY
const sql = async (q) => { const r = await fetch('https://api.supabase.com/v1/projects/wniriysjehrkypcodnuz/database/query', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.SUPABASE_ACCESS_TOKEN, 'Content-Type': 'application/json', 'User-Agent': 'aj-shots/1.0' }, body: JSON.stringify({ query: q }) }); return r.json() }
const res = []; const ok = (n, c, d = '') => { res.push({ n, pass: !!c, d: String(d).slice(0, 300) }); console.log((c ? 'PASS ' : 'FAIL ') + n + (d ? ' -> ' + String(d).slice(0, 200) : '')) }
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'ta-IN' })
const page = await ctx.newPage(); page.on('dialog', (d) => d.dismiss())
let uid = null, tok = null; const createdSubs = []
const shot = (n, full = false) => page.screenshot({ path: OUT + '/' + n, fullPage: full })
try {
  await page.goto(BASE + '/ai-jothidar', { waitUntil: 'networkidle' }); await page.waitForSelector('form.aj-form')
  await page.fill('input[name=name]', 'லட்சுமி'); await page.locator('input[name=gender][value=f]').check()
  await page.fill('input[name=date]', '1972-08-20'); await page.fill('input[name=time]', '05:45')
  await page.fill('input[name=place]', 'Madurai'); await page.waitForSelector('.aj-sugg button'); await page.locator('.aj-sugg button').first().click()
  await page.click('form.aj-form button[type=submit]'); await page.waitForSelector('.aj-stats')
  const auth = await page.evaluate(() => JSON.parse(localStorage.getItem('aj-customer-auth') || '{}')); uid = auth.user?.id; tok = auth.access_token
  await page.click('button.tab:has-text("கேள்வி-பதில்")'); await page.waitForSelector('[data-testid=aj-quota]'); await page.waitForTimeout(1200)
  const q = await page.locator('[data-testid=aj-quota]').innerText(); ok('01 quota shows 2 free', q.includes('இலவச கேள்விகள்: 2 மீதம்'), q)
  await page.locator('[data-testid=aj-quota]').scrollIntoViewIfNeeded(); await shot('01-free-questions-remaining-390.png')
  await sql("update public.aj_accounts set free_used = 2 where user_id = '" + uid + "'")
  await page.reload({ waitUntil: 'networkidle' }); await page.click('button.tab:has-text("கேள்வி-பதில்")').catch(() => null); await page.waitForSelector('.aj-askform textarea')
  await page.fill('.aj-askform textarea', 'என் மகனுக்கு எப்போது திருமணம் நடக்கும்?'); await page.click('.aj-askform button')
  const over = await page.waitForSelector('[data-testid=aj-trial-over]', { timeout: 20000 }).catch(() => null)
  ok('04 trial over shows 4 plans', !!over && (await page.locator('[data-testid=aj-trial-over] .aj-trialplan').count()) === 4)
  if (over) await over.scrollIntoViewIfNeeded(); await shot('04-after-2-free-questions-390.png')
  await page.click('button.tab:has-text("சந்தா திட்டங்கள்")'); await page.waitForSelector('.aj-plan')
  ok('02 plans subscribe buttons + owner', (await page.locator('.aj-plan button:has-text("Subscribe")').count()) === 4 && (await page.locator('main').innerText()).includes("'selvaganapathi'"))
  await shot('02-plans-subscribe-390.png', true)
  await page.locator('.aj-plan').nth(1).locator('button').click(); await page.waitForSelector('.aj-modal [data-testid=aj-autopay]')
  const sheet = await page.locator('.aj-modal').innerText()
  ok('03 sheet: autopay main, manual fallback, owner', /₹199\/மாதம்/.test(sheet) && (await page.locator('.aj-modal [data-testid=aj-manual]').count()) === 1 && sheet.includes("'selvaganapathi'"), sheet.slice(0, 160))
  await shot('03-payment-sheet-autopay-390.png')
  const sheetFull = await page.locator('.aj-modal .aj-sheet, .aj-modal > div').first(); await sheetFull.screenshot({ path: OUT + '/03b-payment-sheet-full-390.png' }).catch(() => null)
  // Opens real Razorpay Checkout (creates one UNPAID subscription, cancelled below). No payment is entered.
  await page.click('.aj-modal [data-testid=aj-autopay]')
  const fr = await page.waitForSelector('iframe.razorpay-checkout-frame', { timeout: 25000 }).catch(() => null)
  await page.waitForTimeout(6000)
  ok('03c Razorpay Checkout opens with the subscription', !!fr)
  await shot('03c-razorpay-checkout-opened-390.png')
  const subs = await sql("select id, status from public.aj_rzp_subscriptions where user_id = '" + uid + "'"); for (const x of subs) createdSubs.push(x.id)
  await page.goto('about:blank')
  if (createdSubs.length) { const id = createdSubs.join(',')
    const r = await fetch(U + '/functions/v1/aj-subscribe', { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json', Origin: BASE }, body: JSON.stringify({ action: 'cancel' }) })
    ok('cancel unpaid test subscription ' + id, r.ok, r.status + ' ' + (await r.text()).slice(0, 120))
  }
  // Demo row only for the account-tab screenshot (fake id, never sent to Razorpay; cancel button NOT clicked).
  await sql("insert into public.aj_rzp_subscriptions (id, user_id, plan, rzp_plan_id, status, paid_count, current_end, charge_at) values ('sub_SCREENSHOTDEMO', '" + uid + "', 'm199', 'plan_UD0RcE4LiebbFM', 'active', 1, now() + interval '30 days', now() + interval '30 days'); insert into public.aj_subscriptions (user_id, plan, email, started_at, expires_at, last_credit_at) values ('" + uid + "', 'm199', null, now(), now() + interval '30 days', now()) on conflict (user_id, plan) do update set expires_at = excluded.expires_at")
  await page.goto(BASE + '/ai-jothidar?tab=account', { waitUntil: 'networkidle' }); await page.waitForSelector('[data-testid=aj-cancel-sub]', { timeout: 20000 }).catch(() => null)
  const acc = await page.locator('main').innerText()
  ok('05 account tab cancel button', (await page.locator('[data-testid=aj-cancel-sub]').count()) >= 1 && acc.includes('சந்தாவை ரத்து செய்'), acc.slice(0, 200))
  await page.locator('[data-testid=aj-autosubs]').scrollIntoViewIfNeeded().catch(() => null); await shot('05-account-cancel-subscription-390.png')
  await shot('05b-account-full-390.png', true)
} catch (e) { ok('exception', false, String(e)) }
if (uid) console.log('CLEANUP', JSON.stringify(await sql("delete from auth.users where id = '" + uid + "'; select count(*) n from public.aj_rzp_subscriptions where user_id = '" + uid + "'")))
console.log('TEST_SUBSCRIPTIONS', JSON.stringify(createdSubs))
console.log('TOTAL', res.length, 'FAIL', res.filter((x) => !x.pass).length)
writeFileSync(OUT + '/shots-results.json', JSON.stringify({ at: new Date().toISOString(), createdSubs, res }, null, 1))
await b.close()

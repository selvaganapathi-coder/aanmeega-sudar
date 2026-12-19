// Full-application E2E against the PREVIEW deployment (real Supabase + real Gemini).
import { chromium } from 'playwright'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const BASE = process.argv[2] || 'https://feature-ai-jothidar.aanmeega-sudar.pages.dev'
const SHOTS = '/workspace/share/aanmeega-sudar/ai-jothidar-test'
mkdirSync(SHOTS, { recursive: true })
const envf = (f) => Object.fromEntries(readFileSync(f, 'utf8').split('\n').filter((l) => l.includes('=') && !l.startsWith('#')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim().replace(/^"|"$/g, '')]))
const ADMIN = envf('/workspace/secrets/aanmeega-admin-login.env')
const sql = async (q) => { const r = await fetch('https://api.supabase.com/v1/projects/wniriysjehrkypcodnuz/database/query', { method: 'POST', headers: { Authorization: 'Bearer ' + process.env.SUPABASE_ACCESS_TOKEN, 'Content-Type': 'application/json', 'User-Agent': 'aj-e2e/1.0' }, body: JSON.stringify({ query: q }) }); return r.json() }
const T0 = new Date().toISOString(); const results = []; const ok = (area, name, cond, info = '') => { results.push({ area, name, pass: !!cond, info: String(info).slice(0, 400) }); console.log((cond ? 'PASS ' : 'FAIL ') + area + ' | ' + name + (info ? ' -> ' + String(info).slice(0, 200) : '')) }
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const BAD = /\[ADDRESS\]|\[LEGAL NAME\]|SAMPLE|மாதிரி|[Ll]orem ipsum|\bundefined\b|\bNaN\b/
const pages = ['/', '/rasi-palan', '/rasi-palan/mesham', '/blog', '/blog/margazhi-masathin-sirappu-2026', '/videos', '/consultation', '/pricing', '/about', '/contact', '/terms', '/privacy', '/refund-policy', '/service-delivery', '/disclaimer', '/ai-jothidar']
for (const vp of [{ w: 390, h: 844, tag: 'mobile-390' }, { w: 1440, h: 900, tag: 'desktop-1440' }]) {
  const ctx = await b.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: vp.w < 500 ? 2 : 1, locale: 'ta-IN', acceptDownloads: true })
  const page = await ctx.newPage(); const errs = []
  page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()) })
  for (const p of pages) {
    errs.length = 0
    const r = await page.goto(BASE + p, { waitUntil: 'networkidle' }).catch((e) => null)
    await page.waitForTimeout(600)
    const st = r ? r.status() : 0
    const txt = await page.locator('main, body').first().innerText().catch(() => '')
    const sw = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth])
    const nf = /பக்கம் கிடைக்கவில்லை/.test(txt)
    const bad = (txt.match(BAD) || [])[0]
    ok('page ' + vp.tag, p, st === 200 && !nf && !bad && sw[0] <= sw[1] + 1 && errs.length === 0, 'status=' + st + ' notfound=' + nf + ' bad=' + (bad || '') + ' scrollW=' + sw.join('/') + ' errs=' + errs.slice(0, 2).join(' | '))
    const name = (p === '/' ? 'home' : p.slice(1).replace(/\//g, '-')) + '-' + vp.tag
    await page.screenshot({ path: SHOTS + '/' + name + '.png', fullPage: true })
  }
  // panchangam on home + redirect
  await page.goto(BASE + '/panchangam', { waitUntil: 'networkidle' })
  ok('panchangam ' + vp.tag, '/panchangam redirects to /#panchangam and shows today', page.url().endsWith('/#panchangam') && /திதி|நட்சத்திரம்/.test(await page.locator('body').innerText()), page.url())
  // rasi palan share buttons
  await page.goto(BASE + '/rasi-palan/mesham', { waitUntil: 'networkidle' })
  const nShare = await page.locator('[data-share]').count()
  ok('rasi palan ' + vp.tag, 'WhatsApp/Instagram/Facebook share buttons', nShare >= 3, 'buttons=' + nShare)
  if (vp.w > 1000) {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }).catch(() => null), page.locator('[data-share=instagram]').first().click()])
    if (dl) { const f = SHOTS + '/share-card-mesham.png'; await dl.saveAs(f) }
    ok('rasi palan ' + vp.tag, 'Instagram (desktop) downloads the image card', !!dl, dl ? dl.suggestedFilename() : 'no download')
    const [pop] = await Promise.all([ctx.waitForEvent('page', { timeout: 15000 }).catch(() => null), page.locator('[data-share=whatsapp]').first().click()])
    ok('rasi palan ' + vp.tag, 'WhatsApp (desktop) opens wa.me with site URL', !!pop && /wa\.me|whatsapp/.test(pop.url()) && /aanmeega-sudar/.test(decodeURIComponent(pop.url())), pop ? pop.url().slice(0, 140) : 'no popup')
    if (pop) await pop.close()
  }
  if (vp.w < 500) {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' })
    const small = await page.evaluate(() => [...document.querySelectorAll('footer.site ul a')].filter((a) => a.getBoundingClientRect().height < 40).length)
    ok('footer mobile', 'footer links >= 40px tall', small === 0, 'small=' + small)
    await page.goto(BASE + '/consultation', { waitUntil: 'networkidle' })
    const sel = await page.evaluate(() => { const s = document.querySelector('.inquiry-card select'); const f = document.querySelector('.inquiry-card'); return s && f ? [Math.round(s.getBoundingClientRect().right), Math.round(f.getBoundingClientRect().right)] : null })
    ok('consultation mobile', 'service select inside the form card', sel && sel[0] <= sel[1], JSON.stringify(sel))
  }
  const r404 = await page.goto(BASE + '/does-not-exist')
  ok('routing ' + vp.tag, 'unknown URL -> HTTP 404 + not-found page', r404.status() === 404 && /பக்கம் கிடைக்கவில்லை/.test(await page.locator('body').innerText()), 'status=' + r404.status())
  await ctx.close()
}

// ---------------- AI Jothidar customer flow (real Supabase + Gemini) ----------------
const cctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'ta-IN' })
const page = await cctx.newPage(); const cerrs = []
page.on('pageerror', (e) => cerrs.push(String(e))); page.on('dialog', (d) => d.accept())
let uid = null
try {
  await page.goto(BASE + '/ai-jothidar', { waitUntil: 'networkidle' })
  await page.waitForSelector('form.aj-form')
  ok('ai-jothidar', 'live Supabase mode (no sample banner)', await page.locator('.aj-sample').count() === 0)
  const formTxt = await page.locator('form.aj-form').innerText()
  ok('ai-jothidar', 'birth form shows no latitude/longitude/time zone fields (older clients)', await page.locator('form.aj-form input[type=number]').count() === 0 && !/அட்சரேகை|தீர்க்கரேகை|நேர மண்டலம்|\bLat\b|\bLon\b|UTC/.test(formTxt))
  await page.fill('input[name=name]', 'சோதனை Ranjani')
  await page.locator('input[name=gender][value=f]').check()
  await page.fill('input[name=date]', '1995-04-14'); await page.fill('input[name=time]', '06:30')
  await page.fill('input[name=place]', 'Chennai'); await page.waitForSelector('.aj-sugg button')
  ok('ai-jothidar', 'town suggestions show no coordinates', (await page.locator('.aj-sugg button').allInnerTexts()).every((t) => !/\d+\.\d+/.test(t)))
  await page.locator('.aj-sugg button').first().click()
  ok('ai-jothidar', 'picked town confirmed in plain words', /தேர்ந்தெடுத்த ஊர்.*சென்னை.*✓/s.test(await page.locator('[data-testid=aj-picked]').innerText().catch(() => '')))
  await page.click('form.aj-form button[type=submit]'); await page.waitForSelector('.aj-stats')
  const savedP = await page.evaluate(() => { const a = JSON.parse(localStorage.getItem('aj.profiles') || '[]'); return a[a.length - 1] })
  ok('ai-jothidar', 'saved birth place = Chennai list coordinates, tz 5.5', savedP && savedP.lat === 13.0878 && savedP.lon === 80.2785 && savedP.tz === 5.5 && savedP.place === 'Chennai, Tamil Nadu', JSON.stringify(savedP))
  ok('ai-jothidar', 'chart computed', (await page.locator('.aj-stats').innerText()).includes('லக்ன'))
  await page.screenshot({ path: SHOTS + '/ai-01-chart-mobile-390.png', fullPage: true })
  uid = await page.evaluate(() => { const v = localStorage.getItem('aj-customer-auth'); return v ? JSON.parse(v).user?.id : null })
  ok('ai-jothidar', 'anonymous Supabase session created', !!uid, uid ? 'uid ok' : 'none')
  await page.click('button.tab:has-text("கேள்வி-பதில்")'); await page.waitForSelector('[data-testid=aj-quota]')
  ok('free trial', 'new account shows இலவச கேள்விகள்: 2 மீதம்', (await page.locator('[data-testid=aj-quota]').innerText()).includes('இலவச கேள்விகள்: 2 மீதம்'), await page.locator('[data-testid=aj-quota]').innerText())
  await page.screenshot({ path: SHOTS + '/ai-01b-free-questions-mobile-390.png' })
  ok('ai-jothidar', 'AI disclaimer shown', /உத்தரவாதம் அல்ல/.test(await page.locator('[data-testid=aj-disclaimer]').innerText()))
  const freeQs = ['என் குழந்தைகளின் படிப்பு எப்படி இருக்கும்?', 'வீடு வாங்க யோகம் உண்டா?']
  for (let i = 0; i < 2; i++) {
    await page.fill('.aj-askform textarea', freeQs[i]); await page.click('.aj-askform button')
    await page.waitForFunction((n) => document.querySelectorAll('.aj-ans, .aj-plain').length >= n, i + 1, { timeout: 90000 })
    await page.waitForSelector('[data-testid=aj-quota]:has-text("' + (i === 0 ? 'இலவச கேள்விகள்: 1 மீதம்' : 'இலவச கேள்விகள் முடிந்தன') + '")', { timeout: 20000 }).catch(() => null)
    ok('free trial', 'free question ' + (i + 1) + ' answered without a plan', (await page.locator('.aj-ans, .aj-plain').count()) >= i + 1, await page.locator('[data-testid=aj-quota]').innerText())
  }
  const trialRows = await sql("select source from public.aj_questions where user_id = '" + uid + "' order by created_at")
  ok('free trial', '2 questions saved server-side as trial', trialRows.length === 2 && trialRows.every((r) => r.source === 'trial'), JSON.stringify(trialRows))
  await page.fill('.aj-askform textarea', 'எனக்கு எப்போது திருமணம் நடக்கும்?'); await page.click('.aj-askform button')
  const lim = await page.waitForSelector('[data-testid=aj-trial-over]', { timeout: 20000 }).catch(() => null)
  ok('free trial', '3rd question -> free questions over, plans shown with prices', !!lim && (await page.locator('[data-testid=aj-trial-over] .aj-trialplan').count()) === 4 && /₹\s*\d+/.test(await lim.textContent()), lim ? (await lim.textContent()).slice(0, 160) : 'none')
  if (lim) { await lim.scrollIntoViewIfNeeded(); await page.screenshot({ path: SHOTS + '/ai-01c-free-over-mobile-390.png' }) }
  await page.goto(BASE + '/ai-jothidar?tab=account', { waitUntil: 'networkidle' }); await page.waitForTimeout(1500)
  ok('free trial', 'account tab: இலவச கேள்விகள்: 0 / 2 மீதம்', (await page.locator('main').innerText()).includes('இலவச கேள்விகள்: 0 / 2 மீதம்'))
  // buy ₹199 plan + a ₹100 question (to reject)
  await page.click('button.tab:has-text("சந்தா திட்டங்கள்")'); await page.waitForSelector('.aj-plan')
  const cards = await page.locator('.aj-plan .price-tag').allInnerTexts()
  ok('plans', '4 plans ₹99/₹199/₹500/₹1,000', cards.length === 4 && /₹99/.test(cards[0]) && /₹1,000/.test(cards[3]), cards.join(' | ').replace(/\n/g, ' '))
  await page.screenshot({ path: SHOTS + '/ai-02-plans-mobile-390.png', fullPage: true })
  await page.locator('.aj-plan').nth(1).locator('button').click(); await page.waitForSelector('.aj-modal')
  ok('plans', 'payment sheet: automatic monthly subscription is the main button', await page.locator('.aj-modal [data-testid=aj-autopay]').isVisible() && /₹199\/மாதம்/.test(await page.locator('.aj-modal [data-testid=aj-autopay]').innerText()))
  ok('plans', "payment sheet keeps owner block with Razorpay 'selvaganapathi'", (await page.locator('.aj-modal [data-testid=owner-highlight]').innerText()).includes("'selvaganapathi'"))
  await page.screenshot({ path: SHOTS + '/ai-03-pay-sheet-mobile-390.png' })
  await page.click('.aj-modal [data-testid=aj-manual] summary')
  ok('plans', 'manual fallback: Razorpay link + WhatsApp, no UPI button', await page.locator('.aj-modal a[href*="razorpay.me"]').count() === 1 && await page.locator('.aj-modal a[href^="upi:"]').count() === 0)
  const utr1 = 'E2E199' + Date.now().toString().slice(-8), utr2 = 'E2EQ1' + Date.now().toString().slice(-8)
  await page.fill('.aj-modal input[name=utr]', utr1); await page.fill('.aj-modal input[name=phone]', '9000000001')
  await page.click('.aj-modal button[type=submit]'); await page.waitForSelector('.aj-modal >> text=சரிபார்ப்பில்', { timeout: 15000 }); await page.click('.aj-modal .btn-primary')
  await page.click('button.tab:has-text("சேவைகள்")'); await page.locator('.aj-menu .price-card').first().locator('button').click()
  await page.fill('.aj-modal input[name=utr]', utr2); await page.fill('.aj-modal input[name=phone]', '9000000001')
  await page.click('.aj-modal button[type=submit]'); await page.waitForSelector('.aj-modal >> text=சரிபார்ப்பில்', { timeout: 15000 }); await page.click('.aj-modal .btn-primary')
  const ord = await sql("select item_id, amount, status from public.aj_orders where user_id = '" + uid + "' order by created_at")
  ok('orders', '2 pending orders saved with server prices', ord.length === 2 && ord.every((o) => o.status === 'pending') && ord[0].amount === 199 && ord[1].amount === 100, JSON.stringify(ord))

  // ---------------- admin ----------------
  const actx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'ta-IN', acceptDownloads: true })
  const ap = await actx.newPage(); const aerrs = []; ap.on('pageerror', (e) => aerrs.push(String(e)))
  ap.on('dialog', (d) => d.accept(d.type() === 'prompt' ? 'E2E test: UTR not found' : undefined))
  await ap.goto(BASE + '/admin/login', { waitUntil: 'networkidle' })
  await ap.fill('input[type=email]', ADMIN.ADMIN_EMAIL); await ap.fill('input[type=password]', ADMIN.ADMIN_PASSWORD); await ap.click('button[type=submit]')
  await ap.waitForURL(/\/admin\/?$/, { timeout: 20000 }).catch(() => null)
  ok('admin', 'login with the new admin account', /\/admin\/?$/.test(ap.url()), ap.url())
  await ap.screenshot({ path: SHOTS + '/admin-dashboard-desktop-1440.png', fullPage: true })
  for (const a of ['rasi-palan', 'panchangam', 'blogs', 'blogs/new', 'videos', 'consultation', 'inquiries', 'settings']) {
    await ap.goto(BASE + '/admin/' + a, { waitUntil: 'networkidle' }); await ap.waitForTimeout(500)
    const t = await ap.locator('body').innerText()
    ok('admin pages', '/admin/' + a + ' loads', !/\/login/.test(ap.url()) && t.length > 50 && !/error|பிழை/i.test(t.slice(0, 300)), ap.url())
  }
  await ap.goto(BASE + '/admin/ai-jothidar', { waitUntil: 'networkidle' })
  await ap.waitForSelector('[data-testid=aj-order]', { timeout: 20000 })
  const mine = (n) => ap.locator('[data-testid=aj-order]', { hasText: n })
  ok('admin AI', 'pending orders list shows both test orders', await mine(utr1).count() === 1 && await mine(utr2).count() === 1)
  await ap.screenshot({ path: SHOTS + '/admin-ai-orders-desktop-1440.png', fullPage: true })
  await mine(utr1).locator('button:has-text("Approve")').click(); await ap.waitForTimeout(2500)
  await mine(utr2).locator('button:has-text("Reject")').click(); await ap.waitForTimeout(2500)
  const ord2 = await sql("select o.status, o.reject_reason, (select count(*) from public.aj_subscriptions s where s.user_id = o.user_id and s.plan = 'm199') subs from public.aj_orders o where o.user_id = '" + uid + "' order by o.created_at")
  ok('admin AI', 'approve -> m199 subscription; reject -> rejected with reason', ord2[0]?.status === 'approved' && Number(ord2[0].subs) === 1 && ord2[1]?.status === 'rejected' && /E2E/.test(ord2[1].reject_reason || ''), JSON.stringify(ord2))
  await ap.locator('button:has-text("Approved")').first().click(); await ap.waitForTimeout(1500)
  if (await mine(utr1).count()) { await mine(utr1).locator('button:has-text("Delivered")').click(); await ap.waitForTimeout(2000) }
  ok('admin AI', 'mark delivered', (await sql("select delivered from public.aj_orders where user_id = '" + uid + "' and status = 'approved'"))[0]?.delivered === true)
  await ap.selectOption('.admin-head select', 'subs'); await ap.waitForSelector('.admin-row:has-text("தினம் 3 கேள்விகள்")', { timeout: 20000 }).catch(() => null)
  ok('admin AI', 'subscribers view lists the new subscriber', /3 questions a day: [1-9]/.test(await ap.locator('body').innerText()) && (await ap.locator('body').innerText()).includes('தினம் 3 கேள்விகள்'))
  await ap.selectOption('.admin-head select', 'plans'); await ap.waitForSelector('[data-testid=aj-plan-edit]')
  ok('admin AI', 'plans editor shows 4 plans', await ap.locator('[data-testid=aj-plan-edit]').count() === 4)
  await ap.screenshot({ path: SHOTS + '/admin-ai-plans-desktop-1440.png', fullPage: true })
  const before = (await sql("select updated_at from public.aj_config where key='plans'"))[0]?.updated_at
  await ap.locator('button:has-text("Save plans")').click(); await ap.waitForTimeout(2500)
  const after = await sql("select updated_at, value->'plans'->0->>'price' p99, jsonb_array_length(value->'plans') n from public.aj_config where key='plans'")
  ok('admin AI', 'save plans (unchanged) writes config', after[0]?.updated_at !== before && after[0]?.p99 === '99' && after[0]?.n === 4, JSON.stringify(after))

  // ---------------- customer: 3 real Gemini questions ----------------
  await page.goto(BASE + '/ai-jothidar?tab=ask', { waitUntil: 'networkidle' })
  await page.waitForSelector('[data-testid=aj-quota]:has-text("3/3")', { timeout: 20000 })
  ok('ai-jothidar gating', 'after approval quota shows 3/3', true)
  const qs = ['எனக்கு எப்போது திருமணம் நடக்கும்?', 'அரசு வேலை கிடைக்க வாய்ப்பு உண்டா?', 'சொந்தமாக தொழில் தொடங்க இது நல்ல காலமா?']
  await page.waitForTimeout(1500); const base = await page.locator('.aj-ans, .aj-plain').count()
  for (let i = 0; i < 3; i++) {
    await page.fill('.aj-askform textarea', qs[i]); await page.click('.aj-askform button')
    await page.waitForFunction((n) => document.querySelectorAll('.aj-ans, .aj-plain').length >= n, base + i + 1, { timeout: 90000 })
  }
  const answers = (await page.locator('.aj-ans, .aj-plain').allInnerTexts()).slice(base)
  const rows = await sql("select question, engine, ai_used, source, left(answer_text, 600) a from public.aj_questions where user_id = '" + uid + "' order by created_at")
  writeFileSync(SHOTS + '/gemini-answers.json', JSON.stringify(rows, null, 1))
  for (let i = 0; i < 3; i++) {
    const r = rows.find((x) => x.question === qs[i]) || {}
    const tamil = (answers[i] || '').match(/[\u0B80-\u0BFF]/g)?.length || 0
    ok('Gemini', 'Q' + (i + 1) + ' "' + qs[i] + '" answered by Gemini in Tamil', r.engine === 'ai' && r.ai_used === true && tamil > 200 && /பரிகார/.test(answers[i] || ''), 'engine=' + r.engine + ' tamilChars=' + tamil)
  }
  await page.locator('.aj-ans').first().screenshot({ path: SHOTS + '/ai-04-gemini-answer-mobile-390.png' })
  await page.screenshot({ path: SHOTS + '/ai-05-ask-thread-mobile-390.png', fullPage: true })
  ok('ai-jothidar gating', 'quota 0/3 after 3 questions', (await page.locator('[data-testid=aj-quota]').innerText()).includes('0/3'))
  await page.fill('.aj-askform textarea', 'இன்னொரு கேள்வி?'); await page.click('.aj-askform button')
  ok('ai-jothidar gating', '4th question blocked (daily limit)', !!(await page.waitForSelector('.aj-limit', { timeout: 20000 }).catch(() => null)))
  // admin sees + re-answers a question
  await ap.goto(BASE + '/admin/ai-jothidar', { waitUntil: 'networkidle' })
  await ap.selectOption('.admin-head select', 'questions'); await ap.waitForTimeout(2500)
  ok('admin AI', 'questions view shows the Gemini answers', (await ap.locator('body').innerText()).includes(qs[0]))
  await ap.screenshot({ path: SHOTS + '/admin-ai-questions-desktop-1440.png', fullPage: false })
  ok('admin', 'no admin page errors', aerrs.length === 0, aerrs.slice(0, 2).join(' | '))
  // desktop look of the AI page
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto(BASE + '/ai-jothidar?tab=ask', { waitUntil: 'networkidle' }); await page.waitForTimeout(1500)
  await page.screenshot({ path: SHOTS + '/ai-06-ask-desktop-1440.png', fullPage: false })
  await actx.close()
} catch (e) { ok('exception', 'flow', false, String(e).slice(0, 500)); await page.screenshot({ path: SHOTS + '/99-error.png', fullPage: true }).catch(() => {}) }
ok('ai-jothidar', 'no customer page errors', cerrs.length === 0, cerrs.slice(0, 3).join(' | '))
writeFileSync(SHOTS + '/e2e-results.json', JSON.stringify({ base: BASE, at: new Date().toISOString(), results }, null, 1))
console.log('CLEANUP', JSON.stringify(await sql("delete from public.aj_answers where user_id in (select id from auth.users where is_anonymous and created_at >= '" + T0 + "'); delete from auth.users where is_anonymous and created_at >= '" + T0 + "' returning id")).length, 'anonymous test users removed')
console.log('TOTAL', results.length, 'FAIL', results.filter((r) => !r.pass).length)
await b.close()

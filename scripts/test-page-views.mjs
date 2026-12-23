// Unit tests for unique visitor counting and visit exclusion.
import {
  applyLocalPageView,
  emptyStore,
  isAutomatedBrowser,
  isBotUserAgent,
  isProductionHost,
  isTrackablePath,
  isValidVisitorId,
  recordPageViewArgs,
  shouldSkipTracking,
  summarizeStore,
} from '../src/lib/pageViewLogic.ts'

const results = []
const ok = (name, cond, info = '') => {
  results.push({ name, pass: !!cond, info: String(info) })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (info ? ' -> ' + info : ''))
}

const A = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'
const B = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'
const today = '2026-12-23'

ok('production hosts are counted', isProductionHost('aanmeegasudar.in') && isProductionHost('www.aanmeegasudar.in') && isProductionHost('aanmeega-sudar.pages.dev'))
ok('localhost is not a production host', !isProductionHost('localhost') && !isProductionHost('127.0.0.1'))
ok('preview pages.dev hosts are excluded', !isProductionHost('abc123.aanmeega-sudar.pages.dev') && !isProductionHost('preview.pages.dev'))

ok('plain chrome is not a bot', !isBotUserAgent('Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/120.0.0.0 Mobile Safari/537.36'))
ok('googlebot is a bot', isBotUserAgent('Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'))
ok('HeadlessChrome is a bot', isBotUserAgent('Mozilla/5.0 HeadlessChrome/120.0.0.0'))
ok('Lighthouse is a bot', isBotUserAgent('Mozilla/5.0 Chrome-Lighthouse'))
ok('Playwright is a bot', isBotUserAgent('Mozilla/5.0 Playwright'))
ok('webdriver is automated', isAutomatedBrowser({ webdriver: true, userAgent: 'Mozilla/5.0 Chrome/120.0.0.0' }))
ok('empty user agent is treated as automated', isAutomatedBrowser({ userAgent: '' }))

ok('uuid v4 is accepted', isValidVisitorId(A))
ok('short or non-v4 ids are rejected', !isValidVisitorId('abc') && !isValidVisitorId('aaaaaaaa-aaaa-1aaa-8aaa-aaaaaaaaaaaa') && !isValidVisitorId(''))

ok('home and rasi pages are trackable', isTrackablePath('/') && isTrackablePath('/rasi-palan/mesham') && isTrackablePath('/blog/sample-article-temple'))
ok('admin and junk paths are rejected', !isTrackablePath('/admin') && !isTrackablePath('/admin/page-views') && !isTrackablePath('/not-a-page') && !isTrackablePath('rasi-palan'))

const base = {
  hostname: 'aanmeegasudar.in',
  pathname: '/',
  webdriver: false,
  userAgent: 'Mozilla/5.0 (Linux; Android 14) Chrome/120.0.0.0 Mobile Safari/537.36',
}
ok('a normal public visit is counted', !shouldSkipTracking(base))
ok('admin pages are skipped', shouldSkipTracking({ ...base, pathname: '/admin/page-views' }))
ok('admin pages stay skipped in the test harness', shouldSkipTracking({ ...base, pathname: '/admin', allowTestHarness: true }))
ok('localhost visits are skipped', shouldSkipTracking({ ...base, hostname: 'localhost' }))
ok('preview hosts are skipped', shouldSkipTracking({ ...base, hostname: 'feat.aanmeega-sudar.pages.dev' }))
ok('admin device is skipped', shouldSkipTracking({ ...base, adminDevice: true }))
ok('opt-out toggle is skipped', shouldSkipTracking({ ...base, excludeDevice: true }))
ok('signed-in admin is skipped', shouldSkipTracking({ ...base, signedInAdmin: true }))
ok('headless visits are skipped', shouldSkipTracking({ ...base, userAgent: 'HeadlessChrome' }))
ok('webdriver visits are skipped', shouldSkipTracking({ ...base, webdriver: true }))

let store = emptyStore()
store = applyLocalPageView(store, { date: today, path: '/', lang: 'ta', visitorId: A })
store = applyLocalPageView(store, { date: today, path: '/', lang: 'ta', visitorId: A })
store = applyLocalPageView(store, { date: today, path: '/', lang: 'en', visitorId: A })
let sum = summarizeStore(store, 'today', today)
ok('repeat visits raise total views only', sum.views === 3 && sum.unique === 1, `views=${sum.views} unique=${sum.unique}`)
ok('same visitor is unique once per page per day', sum.byPath[0]?.path === '/' && sum.byPath[0]?.unique === 1, JSON.stringify(sum.byPath))

store = applyLocalPageView(store, { date: today, path: '/pricing', lang: 'ta', visitorId: A })
store = applyLocalPageView(store, { date: today, path: '/', lang: 'ta', visitorId: B })
sum = summarizeStore(store, 'today', today)
ok('two visitors count as two unique site-wide', sum.unique === 2 && sum.views === 5, `unique=${sum.unique} views=${sum.views}`)
ok('per-page table sorts by unique visitors', sum.byPath[0].path === '/' && sum.byPath[0].unique === 2 && sum.byPath[1].path === '/pricing', JSON.stringify(sum.byPath))

store = applyLocalPageView(store, { date: '2026-12-22', path: '/', lang: 'ta', visitorId: A })
sum = summarizeStore(store, '7d', today)
ok('range unique counts a returning visitor once', sum.unique === 2, `unique=${sum.unique}`)
ok('daily trend keeps each day', sum.daily.length === 2 && sum.daily[0].date === '2026-12-22' && sum.daily[1].unique === 2, JSON.stringify(sum.daily))

const beforeBad = summarizeStore(store, 'all', today)
store = applyLocalPageView(store, { date: today, path: '/admin', lang: 'ta', visitorId: A })
store = applyLocalPageView(store, { date: today, path: '/', lang: 'ta', visitorId: 'not-a-uuid' })
store = applyLocalPageView(store, { date: today, path: '/nope', lang: 'ta', visitorId: B })
const afterBad = summarizeStore(store, 'all', today)
ok('invalid path or visitor id does not change counts', beforeBad.views === afterBad.views && beforeBad.unique === afterBad.unique)

const fallbackArgs = recordPageViewArgs('/en/blog/sample-article-pooja', 'en', A)
ok('fallback article uses the unique-count RPC payload', fallbackArgs.p_path === '/blog/sample-article-pooja' && fallbackArgs.p_lang === 'en' && fallbackArgs.p_visitor_id === A, JSON.stringify(fallbackArgs))
const hindiFallback = recordPageViewArgs('/hi/blog/sample-article-pooja', 'hi', B)
ok('Hindi fallback article uses the unique-count RPC payload', hindiFallback.p_path === '/blog/sample-article-pooja' && hindiFallback.p_visitor_id === B, JSON.stringify(hindiFallback))
ok('fallback payload is not the old two-argument signature', 'p_visitor_id' in fallbackArgs && Object.keys(fallbackArgs).length === 3)

const fails = results.filter((r) => !r.pass)
console.log(`\n${results.length - fails.length}/${results.length} passed`)
if (fails.length) process.exit(1)

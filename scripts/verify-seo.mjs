// Verify prerendered HTML, sitemap and robots after a production build.
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const origin = 'https://aanmeegasudar.in'
const fail = []
const ok = (cond, msg) => { if (!cond) fail.push(msg); else console.log('PASS', msg) }

const robots = readFileSync(join(dist, 'robots.txt'), 'utf8')
ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'robots.txt points to aanmeegasudar.in sitemap')
ok(!/Disallow: \/\s*$/m.test(robots) || process.env.VITE_NOINDEX === '1', 'production robots allow crawling')

const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8')
ok(sitemap.includes(origin), 'sitemap uses aanmeegasudar.in')
ok(sitemap.includes('hreflang="hi-IN"') && sitemap.includes('hreflang="x-default"'), 'sitemap has hreflang alternates')
ok(!sitemap.includes('pages.dev'), 'sitemap has no pages.dev URLs')

const samples = [
  ['index.html', 'ta'],
  ['jathagam.html', 'ta'],
  ['rasi-palan.html', 'ta'],
  ['rasi-palan/mesham.html', 'ta'],
  ['hi.html', 'hi'],
  ['hi/jathagam.html', 'hi'],
  ['en/rasi-palan.html', 'en'],
  ['te/pricing.html', 'te'],
  ['guru-peyarchi-2027.html', 'ta'],
  ['guru-peyarchi-2027/mesham.html', 'ta'],
  ['rahu-ketu-peyarchi-2026-2028.html', 'ta'],
  ['sani-peyarchi-2027-2028.html', 'ta'],
  ['aanmeegam.html', 'ta'],
  ['hi/guru-peyarchi-2027.html', 'hi'],
  ['te/aanmeegam.html', 'te'],
]
for (const [file, lang] of samples) {
  const p = join(dist, file)
  ok(existsSync(p), `${file} exists`)
  if (!existsSync(p)) continue
  const html = readFileSync(p, 'utf8')
  ok(/<title>[^<]{8,}<\/title>/.test(html), `${file} has title`)
  ok(/<meta name="description" content="[^"]{20,}"/.test(html), `${file} has description`)
  ok(html.includes(`rel="canonical"`) && html.includes(origin), `${file} has canonical on custom domain`)
  ok(html.includes('hreflang="ta-IN"') && html.includes('hreflang="gu-IN"'), `${file} has hreflang`)
  ok(html.includes('application/ld+json'), `${file} has JSON-LD`)
  ok(/<h1[\s>]/.test(html), `${file} has h1`)
  ok(html.includes('Mokshitha Jothidam') && html.includes('Selvaganapathi'), `${file} highlights brand and owner`)
  ok(!html.includes('127.0.0.1:4179') && !html.includes('localhost:4179'), `${file} has no prerender host URLs`)
  ok(html.includes(`lang="${lang === 'ta' ? 'ta' : lang}`) || html.includes(`lang="${lang}-IN"`), `${file} sets html lang`)
  if (process.env.VITE_NOINDEX !== '1') ok(!html.includes('noindex'), `${file} is indexable in production`)
}

// Sample-article checks apply to sample-content builds (CI). Production builds list the real
// published posts from Supabase instead, so check those blog URLs instead of the sample slugs.
const sampleBuild = sitemap.includes(`${origin}/blog/sample-article-temple`) || existsSync(join(dist, 'blog/sample-article-temple.html'))
if (sampleBuild) {
  ok(sitemap.includes(`${origin}/blog/sample-article-temple`), 'sitemap includes Tamil temple article')
  ok(sitemap.includes(`${origin}/en/blog/sample-article-temple`), 'sitemap includes English temple article')
  ok(!sitemap.includes(`${origin}/hi/blog/sample-article-temple`), 'sitemap omits missing Hindi temple article')
  ok(sitemap.includes(`${origin}/blog/sample-article-pooja`), 'sitemap includes Tamil-only pooja article')
  ok(!sitemap.includes(`${origin}/en/blog/sample-article-pooja`), 'sitemap omits fallback English pooja URL')

  const fallbackArticle = join(dist, 'en/blog/sample-article-pooja.html')
  ok(existsSync(fallbackArticle), 'fallback English pooja URL is prerendered')
  if (existsSync(fallbackArticle)) {
    const html = readFileSync(fallbackArticle, 'utf8')
    ok(html.includes('noindex'), 'fallback English pooja URL is noindex')
    ok(html.includes(`rel="canonical" href="${origin}/blog/sample-article-pooja"`), 'fallback English pooja canonical points to Tamil')
    ok(!html.includes('Page not found'), 'fallback English pooja title is the article, not 404')
    ok(html.includes('lang="ta-IN"') || html.includes('lang="ta"'), 'fallback English pooja html lang is Tamil')
  }
  ok(existsSync(join(dist, 'hi/blog/sample-article-temple.html')), 'missing Hindi temple URL is prerendered as fallback')
  if (existsSync(join(dist, 'hi/blog/sample-article-temple.html'))) {
    const html = readFileSync(join(dist, 'hi/blog/sample-article-temple.html'), 'utf8')
    ok(html.includes('noindex'), 'Hindi temple fallback is noindex')
    ok(html.includes(`rel="canonical" href="${origin}/blog/sample-article-temple"`), 'Hindi temple fallback canonical points to Tamil')
  }

  const enArticle = join(dist, 'en/blog/sample-article-temple.html')
  ok(existsSync(enArticle), 'English temple article is prerendered')
  if (existsSync(enArticle)) {
    const html = readFileSync(enArticle, 'utf8')
    ok(html.includes('hreflang="ta-IN"') && html.includes('hreflang="en-IN"'), 'English article hreflang includes Tamil and English')
    ok(!html.includes('rel="alternate" hreflang="hi-IN"'), 'English article hreflang omits missing Hindi')
    ok(html.includes('hreflang="x-default"'), 'English article has x-default')
    ok(html.includes('lang="en-IN"') || html.includes('lang="en"'), 'English article sets html lang')
    ok(html.includes('"inLanguage":"en-IN"') || html.includes('"inLanguage":"en"'), 'English article JSON-LD uses English inLanguage')
  }
} else {
  const blogLocs = [...sitemap.matchAll(/<loc>([^<]+\/blog\/[^<]+)<\/loc>/g)].map((m) => m[1])
  ok(blogLocs.length > 0, 'production sitemap includes published blog articles')
  ok(blogLocs.every((u) => u.startsWith(`${origin}/`)), 'production blog URLs use aanmeegasudar.in')
  for (const u of blogLocs) {
    const path = u.slice(origin.length)
    const file = join(dist, `${path.slice(1)}.html`)
    ok(existsSync(file), `sitemap blog URL ${path} is prerendered`)
    if (!existsSync(file)) continue
    const html = readFileSync(file, 'utf8')
    ok(html.includes(`rel="canonical" href="${u}"`), `${path} canonical is itself`)
    ok(!html.includes('noindex'), `${path} is indexable`)
    ok(/<h1[\s>]/.test(html), `${path} has h1`)
  }
  console.log(`production content build: checked ${blogLocs.length} blog article URLs`)
}

ok(existsSync(join(dist, '404.html')), '404.html exists')
const admin = readFileSync(join(dist, 'admin.html'), 'utf8')
ok(admin.includes('noindex'), 'admin is noindex')

if (fail.length) {
  console.error('FAILED:\n' + fail.join('\n'))
  process.exit(1)
}
console.log('verify-seo: all checks passed')

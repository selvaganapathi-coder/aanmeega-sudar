// Unit checks for blog language fallback, noindex/canonical, sitemap and hreflang.
import { sampleBlogPosts } from '../src/content/sampleData.ts'
import { isLangPublic, resolveBlogPost } from '../src/content/blogI18n.ts'
import { articleHreflangLinks, articleSeoDecision, articleSitemapLangs } from '../src/seo/blogSeo.ts'
import { localizedFallbackRoutes, localizedPostRoutes, samplePosts } from '../src/seo/routes.ts'
import { hreflangLinks } from '../src/seo/pages.ts'
import { blogAuthor, blogCategory, blogDate, blogReadTime, displayLangForPost } from '../src/i18n/blogDisplay.ts'

const fail = []
const ok = (cond, msg) => { if (!cond) fail.push(msg); else console.log('PASS', msg) }

const posts = sampleBlogPosts('2026-12-23')
const temple = posts.find((p) => p.slug === 'sample-article-temple')
const pooja = posts.find((p) => p.slug === 'sample-article-pooja')
ok(!!temple && !!pooja, 'sample posts include temple and pooja articles')

const enTemple = resolveBlogPost(temple, 'en')
ok(!enTemple.fallback && enTemple.contentLang === 'en', 'English temple article uses the English version')
ok(enTemple.title.includes('temple lamps'), 'English temple article shows the English title')
ok(isLangPublic(temple, 'en') && isLangPublic(temple, 'ta'), 'temple article is public in Tamil and English')

const hiTemple = resolveBlogPost(temple, 'hi')
ok(hiTemple.fallback && hiTemple.contentLang === 'ta', 'Hindi temple URL falls back to Tamil')
ok(hiTemple.title === temple.translations.ta.title, 'fallback keeps the Tamil title')

const enPooja = resolveBlogPost(pooja, 'en')
ok(enPooja.fallback && enPooja.contentLang === 'ta', 'English pooja URL falls back to Tamil')
ok(!isLangPublic(pooja, 'en'), 'pooja article has no public English version')

const fallbackSeo = articleSeoDecision({ pageLang: 'en', slug: 'sample-article-pooja', availableLangs: ['ta'], fallback: true })
ok(fallbackSeo.noindex === true, 'fallback article is noindex')
ok(fallbackSeo.canonicalPath === '/blog/sample-article-pooja', 'fallback canonical points to the Tamil URL')
ok(fallbackSeo.contentLang === 'ta', 'fallback html/content language is Tamil')
ok(fallbackSeo.hreflangLangs.join(',') === 'ta', 'fallback hreflang lists only existing languages')

const nativeSeo = articleSeoDecision({ pageLang: 'en', slug: 'sample-article-temple', availableLangs: ['ta', 'en'], fallback: false })
ok(nativeSeo.noindex === false, 'translated article stays indexable')
ok(nativeSeo.canonicalPath === '/en/blog/sample-article-temple', 'translated article canonical stays on the English URL')
ok(nativeSeo.hreflangLangs.includes('ta') && nativeSeo.hreflangLangs.includes('en'), 'translated article hreflang includes Tamil and English')

const origin = 'https://aanmeegasudar.in'
const articleAlts = articleHreflangLinks('sample-article-temple', origin, ['ta', 'en'])
ok(articleAlts.some((a) => a.hreflang === 'ta-IN' && a.href === `${origin}/blog/sample-article-temple`), 'article hreflang includes Tamil URL')
ok(articleAlts.some((a) => a.hreflang === 'en-IN' && a.href === `${origin}/en/blog/sample-article-temple`), 'article hreflang includes English URL')
ok(articleAlts.some((a) => a.hreflang === 'x-default' && a.href === `${origin}/blog/sample-article-temple`), 'article x-default points to Tamil')
ok(!articleAlts.some((a) => a.hreflang === 'hi-IN'), 'article hreflang omits missing Hindi')

const staticAlts = hreflangLinks('/blog', origin)
ok(staticAlts.some((a) => a.hreflang === 'hi-IN') && staticAlts.some((a) => a.hreflang === 'gu-IN'), 'blog list pages keep 9-language hreflang')

const routes = localizedPostRoutes(samplePosts())
const paths = routes.map((r) => r.path)
ok(paths.includes('/blog/sample-article-temple') && paths.includes('/en/blog/sample-article-temple'), 'sitemap routes include Tamil and English temple URLs')
ok(!paths.includes('/hi/blog/sample-article-temple'), 'sitemap routes omit missing Hindi temple URL')
ok(paths.includes('/blog/sample-article-pooja') && !paths.includes('/en/blog/sample-article-pooja'), 'sitemap routes omit fallback English pooja URL')
const fallbacks = localizedFallbackRoutes(samplePosts())
const fallbackPaths = fallbacks.map((r) => r.path)
ok(fallbackPaths.includes('/en/blog/sample-article-pooja'), 'fallback prerender list includes English pooja URL')
ok(fallbackPaths.includes('/hi/blog/sample-article-temple'), 'fallback prerender list includes Hindi temple URL')
ok(!fallbackPaths.includes('/en/blog/sample-article-temple'), 'fallback prerender list skips existing English temple URL')
ok(fallbacks.every((r) => r.noindex && r.canonicalPath?.startsWith('/blog/')), 'fallback routes are noindex with Tamil canonical')
ok(articleSitemapLangs(['ta', 'en']).join(',') === 'ta,en', 'sitemap langs keep published versions only')
ok(routes.filter((r) => r.path === '/en/blog/sample-article-temple')[0]?.contentLang === 'en', 'English prerender route uses English inLanguage')
ok(routes.every((r) => r.hreflangLangs?.includes('ta')), 'every article route keeps Tamil in hreflang')

ok(displayLangForPost('en', false, 'en') === 'en', 'translated article byline uses English')
ok(displayLangForPost('en', true, 'ta') === 'ta', 'fallback article byline stays Tamil')
ok(displayLangForPost('ta', false, 'ta') === 'ta', 'Tamil article byline stays Tamil')
ok(blogAuthor('en') === 'Mokshitha Jothidam', 'English byline uses the English business name')
ok(blogAuthor('ta') === 'மோக்ஷிதா ஜோதிடம்', 'Tamil byline keeps the Tamil business name')
ok(blogDate('2026-12-23', 'en').includes('December'), 'English date uses Intl month names')
ok(/டிசம்பர்/.test(blogDate('2026-12-23', 'ta')), 'Tamil date stays in Tamil')
ok(blogReadTime(3, 'en') === '3 min', 'English read time uses min')
ok(blogReadTime(3, 'ta').includes('நிமிடம்'), 'Tamil read time uses நிமிடம்')
ok(blogCategory('கட்டுரை', 'en', 'Articles') === 'Article', 'English category is localized')
ok(blogCategory('கட்டுரை', 'ta', 'கட்டுரைகள்') === 'கட்டுரை', 'Tamil category stays Tamil')

if (fail.length) {
  console.error('FAILED:\n' + fail.join('\n'))
  process.exit(1)
}
console.log('verify-blog-i18n: all checks passed')

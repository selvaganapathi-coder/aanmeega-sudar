// Post-build: writes per-route HTML shells with localized title, description, canonical,
// hreflang, Open Graph, Twitter and JSON-LD. Then prerender.mjs fills in visible body HTML.
// Production origin defaults to https://aanmeegasudar.in. Preview builds (VITE_NOINDEX=1)
// and any pages.dev origin stay noindex. Admin is always noindex.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { localizedFallbackRoutes, localizedPostRoutes, samplePosts, staticRoutes } from '../src/seo/routes.ts'
import { hreflangLinks } from '../src/seo/pages.ts'
import { jsonLdFor } from '../src/seo/jsonld.ts'
import { SITE } from '../src/config/site.ts'
import { LANG_INFO } from '../src/i18n/languages.ts'
import { stripLangPrefix } from '../src/i18n/paths.ts'
import { googleFontHref } from '../src/i18n/fonts.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

function loadEnv() {
  const env = { ...process.env }
  for (const f of ['.env', '.env.production', '.env.local', '.env.production.local']) {
    const p = join(root, f)
    if (!existsSync(p)) continue
    for (const line of readFileSync(p, 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
      if (m && env[m[1]] === undefined) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
    }
  }
  return env
}
const env = loadEnv()
const ORIGIN = (env.VITE_SITE_URL || SITE.siteUrl).replace(/\/$/, '')
const NOINDEX = env.VITE_NOINDEX === '1' || /\.pages\.dev$/i.test(new URL(ORIGIN).hostname)
const VERIFY = env.VITE_GOOGLE_SITE_VERIFICATION || ''
const abs = (p) => (/^https?:/.test(p) ? p : ORIGIN + p)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

async function supabasePosts() {
  const url = env.VITE_SUPABASE_URL, key = env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) return null
  const headers = { apikey: key, Authorization: `Bearer ${key}` }
  const pub = (p) => { if (!p) return '/og-default.jpg'; if (/^https?:/.test(p)) return p; if (p.startsWith('/')) return p; return `${url}/storage/v1/object/public/images/${p}` }
  const published = `published_at=not.is.null&published_at=lte.${new Date().toISOString()}`
  try {
    let res = await fetch(`${url}/rest/v1/posts?select=slug,title_ta,excerpt,seo_title,seo_description,cover_image,og_image,published_at,updated_at,post_translations(lang,title,excerpt,seo_title,seo_description,published)&${published}`, { headers })
    if (!res.ok) {
      res = await fetch(`${url}/rest/v1/posts?select=slug,title_ta,excerpt,seo_title,seo_description,cover_image,og_image,published_at,updated_at&${published}`, { headers })
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const rows = await res.json()
    return rows.map((r) => {
      const translations = Array.isArray(r.post_translations) ? r.post_translations.filter((t) => t.published && t.title) : []
      const langs = translations.length ? [...new Set(translations.map((t) => t.lang))] : ['ta']
      if (!langs.includes('ta')) langs.unshift('ta')
      const byLang = {}
      for (const t of translations) byLang[t.lang] = { title: t.seo_title || t.title, excerpt: t.seo_description || t.excerpt || '' }
      if (!byLang.ta) byLang.ta = { title: r.seo_title || r.title_ta, excerpt: r.seo_description || r.excerpt || '' }
      return { slug: r.slug, title: byLang.ta.title, excerpt: byLang.ta.excerpt, image: pub(r.og_image || r.cover_image), langs, byLang, publishedAt: r.published_at, updatedAt: r.updated_at || r.published_at }
    })
  } catch (e) {
    console.warn('postbuild: could not fetch posts from Supabase, sitemap lists static routes only:', e.message)
    return []
  }
}

const template = readFileSync(join(dist, 'index.html'), 'utf8')

function render(meta) {
  let html = template
  const lang = meta.lang || 'ta'
  const contentLang = meta.contentLang || lang
  const info = LANG_INFO[contentLang]
  const bare = stripLangPrefix(meta.path).path
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${info.html}"`)
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
  html = html.replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(meta.description)}" />`)
  html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(meta.title)}" />`)
  html = html.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(meta.description)}" />`)
  html = html.replace(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${meta.type || 'website'}" />`)
  html = html.replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${info.og}" />`)
  const extras = []
  extras.push(`<meta property="og:image" content="${esc(abs(meta.image))}" />`)
  const canonical = meta.canonicalPath || meta.path
  extras.push(`<meta property="og:url" content="${esc(abs(canonical))}" />`)
  extras.push(`<meta property="og:image:alt" content="${esc(meta.title)}" />`)
  extras.push(`<link rel="canonical" href="${esc(abs(canonical))}" />`)
  for (const alt of hreflangLinks(bare, ORIGIN, meta.hreflangLangs)) extras.push(`<link rel="alternate" hreflang="${alt.hreflang}" href="${esc(alt.href)}" />`)
  extras.push(`<meta name="twitter:card" content="summary_large_image" />`)
  extras.push(`<meta name="twitter:title" content="${esc(meta.title)}" />`)
  extras.push(`<meta name="twitter:description" content="${esc(meta.description)}" />`)
  extras.push(`<meta name="twitter:image" content="${esc(abs(meta.image))}" />`)
  if (VERIFY) extras.push(`<meta name="google-site-verification" content="${esc(VERIFY)}" />`)
  const font = googleFontHref(lang)
  if (font) extras.push(`<link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /><link rel="stylesheet" href="${esc(font)}" />`)
  for (const block of jsonLdFor(ORIGIN, meta)) extras.push(`<script type="application/ld+json" data-seo-jsonld="1">${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`)
  html = html.replace(/<meta property="og:image" content="[^"]*" \/>/, extras.join('\n    '))
  html = html.replace('<!--robots-->', NOINDEX || meta.noindex ? '<meta name="robots" content="noindex, nofollow" />' : '<meta name="robots" content="index, follow" />')
  html = html.replace('<div id="root"></div>', `<div id="root"><main><h1>${esc(meta.h1 || meta.title)}</h1><p>${esc(meta.description)}</p><p>${esc(SITE.brandEn)} · ${esc(SITE.businessName)} · Owner: ${esc(SITE.ownerName)}</p></main></div>`)
  return html
}

function write(path, html) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, `${path.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  if (path !== '/' && !path.endsWith('.html')) {
    const dirIndex = join(dist, path.slice(1), 'index.html')
    mkdirSync(dirname(dirIndex), { recursive: true })
    writeFileSync(dirIndex, html)
  }
}

const routes = staticRoutes()
const posts = (await supabasePosts()) ?? samplePosts().map((p) => ({ ...p, image: p.image.replace(/\.webp$/, '-og.jpg').includes('blog-temple') ? '/images/blog-temple-og.jpg' : p.image }))
const all = [...routes, ...localizedPostRoutes(posts)]
const fallbacks = localizedFallbackRoutes(posts)
for (const m of all) write(m.path, render(m))
for (const m of fallbacks) write(m.path, render(m))

const noindexHtml = (html) => html.replace('<!--robots-->', '').replace(/<meta name="robots"[^>]*>/, '').replace('</title>', '</title>\n    <meta name="robots" content="noindex, nofollow" />')
write('/admin', noindexHtml(render({ path: '/admin', lang: 'ta', title: `Admin · ${SITE.brandEn}`, description: 'Admin', image: '/og-default.jpg', h1: 'Admin', priority: 0, changefreq: 'yearly' })))
write('/404', noindexHtml(render({ path: '/404', lang: 'ta', title: `Page not found · ${SITE.brandEn}`, description: 'Page not found', image: '/og-default.jpg', h1: 'Page not found', priority: 0, changefreq: 'yearly' })))

if (process.env.RENDER) {
  const copy = (path, html) => {
    const file = join(dist, path.slice(1), 'index.html')
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
  }
  for (const m of [...all, ...fallbacks]) if (m.path !== '/') copy(m.path, render(m))
  const adminShell = readFileSync(join(dist, 'admin.html'), 'utf8')
  for (const a of ['/admin', '/admin/login', '/admin/rasi-palan', '/admin/panchangam', '/admin/blogs', '/admin/blogs/new', '/admin/videos', '/admin/consultation', '/admin/inquiries', '/admin/page-views', '/admin/settings']) copy(a, adminShell)
}

const istToday = new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10)
const dayOf = (iso) => {
  if (!iso) return istToday
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return String(iso).slice(0, 10)
  return new Date(d.getTime() + 330 * 60000).toISOString().slice(0, 10)
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${all.map((m) => {
  const bare = stripLangPrefix(m.path).path
  const alts = hreflangLinks(bare, ORIGIN, m.hreflangLangs).map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`).join('\n')
  const lastmod = m.type === 'article' ? dayOf(m.dateModified || m.datePublished) : istToday
  return `  <url>\n    <loc>${esc(abs(m.path))}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${m.changefreq}</changefreq>\n    <priority>${m.priority.toFixed(1)}</priority>\n${alts}\n  </url>`
}).join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
writeFileSync(
  join(dist, 'robots.txt'),
  NOINDEX
    ? `# Preview build — not for indexing.\nUser-agent: *\nDisallow: /\n`
    : `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${ORIGIN}/sitemap.xml\n`,
)
if (NOINDEX) {
  const h = join(dist, '_headers')
  writeFileSync(h, readFileSync(h, 'utf8').replace('/*\n', '/*\n  X-Robots-Tag: noindex, nofollow\n'))
}
writeFileSync(join(dist, 'seo-routes.json'), JSON.stringify([...all, ...fallbacks].map((m) => m.path)))
writeFileSync(join(dist, 'build-id.txt'), String(env.CF_PAGES_COMMIT_SHA || env.GITHUB_SHA || Date.now()))
console.log(`postbuild: ${all.length} indexable routes + ${fallbacks.length} fallback article routes, sitemap.xml + robots.txt written; noindex=${NOINDEX}; origin=${ORIGIN}`)

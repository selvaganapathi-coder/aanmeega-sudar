// Post-build: writes per-route index.html files with route-specific <title>, description,
// canonical and Open Graph tags (so link previews and crawlers see them without JS),
// plus sitemap.xml and robots.txt. Production (public, indexable) is the default; preview builds set VITE_NOINDEX=1
// and get noindex + Disallow: /. Admin pages are always noindex.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { samplePosts, staticRoutes } from '../src/seo/routes.ts'
import { pageTitle } from '../src/seo/meta.ts'
import { SITE } from '../src/config/site.ts'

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
const NOINDEX = env.VITE_NOINDEX === '1'
const abs = (p) => (/^https?:/.test(p) ? p : ORIGIN + p)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

async function supabasePosts() {
  const url = env.VITE_SUPABASE_URL, key = env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) return null
  try {
    const res = await fetch(`${url}/rest/v1/posts?select=slug,title_ta,excerpt,seo_title,seo_description,cover_image,og_image&published_at=not.is.null&published_at=lte.${new Date().toISOString()}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const rows = await res.json()
    const pub = (p) => (!p ? '/og-default.jpg' : /^https?:/.test(p) ? p : `${url}/storage/v1/object/public/images/${p}`)
    return rows.map((r) => ({ slug: r.slug, title: r.seo_title || r.title_ta, excerpt: r.seo_description || r.excerpt || '', image: pub(r.og_image || r.cover_image) }))
  } catch (e) {
    console.warn('postbuild: could not fetch posts from Supabase, sitemap lists static routes only:', e.message)
    return []
  }
}

const template = readFileSync(join(dist, 'index.html'), 'utf8')

function render(meta) {
  let html = template
  const set = (re, val) => { html = html.replace(re, val) }
  set(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
  set(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(meta.description)}" />`)
  set(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(meta.title)}" />`)
  set(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(meta.description)}" />`)
  set(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${meta.type || 'website'}" />`)
  set(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${esc(abs(meta.image))}" />\n    <meta property="og:url" content="${esc(abs(meta.path))}" />\n    <link rel="canonical" href="${esc(abs(meta.path))}" />`)
  // Twitter cards fall back to og:* — add explicit title/description/image for rasi and other pages.
  if (!/<meta name="twitter:title"/.test(html)) {
    html = html.replace('<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(meta.title)}" />
    <meta name="twitter:description" content="${esc(meta.description)}" />
    <meta name="twitter:image" content="${esc(abs(meta.image))}" />`)
  }
  html = html.replace(/(<meta property="og:image" content="[^"]*" \/>)/, '$1\n    <meta property="og:image:alt" content="' + esc(meta.title) + '" />')
  set('<!--robots-->', NOINDEX ? '<meta name="robots" content="noindex, nofollow" />' : '')
  return html
}

function write(path, html) {
  // Cloudflare Pages serves /about from about.html (and redirects /about.html → /about), keeping clean URLs.
  const file = path === '/' ? join(dist, 'index.html') : join(dist, `${path.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

const routes = staticRoutes()
const posts = (await supabasePosts()) ?? samplePosts().map((p) => ({ ...p, image: p.image.replace(/\.webp$/, '-og.jpg').includes('blog-temple') ? '/images/blog-temple-og.jpg' : p.image }))
const all = [
  ...routes,
  ...posts.map((p) => ({ path: `/blog/${p.slug}`, title: pageTitle(p.title), description: p.excerpt, image: p.image, type: 'article', priority: 0.7, changefreq: 'monthly' })),
]
for (const m of all) write(m.path, render(m))

// Admin and 404 fallback keep the generic shell (noindex for admin always).
write('/admin', render({ path: '/admin', title: `நிர்வாகம் · ${SITE.brandTa}`, description: 'Admin', image: '/og-default.jpg' }).replace('<!--robots-->', '').replace(/<meta name="robots"[^>]*>/, '') .replace('</title>', '</title>\n    <meta name="robots" content="noindex, nofollow" />'))

// Real 404 on Cloudflare Pages: unknown URLs get dist/404.html with HTTP 404 (the SPA still renders the not-found view).
const noindex = (html) => html.replace('<!--robots-->', '').replace(/<meta name="robots"[^>]*>/, '').replace('</title>', '</title>\n    <meta name="robots" content="noindex, nofollow" />')
write('/404', noindex(render({ path: '/404', title: `பக்கம் கிடைக்கவில்லை · ${SITE.brandTa}`, description: 'Page not found', image: '/og-default.jpg' })))

// Render static hosting (RENDER=true during its builds) has no clean-URL lookup of about.html, so also write
// about/index.html, and give the client-side admin routes their own shell copies.
if (process.env.RENDER) {
  const copy = (path, html) => {
    const file = join(dist, path.slice(1), 'index.html')
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
  }
  for (const m of all) if (m.path !== '/') copy(m.path, render(m))
  const adminShell = readFileSync(join(dist, 'admin.html'), 'utf8')
  for (const a of ['/admin', '/admin/login', '/admin/rasi-palan', '/admin/panchangam', '/admin/blogs', '/admin/blogs/new', '/admin/videos', '/admin/consultation', '/admin/inquiries', '/admin/ai-jothidar', '/admin/settings']) copy(a, adminShell)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map((m) => `  <url><loc>${esc(abs(m.path))}</loc><lastmod>${today}</lastmod><changefreq>${m.changefreq}</changefreq><priority>${m.priority.toFixed(1)}</priority></url>`).join('\n')}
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
console.log(`postbuild: ${all.length} routes prerendered (meta), sitemap.xml + robots.txt written; noindex=${NOINDEX}; origin=${ORIGIN}`)

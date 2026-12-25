// Picks a language-fallback article URL for e2e checks. Sample builds (CI) use the sample
// Tamil-only article; production-content builds use the first real fallback article in dist.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

function isFallback(file) {
  const html = readFileSync(file, 'utf8')
  return /noindex/i.test(html) && /article-fallback-note|currently available in Tamil/i.test(html)
}

export function fallbackTarget(dist = join(process.cwd(), 'dist')) {
  if (existsSync(join(dist, 'en/blog/sample-article-pooja.html'))) return { lang: 'en', slug: 'sample-article-pooja' }
  for (const lang of ['en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu']) {
    const dir = join(dist, lang, 'blog')
    if (!existsSync(dir)) continue
    const slug = readdirSync(dir)
      .filter((f) => f.endsWith('.html') && f !== 'index.html')
      .map((f) => f.slice(0, -5))
      .sort()
      .find((name) => isFallback(join(dir, name + '.html')))
    if (slug) return { lang, slug }
  }
  return { lang: 'en', slug: 'sample-article-pooja' }
}

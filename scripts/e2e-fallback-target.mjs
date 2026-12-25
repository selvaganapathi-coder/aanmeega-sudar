// Picks a language-fallback article URL for e2e checks. Sample builds (CI) use the sample
// Tamil-only article; production-content builds use the first real fallback article in dist.
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

export function fallbackTarget(dist = join(process.cwd(), 'dist')) {
  if (existsSync(join(dist, 'en/blog/sample-article-pooja.html'))) return { lang: 'en', slug: 'sample-article-pooja' }
  for (const lang of ['en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu']) {
    const dir = join(dist, lang, 'blog')
    if (!existsSync(dir)) continue
    const slug = readdirSync(dir).filter((f) => f.endsWith('.html') && f !== 'index.html').map((f) => f.slice(0, -5)).sort()[0]
    if (slug) return { lang, slug }
  }
  return { lang: 'en', slug: 'sample-article-pooja' }
}

/**
 * Keep *.pages.dev preview hosts out of Google while aanmeegasudar.in stays indexable.
 * HTML is revalidated quickly so a new deploy cannot keep serving a week-old article shell.
 * The build id is stamped on every HTML response; Cloudflare Pages already keys its asset
 * cache by deployment, and this header makes a stale HTML hit obvious.
 */
interface PagesEnv {
  CF_PAGES_COMMIT_SHA?: string
}

const HTML_CACHE = 'public, max-age=0, s-maxage=60, must-revalidate'

export const onRequest: PagesFunction<PagesEnv> = async (context) => {
  const res = await context.next()
  const url = new URL(context.request.url)
  const host = url.hostname
  const headers = new Headers(res.headers)
  const type = headers.get('content-type') || ''
  const isHtml = type.includes('text/html') || url.pathname === '/' || !url.pathname.split('/').pop()?.includes('.')
  const buildId = context.env.CF_PAGES_COMMIT_SHA || 'local'

  if (isHtml) {
    headers.set('Cache-Control', HTML_CACHE)
    headers.set('CDN-Cache-Control', 'max-age=60, must-revalidate')
    headers.set('X-AS-Build', buildId)
  }

  if (host.endsWith('.pages.dev') || context.request.url.includes('/admin')) {
    headers.set('X-Robots-Tag', 'noindex, nofollow')
  }

  return new Response(res.body, { status: res.status, statusText: res.statusText, headers })
}

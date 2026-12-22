/** Keep *.pages.dev preview hosts out of Google while aanmeegasudar.in stays indexable. */
export const onRequest: PagesFunction = async (context) => {
  const res = await context.next()
  const host = new URL(context.request.url).hostname
  if (host.endsWith('.pages.dev') || context.request.url.includes('/admin')) {
    const headers = new Headers(res.headers)
    headers.set('X-Robots-Tag', 'noindex, nofollow')
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers })
  }
  return res
}

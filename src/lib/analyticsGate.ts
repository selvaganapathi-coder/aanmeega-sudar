/** Pure eligibility checks for GA4 / Clarity. Safe to import from Node tests. */

export interface AnalyticsGateInput {
  ga4Id: string
  clarityId: string
  pathname: string
  hostname: string
  webdriver: boolean
  userAgent: string
  adminSignedIn: boolean
  /** Test harness only: allow localhost / webdriver so unit and e2e checks can observe hits. */
  allowTestHarness?: boolean
}

const BOT =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|whatsapp|telegrambot|googlebot|bingbot|yandex|baidu|duckduckbot|semrush|ahrefs|mj12bot|dotbot|petalbot|bytespider|gptbot|claudebot|anthropic|headless|phantom|puppeteer|playwright|lighthouse|pagespeed|chrome-lighthouse/i

export function normalizeGa4Id(raw: string | undefined | null): string {
  const id = (raw ?? '').trim()
  return /^G-[A-Z0-9]+$/i.test(id) ? id : ''
}

export function normalizeClarityId(raw: string | undefined | null): string {
  const id = (raw ?? '').trim()
  return /^[a-z0-9]{4,32}$/i.test(id) ? id : ''
}

export function isAdminPath(pathname: string): boolean {
  const path = pathname.split('?')[0].split('#')[0] || '/'
  return path === '/admin' || path.startsWith('/admin/')
}

export function isLocalHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, '')
  return host === 'localhost' || host === '127.0.0.1' || host === '::1' || host.endsWith('.localhost')
}

export function isLikelyBot(userAgent: string, webdriver: boolean): boolean {
  if (webdriver) return true
  return BOT.test(userAgent || '')
}

export function hasAnalyticsIds(ga4Id: string, clarityId: string): boolean {
  return Boolean(normalizeGa4Id(ga4Id) || normalizeClarityId(clarityId))
}

/** True only when at least one ID is set and this visit should be measured. */
export function canLoadAnalytics(input: AnalyticsGateInput): boolean {
  if (!hasAnalyticsIds(input.ga4Id, input.clarityId)) return false
  if (isAdminPath(input.pathname)) return false
  if (input.adminSignedIn) return false
  if (!input.allowTestHarness) {
    if (isLocalHost(input.hostname)) return false
    if (isLikelyBot(input.userAgent, input.webdriver)) return false
  }
  return true
}

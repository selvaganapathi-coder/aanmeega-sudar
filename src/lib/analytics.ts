import { langFromPathname, stripLangPrefix } from '../i18n/paths.ts'
import type { Lang } from '../i18n/languages.ts'
import {
  canLoadAnalytics,
  isAdminPath,
  normalizeClarityId,
  normalizeGa4Id,
} from './analyticsGate.ts'

const BUILD_GA4_ID = normalizeGa4Id(import.meta.env.VITE_GA4_ID as string | undefined)
const BUILD_CLARITY_ID = normalizeClarityId(import.meta.env.VITE_CLARITY_ID as string | undefined)
const SAMPLE_SESSION_KEY = 'aanmeega-sudar:sample-session'

const ALLOWED_PARAM = /^(site_language|page_path|page_title|page_location|platform|cta_id|form_id|article_slug|from_lang|to_lang|service_slug|payment_status)$/

type EventParams = Record<string, string>

interface Queued {
  name: string
  params: EventParams
}

let started = false
let loaded = false
let paused = false
let lastPageKey = ''
const queue: Queued[] = []
const readArticles = new Set<string>()

function testHarness(): boolean {
  return typeof window !== 'undefined' && Boolean((window as Window & { __AS_ANALYTICS_TEST__?: boolean }).__AS_ANALYTICS_TEST__)
}

function runtimeGa4Id(): string {
  const override = typeof window !== 'undefined' ? (window as Window & { __AS_GA4_ID__?: string }).__AS_GA4_ID__ : ''
  return normalizeGa4Id(override || BUILD_GA4_ID)
}

function runtimeClarityId(): string {
  const override = typeof window !== 'undefined' ? (window as Window & { __AS_CLARITY_ID__?: string }).__AS_CLARITY_ID__ : ''
  return normalizeClarityId(override || BUILD_CLARITY_ID)
}

function envIds() {
  return { ga4Id: runtimeGa4Id(), clarityId: runtimeClarityId() }
}

export function analyticsConfigured(): boolean {
  return Boolean(runtimeGa4Id() || runtimeClarityId())
}

function adminSignedIn(): boolean {
  try {
    if (sessionStorage.getItem(SAMPLE_SESSION_KEY)) return true
  } catch { /* private mode */ }
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && /^sb-.*-auth-token$/.test(key) && localStorage.getItem(key)) return true
    }
  } catch { /* private mode */ }
  return false
}

function currentGate(pathname = typeof location === 'undefined' ? '/' : location.pathname) {
  return canLoadAnalytics({
    ...envIds(),
    pathname,
    hostname: typeof location === 'undefined' ? 'localhost' : location.hostname,
    webdriver: typeof navigator !== 'undefined' && Boolean(navigator.webdriver),
    userAgent: typeof navigator === 'undefined' ? '' : navigator.userAgent || '',
    adminSignedIn: adminSignedIn(),
    allowTestHarness: testHarness(),
  })
}

function afterFirstPaint(cb: () => void) {
  const idle = () => {
    const ric = (window as Window & { requestIdleCallback?: (fn: () => void, opts?: { timeout: number }) => number }).requestIdleCallback
    if (ric) ric(cb, { timeout: 3500 })
    else window.setTimeout(cb, 1)
  }
  const paint = () => {
    window.requestAnimationFrame(() => window.requestAnimationFrame(idle))
  }
  if (document.readyState === 'complete') paint()
  else window.addEventListener('load', paint, { once: true })
}

function sanitize(params: EventParams): EventParams {
  const out: EventParams = {}
  for (const [k, v] of Object.entries(params)) {
    if (!ALLOWED_PARAM.test(k)) continue
    const value = String(v).slice(0, 180)
    if (!value) continue
    out[k] = value
  }
  return out
}

function siteLanguage(pathname = location.pathname): Lang {
  return langFromPathname(pathname)
}

function pagePath(pathname: string, search: string): string {
  return `${pathname || '/'}${search || ''}`
}

function maskSensitiveFields(root: ParentNode = document) {
  root.querySelectorAll('form, input, textarea, select').forEach((el) => {
    el.setAttribute('data-clarity-mask', 'true')
  })
}

function gaDisableKey(id = runtimeGa4Id()) {
  return id ? `ga-disable-${id}` : ''
}

function setGaDisabled(disabled: boolean) {
  const key = gaDisableKey()
  if (!key) return
  ;(window as unknown as Record<string, boolean>)[key] = disabled
}

function loadGa4() {
  const GA4_ID = runtimeGa4Id()
  if (!GA4_ID || document.querySelector('script[data-as-ga4]')) return
  window.dataLayer = window.dataLayer || []
  // GA4 requires the Arguments object, not a rest array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('set', { send_page_view: false })
  window.gtag('config', GA4_ID, {
    send_page_view: false,
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    site_language: siteLanguage(),
  })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`
  script.dataset.asGa4 = '1'
  document.head.appendChild(script)
}

function loadClarity() {
  const CLARITY_ID = runtimeClarityId()
  if (!CLARITY_ID || document.querySelector('script[data-as-clarity]')) return
  const w = window as Window & { clarity?: ((...args: unknown[]) => void) & { q?: unknown[] } }
  w.clarity = w.clarity || function clarity() {
    // eslint-disable-next-line prefer-rest-params
    (w.clarity!.q = w.clarity!.q || []).push(arguments)
  }
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`
  script.dataset.asClarity = '1'
  document.head.appendChild(script)
  maskSensitiveFields()
  try {
    w.clarity('set', 'site_language', siteLanguage())
  } catch { /* clarity stub */ }
}

function flushQueue() {
  loaded = true
  while (queue.length) {
    const item = queue.shift()
    if (item) sendNow(item.name, item.params)
  }
}

function sendNow(name: string, params: EventParams) {
  if (paused || !currentGate()) return
  const lang = params.site_language || siteLanguage()
  const payload = sanitize({ ...params, site_language: lang })
  try {
    if (runtimeGa4Id() && window.gtag) window.gtag('event', name, payload)
  } catch { /* never break the UI */ }
  try {
    if (runtimeClarityId() && window.clarity) {
      window.clarity('set', 'site_language', lang)
      if (name !== 'page_view') window.clarity('event', name)
    }
  } catch { /* never break the UI */ }
}

export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === 'undefined') return
  if (!analyticsConfigured()) return
  if (paused || !currentGate()) return
  const clean = sanitize(params)
  if (!loaded) {
    queue.push({ name, params: clean })
    return
  }
  sendNow(name, clean)
}

export function trackPageView(opts: { pathname: string; search?: string; lang?: Lang; title?: string }): void {
  if (typeof window === 'undefined') return
  if (!analyticsConfigured()) return
  if (paused || isAdminPath(opts.pathname) || !currentGate(opts.pathname)) return
  const lang = opts.lang || siteLanguage(opts.pathname)
  const path = pagePath(opts.pathname, opts.search || '')
  const title = opts.title || document.title
  const key = `${path}|${lang}`
  if (key === lastPageKey) return
  lastPageKey = key
  trackEvent('page_view', {
    page_path: path,
    page_title: title,
    page_location: `${location.origin}${path}`,
    site_language: lang,
  })
  maybeTrackBlogRead(opts.pathname, lang)
}

/** Payment funnel. Never pass amounts, names, phones, emails or birth details. */
export function trackPayment(status: 'start' | 'success' | 'failure', serviceSlug?: string): void {
  const name = status === 'start' ? 'payment_start' : status === 'success' ? 'payment_success' : 'payment_failure'
  const params: EventParams = { payment_status: status, site_language: siteLanguage() }
  if (serviceSlug && /^[a-z0-9-]{1,64}$/i.test(serviceSlug)) params.service_slug = serviceSlug
  trackEvent(name, params)
}

function maybeTrackBlogRead(pathname: string, lang: Lang) {
  const bare = stripLangPrefix(pathname).path
  const m = bare.match(/^\/blog\/([^/]+)$/)
  if (!m) return
  const slug = m[1]
  if (readArticles.has(slug)) return
  let timer = 0
  const onScroll = () => {
    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    if (max > 0 && window.scrollY / max >= 0.4) finish()
  }
  const finish = () => {
    if (readArticles.has(slug)) return
    readArticles.add(slug)
    window.removeEventListener('scroll', onScroll)
    window.clearTimeout(timer)
    trackEvent('blog_article_read', { article_slug: slug, site_language: lang, page_path: pathname })
  }
  timer = window.setTimeout(finish, 8000)
  window.addEventListener('scroll', onScroll, { passive: true })
}

function closestAnchor(target: EventTarget | null): HTMLAnchorElement | null {
  return target instanceof Element ? target.closest('a') : null
}

function pathOf(href: string): string {
  try {
    return stripLangPrefix(new URL(href, location.origin).pathname).path
  } catch {
    return ''
  }
}

function onClick(e: MouseEvent) {
  if (!currentGate()) return
  const el = e.target instanceof Element ? e.target : null
  if (!el) return
  const lang = siteLanguage()
  const share = el.closest<HTMLElement>('[data-share]')
  if (share?.dataset.share) {
    trackEvent('rasi_share', { platform: share.dataset.share, site_language: lang, page_path: location.pathname })
    return
  }
  const a = closestAnchor(el)
  const href = a?.getAttribute('href') || ''
  if (/wa\.me|whatsapp\.com|api\.whatsapp/i.test(href) || a?.classList.contains('btn-wa') || a?.classList.contains('wa-float')) {
    trackEvent('whatsapp_click', { site_language: lang, page_path: location.pathname })
  } else if (href.startsWith('tel:')) {
    trackEvent('phone_click', { site_language: lang, page_path: location.pathname })
  } else if (href.startsWith('mailto:')) {
    trackEvent('email_click', { site_language: lang, page_path: location.pathname })
  }
  const dest = a ? pathOf(a.href) : ''
  const cta = el.closest<HTMLElement>('a, button')
  const ctaHref = cta instanceof HTMLAnchorElement ? pathOf(cta.href) : dest
  if (ctaHref === '/consultation' || ctaHref.startsWith('/consultation')) {
    trackEvent('cta_click', { cta_id: 'consultation', site_language: lang, page_path: location.pathname })
  } else if (ctaHref === '/pricing' || ctaHref.startsWith('/pricing') || ctaHref === '/jathagam') {
    trackEvent('cta_click', { cta_id: ctaHref === '/jathagam' ? 'jathagam' : 'service', site_language: lang, page_path: location.pathname })
  } else if (cta?.classList.contains('btn-wa') || cta?.classList.contains('header-cta') || cta?.classList.contains('drawer-cta')) {
    trackEvent('cta_click', { cta_id: 'book', site_language: lang, page_path: location.pathname })
  }
}

function formId(form: HTMLFormElement): string | null {
  if (form.classList.contains('jathagam-form')) return 'jathagam'
  if (form.classList.contains('inquiry-card') || form.closest('#book')) return 'birth_details'
  if (form.querySelector('[name="birth"], [autocomplete="bday"]') || /birth|பிறந்த/i.test(form.textContent || '')) {
    if (form.closest('.admin')) return null
    return form.classList.contains('jathagam-form') ? 'jathagam' : 'birth_details'
  }
  return null
}

const startedForms = new WeakSet<HTMLFormElement>()

function onFocusIn(e: FocusEvent) {
  if (!currentGate()) return
  const field = e.target
  if (!(field instanceof HTMLElement)) return
  const form = field.closest('form')
  if (!form || startedForms.has(form)) return
  const id = formId(form)
  if (!id) return
  startedForms.add(form)
  trackEvent(id === 'jathagam' ? 'jathagam_form_start' : 'birth_details_form_start', {
    form_id: id,
    site_language: siteLanguage(),
    page_path: location.pathname,
  })
}

function onSubmit(e: Event) {
  if (!currentGate()) return
  const form = e.target
  if (!(form instanceof HTMLFormElement)) return
  const id = formId(form)
  if (!id) return
  trackEvent(id === 'jathagam' ? 'jathagam_form_submit' : 'birth_details_form_submit', {
    form_id: id,
    site_language: siteLanguage(),
    page_path: location.pathname,
  })
}

function onLangChange(e: Event) {
  if (!currentGate()) return
  const t = e.target
  if (!(t instanceof HTMLSelectElement) || !t.closest('.lang-switch')) return
  const next = t.value
  trackEvent('language_switch', {
    from_lang: siteLanguage(),
    to_lang: next,
    site_language: siteLanguage(),
    page_path: location.pathname,
  })
}

function onLangLink(e: MouseEvent) {
  if (!currentGate()) return
  const a = closestAnchor(e.target)
  if (!a || !a.closest('.lang-switch-links')) return
  const next = langFromPathname(new URL(a.href, location.origin).pathname)
  trackEvent('language_switch', {
    from_lang: siteLanguage(),
    to_lang: next,
    site_language: siteLanguage(),
    page_path: location.pathname,
  })
}

function onPaymentEvent(e: Event) {
  const detail = (e as CustomEvent<{ status?: string; service_slug?: string }>).detail || {}
  const status = detail.status
  if (status === 'start' || status === 'success' || status === 'failure') {
    trackPayment(status, detail.service_slug)
  }
}

function bindUi() {
  document.addEventListener('click', onClick, true)
  document.addEventListener('click', onLangLink, true)
  document.addEventListener('focusin', onFocusIn, true)
  document.addEventListener('submit', onSubmit, true)
  document.addEventListener('change', onLangChange, true)
  window.addEventListener('as:analytics-payment', onPaymentEvent)
  const mo = new MutationObserver(() => maskSensitiveFields())
  mo.observe(document.documentElement, { childList: true, subtree: true })
}

function loadScripts() {
  if (paused || !currentGate()) return
  loadGa4()
  loadClarity()
  flushQueue()
}

/** Stop GA4 and Clarity. Used when the visitor enters /admin after a public page. */
export function pauseAnalytics(): void {
  paused = true
  queue.length = 0
  setGaDisabled(true)
  try {
    window.clarity?.('stop')
  } catch { /* clarity not loaded */ }
}

/** Resume public-page analytics after leaving /admin, unless the visit is otherwise excluded. */
export function resumeAnalytics(): void {
  if (typeof window === 'undefined') return
  if (isAdminPath(location.pathname) || !currentGate()) {
    pauseAnalytics()
    return
  }
  paused = false
  setGaDisabled(false)
  try {
    window.clarity?.('start')
  } catch { /* clarity not loaded */ }
  if (started && !loaded) afterFirstPaint(loadScripts)
}

/** Load GA4 / Clarity after first paint. No-ops when IDs are unset or the visit is excluded. */
export function startAnalytics(): void {
  if (typeof window === 'undefined') return
  if (!analyticsConfigured()) return
  if (paused || !currentGate()) return
  if (started) {
    if (!loaded) afterFirstPaint(loadScripts)
    return
  }
  started = true
  bindUi()
  afterFirstPaint(loadScripts)
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  }
}

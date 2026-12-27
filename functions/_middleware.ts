/**
 * Keep *.pages.dev preview hosts out of Google while aanmeegasudar.in stays indexable.
 * HTML is revalidated quickly so a new deploy cannot keep serving a week-old article shell.
 * The build id is stamped on every HTML response; Cloudflare Pages already keys its asset
 * cache by deployment, and this header makes a stale HTML hit obvious.
 *
 * SEO additions:
 * - www.aanmeegasudar.in permanently redirects (301) to https://aanmeegasudar.in, keeping path and query.
 * - Prerendered HTML is built once, so it carries the build day's date and a "Loading…" panchangam.
 *   For HTML pages this worker writes the current IST date and today's panchangam (from the same
 *   Supabase table the browser reads) into the marked spots before sending the page.
 */
import { EDGE_SUPABASE_ANON_KEY, EDGE_SUPABASE_URL } from './edgeConfig'
import { translatePanchangamText } from '../src/i18n/panchangamTerms'

interface PagesEnv {
  CF_PAGES_COMMIT_SHA?: string
}

const HTML_CACHE = 'public, max-age=0, s-maxage=60, must-revalidate'

/**
 * Security headers. public/_headers covers static assets; worker-built responses (www redirect,
 * sitemap rewrite, rewritten HTML) get the same values here so every response carries them.
 * Keep CONTENT_SECURITY_POLICY identical to the one in public/_headers.
 */
const HSTS = 'max-age=31536000; includeSubDomains'
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' https://www.googletagmanager.com https://*.googletagmanager.com https://www.clarity.ms https://scripts.clarity.ms https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: data:",
  "connect-src 'self' https://wniriysjehrkypcodnuz.supabase.co wss://wniriysjehrkypcodnuz.supabase.co https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://*.google.co.in https://*.clarity.ms https://c.bing.com https://cloudflareinsights.com",
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ')

function withSecurityHeaders(res: Response): Response {
  if (res.headers.get('Strict-Transport-Security') === HSTS && res.headers.get('Content-Security-Policy') === CONTENT_SECURITY_POLICY) return res
  const headers = new Headers(res.headers)
  headers.set('Strict-Transport-Security', HSTS)
  headers.set('Content-Security-Policy', CONTENT_SECURITY_POLICY)
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers })
}
const CANONICAL_HOST = 'aanmeegasudar.in'
const DATA_TTL_SECONDS = 300

type Lang = 'ta' | 'en' | 'hi' | 'te' | 'ml' | 'kn' | 'mr' | 'bn' | 'gu'
const LANGS: Lang[] = ['ta', 'en', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu']

interface PanRow {
  date: string
  thithi: string | null
  nakshatram: string | null
  nalla_neram: string | null
  rahu_kalam: string | null
  yamagandam: string | null
  notes: string | null
}

const LABELS: Record<Lang, { tithi: string; nakshatra: string; nalla: string; rahu: string; yama: string; soon: string; sample: string; sampleTag: string }> = {
  ta: { tithi: 'திதி', nakshatra: 'நட்சத்திரம்', nalla: 'நல்ல நேரம்', rahu: 'ராகு காலம்', yama: 'எமகண்டம்', soon: 'இன்றைய பஞ்சாங்கம் விரைவில் பதிவேற்றப்படும்.', sample: 'மாதிரி உள்ளடக்கம்', sampleTag: 'மாதிரி' },
  en: { tithi: 'Tithi', nakshatra: 'Nakshatra', nalla: 'Auspicious time', rahu: 'Rahu kalam', yama: 'Yamagandam', soon: 'Today’s panchang will be published shortly.', sample: 'Sample content', sampleTag: 'Sample' },
  hi: { tithi: 'तिथि', nakshatra: 'नक्षत्र', nalla: 'शुभ समय', rahu: 'राहु काल', yama: 'यमगंड', soon: 'आज का पंचांग शीघ्र प्रकाशित होगा।', sample: 'नमूना सामग्री', sampleTag: 'नमूना' },
  te: { tithi: 'తిథి', nakshatra: 'నక్షత్రం', nalla: 'శుభ సమయం', rahu: 'రాహు కాలం', yama: 'యమగండం', soon: 'నేటి పంచాంగం త్వరలో ప్రచురితమవుతుంది.', sample: 'నమూనా విషయం', sampleTag: 'నమూనా' },
  ml: { tithi: 'തിഥി', nakshatra: 'നക്ഷത്രം', nalla: 'ശുഭസമയം', rahu: 'രാഹുകാലം', yama: 'യമകണ്ടം', soon: 'ഇന്നത്തെ പഞ്ചാംഗം ഉടൻ പ്രസിദ്ധീകരിക്കും.', sample: 'സാമ്പിൾ ഉള്ളടക്കം', sampleTag: 'സാമ്പിൾ' },
  kn: { tithi: 'ತಿಥಿ', nakshatra: 'ನಕ್ಷತ್ರ', nalla: 'ಶುಭ ಸಮಯ', rahu: 'ರಾಹು ಕಾಲ', yama: 'ಯಮಗಂಡ', soon: 'ಇಂದಿನ ಪಂಚಾಂಗ ಶೀಘ್ರದಲ್ಲಿ ಪ್ರಕಟವಾಗುತ್ತದೆ.', sample: 'ಮಾದರಿ ವಿಷಯ', sampleTag: 'ಮಾದರಿ' },
  mr: { tithi: 'तिथी', nakshatra: 'नक्षत्र', nalla: 'शुभ वेळ', rahu: 'राहुकाळ', yama: 'यमगंड', soon: 'आजचे पंचांग लवकरच प्रकाशित होईल.', sample: 'नमुना मजकूर', sampleTag: 'नमुना' },
  bn: { tithi: 'তিথি', nakshatra: 'নক্ষত্র', nalla: 'শুভ সময়', rahu: 'রাহুকাল', yama: 'যমগণ্ড', soon: 'আজকের পঞ্জিকা শিগগির প্রকাশিত হবে।', sample: 'নমুনা বিষয়বস্তু', sampleTag: 'নমুনা' },
  gu: { tithi: 'તિથિ', nakshatra: 'નક્ષત્ર', nalla: 'શુભ સમય', rahu: 'રાહુકાળ', yama: 'યમગંડ', soon: 'આજનું પંચાંગ ટૂંક સમયમાં પ્રકાશિત થશે.', sample: 'નમૂના સામગ્રી', sampleTag: 'નમૂનો' },
}

const TA_MONTHS = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்']
const TA_DAYS = ['ஞாயிற்றுக்கிழமை', 'திங்கட்கிழமை', 'செவ்வாய்க்கிழமை', 'புதன்கிழமை', 'வியாழக்கிழமை', 'வெள்ளிக்கிழமை', 'சனிக்கிழமை']
const LOCALE: Record<Lang, string> = { ta: 'ta-IN', en: 'en-IN', hi: 'hi-IN', te: 'te-IN', ml: 'ml-IN', kn: 'kn-IN', mr: 'mr-IN', bn: 'bn-IN', gu: 'gu-IN' }

/** Today's date in India (IST) as YYYY-MM-DD. */
export function todayIST(now = new Date()): string {
  return new Date(now.getTime() + 330 * 60000).toISOString().slice(0, 10)
}

/** Same output as src/lib/dates.ts formatLong, so the server HTML matches what the browser shows. */
export function formatLong(iso: string, lang: Lang): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d, 12))
  if (lang === 'ta') return `${TA_DAYS[date.getUTCDay()]}, ${d} ${TA_MONTHS[m - 1]} ${y}`
  return date.toLocaleDateString(LOCALE[lang] || 'en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

function langOf(pathname: string): Lang {
  const first = pathname.split('/').filter(Boolean)[0] as Lang | undefined
  return first && first !== 'ta' && LANGS.includes(first) ? first : 'ta'
}

const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const clean = (v: string | null | undefined) => (v ?? '').replace(/^\s*\[மாதிரி\s*\/\s*SAMPLE\]\s*/, '')
const local = (v: string | null | undefined, lang: Lang) => translatePanchangamText(clean(v), lang)
const looksSample = (t: string | null | undefined) => /^\s*\[மாதிரி/.test(t ?? '')

/** Latest published panchangam on or before today (IST), cached briefly at the edge. */
async function loadPanchangam(today: string): Promise<PanRow | null | undefined> {
  if (!EDGE_SUPABASE_URL || !EDGE_SUPABASE_ANON_KEY) return undefined
  const endpoint = `${EDGE_SUPABASE_URL.replace(/\/$/, '')}/rest/v1/panchangam?select=date,thithi,nakshatram,nalla_neram,rahu_kalam,yamagandam,notes&published=eq.true&date=lte.${today}&order=date.desc&limit=1`
  const cacheKey = new Request(`https://${CANONICAL_HOST}/__edge-cache/panchangam/${today}`)
  const cache = (caches as unknown as { default: Cache }).default
  try {
    const hit = await cache.match(cacheKey)
    if (hit) return (await hit.json()) as PanRow | null
  } catch {
    /* cache unavailable: fetch directly */
  }
  try {
    const res = await fetch(endpoint, {
      headers: { apikey: EDGE_SUPABASE_ANON_KEY, Authorization: `Bearer ${EDGE_SUPABASE_ANON_KEY}` },
      signal: AbortSignal.timeout(2500),
    })
    if (!res.ok) return undefined
    const rows = (await res.json()) as PanRow[]
    const row = rows[0] ?? null
    try {
      await cache.put(cacheKey, new Response(JSON.stringify(row), { headers: { 'content-type': 'application/json', 'cache-control': `max-age=${DATA_TTL_SECONDS}` } }))
    } catch {
      /* ignore cache write errors */
    }
    return row
  } catch {
    return undefined
  }
}

function rangeHtml(value: string): string {
  const parts = value.split(/\s*·\s*/).map((part) => part.trim()).filter(Boolean)
  if (parts.length < 2) return esc(value)
  return parts.map((part, idx) => "<span class=\"pan-range\">" + (idx ? '· ' : '') + esc(part) + "</span>").join(' ')
}

function cardBody(row: PanRow | null, today: string, lang: Lang): string {
  const l = LABELS[lang]
  const date = row?.date ? row.date.slice(0, 10) : today
  const sample = !!row && (looksSample(row.notes) || looksSample(row.thithi))
  let html = `<p class="date"><span data-pan-date="">${esc(formatLong(date, lang))}</span>${sample ? ` <span class="sample-tag">${esc(l.sampleTag)}</span>` : ''}</p>`
  if (!row) return html + `<p class="note">${esc(l.soon)}</p>`
  const yama = clean(row.yamagandam)
  html += '<div class="pan-grid">'
  html += `<div class="pan-cell"><div class="k">${esc(l.tithi)}</div><div class="v">${esc(local(row.thithi, lang))}</div></div>`
  html += `<div class="pan-cell"><div class="k">${esc(l.nakshatra)}</div><div class="v">${esc(local(row.nakshatram, lang))}</div></div>`
  html += `<div class="pan-cell auspicious"><div class="k">${esc(l.nalla)}</div><div class="v">${rangeHtml(local(row.nalla_neram, lang))}</div></div>`
  html += `<div class="pan-cell caution"><div class="k">${esc(l.rahu)}${yama ? ` / ${esc(l.yama)}` : ''}</div><div class="v">${rangeHtml(local(row.rahu_kalam, lang) + (yama ? ' · ' + local(row.yamagandam, lang) : ''))}</div></div>`
  html += '</div>'
  html += `<p class="note">${esc(sample ? l.sample : local(row.notes, lang))}</p>`
  return html
}

function rewriteDaily(res: Response, lang: Lang, today: string, row: PanRow | null | undefined): Response {
  // Date shown in the ticker follows the same rule as the browser: the panchangam's date, else today.
  const tickerDate = formatLong(row?.date ? row.date.slice(0, 10) : today, lang)
  const todayText = formatLong(today, lang)
  let rw = new HTMLRewriter().on('[data-daily-date]', {
    element(el) {
      el.setInnerContent(todayText)
    },
  }).on('[data-today-date]', {
    element(el) {
      const isBadge = (el.getAttribute('class') || '').split(/\s+/).includes('date-badge')
      const text = isBadge ? todayText : tickerDate
      if (isBadge) el.setInnerContent(text)
      else el.setInnerContent(`<b>📅</b> ${esc(text)}`, { html: true })
    },
  })
  if (row !== undefined) {
    const body = cardBody(row, today, lang)
    rw = rw.on('[data-panchangam-body]', {
      element(el) {
        el.setInnerContent(body, { html: true })
      },
    })
    if (row) {
      // Ticker items after the date: tithi, nakshatra, nalla neram, rahu kalam (same order as the browser).
      const l = LABELS[lang]
      const values = [local(row.thithi, lang), local(row.nakshatram, lang), local(row.nalla_neram, lang), local(row.rahu_kalam, lang)]
      const labels = [l.tithi, l.nakshatra, l.nalla, l.rahu]
      rw = rw.on('.aus-inner', {
        element(el) {
          el.setInnerContent('', { html: true })
          let html = '<span class="aus-om" aria-hidden="true">ௐ</span>'
          html += `<span class="aus-item" data-today-date=""><b>📅</b> ${esc(tickerDate)}</span>`
          values.forEach((v, i) => {
            if (v) html += `<span class="aus-item"><b>${esc(labels[i])}</b> ${esc(v)}</span>`
          })
          if (looksSample(row.notes) || looksSample(row.thithi)) html += `<span class="aus-sample">${esc(l.sampleTag)}</span>`
          el.append(html, { html: true })
        },
      })
    }
  }
  return rw.transform(res)
}

const handleRequest: PagesFunction<PagesEnv> = async (context) => {
  const url = new URL(context.request.url)

  if (url.hostname === `www.${CANONICAL_HOST}`) {
    return new Response(null, {
      status: 301,
      headers: { Location: `https://${CANONICAL_HOST}${url.pathname}${url.search}`, 'Cache-Control': 'public, max-age=3600' },
    })
  }


  if (url.pathname === '/sitemap.xml' && (context.request.method === 'GET' || context.request.method === 'HEAD')) {
    const sitemap = await context.next()
    const xml = await sitemap.text()
    const today = todayIST()
    const daily = /<url>\s*<loc>(https:\/\/aanmeegasudar\.in(?:\/(?:en|hi|te|ml|kn|mr|bn|gu))?(?:\/(?:panchangam|rasi-palan(?:\/(?!vara-palan|matha-palan)[a-z]+)?))?\/??)<\/loc>\s*<lastmod>[^<]*<\/lastmod>/g
    const updated = xml.replace(daily, (full) => full.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`))
    const headers = new Headers(sitemap.headers)
    headers.set('Cache-Control', 'public, max-age=0, must-revalidate')
    if (url.hostname.endsWith('.pages.dev')) headers.set('X-Robots-Tag', 'noindex, nofollow')
    return new Response(context.request.method === 'HEAD' ? null : updated, { status: sitemap.status, headers })
  }

  const res = await context.next()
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

  let out = new Response(res.body, { status: res.status, statusText: res.statusText, headers })
  const isPage = res.status === 200 && type.includes('text/html') && !url.pathname.startsWith('/admin') && (context.request.method === 'GET' || context.request.method === 'HEAD')
  if (isPage && context.request.method === 'GET') {
    try {
      const today = todayIST()
      const row = await loadPanchangam(today)
      out = rewriteDaily(out, langOf(url.pathname), today, row)
    } catch {
      /* never fail a page because of the daily rewrite */
    }
  }
  return out
}

export const onRequest: PagesFunction<PagesEnv> = async (context) => withSecurityHeaders(await handleRequest(context))

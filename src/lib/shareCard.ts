/**
 * Canva-style share card (1080x1350 PNG) for a rasi palan, drawn in the browser with <canvas>.
 * All images are same-origin (/brand, /images), so the canvas is never tainted.
 */
import { SITE } from '../config/site.ts'
import { rasiArt, type RasiInfo } from '../content/rasi.ts'
import type { Period, RasiPalan } from '../content/types.ts'
import { resolveRasiBody } from '../content/rasiI18n.ts'
import { addDays, formatLong } from './dates.ts'
import type { Lang } from '../i18n/languages.ts'
import { MESSAGES } from '../i18n/messages.ts'
import { rasiName } from '../i18n/rasiNames.ts'
import { BRAND, BUSINESS } from '../i18n/brand.ts'

export const CARD_W = 1080
export const CARD_H = 1350

const FONT_STACK: Record<Lang, { display: string; body: string; ui: string }> = {
  ta: { display: 'NotoSerifTamil, "Noto Serif Tamil", serif', body: 'MuktaMalar, "Mukta Malar", "Noto Sans Tamil", sans-serif', ui: 'Catamaran, MuktaMalar, sans-serif' },
  en: { display: 'Catamaran, sans-serif', body: 'Catamaran, sans-serif', ui: 'Catamaran, sans-serif' },
  hi: { display: '"Noto Serif Devanagari", serif', body: '"Noto Sans Devanagari", sans-serif', ui: '"Noto Sans Devanagari", sans-serif' },
  mr: { display: '"Noto Serif Devanagari", serif', body: '"Noto Sans Devanagari", sans-serif', ui: '"Noto Sans Devanagari", sans-serif' },
  te: { display: '"Noto Serif Telugu", serif', body: '"Noto Sans Telugu", sans-serif', ui: '"Noto Sans Telugu", sans-serif' },
  ml: { display: '"Noto Serif Malayalam", serif', body: '"Noto Sans Malayalam", sans-serif', ui: '"Noto Sans Malayalam", sans-serif' },
  kn: { display: '"Noto Serif Kannada", serif', body: '"Noto Sans Kannada", sans-serif', ui: '"Noto Sans Kannada", sans-serif' },
  bn: { display: '"Noto Serif Bengali", serif', body: '"Noto Sans Bengali", sans-serif', ui: '"Noto Sans Bengali", sans-serif' },
  gu: { display: '"Noto Serif Gujarati", serif', body: '"Noto Sans Gujarati", sans-serif', ui: '"Noto Sans Gujarati", sans-serif' },
}

export interface ShareCardInput {
  rasi: RasiInfo
  period: Period
  entry: RasiPalan | null | undefined
  url: string
  lang?: Lang
}

/** Label shown under the rasi name: the day, the week range, or the month. */
export function periodLabel(period: Period, start: string | undefined, lang: Lang = 'ta'): string {
  const t = MESSAGES[lang]
  const heading = period === 'daily' ? t.periodDailyHeading : period === 'weekly' ? t.periodWeeklyHeading : t.periodMonthlyHeading
  if (!start) return heading
  if (period === 'daily') return `${heading} · ${formatLong(start, lang)}`
  if (period === 'weekly') return `${heading} · ${formatLong(start, lang)} – ${formatLong(addDays(start, 6), lang)}`
  const [y, m] = start.split('-').map(Number)
  const month = new Date(y, m - 1, 1).toLocaleDateString(lang === 'ta' ? 'ta-IN' : `${lang}-IN`, { month: 'long', year: 'numeric' })
  return `${heading} · ${month}`
}

const imageCache = new Map<string, Promise<HTMLImageElement | null>>()
function loadImage(src: string): Promise<HTMLImageElement | null> {
  let p = imageCache.get(src)
  if (!p) {
    p = new Promise((resolve) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => resolve(img)
      img.onerror = () => resolve(null)
      img.src = src
    })
    imageCache.set(src, p)
  }
  return p
}

async function ensureFonts(lang: Lang) {
  if (!('fonts' in document)) return
  const f = FONT_STACK[lang]
  const specs = [
    `800 72px ${f.display}`, `700 48px ${f.display}`,
    `500 56px ${f.body}`, `600 56px ${f.body}`, `700 56px ${f.body}`,
    `700 36px ${f.ui}`, `600 30px ${f.ui}`,
  ]
  const sample = `${rasiName(lang, 'mesham')} ${MESSAGES[lang].rasiPalanTitle} Read more 123`
  try {
    await Promise.all(specs.map((s) => document.fonts.load(s, sample)))
    await document.fonts.ready
  } catch { /* fall back to system fonts */ }
}

const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null
const graphemes = (s: string) => (segmenter ? [...segmenter.segment(s)].map((x) => x.segment) : Array.from(s))

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = []
  for (const para of text.replace(/\r/g, '').split(/\n+/)) {
    const words = para.trim().split(/\s+/).filter(Boolean)
    let line = ''
    for (let w of words) {
      while (ctx.measureText(w).width > maxWidth) {
        const gs = graphemes(w)
        let i = 1
        while (i < gs.length && ctx.measureText(gs.slice(0, i + 1).join('')).width <= maxWidth) i++
        if (line) { lines.push(line); line = '' }
        lines.push(gs.slice(0, i).join(''))
        w = gs.slice(i).join('')
      }
      const trial = line ? `${line} ${w}` : w
      if (ctx.measureText(trial).width <= maxWidth) line = trial
      else { if (line) lines.push(line); line = w }
    }
    if (line) lines.push(line)
  }
  return lines
}

/** Trim lines to maxLines, ending the last kept line with an ellipsis. */
function clampLines(ctx: CanvasRenderingContext2D, lines: string[], maxLines: number, maxWidth: number): string[] {
  if (lines.length <= maxLines) return lines
  const kept = lines.slice(0, maxLines)
  let gs = graphemes(kept[maxLines - 1])
  while (gs.length && ctx.measureText(gs.join('').trimEnd() + '…').width > maxWidth) gs = gs.slice(0, -1)
  kept[maxLines - 1] = gs.join('').trimEnd() + '…'
  return kept
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function fitFont(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, start: number, min: number, font: (px: number) => string) {
  let px = start
  ctx.font = font(px)
  while (px > min && ctx.measureText(text).width > maxWidth) { px -= 2; ctx.font = font(px) }
  return px
}

export async function renderShareCard(input: ShareCardInput): Promise<HTMLCanvasElement> {
  const lang: Lang = input.lang ?? 'ta'
  const { rasi, period, entry, url } = input
  const t = MESSAGES[lang]
  const fonts = FONT_STACK[lang]
  await ensureFonts(lang)
  const [logo, art] = await Promise.all([
    loadImage('/brand/header-lockup-cream.png'),
    loadImage(rasiArt(rasi.slug, 640)),
  ])

  const canvas = document.createElement('canvas')
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext('2d')!
  ctx.textBaseline = 'alphabetic'

  const bg = ctx.createRadialGradient(CARD_W / 2, 420, 80, CARD_W / 2, 675, 900)
  bg.addColorStop(0, '#9E1414')
  bg.addColorStop(0.55, '#7A0C0C')
  bg.addColorStop(1, '#4A0606')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  ctx.strokeStyle = '#E8C25A'
  ctx.lineWidth = 6
  roundRect(ctx, 30, 30, CARD_W - 60, CARD_H - 60, 36)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(232,194,90,0.55)'
  ctx.lineWidth = 2
  roundRect(ctx, 46, 46, CARD_W - 92, CARD_H - 92, 28)
  ctx.stroke()

  const plateW = 620, plateH = 112, plateX = (CARD_W - plateW) / 2, plateY = 62
  ctx.fillStyle = '#FBF3E4'
  roundRect(ctx, plateX, plateY, plateW, plateH, 24)
  ctx.fill()
  ctx.strokeStyle = '#D4A017'
  ctx.lineWidth = 3
  ctx.stroke()
  if (logo) {
    const lw = plateW - 48
    const lh = (logo.height / logo.width) * lw
    ctx.drawImage(logo, plateX + 24, plateY + (plateH - lh) / 2, lw, lh)
  } else {
    ctx.fillStyle = '#8B0000'
    ctx.textAlign = 'center'
    ctx.font = `800 52px ${fonts.display}`
    ctx.fillText(BRAND[lang], CARD_W / 2, plateY + 72)
  }

  // Smaller rasi emblem so the forecast text can dominate the card.
  const cx = CARD_W / 2, cy = 292, R = 108
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.closePath()
  ctx.fillStyle = '#F8E7C2'
  ctx.fill()
  ctx.clip()
  if (art) ctx.drawImage(art, cx - R, cy - R, R * 2, R * 2)
  ctx.restore()
  ctx.beginPath()
  ctx.arc(cx, cy, R + 7, 0, Math.PI * 2)
  ctx.strokeStyle = '#E8C25A'
  ctx.lineWidth = 8
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(cx, cy, R + 16, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(232,194,90,0.45)'
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.textAlign = 'center'
  const name = `${rasiName(lang, rasi.slug)} ${t.rasiPalanTitle}`
  fitFont(ctx, name, 920, 64, 40, (px) => `800 ${px}px ${fonts.display}`)
  ctx.fillStyle = '#FFD978'
  ctx.shadowColor = 'rgba(0,0,0,0.35)'
  ctx.shadowBlur = 8
  ctx.shadowOffsetY = 3
  ctx.fillText(name, cx, 468)
  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0

  const label = periodLabel(period, entry?.periodStart, lang)
  ctx.font = `700 32px ${fonts.ui}`
  const pw = Math.min(ctx.measureText(label).width + 64, 940)
  const pillY = 492, pillH = 56
  ctx.fillStyle = '#E8C25A'
  roundRect(ctx, cx - pw / 2, pillY, pw, pillH, pillH / 2)
  ctx.fill()
  ctx.fillStyle = '#5A0707'
  fitFont(ctx, label, pw - 48, 32, 22, (px) => `700 ${px}px ${fonts.ui}`)
  ctx.fillText(label, cx, pillY + 38)

  const panelX = 72, panelY = 572, panelW = CARD_W - 144, panelH = 560
  ctx.fillStyle = '#FFF8EA'
  roundRect(ctx, panelX, panelY, panelW, panelH, 28)
  ctx.fill()
  ctx.strokeStyle = '#D4A017'
  ctx.lineWidth = 3
  ctx.stroke()

  const body = (resolveRasiBody(entry, lang).text || t.palanSoon).trim()
  const textW = panelW - 72
  const padY = 40
  const maxBlock = panelH - padY * 2
  const maxLines = 8
  let size = 56
  let lines: string[] = []
  let lh = Math.round(size * 1.48)
  for (;;) {
    ctx.font = `600 ${size}px ${fonts.body}`
    lines = wrapText(ctx, body, textW)
    lh = Math.round(size * 1.48)
    if ((lines.length <= maxLines && lines.length * lh <= maxBlock) || size <= 40) break
    size -= 2
  }
  ctx.font = `600 ${size}px ${fonts.body}`
  const fitLines = Math.max(1, Math.min(maxLines, Math.floor(maxBlock / lh)))
  lines = clampLines(ctx, lines, fitLines, textW)
  lh = Math.round(size * 1.48)
  const blockH = lines.length * lh
  let ty = panelY + padY + Math.max(0, (maxBlock - blockH) / 2) + size * 0.92
  ctx.save()
  roundRect(ctx, panelX, panelY, panelW, panelH, 28)
  ctx.clip()
  ctx.fillStyle = '#1F120C'
  ctx.textAlign = 'center'
  for (const l of lines) {
    ctx.fillText(l, cx, ty)
    ty += lh
  }
  ctx.restore()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#FFD978'
  ctx.font = `700 32px ${fonts.ui}`
  ctx.fillText(`${t.readMore} · ${BUSINESS[lang]}`, cx, 1196)
  const shown = url.replace(/^https?:\/\//, '')
  fitFont(ctx, shown, 900, 36, 24, (px) => `700 ${px}px ${fonts.ui}`)
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(shown, cx, 1248)
  ctx.fillStyle = '#F3D17A'
  ctx.font = `600 24px ${fonts.ui}`
  ctx.fillText(`${SITE.brandEn} · ${SITE.ownerName}`, cx, 1290)

  return canvas
}

export async function shareCardBlob(input: ShareCardInput): Promise<Blob> {
  const canvas = await renderShareCard(input)
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png')
  })
}

export const shareCardFileName = (slug: string, period: Period) => `aanmeega-sudar-${slug}-${period}-rasi-palan.png`

/**
 * Canva-style share card (1080x1350 PNG) for a rasi palan, drawn in the browser with <canvas>.
 * All images are same-origin (/brand, /images), so the canvas is never tainted.
 */
import { SITE } from '../config/site.ts'
import { PERIODS, rasiArt, type RasiInfo } from '../content/rasi.ts'
import type { Period, RasiPalan } from '../content/types.ts'
import { addDays, formatTa, formatTaLong } from './dates.ts'

export const CARD_W = 1080
export const CARD_H = 1350

const DISPLAY = 'NotoSerifTamil, "Noto Serif Tamil", serif'
const BODY = 'MuktaMalar, "Mukta Malar", "Noto Sans Tamil", sans-serif'
const UI = 'Catamaran, MuktaMalar, sans-serif'

export interface ShareCardInput {
  rasi: RasiInfo
  period: Period
  entry: RasiPalan | null | undefined
  url: string
}

const TA_MONTHS = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்']

/** Label shown under the rasi name: the day, the week range, or the month. */
export function periodLabel(period: Period, start: string | undefined): string {
  const heading = PERIODS.find((p) => p.key === period)!.heading
  if (!start) return heading
  if (period === 'daily') return `${heading} · ${formatTaLong(start)}`
  if (period === 'weekly') return `${heading} · ${formatTa(start)} – ${formatTa(addDays(start, 6))}`
  const [y, m] = start.split('-').map(Number)
  return `${heading} · ${TA_MONTHS[m - 1]} ${y}`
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

async function ensureFonts() {
  if (!('fonts' in document)) return
  const specs = [
    '800 96px NotoSerifTamil', '700 44px NotoSerifTamil',
    '400 40px MuktaMalar', '600 40px MuktaMalar',
    '700 36px Catamaran', '600 30px Catamaran',
  ]
  const sample = 'மேஷம் ராசி பலன் Read more: 123'
  try {
    await Promise.all(specs.map((s) => document.fonts.load(s, sample)))
    await document.fonts.ready
  } catch { /* fall back to system fonts */ }
}

const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('ta', { granularity: 'grapheme' }) : null
const graphemes = (s: string) => (segmenter ? [...segmenter.segment(s)].map((x) => x.segment) : Array.from(s))

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = []
  for (const para of text.replace(/\r/g, '').split(/\n+/)) {
    const words = para.trim().split(/\s+/).filter(Boolean)
    let line = ''
    for (let w of words) {
      // Break a single word that is wider than the line, by grapheme.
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
  const { rasi, period, entry, url } = input
  await ensureFonts()
  const [logo, art] = await Promise.all([
    loadImage('/brand/header-lockup-cream.png'),
    loadImage(rasiArt(rasi.slug, 640)),
  ])

  const canvas = document.createElement('canvas')
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext('2d')!
  ctx.textBaseline = 'alphabetic'

  // Maroon background with a soft radial glow
  const bg = ctx.createRadialGradient(CARD_W / 2, 420, 80, CARD_W / 2, 675, 900)
  bg.addColorStop(0, '#9E1414')
  bg.addColorStop(0.55, '#7A0C0C')
  bg.addColorStop(1, '#4A0606')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  // Gold double frame
  ctx.strokeStyle = '#E8C25A'
  ctx.lineWidth = 6
  roundRect(ctx, 30, 30, CARD_W - 60, CARD_H - 60, 36)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(232,194,90,0.55)'
  ctx.lineWidth = 2
  roundRect(ctx, 46, 46, CARD_W - 92, CARD_H - 92, 28)
  ctx.stroke()

  // Logo plate (cream)
  const plateW = 640, plateH = 132, plateX = (CARD_W - plateW) / 2, plateY = 70
  ctx.fillStyle = '#FBF3E4'
  roundRect(ctx, plateX, plateY, plateW, plateH, 26)
  ctx.fill()
  ctx.strokeStyle = '#D4A017'
  ctx.lineWidth = 3
  ctx.stroke()
  if (logo) {
    const lw = plateW - 56
    const lh = (logo.height / logo.width) * lw
    ctx.drawImage(logo, plateX + 28, plateY + (plateH - lh) / 2, lw, lh)
  } else {
    ctx.fillStyle = '#8B0000'
    ctx.textAlign = 'center'
    ctx.font = `800 64px ${DISPLAY}`
    ctx.fillText(SITE.brandTa, CARD_W / 2, plateY + 86)
  }

  // Rasi artwork in a gold ring
  const cx = CARD_W / 2, cy = 440, R = 205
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
  ctx.arc(cx, cy, R + 8, 0, Math.PI * 2)
  ctx.strokeStyle = '#E8C25A'
  ctx.lineWidth = 10
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(cx, cy, R + 20, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(232,194,90,0.45)'
  ctx.lineWidth = 2
  ctx.stroke()

  // Rasi name
  ctx.textAlign = 'center'
  const name = `${rasi.ta} ராசி பலன்`
  fitFont(ctx, name, 900, 92, 56, (px) => `800 ${px}px ${DISPLAY}`)
  ctx.fillStyle = '#FFD978'
  ctx.shadowColor = 'rgba(0,0,0,0.35)'
  ctx.shadowBlur = 8
  ctx.shadowOffsetY = 3
  ctx.fillText(name, cx, 750)
  ctx.shadowColor = 'transparent'
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0

  // Period pill
  const label = periodLabel(period, entry?.periodStart)
  ctx.font = `700 36px ${UI}`
  const pw = Math.min(ctx.measureText(label).width + 72, 940)
  const pillY = 782, pillH = 64
  ctx.fillStyle = '#E8C25A'
  roundRect(ctx, cx - pw / 2, pillY, pw, pillH, pillH / 2)
  ctx.fill()
  ctx.fillStyle = '#5A0707'
  fitFont(ctx, label, pw - 56, 36, 24, (px) => `700 ${px}px ${UI}`)
  ctx.fillText(label, cx, pillY + 44)

  // Palan panel (cream)
  const panelX = 80, panelY = 880, panelW = CARD_W - 160, panelH = 300
  ctx.fillStyle = '#FFF8EA'
  roundRect(ctx, panelX, panelY, panelW, panelH, 28)
  ctx.fill()
  ctx.strokeStyle = '#D4A017'
  ctx.lineWidth = 3
  ctx.stroke()

  const body = (entry?.body || 'இந்தக் காலத்திற்கான பலன் விரைவில் பதிவேற்றப்படும்.').trim()
  const textW = panelW - 80
  const maxLines = 5
  let size = 40
  let lines: string[] = []
  for (;;) {
    ctx.font = `500 ${size}px ${BODY}`
    lines = wrapText(ctx, body, textW)
    if (lines.length <= maxLines || size <= 30) break
    size -= 2
  }
  ctx.font = `500 ${size}px ${BODY}`
  lines = clampLines(ctx, lines, maxLines, textW)
  const lh = Math.round(size * 1.45)
  const blockH = lines.length * lh
  let ty = panelY + (panelH - blockH) / 2 + size * 1.05
  ctx.fillStyle = '#2A1A12'
  ctx.textAlign = 'center'
  for (const l of lines) {
    ctx.fillText(l, cx, ty)
    ty += lh
  }

  // Footer: Read more + URL
  ctx.textAlign = 'center'
  ctx.fillStyle = '#FFD978'
  ctx.font = `700 34px ${UI}`
  ctx.fillText('மேலும் படிக்க · Read more:', cx, 1240)
  const shown = url.replace(/^https?:\/\//, '')
  fitFont(ctx, shown, 900, 40, 26, (px) => `700 ${px}px ${UI}`)
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(shown, cx, 1292)

  return canvas
}

export async function shareCardBlob(input: ShareCardInput): Promise<Blob> {
  const canvas = await renderShareCard(input)
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png')
  })
}

export const shareCardFileName = (slug: string, period: Period) => `aanmeega-sudar-${slug}-${period}-rasi-palan.png`

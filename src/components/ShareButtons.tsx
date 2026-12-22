import { useEffect, useRef, useState } from 'react'
import { SITE } from '../config/site.ts'
import type { RasiInfo } from '../content/rasi.ts'
import type { Period, RasiPalan } from '../content/types.ts'
import { shareCardBlob, shareCardFileName } from '../lib/shareCard.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.8.8 2.5.8 3.4.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}

const isMobileLike = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent))

function downloadBlob(blob: Blob, name: string) {
  const href = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = href
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(href), 4000)
}

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true } catch { return false }
}

/**
 * Reading-page share bar. WhatsApp shares the designed PNG card from PR #5
 * (smaller emblem, larger forecast text). Download saves the same canvas card.
 */
export function ShareButtons({ rasi, period, entry, url, onCopy, copied }: {
  rasi: RasiInfo
  period: Period
  entry?: RasiPalan | null
  url: string
  compact?: boolean
  getEntry?: () => Promise<RasiPalan | null>
  onCopy?: () => void
  copied?: boolean
}) {
  const { t, lang, rasi: rasiLabel } = useI18n()
  const [toast, setToast] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const fileRef = useRef<{ key: string; file: File } | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)
  const key = `${lang}-${rasi.slug}-${period}-${entry?.periodStart ?? ''}-${entry?.body?.length ?? ''}`

  const showToast = (msg: string) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 5000)
  }
  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const makeFile = async () => {
    if (fileRef.current?.key === key) return fileRef.current.file
    const blob = await shareCardBlob({ rasi, period, entry: entry ?? null, url, lang })
    const file = new File([blob], shareCardFileName(rasi.slug, period), { type: 'image/png' })
    fileRef.current = { key, file }
    return file
  }

  useEffect(() => {
    if (!isMobileLike()) return
    const tmr = window.setTimeout(() => {
      makeFile().catch(() => undefined)
    }, 600)
    return () => { window.clearTimeout(tmr) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const periodHeading = period === 'daily' ? t.periodDailyHeading : period === 'weekly' ? t.periodWeeklyHeading : t.periodMonthlyHeading
  const signName = rasiLabel(rasi.slug)
  const shareText = `${signName} — ${periodHeading} · ${SITE.brandEn} (${SITE.businessName})\n${t.readMore}: ${url}`

  const shareWhatsApp = async () => {
    setBusy(true)
    try {
      if (isMobileLike() && typeof navigator.share === 'function') {
        let file: File | null = fileRef.current && fileRef.current.key === key ? fileRef.current.file : null
        if (!file) {
          try { file = await makeFile() } catch { file = null }
        }
        if (file && navigator.canShare?.({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title: `${signName} ${t.rasiPalanTitle}`, text: shareText })
            return
          } catch (err) {
            if ((err as DOMException)?.name === 'AbortError') return
          }
        }
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener')
    } catch {
      showToast(t.shareFailed)
    } finally {
      setBusy(false)
    }
  }

  const downloadCard = async () => {
    setBusy(true)
    try {
      const file = await makeFile()
      downloadBlob(file, file.name)
    } catch {
      showToast(t.shareFailed)
    } finally {
      setBusy(false)
    }
  }

  const copyLink = async () => {
    if (onCopy) { onCopy(); return }
    const ok = await copyText(url)
    showToast(ok ? t.copied : url)
  }

  return (
    <div className="social-share" role="group" aria-label={`${signName} ${t.rasiPalanTitle}`}>
      <span className="social-share-label">{t.shareImageCard}</span>
      <div className="social-share-btns">
        <button type="button" className="share-btn share-wa" onClick={shareWhatsApp} disabled={busy} aria-label={`${signName} ${periodHeading} — ${t.shareWhatsApp}`} data-share="whatsapp">
          <WhatsAppIcon /><span>{t.shareWhatsApp}</span>
        </button>
        <button type="button" className="share-btn share-download" onClick={downloadCard} disabled={busy} data-share="download">
          <span>{t.downloadCard}</span>
        </button>
        <button type="button" className="share-btn share-copy" onClick={copyLink} aria-live="polite" data-share="copy">
          <span>{copied ? t.copied : t.copyLink}</span>
        </button>
      </div>
      {toast && <div className="share-toast" role="status" aria-live="polite">{toast}</div>}
    </div>
  )
}

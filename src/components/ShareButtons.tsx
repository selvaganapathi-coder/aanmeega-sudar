import { useEffect, useRef, useState } from 'react'
import { SITE } from '../config/site.ts'
import { PERIODS, type RasiInfo } from '../content/rasi.ts'
import type { Period, RasiPalan } from '../content/types.ts'
import { shareCardBlob, shareCardFileName } from '../lib/shareCard.ts'

type Platform = 'whatsapp' | 'instagram' | 'facebook'

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.8.8 2.5.8 3.4.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}
export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </svg>
  )
}
export function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z" />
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
 * WhatsApp / Instagram / Facebook share buttons for one rasi palan.
 * On phones that can share files, every button opens the native share sheet with the designed PNG + text + link.
 * Otherwise: WhatsApp → wa.me text link, Facebook → sharer link, Instagram → downloads the PNG and copies the link.
 */
export function ShareButtons({ rasi, period, entry, url, compact = false, getEntry }: {
  rasi: RasiInfo
  period: Period
  entry?: RasiPalan | null
  url: string
  compact?: boolean
  /** Used on the list page, where the palan is loaded on demand. */
  getEntry?: () => Promise<RasiPalan | null>
}) {
  const [toast, setToast] = useState<string | null>(null)
  const [busy, setBusy] = useState<Platform | null>(null)
  const fileRef = useRef<{ key: string; file: File } | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)
  const key = `${rasi.slug}-${period}-${entry?.periodStart ?? ''}-${entry?.body?.length ?? ''}`

  const showToast = (msg: string) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 5000)
  }
  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const resolveEntry = async () => (getEntry ? await getEntry().catch(() => null) : entry ?? null)

  const makeFile = async () => {
    if (fileRef.current?.key === key && !getEntry) return fileRef.current.file
    const e = await resolveEntry()
    const blob = await shareCardBlob({ rasi, period, entry: e, url })
    const file = new File([blob], shareCardFileName(rasi.slug, period), { type: 'image/png' })
    fileRef.current = { key, file }
    return file
  }

  // Pre-render on the detail page so navigator.share() runs inside the tap (iOS requires this).
  useEffect(() => {
    if (getEntry || !isMobileLike()) return
    const t = window.setTimeout(() => {
      makeFile().catch(() => undefined)
    }, 600)
    return () => { window.clearTimeout(t) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const periodTa = PERIODS.find((p) => p.key === period)!.heading
  const shareText = `${rasi.ta} ராசி — ${periodTa} · ${SITE.brandTa} (${SITE.businessNameTa})\nமேலும் படிக்க: ${url}`

  const fallback = async (platform: Platform) => {
    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener')
      return
    }
    if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'noopener,width=640,height=640')
      return
    }
    const file = await makeFile()
    downloadBlob(file, file.name)
    const copied = await copyText(url)
    showToast(copied
      ? 'படம் பதிவிறக்கப்பட்டது, இணைப்பு நகலெடுக்கப்பட்டது — Instagram-இல் பதிவிடவும். / Image downloaded and link copied — post it on Instagram.'
      : `படம் பதிவிறக்கப்பட்டது — Instagram-இல் பதிவிடவும். / Image downloaded — post it on Instagram. ${url}`)
  }

  const onClick = async (platform: Platform) => {
    setBusy(platform)
    try {
      if (isMobileLike() && typeof navigator.share === 'function') {
        let file: File | null = fileRef.current && fileRef.current.key === key && !getEntry ? fileRef.current.file : null
        if (!file) {
          try { file = await makeFile() } catch { file = null }
        }
        if (file && navigator.canShare?.({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title: `${rasi.ta} ராசி பலன்`, text: shareText })
            return
          } catch (err) {
            if ((err as DOMException)?.name === 'AbortError') return
          }
        } else if (!file) {
          try {
            await navigator.share({ title: `${rasi.ta} ராசி பலன்`, text: shareText, url })
            return
          } catch (err) {
            if ((err as DOMException)?.name === 'AbortError') return
          }
        }
      }
      await fallback(platform)
    } catch {
      showToast('பகிர முடியவில்லை. மீண்டும் முயற்சிக்கவும். / Could not share, please try again.')
    } finally {
      setBusy(null)
    }
  }

  const label = (_p: Platform, ta: string) => `${rasi.ta} ${periodTa} — ${ta} பகிர்`
  return (
    <div className={`social-share${compact ? ' compact' : ''}`} role="group" aria-label={`${rasi.ta} ராசி பலன் பகிர்வு`}>
      {!compact && <span className="social-share-label">பட அட்டையுடன் பகிர்க · Share image card</span>}
      <div className="social-share-btns">
        <button type="button" className="share-btn share-wa" onClick={() => onClick('whatsapp')} disabled={busy !== null} aria-label={label('whatsapp', 'வாட்ஸ்அப்')} data-share="whatsapp">
          <WhatsAppIcon />{!compact && <span>வாட்ஸ்அப்</span>}
        </button>
        <button type="button" className="share-btn share-ig" onClick={() => onClick('instagram')} disabled={busy !== null} aria-label={label('instagram', 'Instagram')} data-share="instagram">
          <InstagramIcon />{!compact && <span>Instagram</span>}
        </button>
        <button type="button" className="share-btn share-fb" onClick={() => onClick('facebook')} disabled={busy !== null} aria-label={label('facebook', 'Facebook')} data-share="facebook">
          <FacebookIcon />{!compact && <span>Facebook</span>}
        </button>
      </div>
      {toast && <div className="share-toast" role="status" aria-live="polite">{toast}</div>}
    </div>
  )
}

import { useState, type ReactNode } from 'react'

export function AdminHead({ title, en, children }: { title: string; en: string; children?: ReactNode }) {
  return (
    <div className="admin-head">
      <div>
        <h1>{title}</h1>
        <p className="muted">{en}</p>
      </div>
      {children && <div className="admin-head-actions">{children}</div>}
    </div>
  )
}

export type Status = { kind: 'ok' | 'err'; text: string } | null

export function StatusLine({ status }: { status: Status }) {
  if (!status) return null
  return <p className={status.kind === 'ok' ? 'ok-note' : 'error-note'} role={status.kind === 'ok' ? 'status' : 'alert'}>{status.text}</p>
}

export function useSaver() {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<Status>(null)
  const run = async (fn: () => Promise<unknown>, okText = 'சேமிக்கப்பட்டது ✓ Saved') => {
    setBusy(true)
    setStatus(null)
    try {
      await fn()
      setStatus({ kind: 'ok', text: okText })
      return true
    } catch (e) {
      setStatus({ kind: 'err', text: e instanceof Error ? e.message : String(e) })
      return false
    } finally {
      setBusy(false)
    }
  }
  return { busy, status, setStatus, run }
}

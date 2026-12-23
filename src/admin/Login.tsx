import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAdminAuth } from './AdminApp.tsx'
import { CONTENT_MODE } from '../content/index.ts'
import { SITE } from '../config/site.ts'
import { markAdminDevice } from '../lib/pageViews.ts'

export default function Login() {
  const { session, signIn } = useAdminAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const from = (loc.state as { from?: string } | null)?.from || '/admin'
  if (session?.isAdmin) return <Navigate to={from} replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setErr('')
    try {
      const s = await signIn(email, password)
      if (!s.isAdmin) setErr('இந்தக் கணக்கு நிர்வாகி அல்ல. / This account is not an admin.')
      else {
        markAdminDevice()
        nav(from, { replace: true })
      }
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : String(ex))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-center">
      <form className="admin-card login-card" onSubmit={submit}>
        <img src="/brand/header-lockup-cream.webp" width="720" height="130" alt={SITE.brandTa} className="login-logo" />
        <h1>நிர்வாக உள்நுழைவு</h1>
        <p className="muted">Admin sign in</p>
        {CONTENT_MODE === 'sample' ? (
          <p className="admin-banner">மாதிரி முறை: Supabase இன்னும் இணைக்கப்படவில்லை. எந்த மின்னஞ்சலுடனும் நுழைந்து நிர்வாகப் பக்கங்களைச் சோதிக்கலாம்; மாற்றங்கள் இந்த உலாவியில் மட்டும். / Sample mode: any email works; nothing leaves this browser.</p>
        ) : null}
        <label>மின்னஞ்சல் · Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required={CONTENT_MODE === 'supabase'} /></label>
        <label>கடவுச்சொல் · Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required={CONTENT_MODE === 'supabase'} /></label>
        {err && <p className="error-note" role="alert">{err}</p>}
        <button className="btn btn-primary" disabled={busy} type="submit">{busy ? 'நுழைகிறது…' : 'உள்நுழை · Sign in'}</button>
      </form>
    </div>
  )
}

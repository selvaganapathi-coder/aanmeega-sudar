import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import type { AdminSession } from '../content/types.ts'
import { CONTENT_MODE, getRepo } from '../content/index.ts'
import { SITE } from '../config/site.ts'
import Login from './Login.tsx'
import Dashboard from './Dashboard.tsx'
import RasiPalanAdmin from './RasiPalanAdmin.tsx'
import PanchangamAdmin from './PanchangamAdmin.tsx'
import BlogsAdmin from './BlogsAdmin.tsx'
import BlogEditor from './BlogEditor.tsx'
import VideosAdmin from './VideosAdmin.tsx'
import ConsultationAdmin from './ConsultationAdmin.tsx'
import InquiriesAdmin from './InquiriesAdmin.tsx'
import SettingsAdmin from './SettingsAdmin.tsx'
import PageViewsAdmin from './PageViewsAdmin.tsx'
import SeoHubsAdmin from './SeoHubsAdmin.tsx'
import { markAdminDevice } from '../lib/pageViews.ts'
import '../styles/admin.css'

interface AuthCtx {
  session: AdminSession | null
  ready: boolean
  signIn: (email: string, password: string) => Promise<AdminSession>
  signOut: () => Promise<void>
}
const Ctx = createContext<AuthCtx | null>(null)
export const useAdminAuth = () => {
  const c = useContext(Ctx)
  if (!c) throw new Error('AdminAuth missing')
  return c
}

function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    getRepo().then((r) => r.auth.getSession()).then((s) => {
      if (s?.isAdmin) markAdminDevice()
      setSession(s)
    }).catch(() => setSession(null)).finally(() => setReady(true))
  }, [])
  const signIn = useCallback(async (email: string, password: string) => {
    const s = await (await getRepo()).auth.signIn(email, password)
    setSession(s)
    return s
  }, [])
  const signOut = useCallback(async () => {
    await (await getRepo()).auth.signOut()
    setSession(null)
  }, [])
  return <Ctx.Provider value={{ session, ready, signIn, signOut }}>{children}</Ctx.Provider>
}

const TABS = [
  { to: '/admin', label: 'முகப்பு', en: 'Home', end: true },
  { to: '/admin/rasi-palan', label: 'ராசி பலன்', en: 'Palan' },
  { to: '/admin/panchangam', label: 'பஞ்சாங்கம்', en: 'Panchangam' },
  { to: '/admin/seo-hubs', label: 'பெயர்ச்சி', en: 'Hubs' },
  { to: '/admin/blogs', label: 'கட்டுரை', en: 'Blogs' },
  { to: '/admin/videos', label: 'வீடியோ', en: 'Videos' },
  { to: '/admin/consultation', label: 'ஆலோசனை', en: 'Consult' },
  { to: '/admin/inquiries', label: 'முன்பதிவு', en: 'Inquiries' },
  { to: '/admin/page-views', label: 'பார்வை', en: 'Views' },
  { to: '/admin/settings', label: 'அமைப்பு', en: 'Settings' },
]

function Shell() {
  const { session, ready, signOut } = useAdminAuth()
  const loc = useLocation()
  const nav = useNavigate()
  if (!ready) return <p className="admin-loading">ஏற்றுகிறது…</p>
  if (!session) return <Navigate to="/admin/login" replace state={{ from: loc.pathname }} />
  if (!session.isAdmin)
    return (
      <div className="admin-center">
        <div className="admin-card">
          <h1>அனுமதி இல்லை</h1>
          <p>{session.email} — இந்தக் கணக்கு நிர்வாகி அல்ல. / This account is not an admin.</p>
          <button className="btn btn-ghost" onClick={() => signOut().then(() => nav('/admin/login'))}>வெளியேறு · Sign out</button>
        </div>
      </div>
    )
  return (
    <div className="admin">
      <header className="admin-top">
        <Link to="/admin" className="admin-brand">
          <img src="/brand/icon-192.png" width="36" height="36" alt="" />
          <span>{SITE.brandTa} <small>நிர்வாகம்</small></span>
        </Link>
        <div className="admin-top-r">
          <Link to="/" className="admin-view" target="_blank">தளம் ↗</Link>
          <button type="button" className="admin-signout" onClick={() => signOut().then(() => nav('/admin/login'))}>வெளியேறு</button>
        </div>
      </header>
      {CONTENT_MODE === 'sample' && (
        <p className="admin-banner">மாதிரி முறை — Supabase இணைக்கப்படவில்லை. மாற்றங்கள் இந்த உலாவியில் மட்டும் சேமிக்கப்படும். / Sample mode: changes stay in this browser only.</p>
      )}
      <nav className="admin-tabs" aria-label="நிர்வாகம்">
        {TABS.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => (isActive ? 'on' : '')}>
            <span>{t.label}</span><small>{t.en}</small>
          </NavLink>
        ))}
      </nav>
      <main className="admin-main"><Outlet /></main>
    </div>
  )
}

export default function AdminApp() {
  useEffect(() => {
    let m = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!m) {
      m = document.createElement('meta')
      m.name = 'robots'
      document.head.appendChild(m)
    }
    m.content = 'noindex, nofollow'
    document.title = `நிர்வாகம் · ${SITE.brandTa}`
  }, [])
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<Shell />}>
          <Route index element={<Dashboard />} />
          <Route path="rasi-palan" element={<RasiPalanAdmin />} />
          <Route path="panchangam" element={<PanchangamAdmin />} />
          <Route path="seo-hubs" element={<SeoHubsAdmin />} />
          <Route path="blogs" element={<BlogsAdmin />} />
          <Route path="blogs/new" element={<BlogEditor />} />
          <Route path="blogs/:id" element={<BlogEditor />} />
          <Route path="videos" element={<VideosAdmin />} />
          <Route path="consultation" element={<ConsultationAdmin />} />
          <Route path="inquiries" element={<InquiriesAdmin />} />
          <Route path="page-views" element={<PageViewsAdmin />} />
          <Route path="settings" element={<SettingsAdmin />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

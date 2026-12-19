import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE, whatsappLink } from '../config/site.ts'
import { CONTENT_MODE } from '../content/index.ts'
import { Toranam, WaIcon } from './Decor.tsx'
import { OwnerHighlight } from './OwnerHighlight.tsx'
import { useContent } from '../lib/useContent.ts'
import { formatTaLong, todayIST } from '../lib/dates.ts'

const NAV = [
  { to: '/home', label: 'முகப்பு', end: true },
  { to: '/rasi-palan', label: 'ராசி பலன்' },
  { to: '/home#panchangam', label: 'பஞ்சாங்கம்', hash: true },
  { to: '/blog', label: 'கட்டுரைகள்' },
  { to: '/videos', label: 'வீடியோக்கள்' },
  { to: '/consultation', label: 'ஆலோசனை' },
  { to: '/ai-jothidar', label: 'AI ஜோதிடர்' },
  { to: '/contact', label: 'தொடர்பு' },
]

export const POLICY_LINKS = [
  { to: '/about', ta: 'எங்களைப் பற்றி', en: 'About Us' },
  { to: '/contact', ta: 'தொடர்பு', en: 'Contact Us' },
  { to: '/pricing', ta: 'சேவைகள் & கட்டணம்', en: 'Services & Pricing' },
  { to: '/terms', ta: 'விதிமுறைகள்', en: 'Terms & Conditions' },
  { to: '/privacy', ta: 'தனியுரிமைக் கொள்கை', en: 'Privacy Policy' },
  { to: '/refund-policy', ta: 'பணம் திருப்பல் & ரத்து', en: 'Refund & Cancellation' },
  { to: '/service-delivery', ta: 'சேவை வழங்கல் கொள்கை', en: 'Service Delivery Policy' },
  { to: '/disclaimer', ta: 'பொறுப்புத் துறப்பு', en: 'Disclaimer' },
]

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 60)
      return () => window.clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname, hash } = useLocation()
  return (
    <>
      {NAV.map((n) =>
        n.hash ? (
          <Link key={n.to} to={n.to} onClick={onNavigate} className={pathname === '/home' && hash === '#panchangam' ? 'on' : ''}>
            {n.label}
          </Link>
        ) : (
          <NavLink key={n.to} to={n.to} end={n.end} onClick={onNavigate} className={({ isActive }) => (isActive && !(n.end && hash === '#panchangam') ? 'on' : '')}>
            {n.label}
          </NavLink>
        ),
      )}
    </>
  )
}

/** Compact strip with today's panchangam highlights (links to the Panchangam section). */
function AuspiciousBar() {
  const { data } = useContent((r) => r.getTodayPanchangam(), 'pan')
  const items: [string, string | undefined][] = [
    ['📅', formatTaLong(data?.date ?? todayIST())],
    ['திதி', data?.tithi?.replace(/^\s*\[மாதிரி\s*\/\s*SAMPLE\]\s*/, '')],
    ['நட்சத்திரம்', data?.nakshatram],
    ['நல்ல நேரம்', data?.nallaNeram],
    ['ராகு காலம்', data?.rahuKalam],
  ]
  return (
    <Link to="/home#panchangam" className="aus-bar" aria-label="இன்றைய பஞ்சாங்கம் — விவரம்">
      <span className="aus-inner">
        <span className="aus-om" aria-hidden="true">ௐ</span>
        {items.filter(([, v]) => v).map(([k, v]) => (
          <span key={k} className="aus-item"><b>{k}</b> {v}</span>
        ))}
        {data?.isSample && <span className="aus-sample">மாதிரி</span>}
      </span>
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const close = useCallback(() => setOpen(false), [])
  // Close the drawer whenever the route changes (back/forward included), without an effect.
  const routeKey = `${pathname}${hash}`
  const [lastRoute, setLastRoute] = useState(routeKey)
  if (lastRoute !== routeKey) {
    setLastRoute(routeKey)
    if (open) setOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.classList.add('nav-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('nav-open')
    }
  }, [open, close])
  return (
    <>
      <Toranam />
      <AuspiciousBar />
      <header className="site-header">
        <div className="header-inner">
          <Link className="logo-link" to="/" aria-label={`${SITE.brandTa} — முகப்பு`}>
            <img src="/brand/header-lockup-cream.webp" width="720" height="130" alt={`${SITE.brandTa} by ${SITE.businessName} · ${SITE.businessNameTa}`} />
          </Link>
          <nav className="main" aria-label="முதன்மை">
            <NavItems />
          </nav>
          <a className="btn btn-wa header-cta" href={whatsappLink(`வணக்கம் ${SITE.businessName}. ஜோதிட ஆலோசனை பற்றி அறிய விரும்புகிறேன்.`)} target="_blank" rel="noopener">
            <WaIcon /> முன்பதிவு
          </a>
          <button type="button" className={`burger${open ? ' is-open' : ''}`} aria-label={open ? 'மெனுவை மூடு · Close menu' : 'மெனு · Open menu'} aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      <div className={`drawer-backdrop${open ? ' show' : ''}`} onClick={close} aria-hidden="true" />
      <aside id="mobile-drawer" className={`drawer${open ? ' open' : ''}`} aria-label="மொபைல் மெனு" aria-hidden={!open} inert={!open}>
        <div className="drawer-head">
          <img src="/brand/icon-192.png" width="44" height="44" alt="" />
          <div><strong>{SITE.brandTa}</strong><small>{SITE.businessNameTa}</small></div>
          <button type="button" className="drawer-x" onClick={close} aria-label="மூடு · Close">×</button>
        </div>
        <svg className="drawer-kolam" viewBox="0 0 240 16" aria-hidden="true"><path d="M0 8h96M144 8h96" stroke="#D4A017" strokeWidth="1.5" /><circle cx="120" cy="8" r="5" fill="none" stroke="#D4A017" strokeWidth="1.5" /><circle cx="106" cy="8" r="2.5" fill="#B3122E" /><circle cx="134" cy="8" r="2.5" fill="#B3122E" /></svg>
        <nav className="drawer-nav" aria-label="மொபைல் முதன்மை">
          <NavItems onNavigate={close} />
          <Link to="/pricing" onClick={close} className={pathname === '/pricing' ? 'on' : ''}>சேவைகள் & கட்டணம்</Link>
        </nav>
        <a className="btn btn-wa drawer-cta" href={whatsappLink(`வணக்கம் ${SITE.businessName}. ஜோதிட ஆலோசனை முன்பதிவு செய்ய விரும்புகிறேன்.`)} target="_blank" rel="noopener" onClick={close}>
          <WaIcon /> வாட்ஸ்அப்பில் முன்பதிவு · Book on WhatsApp
        </a>
        <p className="drawer-note">⏱ பணம் உறுதியான 2 மணி நேரத்தில் பதில் · 100% ஆன்லைன்</p>
      </aside>
    </>
  )
}

/** Floating WhatsApp quick-consult and back-to-top buttons. */
function FloatingUtils() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="float-utils">
      <button type="button" className={`to-top${showTop ? ' show' : ''}`} aria-label="மேலே செல் · Back to top" tabIndex={showTop ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5l7 7-1.4 1.4L13 8.8V20h-2V8.8l-4.6 4.6L5 12z" /></svg>
      </button>
      <a className="wa-float" href={whatsappLink(`வணக்கம் ${SITE.businessName}. ஜோதிட ஆலோசனை பற்றி அறிய விரும்புகிறேன்.`)} target="_blank" rel="noopener" aria-label="வாட்ஸ்அப்பில் ஆலோசனை · Chat on WhatsApp" data-tip="வாட்ஸ்அப் ஆலோசனை">
        <WaIcon />
      </a>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="site" id="site-footer">
      <div className="wrap foot-grid foot-grid-4">
        <div>
          <h3>{SITE.brandTa}</h3>
          <p>by {SITE.businessName}</p>
          <p>{SITE.businessNameTa}</p>
          <p>
            வாட்ஸ்அப் / தொலைபேசி: <a href={whatsappLink()} rel="noopener" target="_blank">{SITE.phone}</a>
          </p>
          <p>
            மின்னஞ்சல்: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
        <div>
          <h3>பக்கங்கள்</h3>
          <ul>
            <li><Link to="/home">முகப்பு</Link></li>
            <li><Link to="/rasi-palan">ராசி பலன்</Link></li>
            <li><Link to="/blog">கட்டுரைகள்</Link></li>
            <li><Link to="/videos">வீடியோக்கள்</Link></li>
            <li><Link to="/consultation">ஆலோசனை</Link></li>
            <li><Link to="/ai-jothidar">AI ஜோதிடர்</Link></li>
          </ul>
        </div>
        <div>
          <h3>கொள்கைகள் · Policies</h3>
          <ul>
            {POLICY_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.ta} <span className="en-inline">· {l.en}</span></Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>குறிப்பு</h3>
          <p>ஜோதிட வழிகாட்டல் ஆலோசனை மட்டுமே; மருத்துவ, சட்ட அல்லது நிதி ஆலோசனை அல்ல. <Link to="/disclaimer">மேலும்</Link></p>
          {CONTENT_MODE === 'sample' && (
            <p>இந்த முன்னோட்டத்தில் உள்ள ராசி பலன், பஞ்சாங்கம் மற்றும் கட்டுரை உரை அனைத்தும் மாதிரி மட்டும் — உண்மையான கணிப்பு அல்ல.</p>
          )}
        </div>
      </div>
      <div className="wrap"><OwnerHighlight className="owner-highlight-footer" /></div>
      <p className="tiny">
        © {new Date().getFullYear()} {SITE.businessName} · {SITE.brandTa} · {SITE.businessNameTa}
      </p>
    </footer>
  )
}

export function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingUtils />
    </>
  )
}

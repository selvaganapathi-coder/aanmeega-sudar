import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE, whatsappLink } from '../config/site.ts'
import { CONTENT_MODE } from '../content/index.ts'
import { Toranam } from './Decor.tsx'

const NAV = [
  { to: '/', label: 'முகப்பு', end: true },
  { to: '/rasi-palan', label: 'ராசி பலன்' },
  { to: '/#panchangam', label: 'பஞ்சாங்கம்', hash: true },
  { to: '/blog', label: 'கட்டுரைகள்' },
  { to: '/videos', label: 'வீடியோக்கள்' },
  { to: '/consultation', label: 'ஆலோசனை' },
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

export function Header() {
  const { pathname, hash } = useLocation()
  return (
    <>
      <Toranam />
      <header className="site-header">
        <div className="header-inner">
          <Link className="logo-link" to="/" aria-label={`${SITE.brandTa} — முகப்பு`}>
            <img src="/brand/header-lockup-cream.webp" width="720" height="130" alt={`${SITE.brandTa} by ${SITE.businessName} · ${SITE.businessNameTa}`} />
          </Link>
          <nav className="main" aria-label="முதன்மை">
            {NAV.map((n) =>
              n.hash ? (
                <Link key={n.to} to={n.to} className={pathname === '/' && hash === '#panchangam' ? 'on' : ''}>
                  {n.label}
                </Link>
              ) : (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) => (isActive && !(n.end && hash === '#panchangam') ? 'on' : '')}
                >
                  {n.label}
                </NavLink>
              ),
            )}
          </nav>
        </div>
      </header>
    </>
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
          <p>முகவரி / Address: {SITE.address}</p>
        </div>
        <div>
          <h3>பக்கங்கள்</h3>
          <ul>
            <li><Link to="/">முகப்பு</Link></li>
            <li><Link to="/rasi-palan">ராசி பலன்</Link></li>
            <li><Link to="/blog">கட்டுரைகள்</Link></li>
            <li><Link to="/videos">வீடியோக்கள்</Link></li>
            <li><Link to="/consultation">ஆலோசனை</Link></li>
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
    </>
  )
}

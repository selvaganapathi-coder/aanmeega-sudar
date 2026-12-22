import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE, whatsappLink } from '../config/site.ts'
import { CONTENT_MODE } from '../content/index.ts'
import { Toranam, WaIcon } from './Decor.tsx'
import { OwnerHighlight } from './OwnerHighlight.tsx'
import { LanguageSwitcher } from './LanguageSwitcher.tsx'
import { useContent } from '../lib/useContent.ts'
import { formatLong, todayIST } from '../lib/dates.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { trackPageView } from '../lib/pageViews.ts'

function PageViewTracker() {
  const { pathname } = useLocation()
  const { lang } = useI18n()
  useEffect(() => {
    trackPageView(pathname, lang)
  }, [pathname, lang])
  return null
}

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
  const { t, lp } = useI18n()
  const NAV = [
    { to: lp('/'), label: t.navHome, end: true },
    { to: lp('/rasi-palan'), label: t.navRasi },
    { to: lp('/#panchangam'), label: t.navPanchangam, hash: true },
    { to: lp('/blog'), label: t.navBlog },
    { to: lp('/videos'), label: t.navVideos },
    { to: lp('/consultation'), label: t.navConsult },
    { to: lp('/jathagam'), label: t.navAi },
    { to: lp('/contact'), label: t.navContact },
  ]
  const homePath = lp('/')
  return (
    <>
      {NAV.map((n) =>
        n.hash ? (
          <Link key={n.to} to={n.to} onClick={onNavigate} className={pathname === homePath && hash === '#panchangam' ? 'on' : ''}>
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

function BrandLockup({ className }: { className?: string }) {
  return (
    <img
      className={className}
      src="/brand/header-lockup-cream.webp"
      width={720}
      height={130}
      alt={`${SITE.brandEn} by ${SITE.businessName} · ${SITE.businessNameTa}`}
      decoding="async"
    />
  )
}

function AuspiciousItems({ items, sample }: { items: [string, string][]; sample?: string }) {
  return (
    <>
      <span className="aus-om" aria-hidden="true">ௐ</span>
      {items.map(([k, v]) => (
        <span key={k} className="aus-item"><b>{k}</b> {v}</span>
      ))}
      {sample && <span className="aus-sample">{sample}</span>}
    </>
  )
}

function AuspiciousBar() {
  const { data } = useContent((r) => r.getTodayPanchangam(), 'pan')
  const { t, lp, lang } = useI18n()
  const trackRef = useRef<HTMLSpanElement>(null)
  const [paused, setPaused] = useState(false)
  const items: [string, string][] = (
    [
      ['📅', formatLong(data?.date ?? todayIST(), lang)],
      [t.tithi, data?.tithi?.replace(/^\s*\[மாதிரி\s*\/\s*SAMPLE\]\s*/, '')],
      [t.nakshatra, data?.nakshatram],
      [t.nallaNeram, data?.nallaNeram],
      [t.rahuKalam, data?.rahuKalam],
    ] as [string, string | undefined][]
  ).filter((row): row is [string, string] => Boolean(row[1]))

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const apply = () => {
      const half = track.scrollWidth / 2
      const seconds = Math.max(24, Math.min(56, half / 38))
      track.style.animationDuration = `${seconds}s`
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(track)
    return () => ro.disconnect()
  }, [lang, data?.date, data?.tithi, data?.nakshatram, data?.nallaNeram, data?.rahuKalam])

  return (
    <Link
      to={lp('/#panchangam')}
      className={`aus-bar${paused ? ' is-paused' : ''}`}
      aria-label={t.panchangamKicker}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onPointerDown={() => setPaused(true)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="aus-track" ref={trackRef}>
        <span className="aus-inner">
          <AuspiciousItems items={items} sample={data?.isSample ? t.sampleTag : undefined} />
        </span>
        <span className="aus-inner" aria-hidden="true">
          <AuspiciousItems items={items} sample={data?.isSample ? t.sampleTag : undefined} />
        </span>
      </span>
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const { t, lp, brand, business } = useI18n()
  const close = useCallback(() => setOpen(false), [])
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
          <Link className="logo-link" to={lp('/')} aria-label={`${SITE.brandEn} — ${t.navHome}`}>
            <BrandLockup />
          </Link>
          <nav className="main" aria-label={t.navHome}>
            <NavItems />
          </nav>
          <LanguageSwitcher compact />
          <a className="btn btn-wa header-cta" href={whatsappLink(`Vanakkam ${SITE.businessName}.`)} target="_blank" rel="noopener">
            <WaIcon /> {t.book}
          </a>
          <button type="button" className={`burger${open ? ' is-open' : ''}`} aria-label={open ? t.closeMenu : t.openMenu} aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      <div className={`drawer-backdrop${open ? ' show' : ''}`} onClick={close} aria-hidden="true" />
      <aside id="mobile-drawer" className={`drawer${open ? ' open' : ''}`} aria-label={t.openMenu} aria-hidden={!open} inert={!open}>
        <div className="drawer-head">
          <img src="/brand/icon-192.png" width="44" height="44" alt="" />
          <div><strong>{brand}</strong><small>{business} · {SITE.businessName}</small></div>
          <button type="button" className="drawer-x" onClick={close} aria-label={t.close}>×</button>
        </div>
        <svg className="drawer-kolam" viewBox="0 0 240 16" aria-hidden="true"><path d="M0 8h96M144 8h96" stroke="#D4A017" strokeWidth="1.5" /><circle cx="120" cy="8" r="5" fill="none" stroke="#D4A017" strokeWidth="1.5" /><circle cx="106" cy="8" r="2.5" fill="#B3122E" /><circle cx="134" cy="8" r="2.5" fill="#B3122E" /></svg>
        <div className="drawer-lang"><LanguageSwitcher /></div>
        <nav className="drawer-nav" aria-label={t.openMenu}>
          <NavItems onNavigate={close} />
          <Link to={lp('/pricing')} onClick={close} className={pathname === lp('/pricing') ? 'on' : ''}>{t.navServices}</Link>
        </nav>
        <a className="btn btn-wa drawer-cta" href={whatsappLink(`Vanakkam ${SITE.businessName}.`)} target="_blank" rel="noopener" onClick={close}>
          <WaIcon /> {t.bookWa}
        </a>
        <p className="drawer-note">{SITE.brandEn} · {SITE.businessName} · {SITE.ownerName}</p>
      </aside>
    </>
  )
}

function FloatingUtils() {
  const [showTop, setShowTop] = useState(false)
  const { t } = useI18n()
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="float-utils">
      <button type="button" className={`to-top${showTop ? ' show' : ''}`} aria-label={t.backToTop} tabIndex={showTop ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5l7 7-1.4 1.4L13 8.8V20h-2V8.8l-4.6 4.6L5 12z" /></svg>
      </button>
      <a className="wa-float" href={whatsappLink(`Vanakkam ${SITE.businessName}.`)} target="_blank" rel="noopener" aria-label={t.waConsult} data-tip={t.waConsult}>
        <WaIcon />
      </a>
    </div>
  )
}

export const POLICY_LINKS: { to: string; key?: 'aboutTitle' | 'contactTitle' | 'navServices'; ta?: string; en?: string }[] = [
  { to: '/about', key: 'aboutTitle' },
  { to: '/contact', key: 'contactTitle' },
  { to: '/pricing', key: 'navServices' },
  { to: '/terms', ta: 'விதிமுறைகள்', en: 'Terms & Conditions' },
  { to: '/privacy', ta: 'தனியுரிமைக் கொள்கை', en: 'Privacy Policy' },
  { to: '/refund-policy', ta: 'பணம் திருப்பல் & ரத்து', en: 'Refund & Cancellation' },
  { to: '/service-delivery', ta: 'சேவை வழங்கல் கொள்கை', en: 'Service Delivery Policy' },
  { to: '/disclaimer', ta: 'பொறுப்புத் துறப்பு', en: 'Disclaimer' },
]

export function Footer() {
  const { t, lp, brand, business, lang } = useI18n()
  return (
    <footer className="site" id="site-footer">
      <div className="wrap foot-grid foot-grid-4">
        <div>
          <Link className="footer-brand" to={lp('/')}>
            <img src="/brand/icon-192.png" width="56" height="56" alt="" />
            <span>
              <strong>{SITE.brandEn}</strong>
              <small>{brand}</small>
            </span>
          </Link>
          <p>{t.byBusiness} {SITE.businessName}</p>
          <p>{business === SITE.businessNameTa ? business : `${business} · ${SITE.businessNameTa}`}</p>
          <p>
            {t.whatsappPhone}: <a href={whatsappLink()} rel="noopener" target="_blank">{SITE.phone}</a>
          </p>
          <p>
            {t.email}: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
        <div>
          <h3>{t.footerPages}</h3>
          <ul>
            <li><Link to={lp('/')}>{t.navHome}</Link></li>
            <li><Link to={lp('/rasi-palan')}>{t.navRasi}</Link></li>
            <li><Link to={lp('/blog')}>{t.navBlog}</Link></li>
            <li><Link to={lp('/videos')}>{t.navVideos}</Link></li>
            <li><Link to={lp('/consultation')}>{t.navConsult}</Link></li>
            <li><Link to={lp('/jathagam')}>{t.navAi}</Link></li>
            <li><Link to={lp('/pricing')}>{t.navServices}</Link></li>
          </ul>
        </div>
        <div>
          <h3>{t.footerPolicies}</h3>
          <ul>
            {POLICY_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={lp(l.to)}>{'key' in l && l.key ? t[l.key] : lang === 'ta' ? l.ta : l.en}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{t.footerNote}</h3>
          <p>{t.footerDisclaimer} <Link to={lp('/disclaimer')}>{t.readMore}</Link></p>
          {CONTENT_MODE === 'sample' && (
            <p>{t.sampleBanner}</p>
          )}
          <p className="footer-langs">
            <LanguageSwitcher />
          </p>
        </div>
      </div>
      <div className="wrap"><OwnerHighlight className="owner-highlight-footer" /></div>
      <p className="tiny">
        © {new Date().getFullYear()} {SITE.brandEn} · {SITE.businessName} · {SITE.ownerName} · {SITE.brandTa} · {SITE.businessNameTa}
      </p>
    </footer>
  )
}

export function Layout() {
  return (
    <>
      <ScrollManager />
      <PageViewTracker />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingUtils />
    </>
  )
}

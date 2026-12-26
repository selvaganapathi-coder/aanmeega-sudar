import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE, whatsappLink } from '../config/site.ts'
import { SocialLinks } from './SocialLinks.tsx'
import { CONTENT_MODE } from '../content/index.ts'
import { WaIcon } from './Decor.tsx'
import { OwnerHighlight } from './OwnerHighlight.tsx'
import { LanguageSwitcher } from './LanguageSwitcher.tsx'
import { useContent } from '../lib/useContent.ts'
import { formatLong, todayIST } from '../lib/dates.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { trackPageView } from '../lib/pageViews.ts'
import { localizePanchangamValue } from '../i18n/lucky.ts'
import { stripLangPrefix } from '../i18n/paths.ts'
import { USEFUL_LINKS } from '../i18n/usefulLinks.ts'
import { PEYARCHI_HUBS } from '../content/peyarchiData.ts'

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

function ReadingPageClass() {
  const { pathname } = useLocation()
  useEffect(() => {
    const bare = stripLangPrefix(pathname).path
    const reading = /^\/rasi-palan(\/.*)?$/.test(bare) || /^\/blog(\/.*)?$/.test(bare)
    document.body.classList.toggle('reading-page', reading)
    return () => document.body.classList.remove('reading-page')
  }, [pathname])
  return null
}

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const { t, lp } = useI18n()
  const NAV = [
    { to: lp('/'), label: t.navHome, end: true },
    { to: lp('/rasi-palan'), label: t.navRasi },
    { to: lp('/panchangam'), label: t.navPanchangam },
    { to: lp('/tamil-calendar'), label: t.navCalendar },
    { to: lp('/jathagam'), label: t.navAi },
    { to: lp('/consultation'), label: t.navConsult },
  ]
  return (
    <>
      {NAV.map((n) => (
        <NavLink key={n.to} to={n.to} end={n.end} onClick={onNavigate} className={({ isActive }) => (isActive ? 'on' : '')}>
          {n.label}
        </NavLink>
      ))}
    </>
  )
}

function UsefulLinksDropdown() {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const { lang, lp } = useI18n()
  const { pathname } = useLocation()
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    if (open) setOpen(false)
  }
  const copy = USEFUL_LINKS[lang]
  const bare = stripLangPrefix(pathname).path
  const isChildActive = copy.groups.some((g) => g.items.some((item) => bare === item.to || bare.startsWith(item.to + '/')))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [open])

  return (
    <div
      ref={wrapRef}
      className={`nav-dropdown${open ? ' is-open' : ''}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={`nav-dropdown-trigger${isChildActive ? ' on' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="useful-links-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <span>{copy.triggerLabel}</span>
        <svg className="nav-dropdown-caret" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>
      <div id="useful-links-panel" className="nav-dropdown-bridge" role="region" aria-label={copy.ariaLabel}>
        <div className="nav-dropdown-panel">
          {copy.groups.map((group) => (
            <div className="nav-dd-group" key={group.id}>
              <h3 className="nav-dd-heading">{group.heading}</h3>
              <ul className="nav-dd-list">
                {group.items.map((item) => {
                  const active = bare === item.to || bare.startsWith(item.to + '/')
                  return (
                    <li key={item.to}>
                      <Link to={lp(item.to)} className={active ? 'on' : ''} onClick={() => setOpen(false)}>
                        <span>{item.label}</span>
                        {item.badge && <span className="nav-dd-badge">{item.badge}</span>}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MobileUsefulLinks({ onNavigate }: { onNavigate: () => void }) {
  const [expanded, setExpanded] = useState(true)
  const { lang, lp } = useI18n()
  const { pathname } = useLocation()
  const copy = USEFUL_LINKS[lang]
  const bare = stripLangPrefix(pathname).path

  return (
    <div className="drawer-useful">
      <button
        type="button"
        className="drawer-useful-btn"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
      >
        <span>{copy.triggerLabel}</span>
        <span aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      {expanded && (
        <div className="drawer-useful-body">
          {copy.groups.map((group) => (
            <div className="drawer-useful-group" key={group.id}>
              <h4>{group.heading}</h4>
              {group.items.map((item) => {
                const active = bare === item.to || bare.startsWith(item.to + '/')
                return (
                  <Link key={item.to} to={lp(item.to)} className={active ? 'on' : ''} onClick={onNavigate}>
                    <span>{item.label}</span>
                    {item.badge && <span className="nav-dd-badge">{item.badge}</span>}
                  </Link>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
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
        <span key={k} className="aus-item" {...(k === '📅' ? { 'data-today-date': '' } : {})}><b>{k}</b> {v}</span>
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
      [t.tithi, localizePanchangamValue(data?.tithi, lang)],
      [t.nakshatra, localizePanchangamValue(data?.nakshatram, lang)],
      [t.nallaNeram, localizePanchangamValue(data?.nallaNeram, lang)],
      [t.rahuKalam, localizePanchangamValue(data?.rahuKalam, lang)],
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
      to={lp('/panchangam')}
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
      <AuspiciousBar />
      <header className="site-header">
        <div className="header-inner">
          <Link className="logo-link" to={lp('/')} aria-label={`${SITE.brandEn} — ${t.navHome}`}>
            <BrandLockup />
          </Link>
          <nav className="main" aria-label={t.navHome}>
            <NavItems />
            <UsefulLinksDropdown />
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
        <div className="drawer-lang"><LanguageSwitcher /></div>
        <nav className="drawer-nav" aria-label={t.openMenu}>
          <NavItems onNavigate={close} />
          <MobileUsefulLinks onNavigate={close} />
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
  { to: '/terms', ta: 'விதிமுறைகள்', en: 'Terms & Conditions' },
  { to: '/privacy', ta: 'தனியுரிமைக் கொள்கை', en: 'Privacy Policy' },
  { to: '/refund-policy', ta: 'பணம் திருப்பல் & ரத்து', en: 'Refund & Cancellation' },
  { to: '/service-delivery', ta: 'சேவை வழங்கல் கொள்கை', en: 'Service Delivery Policy' },
  { to: '/disclaimer', ta: 'பொறுப்புத் துறப்பு', en: 'Disclaimer' },
]

export function Footer() {
  const { t, lp, lang } = useI18n()
  return (
    <footer className="site" id="site-footer">
      <div className="wrap">
        <OwnerHighlight className="owner-highlight-footer" />
        <hr className="foot-rule" />
        <div className="foot-grid">
          <div>
            <h3>{t.footerPages}</h3>
            <ul>
              <li><Link to={lp('/')}>{t.navHome}</Link></li>
              <li><Link to={lp('/rasi-palan')}>{t.navRasi}</Link></li>
              <li><Link to={lp('/panchangam')}>{t.navPanchangam}</Link></li>
              <li><Link to={lp('/thirumana-porutham')}>{lang === 'ta' ? 'திருமண பொருத்தம்' : 'Marriage matching'}</Link></li>
              <li><Link to={lp('/rasi-palan/vara-palan')}>{lang === 'ta' ? 'வார ராசி பலன்' : 'Weekly rasi palan'}</Link></li>
              <li><Link to={lp('/rasi-palan/matha-palan')}>{lang === 'ta' ? 'மாத ராசி பலன்' : 'Monthly rasi palan'}</Link></li>
              <li><Link to={lp('/tamil-calendar')}>{t.navCalendar}</Link></li>
              <li><Link to={lp('/rasi-palan-2027')}>{lang === 'ta' ? '2027 ராசி பலன்' : '2027 rasi palan'}</Link></li>
              <li><Link to={lp('/guru-peyarchi-2027')}>{PEYARCHI_HUBS.guru.shortName[lang]}</Link></li>
              <li><Link to={lp('/rahu-ketu-peyarchi-2026-2028')}>{PEYARCHI_HUBS.rahuKetu.shortName[lang]}</Link></li>
              <li><Link to={lp('/sani-peyarchi-2027-2028')}>{PEYARCHI_HUBS.sani.shortName[lang]}</Link></li>
              <li><Link to={lp('/aanmeegam')}>{lang === 'ta' ? 'ஆன்மீகம் & விரத வழிகாட்டி' : 'Aanmeegam & Spiritual Hub'}</Link></li>
              <li><Link to={lp('/jathagam')}>{t.navAi}</Link></li>
              <li><Link to={lp('/consultation')}>{t.navConsult}</Link></li>
              <li><Link to={lp('/pricing')}>{t.navServices}</Link></li>
              <li><Link to={lp('/blog')}>{t.navBlog}</Link></li>
              <li><Link to={lp('/videos')}>{t.navVideos}</Link></li>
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
          <div className="footer-note-col">
            <h3>{t.language} & {t.footerNote}</h3>
            <p>{t.footerDisclaimer} <Link to={lp('/disclaimer')}>{t.readMore}</Link></p>
            {CONTENT_MODE === 'sample' && (
              <p>{t.sampleBanner}</p>
            )}
            <p className="footer-langs footer-lang-select">
              <LanguageSwitcher />
            </p>
            <SocialLinks variant="dark" className="footer-social" />
          </div>
        </div>
      </div>
      <p className="tiny">
        © {new Date().getFullYear()} {SITE.brandEn} · {SITE.businessName} · {SITE.ownerName} · <span lang="ta">{SITE.brandTa}</span> · <span lang="ta">{SITE.businessNameTa}</span>
      </p>
    </footer>
  )
}

export function Layout() {
  return (
    <>
      <ScrollManager />
      <PageViewTracker />
      <ReadingPageClass />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingUtils />
    </>
  )
}

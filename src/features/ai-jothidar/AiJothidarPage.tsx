// /ai-jothidar — AI ஜோதிடர்: birth details → exact Lahiri chart → paid Q&A in the owner's answer format,
// Jathagam PDF, one-time services and subscription plans. Uses the site's layout, components and theme.
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '../../components/Seo.tsx'
import { DeepamDivider, PageHero, WaIcon } from '../../components/Decor.tsx'
import { OwnerHighlight } from '../../components/OwnerHighlight.tsx'
import { SITE, whatsappLink } from '../../config/site.ts'
import { computeChart, currentPeriods, fmtDate, fmtDeg, type BirthInput, type Chart } from './astro/core.ts'
import { PLANETS, PLANET_TA, RASI_TA, NAK_TA, DASA_TA, type PlanetKey } from './astro/names.ts'
import { buildFacts, transitFacts, BLOCKED, dignity } from './astro/facts.ts'
import { renderSections, plainText, type AnswerDoc } from './astro/answer.ts'
import { panchangAt, panchangLines } from './astro/panchang.ts'
import { LAGNA_TA, yearPalan } from './astro/palan.ts'
import { southChartSVG } from './chartSvg.ts'
import { AJ_GROUPS, AJ_MENU, ajItem } from './catalog.ts'
import { AJ_CONFIG } from './config.ts'
import { getBackend, hasUnlimited, itemPrice, itemTitle, unlockedIn, type Account, type AutoSub, type Order, type QRow, type Usage } from './backend.ts'
import { generateAnswer } from './ai.ts'
import { DEFAULT_PLANS, FESTIVAL_PARIHARA, activePlans, pdfAllowance, canSee, expiryNotice, goodDays, monthlyPalan, planItemId, todayPalan, type PlansConfig } from './subscriptions.ts'
import './jothidar.css'

interface Profile extends BirthInput { id: string }
type Tab = 'chart' | 'ask' | 'plans' | 'services' | 'account'
const TABS: [Tab, string][] = [['chart', 'ஜாதகம்'], ['ask', 'AI ஜோதிடர் ஆலோசனை'], ['plans', 'சந்தா திட்டங்கள்'], ['services', 'சேவைகள்'], ['account', 'என் கணக்கு']]
const MORE: [Tab, string][] = [['plans', 'சந்தா திட்டங்கள்'], ['services', 'சேவைகள்'], ['account', 'என் கணக்கு']]
const NO_USAGE: Usage = { dailyLimit: 0, usedToday: 0, credits: 0, unlimited: false, unlimitedPlan: false, pdfLeft: 0, freeLeft: 1, freeTotal: 1, isGuest: true, guestFreeTotal: 1, signupBonus: 1 }
const hasPlan = (u: Usage) => u.unlimited || u.unlimitedPlan || u.dailyLimit > 0
const PKEY = 'aj.profiles'
const loadProfiles = (): Profile[] => { try { return JSON.parse(localStorage.getItem(PKEY) || '[]') as Profile[] } catch { return [] } }
const tm = (p: BirthInput) => (p.hh % 12 || 12) + ':' + String(p.mm).padStart(2, '0') + ' ' + (p.hh >= 12 ? 'PM' : 'AM')
const dt = (p: BirthInput) => String(p.d).padStart(2, '0') + '-' + String(p.m).padStart(2, '0') + '-' + p.y
const DIG: Record<string, string> = { exalted: 'உச்சம்', debilitated: 'நீசம்', own: 'ஆட்சி' }
const svg = (html: string) => ({ __html: html })

export default function AiJothidarPage() {
  const [params, setParams] = useSearchParams()
  const tab = (params.get('tab') as Tab) || 'chart'
  const go = useCallback((t: Tab, extra?: Record<string, string>) => setParams({ tab: t, ...extra }), [setParams])
  const backend = useMemo(() => getBackend(), [])
  const [profiles, setProfiles] = useState<Profile[]>(loadProfiles)
  const [activeId, setActiveId] = useState(() => localStorage.getItem('aj.active') || '')
  const [editing, setEditing] = useState(false)
  const [account, setAccount] = useState<Account>({ credits: 0, unlocks: {}, unlimitedUntil: 0, subs: {} })
  const [usage, setUsage] = useState<Usage>(NO_USAGE)
  const [plans, setPlans] = useState<PlansConfig>(DEFAULT_PLANS)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [buyId, setBuyId] = useState<string | null>(null)
  const [now] = useState(() => Date.now())

  const refresh = useCallback(async () => {
    await backend.claimMonthlyCredits().catch(() => 0)
    const [a, u, p] = await Promise.all([backend.account(), backend.usage(), backend.plans()])
    setAccount(a); setUsage(u); setPlans(p)
  }, [backend])
  useEffect(() => {
    let alive = true
    backend.init().then(refresh).then(() => { if (alive) setReady(true) }).catch((e: Error) => { if (alive) { setError(e.message); setReady(true) } })
    return () => { alive = false }
  }, [backend, refresh])

  const profile = profiles.find((p) => p.id === activeId) ?? profiles[0]
  const chart = useMemo(() => (profile ? computeChart(profile) : null), [profile])
  const saveProfile = (p: Profile) => {
    const next = profiles.some((x) => x.id === p.id) ? profiles.map((x) => (x.id === p.id ? p : x)) : [...profiles, p]
    setProfiles(next); setActiveId(p.id); setEditing(false)
    localStorage.setItem(PKEY, JSON.stringify(next)); localStorage.setItem('aj.active', p.id)
  }
  const pick = (id: string) => { setActiveId(id); localStorage.setItem('aj.active', id) }
  const notice = expiryNotice(plans, account.subs, now)

  return (
    <>
      <Seo path="/ai-jothidar" title="AI ஜோதிடர் · AI Jothidar" description={`${SITE.businessName} AI ஜோதிடர்: லாஹிரி அயனாம்சப்படி துல்லிய ஜாதகம், தசா புக்தி, கோசாரம், உங்கள் கேள்விகளுக்கு தமிழில் பாரம்பரிய முறையில் பதில், ஜாதக PDF.`} />
      {tab !== 'ask' && (tab === 'chart'
        ? <header className="aj-jhead"><h1>ஜாதகம்</h1><p>{!profile || editing ? 'பிறப்பு விவரங்களை உள்ளிடுங்கள். ஜாதகம் உடனே தயார்.' : 'உங்கள் ஜாதகம் · AI ஜோதிடர் ஆலோசனை'}</p></header>
        : <PageHero kicker={`AI Jothidar · ${SITE.businessName}`} title="AI ஜோதிடர்" lead="உங்கள் பிறப்பு விவரங்களைக் கொண்டு துல்லியமான ஜாதகம் கணித்து, உங்கள் கேள்விகளுக்கு பாரம்பரிய முறையில் பதில் — தசா புக்தி, கோசாரம், சாதகமான காலங்கள், எளிய பரிகாரம்." />)}
      <section className={'block aj' + (tab === 'ask' ? ' aj-chatmode' : '')} style={{ paddingTop: 8 }}>
        <div className="wrap">
          {tab !== 'chart' && tab !== 'ask' && <DeepamDivider />}
          {backend.mode === 'local' && <p className="aj-sample">மாதிரி முறை — Supabase இணைக்கப்படவில்லை; கணக்கு, ஆர்டர்கள், கேள்விகள் இந்த உலாவியில் மட்டும் சேமிக்கப்படும். / Sample mode: data stays in this browser.</p>}
          {error && <p className="aj-warn">இணைப்புப் பிழை: {error}</p>}
          {notice && (
            <p className="aj-banner">
              {notice.expired ? `உங்கள் "${notice.plan.nameTa}" திட்டம் முடிந்துவிட்டது — இப்போது இலவச முறையில் உள்ளீர்கள்.` : `உங்கள் "${notice.plan.nameTa}" திட்டம் இன்னும் ${notice.days} நாளில் முடிகிறது.`}{' '}
              <button type="button" className="btn btn-primary aj-sm" onClick={() => setBuyId(planItemId(notice.plan.id))}>புதுப்பிக்க · Renew</button>
            </p>
          )}
          {tab !== 'chart' && tab !== 'ask' && (
          <div className="tabs aj-tabs" role="tablist">
            {TABS.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={tab === k} className={`tab${tab === k ? ' on' : ''}`} onClick={() => go(k)}>{l}</button>)}
          </div>
          )}
          {tab === 'chart' && ((!profile || editing) ? <>
            {!editing && <AiPromo usage={usage} ready={ready} onOpen={() => go('ask')} needChart={!profile} />}
            <BirthForm initial={editing ? profile : undefined} onSave={saveProfile} onCancel={profile ? () => setEditing(false) : undefined} /></> : chart && (
            <ChartView profiles={profiles} profile={profile} chart={chart} account={account} plans={plans} usage={usage} ready={ready} onPick={pick} onEdit={() => setEditing(true)} onNew={() => { setActiveId(''); setEditing(false); setProfiles((p) => p); go('chart', { new: '1' }) }} onBuy={setBuyId} onAsk={() => go('ask')} backend={backend} refresh={refresh} />
          ))}
          {tab === 'chart' && params.get('new') === '1' && profile && !editing && <BirthForm onSave={(p) => { saveProfile(p); go('chart') }} onCancel={() => go('chart')} />}
          {tab === 'chart' && <nav className="aj-more" aria-label="மேலும்">{MORE.map(([k, l]) => <button key={k} type="button" onClick={() => go(k)}>{l}</button>)}</nav>}
          {tab === 'ask' && (profile && chart ? <Ask profile={profile} chart={chart} usage={usage} plans={plans} ready={ready} backend={backend} refresh={refresh} onBuy={setBuyId} onPlans={() => go('plans')} profiles={profiles} onPick={pick} onBack={() => go('chart')} onTab={go} /> : <EmptyChart onGo={() => go('chart')} />)}
          {tab === 'plans' && <Plans plans={plans} account={account} chart={chart} onBuy={setBuyId} now={now} />}
          {tab === 'services' && <Services onBuy={setBuyId} backend={backend} ready={ready} />}
          {tab === 'account' && <AccountView backend={backend} account={account} usage={usage} plans={plans} ready={ready} refresh={refresh} />}
        </div>
      </section>
      {buyId && <BuySheet itemId={buyId} plans={plans} backend={backend} onClose={() => setBuyId(null)} onPaid={() => { void refresh() }} />}
    </>
  )
}

function EmptyChart({ onGo }: { onGo: () => void }) {
  return <div className="palan-panel aj-center"><p>முதலில் உங்கள் பிறப்பு விவரங்களை உள்ளிட்டு ஜாதகம் கணியுங்கள்.</p><button type="button" className="btn btn-primary" onClick={onGo}>ஜாதகம் கணி</button></div>
}

// ---------------- birth form ----------------
type Place = [string, string, number, number, number, string]
let placesCache: Promise<Place[]> | null = null
const loadPlaces = () => (placesCache ??= fetch(AJ_CONFIG.placesUrl).then((r) => r.json() as Promise<Place[]>))

// Indian states / union territories in Tamil, for plain-language place lists (display only).
const STATE_TA: Record<string, string> = {
  'Andaman and Nicobar': 'அந்தமான் நிக்கோபார்', 'Andhra Pradesh': 'ஆந்திரப் பிரதேசம்', 'Arunachal Pradesh': 'அருணாச்சலப் பிரதேசம்', Assam: 'அசாம்', Bihar: 'பீகார்', Chandigarh: 'சண்டிகர்',
  Chhattisgarh: 'சத்தீஸ்கர்', 'Dadra and Nagar Haveli and Daman and Diu': 'தாத்ரா & நகர் ஹவேலி, தமன் & தியூ', Delhi: 'தில்லி', Goa: 'கோவா', Gujarat: 'குஜராத்', Haryana: 'ஹரியானா',
  'Himachal Pradesh': 'இமாச்சலப் பிரதேசம்', 'Jammu and Kashmir': 'ஜம்மு காஷ்மீர்', Jharkhand: 'ஜார்கண்ட்', Karnataka: 'கர்நாடகா', Kerala: 'கேரளா', Ladakh: 'லடாக்', Lakshadweep: 'லட்சத்தீவு',
  'Madhya Pradesh': 'மத்தியப் பிரதேசம்', Maharashtra: 'மகாராஷ்டிரா', Manipur: 'மணிப்பூர்', Meghalaya: 'மேகாலயா', Mizoram: 'மிசோரம்', Nagaland: 'நாகாலாந்து', Odisha: 'ஒடிசா', Puducherry: 'புதுச்சேரி',
  Punjab: 'பஞ்சாப்', Rajasthan: 'ராஜஸ்தான்', Sikkim: 'சிக்கிம்', 'Tamil Nadu': 'தமிழ்நாடு', Telangana: 'தெலங்கானா', Tripura: 'திரிபுரா', 'Uttar Pradesh': 'உத்தரப் பிரதேசம்', Uttarakhand: 'உத்தரகண்ட்', 'West Bengal': 'மேற்கு வங்காளம்',
}
const stateTa = (s: string) => STATE_TA[s] || s
// Saved place text stays exactly as before ("Madurai, Tamil Nadu") so stored profiles and the chart header do not change.
const placeValue = (p: Place) => p[0] + (p[1] ? ', ' + p[1] : '')
const placeConfirm = (p: Place) => (p[5] || p[0]) + (p[1] ? ', ' + stateTa(p[1]) : '')
const normPlace = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ')
interface Picked { lat: number; lon: number; tz: number; confirm: string }

function BirthForm({ initial, onSave, onCancel }: { initial?: Profile; onSave: (p: Profile) => void; onCancel?: () => void }) {
  const [place, setPlace] = useState(initial?.place ?? '')
  // Coordinates are kept silently. A saved profile starts with its own saved coordinates.
  const [picked, setPicked] = useState<Picked | null>(initial ? { lat: initial.lat, lon: initial.lon, tz: initial.tz, confirm: initial.place } : null)
  const [hits, setHits] = useState<Place[]>([])
  const [msg, setMsg] = useState('')
  const [help, setHelp] = useState(false)
  const [busy, setBusy] = useState(false)
  const seq = useRef(0)
  // Saved profile being edited: also show its town in Tamil if the list knows it (display only; coordinates untouched).
  useEffect(() => {
    if (!initial) return
    loadPlaces().then((list) => {
      const m = list.find((p) => placeValue(p) === initial.place && p[2] === initial.lat && p[3] === initial.lon)
      if (m) setPicked((cur) => (cur && cur.confirm === initial.place ? { ...cur, confirm: placeConfirm(m) } : cur))
    }).catch(() => undefined)
  }, [initial])
  const search = (q: string) => {
    setPlace(q); setPicked(null); setMsg('')
    const id = ++seq.current
    const t = q.trim().toLowerCase(); if (t.length < 2) { setHits([]); return }
    loadPlaces().then((list) => {
      if (id !== seq.current) return
      const a = list.filter((p) => p[0].toLowerCase().startsWith(t) || (p[5] && p[5].startsWith(q.trim())))
      const b = a.length < 8 ? list.filter((p) => !a.includes(p) && (p[0].toLowerCase().includes(t) || (p[5] && p[5].includes(q.trim())))) : []
      setHits([...a, ...b].slice(0, 8))
    }).catch(() => setHits([]))
  }
  const choose = (p: Place) => {
    seq.current++
    setPlace(placeValue(p)); setPicked({ lat: p[2], lon: p[3], tz: 5.5, confirm: placeConfirm(p) }); setHits([]); setMsg(''); setHelp(false)
  }
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    let use = picked
    let placeText = place.trim()
    if (!use) {
      // Not tapped: accept only if the typed text is exactly one town (English or Tamil name); otherwise ask to tap it.
      const t = normPlace(place); setBusy(true)
      const list = await loadPlaces().catch(() => [] as Place[])
      setBusy(false)
      const exact = t ? list.filter((p) => normPlace(p[0]) === t || (p[5] && normPlace(p[5]) === t) || normPlace(placeValue(p)) === t) : []
      const coords = new Set(exact.map((p) => p[2] + ',' + p[3]))
      if (exact.length >= 1 && coords.size === 1) {
        const p = exact[0]; use = { lat: p[2], lon: p[3], tz: 5.5, confirm: placeConfirm(p) }
        setPlace(placeValue(p)); setPicked(use); setHits([]); placeText = placeValue(p)
      } else {
        setMsg(exact.length > 1 ? 'இந்தப் பெயரில் ஒன்றுக்கு மேற்பட்ட ஊர்கள் உள்ளன. பட்டியலில் இருந்து உங்கள் ஊரைத் தொட்டுத் தேர்ந்தெடுக்கவும்.' : 'பட்டியலில் இருந்து உங்கள் பிறந்த ஊரைத் தொட்டுத் தேர்ந்தெடுக்கவும். ஊர் பெயரைத் தட்டச்சு செய்தால் கீழே ஊர்களின் பட்டியல் வரும்.')
        if (exact.length > 1) setHits(exact.slice(0, 8))
        return
      }
    }
    const [y, m, d] = String(fd.get('date')).split('-').map(Number); const [hh, mm] = String(fd.get('time')).split(':').map(Number)
    onSave({ id: initial?.id ?? 'p' + Date.now().toString(36), name: String(fd.get('name')).trim(), gender: fd.get('gender') === 'f' ? 'f' : 'm', y, m, d, hh, mm, tz: use.tz, lat: use.lat, lon: use.lon, place: placeText })
  }
  return (
    <form className="palan-panel aj-form" id="aj-birth" onSubmit={submit} autoComplete="off">
      <h2>பிறப்பு விவரங்கள் <small lang="en">Birth details</small></h2>
      <label>பெயர் · Name<input name="name" required maxLength={40} defaultValue={initial?.name} placeholder="உதா: ரஞ்சனி" /></label>
      <div className="aj-seg"><label><input type="radio" name="gender" value="m" defaultChecked={initial?.gender !== 'f'} /> ஆண்</label><label><input type="radio" name="gender" value="f" defaultChecked={initial?.gender === 'f'} /> பெண்</label></div>
      <div className="aj-row">
        <label>பிறந்த தேதி · Date<input type="date" name="date" required min="1900-01-01" max="2100-12-31" defaultValue={initial ? initial.y + '-' + String(initial.m).padStart(2, '0') + '-' + String(initial.d).padStart(2, '0') : ''} /></label>
        <label>பிறந்த நேரம் · Time<input type="time" name="time" required defaultValue={initial ? String(initial.hh).padStart(2, '0') + ':' + String(initial.mm).padStart(2, '0') : ''} /></label>
      </div>
      <div className="aj-place">
        <label htmlFor="aj-place-in">பிறந்த ஊர் · Place</label>
        <input id="aj-place-in" name="place" required value={place} onChange={(e) => search(e.target.value)} placeholder="உதா: மதுரை / Madurai" autoComplete="off" />
        {hits.length > 0 && <div className="aj-sugg" role="listbox" aria-label="ஊர்கள்">{hits.map((p, i) => (
          <button key={i} type="button" role="option" aria-selected={false} onClick={() => choose(p)}>
            <b>{p[5] || p[0]}</b>{p[5] && p[5] !== p[0] ? <span className="aj-sugg-en" lang="en"> {p[0]}</span> : null}
            {p[1] && <small>{stateTa(p[1])}</small>}
          </button>))}</div>}
        {picked && hits.length === 0 && <p className="aj-picked" data-testid="aj-picked">தேர்ந்தெடுத்த ஊர்: <b>{picked.confirm}</b> ✓</p>}
        {msg && <p className="aj-warn aj-place-msg" role="alert" data-testid="aj-place-msg">{msg}</p>}
        <p className="note aj-place-hint">ஊர் பெயரைத் தட்டச்சு செய்து, கீழே வரும் பட்டியலில் உங்கள் ஊரைத் தொடுங்கள்.</p>
        <button type="button" className="aj-linkbtn" onClick={() => setHelp((h) => !h)} aria-expanded={help}>உங்கள் ஊர் பட்டியலில் இல்லையா?</button>
        {help && <div className="aj-help" data-testid="aj-place-help-box">
          <p>கவலை வேண்டாம். ஜாதகத்திற்கு அருகிலுள்ள பெரிய ஊர் போதும். உங்கள் ஊருக்கு அருகில் உள்ள பெரிய ஊரின் பெயரை மேலே தட்டச்சு செய்து, பட்டியலில் இருந்து அதைத் தொடுங்கள்.</p>
          <button type="button" className="btn btn-secondary aj-sm" onClick={() => { setPlace(''); setPicked(null); setHits([]); setMsg(''); (document.getElementById('aj-place-in') as HTMLInputElement | null)?.focus() }}>மீண்டும் தேடு</button>
        </div>}
      </div>
      <div className="aj-actions"><button className="btn btn-primary" type="submit" disabled={busy}>ஜாதகம் கணி · Compute chart</button>{onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>ரத்து</button>}</div>
    </form>
  )
}

// ---------------- AI highlight (approved design samples 01 & 02) ----------------
function AiPromo({ usage, ready, onOpen, needChart }: { usage: Usage; ready: boolean; onOpen: () => void; needChart?: boolean }) {
  const plan = hasPlan(usage)
  const guestOut = usage.isGuest && usage.freeLeft <= 0
  let main: string, sub: string
  if (plan) { main = '💬 AI ஜோதிடரிடம் கேளுங்கள்'; sub = 'உங்கள் சந்தா திட்டம் செயலில் உள்ளது' }
  else if (usage.freeLeft > 0 && usage.isGuest) { main = '💬 1 இலவச அரட்டை · கட்டணம் இல்லை'; sub = '1 Free Chat · No Payment' }
  else if (usage.freeLeft > 0) { main = '💬 உள்நுழைவு இலவச அரட்டை · 1 மீதம்'; sub = 'Sign-in Free Chat · No Payment' }
  else if (guestOut) { main = 'Google மூலம் உள்நுழைந்து +1 இலவச அரட்டை பெறுங்கள்'; sub = 'Sign in with Google · 1 more free chat' }
  else { main = '💬 AI ஜோதிடரிடம் கேளுங்கள்'; sub = 'மாதச் சந்தா திட்டங்களைப் பாருங்கள்' }
  void ready
  const open = () => {
    onOpen()
    if (needChart) setTimeout(() => document.getElementById('aj-birth')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }
  return (
    <div className="aj-promo" data-testid="aj-promo">
      <span className="aj-promo-tag">புதியது · NEW</span>
      <h2>AI ஜோதிடர் ஆலோசனை</h2>
      <p className="aj-promo-en" lang="en">AI Astrologer Consultation</p>
      <p className="aj-promo-line">உங்கள் ஜாதகத்தைப் பார்த்து AI ஜோதிடர் தமிழில் பதில் சொல்லும்.</p>
      <button type="button" className="aj-promo-btn" data-testid="aj-promo-cta" onClick={open}>
        {needChart && !plan && usage.isGuest && usage.freeLeft > 0 ? <>💬 1 இலவச அரட்டை · கட்டணம் இல்லை<br /><span>1 Free Chat · No Payment</span></> : <>{main}<br /><span>{sub}</span></>}
      </button>
      {needChart && <p className="aj-promo-small">முதலில் கீழே பிறப்பு விவரங்களை உள்ளிட்டு ஜாதகம் கணியுங்கள்.</p>}
      {!needChart && !plan && usage.isGuest && usage.freeLeft > 0 && <p className="aj-promo-small">Google மூலம் உள்நுழைந்தால் +1 இலவச அரட்டை</p>}
      <p className="aj-promo-small">மோக்ஷிதா ஜோதிடம் · உரிமையாளர்: செல்வகணபதி</p>
    </div>
  )
}

// ---------------- chart ----------------
function Lock({ what, itemId, onBuy }: { what: string; itemId: string; onBuy: (id: string) => void }) {
  return <div className="aj-lock"><span>🔒 {what}</span><button type="button" className="btn btn-secondary aj-sm" onClick={() => onBuy(itemId)}>திறக்க ₹{ajItem(itemId)?.price}</button></div>
}
function ChartView(props: { profiles: Profile[]; profile: Profile; chart: Chart; account: Account; plans: PlansConfig; usage: Usage; ready: boolean; onPick: (id: string) => void; onEdit: () => void; onNew: () => void; onBuy: (id: string) => void; onAsk: () => void; backend: ReturnType<typeof getBackend>; refresh: () => Promise<void> }) {
  const { profiles, profile: p, chart: c, account, onBuy, backend } = props
  const cp = currentPeriods(c)
  const full = unlockedIn(account, 'jathagam') || pdfAllowance(props.plans, account.subs) > 0
  const [pdfBusy, setPdfBusy] = useState(false)
  const tr = useMemo(() => transitFacts(c), [c])
  const y2027 = useMemo(() => (unlockedIn(account, 'palan2027') ? yearPalan(c, 2027, 'ta') : null), [c, account])
  const makePdf = async () => {
    setPdfBusy(true)
    try {
      if (!(await backend.usePdf())) { onBuy('jathagam'); return }
      const f = buildFacts(c, 'என் ஜாதகத்தின் பொதுப் பலன் என்ன?', 'ta')
      const g = await generateAnswer(backend, 'pdf', f, false)
      const { buildPdf } = await import('./pdf.ts')
      const blob = await buildPdf(c, { lang: 'ta', palan: g.body, palanEngine: g.engine, include2027: unlockedIn(account, 'palan2027') })
      const name = 'Jathagam-' + p.name.replace(/[^\p{L}\p{M}\p{N}]+/gu, '_') + '.pdf'
      const file = new File([blob], name, { type: 'application/pdf' })
      if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: name }); return } catch { /* fall back to download */ } }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 1500)
    } finally { setPdfBusy(false); void props.refresh() }
  }
  return (
    <div className="aj-chart">
      <div className="palan-panel aj-head">
        <div><h2>{p.name}</h2><p className="note">{dt(p)} · {tm(p)} · {p.place}</p></div>
        <div className="aj-actions">
          {profiles.length > 1 && <select value={p.id} onChange={(e) => props.onPick(e.target.value)} aria-label="ஜாதகம்">{profiles.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>}
          <button type="button" className="btn btn-ghost aj-sm" onClick={props.onEdit}>திருத்து</button>
          <button type="button" className="btn btn-ghost aj-sm" onClick={props.onNew}>+ புதிய நபர்</button>
        </div>
      </div>
      <AiPromo usage={props.usage} ready={props.ready} onOpen={props.onAsk} />
      <div className="pan-grid aj-stats">
        <div className="pan-cell"><span>லக்னம்</span><b>{RASI_TA[c.lagna.rasi]}</b><small>{fmtDeg(c.lagna.deg)} · {NAK_TA[c.lagna.nak]} {c.lagna.pada}</small></div>
        <div className="pan-cell"><span>ராசி</span><b>{RASI_TA[c.planets.mo.rasi]}</b><small>சந்திரன் {fmtDeg(c.planets.mo.deg)}</small></div>
        <div className="pan-cell"><span>நட்சத்திரம்</span><b>{NAK_TA[c.planets.mo.nak]}</b><small>பாதம் {c.planets.mo.pada}</small></div>
        <div className="pan-cell"><span>நடப்பு தசை / புக்தி</span><b>{cp.md && DASA_TA[cp.md.lord]} / {cp.bh && DASA_TA[cp.bh.lord]}</b><small>புக்தி {cp.bh && fmtDate(cp.bh.end)} வரை</small></div>
      </div>
      <div className="aj-two">
        <div className="palan-panel"><h3>ராசி கட்டம்</h3><div className="aj-svg" dangerouslySetInnerHTML={svg(southChartSVG(c, 'rasi', 'ta'))} /></div>
        <div className="palan-panel"><h3>நவாம்சம்</h3>{full ? <div className="aj-svg" dangerouslySetInnerHTML={svg(southChartSVG(c, 'navamsa', 'ta'))} /> : <><div className="aj-svg aj-blur" dangerouslySetInnerHTML={svg(southChartSVG(c, 'navamsa', 'ta'))} /><Lock what="நவாம்சம், முழு தசா புக்தி & PDF" itemId="jathagam" onBuy={onBuy} /></>}</div>
      </div>
      <div className="palan-panel"><h3>கிரக நிலைகள்</h3>
        <div className="aj-tblwrap"><table className="aj-tbl"><thead><tr><th>கிரகம்</th><th>ராசி</th><th>பாகை</th><th>நட்சத்திரம்</th><th>பாவம்</th><th>பலம்</th></tr></thead><tbody>
          <tr><td>லக்னம்</td><td>{RASI_TA[c.lagna.rasi]}</td><td>{fmtDeg(c.lagna.deg)}</td><td>{NAK_TA[c.lagna.nak]} {c.lagna.pada}</td><td>1</td><td /></tr>
          {(PLANETS as PlanetKey[]).map((k) => { const b = c.planets[k]; const dg = dignity(k, b.rasi); return <tr key={k}><td>{PLANET_TA[k]}{b.retro && k !== 'ra' && k !== 'ke' ? ' (வ)' : ''}</td><td>{RASI_TA[b.rasi]}</td><td>{fmtDeg(b.deg)}</td><td>{NAK_TA[b.nak]} {b.pada}</td><td>{b.house}</td><td>{dg ? DIG[dg] : ''}</td></tr> })}
        </tbody></table></div>
        <p className="note">லாஹிரி அயனாம்சம் {fmtDeg(c.ayanamsa)} · பிறப்பு தசா இருப்பு: {DASA_TA[c.dasaBalance.lord]} {c.dasaBalance.years} வ {c.dasaBalance.months} மா {c.dasaBalance.days} நா</p>
      </div>
      <div className="palan-panel"><h3>விம்சோத்தரி தசா புக்தி</h3>
        <div className={full ? '' : 'aj-blur aj-blur-list'}>
          {c.dasa.slice(0, 9).map((md, i) => (
            <details key={i} className={`aj-dasa${md === cp.md ? ' cur' : ''}`} open={md === cp.md}>
              <summary><b>{DASA_TA[md.lord]} தசை</b><span>{fmtDate(md.start)} – {fmtDate(md.end)}</span></summary>
              {(md.sub ?? []).map((bh, j) => <div key={j} className={`aj-bh${bh === cp.bh ? ' cur' : ''}`}><span>{DASA_TA[bh.lord]} புக்தி</span><span>{fmtDate(bh.start)} – {fmtDate(bh.end)}</span></div>)}
            </details>))}
        </div>
        {!full && <Lock what="முழு தசா புக்தி அட்டவணை" itemId="jathagam" onBuy={onBuy} />}
      </div>
      <div className="palan-panel"><h3>இன்றைய கோசாரம்</h3><ul>{tr.map((x) => <li key={x.planet}>{x.textTa}</li>)}</ul></div>
      <div className="palan-panel"><h3>பொதுப் பலன்</h3><p>{LAGNA_TA[c.lagna.rasi]}</p></div>
      <div className="palan-panel"><h3>2027 ஆண்டு பலன்</h3>{y2027 ? <><ul>{y2027.transit.map((x, i) => <li key={i}>{x}</li>)}</ul><h4>2027 தசா புக்தி</h4><ul>{y2027.dasa.map((x, i) => <li key={i}>{x}</li>)}</ul></> : <Lock what="2027 கோசார பலன்" itemId="palan2027" onBuy={onBuy} />}</div>
      <div className="aj-actions aj-cta">
        <button type="button" className="btn btn-primary" onClick={makePdf} disabled={pdfBusy} id="aj-pdf">{pdfBusy ? 'PDF தயாராகிறது…' : 'ஜாதக PDF பதிவிறக்கம் / பகிர்'}</button>
        <button type="button" className="btn btn-secondary" onClick={props.onAsk}>AI ஜோதிடரிடம் கேளுங்கள்</button>
      </div>
    </div>
  )
}

// ---------------- Q&A ----------------
function AnswerCard({ doc, text }: { doc: AnswerDoc; text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <article className="aj-ans">
      {renderSections(doc).map((s, i) => {
        if (s.kind === 'head') return <header key={i}><h3>{s.title}</h3>{s.lines.map((l, j) => <p key={j} className={j === 0 ? 'sub' : 'q'}>{l}</p>)}</header>
        if (s.kind === 'foot') return <footer key={i}><b>{s.title}</b>{s.lines.map((l, j) => <p key={j}>{l}</p>)}</footer>
        if (s.kind === 'bullets') return <section key={i}><h4>{s.title}</h4><ul>{s.lines.map((l, j) => <li key={j}>{l}</li>)}</ul></section>
        return <section key={i} className={s.kind === 'numbered' ? 'win' : ''}><h4>{s.title}</h4>{s.lines.map((l, j) => <p key={j}>{l}</p>)}</section>
      })}
      <div className="aj-ans-act">
        <button type="button" className="btn btn-ghost aj-sm" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true)).catch(() => setCopied(false))}>{copied ? 'நகலெடுக்கப்பட்டது ✓' : 'நகல் · Copy'}</button>
        <a className="btn btn-wa aj-sm" href={'https://wa.me/?text=' + encodeURIComponent(text)} target="_blank" rel="noopener"><WaIcon /> WhatsApp-இல் பகிர்</a>
        {doc.engine !== 'ai' && <small className="note">{doc.engine === 'jothidar' ? 'ஜோதிடர் பதில்' : 'ஜாதக விதிகள் அடிப்படையில்'}</small>}
      </div>
    </article>
  )
}
interface Item { q: QRow; doc?: AnswerDoc; text?: string }
function GoogleIcon() {
  return <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z" /><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.7 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" /><path fill="#34A853" d="M24 48c6.3 0 11.6-2.1 15.5-5.7l-7.7-6c-2.1 1.4-4.8 2.3-7.8 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.1C6.5 42.6 14.6 48 24 48z" /></svg>
}
function GoogleSignIn({ backend, label }: { backend: ReturnType<typeof getBackend>; label?: string }) {
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  return (
    <div className="aj-gsign">
      <button type="button" className="aj-gbtn" data-testid="aj-google-signin" disabled={busy || backend.mode !== 'supabase'} onClick={() => { setBusy(true); setErr(''); backend.signInGoogle().catch((e: Error) => { setErr(e.message); setBusy(false) }) }}>
        <GoogleIcon /> <span>{label ?? 'Google மூலம் உள்நுழை'}<small>Sign in with Google</small></span>
      </button>
      {backend.mode !== 'supabase' && <small className="note">மாதிரி முறை: Google உள்நுழைவு Supabase இணைப்பில் மட்டும்.</small>}
      {err && <p className="aj-warn" role="alert">Google உள்நுழைவு இப்போது கிடைக்கவில்லை. சிறிது நேரம் கழித்து முயற்சிக்கவும்.</p>}
    </div>
  )
}

function Ask(props: { profile: Profile; chart: Chart; usage: Usage; plans: PlansConfig; ready: boolean; backend: ReturnType<typeof getBackend>; refresh: () => Promise<void>; onBuy: (id: string) => void; onPlans: () => void; profiles: Profile[]; onPick: (id: string) => void; onBack: () => void; onTab: (t: Tab) => void }) {
  const { profile, chart, usage, backend } = props
  const [items, setItems] = useState<Item[]>([])
  const [q, setQ] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ kind: 'warn' | 'limit' | 'trial' | 'guest'; text: string } | null>(null)
  const [lang, setLang] = useState<'ta' | 'en'>('ta')
  const endRef = useRef<HTMLDivElement>(null)
  const composerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = composerRef.current; if (!el) return
    const set = () => document.documentElement.style.setProperty('--aj-composer-h', el.offsetHeight + 'px')
    set(); const ro = new ResizeObserver(set); ro.observe(el)
    return () => { ro.disconnect(); document.documentElement.style.removeProperty('--aj-composer-h') }
  }, [])
  useEffect(() => {
    if (!props.ready) return
    let alive = true
    backend.myQuestions().then((qs) => { if (alive) setItems(qs.map((x) => { try { const doc = x.answer ? (JSON.parse(x.answer) as AnswerDoc) : undefined; return { q: x, doc, text: x.answerText } } catch { return { q: x, text: x.answerText } } })) }).catch(() => undefined)
    return () => { alive = false }
  }, [backend, props.ready])
  // Keep the newest answer fully visible above the composer.
  useEffect(() => { if (items.length || busy || msg) endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' }) }, [items.length, busy, msg])
  const left = Math.max(0, usage.dailyLimit - usage.usedToday)
  const plan = hasPlan(usage)
  const guest = usage.isGuest
  const guestOut = !plan && guest && usage.freeLeft <= 0
  const allOut = !plan && !guest && usage.freeLeft <= 0 && usage.credits <= 0
  const ask = async (e: FormEvent) => {
    e.preventDefault()
    const text = q.trim(); if (text.length < 4 || busy) return
    if (guestOut) { setMsg({ kind: 'guest', text: '' }); return }
    if (BLOCKED.test(text)) { setMsg({ kind: 'warn', text: 'மன்னிக்கவும், ஆயுள் / மரணம் தொடர்பான கணிப்புகளை நாங்கள் சொல்வதில்லை. வேறு கேள்வி கேளுங்கள் — கேள்வி கணக்கில் எடுக்கப்படவில்லை.' }); return }
    setBusy(true); setMsg(null)
    try {
      const f = buildFacts(chart, text, lang)
      const r = await backend.reserveQuestion(profile.name, text, lang, f.topic)
      const g = await generateAnswer(backend, r.qid, f, r.aiAllowed)
      const doc: AnswerDoc = { facts: f, body: g.body, engine: g.engine }
      const out = plainText(doc)
      await backend.saveAnswer(r.qid, { answerText: out, answer: JSON.stringify(doc), engine: g.engine }, { question: text, topic: f.topic, lang, profileName: profile.name, chartFacts: g.promptFacts, body: g.body, model: g.model, removedSentences: g.removed, aiError: g.error ?? null })
      setItems((xs) => [...xs, { q: { id: r.qid, userId: '', profileName: profile.name, question: text, lang, topic: f.topic, status: 'answered', createdAt: new Date().toISOString() }, doc, text: out }])
      setQ(''); await props.refresh()
    } catch (err) {
      const m = String((err as Error).message)
      await props.refresh().catch(() => undefined)
      if (/sign in for 1 more/i.test(m)) setMsg({ kind: 'guest', text: '' })
      else if (/limit|no-credits/i.test(m)) setMsg(!plan ? { kind: 'trial', text: /network/i.test(m) ? 'இந்த இணைய இணைப்பில் இன்றைய இலவச அரட்டைகள் முடிந்துவிட்டன. தொடர்ந்து கேட்க, கீழே உள்ள மாதச் சந்தாவில் சேருங்கள்.' : 'உங்கள் இலவச அரட்டைகள் முடிந்துவிட்டன. தொடர்ந்து கேட்க, கீழே உள்ள மாதச் சந்தாவில் சேருங்கள்.' } : { kind: 'limit', text: 'இன்றைய கேள்விகள் முடிந்துவிட்டன.' })
      else setMsg({ kind: 'warn', text: 'பிழை ஏற்பட்டது; மீண்டும் முயற்சிக்கவும். (' + m + ')' })
    } finally { setBusy(false) }
  }
  const chips = ['வேலை எப்போது கிடைக்கும்?', 'திருமணம் எப்போது?', 'பண நிலை எப்படி?', 'உடல்நலம்', 'தொழில் தொடங்க நல்ல காலம் எது?']
  const rasi = RASI_TA[chart.planets.mo.rasi]
  const showGuestSignIn = guestOut || msg?.kind === 'guest'
  return (
    <div className="aj-chat" data-testid="aj-chat">
      <div className="aj-chat-top">
        <button type="button" className="aj-back" onClick={props.onBack} aria-label="ஜாதகத்திற்குத் திரும்பு">←</button>
        <div className="aj-chat-title"><b>AI ஜோதிடர் ஆலோசனை</b><small>{profile.name} · {rasi} ராசி · {NAK_TA[chart.planets.mo.nak]}</small></div>
        {props.profiles.length > 1 && <select className="aj-chat-pick" value={profile.id} onChange={(e) => props.onPick(e.target.value)} aria-label="ஜாதகம்">{props.profiles.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>}
      </div>
      <div className="aj-status" data-testid="aj-quota" role="status">
        {plan
          ? (usage.unlimited || usage.unlimitedPlan ? '✨ உங்கள் சந்தா: வரம்பற்ற கேள்விகள்' : usage.dailyLimit > 0 ? '✨ உங்கள் சந்தா · இன்று மீதம்: ' + left + '/' + usage.dailyLimit + ' கேள்விகள்' : '✨ உங்கள் சந்தா செயலில் உள்ளது')
          : usage.freeLeft > 0 && guest ? '🎁 இலவச அரட்டை: ' + usage.freeLeft + ' மீதம் · கட்டணம் இல்லை (உள்நுழைந்தால் +1 இலவசம்)'
          : usage.freeLeft > 0 ? '🎁 உள்நுழைவு இலவச அரட்டை: ' + usage.freeLeft + ' மீதம்'
          : guest ? '🎁 இலவச அரட்டை முடிந்தது · Google மூலம் உள்நுழைந்து +1 இலவச அரட்டை பெறுங்கள்'
          : usage.credits > 0 ? 'கூடுதல் கிரெடிட்: ' + usage.credits : 'இலவச அரட்டைகள் முடிந்தன · கீழே மாதச் சந்தா திட்டங்கள்'}
        {usage.credits > 0 && (plan || usage.freeLeft > 0) && <> · கூடுதல் கிரெடிட்: {usage.credits}</>}
      </div>
      <div className="aj-thread aj-chat-body">
        <div className="aj-bot">🙏 வணக்கம் {profile.name}! நான் {SITE.businessNameTa} AI ஜோதிடர். உங்கள் ஜாதகத்தைப் பற்றி என்ன கேட்க விரும்புகிறீர்கள்?</div>
        {items.map((it) => (
          <div key={it.q.id} className="aj-pair">
            <div className="aj-me"><small>{it.q.profileName}</small>{it.q.question}</div>
            {it.doc && it.q.engine !== 'jothidar' ? <AnswerCard doc={it.doc} text={it.text ?? plainText(it.doc)} /> : it.text ? <pre className="aj-plain">{it.text}</pre> : <div className="aj-bot">⏳ பதில் தயாராகிறது</div>}
          </div>
        ))}
        {busy && <div className="aj-bot aj-typing">🪔 ஜாதகத்தை ஆராய்கிறேன்…</div>}
        {showGuestSignIn && (
          <div className="aj-bot aj-signin-card" data-testid="aj-guest-signin">
            <p><b>உங்கள் 1 இலவச அரட்டை முடிந்தது.</b></p>
            <p>Google மூலம் உள்நுழைந்தால் <b>+1 இலவச அரட்டை</b> — கட்டணம் இல்லை.</p>
            <GoogleSignIn backend={backend} label="Google மூலம் உள்நுழைந்து +1 இலவச அரட்டை பெறுங்கள்" />
            <TrialPlans plans={props.plans} onBuy={props.onBuy} />
          </div>
        )}
        {!showGuestSignIn && msg && msg.kind === 'trial' && <TrialOver text={msg.text} plans={props.plans} onBuy={props.onBuy} />}
        {!showGuestSignIn && allOut && !msg && (
          <div className="aj-bot aj-warnmsg aj-limit aj-trialover" data-testid="aj-trial-over">
            <p><b>உங்கள் இலவச அரட்டைகள் முடிந்துவிட்டன. தொடர்ந்து கேட்க, மாதச் சந்தாவில் சேருங்கள்.</b></p>
            <TrialPlans plans={props.plans} onBuy={props.onBuy} />
          </div>
        )}
        {msg && msg.kind !== 'trial' && msg.kind !== 'guest' && (msg.kind === 'warn' ? <div className="aj-bot aj-warnmsg">{msg.text}</div> : (
          <div className="aj-bot aj-warnmsg aj-limit">{msg.text} தொடர:
            <div className="aj-actions"><button type="button" className="btn btn-primary aj-sm" onClick={() => props.onBuy('q1')}>ஒரு கேள்வி ₹{ajItem('q1')?.price}</button><button type="button" className="btn btn-secondary aj-sm" onClick={props.onPlans}>திட்டத்தை மேம்படுத்து</button></div>
          </div>))}
        {!showGuestSignIn && <div className="aj-chipbox">
          <p className="aj-chiphead">இவற்றில் ஒன்றைத் தொடுங்கள்:</p>
          <div className="aj-chips aj-chips-big">{chips.map((c) => <button key={c} type="button" onClick={() => setQ(c)}>{c}</button>)}</div>
        </div>}
        <div ref={endRef} className="aj-end" />
      </div>
      <div className="aj-composer" ref={composerRef}>
        <form className="aj-askform aj-askform-chat" onSubmit={ask}>
          <textarea value={q} onChange={(e) => setQ(e.target.value)} rows={2} maxLength={500} placeholder="உங்கள் கேள்வியை எழுதுங்கள்…" aria-label="கேள்வி" />
          <button className="btn btn-primary aj-send" disabled={busy || !props.ready} type="submit">அனுப்பு</button>
        </form>
        <p className="aj-disclaimer aj-disclaimer-m" data-testid="aj-disclaimer-m">⚠️ AI ஜோதிடர் பதில்கள் ஜோதிட வழிகாட்டல் மட்டுமே — உத்தரவாதம் அல்ல.</p>
        <nav className="aj-chat-links" aria-label="மேலும்"><button type="button" onClick={() => props.onTab('plans')}>சந்தா திட்டங்கள்</button><button type="button" onClick={() => props.onTab('services')}>சேவைகள்</button><button type="button" onClick={() => props.onTab('account')}>என் கணக்கு</button><button type="button" className="aj-langbtn" onClick={() => setLang(lang === 'ta' ? 'en' : 'ta')}>{lang === 'ta' ? 'English பதில்' : 'தமிழ் பதில்'}</button></nav>
      </div>
      <p className="aj-disclaimer" data-testid="aj-disclaimer">⚠️ AI ஜோதிடர் பதில்கள், மென்பொருள் கணித்த உங்கள் ஜாதகத்தின் அடிப்படையில் Google Gemini AI உதவியுடன் எழுதப்படும் ஜோதிட வழிகாட்டல் மட்டுமே — உத்தரவாதம் அல்ல. உடல்நலம், சட்டம், பண முதலீடு போன்ற முடிவுகளுக்கு உரிய நிபுணரை அணுகவும். / AI answers are astrological guidance only, not a guarantee.</p>
    </div>
  )
}

function TrialPlans({ plans, onBuy }: { plans: PlansConfig; onBuy: (id: string) => void }) {
  return (
    <>
      <div className="aj-trialplans">
        {plans.plans.filter((p) => p.active).map((p) => (
          <button key={p.id} type="button" className={'aj-trialplan' + (p.popular ? ' pop' : '')} onClick={() => onBuy(planItemId(p.id))}>
            <span><b>{p.nameTa}</b><small>மாதம் ₹{p.price.toLocaleString('en-IN')} · தானாகப் புதுப்பிக்கப்படும்</small></span><span className="aj-trialgo">சேர ›</span>
          </button>))}
      </div>
      <p className="note">ஒரே ஒரு கேள்வி மட்டும் வேண்டுமா? <button type="button" className="aj-linkbtn aj-inline" onClick={() => onBuy('q1')}>ஒரு கேள்வி ₹{ajItem('q1')?.price}</button></p>
    </>
  )
}

/** Shown when the free chats are used up: the monthly plans, right inside the chat. */
function TrialOver({ text, plans, onBuy }: { text: string; plans: PlansConfig; onBuy: (id: string) => void }) {
  return (
    <div className="aj-bot aj-warnmsg aj-limit aj-trialover" data-testid="aj-trial-over">
      <p><b>{text}</b></p>
      <TrialPlans plans={plans} onBuy={onBuy} />
    </div>
  )
}

// ---------------- plans (subscriptions) ----------------
function Plans({ plans, account, chart, onBuy, now }: { plans: PlansConfig; account: Account; chart: Chart | null; onBuy: (id: string) => void; now: number }) {
  const act = activePlans(plans, account.subs, now)
  const d = new Date(now + 5.5 * 3600000); const y = d.getUTCFullYear(), m = d.getUTCMonth()
  const daily = chart && canSee(plans, account.subs, 'daily_palan', now) ? todayPalan(chart, now) : null
  const monthly = chart && canSee(plans, account.subs, 'monthly_palan', now) ? monthlyPalan(chart, y, m) : null
  const good = chart && canSee(plans, account.subs, 'good_days', now) ? goodDays(chart, y, m) : null
  const pan = panchangLines(panchangAt(now), 'ta')
  return (
    <div className="aj-plans">
      <OwnerHighlight razorpayNote className="aj-owner" />
      <div className="section-head"><p className="kicker">சந்தா · Subscription</p><h2>மாதாந்திர திட்டங்கள்</h2><p className="lead">உள்நுழையாமல் 1 அரட்டை இலவசம்; Google மூலம் உள்நுழைந்தால் +1 இலவச அரட்டை. அதன் பிறகு மாதச் சந்தா — ஒவ்வொரு மாதமும் தானாகப் புதுப்பிக்கப்படும்; எப்போது வேண்டுமானாலும் ரத்து செய்யலாம். தினசரி கேள்விகள் இரவு 12 மணிக்கு புதுப்பிக்கப்படும்; பயன்படுத்தாத கேள்விகள் அடுத்த நாளுக்குச் சேராது.</p></div>
      <div className="price-grid aj-plan-grid">
        {plans.plans.filter((p) => p.active).map((p) => {
          const mine = act.some((x) => x.id === p.id); const exp = account.subs?.[p.id]?.expiresAt
          return (
            <article key={p.id} className={`price-card aj-plan${p.popular ? ' aj-popular' : ''}`}>
              {p.popular && <span className="aj-badge">மிகப் பிரபலம் · Most popular</span>}
              <div className="price-tag">₹{p.price.toLocaleString('en-IN')}<small> / {p.periodDays === 30 ? 'மாதம்' : p.periodDays + ' நாள்'}</small></div>
              <div className="price-body">
                <h3>{p.nameTa}</h3><p className="en-title" lang="en">{p.nameEn}</p>
                <ul className="aj-feat">
                  <li><b>{p.unlimited ? 'வரம்பற்ற கேள்விகள்' : `தினமும் ${p.dailyQuestions} AI கேள்வி${p.dailyQuestions > 1 ? 'கள்' : ''}`}</b></li>
                  {(p.pdfPerMonth ?? 0) > 0 && <li>மாதம் {p.pdfPerMonth} ஜாதக PDF</li>}
                  {p.features.filter((f) => !/AI கேள்வி|PDF/.test(f)).map((f) => <li key={f}>{f}</li>)}
                  <li>உங்கள் ஜாதகப்படி தசா புக்தி, கோசாரம் அடிப்படையில் பதில்</li>
                </ul>
                {mine && exp ? <p className="aj-active">✓ செயலில் · {fmtDate(exp)} வரை</p> : null}
                <button type="button" className={`btn ${p.popular ? 'btn-primary' : 'btn-secondary'}`} onClick={() => onBuy(planItemId(p.id))}>{mine ? 'புதுப்பிக்க · Renew' : 'மாதச் சந்தாவில் சேர · Subscribe'}</button>
              </div>
            </article>
          )
        })}
      </div>
      <div className="aj-two">
        <div className="palan-panel"><h3>இன்றைய பஞ்சாங்கம் · {fmtDate(now)}</h3><dl className="aj-kv">{pan.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
        {daily && <div className={`palan-panel ${daily.good ? 'aj-good' : 'aj-slow'}`}><h3>இன்றைய நட்சத்திர பலன்</h3><p>{daily.text}</p></div>}
      </div>
      {monthly && <div className="palan-panel"><h3>இந்த மாத பலன்</h3><p>{monthly.summary}</p><ul>{monthly.lines.map((l) => <li key={l}>{l}</li>)}</ul></div>}
      {good && <div className="palan-panel"><h3>இந்த மாத நல்ல நாட்கள்</h3><p className="aj-days">{good.map((g) => <span key={g.date}>{g.date} <small>{g.weekday}</small></span>)}</p></div>}
      {chart && canSee(plans, account.subs, 'festival_parihara', now) && <div className="palan-panel"><h3>பண்டிகை பரிகாரம்</h3><ul>{FESTIVAL_PARIHARA.map((f) => <li key={f}>{f}</li>)}</ul></div>}
    </div>
  )
}

// ---------------- services (one-time) ----------------
function Services({ onBuy, backend, ready }: { onBuy: (id: string) => void; backend: ReturnType<typeof getBackend>; ready: boolean }) {
  return (
    <div>
      {AJ_GROUPS.map(([g, title]) => (
        <div key={g}><h3 className="aj-gh">{title}</h3>
          <div className="price-grid aj-menu">{AJ_MENU.filter((m) => m.group === g).map((m) => (
            <article key={m.id} className={`price-card${m.featured ? ' aj-popular' : ''}`}>
              <div className="price-tag">₹{m.price.toLocaleString('en-IN')}</div>
              <div className="price-body"><h3>{m.ta}</h3><p className="en-title" lang="en">{m.en}</p><p>{m.descTa}</p>
                <button type="button" className="btn btn-primary" onClick={() => onBuy(m.id)}>வாங்க · Buy</button></div>
            </article>))}</div>
        </div>))}
      <MyOrders backend={backend} ready={ready} />
    </div>
  )
}
const ST: Record<Order['status'], string> = { pending: 'சரிபார்ப்பில்', approved: 'அனுமதிக்கப்பட்டது', rejected: 'நிராகரிக்கப்பட்டது' }
function MyOrders({ backend, ready }: { backend: ReturnType<typeof getBackend>; ready: boolean }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [plans, setPlans] = useState<PlansConfig>(DEFAULT_PLANS)
  useEffect(() => {
    if (!ready) return
    let alive = true
    Promise.all([backend.myOrders(), backend.plans()]).then(([o, p]) => { if (alive) { setOrders(o); setPlans(p) } }).catch(() => undefined)
    return () => { alive = false }
  }, [backend, ready])
  return (
    <div className="palan-panel" id="aj-orders"><h3>என் ஆர்டர்கள்</h3>
      {orders.length ? orders.map((o) => <div key={o.id} className="aj-order"><span>{itemTitle(o.itemId, plans)} · ₹{o.amount}<small>ரசீது எண்: {o.utr}</small></span><b className={`aj-st ${o.status}`}>{ST[o.status]}</b></div>) : <p className="note">இன்னும் ஆர்டர்கள் இல்லை</p>}
    </div>
  )
}

const AUTO_ERR: Record<string, string> = {
  already_active: 'உங்களுக்கு ஏற்கனவே ஒரு மாதச் சந்தா செயலில் உள்ளது. வேறு திட்டத்துக்கு மாற, முதலில் "என் கணக்கு" பகுதியில் பழைய சந்தாவை ரத்து செய்யுங்கள்.',
  too_many: 'இன்று பல முறை முயற்சித்துவிட்டீர்கள். நாளை முயற்சிக்கவும் அல்லது வாட்ஸ்அப்பில் கேளுங்கள்.',
}
let rzpScript: Promise<void> | null = null
const loadRazorpay = () => (rzpScript ??= new Promise<void>((res, rej) => {
  if ((window as unknown as { Razorpay?: unknown }).Razorpay) { res(); return }
  const el = document.createElement('script'); el.src = 'https://checkout.razorpay.com/v1/checkout.js'; el.async = true
  el.onload = () => res(); el.onerror = () => { rzpScript = null; rej(new Error('checkout_load')) }; document.head.appendChild(el)
}))
type RzpResp = { razorpay_payment_id: string; razorpay_subscription_id: string; razorpay_signature: string }
type RzpCtor = new (o: Record<string, unknown>) => { open(): void; on(ev: string, f: () => void): void }

function BuySheet({ itemId, plans, backend, onClose, onPaid }: { itemId: string; plans: PlansConfig; backend: ReturnType<typeof getBackend>; onClose: () => void; onPaid: () => void }) {
  const price = itemPrice(itemId, plans) ?? 0; const title = itemTitle(itemId, plans)
  const [done, setDone] = useState(false); const [err, setErr] = useState('')
  const planId = itemId.startsWith('plan:') ? itemId.slice(5) : ''
  const auto = planId && backend.autoPay ? backend.autoPay : null
  const [autoState, setAutoState] = useState<'idle' | 'busy' | 'paid' | 'pending'>('idle'); const [autoErr, setAutoErr] = useState('')
  const startAuto = async () => {
    if (!auto) return
    setAutoErr(''); setAutoState('busy')
    try {
      const st = await auto.start(planId)
      await loadRazorpay()
      const Rz = (window as unknown as { Razorpay: RzpCtor }).Razorpay
      const rz = new Rz({
        key: st.keyId, subscription_id: st.subscriptionId, name: SITE.businessName, description: title + ' · மாதம் ₹' + price,
        theme: { color: '#8B0000' }, notes: { site_plan: planId },
        handler: async (r: RzpResp) => {
          try { await auto.verify(r); setAutoState('paid') } catch { setAutoState('pending') }
          onPaid()
        },
        modal: { ondismiss: () => { setAutoState((s) => (s === 'busy' ? 'idle' : s)); setAutoErr((e) => e || 'பணம் செலுத்தப்படவில்லை. மீண்டும் முயற்சிக்கலாம்.') } },
      })
      rz.on('payment.failed', () => setAutoErr('பணம் செலுத்துவது தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும் அல்லது வேறு முறையைத் தேர்ந்தெடுக்கவும்.'))
      rz.open()
    } catch (x) {
      setAutoState('idle')
      setAutoErr(AUTO_ERR[(x as Error).message] ?? 'இப்போது சந்தாவைத் தொடங்க முடியவில்லை. சிறிது நேரம் கழித்து முயற்சிக்கவும் அல்லது வாட்ஸ்அப்பில் கேளுங்கள்.')
    }
  }
  const needs = itemId === 'porutham' || itemId === 'couple'
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const fd = new FormData(e.currentTarget)
    try { await backend.createOrder(itemId, String(fd.get('utr')), String(fd.get('phone')), String(fd.get('note') ?? '')); setDone(true) } catch (x) { setErr((x as Error).message) }
  }
  const upi = AJ_CONFIG.upiVpa ? `upi://pay?pa=${encodeURIComponent(AJ_CONFIG.upiVpa)}&pn=${encodeURIComponent(AJ_CONFIG.upiName)}&am=${price}&cu=INR` : ''
  return (
    <div className="aj-modal-wrap" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="aj-modal" role="dialog" aria-modal="true" aria-label={title}>
        <button type="button" className="aj-x" onClick={onClose} aria-label="மூடு">✕</button>
        <h3>{title}</h3><OwnerHighlight razorpayNote className="aj-owner aj-owner-modal" /><div className="aj-amt">₹{price.toLocaleString('en-IN')}</div>
        {autoState === 'paid' || autoState === 'pending' ? <div data-testid="aj-auto-done"><p className="aj-active">{autoState === 'paid' ? 'நன்றி! உங்கள் மாதச் சந்தா தொடங்கியது ✓' : 'நன்றி! பணம் பெறப்பட்டது. சில நிமிடங்களில் உங்கள் சந்தா செயல்படும் ⏳'}</p><p>ஒவ்வொரு மாதமும் தானாகப் புதுப்பிக்கப்படும். ரத்து செய்ய: "என் கணக்கு" பகுதி.</p><button type="button" className="btn btn-primary" onClick={onClose}>சரி</button></div>
        : done ? <><p>நன்றி! உங்கள் கட்டணம் சரிபார்ப்பில் உள்ளது ⏳ — சரிபார்த்தவுடன் உங்கள் கணக்கில் சேர்க்கப்படும்.</p><button type="button" className="btn btn-primary" onClick={onClose}>சரி</button></> : <>
          {auto && <div className="aj-auto" data-testid="aj-auto">
            <p className="aj-auto-head">தானியங்கி மாதச் சந்தா <small>(பரிந்துரைக்கப்படுகிறது)</small></p>
            <ul className="aj-auto-pts">
              <li>இப்போது ₹{price} — பிறகு ஒவ்வொரு மாதமும் அதே தேதியில் தானாக ₹{price} எடுக்கப்படும்.</li>
              <li>UPI (GPay / PhonePe), கார்டு மூலம் செலுத்தலாம்.</li>
              <li>எப்போது வேண்டுமானாலும் "என் கணக்கு" பகுதியில் ரத்து செய்யலாம். ரத்து செய்தாலும், பணம் கட்டிய மாதம் முடியும் வரை பயன்படுத்தலாம்.</li>
            </ul>
            <button type="button" className="btn btn-primary aj-auto-btn" data-testid="aj-autopay" disabled={autoState === 'busy'} onClick={startAuto}>{autoState === 'busy' ? 'காத்திருக்கவும்…' : `மாதச் சந்தா தொடங்கு · ₹${price}/மாதம்`}</button>
            {autoErr && <p className="aj-warn" role="alert">{autoErr}</p>}
          </div>}
          {(() => { const manual = <>
          <ol className="aj-steps"><li>கீழே உள்ள இணைப்பில் ₹{price} செலுத்துங்கள் (பெயர்: {AJ_CONFIG.upiName}) அல்லது வாட்ஸ்அப்பில் கேளுங்கள்</li><li>பணம் செலுத்திய பின் வரும் ரசீது எண்ணை (UTR) கீழே உள்ளிடுங்கள்</li><li>சரிபார்த்தவுடன் சேர்க்கப்படும்</li></ol>
          <div className="aj-actions">
            {upi && <a className="btn btn-primary" href={upi}>UPI · ₹{price}</a>}
            {AJ_CONFIG.razorpayMeUrl && <a className="btn btn-primary" href={AJ_CONFIG.razorpayMeUrl} target="_blank" rel="noopener">Razorpay · ₹{price}</a>}
            <a className="btn btn-wa" href={whatsappLink(`வணக்கம் ${SITE.businessName}. AI ஜோதிடர் — "${title}" (₹${price}) வாங்க விரும்புகிறேன்.`)} target="_blank" rel="noopener"><WaIcon /> வாட்ஸ்அப்</a>
          </div>
          <form className="aj-form" onSubmit={submit}>
            <label>பணம் செலுத்திய பின் வந்த எண் (UTR / Reference)<input name="utr" required minLength={6} maxLength={40} pattern="[A-Za-z0-9\-]{6,40}" placeholder="உதா: 412345678901" /><small className="note">பணம் அனுப்பிய பிறகு உங்கள் செயலியில் (GPay / PhonePe / வங்கி) தெரியும் ரசீது எண். தெரியாவிட்டால் வாட்ஸ்அப்பில் கேளுங்கள்.</small></label>
            <label>வாட்ஸ்அப் எண் · WhatsApp<input name="phone" required inputMode="tel" pattern="[0-9+\s]{10,15}" placeholder="98XXXXXXXX" /></label>
            {needs && <label>இருவரின் பிறப்பு விவரங்கள்<textarea name="note" rows={3} maxLength={500} /></label>}
            {err && <p className="aj-warn">{err}</p>}
            <button className="btn btn-primary" type="submit">சமர்ப்பி · Submit</button>
          </form></>
          return auto ? <details className="aj-manual" data-testid="aj-manual"><summary>வேறு வழி: பணம் அனுப்பி ரசீது எண் கொடுக்க (ஒரு மாதம் மட்டும், தானாகப் புதுப்பிக்காது)</summary>{manual}</details> : manual })()}</>}
      </div>
    </div>
  )
}

function AccountView({ backend, account, usage, plans, ready, refresh }: { backend: ReturnType<typeof getBackend>; account: Account; usage: Usage; plans: PlansConfig; ready: boolean; refresh: () => Promise<void> }) {
  const [err, setErr] = useState('')
  const act = activePlans(plans, account.subs)
  return (
    <div className="aj-two">
      <div className="palan-panel"><h3>என் கணக்கு</h3>
        {backend.isGuest() ? <><p className="note">நீங்கள் விருந்தினராக உள்ளீர்கள். கேள்விகளும் திட்டங்களும் இழக்காமல் இருக்க Google மூலம் உள்நுழையுங்கள்.</p>
          <button type="button" className="btn btn-secondary" disabled={!ready} onClick={() => backend.signInGoogle().catch((e: Error) => setErr(e.message))}>Google மூலம் உள்நுழை</button></> : <><p><b>{backend.email()}</b></p><button type="button" className="btn btn-ghost" onClick={() => backend.signOut().then(refresh)}>வெளியேறு</button></>}
        {err && <p className="aj-warn">{err}</p>}
        <p className="note">உங்கள் கணக்கு எண்: <code>{backend.uid()}</code></p>
      </div>
      <div className="palan-panel"><h3>கேள்விகள் & திட்டம்</h3>
        <p>{act.length ? act.map((p) => `${p.nameTa} (${fmtDate(account.subs[p.id].expiresAt)} வரை)`).join(', ') : 'செயலில் உள்ள திட்டம் இல்லை (இலவச முறை)'}</p>
        <p>{usage.unlimited || usage.unlimitedPlan ? 'வரம்பற்ற கேள்விகள்' : usage.dailyLimit ? `இன்று மீதம்: ${Math.max(0, usage.dailyLimit - usage.usedToday)}/${usage.dailyLimit} கேள்விகள்` : ''} · கூடுதல் கிரெடிட்: {account.credits}{hasUnlimited(account) ? ' · வரம்பற்ற (அழைப்புத் தொகுப்பு)' : ''}</p>
        {usage.dailyLimit === 0 && !usage.unlimited && <p>இலவச அரட்டை: {usage.freeLeft} / {usage.freeTotal} மீதம்{usage.isGuest && usage.freeLeft <= 0 ? ' · Google மூலம் உள்நுழைந்தால் +1 இலவசம்' : ''}</p>}
        <p className="note">திறக்கப்பட்டவை: {Object.keys(account.unlocks).filter((k) => unlockedIn(account, k)).join(', ') || '—'}{usage.pdfLeft ? ` · இந்த மாத PDF: ${usage.pdfLeft}` : ''}</p>
      </div>
      {backend.autoPay && <div style={{ gridColumn: '1 / -1' }}><AutoSubs backend={backend} plans={plans} ready={ready} refresh={refresh} /></div>}
      <div style={{ gridColumn: '1 / -1' }}><MyOrders backend={backend} ready={ready} /></div>
    </div>
  )
}

const AUTO_ST: Record<string, string> = {
  created: 'பணம் செலுத்தப்படவில்லை', authenticated: 'தொடங்குகிறது', active: 'செயலில் · ஒவ்வொரு மாதமும் தானாகப் புதுப்பிக்கப்படும்',
  pending: 'இந்த மாதக் கட்டணம் வரவில்லை · மீண்டும் முயற்சிக்கப்படும்', halted: 'நிறுத்தப்பட்டது (கட்டணம் வரவில்லை)', paused: 'இடைநிறுத்தப்பட்டது',
  cancelled: 'ரத்து செய்யப்பட்டது', completed: 'முடிந்தது',
}
const LIVE = ['authenticated', 'active', 'pending']
function AutoSubs({ backend, plans, ready, refresh }: { backend: ReturnType<typeof getBackend>; plans: PlansConfig; ready: boolean; refresh: () => Promise<void> }) {
  const [subs, setSubs] = useState<AutoSub[]>([]); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState('')
  const load = useCallback(() => { if (backend.autoPay) backend.autoPay.list().then(setSubs).catch(() => undefined) }, [backend])
  useEffect(() => { if (ready) load() }, [ready, load])
  const shown = subs.filter((x) => x.status !== 'created')
  const canCancel = shown.some((x) => LIVE.includes(x.status) && !x.cancelAtCycleEnd)
  const name = (id: string) => plans.plans.find((p) => p.id === id)?.nameTa ?? id
  const cancel = async () => {
    if (!backend.autoPay || !window.confirm('மாதச் சந்தாவை ரத்து செய்யவா? இனி தானாகப் பணம் எடுக்கப்படாது. பணம் கட்டிய காலம் முடியும் வரை தொடர்ந்து பயன்படுத்தலாம்.')) return
    setBusy(true); setMsg('')
    try { await backend.autoPay.cancel(); setMsg('சந்தா ரத்து செய்யப்பட்டது. பணம் கட்டிய காலம் முடியும் வரை பயன்படுத்தலாம்.'); load(); await refresh() } catch { setMsg('ரத்து செய்ய முடியவில்லை. சிறிது நேரம் கழித்து முயற்சிக்கவும் அல்லது வாட்ஸ்அப்பில் கேளுங்கள்.') } finally { setBusy(false) }
  }
  return (
    <div className="palan-panel" data-testid="aj-autosubs"><h3>தானியங்கி மாதச் சந்தா</h3>
      {shown.length ? shown.map((x) => (
        <div key={x.id} className="aj-order">
          <span>{name(x.plan)}<small>{x.cancelAtCycleEnd || x.status === 'cancelled' ? (x.currentEnd ? `${fmtDate(x.currentEnd)} வரை பயன்படுத்தலாம்` : '') : x.chargeAt ? `அடுத்த கட்டணம்: ${fmtDate(x.chargeAt)}` : ''}</small></span>
          <b className={'aj-st ' + (LIVE.includes(x.status) && !x.cancelAtCycleEnd ? 'approved' : 'pending')}>{x.cancelAtCycleEnd && x.status !== 'cancelled' ? 'ரத்து செய்யப்பட்டது (காலம் முடியும் வரை செயலில்)' : AUTO_ST[x.status] ?? x.status}</b>
        </div>)) : <p className="note">தானியங்கி சந்தா இல்லை. "சந்தா திட்டங்கள்" பகுதியில் சேரலாம்.</p>}
      {canCancel && <button type="button" className="btn btn-ghost aj-cancel" data-testid="aj-cancel-sub" disabled={busy} onClick={cancel}>சந்தாவை ரத்து செய் · Cancel subscription</button>}
      {msg && <p className="aj-active" role="status">{msg}</p>}
    </div>
  )
}

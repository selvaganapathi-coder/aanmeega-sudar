import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Kolam, Loading, SampleTag, SectionHead } from '../components/Decor.tsx'
import { BlogCard, ConsultCard, VideoCard } from '../components/Cards.tsx'
import { RasiCard } from '../components/RasiCard.tsx'
import { useContent } from '../lib/useContent.ts'
import { PERIODS, RASIS } from '../content/rasi.ts'
import type { Period } from '../content/types.ts'
import { formatTaLong, todayIST } from '../lib/dates.ts'
import { SITE } from '../config/site.ts'
import { CONTENT_MODE } from '../content/index.ts'

const PERIOD_LEAD: Record<Period, string> = { daily: 'இன்றைய', weekly: 'இந்த வார', monthly: 'இந்த மாத' }

function Panchangam() {
  const { data, loading, error } = useContent((r) => r.getTodayPanchangam(), 'pan')
  return (
    <section className="panchangam ornate" id="panchangam">
      <div className="wrap">
        <p className="kicker">இன்றைய பஞ்சாங்கம்</p>
        {loading && <Loading />}
        {error && <ErrorNote message={error} />}
        {!loading && !error && (
          <div className="pan-layout">
            <div>
              <p className="date">
                {formatTaLong(data?.date ?? todayIST())} {data?.isSample && <span className="sample-tag">மாதிரி நாள்</span>}
              </p>
              {data ? (
                <>
                  <div className="pan-grid">
                    <div className="pan-cell"><div className="k">திதி</div><div className="v">{data.tithi.replace(/^\s*\[மாதிரி\s*\/\s*SAMPLE\]\s*/, '')}</div></div>
                    <div className="pan-cell"><div className="k">நட்சத்திரம்</div><div className="v">{data.nakshatram}</div></div>
                    <div className="pan-cell"><div className="k">ராகு காலம்</div><div className="v">{data.rahuKalam}</div></div>
                    <div className="pan-cell"><div className="k">நல்ல நேரம்</div><div className="v">{data.nallaNeram}</div></div>
                  </div>
                  <p className="note">{data.isSample ? 'இவை மாதிரி மதிப்புகள் — மாதிரி உள்ளடக்கம் / Sample content. உண்மையான பஞ்சாங்கம் இங்கே வரும்.' : data.notes}</p>
                </>
              ) : (
                <p className="note">இன்றைய பஞ்சாங்கம் விரைவில் பதிவேற்றப்படும்.</p>
              )}
            </div>
            <img className="pan-art" loading="lazy" src="/images/panchangam-sky-640.webp" alt="பிறை நிலவும் விளக்கும் — பஞ்சாங்கச் சித்திரம்" width="640" height="360" />
          </div>
        )}
      </div>
    </section>
  )
}

function RasiGrid() {
  const [period, setPeriod] = useState<Period>('daily')
  const { data, loading, error } = useContent((r) => r.listRasiPalan(period), `palan-${period}`)
  return (
    <section className="block" id="rasi">
      <div className="wrap">
        <SectionHead kicker="Today’s palan" title={`${PERIOD_LEAD[period]} ராசி பலன்`} lead="மேஷம் முதல் மீனம் வரை — உங்கள் ராசியைத் தொட்டு முழு பலனைப் படிக்கவும்." />
        <DeepamDivider />
        <div className="tabs" role="tablist" aria-label="பலன் காலம்">
          {PERIODS.map((p) => (
            <button key={p.key} type="button" role="tab" aria-selected={period === p.key} className={`tab${period === p.key ? ' on' : ''}`} onClick={() => setPeriod(p.key)}>
              {p.ta}
            </button>
          ))}
        </div>
        {error && <ErrorNote message={error} />}
        <div className="rasi-grid" aria-busy={loading}>
          {RASIS.map((r) => {
            const p = data?.find((x) => x.rasi === r.slug)
            return <RasiCard key={r.slug} rasi={r} period={period} excerpt={p ? excerpt(p.body) : undefined} loading={loading} />
          })}
        </div>
      </div>
    </section>
  )
}

const excerpt = (t: string, n = 70) => (t.length > n ? `${t.slice(0, n).trim()}…` : t)

export default function Home() {
  const blogs = useContent((r) => r.listBlogPosts({ limit: 3 }), 'blogs3')
  const videos = useContent((r) => r.listVideos({ limit: 3 }), 'videos3')
  const services = useContent((r) => r.listServices(), 'services')
  const featured = (services.data ?? []).filter((s) => s.featured).slice(0, 3)
  return (
    <>
      <Seo path="/" />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-art">
            <img src="/brand/hero-art.webp" width="900" height="1131" alt="தீபம், தாமரை, கோபுரம் — ஆன்மீகச் சுடர் சின்னம்" fetchPriority="high" />
          </div>
          <div className="hero-copy">
            {CONTENT_MODE === 'sample' && <span className="badge">மாதிரி உள்ளடக்கம்</span>}
            <p className="kicker">by {SITE.businessName} · {SITE.businessNameTa}</p>
            <h1>{SITE.brandTa}</h1>
            <p className="lead">ராசி பலன், பஞ்சாங்கம், கட்டுரைகள் மற்றும் ஆலோசனை — தமிழில், தெளிவாக.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/rasi-palan">இன்றைய ராசி பலன்</Link>
              <Link className="btn btn-secondary" to="/consultation">ஆலோசனை பெறுக</Link>
            </div>
          </div>
        </div>
      </section>
      <Kolam />
      <div className="hero-frieze wrap">
        <img src="/images/hero-frieze.webp" alt="" width="1600" height="900" />
        <div className="frieze-overlay">
          <p className="frieze-quote">“தீபம் போல் ஒளிரட்டும் உங்கள் வாழ்க்கை — நம்பிக்கையுடன் ஒவ்வொரு நாளும்.”</p>
          <p className="frieze-sub">May your life glow like the sacred lamp · தெளிவான தமிழ் ஜோதிட வழிகாட்டல்</p>
          <div className="frieze-pills">
            <Link to="/#panchangam">🪔 இன்றைய பஞ்சாங்கம்</Link>
            <Link to="/rasi-palan">✨ 12 ராசி பலன்கள்</Link>
            <Link to="/consultation">📞 நேரடி ஆலோசனை</Link>
          </div>
        </div>
      </div>
      <Panchangam />
      <RasiGrid />
      <section className="block alt" id="blogs">
        <div className="wrap">
          <SectionHead kicker="Blogs" title="சமீபத்திய கட்டுரைகள்" />
          <DeepamDivider />
          {blogs.loading && <Loading />}
          {blogs.error && <ErrorNote message={blogs.error} />}
          <div className="card-grid">{blogs.data?.map((p) => <BlogCard key={p.id} post={p} />)}</div>
          <p className="more-link"><Link className="btn btn-ghost" to="/blog">அனைத்து கட்டுரைகளும்</Link></p>
        </div>
      </section>
      <section className="block" id="videos">
        <div className="wrap">
          <SectionHead kicker="YouTube" title="வீடியோக்கள்" lead={videos.data?.some((v) => v.isSample) ? 'மாதிரி சிறுபடங்கள் — இங்கே வீடியோ தலைப்புகள் வரும்.' : 'எங்கள் YouTube சேனலிலிருந்து சமீபத்திய வீடியோக்கள்.'} />
          <DeepamDivider />
          {videos.error && <ErrorNote message={videos.error} />}
          <div className="card-grid">{videos.data?.map((v, i) => <VideoCard key={v.id} video={v} index={i} />)}</div>
        </div>
      </section>
      <section className="block alt" id="consult">
        <div className="wrap">
          <SectionHead kicker="Consultation" title="ஆலோசனை" lead={`அனைத்து சேவைகளும் ஆன்லைனில். வாட்ஸ்அப்: ${SITE.phone}`} />
          <DeepamDivider />
          {services.error && <ErrorNote message={services.error} />}
          <div className="card-grid">{featured.map((s, i) => <ConsultCard key={s.id} service={s} index={i} />)}</div>
          <p className="more-link"><Link className="btn btn-ghost" to="/pricing">அனைத்து சேவைகளும் கட்டணமும் · Services & Pricing</Link></p>
        </div>
      </section>
      <section className="block" id="about">
        <div className="wrap about-grid">
          <div className="about-showcase">
            <span className="showcase-arch" aria-hidden="true" />
            <img className="hero-mini" src="/brand/hero-art-440.webp" width="440" height="553" alt="ஆன்மீகச் சுடர் சின்னம் — தீபம், தாமரை, கோபுரம்" loading="lazy" />
            <ul className="trust-list">
              <li><span>📜</span><div><b>100% ஆன்லைன் தமிழ் அறிக்கைகள்</b><small>Online Tamil PDF reports</small></div></li>
              <li><span>⏱</span><div><b>2 மணி நேரத்தில் பதில்</b><small>Reply within 2 hours of payment confirmation</small></div></li>
              <li><span>💍</span><div><b>10 பொருத்தம் & முழு ஜாதகம்</b><small>Marriage matching & full horoscope</small></div></li>
            </ul>
          </div>
          <div className="about-copy">
            <p className="kicker">About</p>
            <h2>{SITE.businessNameTa}</h2>
            <p className="lead">
              {SITE.brandTa} என்பது {SITE.businessNameTa} ({SITE.businessName}) வழங்கும் தமிழ் ஆன்மீக மற்றும் ஜோதிட இணையதளம். ராசி பலன், பஞ்சாங்கம், கட்டுரைகள் மற்றும் ஆன்லைன் ஜோதிட ஆலோசனையை எளிய தமிழில் வழங்குகிறோம்.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/consultation">ஆலோசனை பெறுக</Link>
              <Link className="btn btn-ghost" to="/about">மேலும் அறிய</Link>
            </div>
          </div>
        </div>
      </section>
      {CONTENT_MODE === 'sample' && (
        <p className="wrap sample-footnote"><SampleTag>மாதிரி உள்ளடக்கம் / Sample content</SampleTag> ராசி பலன், பஞ்சாங்கம், கட்டுரை, வீடியோ உரைகள் மாதிரி மட்டும்.</p>
      )}
    </>
  )
}

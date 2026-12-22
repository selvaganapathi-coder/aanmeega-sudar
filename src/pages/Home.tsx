import { useState } from 'react'
import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Kolam, Loading, SampleTag, SectionHead } from '../components/Decor.tsx'
import { BlogCard, ConsultCard, VideoCard } from '../components/Cards.tsx'
import { RasiCard } from '../components/RasiCard.tsx'
import { FaqBlock, RelatedLinks } from '../components/Faq.tsx'
import { LLink } from '../components/LLink.tsx'
import { useContent } from '../lib/useContent.ts'
import { RASIS } from '../content/rasi.ts'
import type { Period } from '../content/types.ts'
import { formatLong, todayIST } from '../lib/dates.ts'
import { SITE } from '../config/site.ts'
import { CONTENT_MODE } from '../content/index.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

function Panchangam() {
  const { data, loading, error } = useContent((r) => r.getTodayPanchangam(), 'pan')
  const { t, lang } = useI18n()
  return (
    <section className="panchangam ornate" id="panchangam">
      <div className="wrap">
        <p className="kicker">{t.panchangamKicker}</p>
        {loading && <Loading />}
        {error && <ErrorNote message={error} />}
        {!loading && !error && (
          <div className="pan-layout">
            <div>
              <p className="date">
                {formatLong(data?.date ?? todayIST(), lang)} {data?.isSample && <span className="sample-tag">{t.sampleTag}</span>}
              </p>
              {data ? (
                <>
                  <div className="pan-grid">
                    <div className="pan-cell"><div className="k">{t.tithi}</div><div className="v">{data.tithi.replace(/^\s*\[மாதிரி\s*\/\s*SAMPLE\]\s*/, '')}</div></div>
                    <div className="pan-cell"><div className="k">{t.nakshatra}</div><div className="v">{data.nakshatram}</div></div>
                    <div className="pan-cell"><div className="k">{t.rahuKalam}</div><div className="v">{data.rahuKalam}</div></div>
                    <div className="pan-cell"><div className="k">{t.nallaNeram}</div><div className="v">{data.nallaNeram}</div></div>
                  </div>
                  <p className="note">{data.isSample ? t.sampleBanner : data.notes}</p>
                </>
              ) : (
                <p className="note">{t.panchangamSoon}</p>
              )}
            </div>
            <img className="pan-art" loading="lazy" src="/images/panchangam-sky-640.webp" alt={t.panchangamKicker} width="640" height="360" />
          </div>
        )}
      </div>
    </section>
  )
}

function RasiGrid() {
  const [period, setPeriod] = useState<Period>('daily')
  const { data, loading, error } = useContent((r) => r.listRasiPalan(period), `palan-${period}`)
  const { t } = useI18n()
  const periods: { key: Period; label: string }[] = [
    { key: 'daily', label: t.periodDaily },
    { key: 'weekly', label: t.periodWeekly },
    { key: 'monthly', label: t.periodMonthly },
  ]
  const lead = period === 'daily' ? t.periodLeadDaily : period === 'weekly' ? t.periodLeadWeekly : t.periodLeadMonthly
  return (
    <section className="block" id="rasi">
      <div className="wrap">
        <SectionHead kicker={t.navRasi} title={`${lead} ${t.rasiSectionTitle}`} lead={t.rasiSectionLead} />
        <DeepamDivider />
        <div className="tabs" role="tablist" aria-label={t.navRasi}>
          {periods.map((p) => (
            <button key={p.key} type="button" role="tab" aria-selected={period === p.key} className={`tab${period === p.key ? ' on' : ''}`} onClick={() => setPeriod(p.key)}>
              {p.label}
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
  const { t, brand, lp } = useI18n()
  return (
    <>
      <Seo path={lp('/')} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-art">
            <img src="/brand/hero-art.webp" width="900" height="1131" alt={`${SITE.brandEn} — ${SITE.businessName}`} fetchPriority="high" />
          </div>
          <div className="hero-copy">
            {CONTENT_MODE === 'sample' && <span className="badge">{t.sampleBanner}</span>}
            <p className="kicker">{t.heroKicker} · {SITE.businessName}</p>
            <h1>{brand}</h1>
            <p className="lead">{t.heroLead}</p>
            <div className="hero-actions">
              <LLink className="btn btn-primary" to="/rasi-palan">{t.heroCtaRasi}</LLink>
              <LLink className="btn btn-secondary" to="/jathagam">{t.heroCtaJathagam}</LLink>
              <LLink className="btn btn-ghost" to="/consultation">{t.heroCtaConsult}</LLink>
            </div>
          </div>
        </div>
      </section>
      <Kolam />
      <div className="hero-frieze wrap">
        <img src="/images/hero-frieze.webp" alt="" width="1600" height="900" loading="lazy" />
        <div className="frieze-overlay">
          <p className="frieze-quote">{t.quote}</p>
          <p className="frieze-sub">{t.quoteSub}</p>
          <div className="frieze-pills">
            <LLink to="/#panchangam">{t.pillPanchangam}</LLink>
            <LLink to="/rasi-palan">{t.pillRasi}</LLink>
            <LLink to="/consultation">{t.pillConsult}</LLink>
          </div>
        </div>
      </div>
      <Panchangam />
      <RasiGrid />
      <section className="block alt" id="blogs">
        <div className="wrap">
          <SectionHead kicker={t.navBlog} title={t.blogsTitle} />
          <DeepamDivider />
          {blogs.loading && <Loading />}
          {blogs.error && <ErrorNote message={blogs.error} />}
          <div className="card-grid">{blogs.data?.map((p) => <BlogCard key={p.id} post={p} />)}</div>
          <p className="more-link"><LLink className="btn btn-ghost" to="/blog">{t.blogsAll}</LLink></p>
        </div>
      </section>
      <section className="block" id="videos">
        <div className="wrap">
          <SectionHead kicker="YouTube" title={t.videosTitle} lead={t.videosLead} />
          <DeepamDivider />
          {videos.error && <ErrorNote message={videos.error} />}
          <div className="card-grid">{videos.data?.map((v, i) => <VideoCard key={v.id} video={v} index={i} />)}</div>
        </div>
      </section>
      <section className="block alt" id="consult">
        <div className="wrap">
          <SectionHead kicker={t.navConsult} title={t.consultTitle} lead={`${t.consultLead} WhatsApp: ${SITE.phone}`} />
          <DeepamDivider />
          {services.error && <ErrorNote message={services.error} />}
          <div className="card-grid">{featured.map((s, i) => <ConsultCard key={s.id} service={s} index={i} />)}</div>
          <p className="more-link"><LLink className="btn btn-ghost" to="/pricing">{t.servicesAll}</LLink></p>
        </div>
      </section>
      <section className="block" id="about">
        <div className="wrap about-grid">
          <div className="about-showcase">
            <span className="showcase-arch" aria-hidden="true" />
            <img className="hero-mini" src="/brand/hero-art-440.webp" width="440" height="553" alt={`${SITE.brandEn} · ${SITE.businessName}`} loading="lazy" />
            <ul className="trust-list">
              <li><span>📜</span><div><b>{t.trustOnline}</b><small>{SITE.businessName}</small></div></li>
              <li><span>⏱</span><div><b>{t.trustReply}</b><small>{SITE.ownerName}</small></div></li>
              <li><span>💍</span><div><b>{t.trustMatch}</b><small>{t.linkJathagam}</small></div></li>
            </ul>
          </div>
          <div className="about-copy">
            <p className="kicker">{t.aboutKicker}</p>
            <h2>{SITE.businessName}</h2>
            <p className="lead">{t.aboutLead}</p>
            <div className="hero-actions">
              <LLink className="btn btn-primary" to="/consultation">{t.heroCtaConsult}</LLink>
              <LLink className="btn btn-ghost" to="/about">{t.aboutMore}</LLink>
            </div>
          </div>
        </div>
      </section>
      <FaqBlock />
      <RelatedLinks />
      {CONTENT_MODE === 'sample' && (
        <p className="wrap sample-footnote"><SampleTag>{t.sampleBanner}</SampleTag></p>
      )}
    </>
  )
}

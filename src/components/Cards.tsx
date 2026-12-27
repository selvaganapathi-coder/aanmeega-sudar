import type { SyntheticEvent } from 'react'
import type { BlogPost, ConsultationService, Video } from '../content/types.ts'
import { SITE, whatsappLink } from '../config/site.ts'
import { PRICE_LIST } from '../config/services.ts'
import { SampleTag, WaIcon } from './Decor.tsx'
import { LLink } from './LLink.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { blogAuthor, blogCategory, blogDate, blogReadTime, displayLangForPost } from '../i18n/blogDisplay.ts'
import { MESSAGES } from '../i18n/messages.ts'
import { getServiceLocale, SHARED_UI } from '../i18n/servicesI18n.ts'
import type { Lang } from '../i18n/languages.ts'

/** Local temple artwork used whenever a cover is missing, a placeholder, or fails to load. */
const BLOG_ART = ['/images/blog-temple-640.webp', '/images/blog-remedies-640.webp', '/images/blog-planets-640.webp', '/images/blog-pooja-640.webp', '/images/blog-kolam-640.webp', '/images/blog-river-lamps-640.webp']
const VIDEO_ART = ['/images/video-festival-lamps-640.webp', '/images/blog-river-lamps-640.webp', '/images/blog-pooja-640.webp', '/images/hero-deepam-640.webp']
const SERVICE_ART = ['/images/consult-jathagam-640.webp', '/images/consult-wedding-640.webp', '/images/hero-deepam-640.webp']

const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
const pick = (list: string[], key: string) => list[hash(key) % list.length]

/** Swap to the fallback once if the image fails to load (never show a blank box). */
const onErr = (fallback: string) => (e: SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget
  if (img.dataset.fallback !== '1') {
    img.dataset.fallback = '1'
    img.src = fallback
  }
}

export function BlogCard({ post, showPill = true }: { post: BlogPost; showPill?: boolean }) {
  const { t, lang } = useI18n()
  const displayLang = displayLangForPost(lang, post.fallback, post.contentLang)
  const display = MESSAGES[displayLang]
  const fallback = pick(BLOG_ART, post.slug || post.id)
  const src = !post.coverUrl ? fallback : post.coverUrl.startsWith('/images/') ? post.coverUrl.replace(/(-640)?\.webp$/, '-640.webp') : post.coverUrl
  const cat = blogCategory(post.category || '', displayLang, display.navBlog)
  return (
    <article className="card lift">
      <LLink className="card-media" to={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true">
        <img src={src} onError={onErr(fallback)} alt="" loading="lazy" decoding="async" width="640" height="400" />
        <span className="media-shade" />
        {showPill && <span className="media-pill">{cat}</span>}
        <span className="media-foot">📖 {blogReadTime(post.readMinutes, displayLang)}</span>
      </LLink>
      <div className="body">
        <p className="meta">
          {blogDate(post.publishedAt, displayLang)} · {blogAuthor(displayLang)} {post.isSample && <SampleTag>{display.sampleTag}</SampleTag>}
        </p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <LLink className="btn btn-ghost" to={`/blog/${post.slug}`}>{t.readMore}</LLink>
      </div>
    </article>
  )
}

/** Sample videos use local artwork; real videos use the YouTube thumbnail. */
export const youtubeThumb = (v: Video) =>
  v.thumbnailUrl || (v.youtubeId && !v.isSample ? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg` : pick(VIDEO_ART, v.id || v.title))

const VIDEO_TOPICS: Record<Lang, string[]> = {
  ta: ['ஆன்மீக உரை', 'பரிகாரம்', 'ராசி பலன்', 'பண்டிகை'],
  en: ['Spiritual Talk', 'Remedies', 'Rasi Palan', 'Festivals'],
  hi: ['आध्यात्मिक प्रवचन', 'उपाय', 'राशिफल', 'त्योहार'],
  te: ['ఆధ్యాత్మిక ప్రవచనం', 'పరిహారాలు', 'రాశి ఫలాలు', 'పండుగలు'],
  ml: ['ആത്മീയ പ്രഭാഷണം', 'പരിഹാരങ്ങൾ', 'രാശിഫലം', 'ഉത്സവങ്ങൾ'],
  kn: ['ಆಧ್ಯಾತ್ಮಿಕ ಪ್ರವಚನ', 'ಪರಿಹಾರಗಳು', 'ರಾಶಿ ಭವಿಷ್ಯ', 'ಹಬ್ಬಗಳು'],
  mr: ['आध्यात्मिक प्रवचन', 'उपाय', 'राशी भविष्य', 'सण'],
  bn: ['আধ্যাত্মিক আলোচনা', 'প্রতিকার', 'রাশিফল', 'উৎসব'],
  gu: ['આધ્યાત્મિક પ્રવચન', 'ઉપાય', 'રાશિફળ', 'તહેવારો'],
}

export function VideoCard({ video, onPlay, index }: { video: Video; onPlay?: (v: Video) => void; index?: number }) {
  const { t, lang } = useI18n()
  const fallback = index == null ? pick(VIDEO_ART, video.id || video.title) : VIDEO_ART[index % VIDEO_ART.length]
  const topics = VIDEO_TOPICS[lang] ?? VIDEO_TOPICS.en
  const topic = topics[(index ?? hash(video.id || video.title)) % topics.length]
  const displayTitle = video.isSample && lang !== 'ta' ? `${t.videosTitle} #${(index ?? 0) + 1}` : video.title
  const displayDuration = video.isSample && lang !== 'ta' ? '00:00' : video.durationLabel
  const inner = (
    <>
      <img src={video.isSample && !video.thumbnailUrl ? fallback : youtubeThumb(video)} onError={onErr(fallback)} alt="" loading="lazy" decoding="async" width="640" height="400" />
      <span className="media-shade" />
      <span className="media-pill teal">▶ {topic}</span>
      {displayDuration && <span className="media-time">{displayDuration}</span>}
      <span className="play-over">
        <span className="play">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5L8 5.5Z" /></svg>
        </span>
      </span>
      <span className="media-foot">YouTube · {SITE.brandEn}</span>
    </>
  )
  return (
    <article className="card lift">
      <div className="card-media">
        {onPlay ? (
          <button type="button" className="media-btn" onClick={() => onPlay(video)} aria-label={displayTitle}>{inner}</button>
        ) : (
          <LLink className="media-btn" to="/videos" aria-label={displayTitle}>{inner}</LLink>
        )}
      </div>
      <div className="body">
        <p className="meta">
          YouTube{displayDuration ? ` · ${displayDuration}` : ''} {video.isSample && <SampleTag>{t.sampleTag}</SampleTag>}
        </p>
        <h3>{displayTitle}</h3>
      </div>
    </article>
  )
}

/** Match a Supabase consultation row to the approved price list (image, price, delivery). */
export function matchService(s: ConsultationService) {
  const p = PRICE_LIST.find((x) => s.titleTa.startsWith(x.titleTa.slice(0, 8)))
  const priceFromTitle = Number(s.titleTa.match(/₹\s?(\d+)/)?.[1] ?? 0) || undefined
  return { priced: p, price: s.priceInr ?? priceFromTitle ?? p?.priceInr, image: s.imageUrl || p?.imageUrl }
}

export function ConsultCard({ service, index = 0 }: { service: ConsultationService; index?: number }) {
  const { t, lang } = useI18n()
  const ui = SHARED_UI[lang]
  const { priced, price, image } = matchService(service)
  const loc = priced ? getServiceLocale(priced.slug, lang) : null
  const fallback = SERVICE_ART[index % SERVICE_ART.length]
  const title = (loc ? loc.title : (lang === 'ta' ? service.titleTa : (service.titleEn || service.titleTa))).replace(/\s*[—-]\s*₹\s?\d+\s*$/, '')
  const desc = loc ? loc.desc : (lang === 'ta' ? service.descTa : (service.descTa || ''))
  const live = priced?.slug === 'live-consultation'
  const text = service.whatsappText || `Vanakkam ${SITE.businessName}. ${title}`
  return (
    <article className="card consult-card lift">
      <div className="card-media">
        <img src={image || fallback} onError={onErr(fallback)} alt="" loading="lazy" decoding="async" width="640" height="400" />
        <span className="media-shade" />
        {price ? <span className="media-price">₹{price}</span> : null}
        <span className="media-pill">{live ? t.pillConsult : t.trustReply}</span>
        <span className="media-foot">{live ? ui.liveCallOnline : `PDF / WhatsApp · ${ui.online}`}</span>
      </div>
      <div className="body">
        <h3>{title}</h3>
        <p>{desc}</p>
        <a className="btn btn-wa" href={whatsappLink(text)} target="_blank" rel="noopener">
          <WaIcon /> {t.bookWa}
        </a>
      </div>
    </article>
  )
}

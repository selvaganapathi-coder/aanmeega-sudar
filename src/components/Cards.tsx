import { Link } from 'react-router-dom'
import type { BlogPost, ConsultationService, Video } from '../content/types.ts'
import { formatTa } from '../lib/dates.ts'
import { SITE, whatsappLink } from '../config/site.ts'
import { SampleTag, WaIcon } from './Decor.tsx'


export function BlogCard({ post, showPill = true }: { post: BlogPost; showPill?: boolean }) {
  return (
    <article className="card">
      <div className="card-media">
        <img src={post.coverUrl.startsWith('/images/') ? post.coverUrl.replace(/\.webp$/, '-640.webp') : post.coverUrl} alt={post.coverAlt} loading="lazy" width="640" height="400" />
      </div>
      <div className="body">
        {showPill && post.category && <span className="pill">{post.category}</span>}
        <p className="meta">
          {formatTa(post.publishedAt)} · {post.author} {post.isSample && <SampleTag />}
        </p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <Link className="btn btn-ghost" to={`/blog/${post.slug}`}>மேலும் படிக்க</Link>
      </div>
    </article>
  )
}

export const youtubeThumb = (v: Video) => v.thumbnailUrl || (v.youtubeId ? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg` : '/images/video-festival-lamps-640.webp')

export function VideoCard({ video, onPlay }: { video: Video; onPlay?: (v: Video) => void }) {
  const inner = (
    <>
      <img src={youtubeThumb(video)} alt={video.title} loading="lazy" width="640" height="400" />
      <div className="play-over">
        <div className="play">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5L8 5.5Z" /></svg>
        </div>
      </div>
    </>
  )
  return (
    <article className="card">
      <div className="card-media">
        {onPlay ? (
          <button type="button" className="media-btn" onClick={() => onPlay(video)} aria-label={`இயக்கு: ${video.title}`}>{inner}</button>
        ) : (
          <Link className="media-btn" to="/videos" aria-label={video.title}>{inner}</Link>
        )}
      </div>
      <div className="body">
        <p className="meta">
          YouTube{video.durationLabel ? ` · ${video.durationLabel}` : ''} {video.isSample && <SampleTag>மாதிரி</SampleTag>}
        </p>
        <h3>{video.title}</h3>
      </div>
    </article>
  )
}

const FALLBACK_IMAGES = ['/images/consult-jathagam-640.webp', '/images/consult-wedding-640.webp', '/images/consult-naming-640.webp']

export function ConsultCard({ service, index = 0 }: { service: ConsultationService; index?: number }) {
  const text = service.whatsappText || `வணக்கம் ${SITE.businessName}. "${service.titleTa}" பற்றி அறிய விரும்புகிறேன்.`
  return (
    <article className="card consult-card">
      <div className="card-media">
        <img src={service.imageUrl || FALLBACK_IMAGES[index % 3]} alt={service.titleTa} loading="lazy" width="640" height="400" />
      </div>
      <div className="body">
        <span className="pill">{service.priceInr ? `₹${service.priceInr} · ஆன்லைன்` : 'ஆன்லைன்'}</span>
        <h3>{service.titleTa}</h3>
        <p>{service.descTa}</p>
        <a className="btn btn-wa" href={whatsappLink(text)} target="_blank" rel="noopener">
          <WaIcon /> வாட்ஸ்அப்
        </a>
      </div>
    </article>
  )
}

import { useState } from 'react'
import { Seo } from '../components/Seo.tsx'
import { ErrorNote, Loading, PageHead } from '../components/Decor.tsx'
import { VideoCard } from '../components/Cards.tsx'
import { useContent } from '../lib/useContent.ts'
import type { Video } from '../content/types.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { SocialIcon } from '../components/SocialLinks.tsx'
import { SOCIAL } from '../config/site.ts'

export default function Videos() {
  const { data, loading, error } = useContent((r) => r.listVideos(), 'videos-all')
  const [playing, setPlaying] = useState<Video | null>(null)
  const { t, lp } = useI18n()
  return (
    <>
      <Seo path={lp('/videos')} title={t.videosTitle} description={t.videosLead} />
      <PageHead kicker="YouTube" title={t.videosTitle} lead={t.videosLead} />
      <div className="wrap videos-channel">
        <a className="social-link social-youtube videos-channel-link" href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer">
          <SocialIcon name="youtube" />
          <span>{t.youtubeChannel}</span>
        </a>
      </div>
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          {playing && (
            <div className="video-player">
              {playing.youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${playing.youtubeId}?autoplay=1&rel=0`}
                  title={playing.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="video-sample">{t.sampleBanner}</div>
              )}
              <div className="video-player-bar">
                <strong>{playing.title}</strong>
                <button type="button" className="btn btn-ghost" onClick={() => setPlaying(null)}>{t.close}</button>
              </div>
            </div>
          )}
          {loading && <Loading />}
          {error && <ErrorNote message={error} />}
          {data && data.length === 0 && <p className="empty">{t.videosSoon}</p>}
          <div className="card-grid">{data?.map((v, i) => <VideoCard key={v.id} video={v} index={i} onPlay={(x) => { setPlaying(x); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />)}</div>
        </div>
      </section>
    </>
  )
}

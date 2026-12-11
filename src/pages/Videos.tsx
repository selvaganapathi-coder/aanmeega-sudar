import { useState } from 'react'
import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Loading, PageHero } from '../components/Decor.tsx'
import { VideoCard } from '../components/Cards.tsx'
import { useContent } from '../lib/useContent.ts'
import type { Video } from '../content/types.ts'

export default function Videos() {
  const { data, loading, error } = useContent((r) => r.listVideos(), 'videos-all')
  const [playing, setPlaying] = useState<Video | null>(null)
  return (
    <>
      <Seo path="/videos" title="வீடியோக்கள்" description="ஆன்மீகச் சுடர் YouTube வீடியோக்கள் — ராசி பலன், கோயில், பூஜை மற்றும் பரிகாரம்." />
      <PageHero kicker="YouTube" title="வீடியோக்கள்" lead="எங்கள் YouTube சேனலின் வீடியோக்கள். ஒரு வீடியோவைத் தொட்டு இங்கேயே பார்க்கலாம்." />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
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
                <div className="video-sample">இது மாதிரி வீடியோ — உண்மையான YouTube இணைப்பு நிர்வாகப் பகுதியில் சேர்க்கப்படும். / Sample video placeholder.</div>
              )}
              <div className="video-player-bar">
                <strong>{playing.title}</strong>
                <button type="button" className="btn btn-ghost" onClick={() => setPlaying(null)}>மூடு · Close</button>
              </div>
            </div>
          )}
          {loading && <Loading />}
          {error && <ErrorNote message={error} />}
          {data && data.length === 0 && <p className="empty">வீடியோக்கள் விரைவில்.</p>}
          <div className="card-grid">{data?.map((v, i) => <VideoCard key={v.id} video={v} index={i} onPlay={(x) => { setPlaying(x); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />)}</div>
        </div>
      </section>
    </>
  )
}

import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Loading, PageHero } from '../components/Decor.tsx'
import { BlogCard } from '../components/Cards.tsx'
import { useContent } from '../lib/useContent.ts'
import { CONTENT_MODE } from '../content/index.ts'

export default function BlogList() {
  const { data, loading, error } = useContent((r) => r.listBlogPosts(), 'blogs-all')
  return (
    <>
      <Seo path="/blog" title="கட்டுரைகள்" description="ஆன்மீகம், கோயில், பூஜை, நவக்கிரகம், பரிகாரம் — ஆன்மீகச் சுடர் தமிழ்க் கட்டுரைகள்." />
      <PageHero badge={CONTENT_MODE === 'sample' ? 'மாதிரி உள்ளடக்கம்' : undefined} kicker="Blogs" title="கட்டுரைகள்" lead="ஆன்மீகம், கோயில், பூஜை, நவக்கிரகம் மற்றும் பரிகாரம் பற்றிய தமிழ்க் கட்டுரைகள்." />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          {loading && <Loading />}
          {error && <ErrorNote message={error} />}
          {data && data.length === 0 && <p className="empty">கட்டுரைகள் விரைவில்.</p>}
          <div className="card-grid">{data?.map((p) => <BlogCard key={p.id} post={p} />)}</div>
        </div>
      </section>
    </>
  )
}

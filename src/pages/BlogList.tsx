import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Loading, PageHero } from '../components/Decor.tsx'
import { BlogCard } from '../components/Cards.tsx'
import { useContent } from '../lib/useContent.ts'
import { CONTENT_MODE } from '../content/index.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function BlogList() {
  const { data, loading, error } = useContent((r) => r.listBlogPosts(), 'blogs-all')
  const { t, lp } = useI18n()
  return (
    <>
      <Seo path={lp('/blog')} title={t.navBlog} description={t.blogsLead} />
      <PageHero badge={CONTENT_MODE === 'sample' ? t.sampleBanner : undefined} kicker={t.navBlog} title={t.navBlog} lead={t.blogsLead} />
      <section className="block" style={{ paddingTop: 12 }}>
        <div className="wrap">
          <DeepamDivider />
          {loading && <Loading />}
          {error && <ErrorNote message={error} />}
          {data && data.length === 0 && <p className="empty">{t.blogsSoon}</p>}
          <div className="card-grid">{data?.map((p) => <BlogCard key={p.id} post={p} />)}</div>
        </div>
      </section>
    </>
  )
}

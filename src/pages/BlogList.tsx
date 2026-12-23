import { Seo } from '../components/Seo.tsx'
import { ErrorNote, Loading, PageHead } from '../components/Decor.tsx'
import { BlogCard } from '../components/Cards.tsx'
import { useContent } from '../lib/useContent.ts'
import { CONTENT_MODE } from '../content/index.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function BlogList() {
  const { t, lp, lang } = useI18n()
  const { data, loading, error } = useContent((r) => r.listBlogPosts({ lang }), `blogs-all-${lang}`)
  return (
    <>
      <Seo path={lp('/blog')} title={t.navBlog} description={t.blogsLead} />
      <PageHead badge={CONTENT_MODE === 'sample' ? t.sampleBanner : undefined} kicker={t.navBlog} title={t.navBlog} lead={t.blogsLead} />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          {loading && <Loading />}
          {error && <ErrorNote message={error} />}
          {data && data.length === 0 && <p className="empty">{t.blogsSoon}</p>}
          <div className="card-grid">{data?.map((p) => <BlogCard key={p.id} post={p} />)}</div>
        </div>
      </section>
    </>
  )
}

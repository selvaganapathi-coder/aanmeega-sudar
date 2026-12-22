import { useParams } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'
import { DeepamDivider, ErrorNote, Kolam, Loading, SampleTag, SectionHead } from '../components/Decor.tsx'
import { BlogCard } from '../components/Cards.tsx'
import { LLink } from '../components/LLink.tsx'
import { useContent } from '../lib/useContent.ts'
import { formatTa } from '../lib/dates.ts'
import { sanitizeHtml } from '../lib/sanitize.ts'
import { SITE } from '../config/site.ts'
import NotFound from './NotFound.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'

export default function BlogArticle() {
  const { slug = '' } = useParams()
  const post = useContent((r) => r.getBlogPost(slug), `post-${slug}`)
  const related = useContent((r) => r.listBlogPosts({ limit: 4 }), 'blogs4')
  const { t, lp } = useI18n()
  if (post.loading) return <div className="wrap article-page"><Loading /></div>
  if (post.error) return <div className="wrap article-page"><ErrorNote message={post.error} /></div>
  const p = post.data
  if (!p) return <NotFound />
  const others = (related.data ?? []).filter((x) => x.slug !== p.slug).slice(0, 3)
  return (
    <>
      <Seo path={lp(`/blog/${p.slug}`)} title={p.title} description={p.seoDescription || p.excerpt} image={p.coverUrl.replace(/\.webp$/, '-og.jpg').startsWith('/images/blog-temple') ? '/images/blog-temple-og.jpg' : p.coverUrl} type="article" />
      <article className="article-page">
        <div className="wrap">
          <p className="kicker">{p.category || t.navBlog}</p>
          <h1>{p.title}</h1>
          <p className="meta">
            {p.author} · {formatTa(p.publishedAt)} · {p.readMinutes} min {p.isSample && <SampleTag>{t.sampleBanner}</SampleTag>}
          </p>
          {p.coverUrl && (
            <div className="article-illu-wrap">
              <img className="article-illu" src={p.coverUrl} width="1200" height="750" alt={p.coverAlt} fetchPriority="high" />
            </div>
          )}
          <div className="article-body" dangerouslySetInnerHTML={{ __html: sanitizeHtml(p.bodyHtml) }} />
          <div className="cta-band">
            <div>
              <h3>{t.consultTitle}</h3>
              <p>{t.whatsappPhone}: {SITE.phone}</p>
            </div>
            <LLink className="btn" to="/consultation">{t.heroCtaConsult}</LLink>
          </div>
        </div>
      </article>
      <Kolam />
      {others.length > 0 && (
        <section className="block">
          <div className="wrap">
            <SectionHead kicker={t.navBlog} title={t.blogsTitle} />
            <DeepamDivider />
            <div className="card-grid">{others.map((o) => <BlogCard key={o.id} post={o} showPill={false} />)}</div>
          </div>
        </section>
      )}
    </>
  )
}

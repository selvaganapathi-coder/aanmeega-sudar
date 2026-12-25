import { useParams } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'
import { ErrorNote, Loading, SampleTag, SectionHead } from '../components/Decor.tsx'
import { BlogCard } from '../components/Cards.tsx'
import { LLink } from '../components/LLink.tsx'
import { useContent } from '../lib/useContent.ts'
import { sanitizeHtml } from '../lib/sanitize.ts'
import { SITE } from '../config/site.ts'
import NotFound from './NotFound.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { articleSeoDecision } from '../seo/blogSeo.ts'
import { blogAuthor, blogCategory, blogDate, blogReadTime, displayLangForPost } from '../i18n/blogDisplay.ts'
import { MESSAGES } from '../i18n/messages.ts'

export default function BlogArticle() {
  const { slug = '' } = useParams()
  const { t, lp, lang } = useI18n()
  const post = useContent((r) => r.getBlogPost(slug, lang), `post-${slug}-${lang}`)
  const related = useContent((r) => r.listBlogPosts({ limit: 4, lang }), `blogs4-${lang}`)
  if (post.loading) return <div className="wrap article-page"><Loading /></div>
  if (post.error) return <div className="wrap article-page"><ErrorNote message={post.error} /></div>
  const p = post.data
  if (!p) return <NotFound />
  const seo = articleSeoDecision({ pageLang: lang, slug: p.slug, availableLangs: p.availableLangs, fallback: p.fallback })
  const displayLang = displayLangForPost(lang, p.fallback, p.contentLang)
  const display = MESSAGES[displayLang]
  const others = (related.data ?? []).filter((x) => x.slug !== p.slug).slice(0, 3)
  const image = p.coverUrl.replace(/\.webp$/, '-og.jpg').startsWith('/images/blog-temple') ? '/images/blog-temple-og.jpg' : p.coverUrl
  return (
    <>
      <Seo
        path={lp(`/blog/${p.slug}`)}
        title={p.seoTitle || p.title}
        description={p.seoDescription || p.excerpt}
        image={image}
        type="article"
        noindex={seo.noindex}
        canonicalPath={seo.canonicalPath}
        hreflangLangs={seo.hreflangLangs}
        contentLang={seo.contentLang}
        datePublished={p.publishedAt}
        dateModified={p.publishedAt}
      />
      <article className="article-page" lang={seo.contentLang === 'ta' ? 'ta-IN' : undefined}>
        <div className="wrap">
          {p.fallback && <p className="article-fallback-note" role="status">{t.articleTamilOnly}</p>}
          <p className="kicker">{blogCategory(p.category, displayLang, display.navBlog)}</p>
          <h1>{p.title}</h1>
          <p className="meta">
            {blogAuthor(displayLang)} · {blogDate(p.publishedAt, displayLang)} · {blogReadTime(p.readMinutes, displayLang)} {p.isSample && <SampleTag>{display.sampleBanner}</SampleTag>}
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
      {others.length > 0 && (
        <section className="block">
          <div className="wrap">
            <SectionHead kicker={t.navBlog} title={t.blogsTitle} />
            <div className="card-grid">{others.map((o) => <BlogCard key={o.id} post={o} showPill={false} />)}</div>
          </div>
        </section>
      )}
    </>
  )
}

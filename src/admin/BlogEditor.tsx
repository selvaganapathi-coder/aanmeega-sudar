import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { RichTextEditor } from './RichTextEditor.tsx'
import { LangStatus } from './LangStatus.tsx'
import { getRepo } from '../content/index.ts'
import { newId } from '../content/repo.ts'
import type { BlogPost, BlogTranslation } from '../content/types.ts'
import { SITE } from '../config/site.ts'
import { resizeImage } from '../lib/image.ts'
import { todayIST } from '../lib/dates.ts'
import { DEFAULT_LANG, LANGS, LANG_INFO, type Lang } from '../i18n/languages.ts'
import { emptyTranslation, langFill, translationFilled, withTamilDisplay } from '../content/blogI18n.ts'

const blank = (): BlogPost => withTamilDisplay({
  id: newId(), slug: '', title: '', excerpt: '', bodyHtml: '', coverUrl: '', coverAlt: '', category: 'கட்டுரை',
  author: SITE.businessNameTa, publishedAt: todayIST(), readMinutes: 3, status: 'draft', seoDescription: '', isSample: false,
  translations: { ta: emptyTranslation('ta') }, contentLang: 'ta', fallback: false, availableLangs: [],
})

/** Latin slug from a title; Tamil titles need a manual slug. */
const slugify = (t: string) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-').slice(0, 80)

const FILL_HELP: Record<string, string> = {
  published: 'இந்த மொழி தளத்தில் தெரியும் · Visible on the site',
  draft: 'எழுதப்பட்டுள்ளது, இன்னும் வெளியிடவில்லை · Written, not published',
  missing: 'இன்னும் எழுதவில்லை · Not written yet',
}

export default function BlogEditor() {
  const { id } = useParams()
  const nav = useNavigate()
  const [post, setPost] = useState<BlogPost | null>(id ? null : blank())
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG)
  const [uploading, setUploading] = useState(false)
  const { busy, status, setStatus, run } = useSaver()

  useEffect(() => {
    if (!id) return
    getRepo().then((r) => r.getBlogPostById(id)).then((p) => setPost(p ? withTamilDisplay(p) : blank()))
  }, [id])

  if (!post) return <p className="admin-loading">ஏற்றுகிறது…</p>
  const current: BlogTranslation = post.translations[lang] ?? emptyTranslation(lang)
  const fill = langFill(post, lang)

  const setShared = (patch: Partial<BlogPost>) => setPost({ ...post, ...patch, isSample: false })
  const setLangFields = (patch: Partial<BlogTranslation>) => {
    const next = { ...current, ...patch, lang }
    const translations = { ...post.translations, [lang]: next }
    const tamil = translations.ta ?? emptyTranslation('ta')
    setPost({
      ...post,
      translations,
      title: tamil.title,
      excerpt: tamil.excerpt,
      bodyHtml: tamil.bodyHtml,
      coverAlt: tamil.coverAlt,
      seoTitle: tamil.seoTitle,
      seoDescription: tamil.seoDescription,
      isSample: false,
    })
  }

  const upload = async (f: File | undefined) => {
    if (!f) return
    if (f.size > 5 * 1024 * 1024 * 3) return setStatus({ kind: 'err', text: 'படம் மிகப் பெரியது. / Image too large.' })
    setUploading(true)
    try {
      const blob = await resizeImage(f)
      const ext = blob.type === 'image/webp' ? 'webp' : (f.name.split('.').pop() ?? 'jpg')
      const url = await (await getRepo()).uploadCover(blob, `${post.slug || 'post'}.${ext}`)
      const tamil = post.translations.ta ?? emptyTranslation('ta')
      setShared({
        coverUrl: url,
        translations: { ...post.translations, ta: { ...tamil, coverAlt: tamil.coverAlt || tamil.title } },
        coverAlt: post.coverAlt || tamil.title,
      })
    } catch (e) {
      setStatus({ kind: 'err', text: e instanceof Error ? e.message : String(e) })
    } finally {
      setUploading(false)
    }
  }

  const save = (publish?: boolean) =>
    run(async () => {
      const tamil = post.translations.ta ?? emptyTranslation('ta')
      const p = withTamilDisplay({
        ...post,
        status: publish === undefined ? post.status : publish ? ('published' as const) : ('draft' as const),
        translations: {
          ...post.translations,
          ta: { ...tamil, published: publish === undefined ? post.status === 'published' : publish },
        },
      })
      if (!tamil.title.trim()) throw new Error('தமிழ் தலைப்பு தேவை. / Tamil title is required.')
      if (!tamil.bodyHtml.replace(/<[^>]+>/g, ' ').trim()) throw new Error('தமிழ் உள்ளடக்கம் தேவை. / Tamil body is required.')
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) throw new Error('URL (slug): ஆங்கில சிறிய எழுத்து, எண், "-" மட்டும். / Slug: lowercase letters, digits and hyphens.')
      for (const code of LANGS) {
        if (code === 'ta') continue
        const t = p.translations[code]
        if (!t) continue
        const hasAny = t.title.trim() || t.bodyHtml.replace(/<[^>]+>/g, ' ').trim() || t.excerpt.trim()
        if (hasAny && !translationFilled(t)) throw new Error(`${LANG_INFO[code].native}: தலைப்பும் உள்ளடக்கமும் தேவை. / Title and body are required.`)
      }
      const words = tamil.bodyHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
      p.readMinutes = Math.max(1, Math.round(words / 150))
      const saved = await (await getRepo()).saveBlogPost(p)
      setPost(saved)
      if (!id) nav(`/admin/blogs/${saved.id}`, { replace: true })
    })

  return (
    <>
      <AdminHead title={id ? 'கட்டுரையைத் திருத்து' : 'புதிய கட்டுரை'} en={id ? 'Edit post' : 'New post'}>
        <Link className="btn btn-ghost" to="/admin/blogs">← பட்டியல்</Link>
      </AdminHead>
      <form className="admin-card" onSubmit={(e) => { e.preventDefault(); save() }}>
        <p className="muted small editor-help">ஒவ்வொரு மொழியையும் நீங்களே எழுதுங்கள். தானியங்கி மொழிபெயர்ப்பு இல்லை. / Write each language yourself. Nothing is translated automatically.</p>
        <LangStatus post={post} />
        <label>URL (slug) <small className="muted">/blog/…</small><input value={post.slug} onChange={(e) => setShared({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} placeholder="eg. karthigai-deepam-2026" inputMode="url" /></label>
        <div className="two">
          <label>வகை · Category<input value={post.category} onChange={(e) => setShared({ category: e.target.value })} /></label>
          <label>வெளியீட்டுத் தேதி · Publish date<input type="date" value={post.publishedAt.slice(0, 10)} onChange={(e) => setShared({ publishedAt: e.target.value })} /></label>
        </div>
        <div className="cover-field">
          <span className="label">அட்டைப் படம் · Cover image</span>
          {post.coverUrl && <img src={post.coverUrl} alt="" className="cover-preview" />}
          <label className="btn btn-secondary file-btn">
            {uploading ? 'பதிவேற்றுகிறது…' : post.coverUrl ? 'படத்தை மாற்று · Change' : 'படம் தேர்ந்தெடு · Choose image'}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => upload(e.target.files?.[0])} hidden />
          </label>
        </div>

        <div className="lang-tabs" role="tablist" aria-label="கட்டுரை மொழி · Article language">
          {LANGS.map((code) => {
            const state = langFill(post, code)
            return (
              <button
                key={code}
                type="button"
                role="tab"
                aria-selected={lang === code}
                className={`lang-tab ${state}${lang === code ? ' on' : ''}`}
                onClick={() => setLang(code)}
              >
                <span>{LANG_INFO[code].native}</span>
                <small>{state === 'published' ? 'வெளியீடு' : state === 'draft' ? 'வரைவு' : 'இல்லை'}</small>
              </button>
            )
          })}
        </div>

        <p className={`lang-fill-note ${fill}`}>{LANG_INFO[lang].native}: {FILL_HELP[fill]}</p>
        {lang === 'ta' && <p className="muted small">தமிழ் கட்டாயம். மற்ற மொழிகள் விருப்பம். / Tamil is required. Other languages are optional.</p>}

        <label>தலைப்பு · Title<input value={current.title} onChange={(e) => {
          const title = e.target.value
          const next = { ...current, title, lang }
          const translations = { ...post.translations, [lang]: next }
          const tamil = translations.ta ?? emptyTranslation('ta')
          setPost({
            ...post,
            translations,
            title: tamil.title,
            excerpt: tamil.excerpt,
            bodyHtml: tamil.bodyHtml,
            coverAlt: tamil.coverAlt,
            seoTitle: tamil.seoTitle,
            seoDescription: tamil.seoDescription,
            slug: lang === 'ta' ? (post.slug || slugify(title)) : post.slug,
            isSample: false,
          })
        }} required={lang === 'ta'} /></label>
        <label>சுருக்கம் · Excerpt<textarea rows={2} value={current.excerpt} onChange={(e) => setLangFields({ excerpt: e.target.value })} /></label>
        <label>பட விவரம் (alt) · Image description<input value={current.coverAlt} onChange={(e) => setLangFields({ coverAlt: e.target.value })} /></label>
        <span className="label">உள்ளடக்கம் · Body</span>
        <RichTextEditor key={lang} value={current.bodyHtml} onChange={(bodyHtml) => setLangFields({ bodyHtml })} />
        <label>SEO தலைப்பு · SEO title<input value={current.seoTitle ?? ''} onChange={(e) => setLangFields({ seoTitle: e.target.value })} /></label>
        <label>SEO விவரம் · SEO description<textarea rows={2} maxLength={160} value={current.seoDescription ?? ''} onChange={(e) => setLangFields({ seoDescription: e.target.value })} /></label>
        {lang !== 'ta' && (
          <label className="check lang-publish">
            <input
              type="checkbox"
              checked={!!current.published}
              onChange={(e) => setLangFields({ published: e.target.checked })}
            />
            இந்த மொழியை வெளியிடு · Publish this language
          </label>
        )}
        <StatusLine status={status} />
        <div className="sticky-save">
          <span className="muted small">{post.status === 'published' ? 'கட்டுரை வெளியிடப்பட்டது · Post published' : 'கட்டுரை வரைவு · Post draft'}</span>
          <button type="button" className="btn btn-ghost" disabled={busy || uploading} onClick={() => save(false)}>வரைவாகச் சேமி · Save draft</button>
          <button type="button" className="btn btn-primary" disabled={busy || uploading} onClick={() => save(true)}>தமிழை வெளியிடு · Publish Tamil</button>
        </div>
      </form>
    </>
  )
}

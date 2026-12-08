import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { RichTextEditor } from './RichTextEditor.tsx'
import { getRepo } from '../content/index.ts'
import { newId } from '../content/repo.ts'
import type { BlogPost } from '../content/types.ts'
import { SITE } from '../config/site.ts'
import { resizeImage } from '../lib/image.ts'
import { todayIST } from '../lib/dates.ts'

const blank = (): BlogPost => ({
  id: newId(), slug: '', title: '', excerpt: '', bodyHtml: '', coverUrl: '', coverAlt: '', category: 'கட்டுரை',
  author: SITE.businessNameTa, publishedAt: todayIST(), readMinutes: 3, status: 'draft', seoDescription: '', isSample: false,
})

/** Latin slug from a title; Tamil titles need a manual slug. */
const slugify = (t: string) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-').slice(0, 80)

export default function BlogEditor() {
  const { id } = useParams()
  const nav = useNavigate()
  const [post, setPost] = useState<BlogPost | null>(id ? null : blank())
  const [uploading, setUploading] = useState(false)
  const { busy, status, setStatus, run } = useSaver()

  useEffect(() => {
    if (!id) return
    getRepo().then((r) => r.getBlogPostById(id)).then((p) => setPost(p ?? blank()))
  }, [id])

  if (!post) return <p className="admin-loading">ஏற்றுகிறது…</p>
  const set = (patch: Partial<BlogPost>) => setPost({ ...post, ...patch, isSample: false })

  const upload = async (f: File | undefined) => {
    if (!f) return
    if (f.size > 5 * 1024 * 1024 * 3) return setStatus({ kind: 'err', text: 'படம் மிகப் பெரியது. / Image too large.' })
    setUploading(true)
    try {
      const blob = await resizeImage(f)
      const ext = blob.type === 'image/webp' ? 'webp' : (f.name.split('.').pop() ?? 'jpg')
      const url = await (await getRepo()).uploadCover(blob, `${post.slug || 'post'}.${ext}`)
      set({ coverUrl: url, coverAlt: post.coverAlt || post.title })
    } catch (e) {
      setStatus({ kind: 'err', text: e instanceof Error ? e.message : String(e) })
    } finally {
      setUploading(false)
    }
  }

  const save = (publish?: boolean) =>
    run(async () => {
      const p = { ...post, status: publish === undefined ? post.status : publish ? ('published' as const) : ('draft' as const) }
      if (!p.title.trim()) throw new Error('தலைப்பு தேவை. / Title is required.')
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) throw new Error('URL (slug): ஆங்கில சிறிய எழுத்து, எண், "-" மட்டும். / Slug: lowercase letters, digits and hyphens.')
      const words = p.bodyHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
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
        <label>தலைப்பு · Title<input value={post.title} onChange={(e) => set({ title: e.target.value, slug: post.slug || slugify(e.target.value) })} required /></label>
        <label>URL (slug) <small className="muted">/blog/…</small><input value={post.slug} onChange={(e) => set({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} placeholder="eg. karthigai-deepam-2026" inputMode="url" /></label>
        <div className="two">
          <label>வகை · Category<input value={post.category} onChange={(e) => set({ category: e.target.value })} /></label>
          <label>வெளியீட்டுத் தேதி · Publish date<input type="date" value={post.publishedAt.slice(0, 10)} onChange={(e) => set({ publishedAt: e.target.value })} /></label>
        </div>
        <label>சுருக்கம் · Excerpt<textarea rows={2} value={post.excerpt} onChange={(e) => set({ excerpt: e.target.value })} /></label>
        <div className="cover-field">
          <span className="label">அட்டைப் படம் · Cover image</span>
          {post.coverUrl && <img src={post.coverUrl} alt="" className="cover-preview" />}
          <label className="btn btn-secondary file-btn">
            {uploading ? 'பதிவேற்றுகிறது…' : post.coverUrl ? 'படத்தை மாற்று · Change' : 'படம் தேர்ந்தெடு · Choose image'}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => upload(e.target.files?.[0])} hidden />
          </label>
          <label>பட விவரம் (alt) · Image description<input value={post.coverAlt} onChange={(e) => set({ coverAlt: e.target.value })} /></label>
        </div>
        <span className="label">உள்ளடக்கம் · Body</span>
        <RichTextEditor value={post.bodyHtml} onChange={(bodyHtml) => setPost((p) => (p ? { ...p, bodyHtml, isSample: false } : p))} />
        <label>SEO விவரம் · SEO description<textarea rows={2} maxLength={160} value={post.seoDescription ?? ''} onChange={(e) => set({ seoDescription: e.target.value })} /></label>
        <StatusLine status={status} />
        <div className="sticky-save">
          <span className="muted small">{post.status === 'published' ? 'வெளியிடப்பட்டது · Published' : 'வரைவு · Draft'}</span>
          <button type="button" className="btn btn-ghost" disabled={busy || uploading} onClick={() => save(false)}>வரைவாகச் சேமி · Save draft</button>
          <button type="button" className="btn btn-primary" disabled={busy || uploading} onClick={() => save(true)}>வெளியிடு · Publish</button>
        </div>
      </form>
    </>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { LangStatus } from './LangStatus.tsx'
import { getRepo } from '../content/index.ts'
import type { BlogPost } from '../content/types.ts'
import { formatTa } from '../lib/dates.ts'

export default function BlogsAdmin() {
  const [list, setList] = useState<BlogPost[] | null>(null)
  const { status, run } = useSaver()
  const load = () => getRepo().then((r) => r.listAllBlogPosts()).then(setList)
  useEffect(() => {
    load()
  }, [])
  const del = (p: BlogPost) => window.confirm(`"${p.title}" — நீக்கவா? Delete?`) && run(async () => { await (await getRepo()).deleteBlogPost(p.id); await load() }, 'நீக்கப்பட்டது ✓ Deleted')
  return (
    <>
      <AdminHead title="கட்டுரைகள்" en="Blog posts">
        <Link className="btn btn-primary" to="/admin/blogs/new">+ புதியது · New</Link>
      </AdminHead>
      <StatusLine status={status} />
      <div className="admin-list">
        {list?.map((p) => (
          <div key={p.id} className="admin-row with-thumb blog-admin-row">
            {p.coverUrl ? <img src={p.coverUrl} alt="" width="72" height="48" /> : <span className="thumb-empty" />}
            <div className="grow">
              <strong>{p.title}</strong>
              <p className="muted small">
                {p.status === 'published' ? `வெளியீடு ${formatTa(p.publishedAt)}` : 'வரைவு · Draft'} · /blog/{p.slug} {p.isSample && <span className="sample-tag">மாதிரி</span>}
              </p>
              <LangStatus post={p} compact />
            </div>
            <div className="row-actions">
              <Link className="btn btn-ghost btn-sm" to={`/admin/blogs/${p.id}`}>திருத்து</Link>
              <button type="button" className="btn btn-ghost btn-sm danger" onClick={() => del(p)}>நீக்கு</button>
            </div>
          </div>
        ))}
        {list && list.length === 0 && <p className="muted">இன்னும் கட்டுரைகள் இல்லை.</p>}
      </div>
    </>
  )
}

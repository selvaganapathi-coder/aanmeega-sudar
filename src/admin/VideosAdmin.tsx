import { useEffect, useState } from 'react'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { getRepo } from '../content/index.ts'
import { newId } from '../content/repo.ts'
import type { Video } from '../content/types.ts'
import { todayIST } from '../lib/dates.ts'
import { youtubeThumb } from '../components/Cards.tsx'

export const youtubeIdFrom = (url: string): string => {
  const m = url.trim().match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{6,})/)
  return m ? m[1] : ''
}

export default function VideosAdmin() {
  const [list, setList] = useState<Video[]>([])
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [editing, setEditing] = useState<Video | null>(null)
  const { busy, status, run } = useSaver()
  const load = () => getRepo().then((r) => r.listAllVideos()).then(setList)
  useEffect(() => {
    load()
  }, [])

  const reset = () => { setUrl(''); setTitle(''); setEditing(null) }
  const save = () =>
    run(async () => {
      const id = youtubeIdFrom(url)
      if (!id) throw new Error('சரியான YouTube இணைப்பு தேவை (https://youtube.com/… அல்லது https://youtu.be/…). / A valid YouTube link is required.')
      if (!title.trim()) throw new Error('தலைப்பு தேவை. / Title is required.')
      const v: Video = editing
        ? { ...editing, youtubeId: id, title, isSample: false, thumbnailUrl: undefined, durationLabel: undefined }
        : { id: newId(), youtubeId: id, title, publishedAt: todayIST(), sortOrder: (list.at(-1)?.sortOrder ?? 0) + 1, published: true, isSample: false }
      await (await getRepo()).saveVideo(v)
      reset()
      await load()
    })
  const toggle = (v: Video) => run(async () => { await (await getRepo()).saveVideo({ ...v, published: !v.published }); await load() })
  const move = (i: number, d: -1 | 1) =>
    run(async () => {
      const a = list[i], b = list[i + d]
      if (!a || !b) return
      const repo = await getRepo()
      await repo.saveVideo({ ...a, sortOrder: b.sortOrder })
      await repo.saveVideo({ ...b, sortOrder: a.sortOrder })
      await load()
    }, 'வரிசை மாற்றப்பட்டது ✓')
  const del = (v: Video) => window.confirm(`"${v.title}" — நீக்கவா? Delete?`) && run(async () => { await (await getRepo()).deleteVideo(v.id); await load() }, 'நீக்கப்பட்டது ✓ Deleted')

  return (
    <>
      <AdminHead title="வீடியோக்கள்" en="YouTube videos" />
      <form className="admin-card" onSubmit={(e) => { e.preventDefault(); save() }}>
        <h2>{editing ? 'திருத்து · Edit' : 'புதிய வீடியோ · Add video'}</h2>
        <label>YouTube இணைப்பு · Link<input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://youtu.be/…" inputMode="url" /></label>
        <label>தலைப்பு · Title<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        {youtubeIdFrom(url) && <img className="cover-preview" src={`https://i.ytimg.com/vi/${youtubeIdFrom(url)}/hqdefault.jpg`} alt="" />}
        <StatusLine status={status} />
        <div className="form-actions">
          <button className="btn btn-primary" disabled={busy}>சேமி · Save</button>
          {editing && <button type="button" className="btn btn-ghost" onClick={reset}>ரத்து</button>}
        </div>
      </form>
      <div className="admin-list">
        {list.map((v, i) => (
          <div key={v.id} className="admin-row with-thumb">
            <img src={youtubeThumb(v)} alt="" width="72" height="48" />
            <div className="grow">
              <strong>{v.title}</strong>
              <p className="muted small">{v.published ? 'வெளியிடப்பட்டது' : 'மறைக்கப்பட்டது · Hidden'} {v.isSample && <span className="sample-tag">மாதிரி</span>}</p>
            </div>
            <div className="row-actions">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label="மேலே">↑</button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => move(i, 1)} disabled={i === list.length - 1} aria-label="கீழே">↓</button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => toggle(v)}>{v.published ? 'மறை' : 'காட்டு'}</button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setEditing(v); setTitle(v.title); setUrl(v.youtubeId ? `https://youtu.be/${v.youtubeId}` : '') }}>திருத்து</button>
              <button type="button" className="btn btn-ghost btn-sm danger" onClick={() => del(v)}>நீக்கு</button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

import { useEffect, useState } from 'react'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { getRepo } from '../content/index.ts'
import type { SiteSettings } from '../content/types.ts'

export default function SettingsAdmin() {
  const [form, setForm] = useState<SiteSettings | null>(null)
  const { busy, status, setStatus, run } = useSaver()
  useEffect(() => {
    getRepo().then((r) => r.getSiteSettings()).then(setForm).catch((e: unknown) => setStatus({ kind: 'err', text: e instanceof Error ? e.message : String(e) }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  if (!form) return <><AdminHead title="அமைப்புகள்" en="Site settings" /><StatusLine status={status} /></>
  const set = (k: keyof SiteSettings, v: string) => setForm({ ...form, [k]: v })
  const setSocial = (k: 'youtube' | 'instagram' | 'facebook', v: string) => setForm({ ...form, socialLinks: { ...form.socialLinks, [k]: v } })
  const save = () =>
    run(async () => {
      if (!form.siteName.trim()) throw new Error('தளப் பெயர் தேவை. / Site name is required.')
      await (await getRepo()).saveSiteSettings(form)
    })
  return (
    <>
      <AdminHead title="அமைப்புகள்" en="Site settings" />
      <form className="admin-card" onSubmit={(e) => { e.preventDefault(); save() }} data-testid="settings-form">
        <label>தளப் பெயர் · Site name<input value={form.siteName} onChange={(e) => set('siteName', e.target.value)} /></label>
        <label>வாசகம் · Tagline<input value={form.tagline} onChange={(e) => set('tagline', e.target.value)} /></label>
        <label>வாட்ஸ்அப் எண் · WhatsApp number<input value={form.whatsappNumber} onChange={(e) => set('whatsappNumber', e.target.value)} /></label>
        <div className="two">
          <label>YouTube<input value={form.socialLinks.youtube ?? ''} onChange={(e) => setSocial('youtube', e.target.value)} /></label>
          <label>Instagram<input value={form.socialLinks.instagram ?? ''} onChange={(e) => setSocial('instagram', e.target.value)} /></label>
        </div>
        <label>Facebook<input value={form.socialLinks.facebook ?? ''} onChange={(e) => setSocial('facebook', e.target.value)} /></label>
        <label>அடிக்குறிப்பு · Footer text<textarea rows={2} value={form.footerText} onChange={(e) => set('footerText', e.target.value)} /></label>
        <StatusLine status={status} />
        <div className="form-actions"><button className="btn btn-primary" disabled={busy}>சேமி · Save</button></div>
      </form>
    </>
  )
}

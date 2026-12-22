import { Link } from 'react-router-dom'
import { useAdminAuth } from './AdminApp.tsx'
import { AdminHead } from './ui.tsx'
import { CONTENT_MODE } from '../content/index.ts'

const ITEMS = [
  { to: '/admin/rasi-palan', t: 'ராசி பலன்', e: 'Daily, weekly, monthly palan for 12 rasis' },
  { to: '/admin/panchangam', t: 'பஞ்சாங்கம்', e: 'Daily panchangam entries' },
  { to: '/admin/blogs', t: 'கட்டுரைகள்', e: 'Blog posts with cover image' },
  { to: '/admin/blogs/new', t: 'புதிய கட்டுரை', e: 'Write a new post' },
  { to: '/admin/videos', t: 'வீடியோக்கள்', e: 'YouTube links' },
  { to: '/admin/consultation', t: 'ஆலோசனை', e: 'Consultation cards & WhatsApp text' },
  { to: '/admin/inquiries', t: 'முன்பதிவுகள்', e: 'Booking inquiries from the website' },
  { to: '/admin/page-views', t: 'பார்வைகள்', e: 'Public page views by path and language' },
  { to: '/admin/settings', t: 'அமைப்புகள்', e: 'Site name, tagline, WhatsApp, social links' },
]

export default function Dashboard() {
  const { session } = useAdminAuth()
  return (
    <>
      <AdminHead title="வணக்கம்" en={`${session?.email ?? ''} · ${CONTENT_MODE === 'sample' ? 'sample mode' : 'Supabase'}`} />
      <div className="admin-grid">
        {ITEMS.map((i) => (
          <Link key={i.to} to={i.to} className="admin-tile">
            <strong>{i.t}</strong>
            <span>{i.e}</span>
          </Link>
        ))}
      </div>
    </>
  )
}

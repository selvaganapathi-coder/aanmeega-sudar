import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo.tsx'

export default function NotFound() {
  return (
    <section className="block">
      <Seo path="/404" title="பக்கம் கிடைக்கவில்லை" />
      <div className="wrap section-head">
        <p className="kicker">404</p>
        <h1>பக்கம் கிடைக்கவில்லை</h1>
        <p className="lead">Page not found. நீங்கள் தேடிய பக்கம் இல்லை அல்லது நகர்த்தப்பட்டுள்ளது.</p>
        <Link className="btn btn-primary" to="/">முகப்புக்குச் செல்</Link>
      </div>
    </section>
  )
}

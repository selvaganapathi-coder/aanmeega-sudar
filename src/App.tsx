import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.tsx'
import { Loading } from './components/Decor.tsx'
import Home from './pages/Home.tsx'
import RasiPalanPage from './pages/RasiPalanPage.tsx'
import BlogList from './pages/BlogList.tsx'
import BlogArticle from './pages/BlogArticle.tsx'
import Videos from './pages/Videos.tsx'
import Consultation from './pages/Consultation.tsx'
import Pricing from './pages/Pricing.tsx'
import About from './pages/About.tsx'
import Contact from './pages/Contact.tsx'
import PolicyPage from './pages/PolicyPage.tsx'
import NotFound from './pages/NotFound.tsx'

const AdminApp = lazy(() => import('./admin/AdminApp.tsx'))
const AiJothidarPage = lazy(() => import('./features/ai-jothidar/AiJothidarPage.tsx'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<Suspense fallback={<Loading />}><AdminApp /></Suspense>} />
        <Route element={<Layout />}>
          {/* Site entry opens the ஜாதகம் page (AI ஜோதிடர்) directly, so mobile visitors find the AI chat at once. */}
          <Route index element={<Navigate to="/ai-jothidar" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="rasi-palan" element={<RasiPalanPage />} />
          <Route path="rasi-palan/:rasi" element={<RasiPalanPage />} />
          <Route path="blog" element={<BlogList />} />
          <Route path="blog/:slug" element={<BlogArticle />} />
          <Route path="videos" element={<Videos />} />
          <Route path="consultation" element={<Consultation />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="ai-jothidar" element={<Suspense fallback={<Loading />}><AiJothidarPage /></Suspense>} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="terms" element={<PolicyPage id="terms" />} />
          <Route path="privacy" element={<PolicyPage id="privacy" />} />
          <Route path="refund-policy" element={<PolicyPage id="refund" />} />
          <Route path="service-delivery" element={<PolicyPage id="delivery" />} />
          <Route path="disclaimer" element={<PolicyPage id="disclaimer" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

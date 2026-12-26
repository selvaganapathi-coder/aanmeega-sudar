import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout.tsx'
import { Loading } from './components/Decor.tsx'
import Home from './pages/Home.tsx'
import Jathagam from './pages/Jathagam.tsx'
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
import PanchangamPage from './pages/PanchangamPage.tsx'
import TamilCalendarPage from './pages/TamilCalendarPage.tsx'
import PoruthamPage from './pages/PoruthamPage.tsx'
import { WeeklyPalanPage, MonthlyPalanPage } from './pages/PeriodPalanPage.tsx'
import YearPalanPage from './pages/YearPalanPage.tsx'
import { GuruPeyarchiHub, RahuKetuPeyarchiHub, SaniPeyarchiHub } from './pages/PeyarchiHubPage.tsx'
import { GuruPeyarchiRasi, RahuKetuPeyarchiRasi, SaniPeyarchiRasi } from './pages/PeyarchiRasiPage.tsx'
import AanmeegamPage from './pages/AanmeegamPage.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { PREFIXED_LANGS } from './i18n/languages.ts'
import { localizePath, stripLangPrefix } from './i18n/paths.ts'
import { AnalyticsTracker } from './components/AnalyticsTracker.tsx'

const AdminApp = lazy(() => import('./admin/AdminApp.tsx'))

function TaPrefixRedirect() {
  const { pathname, search, hash } = useLocation()
  const bare = stripLangPrefix(pathname).path
  return <Navigate to={localizePath('ta', bare) + search + hash} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <I18nProvider>
        <Routes>
          <Route path="/admin/*" element={<Suspense fallback={<Loading />}><AdminApp /></Suspense>} />
          <Route path="/ta" element={<TaPrefixRedirect />} />
          <Route path="/ta/*" element={<TaPrefixRedirect />} />
          {PREFIXED_LANGS.map((lang) => (
            <Route key={lang} path={`/${lang}`} element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="jathagam" element={<Jathagam />} />
              <Route path="panchangam" element={<PanchangamPage />} />
              <Route path="tamil-calendar" element={<TamilCalendarPage />} />
              <Route path="rasi-palan" element={<RasiPalanPage />} />
                            <Route path="thirumana-porutham" element={<PoruthamPage />} />
              <Route path="rasi-palan/vara-palan" element={<WeeklyPalanPage />} />
              <Route path="rasi-palan/matha-palan" element={<MonthlyPalanPage />} />
              <Route path="rasi-palan-2027" element={<YearPalanPage />} />
              <Route path="guru-peyarchi-2027" element={<GuruPeyarchiHub />} />
              <Route path="guru-peyarchi-2027/:rasi" element={<GuruPeyarchiRasi />} />
              <Route path="rahu-ketu-peyarchi-2026-2028" element={<RahuKetuPeyarchiHub />} />
              <Route path="rahu-ketu-peyarchi-2026-2028/:rasi" element={<RahuKetuPeyarchiRasi />} />
              <Route path="sani-peyarchi-2027-2028" element={<SaniPeyarchiHub />} />
              <Route path="sani-peyarchi-2027-2028/:rasi" element={<SaniPeyarchiRasi />} />
              <Route path="aanmeegam" element={<AanmeegamPage />} />
            <Route path="rasi-palan/:rasi" element={<RasiPalanPage />} />
              <Route path="blog" element={<BlogList />} />
              <Route path="blog/:slug" element={<BlogArticle />} />
              <Route path="videos" element={<Videos />} />
              <Route path="consultation" element={<Consultation />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="terms" element={<PolicyPage id="terms" />} />
              <Route path="privacy" element={<PolicyPage id="privacy" />} />
              <Route path="refund-policy" element={<PolicyPage id="refund" />} />
              <Route path="service-delivery" element={<PolicyPage id="delivery" />} />
              <Route path="disclaimer" element={<PolicyPage id="disclaimer" />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          ))}
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="jathagam" element={<Jathagam />} />
              <Route path="panchangam" element={<PanchangamPage />} />
              <Route path="tamil-calendar" element={<TamilCalendarPage />} />
            <Route path="rasi-palan" element={<RasiPalanPage />} />
                          <Route path="thirumana-porutham" element={<PoruthamPage />} />
              <Route path="rasi-palan/vara-palan" element={<WeeklyPalanPage />} />
              <Route path="rasi-palan/matha-palan" element={<MonthlyPalanPage />} />
              <Route path="rasi-palan-2027" element={<YearPalanPage />} />
              <Route path="guru-peyarchi-2027" element={<GuruPeyarchiHub />} />
              <Route path="guru-peyarchi-2027/:rasi" element={<GuruPeyarchiRasi />} />
              <Route path="rahu-ketu-peyarchi-2026-2028" element={<RahuKetuPeyarchiHub />} />
              <Route path="rahu-ketu-peyarchi-2026-2028/:rasi" element={<RahuKetuPeyarchiRasi />} />
              <Route path="sani-peyarchi-2027-2028" element={<SaniPeyarchiHub />} />
              <Route path="sani-peyarchi-2027-2028/:rasi" element={<SaniPeyarchiRasi />} />
              <Route path="aanmeegam" element={<AanmeegamPage />} />
              <Route path="rasi-palan/:rasi" element={<RasiPalanPage />} />
            <Route path="blog" element={<BlogList />} />
            <Route path="blog/:slug" element={<BlogArticle />} />
            <Route path="videos" element={<Videos />} />
            <Route path="consultation" element={<Consultation />} />
            <Route path="pricing" element={<Pricing />} />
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
        <AnalyticsTracker />
      </I18nProvider>
    </BrowserRouter>
  )
}

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { pauseAnalytics, resumeAnalytics, startAnalytics, trackPageView } from '../lib/analytics.ts'
import { isAdminPath } from '../lib/analyticsGate.ts'

/** SPA page views and event bootstrap. Renders nothing; never tracks /admin. */
export function AnalyticsTracker() {
  const { pathname, search } = useLocation()
  const { lang } = useI18n()

  useEffect(() => {
    if (isAdminPath(pathname)) {
      pauseAnalytics()
      return
    }
    resumeAnalytics()
    startAnalytics()
    let cancelled = false
    let timer = 0
    const startedAt = Date.now()
    const initialTitle = document.title
    const send = () => {
      if (cancelled) return
      const title = document.title
      const waited = Date.now() - startedAt
      if ((title && title !== initialTitle) || waited >= 400) {
        trackPageView({ pathname, search, lang, title })
        return
      }
      timer = window.setTimeout(send, 50)
    }
    timer = window.setTimeout(send, 0)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [pathname, search, lang])

  return null
}

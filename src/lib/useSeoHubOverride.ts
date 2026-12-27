import { useEffect, useState } from 'react'
import { getRepo } from '../content/index.ts'
import type { Lang } from '../i18n/languages.ts'
import type { SeoHubKey, SeoHubOverrideData, SeoHubScope } from '../content/seoHubOverrides.ts'

/**
 * Loads an optional published admin override from Supabase (or sample localStorage).
 * Always starts with null so prerendered static HTML renders instantaneously with zero layout shift.
 */
export function useSeoHubOverride(hubKey: SeoHubKey, scope: SeoHubScope, lang: Lang): SeoHubOverrideData | null {
  const [override, setOverride] = useState<SeoHubOverrideData | null>(null)

  useEffect(() => {
    let alive = true
    getRepo()
      .then((repo) => repo.getSeoHubOverride(hubKey, scope, lang))
      .then((rec) => {
        if (alive) setOverride(rec?.published ? rec.data : null)
      })
      .catch(() => {
        if (alive) setOverride(null)
      })
    return () => { alive = false }
  }, [hubKey, scope, lang])

  return override
}

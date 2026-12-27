import type { Lang } from '../i18n/languages.ts'
import type { RasiSlug } from '../content/types.ts'
import { rasiName } from '../i18n/rasiNames.ts'
import { PEYARCHI_HUBS, PEYARCHI_PATHS, type PeyarchiKey } from '../content/peyarchiData.ts'
import { buildRasiPeyarchiGuide } from '../content/peyarchiEngine.ts'
import { AANMEEGAM_COPY } from '../content/aanmeegam.ts'

export interface HubSeoCopy {
  title: string
  description: string
  h1: string
}

export function peyarchiHubSeo(key: PeyarchiKey, lang: Lang): HubSeoCopy {
  const hub = PEYARCHI_HUBS[key]
  return {
    title: hub.title[lang],
    description: hub.lead[lang],
    h1: hub.h1[lang],
  }
}

export function peyarchiRasiSeo(key: PeyarchiKey, rasi: RasiSlug, lang: Lang): HubSeoCopy {
  const hub = PEYARCHI_HUBS[key]
  const name = rasiName(lang, rasi)
  const guide = buildRasiPeyarchiGuide(key, rasi, lang)
  const transit = hub.shortName[lang]

  if (lang === 'ta') {
    return {
      title: name + ' ராசி ' + transit + ' பலன்கள் & பரிகாரம் | Aanmeega Sudar',
      description: guide.summary,
      h1: name + ' ராசி — ' + transit + ' பலன்கள் & பரிகாரம்',
    }
  }
  if (lang === 'en') {
    return {
      title: name + ' Rasi ' + transit + ' Predictions & Remedies | Aanmeega Sudar',
      description: guide.summary,
      h1: name + ' Rasi — ' + transit + ' Predictions & Parigaram',
    }
  }
  return {
    title: name + ' ' + transit + ' | Aanmeega Sudar',
    description: guide.summary,
    h1: name + ' — ' + transit,
  }
}

export function aanmeegamSeo(lang: Lang): HubSeoCopy {
  const c = AANMEEGAM_COPY[lang]
  return {
    title: c.seoTitle,
    description: c.seoDescription,
    h1: c.h1,
  }
}

export function matchPeyarchiBarePath(barePath: string): { key: PeyarchiKey; rasi?: RasiSlug } | null {
  for (const key of ['guru', 'rahuKetu', 'sani'] as const) {
    const base = PEYARCHI_PATHS[key]
    if (barePath === base) return { key }
    if (barePath.startsWith(base + '/')) {
      const slug = barePath.slice(base.length + 1) as RasiSlug
      if (/^[a-z]+$/.test(slug)) return { key, rasi: slug }
    }
  }
  return null
}

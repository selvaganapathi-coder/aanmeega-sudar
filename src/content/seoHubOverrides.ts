import type { Lang } from '../i18n/languages.ts'
import type { RasiSlug } from './types.ts'
import type { PeyarchiKey } from './peyarchiData.ts'

export type SeoHubKey = PeyarchiKey | 'aanmeegam'
export type SeoHubScope = 'hub' | RasiSlug

export interface SeoHubOverrideData {
  lead?: string
  overview?: string[]
  vakyaNote?: string
  parigaram?: string[]
  // Rasi-level overrides
  summary?: string
  career?: string
  finance?: string
  family?: string
  health?: string
  spiritual?: string
  // Aanmeegam-specific overrides
  intro?: string[]
}

export interface SeoHubOverrideRecord {
  hubKey: SeoHubKey
  scope: SeoHubScope
  lang: Lang
  data: SeoHubOverrideData
  published: boolean
  updatedAt?: string
}

export function cleanLines(raw: string): string[] {
  return raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
}

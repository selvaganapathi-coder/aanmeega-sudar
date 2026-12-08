import type { ContentRepo } from './repo.ts'
import { createSampleRepo } from './sampleAdapter.ts'

export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? ''
export const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? ''
export const CONTENT_MODE: 'sample' | 'supabase' = SUPABASE_URL && SUPABASE_ANON_KEY ? 'supabase' : 'sample'

let repoPromise: Promise<ContentRepo> | null = null

/** The active content repository. The Supabase client is loaded only when it is configured. */
export function getRepo(): Promise<ContentRepo> {
  if (!repoPromise) {
    repoPromise =
      CONTENT_MODE === 'supabase'
        ? import('./supabaseAdapter.ts').then((m) => m.createSupabaseRepo(SUPABASE_URL, SUPABASE_ANON_KEY))
        : Promise.resolve(createSampleRepo())
  }
  return repoPromise
}

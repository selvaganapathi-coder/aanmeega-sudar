import { useEffect, useState } from 'react'
import type { ContentRepo } from '../content/repo.ts'
import { getRepo } from '../content/index.ts'

export interface Loadable<T> {
  data: T | undefined
  error: string | null
  loading: boolean
}

/** Loads data from the content repo; re-runs when `key` changes. */
export function useContent<T>(fn: (repo: ContentRepo) => Promise<T>, key: string): Loadable<T> & { reload: () => void } {
  const [state, setState] = useState<Loadable<T>>({ data: undefined, error: null, loading: true })
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let alive = true
    getRepo()
      .then(fn)
      .then((data) => alive && setState({ data, error: null, loading: false }))
      .catch((e: unknown) => alive && setState({ data: undefined, error: e instanceof Error ? e.message : String(e), loading: false }))
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, tick])
  return { ...state, reload: () => setTick((t) => t + 1) }
}

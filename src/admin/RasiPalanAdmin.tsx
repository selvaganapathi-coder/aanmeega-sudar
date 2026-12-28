import { useEffect, useState } from 'react'
import { AdminHead, StatusLine, useSaver } from './ui.tsx'
import { getRepo } from '../content/index.ts'
import { PERIODS, RASIS } from '../content/rasi.ts'
import type { Period, RasiCategories, RasiCategoryKey, RasiPalan, RasiRatedCategoryKey, RasiSlug } from '../content/types.ts'
import { RASI_CATEGORY_KEYS, RASI_RATED_CATEGORY_KEYS } from '../content/types.ts'
import { emptyRasiCategories } from '../content/rasiI18n.ts'
import { startOfMonth, startOfWeek, todayIST } from '../lib/dates.ts'
import { LANGS, LANG_INFO, PREFIXED_LANGS, type Lang } from '../i18n/languages.ts'

type Draft = Record<RasiSlug, RasiPalan>

const CAT_LABEL: Record<RasiCategoryKey, string> = {
  health: 'ஆரோக்கியம் · Health',
  money: 'பணம் · Money',
  relationship: 'உறவு · Relationship',
  career: 'தொழில் · Career',
  education: 'கல்வி · Education',
  remedy: 'பரிகாரம் · Remedy',
}

const normalise = (period: Period, d: string) => (period === 'weekly' ? startOfWeek(d) : period === 'monthly' ? startOfMonth(d) : d)

const catsOf = (e: RasiPalan): RasiCategories => e.categories ?? emptyRasiCategories()

export default function RasiPalanAdmin() {
  const [period, setPeriod] = useState<Period>('daily')
  const [date, setDate] = useState(todayIST())
  const [editLang, setEditLang] = useState<Lang>('ta')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [open, setOpen] = useState<RasiSlug | null>('mesham')
  const { busy, status, setStatus, run } = useSaver()
  const start = normalise(period, date)

  useEffect(() => {
    let alive = true
    getRepo()
      .then((r) => r.getRasiPalanFor(period, start))
      .then((rows) => {
        if (!alive) return
        const d = {} as Draft
        for (const r of RASIS) {
          d[r.slug] = rows.find((x) => x.rasi === r.slug) ?? {
            rasi: r.slug, period, periodStart: start, body: '', translations: {}, categoryTranslations: {},
            categories: emptyRasiCategories(), chandrashtamam: false, isSample: false,
          }
        }
        setDraft(d)
      })
      .catch((e: unknown) => alive && setStatus({ kind: 'err', text: String(e) }))
    return () => {
      alive = false
    }
  }, [period, start, setStatus])

  const set = (slug: RasiSlug, patch: Partial<RasiPalan>) => setDraft((d) => (d ? { ...d, [slug]: { ...d[slug], ...patch, isSample: false } } : d))
  const setLangText = (slug: RasiSlug, l: Lang, value: string) => {
    if (l === 'ta') {
      set(slug, { body: value })
      return
    }
    setDraft((d) => {
      if (!d) return d
      const cur = d[slug]
      return {
        ...d,
        [slug]: {
          ...cur,
          translations: { ...(cur.translations ?? {}), [l]: value },
          isSample: false,
        },
      }
    })
  }
  const setCategoryText = (slug: RasiSlug, key: RasiCategoryKey, value: string) => {
    setDraft((d) => {
      if (!d) return d
      const cur = d[slug]
      const cats = { ...catsOf(cur) }
      if ((RASI_RATED_CATEGORY_KEYS as readonly string[]).includes(key)) {
        const rated = key as RasiRatedCategoryKey
        cats[rated] = { ...cats[rated], text: value }
      } else {
        cats[key as 'education' | 'remedy'] = { text: value }
      }
      if (editLang === 'ta') return { ...d, [slug]: { ...cur, categories: cats, isSample: false } }
      return {
        ...d,
        [slug]: {
          ...cur,
          categories: catsOf(cur),
          categoryTranslations: {
            ...(cur.categoryTranslations ?? {}),
            [editLang]: { ...(cur.categoryTranslations?.[editLang] ?? {}), [key]: value },
          },
          isSample: false,
        },
      }
    })
  }
  const setRating = (slug: RasiSlug, key: RasiRatedCategoryKey, rating: number) => {
    setDraft((d) => {
      if (!d) return d
      const cur = d[slug]
      const cats = { ...catsOf(cur), [key]: { ...catsOf(cur)[key], rating } }
      return { ...d, [slug]: { ...cur, categories: cats, isSample: false } }
    })
  }
  const setDays = (slug: RasiSlug, value: string) => {
    if (editLang === 'ta') {
      set(slug, { chandrashtamamDays: value })
      return
    }
    setDraft((d) => {
      if (!d) return d
      const cur = d[slug]
      return {
        ...d,
        [slug]: {
          ...cur,
          chandrashtamamDaysTranslations: { ...(cur.chandrashtamamDaysTranslations ?? {}), [editLang]: value },
          isSample: false,
        },
      }
    })
  }
  const textFor = (e: RasiPalan, l: Lang) => (l === 'ta' ? e.body : (e.translations?.[l] ?? ''))
  const catTextFor = (e: RasiPalan, l: Lang, key: RasiCategoryKey) =>
    l === 'ta' ? catsOf(e)[key].text : (e.categoryTranslations?.[l]?.[key] ?? '')
  const daysFor = (e: RasiPalan, l: Lang) => (l === 'ta' ? (e.chandrashtamamDays ?? '') : (e.chandrashtamamDaysTranslations?.[l] ?? ''))
  const langCount = (e: RasiPalan) => (e.body.trim() ? 1 : 0) + PREFIXED_LANGS.filter((l) => Boolean(e.translations?.[l]?.trim())).length
  const filled = draft ? RASIS.filter((r) => draft[r.slug].body.trim()).length : 0

  const save = () =>
    draft &&
    run(async () => {
      const entries = RASIS.map((r) => draft[r.slug]).filter((e) => e.body.trim())
      if (!entries.length) throw new Error('குறைந்தது ஒரு ராசிக்கு பலன் எழுதவும். / Write at least one palan.')
      await (await getRepo()).saveRasiPalan(entries)
    }, `சேமிக்கப்பட்டது ✓ ${filled}/12 ராசிகள்`)

  return (
    <>
      <AdminHead title="ராசி பலன்" en="Rasi palan — daily, weekly, monthly for all 12 rasis (9 languages)" />
      <div className="admin-card form-row">
        <div className="seg" role="tablist">
          {PERIODS.map((p) => (
            <button key={p.key} type="button" className={period === p.key ? 'on' : ''} onClick={() => setPeriod(p.key)}>{p.ta}<small>{p.en}</small></button>
          ))}
        </div>
        <label>
          {period === 'daily' ? 'தேதி · Date' : period === 'weekly' ? 'வாரம் (திங்கள் முதல்) · Week of' : 'மாதம் · Month'}
          <input type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} />
        </label>
        <p className="muted small">தொடக்கம் / Start: {start} · {filled}/12 நிரப்பப்பட்டது</p>
        <div className="seg" role="tablist" aria-label="Language" style={{ flexWrap: 'wrap' }}>
          {LANGS.map((l) => (
            <button key={l} type="button" className={editLang === l ? 'on' : ''} onClick={() => setEditLang(l)}>
              {LANG_INFO[l].native}<small>{l.toUpperCase()}</small>
            </button>
          ))}
        </div>
      </div>
      {draft &&
        RASIS.map((r) => {
          const e = draft[r.slug]
          const isOpen = open === r.slug
          const curVal = textFor(e, editLang)
          const cats = catsOf(e)
          return (
            <section key={r.slug} className={`admin-card rasi-edit${isOpen ? ' open' : ''}`}>
              <button type="button" className="rasi-edit-head" onClick={() => setOpen(isOpen ? null : r.slug)} aria-expanded={isOpen}>
                <span>{r.ta} <small>{r.en} · {langCount(e)}/9 langs{e.chandrashtamam ? ' · சந்திராஷ்டமம்' : ''}</small></span>
                <span className={curVal.trim() ? 'dot ok' : 'dot'}>{curVal.trim() ? '✓' : '—'}</span>
              </button>
              {isOpen && (
                <div className="rasi-edit-body">
                  <label>
                    {editLang === 'ta' ? 'பலன் (தமிழ்) · Palan text (Tamil)' : `${LANG_INFO[editLang].native} (${LANG_INFO[editLang].english}) translation`}
                    <textarea rows={6} value={curVal} onChange={(ev) => setLangText(r.slug, editLang, ev.target.value)} />
                  </label>
                  <label className="check">
                    <input type="checkbox" checked={Boolean(e.chandrashtamam)} onChange={(ev) => set(r.slug, { chandrashtamam: ev.target.checked })} />
                    சந்திராஷ்டமம் · Chandrashtamam
                  </label>
                  <label>
                    {editLang === 'ta' ? 'சந்திராஷ்டம நாட்கள் (தமிழ்)' : `${LANG_INFO[editLang].native} Chandrashtamam days`}
                    <input value={daysFor(e, editLang)} onChange={(ev) => setDays(r.slug, ev.target.value)} />
                  </label>
                  <div className="three">
                    <label>அதிர்ஷ்ட எண்<input value={e.luckyNumber ?? ''} onChange={(ev) => set(r.slug, { luckyNumber: ev.target.value })} /></label>
                    <label>அதிர்ஷ்ட நிறம்<input value={e.luckyColour ?? ''} onChange={(ev) => set(r.slug, { luckyColour: ev.target.value })} /></label>
                    <label>அதிர்ஷ்ட திசை<input value={e.luckyDirection ?? ''} onChange={(ev) => set(r.slug, { luckyDirection: ev.target.value })} /></label>
                  </div>
                  <p className="muted small">வகை வாரியான பலன் · Category-wise palan</p>
                  {RASI_CATEGORY_KEYS.map((key) => (
                    <div key={key} className="rasi-cat-edit">
                      <label>
                        {CAT_LABEL[key]}
                        {(RASI_RATED_CATEGORY_KEYS as readonly string[]).includes(key) && (
                          <select
                            value={cats[key as RasiRatedCategoryKey].rating}
                            onChange={(ev) => setRating(r.slug, key as RasiRatedCategoryKey, Number(ev.target.value))}
                            aria-label={`${CAT_LABEL[key]} rating`}
                          >
                            {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} / 5</option>)}
                          </select>
                        )}
                        <textarea rows={3} value={catTextFor(e, editLang, key)} onChange={(ev) => setCategoryText(r.slug, key, ev.target.value)} />
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )
        })}
      <div className="sticky-save">
        <StatusLine status={status} />
        <button type="button" className="btn btn-primary" disabled={busy || !draft} onClick={save}>{busy ? 'சேமிக்கிறது…' : 'அனைத்தையும் சேமி · Save all'}</button>
      </div>
    </>
  )
}

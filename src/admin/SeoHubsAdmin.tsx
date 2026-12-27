import { useEffect, useState } from 'react'
import { getRepo } from '../content/index.ts'
import { RASIS } from '../content/rasi.ts'
import { PEYARCHI_HUBS, type PeyarchiKey } from '../content/peyarchiData.ts'
import { buildRasiPeyarchiGuide } from '../content/peyarchiEngine.ts'
import { AANMEEGAM_COPY } from '../content/aanmeegam.ts'
import { cleanLines, type SeoHubKey, type SeoHubOverrideData, type SeoHubOverrideRecord, type SeoHubScope } from '../content/seoHubOverrides.ts'
import { LANG_INFO, LANGS, type Lang } from '../i18n/languages.ts'
import { rasiName } from '../i18n/rasiNames.ts'

const HUB_OPTIONS: { key: SeoHubKey; label: string }[] = [
  { key: 'guru', label: 'குரு பெயர்ச்சி 2027 · Guru' },
  { key: 'rahuKetu', label: 'ராகு–கேது 2026–2028 · Rahu–Ketu' },
  { key: 'sani', label: 'சனி பெயர்ச்சி 2027–2028 · Sani' },
  { key: 'aanmeegam', label: 'ஆன்மீகம் · Aanmeegam' },
]

interface FormState {
  published: boolean
  lead: string
  overviewText: string
  vakyaNote: string
  parigaramText: string
  summary: string
  career: string
  finance: string
  family: string
  health: string
  spiritual: string
}

function buildFormState(hubKey: SeoHubKey, scope: SeoHubScope, lang: Lang, records: SeoHubOverrideRecord[]): FormState {
  const existing = records.find((r) => r.hubKey === hubKey && r.scope === scope && r.lang === lang)
  const d = existing?.data ?? {}
  const published = existing ? existing.published : true

  if (hubKey === 'aanmeegam') {
    const def = AANMEEGAM_COPY[lang]
    return {
      published,
      lead: d.lead ?? def.lead,
      overviewText: (d.intro ?? def.intro).join('\n'),
      vakyaNote: '',
      parigaramText: '',
      summary: '',
      career: '',
      finance: '',
      family: '',
      health: '',
      spiritual: '',
    }
  }
  if (scope === 'hub') {
    const def = PEYARCHI_HUBS[hubKey as PeyarchiKey]
    return {
      published,
      lead: d.lead ?? def.lead[lang],
      overviewText: (d.overview ?? def.overview[lang]).join('\n'),
      vakyaNote: d.vakyaNote ?? def.vakyaNote[lang],
      parigaramText: (d.parigaram ?? def.parigaramItems[lang]).join('\n'),
      summary: '',
      career: '',
      finance: '',
      family: '',
      health: '',
      spiritual: '',
    }
  }
  const def = buildRasiPeyarchiGuide(hubKey as PeyarchiKey, scope, lang)
  return {
    published,
    lead: '',
    overviewText: '',
    vakyaNote: '',
    parigaramText: (d.parigaram ?? def.parigaram).join('\n'),
    summary: d.summary ?? def.summary,
    career: d.career ?? def.career,
    finance: d.finance ?? def.finance,
    family: d.family ?? def.family,
    health: d.health ?? def.health,
    spiritual: d.spiritual ?? def.spiritual,
  }
}

export default function SeoHubsAdmin() {
  const [hubKey, setHubKey] = useState<SeoHubKey>('guru')
  const [scope, setScope] = useState<SeoHubScope>('hub')
  const [lang, setLang] = useState<Lang>('ta')
  const [records, setRecords] = useState<SeoHubOverrideRecord[]>([])
  const [loadedHub, setLoadedHub] = useState<SeoHubKey | null>(null)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')
  const [draft, setDraft] = useState<Partial<FormState>>({})

  const effectiveScope: SeoHubScope = hubKey === 'aanmeegam' ? 'hub' : scope
  const loading = loadedHub !== hubKey

  useEffect(() => {
    let alive = true
    getRepo()
      .then((repo) => repo.listSeoHubOverrides(hubKey))
      .then((list) => {
        if (!alive) return
        setRecords(list)
        setLoadedHub(hubKey)
      })
      .catch((e) => {
        if (!alive) return
        setStatus('Error: ' + (e instanceof Error ? e.message : String(e)))
        setLoadedHub(hubKey)
      })
    return () => { alive = false }
  }, [hubKey])

  const baseForm = buildFormState(hubKey, effectiveScope, lang, records)
  const form: FormState = { ...baseForm, ...draft }
  const patch = (p: Partial<FormState>) => setDraft((prev) => ({ ...prev, ...p }))
  const hasSavedOverride = records.some((r) => r.hubKey === hubKey && r.scope === effectiveScope && r.lang === lang)

  async function onSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setStatus('')
    try {
      const data: SeoHubOverrideData =
        hubKey === 'aanmeegam'
          ? { lead: form.lead.trim(), intro: cleanLines(form.overviewText) }
          : effectiveScope === 'hub'
            ? { lead: form.lead.trim(), overview: cleanLines(form.overviewText), vakyaNote: form.vakyaNote.trim(), parigaram: cleanLines(form.parigaramText) }
            : {
                summary: form.summary.trim(),
                career: form.career.trim(),
                finance: form.finance.trim(),
                family: form.family.trim(),
                health: form.health.trim(),
                spiritual: form.spiritual.trim(),
                parigaram: cleanLines(form.parigaramText),
              }
      const repo = await getRepo()
      await repo.saveSeoHubOverride({ hubKey, scope: effectiveScope, lang, data, published: form.published })
      const next = await repo.listSeoHubOverrides(hubKey)
      setRecords(next)
      setDraft({})
      setStatus(form.published ? 'சேமிக்கப்பட்டு வெளியிடப்பட்டது / Saved & published!' : 'வரைவாகச் சேமிக்கப்பட்டது / Saved as draft.')
    } catch (err) {
      setStatus('Error: ' + (err instanceof Error ? err.message : String(err)))
    } finally {
      setSaving(false)
    }
  }

  async function onReset() {
    if (!hasSavedOverride) return
    setSaving(true)
    setStatus('')
    try {
      const repo = await getRepo()
      await repo.deleteSeoHubOverride(hubKey, effectiveScope, lang)
      const next = await repo.listSeoHubOverrides(hubKey)
      setRecords(next)
      setDraft({})
      setStatus('இயல்புநிலை உள்ளடக்கத்திற்கு மீட்டமைக்கப்பட்டது / Reset to static default.')
    } catch (err) {
      setStatus('Error: ' + (err instanceof Error ? err.message : String(err)))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="admin-card">
      <h1>பெயர்ச்சி & ஆன்மீகம் · Peyarchi & Aanmeegam Hubs</h1>
      <p className="note" style={{ marginBottom: 16 }}>
        Edit any hub overview, per-Rasi prediction, or Aanmeegam guide in all 9 languages. Static prerendered content serves instantly as the fallback; published edits merge on top live.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {HUB_OPTIONS.map((h) => (
          <button
            key={h.key}
            type="button"
            className={'btn ' + (hubKey === h.key ? 'btn-primary' : 'btn-ghost')}
            onClick={() => { setHubKey(h.key); if (h.key === 'aanmeegam') setScope('hub'); setDraft({}); setStatus('') }}
          >
            {h.label}
          </button>
        ))}
      </div>

      {hubKey !== 'aanmeegam' && (
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
            பக்கம் / Scope (Hub Overview or Specific Rasi)
          </label>
          <select
            value={effectiveScope}
            onChange={(e) => { setScope(e.target.value as SeoHubScope); setDraft({}); setStatus('') }}
            style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid var(--line-strong)', minWidth: 260, fontSize: 15 }}
          >
            <option value="hub">முழு பெயர்ச்சி பக்கம் · Hub Overview</option>
            {RASIS.map((r) => (
              <option key={r.slug} value={r.slug}>{r.ta} · {r.en}</option>
            ))}
          </select>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
        {LANGS.map((l) => {
          const saved = records.some((r) => r.hubKey === hubKey && r.scope === effectiveScope && r.lang === l && r.published)
          return (
            <button
              key={l}
              type="button"
              onClick={() => { setLang(l); setDraft({}); setStatus('') }}
              style={{
                padding: '7px 12px',
                borderRadius: 999,
                border: lang === l ? '2px solid var(--heading)' : '1px solid var(--line-strong)',
                background: lang === l ? 'var(--red-soft)' : 'var(--surface)',
                color: lang === l ? 'var(--heading)' : 'var(--ink)',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: 13.5,
              }}
            >
              {LANG_INFO[l].native} ({l}){saved ? ' ✓' : ''}
            </button>
          )
        })}
      </div>

      {loading ? (
        <p className="admin-loading">ஏற்றுகிறது…</p>
      ) : (
        <form onSubmit={onSave} style={{ display: 'grid', gap: 14 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            <input type="checkbox" checked={form.published} onChange={(e) => patch({ published: e.target.checked })} />
            வெளியிடு / Published (live on site)
          </label>

          {hubKey === 'aanmeegam' || effectiveScope === 'hub' ? (
            <>
              <label>
                <strong>முன்னுரை / Lead Summary</strong>
                <textarea rows={3} value={form.lead} onChange={(e) => patch({ lead: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
              </label>
              <label>
                <strong>விளக்கம் / Overview Paragraphs (one paragraph per line)</strong>
                <textarea rows={5} value={form.overviewText} onChange={(e) => patch({ overviewText: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
              </label>
              {hubKey !== 'aanmeegam' && (
                <>
                  <label>
                    <strong>வாக்கிய பஞ்சாங்க குறிப்பு / Vakya Note</strong>
                    <textarea rows={2} value={form.vakyaNote} onChange={(e) => patch({ vakyaNote: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
                  </label>
                  <label>
                    <strong>பாரம்பரிய பரிகாரங்கள் / Remedies (one per line)</strong>
                    <textarea rows={5} value={form.parigaramText} onChange={(e) => patch({ parigaramText: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
                  </label>
                </>
              )}
            </>
          ) : (
            <>
              <p className="note" style={{ margin: 0 }}>
                Editing <strong>{rasiName(lang, effectiveScope)}</strong> ({effectiveScope}) · {LANG_INFO[lang].native}
              </p>
              <label>
                <strong>சுருக்கம் / Summary</strong>
                <textarea rows={2} value={form.summary} onChange={(e) => patch({ summary: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
              </label>
              <label>
                <strong>தொழில் & உத்தியோகம் / Career & Work</strong>
                <textarea rows={3} value={form.career} onChange={(e) => patch({ career: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
              </label>
              <label>
                <strong>நிதி & செல்வம் / Finance & Wealth</strong>
                <textarea rows={3} value={form.finance} onChange={(e) => patch({ finance: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
              </label>
              <label>
                <strong>குடும்பம் & உறவுகள் / Family & Relationships</strong>
                <textarea rows={3} value={form.family} onChange={(e) => patch({ family: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
              </label>
              <label>
                <strong>ஆரோக்கியம் / Health</strong>
                <textarea rows={2} value={form.health} onChange={(e) => patch({ health: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
              </label>
              <label>
                <strong>ஆன்மீக வழிகாட்டல் / Spiritual Guidance</strong>
                <textarea rows={2} value={form.spiritual} onChange={(e) => patch({ spiritual: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
              </label>
              <label>
                <strong>பாரம்பரிய பரிகாரங்கள் / Remedies (one per line)</strong>
                <textarea rows={4} value={form.parigaramText} onChange={(e) => patch({ parigaramText: e.target.value })} style={{ width: '100%', padding: 10, marginTop: 4 }} />
              </label>
            </>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'சேமிக்கிறது…' : 'சேமி / Save Override'}
            </button>
            {hasSavedOverride && (
              <button type="button" className="btn btn-ghost" disabled={saving} onClick={onReset}>
                இயல்புநிலைக்கு மீட்டமை / Reset to Default
              </button>
            )}
            {status && <span style={{ fontWeight: 600, color: status.startsWith('Error') ? 'var(--caution-ink)' : 'var(--auspicious-ink)' }}>{status}</span>}
          </div>
        </form>
      )}
    </div>
  )
}

import { ErrorNote, Loading } from './Decor.tsx'
import { useContent } from '../lib/useContent.ts'
import { formatLong, todayIST } from '../lib/dates.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { localizePanchangamValue } from '../i18n/lucky.ts'

/**
 * Today's panchangam card, shared by the home page section and the /panchangam page.
 * The build prerenders this card in its loading state, so the Pages worker
 * (functions/_middleware.ts) fills [data-panchangam-body] with the current IST day's
 * panchangam before the HTML is sent. The markers do not change the design.
 */
function TimeRanges({ value }: { value: string }) {
  const parts = value.split(/\s*·\s*/).map((part) => part.trim()).filter(Boolean)
  if (parts.length < 2) return <>{value}</>
  return (
    <>
      {parts.map((part, i) => (
        <span key={part + i}>
          {i > 0 ? ' ' : ''}
          <span className="pan-range">{i ? '· ' : ''}{part}</span>
        </span>
      ))}
    </>
  )
}

export function PanchangamCard() {
  const { data, loading, error } = useContent((r) => r.getTodayPanchangam(), 'pan')
  const { t, lang } = useI18n()
  return (
    <div className="panchangam-card">
      <p className="kicker">{t.panchangamKicker}</p>
      <div data-panchangam-body="">
        {loading && <Loading />}
        {error && <ErrorNote message={error} />}
        {!loading && !error && (
          <>
            <p className="date">
              <span data-pan-date="">{formatLong(data?.date ?? todayIST(), lang)}</span> {data?.isSample && <span className="sample-tag">{t.sampleTag}</span>}
            </p>
            {data ? (
              <>
                <div className="pan-grid">
                  <div className="pan-cell"><div className="k">{t.tithi}</div><div className="v">{localizePanchangamValue(data.tithi, lang)}</div></div>
                  <div className="pan-cell"><div className="k">{t.nakshatra}</div><div className="v">{localizePanchangamValue(data.nakshatram, lang)}</div></div>
                  <div className="pan-cell auspicious"><div className="k">{t.nallaNeram}</div><div className="v"><TimeRanges value={localizePanchangamValue(data.nallaNeram, lang)} /></div></div>
                  <div className="pan-cell caution"><div className="k">{t.rahuKalam}{data.yamagandam ? ` / ${t.yamagandam}` : ''}</div><div className="v"><TimeRanges value={localizePanchangamValue(data.rahuKalam, lang) + (data.yamagandam ? ' · ' + localizePanchangamValue(data.yamagandam, lang) : '')} /></div></div>
                </div>
                <p className="note">{data.isSample ? t.sampleBanner : localizePanchangamValue(data.notes, lang)}</p>
              </>
            ) : (
              <p className="note">{t.panchangamSoon}</p>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export function Panchangam() {
  return (
    <section className="panchangam" id="panchangam">
      <div className="wrap">
        <PanchangamCard />
      </div>
    </section>
  )
}

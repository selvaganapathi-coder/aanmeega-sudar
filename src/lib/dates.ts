const TA_MONTHS = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்']
const TA_DAYS = ['ஞாயிற்றுக்கிழமை', 'திங்கட்கிழமை', 'செவ்வாய்க்கிழமை', 'புதன்கிழமை', 'வியாழக்கிழமை', 'வெள்ளிக்கிழமை', 'சனிக்கிழமை']

/** Today's date in India (IST) as YYYY-MM-DD. */
export function todayIST(now = new Date()): string {
  const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000)
  return toISODate(ist)
}

export function toISODate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function parse(iso: string): Date {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** 5 டிசம்பர் 2026 */
export function formatTa(iso: string): string {
  const d = parse(iso)
  return `${d.getDate()} ${TA_MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

/** சனிக்கிழமை, 5 டிசம்பர் 2026 */
export function formatTaLong(iso: string): string {
  const d = parse(iso)
  return `${TA_DAYS[d.getDay()]}, ${formatTa(iso)}`
}

export function formatEn(iso: string): string {
  return parse(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

const LOCALE: Record<string, string> = { ta: 'ta-IN', en: 'en-IN', hi: 'hi-IN', te: 'te-IN', ml: 'ml-IN', kn: 'kn-IN', mr: 'mr-IN', bn: 'bn-IN', gu: 'gu-IN' }

export function formatLong(iso: string, lang = 'ta'): string {
  if (lang === 'ta') return formatTaLong(iso)
  return parse(iso).toLocaleDateString(LOCALE[lang] || 'en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

export function startOfWeek(iso: string): string {
  const d = parse(iso)
  const diff = (d.getDay() + 6) % 7
  d.setDate(d.getDate() - diff)
  return toISODate(d)
}

export function startOfMonth(iso: string): string {
  return iso.slice(0, 8) + '01'
}

export function addDays(iso: string, n: number): string {
  const d = parse(iso)
  d.setDate(d.getDate() + n)
  return toISODate(d)
}

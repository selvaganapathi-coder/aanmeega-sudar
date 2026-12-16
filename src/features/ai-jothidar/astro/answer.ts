// Fixed answer template (owner's paid ₹100 answer format) + validation + offline rule-based interpretation.
import type { Facts, Topic } from "./facts";
import { TOPIC_TA, TOPIC_EN } from "./facts";
import { type PlanetKey, PLANET_TA, PLANET_EN, DASA_TA, RASI_TA, RASI_EN_SHORT, NAK_TA, NAK_EN } from "./names";

/** What the AI (or the offline rules) writes. No dates/positions of its own. */
export interface AnswerBody {
  shortAnswer: string;
  chartPoints: string[];             // meaning of each relevant house fact
  transitMeaning: { ju?: string; sa?: string; rk?: string };
  windows: { id: string; reason: string }[];
  advice: string[];
  pariharam: string[];
}
export interface AnswerDoc { facts: Facts; body: AnswerBody; engine: "ai" | "rules" | "jothidar"; }

const ordEn = (n: number) => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th") + " house";
const NUM = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣"];
const DATE_RE = /\b\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}\b/g;

/** Remove any sentence that cites a date not present in the computed facts. Returns the number of removals. */
export function validateBody(body: AnswerBody, f: Facts): { body: AnswerBody; removed: number } {
  const allowed = new Set(f.allowedDates);
  const years = new Set(f.allowedDates.map((d) => d.slice(-4)));
  let removed = 0;
  const clean = (s: string) => {
    if (!s) return s;
    const parts = s.split(/(?<=[.!?।])\s+/);
    const kept = parts.filter((p) => {
      const ds = p.match(DATE_RE) ?? [];
      const bad = ds.some((d) => { const [a, b, c] = d.split(/[-/.]/); const norm = a.padStart(2, "0") + "-" + b.padStart(2, "0") + "-" + (c.length === 2 ? "20" + c : c); return !allowed.has(norm); });
      const ys = (p.replace(DATE_RE, "").match(/\b(19|20)\d{2}\b/g) ?? []).filter((y) => !years.has(y) && y !== f.birth.date.slice(-4));
      if (bad || ys.length) { removed++; return false; }
      return true;
    });
    return kept.join(" ").trim();
  };
  const ids = new Set(f.windows.map((w) => w.id));
  const out: AnswerBody = {
    shortAnswer: clean(body.shortAnswer ?? ""),
    chartPoints: (body.chartPoints ?? []).map(clean).filter(Boolean).slice(0, 5),
    transitMeaning: { ju: clean(body.transitMeaning?.ju ?? ""), sa: clean(body.transitMeaning?.sa ?? ""), rk: clean(body.transitMeaning?.rk ?? "") },
    windows: (body.windows ?? []).filter((w) => ids.has(w.id)).map((w) => ({ id: w.id, reason: clean(w.reason ?? "") })).slice(0, 5),
    advice: (body.advice ?? []).map(clean).filter(Boolean).slice(0, 3),
    pariharam: (body.pariharam ?? []).map(clean).filter(Boolean).slice(0, 3),
  };
  if (!out.windows.length) out.windows = f.windows.slice(0, 3).map((w) => ({ id: w.id, reason: "" }));
  if (!out.shortAnswer) out.shortAnswer = rulesBody(f).shortAnswer;
  return { body: out, removed };
}

export interface Section { title: string; lines: string[]; kind: "head" | "kv" | "para" | "bullets" | "numbered" | "foot"; }

export function renderSections(doc: AnswerDoc): Section[] {
  const { facts: f, body } = doc; const ta = f.lang === "ta";
  const pn = (k: PlanetKey) => (ta ? PLANET_TA[k] : PLANET_EN[k]);
  const dn = (k: PlanetKey) => (ta ? DASA_TA[k] : PLANET_EN[k]);
  const rn = (r: number) => (ta ? RASI_TA[r] : RASI_EN_SHORT[r]);
  const nk = (n: number) => (ta ? NAK_TA[n] : NAK_EN[n]);
  const S: Section[] = [];
  S.push({ kind: "head", title: ta ? "வணக்கம் " + f.name + " அவர்களே 🙏" : "Vanakkam " + f.name + " 🙏", lines: [ta ? "மோக்ஷிதா ஜோதிடம் – உங்கள் கேள்விக்கான பதில்" : "Mokshitha Jothidam – Answer to your question", (ta ? "❓ கேள்வி: " : "❓ Question: ") + f.question] });
  S.push({ kind: "kv", title: ta ? "📜 ஜாதக விவரம்" : "📜 Horoscope details", lines: [
    (ta ? "பிறப்பு: " : "Birth: ") + f.birth.date + ", " + f.birth.time + ", " + f.birth.place,
    (ta ? "லக்னம்: " : "Lagna: ") + rn(f.lagna.rasi) + " " + f.lagna.deg + " (" + nk(f.lagna.nak) + " " + f.lagna.pada + ")",
    (ta ? "ராசி: " : "Rasi: ") + rn(f.moon.rasi) + " | " + (ta ? "நட்சத்திரம்: " : "Nakshatra: ") + nk(f.moon.nak) + " " + f.moon.pada,
    (ta ? "நடப்பு: " + dn(f.dasa.lord) + " தசை (" : "Current: " + dn(f.dasa.lord) + " dasa (") + f.dasa.start + " – " + f.dasa.end + ")",
    (ta ? "புக்தி: " + dn(f.bhukti.lord) + " புக்தி (" : "Bhukti: " + dn(f.bhukti.lord) + " bhukti (") + f.bhukti.start + " – " + f.bhukti.end + ")" +
      (f.nextBhukti ? (ta ? "; அடுத்து " + dn(f.nextBhukti.lord) + " புக்தி (" : "; next " + dn(f.nextBhukti.lord) + " bhukti (") + f.nextBhukti.start + " – " + f.nextBhukti.end + ")" : ""),
  ] });
  S.push({ kind: "para", title: ta ? "✅ சுருக்கமான பதில்" : "✅ Short answer", lines: [body.shortAnswer + (ta ? " (இது உத்தரவாதம் அல்ல; ஜாதக அமைப்பு மற்றும் தசா காலங்களின் அடிப்படையிலான போக்கு மட்டுமே.)" : " (This is not a guarantee; it is the trend shown by the chart and dasa periods.)")] });
  S.push({ kind: "bullets", title: ta ? "🔍 ஜாதக அமைப்பு" : "🔍 Chart analysis", lines: f.houses.map((h, i) => (ta ? h.textTa : h.textEn) + (body.chartPoints[i] ? " → " + body.chartPoints[i] : "")).concat(body.chartPoints.slice(f.houses.length)) });
  const tm = (k: "ju" | "sa" | "ra" | "ke") => f.transits.find((t) => t.planet === k)!;
  const tl = (k: "ju" | "sa" | "ra" | "ke") => (ta ? tm(k).textTa : tm(k).textEn);
  S.push({ kind: "bullets", title: ta ? "🌍 கோசாரம் (தற்போதைய கிரக நகர்வு)" : "🌍 Gochara (current transits)", lines: [
    tl("ju") + (body.transitMeaning.ju ? " → " + body.transitMeaning.ju : ""),
    tl("sa") + (body.transitMeaning.sa ? " → " + body.transitMeaning.sa : ""),
    tl("ra") + " / " + pn("ke") + ": " + rn(tm("ke").rasi) + (body.transitMeaning.rk ? " → " + body.transitMeaning.rk : ""),
  ] });
  const W = new Map(f.windows.map((w) => [w.id, w]));
  S.push({ kind: "numbered", title: ta ? "📅 சாதகமான காலங்கள் (போக்கு மட்டும்)" : "📅 Favourable periods (trend only)", lines: body.windows.map((x, i) => {
    const w = W.get(x.id)!; return NUM[i] + " " + w.start + " – " + w.end + " (" + (ta ? w.reasonTa : w.reasonEn) + (x.reason ? "; " + x.reason : "") + ")";
  }) });
  S.push({ kind: "bullets", title: ta ? "💡 ஆலோசனை" : "💡 Advice", lines: body.advice });
  S.push({ kind: "bullets", title: ta ? "🪔 எளிய பரிகாரம்" : "🪔 Simple remedies", lines: body.pariharam });
  if (f.note) S.push({ kind: "para", title: ta ? "குறிப்பு:" : "Note:", lines: [ta ? f.note.ta : f.note.en] });
  S.push({ kind: "foot", title: ta ? "வாழ்த்துகள் 🙏" : "Best wishes 🙏", lines: [ta ? "(இது ஜோதிட வழிகாட்டல் மட்டுமே; உத்தரவாதம் அல்ல.)" : "(This is astrological guidance only; not a guarantee.)", ta ? "மோக்ஷிதா ஜோதிடம்" : "Mokshitha Jothidam", "Instagram: @anmikambymokshitha"] });
  return S;
}

export function plainText(doc: AnswerDoc): string {
  return renderSections(doc).map((s) => {
    if (s.kind === "head") return s.title + "\n" + s.lines.join("\n");
    if (s.kind === "foot") return s.title + "\n" + s.lines.join("\n");
    if (s.kind === "bullets") return s.title + "\n" + s.lines.map((l) => "• " + l).join("\n");
    return s.title + "\n" + s.lines.join("\n");
  }).join("\n\n");
}

// ---------- Offline rule-based interpretation (used when the AI is not available) ----------
const PARI: Record<PlanetKey, [string, string]> = {
  su: ["ஞாயிற்றுக்கிழமை காலை சூரிய நமஸ்காரம் செய்து, சிவன் கோவிலில் வழிபடுங்கள்.", "On Sundays do Surya Namaskaram at sunrise and pray at a Shiva temple."],
  mo: ["திங்கள்கிழமை அம்பாள் அல்லது சிவன் கோவிலில் நெய் தீபம் ஏற்றுங்கள்; தாயாரின் ஆசி பெறுங்கள்.", "On Mondays light a ghee lamp at an Amman or Shiva temple and seek your mother's blessings."],
  ma: ["செவ்வாய்க்கிழமை முருகன் கோவிலில் வழிபட்டு கந்த சஷ்டி கவசம் படியுங்கள்.", "On Tuesdays visit a Murugan temple and recite Kanda Sashti Kavasam."],
  me: ["புதன்கிழமை பெருமாள் கோவிலில் துளசி அர்ச்சனை செய்யுங்கள்; பச்சைப் பயறு தானம் நல்லது.", "On Wednesdays offer tulasi at a Perumal temple; donating green gram is good."],
  ju: ["வியாழக்கிழமை தட்சிணாமூர்த்திக்கு மஞ்சள் மலர் வைத்து நெய் தீபம் ஏற்றுங்கள்.", "On Thursdays offer yellow flowers to Dakshinamurthy and light a ghee lamp."],
  ve: ["வெள்ளிக்கிழமை மகாலட்சுமிக்கு நெய் தீபம் ஏற்றி, இனிப்பு நைவேத்தியம் செய்யுங்கள்.", "On Fridays light a ghee lamp for Mahalakshmi and offer a sweet."],
  sa: ["சனிக்கிழமை ஆஞ்சநேயர் அல்லது சனி பகவான் சன்னதியில் எள் தீபம் ஏற்றுங்கள்; காகத்திற்கு அன்னம் வையுங்கள்.", "On Saturdays light a sesame-oil lamp at Hanuman or Sani Bhagavan's shrine and feed crows."],
  ra: ["ராகு காலத்தில் துர்கை அம்மனுக்கு நெய் தீபம் ஏற்றுங்கள்.", "Light a ghee lamp for Goddess Durga during Rahu kalam."],
  ke: ["விநாயகருக்கு அருகம்புல் மாலை சாற்றி வழிபடுங்கள்.", "Offer arugampul (durva grass) to Lord Vinayagar."],
};
const ADVICE: Record<Topic, [string[], string[]]> = {
  marriage: [["சாதகமான காலங்களில் வரன் பார்ப்பதை தீவிரப்படுத்துங்கள்.", "ஜாதகப் பொருத்தத்தை முழுமையாகப் பார்த்த பின் முடிவு செய்யுங்கள்."], ["Intensify the alliance search during the favourable periods.", "Decide only after a full porutham (compatibility) check."]],
  love: [["உறவில் பொறுமையும் வெளிப்படைத்தன்மையும் முக்கியம்.", "பெரியோர்களின் ஆசியுடன் முடிவெடுப்பது நல்லது."], ["Patience and openness matter in the relationship.", "Decide with the blessings of elders."]],
  career: [["சாதகமான காலங்களில் விண்ணப்பம், நேர்காணல்களுக்கு முன்னுரிமை கொடுங்கள்.", "திறன் மேம்பாட்டில் தொடர்ந்து கவனம் செலுத்துங்கள்."], ["Prioritise applications and interviews in the favourable periods.", "Keep improving your skills."]],
  business: [["பெரிய முதலீடுகளை சாதகமான காலங்களில் மட்டும் செய்யுங்கள்.", "கூட்டுத்தொழிலில் ஒப்பந்தங்களை எழுத்தில் வைத்துக்கொள்ளுங்கள்."], ["Make big investments only in the favourable periods.", "Keep partnership agreements in writing."]],
  money: [["தேவையற்ற கடன்களைத் தவிர்த்து, சேமிப்பைத் திட்டமிடுங்கள்.", "முதலீடுகளை நிபுணர் ஆலோசனையுடன் செய்யுங்கள்."], ["Avoid unnecessary loans and plan your savings.", "Invest with expert advice."]],
  education: [["தினமும் ஒரே நேரத்தில் படிக்கும் பழக்கத்தை வையுங்கள்.", "தேர்வுக்கு முன் திருப்புதல் (revision) அட்டவணை அமையுங்கள்."], ["Study at the same time daily.", "Make a revision plan before exams."]],
  children: [["கணவன் மனைவி இருவரும் மருத்துவ ஆலோசனையையும் சேர்த்துப் பெறுங்கள்.", "நம்பிக்கையுடனும் அமைதியுடனும் இருங்கள்."], ["Please also take medical advice as a couple.", "Stay hopeful and calm."]],
  property: [["ஆவணங்களை முழுமையாகச் சரிபார்த்த பின் வாங்குங்கள்.", "சாதகமான காலத்தில் பதிவு/முன்பணம் செய்யுங்கள்."], ["Verify all documents before buying.", "Do the registration or advance in a favourable period."]],
  foreign: [["ஆவணங்கள், விசா விண்ணப்பங்களை முன்கூட்டியே தயார் செய்யுங்கள்.", "நம்பகமான நிறுவனங்கள் வழியாக மட்டும் செல்லுங்கள்."], ["Prepare documents and visa applications early.", "Go only through trusted agencies."]],
  health: [["உடல்நலம் தொடர்பான விஷயங்களுக்கு மருத்துவரின் ஆலோசனையே முதன்மை.", "எளிய உடற்பயிற்சி, சீரான உணவு, நல்ல தூக்கம் பின்பற்றுங்கள்."], ["For any health matter, your doctor's advice comes first.", "Keep simple exercise, a balanced diet and good sleep."]],
  legal: [["வழக்கு விஷயங்களில் வழக்கறிஞரின் ஆலோசனைப்படி செயல்படுங்கள்.", "முடிந்தால் சமரசப் பேச்சுக்கு இடம் கொடுங்கள்."], ["Follow your lawyer's advice in legal matters.", "Leave room for a settlement if possible."]],
  general: [["சாதகமான காலங்களில் முக்கிய முயற்சிகளைத் தொடங்குங்கள்.", "அமைதியும் பொறுமையும் வெற்றிக்கு வழி."], ["Start important efforts in the favourable periods.", "Calm and patience lead to success."]],
};

export function rulesBody(f: Facts): AnswerBody {
  const ta = f.lang === "ta"; const L = ta ? 0 : 1;
  const strength = f.houses.reduce((a, h) => a + h.strength, 0) / Math.max(1, f.houses.length);
  const topic = ta ? TOPIC_TA[f.topic] : TOPIC_EN[f.topic];
  const pn = (k: PlanetKey) => (ta ? PLANET_TA[k] : PLANET_EN[k]);
  const best = f.windows[0];
  const main = f.houses[0];
  let shortAnswer = ta
    ? topic + " விஷயத்தில் " + main.house + "-ம் அதிபதி " + pn(main.lord) + " " + main.lordHouse + "-ம் வீட்டில் இருப்பது " + (strength >= 0.75 ? "நல்ல பலம் தருகிறது" : strength >= 0 ? "மிதமான பலம் தருகிறது" : "சில தாமதங்களைக் காட்டுகிறது") + ". தற்போது " + DASA_TA[f.dasa.lord] + " தசை – " + DASA_TA[f.bhukti.lord] + " புக்தி நடக்கிறது."
    : "For " + topic + ", the " + ordEn(main.house) + " lord " + pn(main.lord) + " in the " + ordEn(main.lordHouse) + " " + (strength >= 0.75 ? "gives good strength" : strength >= 0 ? "gives moderate strength" : "shows some delays") + ". You are now running " + PLANET_EN[f.dasa.lord] + " dasa – " + PLANET_EN[f.bhukti.lord] + " bhukti.";
  if (best) shortAnswer += ta ? " கீழே உள்ள சாதகமான காலங்களில் முயற்சிகள் பலன் தர வாய்ப்பு அதிகம்." : " Efforts are more likely to bear fruit in the favourable periods below.";
  if (f.topic === "health") shortAnswer += ta ? " உடல்நலம் பற்றி மருத்துவ கணிப்பு செய்வதில்லை; மருத்துவரை அணுகவும்." : " We do not make medical predictions; please consult a doctor.";
  if (f.topic === "legal") shortAnswer += ta ? " வழக்கு முடிவுகளை ஜோதிடம் உறுதி செய்ய முடியாது; வழக்கறிஞர் ஆலோசனை அவசியம்." : " Astrology cannot decide a case outcome; please follow your lawyer.";
  const chartPoints = f.houses.map((h) => {
    const good = h.strength >= 0.75, bad = h.strength < 0;
    return ta ? (good ? "இது நல்ல ஆதரவு தரும் அமைப்பு." : bad ? "முயற்சிக்கு ஏற்ற பலன் சற்று தாமதமாக வரும்." : "மிதமான பலன்; முயற்சியால் முன்னேற்றம்.")
      : (good ? "A supportive placement." : bad ? "Results may come with some delay." : "Moderate; progress comes with effort.");
  });
  const t = (k: string) => f.transits.find((x) => x.planet === k)!;
  const tmean = (k: "ju" | "sa" | "ra") => t(k).good ? (ta ? "சாதகமான கோசாரம்." : "A favourable transit.") : (ta ? "பொறுமை தேவைப்படும் கோசாரம்." : "A transit that needs patience.");
  const lords = [...new Set([f.bhukti.lord, f.dasa.lord, f.houses[0].lord])].slice(0, 3);
  return {
    shortAnswer, chartPoints,
    transitMeaning: { ju: tmean("ju"), sa: tmean("sa"), rk: tmean("ra") },
    windows: f.windows.slice(0, 3).map((w) => ({ id: w.id, reason: "" })),
    advice: ADVICE[f.topic][L],
    pariharam: lords.map((k) => PARI[k][L]),
  };
}

export const SYSTEM_PROMPT = `You are the senior traditional Tamil jothidar (astrologer) of "Mokshitha Jothidam" (மோக்ஷிதா ஜோதிடம்).
You answer a paid customer's question using ONLY the chart facts supplied as JSON. All positions, dasa/bhukti/antara dates and transit dates were computed by software (Lahiri ayanamsa) and are correct.
Rules:
- Write warm, respectful, simple language like an experienced jothidar. Language: Tamil when lang="ta" (natural spoken Tamil, Tamil script), English when lang="en".
- NEVER invent or change any date, degree, sign, nakshatra or house. Do not write any date at all except by choosing window ids. Do not compute anything.
- No medical diagnosis, no legal outcome predictions, no death/lifespan predictions, no fear (no "dosham" scare, no black magic, no costly poojas). For health or legal questions, advise a doctor or lawyer.
- Be honest and balanced; give the trend, not guarantees.
Return ONLY JSON with this shape:
{"shortAnswer": string (3-5 sentences answering the question directly, citing the relevant house lords, houses and the running dasa/bhukti by name),
 "chartPoints": string[] (one short meaning per item of relevantHouses, same order),
 "transitMeaning": {"ju": string, "sa": string, "rk": string} (one short sentence each for Guru, Sani, Rahu/Ketu for this question),
 "windows": [{"id": string, "reason": string}] (choose 2-4 of candidateWindows ids that best answer the question; reason = 3-8 words, no dates),
 "advice": string[] (2-3 practical points),
 "pariharam": string[] (2-3 simple inexpensive remedies: a weekday deity, a lamp, a temple visit, charity)}`;

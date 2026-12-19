// Every fact an answer may cite is computed here. The AI only writes interpretation text around these facts.
import * as A from "astronomy-engine";
import { type Chart, type DasaPeriod, currentPeriods, fmtDate, fmtDeg, ingresses, rasiAt, rasiLord, ascendantTropical, lahiri, norm, NAK_SPAN, sidereal } from "./core";
import { type PlanetKey, PLANET_TA, PLANET_EN, DASA_TA, RASI_TA, RASI_EN_SHORT, NAK_TA, NAK_EN, EXALT, OWN } from "./names";

export type Lang = "ta" | "en";
export type Topic = "marriage" | "career" | "business" | "money" | "education" | "children" | "property" | "foreign" | "love" | "health" | "legal" | "general";

const TOPIC_WORDS: [Topic, RegExp][] = [
  ["marriage", /திருமண|கல்யாண|வரன்|மாப்பிள்ளை|பெண் பார்|marri|marry|wedding|spouse|husband|wife|கணவ|மனைவி/i],
  ["love", /காதல்|love|relationship|partner/i],
  ["career", /வேலை|உத்தியோக|பணி|ஜாப்|job|career|promotion|transfer|govt|government|அரசு|interview|நேர்காணல்/i],
  ["business", /தொழில்|வியாபார|கடை|business|startup|shop|partnership/i],
  ["money", /பணம்|செல்வ|கடன்|சம்பள|money|wealth|loan|debt|finance|income|வருமான/i],
  ["education", /படிப்பு|கல்வி|தேர்வு|பரீட்சை|exam|study|education|college|tnpsc|neet|degree/i],
  ["children", /குழந்தை|புத்திர|மகன்|மகள்|child|children|son|daughter|baby/i],
  ["property", /வீடு|நிலம்|மனை|சொத்து|வாகன|கார்|property|house|land|plot|vehicle|car/i],
  ["foreign", /வெளிநாடு|வெளிநாட்டு|விசா|பயண|foreign|abroad|visa|overseas|travel/i],
  ["health", /உடல்|ஆரோக்கிய|நோய்|health|disease|illness|surgery|hospital/i],
  ["legal", /வழக்கு|கோர்ட்|நீதிமன்ற|court|case|legal|police/i],
];
/** Questions we never answer (death / lifespan). Checked before a credit is used. */
export const BLOCKED = /மரண|சாவு|இறப்பு|ஆயுள்|எப்போது இறப்|death|die|dying|lifespan|life span|how long will i live/i;

export function detectTopic(q: string): Topic {
  for (const [t, re] of TOPIC_WORDS) if (re.test(q)) return t;
  return "general";
}

const TOPIC_HOUSES: Record<Topic, number[]> = {
  marriage: [7, 2, 11], love: [5, 7], career: [10, 6, 11], business: [7, 10, 11], money: [2, 11, 6], education: [4, 5, 9],
  children: [5, 9], property: [4, 11], foreign: [12, 9, 3], health: [1, 6], legal: [6, 9], general: [1, 10, 9],
};
const TOPIC_KARAKA: Record<Topic, PlanetKey[]> = {
  marriage: ["ve", "ju"], love: ["ve"], career: ["sa", "su"], business: ["me"], money: ["ju"], education: ["me", "ju"],
  children: ["ju"], property: ["ma", "ve"], foreign: ["ra"], health: ["su"], legal: ["ju"], general: ["ju"],
};
export const TOPIC_TA: Record<Topic, string> = { marriage: "திருமணம்", love: "காதல் / உறவு", career: "வேலை / உத்தியோகம்", business: "தொழில்", money: "பணம் / செல்வம்", education: "கல்வி", children: "குழந்தை பாக்கியம்", property: "வீடு / சொத்து", foreign: "வெளிநாடு", health: "பொது நலம்", legal: "வழக்கு விஷயங்கள்", general: "பொதுப் பலன்" };
export const TOPIC_EN: Record<Topic, string> = { marriage: "marriage", love: "love / relationship", career: "job / career", business: "business", money: "money / wealth", education: "education", children: "children", property: "house / property", foreign: "foreign / travel", health: "general wellbeing", legal: "legal matters", general: "general" };

export function dignity(k: PlanetKey, rasi: number): "exalted" | "debilitated" | "own" | "" {
  const ex = EXALT[k];
  if (ex !== undefined && ex === rasi) return "exalted";
  if (ex !== undefined && (ex + 6) % 12 === rasi) return "debilitated";
  if (OWN[k]?.includes(rasi)) return "own";
  return "";
}
const DIG_TA = { exalted: "உச்சம்", debilitated: "நீசம்", own: "ஆட்சி", "": "" };
const DIG_EN = { exalted: "exalted", debilitated: "debilitated", own: "own sign", "": "" };

export interface HouseFact { house: number; rasi: number; lord: PlanetKey; lordRasi: number; lordHouse: number; lordDignity: string; lordRetro: boolean; occupants: PlanetKey[]; textTa: string; textEn: string; strength: number; }
export interface TransitFact { planet: "ju" | "sa" | "ra" | "ke"; rasi: number; since: string; next?: { date: string; rasi: number }; fromLagna: number; fromMoon: number; textTa: string; textEn: string; good: boolean; }
export interface WindowFact { id: string; start: string; end: string; startMs: number; endMs: number; lord: PlanetKey; level: "bhukti" | "antara" | "guru"; reasonTa: string; reasonEn: string; score: number; }
export interface PeriodFact { lord: PlanetKey; start: string; end: string; }

export interface Facts {
  name: string; question: string; topic: Topic; lang: Lang;
  birth: { date: string; time: string; place: string };
  lagna: { rasi: number; deg: string; nak: number; pada: number };
  moon: { rasi: number; nak: number; pada: number };
  dasa: PeriodFact; bhukti: PeriodFact; antara: PeriodFact; nextBhukti?: PeriodFact;
  houses: HouseFact[]; karakas: { planet: PlanetKey; rasi: number; house: number; dignity: string }[];
  transits: TransitFact[]; windows: WindowFact[]; note?: { ta: string; en: string };
  allowedDates: string[];
}

const ord = (n: number) => n + "-ம் வீடு";
const ordEn = (n: number) => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th") + " house";
const houseFrom = (from: number, rasi: number) => ((rasi - from + 12) % 12) + 1;
const P = (k: PlanetKey, f: PeriodFact | DasaPeriod) => ({ lord: k, start: "start" in f && typeof f.start === "number" ? fmtDate(f.start) : (f as PeriodFact).start, end: typeof f.end === "number" ? fmtDate(f.end) : (f as PeriodFact).end });

export function houseFacts(c: Chart, houses: number[]): HouseFact[] {
  return houses.map((h) => {
    const rasi = (c.lagna.rasi + h - 1) % 12;
    const lord = rasiLord(rasi);
    const lp = c.planets[lord];
    const dig = dignity(lord, lp.rasi);
    const occupants = (Object.keys(c.planets) as PlanetKey[]).filter((k) => c.planets[k].rasi === rasi);
    let strength = 0;
    if ([1, 4, 5, 7, 9, 10].includes(lp.house)) strength += 1; if ([2, 11].includes(lp.house)) strength += 0.5; if ([6, 8, 12].includes(lp.house)) strength -= 1;
    if (dig === "exalted" || dig === "own") strength += 1; if (dig === "debilitated") strength -= 1;
    const textTa = ord(h) + " (" + RASI_TA[rasi] + ") அதிபதி " + PLANET_TA[lord] + " — " + RASI_TA[lp.rasi] + " ராசியில் " + lp.house + "-ம் வீட்டில்" + (dig ? " (" + DIG_TA[dig] + ")" : "") + (lp.retro && lord !== "ra" && lord !== "ke" ? " (வக்கிரம்)" : "") + (occupants.length ? "; " + h + "-ம் வீட்டில் " + occupants.map((k) => PLANET_TA[k]).join(", ") : "");
    const textEn = ordEn(h) + " (" + RASI_EN_SHORT[rasi] + ") lord " + PLANET_EN[lord] + " in " + RASI_EN_SHORT[lp.rasi] + ", " + ordEn(lp.house) + (dig ? " (" + DIG_EN[dig] + ")" : "") + (lp.retro && lord !== "ra" && lord !== "ke" ? " (retrograde)" : "") + (occupants.length ? "; the " + ordEn(h) + " holds " + occupants.map((k) => PLANET_EN[k]).join(", ") : "");
    return { house: h, rasi, lord, lordRasi: lp.rasi, lordHouse: lp.house, lordDignity: dig, lordRetro: lp.retro, occupants, textTa, textEn, strength };
  });
}

const GOOD_FROM_MOON: Record<string, number[]> = { ju: [2, 5, 7, 9, 11], sa: [3, 6, 11], ra: [3, 6, 11], ke: [3, 6, 11] };
export function transitFacts(c: Chart, now = Date.now()): TransitFact[] {
  const out: TransitFact[] = [];
  for (const k of ["ju", "sa", "ra", "ke"] as const) {
    const cur = rasiAt(k, now);
    const back = ingresses(k === "ke" ? "ra" : k, now - (k === "sa" ? 3.2 : k === "ju" ? 1.5 : 2) * 365.25 * 86400000, now, 3);
    const fwd = ingresses(k === "ke" ? "ra" : k, now, now + 3 * 365.25 * 86400000, 3);
    const since = back.length ? back[back.length - 1].ms : now;
    const nxt = fwd[0];
    const nextRasi = nxt ? (k === "ke" ? (nxt.rasi + 6) % 12 : nxt.rasi) : undefined;
    const fl = houseFrom(c.lagna.rasi, cur), fm = houseFrom(c.planets.mo.rasi, cur);
    let extraTa = "", extraEn = "";
    if (k === "sa") {
      if ([12, 1, 2].includes(fm)) { extraTa = " — ஏழரைச் சனி காலம்"; extraEn = " — Sade Sati period"; }
      else if (fm === 8) { extraTa = " — அஷ்டமச் சனி"; extraEn = " — Ashtama Sani"; }
      else if (fm === 4) { extraTa = " — அர்த்தாஷ்டமச் சனி"; extraEn = " — Ardhashtama Sani"; }
    }
    const good = GOOD_FROM_MOON[k].includes(fm);
    out.push({
      planet: k, rasi: cur, since: fmtDate(since), next: nxt ? { date: fmtDate(nxt.ms), rasi: nextRasi! } : undefined, fromLagna: fl, fromMoon: fm, good,
      textTa: PLANET_TA[k] + ": " + RASI_TA[cur] + " (" + fmtDate(since) + " முதல்) — லக்னத்திலிருந்து " + fl + "-ம் வீடு, ராசியிலிருந்து " + fm + "-ம் வீடு" + extraTa + (nxt ? "; " + fmtDate(nxt.ms) + " முதல் " + RASI_TA[nextRasi!] : ""),
      textEn: PLANET_EN[k] + ": " + RASI_EN_SHORT[cur] + " (since " + fmtDate(since) + ") — " + ordEn(fl) + " from lagna, " + ordEn(fm) + " from moon" + extraEn + (nxt ? "; enters " + RASI_EN_SHORT[nextRasi!] + " on " + fmtDate(nxt.ms) : ""),
    });
  }
  return out;
}

/** Candidate favourable windows inside the next ~3 years from real bhukti / antara dates and Guru transits. */
export function windowFacts(c: Chart, houses: HouseFact[], topic: Topic, now = Date.now()): WindowFact[] {
  const horizon = now + 3 * 365.25 * 86400000;
  const rel = new Map<PlanetKey, string[]>();
  const add = (k: PlanetKey, why: string) => { rel.set(k, [...(rel.get(k) ?? []), why]); };
  for (const h of houses) { add(h.lord, h.house + "-ம் அதிபதி|" + ordEn(h.house) + " lord"); for (const o of h.occupants) add(o, h.house + "-ம் வீட்டில் உள்ள கிரகம்|in the " + ordEn(h.house)); }
  for (const k of TOPIC_KARAKA[topic]) add(k, "காரகர்|karaka");
  const score = (k: PlanetKey) => { let s = (rel.get(k)?.length ?? 0); const p = c.planets[k]; const d = dignity(k, p.rasi); if (d === "exalted" || d === "own") s += 1; if (d === "debilitated") s -= 0.5; if ([6, 8, 12].includes(p.house) && !houses.some((h) => h.house === p.house)) s -= 0.5; return s; };
  // Guru transit favourable intervals (from moon) for overlap scoring
  const ing = ingresses("ju", now, horizon, 3);
  const segs: { s: number; e: number; rasi: number }[] = []; let s0 = now; let r0 = rasiAt("ju", now);
  for (const x of ing) { segs.push({ s: s0, e: x.ms, rasi: r0 }); s0 = x.ms; r0 = x.rasi; }
  segs.push({ s: s0, e: horizon, rasi: r0 });
  const guruGood = (a: number, b: number) => segs.some((g) => g.s < b && g.e > a && GOOD_FROM_MOON.ju.includes(houseFrom(c.planets.mo.rasi, g.rasi)));
  const out: WindowFact[] = [];
  let n = 0;
  for (const md of c.dasa) {
    if (md.end < now || md.start > horizon) continue;
    for (const bh of md.sub ?? []) {
      if (bh.end < now || bh.start > horizon) continue;
      const lords: PlanetKey[] = [bh.lord];
      if (rel.has(bh.lord)) {
        const sc = score(bh.lord) + (rel.has(md.lord) ? 1 : 0) + (guruGood(bh.start, bh.end) ? 1 : 0);
        const why = rel.get(bh.lord)!;
        out.push({ id: "W" + ++n, start: fmtDate(Math.max(bh.start, now)), end: fmtDate(bh.end), startMs: Math.max(bh.start, now), endMs: bh.end, lord: bh.lord, level: "bhukti",
          reasonTa: DASA_TA[md.lord] + " தசை – " + DASA_TA[bh.lord] + " புக்தி; " + PLANET_TA[bh.lord] + " " + why.map((w) => w.split("|")[0]).join(", ") + (guruGood(bh.start, bh.end) ? "; குரு கோசாரம் சாதகம்" : ""),
          reasonEn: PLANET_EN[md.lord] + " dasa – " + PLANET_EN[bh.lord] + " bhukti; " + PLANET_EN[bh.lord] + " is " + why.map((w) => w.split("|")[1]).join(", ") + (guruGood(bh.start, bh.end) ? "; Jupiter transit supportive" : ""), score: sc });
      }
      // antaras inside current and next bhukti only (finer windows)
      if (bh.start < now + 1.6 * 365.25 * 86400000) for (const an of bh.sub ?? []) {
        if (an.end < now || an.start > horizon || !rel.has(an.lord) || an.lord === bh.lord) continue;
        if (an.end - Math.max(an.start, now) < 20 * 86400000) continue;
        const sc = score(an.lord) + (rel.has(bh.lord) ? 1 : 0) + (guruGood(an.start, an.end) ? 1 : 0) - 0.3;
        out.push({ id: "W" + ++n, start: fmtDate(Math.max(an.start, now)), end: fmtDate(an.end), startMs: Math.max(an.start, now), endMs: an.end, lord: an.lord, level: "antara",
          reasonTa: DASA_TA[bh.lord] + " புக்தி – " + DASA_TA[an.lord] + " அந்தரம்; " + PLANET_TA[an.lord] + " " + rel.get(an.lord)!.map((w) => w.split("|")[0]).join(", "),
          reasonEn: PLANET_EN[bh.lord] + " bhukti – " + PLANET_EN[an.lord] + " antara; " + PLANET_EN[an.lord] + " is " + rel.get(an.lord)!.map((w) => w.split("|")[1]).join(", "), score: sc });
        void lords;
      }
    }
  }
  // Guru transit windows through favourable houses from the moon
  for (const g of segs) {
    const fm = houseFrom(c.planets.mo.rasi, g.rasi);
    if (!GOOD_FROM_MOON.ju.includes(fm) || g.e - g.s < 30 * 86400000) continue;
    const fl = houseFrom(c.lagna.rasi, g.rasi);
    out.push({ id: "W" + ++n, start: fmtDate(g.s), end: fmtDate(g.e), startMs: g.s, endMs: g.e, lord: "ju", level: "guru",
      reasonTa: "குரு கோசாரம் " + RASI_TA[g.rasi] + " — ராசிக்கு " + fm + "-ம் வீடு, லக்னத்திற்கு " + fl + "-ம் வீடு",
      reasonEn: "Jupiter transit in " + RASI_EN_SHORT[g.rasi] + " — " + ordEn(fm) + " from moon, " + ordEn(fl) + " from lagna", score: 1 + (houses.some((h) => h.house === fl) ? 1 : 0) });
  }
  out.sort((a, b) => b.score - a.score || a.startMs - b.startMs);
  return out.slice(0, 8).sort((a, b) => a.startMs - b.startMs).map((w, i) => ({ ...w, id: "W" + (i + 1) }));
}

/** Birth-time sensitivity: exact local times when lagna / nakshatra change near the birth time. */
export function birthTimeNote(c: Chart): { ta: string; en: string } | undefined {
  const tz = c.input.tz;
  const lagRasiAt = (ms: number) => { const t = A.MakeTime(new Date(ms)); return Math.floor(norm(ascendantTropical(t, c.input.lat, c.input.lon) - lahiri(t)) / 30); };
  const moonNakAt = (ms: number) => Math.floor(sidereal("mo", A.MakeTime(new Date(ms))) / NAK_SPAN);
  const find = (f: (ms: number) => number, dir: 1 | -1, span: number) => {
    const v0 = f(c.birthMs); let lo = c.birthMs, hi = c.birthMs;
    for (let s = 60000 * 5; s <= span; s += 60000 * 5) { hi = c.birthMs + dir * s; if (f(hi) !== v0) break; lo = hi; if (s + 60000 * 5 > span) return undefined; }
    let a = lo, b = hi; while (Math.abs(b - a) > 30000) { const m = (a + b) / 2; if (f(m) === v0) a = m; else b = m; } return b;
  };
  const tm = (ms: number) => { const d = new Date(ms + tz * 3600000); let h = d.getUTCHours(); const m = d.getUTCMinutes(); const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12; return h + ":" + String(m).padStart(2, "0") + " " + ap; };
  const ta: string[] = [], en: string[] = [];
  const lagEdge = c.lagna.deg < 1.5 || c.lagna.deg > 28.5;
  if (lagEdge) {
    const t = find(lagRasiAt, c.lagna.deg < 15 ? -1 : 1, 40 * 60000);
    if (t) { ta.push("லக்னம் " + tm(t) + " அளவில் மாறுகிறது; பிறந்த நேரம் சில நிமிடங்கள் மாறினால் லக்னம் மாறலாம்."); en.push("The lagna changes sign around " + tm(t) + "; a few minutes' error in birth time can change the lagna."); }
  }
  const mo = c.planets.mo; const into = (mo.lon - mo.nak * NAK_SPAN) / NAK_SPAN;
  if (into < 0.04 || into > 0.96) {
    const t = find(moonNakAt, into < 0.5 ? -1 : 1, 3 * 3600000);
    if (t) { ta.push("நட்சத்திரம் " + tm(t) + " அளவில் மாறுகிறது; பிறந்த நேரத்தை சரிபார்க்கவும்."); en.push("The birth nakshatra changes around " + tm(t) + "; please verify the birth time."); }
  }
  return ta.length ? { ta: ta.join(" "), en: en.join(" ") } : undefined;
}

export function buildFacts(c: Chart, question: string, lang: Lang, now = Date.now()): Facts {
  const topic = detectTopic(question);
  const cp = currentPeriods(c, now);
  const houses = houseFacts(c, TOPIC_HOUSES[topic]);
  const karakas = TOPIC_KARAKA[topic].map((k) => ({ planet: k, rasi: c.planets[k].rasi, house: c.planets[k].house, dignity: dignity(k, c.planets[k].rasi) }));
  const transits = transitFacts(c, now);
  const windows = windowFacts(c, houses, topic, now);
  const b = c.input;
  const hh = b.hh % 12 || 12;
  const f: Facts = {
    name: b.name, question, topic, lang,
    birth: { date: String(b.d).padStart(2, "0") + "-" + String(b.m).padStart(2, "0") + "-" + b.y, time: hh + ":" + String(b.mm).padStart(2, "0") + " " + (b.hh >= 12 ? "PM" : "AM"), place: b.place },
    lagna: { rasi: c.lagna.rasi, deg: fmtDeg(c.lagna.deg), nak: c.lagna.nak, pada: c.lagna.pada },
    moon: { rasi: c.planets.mo.rasi, nak: c.planets.mo.nak, pada: c.planets.mo.pada },
    dasa: P(cp.md!.lord, cp.md!), bhukti: P(cp.bh!.lord, cp.bh!), antara: P(cp.an!.lord, cp.an!), nextBhukti: cp.nextBh ? P(cp.nextBh.lord, cp.nextBh) : undefined,
    houses, karakas, transits, windows, note: birthTimeNote(c), allowedDates: [],
  };
  const dates = new Set<string>([f.birth.date, f.dasa.start, f.dasa.end, f.bhukti.start, f.bhukti.end, f.antara.start, f.antara.end]);
  if (f.nextBhukti) { dates.add(f.nextBhukti.start); dates.add(f.nextBhukti.end); }
  for (const t of transits) { dates.add(t.since); if (t.next) dates.add(t.next.date); }
  for (const w of windows) { dates.add(w.start); dates.add(w.end); }
  f.allowedDates = [...dates];
  return f;
}

/** Compact JSON for the AI prompt (names resolved so the model never computes anything). */
export function factsForPrompt(f: Facts) {
  const ta = f.lang === "ta";
  const pn = (k: PlanetKey) => (ta ? PLANET_TA[k] : PLANET_EN[k]);
  const rn = (r: number) => (ta ? RASI_TA[r] : RASI_EN_SHORT[r]);
  return {
    name: f.name, question: f.question, topic: ta ? TOPIC_TA[f.topic] : TOPIC_EN[f.topic],
    birth: f.birth, lagna: rn(f.lagna.rasi) + " " + f.lagna.deg + " (" + (ta ? NAK_TA : NAK_EN)[f.lagna.nak] + " " + f.lagna.pada + ")",
    rasi: rn(f.moon.rasi), nakshatra: (ta ? NAK_TA : NAK_EN)[f.moon.nak] + " " + f.moon.pada,
    currentDasa: pn(f.dasa.lord) + " " + f.dasa.start + " – " + f.dasa.end,
    currentBhukti: pn(f.bhukti.lord) + " " + f.bhukti.start + " – " + f.bhukti.end,
    currentAntara: pn(f.antara.lord) + " " + f.antara.start + " – " + f.antara.end,
    nextBhukti: f.nextBhukti ? pn(f.nextBhukti.lord) + " " + f.nextBhukti.start + " – " + f.nextBhukti.end : null,
    relevantHouses: f.houses.map((h) => (ta ? h.textTa : h.textEn)),
    karakas: f.karakas.map((k) => pn(k.planet) + " " + rn(k.rasi) + " " + k.house + (k.dignity ? " " + k.dignity : "")),
    transits: f.transits.map((t) => ({ planet: t.planet, text: ta ? t.textTa : t.textEn, favourableFromMoon: t.good })),
    candidateWindows: f.windows.map((w) => ({ id: w.id, from: w.start, to: w.end, basis: ta ? w.reasonTa : w.reasonEn })),
  };
}

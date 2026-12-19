// Sidereal (Lahiri / Chitrapaksha) Vedic chart engine.
// Planet positions: astronomy-engine (VSOP87 / ELP based, arc-second class), apparent geocentric, true ecliptic of date.
// Ayanamsa: Lahiri as defined by Swiss Ephemeris (23°15'00.658" at 21-Mar-1956 0h TT) carried by IAU precession + nutation.
// Rahu: mean lunar node (as most Tamil Thirukanitha software). Houses: whole sign (South Indian rasi chart).
import * as A from "astronomy-engine";
import { DASA_ORDER, DASA_YEARS, RASI_LORD, type PlanetKey, PLANETS } from "./names";

export const norm = (x: number) => ((x % 360) + 360) % 360;
const RAD = Math.PI / 180;
export const NAK_SPAN = 360 / 27;
export const YEAR_DAYS = 365.25; // Vimshottari year (as used by most Tamil software)

export interface BirthInput {
  name: string; gender: "m" | "f";
  y: number; m: number; d: number; hh: number; mm: number;
  tz: number;            // hours east of UTC (IST = 5.5)
  lat: number; lon: number;
  place: string;
}

export interface Body {
  key: PlanetKey | "la";
  lon: number;           // sidereal longitude 0..360
  rasi: number;          // 0..11
  deg: number;           // degree inside rasi
  nak: number;           // 0..26
  pada: number;          // 1..4
  house: number;         // 1..12 from lagna
  retro: boolean;
  navamsa: number;       // navamsa rasi 0..11
  speed: number;         // deg/day
}

export interface DasaPeriod { lord: PlanetKey; start: number; end: number; sub?: DasaPeriod[]; }

export interface Chart {
  input: BirthInput;
  birthMs: number;       // UTC epoch ms
  ayanamsa: number;
  lagna: Body;
  planets: Record<PlanetKey, Body>;
  dasa: DasaPeriod[];    // maha dasas with bhuktis and antaras
  dasaBalance: { lord: PlanetKey; years: number; months: number; days: number };
}

export function lahiri(t: A.AstroTime): number {
  const T = t.tt / 36525;
  const T0 = (2435553.5 - 2451545.0) / 36525;
  const p = (x: number) => 5028.796195 * x + 1.1054348 * x * x + 0.00007964 * x * x * x;
  const nut = A.e_tilt(t).dpsi / 3600;
  return 23.245524743 + (p(T) - p(T0)) / 3600 + nut;
}

const BODY: Partial<Record<PlanetKey, A.Body>> = { su: A.Body.Sun, mo: A.Body.Moon, ma: A.Body.Mars, me: A.Body.Mercury, ju: A.Body.Jupiter, ve: A.Body.Venus, sa: A.Body.Saturn };

/** tropical apparent longitude (true ecliptic of date) */
export function tropical(key: PlanetKey, t: A.AstroTime): number {
  if (key === "ra" || key === "ke") {
    const T = t.tt / 36525;
    const om = 125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T * T * T / 467441 - T * T * T * T / 60616000;
    const nut = A.e_tilt(t).dpsi / 3600;
    return norm(om + nut + (key === "ke" ? 180 : 0));
  }
  if (key === "mo") return norm(A.EclipticGeoMoon(t).lon);
  const v = A.GeoVector(BODY[key]!, t, true);
  return norm(A.Ecliptic(v).elon);
}

export function sidereal(key: PlanetKey, t: A.AstroTime): number { return norm(tropical(key, t) - lahiri(t)); }

export function ascendantTropical(t: A.AstroTime, lat: number, lon: number): number {
  const ramc = norm(A.SiderealTime(t) * 15 + lon) * RAD;
  const eps = A.e_tilt(t).tobl * RAD;
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(lat * RAD) * Math.sin(eps)));
  return norm(asc / RAD);
}

export function birthDateMs(b: Pick<BirthInput, "y" | "m" | "d" | "hh" | "mm" | "tz">): number {
  return Date.UTC(b.y, b.m - 1, b.d, b.hh, b.mm) - b.tz * 3600000;
}

function makeBody(key: PlanetKey | "la", lon: number, lagnaRasi: number, speed: number): Body {
  const rasi = Math.floor(lon / 30);
  const nak = Math.floor(lon / NAK_SPAN);
  const pada = Math.floor((lon - nak * NAK_SPAN) / (NAK_SPAN / 4)) + 1;
  const navamsa = Math.floor(lon / (30 / 9)) % 12;
  return { key, lon, rasi, deg: lon - rasi * 30, nak, pada, house: ((rasi - lagnaRasi + 12) % 12) + 1, retro: speed < 0, navamsa, speed };
}

export function computeChart(input: BirthInput): Chart {
  const ms = birthDateMs(input);
  const t = A.MakeTime(new Date(ms));
  const t2 = A.MakeTime(new Date(ms + 86400000));
  const ay = lahiri(t);
  const asc = norm(ascendantTropical(t, input.lat, input.lon) - ay);
  const lagna = makeBody("la", asc, Math.floor(asc / 30), 0);
  const planets = {} as Record<PlanetKey, Body>;
  for (const k of PLANETS) {
    const l1 = sidereal(k, t), l2 = sidereal(k, t2);
    let sp = l2 - l1; if (sp > 180) sp -= 360; if (sp < -180) sp += 360;
    planets[k] = makeBody(k, l1, lagna.rasi, k === "ra" || k === "ke" ? -0.053 : sp);
  }
  const { dasa, balance } = vimshottari(planets.mo.lon, ms);
  return { input, birthMs: ms, ayanamsa: ay, lagna, planets, dasa, dasaBalance: balance };
}

const DAY = 86400000;
function subPeriods(lord: PlanetKey, start: number, totalYears: number, depth: number): DasaPeriod[] {
  const out: DasaPeriod[] = [];
  const i = DASA_ORDER.indexOf(lord); let s = start;
  for (let n = 0; n < 9; n++) {
    const l = DASA_ORDER[(i + n) % 9];
    const yrs = totalYears * DASA_YEARS[l] / 120;
    const e = s + yrs * YEAR_DAYS * DAY;
    const p: DasaPeriod = { lord: l, start: s, end: e };
    if (depth > 1) p.sub = subPeriods(l, s, yrs, depth - 1);
    out.push(p); s = e;
  }
  return out;
}

/** Vimshottari maha dasa / bhukti / antara starting from the birth moon. Periods before birth are kept so bhukti dates are exact. */
export function vimshottari(moonLon: number, birthMs: number) {
  const nak = Math.floor(moonLon / NAK_SPAN);
  const frac = (moonLon - nak * NAK_SPAN) / NAK_SPAN;  // part of nakshatra already passed
  const first = DASA_ORDER[nak % 9];
  const firstStart = birthMs - frac * DASA_YEARS[first] * YEAR_DAYS * DAY;
  const dasa: DasaPeriod[] = [];
  let s = firstStart; const i = DASA_ORDER.indexOf(first);
  for (let n = 0; n < 10; n++) {   // ~120+ years
    const l = DASA_ORDER[(i + n) % 9];
    const e = s + DASA_YEARS[l] * YEAR_DAYS * DAY;
    dasa.push({ lord: l, start: s, end: e, sub: subPeriods(l, s, DASA_YEARS[l], 2) });
    s = e;
  }
  const remYears = (1 - frac) * DASA_YEARS[first];
  const years = Math.floor(remYears); const mf = (remYears - years) * 12; const months = Math.floor(mf); const days = Math.round((mf - months) * 30);
  return { dasa, balance: { lord: first, years, months, days } };
}

export function periodAt(list: DasaPeriod[] | undefined, ms: number): DasaPeriod | undefined {
  return list?.find((p) => ms >= p.start && ms < p.end);
}
export function currentPeriods(c: Chart, ms = Date.now()) {
  const md = periodAt(c.dasa, ms);
  const bh = periodAt(md?.sub, ms);
  const an = periodAt(bh?.sub, ms);
  let nextBh: DasaPeriod | undefined;
  if (md && bh) { const i = md.sub!.indexOf(bh); nextBh = md.sub![i + 1] ?? periodAt(c.dasa, md.end + 1)?.sub?.[0]; }
  return { md, bh, an, nextBh };
}

export const rasiLord = (r: number) => RASI_LORD[((r % 12) + 12) % 12];

/** Sign ingress dates (sidereal) of a slow planet between two dates. Returns [{ms, rasi}] where rasi is the sign entered. */
export function ingresses(key: PlanetKey, fromMs: number, toMs: number, stepDays = 2): { ms: number; rasi: number }[] {
  const out: { ms: number; rasi: number }[] = [];
  const r = (ms: number) => Math.floor(sidereal(key, A.MakeTime(new Date(ms))) / 30);
  let prevMs = fromMs; let prev = r(prevMs);
  for (let ms = fromMs + stepDays * DAY; ms <= toMs; ms += stepDays * DAY) {
    const cur = r(ms);
    if (cur !== prev) {
      let lo = prevMs, hi = ms;
      while (hi - lo > 60000) { const mid = (lo + hi) / 2; if (r(mid) === prev) lo = mid; else hi = mid; }
      out.push({ ms: hi, rasi: cur });
      prev = cur;
    }
    prevMs = ms;
  }
  return out;
}

export function rasiAt(key: PlanetKey, ms: number) { return Math.floor(sidereal(key, A.MakeTime(new Date(ms))) / 30); }

/** DD-MM-YYYY in IST */
export function fmtDate(ms: number, tz = 5.5): string {
  const d = new Date(ms + tz * 3600000);
  return String(d.getUTCDate()).padStart(2, "0") + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + d.getUTCFullYear();
}
export function fmtDeg(deg: number): string {
  let d = Math.floor(deg); let m = Math.round((deg - d) * 60); if (m === 60) { d++; m = 0; }
  return d + "°" + String(m).padStart(2, "0") + "′";
}

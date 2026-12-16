// Today's panchangam (at a given instant) and personal daily nakshatra palan (tara bala + chandrashtamam).
import * as A from "astronomy-engine";
import { sidereal, NAK_SPAN, norm } from "./core";
import { NAK_TA, NAK_EN, RASI_TA, RASI_EN_SHORT, TITHI_TA, TITHI_EN, YOGA_TA, WEEKDAY_TA, WEEKDAY_EN, TAMIL_MONTH, RAHU_KALAM, YAMAGANDAM } from "./names";

export interface Panchang {
  weekday: number; tamilMonth: number; tamilDay: number; tithi: number; paksha: "s" | "k"; nak: number; yoga: number; moonRasi: number; sunRasi: number;
}

export function panchangAt(ms: number): Panchang {
  const t = A.MakeTime(new Date(ms));
  const sun = sidereal("su", t), moon = sidereal("mo", t);
  const diff = norm(moon - sun);
  const tithi = Math.floor(diff / 12);
  const yoga = Math.floor(norm(sun + moon) / NAK_SPAN);
  const ist = new Date(ms + 5.5 * 3600000);
  const sunRasi = Math.floor(sun / 30);
  // Tamil date: days since sun entered the current sign (approximate by stepping back)
  let back = 0;
  for (; back < 32; back++) { if (Math.floor(sidereal("su", A.MakeTime(new Date(ms - (back + 1) * 86400000))) / 30) !== sunRasi) break; }
  return { weekday: ist.getUTCDay(), tamilMonth: sunRasi, tamilDay: back + 1, tithi, paksha: tithi < 15 ? "s" : "k", nak: Math.floor(moon / NAK_SPAN), yoga, moonRasi: Math.floor(moon / 30), sunRasi };
}

export function tithiName(p: Panchang, lang: "ta" | "en") {
  const i = p.tithi % 15;
  if (i === 14) return p.paksha === "s" ? (lang === "ta" ? "பௌர்ணமி" : "Pournami") : (lang === "ta" ? "அமாவாசை" : "Amavasai");
  const pk = p.paksha === "s" ? (lang === "ta" ? "வளர்பிறை" : "Valarpirai") : (lang === "ta" ? "தேய்பிறை" : "Theipirai");
  return pk + " " + (lang === "ta" ? TITHI_TA[i] : TITHI_EN[i]);
}

export function panchangLines(p: Panchang, lang: "ta" | "en") {
  const ta = lang === "ta";
  return [
    [ta ? "கிழமை" : "Day", ta ? WEEKDAY_TA[p.weekday] : WEEKDAY_EN[p.weekday]],
    [ta ? "தமிழ் மாதம்" : "Tamil month", TAMIL_MONTH[p.tamilMonth] + " " + p.tamilDay],
    [ta ? "திதி" : "Tithi", tithiName(p, lang)],
    [ta ? "நட்சத்திரம்" : "Nakshatra", ta ? NAK_TA[p.nak] : NAK_EN[p.nak]],
    [ta ? "யோகம்" : "Yoga", YOGA_TA[p.yoga]],
    [ta ? "சந்திரன் ராசி" : "Moon sign", ta ? RASI_TA[p.moonRasi] : RASI_EN_SHORT[p.moonRasi]],
    [ta ? "ராகு காலம்" : "Rahu kalam", RAHU_KALAM[p.weekday]],
    [ta ? "எமகண்டம்" : "Yamagandam", YAMAGANDAM[p.weekday]],
  ];
}

const TARA_TA = ["ஜன்ம", "சம்பத்", "விபத்", "க்ஷேம", "பிரத்யக்", "சாதக", "வதை", "மித்ர", "பரம மித்ர"];
const TARA_EN = ["Janma", "Sampat", "Vipat", "Kshema", "Pratyak", "Sadhaka", "Vadha", "Mitra", "Parama Mitra"];
const TARA_GOOD = [0, 1, 0, 1, 0, 1, 0, 1, 1];
/** Personal daily palan from the birth nakshatra / rasi and today's moon. */
export function dailyPalan(birthNak: number, birthRasi: number, p: Panchang, lang: "ta" | "en") {
  const tara = (((p.nak - birthNak) % 27) + 27) % 27 % 9;
  const chandrashtamam = (((p.moonRasi - birthRasi) % 12) + 12) % 12 === 7;
  const good = TARA_GOOD[tara] === 1 && !chandrashtamam;
  const ta = lang === "ta";
  let text = ta
    ? "இன்று " + TARA_TA[tara] + " தாரை. " + (good ? "முயற்சிகளுக்கு நல்ல நாள்; புதிய வேலைகளைத் தொடங்கலாம்." : "நிதானமாகச் செயல்படுங்கள்; முக்கிய முடிவுகளைத் தள்ளிப் போடலாம்.")
    : "Today is " + TARA_EN[tara] + " tara. " + (good ? "A good day for efforts and new beginnings." : "Go slow today; postpone big decisions if you can.");
  if (chandrashtamam) text += ta ? " இன்று உங்களுக்கு சந்திராஷ்டமம் — வாக்குவாதம், பயணம் தவிர்க்கவும்." : " Chandrashtamam today — avoid arguments and long travel.";
  return { tara, good, chandrashtamam, text };
}

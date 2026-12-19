// Short traditional palan text: lagna nature, and the 2027 yearly gochara palan (from moon sign) with real ingress dates.
import { type Chart, fmtDate, ingresses, rasiAt } from "./core";
import { RASI_TA, RASI_EN_SHORT, PLANET_TA, PLANET_EN, DASA_TA, type PlanetKey } from "./names";

export const LAGNA_TA = [
  "மேஷ லக்னம்: துணிச்சல், தலைமைப் பண்பு, வேகமான செயல்பாடு உடையவர்.", "ரிஷப லக்னம்: பொறுமை, நிலையான மனம், கலை மற்றும் அழகில் ஈடுபாடு.", "மிதுன லக்னம்: புத்திசாலித்தனம், பேச்சுத்திறன், பல விஷயங்களில் ஆர்வம்.",
  "கடக லக்னம்: அன்பு, குடும்பப் பற்று, உணர்ச்சிப்பூர்வமான மனம்.", "சிம்ம லக்னம்: கம்பீரம், தன்னம்பிக்கை, மற்றவர்களை வழிநடத்தும் திறன்.", "கன்னி லக்னம்: நுணுக்கம், ஒழுங்கு, சேவை மனப்பான்மை.",
  "துலா லக்னம்: நியாயம், சமநிலை, நட்பு பாராட்டும் குணம்.", "விருச்சிக லக்னம்: மன உறுதி, ஆழ்ந்த சிந்தனை, ரகசியம் காக்கும் திறன்.", "தனுசு லக்னம்: தர்ம சிந்தனை, நம்பிக்கை, கல்வியில் ஆர்வம்.",
  "மகர லக்னம்: கடின உழைப்பு, பொறுப்புணர்வு, படிப்படியான முன்னேற்றம்.", "கும்ப லக்னம்: மனிதநேயம், புதுமையான சிந்தனை, சுதந்திர மனம்.", "மீன லக்னம்: இரக்கம், ஆன்மீக நாட்டம், கற்பனைத் திறன்.",
];
export const LAGNA_EN = [
  "Mesha lagna: courageous, a natural leader, quick to act.", "Rishabha lagna: patient, steady, fond of art and beauty.", "Mithuna lagna: intelligent, a good communicator, many interests.",
  "Kataka lagna: loving, family-minded, emotional.", "Simha lagna: dignified, self-confident, able to lead others.", "Kanni lagna: precise, orderly, service-minded.",
  "Thula lagna: fair, balanced, values friendship.", "Vrischika lagna: determined, deep thinker, keeps secrets well.", "Dhanus lagna: righteous, optimistic, loves learning.",
  "Makara lagna: hard-working, responsible, steady progress.", "Kumbha lagna: humane, innovative, independent.", "Meena lagna: compassionate, spiritual, imaginative.",
];
const JU_TA: Record<number, string> = { 1: "உடல், மனதில் சிறு சோர்வு; நிதானம் தேவை", 2: "பண வரவு, குடும்ப மகிழ்ச்சி", 3: "முயற்சிகளில் தடைகள்; பொறுமை", 4: "வீட்டு விஷயங்களில் கவனம்", 5: "புத்திர பாக்கியம், மகிழ்ச்சி, நல்ல எண்ணங்கள்", 6: "கடன், போட்டிகளில் கவனம்", 7: "திருமணம், கூட்டு முயற்சிகளுக்கு நல்ல காலம்", 8: "திடீர் செலவுகள்; எச்சரிக்கை", 9: "பாக்கியம், தெய்வ அருள், பெரியோர் ஆதரவு", 10: "வேலையில் மாற்றங்கள்; பொறுமை", 11: "லாபம், ஆசைகள் நிறைவேறும்", 12: "சுப செலவுகள், ஆன்மீகப் பயணம்" };
const JU_EN: Record<number, string> = { 1: "some tiredness; stay calm", 2: "income and family happiness", 3: "obstacles in efforts; patience", 4: "attention to home matters", 5: "joy, children, good thoughts", 6: "watch debts and competition", 7: "good for marriage and partnerships", 8: "sudden expenses; be careful", 9: "fortune, grace and elders' support", 10: "changes at work; patience", 11: "gains; wishes fulfilled", 12: "auspicious spending, pilgrimage" };
const SA_TA: Record<number, string> = { 1: "ஏழரைச் சனி (ஜென்மச் சனி) — உழைப்பு அதிகம், ஓய்வு அவசியம்", 2: "ஏழரைச் சனி (பாதச் சனி) — பேச்சிலும் செலவிலும் கவனம்", 3: "முயற்சிகள் வெற்றி, தைரியம்", 4: "அர்த்தாஷ்டமச் சனி — வீடு, தாய் நலனில் கவனம்", 5: "பிள்ளைகள் விஷயத்தில் பொறுமை", 6: "எதிர்ப்புகளை வெல்லும் காலம்", 7: "உறவுகளில் விட்டுக்கொடுத்தல் நல்லது", 8: "அஷ்டமச் சனி — நிதானம், பாதுகாப்பு", 9: "தந்தை, பெரியோருடன் இணக்கம் தேவை", 10: "வேலைச் சுமை, பொறுப்புகள் கூடும்", 11: "லாபம், நிலையான வளர்ச்சி", 12: "ஏழரைச் சனி (விரயச் சனி) — செலவுக் கட்டுப்பாடு" };
const SA_EN: Record<number, string> = { 1: "Sade Sati (Janma) — hard work, need rest", 2: "Sade Sati (last phase) — watch words and spending", 3: "efforts succeed, courage", 4: "Ardhashtama Sani — care for home and mother", 5: "patience with children", 6: "you overcome opposition", 7: "be accommodating in relationships", 8: "Ashtama Sani — go slow, stay safe", 9: "keep harmony with father and elders", 10: "more work and responsibility", 11: "gains, steady growth", 12: "Sade Sati (first phase) — control expenses" };

const hf = (from: number, r: number) => ((r - from + 12) % 12) + 1;

export function yearPalan(c: Chart, year: number, lang: "ta" | "en") {
  const ta = lang === "ta"; const s = Date.UTC(year, 0, 1) - 5.5 * 3600000, e = Date.UTC(year + 1, 0, 1) - 5.5 * 3600000;
  const moon = c.planets.mo.rasi; const lines: string[] = [];
  for (const k of ["ju", "sa", "ra"] as PlanetKey[]) {
    const segs: { from: number; rasi: number }[] = [{ from: s, rasi: rasiAt(k, s) }];
    for (const x of ingresses(k, s, e, 2)) segs.push({ from: x.ms, rasi: x.rasi });
    for (let i = 0; i < segs.length; i++) {
      const g = segs[i]; const to = i + 1 < segs.length ? segs[i + 1].from : e; const h = hf(moon, g.rasi);
      const range = fmtDate(g.from) + " – " + fmtDate(to - 86400000);
      const mean = k === "ju" ? (ta ? JU_TA[h] : JU_EN[h]) : k === "sa" ? (ta ? SA_TA[h] : SA_EN[h]) : ([3, 6, 11].includes(h) ? (ta ? "சாதகமான ராகு கோசாரம்" : "favourable Rahu transit") : (ta ? "ராகு — கவனமாக முடிவெடுக்கவும்" : "Rahu — decide carefully"));
      lines.push((ta ? PLANET_TA[k] : PLANET_EN[k]) + " " + (ta ? RASI_TA[g.rasi] : RASI_EN_SHORT[g.rasi]) + " (" + range + (ta ? ", ராசிக்கு " + h + "-ம் வீடு): " : ", " + h + " from moon): ") + mean);
    }
  }
  const dasaLines: string[] = [];
  for (const md of c.dasa) for (const bh of md.sub ?? []) if (bh.end > s && bh.start < e)
    dasaLines.push((ta ? DASA_TA[md.lord] + " தசை – " + DASA_TA[bh.lord] + " புக்தி: " : PLANET_EN[md.lord] + " dasa – " + PLANET_EN[bh.lord] + " bhukti: ") + fmtDate(bh.start) + " – " + fmtDate(bh.end));
  return { transit: lines, dasa: dasaLines };
}

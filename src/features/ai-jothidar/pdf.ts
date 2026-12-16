// Tamil Jathagam PDF: the report is laid out as HTML (so Tamil shapes correctly with the bundled Noto fonts),
// rasterised page by page with html2canvas and packed into an A4 PDF with jsPDF.
import type { Chart } from "./astro/core.ts";
import { fmtDate, fmtDeg, currentPeriods } from "./astro/core.ts";
import { PLANETS, PLANET_TA, PLANET_EN, RASI_TA, RASI_EN_SHORT, NAK_TA, NAK_EN, DASA_TA, type PlanetKey } from "./astro/names.ts";
import { dignity } from "./astro/facts.ts";
import { LAGNA_TA, LAGNA_EN, yearPalan } from "./astro/palan.ts";
import type { AnswerBody } from "./astro/answer.ts";
import { southChartSVG } from "./chartSvg.ts";
const esc = (v: unknown) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
import { SITE } from "../../config/site.ts";
const BRAND = { ta: SITE.businessNameTa, instagram: "@anmikambymokshitha", siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || SITE.siteUrl };

export interface ReportOpts { lang: "ta" | "en"; palan?: AnswerBody | null; palanEngine?: string; include2027: boolean; }

function pages(c: Chart, o: ReportOpts): string[] {
  const ta = o.lang === "ta"; const T = (a: string, b: string) => (ta ? a : b);
  const b = c.input; const hh = b.hh % 12 || 12;
  const birth = String(b.d).padStart(2, "0") + "-" + String(b.m).padStart(2, "0") + "-" + b.y + ", " + hh + ":" + String(b.mm).padStart(2, "0") + " " + (b.hh >= 12 ? "PM" : "AM");
  const rn = (r: number) => (ta ? RASI_TA[r] : RASI_EN_SHORT[r]); const nk = (n: number) => (ta ? NAK_TA[n] : NAK_EN[n]);
  const pn = (k: PlanetKey) => (ta ? PLANET_TA[k] : PLANET_EN[k]); const dn = (k: PlanetKey) => (ta ? DASA_TA[k] : PLANET_EN[k]);
  const cp = currentPeriods(c);
  const head = '<div class="rp-head"><img class="rp-logo" src="/brand/icon-192.png" alt=""><div><div class="rp-brand">' + BRAND.ta + '</div><div class="rp-sub">' + T("ஜாதக அறிக்கை", "Jathagam Report") + " · Instagram " + BRAND.instagram + "</div></div></div>";
  const foot = (n: number) => '<div class="rp-foot">' + T("இது ஜோதிட வழிகாட்டல் மட்டுமே; உத்தரவாதம் அல்ல.", "Astrological guidance only; not a guarantee.") + " · " + BRAND.siteUrl.replace("https://", "") + " · " + n + "</div>";
  const kv = (k: string, v: string) => "<tr><th>" + esc(k) + "</th><td>" + esc(v) + "</td></tr>";
  const p1 = head + '<h1 class="rp-title">' + esc(b.name) + "</h1>" +
    '<table class="rp-kv">' + kv(T("பிறப்பு", "Birth"), birth) + kv(T("இடம்", "Place"), b.place + " (" + b.lat.toFixed(2) + ", " + b.lon.toFixed(2) + ")") +
    kv(T("லக்னம்", "Lagna"), rn(c.lagna.rasi) + " " + fmtDeg(c.lagna.deg) + " (" + nk(c.lagna.nak) + " " + c.lagna.pada + ")") +
    kv(T("ராசி", "Rasi"), rn(c.planets.mo.rasi)) + kv(T("நட்சத்திரம்", "Nakshatra"), nk(c.planets.mo.nak) + " " + T("பாதம்", "pada") + " " + c.planets.mo.pada) +
    kv(T("பிறப்பு தசா இருப்பு", "Dasa balance at birth"), dn(c.dasaBalance.lord) + " " + c.dasaBalance.years + T(" வருடம் ", "y ") + c.dasaBalance.months + T(" மாதம் ", "m ") + c.dasaBalance.days + T(" நாள்", "d")) +
    (cp.md && cp.bh ? kv(T("நடப்பு தசை / புக்தி", "Current dasa / bhukti"), dn(cp.md.lord) + " (" + fmtDate(cp.md.start) + " – " + fmtDate(cp.md.end) + ") / " + dn(cp.bh.lord) + " (" + fmtDate(cp.bh.start) + " – " + fmtDate(cp.bh.end) + ")") : "") +
    kv(T("அயனாம்சம்", "Ayanamsa"), T("லாஹிரி ", "Lahiri ") + fmtDeg(c.ayanamsa)) + "</table>" +
    '<div class="rp-charts">' + southChartSVG(c, "rasi", o.lang, T("ராசி", "Rasi"), 330) + southChartSVG(c, "navamsa", o.lang, T("நவாம்சம்", "Navamsa"), 330) + "</div>" + foot(1);
  let rows = "";
  for (const k of ["la", ...PLANETS] as const) {
    const p = k === "la" ? c.lagna : c.planets[k as PlanetKey];
    const d = k === "la" ? "" : dignity(k as PlanetKey, p.rasi);
    rows += "<tr><td>" + (k === "la" ? T("லக்னம்", "Lagna") : pn(k as PlanetKey)) + (p.retro && k !== "ra" && k !== "ke" && k !== "la" ? T(" (வ)", " (R)") : "") + "</td><td>" + rn(p.rasi) + "</td><td>" + fmtDeg(p.deg) + "</td><td>" + nk(p.nak) + " " + p.pada + "</td><td>" + (k === "la" ? 1 : p.house) + "</td><td>" + rn(p.navamsa) + "</td><td>" + (d ? T({ exalted: "உச்சம்", debilitated: "நீசம்", own: "ஆட்சி" }[d], d) : "") + "</td></tr>";
  }
  let drows = "";
  for (const md of c.dasa.slice(0, 9)) drows += "<tr" + (md === cp.md ? ' class="cur"' : "") + "><td>" + dn(md.lord) + T(" தசை", " dasa") + "</td><td>" + fmtDate(md.start) + "</td><td>" + fmtDate(md.end) + "</td></tr>";
  let brows = "";
  if (cp.md) for (const bh of cp.md.sub ?? []) brows += "<tr" + (bh === cp.bh ? ' class="cur"' : "") + "><td>" + dn(bh.lord) + T(" புக்தி", " bhukti") + "</td><td>" + fmtDate(bh.start) + "</td><td>" + fmtDate(bh.end) + "</td></tr>";
  const p2 = head + "<h2>" + T("கிரக நிலைகள்", "Planet positions") + '</h2><table class="rp-tbl"><tr><th>' + T("கிரகம்", "Graha") + "</th><th>" + T("ராசி", "Rasi") + "</th><th>" + T("பாகை", "Degree") + "</th><th>" + T("நட்சத்திரம்", "Nakshatra") + "</th><th>" + T("பாவம்", "House") + "</th><th>" + T("நவாம்சம்", "Navamsa") + "</th><th>" + T("பலம்", "Dignity") + "</th></tr>" + rows + "</table>" +
    '<div class="rp-two"><div><h2>' + T("விம்சோத்தரி மகா தசை", "Vimshottari maha dasa") + '</h2><table class="rp-tbl">' + drows + "</table></div><div><h2>" + (cp.md ? dn(cp.md.lord) + T(" தசை – புக்திகள்", " dasa – bhuktis") : "") + '</h2><table class="rp-tbl">' + brows + "</table></div></div>" + foot(2);
  let p3 = head + "<h2>" + T("பொதுப் பலன்", "General palan") + "</h2><p>" + esc((ta ? LAGNA_TA : LAGNA_EN)[c.lagna.rasi]) + "</p>";
  if (o.palan) {
    p3 += "<p>" + esc(o.palan.shortAnswer) + "</p><ul>" + o.palan.chartPoints.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
    p3 += "<h3>🪔 " + T("எளிய பரிகாரம்", "Simple remedies") + "</h3><ul>" + o.palan.pariharam.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
  }
  if (o.include2027) {
    const y = yearPalan(c, 2027, o.lang);
    p3 += "<h2>" + T("2027 ஆண்டு பலன் (கோசாரம்)", "2027 yearly palan (transits)") + "</h2><ul>" + y.transit.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul><h3>" + T("2027 தசா புக்தி", "2027 dasa-bhukti") + "</h3><ul>" + y.dasa.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
  }
  p3 += '<p class="rp-note">' + T("கணிப்பு: லாஹிரி அயனாம்சம், விம்சோத்தரி தசை (1 வருடம் = 365.25 நாள்), சராசரி ராகு. இந்த அறிக்கை மோக்ஷிதா ஜோதிடம் AI ஜோதிடர் மூலம் உருவாக்கப்பட்டது.", "Computed with Lahiri ayanamsa, Vimshottari dasa (1 year = 365.25 days), mean Rahu. Generated by the Mokshitha Jothidam AI astrologer.") + "</p>" + foot(3);
  return [p1, p2, p3];
}

export async function buildPdf(c: Chart, o: ReportOpts): Promise<Blob> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import("html2canvas-pro"), import("jspdf")]);
  await document.fonts.ready;
  const host = document.createElement("div"); host.className = "rp-host"; document.body.appendChild(host);
  const pdf = new jsPDF({ unit: "pt", format: "a4", compress: true });
  try {
    const ps = pages(c, o);
    for (let i = 0; i < ps.length; i++) {
      host.innerHTML = '<div class="rp-page">' + ps[i] + "</div>";
      const canvas = await html2canvas(host.firstElementChild as HTMLElement, { scale: 2, backgroundColor: "#fffdf7", useCORS: true, logging: false });
      if (i) pdf.addPage();
      pdf.addImage(canvas.toDataURL("image/jpeg", 0.9), "JPEG", 0, 0, 595.28, 841.89);
    }
  } finally { host.remove(); }
  pdf.setProperties({ title: "Jathagam - " + c.input.name, author: SITE.brandEn, creator: BRAND.siteUrl });
  return pdf.output("blob");
}

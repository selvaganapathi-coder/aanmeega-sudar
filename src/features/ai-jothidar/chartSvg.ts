// South Indian square rasi chart as SVG (fixed signs, Meena top-left).
import type { Chart } from "./astro/core.ts";
import { type PlanetKey, PLANETS, PLANET_SHORT_TA, PLANET_SHORT_EN, RASI_TA, RASI_EN_SHORT } from "./astro/names.ts";
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

const POS: Record<number, [number, number]> = { 11: [0, 0], 0: [1, 0], 1: [2, 0], 2: [3, 0], 3: [3, 1], 4: [3, 2], 5: [3, 3], 6: [2, 3], 7: [1, 3], 8: [0, 3], 9: [0, 2], 10: [0, 1] };

export function southChartSVG(c: Chart, kind: "rasi" | "navamsa", lang: "ta" | "en", title?: string, size = 360): string {
  const cell = size / 4; const ta = lang === "ta";
  const occ: Record<number, string[]> = {};
  const lagRasi = kind === "rasi" ? c.lagna.rasi : c.lagna.navamsa;
  (occ[lagRasi] ??= []).push(ta ? "லக்" : "Asc");
  for (const k of PLANETS as PlanetKey[]) {
    const p = c.planets[k]; const r = kind === "rasi" ? p.rasi : p.navamsa;
    const nm = (ta ? PLANET_SHORT_TA : PLANET_SHORT_EN)[k] + (p.retro && k !== "ra" && k !== "ke" ? (ta ? "(வ)" : "(R)") : "");
    (occ[r] ??= []).push(nm);
  }
  let s = '<svg class="schart" viewBox="0 0 ' + size + " " + size + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(title ?? kind) + '">';
  s += '<rect x="1" y="1" width="' + (size - 2) + '" height="' + (size - 2) + '" fill="#FFFDF6" stroke="#8B0000" stroke-width="2.5"/>';
  for (let r = 0; r < 12; r++) {
    const [cx, cy] = POS[r]; const x = cx * cell, y = cy * cell;
    s += '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" fill="' + (r === lagRasi ? "#FFF1D6" : "none") + '" stroke="#8B0000" stroke-width="1.4"/>';
    s += '<text x="' + (x + 5) + '" y="' + (y + 13) + '" font-size="' + cell * 0.105 + '" fill="#5C4033" opacity=".75">' + esc(ta ? RASI_TA[r] : RASI_EN_SHORT[r]) + "</text>";
    if (r === lagRasi) s += '<line x1="' + x + '" y1="' + (y + cell * 0.32) + '" x2="' + (x + cell * 0.32) + '" y2="' + y + '" stroke="#D4A017" stroke-width="2"/>';
    const items = occ[r] ?? []; const fs = cell * (items.length > 4 ? 0.13 : 0.155);
    items.forEach((it, i) => {
      const col = i % 2, row = Math.floor(i / 2); const two = items.length > 2;
      const tx = two ? x + cell * (col ? 0.73 : 0.29) : x + cell / 2; const ty = y + cell * 0.42 + (two ? row : i) * fs * 1.35;
      s += '<text x="' + tx + '" y="' + ty + '" text-anchor="middle" font-size="' + fs + '" font-weight="700" fill="' + (it.startsWith("லக்") || it === "Asc" ? "#B3122E" : "#2A1A12") + '">' + esc(it) + "</text>";
    });
  }
  s += '<rect x="' + cell + '" y="' + cell + '" width="' + cell * 2 + '" height="' + cell * 2 + '" fill="#8B0000" opacity=".06"/>';
  s += '<text x="' + size / 2 + '" y="' + (size / 2 - 8) + '" text-anchor="middle" font-size="' + cell * 0.2 + '" font-weight="700" fill="#8B0000">' + esc(title ?? (kind === "rasi" ? (ta ? "ராசி" : "Rasi") : (ta ? "நவாம்சம்" : "Navamsa"))) + "</text>";
  s += '<text x="' + size / 2 + '" y="' + (size / 2 + cell * 0.2) + '" text-anchor="middle" font-size="' + cell * 0.12 + '" fill="#5C4033">' + esc(c.input.name) + "</text>";
  return s + "</svg>";
}

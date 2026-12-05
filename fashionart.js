/* World Fashion Atlas: drawings for entries with no free photo, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    dress: h => `<path d="M100 28h20l4 14-8 12 22 64H82l22-64-8-12z" fill="hsl(${h} 60% 55%)" stroke="hsl(${h} 50% 30%)" stroke-width="3" stroke-linejoin="round"/><path d="M104 28l-4-8M116 28l4-8" stroke="hsl(${h} 50% 30%)" stroke-width="3"/><path d="M96 70h28" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>`,
    shirt: h => `<path d="M88 30l-26 16 10 18 12-6v62h52V58l12 6 10-18-26-16q-10 10-22 0z" fill="hsl(${h} 55% 55%)" stroke="hsl(${h} 45% 30%)" stroke-width="3" stroke-linejoin="round"/><path d="M110 40v76" stroke="hsl(${h} 45% 30%)" stroke-width="2"/>${[56, 74, 92].map(y => `<circle cx="110" cy="${y}" r="2.5" fill="#fff"/>`).join("")}`,
    shoe: h => `<path d="M58 96q0-20 16-26l30-30h14l-4 30q30 4 48 18q8 8 0 14H64q-6 0-6-6z" fill="hsl(${h} 60% 50%)" stroke="hsl(${h} 50% 26%)" stroke-width="3" stroke-linejoin="round"/><path d="M58 108h110" stroke="#2c2c2c" stroke-width="6" stroke-linecap="round"/>`,
    hat: h => `<ellipse cx="110" cy="98" rx="64" ry="14" fill="hsl(${h} 45% 35%)" stroke="#1d1420" stroke-width="3"/><path d="M80 98V52q30-12 60 0v46z" fill="hsl(${h} 45% 40%)" stroke="#1d1420" stroke-width="3"/><path d="M80 84h60v10H80z" fill="hsl(${(h + 180) % 360} 60% 55%)"/>`,
    ring: h => `<circle cx="110" cy="88" r="30" fill="none" stroke="#e8c15a" stroke-width="9"/><path d="M96 54l14-22 14 22-14 10z" fill="hsl(${h} 80% 70%)" stroke="#fff" stroke-width="2"/>`,
    bag: h => `<path d="M86 58q0-28 24-28t24 28" fill="none" stroke="hsl(${h} 50% 30%)" stroke-width="6"/><rect x="64" y="56" width="92" height="64" rx="12" fill="hsl(${h} 55% 50%)" stroke="hsl(${h} 50% 28%)" stroke-width="3"/><rect x="102" y="72" width="16" height="10" rx="2" fill="#e8c15a"/>`,
    fabric: h => `<rect x="56" y="34" width="108" height="84" rx="6" fill="hsl(${h} 55% 55%)"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${56 + i * 18} 34v84M56 ${34 + i * 14}h108" stroke="hsl(${(h + 40) % 360} 60% 35%)" stroke-width="5" opacity=".55"/>`).join("")}`,
    bottle: h => `<rect x="100" y="24" width="20" height="16" rx="3" fill="#e8c15a"/><rect x="76" y="40" width="68" height="78" rx="14" fill="hsl(${h} 60% 70%)" fill-opacity=".85" stroke="hsl(${h} 50% 35%)" stroke-width="3"/><rect x="90" y="66" width="40" height="22" rx="3" fill="#fff" fill-opacity=".7"/>`,
    lipstick: h => `<rect x="94" y="78" width="32" height="44" rx="4" fill="#e8c15a" stroke="#9a7a1c" stroke-width="2"/><rect x="98" y="58" width="24" height="22" fill="#c9cfd6"/><path d="M100 58V38l20-12v32z" fill="hsl(${h % 30 + 340} 75% 50%)"/>`,
    hair: h => `<circle cx="110" cy="80" r="26" fill="#f1c9a5"/><path d="M80 82q-6-50 30-52q36 2 30 52q-4-24-30-26q-26 2-30 26z" fill="hsl(${h % 40 + 10} 55% 30%)"/><path d="M80 82q-8 30 6 40M140 82q8 30-6 40" stroke="hsl(${h % 40 + 10} 55% 30%)" stroke-width="10" stroke-linecap="round" fill="none"/>`,
    glasses: h => `<circle cx="86" cy="80" r="20" fill="hsl(${h} 30% 15%)" stroke="#1d1420" stroke-width="4"/><circle cx="134" cy="80" r="20" fill="hsl(${h} 30% 15%)" stroke="#1d1420" stroke-width="4"/><path d="M106 78q4-6 8 0M66 74l-14-6M154 74l14-6" stroke="#1d1420" stroke-width="4" fill="none"/>`,
    tag: h => `<path d="M60 52l40-20h64v80h-64l-40-20z" fill="hsl(${h} 55% 55%)" stroke="hsl(${h} 45% 28%)" stroke-width="3" stroke-linejoin="round"/><circle cx="82" cy="72" r="6" fill="#1d1420"/><path d="M112 62h40M112 82h30" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    scissors: h => `<circle cx="84" cy="104" r="14" fill="none" stroke="hsl(${h} 60% 55%)" stroke-width="6"/><circle cx="136" cy="104" r="14" fill="none" stroke="hsl(${h} 60% 55%)" stroke-width="6"/><path d="M92 92l46-64M128 92L82 28" stroke="#c9cfd6" stroke-width="7" stroke-linecap="round"/><circle cx="110" cy="62" r="3" fill="#1d1420"/>`,
    figure: h => `<circle cx="110" cy="34" r="12" fill="#f1c9a5"/><path d="M98 50h24l14 50h-18l-2 26h-12l-2-26H84z" fill="hsl(${h} 60% 55%)"/><path d="M60 128h100" stroke="hsl(${h} 30% 40%)" stroke-width="4"/>`,
    camera: h => `<rect x="58" y="50" width="104" height="68" rx="10" fill="#2c2c34" stroke="#5b6370" stroke-width="3"/><rect x="86" y="38" width="32" height="14" rx="3" fill="#2c2c34"/><circle cx="110" cy="84" r="22" fill="hsl(${h} 50% 35%)" stroke="#c9cfd6" stroke-width="4"/><circle cx="148" cy="62" r="4" fill="#ffd166"/>`,
    runway: h => `<path d="M90 30h40l30 98H60z" fill="hsl(${h} 30% 25%)"/><path d="M110 34v90" stroke="#ffd166" stroke-width="2" stroke-dasharray="6 6"/>${[40, 70, 100].map((y, i) => `<circle cx="${i % 2 ? 54 : 166}" cy="${y}" r="5" fill="#fff"/>`).join("")}`
  };
  function pick(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "")).toLowerCase();
    if (k === "shoes") return /hat|cap|helmet|bonnet|turban|crown|beret|veil|head/.test(t) ? "hat" : "shoe";
    if (k === "accessory") return /bag|purse|wallet|backpack|case/.test(t) ? "bag" : /glass|spectacle|monocle/.test(t) ? "glasses" : "ring";
    if (k === "clothes" || k === "folk") return /shirt|jacket|coat|suit|blouse|sweater|t-shirt|top|uniform|vest/.test(t) ? "shirt" : "dress";
    if (k === "textile") return "fabric";
    if (k === "hair") return "hair";
    if (k === "style") return "glasses";
    if (k === "beauty") return /perfume|fragrance|parfum|eau|cologne/.test(t) ? "bottle" : "lipstick";
    if (k === "house") return "tag";
    if (k === "event") return "runway";
    if (k === "designer") return "scissors";
    if (k === "model") return "figure";
    if (k === "photog") return "camera";
    return "dress";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#f7eef4" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.FashionArt = { draw, E };
})();
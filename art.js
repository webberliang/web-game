/*
 * 場景美術（原創 SVG）
 * 風格方向：參照《返校》的氛圍 —— 橫向剖面的舊式臺灣室內、暗青綠色調、
 * 單一盞昏黃吊燈、木板牆、八仙彩、月曆、蚊帳；人物是蒼白、像紙偶一樣的剪影。
 * 只參考氛圍與時代元素，所有構圖與人物皆為原創。
 * 座標系：1600 × 900，地板線 y = 720。
 */
const ART_W = 1600, ART_H = 900;

/* ---------- 色票 ---------- */
const C = {
  skin: "#c4ccc7", skinD: "#8d9792", white: "#d3d9d4", whiteD: "#9aa49f",
  dark: "#1b2220", darker: "#0d1110", hair: "#0b0e0d", line: "#090b0a",
  wood: "#3a2f24", woodD: "#241d16", woodL: "#5a4a37", red: "#7e2a22", gold: "#8f7a45", blue: "#2a4656"
};

const g = (x, y, inner, extra = "") => `<g transform="translate(${x} ${y})${extra}">${inner}</g>`;

/* ---------- 共用 defs ---------- */
const DEFS = `<defs>
<radialGradient id="lampG"><stop stop-color="#f2e2a2" stop-opacity=".5"/><stop offset=".4" stop-color="#c8b778" stop-opacity=".16"/><stop offset="1" stop-color="#c8b778" stop-opacity="0"/></radialGradient>
<radialGradient id="warmG"><stop stop-color="#f0cf86" stop-opacity=".55"/><stop offset="1" stop-color="#f0cf86" stop-opacity="0"/></radialGradient>
<radialGradient id="fireG"><stop stop-color="#ffb24d" stop-opacity=".75"/><stop offset=".5" stop-color="#c2451c" stop-opacity=".25"/><stop offset="1" stop-color="#c2451c" stop-opacity="0"/></radialGradient>
<linearGradient id="floorG" x2="0" y2="1"><stop stop-color="#262d29"/><stop offset="1" stop-color="#0b0f0e"/></linearGradient>
<linearGradient id="woodWall" x2="0" y2="1"><stop stop-color="#1b211e"/><stop offset=".3" stop-color="#353d33"/><stop offset="1" stop-color="#262c27"/></linearGradient>
<linearGradient id="plasterWall" x2="0" y2="1"><stop stop-color="#1e2623"/><stop offset=".3" stop-color="#3b4741"/><stop offset="1" stop-color="#2b3430"/></linearGradient>
<linearGradient id="glassN" x2="0" y2="1"><stop stop-color="#081214"/><stop offset="1" stop-color="#1c3034"/></linearGradient>
<linearGradient id="glassD" x2="0" y2="1"><stop stop-color="#8d9c98"/><stop offset="1" stop-color="#5d6d69"/></linearGradient>
<linearGradient id="skyDawn" x2="0" y2="1"><stop stop-color="#1c2624"/><stop offset=".6" stop-color="#4b5a55"/><stop offset="1" stop-color="#7f8c85"/></linearGradient>
<linearGradient id="doorLight" x2="0" y2="1"><stop stop-color="#7d8984"/><stop offset="1" stop-color="#a9b3ad"/></linearGradient>
<radialGradient id="vig" cx=".5" cy=".46" r=".72"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<pattern id="plank" width="44" height="900" patternUnits="userSpaceOnUse"><path d="M1 0v900" stroke="#0f1412" stroke-width="3"/><path d="M5 0v900" stroke="#6d7a6e" stroke-opacity=".12" stroke-width="2"/><path d="M22 120q3 10 0 20m-6 380q3 8 0 16" stroke="#0f1412" stroke-opacity=".5" stroke-width="2"/></pattern>
<pattern id="stain" width="420" height="300" patternUnits="userSpaceOnUse"><path d="M40 0q10 80-6 150t4 150M300 0q-8 60 6 120" stroke="#141a17" stroke-opacity=".35" stroke-width="10" fill="none"/></pattern>
<pattern id="tiles" width="80" height="40" patternUnits="userSpaceOnUse"><path d="M0 0h80M0 0v40" stroke="#0c100f" stroke-opacity=".7" stroke-width="2"/></pattern>
<pattern id="net" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0v14M0 0h14" stroke="#c9d2cd" stroke-opacity=".16" stroke-width="1"/></pattern>
</defs>`;

/* ---------- 房間骨架 ---------- */
function room({ wall = "wood", lamps = [800], lampOn = true, wainscot = true } = {}) {
  const wallFill = wall === "wood" ? "url(#woodWall)" : "url(#plasterWall)";
  let s = `<rect width="1600" height="900" fill="#080b0a"/>`;
  s += `<rect x="0" y="70" width="1600" height="652" fill="${wallFill}"/>`;
  s += wall === "wood" ? `<rect x="0" y="70" width="1600" height="652" fill="url(#plank)"/>` : `<rect x="0" y="70" width="1600" height="652" fill="url(#stain)"/>`;
  if (wainscot && wall !== "wood") s += `<rect x="0" y="560" width="1600" height="160" fill="#2a2a22"/><rect x="0" y="560" width="1600" height="160" fill="url(#plank)" opacity=".7"/><path d="M0 560h1600" stroke="#4b4636" stroke-width="6"/>`;
  s += `<path d="M0 70h1600" stroke="#56604f" stroke-opacity=".35" stroke-width="6"/><rect width="1600" height="70" fill="#0b0f0d"/>`;
  s += `<path d="M0 720h1600v180H0Z" fill="url(#floorG)"/>`;
  for (let i = -10; i <= 10; i++) s += `<path d="M${800 + i * 62} 720L${800 + i * 170} 900" stroke="#080b0a" stroke-opacity=".7" stroke-width="3"/>`;
  s += `<path d="M0 714h1600v10H0Z" fill="#111513"/>`;
  // 左右側牆，做出剖面箱景的感覺
  s += `<path d="M0 0L70 70V722L0 900Z" fill="#070909" opacity=".85"/><path d="M1600 0L1530 70V722L1600 900Z" fill="#070909" opacity=".85"/>`;
  lamps.forEach((x) => {
    s += `<path d="M${x} 0v44" stroke="#0a0c0b" stroke-width="3"/><path d="M${x - 64} 58q64-24 128 0l-10 12h-108Z" fill="#2b2f2a"/>`;
    if (lampOn) s += `<ellipse cx="${x}" cy="66" rx="52" ry="8" fill="#f1df9c"/><ellipse cx="${x}" cy="300" rx="640" ry="460" fill="url(#lampG)"/>`;
  });
  return s;
}

const grade = (tint = "#0f3a33", op = 0.16) => `<rect width="1600" height="900" fill="${tint}" opacity="${op}" style="mix-blend-mode:multiply"/><rect width="1600" height="900" fill="url(#vig)"/>`;

/* ---------- 牆面物件 ---------- */
let LAST_WINDOW = null;
function windowEl(x, y, w, h, { day = false, rain = false, moon = false, star = false, curtain = true, bars = false } = {}) {
  LAST_WINDOW = [x + 12, y + 12, w - 24, h - 24];
  const ix = x + 12, iy = y + 12, iw = w - 24, ih = h - 24;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.woodD}"/><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="url(#${day ? "glassD" : "glassN"})"/>`;
  if (moon) s += `<circle cx="${ix + iw * 0.72}" cy="${iy + ih * 0.28}" r="26" fill="#c9d2c8" opacity=".55"/><circle cx="${ix + iw * 0.72}" cy="${iy + ih * 0.28}" r="70" fill="url(#lampG)"/>`;
  if (rain) for (let i = 0; i < 14; i++) s += `<path d="M${ix + ((i * 53) % iw)} ${iy + ((i * 37) % (ih - 60))}l-10 46" stroke="#b9c7c3" stroke-opacity=".25" stroke-width="2"/>`;
  if (star) s += `<path d="M${ix + iw / 2} ${iy - 12}v70" stroke="#9a937f" stroke-width="2"/><path d="M${ix + iw / 2} ${iy + 50}l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3Z" fill="#b8ab7c" opacity=".8"/>`;
  if (bars) for (let i = 1; i < 6; i++) s += `<path d="M${ix + (iw / 6) * i} ${iy}v${ih}" stroke="#151a18" stroke-width="7"/>`;
  else s += `<path d="M${ix + iw / 2} ${iy}v${ih}M${ix} ${iy + ih / 3}h${iw}M${ix} ${iy + (ih * 2) / 3}h${iw}" stroke="${C.woodD}" stroke-width="9"/>`;
  s += `<rect x="${x - 10}" y="${y + h}" width="${w + 20}" height="12" fill="${C.woodL}"/>`;
  if (curtain) s += `<path d="M${x - 26} ${y - 14}q20 ${h / 2} 4 ${h + 30}h34q-14-${h / 2} 8-${h + 30}Z" fill="#4c5b52" opacity=".85"/><path d="M${x + w + 26} ${y - 14}q-20 ${h / 2}-4 ${h + 30}h-34q14-${h / 2}-8-${h + 30}Z" fill="#4c5b52" opacity=".85"/>`;
  if (day) s += `<path d="M${ix} ${iy}L${ix + iw} ${iy}L${ix + iw + 260} 720H${ix + 120}Z" fill="#dfe6dc" opacity=".06"/>`;
  return s;
}

const calendar = (x, y) => g(x, y, `<rect width="84" height="118" fill="${C.woodD}"/><rect x="5" y="5" width="74" height="108" fill="#b3ad98"/><rect x="5" y="5" width="74" height="18" fill="${C.red}"/><rect x="14" y="30" width="56" height="34" fill="#5e6a62"/><path d="M14 74h56M14 84h56M14 94h56M14 104h56M28 70v38M42 70v38M56 70v38" stroke="#6b6655" stroke-width="1.5"/>`);
const cross = (x, y, s = 1) => g(x, y, `<path d="M-6 -60h12v120h-12zM-34 -30h68v12h-68z" fill="${C.woodL}"/><path d="M-6 -60h3v120h-3z" fill="#7d6a4e"/>`, ` scale(${s})`);
const clock = (x, y) => g(x, y, `<path d="M-34 0h68v150l-34 24-34-24Z" fill="${C.wood}"/><circle cx="0" cy="40" r="26" fill="#b9b29e"/><path d="M0 40v-16M0 40l11 6" stroke="#222" stroke-width="3"/><rect x="-14" y="80" width="28" height="70" fill="#0e1311"/><path d="M0 84v44" stroke="#8f7a45" stroke-width="2"/><circle cx="0" cy="132" r="7" fill="#8f7a45"/>`);
const scroll = (x, y, text) => g(x, y, `<rect x="-34" y="-4" width="68" height="8" fill="${C.woodD}"/><rect x="-28" y="0" width="56" height="250" fill="#b8b09a"/><rect x="-34" y="246" width="68" height="8" fill="${C.woodD}"/>${[...text].map((ch, i) => `<text x="0" y="${46 + i * 52}" text-anchor="middle" font-size="36" fill="#2c2a24" font-family="serif">${ch}</text>`).join("")}`);
const frame = (x, y, w, h, inner) => g(x, y, `<rect width="${w}" height="${h}" fill="#5f4f2f"/><rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="#26302a"/>${inner}`);
const landscape = (w, h) => `<path d="M10 ${h - 10}L${w * 0.3} ${h * 0.4}L${w * 0.5} ${h * 0.65}L${w * 0.72} ${h * 0.3}L${w - 10} ${h - 10}Z" fill="#4d5c52"/><circle cx="${w * 0.78}" cy="${h * 0.24}" r="10" fill="#b8ae8a" opacity=".6"/>`;

/* ---------- 家具 ---------- */
function cabinet(x, { cloth = true, xi = false } = {}) {
  let s = `<rect x="0" y="40" width="360" height="320" fill="${C.wood}"/><rect x="14" y="60" width="332" height="170" fill="url(#glassN)"/><path d="M180 60v170M14 145h332" stroke="${C.woodD}" stroke-width="8"/>`;
  s += `<g fill="#59655d" opacity=".7"><rect x="40" y="100" width="18" height="40"/><rect x="66" y="112" width="30" height="28"/><ellipse cx="130" cy="136" rx="26" ry="6"/><rect x="220" y="96" width="14" height="44"/><rect x="250" y="120" width="60" height="20"/><ellipse cx="80" cy="222" rx="34" ry="7"/><rect x="230" y="186" width="22" height="38"/></g>`;
  s += `<rect x="0" y="236" width="360" height="124" fill="${C.woodD}"/><path d="M8 296h344M180 236v124" stroke="#151110" stroke-width="5"/><g fill="#8f7a45"><rect x="80" y="262" width="20" height="6"/><rect x="260" y="262" width="20" height="6"/><rect x="80" y="322" width="20" height="6"/><rect x="260" y="322" width="20" height="6"/></g>`;
  if (cloth) {
    s += `<path d="M-14 0h388v58q-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-28 0Z" fill="${C.red}"/>`;
    s += `<rect x="-14" y="0" width="388" height="12" fill="${C.gold}"/><rect x="-14" y="44" width="388" height="6" fill="${C.gold}"/>`;
    s += `<g fill="${C.blue}">${[20, 90, 160, 230, 300].map((cx) => `<ellipse cx="${cx + 20}" cy="28" rx="22" ry="10"/><circle cx="${cx + 20}" cy="22" r="6" fill="#b49a5d"/>`).join("")}</g>`;
    s += `<path d="M-14 58v14m20-14v12m20-12v14m20-14v12m20-12v14m20-14v12m20-12v14m20-14v12m20-12v14m20-14v12m20-12v14m20-14v12m20-12v14m20-14v12m20-12v14m20-14v12m20-12v14m20-14v12m20-12v14m20-14v12" stroke="${C.gold}" stroke-width="2"/>`;
  }
  if (xi) s += `<text x="90" y="200" text-anchor="middle" font-size="44" fill="#a3342a" font-family="serif">囍</text>`;
  return g(x, 360, s);
}
const wardrobe = (x, open = false) => g(x, 300, `<rect width="270" height="420" fill="${C.wood}"/><rect x="10" y="10" width="250" height="300" fill="${open ? "#0b0f0d" : C.woodD}"/>${open ? `<path d="M20 30h230" stroke="#6b6450" stroke-width="4"/><path d="M50 30l-16 200h48ZM120 30l-20 180h52ZM190 30l-14 210h46Z" fill="#46524b"/><path d="M10 10l-60 20v300l60-20Z" fill="${C.woodD}"/>` : `<path d="M135 10v300" stroke="#140f0b" stroke-width="5"/><rect x="120" y="150" width="6" height="26" fill="#8f7a45"/><rect x="144" y="150" width="6" height="26" fill="#8f7a45"/>`}<rect x="10" y="320" width="250" height="90" fill="${C.woodD}"/><rect x="120" y="360" width="30" height="6" fill="#8f7a45"/>`);
function table(x, w, y = 610, { cloth = false } = {}) {
  let s = `<path d="M-12 0h${w + 24}l-8 18H-4Z" fill="${C.woodL}"/><rect x="-4" y="18" width="${w + 8}" height="20" fill="${C.woodD}"/>`;
  [14, w - 30].forEach((lx) => { s += `<path d="M${lx} 38h16v${720 - y - 38}h-16Z" fill="${C.woodD}"/><ellipse cx="${lx + 8}" cy="70" rx="12" ry="6" fill="${C.wood}"/>`; });
  if (cloth) s += `<path d="M-20 -2h${w + 40}l14 ${722 - y}H-34Z" fill="#c9cbc2"/><path d="M${w * 0.2} 4q-8 60-20 ${716 - y}M${w * 0.5} 4v${716 - y}M${w * 0.8} 4q8 60 20 ${716 - y}" stroke="#868a82" stroke-opacity=".5" stroke-width="3" fill="none"/>`;
  return g(x, y, s);
}
const chair = (x, y = 720) => g(x, y, `<path d="M-34 -230h10v230h-10zM24 -230h10v230h-10z" fill="${C.woodD}"/><path d="M-30 -220h60v14h-60zM-30 -180h60v8h-60zM-12 -206h24v80h-24z" fill="${C.wood}"/><path d="M-40 -126h80v14h-80z" fill="${C.woodL}"/>`);
const bench = (x, w) => g(x, 520, `<rect x="0" y="0" width="${w}" height="110" fill="${C.wood}"/>${Array.from({ length: Math.floor(w / 70) }, (_, i) => `<ellipse cx="${40 + i * 70}" cy="54" rx="22" ry="38" fill="${C.woodD}"/>`).join("")}<rect x="-16" y="104" width="${w + 32}" height="22" fill="${C.woodL}"/><rect x="-16" y="-10" width="18" height="210" fill="${C.woodD}"/><rect x="${w - 2}" y="-10" width="18" height="210" fill="${C.woodD}"/><rect x="10" y="126" width="14" height="74" fill="${C.woodD}"/><rect x="${w - 24}" y="126" width="14" height="74" fill="${C.woodD}"/>`);
const fan = (x) => g(x, 720, `<path d="M-4 0v-170h8V0Z" fill="#1d2320"/><ellipse cx="0" cy="0" rx="40" ry="8" fill="#1d2320"/><circle cx="0" cy="-210" r="54" fill="#1b211f" stroke="#59625c" stroke-width="3"/><path d="M-54 -210h108M0 -264v108M-38 -248l76 76M38 -248l-76 76" stroke="#59625c" stroke-width="1.5"/><circle cx="0" cy="-210" r="12" fill="#59625c"/>`);
function desk(x, { lamp = true, props = "" } = {}) {
  let s = `<path d="M-10 -14h480l-10 16H0Z" fill="#6a5944"/><rect x="0" y="2" width="460" height="24" fill="${C.woodD}"/><rect x="0" y="26" width="150" height="94" fill="${C.wood}"/><rect x="310" y="26" width="150" height="94" fill="${C.wood}"/><path d="M0 72h150M310 72h150" stroke="#160f0b" stroke-width="4"/><rect x="62" y="44" width="26" height="6" fill="#8f7a45"/><rect x="372" y="44" width="26" height="6" fill="#8f7a45"/>`;
  if (lamp) s += `<ellipse cx="400" cy="-110" rx="260" ry="200" fill="url(#warmG)"/><path d="M394 -14v-90l-30-24" stroke="#232825" stroke-width="7" fill="none"/><path d="M330 -150l70-10 4 40-74 0Z" fill="#33433a"/><ellipse cx="366" cy="-120" rx="40" ry="8" fill="#f2d48c"/><ellipse cx="400" cy="-14" rx="40" ry="7" fill="#232825"/>`;
  return g(x, 600, s + props);
}
const papers = (x, y, n = 3) => g(x, y, Array.from({ length: n }, (_, i) => `<path d="M${i * 8} ${-i * 3}l90 -4 6 16-92 6Z" fill="${i % 2 ? "#cfc7b0" : "#bdb59d"}"/>`).join(""));
const stack = (x, y) => g(x, y, Array.from({ length: 6 }, (_, i) => `<path d="M${(i % 2) * 6} ${-i * 7}h96l4 7h-100Z" fill="${i % 2 ? "#d0c8b2" : "#a79f87"}"/>`).join("") + `<path d="M0 -42h106" stroke="${C.red}" stroke-width="3"/>`);
const envelope = (x, y, s = 1, r = 0) => g(x, y, `<rect x="-36" y="-22" width="72" height="44" fill="#cfc4a6"/><path d="M-36 -22l36 26 36-26" fill="none" stroke="#7d735c" stroke-width="2"/><circle cx="20" cy="10" r="7" fill="none" stroke="#9b3127" stroke-width="2"/>`, ` rotate(${r}) scale(${s})`);
const bed = (x, w, net = false) => g(x, 560, `<rect x="0" y="40" width="${w}" height="70" fill="${C.wood}"/><rect x="8" y="10" width="${w - 16}" height="36" fill="#a9b0aa"/><rect x="${w - 120}" y="0" width="100" height="26" rx="10" fill="#c3c9c3"/><rect x="-8" y="-80" width="20" height="240" fill="${C.woodD}"/><rect x="${w - 12}" y="-80" width="20" height="240" fill="${C.woodD}"/><rect x="10" y="110" width="16" height="50" fill="${C.woodD}"/>${net ? `<rect x="-12" y="-390" width="${w + 24}" height="440" fill="#cbd4cf" opacity=".07"/><rect x="-12" y="-390" width="${w + 24}" height="440" fill="url(#net)"/><path d="M-12 -390h${w + 24}" stroke="#cbd4cf" stroke-opacity=".35" stroke-width="3"/><path d="M${w * 0.3} -390q-20 220 0 440M${w * 0.7} -390q20 220 0 440" stroke="#cbd4cf" stroke-opacity=".12" stroke-width="10" fill="none"/>` : ""}`);
const cradle = (x, y = 720) => g(x, y, `<path d="M-90 -8q90 24 180 0" stroke="${C.woodD}" stroke-width="10" fill="none"/><path d="M-70 -10l20-60M70 -10l-20-60" stroke="${C.woodD}" stroke-width="10"/><path d="M-100 -150q100 40 200 0l-20 84h-160Z" fill="#7a6a49"/><path d="M-96 -150q96 30 192 0" stroke="#a08d62" stroke-width="5" fill="none"/><path d="M-90 -120q90 30 180 0M-84 -96q84 26 168 0" stroke="#5a4d34" stroke-width="3" fill="none"/><ellipse cx="-14" cy="-160" rx="24" ry="20" fill="${C.skin}"/><path d="M-38 -160q24-28 48 0" fill="#b8bfba"/><path d="M-60 -150q60-30 120 0" fill="#cfd5d0"/>`);
const piano = (x) => g(x, 450, `<rect x="0" y="0" width="330" height="270" fill="#141816"/><rect x="0" y="0" width="330" height="20" fill="#232926"/><rect x="40" y="40" width="250" height="70" fill="#1d2320"/><rect x="120" y="54" width="90" height="46" fill="#c7c2ad" transform="rotate(-4 165 77)"/><path d="M130 66h70M130 76h70M130 86h60" stroke="#6b675a" stroke-width="2"/><rect x="-10" y="130" width="350" height="40" fill="#0f1211"/><rect x="6" y="136" width="318" height="16" fill="#d2d0c4"/><path d="M${Array.from({ length: 26 }, (_, i) => `${18 + i * 12} 136v10`).join("M")}" stroke="#121412" stroke-width="5"/><rect x="20" y="170" width="20" height="100" fill="#0c0f0e"/><rect x="290" y="170" width="20" height="100" fill="#0c0f0e"/><path d="M20 30v-60m-12 0h24" stroke="#8f7a45" stroke-width="3"/><path d="M310 30v-60m-12 0h24" stroke="#8f7a45" stroke-width="3"/>`);
const radio = (x, y) => g(x, y, `<rect x="-60" y="-56" width="120" height="58" rx="12" fill="#4a463c" stroke="#121412" stroke-width="4"/><rect x="-48" y="-46" width="58" height="38" rx="4" fill="#1e211d"/><path d="M-42 -40v26m8-26v26m8-26v26m8-26v26m8-26v26m8-26v26" stroke="#7a7464" stroke-width="2"/><circle cx="32" cy="-36" r="8" fill="#a79a7a"/><circle cx="32" cy="-14" r="6" fill="#857a62"/>`);
const basinFire = (x) => g(x, 724, `<ellipse cx="0" cy="-80" rx="190" ry="150" fill="url(#fireG)"/><path d="M-70 -40h140l-14 40h-112Z" fill="#4c4f4a"/><ellipse cx="0" cy="-40" rx="70" ry="10" fill="#2a2c29"/><path d="M-40 -44q10-60 30-30 6-50 26-6 14-30 24 10" fill="#e0893c"/><path d="M-20 -44q8-34 20-14 10-26 18 8" fill="#f3c66d"/><path d="M-50 -44l20-14 40 8M10 -46l30-10 20 8" stroke="#bdb39b" stroke-width="5"/>`);
const suitcase = (x, y) => g(x, y, `<path d="M0 0h220v-14l-10-90h-200L0 -14Z" fill="#3e3424"/><path d="M10 -104l20-70h160l20 70Z" fill="#2b241a"/><rect x="14" y="-30" width="192" height="26" fill="#a9ae9f"/><rect x="24" y="-52" width="120" height="24" fill="#c4c8bc"/><rect x="150" y="-60" width="50" height="34" fill="#4a5149"/><path d="M90 0v-8h40v8" stroke="#8f7a45" stroke-width="4" fill="none"/>`);
const bible = (x, y, open = true) => g(x, y, open ? `<path d="M-60 0q30-12 60 0q30-12 60 0l-4-12q-28-10-56 2-28-12-56-2Z" fill="#d2cbb4"/><path d="M-60 0q30-12 60 0q30-12 60 0v6q-30-10-60 0-30-10-60 0Z" fill="#2f241b"/><path d="M0 -4v8" stroke="#6a5f4a" stroke-width="2"/>` : `<rect x="-40" y="-16" width="80" height="16" fill="#2f241b"/><path d="M-8 -14v12M-14 -9h12" stroke="#a08d62" stroke-width="2"/>`);
const flowers = (x, y) => g(x, y, `<path d="M-18 0h36l-6 -60h-24Z" fill="#59605a"/><g fill="#e2e2d8">${[[-26, -96], [0, -112], [24, -98], [-12, -80], [14, -78], [-34, -70], [32, -72]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="14"/>`).join("")}</g><path d="M0 -60v-40M-10 -60l-16-30M10 -60l14-30" stroke="#435440" stroke-width="3"/>`);
const candle = (x, y) => g(x, y, `<ellipse cx="0" cy="-90" rx="60" ry="80" fill="url(#warmG)"/><rect x="-8" y="-70" width="16" height="70" fill="#d8d3c3"/><path d="M0 -70q-9-16 0-30 9 14 0 30" fill="#f3cd72"/><rect x="-18" y="-4" width="36" height="8" fill="#8f7a45"/>`);
const fruit = (x, y) => g(x, y, `<ellipse cx="0" cy="0" rx="56" ry="8" fill="#6e6a5e"/><circle cx="-22" cy="-14" r="14" fill="#9c8a56"/><circle cx="2" cy="-18" r="15" fill="#a99460"/><circle cx="24" cy="-12" r="13" fill="#8a7a4c"/>`);

/* ---------- 人物（蒼白紙偶） ---------- */
function head({ bowed = false, hair = "bob", glasses = false, hat = false, shadow = false } = {}) {
  const hy = bowed ? -300 : -312;
  let s = `<rect x="-6" y="-292" width="12" height="18" fill="${C.skinD}"/><ellipse cx="0" cy="${hy}" rx="19" ry="23" fill="${shadow ? "#2b3230" : C.skin}"/>`;
  if (!bowed && !shadow) s += `<path d="M-10 ${hy - 1}h6M4 ${hy - 1}h6" stroke="#2c3431" stroke-width="2.4"/><path d="M-4 ${hy + 12}h8" stroke="#6d7671" stroke-width="2"/>`;
  if (glasses && !bowed) s += `<circle cx="-7" cy="${hy - 1}" r="6" fill="none" stroke="#111" stroke-width="1.6"/><circle cx="7" cy="${hy - 1}" r="6" fill="none" stroke="#111" stroke-width="1.6"/>`;
  if (hair === "bob") s += `<path d="M-22 ${hy + 4}C-26 ${hy - 34} 26 ${hy - 36} 22 ${hy + 4}L24 ${hy + 22}C16 ${hy + 26} 18 ${hy + 10} 15 ${hy - 2}C10 ${hy - 16}-10 ${hy - 16}-15 ${hy - 2}C-18 ${hy + 10}-16 ${hy + 26}-24 ${hy + 22}Z" fill="${C.hair}"/>`;
  if (hair === "bob" && bowed) s += `<path d="M-19 ${hy - 4}q19-14 38 0v12h-38Z" fill="${C.hair}"/>`;
  if (hair === "short") s += `<path d="M-20 ${hy - 4}C-22 ${hy - 32} 22 ${hy - 32} 20 ${hy - 4}C16 ${hy - 16}-16 ${hy - 16}-20 ${hy - 4}Z" fill="${C.hair}"/>`;
  if (hair === "thin") s += `<path d="M-20 ${hy - 2}C-20 ${hy - 26}-8 ${hy - 28} 0 ${hy - 26}C-10 ${hy - 20}-16 ${hy - 14}-20 ${hy - 2}Z" fill="#59605c"/>`;
  if (hat) s += `<ellipse cx="0" cy="${hy - 16}" rx="36" ry="7" fill="#0c0f0e"/><path d="M-22 ${hy - 16}q-2-30 22-30t22 30Z" fill="#141917"/><path d="M-22 ${hy - 22}h44" stroke="#3a3f3c" stroke-width="4"/>`;
  return s;
}

// pose: stand | sit | kneel；hands: hang | clasp | face | paper | baby | out
function woman(x, y = 760, { pose = "stand", bowed = false, hands = "hang", top = C.white, skirt = C.dark, shawl = false, s = 1 } = {}) {
  const sit = pose === "sit";
  const lift = sit ? 74 : 0;
  let low = sit
    ? `<path d="M-16 -8v-100h12v100zM4 -8v-100h12v100z" fill="${C.skin}"/><path d="M-20 0h16v-8h-16zM4 0h16v-8H4z" fill="#090b0a"/><path d="M-40 -104h80l-6-34h-68Z" fill="${skirt}"/>`
    : `<path d="M-19 -8v-104h12v104zM7 -8v-104h12v104z" fill="${C.skin}"/><path d="M-22 0h16v-8h-16zM6 0h16v-8H6z" fill="#090b0a"/><path d="M-40 -104L-26 -196H26L40 -104Z" fill="${skirt}"/><path d="M-14 -190l-8 84M12 -190l8 84" stroke="#000" stroke-opacity=".25" stroke-width="3"/>`;
  let up = `<path d="M-26 -194C-30 -230-32 -262-22 -272L-8 -278H8L22 -272C32 -262 30 -230 26 -194Z" fill="${top}"/><path d="M8 -278L22 -272C32 -262 30 -230 26 -194H10Z" fill="#000" opacity=".14"/><path d="M-8 -278L0 -264 8 -278" fill="none" stroke="${C.whiteD}" stroke-width="2"/>`;
  const arm = (d, c = top) => `<path d="${d}" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  const hand = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="7" fill="${C.skin}"/>`;
  if (hands === "hang") up += arm("M-24 -266C-36 -240-38 -212-34 -180") + arm("M24 -266C36 -240 38 -212 34 -180") + hand(-34, -174) + hand(34, -174);
  if (hands === "clasp") up += arm("M-24 -266C-38 -236-26 -214-6 -214") + arm("M24 -266C38 -236 26 -214 6 -214") + `<ellipse cx="0" cy="-216" rx="12" ry="10" fill="${C.skin}"/>`;
  if (hands === "paper") up += arm("M-24 -266C-40 -236-44 -230-56 -226") + arm("M24 -266C40 -236 44 -230 56 -226") + hand(-58, -226) + hand(58, -226);
  if (hands === "baby") up += `<path d="M-38 -236q38-26 76 0q4 30-38 40-42-10-38-40Z" fill="#d5dad5"/><ellipse cx="-14" cy="-238" rx="14" ry="12" fill="${C.skin}"/>` + arm("M-24 -266C-40 -236-20 -206 20 -214") + arm("M24 -266C38 -246 34 -228 24 -222");
  if (hands === "out") up += arm("M-24 -266C-36 -240-38 -212-34 -180") + hand(-34, -174) + arm("M24 -266C40 -246 56 -236 76 -232") + hand(80, -232);
  if (hands === "face") up += arm("M-24 -266C-40 -240-24 -300-12 -300") + arm("M24 -266C40 -240 24 -300 12 -300");
  if (shawl) up += `<path d="M-30 -270q30 30 60 0l6 60q-36 20-72 0Z" fill="#4e5a52"/>`;
  const headPart = head({ bowed: bowed || hands === "face", hair: "bob" });
  const handsFront = hands === "face" ? `<ellipse cx="-10" cy="-298" rx="9" ry="12" fill="${C.skin}"/><ellipse cx="10" cy="-298" rx="9" ry="12" fill="${C.skin}"/>` : "";
  const upper = `<g transform="translate(0 ${lift})">${up}${headPart}${handsFront}</g>`;
  return g(x, y, low + upper, ` scale(${s})`);
}

function man(x, y = 760, { pose = "stand", bowed = false, hands = "hang", shirt = C.white, pants = "#222826", suit = false, glasses = false, hat = false, coat = false, hair = "short", s = 1, faceShadow = false } = {}) {
  const sit = pose === "sit";
  const lift = sit ? 80 : 0;
  let low = sit
    ? `<path d="M-22 -8v-104h16v104zM6 -8v-104h16v104z" fill="${pants}"/><path d="M-24 0h18v-8h-18zM6 0h18v-8H6z" fill="#090b0a"/><path d="M-36 -104h72l-4 -40h-64Z" fill="${pants}"/>`
    : `<path d="M-22 -6L-20 -150H-2L-4 -6ZM4 -6L2 -150H20L22 -6Z" fill="${pants}"/><path d="M-26 0h22v-8h-22zM4 0h22v-8H4z" fill="#090b0a"/>`;
  const body = `<path d="M-30 -148C-34 -200-36 -250-26 -280L-10 -288H10L26 -280C36 -250 34 -200 30 -148Z" fill="${shirt}"/><path d="M10 -288L26 -280C36 -250 34 -200 30 -148H12Z" fill="#000" opacity=".15"/>`;
  let up = body;
  const jacket = coat ? "#141917" : "#252b29";
  if (suit || coat) up += `<path d="M-32 -148C-36 -200-38 -250-28 -282L-10 -290L0 -240L10 -290L28 -282C38 -250 36 -200 32 -148Z" fill="${jacket}"/>`;
  if (coat) up += `<path d="M-34 -150L-40 -40H40L34 -150Z" fill="${jacket}"/><path d="M-22 -300L-26 -276H26L22 -300Z" fill="${jacket}"/>`;
  const sleeve = suit || coat ? jacket : shirt;
  const arm = (d) => `<path d="${d}" stroke="${sleeve}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  const hand = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="8" fill="${C.skin}"/>`;
  if (hands === "hang") up += arm("M-28 -272C-40 -240-42 -200-38 -160") + arm("M28 -272C40 -240 42 -200 38 -160") + hand(-38, -154) + hand(38, -154);
  if (hands === "clasp") up += arm("M-28 -272C-42 -236-28 -210-6 -212") + arm("M28 -272C42 -236 28 -210 6 -212") + `<ellipse cx="0" cy="-214" rx="13" ry="10" fill="${C.skin}"/>`;
  if (hands === "out") up += arm("M-28 -272C-40 -240-42 -200-38 -160") + hand(-38, -154) + arm("M28 -272C46 -250 -10 -220 -40 -214") + hand(-44, -214);
  if (hands === "paper") up += arm("M28 -272C40 -240 42 -200 30 -190") + arm("M-28 -272C-40 -240-42 -200-30 -190") + `<path d="M-30 -230h60l6 50h-70Z" fill="#bbb39b"/>` + hand(-30, -196) + hand(30, -196);
  if (hands === "face") up += arm("M-28 -272C-46 -240-26 -296-12 -300") + arm("M28 -272C46 -240 26 -296 12 -300");
  if (hands === "pockets") up += arm("M-28 -272C-38 -240-36 -200-22 -170") + arm("M28 -272C38 -240 36 -200 22 -170");
  let h = head({ bowed: bowed || hands === "face", hair, glasses, hat, shadow: faceShadow });
  if (hands === "face") h += `<ellipse cx="-10" cy="-296" rx="10" ry="13" fill="${C.skin}"/><ellipse cx="10" cy="-296" rx="10" ry="13" fill="${C.skin}"/>`;
  if (coat) h += `<path d="M-24 -292q24-10 48 0v-16q-24 6-48 0Z" fill="${jacket}"/>`;
  return g(x, y, low + `<g transform="translate(0 ${lift})">${up}${h}</g>`, ` scale(${s})`);
}
const shade = (x, y = 760, s = 1) => g(x, y, `<path d="M-30 0L-28 -150C-36 -200-36 -260-24 -284H24C36 -260 36 -200 28 -150L30 0Z" fill="#0c100f"/><ellipse cx="0" cy="-312" rx="20" ry="24" fill="#0c100f"/>`, ` scale(${s})`);

/* ---------- 組場景 ---------- */
const SCENES = {};
const SCENE_POS = {};
const WINDOWS = {};
function scene(key, label, build, pos = {}) {
  LAST_WINDOW = null;
  SCENES[key] = { label, art: DEFS + build() };
  SCENE_POS[key] = pos;
  if (LAST_WINDOW) WINDOWS[key] = LAST_WINDOW;
}
const pct = (x, y) => [+(x / 16).toFixed(1), +(y / 9).toFixed(1)];

// 1. 銀行大廳：婚禮、鋼琴、櫃檯、收音機、保密防諜
scene("bank", "臺南・銀行大廳", () =>
  room({ wall: "plaster", lamps: [520, 1200] }) +
  windowEl(110, 150, 240, 400, { rain: true, curtain: false }) +
  `<rect x="390" y="70" width="80" height="650" fill="#4a554e"/><rect x="380" y="70" width="100" height="24" fill="#59655c"/><rect x="380" y="690" width="100" height="30" fill="#33403a"/>` +
  g(430, 190, `<rect x="-30" y="0" width="60" height="200" fill="#b5ad97"/><rect x="-25" y="5" width="50" height="190" fill="none" stroke="${C.red}" stroke-width="3"/>${[..."保密防諜"].map((ch, i) => `<text x="0" y="${40 + i * 44}" text-anchor="middle" font-size="32" fill="${C.red}" font-family="serif">${ch}</text>`).join("")}`) +
  g(700, 250, `<circle r="70" fill="#8e2c22"/><text y="26" text-anchor="middle" font-size="80" fill="#d9c58a" font-family="serif">囍</text>`) +
  piano(560) + `<rect x="915" y="640" width="50" height="80" fill="${C.woodD}"/>` + flowers(940, 640) +
  woman(520, 760, { hands: "hang" }) +
  `<rect x="990" y="70" width="80" height="650" fill="#4a554e"/><rect x="980" y="70" width="100" height="24" fill="#59655c"/>` +
  g(1100, 360, `<rect width="440" height="200" fill="#1b211e"/>${Array.from({ length: 22 }, (_, i) => `<path d="M${10 + i * 20} 0v200" stroke="#8f7a45" stroke-width="4"/>`).join("")}<rect y="0" width="440" height="14" fill="#8f7a45"/>`) +
  `<path d="M1090 560h460v14h-460Z" fill="${C.woodL}"/><rect x="1100" y="574" width="440" height="146" fill="${C.wood}"/><path d="M1100 646h440" stroke="${C.woodD}" stroke-width="6"/>` +
  radio(1330, 560) + shade(1180, 780, 1) + shade(1260, 790, 1.05) + shade(1470, 785, 1) +
  grade(),
  { piano: pct(725, 560), radio: pct(1330, 530), poster: pct(430, 300) }
);

// 2. 書桌（夜）：寫第十九封信
const deskRoom = ({ day = false, figure, props = "", rain = !day, star = false }) =>
  room({ wall: "wood", lamps: [800], lampOn: day }) +
  wardrobe(90) + calendar(420, 220) + clock(1500 - 20, 200) +
  windowEl(1110, 170, 320, 300, { day, rain, moon: !day && !rain, star }) +
  chair(760, 760) + figure + desk(540, { lamp: !day, props }) + grade(day ? "#24423a" : "#0f3a33", day ? 0.1 : 0.18);

scene("desk", "臺南・家中書桌", () =>
  deskRoom({ figure: woman(770, 760, { pose: "sit", bowed: true, hands: "clasp" }), props: papers(70, -16, 4) + envelope(240, -26, 0.9, -6) }),
  { letter19: pct(700, 585) }
);
scene("letter", "臺南・九月來信", () =>
  deskRoom({ day: true, figure: woman(770, 760, { pose: "sit", hands: "paper" }), props: envelope(120, -24, 0.9, 4) + papers(240, -16, 2) }),
  { writtenLetter: pct(670, 580) }
);
scene("archive", "臺南・家中", () =>
  deskRoom({ figure: woman(770, 760, { pose: "sit", bowed: true, hands: "clasp" }), props: stack(40, -14) + stack(160, -14) + papers(270, -16, 3) + g(300, -80, `<g transform="rotate(-4)"><image href="images/notebook.gif" x="0" y="0" width="44" height="66" style="filter:grayscale(.3)"/></g>`) }),
  { letterBundle: pct(640, 560), notebook: pct(865, 540) }
);

// 3. 客廳禱告
const parlorBase = (extra = "") => room({ wall: "wood", lamps: [820] }) + cabinet(90) + cross(820, 230) + scroll(640, 140, "以馬內利") + clock(1010, 150) + windowEl(1180, 200, 280, 270, { moon: true }) + extra;
scene("prayer", "臺南・客廳", () =>
  parlorBase() +
  woman(640, 760, { pose: "sit", bowed: true, hands: "clasp", top: "#b8bfb9", skirt: "#252b29" }) +
  woman(820, 760, { pose: "sit", bowed: true, hands: "clasp" }) +
  man(1000, 760, { pose: "sit", bowed: true, hands: "clasp", glasses: true, hair: "thin" }) +
  table(560, 540) + bible(820, 616) +
  g(460, 720, `<rect x="0" y="-70" width="70" height="70" fill="${C.woodD}"/><path d="M-4 -70h78l-4 -8h-70Z" fill="${C.woodL}"/><path d="M6 -84l60 -4 4 10-62 4Z" fill="#b4ad97"/><path d="M14 -82h40" stroke="#5c574a" stroke-width="2"/>`) +
  fan(1520) + grade(),
  { arrestNews: pct(495, 640), bible: pct(820, 600) }
);

// 4. 燒信
scene("parlor", "臺南・家中", () =>
  parlorBase() + chair(1040, 760) +
  man(1040, 760, { pose: "sit", hands: "face", glasses: true, hair: "thin" }) +
  woman(740, 760, { hands: "hang" }) + basinFire(890) + grade("#2a1a10", 0.12),
  { burned: pct(890, 690) }
);

// 5. 銀行門口・亭仔腳
scene("arcade", "臺南・銀行門口", () =>
  `<rect width="1600" height="900" fill="#0b0f0e"/><rect x="0" y="60" width="1600" height="660" fill="url(#plasterWall)"/><rect x="0" y="60" width="1600" height="660" fill="url(#stain)"/>` +
  g(800, 160, `<rect x="-130" y="0" width="260" height="54" fill="#2a2a22"/><text y="40" text-anchor="middle" font-size="36" fill="#c5bb9b" font-family="serif" letter-spacing="14">銀　行</text>`) +
  `<rect x="640" y="250" width="320" height="470" fill="${C.woodD}"/><rect x="656" y="266" width="140" height="454" fill="${C.wood}"/><rect x="804" y="266" width="140" height="454" fill="${C.wood}"/><path d="M676 300h100v160H676ZM824 300h100v160H824ZM676 500h100v180H676ZM824 500h100v180H824Z" fill="none" stroke="${C.woodD}" stroke-width="6"/>` +
  windowEl(1060, 300, 210, 260, { bars: true, curtain: false }) + windowEl(330, 300, 210, 260, { bars: true, curtain: false }) +
  `<path d="M0 720h1600v180H0Z" fill="url(#floorG)"/><rect x="0" y="720" width="1600" height="180" fill="url(#tiles)" opacity=".6"/>` +
  `<rect width="1600" height="60" fill="#0b0f0d"/><path d="M0 60h1600" stroke="#4a5248" stroke-width="10"/>` +
  woman(700, 770, { hands: "hang" }) + man(930, 770, { suit: true, hands: "out" }) + envelope(886, 556, 0.7, -8) +
  `<rect x="90" y="60" width="110" height="840" fill="#2d3631"/><rect x="80" y="60" width="130" height="30" fill="#3d4740"/><rect x="1400" y="60" width="110" height="840" fill="#2d3631"/><rect x="1390" y="60" width="130" height="30" fill="#3d4740"/>` +
  grade(),
  { returned: pct(886, 540), burned: pct(886, 540) }
);
// 讓窗戶彩蛋用右邊的鐵窗
WINDOWS.arcade = [1072, 312, 186, 236];

// 6. 謝先生來訪
scene("visit", "臺南・家中", () =>
  room({ wall: "wood", lamps: [800], lampOn: false }) +
  windowEl(130, 200, 280, 250, { day: true }) + calendar(540, 220) + clock(1000, 150) + cabinet(1200, { cloth: true }) +
  bench(320, 420) + man(520, 760, { pose: "sit", suit: true, hands: "clasp", glasses: true }) +
  g(800, 720, `<path d="M0 -70h220l-10 12H10Z" fill="${C.woodL}"/><rect x="20" y="-58" width="14" height="58" fill="${C.woodD}"/><rect x="186" y="-58" width="14" height="58" fill="${C.woodD}"/>`) +
  g(890, 650, `<path d="M-34 0h68l-6-40h-56Z" fill="#4a3b29"/><path d="M-28 -40q28-20 56 0" fill="none" stroke="#2c2218" stroke-width="5"/><rect x="-6" y="-28" width="12" height="10" fill="#8f7a45"/>`) +
  chair(1080, 760) + woman(1080, 760, { pose: "sit", hands: "clasp", shawl: true }) +
  grade("#24423a", 0.12),
  { satchel: pct(890, 625) }
);

// 7. 鳳山：路旁禱告（不是教堂）
scene("fengshan", "鳳山・路旁", () =>
  `<rect width="1600" height="900" fill="url(#skyDawn)"/><path d="M0 420q260-70 520-30t520-40 560 20v140H0Z" fill="#3d4a45"/>` +
  Array.from({ length: 7 }, (_, i) => g(40 + i * 230, 470, `<path d="M0 0l100-52 100 52Z" fill="#1d2523"/><rect x="14" y="0" width="172" height="80" fill="#2a3330"/><rect x="40" y="22" width="34" height="30" fill="#a69d78" opacity="${i % 3 ? 0.15 : 0.45}"/><rect x="120" y="22" width="34" height="30" fill="#151b19"/>`)).join("") +
  `<path d="M0 550h1600v350H0Z" fill="#1d2421"/><path d="M700 550h200l520 350H180Z" fill="#33403a"/><path d="M800 560v20m0 30v34m0 46v50m0 60v70" stroke="#7d8a82" stroke-opacity=".4" stroke-width="8"/>` +
  `<path d="M1220 560V170m-60 34h120m-100 30h80" stroke="#141a17" stroke-width="12"/><path d="M0 200q600 70 1220 0m0 30q200-20 380 10" stroke="#141a17" stroke-width="3" fill="none"/>` +
  `<path d="M260 640V300" stroke="#0e1211" stroke-width="40"/><path d="M260 420l-80-80m80 30l100-90" stroke="#0e1211" stroke-width="16"/><path d="M40 330q40-200 230-200t260 180q-60 120-250 110T40 330Z" fill="#111715"/><path d="M200 300v300m40-260v260m60-270v220" stroke="#111715" stroke-width="3"/>` +
  g(880, 770, `<path d="M-60 0h120l6 -14H-60Z" fill="#0c100f" opacity=".5"/><path d="M-40 -6q-6-60 10-96l40 -12q20 40 4 108Z" fill="#232a28"/><path d="M-30 -100q-10-80 20-120l44 4q18 50-4 116Z" fill="${C.white}"/><path d="M10 -210q30 20 44 70" stroke="${C.white}" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="-238" rx="19" ry="22" fill="${C.skin}" transform="rotate(28 30 -238)"/><path d="M14 -256q16-14 34 2" stroke="#59605c" stroke-width="6" fill="none"/><path d="M36 -150h44l-4 26h-44Z" fill="#2f241b"/><circle cx="58" cy="-140" r="8" fill="${C.skin}"/>`) +
  `<rect width="1600" height="900" fill="#c7d0cb" opacity=".06"/>` + grade("#1d3a36", 0.14),
  { bible: pct(935, 630) }
);

// 8. 光兒：蚊帳與搖籃
scene("nursery", "臺南・家中臥房", () =>
  room({ wall: "plaster", lamps: [760] }) + windowEl(140, 200, 260, 260, { moon: true }) + calendar(500, 230) +
  bed(920, 520, true) + woman(470, 760, { bowed: true, hands: "clasp" }) + cradle(680) + grade(),
  { cradle: pct(680, 600), household: pct(542, 300) }
);

// 9. 照相館
scene("photograph", "臺南・照相館", () =>
  room({ wall: "plaster", lamps: [500, 1100] }) +
  `<path d="M300 90h960v630H300Z" fill="#59665f"/><path d="M300 90h960v24H300Z" fill="#2a3330"/><g fill="#6e7b73"><rect x="380" y="180" width="60" height="460"/><rect x="1120" y="180" width="60" height="460"/></g><path d="M440 180q170 120 340 0t340 0v60q-170 110-340 0t-340 0Z" fill="#48544d"/><path d="M500 640q300-140 620 0Z" fill="#4c5a52"/>` +
  `<path d="M300 720q480-40 960 0" stroke="#3a4640" stroke-width="10" fill="none"/>` +
  chair(780, 760) + woman(780, 760, { pose: "sit", hands: "baby", top: "#b9c0ba", skirt: "#2a302d" }) +
  g(1360, 760, `<path d="M0 0l-50-260M0 0l0-262M0 0l50-260" stroke="#151a18" stroke-width="8"/><rect x="-70" y="-340" width="120" height="90" fill="#1a1f1d"/><path d="M-70 -330l-50 18v54l50 18Z" fill="#2c332f"/><circle cx="-124" cy="-286" r="18" fill="#0e1211" stroke="#59625c" stroke-width="4"/><path d="M50 -344q40 70 10 160" fill="#0d1110"/>`) +
  g(160, 760, `<path d="M0 0v-380" stroke="#151a18" stroke-width="8"/><path d="M-90 -430q90-90 180 0Z" fill="#c9cfca" opacity=".55"/><ellipse cx="0" cy="-400" rx="160" ry="120" fill="url(#lampG)"/>`) +
  grade("#24423a", 0.12),
  { photo: pct(770, 572) }
);

// 10. 入冬：寄去的衣物
scene("winter", "臺南・入冬以後", () =>
  room({ wall: "wood", lamps: [760], lampOn: false }) + wardrobe(90, true) + clock(560, 160) +
  windowEl(1150, 190, 280, 280, { star: true, moon: true }) +
  bed(560, 500) + woman(800, 760, { pose: "sit", bowed: true, hands: "clasp" }) +
  g(640, 574, `<rect x="0" y="-16" width="110" height="16" fill="#7c8780"/><rect x="6" y="-30" width="100" height="14" fill="#9aa49f"/><rect x="2" y="-44" width="104" height="14" fill="#6b746f"/>`) +
  `<ellipse cx="800" cy="400" rx="520" ry="380" fill="url(#lampG)" opacity=".55"/>` + grade("#0e2c3a", 0.2),
  {}
);

// 11. 家門口：敲門
const frontdoor = (visitor) =>
  room({ wall: "plaster", lamps: [1100] }) + calendar(300, 230) +
  `<rect x="620" y="200" width="340" height="520" fill="${C.woodD}"/><rect x="640" y="220" width="300" height="500" fill="url(#doorLight)"/><path d="M640 220h300v500H640Z" fill="#dfe6df" opacity=".08"/><path d="M640 220l-110 30v470l110 0Z" fill="${C.wood}"/><path d="M560 330h40v100h-40ZM560 480h40v140h-40Z" fill="none" stroke="${C.woodD}" stroke-width="5"/>` +
  `<path d="M640 720h300l120 180H520Z" fill="#9aa49f" opacity=".1"/>` + visitor +
  g(300, 720, `<rect x="0" y="-100" width="160" height="100" fill="${C.wood}"/><path d="M0 -50h160" stroke="${C.woodD}" stroke-width="4"/><path d="M190 0v-120" stroke="#141a17" stroke-width="40"/><path d="M178 -120l12-50 12 50Z" fill="#1d2523"/>`) +
  woman(1180, 770, { hands: "hang" }) + grade();
scene("frontdoorFriend", "臺南・家門口", () => frontdoor(man(790, 730, { suit: true, hands: "paper", s: 0.95 })), {});
scene("frontdoorStranger", "臺南・家門口", () => frontdoor(man(790, 730, { coat: true, hat: true, hands: "paper", faceShadow: true, s: 1 })), {});

// 12. 報紙
scene("newspaper", "臺南・家中", () =>
  room({ wall: "wood", lamps: [800] }) + scroll(300, 150, "以馬內利") + windowEl(1180, 200, 260, 260, {}) +
  g(380, 720, `<rect x="0" y="-110" width="120" height="110" fill="${C.woodD}"/><path d="M-6 -110h132l-4 -10H-2Z" fill="${C.woodL}"/>`) +
  g(420, 616, `<rect x="0" y="0" width="60" height="40" fill="#cfc6ae" transform="rotate(-8)"/>`) +
  woman(800, 780, { hands: "paper" }) +
  g(800, 552, `<path d="M-120 -10l240 -10 6 170-252 8Z" fill="#bdb6a1"/><path d="M0 -16v172" stroke="#8b8574" stroke-width="2"/><image href="images/execution-news.gif" x="-112" y="-12" width="228" height="164" preserveAspectRatio="xMidYMid meet" style="filter:grayscale(.6) contrast(1.1)"/>`) +
  `<circle cx="742" cy="546" r="9" fill="${C.skin}"/><circle cx="858" cy="546" r="9" fill="${C.skin}"/>` +
  grade("#2a0e0c", 0.14),
  { execNews: pct(840, 580), note: pct(450, 610) }
);

// 13. 遺物
scene("keepsake", "臺南・家中", () =>
  parlorBase() + table(520, 600) + suitcase(580, 610) +
  g(860, 600, `<rect x="0" y="-12" width="90" height="12" fill="#6b746f"/><rect x="6" y="-24" width="80" height="12" fill="#4a524d"/>`) +
  bible(1020, 608) + g(1040, 548, `<g transform="rotate(8)"><rect x="-26" y="-34" width="52" height="68" fill="#e3dccb"/><image href="images/wedding-full.jpg" x="-22" y="-30" width="44" height="58" preserveAspectRatio="xMidYMid slice" style="filter:grayscale(.5)"/></g>`) +
  g(536, 548, `<image href="images/notebook.gif" x="0" y="0" width="40" height="60" style="filter:grayscale(.3)"/>`) +
  g(866, 548, `<g transform="rotate(-6)"><rect x="-2" y="-2" width="74" height="54" fill="#cfc6ae"/><image href="images/idcard.jpg" x="0" y="0" width="70" height="50" preserveAspectRatio="xMidYMid slice"/></g>`) +
  man(1240, 760, { bowed: true, hands: "hang", glasses: true, hair: "thin" }) + grade(),
  { weddingPhoto: pct(1050, 505), idcard: pct(890, 540), letterBundle: pct(700, 570), document: pct(700, 465), notebook: pct(556, 520) }
);

// 14. 靈堂
scene("altar", "臺南・客廳靈堂", () =>
  room({ wall: "wood", lamps: [800], lampOn: false }) +
  cross(800, 150, 0.8) +
  g(730, 220, `<rect width="140" height="180" fill="#121614"/><rect x="12" y="12" width="116" height="156" fill="#8f938c"/><image href="images/portrait.jpg" x="12" y="12" width="116" height="156" preserveAspectRatio="xMidYMin slice" style="filter:grayscale(1) contrast(.9) brightness(.85)"/><path d="M-6 -4l76 44 76-44" fill="none" stroke="#050606" stroke-width="12"/><circle cx="70" cy="34" r="12" fill="#050606"/>`) +
  table(560, 480, 470, { cloth: true }) +
  candle(620, 468) + candle(980, 468) + flowers(690, 468) + flowers(910, 468) + fruit(800, 462) +
  cradle(330) + woman(1220, 770, { bowed: true, hands: "clasp", top: "#d8ddd8", skirt: "#101413" }) +
  `<ellipse cx="800" cy="360" rx="520" ry="360" fill="url(#warmG)" opacity=".5"/>` + grade("#0f2a26", 0.16),
  { altar: pct(800, 425), cradle: pct(330, 580) }
);

// 監視者剪影（畫在窗內，窗戶彩蛋）
function watcherSvg([x, y, w, h]) {
  const cx = x + w * 0.6, base = y + h;
  return `<g class="watcher"><clipPath id="wclip"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#wclip)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#050707" opacity=".35"/><path d="M${cx - 80} ${base}q4-90 80-96t80 96Z" fill="#030404"/><ellipse cx="${cx}" cy="${base - 132}" rx="32" ry="38" fill="#030404"/><path d="M${cx - 60} ${base - 154}h120l-10-14h-100Z" fill="#030404"/><path d="M${cx - 32} ${base - 168}q32-46 64 0Z" fill="#030404"/><circle class="watcher-eye" cx="${cx - 12}" cy="${base - 132}" r="3" fill="#e2dac2"/><circle class="watcher-eye" cx="${cx + 12}" cy="${base - 132}" r="3" fill="#e2dac2"/></g></g>`;
}

// 物件的「照片」：翻書時從書頁間滑出
const PHOTOS = {
  baby: `<svg viewBox="0 0 300 220"><rect width="300" height="220" fill="#d9d1bc"/><rect x="14" y="14" width="272" height="192" fill="#5f5a4e"/><rect x="22" y="22" width="256" height="176" fill="#8b8270"/><path d="M60 198q10-80 90-90t90 90Z" fill="#cfc4aa"/><ellipse cx="150" cy="96" rx="40" ry="44" fill="#c8bb9e"/><path d="M110 92q40-58 80 0q-10-40-40-42t-40 42Z" fill="#a69a7e"/><path d="M134 100q4 4 8 0m16 0q4 4 8 0" stroke="#5a5244" stroke-width="2" fill="none"/><path d="M142 118q8 6 16 0" stroke="#7d6c5a" stroke-width="2" fill="none"/></svg>`,
  wedding: `<svg viewBox="0 0 300 220"><rect width="300" height="220" fill="#d9d1bc"/><rect x="14" y="14" width="272" height="192" fill="#4f4b42"/><rect x="22" y="22" width="256" height="176" fill="#867d6b"/><path d="M60 198q6-70 40-84 30 12 34 84Z" fill="#e8e1cf"/><ellipse cx="98" cy="88" rx="20" ry="24" fill="#c5b89c"/><path d="M70 80q28-50 58 0l12 70q-40-30-80 0Z" fill="#efe9da" opacity=".75"/><path d="M164 198q4-74 40-84 34 10 38 84Z" fill="#2c2a26"/><ellipse cx="202" cy="86" rx="20" ry="24" fill="#c0b294"/><path d="M182 74q20-22 40 0" fill="#2a2824"/><path d="M196 118l6 30 6-30" fill="#d8d0bd"/></svg>`,
  altar: `<svg viewBox="0 0 300 220"><rect width="300" height="220" fill="#d9d1bc"/><rect x="14" y="14" width="272" height="192" fill="#3c3a35"/><rect x="22" y="22" width="256" height="176" fill="#5f5b51"/><rect x="122" y="40" width="56" height="70" fill="#1b1c1a"/><rect x="128" y="46" width="44" height="58" fill="#8a8274"/><ellipse cx="150" cy="70" rx="10" ry="13" fill="#4a4741"/><path d="M134 104q16-26 32 0Z" fill="#3e3c37"/><path d="M60 120h180l14 78H46Z" fill="#d8d3c5"/><path d="M90 120v-28m120 28v-28" stroke="#e0dbcd" stroke-width="7"/><circle cx="90" cy="88" r="4" fill="#f0c873"/><circle cx="210" cy="88" r="4" fill="#f0c873"/></svg>`,
  note: `<svg viewBox="0 0 300 160"><rect width="300" height="160" fill="#cfc6ae"/><text x="150" y="92" text-anchor="middle" font-size="28" fill="#2b2a26" font-family="'LXGW WenKai TC', serif">我馬上就回家了</text></svg>`
};

/**
 * Enchanted beasts deck: cards 121–138 (part A).
 * Original storybook scene illustrations drawn with the local illustration kit.
 * Each function composes a 600x800 portrait scene using only deterministic
 * vector primitives (no text, no external assets, no raster images).
 */
import {
  Scene,
  f,
  rng,
  pick,
  smoothPath,
  ridge,
  waveBand,
  sparkle,
  star5,
  dot,
  ellipse,
  starfield,
  cloud,
  cloudBank,
  crescent,
  heart,
  heartPathD,
  gull,
  birdSil,
  dust,
  pine,
  roundTree,
  leaf,
  grassTuft,
  flowerHead,
  wildflower,
  fish,
  note,
  clef,
  gear,
  foliageCluster,
  scatter,
  strokePath,
  lightShaft,
  rose,
  roseSmall,
  envelope,
  clockDial,
  cityRow,
  type Pt,
} from "./kit.ts";

/* ------------------------------------------------------------------ */
/* Local helpers                                                       */
/* ------------------------------------------------------------------ */

function poly(pts: Pt[], fill: string, extra = ""): string {
  return `<polygon points="${pts.map((p) => `${f(p[0])},${f(p[1])}`).join(" ")}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

function ln(x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 3, extra = ""): string {
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${stroke}" stroke-width="${f(sw)}" stroke-linecap="round"${extra ? " " + extra : ""}/>`;
}

/** Content closed eye (U-shaped arc). */
function eyeU(x: number, y: number, w: number, h: number, stroke = "#1c1838", sw = 3.6): string {
  return strokePath(`M${f(x - w)} ${f(y)} Q${f(x)} ${f(y + h)} ${f(x + w)} ${f(y)}`, stroke, sw);
}

/** Happy squeezed-shut eye (arch). */
function eyeA(x: number, y: number, w: number, h: number, stroke = "#1c1838", sw = 3.6): string {
  return strokePath(`M${f(x - w)} ${f(y)} Q${f(x)} ${f(y - h)} ${f(x + w)} ${f(y)}`, stroke, sw);
}

function daisy(x: number, y: number, r: number, petal = "#fff4e6", center = "#ffcf5a", petals = 10, rot = 0): string {
  return flowerHead(x, y, r, petal, center, petals, rot) + dot(x, y, r * 0.14, "#fff3c0", 0.85);
}

function butterfly(x: number, y: number, s: number, c1: string, c2: string, rot = 0): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})">` +
    `<path d="M0 -2 C-10 -20 -30 -24 -32 -10 C-34 2 -16 5 -2 4 Z" fill="${c1}"/>` +
    `<path d="M0 -2 C10 -20 30 -24 32 -10 C34 2 16 5 2 4 Z" fill="${c1}"/>` +
    `<path d="M-2 4 C-17 3 -25 14 -18 23 C-9 30 -2 16 0 8 Z" fill="${c2}"/>` +
    `<path d="M2 4 C17 3 25 14 18 23 C9 30 2 16 0 8 Z" fill="${c2}"/>` +
    `<circle cx="-17" cy="-11" r="4.2" fill="#fff6e0" opacity="0.7"/><circle cx="17" cy="-11" r="4.2" fill="#fff6e0" opacity="0.7"/>` +
    `<ellipse cx="0" cy="5" rx="2.7" ry="11" fill="#2a2038"/>` +
    `<path d="M-1 -4 Q-6 -15 -12 -18 M1 -4 Q6 -15 12 -18" fill="none" stroke="#2a2038" stroke-width="1.7" stroke-linecap="round"/>` +
    `<circle cx="-12" cy="-18" r="1.8" fill="#2a2038"/><circle cx="12" cy="-18" r="1.8" fill="#2a2038"/>` +
    `</g>`
  );
}

function steam(x: number, y: number, h: number, color = "#fff1d6", sw = 9, sway = 14, op = 0.42): string {
  const d = `M${f(x)} ${f(y)} C${f(x - sway)} ${f(y - h * 0.3)} ${f(x + sway)} ${f(y - h * 0.62)} ${f(x - sway * 0.4)} ${f(y - h)}`;
  return strokePath(d, color, sw, `opacity="${f(op * 0.5)}"`) + strokePath(d, color, Math.max(2, sw * 0.36), `opacity="${f(op)}"`);
}

function feather(x: number, y: number, len: number, ang: number, w: number, fill: string, shaft?: string): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})">` +
    `<path d="M0 0 C${f(len * 0.25)} ${f(-w)} ${f(len * 0.75)} ${f(-w * 0.9)} ${f(len)} ${f(-w * 0.15)} C${f(len * 0.92)} ${f(w * 0.55)} ${f(len * 0.4)} ${f(w * 0.8)} 0 0 Z" fill="${fill}"/>` +
    (shaft
      ? `<path d="M${f(len * 0.08)} 0 L${f(len * 0.86)} ${f(-w * 0.08)}" stroke="${shaft}" stroke-width="${f(Math.max(1.2, w * 0.12))}" stroke-linecap="round" opacity="0.55"/>`
      : "") +
    `</g>`
  );
}

function booksRow(
  seed: number,
  x0: number,
  x1: number,
  baseY: number,
  maxH: number,
  colors: string[],
  gold = "#ffd98a",
  minH = 0.66,
): string {
  const rand = rng(seed);
  let g = `<g>`;
  let x = x0;
  while (x < x1 - 9) {
    const w = Math.min(10 + rand() * 12, x1 - x);
    const h = maxH * (minH + rand() * (1 - minH));
    const c = colors[Math.floor(rand() * colors.length)];
    const tilt = rand() < 0.13 ? (rand() < 0.5 ? -7 : 7) : 0;
    const y = baseY - h;
    g += `<g${tilt ? ` transform="rotate(${f(tilt)} ${f(x + w / 2)} ${f(baseY)})"` : ""}>`;
    g += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="2.5" fill="${c}"/>`;
    g += `<rect x="${f(x + 1.5)}" y="${f(y + h * 0.1)}" width="${f(Math.max(2, w - 3))}" height="${f(Math.max(3, h * 0.075))}" fill="${gold}" opacity="0.75"/>`;
    g += `<rect x="${f(x + 1.5)}" y="${f(baseY - h * 0.24)}" width="${f(Math.max(2, w - 3))}" height="${f(Math.max(2, h * 0.045))}" fill="${gold}" opacity="0.55"/>`;
    if (w > 15) g += `<circle cx="${f(x + w / 2)}" cy="${f(y + h * 0.34)}" r="${f(Math.min(3.4, w * 0.2))}" fill="${gold}" opacity="0.8"/>`;
    g += `</g>`;
    x += w + 1 + (rand() < 0.22 ? 4 + rand() * 4 : 0);
  }
  g += `</g>`;
  return g;
}

function spool(x: number, y: number, w: number, h: number, thread: string, wood = "#c98f52"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)})">` +
    `<rect x="${f(-w / 2 - 3)}" y="${f(-h / 2 - 4)}" width="${f(w + 6)}" height="7" rx="3" fill="${wood}"/>` +
    `<rect x="${f(-w / 2 - 3)}" y="${f(h / 2 - 3)}" width="${f(w + 6)}" height="7" rx="3" fill="${wood}"/>` +
    `<rect x="${f(-w / 2)}" y="${f(-h / 2 + 3)}" width="${f(w)}" height="${f(h - 6)}" fill="${thread}"/>` +
    `<path d="M${f(-w / 2)} ${f(-h / 2 + 8)} L${f(w / 2)} ${f(-h / 2 + 4)} M${f(-w / 2)} ${f(2)} L${f(w / 2)} ${f(-2)} M${f(-w / 2)} ${f(h / 2 - 4)} L${f(w / 2)} ${f(h / 2 - 8)}" stroke="#000" stroke-width="1.2" opacity="0.18"/>` +
    `</g>`
  );
}

function flameShape(x: number, y: number, w: number, h: number, fill: string, inner?: string): string {
  return (
    `<path d="M${f(x - w / 2)} ${f(y)} C${f(x - w * 0.62)} ${f(y - h * 0.32)} ${f(x - w * 0.2)} ${f(y - h * 0.48)} ${f(x - w * 0.12)} ${f(y - h * 0.72)} C${f(x + w * 0.02)} ${f(y - h * 0.56)} ${f(x + w * 0.12)} ${f(y - h * 0.44)} ${f(x + w * 0.2)} ${f(y - h * 0.62)} C${f(x + w * 0.34)} ${f(y - h * 0.42)} ${f(x + w * 0.56)} ${f(y - h * 0.22)} ${f(x + w / 2)} ${f(y)} C${f(x + w * 0.32)} ${f(y + h * 0.14)} ${f(x - w * 0.32)} ${f(y + h * 0.14)} ${f(x - w / 2)} ${f(y)} Z" fill="${fill}"/>` +
    (inner
      ? `<path d="M${f(x - w * 0.24)} ${f(y)} C${f(x - w * 0.28)} ${f(y - h * 0.2)} ${f(x - w * 0.08)} ${f(y - h * 0.3)} ${f(x)} ${f(y - h * 0.46)} C${f(x + w * 0.1)} ${f(y - h * 0.28)} ${f(x + w * 0.26)} ${f(y - h * 0.18)} ${f(x + w * 0.24)} ${f(y)} Z" fill="${inner}"/>`
      : "")
  );
}

function ellArc(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  a0: number,
  a1: number,
  stroke: string,
  sw: number,
  extra = "",
): string {
  const rad = (a: number) => (a * Math.PI) / 180;
  const x0 = cx + rx * Math.cos(rad(a0));
  const y0 = cy + ry * Math.sin(rad(a0));
  const x1 = cx + rx * Math.cos(rad(a1));
  const y1 = cy + ry * Math.sin(rad(a1));
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return `<path d="M${f(x0)} ${f(y0)} A${f(rx)} ${f(ry)} 0 ${large} ${sweep} ${f(x1)} ${f(y1)}" fill="none" stroke="${stroke}" stroke-width="${f(sw)}" stroke-linecap="round"${extra ? " " + extra : ""}/>`;
}

function hedgeArc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, sw = 44): string {
  return (
    ellArc(cx, cy, rx, ry, a0, a1, "#10383a", sw + 10) +
    ellArc(cx, cy, rx, ry, a0, a1, "#216a54", sw) +
    ellArc(cx, cy, rx, ry, a0, a1, "#3f9268", sw * 0.55, 'opacity="0.55"') +
    ellArc(cx, cy, rx, ry, a0, a1, "#8fd08a", sw * 0.16, 'opacity="0.4" transform="translate(-2 -8)"')
  );
}

function miniRose(x: number, y: number, r: number, rot: number, cO: string, cM: string, cI: string): string {
  const q = (v: number) => String(Math.round(v * 10) / 10);
  return (
    `<g transform="translate(${q(x)} ${q(y)}) rotate(${Math.round(rot)})">` +
    `<circle r="${q(r)}" fill="${cO}"/>` +
    `<circle cx="${q(-r * 0.28)}" cy="${q(-r * 0.2)}" r="${q(r * 0.62)}" fill="${cM}"/>` +
    `<circle cx="${q(r * 0.3)}" cy="${q(r * 0.18)}" r="${q(r * 0.52)}" fill="${cO}"/>` +
    `<circle cx="${q(-r * 0.06)}" cy="${q(-r * 0.06)}" r="${q(r * 0.42)}" fill="${cM}"/>` +
    `<path d="M${q(-r * 0.26)} ${q(r * 0.04)} C${q(-r * 0.3)} ${q(-r * 0.26)} ${q(r * 0.16)} ${q(-r * 0.32)} ${q(r * 0.24)} ${q(-r * 0.06)} C${q(r * 0.28)} ${q(r * 0.14)} ${q(-r * 0.02)} ${q(r * 0.22)} ${q(-r * 0.06)} ${q(r * 0.06)}" fill="none" stroke="${cI}" stroke-width="${q(Math.max(1.8, r * 0.16))}" stroke-linecap="round" opacity="0.75"/>` +
    `</g>`
  );
}

function roseBush(
  x: number,
  y: number,
  w: number,
  h: number,
  seed: number,
  cols: Array<[string, string, string]>,
  leafCols: string[] = ["#1f6a52", "#2f8a5c", "#54aa6a"],
  n = 8,
): string {
  const rand = rng(seed);
  let g = foliageCluster(x, y - h * 0.35, w * 0.4, leafCols, seed, 8);
  for (let i = 0; i < n; i++) {
    const bx = x + (rand() - 0.5) * w * 0.9;
    const by = y - h * 0.16 - rand() * h * 0.72;
    const r = w * 0.09 + rand() * w * 0.07;
    const c = cols[Math.floor(rand() * cols.length)];
    g += miniRose(bx, by, r, rand() * 360, c[0], c[1], c[2]);
  }
  return g;
}

function fairy(
  x: number,
  y: number,
  s: number,
  dress: string,
  hair: string,
  wing: string,
  opts: { bucket?: string; arm?: number; flip?: number; glow?: string; kick?: number; cap?: string } = {},
): string {
  const { bucket, arm = 1, flip = 1, glow = "#ffe08a", kick = 0, cap } = opts;
  const skin = "#ffd9c0";
  const bx = 19 * arm;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    // wings
    `<ellipse cx="-13" cy="-46" rx="15" ry="22" fill="${wing}" opacity="0.62" transform="rotate(-28 -13 -46)"/>` +
    `<ellipse cx="13" cy="-46" rx="15" ry="22" fill="${wing}" opacity="0.62" transform="rotate(28 13 -46)"/>` +
    `<ellipse cx="-10" cy="-30" rx="10" ry="14" fill="${wing}" opacity="0.45" transform="rotate(-42 -10 -30)"/>` +
    `<ellipse cx="10" cy="-30" rx="10" ry="14" fill="${wing}" opacity="0.45" transform="rotate(42 10 -30)"/>` +
    // legs
    `<path d="M-4 -18 L-5 -3 M4 -18 L${f(5 + kick)} ${f(-3 - kick * 0.6)}" stroke="${skin}" stroke-width="4.2" stroke-linecap="round"/>` +
    `<ellipse cx="-6" cy="-2" rx="4.4" ry="2.8" fill="#3a2a4a"/><ellipse cx="${f(6 + kick)}" cy="${f(-2 - kick * 0.6)}" rx="4.4" ry="2.8" fill="#3a2a4a"/>` +
    // dress
    `<path d="M-11 -44 C-16 -32 -20 -22 -19 -13 C-8 -7 8 -7 19 -13 C20 -22 16 -32 11 -44 Z" fill="${dress}"/>` +
    `<path d="M-9 -42 C-4 -34 4 -34 9 -42" fill="none" stroke="#fff6e8" stroke-width="2.6" opacity="0.55"/>` +
    `<path d="M-17 -16 C-8 -10 8 -10 17 -16" fill="none" stroke="#fff6e8" stroke-width="2.4" opacity="0.5"/>` +
    // free arm
    `<path d="M${f(-9 * arm)} -40 C${f(-16 * arm)} -46 ${f(-20 * arm)} -54 ${f(-18 * arm)} -60" fill="none" stroke="${skin}" stroke-width="4" stroke-linecap="round"/>` +
    // head
    `<circle cx="0" cy="-55" r="12.5" fill="${skin}"/>` +
    `<path d="M-13 -58 C-14 -72 12 -74 13 -58 C6 -63 -5 -63 -13 -58 Z" fill="${hair}"/>` +
    `<circle cx="0" cy="-71" r="6.5" fill="${hair}"/>` +
    (cap ? `<path d="M-14 -64 C-12 -78 12 -78 14 -64 Z" fill="${cap}"/><circle cx="0" cy="-79" r="4.4" fill="#fff6e0"/>` : "") +
    `<circle cx="-4.4" cy="-55" r="1.7" fill="#2a2038"/><circle cx="4.4" cy="-55" r="1.7" fill="#2a2038"/>` +
    `<path d="M-2.6 -50 Q0 -47.6 2.6 -50" fill="none" stroke="#a84a4a" stroke-width="1.7" stroke-linecap="round"/>` +
    dot(-8, -51, 2.4, "#ff9a9a", 0.6) + dot(8, -51, 2.4, "#ff9a9a", 0.6) +
    // bucket arm + bucket
    (bucket
      ? `<path d="M${f(9 * arm)} -41 C${f(15 * arm)} -43 ${f(20 * arm)} -40 ${f(22 * arm)} -36" fill="none" stroke="${skin}" stroke-width="4" stroke-linecap="round"/>` +
        `<circle cx="${f(bx)}" cy="-30" r="17" fill="${glow}" opacity="0.3"/>` +
        `<path d="M${f(bx - 12)} -32 C${f(bx - 12)} -48 ${f(bx + 12)} -48 ${f(bx + 12)} -32" fill="none" stroke="#bfd4e4" stroke-width="2.4"/>` +
        `<path d="M${f(bx - 11)} -33 L${f(bx + 11)} -33 L${f(bx + 8)} -14 L${f(bx - 8)} -14 Z" fill="${bucket}"/>` +
        `<path d="M${f(bx - 10)} -29 L${f(bx + 10)} -29" stroke="#fff6e0" stroke-width="2.6" opacity="0.75"/>` +
        `<circle cx="${f(bx)}" cy="-36" r="5" fill="#fff3c0"/><circle cx="${f(bx)}" cy="-36" r="9" fill="${glow}" opacity="0.55"/>`
      : "") +
    `</g>`
  );
}

function pigeon(
  x: number,
  y: number,
  s: number,
  body = "#ece8f8",
  wing = "#b8b0dc",
  opts: { rot?: number; flip?: number; neck?: string; beak?: string; daisy?: boolean; stem?: boolean } = {},
): string {
  const { rot = 0, flip = 1, neck = "#7fb8b0", beak = "#ffb347", daisy: hasDaisy = false, stem = false } = opts;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M-15 -24 L-48 -12 L-42 4 L-17 -8 Z" fill="${wing}"/>` +
    `<path d="M-40 -8 L-20 -16 M-42 -1 L-22 -9" stroke="#fff" stroke-width="2" opacity="0.4"/>` +
    `<path d="M-3 -8 L-3 6 M6 -8 L6 6 M-9 6 L3 6 M0 6 L12 6" stroke="#e8866a" stroke-width="3" stroke-linecap="round" fill="none"/>` +
    `<ellipse cx="0" cy="-24" rx="25" ry="21" fill="${body}"/>` +
    `<path d="M-18 -14 C-10 -3 8 -3 18 -15 C8 -7 -6 -7 -18 -14 Z" fill="#fff" opacity="0.45"/>` +
    `<circle cx="17" cy="-44" r="15" fill="${body}"/>` +
    `<ellipse cx="11" cy="-32" rx="13" ry="11" fill="${neck}" opacity="0.8"/>` +
    `<path d="M-14 -34 C4 -41 22 -31 17 -15 C4 -14 -10 -21 -14 -34 Z" fill="${wing}"/>` +
    `<path d="M-10 -28 C2 -32 14 -28 14 -20 M-8 -22 C2 -25 10 -23 12 -17" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>` +
    `<path d="M6 -54 Q10 -63 17 -58 Q12 -58 10 -53 Z" fill="${wing}"/>` +
    `<path d="M29 -46 L44 -42 L30 -37 Z" fill="${beak}"/>` +
    `<circle cx="23" cy="-47" r="3.4" fill="#221a32"/><circle cx="24" cy="-48.2" r="1.2" fill="#fff"/>` +
    dot(19, -39, 3, "#ff9a9a", 0.45) +
    (hasDaisy || stem
      ? `<path d="M44 -42 L62 -36" stroke="#3f9a6a" stroke-width="3.2" stroke-linecap="round"/>` +
        (hasDaisy ? daisy(68, -33, 12, "#fff4e6", "#ffcf5a", 10, 8) : `<ellipse cx="66" cy="-34" rx="9" ry="5" fill="#fff4e6" transform="rotate(20 66 -34)"/>`) +
        leaf(52, -39, 14, -70, "#4faa6a", "#9fe0b0")
      : "") +
    `</g>`
  );
}

function firefly(x: number, y: number, r = 3, op = 1): string {
  const q = (v: number) => f(v);
  return (
    `<g opacity="${f(op)}">` +
    `<circle cx="${q(x)}" cy="${q(y)}" r="${q(r * 8)}" fill="#ffe08a" opacity="0.07"/>` +
    `<circle cx="${q(x)}" cy="${q(y)}" r="${q(r * 5)}" fill="#ffe08a" opacity="0.13"/>` +
    `<circle cx="${q(x)}" cy="${q(y)}" r="${q(r * 2.8)}" fill="#ffe08a" opacity="0.24"/>` +
    `<ellipse cx="${q(x - r * 1.1)}" cy="${q(y - r * 1.3)}" rx="${q(r * 1.1)}" ry="${q(r * 0.55)}" fill="#fff6d8" opacity="0.75" transform="rotate(-28 ${q(x - r)} ${q(y - r)})"/>` +
    `<ellipse cx="${q(x + r * 1.1)}" cy="${q(y - r * 1.3)}" rx="${q(r * 1.1)}" ry="${q(r * 0.55)}" fill="#fff6d8" opacity="0.75" transform="rotate(28 ${q(x + r)} ${q(y - r)})"/>` +
    `<circle cx="${q(x)}" cy="${q(y)}" r="${q(r * 1.15)}" fill="#fffbe6"/>` +
    `</g>`
  );
}

/* ================================================================== */
/* 121 — The Dragon's Nap                                              */
/* ================================================================== */

export function card121(s: Scene): void {
  const sky = s.lin([
    [0, "#1d1a52"],
    [0.26, "#472e74"],
    [0.5, "#9c447e"],
    [0.7, "#ee8279"],
    [0.85, "#ffc178"],
    [1, "#ffdc9e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(12101, 44, [0, 0, 600, 280], ["#fff6d8", "#ffe6a0", "#d8c8ff"], { rMax: 1.8, sparkle: 0.22, sparkleR: 5, oMin: 0.25, oMax: 0.9 }));
  s.add(s.halo(452, 392, 250, "#ffd08a", 0.62, 0.36));
  s.add(`<circle cx="452" cy="392" r="52" fill="${s.radAt([[0, "#fff6d0"], [0.6, "#ffd98a"], [1, "#ffb56b"]], 452, 392, 54)}" filter="${s.glow(10, 2)}"/>`);
  s.add(
    cloud(108, 172, 186, "#7a5a9c", 0.55),
    cloud(510, 124, 154, "#8a5a9e", 0.5),
    cloud(302, 98, 112, "#6a4a92", 0.42),
    cloud(82, 292, 150, "#e07a9a", 0.55),
    cloud(530, 260, 172, "#f08a90", 0.55),
    cloud(250, 236, 92, "#f4a0a0", 0.38),
    gull(154, 226, 0.55, "#3a2a5a", 0.7, 3),
    gull(198, 208, 0.42, "#3a2a5a", 0.6, 3),
    gull(94, 246, 0.36, "#3a2a5a", 0.5, 3),
    gull(508, 320, 0.4, "#4a2a5a", 0.55, 3),
  );
  // distant ridges and pines
  s.add(ridge([[0, 452], [110, 414], [220, 438], [330, 404], [450, 430], [600, 398]], "#4d3669", 820, { opacity: 0.95 }));
  s.add(ridge([[0, 488], [120, 462], [240, 480], [360, 454], [480, 478], [600, 458]], "#352a60", 820));
  for (const [x, y, h, o] of [
    [38, 498, 94, 0.9],
    [88, 502, 72, 0.86],
    [146, 494, 82, 0.8],
    [466, 494, 88, 0.82],
    [520, 498, 72, 0.86],
    [574, 492, 98, 0.9],
  ] as const) {
    s.add(pine(x, y, h, "#251f50", o));
  }
  s.add(waveBand(486, 9, 230, s.lin([[0, "#ffc0a0", 0.36], [1, "#ffc0a0", 0]]), 0.6, 560));
  // meadow bands
  s.add(ridge([[0, 548], [100, 524], [210, 540], [320, 520], [430, 542], [530, 522], [600, 538]], s.lin([[0, "#2a5560"], [0.5, "#2f6a5c"], [1, "#4a7c58"]]), 820));
  s.add(ridge([[0, 640], [120, 612], [260, 628], [400, 606], [520, 626], [600, 612]], s.lin([[0, "#1e4854"], [0.45, "#245a52"], [1, "#3f6e4c"]]), 820));
  s.add(ridge([[0, 734], [140, 708], [300, 724], [450, 702], [600, 720]], s.lin([[0, "#163a48"], [0.6, "#1e4a46"], [1, "#2c5a42"]]), 820));
  // background daisies stepping through the meadow
  s.add(
    wildflower(56, 556, 26, 8, "#fff2df", "#ffd166", "#2f6a54", 9, -3),
    wildflower(140, 548, 20, 7, "#ffd0dc", "#ffe08a", "#2f6a54", 8, 3),
    wildflower(512, 548, 24, 8, "#fff2df", "#ffd166", "#2f6a54", 9, 4),
    wildflower(448, 560, 18, 6, "#e6d4ff", "#ffe08a", "#2f6a54", 8, -2),
    wildflower(188, 642, 30, 10, "#fff2df", "#ffd166", "#245a50", 9, -4),
    wildflower(470, 636, 32, 10, "#ffd0dc", "#ffd166", "#245a50", 9, 5),
    wildflower(546, 652, 24, 8, "#fff2df", "#ffcf5a", "#245a50", 9, 2),
  );
  s.add(s.halo(330, 600, 280, "#ffcf8a", 0.26, 0.45));

  // dragon shadow and tail (behind body, curling around the front)
  s.add(ellipse(300, 716, 248, 34, "#0b2838", 'opacity="0.55"'));
  const body = s.linAt([[0, "#a8f2d4"], [0.32, "#55c8a4"], [0.68, "#2a8a82"], [1, "#155064"]], 140, 490, 470, 730);
  const bodySt = s.linAt([[0, "#8ae8c8"], [0.5, "#3aa896"], [1, "#165064"]], 70, 620, 540, 760);
  const belly = s.linAt([[0, "#fff5d8"], [0.5, "#ffdc94"], [1, "#e8a45c"]], 150, 560, 430, 710);
  const tailD = "M152 650 C70 672 46 736 128 764 C250 796 404 788 488 748 C534 726 548 686 520 656";
  s.add(
    strokePath(tailD, "#123c52", 58),
    strokePath(tailD, bodySt, 46),
    strokePath("M520 656 C536 640 540 616 534 596", bodySt, 30),
    `<path d="M520 612 C534 578 560 558 588 550 C588 586 574 616 542 634 C536 624 528 616 520 612 Z" fill="${s.lin([[0, "#ffb08a"], [0.5, "#ff7a6e"], [1, "#d94a54"]])}"/>`,
    strokePath("M536 620 C552 604 566 586 576 566", "#ffd0a0", 4, 'opacity="0.55"'),
  );
  // back wings behind the body
  s.add(
    `<path d="M182 548 C146 502 104 468 56 456 C72 492 66 520 44 548 C80 546 112 554 142 578 Z" fill="${s.lin([[0, "#ffc09a"], [0.6, "#ff8a7a"], [1, "#d95a60"]])}"/>`,
    `<path d="M186 548 C132 526 86 512 44 548 C80 546 112 554 142 578 Z" fill="#c94a5c" opacity="0.55"/>`,
    strokePath("M180 552 C136 520 96 494 62 474 M172 556 C126 540 88 530 54 540", "#ffd6b0", 4, 'opacity="0.55"'),
    `<path d="M424 548 C458 502 500 470 550 460 C534 496 540 522 562 552 C526 548 494 556 464 580 Z" fill="${s.lin([[0, "#ffc09a"], [0.6, "#ff8a7a"], [1, "#d95a60"]])}"/>`,
    `<path d="M420 550 C472 528 518 514 562 552 C526 548 494 556 464 580 Z" fill="#c94a5c" opacity="0.5"/>`,
    strokePath("M426 552 C470 522 510 496 544 476 M434 556 C480 540 518 532 550 542", "#ffd6b0", 4, 'opacity="0.55"'),
  );
  // body coil
  s.add(
    `<ellipse cx="300" cy="612" rx="196" ry="118" fill="${body}"/>`,
    `<path d="M122 620 C160 678 246 712 330 710 C244 700 176 668 148 618 Z" fill="#113e52" opacity="0.35"/>`,
    strokePath("M128 578 C222 488 416 492 484 586", "#ffe9bc", 6, 'opacity="0.32"'),
    `<ellipse cx="262" cy="668" rx="150" ry="50" fill="${belly}"/>`,
    // belly plate seams
    `<path d="M140 650 Q258 704 384 658 M158 670 Q258 716 372 678 M196 688 Q262 726 344 698" fill="none" stroke="#c9843e" stroke-width="3" opacity="0.5"/>`,
    // back spots
    dot(196, 566, 12, "#a8f2d4", 0.4) + dot(222, 580, 7, "#a8f2d4", 0.4) + dot(404, 560, 13, "#a8f2d4", 0.36) + dot(434, 580, 7, "#a8f2d4", 0.36) + dot(144, 592, 9, "#a8f2d4", 0.3),
  );
  // coral back spikes
  const spikes: Array<[number, number, number, number]> = [
    [138, 556, -40, 26],
    [168, 526, -28, 30],
    [206, 506, -18, 32],
    [248, 496, -8, 34],
    [292, 492, 0, 34],
    [336, 492, 8, 34],
    [380, 498, 18, 32],
    [420, 512, 28, 30],
    [456, 536, 40, 26],
  ];
  for (const [sx, sy, ang, sz] of spikes) {
    s.add(
      `<g transform="translate(${sx} ${sy}) rotate(${ang})"><path d="M${-sz * 0.55} 8 Q${-sz * 0.2} ${-sz * 0.5} 0 ${-sz} Q${sz * 0.32} ${-sz * 0.4} ${sz * 0.55} 8 Z" fill="${s.lin([[0, "#ffc29a"], [1, "#e2554a"]], 0, 0, 0, 1)}"/><path d="M0 ${-sz * 0.82} L0 4" stroke="#ffd9b8" stroke-width="2.4" opacity="0.5"/></g>`,
    );
  }

  // head resting on paws
  const headG = s.linAt([[0, "#b4f6da"], [0.4, "#58cca8"], [0.8, "#2f968c"], [1, "#1f6e78"]], 240, 470, 340, 640);
  const snoutG = s.linAt([[0, "#c8fae2"], [0.5, "#66d4ae"], [1, "#2f9a8e"]], 220, 535, 300, 625);
  // far paw
  s.add(
    `<ellipse cx="368" cy="666" rx="50" ry="34" fill="#22787a"/>`,
    `<ellipse cx="368" cy="662" rx="48" ry="32" fill="${s.lin([[0, "#58cca8"], [1, "#2a847e"]])}"/>`,
    `<path d="M350 682 Q352 694 356 698 M372 684 Q374 696 378 700 M392 680 Q394 692 398 694" fill="none" stroke="#14505c" stroke-width="3.6" stroke-linecap="round"/>`,
  );
  // head base
  s.add(
    `<ellipse cx="342" cy="548" rx="94" ry="80" fill="${headG}"/>`,
    // ear fin behind horns
    `<path d="M404 512 C446 492 478 504 500 534 C468 536 442 548 420 568 Z" fill="${s.lin([[0, "#ffb88a"], [1, "#e35a58"]])}"/>`,
    strokePath("M416 534 C444 520 468 520 488 532 M414 546 C438 540 458 542 476 552", "#ffd8b8", 3, 'opacity="0.55"'),
  );
  // horns
  const gold = s.linAt([[0, "#fff0b8"], [0.4, "#ffd166"], [0.8, "#e09a3a"], [1, "#a8662a"]], 360, 390, 490, 520);
  s.add(
    `<path d="M354 492 C362 446 388 410 434 388 C414 422 402 456 394 498 Z" fill="${gold}"/>`,
    `<path d="M392 504 C416 466 450 442 498 434 C468 456 446 484 430 516 Z" fill="${gold}"/>`,
    strokePath("M368 470 Q380 474 390 468 M380 444 Q392 448 402 442 M414 422 Q424 428 434 424", "#b06a2a", 3.4, 'opacity="0.6"'),
    strokePath("M412 490 Q426 494 438 486 M434 468 Q448 472 460 464 M458 450 Q470 454 482 448", "#b06a2a", 3.4, 'opacity="0.6"'),
    strokePath("M370 486 C380 446 404 416 424 400", "#fff6d0", 4, 'opacity="0.55"'),
  );
  // snout
  s.add(
    `<ellipse cx="272" cy="582" rx="62" ry="46" fill="${snoutG}" transform="rotate(-6 272 582)"/>`,
    `<ellipse cx="240" cy="560" rx="26" ry="16" fill="#d8fff0" opacity="0.35"/>`,
    // closed happy eye + lashes
    eyeU(322, 540, 22, 13, "#0f3c4c", 5.5),
    strokePath("M342 548 L352 554 M302 548 L294 556", "#0f3c4c", 3.4),
    strokePath("M302 512 Q322 500 344 508", "#1b6470", 4.4, 'opacity="0.65"'),
    // nostril & smile
    strokePath("M228 570 Q236 562 244 568", "#12484f", 4.2),
    strokePath("M244 596 Q266 610 292 600", "#12484f", 4.8),
    `<path d="M252 600 L256 609 L263 603 Z" fill="#fff6e0"/>`,
    dot(292, 566, 13, "#ff9a9a", 0.5) + dot(304, 562, 6, "#ff9a9a", 0.4) + dot(200, 590, 3.2, "#1e7a78", 0.6) + dot(212, 604, 2.6, "#1e7a78", 0.55),
  );
  // near paw tucked under chin
  s.add(
    `<ellipse cx="294" cy="658" rx="54" ry="36" fill="${s.lin([[0, "#6ad8b4"], [1, "#2a887e"]])}"/>`,
    `<path d="M272 678 Q274 692 278 696 M296 680 Q298 694 302 698 M318 676 Q320 690 324 692" fill="none" stroke="#124a58" stroke-width="3.8" stroke-linecap="round"/>`,
    `<path d="M266 690 L260 700 M296 696 L296 706 M324 688 L332 696" stroke="#fff0cf" stroke-width="4" stroke-linecap="round"/>`,
  );
  // butterflies: one on nose, two on horns
  s.add(
    butterfly(238, 548, 0.86, "#ffd166", "#ff9a6a", -16),
    butterfly(408, 428, 0.6, "#ff9fb8", "#c9a8ff", 22),
    butterfly(452, 464, 0.52, "#8fe8e0", "#fff0a8", -12),
  );
  // soft breathing puffs from nose
  s.add(
    `<g opacity="0.6">` +
      `<circle cx="204" cy="566" r="8" fill="#fff0e0"/><circle cx="188" cy="552" r="6" fill="#fff0e0"/><circle cx="176" cy="538" r="4.4" fill="#fff0e0"/><circle cx="166" cy="524" r="3" fill="#fff0e0"/>` +
      `</g>` +
      sparkle(160, 512, 5, "#fff3cf", 0.8),
  );
  // foreground flowers, grass, butterflies & fireflies
  s.add(
    grassTuft(22, 794, 48, "#0d2c3a"),
    grassTuft(584, 798, 48, "#0d2c3a"),
    grassTuft(126, 790, 34, "#143c42"),
    grassTuft(476, 786, 36, "#143c42"),
    wildflower(62, 780, 62, 17, "#fff4e6", "#ffcf5a", "#184a48", 10, -6),
    wildflower(118, 774, 44, 13, "#ffd0dc", "#ffd166", "#184a48", 9, 4),
    wildflower(170, 792, 52, 14, "#fff4e6", "#ffcf5a", "#184a48", 10, 5),
    wildflower(430, 786, 58, 16, "#ffc8d8", "#ffe08a", "#184a48", 10, -5),
    wildflower(494, 778, 42, 12, "#fff4e6", "#ffcf5a", "#184a48", 9, 3),
    wildflower(554, 790, 56, 15, "#ffe6b0", "#ff9a4a", "#184a48", 10, 6),
    wildflower(348, 790, 38, 11, "#d8ccff", "#ffe08a", "#184a48", 9, -3),
    daisy(540, 730, 12, "#fff4e6", "#ffcf5a", 10, 0),
    daisy(34, 736, 11, "#ffd6e0", "#ffcf5a", 10, 12),
  );
  s.add(
    butterfly(116, 370, 0.78, "#ffb08a", "#8fe8e0", -18),
    butterfly(492, 336, 0.68, "#c9a8ff", "#ff9fb8", 20),
    butterfly(86, 596, 0.55, "#ffe08a", "#ff9a8a", 12),
    butterfly(532, 606, 0.55, "#8fe8e0", "#fff0a8", -14),
    butterfly(380, 300, 0.46, "#ffc8d8", "#c9a8ff", 30),
  );
  s.add(dust(12102, 26, [60, 640], [540, 690], 70, ["#ffe9a8", "#fff3cf", "#ffd0a0"], { rMax: 2.6, sparkle: 0.3, oMin: 0.3, oMax: 0.9 }));
  for (const [fx, fy, fr] of [
    [90, 512, 3],
    [474, 492, 3.2],
    [520, 680, 2.8],
    [66, 664, 2.6],
    [386, 622, 2.4],
  ] as const) {
    s.add(s.halo(fx, fy, fr * 7, "#ffe08a", 0.5, 0.35), dot(fx, fy, fr, "#fff6c8", 0.95));
  }
  s.vignette(0.36, "#0c0a2a");
}

/* ================================================================== */
/* 122 — The Unicorn's Library                                         */
/* ================================================================== */

export function card122(s: Scene): void {
  const wall = s.lin([
    [0, "#1a1230"],
    [0.45, "#2f1c4c"],
    [0.8, "#3a2054"],
    [1, "#170f2a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // faint stone courses on the tower wall
  s.add(
    `<g stroke="#4a2f68" stroke-width="1.6" opacity="0.4" fill="none">` +
      [70, 130, 190, 250, 310, 370, 430, 490, 550, 610].map((y) => `<path d="M0 ${y} Q300 ${y - 12} 600 ${y}"/>`).join("") +
      [60, 150, 240, 330, 420, 510, 580].map((x) => `<path d="M${x} 0 L${x} 690"/>`).join("") +
      `</g>`,
  );
  // arched night window
  const winD = "M210 326 L210 174 Q210 96 300 58 Q390 96 390 174 L390 326 Z";
  const winClip = s.clipRaw(`<path d="${winD}"/>`);
  s.add(s.halo(300, 230, 210, "#7ab0e0", 0.28, 0.42));
  s.add(
    `<g clip-path="${winClip}">` +
      `<rect x="200" y="50" width="200" height="290" fill="${s.lin([[0, "#0e1848"], [0.5, "#25387c"], [0.82, "#5a4a90"], [1, "#a86898"]])}"/>` +
      starfield(12201, 26, [210, 64, 390, 250], ["#fff6d8", "#cfe2ff", "#ffe6a0"], { rMax: 1.8, sparkle: 0.24, sparkleR: 5 }) +
      crescent(352, 122, 25, "#ffe8a8", -28) +
      `<circle cx="352" cy="122" r="36" fill="#ffe8a8" opacity="0.16" filter="${s.blur(6)}"/>` +
      ridge([[208, 268], [258, 248], [310, 262], [360, 240], [394, 256]], "#1a2452", 330) +
      // tiny distant castle on the horizon
      `<g fill="#121a44">` +
        `<rect x="236" y="262" width="14" height="44"/><polygon points="233,262 243,238 253,262"/>` +
        `<rect x="252" y="276" width="30" height="34"/><rect x="258" y="258" width="12" height="20"/><polygon points="256,258 264,242 272,258"/>` +
        `<rect x="286" y="266" width="12" height="42"/><polygon points="283,266 292,246 301,266"/>` +
        `<rect x="300" y="282" width="26" height="28"/><polygon points="304,282 313,268 322,282"/>` +
      `</g>` +
      [241, 260, 270, 292, 308, 317].map((x, i) => `<rect x="${x}" y="${268 + (i % 3) * 8}" width="3.4" height="5" rx="1" fill="#ffcf6a" opacity="0.9"/>`).join("") +
      `<path d="M210 310 Q260 290 300 306 Q344 288 390 306 L390 330 L210 330 Z" fill="#131c42"/>` +
      `</g>`,
  );
  // window frame & tracery
  s.add(
    `<path d="${winD}" fill="none" stroke="#6a4670" stroke-width="18"/>`,
    `<path d="${winD}" fill="none" stroke="#b98a5a" stroke-width="7"/>`,
    `<path d="M300 62 L300 326 M214 196 Q300 170 386 196 M244 130 Q300 156 356 130" fill="none" stroke="#5a3a5e" stroke-width="7"/>`,
    `<circle cx="300" cy="132" r="24" fill="none" stroke="#5a3a5e" stroke-width="6"/>`,
    `<circle cx="300" cy="132" r="9" fill="#ffd98a" opacity="0.5"/>`,
    `<rect x="192" y="322" width="216" height="16" rx="5" fill="#4a3252"/>`,
    `<rect x="188" y="318" width="224" height="8" rx="4" fill="#c99a66"/>`,
  );
  // light pooling from window
  s.add(lightShaft(s, [[252, 200], [438, 210], [520, 660], [70, 680]], "#9cc8ff", 0.1, 18));
  s.add(lightShaft(s, [[300, 120], [340, 120], [470, 680], [310, 690]], "#bcd8ff", 0.08, 16));

  // built-in bookshelves left and right
  const bookCols = ["#d9556a", "#e8a04a", "#3fa6a0", "#6a7fd8", "#b06ad0", "#e8d8b8", "#d97a4a", "#5f9e6a", "#c94f8a", "#f0c060", "#4a6ab0", "#ffb09a"];
  const shelvesL = [154, 278, 402, 526];
  const shelvesR = [140, 264, 388, 512];
  let shelfSvg = `<rect x="-8" y="128" width="190" height="566" fill="#22163c"/>` + `<rect x="422" y="114" width="186" height="580" fill="#22163c"/>`;
  shelvesL.forEach((y, i) => {
    shelfSvg += booksRow(12210 + i, 8, 170, y + 108, 104, i === 1 ? bookCols.slice(2) : bookCols, "#ffd98a");
    shelfSvg += `<rect x="-8" y="${y + 108}" width="190" height="12" rx="3" fill="#6a4638"/><rect x="-8" y="${y + 108}" width="190" height="4" fill="#a8764c" opacity="0.8"/>`;
  });
  shelvesR.forEach((y, i) => {
    shelfSvg += booksRow(12220 + i, 434, 594, y + 108, 104, i === 2 ? [...bookCols].reverse() : bookCols, "#ffd98a");
    shelfSvg += `<rect x="422" y="${y + 108}" width="186" height="12" rx="3" fill="#6a4638"/><rect x="422" y="${y + 108}" width="186" height="4" fill="#a8764c" opacity="0.8"/>`;
  });
  // shelf frame edges and crown
  shelfSvg +=
    `<rect x="166" y="128" width="14" height="566" fill="#3a2848"/><rect x="166" y="128" width="5" height="566" fill="#6a4a64"/>` +
    `<rect x="424" y="114" width="14" height="580" fill="#3a2848"/><rect x="424" y="114" width="5" height="580" fill="#6a4a64"/>` +
    `<rect x="-10" y="118" width="194" height="18" rx="5" fill="#4a3458"/><rect x="418" y="104" width="194" height="18" rx="5" fill="#4a3458"/>` +
    `<circle cx="172" cy="136" r="6" fill="#ffd98a"/><circle cx="430" cy="122" r="6" fill="#ffd98a"/>`;
  s.add(shelfSvg);
  // decorative objects tucked on shelves: globe, candle, plant, stack, hourglass
  s.add(
    `<g transform="translate(92 208)"><circle r="18" fill="${s.radAt([[0, "#8fd8e8"], [0.6, "#4a8ac0"], [1, "#2a4a7c"]], -5, -6, 24)}"/><path d="M-16 -4 Q0 6 16 -4 M-4 -17 Q6 0 -4 17" fill="none" stroke="#ffe09a" stroke-width="2" opacity="0.6"/><path d="M-20 18 Q0 30 20 18" fill="none" stroke="#c99a5a" stroke-width="5" stroke-linecap="round"/></g>`,
    `<g transform="translate(520 196)"><rect x="-9" y="-18" width="18" height="34" rx="4" fill="#ffe6b0"/><path d="M0 -18 C-6 -28 -2 -36 2 -42 C4 -32 8 -26 0 -18 Z" fill="#ffd166"/><rect x="-12" y="16" width="24" height="6" rx="3" fill="#b07a42"/></g>`,
    `<g transform="translate(86 322)"><path d="M-16 0 L-10 -24 L10 -24 L16 0 Z" fill="#b5654a"/><ellipse cx="0" cy="-24" rx="10" ry="4" fill="#6a3a2a"/><g stroke="#3fa06a" stroke-width="4" stroke-linecap="round" fill="none"><path d="M0 -24 C-8 -44 4 -54 0 -70"/><path d="M-8 -36 C-20 -48 -24 -40 -26 -54"/><path d="M8 -40 C18 -48 24 -44 26 -58"/></g></g>`,
    `<g transform="translate(532 334)"><rect x="-24" y="-12" width="48" height="12" rx="2" fill="#d9556a"/><rect x="-20" y="-24" width="42" height="12" rx="2" fill="#3fa6a0"/><rect x="-16" y="-36" width="36" height="12" rx="2" fill="#f0c060"/></g>`,
    `<g transform="translate(92 456)"><rect x="-12" y="-10" width="24" height="20" rx="4" fill="#6a4a8a"/><circle cx="0" cy="-6" r="5" fill="#ffd98a" opacity="0.7"/></g>`,
    `<g transform="translate(524 468)"><path d="M-12 10 L-6 -26 L6 -26 L12 10 Z" fill="#bfe8f0" opacity="0.65" stroke="#e8f8ff" stroke-width="2"/><rect x="-10" y="10" width="20" height="6" rx="2" fill="#c99a5a"/><rect x="-10" y="-31" width="20" height="6" rx="2" fill="#c99a5a"/></g>`,
  );

  // hanging lanterns
  s.add(
    ln(462, 0, 462, 168, "#8a6a52", 2.6),
    s.halo(462, 206, 190, "#ffc46a", 0.58, 0.4),
    `<g transform="translate(462 190)">` +
      `<path d="M-24 -18 Q0 -42 24 -18 Z" fill="#b5743a"/><rect x="-26" y="-20" width="52" height="8" rx="4" fill="#e0a056"/>` +
      `<rect x="-20" y="-12" width="40" height="50" rx="8" fill="${s.lin([[0, "#fff6cf"], [0.5, "#ffd27a"], [1, "#f09a3a"]])}"/>` +
      `<rect x="-20" y="-12" width="40" height="50" rx="8" fill="none" stroke="#8a5a2a" stroke-width="4"/>` +
      `<path d="M-8 -12 L-8 38 M8 -12 L8 38" stroke="#8a5a2a" stroke-width="3" opacity="0.75"/>` +
      `<rect x="-24" y="36" width="48" height="9" rx="4" fill="#b5743a"/><path d="M-14 45 Q0 62 14 45 Z" fill="#8a5a2a"/>` +
      `<circle cx="0" cy="12" r="11" fill="#fffbe6" opacity="0.9" filter="${s.glow(4, 2)}"/>` +
      `</g>`,
    ln(124, 0, 124, 74, "#8a6a52", 2.2),
    s.halo(124, 102, 86, "#ffc46a", 0.42, 0.36),
    `<g transform="translate(124 98)"><path d="M-15 -10 Q0 -26 15 -10 Z" fill="#b5743a"/><rect x="-13" y="-8" width="26" height="32" rx="6" fill="${s.lin([[0, "#fff0b8"], [1, "#f0a04a"]])}" stroke="#8a5a2a" stroke-width="3"/><rect x="-15" y="22" width="30" height="6" rx="3" fill="#b5743a"/><circle cx="0" cy="8" r="6" fill="#fffbe6" opacity="0.85"/></g>`,
  );

  // round patterned rug & wooden floor
  s.add(
    `<rect x="0" y="676" width="600" height="124" fill="${s.lin([[0, "#2a1a3e"], [0.35, "#3e2648"], [1, "#1c1230"]])}"/>`,
    `<path d="M0 700 L600 700 M0 738 L600 738 M0 784 L600 784" stroke="#1a1028" stroke-width="2.6" opacity="0.6"/>`,
    `<ellipse cx="300" cy="748" rx="262" ry="50" fill="#3a1f48"/>`,
    `<ellipse cx="300" cy="748" rx="246" ry="44" fill="${s.radAt([[0, "#a84a6a"], [0.65, "#7a335c"], [1, "#4a2248"]], 300, 748, 250)}"/>`,
    `<ellipse cx="300" cy="748" rx="210" ry="36" fill="none" stroke="#ffd08a" stroke-width="4" opacity="0.55" stroke-dasharray="14 10"/>`,
    `<ellipse cx="300" cy="748" rx="168" ry="27" fill="#5a2a58" opacity="0.55"/>`,
    `<ellipse cx="300" cy="748" rx="120" ry="19" fill="none" stroke="#7fd8c8" stroke-width="4" opacity="0.5"/>`,
  );
  s.add(s.halo(300, 680, 240, "#ffc46a", 0.32, 0.42));

  // UNICORN
  const coat = s.linAt([[0, "#fffaf2"], [0.45, "#f4e6f0"], [0.8, "#d8c0e0"], [1, "#a88ab8"]], 180, 500, 420, 720);
  const coatShade = s.linAt([[0, "#e8d4ec"], [1, "#9a7cb0"]], 180, 560, 360, 730);
  s.add(
    `<g>` +
      // flowing pastel tail
      strokePath("M166 632 C126 628 96 654 82 690 C106 678 128 678 148 688", "#ff8fb8", 15, 'opacity="0.95"'),
      strokePath("M166 640 C130 664 110 696 108 728 C124 704 142 696 162 694", "#b39aff", 13),
      strokePath("M168 624 C118 610 82 626 58 660 C86 650 108 652 130 662", "#ffd07a", 11),
      strokePath("M158 650 C140 684 132 714 136 736 C146 712 158 700 172 694", "#7fe0d0", 9),
      // haunch & body
      `<ellipse cx="188" cy="668" rx="64" ry="48" fill="${coatShade}"/>`,
      `<ellipse cx="228" cy="618" rx="88" ry="96" fill="${coat}"/>`,
      `<path d="M170 560 C196 524 250 512 290 540 C260 548 216 566 190 604 Z" fill="#fffaf2" opacity="0.7"/>`,
      // neck
      `<path d="M240 556 C244 506 268 466 302 436 L346 468 C318 500 304 540 304 588 Z" fill="${coat}"/>`,
      // front legs with golden hooves
      `<path d="M262 612 C252 648 248 686 250 712 L282 714 C282 686 286 650 298 618 Z" fill="${coat}"/>`,
      `<path d="M300 606 C296 646 298 688 302 716 L334 716 C330 684 330 646 336 608 Z" fill="${coatShade}"/>`,
      `<path d="M246 706 L286 708 L288 726 L248 726 Z" fill="${s.lin([[0, "#fff0b0"], [1, "#d99a3a"]])}"/>`,
      `<path d="M298 710 L338 710 L340 728 L300 728 Z" fill="${s.lin([[0, "#fff0b0"], [1, "#d99a3a"]])}"/>`,
      // hind hoof peeking
      `<ellipse cx="152" cy="712" rx="28" ry="12" fill="#d99a3a"/>`,
      // mane strands cascading down the back of the neck
      strokePath("M286 418 C250 434 222 468 206 516 C228 494 252 474 280 462", "#ff8fb8", 13),
      strokePath("M290 430 C262 470 244 506 232 552 C252 524 272 498 296 480", "#ffb37a", 12),
      strokePath("M284 444 C260 494 254 538 250 578 C264 546 278 516 298 494", "#b39aff", 11),
      strokePath("M298 420 C270 446 250 478 240 512", "#ffd97a", 9),
      strokePath("M300 434 C284 476 274 512 268 552", "#7fe0d0", 8, 'opacity="0.9"'),
      // ear
      `<path d="M288 428 C274 404 272 388 282 378 C296 388 304 408 304 430 Z" fill="${coat}"/>`,
      `<path d="M287 420 C280 406 280 394 284 388 C292 394 296 408 296 422 Z" fill="#ffb6c8"/>`,
      // head 3/4 front
      `<ellipse cx="334" cy="460" rx="48" ry="46" fill="${coat}"/>`,
      `<ellipse cx="342" cy="504" rx="33" ry="26" fill="${s.lin([[0, "#fff4f2"], [1, "#ecd0e0"]])}"/>`,
      `<ellipse cx="330" cy="506" rx="4.4" ry="3.2" fill="#b98aa8"/><ellipse cx="354" cy="506" rx="4.4" ry="3.2" fill="#b98aa8"/>`,
      strokePath("M331 520 Q342 528 354 520", "#8a5a78", 3.2),
      dot(300, 486, 10, "#ff9fb0", 0.5) + dot(376, 484, 9, "#ff9fb0", 0.5),
      // eyes behind glasses
      eyeA(314, 460, 10, 8, "#2a1c40", 3.8),
      eyeA(356, 460, 10, 8, "#2a1c40", 3.8),
      strokePath("M304 466 L300 470 M366 466 L370 470", "#2a1c40", 2.6),
      // round spectacles
      `<circle cx="314" cy="460" r="21" fill="#bfe8ff" fill-opacity="0.18" stroke="#e8b04a" stroke-width="5"/>`,
      `<circle cx="356" cy="460" r="21" fill="#bfe8ff" fill-opacity="0.18" stroke="#e8b04a" stroke-width="5"/>`,
      strokePath("M335 456 Q345 449 355 456", "#e8b04a", 4.6),
      strokePath("M293 456 L272 444", "#e8b04a", 4.2),
      strokePath("M303 450 L311 444 M345 450 L353 444", "#ffffff", 3.4, 'opacity="0.65"'),
      // golden spiral horn
      s.halo(362, 376, 60, "#ffe08a", 0.55, 0.4) +
      `<path d="M322 424 C336 388 358 356 396 328 C384 366 374 398 356 432 Z" fill="${s.linAt([[0, "#fff6cc"], [0.4, "#ffd666"], [0.8, "#e09a3a"], [1, "#b0742a"]], 322, 420, 394, 330)}"/>` +
      strokePath("M336 402 Q350 398 364 390 M348 380 Q362 376 376 368 M364 358 Q376 354 386 346", "#b87a2e", 3.2, 'opacity="0.65"') +
      strokePath("M330 416 C344 382 364 352 390 332", "#fffbe6", 4, 'opacity="0.6"') +
      sparkle(398, 318, 8, "#fff3c0", 0.95, 12) +
      sparkle(436, 352, 5.5, "#ffe08a", 0.85, -10) +
      sparkle(420, 296, 5, "#fff6d8", 0.8, 20) +
      `</g>`,
  );
  // cushion under unicorn
  s.add(
    `<ellipse cx="230" cy="730" rx="118" ry="26" fill="#3a1a44" opacity="0.5"/>`,
    `<path d="M126 716 C130 690 326 690 332 716 C336 740 318 750 230 752 C140 752 122 740 126 716 Z" fill="${s.lin([[0, "#c94a72"], [1, "#7a2a56"]])}"/>`,
    `<path d="M142 706 C178 692 290 692 320 706" fill="none" stroke="#ffb09a" stroke-width="4" opacity="0.55"/>`,
    `<circle cx="134" cy="722" r="7" fill="#ffd166"/><circle cx="326" cy="722" r="7" fill="#ffd166"/>`,
    `<path d="M136 730 Q118 742 108 736 M326 730 Q344 742 354 736" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>`,
  );

  // open storybook floating in front of the unicorn
  const bk = `<g transform="translate(392 600) rotate(-4)">` +
    `<ellipse cx="0" cy="52" rx="100" ry="17" fill="#1a0f28" opacity="0.5"/>` +
    `<path d="M-92 34 C-64 44 64 44 92 34 L88 48 C60 60 -60 60 -88 48 Z" fill="#2a7a82"/>` +
    `<path d="M-96 8 C-70 -10 -22 -8 0 6 L0 42 C-24 30 -68 30 -92 44 Z" fill="${s.lin([[0, "#fff6e0"], [1, "#e8cf9f"]])}"/>` +
    `<path d="M96 8 C70 -10 22 -8 0 6 L0 42 C24 30 68 30 92 44 Z" fill="${s.lin([[0, "#fff2d4"], [1, "#dcbf8a"]])}"/>` +
    `<path d="M0 6 L0 42" stroke="#b08a54" stroke-width="3.4"/>` +
    `<g fill="none" stroke="#8a6248" stroke-width="2.6" stroke-linecap="round" opacity="0.62">` +
      `<path d="M-78 6 Q-56 -2 -28 4 M-80 16 Q-56 8 -28 14 M-78 26 Q-56 20 -30 24"/>` +
      `<path d="M28 4 Q56 -2 78 6 M28 14 Q56 8 80 16 M30 24 Q56 20 78 26"/>` +
    `</g>` +
    heart(-52, 14, 8, "#e2556a") +
    star5(52, 14, 8, "#e8a03a", 0.9) +
    `<path d="M-6 46 L-12 70 M6 46 L12 66" stroke="#e2556a" stroke-width="3.6" stroke-linecap="round"/>` +
    `</g>`;
  s.add(bk);
  // magic rising from the pages
  s.add(
    s.halo(392, 566, 90, "#ffe08a", 0.35, 0.4),
    dust(12203, 22, [356, 566], [430, 452], 34, ["#ffe08a", "#fff3cf", "#ffb8d0"], { rMax: 2.8, sparkle: 0.3, oMin: 0.35, oMax: 0.95 }),
    star5(414, 540, 8, "#ffe08a", 0.9, -90),
    sparkle(368, 528, 6, "#fff6d8", 0.9, 10),
  );

  // floor props
  s.add(
    // stack of books bottom-left
    `<g transform="translate(84 716)">` +
      `<rect x="-46" y="-12" width="92" height="18" rx="3" fill="#3fa6a0"/><rect x="-40" y="-12" width="76" height="4" fill="#ffd98a" opacity="0.7"/>` +
      `<rect x="-40" y="-28" width="82" height="18" rx="3" fill="#d9556a" transform="rotate(-3)"/>` +
      `<rect x="-34" y="-44" width="70" height="18" rx="3" fill="#f0c060" transform="rotate(3)"/>` +
      `<rect x="-26" y="-58" width="54" height="15" rx="3" fill="#6a7fd8"/>` +
      `</g>`,
    // inkpot & quill bottom-right
    `<g transform="translate(536 716)">` +
      `<ellipse cx="0" cy="18" rx="28" ry="8" fill="#160e26" opacity="0.5"/>` +
      `<path d="M-16 2 L-12 20 L12 20 L16 2 Z" fill="#2a3a6a"/><rect x="-18" y="-6" width="36" height="10" rx="4" fill="#ffd08a"/>` +
      feather(4, -4, 68, -70, 16, "#ffe9e0", "#c98a8a") +
      `</g>`,
    // teacup & saucer
    `<g transform="translate(284 712)">` +
      `<ellipse cx="0" cy="10" rx="26" ry="7" fill="#241638" opacity="0.5"/>` +
      `<ellipse cx="0" cy="5" rx="22" ry="6" fill="#e8d8f0"/>` +
      `<path d="M-16 -10 C-15 4 15 4 16 -10 Z" fill="#ffd8e0"/><ellipse cx="0" cy="-10" rx="16" ry="5" fill="#7a4a3a"/>` +
      `<path d="M15 -6 C26 -6 26 4 14 2" fill="none" stroke="#ffd8e0" stroke-width="4"/>` +
      steam(-2, -16, 34, "#fff1e0", 6, 7, 0.4) +
      `</g>`,
  );
  s.add(dust(12204, 26, [120, 330], [480, 640], 90, ["#ffe9a8", "#fff6d8", "#ffd0e0"], { rMax: 2.4, sparkle: 0.28, oMin: 0.22, oMax: 0.75 }));
  s.vignette(0.42, "#080618");
}

/* ================================================================== */
/* 123 — The Griffin's Bakery                                          */
/* ================================================================== */

export function card123(s: Scene): void {
  const wall = s.lin([
    [0, "#2e1a3e"],
    [0.35, "#4e2848"],
    [0.68, "#743a44"],
    [1, "#3c1e32"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // warm bakery glow from the oven side
  s.add(s.halo(470, 500, 330, "#ffb35a", 0.4, 0.42));
  // subtle wall bricks
  const brickRand = rng(12301);
  let bricks = `<g fill="#ffb98a" opacity="0.08">`;
  for (let i = 0; i < 26; i++) {
    const bx = brickRand() * 590;
    const by = 60 + brickRand() * 560;
    bricks += `<rect x="${f(bx)}" y="${f(by)}" width="${f(26 + brickRand() * 24)}" height="11" rx="2"/>`;
  }
  bricks += `</g>`;
  s.add(bricks);

  // sleeping town window upper-left
  const winD = "M34 252 L34 132 Q34 86 96 86 Q158 86 158 132 L158 252 Z";
  const wClip = s.clipRaw(`<path d="${winD}"/>`);
  s.add(
    `<g clip-path="${wClip}">` +
      `<rect x="30" y="82" width="132" height="174" fill="${s.lin([[0, "#101a48"], [0.55, "#2a3878"], [1, "#7a4a8e"]])}"/>` +
      starfield(12302, 16, [36, 88, 156, 190], ["#fff6d8", "#cfe2ff"], { rMax: 1.7, sparkle: 0.25, sparkleR: 4.5 }) +
      crescent(128, 122, 15, "#ffe6a0", -25) +
      cityRow(12303, 252, "#141c42", "#ffcf6a", 6, 34, 66, 0.65, 1, ["#1c2450", "#201a48"]) +
      `</g>`,
    `<path d="${winD}" fill="none" stroke="#6a4030" stroke-width="12"/>`,
    `<path d="${winD}" fill="none" stroke="#c98a52" stroke-width="4"/>`,
    `<path d="M96 86 L96 252 M34 164 L158 164" stroke="#6a4030" stroke-width="7"/>`,
    `<rect x="22" y="248" width="148" height="12" rx="4" fill="#7a4a34"/>`,
  );
  // hanging string lights across the top
  const bulbs: Array<[number, number]> = [];
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const x = 30 + t * 540;
    const y = 42 + Math.sin(t * Math.PI) * 34;
    bulbs.push([x, y]);
  }
  s.add(
    strokePath(`M0 36 Q300 96 600 34`, "#3a2438", 2.6, 'opacity="0.9"'),
    ...bulbs.map(([x, y]) =>
      `<g transform="translate(${f(x)} ${f(y + 4)})">` +
        `<circle cx="0" cy="4" r="16" fill="#ffd27a" opacity="0.22" filter="${s.blur(4)}"/>` +
        `<path d="M-5 -2 L5 -2 L7 10 Q0 17 -7 10 Z" fill="${s.lin([[0, "#fff3c0"], [1, "#ffb347"]])}"/>` +
        `<rect x="-5" y="-5" width="10" height="4" rx="2" fill="#4a3040"/>` +
      `</g>`,
    ),
  );
  // hanging utensils & pretzel charm
  s.add(
    ln(214, 62, 214, 112, "#c99a5a", 2.6),
    `<g transform="translate(214 134)"><path d="M-22 -6 C-22 -30 22 -30 22 -6 C22 14 8 22 0 22 C-8 22 -22 14 -22 -6 Z" fill="none" stroke="${s.lin([[0, "#e8a856"], [1, "#a8642e"]])}" stroke-width="10"/><path d="M-14 -8 C4 -18 16 -8 4 4 C-8 12 -4 -2 8 -6 M-6 -18 C-2 -8 -6 2 -12 8" fill="none" stroke="#8a4e22" stroke-width="4" opacity="0.6"/><circle cx="-9" cy="-8" r="2.6" fill="#fff3d8" opacity="0.7"/><circle cx="11" cy="-6" r="2.4" fill="#fff3d8" opacity="0.7"/><circle cx="2" cy="12" r="2.6" fill="#fff3d8" opacity="0.65"/></g>`,
    ln(356, 88, 356, 118, "#c99a5a", 2.4),
    `<g transform="translate(356 140) rotate(14)"><path d="M-4 -24 L-4 22" stroke="#c99a5a" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="18" rx="15" ry="20" fill="none" stroke="#c99a5a" stroke-width="4"/><path d="M-12 14 L12 14 M-12 22 L12 22 M-4 18 L12 18" stroke="#c99a5a" stroke-width="3.4"/></g>`,
    ln(300, 70, 300, 104, "#c99a5a", 2.2),
    `<g transform="translate(300 124)"><path d="M-20 -6 C-14 -20 14 -20 20 -6" fill="none" stroke="#ffd8a0" stroke-width="3"/><path d="M-18 0 L18 0" stroke="#e8a856" stroke-width="5" stroke-linecap="round"/><path d="M-16 6 Q0 24 16 6" fill="none" stroke="#e8a856" stroke-width="3"/></g>`,
  );

  // bread shelf on left wall
  s.add(
    `<rect x="-6" y="296" width="176" height="14" rx="4" fill="#5a342c"/><rect x="-6" y="296" width="176" height="4" fill="#a8683e" opacity="0.8"/>`,
    `<rect x="-6" y="380" width="176" height="14" rx="4" fill="#5a342c"/><rect x="-6" y="380" width="176" height="4" fill="#a8683e" opacity="0.8"/>`,
    // bread loaves and jars on shelf one
    `<g transform="translate(34 294)"><ellipse cx="0" cy="-16" rx="24" ry="16" fill="${s.lin([[0, "#f0b45c"], [1, "#b86a2e"]])}"/><path d="M-12 -22 L-6 -14 M0 -24 L6 -16 M12 -22 L18 -14" stroke="#8a4a22" stroke-width="3" stroke-linecap="round" opacity="0.65"/></g>`,
    `<g transform="translate(86 294)"><ellipse cx="0" cy="-14" rx="20" ry="14" fill="${s.lin([[0, "#e8a04a"], [1, "#a45e28"]])}"/><path d="M-8 -19 L-3 -12 M2 -21 L7 -14" stroke="#7a401e" stroke-width="2.8" stroke-linecap="round" opacity="0.6"/></g>`,
    `<g transform="translate(136 294)"><rect x="-14" y="-38" width="28" height="38" rx="6" fill="#cfe8e0" opacity="0.75" stroke="#fff3dc" stroke-width="2.4"/><rect x="-16" y="-42" width="32" height="7" rx="3" fill="#c98a52"/><circle cx="-2" cy="-18" r="7" fill="#ffd166" opacity="0.8"/><circle cx="5" cy="-26" r="4" fill="#ff9f8a" opacity="0.85"/></g>`,
    // croissants & jars on shelf two
    `<g transform="translate(40 378)"><path d="M-22 0 C-22 -16 -6 -22 0 -10 C6 -22 22 -16 22 0 C12 6 -12 6 -22 0 Z" fill="${s.lin([[0, "#ffd08a"], [1, "#c9843e"]])}"/><path d="M-12 -10 Q-8 -2 -10 2 M0 -14 Q2 -4 0 2 M12 -10 Q8 -2 10 2" fill="none" stroke="#9a5c28" stroke-width="2.6" opacity="0.6"/></g>`,
    `<g transform="translate(92 378)"><rect x="-16" y="-34" width="32" height="34" rx="6" fill="#ffd6e0" opacity="0.7" stroke="#fff3dc" stroke-width="2.2"/><rect x="-18" y="-38" width="36" height="7" rx="3" fill="#c98a52"/><rect x="-16" y="-30" width="32" height="10" fill="#ff9fb0" opacity="0.6"/></g>`,
    `<g transform="translate(140 378)"><ellipse cx="0" cy="-13" rx="17" ry="13" fill="${s.lin([[0, "#f4c06a"], [1, "#c07a34"]])}"/><path d="M-8 -18 L-4 -12 M4 -20 L8 -14" stroke="#8a4a22" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/></g>`,
  );

  // brick oven on the right
  const ovenOuter = "M394 664 L394 386 A112 112 0 0 1 618 386 L618 664 Z";
  const mouthD = "M450 656 L450 552 A56 56 0 0 1 562 552 L562 656 Z";
  const mouthClip = s.clipRaw(`<path d="${mouthD}"/>`);
  s.add(
    `<path d="${ovenOuter}" fill="${s.linAt([[0, "#b5684a"], [0.5, "#8a4438"], [1, "#552634"]], 400, 280, 600, 660)}"/>`,
    `<path d="${ovenOuter}" fill="none" stroke="#3c1c2c" stroke-width="10"/>`,
    // brick detail arcs
    `<g fill="none" stroke="#e09a6a" stroke-width="3" opacity="0.32">` +
      `<path d="M412 420 Q506 368 602 420 M408 470 Q506 420 606 470 M406 522 Q506 474 608 522 M406 576 Q506 530 608 576 M406 626 Q506 586 608 626"/>` +
      [448, 500, 556, 612].map((x) => `<path d="M${x} 330 L${x} 660"/>`).join("") +
      `</g>`,
    // copper hood / vent
    `<path d="M468 286 L544 286 L528 236 L484 236 Z" fill="${s.lin([[0, "#f0b070"], [0.5, "#c07840"], [1, "#8a4a2a"]])}"/>`,
    `<rect x="478" y="206" width="56" height="32" rx="6" fill="#b06a3a"/><rect x="474" y="200" width="64" height="10" rx="4" fill="#e0a05a"/>`,
    `<rect x="390" y="652" width="228" height="18" rx="5" fill="#4a2434"/><rect x="390" y="650" width="228" height="6" fill="#8a5444"/>`,
    // glowing oven mouth
    `<path d="${mouthD}" fill="#2a1420"/>`,
    `<g clip-path="${mouthClip}">` +
      `<rect x="446" y="490" width="120" height="170" fill="${s.radAt([[0, "#fff6c8"], [0.32, "#ffd166"], [0.62, "#ff8a3c"], [1, "#8a2a24"]], 508, 602, 130)}"/>` +
      // flames inside
      flameShape(478, 654, 28, 62, "#ffdf84", "#fff6d0") +
      flameShape(534, 654, 32, 74, "#ffb347", "#fff0b0") +
      flameShape(506, 656, 24, 46, "#fff3c0") +
      // baking pie silhouette on rack
      `<rect x="468" y="598" width="80" height="5" rx="2" fill="#6a3a28"/>` +
      `<ellipse cx="508" cy="594" rx="34" ry="12" fill="#c98a3a"/><path d="M476 592 C480 566 536 566 540 592 Z" fill="${s.lin([[0, "#ffe6a0"], [0.6, "#f0b04a"], [1, "#c97a2e"]])}"/>` +
      `<path d="M486 586 L500 574 M502 588 L516 574 M518 586 L530 576" stroke="#9a5a24" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
    `<path d="${mouthD}" fill="none" stroke="#5a2e2c" stroke-width="9"/>`,
    `<path d="M444 652 L568 652" stroke="#c98a5a" stroke-width="6" stroke-linecap="round"/>`,
    // oven peel leaning on the wall
    `<g transform="translate(588 610) rotate(12)"><rect x="-4" y="-120" width="8" height="120" rx="4" fill="#a86a3a"/><ellipse cx="0" cy="-132" rx="26" ry="17" fill="#c98a52"/><ellipse cx="0" cy="-132" rx="19" ry="11" fill="#e0a86a" opacity="0.7"/></g>`,
    s.halo(508, 586, 160, "#ffb347", 0.5, 0.42),
  );

  // GRIFFIN standing behind the counter
  const fur = s.linAt([[0, "#ffe0a0"], [0.4, "#f0b061"], [0.75, "#c97a3a"], [1, "#8a4e26"]], 140, 500, 330, 680);
  const featherC = s.linAt([[0, "#fff4e0"], [0.5, "#f0dcc0"], [1, "#c9a888"]], 230, 320, 330, 470);
  s.add(
    `<g>` +
      // tail curling left
      strokePath("M152 618 C108 618 74 590 62 548", "#d98f4a", 15),
      feather(62, 548, 46, -128, 17, "#f0b061", "#a86a32") +
      feather(66, 544, 40, -160, 15, "#e09a4a", "#a86a32") +
      feather(66, 552, 38, -100, 14, "#f6c47a", "#a86a32") +
      // left wing (behind)
      [...Array(6)].map((_, i) => feather(196, 486, 178 - i * 14, -164 + i * 13, 24, ["#8a4a28", "#b5652e", "#d98a3e", "#f0aa52", "#f6c06a", "#e09a4a"][i], "#5a301c")).join("") +
      [...Array(5)].map((_, i) => feather(202, 492, 96 - i * 8, -150 + i * 15, 20, ["#e0a050", "#f6c47a", "#ffe0a0", "#f0b060", "#d98a3e"][i], "#8a4e26")).join("") +
      // right wing (behind head, up right)
      [...Array(6)].map((_, i) => feather(262, 470, 170 - i * 12, -76 - i * 12, 23, ["#8a4a28", "#b5652e", "#d98a3e", "#f0aa52", "#f6c06a", "#e09a4a"][i], "#5a301c")).join("") +
      [...Array(5)].map((_, i) => feather(258, 476, 90 - i * 7, -62 - i * 14, 19, ["#e0a050", "#f6c47a", "#ffe0a0", "#f0b060", "#d98a3e"][i], "#8a4e26")).join("") +
      // lion body
      `<ellipse cx="216" cy="598" rx="92" ry="82" fill="${fur}"/>`,
      `<ellipse cx="152" cy="636" rx="58" ry="50" fill="#c97a3a"/>`,
      `<path d="M138 660 C160 696 214 706 264 692 C224 716 162 710 140 684 Z" fill="#7a4222" opacity="0.45"/>`,
      // cream chest fluff
      `<ellipse cx="238" cy="560" rx="50" ry="56" fill="${featherC}"/>`,
      `<path d="M206 576 Q218 590 212 604 Q228 594 232 612 Q246 596 254 608 Q262 588 276 592" fill="none" stroke="#d8b898" stroke-width="3" opacity="0.6"/>`,
      // striped apron: bib + skirt
      `<path d="M190 548 L290 548 C298 584 300 624 296 666 L180 666 C178 624 182 584 190 548 Z" fill="#fff0d8"/>`,
      (() => {
        const clip = s.clipRaw(`<path d="M190 548 L290 548 C298 584 300 624 296 666 L180 666 C178 624 182 584 190 548 Z"/>`);
        let stripes = `<g clip-path="${clip}">`;
        for (let x = 178; x < 304; x += 22) stripes += `<rect x="${x}" y="540" width="11" height="132" fill="#2f9a98"/>`;
        stripes += `<path d="M184 646 Q238 660 294 646" fill="none" stroke="#e8a04a" stroke-width="5" opacity="0.7"/>`;
        stripes += `</g>`;
        return stripes;
      })(),
      strokePath("M192 548 C196 522 210 506 230 498 M288 548 C286 524 278 508 266 498", "#fff0d8", 8),
      // waist tie bow on right
      `<path d="M290 598 C322 580 344 592 334 608 C324 622 304 614 290 606 M292 606 C318 614 332 634 314 640 C300 642 292 624 290 610 Z" fill="#2f9a98"/>`,
      `<circle cx="292" cy="604" r="9" fill="#1f7a7c"/>`,
      // pocket with wooden spoon
      `<path d="M222 590 L264 590 L262 630 Q244 638 224 630 Z" fill="#f6dfb8" stroke="#c98a52" stroke-width="2.4"/>`,
      ln(246, 592, 252, 566, "#a86a3a", 4),
      `<ellipse cx="252" cy="560" rx="7" ry="10" fill="#c98a52"/>`,
      // flour smudges on apron
      `<ellipse cx="204" cy="618" rx="9" ry="5" fill="#fffaf0" opacity="0.75"/><ellipse cx="276" cy="628" rx="7" ry="4" fill="#fffaf0" opacity="0.7"/>`,
      // neck & head
      `<ellipse cx="250" cy="498" rx="34" ry="26" fill="#e8c8a0"/>`,
      // ear tufts
      `<path d="M236 392 C226 372 228 354 240 344 C248 360 254 376 256 394 Z" fill="#f4e4cc"/>`,
      `<path d="M264 388 C274 362 290 350 306 350 C296 366 286 382 278 396 Z" fill="#f4e4cc"/>`,
      `<circle cx="282" cy="424" r="56" fill="${featherC}"/>`,
      `<path d="M234 402 Q248 378 278 372 Q306 370 326 392" fill="none" stroke="#fffaf0" stroke-width="6" opacity="0.65"/>`,
      // golden beak pointing right
      `<path d="M304 408 C338 404 356 426 340 452 C334 434 320 424 300 426 Z" fill="${s.lin([[0, "#ffe08a"], [0.55, "#ffb347"], [1, "#d97a2a"]])}"/>`,
      `<path d="M306 432 C322 434 334 442 340 452 C324 448 312 444 302 438 Z" fill="#c96a2a"/>`,
      `<path d="M306 426 C320 424 330 430 336 438" fill="none" stroke="#8a4a1e" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`,
      // eyes
      `<circle cx="280" cy="406" r="13" fill="#fff8e8"/><circle cx="283" cy="406" r="8.5" fill="#e8932e"/><circle cx="284" cy="406" r="5" fill="#241420"/><circle cx="286.5" cy="403.5" r="2.2" fill="#fff"/>`,
      `<circle cx="314" cy="400" r="8" fill="#fff8e8"/><circle cx="315.5" cy="400" r="5.2" fill="#e8932e"/><circle cx="316" cy="400" r="3.2" fill="#241420"/>`,
      strokePath("M262 384 Q280 374 296 384 M306 378 Q318 374 328 384", "#8a5a34", 4.4),
      dot(262, 430, 10, "#ff9a8a", 0.45),
      // flour smudge on cheek & beak
      `<ellipse cx="252" cy="436" rx="12" ry="7" fill="#fffaf0" opacity="0.75"/><circle cx="330" cy="418" r="5" fill="#fffaf0" opacity="0.7"/>`,
      `</g>`,
  );
  // flour puffs dusting the wings
  s.add(
    ...[[104, 372, 14], [134, 396, 10], [88, 410, 8], [344, 334, 13], [372, 366, 9], [324, 372, 8], [150, 444, 9]].map(
      ([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff6e8" opacity="0.5" filter="${s.blur(2.5)}"/>`,
    ),
    ...[[116, 382, 6], [140, 404, 4], [356, 344, 5], [330, 380, 4], [76, 400, 4]].map(([x, y, r]) => dot(x, y, r, "#fffaf0", 0.8)),
  );

  // right arm holding the peel + steaming pie
  s.add(
    `<path d="M268 552 C304 546 334 566 362 588" fill="none" stroke="#e8c8a0" stroke-width="26" stroke-linecap="round"/>`,
    `<path d="M288 552 C312 552 336 568 356 584" fill="none" stroke="#fff6e6" stroke-width="8" stroke-linecap="round" opacity="0.6"/>`,
    // talons gripping peel handle
    `<g transform="translate(356 586) rotate(22)"><ellipse cx="0" cy="0" rx="16" ry="12" fill="#ffb347"/><path d="M-12 -6 L-22 -10 M-12 2 L-24 2 M-10 8 L-20 14" stroke="#c96a2a" stroke-width="5" stroke-linecap="round"/></g>`,
    // wooden peel
    `<path d="M322 566 L406 598 L402 606 L318 574 Z" fill="#b57844"/>`,
    `<path d="M404 592 C448 578 500 592 500 620 C500 648 446 662 398 646 Z" fill="${s.lin([[0, "#e0a86a"], [1, "#a06434"]])}"/>`,
    `<ellipse cx="452" cy="620" rx="46" ry="24" fill="#c98a52"/>`,
    // golden pie on peel
    s.halo(452, 566, 92, "#ffd27a", 0.5, 0.4),
    `<ellipse cx="452" cy="608" rx="58" ry="17" fill="#f6e2c0"/>`,
    `<ellipse cx="452" cy="604" rx="50" ry="14" fill="#e8a04a"/>`,
    `<path d="M404 600 C408 556 496 556 500 600 Z" fill="${s.linAt([[0, "#fff0b0"], [0.45, "#ffc85a"], [1, "#d98a2e"]], 404, 556, 500, 604)}"/>`,
    // lattice crust
    `<g fill="none" stroke="#b0682a" stroke-width="4.5" stroke-linecap="round" opacity="0.75">` +
      `<path d="M414 594 C428 566 476 566 490 594 M420 578 C438 572 466 572 484 578 M424 592 Q452 564 480 592 M452 566 L452 600 M430 570 Q452 584 474 570"/>` +
      `</g>`,
    `<path d="M404 598 C412 610 424 612 432 604 C442 614 462 614 472 604 C482 612 494 610 500 598" fill="none" stroke="#f0b050" stroke-width="7" stroke-linecap="round"/>`,
    // steam & sparkles
    steam(432, 556, 96, "#fff6e6", 11, 18, 0.5),
    steam(472, 556, 80, "#fff6e6", 9, 15, 0.45),
    sparkle(438, 486, 6, "#ffe08a", 0.9),
    sparkle(490, 502, 5, "#fff3c0", 0.85),
  );

  // COUNTER foreground
  s.add(
    `<rect x="0" y="662" width="600" height="140" fill="${s.lin([[0, "#9a5c3e"], [0.25, "#7a4232"], [0.7, "#5a2e2c"], [1, "#3a1e28"]])}"/>`,
    `<rect x="0" y="660" width="600" height="18" fill="#c98a56"/>`,
    `<rect x="0" y="660" width="600" height="6" fill="#f0b87a" opacity="0.8"/>`,
    // wooden plank lines
    `<path d="M0 712 L600 712 M0 756 L600 756 M120 678 L108 800 M330 678 L336 800 M510 678 L528 800" stroke="#3c1e26" stroke-width="3" opacity="0.45"/>`,
    // checkered cloth draped over the left of counter
    `<path d="M0 680 L214 680 C214 720 196 758 176 800 L0 800 Z" fill="#f6e8cc"/>`,
    (() => {
      const clip = s.clipRaw(`<path d="M0 680 L214 680 C214 720 196 758 176 800 L0 800 Z"/>`);
      let g = `<g clip-path="${clip}">`;
      for (let x = -10; x < 230; x += 32) g += `<rect x="${x}" y="676" width="16" height="130" fill="#2f9a98" opacity="0.85"/>`;
      for (let y = 692; y < 810; y += 32) g += `<rect x="-4" y="${y}" width="230" height="15" fill="#e8a04a" opacity="0.5"/>`;
      g += `</g>`;
      return g;
    })(),
    // flour sack, bowl, rolling pin on the left counter
    `<g transform="translate(70 738)">` +
      `<path d="M-34 30 C-40 -6 -32 -30 -16 -34 L16 -34 C32 -30 40 -6 34 30 Z" fill="${s.lin([[0, "#fff6e2"], [1, "#e2c8a2"]])}"/>` +
      `<path d="M-16 -34 C-22 -48 -10 -52 -6 -42 C0 -54 14 -50 12 -38 C20 -42 24 -34 16 -30 Z" fill="#f0dcc0"/>` +
      `<path d="M-14 -22 Q0 -16 14 -22" fill="none" stroke="#b08a5a" stroke-width="3.4" stroke-linecap="round"/>` +
      `<ellipse cx="-6" cy="8" rx="9" ry="5" fill="#f0dcc0" opacity="0.8"/>` +
      `</g>`,
    `<g transform="translate(164 722)">` +
      `<ellipse cx="0" cy="12" rx="46" ry="13" fill="#2a1622" opacity="0.4"/>` +
      `<path d="M-42 -8 C-40 26 40 26 42 -8 Z" fill="${s.lin([[0, "#fff2dc"], [1, "#d8b88c"]])}"/>` +
      `<ellipse cx="0" cy="-8" rx="42" ry="14" fill="#fff8ea"/><ellipse cx="0" cy="-6" rx="34" ry="10" fill="#f6dfb8"/>` +
      `<path d="M-20 -6 C-8 -18 12 -18 22 -4 C10 6 -10 6 -20 -6 Z" fill="#ffe6b8"/>` +
      `<ellipse cx="-2" cy="-8" rx="5" ry="3" fill="#e8c48a"/>` +
      `</g>`,
    `<g transform="translate(300 716) rotate(-8)">` +
      `<rect x="-74" y="-9" width="148" height="18" rx="9" fill="${s.lin([[0, "#e8b274"], [1, "#b06e3c"]])}"/>` +
      `<rect x="-92" y="-7" width="26" height="14" rx="7" fill="#c98a52"/><rect x="66" y="-7" width="26" height="14" rx="7" fill="#c98a52"/>` +
      `</g>`,
    // tray of little pies bottom right
    `<g transform="translate(492 742)">` +
      `<ellipse cx="0" cy="14" rx="88" ry="18" fill="#2a1622" opacity="0.45"/>` +
      `<rect x="-84" y="-10" width="168" height="28" rx="10" fill="#4a2a38"/><rect x="-84" y="-10" width="168" height="8" rx="4" fill="#8a5a4a"/>` +
      [[-52, -18, 26], [2, -22, 28], [54, -16, 24]].map(([px, py, r], i) =>
        `<g transform="translate(${px} ${py})">` +
          `<ellipse cx="0" cy="${r * 0.22}" rx="${r}" ry="${r * 0.32}" fill="#e8c088"/>` +
          `<path d="M${-r * 0.86} ${r * 0.14} C${-r * 0.82} ${-r * 0.8} ${r * 0.82} ${-r * 0.8} ${r * 0.86} ${r * 0.14} Z" fill="${["#ffc85a", "#ffb347", "#ffd27a"][i]}"/>` +
          `<path d="M${-r * 0.4} ${-r * 0.12} Q0 ${-r * 0.44} ${r * 0.4} ${-r * 0.12} M0 ${-r * 0.5} L0 ${r * 0.12}" fill="none" stroke="#b0682a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
        `</g>`,
      ).join("") +
      `</g>`,
    steam(392, 704, 60, "#fff1e0", 8, 10, 0.4),
    // scattered flour
    scatter(12305, 22, [20, 676, 220, 760], ["#fff6e8"], 1.6, 4.4, 0.35, 0.8),
    dust(12306, 30, [90, 620], [560, 500], 110, ["#ffe9a8", "#fff6e8", "#ffd0a0"], { rMax: 2.6, sparkle: 0.25, oMin: 0.3, oMax: 0.85 }),
  );
  // warm highlight sparkles
  s.add(sparkle(396, 570, 6, "#fff6d8", 0.9), sparkle(520, 430, 5, "#ffe08a", 0.8), sparkle(390, 240, 4.6, "#ffe08a", 0.7));
  s.vignette(0.4, "#140a1e");
}

/* ================================================================== */
/* 124 — The Phoenix's Tailor                                          */
/* ================================================================== */

export function card124(s: Scene): void {
  const wall = s.lin([
    [0, "#111838"],
    [0.4, "#202050"],
    [0.75, "#3a1f4c"],
    [1, "#170f30"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(s.halo(320, 430, 340, "#ff9a5a", 0.3, 0.45));
  // subtle wallpaper diamond pattern
  s.add(
    `<g stroke="#6a5a9a" stroke-width="1.4" opacity="0.18" fill="none">` +
      [120, 200, 280, 360, 440, 520, 600].map((x) => `<path d="M${x - 80} 0 L${x + 80} 720 M${x + 80} 0 L${x - 80} 720"/>`).join("") +
      `</g>`,
  );

  // arched dusk window left
  const winD = "M30 334 L30 178 Q30 86 138 52 Q246 86 246 178 L246 334 Z";
  const wClip = s.clipRaw(`<path d="${winD}"/>`);
  s.add(
    `<g clip-path="${wClip}">` +
      `<rect x="26" y="48" width="224" height="292" fill="${s.lin([[0, "#141a52"], [0.42, "#3a347c"], [0.72, "#a04e86"], [0.92, "#f08a6a"], [1, "#ffc47a"]])}"/>` +
      starfield(12401, 26, [30, 54, 246, 240], ["#fff6d8", "#ffe6a0", "#d8c8ff"], { rMax: 1.8, sparkle: 0.24, sparkleR: 4.6 }) +
      crescent(190, 126, 22, "#ffe8a8", -30) +
      // pastel rainbow arc
      `<g fill="none" stroke-width="7" opacity="0.72">` +
        `<path d="M24 320 Q110 180 260 270" stroke="#ff8fa3"/>` +
        `<path d="M24 334 Q112 196 260 286" stroke="#ffd166"/>` +
        `<path d="M24 348 Q114 212 260 302" stroke="#8fe0c0"/>` +
        `<path d="M24 362 Q116 228 260 318" stroke="#9ab8ff"/>` +
        `<path d="M24 376 Q118 244 260 334" stroke="#c9a8ff"/>` +
      `</g>` +
      cloud(84, 300, 120, "#ffb0a0", 0.55) +
      cloud(200, 322, 110, "#ffd0a8", 0.5) +
      cityRow(12402, 336, "#2a1a4a", "#ffd27a", 6, 28, 58, 0.7, 1, ["#3a2058", "#40204e"]) +
      `</g>`,
    `<path d="${winD}" fill="none" stroke="#5a3a5e" stroke-width="14"/>`,
    `<path d="${winD}" fill="none" stroke="#c99a5a" stroke-width="5"/>`,
    `<path d="M138 52 L138 334 M30 206 L246 206" stroke="#5a3a5e" stroke-width="7"/>`,
    `<rect x="20" y="330" width="236" height="12" rx="4" fill="#6a4660"/><rect x="16" y="326" width="244" height="6" rx="3" fill="#c99a5a"/>`,
  );
  s.add(lightShaft(s, [[60, 250], [200, 290], [420, 650], [50, 690]], "#ffb8b0", 0.09, 16));

  // fabric shelves on right
  const boltCols = ["#e2556a", "#ffb347", "#3fa6a0", "#7a86e0", "#b06ad0", "#ffd98a", "#6fc08a"];
  let shelfR = `<rect x="440" y="98" width="168" height="330" fill="#1a1436" opacity="0.75"/>`;
  [96, 200, 304, 408].forEach((y, i) => {
    shelfR += `<rect x="434" y="${y}" width="176" height="12" rx="3" fill="#5a3a44"/><rect x="434" y="${y}" width="176" height="4" fill="#a86a52" opacity="0.8"/>`;
    for (let j = 0; j < 5; j++) {
      const bx = 452 + j * 31;
      const c = boltCols[(i * 2 + j) % boltCols.length];
      shelfR += `<g transform="translate(${bx} ${y - 4})"><rect x="-11" y="-62" width="22" height="62" rx="6" fill="${c}"/><ellipse cx="0" cy="-62" rx="11" ry="5" fill="${c}"/><ellipse cx="0" cy="-62" rx="6" ry="2.8" fill="#fff6e0" opacity="0.45"/><rect x="-11" y="-16" width="22" height="5" fill="#fff6e0" opacity="0.35"/></g>`;
    }
  });
  shelfR += `<rect x="436" y="90" width="176" height="12" rx="4" fill="#6a4652"/>`;
  s.add(shelfR);
  // hanging spools & scissors on wall pegs
  s.add(
    ln(292, 96, 292, 126, "#c99a5a", 2.4),
    spool(292, 146, 22, 34, "#e2556a"),
    ln(348, 120, 348, 146, "#c99a5a", 2.4),
    spool(348, 166, 20, 32, "#ffd166"),
    ln(316, 172, 316, 194, "#c99a5a", 2.2),
    `<g transform="translate(316 216) rotate(20)"><path d="M-16 -14 L16 14 M-16 14 L16 -14" stroke="#ffe0a0" stroke-width="5" stroke-linecap="round"/><circle cx="-22" cy="-16" r="9" fill="none" stroke="#ffd166" stroke-width="5"/><circle cx="-22" cy="16" r="9" fill="none" stroke="#ffd166" stroke-width="5"/></g>`,
  );
  // warm hanging lantern top right corner
  s.add(
    ln(566, 0, 566, 54, "#8a6a52", 2.4),
    s.halo(566, 86, 92, "#ffc46a", 0.42, 0.36),
    `<g transform="translate(566 82)"><path d="M-16 -12 Q0 -30 16 -12 Z" fill="#b5743a"/><rect x="-14" y="-10" width="28" height="36" rx="6" fill="${s.lin([[0, "#fff3c0"], [1, "#f0a04a"]])}" stroke="#8a5a2a" stroke-width="3"/><rect x="-16" y="24" width="32" height="7" rx="3" fill="#b5743a"/><circle cx="0" cy="8" r="7" fill="#fffbe6" opacity="0.9"/></g>`,
  );

  // PHOENIX perched on tailor's stand
  const flame = s.linAt([[0, "#ffe08a"], [0.35, "#ffb347"], [0.7, "#ff6a5a"], [1, "#c93a6a"]], 120, 380, 320, 660);
  s.add(
    `<g>` +
      // wooden stand
      `<path d="M124 800 L124 660 C124 600 150 566 192 562" fill="none" stroke="#3a2030" stroke-width="16" stroke-linecap="round"/>`,
      `<path d="M124 800 L124 660 C124 600 150 566 192 562" fill="none" stroke="#8a5a4a" stroke-width="10" stroke-linecap="round"/>`,
      `<ellipse cx="124" cy="800" rx="64" ry="13" fill="#2a1626"/><ellipse cx="124" cy="796" rx="58" ry="10" fill="#6a4038"/>`,
      `<path d="M130 682 C104 668 84 672 70 686" fill="none" stroke="#8a5a4a" stroke-width="8" stroke-linecap="round"/>`,
    `</g>`,
  );
  // long flame tail feathers flowing down-left and curling along bottom
  const tailFeathers: Array<[string, string, string]> = [
    ["M186 534 C130 580 60 600 44 674 C48 724 94 752 150 738", "#ff7a5a", "#ffe08a"],
    ["M178 540 C120 604 78 660 92 726 C104 762 164 766 212 742", "#ffb347", "#fff0b0"],
    ["M172 530 C94 556 46 618 58 684 C68 730 110 742 136 724", "#e2556a", "#ffb09a"],
    ["M196 540 C160 610 148 680 186 738 C214 772 278 762 310 730", "#ff9a4a", "#ffe08a"],
    ["M188 546 C180 622 210 686 266 712 C304 728 346 716 366 690", "#d94a78", "#ffd0a0"],
  ];
  s.add(
    ...tailFeathers.map(
      ([d, c, hi]) =>
        strokePath(d, "#7a1e3e", 26, 'opacity="0.55"') +
        strokePath(d, c, 20) +
        strokePath(d, hi, 5, 'opacity="0.65"') +
        `<circle cx="${d.split(" ").slice(-2)[0]}" cy="${d.split(" ").slice(-2)[1]}" r="11" fill="${c}"/>`,
    ),
    sparkle(44, 660, 8, "#ffe08a", 0.9, 15),
    sparkle(92, 730, 7, "#ffd0a0", 0.85, -10),
    sparkle(318, 722, 8, "#ffe08a", 0.9, 20),
    sparkle(366, 690, 6, "#ffd0a0", 0.8, 0),
  );
  // tail flame tips
  s.add(flameShape(44, 654, 26, 48, "#ffb347", "#fff0b0"), flameShape(58, 690, 24, 42, "#ff7a5a", "#ffd0a0"), flameShape(366, 682, 26, 46, "#ff9a4a", "#ffe9a8"));
  // body
  const phx = `<g>` +
    // far wing behind
    [...Array(4)].map((_, i) => feather(176, 452, 96 - i * 10, -170 - i * 14, 19, ["#ff8a5a", "#ffb347", "#ffe08a", "#ff6a6a"][i], "#c93a4a")).join("") +
    // body
    `<ellipse cx="196" cy="474" rx="60" ry="76" fill="${s.linAt([[0, "#ffe08a"], [0.35, "#ffb347"], [0.72, "#ff6a5a"], [1, "#c93a5a"]], 150, 410, 250, 546)}" transform="rotate(-12 196 474)"/>` +
    // scalloped chest feathers
    `<path d="M214 452 C238 472 238 520 208 548 C188 560 166 562 154 552 C170 542 172 526 160 514 C178 510 188 494 180 478 C196 480 208 468 214 452 Z" fill="#fff0c8" opacity="0.9"/>` +
    `<g fill="none" stroke="#e8a04a" stroke-width="3" opacity="0.55"><path d="M182 492 Q196 500 194 514 M196 474 Q210 482 208 496 M204 518 Q216 528 212 542"/></g>` +
    // legs & talons gripping perch
    `<path d="M186 540 L182 566 M206 540 L212 564" stroke="#e8a03a" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M170 566 Q182 558 194 566 M200 564 Q212 556 224 564" fill="none" stroke="#e8a03a" stroke-width="6" stroke-linecap="round"/>` +
    // head
    `<circle cx="258" cy="392" r="42" fill="${s.linAt([[0, "#ffd27a"], [0.45, "#ff9a52"], [1, "#e2555a"]], 228, 352, 292, 428)}"/>` +
    // crest flames
    `<path d="M244 358 C236 326 252 300 276 286 C268 312 274 330 292 342 C282 350 270 356 262 364 Z" fill="#ffb347"/>` +
    `<path d="M262 356 C270 326 294 310 320 308 C302 326 298 342 306 356 Z" fill="#ff6a5a"/>` +
    `<path d="M236 364 C214 342 208 320 214 300 C226 318 240 330 254 338 Z" fill="#ffd166"/>` +
    `<path d="M250 356 C250 334 264 314 284 304" fill="none" stroke="#fff0b0" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>` +
    // beak (slightly open, singing)
    `<path d="M292 386 C320 384 338 396 330 412 C318 402 306 398 292 398 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#e89a3a"]])}"/>` +
    `<path d="M292 402 C310 402 322 408 326 414 C312 418 300 416 290 410 Z" fill="#c96a2a"/>` +
    `<path d="M296 398 L330 410" stroke="#8a4a1e" stroke-width="2.4" opacity="0.7"/>` +
    // eye
    `<circle cx="268" cy="382" r="11" fill="#fff6e0"/><circle cx="270" cy="382" r="7.5" fill="#2a9a9a"/><circle cx="270.5" cy="382" r="4.4" fill="#161428"/><circle cx="272.5" cy="379.5" r="2.1" fill="#fff"/>` +
    strokePath("M252 368 Q266 360 282 366", "#a83a3a", 3.8) +
    dot(250, 406, 9, "#ff9a9a", 0.5) +
    `</g>`;
  s.add(s.halo(244, 420, 190, "#ffb347", 0.42, 0.42), phx);

  // raised wing holding golden needle
  s.add(
    [...Array(5)].map((_, i) => feather(206, 456, 104 - i * 8, -32 - i * 14, 21, ["#ffb347", "#ffd166", "#ff8a5a", "#ffe6a0", "#ff6a5a"][i], "#c93a4a")).join(""),
    feather(232, 448, 92, -22, 20, "#ffd166", "#c96a3a"),
    // wing tip "hand" & golden needle
    `<g transform="translate(322 414) rotate(-28)">` +
      `<path d="M-28 -14 C-8 -28 14 -22 24 -4 C12 8 -12 10 -28 2 Z" fill="#ffb347"/>` +
      `<rect x="14" y="-3.4" width="88" height="6.8" rx="3.4" fill="${s.lin([[0, "#fff3c0"], [1, "#d99a3a"]])}"/>` +
      `<ellipse cx="96" cy="0" rx="5" ry="4.4" fill="none" stroke="#ffe08a" stroke-width="2.4"/>` +
      `<path d="M14 0 L24 0" stroke="#fff6d8" stroke-width="2" opacity="0.7"/>` +
      `</g>`,
    s.halo(386, 384, 54, "#ffe08a", 0.5, 0.38),
  );

  // glowing stitched scarf floating to the right
  const scarfD = "M342 380 C398 352 452 350 500 382 C536 408 546 446 512 470 C478 492 446 512 474 552 C494 580 538 582 566 600";
  s.add(
    `<g filter="${s.glow(5, 2)}">` +
      strokePath(scarfD, "#8a2a3e", 50, 'opacity="0.6"') +
      strokePath(scarfD, s.linAt([[0, "#ffd166", 1], [0.35, "#ff8a5a", 1], [0.7, "#e2556a", 1], [1, "#b03a8a", 1]], 340, 360, 566, 600), 42) +
      strokePath(scarfD, "#ffe6a0", 8, 'opacity="0.5" transform="translate(-8 -10)"') +
      strokePath(scarfD, "#fff6d8", 3.4, 'stroke-dasharray="11 10" opacity="0.95"') +
    `</g>`,
    // fringe tassels at scarf end
    `<g stroke="#ffd166" stroke-width="4.4" stroke-linecap="round" fill="none">` +
      `<path d="M562 602 L578 624 M568 598 L586 616 M556 606 L568 630 M562 610 L574 638 M568 606 L582 632"/>` +
      `</g>`,
    // scarf folds & stripes
    strokePath("M448 366 C462 382 464 400 452 414 M500 470 C510 484 508 500 496 512", "#fff0c0", 3.4, 'opacity="0.6"'),
    `<path d="M510 408 L522 392 M516 436 L532 424 M490 492 L504 480 M474 516 L488 508" stroke="#fff0c0" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`,
    // sparkles & embers
    sparkle(420, 340, 8, "#fff6d8", 0.95, 12),
    sparkle(496, 368, 6, "#ffe08a", 0.9, -8),
    sparkle(548, 430, 7, "#ffe08a", 0.85, 14),
    sparkle(540, 520, 6, "#ffd0a0", 0.8, 0),
    sparkle(458, 470, 5, "#fff6d8", 0.8, 22),
  );
  // floating rainbow ribbon in the air (tailor's measuring ribbon)
  s.add(
    strokePath("M270 270 C322 238 380 248 404 286 C420 314 396 344 366 330", "#ff9fb8", 9) +
    strokePath("M276 282 C324 252 372 260 394 292", "#ffd166", 6) +
    strokePath("M282 294 C324 266 364 272 384 300", "#8fe0c0", 5) +
    strokePath("M288 306 C324 280 356 284 376 308", "#9ab8ff", 4),
  );
  s.add(dust(12403, 34, [120, 560], [520, 340], 130, ["#ffe08a", "#ffb347", "#ff8a5a", "#fff3cf"], { rMax: 3, sparkle: 0.32, oMin: 0.35, oMax: 0.95 }));

  // TAILOR'S TABLE foreground
  s.add(
    `<rect x="0" y="686" width="600" height="114" fill="${s.lin([[0, "#8a5040"], [0.3, "#6a3a3a"], [1, "#3a1e34"]])}"/>`,
    `<rect x="0" y="684" width="600" height="16" fill="#c98a5a"/><rect x="0" y="684" width="600" height="5" fill="#ffc890" opacity="0.8"/>`,
    `<path d="M0 730 L600 730 M0 768 L600 768 M150 700 L132 800 M420 700 L436 800" stroke="#3c2030" stroke-width="3" opacity="0.4"/>`,
    // fabric bolt on table
    `<g transform="translate(128 736) rotate(-4)">` +
      `<rect x="-78" y="-22" width="156" height="44" rx="22" fill="${s.lin([[0, "#3fb0a8"], [1, "#1f7482"]])}"/>` +
      `<ellipse cx="78" cy="0" rx="16" ry="22" fill="#2a8a94"/><ellipse cx="78" cy="0" rx="8" ry="12" fill="#bfe8e0"/><ellipse cx="78" cy="0" rx="3.4" ry="5" fill="#2a8a94"/>` +
      `<path d="M-56 -12 Q0 -22 50 -12" fill="none" stroke="#8fe0d8" stroke-width="4" opacity="0.55"/>` +
      `</g>`,
    spool(292, 722, 26, 40, "#e2556a"),
    spool(332, 736, 22, 34, "#ffd166"),
    spool(250, 744, 18, 28, "#8a7ae0"),
    // tomato pincushion
    `<g transform="translate(438 724)">` +
      `<ellipse cx="0" cy="22" rx="36" ry="9" fill="#1a0f26" opacity="0.45"/>` +
      `<path d="M-34 14 C-38 -14 -18 -28 0 -28 C18 -28 38 -14 34 14 C22 26 -22 26 -34 14 Z" fill="${s.lin([[0, "#ff7a7a"], [1, "#c9344e"]])}"/>` +
      `<path d="M-10 -28 L0 -40 L10 -28 L2 -22 Z" fill="#3f9a6a"/>` +
      `<g stroke-linecap="round"><path d="M-16 -10 L-24 -34" stroke="#ffe6a0" stroke-width="3.4"/><circle cx="-24" cy="-36" r="5" fill="#ffd166"/><path d="M10 -14 L22 -38" stroke="#8fe0d0" stroke-width="3.4"/><circle cx="22" cy="-40" r="5" fill="#8fe0d0"/><path d="M0 -18 L2 -44" stroke="#ffb0d0" stroke-width="3.4"/><circle cx="2" cy="-46" r="5" fill="#ffb0d0"/></g>` +
      `</g>`,
    // golden scissors
    `<g transform="translate(534 734) rotate(-18)">` +
      `<path d="M-40 -18 L32 8 M-40 18 L34 -6" stroke="#ffe0a0" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M-40 -18 L32 8" stroke="#c98a3a" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="-46" cy="-22" r="11" fill="none" stroke="#ffd166" stroke-width="6"/><circle cx="-46" cy="22" r="11" fill="none" stroke="#ffd166" stroke-width="6"/>` +
      `<circle cx="10" cy="2" r="4" fill="#8a5a2a"/>` +
      `</g>`,
    // measuring tape trailing over the table edge
    strokePath("M0 714 C46 706 82 722 96 748 C108 774 80 794 48 786", "#ffe0a0", 7) +
    strokePath("M0 714 C46 706 82 722 96 748 C108 774 80 794 48 786", "#b07a3a", 1.6, 'stroke-dasharray="3 7"'),
  );
  s.vignette(0.4, "#08061a");
}

/* ================================================================== */
/* 125 — The Sea Serpent's Knot                                        */
/* ================================================================== */

export function card125(s: Scene): void {
  const sky = s.lin([
    [0, "#0e1442"],
    [0.28, "#282268"],
    [0.56, "#5a3486"],
    [0.78, "#c65e8a"],
    [1, "#ffb072"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(12501, 54, [0, 0, 600, 232], ["#fff6d8", "#ffe6a0", "#d8c8ff"], { rMax: 1.9, sparkle: 0.24, sparkleR: 5.5, oMin: 0.25, oMax: 0.95 }));
  s.add(s.halo(126, 124, 160, "#ffe6b0", 0.58, 0.38));
  s.add(`<circle cx="126" cy="124" r="46" fill="${s.radAt([[0, "#fffbe6"], [0.6, "#ffe6a0"], [1, "#ffc46a"]], 126, 124, 48)}" filter="${s.glow(10, 2)}"/>`);
  s.add(
    `<circle cx="112" cy="112" r="11" fill="#f0c878" opacity="0.4"/><circle cx="140" cy="140" r="8" fill="#f0c878" opacity="0.35"/><circle cx="106" cy="144" r="5" fill="#f0c878" opacity="0.3"/>`,
    cloud(248, 96, 138, "#6a4a96", 0.45),
    cloud(478, 144, 180, "#7a4a92", 0.5),
    cloud(88, 226, 164, "#e08a9a", 0.55),
    cloud(430, 230, 168, "#f09a92", 0.55),
    cloud(548, 252, 100, "#ffb89a", 0.45),
    gull(300, 176, 0.46, "#3a2a5e", 0.6, 3),
    gull(336, 162, 0.34, "#3a2a5e", 0.5, 3),
  );
  // distant island silhouettes
  s.add(
    `<path d="M0 300 Q44 274 96 286 Q140 270 196 294 Q226 284 250 300 Z" fill="#2a2458"/>`,
    `<path d="M426 300 Q448 262 492 252 Q516 246 530 264 Q552 236 580 248 Q596 260 602 300 Z" fill="#2c265a"/>`,
    `<path d="M486 252 Q504 232 522 244 Q546 226 566 242 Q582 240 600 286 L600 300 L420 300 Z" fill="#3a2a60" opacity="0.55"/>`,
    waveBand(292, 4, 130, "#b05a82", 0.4, 312, { opacity: 0.55 }),
  );
  // sea layers
  s.add(
    waveBand(298, 5, 130, s.lin([[0, "#4a4a94"], [1, "#203e7e"]]), 0.2, 820),
    waveBand(332, 8, 150, "#223e80", 1.3, 820),
    waveBand(382, 10, 170, "#1a407c", 0.4, 820),
    waveBand(446, 12, 190, "#153c76", 2.1, 820),
    waveBand(516, 14, 210, "#113468", 0.8, 820),
    waveBand(596, 16, 230, "#0e2e5e", 2.5, 820),
    waveBand(682, 18, 250, "#0b2854", 1.5, 820),
    waveBand(752, 14, 220, "#082046", 0.3, 820),
  );
  // moon glitter on the water
  let glitter = `<g fill="#ffe6a0">`;
  for (let i = 0; i < 11; i++) {
    const y = 310 + i * 17;
    const w = 18 + i * 5.5;
    glitter += `<ellipse cx="${f(126 + Math.sin(i * 1.7) * 10)}" cy="${y}" rx="${f(w)}" ry="${f(2 + i * 0.28)}" opacity="${f(0.62 - i * 0.045)}"/>`;
  }
  glitter += `</g>`;
  s.add(glitter);
  // wave highlights
  s.add(
    `<g fill="none" stroke="#8fc8e8" stroke-linecap="round" opacity="0.35">` +
      `<path d="M40 356 Q70 346 100 356 M470 372 Q510 360 550 372 M210 420 Q250 408 290 420 M60 470 Q104 456 148 470 M390 500 Q436 486 482 500 M150 560 Q200 546 250 560 M440 600 Q490 584 540 600 M40 656 Q96 640 152 656 M330 706 Q396 688 462 706 M160 776 Q230 758 300 776" stroke-width="3.6"/>` +
      `</g>`,
  );

  // SERPENT — rising from the waves, tail tied into a bow
  s.add(s.halo(360, 440, 240, "#6fe8c8", 0.24, 0.48));
  const jade = s.linAt([[0, "#a8f6d2"], [0.32, "#54ccaa"], [0.66, "#238e88"], [1, "#125868"]], 110, 300, 520, 620);
  const jadeD = s.linAt([[0, "#3ab89c"], [0.5, "#1d7c7c"], [1, "#0f4a5e"]], 120, 330, 520, 620);
  const mint = "#c8fbe4";
  // far splash & tail fin
  s.add(
    `<path d="M492 592 C520 580 552 592 560 618 C540 640 504 636 488 616 Z" fill="${s.lin([[0, "#ffb08a"], [0.5, "#ff7a7e"], [1, "#c93a64"]])}"/>`,
    strokePath("M506 604 C522 600 538 604 548 614 M500 614 C518 616 532 622 542 630", "#ffd6b8", 3.4, 'opacity="0.6"'),
  );
  // neck & rising body
  s.add(
    strokePath("M158 334 C124 390 110 456 130 536", "#0d4056", 54),
    strokePath("M158 334 C124 390 110 456 130 536", jade, 42),
    strokePath("M306 560 C308 486 344 438 408 430", "#0d4056", 54),
    strokePath("M306 560 C308 486 344 438 408 430", jade, 42),
    // bow upper loop
    strokePath("M410 430 C414 350 468 306 512 330 C552 352 546 406 486 426 C458 436 432 436 412 432", "#0d4056", 46),
    strokePath("M410 430 C414 350 468 306 512 330 C552 352 546 406 486 426 C458 436 432 436 412 432", jade, 34),
    // bow lower loop
    strokePath("M410 432 C402 506 452 558 500 542 C542 526 540 468 486 446", "#0d4056", 46),
    strokePath("M410 432 C402 506 452 558 500 542 C542 526 540 468 486 446", jade, 34),
    // tail end
    strokePath("M414 444 C464 492 512 550 512 602", "#0d4056", 42),
    strokePath("M414 444 C464 492 512 550 512 602", jadeD, 30),
    // lighter belly strokes along body
    strokePath("M154 344 C122 396 112 452 126 522", mint, 9, 'opacity="0.4"'),
    strokePath("M302 548 C306 482 342 442 398 430", mint, 9, 'opacity="0.4"'),
    strokePath("M428 376 C446 336 488 320 516 344", mint, 7, 'opacity="0.35"'),
    strokePath("M438 512 C468 544 508 536 518 496", mint, 7, 'opacity="0.35"'),
    // scales & spots
    dot(140, 388, 7, "#b8fbe0", 0.45) + dot(126, 436, 8, "#b8fbe0", 0.4) + dot(128, 486, 6, "#b8fbe0", 0.4) +
      dot(320, 500, 8, "#b8fbe0", 0.42) + dot(346, 462, 6, "#b8fbe0", 0.42) +
      dot(486, 330, 6, "#b8fbe0", 0.4) + dot(528, 370, 7, "#b8fbe0", 0.35) + dot(478, 530, 6, "#b8fbe0", 0.38) + dot(520, 494, 5, "#b8fbe0", 0.35),
    // dorsal fins
    ...[
      [136, 380, -124, 22],
      [124, 428, -112, 22],
      [122, 476, -104, 20],
      [300, 514, 190, 20],
      [322, 470, 214, 20],
      [458, 308, -70, 22],
      [506, 326, -30, 22],
      [534, 540, 48, 22],
      [496, 556, 86, 20],
    ].map(([fx, fy, ang, sz]) =>
      `<g transform="translate(${fx} ${fy}) rotate(${ang})"><path d="M${-sz * 0.5} 6 Q${-sz * 0.16} ${-sz * 0.5} 0 ${-sz} Q${sz * 0.3} ${-sz * 0.4} ${sz * 0.5} 6 Z" fill="${s.lin([[0, "#ffcf9a"], [1, "#f06a6e"]], 0, 0, 0, 1)}"/></g>`,
    ),
  );
  // ribbon tied around the knot
  s.add(
    `<ellipse cx="410" cy="432" rx="36" ry="31" fill="${jade}"/>`,
    `<ellipse cx="410" cy="438" rx="34" ry="12" fill="none" stroke="#ff8a7a" stroke-width="11"/>`,
    `<path d="M390 446 C352 456 326 446 306 456 C326 466 360 468 394 458 Z" fill="#ff9a8a"/>`,
    `<path d="M398 450 C374 478 368 504 380 522 C388 498 402 478 420 460 Z" fill="#e8606e"/>`,
    `<path d="M392 444 C372 434 346 432 326 442 C348 446 368 452 388 456 Z" fill="#ffb39a"/>`,
    `<circle cx="410" cy="438" r="12" fill="#e8606e"/><circle cx="410" cy="436" r="6" fill="#ffb39a"/>`,
    // head of the serpent
    `<path d="M148 280 C128 276 112 288 104 306 C124 300 140 302 152 312 Z" fill="#2fa89a"/>`,
    `<path d="M160 268 C148 242 150 222 166 208 C168 228 176 246 188 262 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#f08a4a"]])}"/>`,
    `<path d="M196 262 C196 236 212 218 236 212 C226 228 222 244 224 264 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#f08a4a"]])}"/>`,
    `<ellipse cx="186" cy="300" rx="60" ry="48" fill="${jade}"/>`,
    `<ellipse cx="232" cy="318" rx="40" ry="31" fill="${s.linAt([[0, "#c8fbe4"], [0.5, "#62d4b0"], [1, "#2a968e"]], 200, 288, 266, 346)}"/>`,
    // eye
    `<circle cx="204" cy="288" r="15" fill="#fff8e8"/><circle cx="207" cy="289" r="9.6" fill="#f0a83a"/><circle cx="208" cy="289" r="5.6" fill="#161a30"/><circle cx="210.4" cy="286.4" r="2.5" fill="#fff"/>`,
    strokePath("M186 268 Q204 258 226 268", "#1b6a68", 4.6),
    strokePath("M192 302 Q204 308 218 302", "#1b6a68", 3, 'opacity="0.5"'),
    dot(188, 320, 10, "#ff9a9a", 0.5),
    dot(178, 326, 2.6, "#2a8a84", 0.6) + dot(186, 332, 2.2, "#2a8a84", 0.55),
    // nostril & big smile
    strokePath("M254 304 Q258 298 254 294", "#1b6a68", 3.8),
    `<path d="M222 330 Q246 348 268 330 Q246 336 222 330 Z" fill="#7a2a4a"/>`,
    `<path d="M226 333 Q246 344 264 333 Q246 340 226 333 Z" fill="#ff9a9a"/>`,
    strokePath("M222 329 Q246 350 268 329", "#124a54", 4.4),
    `<path d="M262 330 L264 340 L270 332 Z" fill="#fff6e0"/>`,
  );
  // splashes where the body meets the sea
  s.add(
    `<g fill="none" stroke="#c8ecff" stroke-linecap="round">` +
      `<path d="M98 540 Q128 524 158 540 M104 552 Q130 542 154 552" stroke-width="4.5" opacity="0.75"/>` +
      `<path d="M272 566 Q306 548 342 566 M280 580 Q308 568 338 580" stroke-width="4.5" opacity="0.75"/>` +
      `</g>`,
    ...[[92, 524, 4], [108, 512, 3.4], [146, 516, 3.8], [160, 530, 3], [272, 550, 3.8], [288, 536, 3.2], [330, 548, 3.6], [350, 556, 3]].map(([x, y, r]) => dot(x, y, r, "#d8f2ff", 0.8)),
    ellipse(126, 546, 44, 9, "none", 'stroke="#bfe6ff" stroke-width="3" opacity="0.55"'),
    ellipse(306, 574, 52, 11, "none", 'stroke="#bfe6ff" stroke-width="3" opacity="0.55"'),
  );
  // small fish jumping
  s.add(fish(446, 640, 74, "#ffb86a", "#ff8a6a", { belly: "#fff0c8", stripe: "#fff3d8", rot: -18 }));
  s.add(fish(196, 676, 58, "#8fd8f0", "#5ab0e0", { belly: "#e8f8ff", rot: 12, opacity: 0.8 }));

  // PEARL DIVER on a rock, lower left
  s.add(
    `<path d="M-20 642 C18 596 66 580 118 588 C174 596 210 628 218 668 C164 692 58 694 -20 682 Z" fill="${s.linAt([[0, "#5a4a7c"], [0.45, "#3a3060"], [1, "#221a40"]], 20, 580, 200, 690)}"/>`,
    `<path d="M40 600 C70 584 112 584 140 598 C114 592 72 594 44 610 Z" fill="#7a6aa0" opacity="0.6"/>`,
    `<path d="M22 616 C42 600 68 594 96 596 C70 600 46 608 28 624 Z" fill="#3f9a7a" opacity="0.65"/>`,
    `<path d="M148 634 C166 626 190 632 204 650 C186 654 164 652 148 644 Z" fill="#3f9a7a" opacity="0.55"/>`,
    s.halo(154, 548, 86, "#bfeaff", 0.55, 0.4),
    // diver legs & flippers
    `<path d="M96 584 C116 592 132 602 144 614" fill="none" stroke="#ffd7b5" stroke-width="17" stroke-linecap="round"/>`,
    `<path d="M84 592 C86 606 92 618 102 626" fill="none" stroke="#ffd7b5" stroke-width="17" stroke-linecap="round"/>`,
    `<path d="M138 606 C160 610 178 618 188 632 C170 634 150 628 136 618 Z" fill="#3fb0a8"/>`,
    `<path d="M96 622 C114 628 126 638 132 652 C114 650 100 642 92 632 Z" fill="#2f9a98"/>`,
    // body swimsuit
    `<ellipse cx="84" cy="556" rx="30" ry="36" fill="${s.lin([[0, "#ffab8a"], [1, "#e0586a"]])}"/>`,
    `<path d="M64 544 Q84 554 104 544" fill="none" stroke="#ffe6c8" stroke-width="4" opacity="0.7"/>`,
    // head
    `<circle cx="88" cy="506" r="25" fill="#ffd9ba"/>`,
    `<path d="M62 504 C60 480 84 472 100 478 C114 482 118 494 114 506 C102 496 82 494 62 504 Z" fill="#2f9a98"/>`,
    `<circle cx="94" cy="476" r="6" fill="#8fe0d8"/>`,
    // goggles pushed up on forehead
    `<circle cx="77" cy="495" r="9" fill="#bfeaff" fill-opacity="0.45" stroke="#ffd166" stroke-width="3.6"/><circle cx="101" cy="495" r="9" fill="#bfeaff" fill-opacity="0.45" stroke="#ffd166" stroke-width="3.6"/>`,
    strokePath("M86 493 L92 493 M68 492 L64 486 M110 492 L114 486", "#ffd166", 3.2),
    // giggling face
    eyeA(77, 512, 6.4, 5.6, "#2a2038", 3),
    eyeA(99, 512, 6.4, 5.6, "#2a2038", 3),
    `<ellipse cx="89" cy="524" rx="7" ry="6" fill="#8a2a44"/>`,
    `<ellipse cx="89" cy="526" rx="4.6" ry="3.4" fill="#ff9a9a"/>`,
    `<path d="M82 521 Q89 519 96 521" fill="none" stroke="#2a2038" stroke-width="2.4" stroke-linecap="round"/>`,
    dot(69, 520, 6.5, "#ff9fa8", 0.6) + dot(108, 520, 6.5, "#ff9fa8", 0.6),
    // hand covering a giggle
    `<path d="M60 562 C52 548 54 532 66 524" fill="none" stroke="#ffd9ba" stroke-width="15" stroke-linecap="round"/>`,
    `<circle cx="68" cy="524" r="10" fill="#ffd9ba"/>`,
    // other arm holding the open clam with pearl
    `<path d="M106 554 C124 552 138 546 146 540" fill="none" stroke="#ffd9ba" stroke-width="15" stroke-linecap="round"/>`,
    `<path d="M124 534 C126 510 148 494 166 504 C170 520 164 536 150 546 C138 550 128 546 124 534 Z" fill="${s.lin([[0, "#ffe6e0"], [1, "#e88a9a"]])}"/>`,
    `<path d="M124 536 C138 542 158 552 174 566 C152 574 130 562 120 546 Z" fill="${s.lin([[0, "#ffd6d0"], [1, "#d87a94"]])}"/>`,
    `<path d="M130 532 L140 506 M140 538 L156 504 M148 548 L164 518 M134 548 L124 524 M150 556 L128 546" stroke="#c96a84" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>`,
    s.halo(146, 532, 44, "#d8f6ff", 0.75, 0.34),
    `<circle cx="146" cy="530" r="14" fill="${s.radAt([[0, "#ffffff"], [0.55, "#e6f8ff"], [1, "#a8d8f0"]], 142, 526, 18)}"/>`,
    `<circle cx="141" cy="525" r="4" fill="#fff"/>`,
    // bubbles
    ...[[160, 502, 5.5], [170, 480, 4.4], [156, 458, 3.6], [176, 440, 3], [168, 516, 3.2], [54, 494, 4], [42, 472, 3]].map(
      ([bx, by, br]) => `<circle cx="${bx}" cy="${by}" r="${br}" fill="#bfeaff" fill-opacity="0.25" stroke="#d8f4ff" stroke-width="1.6" opacity="0.85"/>`,
    ),
    // giggle marks
    strokePath("M114 540 L124 536 M116 548 L126 546 M52 538 L44 532", "#ffe6c8", 3.2, 'opacity="0.85"'),
  );

  // floating shell with pearl on the waves & starfish rock bottom right
  s.add(
    `<g transform="translate(388 700)">` +
      `<ellipse cx="0" cy="24" rx="66" ry="14" fill="#081c3e" opacity="0.5"/>` +
      `<path d="M-52 18 C-42 -6 42 -6 52 18 C34 34 -34 34 -52 18 Z" fill="${s.lin([[0, "#ffd8dc"], [1, "#d87a98"]])}"/>` +
      `<path d="M-46 12 C-34 -10 34 -10 46 12 C34 2 -34 2 -46 12 Z" fill="#ffe9e0"/>` +
      s.halo(0, -4, 50, "#d8f6ff", 0.8, 0.32) +
      `<circle cx="0" cy="-2" r="17" fill="${s.radAt([[0, "#ffffff"], [0.5, "#e6f8ff"], [1, "#9ccfe8"]], -4, -6, 22)}"/>` +
      `<circle cx="-6" cy="-8" r="5" fill="#fff"/>` +
      `<path d="M-42 14 L-30 4 M-24 18 L-16 4 M0 20 L0 4 M24 18 L16 4 M42 14 L30 4" stroke="#c96a84" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>` +
      `</g>`,
    `<g transform="translate(92 726)">` +
      `<ellipse cx="0" cy="12" rx="54" ry="13" fill="#081c3e" opacity="0.5"/>` +
      `<path d="M-42 10 C-36 -8 36 -8 42 10 C28 24 -28 24 -42 10 Z" fill="${s.lin([[0, "#c8c0e8"], [1, "#7a70b0"]])}"/>` +
      `<circle cx="-8" cy="2" r="12" fill="${s.radAt([[0, "#fff"], [0.6, "#e8f8ff"], [1, "#a8d4ec"]], -11, -1, 16)}"/>` +
      `<path d="M-36 10 L-24 0 M-18 14 L-10 2 M8 16 L12 4 M26 12 L22 2" stroke="#8a7ab8" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>` +
      `</g>`,
    // foreground rock bottom right with starfish & shell
    `<path d="M512 800 C512 748 542 712 600 704 L600 800 Z" fill="${s.linAt([[0, "#3a3060"], [1, "#160f32"]], 520, 710, 600, 800)}"/>`,
    `<path d="M524 746 C546 732 574 728 600 732 L600 748 C576 744 550 748 532 760 Z" fill="#3f9a7a" opacity="0.6"/>`,
    star5(556, 752, 19, "#ff9a7a", 0.95, -80, 0.44),
    dot(556, 752, 5, "#ffd0a0", 0.8),
  );
  s.add(
    butterfly(476, 452, 0.6, "#ffd0a0", "#ff9fb8", 18),
    sparkle(548, 320, 5.5, "#fff3c0", 0.85),
    sparkle(330, 322, 5, "#ffe6a0", 0.8),
    dust(12502, 24, [60, 640], [560, 420], 120, ["#bff4ff", "#ffe6a0", "#ffd0d8"], { rMax: 2.6, sparkle: 0.25, oMin: 0.25, oMax: 0.8 }),
  );
  s.vignette(0.42, "#060a26");
}

/* ================================================================== */
/* 126 — The Yeti's Tea Shop                                           */
/* ================================================================== */

export function card126(s: Scene): void {
  const wall = s.lin([
    [0, "#221838"],
    [0.4, "#382646"],
    [0.75, "#4a2c44"],
    [1, "#241428"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // timber frame
  s.add(
    `<rect x="0" y="0" width="600" height="26" fill="#2a1a2a"/><rect x="0" y="22" width="600" height="8" fill="#5a3a3a"/>`,
    `<rect x="14" y="24" width="22" height="780" fill="#2e1c2c"/><rect x="14" y="24" width="7" height="780" fill="#5a3a40"/>`,
    `<rect x="566" y="24" width="24" height="780" fill="#2e1c2c"/><rect x="566" y="24" width="7" height="780" fill="#5a3a40"/>`,
    // wooden wainscot lines
    `<g stroke="#1c1024" stroke-width="2.4" opacity="0.45"><path d="M40 470 L560 470 M40 520 L560 520"/><path d="M180 470 L180 600 M360 470 L360 600 M520 470 L520 600"/></g>`,
  );
  s.add(s.halo(336, 380, 300, "#ffb86a", 0.34, 0.46));

  // big round frosted window looking onto snowy mountains
  const winClip = s.clipRaw(`<circle cx="206" cy="238" r="104"/>`);
  s.add(s.halo(206, 238, 190, "#a8d8ff", 0.3, 0.42));
  s.add(
    `<circle cx="206" cy="238" r="122" fill="#2a1a2c"/>`,
    `<circle cx="206" cy="238" r="116" fill="#6a4638"/><circle cx="206" cy="238" r="110" fill="#3c2634"/>`,
    `<g clip-path="${winClip}">` +
      `<rect x="98" y="130" width="216" height="216" fill="${s.lin([[0, "#1a2258"], [0.45, "#3a3f86"], [0.78, "#8a5a9a"], [1, "#d88a90"]])}"/>` +
      starfield(12601, 26, [104, 136, 308, 262], ["#fff6d8", "#d8e8ff", "#ffe6a0"], { rMax: 1.8, sparkle: 0.25, sparkleR: 4.5 }) +
      crescent(272, 174, 19, "#ffe8a8", -25) +
      // snowy peaks
      `<polygon points="96,300 152,214 196,262 240,196 286,256 320,224 320,346 96,346" fill="#5a64a8"/>` +
      `<polygon points="152,214 172,244 160,240 150,254 138,238 128,246" fill="#f0f4ff"/>` +
      `<polygon points="240,196 262,230 248,226 238,240 224,224 214,232" fill="#f0f4ff"/>` +
      `<polygon points="320,224 320,270 300,252 290,260 282,244" fill="#e0e8ff"/>` +
      ridge([[96, 292], [160, 276], [226, 290], [282, 272], [320, 286]], "#f0f4ff", 346) +
      pine(132, 320, 52, "#24346a", 1, "#eef4ff") +
      pine(166, 328, 42, "#2a3c72", 1, "#eef4ff") +
      pine(254, 322, 48, "#24346a", 1, "#eef4ff") +
      pine(292, 330, 38, "#2a3c72", 1, "#eef4ff") +
      scatter(12602, 42, [100, 134, 314, 332], ["#ffffff", "#e6f0ff"], 1.2, 3, 0.45, 0.95) +
      // frost tendrils in the corners of the glass
      `<g fill="none" stroke="#e6f6ff" stroke-width="2.6" stroke-linecap="round" opacity="0.6">` +
        `<path d="M108 300 C128 286 142 292 150 310 M118 322 C132 314 142 318 148 326 M292 146 C282 160 286 174 298 182 M306 162 C296 168 294 178 300 186 M112 176 C124 186 126 196 120 206"/>` +
      `</g>` +
      `</g>`,
    `<circle cx="206" cy="238" r="104" fill="none" stroke="#3c2634" stroke-width="9"/>`,
    `<path d="M206 134 L206 342 M102 238 L310 238" stroke="#3c2634" stroke-width="8"/>`,
    `<circle cx="206" cy="238" r="20" fill="none" stroke="#3c2634" stroke-width="6"/>`,
    `<circle cx="206" cy="238" r="112" fill="none" stroke="#8a5a40" stroke-width="6"/>`,
    `<circle cx="206" cy="238" r="112" fill="none" stroke="#e0a86a" stroke-width="2.4" opacity="0.6"/>`,
    // snowy ledge under the window (inside sill)
    `<path d="M92 344 C120 334 292 334 322 344 L326 360 C280 370 132 370 88 360 Z" fill="#e8f2ff"/>`,
    `<path d="M92 344 C128 338 284 338 322 344" fill="none" stroke="#ffffff" stroke-width="5" opacity="0.8"/>`,
    `<path d="M96 362 C140 374 274 374 318 362 L316 374 C272 386 138 386 98 374 Z" fill="#6a4638"/>`,
  );

  // shelf on right wall with teapots & jars
  s.add(
    `<rect x="470" y="198" width="130" height="14" rx="4" fill="#3a2230"/><rect x="470" y="198" width="130" height="4" fill="#a86a4a" opacity="0.75"/>`,
    // teapot on shelf
    `<g transform="translate(506 168)"><ellipse cx="0" cy="26" rx="30" ry="24" fill="${s.lin([[0, "#ffb09a"], [1, "#e0586a"]])}"/><ellipse cx="0" cy="4" rx="14" ry="5" fill="#ffd6c8"/><circle cx="0" cy="0" r="5" fill="#ffd166"/><path d="M-28 18 C-42 16 -48 24 -46 32 C-40 28 -34 26 -26 26 Z" fill="#e0586a"/><path d="M28 16 C44 12 48 26 34 32" fill="none" stroke="#e0586a" stroke-width="7"/><path d="M-16 12 Q0 22 16 12" fill="none" stroke="#ffe6d8" stroke-width="4" opacity="0.6"/></g>`,
    // jars & bowls
    `<g transform="translate(562 170)"><rect x="-14" y="-18" width="28" height="42" rx="6" fill="#bfe8e0" opacity="0.8" stroke="#fff6e8" stroke-width="2.4"/><rect x="-16" y="-22" width="32" height="7" rx="3" fill="#c98a52"/><circle cx="-3" cy="6" r="7" fill="#ffd166" opacity="0.85"/><circle cx="5" cy="-2" r="4" fill="#ff9f8a" opacity="0.85"/></g>`,
    `<g transform="translate(532 148)"><rect x="-16" y="-26" width="32" height="26" rx="6" fill="#f6e2c8"/><rect x="-18" y="-30" width="36" height="7" rx="3" fill="#a86a4a"/><path d="M-12 -18 Q0 -10 12 -18" fill="none" stroke="#d98a5a" stroke-width="3" opacity="0.7"/></g>`,
    // hanging mugs under shelf
    `<g transform="translate(488 228)"><rect x="-11" y="0" width="22" height="24" rx="5" fill="#8fe0d8"/><path d="M11 6 C22 6 22 18 11 18" fill="none" stroke="#8fe0d8" stroke-width="4.4"/></g>`,
    `<g transform="translate(524 230)"><rect x="-10" y="0" width="20" height="22" rx="5" fill="#ffb09a"/><path d="M10 5 C20 5 20 16 10 16" fill="none" stroke="#ffb09a" stroke-width="4"/></g>`,
    `<g transform="translate(560 226)"><rect x="-11" y="0" width="22" height="24" rx="5" fill="#ffd166"/><path d="M11 6 C22 6 22 18 11 18" fill="none" stroke="#ffd166" stroke-width="4.4"/></g>`,
  );

  // string lights & paper stars across the top
  const bulbPos: Array<[number, number]> = [];
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    bulbPos.push([30 + t * 540, 48 + Math.sin(t * Math.PI) * 30]);
  }
  s.add(
    strokePath("M0 42 Q300 104 600 40", "#2a1a2a", 2.6),
    ...bulbPos.map(
      ([x, y]) =>
        `<g transform="translate(${f(x)} ${f(y + 4)})"><circle cx="0" cy="6" r="17" fill="#ffd27a" opacity="0.24"/><path d="M-5 -2 L5 -2 L7 10 Q0 17 -7 10 Z" fill="${s.lin([[0, "#fff3c0"], [1, "#ffb347"]])}"/><rect x="-5" y="-5" width="10" height="4" rx="2" fill="#2a1a2a"/></g>`,
    ),
  );

  // YETI — fluffy and warm, pouring tea
  const fluff = s.linAt([[0, "#ffffff"], [0.45, "#eaf2ff"], [0.8, "#c2d2f2"], [1, "#94a8dc"]], 290, 270, 500, 600);
  const fluffShade = s.linAt([[0, "#d8e4ff"], [1, "#93a6da"]], 320, 420, 520, 600);
  s.add(
    // body fluff bumps
    `<circle cx="326" cy="492" r="46" fill="${fluffShade}"/><circle cx="478" cy="478" r="46" fill="${fluffShade}"/>`,
    `<circle cx="308" cy="420" r="34" fill="${fluff}"/><circle cx="496" cy="414" r="34" fill="${fluff}"/>`,
    `<circle cx="342" cy="566" r="42" fill="${fluffShade}"/><circle cx="462" cy="564" r="42" fill="${fluffShade}"/>`,
    `<ellipse cx="402" cy="508" rx="118" ry="116" fill="${fluff}"/>`,
    // head fluff
    `<circle cx="336" cy="322" r="28" fill="${fluff}"/><circle cx="468" cy="318" r="28" fill="${fluff}"/>`,
    `<circle cx="360" cy="278" r="26" fill="${fluff}"/><circle cx="436" cy="276" r="26" fill="${fluff}"/><circle cx="398" cy="266" r="30" fill="${fluff}"/>`,
    `<circle cx="402" cy="342" r="76" fill="${fluff}"/>`,
    `<path d="M336 388 C354 428 450 428 470 388 C462 434 342 436 336 388 Z" fill="#a8b8e4" opacity="0.5"/>`,
    // belly fluff wisps
    `<path d="M330 470 Q346 490 336 512 Q356 506 360 530 Q378 516 384 538 Q398 522 410 540 Q422 520 436 536 Q446 512 466 518 Q458 494 476 476" fill="none" stroke="#b8c8ec" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    // ears
    `<circle cx="328" cy="322" r="20" fill="${fluff}"/><circle cx="328" cy="322" r="10" fill="#ffb8c8"/>`,
    `<circle cx="476" cy="318" r="20" fill="${fluff}"/><circle cx="476" cy="318" r="10" fill="#ffb8c8"/>`,
    // cream face patch
    `<ellipse cx="402" cy="356" rx="52" ry="44" fill="#d8ecff"/>`,
    // hair tuft
    `<path d="M380 286 C376 264 392 254 402 268 C408 250 430 256 424 278 C436 272 440 286 428 292 C412 282 396 282 380 286 Z" fill="#f4f8ff"/>`,
    // eyes & brows
    `<ellipse cx="382" cy="342" rx="8" ry="9.4" fill="#1c1838"/><circle cx="379" cy="339" r="3" fill="#fff"/>`,
    `<ellipse cx="424" cy="340" rx="8" ry="9.4" fill="#1c1838"/><circle cx="421" cy="337" r="3" fill="#fff"/>`,
    strokePath("M368 326 Q380 318 394 324 M412 322 Q426 316 438 324", "#8a9cc8", 4.4),
    dot(366, 362, 9, "#ff9fa8", 0.55) + dot(440, 360, 9, "#ff9fa8", 0.55),
    // muzzle & smile
    `<ellipse cx="402" cy="378" rx="30" ry="22" fill="#f4faff"/>`,
    `<path d="M388 370 Q402 364 416 370 Q410 378 402 378 Q394 378 388 370 Z" fill="#7a8cc0"/>`,
    `<path d="M386 384 Q402 402 418 384 Q402 392 386 384 Z" fill="#7a2a44"/>`,
    `<path d="M386 385 Q402 402 418 385" fill="none" stroke="#28304e" stroke-width="3.6" stroke-linecap="round"/>`,
    `<path d="M390 388 L394 396 L399 390 Z M414 388 L410 396 L405 390 Z" fill="#fff"/>`,
  );
  // knitted scarf around yeti's neck
  s.add(
    `<path d="M328 410 C356 444 448 444 478 406" fill="none" stroke="#a8324a" stroke-width="36" stroke-linecap="round"/>`,
    `<path d="M328 410 C356 444 448 444 478 406" fill="none" stroke="${s.linAt([[0, "#ffb09a"], [0.5, "#ff7a6a"], [1, "#e0586a"]], 328, 410, 478, 430)}" stroke-width="28" stroke-linecap="round"/>`,
    `<path d="M432 434 C440 474 440 512 434 548 L464 550 C472 512 472 470 462 428 Z" fill="${s.lin([[0, "#ff8a7a"], [1, "#d94a64"]])}"/>`,
    `<g fill="none" stroke="#fff0d8" stroke-width="4" opacity="0.65" stroke-linecap="round">` +
      `<path d="M348 424 Q352 432 348 440 M372 432 Q376 440 372 448 M396 436 Q400 444 396 452 M420 432 Q424 440 420 448 M444 422 Q448 430 444 438"/>` +
      `<path d="M438 462 L468 464 M438 482 L469 484 M436 502 L467 504 M435 522 L464 524"/>` +
      `</g>`,
    // fringe
    `<g stroke="#ffe0c0" stroke-width="4.4" stroke-linecap="round"><path d="M434 550 L430 570 M442 551 L440 572 M450 551 L450 572 M458 550 L460 570 M464 550 L468 566"/></g>`,
  );
  // yeti's pouring arm + teapot
  s.add(
    `<path d="M352 490 C322 502 300 498 290 482" fill="none" stroke="#b8c8ec" stroke-width="40" stroke-linecap="round"/>`,
    `<path d="M352 490 C322 502 300 498 290 482" fill="none" stroke="#e6efff" stroke-width="30" stroke-linecap="round"/>`,
    `<path d="M344 492 C322 500 308 498 298 488" fill="none" stroke="#b8c8ec" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    // teapot
    `<g transform="translate(282 472) rotate(-16)">` +
      `<path d="M32 -20 C58 -26 66 -4 40 2" fill="none" stroke="#1f7a84" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M-34 -10 C-58 -14 -68 4 -72 18 C-58 14 -46 12 -34 12 Z" fill="#2a9aa0"/>` +
      `<ellipse cx="0" cy="0" rx="44" ry="36" fill="${s.linAt([[0, "#8fe6dc"], [0.45, "#3fb4b2"], [1, "#1b6e7e"]], -30, -34, 34, 38)}"/>` +
      `<ellipse cx="-8" cy="-10" rx="20" ry="14" fill="#d8fbf4" opacity="0.45"/>` +
      `<ellipse cx="0" cy="-32" rx="22" ry="8" fill="#2a8a94"/><circle cx="0" cy="-42" r="8" fill="#ffd166"/><rect x="-4" y="-38" width="8" height="8" fill="#c98a3a"/>` +
      `<path d="M-26 10 Q0 26 26 10" fill="none" stroke="#ffe6c0" stroke-width="4" opacity="0.65"/>` +
      `<g fill="#fff6e0" opacity="0.6"><circle cx="18" cy="14" r="4"/><circle cx="-6" cy="22" r="3.4"/><circle cx="-22" cy="2" r="3"/></g>` +
      `</g>`,
    // paw over teapot handle
    `<circle cx="322" cy="464" r="19" fill="#eef4ff"/><circle cx="320" cy="464" r="19" fill="none" stroke="#b8c8ec" stroke-width="3" opacity="0.6"/>`,
    // right arm resting paw on the table
    `<path d="M472 496 C494 528 498 556 488 580" fill="none" stroke="#b8c8ec" stroke-width="38" stroke-linecap="round"/>`,
    `<path d="M472 496 C494 528 498 556 488 580" fill="none" stroke="#e6efff" stroke-width="28" stroke-linecap="round"/>`,
    `<ellipse cx="486" cy="584" rx="26" ry="20" fill="#eef4ff"/>`,
    `<path d="M474 590 L474 600 M486 592 L486 602 M498 590 L498 600" stroke="#a8b8dc" stroke-width="3.4" stroke-linecap="round"/>`,
  );

  // TABLE
  s.add(
    // tabletop
    `<path d="M110 600 L600 592 L600 704 L92 708 Z" fill="${s.lin([[0, "#a86a4a"], [0.35, "#8a5240"], [1, "#5a3438"]])}"/>`,
    `<path d="M110 600 L600 592 L600 604 L108 612 Z" fill="#d99a62" opacity="0.85"/>`,
    `<rect x="92" y="702" width="508" height="18" fill="#3a2030"/>`,
    `<rect x="92" y="700" width="508" height="6" fill="#8a5a44"/>`,
    // tea stream from spout to cup
    strokePath("M236 490 C226 530 232 566 240 590", "#ffb347", 7, 'opacity="0.9"'),
    strokePath("M236 490 C226 530 232 566 240 590", "#ffe6a0", 2.8, 'opacity="0.8"'),
    // hanging tablecloth over front
    `<path d="M150 708 L560 704 L566 800 L142 800 Z" fill="${s.lin([[0, "#2a8a94"], [0.55, "#1f6a7c"], [1, "#143e58"]])}"/>`,
    `<path d="M150 708 L560 704 L562 726 L148 730 Z" fill="#3fb0b0"/>`,
    `<path d="M148 730 L562 726" stroke="#ffe0b0" stroke-width="5" opacity="0.75"/>`,
    // zigzag pattern & motifs on cloth
    `<path d="M156 768 L184 744 L212 768 L240 744 L268 768 L296 744 L324 768 L352 744 L380 768 L408 744 L436 768 L464 744 L492 768 L520 744 L548 768" fill="none" stroke="#ffd08a" stroke-width="5" stroke-linejoin="round" opacity="0.85"/>`,
    `<g fill="#ffe6c0" opacity="0.7"><circle cx="206" cy="792" r="5"/><circle cx="300" cy="794" r="5"/><circle cx="394" cy="792" r="5"/><circle cx="488" cy="794" r="5"/><path d="M250 724 L262 712 L274 724 L262 736 Z"/><path d="M346 724 L358 712 L370 724 L358 736 Z"/><path d="M442 724 L454 712 L466 724 L454 736 Z"/></g>`,
    // saucer + cup under the pour
    s.halo(240, 594, 54, "#ffc46a", 0.42, 0.4),
    `<ellipse cx="240" cy="616" rx="36" ry="10" fill="#f6ead8"/><ellipse cx="240" cy="612" rx="30" ry="8" fill="#d8c4b0"/>`,
    `<path d="M214 590 C214 612 266 612 266 590 Z" fill="${s.lin([[0, "#fff6ea"], [1, "#e0cbb8"]])}"/>`,
    `<path d="M218 596 C230 606 252 606 262 596" fill="none" stroke="#e0586a" stroke-width="5" opacity="0.8"/>`,
    `<ellipse cx="240" cy="590" rx="26" ry="8" fill="#fff6ea"/><ellipse cx="240" cy="590" rx="21" ry="6" fill="#c9783a"/>`,
    `<path d="M266 588 C282 586 282 602 264 600" fill="none" stroke="#fff6ea" stroke-width="5"/>`,
    // cup 2
    `<g transform="translate(168 652)"><ellipse cx="0" cy="14" rx="30" ry="8" fill="#f6ead8"/><path d="M-20 -6 C-20 14 20 14 20 -6 Z" fill="#ffe0e0"/><ellipse cx="0" cy="-6" rx="20" ry="6" fill="#ffecec"/><ellipse cx="0" cy="-6" rx="16" ry="4.4" fill="#b86a3a"/><path d="M20 -2 C34 -4 34 8 19 7" fill="none" stroke="#ffe0e0" stroke-width="4.4"/><path d="M-16 -2 Q0 6 16 -2" fill="none" stroke="#e0586a" stroke-width="3.4" opacity="0.8"/></g>`,
    // cup 3
    `<g transform="translate(474 636)"><ellipse cx="0" cy="14" rx="30" ry="8" fill="#f6ead8"/><path d="M-20 -6 C-20 14 20 14 20 -6 Z" fill="#d8f0ec"/><ellipse cx="0" cy="-6" rx="20" ry="6" fill="#eefaf8"/><ellipse cx="0" cy="-6" rx="16" ry="4.4" fill="#c9783a"/><path d="M20 -2 C34 -4 34 8 19 7" fill="none" stroke="#d8f0ec" stroke-width="4.4"/><path d="M-16 -2 Q0 6 16 -2" fill="none" stroke="#2f9a98" stroke-width="3.4" opacity="0.8"/></g>`,
    // plate of warm buns
    `<g transform="translate(356 654)"><ellipse cx="0" cy="10" rx="58" ry="14" fill="#2a1628" opacity="0.35"/><ellipse cx="0" cy="4" rx="56" ry="15" fill="#f6ead8"/><ellipse cx="0" cy="1" rx="46" ry="11" fill="#e2d0bc"/>` +
      [[-26, -6, 19], [4, -10, 21], [32, -5, 18]].map(([bx, by, r], i) =>
        `<g transform="translate(${bx} ${by})"><ellipse cx="0" cy="0" rx="${r}" ry="${r * 0.8}" fill="${i === 1 ? "#fff0d0" : "#ffe6bc"}"/><path d="M${-r * 0.5} ${-r * 0.3} Q0 ${-r * 0.9} ${r * 0.5} ${-r * 0.3}" fill="none" stroke="#d8a86a" stroke-width="3" stroke-linecap="round"/><path d="M0 ${-r * 0.76} L0 ${-r * 0.3}" stroke="#d8a86a" stroke-width="3" stroke-linecap="round"/></g>`,
      ).join("") +
      `</g>`,
    // little vase of winter berries
    `<g transform="translate(548 612)"><path d="M-16 26 C-22 8 -18 -10 -8 -14 L8 -14 C18 -10 22 8 16 26 Z" fill="${s.lin([[0, "#ffd0b0"], [1, "#d97a6a"]])}"/><path d="M-8 -14 C-10 -34 -24 -42 -30 -56 M0 -14 C2 -38 10 -48 16 -62 M6 -14 C14 -32 26 -40 34 -46" fill="none" stroke="#3f8a5a" stroke-width="3.4" stroke-linecap="round"/><g fill="#e2556a"><circle cx="-30" cy="-58" r="5.4"/><circle cx="-22" cy="-46" r="4.6"/><circle cx="16" cy="-64" r="5.4"/><circle cx="8" cy="-52" r="4.4"/><circle cx="34" cy="-48" r="5"/><circle cx="26" cy="-38" r="4.2"/></g><g fill="#3f9a6a"><ellipse cx="-14" cy="-44" rx="7" ry="4" transform="rotate(-35 -14 -44)"/><ellipse cx="20" cy="-50" rx="7" ry="4" transform="rotate(30 20 -50)"/></g></g>`,
    // steam
    steam(240, 582, 74, "#fff6ec", 9, 12, 0.5),
    steam(166, 636, 54, "#fff6ec", 7, 9, 0.45),
    steam(472, 620, 58, "#fff6ec", 7, 9, 0.45),
    steam(356, 630, 46, "#fff6ec", 7, 10, 0.4),
    // little glowing candle jar
    `<g transform="translate(412 676)"><circle cx="0" cy="-8" r="26" fill="#ffcf6a" opacity="0.3"/><rect x="-14" y="-18" width="28" height="30" rx="7" fill="#ffe6a0" opacity="0.75" stroke="#fff6e8" stroke-width="2.6"/><ellipse cx="0" cy="-6" rx="5" ry="9" fill="#fffbe6"/><rect x="-15" y="10" width="30" height="5" rx="2.5" fill="#c98a52"/></g>`,
  );

  // TRAVELER child seated at the left, holding a mug
  s.add(
    // stool
    `<path d="M52 692 L46 764 M102 692 L108 764" stroke="#6a4434" stroke-width="8" stroke-linecap="round"/>`,
    `<ellipse cx="78" cy="690" rx="46" ry="12" fill="#8a5a40"/>`,
    // legs & boots
    `<path d="M64 690 C60 714 58 734 58 748 M94 690 C98 712 104 730 108 744" fill="none" stroke="#2f5a7a" stroke-width="18" stroke-linecap="round"/>`,
    `<path d="M50 748 C44 756 46 766 62 766 L70 762 L68 746 Z" fill="#5a3a34"/><path d="M98 742 C94 752 100 760 116 758 L124 752 L114 738 Z" fill="#5a3a34"/>`,
    // coat
    `<ellipse cx="80" cy="650" rx="42" ry="48" fill="${s.lin([[0, "#ffb07a"], [1, "#e0585a"]])}"/>`,
    `<path d="M74 610 C78 632 78 660 74 694" stroke="#ffe6c8" stroke-width="4" opacity="0.6"/>`,
    `<circle cx="82" cy="634" r="4" fill="#ffe6c8"/><circle cx="82" cy="656" r="4" fill="#ffe6c8"/><circle cx="82" cy="678" r="4" fill="#ffe6c8"/>`,
    // scarf
    `<path d="M48 606 C68 622 96 622 112 606" fill="none" stroke="#2f9a98" stroke-width="17" stroke-linecap="round"/>`,
    `<path d="M96 618 C104 640 104 656 100 668" fill="none" stroke="#2f9a98" stroke-width="13" stroke-linecap="round"/>`,
    // head
    `<circle cx="80" cy="574" r="30" fill="#ffd9ba"/>`,
    `<path d="M50 570 C52 540 108 540 110 570 C94 560 66 560 50 570 Z" fill="#4a2e34"/>`,
    // beanie
    `<path d="M48 560 C52 522 108 522 112 560 Z" fill="${s.lin([[0, "#ffe08a"], [1, "#f0a03a"]])}"/>`,
    `<path d="M46 558 C68 568 94 568 114 558 L114 568 C94 578 66 578 46 568 Z" fill="#fff0c8"/>`,
    `<circle cx="80" cy="522" r="10" fill="#fff0c8"/>`,
    `<g stroke="#e8a03a" stroke-width="2.6" opacity="0.6"><path d="M64 536 L66 556 M80 532 L80 554 M96 536 L94 556"/></g>`,
    // happy face
    eyeA(68, 578, 6.4, 5.4, "#2a2038", 3),
    eyeA(92, 578, 6.4, 5.4, "#2a2038", 3),
    `<path d="M73 590 Q80 598 87 590" fill="none" stroke="#a84a4a" stroke-width="3" stroke-linecap="round"/>`,
    dot(58, 588, 6.5, "#ff9fa8", 0.6) + dot(102, 588, 6.5, "#ff9fa8", 0.6),
    // arms holding a mug
    `<path d="M52 638 C46 650 48 660 60 662" fill="none" stroke="#e0585a" stroke-width="17" stroke-linecap="round"/>`,
    `<path d="M108 636 C122 640 132 644 136 650" fill="none" stroke="#e0585a" stroke-width="17" stroke-linecap="round"/>`,
    `<g transform="translate(136 648)"><rect x="-15" y="-16" width="30" height="30" rx="7" fill="#fff0e0"/><path d="M-15 -6 Q0 2 15 -6" fill="none" stroke="#e0586a" stroke-width="3.6" opacity="0.8"/><path d="M15 -8 C28 -10 28 6 14 5" fill="none" stroke="#fff0e0" stroke-width="4.6"/><ellipse cx="0" cy="-16" rx="15" ry="5" fill="#fff8ee"/><ellipse cx="0" cy="-16" rx="11" ry="3.6" fill="#b86a3a"/></g>`,
    `<circle cx="56" cy="658" r="11" fill="#ffe6c8"/><circle cx="134" cy="650" r="11" fill="#ffe6c8"/>`,
    steam(136, 624, 40, "#fff6ec", 6, 7, 0.45),
    // little backpack on the floor
    `<g transform="translate(30 760)"><ellipse cx="0" cy="14" rx="26" ry="8" fill="#180e26" opacity="0.45"/><rect x="-22" y="-18" width="44" height="36" rx="12" fill="#2f7a8a"/><rect x="-14" y="2" width="28" height="12" rx="5" fill="#3fa0a8"/><path d="M-8 -18 Q0 -30 8 -18" fill="none" stroke="#c98a52" stroke-width="4"/><circle cx="0" cy="-2" r="4" fill="#ffd166"/></g>`,
  );

  // foreground right: boots by the door & pinecones
  s.add(
    `<g transform="translate(524 762)"><path d="M-22 -28 L-8 -28 L-6 6 L-34 8 C-38 -4 -30 -14 -22 -18 Z" fill="#8a4a3a"/><path d="M6 -28 L20 -28 L22 8 L-6 6 C-10 -6 -2 -16 6 -20 Z" fill="#7a4034"/><path d="M-34 8 L-6 6 L-6 14 L-36 16 Z" fill="#3a2230"/><path d="M-6 6 L22 8 L22 16 L-6 14 Z" fill="#3a2230"/><path d="M-18 -12 L-10 -10 M10 -12 L18 -10" stroke="#ffe0c0" stroke-width="3" stroke-linecap="round" opacity="0.7"/></g>`,
    `<g transform="translate(588 772)"><path d="M-16 10 C-20 -8 -8 -22 4 -24 C14 -14 16 2 10 12 Z" fill="#9a5a3a"/><path d="M-8 -14 L6 -12 M-12 -4 L10 -1 M-12 6 L8 8" stroke="#6a3a26" stroke-width="2.6" opacity="0.6"/></g>`,
    dust(12603, 24, [180, 520], [520, 320], 90, ["#ffe9a8", "#fff6e8", "#ffd0c0"], { rMax: 2.4, sparkle: 0.25, oMin: 0.25, oMax: 0.75 }),
  );
  s.vignette(0.42, "#0a0618");
}

/* ================================================================== */
/* 127 — The Minotaur's Garden                                         */
/* ================================================================== */

export function card127(s: Scene): void {
  const sky = s.lin([
    [0, "#181448"],
    [0.35, "#3a2468"],
    [0.7, "#8a3f7e"],
    [1, "#e88a86"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(12701, 40, [0, 0, 600, 150], ["#fff6d8", "#ffe6a0", "#d8c8ff"], { rMax: 1.8, sparkle: 0.26, sparkleR: 5 }));
  s.add(s.halo(508, 62, 100, "#ffe6a0", 0.5, 0.38));
  s.add(crescent(508, 62, 24, "#ffe8a8", -35));
  s.add(cloud(112, 66, 150, "#7a5a9e", 0.45), cloud(348, 40, 120, "#8a5a9e", 0.4), cloud(252, 104, 100, "#e08a9a", 0.35));
  s.add(ridge([[0, 148], [90, 122], [190, 140], [300, 118], [420, 138], [520, 120], [600, 136]], "#2a2050", 820));
  // distant cypress silhouettes
  for (const [x, y, h] of [[36, 154, 58], [70, 150, 42], [554, 150, 60], [586, 152, 42], [510, 146, 36]] as const) {
    s.add(pine(x, y, h, "#1f1a44", 0.9));
  }
  // ground base
  s.add(`<rect x="0" y="150" width="600" height="650" fill="${s.lin([[0, "#2e3a3c"], [0.4, "#374238"], [1, "#1c2a30"]])}"/>`);
  // gravel rings and paths
  s.add(
    `<ellipse cx="300" cy="500" rx="246" ry="180" fill="none" stroke="#a88a64" stroke-width="52" opacity="0.72"/>`,
    `<ellipse cx="300" cy="500" rx="246" ry="180" fill="none" stroke="#d0b080" stroke-width="24" opacity="0.45"/>`,
    `<ellipse cx="300" cy="500" rx="270" ry="198" fill="none" stroke="#1f2a2c" stroke-width="10" opacity="0.45"/>`,
    // path through the top gap and bottom entrance
    `<path d="M276 270 L324 270 L332 344 L268 344 Z" fill="#b89a70" opacity="0.8"/>`,
    `<path d="M258 626 L342 626 L382 810 L218 810 Z" fill="${s.lin([[0, "#b08a5e"], [1, "#6a5644"]])}"/>`,
    `<path d="M258 626 L342 626 L348 652 L252 652 Z" fill="#d0b080" opacity="0.7"/>`,
    // side connectors between rings
    `<path d="M118 392 L166 414" stroke="#b89a70" stroke-width="42" opacity="0.75" stroke-linecap="round"/>`,
    `<path d="M434 414 L482 392" stroke="#b89a70" stroke-width="42" opacity="0.75" stroke-linecap="round"/>`,
    `<path d="M122 606 L166 590" stroke="#b89a70" stroke-width="42" opacity="0.75" stroke-linecap="round"/>`,
    `<path d="M434 590 L478 606" stroke="#b89a70" stroke-width="42" opacity="0.75" stroke-linecap="round"/>`,
    scatter(12702, 46, [40, 300, 560, 780], ["#d0b080", "#a88a64", "#e0c090"], 1.4, 3.4, 0.25, 0.6),
  );
  // outer maze hedges (arcs with gaps + radial bars)
  s.add(
    hedgeArc(300, 500, 288, 216, 124, 250, 44),
    hedgeArc(300, 500, 288, 216, 288, 348, 44),
    hedgeArc(300, 500, 288, 216, 386, 434, 44),
    hedgeArc(300, 500, 288, 216, 96, 118, 44),
    // radial hedge bars
    strokePath("M216 368 L176 300", "#123c3e", 52),
    strokePath("M216 368 L176 300", "#237058", 42),
    strokePath("M216 368 L176 300", "#4a9a66", 18, 'opacity="0.5"'),
    strokePath("M425 391 L480 339", "#123c3e", 52),
    strokePath("M425 391 L480 339", "#237058", 42),
    strokePath("M425 391 L480 339", "#4a9a66", 18, 'opacity="0.5"'),
    strokePath("M460 582 L530 621", "#123c3e", 52),
    strokePath("M460 582 L530 621", "#237058", 42),
    strokePath("M460 582 L530 621", "#4a9a66", 18, 'opacity="0.5"'),
    strokePath("M140 582 L70 621", "#123c3e", 52),
    strokePath("M140 582 L70 621", "#237058", 42),
    strokePath("M140 582 L70 621", "#4a9a66", 18, 'opacity="0.5"'),
  );
  // corner foliage framing & topiary
  s.add(
    foliageCluster(42, 186, 76, ["#163c3c", "#1f5650", "#2a6a56"], 12703, 12),
    foliageCluster(562, 176, 74, ["#163c3c", "#1f5650", "#2a6a56"], 12704, 12),
    foliageCluster(120, 270, 40, ["#1c4a46", "#256254", "#2f7a5c"], 12705, 8),
    foliageCluster(486, 258, 40, ["#1c4a46", "#256254", "#2f7a5c"], 12706, 8),
    // decorated topiary cones near the top gap
    `<g transform="translate(228 318)"><ellipse cx="0" cy="4" rx="26" ry="8" fill="#0c2030" opacity="0.4"/><path d="M-26 0 C-22 -34 -8 -58 0 -74 C8 -58 22 -34 26 0 Z" fill="#2f8a5e"/><path d="M-16 -16 C-10 -38 0 -56 4 -66" fill="none" stroke="#7fce82" stroke-width="5" opacity="0.5"/><rect x="-8" y="-6" width="16" height="16" rx="3" fill="#8a5a3a"/></g>`,
    `<g transform="translate(374 314)"><ellipse cx="0" cy="4" rx="24" ry="8" fill="#0c2030" opacity="0.4"/><path d="M-24 0 C-20 -32 -8 -54 0 -68 C8 -54 20 -32 24 0 Z" fill="#2a7a58"/><path d="M-14 -14 C-8 -34 0 -50 4 -58" fill="none" stroke="#7fce82" stroke-width="5" opacity="0.5"/><rect x="-8" y="-6" width="16" height="16" rx="3" fill="#8a5a3a"/></g>`,
  );
  // central clearing
  s.add(
    ellipse(300, 500, 178, 126, "#0f2c34", 'opacity="0.5"'),
    ellipse(300, 500, 174, 121, s.radAt([[0, "#5aa86a"], [0.55, "#3a8058"], [1, "#22584c"]], 290, 484, 196)),
    // mown grass stripes
    `<g fill="none" stroke="#7fc47a" stroke-width="4" opacity="0.22"><path d="M150 490 Q300 450 450 490 M142 520 Q300 482 458 520 M160 550 Q300 514 440 550"/></g>`,
  );
  // inner hedge ring with bottom & top gaps
  s.add(
    hedgeArc(300, 500, 200, 146, 120, 258, 48),
    hedgeArc(300, 500, 200, 146, 282, 420, 48),
    // little climbing flowers on the ring
    daisy(118, 470, 10, "#fff4e6", "#ffcf5a", 10, 0),
    daisy(142, 590, 9, "#ffd0dc", "#ffcf5a", 10, 12),
    daisy(452, 580, 10, "#fff4e6", "#ffcf5a", 10, 0),
    daisy(478, 480, 9, "#ffd0dc", "#ffcf5a", 10, 8),
    daisy(250, 356, 9, "#fff4e6", "#ffcf5a", 10, 0),
    daisy(350, 356, 9, "#ffe6b0", "#ffcf5a", 10, 10),
  );

  // stepping stones on the front path
  s.add(
    ...[
      [300, 664, 40, 11],
      [296, 706, 48, 13],
      [302, 752, 54, 14],
      [296, 794, 58, 15],
    ].map(
      ([x, y, rx, ry]) =>
        `<ellipse cx="${x}" cy="${y + 3}" rx="${rx + 3}" ry="${ry + 2}" fill="#3a3038" opacity="0.55"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${s.lin([[0, "#e0c896"], [1, "#a88a62"]])}"/><path d="M${x - rx * 0.5} ${y - 2} Q${x} ${y - ry * 0.7} ${x + rx * 0.4} ${y - 2}" fill="none" stroke="#fff0c8" stroke-width="2.6" opacity="0.5"/>`,
    ),
    grassTuft(238, 686, 26, "#2a7a58"),
    grassTuft(358, 690, 24, "#2a7a58"),
    grassTuft(246, 744, 30, "#1f6650"),
    grassTuft(356, 750, 28, "#1f6650"),
  );

  // glowing lantern post inside the clearing, right
  s.add(
    s.halo(450, 396, 170, "#ffc46a", 0.55, 0.4),
    `<path d="M494 622 L494 384 C494 356 478 342 456 342" fill="none" stroke="#2a1c2c" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M494 622 L494 384 C494 356 478 342 456 342" fill="none" stroke="#6a4a40" stroke-width="6" stroke-linecap="round"/>`,
    `<circle cx="494" cy="622" r="13" fill="#22162a"/>`,
    strokePath("M456 344 L456 364", "#6a4a40", 3.4),
    `<g transform="translate(456 390)"><path d="M-18 -16 Q0 -34 18 -16 Z" fill="#b5743a"/><rect x="-20" y="-18" width="40" height="7" rx="3.5" fill="#e0a056"/><rect x="-15" y="-12" width="30" height="38" rx="7" fill="${s.lin([[0, "#fff6cf"], [0.5, "#ffd27a"], [1, "#f09a3a"]])}" stroke="#7a4c2a" stroke-width="3.4"/><path d="M-5 -12 L-5 26 M5 -12 L5 26" stroke="#7a4c2a" stroke-width="2.6" opacity="0.7"/><rect x="-18" y="24" width="36" height="8" rx="4" fill="#b5743a"/><circle cx="0" cy="8" r="8" fill="#fffbe6" opacity="0.9"/><path d="M-10 32 Q0 46 10 32 Z" fill="#8a5a2a"/></g>`,
    // climbing vine on pole
    `<path d="M494 560 C482 540 504 520 490 500 C480 484 500 464 492 446" fill="none" stroke="#3f9a6a" stroke-width="4" stroke-linecap="round"/>`,
    leaf(486, 540, 20, -150, "#54aa6a", "#9fe0a0") + leaf(496, 510, 18, -30, "#3f9a6a", "#9fe0a0") + leaf(486, 474, 18, -150, "#54aa6a", "#9fe0a0"),
    dot(478, 520, 5.4, "#ff9fb8") + dot(506, 490, 5, "#ffd166") + dot(484, 450, 5.4, "#ff9fb8"),
  );

  // rose bushes inside the clearing & foreground
  const roses: Array<[string, string, string]> = [
    ["#ff8fa3", "#ffb8c4", "#ffd6dc"],
    ["#e2556a", "#ff8a8a", "#ffc0a8"],
    ["#ffb347", "#ffd166", "#fff0b8"],
    ["#c94a8a", "#f08ab8", "#ffd0e0"],
    ["#fff0d8", "#ffe0b8", "#fff8ec"],
  ];
  s.add(
    roseBush(172, 612, 112, 96, 12710, roses, ["#17564a", "#237058", "#3f9a62"], 6),
    roseBush(424, 604, 128, 110, 12711, roses, ["#17564a", "#237058", "#3f9a62"], 7),
    roseBush(64, 762, 128, 110, 12712, roses, ["#143e40", "#1f5a4c", "#2f7a56"], 7),
    roseBush(530, 768, 136, 118, 12713, roses, ["#143e40", "#1f5a4c", "#2f7a56"], 7),
  );

  // MINOTAUR gardener watering the roses
  const fur = s.linAt([[0, "#d99a62"], [0.45, "#b5784a"], [1, "#7c4a32"]], 196, 392, 310, 600);
  const furD = s.linAt([[0, "#b5784a"], [1, "#6a3e2c"]], 210, 500, 310, 620);
  const horn = s.linAt([[0, "#fff3d0"], [0.5, "#ffd98a"], [1, "#c98a46"]], 180, 350, 320, 400);
  s.add(
    // shadow
    ellipse(250, 640, 94, 18, "#0e2a2e", 'opacity="0.5"'),
    // legs + hooves
    `<path d="M222 566 C216 592 216 614 220 630 L244 630 C244 610 246 590 252 572 Z" fill="${furD}"/>`,
    `<path d="M266 570 C268 594 272 614 278 630 L302 630 C296 608 290 586 288 564 Z" fill="${furD}"/>`,
    `<path d="M216 624 L246 624 L248 644 L214 644 Z" fill="#3a2630"/><path d="M274 624 L304 624 L308 644 L274 644 Z" fill="#3a2630"/>`,
    // torso
    `<path d="M206 470 C188 506 186 550 202 586 C232 602 284 600 304 580 C314 544 306 500 288 470 Z" fill="${fur}"/>`,
    // cream shirt & apron
    `<path d="M208 474 C226 462 274 462 292 474 C298 492 296 508 290 520 L204 520 C200 504 202 486 208 474 Z" fill="#fff0d8"/>`,
    `<path d="M214 492 L286 492 L292 596 C268 608 228 608 202 596 Z" fill="#fff6e2"/>`,
    `<path d="M214 492 L286 492 L288 514 L212 514 Z" fill="#2f9a98"/>`,
    `<path d="M204 570 C230 580 268 580 292 570 L292 590 C266 600 230 600 204 590 Z" fill="#2f9a98" opacity="0.85"/>`,
    `<path d="M234 534 L266 534 L264 566 C254 572 244 572 236 566 Z" fill="#e8d4b0" stroke="#c99a5a" stroke-width="2.4"/>`,
    leaf(250, 536, 24, -100, "#3f9a6a", "#9fe0a0") +
      // apron ties
      `<path d="M204 500 C188 504 184 516 196 522 M288 500 C304 504 308 514 298 522" fill="none" stroke="#2f9a98" stroke-width="7" stroke-linecap="round"/>`,
    // left arm holding a rose
    `<path d="M204 484 C184 498 174 512 178 528" fill="none" stroke="${fur}" stroke-width="26" stroke-linecap="round"/>`,
    `<circle cx="180" cy="532" r="13" fill="#c98a52"/>`,
    `<path d="M178 536 C174 554 178 568 186 580" fill="none" stroke="#2f7a5c" stroke-width="4.4" stroke-linecap="round"/>`,
    leaf(182, 556, 20, -160, "#3f9a6a", "#9fe0a0") + leaf(180, 566, 18, -30, "#2f8a5c", "#9fe0a0") +
    miniRose(186, 592, 17, 12, "#ff8fa3", "#ffb8c4", "#ffd6dc"),
    // right arm holding the watering can
    `<path d="M288 484 C310 490 330 492 344 488" fill="none" stroke="${fur}" stroke-width="28" stroke-linecap="round"/>`,
    `<path d="M294 486 C312 492 328 494 340 490" fill="none" stroke="#d99a62" stroke-width="8" stroke-linecap="round" opacity="0.5"/>`,
    `<circle cx="346" cy="488" r="15" fill="#c98a52"/>`,
    // watering can
    `<g transform="translate(372 502) rotate(18)">` +
      `<path d="M-34 -6 C-56 -8 -72 -2 -84 12 L-70 20 C-62 12 -50 10 -34 12 Z" fill="#c9783a"/>` +
      `<path d="M-82 6 C-92 2 -100 8 -98 18 L-84 22 Z" fill="#ffd166"/><g fill="#ffd166"><circle cx="-94" cy="8" r="3"/><circle cx="-98" cy="16" r="3"/><circle cx="-90" cy="20" r="3"/></g>` +
      `<path d="M-30 -26 C-44 -44 -18 -52 -8 -34" fill="none" stroke="#b06a3a" stroke-width="8" stroke-linecap="round"/>` +
      `<rect x="-36" y="-26" width="72" height="58" rx="14" fill="${s.linAt([[0, "#ffcf9a"], [0.4, "#e8934a"], [1, "#b05e2e"]], -30, -26, 34, 32)}"/>` +
      `<ellipse cx="0" cy="-26" rx="34" ry="11" fill="#ffb86a"/><ellipse cx="0" cy="-26" rx="23" ry="7" fill="#7a3e22"/>` +
      `<path d="M-30 4 Q0 20 30 4" fill="none" stroke="#ffe6c0" stroke-width="5" opacity="0.6"/>` +
      `<g fill="#fff6e0" opacity="0.6"><circle cx="16" cy="-4" r="4"/><circle cx="-10" cy="12" r="3.4"/></g>` +
      `</g>`,
    s.halo(286, 500, 60, "#ffb86a", 0.35, 0.4),
    // water drops arcing to the rose bush
    ...[[402, 486, 4.4], [414, 500, 4.8], [424, 518, 4.4], [430, 538, 4], [408, 512, 3.4], [420, 532, 3.6], [438, 552, 3.6], [446, 570, 3.2], [402, 528, 3], [426, 560, 3.2]].map(
      ([x, y, r]) => `<path d="M${x} ${y - r * 1.6} C${x + r} ${y - r * 0.2} ${x + r} ${y + r} ${x} ${y + r} C${x - r} ${y + r} ${x - r} ${y - r * 0.2} ${x} ${y - r * 1.6} Z" fill="${s.lin([[0, "#e6f8ff"], [1, "#7fc8f0"]])}" opacity="0.9"/>`,
    ),
    sparkle(446, 560, 5, "#d8f4ff", 0.85),
    // head
    `<ellipse cx="200" cy="410" rx="15" ry="21" fill="${fur}" transform="rotate(-24 200 410)"/><ellipse cx="200" cy="410" rx="7" ry="12" fill="#ffb0a8" transform="rotate(-24 200 410)"/>`,
    `<ellipse cx="300" cy="408" rx="15" ry="21" fill="${fur}" transform="rotate(24 300 408)"/><ellipse cx="300" cy="408" rx="7" ry="12" fill="#ffb0a8" transform="rotate(24 300 408)"/>`,
    // horns
    `<path d="M216 386 C196 366 174 356 154 358 C172 370 186 388 196 406 Z" fill="${horn}"/>`,
    `<path d="M284 386 C306 364 330 356 350 360 C332 372 316 390 304 408 Z" fill="${horn}"/>`,
    strokePath("M206 380 Q196 372 186 368 M296 380 Q310 368 324 366", "#b07e3e", 3, 'opacity="0.55"'),
    `<circle cx="250" cy="414" r="46" fill="${fur}"/>`,
    // hair tuft
    `<path d="M226 380 C222 356 240 344 252 356 C258 340 280 346 274 368 C286 362 292 376 280 384 C264 372 242 372 226 380 Z" fill="#5a3226"/>`,
    // muzzle
    `<ellipse cx="252" cy="442" rx="31" ry="23" fill="#ffe6c8"/>`,
    `<ellipse cx="240" cy="436" rx="4.6" ry="3.4" fill="#7a4a3a"/><ellipse cx="264" cy="436" rx="4.6" ry="3.4" fill="#7a4a3a"/>`,
    `<path d="M238 452 Q252 462 266 452" fill="none" stroke="#7a4a3a" stroke-width="3.4" stroke-linecap="round"/>`,
    `<circle cx="252" cy="452" r="10" fill="none" stroke="#ffd166" stroke-width="4"/>`,
    // eyes
    `<ellipse cx="230" cy="404" rx="7" ry="8" fill="#2a1c2a"/><circle cx="228" cy="401" r="2.6" fill="#fff"/>`,
    `<ellipse cx="270" cy="404" rx="7" ry="8" fill="#2a1c2a"/><circle cx="268" cy="401" r="2.6" fill="#fff"/>`,
    strokePath("M218 392 Q228 386 240 390 M262 390 Q274 386 284 392", "#6a3e2c", 4, 'opacity="0.8"'),
    dot(214, 424, 8, "#ff9a9a", 0.5) + dot(288, 424, 8, "#ff9a9a", 0.5),
    // daisy tucked by horn
    daisy(222, 386, 11, "#fff4e6", "#ffcf5a", 10, 8),
    leaf(222, 394, 18, 150, "#3f9a6a", "#9fe0a0"),
  );
  // butterflies & fireflies & sparkles
  s.add(
    butterfly(126, 306, 0.62, "#ffb09a", "#ffe08a", -14),
    butterfly(476, 268, 0.56, "#c9a8ff", "#ff9fb8", 18),
    butterfly(334, 446, 0.44, "#fff0a8", "#ffb09a", 10),
    butterfly(76, 660, 0.5, "#8fe8e0", "#fff0a8", 12),
    dust(12715, 22, [100, 620], [520, 380], 100, ["#ffe9a8", "#ffd0e0", "#bff4ff"], { rMax: 2.6, sparkle: 0.32, oMin: 0.3, oMax: 0.9 }),
  );
  for (const [fx, fy, fr] of [[148, 510, 3], [408, 390, 3.2], [530, 520, 2.8], [72, 430, 2.6], [318, 620, 2.6]] as const) {
    s.add(s.halo(fx, fy, fr * 7, "#ffe08a", 0.5, 0.35), dot(fx, fy, fr, "#fff6c8", 0.95));
  }
  s.vignette(0.4, "#081226");
}

/* ================================================================== */
/* 128 — The Fairy Fire Brigade                                        */
/* ================================================================== */

export function card128(s: Scene): void {
  const sky = s.lin([
    [0, "#0c0f32"],
    [0.35, "#1c1650"],
    [0.7, "#302064"],
    [1, "#44306e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(12801, 46, [0, 0, 600, 380], ["#fff6d8", "#ffe6a0", "#cfe0ff"], { rMax: 1.8, sparkle: 0.26, sparkleR: 5, oMin: 0.25, oMax: 0.95 }));
  s.add(s.halo(76, 92, 96, "#ffe6b0", 0.48, 0.38));
  s.add(crescent(76, 92, 27, "#ffe8a8", -30));
  s.add(cloud(180, 120, 140, "#3a2c6a", 0.5), cloud(520, 356, 160, "#3a2c6a", 0.45));
  // distant ridges & pines
  s.add(
    ridge([[0, 596], [100, 566], [220, 586], [340, 560], [460, 584], [600, 558]], "#1a1a4a", 820, { opacity: 0.95 }),
    ridge([[0, 648], [130, 624], [270, 642], [410, 618], [530, 640], [600, 628]], "#142c4a", 820),
  );
  for (const [x, y, h, o] of [[24, 656, 90, 0.9], [70, 660, 68, 0.86], [540, 652, 92, 0.9], [584, 656, 70, 0.86], [112, 664, 54, 0.8], [498, 664, 56, 0.8]] as const) {
    s.add(pine(x, y, h, "#101e3e", o, "#9ab0e8"));
  }
  s.add(ridge([[0, 724], [120, 696], [260, 714], [400, 690], [520, 712], [600, 698]], s.lin([[0, "#102c3e"], [1, "#1a4450"]]), 820));
  s.add(ridge([[0, 772], [150, 748], [310, 766], [460, 742], [600, 762]], s.lin([[0, "#0c2234"], [1, "#153a48"]]), 820));
  // firefly-glow haze over the meadow
  s.add(s.halo(260, 520, 250, "#ffcf6a", 0.16, 0.45));

  // GRUMPY STORM CLOUD, upper right
  const cloudFill = s.linAt([[0, "#565a98"], [0.4, "#3a3c78"], [0.75, "#2a2a5e"], [1, "#1b1c46"]], 310, 96, 540, 236);
  s.add(
    s.halo(438, 178, 178, "#ffcf6a", 0.16, 0.4),
    `<circle cx="322" cy="182" r="34" fill="#2a2a5e"/><circle cx="548" cy="176" r="34" fill="#24245a"/>`,
    `<circle cx="350" cy="140" r="42" fill="#3a3c78"/><circle cx="516" cy="140" r="40" fill="#33356e"/>`,
    `<circle cx="400" cy="118" r="48" fill="#44468a"/><circle cx="464" cy="120" r="46" fill="#3e4082"/>`,
    `<ellipse cx="432" cy="166" rx="128" ry="56" fill="${cloudFill}"/>`,
    // soft rim highlights
    `<path d="M358 118 Q382 88 412 94 M446 84 Q480 78 502 100" fill="none" stroke="#8a8cd0" stroke-width="7" stroke-linecap="round" opacity="0.45"/>`,
    `<path d="M322 196 Q432 236 546 194" fill="none" stroke="#15163a" stroke-width="10" stroke-linecap="round" opacity="0.4"/>`,
    // grumpy face
    `<circle cx="424" cy="174" r="52" fill="#33356e" opacity="0.45"/>`,
    `<ellipse cx="404" cy="168" rx="13" ry="11" fill="#f4f2ff"/><ellipse cx="450" cy="168" rx="13" ry="11" fill="#f4f2ff"/>`,
    `<circle cx="399" cy="172" r="6.4" fill="#1c1a3e"/><circle cx="445" cy="172" r="6.4" fill="#1c1a3e"/>`,
    `<circle cx="397" cy="169.5" r="2" fill="#fff"/><circle cx="443" cy="169.5" r="2" fill="#fff"/>`,
    strokePath("M380 150 L414 162 M476 150 L440 162", "#18183c", 7),
    `<ellipse cx="382" cy="186" rx="9" ry="7" fill="#5a5aa0" opacity="0.5"/><ellipse cx="472" cy="186" rx="9" ry="7" fill="#5a5aa0" opacity="0.5"/>`,
    `<path d="M410 200 Q427 190 444 200" fill="none" stroke="#18183c" stroke-width="5.4" stroke-linecap="round"/>`,
    // fireflies caught in the cloud's lower folds
    firefly(340, 198, 3, 0.95),
    firefly(374, 222, 2.8, 0.9),
    firefly(430, 230, 3.2, 0.95),
    firefly(486, 216, 3, 0.95),
    firefly(518, 194, 2.6, 0.9),
  );
  // rain lines falling from the cloud
  const rr = rng(12802);
  let rain = `<g stroke="#a8c8ff" stroke-linecap="round">`;
  for (let i = 0; i < 34; i++) {
    const x = 300 + rr() * 280;
    const y = 214 + rr() * 260;
    const len = 12 + rr() * 14;
    rain += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - 7)}" y2="${f(y + len)}" stroke-width="${f(1.8 + rr() * 2)}" opacity="${f(0.22 + rr() * 0.32)}"/>`;
  }
  rain += `</g>`;
  s.add(rain);

  // GIANT MUSHROOM LADDER (C back, B middle, A front)
  // Mushroom C — top step near the cloud
  s.add(
    `<path d="M456 782 C446 690 444 560 436 344 L464 342 C470 560 482 690 492 782 Z" fill="${s.linAt([[0, "#e6d4bc"], [0.5, "#c8a8a0"], [1, "#8a6a80"]], 436, 340, 490, 780)}"/>`,
    `<path d="M448 770 C442 680 440 560 434 420" fill="none" stroke="#fff0d8" stroke-width="6" opacity="0.4"/>`,
    `<ellipse cx="448" cy="318" rx="70" ry="17" fill="#c9b09a"/><ellipse cx="448" cy="320" rx="66" ry="14" fill="#7a5a5c"/>`,
    `<path d="M372 322 C370 278 404 254 448 254 C492 254 526 278 524 322 C498 334 398 334 372 322 Z" fill="${s.linAt([[0, "#ffb09a"], [0.4, "#ff7a7a"], [0.8, "#d9425e"], [1, "#a82a50"]], 378, 258, 520, 330)}"/>`,
    `<path d="M388 288 C402 264 430 256 456 256" fill="none" stroke="#ffd6c0" stroke-width="8" stroke-linecap="round" opacity="0.55"/>`,
    `<g fill="#fff0d8"><ellipse cx="404" cy="300" rx="11" ry="8"/><ellipse cx="444" cy="280" rx="13" ry="9"/><ellipse cx="486" cy="298" rx="10" ry="7"/><ellipse cx="508" cy="314" rx="6" ry="4.4"/><ellipse cx="430" cy="314" rx="6.4" ry="4.4"/><ellipse cx="468" cy="314" rx="5.4" ry="4"/><circle cx="392" cy="318" r="3.4"/></g>`,
    `<ellipse cx="456" cy="430" rx="30" ry="11" fill="#e6d0b8" transform="rotate(-10 456 430)"/>`,
    `<path d="M434 430 C446 444 470 444 480 430" fill="none" stroke="#a88a80" stroke-width="4" opacity="0.6"/>`,
  );
  // Mushroom B — middle step
  s.add(
    `<path d="M352 794 C340 700 330 580 318 454 L354 450 C362 580 376 700 388 794 Z" fill="${s.linAt([[0, "#f0e0c8"], [0.5, "#cfb2a2"], [1, "#8f7084"]], 320, 450, 386, 792)}"/>`,
    `<path d="M338 778 C332 680 326 580 318 500" fill="none" stroke="#fff4e0" stroke-width="7" opacity="0.4"/>`,
    `<ellipse cx="328" cy="436" rx="86" ry="19" fill="#c9b09a"/><ellipse cx="328" cy="438" rx="82" ry="16" fill="#7a5a5c"/>`,
    `<path d="M230 438 C228 386 268 358 328 358 C388 358 428 386 426 438 C392 452 264 452 230 438 Z" fill="${s.linAt([[0, "#ffb89a"], [0.4, "#ff7a86"], [0.8, "#d2406a"], [1, "#9c2858"]], 236, 362, 422, 448)}"/>`,
    `<path d="M250 398 C266 372 298 364 328 362" fill="none" stroke="#ffd6c0" stroke-width="9" stroke-linecap="round" opacity="0.55"/>`,
    `<g fill="#fff0d8"><ellipse cx="274" cy="414" rx="13" ry="9"/><ellipse cx="316" cy="390" rx="15" ry="10"/><ellipse cx="362" cy="398" rx="12" ry="8"/><ellipse cx="398" cy="420" rx="11" ry="8"/><ellipse cx="304" cy="432" rx="7" ry="5"/><ellipse cx="344" cy="430" rx="7" ry="5"/><ellipse cx="378" cy="434" rx="5.4" ry="4"/><circle cx="252" cy="430" r="4"/></g>`,
    `<ellipse cx="338" cy="552" rx="38" ry="13" fill="#e6d0b8" transform="rotate(-8 338 552)"/>`,
    `<path d="M310 552 C324 568 356 568 370 552" fill="none" stroke="#a88a80" stroke-width="4.4" opacity="0.6"/>`,
  );
  // Mushroom A — big foreground step
  s.add(
    `<path d="M136 806 C124 714 122 630 142 574 L184 570 C182 640 186 724 198 806 Z" fill="${s.linAt([[0, "#f4e4cc"], [0.45, "#d2b4a2"], [1, "#8a6a82"]], 126, 570, 196, 800)}"/>`,
    `<path d="M144 790 C136 700 136 630 152 596" fill="none" stroke="#fff6e4" stroke-width="8" opacity="0.42"/>`,
    `<path d="M150 656 C164 672 176 678 190 672" fill="none" stroke="#a88a80" stroke-width="4" opacity="0.5"/>`,
    `<ellipse cx="162" cy="552" rx="106" ry="23" fill="#c9b09a"/><ellipse cx="162" cy="554" rx="100" ry="19" fill="#7a5a5c"/>`,
    `<path d="M46 554 C44 488 96 458 164 458 C232 458 280 488 278 554 C240 572 84 572 46 554 Z" fill="${s.linAt([[0, "#ffc09a"], [0.35, "#ff8278"], [0.72, "#e04a62"], [1, "#a82a56"]], 52, 464, 274, 566)}"/>`,
    `<path d="M70 512 C88 480 128 468 168 466" fill="none" stroke="#ffe0c8" stroke-width="11" stroke-linecap="round" opacity="0.55"/>`,
    `<g fill="#fff0d8"><ellipse cx="92" cy="524" rx="15" ry="10"/><ellipse cx="134" cy="496" rx="18" ry="12"/><ellipse cx="188" cy="490" rx="15" ry="11"/><ellipse cx="232" cy="512" rx="15" ry="10"/><ellipse cx="258" cy="536" rx="9" ry="6.4"/><ellipse cx="160" cy="532" rx="9" ry="6"/><ellipse cx="110" cy="544" rx="8" ry="5.4"/><ellipse cx="204" cy="546" rx="7" ry="5"/><circle cx="66" cy="546" r="4.4"/><circle cx="248" cy="554" r="3.6"/></g>`,
    `<ellipse cx="150" cy="700" rx="44" ry="15" fill="#e6d0b8" transform="rotate(-6 150 700)"/>`,
    `<path d="M118 700 C134 718 172 718 186 700" fill="none" stroke="#a88a80" stroke-width="4.6" opacity="0.6"/>`,
    // rain splashes on the caps
    `<g fill="none" stroke="#cfe6ff" stroke-width="2.6" stroke-linecap="round" opacity="0.7"><path d="M420 250 Q426 244 432 250 M444 248 Q450 242 456 248 M272 354 Q278 348 284 354 M298 352 Q304 346 310 352 M84 456 Q90 450 96 456 M112 454 Q118 448 124 454"/></g>`,
  );
  // small foreground mushrooms
  s.add(
    `<g transform="translate(44 760)"><rect x="-6" y="-16" width="12" height="22" rx="4" fill="#e6d0b8"/><path d="M-22 -14 C-22 -36 22 -36 22 -14 Z" fill="#e2556a"/><circle cx="-8" cy="-24" r="4.4" fill="#fff0d8"/><circle cx="8" cy="-20" r="3.4" fill="#fff0d8"/></g>`,
    `<g transform="translate(566 782)"><rect x="-6" y="-16" width="12" height="22" rx="4" fill="#e6d0b8"/><path d="M-22 -14 C-22 -36 22 -36 22 -14 Z" fill="#d94a78"/><circle cx="-7" cy="-25" r="4.6" fill="#fff0d8"/><circle cx="9" cy="-21" r="3.4" fill="#fff0d8"/></g>`,
    `<g transform="translate(286 792)"><rect x="-5" y="-12" width="10" height="16" rx="3" fill="#e6d0b8"/><path d="M-17 -10 C-17 -28 17 -28 17 -10 Z" fill="#f08a4a"/><circle cx="-4" cy="-19" r="3.6" fill="#fff0d8"/><circle cx="7" cy="-16" r="2.8" fill="#fff0d8"/></g>`,
  );

  // FAIRIES with buckets
  s.add(
    fairy(196, 472, 0.98, "#ff8fa3", "#6a3a2a", "#c8ecff", { bucket: "#8fd8e0", arm: 1, glow: "#ffe08a" }),
    fairy(350, 372, 0.94, "#b08ae8", "#3f6a5a", "#d8e8ff", { bucket: "#ffd166", arm: 1 }),
    fairy(292, 272, 1.0, "#ffd166", "#c9543a", "#c8ecff", { bucket: "#bfe0ec", arm: 1, kick: 9 }),
    fairy(548, 252, 0.9, "#5fc8b8", "#ffd166", "#ffd8e8", { bucket: "#ffb0a0", arm: 1, flip: -1, kick: 6 }),
    fairy(74, 790, 0.8, "#ff9fb8", "#3a2a4a", "#d8f0ff", { bucket: "#c8e0ec", arm: 1 }),
  );
  // tiny glow sparkles around fairy 3's bucket
  s.add(sparkle(338, 244, 7, "#ffe08a", 0.9, 12), sparkle(276, 316, 5, "#fff3c0", 0.8, -10), sparkle(420, 300, 5.5, "#fff3c0", 0.85, 18));

  // flying fireflies & dotted rescue trail
  const trailDots: Array<[number, number]> = [];
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 350 * (1 - t) * (1 - t) + 2 * 262 * t * (1 - t) + 196 * t * t;
    const y = 236 * (1 - t) * (1 - t) + 2 * 348 * t * (1 - t) + 470 * t * t;
    trailDots.push([x, y]);
  }
  s.add(...trailDots.map(([x, y], i) => dot(x, y, 2.6 - i * 0.16, "#ffe9a8", 0.85 - i * 0.04)));
  s.add(
    firefly(268, 288, 3.2, 0.95),
    firefly(232, 330, 2.6, 0.85),
    firefly(566, 336, 3, 0.9),
    firefly(122, 378, 3.4, 0.95),
    firefly(492, 410, 2.8, 0.9),
    firefly(224, 620, 3, 0.9),
    firefly(416, 656, 2.8, 0.85),
    firefly(516, 690, 3.2, 0.9),
    firefly(350, 712, 2.4, 0.8),
    firefly(64, 650, 2.6, 0.85),
    dust(12803, 28, [40, 520], [560, 760], 90, ["#ffe38a", "#fff3c0", "#bff4ff"], { rMax: 2.4, sparkle: 0.35, oMin: 0.3, oMax: 0.9 }),
  );
  // puddle reflecting fireflies bottom right
  s.add(
    `<ellipse cx="484" cy="772" rx="92" ry="20" fill="${s.lin([[0, "#2a6a8a"], [1, "#143c5e"]])}" opacity="0.85"/>`,
    `<ellipse cx="484" cy="772" rx="92" ry="20" fill="none" stroke="#8fd8e8" stroke-width="2.4" opacity="0.5"/>`,
    `<ellipse cx="466" cy="770" rx="34" ry="6" fill="none" stroke="#bfe8f4" stroke-width="2.4" opacity="0.5"/>`,
    dot(478, 770, 4, "#ffe08a", 0.8) + dot(512, 776, 3, "#ffe08a", 0.7) + dot(448, 778, 2.6, "#ffe08a", 0.6),
    // grass & tiny flowers in the foreground
    grassTuft(16, 798, 44, "#0a202e"),
    grassTuft(594, 800, 42, "#0a202e"),
    grassTuft(226, 792, 30, "#102e3c"),
    grassTuft(420, 796, 30, "#102e3c"),
    daisy(126, 774, 9, "#fff4e6", "#ffcf5a", 10, 0),
    daisy(540, 742, 8, "#ffd6e0", "#ffcf5a", 10, 8),
    daisy(250, 760, 8, "#fff4e6", "#ffcf5a", 10, 12),
    wildflower(580, 768, 34, 9, "#fff4e6", "#ffcf5a", "#143a44", 9, -3),
    wildflower(212, 786, 30, 8, "#ffd6e0", "#ffe08a", "#123440", 9, 3),
  );
  s.vignette(0.42, "#050816");
}

/* ================================================================== */
/* 129 — The Troll's Flower Bridge                                     */
/* ================================================================== */

export function card129(s: Scene): void {
  const sky = s.lin([
    [0, "#111444"],
    [0.3, "#2a2268"],
    [0.58, "#5e3680"],
    [0.82, "#c25e8a"],
    [1, "#ffae7a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(12901, 46, [0, 0, 600, 290], ["#fff6d8", "#ffe6a0", "#d8c8ff"], { rMax: 1.8, sparkle: 0.24, sparkleR: 5 }));
  s.add(s.halo(498, 80, 118, "#ffe6b0", 0.55, 0.38));
  s.add(`<circle cx="498" cy="80" r="30" fill="${s.radAt([[0, "#fffbe6"], [0.6, "#ffe6a0"], [1, "#ffc46a"]], 498, 80, 32)}" filter="${s.glow(8, 2)}"/>`);
  s.add(
    cloud(126, 96, 164, "#6a4a96", 0.5),
    cloud(342, 58, 126, "#7a4a92", 0.45),
    cloud(468, 196, 150, "#e08a94", 0.55),
    cloud(86, 216, 130, "#e8929a", 0.5),
    gull(236, 132, 0.46, "#3a2a5e", 0.6, 3),
    gull(270, 118, 0.34, "#3a2a5e", 0.5, 3),
  );
  // distant forest ridges
  s.add(ridge([[0, 326], [100, 292], [220, 312], [330, 282], [450, 308], [600, 280]], "#34276a", 820, { opacity: 0.95 }));
  for (const [x, y, h, o] of [[28, 338, 86, 0.9], [82, 342, 62, 0.85], [140, 334, 74, 0.8], [470, 334, 78, 0.82], [528, 338, 64, 0.86], [580, 332, 90, 0.9]] as const) {
    s.add(pine(x, y, h, "#221a50", o));
  }
  // forest ground
  s.add(
    `<rect x="0" y="330" width="600" height="470" fill="${s.lin([[0, "#24485a"], [0.4, "#1c3c4c"], [1, "#0e2234"]])}"/>`,
    ridge([[0, 400], [110, 380], [220, 396], [330, 378], [450, 396], [600, 374]], s.lin([[0, "#1f4a54"], [1, "#28604e"]]), 820),
  );

  // STREAM flowing from under the bridge to the foreground
  const waterG = s.linAt([[0, "#6fb2d0"], [0.28, "#3a84b2"], [0.62, "#22628f"], [1, "#123a66"]], 300, 430, 260, 800);
  s.add(
    `<path d="M282 420 C252 470 204 520 172 580 C132 660 58 740 -20 800 L500 800 C420 730 372 660 360 580 C350 520 326 470 314 420 Z" fill="${waterG}"/>`,
    // bank shading
    `<path d="M282 420 C252 470 204 520 172 580 C132 660 58 740 -20 800 L10 800 C80 730 146 654 184 580 C218 516 266 468 292 420 Z" fill="#8fd0e0" opacity="0.28"/>`,
    `<path d="M314 420 C326 470 350 520 360 580 C372 660 420 730 500 800 L470 800 C398 724 348 654 338 582 C328 522 308 472 296 420 Z" fill="#0c2a4e" opacity="0.4"/>`,
    // water ripples & highlights
    `<g fill="none" stroke="#bfe8f4" stroke-linecap="round" opacity="0.45">` +
      `<path d="M270 474 Q288 466 306 474 M240 528 Q272 516 304 528 M204 590 Q244 576 288 590 M170 654 Q216 638 266 654 M120 724 Q182 704 244 724 M310 694 Q358 678 406 694 M270 762 Q328 742 388 762 M60 780 Q104 768 148 780" stroke-width="4"/>` +
      `</g>`,
    // warm lantern reflection streaks
    `<g fill="#ffcf7a" opacity="0.4"><ellipse cx="150" cy="508" rx="26" ry="4"/><ellipse cx="136" cy="540" rx="34" ry="5"/><ellipse cx="150" cy="578" rx="22" ry="4"/><ellipse cx="132" cy="620" rx="38" ry="5"/><ellipse cx="150" cy="668" rx="26" ry="4"/><ellipse cx="134" cy="716" rx="40" ry="5"/></g>`,
  );
  // stream rocks, lily pads, fish
  s.add(
    `<ellipse cx="196" cy="682" rx="34" ry="17" fill="${s.lin([[0, "#8a86b0"], [1, "#4a4674"]])}"/><ellipse cx="188" cy="676" rx="18" ry="8" fill="#c8c4e8" opacity="0.4"/>`,
    `<ellipse cx="376" cy="648" rx="26" ry="13" fill="${s.lin([[0, "#8a86b0"], [1, "#4a4674"]])}"/><ellipse cx="370" cy="644" rx="12" ry="5" fill="#c8c4e8" opacity="0.4"/>`,
    // lily pads
    `<g transform="translate(300 742)"><ellipse cx="0" cy="0" rx="34" ry="13" fill="#2f8a6a"/><path d="M0 0 L30 -6" stroke="#1c5a52" stroke-width="4"/><path d="M-20 -2 Q0 -12 18 -4" fill="none" stroke="#7fd09a" stroke-width="3" opacity="0.6"/><g transform="translate(8 -8)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-9" rx="5" ry="9" fill="#ffb0c8" transform="rotate(${a})"/>`).join("")}<circle r="4.4" fill="#ffd166"/></g></g>`,
    `<g transform="translate(420 764)"><ellipse cx="0" cy="0" rx="30" ry="11" fill="#2a7a5e"/><path d="M0 0 L-26 4" stroke="#1c5a52" stroke-width="4"/><path d="M-2 -10 Q8 -22 16 -12 Q20 -6 10 -2 Z" fill="#ffd6e0"/><circle cx="6" cy="-9" r="3" fill="#ffcf5a"/></g>`,
    `<g transform="translate(238 704)"><ellipse cx="0" cy="0" rx="26" ry="10" fill="#2f8a6a"/><path d="M0 0 L24 -4" stroke="#1c5a52" stroke-width="3.6"/></g>`,
    fish(328, 706, 62, "#ffb86a", "#ff7a6a", { belly: "#fff0c8", stripe: "#fff3d8", rot: -14 }),
    fish(182, 762, 52, "#fff0d8", "#ff9a5a", { stripe: "#ff7a5a", rot: 16, belly: "#ffffff", opacity: 0.9 }),
  );

  // BANKS & framing trees
  s.add(
    // left bank foreground
    `<path d="M-10 640 C50 612 118 616 168 650 C196 672 214 716 222 800 L-10 800 Z" fill="${s.lin([[0, "#2f6a56"], [0.5, "#1f4e48"], [1, "#102c34"]])}"/>`,
    // right bank foreground
    `<path d="M610 628 C552 602 490 610 446 646 C414 674 396 722 386 800 L610 800 Z" fill="${s.lin([[0, "#2f6a56"], [0.5, "#1f4e48"], [1, "#102c34"]])}"/>`,
    // mossy rocks on banks
    `<path d="M470 700 C486 672 526 668 548 688 C566 706 556 736 524 742 C494 744 466 726 470 700 Z" fill="${s.lin([[0, "#8a86b0"], [1, "#454070"]])}"/><path d="M484 690 C502 678 526 680 540 692 C520 686 500 688 484 698 Z" fill="#5fb07a" opacity="0.75"/>`,
    `<path d="M20 724 C30 700 62 696 82 712 C98 728 90 752 62 756 C38 758 16 744 20 724 Z" fill="${s.lin([[0, "#7a76a4"], [1, "#3f3a66"]])}"/><path d="M32 716 C46 706 64 708 76 718 C60 714 46 716 32 724 Z" fill="#5fb07a" opacity="0.7"/>`,
    // framing tree trunks & canopies
    `<path d="M-12 800 L-12 -10 L44 -10 C34 120 26 250 46 370 C58 448 38 552 58 664 C64 716 52 766 56 800 Z" fill="#150e2e"/>`,
    `<path d="M44 -10 C34 120 26 250 46 370 C58 448 38 552 58 664" fill="none" stroke="#3c2c58" stroke-width="6" opacity="0.8"/>`,
    `<path d="M612 800 L612 -10 L558 -10 C568 130 578 260 558 380 C546 460 566 560 546 670 C540 720 552 770 548 800 Z" fill="#150e2e"/>`,
    `<path d="M558 -10 C568 130 578 260 558 380 C546 460 566 560 546 670" fill="none" stroke="#3c2c58" stroke-width="6" opacity="0.8"/>`,
    `<path d="M36 120 C100 90 164 78 228 52 C176 92 128 122 52 164 Z" fill="#150e2e"/>`,
    `<path d="M560 110 C500 82 444 72 386 48 C436 86 482 116 550 154 Z" fill="#150e2e"/>`,
    foliageCluster(34, 46, 92, ["#150e2e", "#1c1440", "#241a4a"], 12902, 12),
    foliageCluster(132, 30, 64, ["#1c1440", "#241a4a", "#150e2e"], 12903, 9),
    foliageCluster(562, 42, 92, ["#150e2e", "#1c1440", "#241a4a"], 12904, 12),
    foliageCluster(466, 28, 62, ["#1c1440", "#241a4a", "#150e2e"], 12905, 9),
    foliageCluster(40, 250, 46, ["#1c1440", "#261c50", "#150e2e"], 12906, 7),
    foliageCluster(560, 246, 44, ["#1c1440", "#261c50", "#150e2e"], 12907, 7),
    // hanging ivy & little lights in the canopy
    strokePath("M84 104 C76 156 92 196 82 240", "#3f8a6a", 4, 'opacity="0.8"'),
    leaf(84, 140, 24, 40, "#4faa7a", "#9fe0b0") + leaf(82, 170, 22, 150, "#3f9a6a", "#9fe0b0") + leaf(84, 200, 24, 35, "#54aa6a", "#9fe0b0") + leaf(82, 228, 20, 150, "#3f9a6a", "#9fe0b0"),
    strokePath("M522 96 C530 146 514 190 524 232", "#3f8a6a", 4, 'opacity="0.8"'),
    leaf(524, 130, 22, 140, "#4faa7a", "#9fe0b0") + leaf(522, 164, 22, 35, "#3f9a6a", "#9fe0b0") + leaf(524, 198, 24, 144, "#54aa6a", "#9fe0b0"),
  );

  // BRIDGE geometry
  const deckY = (x: number): number => {
    const t = (x + 20) / 640;
    return 478 * (1 - t) * (1 - t) + 672 * t * (1 - t) + 478 * t * t;
  };
  const railY = (x: number): number => deckY(x) - 44;
  // stone abutments
  s.add(
    `<path d="M-12 500 L74 492 C84 520 78 556 58 572 L-12 582 Z" fill="${s.lin([[0, "#5a5480"], [1, "#2e2852"]])}"/>`,
    `<path d="M612 500 L526 492 C516 520 522 556 542 572 L612 582 Z" fill="${s.lin([[0, "#5a5480"], [1, "#2e2852"]])}"/>`,
    `<path d="M-8 502 C20 494 48 494 72 496 C54 506 24 508 -8 512 Z" fill="#3f8a5e" opacity="0.7"/>`,
    `<path d="M608 502 C580 494 552 494 528 496 C546 506 576 508 608 512 Z" fill="#3f8a5e" opacity="0.7"/>`,
    // bridge underside & deck
    strokePath("M-20 502 Q300 360 620 502", "#2a1a2c", 36),
    strokePath("M-20 478 Q300 336 620 478", "#3a2030", 34),
    strokePath("M-20 478 Q300 336 620 478", s.linAt([[0, "#b8764a"], [0.4, "#9a5c3a"], [1, "#6a3c2c"]], 0, 400, 600, 480), 26),
    strokePath("M-20 470 Q300 328 620 470", "#e0a066", 5, 'opacity="0.6"'),
    // plank seams
    `<g stroke="#3a2030" stroke-width="2.6" opacity="0.45">` +
      Array.from({ length: 17 }, (_, i) => {
        const x = 6 + i * 36;
        const y = deckY(x);
        return `<line x1="${f(x)}" y1="${f(y - 12)}" x2="${f(x + 2)}" y2="${f(y + 12)}"/>`;
      }).join("") +
      `</g>`,
  );

  // TROLL peeking over the bridge with a flower basket
  const trollSkin = s.linAt([[0, "#c2e0a2"], [0.45, "#8fb684"], [1, "#5a8068"]], 250, 250, 350, 380);
  s.add(
    // torso
    `<path d="M252 386 C250 348 268 322 300 320 C332 322 350 348 348 386 Z" fill="${s.lin([[0, "#c98a5a"], [1, "#8a563a"]])}"/>`,
    `<path d="M262 384 C260 356 274 336 300 334 C326 336 340 356 338 384 Z" fill="#f0d8b0" opacity="0.85"/>`,
    `<circle cx="300" cy="366" r="4.4" fill="#c98a52"/><circle cx="300" cy="354" r="4.4" fill="#c98a52"/>`,
    // ears
    `<path d="M260 288 C232 272 214 282 212 300 C224 314 244 314 262 304 Z" fill="${trollSkin}"/>`,
    `<path d="M248 292 C232 286 226 292 226 300 C234 304 242 304 250 300 Z" fill="#ffb0a8"/>`,
    `<path d="M340 288 C368 270 388 280 390 298 C378 314 356 314 338 304 Z" fill="${trollSkin}"/>`,
    `<path d="M352 292 C368 284 376 290 376 298 C368 304 358 304 350 300 Z" fill="#ffb0a8"/>`,
    // horns
    `<path d="M280 252 C270 234 270 220 280 210 C286 224 292 238 296 252 Z" fill="${s.lin([[0, "#fff0c8"], [1, "#c99a5a"]])}"/>`,
    `<path d="M320 252 C330 232 332 220 324 208 C316 222 310 238 306 252 Z" fill="${s.lin([[0, "#fff0c8"], [1, "#c99a5a"]])}"/>`,
    // head
    `<circle cx="300" cy="286" r="45" fill="${trollSkin}"/>`,
    `<ellipse cx="300" cy="304" rx="28" ry="22" fill="#b2d49a" opacity="0.8"/>`,
    // hair tuft with tiny flower
    `<path d="M274 254 C270 232 288 220 300 232 C306 216 328 222 324 242 C334 236 340 250 328 258 C312 248 292 248 274 254 Z" fill="#5a4034"/>`,
    daisy(322, 232, 9, "#fff0d8", "#ffcf5a", 9, 10),
    leaf(318, 240, 16, -160, "#4faa6a", "#9fe0b0"),
    // eyes looking down-left toward the traveler
    `<ellipse cx="282" cy="286" rx="12" ry="13" fill="#fff8ea"/><circle cx="278" cy="289" r="6.6" fill="#2a2038"/><circle cx="276" cy="286.6" r="2.2" fill="#fff"/>`,
    `<ellipse cx="318" cy="286" rx="12" ry="13" fill="#fff8ea"/><circle cx="314" cy="289" r="6.6" fill="#2a2038"/><circle cx="312" cy="286.6" r="2.2" fill="#fff"/>`,
    strokePath("M268 270 Q280 264 292 270 M308 270 Q320 264 332 270", "#4a6a56", 4),
    dot(264, 304, 8, "#ff9a9a", 0.55) + dot(336, 304, 8, "#ff9a9a", 0.55),
    // nose & shy smile
    `<ellipse cx="300" cy="304" rx="9" ry="7.4" fill="#6f9a6a"/>`,
    `<ellipse cx="297" cy="302" rx="3" ry="2.2" fill="#a8d09a" opacity="0.7"/>`,
    `<path d="M286 318 Q300 330 314 318" fill="none" stroke="#3f5e4a" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M292 324 L296 332 L301 324 Z" fill="#fff6e0"/>`,
    // arms to the railing
    `<path d="M260 344 C254 352 256 360 266 362" fill="none" stroke="${trollSkin}" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M340 344 C346 352 344 360 334 362" fill="none" stroke="${trollSkin}" stroke-width="20" stroke-linecap="round"/>`,
  );
  // bridge posts, rails & braces (drawn in front of troll's torso)
  const postXs = [14, 90, 166, 242, 318, 394, 470, 546, 598];
  let bridgeFront = "";
  for (let i = 0; i < postXs.length; i++) {
    const x = postXs[i];
    const dy = deckY(x);
    const ry = railY(x);
    bridgeFront += `<line x1="${f(x)}" y1="${f(dy)}" x2="${f(x)}" y2="${f(ry)}" stroke="#3a2230" stroke-width="12" stroke-linecap="round"/>`;
    bridgeFront += `<line x1="${f(x)}" y1="${f(dy)}" x2="${f(x)}" y2="${f(ry)}" stroke="#8a5638" stroke-width="7" stroke-linecap="round"/>`;
    bridgeFront += `<circle cx="${f(x)}" cy="${f(ry - 4)}" r="6.4" fill="#a86a42"/><circle cx="${f(x - 1.6)}" cy="${f(ry - 5.6)}" r="2.4" fill="#e0a86a"/>`;
    if (i < postXs.length - 1) {
      const nx = postXs[i + 1];
      const ndy = deckY(nx);
      const nry = railY(nx);
      const mx = (x + nx) / 2;
      bridgeFront += `<line x1="${f(x)}" y1="${f(dy - 8)}" x2="${f(nx)}" y2="${f(nry + 8)}" stroke="#6a4030" stroke-width="4.4" opacity="0.9"/>`;
      bridgeFront += `<line x1="${f(x)}" y1="${f(ry + 8)}" x2="${f(nx)}" y2="${f(ndy - 8)}" stroke="#6a4030" stroke-width="4.4" opacity="0.9"/>`;
      // moss clusters on some bays
      if (i % 2 === 0) {
        bridgeFront += `<ellipse cx="${f(mx)}" cy="${f((ry + dy) / 2 - 6)}" rx="14" ry="7" fill="#4f9a62" opacity="0.85"/><ellipse cx="${f(mx - 5)}" cy="${f((ry + dy) / 2 - 9)}" rx="7" ry="4" fill="#8fd08a" opacity="0.7"/>`;
      }
    }
  }
  s.add(
    // mid rail
    strokePath("M-20 456 Q300 314 620 456", "#5a3428", 5),
    // top rail
    strokePath("M-20 434 Q300 292 620 434", "#3a2230", 13),
    strokePath("M-20 434 Q300 292 620 434", s.linAt([[0, "#c98452"], [0.5, "#9a5c3a"], [1, "#74442e"]], 0, 330, 600, 430), 8),
    strokePath("M-20 430 Q300 288 620 430", "#f0b478", 2.6, 'opacity="0.55"'),
    bridgeFront,
    // troll's hands over the top rail
    `<ellipse cx="266" cy="${f(railY(266) - 2)}" rx="14" ry="11" fill="${trollSkin}"/><ellipse cx="330" cy="${f(railY(330) - 2)}" rx="14" ry="11" fill="${trollSkin}"/>`,
    `<path d="M256 ${f(railY(256) - 4)} L256 ${f(railY(256) + 6)} M264 ${f(railY(264) - 8)} L264 ${f(railY(264) + 6)} M272 ${f(railY(272) - 4)} L272 ${f(railY(272) + 6)} M320 ${f(railY(320) - 4)} L320 ${f(railY(320) + 6)} M328 ${f(railY(328) - 8)} L328 ${f(railY(328) + 6)} M336 ${f(railY(336) - 4)} L336 ${f(railY(336) + 6)}" stroke="#4a6a56" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>`,
  );

  // WICKER BASKET overflowing with flowers, resting on the rail to the right of the troll
  const bx = 372;
  const by = railY(bx) + 2;
  s.add(
    s.halo(bx, by - 30, 74, "#ffcf8a", 0.38, 0.4),
    // handle
    `<path d="M${bx - 32} ${by - 12} C${bx - 34} ${by - 72} ${bx + 34} ${by - 72} ${bx + 32} ${by - 12}" fill="none" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/>`,
    // flowers & foliage behind the rim
    ...([[-26, -28, "#ff8fa3"], [-6, -44, "#fff0d8"], [18, -40, "#ffd166"], [34, -22, "#ffb0d0"], [-12, -18, "#ffb347"], [8, -24, "#fff4e6"], [-38, -10, "#e2556a"], [26, -8, "#c9a8ff"]] as Array<[number, number, string]>).map(
      ([fx, fy, c], i) =>
        leaf(bx + fx * 0.6, by + fy * 0.2 - 6, 26, -120 + i * 34, "#3f9a6a", "#9fe0a0") +
        (i % 2 === 0 ? daisy(bx + fx, by + fy, 13, c, "#ffcf5a", 10, i * 14) : miniRose(bx + fx, by + fy, 12, i * 30, c, "#fff0e0", "#c96a7a")),
    ),
    // wicker bowl
    `<path d="M${bx - 40} ${by - 16} L${bx + 40} ${by - 16} C${bx + 36} ${by + 26} ${bx + 24} ${by + 38} ${bx} ${by + 38} C${bx - 24} ${by + 38} ${bx - 36} ${by + 26} ${bx - 40} ${by - 16} Z" fill="${s.linAt([[0, "#e8b06a"], [0.5, "#c98a4a"], [1, "#8a5a34"]], bx - 40, by - 16, bx + 36, by + 38)}"/>`,
    `<path d="M${bx - 40} ${by - 16} L${bx + 40} ${by - 16}" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M${bx - 40} ${by - 16} L${bx + 40} ${by - 16}" stroke="#ffd08a" stroke-width="3" stroke-linecap="round"/>`,
    // weave pattern
    `<g fill="none" stroke="#7a4a2a" stroke-width="2.8" opacity="0.6">` +
      `<path d="M${bx - 34} ${by - 2} Q${bx} ${by + 8} ${bx + 34} ${by - 2} M${bx - 30} ${by + 12} Q${bx} ${by + 22} ${bx + 30} ${by + 12} M${bx - 22} ${by + 24} Q${bx} ${by + 32} ${bx + 22} ${by + 24}"/>` +
      `<path d="M${bx - 22} ${by - 14} L${bx - 16} ${by + 30} M${bx - 6} ${by - 14} L${bx - 4} ${by + 36} M${bx + 10} ${by - 14} L${bx + 8} ${by + 34} M${bx + 24} ${by - 14} L${bx + 18} ${by + 24}"/>` +
      `</g>`,
    // trailing ivy & petals
    `<path d="M${bx - 38} ${by - 10} C${bx - 58} ${by + 6} ${bx - 46} ${by + 26} ${bx - 62} ${by + 40}" fill="none" stroke="#3f9a6a" stroke-width="4" stroke-linecap="round"/>`,
    leaf(bx - 52, by + 18, 18, 140, "#54aa6a", "#9fe0b0") + leaf(bx - 56, by + 32, 16, 60, "#3f9a6a", "#9fe0b0"),
  );

  // LANTERN hanging from the left side of the bridge
  const lx = 122;
  const ly = railY(lx) + 58;
  s.add(
    strokePath(`M${lx} ${railY(lx) + 38} L${lx} ${ly - 26}`, "#3a2a3c", 3.4),
    s.halo(lx, ly, 138, "#ffc46a", 0.56, 0.4),
    `<g transform="translate(${lx} ${ly})">` +
      `<path d="M-18 -16 Q0 -34 18 -16 Z" fill="#b5743a"/><rect x="-20" y="-18" width="40" height="7" rx="3.5" fill="#e0a056"/>` +
      `<rect x="-15" y="-12" width="30" height="38" rx="7" fill="${s.lin([[0, "#fff6cf"], [0.5, "#ffd27a"], [1, "#f09a3a"]])}" stroke="#7a4c2a" stroke-width="3.4"/>` +
      `<path d="M-5 -12 L-5 26 M5 -12 L5 26" stroke="#7a4c2a" stroke-width="2.6" opacity="0.7"/>` +
      `<rect x="-18" y="24" width="36" height="8" rx="4" fill="#b5743a"/><circle cx="0" cy="8" r="9" fill="#fffbe6" opacity="0.92"/>` +
      `<path d="M-10 32 Q0 46 10 32 Z" fill="#8a5a2a"/>` +
      `</g>`,
    // vines & flowers on the bridge near the lantern
    `<path d="M170 376 C176 398 168 416 176 436" fill="none" stroke="#3f9a6a" stroke-width="4" stroke-linecap="round"/>`,
    leaf(170, 394, 18, 140, "#54aa6a", "#9fe0b0") + leaf(172, 416, 18, 36, "#3f9a6a", "#9fe0b0"),
    daisy(176, 442, 9, "#fff0d8", "#ffcf5a", 9, 0),
    `<path d="M436 372 C430 392 440 406 434 424" fill="none" stroke="#3f9a6a" stroke-width="4" stroke-linecap="round"/>`,
    leaf(436, 390, 18, 40, "#54aa6a", "#9fe0b0") + leaf(434, 410, 16, 144, "#3f9a6a", "#9fe0b0"),
  );

  // TRAVELER with lantern at bottom-left bank, looking up at the troll
  s.add(
    // ground shadow
    ellipse(80, 760, 80, 16, "#081a26", 'opacity="0.5"'),
    // legs & boots
    `<path d="M66 720 C62 740 60 752 60 762 M94 720 C98 738 104 750 108 758" fill="none" stroke="#2a3a5a" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M50 760 C44 770 50 778 66 776 L72 770 L68 756 Z" fill="#4a302e"/><path d="M100 756 C96 768 104 776 122 772 L128 764 L116 750 Z" fill="#4a302e"/>`,
    // cloak / coat
    `<path d="M48 720 C44 676 58 650 82 648 C108 650 122 678 116 722 C96 734 68 734 48 720 Z" fill="${s.lin([[0, "#4fb8b0"], [0.55, "#2f8a98"], [1, "#1f5a78"]])}"/>`,
    `<path d="M82 650 C80 674 80 700 82 726" stroke="#bff0e8" stroke-width="3.6" opacity="0.5" fill="none"/>`,
    `<g fill="#ffd166"><circle cx="86" cy="678" r="3.8"/><circle cx="86" cy="700" r="3.8"/></g>`,
    // backpack
    `<path d="M46 674 C30 680 26 706 34 726 C42 734 54 728 56 716 Z" fill="#c9743a"/>`,
    `<path d="M32 684 C42 680 52 682 56 688" fill="none" stroke="#8a4a2a" stroke-width="5" stroke-linecap="round"/>`,
    `<ellipse cx="34" cy="680" rx="11" ry="14" fill="#e8d4a8"/>`,
    // head & hood
    `<circle cx="82" cy="622" r="28" fill="#ffd9ba"/>`,
    `<path d="M52 624 C48 588 78 576 98 588 C114 596 118 614 110 632 C102 614 76 608 52 624 Z" fill="#2f9a98"/>`,
    `<path d="M58 600 C66 588 86 584 100 592" fill="none" stroke="#8fe0d8" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
    `<circle cx="82" cy="576" r="8" fill="#8fe0d8"/>`,
    // face looking up-right
    `<ellipse cx="88" cy="622" rx="7" ry="8" fill="#2a2038"/><circle cx="90" cy="619.4" r="2.6" fill="#fff"/>`,
    `<ellipse cx="70" cy="624" rx="4.4" ry="5.4" fill="#2a2038"/><circle cx="71" cy="622.4" r="1.6" fill="#fff"/>`,
    `<path d="M78 636 Q86 642 94 634" fill="none" stroke="#a84a4a" stroke-width="3.2" stroke-linecap="round"/>`,
    dot(66, 634, 6, "#ff9fa8", 0.6) + dot(98, 632, 6, "#ff9fa8", 0.6),
    // arm holding a small lantern
    `<path d="M104 676 C122 678 134 674 142 664" fill="none" stroke="#2f8a98" stroke-width="18" stroke-linecap="round"/>`,
    `<circle cx="142" cy="662" r="9" fill="#ffd9ba"/>`,
    s.halo(152, 674, 56, "#ffc46a", 0.55, 0.36),
    strokePath("M152 660 L152 648", "#4a3040", 2.8),
    `<g transform="translate(152 676)"><path d="M-11 -10 Q0 -22 11 -10 Z" fill="#b5743a"/><rect x="-10" y="-11" width="20" height="26" rx="5" fill="${s.lin([[0, "#fff6cf"], [1, "#f0a04a"]])}" stroke="#7a4c2a" stroke-width="2.6"/><rect x="-11" y="14" width="22" height="6" rx="3" fill="#b5743a"/><circle cx="0" cy="3" r="5.4" fill="#fffbe6" opacity="0.92"/></g>`,
  );

  // foreground flowers & grass on both banks
  s.add(
    grassTuft(14, 796, 46, "#0e2832"),
    grassTuft(232, 794, 34, "#0c2632"),
    grassTuft(410, 796, 36, "#0c2632"),
    grassTuft(596, 798, 44, "#0a202e"),
    wildflower(38, 780, 46, 12, "#fff0d8", "#ffcf5a", "#164048", 9, -4),
    wildflower(118, 798, 40, 11, "#ffd0dc", "#ffcf5a", "#164048", 9, 4),
    daisy(190, 782, 10, "#fff4e6", "#ffcf5a", 10, 0),
    miniRose(156, 796, 13, 20, "#ff8fa3", "#ffb8c4", "#ffd6dc"),
    miniRose(490, 764, 14, 10, "#ffb347", "#ffd166", "#fff0b8"),
    miniRose(538, 792, 15, 40, "#ff8fa3", "#ffb8c4", "#ffd6dc"),
    daisy(452, 778, 10, "#fff4e6", "#ffcf5a", 10, 10),
    daisy(572, 748, 9, "#ffd0dc", "#ffcf5a", 10, 0),
    wildflower(416, 782, 38, 10, "#fff0d8", "#ffcf5a", "#123a3e", 9, 5),
    // ferns & reeds along the water
    leaf(240, 790, 44, -112, "#2f7a5a", "#7fc890") + leaf(246, 794, 38, -70, "#236a52", "#7fc890"),
    leaf(388, 788, 42, -68, "#2f7a5a", "#7fc890") + leaf(380, 792, 36, -108, "#236a52", "#7fc890"),
    // little mushrooms on right bank
    `<g transform="translate(556 754)"><rect x="-5" y="-12" width="10" height="16" rx="3" fill="#e6d0b8"/><path d="M-18 -10 C-18 -28 18 -28 18 -10 Z" fill="#e0586a"/><circle cx="-5" cy="-19" r="3.8" fill="#fff0d8"/><circle cx="6" cy="-16" r="2.8" fill="#fff0d8"/></g>`,
    firefly(158, 332, 2.8, 0.9),
    firefly(430, 300, 2.6, 0.85),
    firefly(320, 452, 2.6, 0.85),
    firefly(478, 556, 3, 0.9),
    firefly(214, 560, 2.6, 0.85),
    firefly(86, 520, 2.8, 0.9),
    firefly(398, 726, 2.6, 0.85),
    firefly(264, 618, 2.4, 0.8),
    dust(12908, 22, [40, 420], [560, 700], 110, ["#ffe9a8", "#ffd0e0", "#bff4ff"], { rMax: 2.4, sparkle: 0.3, oMin: 0.25, oMax: 0.85 }),
  );
  s.vignette(0.42, "#080a20");
}

/* ================================================================== */
/* 130 — The Dragon Egg Sitter                                         */
/* ================================================================== */

export function card130(s: Scene): void {
  const cave = s.lin([
    [0, "#170e2c"],
    [0.35, "#2a1842"],
    [0.72, "#422048"],
    [1, "#1c102e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${cave}"/>`);
  s.add(s.halo(350, 460, 320, "#ffb86a", 0.4, 0.44));
  s.add(s.halo(300, 560, 230, "#ffd08a", 0.22, 0.45));
  // cave rock arch framing
  s.add(
    `<path d="M0 0 L240 0 C186 34 126 58 82 108 C48 148 22 196 0 274 Z" fill="#130b24"/>`,
    `<path d="M600 0 L376 0 C428 30 486 54 526 102 C560 142 584 190 600 262 Z" fill="#130b24"/>`,
    `<path d="M0 800 L0 660 C34 682 62 714 76 756 C82 774 86 788 88 800 Z" fill="#120a22"/>`,
    `<path d="M600 800 L600 646 C562 670 532 706 516 752 C510 772 506 788 504 800 Z" fill="#120a22"/>`,
    `<path d="M238 0 C186 34 126 58 82 108 C50 146 24 192 2 264" fill="none" stroke="#4a3058" stroke-width="6" opacity="0.55"/>`,
    `<path d="M378 0 C428 28 486 54 524 100 C558 140 582 186 598 254" fill="none" stroke="#4a3058" stroke-width="6" opacity="0.55"/>`,
    // strata & cracks
    `<g fill="none" stroke="#50345e" stroke-width="3" opacity="0.4" stroke-linecap="round"><path d="M28 90 Q68 66 106 78 M54 142 Q86 122 116 140 M420 70 Q470 58 506 92 M452 128 Q490 116 520 146 M24 706 Q52 696 68 722 M542 700 Q566 690 584 716"/></g>`,
  );
  // glowing crystals on cave walls
  const crystal = (x: number, y: number, sc: number, c1: string, c2: string) =>
    `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M0 -22 L11 -6 L7 18 L-7 18 L-11 -6 Z" fill="${s.lin([[0, c1], [1, c2]])}"/><path d="M0 -22 L4 -4 L0 18 L-4 -4 Z" fill="#ffffff" opacity="0.35"/><path d="M-11 -6 L0 -2 L11 -6" fill="none" stroke="#ffffff" stroke-width="1.6" opacity="0.4"/></g>`;
  s.add(
    s.halo(66, 322, 50, "#7fe0e8", 0.4, 0.4),
    crystal(66, 322, 1.1, "#a8f2f0", "#2a9aaa"),
    crystal(94, 350, 0.7, "#d8c4ff", "#7a5ac8"),
    crystal(42, 356, 0.6, "#a8f2f0", "#2a9aaa"),
    s.halo(548, 372, 52, "#ffd8a0", 0.4, 0.4),
    crystal(548, 372, 1.0, "#ffe6b0", "#e08a4a"),
    crystal(520, 396, 0.62, "#ffc8d8", "#d95a8a"),
    crystal(566, 408, 0.56, "#ffe6b0", "#e08a4a"),
  );

  // hanging star & moon mobile, top left
  s.add(
    strokePath("M112 0 L112 66", "#c99a5a", 2.6),
    `<path d="M58 82 C88 68 136 68 166 82" fill="none" stroke="#c99a5a" stroke-width="4.4" stroke-linecap="round"/>`,
    strokePath("M62 80 L62 112 M104 74 L104 124 M146 78 L146 110", "#c99a5a", 2),
    `<g transform="translate(62 126)">${star5(0, 0, 15, "#ffd166", 1, -90)}<circle r="17" fill="#ffd166" opacity="0.18"/></g>`,
    `<g transform="translate(104 140)">${crescent(0, 0, 16, "#ffe6a0", -30)}<circle r="18" fill="#ffe6a0" opacity="0.16"/></g>`,
    `<g transform="translate(146 124)"><circle cx="-8" cy="2" r="9" fill="#c8b8f0"/><circle cx="4" cy="-2" r="11" fill="#d8ccf8"/><circle cx="14" cy="3" r="8" fill="#c8b8f0"/><rect x="-16" y="4" width="38" height="9" rx="4.5" fill="#c8b8f0"/></g>`,
    sparkle(84, 56, 5, "#fff3c0", 0.8, 12),
    sparkle(196, 98, 4.4, "#ffe08a", 0.7, -8),
  );

  // hanging warm lantern on the right
  const lx = 486;
  const ly = 238;
  s.add(
    strokePath(`M${lx} 0 L${lx} ${ly - 38}`, "#8a6a52", 2.8),
    s.halo(lx, ly, 180, "#ffc46a", 0.5, 0.4),
    `<g transform="translate(${lx} ${ly})">` +
      `<path d="M-26 -22 Q0 -48 26 -22 Z" fill="#b5743a"/><rect x="-28" y="-24" width="56" height="9" rx="4.5" fill="#e0a056"/>` +
      `<rect x="-22" y="-15" width="44" height="54" rx="9" fill="${s.lin([[0, "#fff6cf"], [0.5, "#ffd27a"], [1, "#f09a3a"]])}" stroke="#7a4c2a" stroke-width="4"/>` +
      `<path d="M-8 -15 L-8 39 M8 -15 L8 39" stroke="#7a4c2a" stroke-width="3.2" opacity="0.75"/>` +
      `<rect x="-26" y="38" width="52" height="10" rx="5" fill="#b5743a"/><path d="M-14 48 Q0 66 14 48 Z" fill="#8a5a2a"/>` +
      `<circle cx="0" cy="12" r="12" fill="#fffbe6" opacity="0.9"/>` +
      `</g>`,
  );

  // cave floor
  s.add(
    `<path d="M0 706 C120 686 250 696 380 690 C470 686 548 692 600 684 L600 800 L0 800 Z" fill="${s.lin([[0, "#241636"], [0.5, "#1c1230"], [1, "#100a20"]])}"/>`,
    `<ellipse cx="300" cy="748" rx="260" ry="42" fill="#0e0820" opacity="0.5"/>`,
    scatter(13001, 30, [20, 706, 580, 792], ["#8a78a8", "#5a4a80", "#c9a86a"], 1.4, 3.6, 0.25, 0.65),
  );

  // dragon tail curling around the right side of the nest
  const dragG = s.linAt([[0, "#e0ccff"], [0.4, "#b08ce8"], [0.75, "#7652c0"], [1, "#4a2f8a"]], 220, 300, 480, 640);
  const dragD = s.linAt([[0, "#9a78d8"], [1, "#4f3394"]], 200, 420, 440, 600);
  s.add(
    strokePath("M472 640 C540 662 566 720 520 758 C494 778 456 770 438 750", "#2a1648", 34),
    strokePath("M472 640 C540 662 566 720 520 758 C494 778 456 770 438 750", dragD, 24),
    `<path d="M440 752 C424 748 410 734 410 716 C428 720 446 728 456 742 C454 748 448 752 440 752 Z" fill="#7fe0d0"/>`,
    dot(512, 692, 8, "#d8c4ff", 0.4) + dot(530, 720, 6, "#d8c4ff", 0.35) + dot(490, 742, 7, "#d8c4ff", 0.3),
  );

  // DRAGON body & head behind the nest
  s.add(
    // body / shoulders
    `<ellipse cx="296" cy="492" rx="112" ry="98" fill="${dragG}"/>`,
    `<ellipse cx="278" cy="528" rx="66" ry="52" fill="#fff0d0" opacity="0.65"/>`,
    // neck
    `<path d="M246 446 C238 412 250 388 270 378 L332 388 C346 404 350 430 338 454 Z" fill="${dragG}"/>`,
    // head
    `<ellipse cx="290" cy="356" rx="74" ry="64" fill="${dragG}"/>`,
    // ear fins
    `<path d="M224 342 C196 322 176 326 160 344 C180 352 196 364 212 382 Z" fill="${s.lin([[0, "#a8f6e0"], [1, "#3fb8ac"]])}"/>`,
    strokePath("M206 346 C190 340 178 342 168 346 M204 358 C190 354 180 356 172 360", "#d8fff4", 3, 'opacity="0.6"'),
    // horns
    `<path d="M254 306 C238 278 238 256 252 242 C262 262 272 282 280 304 Z" fill="${s.lin([[0, "#fff0b8"], [1, "#e0a04a"]])}"/>`,
    `<path d="M300 296 C308 266 328 250 350 246 C342 268 332 288 322 308 Z" fill="${s.lin([[0, "#fff0b8"], [1, "#e0a04a"]])}"/>`,
    strokePath("M254 290 Q264 294 272 288 M268 268 Q276 272 284 266 M326 272 Q334 276 342 272", "#b07a3a", 3, 'opacity="0.55"'),
    // head crest frill
    `<path d="M310 298 C332 282 356 282 372 294 C354 302 338 312 324 324 Z" fill="#7fe0d0"/>`,
    // snout
    `<ellipse cx="338" cy="384" rx="48" ry="36" fill="${s.linAt([[0, "#f0e4ff"], [0.5, "#c0a0f0"], [1, "#8460c8"]], 300, 352, 380, 412)}" transform="rotate(8 338 384)"/>`,
    `<ellipse cx="346" cy="372" rx="22" ry="12" fill="#ffffff" opacity="0.3"/>`,
    // adoring eyes looking at the eggs
    `<ellipse cx="306" cy="350" rx="16" ry="18" fill="#fff8f0"/><circle cx="311" cy="355" r="9.4" fill="#3a2a70"/><circle cx="311" cy="355" r="5" fill="#161030"/><circle cx="314" cy="351" r="3.2" fill="#fff"/><circle cx="308" cy="359" r="1.6" fill="#fff" opacity="0.8"/>`,
    `<ellipse cx="264" cy="350" rx="12" ry="14" fill="#fff8f0"/><circle cx="268" cy="355" r="7.4" fill="#3a2a70"/><circle cx="268" cy="355" r="4" fill="#161030"/><circle cx="270.4" cy="352" r="2.4" fill="#fff"/>`,
    strokePath("M288 326 Q304 316 322 326 M248 330 Q258 324 270 330", "#5a3a9a", 4.4),
    strokePath("M296 364 L298 370 M280 366 L282 370", "#5a3a9a", 2.8, 'opacity="0.45"'),
    dot(242, 378, 11, "#ff9a9a", 0.5) + dot(312, 392, 9, "#ff9a9a", 0.42),
    // nostrils & happy smile on snout
    `<ellipse cx="372" cy="372" rx="5.4" ry="4" fill="#5a3a8a"/><ellipse cx="354" cy="366" rx="4.4" ry="3.4" fill="#5a3a8a"/>`,
    `<path d="M330 400 Q350 416 372 398" fill="none" stroke="#3f2668" stroke-width="4.4" stroke-linecap="round"/>`,
    `<path d="M346 408 L350 418 L357 409 Z" fill="#fff6e0"/>`,
    // freckles / scales
    dot(320, 316, 5, "#f0e4ff", 0.5) + dot(336, 322, 3.6, "#f0e4ff", 0.5) + dot(256, 318, 4, "#f0e4ff", 0.45),
  );
  // knitted scarf around the dragon's neck
  s.add(
    `<path d="M242 416 C272 446 334 448 366 416" fill="none" stroke="#9a5a2a" stroke-width="38" stroke-linecap="round"/>`,
    `<path d="M242 416 C272 446 334 448 366 416" fill="none" stroke="${s.linAt([[0, "#ffe08a"], [0.5, "#ffc05a"], [1, "#e8983a"]], 242, 416, 366, 440)}" stroke-width="30" stroke-linecap="round"/>`,
    `<path d="M248 418 C278 446 330 448 360 420" fill="none" stroke="#fff3c0" stroke-width="4" stroke-dasharray="6 8" opacity="0.8"/>`,
    `<g fill="none" stroke="#e8983a" stroke-width="3" opacity="0.65"><path d="M262 424 Q258 434 262 442 M280 434 Q276 444 280 452 M300 440 Q296 450 300 458 M320 438 Q316 448 320 456 M340 430 Q336 440 340 448"/></g>`,
  );

  // NEST back rim & lining
  s.add(
    `<ellipse cx="300" cy="586" rx="222" ry="112" fill="#4a2e28"/>`,
    `<ellipse cx="300" cy="580" rx="214" ry="104" fill="#6a4634"/>`,
    `<ellipse cx="300" cy="576" rx="192" ry="90" fill="#3a2230"/>`,
    // quilt base inside nest
    `<ellipse cx="300" cy="566" rx="184" ry="82" fill="#8a3a62"/>`,
    `<g fill="none" stroke="#c98a4a" stroke-width="7" stroke-linecap="round" opacity="0.85">` +
      `<path d="M116 544 C160 508 232 492 304 504 M486 544 C446 508 380 494 310 502 M150 502 C196 476 254 472 300 480 M452 502 C414 478 360 472 316 478"/>` +
      `</g>`,
  );

  // THREE SPECKLED EGGS (wobbling, one cracking with golden light)
  s.add(
    `<ellipse cx="300" cy="566" rx="178" ry="78" fill="#a84878" opacity="0.55"/>`,
    `<path d="M148 552 Q300 594 452 552" fill="none" stroke="#ffb0a8" stroke-width="5" stroke-dasharray="9 8" opacity="0.5"/>`,
    s.halo(326, 458, 60, "#ffe08a", 0.6, 0.4),
    // egg 1 — mint teal, left
    `<g transform="translate(196 534) rotate(-12)">` +
      `<ellipse rx="46" ry="62" fill="${s.linAt([[0, "#e6fff2"], [0.4, "#8fe8cc"], [0.78, "#3fb0a4"], [1, "#1c7080"]], -32, -46, 24, 56)}"/>` +
      `<ellipse cx="-16" cy="-26" rx="14" ry="22" fill="#ffffff" opacity="0.35" transform="rotate(-18 -16 -26)"/>` +
      `<path d="M-38 10 Q0 28 38 10 M-34 28 Q0 44 34 28" fill="none" stroke="#fff0c8" stroke-width="5.6" opacity="0.55"/>` +
      `<g fill="#fff3d8" opacity="0.85"><circle cx="-18" cy="-8" r="4.6"/><circle cx="8" cy="-28" r="3.8"/><circle cx="20" cy="2" r="5"/><circle cx="-6" cy="24" r="3.6"/><circle cx="24" cy="34" r="4.2"/><circle cx="-24" cy="30" r="3.2"/><circle cx="-4" cy="-42" r="2.8"/></g>` +
      `</g>`,
    // egg 2 — rose pink, center, cracking with light
    `<g transform="translate(304 512) rotate(4)">` +
      `<ellipse rx="50" ry="68" fill="${s.linAt([[0, "#fff0ec"], [0.4, "#ffa8b8"], [0.78, "#e2587a"], [1, "#a82e60"]], -34, -50, 26, 62)}"/>` +
      `<ellipse cx="-18" cy="-30" rx="15" ry="24" fill="#ffffff" opacity="0.35" transform="rotate(-18 -18 -30)"/>` +
      `<path d="M-41 6 L-27 -2 L-14 12 L0 2 L14 14 L28 4 L41 12" fill="none" stroke="#ffd166" stroke-width="5.6" stroke-linejoin="round" opacity="0.85"/>` +
      `<g fill="#ffe08a" opacity="0.9"><circle cx="-20" cy="-10" r="4.2"/><circle cx="14" cy="-20" r="4.8"/><circle cx="25" cy="26" r="4"/><circle cx="-8" cy="38" r="4.4"/><circle cx="-25" cy="26" r="3.2"/><circle cx="6" cy="-42" r="3"/></g>` +
      // crack with inner glow
      `<path d="M12 -58 L4 -44 L14 -36 L6 -24 L18 -16" fill="none" stroke="#fff6d0" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<path d="M12 -58 L4 -44 L14 -36 L6 -24 L18 -16" fill="none" stroke="#ffb347" stroke-width="11" opacity="0.5" filter="${s.glow(4, 2)}"/>` +
      `<circle cx="11" cy="-40" r="5" fill="#fffbe6"/>` +
      `</g>`,
    // egg 3 — cream lavender, right, wobbling
    `<g transform="translate(412 538) rotate(20)">` +
      `<ellipse rx="44" ry="60" fill="${s.linAt([[0, "#fffaf0"], [0.45, "#f2d8c4"], [0.8, "#cfa6b4"], [1, "#926a94"]], -30, -44, 24, 54)}"/>` +
      `<ellipse cx="-15" cy="-26" rx="13" ry="21" fill="#ffffff" opacity="0.4" transform="rotate(-18 -15 -26)"/>` +
      `<path d="M-36 6 Q-18 -6 0 6 Q18 18 36 4" fill="none" stroke="#5fc0b8" stroke-width="5.6" opacity="0.75"/>` +
      `<g fill="#5fc0b8" opacity="0.8"><circle cx="-16" cy="-14" r="4.2"/><circle cx="12" cy="-28" r="3.8"/><circle cx="21" cy="0" r="4.6"/><circle cx="-4" cy="26" r="3.8"/><circle cx="24" cy="32" r="3.4"/><circle cx="-22" cy="24" r="3.2"/></g>` +
      `</g>`,
    // wobble marks
    strokePath("M136 512 Q124 534 130 558 M138 572 Q130 582 118 586", "#ffe9c0", 4, 'opacity="0.8"'),
    strokePath("M470 510 Q484 532 478 556 M470 570 Q480 580 492 582", "#ffe9c0", 4, 'opacity="0.8"'),
    // little sparkles around the cracking egg
    sparkle(352, 440, 7, "#ffe08a", 0.95, 14),
    sparkle(374, 472, 5, "#fff6d8", 0.85, -8),
    sparkle(276, 430, 4.6, "#fff3c0", 0.8, 10),
  );

  // PATCHWORK QUILT draped over the front of the nest
  const quiltD = "M102 594 C150 572 232 582 300 590 C370 582 450 570 500 592 C512 656 456 726 300 732 C146 726 90 658 102 594 Z";
  const quiltClip = s.clipRaw(`<path d="${quiltD}"/>`);
  const patchCols = ["#2f9a98", "#ff8a7a", "#ffd166", "#b08ae8", "#f6e8d0", "#d95a7a", "#5fb0d8", "#6fc08a"];
  let patches = `<g clip-path="${quiltClip}">`;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      const px = 82 + c * 62 + (r % 2) * 22;
      const py = 574 + r * 42;
      const col = patchCols[(r * 3 + c * 2) % patchCols.length];
      patches += `<rect x="${px}" y="${py}" width="64" height="44" fill="${col}" rx="3"/>`;
      patches += `<path d="M${px + 4} ${py + 4} L${px + 60} ${py + 4} M${px + 4} ${py + 4} L${px + 4} ${py + 40}" stroke="#fff6e8" stroke-width="2" stroke-dasharray="4 4" opacity="0.55"/>`;
      if ((r + c) % 3 === 0) patches += `<circle cx="${px + 32}" cy="${py + 22}" r="6" fill="#fff6e8" opacity="0.35"/>`;
    }
  }
  patches += `<path d="${quiltD}" fill="none" stroke="#2a1238" stroke-width="12" opacity="0.3"/></g>`;
  s.add(
    `<path d="${quiltD}" fill="#f6e8d0"/>`,
    patches,
    `<path d="${quiltD}" fill="none" stroke="#fff6e0" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M108 600 C154 578 232 588 300 596 C370 588 448 576 496 598" fill="none" stroke="#ffe6b0" stroke-width="5" stroke-dasharray="8 7" opacity="0.85"/>`,
    // folded corner with heart patch, left
    `<path d="M102 594 C120 634 158 640 196 634 C170 664 138 700 114 682 C100 662 96 628 102 594 Z" fill="#ffd166"/>`,
    `<path d="M106 602 C126 636 158 642 190 636" fill="none" stroke="#fff6e0" stroke-width="4" stroke-dasharray="6 6" opacity="0.8"/>`,
    heart(132, 660, 13, "#e2556a"),
    // straw & twig front rim
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M88 648 C138 714 240 748 300 748 C366 748 462 712 512 642" stroke="#4a2e28" stroke-width="20"/>` +
      `<path d="M88 648 C138 714 240 748 300 748 C366 748 462 712 512 642" stroke="#b8783e" stroke-width="9"/>` +
      `<path d="M100 642 C152 696 236 724 300 724 M500 636 C456 692 374 722 310 724" stroke="#e8b06a" stroke-width="4.4" opacity="0.65"/>` +
      `<path d="M74 600 C74 640 98 678 132 700 M526 596 C526 638 504 676 472 698 M104 560 C78 566 58 586 44 610 M494 566 C522 572 542 592 556 614" stroke="#8a5a36" stroke-width="7"/>` +
      `</g>`,
    // twig ends
    ...[[44, 610, -140], [556, 614, -40], [92, 642, 130], [510, 636, 50], [132, 704, 150], [472, 700, 30]].map(
      ([tx, ty, ang]) => `<g transform="translate(${tx} ${ty}) rotate(${ang})"><path d="M0 0 L18 -4 L14 4 Z" fill="#c98a4a"/></g>`,
    ),
  );

  // knitted scarf end hanging down between the eggs
  s.add(
    `<path d="M344 428 C350 448 356 468 360 488 L390 484 C384 462 376 442 366 424 Z" fill="${s.lin([[0, "#ffc85a"], [1, "#e8903a"]])}"/>`,
    `<path d="M354 434 C360 452 366 470 370 488" fill="none" stroke="#fff3c0" stroke-width="4" stroke-dasharray="6 8" opacity="0.85"/>`,
    `<g fill="none" stroke="#d9802e" stroke-width="3" opacity="0.6"><path d="M352 446 L374 440 M357 460 L379 454 M360 474 L384 468"/></g>`,
    `<g stroke="#ffe0a0" stroke-width="4.6" stroke-linecap="round"><path d="M361 488 L360 508 M369 487 L369 508 M377 486 L378 506 M385 485 L387 504"/></g>`,
  );

  // small mint wings hugging the nest's sides and tucking the quilt edges
  s.add(
    // left wing
    `<path d="M164 520 C112 512 64 542 40 584 C26 610 24 640 36 668 C50 646 70 642 88 656 C94 630 112 618 138 626 C136 602 148 582 174 566 Z" fill="${s.linAt([[0, "#c8f8e8"], [0.45, "#6fd0bc"], [0.82, "#2f949c"], [1, "#1c647c"]], 44, 520, 170, 660)}"/>`,
    strokePath("M158 528 C114 538 80 566 60 604 M156 548 C122 566 98 596 86 632 M150 572 C132 592 122 612 118 640", "#e0fff6", 3.8, 'opacity="0.65"'),
    `<path d="M36 668 C26 678 14 680 6 674 C14 664 22 660 30 662 Z" fill="#ffd166"/>`,
    // right wing
    `<path d="M436 520 C488 512 536 542 560 584 C574 610 576 640 564 668 C550 646 530 642 512 656 C506 630 488 618 462 626 C464 602 452 582 426 566 Z" fill="${s.linAt([[0, "#c8f8e8"], [0.45, "#6fd0bc"], [0.82, "#2f949c"], [1, "#1c647c"]], 556, 520, 430, 660)}"/>`,
    strokePath("M442 528 C486 538 520 566 540 604 M444 548 C478 566 502 596 514 632 M450 572 C468 592 478 612 482 640", "#e0fff6", 3.8, 'opacity="0.65"'),
    `<path d="M564 668 C574 678 586 680 594 674 C586 664 578 660 570 662 Z" fill="#ffd166"/>`,
  );

  // yarn basket & knitting needles, bottom left
  s.add(
    `<ellipse cx="112" cy="786" rx="96" ry="18" fill="#0c0618" opacity="0.55"/>`,
    // yarn ball coral
    `<circle cx="88" cy="750" r="34" fill="${s.radAt([[0, "#ffb0a8"], [0.6, "#ff7a8a"], [1, "#c93a64"]], 78, 738, 42)}"/>`,
    `<g fill="none" stroke="#ffd0c8" stroke-width="3" opacity="0.65" stroke-linecap="round"><path d="M62 744 C82 730 106 738 118 752 M60 760 C84 752 104 762 116 772 M76 722 C92 736 100 756 98 782 M94 720 C104 738 108 760 100 780"/></g>`,
    // yarn ball mustard
    `<circle cx="146" cy="772" r="22" fill="${s.radAt([[0, "#ffe6a0"], [0.6, "#ffc05a"], [1, "#d98a2e"]], 140, 764, 28)}"/>`,
    `<g fill="none" stroke="#fff3c8" stroke-width="2.6" opacity="0.65" stroke-linecap="round"><path d="M128 768 C142 758 158 762 166 772 M130 780 C144 774 156 780 162 786 M140 754 C150 764 154 776 150 790"/></g>`,
    // trailing yarn
    strokePath("M120 760 C150 742 176 754 190 732 C196 720 190 708 200 700", "#e2557a", 4.4),
    // knitting needles
    `<g stroke-linecap="round"><path d="M72 738 L42 676" stroke="#e8c48a" stroke-width="5.4"/><path d="M84 734 L108 668" stroke="#e8c48a" stroke-width="5.4"/><circle cx="40" cy="672" r="7" fill="#c98a52"/><circle cx="110" cy="664" r="7" fill="#c98a52"/></g>`,
    // little knitted heart charm
    heart(64, 778, 9, "#ff9fb8"),
  );
  // small crate & candle bottom right
  s.add(
    `<g transform="translate(534 760)">` +
      `<ellipse cx="0" cy="26" rx="56" ry="12" fill="#0c0618" opacity="0.5"/>` +
      `<rect x="-46" y="-8" width="92" height="38" rx="6" fill="${s.lin([[0, "#8a5a44"], [1, "#4a2e34"]])}"/>` +
      `<path d="M-46 4 L46 4 M-38 -8 L-38 30 M-18 -8 L-18 30 M2 -8 L2 30 M22 -8 L22 30" stroke="#3a2230" stroke-width="2.6" opacity="0.55"/>` +
      `<rect x="-48" y="-12" width="96" height="9" rx="4" fill="#b87a52"/>` +
      // candle jar on crate
      `<circle cx="-16" cy="-36" r="30" fill="#ffcf6a" opacity="0.3"/>` +
      `<rect x="-29" y="-46" width="26" height="32" rx="6" fill="${s.lin([[0, "#fff6d0"], [1, "#ffbf5a"]])}" stroke="#fff6e8" stroke-width="2.4"/>` +
      `<ellipse cx="-16" cy="-32" rx="5" ry="9" fill="#fffbe6"/>` +
      // tiny folded blanket stack
      `<rect x="6" y="-30" width="34" height="10" rx="4" fill="#7fd8c8"/><rect x="8" y="-38" width="32" height="10" rx="4" fill="#ff9fb8"/><rect x="10" y="-46" width="28" height="9" rx="4" fill="#ffd166"/>` +
      `<path d="M10 -20 L42 -20 M12 -28 L38 -28" stroke="#fff6e8" stroke-width="2" stroke-dasharray="4 4" opacity="0.6"/>` +
      `</g>`,
    // soft foreground fern & pebbles
    leaf(22, 700, 42, -70, "#2f6a5a", "#7fc890") + leaf(30, 706, 36, -110, "#236a52", "#7fc890"),
    `<ellipse cx="48" cy="716" rx="16" ry="8" fill="#4a3a64"/><ellipse cx="566" cy="708" rx="18" ry="9" fill="#4a3a64"/>`,
  );
  // floating hearts & dust
  s.add(
    heart(292, 276, 11, "#ff9fb8", 'opacity="0.85"'),
    heart(214, 300, 7, "#ffb0c8", 'opacity="0.75"'),
    heart(392, 296, 8, "#ff9fb8", 'opacity="0.8"'),
    dust(13002, 28, [100, 520], [520, 320], 110, ["#ffe9a8", "#fff3cf", "#ffd0e0"], { rMax: 2.6, sparkle: 0.35, oMin: 0.3, oMax: 0.9 }),
    sparkle(156, 240, 5.5, "#ffe08a", 0.8, 12),
    sparkle(420, 190, 4.6, "#fff3c0", 0.7, -8),
  );
  s.vignette(0.44, "#080416");
}

/* ================================================================== */
/* 131 — The Gargoyle Who Smiled                                       */
/* ================================================================== */

export function card131(s: Scene): void {
  const sky = s.lin([
    [0, "#161342"],
    [0.26, "#382366"],
    [0.52, "#823c78"],
    [0.76, "#cf5e7e"],
    [0.92, "#f68e78"],
    [1, "#ffc07a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(13101, 44, [0, 0, 600, 280], ["#fff6d8", "#ffe6a0", "#d8c8ff"], { rMax: 1.8, sparkle: 0.24, sparkleR: 5, oMin: 0.25, oMax: 0.9 }));
  s.add(s.halo(456, 434, 280, "#ffc07a", 0.6, 0.36));
  s.add(`<circle cx="456" cy="440" r="56" fill="${s.radAt([[0, "#fff6d0"], [0.55, "#ffd58a"], [1, "#ffb06a"]], 456, 440, 58)}" filter="${s.glow(10, 2)}"/>`);
  s.add(s.halo(84, 86, 80, "#ffe6b0", 0.4, 0.38), crescent(84, 86, 22, "#ffe8a8", -30));
  s.add(
    cloud(122, 140, 176, "#5c428c", 0.55),
    cloud(514, 102, 150, "#684a92", 0.5),
    cloud(322, 194, 116, "#a85c92", 0.42),
    cloud(118, 288, 178, "#e08498", 0.55),
    cloud(520, 280, 190, "#f09890", 0.55),
    cloud(380, 328, 110, "#f4a898", 0.4),
    gull(196, 242, 0.46, "#3a2858", 0.55, 3),
    gull(236, 228, 0.34, "#3a2858", 0.45, 3),
  );
  // cathedral skyline
  const sil = "#2a1c54";
  const rim = "#f4948c";
  s.add(
    // far right towers
    `<path d="M398 486 L398 390 L420 390 L446 314 L470 390 L494 390 L494 350 L514 296 L534 350 L534 390 L558 390 L576 328 L602 392 L602 486 Z" fill="#33245f" opacity="0.9"/>`,
    `<path d="M446 314 L456 352 L448 390 M514 296 L522 334 L514 372 M576 328 L582 356 L574 384" fill="none" stroke="${rim}" stroke-width="2.8" opacity="0.45"/>`,
    // left cathedral cluster
    `<path d="M-10 490 L-10 326 L34 326 L34 252 L56 196 L78 252 L78 310 L102 310 L102 236 L132 148 L162 236 L162 310 L186 310 L186 270 L208 214 L230 270 L230 334 L264 334 L264 388 L300 388 L300 490 Z" fill="${sil}"/>`,
    `<path d="M132 148 L162 236 L162 310 L186 310 L186 270 L208 214 L230 270 L230 334 L264 334" fill="none" stroke="${rim}" stroke-width="4.4" opacity="0.55"/>`,
    `<path d="M56 196 L78 252 L78 310" fill="none" stroke="${rim}" stroke-width="3" opacity="0.38"/>`,
    `<g stroke="#463276" stroke-width="3" opacity="0.7" fill="none"><path d="M132 164 L132 240 M56 210 L56 304 M208 230 L208 304 M514 312 L514 384 M40 300 L40 470 M248 356 L248 470"/></g>`,
    // flying buttresses
    `<path d="M162 384 Q212 350 264 390 M80 374 Q104 344 128 360 M398 414 Q374 394 346 416" fill="none" stroke="${sil}" stroke-width="10"/>`,
    `<path d="M162 380 Q212 346 264 386" fill="none" stroke="${rim}" stroke-width="2.6" opacity="0.35"/>`,
    // rose window
    s.halo(132, 390, 68, "#ffcf7a", 0.58, 0.35),
    `<circle cx="132" cy="390" r="35" fill="#2a1c52" stroke="#ffcf8a" stroke-width="4.4"/>`,
    `<circle cx="132" cy="390" r="27" fill="${s.radAt([[0, "#fff3c0"], [0.5, "#ffb86a"], [1, "#e0587a"]], 132, 390, 28)}"/>`,
    `<g stroke="#8a2e4e" stroke-width="2.8" opacity="0.75"><path d="M132 363 L132 417 M105 390 L159 390 M113 371 L151 409 M151 371 L113 409"/></g>`,
    `<circle cx="132" cy="390" r="8" fill="#fff6d0" opacity="0.85"/>`,
    // glowing lancet windows
    `<path d="M46 366 L46 342 Q58 320 70 342 L70 366 Z" fill="#ffcf7a" opacity="0.85"/>`,
    `<path d="M120 312 L120 288 Q133 266 146 288 L146 312 Z" fill="#ffcf7a" opacity="0.8"/>`,
    `<path d="M196 352 L196 334 Q207 316 218 334 L218 352 Z" fill="#ffcf7a" opacity="0.8"/>`,
    `<path d="M486 414 L486 398 Q496 386 506 398 L506 414 Z" fill="#ffcf7a" opacity="0.75"/>`,
    // lower distant rooftops
    `<path d="M0 520 L0 468 L60 468 L80 440 L100 468 L180 468 L200 436 L220 468 L312 468 L330 492 L420 492 L442 462 L464 492 L600 492 L600 560 L0 560 Z" fill="#241848" opacity="0.9"/>`,
    `<g fill="#ffcf7a" opacity="0.7"><rect x="66" y="482" width="6" height="9" rx="1.5"/><rect x="118" y="486" width="6" height="9" rx="1.5"/><rect x="288" y="498" width="6" height="9" rx="1.5"/><rect x="452" y="504" width="6" height="9" rx="1.5"/></g>`,
    waveBand(512, 10, 230, s.lin([[0, "#b0608a", 0.32], [1, "#b0608a", 0]]), 0.5, 600),
    // foreground gothic pinnacle at right, behind the parapet
    `<path d="M474 640 L474 474 L490 474 L512 386 L534 474 L552 474 L552 640 Z" fill="${s.linAt([[0, "#6a4e8e"], [0.5, "#443470"], [1, "#2a2050"]], 512, 386, 520, 640)}"/>`,
    `<path d="M512 386 L534 474 L552 474" fill="none" stroke="${rim}" stroke-width="4" opacity="0.55"/>`,
    `<path d="M512 380 L512 358" stroke="#6a4e8e" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M492 520 L492 500 Q502 486 512 500 L512 520 Z" fill="#ffcf7a" opacity="0.7"/>`,
    `<g stroke="#2a2050" stroke-width="2.6" opacity="0.55" fill="none"><path d="M480 500 L504 492 M480 540 L504 532 M480 580 L504 572 M520 560 L548 566 M520 596 L548 602"/></g>`,
  );

  // PARAPET / balustrade across the foreground
  const railG = s.lin([[0, "#d8c0da"], [0.3, "#a894c2"], [0.7, "#726096"], [1, "#4a3c70"]]);
  const stoneDark = s.lin([[0, "#6a5a90"], [0.45, "#463c6c"], [1, "#2a224c"]]);
  s.add(
    `<rect x="0" y="660" width="600" height="140" fill="${stoneDark}"/>`,
    // dark arched openings
    ...[
      "M28 800 L28 706 Q28 676 76 676 Q124 676 124 706 L124 800 Z",
      "M150 800 L150 706 Q150 676 198 676 Q246 676 246 706 L246 800 Z",
      "M354 800 L354 706 Q354 676 402 676 Q450 676 450 706 L450 800 Z",
      "M476 800 L476 706 Q476 676 524 676 Q572 676 572 706 L572 800 Z",
    ].map((d) => `<path d="${d}" fill="#191336"/><path d="${d}" fill="none" stroke="#8a78aa" stroke-width="3.4" opacity="0.55"/>`),
    // pillars
    ...[
      [0, 22],
      [130, 144],
      [252, 342],
      [458, 470],
      [578, 600],
    ].map(
      ([x0, x1]) =>
        `<rect x="${x0}" y="668" width="${x1 - x0}" height="132" fill="${s.lin([[0, "#9a86b8"], [0.5, "#62548a"], [1, "#3a3060"]])}"/>` +
        `<rect x="${x0 - 4}" y="664" width="${x1 - x0 + 8}" height="12" rx="3" fill="#8a78aa"/><rect x="${x0 - 4}" y="700" width="${x1 - x0 + 8}" height="8" rx="2" fill="#6a5a92"/>`,
    ),
    // top rail
    `<rect x="0" y="626" width="600" height="36" fill="${railG}"/>`,
    `<rect x="0" y="626" width="600" height="8" fill="#f4dce6" opacity="0.72"/>`,
    `<rect x="0" y="654" width="600" height="7" fill="#32284e" opacity="0.6"/>`,
    `<g stroke="#3a3058" stroke-width="2.6" opacity="0.4"><path d="M118 632 L118 660 M240 632 L240 660 M358 632 L358 660 M482 632 L482 660"/></g>`,
    `<g fill="#2f4f52" opacity="0.65"><ellipse cx="22" cy="640" rx="26" ry="10"/><ellipse cx="572" cy="648" rx="30" ry="11"/></g>`,
    `<g fill="#5fa070" opacity="0.8"><circle cx="18" cy="634" r="7"/><circle cx="40" cy="640" r="5"/><circle cx="566" cy="642" r="7"/><circle cx="586" cy="650" r="5"/></g>`,
  );
  // ivy trailing down the right balustrade
  s.add(
    strokePath("M576 638 C562 672 574 710 556 748 C548 768 552 784 558 800", "#3f7a5c", 4.4),
    leaf(568, 668, 22, 140, "#4f9a6a", "#9fe0b0") + leaf(572, 694, 20, 40, "#3f8a5e", "#9fe0b0") + leaf(562, 722, 22, 148, "#54aa6a", "#9fe0b0") + leaf(556, 752, 20, 42, "#3f8a5e", "#9fe0b0") + leaf(556, 780, 18, 140, "#4f9a6a", "#9fe0b0"),
    daisy(572, 708, 9, "#fff4e6", "#ffcf5a", 10, 0),
    daisy(554, 768, 8, "#ffd6e0", "#ffcf5a", 10, 8),
    strokePath("M16 646 C26 680 14 718 30 752 C36 768 34 786 28 800", "#3f7a5c", 4),
    leaf(22, 682, 20, 40, "#4f9a6a", "#9fe0b0") + leaf(18, 712, 20, 140, "#3f8a5e", "#9fe0b0") + leaf(28, 742, 18, 44, "#54aa6a", "#9fe0b0"),
  );

  // THE GARGOYLE
  const stone = s.linAt([[0, "#f2dce4"], [0.25, "#cbb8dc"], [0.55, "#9a88b8"], [0.82, "#6a5b8e"], [1, "#463a6a"]], 380, 330, 200, 690);
  const stoneSh = s.linAt([[0, "#b6a2d0"], [0.5, "#7c6aa0"], [1, "#4b3d72"]], 260, 440, 380, 660);
  const stoneWingL = s.linAt([[0, "#c0acd6"], [0.5, "#8c7aae"], [1, "#544678"]], 200, 380, 250, 540);
  const stoneLight = "#d8c6e6";
  s.add(s.halo(300, 470, 190, "#ffcf9a", 0.22, 0.45));
  // wings
  s.add(
    `<path d="M244 532 C212 494 176 432 134 356 C162 378 188 386 212 382 C208 420 226 446 244 458 C238 480 246 506 264 524 Z" fill="${stoneWingL}"/>`,
    strokePath("M238 524 C208 486 172 424 140 368 M240 512 C220 470 198 420 178 388 M246 508 C236 478 228 448 220 398", "#3f3460", 3.4, 'opacity="0.55"'),
    `<path d="M134 356 C162 378 188 386 212 382" fill="none" stroke="#f0d8e8" stroke-width="4" opacity="0.5"/>`,
    `<path d="M356 532 C388 494 424 432 466 356 C438 378 412 386 388 382 C392 420 374 446 356 458 C362 480 354 506 336 524 Z" fill="${s.linAt([[0, "#f6dce4"], [0.3, "#d0b8dc"], [0.65, "#9682b6"], [1, "#5a4b80"]], 448, 360, 360, 540)}"/>`,
    strokePath("M362 524 C392 486 428 424 460 368 M360 512 C380 470 402 420 422 388 M354 508 C364 478 372 448 380 398", "#463868", 3.4, 'opacity="0.55"'),
    `<path d="M466 356 C438 378 412 386 388 382" fill="none" stroke="#ffe4d0" stroke-width="4.4" opacity="0.7"/>`,
    // tail curling on the railing
    strokePath("M364 622 C420 618 468 640 480 674 C474 696 442 706 414 694", "#2e244c", 27),
    strokePath("M364 622 C420 618 468 640 480 674 C474 696 442 706 414 694", stoneSh, 19),
    `<path d="M414 694 C396 692 384 680 384 664 C400 668 418 676 428 690 C426 696 420 698 414 694 Z" fill="${stone}"/>`,
  );
  // body, haunches, arms
  s.add(
    `<ellipse cx="300" cy="562" rx="100" ry="80" fill="${stone}"/>`,
    `<ellipse cx="232" cy="602" rx="46" ry="40" fill="${stoneSh}"/>`,
    `<ellipse cx="368" cy="602" rx="46" ry="40" fill="${stoneSh}"/>`,
    `<ellipse cx="298" cy="572" rx="54" ry="52" fill="${stoneLight}" opacity="0.35"/>`,
    // chest & belly cracks
    `<path d="M268 540 C272 566 266 588 276 608 M330 548 C326 570 334 590 326 612 M300 586 L296 606" fill="none" stroke="#3f3460" stroke-width="3" opacity="0.45" stroke-linecap="round"/>`,
    // left arm gripping the railing
    `<path d="M238 532 C208 560 198 602 214 630" fill="none" stroke="#3a2f5c" stroke-width="30" stroke-linecap="round"/>`,
    `<path d="M238 532 C208 560 198 602 214 630" fill="none" stroke="${stoneSh}" stroke-width="22" stroke-linecap="round"/>`,
    // right arm (warm lit)
    `<path d="M362 532 C392 560 402 602 386 630" fill="none" stroke="#3a2f5c" stroke-width="30" stroke-linecap="round"/>`,
    `<path d="M362 532 C392 560 402 602 386 630" fill="none" stroke="${stone}" stroke-width="22" stroke-linecap="round"/>`,
    strokePath("M368 540 C392 566 400 600 390 624", "#ffe4cc", 4, 'opacity="0.55"'),
    // hind feet tucked on the rail
    `<ellipse cx="254" cy="632" rx="24" ry="14" fill="${stoneSh}"/>`,
    `<ellipse cx="346" cy="632" rx="24" ry="14" fill="${stone}"/>`,
    // hands & claws over the rail edge
    `<ellipse cx="216" cy="632" rx="24" ry="16" fill="${stoneSh}"/>`,
    `<ellipse cx="386" cy="632" rx="24" ry="16" fill="${stone}"/>`,
    `<g stroke="#ffe6d0" stroke-width="5" stroke-linecap="round" opacity="0.85"><path d="M200 638 L198 650 M214 642 L214 654 M228 640 L232 652 M370 640 L366 652 M384 644 L384 656 M398 638 L402 650 M246 640 L244 650 M262 640 L266 650 M338 640 L334 650 M354 640 L356 650"/></g>`,
    // moss on shoulder
    `<path d="M346 536 C362 528 382 534 388 548 C376 560 356 562 342 552 Z" fill="#4f9a6a" opacity="0.85"/>`,
    `<circle cx="358" cy="542" r="5" fill="#8fd08a" opacity="0.8"/><circle cx="374" cy="548" r="4" fill="#8fd08a" opacity="0.7"/>`,
  );
  // head
  s.add(
    // ears
    `<path d="M246 414 C218 396 196 398 182 416 C198 426 212 440 222 456 Z" fill="${stoneSh}"/>`,
    `<path d="M354 412 C382 392 404 396 418 414 C402 424 388 438 378 454 Z" fill="${stone}"/>`,
    `<path d="M232 420 C214 410 204 412 196 420 C206 424 214 432 220 440 Z" fill="#5a4b80" opacity="0.7"/>`,
    // horns
    `<path d="M256 398 C234 380 222 358 222 336 C240 346 258 360 272 380 Z" fill="${stoneSh}"/>`,
    `<path d="M344 396 C368 378 382 354 384 330 C364 342 346 358 332 380 Z" fill="${stone}"/>`,
    strokePath("M344 394 C366 376 378 356 382 336", "#ffe4cc", 4, 'opacity="0.65"'),
    strokePath("M236 378 Q248 376 256 366 M250 358 Q260 356 268 346 M360 378 Q350 374 344 364 M350 354 Q342 352 334 342", "#3f3460", 3, 'opacity="0.5"'),
    // head base
    `<ellipse cx="300" cy="452" rx="74" ry="64" fill="${stone}"/>`,
    `<path d="M232 436 C246 396 354 392 370 434" fill="none" stroke="#f6e2ec" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`,
    // brow ridge
    `<path d="M232 430 Q262 410 300 420 Q338 410 368 428" fill="none" stroke="#4a3c70" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`,
    // happy closed eyes with crinkles
    eyeA(274, 448, 14, 11, "#30264e", 5.6),
    eyeA(326, 448, 14, 11, "#30264e", 5.6),
    strokePath("M256 444 L248 440 M258 452 L250 456 M344 444 L352 440 M342 452 L350 456", "#30264e", 3, 'opacity="0.7"'),
    // muzzle & nose
    `<ellipse cx="300" cy="484" rx="38" ry="22" fill="${stoneLight}" opacity="0.85"/>`,
    `<path d="M286 478 Q292 470 300 474 Q308 470 314 478 Q308 488 300 486 Q292 488 286 478 Z" fill="#5a4b80" opacity="0.85"/>`,
    `<ellipse cx="291" cy="479" rx="3.4" ry="2.4" fill="#2a2148"/><ellipse cx="309" cy="479" rx="3.4" ry="2.4" fill="#2a2148"/>`,
    // big warm smile
    `<path d="M256 490 Q300 534 344 488 Q324 506 300 506 Q276 506 256 490 Z" fill="#33264c"/>`,
    `<path d="M270 498 Q300 520 330 496 Q300 508 270 498 Z" fill="#c97a9a" opacity="0.85"/>`,
    `<path d="M260 492 L268 504 L277 498 Z M340 490 L332 502 L323 496 Z" fill="#fff4ec"/>`,
    strokePath("M254 488 Q300 540 346 486", "#30264e", 5.6),
    strokePath("M246 480 Q244 490 250 496 M354 478 Q356 488 350 494", "#30264e", 3.6, 'opacity="0.7"'),
    dot(252, 470, 11, "#ff9a9a", 0.32) + dot(348, 470, 11, "#ff9a9a", 0.32),
    // warm rim light on right contour
    strokePath("M356 410 C380 428 388 462 376 492", "#ffd8bc", 5.5, 'opacity="0.65"'),
    // stone cracks & moss
    `<path d="M284 398 L290 410 L282 418" fill="none" stroke="#3f3460" stroke-width="3" opacity="0.5" stroke-linecap="round"/>`,
    `<path d="M336 464 C356 458 372 466 376 482 C360 490 342 486 332 476 Z" fill="#4f9a6a" opacity="0.75"/>`,
    `<circle cx="352" cy="470" r="4.6" fill="#8fd08a" opacity="0.75"/>`,
  );
  // daisy crown on its head
  s.add(
    leaf(258, 400, 28, -140, "#4faa6a", "#9fe0b0") + leaf(300, 384, 26, -90, "#3f9a6a", "#9fe0b0") + leaf(342, 398, 28, -40, "#54aa6a", "#9fe0b0"),
    leaf(276, 390, 22, -112, "#3f9a6a", "#9fe0b0") + leaf(324, 390, 22, -68, "#4faa6a", "#9fe0b0"),
    daisy(246, 396, 13, "#fff6e8", "#ffcf5a", 10, 0),
    daisy(272, 382, 15, "#ffe6ec", "#ffcf5a", 11, 12),
    daisy(300, 376, 16, "#fff6e8", "#ffcf5a", 11, 0),
    daisy(328, 382, 15, "#ffe6ec", "#ffcf5a", 11, 8),
    daisy(354, 394, 13, "#fff6e8", "#ffcf5a", 10, 16),
    daisy(236, 410, 9, "#fff6e8", "#ffcf5a", 9, 4),
    daisy(366, 408, 9, "#ffe6ec", "#ffcf5a", 9, 10),
    sparkle(300, 352, 6, "#fff3c0", 0.8, 12),
  );

  // PIGEONS bringing daisies
  s.add(
    pigeon(446, 388, 1.02, "#ece8f8", "#b8b0dc", { flip: -1, rot: 10, neck: "#7fb8b0", daisy: true }),
    pigeon(84, 634, 1.06, "#e0dcf4", "#9c94c8", { flip: 1, neck: "#c48ab0", daisy: true }),
    pigeon(506, 636, 1.0, "#f4ece4", "#c8b8d0", { flip: -1, neck: "#8ab8b0", stem: true }),
    pigeon(150, 316, 0.8, "#ece8f8", "#b0a8d8", { flip: 1, rot: -12, neck: "#8fb8c8", daisy: true }),
    daisy(34, 622, 12, "#fff6e8", "#ffcf5a", 10, 0),
    daisy(132, 618, 11, "#fff6e8", "#ffcf5a", 10, 8),
    daisy(566, 622, 11, "#ffe6ec", "#ffcf5a", 10, 0),
    daisy(410, 620, 10, "#fff6e8", "#ffcf5a", 10, 6),
    // drifting petals
    ...[[176, 392, 10], [212, 342, -24], [398, 256, 30], [182, 500, 16], [452, 468, -18], [330, 306, 44], [556, 492, 12], [52, 470, -30]].map(
      ([px, py, pr]) => `<ellipse cx="${px}" cy="${py}" rx="8" ry="4.4" fill="#fff2e6" opacity="0.8" transform="rotate(${pr} ${px} ${py})"/>`,
    ),
    dust(13102, 24, [60, 560], [540, 360], 110, ["#ffe9a8", "#fff3cf", "#ffd0e0"], { rMax: 2.4, sparkle: 0.3, oMin: 0.25, oMax: 0.85 }),
    sparkle(78, 322, 5, "#ffe08a", 0.75, 10),
    sparkle(530, 224, 4.6, "#fff3c0", 0.7, -8),
  );
  s.vignette(0.4, "#08061e");
}

/* ================================================================== */
/* 132 — The Pegasus Postman                                           */
/* ================================================================== */

export function card132(s: Scene): void {
  const sky = s.lin([
    [0, "#2a2060"],
    [0.22, "#573284"],
    [0.46, "#9c4a8e"],
    [0.68, "#e0728a"],
    [0.86, "#ffb08a"],
    [1, "#ffd2a2"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(13201, 40, [0, 0, 600, 260], ["#fff6d8", "#ffe6a0", "#ffd8e8"], { rMax: 1.8, sparkle: 0.26, sparkleR: 5, oMin: 0.25, oMax: 0.9 }));
  s.add(s.halo(92, 96, 110, "#ffe6b0", 0.5, 0.38));
  s.add(crescent(92, 96, 28, "#ffe8a8", -28));
  s.add(
    cloud(480, 112, 196, "#f0a0a8", 0.62),
    cloud(494, 132, 150, "#ffc0b0", 0.5),
    cloud(116, 208, 160, "#b46c9c", 0.55),
    cloud(556, 246, 150, "#dc8aa0", 0.55),
    cloud(70, 396, 164, "#f4a09a", 0.55),
    cloud(524, 386, 190, "#ffb69c", 0.6),
    cloud(300, 470, 210, "#ffc4a8", 0.42),
    cloud(160, 548, 200, "#ffd0b4", 0.55),
    cloud(486, 566, 230, "#ffd8bc", 0.6),
    gull(178, 136, 0.44, "#fff0e0", 0.75, 3),
    gull(214, 122, 0.34, "#fff0e0", 0.65, 3),
    gull(404, 196, 0.38, "#fff0e0", 0.65, 3),
  );
  // sleeping town at the bottom
  s.add(
    s.halo(300, 700, 240, "#ffc47a", 0.26, 0.45),
    ridge([[0, 660], [110, 632], [230, 650], [350, 626], [470, 648], [600, 622]], "#3a2a66", 820, { opacity: 0.95 }),
    ridge([[0, 702], [140, 680], [290, 694], [430, 674], [600, 692]], "#2a2254", 820),
    cityRow(13202, 786, "#1e1848", "#ffcf6a", 11, 56, 128, 0.42, 1, ["#3a2c68", "#2c2258", "#4a2e6a"]),
    // foreground rooftops & chimneys
    `<path d="M0 800 L0 740 L44 740 L72 706 L100 740 L152 740 L152 800 Z" fill="#171238"/>`,
    `<path d="M152 800 L152 758 L212 758 L242 724 L272 758 L336 758 L336 800 Z" fill="#1b1440"/>`,
    `<path d="M336 800 L336 746 L392 746 L422 712 L452 746 L516 746 L516 800 Z" fill="#171238"/>`,
    `<path d="M516 800 L516 754 L560 754 L586 722 L612 750 L612 800 Z" fill="#1c1542"/>`,
    `<g fill="#ffcf6a" opacity="0.85"><rect x="62" y="760" width="10" height="14" rx="2"/><rect x="222" y="776" width="11" height="15" rx="2"/><rect x="412" y="766" width="10" height="14" rx="2"/><rect x="470" y="780" width="10" height="14" rx="2"/><rect x="566" y="772" width="9" height="13" rx="2"/></g>`,
    // chimneys and smoke curls
    `<g fill="#1a1440"><rect x="112" y="716" width="18" height="30"/><rect x="286" y="726" width="17" height="28"/><rect x="474" y="712" width="18" height="30"/></g>`,
    `<g fill="none" stroke="#f0c8c8" stroke-linecap="round" opacity="0.42" stroke-width="4"><path d="M122 712 C112 694 132 682 122 664 C114 650 128 638 124 626"/><path d="M294 722 C286 706 304 694 296 678"/><path d="M482 708 C472 690 492 678 482 660 C474 646 488 634 486 622"/></g>`,
    // trees on the hill
    roundTree(64, 678, 30, 22, "#3a2856", "#2f4a6a", "#5a7a98") +
      roundTree(530, 668, 28, 20, "#3a2856", "#2f4a6a", "#5a7a98") +
      roundTree(238, 694, 24, 17, "#34245a", "#2a4664", "#557494") +
      roundTree(404, 684, 26, 18, "#34245a", "#2a4664", "#557494"),
    // mist over the rooftops
    waveBand(706, 12, 230, s.lin([[0, "#ffd0b8", 0.36], [1, "#ffd0b8", 0]]), 0.5, 760),
  );

  // PEGASUS POSTMAN flying across the dusk
  s.add(s.halo(300, 352, 240, "#fff0f4", 0.26, 0.45));
  const coat = s.linAt([[0, "#ffffff"], [0.4, "#f6ecff"], [0.75, "#d8c6f2"], [1, "#ac96d8"]], 190, 250, 360, 450);
  const coatSh = s.linAt([[0, "#e2d4f6"], [0.55, "#c2aee6"], [1, "#8f7cc0"]], 220, 310, 400, 450);
  const peg = `<g transform="translate(292 366) rotate(-8)">` +
    // far wing
    [-104, -90, -76, -62, -48].map((a, i) => feather(36, -44, 186 - Math.abs(i - 2) * 16, a, 23, ["#bca8e4", "#cdbcf0", "#ddd0f6", "#cdbcf0", "#b8a2e0"][i], "#9a86c8")).join("") +
    [-98, -82, -66].map((a) => feather(34, -42, 86, a, 19, "#e6dcfa", "#b8a6de")).join("") +
    // flowing tail
    strokePath("M-88 -14 C-146 -36 -196 -22 -238 12", "#ffa8d0", 18) +
    strokePath("M-92 -6 C-152 -10 -204 16 -230 54", "#d2b0ff", 16) +
    strokePath("M-88 4 C-140 16 -178 48 -196 88", "#fff0fa", 13) +
    strokePath("M-90 -18 C-136 -44 -176 -48 -206 -32", "#ffd08a", 11) +
    // far hind leg
    `<path d="M-62 30 C-92 54 -120 70 -148 76" fill="none" stroke="#b49edc" stroke-width="28" stroke-linecap="round"/>` +
    `<path d="M-150 74 L-176 82 L-170 96 L-142 90 Z" fill="#e8b25a"/>` +
    // far front leg
    `<path d="M64 24 C92 42 114 56 138 58" fill="none" stroke="#c4b0e6" stroke-width="26" stroke-linecap="round"/>` +
    `<path d="M136 48 L162 54 L160 70 L132 68 Z" fill="#d99a4a"/>` +
    // body
    `<ellipse cx="0" cy="0" rx="108" ry="62" fill="${coat}" transform="rotate(-4)"/>` +
    `<ellipse cx="-6" cy="18" rx="88" ry="38" fill="${coatSh}" opacity="0.5"/>` +
    `<path d="M-66 -34 C-36 -52 14 -54 48 -40 C14 -42 -34 -38 -66 -24 Z" fill="#ffffff" opacity="0.65"/>` +
    // near hind leg
    `<path d="M-54 36 C-58 66 -44 88 -20 98" fill="none" stroke="${coat}" stroke-width="30" stroke-linecap="round"/>` +
    `<path d="M-54 48 C-54 68 -42 84 -26 92" fill="none" stroke="${coatSh}" stroke-width="8" stroke-linecap="round" opacity="0.5"/>` +
    `<path d="M-42 90 L-18 98 L-16 114 L-44 110 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#d99a4a"]])}"/>` +
    // near front leg (raised)
    `<path d="M58 32 C76 54 86 76 100 86" fill="none" stroke="${coat}" stroke-width="30" stroke-linecap="round"/>` +
    `<path d="M84 82 C98 92 112 88 124 78" fill="none" stroke="${coat}" stroke-width="24" stroke-linecap="round"/>` +
    `<path d="M118 66 L140 76 L132 90 L112 80 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#d99a4a"]])}"/>` +
    // neck
    `<path d="M58 -30 C78 -62 106 -84 142 -94 L170 -52 C138 -40 116 -16 100 14 Z" fill="${coat}"/>` +
    // mane streaming back
    strokePath("M132 -88 C104 -82 78 -64 56 -40", "#ffa8d0", 14) +
    strokePath("M122 -98 C88 -98 58 -80 32 -54", "#ffd08a", 12) +
    strokePath("M114 -84 C86 -70 62 -48 48 -22", "#c8a8ff", 11) +
    strokePath("M106 -96 C78 -96 54 -84 38 -68", "#fff0fa", 9) +
    // ears
    `<path d="M136 -122 C128 -144 132 -158 142 -164 C150 -150 154 -132 154 -116 Z" fill="${coat}"/>` +
    `<path d="M146 -118 C144 -136 148 -146 154 -152 C160 -140 162 -126 162 -114 Z" fill="${coat}"/>` +
    `<path d="M140 -126 C134 -140 136 -150 142 -156 C148 -146 150 -134 150 -122 Z" fill="#ffb8d0"/>` +
    // head
    `<ellipse cx="160" cy="-98" rx="42" ry="38" fill="${coat}" transform="rotate(8 160 -98)"/>` +
    `<ellipse cx="190" cy="-80" rx="28" ry="23" fill="${s.lin([[0, "#fff6f8"], [1, "#eed8f0"]])}" transform="rotate(8 190 -80)"/>` +
    `<ellipse cx="202" cy="-86" rx="4.6" ry="3.6" fill="#b48aa8" transform="rotate(8 202 -86)"/>` +
    `<path d="M182 -66 Q194 -58 206 -68" fill="none" stroke="#8a5a78" stroke-width="3.4" stroke-linecap="round"/>` +
    dot(150, -74, 10, "#ff9fb0", 0.5) +
    // eye
    `<ellipse cx="166" cy="-102" rx="9" ry="10" fill="#2a1c40"/><circle cx="169" cy="-105.5" r="3.4" fill="#fff"/><circle cx="163" cy="-98" r="1.8" fill="#fff" opacity="0.8"/>` +
    strokePath("M153 -114 Q166 -120 180 -113", "#6a4a90", 4, 'opacity="0.75"') +
    // postal cap
    `<path d="M126 -128 C128 -160 176 -166 186 -138 C170 -134 146 -130 126 -128 Z" fill="${s.lin([[0, "#5fb8c8"], [0.55, "#2f8a9a"], [1, "#1f5e7c"]])}"/>` +
    `<path d="M124 -130 C150 -136 176 -136 190 -128 L190 -118 C170 -124 146 -124 124 -120 Z" fill="#ffd166"/>` +
    `<path d="M180 -128 C206 -126 224 -116 226 -104 C208 -104 190 -112 176 -120 Z" fill="#1c4e6c"/>` +
    `<path d="M168 -154 L178 -146 L168 -138 L158 -146 Z" fill="#ffe08a"/><path d="M162 -147 L168 -143 L174 -147 L168 -143 Z" fill="#c98a2e"/>` +
    // mail satchel & strap
    `<path d="M62 -36 C34 -8 4 16 -28 30" fill="none" stroke="#1f5a6c" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M62 -36 C34 -8 4 16 -28 30" fill="none" stroke="#2f8a98" stroke-width="7" stroke-linecap="round"/>` +
    `<g transform="translate(-42 12) rotate(14)">` +
      `<rect x="-34" y="-26" width="68" height="58" rx="12" fill="${s.lin([[0, "#3fa8b0"], [0.55, "#23808e"], [1, "#155a70"]])}"/>` +
      `<path d="M-34 -8 C-22 6 22 6 34 -8 L34 -26 L-34 -26 Z" fill="#2f98a4"/>` +
      `<path d="M-34 -8 C-22 6 22 6 34 -8" fill="none" stroke="#ffe0a0" stroke-width="4"/>` +
      `<rect x="-8" y="-8" width="16" height="16" rx="4" fill="#ffd166"/><rect x="-4" y="-4" width="8" height="8" rx="2" fill="#b07a2e"/>` +
      // letters peeking out
      `<g transform="translate(-16 -30) rotate(-14)"><rect x="-15" y="-10" width="30" height="20" rx="3" fill="#fff6e6"/><path d="M-15 -10 L0 2 L15 -10" fill="none" stroke="#d09a9a" stroke-width="2.4"/><circle cx="0" cy="2" r="3.4" fill="#e2556a"/></g>` +
      `<g transform="translate(14 -28) rotate(12)"><rect x="-14" y="-9" width="28" height="18" rx="3" fill="#fff0ec"/><path d="M-14 -9 L0 2 L14 -9" fill="none" stroke="#d09a9a" stroke-width="2.2"/></g>` +
      `</g>` +
    // near wing, spread wide and bright
    [-166, -150, -134, -118, -102, -86].map((a, i) => feather(-6, -42, [150, 176, 194, 198, 184, 156][i], a, 23, ["#c8b4ee", "#dccdf6", "#f0e6ff", "#fff8ff", "#f2e8ff", "#dccdf6"][i], "#a892d4")).join("") +
    [-158, -142, -126, -110, -94].map((a, i) => feather(-4, -40, 94 - Math.abs(i - 2) * 10, a, 19, ["#e6dcfa", "#f4eeff", "#ffffff", "#f4eeff", "#e6dcfa"][i], "#b8a6de")).join("") +
    `</g>`;
  s.add(peg);

  // fluttering cloud-sealed letters scattering down toward the town
  const letters: Array<[number, number, number, string, string, string]> = [
    [226, 470, -22, "#fff6e6", "#b07a8a", "#e2556a"],
    [162, 506, 16, "#fff0ec", "#b07a9a", "#e2556a"],
    [322, 508, -10, "#fff6e6", "#b07a8a", "#f08a5a"],
    [118, 578, 26, "#fff0ec", "#b07a9a", "#e2556a"],
    [268, 576, -16, "#fff6e6", "#b07a8a", "#e2556a"],
    [408, 548, 18, "#fff0ec", "#b07a9a", "#f08a5a"],
    [484, 608, -24, "#fff6e6", "#b07a8a", "#e2556a"],
    [188, 644, 10, "#fff0ec", "#b07a9a", "#e2556a"],
    [352, 648, -12, "#fff6e6", "#b07a8a", "#f08a5a"],
  ];
  for (const [lx, ly, rot, fill, line, seal] of letters) {
    s.add(s.halo(lx, ly, 38, "#fff0d0", 0.34, 0.4), envelope(lx, ly, 46, fill, line, rot, seal));
  }
  // letter flight trail from the satchel
  s.add(
    `<g fill="none" stroke="#fff3e0" stroke-linecap="round" stroke-dasharray="2 10" opacity="0.6"><path d="M232 406 C210 436 190 456 168 486 M250 420 C272 456 300 474 330 490 M262 428 C300 464 348 494 404 528 M266 434 C246 470 214 500 176 536" stroke-width="4"/></g>`,
    dust(13203, 34, [90, 560], [470, 420], 130, ["#fff0d8", "#ffe08a", "#ffd0e0", "#fff8f0"], { rMax: 2.8, sparkle: 0.36, oMin: 0.3, oMax: 0.95 }),
    sparkle(148, 448, 6.5, "#fff6d8", 0.85, 12),
    sparkle(356, 520, 5.5, "#ffe08a", 0.85, -10),
    sparkle(528, 498, 5, "#fff3e0", 0.8, 8),
    sparkle(246, 622, 4.6, "#ffe08a", 0.8, 14),
    // feathers drifting
    `<g fill="#f4eaff" opacity="0.75"><ellipse cx="128" cy="356" rx="12" ry="4.6" transform="rotate(-24 128 356)"/><ellipse cx="516" cy="456" rx="11" ry="4.4" transform="rotate(28 516 456)"/><ellipse cx="82" cy="536" rx="10" ry="4" transform="rotate(-12 82 536)"/><ellipse cx="564" cy="308" rx="10" ry="4" transform="rotate(18 564 308)"/></g>`,
  );
  s.vignette(0.34, "#100a2a");
}

/* ================================================================== */
/* 133 — The Sphinx's Riddle                                           */
/* ================================================================== */

export function card133(s: Scene): void {
  const sky = s.lin([
    [0, "#101440"],
    [0.28, "#282064"],
    [0.56, "#583a80"],
    [0.8, "#ae5c8a"],
    [1, "#e8907a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(13301, 62, [0, 0, 600, 360], ["#fff6d8", "#ffe6a0", "#d8c8ff", "#cfe2ff"], { rMax: 1.9, sparkle: 0.28, sparkleR: 5.5, oMin: 0.25, oMax: 0.95 }));
  s.add(s.halo(132, 116, 140, "#ffe6b0", 0.55, 0.38));
  s.add(`<circle cx="132" cy="116" r="44" fill="${s.radAt([[0, "#fffbe6"], [0.58, "#ffe6a0"], [1, "#ffc46a"]], 132, 116, 46)}" filter="${s.glow(10, 2)}"/>`);
  s.add(
    `<circle cx="116" cy="102" r="10" fill="#f0c878" opacity="0.4"/><circle cx="146" cy="134" r="7" fill="#f0c878" opacity="0.35"/><circle cx="112" cy="136" r="5" fill="#f0c878" opacity="0.3"/>`,
    // shooting star
    `<path d="M402 86 L464 124" stroke="${s.linAt([[0, "#fff6d8", 0], [1, "#fff6d8", 0.85]], 402, 86, 464, 124)}" stroke-width="4" stroke-linecap="round"/><circle cx="464" cy="124" r="4" fill="#fff6d8"/>`,
    cloud(444, 128, 150, "#6a4a96", 0.45),
    cloud(86, 220, 170, "#7a4a92", 0.45),
    cloud(532, 228, 130, "#a85c92", 0.5),
    cloud(300, 180, 110, "#b06090", 0.3),
  );
  // horizon glow
  s.add(s.halo(402, 420, 270, "#ffb47a", 0.45, 0.4));

  // PYRAMIDS
  s.add(
    // far small pyramid, left
    `<polygon points="64,342 0,458 150,458" fill="#8a5488"/>`,
    `<polygon points="64,342 84,458 150,458" fill="#4a346e"/>`,
    `<path d="M64 342 L84 458" stroke="#ffcf9a" stroke-width="3" opacity="0.5"/>`,
    // middle pyramid, left
    `<polygon points="180,292 26,478 336,478" fill="${s.linAt([[0, "#ffcf8a"], [0.5, "#e0965e"], [1, "#b0625a"]], 180, 292, 100, 480)}"/>`,
    `<polygon points="180,292 214,478 336,478" fill="${s.linAt([[0, "#6a467a"], [1, "#3a2a62"]], 190, 300, 320, 480)}"/>`,
    `<path d="M180 292 L214 478" stroke="#ffd8a8" stroke-width="4" opacity="0.65"/>`,
    `<path d="M180 292 L26 478" stroke="#ffe6b8" stroke-width="3.4" opacity="0.55"/>`,
    `<g stroke="#8a4f4e" stroke-width="2.4" opacity="0.35" fill="none"><path d="M124 376 L248 376 M96 420 L282 420 M146 338 L164 478 M208 364 L232 478"/></g>`,
    // big pyramid, center-right
    `<polygon points="432,218 268,476 600,476" fill="${s.linAt([[0, "#ffe0a0"], [0.35, "#f0aa62"], [0.72, "#c9744e"], [1, "#965060"]], 432, 218, 320, 480)}"/>`,
    `<polygon points="432,218 478,476 600,476" fill="${s.linAt([[0, "#6a487e"], [0.5, "#453064"], [1, "#2a2050"]], 440, 230, 590, 480)}"/>`,
    `<path d="M432 218 L478 476" stroke="#ffe0b0" stroke-width="5" opacity="0.75"/>`,
    `<path d="M432 218 L268 476" stroke="#fff0c4" stroke-width="4" opacity="0.6"/>`,
    `<g stroke="#8a5344" stroke-width="2.6" opacity="0.32" fill="none"><path d="M376 350 L514 350 M338 410 L548 410 M306 444 L574 444 M404 276 L392 476 M454 312 L454 476"/></g>`,
    // golden capstone glow
    `<polygon points="432,218 446,238 432,246 418,238" fill="#fff6d0" opacity="0.85"/>`,
    sparkle(432, 212, 10, "#fff6d8", 0.95, 10),
    sparkle(398, 250, 5, "#ffe08a", 0.8, -10),
    // tiny lit entry
    `<path d="M354 476 L354 456 Q362 448 370 456 L370 476 Z" fill="#ffe6a0" opacity="0.85"/>`,
    // palms far right
    `<g fill="#2a2050"><path d="M562 478 C556 446 558 418 566 396 L572 396 C568 424 568 452 574 478 Z"/><path d="M568 396 C552 380 538 376 526 380 C540 388 552 394 564 404 Z"/><path d="M568 396 C584 378 600 374 610 378 C598 388 584 394 574 404 Z"/><path d="M568 396 C558 378 544 366 528 362 C540 378 552 390 564 400 Z"/><path d="M568 396 C580 376 592 364 606 358 C596 376 584 388 572 400 Z"/></g>`,
  );
  // SAND DUNES
  s.add(
    ridge([[0, 478], [120, 458], [250, 474], [390, 452], [510, 470], [600, 456]], s.lin([[0, "#c4747a"], [0.5, "#e09a76"], [1, "#b46678"]]), 820, { opacity: 0.95 }),
    `<path d="M0 486 C120 470 240 484 360 466 C460 454 540 470 600 460" fill="none" stroke="#ffd0a0" stroke-width="4" opacity="0.45"/>`,
    ridge([[0, 548], [110, 520], [240, 542], [370, 514], [500, 538], [600, 518]], s.lin([[0, "#a45a66"], [0.5, "#d08a62"], [1, "#8f4d64"]]), 820),
    ridge([[0, 636], [140, 604], [280, 626], [420, 596], [540, 620], [600, 608]], s.lin([[0, "#7a4660"], [0.5, "#a8644e"], [1, "#6a3e5c"]]), 820),
    // dune ripple lines
    `<g fill="none" stroke="#ffcf9a" stroke-linecap="round" opacity="0.35"><path d="M40 570 Q110 552 180 568 M420 562 Q490 546 560 560 M60 668 Q150 648 240 664 M400 656 Q480 640 552 652 M40 742 Q120 722 200 738" stroke-width="3.6"/></g>`,
    ridge([[0, 760], [160, 730], [320, 748], [470, 720], [600, 738]], s.lin([[0, "#2f2048"], [0.5, "#4a2e52"], [1, "#241a3e"]]), 820),
  );
  // framing palm trunks & fronds
  s.add(
    `<path d="M-12 810 C-2 710 8 620 26 548 C34 520 44 500 56 486 L74 494 C58 516 48 544 42 574 C30 642 30 726 40 810 Z" fill="#120e2a"/>`,
    `<path d="M56 486 C38 468 18 462 0 468 C18 478 36 488 52 500 Z" fill="#142236"/>`,
    `<path d="M56 486 C74 464 96 458 116 462 C98 474 80 486 64 500 Z" fill="#142236"/>`,
    `<path d="M56 486 C50 462 38 444 20 434 C32 454 42 472 50 494 Z" fill="#1a2c40"/>`,
    `<path d="M56 486 C68 460 84 444 104 436 C90 458 78 476 66 494 Z" fill="#1a2c40"/>`,
    `<path d="M56 486 C42 480 24 478 8 482 C26 488 42 494 54 502 Z" fill="#1a2c40"/>`,
    `<g fill="#ffb86a" opacity="0.55"><circle cx="72" cy="492" r="7"/><circle cx="84" cy="488" r="5.4"/><circle cx="64" cy="502" r="5"/></g>`,
    `<path d="M612 810 C602 700 592 610 574 540 C566 512 556 492 544 478 L526 486 C542 508 552 536 558 566 C570 636 570 726 560 810 Z" fill="#120e2a"/>`,
    `<path d="M544 478 C526 460 506 454 488 460 C506 470 524 480 540 492 Z" fill="#142236"/>`,
    `<path d="M544 478 C562 456 584 450 604 454 C586 466 568 478 552 492 Z" fill="#142236"/>`,
    `<path d="M544 478 C538 454 526 436 508 426 C520 446 530 464 538 486 Z" fill="#1a2c40"/>`,
    `<path d="M544 478 C556 452 572 436 592 428 C578 450 566 468 554 486 Z" fill="#1a2c40"/>`,
    `<path d="M544 478 C560 472 578 470 594 474 C576 480 560 486 548 494 Z" fill="#1a2c40"/>`,
    `<g fill="#ffb86a" opacity="0.55"><circle cx="528" cy="484" r="6.4"/><circle cx="516" cy="480" r="4.8"/></g>`,
  );

  // magical glow around the sphinx and scroll
  s.add(s.halo(300, 560, 240, "#ffcf8a", 0.34, 0.45));

  // SPHINX — reclining lion body, friendly face, nemes headdress and scarf
  const sand = s.linAt([[0, "#ffe0a0"], [0.35, "#f0b86a"], [0.7, "#c98852"], [1, "#8a5a48"]], 250, 500, 420, 690);
  const sandSh = s.linAt([[0, "#d99a5a"], [0.6, "#a86a4a"], [1, "#74464a"]], 200, 560, 360, 690);
  const nemesG = s.linAt([[0, "#5fc0b0"], [0.5, "#2f8a92"], [1, "#1d5a78"]], 230, 340, 380, 520);
  const nemesClip = s.clipRaw(`<path d="M230 402 C226 358 254 326 300 326 C346 326 374 358 370 402 L400 512 L360 522 L344 424 C330 438 270 438 256 424 L240 522 L200 512 Z"/>`);
  s.add(
    // tail curling on the sand, right
    strokePath("M410 648 C468 650 504 672 506 700 C506 718 486 728 468 720", "#3f2a4a", 28),
    strokePath("M410 648 C468 650 504 672 506 700 C506 718 486 728 468 720", sand, 20),
    `<path d="M468 720 C452 728 434 720 430 704 C446 700 462 704 474 712 Z" fill="${sand}"/>`,
    // hind haunches
    `<ellipse cx="196" cy="606" rx="62" ry="54" fill="${sandSh}"/>`,
    `<ellipse cx="404" cy="606" rx="62" ry="54" fill="${sand}"/>`,
    `<ellipse cx="190" cy="640" rx="42" ry="22" fill="${sandSh}"/>`,
    `<ellipse cx="410" cy="640" rx="42" ry="22" fill="${sand}"/>`,
    // body
    `<ellipse cx="300" cy="592" rx="128" ry="82" fill="${sand}"/>`,
    `<path d="M190 620 C232 684 368 686 414 620 C384 692 220 694 190 620 Z" fill="#6a4050" opacity="0.45"/>`,
    // chest fluff
    `<ellipse cx="300" cy="570" rx="56" ry="56" fill="#fff0c8" opacity="0.72"/>`,
    `<path d="M268 596 Q278 608 272 620 Q288 612 290 628 Q302 614 312 628 Q318 612 334 618 Q326 604 336 592" fill="none" stroke="#e0b070" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
  );
  // nemes headdress behind face
  s.add(
    `<path d="M230 402 C226 358 254 326 300 326 C346 326 374 358 370 402 L400 512 L360 522 L344 424 C330 438 270 438 256 424 L240 522 L200 512 Z" fill="${nemesG}"/>`,
    `<g clip-path="${nemesClip}">` +
      `<g fill="#ffd166">` +
        [342, 366, 390, 414, 438, 462, 486, 510, 534].map((y) => `<rect x="190" y="${y}" width="220" height="12"/>`).join("") +
      `</g>` +
      `<g fill="none" stroke="#ffe6a0" stroke-width="2.2" opacity="0.55">` +
        [352, 376, 400, 424, 448, 472, 496, 520, 544].map((y) => `<path d="M190 ${y} Q300 ${y + 8} 410 ${y}"/>`).join("") +
      `</g>` +
    `</g>`,
    `<path d="M230 402 C226 358 254 326 300 326 C346 326 374 358 370 402" fill="none" stroke="#1a4e6a" stroke-width="7" opacity="0.6"/>`,
    // gold brow band
    `<path d="M234 398 C262 380 338 380 366 398 L364 414 C336 398 264 398 236 414 Z" fill="${s.lin([[0, "#fff0b0"], [0.5, "#ffc85a"], [1, "#d98a2e"]])}"/>`,
    `<circle cx="300" cy="396" r="9" fill="#ffe08a"/><path d="M300 384 C296 378 302 372 306 376 C304 380 302 382 300 384 Z" fill="#ffd166"/>`,
    // face
    `<ellipse cx="300" cy="442" rx="44" ry="46" fill="${s.linAt([[0, "#ffe6bc"], [0.55, "#f4c48a"], [1, "#d9945e"]], 270, 410, 330, 484)}"/>`,
    // ears peeking out (lion-ish)
    `<ellipse cx="246" cy="430" rx="11" ry="15" fill="#e8b078"/><ellipse cx="246" cy="432" rx="5" ry="8" fill="#c9845e"/>`,
    `<ellipse cx="354" cy="430" rx="11" ry="15" fill="#e8b078"/><ellipse cx="354" cy="432" rx="5" ry="8" fill="#c9845e"/>`,
    // eyes: friendly, slightly pondering (one brow raised)
    `<ellipse cx="280" cy="438" rx="10" ry="11.4" fill="#fff8ec"/><circle cx="282" cy="440" r="6.4" fill="#5a3a2a"/><circle cx="283" cy="439" r="2.4" fill="#1c1420"/><circle cx="285" cy="436.4" r="2.2" fill="#fff"/>`,
    `<ellipse cx="322" cy="438" rx="10" ry="11.4" fill="#fff8ec"/><circle cx="320" cy="440" r="6.4" fill="#5a3a2a"/><circle cx="321" cy="439" r="2.4" fill="#1c1420"/><circle cx="323" cy="436.4" r="2.2" fill="#fff"/>`,
    strokePath("M266 420 Q278 412 292 418 M308 414 Q322 406 336 416", "#8a5a3a", 4.2),
    `<g stroke="#5a3a2a" stroke-width="2.6" stroke-linecap="round"><path d="M268 434 L262 430 M268 440 L261 442 M332 434 L338 430 M332 440 L339 442"/></g>`,
    // nose & gentle knowing smile
    `<path d="M292 452 Q300 446 308 452 Q308 462 300 464 Q292 462 292 452 Z" fill="#c9845e"/>`,
    `<ellipse cx="296" cy="454" rx="3" ry="2.2" fill="#7a4a3a"/><ellipse cx="304" cy="454" rx="3" ry="2.2" fill="#7a4a3a"/>`,
    `<path d="M284 472 Q300 484 318 470" fill="none" stroke="#8a4a3a" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M318 470 Q326 466 328 458" fill="none" stroke="#8a4a3a" stroke-width="3.4" stroke-linecap="round"/>`,
    dot(268, 462, 8, "#ff9a9a", 0.45) + dot(332, 462, 8, "#ff9a9a", 0.45),
    // little striped pharaoh beard braid
    `<path d="M292 490 L308 490 L306 524 C300 530 296 530 294 524 Z" fill="${nemesG}"/>`,
    `<path d="M292 500 L308 500 M293 510 L307 510 M294 520 L306 520" stroke="#ffd166" stroke-width="4"/>`,
    `<circle cx="300" cy="530" r="6" fill="#ffd166"/>`,
  );
  // rose scarf around neck, tail blowing left
  s.add(
    `<path d="M242 500 C266 526 334 526 358 496 C360 512 350 524 338 530 C312 544 280 544 254 528 C246 522 240 512 242 500 Z" fill="${s.linAt([[0, "#ff9fb0"], [0.5, "#e0587a"], [1, "#a82e64"]], 242, 500, 358, 536)}"/>`,
    `<g fill="#ffe0a0" opacity="0.85"><circle cx="268" cy="518" r="3.6"/><circle cx="292" cy="528" r="3.6"/><circle cx="318" cy="526" r="3.6"/><circle cx="340" cy="514" r="3.6"/></g>`,
    `<path d="M242 504 C218 498 196 506 176 524 C160 538 140 540 122 534 L130 552 C156 558 182 550 200 534 C214 522 230 516 246 516 Z" fill="${s.lin([[0, "#ff8fa8"], [1, "#c93a6a"]])}"/>`,
    `<path d="M246 512 C224 514 206 524 190 540" fill="none" stroke="#ffd0a0" stroke-width="3" stroke-dasharray="6 6" opacity="0.8"/>`,
    `<g stroke="#ffd0a0" stroke-width="4.4" stroke-linecap="round"><path d="M124 536 L112 552 M132 540 L122 558 M140 544 L132 560 M148 546 L142 560"/></g>`,
  );
  // front legs (upper part) and paws resting on the scroll & slab
  s.add(
    `<path d="M256 584 C244 616 232 644 228 670 L268 674 C272 646 284 616 294 592 Z" fill="${sand}"/>`,
    `<path d="M344 584 C356 616 368 644 372 670 L332 674 C328 646 316 616 306 592 Z" fill="${sand}"/>`,
    `<path d="M262 600 C250 628 242 650 240 668 L252 670 C256 648 266 622 276 600 Z" fill="#ffe6b0" opacity="0.4"/>`,
  );
  // stone slab & unrolled scroll
  const scrollG = s.linAt([[0, "#fff6e0"], [0.45, "#f6e2ba"], [1, "#d4ae7a"]], 200, 660, 400, 790);
  s.add(
    // slab
    `<path d="M132 690 L468 690 L492 730 L108 730 Z" fill="${s.lin([[0, "#d4946a"], [1, "#8a5a52"]])}"/>`,
    `<path d="M108 730 L492 730 L486 752 L114 752 Z" fill="#5a3a48"/>`,
    `<path d="M132 690 L468 690" stroke="#ffd0a0" stroke-width="4" opacity="0.65"/>`,
    // scroll sheet
    s.halo(300, 706, 160, "#ffe0a0", 0.36, 0.42),
    `<path d="M212 682 C264 692 334 692 390 680 L404 772 C344 788 256 788 198 772 Z" fill="${scrollG}"/>`,
    `<path d="M212 682 C264 692 334 692 390 680 L394 704 C336 716 260 716 206 704 Z" fill="#fff6e4" opacity="0.55"/>`,
    // rolled ends
    `<ellipse cx="206" cy="682" rx="17" ry="37" fill="${s.lin([[0, "#fff6e0"], [1, "#c9a06a"]])}"/><ellipse cx="206" cy="682" rx="8" ry="24" fill="#d4b080"/><circle cx="206" cy="682" r="4" fill="#a87848"/>`,
    `<ellipse cx="396" cy="681" rx="17" ry="37" fill="${s.lin([[0, "#fff6e0"], [1, "#c9a06a"]])}"/><ellipse cx="396" cy="681" rx="8" ry="24" fill="#d4b080"/><circle cx="396" cy="681" r="4" fill="#a87848"/>`,
    // border & abstract squiggle "riddle" lines (no letters)
    `<g fill="none" stroke="#b07a4a" stroke-width="2.6" opacity="0.6"><path d="M222 716 C270 726 330 726 380 714 M216 750 C270 762 336 762 390 748"/></g>`,
    `<g fill="none" stroke="#7a4a32" stroke-width="4" stroke-linecap="round" opacity="0.8">` +
      `<path d="M232 728 C244 716 258 720 254 730 C250 738 238 734 244 726 C252 718 268 722 276 732 C286 744 300 730 296 718 C292 708 278 712 282 722"/>` +
      `<path d="M312 724 C320 712 334 714 334 724 C334 734 320 738 316 728 C314 720 326 712 340 718 C350 722 356 732 348 738 C340 744 332 738 336 730"/>` +
      `<path d="M238 748 C248 740 260 744 256 754 C252 760 242 756 248 750 M282 752 C292 744 304 750 300 758 M326 752 C336 744 350 748 346 758 C342 764 332 760 338 752 C344 746 356 750 366 756"/>` +
      `</g>`,
    // gold seal & star doodle
    `<circle cx="366" cy="768" r="11" fill="#ffd166" stroke="#c9862e" stroke-width="3"/><circle cx="366" cy="768" r="4" fill="#c9862e"/>`,
    star5(300, 696, 9, "#ffcf5a", 0.85, -90),
    // paws on top of the scroll
    `<ellipse cx="230" cy="682" rx="40" ry="26" fill="${sand}"/>`,
    `<ellipse cx="370" cy="682" rx="40" ry="26" fill="${sand}"/>`,
    `<g fill="none" stroke="#8a5648" stroke-width="3.4" stroke-linecap="round" opacity="0.75"><path d="M208 684 Q214 694 220 696 M226 688 Q232 698 238 700 M244 684 Q248 692 252 694 M348 684 Q354 694 360 696 M366 688 Q372 698 378 700 M384 684 Q388 692 392 694"/></g>`,
    `<g stroke="#fff0c8" stroke-width="4" stroke-linecap="round" opacity="0.7"><path d="M204 672 Q206 682 212 690 M392 672 Q390 682 384 690"/></g>`,
  );
  // sand details & glowing lantern
  s.add(
    s.halo(126, 716, 76, "#ffcf6a", 0.5, 0.38),
    `<path d="M114 706 L138 706 L134 734 L118 734 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#e0903a"]])}" stroke="#7a4c2a" stroke-width="3"/>`,
    `<path d="M112 706 Q126 690 140 706 Z" fill="#b5743a"/><rect x="118" y="734" width="16" height="6" rx="3" fill="#8a5a2a"/><path d="M126 692 L126 700" stroke="#c9862e" stroke-width="3"/><circle cx="126" cy="721" r="6" fill="#fffbe6" opacity="0.9"/>`,
    `<ellipse cx="126" cy="746" rx="26" ry="6" fill="#2a1a3a" opacity="0.45"/>`,
    // desert grass & stones
    grassTuft(58, 776, 34, "#3a5a5a"),
    grassTuft(548, 786, 36, "#3a5a5a"),
    grassTuft(500, 746, 26, "#3a5a5a"),
    `<ellipse cx="486" cy="770" rx="24" ry="11" fill="#7a5a6a"/><ellipse cx="478" cy="766" rx="11" ry="4.6" fill="#e0b89a" opacity="0.45"/>`,
    `<ellipse cx="70" cy="752" rx="20" ry="9" fill="#6a4a62"/>`,
    daisy(80, 726, 8, "#fff0d8", "#ffcf5a", 9, 0),
    // floating riddle sparkles & swirls rising from the scroll
    sparkle(320, 610, 8, "#ffe08a", 0.95, 12),
    sparkle(268, 590, 6, "#fff6d8", 0.9, -8),
    sparkle(348, 556, 6.5, "#ffe08a", 0.85, 16),
    sparkle(288, 534, 5, "#fff3c0", 0.8, 0),
    sparkle(240, 630, 5, "#fff3c0", 0.85, 10),
    `<g fill="none" stroke="#ffe08a" stroke-linecap="round" opacity="0.75"><path d="M332 584 C348 566 372 570 366 588 C362 600 344 598 346 584 C348 574 362 572 374 578" stroke-width="4.4"/><path d="M252 566 C240 548 258 534 270 544 C278 552 270 564 260 560" stroke-width="4"/></g>`,
    dust(13302, 34, [100, 640], [500, 420], 110, ["#ffe9a8", "#fff6d8", "#ffd0c0", "#ffd8a0"], { rMax: 2.8, sparkle: 0.36, oMin: 0.3, oMax: 0.95 }),
    firefly(492, 642, 2.8, 0.9),
    firefly(176, 662, 2.6, 0.85),
    firefly(420, 606, 2.4, 0.8),
  );
  s.vignette(0.42, "#080618");
}

/* ================================================================== */
/* 134 — The Basilisk's Glasses                                        */
/* ================================================================== */

export function card134(s: Scene): void {
  const glass = s.lin([
    [0, "#5fbcd4"],
    [0.3, "#94dcd6"],
    [0.58, "#cdeccf"],
    [0.82, "#ffe6b4"],
    [1, "#ffd0a0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${glass}"/>`);
  // soft garden greenery beyond the glass
  s.add(
    foliageCluster(84, 470, 104, ["#4aa88a", "#68c09a", "#3f9484"], 13401, 10),
    foliageCluster(520, 458, 110, ["#4aa88a", "#68c09a", "#3f9484"], 13402, 10),
    `<g opacity="0.55">${foliageCluster(300, 494, 120, ["#7fd0a8", "#5fba96", "#96dab0"], 13403, 9)}</g>`,
    cloud(430, 150, 180, "#ffffff", 0.55),
    cloud(150, 230, 140, "#fff6e6", 0.5),
  );
  // sun & rays
  s.add(s.halo(104, 104, 170, "#fff0b0", 0.85, 0.32));
  s.add(`<circle cx="104" cy="104" r="44" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffe98a"], [1, "#ffc44a"]], 104, 104, 46)}" filter="${s.glow(10, 2)}"/>`);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.2;
    s.add(strokePath(`M${f(104 + Math.cos(a) * 58)} ${f(104 + Math.sin(a) * 58)} L${f(104 + Math.cos(a) * 76)} ${f(104 + Math.sin(a) * 76)}`, "#ffe08a", 4, 'opacity="0.6"'));
  }
  // greenhouse frame & panes
  let frame = `<g fill="none" stroke-linecap="round">`;
  frame += `<g stroke="#2f7a80" stroke-width="11">` +
    [118, 236, 354, 472, 590].map((x) => `<path d="M${x} 0 L${x} 566"/>`).join("") +
    [92, 214, 338, 462, 570].map((y) => `<path d="M0 ${y} L600 ${y}"/>`).join("") +
    `<path d="M-10 78 C120 -16 480 -16 610 78"/>` +
    `</g>`;
  frame += `<g stroke="#bfeee0" stroke-width="4" opacity="0.75">` +
    [118, 236, 354, 472, 590].map((x) => `<path d="M${x - 3} 10 L${x - 3} 560"/>`).join("") +
    [92, 214, 338, 462].map((y) => `<path d="M0 ${y - 3} L600 ${y - 3}"/>`).join("") +
    `<path d="M-8 72 C120 -20 480 -20 608 72"/>` +
    `</g>`;
  frame += `</g>`;
  s.add(frame);
  s.add(lightShaft(s, [[86, 90], [156, 116], [430, 560], [220, 590]], "#fff0c0", 0.16, 14));
  s.add(lightShaft(s, [[120, 84], [176, 104], [560, 520], [380, 580]], "#fff6d8", 0.12, 16));
  // hanging planters
  s.add(
    ln(78, 0, 78, 78, "#8a6a52", 2.6),
    `<path d="M52 78 C56 108 100 108 104 78 Z" fill="#d98a5a"/><rect x="48" y="74" width="60" height="10" rx="5" fill="#f0a86a"/>`,
    `<g fill="none" stroke="#3f9a6a" stroke-width="4" stroke-linecap="round"><path d="M62 96 C52 134 62 172 50 210 M82 106 C90 142 78 176 88 216 M94 100 C106 130 100 154 110 184"/></g>`,
    leaf(56, 128, 20, 140, "#54aa6a", "#9fe0a0") + leaf(58, 158, 18, 40, "#3f9a6a", "#9fe0a0") + leaf(50, 190, 20, 140, "#54aa6a", "#9fe0a0") +
      leaf(86, 136, 20, 36, "#3f9a6a", "#9fe0a0") + leaf(86, 170, 18, 144, "#54aa6a", "#9fe0a0") + leaf(90, 198, 18, 40, "#3f9a6a", "#9fe0a0") +
      leaf(102, 124, 18, 34, "#54aa6a", "#9fe0a0") + leaf(104, 156, 16, 140, "#3f9a6a", "#9fe0a0"),
    flowerHead(52, 214, 11, "#ff8fb8", "#ffd166", 5, 10),
    flowerHead(90, 222, 11, "#e85a9a", "#ffd166", 5, 20),
    flowerHead(68, 152, 10, "#ffb0d0", "#ffd166", 5, 0),
    // right hanging planter
    ln(524, 0, 524, 62, "#8a6a52", 2.6),
    `<path d="M498 62 C502 92 546 92 550 62 Z" fill="#c97a52"/><rect x="494" y="58" width="60" height="10" rx="5" fill="#e8985a"/>`,
    `<g fill="none" stroke="#3f9a6a" stroke-width="4" stroke-linecap="round"><path d="M508 80 C496 116 508 148 498 182 M530 86 C538 120 526 150 536 186 M544 82 C556 110 550 134 560 156"/></g>`,
    leaf(502, 112, 20, 140, "#54aa6a", "#9fe0a0") + leaf(504, 144, 18, 40, "#3f9a6a", "#9fe0a0") + leaf(500, 168, 18, 140, "#54aa6a", "#9fe0a0") +
      leaf(532, 114, 18, 36, "#3f9a6a", "#9fe0a0") + leaf(530, 146, 18, 144, "#54aa6a", "#9fe0a0") + leaf(536, 170, 16, 40, "#3f9a6a", "#9fe0a0") +
      leaf(552, 102, 18, 34, "#54aa6a", "#9fe0a0"),
    flowerHead(498, 190, 11, "#ffd166", "#e8784a", 5, 12),
    flowerHead(538, 194, 11, "#ffb0d0", "#ffd166", 5, 24),
  );

  // potting bench
  s.add(
    `<rect x="0" y="606" width="600" height="46" fill="${s.lin([[0, "#d99a62"], [0.4, "#b87848"], [1, "#8a5438"]])}"/>`,
    `<rect x="0" y="606" width="600" height="8" fill="#ffd09a" opacity="0.75"/>`,
    `<rect x="0" y="650" width="600" height="150" fill="${s.lin([[0, "#3f9a98"], [0.45, "#2a7a84"], [1, "#184e66"]])}"/>`,
    `<rect x="0" y="648" width="600" height="12" fill="#1f5a6a"/>`,
    `<g stroke="#184a58" stroke-width="3" opacity="0.6"><path d="M70 660 L70 800 M150 660 L150 800 M236 660 L236 800 M322 660 L322 800 M408 660 L408 800 M494 660 L494 800"/></g>`,
    `<g fill="none" stroke="#7fd0c0" stroke-width="3" opacity="0.35"><path d="M72 684 Q110 676 148 684 M238 684 Q280 676 320 684 M410 684 Q450 676 492 684 M74 758 Q112 750 148 758 M240 758 Q280 750 320 758 M412 758 Q452 750 492 758"/></g>`,
    // decorative painted leaf motifs on the bench front
    `<g fill="#ffd08a" opacity="0.5"><path d="M110 704 C124 690 142 690 154 702 C140 714 122 716 110 704 Z"/><path d="M280 714 C294 700 312 700 324 712 C310 724 292 726 280 714 Z"/><path d="M450 700 C464 686 482 686 494 698 C480 710 462 712 450 700 Z"/></g>`,
    // bench shadow & warm light
    `<rect x="0" y="786" width="600" height="14" fill="#0c2a3a" opacity="0.6"/>`,
  );

  // larger petunia pot on the right with cascading blooms
  s.add(
    `<ellipse cx="452" cy="636" rx="74" ry="12" fill="#2a1a2a" opacity="0.35"/>`,
    `<path d="M388 634 C398 574 406 560 414 556 L490 556 C498 560 512 588 522 624 C500 642 416 644 388 634 Z" fill="${s.linAt([[0, "#ffb87a"], [0.4, "#e88a52"], [1, "#a85a3a"]], 392, 558, 516, 636)}"/>`,
    `<rect x="398" y="548" width="116" height="20" rx="8" fill="#f09a5a"/><rect x="404" y="550" width="104" height="6" rx="3" fill="#ffd0a0" opacity="0.75"/>`,
    `<path d="M410 588 Q456 604 504 584" fill="none" stroke="#ffd0a0" stroke-width="4" opacity="0.5"/>`,
    // plant stems & trailing vines
    `<g fill="none" stroke="#2f8a5a" stroke-width="4.4" stroke-linecap="round">` +
      `<path d="M432 552 C418 502 430 458 418 420 M452 552 C444 496 462 452 448 404 M472 552 C478 500 494 464 490 424 M490 556 C514 572 534 584 546 606 M414 556 C398 572 380 580 368 592 M482 556 C510 550 532 552 554 564"/>` +
      `</g>`,
    foliageCluster(452, 512, 60, ["#2a7a56", "#3f9a62", "#5fb878"], 13404, 10),
    leaf(424, 536, 26, -140, "#3f9a62", "#9fe0a0") + leaf(438, 520, 26, -50, "#54aa6a", "#9fe0a0") + leaf(470, 528, 26, -30, "#3f9a62", "#9fe0a0") + leaf(492, 542, 24, 40, "#54aa6a", "#9fe0a0") +
      leaf(410, 478, 22, -150, "#2f8a5a", "#9fe0a0") + leaf(484, 474, 22, -30, "#3f9a62", "#9fe0a0"),
    // cascading petunia blooms
    flowerHead(418, 412, 24, "#ff8fbe", "#a82a7a", 5, 8) + dot(418, 412, 5, "#ffe08a"),
    flowerHead(456, 398, 23, "#d85ab0", "#7a2a86", 5, 20) + dot(456, 398, 5, "#ffe08a"),
    flowerHead(492, 418, 22, "#b07ae8", "#5a2a8a", 5, 10) + dot(492, 418, 5, "#ffe08a"),
    flowerHead(398, 452, 21, "#fff0f8", "#d87ab0", 5, 26) + dot(398, 452, 4.6, "#ffd166"),
    flowerHead(440, 452, 24, "#ff6aa8", "#8a2a7a", 5, 0) + dot(440, 452, 5, "#ffe08a"),
    flowerHead(476, 466, 22, "#ffb6d8", "#c94a92", 5, 16) + dot(476, 466, 4.6, "#ffd166"),
    flowerHead(514, 452, 20, "#e87ad0", "#6a2a90", 5, 4) + dot(514, 452, 4.4, "#ffe08a"),
    flowerHead(366, 490, 19, "#ff9fc8", "#b83a8a", 5, 14) + dot(366, 490, 4.2, "#ffe08a"),
    flowerHead(420, 494, 22, "#c98af0", "#5a2a8a", 5, 22) + dot(420, 494, 4.6, "#ffe08a"),
    flowerHead(462, 506, 21, "#ff7ab0", "#8a2a7a", 5, 8) + dot(462, 506, 4.4, "#ffe08a"),
    flowerHead(500, 506, 20, "#fff0f8", "#d87ab0", 5, 18) + dot(500, 506, 4.2, "#ffd166"),
    flowerHead(534, 540, 18, "#ff9fc8", "#b83a8a", 5, 6) + dot(534, 540, 4, "#ffe08a"),
    flowerHead(556, 570, 18, "#d85ab0", "#7a2a86", 5, 16) + dot(556, 570, 4, "#ffe08a"),
    flowerHead(544, 606, 17, "#ffb0d8", "#c94a92", 5, 10) + dot(544, 606, 4, "#ffd166"),
    flowerHead(374, 582, 18, "#b07ae8", "#5a2a8a", 5, 12) + dot(374, 582, 4, "#ffe08a"),
    flowerHead(352, 606, 16, "#ff8fbe", "#a82a7a", 5, 22) + dot(352, 606, 3.8, "#ffe08a"),
    // buds
    `<ellipse cx="436" cy="382" rx="7" ry="12" fill="#c94a92" transform="rotate(-18 436 382)"/><ellipse cx="508" cy="398" rx="6" ry="11" fill="#8a5ac8" transform="rotate(22 508 398)"/>`,
    leaf(432, 388, 16, -130, "#4faa6a", "#9fe0a0") + leaf(504, 396, 16, -40, "#3f9a62", "#9fe0a0"),
  );

  // BASILISK with big round glasses, centre-left
  s.add(s.halo(286, 470, 200, "#fff0c0", 0.32, 0.45));
  const bGreen = s.linAt([[0, "#d8f8b8"], [0.35, "#8fe098"], [0.68, "#4fba84"], [1, "#237c78"]], 210, 350, 340, 640);
  const bDark = s.linAt([[0, "#4fba84"], [0.6, "#2a8a78"], [1, "#155a64"]], 210, 420, 340, 640);
  const bLight = "#e0fbb8";
  // coil on the bench
  s.add(
    ellipse(232, 636, 118, 16, "#1f2a34", 'opacity="0.35"'),
    strokePath("M154 632 C150 590 204 566 254 582 C302 598 310 638 268 650 C230 660 188 646 178 618", "#124a54", 44),
    strokePath("M154 632 C150 590 204 566 254 582 C302 598 310 638 268 650 C230 660 188 646 178 618", bGreen, 34),
    strokePath("M168 630 C168 600 208 584 246 596 C282 608 286 634 258 642 C230 650 200 640 194 620", "#fff0c0", 8, 'opacity="0.55"'),
    // tail tip curled with little rattle frill
    strokePath("M158 614 C130 606 110 618 100 642 C92 660 104 674 122 670 C136 666 138 650 126 644", "#124a54", 28),
    strokePath("M158 614 C130 606 110 618 100 642 C92 660 104 674 122 670 C136 666 138 650 126 644", bDark, 20),
    `<path d="M96 644 C84 636 72 638 62 648 C74 652 84 660 90 670 C96 662 98 652 96 644 Z" fill="#ffd166"/>`,
  );
  // rising body
  s.add(
    strokePath("M234 594 C216 546 224 500 258 478 C290 458 310 432 300 406", "#0f4452", 52),
    strokePath("M234 594 C216 546 224 500 258 478 C290 458 310 432 300 406", bGreen, 42),
    strokePath("M244 584 C230 546 238 508 266 488 C296 468 318 444 312 414", "#fff0c8", 12, 'opacity="0.6"'),
    // back spots
    dot(230, 548, 7, bLight, 0.6) + dot(240, 516, 6, bLight, 0.6) + dot(258, 490, 7, bLight, 0.55) + dot(284, 468, 5, bLight, 0.5),
    // golden dorsal crest spikes
    ...[
      [224, 536, -100, 22],
      [232, 502, -128, 22],
      [250, 474, -156, 22],
      [276, 452, 176, 20],
      [298, 434, 150, 18],
    ].map(
      ([fx, fy, ang, sz]) =>
        `<g transform="translate(${fx} ${fy}) rotate(${ang})"><path d="M${-sz * 0.52} 6 Q${-sz * 0.2} ${-sz * 0.5} 0 ${-sz} Q${sz * 0.34} ${-sz * 0.4} ${sz * 0.52} 6 Z" fill="${s.lin([[0, "#fff0b0"], [1, "#e8a03a"]], 0, 0, 0, 1)}"/></g>`,
    ),
  );
  // watering can held by a curl of tail
  s.add(
    `<g transform="translate(358 512) rotate(-10)">` +
      `<path d="M32 -10 C58 -16 72 -6 86 8 L70 18 C62 8 48 8 32 12 Z" fill="${s.lin([[0, "#ffc09a"], [1, "#d97a4a"]])}"/>` +
      `<path d="M80 2 C92 -2 102 4 100 14 L84 20 Z" fill="#ffd166"/><g fill="#ffd166"><circle cx="96" cy="4" r="3"/><circle cx="101" cy="12" r="3"/><circle cx="93" cy="17" r="3"/></g>` +
      `<path d="M-34 -26 C-50 -46 -22 -56 -10 -36" fill="none" stroke="#b5643a" stroke-width="9" stroke-linecap="round"/>` +
      `<rect x="-38" y="-26" width="76" height="60" rx="15" fill="${s.linAt([[0, "#ffd09a"], [0.42, "#e8924a"], [1, "#b05a2e"]], -34, -26, 36, 34)}"/>` +
      `<ellipse cx="0" cy="-26" rx="36" ry="11" fill="#ffb86a"/><ellipse cx="0" cy="-26" rx="24" ry="7" fill="#7a3e22"/>` +
      `<path d="M-32 4 Q0 22 32 4" fill="none" stroke="#ffe6c0" stroke-width="5" opacity="0.6"/>` +
      `<g fill="#fff6e0" opacity="0.6"><circle cx="16" cy="-4" r="4.4"/><circle cx="-12" cy="12" r="3.6"/><circle cx="4" cy="18" r="3"/></g>` +
      `</g>`,
    // tail curl gripping the handle
    strokePath("M300 566 C318 558 330 542 330 522 C330 508 344 502 352 510 C358 518 350 530 338 528", "#0f4452", 24),
    strokePath("M300 566 C318 558 330 542 330 522 C330 508 344 502 352 510 C358 518 350 530 338 528", bGreen, 16),
    // water droplets arcing to the petunias
    ...[[404, 490, 4], [416, 502, 4.6], [408, 514, 3.6], [424, 522, 4.4], [414, 536, 3.8], [434, 544, 4], [426, 556, 3.4], [444, 564, 3.8], [398, 528, 3], [438, 578, 3.2], [452, 588, 3]].map(
      ([x, y, r]) =>
        `<path d="M${x} ${y - r * 1.7} C${x + r} ${y - r * 0.2} ${x + r} ${y + r} ${x} ${y + r} C${x - r} ${y + r} ${x - r} ${y - r * 0.2} ${x} ${y - r * 1.7} Z" fill="${s.lin([[0, "#f0fcff"], [1, "#6fc4ec"]])}" opacity="0.92"/>`,
    ),
    sparkle(420, 492, 5, "#e8f8ff", 0.85, 10),
    sparkle(448, 548, 4.6, "#fff3c0", 0.8, -8),
  );
  // head
  s.add(
    `<ellipse cx="298" cy="386" rx="62" ry="54" fill="${bGreen}"/>`,
    `<ellipse cx="344" cy="404" rx="36" ry="28" fill="${s.linAt([[0, "#e6fcc4"], [0.5, "#8fe098"], [1, "#46b080"]], 314, 380, 374, 428)}"/>`,
    // golden crest crown on top
    `<g transform="translate(300 332)">` +
      `<path d="M-44 6 C-40 -18 -26 -34 -20 -46 C-16 -28 -10 -14 -6 4 Z" fill="${s.lin([[0, "#fff0b0"], [1, "#e8a03a"]])}"/>` +
      `<path d="M-16 0 C-12 -26 -4 -42 2 -56 C8 -38 12 -22 12 0 Z" fill="${s.lin([[0, "#fff6c8"], [1, "#ffb347"]])}"/>` +
      `<path d="M12 2 C20 -22 32 -36 44 -44 C40 -26 34 -12 28 6 Z" fill="${s.lin([[0, "#fff0b0"], [1, "#e8a03a"]])}"/>` +
      `<circle cx="-20" cy="-44" r="5" fill="#fff6d8"/><circle cx="2" cy="-54" r="5.6" fill="#fffbe6"/><circle cx="42" cy="-42" r="5" fill="#fff6d8"/><circle cx="-20" cy="3" r="5" fill="#ff9fb8"/><circle cx="2" cy="4" r="6" fill="#ff9fb8"/><circle cx="26" cy="5" r="5" fill="#ff9fb8"/>` +
      `</g>`,
    // blush cheeks & freckles
    dot(266, 414, 11, "#ff9a9a", 0.5) + dot(358, 426, 9, "#ff9a9a", 0.42),
    dot(330, 422, 2.6, "#2f8a6a", 0.55) + dot(340, 416, 2.2, "#2f8a6a", 0.5) + dot(322, 430, 2.2, "#2f8a6a", 0.5),
    // nostrils & gentle smile
    `<ellipse cx="368" cy="396" rx="4.6" ry="3.4" fill="#2f7a5a"/><ellipse cx="352" cy="390" rx="4" ry="3" fill="#2f7a5a"/>`,
    `<path d="M330 420 Q350 434 372 418" fill="none" stroke="#1f5a4a" stroke-width="4.2" stroke-linecap="round"/>`,
    `<path d="M352 428 L356 438 L363 428 Z" fill="#fff6e0"/>`,
    // eyes behind glasses
    `<ellipse cx="288" cy="380" rx="17" ry="19" fill="#fff8ec"/><circle cx="295" cy="384" r="9.4" fill="#3a7a4a"/><circle cx="296" cy="385" r="5.4" fill="#14202a"/><circle cx="299.4" cy="380.4" r="3.2" fill="#fff"/>`,
    `<ellipse cx="346" cy="390" rx="16" ry="18" fill="#fff8ec"/><circle cx="352" cy="394" r="8.8" fill="#3a7a4a"/><circle cx="353" cy="395" r="5" fill="#14202a"/><circle cx="356" cy="390.6" r="3" fill="#fff"/>`,
    strokePath("M272 354 Q288 344 306 350 M330 362 Q348 354 364 362", "#2f7a5a", 4.2),
    // BIG ROUND SPECTACLES
    `<circle cx="288" cy="382" r="29" fill="#cfefff" fill-opacity="0.22" stroke="#e8a83a" stroke-width="6"/>`,
    `<circle cx="288" cy="382" r="29" fill="none" stroke="#fff0b0" stroke-width="2" opacity="0.7"/>`,
    `<circle cx="348" cy="390" r="27" fill="#cfefff" fill-opacity="0.22" stroke="#e8a83a" stroke-width="6"/>`,
    `<circle cx="348" cy="390" r="27" fill="none" stroke="#fff0b0" stroke-width="2" opacity="0.7"/>`,
    strokePath("M317 380 Q325 370 332 378", "#e8a83a", 5.4),
    strokePath("M259 374 L236 360", "#e8a83a", 4.8),
    strokePath("M270 362 L280 352 M330 374 L339 363", "#ffffff", 4, 'opacity="0.75"'),
    `<path d="M270 398 Q276 408 286 410" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.5" stroke-linecap="round"/>`,
    // head scales
    dot(282, 342, 5, bLight, 0.55) + dot(300, 336, 4, bLight, 0.5) + dot(318, 344, 4.4, bLight, 0.5),
  );

  // small potted petunias & trowel on the left bench
  s.add(
    `<ellipse cx="76" cy="636" rx="54" ry="10" fill="#2a1a2a" opacity="0.32"/>`,
    `<path d="M44 632 C48 592 52 580 58 576 L96 576 C102 580 108 592 112 628 C96 640 60 640 44 632 Z" fill="${s.linAt([[0, "#ffb07a"], [0.45, "#e0844e"], [1, "#a8563a"]], 46, 578, 110, 636)}"/>`,
    `<rect x="52" y="568" width="52" height="15" rx="6" fill="#f09a5a"/><rect x="56" y="570" width="44" height="4.6" rx="2.3" fill="#ffd0a0" opacity="0.75"/>`,
    `<g fill="none" stroke="#2f8a5a" stroke-width="4" stroke-linecap="round"><path d="M62 568 C54 536 66 512 58 486 M78 568 C78 530 92 508 86 474 M94 568 C102 540 98 518 108 498"/></g>`,
    foliageCluster(80, 532, 40, ["#2a7a56", "#3f9a62", "#5fb878"], 13405, 8),
    leaf(60, 544, 22, -140, "#3f9a62", "#9fe0a0") + leaf(96, 542, 22, -40, "#54aa6a", "#9fe0a0") + leaf(78, 522, 20, -90, "#2f8a5a", "#9fe0a0"),
    flowerHead(56, 480, 20, "#ff8fbe", "#a82a7a", 5, 6) + dot(56, 480, 4.4, "#ffe08a"),
    flowerHead(88, 468, 21, "#fff0f8", "#d87ab0", 5, 18) + dot(88, 468, 4.4, "#ffd166"),
    flowerHead(110, 496, 18, "#b07ae8", "#5a2a8a", 5, 10) + dot(110, 496, 4, "#ffe08a"),
    flowerHead(72, 508, 17, "#ff6aa8", "#8a2a7a", 5, 24) + dot(72, 508, 3.8, "#ffe08a"),
    // seed tray with sprouts
    `<g transform="translate(152 622)"><rect x="-34" y="-8" width="68" height="20" rx="5" fill="#8a5a3a"/><rect x="-30" y="-14" width="60" height="8" rx="3" fill="#5a3a2a"/><g fill="none" stroke="#3f9a62" stroke-width="3" stroke-linecap="round"><path d="M-20 -14 C-22 -26 -18 -32 -14 -36 M-4 -14 C-4 -26 0 -32 4 -36 M14 -14 C16 -24 18 -30 22 -34"/></g><g fill="#7fd08a"><ellipse cx="-18" cy="-34" rx="7" ry="4" transform="rotate(-30 -18 -34)"/><ellipse cx="-8" cy="-34" rx="7" ry="4" transform="rotate(30 -8 -34)"/><ellipse cx="2" cy="-34" rx="7" ry="4" transform="rotate(-30 2 -34)"/><ellipse cx="12" cy="-34" rx="7" ry="4" transform="rotate(30 12 -34)"/><ellipse cx="20" cy="-32" rx="6" ry="3.6" transform="rotate(-30 20 -32)"/></g></g>`,
    // trowel lying on the bench
    `<g transform="translate(124 640) rotate(-8)"><rect x="-42" y="-5" width="44" height="10" rx="5" fill="#c98a52"/><path d="M2 -13 C28 -13 42 0 46 12 C28 14 10 10 2 4 Z" fill="#c8d8e0"/><path d="M6 -4 C22 -4 34 2 40 10" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.55" stroke-linecap="round"/><circle cx="-46" cy="0" r="7" fill="#a86a3a"/></g>`,
  );
  // butterflies & sparkles
  s.add(
    butterfly(520, 366, 0.66, "#ffb09a", "#ffe08a", -14),
    butterfly(388, 336, 0.54, "#c9a8ff", "#ff9fb8", 16),
    butterfly(178, 322, 0.56, "#8fe8e0", "#fff0a8", -10),
    butterfly(300, 260, 0.44, "#ffe08a", "#ff9a8a", 8),
    dust(13406, 34, [40, 520], [560, 300], 110, ["#fff6d8", "#ffe9a8", "#d8fff0", "#ffd0e0"], { rMax: 2.8, sparkle: 0.34, oMin: 0.3, oMax: 0.9 }),
    sparkle(188, 256, 6, "#fff6d8", 0.85, 10),
    sparkle(462, 296, 5.4, "#fff3c0", 0.8, -8),
    sparkle(556, 396, 5, "#ffe08a", 0.75, 14),
  );
  s.vignette(0.26, "#0a2a3a");
}

/* ================================================================== */
/* 135 — The Centaur's Violin                                          */
/* ================================================================== */

export function card135(s: Scene): void {
  const sky = s.lin([
    [0, "#241a5c"],
    [0.24, "#56307a"],
    [0.46, "#b8567c"],
    [0.66, "#ee8870"],
    [0.8, "#ffc06a"],
    [1, "#ffe0a4"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(13501, 34, [0, 0, 600, 190], ["#fff6d8", "#ffe6a0", "#d8c8ff"], { rMax: 1.7, sparkle: 0.24, sparkleR: 4.6, oMin: 0.25, oMax: 0.8 }));
  s.add(s.halo(424, 452, 290, "#ffd07a", 0.68, 0.36));
  s.add(`<circle cx="424" cy="454" r="62" fill="${s.radAt([[0, "#fffbe6"], [0.55, "#ffe08a"], [1, "#ffb05a"]], 424, 454, 64)}" filter="${s.glow(12, 2)}"/>`);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.1;
    s.add(strokePath(`M${f(424 + Math.cos(a) * 78)} ${f(454 + Math.sin(a) * 78)} L${f(424 + Math.cos(a) * 98)} ${f(454 + Math.sin(a) * 98)}`, "#ffe6a0", 4, 'opacity="0.5"'));
  }
  s.add(
    cloud(110, 126, 186, "#8a4a8c", 0.55),
    cloud(466, 92, 156, "#a4568a", 0.5),
    cloud(292, 192, 126, "#e08a8c", 0.45),
    cloud(88, 286, 168, "#ffb08a", 0.55),
    cloud(524, 298, 176, "#ffc49a", 0.55),
    gull(168, 178, 0.5, "#4a2a5a", 0.6, 3),
    gull(206, 162, 0.38, "#4a2a5a", 0.5, 3),
    gull(490, 208, 0.42, "#5a2e56", 0.5, 3),
  );
  // distant ridges & trees
  s.add(
    ridge([[0, 470], [90, 446], [190, 462], [300, 438], [420, 458], [520, 440], [600, 452]], "#4c2f6c", 820, { opacity: 0.95 }),
    ridge([[0, 520], [120, 494], [250, 512], [380, 486], [510, 508], [600, 494]], "#2f3a66", 820),
  );
  for (const [x, y, h, r] of [[32, 506, 26, 22], [86, 510, 22, 18], [520, 508, 26, 22], [568, 504, 22, 18], [466, 502, 18, 15]] as const) {
    s.add(roundTree(x, y, h, r, "#2a2248", "#273a5a", "#4c6a88"));
  }
  // mid meadow & foreground
  s.add(
    ridge([[0, 580], [110, 554], [240, 572], [370, 548], [500, 568], [600, 552]], s.lin([[0, "#2a5a5a"], [0.5, "#2c6656"], [1, "#3f7a58"]]), 820),
    ridge([[0, 668], [140, 638], [280, 658], [420, 630], [540, 652], [600, 640]], s.lin([[0, "#1f4c54"], [0.5, "#235850"], [1, "#316a4e"]]), 820),
    `<path d="M0 680 C180 664 420 668 600 678 L600 800 L0 800 Z" fill="${s.linAt([[0, "#1f5048"], [0.35, "#1a4444"], [1, "#102c3a"]], 0, 670, 300, 800)}"/>`,
    `<path d="M0 746 C160 730 360 742 600 728 L600 800 L0 800 Z" fill="${s.linAt([[0, "#163e42"], [1, "#0c2634"]], 0, 730, 300, 800)}"/>`,
    s.halo(424, 560, 220, "#ffb86a", 0.25, 0.45),
  );
  // wooden fence in the mid-ground left
  s.add(
    `<g fill="#3a2a4a"><rect x="18" y="560" width="10" height="86" rx="3"/><rect x="62" y="552" width="10" height="86" rx="3"/><rect x="106" y="562" width="10" height="86" rx="3"/></g>`,
    `<rect x="6" y="572" width="122" height="8" rx="4" fill="#4a3458"/><rect x="6" y="604" width="122" height="8" rx="4" fill="#4a3458"/>`,
    `<path d="M18 560 L26 552 L26 560 M62 552 L70 544 L70 552" stroke="#ffb88a" stroke-width="3" opacity="0.45" fill="none"/>`,
    // background wildflowers
    wildflower(56, 668, 40, 11, "#fff2df", "#ffcf5a", "#1f4c48", 9, -4),
    wildflower(126, 650, 34, 10, "#ffd08a", "#e8784a", "#1f4c48", 8, 4),
    wildflower(520, 652, 38, 11, "#ffe6b0", "#ff9a4a", "#1f4c48", 9, 5),
    wildflower(568, 668, 32, 10, "#ffd0dc", "#ffcf5a", "#1f4c48", 9, -3),
    wildflower(438, 668, 30, 9, "#fff2df", "#ffcf5a", "#1a4442", 9, 3),
  );
  // meadow shadow for the centaur
  s.add(ellipse(244, 700, 150, 26, "#0a2432", 'opacity="0.5"'));

  // CENTAUR
  const chestnut = s.linAt([[0, "#f0a468"], [0.3, "#c8763e"], [0.68, "#98522e"], [1, "#5f3024"]], 160, 540, 340, 690);
  const chestnutD = s.linAt([[0, "#a85e34"], [0.6, "#7a4028"], [1, "#4a2620"]], 150, 570, 340, 700);
  const skin = "#ffd7b0";
  s.add(
    // tail, flowing left
    strokePath("M154 592 C112 578 72 590 46 626 C34 644 24 664 28 684", "#4a2620", 34),
    strokePath("M154 592 C112 578 72 590 46 626 C34 644 24 664 28 684", "#8a4828", 26),
    strokePath("M150 584 C116 566 82 574 60 604 C48 620 42 640 44 658", "#c8763e", 14),
    strokePath("M156 602 C122 606 96 630 86 664 C80 682 84 696 92 706", "#6a3824", 18),
    `<path d="M28 684 C18 700 24 714 38 718 C44 706 46 692 42 678 Z" fill="#5a3024"/>`,
    // far legs (behind body)
    `<path d="M206 634 C200 660 196 678 192 694 L216 696 C220 678 226 658 232 640 Z" fill="${chestnutD}"/>`,
    `<path d="M190 682 L220 686 L218 698 L186 694 Z" fill="#2e1c22"/>`,
    `<path d="M316 634 C316 658 316 676 316 692 L342 692 C342 674 342 656 342 632 Z" fill="${chestnutD}"/>`,
    `<path d="M314 680 L344 680 L346 696 L312 696 Z" fill="#fff0d0" opacity="0.85"/>`,
    `<path d="M312 690 L346 690 L348 704 L310 704 Z" fill="#2e1c22"/>`,
    // barrel
    `<ellipse cx="244" cy="604" rx="98" ry="62" fill="${chestnut}"/>`,
    `<path d="M172 630 C214 666 296 666 334 628 C302 676 206 676 172 630 Z" fill="#5a3024" opacity="0.4"/>`,
    `<path d="M166 584 C200 556 282 552 322 574 C282 566 206 570 172 596 Z" fill="#ffd0a0" opacity="0.35"/>`,
    // near hind leg with cream sock
    `<path d="M166 630 C160 658 158 678 158 696 L190 696 C188 676 192 654 200 632 Z" fill="${chestnut}"/>`,
    `<path d="M156 676 L192 676 L192 698 L156 698 Z" fill="#fff0d8"/>`,
    `<path d="M154 692 L192 692 L194 706 L152 706 Z" fill="#2e1c22"/>`,
    `<path d="M164 636 C160 658 160 672 160 684" fill="none" stroke="#ffd0a0" stroke-width="5" opacity="0.4" stroke-linecap="round"/>`,
    // near front leg
    `<path d="M286 632 C282 658 282 676 282 694 L312 694 C314 674 318 654 326 632 Z" fill="${chestnut}"/>`,
    `<path d="M280 676 L314 676 L314 696 L280 696 Z" fill="#fff0d8"/>`,
    `<path d="M278 692 L316 692 L318 706 L276 706 Z" fill="#2e1c22"/>`,
    // human torso
    `<path d="M268 566 C258 530 260 492 268 462 C282 452 306 452 318 462 C324 494 322 532 314 566 Z" fill="${s.lin([[0, "#fff4dc"], [0.55, "#f0d8b0"], [1, "#c8a078"]])}"/>`,
    // teal vest
    `<path d="M266 550 C258 520 260 490 268 466 C278 458 290 456 296 458 L298 566 Z" fill="${s.lin([[0, "#3fa8a0"], [1, "#1f6a7c"]])}"/>`,
    `<path d="M316 466 C324 492 322 522 316 552 C308 556 302 562 298 566 L296 458 C306 456 312 460 316 466 Z" fill="${s.lin([[0, "#2f8a90"], [1, "#1a5a70"]])}"/>`,
    `<g fill="#ffd166"><circle cx="300" cy="488" r="4"/><circle cx="300" cy="512" r="4"/><circle cx="300" cy="536" r="4"/></g>`,
    // puffed sleeve / collar
    `<path d="M264 464 C276 450 306 450 320 462 C310 476 276 478 264 464 Z" fill="#fff8e8"/>`,
    `<path d="M272 462 Q292 478 314 462" fill="none" stroke="#e0b888" stroke-width="3.4" opacity="0.6"/>`,
    // neck & head
    `<path d="M282 454 L282 430 L306 430 L304 454 Z" fill="${skin}"/>`,
    `<circle cx="292" cy="400" r="31" fill="${skin}"/>`,
    // ear
    `<ellipse cx="262" cy="402" rx="7" ry="10" fill="${skin}"/><ellipse cx="262" cy="402" rx="3.4" ry="5.4" fill="#f0a88a"/>`,
    // curly hair
    `<path d="M260 398 C250 372 264 354 282 358 C286 342 314 342 316 362 C332 360 338 384 324 396 C322 408 312 414 306 406 C298 414 284 414 280 404 C270 410 260 406 260 398 Z" fill="${s.lin([[0, "#b5623a"], [0.6, "#8a4428"], [1, "#5e2c22"]])}"/>`,
    `<g fill="none" stroke="#d98858" stroke-width="3.4" stroke-linecap="round" opacity="0.55"><path d="M270 378 Q278 368 288 374 M296 362 Q306 356 312 366 M314 380 Q324 382 322 392 M274 394 Q280 400 286 396"/></g>`,
    // face: closed happy eyes, smile, blush
    eyeA(281, 404, 7.4, 6, "#3a2030", 3.4),
    eyeA(304, 402, 7.4, 6, "#3a2030", 3.4),
    strokePath("M272 392 Q280 388 288 391 M298 390 Q306 386 313 391", "#5e2c22", 3),
    `<path d="M290 410 Q296 416 302 409" fill="none" stroke="#a84a4a" stroke-width="2.8" stroke-linecap="round"/>`,
    dot(270, 412, 6.4, "#ff9a9a", 0.55) + dot(315, 410, 6, "#ff9a9a", 0.5),
    dot(286, 406, 1.8, "#d98a5a", 0.6) + dot(297, 412, 1.8, "#d98a5a", 0.6) + dot(310, 404, 1.8, "#d98a5a", 0.6),
  );
  // VIOLIN, bow and arms
  s.add(
    // left arm (supporting neck)
    `<path d="M264 474 C242 494 220 490 206 472" fill="none" stroke="#fff4dc" stroke-width="26" stroke-linecap="round"/>`,
    `<path d="M258 480 C242 494 226 492 214 480" fill="none" stroke="#ffe0b8" stroke-width="8" stroke-linecap="round" opacity="0.5"/>`,
    // violin, neck pointing down-left, body tucked under the chin
    `<g transform="translate(298 448) rotate(160) scale(1.22)">` +
      `<ellipse cx="4" cy="0" rx="31" ry="24" fill="${s.linAt([[0, "#ffd08a"], [0.45, "#d9884a"], [1, "#7f4428"]], -26, -22, 28, 24)}"/>` +
      `<ellipse cx="34" cy="0" rx="25" ry="19" fill="${s.linAt([[0, "#f4b470"], [1, "#94502e"]], 12, -16, 54, 18)}"/>` +
      `<path d="M18 -21 C24 -12 24 12 18 21" fill="none" stroke="#5a2e1e" stroke-width="2.6" opacity="0.45"/>` +
      `<path d="M28 -10 C35 -5 35 5 28 10" fill="none" stroke="#5a2e1e" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M8 -10 C15 -5 15 5 8 10" fill="none" stroke="#5a2e1e" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>` +
      `<rect x="-14" y="-9" width="5" height="18" rx="2" fill="#ffe6b0"/>` +
      `<path d="M-24 -18 C-36 -9 -36 9 -24 18 C-17 9 -17 -9 -24 -18 Z" fill="#4a2418"/>` +
      `<rect x="54" y="-5.6" width="48" height="11.2" rx="4" fill="#2e1828"/>` +
      `<rect x="98" y="-7.4" width="14" height="14.8" rx="5" fill="#c98a4a"/><circle cx="110" cy="-7.4" r="5.2" fill="#8a4a2a"/><circle cx="110" cy="7.4" r="5.2" fill="#8a4a2a"/>` +
      `<g stroke="#fff6e0" stroke-width="1.5" opacity="0.9"><path d="M-12 -5.6 L108 -5.6 M-12 -1.9 L108 -1.9 M-12 1.9 L108 1.9 M-12 5.6 L108 5.6"/></g>` +
      `<rect x="20" y="-13" width="7" height="26" rx="2.4" fill="#ffe6b0"/>` +
      `<path d="M42 -15 L52 0 L42 15 L36 0 Z" fill="#ffdca0" opacity="0.9"/>` +
      `</g>`,
    // bow
    `<path d="M224 424 C268 440 314 466 356 490" fill="none" stroke="#7a4a2a" stroke-width="5.8" stroke-linecap="round"/>`,
    `<path d="M228 428 C270 444 314 468 354 490" fill="none" stroke="#fff0d8" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>`,
    `<circle cx="223" cy="423" r="5.6" fill="#c98a4a"/><circle cx="357" cy="491" r="5.2" fill="#5a2e1e"/>`,
    // hands: left on the neck, right on the bow
    `<circle cx="202" cy="470" r="11.5" fill="${skin}"/>`,
    `<path d="M196 466 Q204 462 212 468" fill="none" stroke="#d98a6a" stroke-width="2.4" opacity="0.6"/>`,
    `<path d="M312 472 C326 488 338 494 344 484" fill="none" stroke="#fff4dc" stroke-width="26" stroke-linecap="round"/>`,
    `<path d="M318 480 C328 490 336 494 342 488" fill="none" stroke="#ffe0b8" stroke-width="8" stroke-linecap="round" opacity="0.5"/>`,
    `<circle cx="342" cy="481" r="11.5" fill="${skin}"/>`,
    `<path d="M334 478 Q342 474 350 480" fill="none" stroke="#d98a6a" stroke-width="2.4" opacity="0.6"/>`,
  );

  // golden music notes & butterflies spiralling up
  s.add(
    s.halo(430, 330, 180, "#ffe0a0", 0.34, 0.42),
    `<path d="M322 408 C356 372 396 330 444 300 C476 280 500 300 486 332" fill="none" stroke="#fff0b0" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 14" opacity="0.85"/>`,
    s.halo(378, 356, 44, "#ffe08a", 0.5, 0.38),
    note(376, 356, 1.18, "#ffe08a", { type: "beamed", rot: -12 }),
    note(432, 310, 0.96, "#fff0b0", { type: "eighth", rot: 8 }),
    note(486, 366, 0.86, "#ffd166", { type: "single", rot: -6 }),
    note(334, 296, 0.78, "#ffe6a0", { type: "beamed", rot: 14 }),
    note(408, 402, 0.72, "#ffd166", { type: "eighth", rot: -16 }),
    note(536, 286, 0.66, "#fff0b0", { type: "single", rot: 10 }),
    sparkle(352, 322, 6, "#fff6d8", 0.9, 12),
    sparkle(458, 270, 5.4, "#ffe08a", 0.85, -10),
    sparkle(512, 360, 5, "#fff3c0", 0.8, 8),
    butterfly(448, 250, 0.66, "#ffb09a", "#ffe08a", -16),
    butterfly(346, 268, 0.56, "#ff9fb8", "#c9a8ff", 18),
    butterfly(500, 428, 0.62, "#8fe8e0", "#fff0a8", 14),
    butterfly(386, 434, 0.5, "#ffe08a", "#ff9a8a", -10),
    butterfly(276, 330, 0.48, "#c9a8ff", "#ffb09a", 22),
  );

  // rabbit watching in the foreground right
  s.add(
    `<g transform="translate(492 738) scale(1.0)">` +
      `<ellipse cx="0" cy="20" rx="36" ry="9" fill="#0a2432" opacity="0.5"/>` +
      `<ellipse cx="-10" cy="-44" rx="10" ry="30" fill="#fff6ec" transform="rotate(-10 -10 -44)"/><ellipse cx="-10" cy="-44" rx="4.8" ry="20" fill="#ffb6c4" transform="rotate(-10 -10 -44)"/>` +
      `<ellipse cx="12" cy="-46" rx="10" ry="30" fill="#fff6ec" transform="rotate(12 12 -46)"/><ellipse cx="12" cy="-46" rx="4.8" ry="20" fill="#ffb6c4" transform="rotate(12 12 -46)"/>` +
      `<ellipse cx="2" cy="-10" rx="30" ry="28" fill="${s.lin([[0, "#fff8f0"], [1, "#e6d2c2"]])}"/>` +
      `<circle cx="-6" cy="-38" r="23" fill="#fff8f0"/>` +
      `<circle cx="-14" cy="-42" r="3.4" fill="#2a1c2f"/><circle cx="-13" cy="-43.2" r="1.2" fill="#fff"/>` +
      `<path d="M-10 -34 L-4 -34 L-7 -30 Z" fill="#f28a9a"/>` +
      `<path d="M-7 -30 Q-10 -26 -13 -29 M-7 -30 Q-4 -26 -1 -29" fill="none" stroke="#8a5a5a" stroke-width="1.8" stroke-linecap="round"/>` +
      `<circle cx="-22" cy="-32" r="5" fill="#ff9a9a" opacity="0.5"/>` +
      `<circle cx="30" cy="6" r="11" fill="#fff8f0"/>` +
      `<ellipse cx="-14" cy="16" rx="12" ry="6" fill="#e8d4c2"/><ellipse cx="16" cy="16" rx="12" ry="6" fill="#e8d4c2"/>` +
      `</g>`,
  );
  // foreground flowers, grasses & fireflies
  s.add(
    grassTuft(22, 796, 48, "#0a2232"),
    grassTuft(588, 798, 46, "#0a2232"),
    grassTuft(142, 792, 34, "#102e3a"),
    grassTuft(402, 794, 34, "#102e3a"),
    wildflower(58, 782, 62, 17, "#fff2df", "#ffcf5a", "#123442", 10, -5),
    wildflower(116, 796, 44, 13, "#ffd0a0", "#e8784a", "#123442", 9, 4),
    wildflower(190, 780, 36, 11, "#ffd0dc", "#ffcf5a", "#123442", 9, 3),
    wildflower(560, 774, 54, 15, "#fff2df", "#ffcf5a", "#123442", 10, 5),
    wildflower(430, 788, 42, 12, "#ffe6b0", "#ff9a4a", "#123442", 9, -4),
    daisy(250, 780, 11, "#fff4e6", "#ffcf5a", 10, 0),
    daisy(334, 792, 10, "#ffd6e0", "#ffcf5a", 10, 10),
    daisy(534, 792, 10, "#fff4e6", "#ffcf5a", 10, 0),
    dust(13502, 36, [80, 640], [540, 300], 130, ["#ffe9a8", "#fff6d8", "#ffd0c0", "#ffb8a0"], { rMax: 3, sparkle: 0.36, oMin: 0.3, oMax: 0.95 }),
    sparkle(206, 560, 5, "#ffe9a8", 0.8, 10),
    sparkle(566, 528, 5, "#fff3c0", 0.75, -8),
  );
  s.vignette(0.38, "#0c0824");
}

/* ================================================================== */
/* 136 — The Harpy's Feather Salon                                     */
/* ================================================================== */

export function card136(s: Scene): void {
  const sky = s.lin([
    [0, "#101c4c"],
    [0.3, "#26266c"],
    [0.6, "#543684"],
    [0.82, "#b05e88"],
    [1, "#ffae88"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(13601, 38, [0, 0, 600, 300], ["#fff6d8", "#ffe6a0", "#d8c8ff"], { rMax: 1.8, sparkle: 0.25, sparkleR: 4.8, oMin: 0.25, oMax: 0.9 }));
  s.add(s.halo(312, 86, 80, "#ffe6b0", 0.42, 0.38), crescent(312, 86, 22, "#ffe8a8", -30));
  s.add(cloud(120, 168, 150, "#6a4a96", 0.5), cloud(486, 214, 170, "#c06a94", 0.55), cloud(340, 318, 120, "#7a4a98", 0.42));
  // forest canopy & branches framing the treetop
  s.add(
    foliageCluster(26, 74, 96, ["#140f34", "#1c1644", "#241b4e"], 13602, 12),
    foliageCluster(112, 26, 70, ["#1c1644", "#241b4e", "#140f34"], 13603, 10),
    foliageCluster(572, 70, 98, ["#140f34", "#1c1644", "#241b4e"], 13604, 12),
    foliageCluster(486, 22, 70, ["#1c1644", "#241b4e", "#140f34"], 13605, 10),
    foliageCluster(38, 250, 54, ["#1a2a44", "#1f344e", "#162038"], 13606, 8),
    foliageCluster(566, 310, 58, ["#1a2a44", "#1f344e", "#162038"], 13607, 8),
    // big trunk left
    `<path d="M-10 810 L-10 -10 L44 -10 C40 120 28 250 44 380 C56 480 34 590 52 700 C58 740 50 780 54 810 Z" fill="#140e2e"/>`,
    `<path d="M44 -10 C40 120 28 250 44 380 C56 480 34 590 52 700" fill="none" stroke="#3a2c56" stroke-width="6" opacity="0.8"/>`,
    // overhead branch
    `<path d="M40 168 C130 112 250 78 380 76 C470 74 546 88 614 112 L614 136 C552 112 478 100 390 102 C268 104 154 134 68 190 Z" fill="#140e2e"/>`,
    `<path d="M68 176 C160 122 270 94 390 92 C474 92 548 104 606 124" fill="none" stroke="#3a2c56" stroke-width="5" opacity="0.75"/>`,
    // right branch & dangling twigs
    `<path d="M612 322 C566 300 514 286 462 286 L462 300 C510 302 556 314 600 340 Z" fill="#140e2e"/>`,
    `<path d="M214 106 C206 150 216 190 206 232" fill="none" stroke="#2a2048" stroke-width="6" stroke-linecap="round"/>`,
    leaf(210, 150, 22, 130, "#3f8a7a", "#8fe0d0") + leaf(210, 182, 20, 40, "#2f7a72", "#8fe0d0") + leaf(208, 214, 20, 140, "#3f8a7a", "#8fe0d0"),
    `<path d="M452 92 C458 134 448 170 458 206" fill="none" stroke="#2a2048" stroke-width="5" stroke-linecap="round"/>`,
    leaf(454, 130, 20, 40, "#3f8a7a", "#8fe0d0") + leaf(452, 162, 18, 140, "#2f7a72", "#8fe0d0") + leaf(456, 190, 18, 44, "#3f8a7a", "#8fe0d0"),
    daisy(208, 232, 9, "#ffd6e8", "#ffcf5a", 9, 0) + daisy(458, 208, 8, "#fff4e6", "#ffcf5a", 9, 8),
  );
  // string lights along the branch
  const bulbs136: Array<[number, number]> = [];
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const x = 96 + t * 430;
    const y = 122 + Math.sin(t * Math.PI) * 34;
    bulbs136.push([x, y]);
  }
  s.add(
    strokePath("M74 132 Q300 190 540 128", "#2a1c3e", 2.6),
    ...bulbs136.map(
      ([x, y]) =>
        `<g transform="translate(${f(x)} ${f(y + 6)})"><circle cx="0" cy="6" r="18" fill="#ffd27a" opacity="0.26"/><path d="M-5 -2 L5 -2 L7 10 Q0 17 -7 10 Z" fill="${s.lin([[0, "#fff3c0"], [1, "#ffb347"]])}"/><rect x="-5" y="-5" width="10" height="4" rx="2" fill="#2a1c3e"/></g>`,
    ),
    // hanging lantern over the salon
    ln(388, 126, 388, 176, "#c99a5a", 2.6),
    s.halo(388, 210, 130, "#ffc46a", 0.5, 0.4),
    `<g transform="translate(388 206)"><path d="M-18 -14 Q0 -32 18 -14 Z" fill="#b5743a"/><rect x="-18" y="-16" width="36" height="7" rx="3.5" fill="#e0a056"/><rect x="-14" y="-10" width="28" height="36" rx="7" fill="${s.lin([[0, "#fff6cf"], [0.5, "#ffd27a"], [1, "#f09a3a"]])}" stroke="#7a4c2a" stroke-width="3.4"/><path d="M-5 -10 L-5 26 M5 -10 L5 26" stroke="#7a4c2a" stroke-width="2.6" opacity="0.7"/><rect x="-17" y="24" width="34" height="8" rx="4" fill="#b5743a"/><circle cx="0" cy="8" r="8" fill="#fffbe6" opacity="0.9"/></g>`,
  );
  // distant treetop hints & warm haze
  s.add(
    s.halo(340, 480, 300, "#ffb86a", 0.3, 0.45),
    `<g fill="#1a1846" opacity="0.75"><circle cx="40" cy="520" r="52"/><circle cx="96" cy="546" r="40"/><circle cx="572" cy="520" r="58"/><circle cx="520" cy="556" r="44"/></g>`,
  );
  // TREETOP PLATFORM
  s.add(
    `<rect x="0" y="646" width="600" height="154" fill="${s.lin([[0, "#7a4434"], [0.25, "#5a3034"], [1, "#2c1830"]])}"/>`,
    `<rect x="0" y="642" width="600" height="20" fill="#c98452"/>`,
    `<rect x="0" y="642" width="600" height="6" fill="#f4b478" opacity="0.8"/>`,
    `<g stroke="#2c1628" stroke-width="3" opacity="0.55"><path d="M0 706 L600 706 M0 748 L600 748 M0 786 L600 786 M90 662 L84 800 M214 662 L216 800 M338 662 L342 800 M462 662 L470 800 M566 662 L574 800"/></g>`,
    `<g fill="#ffd08a" opacity="0.35"><path d="M108 720 C124 708 142 710 150 722 C136 732 118 732 108 720 Z"/><path d="M388 724 C404 712 422 714 430 726 C416 736 398 736 388 724 Z"/></g>`,
    // supporting branch under the deck
    `<path d="M-10 806 C120 760 260 750 420 776 C500 790 556 804 612 816 L612 800 C540 780 420 754 290 760 C170 766 60 790 -10 796 Z" fill="#1c1336"/>`,
    leaf(34, 690, 34, 130, "#2f6a62", "#7fc8a8") + leaf(44, 720, 30, 60, "#255a5c", "#7fc8a8"),
  );

  // standing oval mirror with vanity bulbs
  const mirrorG = s.radAt([[0, "#f4f8ff"], [0.4, "#d0e8f4"], [0.75, "#a8c4ea"], [1, "#7f9ada"]], 420, 390, 150);
  s.add(
    s.halo(446, 434, 160, "#bfe0ff", 0.3, 0.45),
    // stand legs & base
    `<path d="M420 556 C404 590 398 620 392 646 M472 556 C488 590 494 620 500 646" fill="none" stroke="#3a2230" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M420 556 C404 590 398 620 392 646 M472 556 C488 590 494 620 500 646" fill="none" stroke="#a86a42" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M380 646 C414 634 478 634 512 646 L516 660 C478 650 414 650 376 660 Z" fill="#8a5634"/>`,
    // frame
    `<ellipse cx="446" cy="434" rx="86" ry="122" fill="${s.linAt([[0, "#ffe0a0"], [0.35, "#d9945a"], [0.75, "#96563a"], [1, "#5e3030"]], 380, 320, 510, 550)}"/>`,
    `<ellipse cx="446" cy="434" rx="72" ry="108" fill="#ffe6b0"/>`,
    `<ellipse cx="446" cy="434" rx="66" ry="101" fill="${mirrorG}"/>`,
    // reflection shimmer & reflected styling hints
    `<g opacity="0.55"><path d="M400 380 C420 352 458 340 490 350 C464 356 438 374 420 400 Z" fill="#ffffff"/><path d="M398 448 C414 424 442 408 472 406 C450 420 430 440 420 464 Z" fill="#ffffff" opacity="0.75"/><path d="M420 512 C436 494 460 484 484 486 C464 496 446 512 436 528 Z" fill="#ffffff" opacity="0.6"/></g>`,
    // reflection of a happy little owl silhouette with rainbow crest
    `<g opacity="0.42"><ellipse cx="446" cy="490" rx="26" ry="30" fill="#7f70b8"/><circle cx="446" cy="456" r="22" fill="#8f80c8"/><circle cx="438" cy="454" r="6" fill="#f8f4ff"/><circle cx="456" cy="454" r="6" fill="#f8f4ff"/><path d="M446 462 L440 468 L452 468 Z" fill="#ffcf5a"/><g><ellipse cx="432" cy="428" rx="5" ry="15" fill="#ff8fa3" transform="rotate(-30 432 428)"/><ellipse cx="446" cy="424" rx="5" ry="16" fill="#ffd166"/><ellipse cx="460" cy="428" rx="5" ry="15" fill="#5fc8b8" transform="rotate(30 460 428)"/></g></g>`,
    // sparkles in the glass
    sparkle(408, 370, 8, "#ffffff", 0.9, 10),
    sparkle(486, 466, 6, "#ffffff", 0.85, -12),
    sparkle(430, 514, 5, "#fff6d8", 0.8, 14),
    sparkle(476, 356, 5, "#fff3c0", 0.8, 0),
    // frame bevel & crest on top
    `<ellipse cx="446" cy="434" rx="84" ry="120" fill="none" stroke="#ffe6b0" stroke-width="3" opacity="0.55"/>`,
    `<path d="M420 314 C424 294 436 282 446 274 C456 282 468 294 472 314 C460 306 432 306 420 314 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#c9844a"]])}"/>`,
    daisy(446, 280, 13, "#fff4e6", "#ffcf5a", 10, 0),
    // vanity bulbs around the top of the mirror
    ...[-118, -92, -66, -40].map((deg, i) => {
      const a = ((deg - 90) * Math.PI) / 180;
      const bx = 446 + Math.cos(a) * 84;
      const by = 434 + Math.sin(a) * 120;
      return `<g><circle cx="${f(bx)}" cy="${f(by)}" r="16" fill="#ffe08a" opacity="0.3"/><circle cx="${f(bx)}" cy="${f(by)}" r="8" fill="${s.lin([[0, "#fffbe6"], [1, "#ffd166"]])}" stroke="#c98a4a" stroke-width="2.4"/></g>`;
    }),
  );

  // OWL customer on a velvet stool
  s.add(
    // stool
    `<ellipse cx="286" cy="642" rx="70" ry="16" fill="#180e2a" opacity="0.5"/>`,
    `<path d="M252 636 L244 664 M320 636 L328 664" stroke="#4a2a3a" stroke-width="10" stroke-linecap="round"/>`,
    `<ellipse cx="286" cy="628" rx="66" ry="18" fill="${s.lin([[0, "#d95a7a"], [1, "#8a2e58"]])}"/>`,
    `<ellipse cx="286" cy="622" rx="64" ry="18" fill="${s.lin([[0, "#ff9fae"], [1, "#c93e6c"]])}"/>`,
    `<path d="M222 622 Q286 640 350 622" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="6 7" opacity="0.75"/>`,
    `<g fill="#ffd166"><circle cx="222" cy="628" r="5"/><circle cx="350" cy="628" r="5"/></g>`,
  );
  const owlBrown = s.linAt([[0, "#d99a62"], [0.45, "#a8663e"], [1, "#6a3a2c"]], 250, 480, 330, 620);
  const owlDark = s.linAt([[0, "#a8663e"], [1, "#5a3028"]], 250, 520, 330, 630);
  s.add(
    // tail feathers peeking behind stool
    feather(262, 616, 40, 108, 13, "#7a4630", "#4a2820") + feather(312, 616, 40, 72, 13, "#8f5436", "#4a2820"),
    // body
    `<ellipse cx="286" cy="552" rx="54" ry="62" fill="${owlBrown}"/>`,
    `<ellipse cx="286" cy="562" rx="36" ry="44" fill="#f4dfc0"/>`,
    `<g fill="none" stroke="#c98a5a" stroke-width="3" opacity="0.7"><path d="M262 548 Q270 558 278 548 M278 566 Q286 576 294 566 M294 548 Q302 558 310 548 M268 584 Q276 594 284 584 M290 584 Q298 594 306 584"/></g>`,
    // wings folded
    `<path d="M238 524 C222 548 226 584 250 604 C254 580 250 550 238 524 Z" fill="${owlDark}"/>`,
    `<path d="M334 524 C350 548 346 584 322 604 C318 580 322 550 334 524 Z" fill="${owlDark}"/>`,
    // feet
    `<g stroke="#ffb347" stroke-width="6" stroke-linecap="round" fill="none"><path d="M270 608 L270 624 M262 626 L270 616 L278 626 M286 626 L286 612 M278 626 L286 616 L294 626"/></g>`,
    // ear tufts
    `<path d="M246 456 C238 436 240 422 250 412 C260 426 268 440 272 454 Z" fill="${owlBrown}"/>`,
    `<path d="M326 456 C334 436 332 422 322 412 C312 426 304 440 300 454 Z" fill="${owlBrown}"/>`,
    // head
    `<circle cx="286" cy="482" r="46" fill="${owlBrown}"/>`,
    `<path d="M246 462 C262 440 310 440 326 462" fill="none" stroke="#f4c890" stroke-width="5" opacity="0.5"/>`,
    // big grumpy owl eyes
    `<circle cx="268" cy="482" r="19" fill="#fff4dc"/>`,
    `<circle cx="304" cy="482" r="19" fill="#fff4dc"/>`,
    `<circle cx="272" cy="484" r="11.4" fill="#f0a83a"/>`,
    `<circle cx="300" cy="484" r="11.4" fill="#f0a83a"/>`,
    `<circle cx="274" cy="486" r="6" fill="#1e1626"/>`,
    `<circle cx="298" cy="486" r="6" fill="#1e1626"/>`,
    `<circle cx="276.4" cy="483.4" r="2.2" fill="#fff"/>`,
    `<circle cx="300.4" cy="483.4" r="2.2" fill="#fff"/>`,
    // heavy eyelids & grumpy brows
    `<path d="M248 476 C258 462 282 462 288 474 C276 470 260 470 250 480 Z" fill="${owlDark}"/>`,
    `<path d="M284 474 C290 462 314 462 324 476 C314 470 296 470 286 478 Z" fill="${owlDark}"/>`,
    strokePath("M246 466 L284 474 M326 464 L288 474", "#4a2820", 5.4),
    // beak (pouting)
    `<path d="M278 494 L286 488 L294 494 L286 506 Z" fill="${s.lin([[0, "#ffd166"], [1, "#e8903a"]])}"/>`,
    `<path d="M280 500 Q286 508 292 500" fill="none" stroke="#8a4a2a" stroke-width="2.6" stroke-linecap="round"/>`,
    dot(252, 498, 7, "#ff9a9a", 0.42) + dot(322, 498, 7, "#ff9a9a", 0.42),
    // styled rainbow crest
    feather(276, 446, 56, -124, 13, "#ff8fa3", "#fff0f0") +
      feather(284, 442, 62, -104, 14, "#ffd166", "#fff6d8") +
      feather(292, 440, 64, -84, 14, "#5fc8b8", "#e0fff8") +
      feather(300, 442, 58, -64, 13, "#b08ae8", "#f0e6ff") +
      feather(272, 450, 46, -146, 11, "#ffb09a", "#fff0e0"),
    // big pink bow on the right side of the owl's head
    `<path d="M312 448 C332 426 356 434 348 452 C342 466 322 460 312 454 Z" fill="${s.lin([[0, "#ffb0c8"], [1, "#e0588a"]])}"/>`,
    `<path d="M314 456 C338 452 356 466 342 480 C328 488 314 472 312 462 Z" fill="${s.lin([[0, "#ff9fbe"], [1, "#c93e7a"]])}"/>`,
    `<path d="M316 458 C302 474 296 490 300 504 C310 492 318 478 326 466 Z" fill="#e0588a"/>`,
    `<circle cx="313" cy="454" r="10" fill="#ffd0dc"/><circle cx="313" cy="454" r="5" fill="#e0588a"/>`,
    // roller curlers on the left tuft
    `<g transform="translate(246 442) rotate(-28)"><rect x="-14" y="-8" width="28" height="16" rx="7" fill="#5fc8b8"/><path d="M-8 -8 L-8 8 M0 -8 L0 8 M8 -8 L8 8" stroke="#2a8a94" stroke-width="2" opacity="0.6"/></g>`,
    `<g transform="translate(266 462) rotate(-12)"><rect x="-12" y="-7" width="24" height="14" rx="6" fill="#ffb0c8"/><path d="M-6 -7 L-6 7 M2 -7 L2 7 M10 -7 L10 7" stroke="#d95a8a" stroke-width="2" opacity="0.55"/></g>`,
  );

  // HARPY hairdresser on the left
  const harpySkin = "#ffd7b8";
  const harpyPlume = s.linAt([[0, "#ffb09a"], [0.4, "#ff7a8a"], [0.8, "#c94a8a"], [1, "#8a3a86"]], 110, 480, 200, 640);
  s.add(
    // tail feathers behind
    feather(122, 610, 62, 138, 16, "#3fb0a8", "#bff0e8") + feather(130, 618, 56, 162, 15, "#8a6ad0", "#e0d8ff") + feather(136, 624, 50, 110, 14, "#ffd166", "#fff0c0"),
    // big back wing fanning left
    [
      [-158, 122, "#4fb8b0"],
      [-146, 138, "#7a8ae0"],
      [-134, 146, "#b07ae0"],
      [-122, 136, "#ff9fb8"],
      [-110, 116, "#ffd166"],
    ].map(([ang, len, col]) => feather(150, 530, len as number, ang as number, 21, col as string, "#fff0e8")).join(""),
    [-150, -134, -118].map((ang, i) => feather(148, 534, 78, ang, 17, ["#8fe0d8", "#c8b4f4", "#ffe0a0"][i], "#ffffff")).join(""),
    // legs & talons
    `<g fill="none" stroke="#ffb347" stroke-width="8" stroke-linecap="round"><path d="M144 616 L140 642 M164 620 L172 644 M126 646 L142 640 L158 648 M158 648 L174 642 L190 648"/></g>`,
    // feathered body
    `<ellipse cx="156" cy="566" rx="44" ry="56" fill="${harpyPlume}"/>`,
    // cream chest + teal apron
    `<path d="M136 528 C154 520 176 528 186 548 C192 578 182 604 156 612 C130 604 120 578 126 548 Z" fill="#fff0dc"/>`,
    `<path d="M138 548 L180 550 L186 620 C168 630 136 630 118 620 Z" fill="${s.lin([[0, "#4fc0b0"], [1, "#22808a"]])}"/>`,
    `<path d="M140 552 L178 554" stroke="#ffe6b0" stroke-width="5" stroke-dasharray="7 6" opacity="0.85"/>`,
    `<path d="M144 586 L172 586 L170 610 L146 610 Z" fill="#1f6e80" stroke="#8fe0d8" stroke-width="2"/>`,
    `<g stroke="#ffe6b0" stroke-width="3.4" stroke-linecap="round"><path d="M152 594 L164 606 M164 594 L152 606"/></g>`,
    // wing-arm with comb reaching to the owl
    `<path d="M182 548 C206 532 228 512 242 496" fill="none" stroke="#3a8a9a" stroke-width="26" stroke-linecap="round"/>`,
    `<path d="M182 548 C206 532 228 512 242 496" fill="none" stroke="#5fc8c0" stroke-width="18" stroke-linecap="round"/>`,
    feather(196, 540, 40, -38, 15, "#ff9fb8", "#fff0e0") + feather(214, 526, 38, -30, 14, "#ffd166", "#fff0e0"),
    // hairbrush / comb in hand near the owl's crest
    `<g transform="translate(250 486) rotate(18)">` +
      `<rect x="-12" y="-30" width="22" height="46" rx="7" fill="#ff8fa8"/>` +
      `<g stroke="#ffe6c0" stroke-width="2.6" stroke-linecap="round"><path d="M12 -22 L24 -22 M12 -14 L24 -14 M12 -6 L24 -6 M12 2 L24 2 M12 10 L24 10"/></g>` +
      `<rect x="-8" y="14" width="14" height="22" rx="6" fill="#c93e6a"/>` +
      `</g>`,
    `<circle cx="246" cy="494" r="11" fill="${harpySkin}"/>`,
    // other wing-arm holding golden scissors
    `<path d="M128 546 C110 536 96 522 88 506" fill="none" stroke="#b06ad0" stroke-width="24" stroke-linecap="round"/>`,
    `<path d="M128 546 C110 536 96 522 88 506" fill="none" stroke="#d09af0" stroke-width="16" stroke-linecap="round"/>`,
    feather(120, 548, 36, -140, 14, "#5fc8c0", "#e0fff8"),
    `<circle cx="88" cy="504" r="10" fill="${harpySkin}"/>`,
    `<g transform="translate(76 486) rotate(-24)">` +
      `<path d="M-26 -10 L20 6 M-26 12 L20 -6" stroke="#ffe0a0" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="-30" cy="-14" r="9" fill="none" stroke="#ffd166" stroke-width="5"/><circle cx="-30" cy="16" r="9" fill="none" stroke="#ffd166" stroke-width="5"/>` +
      `<circle cx="2" cy="0" r="3.4" fill="#c98a3a"/>` +
      `</g>`,
    // head & face
    `<circle cx="166" cy="448" r="36" fill="${harpySkin}"/>`,
    // colorful swept-up crest feathers
    `<path d="M142 430 C126 406 124 380 138 358 C146 378 154 398 164 414 Z" fill="#ff8fa3"/>`,
    `<path d="M156 420 C154 388 168 364 190 350 C186 376 182 400 178 422 Z" fill="#ffd166"/>`,
    `<path d="M172 420 C184 394 204 382 226 384 C208 398 194 416 186 436 Z" fill="#5fc8b8"/>`,
    `<path d="M136 440 C116 430 102 412 98 392 C112 404 128 414 146 424 Z" fill="#b08ae8"/>`,
    `<g fill="none" stroke="#fff0e0" stroke-width="3" opacity="0.55" stroke-linecap="round"><path d="M140 402 Q144 414 150 424 M164 384 Q168 400 172 414 M190 374 Q186 392 180 408"/></g>`,
    // feathery cheek tufts
    `<path d="M132 456 C118 456 108 464 104 476 C116 476 128 472 138 464 Z" fill="#ff9fb0"/>`,
    `<path d="M200 458 C212 460 222 468 226 480 C214 478 204 474 196 466 Z" fill="#ff9fb0"/>`,
    // ear & earring
    `<ellipse cx="130" cy="450" rx="7" ry="10" fill="${harpySkin}"/>`,
    `<circle cx="130" cy="466" r="6" fill="none" stroke="#ffd166" stroke-width="3.4"/>`,
    // cheerful face looking at the owl
    `<ellipse cx="176" cy="444" rx="7.6" ry="9" fill="#fff8ec"/><circle cx="179" cy="445" r="5.4" fill="#2f8a9a"/><circle cx="180" cy="445" r="3" fill="#1a1a2e"/><circle cx="181" cy="443" r="1.8" fill="#fff"/>`,
    `<ellipse cx="154" cy="444" rx="6.6" ry="8" fill="#fff8ec"/><circle cx="157" cy="445" r="4.6" fill="#2f8a9a"/><circle cx="158" cy="445" r="2.6" fill="#1a1a2e"/><circle cx="159" cy="443" r="1.6" fill="#fff"/>`,
    strokePath("M142 432 Q152 428 162 432 M168 430 Q180 426 190 434", "#b05a3a", 3.4),
    strokePath("M146 438 L140 434 M190 440 L196 436", "#5a2e2e", 2.6),
    `<path d="M162 456 Q170 452 178 456 Q172 460 162 456 Z" fill="#d97a5a"/>`,
    `<path d="M158 466 Q172 480 188 464 Q172 470 158 466 Z" fill="#8a2a44"/>`,
    `<path d="M158 466 Q172 482 188 464" fill="none" stroke="#7a2a3a" stroke-width="3.4" stroke-linecap="round"/>`,
    `<path d="M164 470 Q172 476 180 468 Q172 472 164 470 Z" fill="#ff9a9a"/>`,
    dot(144, 460, 7, "#ff9a9a", 0.55) + dot(192, 460, 6.4, "#ff9a9a", 0.5),
  );

  // swirling rainbow feathers & sparkles
  const rainbow = ["#ff8fa3", "#ffd166", "#5fc8b8", "#b08ae8", "#ffb09a", "#8fd8ff"];
  const floating: Array<[number, number, number, number]> = [
    [534, 326, 150, 0],
    [568, 410, 108, 1],
    [548, 500, 72, 2],
    [498, 586, 26, 3],
    [400, 622, -24, 4],
    [342, 384, -150, 5],
    [96, 356, 196, 2],
    [566, 260, 130, 4],
    [62, 700, 200, 0],
    [300, 680, 20, 1],
  ];
  s.add(
    ...floating.map(([fx, fy, ang, ci]) => feather(fx, fy, 42, ang, 12, rainbow[ci], "#fff4ec")),
    ...[[516, 356, 148, 3], [562, 456, 100, 0], [512, 546, 48, 5], [368, 600, -36, 2], [312, 408, -160, 1], [560, 216, 160, 2]].map(
      ([fx, fy, ang, ci]) => feather(fx, fy, 28, ang, 9, rainbow[ci], "#ffffff"),
    ),
    sparkle(514, 300, 7, "#fff3c0", 0.9, 12),
    sparkle(574, 370, 5.4, "#ffe08a", 0.85, -8),
    sparkle(482, 616, 6, "#fff6d8", 0.85, 14),
    sparkle(352, 338, 5.4, "#ffe08a", 0.8, 0),
    sparkle(250, 356, 5, "#ffd0e0", 0.8, 18),
    sparkle(92, 420, 5, "#8fe8e0", 0.8, -10),
    dust(13608, 34, [80, 610], [560, 320], 140, ["#ffe9a8", "#fff6d8", "#ffd0e0", "#bff4ff"], { rMax: 2.8, sparkle: 0.38, oMin: 0.3, oMax: 0.95 }),
  );
  // basket of curlers & ribbons bottom-left, plant pot bottom-right
  s.add(
    `<g transform="translate(60 690)">` +
      `<ellipse cx="0" cy="42" rx="50" ry="11" fill="#140a20" opacity="0.5"/>` +
      // ribbons sticking out
      `<path d="M-18 -6 C-34 -38 -20 -58 -4 -66 C-10 -46 -6 -28 2 -10 Z" fill="#ff8fa3"/>` +
      `<path d="M2 -8 C8 -44 28 -56 44 -60 C32 -40 24 -22 16 -4 Z" fill="#5fc8b8"/>` +
      `<path d="M10 -6 C26 -28 46 -30 58 -22 C42 -16 30 -6 22 6 Z" fill="#ffd166"/>` +
      `<path d="M-8 -8 C-22 -28 -42 -34 -58 -28 C-42 -18 -28 -6 -20 8 Z" fill="#b08ae8"/>` +
      // wicker basket
      `<path d="M-42 -8 L42 -8 C38 32 26 44 0 44 C-26 44 -38 32 -42 -8 Z" fill="${s.lin([[0, "#e8b06a"], [1, "#8a5a34"]])}"/>` +
      `<path d="M-42 -8 L42 -8" stroke="#7a4a2a" stroke-width="8" stroke-linecap="round"/>` +
      `<g fill="none" stroke="#7a4a2a" stroke-width="2.6" opacity="0.6"><path d="M-36 6 Q0 16 36 6 M-32 20 Q0 30 32 20 M-22 32 Q0 38 22 32 M-20 -4 L-14 38 M0 -4 L0 42 M20 -4 L14 38"/></g>` +
      // curlers in basket
      `<g transform="translate(-22 2) rotate(-28)"><rect x="-12" y="-7" width="24" height="14" rx="6" fill="#ffb0c8"/></g>` +
      `<g transform="translate(20 0) rotate(22)"><rect x="-12" y="-7" width="24" height="14" rx="6" fill="#8fd8e0"/></g>` +
      `</g>`,
    `<g transform="translate(556 704)">` +
      `<ellipse cx="0" cy="30" rx="36" ry="9" fill="#140a20" opacity="0.5"/>` +
      `<path d="M-26 28 L-18 -4 L18 -4 L26 28 Z" fill="${s.lin([[0, "#ffb07a"], [1, "#b8603a"]])}"/>` +
      `<rect x="-22" y="-12" width="44" height="12" rx="5" fill="#f09a5a"/>` +
      `<g fill="none" stroke="#3f9a6a" stroke-width="4" stroke-linecap="round"><path d="M-10 -12 C-22 -36 -12 -58 -22 -74 M0 -12 C2 -40 14 -56 8 -82 M10 -12 C22 -34 28 -48 36 -58"/></g>` +
      leaf(-16, -40, 22, -150, "#54aa6a", "#9fe0a0") + leaf(-14, -62, 20, -40, "#3f9a6a", "#9fe0a0") + leaf(8, -44, 22, -30, "#54aa6a", "#9fe0a0") + leaf(6, -68, 18, -140, "#3f9a6a", "#9fe0a0") + leaf(26, -46, 18, -20, "#54aa6a", "#9fe0a0"),
      `</g>`,
    // pearls & loose feathers on the deck
    `<g fill="#fff4e6" opacity="0.9"><circle cx="176" cy="726" r="5"/><circle cx="190" cy="738" r="4"/><circle cx="160" cy="744" r="4.4"/><circle cx="420" cy="760" r="4.6"/><circle cx="436" cy="772" r="3.8"/></g>`,
    feather(366, 760, 30, -22, 9, "#ffd166", "#fff4ec"),
    feather(228, 772, 28, 18, 9, "#ff9fb8", "#fff4ec"),
  );
  s.vignette(0.42, "#080618");
}

/* ================================================================== */
/* 137 — The Kraken's Umbrella                                         */
/* ================================================================== */

export function card137(s: Scene): void {
  const sky = s.lin([
    [0, "#121838"],
    [0.3, "#232652"],
    [0.6, "#3e3268"],
    [0.82, "#6a4070"],
    [1, "#965274"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(
    cloud(110, 96, 260, "#2a285a", 0.9),
    cloud(350, 66, 280, "#343068", 0.88),
    cloud(556, 112, 240, "#2a2858", 0.9),
    cloud(216, 150, 220, "#3f3a74", 0.72),
    cloud(478, 162, 236, "#443c78", 0.72),
    cloud(76, 192, 200, "#4a407a", 0.55),
    cloud(560, 216, 196, "#4a407a", 0.5),
    `<path d="M0 176 Q120 148 240 170 Q330 186 420 164 Q510 146 600 174 L600 200 L0 200 Z" fill="#1a1c44" opacity="0.5"/>`,
  );
  s.add(s.halo(170, 356, 200, "#ffb86a", 0.3, 0.4));
  // harbor hills & town silhouette
  s.add(
    ridge([[0, 384], [70, 338], [170, 350], [270, 342], [360, 364], [450, 344], [540, 356], [600, 346]], "#221e4c", 820),
    ridge([[0, 392], [120, 366], [260, 378], [400, 364], [520, 376], [600, 368]], "#1c1842", 820),
    cityRow(13701, 386, "#18143c", "#ffcf6a", 14, 26, 58, 0.5, 1, ["#2a2050", "#241c4a", "#3a2860"]),
  );
  // lighthouse on the left cliff
  s.add(
    `<path d="M0 392 L0 336 C34 330 66 334 104 348 C126 356 142 372 152 392 Z" fill="#1c1842"/>`,
    `<path d="M60 386 L68 294 L98 294 L106 386 Z" fill="${s.lin([[0, "#fff0e0"], [0.5, "#e0c4c8"], [1, "#8a7090"]], 60, 290, 106, 390)}"/>`,
    `<path d="M64 364 L100 364 L102 384 L62 384 Z" fill="#e8586a"/>`,
    `<path d="M67 324 L97 324 L98 342 L66 342 Z" fill="#e8586a"/>`,
    `<rect x="60" y="280" width="46" height="14" rx="4" fill="#2a2048"/>`,
    `<rect x="68" y="246" width="30" height="38" rx="4" fill="#ffe6a0"/>`,
    `<path d="M70 246 L83 226 L96 246 Z" fill="#c9485a"/><rect x="62" y="242" width="42" height="8" rx="3" fill="#2a2048"/>`,
    s.halo(83, 262, 80, "#ffe08a", 0.65, 0.32),
    lightShaft(s, [[84, 258], [260, 196], [310, 258]], "#ffe6a0", 0.24, 10),
    lightShaft(s, [[84, 258], [-60, 200], [-80, 270]], "#ffe6a0", 0.18, 10),
    `<rect x="76" y="256" width="14" height="20" rx="3" fill="#fffbe6"/>`,
    ...[
      [128, 366, 26, 22],
      [162, 360, 22, 26],
      [196, 370, 28, 20],
      [238, 366, 22, 22],
      [458, 362, 26, 22],
      [494, 368, 24, 20],
      [534, 360, 28, 24],
      [570, 366, 24, 20],
    ].map(
      ([hx, hy, hw, hh], i) =>
        `<g><rect x="${hx}" y="${hy}" width="${hw}" height="${hh}" fill="#1f1a46"/><path d="M${hx - 3} ${hy} L${hx + hw / 2} ${hy - 12} L${hx + hw + 3} ${hy} Z" fill="${["#3a2a5c", "#2c2252", "#432e62"][i % 3]}"/><rect x="${hx + hw * 0.28}" y="${hy + 6}" width="6" height="8" rx="1.5" fill="#ffcf6a" opacity="0.9"/><rect x="${hx + hw * 0.58}" y="${hy + 6}" width="5" height="7" rx="1.5" fill="#ffcf6a" opacity="${0.6 + (i % 3) * 0.15}"/></g>`,
    ),
    `<g stroke="#1a1640" stroke-width="3" stroke-linecap="round"><path d="M300 372 L300 328 M276 372 L276 340 M326 372 L326 344 M300 336 L276 348 M300 342 L326 352"/></g>`,
    waveBand(386, 7, 180, s.lin([[0, "#b8b0d8", 0.34], [1, "#b8b0d8", 0]]), 0.4, 430),
  );
  // sea layers
  s.add(
    waveBand(392, 5, 140, s.lin([[0, "#3a5a8c"], [1, "#223c6c"]]), 0.2, 820),
    waveBand(428, 8, 160, "#1f406e", 1.3, 820),
    waveBand(472, 10, 180, "#1a3a66", 0.5, 820),
    waveBand(524, 12, 200, "#16345c", 2.1, 820),
    waveBand(584, 14, 220, "#122e54", 0.9, 820),
    waveBand(654, 16, 240, "#0f284c", 2.5, 820),
    waveBand(730, 16, 260, "#0c2244", 1.4, 820),
    `<g fill="#ffcf7a"><ellipse cx="132" cy="408" rx="26" ry="3.6" opacity="0.45"/><ellipse cx="150" cy="432" rx="18" ry="3.2" opacity="0.4"/><ellipse cx="84" cy="424" rx="22" ry="3.4" opacity="0.55"/><ellipse cx="86" cy="456" rx="30" ry="4" opacity="0.45"/><ellipse cx="80" cy="496" rx="20" ry="3.4" opacity="0.36"/><ellipse cx="470" cy="416" rx="20" ry="3" opacity="0.4"/><ellipse cx="500" cy="446" rx="16" ry="3" opacity="0.35"/><ellipse cx="544" cy="472" rx="22" ry="3.4" opacity="0.4"/></g>`,
    `<g fill="none" stroke="#8fb8e0" stroke-linecap="round" opacity="0.32"><path d="M40 446 Q76 436 112 446 M440 470 Q484 458 528 470 M90 520 Q140 506 190 520 M360 548 Q414 534 468 548 M30 614 Q90 598 150 614 M430 640 Q488 624 546 640 M140 690 Q206 672 272 690 M380 740 Q448 722 516 740 M60 774 Q124 758 188 774" stroke-width="4"/></g>`,
  );

  // KRAKEN body & umbrella
  const krakenG = s.linAt([[0, "#b8a4f4"], [0.32, "#8670d8"], [0.68, "#5a48b0"], [1, "#372c80"]], 400, 360, 560, 630);
  const krakenD = s.linAt([[0, "#6a58c0"], [0.55, "#473894"], [1, "#2a226a"]], 400, 430, 560, 660);
  const suckers = "#e0d4ff";
  s.add(
    `<path d="M398 560 C396 486 428 426 478 420 C528 426 556 486 554 560 C548 610 512 640 476 640 C438 640 402 610 398 560 Z" fill="${krakenG}"/>`,
    `<ellipse cx="472" cy="566" rx="44" ry="54" fill="#d8ccfa" opacity="0.35"/>`,
    dot(438, 470, 10, "#d8ccfa", 0.4) + dot(512, 464, 9, "#d8ccfa", 0.4) + dot(534, 502, 7, "#d8ccfa", 0.32) + dot(422, 512, 7, "#d8ccfa", 0.32),
  );
  // giant polka-dot umbrella
  const domeD = "M124 296 C134 204 230 160 338 160 C446 160 542 204 552 296 C514 310 162 310 124 296 Z";
  const domeClip = s.clipRaw(`<path d="${domeD}"/>`);
  s.add(
    s.halo(330, 420, 220, "#ffb86a", 0.26, 0.45),
    strokePath("M338 158 C340 252 352 342 396 456", "#1a1428", 15),
    strokePath("M338 158 C340 252 352 342 396 456", "#7a6478", 6, 'opacity="0.8"'),
    `<path d="${domeD}" fill="#fff2de"/>`,
    (() => {
      const xs = [104, 160, 218, 278, 338, 398, 458, 518, 574];
      let g = `<g clip-path="${domeClip}">`;
      for (let i = 0; i < xs.length - 1; i++) {
        if (i % 2 === 0) g += `<path d="M338 152 L${xs[i]} 312 L${xs[i + 1]} 312 Z" fill="#ff7a70"/>`;
      }
      g += `</g>`;
      return g;
    })(),
    `<g clip-path="${domeClip}" fill="none" stroke="#c94850" stroke-width="4" opacity="0.5">` +
      [104, 160, 218, 278, 338, 398, 458, 518, 574].map((x) => `<path d="M338 156 Q${f((338 + x) / 2 + (x - 338) * 0.08)} 220 ${x} 312"/>`).join("") +
      `</g>`,
    (() => {
      let g = `<g clip-path="${domeClip}">`;
      const coralDots: Array<[number, number, number]> = [
        [158, 248, 12], [196, 288, 9], [168, 212, 7], [292, 250, 12], [262, 286, 8], [310, 204, 8], [334, 282, 10],
        [424, 250, 12], [458, 286, 8], [446, 206, 8], [496, 276, 11], [520, 236, 8], [398, 208, 7],
      ];
      const creamDots: Array<[number, number, number]> = [
        [236, 230, 9], [224, 270, 8], [250, 200, 6], [374, 226, 10], [388, 268, 8], [358, 190, 6], [510, 262, 6],
      ];
      g += coralDots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff2de"/>`).join("");
      g += creamDots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ff7a70"/>`).join("");
      g += `</g>`;
      return g;
    })(),
    ...Array.from({ length: 8 }, (_, i) => {
      const x0 = 144 + i * 52;
      return `<ellipse cx="${x0}" cy="296" rx="27" ry="11" fill="${i % 2 === 0 ? "#ffd6c0" : "#ffe8d6"}" opacity="0.92"/>`;
    }),
    `<path d="M338 130 L338 166" stroke="#ffd166" stroke-width="7" stroke-linecap="round"/>`,
    `<circle cx="338" cy="156" r="14" fill="${s.radAt([[0, "#fff6c0"], [1, "#d98a2e"]], 334, 152, 18)}"/>`,
    `<path d="M326 170 Q338 182 350 170 Z" fill="#e8a03a"/>`,
    `<g fill="none" stroke="#d8eaff" stroke-width="3" stroke-linecap="round" opacity="0.8"><path d="M252 198 Q258 188 264 198 M268 200 Q274 192 280 200 M410 176 Q416 166 422 176 M426 180 Q432 172 438 180 M474 220 Q480 210 486 220 M194 240 Q200 232 206 240 M360 166 Q366 158 372 166"/></g>`,
    ...[[248, 186, 5], [274, 190, 4], [404, 166, 4.6], [432, 170, 3.8], [470, 210, 4.4], [190, 230, 4], [356, 156, 4]].map(
      ([x, y, r]) =>
        `<path d="M${x} ${y - r * 1.6} C${x + r} ${y} ${x + r} ${y + r} ${x} ${y + r} C${x - r} ${y + r} ${x - r} ${y} ${x} ${y - r * 1.6} Z" fill="#cfe4ff" opacity="0.85"/>`,
    ),
  );

  // kraken tentacles, lantern & face
  s.add(
    strokePath("M416 502 C388 500 368 478 382 458 C396 440 422 450 414 470 C408 486 390 478 396 458", "#221a52", 36),
    strokePath("M416 502 C388 500 368 478 382 458 C396 440 422 450 414 470 C408 486 390 478 396 458", krakenG, 26),
    `<ellipse cx="396" cy="456" rx="20" ry="15" fill="${krakenD}" transform="rotate(30 396 456)"/>`,
    `<ellipse cx="396" cy="454" rx="8" ry="6" fill="#ff9fb8" opacity="0.8"/>`,
    strokePath("M528 520 C566 506 586 470 568 436 C558 418 534 424 538 444", "#221a52", 34),
    strokePath("M528 520 C566 506 586 470 568 436 C558 418 534 424 538 444", krakenG, 24),
    `<g fill="${suckers}" opacity="0.8"><circle cx="562" cy="482" r="4.4"/><circle cx="572" cy="462" r="4"/><circle cx="570" cy="442" r="3.6"/></g>`,
    strokePath("M546 438 L546 452", "#c99a5a", 2.4),
    s.halo(546, 470, 54, "#ffc46a", 0.55, 0.38),
    `<g transform="translate(546 470)"><path d="M-11 -10 Q0 -22 11 -10 Z" fill="#b5743a"/><rect x="-10" y="-11" width="20" height="26" rx="5" fill="${s.lin([[0, "#fff6cf"], [1, "#f0a04a"]])}" stroke="#7a4c2a" stroke-width="2.6"/><rect x="-11" y="14" width="22" height="6" rx="3" fill="#b5743a"/><circle cx="0" cy="3" r="5.4" fill="#fffbe6" opacity="0.92"/></g>`,
    strokePath("M438 590 C420 628 368 648 330 634 C306 624 300 600 314 590", "#1c1648", 32),
    strokePath("M438 590 C420 628 368 648 330 634 C306 624 300 600 314 590", krakenD, 22),
    `<g fill="${suckers}" opacity="0.75"><circle cx="392" cy="620" r="4"/><circle cx="360" cy="632" r="4"/><circle cx="332" cy="616" r="3.6"/></g>`,
    `<ellipse cx="478" cy="450" rx="86" ry="78" fill="${krakenG}"/>`,
    `<ellipse cx="478" cy="474" rx="58" ry="42" fill="#d8ccfa" opacity="0.28"/>`,
    `<path d="M436 386 C440 362 460 350 480 352 C500 350 518 362 522 386 C504 374 456 374 436 386 Z" fill="${krakenD}"/>`,
    `<ellipse cx="446" cy="436" rx="21" ry="23" fill="#fff8ee"/>`,
    `<ellipse cx="510" cy="434" rx="21" ry="23" fill="#fff8ee"/>`,
    `<circle cx="450" cy="440" r="12" fill="#4fc8c0"/><circle cx="506" cy="438" r="12" fill="#4fc8c0"/>`,
    `<circle cx="452" cy="442" r="7" fill="#161432"/><circle cx="504" cy="440" r="7" fill="#161432"/>`,
    `<circle cx="456" cy="437" r="3.4" fill="#fff"/><circle cx="508" cy="435" r="3.4" fill="#fff"/>`,
    strokePath("M424 412 Q444 400 466 410 M492 408 Q514 398 534 410", "#332a76", 5),
    dot(416, 470, 10, "#ff9fb8", 0.45) + dot(540, 468, 10, "#ff9fb8", 0.45),
    `<path d="M438 484 Q478 512 518 482 Q500 500 478 500 Q456 500 438 484 Z" fill="#2a1c50"/>`,
    `<path d="M456 492 Q478 506 500 491 Q478 498 456 492 Z" fill="#ff8fa8"/>`,
    strokePath("M434 482 Q478 516 522 480", "#332a76", 5.4),
    `<path d="M446 486 L452 496 L459 489 Z M510 484 L504 494 L497 488 Z" fill="#fff6e0"/>`,
    dot(432, 488, 3, "#fff0d8", 0.45) + dot(438, 496, 2.4, "#fff0d8", 0.4) + dot(526, 486, 3, "#fff0d8", 0.45),
  );

  // tiny boats
  const boat = (x: number, y: number, sc: number, rot: number, hull: string, trim: string, sail: string) =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${sc})">` +
    `<path d="M-64 -6 C-56 24 56 24 64 -6 L54 -12 L-54 -12 Z" fill="${s.linAt([[0, hull], [1, "#7a2e48"]], -60, -10, 60, 24)}"/>` +
    `<path d="M-58 -4 C-42 6 42 6 58 -4" fill="none" stroke="${trim}" stroke-width="5" opacity="0.9"/>` +
    `<path d="M-62 -12 L62 -12 L56 -4 L-56 -4 Z" fill="#fff0dc"/>` +
    `<path d="M-52 -12 L52 -12" stroke="#b8845a" stroke-width="2.6" opacity="0.6"/>` +
    `<rect x="-26" y="-48" width="46" height="38" rx="7" fill="${s.lin([[0, "#fff6e8"], [1, "#e0cab0"]])}"/>` +
    `<rect x="-30" y="-56" width="54" height="11" rx="4" fill="${trim}"/>` +
    `<circle cx="-4" cy="-28" r="15" fill="#ffd27a" opacity="0.25"/>` +
    `<circle cx="-4" cy="-28" r="10" fill="#ffd27a" stroke="#8a5a3a" stroke-width="3.4"/><path d="M-4 -38 L-4 -18 M-14 -28 L6 -28" stroke="#8a5a3a" stroke-width="2.6"/>` +
    `<rect x="10" y="-40" width="8" height="22" rx="3" fill="#3f5a8a"/>` +
    `<g fill="#fff6ee" opacity="0.65"><circle cx="14" cy="-52" r="6"/><circle cx="20" cy="-64" r="8"/><circle cx="29" cy="-78" r="10"/></g>` +
    `<path d="M38 -12 L38 -86" stroke="#7a4a32" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M38 -84 C52 -80 60 -74 68 -70 C56 -68 46 -66 38 -62 Z" fill="${sail}"/>` +
    `<path d="M-46 -12 L-46 -42" stroke="#6a4030" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="-46" cy="-46" r="16" fill="#ffd27a" opacity="0.3"/>` +
    `<circle cx="-46" cy="-46" r="7" fill="#fff3c0" stroke="#c98a3a" stroke-width="2.4"/>` +
    `<circle cx="24" cy="2" r="9" fill="none" stroke="#fff0dc" stroke-width="5"/><circle cx="24" cy="2" r="9" fill="none" stroke="${hull}" stroke-width="5" stroke-dasharray="7 7"/>` +
    `</g>`;
  s.add(
    boat(206, 566, 0.95, -4, "#ff8a70", "#2f8a98", "#ffd166"),
    boat(336, 622, 0.88, 5, "#5fb8c0", "#c94a5a", "#ff9fb8"),
    s.halo(162, 536, 70, "#ffc46a", 0.5, 0.38),
    s.halo(296, 592, 62, "#ffc46a", 0.45, 0.38),
  );

  // foreground waves, ripples, buoy & pier post
  s.add(
    waveBand(632, 12, 220, s.lin([[0, "#1a4a72", 0.65], [1, "#122e54", 0]]), 1.2, 690),
    `<g fill="none" stroke="#cfe8ff" stroke-linecap="round" opacity="0.75"><path d="M138 580 Q150 570 162 580 Q174 590 186 580 M282 642 Q296 632 310 642 Q324 652 338 642 M162 628 Q196 616 230 628 M368 672 Q404 660 440 672" stroke-width="4"/></g>`,
    waveBand(664, 14, 230, "#0e2648", 2.2, 820),
    waveBand(732, 16, 250, "#0a1e3e", 1.0, 820),
    waveBand(778, 12, 210, "#081832", 0.3, 820),
    ...[[74, 606, 26, 6], [122, 690, 30, 7], [228, 724, 26, 6], [440, 708, 32, 7], [548, 688, 24, 6], [390, 762, 28, 6], [162, 758, 22, 5], [510, 772, 26, 6]].map(
      ([rx, ry, rw, rh]) => `<ellipse cx="${rx}" cy="${ry}" rx="${rw}" ry="${rh}" fill="none" stroke="#bfe0f8" stroke-width="2.6" opacity="0.45"/>`,
    ),
    s.halo(66, 684, 52, "#ffcf6a", 0.42, 0.38),
    `<g transform="translate(66 706)">` +
      `<ellipse cx="0" cy="28" rx="36" ry="9" fill="none" stroke="#bfe0f8" stroke-width="3" opacity="0.5"/>` +
      `<path d="M-22 20 C-24 -8 -10 -26 0 -26 C10 -26 24 -8 22 20 C10 26 -10 26 -22 20 Z" fill="#e8586a"/>` +
      `<path d="M-18 -2 C-6 4 6 4 18 -2 L14 -12 C4 -8 -4 -8 -14 -12 Z" fill="#fff0dc"/>` +
      `<rect x="-8" y="-42" width="16" height="18" rx="4" fill="#3a2a4a"/><circle cx="0" cy="-46" r="8" fill="#fff3c0"/><path d="M-10 -54 Q0 -64 10 -54 Z" fill="#8a5a3a"/>` +
      `</g>`,
    `<g transform="translate(566 750)"><rect x="-14" y="-96" width="28" height="120" rx="6" fill="${s.lin([[0, "#7a5a6a"], [1, "#33284c"]])}"/><path d="M-14 20 C-4 8 8 8 14 20 L14 34 L-14 34 Z" fill="#1c2c48"/><path d="M-16 -82 L16 -72 M-16 -62 L16 -52" stroke="#c9a26a" stroke-width="5" stroke-linecap="round"/></g>`,
  );
  // rain streaks
  const rr = rng(13702);
  let rain = `<g stroke="#cfe2ff" stroke-linecap="round">`;
  for (let i = 0; i < 74; i++) {
    const x = 20 + rr() * 600;
    const y = 20 + rr() * 740;
    const len = 16 + rr() * 22;
    const sw = 1.6 + rr() * 1.8;
    const op = 0.18 + rr() * 0.34;
    rain += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - 9)}" y2="${f(y + len)}" stroke-width="${f(sw)}" opacity="${f(op)}"/>`;
  }
  rain += `</g>`;
  s.add(rain);
  s.add(dust(13703, 22, [60, 520], [540, 760], 100, ["#cfe8ff", "#ffe9a8", "#ffd0d8"], { rMax: 2.4, sparkle: 0.2, oMin: 0.2, oMax: 0.7 }));
  s.vignette(0.42, "#060a20");
}

/* ================================================================== */
/* 138 — The Wyvern's Kite                                             */
/* ================================================================== */

export function card138(s: Scene): void {
  const sky = s.lin([
    [0, "#22357c"],
    [0.28, "#3a5ca6"],
    [0.56, "#76a0d2"],
    [0.8, "#ffd0a8"],
    [1, "#ffb68a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(486, 468, 240, "#fff0b0", 0.72, 0.36));
  s.add(`<circle cx="486" cy="472" r="56" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffe08a"], [1, "#ffb05a"]], 486, 472, 58)}" filter="${s.glow(12, 2)}"/>`);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.1;
    s.add(strokePath(`M${f(486 + Math.cos(a) * 72)} ${f(472 + Math.sin(a) * 72)} L${f(486 + Math.cos(a) * 92)} ${f(472 + Math.sin(a) * 92)}`, "#ffe6a0", 4, 'opacity="0.5"'));
  }
  s.add(
    cloud(112, 116, 200, "#fff4e8", 0.78),
    cloud(448, 86, 180, "#fff0e4", 0.72),
    cloud(300, 216, 130, "#ffe6d8", 0.55),
    cloud(86, 318, 160, "#e8c8ec", 0.55),
    cloud(536, 300, 180, "#ffe4d2", 0.62),
    cloud(388, 408, 130, "#fff2e6", 0.45),
    gull(174, 146, 0.5, "#5a6a9a", 0.55, 3),
    gull(210, 130, 0.38, "#5a6a9a", 0.45, 3),
    gull(500, 184, 0.42, "#5a6a9a", 0.45, 3),
    `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.42"><path d="M118 254 C164 232 210 250 246 236 C260 230 262 212 244 210 C230 208 224 224 240 230" stroke-width="5"/><path d="M492 342 C530 330 554 346 574 334 C586 326 584 310 568 310" stroke-width="5"/><path d="M46 420 C78 404 106 414 128 404" stroke-width="4"/><path d="M360 150 C382 138 402 146 414 138" stroke-width="4"/></g>`,
  );
  // mountains & valley
  s.add(
    ridge([[0, 620], [70, 548], [150, 586], [252, 478], [344, 578], [430, 512], [508, 576], [568, 528], [600, 556]], "#7388c8", 820, { opacity: 0.95 }),
    `<path d="M252 478 L286 512 L272 508 L260 524 L246 506 L232 516 Z" fill="#ffffff" opacity="0.9"/>`,
    `<path d="M430 512 L458 538 L446 536 L436 548 L424 534 L414 542 Z" fill="#ffffff" opacity="0.85"/>`,
    `<path d="M568 528 L594 550 L582 548 L572 558 L562 546 Z" fill="#ffffff" opacity="0.8"/>`,
    ridge([[0, 676], [110, 596], [214, 646], [330, 562], [444, 650], [540, 600], [600, 634]], s.linAt([[0, "#4766a6"], [0.5, "#3a5694"], [1, "#2c427c"]], 0, 560, 0, 680), 820),
    `<path d="M330 562 L368 600 L350 596 L338 614 L322 594 L304 604 Z" fill="#f4f8ff" opacity="0.92"/>`,
    `<path d="M110 596 L140 622 L128 620 L118 634 L104 618 L92 626 Z" fill="#f4f8ff" opacity="0.8"/>`,
    ridge([[0, 744], [128, 690], [256, 728], [386, 680], [508, 728], [600, 704]], s.linAt([[0, "#2a5478"], [0.5, "#244a70"], [1, "#1a3858"]], 0, 680, 0, 760), 820),
  );
  s.add(
    `<ellipse cx="322" cy="748" rx="76" ry="16" fill="${s.lin([[0, "#a8d8f0"], [1, "#5f9cc8"]])}"/>`,
    `<ellipse cx="322" cy="748" rx="76" ry="16" fill="none" stroke="#e0f4ff" stroke-width="2.6" opacity="0.6"/>`,
    `<path d="M280 748 Q322 742 364 748 M296 754 Q322 750 350 754" fill="none" stroke="#fff6e0" stroke-width="2.4" opacity="0.6"/>`,
    pine(44, 716, 62, "#173e5a", 0.95, "#dfeaff"),
    pine(84, 706, 48, "#1d4a64", 0.9, "#dfeaff"),
    pine(126, 716, 54, "#173e5a", 0.9, "#dfeaff"),
    pine(468, 712, 58, "#173e5a", 0.92, "#dfeaff"),
    pine(512, 724, 62, "#1d4a64", 0.92, "#dfeaff"),
    pine(560, 712, 50, "#173e5a", 0.9, "#dfeaff"),
    pine(202, 700, 42, "#214e6a", 0.85),
    pine(420, 708, 44, "#214e6a", 0.85),
    pine(232, 746, 52, "#163a56", 0.95, "#dfeaff"),
    pine(590, 744, 56, "#163a56", 0.95, "#dfeaff"),
    `<g><rect x="418" y="738" width="22" height="16" fill="#f4ead8"/><path d="M414 738 L429 726 L444 738 Z" fill="#e06a5a"/><rect x="424" y="742" width="5" height="6" fill="#ffcf6a"/></g>`,
    `<g><rect x="446" y="750" width="18" height="13" fill="#f4ead8"/><path d="M443 750 L455 740 L467 750 Z" fill="#e88a5a"/><rect x="451" y="754" width="4" height="5" fill="#ffcf6a"/></g>`,
    `<path d="M330 762 C352 772 300 786 316 800 L360 800 C346 786 392 774 364 760 Z" fill="#7fb8dc" opacity="0.8"/>`,
    `<path d="M0 800 L0 772 C60 762 118 772 168 800 Z" fill="#14364e"/>`,
    `<path d="M600 800 L600 764 C548 756 494 768 446 800 Z" fill="#14364e"/>`,
    grassTuft(34, 792, 30, "#0f2a42"),
    grassTuft(568, 790, 30, "#0f2a42"),
    daisy(84, 782, 9, "#fff4e6", "#ffcf5a", 9, 0),
    daisy(516, 782, 9, "#ffd6e0", "#ffcf5a", 9, 8),
  );
  // kite string
  s.add(
    `<path d="M447 198 C416 246 366 292 314 322 C344 368 378 408 406 444" fill="none" stroke="#3a2c58" stroke-width="4.6" opacity="0.35"/>`,
    `<path d="M447 198 C416 246 366 292 314 322 C344 368 378 408 406 444" fill="none" stroke="#fff0d8" stroke-width="2.8"/>`,
  );
  // kite
  s.add(
    s.halo(462, 136, 110, "#fff3d0", 0.3, 0.42),
    `<g transform="translate(462 134) rotate(14)">` +
      strokePath("M0 68 C-26 96 -48 118 -84 134 C-116 148 -146 144 -168 160", "#ff8f8a", 6) +
      strokePath("M2 68 C-20 108 -44 140 -86 164 C-116 180 -152 186 -180 202", "#5fc8c8", 5) +
      `<path d="M-34 108 C-26 122 -34 132 -44 126 C-50 120 -44 110 -34 108 Z" fill="#ffd166"/>` +
      `<path d="M-74 132 C-64 146 -74 158 -86 152 C-92 146 -84 136 -74 132 Z" fill="#ffd166"/>` +
      `<path d="M-114 154 C-106 168 -116 180 -128 174 C-134 168 -126 158 -114 154 Z" fill="#ffd166"/>` +
      `<path d="M0 -66 L46 0 L0 0 Z" fill="#ff7a6a"/>` +
      `<path d="M0 -66 L-46 0 L0 0 Z" fill="#ffd166"/>` +
      `<path d="M-46 0 L0 70 L0 0 Z" fill="#4fc0bc"/>` +
      `<path d="M46 0 L0 70 L0 0 Z" fill="#a88ae8"/>` +
      `<path d="M0 -66 L0 70 M-46 0 L46 0" stroke="#4a2e44" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M0 -66 L46 0 L0 70 L-46 0 Z" fill="none" stroke="#fff6e4" stroke-width="4" stroke-linejoin="round"/>` +
      `<circle cx="0" cy="-66" r="6" fill="#ffe08a"/><circle cx="46" cy="0" r="5" fill="#ffe08a"/><circle cx="-46" cy="0" r="5" fill="#ffe08a"/><circle cx="0" cy="70" r="6" fill="#ffe08a"/>` +
      `<path d="M-14 -28 L14 -28 L22 -4 L-22 -4 Z" fill="#fff6e4" opacity="0.85"/><path d="M-10 30 L10 30 L16 48 L-16 48 Z" fill="#fff6e4" opacity="0.4"/>` +
      `</g>`,
  );
  // wyvern
  const wyv = s.linAt([[0, "#d4f8a8"], [0.35, "#8fe07a"], [0.68, "#4fba6a"], [1, "#1f7e5a"]], 120, 260, 340, 430);
  const wingM = s.linAt([[0, "#c8f8ec"], [0.4, "#7fdcd4"], [0.75, "#3faab4"], [1, "#1f7a94"]], 70, 190, 170, 350);
  const wingM2 = s.linAt([[0, "#a8eee4"], [0.5, "#5cc4c0"], [0.85, "#2f8fa0"], [1, "#1c6a88"]], 290, 196, 220, 350);
  s.add(
    `<path d="M208 346 C232 294 264 240 302 196 C298 244 310 276 334 302 C300 302 276 318 258 342 C242 332 224 336 208 346 Z" fill="${wingM2}"/>`,
    strokePath("M208 346 C234 296 266 244 300 202 M266 262 C270 280 286 294 304 302 M286 232 C292 256 306 274 326 292", "#1f5e7a", 5.6, 'opacity="0.65"'),
    `<path d="M300 198 C298 244 310 276 334 302" fill="none" stroke="#d8fff8" stroke-width="4" opacity="0.6"/>`,
    strokePath("M132 386 C190 432 268 438 322 412 C350 398 372 380 366 360 C360 342 334 338 320 352 C308 366 316 388 336 392 C354 394 372 382 390 364 C404 350 414 338 424 330", "#0f3a46", 34),
    strokePath("M132 386 C190 432 268 438 322 412 C350 398 372 380 366 360 C360 342 334 338 320 352 C308 366 316 388 336 392 C354 394 372 382 390 364 C404 350 414 338 424 330", wyv, 24),
    strokePath("M150 400 C194 432 252 434 292 414", "#fff0c0", 7, 'opacity="0.5"'),
    `<g fill="#ff9a8a"><path d="M204 410 L208 434 L226 418 Z"/><path d="M264 430 L268 454 L284 436 Z"/><path d="M358 368 L384 368 L368 388 Z"/><path d="M330 344 L350 330 L348 354 Z"/></g>`,
    `<path d="M420 332 C432 316 450 308 468 312 C456 328 442 342 426 346 Z" fill="${s.lin([[0, "#ffb09a"], [1, "#e8586a"]])}"/>`,
    `<path d="M216 390 C224 404 232 410 242 412" fill="none" stroke="#2f8a5a" stroke-width="14" stroke-linecap="round"/>`,
    `<g stroke="#ffd166" stroke-width="5" stroke-linecap="round" fill="none"><path d="M240 410 L252 412 M240 412 L250 420 M242 408 L250 404"/></g>`,
    `<ellipse cx="186" cy="368" rx="72" ry="50" fill="${wyv}" transform="rotate(-8 186 368)"/>`,
    `<ellipse cx="196" cy="392" rx="44" ry="24" fill="#fff0c0" opacity="0.88" transform="rotate(-6 196 392)"/>`,
    `<path d="M160 386 Q184 398 214 390 M170 398 Q192 408 214 400" fill="none" stroke="#d9a860" stroke-width="2.8" opacity="0.55"/>`,
    dot(152, 346, 7, "#d8ffb8", 0.5) + dot(178, 336, 5, "#d8ffb8", 0.5) + dot(206, 342, 6, "#d8ffb8", 0.45),
    `<path d="M166 398 C158 412 156 420 160 430" fill="none" stroke="#3fa060" stroke-width="15" stroke-linecap="round"/>`,
    `<path d="M194 404 C192 420 196 428 206 434" fill="none" stroke="#3fa060" stroke-width="15" stroke-linecap="round"/>`,
    `<g stroke="#ffd166" stroke-width="5" stroke-linecap="round" fill="none"><path d="M160 430 L150 440 M160 432 L164 444 M162 430 L172 436 M206 434 L200 446 M208 436 L218 442 M206 432 L218 432"/></g>`,
    `<path d="M232 348 C256 320 276 302 296 300" fill="none" stroke="#0f3a46" stroke-width="48" stroke-linecap="round"/>`,
    `<path d="M232 348 C256 320 276 302 296 300" fill="none" stroke="${wyv}" stroke-width="38" stroke-linecap="round"/>`,
    `<path d="M246 358 C264 336 280 320 298 314" fill="none" stroke="#fff0c0" stroke-width="11" stroke-linecap="round" opacity="0.85"/>`,
    `<g fill="#ff9a8a"><path d="M244 320 L236 296 L258 312 Z"/><path d="M264 302 L268 276 L282 296 Z"/></g>`,
    `<circle cx="302" cy="296" r="34" fill="${wyv}"/>`,
    `<ellipse cx="332" cy="308" rx="24" ry="18" fill="${s.lin([[0, "#e0fcbc"], [1, "#6fd07a"]])}" transform="rotate(8 332 308)"/>`,
    `<path d="M284 272 C276 252 280 238 292 228 C298 244 302 260 302 276 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#e8844a"]])}"/>`,
    `<path d="M306 266 C310 244 324 232 342 230 C334 248 326 264 322 280 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#e8844a"]])}"/>`,
    `<path d="M272 286 C252 276 236 278 226 292 C240 298 254 306 264 318 Z" fill="#5fc8b0"/>`,
    `<circle cx="308" cy="288" r="11.4" fill="#fff8ec"/><circle cx="311" cy="289" r="7.4" fill="#f0a83a"/><circle cx="312" cy="289" r="4.4" fill="#1c1630"/><circle cx="314" cy="286" r="2.4" fill="#fff"/>`,
    strokePath("M294 272 Q308 262 324 270", "#1f5a4a", 5),
    dot(292, 312, 8, "#ff9a9a", 0.5),
    `<path d="M320 318 Q338 334 352 314 Q336 318 320 318 Z" fill="#7a2848"/>`,
    `<path d="M326 320 Q338 328 348 318 Q336 322 326 320 Z" fill="#ff9a9a"/>`,
    strokePath("M318 316 Q338 334 354 312", "#1f4a44", 4.2),
    `<path d="M344 316 L347 324 L351 315 Z" fill="#fff6e0"/>`,
    `<ellipse cx="352" cy="302" rx="4" ry="3" fill="#1f5a4a"/>`,
    `<path d="M164 346 C134 300 100 246 58 198 C66 246 58 282 34 312 C68 306 96 320 116 346 C134 336 150 338 164 346 Z" fill="${wingM}"/>`,
    strokePath("M164 346 C130 298 96 246 60 202", "#1f5e7a", 7),
    strokePath("M70 230 C74 256 72 280 56 302 M96 270 C100 292 104 310 110 330 M128 310 C132 322 140 334 152 340", "#1f5e7a", 4.6, 'opacity="0.7"'),
    `<path d="M58 198 C66 246 58 282 34 312" fill="none" stroke="#e0fff8" stroke-width="4.4" opacity="0.7"/>`,
    `<circle cx="58" cy="196" r="5.6" fill="#ffd166"/><circle cx="34" cy="312" r="4.6" fill="#ffd166"/><circle cx="116" cy="346" r="4.6" fill="#ffd166"/>`,
  );

  // children hanging from the kite bar
  s.add(
    strokePath("M406 444 L374 445 M406 444 L446 455", "#c99a5a", 4),
    `<g transform="translate(410 450) rotate(8)"><rect x="-40" y="-6" width="80" height="12" rx="6" fill="${s.lin([[0, "#e8a862"], [1, "#8a5434"]])}"/><circle cx="-38" cy="0" r="6" fill="#c98a52"/><circle cx="38" cy="0" r="6" fill="#c98a52"/></g>`,
    // child 1 — girl in coral dress
    `<g>` +
      `<path d="M366 470 C342 456 326 462 316 476 C334 478 352 486 368 484 Z" fill="#a85432"/>` +
      `<path d="M398 468 C420 452 436 456 448 468 C432 474 414 482 398 482 Z" fill="#a85432"/>` +
      `<circle cx="318" cy="476" r="7" fill="#c96a3a"/><circle cx="446" cy="468" r="6" fill="#c96a3a"/>` +
      `<path d="M372 546 C360 562 346 568 332 566" fill="none" stroke="#ffd9ba" stroke-width="12" stroke-linecap="round"/>` +
      `<path d="M388 548 C388 566 396 578 410 580" fill="none" stroke="#ffd9ba" stroke-width="12" stroke-linecap="round"/>` +
      `<path d="M322 560 L338 562 L338 574 L320 572 Z" fill="#2f8a98"/><path d="M402 574 L418 572 L422 584 L404 588 Z" fill="#2f8a98"/>` +
      `<path d="M366 510 C356 528 350 544 348 554 C366 564 394 566 412 556 C408 540 400 524 390 508 Z" fill="${s.lin([[0, "#ff9a8a"], [1, "#e0586a"]])}"/>` +
      `<path d="M354 540 Q378 550 406 540" fill="none" stroke="#fff0d8" stroke-width="4" opacity="0.7"/>` +
      `<path d="M368 514 C362 496 366 472 372 450" fill="none" stroke="#ffd9ba" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M390 512 C392 494 390 476 386 452" fill="none" stroke="#ffd9ba" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="372" cy="446" r="7" fill="#ffd9ba"/><circle cx="386" cy="448" r="7" fill="#ffd9ba"/>` +
      `<circle cx="380" cy="486" r="22" fill="#ffd9ba"/>` +
      `<path d="M358 482 C356 462 380 452 396 460 C408 466 406 480 398 486 C388 472 372 470 358 482 Z" fill="#a85432"/>` +
      `<path d="M358 470 L352 460 L366 464 Z M398 460 L408 450 L406 466 Z" fill="#ffd166"/>` +
      eyeA(372, 484, 6, 5.4, "#2a2038", 3) +
      eyeA(390, 482, 6, 5.4, "#2a2038", 3) +
      `<path d="M372 494 Q381 506 392 492 Q381 496 372 494 Z" fill="#8a2a44"/><circle cx="381" cy="499" r="4" fill="#ff9a9a"/>` +
      dot(362, 492, 5.4, "#ff8f8f", 0.6) + dot(398, 490, 5, "#ff8f8f", 0.55) +
      `</g>`,
    // child 2 — boy in teal jacket
    `<g>` +
      `<path d="M440 552 C452 566 464 572 478 568" fill="none" stroke="#ffd9ba" stroke-width="12" stroke-linecap="round"/>` +
      `<path d="M454 558 C460 574 456 588 444 596" fill="none" stroke="#ffd9ba" stroke-width="12" stroke-linecap="round"/>` +
      `<path d="M468 560 L484 562 L486 574 L470 574 Z" fill="#3a5a8a"/><path d="M436 590 L452 594 L448 606 L432 602 Z" fill="#3a5a8a"/>` +
      `<path d="M434 520 C426 534 424 546 426 554 L466 562 C472 546 470 532 462 520 Z" fill="#ffd166"/>` +
      `<path d="M430 510 C424 526 426 540 434 550 L462 556 C472 544 476 526 468 510 Z" fill="${s.lin([[0, "#5fc8c0"], [1, "#2f7a98"]])}"/>` +
      `<path d="M432 512 C442 520 456 520 466 512" fill="none" stroke="#fff0d8" stroke-width="4" opacity="0.75"/>` +
      `<path d="M434 514 C432 494 432 476 434 460" fill="none" stroke="#5fc8c0" stroke-width="12" stroke-linecap="round"/>` +
      `<path d="M462 514 C462 496 460 478 456 462" fill="none" stroke="#5fc8c0" stroke-width="12" stroke-linecap="round"/>` +
      `<circle cx="434" cy="456" r="7" fill="#ffd9ba"/><circle cx="456" cy="458" r="7" fill="#ffd9ba"/>` +
      `<circle cx="448" cy="492" r="21" fill="#ffd9ba"/>` +
      `<path d="M428 486 C426 470 440 460 456 464 C466 468 470 478 466 490 C454 478 440 478 428 486 Z" fill="#6a4030"/>` +
      `<path d="M430 470 C436 458 456 454 468 462 C474 466 476 472 472 478 C458 468 442 468 430 476 Z" fill="#e8585a"/>` +
      `<path d="M468 470 C484 468 496 472 502 480 C492 480 480 480 468 478 Z" fill="#c93a4a"/>` +
      eyeA(441, 490, 6, 5.4, "#2a2038", 3) +
      eyeA(458, 490, 6, 5.4, "#2a2038", 3) +
      `<path d="M440 500 Q449 512 459 499 Q449 503 440 500 Z" fill="#8a2a44"/><circle cx="449" cy="505" r="3.8" fill="#ff9a9a"/>` +
      dot(432, 498, 5.2, "#ff8f8f", 0.6) + dot(466, 498, 5, "#ff8f8f", 0.55) +
      `</g>`,
    sparkle(342, 434, 6, "#fff6d8", 0.85, 12),
    sparkle(490, 432, 5.4, "#ffe08a", 0.8, -10),
    sparkle(410, 396, 4.6, "#fff3c0", 0.75, 8),
  );
  // wind-blown leaves, dust & sparkles
  s.add(
    ...([
      [130, 460, -24, "#ffb09a"],
      [536, 470, 34, "#ffe08a"],
      [302, 256, 12, "#8fe0c0"],
      [96, 214, 52, "#ffd166"],
      [560, 252, -32, "#c9a8ff"],
      [452, 236, 24, "#ff9fb8"],
    ] as Array<[number, number, number, string]>).map(
      ([lx, ly, rot, col]) =>
        `<path d="M${lx} ${ly} C${lx + 16} ${ly - 12} ${lx + 34} ${ly - 8} ${lx + 40} ${ly + 4} C${lx + 28} ${ly + 12} ${lx + 10} ${ly + 10} ${lx} ${ly} Z" fill="${col}" opacity="0.85" transform="rotate(${rot} ${lx} ${ly})"/>`,
    ),
    dust(13802, 32, [60, 540], [540, 260], 140, ["#fff6e0", "#ffe08a", "#ffd0c0", "#bff4ff"], { rMax: 2.8, sparkle: 0.4, oMin: 0.3, oMax: 0.9 }),
    sparkle(208, 264, 6, "#fff6d8", 0.85, 10),
    sparkle(404, 330, 5.4, "#ffe08a", 0.8, -8),
    sparkle(544, 508, 5, "#fff3c0", 0.75, 14),
  );
  s.vignette(0.28, "#0c1230");
}

export const beastsA: Array<(s: Scene) => void> = [
  card121, card122, card123, card124, card125, card126, card127, card128, card129,
  card130, card131, card132, card133, card134, card135, card136, card137, card138,
];

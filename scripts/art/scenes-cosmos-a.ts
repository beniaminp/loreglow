/**
 * Extended deck: cosmos "A" set, cards 85–102.
 * Original storybook scene illustrations drawn with the local illustration kit.
 * Each function composes a 600x800 portrait scene using only deterministic
 * vector primitives (no text, no external assets, no raster images).
 */
import {
  Scene,
  f,
  rng,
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
  dust,
  pine,
  roundTree,
  leaf,
  grassTuft,
  flowerHead,
  wildflower,
  note,
  clef,
  scatter,
  strokePath,
  lightShaft,
  rose,
  roseSmall,
  envelope,
  foliageCluster,
  type Pt,
} from "./kit.ts";

/* ------------------------------------------------------------------ */
/* Local helpers                                                       */
/* ------------------------------------------------------------------ */

function poly(pts: Pt[], fill: string, extra = ""): string {
  return `<polygon points="${pts.map((p) => `${f(p[0])},${f(p[1])}`).join(" ")}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

/** Arc along a rotated ellipse (angles in degrees, param angle). */
function ringArc(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rotDeg: number,
  t0: number,
  t1: number,
  sweep = 1,
): string {
  const r = (rotDeg * Math.PI) / 180;
  const pt = (t: number): Pt => {
    const a = (t * Math.PI) / 180;
    return [
      cx + rx * Math.cos(a) * Math.cos(r) - ry * Math.sin(a) * Math.sin(r),
      cy + rx * Math.cos(a) * Math.sin(r) + ry * Math.sin(a) * Math.cos(r),
    ];
  };
  const a = pt(t0);
  const b = pt(t1);
  return `M${f(a[0])} ${f(a[1])} A${f(rx)} ${f(ry)} ${rotDeg} 0 ${sweep} ${f(b[0])} ${f(b[1])}`;
}

function happyEyes(cx: number, cy: number, gap: number, s = 1, color = "#2a2238", sw = 2): string {
  const e = (ex: number) =>
    `<path d="M${f(ex - 4 * s)} ${f(cy + 0.9 * s)} Q${f(ex)} ${f(cy - 3.2 * s)} ${f(ex + 4 * s)} ${f(cy + 0.9 * s)}" fill="none" stroke="${color}" stroke-width="${f(sw * s)}" stroke-linecap="round"/>`;
  return e(cx - gap) + e(cx + gap);
}

function openEyes(cx: number, cy: number, gap: number, s = 1, color = "#2a2238"): string {
  return [cx - gap, cx + gap]
    .map(
      (ex) =>
        `<circle cx="${f(ex)}" cy="${f(cy)}" r="${f(2.1 * s)}" fill="${color}"/><circle cx="${f(ex + 0.75 * s)}" cy="${f(cy - 0.75 * s)}" r="${f(0.75 * s)}" fill="#fff"/>`,
    )
    .join("");
}

function smile(cx: number, cy: number, s = 1, color = "#b5554a", open = false): string {
  return open
    ? `<path d="M${f(cx - 3.4 * s)} ${f(cy)} Q${f(cx)} ${f(cy + 5.6 * s)} ${f(cx + 3.4 * s)} ${f(cy)} Z" fill="${color}"/>`
    : `<path d="M${f(cx - 3 * s)} ${f(cy)} Q${f(cx)} ${f(cy + 3 * s)} ${f(cx + 3 * s)} ${f(cy)}" fill="none" stroke="${color}" stroke-width="${f(1.7 * s)}" stroke-linecap="round"/>`;
}

interface KidOpts {
  shirt: string;
  pants?: string;
  skirt?: string;
  skin?: string;
  hair?: string;
  pose?: number;
  hairStyle?: number;
  rot?: number;
  happy?: boolean;
  hat?: string;
}

const ARM_POSES: Record<number, [Pt, Pt]> = {
  0: [[-17, -23], [17, -23]],
  1: [[-19, -58], [19, -58]],
  2: [[-19, -58], [17, -23]],
  3: [[21, -36], [28, -44]],
  4: [[-17, -23], [20, -58]],
  5: [[-27, -42], [17, -23]],
};

/** Tiny storybook kid, origin at the feet, ~58 units tall. */
function kid(x: number, y: number, sc: number, o: KidOpts): string {
  const {
    shirt,
    pants = "#3b3a6a",
    skirt,
    skin = "#ffd7b5",
    hair = "#4a2f2a",
    pose = 0,
    hairStyle = 0,
    rot = 0,
    happy = true,
    hat,
  } = o;
  const [la, ra] = ARM_POSES[pose] ?? ARM_POSES[0];
  const arm = (end: Pt): string => {
    const sx = end[0] < 0 ? -9 : 9;
    const mx = (sx + end[0]) / 2 + (end[0] < 0 ? -3 : 3);
    const my = (end[1] - 36) / 2 + 2;
    return `<path d="M${sx} -36 Q${f(mx)} ${f(my)} ${f(end[0])} ${f(end[1])}" fill="none" stroke="${shirt}" stroke-width="6.6" stroke-linecap="round"/><circle cx="${f(end[0])}" cy="${f(end[1])}" r="4.2" fill="${skin}"/>`;
  };
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">`;
  if (skirt) {
    g += `<path d="M-5 -17 L-6 -3 M5 -17 L6 -3" stroke="${skin}" stroke-width="6.4" stroke-linecap="round"/>`;
    g += `<ellipse cx="-6" cy="-1" rx="6.4" ry="3.4" fill="#3a2a3a"/><ellipse cx="6" cy="-1" rx="6.4" ry="3.4" fill="#3a2a3a"/>`;
    g += `<path d="M-9 -30 L9 -30 L17 -11 Q0 -6 -17 -11 Z" fill="${skirt}"/>`;
  } else {
    g += `<path d="M-5 -18 L-6 -3 M5 -18 L6 -3" stroke="${pants}" stroke-width="7.4" stroke-linecap="round"/>`;
    g += `<ellipse cx="-6" cy="-1" rx="6.6" ry="3.5" fill="#2e2640"/><ellipse cx="6" cy="-1" rx="6.6" ry="3.5" fill="#2e2640"/>`;
  }
  g += arm(la) + arm(ra);
  g += `<path d="M-10 -38 C-11 -28 -9 -18 0 -16 C9 -18 11 -28 10 -38 Z" fill="${shirt}"/>`;
  g += `<circle cx="0" cy="-46" r="10.6" fill="${skin}"/>`;
  if (hairStyle === 1) g += `<circle cx="0" cy="-60" r="5.6" fill="${hair}"/>`;
  if (hairStyle === 2) g += `<path d="M-8 -54 L-10 -63 L-4 -57 L0 -66 L4 -57 L10 -63 L8 -54 Z" fill="${hair}"/>`;
  if (hairStyle === 3) g += `<circle cx="-13.5" cy="-50" r="5.4" fill="${hair}"/><circle cx="13.5" cy="-50" r="5.4" fill="${hair}"/>`;
  g += `<path d="M-10.8 -48.5 C-11.5 -59 11.5 -59 10.8 -48.5 C5 -54.5 -5 -54.5 -10.8 -48.5 Z" fill="${hair}"/>`;
  if (hat) g += `<path d="M-10.5 -52 C-8 -64 8 -64 10.5 -52 Z" fill="${hat}"/><rect x="-13" y="-53.5" width="26" height="4.4" rx="2.2" fill="${hat}"/>`;
  if (happy) g += happyEyes(0, -46, 4.2, 0.82) + smile(0, -40.6, 0.9);
  else g += openEyes(0, -46, 4, 0.9) + smile(0, -40.6, 0.9);
  g += `<circle cx="-6.4" cy="-42.2" r="1.8" fill="#ff8a8a" opacity="0.55"/><circle cx="6.4" cy="-42.2" r="1.8" fill="#ff8a8a" opacity="0.55"/>`;
  g += `</g>`;
  return g;
}

interface RocketOpts {
  face?: boolean;
  flame?: boolean;
  stripe?: string;
  nozzle?: string;
  rivets?: boolean;
}

/** Rocket pointing up, nose tip near y-70, nozzle near y+46. */
function rocket(
  s: Scene,
  x: number,
  y: number,
  sc: number,
  rot: number,
  body: string,
  nose: string,
  fin: string,
  glass = "#8fe8f0",
  o: RocketOpts = {},
): string {
  const { face = false, flame = false, stripe, nozzle = "#8a90a8", rivets = true } = o;
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(sc)})">`;
  if (flame) {
    g += `<path d="M-15 42 C-22 58 -18 76 -6 94 C-4 80 0 74 1 66 C4 76 8 82 12 94 C20 76 22 58 14 42 Z" fill="${s.lin([[0, "#ffd166"], [0.5, "#ff8a3c"], [1, "#e8384a"]])}"/>`;
    g += `<path d="M-8 46 C-12 58 -10 70 -2 82 C0 72 4 68 7 80 C12 68 12 56 7 46 Z" fill="#fff0a8"/>`;
  }
  g +=
    `<path d="M-20 14 C-40 22 -47 40 -46 52 L-24 42 Z" fill="${fin}"/>` +
    `<path d="M20 14 C40 22 47 40 46 52 L24 42 Z" fill="${fin}"/>` +
    `<path d="M-5 22 L0 56 L5 22 Z" fill="${fin}" opacity="0.8"/>` +
    `<path d="M-13 34 L-10 46 L10 46 L13 34 Z" fill="${nozzle}"/>` +
    `<path d="M-24 32 C-27 -6 -20 -46 0 -70 C20 -46 27 -6 24 32 Z" fill="${body}"/>` +
    `<path d="M-24 32 C-27 -6 -20 -46 0 -70 C20 -46 27 -6 24 32 Z" fill="${s.lin([[0, "#ffffff", 0.5], [0.35, "#ffffff", 0.08], [0.75, "#0a0a3a", 0.12], [1, "#0a0a3a", 0.32]])}"/>` +
    `<path d="M-17 -30 C-12 -50 -6 -62 0 -70 C6 -62 12 -50 17 -30 C9 -35 -9 -35 -17 -30 Z" fill="${nose}"/>` +
    `<path d="M-23.6 8 C-10 13 10 13 23.6 8 L23 19 C10 24 -10 24 -23 19 Z" fill="${stripe ?? nose}"/>` +
    `<circle cx="0" cy="-8" r="12.5" fill="${nose}" opacity="0.85"/>` +
    `<circle cx="0" cy="-8" r="10" fill="${glass}"/>` +
    `<circle cx="0" cy="-8" r="10" fill="none" stroke="#fff" stroke-width="1.6" opacity="0.6"/>` +
    `<path d="M-6 -12 A8 8 0 0 1 2 -16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>`;
  if (face) {
    g +=
      `<circle cx="-3.4" cy="-7.5" r="1.7" fill="#2a2238"/><circle cx="3.4" cy="-7.5" r="1.7" fill="#2a2238"/>` +
      `<path d="M-2.4 -3.2 Q0 -0.6 2.4 -3.2" fill="none" stroke="#2a2238" stroke-width="1.5" stroke-linecap="round"/>` +
      `<circle cx="-6.2" cy="-4" r="1.5" fill="#ff8a9a" opacity="0.6"/><circle cx="6.2" cy="-4" r="1.5" fill="#ff8a9a" opacity="0.6"/>`;
  }
  if (rivets) {
    g +=
      `<circle cx="-15" cy="20" r="1.6" fill="#2a2a5a" opacity="0.35"/><circle cx="15" cy="20" r="1.6" fill="#2a2a5a" opacity="0.35"/>` +
      `<circle cx="-11" cy="-35" r="1.5" fill="#fff" opacity="0.5"/><circle cx="11" cy="-35" r="1.5" fill="#fff" opacity="0.5"/>`;
  }
  return g + `</g>`;
}

function wateringCan(
  s: Scene,
  x: number,
  y: number,
  sc: number,
  rot: number,
  body = "#2ec4b6",
  dark = "#1a8f8a",
  light = "#8ff0e0",
): string {
  const g = s.lin([[0, light], [0.45, body], [1, dark]]);
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(sc)})">` +
    `<path d="M24 -10 C48 -16 50 16 22 12" fill="none" stroke="${dark}" stroke-width="6.5" stroke-linecap="round"/>` +
    `<path d="M-22 2 L-58 -18 L-62 -8 L-26 14 Z" fill="${body}"/>` +
    `<ellipse cx="-62" cy="-13" rx="7" ry="11" fill="${light}" transform="rotate(-28 -62 -13)"/>` +
    `<rect x="-30" y="-22" width="58" height="42" rx="10" fill="${g}"/>` +
    `<ellipse cx="-2" cy="-22" rx="27" ry="8" fill="${light}"/>` +
    `<ellipse cx="-2" cy="-22" rx="18" ry="5" fill="${dark}" opacity="0.75"/>` +
    `<path d="M-20 -6 L-20 12" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.45"/>` +
    `<circle cx="10" cy="2" r="3.4" fill="#ffe6f0"/><circle cx="16" cy="6" r="3.4" fill="#ffe6f0"/><circle cx="4" cy="6" r="3.4" fill="#ffe6f0"/><circle cx="10" cy="-4" r="3.4" fill="#ffe6f0"/><circle cx="10" cy="8" r="3.4" fill="#ffe6f0"/><circle cx="10" cy="2" r="3.2" fill="#ffd166"/>` +
    `</g>`
  );
}

function teacup(
  x: number,
  y: number,
  sc: number,
  body: string,
  tea: string,
  stripe: string,
  rot = 0,
): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(sc)})">` +
    `<ellipse cx="0" cy="12" rx="17" ry="4.6" fill="${body}"/>` +
    `<path d="M15 -2 C26 -2 26 9 13 7" fill="none" stroke="${body}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M-14 -7 C-12 11 12 11 14 -7 Z" fill="${body}"/>` +
    `<path d="M-11 2 C-4 6 4 6 11 2" fill="none" stroke="${stripe}" stroke-width="2.6" opacity="0.85"/>` +
    `<ellipse cx="0" cy="-7" rx="14" ry="4.4" fill="${body}"/>` +
    `<ellipse cx="0" cy="-7" rx="11" ry="3" fill="${tea}"/>` +
    `<ellipse cx="-4" cy="-7.6" rx="4" ry="1.2" fill="#fff" opacity="0.5"/>` +
    `</g>`
  );
}

function bookSVG(
  x: number,
  y: number,
  sc: number,
  rot: number,
  cover: string,
  accent = "#ffd166",
  pages = "#fff3d6",
): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    `<rect x="-14" y="-22" width="38" height="46" rx="4" fill="${pages}"/>` +
    `<rect x="-22" y="-25" width="37" height="50" rx="4" fill="${cover}"/>` +
    `<rect x="-22" y="-25" width="9" height="50" rx="3" fill="#000" opacity="0.22"/>` +
    `<rect x="-15" y="-20.6" width="24" height="3.4" rx="1.7" fill="${accent}" opacity="0.9"/>` +
    `<rect x="-15" y="17.2" width="24" height="3.4" rx="1.7" fill="${accent}" opacity="0.9"/>` +
    `<path d="M2 -8 L7 -1 L2 6 L-3 -1 Z" fill="${accent}"/>` +
    `<path d="M5 -25 L5 25" stroke="#fff" stroke-width="1.4" opacity="0.25"/>` +
    `</g>`
  );
}

function checkerFlag(
  x: number,
  y: number,
  w: number,
  h: number,
  rot: number,
  c1 = "#fff6ea",
  c2 = "#20183a",
  cols = 4,
  rows = 3,
): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  const cw = w / cols;
  const ch = h / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      g += `<rect x="${f(c * cw)}" y="${f(-h / 2 + r * ch)}" width="${f(cw + 0.4)}" height="${f(ch + 0.4)}" fill="${(r + c) % 2 ? c2 : c1}"/>`;
    }
  }
  return g + `</g>`;
}

function bunting(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  sag: number,
  colors: string[],
  n: number,
  stringColor = "#ffe6d0",
): string {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + sag;
  const q = (t: number): Pt => [
    (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1,
    (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1,
  ];
  let g = strokePath(`M${f(x0)} ${f(y0)} Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`, stringColor, 2.4, 'opacity="0.8"');
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const p = q(t);
    const p2 = q(Math.min(1, t + 0.01));
    const ang = (Math.atan2(p2[1] - p[1], p2[0] - p[0]) * 180) / Math.PI;
    const w = (Math.hypot(x1 - x0, y1 - y0) / n) * 0.4;
    g += `<path d="M${f(-w)} 0 L${f(w)} 0 L0 ${f(w * 1.75)} Z" fill="${colors[i % colors.length]}" transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(ang)})"/>`;
  }
  return g;
}

/* ================================================================== */
/* 85 — Rocket Garden                                                  */
/* ================================================================== */

export function card85(s: Scene): void {
  const sky = s.lin([
    [0, "#121c5c"],
    [0.28, "#3a46a8"],
    [0.52, "#8a5cc0"],
    [0.72, "#f0869c"],
    [0.88, "#ffcf94"],
    [1, "#ffe2ac"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(8501, 36, [0, 0, 600, 290], ["#fff6d8", "#ffe6b0", "#bfe0ff"], { rMax: 1.7, sparkle: 0.25, sparkleR: 5 }));

  // low warm sun
  s.add(
    s.halo(480, 474, 190, "#ffcf7a", 0.55, 0.4),
    s.halo(480, 474, 92, "#fff0c0", 0.85, 0.45),
    dot(480, 474, 44, s.radAt([[0, "#fffbe6"], [0.6, "#ffe08a"], [1, "#ffb45a"]], 468, 460, 58)),
  );
  // clouds tinted by sunset
  s.add(
    cloud(88, 190, 150, "#ffd4e2", 0.88),
    cloud(528, 148, 118, "#f6c0d8", 0.8),
    cloud(404, 250, 112, "#ffe4d6", 0.72),
    cloud(190, 306, 92, "#ffd0dc", 0.68),
    cloud(40, 350, 86, "#ffd8e2", 0.55),
  );

  // distant lavender hills
  s.add(ridge([[0, 566], [90, 520], [190, 548], [300, 514], [420, 546], [520, 516], [600, 538]], "#6a5aa8", 820, { opacity: 0.85 }));
  s.add(ridge([[0, 598], [120, 562], [250, 590], [380, 558], [500, 586], [600, 564]], s.lin([[0, "#3a6a9a"], [1, "#264a7c"]]), 820));

  // white picket fence
  let fence = `<rect x="-10" y="588" width="620" height="9" fill="#fff0e2" opacity="0.9"/><rect x="-10" y="620" width="620" height="9" fill="#ffe2d6" opacity="0.9"/>`;
  for (let x = -8; x <= 612; x += 27) {
    fence += `<path d="M${x} 652 L${x} 562 L${x + 9} 550 L${x + 18} 562 L${x + 18} 652 Z" fill="#fff6ea" opacity="0.95"/>`;
    fence += `<path d="M${x + 13} 562 L${x + 18} 562 L${x + 18} 652 L${x + 13} 652 Z" fill="#f0c8c0" opacity="0.45"/>`;
  }
  s.add(fence);

  // garden lawn
  s.add(ridge([[0, 642], [120, 618], [240, 634], [360, 616], [480, 632], [600, 612]], s.lin([[0, "#3a9a72"], [0.5, "#2a8060"], [1, "#185a4a"]]), 820));
  s.add(ridge([[0, 730], [140, 704], [300, 722], [440, 700], [600, 720]], s.lin([[0, "#2a8060"], [1, "#11443c"]]), 820));

  // distant trees
  s.add(
    roundTree(50, 636, 54, 34, "#3a2a4a", "#1f6a5c", "#3aa07e"),
    roundTree(556, 628, 62, 40, "#3a2a4a", "#1d6258", "#369a78"),
    roundTree(512, 634, 40, 26, "#3a2a4a", "#247062", "#44a888"),
  );

  // launchpad stone ring under the rocket
  s.add(
    ellipse(238, 668, 150, 30, "#4e5a82"),
    ellipse(238, 662, 150, 28, "#7a7aa8"),
    ellipse(238, 659, 128, 21, "#a8a0c8"),
    ellipse(238, 658, 108, 16, "#c8c0dc"),
    `<ellipse cx="238" cy="662" rx="150" ry="28" fill="none" stroke="#ffe08a" stroke-width="3" opacity="0.55"/>`,
  );
  for (const [lx, ly] of [[112, 662], [364, 660], [150, 684], [330, 684]] as const) {
    s.add(s.halo(lx, ly - 6, 18, "#ffe08a", 0.6, 0.4), dot(lx, ly - 6, 4, "#fff3c0"));
  }

  // giant stem + leaves growing the rocket like a flower
  s.add(
    `<path d="M238 592 C226 630 246 654 238 676" fill="none" stroke="#2a8a5c" stroke-width="18" stroke-linecap="round"/>`,
    `<path d="M238 596 C228 630 246 654 238 676" fill="none" stroke="#63c888" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`,
    leaf(236, 634, 86, -155, "#2f9a62", "#8ce8a8"),
    leaf(240, 650, 82, -25, "#2f9a62", "#8ce8a8"),
    // calyx sepals hugging the rocket base
    leaf(238, 592, 74, -148, "#3ab06e", "#9ff0b4"),
    leaf(238, 592, 74, -32, "#3ab06e", "#9ff0b4"),
    leaf(238, 590, 62, -122, "#48c07a"),
    leaf(238, 590, 62, -58, "#48c07a"),
    leaf(238, 592, 52, -90, "#2f9a62"),
  );

  // THE ROCKET (focal)
  s.add(s.halo(238, 430, 190, "#ffd8f0", 0.32, 0.42));
  s.add(rocket(s, 238, 452, 3.0, 0, "#f2f4ff", "#ff6b7a", "#2ec4b6", "#8fe8f0", { stripe: "#ff8a5c" }));
  // little round porthole door + gold star badge
  s.add(
    `<circle cx="238" cy="536" r="17" fill="#2a5a9a"/><circle cx="238" cy="536" r="12.5" fill="#7fe0e8"/><circle cx="238" cy="536" r="12.5" fill="none" stroke="#fff" stroke-width="2.4" opacity="0.65"/>`,
    star5(238, 318, 17, "#ffd166", 0.98),
    sparkle(160, 350, 9, "#fff6dc", 0.9),
    sparkle(326, 410, 8, "#fff6dc", 0.85),
  );

  // flower bed along the launchpad front
  s.add(
    ellipse(238, 688, 138, 20, "#3a2a4a", 'opacity="0.45"'),
    ellipse(238, 682, 134, 17, "#5a3a5e"),
    ellipse(238, 680, 116, 12, "#6e4a6e"),
  );
  // flowers left and right
  s.add(
    wildflower(78, 700, 122, 25, "#ffd166", "#8a4a2a", "#2a8a5c", 12, -10, 8),
    wildflower(128, 712, 84, 18, "#ff8fab", "#ffe08a", "#2a8a5c", 6, 8),
    wildflower(160, 726, 52, 14, "#a98aff", "#fff0b0", "#2a8a5c", 6, -4),
    wildflower(414, 716, 72, 16, "#ff9f6b", "#ffe08a", "#2a8a5c", 6, 6),
    wildflower(520, 720, 108, 24, "#ffd166", "#8a4a2a", "#2a8a5c", 12, 12, -6),
    wildflower(558, 746, 58, 15, "#ff8fab", "#ffe08a", "#2a8a5c", 6, -6),
    rose(44, 746, 36, 10, "#ff8fab", "#ffb3c6", "#ffe0ea"),
    roseSmall(574, 752, 28, -8, "#ffb3c6", "#ffd6e2", "#fff0f4"),
    roseSmall(356, 754, 24, 20, "#ffc857", "#ffe08a", "#fff4c8", "#a8701a"),
  );
  s.add(
    grassTuft(22, 760, 46, "#1a5a48"),
    grassTuft(96, 754, 40, "#1f6a52"),
    grassTuft(196, 748, 34, "#236f56"),
    grassTuft(300, 754, 38, "#1f6a52"),
    grassTuft(470, 758, 42, "#1a5a48"),
    grassTuft(588, 764, 40, "#1a5a48"),
    grassTuft(380, 742, 30, "#236f56"),
  );

  // child watering the rocket
  s.add(
    ellipse(458, 716, 62, 13, "#123a36", 'opacity="0.45"'),
    kid(460, 712, 2.05, { shirt: "#ffd166", skirt: "#ff8fab", hair: "#5a3524", hairStyle: 3, pose: 5 }),
  );
  // watering can tilted, pouring sparkly water
  s.add(wateringCan(s, 384, 652, 0.95, -52, "#2ec4b6", "#178a86", "#9ff0e4"));
  s.add(
    `<path d="M334 686 C316 700 296 690 278 676" fill="none" stroke="#bfeaff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M338 694 C318 710 298 702 286 690" fill="none" stroke="#8fe0ff" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M330 680 C314 686 298 684 282 672" fill="none" stroke="#e6f8ff" stroke-width="2.4" stroke-linecap="round" opacity="0.8" stroke-dasharray="1 9"/>`,
  );
  s.add(
    dot(316, 706, 4, "#8fe0ff", 0.9), dot(300, 716, 3.2, "#bfeaff", 0.85), dot(288, 704, 3, "#8fe0ff", 0.85), dot(276, 692, 3.6, "#e6f8ff", 0.9),
    sparkle(286, 676, 10, "#fff6dc", 0.95), sparkle(310, 692, 7, "#bfeaff", 0.9), sparkle(336, 712, 6, "#fff6dc", 0.85),
    sparkle(264, 654, 8, "#fff6dc", 0.9),
  );

  // butterflies & drifting pollen
  const butterfly = (x: number, y: number, sc: number, rot: number, c1: string, c2: string): string =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    `<ellipse cx="-8" cy="-4" rx="9" ry="12" fill="${c1}" transform="rotate(-24 -8 -4)"/><ellipse cx="8" cy="-4" rx="9" ry="12" fill="${c1}" transform="rotate(24 8 -4)"/>` +
    `<ellipse cx="-6" cy="8" rx="6" ry="8" fill="${c2}" transform="rotate(-16 -6 8)"/><ellipse cx="6" cy="8" rx="6" ry="8" fill="${c2}" transform="rotate(16 6 8)"/>` +
    `<path d="M0 -10 L0 12" stroke="#3a2a4a" stroke-width="2.4" stroke-linecap="round"/>` +
    `</g>`;
  s.add(
    butterfly(110, 500, 1.15, -14, "#ffe08a", "#ff9f6b"),
    butterfly(528, 420, 0.95, 18, "#ffb3d0", "#ff7aa8"),
    butterfly(360, 590, 0.8, -8, "#9ff0e4", "#5fd4e8"),
    dust(8502, 28, [80, 420], [540, 720], 120, ["#fff6dc", "#ffe08a", "#ffb3d0"], { rMax: 2.6, sparkle: 0.3, oMin: 0.3, oMax: 0.85 }),
  );
  s.vignette(0.3, "#160a3a");
}

/* ================================================================== */
/* 86 — The Ring Collector                                             */
/* ================================================================== */

export function card86(s: Scene): void {
  const bg = s.lin([
    [0, "#080830"],
    [0.32, "#1a1060"],
    [0.62, "#341a7c"],
    [0.85, "#4e2488"],
    [1, "#2a1258"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(430, 300, 300, "#ff7ab0", 0.26, 0.45));
  s.add(s.halo(80, 520, 260, "#5fd4e8", 0.2, 0.45));
  s.add(starfield(8601, 90, [0, 0, 600, 780], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc0e0"], { rMax: 2, sparkle: 0.22, sparkleR: 6 }));
  // drifting nebula wisps
  s.add(
    waveBand(210, 26, 320, s.lin([[0, "#7a4ac8", 0.3], [1, "#7a4ac8", 0]], 0, 0, 0, 1), 0.6, 820),
    waveBand(260, 20, 260, s.lin([[0, "#d860aa", 0.22], [1, "#d860aa", 0]], 0, 0, 0, 1), 2.2, 820),
  );

  // distant tiny worlds
  s.add(
    s.halo(72, 114, 44, "#7fe8ff", 0.4, 0.4),
    dot(72, 114, 20, s.radAt([[0, "#d6fbff"], [0.55, "#5fd4e8"], [1, "#2a5a9a"]], 66, 108, 26)),
    `<ellipse cx="72" cy="114" rx="34" ry="9" fill="none" stroke="#bfeaff" stroke-width="2.4" opacity="0.7" transform="rotate(-20 72 114)"/>`,
    dot(538, 136, 16, s.radAt([[0, "#ffe0b8"], [0.6, "#ff9f6b"], [1, "#b84a5a"]], 533, 131, 21)),
    `<ellipse cx="538" cy="136" rx="28" ry="7" fill="none" stroke="#ffd166" stroke-width="2.2" opacity="0.75" transform="rotate(18 538 136)"/>`,
  );

  // ladder leaning against the planet
  const L0: Pt = [76, 744];
  const L1: Pt = [294, 296];
  const dx = L1[0] - L0[0];
  const dy = L1[1] - L0[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const half = 20;
  let ladder = "";
  for (const side of [-1, 1]) {
    const ax = L0[0] + nx * half * side;
    const ay = L0[1] + ny * half * side;
    const bx = L1[0] + nx * half * side;
    const by = L1[1] + ny * half * side;
    ladder += `<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(bx)}" y2="${f(by)}" stroke="#a86a3e" stroke-width="10" stroke-linecap="round"/>`;
    ladder += `<line x1="${f(ax - 1.5)}" y1="${f(ay)}" x2="${f(bx - 1.5)}" y2="${f(by)}" stroke="#f0b06a" stroke-width="3" stroke-linecap="round" opacity="0.75"/>`;
  }
  for (let i = 1; i <= 12; i++) {
    const t = i / 13;
    const cx = L0[0] + dx * t;
    const cy = L0[1] + dy * t;
    ladder += `<line x1="${f(cx - nx * half)}" y1="${f(cy - ny * half)}" x2="${f(cx + nx * half)}" y2="${f(cy + ny * half)}" stroke="#d99452" stroke-width="7" stroke-linecap="round"/>`;
    ladder += `<line x1="${f(cx - nx * half + 1)}" y1="${f(cy - ny * half - 2)}" x2="${f(cx + nx * half + 1)}" y2="${f(cy + ny * half - 2)}" stroke="#ffd08a" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`;
  }
  s.add(ladder);

  // glowing rings looping the planet (back halves first)
  const rP: Pt = [366, 382];
  const ringDefs = [
    { rx: 210, ry: 56, rot: -17, color: "#ffb3c8", hl: "#fff0d0", w: 26 },
    { rx: 172, ry: 42, rot: 26, color: "#7fe8ff", hl: "#e6fcff", w: 11 },
    { rx: 150, ry: 36, rot: -52, color: "#ffd166", hl: "#fff6d0", w: 10 },
  ];
  for (const r of ringDefs) {
    s.add(`<ellipse cx="${rP[0]}" cy="${rP[1]}" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${r.color}" stroke-width="${r.w}" opacity="0.9" transform="rotate(${r.rot} ${rP[0]} ${rP[1]})"/>`);
    s.add(`<ellipse cx="${rP[0]}" cy="${rP[1]}" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${r.hl}" stroke-width="${Math.max(2, r.w * 0.24)}" opacity="0.75" transform="rotate(${r.rot} ${rP[0]} ${rP[1]})"/>`);
  }

  // SLEEPY PLANET
  s.add(s.halo(366, 382, 190, "#ffb0c8", 0.45, 0.42));
  const sphere = s.rad([[0, "#fff0d8"], [0.3, "#ffb6c2"], [0.66, "#e86a9a"], [0.9, "#9a3a86"], [1, "#5a2a7a"]], 0.36, 0.3, 0.82);
  const pclip = s.clipRaw(`<circle cx="366" cy="382" r="116"/>`);
  s.add(
    `<circle cx="366" cy="382" r="116" fill="${sphere}"/>`,
    `<g clip-path="${pclip}">` +
      `<path d="M240 348 C300 326 436 334 496 362 L496 388 C436 362 300 354 240 376 Z" fill="#ffe2c8" opacity="0.38"/>` +
      `<path d="M244 446 C310 470 430 466 492 436 L492 460 C430 490 310 494 244 470 Z" fill="#8a3a96" opacity="0.3"/>` +
      `<ellipse cx="322" cy="414" rx="18" ry="10" fill="#ff8a9a" opacity="0.45"/>` +
      `<ellipse cx="414" cy="414" rx="18" ry="10" fill="#ff8a9a" opacity="0.45"/>` +
      `<path d="M256 396 C290 420 300 456 330 486" fill="none" stroke="#ffe6d0" stroke-width="8" opacity="0.22" stroke-linecap="round"/>` +
      `</g>`,
  );
  // sleepy face
  s.add(
    happyEyes(366, 386, 32, 1.7, "#5a2452", 2.4),
    `<path d="M320 392 L310 396 M412 392 L422 396" stroke="#5a2452" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`,
    `<ellipse cx="366" cy="412" rx="6.5" ry="8.5" fill="#6a2458"/>`,
    `<ellipse cx="366" cy="416" rx="4" ry="4" fill="#ff8a9a" opacity="0.8"/>`,
    `<path d="M312 372 Q318 366 324 372 M408 372 Q414 366 420 372" fill="none" stroke="#ffe6d0" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`,
  );
  // nightcap
  s.add(
    `<path d="M314 310 C326 244 392 214 452 234 C436 268 398 268 372 286 C350 300 338 326 330 340 Z" fill="${s.lin([[0, "#8a6af0"], [0.6, "#5a3cc0"], [1, "#3a248a"]])}"/>`,
    `<path d="M316 312 C342 280 390 272 432 292" fill="none" stroke="#ffe6a8" stroke-width="13" stroke-linecap="round"/>`,
    `<path d="M316 312 C342 280 390 272 432 292" fill="none" stroke="#fff6d8" stroke-width="4" stroke-linecap="round" opacity="0.7" stroke-dasharray="2 12"/>`,
    star5(370, 268, 11, "#ffe08a", 0.95), star5(410, 246, 8, "#fff0c0", 0.9), star5(344, 288, 6, "#ffe08a", 0.85),
    dot(452, 234, 15, "#fff3d0"), dot(447, 228, 6, "#ffffff", 0.7),
  );

  // front arcs of rings across the planet
  for (const r of ringDefs) {
    s.add(strokePath(ringArc(rP[0], rP[1], r.rx, r.ry, r.rot, 186, 354), r.color, r.w, 'opacity="0.95"'));
    s.add(strokePath(ringArc(rP[0], rP[1], r.rx, r.ry, r.rot, 186, 354), r.hl, Math.max(2, r.w * 0.24), 'opacity="0.8"'));
  }
  // sleepy little stars orbiting
  s.add(
    star5(250, 452, 12, "#ffe08a", 0.95),
    star5(468, 330, 10, "#fff0c0", 0.9),
    sparkle(306, 248, 8, "#fff6dc", 0.9),
    sparkle(520, 300, 9, "#fff6dc", 0.85),
  );

  // little star collector on the ladder
  s.add(
    `<g transform="translate(204 470) scale(1.55)">` +
      // scarf tail
      `<path d="M-6 -40 C-26 -44 -34 -34 -44 -40 C-34 -28 -20 -30 -8 -32 Z" fill="#ff7a8a"/>` +
      // legs & boots on rung
      `<path d="M-8 -8 L-12 12 M6 -8 L8 12" stroke="#2a3a7a" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M-12 12 L-20 14 M8 12 L16 14" stroke="#3a2a5a" stroke-width="7" stroke-linecap="round"/>` +
      // body / overalls
      `<path d="M-15 -34 C-18 -18 -14 -6 0 -5 C14 -6 18 -18 15 -34 Z" fill="#2ec4b6"/>` +
      `<path d="M-10 -34 L-6 -22 M10 -34 L6 -22" stroke="#a8f0e8" stroke-width="3" stroke-linecap="round"/>` +
      // satchel of stars at hip
      `<path d="M-24 -22 C-34 -16 -34 -2 -24 2 C-14 0 -12 -14 -18 -22 Z" fill="#c98a4a"/>` +
      `<path d="M-28 -20 Q-24 -12 -18 -18" fill="none" stroke="#ffe08a" stroke-width="3" stroke-linecap="round"/>` +
      star5(-25, -24, 7, "#ffe08a", 0.98),
      // arms reaching up-right along pole
      `<path d="M8 -30 C18 -34 26 -40 30 -48" fill="none" stroke="#2ec4b6" stroke-width="7" stroke-linecap="round"/>` +
      `<circle cx="31" cy="-49" r="4.4" fill="#ffd7b5"/>`,
      // head
      `<circle cx="2" cy="-48" r="14.5" fill="#ffd7b5"/>` +
      `<path d="M-13 -50 C-12 -66 16 -68 17 -52 C10 -58 -4 -58 -13 -50 Z" fill="#5a3524"/>` +
      // teal cap with visor
      `<path d="M-12 -56 C-8 -70 14 -70 18 -56 Z" fill="#2ec4b6"/>` +
      `<path d="M4 -58 C18 -58 28 -54 30 -49 C22 -49 12 -50 4 -52 Z" fill="#1a9a90"/>` +
      dot(6, -60, 3.4, "#ffe08a"),
      // face looking right
      openEyes(7, -47, 4.6, 0.95),
      `<path d="M5 -40 Q9 -36.4 13 -40" fill="none" stroke="#b5554a" stroke-width="1.8" stroke-linecap="round"/>`,
      `<circle cx="1" cy="-43" r="2.4" fill="#ff8a8a" opacity="0.6"/>`,
      `</g>`,
  );
  // long net pole reaching up-left
  s.add(
    strokePath("M250 398 L104 200", "#c98a4a", 5.5),
    strokePath("M250 398 L104 200", "#ffd08a", 1.8, 'opacity="0.6"'),
    `<ellipse cx="92" cy="182" rx="48" ry="37" fill="#bfe8ff" opacity="0.16" transform="rotate(-32 92 182)"/>`,
    `<ellipse cx="92" cy="182" rx="48" ry="37" fill="none" stroke="#ffd166" stroke-width="5.5" transform="rotate(-32 92 182)"/>`,
    `<ellipse cx="92" cy="182" rx="48" ry="37" fill="none" stroke="#fff6d8" stroke-width="1.8" opacity="0.7" transform="rotate(-32 92 182)"/>`,
  );
  // net mesh & catch
  s.add(
    `<g transform="rotate(-32 92 182)" opacity="0.55">` +
      `<path d="M56 168 Q92 186 128 168 M58 194 Q92 176 126 194 M72 152 Q92 182 80 216 M96 148 Q92 182 112 214" fill="none" stroke="#d6f4ff" stroke-width="1.8"/>` +
      `</g>`,
    s.halo(92, 182, 46, "#ffe08a", 0.5, 0.4),
    star5(76, 168, 13, "#ffe08a", 0.99),
    star5(108, 180, 10, "#fff0c0", 0.97),
    star5(88, 202, 9, "#ffd166", 0.95),
    sparkle(122, 154, 8, "#fff6dc", 0.95),
    sparkle(60, 198, 7, "#fff6dc", 0.9),
    sparkle(136, 208, 6, "#bfe0ff", 0.9),
  );
  // loose stars being swept in
  s.add(
    star5(150, 250, 9, "#fff0c0", 0.92), star5(42, 152, 8, "#ffe08a", 0.9),
    sparkle(172, 300, 7, "#fff6dc", 0.85), sparkle(34, 260, 6, "#bfe0ff", 0.85),
  );

  // collected glowing rings hanging on the ladder rungs
  for (const [hx, hy, rot] of [[122, 606, -22], [86, 690, 14], [162, 540, 20]] as const) {
    s.add(
      s.halo(hx, hy, 24, "#7fe8ff", 0.45, 0.4),
      `<ellipse cx="${hx}" cy="${hy}" rx="18" ry="9" fill="none" stroke="#7fe8ff" stroke-width="4.5" transform="rotate(${rot} ${hx} ${hy})"/>`,
    );
  }

  // floating basket/rock at lower right with ring collection
  s.add(
    ellipse(492, 738, 86, 30, "#2a1a5c"),
    ellipse(492, 728, 84, 26, "#4a2a86"),
    ellipse(486, 722, 66, 18, "#6a3aa8"),
    `<path d="M452 706 L520 706 L510 740 L462 740 Z" fill="#c98a4a"/>`,
    `<path d="M456 716 L516 716 M460 726 L512 726" stroke="#8a5a2a" stroke-width="2.4" opacity="0.6"/>`,
    `<path d="M456 708 C470 678 504 678 518 708" fill="none" stroke="#e8b06a" stroke-width="5" stroke-linecap="round"/>`,
    `<ellipse cx="472" cy="700" rx="14" ry="7" fill="none" stroke="#ffb3c8" stroke-width="4" transform="rotate(-20 472 700)"/>`,
    `<ellipse cx="496" cy="694" rx="13" ry="6" fill="none" stroke="#ffd166" stroke-width="4" transform="rotate(18 496 694)"/>`,
    star5(486, 700, 9, "#ffe08a", 0.95),
  );
  s.add(cloudBank(796, 12, 260, "#150a3a", 0.4, 820, 0.9));
  s.add(dust(8602, 26, [40, 200], [540, 700], 180, ["#ffe6a8", "#ffb3c8", "#9ff0ff"], { rMax: 2.4, sparkle: 0.3, oMin: 0.25, oMax: 0.8 }));
  s.vignette(0.42, "#05041c");
}

/* ================================================================== */
/* 87 — Moon Picnic                                                    */
/* ================================================================== */

export function card87(s: Scene): void {
  const bg = s.lin([
    [0, "#07122e"],
    [0.3, "#0e2c58"],
    [0.58, "#184e78"],
    [0.8, "#2a7a92"],
    [1, "#123a5c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 560, 360, "#ffd88a", 0.28, 0.42));
  s.add(starfield(8701, 95, [0, 0, 600, 560], ["#fff6d8", "#ffe6b0", "#bfe0ff"], { rMax: 2, sparkle: 0.24, sparkleR: 6 }));

  // far blue planet (like home) upper-left
  s.add(
    s.halo(112, 168, 90, "#5fd4e8", 0.32, 0.4),
    dot(112, 168, 44, s.radAt([[0, "#bff4ff"], [0.45, "#4aa4e8"], [0.8, "#2a5ab0"], [1, "#142a6a"]], 96, 150, 62)),
    `<path d="M76 160 C92 148 108 168 128 156 C140 150 150 154 156 160 C140 168 120 164 106 172 C92 178 82 172 76 160 Z" fill="#7fe0a8" opacity="0.75"/>`,
    `<path d="M86 190 C102 182 118 194 140 184 C150 180 154 182 156 186 C136 200 106 202 86 190 Z" fill="#ffd8e8" opacity="0.42"/>`,
    `<path d="M84 128 C100 116 124 120 138 132" fill="none" stroke="#d6f6ff" stroke-width="3" opacity="0.5" stroke-linecap="round"/>`,
  );
  // tiny ringed planet upper-right
  s.add(
    dot(516, 112, 20, s.radAt([[0, "#ffe6c8"], [0.6, "#ff9fb0"], [1, "#8a3a8a"]], 510, 106, 27)),
    `<ellipse cx="516" cy="112" rx="36" ry="9" fill="none" stroke="#ffe08a" stroke-width="3" opacity="0.85" transform="rotate(-18 516 112)"/>`,
    star5(460, 210, 8, "#fff0c0", 0.9),
    star5(70, 300, 9, "#ffe08a", 0.85),
    sparkle(548, 268, 8, "#fff6dc", 0.9),
  );
  // shooting star
  s.add(
    strokePath("M420 74 C440 66 456 62 474 52", "#fff6dc", 3, 'opacity="0.8"'),
    star5(476, 50, 11, "#fff6dc", 0.98),
    s.halo(476, 50, 24, "#ffe6a0", 0.5, 0.4),
  );

  // drifting clouds
  s.add(
    cloud(84, 420, 150, "#3a78a0", 0.5),
    cloud(532, 388, 130, "#3a78a0", 0.45),
    cloud(470, 486, 110, "#5aa4bc", 0.38),
    cloud(120, 520, 100, "#5aa4bc", 0.32),
  );

  // BIG CRESCENT MOON cradle
  const moonFill = s.linAt([[0, "#fff6d0"], [0.4, "#ffe08a"], [0.75, "#f6b85a"], [1, "#d8883a"]], 80, 480, 520, 740);
  s.add(s.halo(300, 590, 300, "#ffd27a", 0.5, 0.42));
  s.add(crescent(300, 505, 226, moonFill, -90));
  // moon surface details
  s.add(
    ellipse(112, 566, 20, 26, "#e8a24a", 'opacity="0.55" transform="rotate(18 112 566)"'),
    ellipse(486, 592, 18, 23, "#e8a24a", 'opacity="0.5" transform="rotate(-20 486 592)"'),
    ellipse(92, 540, 9, 12, "#f0b65a", 'opacity="0.6"'),
    ellipse(508, 554, 8, 11, "#f0b65a", 'opacity="0.55"'),
    ellipse(300, 712, 34, 14, "#e09a44", 'opacity="0.4"'),
    `<path d="M96 512 C96 574 150 650 236 682" fill="none" stroke="#fff6d0" stroke-width="5" opacity="0.4" stroke-linecap="round"/>`,
    `<path d="M504 512 C504 580 448 656 366 686" fill="none" stroke="#c87a32" stroke-width="5" opacity="0.35" stroke-linecap="round"/>`,
  );

  // checkered picnic blanket in the moon bowl
  const blanketD = "M154 646 C200 610 390 606 444 642 L428 676 C356 700 246 700 172 674 Z";
  const bclip = s.clipRaw(`<path d="${blanketD}"/>`);
  let checks = "";
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 9; c++) {
      const x = 152 + c * 34 + (r % 2 ? 8 : 0);
      const y = 612 + r * 18;
      if ((r + c) % 2 === 0) checks += `<rect x="${x}" y="${y}" width="36" height="20" fill="#e8506a" opacity="0.9" transform="rotate(-2 ${x} ${y})"/>`;
    }
  }
  s.add(
    `<path d="${blanketD}" fill="#fff1d6"/>`,
    `<g clip-path="${bclip}">${checks}<ellipse cx="300" cy="660" rx="150" ry="40" fill="#ffd0a8" opacity="0.2"/></g>`,
    `<path d="${blanketD}" fill="none" stroke="#ffe6c0" stroke-width="4" opacity="0.8"/>`,
    // fringe
    `<path d="M172 674 L164 688 M188 680 L182 694 M206 686 L202 700 M300 692 L300 706 M372 688 L376 702 M404 680 L410 694 M428 672 L435 686" stroke="#ffe6c0" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>`,
  );

  // lantern on the left moon horn
  s.add(
    s.halo(126, 566, 62, "#ffd166", 0.7, 0.4),
    `<path d="M126 600 L126 584" stroke="#a86a3a" stroke-width="4"/>`,
    `<path d="M108 552 L144 552 L152 586 L100 586 Z" fill="${s.lin([[0, "#fff3b0"], [0.5, "#ffd166"], [1, "#ff9a3c"]])}"/>`,
    `<path d="M108 552 L144 552 L148 562 L104 562 Z" fill="#c98a4a"/>`,
    `<path d="M100 586 L152 586" stroke="#c98a4a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M112 548 C114 528 138 528 140 548" fill="none" stroke="#c98a4a" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M126 566 C120 578 122 584 126 588 C130 584 132 578 126 566 Z" fill="#fffbe6"/>`,
  );

  // Bear friend (left) with sandwich
  s.add(
    `<g transform="translate(226 636) scale(1.08)">` +
      `<ellipse cx="0" cy="2" rx="36" ry="8" fill="#1a2a4a" opacity="0.35"/>` +
      // legs/feet
      `<ellipse cx="-22" cy="-4" rx="15" ry="9" fill="#8a5a36"/><ellipse cx="22" cy="-4" rx="15" ry="9" fill="#8a5a36"/>` +
      `<ellipse cx="-24" cy="-5" rx="8" ry="5" fill="#d9a878"/><ellipse cx="24" cy="-5" rx="8" ry="5" fill="#d9a878"/>` +
      // body (yellow sweater)
      `<path d="M-29 -4 C-34 -32 -22 -50 0 -50 C22 -50 34 -32 29 -4 Z" fill="#ffd166"/>` +
      `<path d="M-27 -8 L27 -8" stroke="#e8a03a" stroke-width="5" opacity="0.7"/>` +
      // arms
      `<path d="M-26 -38 C-38 -32 -40 -20 -32 -12" fill="none" stroke="#ffd166" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="-32" cy="-10" r="7" fill="#a86a3e"/>` +
      `<path d="M26 -38 C36 -34 42 -26 40 -16" fill="none" stroke="#ffd166" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="40" cy="-14" r="7" fill="#a86a3e"/>` +
      // sandwich in left hand
      `<g transform="rotate(-18 -40 -22)">` +
      `<path d="M-50 -32 L-22 -32 L-26 -24 L-46 -24 Z" fill="#f6d8a0"/>` +
      `<path d="M-46 -24 L-26 -24 L-24 -18 L-48 -18 Z" fill="#7fd48a"/>` +
      `<path d="M-48 -18 L-24 -18 L-28 -11 L-44 -11 Z" fill="#ffb36a"/>` +
      `<path d="M-44 -11 L-28 -11 L-30 -6 L-42 -6 Z" fill="#f6d8a0"/>` +
      `</g>` +
      // head
      `<circle cx="-19" cy="-70" r="11" fill="#a86a3e"/><circle cx="19" cy="-70" r="11" fill="#a86a3e"/>` +
      `<circle cx="-19" cy="-70" r="6" fill="#ffb6a0"/><circle cx="19" cy="-70" r="6" fill="#ffb6a0"/>` +
      `<circle cx="0" cy="-60" r="25" fill="#b87844"/>` +
      `<ellipse cx="0" cy="-52" rx="13" ry="10" fill="#f2d2a8"/>` +
      `<ellipse cx="0" cy="-57" rx="5" ry="3.6" fill="#4a2a1a"/>` +
      happyEyes(0, -66, 10, 1.05, "#3a2218", 2.1) +
      `<path d="M-4 -50 Q0 -45 4 -50" fill="none" stroke="#7a3a2a" stroke-width="2.2" stroke-linecap="round"/>` +
      `<circle cx="-16" cy="-60" r="4" fill="#ff8a8a" opacity="0.55"/><circle cx="16" cy="-60" r="4" fill="#ff8a8a" opacity="0.55"/>` +
      `</g>`,
  );

  // Bunny friend (right) with teacup
  s.add(
    `<g transform="translate(394 632) scale(1.06)">` +
      `<ellipse cx="0" cy="2" rx="34" ry="8" fill="#1a2a4a" opacity="0.35"/>` +
      // feet
      `<ellipse cx="-18" cy="-3" rx="14" ry="8" fill="#f6f0fa"/><ellipse cx="20" cy="-3" rx="14" ry="8" fill="#f6f0fa"/>` +
      // dress
      `<path d="M-22 -42 C-28 -26 -32 -8 -32 -4 C-14 2 14 2 32 -4 C32 -8 28 -26 22 -42 Z" fill="#ff8fab"/>` +
      `<path d="M-28 -12 C-12 -6 12 -6 28 -12" fill="none" stroke="#fff0f4" stroke-width="4" opacity="0.8"/>` +
      `<circle cx="-12" cy="-28" r="3.4" fill="#fff0f4" opacity="0.8"/><circle cx="6" cy="-34" r="3.4" fill="#fff0f4" opacity="0.8"/><circle cx="18" cy="-22" r="3.4" fill="#fff0f4" opacity="0.8"/>` +
      // arms
      `<path d="M-23 -34 C-34 -28 -36 -18 -28 -10" fill="none" stroke="#f6f0fa" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M23 -34 C34 -30 40 -22 36 -12" fill="none" stroke="#f6f0fa" stroke-width="10" stroke-linecap="round"/>` +
      // ears
      `<ellipse cx="-12" cy="-98" rx="10" ry="26" fill="#f6f0fa" transform="rotate(-10 -12 -98)"/>` +
      `<ellipse cx="12" cy="-98" rx="10" ry="26" fill="#f6f0fa" transform="rotate(12 12 -98)"/>` +
      `<ellipse cx="-12" cy="-98" rx="5" ry="17" fill="#ffb3c8" transform="rotate(-10 -12 -98)"/>` +
      `<ellipse cx="12" cy="-98" rx="5" ry="17" fill="#ffb3c8" transform="rotate(12 12 -98)"/>` +
      // head
      `<circle cx="0" cy="-64" r="24" fill="#f8f2fc"/>` +
      happyEyes(0, -68, 9.5, 1, "#3a2a4a", 2) +
      `<ellipse cx="0" cy="-60" rx="4" ry="3" fill="#ff8fab"/>` +
      `<path d="M-4 -56 Q0 -51 4 -56" fill="none" stroke="#b5556a" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="-15" cy="-62" r="4" fill="#ff9ab0" opacity="0.55"/><circle cx="15" cy="-62" r="4" fill="#ff9ab0" opacity="0.55"/>` +
      // teacup in right hand
      teacup(40, -16, 0.58, "#fff6ea", "#e8724a", "#5fd4e8", 0) +
      `<path d="M36 -28 C36 -34 42 -34 42 -28 M42 -30 C44 -38 50 -36 48 -28" fill="none" stroke="#fff6ea" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
  );

  // picnic basket center-front
  s.add(
    ellipse(302, 666, 62, 12, "#3a2a3a", 'opacity="0.3"'),
    // basket body
    `<path d="M252 630 C252 626 352 626 352 630 L342 672 C322 680 282 680 262 672 Z" fill="#d99452"/>`,
    `<path d="M252 630 C280 638 324 638 352 630 L351 640 C324 648 280 648 253 640 Z" fill="#b8743a"/>`,
    `<path d="M262 648 L342 648 M266 658 L338 658 M270 668 L334 668" stroke="#a86a36" stroke-width="3" opacity="0.7"/>`,
    `<path d="M272 632 L276 672 M288 634 L290 675 M302 634 L302 676 M316 634 L314 675 M332 632 L328 672" stroke="#a86a36" stroke-width="3" opacity="0.55"/>`,
    // cloth
    `<path d="M248 628 C266 618 290 626 302 620 C318 626 338 618 356 628 C346 640 332 634 320 642 C306 634 292 642 280 634 C266 642 256 634 248 628 Z" fill="#e8506a"/>`,
    `<path d="M270 626 L282 632 M300 624 L312 632 M330 624 L338 630" stroke="#fff0d8" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`,
    // handle
    `<path d="M268 630 C270 586 334 586 338 630" fill="none" stroke="#c98a4a" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M270 628 C274 592 330 592 336 628" fill="none" stroke="#ffd08a" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>`,
    // baguette poking out
    `<path d="M322 628 L342 584 C347 575 358 580 353 590 L336 634 Z" fill="#f0b65a"/>`,
    `<path d="M332 612 L340 616 M338 600 L346 604" stroke="#a86a2a" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
    // tiny plate of berries front
    `<ellipse cx="286" cy="656" rx="22" ry="7" fill="#fff6ea"/>`,
    `<circle cx="278" cy="651" r="5.4" fill="#e8506a"/><circle cx="290" cy="649" r="5.8" fill="#8a5ac8"/><circle cx="284" cy="655" r="5" fill="#ff8fab"/>`,
    `<circle cx="296" cy="655" r="4.4" fill="#e8506a"/>`,
  );

  // small star-lantern flower between
  s.add(
    star5(144, 644, 10, "#ffe08a", 0.95),
    sparkle(454, 606, 9, "#fff6dc", 0.9),
    sparkle(64, 470, 7, "#fff6dc", 0.85),
    sparkle(548, 470, 7, "#fff6dc", 0.85),
  );
  // foreground cloud bank
  s.add(cloudBank(778, 14, 300, "#0e2a50", 0.5, 820, 0.96));
  s.add(cloudBank(796, 12, 220, "#15406a", 2.2, 820, 0.9));
  s.add(dust(8702, 24, [60, 480], [540, 720], 140, ["#ffe6a8", "#fff6dc", "#bfe0ff"], { rMax: 2.4, sparkle: 0.32, oMin: 0.3, oMax: 0.85 }));
  s.vignette(0.4, "#040a20");
}

/* ================================================================== */
/* 88 — The Comet Postman                                              */
/* ================================================================== */

export function card88(s: Scene): void {
  const bg = s.lin([
    [0, "#090728"],
    [0.32, "#1e0f56"],
    [0.62, "#48186c"],
    [0.84, "#7a2470"],
    [1, "#301058"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(500, 160, 320, "#ff6aa8", 0.3, 0.45));
  s.add(s.halo(100, 640, 280, "#3ad8d0", 0.22, 0.45));
  s.add(starfield(8801, 100, [0, 0, 600, 800], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc4e0"], { rMax: 2, sparkle: 0.24, sparkleR: 6 }));
  // distant planets
  s.add(
    s.halo(88, 146, 70, "#8f8aff", 0.35, 0.4),
    dot(88, 146, 30, s.radAt([[0, "#dcd6ff"], [0.5, "#8f8aff"], [1, "#3a2a8a"]], 78, 136, 40)),
    `<ellipse cx="88" cy="146" rx="52" ry="13" fill="none" stroke="#ffd166" stroke-width="4" opacity="0.85" transform="rotate(-18 88 146)"/>`,
    `<ellipse cx="88" cy="146" rx="44" ry="10" fill="none" stroke="#ffe6a8" stroke-width="1.8" opacity="0.7" transform="rotate(-18 88 146)"/>`,
    dot(540, 150, 15, s.radAt([[0, "#ffe0c0"], [0.6, "#ff9a7a"], [1, "#8a3a6a"]], 535, 145, 20)),
    sparkle(240, 110, 9, "#fff6dc", 0.9),
    sparkle(560, 330, 8, "#ffe6a8", 0.85),
  );

  // COMET TAIL streamers sweeping to the upper right
  const tail1 = s.linAt(
    [[0, "#fffbe6", 0.96], [0.24, "#ffe08a", 0.86], [0.55, "#ff8a8a", 0.55], [0.82, "#c85aff", 0.22], [1, "#7a4aff", 0]],
    212,
    482,
    600,
    70,
  );
  const tail2 = s.linAt(
    [[0, "#d6fff8", 0.78], [0.42, "#5fd4e8", 0.42], [1, "#3a8aff", 0]],
    220,
    510,
    590,
    250,
  );
  const tail3 = s.linAt(
    [[0, "#ffe6a8", 0.8], [0.45, "#ff8a5a", 0.5], [1, "#ff5aa0", 0]],
    200,
    450,
    480,
    40,
  );
  s.add(
    `<path d="M140 460 C204 344 320 212 486 46 C510 24 540 34 530 60 C396 214 282 344 186 468 Z" fill="${tail3}"/>`,
    `<path d="M180 534 C300 478 462 358 610 236 L610 312 C476 414 346 512 232 564 Z" fill="${tail2}"/>`,
    `<path d="M156 458 C234 354 370 212 578 36 C600 18 626 34 612 58 C482 206 340 380 228 520 C204 492 184 474 156 458 Z" fill="${tail1}"/>`,
    `<path d="M166 466 C246 372 400 222 596 56" fill="none" stroke="#fff8dc" stroke-width="10" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M196 522 C306 456 456 338 600 220" fill="none" stroke="#c6fbff" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M170 440 C268 326 400 194 528 56" fill="none" stroke="#fff0b8" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`,
  );
  // sparkles & stars inside tail
  s.add(
    dust(8802, 70, [230, 470], [590, 130], 90, ["#fff6d8", "#ffe08a", "#ffb3d0", "#9ff0ff"], { rMax: 3, sparkle: 0.34, oMin: 0.35, oMax: 0.95 }),
    star5(556, 142, 13, "#fff6d8", 0.95),
    star5(486, 208, 10, "#ffe08a", 0.92),
    star5(410, 262, 9, "#fff0c0", 0.9),
    star5(548, 250, 8, "#fff6dc", 0.85),
    sparkle(522, 110, 12, "#fffbe6", 0.95),
    sparkle(452, 180, 9, "#ffe6a8", 0.9),
  );

  // glowing letters streaming in the tail and ahead
  const glows = [
    [508, 150, 44, -18, "#fff3d6", "#ff7a8a", "#ff5a7a"],
    [430, 228, 36, 22, "#fff6e0", "#7a9af0", "#5fd4e8"],
    [352, 300, 32, -14, "#fff3d6", "#ff9a5a", "#ffd166"],
    [300, 372, 28, 26, "#fff6e0", "#e86a9a", "#ff8fab"],
    [548, 234, 32, 14, "#fff3d6", "#5fd4e8", "#ffd166"],
    [468, 330, 24, -22, "#fff6e0", "#c85aff", "#ffd166"],
    [120, 300, 38, -16, "#fff3d6", "#ff7a8a", "#ff5a7a"],
    [66, 420, 32, 18, "#fff6e0", "#5fd4e8", "#ffd166"],
    [152, 214, 30, 10, "#fff3d6", "#ffb347", "#ff7a8a"],
  ] as const;
  for (const [ex, ey, ew, er, ef, el, es] of glows) {
    s.add(
      s.halo(ex, ey, ew * 1.15, "#ffe6a0", 0.42, 0.4),
      envelope(ex, ey, ew, ef, el, er, es),
    );
  }

  // COMET HEAD
  s.add(
    s.halo(182, 506, 190, "#ffd166", 0.55, 0.4),
    s.halo(182, 506, 102, "#fff3d0", 0.85, 0.45),
    dot(182, 506, 64, s.radAt([[0, "#ffffff"], [0.38, "#fff0b8"], [0.76, "#ffb347"], [1, "#ff6a5a"]], 160, 482, 84)),
    `<path d="M132 492 C152 456 202 448 232 472" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" opacity="0.7"/>`,
    `<circle cx="212" cy="534" r="12" fill="#ff9a4a" opacity="0.35"/><circle cx="158" cy="542" r="9" fill="#ff9a4a" opacity="0.35"/><circle cx="200" cy="474" r="8" fill="#fff" opacity="0.55"/>`,
    sparkle(130, 544, 13, "#fffbe6", 0.95),
    sparkle(252, 558, 9, "#fff6dc", 0.9),
    sparkle(122, 458, 8, "#ffe6a8", 0.9),
  );

  // POSTMAN riding the comet
  s.add(
    `<g transform="translate(246 430) scale(1.44)">` +
      // saddle cloth on comet
      `<path d="M-34 34 C-22 26 8 26 22 36 C10 46 -24 46 -34 34 Z" fill="#2a8a9a"/>` +
      `<path d="M-26 36 C-14 31 4 31 14 36" fill="none" stroke="#ffe08a" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>` +
      // mailbag behind (overflowing)
      `<g transform="translate(30 -14) rotate(10)">` +
      `<path d="M-24 -18 C-28 6 -22 24 2 26 C26 24 30 6 24 -18 Z" fill="#d99452"/>` +
      `<path d="M-24 -18 C-12 -8 14 -8 24 -18 C18 -26 -18 -26 -24 -18 Z" fill="#b06e36"/>` +
      `<path d="M-12 -22 L0 -34 L12 -22" fill="none" stroke="#e8b06a" stroke-width="5" stroke-linecap="round"/>` +
      `<g transform="rotate(-18 -8 -30)"><rect x="-14" y="-24" width="22" height="15" rx="2" fill="#fff6e0"/><path d="M-14 -22 L-3 -15 L8 -22" fill="none" stroke="#ff9a7a" stroke-width="2"/></g>` +
      `<g transform="rotate(16 8 -34)"><rect x="-2" y="-26" width="22" height="15" rx="2" fill="#fff0d0"/><path d="M-2 -24 L9 -17 L20 -24" fill="none" stroke="#7a9af0" stroke-width="2"/></g>` +
      star5(-10, -38, 7, "#ffe08a", 0.98) +
      sparkle(16, -42, 6, "#fff6dc", 0.95) +
      `</g>` +
      // legs dangling on the left side, boots
      `<path d="M-10 2 C-24 8 -34 14 -40 24" fill="none" stroke="#2a3a8a" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M-40 22 L-52 28 C-56 32 -52 38 -46 34 L-36 30 Z" fill="#5a3a2a"/>` +
      `<path d="M2 4 C-10 14 -18 22 -24 32" fill="none" stroke="#33449a" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M-24 30 L-36 38 C-40 42 -36 48 -30 44 L-20 38 Z" fill="#5a3a2a"/>` +
      // coat body leaning forward
      `<path d="M-20 -34 C-26 -22 -22 2 -8 8 C10 10 20 -4 16 -22 C12 -36 0 -42 -20 -34 Z" fill="#3f6fe0"/>` +
      `<path d="M-20 -34 C-10 -26 6 -24 16 -22" fill="none" stroke="#ffe08a" stroke-width="4" opacity="0.9"/>` +
      `<path d="M-8 -6 L12 -12" stroke="#2a4ab0" stroke-width="6" opacity="0.6"/>` +
      `<rect x="-2" y="-12" width="10" height="8" rx="2" fill="#ffe08a"/>` +
      // strap across chest
      `<path d="M-14 -32 C0 -18 14 -10 26 -6" fill="none" stroke="#b8743a" stroke-width="6" stroke-linecap="round"/>` +
      // outstretched arm delivering letter
      `<path d="M-14 -24 C-30 -28 -42 -32 -54 -40" fill="none" stroke="#3f6fe0" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="-56" cy="-42" r="6" fill="#ffd7b5"/>` +
      `<g transform="translate(-72 -50) rotate(-14)"><rect x="-16" y="-11" width="32" height="22" rx="3" fill="#fff6e0" stroke="#ffd166" stroke-width="2"/><path d="M-16 -10 L0 2 L16 -10" fill="none" stroke="#ff7a8a" stroke-width="2.6" stroke-linejoin="round"/><circle cx="0" cy="2" r="4" fill="#ff5a7a"/></g>` +
      // head
      `<circle cx="-4" cy="-52" r="17" fill="#ffd7b5"/>` +
      `<circle cx="-18" cy="-46" r="3.4" fill="#ff8a8a" opacity="0.6"/>` +
      // hair & ear
      `<path d="M-16 -56 C-14 -68 2 -72 10 -62 C2 -66 -8 -64 -14 -54 Z" fill="#6a3a2a"/>` +
      `<circle cx="10" cy="-50" r="5" fill="#ffd7b5"/>` +
      // postal cap
      `<path d="M-18 -66 C-14 -82 14 -82 20 -66 Z" fill="#2a4aa8"/>` +
      `<path d="M-4 -68 C-18 -68 -32 -64 -36 -58 C-24 -58 -12 -58 -2 -60 Z" fill="#1f388a"/>` +
      `<rect x="-18" y="-68" width="40" height="6" rx="3" fill="#ffd166"/>` +
      `<circle cx="2" cy="-78" r="4" fill="#ffe08a"/>` +
      // face looking left-forward
      happyEyes(-8, -53, 6, 0.9, "#3a2218", 2) +
      `<path d="M-13 -44 Q-8 -40 -3 -44" fill="none" stroke="#a84a3a" stroke-width="2" stroke-linecap="round"/>` +
      `</g>`,
  );
  // extra glow in postman's hand letter
  s.add(s.halo(130, 392, 40, "#ffe08a", 0.55, 0.4));

  // lower foreground drifting letters & stars
  s.add(
    s.halo(96, 650, 60, "#ff7ab0", 0.25, 0.4),
    envelope(460, 634, 54, "#fff3d6", "#7a9af0", 14, "#ff5a7a"),
    envelope(518, 700, 38, "#fff6e0", "#ff9a5a", -12, "#ffd166"),
    star5(398, 700, 12, "#ffe08a", 0.92),
    sparkle(80, 572, 9, "#fff6dc", 0.9),
    sparkle(320, 730, 8, "#bfe0ff", 0.85),
    sparkle(556, 560, 8, "#fff6dc", 0.9),
  );
  s.add(cloudBank(790, 14, 300, "#200e4e", 1.2, 820, 0.85));
  s.add(dust(8803, 30, [60, 520], [540, 760], 120, ["#ffe6a8", "#ffb3d0", "#9ff0ff"], { rMax: 2.6, sparkle: 0.32, oMin: 0.3, oMax: 0.85 }));
  s.vignette(0.4, "#080420");
}

/* ================================================================== */
/* 89 — Planet Parade                                                  */
/* ================================================================== */

export function card89(s: Scene): void {
  const bg = s.lin([
    [0, "#180a48"],
    [0.28, "#421278"],
    [0.56, "#861c86"],
    [0.78, "#d43a7e"],
    [1, "#ff8e6e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 640, 380, "#ffb06a", 0.35, 0.42));
  s.add(s.halo(500, 220, 260, "#ff5aa0", 0.28, 0.42));
  s.add(s.halo(90, 240, 220, "#5fd4e8", 0.2, 0.42));
  s.add(starfield(8901, 60, [0, 0, 600, 420], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffd0e8"], { rMax: 1.9, sparkle: 0.26, sparkleR: 6 }));

  // string of bunting flags across the top
  const partyCols = ["#ffd166", "#ff6b8a", "#5fd4e8", "#b388ff", "#ff9f6b", "#8ff0b4"];
  s.add(
    bunting(-10, 56, 320, 96, 42, partyCols, 8),
    bunting(280, 92, 610, 50, 46, partyCols.slice().reverse(), 8),
  );

  // glowing star-dust parade road
  s.add(
    waveBand(690, 26, 420, s.lin([[0, "#ffc0d0", 0.85], [0.5, "#d06ab0", 0.7], [1, "#5a2a9a", 0.25]]), 0.4, 820),
    waveBand(706, 22, 360, s.lin([[0, "#ffe6a0", 0.9], [1, "#ff8a8a", 0.55]]), 1.6, 820, { opacity: 0.85 }),
    strokePath("M-20 676 C120 640 260 664 420 656 C500 652 560 662 620 672", "#fff6dc", 4, 'opacity="0.75" stroke-dasharray="2 16"'),
  );
  s.add(scatter(8902, 46, [0, 560, 600, 790], ["#fff6d8", "#ffd166", "#ffb3d0", "#9ff0ff"], 1.4, 3.6, 0.4, 0.9));

  // helper for marching legs
  const legs = (x: number, y: number, spread: number, color: string, boot: string, phase = 0): string => {
    const s1 = phase >= 0 ? 1 : -1;
    return (
      `<path d="M${f(x - spread * 0.45)} ${f(y - 2)} Q${f(x - spread * 0.6)} ${f(y + 20)} ${f(x - spread * 0.62 + s1 * 5)} ${f(y + 40)}" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M${f(x + spread * 0.45)} ${f(y - 2)} Q${f(x + spread * 0.6)} ${f(y + 20)} ${f(x + spread * 0.62 - s1 * 5)} ${f(y + 40)}" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/>` +
      `<ellipse cx="${f(x - spread * 0.62 + s1 * 5 - 10)}" cy="${f(y + 44)}" rx="17" ry="9" fill="${boot}"/>` +
      `<ellipse cx="${f(x + spread * 0.62 - s1 * 5 + 10)}" cy="${f(y + 44)}" rx="17" ry="9" fill="${boot}"/>` +
      `<ellipse cx="${f(x - spread * 0.62 + s1 * 5 - 10)}" cy="${f(y + 41)}" rx="10" ry="4" fill="#fff" opacity="0.22"/>` +
      `<ellipse cx="${f(x + spread * 0.62 - s1 * 5 + 10)}" cy="${f(y + 41)}" rx="10" ry="4" fill="#fff" opacity="0.22"/>`
    );
  };

  // --- Left planet (pink with stars) holding balloons ---
  s.add(
    ellipse(128, 590, 62, 14, "#3a105e", 'opacity="0.4"'),
    legs(128, 520, 56, "#5a2a8a", "#2a1848", 1),
  );
  // balloon strings
  s.add(
    `<path d="M92 474 C82 420 74 380 70 330 M96 472 C98 400 104 350 116 292 M102 472 C120 420 142 370 166 322" fill="none" stroke="#ffe6c0" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>`,
  );
  // balloons
  const balloon = (x: number, y: number, rx: number, ry: number, c1: string, c2: string, rot = 0): string =>
    `<g transform="rotate(${rot} ${x} ${y})">` +
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${s.rad([[0, "#fff", 0.65], [0.35, c1], [1, c2]], 0.35, 0.28, 0.8)}"/>` +
    `<path d="M${x - 5} ${y + ry} L${x} ${y + ry + 8} L${x + 5} ${y + ry} Z" fill="${c2}"/>` +
    `<path d="M${x - rx * 0.45} ${y - ry * 0.15} C${x - rx * 0.55} ${y - ry * 0.5} ${x - rx * 0.2} ${y - ry * 0.68} ${x} ${y - ry * 0.66}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.55"/>` +
    `</g>`;
  s.add(
    balloon(68, 306, 26, 33, "#5fd4e8", "#2a8ab0", -12),
    balloon(116, 268, 28, 35, "#ff6b8a", "#c82a6a", 4),
    balloon(170, 300, 25, 32, "#ffd166", "#e88a2a", 14),
    // pink planet body
    `<circle cx="128" cy="462" r="58" fill="${s.rad([[0, "#ffe0ec"], [0.4, "#ff8fb4"], [0.78, "#e04a8a"], [1, "#8a2a7a"]], 0.36, 0.3, 0.8)}"/>`,
    // tiny crown
    `<path d="M104 412 L110 388 L122 402 L132 382 L142 402 L154 388 L152 414 Z" fill="#ffd166" stroke="#e89a3a" stroke-width="2.4" stroke-linejoin="round"/>`,
    dot(110, 390, 3.4, "#ff6b8a"), dot(132, 384, 3.8, "#5fd4e8"), dot(154, 390, 3.4, "#ff6b8a"),
    // face
    openEyes(128, 458, 17, 1.25, "#4a1a4a") + smile(128, 478, 1.4, "#7a1a4a", true),
    `<ellipse cx="108" cy="476" rx="9" ry="5.5" fill="#ffe08a" opacity="0.6"/><ellipse cx="148" cy="476" rx="9" ry="5.5" fill="#ffe08a" opacity="0.6"/>`,
    star5(98, 436, 8, "#fff0b8", 0.85), star5(158, 444, 6, "#fff0b8", 0.8),
    // arm holding strings
    `<path d="M96 476 C82 468 70 480 78 492" fill="none" stroke="#e04a8a" stroke-width="11" stroke-linecap="round"/><circle cx="80" cy="496" r="9" fill="#ffb0c8"/>`,
    `<path d="M158 470 C176 464 186 450 188 436" fill="none" stroke="#e04a8a" stroke-width="11" stroke-linecap="round"/><circle cx="189" cy="433" r="9" fill="#ffb0c8"/>`,
    // little flag in right hand
    strokePath("M190 432 L214 346", "#ffe6c0", 4),
    `<path d="M214 346 L258 358 L214 376 Z" fill="#5fd4e8"/>`,
    `<path d="M214 352 L242 359 L214 368 Z" fill="#fff0b8" opacity="0.65"/>`,
  );

  // --- Centre leader: big ringed planet with crown & striped flag ---
  s.add(
    ellipse(348, 594, 104, 20, "#3a105e", 'opacity="0.42"'),
    legs(348, 484, 74, "#2a5a8a", "#1c2548", -1),
  );
  // back ring
  s.add(`<ellipse cx="348" cy="380" rx="146" ry="38" fill="none" stroke="#ffd166" stroke-width="20" opacity="0.95" transform="rotate(-16 348 380)"/>`);
  s.add(`<ellipse cx="348" cy="380" rx="146" ry="38" fill="none" stroke="#fff3c0" stroke-width="6" opacity="0.75" transform="rotate(-16 348 380)"/>`);
  // body
  const tealClip = s.clipRaw(`<circle cx="348" cy="380" r="86"/>`);
  s.add(
    `<circle cx="348" cy="380" r="86" fill="${s.rad([[0, "#d6fff8"], [0.38, "#5fe0d0"], [0.74, "#2a9ab8"], [1, "#1a3a8a"]], 0.35, 0.3, 0.82)}"/>`,
    `<g clip-path="${tealClip}">` +
      `<path d="M256 352 C306 334 396 338 442 360 L442 384 C396 364 306 360 256 380 Z" fill="#fff0d8" opacity="0.42"/>` +
      `<path d="M256 430 C306 450 394 446 442 422 L442 446 C394 472 306 474 256 452 Z" fill="#1a4a9a" opacity="0.35"/>` +
      `<path d="M268 330 C282 300 310 280 342 272" fill="none" stroke="#fff" stroke-width="9" opacity="0.4" stroke-linecap="round"/>` +
      `</g>`,
    // front ring arc
    strokePath(ringArc(348, 380, 146, 38, -16, 184, 356), "#ffd166", 20),
    strokePath(ringArc(348, 380, 146, 38, -16, 184, 356), "#fff3c0", 6, 'opacity="0.8"'),
    // crown
    `<path d="M312 306 L318 274 L334 294 L348 266 L362 294 L378 274 L384 306 Z" fill="#ffd166" stroke="#e08a2a" stroke-width="2.6" stroke-linejoin="round"/>`,
    dot(318, 276, 4, "#ff6b8a"), dot(348, 270, 4.6, "#5fd4e8"), dot(378, 276, 4, "#ff6b8a"),
    `<rect x="310" y="302" width="76" height="9" rx="4.5" fill="#e8a23a"/>`,
    // face
    openEyes(348, 378, 24, 1.6, "#143058") + smile(348, 400, 1.85, "#143058", true),
    `<ellipse cx="318" cy="398" rx="12" ry="7" fill="#ff8a9a" opacity="0.55"/><ellipse cx="378" cy="398" rx="12" ry="7" fill="#ff8a9a" opacity="0.55"/>`,
    // arms
    `<path d="M276 400 C260 396 248 384 244 368" fill="none" stroke="#3ab8c0" stroke-width="14" stroke-linecap="round"/><circle cx="242" cy="364" r="11" fill="#8ff0e4"/>`,
    `<path d="M418 398 C438 388 452 372 458 356" fill="none" stroke="#3ab8c0" stroke-width="14" stroke-linecap="round"/><circle cx="460" cy="352" r="11" fill="#8ff0e4"/>`,
    // flag pole & striped waving flag in raised right hand
    strokePath("M460 352 L494 180", "#ffe6c0", 6),
    `<path d="M494 180 C524 166 552 192 588 176 L588 236 C552 250 526 224 494 240 Z" fill="#ff6b8a"/>`,
    `<path d="M494 190 C524 176 552 202 588 186 L588 200 C552 216 526 190 494 204 Z" fill="#ffe08a"/>`,
    `<path d="M494 214 C524 200 552 226 588 210 L588 224 C552 240 526 214 494 228 Z" fill="#ffe08a"/>`,
    star5(496, 178, 10, "#ffd166"),
  );

  // --- Right planet (orange striped with party hat & maraca) ---
  s.add(
    ellipse(494, 662, 62, 13, "#3a105e", 'opacity="0.4"'),
    legs(494, 600, 52, "#8a3a6a", "#2a1848", 1),
  );
  const orangeClip = s.clipRaw(`<circle cx="494" cy="568" r="52"/>`);
  s.add(
    `<circle cx="494" cy="568" r="52" fill="${s.rad([[0, "#fff0c8"], [0.4, "#ffb05a"], [0.78, "#f06a4a"], [1, "#9a2a6a"]], 0.35, 0.3, 0.82)}"/>`,
    `<g clip-path="${orangeClip}">` +
      `<path d="M440 548 C470 538 520 540 548 554 L548 570 C520 558 470 556 440 568 Z" fill="#fff6d8" opacity="0.55"/>` +
      `<path d="M440 592 C470 604 520 602 548 588 L548 606 C520 620 470 622 440 608 Z" fill="#c8387a" opacity="0.45"/>` +
      `</g>`,
    // party hat
    `<path d="M468 522 L488 462 L514 522 Z" fill="#b388ff"/>`,
    `<path d="M476 500 L494 474 L506 500" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/>`,
    dot(488, 460, 7, "#ffd166"),
    // face
    openEyes(494, 568, 15, 1.2, "#4a1a3a") + smile(494, 585, 1.3, "#6a1a3a", true),
    `<ellipse cx="477" cy="584" rx="7" ry="4.4" fill="#fff0a8" opacity="0.65"/><ellipse cx="511" cy="584" rx="7" ry="4.4" fill="#fff0a8" opacity="0.65"/>`,
    // arms + maraca
    `<path d="M446 578 C432 574 422 564 418 552" fill="none" stroke="#f06a4a" stroke-width="11" stroke-linecap="round"/><circle cx="417" cy="549" r="9" fill="#ffc2a0"/>`,
    `<path d="M542 574 C558 566 566 552 566 538" fill="none" stroke="#f06a4a" stroke-width="11" stroke-linecap="round"/><circle cx="566" cy="535" r="9" fill="#ffc2a0"/>`,
    `<g transform="rotate(24 566 520)"><rect x="562" y="510" width="9" height="32" rx="4" fill="#e8a23a"/><ellipse cx="566.5" cy="502" rx="14" ry="17" fill="#5fd4e8"/><path d="M560 492 L572 500 M558 502 L576 506" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"/></g>`,
  );

  // --- Tiny space band at bottom-left ---
  s.add(
    ellipse(98, 738, 58, 12, "#3a105e", 'opacity="0.4"'),
    ellipse(214, 756, 60, 13, "#3a105e", 'opacity="0.42"'),
  );
  // crescent moon trumpeter
  s.add(
    `<g transform="translate(76 690) rotate(-10)">` +
      crescent(0, 0, 50, "#ffe08a", -18) +
      `<path d="M16 40 C18 52 18 62 16 72" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/>` +
      `</g>`,
    // moon face on inner side
    happyEyes(72, 682, 8, 1.05, "#6a3a1a", 2.1),
    smile(72, 694, 1.1, "#6a3a1a", true),
    `<circle cx="58" cy="690" r="4" fill="#ff9a6a" opacity="0.55"/><circle cx="86" cy="690" r="4" fill="#ff9a6a" opacity="0.55"/>`,
    // little arms and trumpet
    `<path d="M56 712 C46 720 42 730 46 738" fill="none" stroke="#ffd166" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M92 708 C108 704 122 704 134 698" fill="none" stroke="#ffd166" stroke-width="7" stroke-linecap="round"/>`,
    `<g transform="rotate(-14 124 696)">` +
      `<path d="M100 690 L152 682 L152 698 L100 702 Z" fill="#ffd166"/>` +
      `<path d="M148 676 C164 676 172 690 172 704 C160 700 150 700 144 698 Z" fill="#ffe9a8"/>` +
      `<path d="M104 694 L144 690" stroke="#ff8a4a" stroke-width="3"/>` +
      `<rect x="122" y="686" width="6" height="14" rx="2" fill="#ff8a4a"/>` +
      `</g>`,
    note(150, 642, 1.15, "#ffe08a", { rot: 12, opacity: 0.95 }),
    note(186, 618, 0.9, "#ffb3d0", { type: "beamed", rot: -8, opacity: 0.9 }),
    `<ellipse cx="34" cy="742" rx="16" ry="7" fill="#5a2a9a"/><ellipse cx="112" cy="744" rx="16" ry="7" fill="#5a2a9a"/>`,
  );
  // star drummer
  s.add(
    `<g transform="translate(212 706) rotate(8)">` +
      star5(0, 0, 52, "#ffd166") +
      `</g>`,
    happyEyes(212, 700, 13, 1.1, "#6a3a1a", 2.2),
    smile(212, 712, 1.15, "#6a3a1a", true),
    `<circle cx="198" cy="708" r="4.4" fill="#ff8a8a" opacity="0.55"/><circle cx="226" cy="708" r="4.4" fill="#ff8a8a" opacity="0.55"/>`,
    // arms with drumsticks
    `<path d="M176 724 C166 730 162 742 166 752" fill="none" stroke="#ffd166" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M248 724 C258 730 262 742 258 752" fill="none" stroke="#ffd166" stroke-width="8" stroke-linecap="round"/>`,
    strokePath("M164 750 L200 742", "#fff0d0", 4.4),
    strokePath("M260 750 L224 742", "#fff0d0", 4.4),
    dot(201, 741.5, 4.6, "#ff8a5a"), dot(223, 741.5, 4.6, "#ff8a5a"),
    // drum
    `<ellipse cx="212" cy="772" rx="44" ry="16" fill="#c8385a"/>`,
    `<rect x="168" y="738" width="88" height="34" fill="#e8506a"/>`,
    `<path d="M168 742 L188 772 M184 740 L204 776 M200 738 L220 778 M216 738 L236 776 M232 740 L250 772 M248 742 L256 762" stroke="#ffe6c0" stroke-width="3" opacity="0.85"/>`,
    `<ellipse cx="212" cy="738" rx="44" ry="14" fill="#fff6e0"/>`,
    `<ellipse cx="212" cy="738" rx="34" ry="9" fill="none" stroke="#e8a23a" stroke-width="3" opacity="0.7"/>`,
    `<ellipse cx="212" cy="738" rx="44" ry="14" fill="none" stroke="#c8385a" stroke-width="4"/>`,
    star5(212, 738, 12, "#ffd166"),
    // feet
    `<ellipse cx="188" cy="786" rx="16" ry="7" fill="#5a2a9a"/><ellipse cx="238" cy="786" rx="16" ry="7" fill="#5a2a9a"/>`,
  );

  // confetti, streamers, notes, sparkles
  const rand = rng(8903);
  let confetti = "";
  for (let i = 0; i < 46; i++) {
    const x = rand() * 600;
    const y = 40 + rand() * 700;
    const c = partyCols[Math.floor(rand() * partyCols.length)];
    const r = rand() * 180;
    if (rand() < 0.4) {
      confetti += `<rect x="${f(x)}" y="${f(y)}" width="9" height="5" rx="2" fill="${c}" transform="rotate(${f(r)} ${f(x)} ${f(y)})" opacity="0.85"/>`;
    } else {
      confetti += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.6 + rand() * 2.4)}" fill="${c}" opacity="0.85"/>`;
    }
  }
  s.add(confetti);
  s.add(
    `<path d="M32 230 C60 260 40 290 70 320 C92 340 74 366 96 388" fill="none" stroke="#5fd4e8" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M566 300 C540 330 566 356 538 384 C520 404 540 428 520 450" fill="none" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
    note(372, 200, 1.25, "#ffe6a8", { rot: -10, opacity: 0.95 }),
    note(432, 262, 0.95, "#9ff0ff", { rot: 14, opacity: 0.9 }),
    note(86, 406, 1.0, "#ffd0e8", { type: "beamed", rot: 10, opacity: 0.9 }),
    sparkle(540, 480, 10, "#fff6dc", 0.9),
    sparkle(250, 250, 9, "#fff6dc", 0.9),
    sparkle(526, 660, 9, "#fff6dc", 0.85),
    sparkle(40, 560, 8, "#fff6dc", 0.85),
  );
  s.vignette(0.34, "#14062e");
}

/* ================================================================== */
/* 90 — Astronaut's Garden                                             */
/* ================================================================== */

export function card90(s: Scene): void {
  const bg = s.lin([
    [0, "#07102c"],
    [0.34, "#0e2250"],
    [0.62, "#1a3a68"],
    [0.85, "#2a4a70"],
    [1, "#0c1c3a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(486, 150, 250, "#ff8a4a", 0.32, 0.45));
  s.add(s.halo(110, 520, 260, "#3ad8c8", 0.16, 0.45));
  s.add(starfield(9001, 82, [0, 0, 600, 640], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffd0b8"], { rMax: 2, sparkle: 0.24, sparkleR: 6 }));
  s.add(
    waveBand(170, 28, 300, s.lin([[0, "#ff7a5a", 0.24], [1, "#ff7a5a", 0]], 0, 0, 0, 1), 0.4, 820),
    waveBand(112, 20, 240, s.lin([[0, "#5fd4e8", 0.2], [1, "#5fd4e8", 0]], 0, 0, 0, 1), 2.2, 820),
  );
  // warm sun & ringed planet
  s.add(
    s.halo(88, 106, 78, "#ffb45a", 0.5, 0.42),
    dot(88, 106, 32, s.radAt([[0, "#fff6d0"], [0.55, "#ffc857"], [1, "#ff7a4a"]], 78, 96, 42)),
    dot(532, 122, 23, s.radAt([[0, "#e6d8ff"], [0.55, "#9a7aff"], [1, "#4a2a9a"]], 526, 116, 30)),
    `<ellipse cx="532" cy="122" rx="40" ry="10" fill="none" stroke="#ffd166" stroke-width="3.4" opacity="0.85" transform="rotate(-18 532 122)"/>`,
    sparkle(196, 150, 8, "#fff6dc", 0.9),
    sparkle(452, 250, 7, "#fff6dc", 0.85),
  );

  // floating garden asteroid base
  s.add(
    ridge([[0, 690], [56, 664], [140, 678], [232, 662], [330, 676], [430, 660], [516, 676], [600, 666]], s.lin([[0, "#3a3272"], [0.5, "#2a2458"], [1, "#171238"]]), 820),
    ridge([[0, 742], [120, 722], [260, 738], [400, 720], [540, 736], [600, 726]], s.lin([[0, "#221c50"], [1, "#0e0a28"]]), 820),
    ellipse(120, 716, 16, 8, "#4a4288", 'opacity="0.6"'),
    ellipse(500, 706, 20, 9, "#4a4288", 'opacity="0.55"'),
    ellipse(420, 752, 12, 6, "#3a3478", 'opacity="0.6"'),
    ellipse(210, 762, 18, 7, "#3a3478", 'opacity="0.5"'),
  );

  // DOME glass & interior
  const domeD = "M68 676 C66 450 168 338 300 338 C432 338 534 450 532 676 Z";
  const glass = s.lin([[0, "#9fe6ff", 0.24], [0.5, "#bfe8ff", 0.14], [0.78, "#ffe2a8", 0.32], [1, "#ffd27a", 0.45]]);
  const domeClip = s.clipRaw(`<path d="${domeD}"/>`);
  s.add(`<path d="${domeD}" fill="${glass}"/>`);
  s.add(
    `<g clip-path="${domeClip}">` +
      s.halo(300, 560, 250, "#ffd27a", 0.62, 0.42) +
      s.halo(300, 600, 160, "#ffe9b0", 0.5, 0.45) +
      // inner hedge/backdrop
      ridge([[70, 650], [120, 600], [190, 622], [260, 592], [330, 618], [400, 594], [470, 620], [532, 646]], "#2a6a5a", 680, { opacity: 0.75 }) +
      // warm soil floor
      `<ellipse cx="300" cy="676" rx="232" ry="42" fill="#6a4226"/>` +
      `<ellipse cx="300" cy="670" rx="228" ry="34" fill="#3f8a5a"/>` +
      `<ellipse cx="300" cy="672" rx="228" ry="32" fill="none" stroke="#8fe0a0" stroke-width="3" opacity="0.5"/>` +
      // stepping stones
      ellipse(232, 674, 26, 8, "#e8d8b8") + ellipse(280, 688, 30, 9, "#f2e6cc") + ellipse(180, 684, 22, 7, "#d8c8a8") +
      // little path
      `</g>`,
  );

  // tomato bushes & flowers inside dome
  const tom = (x: number, y: number, r: number): string =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#e83a4a"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.32}" r="${r * 0.32}" fill="#ff9a9a" opacity="0.75"/>` +
    `<path d="M${f(x - r * 0.55)} ${f(y - r * 0.78)} L${x} ${f(y - r * 1.15)} L${f(x + r * 0.55)} ${f(y - r * 0.78)} L${f(x + r * 0.15)} ${f(y - r * 0.68)} L${x} ${f(y - r * 0.42)} L${f(x - r * 0.15)} ${f(y - r * 0.68)} Z" fill="#2a8a4a"/>`;
  let garden = "";
  const bush = (bx: number, by: number, h: number, r: number, planter: string, tomatoes: Array<[number, number, number]>): string => {
    let g = `<ellipse cx="${bx}" cy="${by + 4}" rx="${r + 12}" ry="${f((r + 12) * 0.3)}" fill="#1a3a34" opacity="0.4"/>`;
    g += `<path d="M${bx - r - 8} ${by - 22} L${bx + r + 8} ${by - 22} L${bx + r - 2} ${by} L${bx - r + 2} ${by} Z" fill="${planter}"/>`;
    g += `<rect x="${bx - r - 12}" y="${by - 30}" width="${2 * r + 24}" height="12" rx="5" fill="${planter}"/><rect x="${bx - r - 12}" y="${by - 30}" width="${2 * r + 24}" height="4" rx="2" fill="#fff" opacity="0.25"/>`;
    g += `<path d="M${bx} ${by - 28} C${bx - r * 0.4} ${by - 40} ${bx + r * 0.3} ${by - 56} ${bx} ${by - h}" fill="none" stroke="#2a8a4a" stroke-width="6" stroke-linecap="round"/>`;
    g += `<path d="M${bx} ${by - h * 0.5} C${bx - 10} ${by - h * 0.6} ${bx - r} ${by - h * 0.55} ${bx - r * 0.9} ${by - h * 0.72}" fill="none" stroke="#2a8a4a" stroke-width="5" stroke-linecap="round"/>`;
    g += leaf(bx, by - h * 0.62, r * 0.9, -150, "#39a85e", "#9ff0b0") + leaf(bx, by - h * 0.72, r * 0.85, -32, "#39a85e", "#9ff0b0");
    g += leaf(bx, by - h * 0.86, r * 0.7, -128, "#4bc070") + leaf(bx, by - h * 0.9, r * 0.68, -48, "#4bc070");
    g += leaf(bx, by - h * 0.4, r * 0.7, -168, "#2f9a58") + leaf(bx, by - h * 0.44, r * 0.7, -18, "#2f9a58");
    for (const [tx, ty, tr] of tomatoes) g += tom(bx + tx, by - h + ty, tr);
    return g;
  };
  garden += bush(142, 672, 122, 46, "#d87a5a", [[-24, 24, 12], [16, 10, 14], [-4, 46, 11], [32, 40, 10]]);
  garden += bush(234, 676, 104, 42, "#3a9aa8", [[-20, 22, 11], [16, 8, 13], [2, 44, 10]]);
  garden += bush(318, 678, 96, 40, "#d87a5a", [[-18, 18, 12], [18, 12, 13], [0, 40, 10], [26, 38, 9]]);
  s.add(`<g clip-path="${domeClip}">${garden}</g>`);

  // tall sunflowers & blossoms inside dome edges
  s.add(
    `<g clip-path="${domeClip}">` +
      wildflower(100, 672, 180, 24, "#ffd166", "#8a4a2a", "#2a8a5a", 12, -8, 10) +
      wildflower(168, 676, 96, 17, "#ff8fab", "#ffe08a", "#2a8a5a", 6, 6) +
      wildflower(470, 674, 150, 21, "#ffd166", "#8a4a2a", "#2a8a5a", 12, 10, -8) +
      wildflower(420, 678, 86, 15, "#b388ff", "#fff0b0", "#2a8a5a", 6, -6) +
      wildflower(300, 682, 58, 12, "#ff9f6b", "#ffe08a", "#2a8a5a", 6, 4) +
      // a few glowing fireflies inside
      s.halo(150, 560, 16, "#fff0a8", 0.6, 0.4) + dot(150, 560, 3, "#fffbe6") +
      s.halo(250, 520, 14, "#fff0a8", 0.55, 0.4) + dot(250, 520, 2.6, "#fffbe6") +
      s.halo(360, 500, 14, "#fff0a8", 0.55, 0.4) + dot(360, 500, 2.6, "#fffbe6") +
      `</g>`,
  );

  // ASTRONAUT (focal right-center)
  const suit = s.lin([[0, "#ffffff"], [0.55, "#eef2ff"], [1, "#b8c4e8"]]);
  const ax = 404;
  const ay = 668;
  s.add(
    `<g transform="translate(${ax} ${ay})">` +
      `<ellipse cx="0" cy="2" rx="44" ry="9" fill="#2a5a3a" opacity="0.4"/>` +
      // backpack
      `<rect x="16" y="-90" width="34" height="56" rx="12" fill="#cfd8ee"/><rect x="22" y="-82" width="20" height="16" rx="5" fill="#5fd4e8"/><circle cx="32" cy="-54" r="6" fill="#ff8a5a"/><rect x="22" y="-104" width="10" height="14" rx="4" fill="#ff8a5a"/>` +
      // legs
      `<path d="M-12 -38 L-16 -8 M12 -38 L16 -8" stroke="${suit}" stroke-width="19" stroke-linecap="round"/>` +
      `<path d="M-19 -20 L-8 -18 M8 -18 L19 -20" stroke="#ff8a5a" stroke-width="4" stroke-linecap="round"/>` +
      `<rect x="-16" y="-30" width="9" height="24" rx="4" fill="#b8c4e8" opacity="0.7"/><rect x="8" y="-30" width="9" height="24" rx="4" fill="#b8c4e8" opacity="0.7"/>` +
      `<ellipse cx="-19" cy="-4" rx="15" ry="9" fill="#d8e0f4"/><ellipse cx="-25" cy="-4" rx="9" ry="8" fill="#8a94b8"/>` +
      `<ellipse cx="19" cy="-4" rx="15" ry="9" fill="#d8e0f4"/><ellipse cx="25" cy="-4" rx="9" ry="8" fill="#8a94b8"/>` +
      // torso
      `<path d="M-28 -38 C-32 -66 -24 -92 0 -94 C24 -92 32 -66 28 -38 C18 -30 -18 -30 -28 -38 Z" fill="${suit}"/>` +
      `<path d="M-28 -38 C-32 -66 -24 -92 0 -94 C24 -92 32 -66 28 -38 C18 -30 -18 -30 -28 -38 Z" fill="${s.lin([[0, "#ffffff", 0.4], [1, "#6a7ab8", 0.25]])}"/>` +
      // chest panel
      `<rect x="-17" y="-82" width="30" height="26" rx="7" fill="#2a3a76"/>` +
      `<circle cx="-8" cy="-69" r="4.4" fill="#ffd166"/><circle cx="2" cy="-69" r="4.4" fill="#5fd4e8"/><path d="M-9 -78 L9 -78" stroke="#ff8a5a" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M-26 -48 C-10 -42 10 -42 26 -48" fill="none" stroke="#8a94b8" stroke-width="6"/><rect x="-6" y="-50" width="12" height="10" rx="2.4" fill="#ffd166"/>` +
      // right arm holding basket of tomatoes
      `<path d="M24 -76 C38 -72 46 -58 42 -42" fill="none" stroke="${suit}" stroke-width="15" stroke-linecap="round"/>` +
      `<circle cx="42" cy="-38" r="10" fill="#a8b0cc"/>` +
      `<path d="M34 -30 L58 -30 L54 -8 L38 -8 Z" fill="#d99452"/><path d="M36 -24 L56 -24 M38 -16 L54 -16" stroke="#a86a36" stroke-width="2.4"/>` +
      tom(40, -34, 8) + tom(50, -32, 7) +
      // left arm reaching to tomato plant
      `<path d="M-26 -76 C-46 -74 -62 -72 -72 -62" fill="none" stroke="${suit}" stroke-width="15" stroke-linecap="round"/>` +
      `<circle cx="-74" cy="-60" r="10" fill="#a8b0cc"/>` +
      // helmet shell and glass
      `<circle cx="0" cy="-122" r="38" fill="#eef2ff"/>` +
      `<circle cx="0" cy="-122" r="38" fill="none" stroke="#b8c4e8" stroke-width="4"/>` +
      `<rect x="-16" y="-90" width="32" height="10" rx="5" fill="#c8d2ea"/>` +
      `<circle cx="0" cy="-122" r="29" fill="#bfe6ff" opacity="0.42"/>` +
      `<circle cx="0" cy="-120" r="24" fill="#ffd7b5"/>` +
      `<path d="M-24 -124 C-22 -148 22 -148 24 -124 C12 -136 -12 -136 -24 -124 Z" fill="#6a3a2a"/>` +
      happyEyes(0, -120, 8.4, 1.25, "#3a2218", 2.2) +
      smile(0, -109, 1.15, "#a84a3a", true) +
      `<circle cx="-15" cy="-112" r="4.2" fill="#ff8a8a" opacity="0.55"/><circle cx="15" cy="-112" r="4.2" fill="#ff8a8a" opacity="0.55"/>` +
      `<path d="M-24 -138 A30 30 0 0 1 4 -150" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.65"/>` +
      `<path d="M18 -102 A30 30 0 0 0 26 -118" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity="0.45"/>` +
      sparkle(20, -142, 8, "#fffbe6", 0.9) +
      `</g>`,
  );
  // tomato in the astronaut's hand
  s.add(tom(332, 608, 11));
  s.add(
    s.halo(332, 608, 24, "#ff8a7a", 0.4, 0.4),
    sparkle(300, 600, 7, "#fff6dc", 0.85),
  );

  // DOME frame ribs & hoops
  const rib = "#f2b866";
  const ribHi = "#ffe6b0";
  s.add(
    `<path d="${domeD}" fill="none" stroke="${rib}" stroke-width="11"/>`,
    `<path d="${domeD}" fill="none" stroke="${ribHi}" stroke-width="3" opacity="0.7"/>`,
    `<path d="M300 338 C116 372 92 540 94 676" fill="none" stroke="${rib}" stroke-width="6.5" opacity="0.9"/>`,
    `<path d="M300 338 C484 372 508 540 506 676" fill="none" stroke="${rib}" stroke-width="6.5" opacity="0.9"/>`,
    `<path d="M300 338 C212 366 190 520 186 676" fill="none" stroke="${rib}" stroke-width="5" opacity="0.8"/>`,
    `<path d="M300 338 C388 366 410 520 414 676" fill="none" stroke="${rib}" stroke-width="5" opacity="0.8"/>`,
    `<path d="M84 560 C190 526 410 526 516 560" fill="none" stroke="${rib}" stroke-width="6" opacity="0.85"/>`,
    `<path d="M112 456 C206 422 394 422 488 456" fill="none" stroke="${rib}" stroke-width="5" opacity="0.8"/>`,
    // glass shine streaks
    `<path d="M132 560 C142 470 196 400 262 366" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.28"/>`,
    `<path d="M158 530 C166 480 196 432 238 402" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.3"/>`,
    // cupola finial
    `<path d="M266 338 A34 30 0 0 1 334 338 Z" fill="#bfe8ff" opacity="0.45" stroke="${rib}" stroke-width="7"/>`,
    `<rect x="290" y="300" width="20" height="14" rx="5" fill="${rib}"/>`,
    `<path d="M300 300 L300 272" stroke="${rib}" stroke-width="5" stroke-linecap="round"/>`,
    star5(300, 266, 13, "#ffe08a", 0.98),
    // base rim
    `<rect x="42" y="662" width="516" height="28" rx="14" fill="${s.lin([[0, "#ffe0a0"], [0.45, "#f2b866"], [1, "#b8743a"]])}"/>`,
    `<rect x="58" y="670" width="484" height="6" rx="3" fill="#fff6d8" opacity="0.55"/>`,
    ...[70, 154, 238, 322, 406, 490, 548].map((x) => `<circle cx="${x}" cy="680" r="4" fill="#8a5a2a" opacity="0.65"/>`),
    // little legs under the dome
    `<rect x="86" y="688" width="26" height="16" rx="5" fill="#b8743a"/><rect x="488" y="688" width="26" height="16" rx="5" fill="#b8743a"/>`,
  );

  // foreground garden outside the dome
  s.add(
    grassTuft(26, 770, 54, "#2a8a5a"),
    grassTuft(86, 780, 44, "#1f6a48"),
    grassTuft(190, 786, 38, "#1f6a48"),
    grassTuft(476, 788, 42, "#1f6a48"),
    grassTuft(560, 776, 50, "#2a8a5a"),
    wildflower(36, 766, 88, 19, "#ff8fab", "#ffe08a", "#2a8a5a", 6, -6),
    wildflower(566, 766, 96, 20, "#ffd166", "#8a4a2a", "#2a8a5a", 12, 8, 6),
    wildflower(524, 782, 52, 14, "#b388ff", "#fff0b0", "#2a8a5a", 6, 4),
    rose(248, 782, 30, 12, "#ff8fab", "#ffb3c6", "#ffe0ea"),
    roseSmall(326, 790, 24, -10, "#ffc857", "#ffe08a", "#fff4c8", "#a8701a"),
    // tiny garden trowel & pot
    `<path d="M410 772 L436 752 L444 760 L418 780 Z" fill="#c8d2ea"/><path d="M438 754 L456 742" stroke="#c98a4a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M444 760 L472 752 L466 786 L440 780 Z" fill="#e8724a"/><rect x="440" y="754" width="36" height="9" rx="4" fill="#ff9a6a"/>` + leaf(458, 760, 26, -70, "#3aa85e"),
    dust(9002, 26, [80, 420], [520, 720], 140, ["#fff0b8", "#ffe08a", "#9ff0e4"], { rMax: 2.6, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }),
  );
  s.vignette(0.4, "#060c24");
}

/* ================================================================== */
/* 91 — The Star Train                                                 */
/* ================================================================== */

export function card91(s: Scene): void {
  const bg = s.lin([
    [0, "#070a2c"],
    [0.3, "#141048"],
    [0.58, "#2a1a6a"],
    [0.82, "#3a2078"],
    [1, "#150c3a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(140, 246, 270, "#3ad8d0", 0.3, 0.45),
    s.halo(474, 176, 270, "#ff5aa0", 0.3, 0.45),
    s.halo(330, 352, 220, "#7a5aff", 0.26, 0.45),
  );
  s.add(
    waveBand(236, 34, 380, s.lin([[0, "#3ad8c8", 0.26], [1, "#3ad8c8", 0]], 0, 0, 0, 1), 0.6, 820),
    waveBand(292, 28, 300, s.lin([[0, "#ff5aa0", 0.22], [1, "#ff5aa0", 0]], 0, 0, 0, 1), 2.0, 820),
    waveBand(178, 22, 260, s.lin([[0, "#8a6aff", 0.26], [1, "#8a6aff", 0]], 0, 0, 0, 1), 1.2, 820),
  );
  s.add(starfield(9101, 105, [0, 0, 600, 570], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc8e4"], { rMax: 2.1, sparkle: 0.26, sparkleR: 6 }));
  s.add(
    s.halo(86, 108, 88, "#ffe6a0", 0.42, 0.42),
    crescent(86, 108, 42, "#ffe6a0", -24),
    dot(530, 116, 24, s.radAt([[0, "#ffe0c8"], [0.55, "#ff8fb0"], [1, "#7a3a9a"]], 523, 109, 31)),
    `<ellipse cx="530" cy="116" rx="42" ry="10" fill="none" stroke="#ffd166" stroke-width="3.4" opacity="0.85" transform="rotate(-16 530 116)"/>`,
    sparkle(214, 86, 8, "#fff6dc", 0.9),
    sparkle(172, 318, 9, "#fff6dc", 0.85),
  );
  // shooting star
  s.add(
    strokePath("M548 286 C516 276 494 270 468 252", "#fff0d0", 3.4, 'opacity="0.75"'),
    star5(464, 250, 12, "#fff6dc", 0.98),
    s.halo(464, 250, 26, "#ffe6a0", 0.5, 0.4),
  );

  // glowing curved star track
  const trackPts: Pt[] = [
    [-20, 720],
    [90, 664],
    [200, 616],
    [310, 582],
    [420, 560],
    [530, 544],
    [620, 532],
  ];
  const trackY = (x: number): number => {
    for (let i = 0; i < trackPts.length - 1; i++) {
      const [x0, y0] = trackPts[i];
      const [x1, y1] = trackPts[i + 1];
      if (x >= x0 && x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
    return trackPts[trackPts.length - 1][1];
  };
  const trackAng = (x: number): number => {
    for (let i = 0; i < trackPts.length - 1; i++) {
      const [x0, y0] = trackPts[i];
      const [x1, y1] = trackPts[i + 1];
      if (x >= x0 && x <= x1) return (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
    }
    return -8;
  };
  const trackD = smoothPath(trackPts, 0.45);
  s.add(
    strokePath(trackD, "#7a5aff", 64, 'opacity="0.28" filter="' + s.blur(16) + '"'),
    strokePath(trackD, "#ffd166", 22, 'opacity="0.22"'),
    strokePath(trackD, "#ffd166", 7),
    strokePath(trackD, "#fff6d8", 2.2, 'opacity="0.85"'),
  );
  let sleepers = "";
  for (let x = 0; x <= 600; x += 26) {
    const y = trackY(x);
    const a = (trackAng(x) * Math.PI) / 180;
    const nx = -Math.sin(a);
    const ny = Math.cos(a);
    sleepers += `<line x1="${f(x - nx * 20)}" y1="${f(y - ny * 20)}" x2="${f(x + nx * 20)}" y2="${f(y + ny * 20)}" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
  }
  s.add(sleepers);

  // helpers for train
  const wheel = (x: number, y: number, r: number, rim = "#ffd166", body = "#161c44"): string => {
    let g = `<circle cx="${x}" cy="${y}" r="${r}" fill="${body}" stroke="${rim}" stroke-width="${f(Math.max(3, r * 0.2))}"/>`;
    for (let i = 0; i < 6; i++) {
      g += `<line x1="${x}" y1="${y}" x2="${f(x + Math.cos((i * Math.PI) / 3) * r * 0.7)}" y2="${f(y + Math.sin((i * Math.PI) / 3) * r * 0.7)}" stroke="${rim}" stroke-width="${f(Math.max(2, r * 0.12))}" stroke-linecap="round" opacity="0.85"/>`;
    }
    g += `<circle cx="${x}" cy="${y}" r="${f(r * 0.25)}" fill="${rim}"/>`;
    return g;
  };

  // carriages (drawn first, behind loco)
  const carriage = (x: number, y: number, rot: number, c1: string, c2: string, roof: string, accent: string, kind: number): string => {
    const body = s.linAt([[0, c1], [0.55, c2], [1, "#12163e"]], 0, -96, 0, -16);
    const win = "#ffe6a0";
    let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
    g += `<path d="M58 -30 L80 -34" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>`;
    g += wheel(-36, -15, 15) + wheel(36, -15, 15);
    g += `<rect x="-62" y="-94" width="124" height="80" rx="16" fill="${body}"/>`;
    g += `<rect x="-62" y="-94" width="124" height="80" rx="16" fill="none" stroke="#ffe08a" stroke-width="3.4" opacity="0.65"/>`;
    g += `<rect x="-58" y="-42" width="116" height="8" fill="#ffd166" opacity="0.8"/>`;
    g += `<path d="M-48 -48 L-48 -70 C-48 -84 -14 -84 -14 -70 L-14 -48 Z" fill="${win}" stroke="#ffd166" stroke-width="4"/>`;
    g += `<path d="M14 -48 L14 -70 C14 -84 48 -84 48 -70 L48 -48 Z" fill="${win}" stroke="#ffd166" stroke-width="4"/>`;
    if (kind === 0) {
      g += star5(-31, -60, 12, accent, 0.98) + openEyes(-31, -61, 0, 0) + `<circle cx="-35" cy="-61" r="1.7" fill="#3a2440"/><circle cx="-27" cy="-61" r="1.7" fill="#3a2440"/><path d="M-34 -55 Q-31 -52 -28 -55" fill="none" stroke="#3a2440" stroke-width="1.6" stroke-linecap="round"/>`;
      g += `<circle cx="31" cy="-64" r="11" fill="#ffd7b5"/><path d="M20 -66 C22 -80 40 -80 42 -66 C36 -72 26 -72 20 -66 Z" fill="#5a3524"/>` + happyEyes(31, -64, 4, 0.6, "#3a2218", 1.6);
    } else {
      g += `<circle cx="-31" cy="-64" r="12" fill="#8a5ac8"/><circle cx="-31" cy="-64" r="16" fill="none" stroke="#ffd166" stroke-width="3" transform="rotate(-20 -31 -64)"/>` + happyEyes(-31, -64, 4.4, 0.6, "#fff", 1.6);
      g += `<path d="M31 -74 C22 -74 18 -62 24 -54 C30 -48 40 -50 42 -58 C42 -66 38 -72 31 -74 Z" fill="#ffd166"/>` + happyEyes(31, -61, 3.8, 0.55, "#6a3a1a", 1.5);
    }
    // roof
    g += `<path d="M-68 -90 C-64 -118 64 -118 68 -90 Z" fill="${roof}"/>`;
    g += `<path d="M-62 -93 C-32 -106 32 -106 62 -93" fill="none" stroke="#ffe08a" stroke-width="4.5" opacity="0.85" stroke-linecap="round"/>`;
    g += `<path d="M-2 -112 L-2 -128" stroke="#ffd166" stroke-width="3.4"/><path d="M-2 -128 L16 -123 L-2 -118 Z" fill="${accent}"/>`;
    g += `<circle cx="-56" cy="-56" r="4" fill="#fff6d8" opacity="0.7"/><circle cx="56" cy="-60" r="3.4" fill="#fff6d8" opacity="0.6"/>`;
    return g + `</g>`;
  };

  s.add(
    carriage(110, trackY(110), trackAng(110), "#c83a8a", "#7a2470", "#ffb347", "#5fd4e8", 1),
    carriage(240, trackY(240), trackAng(240), "#6a4ae0", "#3a2a9a", "#c8385a", "#ffe08a", 0),
  );

  // LOCOMOTIVE
  const lx = 404;
  const ly = trackY(404);
  const lrot = trackAng(404);
  s.add(
    `<g transform="translate(${lx} ${f(ly)}) rotate(${f(lrot)})">` +
      // cowcatcher
      `<path d="M100 -28 L144 -4 L100 -4 Z" fill="#ffd166" stroke="#c98a2a" stroke-width="2"/><path d="M108 -21 L130 -8 M116 -19 L138 -6" stroke="#c98a2a" stroke-width="2.2"/>` +
      // wheels + rod
      wheel(-62, -21, 21) + wheel(0, -21, 21) + wheel(62, -21, 21) + wheel(94, -15, 15) +
      `<rect x="-64" y="-15" width="128" height="6" rx="3" fill="#e8a23a"/><circle cx="-62" cy="-12" r="5" fill="#fff0b0"/><circle cx="0" cy="-12" r="5" fill="#fff0b0"/><circle cx="62" cy="-12" r="5" fill="#fff0b0"/>` +
      // boiler
      `<rect x="-28" y="-100" width="132" height="62" rx="28" fill="${s.linAt([[0, "#8aa8ff"], [0.42, "#3f6fe0"], [1, "#1a2a8a"]], 0, -100, 0, -38)}"/>` +
      `<rect x="-28" y="-100" width="132" height="62" rx="28" fill="none" stroke="#ffe08a" stroke-width="3.2" opacity="0.6"/>` +
      `<rect x="14" y="-100" width="10" height="62" fill="#ffd166" opacity="0.9"/><rect x="56" y="-100" width="10" height="62" fill="#ffd166" opacity="0.9"/>` +
      `<path d="M-24 -88 C10 -96 60 -96 94 -88" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.28"/>` +
      // front plate & glowing lamp
      `<circle cx="104" cy="-69" r="28" fill="#22338a" stroke="#ffd166" stroke-width="4.4"/>` +
      `<circle cx="108" cy="-69" r="17" fill="#ffe08a"/><circle cx="108" cy="-69" r="10" fill="#fffbe6"/>` +
      // chimney
      `<path d="M56 -98 L52 -136 L78 -136 L72 -98 Z" fill="#2a3a8a"/><rect x="46" y="-144" width="38" height="11" rx="5.5" fill="#ffd166"/>` +
      // dome & whistle
      `<path d="M-6 -100 C-6 -122 22 -122 22 -100 Z" fill="#ffd166"/><circle cx="8" cy="-112" r="5" fill="#fff3c0"/>` +
      `<rect x="-22" y="-110" width="7" height="14" rx="3" fill="#ffd166"/>` +
      // cab
      `<rect x="-116" y="-134" width="90" height="96" rx="9" fill="${s.linAt([[0, "#5a7af0"], [0.5, "#3348b8"], [1, "#1a246e"]], -116, -134, -26, -38)}"/>` +
      `<path d="M-100 -80 L-100 -106 C-100 -122 -44 -122 -44 -106 L-44 -80 Z" fill="#ffe6a0" stroke="#ffd166" stroke-width="4"/>` +
      // conductor leaning out & waving
      `<circle cx="-74" cy="-98" r="16" fill="#ffd7b5"/>` +
      `<path d="M-90 -98 C-88 -116 -58 -116 -56 -100 C-64 -106 -80 -106 -90 -98 Z" fill="#5a3524"/>` +
      `<path d="M-88 -110 C-84 -124 -62 -124 -58 -110 Z" fill="#e83a4a"/><path d="M-68 -112 C-52 -112 -40 -108 -36 -102 C-48 -104 -58 -104 -66 -104 Z" fill="#b82a3a"/>` +
      `<circle cx="-68" cy="-111" r="3.4" fill="#ffd166"/>` +
      happyEyes(-74, -97, 6, 0.9, "#3a2218", 1.9) + smile(-74, -89, 0.9, "#a84a3a", true) +
      `<circle cx="-84" cy="-90" r="3" fill="#ff8a8a" opacity="0.55"/>` +
      `<path d="M-58 -86 C-46 -82 -36 -90 -30 -102" fill="none" stroke="#e83a4a" stroke-width="10" stroke-linecap="round"/><circle cx="-28" cy="-105" r="6.5" fill="#ffd7b5"/>` +
      // roof
      `<path d="M-126 -132 C-128 -158 -12 -160 -10 -132 Z" fill="#c8385a"/>` +
      `<path d="M-122 -134 C-80 -148 -40 -148 -14 -136" fill="none" stroke="#ffe08a" stroke-width="5.5" opacity="0.85" stroke-linecap="round"/>` +
      `<rect x="-70" y="-154" width="5" height="16" fill="#ffd166"/><circle cx="-67.5" cy="-158" r="12" fill="#ffe08a"/><circle cx="-67.5" cy="-158" r="6" fill="#fffbe6"/>` +
      // side star emblem
      `<circle cx="38" cy="-69" r="19" fill="#22338a" opacity="0.7"/><circle cx="38" cy="-69" r="19" fill="none" stroke="#ffd166" stroke-width="3"/>` + star5(38, -69, 12, "#ffe08a", 0.98) +
      // sparkle trim
      `<circle cx="-108" cy="-50" r="4" fill="#ffe08a"/><circle cx="-30" cy="-44" r="4" fill="#ffe08a"/>` +
      `</g>`,
  );
  // headlight beam
  s.add(lightShaft(s, [[510, 484], [608, 452], [608, 548]], "#ffe6a0", 0.42, 10));
  s.add(s.halo(518, 492, 48, "#ffe08a", 0.65, 0.4));

  // starry steam puffs from the chimney
  const puffs: Array<[number, number, number, string, number]> = [
    [448, 406, 34, "#f2e6ff", 0.82],
    [424, 372, 46, "#d8e0ff", 0.7],
    [388, 336, 58, "#c8d6ff", 0.58],
    [344, 304, 70, "#b8c8ff", 0.46],
    [292, 280, 80, "#a8b8ff", 0.34],
  ];
  for (const [px, py, pw, pc, po] of puffs) {
    s.add(
      s.halo(px, py, pw * 1.1, "#ffe6c0", po * 0.45, 0.4),
      cloud(px, py, pw, pc, po),
    );
  }
  s.add(
    star5(430, 356, 10, "#ffe08a", 0.95),
    star5(366, 314, 11, "#fff0c0", 0.9),
    star5(404, 400, 8, "#ffe08a", 0.9),
    sparkle(468, 372, 8, "#fff6dc", 0.9),
    sparkle(328, 286, 9, "#fff6dc", 0.85),
    sparkle(280, 318, 7, "#ffe6a8", 0.8),
  );

  // foreground clouds & mist
  s.add(
    cloudBank(772, 16, 300, "#1e1250", 0.6, 820, 0.95),
    cloudBank(794, 12, 220, "#120a38", 2.4, 820, 0.92),
    dust(9102, 32, [60, 520], [560, 760], 120, ["#ffe6a8", "#ffb3d0", "#9ff0ff"], { rMax: 2.6, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }),
    note(152, 384, 1.0, "#ffe6a8", { rot: -12, opacity: 0.85 }),
    note(236, 440, 0.8, "#9ff0ff", { type: "beamed", rot: 10, opacity: 0.8 }),
  );
  s.vignette(0.42, "#05041e");
}

/* ================================================================== */
/* 92 — The Saturn Swimmer                                             */
/* ================================================================== */

export function card92(s: Scene): void {
  const bg = s.lin([
    [0, "#080f3e"],
    [0.28, "#12286e"],
    [0.56, "#1c4e9a"],
    [0.8, "#1e6ea8"],
    [1, "#0e2e62"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(450, 390, 330, "#ff8ab0", 0.34, 0.45),
    s.halo(140, 230, 240, "#5fd4e8", 0.24, 0.45),
    s.halo(300, 700, 300, "#3ad8d0", 0.22, 0.45),
  );
  s.add(starfield(9201, 80, [0, 0, 600, 620], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffd0e8"], { rMax: 2, sparkle: 0.24, sparkleR: 6 }));
  s.add(
    waveBand(140, 24, 320, s.lin([[0, "#5fd4e8", 0.2], [1, "#5fd4e8", 0]], 0, 0, 0, 1), 0.5, 820),
    waveBand(640, 24, 300, "#ff6a9a", 1.8, 820, { opacity: 0.14 }),
  );

  // distant planet & ring buoy "pool floats"
  s.add(
    dot(96, 130, 26, s.radAt([[0, "#e6dcff"], [0.55, "#9a8aff"], [1, "#4a2a8a"]], 88, 122, 34)),
    `<ellipse cx="96" cy="130" rx="44" ry="11" fill="none" stroke="#ffd166" stroke-width="3.6" opacity="0.85" transform="rotate(-18 96 130)"/>`,
    star5(520, 116, 10, "#fff0c0", 0.9),
    sparkle(566, 204, 8, "#fff6dc", 0.9),
    sparkle(44, 262, 7, "#fff6dc", 0.85),
  );

  // Saturn rings (back halves)
  const sat: Pt = [432, 400];
  const rings = [
    { rx: 344, ry: 88, rot: -17, color: "#ff9ab8", hi: "#ffe0c8", w: 24 },
    { rx: 314, ry: 79, rot: -17, color: "#ffd6a0", hi: "#fff6dc", w: 13 },
    { rx: 290, ry: 72, rot: -17, color: "#5fd4e8", hi: "#d6fbff", w: 8 },
  ];
  for (const r of rings) {
    s.add(
      `<ellipse cx="${sat[0]}" cy="${sat[1]}" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${r.color}" stroke-width="${r.w}" transform="rotate(${r.rot} ${sat[0]} ${sat[1]})" opacity="0.95"/>`,
      `<ellipse cx="${sat[0]}" cy="${sat[1]}" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${r.hi}" stroke-width="${f(Math.max(2, r.w * 0.28))}" transform="rotate(${r.rot} ${sat[0]} ${sat[1]})" opacity="0.75"/>`,
    );
  }

  // SATURN
  const satFill = s.rad([[0, "#fff4dc"], [0.32, "#ffc6a0"], [0.68, "#ec7f9e"], [0.92, "#9a4a9e"], [1, "#5a2a8a"]], 0.34, 0.28, 0.84);
  const satClip = s.clipRaw(`<circle cx="${sat[0]}" cy="${sat[1]}" r="152"/>`);
  s.add(
    s.halo(sat[0], sat[1], 220, "#ffc09a", 0.4, 0.42),
    `<circle cx="${sat[0]}" cy="${sat[1]}" r="152" fill="${satFill}"/>`,
    `<g clip-path="${satClip}">` +
      `<path d="M270 328 C340 300 500 306 590 340 L590 372 C500 340 340 334 270 360 Z" fill="#fff3d4" opacity="0.42"/>` +
      `<path d="M272 412 C350 438 500 432 596 398 L596 434 C500 470 350 474 272 446 Z" fill="#ff9a7a" opacity="0.36"/>` +
      `<path d="M280 502 C360 526 500 520 588 486 L588 530 C500 560 350 566 280 540 Z" fill="#b85ab8" opacity="0.32"/>` +
      `<path d="M286 300 C308 268 350 252 396 248" fill="none" stroke="#fff" stroke-width="10" opacity="0.4" stroke-linecap="round"/>` +
      `</g>`,
  );
  // ring lane floats (swimming lane beads along the back arc)
  const ringPt = (cx: number, cy: number, rx: number, ry: number, rotDeg: number, t: number): Pt => {
    const r = (rotDeg * Math.PI) / 180;
    const a = (t * Math.PI) / 180;
    return [
      cx + rx * Math.cos(a) * Math.cos(r) - ry * Math.sin(a) * Math.sin(r),
      cy + rx * Math.cos(a) * Math.sin(r) + ry * Math.sin(a) * Math.cos(r),
    ];
  };
  let floats = "";
  for (let i = 0; i < 20; i++) {
    const p = ringPt(sat[0], sat[1], 344, 88, -17, 188 + i * 8.4);
    floats += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="7.5" fill="${i % 2 ? "#fff6ea" : "#ff5a7a"}" stroke="#ffe08a" stroke-width="2"/>`;
  }
  s.add(floats);

  // front arcs of rings
  for (const r of rings) {
    s.add(
      strokePath(ringArc(sat[0], sat[1], r.rx, r.ry, r.rot, 182, 358), r.color, r.w, 'opacity="0.97"'),
      strokePath(ringArc(sat[0], sat[1], r.rx, r.ry, r.rot, 182, 358), r.hi, Math.max(2, r.w * 0.28), 'opacity="0.8"'),
    );
  }
  // wave shimmer along the ring water
  s.add(
    strokePath("M84 506 C160 496 230 476 300 458", "#d6fbff", 4, 'opacity="0.6" stroke-dasharray="14 12"'),
    strokePath("M380 452 C450 436 520 420 590 402", "#fff6dc", 4, 'opacity="0.55" stroke-dasharray="12 14"'),
    sparkle(116, 494, 9, "#fff6dc", 0.9),
    sparkle(548, 420, 9, "#fff6dc", 0.9),
  );

  // SWIMMER gliding left through the rings
  s.add(s.halo(278, 440, 200, "#5fd4e8", 0.34, 0.42));
  s.add(
    `<g transform="translate(286 430) rotate(15) scale(1.12)">` +
      // flippers
      `<g transform="translate(102 -16) rotate(-20)"><path d="M-4 -7 C24 -24 58 -24 80 -8 C58 2 28 8 -4 8 Z" fill="#ff7a6a"/><path d="M4 -1 C26 -6 48 -10 68 -10" stroke="#ffd0c0" stroke-width="2.6" opacity="0.65" fill="none" stroke-linecap="round"/><path d="M10 -4 L10 6 M32 -10 L32 2 M54 -12 L54 -2" stroke="#d84a4a" stroke-width="2.4" opacity="0.5"/></g>` +
      `<g transform="translate(96 24) rotate(14) scale(0.9)"><path d="M-4 -7 C24 -24 58 -24 80 -8 C58 2 28 8 -4 8 Z" fill="#ff8a7a"/><path d="M4 -1 C26 -6 48 -10 68 -10" stroke="#ffd0c0" stroke-width="2.6" opacity="0.65" fill="none" stroke-linecap="round"/></g>` +
      // legs
      `<path d="M40 -8 C64 -12 84 -16 100 -18" stroke="#f6c29a" stroke-width="16" stroke-linecap="round" fill="none"/>` +
      `<path d="M40 8 C62 16 80 22 94 26" stroke="#f0b88a" stroke-width="16" stroke-linecap="round" fill="none"/>` +
      // torso base skin
      `<ellipse cx="10" cy="0" rx="48" ry="26" fill="#ffd0a8"/>` +
      // swimsuit: coral trunks + teal top
      `<path d="M14 -27 L58 -20 C62 -6 60 8 54 20 L14 27 C4 18 -2 8 -2 0 C-2 -10 4 -20 14 -27 Z" fill="#ff7a6a"/>` +
      `<path d="M14 -25 C22 -8 22 8 14 25" fill="none" stroke="#ffe08a" stroke-width="6" opacity="0.9"/>` +
      `<path d="M-40 -14 C-30 -24 -12 -27 4 -26 L2 26 C-16 27 -34 22 -44 12 C-48 4 -48 -6 -40 -14 Z" fill="#2ec4b6"/>` +
      `<path d="M-44 -2 C-28 -6 -10 -6 2 -4 M-43 6 C-28 2 -12 2 2 4" fill="none" stroke="#9ff0e4" stroke-width="3.4" opacity="0.75"/>` +
      star5(-22, -11, 8, "#fff0b8", 0.95) +
      // arms reaching forward (toward -x)
      `<path d="M-26 -18 C-56 -30 -86 -40 -112 -44" fill="none" stroke="#f6c29a" stroke-width="14" stroke-linecap="round"/>` +
      `<circle cx="-117" cy="-45" r="9.5" fill="#ffd0a8"/>` +
      `<path d="M-26 14 C-54 24 -82 30 -110 34" fill="none" stroke="#f0b88a" stroke-width="14" stroke-linecap="round"/>` +
      `<circle cx="-115" cy="35" r="9.5" fill="#ffd0a8"/>` +
      `<path d="M-56 -28 L-54 -4 M-54 -4 L-64 4" fill="none" stroke="#d89a6a" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>` +
      // head
      `<circle cx="-56" cy="-4" r="26" fill="#ffd0a8"/>` +
      // swim cap
      `<path d="M-82 -8 C-82 -34 -50 -40 -32 -20 C-44 -26 -66 -24 -74 -4 Z" fill="#ff7a6a"/>` +
      `<path d="M-78 -12 C-74 -26 -60 -32 -46 -30" fill="none" stroke="#ffd0c0" stroke-width="4" opacity="0.6" stroke-linecap="round"/>` +
      star5(-58, -26, 6.5, "#ffe08a", 0.95) +
      // goggles
      `<path d="M-82 -8 L-32 -8" stroke="#2a6a9a" stroke-width="5" opacity="0.85"/>` +
      `<circle cx="-67" cy="-6" r="12" fill="#bfeeff" stroke="#ffd166" stroke-width="4.5"/><circle cx="-45" cy="-6" r="12" fill="#bfeeff" stroke="#ffd166" stroke-width="4.5"/>` +
      `<circle cx="-70" cy="-7" r="3" fill="#2a2238"/><circle cx="-48" cy="-7" r="3" fill="#2a2238"/>` +
      `<path d="M-74 -12 A8 8 0 0 1 -66 -15 M-52 -12 A8 8 0 0 1 -44 -15" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>` +
      `<path d="M-62 -4 L-50 -4" stroke="#ffd166" stroke-width="3.4"/>` +
      // smile & cheeks
      `<path d="M-60 12 Q-55 18 -49 12" fill="none" stroke="#a84a3a" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="-76" cy="10" r="4.4" fill="#ff8a8a" opacity="0.55"/><circle cx="-36" cy="10" r="4.4" fill="#ff8a8a" opacity="0.55"/>` +
      // bubble helmet
      `<circle cx="-54" cy="-4" r="46" fill="${s.rad([[0, "#ffffff", 0.05], [0.7, "#9fe0ff", 0.12], [1, "#d6f8ff", 0.34]], 0.36, 0.3, 0.75)}" stroke="#d6f8ff" stroke-width="4.5"/>` +
      `<path d="M-86 -24 A38 38 0 0 1 -58 -40" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M-16 -14 A38 38 0 0 1 -14 -2" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity="0.5"/>` +
      sparkle(-24, -40, 8, "#fffbe6", 0.9) +
      `</g>`,
  );
  // bubbles trailing from helmet + splash droplets
  s.add(
    `<circle cx="178" cy="382" r="15" fill="#bfeeff" opacity="0.25" stroke="#d6f8ff" stroke-width="3"/><path d="M170 376 A9 9 0 0 1 178 371" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>`,
    `<circle cx="148" cy="342" r="11" fill="#bfeeff" opacity="0.22" stroke="#d6f8ff" stroke-width="2.6"/><path d="M142 338 A6 6 0 0 1 148 334" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>`,
    `<circle cx="122" cy="388" r="7.5" fill="#bfeeff" opacity="0.25" stroke="#d6f8ff" stroke-width="2.2"/>`,
    `<circle cx="116" cy="312" r="6" fill="#bfeeff" opacity="0.3" stroke="#d6f8ff" stroke-width="2"/>`,
    `<circle cx="92" cy="346" r="4.6" fill="#bfeeff" opacity="0.35" stroke="#d6f8ff" stroke-width="1.8"/>`,
    // splash droplets off flippers
    `<path d="M410 508 C434 502 452 490 462 472" fill="none" stroke="#d6fbff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M398 534 C426 540 450 532 466 518" fill="none" stroke="#9fe8ff" stroke-width="4.4" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M380 552 C402 564 426 566 446 558" fill="none" stroke="#6fd8f8" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
    dot(468, 464, 6, "#d6fbff", 0.9), dot(480, 486, 4.4, "#9fe8ff", 0.85), dot(478, 530, 5, "#d6fbff", 0.85),
    dot(456, 552, 4, "#9fe8ff", 0.85), dot(496, 508, 3.6, "#d6fbff", 0.8), dot(418, 470, 4.4, "#9fe8ff", 0.8),
    // speed lines
    `<path d="M312 486 L372 506 M328 466 L388 488 M300 512 L348 528" stroke="#bfeeff" stroke-width="3.4" stroke-linecap="round" opacity="0.5"/>`,
    sparkle(452, 500, 10, "#fffbe6", 0.92),
    sparkle(496, 464, 7, "#d6fbff", 0.88),
  );

  // ring-buoy floats (pool rings) drifting in space
  const buoy = (x: number, y: number, r: number, c1: string, c2: string, rot: number): string =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    `<circle r="${r}" fill="none" stroke="${c1}" stroke-width="${f(r * 0.5)}"/>` +
    `<circle r="${r}" fill="none" stroke="${c2}" stroke-width="${f(r * 0.5)}" stroke-dasharray="${f(r * 0.86)} ${f(r * 0.86)}"/>` +
    `<circle r="${f(r * 0.74)}" fill="none" stroke="#fff" stroke-width="2.4" opacity="0.4"/>` +
    `<circle r="${f(r * 0.26)}" fill="none" stroke="#fff" stroke-width="2.4" opacity="0.4"/>` +
    `</g>`;
  s.add(
    buoy(74, 206, 27, "#ff7a8a", "#fff6ea", -15),
    buoy(540, 640, 23, "#5fd4e8", "#fff6ea", 20),
  );
  s.add(
    star5(80, 596, 10, "#ffe08a", 0.9),
    sparkle(530, 286, 8, "#fff6dc", 0.9),
    sparkle(336, 180, 8, "#fff6dc", 0.85),
  );

  // starry water waves along the bottom
  s.add(
    waveBand(700, 16, 260, s.linAt([[0, "#2a78b8"], [1, "#123a7a"]], 0, 690, 0, 800), 0.4, 820, { opacity: 0.85 }),
    waveBand(732, 14, 220, s.linAt([[0, "#1e5a9a"], [1, "#0c2658"]], 0, 720, 0, 800), 1.8, 820, { opacity: 0.9 }),
    waveBand(768, 12, 200, s.linAt([[0, "#163f78"], [1, "#08183c"]], 0, 760, 0, 800), 0.9, 820, { opacity: 0.95 }),
    strokePath("M20 706 C90 696 150 716 220 706 C290 696 350 714 420 704 C490 696 550 712 590 704", "#bfeeff", 3, 'opacity="0.45" stroke-dasharray="3 12"'),
    strokePath("M40 742 C110 734 170 750 240 742 C320 734 380 750 460 740 C520 734 560 744 588 740", "#8fe0ff", 2.6, 'opacity="0.38" stroke-dasharray="3 14"'),
    star5(96, 726, 9, "#ffe08a", 0.85), sparkle(510, 716, 8, "#fff6dc", 0.85),
    dust(9202, 28, [60, 560], [560, 740], 100, ["#d6fbff", "#9fe8ff", "#fff6dc"], { rMax: 2.6, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }),
  );
  s.vignette(0.38, "#050a28");
}

/* ================================================================== */
/* 93 — Cosmic Bakery                                                  */
/* ================================================================== */

export function card93(s: Scene): void {
  const wall = s.lin([
    [0, "#161442"],
    [0.35, "#26205e"],
    [0.7, "#3a2868"],
    [1, "#2a1a4e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // subtle wallpaper stars/dots
  let paper = "";
  const prand = rng(9301);
  for (let i = 0; i < 40; i++) {
    const x = prand() * 600;
    const y = prand() * 640;
    paper += i % 3 === 0 ? star5(x, y, 5, "#ffe0a0", 0.22) : dot(x, y, 2, "#ffe0a0", 0.22);
  }
  s.add(paper);
  s.add(s.halo(140, 590, 250, "#ffb347", 0.36, 0.42), s.halo(310, 190, 190, "#5fd4e8", 0.18, 0.42));

  // arched window to space
  const winD = "M210 322 L210 150 C210 70 300 46 300 46 C300 46 390 70 390 150 L390 322 Z";
  const winClip = s.clipRaw(`<path d="${winD}"/>`);
  s.add(
    `<path d="${winD}" fill="${s.lin([[0, "#081040"], [0.55, "#1c2a7a"], [1, "#4a2a8a"]])}"/>`,
    `<g clip-path="${winClip}">` +
      starfield(9302, 34, [206, 46, 396, 320], ["#fff6d8", "#ffe6b0", "#bfe0ff"], { rMax: 1.8, sparkle: 0.3, sparkleR: 5 }) +
      s.halo(340, 186, 90, "#ff8ab0", 0.35, 0.42) +
      dot(342, 190, 32, s.radAt([[0, "#fff0d8"], [0.45, "#ffb0a0"], [0.8, "#e06a9a"], [1, "#7a3a9a"]], 334, 180, 42)) +
      `<ellipse cx="342" cy="190" rx="56" ry="14" fill="none" stroke="#ffe08a" stroke-width="4" opacity="0.9" transform="rotate(-18 342 190)"/>` +
      star5(244, 122, 11, "#fff0c0", 0.95) +
      sparkle(262, 248, 9, "#fff6dc", 0.9) +
      sparkle(360, 90, 8, "#fff6dc", 0.85) +
      `</g>`,
    `<path d="${winD}" fill="none" stroke="#f0c078" stroke-width="13"/>`,
    `<path d="${winD}" fill="none" stroke="#ffe6b0" stroke-width="3.4" opacity="0.7"/>`,
    `<path d="M300 48 L300 322 M210 190 L390 190 M210 268 L390 268" stroke="#f0c078" stroke-width="8"/>`,
    `<path d="M300 48 L300 322 M210 190 L390 190" stroke="#ffe6b0" stroke-width="2.4" opacity="0.65"/>`,
    `<circle cx="300" cy="190" r="13" fill="#f0c078"/><circle cx="300" cy="190" r="6" fill="#ffe6b0"/>`,
    `<rect x="194" y="318" width="212" height="16" rx="7" fill="#e8a85a"/>`,
    `<rect x="194" y="318" width="212" height="5" rx="2.5" fill="#ffe6b0" opacity="0.7"/>`,
  );

  // wall shelves with jars (right of window)
  s.add(
    `<rect x="448" y="228" width="142" height="12" rx="5" fill="#c98a4a"/><rect x="448" y="228" width="142" height="4" rx="2" fill="#ffd08a" opacity="0.65"/>`,
    `<path d="M466 240 L466 256 L476 240 Z M560 240 L560 256 L550 240 Z" fill="#a86a36"/>`,
    // jar of cookies
    `<rect x="460" y="176" width="40" height="52" rx="9" fill="#bfeeff" opacity="0.32" stroke="#d6f8ff" stroke-width="3"/>`,
    `<rect x="466" y="168" width="28" height="10" rx="4" fill="#e8724a"/>`,
    `<circle cx="472" cy="210" r="7" fill="#d99452"/><circle cx="488" cy="206" r="7" fill="#e8b06a"/><circle cx="480" cy="192" r="7" fill="#d99452"/><circle cx="472" cy="204" r="1.6" fill="#6a3a1a"/><circle cx="490" cy="200" r="1.6" fill="#6a3a1a"/>`,
    // jar of star sprinkles
    `<rect x="514" y="182" width="34" height="46" rx="8" fill="#bfeeff" opacity="0.32" stroke="#d6f8ff" stroke-width="3"/>`,
    `<rect x="518" y="174" width="26" height="10" rx="4" fill="#5fd4e8"/>`,
    star5(524, 210, 5, "#ffd166"), star5(534, 200, 5, "#ff8fab"), star5(538, 216, 4.4, "#9ff0e4"), star5(526, 196, 4, "#ff9f6b"),
    // second shelf
    `<rect x="448" y="322" width="142" height="12" rx="5" fill="#c98a4a"/><rect x="448" y="322" width="142" height="4" rx="2" fill="#ffd08a" opacity="0.65"/>`,
    `<path d="M466 334 L466 350 L476 334 Z M560 334 L560 350 L550 334 Z" fill="#a86a36"/>`,
    // stack of bowls & tiny plant
    `<path d="M466 322 C466 302 508 302 508 322 Z" fill="#5fd4e8"/><path d="M470 312 C478 308 496 308 504 312" fill="none" stroke="#d6fbff" stroke-width="3" opacity="0.7"/>`,
    `<path d="M516 318 L552 318 L548 296 L520 296 Z" fill="#ff8fab"/><rect x="514" y="314" width="40" height="8" rx="4" fill="#ffb3c6"/>` + leaf(536, 296, 22, -100, "#3aa85e", "#8ff0a8") + leaf(536, 296, 20, -48, "#3aa85e", "#8ff0a8"),
    // hooks with whisk & rolling pin
    `<path d="M470 268 L470 286 M470 286 C464 296 472 304 478 298 M478 298 C484 294 482 286 478 286 M470 286 C470 300 478 302 482 296" fill="none" stroke="#e8e0f4" stroke-width="3.4" stroke-linecap="round"/>`,
    `<rect x="520" y="274" width="52" height="14" rx="7" fill="#e8b06a" transform="rotate(-12 546 281)"/><rect x="510" y="280" width="12" height="8" rx="4" fill="#c98a4a"/><rect x="566" y="268" width="12" height="8" rx="4" fill="#c98a4a"/>`,
  );

  // checker floor
  s.add(
    `<rect x="0" y="650" width="600" height="150" fill="#f6e2c0"/>`,
  );
  let tiles = "";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 10; c++) {
      if ((r + c) % 2 === 0) {
        const y = 650 + r * 38;
        const w = 60 + r * 8;
        const x = c * 66 - r * 12 - 10;
        tiles += `<rect x="${x}" y="${y}" width="${w}" height="39" fill="#2a8a9a" opacity="0.8"/>`;
      }
    }
  }
  s.add(tiles);
  s.add(`<rect x="0" y="650" width="600" height="10" fill="#c98a4a" opacity="0.65"/>`);
  // oval rug
  s.add(
    ellipse(316, 742, 168, 46, "#c8385a"),
    ellipse(316, 742, 148, 37, "#e86a7a"),
    ellipse(316, 742, 148, 37, "none", 'stroke="#ffe6b0" stroke-width="4" stroke-dasharray="10 9" opacity="0.8"'),
    star5(316, 742, 16, "#ffe08a", 0.85),
  );

  // BRICK OVEN (left)
  const ovenFill = s.linAt([[0, "#f08a6a"], [0.45, "#d0565e"], [1, "#7a2a4a"]], 12, 454, 224, 662);
  s.add(
    s.halo(118, 590, 190, "#ffb347", 0.5, 0.42),
    // chimney
    `<rect x="88" y="336" width="44" height="140" rx="8" fill="#8a3a4e"/><rect x="80" y="326" width="60" height="16" rx="6" fill="#c85a5a"/><rect x="92" y="352" width="10" height="118" fill="#ff9a7a" opacity="0.3"/>`,
    // dome body
    `<path d="M8 662 L8 566 C8 464 64 438 118 438 C172 438 228 464 228 566 L228 662 Z" fill="${ovenFill}"/>`,
    // brick pattern
    `<g opacity="0.28" fill="none" stroke="#ffe0c0" stroke-width="3">` +
      `<path d="M10 606 C70 596 170 596 226 606 M10 634 C70 624 170 624 226 634"/>` +
      `<path d="M22 564 C76 556 160 556 214 564 M40 518 C84 510 152 510 196 518 M62 482 C92 476 144 476 174 482"/>` +
      `<path d="M76 584 L76 604 M140 582 L140 600 M100 610 L100 632 M168 612 L168 632 M52 610 L52 632 M192 586 L192 604 M112 540 L112 562 M162 542 L162 562 M58 500 L58 518 M86 468 L86 486"/>` +
      `</g>`,
    // oven mouth
    `<path d="M56 656 L56 592 C56 548 180 548 180 592 L180 656 Z" fill="#3a1428" stroke="#ffd166" stroke-width="9"/>`,
    `<path d="M70 650 L70 596 C70 562 166 562 166 596 L166 650 Z" fill="${s.radAt([[0, "#fff6c8"], [0.35, "#ffd166"], [0.68, "#ff8a3a"], [1, "#c83a2e"]], 118, 632, 74)}"/>`,
    // flames inside
    `<path d="M86 648 C78 624 94 612 102 592 C112 612 120 620 124 632 C132 616 140 606 146 598 C154 622 160 634 152 648 Z" fill="#ff7a3a" opacity="0.9"/>`,
    `<path d="M98 648 C92 632 102 622 108 608 C116 622 124 630 128 638 C134 628 140 622 144 618 C148 634 148 642 142 648 Z" fill="#fff0a8" opacity="0.92"/>`,
    // baking rack with cookies in the oven
    `<path d="M72 630 L164 630 M86 630 L86 648 M150 630 L150 648" stroke="#8a3a2a" stroke-width="4"/>`,
    `<circle cx="102" cy="622" r="11" fill="#e8b06a"/><circle cx="102" cy="622" r="6.5" fill="#ff8fb0"/><circle cx="136" cy="622" r="11" fill="#e8b06a"/><circle cx="136" cy="622" r="6.5" fill="#9ff0e4"/>`,
    // oven door flap
    `<path d="M56 654 L180 654 L168 674 L68 674 Z" fill="#c8d2ea"/><path d="M70 660 L166 660" stroke="#fff" stroke-width="3" opacity="0.6"/>`,
    // knobs
    `<circle cx="84" cy="492" r="10" fill="#ffe08a" stroke="#8a3a2e" stroke-width="3"/><path d="M84 486 L84 492" stroke="#8a3a2e" stroke-width="3" stroke-linecap="round"/>`,
    `<circle cx="152" cy="492" r="10" fill="#ffe08a" stroke="#8a3a2e" stroke-width="3"/><path d="M146 494 L152 490" stroke="#8a3a2e" stroke-width="3" stroke-linecap="round"/>`,
    // feet
    `<rect x="36" y="662" width="26" height="14" rx="5" fill="#5a2444"/><rect x="174" y="662" width="26" height="14" rx="5" fill="#5a2444"/>`,
  );
  // oven smoke / steam with stars
  s.add(
    s.halo(112, 292, 54, "#ffd166", 0.35, 0.42),
    cloud(112, 308, 56, "#f2e6ff", 0.7),
    cloud(88, 266, 42, "#e6dcff", 0.55),
    cloud(142, 238, 34, "#ffd8e8", 0.42),
    star5(126, 286, 8, "#ffe08a", 0.9),
    star5(78, 240, 7, "#fff0c0", 0.85),
    sparkle(150, 214, 7, "#fff6dc", 0.8),
  );

  // planet cookie helper
  const cookie = (x: number, y: number, r: number, icing: string, ringC: string, face = false, rot = 0): string =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    `<ellipse cx="0" cy="0" rx="${f(r * 1.62)}" ry="${f(r * 0.44)}" fill="none" stroke="${ringC}" stroke-width="${f(Math.max(3, r * 0.2))}" transform="rotate(-18)"/>` +
    `<circle r="${r}" fill="#e8b06a"/><circle r="${f(r * 0.94)}" fill="#f2c47e"/>` +
    `<circle r="${f(r * 0.76)}" fill="${icing}"/>` +
    (face
      ? `<circle cx="${f(-r * 0.26)}" cy="${f(-r * 0.08)}" r="${f(r * 0.1)}" fill="#4a2a3a"/><circle cx="${f(r * 0.26)}" cy="${f(-r * 0.08)}" r="${f(r * 0.1)}" fill="#4a2a3a"/><path d="M${f(-r * 0.18)} ${f(r * 0.2)} Q0 ${f(r * 0.42)} ${f(r * 0.18)} ${f(r * 0.2)}" fill="none" stroke="#4a2a3a" stroke-width="${f(Math.max(1.6, r * 0.08))}" stroke-linecap="round"/>`
      : `<circle cx="${f(-r * 0.34)}" cy="${f(-r * 0.2)}" r="${f(r * 0.1)}" fill="#fff6dc"/><circle cx="${f(r * 0.3)}" cy="${f(r * 0.24)}" r="${f(r * 0.1)}" fill="#ffd166"/><circle cx="${f(r * 0.16)}" cy="${f(-r * 0.36)}" r="${f(r * 0.08)}" fill="#ff6b8a"/><circle cx="${f(-r * 0.2)}" cy="${f(r * 0.3)}" r="${f(r * 0.08)}" fill="#5fd4e8"/>`) +
    `<ellipse cx="${f(-r * 0.3)}" cy="${f(-r * 0.42)}" rx="${f(r * 0.3)}" ry="${f(r * 0.14)}" fill="#fff" opacity="0.35"/>` +
    `</g>`;

  // CHEF (center, facing left, holding tray of cookies)
  s.add(
    `<g transform="translate(356 716) scale(2.05)">` +
      `<ellipse cx="0" cy="2" rx="24" ry="5.5" fill="#2a1238" opacity="0.35"/>` +
      // legs & shoes
      `<path d="M-6 -18 L-8 -4 M6 -18 L8 -4" stroke="#3a3a6a" stroke-width="8" stroke-linecap="round"/>` +
      `<ellipse cx="-9" cy="-1" rx="8" ry="4.4" fill="#2a1a3a"/><ellipse cx="9" cy="-1" rx="8" ry="4.4" fill="#2a1a3a"/>` +
      // white coat body
      `<path d="M-15 -16 C-18 -34 -14 -50 0 -52 C14 -50 18 -34 15 -16 Z" fill="#fff6ec"/>` +
      `<path d="M-15 -16 C-18 -34 -14 -50 0 -52 C14 -50 18 -34 15 -16 Z" fill="${s.lin([[0, "#ffffff", 0.35], [1, "#c8b8e0", 0.3]])}"/>` +
      // coral apron
      `<path d="M-11 -34 L11 -34 L13 -12 C4 -8 -4 -8 -13 -12 Z" fill="#ff7a6a"/>` +
      `<path d="M-8 -40 L-8 -32 M8 -40 L8 -32" stroke="#ff7a6a" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M-6 -26 L6 -26 L6 -18 L-6 -18 Z" fill="#ffd0c0" opacity="0.65"/>` + star5(0, -22, 3.6, "#ffe08a", 0.95) +
      // right arm raised holding star cookie
      `<path d="M12 -40 C22 -42 28 -50 30 -58" fill="none" stroke="#fff6ec" stroke-width="7.4" stroke-linecap="round"/>` +
      `<circle cx="31" cy="-60" r="5" fill="#ffd7b5"/>` +
      `<g transform="translate(35 -70) rotate(14)">` + star5(0, 0, 10, "#ffd166") + `<circle cx="-2.6" cy="-2" r="1.4" fill="#8a5a2a"/><circle cx="3" cy="-1" r="1.4" fill="#8a5a2a"/></g>` +
      // left arm extending left holding tray
      `<path d="M-12 -40 C-24 -42 -36 -44 -46 -48" fill="none" stroke="#fff6ec" stroke-width="7.4" stroke-linecap="round"/>` +
      `<circle cx="-48" cy="-49" r="5" fill="#ffd7b5"/>` +
      // head
      `<circle cx="0" cy="-62" r="12.5" fill="#ffd7b5"/>` +
      `<path d="M-12 -64 C-11 -76 11 -76 12 -64 C6 -70 -6 -70 -12 -64 Z" fill="#6a3a2a"/>` +
      happyEyes(0, -62, 4.6, 0.95, "#3a2218", 2) +
      // moustache + smile
      `<path d="M-6 -55 C-3 -58 0 -55 0 -55 C0 -55 3 -58 6 -55 C4 -52 1 -53 0 -54 C-1 -53 -4 -52 -6 -55 Z" fill="#6a3a2a"/>` +
      `<path d="M-2.4 -50 Q0 -47.6 2.4 -50" fill="none" stroke="#a84a3a" stroke-width="1.8" stroke-linecap="round"/>` +
      `<circle cx="-8" cy="-57" r="2.2" fill="#ff8a8a" opacity="0.55"/><circle cx="8" cy="-57" r="2.2" fill="#ff8a8a" opacity="0.55"/>` +
      // chef toque
      `<path d="M-12 -72 L-14 -84 C-22 -88 -22 -100 -12 -102 C-10 -112 12 -112 14 -102 C24 -100 24 -88 14 -84 L12 -72 Z" fill="#fff8f0"/>` +
      `<path d="M-12 -74 C-4 -70 4 -70 12 -74" fill="none" stroke="#e0d0e8" stroke-width="3"/>` +
      `<path d="M-14 -86 C-8 -92 8 -92 14 -84" fill="none" stroke="#e0d0e8" stroke-width="2.4" opacity="0.7"/>` +
      star5(0, -80, 4.6, "#ff8a6a", 0.9) +
      `</g>`,
  );
  // tray of planet cookies in chef's hand
  s.add(
    `<ellipse cx="252" cy="626" rx="128" ry="12" fill="#1a1238" opacity="0.3"/>`,
    `<path d="M188 606 L306 602 L300 614 L194 618 Z" fill="#8a94b8"/>`,
    `<path d="M188 606 L306 602 L306 606 L188 610 Z" fill="#d6e0f4"/>`,
    cookie(212, 592, 20, "#ff8fb0", "#5fd4e8", false, -8),
    cookie(252, 586, 22, "#9ff0e4", "#ffd166", true, 4),
    cookie(290, 588, 18, "#ffe08a", "#ff8fab", false, 10),
    sparkle(232, 566, 7, "#fff6dc", 0.9),
    sparkle(278, 560, 6, "#ffe6a8", 0.85),
  );

  // COUNTER (right) with cake stand & bakery props
  s.add(
    `<path d="M426 672 L600 672 L600 696 L418 696 Z" fill="#ffe6c0"/>`,
    `<path d="M426 672 L600 672 L600 678 L424 678 Z" fill="#fff6e0"/>`,
    `<rect x="428" y="694" width="172" height="106" fill="${s.linAt([[0, "#2a8a9a"], [0.5, "#1f6e86"], [1, "#133e5e"]], 428, 694, 600, 800)}"/>`,
    `<path d="M462 696 L462 800 M500 696 L500 800 M538 696 L538 800 M576 696 L576 800" stroke="#155068" stroke-width="4" opacity="0.7"/>`,
    `<rect x="428" y="694" width="172" height="9" fill="#ffd166"/>`,
    star5(516, 748, 22, "#ffe08a", 0.92),
    star5(470, 756, 9, "#9ff0e4", 0.85), star5(566, 764, 9, "#ff8fab", 0.85),
    // cake stand with cookies under glass dome
    `<ellipse cx="538" cy="668" rx="50" ry="10" fill="#c98a4a"/>`,
    `<rect x="532" y="636" width="12" height="32" fill="#e8b06a"/>`,
    `<ellipse cx="538" cy="634" rx="58" ry="12" fill="#ffe6c0"/><ellipse cx="538" cy="631" rx="58" ry="10" fill="#fff6e4"/>`,
    // glass dome
    `<path d="M484 626 C484 544 592 544 592 626 Z" fill="#bfeeff" opacity="0.22" stroke="#d6f8ff" stroke-width="4"/>`,
    `<path d="M496 604 C500 572 520 558 540 552" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    `<circle cx="538" cy="544" r="8" fill="#ffe6c0" stroke="#c98a4a" stroke-width="3"/>`,
    // stacked planet cookies
    cookie(538, 612, 24, "#ff8fb0", "#ffd166", true, -4),
    cookie(516, 600, 17, "#9ff0e4", "#ff8fab", false, -10),
    cookie(560, 598, 16, "#ffe08a", "#5fd4e8", false, 12),
    cookie(538, 588, 14, "#c8a0ff", "#ffd166", false, 0),
    // mixing bowl on counter left
    `<ellipse cx="450" cy="664" rx="23" ry="6" fill="#1a1238" opacity="0.3"/>`,
    `<path d="M428 646 C430 666 470 666 472 646 Z" fill="#5fd4e8"/><ellipse cx="450" cy="646" rx="22" ry="6" fill="#bfeeff"/><ellipse cx="450" cy="647" rx="17" ry="4.4" fill="#fff0c8"/>`,
    `<path d="M454 644 C460 634 465 626 468 618" stroke="#e8e0f4" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="470" cy="616" rx="4.4" ry="8" fill="none" stroke="#e8e0f4" stroke-width="2.8" transform="rotate(24 470 616)"/>`,
  );

  // foreground flour sack & rolling pin on floor left-bottom
  s.add(
    `<ellipse cx="60" cy="784" rx="52" ry="12" fill="#12102e" opacity="0.4"/>`,
    `<path d="M28 782 C18 748 26 716 44 706 L44 694 L52 704 L62 692 L66 706 L80 700 C98 720 102 756 92 782 Z" fill="#f2e2c4"/>`,
    `<path d="M44 706 C46 690 58 686 66 694 C60 692 54 696 52 704 Z" fill="#d9c4a0"/>`,
    `<path d="M36 722 C50 730 74 730 90 722" fill="none" stroke="#c98a4a" stroke-width="5"/>`,
    star5(62, 752, 18, "#ff8a6a", 0.92),
    // rolling pin
    `<g transform="rotate(-16 142 776)"><rect x="106" y="766" width="72" height="20" rx="10" fill="#e8b06a"/><rect x="92" y="771" width="18" height="10" rx="5" fill="#c98a4a"/><rect x="174" y="771" width="18" height="10" rx="5" fill="#c98a4a"/><path d="M116 771 L168 771" stroke="#ffe6b0" stroke-width="3" opacity="0.6"/></g>`,
  );

  // floating cookies & stars in the warm air
  s.add(
    s.halo(474, 418, 44, "#ffd166", 0.34, 0.42),
    cookie(474, 418, 23, "#ff8fb0", "#5fd4e8", false, -14),
    cookie(410, 372, 18, "#9ff0e4", "#ffd166", false, 12),
    cookie(536, 500, 16, "#ffe08a", "#ff8fab", true, 16),
    cookie(376, 444, 14, "#c8a0ff", "#ffd166", false, -8),
    `<path d="M444 396 C436 390 436 380 442 374 M504 446 C512 450 518 458 518 466" fill="none" stroke="#ffe6b0" stroke-width="3" stroke-linecap="round" opacity="0.55" stroke-dasharray="2 9"/>`,
    star5(572, 400, 9, "#ffe08a", 0.9),
    sparkle(404, 286, 8, "#fff6dc", 0.85),
    sparkle(452, 546, 7, "#fff6dc", 0.85),
    dust(9303, 28, [200, 380], [560, 640], 130, ["#ffe6a8", "#fff6dc", "#ffb3d0"], { rMax: 2.6, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }),
  );
  s.vignette(0.36, "#100826");
}

/* ================================================================== */
/* 94 — The Little Black Hole                                          */
/* ================================================================== */

export function card94(s: Scene): void {
  const bg = s.radAt(
    [
      [0, "#ffb35a"],
      [0.18, "#f0608a"],
      [0.42, "#7a2496"],
      [0.72, "#2a1058"],
      [1, "#090524"],
    ],
    300,
    420,
    580,
  );
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 420, 330, "#ff8a5a", 0.42, 0.42));
  s.add(starfield(9401, 80, [0, 0, 600, 800], ["#fff6d8", "#ffe6b0", "#ffc8e0", "#bfe0ff"], { rMax: 2, sparkle: 0.26, sparkleR: 6 }));

  // big swirling nebula arms (curved pinwheel ribbons around the hole)
  const armCols = [
    ["#ffd166", 30],
    ["#ff7a9a", 120],
    ["#b088ff", 210],
    ["#5fd4e8", 300],
  ] as const;
  let arms = "";
  for (const [c, ang] of armCols) {
    const g = s.linAt([[0, c, 0], [0.35, c, 0.42], [0.7, c, 0.28], [1, c, 0]], 240, 360, 590, 230);
    arms +=
      `<g transform="rotate(${ang} 300 420)">` +
      `<path d="M238 372 C296 288 404 224 604 246 C500 268 420 306 356 368 C326 396 292 426 262 440 Z" fill="${g}" filter="${s.blur(5)}"/>` +
      `</g>`;
  }
  s.add(arms);

  // accretion disc behind the hole
  const bh: Pt = [300, 420];
  const disc = [
    { rx: 226, ry: 76, rot: -13, color: "#ff8a4a", hi: "#ffe08a", w: 30 },
    { rx: 194, ry: 62, rot: -13, color: "#ffd166", hi: "#fff6d8", w: 18 },
    { rx: 164, ry: 50, rot: -13, color: "#ff5a9a", hi: "#ffd0e0", w: 12 },
  ];
  for (const d of disc) {
    s.add(
      `<ellipse cx="${bh[0]}" cy="${bh[1]}" rx="${d.rx}" ry="${d.ry}" fill="none" stroke="${d.color}" stroke-width="${d.w}" opacity="0.92" transform="rotate(${d.rot} ${bh[0]} ${bh[1]})" filter="${s.blur(1.5)}"/>`,
      `<ellipse cx="${bh[0]}" cy="${bh[1]}" rx="${d.rx}" ry="${d.ry}" fill="none" stroke="${d.hi}" stroke-width="${f(Math.max(2.5, d.w * 0.26))}" opacity="0.75" transform="rotate(${d.rot} ${bh[0]} ${bh[1]})"/>`,
    );
  }
  // spiral suction arcs
  s.add(
    strokePath(ringArc(300, 420, 232, 84, -13, 196, 342), "#fff0b8", 5, 'opacity="0.65" stroke-dasharray="4 16"'),
    strokePath(ringArc(300, 420, 252, 94, -13, 20, 150), "#ffd0e0", 4, 'opacity="0.6" stroke-dasharray="2 14"'),
  );

  // LITTLE BLACK HOLE sphere
  s.add(
    s.halo(300, 420, 150, "#ffcf7a", 0.5, 0.4),
    `<circle cx="300" cy="420" r="102" fill="none" stroke="#ffb35a" stroke-width="12" opacity="0.65" filter="${s.blur(4)}"/>`,
    `<circle cx="300" cy="420" r="96" fill="${s.radAt([[0, "#0c0520"], [0.6, "#160830"], [0.86, "#34105a"], [0.96, "#6a2490"], [1, "#ff8a5a"]], 300, 420, 98)}"/>`,
    `<path d="M226 376 C250 340 310 328 354 344" fill="none" stroke="#b86aff" stroke-width="8" stroke-linecap="round" opacity="0.5"/>`,
    `<circle cx="300" cy="420" r="96" fill="none" stroke="#ffb35a" stroke-width="4.5" opacity="0.9"/>`,
  );
  // face: big sparkly eyes, blush, slurping mouth & tongue
  s.add(
    // eyes
    `<ellipse cx="268" cy="404" rx="22" ry="24" fill="#fffbe6"/><ellipse cx="332" cy="404" rx="22" ry="24" fill="#fffbe6"/>`,
    `<circle cx="272" cy="408" r="13" fill="#2a1048"/><circle cx="336" cy="408" r="13" fill="#2a1048"/>`,
    `<circle cx="267" cy="401" r="5" fill="#fff"/><circle cx="331" cy="401" r="5" fill="#fff"/>`,
    `<circle cx="277" cy="414" r="2.6" fill="#ffd0e8"/><circle cx="341" cy="414" r="2.6" fill="#ffd0e8"/>`,
    // eyebrows
    `<path d="M248 376 Q266 366 284 374 M316 374 Q334 366 352 376" fill="none" stroke="#ffb35a" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
    // cheeks
    `<ellipse cx="240" cy="436" rx="15" ry="9" fill="#ff7a9a" opacity="0.65"/><ellipse cx="360" cy="436" rx="15" ry="9" fill="#ff7a9a" opacity="0.65"/>`,
    // open happy mouth
    `<path d="M276 442 Q300 456 324 442 Q320 478 300 480 Q280 478 276 442 Z" fill="#3a0c34"/>`,
    `<ellipse cx="300" cy="472" rx="12" ry="6" fill="#ff7a9a"/>`,
    `<path d="M284 447 Q292 452 300 450 Q308 452 316 447" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>`,
    // tongue licking out
    `<path d="M316 456 C330 450 344 458 342 470 C340 480 328 482 320 474 C314 468 314 460 316 456 Z" fill="#ff8aa8"/>`,
    `<path d="M326 460 C328 466 328 470 326 474" fill="none" stroke="#ffb3c8" stroke-width="2.6" stroke-linecap="round"/>`,
  );
  // little glowing arms
  s.add(
    `<path d="M212 446 C190 438 172 426 160 408" fill="none" stroke="${s.linAt([[0, "#ffd166"], [1, "#ff7a4a"]], 212, 446, 160, 408)}" stroke-width="15" stroke-linecap="round"/>`,
    `<circle cx="156" cy="404" r="14" fill="#ffd166"/><circle cx="151" cy="399" r="5" fill="#fff6d8" opacity="0.7"/>`,
    `<path d="M388 440 C410 430 428 418 440 400" fill="none" stroke="${s.linAt([[0, "#ffd166"], [1, "#ff7a4a"]], 388, 440, 440, 400)}" stroke-width="15" stroke-linecap="round"/>`,
    `<circle cx="444" cy="396" r="14" fill="#ffd166"/><circle cx="439" cy="391" r="5" fill="#fff6d8" opacity="0.7"/>`,
  );

  // front arcs of accretion disc
  for (const d of disc) {
    s.add(
      strokePath(ringArc(bh[0], bh[1], d.rx, d.ry, d.rot, 184, 356), d.color, d.w, 'opacity="0.95"'),
      strokePath(ringArc(bh[0], bh[1], d.rx, d.ry, d.rot, 184, 356), d.hi, Math.max(2.5, d.w * 0.26), 'opacity="0.8"'),
    );
  }

  // ---- toys & stars being pulled in ----
  // spinning top (upper left)
  s.add(
    `<g transform="translate(126 232) rotate(-18)">` +
      `<path d="M-30 0 C-26 22 -10 38 0 46 C10 38 26 22 30 0 Z" fill="#5fd4e8"/>` +
      `<path d="M-28 4 C-8 14 8 14 28 4 L24 16 C8 24 -8 24 -24 16 Z" fill="#ffe08a"/>` +
      `<path d="M-22 18 C-8 26 8 26 22 18 L16 30 C6 36 -6 36 -16 30 Z" fill="#ff6b8a"/>` +
      `<ellipse cx="0" cy="0" rx="30" ry="10" fill="#fff6ea"/><ellipse cx="0" cy="0" rx="20" ry="6" fill="#ffd166"/>` +
      `<path d="M0 0 L0 -36" stroke="#ffd166" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-40" r="9" fill="#ff8a6a"/>` +
      `</g>`,
    `<path d="M70 188 C62 208 66 232 82 250 M168 204 C178 224 178 248 166 268" fill="none" stroke="#fff0c0" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
  );
  // toy rocket (upper right) heading toward the hole
  s.add(
    rocket(s, 476, 226, 0.74, 146, "#f6f4ff", "#ff6b7a", "#2ec4b6", "#ffd166", { flame: true }),
    `<path d="M428 160 C420 142 424 122 438 106 M524 176 C542 188 556 208 558 232" fill="none" stroke="#ffe6b0" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
  );
  // marbles
  const marble = (x: number, y: number, r: number, c1: string, c2: string, c3: string): string =>
    `<g>` +
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${s.rad([[0, "#ffffff", 0.85], [0.35, c1], [0.85, c2], [1, c3]], 0.34, 0.3, 0.82)}"/>` +
    `<path d="M${f(x - r * 0.5)} ${f(y + r * 0.1)} C${f(x - r * 0.1)} ${f(y - r * 0.4)} ${f(x + r * 0.25)} ${f(y + r * 0.35)} ${f(x + r * 0.55)} ${f(y - r * 0.1)}" fill="none" stroke="${c3}" stroke-width="${f(r * 0.24)}" stroke-linecap="round" opacity="0.65"/>` +
    `<ellipse cx="${f(x - r * 0.34)}" cy="${f(y - r * 0.38)}" rx="${f(r * 0.26)}" ry="${f(r * 0.14)}" fill="#fff" opacity="0.8"/>` +
    `</g>`;
  s.add(
    marble(86, 520, 25, "#7fe8ff", "#2a8ab8", "#1a4a8a"),
    marble(512, 566, 21, "#9ff0b8", "#2a9a6a", "#1a5a4a"),
    marble(540, 356, 16, "#ffb3d0", "#e85a9a", "#8a2a6a"),
    // toy blocks
    `<g transform="translate(146 640) rotate(-14)"><rect x="-26" y="-26" width="52" height="52" rx="8" fill="#ff8a6a"/><rect x="-26" y="-26" width="52" height="14" rx="7" fill="#ffb09a" opacity="0.6"/>` + star5(0, 3, 15, "#fff0b8", 0.95) + `</g>`,
    `<g transform="translate(202 684) rotate(12)"><rect x="-23" y="-23" width="46" height="46" rx="7" fill="#5fd4e8"/><rect x="-23" y="-23" width="46" height="12" rx="6" fill="#bfeeff" opacity="0.6"/>` + heart(0, 2, 15, "#ff8fab") + `</g>`,
    // striped ball
    `<g transform="translate(452 660)">` +
      `<circle r="28" fill="#ffe08a"/>` +
      `<path d="M-27 -8 C-10 2 10 2 27 -8 M-26 10 C-10 20 10 20 26 10 M-12 -26 C-2 -10 -2 10 -10 26 M12 -24 C4 -10 4 10 12 26" fill="none" stroke="#ff6b8a" stroke-width="6" opacity="0.85"/>` +
      `<circle r="28" fill="none" stroke="#c8385a" stroke-width="3"/><ellipse cx="-10" cy="-14" rx="8" ry="4" fill="#fff" opacity="0.6" transform="rotate(-30 -10 -14)"/>` +
      `</g>`,
    // small toy planet ring
    `<g transform="translate(80 372)">` +
      `<circle r="22" fill="${s.rad([[0, "#ffe6f0"], [0.5, "#ff8fb0"], [1, "#8a2a8a"]], 0.35, 0.3, 0.8)}"/>` +
      `<ellipse rx="38" ry="10" fill="none" stroke="#5fd4e8" stroke-width="5" transform="rotate(-20)"/>` +
      `</g>`,
  );
  // swirling stars with suction trails
  const starsIn: Array<[number, number, number, string]> = [
    [176, 330, 16, "#ffe08a"],
    [424, 322, 14, "#fff0c0"],
    [520, 468, 13, "#ffd166"],
    [96, 636, 12, "#ffe08a"],
    [468, 130, 11, "#fff0c0"],
    [338, 122, 12, "#ffd166"],
    [552, 700, 10, "#ffe08a"],
    [60, 262, 10, "#fff0c0"],
  ];
  let st = "";
  for (const [sx, sy, sr, sc] of starsIn) {
    const dx = 300 - sx;
    const dy = 420 - sy;
    const dl = Math.hypot(dx, dy) || 1;
    const tx = sx - (dx / dl) * (sr * 2.6);
    const ty = sy - (dy / dl) * (sr * 2.6);
    st += `<path d="M${f(tx)} ${f(ty)} Q${f(sx + (-dy / dl) * 18)} ${f(sy + (dx / dl) * 18)} ${f(sx + (dx / dl) * (sr * 1.4))} ${f(sy + (dy / dl) * (sr * 1.4))}" fill="none" stroke="#fff0c0" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`;
    st += s.halo(sx, sy, sr * 2.2, sc, 0.4, 0.4) + star5(sx, sy, sr, sc, 0.98);
  }
  s.add(st);
  // suction sparkles & swirl dust
  s.add(
    dust(9402, 44, [60, 120], [540, 720], 260, ["#fff6d8", "#ffe08a", "#ffb3d0", "#9ff0ff"], { rMax: 2.8, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }),
    sparkle(228, 286, 9, "#fffbe6", 0.9),
    sparkle(374, 286, 8, "#fffbe6", 0.85),
    sparkle(118, 446, 8, "#ffe6a8", 0.85),
    sparkle(492, 498, 8, "#ffe6a8", 0.85),
  );
  s.vignette(0.46, "#070318");
}

/* ================================================================== */
/* 95 — Rocket Race                                                    */
/* ================================================================== */

export function card95(s: Scene): void {
  const bg = s.lin([
    [0, "#090b38"],
    [0.3, "#181a6c"],
    [0.6, "#2c2084"],
    [0.84, "#4a1c74"],
    [1, "#14103e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(430, 300, 300, "#ff5aa0", 0.3, 0.45),
    s.halo(110, 500, 260, "#3ad8d0", 0.24, 0.45),
    s.halo(300, 660, 260, "#ffb347", 0.3, 0.45),
  );
  s.add(
    waveBand(210, 26, 320, s.lin([[0, "#5fd4e8", 0.22], [1, "#5fd4e8", 0]], 0, 0, 0, 1), 0.8, 820),
    waveBand(320, 24, 280, s.lin([[0, "#ff6a9a", 0.2], [1, "#ff6a9a", 0]], 0, 0, 0, 1), 2.4, 820),
  );
  s.add(starfield(9501, 95, [0, 0, 600, 660], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc8e8"], { rMax: 2, sparkle: 0.26, sparkleR: 6 }));

  // distant planets
  s.add(
    s.halo(86, 150, 66, "#ffb06a", 0.4, 0.4),
    dot(86, 150, 30, s.radAt([[0, "#fff0d0"], [0.55, "#ffb05a"], [1, "#b84a7a"]], 77, 140, 40)),
    `<ellipse cx="86" cy="150" rx="52" ry="13" fill="none" stroke="#ffe08a" stroke-width="4" opacity="0.85" transform="rotate(-18 86 150)"/>`,
    dot(530, 150, 22, s.radAt([[0, "#e6dcff"], [0.55, "#9a8aff"], [1, "#3a2a9a"]], 523, 143, 29)),
    star5(478, 92, 10, "#fff0c0", 0.92),
    sparkle(172, 232, 9, "#fff6dc", 0.9),
    sparkle(560, 262, 8, "#fff6dc", 0.88),
  );

  // starting / finishing flags
  s.add(
    strokePath("M62 650 L46 308", "#ffe6c0", 6),
    `<circle cx="46" cy="306" r="8" fill="#ffe08a"/>`,
    checkerFlag(48, 330, 84, 54, -6),
    `<path d="M48 357 C70 350 96 364 128 352" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.45"/>`,
    strokePath("M556 632 L572 300", "#ffe6c0", 6),
    `<circle cx="572" cy="298" r="8" fill="#ffe08a"/>`,
    checkerFlag(402, 322, 84, 54, 8, "#fff6ea", "#20183a", 4, 3),
  );

  // curved race lane
  const lane = smoothPath([[10, 646], [140, 566], [290, 462], [430, 368], [594, 292]], 0.5);
  s.add(
    strokePath(lane, "#ffe08a", 3.6, 'opacity="0.55" stroke-dasharray="18 20"'),
    strokePath(lane, "#fff6dc", 1.6, 'opacity="0.45" stroke-dasharray="4 34"'),
  );

  // motion speed streaks
  let streaks = "";
  const srand = rng(9502);
  for (let i = 0; i < 16; i++) {
    const x = srand() * 520;
    const y = 260 + srand() * 380;
    const len = 40 + srand() * 90;
    streaks += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + len * 0.72)}" y2="${f(y - len * 0.5)}" stroke="${i % 3 === 0 ? "#9ff0ff" : i % 3 === 1 ? "#ffe6a8" : "#ffb3d0"}" stroke-width="${f(1.8 + srand() * 2.2)}" stroke-linecap="round" opacity="${f(0.25 + srand() * 0.35)}"/>`;
  }
  s.add(streaks);

  // PLANET RACE TRACK (bottom horizon)
  const horizonD = "M-20 674 C110 592 490 592 620 674";
  s.add(
    `<path d="M-20 820 L-20 674 C110 592 490 592 620 674 L620 820 Z" fill="${s.linAt([[0, "#8a44d8"], [0.35, "#5a2aa8"], [0.75, "#2c1a6e"], [1, "#150e3e"]], 0, 596, 0, 800)}"/>`,
    `<path d="${horizonD}" fill="none" stroke="#ffb3e0" stroke-width="12" opacity="0.35" filter="${s.blur(5)}"/>`,
    `<path d="${horizonD}" fill="none" stroke="#ffe6a8" stroke-width="6" opacity="0.9"/>`,
    `<path d="M-20 700 C130 626 470 626 620 700" fill="none" stroke="#ffd166" stroke-width="5" opacity="0.55" stroke-dasharray="24 18"/>`,
    `<path d="M-20 738 C140 672 460 672 620 738" fill="none" stroke="#9ff0ff" stroke-width="4" opacity="0.35" stroke-dasharray="10 22"/>`,
    ellipse(110, 708, 30, 10, "#3a1e86", 'opacity="0.6"'),
    ellipse(486, 700, 38, 12, "#3a1e86", 'opacity="0.55"'),
    ellipse(310, 742, 26, 9, "#2a146a", 'opacity="0.55"'),
    ellipse(560, 764, 34, 11, "#2a146a", 'opacity="0.5"'),
  );

  // racers with exhaust trails
  const racer = (
    x: number,
    y: number,
    sc: number,
    rot: number,
    body: string,
    nose: string,
    fin: string,
    stripe: string,
    glass: string,
  ): string => {
    const a = (rot * Math.PI) / 180;
    const bx = x + 46 * sc * Math.sin(a);
    const by = y + 46 * sc * Math.cos(a);
    const tx = bx - Math.sin(a) * 120 * sc;
    const ty = by + Math.cos(a) * 120 * sc;
    const tg = s.linAt([[0, "#ff7a4a", 0], [0.45, "#ffb347", 0.5], [0.82, "#ffe08a", 0.85], [1, "#fffbe6", 0.95]], tx, ty, bx, by);
    return (
      `<line x1="${f(tx)}" y1="${f(ty)}" x2="${f(bx)}" y2="${f(by)}" stroke="${tg}" stroke-width="${f(22 * sc)}" stroke-linecap="round"/>` +
      `<line x1="${f(tx)}" y1="${f(ty)}" x2="${f(bx)}" y2="${f(by)}" stroke="#ffd166" stroke-width="${f(6 * sc)}" stroke-linecap="round" opacity="0.6"/>` +
      // puffs in the trail
      `<circle cx="${f(tx + (bx - tx) * 0.3)}" cy="${f(ty + (by - ty) * 0.3)}" r="${f(9 * sc)}" fill="#ffe6c0" opacity="0.5"/>` +
      `<circle cx="${f(tx + (bx - tx) * 0.55 + 8)}" cy="${f(ty + (by - ty) * 0.55 - 6)}" r="${f(7 * sc)}" fill="#fff6dc" opacity="0.6"/>` +
      rocket(s, x, y, sc, rot, body, nose, fin, glass, { face: true, flame: true, stripe })
    );
  };
  // teal rocket (far right, slightly ahead)
  s.add(s.halo(452, 336, 110, "#5fd4e8", 0.32, 0.42));
  s.add(racer(452, 336, 1.06, 44, "#f0f4ff", "#2ec4b6", "#ffd166", "#ff8a6a", "#8fe8f0"));
  // red rocket (left, charging)
  s.add(s.halo(128, 508, 110, "#ff8a7a", 0.32, 0.42));
  s.add(racer(128, 508, 1.15, 58, "#fff0ea", "#ff5a6a", "#2ec4b6", "#ffd166", "#bfeeff"));
  // yellow rocket (centre leader)
  s.add(s.halo(288, 424, 124, "#ffe08a", 0.36, 0.42));
  s.add(racer(288, 424, 1.32, 50, "#fff6e0", "#ffb347", "#ff6b8a", "#5fd4e8", "#d6fbff"));
  // leader's sparkle crown trail
  s.add(
    star5(360, 352, 12, "#ffe08a", 0.95),
    star5(388, 316, 9, "#fff0c0", 0.92),
    sparkle(398, 372, 9, "#fff6dc", 0.9),
    sparkle(206, 468, 8, "#fff6dc", 0.88),
    sparkle(510, 300, 8, "#fff6dc", 0.88),
    sparkle(86, 566, 8, "#ffe6a8", 0.88),
  );

  // cheering star crowd along the horizon
  const crowd: Array<[number, number, number, string, string, number]> = [
    [64, 622, 25, "#ffe08a", "#ff6b8a", 0],
    [130, 606, 28, "#ffd166", "#5fd4e8", 1],
    [206, 598, 26, "#ff9ab8", "#ffe08a", 0],
    [282, 596, 30, "#9ff0e4", "#ff8fab", 1],
    [362, 598, 27, "#ffe08a", "#b388ff", 0],
    [438, 608, 29, "#ffb3d0", "#ffe08a", 1],
    [512, 624, 25, "#ffd166", "#5fd4e8", 0],
    [566, 640, 20, "#b388ff", "#ffe08a", 0],
  ];
  let crowdG = "";
  for (const [cx, cy, cr, col, acc, cheer] of crowd) {
    crowdG += `<ellipse cx="${cx}" cy="${cy + cr + 6}" rx="${cr * 0.9}" ry="${cr * 0.26}" fill="#1a0c44" opacity="0.42"/>`;
    crowdG += star5(cx, cy, cr, col, 0.98, -90 + (cheer ? 10 : -8));
    // face
    crowdG += `<circle cx="${cx - cr * 0.28}" cy="${cy - cr * 0.04}" r="${cr * 0.11}" fill="#3a2238"/><circle cx="${cx + cr * 0.28}" cy="${cy - cr * 0.04}" r="${cr * 0.11}" fill="#3a2238"/>`;
    crowdG += `<path d="M${f(cx - cr * 0.22)} ${f(cy + cr * 0.28)} Q${cx} ${f(cy + cr * 0.52)} ${f(cx + cr * 0.22)} ${f(cy + cr * 0.28)}" fill="none" stroke="#3a2238" stroke-width="${f(Math.max(1.8, cr * 0.09))}" stroke-linecap="round"/>`;
    crowdG += `<circle cx="${f(cx - cr * 0.48)}" cy="${f(cy + cr * 0.2)}" r="${f(cr * 0.12)}" fill="#ff8a8a" opacity="0.5"/><circle cx="${f(cx + cr * 0.48)}" cy="${f(cy + cr * 0.2)}" r="${f(cr * 0.12)}" fill="#ff8a8a" opacity="0.5"/>`;
    // little cheering arms / pennant
    crowdG += `<path d="M${f(cx - cr * 0.78)} ${f(cy + cr * 0.2)} Q${f(cx - cr * 1.15)} ${f(cy - cr * 0.1)} ${f(cx - cr * 1.05)} ${f(cy - cr * 0.5)}" fill="none" stroke="${col}" stroke-width="${f(Math.max(4, cr * 0.2))}" stroke-linecap="round"/>`;
    crowdG += `<path d="M${f(cx + cr * 0.78)} ${f(cy + cr * 0.2)} Q${f(cx + cr * 1.15)} ${f(cy - cr * 0.1)} ${f(cx + cr * 1.05)} ${f(cy - cr * 0.5)}" fill="none" stroke="${col}" stroke-width="${f(Math.max(4, cr * 0.2))}" stroke-linecap="round"/>`;
    crowdG += `<path d="M${f(cx + cr * 1.05)} ${f(cy - cr * 0.5)} L${f(cx + cr * 1.05 + cr * 0.7)} ${f(cy - cr * 0.68)} L${f(cx + cr * 1.05)} ${f(cy - cr * 0.86)} Z" fill="${acc}"/>`;
  }
  s.add(crowdG);

  // distant tiny race flags on the horizon
  s.add(
    strokePath("M238 606 L238 556", "#ffe6c0", 3.4),
    `<path d="M238 556 L264 563 L238 572 Z" fill="#ff6b8a"/>`,
    strokePath("M404 608 L404 560", "#ffe6c0", 3.4),
    `<path d="M404 560 L430 567 L404 576 Z" fill="#5fd4e8"/>`,
  );

  // foreground sparkles & confetti
  const crand = rng(9503);
  let conf = "";
  for (let i = 0; i < 34; i++) {
    const x = crand() * 600;
    const y = 70 + crand() * 660;
    const c = ["#ffe08a", "#ff8fab", "#5fd4e8", "#b388ff", "#9ff0b4"][i % 5];
    conf += crand() < 0.5
      ? `<rect x="${f(x)}" y="${f(y)}" width="8" height="4.4" rx="2" fill="${c}" transform="rotate(${f(crand() * 180)} ${f(x)} ${f(y)})" opacity="0.8"/>`
      : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.6 + crand() * 2.2)}" fill="${c}" opacity="0.8"/>`;
  }
  s.add(conf);
  s.add(dust(9504, 26, [60, 300], [540, 640], 180, ["#fff6dc", "#ffe08a", "#9ff0ff"], { rMax: 2.6, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }));
  s.vignette(0.36, "#06061e");
}

/* ================================================================== */
/* 96 — The Meteor Shower                                              */
/* ================================================================== */

export function card96(s: Scene): void {
  const bg = s.lin([
    [0, "#070e2c"],
    [0.32, "#122056"],
    [0.62, "#262a78"],
    [0.85, "#3a3a88"],
    [1, "#10183c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(150, 200, 260, "#5f8aff", 0.24, 0.45),
    s.halo(460, 360, 280, "#b06aff", 0.22, 0.45),
    s.halo(300, 640, 280, "#ffb05a", 0.2, 0.45),
  );
  s.add(starfield(9601, 105, [0, 0, 600, 640], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc8e4"], { rMax: 2.1, sparkle: 0.26, sparkleR: 6 }));
  s.add(
    waveBand(240, 30, 340, s.lin([[0, "#5f8aff", 0.2], [1, "#5f8aff", 0]], 0, 0, 0, 1), 0.5, 820),
    waveBand(380, 26, 300, s.lin([[0, "#ff6a9a", 0.16], [1, "#ff6a9a", 0]], 0, 0, 0, 1), 2.2, 820),
  );
  // crescent moon
  s.add(
    s.halo(92, 112, 84, "#ffe6a0", 0.4, 0.42),
    crescent(92, 112, 40, "#ffe6a0", -26),
    dot(522, 132, 22, s.radAt([[0, "#ffe6d0"], [0.55, "#ff9ab0"], [1, "#7a3a9a"]], 516, 126, 29)),
    `<ellipse cx="522" cy="132" rx="40" ry="10" fill="none" stroke="#ffd166" stroke-width="3.4" opacity="0.85" transform="rotate(-16 522 132)"/>`,
  );

  // meteor helper: head at (hx,hy), travelling along ang degrees
  const meteor = (hx: number, hy: number, len: number, ang: number, col: string, core = "#fffbe6", hr = 9): string => {
    const a = (ang * Math.PI) / 180;
    const tx = hx - Math.cos(a) * len;
    const ty = hy - Math.sin(a) * len;
    const tg = s.linAt([[0, col, 0], [0.5, col, 0.55], [0.85, core, 0.92], [1, core, 1]], tx, ty, hx, hy);
    return (
      `<line x1="${f(tx)}" y1="${f(ty)}" x2="${f(hx)}" y2="${f(hy)}" stroke="${tg}" stroke-width="${f(hr * 1.1)}" stroke-linecap="round"/>` +
      `<line x1="${f(hx - Math.cos(a) * len * 0.5)}" y1="${f(hy - Math.sin(a) * len * 0.5)}" x2="${f(hx)}" y2="${f(hy)}" stroke="${core}" stroke-width="${f(hr * 0.4)}" stroke-linecap="round" opacity="0.85"/>` +
      s.halo(hx, hy, hr * 3.6, col, 0.62, 0.4) +
      `<circle cx="${f(hx)}" cy="${f(hy)}" r="${f(hr * 0.78)}" fill="${core}"/>` +
      sparkle(hx - Math.cos(a) * len * 0.62, hy - Math.sin(a) * len * 0.62 + 4, hr * 0.5, core, 0.8)
    );
  };
  // falling meteors (upper-right to lower-left rain)
  s.add(
    meteor(486, 78, 180, 124, "#ffd166", "#fffbe6", 12),
    meteor(556, 198, 230, 128, "#ff9f6b", "#fff6dc", 13),
    meteor(404, 186, 140, 120, "#5fd4e8", "#e6fcff", 9),
    meteor(512, 320, 190, 131, "#ff8fb8", "#fff0f6", 10),
    meteor(340, 100, 110, 118, "#ffe08a", "#fffbe6", 7),
    meteor(582, 404, 130, 122, "#b388ff", "#f2ecff", 8),
    meteor(268, 196, 96, 126, "#9ff0e4", "#f0fffc", 6),
    meteor(444, 256, 84, 114, "#ffe08a", "#fffbe6", 6),
    meteor(232, 56, 78, 130, "#ffb3d0", "#fff2f8", 5.5),
    meteor(566, 60, 90, 134, "#5fd4e8", "#e6fcff", 5.5),
    meteor(132, 150, 68, 121, "#ffe08a", "#fffbe6", 5),
  );
  // a few stars knocked loose
  s.add(
    star5(360, 286, 9, "#ffe08a", 0.95),
    star5(180, 300, 8, "#fff0c0", 0.9),
    star5(452, 424, 8, "#ffd0e8", 0.9),
    sparkle(290, 340, 7, "#fff6dc", 0.9),
    sparkle(120, 250, 6, "#bfe0ff", 0.85),
  );

  // rolling hill ground
  const hill = s.lin([[0, "#2a6a6a"], [0.45, "#1a465a"], [1, "#0a1e36"]]);
  s.add(
    ridge([[0, 688], [80, 646], [180, 618], [290, 606], [410, 614], [510, 640], [600, 676]], hill, 820),
    ridge([[0, 770], [130, 742], [280, 754], [420, 736], [560, 754], [600, 748]], s.lin([[0, "#173c50"], [1, "#08162c"]]), 820),
  );
  // hillside grass & flowers
  s.add(
    pine(40, 668, 128, "#0e2a3a", 0.95),
    pine(88, 654, 96, "#123244", 0.9),
    pine(552, 676, 136, "#0e2a3a", 0.95),
    pine(506, 660, 98, "#123244", 0.9),
    pine(588, 690, 86, "#0c2434", 0.9),
    grassTuft(120, 742, 40, "#17485a"),
    grassTuft(480, 748, 42, "#17485a"),
    grassTuft(568, 774, 44, "#103444"),
    grassTuft(24, 774, 42, "#103444"),
    grassTuft(392, 762, 34, "#17485a"),
    wildflower(508, 736, 74, 16, "#ffe08a", "#c98a2a", "#2a7a6a", 6, 6),
    wildflower(462, 744, 52, 13, "#ff8fb8", "#ffe08a", "#2a7a6a", 6, -4),
    wildflower(70, 740, 58, 14, "#9ff0e4", "#ffe08a", "#2a7a6a", 6, 4),
  );

  // lantern on the hill (right)
  s.add(
    s.halo(478, 668, 66, "#ffd166", 0.6, 0.4),
    `<path d="M478 712 L478 688" stroke="#3a2a4a" stroke-width="5"/>`,
    `<path d="M460 656 L496 656 L502 688 L454 688 Z" fill="${s.lin([[0, "#fff3b0"], [0.55, "#ffd166"], [1, "#ff9a3c"]])}"/>`,
    `<path d="M460 656 L496 656 L499 665 L457 665 Z" fill="#c98a4a"/>`,
    `<path d="M452 688 L504 688" stroke="#c98a4a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M464 652 C466 636 490 636 492 652" fill="none" stroke="#c98a4a" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M478 668 C472 678 474 684 478 688 C482 684 484 678 478 668 Z" fill="#fffbe6"/>`,
  );

  // child holding umbrella
  s.add(
    ellipse(258, 720, 76, 15, "#07162a", 'opacity="0.45"'),
  );
  // umbrella canopy (dome, stripes, scallops)
  const umbD = "M74 512 C88 380 428 376 442 512 Z";
  const umbClip = s.clipRaw(`<path d="${umbD}"/>`);
  let stripes = "";
  const ubx = 258;
  const uby = 380;
  for (let i = -4; i <= 4; i++) {
    if (i % 2 === 0) continue;
    const x0 = ubx + i * 48;
    stripes += `<path d="M${ubx} ${uby} L${x0 - 46} 560 L${x0 + 46} 560 Z" fill="#ff6b7a"/>`;
  }
  s.add(
    `<g transform="rotate(-6 258 512)">` +
      `<path d="${umbD}" fill="#fff0d8"/>`,
      `<g clip-path="${umbClip}">${stripes}<path d="M${ubx - 180} 470 C${ubx - 70} 420 ${ubx + 70} 420 ${ubx + 180} 470 L${ubx + 180} 420 L${ubx - 180} 420 Z" fill="#fff" opacity="0.18"/></g>`,
      // scalloped valance
      [108, 166, 226, 288, 348, 408].map((x, i) => `<path d="M${x - 31} 508 C${x - 31} 540 ${x + 31} 540 ${x + 31} 508 Z" fill="${i % 2 === 0 ? "#ff6b7a" : "#ffe08a"}"/>`).join(""),
      // ribs
      `<path d="M258 384 C230 430 214 470 208 514 M258 384 C286 430 302 470 308 514 M258 384 C204 414 166 462 158 510 M258 384 C312 414 350 462 358 510 M258 384 C184 410 132 466 122 512 M258 384 C332 410 384 466 394 512" fill="none" stroke="#e8a85a" stroke-width="4" opacity="0.75"/>`,
      `<path d="M258 384 L258 366" stroke="#e8a85a" stroke-width="6" stroke-linecap="round"/><circle cx="258" cy="362" r="8" fill="#ffd166"/>`,
      `</g>`,
  );
  // umbrella pole & child
  s.add(
    `<path d="M256 388 C272 480 286 590 300 676 Q304 694 286 692 Q274 690 276 676" fill="none" stroke="#c98a4a" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M258 390 C274 482 288 590 302 678" fill="none" stroke="#ffe0a0" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>`,
  );
  s.add(
    kid(250, 724, 2.2, { shirt: "#ffd166", pants: "#2a4a8a", hair: "#6a3a2a", hairStyle: 1, pose: 4, happy: true }),
  );
  // second arm gripping the pole
  s.add(
    `<path d="M264 636 C276 632 286 630 292 626" fill="none" stroke="#ffd166" stroke-width="13" stroke-linecap="round"/>`,
    `<circle cx="294" cy="625" r="9" fill="#ffd7b5"/>`,
  );
  // raincoat buttons & boots highlight
  s.add(
    `<circle cx="250" cy="648" r="4" fill="#ff8a5a"/><circle cx="250" cy="666" r="4" fill="#ff8a5a"/>`,
    `<path d="M222 622 C228 606 248 604 258 610" fill="none" stroke="#ff8a5a" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`,
  );
  // meteors bouncing off the umbrella
  s.add(
    star5(398, 430, 10, "#fff0c0", 0.98),
    `<path d="M392 448 C404 462 420 470 442 474" fill="none" stroke="#ffe6a0" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9" opacity="0.85"/>`,
    star5(444, 476, 8, "#ffe08a", 0.95),
    sparkle(374, 408, 9, "#fffbe6", 0.95),
    sparkle(428, 414, 7, "#ffe6a8", 0.9),
    sparkle(112, 470, 8, "#ffe6a8", 0.88),
    sparkle(154, 398, 7, "#fff6dc", 0.85),
    dust(9602, 24, [80, 420], [520, 690], 110, ["#ffe6a8", "#fff6dc", "#bfe0ff"], { rMax: 2.6, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }),
  );
  s.vignette(0.42, "#050a22");
}

/* ================================================================== */
/* 97 — The Singing Nebula                                             */
/* ================================================================== */

export function card97(s: Scene): void {
  const bg = s.lin([
    [0, "#08061e"],
    [0.3, "#160e48"],
    [0.58, "#2a1468"],
    [0.84, "#3a1a6a"],
    [1, "#100a30"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(340, 290, 300, "#8a5aff", 0.42, 0.45),
    s.halo(420, 250, 210, "#ff5aa0", 0.34, 0.45),
    s.halo(230, 260, 190, "#3ad8d0", 0.3, 0.45),
    s.halo(340, 300, 140, "#ffe08a", 0.3, 0.45),
  );
  s.add(starfield(9701, 110, [0, 0, 600, 800], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc8e4"], { rMax: 2.1, sparkle: 0.28, sparkleR: 6 }));

  // colourful nebula ribbons curling like a song
  const ribbon = (pts: Pt[], col: string, w: number, op = 0.65): string => {
    const g = s.linAt(
      [[0, col, 0], [0.22, col, op], [0.78, col, op], [1, col, 0]],
      pts[0][0],
      pts[0][1],
      pts[pts.length - 1][0],
      pts[pts.length - 1][1],
    );
    return `<path d="${smoothPath(pts, 0.6)}" fill="none" stroke="${g}" stroke-width="${w}" stroke-linecap="round" filter="${s.blur(4)}"/>`;
  };
  s.add(
    ribbon([[96, 130], [190, 96], [300, 130], [396, 212], [462, 306], [512, 404]], "#3ad8d0", 54, 0.62),
    ribbon([[492, 96], [560, 176], [532, 264], [452, 338], [356, 398], [262, 456], [196, 520]], "#ff5aa0", 48, 0.58),
    ribbon([[120, 470], [128, 370], [182, 286], [270, 226], [378, 196], [482, 168], [578, 196]], "#ffd166", 36, 0.55),
    ribbon([[70, 270], [140, 200], [232, 156], [322, 136], [396, 96]], "#9a6aff", 44, 0.56),
    ribbon([[430, 510], [488, 450], [548, 398], [584, 318]], "#5fd4e8", 28, 0.5),
  );
  // bright cloud puffs making up the singing nebula's body
  s.add(
    `<path d="M236 300 C220 250 262 214 308 226 C330 190 392 190 414 228 C458 220 486 262 466 300 C488 332 462 372 424 368 C404 398 350 400 328 372 C284 382 244 356 252 324 C240 316 236 308 236 300 Z" fill="${s.radAt([[0, "#fff6dc", 0.92], [0.45, "#ffd0e8", 0.6], [1, "#8a5aff", 0.12]], 340, 300, 190)}"/>`,
    `<circle cx="286" cy="252" r="34" fill="#9ff0e4" opacity="0.32"/><circle cx="402" cy="244" r="38" fill="#ff9ad0" opacity="0.34"/>`,
    `<circle cx="264" cy="344" r="30" fill="#ffe08a" opacity="0.3"/><circle cx="418" cy="346" r="32" fill="#b088ff" opacity="0.3"/>`,
    `<circle cx="342" cy="224" r="30" fill="#fff0c8" opacity="0.4"/>`,
  );
  // nebula singer face
  s.add(
    happyEyes(340, 292, 24, 1.6, "#5a2a7a", 2.6),
    `<ellipse cx="306" cy="316" rx="14" ry="8" fill="#ff7ab0" opacity="0.6"/><ellipse cx="374" cy="316" rx="14" ry="8" fill="#ff7ab0" opacity="0.6"/>`,
    // singing open mouth
    `<ellipse cx="340" cy="326" rx="13" ry="17" fill="#6a1a6a"/>`,
    `<ellipse cx="340" cy="334" rx="8" ry="7" fill="#ff8fb8"/>`,
    `<path d="M330 314 Q340 310 350 314" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" opacity="0.9"/>`,
    // little eyebrows
    `<path d="M312 272 Q324 264 336 272 M344 272 Q356 264 368 272" fill="none" stroke="#ffe6a8" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>`,
  );
  // sound-wave rings from the mouth toward the left
  s.add(
    `<path d="M314 326 C300 318 288 318 276 326" fill="none" stroke="#fff0c0" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M306 340 C286 328 266 328 248 340" fill="none" stroke="#ffd166" stroke-width="3.6" stroke-linecap="round" opacity="0.65"/>`,
    `<path d="M300 354 C274 338 246 338 220 354" fill="none" stroke="#9ff0e4" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/>`,
  );
  // sparkling stars inside nebula
  s.add(
    star5(268, 250, 10, "#fff0c0", 0.95),
    star5(420, 270, 11, "#ffe08a", 0.92),
    star5(330, 210, 8, "#fffbe6", 0.92),
    sparkle(392, 346, 10, "#fffbe6", 0.9),
    sparkle(252, 296, 8, "#ffe6a8", 0.88),
    sparkle(460, 230, 9, "#ffd0e8", 0.85),
  );

  // musical notes floating out across space
  const glowingNote = (
    x: number,
    y: number,
    sc: number,
    col: string,
    type: "single" | "eighth" | "beamed" = "eighth",
    rot = 0,
  ): string =>
    s.halo(x, y - 10 * sc, 34 * sc, col, 0.36, 0.4) + note(x, y, sc, col, { type, rot, opacity: 0.96 });
  s.add(
    glowingNote(196, 170, 1.9, "#ffe08a", "eighth", -12),
    glowingNote(108, 268, 1.5, "#9ff0e4", "beamed", 8),
    glowingNote(92, 398, 1.65, "#ff9ad0", "eighth", -10),
    glowingNote(190, 456, 1.35, "#ffe08a", "single", 12),
    glowingNote(482, 366, 1.55, "#9ff0e4", "eighth", 14),
    glowingNote(548, 244, 1.35, "#ff9ad0", "beamed", -8),
    glowingNote(418, 136, 1.5, "#ffe08a", "eighth", 10),
    glowingNote(292, 110, 1.15, "#fff0c8", "single", -6),
    `<g opacity="0.85">${clef(150, 336, 1.5, "#ffd166", 5, 0.85, -8)}</g>`,
  );
  // dotted melody trail curling around the telescope
  s.add(
    `<path d="M236 420 C260 460 300 486 352 480 C396 474 428 446 448 408" fill="none" stroke="#ffe6a8" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2 12" opacity="0.7"/>`,
    sparkle(280, 476, 8, "#fff6dc", 0.9),
    sparkle(398, 462, 8, "#9ff0e4", 0.88),
    sparkle(538, 470, 8, "#fff6dc", 0.85),
  );

  // hill for the astronomer
  s.add(
    ridge([[0, 700], [80, 668], [190, 646], [300, 660], [410, 688], [520, 674], [600, 694]], s.lin([[0, "#1a4a6a"], [0.5, "#143a58"], [1, "#0a1e38"]]), 820),
    ridge([[0, 770], [130, 744], [280, 756], [430, 738], [560, 756], [600, 750]], s.lin([[0, "#123450"], [1, "#08162c"]]), 820),
    pine(42, 684, 112, "#0e2a44", 0.95),
    pine(562, 692, 120, "#0e2a44", 0.95),
    pine(520, 680, 84, "#12324a", 0.9),
    grassTuft(60, 764, 42, "#174862"),
    grassTuft(320, 772, 38, "#174862"),
    grassTuft(500, 762, 40, "#123a52"),
    wildflower(420, 744, 62, 15, "#ff9ad0", "#ffe08a", "#1e5a6a", 6, 6),
    wildflower(474, 752, 46, 12, "#ffe08a", "#c98a2a", "#1e5a6a", 6, -4),
    wildflower(92, 754, 54, 13, "#9ff0e4", "#ffe08a", "#1e5a6a", 6, 4),
  );

  // TELESCOPE on tripod
  const tcx = 248;
  const tcy = 598;
  s.add(
    `<path d="M${tcx} ${tcy} L${tcx - 52} 742 M${tcx} ${tcy} L${tcx + 50} 744 M${tcx} ${tcy} L${tcx + 2} 758" stroke="#c98a4a" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M${tcx} ${tcy} L${tcx - 52} 742 M${tcx} ${tcy} L${tcx + 50} 744" stroke="#ffd08a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`,
    `<circle cx="${tcx}" cy="${tcy}" r="14" fill="#e8a85a"/><circle cx="${tcx}" cy="${tcy}" r="7" fill="#ffe6a0"/>`,
    `<g transform="translate(${tcx} ${tcy}) rotate(-44)">` +
      // eyepiece
      `<rect x="-104" y="-10" width="34" height="20" rx="6" fill="#c98a4a"/><rect x="-112" y="-15" width="14" height="30" rx="6" fill="#ffe08a"/>` +
      // main tube
      `<rect x="-76" y="-27" width="156" height="54" rx="18" fill="${s.linAt([[0, "#7fe8f0"], [0.35, "#2a9ab8"], [0.8, "#1a4a8a"], [1, "#0e2a5a"]], -76, -27, -76, 27)}"/>` +
      `<rect x="-76" y="-27" width="156" height="54" rx="18" fill="none" stroke="#ffd166" stroke-width="4"/>` +
      `<rect x="-46" y="-27" width="12" height="54" fill="#ffd166" opacity="0.9"/><rect x="16" y="-27" width="12" height="54" fill="#ffd166" opacity="0.9"/>` +
      `<path d="M-60 -18 C-20 -22 30 -22 64 -18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.35"/>` +
      // objective end
      `<rect x="72" y="-34" width="26" height="68" rx="10" fill="#ffd166"/><rect x="82" y="-32" width="22" height="64" rx="8" fill="#ffe9a8"/>` +
      `<ellipse cx="103" cy="0" rx="8" ry="27" fill="#9fe8ff" opacity="0.85"/><ellipse cx="105" cy="-8" rx="3" ry="12" fill="#fff" opacity="0.7"/>` +
      // star emblem on tube
      star5(-16, 0, 11, "#ffe08a", 0.95) +
      `<circle cx="-70" cy="0" r="8" fill="#ffd166"/>` +
      `</g>`,
  );
  // astronomer kid gazing up at the nebula
  s.add(
    ellipse(150, 730, 58, 12, "#07162a", 'opacity="0.45"'),
    kid(146, 728, 2.1, { shirt: "#3a9ab8", pants: "#2a2f6a", hair: "#5a3524", hairStyle: 2, pose: 3, rot: -6 }),
    // yellow scarf
    `<path d="M170 654 C190 650 204 660 214 672 C200 672 184 664 172 666 Z" fill="#ffd166"/>`,
    `<path d="M168 652 C176 648 184 650 186 656 C178 660 170 658 168 652 Z" fill="#ffe08a"/>`,
    // star badge on sweater
    star5(146, 680, 8, "#ffe08a", 0.95),
    // small notebook on the ground
    `<g transform="translate(86 736) rotate(-8)"><rect x="-20" y="-14" width="40" height="28" rx="4" fill="#c8385a"/><rect x="-15" y="-10" width="32" height="20" rx="2" fill="#fff6e0"/><path d="M-9 -4 L9 -4 M-9 3 L5 3" stroke="#c98a4a" stroke-width="2.4" stroke-linecap="round"/></g>`,
  );
  // glow between telescope lens & nebula
  s.add(
    lightShaft(s, [[330, 500], [286, 380], [404, 330]], "#ffe6a0", 0.26, 12),
    sparkle(330, 482, 9, "#fffbe6", 0.9),
    sparkle(352, 432, 8, "#ffe6a8", 0.88),
  );
  // soft clouds along the bottom
  s.add(
    cloudBank(780, 16, 300, "#1e144e", 0.6, 820, 0.9),
    cloudBank(800, 12, 220, "#130c36", 2.4, 820, 0.9),
    dust(9702, 28, [60, 160], [540, 700], 180, ["#ffe6a8", "#ffb3d0", "#9ff0ff"], { rMax: 2.6, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }),
  );
  s.vignette(0.42, "#05031a");
}

/* ================================================================== */
/* 98 — The Star Fisher                                                */
/* ================================================================== */

export function card98(s: Scene): void {
  const bg = s.lin([
    [0, "#05122a"],
    [0.32, "#0b2848"],
    [0.58, "#123e5c"],
    [0.82, "#0c2a4a"],
    [1, "#06142c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(480, 190, 260, "#ff6a9a", 0.24, 0.45),
    s.halo(110, 560, 260, "#3ad8d0", 0.18, 0.45),
    s.halo(260, 610, 180, "#ffb347", 0.24, 0.42),
  );
  s.add(starfield(9801, 100, [0, 0, 600, 560], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc8e4"], { rMax: 2.1, sparkle: 0.26, sparkleR: 6 }));
  s.add(
    waveBand(150, 26, 320, s.lin([[0, "#3ad8d0", 0.18], [1, "#3ad8d0", 0]], 0, 0, 0, 1), 0.5, 820),
    waveBand(260, 22, 280, s.lin([[0, "#ff6a9a", 0.14], [1, "#ff6a9a", 0]], 0, 0, 0, 1), 2.0, 820),
  );
  // crescent moon & far planets
  s.add(
    s.halo(92, 118, 84, "#ffe6a0", 0.42, 0.42),
    crescent(92, 118, 42, "#ffe6a0", -26),
    dot(520, 120, 22, s.radAt([[0, "#ffe6d0"], [0.55, "#ff9ab0"], [1, "#7a3a9a"]], 514, 114, 29)),
    `<ellipse cx="520" cy="120" rx="40" ry="10" fill="none" stroke="#ffd166" stroke-width="3.4" opacity="0.85" transform="rotate(-16 520 120)"/>`,
    star5(434, 78, 9, "#ffe08a", 0.9),
    sparkle(180, 224, 8, "#fff6dc", 0.88),
    sparkle(366, 150, 9, "#fff6dc", 0.88),
  );

  // distant star-islands on the horizon
  s.add(
    ridge([[440, 566], [472, 540], [510, 548], [540, 532], [600, 560]], "#123a5a", 600, { opacity: 0.85 }),
    pine(500, 548, 44, "#0e2e48", 0.9),
    pine(530, 544, 34, "#0e2e48", 0.85),
    cloud(120, 548, 130, "#1e4e74", 0.4),
    cloud(420, 520, 100, "#1e4e74", 0.32),
  );

  // SEA OF STARS: layered glowing waves
  s.add(
    waveBand(556, 10, 240, s.linAt([[0, "#3a9ac0", 0.9], [0.25, "#1c5a86"], [1, "#0c2c54"]], 0, 540, 0, 700), 0.4, 820),
    strokePath("M-10 556 C120 548 240 566 380 556 C470 550 540 560 610 556", "#9fe8ff", 3.4, 'opacity="0.6"'),
    waveBand(602, 13, 250, s.linAt([[0, "#2a7ea8"], [0.3, "#144a78"], [1, "#0a2448"]], 0, 590, 0, 760), 1.6, 820),
    waveBand(652, 14, 230, s.linAt([[0, "#1e6890"], [0.35, "#0f3c66"], [1, "#081e40"]], 0, 640, 0, 800), 2.6, 820),
    waveBand(706, 15, 210, s.linAt([[0, "#16547c"], [0.4, "#0c3058"], [1, "#061634"]], 0, 694, 0, 800), 0.8, 820),
    waveBand(762, 14, 200, s.linAt([[0, "#104468"], [1, "#04102a"]], 0, 750, 0, 800), 1.9, 820),
  );
  // wave crest highlights
  s.add(
    strokePath("M40 610 C90 600 140 620 196 610 M360 618 C414 606 464 622 520 612 M80 666 C140 654 196 672 256 662 M340 672 C400 660 460 676 520 664", "#8fe0ff", 3, 'opacity="0.42"'),
    strokePath("M120 716 C180 704 250 722 320 712 M400 724 C450 714 500 726 550 718", "#8fe0ff", 2.6, 'opacity="0.32"'),
  );
  // stars floating on / reflected in the sea
  const seaStars: Array<[number, number, number, string]> = [
    [56, 594, 12, "#ffe08a"],
    [160, 628, 10, "#fff0c0"],
    [346, 600, 11, "#ffe08a"],
    [470, 634, 12, "#9ff0e4"],
    [540, 596, 9, "#ffd0e8"],
    [84, 688, 11, "#ffe08a"],
    [270, 690, 9, "#fff0c0"],
    [428, 700, 12, "#ffe08a"],
    [546, 712, 10, "#9ff0e4"],
    [196, 748, 9, "#ffd0e8"],
    [360, 760, 10, "#ffe08a"],
    [494, 774, 8, "#fff0c0"],
  ];
  let seaG = "";
  for (const [sx, sy, sr, sc] of seaStars) {
    seaG += s.halo(sx, sy, sr * 2.6, sc, 0.42, 0.4);
    seaG += `<ellipse cx="${sx}" cy="${sy + sr + 6}" rx="${sr * 1.6}" ry="${sr * 0.5}" fill="${sc}" opacity="0.16"/>`;
    seaG += star5(sx, sy, sr, sc, 0.96);
    seaG += `<path d="M${sx} ${sy + sr + 2} L${sx} ${sy + sr + 22}" stroke="${sc}" stroke-width="2.6" stroke-linecap="round" opacity="0.45"/>`;
  }
  s.add(seaG);
  s.add(
    sparkle(112, 582, 8, "#fffbe6", 0.9),
    sparkle(396, 640, 8, "#fffbe6", 0.88),
    sparkle(504, 678, 7, "#ffe6a8", 0.88),
    sparkle(238, 612, 7, "#bfeeff", 0.88),
    sparkle(140, 784, 7, "#fff6dc", 0.8),
  );

  // BOAT + fisher
  // lantern pole behind fisher
  s.add(
    `<path d="M148 644 C142 590 134 548 128 500" fill="none" stroke="#7a4a2a" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M148 644 C142 590 134 548 128 500" fill="none" stroke="#c98a4a" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M128 500 C128 488 154 488 154 500" fill="none" stroke="#c98a4a" stroke-width="4" stroke-linecap="round"/>`,
    s.halo(142, 522, 64, "#ffd166", 0.65, 0.42),
    `<path d="M142 504 L142 512" stroke="#c98a4a" stroke-width="3"/>`,
    `<path d="M128 512 L156 512 L160 538 L124 538 Z" fill="${s.lin([[0, "#fff3b0"], [0.5, "#ffd166"], [1, "#ff9a3c"]])}"/>`,
    `<path d="M128 512 L156 512 L158 519 L126 519 Z" fill="#c98a4a"/>`,
    `<path d="M122 538 L162 538" stroke="#c98a4a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M142 521 C136 531 138 538 142 542 C146 538 148 531 142 521 Z" fill="#fffbe6"/>`,
  );
  // fisher sitting in the boat (body behind hull front)
  s.add(
    `<g transform="translate(232 644) scale(1.16)">` +
      // body (teal raincoat)
      `<path d="M-30 -8 C-34 -40 -22 -62 2 -62 C24 -62 34 -40 30 -8 Z" fill="#2a8a9a"/>` +
      `<path d="M-28 -14 L30 -14" stroke="#ffd166" stroke-width="5" opacity="0.8"/>` +
      // arm reaching right to hold pole
      `<path d="M20 -44 C40 -46 54 -54 62 -66" fill="none" stroke="#2a8a9a" stroke-width="14" stroke-linecap="round"/>` +
      `<circle cx="64" cy="-69" r="9" fill="#ffd7b5"/>` +
      // head
      `<circle cx="0" cy="-74" r="20" fill="#ffd7b5"/>` +
      // beard & moustache
      `<path d="M-18 -70 C-20 -52 -10 -44 0 -44 C10 -44 20 -52 18 -70 C10 -60 4 -58 0 -58 C-4 -58 -10 -60 -18 -70 Z" fill="#f2f0f6"/>` +
      `<path d="M-10 -66 Q0 -72 10 -66" fill="none" stroke="#f2f0f6" stroke-width="5" stroke-linecap="round"/>` +
      // happy eyes, nose, cheeks
      happyEyes(0, -80, 8, 1.05, "#3a2218", 2.1) +
      `<ellipse cx="0" cy="-72" rx="4.6" ry="4" fill="#ffb09a"/>` +
      `<circle cx="-13" cy="-74" r="4" fill="#ff8a8a" opacity="0.55"/><circle cx="13" cy="-74" r="4" fill="#ff8a8a" opacity="0.55"/>` +
      // straw hat
      `<ellipse cx="0" cy="-90" rx="36" ry="9" fill="#ffd166"/>` +
      `<path d="M-22 -91 C-22 -116 22 -116 22 -91 Z" fill="#f0b65a"/>` +
      `<path d="M-22 -94 C-8 -88 8 -88 22 -94 L22 -89 C8 -83 -8 -83 -22 -89 Z" fill="#2a8a9a"/>` +
      star5(0, -102, 6, "#fff0b8", 0.9) +
      `</g>`,
  );
  // net pole from hands to hoop
  s.add(
    `<line x1="306" y1="566" x2="428" y2="440" stroke="#c98a4a" stroke-width="8" stroke-linecap="round"/>`,
    `<line x1="306" y1="566" x2="428" y2="440" stroke="#ffd08a" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`,
  );
  // boat hull
  s.add(
    `<g transform="translate(228 648)">` +
      `<ellipse cx="0" cy="26" rx="140" ry="18" fill="#06182e" opacity="0.45"/>`,
      `<path d="M-126 4 C-110 52 92 58 128 2 C94 20 -74 22 -126 4 Z" fill="${s.linAt([[0, "#d98a4a"], [0.5, "#a85a34"], [1, "#6a3426"]], -120, 0, 120, 50)}"/>`,
      `<path d="M-126 4 C-74 22 94 20 128 2 L124 -8 C86 8 -76 10 -122 -6 Z" fill="#e8a85a"/>`,
      `<path d="M-120 -4 C-74 12 88 10 124 -6" fill="none" stroke="#ffe6b0" stroke-width="4" opacity="0.75"/>`,
      `<path d="M-118 -2 C-90 16 -30 24 30 24 C82 24 112 12 126 0" fill="none" stroke="#2a8a9a" stroke-width="6" opacity="0.85"/>`,
      `<path d="M-92 18 C-50 32 40 36 96 20 M-70 32 C-30 42 34 44 76 32" fill="none" stroke="#7a3e26" stroke-width="3" opacity="0.55"/>`,
      `<path d="M-112 4 C-90 34 -64 42 -30 46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.3"/>`,
      star5(58, 6, 11, "#ffe08a", 0.92) +
      `</g>`,
      // rope coil & bucket on the bow
      `<ellipse cx="316" cy="634" rx="22" ry="7" fill="#c98a4a"/><ellipse cx="316" cy="630" rx="16" ry="5" fill="none" stroke="#ffe0a0" stroke-width="4"/><ellipse cx="316" cy="626" rx="10" ry="4" fill="none" stroke="#ffe0a0" stroke-width="3.4"/>`,
      `<path d="M326 616 L348 616 L344 640 L330 640 Z" fill="#5fd4e8"/>`,
      `<path d="M330 614 C334 600 344 602 344 614" fill="none" stroke="#bfeeff" stroke-width="3.4"/>`,
  );

  // big star-net scooping stars & a little comet (upper right)
  const netC: Pt = [474, 388];
  const netRot = -34;
  const netG = `<g transform="translate(${netC[0]} ${netC[1]}) rotate(${netRot})">`;
  s.add(
    `<ellipse cx="${netC[0]}" cy="${netC[1]}" rx="70" ry="58" fill="#9fe8ff" opacity="0.13" transform="rotate(${netRot} ${netC[0]} ${netC[1]})"/>`,
    `<ellipse cx="${netC[0]}" cy="${netC[1]}" rx="70" ry="58" fill="none" stroke="#ffd166" stroke-width="7" transform="rotate(${netRot} ${netC[0]} ${netC[1]})"/>`,
    `<ellipse cx="${netC[0]}" cy="${netC[1]}" rx="70" ry="58" fill="none" stroke="#fff6d8" stroke-width="2.4" opacity="0.7" transform="rotate(${netRot} ${netC[0]} ${netC[1]})"/>`,
    netG +
      `<g opacity="0.55" fill="none" stroke="#d6f4ff" stroke-width="2.2">` +
      `<path d="M-52 -26 Q0 -48 52 -26 M-62 -4 Q0 16 62 -4 M-54 22 Q0 44 54 22"/>` +
      `<path d="M-34 -46 Q-8 0 -22 50 M0 -56 Q10 0 0 56 M34 -46 Q24 0 22 50"/>` +
      `</g>` +
      `</g>`,
  );
  // comet caught in the net
  const cmG = s.linAt([[0, "#ffb347", 0.1], [0.55, "#ffd166", 0.85], [1, "#fffbe6", 1]], 384, 304, 462, 378);
  s.add(
    `<path d="M466 374 C438 340 414 314 386 292 C410 326 424 356 440 392 Z" fill="${cmG}"/>`,
    `<path d="M458 386 C430 364 406 346 380 330 C404 356 422 382 438 406 Z" fill="${cmG}" opacity="0.85"/>`,
    `<path d="M462 370 C442 348 424 330 404 314" fill="none" stroke="#fff8dc" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
    s.halo(468, 388, 48, "#ffd166", 0.7, 0.42),
    dot(468, 388, 17, s.radAt([[0, "#ffffff"], [0.5, "#ffe6a0"], [1, "#ff8a4a"]], 463, 383, 22)),
    s.halo(506, 372, 30, "#ffe08a", 0.42, 0.4),
    star5(506, 372, 13, "#ffe08a", 0.98),
    star5(436, 408, 12, "#fff0c0", 0.96),
    star5(488, 426, 10, "#ffd166", 0.95),
    star5(444, 366, 9, "#9ff0e4", 0.95),
    star5(520, 410, 8, "#fff0c0", 0.92),
    sparkle(456, 342, 9, "#fffbe6", 0.95),
    sparkle(530, 356, 7, "#fffbe6", 0.9),
    sparkle(402, 432, 7, "#fff6dc", 0.88),
  );
  // stars streaming toward the net
  s.add(
    star5(372, 268, 10, "#fff0c0", 0.92),
    star5(540, 296, 9, "#ffe08a", 0.9),
    `<path d="M356 286 C378 312 396 336 412 358" fill="none" stroke="#ffe6a8" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9" opacity="0.6"/>`,
    `<path d="M556 316 C548 342 538 366 524 390" fill="none" stroke="#ffe6a8" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9" opacity="0.55"/>`,
    sparkle(346, 250, 8, "#fff6dc", 0.88),
    sparkle(566, 352, 7, "#bfe0ff", 0.85),
  );

  // foreground wave curls & sparkles
  s.add(
    `<path d="M0 792 C30 770 66 774 84 792 C88 772 110 760 132 772 C136 786 122 798 104 796 L104 820 L0 820 Z" fill="#0c3456" opacity="0.95"/>`,
    `<path d="M500 792 C524 768 562 770 584 790 C592 772 614 762 630 776 L630 820 L500 820 Z" fill="#0c3456" opacity="0.95"/>`,
    strokePath("M10 782 C34 768 62 772 78 786 M516 784 C542 768 568 772 584 784", "#8fe0ff", 3.4, 'opacity="0.5"'),
    dust(9802, 30, [60, 540], [540, 760], 100, ["#ffe6a8", "#fff6dc", "#9ff0ff"], { rMax: 2.6, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }),
  );
  s.vignette(0.42, "#040c20");
}

/* ================================================================== */
/* 99 — The Alien Tea Party                                            */
/* ================================================================== */

export function card99(s: Scene): void {
  const bg = s.lin([
    [0, "#081640"],
    [0.3, "#103466"],
    [0.58, "#1a5c84"],
    [0.82, "#23788c"],
    [1, "#0e2c52"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(470, 140, 260, "#ff8ab0", 0.28, 0.45),
    s.halo(120, 320, 240, "#5fd4e8", 0.22, 0.45),
    s.halo(300, 600, 280, "#ffd88a", 0.32, 0.45),
  );
  s.add(
    waveBand(210, 26, 320, s.lin([[0, "#5fd4e8", 0.22], [1, "#5fd4e8", 0]], 0, 0, 0, 1), 0.6, 820),
    waveBand(300, 24, 280, s.lin([[0, "#ff6a9a", 0.18], [1, "#ff6a9a", 0]], 0, 0, 0, 1), 2.2, 820),
  );
  s.add(starfield(9901, 95, [0, 0, 600, 760], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc8e4"], { rMax: 2, sparkle: 0.26, sparkleR: 6 }));

  // big soft planet & little golden moon
  const pl = s.rad([[0, "#fff0d8"], [0.4, "#ffb0c0"], [0.75, "#c06a9a"], [1, "#5a3a8a"]], 0.35, 0.3, 0.82);
  s.add(
    s.halo(478, 124, 124, "#ffc09a", 0.4, 0.42),
    `<circle cx="478" cy="124" r="50" fill="${pl}"/>`,
    `<ellipse cx="460" cy="106" rx="14" ry="9" fill="#fff" opacity="0.28" transform="rotate(-22 460 106)"/>`,
    `<ellipse cx="494" cy="136" rx="11" ry="7" fill="#a84a8a" opacity="0.35"/><ellipse cx="462" cy="144" rx="8" ry="5" fill="#a84a8a" opacity="0.3"/>`,
    `<ellipse cx="478" cy="124" rx="84" ry="19" fill="none" stroke="#ffe08a" stroke-width="5" opacity="0.85" transform="rotate(-16 478 124)"/>`,
    `<ellipse cx="478" cy="124" rx="70" ry="14" fill="none" stroke="#fff6dc" stroke-width="2.2" opacity="0.7" transform="rotate(-16 478 124)"/>`,
    dot(96, 116, 22, s.radAt([[0, "#fff6d8"], [0.55, "#ffd166"], [1, "#e88a4a"]], 90, 110, 28)),
    `<circle cx="88" cy="108" r="5" fill="#e8a24a" opacity="0.5"/><circle cx="102" cy="122" r="4" fill="#e8a24a" opacity="0.45"/>`,
    star5(168, 148, 10, "#fff0c0", 0.92),
    sparkle(382, 214, 8, "#fff6dc", 0.88),
    sparkle(54, 250, 8, "#fff6dc", 0.85),
  );

  // glowing tractor beam under the saucer
  s.add(
    `<path d="M170 640 L100 812 L500 812 L430 640 Z" fill="${s.linAt([[0, "#9ff0ff", 0.4], [0.55, "#5fd4e8", 0.18], [1, "#5fd4e8", 0]], 300, 640, 300, 800)}" filter="${s.blur(9)}"/>`,
    `<ellipse cx="300" cy="614" rx="166" ry="44" fill="#164e70"/>`,
    `<ellipse cx="300" cy="602" rx="196" ry="52" fill="#2a7e98"/>`,
    `<ellipse cx="300" cy="594" rx="206" ry="55" fill="#3a9ab4" opacity="0.55"/>`,
    ...([212, 256, 300, 344, 388] as const).map(
      (x, i) =>
        `<circle cx="${x}" cy="${616 + (i === 2 ? 4 : i === 1 || i === 3 ? 2 : 0)}" r="7.5" fill="${["#ffe08a", "#9ff0e4", "#ff9ab8"][i % 3]}" filter="${s.glow(3, 1)}"/>`,
    ),
  );

  // saucer outer rim
  s.add(
    `<ellipse cx="300" cy="586" rx="218" ry="62" fill="${s.linAt([[0, "#e6f8ff"], [0.4, "#9fe0f0"], [0.75, "#3a8ab0"], [1, "#1e4e7a"]], 88, 540, 512, 640)}"/>`,
    `<ellipse cx="300" cy="586" rx="218" ry="62" fill="none" stroke="#d6f8ff" stroke-width="3" opacity="0.55"/>`,
  );

  // --- Back aliens (green & purple) before tabletop ---
  // green alien (left)
  s.add(
    `<g transform="translate(128 566) scale(1.32)">` +
      `<ellipse cx="0" cy="-26" rx="30" ry="32" fill="#7a4ac8"/>` +
      `<path d="M-28 -22 C-10 -16 10 -16 28 -22" fill="none" stroke="#ffd166" stroke-width="6"/>` +
      star5(0, -44, 8, "#ffe08a", 0.95) +
      `<path d="M-26 -34 C-40 -30 -45 -18 -39 -8" fill="none" stroke="#7fe08a" stroke-width="11" stroke-linecap="round"/><circle cx="-39" cy="-6" r="7.5" fill="#7fe08a"/>` +
      // antennae
      `<path d="M-12 -94 Q-18 -110 -27 -117 M12 -94 Q18 -110 27 -117" fill="none" stroke="#5fca70" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="-28" cy="-119" r="7.5" fill="#ff7a9a"/><circle cx="28" cy="-119" r="7.5" fill="#ffd166"/>` +
      // head
      `<ellipse cx="0" cy="-68" rx="31" ry="30" fill="#7fe08a"/>` +
      `<ellipse cx="0" cy="-60" rx="23" ry="19" fill="#a8f0a8" opacity="0.72"/>` +
      `<ellipse cx="-12" cy="-72" rx="9.5" ry="11.5" fill="#fff"/>` +
      `<ellipse cx="12" cy="-72" rx="9.5" ry="11.5" fill="#fff"/>` +
      `<circle cx="-9" cy="-72" r="5.2" fill="#2a3a2a"/><circle cx="15" cy="-72" r="5.2" fill="#2a3a2a"/>` +
      `<circle cx="-11" cy="-75" r="2" fill="#fff"/><circle cx="13" cy="-75" r="2" fill="#fff"/>` +
      `<path d="M-2 -64 Q0 -62 2 -64" fill="none" stroke="#4a9a5a" stroke-width="2.4" stroke-linecap="round"/>` +
      `<path d="M-9 -55 Q0 -47 9 -55" fill="none" stroke="#2a6a3a" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="-22" cy="-58" r="4.4" fill="#ff9ab0" opacity="0.6"/><circle cx="22" cy="-58" r="4.4" fill="#ff9ab0" opacity="0.6"/>` +
      `</g>`,
  );
  // purple alien (right, waving)
  s.add(
    `<g transform="translate(472 560) scale(1.28)">` +
      `<ellipse cx="0" cy="-28" rx="28" ry="30" fill="#8a5ae0"/>` +
      `<path d="M-26 -34 C-44 -46 -52 -66 -50 -84" fill="none" stroke="#b388ff" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="-50" cy="-88" r="8.5" fill="#c8a0ff"/>` +
      `<path d="M-26 -44 C-10 -52 10 -52 26 -44 C20 -34 14 -34 10 -40 C4 -34 -4 -34 -10 -40 C-14 -34 -20 -34 -26 -44 Z" fill="#5fd4e8"/>` +
      `<path d="M8 -36 C18 -30 28 -38 34 -50" fill="none" stroke="#5fd4e8" stroke-width="7" stroke-linecap="round"/>` +
      `<circle cx="6" cy="-12" r="5" fill="#ffd166" opacity="0.8"/><circle cx="-10" cy="-18" r="4" fill="#ffd166" opacity="0.7"/>` +
      // head with three eyes
      `<ellipse cx="0" cy="-72" rx="29" ry="27" fill="#c8a0ff"/>` +
      `<path d="M-8 -96 Q-4 -110 6 -112" fill="none" stroke="#a880f0" stroke-width="5" stroke-linecap="round"/><circle cx="8" cy="-114" r="7" fill="#ffd166"/>` +
      `<ellipse cx="-12" cy="-74" rx="8.5" ry="10" fill="#fff"/><ellipse cx="12" cy="-74" rx="8.5" ry="10" fill="#fff"/>` +
      `<ellipse cx="0" cy="-90" rx="6" ry="7" fill="#fff"/>` +
      `<circle cx="-10" cy="-74" r="4.4" fill="#3a2a6a"/><circle cx="14" cy="-74" r="4.4" fill="#3a2a6a"/><circle cx="0" cy="-90" r="3.4" fill="#3a2a6a"/>` +
      `<circle cx="-11.5" cy="-76.5" r="1.7" fill="#fff"/><circle cx="12.5" cy="-76.5" r="1.7" fill="#fff"/>` +
      `<path d="M-8 -60 Q0 -52 8 -60" fill="none" stroke="#5a3a9a" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="-21" cy="-62" r="4.4" fill="#ff8ab0" opacity="0.6"/><circle cx="21" cy="-62" r="4.4" fill="#ff8ab0" opacity="0.6"/>` +
      `</g>`,
  );

  // SAUCER TABLETOP
  s.add(
    `<ellipse cx="300" cy="580" rx="214" ry="58" fill="${s.linAt([[0, "#d6fbff"], [0.5, "#8fd8ea"], [1, "#4a9ab8"]], 100, 530, 500, 630)}"/>`,
    `<ellipse cx="300" cy="578" rx="206" ry="53" fill="#fff0d8"/>`,
    `<ellipse cx="300" cy="578" rx="206" ry="53" fill="${s.radAt([[0, "#fffaf0", 0.8], [0.7, "#ffe6c4", 0.3], [1, "#e8b88a", 0.55]], 300, 560, 210)}"/>`,
    `<ellipse cx="300" cy="578" rx="184" ry="45" fill="none" stroke="#ff8fab" stroke-width="7" opacity="0.75"/>`,
    `<ellipse cx="300" cy="578" rx="176" ry="41" fill="none" stroke="#5fd4e8" stroke-width="3" stroke-dasharray="3 14" opacity="0.7"/>`,
  );
  // tiny star pattern on cloth
  s.add(
    star5(168, 586, 7, "#ffd166", 0.8),
    star5(430, 568, 7, "#ff9ab8", 0.8),
    star5(258, 608, 6, "#5fd4e8", 0.8),
    star5(382, 600, 6, "#ffd166", 0.8),
    star5(300, 544, 6, "#ff9ab8", 0.75),
  );

  // TEAPOT center back with steam
  s.add(
    s.halo(300, 520, 110, "#ffd88a", 0.35, 0.42),
    `<g transform="translate(300 536)">` +
      `<ellipse cx="0" cy="34" rx="44" ry="10" fill="#d8b89a" opacity="0.55"/>` +
      // spout
      `<path d="M-26 -6 C-46 -8 -56 -22 -60 -38 L-48 -40 C-44 -26 -36 -18 -22 -16 Z" fill="#ff7a9a"/>` +
      `<ellipse cx="-56" cy="-39" rx="8" ry="4" fill="#ffd0dc" transform="rotate(-16 -56 -39)"/>` +
      // handle
      `<path d="M30 -16 C54 -18 56 18 28 14" fill="none" stroke="#e85a7a" stroke-width="8" stroke-linecap="round"/>` +
      // body
      `<circle r="36" fill="${s.rad([[0, "#ffd0dc"], [0.4, "#ff8fab"], [0.8, "#e85a7a"], [1, "#b83a6a"]], 0.36, 0.3, 0.82)}"/>` +
      `<path d="M-34 14 C-14 22 14 22 34 14" fill="none" stroke="#ffd166" stroke-width="5" opacity="0.9"/>` +
      star5(0, -4, 11, "#fff0b8", 0.92) +
      dot(-16, 6, 3, "#fff0d8", 0.8) + dot(18, 12, 2.6, "#fff0d8", 0.8) + dot(14, -14, 2.6, "#fff0d8", 0.8) + dot(-14, -16, 2.4, "#fff0d8", 0.75) +
      // lid
      `<path d="M-24 -30 Q0 -46 24 -30 Z" fill="#ffd166"/>` +
      `<ellipse cx="0" cy="-30" rx="25" ry="6" fill="#ffe6a0"/>` +
      star5(0, -46, 9, "#fff0b8", 0.98) +
      `</g>`,
  );
  // steam curls with tiny stars
  s.add(
    `<path d="M246 488 C232 462 254 442 240 416 C230 396 246 380 238 360" fill="none" stroke="#fff6dc" stroke-width="8" stroke-linecap="round" opacity="0.55" filter="${s.blur(2)}"/>`,
    `<path d="M300 464 C286 440 310 418 296 394 C286 376 302 360 296 342" fill="none" stroke="#fff6dc" stroke-width="9" stroke-linecap="round" opacity="0.55" filter="${s.blur(2)}"/>`,
    `<path d="M338 486 C326 466 346 446 334 424" fill="none" stroke="#ffe6c8" stroke-width="7" stroke-linecap="round" opacity="0.5" filter="${s.blur(2)}"/>`,
    star5(238, 396, 8, "#ffe08a", 0.92),
    star5(298, 372, 9, "#fff0c0", 0.92),
    sparkle(260, 436, 7, "#fff6dc", 0.9),
    sparkle(322, 414, 6, "#ffe6a8", 0.88),
    heart(268, 334, 9, "#ff9ab8", 'opacity="0.9"'),
    heart(340, 356, 7, "#9ff0e4", 'opacity="0.85"'),
  );

  // cups, plate of cookies, vase on the tabletop
  s.add(
    teacup(222, 580, 0.82, "#5fd4e8", "#ffb347", "#fff0d8", -4),
    teacup(398, 572, 0.8, "#ffd166", "#ff9a6a", "#fff6ea", 4),
    teacup(426, 594, 0.7, "#fff6ea", "#ffb347", "#5fd4e8", 0),
    teacup(366, 548, 0.66, "#ff8fab", "#ffe08a", "#fff6ea", -6),
    // plate of cookies (left-center front)
    `<ellipse cx="264" cy="600" rx="42" ry="12" fill="#e8c8a0"/><ellipse cx="264" cy="597" rx="42" ry="11" fill="#fff6ea"/><ellipse cx="264" cy="597" rx="32" ry="8" fill="none" stroke="#5fd4e8" stroke-width="3" opacity="0.7"/>`,
    `<circle cx="250" cy="592" r="10" fill="#e8b06a"/><circle cx="247" cy="589" r="2" fill="#6a3a1a"/><circle cx="254" cy="595" r="2" fill="#6a3a1a"/><circle cx="248" cy="596" r="1.8" fill="#6a3a1a"/>`,
    `<circle cx="272" cy="590" r="10" fill="#f2c47e"/><circle cx="269" cy="587" r="2" fill="#6a3a1a"/><circle cx="276" cy="593" r="2" fill="#6a3a1a"/><circle cx="270" cy="594" r="1.8" fill="#6a3a1a"/>`,
    star5(264, 584, 12, "#ffd166", 0.98),
    // small vase with star flower (right-center)
    `<path d="M410 566 C400 556 404 540 410 534 L426 534 C432 540 436 556 426 566 Z" fill="#5fd4e8"/><rect x="408" y="530" width="20" height="7" rx="3" fill="#bfeeff"/>`,
    `<path d="M418 534 C416 516 424 502 420 488 M418 530 C408 518 398 514 392 504 M418 530 C430 520 440 516 446 506" fill="none" stroke="#3aa87a" stroke-width="3" stroke-linecap="round"/>`,
    leaf(418, 518, 16, -150, "#5fc48a") + leaf(418, 524, 16, -30, "#5fc48a"),
    flowerHead(420, 486, 12, "#ff9ab8", "#ffe08a", 6, 10),
    flowerHead(392, 502, 9, "#ffe08a", "#ff8a6a", 6, 0),
    flowerHead(446, 504, 9, "#b388ff", "#ffe08a", 6, 20),
  );
  // green alien's arm reaching to its cup
  s.add(
    `<path d="M166 548 C180 562 194 572 206 576" fill="none" stroke="#7fe08a" stroke-width="17" stroke-linecap="round"/>`,
    `<circle cx="210" cy="578" r="11" fill="#7fe08a"/>`,
  );
  // purple alien's arm holding a cookie
  s.add(
    `<path d="M492 550 C490 564 486 574 480 580" fill="none" stroke="#b388ff" stroke-width="16" stroke-linecap="round"/>`,
    `<circle cx="478" cy="584" r="11" fill="#c8a0ff"/>`,
    `<circle cx="462" cy="588" r="12" fill="#e8b06a"/><circle cx="458" cy="584" r="2.2" fill="#6a3a1a"/><circle cx="466" cy="590" r="2.2" fill="#6a3a1a"/><circle cx="459" cy="592" r="2" fill="#6a3a1a"/>`,
  );

  // FRONT LITTLE ORANGE ALIEN sitting on the saucer rim
  s.add(
    `<g transform="translate(326 680) scale(1.08)">` +
      // dangling legs & boots
      `<path d="M-10 -8 L-14 18 M10 -8 L14 18" stroke="#e8724a" stroke-width="9" stroke-linecap="round"/>` +
      `<ellipse cx="-16" cy="22" rx="11" ry="6" fill="#ffd166"/><ellipse cx="16" cy="22" rx="11" ry="6" fill="#ffd166"/>` +
      // body
      `<ellipse cx="0" cy="-24" rx="25" ry="27" fill="${s.lin([[0, "#ffe0a0"], [0.5, "#ffb347"], [1, "#e8724a"]])}"/>` +
      `<ellipse cx="0" cy="-18" rx="14" ry="14" fill="#fff0c8" opacity="0.65"/>` +
      star5(0, -24, 8, "#ff8fab", 0.9) +
      // arms holding cup
      `<path d="M-18 -32 C-28 -38 -32 -46 -30 -52" fill="none" stroke="#ffb347" stroke-width="9" stroke-linecap="round"/>` +
      `<path d="M18 -32 C8 -44 -10 -50 -22 -52" fill="none" stroke="#ffb347" stroke-width="9" stroke-linecap="round"/>` +
      `<circle cx="-30" cy="-54" r="6.5" fill="#ffd7a0"/><circle cx="-22" cy="-54" r="6.5" fill="#ffd7a0"/>` +
      // head
      `<circle cx="0" cy="-60" r="25" fill="#ffb347"/>` +
      `<circle cx="-8" cy="-62" r="8" fill="#fff"/><circle cx="9" cy="-62" r="8" fill="#fff"/>` +
      `<circle cx="-6" cy="-62" r="4.4" fill="#3a2238"/><circle cx="11" cy="-62" r="4.4" fill="#3a2238"/>` +
      `<circle cx="-7.5" cy="-64" r="1.7" fill="#fff"/><circle cx="9.5" cy="-64" r="1.7" fill="#fff"/>` +
      `<path d="M-6 -50 Q0 -43 6 -50" fill="none" stroke="#8a3a2a" stroke-width="2.8" stroke-linecap="round"/>` +
      `<circle cx="-16" cy="-52" r="4" fill="#ff8a8a" opacity="0.6"/><circle cx="16" cy="-52" r="4" fill="#ff8a8a" opacity="0.6"/>` +
      // antennae
      `<path d="M-10 -82 Q-14 -96 -22 -100 M10 -82 Q14 -96 22 -100" fill="none" stroke="#e8724a" stroke-width="4.4" stroke-linecap="round"/>` +
      `<circle cx="-23" cy="-101" r="6.5" fill="#5fd4e8"/><circle cx="23" cy="-101" r="6.5" fill="#ff8fab"/>` +
      `</g>`,
    teacup(302, 622, 0.62, "#fff6ea", "#ffb347", "#ff8fab", -8),
    s.halo(300, 600, 34, "#ffe6a8", 0.36, 0.42),
  );

  // floating hearts, stars & sparkles
  s.add(
    heart(120, 610, 10, "#ff9ab8", 'opacity="0.9"'),
    heart(492, 470, 9, "#ffe08a", 'opacity="0.9"'),
    star5(76, 446, 11, "#ffe08a", 0.92),
    star5(544, 394, 10, "#ffd0e8", 0.9),
    sparkle(196, 430, 8, "#fff6dc", 0.9),
    sparkle(412, 428, 8, "#9ff0e4", 0.88),
    sparkle(548, 610, 8, "#fff6dc", 0.88),
    sparkle(64, 552, 7, "#fff6dc", 0.85),
    // foreground clouds
    cloudBank(776, 14, 300, "#164e72", 0.6, 820, 0.95),
    cloudBank(798, 12, 220, "#0e3058", 2.4, 820, 0.92),
    dust(9902, 30, [60, 420], [540, 720], 150, ["#ffe6a8", "#fff6dc", "#ffb3d0", "#9ff0e4"], { rMax: 2.6, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }),
  );
  s.vignette(0.4, "#04102a");
}

/* ================================================================== */
/* 100 — The Rocket Treehouse                                          */
/* ================================================================== */

export function card100(s: Scene): void {
  const bg = s.lin([
    [0, "#0a1140"],
    [0.3, "#1c1c66"],
    [0.55, "#3e2882"],
    [0.76, "#723486"],
    [0.9, "#b8507e"],
    [1, "#2a1a4e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(54, 82, 170, "#ffd88a", 0.42, 0.42),
    s.halo(110, 360, 240, "#ff5a9a", 0.2, 0.42),
    s.halo(430, 420, 220, "#3ad8c8", 0.18, 0.42),
  );
  s.add(starfield(10001, 100, [0, 0, 600, 620], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc8e4"], { rMax: 2.1, sparkle: 0.26, sparkleR: 6 }));
  s.add(
    waveBand(250, 28, 320, s.lin([[0, "#5fd4e8", 0.2], [1, "#5fd4e8", 0]], 0, 0, 0, 1), 0.6, 820),
    waveBand(360, 24, 280, s.lin([[0, "#ff6a9a", 0.18], [1, "#ff6a9a", 0]], 0, 0, 0, 1), 2.2, 820),
  );
  // full golden moon top left
  s.add(
    dot(54, 84, 34, s.radAt([[0, "#fffbe6"], [0.55, "#ffe08a"], [1, "#e8a24a"]], 44, 74, 46)),
    `<circle cx="44" cy="74" r="8" fill="#e8a24a" opacity="0.35"/><circle cx="64" cy="96" r="10" fill="#e8a24a" opacity="0.3"/><circle cx="56" cy="66" r="5" fill="#e8a24a" opacity="0.3"/>`,
    star5(118, 46, 8, "#fff0c0", 0.9),
    sparkle(150, 112, 8, "#fff6dc", 0.88),
    sparkle(356, 62, 8, "#fff6dc", 0.85),
    sparkle(560, 56, 8, "#fff6dc", 0.85),
  );
  // far hills
  s.add(ridge([[0, 630], [120, 600], [260, 616], [400, 594], [520, 614], [600, 598]], "#3a2a6e", 820, { opacity: 0.85 }));
  s.add(ridge([[0, 664], [140, 640], [300, 654], [450, 636], [600, 652]], "#2a4a6e", 820, { opacity: 0.85 }));

  // BACK CANOPY clumps
  s.add(
    foliageCluster(300, 178, 208, ["#0c2448", "#103452", "#14405a", "#0e2c4e"], 10002, 30),
    foliageCluster(78, 240, 112, ["#0c2448", "#103452", "#14405a"], 10003, 14),
    foliageCluster(536, 224, 116, ["#0c2448", "#103452", "#14405a"], 10004, 14),
    foliageCluster(196, 92, 72, ["#103452", "#14405a", "#1a5062"], 10005, 10),
    foliageCluster(432, 74, 84, ["#103452", "#14405a", "#1a5062"], 10006, 11),
  );

  // TREE trunk, roots and branches
  const bark = s.linAt([[0, "#8a5460"], [0.45, "#643a4e"], [1, "#301c36"]], 180, 400, 330, 730);
  s.add(
    // roots
    `<path d="M176 742 C160 720 140 714 112 716 C144 706 178 708 204 722 L194 744 Z" fill="#42263c"/>`,
    `<path d="M318 742 C344 720 374 712 404 714 C374 706 338 708 306 724 L310 746 Z" fill="#42263c"/>`,
    // left & right big branches
    `<path d="M232 536 C194 506 160 470 134 426 C128 416 136 408 146 414 C178 446 208 472 246 494 Z" fill="#5c344a"/>`,
    `<path d="M276 508 C318 480 358 446 396 408 C404 400 414 408 408 418 C372 462 332 492 290 526 Z" fill="#5c344a"/>`,
    // trunk
    `<path d="M186 744 C204 664 210 580 202 498 C198 456 190 432 174 410 L210 400 C228 428 240 458 246 494 L250 446 L286 446 L282 500 C294 464 312 432 338 408 L362 418 C334 440 314 470 304 508 C288 586 292 660 308 744 Z" fill="${bark}"/>`,
    // bark texture
    `<path d="M222 730 C232 650 234 560 224 480 M262 724 C252 640 256 560 266 496 M292 708 C284 640 290 580 300 536" fill="none" stroke="#3a2038" stroke-width="4" opacity="0.55" stroke-linecap="round"/>`,
    `<path d="M206 690 C214 620 216 560 208 500 M276 680 C270 620 274 560 284 512" fill="none" stroke="#b07880" stroke-width="4" opacity="0.4" stroke-linecap="round"/>`,
    `<ellipse cx="238" cy="608" rx="12" ry="18" fill="#3a2038" opacity="0.55"/><ellipse cx="238" cy="608" rx="6" ry="10" fill="#2a162a" opacity="0.6"/>`,
    `<path d="M204 548 C192 532 186 514 188 498" fill="none" stroke="#c88a80" stroke-width="3.4" opacity="0.45" stroke-linecap="round"/>`,
  );

  // ROCKET TREEHOUSE
  s.add(s.halo(300, 310, 190, "#ffd88a", 0.3, 0.42));
  s.add(rocket(s, 300, 318, 2.55, 0, "#f6f2ff", "#ff6b7a", "#2ec4b6", "#ffe6a0", { stripe: "#ffd166" }));
  // upper cabin window details
  s.add(
    `<path d="M274 298 L326 298 M300 272 L300 324" stroke="#c98a4a" stroke-width="4.4"/>`,
    `<circle cx="300" cy="298" r="25.5" fill="none" stroke="#ffd166" stroke-width="5"/>`,
    `<path d="M282 292 A22 22 0 0 1 296 276" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    // second porthole
    `<circle cx="300" cy="376" r="21" fill="#ffd166"/><circle cx="300" cy="376" r="15.5" fill="#ffe6a0"/>` +
      `<circle cx="300" cy="376" r="15.5" fill="none" stroke="#fff" stroke-width="2.6" opacity="0.7"/>` +
      star5(300, 376, 9, "#ff8a5a", 0.9) +
      // door
      `<path d="M280 446 L280 416 C280 390 320 390 320 416 L320 446 Z" fill="#2a8a9a" stroke="#ffd166" stroke-width="5"/>` +
      `<path d="M287 444 L287 418 C287 400 313 400 313 418 L313 444 Z" fill="#ffd166"/>` +
      `<circle cx="300" cy="422" r="8" fill="#8fe8f0" stroke="#c98a4a" stroke-width="3.4"/>` +
      `<circle cx="312" cy="434" r="3.4" fill="#c98a4a"/>` +
      `<rect x="272" y="440" width="56" height="10" rx="4" fill="#a86a3a"/>` +
      // little name-plate star above door
      star5(300, 334, 11, "#2ec4b6", 0.95),
    // decorative stripes near base
    `<path d="M250 434 C276 444 324 444 350 434" fill="none" stroke="#ffd166" stroke-width="5" opacity="0.85"/>`,
  );

  // PLATFORM deck
  s.add(
    `<path d="M214 462 L230 482 L216 470 Z M386 462 L370 482 L384 470 Z" fill="#8a5a30"/>`,
    `<rect x="184" y="446" width="232" height="17" rx="6" fill="#c98a4a"/>`,
    `<rect x="184" y="446" width="232" height="5" rx="2.5" fill="#ffe0a0" opacity="0.7"/>`,
    `<rect x="184" y="457" width="232" height="7" fill="#8a5a30"/>`,
    `<path d="M204 463 L204 472 M300 463 L300 474 M396 463 L396 472" stroke="#5c3a24" stroke-width="4" stroke-linecap="round"/>`,
  );

  // ladder from platform to ground
  const ladTop: Pt = [386, 452];
  const ladBot: Pt = [414, 700];
  const ldx = ladBot[0] - ladTop[0];
  const ldy = ladBot[1] - ladTop[1];
  const llen = Math.hypot(ldx, ldy);
  const lux = ldx / llen;
  const luy = ldy / llen;
  const lnx = -luy;
  const lny = lux;
  let ladder = "";
  for (const side of [-1, 1]) {
    const ax = ladTop[0] + lnx * 14 * side;
    const ay = ladTop[1] + lny * 14 * side;
    const bx = ladBot[0] + lnx * 14 * side;
    const by = ladBot[1] + lny * 14 * side;
    ladder += `<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(bx)}" y2="${f(by)}" stroke="#8a5a30" stroke-width="9" stroke-linecap="round"/>`;
    ladder += `<line x1="${f(ax - 1.6)}" y1="${f(ay)}" x2="${f(bx - 1.6)}" y2="${f(by)}" stroke="#f0b06a" stroke-width="2.8" stroke-linecap="round" opacity="0.75"/>`;
  }
  for (let i = 1; i <= 8; i++) {
    const t = i / 9;
    const cx = ladTop[0] + ldx * t;
    const cy = ladTop[1] + ldy * t;
    ladder += `<line x1="${f(cx - lnx * 14)}" y1="${f(cy - lny * 14)}" x2="${f(cx + lnx * 14)}" y2="${f(cy + lny * 14)}" stroke="#c98a4a" stroke-width="6" stroke-linecap="round"/>`;
  }
  s.add(ladder);
  // little kid climbing ladder
  s.add(
    `<g transform="translate(398 610) rotate(-6)">` +
      `<circle cx="0" cy="-30" r="14" fill="#ffd7b5"/>` +
      `<path d="M-14 -32 C-12 -46 12 -46 14 -32 C8 -40 -8 -40 -14 -32 Z" fill="#3a2a4a"/>` +
      `<circle cx="0" cy="-46" r="7" fill="#ff8a6a"/>` +
      `<circle cx="-4" cy="-30" r="2" fill="#2a2238"/><circle cx="5" cy="-30" r="2" fill="#2a2238"/>` +
      `<path d="M-3 -24 Q0 -21 3 -24" fill="none" stroke="#a84a3a" stroke-width="1.8" stroke-linecap="round"/>` +
      `<path d="M-11 -18 C-14 -4 -10 8 0 10 C10 8 14 -4 11 -18 Z" fill="#5fd4e8"/>` +
      `<path d="M-10 8 L-16 24 M8 8 L14 22" stroke="#3a4a8a" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M-12 -12 C-22 -16 -26 -24 -24 -30 M10 -12 C18 -18 20 -26 20 -32" fill="none" stroke="#5fd4e8" stroke-width="6" stroke-linecap="round"/>` +
      `</g>`,
  );

  // KIDS on the platform (behind railing)
  s.add(
    kid(238, 450, 1.45, { shirt: "#ffd166", pants: "#3a5ac8", hair: "#5a3524", hairStyle: 3, pose: 1 }),
    kid(348, 446, 1.38, { shirt: "#ff7a6a", skirt: "#2ec4b6", hair: "#2a2238", hairStyle: 2, pose: 5 }),
  );
  // railing
  s.add(
    `<g stroke="#e8b06a" stroke-width="6" stroke-linecap="round" fill="none">` +
      `<path d="M192 446 L192 414 M230 446 L230 414 M270 446 L270 414 M190 416 L272 416"/>` +
      `<path d="M330 446 L330 414 M368 446 L368 414 M408 446 L408 414 M328 416 L410 416"/>` +
      `</g>`,
    `<circle cx="192" cy="412" r="5" fill="#ffe08a"/><circle cx="270" cy="412" r="5" fill="#ffe08a"/><circle cx="330" cy="412" r="5" fill="#ffe08a"/><circle cx="408" cy="412" r="5" fill="#ffe08a"/>`,
  );

  // fairy light string across right & left
  const lightStr = (x0: number, y0: number, x1: number, y1: number, sag: number, n: number): string => {
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2 + sag;
    let g = strokePath(`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`, "#ffe6c0", 2.4, 'opacity="0.7"');
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1;
      const c = ["#ffd166", "#ff8fb8", "#9ff0e4", "#ffe9b0"][i % 4];
      g += s.halo(x, y + 10, 22, c, 0.55, 0.4) + dot(x, y + 10, 5, c) + `<path d="M${f(x)} ${f(y)} L${f(x)} ${f(y + 5)}" stroke="#ffe6c0" stroke-width="2.4"/>`;
    }
    return g;
  };
  s.add(
    lightStr(300, 424, 600, 342, 46, 7),
    lightStr(300, 424, 0, 382, 42, 6),
  );

  // FRONT CANOPY / foliage sprigs
  s.add(
    foliageCluster(78, 300, 84, ["#2a8a62", "#3aa86c", "#5fc482", "#2a8a62"], 10007, 14),
    foliageCluster(546, 300, 60, ["#2a8a62", "#3aa86c", "#5fc482", "#2a8a62"], 10008, 11),
    foliageCluster(160, 344, 52, ["#2a8a62", "#3aa86c", "#5fc482"], 10009, 8),
    foliageCluster(570, 234, 62, ["#227a5c", "#2f9a6a", "#4ab87c"], 10010, 9),
    foliageCluster(36, 214, 66, ["#227a5c", "#2f9a6a", "#4ab87c"], 10011, 10),
    leaf(196, 400, 54, -158, "#3aa86c", "#8fe0a0"),
    leaf(188, 420, 48, -128, "#2f9a62", "#8fe0a0"),
    leaf(408, 380, 52, -22, "#3aa86c", "#8fe0a0"),
    leaf(418, 404, 46, -52, "#2f9a62", "#8fe0a0"),
    // little hanging stars in the tree
    star5(108, 300, 9, "#ffe08a", 0.92),
    star5(496, 250, 8, "#fff0c0", 0.9),
    sparkle(154, 250, 8, "#fff6dc", 0.88),
    sparkle(556, 360, 7, "#fff6dc", 0.85),
  );
  // glowing countdown lamp hanging in front of the leaves
  s.add(
    `<path d="M446 276 L446 300" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M404 394 C416 360 428 322 446 300" fill="none" stroke="#c98a4a" stroke-width="6" stroke-linecap="round" opacity="0.9"/>`,
    s.halo(446, 334, 100, "#ff7a5a", 0.65, 0.42),
    `<path d="M428 290 L464 290 L457 302 L435 302 Z" fill="#c98a4a"/>`,
    `<circle cx="446" cy="334" r="31" fill="#c98a4a"/><circle cx="446" cy="334" r="25" fill="${s.radAt([[0, "#fffbe0"], [0.45, "#ffd166"], [0.8, "#ff7a4a"], [1, "#e83a4a"]], 440, 326, 33)}"/>`,
    `<path d="M430 324 A20 20 0 0 1 444 312" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    [0, 60, 120, 180, 240, 300].map((a) => {
      const rad = (a * Math.PI) / 180;
      return `<line x1="${f(446 + Math.cos(rad) * 38)}" y1="${f(334 + Math.sin(rad) * 38)}" x2="${f(446 + Math.cos(rad) * 50)}" y2="${f(334 + Math.sin(rad) * 50)}" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" opacity="0.9"/>`;
    }).join(""),
  );

  // GROUND lawn
  s.add(
    ridge([[0, 708], [100, 678], [220, 692], [340, 674], [460, 688], [600, 668]], s.lin([[0, "#2a7a68"], [0.5, "#1e6258"], [1, "#104046"]]), 820),
    ridge([[0, 764], [140, 740], [300, 752], [450, 734], [600, 748]], s.lin([[0, "#1c5a52"], [1, "#0a2e36"]]), 820),
  );
  // roots grass & stepping stones
  s.add(
    ellipse(414, 710, 34, 9, "#8a7a9a", 'opacity="0.7"'),
    ellipse(378, 730, 40, 10, "#9a8aaa", 'opacity="0.65"'),
    ellipse(338, 752, 44, 11, "#9a8aaa", 'opacity="0.6"'),
    ellipse(292, 774, 46, 12, "#8a7a9a", 'opacity="0.55"'),
    ellipse(248, 792, 40, 10, "#7a6a8a", 'opacity="0.5"'),
    grassTuft(178, 760, 44, "#144a48"),
    grassTuft(232, 772, 36, "#1a5a52"),
    grassTuft(480, 760, 42, "#144a48"),
    grassTuft(566, 776, 44, "#0e3a40"),
    grassTuft(30, 782, 42, "#0e3a40"),
    grassTuft(120, 786, 36, "#0e3a40"),
    grassTuft(352, 790, 34, "#144a48"),
  );
  // flowers & lantern at tree base
  s.add(
    wildflower(74, 742, 112, 23, "#ffd166", "#8a4a2a", "#1e6258", 12, -8, 8),
    wildflower(128, 754, 76, 17, "#ff8fab", "#ffe08a", "#1e6258", 6, 6),
    wildflower(160, 768, 46, 13, "#b388ff", "#fff0b0", "#1e6258", 6, -4),
    wildflower(524, 752, 84, 19, "#ff9f6b", "#ffe08a", "#1e6258", 6, 6),
    wildflower(570, 762, 52, 14, "#ffd166", "#8a4a2a", "#1e6258", 6, -6),
    rose(206, 778, 26, 10, "#ff8fab", "#ffb3c6", "#ffe0ea"),
    roseSmall(418, 784, 22, -12, "#ffc857", "#ffe08a", "#fff4c8", "#a8701a"),
    // lantern at ladder foot
    s.halo(456, 676, 46, "#ffd166", 0.55, 0.42),
    `<rect x="450" y="676" width="12" height="34" rx="4" fill="#8a5a30"/>`,
    `<path d="M444 656 L468 656 L472 678 L440 678 Z" fill="${s.lin([[0, "#fff3b0"], [0.5, "#ffd166"], [1, "#ff9a3c"]])}"/>`,
    `<path d="M444 656 L468 656 L470 662 L442 662 Z" fill="#c98a4a"/>`,
    `<path d="M440 678 L472 678" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M447 654 C449 642 463 642 465 654" fill="none" stroke="#c98a4a" stroke-width="3.4" stroke-linecap="round"/>`,
    // small crate / mission box left of tree
    `<rect x="54" y="704" width="46" height="34" rx="5" fill="#a86a3a"/><rect x="54" y="704" width="46" height="8" rx="4" fill="#e8b06a"/>` +
      `<path d="M58 714 L96 714 M58 728 L96 728" stroke="#7a4a2a" stroke-width="3" opacity="0.7"/>` +
      star5(77, 722, 10, "#ffe08a", 0.95),
  );
  s.add(
    dust(10012, 30, [60, 360], [540, 740], 130, ["#fff0b8", "#ffe08a", "#9ff0e4", "#ffb3d0"], { rMax: 2.6, sparkle: 0.36, oMin: 0.3, oMax: 0.9 }),
    sparkle(360, 540, 8, "#fff6dc", 0.88),
    sparkle(196, 500, 7, "#fff6dc", 0.85),
  );
  s.vignette(0.4, "#070a24");
}

/* ================================================================== */
/* 101 — The Space Library                                             */
/* ================================================================== */

export function card101(s: Scene): void {
  const bg = s.lin([
    [0, "#120e36"],
    [0.35, "#251a58"],
    [0.7, "#38226c"],
    [1, "#1a103c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(300, 220, 260, "#8f8aff", 0.28, 0.45),
    s.halo(400, 330, 200, "#ffd88a", 0.3, 0.45),
    s.halo(120, 580, 200, "#ffb06a", 0.16, 0.45),
  );
  // wallpaper stars & dots
  let paper = "";
  const prand = rng(10101);
  for (let i = 0; i < 44; i++) {
    const x = prand() * 600;
    const y = prand() * 650;
    paper += i % 3 === 0 ? star5(x, y, 5, "#ffe0a0", 0.2) : dot(x, y, 2.2, "#ffe0a0", 0.2);
  }
  s.add(paper);

  // PORTHOLE WINDOW to space
  const pc: Pt = [300, 202];
  const pr = 102;
  const pclip = s.clipRaw(`<circle cx="${pc[0]}" cy="${pc[1]}" r="${pr}"/>`);
  s.add(
    `<circle cx="${pc[0]}" cy="${pc[1]}" r="${pr}" fill="${s.lin([[0, "#070e34"], [0.5, "#1a2a78"], [1, "#4a2a8a"]])}"/>`,
    `<g clip-path="${pclip}">` +
      starfield(10102, 36, [198, 100, 402, 304], ["#fff6d8", "#ffe6b0", "#bfe0ff"], { rMax: 1.9, sparkle: 0.3, sparkleR: 5 }) +
      s.halo(346, 190, 84, "#ff7ab0", 0.36, 0.42) +
      dot(348, 196, 33, s.radAt([[0, "#fff0d8"], [0.45, "#ffb0a0"], [0.8, "#e06a9a"], [1, "#7a3a9a"]], 338, 184, 45)) +
      `<ellipse cx="348" cy="196" rx="58" ry="15" fill="none" stroke="#ffe08a" stroke-width="4.6" opacity="0.9" transform="rotate(-18 348 196)"/>`,
      `<ellipse cx="252" cy="252" rx="22" ry="6" fill="none" stroke="#9ff0e4" stroke-width="3" transform="rotate(14 252 252)"/>`,
      star5(244, 142, 10, "#fff0c0", 0.95), sparkle(272, 226, 9, "#fff6dc", 0.9), sparkle(382, 128, 8, "#fff6dc", 0.88),
      `</g>`,
    `<circle cx="${pc[0]}" cy="${pc[1]}" r="${pr}" fill="none" stroke="#c98a4a" stroke-width="18"/>`,
    `<circle cx="${pc[0]}" cy="${pc[1]}" r="${pr}" fill="none" stroke="#ffe0a0" stroke-width="6" opacity="0.75"/>`,
    `<circle cx="${pc[0]}" cy="${pc[1]}" r="${pr - 14}" fill="none" stroke="#8a5a30" stroke-width="3" opacity="0.7"/>`,
    `<path d="M300 100 L300 304 M198 202 L402 202" stroke="#c98a4a" stroke-width="9"/>`,
    `<path d="M300 100 L300 304 M198 202 L402 202" stroke="#ffe0a0" stroke-width="2.4" opacity="0.7"/>`,
    `<circle cx="300" cy="202" r="15" fill="#c98a4a"/><circle cx="300" cy="202" r="7" fill="#ffe0a0"/>`,
    ...[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
      const rad = (a * Math.PI) / 180;
      return `<circle cx="${f(pc[0] + Math.cos(rad) * (pr + 4))}" cy="${f(pc[1] + Math.sin(rad) * (pr + 4))}" r="4.6" fill="#ffe0a0" opacity="0.85"/>`;
    }).join(""),
  );
  s.add(lightShaft(s, [[256, 296], [150, 650], [346, 650]], "#bfe0ff", 0.13, 18));

  // FLOOR
  s.add(
    `<rect x="0" y="652" width="600" height="148" fill="${s.linAt([[0, "#6a3e5a"], [0.4, "#48284c"], [1, "#1c1032"]], 0, 652, 0, 800)}"/>`,
    `<path d="M0 652 L600 652" stroke="#a86a4a" stroke-width="6" opacity="0.75"/>`,
    `<path d="M60 660 L30 800 M180 660 L160 800 M300 660 L300 800 M420 660 L440 800 M540 660 L570 800" stroke="#3a1e3a" stroke-width="3" opacity="0.5"/>`,
    `<path d="M0 700 L600 700 M0 752 L600 752" stroke="#3a1e3a" stroke-width="2.6" opacity="0.35"/>`,
  );
  // round patterned rug
  s.add(
    ellipse(300, 752, 190, 42, "#1c566a"),
    ellipse(300, 752, 176, 36, "#2a8a9a"),
    ellipse(300, 752, 176, 36, "none", 'stroke="#ffe08a" stroke-width="4" stroke-dasharray="10 9" opacity="0.8"'),
    ellipse(300, 752, 122, 24, "#23788a"),
    star5(300, 752, 22, "#ffe08a", 0.85),
    star5(232, 752, 9, "#ffe08a", 0.7), star5(368, 752, 9, "#ffe08a", 0.7),
  );

  // BOOKSHELVES
  const bookCols = ["#ff6b7a", "#ffd166", "#5fd4e8", "#b388ff", "#9ff0b4", "#ff9f6b", "#ff8fab", "#6a8aff", "#e8506a", "#3ab8c0", "#ffe0a8", "#c85aff"];
  const shelfUnit = (x0: number, w: number, seed: number): string => {
    const rnd = rng(seed);
    const cxm = x0 + w / 2;
    let g = `<path d="M${x0} 658 L${x0} 206 C${x0} 172 ${f(cxm - w * 0.3)} 152 ${f(cxm)} 152 C${f(cxm + w * 0.3)} 152 ${x0 + w} 172 ${x0 + w} 206 L${x0 + w} 658 Z" fill="#3a2248" stroke="#9a6048" stroke-width="6"/>`;
    g += `<path d="M${x0 + 8} 652 L${x0 + 8} 208 C${x0 + 8} 180 ${f(cxm - w * 0.28)} 162 ${f(cxm)} 162 C${f(cxm + w * 0.28)} 162 ${x0 + w - 8} 180 ${x0 + w - 8} 208 L${x0 + w - 8} 652 Z" fill="#22143a"/>`;
    g += `<ellipse cx="${f(cxm)}" cy="420" rx="${f(w * 0.42)}" ry="200" fill="${s.radAt([[0, "#ffb45a", 0.18], [1, "#ffb45a", 0]], cxm, 430, 190)}"/>`;
    const boards = [262, 358, 454, 550, 648];
    for (const by of boards) {
      let bx = x0 + 14;
      while (bx < x0 + w - 18) {
        const bw = 8 + rnd() * 11;
        const bh = 44 + rnd() * 26;
        if (bx + bw > x0 + w - 12) break;
        const c = bookCols[Math.floor(rnd() * bookCols.length)];
        const lean = rnd() < 0.13 ? (rnd() - 0.5) * 16 : 0;
        const rotAttr = lean ? ` transform="rotate(${f(lean)} ${f(bx + bw / 2)} ${by})"` : "";
        g += `<rect x="${f(bx)}" y="${f(by - bh)}" width="${f(bw - 1.6)}" height="${f(bh)}" rx="2.4" fill="${c}"${rotAttr}/>`;
        g += `<rect x="${f(bx + 1.6)}" y="${f(by - bh + 7)}" width="${f(bw - 4.8)}" height="4" fill="#ffe08a" opacity="0.72"${rotAttr}/>`;
        g += `<rect x="${f(bx + 1.6)}" y="${f(by - 13)}" width="${f(bw - 4.8)}" height="3.4" fill="#fff" opacity="0.35"${rotAttr}/>`;
        bx += bw + (lean ? 3 : 0.6);
      }
      g += `<rect x="${x0 + 4}" y="${by}" width="${w - 8}" height="11" rx="4" fill="#a86a3a"/>`;
      g += `<rect x="${x0 + 4}" y="${by}" width="${w - 8}" height="3.6" rx="1.8" fill="#ffd08a" opacity="0.65"/>`;
    }
    g += `<path d="M${x0 + 14} 202 C${x0 + 14} 177 ${f(cxm - w * 0.28)} 164 ${f(cxm)} 164 C${f(cxm + w * 0.28)} 164 ${x0 + w - 14} 177 ${x0 + w - 14} 202" fill="none" stroke="#ffe0a8" stroke-width="3" opacity="0.35"/>`;
    return g;
  };
  s.add(shelfUnit(4, 146, 10103), shelfUnit(452, 142, 10104));

  // shelf-top decorations
  s.add(
    // planet globe on left shelf
    `<ellipse cx="77" cy="150" rx="28" ry="8" fill="#c98a4a"/><rect x="74" y="128" width="6" height="22" fill="#c98a4a"/>`,
    `<circle cx="77" cy="112" r="23" fill="${s.rad([[0, "#e6fbff"], [0.45, "#5fd4e8"], [0.8, "#3a7ab8"], [1, "#1e2a7a"]], 0.36, 0.3, 0.82)}"/>`,
    `<path d="M60 106 C70 100 84 114 94 108" fill="none" stroke="#ffd166" stroke-width="4" opacity="0.8"/>`,
    `<ellipse cx="77" cy="112" rx="36" ry="9" fill="none" stroke="#ffe08a" stroke-width="3" transform="rotate(-18 77 112)"/>`,
    // stack of books & star on right shelf
    `<g transform="translate(522 134)"><rect x="-34" y="8" width="64" height="12" rx="3" fill="#ff6b7a" transform="rotate(-4 0 14)"/><rect x="-28" y="-4" width="56" height="11" rx="3" fill="#5fd4e8" transform="rotate(4 0 2)"/><rect x="-22" y="-15" width="46" height="10" rx="3" fill="#ffd166" transform="rotate(-2 0 -10)"/></g>`,
    star5(556, 92, 13, "#ffe08a", 0.95),
    sparkle(488, 96, 8, "#fff6dc", 0.9),
    sparkle(150, 130, 8, "#fff6dc", 0.88),
    // hanging star lanterns
    strokePath("M172 0 L168 44", "#c98a4a", 2.4),
    s.halo(168, 62, 34, "#ffd166", 0.55, 0.42),
    star5(168, 56, 14, "#ffe08a", 0.98),
    strokePath("M426 0 L430 40", "#c98a4a", 2.4),
    s.halo(430, 58, 32, "#ffd166", 0.55, 0.42),
    star5(430, 52, 13, "#ffe08a", 0.98),
  );

  // GLOWING OPEN STORY BOOK
  const obx = 400;
  const oby = 316;
  s.add(
    s.halo(obx, oby - 6, 124, "#ffe08a", 0.6, 0.42),
    s.halo(obx, oby - 6, 60, "#fffbe6", 0.65, 0.42),
    [...Array(10)].map((_, i) => {
      const a = (i * 36 + 12) * (Math.PI / 180);
      return `<line x1="${f(obx + Math.cos(a) * 50)}" y1="${f(oby + Math.sin(a) * 50)}" x2="${f(obx + Math.cos(a) * 82)}" y2="${f(oby + Math.sin(a) * 82)}" stroke="#ffe6a8" stroke-width="4.4" stroke-linecap="round" opacity="0.7"/>`;
    }).join(""),
    `<g transform="translate(${obx} ${oby}) rotate(-12) scale(0.9)">` +
      `<path d="M0 -4 C-26 -18 -58 -20 -80 -12 L-76 26 C-54 18 -26 22 0 36 Z" fill="#ff6b7a"/>` +
      `<path d="M0 -4 C26 -18 58 -20 80 -12 L76 26 C54 18 26 22 0 36 Z" fill="#e8506a"/>` +
      `<path d="M0 0 C-24 -14 -54 -16 -76 -8 L-72 24 C-50 16 -24 20 0 32 Z" fill="#fff6dc"/>` +
      `<path d="M0 0 C24 -14 54 -16 76 -8 L72 24 C50 16 24 20 0 32 Z" fill="#fff0c8"/>` +
      `<path d="M-62 2 C-46 -4 -28 -2 -14 6 M-60 12 C-44 6 -28 8 -14 16 M62 2 C46 -4 28 -2 14 6 M60 12 C44 6 28 8 14 16" fill="none" stroke="#c98a4a" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>` +
      star5(0, 6, 13, "#ffd166", 0.98) +
      `</g>`,
    star5(494, 250, 11, "#ffe08a", 0.95),
    star5(432, 214, 8, "#fff0c0", 0.92),
    sparkle(520, 300, 10, "#fffbe6", 0.95),
    sparkle(474, 200, 8, "#9ff0e4", 0.9),
    sparkle(372, 260, 7, "#ffd0e8", 0.9),
  );

  // FLOATING ASTRONAUT LIBRARIAN
  const suit = s.lin([[0, "#ffffff"], [0.55, "#eef2ff"], [1, "#b8c4e8"]]);
  s.add(
    `<g transform="translate(222 506) rotate(24) scale(1.6)">` +
      // backpack
      `<rect x="18" y="-94" width="34" height="58" rx="12" fill="#cfd8ee"/><rect x="24" y="-86" width="20" height="16" rx="5" fill="#8a6aff"/><circle cx="34" cy="-56" r="6" fill="#ffd166"/>` +
      // kicking legs
      `<path d="M-10 -34 C-22 -14 -30 4 -36 18" fill="none" stroke="${suit}" stroke-width="19" stroke-linecap="round"/>` +
      `<path d="M-20 -20 L-12 -16" stroke="#8a6aff" stroke-width="4.4" stroke-linecap="round"/>` +
      `<ellipse cx="-39" cy="23" rx="15" ry="9" fill="#d8e0f4" transform="rotate(30 -39 23)"/><ellipse cx="-48" cy="27" rx="9" ry="8" fill="#8a94b8" transform="rotate(30 -48 27)"/>` +
      `<path d="M10 -34 C17 -12 15 10 8 26" fill="none" stroke="${suit}" stroke-width="19" stroke-linecap="round"/>` +
      `<path d="M8 -18 L19 -16" stroke="#8a6aff" stroke-width="4.4" stroke-linecap="round"/>` +
      `<ellipse cx="7" cy="31" rx="15" ry="9" fill="#d8e0f4"/><ellipse cx="9" cy="39" rx="9" ry="8" fill="#8a94b8"/>` +
      // torso
      `<path d="M-28 -38 C-32 -66 -24 -92 0 -94 C24 -92 32 -66 28 -38 C18 -30 -18 -30 -28 -38 Z" fill="${suit}"/>` +
      `<path d="M-28 -38 C-32 -66 -24 -92 0 -94 C24 -92 32 -66 28 -38 C18 -30 -18 -30 -28 -38 Z" fill="${s.lin([[0, "#ffffff", 0.4], [1, "#6a7ab8", 0.25]])}"/>` +
      `<rect x="-17" y="-84" width="30" height="26" rx="7" fill="#2a3a76"/>` +
      `<circle cx="-9" cy="-71" r="4.4" fill="#ffd166"/><circle cx="1" cy="-71" r="4.4" fill="#5fd4e8"/><path d="M-10 -80 L9 -80" stroke="#ff8a5a" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M-26 -48 C-10 -42 10 -42 26 -48" fill="none" stroke="#8a94b8" stroke-width="6"/><rect x="-6" y="-50" width="12" height="10" rx="2.4" fill="#8a6aff"/>` +
      star5(16, -40, 7, "#ffd166", 0.95) +
      // arm reaching for glowing book (up-right)
      `<path d="M22 -78 C36 -88 48 -104 56 -118" fill="none" stroke="${suit}" stroke-width="15" stroke-linecap="round"/>` +
      `<path d="M36 -88 L44 -82" stroke="#8a6aff" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="58" cy="-121" r="10" fill="#a8b0cc"/>` +
      // other arm hugging a book
      `<path d="M-24 -74 C-38 -68 -46 -58 -48 -48" fill="none" stroke="${suit}" stroke-width="15" stroke-linecap="round"/>` +
      `<circle cx="-50" cy="-45" r="9.4" fill="#a8b0cc"/>` +
      bookSVG(-52, -30, 0.6, -18, "#5fd4e8", "#ffe08a") +
      // helmet & head
      `<circle cx="0" cy="-122" r="38" fill="#eef2ff"/>` +
      `<circle cx="0" cy="-122" r="38" fill="none" stroke="#b8c4e8" stroke-width="4"/>` +
      `<rect x="-16" y="-90" width="32" height="10" rx="5" fill="#c8d2ea"/>` +
      `<circle cx="0" cy="-122" r="29" fill="#bfe6ff" opacity="0.42"/>` +
      `<circle cx="0" cy="-120" r="24" fill="#ffd7b5"/>` +
      `<path d="M-24 -124 C-22 -148 22 -148 24 -124 C12 -136 -12 -136 -24 -124 Z" fill="#6a3a2a"/>` +
      `<circle cx="0" cy="-150" r="8" fill="#6a3a2a"/>` +
      // little round glasses
      `<circle cx="-9" cy="-120" r="8" fill="none" stroke="#c98a4a" stroke-width="2.4"/><circle cx="9" cy="-120" r="8" fill="none" stroke="#c98a4a" stroke-width="2.4"/>` +
      `<path d="M-1 -120 L1 -120" stroke="#c98a4a" stroke-width="2.4"/>` +
      happyEyes(0, -120, 9, 1.0, "#3a2218", 2.0) +
      smile(0, -109, 1.1, "#a84a3a", true) +
      `<circle cx="-15" cy="-111" r="4.2" fill="#ff8a8a" opacity="0.55"/><circle cx="15" cy="-111" r="4.2" fill="#ff8a8a" opacity="0.55"/>` +
      `<path d="M-24 -138 A30 30 0 0 1 4 -150" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.65"/>` +
      `<path d="M18 -102 A30 30 0 0 0 26 -118" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity="0.45"/>` +
      sparkle(20, -142, 8, "#fffbe6", 0.9) +
      `</g>`,
  );
  // little swirl lines showing zero-gravity drift
  s.add(
    `<path d="M150 404 C136 420 130 440 134 462" fill="none" stroke="#bfe0ff" stroke-width="3.4" stroke-linecap="round" opacity="0.45" stroke-dasharray="3 10"/>`,
    `<path d="M206 620 C186 606 170 588 162 566" fill="none" stroke="#bfe0ff" stroke-width="3.4" stroke-linecap="round" opacity="0.4" stroke-dasharray="3 10"/>`,
    sparkle(150, 426, 8, "#fff6dc", 0.9),
    sparkle(188, 610, 7, "#9ff0e4", 0.85),
  );

  // FLOATING BOOKS & LOOSE PAGES
  const bookPos: Array<[number, number, number, number, string, string]> = [
    [176, 398, 0.84, -24, "#ff6b7a", "#ffe08a"],
    [346, 432, 0.78, 18, "#5fd4e8", "#ffe08a"],
    [398, 520, 0.82, -16, "#ffd166", "#ff6b7a"],
    [166, 574, 0.8, 14, "#2ec4b6", "#ffe08a"],
    [292, 590, 0.72, 8, "#9a6aff", "#ffe08a"],
    [170, 262, 0.74, 22, "#ff9f6b", "#fff0b8"],
    [152, 330, 0.66, -18, "#ff8fab", "#ffe08a"],
    [418, 422, 0.68, -28, "#6a8aff", "#ffe08a"],
  ];
  for (const [bx, by, bsc, brot, bc, ba] of bookPos) {
    s.add(
      `<g opacity="0.95">` + bookSVG(bx, by, bsc, brot, bc, ba) + `</g>`,
    );
  }
  // loose pages
  const page = (x: number, y: number, w: number, rot: number): string =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    `<rect x="${f(-w / 2)}" y="${f(-w * 0.32)}" width="${w}" height="${f(w * 0.64)}" rx="2.4" fill="#fff6dc"/>` +
    `<path d="M${f(-w * 0.34)} ${f(-w * 0.12)} L${f(w * 0.34)} ${f(-w * 0.12)} M${f(-w * 0.34)} ${f(w * 0.02)} L${f(w * 0.26)} ${f(w * 0.02)} M${f(-w * 0.34)} ${f(w * 0.16)} L${f(w * 0.14)} ${f(w * 0.16)}" stroke="#c98a4a" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>` +
    `</g>`;
  s.add(
    page(216, 336, 28, -22),
    page(116, 466, 26, 18),
    page(330, 540, 26, -12),
    page(376, 286, 24, 24),
    page(470, 474, 26, -20),
    page(238, 630, 26, 10),
    sparkle(214, 310, 7, "#fff6dc", 0.88),
    sparkle(348, 508, 7, "#fff6dc", 0.85),
    sparkle(126, 500, 7, "#ffe6a8", 0.85),
    sparkle(432, 584, 7, "#fff6dc", 0.85),
  );

  // floor props: stacked books left & cozy cushion right + lantern
  s.add(
    ellipse(140, 752, 68, 14, "#120a2a", 'opacity="0.4"'),
    `<g transform="translate(140 744)">` +
      `<rect x="-58" y="12" width="118" height="20" rx="5" fill="#3a5ac8"/><rect x="-52" y="16" width="12" height="12" fill="#ffe08a" opacity="0.8"/>` +
      `<rect x="-50" y="-6" width="104" height="19" rx="5" fill="#c8385a" transform="rotate(-3)"/>` +
      `<rect x="-44" y="-23" width="90" height="18" rx="5" fill="#2a9a9a" transform="rotate(4)"/>` +
      `<rect x="-32" y="-37" width="62" height="16" rx="5" fill="#ffd166" transform="rotate(-4)"/>` +
      star5(0, -30, 8, "#ff6b7a", 0.9) +
      `</g>`,
    // floor cushion right
    ellipse(478, 758, 62, 14, "#120a2a", 'opacity="0.4"'),
    `<path d="M420 748 C416 712 450 696 480 706 C512 694 546 712 540 748 C536 772 498 780 478 772 C452 778 424 770 420 748 Z" fill="#8a4ac8"/>`,
    `<path d="M430 742 C434 718 458 708 480 716 C504 706 528 718 532 742" fill="none" stroke="#ffb45a" stroke-width="4" opacity="0.7"/>`,
    star5(480, 744, 15, "#ffe08a", 0.9),
    // little mug & cookie on floor
    `<ellipse cx="556" cy="770" rx="20" ry="6" fill="#c98a4a"/><path d="M542 744 L570 744 L566 768 L546 768 Z" fill="#5fd4e8"/><path d="M570 750 C582 750 582 762 568 762" fill="none" stroke="#5fd4e8" stroke-width="4"/>`,
    // warm lantern on floor left-center
    s.halo(236, 722, 44, "#ffd166", 0.5, 0.42),
    `<path d="M226 706 L246 706 L250 734 L222 734 Z" fill="${s.lin([[0, "#fff3b0"], [0.5, "#ffd166"], [1, "#ff9a3c"]])}"/>`,
    `<path d="M226 706 L246 706 L248 712 L224 712 Z" fill="#c98a4a"/>`,
    `<path d="M222 734 L250 734" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M229 704 C231 692 243 692 245 704" fill="none" stroke="#c98a4a" stroke-width="3.4" stroke-linecap="round"/>`,
  );
  s.add(
    dust(10105, 34, [150, 260], [450, 640], 140, ["#fff0b8", "#ffe08a", "#9ff0e4", "#ffb3d0"], { rMax: 2.6, sparkle: 0.36, oMin: 0.3, oMax: 0.9 }),
    sparkle(258, 420, 7, "#fff6dc", 0.85),
    sparkle(358, 372, 7, "#ffe6a8", 0.85),
  );
  s.vignette(0.42, "#08051e");
}

/* ================================================================== */
/* 102 — The Comet Carousel                                            */
/* ================================================================== */

export function card102(s: Scene): void {
  const bg = s.lin([
    [0, "#0a0832"],
    [0.32, "#1e1262"],
    [0.64, "#4a1a86"],
    [0.86, "#5a2a8a"],
    [1, "#1a0e44"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    s.halo(300, 470, 340, "#ff8ab0", 0.26, 0.45),
    s.halo(120, 180, 240, "#5fd4e8", 0.2, 0.45),
    s.halo(500, 650, 240, "#ffb06a", 0.22, 0.45),
  );
  s.add(
    waveBand(230, 28, 330, s.lin([[0, "#5fd4e8", 0.2], [1, "#5fd4e8", 0]], 0, 0, 0, 1), 0.6, 820),
    waveBand(340, 24, 280, s.lin([[0, "#ff6a9a", 0.18], [1, "#ff6a9a", 0]], 0, 0, 0, 1), 2.2, 820),
  );
  s.add(starfield(10201, 115, [0, 0, 600, 800], ["#fff6d8", "#ffe6b0", "#bfe0ff", "#ffc8e4"], { rMax: 2.1, sparkle: 0.28, sparkleR: 6 }));

  // distant worlds & comet
  s.add(
    s.halo(84, 112, 60, "#ffb06a", 0.36, 0.42),
    dot(84, 112, 27, s.radAt([[0, "#fff0d0"], [0.55, "#ffb05a"], [1, "#b84a7a"]], 76, 104, 36)),
    `<ellipse cx="84" cy="112" rx="46" ry="12" fill="none" stroke="#ffe08a" stroke-width="3.6" opacity="0.85" transform="rotate(-18 84 112)"/>`,
    dot(530, 104, 19, s.radAt([[0, "#e6dcff"], [0.55, "#9a8aff"], [1, "#3a2a9a"]], 524, 98, 25)),
    sparkle(178, 96, 8, "#fff6dc", 0.88),
    sparkle(556, 238, 8, "#fff6dc", 0.85),
    // little shooting star
    strokePath("M420 60 C440 54 456 52 472 44", "#fff6dc", 3, 'opacity="0.75"'),
    star5(476, 42, 10, "#fff6dc", 0.96),
  );

  // swirling stardust motion arcs (behind carousel)
  s.add(
    `<ellipse cx="300" cy="478" rx="288" ry="214" fill="none" stroke="#ffe6a8" stroke-width="3.4" stroke-dasharray="3 17" opacity="0.48" transform="rotate(-14 300 478)"/>`,
    `<ellipse cx="300" cy="478" rx="254" ry="188" fill="none" stroke="#9ff0e4" stroke-width="2.8" stroke-dasharray="2 19" opacity="0.42" transform="rotate(9 300 478)"/>`,
    star5(40, 620, 9, "#ffe08a", 0.9),
    star5(566, 434, 9, "#ffd0e8", 0.88),
  );

  // central pole (behind canopy & deck)
  s.add(
    `<rect x="292" y="140" width="16" height="540" rx="8" fill="${s.linAt([[0, "#fff0b8"], [0.5, "#ffd166"], [1, "#c98a4a"]], 292, 0, 308, 0)}"/>`,
  );
  for (let y = 344; y < 640; y += 54) {
    s.add(`<path d="M292 ${y} Q300 ${y + 8} 308 ${y + 16} L308 ${y + 27} Q300 ${y + 19} 292 ${y + 11} Z" fill="#5fd4e8" opacity="0.85"/>`);
  }

  // CANOPY
  const apex: Pt = [300, 142];
  const rimPt = (t: number): Pt => [300 + 214 * Math.cos((t * Math.PI) / 180), 284 + 52 * Math.sin((t * Math.PI) / 180)];
  const canopyD = "M300 142 L86 284 Q300 388 514 284 Z";
  const cclip = s.clipRaw(`<path d="${canopyD}"/>`);
  let stripes = "";
  for (let i = 0; i < 8; i++) {
    const a = rimPt(i * 22.5);
    const b = rimPt((i + 1) * 22.5);
    const col = i % 2 === 0 ? "#ff5a8a" : "#fff0d8";
    stripes += `<path d="M${apex[0]} ${apex[1]} L${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])} Z" fill="${col}"/>`;
  }
  s.add(
    `<path d="${canopyD}" fill="#fff0d8"/>`,
    `<g clip-path="${cclip}">${stripes}` +
      `<path d="${canopyD}" fill="${s.linAt([[0, "#1a0a4a", 0.45], [0.35, "#1a0a4a", 0], [0.8, "#ffd166", 0.16], [1, "#1a0a4a", 0.22]], 80, 142, 410, 340)}"/>` +
      `<path d="M300 142 L136 268 M300 142 L206 300 M300 142 L300 330 M300 142 L394 300 M300 142 L464 268" fill="none" stroke="#c98a4a" stroke-width="3" opacity="0.32"/>` +
      `</g>`,
    `<path d="M86 284 Q300 388 514 284" fill="none" stroke="#ffd166" stroke-width="10"/>`,
    `<path d="M86 284 Q300 388 514 284" fill="none" stroke="#fff3c0" stroke-width="3" opacity="0.75"/>`,
    // small stars printed on canopy
    star5(230, 262, 8, "#ffe08a", 0.9),
    star5(366, 250, 8, "#fff0c0", 0.9),
    star5(300, 290, 7, "#fff0c0", 0.85),
    star5(164, 286, 6, "#ffe08a", 0.85),
    star5(438, 284, 6, "#ffe08a", 0.85),
  );
  // valance scallops, bulbs & tassels
  let val = "";
  for (let i = 0; i < 8; i++) {
    const tm = (i + 0.5) * 22.5;
    const p = rimPt(tm);
    const col = i % 2 === 0 ? "#5fd4e8" : "#ffe08a";
    val += `<ellipse cx="${f(p[0])}" cy="${f(p[1] + 8)}" rx="24" ry="14" fill="${col}" stroke="#ffd166" stroke-width="3.5"/>`;
    val += `<line x1="${f(p[0])}" y1="${f(p[1] + 21)}" x2="${f(p[0])}" y2="${f(p[1] + 34)}" stroke="#ffd166" stroke-width="3.4" stroke-linecap="round"/>`;
    val += `<circle cx="${f(p[0])}" cy="${f(p[1] + 38)}" r="6" fill="#fff0b8"/>`;
    const b = rimPt(i * 22.5);
    val += s.halo(b[0], b[1], 16, "#ffe08a", 0.6, 0.42) + `<circle cx="${f(b[0])}" cy="${f(b[1])}" r="5.5" fill="#fffbe6"/>`;
  }
  s.add(val);
  // finial star
  s.add(
    `<path d="M300 142 L300 118" stroke="#ffd166" stroke-width="8" stroke-linecap="round"/>`,
    s.halo(300, 100, 56, "#ffe08a", 0.6, 0.42),
    star5(300, 98, 26, "#ffe08a", 0.99),
    star5(300, 98, 13, "#fffbe6", 0.95),
  );

  // ride poles
  let poleG = "";
  for (const x of [146, 246, 354, 454]) {
    poleG += `<rect x="${x - 5}" y="300" width="10" height="348" rx="5" fill="${s.linAt([[0, "#fff0b8"], [0.5, "#ffd166"], [1, "#c98a4a"]], x - 5, 0, x + 5, 0)}"/>`;
    for (let y = 330; y < 630; y += 48) {
      poleG += `<path d="M${x - 5} ${y} L${x + 5} ${y + 9} L${x + 5} ${y + 19} L${x - 5} ${y + 10} Z" fill="#5fd4e8" opacity="0.85"/>`;
    }
    poleG += star5(x, 316, 9, "#fff0b8", 0.95);
  }
  s.add(poleG);

  // deck underside & hanging finial
  const deckY = 650;
  s.add(
    `<ellipse cx="300" cy="${deckY + 42}" rx="176" ry="36" fill="#1a1252"/>`,
    `<path d="M300 ${deckY + 72} L300 ${deckY + 104}" stroke="#ffd166" stroke-width="8" stroke-linecap="round"/>`,
    s.halo(300, deckY + 118, 32, "#ffe08a", 0.55, 0.42),
    star5(300, deckY + 116, 18, "#ffe08a", 0.95),
  );
  // deck skirt & top
  s.add(
    `<path d="M88 ${deckY} A212 50 0 0 0 512 ${deckY} L512 ${deckY + 26} A212 50 0 0 1 88 ${deckY + 26} Z" fill="${s.linAt([[0, "#ff5a8a"], [0.5, "#b8389a"], [1, "#5a2a8a"]], 88, 650, 512, 720)}"/>`,
    ...[110, 152, 194, 236, 278, 320, 362, 404, 446, 488].map((x, i) => {
      const yy = 652 + Math.sqrt(Math.max(0, 1 - Math.pow((x - 300) / 212, 2))) * 44;
      return `<path d="M${x} ${f(yy)} l14 22" stroke="${i % 2 ? "#ffe08a" : "#5fd4e8"}" stroke-width="5" opacity="0.65" stroke-linecap="round"/>`;
    }).join(""),
    `<ellipse cx="300" cy="${deckY}" rx="212" ry="50" fill="${s.radAt([[0, "#5fd4e8"], [0.5, "#2a8ab0"], [1, "#1e3a8a"]], 300, 640, 230)}"/>`,
    `<ellipse cx="300" cy="${deckY}" rx="212" ry="50" fill="none" stroke="#ffd166" stroke-width="6"/>`,
    `<ellipse cx="300" cy="${deckY}" rx="176" ry="38" fill="none" stroke="#9ff0e4" stroke-width="3.4" opacity="0.65"/>`,
    `<ellipse cx="300" cy="${deckY}" rx="120" ry="24" fill="#2a3a9a" opacity="0.45"/>`,
    star5(120, deckY + 24, 9, "#ffe08a", 0.85),
    star5(300, deckY + 34, 13, "#ffe08a", 0.85),
    star5(480, deckY + 24, 9, "#ffe08a", 0.85),
  );
  // glowing bulbs along front edge of deck
  let deckBulbs = "";
  for (let t = 12; t <= 168; t += 19.5) {
    const x = 300 + 212 * Math.cos((t * Math.PI) / 180);
    const y = deckY + 50 * Math.sin((t * Math.PI) / 180);
    deckBulbs += s.halo(x, y, 16, "#fff0b8", 0.55, 0.42) + `<circle cx="${f(x)}" cy="${f(y)}" r="5.5" fill="#fffbe6"/>`;
  }
  s.add(deckBulbs);

  // comet-horse helper
  const cometHorse = (
    x: number,
    y: number,
    sc: number,
    flip: number,
    rot: number,
    body: string,
    belly: string,
    saddleC: string,
    mane: string,
    tailA: string,
    tailB: string,
  ): string => {
    const tg = s.linAt([[0, tailB, 0], [0.42, tailB, 0.72], [0.82, tailA, 0.9], [1, tailA, 0.98]], -128, -74, -18, -10);
    return (
      `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc * flip)} ${f(sc)})">` +
        // comet tail streaming from rump
        `<path d="M-28 -14 C-58 -18 -88 -36 -124 -72 C-92 -44 -62 -36 -40 -34 C-66 -52 -92 -82 -110 -118 C-80 -88 -52 -64 -22 -46 C-36 -64 -48 -90 -52 -120 C-32 -90 -14 -60 -2 -28 Z" fill="${tg}"/>` +
        `<path d="M-34 -12 C-62 -24 -86 -48 -106 -80" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
        star5(-102, -92, 8, "#ffe08a", 0.9) + sparkle(-74, -70, 7, "#fffbe6", 0.9) + sparkle(-116, -46, 6, "#ffd0e8", 0.85) +
        // galloping legs
        `<path d="M26 10 C44 18 58 20 68 14" fill="none" stroke="${belly}" stroke-width="9.5" stroke-linecap="round"/>` +
        `<path d="M22 14 C36 28 48 34 60 32" fill="none" stroke="${body}" stroke-width="9.5" stroke-linecap="round"/>` +
        `<path d="M-24 12 C-42 22 -56 32 -68 44" fill="none" stroke="${belly}" stroke-width="9.5" stroke-linecap="round"/>` +
        `<path d="M-28 6 C-48 8 -66 12 -82 20" fill="none" stroke="${body}" stroke-width="9.5" stroke-linecap="round"/>` +
        `<circle cx="68" cy="14" r="5" fill="#ffd166"/><circle cx="60" cy="32" r="5" fill="#ffd166"/><circle cx="-68" cy="44" r="5" fill="#ffd166"/><circle cx="-82" cy="20" r="5" fill="#ffd166"/>` +
        // body
        `<ellipse cx="0" cy="0" rx="40" ry="23" fill="${body}"/>` +
        `<path d="M-32 8 C-12 19 16 19 34 8 C16 23 -14 23 -32 8 Z" fill="${belly}" opacity="0.8"/>` +
        // saddle
        `<path d="M-18 -22 C-4 -28 10 -28 22 -22 L18 -4 C6 -8 -6 -8 -14 -4 Z" fill="${saddleC}"/>` +
        `<path d="M-18 -22 C-4 -28 10 -28 22 -22" fill="none" stroke="#ffe08a" stroke-width="4"/>` +
        star5(2, -13, 6, "#fff0b8", 0.95) +
        // neck & head
        `<path d="M24 -10 C34 -26 42 -40 52 -50 L68 -40 C58 -28 48 -12 40 6 Z" fill="${body}"/>` +
        `<ellipse cx="62" cy="-46" rx="17" ry="12" fill="${body}" transform="rotate(-28 62 -46)"/>` +
        `<path d="M52 -58 L48 -72 L60 -62 Z M64 -60 L68 -72 L74 -58 Z" fill="${body}"/>` +
        `<ellipse cx="72" cy="-40" rx="8" ry="6" fill="${belly}" transform="rotate(-28 72 -40)"/>` +
        `<circle cx="54" cy="-52" r="2.6" fill="#2a2238"/><circle cx="74" cy="-44" r="1.8" fill="#5a3a3a"/>` +
        // bridle & mane
        `<path d="M58 -54 L70 -36 M46 -58 L58 -46" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>` +
        `<path d="M48 -56 C36 -58 24 -48 16 -36 C28 -44 38 -46 48 -44 Z" fill="${mane}"/>` +
        `<path d="M40 -42 C28 -42 18 -34 12 -24" fill="none" stroke="${mane}" stroke-width="6" stroke-linecap="round"/>` +
        `</g>`
    );
  };

  // tiny ringed planet seat on the left-center pole
  s.add(
    `<ellipse cx="246" cy="566" rx="44" ry="12" fill="none" stroke="#ffd166" stroke-width="7" transform="rotate(-16 246 566)"/>`,
    `<circle cx="246" cy="566" r="30" fill="${s.rad([[0, "#fff0d8"], [0.4, "#ffb0c0"], [0.78, "#d86a9a"], [1, "#7a3a9a"]], 0.35, 0.3, 0.82)}"/>`,
    `<path d="M217 566 C226 588 268 592 276 566" fill="none" stroke="#ffd166" stroke-width="7"/>`,
    happyEyes(246, 562, 10, 1.0, "#5a2452", 2.0) +
      smile(246, 572, 1.0, "#a84a5a", true) +
      `<circle cx="231" cy="570" r="4" fill="#ff7a9a" opacity="0.6"/><circle cx="261" cy="570" r="4" fill="#ff7a9a" opacity="0.6"/>`,
    strokePath(ringArc(246, 566, 44, 12, -16, 184, 356), "#ffd166", 7),
    strokePath(ringArc(246, 566, 44, 12, -16, 184, 356), "#fff3c0", 2.4, 'opacity="0.8"'),
  );
  // little golden star seat on right-center pole
  s.add(
    s.halo(354, 574, 56, "#ffe08a", 0.42, 0.42),
    star5(354, 574, 40, "#ffd166", 0.99),
    star5(354, 574, 31, "#ffe9a8", 0.95),
    openEyes(354, 568, 9, 1.05, "#6a3a1a") +
      smile(354, 578, 1.05, "#6a3a1a", true) +
      `<circle cx="340" cy="576" r="4" fill="#ff9a6a" opacity="0.55"/><circle cx="368" cy="576" r="4" fill="#ff9a6a" opacity="0.55"/>`,
    `<path d="M330 596 C342 606 366 606 378 596" fill="none" stroke="#5fd4e8" stroke-width="7" stroke-linecap="round"/>`,
    star5(354, 602, 7, "#fffbe6", 0.95),
  );

  // COMET HORSES (focal)
  s.add(cometHorse(152, 512, 1.1, -1, -6, "#fff6ea", "#ffd8c8", "#5fd4e8", "#ffd166", "#ffe08a", "#ff6b9a"));
  s.add(cometHorse(448, 520, 1.04, 1, 5, "#fff0f6", "#ffc8d8", "#ff6b8a", "#5fd4e8", "#9ff0e4", "#b388ff"));

  // foreground clouds, dust & sparkles
  s.add(
    cloudBank(772, 16, 300, "#24165e", 0.6, 820, 0.95),
    cloudBank(796, 12, 220, "#140c3e", 2.4, 820, 0.92),
    star5(70, 676, 10, "#ffe08a", 0.92),
    star5(548, 664, 10, "#ffd0e8", 0.9),
    sparkle(120, 686, 8, "#fff6dc", 0.88),
    sparkle(486, 686, 8, "#fff6dc", 0.88),
    sparkle(228, 372, 8, "#fff6dc", 0.88),
    sparkle(382, 366, 8, "#fffbe6", 0.88),
    dust(10202, 36, [50, 160], [550, 760], 230, ["#fff6d8", "#ffe08a", "#ffb3d0", "#9ff0ff"], { rMax: 2.8, sparkle: 0.36, oMin: 0.3, oMax: 0.9 }),
  );
  s.vignette(0.42, "#07041e");
}

/* === END === */

export const cosmosA: Array<(s: Scene) => void> = [
  card85,
  card86,
  card87,
  card88,
  card89,
  card90,
  card91,
  card92,
  card93,
  card94,
  card95,
  card96,
  card97,
  card98,
  card99,
  card100,
  card101,
  card102,
];

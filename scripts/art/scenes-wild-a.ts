/**
 * Wild Earth deck: cards 193–210.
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
  foliageCluster,
  scatter,
  strokePath,
  lightShaft,
  type Pt,
} from "./kit.ts";

/* ------------------------------------------------------------------ */
/* Local helpers                                                       */
/* ------------------------------------------------------------------ */

function poly(pts: Pt[], fill: string, extra = ""): string {
  return `<polygon points="${pts.map((p) => `${f(p[0])},${f(p[1])}`).join(" ")}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

function bubbles(items: Array<[number, number, number]>, color = "#e2f9ff"): string {
  return items
    .map(
      ([bx, by, r]) =>
        `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(r)}" fill="${color}" opacity="0.16"/>` +
        `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(r)}" fill="none" stroke="${color}" stroke-width="${f(Math.max(1.2, r * 0.16))}" opacity="0.78"/>` +
        `<circle cx="${f(bx - r * 0.34)}" cy="${f(by - r * 0.34)}" r="${f(Math.max(1, r * 0.2))}" fill="#fff" opacity="0.85"/>`,
    )
    .join("");
}

/** Toucan, origin at body center, facing right. */
function toucan(x: number, y: number, s: number, flip = 1, rot = 0, wingUp = false): string {
  const bodyC = "#161a26";
  const wingC = "#283548";
  const wing = wingUp
    ? `<path d="M-8 -8 C-20 -42 -46 -64 -66 -70 C-54 -46 -42 -26 -30 -6 Z" fill="${wingC}"/>`
    : `<path d="M-14 -8 C-34 -6 -48 10 -44 28 C-28 24 -12 12 -4 -2 Z" fill="${wingC}"/>`;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M-24 6 C-48 22 -62 46 -58 64 C-42 56 -28 40 -14 22 Z" fill="${wingC}"/>` +
    `<path d="M-26 0 C-52 6 -66 22 -66 40 C-48 36 -34 26 -18 14 Z" fill="${bodyC}"/>` +
    `<ellipse cx="0" cy="4" rx="32" ry="26" fill="${bodyC}"/>` +
    `<path d="M8 -20 C28 -14 34 4 26 20 C18 26 8 20 6 6 Z" fill="#f6d55c"/>` +
    `<path d="M20 -16 C28 -8 30 2 26 12" fill="none" stroke="#fff6d8" stroke-width="3" opacity="0.6"/>` +
    wing +
    `<circle cx="16" cy="-24" r="20" fill="${bodyC}"/>` +
    `<path d="M20 -42 C44 -54 82 -40 100 -14 C84 -6 62 -8 42 -12 C30 -14 22 -24 20 -42 Z" fill="#ff9f1c"/>` +
    `<path d="M20 -40 C42 -50 74 -40 92 -20 C74 -24 52 -28 28 -30 Z" fill="#ffd166" opacity="0.7"/>` +
    `<path d="M78 -34 C90 -28 98 -20 100 -14 C90 -8 80 -8 70 -10 C74 -18 76 -26 78 -34 Z" fill="#1b1522"/>` +
    `<path d="M20 -42 C44 -54 82 -40 100 -14" fill="none" stroke="#c95e0a" stroke-width="2.6" opacity="0.6"/>` +
    `<circle cx="20" cy="-30" r="6.6" fill="#48cae4"/><circle cx="21" cy="-30" r="4" fill="#101420"/><circle cx="22.4" cy="-31.6" r="1.4" fill="#fff"/>` +
    `</g>`
  );
}

/** Storybook elephant, feet at origin, facing right. */
function elephant(
  x: number,
  y: number,
  s: number,
  flip: number,
  up: boolean,
  body = "#8ea4ba",
  dark = "#61758d",
  light = "#c6d6e4",
  ear = "#e3aab2",
): string {
  const trunk = up
    ? "M60 -96 C94 -98 114 -120 110 -148 C107 -170 86 -174 82 -154"
    : "M60 -88 C90 -86 102 -64 96 -40 C92 -22 74 -20 72 -36";
  const tusk = up ? "M54 -72 C72 -74 86 -84 92 -98" : "M52 -74 C70 -70 84 -60 90 -46";
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    `<rect x="-46" y="-48" width="30" height="52" rx="12" fill="${dark}"/><rect x="14" y="-48" width="30" height="52" rx="12" fill="${dark}"/>` +
    `<path d="M-78 -82 C-96 -74 -100 -56 -92 -40" fill="none" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>` +
    `<ellipse cx="0" cy="-80" rx="86" ry="56" fill="${body}"/>` +
    `<path d="M-68 -58 C-38 -28 30 -28 68 -52 C38 -18 -40 -18 -68 -58 Z" fill="${light}" opacity="0.5"/>` +
    `<rect x="-64" y="-44" width="32" height="48" rx="12" fill="${body}"/><rect x="-8" y="-44" width="32" height="48" rx="12" fill="${body}"/>` +
    `<path d="M-60 -3 L-36 -3 M-4 -3 L20 -3" stroke="${dark}" stroke-width="4" opacity="0.6"/>` +
    `<circle cx="70" cy="-102" r="42" fill="${body}"/>` +
    `<ellipse cx="34" cy="-98" rx="34" ry="44" fill="${dark}" transform="rotate(-12 34 -98)"/>` +
    `<ellipse cx="32" cy="-96" rx="23" ry="32" fill="${ear}" transform="rotate(-12 32 -96)" opacity="0.85"/>` +
    `<path d="${trunk}" fill="none" stroke="${body}" stroke-width="23" stroke-linecap="round"/>` +
    `<path d="${trunk}" fill="none" stroke="${light}" stroke-width="6" stroke-linecap="round" opacity="0.35" transform="translate(-4 -4)"/>` +
    `<path d="${tusk}" fill="none" stroke="#fff3da" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="86" cy="-110" r="4.6" fill="#1c2434"/><circle cx="87.6" cy="-111.6" r="1.6" fill="#fff"/>` +
    `<ellipse cx="62" cy="-124" rx="14" ry="7" fill="${light}" opacity="0.35"/>` +
    `</g>`
  );
}
/** Dromedary camel silhouette, origin at feet, facing right. */
function camel(x: number, y: number, s: number, flip: number, fill: string, rim = "#f0a868"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M-24 -40 L-30 -4 L-42 -4 M-10 -40 L-2 -4 L12 -4 M18 -42 L22 -8 L34 -8 M30 -44 L36 -2 L48 -2" fill="none" stroke="${fill}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-40 -74 C-58 -72 -62 -58 -56 -46" fill="none" stroke="${fill}" stroke-width="5" stroke-linecap="round"/>` +
    `<ellipse cx="-2" cy="-66" rx="44" ry="24" fill="${fill}"/>` +
    `<path d="M-28 -78 C-26 -112 -10 -124 2 -122 C16 -122 28 -106 28 -78 Z" fill="${fill}"/>` +
    `<path d="M-24 -84 C-18 -106 -6 -114 2 -114" fill="none" stroke="${rim}" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M30 -72 C48 -80 54 -102 56 -122" fill="none" stroke="${fill}" stroke-width="15" stroke-linecap="round"/>` +
    `<path d="M56 -122 C60 -128 70 -128 76 -122 C82 -114 80 -106 72 -106 L58 -108 Z" fill="${fill}"/>` +
    `<path d="M58 -128 L58 -140 L66 -130 Z" fill="${fill}"/>` +
    `<path d="M32 -80 C46 -92 52 -110 54 -122" fill="none" stroke="${rim}" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>` +
    `</g>`
  );
}

/** Mountain goat with scarf, origin at hooves, facing right. */
function mountainGoat(x: number, y: number, s: number, flip: number, scarf = "#e8556a", scarf2 = "#fff2d8"): string {
  const fur = "#f6f1e6";
  const shade = "#c9c4cf";
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M-34 -34 L-38 0 L-26 0 L-22 -34 Z M-14 -32 L-12 0 L0 0 L2 -32 Z" fill="${shade}"/>` +
    `<path d="M22 -34 L24 0 L36 0 L34 -36 Z M40 -36 L46 -2 L58 -2 L50 -40 Z" fill="${fur}"/>` +
    `<path d="M-40 0 L-24 0 M-14 0 L2 0 M22 0 L38 0 M44 -2 L60 -2" stroke="#3a3440" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M-44 -56 C-42 -76 -20 -82 2 -76 C22 -74 34 -64 40 -54 C34 -38 8 -32 -18 -38 C-34 -42 -44 -46 -44 -56 Z" fill="${fur}"/>` +
    `<path d="M-40 -48 C-16 -36 12 -36 36 -46 C28 -34 4 -28 -18 -32 C-32 -36 -40 -40 -40 -48 Z" fill="${shade}" opacity="0.6"/>` +
    `<path d="M18 -70 C24 -92 36 -104 48 -108 C58 -100 60 -84 54 -64 C46 -56 30 -56 18 -70 Z" fill="${fur}"/>` +
    `<path d="M40 -96 C54 -106 74 -104 86 -94 C80 -82 70 -72 58 -68 C52 -78 46 -88 40 -96 Z" fill="${fur}"/>` +
    `<path d="M84 -98 C92 -96 98 -92 100 -86 C96 -80 90 -78 84 -80 C82 -86 82 -92 84 -98 Z" fill="${shade}"/>` +
    `<path d="M90 -86 C94 -82 94 -76 90 -72 C84 -74 82 -78 84 -82 Z" fill="#f6f1e6"/>` +
    `<path d="M58 -96 C42 -118 18 -128 2 -116 C20 -118 38 -108 50 -88 Z" fill="#4a4254"/>` +
    `<path d="M66 -100 C56 -122 38 -134 24 -128 C38 -126 50 -116 58 -96 Z" fill="#5f566b"/>` +
    `<path d="M60 -102 C52 -116 42 -122 34 -122" fill="none" stroke="#8a8198" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M52 -106 C44 -112 34 -106 30 -98 C38 -94 46 -96 52 -106 Z" fill="${shade}"/>` +
    `<circle cx="78" cy="-92" r="3.6" fill="#262030"/><circle cx="79.2" cy="-93.2" r="1.2" fill="#fff"/>` +
    `<path d="M44 -108 C50 -94 58 -86 68 -82 L74 -88 C64 -92 56 -100 50 -110 Z" fill="${fur}"/>` +
    `<path d="M42 -88 C56 -86 68 -82 76 -78 L74 -68 C62 -72 52 -78 40 -78 Z" fill="${scarf}"/>` +
    `<path d="M44 -84 C56 -82 66 -78 74 -74" fill="none" stroke="${scarf2}" stroke-width="3" opacity="0.85"/>` +
    `<path d="M42 -80 C24 -92 8 -96 -14 -90 C4 -84 18 -76 38 -72 Z" fill="${scarf}"/>` +
    `<path d="M36 -78 C20 -86 6 -88 -8 -86" fill="none" stroke="${scarf2}" stroke-width="3" opacity="0.85"/>` +
    `<path d="M40 -74 C24 -70 12 -62 2 -52 C16 -54 30 -62 44 -68 Z" fill="#c73f58"/>` +
    `<path d="M-20 -62 C-12 -56 6 -54 18 -60 M-10 -52 C0 -48 14 -48 24 -54" fill="none" stroke="${shade}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>` +
    `</g>`
  );
}

/** Monarch butterfly, top view, wingspan ~120 at s=1, facing up. */
function monarch(x: number, y: number, s: number, rot = 0, open = 1, orange = "#ff8c1a", dark = "#22161a", hi = "#ffc04d"): string {
  const w = 0.42 + 0.58 * open;
  const wing = (dir: 1 | -1) =>
    `<g transform="scale(${f(dir * w)} 1)">` +
    `<path d="M-2 -4 C-24 -34 -56 -38 -62 -18 C-66 0 -40 10 -6 5 Z" fill="${orange}" stroke="${dark}" stroke-width="5"/>` +
    `<path d="M-4 6 C-28 8 -48 22 -40 38 C-30 48 -8 34 -1 16 Z" fill="${orange}" stroke="${dark}" stroke-width="5"/>` +
    `<path d="M-6 2 C-26 -12 -42 -16 -54 -12 M-10 8 C-24 14 -32 22 -34 30 M-22 -6 C-32 -18 -42 -24 -50 -26" fill="none" stroke="${dark}" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>` +
    `<path d="M-6 -2 C-22 -16 -38 -22 -50 -20" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>` +
    `<circle cx="-56" cy="-24" r="2.4" fill="#fff6e0"/><circle cx="-61" cy="-10" r="2.2" fill="#fff6e0"/><circle cx="-54" cy="-4" r="1.8" fill="#fff6e0"/>` +
    `<circle cx="-36" cy="38" r="2" fill="#fff6e0"/><circle cx="-42" cy="30" r="1.8" fill="#fff6e0"/>` +
    `</g>`;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})">` +
    wing(1) +
    wing(-1) +
    `<ellipse cx="0" cy="4" rx="4.6" ry="15" fill="${dark}"/><circle cx="0" cy="-13" r="5.4" fill="${dark}"/>` +
    `<circle cx="-2.4" cy="-14" r="1.2" fill="#fff"/><circle cx="2.4" cy="-14" r="1.2" fill="#fff"/>` +
    `<path d="M-2 -17 C-8 -26 -14 -28 -18 -26 M2 -17 C8 -26 14 -28 18 -26" fill="none" stroke="${dark}" stroke-width="1.8" stroke-linecap="round"/>` +
    `<circle cx="0" cy="-6" r="3.4" fill="#fff6e0" opacity="0.9"/>` +
    `</g>`
  );
}

/** Scuba diver in horizontal swim pose, origin at torso center, facing right. */
function diver(x: number, y: number, s: number, flip: number, rot = 0, suit = "#1d3557", accent = "#ffd166", clipboard = false): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s * flip)} ${f(s)})">` +
    `<rect x="-34" y="-26" width="52" height="17" rx="8" fill="#f4c542"/><rect x="-34" y="-26" width="52" height="5" rx="2.5" fill="#fff0b0" opacity="0.7"/>` +
    `<path d="M-36 -18 L-48 -16 L-48 18 L-36 16 Z" fill="#8a8f9c"/>` +
    `<path d="M-22 6 C-44 12 -70 6 -96 12 C-104 22 -90 32 -74 30 L-98 42 C-92 54 -70 52 -52 40 C-36 32 -24 26 -14 22 Z" fill="${accent}"/>` +
    `<path d="M-22 8 C-40 14 -58 14 -78 22" fill="none" stroke="#1c2333" stroke-width="3" stroke-linecap="round" opacity="0.25"/>` +
    `<path d="M-26 -6 C-46 2 -68 10 -74 26 L-54 34 C-40 26 -26 18 -14 14 Z" fill="#2b4a6e"/>` +
    `<path d="M-18 -16 C-14 -26 10 -28 20 -18 L24 14 C12 24 -10 24 -20 14 Z" fill="${suit}"/>` +
    `<path d="M-12 -2 C0 4 12 4 20 -2" fill="none" stroke="${accent}" stroke-width="4" opacity="0.8"/>` +
    `<circle cx="34" cy="-6" r="17" fill="${suit}"/>` +
    `<ellipse cx="38" cy="-8" rx="12" ry="9" fill="#9fe3f2" stroke="#16233a" stroke-width="4"/>` +
    `<path d="M34 -16 C38 -20 44 -20 48 -16" fill="none" stroke="#16233a" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="43" cy="-8" r="2.6" fill="#16233a"/><circle cx="44" cy="-9" r="1" fill="#fff"/>` +
    `<path d="M28 8 C26 20 22 26 16 32 L24 40 C34 34 40 24 44 12 Z" fill="${suit}"/>` +
    (clipboard
      ? `<rect x="34" y="30" width="34" height="42" rx="4" fill="#e9d8b4" stroke="#6b4f32" stroke-width="3" transform="rotate(12 50 50)"/>` +
        `<rect x="42" y="24" width="16" height="8" rx="2" fill="#8a96a6" transform="rotate(12 50 50)"/>` +
        `<path d="M44 44 L64 48 M44 52 L62 56 M44 60 L58 63" stroke="#6b7a5a" stroke-width="2.6" stroke-linecap="round" transform="rotate(12 50 50)"/>` +
        `<path d="M28 8 C36 18 42 26 46 36" fill="none" stroke="${suit}" stroke-width="11" stroke-linecap="round"/>`
      : `<path d="M16 6 C28 12 42 18 56 20" fill="none" stroke="${suit}" stroke-width="11" stroke-linecap="round"/><circle cx="58" cy="20" r="6" fill="#f2c48a"/>`) +
    `</g>`
  );
}

/** Penguin, origin at feet, facing right; chick=true draws a fluffy chick. */
function penguin(x: number, y: number, s: number, flip: number, chick = false): string {
  if (chick) {
    return (
      `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
      `<ellipse cx="0" cy="-38" rx="27" ry="38" fill="#9aa4b2"/>` +
      `<ellipse cx="4" cy="-32" rx="18" ry="28" fill="#d9e0e8"/>` +
      `<circle cx="4" cy="-70" r="20" fill="#5c6474"/>` +
      `<path d="M-4 -82 C2 -90 16 -90 24 -80 C20 -70 8 -64 -2 -68 Z" fill="#eef3f8"/>` +
      `<circle cx="12" cy="-74" r="2.8" fill="#18202c"/><circle cx="12.8" cy="-74.8" r="1" fill="#fff"/>` +
      `<path d="M22 -72 L34 -68 L22 -64 Z" fill="#2a303c"/>` +
      `<path d="M-18 -44 C-32 -36 -32 -22 -24 -14 C-18 -22 -14 -32 -10 -40 Z" fill="#7f8a9a"/>` +
      `<ellipse cx="-12" cy="-2" rx="14" ry="6" fill="#2a303c"/><ellipse cx="14" cy="-2" rx="14" ry="6" fill="#2a303c"/>` +
      `<path d="M-10 -20 l3 6 M0 -16 l3 6 M12 -20 l3 6" stroke="#6b7584" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`
    );
  }
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M-26 0 C-38 -28 -32 -82 0 -100 C32 -82 38 -28 26 0 Z" fill="#1d2634"/>` +
    `<path d="M-18 -4 C-28 -30 -24 -70 0 -86 C22 -70 26 -30 16 -4 Z" fill="#f4f6f8"/>` +
    `<path d="M-20 -22 C4 -12 22 -18 30 -30 C28 -48 16 -56 6 -52 C-4 -44 -14 -34 -20 -22 Z" fill="#1d2634"/>` +
    `<circle cx="4" cy="-84" r="21" fill="#1d2634"/>` +
    `<path d="M2 -70 C12 -74 22 -72 28 -64 C24 -56 12 -54 2 -58 Z" fill="#f4f6f8"/>` +
    `<ellipse cx="12" cy="-62" rx="10" ry="7" fill="#ffb703"/><ellipse cx="-8" cy="-64" rx="7" ry="9" fill="#ffb703"/>` +
    `<circle cx="12" cy="-86" r="3" fill="#0f141e"/><circle cx="13" cy="-87" r="1.1" fill="#fff"/>` +
    `<path d="M22 -82 C34 -80 42 -76 46 -72 C38 -70 28 -72 20 -74 Z" fill="#f77f00"/>` +
    `<path d="M20 -72 C26 -70 32 -70 36 -72" fill="none" stroke="#c95e0a" stroke-width="2" opacity="0.6"/>` +
    `<path d="M-24 -46 C-40 -32 -42 -12 -34 2 C-26 -10 -20 -26 -18 -40 Z" fill="#1d2634"/>` +
    `<ellipse cx="-14" cy="0" rx="15" ry="6" fill="#f77f00"/><ellipse cx="16" cy="0" rx="15" ry="6" fill="#f77f00"/>` +
    `</g>`
  );
}

export function card193(s: Scene): void {
  const bg = s.lin([
    [0, "#072c38"],
    [0.26, "#11545c"],
    [0.55, "#2a8a74"],
    [0.8, "#175a50"],
    [1, "#082628"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(330, 200, 320, "#ffe9a8", 0.52, 0.4));
  s.add(s.halo(300, 420, 260, "#9fe8d0", 0.3, 0.45));

  // layered misty canopy ridges
  s.add(ridge([[0, 318], [90, 292], [190, 314], [290, 280], [400, 306], [510, 286], [600, 310]], "#3f9e8a", 820, { opacity: 0.55 }));
  s.add(cloudBank(342, 10, 180, "#c8f0e2", 0.6, 820, 0.34));
  // far waterfall
  s.add(
    `<path d="M291 314 C296 350 292 392 280 432 L320 432 C308 392 306 350 311 314 Z" fill="#e8fbff" opacity="0.55"/>`,
    `<path d="M296 320 C298 352 296 390 290 426 M302 318 C304 352 304 390 302 428 M307 320 C308 352 308 388 310 424" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.6"/>`,
    `<ellipse cx="300" cy="434" rx="52" ry="12" fill="#e8fbff" opacity="0.32"/>`,
    `<ellipse cx="300" cy="440" rx="34" ry="7" fill="#ffffff" opacity="0.35"/>`,
  );
  s.add(ridge([[0, 388], [120, 356], [240, 380], [350, 350], [470, 376], [600, 358]], "#296f62", 820, { opacity: 0.82 }));
  s.add(cloudBank(408, 12, 150, "#d4f6ea", 1.7, 820, 0.38));

  // far canopy silhouettes
  for (const [cx, cy, r] of [
    [40, 380, 54],
    [150, 372, 44],
    [450, 368, 48],
    [560, 378, 56],
    [300, 398, 40],
  ] as const) {
    s.add(foliageCluster(cx, cy, r, ["#1c5a50", "#237064", "#184c46"], Math.round(cx + cy), 8));
  }

  // sun shafts through the canopy
  s.add(
    lightShaft(s, [[300, 60], [420, 60], [540, 620], [300, 640]], "#fff2c0", 0.34, 10),
    lightShaft(s, [[360, 40], [430, 40], [600, 480], [470, 520]], "#fff2c0", 0.22, 9),
    lightShaft(s, [[250, 40], [310, 40], [160, 560], [40, 520]], "#d8ffe8", 0.2, 10),
  );

  // colossal trees left and right
  const barkL = s.lin([[0, "#2a3b2a"], [0.5, "#3c4f32"], [1, "#17241c"]], 0, 0, 1, 0);
  const barkR = s.lin([[0, "#17241c"], [0.5, "#3c4f32"], [1, "#2a3b2a"]], 0, 0, 1, 0);
  s.add(
    `<path d="M-10 810 L-10 -10 L138 -10 C126 120 116 240 128 360 C136 470 112 600 132 720 L138 810 Z" fill="${barkL}"/>`,
    `<path d="M610 810 L610 -10 L462 -10 C476 130 486 250 472 368 C462 480 490 604 468 724 L462 810 Z" fill="${barkR}"/>`,
    `<path d="M120 40 C112 160 106 260 116 360 C122 450 106 560 120 660" fill="none" stroke="#6a8a52" stroke-width="9" opacity="0.5"/>`,
    `<path d="M96 110 C88 220 88 300 98 390 C104 470 92 560 102 640" fill="none" stroke="#12201a" stroke-width="5" opacity="0.55"/>`,
    `<path d="M478 60 C488 170 492 270 482 370 C474 470 488 580 476 690" fill="none" stroke="#6a8a52" stroke-width="9" opacity="0.45"/>`,
    `<path d="M504 130 C510 230 512 320 502 410 C496 480 504 560 496 640" fill="none" stroke="#12201a" stroke-width="5" opacity="0.55"/>`,
    // moss patches
    `<ellipse cx="90" cy="300" rx="26" ry="46" fill="#4f8a4a" opacity="0.4"/><ellipse cx="514" cy="250" rx="24" ry="52" fill="#4f8a4a" opacity="0.36"/>`,
    // branch stubs that hold the bridge
    `<path d="M112 420 C150 430 180 442 214 458 L206 474 C168 460 132 452 100 452 Z" fill="#2c3d2a"/>`,
    `<path d="M490 408 C452 420 420 432 388 446 L396 462 C434 448 466 440 500 438 Z" fill="#2c3d2a"/>`,
  );

  // upper canopy framing
  s.add(
    foliageCluster(40, 30, 110, ["#0a2a2c", "#103c36", "#0e332e"], 1931, 14),
    foliageCluster(160, 18, 86, ["#0e332e", "#154a3e", "#0a2a2c"], 1932, 11),
    foliageCluster(560, 34, 112, ["#0a2a2c", "#103c36", "#0e332e"], 1933, 14),
    foliageCluster(436, 16, 84, ["#0e332e", "#154a3e", "#0a2a2c"], 1934, 11),
  );
  // hanging vines
  s.add(
    strokePath("M188 98 C182 150 200 188 188 240", "#1c4a3c", 4),
    strokePath("M408 92 C416 142 398 180 408 232", "#1c4a3c", 4),
    strokePath("M250 40 C244 84 256 106 246 136", "#23604a", 3),
    strokePath("M352 36 C358 76 344 100 354 128", "#23604a", 3),
    leaf(188, 240, 26, 60, "#3f9a6a", "#8fe0a8"),
    leaf(188, 240, 24, 120, "#2f8058", "#8fe0a8"),
    leaf(408, 232, 26, 55, "#3f9a6a", "#8fe0a8"),
    leaf(408, 232, 24, 125, "#2f8058", "#8fe0a8"),
    leaf(246, 136, 22, 80, "#3f9a6a"),
    leaf(354, 128, 22, 100, "#3f9a6a"),
  );

  // middle canopy puffs around bridge ends
  s.add(
    foliageCluster(66, 306, 58, ["#123e36", "#1c5646", "#2a7058"], 1935, 10),
    foliageCluster(544, 296, 60, ["#123e36", "#1c5646", "#2a7058"], 1936, 10),
    foliageCluster(240, 470, 52, ["#1a5548", "#236a56", "#184a42"], 1937, 9),
    foliageCluster(392, 476, 56, ["#1a5548", "#236a56", "#184a42"], 1938, 9),
  );

  // rope bridge
  const pts: Pt[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    pts.push([112 + 376 * t, 416 + (398 - 416) * t + 86 * 4 * t * (1 - t)]);
  }
  const deckD = smoothPath(pts, 0.5);
  s.add(
    // support posts
    `<rect x="100" y="366" width="13" height="58" rx="4" fill="#5a3a22" transform="rotate(-5 106 395)"/>`,
    `<rect x="488" y="350" width="13" height="58" rx="4" fill="#5a3a22" transform="rotate(-5 494 379)"/>`,
    `<circle cx="106" cy="364" r="7" fill="#7a5232"/><circle cx="494" cy="348" r="7" fill="#7a5232"/>`,
    // handrail rope
    strokePath(smoothPath(pts.map(([px, py]) => [px, py - 48] as Pt), 0.5), "#c9a25a", 5),
    strokePath(smoothPath(pts.map(([px, py]) => [px, py - 48] as Pt), 0.5), "#f0d08a", 1.8, 'opacity="0.7"'),
  );
  // support rope under the planks
  s.add(strokePath(deckD, "#6a4526", 7), strokePath(deckD, "#b08a4a", 2, 'opacity="0.6" transform="translate(0 3)"'));
  // vertical suspenders
  for (let i = 2; i < 16; i += 2) {
    const t = i / 16;
    const px = 112 + 376 * t;
    const py = 416 + (398 - 416) * t + 86 * 4 * t * (1 - t);
    s.add(strokePath(`M${f(px)} ${f(py - 48)} L${f(px)} ${f(py - 2)}`, "#b08a4a", 2.6));
  }
  // individual wooden planks with gaps and highlights
  for (let i = 0; i <= 17; i++) {
    const t = 0.02 + (i / 17) * 0.96;
    const px = 112 + 376 * t;
    const py = 416 + (398 - 416) * t + 86 * 4 * t * (1 - t) + 2;
    const dy = -18 + 344 * (1 - 2 * t);
    const ang = (Math.atan2(dy, 376) * 180) / Math.PI;
    const col = ["#c08a50", "#a06c3a", "#b47c46"][i % 3];
    s.add(
      `<g transform="rotate(${f(ang)} ${f(px)} ${f(py)})">` +
        `<rect x="${f(px - 9)}" y="${f(py - 4.6)}" width="18" height="10" rx="3" fill="${col}"/>` +
        `<rect x="${f(px - 9)}" y="${f(py - 4.6)}" width="18" height="3.2" rx="1.6" fill="#f0cc8c" opacity="0.6"/>` +
        `<path d="M${f(px - 4.6)} ${f(py)} L${f(px - 4.6)} ${f(py + 4.4)} M${f(px + 4.6)} ${f(py)} L${f(px + 4.6)} ${f(py + 4.4)}" stroke="#5a3a1c" stroke-width="1.8" opacity="0.5"/>` +
        `</g>`,
    );
  }
  // broken end rope dangling
  s.add(strokePath("M488 446 C494 480 478 506 484 540", "#c9a25a", 4), strokePath("M112 462 C104 496 118 522 110 548", "#c9a25a", 4));

  // toucans
  s.add(
    toucan(106, 356, 0.62, 1, -8, false),
    toucan(392, 170, 0.82, 1, -14, true),
    toucan(214, 250, 0.52, 1, -10, true),
    toucan(520, 470, 0.44, -1, 8, false),
  );
  // glowing motes and fireflies
  s.add(dust(1939, 28, [80, 520], [520, 300], 160, ["#fff2b8", "#c8ffe0", "#ffd166"], { rMax: 2.6, sparkle: 0.28, oMin: 0.3, oMax: 0.9 }));

  // foreground giant leaves and mist
  s.add(
    cloudBank(700, 20, 200, "#0d3838", 0.4, 820, 0.6),
    `<path d="M-20 810 C0 700 60 640 150 610 C130 690 100 754 60 810 Z" fill="#0c2e2c"/>`,
    `<path d="M620 810 C600 690 540 630 450 600 C470 686 500 756 548 810 Z" fill="#0a2828"/>`,
  );
  const leafRand = rng(1940);
  for (let i = 0; i < 9; i++) {
    const left = i % 2 === 0;
    const lx = left ? -10 + leafRand() * 70 : 520 + leafRand() * 80;
    const ly = 640 + leafRand() * 140;
    const ang = left ? -55 - leafRand() * 50 : -125 + leafRand() * 50;
    const len = 120 + leafRand() * 90;
    const cols = ["#145048", "#1c6656", "#0e3c3a", "#237a60"];
    s.add(leaf(lx, ly, len, ang, cols[i % 4], "#7fe0b0"));
  }
  s.add(
    leaf(40, 800, 190, -48, "#1d6a54", "#8fe8b8"),
    leaf(80, 810, 160, -78, "#155248", "#8fe8b8"),
    leaf(560, 800, 190, -132, "#1d6a54", "#8fe8b8"),
    leaf(520, 812, 160, -104, "#155248", "#8fe8b8"),
    s.halo(300, 620, 220, "#c8f4e4", 0.22, 0.45),
    cloudBank(770, 16, 170, "#d8f8ec", 2.2, 820, 0.22),
  );
  s.vignette(0.34, "#04161a");
}

export function card194(s: Scene): void {
  const bg = s.lin([
    [0, "#3a2a5e"],
    [0.2, "#8a4462"],
    [0.42, "#e06a48"],
    [0.6, "#ffb04a"],
    [0.74, "#ffd884"],
    [1, "#7a4a26"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(380, 330, 330, "#ffe08a", 0.62, 0.38));
  s.add(starfield(19401, 22, [0, 0, 600, 140], ["#fff2d8", "#ffe0b0"], { rMax: 1.8, sparkle: 0.3, sparkleR: 5 }));
  // sun
  const sunG = s.radAt([[0, "#fffbe0"], [0.55, "#ffe066"], [1, "#ff9a3c"]], 380, 322, 84);
  s.add(`<circle cx="380" cy="322" r="82" fill="${sunG}"/>`);
  // streaked sunset clouds
  s.add(
    cloud(120, 250, 190, "#ffd2a0", 0.55),
    cloud(470, 210, 220, "#ffbf8a", 0.5),
    cloud(310, 280, 250, "#ffe0b0", 0.55),
    cloud(80, 330, 180, "#f79a6a", 0.55),
    cloud(530, 330, 170, "#f79a6a", 0.5),
    cloud(250, 180, 160, "#e88a8a", 0.4),
  );
  s.add(gull(150, 170, 1.1, "#5a2f4a", 0.7, 2.6), gull(196, 148, 0.8, "#5a2f4a", 0.6, 2.6), gull(468, 130, 0.9, "#5a2f4a", 0.55, 2.6));

  // distant purple mesas
  s.add(ridge([[0, 420], [80, 404], [150, 410], [220, 396], [300, 406], [380, 392], [470, 408], [540, 398], [600, 408]], "#8a4a62", 820, { opacity: 0.85 }));
  s.add(cloudBank(430, 8, 170, "#ffc88a", 0.8, 820, 0.35));
  s.add(ridge([[0, 462], [110, 448], [230, 458], [340, 444], [460, 456], [600, 442]], "#7a3a44", 820, { opacity: 0.9 }));

  // savanna plains
  const plain1 = s.lin([[0, "#d89a4a"], [0.45, "#b8762e"], [1, "#7a4820"]]);
  s.add(ridge([[0, 520], [110, 508], [230, 520], [350, 506], [480, 520], [600, 508]], plain1, 820));
  s.add(ridge([[0, 566], [140, 552], [280, 564], [420, 550], [600, 562]], s.lin([[0, "#b87a34"], [1, "#5f3818"]]), 820));
  s.add(ridge([[0, 664], [160, 642], [320, 660], [470, 640], [600, 660]], s.lin([[0, "#8a5424"], [0.5, "#6a3e1a"], [1, "#3c2410"]]), 820));

  // acacia trees
  const acacia = (x: number, y: number, sc: number, fill: string) =>
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    `<path d="M-6 0 C-4 -40 -2 -70 -12 -100 M12 0 C8 -36 6 -66 18 -96 M-6 -78 C-26 -100 -44 -110 -62 -114 M4 -88 C24 -110 46 -118 66 -118" fill="none" stroke="${fill}" stroke-width="9" stroke-linecap="round"/>` +
    `<ellipse cx="-42" cy="-120" rx="56" ry="17" fill="${fill}"/><ellipse cx="34" cy="-126" rx="62" ry="19" fill="${fill}"/><ellipse cx="-2" cy="-142" rx="48" ry="15" fill="${fill}"/>` +
    `</g>`;
  s.add(acacia(86, 548, 1.15, "#4a2a22"), acacia(548, 534, 0.9, "#5a3226"), acacia(470, 520, 0.6, "#7a4028"));

  // giraffes (midground, left)
  const giraffe = (x: number, y: number, sc: number, flip: number, col = "#c98a3a", spot = "#6a3e1a") =>
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc * flip)} ${f(sc)})">` +
    `<path d="M-10 0 L-14 -84 M10 0 L8 -82 M30 0 L28 -80 M44 0 L40 -82" stroke="${col}" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M-12 -2 L-4 -2 M10 -2 L18 -2 M28 -2 L36 -2 M42 -2 L50 -2" stroke="#3a2414" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-22 -84 C-22 -118 40 -122 46 -88 C50 -72 30 -64 4 -64 C-12 -64 -22 -70 -22 -84 Z" fill="${col}"/>` +
    `<path d="M26 -96 C34 -130 46 -160 62 -176 C72 -170 76 -156 68 -146 C58 -136 54 -114 50 -88 Z" fill="${col}"/>` +
    `<path d="M60 -182 C72 -190 90 -184 96 -172 C92 -160 78 -156 66 -162 Z" fill="${col}"/>` +
    `<path d="M68 -186 L64 -200 L74 -190 Z M78 -186 L80 -200 L86 -188 Z" fill="${col}"/>` +
    `<circle cx="84" cy="-174" r="3" fill="#24160c"/>` +
    `<path d="M92 -168 C98 -166 100 -162 98 -158" fill="none" stroke="#5a3418" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M22 -92 C36 -90 44 -84 48 -76 M-18 -80 C-26 -76 -28 -66 -24 -58" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"/>` +
    `<ellipse cx="-2" cy="-98" rx="10" ry="8" fill="${spot}"/><ellipse cx="18" cy="-104" rx="8" ry="6" fill="${spot}"/><ellipse cx="34" cy="-92" rx="8" ry="7" fill="${spot}"/><ellipse cx="10" cy="-82" rx="7" ry="5" fill="${spot}"/><ellipse cx="40" cy="-128" rx="5" ry="8" fill="${spot}"/><ellipse cx="52" cy="-150" rx="4" ry="6" fill="${spot}"/><ellipse cx="62" cy="-166" rx="4" ry="5" fill="${spot}"/><ellipse cx="24" cy="-76" rx="5" ry="4" fill="${spot}"/>` +
    `<path d="M4 -64 C2 -50 4 -44 6 -38" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>` +
    `</g>`;
  s.add(giraffe(424, 560, 1.12, -1, "#b87a34", "#5f3618"), giraffe(518, 536, 0.74, -1, "#d0964a", "#6f4220"), giraffe(86, 526, 0.52, 1, "#c98a3a", "#6a3e1a"));

  // zebras (midground right and left)
  const zebra = (x: number, y: number, sc: number, flip: number) =>
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc * flip)} ${f(sc)})">` +
    `<path d="M-26 0 L-22 -34 M-8 0 L-6 -34 M14 0 L14 -34 M30 0 L26 -34" stroke="#f2ead8" stroke-width="6" stroke-linecap="round"/>` +
    `<ellipse cx="2" cy="-46" rx="38" ry="19" fill="#f2ead8"/>` +
    `<path d="M24 -56 C32 -74 40 -84 48 -90 C56 -86 58 -76 52 -68 L42 -50 Z" fill="#f2ead8"/>` +
    `<path d="M46 -96 C56 -100 68 -96 72 -88 C68 -80 58 -78 50 -82 Z" fill="#f2ead8"/>` +
    `<path d="M52 -100 L50 -110 L58 -102 Z M62 -100 L64 -110 L68 -100 Z" fill="#f2ead8"/>` +
    `<path d="M-30 -40 L-40 -52 M-30 -44 L-42 -42" stroke="#f2ead8" stroke-width="4" stroke-linecap="round"/>` +
    `<g fill="#2a2230"><path d="M-22 -58 L-14 -64 L-12 -38 L-20 -36 Z"/><path d="M-6 -64 L2 -64 L4 -34 L-4 -34 Z"/><path d="M10 -62 L18 -58 L18 -36 L10 -36 Z"/><path d="M24 -54 L30 -50 L28 -40 L22 -42 Z"/><path d="M36 -70 L42 -74 L44 -64 L38 -62 Z"/></g>` +
    `<circle cx="58" cy="-90" r="2.6" fill="#1c1822"/>` +
    `</g>`;
  s.add(zebra(356, 582, 0.9, 1), zebra(282, 566, 0.66, 1), zebra(128, 592, 0.78, -1));

  // birds gliding over the plain
  s.add(birdSil(250, 150, 1.1, "#4a2540", 0.8, -8), birdSil(292, 176, 0.8, "#4a2540", 0.7, 6), birdSil(520, 190, 0.9, "#5a2a40", 0.7, 10));

  // dirt track curving from foreground to plain
  const track = s.lin([[0, "#e0a560"], [1, "#6a3e1a"]]);
  s.add(
    `<path d="M60 810 C120 720 230 678 300 642 C362 610 408 590 424 574 L452 578 C440 604 386 634 330 668 C250 714 196 760 168 810 Z" fill="${track}" opacity="0.9"/>`,
    `<path d="M138 764 C190 716 260 676 318 646 C366 620 404 598 428 580" fill="none" stroke="#ffd08a" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M196 770 C238 726 290 692 342 664 C378 644 408 624 432 608" fill="none" stroke="#5a3418" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
  );

  // grass tufts across foreground and midground
  let gt = "";
  const gr = rng(19402);
  for (let i = 0; i < 26; i++) {
    const gx = gr() * 620 - 10;
    const gy = 600 + gr() * 200;
    if (gx > 150 && gx < 360 && gy > 640) continue;
    gt += grassTuft(gx, gy, 18 + gr() * 26, i % 3 === 0 ? "#6a4a1e" : i % 3 === 1 ? "#8a5e26" : "#4a3416", gr);
  }
  s.add(gt);

  // ---- Safari van ----
  const vx = 268;
  const vy = 742;
  s.add(`<ellipse cx="${vx}" cy="${vy + 8}" rx="168" ry="24" fill="#2a1a10" opacity="0.5"/>`);
  // dust cloud behind
  s.add(
    `<ellipse cx="116" cy="716" rx="62" ry="26" fill="#f0b878" opacity="0.45"/>`,
    `<ellipse cx="72" cy="690" rx="44" ry="20" fill="#f7cc90" opacity="0.35"/>`,
    `<ellipse cx="150" cy="684" rx="38" ry="18" fill="#f7cc90" opacity="0.3"/>`,
  );
  s.add(
    `<g transform="translate(${vx} ${vy})">` +
    // shadow under body
    `<ellipse cx="0" cy="-14" rx="118" ry="16" fill="#1c120c" opacity="0.5"/>` +
    // roof rack
    `<rect x="-92" y="-196" width="168" height="9" rx="4" fill="#3a3a34"/>` +
    `<path d="M-78 -196 L-82 -174 M-30 -196 L-30 -174 M30 -196 L30 -174 M74 -196 L78 -174" stroke="#3a3a34" stroke-width="5"/>` +
    // rolled tarps and jerry cans on rack
    `<rect x="-84" y="-220" width="54" height="24" rx="10" fill="#c9b28a"/><rect x="-78" y="-216" width="42" height="5" rx="2.5" fill="#8a6a44" opacity="0.6"/>` +
    `<rect x="-26" y="-224" width="40" height="28" rx="8" fill="#e8d8b4"/><path d="M-20 -224 L-20 -196 M-6 -224 L-6 -196 M8 -224 L8 -196" stroke="#b89a6a" stroke-width="3"/>` +
    `<rect x="22" y="-214" width="24" height="18" rx="4" fill="#c0392b"/><rect x="27" y="-220" width="14" height="7" rx="2" fill="#8a2018"/>` +
    // binoculars mounted on small stand at behind roof
    `<rect x="54" y="-208" width="6" height="12" fill="#2f2f2c"/><rect x="38" y="-228" width="38" height="20" rx="6" fill="#2d3138"/>` +
    `<circle cx="44" cy="-218" r="11" fill="#1a1d22"/><circle cx="70" cy="-218" r="11" fill="#1a1d22"/><circle cx="44" cy="-218" r="7" fill="#7fc8f0" opacity="0.75"/><circle cx="70" cy="-218" r="7" fill="#7fc8f0" opacity="0.75"/>` +
    `<circle cx="47" cy="-222" r="2.4" fill="#fff" opacity="0.85"/><circle cx="73" cy="-222" r="2.4" fill="#fff" opacity="0.85"/>` +
    // body lower
    `<path d="M-124 -86 C-128 -110 -112 -124 -88 -124 L80 -124 C106 -122 122 -102 120 -74 L118 -50 C116 -38 104 -32 90 -32 L-98 -32 C-116 -32 -126 -48 -124 -86 Z" fill="#5f7a4a"/>` +
    `<path d="M-124 -86 C-122 -104 -110 -112 -90 -112 L-8 -112 L-8 -44 L-118 -44 C-124 -56 -126 -72 -124 -86 Z" fill="#6f8c56"/>` +
    // cream upper cabin
    `<path d="M-100 -122 L-84 -174 C-82 -180 -76 -184 -68 -184 L62 -184 C74 -184 82 -178 88 -168 L108 -128 C112 -120 108 -114 98 -114 L-92 -114 C-102 -114 -104 -118 -100 -122 Z" fill="#f2e2bc"/>` +
    // windows
    `<path d="M-72 -172 L-44 -172 L-44 -130 L-84 -130 Z" fill="#7fc0d8"/><path d="M-36 -172 L-2 -172 L-2 -130 L-36 -130 Z" fill="#9fd4e4"/>` +
    `<path d="M6 -172 L38 -172 L38 -130 L6 -130 Z" fill="#9fd4e4"/><path d="M46 -172 L72 -172 L88 -134 L46 -130 Z" fill="#7fc0d8"/>` +
    // reflections in glass
    `<path d="M-68 -168 L-54 -168 L-74 -134 L-82 -134 Z" fill="#ffffff" opacity="0.4"/><path d="M16 -168 L28 -168 L10 -134 L6 -134 Z" fill="#ffffff" opacity="0.35"/>` +
    // driver silhouette & steering wheel
    `<circle cx="60" cy="-152" r="12" fill="#4a3226"/><path d="M44 -132 C46 -148 56 -148 62 -142 L74 -132 Z" fill="#c96a3a"/>` +
    // stripe along body
    `<path d="M-122 -76 L118 -76" stroke="#e8b84a" stroke-width="9"/>` +
    `<path d="M-122 -66 L118 -66" stroke="#3c5a30" stroke-width="5" opacity="0.8"/>` +
    // wheel arches + wheels
    `<path d="M-96 -34 A36 36 0 0 1 -24 -34 Z" fill="#2a3a22"/><path d="M36 -34 A36 36 0 0 1 108 -34 Z" fill="#2a3a22"/>` +
    `<circle cx="-60" cy="-24" r="36" fill="#1a1a1c"/><circle cx="-60" cy="-24" r="22" fill="#c8c2b4"/><circle cx="-60" cy="-24" r="9" fill="#5a5a60"/>` +
    `<circle cx="-60" cy="-24" r="30" fill="none" stroke="#3a3a40" stroke-width="5" stroke-dasharray="7 7"/>` +
    `<circle cx="72" cy="-24" r="36" fill="#1a1a1c"/><circle cx="72" cy="-24" r="22" fill="#c8c2b4"/><circle cx="72" cy="-24" r="9" fill="#5a5a60"/>` +
    `<circle cx="72" cy="-24" r="30" fill="none" stroke="#3a3a40" stroke-width="5" stroke-dasharray="7 7"/>` +
    // headlights
    `<circle cx="114" cy="-86" r="11" fill="#ffe9a0"/><circle cx="114" cy="-86" r="6" fill="#fffbe0"/>` +
    `<path d="M118 -92 L170 -104 L170 -70 Z" fill="#ffe9a0" opacity="0.28"/>` +
    // bumper, grille, spare tire on back
    `<rect x="108" y="-46" width="20" height="10" rx="4" fill="#c8c2b4"/><rect x="-136" y="-64" width="16" height="44" rx="7" fill="#22242a"/><circle cx="-128" cy="-42" r="12" fill="#383c44"/><circle cx="-128" cy="-42" r="5" fill="#7a7f88"/>` +
    // side mirror
    `<rect x="96" y="-140" width="12" height="18" rx="3" fill="#3a3a34"/><rect x="108" y="-140" width="14" height="22" rx="4" fill="#2a2a26"/>` +
    // small pennant antenna
    `<path d="M-118 -122 L-132 -190" stroke="#3a3a34" stroke-width="3.5" stroke-linecap="round"/><path d="M-132 -190 L-160 -180 L-131 -172 Z" fill="#e8553a"/>` +
    `</g>`,
  );
  // warm dust motes
  s.add(dust(19403, 26, [40, 750], [240, 640], 60, ["#ffe0a0", "#ffd080", "#fff0c0"], { rMax: 2.4, sparkle: 0.3, oMin: 0.25, oMax: 0.8 }));
  s.vignette(0.32, "#2a1220");
}

export function card195(s: Scene): void {
  const bg = s.lin([
    [0, "#0c3a44"],
    [0.22, "#1f6a6a"],
    [0.48, "#3fa093"],
    [0.72, "#1d6a66"],
    [1, "#0a2f3a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 130, 300, "#fff2c0", 0.55, 0.4));
  // jungle gorge walls
  const rockL = s.lin([[0, "#1e4a44"], [0.5, "#2f6252"], [1, "#12302e"]], 0, 0, 1, 0);
  const rockR = s.lin([[0, "#12302e"], [0.5, "#2f6252"], [1, "#1e4a44"]], 0, 0, 1, 0);
  s.add(
    `<path d="M-10 620 L-10 40 C40 70 80 130 110 190 C140 250 160 320 180 400 L190 620 Z" fill="${rockL}"/>`,
    `<path d="M610 620 L610 40 C560 70 520 130 490 190 C460 250 440 320 420 400 L410 620 Z" fill="${rockR}"/>`,
    `<path d="M60 140 C90 220 110 300 128 390 M96 210 C118 280 134 340 150 420" fill="none" stroke="#4f8a6e" stroke-width="6" opacity="0.4"/>`,
    `<path d="M540 140 C510 220 490 300 472 390 M504 210 C482 280 466 340 450 420" fill="none" stroke="#4f8a6e" stroke-width="6" opacity="0.4"/>`,
  );
  // sunbeams from the opening
  s.add(
    lightShaft(s, [[270, 0], [350, 0], [440, 560], [170, 560]], "#fff2c8", 0.34, 12),
    lightShaft(s, [[220, 0], [260, 0], [130, 600], [20, 560]], "#ffe9b0", 0.2, 12),
    lightShaft(s, [[340, 0], [400, 0], [590, 560], [480, 600]], "#d8fff0", 0.24, 12),
  );
  // cliff behind waterfall
  s.add(
    `<path d="M170 60 C240 40 360 40 430 60 L448 470 C380 490 220 490 152 470 Z" fill="#234a48"/>`,
    `<path d="M196 90 C260 74 340 74 404 90 M186 190 C260 176 340 176 414 190 M178 300 C260 288 340 288 422 300 M172 400 C260 390 340 390 428 400" fill="none" stroke="#3a6a62" stroke-width="5" opacity="0.6"/>`,
    `<ellipse cx="300" cy="130" rx="120" ry="60" fill="#5a9a8a" opacity="0.35"/>`,
  );
  // waterfall
  const wf = s.lin([[0, "#ffffff"], [0.4, "#d4f6ff"], [0.8, "#8fe0ee"], [1, "#e8fbff"]]);
  s.add(
    `<path d="M244 78 C238 180 246 300 232 468 C270 480 334 480 370 468 C356 300 364 180 358 78 C330 64 272 64 244 78 Z" fill="${wf}"/>`,
    `<path d="M262 84 C256 190 262 320 252 462 M286 82 C284 200 288 320 282 466 M312 82 C314 200 310 324 316 464 M338 86 C344 200 342 320 350 460" fill="none" stroke="#5fb8d4" stroke-width="6" opacity="0.45"/>`,
    `<path d="M272 88 C268 190 272 300 266 430 M300 86 C300 180 298 300 300 430 M328 88 C334 190 330 300 334 430" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,
    // rocks at lip
    `<ellipse cx="236" cy="84" rx="38" ry="18" fill="#2b4f48"/><ellipse cx="366" cy="84" rx="40" ry="18" fill="#2b4f48"/><ellipse cx="300" cy="72" rx="42" ry="12" fill="#3a645a"/>`,
  );
  // mist at waterfall base
  s.add(
    s.halo(300, 500, 210, "#ffffff", 0.5, 0.4),
    cloud(230, 510, 150, "#e8fbff", 0.55),
    cloud(370, 520, 170, "#e8fbff", 0.5),
    cloud(300, 556, 240, "#d4f6ff", 0.45),
  );
  // rainbow arching through the mist
  const rainbow = [
    ["#e8556a", 48],
    ["#f4a261", 42],
    ["#ffd166", 36],
    ["#6fcf8a", 30],
    ["#48b8e8", 24],
    ["#8a6fd8", 18],
  ] as const;
  for (const [col, hw] of rainbow) {
    s.add(
      `<path d="M40 ${560 - hw * 0.2} C90 ${380 - hw} 200 ${258 - hw} 320 ${272 - hw} C430 ${284 - hw} 522 ${384 - hw} 566 ${552 - hw}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity="0.5" filter="${s.blur(2.5)}"/>`,
    );
  }

  // jungle foliage framing
  s.add(
    foliageCluster(30, 60, 122, ["#0c3434", "#145048", "#1c6654"], 1951, 15),
    foliageCluster(140, 26, 86, ["#124642", "#1c6052", "#0e3a38"], 1952, 11),
    foliageCluster(570, 56, 124, ["#0c3434", "#145048", "#1c6654"], 1953, 15),
    foliageCluster(462, 24, 84, ["#124642", "#1c6052", "#0e3a38"], 1954, 11),
    foliageCluster(20, 300, 76, ["#0f3f3a", "#18564a", "#0c3432"], 1955, 10),
    foliageCluster(586, 290, 78, ["#0f3f3a", "#18564a", "#0c3432"], 1956, 10),
  );
  const vineRand = rng(1957);
  for (let i = 0; i < 8; i++) {
    const vx = i < 4 ? 20 + vineRand() * 150 : 430 + vineRand() * 150;
    const len = 90 + vineRand() * 130;
    s.add(strokePath(`M${f(vx)} 40 C${f(vx + 12)} ${f(60 + len * 0.4)} ${f(vx - 12)} ${f(60 + len * 0.7)} ${f(vx + 4)} ${f(50 + len)}`, "#1c5648", 3.4));
    s.add(leaf(vx + 4, 50 + len, 24, 70, "#2f8a64", "#9fe8b8"), leaf(vx + 4, 50 + len, 22, 130, "#236e54", "#9fe8b8"));
  }
  // giant foreground leaves top corners
  s.add(
    leaf(-6, 100, 170, -30, "#1c6a54", "#8fe0b0"),
    leaf(20, 140, 150, -58, "#145244", "#8fe0b0"),
    leaf(606, 96, 170, -150, "#1c6a54", "#8fe0b0"),
    leaf(580, 136, 150, -122, "#145244", "#8fe0b0"),
  );

  // pool
  const pool = s.lin([[0, "#7fd6d2"], [0.4, "#2f9aa0"], [0.8, "#146470"], [1, "#0a3a4a"]]);
  s.add(
    waveBand(548, 10, 190, pool, 0.4, 820),
    `<ellipse cx="300" cy="568" rx="230" ry="26" fill="#e8fbff" opacity="0.35"/>`,
  );
  // glossy rocks and lilies around pool edges
  s.add(
    `<ellipse cx="82" cy="590" rx="74" ry="34" fill="#1c3a3c"/><ellipse cx="70" cy="580" rx="54" ry="22" fill="#2c5650"/><ellipse cx="54" cy="572" rx="22" ry="8" fill="#5a8a78" opacity="0.6"/>`,
    `<ellipse cx="534" cy="576" rx="70" ry="32" fill="#1a3438"/><ellipse cx="544" cy="566" rx="50" ry="20" fill="#2a524e"/><ellipse cx="558" cy="558" rx="20" ry="7" fill="#5a8a78" opacity="0.6"/>`,
    `<ellipse cx="160" cy="760" rx="80" ry="30" fill="#123a44"/><ellipse cx="460" cy="772" rx="90" ry="32" fill="#10343e"/>`,
  );

  // ripple rings
  for (const [rx, ry, cx, cy] of [
    [120, 22, 290, 610],
    [86, 15, 300, 640],
    [150, 26, 260, 690],
    [70, 12, 380, 664],
  ] as const) {
    s.add(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#d4fbff" stroke-width="3" opacity="0.38"/>`);
  }

  // ---- MAMA ELEPHANT (right, trunk raised under the fall) ----
  s.add(
    `<ellipse cx="398" cy="618" rx="132" ry="24" fill="#0c3440" opacity="0.45"/>`,
    elephant(392, 620, 1.18, -1, true, "#6f8aa4", "#4c627c", "#a8c0d4", "#d99aa6"),
    // splash at her feet
    `<path d="M258 616 C286 596 332 590 372 604 C346 604 322 612 308 624 C330 620 350 622 364 630 C320 642 278 634 258 616 Z" fill="#f0fdff" opacity="0.8"/>`,
    scatter(1958, 18, [230, 560, 440, 640], ["#ffffff", "#d4f8ff", "#b8f0ff"], 1.6, 4.2, 0.5, 0.95),
  );
  // water arc from mama trunk
  s.add(
    `<path d="M236 428 C200 370 190 320 216 292" fill="none" stroke="#d4f8ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12" opacity="0.85"/>`,
    `<circle cx="216" cy="290" r="5" fill="#fff" opacity="0.9"/>`,
  );

  // ---- BABY ELEPHANT (foreground center-left, trunk up, splashing) ----
  s.add(
    `<ellipse cx="252" cy="690" rx="150" ry="28" fill="#0c3440" opacity="0.45"/>`,
    elephant(244, 692, 0.86, 1, true, "#8fa8be", "#667f98", "#cce0ee", "#eaa8b2"),
    // little raised ears highlights and blush
    `<circle cx="214" cy="604" r="8" fill="#ffb0b8" opacity="0.5"/>`,
  );
  // splash crown around baby and spray drops
  s.add(
    `<path d="M120 694 C132 660 150 640 162 618 C168 646 176 664 190 674 C198 644 214 626 228 606 C232 638 240 662 252 674 C270 646 292 628 308 612 C310 646 322 670 338 682 C354 662 376 652 392 646 C384 676 362 700 330 708 C272 720 176 718 120 694 Z" fill="#e8fbff" opacity="0.78"/>`,
    `<path d="M154 700 C168 670 186 650 196 632 C206 654 220 672 236 680 C248 652 264 634 280 620 C282 650 294 674 310 686 C328 664 350 654 366 650 C352 680 320 702 276 708 C226 714 180 712 154 700 Z" fill="#ffffff" opacity="0.7"/>`,
    `<path d="M228 470 C208 430 196 398 214 374 M246 454 C262 420 286 402 310 400 M238 464 C246 430 252 404 244 380" fill="none" stroke="#d4f8ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12" opacity="0.9"/>`,
    // trunk tip spray fan from baby
    `<path d="M236 470 C218 448 200 430 178 420 M240 462 C230 432 214 406 194 392 M246 462 C246 432 244 404 236 382 M252 466 C262 438 278 418 298 406" fill="none" stroke="#e8fbff" stroke-width="4.6" stroke-linecap="round" stroke-dasharray="2 9" opacity="0.9"/>`,
  );
  s.add(dust(1959, 34, [160, 630], [380, 580], 90, ["#ffffff", "#d4f8ff", "#b8f0ff", "#fff2c0"], { rMax: 4.4, sparkle: 0.34, oMin: 0.45, oMax: 0.95 }));
  // fine mist over pool
  s.add(
    cloudBank(760, 16, 200, "#bfeef0", 0.3, 820, 0.22),
    `<ellipse cx="210" cy="756" rx="150" ry="22" fill="#d4fbff" opacity="0.25"/>`,
  );

  // foreground tropical plants & flowers
  const fr = rng(1960);
  for (let i = 0; i < 8; i++) {
    const left = i % 2 === 0;
    const bx = left ? -10 + fr() * 50 : 560 + fr() * 50;
    const by = 640 + fr() * 150;
    const ang = left ? -50 - fr() * 55 : -128 + fr() * 55;
    s.add(leaf(bx, by, 120 + fr() * 90, ang, i % 3 === 0 ? "#1f7258" : i % 3 === 1 ? "#165846" : "#2a8664", "#9fe8bc"));
  }
  s.add(
    wildflower(520, 700, 70, 16, "#ff8fa8", "#ffe066", "#1c6048", 6, 12),
    wildflower(84, 730, 62, 14, "#ffd166", "#f47a3a", "#1c6048", 6, -10),
    wildflower(130, 690, 48, 11, "#ff8fa8", "#ffe066", "#1c6048", 6, 8),
    wildflower(556, 656, 44, 10, "#f4a261", "#fff2c8", "#1c6048", 6, -6),
    cloudBank(786, 14, 170, "#c8f4f4", 1.1, 820, 0.2),
  );
  s.add(dust(1961, 22, [120, 300], [460, 200], 150, ["#fff6d0", "#d4fbff", "#c8ffe0"], { rMax: 2.8, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }));
  s.vignette(0.32, "#08222a");
}

export function card196(s: Scene): void {
  const bg = s.lin([
    [0, "#060c28"],
    [0.3, "#121e4a"],
    [0.56, "#2a2a66"],
    [0.76, "#5a3a6e"],
    [1, "#2a1e44"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(19601, 150, [0, 0, 600, 470], ["#fff6d8", "#ffe6a0", "#bfe0ff", "#ffffff"], { rMax: 2.1, sparkle: 0.2, sparkleR: 7, oMin: 0.3, oMax: 1 }));
  // milky way soft band
  s.add(
    `<g transform="rotate(-28 300 200)" opacity="0.35" filter="${s.blur(14)}">` +
      `<ellipse cx="300" cy="190" rx="300" ry="42" fill="#7a6ad8"/>` +
      `<ellipse cx="330" cy="186" rx="220" ry="20" fill="#c8a8ff"/>` +
      `<ellipse cx="240" cy="196" rx="140" ry="12" fill="#8fe0ff"/>` +
      `</g>`,
  );
  // crescent moon
  s.add(s.halo(118, 128, 130, "#ffe9b0", 0.5, 0.36), crescent(118, 128, 52, "#fff3c4", -22), crescent(126, 124, 46, "#121e4a", -22, 0.9));
  // shooting star
  s.add(
    `<path d="M420 84 L492 56" stroke="#fff6d8" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M420 84 L462 70" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.4" filter="${s.blur(2.5)}"/>`,
    sparkle(420, 84, 8, "#fff6d8", 0.95, 20),
  );

  // distant dunes
  s.add(
    ridge([[0, 432], [90, 408], [190, 430], [300, 402], [420, 428], [520, 410], [600, 424]], s.lin([[0, "#3c346e"], [1, "#2a245a"]]), 820),
    ridge([[0, 470], [100, 444], [220, 466], [340, 438], [470, 462], [600, 442]], s.lin([[0, "#4a3870"], [1, "#2f285c"]]), 820),
  );
  // mid dunes sweeping right to left
  const dune1 = s.linAt([[0, "#7c4c6a"], [0.45, "#563a6c"], [1, "#2a2048"]], 0, 480, 600, 650);
  s.add(
    ridge([[0, 520], [110, 486], [250, 508], [380, 480], [500, 506], [600, 486]], dune1, 820),
    `<path d="M0 520 C110 486 250 508 380 480 C500 506 600 486 600 486" fill="none" stroke="#f0a070" stroke-width="4" opacity="0.55"/>`,
    // lit crest
    `<path d="M60 516 C130 494 220 502 300 496 C250 516 150 528 60 516 Z" fill="#e89a70" opacity="0.28"/>`,
  );
  const dune2 = s.linAt([[0, "#6a4262"], [0.4, "#3c2c58"], [1, "#191634"]], 0, 560, 600, 800);
  s.add(
    ridge([[0, 588], [130, 552], [280, 582], [420, 548], [540, 580], [600, 566]], dune2, 820),
    `<path d="M0 588 C130 552 280 582 420 548 C540 580 600 566 600 566" fill="none" stroke="#ffb878" stroke-width="5" opacity="0.6"/>`,
    `<path d="M0 588 C130 552 280 582 420 548 C380 570 220 608 0 588 Z" fill="#c97a62" opacity="0.22"/>`,
  );
  const dune3 = s.linAt([[0, "#4a3258"], [0.4, "#2a2248"], [1, "#0e1026"]], 0, 660, 600, 800);
  s.add(
    ridge([[0, 700], [140, 664], [300, 696], [450, 658], [600, 690]], dune3, 820),
    `<path d="M0 700 C140 664 300 696 450 658 C600 690 600 690 600 690" fill="none" stroke="#e8a070" stroke-width="4.6" opacity="0.45"/>`,
    ridge([[0, 758], [160, 730], [330, 760], [480, 724], [600, 752]], s.lin([[0, "#2c2448"], [1, "#0a0c1e"]]), 820),
  );

  // ripple lines in sand near lantern
  const sr = rng(19602);
  let ripples = "";
  for (let i = 0; i < 10; i++) {
    const rx = 60 + sr() * 440;
    const ry = 600 + sr() * 170;
    const rw = 26 + sr() * 36;
    ripples += `<path d="M${f(rx)} ${f(ry)} q${f(rw * 0.5)} ${f(-5 - sr() * 4)} ${f(rw)} 0" fill="none" stroke="#ffcf9a" stroke-width="2.6" stroke-linecap="round" opacity="0.28"/>`;
  }
  s.add(ripples);

  // tiny distant caravan on far dune crest
  s.add(
    camel(468, 506, 0.22, 1, "#2a2048", "#5a4a7a"),
    camel(492, 500, 0.2, 1, "#2a2048", "#5a4a7a"),
    camel(514, 492, 0.19, 1, "#2a2048", "#5a4a7a"),
  );

  // main caravan along the mid dune
  s.add(
    camel(132, 590, 0.66, 1, "#1a1636", "#e89a70"),
    camel(198, 582, 0.62, 1, "#1c183a", "#e89a70"),
    camel(262, 576, 0.58, 1, "#1e1a3e", "#e89a70"),
  );
  // packs & saddles on camels
  s.add(
    `<ellipse cx="134" cy="552" rx="22" ry="12" fill="#b84a4a"/><path d="M116 556 L152 556" stroke="#ffd166" stroke-width="4"/>`,
    `<ellipse cx="198" cy="545" rx="20" ry="11" fill="#3f8a8a"/><path d="M182 548 L216 548" stroke="#ffd166" stroke-width="3.6"/>`,
    `<ellipse cx="262" cy="540" rx="18" ry="10" fill="#c98a3a"/><path d="M248 542 L278 542" stroke="#ffe08a" stroke-width="3.2"/>`,
  );

  // traveler leading with lantern (mid-left foreground)
  s.add(s.halo(366, 596, 150, "#ffb347", 0.6, 0.34));
  s.add(
    // light pool on sand
    `<ellipse cx="350" cy="718" rx="130" ry="34" fill="#ffb347" opacity="0.22"/>`,
    // traveler robes
    `<g transform="translate(330 706)">` +
    `<ellipse cx="0" cy="4" rx="28" ry="8" fill="#0c0c1e" opacity="0.5"/>` +
    `<path d="M-22 2 C-26 -42 -20 -84 -8 -104 L10 -104 C22 -84 26 -42 24 2 Z" fill="#2c3a6e"/>` +
    `<path d="M-14 -96 C-12 -60 -12 -30 -16 0" fill="none" stroke="#4860a0" stroke-width="4" opacity="0.6"/>` +
    `<path d="M4 -100 C14 -70 18 -36 18 0" fill="none" stroke="#1a264e" stroke-width="5" opacity="0.6"/>` +
    `<path d="M-8 -104 C-10 -124 2 -134 14 -126 C22 -118 17 -106 8 -102 Z" fill="#3a4a86"/>` +
    `<ellipse cx="2" cy="-112" rx="12" ry="10" fill="#d9a074"/>` +
    `<path d="M-10 -116 C-6 -130 14 -132 20 -118 C12 -124 0 -124 -10 -116 Z" fill="#1c264e"/>` +
    `<circle cx="0" cy="-112" r="1.8" fill="#1a1424"/><circle cx="7" cy="-113" r="1.8" fill="#1a1424"/>` +
    // arm holding lantern pole
    `<path d="M14 -86 C34 -92 50 -100 62 -108" fill="none" stroke="#3a4a86" stroke-width="9" stroke-linecap="round"/>` +
    `<circle cx="63" cy="-108" r="5.5" fill="#d9a074"/>` +
    // staff
    `<path d="M64 -112 L74 -176" stroke="#7a5a3a" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M74 -174 C86 -178 94 -172 92 -164" fill="none" stroke="#7a5a3a" stroke-width="4" stroke-linecap="round"/>` +
    // lantern hanging
    `<path d="M92 -164 L92 -152" stroke="#c9a25a" stroke-width="2.6"/>` +
    `<rect x="82" y="-152" width="20" height="28" rx="6" fill="#ffe08a" opacity="0.9"/>` +
    `<rect x="82" y="-152" width="20" height="28" rx="6" fill="none" stroke="#a8682a" stroke-width="3"/>` +
    `<rect x="86" y="-158" width="12" height="7" rx="2" fill="#8a5a2a"/><rect x="86" y="-126" width="12" height="5" rx="2" fill="#8a5a2a"/>` +
    `<circle cx="92" cy="-138" r="5" fill="#fffbe0"/>` +
    `</g>`,
  );
  s.add(s.halo(422, 568, 60, "#ffd166", 0.65, 0.35), sparkle(422, 568, 9, "#fff6d8", 0.95), sparkle(414, 548, 5, "#ffe08a", 0.85));
  s.add(dust(19603, 24, [360, 588], [470, 500], 70, ["#ffd166", "#ffe6a0", "#ffb347"], { rMax: 2.6, sparkle: 0.32, oMin: 0.25, oMax: 0.85 }));
  s.add(dust(19604, 16, [0, 380], [600, 260], 120, ["#fff6d8", "#bfe0ff", "#c8a8ff"], { rMax: 2, sparkle: 0.3, oMin: 0.25, oMax: 0.75 }));
  s.vignette(0.4, "#06061a");
}

/* ------------------------------------------------------------------ */
/* More local helpers                                                  */
/* ------------------------------------------------------------------ */

function coralTree(x: number, y: number, s: number, fill: string, light: string, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M0 0 C-6 -30 4 -60 0 -96 M0 -34 C-22 -46 -34 -64 -38 -86 M0 -50 C24 -62 38 -82 42 -104 M-4 -70 C-16 -86 -20 -100 -18 -114 M4 -74 C14 -90 20 -102 24 -112" fill="none" stroke="${fill}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M-38 -86 C-44 -96 -46 -102 -46 -108 M42 -104 C46 -114 46 -120 44 -126 M-18 -114 C-18 -122 -16 -128 -12 -134 M24 -112 C28 -122 30 -126 34 -130 M0 -96 C0 -106 2 -114 6 -120" fill="none" stroke="${fill}" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="-46" cy="-110" r="5.4" fill="${light}"/><circle cx="44" cy="-128" r="5.4" fill="${light}"/><circle cx="-12" cy="-136" r="4.8" fill="${light}"/><circle cx="35" cy="-132" r="4.8" fill="${light}"/><circle cx="7" cy="-122" r="4.8" fill="${light}"/>` +
    `<path d="M-4 -10 C-10 -34 -4 -56 -2 -84" fill="none" stroke="${light}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>` +
    `</g>`
  );
}

function coralBrain(x: number, y: number, r: number, fill: string, line: string): string {
  return (
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}"/>` +
    `<path d="M${f(x - r * 0.62)} ${f(y - r * 0.1)} C${f(x - r * 0.44)} ${f(y - r * 0.56)} ${f(x + r * 0.1)} ${f(y - r * 0.62)} ${f(x + r * 0.34)} ${f(y - r * 0.26)} C${f(x + r * 0.62)} ${f(y + r * 0.1)} ${f(x + r * 0.2)} ${f(y + r * 0.56)} ${f(x - r * 0.18)} ${f(y + r * 0.4)} C${f(x - r * 0.46)} ${f(y + r * 0.26)} ${f(x - r * 0.1)} ${f(y - r * 0.06)} ${f(x + r * 0.16)} ${f(y + r * 0.06)}" fill="none" stroke="${line}" stroke-width="${f(Math.max(2.4, r * 0.1))}" stroke-linecap="round" opacity="0.7"/>` +
    `<circle cx="${f(x - r * 0.34)}" cy="${f(y - r * 0.36)}" r="${f(r * 0.18)}" fill="#fff" opacity="0.3"/>`
  );
}

function seaFan(x: number, y: number, s: number, fill: string, light: string, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M0 0 L0 -26 M0 -26 C-30 -40 -50 -70 -52 -102 M0 -26 C-14 -54 -20 -84 -16 -114 M0 -26 C0 -60 2 -90 4 -122 M0 -26 C18 -56 26 -84 24 -112 M0 -26 C34 -42 54 -70 58 -98" fill="none" stroke="${fill}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M-24 -52 C-36 -64 -44 -80 -46 -94 M-8 -64 C-12 -84 -12 -98 -10 -108 M10 -66 C18 -84 20 -98 18 -106 M28 -54 C40 -66 48 -80 52 -90 M-42 -72 L-52 -80 M42 -74 L54 -82" fill="none" stroke="${light}" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>` +
    `</g>`
  );
}

function coralFrag(x: number, y: number, s: number, fill: string, light: string, kind = 0): string {
  let shape = "";
  if (kind === 0) {
    shape = `<path d="M0 0 L0 -20 M0 -10 L-10 -24 M0 -12 L10 -26 M0 -6 L-12 -8 M0 -8 L12 -10" fill="none" stroke="${fill}" stroke-width="6" stroke-linecap="round"/><circle cx="-10" cy="-25" r="3" fill="${light}"/><circle cx="10" cy="-27" r="3" fill="${light}"/><circle cx="0" cy="-21" r="3" fill="${light}"/>`;
  } else if (kind === 1) {
    shape = `<circle cx="-7" cy="-10" r="8" fill="${fill}"/><circle cx="7" cy="-12" r="9" fill="${fill}"/><circle cx="0" cy="-20" r="8" fill="${fill}"/><circle cx="-7" cy="-12" r="3" fill="${light}" opacity="0.6"/><circle cx="7" cy="-15" r="3" fill="${light}" opacity="0.6"/>`;
  } else if (kind === 2) {
    shape = `<path d="M-9 0 L-9 -18 M0 0 L0 -26 M9 0 L9 -18" stroke="${fill}" stroke-width="8" stroke-linecap="round"/><ellipse cx="-9" cy="-18" rx="5" ry="3" fill="${light}"/><ellipse cx="0" cy="-26" rx="5" ry="3" fill="${light}"/><ellipse cx="9" cy="-18" rx="5" ry="3" fill="${light}"/>`;
  } else {
    shape = `<path d="M0 0 C-16 -8 -20 -26 -6 -30 C-2 -42 14 -40 14 -28 C26 -24 20 -6 8 -8 Z" fill="${fill}"/><path d="M0 -6 C-8 -12 -8 -22 -2 -24 C0 -32 10 -32 10 -24" fill="none" stroke="${light}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`;
  }
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">` + `<ellipse cx="0" cy="3" rx="14" ry="4.4" fill="#c8bfa8"/>` + shape + `</g>`;
}

/** Pickup truck with roof camera rig, origin at ground center, facing right. */
function stormTruck(x: number, y: number, s: number, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    `<ellipse cx="0" cy="4" rx="128" ry="16" fill="#0a0c14" opacity="0.55"/>` +
    // bed
    `<path d="M-116 -34 L-118 -80 C-118 -86 -114 -88 -108 -88 L-34 -88 L-34 -34 Z" fill="#b8402a"/>` +
    `<path d="M-110 -80 L-108 -46" fill="none" stroke="#e8704a" stroke-width="4" opacity="0.6"/>` +
    // toolbox / gear in bed
    `<rect x="-104" y="-112" width="48" height="26" rx="5" fill="#6a7280"/><rect x="-100" y="-108" width="40" height="6" rx="2" fill="#9aa4b4" opacity="0.6"/>` +
    // cab
    `<path d="M-40 -34 L-40 -112 C-40 -118 -34 -122 -26 -122 L12 -122 C22 -122 28 -116 34 -108 L54 -76 L82 -70 C90 -68 92 -62 92 -54 L92 -34 Z" fill="#d24a2e"/>` +
    `<path d="M-34 -114 L10 -114 C16 -114 22 -110 26 -104 L42 -78 L-34 -78 Z" fill="#8fd4e8"/>` +
    `<path d="M-28 -110 L-8 -110 L-8 -82 L-32 -82 Z" fill="#bfeaf4" opacity="0.65"/>` +
    // driver
    `<circle cx="8" cy="-96" r="11" fill="#e8b48c"/><path d="M-6 -78 C-4 -90 6 -94 14 -90 L28 -78 Z" fill="#3f6a8a"/>` +
    `<path d="M12 -98 L26 -94" stroke="#e8b48c" stroke-width="7" stroke-linecap="round"/>` +
    // door lines & stripe
    `<path d="M-34 -34 L-34 -76 L44 -72 L44 -34" fill="none" stroke="#8a2a1c" stroke-width="3" opacity="0.7"/>` +
    `<path d="M-114 -56 L88 -56" stroke="#ffd166" stroke-width="7"/>` +
    `<rect x="-22" y="-62" width="16" height="5" rx="2.5" fill="#2a2a34"/>` +
    // wheel arches
    `<path d="M-98 -34 A30 30 0 0 1 -38 -34 Z" fill="#2a1c1a"/><path d="M30 -34 A30 30 0 0 1 90 -34 Z" fill="#2a1c1a"/>` +
    // wheels
    `<circle cx="-68" cy="-26" r="28" fill="#16161c"/><circle cx="-68" cy="-26" r="16" fill="#b8bcc4"/><circle cx="-68" cy="-26" r="6" fill="#4a4e58"/><circle cx="-68" cy="-26" r="23" fill="none" stroke="#34343e" stroke-width="4" stroke-dasharray="6 6"/>` +
    `<circle cx="60" cy="-26" r="28" fill="#16161c"/><circle cx="60" cy="-26" r="16" fill="#b8bcc4"/><circle cx="60" cy="-26" r="6" fill="#4a4e58"/><circle cx="60" cy="-26" r="23" fill="none" stroke="#34343e" stroke-width="4" stroke-dasharray="6 6"/>` +
    // front bumper & light
    `<rect x="88" y="-52" width="14" height="10" rx="3" fill="#c8ccd4"/><circle cx="90" cy="-66" r="9" fill="#fff2b0"/><circle cx="90" cy="-66" r="5" fill="#ffffff"/>` +
    `<path d="M94 -72 L176 -96 L176 -36 Z" fill="#fff2b0" opacity="0.3"/>` +
    // tail lights
    `<rect x="-120" y="-74" width="6" height="20" rx="2" fill="#ff6a5a"/>` +
    // roof camera rig
    `<rect x="-16" y="-126" width="40" height="6" rx="3" fill="#2a2e38"/>` +
    `<rect x="-4" y="-150" width="5" height="26" fill="#3a3f4c"/>` +
    `<rect x="-24" y="-166" width="34" height="20" rx="5" fill="#232733"/>` +
    `<circle cx="12" cy="-156" r="10" fill="#12151e"/><circle cx="12" cy="-156" r="7" fill="#5a9ac8"/><circle cx="9" cy="-159" r="2.4" fill="#fff" opacity="0.8"/>` +
    `<rect x="-30" y="-176" width="18" height="12" rx="3" fill="#3a4050"/>` +
    `<path d="M-22 -176 L-22 -190" stroke="#c8ccd4" stroke-width="3" stroke-linecap="round"/>` +
    // antenna
    `<path d="M48 -76 L54 -142" stroke="#2a2e38" stroke-width="3" stroke-linecap="round"/><circle cx="54" cy="-143" r="3" fill="#ff6a5a"/>` +
    `</g>`
  );
}

/** Wild horse galloping right, origin at ground under body, height ~150 at s=1. */
function wildHorse(x: number, y: number, s: number, flip: number, body: string, shade: string, mane: string, pose = 0, belly = "#f0dcc0"): string {
  const legs =
    pose === 0
      ? // hind legs stretched back, front legs reaching forward
        `<path d="M-46 -74 C-66 -56 -86 -34 -98 -10 L-84 -4 C-72 -26 -56 -44 -36 -58 Z" fill="${shade}"/>` +
        `<path d="M-28 -68 C-40 -42 -46 -20 -44 0 L-30 0 C-30 -18 -24 -40 -12 -60 Z" fill="${body}"/>` +
        `<path d="M46 -74 C64 -58 82 -36 96 -14 L84 -6 C70 -26 54 -44 38 -58 Z" fill="${body}"/>` +
        `<path d="M52 -64 C68 -50 78 -34 84 -16 L96 -20 C90 -42 78 -62 62 -76 Z" fill="${shade}"/>`
      : `<path d="M-48 -72 C-62 -50 -72 -28 -74 -6 L-60 -2 C-58 -22 -50 -42 -36 -58 Z" fill="${shade}"/>` +
        `<path d="M-24 -66 C-22 -42 -14 -22 -4 -4 L10 -8 C2 -26 -6 -46 -10 -64 Z" fill="${body}"/>` +
        `<path d="M48 -70 C58 -48 58 -24 50 -4 L64 -2 C72 -24 70 -50 60 -72 Z" fill="${body}"/>` +
        `<path d="M54 -66 C68 -48 78 -28 82 -10 L94 -14 C90 -36 78 -58 64 -74 Z" fill="${shade}"/>`;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    // tail
    `<path d="M-74 -106 C-96 -128 -120 -128 -146 -114 C-128 -108 -112 -98 -102 -84 C-118 -86 -132 -78 -140 -66 C-116 -68 -94 -74 -76 -86 Z" fill="${mane}"/>` +
    `<path d="M-80 -104 C-98 -118 -116 -118 -134 -112" fill="none" stroke="${shade}" stroke-width="3" opacity="0.4"/>` +
    legs +
    // body
    `<path d="M-70 -92 C-64 -124 -22 -134 22 -126 C54 -120 70 -104 74 -86 C64 -58 14 -48 -38 -56 C-62 -62 -72 -76 -70 -92 Z" fill="${body}"/>` +
    `<path d="M-56 -66 C-28 -54 22 -54 62 -70 C52 -52 8 -44 -38 -50 C-54 -54 -62 -60 -56 -66 Z" fill="${belly}" opacity="0.45"/>` +
    // neck & head
    `<path d="M34 -114 C50 -132 66 -150 82 -162 L110 -148 C98 -130 86 -108 74 -86 C62 -96 48 -106 34 -114 Z" fill="${body}"/>` +
    `<path d="M80 -166 C96 -180 122 -178 138 -164 C146 -154 140 -144 126 -142 L100 -140 C86 -142 78 -152 80 -166 Z" fill="${body}"/>` +
    `<path d="M126 -142 C136 -142 144 -146 146 -154 C140 -160 132 -160 126 -156 Z" fill="${shade}"/>` +
    `<path d="M86 -168 L82 -188 L98 -176 Z" fill="${body}"/><path d="M98 -176 L102 -192 L112 -176 Z" fill="${shade}"/>` +
    `<path d="M132 -158 C136 -156 138 -152 138 -148" fill="none" stroke="${shade}" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="118" cy="-162" r="4.2" fill="#1c1410"/><circle cx="119.4" cy="-163.4" r="1.4" fill="#fff"/>` +
    `<ellipse cx="108" cy="-144" rx="20" ry="10" fill="${shade}" opacity="0.35"/>` +
    // mane flying
    `<path d="M84 -176 C62 -178 40 -166 20 -148 C36 -150 50 -148 62 -142 C44 -136 30 -124 18 -110 C40 -118 62 -130 80 -144 C72 -154 76 -164 84 -176 Z" fill="${mane}"/>` +
    `<path d="M70 -168 C52 -164 38 -152 28 -138 M64 -148 C48 -146 38 -138 30 -126" fill="none" stroke="${shade}" stroke-width="3.4" stroke-linecap="round" opacity="0.45"/>` +
    `<path d="M88 -170 C100 -174 110 -170 120 -172" fill="none" stroke="${mane}" stroke-width="9" stroke-linecap="round"/>` +
    // hooves
    `<path d="M-100 -12 L-84 -4 L-80 -12 L-94 -20 Z M-44 -2 L-28 0 L-28 -10 L-42 -10 Z M82 -8 L96 -16 L102 -8 L88 0 Z M94 -22 L84 -8 L92 -2 L102 -16 Z" fill="#241a16"/>` +
    // harness detail? subtle muscle lines
    `<path d="M-46 -100 C-30 -104 -10 -102 6 -94 M-52 -82 C-34 -78 -16 -76 2 -78" fill="none" stroke="${shade}" stroke-width="3" stroke-linecap="round" opacity="0.35"/>` +
    `</g>`
  );
}

/** Arctic fox trotting right, origin at paws, height ~90 at s=1. */
function arcticFox(x: number, y: number, s: number, flip = 1): string {
  const fur = "#f4f7fb";
  const shade = "#b8cce4";
  const deep = "#8fb0d4";
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    // fluffy tail
    `<path d="M-42 -54 C-78 -58 -104 -76 -112 -102 C-92 -104 -72 -94 -58 -80 C-72 -96 -80 -116 -70 -130 C-54 -118 -44 -96 -38 -74 Z" fill="${fur}"/>` +
    `<path d="M-60 -82 C-78 -86 -94 -96 -102 -106" fill="none" stroke="${shade}" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
    // legs
    `<path d="M-30 -34 L-38 -8 L-48 -8 M-14 -32 L-10 -2 L0 -2 M24 -32 L26 -6 L36 -6 M40 -34 L48 -8 L58 -8" fill="none" stroke="${fur}" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M-48 -8 L-38 -8 M0 -2 L-12 -2 M36 -6 L26 -6 M58 -8 L48 -8" stroke="${deep}" stroke-width="6" stroke-linecap="round" opacity="0.6"/>` +
    // body
    `<path d="M-44 -58 C-40 -84 -12 -92 14 -90 C38 -88 52 -76 54 -60 C48 -40 16 -30 -14 -34 C-32 -36 -44 -46 -44 -58 Z" fill="${fur}"/>` +
    `<path d="M-36 -44 C-14 -34 18 -34 46 -46 C34 -32 2 -26 -18 -30 C-30 -32 -36 -38 -36 -44 Z" fill="${shade}" opacity="0.8"/>` +
    // neck & head
    `<path d="M28 -76 C36 -94 44 -106 52 -114 C64 -112 74 -104 78 -94 C72 -80 62 -68 50 -58 C42 -62 34 -68 28 -76 Z" fill="${fur}"/>` +
    // ears
    `<path d="M46 -114 L42 -138 L58 -122 Z" fill="${fur}"/><path d="M50 -120 L48 -132 L56 -124 Z" fill="#3a4a66"/>` +
    `<path d="M62 -114 L66 -138 L76 -118 Z" fill="${shade}"/><path d="M66 -120 L68 -132 L72 -120 Z" fill="#3a4a66"/>` +
    // snout
    `<path d="M68 -100 C82 -96 94 -90 102 -84 C98 -76 86 -72 76 -76 C68 -80 64 -88 68 -100 Z" fill="${fur}"/>` +
    `<path d="M98 -86 C104 -86 106 -82 104 -78 C100 -76 96 -78 96 -82 Z" fill="#1c2436"/>` +
    `<path d="M66 -96 C58 -94 54 -88 56 -82" fill="none" stroke="${shade}" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>` +
    `<circle cx="80" cy="-94" r="3.8" fill="#1a2234"/><circle cx="81.2" cy="-95.2" r="1.3" fill="#fff"/>` +
    // chest fluff
    `<path d="M34 -74 C30 -62 34 -52 42 -46 M24 -70 C20 -60 22 -52 28 -46" fill="none" stroke="${shade}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M-30 -62 C-24 -76 -8 -84 10 -86" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.75"/>` +
    `</g>`
  );
}

/** Red-eyed tree frog, origin at belly center, facing viewer, scale ~1 => 130 wide. */
function treeFrog(x: number, y: number, s: number, rot = 0): string {
  const green = "#5fd45a";
  const dark = "#2c9a48";
  const lime = "#a8f070";
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})">` +
    // back legs folded
    `<path d="M-36 10 C-64 8 -78 26 -68 42 C-54 40 -44 34 -36 26 Z" fill="${dark}"/>` +
    `<path d="M36 10 C64 8 78 26 68 42 C54 40 44 34 36 26 Z" fill="${dark}"/>` +
    // body
    `<ellipse cx="0" cy="4" rx="48" ry="42" fill="${green}"/>` +
    `<path d="M-34 18 C-16 42 18 42 34 18 C28 44 -28 48 -34 18 Z" fill="#f2f2b8"/>` +
    `<path d="M-46 -4 C-30 18 -16 26 0 26 C16 26 30 18 46 -4 C40 22 22 38 0 38 C-22 38 -40 22 -46 -4 Z" fill="${lime}" opacity="0.55"/>` +
    // flank stripes
    `<path d="M-44 6 C-36 16 -28 20 -18 22 M44 6 C36 16 28 20 18 22" fill="none" stroke="#2f7fe0" stroke-width="4.4" stroke-linecap="round" opacity="0.8"/>` +
    `<path d="M-40 14 C-34 20 -28 24 -22 26 M40 14 C34 20 28 24 22 26" fill="none" stroke="#ffd84a" stroke-width="3" stroke-linecap="round" opacity="0.85"/>` +
    // head
    `<ellipse cx="0" cy="-22" rx="42" ry="30" fill="${green}"/>` +
    `<ellipse cx="-8" cy="-34" rx="18" ry="10" fill="${lime}" opacity="0.6"/>` +
    // red eyes bulging
    `<circle cx="-24" cy="-44" r="17" fill="#e83a2e"/><circle cx="24" cy="-44" r="17" fill="#e83a2e"/>` +
    `<circle cx="-24" cy="-44" r="17" fill="none" stroke="#b8221c" stroke-width="2.4" opacity="0.6"/><circle cx="24" cy="-44" r="17" fill="none" stroke="#b8221c" stroke-width="2.4" opacity="0.6"/>` +
    `<ellipse cx="-24" cy="-44" rx="4" ry="12" fill="#1a1414"/><ellipse cx="24" cy="-44" rx="4" ry="12" fill="#1a1414"/>` +
    `<circle cx="-29" cy="-51" r="4" fill="#fff" opacity="0.9"/><circle cx="19" cy="-51" r="4" fill="#fff" opacity="0.9"/>` +
    // nostrils & wide smile
    `<circle cx="-5" cy="-32" r="1.8" fill="#2c6a3c"/><circle cx="5" cy="-32" r="1.8" fill="#2c6a3c"/>` +
    `<path d="M-28 -20 C-16 -8 16 -8 28 -20" fill="none" stroke="#1f5a34" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M-20 -14 C-8 -8 8 -8 20 -14" fill="none" stroke="#fff6c8" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>` +
    // front legs & orange toe pads
    `<path d="M-34 18 C-44 34 -44 48 -34 58" fill="none" stroke="${dark}" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M34 18 C44 34 44 48 34 58" fill="none" stroke="${dark}" stroke-width="9" stroke-linecap="round"/>` +
    `<g fill="#ff8a2a"><circle cx="-40" cy="62" r="7"/><circle cx="-30" cy="68" r="7"/><circle cx="-22" cy="62" r="6"/><circle cx="40" cy="62" r="7"/><circle cx="30" cy="68" r="7"/><circle cx="22" cy="62" r="6"/><circle cx="-66" cy="44" r="7"/><circle cx="66" cy="44" r="7"/></g>` +
    `<g fill="#ffd166"><circle cx="-42" cy="59" r="2.2"/><circle cx="38" cy="59" r="2.2"/><circle cx="-68" cy="41" r="2.2"/><circle cx="64" cy="41" r="2.2"/></g>` +
    `</g>`
  );
}

/** Beaver, origin at feet, facing right; patting mud. */
function beaver(x: number, y: number, s: number, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    `<ellipse cx="-56" cy="-18" rx="40" ry="16" fill="#3a2418" transform="rotate(-12 -56 -18)"/>` +
    `<path d="M-84 -22 L-30 -14 M-78 -12 L-34 -8 M-74 -30 L-38 -22 M-64 -6 L-42 -4" stroke="#22140e" stroke-width="2.6" opacity="0.65"/>` +
    `<ellipse cx="-14" cy="-5" rx="18" ry="8" fill="#4a2e1c"/><ellipse cx="20" cy="-5" rx="18" ry="8" fill="#4a2e1c"/>` +
    `<path d="M-34 -8 C-40 -52 -28 -90 -4 -98 C22 -94 36 -58 30 -8 Z" fill="#7a4e2c"/>` +
    `<ellipse cx="2" cy="-44" rx="20" ry="34" fill="#b07a44"/>` +
    `<ellipse cx="16" cy="-104" rx="29" ry="25" fill="#7a4e2c"/>` +
    `<ellipse cx="28" cy="-96" rx="19" ry="15" fill="#9a683a"/>` +
    `<circle cx="-8" cy="-124" r="8.4" fill="#6a4226"/><circle cx="36" cy="-124" r="8.4" fill="#6a4226"/>` +
    `<circle cx="-8" cy="-124" r="4.2" fill="#c98a5a"/><circle cx="36" cy="-124" r="4.2" fill="#c98a5a"/>` +
    `<circle cx="9" cy="-108" r="3.8" fill="#1c120c"/><circle cx="31" cy="-110" r="3.8" fill="#1c120c"/>` +
    `<circle cx="10" cy="-109.4" r="1.2" fill="#fff"/><circle cx="32" cy="-111.4" r="1.2" fill="#fff"/>` +
    `<ellipse cx="40" cy="-100" rx="7.4" ry="5.8" fill="#2a1810"/><circle cx="38" cy="-102" r="1.6" fill="#fff" opacity="0.7"/>` +
    `<rect x="31" y="-92" width="7.4" height="12" rx="2" fill="#fff6e0"/><rect x="39.5" y="-92" width="7.4" height="12" rx="2" fill="#fff6e0"/>` +
    `<path d="M20 -76 C38 -74 52 -64 58 -52" fill="none" stroke="#7a4e2c" stroke-width="14" stroke-linecap="round"/>` +
    `<circle cx="59" cy="-50" r="8" fill="#4a2e1c"/>` +
    `<ellipse cx="68" cy="-44" rx="15" ry="10" fill="#5a3a22"/><circle cx="62" cy="-48" r="3.4" fill="#7a5638"/><circle cx="72" cy="-40" r="2.6" fill="#4a2e1c"/>` +
    `<path d="M46 -98 L60 -102 M46 -94 L60 -90" stroke="#f0d8b8" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M-28 -60 C-22 -76 -10 -86 4 -90" fill="none" stroke="#a06c3c" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    `</g>`
  );
}

/** Grizzly bear standing, origin at feet, facing right (use flip=-1 to face left). */
function grizzly(x: number, y: number, s: number, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    // back leg
    `<path d="M-36 -56 C-48 -36 -50 -14 -44 0 L-18 0 C-20 -18 -14 -36 -6 -52 Z" fill="#4a2c1a"/>` +
    // body
    `<path d="M-54 -64 C-58 -122 -22 -160 18 -158 C56 -156 78 -120 72 -78 C68 -42 36 -24 0 -26 C-32 -28 -54 -42 -54 -64 Z" fill="#6b4226"/>` +
    // shoulder hump
    `<path d="M-18 -150 C6 -178 38 -172 48 -148 C30 -158 4 -158 -18 -150 Z" fill="#7d4f2c"/>` +
    `<path d="M-40 -70 C-18 -54 22 -52 54 -70 C44 -44 8 -36 -16 -42 C-32 -46 -42 -58 -40 -70 Z" fill="#8a5a34" opacity="0.7"/>` +
    // front leg / paw raised
    `<path d="M40 -128 C66 -140 86 -132 98 -112 C104 -102 100 -90 90 -86 C82 -94 76 -98 66 -98 C52 -98 40 -106 34 -114 Z" fill="#6b4226"/>` +
    `<path d="M92 -96 C102 -94 108 -88 108 -80 C104 -74 96 -74 90 -78 L84 -88 Z" fill="#7d4f2c"/>` +
    `<path d="M100 -84 L108 -78 M94 -80 L102 -74 M88 -80 L94 -72" stroke="#f4ead8" stroke-width="3.6" stroke-linecap="round"/>` +
    // standing leg
    `<path d="M18 -58 C16 -36 20 -14 24 0 L52 0 C50 -18 52 -38 56 -56 Z" fill="#6b4226"/>` +
    `<path d="M24 -2 L52 -2" stroke="#3a2214" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M28 -2 L32 -10 M38 -2 L40 -11 M48 -2 L46 -11" stroke="#f4ead8" stroke-width="2.6" stroke-linecap="round"/>` +
    // head
    `<path d="M40 -148 C52 -170 86 -174 104 -156 C116 -142 120 -124 112 -112 C100 -100 72 -100 54 -112 C42 -122 36 -134 40 -148 Z" fill="#6b4226"/>` +
    `<circle cx="62" cy="-166" r="11" fill="#5a3820"/><circle cx="64" cy="-166" r="5.5" fill="#8f6038"/>` +
    `<circle cx="98" cy="-160" r="10" fill="#5a3820"/><circle cx="99" cy="-160" r="5" fill="#8f6038"/>` +
    `<path d="M86 -128 C102 -134 120 -128 130 -116 C134 -106 128 -98 116 -98 C104 -98 92 -104 86 -112 Z" fill="#c99b6d"/>` +
    `<ellipse cx="128" cy="-114" rx="9" ry="7" fill="#2a1810"/><circle cx="126" cy="-117" r="2.4" fill="#fff" opacity="0.6"/>` +
    // open mouth & teeth
    `<path d="M106 -104 C116 -96 126 -96 132 -102 C128 -112 118 -116 108 -112 Z" fill="#4a1c1c"/>` +
    `<path d="M110 -104 L114 -96 L118 -102 Z M122 -102 L126 -94 L129 -102 Z" fill="#fff6e8"/>` +
    `<path d="M107 -110 L122 -106 L128 -100" fill="none" stroke="#f4ead8" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="94" cy="-142" r="4.4" fill="#1c120c"/><circle cx="95.4" cy="-143.4" r="1.5" fill="#fff"/>` +
    // ear & fur tufts
    `<path d="M42 -150 C46 -152 52 -150 56 -146" fill="none" stroke="#5a3820" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M-20 -126 C-10 -112 4 -104 18 -100 M-34 -100 C-24 -88 -10 -82 2 -80" fill="none" stroke="#8a5a34" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    // small tail
    `<ellipse cx="-50" cy="-88" rx="10" ry="8" fill="#5a3820"/>` +
    `</g>`
  );
}

/** Otter belly-sliding head-first, local nose at +x, rotated by `rot`. */
function slidingOtter(x: number, y: number, s: number, rot: number, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s * flip)} ${f(s)})">` +
    // tail trailing
    `<path d="M-74 -2 C-106 -6 -128 -22 -146 -40 C-128 -40 -106 -34 -88 -22 C-100 -38 -106 -54 -100 -68 C-86 -54 -72 -34 -60 -14 Z" fill="#5a341e"/>` +
    // body sleek
    `<path d="M-82 -18 C-56 -44 -8 -46 34 -34 C64 -26 88 -14 98 -2 C88 12 60 24 26 28 C-12 32 -56 22 -82 4 C-88 -2 -88 -12 -82 -18 Z" fill="#7a4a2a"/>` +
    `<path d="M-70 2 C-36 18 20 22 70 8 C40 28 -20 32 -60 18 Z" fill="#d8b080" opacity="0.85"/>` +
    `<path d="M-74 -14 C-46 -34 -4 -36 32 -26" fill="none" stroke="#a8703e" stroke-width="5" stroke-linecap="round" opacity="0.65"/>` +
    // head
    `<circle cx="88" cy="-16" r="28" fill="#7a4a2a"/>` +
    `<ellipse cx="90" cy="-8" rx="23" ry="17" fill="#c99a66"/>` +
    `<path d="M92 -6 C108 -10 122 -4 130 6 C122 16 104 18 88 10 Z" fill="#d8b080"/>` +
    `<ellipse cx="126" cy="4" rx="8" ry="6.4" fill="#22140c"/><circle cx="124" cy="1.6" r="2" fill="#fff" opacity="0.6"/>` +
    `<circle cx="84" cy="-24" r="7.4" fill="#5a341e"/><circle cx="84" cy="-24" r="3.4" fill="#8a5a34"/>` +
    `<circle cx="98" cy="-30" r="4.6" fill="#1c120c"/><circle cx="99.4" cy="-31.4" r="1.5" fill="#fff"/>` +
    `<path d="M100 -8 C114 -4 128 -2 140 0 M100 -4 C114 2 126 6 136 10" fill="none" stroke="#fff2dc" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>` +
    `<path d="M116 8 C122 12 128 12 132 8" fill="none" stroke="#5a341e" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>` +
    // front paws stretched forward
    `<path d="M50 8 C68 18 86 24 104 24" fill="none" stroke="#6a3f24" stroke-width="13" stroke-linecap="round"/>` +
    `<ellipse cx="108" cy="24" rx="11" ry="8" fill="#5a341e"/><circle cx="112" cy="22" r="2.2" fill="#3a2214"/><circle cx="108" cy="27" r="2.2" fill="#3a2214"/><circle cx="116" cy="26" r="2.2" fill="#3a2214"/>` +
    // hind paw
    `<path d="M-60 22 C-50 36 -32 40 -18 36" fill="none" stroke="#5a341e" stroke-width="13" stroke-linecap="round"/>` +
    // wet highlights
    `<path d="M-30 -30 C-6 -34 20 -30 40 -22" fill="none" stroke="#d8b080" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
    `</g>`
  );
}

/** Hot air balloon, origin at envelope center, envelope radius ~92 at s=1. */
function hotBalloon(s: Scene, x: number, y: number, sc: number): string {
  const envelopeD = "M0 -96 C58 -96 92 -56 92 0 C92 44 60 78 28 96 L-28 96 C-60 78 -92 44 -92 0 C-92 -56 -58 -96 0 -96 Z";
  const clip = s.clipRaw(`<path d="${envelopeD}"/>`);
  const bands: Array<[number, number, string]> = [
    [-96, 34, "#1b8a9a"],
    [-62, 30, "#f6ead0"],
    [-32, 32, "#e8553a"],
    [0, 32, "#f4b63a"],
    [32, 30, "#1b8a9a"],
    [62, 34, "#f6ead0"],
  ];
  const stripes = bands.map(([bx, bw, col]) => `<rect x="${bx}" y="-100" width="${bw + 1}" height="200" fill="${col}"/>`).join("");
  const shadeG = s.radAt([[0, "#ffffff", 0.32], [0.55, "#ffffff", 0], [1, "#1a1236", 0.42]], x - 30 * sc, y - 30 * sc, 140 * sc);
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    `<g clip-path="${clip}">${stripes}` +
    `<rect x="-100" y="-100" width="200" height="200" fill="${shadeG}"/>` +
    `<path d="M-48 -92 C-66 -50 -66 44 -34 92 M0 -98 L0 96 M48 -92 C66 -50 66 44 34 92" fill="none" stroke="#3a2a24" stroke-width="2.4" opacity="0.3"/>` +
    `<path d="M-72 -40 C-64 -76 -34 -94 0 -96" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.5"/>` +
    `</g>` +
    `<path d="${envelopeD}" fill="none" stroke="#3a2a24" stroke-width="3" opacity="0.35"/>` +
    // skirt
    `<path d="M-30 94 L30 94 L24 110 L-24 110 Z" fill="#8a3a2a"/>` +
    // ropes
    `<path d="M-22 110 L-14 146 M22 110 L14 146 M-8 110 L-5 146 M8 110 L5 146" stroke="#5a4030" stroke-width="2.6"/>` +
    // basket
    `<rect x="-22" y="144" width="44" height="32" rx="6" fill="#a86a3a"/>` +
    `<path d="M-22 154 L22 154 M-22 164 L22 164 M-11 144 L-11 176 M0 144 L0 176 M11 144 L11 176" stroke="#6f4220" stroke-width="2.4" opacity="0.7"/>` +
    `<rect x="-25" y="141" width="50" height="8" rx="4" fill="#d09a5a"/>` +
    `<circle cx="-25" cy="170" r="6" fill="#7a4a28"/><circle cx="25" cy="170" r="6" fill="#7a4a28"/>` +
    // flame glow
    `<circle cx="0" cy="128" r="16" fill="#ffd166" opacity="0.35" filter="${s.blur(3)}"/>` +
    `<path d="M0 120 C5 128 4 136 0 140 C-4 136 -5 128 0 120 Z" fill="#ffb347"/>` +
    `</g>`
  );
}

export function card197(s: Scene): void {
  const bg = s.lin([
    [0, "#6fdcec"],
    [0.14, "#3ab6d6"],
    [0.42, "#167aa8"],
    [0.72, "#0d4f80"],
    [1, "#062a52"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // surface ripples at top
  s.add(
    waveBand(28, 8, 120, "#bff4fa", 0.6, 82, { opacity: 0.6 }),
    waveBand(46, 6, 90, "#9feaf4", 1.8, 96, { opacity: 0.35 }),
  );
  s.add(s.halo(300, -10, 320, "#fffbe0", 0.7, 0.36));
  // sun shafts
  s.add(
    lightShaft(s, [[180, 0], [280, 0], [170, 640], [20, 600]], "#e8fdff", 0.32, 14),
    lightShaft(s, [[300, 0], [380, 0], [450, 640], [300, 640]], "#fff6c8", 0.26, 14),
    lightShaft(s, [[410, 0], [470, 0], [600, 520], [500, 560]], "#d4fbff", 0.22, 14),
  );
  // distant reef silhouette
  s.add(ridge([[0, 640], [80, 600], [170, 630], [260, 596], [350, 628], [440, 596], [530, 624], [600, 606]], "#0c4a70", 820, { opacity: 0.8 }));
  s.add(ridge([[0, 684], [120, 656], [240, 680], [360, 652], [480, 678], [600, 656]], s.lin([[0, "#136088"], [1, "#082f54"]]), 820));

  // ---- WHALE SHARK ----
  const wsG = s.linAt([[0, "#1e5a86"], [0.45, "#2f7aa8"], [1, "#173f66"]], 40, 300, 560, 500);
  s.add(s.halo(300, 380, 280, "#bff0ff", 0.25, 0.45));
  const bodyD = "M-180 0 C-170 -34 -110 -50 -40 -62 C40 -72 130 -58 188 -30 C206 -20 214 -8 210 4 C204 22 176 38 128 48 C60 60 -60 56 -130 34 C-158 26 -176 12 -180 0 Z";
  const wsClip = s.clipRaw(`<path d="${bodyD}"/>`);
  const rand = rng(19701);
  let spots = "";
  for (let i = 0; i < 60; i++) {
    const sx = -160 + rand() * 350;
    const sy = -52 + rand() * 96;
    const sr = 2.2 + rand() * 4.2;
    spots += `<ellipse cx="${f(sx)}" cy="${f(sy)}" rx="${f(sr)}" ry="${f(sr * (0.65 + rand() * 0.5))}" fill="${i % 4 === 0 ? "#dff6ff" : "#eefbff"}" opacity="${f(0.6 + rand() * 0.35)}"/>`;
  }
  for (let i = 0; i < 10; i++) {
    const sx = -110 + i * 26 + rand() * 8;
    spots += `<path d="M${f(sx)} -64 L${f(sx + 8)} -46" stroke="#c8ecfa" stroke-width="3.4" stroke-linecap="round" opacity="0.35"/>`;
  }
  s.add(
    `<g transform="translate(300 392) rotate(-17)">` +
    // tail
    `<path d="M-178 -6 C-208 -30 -246 -56 -274 -64 C-258 -40 -238 -18 -222 0 Z" fill="#1c507c"/>` +
    `<path d="M-178 6 C-206 30 -240 56 -268 72 C-248 46 -228 22 -210 8 Z" fill="#173f66"/>` +
    `<path d="M-178 -2 L-230 -4 L-230 6 L-178 4 Z" fill="#245e8a"/>` +
    // dorsal & fins
    `<path d="M-28 -56 C-16 -102 18 -112 40 -92 C24 -80 14 -68 16 -52 Z" fill="#1e5884"/>` +
    `<path d="M-122 -42 C-112 -68 -92 -76 -74 -64 C-84 -54 -90 -44 -94 -34 Z" fill="#1e5884"/>` +
    `<path d="M-62 48 C-48 76 -24 86 -2 78 C-18 64 -28 54 -32 42 Z" fill="#163e64"/>` +
    `<path d="M114 36 C140 72 184 88 224 78 C194 56 170 34 150 18 Z" fill="#1c507c"/>` +
    `<path d="M118 40 C144 68 180 80 212 76" fill="none" stroke="#3f8ab4" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    // body
    `<path d="${bodyD}" fill="${wsG}"/>` +
    `<g clip-path="${wsClip}">` +
    `<path d="M-170 18 C-80 56 90 60 206 8 L212 70 L-180 70 Z" fill="#cfe8f2" opacity="0.3"/>` +
    spots +
    `</g>` +
    // gills & face
    `<path d="M118 -30 C126 -12 126 8 120 26 M132 -30 C140 -12 140 8 134 26 M146 -28 C154 -10 154 10 148 26 M160 -26 C166 -10 166 8 162 24" fill="none" stroke="#0f3354" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M188 -2 C202 2 212 8 200 16" fill="none" stroke="#0f2c48" stroke-width="4.6" stroke-linecap="round"/>` +
    `<circle cx="164" cy="-18" r="5.6" fill="#0c1c2c"/><circle cx="166" cy="-19.6" r="1.8" fill="#fff"/>` +
    `<circle cx="146" cy="-34" r="3.4" fill="#0f3354" opacity="0.7"/>` +
    // dorsal highlight
    `<path d="M-130 -40 C-60 -66 60 -66 150 -38" fill="none" stroke="#7fd0ee" stroke-width="5" stroke-linecap="round" opacity="0.35"/>` +
    `</g>`,
  );

  // ---- DIVER ----
  s.add(s.halo(188, 588, 115, "#8fe4f4", 0.28, 0.42));
  s.add(bubbles([[134, 520, 5], [146, 498, 8], [128, 470, 4], [152, 448, 6.4], [140, 424, 9], [160, 398, 4.6], [146, 378, 6]], "#e8fbff"));
  s.add(diver(176, 590, 0.9, 1, -10, "#1c3a5c", "#ffcf5a", false));
  // diver lamp glow at the outstretched hand
  s.add(
    `<path d="M230 604 L284 590 L290 620 Z" fill="#fff2b0" opacity="0.2"/>`,
    `<circle cx="232" cy="604" r="13" fill="#fff2b0" opacity="0.45" filter="${s.blur(4)}"/>`,
    `<circle cx="232" cy="604" r="6" fill="#fffbe0"/>`,
  );

  // ---- SCHOOL OF LITTLE FISH ----
  const fishCols: Array<[string, string, string]> = [
    ["#ffd166", "#f4a261", "#fff2c8"],
    ["#ffe08a", "#ff9f1c", "#fff6d8"],
    ["#ff9a5a", "#e8553a", "#ffd8a8"],
    ["#f6f0ff", "#8fd0f0", "#ffffff"],
  ];
  const school: Array<[number, number, number, number, number, number]> = [
    [372, 512, 34, -10, 1, 2],
    [418, 490, 28, -14, 1, 0],
    [454, 520, 30, 4, 1, 1],
    [398, 548, 26, 8, 1, 3],
    [470, 470, 22, -20, 1, 2],
    [500, 504, 26, -4, 1, 0],
    [438, 558, 22, 12, 1, 1],
    [346, 558, 24, 10, -1, 0],
    [522, 452, 20, -12, 1, 1],
    [488, 548, 24, 8, 1, 3],
    [412, 432, 22, -18, 1, 0],
    [538, 488, 20, 0, 1, 2],
    [364, 470, 20, -8, -1, 1],
    [516, 578, 22, 14, 1, 0],
  ];
  for (const [fx, fy, fl, rot, flip, ci] of school) {
    const [body, fin, belly] = fishCols[ci % fishCols.length];
    s.add(fish(fx, fy, fl, body, fin, { belly, rot, flip, stripe: "#ffffff", eye: "#1a2434" }));
  }

  // ---- CORAL REEF BOTTOM ----
  s.add(
    ridge([[0, 730], [90, 700], [190, 724], [300, 696], [420, 720], [520, 694], [600, 716]], s.lin([[0, "#e8d4a8"], [0.5, "#c9a878"], [1, "#6f7a7a"]]), 820),
    ridge([[0, 778], [120, 752], [250, 776], [380, 750], [500, 774], [600, 756]], s.lin([[0, "#4f7a86"], [1, "#123a56"]]), 820),
  );
  // big coral formations left and right
  s.add(
    coralBrain(66, 726, 42, "#b06ad0", "#e0b0f4"),
    coralTree(136, 742, 1.0, "#f47a8a", "#ffe0e0", 1),
    seaFan(38, 764, 0.95, "#ff9f1c", "#ffe0a8", 1),
    coralTree(520, 744, 1.15, "#ff8a3a", "#fff0c8", -1),
    coralBrain(560, 736, 46, "#e85a8a", "#ffc0d4"),
    seaFan(444, 768, 0.9, "#9a6ae0", "#e0d0ff", -1),
    coralBrain(232, 764, 30, "#3fb8a8", "#a8f0e0"),
    coralTree(330, 786, 0.7, "#f4b63a", "#fff4c8", 1),
    coralTree(404, 790, 0.62, "#e8558a", "#ffd0e0", -1),
  );
  // sea grass
  s.add(
    `<path d="M196 784 C188 748 200 724 188 700 M208 786 C214 752 202 730 212 708 M288 792 C280 762 292 744 284 722 M476 790 C482 760 470 742 480 720 M568 796 C560 768 574 752 566 734" fill="none" stroke="#1f8a7a" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M196 784 C190 752 198 730 190 708 M288 792 C284 766 290 750 286 730 M476 790 C478 766 472 748 478 728" fill="none" stroke="#4fc8a8" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  );
  // light dapples on floor
  s.add(
    `<ellipse cx="250" cy="726" rx="70" ry="10" fill="#fff2c0" opacity="0.25"/>`,
    `<ellipse cx="420" cy="712" rx="56" ry="8" fill="#bff4fa" opacity="0.25"/>`,
    `<ellipse cx="130" cy="700" rx="44" ry="7" fill="#bff4fa" opacity="0.2"/>`,
  );
  // bubbles & motes
  s.add(bubbles([[300, 240, 7], [286, 204, 4.4], [312, 170, 9], [298, 128, 5], [276, 98, 3.6], [330, 250, 4], [404, 328, 5], [438, 300, 3.4], [468, 356, 6], [452, 268, 4]], "#e8fbff"));
  s.add(scatter(19702, 44, [0, 60, 600, 760], ["#dff8ff", "#ffffff", "#ffe9a8"], 1, 3, 0.15, 0.55));
  s.vignette(0.36, "#041a34");
}

export function card198(s: Scene): void {
  const bg = s.lin([
    [0, "#1c2a5e"],
    [0.22, "#4a3f82"],
    [0.44, "#a25c90"],
    [0.62, "#ee8f80"],
    [0.76, "#ffc27a"],
    [0.86, "#ffe6a8"],
    [1, "#8f7aa8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(19801, 46, [0, 0, 600, 230], ["#fff6e0", "#ffe6f0", "#cfe0ff"], { rMax: 1.9, sparkle: 0.22, sparkleR: 6, oMin: 0.25, oMax: 0.9 }));
  s.add(s.halo(468, 356, 280, "#fff0b0", 0.75, 0.34));
  const sunG = s.radAt([[0, "#fffbe8"], [0.6, "#ffe08a"], [1, "#ffb04a", 0.2]], 468, 356, 72);
  s.add(`<circle cx="468" cy="356" r="62" fill="${sunG}"/>`);
  // sunrise clouds
  s.add(
    cloud(120, 300, 200, "#f0a0a8", 0.55),
    cloud(300, 250, 230, "#e89aa8", 0.45),
    cloud(520, 290, 190, "#ffd0a8", 0.6),
    cloud(200, 352, 260, "#ffc8a0", 0.55),
    cloud(460, 400, 240, "#ffe0b0", 0.65),
  );
  s.add(gull(150, 240, 1.1, "#4a3468", 0.7, 2.6), gull(196, 218, 0.8, "#4a3468", 0.6, 2.6), gull(330, 288, 0.8, "#5a4078", 0.55, 2.6));

  // distant snow peaks (left vistas)
  const farPeak = s.lin([[0, "#8f86c4"], [1, "#5a5a98"]]);
  s.add(
    ridge([[0, 432], [60, 368], [110, 404], [170, 322], [230, 398], [290, 360], [350, 420], [420, 348], [480, 412], [540, 372], [600, 420]], farPeak, 620),
    // snow caps on far peaks
    `<path d="M170 322 L196 362 L178 356 L168 372 L152 350 Z" fill="#ffe0e8" opacity="0.85"/>`,
    `<path d="M420 348 L444 384 L428 380 L418 394 L404 376 Z" fill="#ffe0e8" opacity="0.8"/>`,
    `<path d="M60 368 L82 398 L68 396 L60 410 L48 394 Z" fill="#ffe0e8" opacity="0.78"/>`,
    `<path d="M540 372 L560 400 L548 398 L540 410 L528 396 Z" fill="#ffe0e8" opacity="0.78"/>`,
  );
  // mid peaks
  const midPeak = s.lin([[0, "#5a5590"], [1, "#2e2f62"]]);
  s.add(
    ridge([[0, 500], [70, 440], [130, 478], [210, 420], [290, 470], [370, 436], [450, 484], [520, 446], [600, 486]], midPeak, 700),
    `<path d="M70 440 L100 470 L82 466 L70 482 L52 464 Z" fill="#f6e8f4" opacity="0.9"/>`,
    `<path d="M210 420 L242 456 L220 450 L208 468 L190 448 Z" fill="#f6e8f4" opacity="0.9"/>`,
    `<path d="M370 436 L398 468 L380 464 L368 478 L350 460 Z" fill="#f6e8f4" opacity="0.86"/>`,
    `<path d="M520 446 L546 474 L530 470 L520 484 L504 468 Z" fill="#f6e8f4" opacity="0.85"/>`,
    `<path d="M210 420 L208 468 L190 448 Z" fill="#b9a8dc" opacity="0.55"/>`,
    `<path d="M370 436 L368 478 L350 460 Z" fill="#b9a8dc" opacity="0.55"/>`,
  );

  // sea of clouds
  s.add(
    cloudBank(516, 14, 150, "#f6c4d8", 0.6, 820, 0.9),
    cloudBank(550, 16, 180, "#ffd8e0", 1.8, 820, 0.9),
    cloudBank(590, 16, 160, "#fff0e4", 0.2, 820, 0.95),
    cloudBank(636, 18, 200, "#ffe6d0", 1.2, 820, 0.95),
    cloudBank(690, 18, 180, "#f4d0e0", 2.4, 820, 0.95),
    cloud(80, 540, 140, "#ffe0e8", 0.8),
    cloud(520, 558, 150, "#fff0e0", 0.8),
    cloud(250, 596, 190, "#fff4e8", 0.75),
    cloud(430, 648, 170, "#f6dce8", 0.7),
  );
  s.add(s.halo(300, 600, 280, "#ffe8c0", 0.35, 0.42));

  // left foreground spire
  const spireL = s.linAt([[0, "#4a4678"], [0.5, "#2f3058"], [1, "#1a1b3a"]], 0, 520, 170, 800);
  s.add(
    `<path d="M-20 820 L-20 600 L24 560 L58 612 L92 572 L130 648 L158 720 L182 820 Z" fill="${spireL}"/>`,
    `<path d="M24 560 L46 602 L34 600 L28 616 L12 594 Z M58 612 L80 650 L66 644 L60 660 L46 636 Z" fill="#f4ecf8" opacity="0.92"/>`,
    `<path d="M92 572 C104 610 116 650 136 700" fill="none" stroke="#ffb880" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
  );

  // ---- MAIN PINNACLE ----
  const pinn = s.linAt([[0, "#585588"], [0.35, "#3a3a6a"], [0.72, "#25284e"], [1, "#131530"]], 160, 500, 440, 820);
  s.add(
    `<ellipse cx="300" cy="790" rx="230" ry="26" fill="#14163a" opacity="0.35"/>`,
    `<path d="M118 820 L168 748 L198 688 L232 622 L252 566 L274 520 L290 500 L336 494 L356 520 L372 564 L404 612 L436 668 L468 734 L518 820 Z" fill="${pinn}"/>`,
    // faceted rock planes
    poly([[290, 500], [336, 494], [356, 520], [372, 564], [350, 600], [320, 574], [300, 548]], "#44467a", 'opacity="0.75"'),
    poly([[290, 500], [300, 548], [276, 604], [252, 566], [274, 520]], "#262a52", 'opacity="0.8"'),
    poly([[372, 564], [404, 612], [436, 668], [410, 700], [372, 660], [350, 600]], "#4f4e86", 'opacity="0.7"'),
    poly([[232, 622], [276, 604], [300, 660], [278, 720], [232, 760], [198, 688]], "#1f2348", 'opacity="0.75"'),
    poly([[320, 574], [350, 600], [372, 660], [340, 700], [300, 660], [300, 548]], "#30335f", 'opacity="0.7"'),
    poly([[404, 612], [468, 734], [518, 820], [430, 820], [410, 740], [388, 680]], "#1c1f44", 'opacity="0.7"'),
    // warm sunrise rim on right edges
    `<path d="M336 494 L356 520 L372 564 L404 612 L436 668 L468 734 L518 820" fill="none" stroke="#ffbe82" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>`,
    `<path d="M336 494 L356 520 L372 564 L404 612 L436 668" fill="none" stroke="#fff0c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`,
    // snow cap and ledges
    `<path d="M276 522 C290 498 334 492 352 516 C360 528 362 540 364 552 C348 538 332 528 314 530 C302 530 288 534 272 542 C270 534 272 528 276 522 Z" fill="#fff6fa"/>`,
    `<path d="M268 546 C290 538 312 538 330 546 C346 552 356 562 360 574 C340 562 320 556 300 560 C288 562 278 560 264 558 Z" fill="#e2d8f2" opacity="0.85"/>`,
    `<path d="M226 630 C250 620 272 622 292 632 C276 638 256 640 236 644 Z" fill="#f4ecfa" opacity="0.9"/>`,
    `<path d="M376 624 C392 630 406 642 418 656 C402 654 388 648 376 640 Z" fill="#f4ecfa" opacity="0.85"/>`,
    `<path d="M196 700 C222 690 246 694 266 704 C246 710 222 712 200 714 Z" fill="#e8e0f6" opacity="0.7"/>`,
    // cracks
    `<path d="M310 560 L302 604 L316 640 M350 600 L344 646 L360 690 M248 660 L240 706 L252 748 M390 690 L398 744" fill="none" stroke="#151838" stroke-width="3.6" stroke-linecap="round" opacity="0.55"/>`,
  );

  // ---- MOUNTAIN GOAT on summit ----
  s.add(
    `<ellipse cx="306" cy="498" rx="46" ry="8" fill="#1c2048" opacity="0.45"/>`,
    mountainGoat(308, 497, 0.86, -1, "#e8556a", "#fff2d8"),
  );
  // tiny snow sparkles drifting
  s.add(dust(19802, 30, [40, 360], [560, 520], 120, ["#ffffff", "#ffe6f0", "#fff2c0"], { rMax: 2.8, sparkle: 0.34, oMin: 0.3, oMax: 0.9 }));
  // foreground snow bank bottom
  s.add(
    ridge([[0, 760], [100, 736], [220, 760], [350, 734], [480, 758], [600, 740]], s.lin([[0, "#e8dcf4"], [0.5, "#c8bce4"], [1, "#7a6ca8"]]), 820),
    `<path d="M0 760 C100 736 220 760 350 734 C480 758 600 740 600 740" fill="none" stroke="#fff6fb" stroke-width="5" opacity="0.7"/>`,
  );
  s.vignette(0.28, "#16143a");
}

export function card199(s: Scene): void {
  const bg = s.lin([
    [0, "#1e1e4e"],
    [0.25, "#4a3468"],
    [0.46, "#a04e6a"],
    [0.62, "#e8825a"],
    [0.74, "#ffc070"],
    [1, "#2a2e44"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(19901, 46, [0, 0, 600, 230], ["#fff2d8", "#ffe6a8", "#cfe0ff"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6 }));
  s.add(s.halo(408, 388, 230, "#ffd88a", 0.7, 0.34));
  const sunG = s.radAt([[0, "#fffbe0"], [0.6, "#ffd166"], [1, "#ff8a4a", 0.2]], 408, 388, 60);
  s.add(`<circle cx="408" cy="388" r="46" fill="${sunG}"/>`);
  s.add(
    cloud(130, 300, 200, "#d87a8a", 0.5),
    cloud(460, 250, 210, "#c96a8a", 0.45),
    cloud(280, 350, 240, "#ffb88a", 0.55),
    cloud(520, 372, 160, "#ffd8a0", 0.55),
  );
  // far forest ridge
  s.add(ridge([[0, 440], [90, 410], [200, 432], [300, 404], [420, 426], [520, 406], [600, 424]], "#3a2e5e", 640));
  for (let i = 0; i < 16; i++) {
    const px = 10 + i * 38 + (i % 3) * 6;
    s.add(pine(px, 470, 54 + (i % 4) * 12, "#2e2852", 0.9));
  }
  // banks
  s.add(
    ridge([[0, 500], [120, 482], [240, 496], [360, 478], [490, 496], [600, 478]], s.lin([[0, "#2a2a44"], [1, "#3c3452"]]), 620),
  );
  // tall framing pines (left & right)
  const rp = rng(19902);
  for (const [px, py, ph, col] of [
    [28, 600, 330, "#17283a"],
    [92, 588, 260, "#1e3344"],
    [152, 560, 190, "#243c48"],
    [576, 604, 330, "#17283a"],
    [520, 588, 250, "#1e3344"],
    [470, 560, 180, "#243c48"],
  ] as const) {
    s.add(s.halo(px + (px < 300 ? 18 : -18), py - ph * 0.45, ph * 0.42, "#ff9a5a", 0.16, 0.45));
    s.add(pine(px, py, ph, col, 1));
  }
  // warm rim on some pine layers
  s.add(
    pine(20, 600, 280, "#223a3c", 0.55),
    pine(584, 600, 280, "#223a3c", 0.55),
  );

  // ---- POND / RIVER ----
  const pond = s.lin([
    [0, "#ffb86a"],
    [0.22, "#d87a6a"],
    [0.48, "#6a4a78"],
    [0.76, "#2c3a5e"],
    [1, "#141c36"],
  ]);
  s.add(
    waveBand(512, 5, 220, pond, 0.6, 820),
    // sun reflection streaks
    `<ellipse cx="408" cy="560" rx="46" ry="8" fill="#ffe9a0" opacity="0.55"/>`,
    `<ellipse cx="404" cy="590" rx="34" ry="6" fill="#ffe9a0" opacity="0.45"/>`,
    `<ellipse cx="410" cy="622" rx="42" ry="6" fill="#ffd88a" opacity="0.38"/>`,
    `<ellipse cx="402" cy="662" rx="30" ry="5" fill="#ffd88a" opacity="0.3"/>`,
    `<ellipse cx="408" cy="704" rx="38" ry="6" fill="#ffcf7a" opacity="0.24"/>`,
  );
  // distant tree reflection silhouettes
  s.add(
    `<g opacity="0.3" transform="translate(0 1030) scale(1 -1)">` +
      pine(92, 588, 220, "#1a1c34") +
      pine(28, 600, 250, "#1a1c34") +
      pine(576, 604, 250, "#1a1c34") +
      pine(520, 588, 210, "#1a1c34") +
      `</g>`,
  );

  // ---- LODGE (right, behind dam) ----
  s.add(s.halo(444, 540, 130, "#ffb347", 0.55, 0.34));
  s.add(
    // dome of woven branches
    `<ellipse cx="444" cy="560" rx="82" ry="14" fill="#161a2c" opacity="0.5"/>`,
    `<path d="M364 560 C362 514 398 486 444 486 C490 486 526 514 524 560 Z" fill="#4a3528"/>`,
    `<path d="M372 552 C388 524 412 510 444 506 C476 510 500 524 516 552" fill="none" stroke="#7a5a3a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M388 536 C402 514 422 500 444 496 C466 500 486 514 500 536 M380 560 C390 532 410 514 430 504 M508 560 C498 532 478 514 458 504" fill="none" stroke="#8a6642" stroke-width="4.4" stroke-linecap="round" opacity="0.85"/>`,
    // sticks poking out
    `<path d="M398 496 L388 476 M444 486 L446 464 M490 496 L502 478 M414 498 L410 480 M474 494 L478 474" stroke="#5a4028" stroke-width="5" stroke-linecap="round"/>`,
    // chimney twigs & smoke
    `<path d="M478 480 L486 446 L502 450 L496 482 Z" fill="#3a2a20"/>`,
    `<path d="M494 440 C488 422 506 412 500 392 C496 378 510 368 506 350" fill="none" stroke="#d8c8d8" stroke-width="9" stroke-linecap="round" opacity="0.4" filter="${s.blur(3)}"/>`,
    // glowing door arch & round window
    `<path d="M414 560 C414 532 432 520 444 520 C456 520 474 532 474 560 Z" fill="#2a1c16"/>`,
    `<path d="M420 560 C420 538 434 528 444 528 C454 528 468 538 468 560 Z" fill="#ffcf5a"/>`,
    `<path d="M428 560 C428 546 436 538 444 538 C452 538 460 546 460 560 Z" fill="#fff2b0"/>`,
    `<path d="M432 560 L432 548 M444 538 L444 560 M456 560 L456 548" stroke="#a8682a" stroke-width="8" opacity="0.65"/>`,
    `<circle cx="444" cy="510" r="10" fill="#ffe08a"/><circle cx="444" cy="510" r="10" fill="none" stroke="#7a4a22" stroke-width="3.4"/>`,
    `<path d="M444 500 L444 520 M434 510 L454 510" stroke="#7a4a22" stroke-width="2.6"/>`,
  );

  // ---- LOG DAM across the water ----
  const damRand = rng(19903);
  s.add(
    `<path d="M96 576 C170 560 430 558 512 576 L516 610 C420 596 180 598 92 610 Z" fill="#3a2a22"/>`,
  );
  for (let row = 0; row < 3; row++) {
    const y = 566 + row * 16;
    const x0 = 104 + row * 10;
    const x1 = 508 - row * 10;
    for (let x = x0; x < x1 - 46; x += 58) {
      const lw = 50 + damRand() * 18;
      const col = ["#8a5a34", "#7a4c2a", "#96643c"][(row + Math.floor(x / 58)) % 3];
      s.add(
        `<rect x="${f(x)}" y="${f(y)}" width="${f(lw)}" height="15" rx="7" fill="${col}"/>`,
        `<path d="M${f(x + 5)} ${f(y + 4)} L${f(x + lw - 6)} ${f(y + 4)}" stroke="#d8a468" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>`,
        `<circle cx="${f(x + lw - 3)}" cy="${f(y + 7.5)}" r="6.4" fill="#d8b078"/><circle cx="${f(x + lw - 3)}" cy="${f(y + 7.5)}" r="2.8" fill="#8a5a34"/>`,
      );
    }
  }
  // mud pats & stones on the dam
  s.add(
    `<ellipse cx="300" cy="570" rx="34" ry="10" fill="#5a4028"/><ellipse cx="290" cy="567" rx="14" ry="4" fill="#7a5a3a" opacity="0.7"/>`,
    `<ellipse cx="460" cy="598" rx="42" ry="12" fill="#3a3038"/><ellipse cx="452" cy="594" rx="24" ry="6" fill="#5a5260" opacity="0.7"/>`,
    `<ellipse cx="150" cy="604" rx="38" ry="11" fill="#3a3038"/><ellipse cx="158" cy="600" rx="20" ry="5" fill="#5a5260" opacity="0.65"/>`,
  );
  // spillway waterfall with glow
  const spill = s.lin([[0, "#fffbe8"], [0.5, "#ffe0a8"], [1, "#9fd8e8"]]);
  s.add(
    `<path d="M306 588 C298 620 306 652 298 690 L362 690 C354 652 360 620 350 588 Z" fill="${spill}" opacity="0.9"/>`,
    `<path d="M318 590 C314 624 318 656 314 686 M334 590 C336 624 332 656 336 686 M344 590 C348 620 346 652 350 684" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    `<ellipse cx="330" cy="694" rx="76" ry="18" fill="#e8fbff" opacity="0.55"/>`,
    `<ellipse cx="306" cy="712" rx="44" ry="11" fill="#ffffff" opacity="0.45"/>`,
    `<ellipse cx="360" cy="720" rx="40" ry="10" fill="#ffffff" opacity="0.4"/>`,
    `<ellipse cx="330" cy="742" rx="70" ry="14" fill="none" stroke="#d4f4ff" stroke-width="3.4" opacity="0.4"/>`,
    `<ellipse cx="330" cy="776" rx="96" ry="16" fill="none" stroke="#bfe8f8" stroke-width="3" opacity="0.3"/>`,
  );

  // ---- BEAVER on the dam ----
  s.add(
    beaver(214, 570, 0.88, 1),
  );
  // warm rim light on beaver
  s.add(`<path d="M206 486 C228 476 250 494 254 520" fill="none" stroke="#ffc27a" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`);

  // lodge glow reflection in water
  s.add(
    `<ellipse cx="444" cy="640" rx="26" ry="6" fill="#ffcf5a" opacity="0.3"/>`,
    `<ellipse cx="444" cy="676" rx="20" ry="5" fill="#ffcf5a" opacity="0.22"/>`,
    `<ellipse cx="444" cy="710" rx="28" ry="5" fill="#ffcf5a" opacity="0.16"/>`,
  );

  // lily pads
  for (const [lx, ly, lr] of [
    [96, 716, 30],
    [150, 748, 24],
    [514, 706, 28],
    [470, 760, 34],
    [300, 772, 22],
    [398, 690, 20],
  ] as const) {
    s.add(
      `<ellipse cx="${lx}" cy="${ly}" rx="${lr}" ry="${f(lr * 0.36)}" fill="#2f6a58"/>` +
        `<path d="M${lx} ${ly} L${f(lx + lr * 0.9)} ${f(ly - lr * 0.12)}" stroke="#0e2a2c" stroke-width="3"/>` +
        `<ellipse cx="${f(lx - lr * 0.2)}" cy="${f(ly - lr * 0.08)}" rx="${f(lr * 0.5)}" ry="${f(lr * 0.14)}" fill="#5aa884" opacity="0.5"/>`,
    );
  }
  s.add(
    flowerHead(116, 702, 13, "#ffd6e8", "#ffe066", 8, 10),
    flowerHead(496, 692, 12, "#fff0f6", "#ffd166", 8, 30),
    flowerHead(486, 684, 7, "#ffd6e8", "#ffe066", 8, 0),
  );
  // cattails & reeds foreground
  const cats = (x: number, base: number, n: number, col: string, seed: number) => {
    const r = rng(seed);
    let out = "";
    for (let i = 0; i < n; i++) {
      const bx = x + (r() - 0.5) * 70;
      const h = 110 + r() * 130;
      const lean = (r() - 0.5) * 44;
      const topX = bx + lean;
      const topY = base - h;
      out += `<path d="M${f(bx)} ${f(base)} Q${f(bx + lean * 0.3)} ${f(base - h * 0.5)} ${f(topX)} ${f(topY)}" fill="none" stroke="${col}" stroke-width="4.4" stroke-linecap="round"/>`;
      out += `<rect x="${f(topX - 5.4)}" y="${f(topY - 8)}" width="11" height="${f(30 + r() * 14)}" rx="5.5" fill="#5a3420" transform="rotate(${f(lean * 0.12)} ${f(topX)} ${f(topY)})"/>`;
    }
    return out;
  };
  s.add(
    cats(56, 806, 7, "#1c3a34", 19904),
    cats(548, 806, 7, "#1c3a34", 19905),
    `<path d="M20 806 C34 742 24 700 44 654 M88 806 C78 752 96 720 82 680 M560 806 C574 746 556 704 574 660 M500 806 C514 760 496 730 510 696" fill="none" stroke="#245248" stroke-width="8" stroke-linecap="round"/>`,
    grassTuft(140, 808, 46, "#16302e", rp),
    grassTuft(430, 808, 42, "#16302e", rp),
  );
  // fireflies & lantern glints
  s.add(dust(19906, 36, [60, 640], [540, 470], 90, ["#ffe08a", "#ffd166", "#fff2b8"], { rMax: 3.2, sparkle: 0.34, oMin: 0.35, oMax: 0.95 }));
  s.add(dust(19907, 16, [70, 660], [530, 560], 60, ["#ffe08a", "#ffb347"], { rMax: 2.6, sparkle: 0.2, oMin: 0.3, oMax: 0.8 }));
  s.vignette(0.36, "#120c24");
}

export function card200(s: Scene): void {
  const bg = s.lin([
    [0, "#f6d27a"],
    [0.24, "#ffc05a"],
    [0.44, "#f8964a"],
    [0.58, "#e86a4a"],
    [0.74, "#c98a4a"],
    [1, "#5a4a26"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(432, 292, 330, "#fff2b0", 0.8, 0.36));
  // sun rays
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.2;
    const r1 = 96;
    const r2 = 260 + (i % 3) * 60;
    s.add(
      `<path d="M${f(432 + Math.cos(a - 0.05) * r1)} ${f(292 + Math.sin(a - 0.05) * r1)} L${f(432 + Math.cos(a) * r2)} ${f(292 + Math.sin(a) * r2)} L${f(432 + Math.cos(a + 0.05) * r1)} ${f(292 + Math.sin(a + 0.05) * r1)} Z" fill="#fff4b8" opacity="0.22"/>`,
    );
  }
  const sunG = s.radAt([[0, "#fffce8"], [0.5, "#ffe680"], [1, "#ffa63c"]], 432, 292, 82);
  s.add(`<circle cx="432" cy="292" r="78" fill="${sunG}"/>`, `<circle cx="432" cy="292" r="96" fill="#fff4b8" opacity="0.22"/>`);
  s.add(
    cloud(120, 230, 220, "#ffe8c0", 0.6),
    cloud(300, 180, 200, "#fff0d0", 0.5),
    cloud(520, 250, 180, "#ffd8a0", 0.55),
    cloud(180, 330, 240, "#ffd09a", 0.5),
    cloud(480, 352, 200, "#ffc488", 0.5),
    cloud(60, 150, 170, "#ffe0b0", 0.45),
  );
  s.add(gull(110, 170, 1.0, "#7a4a2a", 0.65, 2.6), gull(150, 152, 0.74, "#7a4a2a", 0.55, 2.6));

  // distant autumn tree line
  s.add(ridge([[0, 470], [100, 446], [230, 462], [350, 438], [470, 460], [600, 444]], "#a8643a", 820, { opacity: 0.85 }));
  const treeCols = [
    ["#7a3a22", "#b8582a", "#e08a3a"],
    ["#8a4226", "#d87a2e", "#f4a63a"],
    ["#5f3e22", "#a8642e", "#d89a44"],
    ["#93402a", "#c95a2e", "#f08a3a"],
  ];
  for (const [tx, ty, th, tr, ci] of [
    [52, 486, 60, 42, 0],
    [124, 480, 52, 36, 1],
    [190, 486, 46, 32, 2],
    [486, 484, 56, 40, 3],
    [556, 482, 50, 36, 1],
    [420, 490, 42, 30, 0],
  ] as const) {
    const [trunk, can, light] = treeCols[ci];
    s.add(roundTree(tx, ty, th, tr, trunk, can, light, "#ffe08a"));
  }
  // rolling meadow layers
  s.add(
    ridge([[0, 510], [120, 492], [250, 510], [380, 490], [500, 510], [600, 496]], s.lin([[0, "#d8a84a"], [0.5, "#b8863a"], [1, "#8a6428"]]), 820),
    ridge([[0, 566], [140, 540], [290, 562], [430, 536], [600, 558]], s.lin([[0, "#b88a3a"], [0.5, "#9a7a34"], [1, "#5f5222"]]), 820),
    ridge([[0, 656], [150, 620], [310, 648], [460, 616], [600, 646]], s.lin([[0, "#8f7a30"], [0.45, "#6f6628"], [1, "#3c3a1a"]]), 820),
    ridge([[0, 744], [160, 712], [330, 740], [480, 708], [600, 734]], s.lin([[0, "#646224"], [1, "#252814"]]), 820),
  );
  // winding path of light / mist in meadow
  s.add(
    `<path d="M40 640 C140 600 230 590 310 566 C380 544 430 520 470 500 C430 532 370 562 300 592 C210 630 130 650 40 640 Z" fill="#ffe9a0" opacity="0.35"/>`,
  );

  // wildflower field
  const fr = rng(20001);
  let flowers = "";
  for (let i = 0; i < 10; i++) {
    const fx = 14 + fr() * 572;
    const fy = 606 + fr() * 190;
    const fh = 40 + fr() * 92;
    const kind = i % 4;
    if (kind === 0) flowers += wildflower(fx, fy, fh, 9 + fr() * 7, "#ffd166", "#b85a1a", "#6a6a2a", 6, (fr() - 0.5) * 18, 8);
    else if (kind === 1) flowers += wildflower(fx, fy, fh * 0.8, 8 + fr() * 5, "#b88ae0", "#ffe066", "#5f6a2a", 6, (fr() - 0.5) * 14);
    else if (kind === 2) flowers += flowerHead(fx, fy, 10 + fr() * 6, i % 3 === 0 ? "#ff9a4a" : "#ffd166", "#7a3a1a", 6, fr() * 60);
    else flowers += grassTuft(fx, fy, 26 + fr() * 34, i % 2 === 0 ? "#7a6a24" : "#5a5220", fr);
  }
  s.add(flowers);
  // goldenrod spikes in foreground
  for (const [gx, gy, gh, lean] of [
    [72, 800, 170, -14],
    [110, 806, 130, 10],
    [520, 802, 180, 16],
    [560, 806, 140, -8],
    [468, 808, 120, 6],
  ] as const) {
    let spike = `<path d="M${gx} ${gy} Q${gx + lean * 0.4} ${gy - gh * 0.5} ${gx + lean} ${gy - gh}" fill="none" stroke="#4f5a20" stroke-width="6" stroke-linecap="round"/>`;
    for (let j = 0; j < 5; j++) {
      const t = j / 6;
      const bx = gx + lean * t + (j % 2 === 0 ? -7 : 7);
      const by = gy - gh * (0.42 + t * 0.54);
      spike += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(8 - t * 3)}" fill="${j % 2 === 0 ? "#ffd84a" : "#ffe98a"}"/>`;
    }
    s.add(spike);
  }

  // ---- MONARCH STREAM ----
  const swarmCurve = (t: number): Pt => {
    const p0: Pt = [86, 700];
    const p1: Pt = [130, 420];
    const p2: Pt = [430, 500];
    const p3: Pt = [432, 300];
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ];
  };
  const rand = rng(20002);
  const swarm: Array<[number, number, number, number, number]> = [];
  for (let i = 0; i < 26; i++) {
    const t = Math.pow(rand(), 0.9);
    const [cx, cy] = swarmCurve(t);
    const spread = 44 + 84 * Math.sin(t * Math.PI);
    const ox = (rand() - 0.5) * 2 * spread;
    const oy = (rand() - 0.5) * 2 * spread * 0.85;
    const siz = 0.14 + t * 0.24 + rand() * 0.1;
    swarm.push([cx + ox, cy + oy, siz, rand() * 360, 0.55 + rand() * 0.45]);
  }
  swarm.sort((a, b) => a[2] - b[2]);
  for (const [bx, by, bs, br, bo] of swarm) {
    if (bs > 0.33) {
      const pal: Array<[string, string, string]> = [["#ff8c1a", "#22161a", "#ffc04d"], ["#ff7a1a", "#2a1814", "#ffb03a"], ["#ffa02a", "#2a1814", "#ffe08a"]];
      const [col, dark, hi] = pal[Math.floor(rand() * pal.length) % pal.length];
      s.add(monarch(bx, by, bs, br, bo, col, dark, hi));
    } else {
      const w = 0.45 + 0.55 * bo;
      const col = rand() < 0.5 ? "#ff9224" : "#ffb03a";
      s.add(
        `<g transform="translate(${f(bx)} ${f(by)}) rotate(${f(br)}) scale(${f(bs * (1.1 + rand() * 0.4))})">` +
          `<g transform="scale(${f(0.45 + 0.55 * w)} 1)">` +
          `<path d="M0 -4 C-22 -34 -56 -36 -60 -14 C-62 4 -34 10 -4 4 Z M-4 5 C-28 8 -44 22 -36 36 C-26 44 -6 30 0 14 Z" fill="${col}" stroke="#2a1812" stroke-width="7"/>` +
          `<path d="M0 -4 C22 -34 56 -36 60 -14 C62 4 34 10 4 4 Z M4 5 C28 8 44 22 36 36 C26 44 6 30 0 14 Z" fill="${col}" stroke="#2a1812" stroke-width="7"/>` +
          `</g>` +
          `<ellipse cx="0" cy="2" rx="5" ry="15" fill="#22161a"/>` +
          `</g>`,
      );
    }
  }
  // hero monarch perched on foreground goldenrod
  s.add(
    s.halo(444, 612, 96, "#fff0b0", 0.45, 0.4),
    `<path d="M462 700 C458 660 452 626 444 600" fill="none" stroke="#4f5a20" stroke-width="7" stroke-linecap="round"/>`,
    leaf(458, 660, 54, -150, "#5f6a24", "#a8b050"),
    leaf(456, 640, 46, -30, "#6f7a2a", "#a8b050"),
    monarch(444, 606, 1.12, 16, 1, "#ff8c1a", "#22161a", "#ffc04d"),
  );
  // a near monarch flying at left
  s.add(monarch(128, 356, 0.78, -22, 0.86, "#ff8a1a", "#241814", "#ffb84a"));
  // floating seeds & sparkles
  s.add(dust(20003, 40, [60, 420], [470, 280], 190, ["#fff6d0", "#ffe08a", "#ffffff"], { rMax: 3, sparkle: 0.36, oMin: 0.3, oMax: 0.9 }));
  s.add(scatter(20004, 30, [0, 360, 600, 800], ["#ffe9a0", "#fff6d0", "#ffd166"], 1.4, 3.2, 0.25, 0.75));
  s.vignette(0.26, "#4a2410");
}

export function card201(s: Scene): void {
  const bg = s.lin([
    [0, "#141232"],
    [0.24, "#2c2456"],
    [0.46, "#4a3a72"],
    [0.62, "#7a5e80"],
    [0.72, "#a08a70"],
    [0.8, "#8a8a5a"],
    [1, "#2a3222"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // distant sheet lightning glow
  s.add(s.halo(150, 310, 240, "#cfd8ff", 0.45, 0.4));
  // supercell cloud mass
  const cloudDark = "#241f44";
  const cloudMid = "#3a3260";
  const cloudLight = "#6a5e8e";
  s.add(
    cloud(70, 150, 280, cloudMid, 0.95),
    cloud(290, 120, 340, cloudDark, 0.95),
    cloud(520, 160, 300, cloudMid, 0.95),
    cloud(160, 210, 320, cloudDark, 0.98),
    cloud(430, 220, 330, cloudDark, 0.98),
    cloud(300, 258, 520, cloudDark, 0.98),
    cloud(80, 282, 260, cloudMid, 0.96),
    cloud(530, 286, 260, cloudMid, 0.96),
  );
  // cloud texture arcs
  s.add(
    `<path d="M40 230 C120 190 200 210 260 250 M340 240 C420 200 500 216 566 252 M180 160 C250 130 330 140 390 168" fill="none" stroke="${cloudLight}" stroke-width="10" stroke-linecap="round" opacity="0.4"/>`,
    `<path d="M70 270 C160 244 230 252 300 280 C370 254 460 246 540 272" fill="none" stroke="#8a7ab0" stroke-width="7" stroke-linecap="round" opacity="0.45"/>`,
  );
  // lower shelf cloud
  s.add(
    `<path d="M-10 310 C80 280 160 300 230 322 C300 300 380 296 450 318 C510 300 570 302 610 314 L610 372 C540 352 470 366 400 374 C330 358 260 362 190 374 C120 356 60 358 -10 372 Z" fill="#1c1938"/>`,
    `<path d="M-10 314 C80 286 160 304 230 326 C300 304 380 300 450 322 C510 304 570 306 610 318" fill="none" stroke="#7a6c9c" stroke-width="7" opacity="0.55"/>`,
  );
  // wall cloud + funnel
  s.add(
    `<ellipse cx="356" cy="356" rx="128" ry="40" fill="#161430"/>`,
    `<ellipse cx="350" cy="342" rx="100" ry="26" fill="#282448"/>`,
    `<path d="M316 356 C334 390 322 432 330 474 C334 506 326 536 314 568 L346 568 C354 536 360 508 358 478 C360 436 382 394 380 356 Z" fill="${s.linAt([[0, "#2a2548"], [0.5, "#3f3862"], [1, "#5a5474"]], 320, 356, 380, 568)}"/>`,
    `<path d="M326 362 C340 396 330 436 338 478 C342 508 336 536 326 564" fill="none" stroke="#8a7eac" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M368 362 C372 396 352 436 356 478 C358 506 352 534 344 562" fill="none" stroke="#1e1a38" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    // debris swirl at funnel base
    `<ellipse cx="330" cy="566" rx="46" ry="12" fill="#4a4458" opacity="0.6"/>`,
    `<path d="M262 562 C290 552 320 572 350 560 M272 574 C300 564 326 582 358 568 M284 548 C304 542 322 552 346 546" fill="none" stroke="#8a86a0" stroke-width="3.6" stroke-linecap="round" opacity="0.55"/>`,
    dust(20101, 14, [336, 560], [386, 500], 22, ["#6a6478", "#8a84a0", "#4a4460"], { rMax: 3.4, sparkle: 0, oMin: 0.4, oMax: 0.85 }),
  );
  // second smaller lowering at left
  s.add(
    `<ellipse cx="150" cy="352" rx="80" ry="26" fill="#1a1836"/>`,
    `<path d="M116 352 C130 388 124 422 132 460 L154 460 C150 422 164 388 180 352 Z" fill="#2a2548" opacity="0.85"/>`,
  );
  // ---- LIGHTNING ----
  const glowF = s.glow(7, 3, 220);
  s.add(
    `<g filter="${glowF}">` +
      `<path d="M172 352 L156 400 L174 414 L142 470 L162 486 L118 556 L134 570 L108 640" fill="none" stroke="#f4f2ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M156 400 L128 426 L140 438 L120 470 M142 470 L170 494 L156 508 L178 534 M118 556 L92 576 L100 588" fill="none" stroke="#e0e0ff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>` +
      `</g>` +
      `<path d="M172 352 L156 400 L174 414 L142 470 L162 486 L118 556 L134 570 L108 640" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  );
  s.add(s.halo(110, 640, 90, "#e8e8ff", 0.5, 0.35));
  // rain curtains
  const rr = rng(20102);
  let rain = "";
  for (let i = 0; i < 54; i++) {
    const rx = 380 + rr() * 240;
    const ry = 330 + rr() * 250;
    const rl = 34 + rr() * 46;
    rain += `<path d="M${f(rx)} ${f(ry)} l${f(-rl * 0.28)} ${f(rl)}" stroke="#b8c4e8" stroke-width="2.4" stroke-linecap="round" opacity="${f(0.18 + rr() * 0.3)}"/>`;
  }
  s.add(rain);
  // rainbow-y greenish horizon light
  s.add(
    `<ellipse cx="420" cy="560" rx="220" ry="30" fill="#ffe0a0" opacity="0.3"/>`,
    `<ellipse cx="250" cy="566" rx="200" ry="24" fill="#d8e8a0" opacity="0.25"/>`,
  );

  // ---- PRAIRIE ----
  s.add(
    ridge([[0, 576], [100, 560], [220, 574], [340, 558], [460, 574], [600, 556]], s.lin([[0, "#6a7244"], [1, "#3f4a30"]]), 820),
    ridge([[0, 626], [130, 600], [270, 620], [420, 596], [600, 618]], s.lin([[0, "#596a3a"], [0.5, "#3f522c"], [1, "#232f1e"]]), 820),
    ridge([[0, 724], [150, 686], [300, 712], [460, 680], [600, 704]], s.lin([[0, "#4a5a30"], [0.45, "#333f22"], [1, "#151c12"]]), 820),
    ridge([[0, 786], [180, 756], [360, 780], [520, 750], [600, 768]], s.lin([[0, "#35461f"], [1, "#0e140c"]]), 820),
  );
  // dirt road
  s.add(
    `<path d="M104 820 L352 568 L386 568 L520 820 Z" fill="${s.linAt([[0, "#b89a6a"], [0.45, "#8f7650"], [1, "#4f4030"]], 300, 568, 300, 820)}"/>`,
    `<path d="M352 568 L386 568 L470 760 L160 760 Z" fill="#c9aa78" opacity="0.35"/>`,
    `<path d="M348 572 L300 660 M310 700 L250 800" stroke="#f4e0a8" stroke-width="5" stroke-linecap="round" stroke-dasharray="22 26" opacity="0.55"/>`,
    `<path d="M388 572 L438 660 M428 700 L486 800" stroke="#4a3a28" stroke-width="4" stroke-linecap="round" opacity="0.4"/>`,
  );
  // fence posts along road left
  const fence = (x0: number, y0: number, x1: number, y1: number, n: number) => {
    let out = "";
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const px = x0 + (x1 - x0) * t;
      const py = y0 + (y1 - y0) * t;
      const h = 26 + 26 * (1 - t);
      out += `<rect x="${f(px - 3)}" y="${f(py - h)}" width="6" height="${f(h)}" rx="2" fill="#2a221c" transform="rotate(${f(4 - i)} ${f(px)} ${f(py)})"/>`;
    }
    return out;
  };
  s.add(fence(62, 700, 250, 562, 6), fence(548, 690, 392, 562, 5));
  // wind-bent grass tufts
  const gr = rng(20103);
  let grass = "";
  for (let i = 0; i < 34; i++) {
    const gx = gr() * 620 - 10;
    const gy = 600 + gr() * 210;
    if (gx > 120 + (gy - 560) * 0.5 && gx < 470 - (gy - 560) * 0.3) continue;
    grass += grassTuft(gx, gy, 18 + gr() * 28, i % 3 === 0 ? "#6a7a3a" : i % 3 === 1 ? "#3e4f28" : "#8a8a4a", gr);
  }
  s.add(grass);
  // swirling wind strokes
  s.add(
    `<path d="M-10 640 C90 620 170 648 250 628" fill="none" stroke="#d8e0b0" stroke-width="5" stroke-linecap="round" opacity="0.35"/>`,
    `<path d="M360 612 C440 590 520 618 610 596" fill="none" stroke="#d8e0b0" stroke-width="5" stroke-linecap="round" opacity="0.35"/>`,
    `<path d="M20 700 C110 676 180 700 260 684" fill="none" stroke="#c8d4a0" stroke-width="4" stroke-linecap="round" opacity="0.3"/>`,
  );

  // ---- STORM-CHASING TRUCK ----
  s.add(s.halo(340, 712, 150, "#fff0b0", 0.28, 0.38));
  s.add(stormTruck(300, 732, 1.02, 1));
  // speed / dust lines behind truck
  s.add(
    `<path d="M92 752 C150 744 196 748 238 742" fill="none" stroke="#e0d0b0" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
    `<path d="M110 770 C160 762 200 766 236 760" fill="none" stroke="#c8b898" stroke-width="3.4" stroke-linecap="round" opacity="0.35"/>`,
    `<path d="M586 720 L612 716 M590 736 L618 734" stroke="#fff0b0" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
  );
  // foreground grass silhouettes
  s.add(
    `<g opacity="0.95">` +
      grassTuft(30, 800, 82, "#121a10", rng(20104)) +
      grassTuft(96, 804, 66, "#16200f", rng(20105)) +
      grassTuft(574, 800, 84, "#121a10", rng(20106)) +
      grassTuft(522, 806, 60, "#16200f", rng(20107)) +
      `</g>`,
  );
  s.add(scatter(20108, 26, [40, 420, 580, 620], ["#d8e0b0", "#aab890", "#f0e6c0"], 1.2, 3, 0.2, 0.6));
  s.vignette(0.4, "#080818");
}

export function card202(s: Scene): void {
  const bg = s.lin([
    [0, "#8fe8e4"],
    [0.16, "#4cc4d4"],
    [0.44, "#1a8eb8"],
    [0.72, "#0e5e8e"],
    [1, "#072f5a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(
    waveBand(24, 7, 110, "#d4fbf8", 0.4, 76, { opacity: 0.6 }),
    waveBand(42, 5, 86, "#b4f2f4", 1.6, 90, { opacity: 0.35 }),
  );
  s.add(s.halo(300, -8, 310, "#fffbe0", 0.7, 0.36));
  // caustic light rays
  s.add(
    lightShaft(s, [[100, 0], [190, 0], [120, 560], [-30, 520]], "#e8fdff", 0.3, 14),
    lightShaft(s, [[240, 0], [330, 0], [300, 640], [160, 640]], "#fff6c8", 0.26, 14),
    lightShaft(s, [[400, 0], [470, 0], [580, 560], [450, 600]], "#d8fbff", 0.24, 14),
  );
  // distant reef / rocks
  s.add(
    ridge([[0, 660], [90, 620], [200, 650], [310, 616], [430, 648], [530, 618], [600, 640]], "#0c4f7a", 820, { opacity: 0.85 }),
    ridge([[0, 716], [140, 688], [280, 710], [420, 684], [600, 708]], s.lin([[0, "#e4d6ae"], [0.45, "#b8a888"], [1, "#5a6e7a"]]), 820),
    ridge([[0, 784], [160, 764], [320, 788], [470, 762], [600, 780]], s.lin([[0, "#7a8a94"], [1, "#183a56"]]), 820),
  );
  // sand ripples
  s.add(
    `<path d="M40 742 C120 730 200 746 290 736 M330 756 C420 742 500 758 580 746 M80 772 C170 762 240 776 320 768" fill="none" stroke="#fff2c8" stroke-width="3.4" stroke-linecap="round" opacity="0.3"/>`,
  );

  // ---- background mature reef framing ----
  s.add(
    coralBrain(44, 728, 46, "#b06ad0", "#e6b8f8"),
    coralTree(36, 770, 1.02, "#f26a7a", "#ffe0e4", 1),
    seaFan(86, 780, 0.9, "#ff9f1c", "#ffe6b0", 1),
    coralBrain(566, 714, 50, "#e85a8a", "#ffc4d8"),
    coralTree(572, 772, 1.08, "#ff8a3a", "#fff0c8", -1),
    seaFan(524, 782, 0.9, "#8a6ae0", "#e4d4ff", -1),
    `<path d="M600 800 C586 740 600 700 588 664 M610 800 C610 752 600 720 612 690" fill="none" stroke="#1f8a6a" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M0 800 C10 744 0 706 12 672" fill="none" stroke="#1f8a6a" stroke-width="12" stroke-linecap="round"/>`,
  );

  // ---- CORAL TREES (vertical nursery racks) right ----
  s.add(s.halo(486, 560, 150, "#a8f0ff", 0.2, 0.42));
  s.add(
    `<rect x="480" y="500" width="10" height="210" rx="4" fill="#d8d2c4"/><rect x="478" y="496" width="14" height="10" rx="3" fill="#8f98a4"/>`,
    `<rect x="424" y="536" width="124" height="8" rx="4" fill="#e4ded0"/>`,
    `<rect x="434" y="592" width="104" height="8" rx="4" fill="#e4ded0"/>`,
    `<rect x="444" y="644" width="84" height="8" rx="4" fill="#e4ded0"/>`,
    // hanging coral fragments
    coralFrag(440, 538, 0.82, "#ff7a8a", "#ffe0e0", 0),
    coralFrag(468, 538, 0.72, "#ffb03a", "#fff0c0", 1),
    coralFrag(522, 538, 0.82, "#b06ad0", "#f0c8ff", 2),
    coralFrag(452, 594, 0.76, "#f4b63a", "#fff4c8", 3),
    coralFrag(486, 594, 0.8, "#48c8b0", "#c8fff0", 0),
    coralFrag(516, 594, 0.72, "#ff8a4a", "#ffe0c0", 1),
    coralFrag(460, 646, 0.72, "#e8558a", "#ffd0e0", 2),
    coralFrag(496, 646, 0.74, "#8a6ae0", "#e0d0ff", 0),
    `<path d="M462 700 L462 706 M488 700 L488 706 M514 700 L514 706" stroke="#9a9488" stroke-width="6" stroke-linecap="round"/>`,
  );

  // ---- NURSERY TABLES (A-frames) ----
  // table 1: left-mid, big
  s.add(
    `<ellipse cx="196" cy="690" rx="150" ry="22" fill="#062a4a" opacity="0.4"/>`,
    // back legs
    `<path d="M104 548 L86 690 M292 548 L310 690" stroke="#b8b4a8" stroke-width="12" stroke-linecap="round"/>`,
    // lower shelf
    `<rect x="84" y="628" width="226" height="11" rx="5" fill="#c8c4b8"/><rect x="84" y="626" width="226" height="4" rx="2" fill="#f4f0e4" opacity="0.6"/>`,
    // top bar
    `<rect x="64" y="544" width="270" height="14" rx="7" fill="#e4e0d2"/>`,
    `<rect x="64" y="544" width="270" height="5" rx="2.5" fill="#ffffff" opacity="0.65"/>`,
    // front legs
    `<path d="M88 556 L62 700 M306 556 L336 700" stroke="#e8e4d8" stroke-width="13" stroke-linecap="round"/>`,
    `<path d="M78 628 L318 628" stroke="#8f949c" stroke-width="4" opacity="0.4"/>`,
    // corals on top bar
    coralFrag(88, 544, 1.0, "#ff7a8a", "#ffe4e4", 0),
    coralFrag(126, 544, 0.9, "#f4b63a", "#fff4c8", 1),
    coralFrag(164, 544, 1.05, "#b06ad0", "#f0c8ff", 2),
    coralFrag(202, 544, 0.95, "#48c8b0", "#d0fff4", 3),
    coralFrag(240, 544, 1.0, "#ff9a4a", "#ffe8cc", 0),
    coralFrag(278, 544, 0.9, "#e8558a", "#ffd4e4", 1),
    coralFrag(312, 544, 0.86, "#6ab8f0", "#d4f0ff", 2),
    // corals on lower shelf
    coralFrag(106, 628, 0.8, "#6ab8f0", "#d4f0ff", 1),
    coralFrag(150, 628, 0.86, "#ff8a4a", "#ffe4c8", 2),
    coralFrag(196, 628, 0.8, "#ffd166", "#fff6d0", 0),
    coralFrag(246, 628, 0.84, "#e8558a", "#ffd4e4", 3),
    coralFrag(288, 628, 0.76, "#8a6ae0", "#e4d8ff", 1),
  );
  // table 2: right-front, smaller perspective
  s.add(
    `<ellipse cx="376" cy="750" rx="120" ry="18" fill="#062a4a" opacity="0.4"/>`,
    `<path d="M306 660 L290 750 M446 660 L464 750" stroke="#b0aca0" stroke-width="10" stroke-linecap="round"/>`,
    `<rect x="280" y="716" width="196" height="10" rx="5" fill="#c4c0b4"/>`,
    `<rect x="274" y="656" width="208" height="13" rx="6.5" fill="#e4e0d2"/>`,
    `<rect x="274" y="656" width="208" height="5" rx="2.5" fill="#ffffff" opacity="0.65"/>`,
    `<path d="M290 668 L272 764 M462 668 L486 764" stroke="#e8e4d8" stroke-width="12" stroke-linecap="round"/>`,
    coralFrag(296, 656, 0.86, "#ffb03a", "#fff2c8", 2),
    coralFrag(334, 656, 0.92, "#ff7a8a", "#ffe4e4", 1),
    coralFrag(374, 656, 0.84, "#6ab8f0", "#d8f0ff", 3),
    coralFrag(414, 656, 0.9, "#48c8b0", "#d4fff4", 0),
    coralFrag(454, 656, 0.84, "#b06ad0", "#f0c8ff", 2),
    coralFrag(312, 716, 0.72, "#e8558a", "#ffd4e4", 2),
    coralFrag(356, 716, 0.76, "#ffd166", "#fff6d0", 3),
    coralFrag(404, 716, 0.74, "#ff8a4a", "#ffe4c8", 0),
    coralFrag(444, 716, 0.7, "#8a6ae0", "#e4d8ff", 1),
  );
  // foreground staghorn & stones
  s.add(
    coralTree(110, 796, 0.72, "#ff8a4a", "#fff0d0", 1),
    coralTree(240, 800, 0.62, "#f26a8a", "#ffe0e8", -1),
    coralBrain(170, 786, 26, "#3fb8a8", "#a8f0e0"),
    `<ellipse cx="470" cy="782" rx="34" ry="18" fill="#2f5876"/><ellipse cx="462" cy="776" rx="20" ry="9" fill="#5a8aa8" opacity="0.6"/>`,
    `<ellipse cx="540" cy="792" rx="40" ry="18" fill="#264e6e"/>`,
    bubbles([[180, 446, 5], [200, 420, 8], [166, 392, 4], [214, 368, 6], [190, 340, 9], [222, 310, 4.6], [180, 288, 6]], "#e8fbff"),
  );

  // ---- DIVER with clipboard ----
  s.add(s.halo(300, 270, 190, "#c8f4ff", 0.24, 0.42));
  // clipboard in diver's hand (drawn after diver for clarity)
  s.add(diver(292, 258, 1.12, 1, -4, "#1c3b5e", "#ffcf5a", true));
  s.add(bubbles([[336, 196, 5], [352, 172, 8], [330, 150, 4], [362, 132, 6.4], [344, 108, 9], [372, 86, 4.4], [354, 64, 6], [382, 44, 3.6]], "#e8fbff"));
  // little heartbeat / pencil glint near clipboard? keep clean

  // ---- CURIOUS FISH ----
  const fishList: Array<[number, number, number, string, string, string, number, number]> = [
    [126, 448, 46, "#ff8a2a", "#e8551a", "#fff6e0", -6, 1],
    [180, 440, 28, "#ff8a2a", "#e8551a", "#fff6e0", 4, 1],
    [466, 430, 50, "#2f6fd0", "#f4c63a", "#9fd0ff", 8, 1],
    [520, 474, 34, "#f4c63a", "#e8a020", "#fff6d0", -6, 1],
    [430, 498, 30, "#ffd166", "#f4a261", "#fff6d8", 4, -1],
    [118, 506, 30, "#f4c63a", "#e8a020", "#fff6d0", 10, 1],
    [544, 610, 36, "#ff9a4a", "#e8553a", "#ffe0b8", -4, -1],
    [92, 608, 32, "#6ad0f0", "#2f8fd0", "#d8f6ff", 6, 1],
  ];
  for (const [fx, fy, fl, body, fin, belly, rot, flip] of fishList) {
    const isClown = body === "#ff8a2a";
    s.add(fish(fx, fy, fl, body, fin, { belly, rot, flip, stripe: isClown ? "#ffffff" : undefined, eye: "#14243a" }));
    if (isClown) {
      s.add(
        `<g transform="translate(${f(fx)} ${f(fy)}) rotate(${f(rot)}) scale(${f(fl / 100)} ${f(fl / 100)})" opacity="0.9">` +
          `<path d="M-12 -25 C-4 -26 2 -26 8 -24 L4 24 C-2 25 -8 25 -14 24 Z" fill="none" stroke="#ffffff" stroke-width="7" opacity="0.9"/>` +
          `</g>`,
      );
    }
  }
  s.add(scatter(20201, 40, [0, 50, 600, 760], ["#dff8ff", "#ffffff", "#ffe9a8"], 1, 3, 0.15, 0.5));
  s.vignette(0.34, "#041a34");
}

/** Fern frond with paired leaflets. */
function fern(x: number, y: number, len: number, ang: number, fill: string, light: string): string {
  const rad = (ang * Math.PI) / 180;
  const ex = x + Math.cos(rad) * len;
  const ey = y + Math.sin(rad) * len;
  let out = `<path d="M${f(x)} ${f(y)} Q${f(x + Math.cos(rad) * len * 0.5)} ${f(y + Math.sin(rad) * len * 0.5 - 8)} ${f(ex)} ${f(ey)}" fill="none" stroke="${fill}" stroke-width="3.6" stroke-linecap="round"/>`;
  for (let i = 1; i <= 7; i++) {
    const t = i / 8.4;
    const px = x + Math.cos(rad) * len * t;
    const py = y + Math.sin(rad) * len * t - 8 * Math.sin(Math.PI * t);
    const ll = len * 0.3 * (1 - t * 0.72);
    out += leaf(px, py, ll, ang - 56, fill, light) + leaf(px, py, ll, ang + 56, fill, light);
  }
  out += leaf(ex, ey, len * 0.17, ang, light);
  return out;
}

function mushroom(x: number, y: number, s: number, cap: string, capHi: string, stem = "#f2e2c4", line = "#8a4a3a", spots = true): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">` +
    `<path d="M-8 0 C-10 12 -12 22 -14 30 L14 30 C12 22 10 12 8 0 Z" fill="${stem}"/>` +
    `<path d="M-4 4 C-6 14 -7 22 -8 28" fill="none" stroke="${line}" stroke-width="2" opacity="0.25"/>` +
    `<ellipse cx="0" cy="0" rx="30" ry="10" fill="${line}" opacity="0.5"/>` +
    `<path d="M-34 0 C-34 -22 -16 -38 0 -38 C16 -38 34 -22 34 0 C22 7 -22 7 -34 0 Z" fill="${cap}"/>` +
    `<path d="M-26 -14 C-22 -26 -10 -34 2 -34 C-6 -26 -14 -18 -20 -8 Z" fill="${capHi}" opacity="0.55"/>` +
    (spots
      ? `<circle cx="-14" cy="-14" r="4.2" fill="#fff6e8"/><circle cx="6" cy="-22" r="3.6" fill="#fff6e8"/><circle cx="18" cy="-8" r="4.6" fill="#fff6e8"/><circle cx="-2" cy="-6" r="2.8" fill="#fff6e8"/>`
      : "") +
    `</g>`
  );
}

function snail(x: number, y: number, s: number, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M-34 0 C-30 -12 -12 -14 4 -10 C18 -8 30 -8 36 -14 L40 -24" fill="none" stroke="#ecd6b0" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M-30 2 C-12 6 16 2 34 -6" fill="none" stroke="#c9a878" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
    `<circle cx="-2" cy="-22" r="20" fill="#c9854a"/>` +
    `<path d="M-2 -22 m-2 0 a2 2 0 1 1 4 0 a6 6 0 1 1 -12 0 a10 10 0 1 1 20 0 a14 14 0 1 1 -28 0" fill="none" stroke="#7a4424" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M-12 -32 C-8 -38 0 -40 6 -38" fill="none" stroke="#f4c890" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M34 -16 L44 -32 M40 -20 L54 -28" stroke="#ecd6b0" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="44" cy="-33" r="3" fill="#7a4424"/><circle cx="55" cy="-29" r="3" fill="#7a4424"/>` +
    `</g>`
  );
}

function eagle(x: number, y: number, s: number, rot = 0, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M-8 2 C-38 -26 -80 -32 -118 -18 C-86 -12 -54 2 -26 14 C-16 18 -6 14 -8 2 Z" fill="#4a2e20"/>` +
    `<path d="M8 2 C38 -26 80 -32 118 -18 C86 -12 54 2 26 14 C16 18 6 14 8 2 Z" fill="#3a2418"/>` +
    `<path d="M-34 -12 C-58 -22 -84 -22 -106 -16 M-36 -4 C-58 -12 -80 -12 -98 -8 M34 -12 C58 -22 84 -22 106 -16 M36 -4 C58 -12 80 -12 98 -8" fill="none" stroke="#8a5c38" stroke-width="3" stroke-linecap="round" opacity="0.5"/>` +
    `<path d="M-12 20 L-18 40 L0 34 L18 40 L12 20 Z" fill="#f4f0e8"/>` +
    `<ellipse cx="0" cy="6" rx="13" ry="26" fill="#4a2e20"/>` +
    `<circle cx="0" cy="-18" r="12" fill="#fff6ec"/>` +
    `<path d="M-6 -20 L-20 -14 L-6 -11 Z" fill="#f4b63a"/>` +
    `<circle cx="-5" cy="-20" r="2" fill="#1a1410"/>` +
    `<path d="M0 -14 C-4 -8 4 -8 0 -14" fill="none" stroke="#e8c8a0" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>` +
    `</g>`
  );
}

export function card203(s: Scene): void {
  const bg = s.lin([
    [0, "#142f66"],
    [0.22, "#3368a8"],
    [0.42, "#74b2de"],
    [0.56, "#b8e0f4"],
    [0.66, "#f0e8d8"],
    [0.74, "#8fc4e4"],
    [1, "#123a66"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(20301, 40, [0, 0, 600, 210], ["#ffffff", "#e0f0ff", "#fff2d8"], { rMax: 1.8, sparkle: 0.26, sparkleR: 6, oMin: 0.25, oMax: 0.85 }));
  // low pale sun
  s.add(s.halo(478, 322, 250, "#ffe9b8", 0.65, 0.34));
  const sunG = s.radAt([[0, "#fffbe8"], [0.6, "#ffe6a8"], [1, "#ffc888", 0.2]], 478, 322, 54);
  s.add(`<circle cx="478" cy="322" r="40" fill="${sunG}"/>`);
  s.add(
    cloud(120, 260, 200, "#d8e8f8", 0.55),
    cloud(320, 210, 240, "#c8dcf4", 0.45),
    cloud(540, 286, 180, "#ffe8d8", 0.6),
    cloud(200, 336, 220, "#e8f2fc", 0.5),
    cloud(410, 356, 180, "#fff0e0", 0.55),
  );
  // distant iceberg mountains
  const farM = s.lin([[0, "#8ab4dc"], [1, "#4f80b6"]]);
  s.add(
    ridge([[0, 432], [70, 366], [120, 402], [190, 340], [260, 410], [330, 374], [400, 426], [470, 372], [540, 414], [600, 386]], farM, 560),
    `<path d="M190 340 L212 376 L196 372 L188 388 L172 368 Z" fill="#f4fbff" opacity="0.9"/>`,
    `<path d="M70 366 L90 396 L78 394 L70 406 L58 392 Z" fill="#f4fbff" opacity="0.85"/>`,
    `<path d="M470 372 L492 400 L478 398 L470 410 L456 396 Z" fill="#f4fbff" opacity="0.85"/>`,
    `<path d="M540 414 L556 436 L546 434 L540 442 L530 434 Z" fill="#f4fbff" opacity="0.8"/>`,
  );
  const midM = s.lin([[0, "#5f8ec0"], [1, "#2f5e96"]]);
  s.add(
    ridge([[0, 468], [80, 430], [150, 462], [230, 422], [310, 466], [390, 434], [470, 470], [540, 440], [600, 462]], midM, 560),
    `<path d="M80 430 L104 456 L90 452 L80 464 L66 452 Z" fill="#f0f9ff" opacity="0.9"/>`,
    `<path d="M230 422 L254 450 L238 446 L228 458 L214 446 Z" fill="#f0f9ff" opacity="0.9"/>`,
    `<path d="M390 434 L412 458 L398 454 L388 466 L376 454 Z" fill="#f0f9ff" opacity="0.86"/>`,
    `<path d="M540 440 L556 456 L548 454 L540 462 L532 454 Z" fill="#f0f9ff" opacity="0.84"/>`,
  );
  // cold sea strip with ice floes
  s.add(
    `<rect x="0" y="466" width="600" height="76" fill="${s.lin([[0, "#3f7eb4"], [0.5, "#1f5a92"], [1, "#123e70"]])}"/>`,
    `<path d="M0 470 L600 470" stroke="#e8f6ff" stroke-width="3" opacity="0.6"/>`,
    `<ellipse cx="90" cy="486" rx="46" ry="8" fill="#dff2ff" opacity="0.8"/><ellipse cx="140" cy="506" rx="28" ry="6" fill="#c8e8fa" opacity="0.7"/>`,
    `<ellipse cx="520" cy="488" rx="52" ry="9" fill="#dff2ff" opacity="0.8"/><ellipse cx="470" cy="508" rx="24" ry="5" fill="#c8e8fa" opacity="0.7"/>`,
    `<ellipse cx="300" cy="492" rx="34" ry="6" fill="#c8e8fa" opacity="0.6"/>`,
  );

  // ---- CREVASSE (deep chasm under the ice bridge) ----
  const chasm = s.lin([[0, "#1b4a80"], [0.35, "#0e3264"], [0.75, "#0a2450"], [1, "#071a3e"]]);
  s.add(
    `<path d="M190 524 L410 524 L492 820 L100 820 Z" fill="${chasm}"/>`,
    // faceted ice walls
    poly([[190, 524], [250, 538], [240, 640], [198, 744], [100, 820], [92, 820]], "#2c629c", 'opacity="0.85"'),
    poly([[250, 538], [300, 556], [286, 676], [246, 790], [198, 744], [240, 640]], "#1c4a84", 'opacity="0.8"'),
    poly([[410, 524], [352, 538], [360, 644], [396, 748], [492, 820], [502, 820]], "#2a5e98", 'opacity="0.85"'),
    poly([[352, 538], [300, 556], [318, 690], [352, 792], [396, 748], [360, 644]], "#19447c", 'opacity="0.8"'),
    `<path d="M196 528 L214 640 L236 652 L214 720 M404 532 L386 648 L366 660 L380 726" fill="none" stroke="#7fb8e4" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    // icy water at the bottom
    waveBand(736, 8, 130, s.lin([[0, "#2f7ab0"], [0.5, "#1a568c"], [1, "#0c3466"]]), 0.4, 820),
    `<ellipse cx="300" cy="772" rx="120" ry="18" fill="#4f9ad0" opacity="0.35"/>`,
    `<path d="M206 752 C250 742 270 762 300 750 C336 740 362 762 398 750" fill="none" stroke="#bfe8ff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M232 782 C268 774 286 792 316 782 C346 774 368 792 394 782" fill="none" stroke="#8fc8ee" stroke-width="3.6" stroke-linecap="round" opacity="0.5"/>`,
    poly([[230, 760], [272, 748], [294, 762], [252, 774]], "#cfeafa", 'opacity="0.9"'),
    poly([[336, 786], [378, 772], [402, 786], [360, 798]], "#b8e0f6", 'opacity="0.85"'),
    poly([[180, 798], [214, 786], [230, 800], [196, 810]], "#a8d4f0", 'opacity="0.8"'),
    dust(20302, 16, [250, 590], [360, 700], 50, ["#bfe8ff", "#ffffff", "#8fc8ee"], { rMax: 2.4, sparkle: 0.3, oMin: 0.3, oMax: 0.8 }),
  );

  // ---- SNOW BANKS left and right ----
  const snowBankL = s.linAt([[0, "#f6fbff"], [0.4, "#cfe6f8"], [1, "#6f9ccc"]], 0, 500, 240, 800);
  const snowBankR = s.linAt([[0, "#f6fbff"], [0.4, "#cfe6f8"], [1, "#5f8cbe"]], 380, 500, 600, 800);
  s.add(
    // left bank
    `<path d="M-10 500 C60 492 130 502 192 518 L198 544 C170 580 140 642 110 704 L70 800 L-10 800 Z" fill="${snowBankL}"/>`,
    `<path d="M-10 500 C60 492 130 502 192 518" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M40 560 C84 570 120 602 148 650 M20 640 C56 656 82 692 96 740" fill="none" stroke="#8fb6dc" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
    // right bank
    `<path d="M408 518 C482 502 548 490 610 498 L610 800 L556 800 C530 740 488 664 450 608 C428 574 412 548 408 518 Z" fill="${snowBankR}"/>`,
    `<path d="M408 518 C482 502 548 490 610 498" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M442 566 C488 590 524 640 546 700 M478 540 C524 558 562 590 584 630" fill="none" stroke="#8fb6dc" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
  );

  // ---- NATURAL ICE ARCH BRIDGE ----
  const bridgeTop = "M188 540 C244 516 356 516 412 540";
  const bridgeD = "M188 540 C244 516 356 516 412 540 C418 550 416 562 406 574 C382 608 350 596 330 580 C316 572 284 572 270 580 C250 596 218 608 194 574 C184 562 182 550 188 540 Z";
  s.add(
    `<ellipse cx="300" cy="606" rx="108" ry="14" fill="#0a1e40" opacity="0.35"/>`,
    `<path d="${bridgeD}" fill="${s.lin([[0, "#ffffff"], [0.35, "#d8eefc"], [0.7, "#8fbce4"], [1, "#4f80b8"]])}"/>`,
    // shaded underside facets
    `<path d="M196 562 C230 588 262 590 286 578 C274 594 254 604 228 598 C212 592 202 580 196 562 Z" fill="#5f8ec0" opacity="0.6"/>`,
    `<path d="M404 562 C370 588 338 590 314 578 C326 594 346 604 372 598 C388 592 398 580 404 562 Z" fill="#5f8ec0" opacity="0.55"/>`,
    `<path d="M262 576 C284 588 316 588 338 576 C326 596 274 596 262 576 Z" fill="#4f7eb4" opacity="0.5"/>`,
    // top snow cap
    `<path d="M180 544 C240 510 360 510 420 544 C408 554 392 552 374 542 C340 528 260 528 226 542 C208 552 192 554 180 544 Z" fill="#ffffff"/>`,
    `<path d="${bridgeTop}" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.9"/>`,
    // crevasse cracks on the arch
    `<path d="M226 556 C242 568 250 580 254 596 M374 556 C358 568 350 580 346 596 M300 548 C298 562 302 580 300 598" fill="none" stroke="#6f9ecc" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`,
    // icicles hanging under the arch
    `<g fill="#d8f2ff" opacity="0.92">` +
      `<path d="M202 578 L206 606 L212 580 Z"/><path d="M218 592 L222 618 L228 596 Z"/><path d="M236 596 L240 622 L246 598 Z"/>` +
      `<path d="M256 590 L260 616 L266 590 Z"/><path d="M278 588 L282 618 L288 590 Z"/><path d="M300 590 L304 624 L310 590 Z"/>` +
      `<path d="M320 590 L324 616 L330 590 Z"/><path d="M342 590 L346 620 L352 592 Z"/><path d="M364 596 L370 618 L376 592 Z"/>` +
      `<path d="M384 590 L388 610 L394 584 Z"/><path d="M400 580 L404 604 L410 576 Z"/>` +
      `</g>`,
    `<g fill="#8fbce4" opacity="0.5"><path d="M226 596 L228 610 L232 598 Z"/><path d="M268 590 L270 608 L274 592 Z"/><path d="M290 590 L292 610 L296 592 Z"/><path d="M312 590 L314 610 L318 592 Z"/><path d="M352 592 L354 608 L358 594 Z"/><path d="M374 590 L376 606 L380 590 Z"/></g>`,
  );
  // snow sparkles on bridge
  s.add(sparkle(222, 536, 6, "#ffffff", 0.9), sparkle(372, 530, 7, "#ffffff", 0.9), sparkle(300, 522, 5, "#bfe8ff", 0.85));

  // ---- PENGUIN CROSSING ----
  const penguins: Array<[number, number, number, number, boolean]> = [
    [82, 518, 0.6, 1, false],
    [150, 530, 0.84, 1, false],
    [214, 529, 0.68, 1, true],
    [278, 522, 0.92, 1, false],
    [336, 527, 0.7, 1, true],
    [394, 528, 0.94, 1, false],
    [460, 506, 0.62, 1, true],
  ];
  for (const [px, py, sc, fl, chick] of penguins) {
    s.add(
      `<ellipse cx="${f(px + 4 * sc)}" cy="${f(py + 2)}" rx="${f(36 * sc)}" ry="${f(8 * sc)}" fill="#3f6a9c" opacity="0.4"/>`,
      penguin(px, py, sc, fl, chick),
    );
  }
  // foreground snow drift and ice crystals left/right bottom
  s.add(
    `<path d="M-10 800 L-10 742 C40 730 96 738 140 760 C170 776 190 790 200 800 Z" fill="${s.linAt([[0, "#e8f6ff"], [1, "#6f9ccc"]], 0, 730, 200, 800)}"/>`,
    `<path d="M610 800 L610 734 C560 720 506 730 462 754 C430 772 414 788 404 800 Z" fill="${s.linAt([[0, "#e8f6ff"], [1, "#5f8cbe"]], 400, 720, 600, 800)}"/>`,
    `<path d="M-10 742 C40 730 96 738 140 760 C170 776 190 790 200 800" fill="none" stroke="#ffffff" stroke-width="6" opacity="0.85"/>`,
    `<path d="M610 734 C560 720 506 730 462 754 C430 772 414 788 404 800" fill="none" stroke="#ffffff" stroke-width="6" opacity="0.85"/>`,
    // ice crystal cluster
    `<g stroke="#d4f2ff" stroke-width="4" stroke-linecap="round" opacity="0.85">` +
      `<path d="M64 756 L64 720 M50 730 L78 744 M78 730 L50 744 M54 722 L64 728 L74 722"/>` +
      `<path d="M540 748 L540 712 M526 722 L554 736 M554 722 L526 736 M530 714 L540 720 L550 714"/>` +
      `</g>`,
  );
  // drifting snowflakes
  const sr = rng(20303);
  let snow = "";
  for (let i = 0; i < 46; i++) {
    const sx = sr() * 600;
    const sy = sr() * 700;
    const sr2 = 1.4 + sr() * 3.2;
    snow += i % 6 === 0 ? sparkle(sx, sy, sr2 * 2.2, "#ffffff", 0.85, sr() * 45) : dot(sx, sy, sr2, "#ffffff", 0.35 + sr() * 0.5);
  }
  s.add(snow);
  s.add(dust(20304, 24, [60, 660], [540, 420], 150, ["#ffffff", "#d4f0ff", "#bfe4ff"], { rMax: 2.8, sparkle: 0.34, oMin: 0.3, oMax: 0.85 }));
  s.vignette(0.3, "#081e3e");
}

export function card204(s: Scene): void {
  const bg = s.lin([
    [0, "#173834"],
    [0.22, "#255a4a"],
    [0.44, "#4a7c5c"],
    [0.6, "#7f9468"],
    [0.72, "#2f5a52"],
    [1, "#0c2a34"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(210, 130, 330, "#fff0b8", 0.62, 0.38));
  // sun rays through forest
  s.add(
    lightShaft(s, [[150, 0], [260, 0], [380, 480], [120, 520]], "#fff2c0", 0.3, 14),
    lightShaft(s, [[280, 0], [340, 0], [560, 440], [420, 500]], "#ffe8b0", 0.22, 14),
  );
  // layered pine forest
  s.add(ridge([[0, 360], [90, 322], [190, 344], [300, 316], [420, 342], [520, 320], [600, 340]], "#2f5a4c", 620, { opacity: 0.85 }));
  for (const [px, py, ph, col, op] of [
    [24, 420, 250, "#1c443c", 0.92],
    [86, 410, 210, "#224c42", 0.9],
    [146, 396, 170, "#2a5648", 0.85],
    [470, 400, 200, "#224c42", 0.9],
    [530, 416, 250, "#1c443c", 0.92],
    [586, 420, 280, "#173c36", 0.95],
    [340, 384, 150, "#2f5e4c", 0.7],
  ] as const) {
    s.add(pine(px, py, ph, col, op));
  }
  s.add(cloudBank(400, 10, 190, "#d8ecd8", 0.7, 820, 0.32));

  // ---- CLIFF & WATERFALL ----
  const rock = s.linAt([[0, "#4a5a54"], [0.4, "#33443f"], [1, "#182a2a"]], 120, 320, 470, 530);
  s.add(
    `<path d="M-10 560 L-10 360 C40 340 90 336 140 344 C168 330 196 326 224 332 L236 380 L240 500 L228 560 Z" fill="${rock}"/>`,
    `<path d="M366 560 L360 430 L370 356 C392 336 430 322 470 326 C520 320 566 330 610 342 L610 560 Z" fill="${rock}"/>`,
    // mossy tops
    `<path d="M-10 362 C40 342 90 338 140 346 C168 332 196 328 224 334 L226 352 C190 346 160 350 136 362 C90 354 40 358 -10 378 Z" fill="#4f7a3a" opacity="0.85"/>`,
    `<path d="M370 358 C394 340 430 326 470 330 C520 324 566 334 610 346 L610 366 C560 354 520 346 474 350 C434 348 398 360 372 374 Z" fill="#4f7a3a" opacity="0.85"/>`,
    `<path d="M20 420 C60 410 100 420 130 442 M460 404 C500 392 540 400 578 420" fill="none" stroke="#7a9a6a" stroke-width="6" stroke-linecap="round" opacity="0.45"/>`,
  );
  // waterfall
  const wf = s.lin([[0, "#ffffff"], [0.35, "#d8f6ff"], [0.75, "#8fd8ec"], [1, "#e8fbff"]]);
  s.add(
    s.halo(300, 470, 190, "#e8fbff", 0.4, 0.4),
    `<path d="M226 332 C218 392 226 456 214 520 C260 534 340 534 384 520 C372 456 380 392 372 332 C330 318 268 318 226 332 Z" fill="${wf}"/>`,
    `<path d="M244 334 C238 394 244 452 236 512 M270 330 C266 392 270 452 264 518 M300 328 C300 392 298 452 300 520 M330 330 C334 392 330 452 334 516 M356 334 C362 394 356 454 364 510" fill="none" stroke="#5fb0cc" stroke-width="6" opacity="0.45"/>`,
    `<path d="M256 336 C252 394 256 446 250 486 M286 330 C286 390 284 440 286 480 M316 330 C320 390 316 440 320 480 M344 336 C350 394 346 446 352 486" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,
    // spray mist at base
    cloud(230, 524, 160, "#e8fbff", 0.6),
    cloud(360, 530, 170, "#e8fbff", 0.55),
    cloud(300, 554, 260, "#d4f4ff", 0.5),
  );

  // ---- RIVER POOL & RAPIDS ----
  const pool = s.lin([
    [0, "#bfeef2"],
    [0.16, "#5fb8c8"],
    [0.45, "#267e9a"],
    [0.76, "#14587a"],
    [1, "#0a3452"],
  ]);
  s.add(
    waveBand(536, 9, 190, pool, 0.4, 820),
    `<ellipse cx="300" cy="552" rx="200" ry="24" fill="#f0fdff" opacity="0.45"/>`,
    `<ellipse cx="300" cy="580" rx="120" ry="16" fill="#ffffff" opacity="0.35"/>`,
  );
  // swirling foam lines
  s.add(
    `<path d="M90 588 C150 572 210 596 268 582 C330 568 400 592 506 574" fill="none" stroke="#e8fbff" stroke-width="7" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M52 634 C130 612 196 642 270 624 C344 606 410 636 546 612" fill="none" stroke="#c8f2fa" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M120 686 C190 664 250 690 320 674 C390 658 460 682 520 664" fill="none" stroke="#bfeef8" stroke-width="6" stroke-linecap="round" opacity="0.45"/>`,
    `<path d="M180 744 C240 722 300 744 360 730 C400 722 440 728 470 720" fill="none" stroke="#a8e0f0" stroke-width="5" stroke-linecap="round" opacity="0.4"/>`,
    // foam curls
    `<path d="M206 606 C226 588 256 590 268 606 C256 618 232 620 216 612" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M344 632 C362 616 392 618 404 634 C392 646 366 646 352 638" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`,
    `<ellipse cx="286" cy="700" rx="86" ry="18" fill="#d8f8ff" opacity="0.3"/>`,
  );

  // ---- BOULDERS ----
  s.add(
    `<ellipse cx="106" cy="574" rx="86" ry="44" fill="#243a3a"/><ellipse cx="92" cy="558" rx="66" ry="30" fill="#3c5650"/><ellipse cx="74" cy="546" rx="30" ry="11" fill="#7fa08a" opacity="0.6"/>`,
    `<path d="M28 540 C50 520 92 512 130 522 C106 528 76 538 54 556 Z" fill="#5f8a4a" opacity="0.7"/>`,
    `<ellipse cx="520" cy="590" rx="82" ry="40" fill="#243a3a"/><ellipse cx="530" cy="576" rx="62" ry="28" fill="#3c5650"/><ellipse cx="546" cy="564" rx="28" ry="10" fill="#7fa08a" opacity="0.55"/>`,
    `<path d="M474 560 C494 542 530 536 566 544 C542 550 516 560 496 574 Z" fill="#5f8a4a" opacity="0.65"/>`,
    `<ellipse cx="70" cy="716" rx="104" ry="46" fill="#1c3032"/><ellipse cx="54" cy="700" rx="78" ry="30" fill="#38524e"/><ellipse cx="34" cy="690" rx="34" ry="12" fill="#7fa08a" opacity="0.5"/>`,
    `<ellipse cx="540" cy="742" rx="110" ry="48" fill="#1a2e30"/><ellipse cx="556" cy="724" rx="84" ry="32" fill="#36504c"/><ellipse cx="574" cy="714" rx="34" ry="12" fill="#7fa08a" opacity="0.5"/>`,
    `<ellipse cx="222" cy="776" rx="66" ry="26" fill="#203638"/><ellipse cx="214" cy="766" rx="44" ry="16" fill="#3c5650"/>`,
  );

  // ---- LEAPING SALMON ----
  s.add(
    // water splash where salmon launched
    `<path d="M196 566 C204 546 214 532 226 520 C228 540 238 552 250 558 C238 566 216 574 196 566 Z" fill="#e8fbff" opacity="0.75"/>`,
    fish(262, 292, 96, "#e8a090", "#e0625a", { belly: "#fff2e8", stripe: "#c84a4a", rot: -40, flip: 1, eye: "#1a2434" }),
    fish(180, 396, 66, "#dfe8f0", "#d85a5a", { belly: "#ffffff", stripe: "#e86a6a", rot: -30, flip: 1, eye: "#1a2434" }),
    fish(336, 448, 58, "#e8a090", "#e0625a", { belly: "#fff2e8", stripe: "#c84a4a", rot: -52, flip: 1, eye: "#1a2434" }),
    // droplets around leaps
    dust(20401, 20, [210, 330], [300, 250], 46, ["#ffffff", "#d8f8ff", "#bfeef8"], { rMax: 3.4, sparkle: 0.3, oMin: 0.5, oMax: 0.95 }),
    dust(20402, 14, [150, 430], [260, 390], 34, ["#ffffff", "#d8f8ff"], { rMax: 2.8, sparkle: 0.25, oMin: 0.45, oMax: 0.9 }),
  );

  // ---- GRIZZLY on the ledge ----
  s.add(
    `<ellipse cx="436" cy="466" rx="110" ry="18" fill="#0c1e22" opacity="0.5"/>`,
    s.halo(430, 360, 150, "#fff2c8", 0.28, 0.42),
    grizzly(452, 462, 1.02, -1),
  );
  // water droplets flying off raised paw
  s.add(dust(20403, 14, [338, 372], [368, 392], 22, ["#ffffff", "#d8f8ff"], { rMax: 3, sparkle: 0.25, oMin: 0.5, oMax: 0.95 }));

  // foreground salmon in pool & ferns
  s.add(
    fish(424, 690, 64, "#e8a090", "#e0625a", { belly: "#fff2e8", stripe: "#c84a4a", rot: 16, flip: -1, eye: "#1a2434" }),
    `<path d="M398 692 C410 678 430 674 446 680" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    fern(52, 798, 150, -62, "#1f5a40", "#6fb87a"),
    fern(112, 806, 120, -88, "#184c38", "#5fa86a"),
    fern(560, 800, 150, -118, "#1f5a40", "#6fb87a"),
    fern(506, 806, 116, -96, "#184c38", "#5fa86a"),
    grassTuft(20, 800, 60, "#143e30", rng(20404)),
    grassTuft(586, 804, 64, "#143e30", rng(20405)),
  );
  // spray droplets & light motes
  s.add(dust(20406, 30, [120, 600], [480, 520], 80, ["#ffffff", "#d8f8ff", "#fff2c0"], { rMax: 3, sparkle: 0.34, oMin: 0.3, oMax: 0.9 }));
  s.vignette(0.36, "#081c20");
}

export function card205(s: Scene): void {
  const bg = s.lin([
    [0, "#081f1a"],
    [0.24, "#103828"],
    [0.5, "#1c5636"],
    [0.72, "#164a32"],
    [1, "#08221c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(120, 80, 320, "#fff2c0", 0.6, 0.36));
  // blurred jungle bokeh backdrop
  const br = rng(20501);
  let bokeh = "";
  for (let i = 0; i < 16; i++) {
    const bx = br() * 600;
    const by = 60 + br() * 460;
    const r = 32 + br() * 64;
    bokeh += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(r)}" fill="${i % 3 === 0 ? "#7fd48a" : i % 3 === 1 ? "#3f9a68" : "#fff2b0"}" opacity="${f(0.06 + br() * 0.1)}"/>`;
  }
  s.add(`<g filter="${s.blur(6)}">${bokeh}</g>`);
  // background trunks & foliage silhouettes
  s.add(
    `<rect x="-10" y="0" width="86" height="800" fill="#0c2a22"/>`,
    `<rect x="522" y="0" width="96" height="800" fill="#0c2a22"/>`,
    `<path d="M40 140 C76 100 130 92 182 112 C138 126 96 152 60 190 Z" fill="#0c2a22"/>`,
    `<path d="M560 190 C520 150 470 132 414 136 C456 160 494 190 532 232 Z" fill="#0c2a22"/>`,
    foliageCluster(40, 40, 120, ["#0a241e", "#103a2a", "#0e3024"], 20502, 14),
    foliageCluster(566, 46, 120, ["#0a241e", "#103a2a", "#0e3024"], 20503, 14),
    foliageCluster(290, -16, 120, ["#0c2c22", "#144432", "#0a241e"], 20504, 12),
  );
  // light shafts
  s.add(
    lightShaft(s, [[40, 0], [150, 0], [420, 580], [190, 640]], "#fff2c0", 0.32, 14),
    lightShaft(s, [[140, 0], [210, 0], [540, 500], [400, 560]], "#d8ffd8", 0.2, 14),
    lightShaft(s, [[300, 0], [350, 0], [220, 520], [80, 480]], "#fff6d0", 0.18, 14),
  );
  // hanging vines & leaves top
  s.add(
    strokePath("M110 60 C104 150 118 210 108 280", "#1c5640", 4),
    leaf(108, 280, 30, 68, "#2f8a58", "#9fe8a8"),
    leaf(108, 280, 28, 128, "#237048", "#9fe8a8"),
    strokePath("M480 50 C488 130 472 190 482 250", "#1c5640", 4),
    leaf(482, 250, 30, 62, "#2f8a58", "#9fe8a8"),
    leaf(482, 250, 28, 122, "#237048", "#9fe8a8"),
    leaf(-10, 180, 120, 18, "#1c6248", "#8fe0a0"),
    leaf(610, 170, 120, 162, "#1c6248", "#8fe0a0"),
  );

  // ---- MOSSY GROUND & LOG ----
  s.add(
    ridge([[0, 690], [100, 662], [220, 686], [340, 656], [470, 684], [600, 660]], s.lin([[0, "#2f7a3a"], [0.45, "#1e5a30"], [1, "#0c3022"]]), 820),
    ridge([[0, 748], [130, 716], [270, 744], [410, 712], [600, 740]], s.lin([[0, "#3c8a40"], [0.35, "#26662f"], [1, "#0c2c1e"]]), 820),
    // fallen log left
    `<path d="M-10 742 C70 716 180 722 252 754 C260 768 252 786 236 792 C160 776 70 770 -10 792 Z" fill="#4a3424"/>`,
    `<path d="M-10 746 C70 722 176 728 248 756" fill="none" stroke="#7a5a3a" stroke-width="8" stroke-linecap="round" opacity="0.7"/>`,
    `<ellipse cx="252" cy="772" rx="14" ry="20" fill="#8a6844"/><ellipse cx="252" cy="772" rx="8" ry="12" fill="none" stroke="#5a4028" stroke-width="3"/>`,
  );
  // moss clumps on ground
  const mr = rng(20505);
  let moss = "";
  for (let i = 0; i < 26; i++) {
    const mx = mr() * 600;
    const my = 690 + mr() * 100;
    moss += `<ellipse cx="${f(mx)}" cy="${f(my)}" rx="${f(8 + mr() * 22)}" ry="${f(4 + mr() * 8)}" fill="${i % 2 === 0 ? "#5fae4a" : "#2f7a3a"}" opacity="${f(0.45 + mr() * 0.4)}"/>`;
  }
  s.add(moss);

  // ---- GIANT LEAF (hero) ----
  const leafD = "M-10 792 C40 764 84 738 118 712 C140 614 252 524 338 474 C414 430 482 396 540 384 C512 438 474 506 404 562 C318 632 202 692 118 712";
  s.add(
    `<ellipse cx="326" cy="628" rx="200" ry="54" fill="#061c16" opacity="0.45" transform="rotate(-34 326 628)"/>`,
    s.halo(330, 500, 260, "#bff4a0", 0.22, 0.45),
  );
  const leafD2 = "M118 712 C140 614 252 524 338 474 C414 430 482 396 540 384 C512 438 474 506 404 562 C318 632 202 692 118 712 Z";
  s.add(
    // stem
    `<path d="M-10 804 C30 780 74 752 120 712" fill="none" stroke="#5f8a3a" stroke-width="18" stroke-linecap="round"/>`,
    `<path d="M-10 800 C30 776 72 748 114 714" fill="none" stroke="#a8d06a" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="${leafD2}" fill="${s.linAt([[0, "#8fdc5a"], [0.35, "#4fbf52"], [0.72, "#2f9a48"], [1, "#1c6a3e"]], 130, 700, 520, 390)}"/>`,
    // shaded lower half
    `<path d="M118 712 C202 692 318 632 404 562 C474 506 512 438 540 384 C486 470 392 574 300 628 C238 664 176 694 118 712 Z" fill="#145436" opacity="0.45"/>`,
    // midrib
    `<path d="M118 712 C240 610 380 490 540 384" fill="none" stroke="#d8f4a0" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M118 712 C240 610 380 490 540 384" fill="none" stroke="#f4ffd8" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`,
    // side veins upper
    `<path d="M204 644 C222 590 268 542 330 514 M286 580 C310 532 360 498 420 478 M364 526 C388 488 434 462 484 448 M196 650 C232 664 268 670 300 668 M280 588 C316 604 352 606 386 600 M360 534 C392 544 424 542 452 532" fill="none" stroke="#b8ec8a" stroke-width="4.4" stroke-linecap="round" opacity="0.6"/>`,
    // glossy highlight
    `<path d="M170 690 C230 632 310 566 390 508" fill="none" stroke="#e0ffb0" stroke-width="12" stroke-linecap="round" opacity="0.3"/>`,
    // nibbled edge detail
    `<path d="M456 476 C454 486 448 490 444 484 C442 492 434 494 432 486" fill="none" stroke="#0c3022" stroke-width="5" stroke-linecap="round"/>`,
  );
  // dew drops on the leaf
  for (const [dx, dy, dr] of [
    [196, 652, 9],
    [256, 592, 7],
    [388, 512, 8],
    [448, 462, 6],
    [336, 546, 6],
    [172, 676, 5],
  ] as const) {
    s.add(
      `<ellipse cx="${dx + 3}" cy="${dy + 4}" rx="${dr}" ry="${f(dr * 0.72)}" fill="#0c3a26" opacity="0.35"/>`,
      `<circle cx="${dx}" cy="${dy}" r="${dr}" fill="#d8fbff" opacity="0.38"/>`,
      `<circle cx="${dx}" cy="${dy}" r="${dr}" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.8"/>`,
      `<circle cx="${dx - dr * 0.34}" cy="${dy - dr * 0.34}" r="${f(dr * 0.28)}" fill="#ffffff" opacity="0.95"/>`,
    );
  }

  // ---- TREE FROG on the leaf ----
  s.add(
    `<ellipse cx="304" cy="556" rx="66" ry="20" fill="#0c3a24" opacity="0.4" transform="rotate(-24 304 556)"/>`,
    treeFrog(298, 512, 0.94, -18),
  );
  // glow rim on frog
  s.add(`<path d="M334 508 C356 492 378 476 396 448" fill="none" stroke="#e8ffb8" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`);

  // ---- MUSHROOMS & SNAIL ----
  s.add(
    mushroom(92, 760, 0.9, "#d8452e", "#ff8a6a", "#f4e4c8", "#7a2a1e", true),
    mushroom(52, 792, 0.68, "#e86a3a", "#ffb07a", "#f4e4c8", "#7a2a1e", true),
    mushroom(146, 796, 0.6, "#c93a2a", "#ff7a5a", "#f2e2c4", "#7a2a1e", true),
    mushroom(492, 700, 0.62, "#e8a04a", "#ffe0a0", "#f4ead0", "#8a5a2a", true),
    mushroom(534, 686, 0.44, "#d8753a", "#ffc888", "#f4ead0", "#8a5a2a", true),
    // bracket fungus on log
    `<ellipse cx="196" cy="742" rx="24" ry="9" fill="#f0d0a0"/><ellipse cx="196" cy="739" rx="24" ry="7" fill="#c97a4a"/><ellipse cx="196" cy="748" rx="22" ry="7" fill="#e8b888"/>`,
    snail(474, 744, 0.86, -1),
    // little violet flowers & clover
    wildflower(448, 796, 46, 11, "#b88ae0", "#ffe066", "#2f7a3a", 6, 8),
    wildflower(576, 772, 40, 10, "#b88ae0", "#ffe066", "#2f7a3a", 6, -6),
    wildflower(360, 800, 36, 9, "#ffd6e8", "#ffe066", "#2f7a3a", 6, 4),
    grassTuft(250, 802, 34, "#2f7a3a", rng(20506)),
    grassTuft(404, 802, 30, "#266a32", rng(20507)),
    fern(586, 800, 124, -118, "#236a36", "#7fd08a"),
    fern(8, 806, 110, -66, "#1c5a34", "#6fc07a"),
  );
  // fireflies & floating spores
  s.add(dust(20508, 34, [60, 460], [540, 150], 130, ["#fff2a8", "#d8ffb0", "#ffffff"], { rMax: 3, sparkle: 0.36, oMin: 0.3, oMax: 0.9 }));
  s.add(scatter(20509, 28, [0, 120, 600, 760], ["#ffe9a8", "#c8ffb0", "#ffffff"], 1, 2.6, 0.2, 0.7));
  s.vignette(0.38, "#04140e");
}

export function card206(s: Scene): void {
  const bg = s.lin([
    [0, "#2a3574"],
    [0.2, "#6a559a"],
    [0.38, "#c0709a"],
    [0.52, "#f0a07a"],
    [0.64, "#ffd09a"],
    [0.74, "#ffb070"],
    [1, "#5a2a2a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(20601, 26, [0, 0, 600, 150], ["#fff2e0", "#ffe6d0"], { rMax: 1.7, sparkle: 0.3, sparkleR: 5 }));
  s.add(s.halo(300, 486, 300, "#ffe0a0", 0.68, 0.36));
  const sunG = s.radAt([[0, "#fffbe8"], [0.55, "#ffe08a"], [1, "#ffb05a", 0.2]], 300, 486, 76);
  s.add(`<circle cx="300" cy="486" r="60" fill="${sunG}"/>`);
  s.add(
    cloud(110, 210, 200, "#f0a8b8", 0.55),
    cloud(470, 180, 220, "#e89aa8", 0.5),
    cloud(310, 250, 240, "#ffc0b0", 0.55),
    cloud(160, 330, 220, "#ffd0a0", 0.55),
    cloud(470, 330, 190, "#ffbe98", 0.55),
    cloud(540, 130, 160, "#d08aa8", 0.45),
  );
  s.add(gull(150, 160, 1.0, "#6a3a5a", 0.7, 2.6), gull(192, 140, 0.72, "#6a3a5a", 0.6, 2.6));
  // distant mesas
  s.add(
    ridge([[0, 458], [70, 428], [140, 440], [210, 420], [300, 452], [390, 424], [460, 442], [540, 420], [600, 440]], s.lin([[0, "#b0708a"], [1, "#8a5a80"]]), 560, { opacity: 0.85 }),
    ridge([[0, 494], [90, 470], [180, 486], [270, 466], [360, 490], [460, 468], [550, 486], [600, 474]], s.lin([[0, "#a8647a"], [1, "#7a4a6a"]]), 560, { opacity: 0.9 }),
  );
  // canyon floor
  s.add(
    `<path d="M220 506 L436 506 L570 820 L40 820 Z" fill="${s.linAt([[0, "#e09a6a"], [0.4, "#c97a52"], [0.72, "#9a523a"], [1, "#5a2c2a"]], 300, 506, 300, 820)}"/>`,
  );
  // winding turquoise river
  const riverD = "M320 512 C300 544 356 560 330 600 C306 638 248 656 256 706 C262 756 196 784 164 822 L296 822 C332 782 358 736 348 694 C336 648 392 616 384 574 C378 544 352 528 348 512 Z";
  s.add(
    `<path d="${riverD}" fill="${s.linAt([[0, "#bff0e4"], [0.22, "#5fd0cc"], [0.55, "#2aa6bc"], [1, "#136a8a"]], 330, 512, 260, 820)}"/>`,
    `<path d="M330 520 C318 556 356 574 332 612 C306 656 268 678 278 724 C286 770 232 798 216 814" fill="none" stroke="#d8fbf4" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M350 538 C360 566 350 590 362 612" fill="none" stroke="#e8fffa" stroke-width="3.4" stroke-linecap="round" opacity="0.5"/>`,
    // sun glint on river
    `<ellipse cx="332" cy="558" rx="16" ry="5" fill="#fff6d8" opacity="0.75"/><ellipse cx="316" cy="640" rx="20" ry="6" fill="#fff6d8" opacity="0.55"/><ellipse cx="286" cy="720" rx="24" ry="7" fill="#fff6d8" opacity="0.45"/>`,
    // sandbars
    `<ellipse cx="240" cy="606" rx="30" ry="10" fill="#e0a070" opacity="0.8" transform="rotate(-24 240 606)"/>`,
    `<ellipse cx="368" cy="744" rx="38" ry="13" fill="#d89060" opacity="0.75" transform="rotate(-30 368 744)"/>`,
  );

  // ---- CANYON WALLS with strata ----
  const wallL = "M-10 590 L-10 24 L52 44 L104 106 L146 146 L156 250 L186 320 L196 420 L236 516 L220 630 L148 724 L86 822 L-10 822 Z";
  const wallR = "M610 560 L610 110 L560 140 L520 164 L500 256 L470 320 L462 420 L432 508 L452 610 L518 706 L560 822 L610 822 Z";
  const clipL = s.clipRaw(`<path d="${wallL}"/>`);
  const clipR = s.clipRaw(`<path d="${wallR}"/>`);
  const strataL = ["#f0a06a", "#c9683e", "#e8885a", "#9a4a36", "#d47a4c", "#b85a3a", "#ec9a62", "#7a3830"];
  let bandsL = "";
  for (let i = 0; i < 15; i++) {
    const y = 60 + i * 49;
    bandsL += `<path d="M-20 ${y} C60 ${y - 16} 130 ${y + 14} 250 ${y - 8} L250 ${y + 34} C130 ${y + 52} 60 ${y + 24} -20 ${y + 40} Z" fill="${strataL[i % strataL.length]}" opacity="0.78"/>`;
    bandsL += `<path d="M-20 ${y + 36} C60 ${y + 22} 130 ${y + 48} 250 ${y + 24}" fill="none" stroke="#ffe0b0" stroke-width="2.6" opacity="0.28"/>`;
  }
  let bandsR = "";
  const strataR = ["#d47a4c", "#f0a06a", "#9a4a36", "#e8885a", "#b85a3a", "#f2a870", "#7a3830", "#c9683e"];
  for (let i = 0; i < 15; i++) {
    const y = 130 + i * 49;
    bandsR += `<path d="M360 ${y - 6} C470 ${y + 16} 540 ${y - 16} 620 ${y + 2} L620 ${y + 40} C540 ${y + 24} 470 ${y + 52} 360 ${y + 34} Z" fill="${strataR[i % strataR.length]}" opacity="0.78"/>`;
    bandsR += `<path d="M360 ${y + 30} C470 ${y + 46} 540 ${y + 22} 620 ${y + 38}" fill="none" stroke="#ffe0b0" stroke-width="2.6" opacity="0.26"/>`;
  }
  s.add(
    `<path d="${wallL}" fill="${s.linAt([[0, "#f4a468"], [0.35, "#d47848"], [0.7, "#9a4a36"], [1, "#4a2228"]], 0, 40, 250, 800)}"/>`,
    `<g clip-path="${clipL}">${bandsL}` +
      // shadow crevices & vertical flutes
      `<path d="M96 120 C112 260 122 400 148 560 C160 640 150 720 128 800" fill="none" stroke="#5a2a28" stroke-width="26" opacity="0.32"/>` +
      `<path d="M160 270 C170 380 190 470 210 560" fill="none" stroke="#5a2a28" stroke-width="16" opacity="0.3"/>` +
      `<path d="M40 100 C56 300 60 520 36 800" fill="none" stroke="#ffd0a0" stroke-width="8" opacity="0.25"/>` +
      `</g>`,
  );
  s.add(
    `<path d="${wallR}" fill="${s.linAt([[0, "#f4a468"], [0.35, "#c96e44"], [0.7, "#8f4434"], [1, "#3e1e26"]], 610, 110, 430, 800)}"/>`,
    `<g clip-path="${clipR}">${bandsR}` +
      `<path d="M520 170 C506 300 492 430 480 560 C472 650 490 730 514 800" fill="none" stroke="#5a2a28" stroke-width="24" opacity="0.32"/>` +
      `<path d="M470 330 C462 420 448 500 442 580" fill="none" stroke="#5a2a28" stroke-width="14" opacity="0.3"/>` +
      `<path d="M570 150 C560 340 566 560 584 800" fill="none" stroke="#ffd0a0" stroke-width="8" opacity="0.22"/>` +
      `</g>`,
  );
  // golden rim light along inner canyon edges
  s.add(
    `<path d="M146 146 L156 250 L186 320 L196 420 L236 516 L220 630 L148 724 L86 820" fill="none" stroke="#ffe0a8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>`,
    `<path d="M500 256 L470 320 L462 420 L432 508 L452 610 L518 706 L560 820" fill="none" stroke="#ffe0a8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>`,
    `<path d="M146 146 L156 250 L186 320 L196 420 L236 516" fill="none" stroke="#fff6d8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>`,
    `<path d="M500 256 L470 320 L462 420 L432 508" fill="none" stroke="#fff6d8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>`,
  );
  // rim plateau scrub
  for (const [px, py, ph] of [
    [42, 42, 40],
    [86, 92, 34],
    [556, 140, 38],
    [520, 170, 30],
    [168, 300, 28],
    [186, 400, 24],
    [468, 396, 26],
  ] as const) {
    s.add(pine(px, py, ph, "#2f4a3a", 0.92));
  }
  // tiny pines along riverbanks
  s.add(
    pine(252, 556, 34, "#2f5240", 0.9),
    pine(236, 600, 26, "#3a6048", 0.85),
    pine(384, 590, 30, "#2f5240", 0.85),
    pine(352, 664, 34, "#2f5240", 0.88),
    pine(228, 702, 28, "#3a6048", 0.82),
    pine(374, 742, 30, "#2f5240", 0.85),
  );

  // ---- HOT AIR BALLOON ----
  s.add(s.halo(300, 246, 190, "#fff2c0", 0.35, 0.4));
  s.add(hotBalloon(s, 300, 246, 0.86));
  // birds near balloon
  s.add(birdSil(168, 214, 0.9, "#4a2a44", 0.75, -10), birdSil(136, 248, 0.66, "#4a2a44", 0.65, 6));

  // ---- EAGLE gliding past ----
  s.add(eagle(454, 300, 0.58, -16, 1));

  // foreground rim rocks & scrub
  s.add(
    `<path d="M-10 820 L-10 742 L44 720 L98 748 L132 796 L140 820 Z" fill="#3a1e26"/>`,
    `<path d="M-10 742 L44 720 L98 748" fill="none" stroke="#ffb878" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M610 820 L610 730 L556 706 L508 740 L480 790 L474 820 Z" fill="#341a24"/>`,
    `<path d="M610 730 L556 706 L508 740" fill="none" stroke="#ffb878" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    grassTuft(40, 728, 36, "#3f4a34", rng(20602)),
    grassTuft(566, 714, 34, "#3f4a34", rng(20603)),
    pine(74, 758, 46, "#3a4a3a", 0.95),
    pine(530, 752, 42, "#3a4a3a", 0.95),
    dust(20604, 28, [120, 520], [480, 360], 120, ["#fff2d0", "#ffe0a8", "#ffd09a"], { rMax: 2.8, sparkle: 0.34, oMin: 0.25, oMax: 0.8 }),
  );
  s.vignette(0.32, "#2a1222");
}

export function card207(s: Scene): void {
  const bg = s.lin([
    [0, "#050e26"],
    [0.26, "#0c2148"],
    [0.5, "#163e6c"],
    [0.68, "#2a608e"],
    [0.82, "#3a78a6"],
    [1, "#1a3a60"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(20701, 120, [0, 0, 600, 430], ["#ffffff", "#dfeeff", "#fff2d8", "#bfe0ff"], { rMax: 2, sparkle: 0.22, sparkleR: 7, oMin: 0.3, oMax: 1 }));
  // aurora ribbons
  s.add(
    `<g filter="${s.blur(9)}" opacity="0.55">` +
      `<path d="M-30 170 C60 80 150 190 250 110 C310 62 360 96 410 64" fill="none" stroke="#5fe8a8" stroke-width="30" stroke-linecap="round"/>` +
      `<path d="M-30 120 C80 30 170 140 280 70 C330 40 380 58 430 30" fill="none" stroke="#6ad8f0" stroke-width="20" stroke-linecap="round"/>` +
      `<path d="M20 220 C100 170 180 232 270 180" fill="none" stroke="#b88af0" stroke-width="16" stroke-linecap="round"/>` +
      `</g>` +
      `<path d="M-30 150 C60 62 150 172 250 92 C310 44 360 78 410 46" fill="none" stroke="#8ff8c8" stroke-width="3" opacity="0.5"/>`,
  );
  // full moon
  s.add(s.halo(418, 160, 200, "#e8f2ff", 0.55, 0.34));
  const moonG = s.radAt([[0, "#fffdf0"], [0.6, "#f0ecd4"], [1, "#c8c4a8"]], 406, 148, 80);
  s.add(
    `<circle cx="418" cy="160" r="60" fill="${moonG}"/>`,
    `<circle cx="400" cy="142" r="11" fill="#d8d2b6" opacity="0.6"/><circle cx="432" cy="182" r="14" fill="#d8d2b6" opacity="0.5"/><circle cx="438" cy="136" r="7" fill="#d8d2b6" opacity="0.55"/><circle cx="396" cy="186" r="8" fill="#d8d2b6" opacity="0.5"/><circle cx="414" cy="164" r="5" fill="#d8d2b6" opacity="0.45"/>`,
    `<circle cx="418" cy="160" r="60" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.5"/>`,
  );
  s.add(gull(150, 250, 0.9, "#cfe4f8", 0.6, 2.6), gull(190, 228, 0.64, "#cfe4f8", 0.5, 2.6));

  // distant mountains
  s.add(
    ridge([[0, 452], [70, 402], [130, 432], [210, 372], [290, 436], [370, 400], [450, 444], [530, 408], [600, 438]], s.lin([[0, "#2c5484"], [1, "#1a3860"]]), 620),
    `<path d="M210 372 L234 406 L218 402 L208 416 L192 398 Z" fill="#cfe6fa" opacity="0.85"/>`,
    `<path d="M70 402 L90 428 L78 426 L70 438 L58 424 Z" fill="#cfe6fa" opacity="0.8"/>`,
    `<path d="M530 408 L548 432 L536 430 L528 440 L518 430 Z" fill="#cfe6fa" opacity="0.8"/>`,
    `<path d="M370 400 L388 424 L376 422 L368 432 L358 420 Z" fill="#cfe6fa" opacity="0.78"/>`,
  );
  // snowfield layers
  s.add(
    ridge([[0, 512], [90, 480], [200, 506], [320, 474], [440, 504], [540, 478], [600, 500]], s.lin([[0, "#4a7cb0"], [1, "#2a5488"]]), 820),
    `<path d="M0 512 C90 480 200 506 320 474 C440 504 540 478 600 500" fill="none" stroke="#bfe0fa" stroke-width="5" opacity="0.6"/>`,
  );
  // moonlit snow slope (mid)
  const slope1 = s.linAt([[0, "#6aa0d4"], [0.4, "#3f74ac"], [1, "#1f4478"]], 0, 590, 600, 720);
  s.add(
    ridge([[0, 626], [120, 584], [260, 616], [400, 576], [520, 612], [600, 592]], slope1, 820),
    `<path d="M0 626 C120 584 260 616 400 576 C520 612 600 592 600 592" fill="none" stroke="#d8eeff" stroke-width="6" opacity="0.75"/>`,
    `<path d="M0 626 C120 584 260 616 400 576 C340 606 180 648 0 626 Z" fill="#bfe0fa" opacity="0.28"/>`,
  );
  // foreground snow drift
  const slope2 = s.linAt([[0, "#a8ccee"], [0.35, "#6a9cd0"], [1, "#284e84"]], 0, 690, 600, 820);
  s.add(
    ridge([[0, 744], [130, 698], [280, 730], [430, 686], [540, 720], [600, 704]], slope2, 820),
    `<path d="M0 744 C130 698 280 730 430 686 C540 720 600 704 600 704" fill="none" stroke="#e8f6ff" stroke-width="7" opacity="0.8"/>`,
    ridge([[0, 804], [160, 766], [330, 794], [480, 756], [600, 780]], s.linAt([[0, "#3c6ca2"], [1, "#122a54"]], 0, 760, 600, 820), 820),
  );
  // moon path glimmer on snow
  s.add(
    `<ellipse cx="400" cy="618" rx="46" ry="8" fill="#e8f6ff" opacity="0.3"/>`,
    `<ellipse cx="430" cy="684" rx="36" ry="6" fill="#e8f6ff" opacity="0.28"/>`,
    `<ellipse cx="440" cy="744" rx="44" ry="8" fill="#e8f6ff" opacity="0.24"/>`,
  );

  // ---- PAWPRINT TRAIL winding behind the fox ----
  const pawPts: Array<[number, number, number, number]> = [
    [24, 782, -18, 1.2],
    [70, 764, -14, 1.15],
    [112, 742, -20, 1.08],
    [148, 712, -26, 1.0],
    [182, 692, -18, 0.94],
    [214, 672, -22, 0.88],
    [242, 654, -16, 0.82],
    [268, 640, -12, 0.76],
    [286, 624, -8, 0.68],
  ];
  for (const [px, py, rot, sc] of pawPts) {
    s.add(
      `<g transform="translate(${px} ${py}) rotate(${rot}) scale(${sc})" opacity="0.78">` +
        `<ellipse cx="-4" cy="0" rx="5.6" ry="7.4" fill="#22487e"/><ellipse cx="7" cy="5" rx="5" ry="6.8" fill="#22487e"/>` +
        `<circle cx="-11" cy="-9" r="2.6" fill="#22487e"/><circle cx="-2" cy="-11" r="2.8" fill="#22487e"/><circle cx="8" cy="-8" r="2.6" fill="#22487e"/>` +
        `<path d="M-8 4 C-6 2 -2 2 0 4" fill="none" stroke="#bfe0fa" stroke-width="2" opacity="0.6"/>` +
        `</g>`,
    );
  }
  // connecting trail hint
  s.add(`<path d="M28 782 C90 750 150 710 214 672 C246 652 268 640 288 624" fill="none" stroke="#bfe0fa" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 18" opacity="0.3"/>`);

  // ---- ARCTIC FOX ----
  s.add(
    `<ellipse cx="310" cy="642" rx="86" ry="14" fill="#1a3a6a" opacity="0.5"/>`,
    s.halo(316, 566, 170, "#e8f4ff", 0.34, 0.42),
    arcticFox(286, 640, 1.2, 1),
  );
  // crisp moonlit rim light on fox
  s.add(`<path d="M270 558 C296 528 342 510 392 500" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`);

  // snow crystals, sparkles & drifting snow
  s.add(dust(20702, 34, [40, 620], [560, 520], 120, ["#ffffff", "#d8eeff", "#bfe0ff"], { rMax: 3.4, sparkle: 0.4, oMin: 0.3, oMax: 0.9 }));
  s.add(dust(20703, 20, [480, 260], [160, 480], 110, ["#ffffff", "#bfe0ff"], { rMax: 2.6, sparkle: 0.35, oMin: 0.25, oMax: 0.8 }));
  s.add(scatter(20704, 30, [0, 620, 600, 800], ["#ffffff", "#d8eeff"], 1.2, 2.8, 0.25, 0.75));
  // foreground snow drift silhouettes
  s.add(
    `<path d="M-10 820 L-10 786 C40 772 92 780 132 800 L136 820 Z" fill="#16305c"/>`,
    `<path d="M610 820 L610 776 C560 762 512 772 478 796 L474 820 Z" fill="#142c58"/>`,
  );
  s.vignette(0.36, "#040a20");
}

export function card208(s: Scene): void {
  const bg = s.lin([
    [0, "#241e58"],
    [0.2, "#5a3478"],
    [0.4, "#b04a6e"],
    [0.52, "#ec6e4e"],
    [0.6, "#ffb45a"],
    [0.64, "#ffd27a"],
    [0.72, "#3f6a8a"],
    [1, "#2a3a5a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(20801, 26, [0, 0, 600, 170], ["#fff2e0", "#ffe0d0", "#d8e0ff"], { rMax: 1.8, sparkle: 0.3, sparkleR: 6 }));
  s.add(s.halo(300, 392, 320, "#ffe0a0", 0.75, 0.36));
  const sunG = s.radAt([[0, "#fffbe8"], [0.5, "#ffe27a"], [1, "#ff8a4a"]], 300, 390, 76);
  s.add(`<circle cx="300" cy="390" r="60" fill="${sunG}"/>`);
  // sunset clouds
  s.add(
    cloud(100, 220, 200, "#8a4a8e", 0.6),
    cloud(460, 190, 220, "#7a4688", 0.55),
    cloud(270, 260, 250, "#d86a7a", 0.55),
    cloud(140, 320, 230, "#ff9a6a", 0.6),
    cloud(470, 330, 210, "#ff8a6a", 0.55),
    cloud(540, 150, 170, "#603e80", 0.55),
    cloud(60, 140, 180, "#5a3a7a", 0.5),
  );
  s.add(gull(130, 190, 1.1, "#5a2f5a", 0.75, 2.6), gull(174, 170, 0.8, "#5a2f5a", 0.65, 2.6), gull(472, 228, 0.9, "#5a2f5a", 0.65, 2.6));

  // ---- SEA ----
  const sea = s.lin([
    [0, "#ffb86a"],
    [0.1, "#e88a6a"],
    [0.28, "#7a5a8e"],
    [0.55, "#2f6a8e"],
    [0.8, "#236a88"],
    [1, "#1c4a70"],
  ]);
  s.add(
    `<rect x="0" y="398" width="600" height="300" fill="${sea}"/>`,
    `<path d="M0 398 L600 398" stroke="#ffe6a8" stroke-width="4" opacity="0.7"/>`,
  );
  // sun reflection column
  for (const [ry2, rw, op] of [
    [420, 44, 0.75],
    [444, 36, 0.65],
    [470, 48, 0.55],
    [500, 34, 0.5],
    [532, 44, 0.42],
    [566, 30, 0.36],
    [600, 40, 0.3],
  ] as const) {
    s.add(`<ellipse cx="300" cy="${ry2}" rx="${rw}" ry="5" fill="#ffe6a0" opacity="${op}"/>`);
  }
  // rolling swell bands
  s.add(
    waveBand(452, 9, 160, "#8a6a9a", 0.6, 700, { opacity: 0.5 }),
    waveBand(492, 11, 180, "#3f7298", 1.4, 700, { opacity: 0.6 }),
    waveBand(534, 13, 170, "#2f6a90", 0.2, 700, { opacity: 0.7 }),
    waveBand(578, 15, 190, "#27628a", 1.8, 700, { opacity: 0.85 }),
  );
  // curling wave crests with foam
  const crest = (x: number, y: number, w: number, h: number, fill: string) =>
    `<path d="M${f(x - w)} ${f(y)} C${f(x - w * 0.4)} ${f(y - h)} ${f(x + w * 0.3)} ${f(y - h)} ${f(x + w)} ${f(y + h * 0.15)} C${f(x + w * 0.5)} ${f(y - h * 0.1)} ${f(x - w * 0.2)} ${f(y - h * 0.25)} ${f(x - w)} ${f(y)} Z" fill="${fill}"/>`;
  s.add(
    crest(150, 556, 130, 28, "#3a7a9a"),
    `<path d="M22 558 C72 532 140 532 202 552 C160 540 100 540 52 556 C92 552 138 556 172 568 C118 574 62 572 22 558 Z" fill="#e8f4f8" opacity="0.9"/>`,
    crest(470, 594, 150, 34, "#2f6f96"),
    `<path d="M326 590 C382 556 462 558 534 584 C482 570 416 570 366 586 C414 582 464 590 500 604 C436 610 374 608 326 590 Z" fill="#f4fafc" opacity="0.9"/>`,
    crest(120, 622, 150, 26, "#2a6a90"),
    `<path d="M-20 618 C34 600 96 604 146 624 C104 616 52 618 16 630 C62 630 108 640 138 652 C80 652 24 642 -20 618 Z" fill="#f4fbfd" opacity="0.85"/>`,
    crest(520, 656, 160, 28, "#236088"),
    `<path d="M374 654 C432 630 502 634 568 660 C512 650 452 652 412 666 C456 666 502 676 532 690 C470 688 414 676 374 654 Z" fill="#eef8fc" opacity="0.8"/>`,
  );
  // detail wave strokes
  s.add(
    `<path d="M40 480 C90 468 150 470 200 482 M360 466 C420 454 480 456 540 470 M260 516 C310 506 370 508 420 518 M110 606 C160 594 220 598 270 610" fill="none" stroke="#bfe0f0" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
  );

  // ---- WET BEACH / SURF ----
  const sand = s.lin([
    [0, "#e8b07a"],
    [0.16, "#d08a7a"],
    [0.4, "#9a6482"],
    [0.68, "#5a4472"],
    [1, "#231e44"],
  ]);
  s.add(
    `<path d="M0 640 C90 622 180 654 290 638 C400 622 500 648 600 630 L600 820 L0 820 Z" fill="${sand}"/>`,
    // glossy sunset reflection on wet sand
    `<ellipse cx="300" cy="708" rx="190" ry="26" fill="#ffd08a" opacity="0.28"/>`,
    `<ellipse cx="250" cy="758" rx="150" ry="18" fill="#ff9a6a" opacity="0.18"/>`,
    // foam lace along shore
    `<path d="M0 644 C70 628 140 654 220 642 C300 628 370 652 450 638 C520 626 566 644 600 634" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M20 654 C90 642 150 664 230 654 C310 642 380 664 460 650 C520 640 566 654 594 648" fill="none" stroke="#e8f8ff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`,
    `<path d="M0 700 C90 686 180 704 290 692 C400 680 500 702 600 688" fill="none" stroke="#ffd0a0" stroke-width="4" stroke-linecap="round" opacity="0.3"/>`,
    `<path d="M40 748 C130 734 220 752 320 740 C420 728 510 746 580 736" fill="none" stroke="#d8a0a0" stroke-width="4" stroke-linecap="round" opacity="0.28"/>`,
    `<ellipse cx="380" cy="712" rx="64" ry="9" fill="none" stroke="#bfe4f4" stroke-width="3" opacity="0.4"/>`,
  );
  // foam patches floating in surf
  const fr = rng(20802);
  let foam = "";
  for (let i = 0; i < 26; i++) {
    const fx = fr() * 600;
    const fy = 632 + fr() * 80;
    foam += `<ellipse cx="${f(fx)}" cy="${f(fy)}" rx="${f(10 + fr() * 26)}" ry="${f(3 + fr() * 5)}" fill="#ffffff" opacity="${f(0.3 + fr() * 0.45)}"/>`;
  }
  s.add(foam);

  // ---- BACK HORSES ----
  s.add(
    `<ellipse cx="470" cy="606" rx="90" ry="12" fill="#0e2040" opacity="0.35"/>`,
    wildHorse(474, 604, 0.66, 1, "#c8a47a", "#96704a", "#3a2a22", 1, "#f4e4c8"),
    `<path d="M420 614 C446 600 496 600 524 612 C500 618 452 620 420 614 Z" fill="#f4fbff" opacity="0.75"/>`,
    `<ellipse cx="126" cy="614" rx="96" ry="13" fill="#0e2040" opacity="0.35"/>`,
    wildHorse(128, 612, 0.78, 1, "#a8502e", "#7a3420", "#2a1812", 0, "#e8b48a"),
    `<path d="M72 624 C100 610 158 610 190 622 C160 630 106 632 72 624 Z" fill="#f4fbff" opacity="0.75"/>`,
  );
  // spray from back horses
  s.add(
    dust(20803, 22, [60, 610], [220, 590], 30, ["#ffffff", "#d8f4ff", "#ffe6d0"], { rMax: 3.4, sparkle: 0.24, oMin: 0.45, oMax: 0.9 }),
    dust(20804, 18, [420, 600], [540, 588], 26, ["#ffffff", "#d8f4ff", "#ffe6d0"], { rMax: 3, sparkle: 0.22, oMin: 0.4, oMax: 0.9 }),
  );

  // ---- HERO HORSE ----
  s.add(s.halo(306, 620, 220, "#ffd08a", 0.28, 0.42));
  // splash shadow
  s.add(`<ellipse cx="320" cy="704" rx="170" ry="26" fill="#102048" opacity="0.45"/>`);
  s.add(wildHorse(306, 702, 1.12, 1, "#5a3220", "#3a1e14", "#1c1210", 0, "#c98a5a"));
  // rim light along hero's back & mane
  s.add(
    `<path d="M310 572 C350 552 392 548 424 556" fill="none" stroke="#ffd08a" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M404 548 C382 544 356 552 334 566" fill="none" stroke="#ffb86a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
  );
  // low foam burst & splashes around hooves so the galloping legs stay readable
  s.add(
    `<path d="M122 734 C146 716 164 704 182 694 C190 712 202 724 220 732 C238 712 258 700 278 690 C284 712 298 728 318 738 C342 718 370 706 398 698 C402 718 420 734 444 742 C464 728 492 720 516 716 C506 736 480 750 444 756 C350 766 206 760 122 734 Z" fill="#eef9fc" opacity="0.66"/>`,
    `<path d="M178 746 C198 728 218 716 234 704 C244 720 258 734 276 742 C292 724 312 712 334 702 C338 722 354 738 376 746 C398 730 426 720 450 716 C440 734 414 748 380 754 C298 762 222 758 178 746 Z" fill="#ffffff" opacity="0.62"/>`,
    `<path d="M180 704 C186 684 190 668 198 656 M160 714 C170 696 178 682 188 672 M330 680 C336 660 344 648 352 638 M428 720 C438 702 446 688 456 678" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.75" stroke-dasharray="2 12"/>`,
    `<path d="M110 742 C176 762 256 760 330 754 C404 748 472 754 528 738" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`,
  );
  // spray droplets flying
  s.add(
    dust(20805, 40, [120, 700], [530, 660], 64, ["#ffffff", "#d8f4ff", "#ffe6d0", "#bfe8fa"], { rMax: 4.6, sparkle: 0.34, oMin: 0.45, oMax: 0.95 }),
    dust(20806, 18, [380, 560], [540, 500], 40, ["#ffd8a8", "#ffe6c0"], { rMax: 3, sparkle: 0.3, oMin: 0.3, oMax: 0.8 }),
  );
  // foreground foam & sand edge
  s.add(
    `<path d="M0 800 C80 780 160 794 250 784 C350 772 450 792 600 774 L600 820 L0 820 Z" fill="#eef7fc" opacity="0.55"/>`,
    `<path d="M0 800 C80 780 160 794 250 784 C350 772 450 792 600 774" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.75"/>`,
  );
  s.vignette(0.32, "#1c1038");
}

export function card209(s: Scene): void {
  const bg = s.lin([
    [0, "#0c261e"],
    [0.22, "#16422e"],
    [0.46, "#1f5836"],
    [0.7, "#17442c"],
    [1, "#071c16"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 60, 340, "#fff0b0", 0.62, 0.38));
  s.add(s.halo(300, 420, 300, "#d8e8a0", 0.16, 0.45));
  // distant grove trunks in mist
  s.add(
    `<rect x="40" y="0" width="54" height="760" fill="#3a2e4a" opacity="0.5"/>`,
    `<rect x="506" y="0" width="60" height="760" fill="#3a2e4a" opacity="0.5"/>`,
    `<rect x="150" y="0" width="34" height="720" fill="#463654" opacity="0.45"/>`,
    `<rect x="438" y="0" width="36" height="720" fill="#463654" opacity="0.45"/>`,
    `<rect x="-6" y="0" width="46" height="800" fill="#2a2638" opacity="0.7"/>`,
    `<rect x="574" y="0" width="40" height="800" fill="#2a2638" opacity="0.7"/>`,
  );
  s.add(cloudBank(470, 14, 190, "#c8d8b0", 0.6, 820, 0.22), cloudBank(610, 16, 200, "#bfd4b0", 1.8, 820, 0.2));
  // canopy top
  s.add(
    foliageCluster(60, 30, 130, ["#0a241c", "#103a28", "#144630"], 20901, 15),
    foliageCluster(300, -10, 170, ["#0c2a20", "#123e2a", "#0a241c"], 20902, 17),
    foliageCluster(546, 36, 130, ["#0a241c", "#103a28", "#144630"], 20903, 15),
  );
  // ---- SUN BEAMS ----
  s.add(
    lightShaft(s, [[220, 30], [300, 30], [250, 720], [40, 680]], "#fff2b8", 0.4, 16),
    lightShaft(s, [[300, 20], [360, 20], [470, 740], [290, 760]], "#ffeaa0", 0.36, 16),
    lightShaft(s, [[360, 20], [420, 20], [620, 560], [500, 620]], "#fff2c0", 0.28, 16),
    lightShaft(s, [[180, 30], [230, 30], [100, 560], [-20, 520]], "#e8f2b0", 0.22, 16),
  );

  // ---- GIANT SEQUOIA TRUNK ----
  const trunkD = "M150 824 C180 748 198 654 208 500 C216 350 232 190 246 -12 L378 -12 C388 190 396 350 402 500 C410 654 428 748 462 824 Z";
  const trunkG = s.linAt([[0, "#4a2a1c"], [0.28, "#7a4024"], [0.55, "#a05a30"], [0.8, "#c47842"], [1, "#6a3820"]], 150, 0, 470, 800);
  const trunkClip = s.clipRaw(`<path d="${trunkD}"/>`);
  const br = rng(20904);
  let bark = "";
  for (let i = 0; i < 13; i++) {
    const bx = 178 + i * 22 + br() * 6;
    const w = 3 + br() * 5;
    bark += `<path d="M${f(bx)} -10 C${f(bx - 14 + br() * 20)} 180 ${f(bx + 10 - br() * 22)} 420 ${f(bx - 10 + br() * 26)} 640 C${f(bx - 14)} 720 ${f(bx - 20 + br() * 12)} 780 ${f(bx - 30)} 830" fill="none" stroke="${i % 3 === 0 ? "#3a2016" : i % 3 === 1 ? "#e0a060" : "#5a2e1c"}" stroke-width="${f(w)}" opacity="${i % 3 === 1 ? 0.35 : 0.55}"/>`;
  }
  let knots = "";
  for (const [kx, ky, kr] of [
    [286, 462, 15],
    [346, 212, 12],
    [254, 626, 17],
    [364, 566, 13],
    [322, 736, 16],
  ] as const) {
    knots += `<ellipse cx="${kx}" cy="${ky}" rx="${kr}" ry="${f(kr * 1.4)}" fill="#3a2016" opacity="0.7"/><ellipse cx="${kx}" cy="${ky}" rx="${f(kr * 0.6)}" ry="${f(kr * 0.86)}" fill="#24120e" opacity="0.75"/><path d="M${kx - kr} ${ky - kr * 0.4} C${kx - kr * 1.3} ${ky + kr * 0.6} ${kx - kr * 0.6} ${ky + kr * 1.5} ${kx} ${ky + kr * 1.7}" fill="none" stroke="#c47842" stroke-width="3" opacity="0.4"/>`;
  }
  s.add(
    `<path d="${trunkD}" fill="${trunkG}"/>`,
    `<g clip-path="${trunkClip}">${bark}${knots}` +
      // warm sunlit side & cool shade
      `<path d="M250 -10 C236 190 222 350 214 500 C204 654 188 748 160 824 L208 824 C232 742 246 650 254 500 C262 350 274 190 286 -10 Z" fill="#ffe0a0" opacity="0.28"/>` +
      `<path d="M380 -10 C388 190 396 350 402 500 C410 654 428 748 456 824 L410 824 C392 742 380 650 376 500 C372 350 364 190 354 -10 Z" fill="#2c1812" opacity="0.35"/>` +
      `</g>`,
    // root flares
    `<path d="M164 758 C136 780 104 800 66 824 L160 824 C176 804 190 780 202 752 Z" fill="#5a301e"/>`,
    `<path d="M440 752 C468 778 506 800 552 824 L456 824 C438 802 422 780 412 754 Z" fill="#4a281a"/>`,
    `<path d="M204 760 C182 790 170 808 160 824 L204 824 C210 804 214 784 214 766 Z" fill="#3a2016"/>`,
    `<path d="M408 760 C430 786 444 806 456 824 L408 824 C402 802 398 782 398 766 Z" fill="#2e1812"/>`,
    // sunlit rim on trunk right edge
    `<path d="M378 -10 C388 190 396 350 402 500 C410 654 428 748 462 824" fill="none" stroke="#ffd88a" stroke-width="7" opacity="0.7"/>`,
    `<path d="M250 -10 C238 170 226 330 216 470" fill="none" stroke="#ffc878" stroke-width="4" opacity="0.5"/>`,
  );
  // big branches
  s.add(
    `<path d="M250 168 C200 140 150 122 92 120 C140 148 190 170 242 196 Z" fill="#5a3020"/>`,
    `<path d="M384 132 C436 108 490 96 548 100 C500 126 448 146 390 164 Z" fill="#4a281a"/>`,
    `<path d="M252 168 C200 140 150 122 92 120" fill="none" stroke="#d08a50" stroke-width="5" opacity="0.5"/>`,
    foliageCluster(110, 86, 74, ["#123e2a", "#1c5634", "#0e3424"], 20905, 11),
    foliageCluster(528, 72, 80, ["#123e2a", "#1c5634", "#0e3424"], 20906, 12),
    foliageCluster(320, 34, 90, ["#144630", "#1e6038", "#0e3424"], 20907, 12),
  );

  // extra foreground light shafts crossing the trunk
  s.add(
    lightShaft(s, [[286, 10], [346, 10], [228, 612], [118, 566]], "#fff2b8", 0.3, 11),
    lightShaft(s, [[356, 10], [408, 10], [552, 600], [442, 648]], "#ffeaa0", 0.26, 11),
    lightShaft(s, [[246, 12], [280, 12], [120, 460], [40, 420]], "#fff6c8", 0.22, 11),
  );

  // ---- HIDDEN TREEHOUSE / LOOKOUT ----
  s.add(s.halo(402, 366, 130, "#ffc860", 0.55, 0.36));
  // support brackets & deck
  s.add(
    `<path d="M322 404 L322 434 L346 404 Z M486 404 L486 436 L462 404 Z" fill="#3a2418"/>`,
    `<rect x="318" y="392" width="172" height="14" rx="4" fill="#6a4628"/>`,
    `<rect x="318" y="392" width="172" height="5" rx="2" fill="#c48a52" opacity="0.7"/>`,
    `<path d="M330 406 L330 420 M350 406 L350 420 M370 406 L370 420 M390 406 L390 420" stroke="#3a2418" stroke-width="4" opacity="0.5"/>`,
    // cabin body (logs)
    `<rect x="354" y="332" width="96" height="60" rx="4" fill="#8a5a34"/>`,
    `<path d="M354 344 L450 344 M354 356 L450 356 M354 368 L450 368 M354 380 L450 380" stroke="#5a3820" stroke-width="4" opacity="0.75"/>`,
    `<path d="M374 332 L374 392 M398 332 L398 392 M422 332 L422 392" stroke="#5a3820" stroke-width="3" opacity="0.4"/>`,
    // roof
    `<path d="M332 338 L402 288 L472 338 C462 344 450 344 442 338 L402 306 L362 338 C354 344 342 344 332 338 Z" fill="#4a3024"/>`,
    `<path d="M346 332 L402 296 L458 332" fill="none" stroke="#d88a4a" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M358 322 L446 322 M372 310 L432 310 M388 300 L418 300" stroke="#2c1c16" stroke-width="3" opacity="0.5"/>`,
    // chimney + smoke
    `<rect x="428" y="286" width="16" height="34" rx="3" fill="#6a4a3a"/><rect x="424" y="282" width="24" height="8" rx="3" fill="#8a6a52"/>`,
    `<path d="M436 280 C430 262 448 250 440 232 C436 220 448 210 444 194" fill="none" stroke="#e8dcc8" stroke-width="8" stroke-linecap="round" opacity="0.38" filter="${s.blur(3)}"/>`,
    // glowing round window
    `<circle cx="402" cy="360" r="17" fill="#ffe6a0"/><circle cx="402" cy="360" r="17" fill="none" stroke="#5a3820" stroke-width="5"/>`,
    `<path d="M402 343 L402 377 M385 360 L419 360" stroke="#5a3820" stroke-width="3.4"/>`,
    `<circle cx="402" cy="360" r="10" fill="#fff6d0" opacity="0.8"/>`,
    // small window & door
    `<rect x="366" y="350" width="16" height="20" rx="3" fill="#ffd884" stroke="#5a3820" stroke-width="3.4"/>`,
    `<rect x="430" y="354" width="14" height="38" rx="2" fill="#4a2c1c"/><circle cx="440" cy="374" r="2.4" fill="#ffd166"/>`,
    // railing on deck
    `<path d="M452 392 L452 368 M466 392 L466 368 M480 392 L480 368" stroke="#6a4628" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M448 372 L486 372" stroke="#8a5e38" stroke-width="5" stroke-linecap="round"/>`,
    // ladder rungs down the trunk
    `<path d="M352 408 L344 566 M380 408 L372 566" stroke="#5a3c24" stroke-width="5" opacity="0.8"/>`,
    `<path d="M351 430 L379 430 M349 456 L377 456 M348 482 L376 482 M347 508 L375 508 M345 534 L373 534 M344 558 L372 558" stroke="#c89a5a" stroke-width="5" stroke-linecap="round"/>`,
    // hanging lantern
    `<path d="M474 406 L474 424" stroke="#c9a25a" stroke-width="2.6"/>`,
    `<rect x="466" y="424" width="16" height="22" rx="5" fill="#ffe08a" stroke="#8a5a2a" stroke-width="2.6"/>`,
    `<circle cx="474" cy="435" r="4.4" fill="#fffbe0"/>`,
  );

  // ---- CIRCULATING BIRDS ----
  s.add(
    birdSil(250, 252, 0.98, "#1c3440", 0.9, -12),
    birdSil(292, 208, 0.72, "#2a4650", 0.85, 6),
    birdSil(344, 268, 0.62, "#2a4650", 0.8, 14),
    birdSil(490, 252, 0.86, "#1c3440", 0.85, 10),
    birdSil(206, 322, 0.6, "#2a4650", 0.75, -6),
    birdSil(520, 330, 0.56, "#2a4650", 0.75, 8),
    birdSil(452, 200, 0.54, "#1c3440", 0.75, -10),
  );
  // curtains of light particles in the beams
  s.add(dust(20908, 50, [140, 120], [480, 700], 150, ["#fff2b8", "#ffe08a", "#ffffff", "#d8ffb8"], { rMax: 3.2, sparkle: 0.36, oMin: 0.25, oMax: 0.9 }));
  s.add(dust(20909, 26, [280, 120], [350, 520], 100, ["#fffbe0", "#ffeaa0"], { rMax: 2.6, sparkle: 0.3, oMin: 0.3, oMax: 0.85 }));

  // ---- FERN & FOREST FLOOR FOREGROUND ----
  s.add(
    ridge([[0, 742], [120, 720], [250, 744], [390, 716], [520, 740], [600, 724]], s.lin([[0, "#1c4a2c"], [0.5, "#143a24"], [1, "#08201a"]]), 820),
    ridge([[0, 792], [160, 766], [330, 790], [480, 764], [600, 784]], s.lin([[0, "#123822"], [1, "#061812"]]), 820),
    fern(46, 806, 168, -60, "#1f6a3a", "#7fd08a"),
    fern(120, 812, 130, -84, "#185a34", "#6fc07a"),
    fern(560, 806, 176, -120, "#1f6a3a", "#7fd08a"),
    fern(484, 812, 132, -96, "#185a34", "#6fc07a"),
    fern(222, 816, 96, -56, "#236a3e", "#8fe09a"),
    fern(392, 816, 98, -124, "#236a3e", "#8fe09a"),
    grassTuft(300, 810, 46, "#1a4a30", rng(20910)),
    grassTuft(20, 812, 52, "#143e2a", rng(20911)),
    grassTuft(588, 812, 52, "#143e2a", rng(20912)),
    // sorrel flowers & tiny mushrooms at base
    wildflower(88, 794, 40, 10, "#fff0f4", "#ffd166", "#2f6a3a", 6, 6),
    wildflower(516, 792, 38, 9, "#fff0f4", "#ffd166", "#2f6a3a", 6, -6),
    `<ellipse cx="262" cy="790" rx="16" ry="6" fill="#e8553a"/><ellipse cx="262" cy="786" rx="16" ry="6" fill="#f47a4a"/>`,
    `<ellipse cx="386" cy="796" rx="12" ry="5" fill="#e8553a"/><ellipse cx="386" cy="793" rx="12" ry="5" fill="#f47a4a"/>`,
  );
  s.add(cloudBank(780, 14, 180, "#d8e8c0", 0.9, 820, 0.16));
  s.vignette(0.36, "#04120e");
}

export function card210(s: Scene): void {
  const bg = s.lin([
    [0, "#8fdce8"],
    [0.22, "#c4eedd"],
    [0.42, "#f0f4cf"],
    [0.56, "#bfe8d8"],
    [0.72, "#5fc0d0"],
    [1, "#0c4f76"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(478, 96, 300, "#fff6c8", 0.75, 0.36));
  s.add(
    cloud(120, 120, 200, "#ffffff", 0.65),
    cloud(320, 80, 190, "#fffbe8", 0.55),
    cloud(520, 160, 180, "#ffffff", 0.6),
    cloud(240, 200, 220, "#fff6e0", 0.45),
  );
  s.add(gull(150, 160, 1.0, "#4a6a78", 0.65, 2.6), gull(196, 140, 0.74, "#4a6a78", 0.55, 2.6));
  // distant hills & tree line
  s.add(
    ridge([[0, 364], [100, 330], [220, 352], [330, 320], [460, 346], [600, 326]], s.lin([[0, "#7fb890"], [1, "#4f8a6a"]]), 560, { opacity: 0.85 }),
    ridge([[0, 410], [120, 382], [250, 404], [380, 376], [510, 400], [600, 384]], s.lin([[0, "#5f9e6a"], [1, "#366a4e"]]), 620, { opacity: 0.9 }),
  );
  for (const [tx, ty, th, tr, ci] of [
    [60, 430, 56, 40, 0],
    [140, 424, 46, 34, 1],
    [470, 424, 52, 38, 2],
    [548, 432, 60, 42, 0],
    [330, 414, 40, 30, 1],
  ] as const) {
    const cols: Array<[string, string, string]> = [
      ["#3f6a4a", "#3f8a5a", "#7fc07a"],
      ["#4a5a3a", "#5f9a4a", "#a8d47a"],
      ["#3a5e46", "#2f7a56", "#6fb88a"],
    ];
    const [trunk, can, light] = cols[ci];
    s.add(roundTree(tx, ty, th, tr, trunk, can, light));
  }
  // sun rays
  s.add(
    lightShaft(s, [[430, 0], [500, 0], [330, 520], [180, 480]], "#fff6c8", 0.34, 14),
    lightShaft(s, [[490, 0], [560, 0], [520, 540], [390, 540]], "#fff2b8", 0.24, 14),
  );
  // far bank grass & reeds
  s.add(
    ridge([[0, 458], [100, 444], [220, 458], [340, 442], [470, 458], [600, 444]], s.lin([[0, "#5fae4e"], [0.5, "#3a8a46"], [1, "#1c5e40"]]), 520),
    `<path d="M0 458 C100 444 220 458 340 442 C470 458 600 444 600 444" fill="none" stroke="#b8ec8a" stroke-width="5" opacity="0.6"/>`,
  );
  // reeds on far bank
  for (const [rx, rh, lean] of [
    [420, 88, 14],
    [436, 104, -8],
    [452, 78, 10],
    [532, 96, -12],
    [548, 112, 8],
    [564, 84, -6],
    [34, 90, 10],
    [50, 104, -8],
  ] as const) {
    s.add(
      `<path d="M${rx} 456 Q${f(rx + lean * 0.5)} ${f(456 - rh * 0.5)} ${rx + lean} ${456 - rh}" fill="none" stroke="#4f8a3a" stroke-width="4" stroke-linecap="round"/>`,
      `<rect x="${f(rx + lean - 4)}" y="${f(456 - rh - 16)}" width="8" height="24" rx="4" fill="#7a5230"/>`,
    );
  }

  // ---- RIVER ----
  const river = s.lin([
    [0, "#bff0e4"],
    [0.14, "#6fd6d8"],
    [0.4, "#2fa8c4"],
    [0.7, "#167a9e"],
    [1, "#0a4c74"],
  ]);
  s.add(
    waveBand(486, 6, 200, river, 0.4, 820),
    // sun reflection & ripples
    `<ellipse cx="410" cy="524" rx="90" ry="12" fill="#fff8d0" opacity="0.45"/>`,
    `<path d="M240 520 C286 510 330 514 366 522 M40 540 C86 532 128 534 164 542 M420 556 C470 546 520 548 566 558 M120 590 C170 578 214 582 252 592 M390 600 C440 590 490 594 534 604" fill="none" stroke="#e8fffa" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M180 636 C230 624 274 628 312 638 M430 654 C476 644 520 648 558 660 M40 672 C92 660 140 664 180 676 M470 716 C520 704 560 708 592 718" fill="none" stroke="#c8f4f6" stroke-width="4.4" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M60 732 C120 718 170 724 216 734 M330 762 C390 750 440 754 488 766" fill="none" stroke="#a8e4f0" stroke-width="4" stroke-linecap="round" opacity="0.42"/>`,
  );

  // ---- MOSSY SLIDE BANK (hero slope) ----
  const bankD = "M-10 430 C60 428 138 446 200 486 C252 520 302 570 352 630 C376 656 402 672 428 690 L386 736 C312 700 246 648 184 594 C114 534 52 510 -10 526 Z";
  const bankG = s.linAt([[0, "#8fd65a"], [0.3, "#5fae48"], [0.65, "#3a8238"], [1, "#1c4f2c"]], 60, 440, 330, 700);
  s.add(
    `<ellipse cx="250" cy="650" rx="210" ry="54" fill="#0a3a52" opacity="0.4" transform="rotate(38 250 650)"/>`,
    `<path d="${bankD}" fill="${bankG}"/>`,
    // shaded underside of bank
    `<path d="M-10 526 C52 510 114 534 184 594 C246 648 312 700 386 736 L368 760 C292 720 224 664 158 606 C96 552 42 532 -10 546 Z" fill="#123e28" opacity="0.7"/>`,
    // top rim highlight
    `<path d="M-10 430 C60 428 138 446 200 486 C252 520 302 570 352 630 C376 656 402 672 428 690" fill="none" stroke="#d8f88a" stroke-width="7" stroke-linecap="round" opacity="0.75"/>`,
    // worn slide chute (smooth lighter strip)
    `<path d="M96 474 C160 506 228 560 292 616 C318 640 342 656 368 670" fill="none" stroke="#c8e89a" stroke-width="42" stroke-linecap="round" opacity="0.28"/>`,
    `<path d="M104 476 C166 508 232 562 296 618 C322 642 346 658 372 672" fill="none" stroke="#e0f6b8" stroke-width="10" stroke-linecap="round" opacity="0.4"/>`,
    // moss tufts & clover dots
    `<path d="M40 462 C66 454 96 462 118 480 M180 522 C202 534 218 552 232 572 M278 618 C292 634 306 648 324 660" fill="none" stroke="#3a8a3a" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`,
  );
  const br = rng(21001);
  let mossDots = "";
  for (let i = 0; i < 24; i++) {
    const t = 0.08 + br() * 0.86;
    const bx = 6 + t * 380 + (br() - 0.5) * 70;
    const by = 448 + t * 250 - t * 60 + (br() - 0.5) * 46;
    mossDots += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(2.4 + br() * 4)}" fill="${i % 3 === 0 ? "#e0ff9a" : i % 3 === 1 ? "#2f7a34" : "#f4ffd0"}" opacity="${f(0.4 + br() * 0.45)}"/>`;
  }
  s.add(mossDots);
  // little flowers & grass on bank
  s.add(
    wildflower(60, 456, 30, 9, "#ffe066", "#f47a3a", "#3a8238", 6, 6),
    wildflower(150, 500, 26, 8, "#fff0f6", "#ffe066", "#3a8238", 6, -6),
    wildflower(196, 534, 24, 7, "#b88ae0", "#ffe066", "#3a8238", 6, 5),
    grassTuft(30, 476, 34, "#3a8a3a", br),
    grassTuft(128, 482, 30, "#4f9e46", br),
    grassTuft(242, 578, 28, "#2f7a34", br),
  );

  // ---- OTTER sliding into the river ----
  // splash crown where otter enters water
  s.add(s.halo(398, 690, 130, "#e8fdff", 0.4, 0.4));
  s.add(
    `<g transform="translate(42 24)">` +
      `<path d="M334 700 C342 666 360 642 380 624 C386 652 396 672 410 684 C420 654 440 632 462 618 C464 650 474 676 492 690 C482 702 450 712 410 712 C376 712 350 708 334 700 Z" fill="#e8fbff" opacity="0.85"/>` +
      `<path d="M356 706 C364 678 378 658 394 642 C400 664 410 682 424 692 C434 668 450 650 468 638 C462 664 456 686 446 704 C420 712 382 714 356 706 Z" fill="#ffffff" opacity="0.8"/>` +
      `</g>`,
    `<ellipse cx="434" cy="708" rx="104" ry="20" fill="none" stroke="#ffffff" stroke-width="5" opacity="0.7"/>`,
    `<ellipse cx="436" cy="726" rx="138" ry="22" fill="none" stroke="#d4f8fc" stroke-width="4" opacity="0.5"/>`,
    `<ellipse cx="438" cy="754" rx="166" ry="24" fill="none" stroke="#bfeef6" stroke-width="3.4" opacity="0.36"/>`,
  );
  // motion streaks on the chute
  s.add(
    `<path d="M160 556 C210 600 258 642 316 682 M188 570 C232 610 274 648 330 688 M214 588 C254 624 292 660 346 694" fill="none" stroke="#e8ffc0" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 22" opacity="0.6"/>`,
  );
  // the otter
  s.add(
    `<ellipse cx="266" cy="618" rx="80" ry="22" fill="#123e28" opacity="0.45" transform="rotate(38 266 618)"/>`,
    slidingOtter(274, 584, 0.98, 37, 1),
  );
  // wet highlight on otter
  s.add(`<path d="M252 558 C276 566 302 580 324 600" fill="none" stroke="#f0d8a8" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`);
  // flying droplets & spray from entry
  s.add(
    dust(21002, 40, [350, 690], [470, 640], 56, ["#ffffff", "#d8f8ff", "#bfeef8", "#f4ffd8"], { rMax: 4.6, sparkle: 0.34, oMin: 0.5, oMax: 0.96 }),
    dust(21003, 22, [330, 672], [380, 610], 40, ["#ffffff", "#d8f8ff"], { rMax: 3.4, sparkle: 0.3, oMin: 0.45, oMax: 0.92 }),
  );

  // ---- SILVER FISH in foreground water ----
  s.add(
    // splash of leaping fish
    `<path d="M466 716 C474 700 486 686 500 676 C500 694 508 706 520 712 C506 720 484 722 466 716 Z" fill="#e8fbff" opacity="0.75"/>`,
    fish(482, 652, 86, "#cfe0ec", "#6fa8c8", { belly: "#ffffff", stripe: "#f4a08a", rot: -26, flip: 1, eye: "#1a2434" }),
    fish(494, 728, 62, "#d8e8f0", "#7ab0cc", { belly: "#ffffff", stripe: "#8fd0e0", rot: 18, flip: -1, eye: "#1a2434" }),
    fish(334, 756, 56, "#cfe0ec", "#6fa8c8", { belly: "#ffffff", stripe: "#f4a08a", rot: 10, flip: 1, eye: "#1a2434" }),
    `<path d="M456 634 C470 636 486 642 502 652" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10" opacity="0.8"/>`,
    `<ellipse cx="494" cy="700" rx="40" ry="9" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.6"/>`,
    dust(21004, 18, [460, 668], [530, 648], 30, ["#ffffff", "#d8f8ff"], { rMax: 3.4, sparkle: 0.3, oMin: 0.5, oMax: 0.95 }),
  );

  // ---- FOREGROUND SMOOTH RIVER STONES ----
  s.add(
    `<ellipse cx="108" cy="762" rx="96" ry="46" fill="#2a4a60"/>`,
    `<ellipse cx="92" cy="748" rx="76" ry="32" fill="#4a7088"/>`,
    `<ellipse cx="68" cy="736" rx="36" ry="13" fill="#9fc4d8" opacity="0.6"/>`,
    `<ellipse cx="196" cy="798" rx="70" ry="28" fill="#243f56"/>`,
    `<ellipse cx="190" cy="788" rx="50" ry="18" fill="#436a82"/>`,
    `<ellipse cx="178" cy="780" rx="24" ry="8" fill="#8fb8cc" opacity="0.55"/>`,
    `<ellipse cx="540" cy="792" rx="104" ry="44" fill="#26465c"/>`,
    `<ellipse cx="556" cy="776" rx="82" ry="32" fill="#436a82"/>`,
    `<ellipse cx="574" cy="764" rx="36" ry="12" fill="#9fc4d8" opacity="0.55"/>`,
    `<ellipse cx="426" cy="798" rx="56" ry="22" fill="#1f3a50"/>`,
    `<ellipse cx="424" cy="790" rx="38" ry="13" fill="#3a6078"/>`,
  );
  // water sparkles
  s.add(dust(21005, 54, [20, 500], [580, 760], 180, ["#ffffff", "#fff6c8", "#d8f8ff"], { rMax: 3.4, sparkle: 0.44, oMin: 0.4, oMax: 0.95 }));
  // reeds & cattails foreground right, lily left
  const cr = rng(21006);
  s.add(
    `<path d="M530 810 C540 760 524 720 544 680 M548 812 C560 764 544 728 562 690 M512 812 C508 770 524 742 508 712 M572 810 C580 772 564 744 582 716" fill="none" stroke="#2f6a3a" stroke-width="7" stroke-linecap="round"/>`,
    `<rect x="540" y="658" width="13" height="36" rx="6.5" fill="#6a4024"/><rect x="555" y="668" width="12" height="34" rx="6" fill="#7a4a2a"/><rect x="502" y="688" width="11" height="32" rx="5.5" fill="#6a4024"/>`,
    `<ellipse cx="52" cy="708" rx="40" ry="15" fill="#2f8a5a"/><path d="M52 708 L90 702" stroke="#0e4a3a" stroke-width="3"/>`,
    flowerHead(50, 696, 15, "#fff0f6", "#ffe066", 9, 12),
    grassTuft(580, 812, 54, "#2a6036", cr),
    grassTuft(22, 812, 46, "#2a6036", cr),
    fern(596, 804, 110, -116, "#2a7040", "#8fd48a"),
    fern(6, 804, 100, -64, "#236438", "#7fc87a"),
  );
  // dragonfly
  s.add(
    `<g transform="translate(386 452) rotate(-14)">` +
      `<ellipse cx="-18" cy="-5" rx="20" ry="6" fill="#d8f8ff" opacity="0.7" transform="rotate(-16 -18 -5)"/>` +
      `<ellipse cx="18" cy="-5" rx="20" ry="6" fill="#d8f8ff" opacity="0.7" transform="rotate(16 18 -5)"/>` +
      `<ellipse cx="-16" cy="4" rx="16" ry="5" fill="#bfeef8" opacity="0.6" transform="rotate(12 -16 4)"/>` +
      `<ellipse cx="16" cy="4" rx="16" ry="5" fill="#bfeef8" opacity="0.6" transform="rotate(-12 16 4)"/>` +
      `<ellipse cx="0" cy="0" rx="4" ry="16" fill="#2a8a9a"/><circle cx="0" cy="-17" r="5" fill="#2f9ab0"/><circle cx="-2" cy="-19" r="1.8" fill="#1a2434"/>` +
      `</g>`,
  );
  s.vignette(0.28, "#062a3c");
}

export const wildA: Array<(s: Scene) => void> = [
  card193,
  card194,
  card195,
  card196,
  card197,
  card198,
  card199,
  card200,
  card201,
  card202,
  card203,
  card204,
  card205,
  card206,
  card207,
  card208,
  card209,
  card210,
];

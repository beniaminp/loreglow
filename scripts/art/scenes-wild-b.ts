/**
 * Wild Earth expansion: cards 211–228.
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

/** Curved fern frond with paired leaflets. */
function fern(x: number, y: number, len: number, ang: number, fill: string, fill2: string, stem: string, pairs = 9): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})">`;
  const curve = len * 0.2;
  g += `<path d="M0 0 Q${f(len * 0.5)} ${f(-curve)} ${f(len)} ${f(-curve * 1.15)}" fill="none" stroke="${stem}" stroke-width="${f(Math.max(2, len * 0.035))}" stroke-linecap="round"/>`;
  for (let i = 0; i < pairs; i++) {
    const t = 0.12 + (i / pairs) * 0.8;
    const px = len * t;
    const py = -4 * curve * t * (1 - t) * 0.98 - curve * 0.1 * t;
    const ll = len * 0.3 * Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.08)) * (0.7 + 0.3 * (1 - t));
    const c = i % 2 === 0 ? fill : fill2;
    g += `<ellipse cx="${f(px + ll * 0.12)}" cy="${f(py - ll * 0.42)}" rx="${f(ll * 0.52)}" ry="${f(ll * 0.17)}" fill="${c}" transform="rotate(-52 ${f(px + ll * 0.12)} ${f(py - ll * 0.42)})"/>`;
    g += `<ellipse cx="${f(px + ll * 0.12)}" cy="${f(py + ll * 0.42)}" rx="${f(ll * 0.52)}" ry="${f(ll * 0.17)}" fill="${c}" transform="rotate(52 ${f(px + ll * 0.12)} ${f(py + ll * 0.42)})"/>`;
  }
  g += `</g>`;
  return g;
}

/** Rounded mossy rock with highlight cap. */
function mossRock(x: number, y: number, w: number, h: number, rock: string, moss: string, light: string): string {
  return (
    `<g>` +
    `<path d="M${f(x - w / 2)} ${f(y)} C${f(x - w * 0.56)} ${f(y - h * 0.68)} ${f(x - w * 0.26)} ${f(y - h)} ${f(x + w * 0.04)} ${f(y - h * 0.94)} C${f(x + w * 0.3)} ${f(y - h * 0.9)} ${f(x + w * 0.54)} ${f(y - h * 0.5)} ${f(x + w / 2)} ${f(y)} Z" fill="${rock}"/>` +
    `<path d="M${f(x - w * 0.46)} ${f(y - h * 0.5)} C${f(x - w * 0.36)} ${f(y - h * 0.78)} ${f(x - w * 0.08)} ${f(y - h * 0.9)} ${f(x + w * 0.12)} ${f(y - h * 0.86)} C${f(x + w * 0.3)} ${f(y - h * 0.8)} ${f(x + w * 0.42)} ${f(y - h * 0.62)} ${f(x + w * 0.44)} ${f(y - h * 0.48)} C${f(x + w * 0.28)} ${f(y - h * 0.62)} ${f(x + w * 0.02)} ${f(y - h * 0.7)} ${f(x - w * 0.2)} ${f(y - h * 0.62)} C${f(x - w * 0.3)} ${f(y - h * 0.58)} ${f(x - w * 0.4)} ${f(y - h * 0.52)} ${f(x - w * 0.46)} ${f(y - h * 0.5)} Z" fill="${moss}"/>` +
    `<ellipse cx="${f(x - w * 0.16)}" cy="${f(y - h * 0.76)}" rx="${f(w * 0.16)}" ry="${f(h * 0.09)}" fill="${light}" opacity="0.45"/>` +
    `</g>`
  );
}

/** Small tropical leaf fan pinned at a point. */
function leafFan(x: number, y: number, len: number, angles: number[], fill: string, vein: string): string {
  return angles.map((a) => leaf(x, y, len, a, fill, vein)).join("");
}

/* ================================================================== */
/* 211 — The Sandstorm Secret                                          */
/* ================================================================== */

export function card211(s: Scene): void {
  const bg = s.lin([
    [0, "#2c1626"],
    [0.24, "#6e3028"],
    [0.5, "#bd6334"],
    [0.74, "#e99a4a"],
    [1, "#f8d48e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);

  // hazy storm sun
  s.add(s.halo(132, 152, 210, "#ffd37a", 0.65, 0.32));
  s.add(`<circle cx="132" cy="152" r="44" fill="#ffe3a6" opacity="0.92" filter="${s.blur(2)}"/>`);

  // swirling sand bands in the sky
  const sandBlur = s.blur(5);
  s.add(
    `<g fill="none" stroke-linecap="round" filter="${sandBlur}">` +
      `<path d="M-40 232 C 90 120 250 96 420 140 C 520 166 560 210 650 190" stroke="#f3bd6c" stroke-width="34" opacity="0.38"/>` +
      `<path d="M-30 300 C 120 206 300 196 470 236 C 540 252 590 286 640 276" stroke="#ffd58e" stroke-width="20" opacity="0.34"/>` +
      `<path d="M40 86 C 140 44 240 56 330 96" stroke="#e8994f" stroke-width="18" opacity="0.4"/>` +
      `<path d="M-20 388 C 110 330 230 322 360 352" stroke="#ffe1a6" stroke-width="14" opacity="0.28"/>` +
      `</g>`,
  );
  // wind curls
  for (const [cx, cy, rr, op] of [
    [150, 160, 78, 0.34],
    [150, 160, 54, 0.3],
    [486, 118, 44, 0.28],
    [66, 332, 46, 0.26],
  ] as const) {
    s.add(
      `<path d="M${f(cx - rr)} ${f(cy)} A${rr} ${rr * 0.82} 0 1 1 ${f(cx + rr * 0.4)} ${f(cy + rr * 0.62)}" fill="none" stroke="#ffe0a4" stroke-width="${f(rr * 0.14)}" stroke-linecap="round" opacity="${op}" filter="${s.blur(2)}"/>`,
    );
  }
  s.add(scatter(2111, 46, [20, 40, 580, 380], ["#ffe2a8", "#f7c174", "#fff0c8"], 1, 2.6, 0.25, 0.75));

  // distant dunes and buried ruins
  s.add(ridge([[0, 556], [90, 528], [190, 546], [300, 518], [420, 544], [520, 524], [600, 542]], "#c0733c", 820, { opacity: 0.8 }));
  // far pyramid & broken columns
  s.add(
    poly([[26, 548], [96, 470], [166, 548]], "#8f4a2c", 'opacity="0.75"'),
    poly([[96, 470], [166, 548], [126, 548]], "#6e3524", 'opacity="0.55"'),
    `<rect x="184" y="472" width="16" height="80" fill="#7c4029" opacity="0.7"/>`,
    `<rect x="176" y="466" width="32" height="10" rx="3" fill="#7c4029" opacity="0.7"/>`,
    `<rect x="540" y="482" width="18" height="72" fill="#7c4029" opacity="0.65"/>`,
    `<path d="M530 482 L549 468 L568 482 Z" fill="#7c4029" opacity="0.65"/>`,
    poly([[476, 552], [516, 506], [556, 552]], "#8f4a2c", 'opacity="0.5"'),
  );
  s.add(ridge([[0, 612], [110, 588], [230, 606], [360, 584], [480, 602], [600, 580]], s.lin([[0, "#c97c40"], [1, "#96502c"]]), 820));

  // glow behind the ancient doorway
  s.add(s.halo(404, 470, 290, "#ffd166", 0.72, 0.36));
  s.add(s.halo(404, 470, 170, "#fff3c4", 0.8, 0.36));

  // ruined wall / pylon with glowing doorway (center-right)
  const stone = s.linAt([[0, "#b9794a"], [0.45, "#8f5632"], [1, "#5f3422"]], 300, 300, 500, 680);
  const stoneD = s.linAt([[0, "#8d5634"], [1, "#4c281c"]], 300, 300, 500, 680);
  const stoneL = "#d79a62";
  // right wing wall
  s.add(`<path d="M476 388 L600 404 L600 676 L476 664 Z" fill="${stoneD}"/>`);
  s.add(`<path d="M476 388 L600 404 L600 422 L476 408 Z" fill="${stoneL}" opacity="0.55"/>`);
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 4; c++) {
      const bx = 486 + c * 28 + (r % 2) * 10;
      const by = 424 + r * 46;
      s.add(`<rect x="${bx}" y="${by}" width="24" height="38" rx="2" fill="none" stroke="#3f2018" stroke-width="1.6" opacity="0.35"/>`);
    }
  }
  // pylon body (two massive pillars + lintel)
  s.add(`<rect x="310" y="336" width="188" height="348" rx="6" fill="${stone}"/>`);
  // facade shading
  s.add(`<rect x="310" y="336" width="26" height="348" fill="#5a3020" opacity="0.35"/>`);
  s.add(`<rect x="310" y="336" width="188" height="18" fill="${stoneL}" opacity="0.5"/>`);
  // lintel cornice
  s.add(`<path d="M292 304 L516 304 L504 344 L304 344 Z" fill="${stone}"/>`);
  s.add(`<path d="M292 304 L516 304 L512 314 L296 314 Z" fill="${stoneL}" opacity="0.65"/>`);
  s.add(`<path d="M516 304 C 532 288 546 286 560 296 C 544 296 534 304 526 318 Z" fill="${stone}"/>`);
  // carved winged sun emblem on lintel
  const emblem = "#ffd978";
  const eGlow = s.glow(5, 2);
  s.add(
    `<g filter="${eGlow}">` +
      `<circle cx="404" cy="326" r="12" fill="${emblem}"/>` +
      `<path d="M392 326 C 360 310 330 310 304 322 C 334 322 360 330 390 336 Z" fill="${emblem}"/>` +
      `<path d="M416 326 C 448 310 478 310 504 322 C 474 322 448 330 418 336 Z" fill="${emblem}"/>` +
      `<path d="M388 332 C 356 328 334 334 316 346 C 342 342 364 342 390 342 Z" fill="${emblem}" opacity="0.8"/>` +
      `<path d="M420 332 C 452 328 474 334 492 346 C 466 342 444 342 418 342 Z" fill="${emblem}" opacity="0.8"/>` +
      `</g>`,
  );
  // pillar grooves & glyph cartouches
  for (const px of [326, 342, 354]) s.add(`<line x1="${px}" y1="352" x2="${px}" y2="676" stroke="#4f2a1c" stroke-width="3" opacity="0.35"/>`);
  for (const px of [466, 478]) s.add(`<line x1="${px}" y1="352" x2="${px}" y2="676" stroke="#4f2a1c" stroke-width="3" opacity="0.35"/>`);
  for (let i = 0; i < 4; i++) {
    const gy = 384 + i * 62;
    s.add(
      `<rect x="320" y="${gy}" width="34" height="44" rx="5" fill="none" stroke="#4f2a1c" stroke-width="2" opacity="0.5"/>`,
      `<circle cx="337" cy="${gy + 16}" r="6" fill="none" stroke="#4f2a1c" stroke-width="2.4" opacity="0.55"/>`,
      `<path d="M327 ${gy + 32} L337 ${gy + 26} L347 ${gy + 32}" fill="none" stroke="#4f2a1c" stroke-width="2.4" opacity="0.55"/>`,
      `<rect x="326" y="${gy + 56}" width="22" height="4" rx="2" fill="#4f2a1c" opacity="0.3"/>`,
    );
  }
  // doorway opening with radiant interior
  const doorG = s.radAt([[0, "#fffbe8"], [0.38, "#ffe38a"], [0.72, "#ffae3d"], [1, "#d8671f"]], 404, 500, 150, 404, 470);
  s.add(`<path d="M360 676 L360 414 Q404 356 448 414 L448 676 Z" fill="${doorG}"/>`);
  // inner receding door jamb
  s.add(`<path d="M360 676 L360 414 Q404 356 448 414 L448 676 Z" fill="none" stroke="#ffe9b0" stroke-width="5" opacity="0.7"/>`);
  s.add(`<path d="M372 676 L372 430 Q404 386 436 430 L436 676 Z" fill="none" stroke="#fff6d8" stroke-width="2.4" opacity="0.55"/>`);
  // open stone door leaves
  s.add(
    `<path d="M360 676 L334 664 L334 420 L360 418 Z" fill="${stoneD}"/>`,
    `<path d="M448 676 L474 664 L474 420 L448 418 Z" fill="${stoneD}"/>`,
    `<path d="M360 676 L334 664 L334 420 L360 418 Z" fill="none" stroke="#ffd98e" stroke-width="2.4" opacity="0.6"/>`,
    `<path d="M448 676 L474 664 L474 420 L448 418 Z" fill="none" stroke="#ffd98e" stroke-width="2.4" opacity="0.6"/>`,
  );
  // door leaf carvings
  for (let i = 0; i < 4; i++) {
    const gy = 444 + i * 54;
    s.add(
      `<path d="M342 ${gy} L354 ${gy + 10} L342 ${gy + 20} L354 ${gy + 30}" fill="none" stroke="#ffd98e" stroke-width="2.4" opacity="0.6"/>`,
      `<path d="M466 ${gy} L454 ${gy + 10} L466 ${gy + 20} L454 ${gy + 30}" fill="none" stroke="#ffd98e" stroke-width="2.4" opacity="0.6"/>`,
    );
  }
  // keystone gem (cyan accent)
  s.add(s.halo(404, 380, 34, "#67e8f9", 0.85, 0.35));
  s.add(poly([[404, 366], [416, 382], [404, 398], [392, 382]], "#5fd8ee", `filter="${s.glow(4, 2)}"`));
  s.add(poly([[404, 366], [416, 382], [404, 382]], "#d7fbff", 'opacity="0.8"'));
  // light spilling from doorway down the steps
  const spill = s.linAt([[0, "#fff0b8", 0.7], [0.55, "#ffcf6b", 0.34], [1, "#ffb347", 0]], 404, 660, 404, 800);
  s.add(`<path d="M360 660 L448 660 L548 800 L260 800 Z" fill="${spill}"/>`);
  s.add(`<path d="M376 660 L432 660 L492 800 L312 800 Z" fill="#fff8dc" opacity="0.36"/>`);
  // stone steps
  s.add(
    `<rect x="336" y="652" width="136" height="16" rx="3" fill="#a86a3e"/>`,
    `<rect x="316" y="668" width="176" height="18" rx="3" fill="#95592f"/>`,
    `<rect x="292" y="686" width="224" height="20" rx="3" fill="#824a2a"/>`,
    `<rect x="336" y="652" width="136" height="5" fill="#f5c67e" opacity="0.55"/>`,
    `<rect x="316" y="668" width="176" height="5" fill="#f5c67e" opacity="0.45"/>`,
    `<rect x="292" y="686" width="224" height="5" fill="#f5c67e" opacity="0.35"/>`,
  );

  // broken column right foreground
  s.add(
    `<g transform="translate(548 700)">` +
      `<rect x="-26" y="-8" width="78" height="20" rx="5" fill="#6b3b27"/>` +
      `<rect x="-18" y="-150" width="52" height="146" fill="${s.lin([[0, "#b07144"], [1, "#5b3222"]])}"/>` +
      `<path d="M-18 -150 L-6 -164 L4 -148 L16 -170 L26 -146 L34 -156 L34 -144 L-18 -144 Z" fill="#9a5f38"/>` +
      `<path d="M-6 -144 L-6 -12 M8 -144 L8 -12 M22 -144 L22 -12" stroke="#4c281c" stroke-width="3" opacity="0.4"/>` +
      `</g>`,
  );

  // camel with woven saddle (left midground)
  const camelG = `<g transform="translate(104 628)">` +
    `<ellipse cx="6" cy="4" rx="74" ry="12" fill="#4a2219" opacity="0.45"/>` +
    // far legs
    `<path d="M30 -70 L32 -16 L38 -16 L40 -70 Z" fill="#3d1c17"/>` +
    `<path d="M-34 -70 L-38 -16 L-32 -16 L-28 -70 Z" fill="#3d1c17"/>` +
    // tail
    `<path d="M-62 -94 C -76 -84 -78 -66 -72 -52" fill="none" stroke="#4a2219" stroke-width="6" stroke-linecap="round"/>` +
    // body with two humps
    `<path d="M-66 -90 C -64 -110 -50 -118 -42 -134 C -34 -148 -22 -146 -16 -128 C -10 -114 -6 -112 0 -128 C 6 -146 20 -148 28 -132 C 36 -116 50 -104 56 -86 C 60 -70 52 -58 38 -56 L -44 -56 C -60 -58 -68 -72 -66 -90 Z" fill="${s.lin([[0, "#8a4a2c"], [0.6, "#5f3020"], [1, "#3a1a15"]])}"/>` +
    // neck and head
    `<path d="M44 -92 C 56 -108 68 -132 76 -154 L 92 -150 C 86 -128 76 -100 62 -76 Z" fill="#5f3020"/>` +
    `<path d="M72 -160 C 80 -170 98 -166 112 -152 C 118 -146 116 -138 106 -136 L 84 -138 C 74 -140 68 -150 72 -160 Z" fill="#6b3623"/>` +
    `<path d="M74 -162 L72 -174 L82 -166 Z" fill="#4a2219"/>` +
    `<circle cx="94" cy="-153" r="2.6" fill="#1d0d0c"/><circle cx="94.8" cy="-154" r="0.8" fill="#ffe0a0"/>` +
    // near legs
    `<path d="M16 -68 C 20 -50 18 -34 20 -10 L 32 -10 C 30 -36 32 -54 30 -70 Z" fill="#6b3623"/>` +
    `<path d="M-50 -68 C -56 -50 -50 -34 -54 -10 L -42 -10 C -40 -34 -38 -52 -36 -70 Z" fill="#6b3623"/>` +
    `<rect x="-56" y="-8" width="16" height="8" rx="3" fill="#2e1411"/><rect x="18" y="-8" width="16" height="8" rx="3" fill="#2e1411"/>` +
    // saddle blanket
    `<path d="M-34 -118 C -14 -130 12 -128 28 -112 L 30 -74 C 10 -62 -14 -62 -32 -74 Z" fill="#b03a2e"/>` +
    `<path d="M-30 -108 C -12 -118 10 -116 24 -104" fill="none" stroke="#48cae4" stroke-width="5"/>` +
    `<path d="M-30 -94 C -12 -102 10 -100 26 -90" fill="none" stroke="#ffd166" stroke-width="4"/>` +
    `<path d="M-30 -82 C -14 -72 10 -72 28 -80" fill="none" stroke="#48cae4" stroke-width="4" opacity="0.8"/>` +
    `<path d="M-32 -74 L-36 -64 M-20 -68 L-22 -58 M-6 -66 L-6 -56 M8 -66 L10 -56 M22 -70 L26 -60" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>` +
    // warm rim light
    `<path d="M-62 -96 C -58 -114 -46 -124 -40 -138 C -32 -150 -22 -146 -16 -130" fill="none" stroke="#ffb966" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M2 -130 C 10 -146 22 -146 30 -130 C 38 -114 50 -104 56 -88" fill="none" stroke="#ffb966" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M74 -160 C 82 -168 98 -164 110 -152" fill="none" stroke="#ffb966" stroke-width="3.5" stroke-linecap="round" opacity="0.7"/>` +
    `</g>`;
  s.add(camelG);

  // explorer stepping toward the light
  const cloak = s.linAt([[0, "#f2e2c2"], [0.45, "#d4b88e"], [1, "#9c7c5a"]], 210, 570, 270, 740);
  const explorer = `<g transform="translate(238 744)">` +
    `<ellipse cx="4" cy="4" rx="46" ry="10" fill="#3a1a12" opacity="0.45"/>` +
    // flowing scarf (cyan accent) streaming left
    `<path d="M-16 -118 C -58 -128 -92 -112 -126 -136 C -104 -106 -72 -96 -44 -96 C -32 -96 -22 -104 -14 -108 Z" fill="#48cae4"/>` +
    `<path d="M-20 -112 C -54 -112 -84 -98 -112 -108" fill="none" stroke="#a8ecf5" stroke-width="3" opacity="0.7"/>` +
    // back leg & boot
    `<path d="M-12 -42 L-34 -4 L-20 2 L2 -34 Z" fill="#6b4a34"/>` +
    `<path d="M-40 -4 L-18 -4 L-14 4 L-46 4 Z" fill="#3f2a20"/>` +
    // long windblown cloak
    `<path d="M-8 -128 C -38 -112 -58 -74 -72 -36 C -48 -28 -30 -34 -16 -22 C -4 -34 14 -30 26 -22 C 30 -46 34 -74 30 -104 C 26 -122 12 -134 -8 -128 Z" fill="${cloak}"/>` +
    `<path d="M-8 -128 C -28 -110 -44 -76 -56 -46" fill="none" stroke="#fff3da" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M-60 -34 C -46 -24 -30 -30 -16 -18 C -4 -30 10 -26 22 -18" fill="none" stroke="#8a6a48" stroke-width="3" opacity="0.55"/>` +
    // front leg striding forward
    `<path d="M8 -38 L28 -4 L42 2 L14 4 L0 -28 Z" fill="#8a6748"/>` +
    `<path d="M24 -2 L44 -2 L50 6 L22 6 Z" fill="#3f2a20"/>` +
    // sash across body
    `<path d="M-14 -112 C 0 -86 10 -64 18 -34" fill="none" stroke="#b0412e" stroke-width="8" opacity="0.85"/>` +
    `<path d="M-8 -108 C 4 -84 12 -64 20 -38" fill="none" stroke="#ffd166" stroke-width="2.4" opacity="0.8"/>` +
    // satchel on back
    `<rect x="-44" y="-98" width="26" height="30" rx="7" fill="#7a4c30" transform="rotate(-14 -31 -83)"/>` +
    `<path d="M-42 -92 L-20 -86" stroke="#d7a45a" stroke-width="3" opacity="0.8"/>` +
    // extended arm holding lantern
    `<path d="M14 -98 C 34 -96 54 -100 70 -112" fill="none" stroke="#d4b88e" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M14 -100 C 34 -98 54 -102 68 -112" fill="none" stroke="#f6e8cc" stroke-width="5" stroke-linecap="round" opacity="0.6"/>` +
    `<circle cx="72" cy="-113" r="8" fill="#c99a72"/>` +
    // head wrap & goggles
    `<circle cx="8" cy="-150" r="25" fill="#d9bd92"/>` +
    `<path d="M-18 -152 C -16 -178 18 -186 34 -164 C 22 -170 6 -168 -4 -158 C -10 -152 -14 -146 -18 -152 Z" fill="#f4e6ca"/>` +
    `<path d="M-14 -166 C 0 -180 20 -178 32 -164" fill="none" stroke="#b89a6e" stroke-width="3" opacity="0.7"/>` +
    `<path d="M-18 -148 C -4 -134 18 -132 34 -146 L 32 -128 C 16 -116 -6 -118 -18 -132 Z" fill="#48cae4" opacity="0.9"/>` +
    // scarf wrap over mouth
    `<path d="M-14 -138 C 2 -128 22 -128 36 -138 L 34 -124 C 18 -112 -4 -114 -16 -126 Z" fill="#b0412e"/>` +
    // goggles (two glowing lenses)
    `<circle cx="2" cy="-157" r="11.5" fill="#2f2a2a"/><circle cx="2" cy="-157" r="8.5" fill="#8ee8f5"/><circle cx="-1" cy="-160" r="2.6" fill="#fff" opacity="0.9"/>` +
    `<circle cx="23" cy="-158" r="10" fill="#2f2a2a"/><circle cx="23" cy="-158" r="7.2" fill="#8ee8f5"/><circle cx="20.6" cy="-160.6" r="2.2" fill="#fff" opacity="0.9"/>` +
    `<path d="M-9 -158 L12 -159" stroke="#d7a45a" stroke-width="3"/>` +
    `</g>`;
  s.add(explorer);
  // lantern hanging from extended hand
  const lx = 312, ly = 660;
  s.add(s.halo(lx, ly, 86, "#ffe08a", 0.8, 0.34));
  s.add(
    `<g transform="translate(${lx} ${ly})">` +
      `<path d="M0 -40 L0 -28" stroke="#6b4526" stroke-width="3"/>` +
      `<path d="M-13 -28 L13 -28 L10 -22 L-10 -22 Z" fill="#8a5a2e"/>` +
      `<rect x="-11" y="-22" width="22" height="34" rx="5" fill="#ffe9a6" filter="${s.glow(4, 2)}"/>` +
      `<rect x="-11" y="-22" width="22" height="34" rx="5" fill="none" stroke="#9a6a34" stroke-width="3.4"/>` +
      `<path d="M0 -22 L0 12 M-11 -5 L11 -5" stroke="#9a6a34" stroke-width="2.4" opacity="0.85"/>` +
      `<path d="M-11 12 L11 12 L8 18 L-8 18 Z" fill="#6b4526"/>` +
      `<circle cx="0" cy="-4" r="6" fill="#fffbe6"/>` +
      `</g>`,
  );

  // foreground dunes
  s.add(ridge([[0, 704], [120, 678], [230, 700], [360, 686], [480, 706], [600, 684]], s.lin([[0, "#d18a4a"], [1, "#8c4a28"]]), 820));
  s.add(ridge([[0, 758], [110, 738], [250, 762], [400, 744], [540, 764], [600, 750]], s.lin([[0, "#a55a30"], [1, "#5f2e1e"]]), 820));
  // dry grass tufts
  for (const [gx, gy, gs, gc] of [
    [52, 736, 26, "#6e3f24"],
    [126, 752, 22, "#7a4628"],
    [540, 748, 28, "#6e3f24"],
    [572, 772, 24, "#4f2a1c"],
    [404, 760, 22, "#7a4628"],
    [246, 768, 20, "#6e3f24"],
  ] as const) {
    s.add(grassTuft(gx, gy, gs, gc));
  }
  // carved relic slab foreground left
  s.add(
    `<g transform="translate(64 792) rotate(-8)">` +
      `<rect x="-48" y="-36" width="96" height="52" rx="6" fill="#7d442a"/>` +
      `<rect x="-48" y="-36" width="96" height="10" rx="4" fill="#d19458" opacity="0.5"/>` +
      `<circle cx="-20" cy="-10" r="8" fill="none" stroke="#3f2018" stroke-width="3" opacity="0.6"/>` +
      `<path d="M0 -18 L8 -8 L16 -18 M0 0 L16 0 M28 -18 L28 0 M36 -12 L44 -12" stroke="#3f2018" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
      `</g>`,
  );

  // blowing sand streaks and dust across the foreground
  s.add(
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M-20 652 C 90 628 190 660 300 640 C 400 622 480 648 620 620" stroke="#ffe2a8" stroke-width="5" opacity="0.5"/>` +
      `<path d="M-20 704 C 80 690 170 714 270 700 C 380 684 470 710 620 690" stroke="#ffe9bc" stroke-width="3.4" opacity="0.45"/>` +
      `<path d="M-20 566 C 60 552 130 566 200 552" stroke="#ffe2a8" stroke-width="3" opacity="0.4"/>` +
      `<path d="M420 600 C 480 584 540 600 620 580" stroke="#ffe9bc" stroke-width="4" opacity="0.45"/>` +
      `</g>`,
  );
  // swirl around the explorer's feet
  s.add(
    `<path d="M120 756 C 160 726 250 724 300 746 C 340 762 310 778 270 772 C 236 766 240 748 268 744" fill="none" stroke="#ffd690" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M170 780 C 230 760 330 764 390 784" fill="none" stroke="#ffe2a8" stroke-width="3" stroke-linecap="round" opacity="0.5"/>`,
  );
  s.add(dust(2117, 40, [40, 620], [560, 720], 46, ["#ffe6b0", "#ffd182", "#fff3d4"], { rMax: 3.2, sparkle: 0.14, oMin: 0.35, oMax: 0.9 }));
  s.add(dust(2119, 18, [300, 350], [520, 500], 60, ["#fff6d8", "#ffe08a"], { rMax: 2.6, sparkle: 0.5, oMin: 0.5, oMax: 0.95 }));
  s.add(sparkle(404, 360, 8, "#fffbe6", 0.95), sparkle(336, 420, 6, "#ffe9a8", 0.9), sparkle(476, 430, 6, "#fff6d8", 0.85), sparkle(472, 462, 5, "#ffe08a", 0.85));

  s.vignette(0.42, "#1d0a12");
}

/* ================================================================== */
/* 212 — The Dolphin's Dawn                                            */
/* ================================================================== */

/** Stylized leaping dolphin facing +x. */
function dolphin(x: number, y: number, sc: number, rot: number, opts: { top?: string; mid?: string; belly?: string; flip?: number; opacity?: number } = {}): string {
  const { top = "#2e6f96", mid = "#5fb0cc", belly = "#e6f5f4", flip = 1, opacity = 1 } = opts;
  const bodyG = opts.top || opts.mid ? undefined : undefined;
  void bodyG;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(sc * flip)} ${f(sc)})"${opacity < 1 ? ` opacity="${opacity}"` : ""}>` +
    // tail flukes
    `<path d="M-86 -2 C -100 -18 -114 -36 -126 -40 C -120 -22 -110 -8 -98 0 C -110 8 -120 20 -126 38 C -112 32 -98 18 -86 6 Z" fill="${mid}"/>` +
    // swept-back dorsal fin
    `<path d="M-4 -19 C -8 -34 -20 -48 -34 -52 C -30 -42 -26 -32 -22 -22 C -20 -18 -18 -15 -16 -13 Z" fill="${top}"/>` +
    // body
    `<path d="M98 0 C 82 -20 52 -28 18 -24 C -16 -20 -58 -10 -88 2 C -58 16 -20 28 18 28 C 54 28 84 18 98 0 Z" fill="${mid}"/>` +
    // dark back
    `<path d="M98 0 C 82 -20 52 -28 18 -24 C -16 -20 -58 -10 -88 2 C -60 -4 -20 -12 16 -13 C 48 -14 78 -9 98 0 Z" fill="${top}"/>` +
    // belly
    `<path d="M92 8 C 70 22 44 26 16 25 C -14 24 -48 16 -76 6 C -46 12 -10 15 18 14 C 46 14 72 11 92 8 Z" fill="${belly}" opacity="0.92"/>` +
    // pectoral fin
    `<path d="M28 14 C 20 32 6 46 -12 50 C -2 36 6 24 10 12 Z" fill="${top}"/>` +
    // highlight along back
    `<path d="M74 -10 C 50 -20 20 -22 -8 -18" fill="none" stroke="#cfeeff" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
    // eye & smile
    `<circle cx="64" cy="-5" r="4.2" fill="#15243a"/><circle cx="65.4" cy="-6.4" r="1.4" fill="#fff"/>` +
    `<path d="M94 5 C 84 10 74 9 66 4" fill="none" stroke="#1d3750" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>` +
    `</g>`
  );
}

export function card212(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#181d4a"],
      [0.22, "#48275f"],
      [0.45, "#a53d67"],
      [0.64, "#ef7258"],
      [0.8, "#ffb45c"],
      [0.93, "#ffe09a"],
      [1, "#fff3c8"],
    ],
    0,
    0,
    0,
    478,
  );
  s.add(`<rect width="600" height="478" fill="${sky}"/>`);
  // upper sky wash
  s.add(`<rect width="600" height="200" fill="${s.lin([[0, "#12163c", 0.75], [1, "#12163c", 0]])}"/>`);

  // ocean base
  const sea = s.linAt(
    [
      [0, "#ffcf7e"],
      [0.1, "#f08a5e"],
      [0.26, "#3a8998"],
      [0.58, "#1d5d7e"],
      [1, "#0b2c50"],
    ],
    0,
    474,
    0,
    800,
  );
  s.add(`<rect y="470" width="600" height="330" fill="${sea}"/>`);

  // rising sun on horizon
  s.add(s.halo(300, 456, 320, "#ffd67e", 0.75, 0.34));
  s.add(s.halo(300, 456, 180, "#fff0b8", 0.85, 0.36));
  // sun rays
  for (let i = 0; i < 11; i++) {
    const a = Math.PI + (i / 10) * Math.PI;
    const a1 = a - 0.055, a2 = a + 0.055;
    s.add(
      poly(
        [[300 + Math.cos(a1) * 100, 462 + Math.sin(a1) * 100], [300 + Math.cos(a) * 390, 462 + Math.sin(a) * 390], [300 + Math.cos(a2) * 100, 462 + Math.sin(a2) * 100]],
        s.linAt([[0, "#fff2c0", 0.55], [1, "#ffd67e", 0]], 300, 462, 300 + Math.cos(a) * 390, 462 + Math.sin(a) * 390),
      ),
    );
  }
  s.add(`<circle cx="300" cy="462" r="104" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffe28a"], [1, "#ffa64a"]], 300, 452, 112)}"/>`);
  s.add(`<circle cx="300" cy="462" r="104" fill="none" stroke="#fff6d8" stroke-width="4" opacity="0.5"/>`);

  // dawn clouds
  const cloudPink = s.linAt([[0, "#ffd6a8"], [0.55, "#ff8f8a"], [1, "#b24d7a"]], 0, 140, 0, 300);
  s.add(
    `<g opacity="0.9">` +
      cloud(104, 206, 190, cloudPink) +
      cloud(486, 170, 168, cloudPink) +
      cloud(238, 246, 120, "#ffb37a", 0.8) +
      cloud(420, 300, 150, "#ffc48a", 0.7) +
      cloud(86, 322, 118, "#f58f80", 0.7) +
      `</g>`,
  );
  s.add(`<g opacity="0.55">${cloudBank(388, 10, 240, "#ffd9a0", 1.2, 470, 1)}</g>`);
  s.add(`<g opacity="0.4">${cloudBank(352, 8, 180, "#ffab8a", 2.6, 400)}</g>`);
  // clouds rim-lit highlights
  s.add(
    `<g fill="none" stroke="#fff2cc" stroke-linecap="round" opacity="0.6">` +
      `<path d="M30 196 C 70 178 128 178 168 196" stroke-width="3.4"/>` +
      `<path d="M416 160 C 456 142 510 144 550 162" stroke-width="3.4"/>` +
      `<path d="M176 238 C 206 224 250 226 278 240" stroke-width="2.8"/>` +
      `</g>`,
  );

  // distant island headlands
  s.add(ridge([[0, 470], [0, 428], [46, 414], [96, 432], [136, 452], [178, 470]], "#4a2f5a", 472, { opacity: 0.92 }));
  s.add(ridge([[430, 470], [468, 446], [506, 432], [548, 448], [600, 438], [600, 470]], "#5a3760", 472, { opacity: 0.9 }));

  // birds
  s.add(gull(184, 120, 0.8, "#5a2c5c", 0.7, 3), gull(224, 98, 0.55, "#5a2c5c", 0.6, 3), gull(438, 116, 0.65, "#5a2c5c", 0.65, 3), gull(480, 92, 0.5, "#5a2c5c", 0.55, 3));

  // sun reflection path on the water
  for (let i = 0; i < 26; i++) {
    const t = i / 25;
    const yy = 486 + t * 300;
    const ww = 16 + t * 92 * (0.7 + 0.3 * Math.sin(i * 1.7));
    const xx = 300 + Math.sin(i * 2.3) * (6 + t * 26);
    s.add(`<rect x="${f(xx - ww / 2)}" y="${f(yy)}" width="${f(ww)}" height="${f(3 + t * 6)}" rx="${f(2 + t * 3)}" fill="${i % 3 === 0 ? "#fff8dc" : "#ffd67e"}" opacity="${f(0.85 - t * 0.35)}"/>`);
  }

  // ocean swell layers
  s.add(waveBand(508, 7, 150, "#3d8fa0", 0.4, 820, { opacity: 0.9 }));
  s.add(waveBand(548, 9, 190, "#2b7a94", 2.1, 820, { opacity: 0.92 }));
  s.add(waveBand(602, 12, 170, "#1f6486", 4.2, 820, { opacity: 0.95 }));
  s.add(waveBand(668, 16, 210, "#164e73", 1.1, 820, { opacity: 0.97 }));
  s.add(waveBand(740, 20, 240, "#0e3a5e", 3.4, 820));

  // golden wave highlights
  s.add(
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M40 562 C 96 554 150 558 198 566" stroke="#ffd68a" stroke-width="3" opacity="0.55"/>` +
      `<path d="M386 580 C 444 570 500 576 552 588" stroke="#ffd68a" stroke-width="3" opacity="0.5"/>` +
      `<path d="M90 646 C 150 636 216 640 270 652" stroke="#7fd2d8" stroke-width="3.4" opacity="0.55"/>` +
      `<path d="M360 690 C 418 678 486 686 540 700" stroke="#ffcf7e" stroke-width="3.4" opacity="0.45"/>` +
      `<path d="M30 726 C 96 714 160 720 222 734" stroke="#6cc4d2" stroke-width="4" opacity="0.5"/>` +
      `</g>`,
  );

  // splashes & leaping pod
  // left small dolphin
  s.add(s.halo(148, 372, 96, "#ffe6b0", 0.32, 0.4));
  s.add(dolphin(150, 372, 0.86, -46, { top: "#2a678f", mid: "#56a8c8" }));
  // right dolphin diving
  s.add(s.halo(476, 344, 110, "#ffe6b0", 0.3, 0.4));
  s.add(dolphin(478, 348, 0.98, 26, { top: "#245d84", mid: "#4fa0c2" }));
  // central big dolphin
  s.add(s.halo(316, 286, 150, "#fff0c0", 0.34, 0.4));
  s.add(dolphin(320, 288, 1.52, -24, { top: "#1f5a84", mid: "#4a9ec0" }));

  // splash arcs at entry/exit points
  const splash = (sx: number, sy: number, sc: number, col: string) => {
    let g = `<g transform="translate(${f(sx)} ${f(sy)}) scale(${f(sc)})">`;
    g += `<path d="M-40 6 C -30 -18 -12 -24 0 -6 C 12 -30 34 -24 42 4 Z" fill="${col}" opacity="0.85"/>`;
    g += `<path d="M-52 8 C -66 -8 -74 -16 -84 -18 C -72 -6 -64 4 -58 14 Z" fill="${col}" opacity="0.7"/>`;
    g += `<circle cx="-34" cy="-20" r="4" fill="${col}"/><circle cx="-14" cy="-36" r="5" fill="${col}"/><circle cx="18" cy="-34" r="4" fill="${col}"/><circle cx="44" cy="-24" r="5" fill="${col}"/><circle cx="60" cy="-10" r="3.4" fill="${col}"/><circle cx="8" cy="-48" r="3" fill="${col}"/>`;
    g += `<ellipse cx="0" cy="8" rx="66" ry="9" fill="#fff" opacity="0.55"/>`;
    g += `</g>`;
    return g;
  };
  s.add(splash(168, 446, 1.0, "#dff6f6"));
  s.add(splash(508, 446, 1.1, "#dff6f6"));
  s.add(splash(256, 454, 0.7, "#fff2d0"));
  s.add(splash(70, 470, 0.6, "#ffe6b8"));

  // foreground rolling waves with thin foam crests
  s.add(
    `<path d="M-20 800 L-20 738 C 34 720 96 730 138 758 C 168 778 188 790 204 800 Z" fill="${s.linAt([[0, "#3a95a8"], [1, "#0b3254"]], 0, 724, 0, 800)}"/>` +
      `<path d="M-20 738 C 34 720 96 730 138 758 C 168 778 188 790 204 800" fill="none" stroke="#dff8f6" stroke-width="9" stroke-linecap="round" opacity="0.92"/>` +
      `<path d="M-20 756 C 30 740 80 748 116 770" fill="none" stroke="#7fd2d8" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
      `<path d="M-20 790 C 30 776 66 782 92 800 L-20 800 Z" fill="#0a2c50" opacity="0.7"/>` +
      `<path d="M132 752 C 144 740 160 742 162 754 C 164 762 152 764 150 757" fill="none" stroke="#eafcfa" stroke-width="7" stroke-linecap="round"/>` +
      `<circle cx="176" cy="772" r="6" fill="#eafcfa" opacity="0.9"/><circle cx="196" cy="786" r="4.4" fill="#eafcfa" opacity="0.85"/><circle cx="152" cy="768" r="3.6" fill="#eafcfa" opacity="0.9"/><circle cx="204" cy="776" r="3" fill="#eafcfa" opacity="0.8"/>`,
  );
  s.add(
    `<path d="M620 800 L620 748 C 566 730 504 740 464 764 C 438 780 420 792 408 800 Z" fill="${s.linAt([[0, "#3a95a8"], [1, "#0b3254"]], 600, 734, 600, 800)}"/>` +
      `<path d="M620 748 C 566 730 504 740 464 764 C 438 780 420 792 408 800" fill="none" stroke="#dff8f6" stroke-width="9" stroke-linecap="round" opacity="0.9"/>` +
      `<path d="M620 768 C 574 754 530 760 496 778" fill="none" stroke="#7fd2d8" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      `<path d="M470 758 C 458 746 442 748 440 760 C 438 768 450 770 452 763" fill="none" stroke="#eafcfa" stroke-width="7" stroke-linecap="round"/>` +
      `<circle cx="424" cy="778" r="5.4" fill="#eafcfa" opacity="0.9"/><circle cx="404" cy="790" r="4" fill="#eafcfa" opacity="0.8"/><circle cx="446" cy="774" r="3.4" fill="#eafcfa" opacity="0.9"/>`,
  );

  // sparkles on water and sky
  s.add(
    sparkle(236, 550, 7, "#fff3cf", 0.95), sparkle(370, 566, 6, "#ffe6a8", 0.9), sparkle(304, 616, 8, "#fffbe8", 0.95),
    sparkle(264, 668, 6, "#ffe6a8", 0.85), sparkle(394, 704, 6, "#ffd67e", 0.8), sparkle(190, 714, 5, "#fff3cf", 0.8),
    sparkle(486, 632, 5, "#ffe6a8", 0.8), sparkle(104, 600, 5, "#fff3cf", 0.75),
  );
  s.add(dust(2122, 30, [80, 486], [530, 620], 34, ["#fff3cf", "#ffd67e", "#bff2f0"], { rMax: 2.8, sparkle: 0.4, oMin: 0.4, oMax: 0.95 }));
  s.add(scatter(2123, 16, [40, 30, 560, 150], ["#fff6dc", "#ffe0a8"], 0.8, 1.8, 0.35, 0.85));

  s.vignette(0.3, "#140c2e");
}

/* ================================================================== */
/* 213 — The Mossy Waterfall                                           */
/* ================================================================== */

export function card213(s: Scene): void {
  // pale morning sky glimpsed above the gorge
  const sky = s.lin([[0, "#d8f3e2"], [0.5, "#a8dccd"], [1, "#6fb3a4"]]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(486, 70, 260, "#fff6c8", 0.85, 0.35));
  s.add(lightShaft(s, [[500, 30], [120, 420], [250, 520]], "#fff3c0", 0.26, 12));
  s.add(lightShaft(s, [[540, 20], [300, 300], [420, 420]], "#fff8d8", 0.22, 10));
  s.add(lightShaft(s, [[470, 10], [0, 320], [60, 420]], "#fff3c0", 0.16, 14));

  // distant misty jungle ridge
  s.add(ridge([[0, 320], [80, 280], [170, 304], [260, 270], [360, 300], [460, 268], [540, 290], [600, 276]], "#6fae9c", 640, { opacity: 0.7 }));
  s.add(ridge([[0, 372], [90, 346], [200, 368], [300, 340], [420, 364], [520, 342], [600, 360]], "#4f9184", 640, { opacity: 0.85 }));

  // cliff face behind the falls
  const cliff = s.linAt([[0, "#51776c"], [0.45, "#3a5c55"], [1, "#223e3c"]], 100, 40, 520, 600);
  s.add(`<path d="M70 120 L190 60 L330 74 L470 52 L540 130 L560 600 L60 600 Z" fill="${cliff}"/>`);
  // rock strata
  for (let i = 0; i < 9; i++) {
    const yy = 150 + i * 46;
    s.add(`<path d="M${90 + (i % 2) * 26} ${yy} C 180 ${yy - 8} 260 ${yy + 10} 350 ${yy - 2} C 430 ${yy - 10} 490 ${yy + 6} 548 ${yy - 4}" fill="none" stroke="#1c3533" stroke-width="4" opacity="0.3"/>`);
  }
  // cliff left & right masses
  s.add(ridge([[0, 0], [150, 0], [120, 120], [96, 250], [132, 380], [118, 560], [40, 640], [0, 640]], s.linAt([[0, "#3c6656"], [0.5, "#2f574c"], [1, "#1c3a38"]], 0, 0, 140, 640), 640));
  s.add(ridge([[600, 0], [470, 0], [486, 130], [512, 250], [482, 360], [512, 470], [600, 470]], s.linAt([[0, "#3f6f5c"], [0.5, "#2c564c"], [1, "#193838"]], 470, 0, 600, 560), 640));

  // hanging canopy at the top
  s.add(foliageCluster(50, 40, 74, ["#1f4d3c", "#2a6148", "#357a54", "#4a9162"], 2131, 12));
  s.add(foliageCluster(560, 46, 78, ["#1f4d3c", "#2a6148", "#357a54", "#4a9162"], 2132, 12));
  s.add(foliageCluster(260, 24, 50, ["#2a6148", "#357a54", "#4a9162"], 2133, 9));
  for (const [vx, vy, vl, va] of [
    [128, 0, 190, 92],
    [162, 0, 140, 84],
    [500, 0, 170, 88],
    [466, 0, 120, 98],
    [292, 0, 110, 86],
  ] as const) {
    s.add(`<path d="M${vx} ${vy} C ${vx - 18} ${vy + vl * 0.4} ${vx + 16} ${vy + vl * 0.7} ${vx - 4} ${vy + vl}" fill="none" stroke="#2c6a4c" stroke-width="4" stroke-linecap="round"/>`);
    for (let k = 0; k < 5; k++) {
      const t = 0.25 + k * 0.17;
      const lx = vx + Math.sin(t * 5) * 10;
      const ly = vy + vl * t;
      s.add(leaf(lx, ly, 24, va + (k % 2 ? 30 : -34), k % 2 ? "#4d9a60" : "#3a8456", "#9fe0a0"));
    }
  }

  // mossy rock ledges on waterfall face
  s.add(ellipse(392, 288, 112, 24, "#2a4a44"));
  s.add(ellipse(392, 282, 108, 14, "#4f8f5c"));
  s.add(ellipse(368, 276, 52, 7, "#8ac27a", 'opacity="0.65"'));
  s.add(ellipse(392, 112, 100, 22, "#284640"));
  s.add(ellipse(392, 106, 94, 14, "#4f8f5c"));
  s.add(ellipse(366, 100, 44, 6, "#8ac27a", 'opacity="0.65"'));

  // waterfall — upper cascade (x 336..436)
  const wfG = s.linAt([[0, "#f2fff9"], [0.35, "#c8f2ee"], [0.75, "#8fdce0"], [1, "#62c2cf"]], 336, 90, 436, 560);
  const wfW = 96;
  const wfX = 344;
  s.add(`<path d="M${wfX} 100 C ${wfX - 10} 180 ${wfX + 8} 230 ${wfX - 4} 286 L ${wfX + wfW + 4} 286 C ${wfX + wfW + 12} 230 ${wfX + wfW - 6} 170 ${wfX + wfW} 100 Z" fill="${wfG}"/>`);
  // mist gap at ledge
  s.add(ellipse(392, 292, 70, 26, "#ffffff", 'opacity="0.55"', ));
  // lower cascade (x 332..444) into pool at y=556
  s.add(`<path d="M${wfX - 8} 290 C ${wfX - 14} 380 ${wfX - 4} 470 ${wfX - 22} 556 L ${wfX + wfW + 22} 556 C ${wfX + wfW + 6} 470 ${wfX + wfW + 16} 380 ${wfX + wfW + 4} 290 Z" fill="${wfG}"/>`);
  // milky edges of pool at foot
  s.add(ellipse(392, 558, 96, 20, "#e8fbf6", 'opacity="0.85"'));
  // streaming water lines
  const randW = rng(2135);
  for (let i = 0; i < 21; i++) {
    const lx = wfX + 4 + (i / 20) * (wfW - 8);
    const upY = 104 + randW() * 30;
    const midY = 270 + randW() * 16;
    const botY = 540 + randW() * 14;
    const dx = (randW() - 0.5) * 14;
    s.add(
      `<path d="M${f(lx)} ${f(upY)} C ${f(lx + dx)} ${f((upY + midY) / 2)} ${f(lx - dx)} ${f(midY - 30)} ${f(lx + dx * 0.6)} ${f(midY)}" fill="none" stroke="#ffffff" stroke-width="${f(1.6 + randW() * 2.6)}" stroke-linecap="round" opacity="${f(0.4 + randW() * 0.5)}"/>`,
      `<path d="M${f(lx + dx * 0.6)} ${f(midY + 6)} C ${f(lx - dx)} ${f(midY + 80)} ${f(lx + dx)} ${f((midY + botY) / 2)} ${f(lx - dx * 0.4)} ${f(botY)}" fill="none" stroke="#ffffff" stroke-width="${f(1.8 + randW() * 3)}" stroke-linecap="round" opacity="${f(0.4 + randW() * 0.5)}"/>`,
    );
  }
  // sheer side threads
  s.add(
    `<path d="M${wfX - 6} 296 C ${wfX - 14} 390 ${wfX - 6} 480 ${wfX - 24} 552" fill="none" stroke="#dffaf7" stroke-width="4" opacity="0.7"/>` +
      `<path d="M${wfX + wfW + 6} 296 C ${wfX + wfW + 14} 390 ${wfX + wfW + 8} 480 ${wfX + wfW + 24} 552" fill="none" stroke="#dffaf7" stroke-width="4" opacity="0.7"/>`,
  );
  // mossy rock lip curling over the crest
  s.add(
    `<ellipse cx="392" cy="98" rx="88" ry="16" fill="#2c5148"/>` +
      `<ellipse cx="392" cy="92" rx="86" ry="14" fill="#4f915c"/>` +
      `<ellipse cx="370" cy="88" rx="56" ry="8" fill="#7dbb72" opacity="0.8"/>`,
  );

  // mist clouds at the base & mid ledge
  const mistBlur = s.blur(9);
  s.add(
    `<g filter="${mistBlur}" opacity="0.75">` +
      `<ellipse cx="300" cy="548" rx="120" ry="30" fill="#ffffff"/>` +
      `<ellipse cx="470" cy="556" rx="100" ry="26" fill="#ffffff"/>` +
      `<ellipse cx="380" cy="530" rx="70" ry="24" fill="#f2fffb"/>` +
      `<ellipse cx="392" cy="292" rx="74" ry="20" fill="#ffffff" opacity="0.8"/>` +
      `</g>`,
  );

  // turquoise pool
  const pool = s.linAt([[0, "#7bded0"], [0.3, "#45bfc2"], [0.7, "#1f8fa4"], [1, "#0f5a7c"]], 0, 552, 0, 800);
  s.add(`<path d="M0 556 L600 556 L600 800 L0 800 Z" fill="${pool}"/>`);
  // pool glints & ripples
  for (const [rx, ry, rw, op] of [
    [392, 574, 96, 0.75],
    [392, 598, 132, 0.55],
    [392, 630, 176, 0.4],
    [120, 612, 90, 0.45],
    [500, 616, 100, 0.45],
    [250, 664, 120, 0.35],
    [470, 688, 140, 0.3],
    [110, 726, 150, 0.3],
    [370, 756, 200, 0.28],
  ] as const) {
    s.add(`<ellipse cx="${rx}" cy="${ry}" rx="${rw}" ry="${f(rw * 0.1)}" fill="none" stroke="#d6faf5" stroke-width="3" opacity="${op}"/>`);
  }
  s.add(`<path d="M366 566 C 374 610 362 660 350 724 C 390 680 416 636 418 566 Z" fill="#e8fffb" opacity="0.35" filter="${s.blur(4)}"/>`);
  for (const [dx, dy, dr] of [[322, 562, 8], [454, 570, 7], [288, 580, 5], [486, 584, 5], [410, 552, 9], [352, 588, 4]] as const) {
    s.add(dot(dx, dy, dr, "#ffffff", 0.7));
  }
  // floating fallen leaves in pool
  s.add(
    ellipse(120, 660, 12, 6, "#5aa86a", 'transform="rotate(-18 120 660)"'),
    ellipse(486, 700, 13, 6, "#3f8f5c", 'transform="rotate(14 486 700)"'),
    ellipse(544, 636, 10, 5, "#7cc27a", 'transform="rotate(-10 544 636)"'),
  );

  // stone arched bridge crossing the left of the pool
  const bStone = s.linAt([[0, "#cfc9b4"], [0.45, "#9a9684"], [1, "#5f6158"]], 0, 470, 300, 640);
  s.add(
    `<g>` +
      // main bridge mass with arch opening cut drawn as water-colored arch
      `<path d="M-20 486 Q 120 458 272 486 L272 628 L-20 628 Z" fill="${bStone}"/>` +
      // arch opening (shows pool + far bank shadow)
      `<path d="M40 628 L40 566 A 98 82 0 0 1 224 566 L224 628 Z" fill="${s.linAt([[0, "#1e5f70"], [0.5, "#2f97a4"], [1, "#49b9bc"]], 0, 520, 0, 630)}"/>` +
      `<path d="M40 628 L40 566 A 98 82 0 0 1 224 566 L224 628" fill="none" stroke="#3a3c36" stroke-width="12" opacity="0.55"/>` +
      `<path d="M40 566 A 98 82 0 0 1 224 566" fill="none" stroke="#e6e0cc" stroke-width="4" opacity="0.55"/>` +
      // water visible in arch
      `<path d="M92 606 C 116 598 150 600 178 608" fill="none" stroke="#d6faf5" stroke-width="3" opacity="0.6"/>` +
      // deck edge and parapet
      `<path d="M-20 486 Q 120 458 272 486 L272 504 Q 120 476 -20 504 Z" fill="#b9b5a2"/>` +
      `<path d="M-20 466 Q 120 436 272 466 L272 486 Q 120 458 -20 486 Z" fill="#e2dcc6"/>` +
      // balusters
      [0, 44, 88, 132, 176, 220, 258].map((bx) => {
        const by = 468 - Math.sin((bx / 272) * Math.PI) * 24;
        return `<rect x="${bx - 7}" y="${f(by - 20)}" width="14" height="26" rx="3" fill="#d3ccb4"/><rect x="${bx - 9}" y="${f(by - 24)}" width="18" height="6" rx="3" fill="#f0ead4"/>`;
      }).join("") +
      // railing
      `<path d="M-20 446 Q 120 418 272 448" fill="none" stroke="#e8e2ca" stroke-width="9" stroke-linecap="round"/>` +
      `<path d="M-20 443 Q 120 415 272 445" fill="none" stroke="#fffbe8" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
      // stone block seams on bridge body
      `<g stroke="#4c4c42" stroke-width="2.4" opacity="0.35" fill="none">` +
      `<path d="M10 520 L10 628 M84 506 L84 512 M240 500 L240 628 M120 470 L120 478 M176 468 L176 478"/>` +
      `<path d="M-20 540 Q 120 512 272 540 M-20 580 Q 120 552 272 580"/>` +
      `</g>` +
      // moss draped over the bridge
      `<path d="M-20 464 Q 30 450 70 458 Q 80 476 62 480 Q 46 492 34 476 Q 10 488 -6 492 L -20 494 Z" fill="#4f9a5c"/>` +
      `<path d="M-10 466 Q 30 454 64 462" fill="none" stroke="#a4e08a" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
      `<path d="M196 446 Q 224 444 250 454 Q 262 466 248 476 Q 232 466 218 472 Q 204 462 196 446 Z" fill="#3f8a58"/>` +
      `<path d="M58 480 C 56 496 60 508 58 516 C 68 508 72 496 68 482 Z" fill="#4f9a5c" opacity="0.9"/>` +
      `<path d="M140 462 C 142 478 138 490 144 498 C 152 488 152 474 148 462 Z" fill="#5aa868" opacity="0.9"/>` +
      `</g>`,
  );

  // mossy boulders at right bank & left bank (incl. bridge landing)
  s.add(mossRock(300, 712, 168, 184, "#3d5c56", "#3f8a58", "#a4e08a"));
  s.add(mossRock(356, 690, 104, 96, "#44625c", "#54a05f", "#bff09c"));
  s.add(mossRock(556, 630, 150, 190, "#3f5a56", "#3f8a58", "#a4e08a"));
  s.add(mossRock(478, 610, 96, 96, "#44625c", "#4f9a5c", "#b0e896"));
  s.add(mossRock(40, 690, 170, 150, "#3a5552", "#3f8a58", "#a4e08a"));
  s.add(mossRock(158, 712, 110, 80, "#44625c", "#54a05f", "#bff09c"));
  s.add(mossRock(560, 742, 160, 110, "#35514e", "#3a8254", "#9fdb86"));

  // little side stream trickling over right boulder
  s.add(
    `<path d="M512 548 C 508 574 522 592 512 618 C 506 634 516 648 510 660" fill="none" stroke="#dffaf7" stroke-width="9" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M512 548 C 508 574 522 592 512 618 C 506 634 516 648 510 660" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.9"/>`,
  );

  // ferns and lush foliage on banks
  s.add(
    fern(500, 560, 120, -118, "#3f8f58", "#57ac68", "#2c6a48"),
    fern(536, 574, 100, -64, "#4f9a5c", "#6cbb74", "#2c6a48"),
    fern(470, 622, 86, -160, "#3f8f58", "#62b36c", "#2c6a48"),
    fern(32, 648, 120, -58, "#3f8f58", "#57ac68", "#2c6a48"),
    fern(72, 660, 96, 4, "#4f9a5c", "#6cbb74", "#2c6a48"),
    fern(182, 690, 100, -70, "#3a8a54", "#55ab68", "#275f42"),
    fern(292, 612, 94, -108, "#3f8f58", "#57ac68", "#2c6a48"),
    fern(364, 676, 88, -46, "#4f9a5c", "#6cbb74", "#2c6a48"),
    fern(590, 700, 110, -130, "#3a8a54", "#55ab68", "#275f42"),
  );
  // small tropical blooms
  s.add(
    wildflower(114, 702, 44, 12, "#ff9fb8", "#ffe08a", "#2c6a48", 6, -6),
    wildflower(210, 724, 38, 10, "#fff3cf", "#ffd166", "#2c6a48", 7, 4),
    wildflower(530, 690, 40, 11, "#ffb3c8", "#ffe08a", "#2c6a48", 6, 5),
    wildflower(566, 716, 34, 9, "#fff3cf", "#ffd166", "#2c6a48", 6, -4),
  );

  // foreground ferns framing bottom corners
  s.add(
    fern(20, 806, 190, -52, "#236048", "#2f7554", "#1a4636", 11),
    fern(44, 812, 160, -22, "#2f7554", "#3f8a5e", "#1a4636", 10),
    fern(580, 812, 180, -128, "#1f5a44", "#2c6f50", "#174234", 11),
    fern(558, 818, 150, -158, "#2c6f50", "#3f8a5e", "#174234", 10),
    mossRock(304, 820, 200, 72, "#3a5552", "#3f8a58", "#a4e08a"),
    fern(240, 806, 120, -84, "#2f7554", "#4f9a62", "#1a4636", 9),
  );

  // birds
  s.add(birdSil(452, 180, 0.7, "#2e5a52", 0.8, -10), birdSil(502, 144, 0.5, "#2e5a52", 0.7, 8), gull(150, 190, 0.6, "#2e5a52", 0.6, 3));
  // small bird perched on railing
  s.add(
    `<g transform="translate(72 420)">` +
      `<ellipse cx="0" cy="0" rx="13" ry="10" fill="#e86a4a"/>` +
      `<circle cx="9" cy="-8" r="8" fill="#f0805a"/>` +
      `<path d="M15 -10 L24 -8 L15 -4 Z" fill="#ffd166"/>` +
      `<circle cx="11" cy="-10" r="1.8" fill="#1d2a2e"/>` +
      `<path d="M-10 2 C -24 6 -28 14 -34 20 C -20 18 -8 14 -4 6 Z" fill="#b84a36"/>` +
      `<path d="M-6 -8 C -2 -18 4 -18 4 -8 Z" fill="#c2523a"/>` +
      `<path d="M-2 9 L-2 16 M4 9 L4 16" stroke="#4a3024" stroke-width="2.4" stroke-linecap="round"/>` +
      `</g>`,
  );

  // floating mist wisps + sparkles
  s.add(
    `<g filter="${s.blur(7)}" opacity="0.5"><ellipse cx="260" cy="520" rx="90" ry="14" fill="#ffffff"/><ellipse cx="500" cy="530" rx="80" ry="12" fill="#ffffff"/></g>`,
    sparkle(352, 402, 7, "#ffffff", 0.85), sparkle(428, 340, 6, "#f2fffb", 0.85), sparkle(300, 250, 5, "#ffffff", 0.8),
    sparkle(334, 606, 7, "#f2fffb", 0.9), sparkle(430, 594, 6, "#ffffff", 0.85), sparkle(120, 586, 5, "#f2fffb", 0.8),
  );
  s.add(dust(2138, 26, [270, 360], [500, 560], 30, ["#ffffff", "#d6faf5", "#fff3c0"], { rMax: 2.6, sparkle: 0.4, oMin: 0.4, oMax: 0.9 }));

  s.vignette(0.34, "#0c2430");
}

/* ================================================================== */
/* 214 — The Bison's Blizzard                                          */
/* ================================================================== */

function bison(
  s: Scene,
  x: number,
  y: number,
  sc: number,
  dir: number,
  pal: { dark: string; mid: string; light: string; horn: string; snow?: string | null; breath?: string | null; eye?: string },
): string {
  const { dark, mid, light, horn, snow = null, breath = null, eye = "#140d0c" } = pal;
  const coat = s.lin([[0, light], [0.35, mid], [1, dark]]);
  const coatD = s.lin([[0, mid], [1, dark]]);
  let g = `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc * dir)} ${f(sc)})">`;
  if (breath) {
    g += `<g filter="${s.blur(5)}" opacity="0.78"><ellipse cx="-240" cy="-128" rx="30" ry="17" fill="${breath}"/><ellipse cx="-276" cy="-140" rx="26" ry="15" fill="${breath}" opacity="0.85"/><ellipse cx="-310" cy="-126" rx="22" ry="14" fill="${breath}" opacity="0.6"/><ellipse cx="-234" cy="-154" rx="18" ry="12" fill="${breath}" opacity="0.5"/></g>`;
  }
  // far legs
  g += `<path d="M-100 -96 C -104 -72 -96 -50 -100 -30 L -102 -8 L -74 -8 L -70 -34 C -66 -58 -64 -78 -64 -98 Z" fill="${dark}"/>`;
  g += `<path d="M74 -90 C 84 -70 74 -50 80 -30 L 86 -8 L 114 -8 L 108 -36 C 112 -58 108 -78 104 -96 Z" fill="${dark}"/>`;
  // tail
  g += `<path d="M124 -166 C 152 -152 162 -122 154 -96" fill="none" stroke="${dark}" stroke-width="12" stroke-linecap="round"/>`;
  g += `<path d="M154 -102 C 162 -86 158 -72 150 -62 C 140 -72 138 -88 146 -102 Z" fill="${dark}"/>`;
  // body with high shoulder hump
  g += `<path d="M-126 -150 C -140 -196 -124 -244 -76 -256 C -42 -264 -8 -252 12 -226 C 46 -218 92 -204 116 -170 C 140 -136 134 -94 112 -70 C 84 -46 26 -42 -28 -48 C -88 -54 -118 -96 -126 -150 Z" fill="${coat}"/>`;
  // shaggy chest & mane
  g += `<path d="M-108 -200 C -146 -186 -170 -148 -168 -110 C -166 -84 -156 -66 -142 -52 C -136 -70 -142 -82 -134 -96 C -128 -78 -124 -62 -112 -48 C -108 -68 -112 -84 -104 -100 C -98 -84 -94 -70 -84 -58 C -88 -92 -82 -142 -84 -188 Z" fill="${coatD}"/>`;
  // fur highlights
  g += `<path d="M-96 -230 C -72 -248 -42 -252 -18 -244" fill="none" stroke="${light}" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`;
  g += `<path d="M-74 -196 C -44 -210 -6 -208 26 -194" fill="none" stroke="${light}" stroke-width="5" stroke-linecap="round" opacity="0.4"/>`;
  g += `<path d="M14 -160 C 42 -164 74 -150 94 -126" fill="none" stroke="${light}" stroke-width="5" stroke-linecap="round" opacity="0.35"/>`;
  g += `<path d="M-96 -134 C -80 -108 -56 -92 -26 -86" fill="none" stroke="${light}" stroke-width="4.4" stroke-linecap="round" opacity="0.35"/>`;
  // mane tufts
  for (const [fx, fy, fl, fa] of [
    [-146, -146, 26, 150],
    [-156, -112, 24, 160],
    [-136, -84, 24, 140],
    [-114, -66, 22, 130],
    [-130, -184, 24, 170],
  ] as const) {
    g += `<path d="M${fx} ${fy} Q ${fx + Math.cos((fa * Math.PI) / 180) * fl * 0.5} ${fy + 10} ${fx + Math.cos((fa * Math.PI) / 180) * fl} ${fy + Math.sin((fa * Math.PI) / 180) * fl * 0.5 + 8} Q ${fx - 8} ${fy + 8} ${fx} ${fy} Z" fill="${dark}"/>`;
  }
  // near front leg with shaggy upper
  g += `<path d="M-74 -104 C -84 -78 -74 -56 -80 -32 L -86 -8 L -54 -8 L -50 -36 C -44 -62 -42 -86 -40 -106 Z" fill="${coatD}"/>`;
  g += `<path d="M-72 -90 C -74 -72 -72 -58 -74 -44" fill="none" stroke="${light}" stroke-width="4.4" stroke-linecap="round" opacity="0.4"/>`;
  g += `<path d="M-58 -110 L-60 -92 M-50 -108 L-52 -88 M-66 -108 L-70 -88" stroke="${dark}" stroke-width="3.4" stroke-linecap="round" opacity="0.45"/>`;
  // near hind leg
  g += `<path d="M44 -100 C 58 -76 46 -54 54 -32 L 66 -8 L 98 -8 L 92 -40 C 98 -66 92 -86 88 -104 Z" fill="${coatD}"/>`;
  // hooves
  g += `<rect x="-106" y="-12" width="38" height="14" rx="5" fill="#221514"/><rect x="-90" y="-12" width="42" height="14" rx="5" fill="#281816"/><rect x="82" y="-12" width="36" height="14" rx="5" fill="#221514"/><rect x="62" y="-12" width="40" height="14" rx="5" fill="#281816"/>`;
  // big lowered head
  g += `<path d="M-108 -206 C -140 -212 -180 -198 -202 -170 C -218 -150 -220 -126 -208 -112 C -194 -100 -168 -100 -150 -110 C -130 -122 -114 -142 -106 -168 Z" fill="${coat}"/>`;
  // dark muzzle
  g += `<path d="M-210 -142 C -224 -130 -218 -112 -202 -106 C -186 -100 -168 -102 -156 -114 C -174 -114 -192 -122 -202 -138 Z" fill="${dark}" opacity="0.92"/>`;
  g += `<ellipse cx="-203" cy="-126" rx="5.4" ry="6.8" fill="#150c0c" transform="rotate(-18 -203 -126)"/><ellipse cx="-200" cy="-128" rx="1.8" ry="2.2" fill="#9a7a66" opacity="0.6"/>`;
  // shaggy beard
  g += `<path d="M-178 -106 C -182 -80 -164 -58 -142 -50 C -138 -72 -142 -94 -152 -110 Z" fill="${dark}"/>`;
  g += `<path d="M-160 -86 C -166 -68 -154 -54 -144 -48 C -140 -62 -142 -78 -148 -92 Z" fill="${dark}"/>`;
  g += `<path d="M-150 -100 C -148 -84 -152 -72 -158 -64" fill="none" stroke="${light}" stroke-width="3.4" stroke-linecap="round" opacity="0.4"/>`;
  // horns — short hooked ivory horns
  g += `<path d="M-126 -202 C -146 -214 -162 -226 -170 -246 C -174 -254 -166 -258 -160 -250 C -148 -234 -132 -222 -116 -212 Z" fill="${horn}" opacity="0.7"/>`;
  g += `<path d="M-166 -246 C -170 -254 -162 -258 -156 -250" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`;
  g += `<path d="M-136 -190 C -156 -198 -178 -204 -194 -224 C -198 -230 -192 -236 -186 -230 C -168 -216 -150 -212 -132 -206 Z" fill="${horn}"/>`;
  g += `<path d="M-190 -226 C -196 -232 -190 -238 -184 -232" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`;
  g += `<path d="M-142 -194 C -160 -200 -178 -208 -190 -222" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>`;
  g += `<path d="M-156 -200 C -158 -204 -160 -206 -164 -208 M-168 -206 C -170 -210 -172 -212 -176 -214" fill="none" stroke="${dark}" stroke-width="2.2" stroke-linecap="round" opacity="0.35"/>`;
  // eye & brow
  g += `<circle cx="-160" cy="-172" r="5.6" fill="${eye}"/><circle cx="-158.2" cy="-173.8" r="1.9" fill="#fff" opacity="0.92"/>`;
  g += `<path d="M-170 -183 C -162 -188 -152 -187 -146 -181" fill="none" stroke="${dark}" stroke-width="3.6" stroke-linecap="round" opacity="0.75"/>`;
  // ear
  g += `<path d="M-120 -196 C -128 -208 -140 -204 -138 -192 C -130 -188 -124 -190 -120 -196 Z" fill="${mid}"/>`;
  if (snow) {
    // snow resting on the hump and back
    g += `<path d="M-110 -228 C -106 -250 -86 -262 -60 -264 C -32 -266 -6 -254 8 -232 C -10 -244 -38 -250 -64 -246 C -88 -242 -102 -236 -110 -228 Z" fill="${snow}"/>`;
    g += `<ellipse cx="-60" cy="-258" rx="40" ry="7" fill="#ffffff" opacity="0.85"/>`;
    g += `<path d="M26 -228 C 56 -218 90 -204 112 -178 C 84 -192 52 -204 24 -214 Z" fill="${snow}" opacity="0.92"/>`;
    g += `<ellipse cx="-150" cy="-202" rx="17" ry="6" fill="${snow}" opacity="0.92" transform="rotate(-16 -150 -202)"/>`;
    g += `<circle cx="-188" cy="-184" r="3.4" fill="${snow}"/><circle cx="-172" cy="-190" r="2.6" fill="${snow}"/><circle cx="-102" cy="-230" r="5" fill="${snow}"/>`;
    g += `<ellipse cx="-82" cy="-232" rx="9" ry="4" fill="${snow}" opacity="0.85" transform="rotate(24 -82 -232)"/>`;
  }
  g += `</g>`;
  return g;
}

export function card214(s: Scene): void {
  const bg = s.lin([
    [0, "#39496a"],
    [0.28, "#647a9c"],
    [0.55, "#9db2cc"],
    [0.78, "#cddbea"],
    [1, "#e9f1f8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // pale blizzard sun
  s.add(s.halo(444, 160, 200, "#f2f7ff", 0.7, 0.3));
  s.add(`<circle cx="444" cy="160" r="38" fill="#f8fbff" opacity="0.9" filter="${s.blur(4)}"/>`);

  // wind-driven snow bands in the sky
  const wBlur = s.blur(6);
  s.add(
    `<g fill="none" stroke-linecap="round" filter="${wBlur}">` +
      `<path d="M-40 150 C 90 96 220 120 340 90 C 430 68 520 84 640 60" stroke="#f2f8ff" stroke-width="30" opacity="0.34"/>` +
      `<path d="M-30 250 C 120 206 260 224 400 188 C 480 170 560 180 640 168" stroke="#ffffff" stroke-width="20" opacity="0.3"/>` +
      `<path d="M-20 340 C 110 300 250 328 380 288" stroke="#e8f2fc" stroke-width="16" opacity="0.3"/>` +
      `<path d="M60 60 C 150 30 260 40 340 70" stroke="#ffffff" stroke-width="14" opacity="0.26"/>` +
      `</g>`,
  );
  // wind curls
  s.add(
    `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.42">` +
      `<path d="M96 226 C 140 196 196 206 212 236 C 224 262 198 280 172 268 C 150 258 158 232 182 232" stroke-width="5"/>` +
      `<path d="M472 300 C 508 274 552 282 566 306 C 576 328 552 342 532 332" stroke-width="4.4"/>` +
      `<path d="M20 430 C 60 408 112 418 132 444" stroke-width="4"/>` +
      `</g>`,
  );

  // distant snowy hills & windbreak pines
  s.add(ridge([[0, 512], [90, 480], [190, 500], [300, 468], [420, 496], [520, 474], [600, 492]], "#8ea3c0", 820, { opacity: 0.85 }));
  s.add(
    pine(54, 512, 70, "#5f7392", 0.8, "#e6eef8"),
    pine(86, 520, 54, "#566a8a", 0.8, "#e6eef8"),
    pine(126, 510, 44, "#62779a", 0.7, "#e6eef8"),
    pine(548, 506, 74, "#5f7392", 0.8, "#e6eef8"),
    pine(514, 516, 56, "#566a8a", 0.8, "#e6eef8"),
  );
  s.add(ridge([[0, 576], [110, 548], [230, 570], [350, 542], [470, 568], [600, 546]], s.lin([[0, "#cddcec"], [1, "#a3b8d2"]]), 820));
  // distant tiny bison herd silhouette
  s.add(bison(s, 506, 548, 0.2, 1, { dark: "#4f6384", mid: "#627899", light: "#7f95b4", horn: "#c8d6e8" }));
  s.add(bison(s, 466, 554, 0.16, 1, { dark: "#586c8c", mid: "#6d82a2", light: "#8ba0bc", horn: "#c8d6e8" }));

  // snowfield
  const snowDrift = s.lin([[0, "#e8f1fa"], [0.45, "#c6d8ea"], [1, "#8ea6c8"]]);
  s.add(ridge([[0, 660], [120, 628], [260, 652], [400, 622], [520, 650], [600, 636]], snowDrift, 820));
  s.add(ridge([[0, 744], [120, 720], [260, 746], [420, 724], [540, 752], [600, 738]], s.lin([[0, "#f4f9ff"], [1, "#b3c8e0"]]), 820));
  // drift shadows
  s.add(
    `<path d="M40 690 C 110 668 190 678 250 700 C 180 696 110 702 40 690 Z" fill="#8fa8c8" opacity="0.45"/>` +
      `<path d="M340 712 C 420 694 500 704 566 726 C 490 718 420 724 340 712 Z" fill="#8fa8c8" opacity="0.4"/>` +
      `<ellipse cx="330" cy="736" rx="190" ry="26" fill="#6882a8" opacity="0.45"/>`,
  );

  // second bison behind on the left, facing right toward the main herd
  s.add(bison(s, 104, 706, 0.64, -1, { dark: "#3c2823", mid: "#5e3f31", light: "#8a624a", horn: "#c9b891", snow: "#eef5fc", breath: "#ffffff", eye: "#140d0c" }));

  // main bison, foreground center-right, facing left
  s.add(bison(s, 404, 746, 1.1, 1, { dark: "#2f1d19", mid: "#563629", light: "#8a5d3f", horn: "#cfbf98", snow: "#f2f8ff", breath: "#ffffff", eye: "#120b0b" }));
  // calf tucked at lower right
  s.add(bison(s, 552, 776, 0.42, 1, { dark: "#3a2520", mid: "#674434", light: "#96694a", horn: "#c9b891", snow: "#f2f8ff", breath: "#ffffff", eye: "#120b0b" }));

  // foreground snow drift & buried grass
  s.add(ridge([[0, 786], [130, 766], [270, 790], [430, 772], [550, 796], [600, 786]], s.lin([[0, "#eef6ff"], [1, "#a6bddb"]]), 820));
  for (const [gx, gy, gs] of [[48, 760, 26], [102, 774, 22], [252, 790, 20], [470, 794, 26], [578, 776, 24], [420, 778, 18]] as const) {
    s.add(grassTuft(gx, gy, gs, "#8d7b6a"));
  }

  // whirling blizzard snow streaks in foreground
  s.add(
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M-20 624 C 120 600 240 628 360 606 C 450 590 540 610 620 592" stroke="#ffffff" stroke-width="6" opacity="0.55"/>` +
      `<path d="M-20 678 C 100 660 190 684 300 668 C 400 654 500 674 620 656" stroke="#f4faff" stroke-width="4" opacity="0.5"/>` +
      `<path d="M-20 528 C 70 512 150 524 226 512" stroke="#ffffff" stroke-width="4" opacity="0.45"/>` +
      `<path d="M360 470 C 430 452 500 464 620 444" stroke="#f4faff" stroke-width="4.4" opacity="0.42"/>` +
      `<path d="M40 748 C 160 730 280 744 380 726 C 460 712 540 726 620 714" stroke="#ffffff" stroke-width="4" opacity="0.45"/>` +
      `</g>`,
  );
  // snowflakes
  s.add(scatter(2141, 78, [10, 20, 590, 780], ["#ffffff", "#eaf3ff", "#d8e8fa"], 1.2, 4.2, 0.4, 0.95));
  s.add(scatter(2143, 26, [10, 10, 590, 780], ["#ffffff"], 3.4, 6.4, 0.5, 0.95));
  s.add(dust(2145, 34, [20, 560], [580, 700], 44, ["#ffffff", "#e8f2ff"], { rMax: 3.4, sparkle: 0.3, oMin: 0.45, oMax: 0.95 }));
  s.add(sparkle(140, 640, 7, "#ffffff", 0.9), sparkle(492, 602, 6, "#f4faff", 0.85), sparkle(286, 560, 5, "#ffffff", 0.8), sparkle(566, 678, 6, "#eaf3ff", 0.85));
  // soft white haze
  s.add(`<rect width="600" height="800" fill="${s.linAt([[0, "#eef5ff", 0.0], [0.6, "#eef5ff", 0.05], [1, "#ffffff", 0.18]], 0, 0, 0, 800)}"/>`);

  s.vignette(0.4, "#101c34");
}

/* ================================================================== */
/* 215 — The Hummingbird's Garden                                      */
/* ================================================================== */

function trumpetFlower(
  s: Scene,
  bx: number,
  by: number,
  mx: number,
  my: number,
  r: number,
  rot: number,
  c1: string,
  c2: string,
  c3: string,
  c4: string,
): string {
  const ang = (Math.atan2(my - by, mx - bx) * 180) / Math.PI;
  const d = Math.hypot(mx - bx, my - by);
  const grad = s.linAt([[0, c1], [0.6, c2], [1, c3]], bx, by, mx, my);
  let g = `<g transform="translate(${f(bx)} ${f(by)}) rotate(${f(ang)})">`;
  g += `<path d="M0 -6 C ${f(d * 0.35)} -12 ${f(d * 0.7)} -${f(r * 0.42)} ${f(d)} -${f(r * 0.58)} L ${f(d)} ${f(r * 0.58)} C ${f(d * 0.7)} ${f(r * 0.42)} ${f(d * 0.35)} 12 0 6 Z" fill="${grad}"/>`;
  g += `<path d="M2 -4 C ${f(d * 0.35)} -8 ${f(d * 0.7)} -${f(r * 0.3)} ${f(d - 4)} -${f(r * 0.42)}" fill="none" stroke="#ffe08a" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`;
  g += `</g>`;
  g += `<g transform="translate(${f(mx)} ${f(my)}) rotate(${f(rot)})">`;
  let petals = "";
  for (let i = 0; i < 5; i++) {
    petals += `<path d="M0 0 C -${f(r * 0.5)} -${f(r * 0.28)} -${f(r * 0.56)} -${f(r * 0.92)} 0 -${f(r * 1.02)} C ${f(r * 0.56)} -${f(r * 0.92)} ${f(r * 0.5)} -${f(r * 0.28)} 0 0 Z" fill="${c1}" transform="rotate(${i * 72})"/>`;
  }
  g += petals;
  for (let i = 0; i < 5; i++) {
    petals += `<path d="M0 0 C -${f(r * 0.34)} -${f(r * 0.2)} -${f(r * 0.38)} -${f(r * 0.62)} 0 -${f(r * 0.68)} C ${f(r * 0.38)} -${f(r * 0.62)} ${f(r * 0.34)} -${f(r * 0.2)} 0 0 Z" fill="${c2}" transform="rotate(${i * 72 + 36})" opacity="0.92"/>`;
  }
  g += `<circle r="${f(r * 0.36)}" fill="${s.radAt([[0, c4], [0.6, c3], [1, c2]], 0, 0, r * 0.36)}"/>`;
  g += `<circle r="${f(r * 0.14)}" fill="${c4}" opacity="0.8"/>`;
  g += `<path d="M-4 -6 L-10 -${f(r * 0.3)} M2 -6 L4 -${f(r * 0.34)} M8 -4 L14 -${f(r * 0.24)}" stroke="#fff3c4" stroke-width="2.4" stroke-linecap="round"/>`;
  g += `<circle cx="-10" cy="${f(-r * 0.3)}" r="3.4" fill="#fff3c4"/><circle cx="4" cy="${f(-r * 0.34)}" r="3.4" fill="#fff3c4"/><circle cx="14" cy="${f(-r * 0.24)}" r="3" fill="#fff3c4"/>`;
  g += `</g>`;
  return g;
}

function broadLeaf(x: number, y: number, len: number, ang: number, fill: string, vein: string): string {
  const w = len * 0.46;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})">` +
    `<path d="M0 0 C ${f(len * 0.2)} -${f(w)} ${f(len * 0.72)} -${f(w * 0.95)} ${f(len)} 0 C ${f(len * 0.72)} ${f(w * 0.95)} ${f(len * 0.2)} ${f(w)} 0 0 Z" fill="${fill}"/>` +
    `<path d="M${f(len * 0.06)} 0 C ${f(len * 0.4)} -${f(w * 0.1)} ${f(len * 0.7)} -${f(w * 0.08)} ${f(len * 0.92)} 0" fill="none" stroke="${vein}" stroke-width="${f(Math.max(1.6, len * 0.035))}" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M${f(len * 0.34)} -2 L${f(len * 0.5)} -${f(w * 0.42)} M${f(len * 0.5)} -2 L${f(len * 0.68)} -${f(w * 0.36)} M${f(len * 0.4)} 2 L${f(len * 0.56)} ${f(w * 0.38)}" fill="none" stroke="${vein}" stroke-width="${f(Math.max(1.2, len * 0.024))}" stroke-linecap="round" opacity="0.42"/>` +
    `</g>`
  );
}

export function card215(s: Scene): void {
  const bg = s.lin([
    [0, "#fff1c4"],
    [0.24, "#fbe3a4"],
    [0.46, "#cfe2a2"],
    [0.68, "#84bc80"],
    [0.86, "#4c9366"],
    [1, "#2c6a50"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);

  // morning sun
  s.add(s.halo(112, 112, 280, "#fff3b8", 0.9, 0.3));
  s.add(`<circle cx="112" cy="112" r="56" fill="#fffbe2" filter="${s.glow(12, 2)}"/>`);
  s.add(lightShaft(s, [[112, 112], [330, 430], [520, 520]], "#fff6c8", 0.32, 14));
  s.add(lightShaft(s, [[96, 96], [140, 500], [330, 610]], "#fff2b8", 0.24, 16));
  s.add(lightShaft(s, [[140, 120], [560, 330], [600, 520]], "#fff6d0", 0.2, 18));

  // soft background garden
  const softBlur = s.blur(5);
  s.add(
    `<g filter="${softBlur}">` +
      `<ellipse cx="90" cy="520" rx="150" ry="120" fill="#6fae74" opacity="0.65"/>` +
      `<ellipse cx="530" cy="500" rx="170" ry="130" fill="#5fa06c" opacity="0.7"/>` +
      `<ellipse cx="300" cy="590" rx="220" ry="110" fill="#4f9466" opacity="0.7"/>` +
      `<ellipse cx="480" cy="660" rx="190" ry="120" fill="#3a7f5c" opacity="0.8"/>` +
      `<ellipse cx="80" cy="690" rx="180" ry="110" fill="#2f7054" opacity="0.85"/>` +
      `</g>`,
  );
  // distant tree puffs & hedge
  s.add(
    `<g opacity="0.55">` +
      `<circle cx="60" cy="420" r="88" fill="#6aa872"/>` +
      `<circle cx="150" cy="450" r="70" fill="#7cb67c"/>` +
      `<circle cx="560" cy="430" r="96" fill="#609c6c"/>` +
      `<circle cx="452" cy="470" r="66" fill="#79b47a"/>` +
      `<circle cx="300" cy="500" r="90" fill="#66a672"/>` +
      `</g>`,
  );
  // bokeh orbs
  for (const [bx, by, br, bc, bo] of [
    [72, 250, 34, "#fff6d0", 0.5],
    [160, 320, 20, "#ffe9a8", 0.45],
    [246, 210, 24, "#ffffff", 0.4],
    [356, 150, 30, "#fff2b8", 0.45],
    [430, 240, 18, "#ffe9b0", 0.4],
    [540, 210, 26, "#fff6d0", 0.42],
    [510, 340, 16, "#ffd6a8", 0.4],
    [52, 420, 22, "#fff2c0", 0.34],
    [286, 120, 14, "#ffffff", 0.45],
  ] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="${bc}" opacity="${bo}" filter="${s.blur(3)}"/>`);
  }

  // hanging nectar feeder top-right (soft focus background)
  s.add(
    `<g transform="translate(506 0)" opacity="0.94">` +
      `<path d="M0 0 L0 60" stroke="#6a5a3a" stroke-width="3"/>` +
      `<circle cx="0" cy="56" r="8" fill="none" stroke="#8a7a52" stroke-width="3.4"/>` +
      // glass jar
      `<rect x="-34" y="78" width="68" height="86" rx="22" fill="#fff6e2" opacity="0.9"/>` +
      `<path d="M-34 116 L34 116 L34 142 C34 156 22 164 0 164 C-22 164 -34 156 -34 142 Z" fill="#f25a4e"/>` +
      `<path d="M-34 116 C -18 122 18 122 34 116 L34 120 C 18 126 -18 126 -34 120 Z" fill="#ff8a70" opacity="0.8"/>` +
      `<path d="M-22 92 C -26 102 -26 112 -24 120" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.75"/>` +
      // lid & hanger
      `<rect x="-30" y="62" width="60" height="14" rx="6" fill="#d7a45a"/>` +
      `<rect x="-38" y="72" width="76" height="10" rx="5" fill="#b98a48"/>` +
      // feeding ports & perch
      `<circle cx="-22" cy="150" r="6" fill="#ffd166"/><circle cx="22" cy="150" r="6" fill="#ffd166"/>` +
      `<rect x="-46" y="166" width="92" height="9" rx="4.5" fill="#c99a52"/>` +
      `<path d="M-30 164 L-34 178 M30 164 L34 178" stroke="#8a6a3a" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="-40" cy="128" r="5" fill="#fff3c4" opacity="0.8"/>` +
      `</g>`,
  );

  // garden trellis faint on the right
  s.add(
    `<g opacity="0.35" stroke="#f6edd2" stroke-width="5" stroke-linecap="round">` +
      `<path d="M430 360 L600 360 M430 440 L600 440 M430 520 L600 520 M470 330 L470 580 M540 330 L540 580"/>` +
      `</g>`,
  );

  // stems and big leaves of the trumpet vine
  const stemG = "#2f7c4f";
  s.add(
    `<path d="M150 800 C 128 700 170 600 210 540 C 236 500 244 450 256 404" fill="none" stroke="${stemG}" stroke-width="9" stroke-linecap="round"/>` +
      `<path d="M232 560 C 214 500 196 420 198 356" fill="none" stroke="${stemG}" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M206 600 C 190 560 168 520 148 498" fill="none" stroke="${stemG}" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M240 500 C 276 500 304 520 326 544" fill="none" stroke="${stemG}" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M198 440 C 176 420 170 380 170 352" fill="none" stroke="${stemG}" stroke-width="5" stroke-linecap="round"/>`,
  );
  s.add(
    broadLeaf(168, 640, 118, -158, "#2f8a56", "#8fe0a0"),
    broadLeaf(186, 686, 128, -28, "#3fa062", "#a4ecac"),
    broadLeaf(160, 600, 96, -118, "#267a4c", "#7fd694"),
    broadLeaf(200, 560, 102, -34, "#48aa68", "#b0f0b4"),
    broadLeaf(140, 740, 120, -148, "#1f6e46", "#6cc888"),
    broadLeaf(222, 520, 88, -72, "#58b474", "#c4f6c0"),
    broadLeaf(196, 480, 82, 22, "#3f9a5e", "#9ae6a4"),
    broadLeaf(146, 520, 88, -168, "#34925a", "#8fe0a0"),
    broadLeaf(258, 560, 86, 24, "#4fae6c", "#b6f0b8"),
  );

  // trumpet blooms
  s.add(trumpetFlower(s, 256, 404, 304, 352, 48, -22, "#ff5a5f", "#e8324a", "#ff8a5c", "#ffe9a0"));
  s.add(trumpetFlower(s, 154, 358, 196, 298, 40, -18, "#ff7a4a", "#e8483e", "#ffb05a", "#fff0b0"));
  s.add(trumpetFlower(s, 142, 504, 176, 454, 38, 14, "#ff5a6e", "#d92a52", "#ff9068", "#ffe9a0"));
  s.add(trumpetFlower(s, 310, 550, 344, 510, 34, 22, "#ff8a4a", "#e64a3a", "#ffbe62", "#fff2b8"));
  // buds
  s.add(
    `<path d="M206 470 C 194 450 206 430 224 430 C 232 444 226 466 212 476 Z" fill="#ff6a5a"/>` +
      `<path d="M212 476 C 202 458 212 440 224 434" fill="none" stroke="#ffb87a" stroke-width="3" opacity="0.7"/>` +
      `<path d="M176 396 C 164 380 172 360 188 360 C 196 372 192 388 182 398 Z" fill="#ff8460"/>` +
      `<path d="M270 588 C 260 572 266 554 280 552 C 288 566 284 580 276 588 Z" fill="#ff6a7a"/>` +
      `<path d="M140 428 C 130 414 136 396 150 394 C 158 408 154 420 146 428 Z" fill="#ff8a5c"/>`,
  );
  // tiny garden buds & leaves on stems
  s.add(
    leaf(228, 566, 34, -150, "#2f7c4f", "#8fe0a0"),
    leaf(194, 610, 30, -32, "#3f9a5e", "#9ae6a4"),
  );

  // HUMMINGBIRD hovering at right, facing the main bloom
  s.add(s.halo(420, 360, 120, "#fff6c8", 0.45, 0.4));
  const hum = `<g transform="translate(424 356) rotate(14) scale(1.12)">` +
    // far wing (blurred motion ghosts)
    `<g opacity="0.3" filter="${s.blur(2)}">` +
      `<path d="M-4 -18 C 18 -72 54 -98 82 -92 C 66 -70 42 -40 16 -14 Z" fill="#dff8f2" transform="rotate(-30 -4 -18)"/>` +
      `<path d="M-4 -18 C 18 -72 54 -98 82 -92 C 66 -70 42 -40 16 -14 Z" fill="#dff8f2" transform="rotate(8 -4 -18)"/>` +
      `<path d="M-4 -18 C 18 -72 54 -98 82 -92 C 66 -70 42 -40 16 -14 Z" fill="#bff0e8" transform="rotate(24 -4 -18)"/>` +
      `</g>` +
    // far wing solid
    `<g transform="rotate(-16 -2 -16)" opacity="0.7">` +
      `<path d="M-2 -16 C 10 -58 34 -84 58 -88 C 48 -66 30 -38 12 -12 Z" fill="#8ed8cc"/>` +
      `<path d="M2 -22 C 14 -54 32 -74 50 -80" fill="none" stroke="#e8fffa" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>` +
      `</g>` +
    // tail feathers fanning back
    `<path d="M18 8 C 42 16 68 28 88 46 C 74 46 58 40 44 34 C 54 48 62 62 66 76 C 52 64 38 50 28 38 C 24 46 20 54 14 60 C 14 44 14 28 10 14 Z" fill="#145a56"/>` +
    `<path d="M22 12 C 44 20 66 32 82 44" fill="none" stroke="#5fd0b8" stroke-width="3" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M28 24 C 40 38 50 52 58 66" fill="none" stroke="#5fd0b8" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>` +
    // body
    `<path d="M-30 -14 C -22 -30 4 -28 22 -12 C 36 0 38 18 24 26 C 8 34 -14 30 -26 16 C -34 6 -36 -4 -30 -14 Z" fill="${s.lin([[0, "#5fe0a0"], [0.45, "#1fa26e"], [1, "#0f6a58"]])}"/>` +
    // pale belly
    `<path d="M-22 14 C -8 26 12 28 26 20 C 14 32 -8 32 -22 14 Z" fill="#f4f8e8" opacity="0.9"/>` +
    // emerald shimmer on back
    `<path d="M-14 -20 C -2 -26 14 -22 26 -8" fill="none" stroke="#b8ffd0" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
    // head
    `<circle cx="-32" cy="-14" r="16" fill="${s.lin([[0, "#4fd898"], [1, "#128a62"]])}"/>` +
    // ruby gorget
    `<path d="M-46 -4 C -38 8 -22 10 -12 2 C -20 -2 -40 -4 -46 -4 Z" fill="#e8325a"/>` +
    `<path d="M-44 0 C -36 8 -24 8 -16 2" fill="none" stroke="#ff8aa0" stroke-width="2.8" stroke-linecap="round" opacity="0.75"/>` +
    // crown highlight
    `<path d="M-42 -24 C -34 -30 -24 -30 -18 -24" fill="none" stroke="#d8ffe4" stroke-width="3" stroke-linecap="round" opacity="0.75"/>` +
    // eye
    `<circle cx="-38" cy="-17" r="4.4" fill="#10201c"/><circle cx="-39.4" cy="-18.6" r="1.6" fill="#fff"/>` +
    `<circle cx="-34" cy="-11" r="1.4" fill="#fff" opacity="0.8"/>` +
    // long slender beak
    `<path d="M-46 -13 C -64 -11 -86 -6 -108 2 C -88 -12 -66 -20 -46 -21 Z" fill="#1c2a2a"/>` +
    `<path d="M-48 -17 C -66 -16 -84 -10 -102 -1" fill="none" stroke="#6a8a8a" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>` +
    // cheek patch
    `<circle cx="-30" cy="-8" r="4" fill="#fff" opacity="0.7"/>` +
    // tucked feet
    `<path d="M-6 28 C -2 34 -2 38 -6 40 M4 28 C 6 34 8 36 12 38" fill="none" stroke="#2a2a22" stroke-width="2.4" stroke-linecap="round"/>` +
    // NEAR WING — raised & motion-blurred
    `<g>` +
      `<g opacity="0.28" filter="${s.blur(2.4)}">` +
        `<path d="M2 -18 C 28 -70 62 -96 92 -90 C 78 -66 52 -38 22 -12 Z" fill="#e8fffa" transform="rotate(-36 2 -18)"/>` +
        `<path d="M2 -18 C 28 -70 62 -96 92 -90 C 78 -66 52 -38 22 -12 Z" fill="#e8fffa" transform="rotate(-10 2 -18)"/>` +
        `<path d="M2 -18 C 28 -70 62 -96 92 -90 C 78 -66 52 -38 22 -12 Z" fill="#e8fffa" transform="rotate(14 2 -18)"/>` +
        `</g>` +
      `<g transform="rotate(-14 2 -18)" filter="${s.blur(0.8)}">` +
        `<path d="M0 -16 C 20 -62 52 -90 84 -90 C 72 -64 46 -34 20 -10 Z" fill="#dff8f2" opacity="0.86"/>` +
        `<path d="M6 -24 C 24 -58 48 -80 74 -84" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>` +
        `<path d="M12 -22 C 30 -50 50 -70 68 -76" fill="none" stroke="#8fd8d0" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
        `</g>` +
      `<path d="M-2 -14 C 8 -28 22 -30 30 -18 C 22 -8 8 -6 -2 -14 Z" fill="#1fa26e"/>` +
      `</g>` +
    // wing motion arcs
    `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.55">` +
      `<path d="M14 -44 C 26 -16 26 8 14 32" stroke-width="3"/>` +
      `<path d="M34 -52 C 52 -20 52 12 36 42" stroke-width="2.6" opacity="0.75"/>` +
      `<path d="M56 -60 C 78 -24 78 16 58 50" stroke-width="2.2" opacity="0.55"/>` +
      `</g>` +
    `</g>`;
  s.add(hum);

  // sparkles & drifting petals
  s.add(
    sparkle(318, 344, 7, "#fffbe6", 0.95), sparkle(356, 306, 5, "#fff3b8", 0.9), sparkle(388, 408, 6, "#ffffff", 0.85),
    sparkle(276, 412, 5, "#fff3b8", 0.85), sparkle(480, 418, 5, "#ffffff", 0.8), sparkle(150, 250, 6, "#fffbe6", 0.8),
    `<path d="M342 424 C 350 416 362 418 364 428 C 354 434 344 432 342 424 Z" fill="#ff8a7a" opacity="0.85"/>`,
    `<path d="M258 246 C 268 238 282 242 284 252 C 272 258 260 256 258 246 Z" fill="#ffb09a" opacity="0.8"/>`,
    `<path d="M468 470 C 476 462 490 464 492 474 C 480 480 470 478 468 470 Z" fill="#ff9a8a" opacity="0.75"/>`,
  );

  // foreground garden bed: leaves, blooms, grass
  s.add(
    broadLeaf(40, 820, 170, -58, "#1f6a48", "#62c084"),
    broadLeaf(96, 824, 150, -24, "#2a7c52", "#7fd694"),
    broadLeaf(566, 820, 170, -126, "#1c6244", "#5ab87e"),
    broadLeaf(508, 826, 150, -152, "#287650", "#76cc8e"),
    broadLeaf(310, 830, 150, -78, "#256f4c", "#6cc48a"),
    fern(40, 800, 130, -34, "#1c5a40", "#2a7452", "#154634", 9),
    fern(566, 800, 130, -146, "#1c5a40", "#2a7452", "#154634", 9),
  );
  s.add(
    wildflower(88, 790, 70, 16, "#ff9fb8", "#ffe08a", "#256b48", 7, -8),
    wildflower(156, 800, 56, 13, "#fff3cf", "#ffd166", "#256b48", 8, 5),
    wildflower(506, 796, 64, 14, "#c9b8ff", "#ffe08a", "#256b48", 7, 6),
    wildflower(446, 806, 50, 12, "#ffb3c8", "#ffe08a", "#256b48", 6, -5),
    wildflower(342, 808, 46, 11, "#fff3cf", "#f2a04a", "#256b48", 6, 3),
  );
  s.add(dust(2155, 34, [120, 200], [540, 660], 60, ["#fffbe0", "#ffe9a8", "#ffffff"], { rMax: 2.8, sparkle: 0.42, oMin: 0.35, oMax: 0.9 }));
  s.add(dust(2156, 20, [250, 330], [380, 450], 30, ["#ffe9a0", "#ffffff"], { rMax: 2.2, sparkle: 0.6, oMin: 0.5, oMax: 0.95 }));

  s.vignette(0.3, "#143024");
}

/* ================================================================== */
/* 216 — The Jungle Night                                              */
/* ================================================================== */

function rosette(x: number, y: number, r: number, rot: number, dark = "#4a2a14"): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  const n = 5;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.4;
    const px = Math.cos(a) * r * 0.86;
    const py = Math.sin(a) * r * 0.76;
    g += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(r * 0.4)}" ry="${f(r * 0.24)}" fill="${dark}" opacity="0.82" transform="rotate(${f((a * 180) / Math.PI + 90)} ${f(px)} ${f(py)})"/>`;
  }
  g += `<circle cx="0" cy="0" r="${f(r * 0.3)}" fill="${dark}" opacity="0.7"/>`;
  g += `</g>`;
  return g;
}

export function card216(s: Scene): void {
  const bg = s.lin([
    [0, "#07122c"],
    [0.24, "#0e2a44"],
    [0.48, "#123e4c"],
    [0.72, "#164a44"],
    [1, "#0a2428"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);

  // stars & moon
  s.add(starfield(2161, 46, [10, 10, 590, 360], ["#ffffff", "#cfe6ff", "#ffe9b0"], { rMax: 1.9, sparkle: 0.24, sparkleR: 5, oMin: 0.3, oMax: 0.9 }));
  s.add(s.halo(438, 142, 250, "#bfe4ff", 0.55, 0.32));
  s.add(s.halo(438, 142, 130, "#eaf6ff", 0.7, 0.36));
  s.add(`<circle cx="438" cy="142" r="62" fill="${s.radAt([[0, "#ffffff"], [0.62, "#e8f4ff"], [1, "#a8c8e8"]], 418, 122, 92)}" filter="${s.glow(8, 2)}"/>`);
  // moon craters
  s.add(
    `<circle cx="418" cy="126" r="12" fill="#b8d4ec" opacity="0.5"/><circle cx="456" cy="158" r="9" fill="#b8d4ec" opacity="0.45"/><circle cx="444" cy="108" r="6" fill="#b8d4ec" opacity="0.4"/><circle cx="410" cy="162" r="6" fill="#b8d4ec" opacity="0.4"/>`,
  );
  // thin clouds across the moon
  s.add(
    `<g opacity="0.5" filter="${s.blur(2)}">` +
      `<ellipse cx="368" cy="160" rx="120" ry="15" fill="#6f9cba"/>` +
      `<ellipse cx="512" cy="118" rx="96" ry="11" fill="#7aa8c2"/>` +
      `<ellipse cx="286" cy="104" rx="88" ry="10" fill="#4f7896"/>` +
      `</g>`,
  );

  // distant jungle treeline silhouettes in mist
  s.add(ridge([[0, 470], [60, 430], [120, 452], [190, 414], [260, 448], [330, 424], [410, 456], [490, 420], [560, 448], [600, 432]], "#134040", 820, { opacity: 0.85 }));
  s.add(waveBand(480, 10, 260, "#1c5850", 0.6, 640, { opacity: 0.5 }));
  s.add(`<rect x="0" y="440" width="600" height="150" fill="${s.lin([[0, "#8fd0c0", 0], [0.5, "#8fd0c0", 0.22], [1, "#8fd0c0", 0]])}"/>`);
  s.add(ridge([[0, 520], [70, 490], [150, 512], [220, 482], [300, 508], [390, 480], [470, 506], [550, 488], [600, 506]], "#0f3238", 820));

  // background palm / banana leaves
  s.add(
    leafFan(66, 470, 150, [-150, -128, -102, -78, -56], "#15423e", "#2a6a5c") +
      leafFan(540, 500, 140, [-128, -100, -72, -46, -24], "#15423e", "#2a6a5c") +
      leafFan(232, 520, 110, [-150, -118, -86, -58], "#123a3a", "#256054"),
  );

  // hanging vines from the top
  for (const [vx, vl, sw] of [[250, 180, 4], [296, 120, 3], [68, 150, 4], [560, 170, 4]] as const) {
    s.add(`<path d="M${vx} 0 C ${vx - 20} ${vl * 0.4} ${vx + 18} ${vl * 0.7} ${vx - 6} ${vl}" fill="none" stroke="#2a6a58" stroke-width="${sw}" stroke-linecap="round"/>`);
    for (let k = 0; k < 4; k++) {
      const ly = vl * (0.25 + k * 0.2);
      s.add(leaf(vx - 4, ly, 26, k % 2 ? -30 : 210, k % 2 ? "#2f7a62" : "#236050", "#6fb89a"));
    }
  }

  // thick branch crossing the scene
  const branchG = s.linAt([[0, "#4a4a3a"], [0.4, "#34382e"], [1, "#1c2422"]], 0, 450, 0, 610);
  s.add(`<path d="M-30 560 C 90 540 180 548 300 542 C 420 536 520 512 630 484 L630 530 C 520 556 420 580 300 586 C 180 592 80 592 -30 616 Z" fill="${branchG}"/>`);
  s.add(
    `<path d="M-30 560 C 90 540 180 548 300 542 C 420 536 520 512 630 484" fill="none" stroke="#9ac8b0" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M40 578 C 150 566 260 568 360 562 C 440 558 520 540 590 522" fill="none" stroke="#1a2220" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
      `<path d="M110 548 C 130 536 150 534 170 540" fill="none" stroke="#6f9a86" stroke-width="3" stroke-linecap="round" opacity="0.45"/>` +
      `<path d="M390 532 C 420 518 452 512 482 514" fill="none" stroke="#6f9a86" stroke-width="3" stroke-linecap="round" opacity="0.4"/>`,
  );
  // branch side twig & leaves
  s.add(`<path d="M520 520 C 552 500 572 478 588 450" fill="none" stroke="#2c3a30" stroke-width="10" stroke-linecap="round"/>`);
  s.add(leafFan(560, 486, 84, [-150, -118, -84, -48], "#1c5a4c", "#5fa88e"));

  // moss patches on branch
  s.add(
    `<path d="M60 558 C 80 548 110 548 132 556 C 110 566 82 568 60 558 Z" fill="#3f7a5a"/>` +
      `<path d="M430 546 C 462 534 500 526 526 520 C 510 536 470 548 430 546 Z" fill="#356e54"/>` +
      `<path d="M440 544 C 466 536 492 530 514 524" fill="none" stroke="#7ab88e" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`,
  );

  // JAGUAR resting on the branch, facing viewer
  s.add(ellipse(330, 552, 170, 22, "#0a1a1c", 'opacity="0.45"'));
  // tail curling around branch
  s.add(
    `<path d="M472 486 C 520 492 552 522 548 560 C 544 592 512 604 492 588" fill="none" stroke="#c98a34" stroke-width="22" stroke-linecap="round"/>` +
      `<path d="M472 486 C 520 492 552 522 548 560 C 544 592 512 604 492 588" fill="none" stroke="#8a5a22" stroke-width="7" stroke-linecap="round" opacity="0.4" stroke-dasharray="4 18"/>` +
      `<circle cx="492" cy="588" r="11" fill="#3a2414"/>`,
  );
  // body
  const jagG = s.linAt([[0, "#f2c05e"], [0.4, "#dd9c3c"], [1, "#a86c26"]], 250, 420, 450, 560);
  const jagD = s.linAt([[0, "#c48830"], [1, "#8a5a20"]], 250, 420, 450, 560);
  s.add(
    // far hind leg & rump
    `<path d="M392 470 C 440 452 490 462 500 492 C 506 512 492 530 462 534 L 392 530 Z" fill="${jagG}"/>` +
      // torso
      `<path d="M236 478 C 244 436 300 424 356 432 C 410 440 452 452 472 482 C 486 506 470 530 436 530 L 262 530 C 238 518 228 498 236 478 Z" fill="${jagG}"/>` +
      // haunch shading
      `<ellipse cx="440" cy="490" rx="46" ry="40" fill="${jagD}" opacity="0.5"/>`,
  );
  // ros  ettes on body & haunch
  for (const [rx, ry, rr, rot] of [
    [408, 468, 12, -10],
    [448, 476, 11, 14],
    [468, 502, 10, 30],
    [382, 494, 12, 12],
    [432, 510, 9, -8],
    [350, 470, 11, -14],
    [316, 462, 10, 6],
    [282, 474, 11, -18],
    [260, 500, 10, 20],
    [334, 502, 9, 0],
    [296, 506, 9, 12],
    [476, 464, 9, 40],
    [236, 512, 8, -10],
  ] as const) {
    s.add(rosette(rx, ry, rr, rot));
  }
  // hind paw resting on branch
  s.add(`<path d="M452 520 C 480 514 502 526 508 542 C 494 552 470 552 450 544 Z" fill="#e8b256"/>`);
  s.add(`<path d="M508 536 C 516 536 522 542 520 548 C 512 550 506 546 504 542 Z" fill="#f2c66a"/>`);
  s.add(`<path d="M500 538 L506 546 M508 534 L514 544" stroke="#6e4a20" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`);

  // front legs draped over branch
  s.add(
    `<path d="M240 496 C 224 520 222 548 232 570 C 240 582 262 582 270 570 C 276 546 282 518 292 498 Z" fill="${jagG}"/>` +
      `<path d="M300 498 C 288 524 288 552 298 574 C 308 586 330 584 336 570 C 340 546 344 520 350 500 Z" fill="${jagG}"/>` +
      // paws with toes
      `<ellipse cx="252" cy="574" rx="24" ry="14" fill="#f2c66a"/><ellipse cx="318" cy="578" rx="24" ry="14" fill="#f2c66a"/>` +
      `<path d="M238 578 L240 588 M252 580 L252 590 M266 578 L264 588 M304 582 L306 592 M318 584 L318 594 M332 582 L330 592" stroke="#7a5224" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`,
  );
  for (const [rx, ry, rr, rot] of [
    [258, 522, 8, 10],
    [266, 550, 7, -12],
    [316, 528, 8, -8],
    [314, 556, 7, 14],
    [282, 512, 7, 0],
  ] as const) {
    s.add(rosette(rx, ry, rr, rot));
  }

  // head — big, front-facing, golden eyes
  s.add(s.halo(300, 412, 120, "#ffd67a", 0.28, 0.4));
  // ears
  s.add(
    `<circle cx="250" cy="374" r="24" fill="#d99a3e"/><circle cx="250" cy="376" r="14" fill="#3a2418"/><circle cx="248" cy="374" r="8" fill="#c9855a" opacity="0.6"/>` +
      `<circle cx="350" cy="374" r="24" fill="#d99a3e"/><circle cx="350" cy="376" r="14" fill="#3a2418"/><circle cx="352" cy="374" r="8" fill="#c9855a" opacity="0.6"/>`,
  );
  // cheek ruffs & head shape
  s.add(
    `<path d="M246 406 C 238 436 250 466 276 478 C 292 486 310 486 326 478 C 352 466 362 436 354 406 C 346 372 322 356 300 356 C 278 356 254 372 246 406 Z" fill="${jagG}"/>` +
      `<path d="M244 422 C 232 446 242 466 260 472 C 254 458 254 444 260 430 Z" fill="#f2c66a"/>` +
      `<path d="M356 422 C 368 446 358 466 340 472 C 346 458 346 444 340 430 Z" fill="#f2c66a"/>`,
  );
  // forehead & cheek rosettes (small)
  for (const [rx, ry, rr, rot] of [
    [272, 380, 7, -16],
    [300, 372, 7, 0],
    [328, 380, 7, 16],
    [258, 402, 6, -30],
    [342, 402, 6, 30],
    [286, 394, 5, 0],
    [314, 394, 5, 0],
  ] as const) {
    s.add(rosette(rx, ry, rr, rot, "#4a2a14"));
  }
  // pale muzzle & chin
  s.add(
    `<ellipse cx="284" cy="446" rx="30" ry="24" fill="#fbe6bc"/>` +
      `<ellipse cx="316" cy="446" rx="30" ry="24" fill="#fbe6bc"/>` +
      `<ellipse cx="300" cy="474" rx="26" ry="15" fill="#fdf1d8"/>`,
  );
  // nose
  s.add(
    `<path d="M282 426 C 290 418 310 418 318 426 C 316 440 308 448 300 450 C 292 448 284 440 282 426 Z" fill="#c26a62"/>` +
      `<path d="M286 426 C 292 422 308 422 314 426" fill="none" stroke="#f0a8a0" stroke-width="3" stroke-linecap="round" opacity="0.75"/>` +
      `<ellipse cx="292" cy="432" rx="4.4" ry="3" fill="#5a2a2a"/><ellipse cx="308" cy="432" rx="4.4" ry="3" fill="#5a2a2a"/>`,
  );
  // mouth & chin line
  s.add(
    `<path d="M300 450 L300 458 M300 458 C 292 466 280 466 274 460 M300 458 C 308 466 320 466 326 460" fill="none" stroke="#5a3a22" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M288 468 C 294 472 306 472 312 468" fill="none" stroke="#c9a270" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>`,
  );
  // glow halos & golden eyes
  s.add(s.halo(272, 408, 34, "#ffd257", 0.75, 0.36), s.halo(328, 408, 34, "#ffd257", 0.75, 0.36));
  s.add(
    `<path d="M256 410 C 262 396 280 394 288 406 C 282 420 264 422 256 410 Z" fill="#ffe27a" stroke="#2a1a10" stroke-width="4"/>` +
      `<path d="M344 410 C 338 396 320 394 312 406 C 318 420 336 422 344 410 Z" fill="#ffe27a" stroke="#2a1a10" stroke-width="4"/>` +
      `<ellipse cx="273" cy="408" rx="4.8" ry="9" fill="#1c120c"/><ellipse cx="327" cy="408" rx="4.8" ry="9" fill="#1c120c"/>` +
      `<circle cx="270.4" cy="403.6" r="2.2" fill="#fff"/><circle cx="324.4" cy="403.6" r="2.2" fill="#fff"/>` +
      `<path d="M252 396 C 264 384 284 384 294 392" fill="none" stroke="#6e4a1e" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
      `<path d="M348 396 C 336 384 316 384 306 392" fill="none" stroke="#6e4a1e" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
  );
  // whiskers
  s.add(
    `<g fill="none" stroke="#fff6e0" stroke-linecap="round" opacity="0.8" stroke-width="2">` +
      `<path d="M272 448 C 250 444 230 446 214 452"/><path d="M272 454 C 250 454 234 460 220 468"/><path d="M272 460 C 254 464 242 472 232 480"/>` +
      `<path d="M328 448 C 350 444 370 446 386 452"/><path d="M328 454 C 350 454 366 460 380 468"/><path d="M328 460 C 346 464 358 472 368 480"/>` +
      `</g>`,
  );
  // moonlit rim highlight along the back
  s.add(
    `<path d="M304 358 C 326 358 388 426 448 444 C 470 450 486 456 496 468" fill="none" stroke="#dff4ff" stroke-width="4" stroke-linecap="round" opacity="0.4"/>`,
  );

  // fireflies drifting through the jungle
  const flyGlow = s.rad([[0, "#ffe27a", 0.6], [0.32, "#ffe27a", 0.26], [1, "#ffe27a", 0]]);
  const flyRand = rng(2166);
  let flies = "";
  for (let i = 0; i < 46; i++) {
    const fx = 24 + flyRand() * 552;
    const fy = 80 + flyRand() * 640;
    const fr = 2 + flyRand() * 3.2;
    const big = flyRand() > 0.55;
    flies += `<circle cx="${f(fx)}" cy="${f(fy)}" r="${f(fr * (big ? 5.4 : 4.2))}" fill="${flyGlow}"/>`;
    flies += dot(fx, fy, big ? 2.6 : 1.8, "#fff8c8", 0.98);
    if (big) flies += sparkle(fx, fy, 5.2, "#fff2a8", 0.85, flyRand() * 40);
  }
  s.add(flies);

  // foreground foliage framing the corners
  s.add(
    leafFan(-4, 806, 160, [-64, -42, -20, 2], "#0c2c2e", "#1f5a4c") +
      leafFan(606, 812, 164, [-182, -160, -138, -116], "#0c2c2e", "#1f5a4c") +
      leafFan(60, 830, 120, [-86, -64, -40], "#123a38", "#276656") +
      leafFan(542, 830, 124, [-142, -118, -94], "#123a38", "#276656"),
  );
  // broad foreground monstera-style leaves
  s.add(
    broadLeaf(10, 700, 150, -36, "#0e3434", "#256656") +
      broadLeaf(590, 720, 150, -144, "#0e3434", "#256656") +
      broadLeaf(300, 840, 130, -86, "#0c2e30", "#1f5a4c") +
      broadLeaf(160, 840, 130, -66, "#103a38", "#276656") +
      broadLeaf(450, 842, 130, -112, "#103a38", "#276656"),
  );
  // sleeping owl? no — keep it jaguar's night
  s.add(scatter(2168, 14, [30, 340, 570, 760], ["#ffe9a0", "#d8ffe0"], 1.2, 2.4, 0.35, 0.8));

  s.vignette(0.46, "#03101c");
}

/* ================================================================== */
/* 217 — The Slot Canyon                                               */
/* ================================================================== */

export function card217(s: Scene): void {
  // deep shadow base
  const base = s.lin([
    [0, "#2e1512"],
    [0.3, "#5a2618"],
    [0.62, "#8a3a1e"],
    [0.82, "#b65526"],
    [1, "#5a2a1c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${base}"/>`);

  // bright slit of morning sky at the top
  s.add(s.halo(300, 6, 220, "#fff3c4", 0.85, 0.36));
  s.add(`<path d="M188 0 L408 0 C 390 40 356 64 302 70 C 244 64 208 38 188 0 Z" fill="${s.lin([[0, "#e8fbff"], [0.6, "#a8e6f5"], [1, "#ffe9b0"]])}"/>`);
  s.add(`<ellipse cx="300" cy="60" rx="130" ry="34" fill="#fff6d0" opacity="0.6" filter="${s.blur(8)}"/>`);

  // canyon walls — left and right, smooth water-carved curves
  const lWall = s.linAt([[0, "#3a1814"], [0.32, "#7a321c"], [0.62, "#d96a2a"], [0.82, "#f29a4a"], [1, "#8a3c20"]], 0, 0, 340, 800);
  const rWall = s.linAt([[0, "#33140f"], [0.3, "#6e2c18"], [0.6, "#c25c26"], [0.8, "#e88a3c"], [1, "#7a341e"]], 600, 0, 250, 800);
  // left wall silhouette
  s.add(
    `<path d="M0 0 L216 0 C 246 76 286 150 270 238 C 254 326 206 384 220 470 C 232 544 300 590 316 660 C 326 712 300 762 280 800 L0 800 Z" fill="${lWall}"/>` +
      `<path d="M0 0 L216 0 C 246 76 286 150 270 238 C 254 326 206 384 220 470 C 232 544 300 590 316 660 C 326 712 300 762 280 800" fill="none" stroke="#ffd08a" stroke-width="6" opacity="0.45"/>`,
  );
  // right wall silhouette
  s.add(
    `<path d="M600 0 L392 0 C 360 84 324 148 340 228 C 356 312 398 366 382 456 C 368 534 294 584 276 652 C 264 706 286 760 312 800 L600 800 Z" fill="${rWall}"/>` +
      `<path d="M600 0 L392 0 C 360 84 324 148 340 228 C 356 312 398 366 382 456 C 368 534 294 584 276 652 C 264 706 286 760 312 800" fill="none" stroke="#ffd08a" stroke-width="6" opacity="0.4"/>`,
  );

  // flowing sandstone striations on left wall
  const striL = [
    "M20 30 C 120 90 218 150 204 250 C 190 340 96 380 110 480 C 122 560 220 606 240 690 C 248 732 224 772 208 800",
    "M66 12 C 156 76 244 142 238 232 C 232 320 150 372 160 452 C 172 530 260 588 278 668 C 288 720 258 768 246 800",
    "M6 140 C 66 180 128 220 126 288 C 124 360 46 400 58 480 C 68 552 160 598 186 676 C 196 722 176 770 158 800",
    "M6 300 C 58 330 92 376 88 438 C 84 502 40 540 70 604 C 96 660 150 690 150 752",
    "M108 54 C 188 108 262 166 250 252",
  ];
  for (const [d, c, w, o] of [
    [striL[0], "#ffcf88", 14, 0.3],
    [striL[1], "#3a1510", 16, 0.36],
    [striL[2], "#ff9a4a", 10, 0.34],
    [striL[3], "#2f100e", 12, 0.4],
    [striL[4], "#ffe2ac", 8, 0.35],
    ["M-10 226 C 60 250 160 288 184 350 C 202 400 160 432 120 444", "#2c100d", 18, 0.3],
    ["M-10 420 C 44 436 96 472 96 520", "#ffb866", 9, 0.3],
    ["M20 620 C 80 646 140 678 156 730", "#3a1510", 14, 0.3],
  ] as const) {
    s.add(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`);
  }
  // flowing striations on right wall
  for (const [d, c, w, o] of [
    ["M580 36 C 486 96 348 150 362 242 C 376 328 470 366 458 456 C 446 534 350 584 330 660 C 320 712 344 766 366 800", "#ffd490", 14, 0.3],
    ["M534 14 C 446 74 336 140 342 226 C 348 310 430 358 420 440 C 410 516 324 578 306 656 C 296 714 326 766 338 800", "#3a1510", 16, 0.34],
    ["M594 160 C 530 200 468 236 468 300 C 468 360 548 400 534 480 C 522 550 430 594 406 672 C 396 718 416 768 434 800", "#ff9a4a", 11, 0.32],
    ["M594 320 C 544 346 508 388 510 444 C 512 502 560 544 528 610 C 502 660 452 690 452 746", "#2f100e", 12, 0.4],
    ["M486 58 C 416 110 352 164 358 250", "#ffe2ac", 8, 0.34],
    ["M610 430 C 560 448 518 478 512 524", "#3a1510", 14, 0.28],
    ["M580 640 C 524 660 476 692 462 742", "#ffb866", 9, 0.28],
  ] as const) {
    s.add(`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`);
  }

  // fine sandstone banding on the walls
  for (let i = 0; i < 9; i++) {
    const off = i * 17;
    s.add(
      `<path d="M0 ${110 + off} C 60 ${140 + off} 150 ${172 + off} 208 ${226 + off}" fill="none" stroke="${i % 2 ? "#ffb866" : "#2e110e"}" stroke-width="${i % 2 ? 2.6 : 4}" opacity="${i % 2 ? 0.22 : 0.2}"/>` +
        `<path d="M600 ${140 + off} C 540 ${170 + off} 452 ${196 + off} 382 ${244 + off}" fill="none" stroke="${i % 2 ? "#ffb866" : "#2e110e"}" stroke-width="${i % 2 ? 2.6 : 4}" opacity="${i % 2 ? 0.2 : 0.2}"/>`,
    );
  }
  // deep shadow at the outer canyon walls
  s.add(
    `<path d="M0 0 L72 0 C 40 240 30 500 58 800 L0 800 Z" fill="#1c0808" opacity="0.5"/>` +
      `<path d="M600 0 L528 0 C 560 240 570 500 542 800 L600 800 Z" fill="#1c0808" opacity="0.5"/>` +
      `<path d="M0 0 L30 0 C 14 260 10 520 26 800 L0 800 Z" fill="#120505" opacity="0.45"/>` +
      `<path d="M600 0 L570 0 C 586 260 590 520 574 800 L600 800 Z" fill="#120505" opacity="0.45"/>`,
  );
  // sunlit glow on inner wall faces
  s.add(ellipse(286, 300, 90, 150, "#ffd88a", 'opacity="0.3" filter="' + s.blur(22) + '"'));
  s.add(ellipse(318, 320, 80, 150, "#ffd88a", 'opacity="0.26" filter="' + s.blur(22) + '"'));
  s.add(ellipse(256, 540, 100, 120, "#ffbe6a", 'opacity="0.28" filter="' + s.blur(24) + '"'));
  s.add(ellipse(350, 560, 90, 110, "#ffbe6a", 'opacity="0.24" filter="' + s.blur(24) + '"'));

  // river at the canyon floor
  const river = s.linAt([[0, "#9ff0e6"], [0.22, "#48c6d2"], [0.55, "#1c8fa8"], [1, "#0b4e70"]], 0, 610, 0, 800);
  s.add(`<path d="M284 628 C 306 640 330 652 352 668 C 420 700 600 720 600 800 L0 800 C 0 744 120 712 216 676 C 252 662 270 644 284 628 Z" fill="${river}"/>`);
  // dark wet rocks along the banks
  s.add(
    `<path d="M0 800 L0 706 C 66 690 136 696 184 716 C 132 736 104 766 92 800 Z" fill="#3f1d16"/>` +
      `<path d="M600 800 L600 712 C 540 698 474 704 428 724 C 476 742 506 768 520 800 Z" fill="#381813"/>` +
      `<path d="M0 708 C 62 694 126 700 170 714" fill="none" stroke="#ffb866" stroke-width="4" opacity="0.4" stroke-linecap="round"/>` +
      `<path d="M600 714 C 544 700 486 706 444 720" fill="none" stroke="#ffb866" stroke-width="4" opacity="0.35" stroke-linecap="round"/>` +
      `<ellipse cx="70" cy="752" rx="46" ry="24" fill="#4f271c"/><ellipse cx="546" cy="762" rx="52" ry="26" fill="#47221a"/>` +
      `<path d="M40 744 C 58 736 84 736 104 744" fill="none" stroke="#ffcf8a" stroke-width="3.4" opacity="0.4" stroke-linecap="round"/>`,
  );
  // water ripples, beam reflection and foam
  s.add(
    `<path d="M292 640 C 280 684 240 730 168 772 C 238 744 300 700 322 646 Z" fill="#fff8dc" opacity="0.5" filter="${s.blur(5)}"/>` +
      `<path d="M326 650 C 344 692 400 736 468 772 C 394 744 330 702 304 650 Z" fill="#fff3c4" opacity="0.4" filter="${s.blur(6)}"/>`,
  );
  for (const [wx, wy, ww, op] of [
    [292, 660, 34, 0.8],
    [322, 682, 46, 0.65],
    [270, 706, 50, 0.6],
    [356, 720, 62, 0.55],
    [232, 746, 58, 0.5],
    [402, 752, 70, 0.5],
    [300, 774, 92, 0.44],
    [100, 744, 50, 0.34],
    [512, 760, 56, 0.34],
  ] as const) {
    s.add(`<ellipse cx="${wx}" cy="${wy}" rx="${ww}" ry="${f(ww * 0.16)}" fill="none" stroke="#dffff8" stroke-width="3" opacity="${op}"/>`);
  }
  // river sparkle dashes
  for (let i = 0; i < 18; i++) {
    const rx = 150 + ((i * 53) % 300);
    const ry = 664 + ((i * 37) % 120);
    s.add(`<rect x="${rx}" y="${ry}" width="${10 + (i % 3) * 8}" height="3.4" rx="1.7" fill="${i % 2 ? "#e8fff8" : "#ffe9a8"}" opacity="0.65"/>`);
  }

  // light beam pouring from the slit
  s.add(lightShaft(s, [[246, 0], [220, 640], [420, 720]], "#fff0b8", 0.38, 14));
  s.add(lightShaft(s, [[352, 0], [190, 700], [430, 740]], "#fff8dc", 0.32, 10));
  s.add(lightShaft(s, [[300, 0], [256, 660], [356, 660]], "#fffbe8", 0.34, 8));
  // dust motes in the beam
  s.add(dust(2171, 46, [300, 40], [300, 620], 70, ["#fff3c4", "#ffe2a0", "#ffffff"], { rMax: 2.8, sparkle: 0.4, oMin: 0.35, oMax: 0.9 }));

  // kayaker gliding through the light
  const kay = `<g transform="translate(296 692) rotate(-14)">` +
    `<ellipse cx="8" cy="30" rx="86" ry="16" fill="#062c40" opacity="0.55"/>` +
    // hull
    `<path d="M-112 4 C -86 -20 -34 -30 16 -28 C 62 -26 98 -10 116 8 C 86 26 44 34 2 32 C -44 30 -88 22 -112 4 Z" fill="${s.lin([[0, "#ffd166"], [0.55, "#f2a23a"], [1, "#c9652a"]])}"/>` +
    // hull shading & deck
    `<path d="M-112 4 C -86 22 -44 30 2 32 C 44 34 86 26 116 8 C 86 16 46 22 2 20 C -44 18 -88 12 -112 4 Z" fill="#a84a20" opacity="0.7"/>` +
    `<path d="M-94 2 C -66 -14 -28 -22 14 -21 C 52 -20 82 -10 100 3 C 74 -8 42 -13 8 -12 C -30 -11 -66 -7 -94 2 Z" fill="#fff0b8" opacity="0.6"/>` +
    // cockpit rim
    `<ellipse cx="4" cy="-4" rx="34" ry="12" fill="#2a3a44"/>` +
    `<ellipse cx="4" cy="-5" rx="28" ry="8.6" fill="#16242c"/>` +
    // spray skirt
    `<path d="M-16 -6 C -8 -18 16 -18 24 -6 C 16 2 -8 2 -16 -6 Z" fill="#2f7a8a"/>` +
    // paddler torso (life vest + jacket)
    `<path d="M-14 -8 C -18 -34 -8 -58 4 -58 C 16 -58 26 -34 22 -8 Z" fill="#2a6a7a"/>` +
    `<path d="M-12 -10 C -16 -32 -8 -52 4 -52 C 16 -52 24 -32 20 -10 Z" fill="#ff7a3a"/>` +
    `<path d="M4 -50 L4 -12" stroke="#ffd166" stroke-width="3.4" opacity="0.85"/>` +
    `<path d="M-8 -36 L16 -36 M-9 -26 L17 -26" stroke="#c9531e" stroke-width="2.6" opacity="0.6"/>` +
    // arms reaching to paddle
    `<path d="M-14 -46 C -30 -50 -40 -56 -46 -64" fill="none" stroke="#2a6a7a" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M22 -46 C 36 -56 44 -68 46 -80" fill="none" stroke="#2a6a7a" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="-47" cy="-65" r="6" fill="#e8b88a"/><circle cx="46" cy="-81" r="6" fill="#e8b88a"/>` +
    // helmet & head
    `<circle cx="4" cy="-70" r="17" fill="#e8b88a"/>` +
    `<path d="M-14 -72 C -14 -90 22 -92 24 -72 C 14 -80 -4 -80 -14 -72 Z" fill="#5fd8ee"/>` +
    `<path d="M-14 -72 C -22 -68 -24 -62 -22 -58 L -10 -64 Z" fill="#5fd8ee"/>` +
    `<path d="M-6 -82 C 2 -88 12 -88 18 -82" fill="none" stroke="#e8fbff" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>` +
    `</g>`;
  // simpler, clearer paddle blades drawn separately in absolute coords
  s.add(kay);
  s.add(
    `<g transform="translate(296 692) rotate(-14)">` +
      `<g transform="translate(0 -46) rotate(138)">` +
        `<rect x="-76" y="-3.4" width="152" height="6.8" rx="3.4" fill="#3a2a20"/>` +
        `<path d="M-76 -9 C -98 -13 -112 -6 -116 0 C -112 6 -98 13 -76 9 Z" fill="#48cae4"/>` +
        `<path d="M-80 -6 C -96 -8 -106 -3 -110 0" fill="none" stroke="#d8fbff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>` +
        `<path d="M76 -9 C 98 -13 112 -6 116 0 C 112 6 98 13 76 9 Z" fill="#48cae4"/>` +
        `<path d="M80 -6 C 96 -8 106 -3 110 0" fill="none" stroke="#d8fbff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>` +
        `</g>` +
      `</g>`,
  );
  // splash at blade entry
  s.add(
    `<g transform="translate(178 730)">` +
      `<path d="M-28 6 C -22 -10 -6 -16 4 -4 C 12 -18 28 -12 32 4 Z" fill="#f0fffc" opacity="0.9"/>` +
      `<circle cx="-22" cy="-14" r="5" fill="#f0fffc"/><circle cx="-4" cy="-26" r="4" fill="#f0fffc"/><circle cx="18" cy="-20" r="4.4" fill="#f0fffc"/><circle cx="34" cy="-8" r="3.4" fill="#f0fffc"/>` +
      `<ellipse cx="4" cy="8" rx="42" ry="7" fill="#ffffff" opacity="0.55"/>` +
      `</g>`,
    `<g transform="translate(414 652) scale(0.8)">` +
      `<path d="M-24 6 C -18 -8 -4 -12 4 -2 C 12 -14 24 -10 28 4 Z" fill="#f0fffc" opacity="0.85"/>` +
      `<circle cx="-16" cy="-12" r="4" fill="#f0fffc"/><circle cx="8" cy="-18" r="3.4" fill="#f0fffc"/><circle cx="26" cy="-8" r="3" fill="#f0fffc"/>` +
      `<ellipse cx="4" cy="8" rx="36" ry="6" fill="#ffffff" opacity="0.5"/>` +
      `</g>`,
  );

  // warm rim highlights and dust in the foreground
  s.add(
    sparkle(258, 350, 7, "#fffbe6", 0.95), sparkle(342, 410, 6, "#ffe9a8", 0.9), sparkle(290, 250, 6, "#fff6d0", 0.9),
    sparkle(330, 500, 6, "#ffe9a8", 0.85), sparkle(270, 560, 7, "#fffbe6", 0.9), sparkle(352, 640, 6, "#fff6d0", 0.9),
    sparkle(214, 690, 5, "#ffe9a8", 0.85), sparkle(398, 706, 5, "#fffbe6", 0.85),
  );
  s.add(dust(2174, 26, [140, 600], [470, 720], 40, ["#fff3c4", "#ffe2a0", "#dffff8"], { rMax: 2.8, sparkle: 0.36, oMin: 0.4, oMax: 0.95 }));
  // dark foreground canyon lips
  s.add(
    `<path d="M0 800 L0 742 C 52 762 96 784 118 800 Z" fill="#2a100e"/>` +
      `<path d="M600 800 L600 752 C 556 770 518 788 494 800 Z" fill="#240e0c"/>`,
  );

  s.vignette(0.42, "#1c0708");
}

/* ================================================================== */
/* 218 — The Koala's Nap                                               */
/* ================================================================== */

export function card218(s: Scene): void {
  const bg = s.lin([
    [0, "#a8dcea"],
    [0.3, "#cfe9d8"],
    [0.55, "#f3edc4"],
    [0.78, "#e8d8a8"],
    [1, "#c9b888"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // warm sun upper right
  s.add(s.halo(472, 126, 260, "#fff2b0", 0.9, 0.3));
  s.add(`<circle cx="472" cy="126" r="50" fill="#fffbe0" filter="${s.glow(10, 2)}"/>`);
  s.add(lightShaft(s, [[472, 126], [100, 520], [260, 650]], "#fff6c8", 0.3, 14));
  s.add(lightShaft(s, [[480, 130], [260, 580], [470, 660]], "#fff8d8", 0.24, 16));

  // soft clouds
  s.add(cloud(116, 132, 150, "#fff8e6", 0.85), cloud(310, 96, 118, "#fff8e6", 0.72), cloud(548, 220, 130, "#fff6dc", 0.75));
  s.add(
    `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.7"><path d="M50 122 C 84 106 132 108 166 124" stroke-width="3.4"/><path d="M262 86 C 290 76 326 78 350 90" stroke-width="3"/></g>`,
  );

  // distant blue-green hills
  s.add(ridge([[0, 556], [90, 516], [190, 540], [300, 504], [420, 536], [520, 510], [600, 532]], "#8fbeae", 820, { opacity: 0.8 }));
  s.add(ridge([[0, 606], [110, 572], [230, 596], [350, 566], [470, 592], [600, 566]], s.lin([[0, "#6fa88a"], [1, "#4f8a72"]]), 820));
  // tiny distant eucalyptus trees
  s.add(
    `<g opacity="0.75">` +
      [40, 150, 226, 420, 520, 574].map((tx, i) => {
        const ty = 590 - (i % 2) * 8;
        return `<path d="M${tx} ${ty} L${tx} ${ty - 46}" stroke="#5a7a62" stroke-width="4"/><ellipse cx="${tx}" cy="${ty - 56}" rx="18" ry="22" fill="#6f9e84"/><ellipse cx="${tx - 8}" cy="${ty - 62}" rx="10" ry="12" fill="#8fb89a" opacity="0.7"/>`;
      }).join("") +
      `</g>`,
  );
  // misty foreground hills
  s.add(ridge([[0, 676], [120, 642], [250, 668], [400, 640], [540, 668], [600, 654]], s.lin([[0, "#7fb07c"], [1, "#467a5e"]]), 820));

  // MAIN EUCALYPTUS TREE
  const bark = s.linAt([[0, "#e6d8bc"], [0.35, "#c4b08c"], [0.7, "#9a8464"], [1, "#6e5c46"]], 120, 560, 320, 780);
  // main trunk curving up from bottom-left
  s.add(
    `<path d="M104 820 C 130 740 152 660 158 590 C 164 520 196 470 230 430 C 250 406 270 390 296 384 L 344 414 C 318 430 300 460 286 498 C 270 542 264 600 268 660 C 272 724 288 778 304 820 Z" fill="${bark}"/>`,
  );
  // peeling bark patches
  s.add(
    `<path d="M150 760 C 166 720 172 680 176 646 C 190 676 190 724 178 766 Z" fill="#f2e6cc" opacity="0.6"/>` +
      `<path d="M196 600 C 206 560 226 524 246 498 C 250 532 232 574 212 606 Z" fill="#8a7256" opacity="0.5"/>` +
      `<path d="M168 700 C 180 664 196 636 214 614 C 212 646 194 682 180 708 Z" fill="#b09872" opacity="0.65"/>` +
      `<path d="M232 800 C 234 752 240 710 250 676 C 262 716 260 762 254 804 Z" fill="#84705a" opacity="0.45"/>` +
      `<path d="M226 448 C 242 424 262 406 284 394" fill="none" stroke="#fff3d8" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`,
  );
  // right bough supporting the koalas
  const bough = s.linAt([[0, "#d2c0a0"], [0.5, "#a89270"], [1, "#75624a"]], 290, 380, 600, 450);
  s.add(
    `<path d="M300 396 C 360 376 440 382 520 400 C 556 408 584 418 610 430 L 610 468 C 574 452 536 442 494 436 C 428 426 362 432 306 444 Z" fill="${bough}"/>` +
      `<path d="M310 398 C 372 380 442 384 520 402 C 556 410 584 420 606 430" fill="none" stroke="#fff3d8" stroke-width="5" stroke-linecap="round" opacity="0.6"/>` +
      `<path d="M330 438 C 400 424 470 430 540 446" fill="none" stroke="#6b5a44" stroke-width="4" stroke-linecap="round" opacity="0.4"/>`,
  );
  // upper left branch
  s.add(
    `<path d="M252 430 C 210 396 168 354 132 300 C 116 276 104 252 98 226 L 122 216 C 132 246 150 276 172 302 C 206 344 244 376 284 398 Z" fill="${bark}"/>` +
      `<path d="M250 420 C 208 386 170 344 138 296" fill="none" stroke="#fff3d8" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
  );
  // small branch fork right-up
  s.add(`<path d="M346 400 C 368 356 398 322 438 296 L 458 314 C 420 338 396 368 378 408 Z" fill="${bark}"/>`);

  // eucalyptus leaf clusters (silver-green, sickle shaped)
  const randL = rng(2181);
  const leafCols = ["#5f9a7e", "#7ab896", "#4f8870", "#9ccaa8", "#3f7862"];
  for (const [cx, cy, cr, cn] of [
    [86, 180, 70, 16],
    [156, 250, 60, 13],
    [236, 330, 46, 9],
    [426, 262, 66, 14],
    [500, 330, 58, 12],
    [556, 268, 52, 11],
    [520, 452, 54, 11],
    [584, 500, 44, 9],
    [70, 620, 60, 12],
    [556, 620, 62, 12],
    [50, 420, 46, 10],
  ] as const) {
    for (let i = 0; i < cn; i++) {
      const a = randL() * Math.PI * 2;
      const rr = Math.sqrt(randL()) * cr;
      const lx = cx + Math.cos(a) * rr;
      const ly = cy + Math.sin(a) * rr * 0.8;
      const ll = 34 + randL() * 34;
      const la = randL() * 360;
      s.add(leaf(lx, ly, ll, la, leafCols[Math.floor(randL() * leafCols.length)], "#d4f0d8"));
    }
  }
  // sunlit leaves (light green highlights)
  for (const [lx, ly, ll, la, c] of [
    [200, 210, 46, -42, "#b8dc9e"],
    [280, 170, 44, -18, "#cfe8ac"],
    [356, 204, 42, 28, "#a8d494"],
    [480, 200, 48, -32, "#bfe0a0"],
    [548, 180, 42, 12, "#d8eeb4"],
    [540, 388, 40, -56, "#b4d896"],
    [64, 300, 46, 46, "#b8dc9e"],
    [420, 520, 44, -74, "#a8d494"],
    [556, 556, 46, -30, "#c8e4a4"],
  ] as const) {
    s.add(leaf(lx, ly, ll, la, c, "#f0fad8"));
  }
  // gumnut / blossom clusters
  for (const [gx, gy] of [[310, 330], [452, 250], [530, 410], [96, 360], [500, 560]] as const) {
    s.add(
      `<circle cx="${gx}" cy="${gy}" r="7" fill="#f4e6b8"/><circle cx="${gx + 9}" cy="${gy + 6}" r="5.5" fill="#ffe9a8"/><circle cx="${gx - 6}" cy="${gy + 9}" r="5" fill="#efe0b0"/>` +
        `<path d="M${gx} ${gy} L${gx - 2} ${gy - 16}" stroke="#5a8a6a" stroke-width="3" stroke-linecap="round"/>`,
    );
  }

  // KOALA MOTHER & JOEY — cradled in the fork
  // shadow under koalas on the bough
  s.add(ellipse(356, 412, 118, 16, "#4a5a52", 'opacity="0.4"'));
  // mother's body (round, seated in fork)
  const fur = s.linAt([[0, "#b8c8d0"], [0.45, "#8fa4b0"], [1, "#5f7482"]], 300, 300, 420, 420);
  const furL = s.linAt([[0, "#e2ebee"], [1, "#b4c4cc"]], 300, 300, 420, 420);
  const mother = `<g transform="translate(340 340)">` +
    // back / haunch
    `<path d="M-56 72 C -86 46 -92 -4 -66 -44 C -44 -78 16 -86 54 -60 C 88 -38 96 12 74 50 C 56 80 12 92 -16 86 C -32 84 -46 80 -56 72 Z" fill="${fur}"/>` +
    // pale belly
    `<ellipse cx="0" cy="14" rx="54" ry="52" fill="${furL}" opacity="0.85"/>` +
    // fluffy chest tuft
    `<path d="M-18 -8 C -6 6 16 6 28 -8 C 22 14 8 22 -4 22 C -14 22 -22 12 -18 -8 Z" fill="#fff6e6" opacity="0.92"/>` +
    // hind foot gripping bough
    `<ellipse cx="-44" cy="82" rx="24" ry="13" fill="#667c88"/>` +
    `<path d="M-62 84 L-66 92 M-52 86 L-54 94 M-42 86 L-42 94" stroke="#e8ddd0" stroke-width="4" stroke-linecap="round"/>` +
    // arm hugging joey lower
    `<path d="M28 8 C 56 18 76 40 78 64 C 64 74 44 66 32 46" fill="#8ea4b0"/>` +
    // joey tucked at mother's right side
    `<g transform="translate(66 -8) rotate(8)">` +
      `<path d="M-30 26 C -36 0 -22 -32 2 -38 C 28 -44 46 -22 46 4 C 46 28 28 48 4 50 C -14 50 -26 42 -30 26 Z" fill="${furL}"/>` +
      `<path d="M-8 18 C 4 8 26 8 38 20 C 32 38 12 46 -4 42 Z" fill="#c4d2d8" opacity="0.8"/>` +
      // joey ears
      `<circle cx="-16" cy="-42" r="17" fill="#8ea4b0"/><circle cx="-16" cy="-42" r="10" fill="#f0e6dc"/>` +
      `<circle cx="30" cy="-38" r="17" fill="#8ea4b0"/><circle cx="30" cy="-38" r="10" fill="#f0e6dc"/>` +
      // joey head
      `<circle cx="8" cy="-14" r="34" fill="${furL}"/>` +
      // joey face details
      `<ellipse cx="8" cy="-4" rx="10" ry="14" fill="#3a3a42"/>` +
      `<ellipse cx="4" cy="-8" rx="3" ry="4" fill="#6a6a76" opacity="0.6"/>` +
      `<path d="M-10 -18 C -6 -22 0 -22 4 -18" fill="none" stroke="#3a4450" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M14 -16 C 18 -20 24 -20 28 -16" fill="none" stroke="#3a4450" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M-2 8 C 2 12 10 12 16 8" fill="none" stroke="#3a4450" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="-14" cy="-2" r="5" fill="#f0b8b0" opacity="0.6"/><circle cx="30" cy="-2" r="5" fill="#f0b8b0" opacity="0.6"/>` +
      `</g>` +
    // mother's upper arm resting over joey
    `<path d="M28 -8 C 52 0 76 18 88 40 C 78 50 58 46 44 30 C 34 18 24 8 16 4 Z" fill="#9db2bc"/>` +
    `<path d="M60 12 C 72 22 82 32 86 40" fill="none" stroke="#d8e4e8" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
    // mother's ears (big fluffy)
    `<circle cx="-52" cy="-74" r="30" fill="#8299a4"/><circle cx="-52" cy="-74" r="19" fill="#f4ece0"/><circle cx="-52" cy="-72" r="10" fill="#e0cfc0"/>` +
    `<circle cx="42" cy="-74" r="30" fill="#8299a4"/><circle cx="42" cy="-74" r="19" fill="#f4ece0"/><circle cx="42" cy="-72" r="10" fill="#e0cfc0"/>` +
    // mother's head
    `<circle cx="-4" cy="-56" r="56" fill="${fur}"/>` +
    `<path d="M-54 -58 C -44 -96 -6 -114 24 -100 C 46 -90 56 -68 54 -48 C 34 -82 -16 -88 -54 -58 Z" fill="${furL}" opacity="0.55"/>` +
    // fluffy cheeks
    `<ellipse cx="-36" cy="-34" rx="20" ry="16" fill="#d4dfe4" opacity="0.8"/>` +
    `<ellipse cx="30" cy="-34" rx="20" ry="16" fill="#d4dfe4" opacity="0.8"/>` +
    // big koala nose
    `<path d="M-18 -52 C -10 -62 8 -62 16 -52 C 18 -36 10 -20 0 -16 C -10 -20 -16 -36 -18 -52 Z" fill="#34343e"/>` +
    `<path d="M-12 -52 C -6 -58 4 -58 10 -52" fill="none" stroke="#7a7a88" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    `<ellipse cx="-4" cy="-36" rx="3.4" ry="5" fill="#5a5a68" opacity="0.55"/>` +
    // closed sleepy eyes
    `<path d="M-36 -62 C -28 -54 -16 -54 -8 -62" fill="none" stroke="#33404a" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M8 -62 C 16 -54 28 -54 36 -62" fill="none" stroke="#33404a" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M-40 -68 C -32 -72 -22 -72 -14 -68" fill="none" stroke="#6d8490" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M10 -68 C 18 -72 28 -72 36 -68" fill="none" stroke="#6d8490" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
    // sleepy smile
    `<path d="M-8 -22 C -4 -16 4 -16 8 -22" fill="none" stroke="#33404a" stroke-width="3.2" stroke-linecap="round"/>` +
    // blush
    `<ellipse cx="-40" cy="-34" rx="9" ry="6" fill="#f0a8a0" opacity="0.5"/><ellipse cx="36" cy="-34" rx="8" ry="6" fill="#f0a8a0" opacity="0.5"/>` +
    // sunlit rim on top of head & ear
    `<path d="M-46 -96 C -30 -112 -4 -116 18 -108" fill="none" stroke="#fff3d8" stroke-width="5" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M-70 -92 C -78 -80 -80 -66 -76 -54" fill="none" stroke="#fff3d8" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    `</g>`;
  s.add(mother);
  // little "z" like sleepy curls (non-letter shapes: soft swirl loops) above heads
  s.add(
    `<g fill="none" stroke="#fff8e0" stroke-width="4.4" stroke-linecap="round" opacity="0.85">` +
      `<path d="M262 226 C 274 218 286 224 280 236 C 274 246 262 246 260 236"/>` +
      `<path d="M238 190 C 252 180 268 188 260 202 C 252 214 238 214 236 202"/>` +
      `<path d="M288 164 C 300 156 312 162 306 172 C 300 182 288 182 286 172"/>` +
      `</g>`,
  );
  // tiny butterfly
  s.add(
    `<g transform="translate(506 470) rotate(-12)"><path d="M0 0 C -12 -16 -20 -6 -3 4 Z" fill="#ffe9a8"/><path d="M0 0 C 12 -16 20 -6 3 4 Z" fill="#ffd166"/><path d="M0 2 C -8 12 -16 8 -3 3 Z" fill="#fff3cf"/><path d="M0 2 C 8 12 16 8 3 3 Z" fill="#f2b84a"/></g>`,
  );

  // dappled golden light bokeh
  for (const [bx, by, br, bo] of [
    [96, 250, 26, 0.4],
    [206, 430, 18, 0.38],
    [470, 560, 24, 0.35],
    [548, 410, 18, 0.36],
    [150, 540, 22, 0.3],
    [386, 180, 22, 0.34],
    [560, 320, 16, 0.3],
  ] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="#fff2b0" opacity="${bo}" filter="${s.blur(2)}"/>`);
  }

  // foreground leaves & grass framing the bottom
  s.add(
    leafFan(40, 812, 150, [-62, -40, -16, 8], "#3f7a58", "#8fd0a0") +
      leafFan(566, 812, 150, [-186, -164, -140, -116], "#3f7a58", "#8fd0a0") +
      leafFan(276, 828, 110, [-80, -58, -36], "#4f8a62", "#a4dcae"),
  );
  s.add(
    grassTuft(118, 800, 44, "#2f6a4c"),
    grassTuft(478, 800, 46, "#2f6a4c"),
    grassTuft(348, 808, 36, "#3a7654"),
    wildflower(84, 788, 54, 13, "#fff3cf", "#ffd166", "#2f6a4c", 7, -5),
    wildflower(516, 794, 50, 12, "#ffe9a8", "#f2a04a", "#2f6a4c", 7, 4),
    wildflower(414, 798, 44, 11, "#fff3cf", "#ffd166", "#2f6a4c", 6, -3),
  );
  s.add(dust(2188, 26, [100, 220], [540, 660], 56, ["#fff8dc", "#ffe9a8", "#ffffff"], { rMax: 2.8, sparkle: 0.44, oMin: 0.35, oMax: 0.9 }));
  s.add(sparkle(262, 252, 6, "#fffbe6", 0.9), sparkle(446, 318, 6, "#fff3c4", 0.85), sparkle(120, 474, 5, "#ffffff", 0.8), sparkle(570, 250, 5, "#fff8dc", 0.8));

  s.vignette(0.28, "#2a2a1c");
}


/* ================================================================== */
/* 219 — The Baobab Lookout                                            */
/* ================================================================== */

function elephant(
  s: Scene,
  x: number,
  y: number,
  sc: number,
  dir: number,
  pal: { body: string; dark: string; mid: string; light: string; tusk: string; rim: string },
): string {
  const { body, dark, mid, light, tusk, rim } = pal;
  const g1 = s.lin([[0, light], [0.35, mid], [1, dark]]);
  let g = `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc * dir)} ${f(sc)})">`;
  // far legs
  g += `<path d="M-42 -54 L-38 -6 L-14 -6 L-10 -58 Z" fill="${dark}"/>`;
  g += `<path d="M34 -58 L36 -6 L58 -6 L58 -60 Z" fill="${dark}"/>`;
  // tail
  g += `<path d="M64 -102 C 84 -98 92 -80 88 -60" fill="none" stroke="${dark}" stroke-width="7" stroke-linecap="round"/>`;
  g += `<path d="M90 -64 C 94 -52 90 -44 86 -40 C 80 -48 80 -58 84 -64 Z" fill="${dark}"/>`;
  // body
  g += `<path d="M-86 -84 C -92 -122 -64 -150 -20 -152 C 22 -154 58 -134 68 -98 C 76 -66 58 -36 34 -26 L -58 -26 C -80 -38 -88 -58 -86 -84 Z" fill="${g1}"/>`;
  // near front leg
  g += `<path d="M-66 -62 C -72 -44 -66 -24 -68 -4 L -36 -4 L -32 -32 C -30 -46 -28 -56 -28 -66 Z" fill="${mid}"/>`;
  g += `<path d="M-68 -6 L-34 -6" stroke="#e8e0d0" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`;
  // near hind leg
  g += `<path d="M14 -64 C 12 -46 18 -26 16 -4 L 48 -4 L 50 -36 C 54 -48 56 -58 56 -68 Z" fill="${mid}"/>`;
  g += `<path d="M14 -6 L48 -6" stroke="#e8e0d0" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`;
  // rim light along the back
  g += `<path d="M-78 -112 C -72 -136 -50 -150 -18 -153 C 22 -155 54 -138 66 -108" fill="none" stroke="${rim}" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`;
  // head
  g += `<path d="M-78 -126 C -100 -146 -132 -140 -146 -116 C -154 -102 -152 -86 -140 -78 C -124 -70 -100 -74 -82 -88 Z" fill="${g1}"/>`;
  // forehead dome highlight
  g += `<path d="M-100 -137 C -114 -141 -130 -134 -140 -120" fill="none" stroke="${light}" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`;
  // trunk
  g += `<path d="M-138 -100 C -160 -92 -168 -62 -170 -34 C -172 -12 -166 4 -152 8 C -140 10 -132 0 -138 -10 C -146 -24 -146 -48 -140 -68 C -136 -82 -126 -90 -114 -94 Z" fill="${mid}"/>`;
  g += `<path d="M-136 -92 C -152 -84 -160 -58 -162 -34 C -163 -16 -158 -2 -148 2" fill="none" stroke="${rim}" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`;
  g += `<path d="M-152 -52 C -146 -50 -140 -50 -136 -52 M-156 -34 C -150 -32 -144 -32 -140 -34 M-154 -18 C -148 -16 -144 -16 -140 -18" fill="none" stroke="${dark}" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>`;
  // tusk
  g += `<path d="M-128 -78 C -142 -74 -154 -64 -160 -48 C -148 -58 -136 -64 -124 -68 Z" fill="${tusk}"/>`;
  // big ear
  g += `<path d="M-94 -128 C -68 -144 -42 -122 -44 -90 C -46 -64 -68 -42 -90 -46 C -104 -62 -106 -102 -94 -128 Z" fill="${mid}" opacity="0.95"/>`;
  g += `<path d="M-90 -118 C -70 -128 -54 -112 -56 -90 C -58 -70 -74 -56 -88 -58 C -98 -72 -100 -100 -90 -118 Z" fill="${dark}" opacity="0.45"/>`;
  g += `<path d="M-96 -130 C -72 -142 -50 -126 -46 -100" fill="none" stroke="${rim}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`;
  // eye
  g += `<circle cx="-118" cy="-112" r="4.6" fill="#1a1414"/><circle cx="-116.6" cy="-113.6" r="1.5" fill="#fff" opacity="0.85"/>`;
  g += `<path d="M-126 -118 C -120 -122 -112 -121 -108 -116" fill="none" stroke="${dark}" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`;
  // sun rim over head
  g += `<path d="M-136 -128 C -120 -142 -100 -146 -84 -140" fill="none" stroke="${rim}" stroke-width="4.4" stroke-linecap="round" opacity="0.85"/>`;
  g += `</g>`;
  return g;
}

export function card219(s: Scene): void {
  const sky = s.lin([
    [0, "#2e2452"],
    [0.22, "#5f3268"],
    [0.44, "#b84a64"],
    [0.64, "#ef7650"],
    [0.82, "#ffb85c"],
    [1, "#ffe0a0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);

  // setting sun on the horizon
  s.add(s.halo(296, 540, 330, "#ffcf6b", 0.85, 0.3));
  s.add(s.halo(296, 540, 180, "#fff0b0", 0.85, 0.34));
  // sun rays fan
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    const a1 = a - 0.05, a2 = a + 0.05;
    s.add(
      poly(
        [[296 + Math.cos(a1) * 120, 548 + Math.sin(a1) * 120], [296 + Math.cos(a) * 420, 548 + Math.sin(a) * 420], [296 + Math.cos(a2) * 120, 548 + Math.sin(a2) * 120]],
        s.linAt([[0, "#fff2b8", 0.5], [1, "#ffcf6b", 0]], 296, 548, 296 + Math.cos(a) * 420, 548 + Math.sin(a) * 420),
      ),
    );
  }
  s.add(`<circle cx="296" cy="552" r="118" fill="${s.radAt([[0, "#fffbe6"], [0.5, "#ffe27a"], [1, "#ffa64a"]], 296, 540, 128)}"/>`);
  // long sunset cloud stripes
  const cloudA = s.linAt([[0, "#ffd0a0"], [0.5, "#f07878"], [1, "#8a3a78"]], 0, 0, 600, 0);
  s.add(
    `<g opacity="0.85">` +
      `<path d="M-20 190 C 80 176 160 182 260 176 C 180 200 70 202 -20 208 Z" fill="${cloudA}"/>` +
      `<path d="M340 152 C 420 138 520 144 620 132 L620 164 C 520 168 430 170 340 164 Z" fill="${cloudA}"/>` +
      `<path d="M60 284 C 150 270 230 274 320 268 C 250 288 140 294 60 296 Z" fill="#ff9a7a" opacity="0.75"/>` +
      `<path d="M380 246 C 460 236 540 240 620 230 L620 252 C 540 258 456 260 380 256 Z" fill="#ffb47a" opacity="0.7"/>` +
      `<path d="M-20 372 C 90 360 190 364 280 356 C 190 378 80 382 -20 388 Z" fill="#ffd18a" opacity="0.65"/>` +
      `<path d="M300 420 C 390 410 500 414 620 404 L620 422 C 500 428 390 430 300 426 Z" fill="#ffe0a0" opacity="0.6"/>` +
      `</g>`,
  );
  // birds crossing the sunset
  s.add(birdSil(408, 186, 0.72, "#3a2048", 0.75, -6), birdSil(452, 158, 0.5, "#3a2048", 0.7, 8), birdSil(494, 194, 0.6, "#3a2048", 0.65, 0), birdSil(148, 150, 0.56, "#4a2450", 0.6, -4));

  // distant savanna hills
  s.add(ridge([[0, 560], [90, 536], [190, 550], [300, 534], [420, 554], [520, 540], [600, 552]], "#b85458", 820, { opacity: 0.75 }));
  s.add(ridge([[0, 592], [110, 572], [240, 590], [360, 570], [480, 586], [600, 570]], "#8a4048", 820, { opacity: 0.85 }));
  // distant acacia silhouettes
  const acacia = (ax: number, ay: number, as: number, c: string, op = 0.9) =>
    `<g transform="translate(${ax} ${ay}) scale(${as})" opacity="${op}"><path d="M0 0 L0 -36 M0 -26 L-22 -46 M0 -28 L20 -48" stroke="${c}" stroke-width="4" stroke-linecap="round" fill="none"/><ellipse cx="-6" cy="-52" rx="34" ry="9" fill="${c}"/><ellipse cx="-24" cy="-46" rx="18" ry="6" fill="${c}"/><ellipse cx="22" cy="-48" rx="18" ry="6" fill="${c}"/></g>`;
  s.add(acacia(486, 572, 0.9, "#4f2a44"), acacia(556, 578, 0.66, "#4f2a44"), acacia(64, 580, 0.62, "#4f2a44"));

  // ground: golden savanna
  s.add(ridge([[0, 636], [110, 612], [230, 630], [350, 608], [470, 628], [600, 606]], s.lin([[0, "#e39a4a"], [0.5, "#a85a36"], [1, "#6a3530"]]), 820));
  s.add(ridge([[0, 700], [120, 674], [260, 694], [400, 668], [530, 692], [600, 678]], s.lin([[0, "#c97a3c"], [1, "#6b3326"]]), 820));
  s.add(ridge([[0, 776], [140, 752], [300, 774], [460, 750], [600, 772]], s.lin([[0, "#8f4a2c"], [1, "#3e1e1e"]]), 820));

  // ELEPHANT HERD passing below (right side)
  s.add(ellipse(456, 742, 120, 16, "#3a1c1a", 'opacity="0.45"'));
  s.add(elephant(s, 560, 720, 0.82, 1, { body: "#6a6478", dark: "#3f3a52", mid: "#6f6a80", light: "#b8a0b0", tusk: "#fff3dc", rim: "#ffbe6a" }));
  s.add(elephant(s, 370, 706, 0.72, 1, { body: "#5a566e", dark: "#353048", mid: "#625e76", light: "#ac96a8", tusk: "#fff3dc", rim: "#ffbe6a" }));
  // baby elephant between them
  s.add(
    `<g transform="translate(462 742) scale(0.46)">` +
      `<path d="M-74 -80 C -80 -112 -54 -134 -16 -136 C 20 -138 52 -120 60 -90 C 66 -64 50 -38 30 -30 L -52 -30 C -70 -40 -76 -58 -74 -80 Z" fill="#6a6078"/>` +
      `<path d="M-60 -116 C -46 -134 -20 -138 2 -134" fill="none" stroke="#ffbe6a" stroke-width="7" stroke-linecap="round" opacity="0.8"/>` +
      `<path d="M-44 -62 L-40 -8 L-14 -8 L-12 -64 Z" fill="#4a4460"/><path d="M22 -64 L24 -8 L48 -8 L48 -66 Z" fill="#4a4460"/>` +
      `<path d="M-64 -64 L-60 -6 L-34 -6 L-30 -68 Z" fill="#625c76"/><path d="M2 -66 L4 -6 L30 -6 L32 -70 Z" fill="#625c76"/>` +
      `<path d="M-70 -116 C -88 -130 -112 -122 -122 -102 C -128 -90 -124 -78 -114 -74 C -100 -68 -82 -76 -68 -88 Z" fill="#6a6078"/>` +
      `<path d="M-118 -92 C -138 -84 -146 -58 -146 -34 C -146 -16 -138 -4 -124 0 C -114 2 -108 -8 -114 -16 C -122 -30 -122 -50 -116 -66 Z" fill="#625c76"/>` +
      `<path d="M-108 -74 C -120 -70 -130 -60 -134 -46 C -124 -56 -112 -60 -102 -64 Z" fill="#fff3dc"/>` +
      `<path d="M-92 -112 C -72 -126 -50 -110 -52 -84 C -54 -62 -72 -48 -88 -52 C -98 -64 -100 -94 -92 -112 Z" fill="#5a5470"/>` +
      `<circle cx="-102" cy="-102" r="5.5" fill="#1a1414"/><circle cx="-100" cy="-104" r="1.8" fill="#fff" opacity="0.9"/>` +
      `<path d="M-108 -110 C -102 -114 -94 -114 -90 -108" fill="none" stroke="#3a3450" stroke-width="3" stroke-linecap="round"/>` +
      `</g>`,
  );

  // GIANT BAOBAB TREE (left-center)
  const trunkG = s.linAt([[0, "#7a4030"], [0.35, "#5c2e28"], [0.72, "#3c1e20"], [1, "#24121a"]], 120, 250, 320, 800);
  const barkLight = "#b8704a";
  // branches first (behind crown/platform)
  s.add(
    `<g fill="none" stroke="#3a1e22" stroke-linecap="round">` +
      `<path d="M254 268 C 300 232 356 214 412 196" stroke-width="26"/>` +
      `<path d="M356 220 C 380 194 412 176 448 166" stroke-width="16"/>` +
      `<path d="M212 274 C 178 236 136 212 88 196" stroke-width="26"/>` +
      `<path d="M150 224 C 126 198 96 184 64 178" stroke-width="15"/>` +
      `<path d="M236 262 C 236 212 246 172 266 132" stroke-width="22"/>` +
      `<path d="M256 176 C 280 148 306 132 336 122" stroke-width="13"/>` +
      `<path d="M246 196 C 220 166 190 150 160 142" stroke-width="13"/>` +
      `<path d="M398 200 C 420 184 444 180 466 184" stroke-width="10"/>` +
      `</g>`,
  );
  // branch golden rim light
  s.add(
    `<g fill="none" stroke="#ffb866" stroke-linecap="round" opacity="0.7">` +
      `<path d="M262 256 C 304 224 356 206 410 188" stroke-width="5"/>` +
      `<path d="M224 260 C 186 226 144 202 98 188" stroke-width="5"/>` +
      `<path d="M238 246 C 238 202 246 168 264 136" stroke-width="5"/>` +
      `</g>`,
  );
  // sparse baobab leaf clusters at branch tips
  for (const [lx, ly, cl] of [[448, 166, "#3f5a3a"], [64, 178, "#3f5a3a"], [336, 122, "#48663e"], [160, 142, "#3a5236"], [466, 184, "#48663e"], [412, 196, "#3a5236"]] as const) {
    s.add(foliageCluster(lx, ly, 26, [cl, "#557a44", "#6b8f4c"], Math.round(lx * 3 + ly), 7));
  }
  // massive swollen trunk
  s.add(
    `<path d="M84 820 C 108 760 116 690 122 604 C 128 520 148 420 186 330 C 204 288 230 268 258 268 C 290 268 314 288 326 328 C 350 404 356 492 358 574 C 362 664 380 744 414 820 Z" fill="${trunkG}"/>`,
  );
  // trunk texture, knots & rim light
  s.add(
    `<path d="M258 270 C 288 272 310 292 322 330 C 344 402 350 490 352 568 C 354 636 366 700 388 762" fill="none" stroke="${barkLight}" stroke-width="10" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M246 276 C 268 282 286 302 296 334 C 314 394 318 470 318 548" fill="none" stroke="#ffcf8a" stroke-width="5" stroke-linecap="round" opacity="0.5"/>` +
      `<path d="M186 340 C 166 420 148 520 144 604 C 140 680 132 750 112 820" fill="none" stroke="#24121a" stroke-width="9" stroke-linecap="round" opacity="0.4"/>` +
      `<path d="M196 520 C 204 580 200 640 190 700 M268 600 C 276 660 282 722 296 782" fill="none" stroke="#2a141a" stroke-width="5" stroke-linecap="round" opacity="0.4"/>` +
      `<ellipse cx="222" cy="454" rx="14" ry="20" fill="#2a141a" opacity="0.55"/><ellipse cx="222" cy="454" rx="7" ry="11" fill="#6f3a2c" opacity="0.6"/>` +
      `<ellipse cx="286" cy="560" rx="11" ry="16" fill="#2a141a" opacity="0.45"/>` +
      `<path d="M152 640 C 166 642 180 640 192 634 M246 710 C 260 716 274 716 288 712" fill="none" stroke="#2a141a" stroke-width="5" stroke-linecap="round" opacity="0.4"/>`,
  );

  // WOODEN LOOKOUT PLATFORM built into the trunk
  s.add(
    `<g>` +
      // support beams & braces
      `<path d="M188 392 L146 452 M334 386 L374 448 M190 470 L158 580 M328 468 L354 570" stroke="#3a2018" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M214 394 L214 470 M300 390 L300 466" stroke="#3a2018" stroke-width="9" stroke-linecap="round"/>` +
      // ladder up trunk to the platform
      `<path d="M236 380 C 232 470 226 560 216 660 M266 380 C 264 470 262 560 258 660" fill="none" stroke="#4a2a1c" stroke-width="6" stroke-linecap="round"/>` +
      [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const yy = 416 + i * 38;
        const xx = 236 - i * 2.7;
        return `<path d="M${f(xx)} ${yy} L${f(xx + 30)} ${yy}" stroke="#5a3626" stroke-width="6" stroke-linecap="round"/>`;
      }).join("") +
      // deck planks crossing around the trunk to the right
      `<path d="M142 372 C 200 360 300 356 386 368 L 390 388 C 300 376 200 380 146 394 Z" fill="${s.linAt([[0, "#a8683e"], [0.5, "#7c482c"], [1, "#4a281e"]], 140, 360, 390, 390)}"/>` +
      `<path d="M142 372 C 200 360 300 356 386 368" fill="none" stroke="#ffc27a" stroke-width="5" stroke-linecap="round" opacity="0.65"/>` +
      `<path d="M168 374 L170 390 M206 364 L208 382 M246 360 L248 378 M286 360 L288 376 M326 362 L328 378 M362 366 L364 384" stroke="#3f2218" stroke-width="2.6" opacity="0.55"/>` +
      // railing posts & top rail
      [154, 198, 246, 296, 342, 382].map((px) => {
        const py = 368 - Math.sin(((px - 142) / 244) * Math.PI) * 6;
        return `<rect x="${px - 5}" y="${f(py - 48)}" width="10" height="50" rx="3" fill="#5a3424"/><rect x="${px - 6}" y="${f(py - 52)}" width="12" height="6" rx="3" fill="#c98a54"/>`;
      }).join("") +
      `<path d="M146 322 C 200 310 300 306 388 318" fill="none" stroke="#8a5232" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M146 318 C 200 306 300 302 388 314" fill="none" stroke="#ffd08a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M146 344 C 200 332 300 328 388 340" fill="none" stroke="#6f4128" stroke-width="5" stroke-linecap="round" opacity="0.85"/>` +
      `</g>`,
  );

  // hanging lantern from the right branch
  const lx = 408, ly = 262;
  s.add(s.halo(lx, ly + 16, 96, "#ffe08a", 0.8, 0.32));
  s.add(
    `<path d="M402 196 C 406 220 408 236 408 246" fill="none" stroke="#3a2018" stroke-width="3.4"/>` +
      `<g transform="translate(${lx} ${ly})">` +
      `<path d="M-14 26 L14 26 L11 32 L-11 32 Z" fill="#8a5a2e"/>` +
      `<path d="M-10 0 L10 0 L13 -8 L-13 -8 Z" fill="#8a5a2e"/>` +
      `<rect x="-11" y="0" width="22" height="28" rx="6" fill="#ffe6a0" filter="${s.glow(4, 2)}"/>` +
      `<rect x="-11" y="0" width="22" height="28" rx="6" fill="none" stroke="#7a4a24" stroke-width="3.4"/>` +
      `<path d="M0 -8 C 4 -18 10 -18 12 -12" fill="none" stroke="#7a4a24" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M0 0 L0 28 M-11 14 L11 14" stroke="#7a4a24" stroke-width="2.2" opacity="0.8"/>` +
      `<circle cx="0" cy="14" r="7" fill="#fffbe6"/>` +
      `</g>`,
  );

  // TWO CHILDREN on the platform watching elephants
  // child 1 (left, yellow shirt, sun hat, leaning on rail)
  s.add(
    `<g transform="translate(232 368)">` +
      // legs
      `<path d="M-12 -16 L-14 0 L-4 0 L-2 -16 Z" fill="#4a3a52"/><path d="M6 -16 L6 0 L16 0 L16 -16 Z" fill="#3f3048"/>` +
      `<rect x="-18" y="-2" width="16" height="7" rx="3" fill="#2f2030"/><rect x="5" y="-2" width="16" height="7" rx="3" fill="#2f2030"/>` +
      // body
      `<path d="M-16 -48 C -18 -34 -16 -22 -14 -14 L 16 -14 C 18 -24 18 -36 14 -48 Z" fill="#ffd166"/>` +
      `<path d="M-16 -48 C -8 -54 8 -54 14 -48" fill="none" stroke="#fff0b8" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      // arm on railing
      `<path d="M10 -42 C 22 -40 32 -38 40 -38" fill="none" stroke="#ffd166" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="42" cy="-38" r="5.4" fill="#e8b088"/>` +
      // head
      `<circle cx="0" cy="-64" r="16" fill="#eab890"/>` +
      `<path d="M-20 -68 C -20 -86 20 -86 20 -68 Z" fill="#f2d08a"/>` +
      `<ellipse cx="0" cy="-68" rx="30" ry="7" fill="#ffe3a8"/>` +
      `<path d="M-18 -70 C -10 -82 10 -82 18 -70" fill="none" stroke="#c99852" stroke-width="3" opacity="0.6"/>` +
      `<circle cx="5" cy="-64" r="2.2" fill="#3a2420"/><circle cx="-7" cy="-64" r="2.2" fill="#3a2420"/>` +
      `<path d="M-4 -56 C 0 -52 6 -52 10 -56" fill="none" stroke="#8a4a3a" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="-11" cy="-58" r="3.4" fill="#f0a890" opacity="0.6"/><circle cx="10" cy="-58" r="3.4" fill="#f0a890" opacity="0.6"/>` +
      `</g>`,
  );
  // child 2 (right, rose shirt, pointing at elephants, short dark hair)
  s.add(
    `<g transform="translate(312 368)">` +
      `<path d="M-12 -18 L-16 0 L-6 0 L-2 -18 Z" fill="#3a4a6a"/><path d="M4 -18 L4 0 L14 0 L14 -18 Z" fill="#32405e"/>` +
      `<rect x="-20" y="-2" width="16" height="7" rx="3" fill="#22283a"/><rect x="3" y="-2" width="16" height="7" rx="3" fill="#22283a"/>` +
      `<path d="M-15 -50 C -18 -34 -16 -22 -14 -14 L 15 -14 C 18 -24 18 -38 14 -50 Z" fill="#e85a5a"/>` +
      `<path d="M-15 -50 C -6 -56 8 -56 14 -50" fill="none" stroke="#ffb0a0" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
      // pointing arm
      `<path d="M10 -44 C 26 -46 46 -50 62 -58" fill="none" stroke="#e85a5a" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="64" cy="-59" r="5.4" fill="#d8a07a"/>` +
      `<path d="M68 -60 L80 -65" stroke="#d8a07a" stroke-width="5" stroke-linecap="round"/>` +
      // other arm on rail
      `<path d="M-12 -42 C -20 -38 -26 -38 -32 -38" fill="none" stroke="#e85a5a" stroke-width="9" stroke-linecap="round"/>` +
      // head
      `<circle cx="0" cy="-66" r="16" fill="#e0a880"/>` +
      `<path d="M-17 -68 C -18 -88 18 -90 18 -68 C 10 -78 -8 -78 -17 -68 Z" fill="#2f2436"/>` +
      `<path d="M-16 -70 C -8 -82 8 -82 16 -70" fill="none" stroke="#ffb866" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>` +
      `<circle cx="5" cy="-64" r="2.2" fill="#2a1c18"/><circle cx="-7" cy="-64" r="2.2" fill="#2a1c18"/>` +
      `<path d="M-4 -55 C 0 -49 8 -49 12 -56" fill="none" stroke="#7a3a2a" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="-11" cy="-58" r="3.4" fill="#e88a70" opacity="0.6"/><circle cx="11" cy="-58" r="3.4" fill="#e88a70" opacity="0.6"/>` +
      `</g>`,
  );

  // foreground grass tufts, stones & golden dust
  for (const [gx, gy, gs, gc] of [
    [40, 780, 40, "#4a2a22"],
    [104, 800, 46, "#3a2020"],
    [228, 792, 38, "#3a2020"],
    [520, 780, 42, "#4a2a22"],
    [578, 800, 44, "#2f1c1c"],
    [322, 804, 34, "#3a2020"],
  ] as const) {
    s.add(grassTuft(gx, gy, gs, gc));
  }
  // warm rim-lit grass blades near elephants
  s.add(grassTuft(300, 730, 26, "#e0a050"), grassTuft(430, 748, 30, "#8a4a30"), grassTuft(560, 758, 30, "#d9964a"));
  s.add(dust(2199, 36, [240, 300], [560, 660], 50, ["#ffe0a0", "#ffd166", "#fff0c8"], { rMax: 2.8, sparkle: 0.42, oMin: 0.35, oMax: 0.9 }));
  s.add(sparkle(304, 254, 7, "#fff3c8", 0.9), sparkle(430, 240, 6, "#ffe9a8", 0.85), sparkle(276, 600, 6, "#ffd88a", 0.8), sparkle(510, 664, 6, "#ffe9a8", 0.8));
  s.add(dust(2198, 18, [280, 268], [430, 320], 20, ["#fff3c4", "#ffe08a"], { rMax: 2.2, sparkle: 0.55, oMin: 0.45, oMax: 0.9 }));

  s.vignette(0.38, "#1d0e24");
}

/* ================================================================== */
/* 220 — The Seal Colony                                               */
/* ================================================================== */

function seal(
  s: Scene,
  x: number,
  y: number,
  sc: number,
  rot: number,
  flip: number,
  pal: { body: string; light: string; dark: string; spot: string; pup?: boolean },
): string {
  const { body, light, dark, spot, pup = false } = pal;
  const grad = s.lin([[0, light], [0.4, body], [1, dark]]);
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc * flip)} ${f(sc)})">`;
  // tail flippers
  g += `<path d="M-78 8 C -96 0 -112 -2 -126 4 C -114 12 -98 18 -80 16 Z" fill="${dark}"/>`;
  g += `<path d="M-78 16 C -98 20 -112 28 -120 38 C -106 36 -90 30 -76 22 Z" fill="${dark}"/>`;
  // body
  g += `<path d="M-84 10 C -74 -14 -34 -26 6 -24 C 32 -22 50 -14 58 -2 C 48 16 18 26 -20 26 C -48 26 -70 22 -84 10 Z" fill="${grad}"/>`;
  // belly light
  g += `<path d="M-70 16 C -40 24 -4 24 24 16 C 36 12 46 6 54 0 C 40 18 10 24 -20 24 C -44 24 -60 20 -70 16 Z" fill="${light}" opacity="0.65"/>`;
  // back highlight
  g += `<path d="M-62 -8 C -38 -20 -4 -22 24 -18" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`;
  // front flipper
  g += `<path d="M34 8 C 50 12 62 22 64 34 C 50 32 36 26 26 16 Z" fill="${dark}"/>`;
  // head
  g += `<circle cx="62" cy="-34" r="24" fill="${body}"/>`;
  g += `<path d="M66 -54 C 78 -54 90 -46 96 -34 C 100 -24 94 -16 82 -16 C 70 -18 60 -28 58 -40 C 57 -48 60 -54 66 -54 Z" fill="${light}"/>`;
  // nose & mouth
  g += `<ellipse cx="94" cy="-34" rx="6" ry="5" fill="#2a2428"/>`;
  g += `<path d="M92 -28 C 86 -22 76 -20 68 -22 M92 -28 C 92 -22 88 -18 82 -16" fill="none" stroke="${dark}" stroke-width="2.6" stroke-linecap="round"/>`;
  // eye
  g += `<circle cx="76" cy="-44" r="${pup ? 4.6 : 3.8}" fill="#141018"/><circle cx="77.2" cy="-45.4" r="${pup ? 1.8 : 1.3}" fill="#fff"/>`;
  // brow highlight
  g += `<path d="M62 -56 C 70 -60 80 -56 86 -48" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.35"/>`;
  // whiskers
  g += `<g fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.8"><path d="M88 -28 L110 -24 M88 -26 L112 -16 M86 -24 L108 -8 M84 -30 L108 -34"/></g>`;
  // ear dot
  g += `<circle cx="56" cy="-40" r="4" fill="${dark}" opacity="0.6"/>`;
  // spots
  const rand = rng(Math.round(x * 3 + y * 7 + sc * 100));
  const n = pup ? 4 : 11;
  for (let i = 0; i < n; i++) {
    const sx = -66 + rand() * 104;
    const sy = -14 + rand() * 34;
    const sr = (pup ? 2.6 : 3.2) + rand() * 2.6;
    g += `<ellipse cx="${f(sx)}" cy="${f(sy)}" rx="${f(sr * 1.3)}" ry="${f(sr)}" fill="${spot}" opacity="${f(0.4 + rand() * 0.35)}" transform="rotate(${f(rand() * 60)} ${f(sx)} ${f(sy)})"/>`;
  }
  // head spots
  g += `<circle cx="58" cy="-48" r="3" fill="${spot}" opacity="0.5"/><circle cx="66" cy="-56" r="2.4" fill="${spot}" opacity="0.45"/>`;
  g += `</g>`;
  return g;
}

export function card220(s: Scene): void {
  const sky = s.lin([
    [0, "#3f8fc4"],
    [0.35, "#7fc2e2"],
    [0.7, "#c4e6f2"],
    [1, "#eaf7f8"],
  ]);
  s.add(`<rect width="600" height="520" fill="${sky}"/>`);
  // bright sun
  s.add(s.halo(128, 118, 230, "#fff6d8", 0.85, 0.3));
  s.add(`<circle cx="128" cy="118" r="46" fill="#fffbe8" filter="${s.glow(10, 2)}"/>`);
  s.add(lightShaft(s, [[128, 118], [360, 520], [540, 560]], "#fff6d8", 0.22, 16));

  // clouds & gulls
  s.add(cloud(360, 150, 190, "#ffffff", 0.92), cloud(520, 230, 140, "#f4fbff", 0.85), cloud(70, 230, 130, "#ffffff", 0.8));
  s.add(cloud(250, 300, 160, "#e8f6fc", 0.7));
  s.add(
    `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.8"><path d="M300 138 C 340 118 390 118 430 138" stroke-width="3.4"/><path d="M460 220 C 492 204 536 206 566 222" stroke-width="3"/><path d="M26 216 C 52 202 88 204 112 218" stroke-width="3"/></g>`,
  );
  s.add(gull(320, 210, 0.8, "#2f5c78", 0.75, 3), gull(366, 184, 0.55, "#2f5c78", 0.65, 3), gull(486, 160, 0.7, "#2f5c78", 0.7, 3), gull(206, 96, 0.5, "#2f5c78", 0.55, 3));

  // distant headland cliffs (left and right) framing the cove
  const cliffG = s.linAt([[0, "#40647c"], [0.5, "#2c4c64"], [1, "#1a3248"]], 0, 0, 0, 460);
  s.add(
    `<path d="M0 300 L0 480 L190 480 C 150 440 130 388 92 352 C 64 326 40 312 0 300 Z" fill="${cliffG}"/>` +
      `<path d="M600 280 L600 480 L430 480 C 470 440 492 388 532 348 C 558 322 578 300 600 280 Z" fill="${cliffG}"/>` +
      `<path d="M0 300 C 40 312 64 326 92 352 C 130 388 150 440 190 480 C 148 448 112 412 70 384 C 40 364 20 358 0 356 Z" fill="#5f8a7a" opacity="0.65"/>` +
      `<path d="M600 280 C 578 300 558 322 532 348 C 492 388 470 440 430 480 C 474 446 510 404 548 372 C 570 354 586 346 600 342 Z" fill="#5f8a7a" opacity="0.65"/>`,
  );
  // sea stacks
  s.add(
    `<path d="M226 470 L234 412 L250 392 L266 414 L274 470 Z" fill="#33546c"/>` +
      `<path d="M250 392 L266 414 L274 470 L258 470 Z" fill="#223e54" opacity="0.7"/>` +
      `<path d="M234 420 L250 398 L258 402 L244 424 Z" fill="#7fa8a0" opacity="0.55"/>` +
      `<path d="M380 470 L388 428 L402 416 L416 434 L422 470 Z" fill="#3a5c74"/>`,
  );

  // ocean
  const sea = s.linAt([[0, "#8fd8e4"], [0.25, "#4fb4cc"], [0.6, "#2488ac"], [1, "#0e547c"]], 0, 460, 0, 800);
  s.add(`<rect y="460" width="600" height="340" fill="${sea}"/>`);
  // sun glitter on water
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    s.add(`<rect x="${f(110 + Math.sin(i * 2.1) * (14 + t * 30) - (14 + t * 26))}" y="${f(474 + t * 150)}" width="${f(28 + t * 44)}" height="${f(3 + t * 3)}" rx="3" fill="${i % 2 ? "#fff6d8" : "#c8f2f8"}" opacity="${f(0.8 - t * 0.4)}"/>`);
  }
  // wave layers
  s.add(waveBand(496, 7, 140, "#6cc6d8", 0.5, 820, { opacity: 0.85 }));
  s.add(waveBand(536, 10, 180, "#3ba0bc", 2.4, 820, { opacity: 0.9 }));
  s.add(waveBand(586, 14, 160, "#2384a6", 4.1, 820, { opacity: 0.95 }));
  s.add(waveBand(642, 18, 210, "#186c92", 1.3, 820));
  // whitecaps
  s.add(
    `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.8">` +
      `<path d="M60 512 C 84 502 110 504 128 514 C 112 512 92 512 76 518 Z" fill="#ffffff" stroke="none"/>` +
      `<path d="M420 506 C 446 496 472 498 492 510 C 474 506 452 506 434 512 Z" fill="#ffffff" stroke="none"/>` +
      `<path d="M220 560 C 250 548 284 552 308 566 C 284 560 254 560 232 568 Z" fill="#ffffff" stroke="none"/>` +
      `<path d="M500 596 C 526 586 556 590 578 602 C 556 598 530 598 510 606 Z" fill="#ffffff" stroke="none"/>` +
      `<path d="M32 612 C 60 600 96 604 118 618 C 92 612 62 612 42 620 Z" fill="#ffffff" stroke="none"/>` +
      `</g>`,
  );

  // big curling wave crashing in from the left
  s.add(
    `<path d="M-20 640 L-20 552 C 40 536 110 550 158 592 C 182 614 198 634 210 654 L 120 690 L-20 690 Z" fill="${s.linAt([[0, "#5fc4d8"], [0.6, "#1f80a4"], [1, "#0f587e"]], 0, 540, 180, 680)}"/>` +
      `<path d="M-20 552 C 40 536 110 550 158 592 C 130 576 92 566 56 570 C 28 574 2 582 -20 592 Z" fill="#f2fffc"/>` +
      `<path d="M148 584 C 176 590 198 612 206 638 C 188 622 168 610 144 604 Z" fill="#e8fbfa"/>` +
      `<path d="M-20 600 C 26 584 78 586 118 606 C 74 598 26 600 -20 618 Z" fill="#9fe2ec" opacity="0.75"/>` +
      `<circle cx="168" cy="580" r="8" fill="#ffffff"/><circle cx="190" cy="600" r="6" fill="#ffffff"/><circle cx="128" cy="566" r="6" fill="#ffffff"/><circle cx="206" cy="622" r="5" fill="#ffffff"/><circle cx="152" cy="556" r="4.4" fill="#ffffff"/>`,
  );

  // foreground rock outcrop (seal colony)
  const rockG = s.linAt([[0, "#6f7884"], [0.35, "#4a5562"], [1, "#222c38"]], 0, 560, 0, 800);
  const rockG2 = s.linAt([[0, "#7c8490"], [0.45, "#525c68"], [1, "#2a3440"]], 0, 560, 0, 800);
  s.add(
    // mid rocks
    `<path d="M-20 700 L-20 640 C 30 610 88 606 132 632 C 168 654 188 684 198 720 L 198 820 L-20 820 Z" fill="${rockG}"/>`,
  );
  // seal on rock at upper left, resting (slightly behind)
  s.add(seal(s, 96, 606, 0.86, -4, 1, { body: "#7c7a86", light: "#c2bcc0", dark: "#4a4858", spot: "#34323f" }));
  // water splashing between rocks
  s.add(
    `<path d="M164 704 C 190 676 236 664 282 672 C 250 686 216 706 196 736 Z" fill="#3aa6c4" opacity="0.9"/>` +
      `<path d="M180 690 C 200 670 232 662 260 668" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.8"/>`,
  );
  // right rock
  s.add(
    `<path d="M420 716 C 446 660 510 624 572 630 C 590 632 604 640 620 654 L 620 820 L 388 820 Z" fill="${rockG2}"/>` +
      `<path d="M420 716 C 446 660 510 624 572 630" fill="none" stroke="#ffd88a" stroke-width="5" stroke-linecap="round" opacity="0.5"/>` +
      `<path d="M470 700 C 500 664 544 648 590 652" fill="none" stroke="#9aa8b4" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
  );
  // center foreground rock
  s.add(
    `<path d="M120 820 C 132 750 190 700 264 692 C 332 684 398 712 440 756 C 458 776 470 800 474 820 Z" fill="${rockG}"/>` +
      `<path d="M132 758 C 160 716 206 696 258 692 C 316 686 366 702 404 730" fill="none" stroke="#8e9aa8" stroke-width="5" stroke-linecap="round" opacity="0.5"/>` +
      `<path d="M200 760 C 232 740 280 736 318 750 C 282 754 236 762 206 776 Z" fill="#2c3644" opacity="0.5"/>`,
  );

  // SEALS on the rocks
  // big bull seal center-right, propped up
  s.add(ellipse(380, 716, 112, 16, "#141e28", 'opacity="0.45"'));
  s.add(seal(s, 366, 682, 1.34, -6, 1, { body: "#8a8490", light: "#d8ced0", dark: "#4c4a5a", spot: "#35323f" }));
  // mother seal left with pup
  s.add(seal(s, 178, 730, 1.08, 5, 1, { body: "#9a9298", light: "#e6dcd8", dark: "#5c5866", spot: "#3f3a46" }));
  // fluffy pale pup snuggled beside mother (facing viewer-ish)
  s.add(seal(s, 268, 762, 0.74, -10, 1, { body: "#cfc6c4", light: "#f6efea", dark: "#8a8088", spot: "#a69a9a", pup: true }));
  // pup front left, looking up
  s.add(seal(s, 86, 790, 0.82, 8, 1, { body: "#c2bab8", light: "#f4ece6", dark: "#7c7480", spot: "#9c9092", pup: true }));
  // spotted seal resting on right rock top
  s.add(seal(s, 522, 676, 0.95, -12, -1, { body: "#77727e", light: "#c8c0c4", dark: "#454252", spot: "#302e3a" }));
  // small pup lying near big bull
  s.add(seal(s, 472, 786, 0.7, 4, 1, { body: "#d6ccca", light: "#fbf4ee", dark: "#908690", spot: "#a89c9c", pup: true }));

  // wave splashes around rocks
  const splash = (sx: number, sy: number, sc: number, col: string) =>
    `<g transform="translate(${f(sx)} ${f(sy)}) scale(${f(sc)})"><path d="M-38 8 C -32 -14 -16 -22 0 -6 C 14 -26 34 -20 42 6 Z" fill="${col}" opacity="0.92"/><path d="M-52 10 C -66 -4 -76 -10 -86 -10 C -74 0 -66 8 -60 18 Z" fill="${col}" opacity="0.8"/><circle cx="-32" cy="-18" r="5" fill="${col}"/><circle cx="-12" cy="-34" r="4.4" fill="${col}"/><circle cx="16" cy="-30" r="5" fill="${col}"/><circle cx="42" cy="-18" r="4.4" fill="${col}"/><circle cx="58" cy="-4" r="3.4" fill="${col}"/><ellipse cx="0" cy="8" rx="58" ry="8" fill="#ffffff" opacity="0.6"/></g>`;
  s.add(splash(180, 706, 0.9, "#e8fbfc"), splash(470, 708, 0.8, "#f2fffc"), splash(36, 738, 0.7, "#e8fbfc"));
  // foam at base of foreground rock
  s.add(
    `<g fill="#ffffff" opacity="0.85"><circle cx="104" cy="806" r="10"/><circle cx="132" cy="792" r="7"/><circle cx="80" cy="790" r="6"/><circle cx="498" cy="800" r="9"/><circle cx="474" cy="786" r="6"/><circle cx="528" cy="790" r="7"/></g>`,
  );

  // foreground rock detail & sea thrift flowers
  s.add(
    `<path d="M288 820 C 292 788 320 766 356 764 C 392 762 420 782 432 820 Z" fill="${s.linAt([[0, "#566270"], [1, "#2c3644"]], 288, 764, 432, 820)}"/>` +
      `<path d="M300 800 C 310 780 332 770 356 768" fill="none" stroke="#8e9aa8" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
  );
  s.add(
    grassTuft(330, 768, 26, "#5a8a6a"),
    wildflower(354, 772, 30, 8, "#ff8fb0", "#ffe08a", "#4f7a5c", 6, -3),
    wildflower(306, 776, 24, 7, "#ffb3c8", "#ffe08a", "#4f7a5c", 6, 3),
  );
  // sparkles
  s.add(sparkle(338, 486, 7, "#ffffff", 0.9), sparkle(268, 540, 6, "#fff6dc", 0.85), sparkle(540, 548, 6, "#ffffff", 0.85), sparkle(420, 634, 5, "#fff6dc", 0.8), sparkle(460, 742, 6, "#ffffff", 0.85));
  s.add(dust(2202, 30, [160, 500], [560, 660], 34, ["#ffffff", "#d8f8fc", "#fff3cf"], { rMax: 2.6, sparkle: 0.4, oMin: 0.4, oMax: 0.9 }));

  s.vignette(0.32, "#0c2438");
}

/* ================================================================== */
/* 221 — The Snow Leopard                                              */
/* ================================================================== */

function snowLeopard(
  s: Scene,
  x: number,
  y: number,
  sc: number,
  dir: number,
  opts: { cub?: boolean; tailUp?: boolean } = {},
): string {
  const { cub = false, tailUp = true } = opts;
  const coat = s.lin([[0, "#f4f1ea"], [0.45, "#d8d6d4"], [1, "#a4a8b4"]]);
  const shade = s.lin([[0, "#cfcfd2"], [1, "#8e94a4"]]);
  const spot = cub ? "#7a7f90" : "#565b6c";
  let g = `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc * dir)} ${f(sc)})">`;
  // thick long tail curling up behind
  if (tailUp) {
    g += `<path d="M84 -86 C 128 -92 158 -128 180 -112 C 198 -98 190 -62 162 -54 C 148 -50 138 -58 140 -68" fill="none" stroke="#c8c8cc" stroke-width="26" stroke-linecap="round"/>`;
    g += `<path d="M84 -88 C 128 -94 158 -130 180 -114" fill="none" stroke="#f6f4ee" stroke-width="10" stroke-linecap="round" opacity="0.7"/>`;
    for (const [tx, ty, tr] of [[110, -92, 6], [136, -102, 7], [160, -116, 7], [182, -102, 6], [184, -78, 6], [166, -58, 5]] as const) {
      g += `<ellipse cx="${tx}" cy="${ty}" rx="${tr * 1.3}" ry="${tr}" fill="${spot}" opacity="0.55"/>`;
    }
  }
  // far legs
  g += `<path d="M-44 -60 C -48 -40 -42 -22 -46 -4 L -22 -4 L -18 -32 C -14 -46 -14 -56 -12 -66 Z" fill="#a2a6b4"/>`;
  g += `<path d="M40 -62 C 46 -44 38 -24 44 -4 L 68 -4 L 66 -32 C 70 -46 68 -58 64 -68 Z" fill="#9aa0b0"/>`;
  // body
  g += `<path d="M-82 -84 C -82 -110 -48 -126 -6 -124 C 30 -122 66 -112 84 -90 C 94 -74 88 -54 72 -46 C 48 -36 4 -36 -32 -42 C -64 -48 -82 -62 -82 -84 Z" fill="${coat}"/>`;
  // belly fluff
  g += `<path d="M-58 -56 C -30 -42 20 -40 58 -52 C 40 -34 4 -32 -28 -36 C -46 -40 -56 -48 -58 -56 Z" fill="#fbf8f0" opacity="0.9"/>`;
  g += `<path d="M-60 -58 C -54 -48 -42 -42 -30 -40 M-16 -40 C -6 -36 6 -36 16 -38 M28 -40 C 38 -42 48 -46 56 -52" fill="none" stroke="#e8e6e2" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;
  // near front leg
  g += `<path d="M-70 -68 C -78 -48 -70 -26 -76 -4 L -46 -4 L -42 -36 C -38 -52 -36 -62 -34 -72 Z" fill="${shade}"/>`;
  g += `<ellipse cx="-62" cy="-4" rx="20" ry="9" fill="#ecebe8"/>`;
  // near hind leg
  g += `<path d="M18 -68 C 14 -48 24 -28 20 -4 L 52 -4 L 54 -36 C 60 -50 60 -62 58 -72 Z" fill="${shade}"/>`;
  g += `<ellipse cx="36" cy="-4" rx="21" ry="9" fill="#ecebe8"/>`;
  // paws toes
  g += `<path d="M-76 -2 L-76 2 M-66 -2 L-66 4 M-56 -2 L-56 4 M20 -2 L20 4 M30 -2 L30 4 M42 -2 L42 4" stroke="#8a8e9e" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>`;
  // back highlight
  g += `<path d="M-78 -92 C -68 -114 -36 -124 0 -122 C 34 -120 66 -110 82 -90" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`;
  // rosettes on body
  for (const [rx, ry, rr] of [
    [-40, -104, 8], [-8, -110, 9], [24, -106, 8], [54, -98, 8], [74, -78, 7],
    [-52, -78, 7], [-20, -82, 8], [12, -84, 8], [42, -78, 7], [66, -62, 6],
    [-34, -62, 6], [-2, -62, 6], [28, -60, 6], [-58, -64, 5],
  ] as const) {
    g += `<g transform="translate(${rx} ${ry})"><circle r="${f(rr)}" fill="none" stroke="${spot}" stroke-width="${f(rr * 0.36)}" stroke-dasharray="${f(rr * 0.7)} ${f(rr * 0.42)}" opacity="0.62"/><circle r="${f(rr * 0.24)}" fill="${spot}" opacity="0.42"/></g>`;
  }
  // leg spots
  for (const [rx, ry, rr] of [[-58, -48, 5], [-52, -30, 4.4], [34, -50, 5], [42, -32, 4.4]] as const) {
    g += `<circle cx="${rx}" cy="${ry}" r="${rr}" fill="${spot}" opacity="0.45"/>`;
  }
  // neck ruff
  g += `<path d="M-70 -110 C -86 -118 -100 -112 -106 -100 C -96 -94 -84 -92 -76 -94 Z" fill="#f6f3ec"/>`;
  // head
  g += `<path d="M-78 -104 C -82 -126 -104 -146 -128 -142 C -152 -138 -166 -116 -160 -94 C -156 -76 -136 -66 -114 -68 C -94 -70 -80 -84 -78 -104 Z" fill="${coat}"/>`;
  // ears
  g += `<path d="M-140 -138 C -146 -156 -130 -164 -118 -152 C -116 -146 -118 -140 -122 -136 Z" fill="#c8c8cc"/><path d="M-134 -140 C -138 -150 -128 -154 -122 -146 Z" fill="#f0dce0"/>`;
  g += `<path d="M-108 -146 C -112 -164 -94 -170 -84 -156 C -84 -148 -88 -144 -94 -140 Z" fill="#c8c8cc"/><path d="M-102 -148 C -104 -158 -94 -160 -90 -152 Z" fill="#f0dce0"/>`;
  // face markings
  g += `<path d="M-150 -104 C -142 -112 -128 -110 -122 -100 C -132 -96 -144 -98 -150 -104 Z" fill="#f4f1ea" opacity="0.9"/>`;
  g += `<path d="M-124 -102 C -112 -110 -96 -106 -90 -96 C -102 -94 -116 -96 -124 -102 Z" fill="#f4f1ea" opacity="0.9"/>`;
  // forehead spots
  g += `<circle cx="-132" cy="-126" r="4.4" fill="${spot}" opacity="0.5"/><circle cx="-118" cy="-130" r="4" fill="${spot}" opacity="0.5"/><circle cx="-106" cy="-124" r="4.2" fill="${spot}" opacity="0.5"/><circle cx="-144" cy="-116" r="3.4" fill="${spot}" opacity="0.45"/>`;
  // eyes (pale icy blue with dark rim)
  g += `<ellipse cx="-140" cy="-108" rx="7.4" ry="5.4" fill="#dff4ff" stroke="#2f3648" stroke-width="3"/><circle cx="-140" cy="-108" r="2.8" fill="#1c2434"/><circle cx="-141.4" cy="-109.6" r="1.2" fill="#fff"/>`;
  g += `<ellipse cx="-112" cy="-106" rx="7.4" ry="5.4" fill="#dff4ff" stroke="#2f3648" stroke-width="3"/><circle cx="-112" cy="-106" r="2.8" fill="#1c2434"/><circle cx="-113.4" cy="-107.6" r="1.2" fill="#fff"/>`;
  g += `<path d="M-150 -118 C -144 -122 -136 -122 -130 -118 M-122 -116 C -116 -120 -108 -120 -102 -114" fill="none" stroke="#6a7080" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`;
  // nose & mouth
  g += `<path d="M-134 -94 C -130 -98 -122 -98 -118 -94 C -118 -88 -124 -84 -126 -84 C -128 -84 -134 -88 -134 -94 Z" fill="#8a6a72"/>`;
  g += `<path d="M-126 -84 L-126 -78 M-126 -80 C -132 -72 -140 -72 -144 -76 M-126 -80 C -120 -74 -112 -74 -108 -78" fill="none" stroke="#5a5a66" stroke-width="2.8" stroke-linecap="round"/>`;
  // whiskers
  g += `<g fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.85"><path d="M-142 -82 L-170 -76 M-142 -78 L-168 -66 M-114 -80 L-86 -76 M-114 -76 L-90 -66"/></g>`;
  // paw cuff fluff
  g += `<path d="M-78 -18 C -70 -12 -62 -12 -52 -16" fill="none" stroke="#f8f6f0" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;
  g += `</g>`;
  return g;
}

export function card221(s: Scene): void {
  const sky = s.lin([
    [0, "#1f2c60"],
    [0.28, "#4f4e8c"],
    [0.52, "#9a6ea4"],
    [0.72, "#e09ab0"],
    [0.88, "#ffcfa8"],
    [1, "#fff0d0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // pale winter sun upper left
  s.add(s.halo(132, 128, 260, "#ffe6c8", 0.75, 0.3));
  s.add(`<circle cx="132" cy="128" r="46" fill="#fff6e2" filter="${s.glow(10, 2)}"/>`);
  s.add(lightShaft(s, [[132, 128], [360, 440], [560, 520]], "#ffe9cc", 0.24, 16));
  // stars near the top
  s.add(starfield(2211, 26, [10, 10, 590, 240], ["#ffffff", "#dfe8ff", "#ffe9d0"], { rMax: 1.8, sparkle: 0.26, sparkleR: 5, oMin: 0.3, oMax: 0.85 }));
  // wispy high clouds
  s.add(
    `<g opacity="0.5" filter="${s.blur(3)}">` +
      `<ellipse cx="420" cy="150" rx="130" ry="16" fill="#ffd6c8"/>` +
      `<ellipse cx="260" cy="236" rx="110" ry="12" fill="#e8a8c0"/>` +
      `<ellipse cx="500" cy="272" rx="100" ry="12" fill="#ffc4b0"/>` +
      `</g>`,
  );

  // distant jagged peaks
  s.add(ridge([[0, 486], [60, 420], [116, 446], [176, 372], [232, 424], [300, 350], [360, 410], [430, 338], [500, 404], [552, 366], [600, 420]], "#7c7aa8", 820, { opacity: 0.8 }));
  // snow caps on far peaks
  s.add(
    poly([[176, 372], [196, 396], [182, 406], [170, 396], [156, 408]], "#f2f0ff", 'opacity="0.85"') +
      poly([[300, 350], [322, 378], [306, 390], [292, 376], [276, 394]], "#f6f4ff", 'opacity="0.9"') +
      poly([[430, 338], [456, 372], [438, 384], [424, 370], [406, 388]], "#fff6ff", 'opacity="0.9"') +
      poly([[552, 366], [572, 392], [556, 404], [544, 392], [530, 406]], "#f2f0ff", 'opacity="0.82"'),
  );
  // midground blue peaks
  s.add(ridge([[0, 536], [80, 468], [150, 504], [238, 448], [318, 508], [408, 452], [488, 506], [560, 470], [600, 502]], "#5c6494", 820, { opacity: 0.9 }));
  s.add(
    poly([[238, 448], [262, 480], [244, 492], [228, 476], [210, 494]], "#e8ecff", 'opacity="0.85"') +
      poly([[408, 452], [434, 486], [416, 498], [398, 482], [380, 500]], "#f0f0ff", 'opacity="0.9"') +
      poly([[80, 468], [100, 494], [86, 504], [72, 492], [58, 506]], "#dfe4ff", 'opacity="0.75"'),
  );

  // sea of clouds
  const cloudSea = s.lin([[0, "#fff6f0"], [0.5, "#f2dce8"], [1, "#b8b8d8"]]);
  s.add(waveBand(556, 18, 200, "#c8c4e0", 1.2, 820, { opacity: 0.85 }));
  s.add(waveBand(584, 22, 170, cloudSea, 2.8, 820));
  s.add(waveBand(632, 26, 230, "#fff8f2", 0.4, 820, { opacity: 0.95 }));
  s.add(waveBand(692, 22, 190, "#e8dcf0", 3.6, 820, { opacity: 0.9 }));
  // cloud puff details
  s.add(
    `<g opacity="0.55" fill="#ffffff"><ellipse cx="92" cy="570" rx="52" ry="20"/><ellipse cx="150" cy="590" rx="40" ry="16"/><ellipse cx="500" cy="566" rx="60" ry="22"/><ellipse cx="560" cy="590" rx="42" ry="16"/><ellipse cx="300" cy="620" rx="54" ry="18"/><ellipse cx="420" cy="646" rx="48" ry="16"/></g>` +
      `<g opacity="0.35" fill="#a8a8d0"><ellipse cx="126" cy="598" rx="44" ry="12"/><ellipse cx="520" cy="602" rx="54" ry="14"/><ellipse cx="200" cy="634" rx="46" ry="12"/></g>`,
  );

  // main foreground cliff ledge (jagged rock with snow)
  const rockG = s.linAt([[0, "#8a90a8"], [0.4, "#5c647e"], [1, "#343c56"]], 0, 480, 0, 800);
  const rockL = s.linAt([[0, "#c8d0e4"], [1, "#8a92ac"]], 0, 480, 0, 640);
  s.add(
    `<path d="M-20 820 L-20 636 L44 608 L96 574 L164 566 L236 540 L306 552 L372 520 L444 536 L512 508 L576 528 L620 512 L620 820 Z" fill="${rockG}"/>`,
  );
  // top snow shelf where leopards walk
  s.add(
    `<path d="M-20 636 L44 608 L96 574 L164 566 L236 540 L306 552 L372 520 L444 536 L512 508 L576 528 L620 512 L620 536 L576 550 L514 532 L446 560 L374 544 L308 576 L240 564 L168 590 L100 598 L48 630 L-20 656 Z" fill="${rockL}"/>`,
  );
  s.add(
    `<path d="M-20 636 L44 608 L96 574 L164 566 L236 540 L306 552 L372 520 L444 536 L512 508 L576 528 L620 512" fill="none" stroke="#fff8f4" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
  );
  // rock facets & cracks
  s.add(
    `<path d="M-20 700 L60 660 L120 676 L190 620 L256 646 L300 610 L280 730 L330 820 L-20 820 Z" fill="#3f4864" opacity="0.5"/>` +
      `<path d="M330 610 L404 590 L464 614 L530 576 L592 598 L620 640 L620 820 L420 820 L360 720 Z" fill="#2f3852" opacity="0.45"/>` +
      `<path d="M96 574 L136 640 L92 700 M236 540 L254 616 L214 680 M372 520 L392 596 L356 668 M512 508 L522 584 L486 652" fill="none" stroke="#252c44" stroke-width="4" stroke-linecap="round" opacity="0.4"/>` +
      `<path d="M44 608 L72 656 L48 712 M306 552 L318 612 M444 536 L462 590 M576 528 L590 580" fill="none" stroke="#b8c0d8" stroke-width="3.4" stroke-linecap="round" opacity="0.4"/>`,
  );
  // snow patches & overhang icicles
  s.add(
    `<path d="M-10 664 C 30 652 66 660 92 676 C 60 684 24 688 -10 686 Z" fill="#f2f4ff" opacity="0.9"/>` +
      `<path d="M300 578 C 330 566 360 570 384 586 C 356 594 324 594 300 588 Z" fill="#f2f4ff" opacity="0.85"/>` +
      `<path d="M476 556 C 506 542 544 548 570 566 C 540 574 508 574 476 566 Z" fill="#f2f4ff" opacity="0.8"/>` +
      `<g fill="#dff2ff" opacity="0.9"><path d="M44 608 L52 634 L60 610 Z"/><path d="M70 596 L76 618 L84 594 Z"/><path d="M236 542 L246 570 L254 544 Z"/><path d="M512 510 L522 540 L530 512 Z"/><path d="M552 514 L560 536 L568 514 Z"/></g>`,
  );

  // SNOW LEOPARDS: mother & two cubs along the ledge
  s.add(ellipse(398, 544, 126, 14, "#2a3048", 'opacity="0.4"'));
  // cub 1 further back on the left
  s.add(snowLeopard(s, 112, 572, 0.54, 1, { cub: true, tailUp: true }));
  // cub 2 following behind mother
  s.add(snowLeopard(s, 206, 578, 0.46, 1, { cub: true, tailUp: true }));
  // mother, center-right, stepping left
  s.add(snowLeopard(s, 392, 542, 1.06, 1, { tailUp: true }));

  // snow dust kicking up from paws
  s.add(
    `<g fill="#ffffff" opacity="0.75"><circle cx="290" cy="562" r="5"/><circle cx="274" cy="556" r="3.6"/><circle cx="306" cy="556" r="3"/><circle cx="166" cy="572" r="4"/><circle cx="152" cy="566" r="3"/><circle cx="470" cy="530" r="4"/><circle cx="484" cy="524" r="3"/></g>`,
  );

  // falling snow
  s.add(scatter(2214, 62, [10, 20, 590, 760], ["#ffffff", "#eaf0ff", "#d8e0f8"], 1.1, 3.6, 0.4, 0.92));
  s.add(scatter(2215, 16, [10, 10, 590, 700], ["#ffffff"], 3.2, 5.4, 0.45, 0.85));
  s.add(dust(2216, 26, [80, 520], [540, 600], 40, ["#ffffff", "#fff0e0", "#e8ecff"], { rMax: 3, sparkle: 0.36, oMin: 0.4, oMax: 0.92 }));

  // foreground snow drift & rocks lower corners
  s.add(
    ridge([[0, 790], [120, 766], [260, 786], [400, 768], [540, 792], [600, 780]], s.lin([[0, "#eef2ff"], [1, "#8f98b8"]]), 820) +
      `<path d="M40 800 C 70 764 120 754 152 780 C 130 792 106 804 96 820 L40 820 Z" fill="#3c4662"/>` +
      `<path d="M560 820 C 548 780 508 764 470 780 C 494 792 514 806 522 820 Z" fill="#343e58"/>`,
  );
  s.add(grassTuft(520, 792, 24, "#8a8aa8"), grassTuft(88, 796, 22, "#8a8aa8"));
  s.add(sparkle(472, 470, 7, "#fff8f0", 0.9), sparkle(152, 500, 6, "#ffe9d8", 0.85), sparkle(310, 470, 5, "#ffffff", 0.85), sparkle(560, 620, 6, "#fff0e0", 0.8));

  s.vignette(0.34, "#121a3a");
}

/* ================================================================== */
/* 222 — The River Rafters                                             */
/* ================================================================== */

export function card222(s: Scene): void {
  const sky = s.lin([
    [0, "#2f7cc4"],
    [0.4, "#6fbde8"],
    [0.7, "#b8e4f4"],
    [1, "#f2f6dc"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(300, 96, 220, "#fff6d0", 0.8, 0.3));
  s.add(`<circle cx="300" cy="96" r="44" fill="#fffbe6" filter="${s.glow(10, 2)}"/>`);
  s.add(lightShaft(s, [[300, 96], [160, 520], [340, 620]], "#fff8dc", 0.2, 16));
  s.add(cloud(108, 132, 160, "#ffffff", 0.92), cloud(494, 170, 150, "#ffffff", 0.88), cloud(238, 226, 110, "#f2fbff", 0.75));

  // canyon walls left and right
  const wallL = s.linAt([[0, "#8f3f2e"], [0.4, "#c9653a"], [0.8, "#e89554"], [1, "#f2b878"]], 0, 180, 240, 600);
  const wallR = s.linAt([[0, "#ffe0b0"], [0.2, "#e89554"], [0.6, "#c9653a"], [1, "#8a3a2c"]], 360, 180, 600, 600);
  // distant canyon gap
  s.add(ridge([[160, 440], [210, 380], [260, 416], [300, 356], [350, 408], [400, 366], [450, 420], [480, 448]], "#a25a52", 600, { opacity: 0.75 }));
  s.add(ridge([[110, 500], [190, 452], [250, 470], [310, 440], [380, 476], [450, 448], [520, 490]], "#7c4a52", 620, { opacity: 0.85 }));
  s.add(ridge([[0, 520], [110, 470], [200, 498], [300, 466], [400, 500], [510, 468], [600, 512]], "#5a3a48", 650));
  // left cliff
  s.add(
    `<path d="M0 170 L66 150 L124 196 L156 280 L142 366 L178 444 L160 540 L212 610 L182 700 L214 800 L0 800 Z" fill="${wallL}"/>` +
      // strata lines
      `<path d="M0 260 C 50 250 100 264 152 292 M0 344 C 46 336 108 356 146 384 M0 440 C 60 430 120 456 166 492 M0 540 C 62 530 126 558 184 598 M0 640 C 64 630 128 660 188 706" fill="none" stroke="#7a3328" stroke-width="7" opacity="0.34"/>` +
      `<path d="M10 200 C 56 190 96 204 128 232 M20 300 C 64 294 108 310 136 334 M8 500 C 64 492 116 514 156 544 M12 700 C 72 690 130 716 170 752" fill="none" stroke="#ffc488" stroke-width="4" opacity="0.4"/>` +
      `<path d="M0 170 L66 150 L124 196 L156 280 L142 366 L178 444 L160 540 L212 610 L182 700 L214 800" fill="none" stroke="#ffcf94" stroke-width="5" opacity="0.55"/>`,
  );
  // rock facets, ledges & cracks on the canyon walls
  s.add(
    `<g>` +
      `<path d="M0 380 L56 356 L112 388 L142 440 L96 470 L40 452 L0 468 Z" fill="#7a3328" opacity="0.3"/>` +
      `<path d="M0 560 L72 544 L138 578 L176 624 L124 664 L52 648 L0 668 Z" fill="#6e2c26" opacity="0.3"/>` +
      `<path d="M116 196 L150 262 L132 300 L108 244 Z" fill="#ffe2b0" opacity="0.28"/>` +
      `<path d="M600 396 L544 372 L494 404 L464 454 L512 482 L562 464 L600 480 Z" fill="#7a3328" opacity="0.28"/>` +
      `<path d="M600 576 L528 558 L468 592 L430 638 L484 676 L552 660 L600 680 Z" fill="#6e2c26" opacity="0.3"/>` +
      `<path d="M486 208 L454 270 L470 306 L494 250 Z" fill="#ffe2b0" opacity="0.26"/>` +
      `<path d="M60 306 C 74 330 70 356 56 378 M136 470 C 150 496 144 524 132 548 M92 610 C 106 636 100 664 86 688 M546 300 C 530 326 536 352 550 374 M470 480 C 456 506 462 534 474 558 M514 620 C 500 646 506 674 520 698" fill="none" stroke="#5a201e" stroke-width="4" stroke-linecap="round" opacity="0.35"/>` +
      `<path d="M22 420 L64 410 L90 430 M498 424 L546 408 L582 424 M34 610 L84 594 L120 612 M490 614 L538 598 L578 614" fill="none" stroke="#ffd29a" stroke-width="4" stroke-linecap="round" opacity="0.42"/>` +
      `</g>`,
  );
  // pines along left rim
  s.add(
    pine(28, 176, 78, "#1f5a52", 1, "#dff2ea"),
    pine(66, 158, 92, "#23665a", 1, "#e8f6ee"),
    pine(104, 190, 70, "#1c544e", 1, "#dff2ea"),
    pine(136, 232, 56, "#2a6e60", 1, "#e8f6ee"),
  );
  // right cliff
  s.add(
    `<path d="M600 170 L534 146 L472 198 L440 286 L458 368 L420 448 L442 542 L390 612 L420 704 L388 800 L600 800 Z" fill="${wallR}"/>` +
      `<path d="M600 270 C 548 260 498 274 448 302 M600 356 C 552 348 490 366 452 396 M600 452 C 540 442 480 468 434 504 M600 552 C 540 542 476 570 418 610 M600 652 C 538 642 474 672 414 718" fill="none" stroke="#7a3328" stroke-width="7" opacity="0.32"/>` +
      `<path d="M590 208 C 546 198 504 212 472 240 M580 310 C 536 304 492 320 464 344 M592 510 C 536 502 484 524 444 554 M588 710 C 528 700 470 726 430 762" fill="none" stroke="#ffd29a" stroke-width="4" opacity="0.4"/>` +
      `<path d="M600 170 L534 146 L472 198 L440 286 L458 368 L420 448 L442 542 L390 612 L420 704 L388 800" fill="none" stroke="#ffe2b8" stroke-width="5" opacity="0.55"/>`,
  );
  s.add(
    pine(572, 172, 82, "#1f5a52", 1, "#dff2ea"),
    pine(532, 156, 96, "#23665a", 1, "#e8f6ee"),
    pine(494, 194, 72, "#1c544e", 1, "#dff2ea"),
    pine(462, 238, 56, "#2a6e60", 1, "#e8f6ee"),
  );

  // river with rushing white water
  const river = s.linAt([[0, "#7fd8e4"], [0.3, "#3aaac8"], [0.65, "#1f7fa8"], [1, "#0f547c"]], 0, 470, 0, 800);
  s.add(`<path d="M260 468 C 300 470 336 470 372 468 C 392 510 424 540 452 580 C 486 630 540 690 620 760 L620 800 L-20 800 L-20 760 C 72 686 136 624 176 566 C 206 522 232 488 260 468 Z" fill="${river}"/>`);
  // river current lines
  s.add(
    `<g fill="none" stroke="#d8fafc" stroke-linecap="round" opacity="0.65">` +
      `<path d="M286 520 C 304 544 318 564 330 590" stroke-width="3.4"/>` +
      `<path d="M350 524 C 356 548 370 568 388 590" stroke-width="3"/>` +
      `<path d="M226 588 C 250 620 274 650 300 676" stroke-width="4"/>` +
      `<path d="M404 594 C 424 624 450 652 482 678" stroke-width="4"/>` +
      `<path d="M120 690 C 160 720 200 744 250 766" stroke-width="4.4"/>` +
      `<path d="M492 700 C 530 724 566 748 612 772" stroke-width="4.4"/>` +
      `</g>`,
  );
  // rapids foam & swells
  s.add(
    `<g fill="#ffffff" opacity="0.9">` +
      `<path d="M196 596 C 220 576 254 574 282 588 C 260 586 234 590 214 602 Z"/>` +
      `<path d="M372 612 C 400 592 438 594 462 612 C 438 606 408 606 386 618 Z"/>` +
      `<path d="M96 676 C 130 650 176 652 206 674 C 176 666 138 668 110 684 Z"/>` +
      `<path d="M468 688 C 504 664 548 668 578 690 C 548 680 510 682 482 696 Z"/>` +
      `<path d="M250 748 C 292 722 346 726 382 750 C 344 740 296 742 266 760 Z"/>` +
      `<path d="M-20 740 C 20 716 66 720 96 742 C 64 734 28 738 0 754 Z"/>` +
      `<path d="M556 770 C 574 754 592 752 612 758 L612 776 C 594 768 576 770 560 780 Z"/>` +
      `</g>`,
  );
  // curl foam details
  s.add(
    `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.85">` +
      `<path d="M184 590 C 198 578 214 578 226 586 C 216 584 206 586 198 592" stroke-width="6"/>` +
      `<path d="M368 606 C 386 594 406 596 420 606 C 406 602 392 602 380 610" stroke-width="6"/>` +
      `<path d="M80 668 C 102 654 128 656 146 668 C 126 664 104 664 88 674" stroke-width="7"/>` +
      `<path d="M452 678 C 476 664 502 668 522 682 C 500 676 478 676 460 686" stroke-width="7"/>` +
      `<path d="M238 738 C 268 722 304 726 330 742 C 302 734 270 734 248 746" stroke-width="7"/>` +
      `</g>`,
  );
  // spray droplets
  s.add(scatter(2221, 60, [40, 520, 560, 790], ["#ffffff", "#d8f8fc", "#e8fbff"], 1.4, 4.2, 0.45, 0.95));
  s.add(scatter(2222, 22, [90, 560, 510, 720], ["#ffffff"], 3, 6, 0.5, 0.9));

  // YELLOW RAFT with 4 paddlers
  const raft = `<g transform="translate(296 592) rotate(-7)">` +
    // shadow on water
    `<ellipse cx="0" cy="40" rx="132" ry="34" fill="#0c4266" opacity="0.45"/>` +
    // paddlers (back row first)
    // back-left rafter (orange vest, red helmet)
    `<g transform="translate(-48 -44)">` +
      `<path d="M-22 6 C -24 -20 -14 -38 0 -38 C 14 -38 24 -20 22 6 Z" fill="#e8553a"/>` +
      `<path d="M-22 6 C -24 -20 -14 -38 0 -38 C 14 -38 24 -20 22 6" fill="none" stroke="#ffb09a" stroke-width="3" opacity="0.6"/>` +
      `<path d="M0 -34 L0 4 M-12 -16 L12 -16" stroke="#fff0c8" stroke-width="3" opacity="0.8"/>` +
      `<circle cx="0" cy="-52" r="17" fill="#e8b088"/>` +
      `<path d="M-19 -54 C -20 -76 20 -76 19 -54 Z" fill="#e8483a"/>` +
      `<path d="M-22 -54 L24 -54" stroke="#b8302a" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M-13 -68 C -6 -74 6 -74 13 -68" fill="none" stroke="#ffb09a" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>` +
      `<circle cx="-6" cy="-50" r="2.2" fill="#2a1a1a"/><circle cx="6" cy="-50" r="2.2" fill="#2a1a1a"/>` +
      `<path d="M-5 -42 C 0 -38 5 -38 8 -42" fill="none" stroke="#7a3a2a" stroke-width="2.4" stroke-linecap="round"/>` +
      `</g>` +
    // back-right rafter (teal vest, blue helmet)
    `<g transform="translate(34 -46)">` +
      `<path d="M-22 6 C -24 -20 -14 -38 0 -38 C 14 -38 24 -20 22 6 Z" fill="#2a8fa8"/>` +
      `<path d="M-22 6 C -24 -20 -14 -38 0 -38 C 14 -38 24 -20 22 6" fill="none" stroke="#9ae6f5" stroke-width="3" opacity="0.6"/>` +
      `<path d="M0 -34 L0 4 M-12 -16 L12 -16" stroke="#e8fbff" stroke-width="3" opacity="0.85"/>` +
      `<circle cx="0" cy="-52" r="17" fill="#d8a078"/>` +
      `<path d="M-19 -54 C -20 -76 20 -76 19 -54 Z" fill="#3a7ad8"/>` +
      `<path d="M-22 -54 L24 -54" stroke="#2a5cb0" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M-13 -68 C -6 -74 6 -74 13 -68" fill="none" stroke="#a8d8ff" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>` +
      `<circle cx="-6" cy="-50" r="2.2" fill="#2a1a1a"/><circle cx="6" cy="-50" r="2.2" fill="#2a1a1a"/>` +
      `<path d="M-5 -42 C 0 -38 5 -38 8 -42" fill="none" stroke="#7a3a2a" stroke-width="2.4" stroke-linecap="round"/>` +
      `</g>` +
    // yellow inflatable raft tube (behind front rafters' lower bodies)
    `<path d="M-124 10 C -128 -18 -84 -34 -20 -36 C 40 -38 112 -28 128 -6 C 140 12 118 34 66 44 C 20 52 -40 52 -84 40 C -112 32 -122 24 -124 10 Z" fill="${s.lin([[0, "#ffe24a"], [0.45, "#ffc42e"], [1, "#e08a1a"]])}"/>` +
    // inner cockpit
    `<path d="M-94 8 C -94 -12 -56 -24 -6 -26 C 46 -28 98 -20 104 -2 C 110 14 84 28 44 34 C 4 40 -44 38 -72 28 C -88 22 -94 16 -94 8 Z" fill="#8a5a16"/>` +
    `<path d="M-90 6 C -88 -10 -52 -20 -6 -22 C 44 -24 94 -16 100 0 C 104 12 82 24 44 30 C 4 34 -42 34 -70 24 C -84 18 -90 14 -90 6 Z" fill="#b87a1e"/>` +
    // tube lobes & rope
    `<g fill="none" stroke="#b06a12" stroke-width="4" opacity="0.6"><path d="M-84 -22 C -82 -6 -84 14 -88 32"/><path d="M-34 -34 C -32 -14 -34 18 -36 44"/><path d="M22 -36 C 24 -14 24 20 24 48"/><path d="M76 -28 C 82 -10 82 14 76 36"/></g>` +
    `<path d="M-112 12 C -62 -16 42 -20 114 2" fill="none" stroke="#fff3b0" stroke-width="4.4" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M-104 26 C -50 44 50 46 104 24" fill="none" stroke="#fff3b0" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
    // shine on the tube ends
    `<path d="M-112 -6 C -106 -18 -90 -26 -74 -28" fill="none" stroke="#fff8cc" stroke-width="5" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M84 -22 C 100 -16 112 -6 118 6" fill="none" stroke="#fff8cc" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
    // grab rope loops
    `<path d="M-110 20 C -106 34 -92 40 -78 38 C -88 30 -96 24 -100 16 Z" fill="#e8a020"/>` +
    // front-left rafter (yellow helmet, purple vest)
    `<g transform="translate(-76 -14)">` +
      `<path d="M-24 10 C -26 -18 -16 -38 0 -38 C 16 -38 26 -18 24 10 Z" fill="#8a5ad8"/>` +
      `<path d="M-24 10 C -26 -18 -16 -38 0 -38 C 16 -38 26 -18 24 10" fill="none" stroke="#d0b8ff" stroke-width="3" opacity="0.6"/>` +
      `<path d="M0 -34 L0 8 M-13 -16 L13 -16" stroke="#f0e6ff" stroke-width="3" opacity="0.85"/>` +
      `<circle cx="0" cy="-54" r="18" fill="#f0c098"/>` +
      `<path d="M-20 -56 C -21 -80 21 -80 20 -56 Z" fill="#ffd93d"/>` +
      `<path d="M-24 -56 L26 -56" stroke="#e0a81e" stroke-width="5.4" stroke-linecap="round"/>` +
      `<path d="M-14 -72 C -6 -78 6 -78 14 -72" fill="none" stroke="#fff8cc" stroke-width="3.6" stroke-linecap="round" opacity="0.85"/>` +
      `<circle cx="-6" cy="-52" r="2.4" fill="#2a1a1a"/><circle cx="7" cy="-52" r="2.4" fill="#2a1a1a"/>` +
      `<path d="M-6 -43 C 0 -38 6 -38 10 -44" fill="none" stroke="#7a3a2a" stroke-width="2.8" stroke-linecap="round"/>` +
      `<circle cx="-12" cy="-44" r="3.6" fill="#e88a70" opacity="0.55"/><circle cx="13" cy="-44" r="3.6" fill="#e88a70" opacity="0.55"/>` +
      `</g>` +
    // front-right rafter (green helmet, pink/red vest)
    `<g transform="translate(58 -10)">` +
      `<path d="M-24 10 C -26 -18 -16 -38 0 -38 C 16 -38 26 -18 24 10 Z" fill="#e84a6a"/>` +
      `<path d="M-24 10 C -26 -18 -16 -38 0 -38 C 16 -38 26 -18 24 10" fill="none" stroke="#ffb0c0" stroke-width="3" opacity="0.6"/>` +
      `<path d="M0 -34 L0 8 M-13 -16 L13 -16" stroke="#fff0e8" stroke-width="3" opacity="0.85"/>` +
      `<circle cx="0" cy="-54" r="18" fill="#e0a880"/>` +
      `<path d="M-20 -56 C -21 -80 21 -80 20 -56 Z" fill="#3fae6a"/>` +
      `<path d="M-24 -56 L26 -56" stroke="#2a8a50" stroke-width="5.4" stroke-linecap="round"/>` +
      `<path d="M-14 -72 C -6 -78 6 -78 14 -72" fill="none" stroke="#c8f5d8" stroke-width="3.6" stroke-linecap="round" opacity="0.8"/>` +
      `<circle cx="-6" cy="-52" r="2.4" fill="#2a1a1a"/><circle cx="7" cy="-52" r="2.4" fill="#2a1a1a"/>` +
      `<path d="M-7 -45 C 0 -39 7 -39 11 -46" fill="none" stroke="#7a3a2a" stroke-width="2.8" stroke-linecap="round"/>` +
      `<circle cx="-12" cy="-44" r="3.6" fill="#e8866a" opacity="0.55"/><circle cx="13" cy="-44" r="3.6" fill="#e8866a" opacity="0.55"/>` +
      `</g>` +
    // arms & paddles
    // back-left paddle raised up-left
    `<path d="M-66 -62 C -88 -80 -104 -98 -116 -116" fill="none" stroke="#c98a4a" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M-82 -72 C -92 -66 -102 -62 -112 -58" fill="none" stroke="#e8553a" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M-116 -116 L-140 -146" stroke="#6a4a2a" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M-146 -152 C -156 -158 -152 -172 -140 -170 C -128 -168 -122 -156 -130 -148 Z" fill="#e8483a"/><path d="M-142 -158 C -146 -162 -144 -166 -138 -166" fill="none" stroke="#ffd0c0" stroke-width="3" stroke-linecap="round" opacity="0.8"/>` +
    // back-right paddle raised up-right
    `<path d="M52 -62 C 74 -82 92 -102 104 -122" fill="none" stroke="#c98a4a" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M68 -74 C 78 -68 88 -64 98 -60" fill="none" stroke="#2a8fa8" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M104 -122 L124 -152" stroke="#6a4a2a" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M130 -158 C 140 -164 136 -178 124 -176 C 112 -174 106 -162 114 -154 Z" fill="#3a7ad8"/><path d="M126 -164 C 130 -168 128 -172 122 -172" fill="none" stroke="#b8e0ff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>` +
    // front-left paddle digging into water
    `<path d="M-90 -34 C -112 -10 -132 12 -150 36" fill="none" stroke="#c98a4a" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M-86 -40 C -104 -34 -118 -26 -132 -16" fill="none" stroke="#8a5ad8" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M-150 36 L-170 60" stroke="#6a4a2a" stroke-width="7" stroke-linecap="round"/>` +
    `<g transform="translate(-192 86) rotate(130)"><path d="M-36 0 C -22 -14 16 -14 34 0 C 16 14 -22 14 -36 0 Z" fill="#ffd93d"/><path d="M-24 0 C -10 -6 10 -6 24 0" fill="none" stroke="#fff8cc" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/></g>` +
    // front-right paddle digging into water
    `<path d="M72 -32 C 94 -8 112 14 128 38" fill="none" stroke="#c98a4a" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M68 -38 C 86 -34 102 -26 116 -16" fill="none" stroke="#e84a6a" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M128 38 L146 60" stroke="#6a4a2a" stroke-width="7" stroke-linecap="round"/>` +
    `<g transform="translate(162 80) rotate(50)"><path d="M-36 0 C -22 -14 16 -14 34 0 C 16 14 -22 14 -36 0 Z" fill="#3fae6a"/><path d="M-24 0 C -10 -6 10 -6 24 0" fill="none" stroke="#c8f5d8" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/></g>` +
    `</g>`;
  s.add(raft);
  // whitewater splash washing over the raft bow & paddle blades
  s.add(
    `<g transform="translate(110 676)">` +
      `<path d="M-42 12 C -34 -14 -12 -22 6 -4 C 22 -26 48 -18 56 10 Z" fill="#f4fffe" opacity="0.95"/>` +
      `<path d="M-58 14 C -72 -2 -84 -8 -96 -8 C -82 4 -72 12 -66 22 Z" fill="#f4fffe" opacity="0.85"/>` +
      `<circle cx="-34" cy="-20" r="6" fill="#ffffff"/><circle cx="-12" cy="-36" r="5" fill="#ffffff"/><circle cx="14" cy="-34" r="6" fill="#ffffff"/><circle cx="44" cy="-22" r="5" fill="#ffffff"/><circle cx="66" cy="-8" r="4" fill="#ffffff"/><circle cx="86" cy="-24" r="4" fill="#ffffff"/><circle cx="4" cy="-50" r="4" fill="#ffffff"/><circle cx="-46" cy="-40" r="3.6" fill="#ffffff"/>` +
      `<ellipse cx="4" cy="14" rx="70" ry="10" fill="#ffffff" opacity="0.65"/>` +
      `</g>`,
    `<g transform="translate(480 664)">` +
      `<path d="M-30 10 C -24 -8 -8 -14 4 -2 C 14 -18 34 -12 40 8 Z" fill="#f4fffe" opacity="0.9"/>` +
      `<circle cx="-16" cy="-16" r="5" fill="#ffffff"/><circle cx="6" cy="-26" r="4.4" fill="#ffffff"/><circle cx="28" cy="-18" r="4.4" fill="#ffffff"/><circle cx="44" cy="-6" r="3.4" fill="#ffffff"/>` +
      `<ellipse cx="4" cy="10" rx="46" ry="8" fill="#ffffff" opacity="0.6"/>` +
      `</g>`,
  );

  // foreground big splashing wave bottom
  s.add(
    `<path d="M-20 800 L-20 744 C 36 720 98 730 142 760 C 168 777 186 790 200 800 Z" fill="${s.linAt([[0, "#3aa8c8"], [1, "#0c4a70"]], 0, 724, 0, 800)}"/>` +
      `<path d="M-20 744 C 36 720 98 730 142 760 C 168 777 186 790 200 800" fill="none" stroke="#f0fffe" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="168" cy="766" r="9" fill="#ffffff"/><circle cx="192" cy="784" r="6" fill="#ffffff"/><circle cx="146" cy="746" r="7" fill="#ffffff"/><circle cx="124" cy="732" r="4.4" fill="#ffffff"/>`,
  );
  s.add(
    `<path d="M620 800 L620 752 C 564 732 504 742 464 768 C 440 784 422 794 408 800 Z" fill="${s.linAt([[0, "#3aa8c8"], [1, "#0c4a70"]], 600, 738, 600, 800)}"/>` +
      `<path d="M620 752 C 564 732 504 742 464 768 C 440 784 422 794 408 800" fill="none" stroke="#f0fffe" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="446" cy="772" r="8" fill="#ffffff"/><circle cx="422" cy="788" r="5.4" fill="#ffffff"/><circle cx="476" cy="752" r="6" fill="#ffffff"/>`,
  );
  // light spray mist & sparkles
  s.add(
    `<g filter="${s.blur(7)}" opacity="0.4"><ellipse cx="200" cy="690" rx="90" ry="26" fill="#ffffff"/><ellipse cx="420" cy="720" rx="80" ry="22" fill="#ffffff"/></g>`,
    sparkle(330, 520, 8, "#ffffff", 0.95), sparkle(236, 636, 7, "#fffbe6", 0.9), sparkle(394, 648, 7, "#ffffff", 0.9), sparkle(150, 724, 6, "#fff8dc", 0.85), sparkle(486, 748, 6, "#ffffff", 0.85),
  );
  s.add(dust(2226, 34, [90, 540], [540, 720], 44, ["#ffffff", "#d8f8fc", "#fff3cf"], { rMax: 3, sparkle: 0.42, oMin: 0.4, oMax: 0.95 }));

  s.vignette(0.32, "#0c2848");
}


/* ================================================================== */
/* 223 — The Honey Cliff                                               */
/* ================================================================== */

function hexPath(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    pts.push(`${f(cx + r * Math.cos(a))},${f(cy + r * Math.sin(a))}`);
  }
  return pts.join(" ");
}

function honeycomb(cx: number, cy: number, rx: number, ry: number, r: number, seed: number): string {
  const rand = rng(seed);
  const cols = ["#ffd447", "#f7b32a", "#ffe06a", "#f29a1e", "#ffc63a"];
  const hstep = r * 1.5;
  const vstep = r * Math.sqrt(3);
  let g = `<g>`;
  const nc = Math.ceil(rx / hstep) + 1;
  const nr = Math.ceil(ry / vstep) + 1;
  for (let c = -nc; c <= nc; c++) {
    for (let rr = -nr; rr <= nr; rr++) {
      const hx = cx + c * hstep;
      const hy = cy + rr * vstep + (Math.abs(c) % 2 ? vstep / 2 : 0);
      const dx = (hx - cx) / rx;
      const dy = (hy - cy) / ry;
      if (dx * dx + dy * dy > 1) continue;
      const col = cols[Math.floor(rand() * cols.length)];
      g += `<polygon points="${hexPath(hx, hy, r * 0.94)}" fill="${col}" stroke="#b86a10" stroke-width="2.2"/>`;
      if (rand() < 0.3) {
        g += `<polygon points="${hexPath(hx, hy, r * 0.56)}" fill="#fff0a0" opacity="0.55"/>`;
      } else if (rand() < 0.24) {
        g += `<polygon points="${hexPath(hx, hy, r * 0.62)}" fill="#a8580e" opacity="0.42"/>`;
      }
    }
  }
  g += `</g>`;
  return g;
}

function bee(x: number, y: number, sc: number, rot: number, trail?: string): string {
  let g = trail
    ? `<path d="${trail}" fill="none" stroke="#fff3c4" stroke-width="2.2" stroke-dasharray="3 7" stroke-linecap="round" opacity="0.7"/>`
    : "";
  g += `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(sc)})">` +
    `<ellipse cx="-4" cy="-6" rx="7" ry="4.4" fill="#eafaff" opacity="0.75" transform="rotate(-24 -4 -6)"/>` +
    `<ellipse cx="3" cy="-7" rx="6.4" ry="4" fill="#eafaff" opacity="0.7" transform="rotate(18 3 -7)"/>` +
    `<ellipse cx="0" cy="0" rx="9" ry="6" fill="#ffc832"/>` +
    `<path d="M-3 -6 C -2 -2 -2 2 -3 6 M3 -6 C 4 -2 4 2 3 6" fill="none" stroke="#3a2a12" stroke-width="2.6"/>` +
    `<circle cx="9" cy="-1" r="4.4" fill="#3a2a12"/>` +
    `<path d="M12 -4 C 16 -8 18 -8 20 -6" fill="none" stroke="#3a2a12" stroke-width="1.6" stroke-linecap="round"/>` +
    `</g>`;
  return g;
}

export function card223(s: Scene): void {
  const sky = s.lin([
    [0, "#4f9fd4"],
    [0.3, "#8fd0ea"],
    [0.62, "#d4eee6"],
    [0.85, "#fff0c2"],
    [1, "#ffe9b0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(492, 96, 240, "#fff6c8", 0.9, 0.3));
  s.add(`<circle cx="492" cy="96" r="44" fill="#fffbe6" filter="${s.glow(10, 2)}"/>`);
  s.add(lightShaft(s, [[492, 96], [220, 420], [60, 520]], "#fff6d0", 0.24, 16));

  // clouds
  s.add(cloud(120, 134, 170, "#ffffff", 0.92), cloud(310, 88, 130, "#f6fcff", 0.82), cloud(540, 200, 130, "#fff8e8", 0.78));
  s.add(
    `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.75"><path d="M52 124 C 90 106 140 108 176 126" stroke-width="3.4"/><path d="M256 80 C 286 68 326 70 352 84" stroke-width="3"/></g>`,
  );
  // birds gliding near the cliff
  s.add(birdSil(214, 206, 0.72, "#2f4a56", 0.8, -8), birdSil(260, 170, 0.52, "#2f4a56", 0.7, 6), birdSil(180, 260, 0.48, "#2f4a56", 0.65, 0), birdSil(410, 150, 0.56, "#2f4a56", 0.7, -4));

  // distant warm canyon plateau
  s.add(ridge([[0, 600], [80, 566], [170, 588], [260, 552], [360, 580], [470, 548], [600, 566]], "#e0a468", 820, { opacity: 0.75 }));
  s.add(ridge([[0, 648], [100, 618], [210, 640], [320, 606], [430, 636], [540, 610], [600, 628]], s.lin([[0, "#cf8f4e"], [1, "#9a6038"]]), 820));

  // grass-topped cliff with overhang on the right
  const cliffG = s.linAt([[0, "#ffe2a0"], [0.28, "#f2b866"], [0.58, "#d98e46"], [0.82, "#b06534"], [1, "#7a4228"]], 330, 120, 600, 800);
  const cliffD = s.linAt([[0, "#c47a3c"], [1, "#6e3a24"]], 300, 300, 520, 760);
  s.add(
    `<path d="M600 112 L520 84 L462 96 L410 74 L370 104 L344 152 L326 216 L292 272 L262 304 L286 334 L322 348 L336 372 L330 444 L346 520 L334 596 L354 672 L336 744 L350 820 L600 820 Z" fill="${cliffG}"/>`,
  );
  // grassy cap
  s.add(
    `<path d="M600 112 L520 84 L462 96 L410 74 L370 104 L344 152 L356 168 L392 136 L446 126 L502 114 L560 128 L600 122 Z" fill="#5a9a5a"/>` +
      `<path d="M600 112 L520 84 L462 96 L410 74 L370 104 L344 152 L352 158 L386 122 L446 110 L506 98 L560 112 L600 108 Z" fill="#8ac47a" opacity="0.75"/>` +
      `<path d="M292 272 L262 304 L286 334 L322 348 L336 372 L346 356 L314 334 L300 314 L310 288 Z" fill="#4f8f54"/>` +
      `<ellipse cx="308" cy="300" rx="22" ry="9" fill="#7ab86a" opacity="0.8"/>`,
  );
  // cliff strata & cracks
  s.add(
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M318 420 C 392 404 474 420 600 392" stroke="#9a552c" stroke-width="8" opacity="0.35"/>` +
      `<path d="M336 506 C 416 490 506 504 600 480" stroke="#9a552c" stroke-width="7" opacity="0.34"/>` +
      `<path d="M334 590 C 412 574 508 592 600 566" stroke="#9a552c" stroke-width="7" opacity="0.32"/>` +
      `<path d="M346 676 C 424 660 514 676 600 654" stroke="#8a4a28" stroke-width="8" opacity="0.34"/>` +
      `<path d="M344 752 C 420 738 512 754 600 734" stroke="#7a3f22" stroke-width="8" opacity="0.34"/>` +
      `<path d="M342 400 C 420 382 500 394 600 364" stroke="#ffe9b8" stroke-width="4" opacity="0.45"/>` +
      `<path d="M350 484 C 430 468 512 482 600 456" stroke="#ffe9b8" stroke-width="4" opacity="0.4"/>` +
      `<path d="M356 650 C 436 634 520 650 600 628" stroke="#ffd68a" stroke-width="4" opacity="0.35"/>` +
      `<path d="M420 470 L404 540 L424 610 M520 500 L536 566 L514 634 M470 640 L458 706 L478 770 M560 420 L548 470" stroke="#7a3f22" stroke-width="4" opacity="0.32"/>` +
      `</g>`,
  );
  // sunlit cliff face glow near hives
  s.add(ellipse(452, 380, 150, 110, "#ffe9a0", 'opacity="0.34" filter="' + s.blur(20) + '"'));

  // overhang shadow underneath
  s.add(`<path d="M262 304 L286 334 L322 348 L360 356 L352 372 L310 360 L278 340 L252 312 Z" fill="#5a2c1e" opacity="0.55"/>`);

  // wild honeycombs under the overhang
  s.add(s.halo(450, 356, 170, "#ffd15a", 0.55, 0.32));
  s.add(honeycomb(442, 352, 96, 56, 13, 2231));
  s.add(honeycomb(520, 416, 58, 44, 11, 2232));
  s.add(honeycomb(372, 418, 40, 34, 10, 2233));
  // honey drips
  s.add(
    `<g>` +
      `<path d="M398 396 C 392 420 406 438 398 456 C 392 470 406 482 414 470 C 420 456 410 440 416 418 L 416 396 Z" fill="${s.lin([[0, "#ffc63a"], [1, "#f08a12"]])}"/>` +
      `<path d="M402 408 C 400 426 406 438 404 452" fill="none" stroke="#fff3b0" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>` +
      `<path d="M446 388 C 440 412 454 432 448 452 C 444 464 458 472 464 460 C 468 448 460 428 464 404 L 464 388 Z" fill="${s.lin([[0, "#ffd447"], [1, "#ef8c14"]])}"/>` +
      `<path d="M450 400 C 448 418 452 436 450 448" fill="none" stroke="#fff6c0" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>` +
      `<path d="M486 396 C 482 414 492 428 488 442 C 486 450 494 456 498 448 C 502 438 496 420 498 404 L 498 396 Z" fill="#ffb52e"/>` +
      `<path d="M510 434 C 506 448 514 460 510 472 C 508 480 516 486 520 478 C 524 468 518 452 520 440 Z" fill="${s.lin([[0, "#ffd447"], [1, "#ef8c14"]])}"/>` +
      `<path d="M512 444 C 512 454 514 462 514 470" fill="none" stroke="#fff6c0" stroke-width="2.8" stroke-linecap="round" opacity="0.8"/>` +
      `<path d="M358 430 C 354 442 362 452 358 462 C 356 470 364 474 368 466 C 372 456 366 444 368 434 Z" fill="#ffb52e"/>` +
      // honey stream into the hanging bucket
      `<path d="M450 452 C 448 468 452 482 450 496" fill="none" stroke="#ffc63a" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M450 456 C 449 468 451 480 450 490" fill="none" stroke="#fff3b0" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>` +
      `</g>`,
  );
  // wooden bucket hanging under the big comb
  s.add(
    `<path d="M462 420 C 470 440 476 456 470 480" fill="none" stroke="#6a4a2a" stroke-width="3"/>` +
      `<g transform="translate(450 500)">` +
      `<path d="M-26 -22 L26 -22 L20 24 L-20 24 Z" fill="${s.lin([[0, "#c98a4a"], [0.5, "#9a6434"], [1, "#6e4424"]])}"/>` +
      `<ellipse cx="0" cy="-22" rx="26" ry="9" fill="#ffe06a"/>` +
      `<ellipse cx="0" cy="-22" rx="20" ry="6" fill="#ffb52e"/>` +
      `<ellipse cx="0" cy="-22" rx="26" ry="9" fill="none" stroke="#5a3a20" stroke-width="4"/>` +
      `<path d="M-26 -8 C -10 -2 10 -2 26 -8 M-24 8 C -8 14 8 14 24 8" fill="none" stroke="#5a3a20" stroke-width="3.4" opacity="0.7"/>` +
      `<path d="M-18 -2 C -10 0 -2 0 6 -2" fill="none" stroke="#e8b070" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
      `</g>`,
  );
  // a few bees on the comb
  s.add(bee(418, 344, 1.5, -12), bee(466, 376, 1.4, 18), bee(500, 398, 1.3, -22), bee(388, 404, 1.3, 10), bee(530, 446, 1.2, 26));

  // rope ladder hanging from the overhang
  const ladderRungs: string[] = [];
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    const yy = 326 + t * 372;
    const sway = Math.sin(t * 3.4) * 16;
    const xl = 282 + sway + t * 6;
    const xr = 326 + sway + t * 4;
    const yl = yy - t * 6;
    const yr = yy + 4 - t * 10;
    ladderRungs.push(`<path d="M${f(xl + 4)} ${f(yl + 2)} L${f(xr - 4)} ${f(yr + 2)}" stroke="#e0a86a" stroke-width="9" stroke-linecap="round"/><path d="M${f(xl + 4)} ${f(yl)} L${f(xr - 4)} ${f(yr)}" stroke="#ffe2b0" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`);
  }
  s.add(
    `<path d="M288 304 C 274 400 282 500 276 580 C 272 636 284 672 288 700" fill="none" stroke="#8a5a30" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M332 320 C 320 410 326 500 320 580 C 318 636 326 674 330 700" fill="none" stroke="#8a5a30" stroke-width="7" stroke-linecap="round"/>` +
      ladderRungs.join(""),
  );

  // HONEY COLLECTOR climbing the ladder (back view, straw hat)
  s.add(
    `<g transform="translate(304 478)">` +
      // shadow on ladder not needed
      // legs & boots on rungs
      `<path d="M-14 46 C -22 62 -24 78 -20 92 L -4 92 C -6 76 -2 60 4 48 Z" fill="#6a4a34"/>` +
      `<path d="M10 44 C 20 58 26 74 24 88 L 40 86 C 38 70 30 56 22 42 Z" fill="#7a563c"/>` +
      `<rect x="-26" y="90" width="24" height="12" rx="5" fill="#3f2a1e"/><rect x="22" y="84" width="24" height="12" rx="5" fill="#3f2a1e"/>` +
      // torso (mustard shirt) leaning into ladder
      `<path d="M-24 -26 C -28 0 -26 24 -18 44 L 24 40 C 28 18 26 -8 20 -28 Z" fill="#ff9a3c"/>` +
      `<path d="M-24 -26 C -16 -34 12 -36 20 -28" fill="none" stroke="#ffd08a" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
      // backpack basket with honey jar
      `<path d="M-30 -18 C -46 -10 -48 18 -34 28 C -20 36 -4 26 -4 10 L -6 -12 Z" fill="#b07a3e"/>` +
      `<path d="M-42 -4 C -32 0 -18 0 -8 -6 M-44 10 C -32 16 -18 16 -6 8 M-38 -14 L-40 22 M-24 -18 L-26 28" fill="none" stroke="#7a4e24" stroke-width="3" opacity="0.65"/>` +
      `<rect x="-30" y="-34" width="22" height="24" rx="6" fill="#ffe06a"/><rect x="-26" y="-38" width="14" height="7" rx="3" fill="#8a5a2e"/>` +
      `<path d="M-26 -24 C -24 -20 -22 -20 -20 -24" fill="none" stroke="#c97a14" stroke-width="3" stroke-linecap="round"/>` +
      // arms reaching up to rungs
      `<path d="M-22 -22 C -34 -44 -28 -64 -14 -74" fill="none" stroke="#ff9a3c" stroke-width="14" stroke-linecap="round"/>` +
      `<path d="M-14 -74 L-8 -84" stroke="#e8b088" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M18 -24 C 28 -44 34 -62 36 -76" fill="none" stroke="#ff9a3c" stroke-width="14" stroke-linecap="round"/>` +
      `<path d="M36 -76 L40 -88" stroke="#e8b088" stroke-width="11" stroke-linecap="round"/>` +
      // head from behind (hair + neck)
      `<circle cx="0" cy="-52" r="19" fill="#4a3024"/>` +
      `<path d="M-16 -52 C -18 -30 -10 -24 0 -24 C 10 -24 18 -30 16 -52 Z" fill="#5a3a2a"/>` +
      // straw hat (wide brim, viewed from behind/top)
      `<ellipse cx="0" cy="-66" rx="44" ry="14" fill="${s.lin([[0, "#ffe9a0"], [0.6, "#f2c866"], [1, "#c9943a"]])}"/>` +
      `<path d="M-24 -68 C -24 -96 24 -96 24 -68 Z" fill="${s.lin([[0, "#fff0b0"], [0.6, "#f2c866"], [1, "#d9a24a"]])}"/>` +
      `<ellipse cx="0" cy="-68" rx="45" ry="13" fill="none" stroke="#b07e34" stroke-width="3.4" opacity="0.7"/>` +
      `<path d="M-24 -72 C -10 -78 10 -78 24 -72" fill="none" stroke="#d84a3a" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M-14 -86 C -6 -92 6 -92 14 -86 M-8 -78 C -2 -82 4 -82 8 -78" fill="none" stroke="#c9943a" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>` +
      // rim light
      `<path d="M22 -94 C 32 -84 30 -74 26 -68" fill="none" stroke="#fff6d0" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
      `</g>`,
  );

  // grassy foreground ledge & baskets bottom-left
  s.add(ridge([[0, 700], [70, 676], [150, 690], [230, 668], [310, 690], [360, 726], [340, 800], [0, 800]], s.lin([[0, "#7fb86a"], [0.4, "#4f8f58"], [1, "#2c5e46"]]), 820));
  s.add(ridge([[0, 754], [90, 734], [190, 748], [290, 732], [360, 756], [360, 820], [0, 820]], s.lin([[0, "#5f9e5c"], [1, "#274f3e"]]), 820));

  // woven basket full of honey jars
  s.add(
    `<g transform="translate(148 714)">` +
      `<ellipse cx="0" cy="34" rx="64" ry="12" fill="#2a4a30" opacity="0.45"/>` +
      // jars inside
      `<rect x="-32" y="-26" width="24" height="30" rx="6" fill="#ffd447"/><rect x="-28" y="-32" width="16" height="9" rx="3" fill="#8a5a2e"/><path d="M-26 -14 C -24 -10 -20 -10 -18 -14" fill="none" stroke="#fff3b0" stroke-width="3" stroke-linecap="round"/>` +
      `<rect x="-2" y="-32" width="26" height="36" rx="6" fill="#ffb52e"/><rect x="2" y="-38" width="18" height="9" rx="3" fill="#8a5a2e"/><path d="M4 -18 C 6 -14 10 -14 12 -18" fill="none" stroke="#fff3b0" stroke-width="3" stroke-linecap="round"/>` +
      `<rect x="24" y="-22" width="22" height="26" rx="6" fill="#ffe06a"/><rect x="28" y="-28" width="14" height="8" rx="3" fill="#8a5a2e"/>` +
      // basket body
      `<path d="M-56 -10 L56 -10 L46 34 C 30 42 -30 42 -46 34 Z" fill="${s.lin([[0, "#d9a05a"], [0.5, "#b07a3e"], [1, "#7a4e24"]])}"/>` +
      `<path d="M-50 2 C -28 8 28 8 50 2 M-45 16 C -24 22 24 22 45 16 M-38 28 C -18 34 18 34 38 28" fill="none" stroke="#6e4420" stroke-width="3.4" opacity="0.65"/>` +
      `<path d="M-30 -6 L-24 32 M-10 -6 L-8 36 M10 -6 L8 36 M30 -6 L24 32" fill="none" stroke="#6e4420" stroke-width="3" opacity="0.55"/>` +
      `<ellipse cx="0" cy="-10" rx="58" ry="12" fill="none" stroke="#e8b878" stroke-width="8"/>` +
      `<path d="M-50 -14 C -36 -40 36 -40 50 -14" fill="none" stroke="#c98a4a" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M-42 -22 C -24 -38 24 -38 42 -22" fill="none" stroke="#ffd89a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
      // honey dipper sticking out
      `<path d="M40 -28 L64 -70" stroke="#c98a4a" stroke-width="6" stroke-linecap="round"/>` +
      `<ellipse cx="68" cy="-78" rx="11" ry="14" fill="#ffc63a" transform="rotate(24 68 -78)"/><ellipse cx="66" cy="-80" rx="5" ry="8" fill="#fff3b0" opacity="0.75" transform="rotate(24 66 -80)"/>` +
      `</g>`,
  );

  // wildflowers & grass on the ledge
  s.add(
    grassTuft(44, 720, 34, "#2f6a48"),
    grassTuft(246, 706, 30, "#2f6a48"),
    grassTuft(60, 762, 38, "#255c40"),
    grassTuft(286, 760, 34, "#255c40"),
    wildflower(78, 716, 48, 12, "#fff3cf", "#ffd166", "#2f6a48", 7, -5),
    wildflower(232, 692, 42, 11, "#c9b8ff", "#ffe08a", "#2f6a48", 6, 4),
    wildflower(44, 754, 38, 10, "#ffb3c8", "#ffe08a", "#2f6a48", 6, 3),
    wildflower(256, 744, 36, 10, "#fff3cf", "#ffd166", "#2f6a48", 7, -3),
  );

  // bees humming around the hives & flowers with dotted flight trails
  s.add(
    bee(330, 322, 1.6, -18, "M282 300 C 300 322 314 320 330 322"),
    bee(368, 288, 1.5, 14, "M330 322 C 344 300 356 296 368 288"),
    bee(516, 316, 1.7, -8, "M560 286 C 544 302 532 312 516 316"),
    bee(556, 356, 1.5, 18, "M516 316 C 536 332 544 348 556 356"),
    bee(404, 458, 1.7, -24, "M436 420 C 424 440 416 446 404 458"),
    bee(548, 488, 1.5, 12, "M594 452 C 572 470 560 482 548 488"),
    bee(340, 512, 1.4, -10, "M368 480 C 356 498 350 506 340 512"),
    bee(496, 268, 1.3, 20, "M536 236 C 520 254 510 260 496 268"),
    bee(230, 620, 1.3, 8, "M190 600 C 210 610 218 618 230 620"),
    bee(100, 658, 1.2, -16, "M130 676 C 118 668 110 662 100 658"),
  );

  s.add(sparkle(420, 322, 7, "#fffbe0", 0.9), sparkle(474, 404, 6, "#fff3b0", 0.85), sparkle(388, 456, 6, "#fff8d8", 0.85), sparkle(302, 276, 6, "#fffff0", 0.85));
  s.add(dust(2238, 34, [260, 260], [560, 620], 46, ["#fff6c8", "#ffe08a", "#ffffff"], { rMax: 2.8, sparkle: 0.44, oMin: 0.4, oMax: 0.92 }));
  // warm rim light on cliff edge
  s.add(`<path d="M344 152 L326 216 L292 272 L262 304" fill="none" stroke="#fff3c4" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`);

  s.vignette(0.32, "#2a1a12");
}

/* ================================================================== */
/* 224 — The Firefly Marsh                                             */
/* ================================================================== */

function cattail(x: number, y: number, h: number, lean: number, col: string, headCol: string, head = true): string {
  const tx = x + lean;
  const ty = y - h;
  let g = `<path d="M${f(x)} ${f(y)} Q${f(x + lean * 0.2)} ${f(y - h * 0.55)} ${f(tx)} ${f(ty)}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;
  if (head) {
    const deg = (Math.atan2(lean, h) * 180) / Math.PI;
    g += `<g transform="translate(${f(tx)} ${f(ty)}) rotate(${f(deg)})"><rect x="-5.5" y="-34" width="11" height="42" rx="5.5" fill="${headCol}"/><path d="M-2.4 -28 L-2.4 2" stroke="#a06a3a" stroke-width="2" stroke-linecap="round" opacity="0.55"/><path d="M-2.4 -30 L-2.4 -8" stroke="#6a4a5a" stroke-width="2" stroke-linecap="round" opacity="0.45"/></g>`;
  }
  return g;
}

export function card224(s: Scene): void {
  const sky = s.lin([
    [0, "#111a44"],
    [0.24, "#2c2c66"],
    [0.46, "#6a3c7e"],
    [0.64, "#c05a80"],
    [0.78, "#f08a6a"],
    [0.88, "#ffc070"],
    [1, "#ffe0a0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);

  // crescent moon & stars
  s.add(starfield(2241, 52, [10, 10, 590, 330], ["#ffffff", "#d8e4ff", "#ffe9c0"], { rMax: 1.9, sparkle: 0.26, sparkleR: 5, oMin: 0.3, oMax: 0.9 }));
  s.add(s.halo(120, 112, 150, "#cfe0ff", 0.5, 0.32));
  s.add(crescent(120, 112, 46, "#fff6d8", -28, 1, `filter="${s.glow(6, 2)}"`));

  // sunset glow along the horizon
  s.add(s.halo(390, 520, 280, "#ffc070", 0.75, 0.32));
  s.add(`<ellipse cx="390" cy="520" rx="220" ry="34" fill="#ffe0a0" opacity="0.55" filter="${s.blur(8)}"/>`);
  // thin dusk clouds
  s.add(
    `<g opacity="0.7">` +
      `<path d="M-20 250 C 90 236 180 242 282 232 C 190 254 70 260 -20 264 Z" fill="#a05a8a"/>` +
      `<path d="M340 216 C 420 204 520 210 620 198 L620 224 C 520 230 430 232 340 228 Z" fill="#8a4a84"/>` +
      `<path d="M60 352 C 160 338 260 344 360 334 C 270 354 150 360 60 364 Z" fill="#e87a7a" opacity="0.8"/>` +
      `<path d="M330 388 C 420 378 520 382 620 372 L620 390 C 520 396 420 398 330 394 Z" fill="#ffb07a" opacity="0.75"/>` +
      `<path d="M-20 438 C 80 428 160 432 240 424 C 160 442 70 446 -20 450 Z" fill="#ffd08a" opacity="0.65"/>` +
      `</g>`,
  );
  // rising evening star
  s.add(sparkle(486, 90, 8, "#fff8e0", 0.95), sparkle(272, 78, 5, "#ffffff", 0.8), sparkle(552, 196, 5, "#ffe9c0", 0.8));

  // distant marsh treeline silhouettes in mist
  s.add(ridge([[0, 492], [60, 464], [120, 482], [190, 452], [260, 478], [340, 458], [420, 480], [490, 456], [560, 476], [600, 466]], "#2c2c52", 640, { opacity: 0.85 }));
  s.add(waveBand(512, 6, 210, "#3a3a66", 0.4, 640, { opacity: 0.75 }));
  // distant dead trees / reeds silhouettes
  for (const [tx, th] of [[88, 80], [132, 60], [470, 74], [540, 62], [212, 48]] as const) {
    s.add(
      `<g stroke="#23264a" stroke-linecap="round" fill="none"><path d="M${tx} 500 L${tx} ${500 - th} M${tx} ${500 - th * 0.6} L${tx - 18} ${500 - th * 0.88} M${tx} ${500 - th * 0.72} L${tx + 16} ${500 - th * 0.98} M${tx - 18} ${500 - th * 0.88} L${tx - 26} ${500 - th * 0.8}" stroke-width="4"/><circle cx="${tx}" cy="${500 - th}" r="22" fill="#1f2444" stroke="none" opacity="0.8"/><circle cx="${tx - 16}" cy="${500 - th * 0.88}" r="15" fill="#1f2444" stroke="none" opacity="0.75"/><circle cx="${tx + 16}" cy="${500 - th * 0.96}" r="16" fill="#1f2444" stroke="none" opacity="0.75"/></g>`,
    );
  }
  // low mist bank
  s.add(`<rect x="0" y="470" width="600" height="110" fill="${s.lin([[0, "#ffb890", 0], [0.5, "#ffc8a0", 0.28], [1, "#ffc8a0", 0]])}"/>`);

  // still marsh water
  const water = s.linAt([[0, "#e89a8a"], [0.14, "#8a5a86"], [0.38, "#2f4a72"], [0.72, "#1a3a5c"], [1, "#0e2a44"]], 0, 560, 0, 800);
  s.add(`<rect y="558" width="600" height="242" fill="${water}"/>`);
  // horizon glow reflection
  s.add(`<ellipse cx="392" cy="600" rx="110" ry="46" fill="#ffc890" opacity="0.42" filter="${s.blur(10)}"/>`);
  // reflected sunset streaks
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const yy = 568 + t * 190;
    const ww = 30 + t * 130;
    s.add(`<rect x="${f(392 + Math.sin(i * 2.2) * (10 + t * 26) - ww / 2)}" y="${f(yy)}" width="${f(ww)}" height="${f(3 + t * 5)}" rx="${f(2 + t * 2)}" fill="${i % 2 ? "#ffd6a0" : "#ff9a8a"}" opacity="${f(0.55 - t * 0.3)}"/>`);
  }
  // water ripple lines
  s.add(
    `<g fill="none" stroke="#bfe8f0" stroke-linecap="round" opacity="0.35">` +
      `<path d="M-10 612 C 120 604 240 612 350 604" stroke-width="2.8"/>` +
      `<path d="M280 646 C 380 638 480 646 610 636" stroke-width="2.8"/>` +
      `<path d="M20 686 C 140 676 260 686 380 676" stroke-width="3.2"/>` +
      `<path d="M360 724 C 450 714 530 722 610 712" stroke-width="3.2"/>` +
      `<path d="M-10 756 C 120 746 240 756 360 744" stroke-width="3.6"/>` +
      `</g>`,
  );
  // distant reed clumps along the far shore
  s.add(
    `<g stroke="#1c2a48" stroke-linecap="round">` +
      Array.from({ length: 30 }, (_, i) => {
        const rx = 12 + i * 20;
        const rh = 26 + ((i * 17) % 30);
        return `<path d="M${rx} 562 C ${rx + 3} ${562 - rh * 0.5} ${rx - 2} ${562 - rh * 0.8} ${rx + 4} ${562 - rh}" fill="none" stroke-width="2.6"/>`;
      }).join("") +
      `</g>`,
  );

  // tall reeds & cattails framing the left bank
  const reedCols = ["#122e3e", "#1a3e48", "#234e4c"];
  for (let i = 0; i < 18; i++) {
    const bx = 6 + i * 9 + (i % 3) * 4;
    const by = 800 - (i % 4) * 12;
    const hh = 260 + ((i * 53) % 220);
    const lean = -18 + ((i * 37) % 46);
    s.add(cattail(bx, by, hh, lean, reedCols[i % 3], "#3a2a34", i % 3 === 0));
  }
  // right bank reeds
  for (let i = 0; i < 18; i++) {
    const bx = 594 - i * 9 - (i % 3) * 4;
    const by = 800 - (i % 4) * 12;
    const hh = 240 + ((i * 47) % 230);
    const lean = 18 - ((i * 41) % 46);
    s.add(cattail(bx, by, hh, lean, reedCols[(i + 1) % 3], "#3a2a34", i % 3 === 0));
  }
  // reed blades (curved leaves)
  for (const [lx, ly, ll, dir, c] of [
    [40, 720, 150, -1, "#1c4448"], [96, 760, 170, -1, "#163a44"], [140, 800, 140, -1, "#1c4448"],
    [556, 730, 150, 1, "#1c4448"], [512, 770, 160, 1, "#163a44"], [468, 804, 130, 1, "#1c4448"],
  ] as const) {
    s.add(`<path d="M${lx} ${ly} C ${lx + dir * 30} ${ly - ll * 0.45} ${lx + dir * 74} ${ly - ll * 0.8} ${lx + dir * 58} ${ly - ll}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`);
  }

  // LITTLE WOODEN BOAT with lantern drifting in the marsh
  const bx = 286, by = 636;
  s.add(`<ellipse cx="${bx}" cy="${by + 38}" rx="150" ry="26" fill="#081c30" opacity="0.55"/>`);
  // lantern glow reflection first
  s.add(`<ellipse cx="${bx + 84}" cy="${by + 58}" rx="34" ry="56" fill="#ffd67a" opacity="0.45" filter="${s.blur(7)}"/>`);
  const boat = `<g transform="translate(${bx} ${by}) rotate(-3)">` +
    // hull
    `<path d="M-148 -2 C -120 22 -70 34 0 36 C 70 34 124 20 152 -6 C 118 -2 84 2 40 2 L -70 2 C -104 2 -130 0 -148 -2 Z" fill="${s.lin([[0, "#8a5a3a"], [0.5, "#5f3a28"], [1, "#33201c"]])}"/>` +
    `<path d="M-148 -2 C -120 22 -70 34 0 36 C 70 34 124 20 152 -6 C 124 8 80 20 20 24 C -40 28 -104 18 -148 -2 Z" fill="#2f1c1c" opacity="0.55"/>` +
    `<path d="M-148 -2 C -126 -12 -96 -16 -62 -16 L 96 -16 C 122 -14 142 -10 152 -6 C 118 -6 86 -2 40 -2 L -70 -2 C -104 -2 -130 -2 -148 -2 Z" fill="#a06840"/>` +
    `<path d="M-136 -8 C -104 -14 -68 -16 -34 -16 L 80 -16" fill="none" stroke="#e8a86a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
    // planks
    `<path d="M-110 8 C -70 20 -22 26 28 26 M-84 -12 L-82 20 M-40 -14 L-40 28 M8 -14 L8 30 M56 -14 L58 28 M102 -12 L106 22" fill="none" stroke="#281618" stroke-width="2.6" opacity="0.55" stroke-linecap="round"/>` +
    // bench
    `<rect x="-52" y="-22" width="72" height="9" rx="3" fill="#7a4a30"/><path d="M-42 -13 L-42 0 M8 -13 L8 0" stroke="#5a3424" stroke-width="6" stroke-linecap="round"/>` +
    // seated figure in cloak and wide hat (silhouette with rim light)
    `<g transform="translate(-26 -22)">` +
      `<path d="M-26 2 C -28 -28 -16 -52 4 -52 C 24 -52 34 -28 30 2 Z" fill="#3a2c4a"/>` +
      `<path d="M-26 2 C -28 -28 -16 -52 4 -52" fill="none" stroke="#ffb87a" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
      `<circle cx="4" cy="-62" r="17" fill="#e0a888"/>` +
      `<path d="M-14 -68 C -12 -88 22 -90 24 -70 Z" fill="#e8c27a"/>` +
      `<ellipse cx="4" cy="-68" rx="36" ry="8" fill="#f2d28a"/>` +
      `<path d="M-28 -70 C -14 -78 20 -78 36 -70" fill="none" stroke="#fff0b8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
      // arm holding oar
      `<path d="M22 -40 C 44 -36 62 -30 78 -26" fill="none" stroke="#3a2c4a" stroke-width="13" stroke-linecap="round"/>` +
      `<circle cx="80" cy="-26" r="6.4" fill="#e0a888"/>` +
      `<path d="M74 -20 L120 28" stroke="#7a5236" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M116 24 C 132 28 144 40 146 54 C 132 50 118 44 108 36 Z" fill="#8a5a3a"/>` +
      `</g>` +
    // curved lantern pole at the bow
    `<path d="M104 -14 C 116 -52 138 -76 164 -78" fill="none" stroke="#4a2f22" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M104 -14 C 116 -52 138 -76 164 -78" fill="none" stroke="#ffb87a" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M164 -78 L164 -62" stroke="#3a241c" stroke-width="3"/>` +
    // lantern
    `<g transform="translate(164 -38)">` +
      `<path d="M-13 -18 L13 -18 L10 -24 L-10 -24 Z" fill="#6a4526"/>` +
      `<rect x="-11" y="-18" width="22" height="32" rx="6" fill="#fff0b0" filter="${s.glow(5, 2)}"/>` +
      `<rect x="-11" y="-18" width="22" height="32" rx="6" fill="none" stroke="#7a4f2a" stroke-width="3.4"/>` +
      `<path d="M0 -18 L0 14 M-11 -2 L11 -2" stroke="#7a4f2a" stroke-width="2.4" opacity="0.8"/>` +
      `<path d="M-11 14 L11 14 L8 20 L-8 20 Z" fill="#6a4526"/>` +
      `<circle cx="0" cy="-2" r="6.4" fill="#fffbe6"/>` +
      `</g>` +
    `</g>`;
  s.add(s.halo(286 + 164, 636 - 40, 120, "#ffe08a", 0.8, 0.3));
  s.add(boat);
  // ripples around hull & oar
  s.add(
    `<ellipse cx="292" cy="676" rx="156" ry="18" fill="none" stroke="#9ad8e8" stroke-width="3" opacity="0.45"/>` +
      `<ellipse cx="292" cy="684" rx="118" ry="12" fill="none" stroke="#d8f0f8" stroke-width="2.4" opacity="0.35"/>` +
      `<ellipse cx="406" cy="690" rx="34" ry="7" fill="none" stroke="#fff0c8" stroke-width="3" opacity="0.6"/>` +
      `<path d="M170 662 C 220 672 300 676 380 670" fill="none" stroke="#bfe8f0" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`,
  );

  // lily pads & water lily foreground right
  s.add(
    `<g transform="translate(486 742)">` +
      `<ellipse cx="0" cy="6" rx="48" ry="16" fill="#1c5248"/>` +
      `<path d="M0 6 L40 -4 C 28 4 16 10 0 6 Z" fill="#143c42"/>` +
      `<path d="M-40 0 C -24 -10 16 -12 36 -2" fill="none" stroke="#5fa88a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
      `</g>` +
      `<g transform="translate(548 686) scale(0.8)">` +
      `<ellipse cx="0" cy="6" rx="42" ry="14" fill="#22584c"/>` +
      `<path d="M0 6 L-34 -4 C -22 4 -12 10 0 6 Z" fill="#163e44"/>` +
      `</g>` +
      // water lily
      `<g transform="translate(520 722)">` +
      `<ellipse cx="0" cy="8" rx="34" ry="11" fill="#2a6656"/>` +
      [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0 0 C -9 -8 -10 -26 0 -32 C 10 -26 9 -8 0 0 Z" fill="${a % 90 === 0 ? "#fff3e0" : "#ffd6e0"}" transform="rotate(${a})"/>`).join("") +
      `<circle r="8" fill="#ffe08a"/><circle r="3.4" fill="#f2a04a"/>` +
      `</g>`,
  );
  // foreground lily pads left under boat
  s.add(
    `<ellipse cx="86" cy="752" rx="52" ry="15" fill="#1a4c46"/><ellipse cx="150" cy="778" rx="40" ry="12" fill="#164440"/>` +
      `<path d="M40 748 C 62 738 100 738 126 746" fill="none" stroke="#5fa88a" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`,
  );

  // FIREFLIES — dozens of glowing lanterns over the water & reeds
  const flyGlowY = s.rad([[0, "#ffe678", 0.58], [0.32, "#ffe678", 0.25], [1, "#ffe678", 0]]);
  const flyGlowG = s.rad([[0, "#c8ff9a", 0.52], [0.32, "#c8ff9a", 0.22], [1, "#c8ff9a", 0]]);
  const randF = rng(2246);
  let flies = "";
  for (let i = 0; i < 66; i++) {
    const fx = 26 + randF() * 548;
    const fy = 300 + randF() * 440;
    const fr = 1.4 + randF() * 2.4;
    const big = randF() > 0.72;
    const g = randF() > 0.3;
    if (big || randF() > 0.45) flies += `<circle cx="${f(fx)}" cy="${f(fy)}" r="${f(fr * (big ? 5.8 : 4))}" fill="${g ? flyGlowY : flyGlowG}"/>`;
    flies += dot(fx, fy, big ? 2.5 : 1.7, "#fffbd0", 0.98);
    if (big) flies += sparkle(fx, fy, 4.6 + randF() * 2, "#ffe98a", 0.9, randF() * 40);
  }
  s.add(flies);
  // firefly reflections in the water
  const randR = rng(2247);
  let refl = "";
  for (let i = 0; i < 22; i++) {
    const fx = 40 + randR() * 520;
    const fy = 590 + randR() * 170;
    refl += `<ellipse cx="${f(fx)}" cy="${f(fy)}" rx="${f(3 + randR() * 5)}" ry="${f(1.4 + randR())}" fill="#ffe678" opacity="${f(0.25 + randR() * 0.3)}"/>`;
  }
  s.add(refl);
  // foreground dark reed tips bottom corners
  s.add(
    `<path d="M-20 800 L-20 748 C 20 742 54 758 78 786 L 86 800 Z" fill="#0c2434"/>` +
      `<path d="M620 800 L620 752 C 580 746 548 762 524 788 L 514 800 Z" fill="#0c2434"/>` +
      `<path d="M96 800 C 86 752 64 720 36 700 C 60 730 70 762 72 800 Z" fill="#0f2c38"/>` +
      `<path d="M506 800 C 516 752 540 720 568 700 C 544 730 532 762 530 800 Z" fill="#0f2c38"/>`,
  );
  s.add(sparkle(180, 570, 6, "#fff6c0", 0.9), sparkle(420, 606, 6, "#fffbe0", 0.9), sparkle(356, 428, 5, "#fff3b0", 0.85), sparkle(544, 566, 5, "#fff6c0", 0.85));

  s.vignette(0.42, "#080e26");
}

/* ================================================================== */
/* 225 — The Turtle's Island                                           */
/* ================================================================== */

function babyTurtle(x: number, y: number, sc: number, rot: number, flip: number): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(sc * flip)} ${f(sc)})">` +
    // shadow
    `<ellipse cx="0" cy="16" rx="36" ry="7" fill="#0c1a36" opacity="0.4"/>` +
    // flippers
    `<path d="M-22 2 C -38 -6 -48 0 -52 10 C -40 12 -28 8 -18 6 Z" fill="#1f5a62"/>` +
    `<path d="M18 0 C 34 -8 46 -2 50 8 C 38 10 26 6 16 4 Z" fill="#245e66"/>` +
    `<path d="M-18 -4 C -30 -16 -40 -14 -46 -8 C -36 -4 -24 0 -16 0 Z" fill="#2a6a70"/>` +
    `<path d="M22 6 C 32 14 42 18 50 16 C 42 10 32 6 24 4 Z" fill="#1d545e"/>` +
    // shell
    `<path d="M-26 6 C -26 -14 -12 -26 2 -26 C 16 -26 28 -14 28 6 Z" fill="${"url(#__tg)"}" stroke="#0e2c38" stroke-width="2.4"/>` +
    `<path d="M-14 4 C -12 -8 -2 -14 6 -12 M-2 6 C 0 -2 8 -6 14 -4 M10 4 L 18 0" fill="none" stroke="#5fb0a0" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>` +
    // head
    `<circle cx="40" cy="-12" r="14" fill="#2a6a70"/>` +
    `<path d="M34 -22 C 40 -26 48 -22 50 -14" fill="none" stroke="#8fe0d8" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>` +
    `<circle cx="44" cy="-14" r="3.6" fill="#0c1a24"/><circle cx="45.2" cy="-15.4" r="1.3" fill="#fff"/>` +
    // tiny tail
    `<path d="M-26 4 L-36 6 L-27 9 Z" fill="#1f5a62"/>` +
    `</g>`
  );
}

export function card225(s: Scene): void {
  const sky = s.lin([
    [0, "#08143a"],
    [0.28, "#12285a"],
    [0.58, "#1f4478"],
    [0.82, "#356696"],
    [1, "#6a9ab8"],
  ]);
  s.add(`<rect width="600" height="420" fill="${sky}"/>`);
  // stars
  s.add(starfield(2251, 74, [10, 10, 590, 340], ["#ffffff", "#dfeaff", "#fff0c8"], { rMax: 2, sparkle: 0.28, sparkleR: 5.4, oMin: 0.35, oMax: 0.95 }));
  // Milky Way hint
  s.add(`<path d="M-40 280 C 120 180 300 80 640 -40 L 640 40 C 380 130 180 250 -40 350 Z" fill="#a8c8ff" opacity="0.08" filter="${s.blur(14)}"/>`);

  // big moon
  s.add(s.halo(438, 132, 240, "#cfe4ff", 0.55, 0.32));
  s.add(s.halo(438, 132, 130, "#eaf4ff", 0.7, 0.34));
  s.add(`<circle cx="438" cy="132" r="60" fill="${s.radAt([[0, "#ffffff"], [0.62, "#e8f2ff"], [1, "#a8c4e4"]], 420, 112, 86)}" filter="${s.glow(8, 2)}"/>`);
  s.add(`<circle cx="418" cy="118" r="11" fill="#b4cfe8" opacity="0.5"/><circle cx="456" cy="148" r="9" fill="#b4cfe8" opacity="0.45"/><circle cx="442" cy="100" r="6" fill="#b4cfe8" opacity="0.42"/><circle cx="410" cy="154" r="7" fill="#b4cfe8" opacity="0.42"/>`);
  // clouds around moon
  s.add(
    `<g opacity="0.55" filter="${s.blur(2)}"><ellipse cx="360" cy="170" rx="100" ry="13" fill="#5f88b0"/><ellipse cx="514" cy="110" rx="86" ry="10" fill="#6f98bc"/><ellipse cx="250" cy="228" rx="90" ry="11" fill="#3f6894"/></g>`,
  );

  // distant island with palms on the horizon
  s.add(ridge([[384, 420], [420, 394], [474, 380], [540, 386], [600, 372], [600, 420]], "#14304c", 430));
  // palm trees silhouette on island
  s.add(
    palmSil(470, 394, 62, -20, "#0f2a42", 4.2),
    palmSil(514, 388, 78, 14, "#0f2a42", 4.8),
    palmSil(556, 390, 58, -12, "#0f2a42", 4.2),
  );

  // ocean
  const sea = s.linAt([[0, "#8ab4d4"], [0.14, "#3f6f9c"], [0.42, "#1c4674"], [0.78, "#102e56"], [1, "#0a2044"]], 0, 400, 0, 620);
  s.add(`<rect y="402" width="600" height="240" fill="${sea}"/>`);
  // moon path on the water
  for (let i = 0; i < 22; i++) {
    const t = i / 21;
    const yy = 414 + t * 186;
    const ww = 12 + t * 88;
    const xx = 438 + Math.sin(i * 2.4) * (4 + t * 22);
    s.add(`<rect x="${f(xx - ww / 2)}" y="${f(yy)}" width="${f(ww)}" height="${f(2.4 + t * 4.4)}" rx="${f(1.5 + t * 2)}" fill="${i % 3 === 0 ? "#ffffff" : "#cfe6ff"}" opacity="${f(0.85 - t * 0.3)}"/>`);
  }
  // waves
  s.add(waveBand(436, 6, 150, "#4f86b4", 0.4, 640, { opacity: 0.85 }));
  s.add(waveBand(478, 9, 180, "#2f6494", 2.2, 640, { opacity: 0.9 }));
  s.add(waveBand(524, 12, 160, "#1c4c7c", 4.0, 660, { opacity: 0.92 }));
  s.add(waveBand(568, 14, 200, "#163f6c", 1.2, 680));
  // wave highlights
  s.add(
    `<g fill="none" stroke-linecap="round" opacity="0.55">` +
      `<path d="M40 458 C 96 450 150 454 196 462" stroke="#bfe0f8" stroke-width="3"/>` +
      `<path d="M300 500 C 360 490 420 496 470 508" stroke="#dff0ff" stroke-width="3.2"/>` +
      `<path d="M60 546 C 130 536 200 542 260 554" stroke="#9fd0f0" stroke-width="3.6"/>` +
      `<path d="M330 576 C 396 566 466 574 526 586" stroke="#ffe9b8" stroke-width="4" opacity="0.8"/>` +
      `</g>`,
  );

  // moonlit beach
  const sand = s.linAt([[0, "#e8d8c0"], [0.3, "#c4b0a0"], [0.7, "#8f7f86"], [1, "#5a5470"]], 0, 560, 0, 800);
  s.add(`<path d="M-20 594 C 90 574 200 578 300 588 C 400 598 500 590 620 572 L620 800 L-20 800 Z" fill="${sand}"/>`);
  // wet sand sheen & foam shoreline
  s.add(
    `<path d="M-20 594 C 90 574 200 578 300 588 C 400 598 500 590 620 572" fill="none" stroke="#dff4ff" stroke-width="14" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M-20 588 C 90 568 200 572 300 582 C 400 592 500 584 620 566" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.75"/>` +
      `<path d="M-20 606 C 100 586 210 600 320 604 C 430 608 530 596 620 584" fill="none" stroke="#a8c8e0" stroke-width="4" stroke-linecap="round" opacity="0.42"/>`,
  );
  // moonlit patch on sand
  s.add(ellipse(360, 690, 190, 70, "#fff0d0", 'opacity="0.22" filter="' + s.blur(16) + '"'));
  // sand ripple lines
  s.add(
    `<g fill="none" stroke="#6f6a86" stroke-linecap="round" opacity="0.35">` +
      `<path d="M30 646 C 90 638 150 642 200 650" stroke-width="3"/>` +
      `<path d="M210 700 C 260 692 320 696 370 704" stroke-width="3"/>` +
      `<path d="M60 744 C 130 734 200 740 260 750" stroke-width="3.4"/>` +
      `<path d="M420 756 C 470 748 530 752 580 760" stroke-width="3.4"/>` +
      `</g>`,
  );

  // GIANT SEA TURTLE resting on the sand (right-center), watching hatchlings
  s.add(ellipse(436, 716, 152, 26, "#2a2a48", 'opacity="0.45"'));
  const tGrad = s.lin([[0, "#2f7a72"], [0.45, "#1f5c62"], [1, "#123a4c"]]);
  const turtle = `<g transform="translate(430 660)">` +
    // far flippers
    `<path d="M-54 16 C -84 8 -118 14 -142 34 C -118 44 -84 42 -56 34 Z" fill="#174a56"/>` +
    `<path d="M86 24 C 106 34 126 40 142 38 C 130 26 110 16 92 12 Z" fill="#174a56"/>` +
    // rear flipper
    `<path d="M88 16 C 114 16 134 26 144 42 C 122 46 98 40 82 30 Z" fill="#1b545e"/>` +
    // shell dome
    `<path d="M-104 26 C -110 -32 -64 -82 4 -84 C 74 -84 122 -36 116 26 Z" fill="${tGrad}"/>` +
    // shell rim
    `<path d="M-108 26 C -60 42 62 42 118 26 C 100 44 52 52 4 52 C -48 52 -92 42 -108 26 Z" fill="#1a4a56"/>` +
    // scutes
    `<g fill="none" stroke="#6fc0a8" stroke-width="4" stroke-linejoin="round" opacity="0.62">` +
      `<path d="M-22 -60 L 20 -62 L 44 -34 L 22 -4 L -24 -4 L -46 -34 Z"/>` +
      `<path d="M-74 -36 L -42 -58 L -46 -34 L -66 -8 Z"/>` +
      `<path d="M60 -54 L 96 -36 L 82 -8 L 46 -32 Z"/>` +
      `<path d="M-88 -8 L -66 -8 L -46 14 L -88 14 Z"/>` +
      `<path d="M84 -8 L 106 -10 L 110 14 L 66 14 Z"/>` +
      `<path d="M-24 22 L 22 22 L 44 6 L 22 -4 L -24 -4 L -44 6 Z"/>` +
      `</g>` +
    // scute highlights
    `<path d="M-12 -52 L 14 -54 L 28 -38" fill="none" stroke="#bfeade" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M-2 8 L 16 10" fill="none" stroke="#8fd8c4" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
    // front flipper near side, sweeping forward
    `<path d="M-72 30 C -104 40 -138 60 -156 82 C -128 86 -92 72 -62 52 Z" fill="#256a70"/>` +
    `<path d="M-72 32 C -100 42 -130 58 -148 76" fill="none" stroke="#7fd0c0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    // neck & head raised, facing left toward hatchlings
    `<path d="M-84 18 C -108 6 -124 -10 -134 -28 L -104 -42 C -92 -22 -76 -8 -58 2 Z" fill="#2a706e"/>` +
    `<path d="M-132 -42 C -144 -58 -166 -62 -182 -52 C -196 -42 -198 -24 -188 -14 C -178 -4 -158 -4 -144 -14 C -134 -22 -128 -32 -132 -42 Z" fill="#2f7a74"/>` +
    // pale lower jaw
    `<path d="M-190 -22 C -180 -10 -160 -8 -144 -18 C -156 -16 -174 -18 -186 -28 Z" fill="#c8e6d2" opacity="0.85"/>` +
    // eye (gentle)
    `<circle cx="-170" cy="-38" r="5.6" fill="#0c1a26"/><circle cx="-168.4" cy="-39.8" r="2" fill="#fff"/>` +
    `<path d="M-180 -46 C -172 -50 -162 -48 -156 -42" fill="none" stroke="#8fd8c8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
    // smile
    `<path d="M-190 -20 C -180 -14 -166 -14 -156 -20" fill="none" stroke="#123844" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="-186" cy="-32" r="2.4" fill="#123844"/>` +
    // neck scales
    `<path d="M-122 -22 C -112 -14 -102 -8 -92 -2 M-112 -34 C -102 -24 -92 -16 -82 -10" fill="none" stroke="#7fd0c0" stroke-width="3" stroke-linecap="round" opacity="0.5"/>` +
    // moon rim light on shell & head
    `<path d="M-98 6 C -96 -36 -58 -78 4 -82 C 66 -84 108 -48 112 -4" fill="none" stroke="#dff4ff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M-162 -58 C -150 -62 -140 -56 -134 -46" fill="none" stroke="#dff4ff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
    `</g>`;
  s.add(turtle);

  // tracks in the sand from nest to sea
  s.add(
    `<g fill="none" stroke="#6f6a86" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2 10" opacity="0.5">` +
      `<path d="M116 712 C 128 676 152 636 186 606"/>` +
      `<path d="M150 730 C 166 692 194 650 232 616"/>` +
      `<path d="M196 756 C 214 714 250 664 286 626"/>` +
      `<path d="M250 780 C 270 738 310 686 350 640"/>` +
      `</g>`,
  );
  // HATCHLINGS racing to the moonlit waves
  const tGradDef = `<radialGradient id="__tg" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stop-color="#3f8a88"/><stop offset="0.6" stop-color="#235e68"/><stop offset="1" stop-color="#143c4c"/></radialGradient>`;
  s.defs.push(tGradDef);
  s.add(babyTurtle(112, 700, 1.0, -16, 1));
  s.add(babyTurtle(166, 728, 0.94, -12, 1));
  s.add(babyTurtle(214, 758, 1.02, -8, 1));
  s.add(babyTurtle(290, 772, 0.9, -6, 1));
  s.add(babyTurtle(320, 700, 0.84, -18, 1));
  s.add(babyTurtle(84, 650, 0.8, -22, 1));
  // tiny hatchling just reaching the foam
  s.add(babyTurtle(230, 622, 0.72, -24, 1));

  // foreground beach grass & shells bottom-left
  s.add(
    grassTuft(44, 772, 44, "#2c4458"),
    grassTuft(84, 794, 48, "#243a50"),
    grassTuft(24, 800, 40, "#1c3048"),
    `<g transform="translate(520 772) rotate(-12)"><path d="M0 0 C 12 -18 30 -22 44 -10 C 30 -2 14 4 0 0 Z" fill="#f2d8c8"/><path d="M4 -2 C 16 -12 28 -14 38 -10" fill="none" stroke="#c9a088" stroke-width="2.4" opacity="0.7"/><path d="M8 -4 L10 2 M16 -8 L16 0 M24 -10 L24 -4" stroke="#c9a088" stroke-width="2" opacity="0.6"/></g>` +
      `<g transform="translate(74 760)"><path d="M0 -14 L4 -4 L14 -4 L6 2 L9 12 L0 6 L-9 12 L-6 2 L-14 -4 L-4 -4 Z" fill="#ffcf8a"/><circle r="3" fill="#f2a45a"/></g>`,
  );
  // waves lapping the shore
  s.add(
    `<g fill="#ffffff" opacity="0.85"><circle cx="70" cy="586" r="6"/><circle cx="46" cy="592" r="4.4"/><circle cx="286" cy="590" r="7"/><circle cx="310" cy="594" r="4.4"/><circle cx="520" cy="580" r="6"/><circle cx="552" cy="574" r="4"/></g>`,
  );
  // moon & star sparkles
  s.add(sparkle(300, 398, 6, "#ffffff", 0.9), sparkle(520, 462, 6, "#fff6d8", 0.85), sparkle(156, 540, 5, "#dfeeff", 0.85), sparkle(360, 620, 6, "#fff3d0", 0.85));
  s.add(dust(2256, 26, [40, 560], [560, 650], 30, ["#ffffff", "#dfeeff", "#fff0c8"], { rMax: 2.6, sparkle: 0.44, oMin: 0.35, oMax: 0.9 }));

  s.vignette(0.42, "#060e26");
}

/* ================================================================== */
/* 226 — The Eagle's Nest                                              */
/* ================================================================== */

export function card226(s: Scene): void {
  const sky = s.lin([
    [0, "#2a2a66"],
    [0.22, "#5a3a82"],
    [0.44, "#a84a7c"],
    [0.62, "#e86a68"],
    [0.78, "#ffa45a"],
    [0.9, "#ffd47a"],
    [1, "#fff0b8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);

  // rising sun behind the eagle & canyon rim
  s.add(s.halo(292, 448, 320, "#ffcf6b", 0.85, 0.3));
  s.add(s.halo(292, 448, 190, "#fff0b0", 0.9, 0.34));
  for (let i = 0; i < 13; i++) {
    const a = Math.PI + (i / 12) * Math.PI;
    const a1 = a - 0.045, a2 = a + 0.045;
    s.add(
      poly(
        [[292 + Math.cos(a1) * 110, 452 + Math.sin(a1) * 110], [292 + Math.cos(a) * 460, 452 + Math.sin(a) * 460], [292 + Math.cos(a2) * 110, 452 + Math.sin(a2) * 110]],
        s.linAt([[0, "#fff6c8", 0.55], [1, "#ffd67e", 0]], 292, 452, 292 + Math.cos(a) * 460, 452 + Math.sin(a) * 460),
      ),
    );
  }
  s.add(`<circle cx="292" cy="448" r="112" fill="${s.radAt([[0, "#fffbe8"], [0.5, "#ffe890"], [1, "#ffb04e"]], 292, 436, 120)}"/>`);
  s.add(`<circle cx="292" cy="448" r="112" fill="none" stroke="#fff8dc" stroke-width="4" opacity="0.55"/>`);

  // dawn clouds
  const cloudA = s.linAt([[0, "#ffd0a0"], [0.5, "#f07878"], [1, "#7a3a78"]], 0, 0, 600, 0);
  s.add(
    cloud(110, 208, 180, cloudA, 0.9) + cloud(500, 160, 170, cloudA, 0.85) + cloud(392, 262, 140, "#ffb47a", 0.8) + cloud(78, 314, 120, "#ff9a80", 0.72),
  );
  s.add(
    `<g fill="none" stroke="#fff2cc" stroke-linecap="round" opacity="0.6"><path d="M30 198 C 70 180 130 180 168 198" stroke-width="3.4"/><path d="M420 150 C 460 132 526 134 566 152" stroke-width="3.4"/><path d="M326 252 C 356 238 404 240 432 254" stroke-width="3"/></g>`,
  );
  // distant birds
  s.add(gull(158, 130, 0.7, "#4a2a5a", 0.65, 3), gull(198, 104, 0.5, "#4a2a5a", 0.55, 3), gull(512, 236, 0.6, "#4a2a5a", 0.6, 3), gull(548, 208, 0.45, "#4a2a5a", 0.5, 3));

  // layered canyon mesas
  s.add(ridge([[0, 492], [70, 462], [140, 478], [210, 486], [300, 482], [390, 486], [470, 474], [540, 460], [600, 484]], "#b85a68", 820, { opacity: 0.8 }));
  s.add(ridge([[0, 532], [80, 504], [150, 520], [240, 526], [320, 518], [410, 528], [500, 506], [560, 520], [600, 508]], s.lin([[0, "#9a4a58"], [1, "#c9645a"]]), 820, { opacity: 0.9 }));
  // mesa strata lines
  s.add(
    `<g fill="none" stroke-linecap="round"><path d="M20 512 C 70 506 120 516 170 512" stroke="#6e3048" stroke-width="4" opacity="0.45"/><path d="M430 504 C 480 494 530 498 580 490" stroke="#6e3048" stroke-width="4" opacity="0.45"/><path d="M250 540 C 300 532 350 538 400 534" stroke="#ffd08a" stroke-width="3" opacity="0.45"/></g>`,
  );
  // winding river glint in the canyon
  s.add(
    `<path d="M268 566 C 300 572 286 586 322 594 C 356 602 330 618 366 630" fill="none" stroke="#fff0b8" stroke-width="12" stroke-linecap="round" opacity="0.65"/>` +
      `<path d="M268 566 C 300 572 286 586 322 594 C 356 602 330 618 366 630" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
  );
  s.add(ridge([[0, 582], [100, 556], [200, 576], [300, 590], [400, 570], [500, 584], [600, 560]], s.lin([[0, "#6e3a52"], [1, "#4a2a48"]]), 820, { opacity: 0.95 }));
  // low haze in canyon
  s.add(`<rect x="0" y="500" width="600" height="120" fill="${s.lin([[0, "#ffcf8a", 0], [0.5, "#ffcf8a", 0.2], [1, "#ffcf8a", 0]])}"/>`);

  // foreground cliff rim (right & bottom) with eagle's nest
  const rockG = s.linAt([[0, "#c47a4a"], [0.35, "#8f4a36"], [0.7, "#5a2c30"], [1, "#2f1826"]], 180, 520, 600, 800);
  s.add(
    `<path d="M600 520 L520 536 L450 528 L392 548 L338 560 L300 592 L240 604 L200 640 L152 662 L122 702 L60 730 L-20 764 L-20 820 L600 820 Z" fill="${rockG}"/>`,
  );
  // rim light on cliff edge
  s.add(
    `<path d="M600 520 L520 536 L450 528 L392 548 L338 560 L300 592 L240 604 L200 640 L152 662 L122 702 L60 730 L-20 764" fill="none" stroke="#ffd08a" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`,
  );
  // cliff strata & cracks
  s.add(
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M40 782 C 130 742 230 730 330 696 C 420 666 510 658 600 640" stroke="#2a1424" stroke-width="9" opacity="0.4"/>` +
      `<path d="M120 702 C 210 672 300 656 400 628 C 470 608 540 604 600 590" stroke="#f29a6a" stroke-width="5" opacity="0.3"/>` +
      `<path d="M230 742 L262 676 L250 612 M360 716 L392 652 L378 588 M470 690 L492 616 L474 566 M150 800 L182 738" stroke="#2a1424" stroke-width="5" opacity="0.35"/>` +
      `<path d="M60 764 C 120 738 180 724 240 706" stroke="#ffb87a" stroke-width="4" opacity="0.3"/>` +
      `</g>`,
  );
  // cliffside shrubs & grass tufts
  s.add(
    foliageCluster(146, 664, 26, ["#3f5a48", "#4f6e52", "#2f4a42"], 2262, 8) +
      foliageCluster(544, 548, 28, ["#3f5a48", "#4f6e52", "#2f4a42"], 2263, 8) +
      foliageCluster(86, 748, 30, ["#2f4a42", "#3f5a48", "#5a7a58"], 2264, 9),
  );
  s.add(grassTuft(190, 650, 28, "#4f6a4c"), grassTuft(62, 740, 32, "#3f5a48"), grassTuft(560, 540, 26, "#4f6a4c"));

  // EAGLE'S NEST — big woven twig bowl on the rim
  s.add(ellipse(372, 558, 108, 18, "#2a1424", 'opacity="0.45"'));
  s.add(
    `<g>` +
      // back twig rim
      `<path d="M286 528 C 306 506 436 502 464 528 C 456 540 434 546 376 548 C 322 548 298 542 286 528 Z" fill="#4a3024"/>` +
      // eggs/eaglet peeking? little fluffy eaglet
      `<g transform="translate(342 520)">` +
      `<path d="M-24 14 C -26 -4 -16 -18 0 -18 C 16 -18 26 -4 24 14 Z" fill="#d4c4ac"/>` +
      `<circle cx="0" cy="-26" r="20" fill="#e4d6c0"/>` +
      `<path d="M-18 -34 C -24 -42 -16 -48 -8 -42 M18 -34 C 24 -42 16 -48 8 -42" fill="none" stroke="#b8a88e" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="-7" cy="-28" r="4" fill="#221a1a"/><circle cx="9" cy="-28" r="4" fill="#221a1a"/>` +
      `<circle cx="-8" cy="-29.4" r="1.2" fill="#fff"/><circle cx="8" cy="-29.4" r="1.2" fill="#fff"/>` +
      `<path d="M-6 -21 L0 -14 L7 -21 Z" fill="#f2b04a"/>` +
      `<path d="M-16 -16 C -8 -8 8 -8 16 -16" fill="none" stroke="#b8a88e" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M-12 6 C -4 12 8 12 16 4" fill="none" stroke="#a89478" stroke-width="3" stroke-linecap="round"/>` +
      `</g>` +
      // nest body — layered twigs
      `<path d="M268 532 C 276 584 320 606 376 606 C 432 606 476 584 484 532 C 460 554 424 562 376 562 C 328 562 292 554 268 532 Z" fill="${s.lin([[0, "#8a5a3a"], [0.5, "#5a3828"], [1, "#33201e"]])}"/>` +
      `<g fill="none" stroke-linecap="round">` +
      `<path d="M272 544 C 320 574 432 574 480 544" stroke="#c98a54" stroke-width="5" opacity="0.65"/>` +
      `<path d="M282 558 C 326 588 428 588 472 558" stroke="#3a241e" stroke-width="5" opacity="0.65"/>` +
      `<path d="M294 574 C 334 600 420 600 458 574" stroke="#a86a40" stroke-width="5" opacity="0.6"/>` +
      `<path d="M300 590 C 344 612 410 612 452 590" stroke="#3a241e" stroke-width="5" opacity="0.6"/>` +
      `<path d="M262 536 L296 552 M280 524 L326 546 M322 520 L352 548 M430 522 L406 548 M470 532 L440 552 M486 548 L452 566 M256 552 L300 574" stroke="#d99a62" stroke-width="4" opacity="0.7"/>` +
      `<path d="M272 560 L252 574 M300 582 L282 596 M446 584 L468 598 M468 568 L492 580 M318 600 L306 616 M424 602 L440 618" stroke="#8a5a3a" stroke-width="4.4" opacity="0.8"/>` +
      `</g>` +
      // rim highlight from sunrise
      `<path d="M286 528 C 306 506 436 502 464 528" fill="none" stroke="#ffd08a" stroke-width="4.4" stroke-linecap="round" opacity="0.75"/>` +
      `</g>`,
  );

  // GOLDEN EAGLE — perched on the nest, wings spread against the sunrise
  // backlight halo behind eagle
  s.add(s.halo(378, 428, 190, "#fff0b0", 0.55, 0.34));
  const eBody = s.linAt([[0, "#8a5a34"], [0.4, "#5a3824"], [1, "#2c1a16"]], 330, 330, 430, 520);
  const eGold = s.linAt([[0, "#ffe08a"], [0.4, "#e8a84a"], [1, "#b06a2a"]], 300, 340, 450, 440);
  const eDark = s.linAt([[0, "#6e4428"], [1, "#301c16"]], 250, 340, 420, 500);
  const eHead = s.linAt([[0, "#f2c46a"], [0.45, "#cf923e"], [1, "#8a5626"]], 350, 350, 420, 410);
  const eagle = `<g transform="translate(378 452)">` +
    // tail feathers fanning below
    `<path d="M-20 34 L-46 96 L-28 104 L-10 44 Z" fill="#3a241c"/>` +
    `<path d="M-4 38 L-12 108 L6 110 L10 40 Z" fill="#4a2e20"/>` +
    `<path d="M14 38 L26 106 L42 100 L24 34 Z" fill="#3a241c"/>` +
    `<path d="M-42 98 L-30 102 M-10 104 L4 106 M30 102 L40 98" stroke="#e8b46a" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
    // LEFT WING (viewer's left) raised and spread
    `<g>` +
      `<path d="M-34 -36 C -92 -84 -156 -108 -220 -112 C -196 -84 -176 -62 -160 -46 C -184 -52 -206 -52 -226 -46 C -202 -28 -178 -18 -156 -12 C -178 -8 -198 0 -214 10 C -182 16 -152 16 -124 12 C -138 22 -150 34 -158 48 C -126 42 -92 30 -60 10 Z" fill="${eDark}"/>` +
      // golden covert layer
      `<path d="M-38 -34 C -92 -76 -144 -98 -196 -104 C -164 -82 -132 -62 -104 -44 C -122 -44 -140 -40 -154 -34 C -126 -24 -96 -18 -68 -16 Z" fill="${eGold}" opacity="0.85"/>` +
      // feather structure
      `<g fill="none" stroke="#2c1a16" stroke-width="3" stroke-linecap="round" opacity="0.5">` +
      `<path d="M-56 -44 C -84 -66 -114 -84 -146 -96"/><path d="M-72 -40 C -102 -60 -134 -74 -166 -84"/><path d="M-88 -30 C -118 -44 -148 -52 -178 -58"/><path d="M-100 -16 C -128 -24 -158 -28 -186 -30"/><path d="M-108 0 C -134 -2 -162 -2 -188 2"/>` +
      `</g>` +
      // primary fingertip highlights
      `<g fill="none" stroke="#ffd88a" stroke-width="3.4" stroke-linecap="round" opacity="0.7">` +
      `<path d="M-122 -94 C -152 -104 -182 -110 -206 -112"/><path d="M-102 -60 C -124 -52 -150 -48 -180 -48"/><path d="M-94 -22 C -116 -14 -144 -8 -176 -6"/><path d="M-78 4 C -98 16 -124 26 -150 34"/>` +
      `</g>` +
      `</g>` +
    // RIGHT WING raised and spread
    `<g>` +
      `<path d="M34 -36 C 96 -90 166 -116 236 -116 C 210 -86 188 -64 170 -46 C 196 -52 220 -50 242 -42 C 214 -26 188 -16 164 -10 C 188 -6 210 2 228 14 C 194 20 160 18 130 12 C 146 24 160 38 170 54 C 134 46 98 32 64 10 Z" fill="${eDark}"/>` +
      `<path d="M38 -34 C 96 -82 154 -104 210 -108 C 176 -84 142 -62 112 -44 C 132 -44 150 -40 166 -34 C 136 -22 104 -16 74 -14 Z" fill="${eGold}" opacity="0.85"/>` +
      `<g fill="none" stroke="#2c1a16" stroke-width="3" stroke-linecap="round" opacity="0.5">` +
      `<path d="M58 -46 C 88 -68 120 -88 154 -100"/><path d="M76 -42 C 108 -62 142 -78 178 -88"/><path d="M92 -30 C 124 -44 156 -54 190 -60"/><path d="M104 -16 C 134 -24 166 -28 198 -30"/><path d="M112 0 C 140 -2 170 -2 200 2"/>` +
      `</g>` +
      `<g fill="none" stroke="#ffd88a" stroke-width="3.4" stroke-linecap="round" opacity="0.7">` +
      `<path d="M130 -100 C 162 -110 196 -114 222 -116"/><path d="M110 -60 C 132 -52 160 -46 194 -44"/><path d="M100 -22 C 124 -14 154 -6 190 -4"/><path d="M82 4 C 104 18 132 28 160 38"/>` +
      `</g>` +
      `</g>` +
    // body
    `<path d="M-46 -40 C -56 4 -40 40 0 48 C 40 40 56 4 46 -40 C 34 -64 8 -72 -8 -68 C -26 -64 -40 -56 -46 -40 Z" fill="${eBody}"/>` +
    // golden breast / nape feathers
    `<path d="M-34 -30 C -26 -6 -10 10 0 14 C 10 10 26 -6 34 -30 C 22 -50 8 -58 -4 -56 C -18 -54 -28 -44 -34 -30 Z" fill="${eGold}" opacity="0.8"/>` +
    // chest feather texture
    `<g fill="none" stroke="#7a4a26" stroke-width="2.8" stroke-linecap="round" opacity="0.55">` +
      `<path d="M-18 0 C -12 8 -4 12 2 12 M18 0 C 12 8 4 12 -2 12 M-12 20 C -6 26 2 28 8 24 M14 18 C 8 26 2 28 -4 26"/>` +
      `<path d="M-26 -22 C -20 -12 -12 -6 -4 -4 M26 -22 C 20 -12 12 -6 4 -4"/>` +
      `</g>` +
    // legs & talons gripping nest rim
    `<path d="M-20 40 L-24 62 M20 40 L24 62" stroke="#e8b84a" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M-36 62 C -24 58 -12 60 -4 66 M-36 62 L-42 74 M-30 74 C -22 68 -12 68 -6 74 M-20 62 L-22 78" fill="none" stroke="#f2c452" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M34 62 C 22 58 10 60 2 66 M34 62 L42 74 M28 74 C 20 68 10 68 4 74 M18 62 L22 78" fill="none" stroke="#f2c452" stroke-width="6" stroke-linecap="round"/>` +
    // head (turned slightly left) — golden nape, fierce brow, hooked beak
    `<circle cx="-4" cy="-86" r="34" fill="${eHead}"/>` +
    `<path d="M-6 -116 C 8 -114 22 -104 28 -88 C 16 -98 2 -104 -12 -106 Z" fill="#7a4a24" opacity="0.55"/>` +
    `<path d="M-28 -96 C -20 -110 0 -116 16 -110 C 6 -106 -8 -102 -18 -92 Z" fill="#ffe6a0" opacity="0.75"/>` +
    // ruff feathers around neck
    `<path d="M-32 -70 L-44 -56 L-28 -60 Z M4 -58 L14 -44 L18 -62 Z M24 -66 L40 -54 L30 -70 Z" fill="#e8b45a"/>` +
    // brow & eye
    `<path d="M-30 -96 C -20 -102 -6 -102 4 -94" fill="none" stroke="#4a2a16" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M-38 -86 C -30 -78 -18 -78 -10 -84" fill="none" stroke="#4a2a16" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
    `<circle cx="-22" cy="-88" r="7" fill="#f2c452"/><circle cx="-22" cy="-88" r="4.4" fill="#1a1210"/><circle cx="-23.6" cy="-89.6" r="1.6" fill="#fff"/>` +
    // hooked beak
    `<path d="M-36 -86 C -54 -82 -66 -72 -68 -58 C -62 -62 -56 -64 -50 -62 C -56 -54 -56 -46 -50 -40 C -42 -50 -32 -58 -26 -70 Z" fill="#f2b23a"/>` +
    `<path d="M-36 -86 C -54 -82 -66 -72 -68 -58 C -62 -62 -56 -64 -50 -62" fill="none" stroke="#ffe08a" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>` +
    `<path d="M-62 -64 C -56 -58 -50 -56 -44 -58" fill="none" stroke="#7a4a16" stroke-width="3" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M-68 -58 C -62 -62 -56 -64 -50 -62" fill="none" stroke="#8a4a16" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>` +
    // backlight rim on head & wings
    `<path d="M-34 -100 C -26 -116 -6 -122 14 -116 C 34 -108 46 -90 46 -70" fill="none" stroke="#fff3c4" stroke-width="5" stroke-linecap="round" opacity="0.8"/>` +
    `<path d="M-40 -48 C -100 -88 -160 -108 -214 -112" fill="none" stroke="#fff3c4" stroke-width="4.4" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M42 -46 C 100 -88 164 -112 228 -116" fill="none" stroke="#fff3c4" stroke-width="4.4" stroke-linecap="round" opacity="0.65"/>` +
    `</g>`;
  s.add(eagle);

  // glowing dust in sunrise & foreground grass
  s.add(
    grassTuft(508, 584, 30, "#5a3a34"),
    grassTuft(578, 550, 30, "#6a4438"),
    grassTuft(290, 616, 28, "#5a3a34"),
    grassTuft(84, 782, 36, "#1f2230"),
    grassTuft(150, 764, 30, "#232838"),
  );
  // foreground rock silhouette bottom-left
  s.add(`<path d="M-20 820 L-20 786 C 26 768 70 778 100 800 C 106 806 110 812 112 820 Z" fill="#1c1222"/>`);
  s.add(dust(2266, 44, [200, 380], [520, 620], 56, ["#ffe9a8", "#fff3c4", "#ffd080"], { rMax: 3, sparkle: 0.46, oMin: 0.4, oMax: 0.92 }));
  s.add(sparkle(306, 344, 8, "#fff3c4", 0.95), sparkle(462, 340, 7, "#ffe9a8", 0.9), sparkle(234, 412, 6, "#fffbe6", 0.9), sparkle(508, 412, 6, "#fff3c4", 0.85), sparkle(318, 498, 7, "#fff8dc", 0.92), sparkle(398, 536, 6, "#ffe9a8", 0.85));

  s.vignette(0.36, "#1a0c2a");
}


/* ================================================================== */
/* 227 — The Rainforest River                                          */
/* ================================================================== */

function macaw(x: number, y: number, sc: number, rot: number, flip = 1, perched = false): string {
  let wings = "";
  if (perched) {
    wings =
      `<path d="M-14 -14 C -34 0 -42 28 -38 56 C -24 48 -10 30 -2 10 Z" fill="#c9282e"/>` +
      `<path d="M-30 30 C -36 40 -38 48 -36 54 C -28 50 -20 44 -14 36 Z" fill="#1f6fa8"/>` +
      `<path d="M-22 18 C -28 26 -32 34 -34 42 C -24 38 -14 32 -8 24 Z" fill="#ffd43a"/>` +
      `<path d="M-6 -18 C 2 -6 2 12 -6 26" fill="none" stroke="#8f1a20" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`;
  } else {
    wings =
      // far wing up
      `<path d="M-10 -8 C -22 -44 -54 -68 -90 -74 C -74 -52 -48 -26 -18 2 Z" fill="#1f6fa8"/>` +
      `<path d="M-12 -8 C -24 -36 -46 -56 -72 -66 C -56 -48 -36 -26 -16 0 Z" fill="#ffd43a"/>` +
      `<path d="M-12 -8 C -22 -28 -36 -44 -54 -56 C -42 -40 -28 -22 -14 -2 Z" fill="#e0322e"/>` +
      // near wing sweeping down/back
      `<path d="M4 -6 C 28 -34 62 -44 96 -38 C 78 -20 50 -2 20 14 Z" fill="#1f6fa8"/>` +
      `<path d="M4 -6 C 24 -26 50 -36 76 -36 C 60 -22 40 -8 18 10 Z" fill="#ffd43a"/>` +
      `<path d="M2 -6 C 16 -20 34 -28 54 -32 C 42 -20 26 -8 12 6 Z" fill="#e0322e"/>` +
      `<path d="M-10 -8 C -26 -30 -50 -46 -76 -56" fill="none" stroke="#bfe8ff" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M10 -4 C 34 -22 62 -30 88 -32" fill="none" stroke="#bfe8ff" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>`;
  }
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc * flip)} ${f(sc)})">` +
    // long tail feathers
    `<path d="M-24 8 C -58 26 -92 52 -118 86 C -98 82 -74 70 -52 54 C -62 70 -68 86 -70 102 C -54 86 -36 64 -22 40 C -24 58 -22 74 -16 88 C -8 68 -4 44 -6 22 Z" fill="#d92f2e"/>` +
    `<path d="M-38 34 C -60 54 -82 76 -98 100 C -82 92 -62 76 -44 58 Z" fill="#1f6fa8"/>` +
    `<path d="M-22 40 C -20 58 -18 74 -14 86 C -8 68 -4 46 -6 26 Z" fill="#1f6fa8" opacity="0.75"/>` +
    `<path d="M-28 14 C -56 32 -82 54 -104 80" fill="none" stroke="#ff8a6a" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
    wings +
    // body
    `<path d="M-34 8 C -26 -14 0 -22 26 -16 C 40 -12 48 0 44 12 C 34 28 6 36 -18 30 C -30 26 -38 18 -34 8 Z" fill="${"url(#__mac)"}"/>` +
    `<path d="M-18 24 C 4 30 26 24 40 10 C 30 30 4 38 -18 32 Z" fill="#ff7a5a" opacity="0.7"/>` +
    // head
    `<circle cx="42" cy="-24" r="21" fill="#e0322e"/>` +
    `<path d="M26 -34 C 36 -46 54 -44 60 -32" fill="none" stroke="#ff8a6a" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>` +
    // white face patch
    `<ellipse cx="52" cy="-22" rx="12" ry="11" fill="#fbf3e2"/>` +
    `<path d="M46 -26 C 50 -24 54 -22 56 -18 M44 -20 C 48 -18 52 -16 54 -14" fill="none" stroke="#c9b8a0" stroke-width="1.8" opacity="0.7"/>` +
    `<circle cx="52" cy="-26" r="3.4" fill="#1a1212"/><circle cx="53" cy="-27.2" r="1.2" fill="#fff"/>` +
    // hooked beak
    `<path d="M62 -28 C 76 -28 86 -20 86 -8 C 80 -10 74 -10 68 -8 C 72 -4 72 2 68 6 C 60 -2 56 -14 58 -24 Z" fill="#e8e0d0"/>` +
    `<path d="M62 -28 C 76 -28 86 -20 86 -8 C 80 -10 74 -10 68 -8 C 72 -4 72 2 68 6 C 64 -2 62 -12 62 -20 Z" fill="#2c2424"/>` +
    `<circle cx="60" cy="-22" r="2.6" fill="#1a1212"/>` +
    // feet
    `<path d="M4 32 L4 46 M-2 46 L10 46 M12 46 L4 46 M14 30 L18 44 M12 44 L24 44" stroke="#4a3a32" stroke-width="4" stroke-linecap="round"/>` +
    `</g>`
  );
}

export function card227(s: Scene): void {
  s.defs.push(`<radialGradient id="__mac" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stop-color="#ff6a5a"/><stop offset="0.55" stop-color="#e0322e"/><stop offset="1" stop-color="#9a1a20"/></radialGradient>`);
  const bg = s.lin([
    [0, "#f2fae6"],
    [0.2, "#d4f0dc"],
    [0.42, "#9fd8c0"],
    [0.62, "#5fae96"],
    [0.82, "#2f7a6a"],
    [1, "#133f3c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // morning sun glow & shafts
  s.add(s.halo(352, 30, 240, "#fff8d0", 0.9, 0.34));
  s.add(lightShaft(s, [[352, 0], [40, 430], [220, 520]], "#fff6c8", 0.34, 12));
  s.add(lightShaft(s, [[372, 0], [220, 520], [430, 580]], "#fff8d8", 0.28, 14));
  s.add(lightShaft(s, [[388, 0], [560, 340], [600, 520]], "#fff6c8", 0.22, 16));

  // distant misty canopy layers (behind waterfall)
  s.add(foliageCluster(74, 150, 96, ["#7fbfa2", "#8fcbaa", "#6fae98"], 2271, 11));
  s.add(foliageCluster(540, 140, 100, ["#7fbfa2", "#8fcbaa", "#6fae98"], 2272, 11));
  s.add(ridge([[0, 380], [70, 344], [150, 366], [220, 340], [300, 360], [380, 338], [460, 364], [540, 340], [600, 360]], "#4f9482", 560, { opacity: 0.8 }));
  // misty waterfall cliff
  const cliffG = s.linAt([[0, "#3f6e64"], [0.5, "#2f5a58"], [1, "#1c3e42"]], 170, 140, 430, 430);
  s.add(`<path d="M188 170 L240 130 L322 138 L390 122 L430 176 L446 424 L180 424 Z" fill="${cliffG}"/>`);
  s.add(`<g fill="none" stroke="#1a383a" stroke-width="4" opacity="0.4"><path d="M200 230 C 256 222 300 234 350 226 C 386 220 414 226 440 220"/><path d="M192 300 C 250 292 304 304 356 296 C 390 290 420 296 442 290"/><path d="M188 370 C 248 362 302 374 356 366 C 392 360 420 366 444 360"/></g>`);
  // clinging foliage & vines on the waterfall cliff
  s.add(
    foliageCluster(196, 168, 34, ["#2f7256", "#3f8a68", "#57a67a"], 2273, 8),
    foliageCluster(422, 164, 36, ["#2f7256", "#3f8a68", "#57a67a"], 2274, 8),
    foliageCluster(308, 132, 28, ["#3f8a68", "#57a67a", "#6fb88a"], 2275, 7),
    `<g fill="none" stroke="#2f7256" stroke-width="4" stroke-linecap="round"><path d="M194 190 C 186 230 196 268 190 300"/><path d="M194 236 C 182 244 176 254 172 264"/><path d="M424 186 C 432 226 422 262 428 292"/><path d="M424 232 C 436 240 442 250 446 260"/></g>`,
    leaf(190, 258, 24, 196, "#4f9a6e", "#a4e0b4"),
    leaf(193, 288, 22, 164, "#3f8a62", "#a4e0b4"),
    leaf(428, 254, 24, 344, "#4f9a6e", "#a4e0b4"),
    leaf(425, 284, 22, 16, "#3f8a62", "#a4e0b4"),
  );
  // waterfall
  const wf = s.linAt([[0, "#ffffff"], [0.4, "#d8f6f2"], [0.8, "#9fe0e4"], [1, "#6fc2d0"]], 262, 150, 336, 418);
  s.add(
    `<path d="M286 148 C 278 200 288 244 274 292 C 262 336 252 380 244 420 L 354 420 C 344 380 336 336 324 292 C 312 246 322 200 314 148 Z" fill="${wf}"/>` +
      `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.8">` +
      `<path d="M292 156 C 288 220 296 280 280 360 C 276 384 270 402 268 414" stroke-width="4"/>` +
      `<path d="M304 154 C 302 214 308 270 300 344 C 296 376 296 400 298 414" stroke-width="5"/>` +
      `<path d="M310 158 C 314 216 310 280 320 356 C 324 384 330 404 334 414" stroke-width="4"/>` +
      `<path d="M284 170 C 276 230 270 300 256 384" stroke-width="3"/>` +
      `<path d="M316 190 C 326 246 330 310 342 390" stroke-width="3"/>` +
      `</g>`,
  );
  // mossy rock lip at waterfall top
  s.add(ellipse(300, 148, 46, 12, "#2f5a50"), ellipse(300, 142, 44, 10, "#4f9470"), ellipse(288, 138, 24, 5, "#8ac48a", 'opacity="0.8"'));
  // mist at the waterfall base
  s.add(
    `<g filter="${s.blur(9)}" opacity="0.8"><ellipse cx="300" cy="416" rx="110" ry="26" fill="#ffffff"/><ellipse cx="230" cy="430" rx="70" ry="20" fill="#f2fff8"/><ellipse cx="382" cy="428" rx="76" ry="20" fill="#f2fff8"/><ellipse cx="304" cy="388" rx="56" ry="16" fill="#ffffff" opacity="0.7"/></g>`,
  );

  // mid canopy trees left & right framing the falls
  for (const [tx, ty, tw, tcol, lcol] of [
    [44, 430, 26, "#2a4a3e", "#3f8a68"],
    [142, 440, 18, "#264a40", "#3f8a68"],
    [474, 436, 22, "#264a40", "#3f8a68"],
    [566, 444, 26, "#2a4a3e", "#3f8a68"],
  ] as const) {
    s.add(`<rect x="${tx - tw / 2}" y="${ty - 190}" width="${tw}" height="230" rx="${tw / 2}" fill="${tcol}"/>`);
    s.add(foliageCluster(tx, ty - 200, 64, [lcol, "#4f9a6e", "#2f7256"], Math.round(tx * 3 + ty), 10));
  }
  // midground mist band
  s.add(`<rect x="0" y="380" width="600" height="90" fill="${s.lin([[0, "#e8fff4", 0], [0.5, "#e8fff4", 0.35], [1, "#e8fff4", 0]])}"/>`);

  // banks & river
  const river = s.linAt([[0, "#a8f0dc"], [0.22, "#5fd0c2"], [0.5, "#2fa6ae"], [0.78, "#187a92"], [1, "#0f5672"]], 0, 424, 0, 800);
  s.add(`<path d="M236 424 L358 424 C 372 470 420 510 486 550 C 536 580 578 614 610 650 L610 820 L-20 820 L-20 730 C 40 690 110 640 170 584 C 210 546 230 486 236 424 Z" fill="${river}"/>`);
  // left bank
  s.add(ridge([[0, 486], [70, 466], [140, 482], [196, 510], [232, 560], [190, 590], [110, 610], [40, 640], [0, 650]], s.lin([[0, "#3f8a5e"], [1, "#1f5a48"]]), 820));
  // right bank
  s.add(ridge([[600, 500], [530, 492], [462, 512], [420, 546], [450, 588], [520, 612], [572, 650], [600, 664]], s.lin([[0, "#3a845c"], [1, "#1c5646"]]), 820));
  // river reflections from the falls & canopy
  s.add(
    `<path d="M276 430 C 280 490 262 560 220 640 C 270 580 306 502 306 432 Z" fill="#e8fff8" opacity="0.55" filter="${s.blur(5)}"/>` +
      `<path d="M318 432 C 322 500 346 566 392 640 C 344 580 302 500 296 432 Z" fill="#e8fff8" opacity="0.42" filter="${s.blur(6)}"/>`,
  );
  // river current lines & sparkles
  s.add(
    `<g fill="none" stroke="#d8faf4" stroke-linecap="round" opacity="0.65">` +
      `<path d="M262 456 C 296 486 336 512 388 540" stroke-width="3.4"/>` +
      `<path d="M346 468 C 386 506 438 540 494 574" stroke-width="3"/>` +
      `<path d="M186 580 C 238 612 290 644 330 680" stroke-width="4"/>` +
      `<path d="M418 590 C 462 622 506 654 548 690" stroke-width="4"/>` +
      `<path d="M110 660 C 168 694 224 724 282 750" stroke-width="4.4"/>` +
      `<path d="M452 710 C 500 734 548 760 596 784" stroke-width="4.4"/>` +
      `<path d="M40 734 C 88 756 130 774 176 792" stroke-width="4"/>` +
      `</g>`,
  );
  for (const [wx, wy, ww] of [[300, 452, 34], [352, 492, 40], [260, 520, 34], [420, 552, 46], [210, 600, 40], [340, 620, 54], [470, 650, 46], [150, 694, 52], [320, 730, 64], [520, 756, 58], [80, 774, 46]] as const) {
    s.add(`<ellipse cx="${wx}" cy="${wy}" rx="${ww}" ry="${f(ww * 0.16)}" fill="none" stroke="#d8faf4" stroke-width="2.8" opacity="0.42"/>`);
  }

  // mossy rocks & ferns on banks
  s.add(mossRock(84, 522, 104, 62, "#3f5a52", "#3f8a58", "#a4e08a"));
  s.add(mossRock(190, 560, 84, 58, "#3d5850", "#4f9a5c", "#b0e896"));
  s.add(mossRock(506, 560, 96, 64, "#3f5a52", "#3f8a58", "#a4e08a"));
  s.add(mossRock(410, 530, 58, 42, "#44625a", "#54a05f", "#bff09c"));
  s.add(
    fern(34, 560, 108, -56, "#3f8f58", "#57ac68", "#2c6a48"),
    fern(120, 584, 92, -104, "#4f9a5c", "#6cbb74", "#2c6a48"),
    fern(232, 588, 84, -34, "#3a8a54", "#55ab68", "#275f42"),
    fern(548, 590, 100, -128, "#3f8f58", "#57ac68", "#2c6a48"),
    fern(470, 600, 88, -64, "#4f9a5c", "#6cbb74", "#2c6a48"),
    fern(392, 548, 72, -148, "#3a8a54", "#55ab68", "#275f42"),
  );
  s.add(
    wildflower(56, 544, 34, 9, "#ff9fb8", "#ffe08a", "#2c6a48", 6, -4),
    wildflower(516, 566, 34, 9, "#fff3cf", "#ffd166", "#2c6a48", 6, 4),
    wildflower(148, 586, 30, 8, "#ffd6e0", "#ffe08a", "#2c6a48", 6, -3),
  );

  // RED CANOE gliding down the river with paddler
  s.add(ellipse(266, 678, 150, 26, "#0a3c54", 'opacity="0.45"'));
  const canoe = `<g transform="translate(256 648) rotate(-15)">` +
    // hull
    `<path d="M-150 4 C -122 -18 -74 -26 0 -24 C 74 -22 124 -8 156 10 C 124 26 76 34 8 34 C -58 34 -116 24 -150 4 Z" fill="${s.lin([[0, "#e8483a"], [0.5, "#c22e2c"], [1, "#7a1c22"]])}"/>` +
    `<path d="M-150 4 C -120 22 -60 32 8 34 C 76 34 124 26 156 10 C 122 22 72 26 6 24 C -54 22 -110 14 -150 4 Z" fill="#6e1820" opacity="0.65"/>` +
    // gunwale trim
    `<path d="M-150 4 C -122 -18 -74 -26 0 -24 C 74 -22 124 -8 156 10 C 122 -2 72 -12 0 -14 C -64 -15 -114 -8 -150 4 Z" fill="#ffcf8a" opacity="0.9"/>` +
    `<path d="M-146 2 C -116 -14 -72 -22 0 -20 C 70 -18 116 -6 146 8" fill="none" stroke="#fff0c8" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>` +
    // interior & ribs
    `<path d="M-104 -4 C -62 -16 46 -16 110 -2 C 70 4 -50 4 -104 -4 Z" fill="#5a141c"/>` +
    `<path d="M-72 -14 L-72 2 M-28 -19 L-28 2 M18 -19 L18 2 M62 -16 L62 2" stroke="#7a1c22" stroke-width="3" opacity="0.65"/>` +
    // basket at bow
    `<rect x="-108" y="-26" width="34" height="22" rx="5" fill="#c98a4a"/><path d="M-104 -20 L-78 -20 M-103 -12 L-79 -12 M-98 -26 L-96 -4 M-86 -26 L-86 -4" stroke="#7a4e24" stroke-width="2.4" opacity="0.7"/>` +
    `<circle cx="-98" cy="-30" r="7" fill="#ffd447"/><circle cx="-86" cy="-32" r="6" fill="#ff8a4a"/>` +
    // paddler (cream shirt, teal sash, straw hat)
    `<g transform="translate(14 -22)">` +
      `<path d="M-24 6 C -28 -20 -16 -44 2 -44 C 22 -44 34 -20 30 6 Z" fill="#f2e2c0"/>` +
      `<path d="M-24 6 C -28 -20 -16 -44 2 -44 C 22 -44 34 -20 30 6" fill="none" stroke="#fff8e0" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
      `<path d="M-22 -8 C -4 -2 14 -2 30 -8" fill="none" stroke="#2a9d8f" stroke-width="8" opacity="0.9"/>` +
      `<path d="M-20 -24 C -6 -14 10 -14 26 -22" fill="none" stroke="#2a9d8f" stroke-width="4" opacity="0.8"/>` +
      `<circle cx="4" cy="-56" r="17" fill="#e8b088"/>` +
      `<path d="M-14 -60 C -14 -82 22 -84 22 -62 Z" fill="#f2d28a"/>` +
      `<ellipse cx="4" cy="-60" rx="34" ry="8" fill="#ffe2a0"/>` +
      `<path d="M-28 -62 C -14 -70 20 -70 34 -62" fill="none" stroke="#b88438" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M-4 -58 C 0 -62 8 -62 12 -58" fill="none" stroke="#b88438" stroke-width="2.4" opacity="0.7"/>` +
      // arm & paddle
      `<path d="M22 -32 C 40 -26 54 -18 64 -10" fill="none" stroke="#f2e2c0" stroke-width="13" stroke-linecap="round"/>` +
      `<circle cx="66" cy="-9" r="6.4" fill="#e8b088"/>` +
      `<path d="M34 -52 L96 42" stroke="#8a5a2e" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M90 34 C 108 44 124 64 128 84 C 110 76 94 62 80 46 Z" fill="#c98a4a"/>` +
      `<path d="M88 38 C 104 50 116 64 122 78" fill="none" stroke="#ffd89a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
      `</g>` +
    `</g>`;
  s.add(canoe);
  // paddle splash & wake
  s.add(
    `<g transform="translate(380 738)"><path d="M-26 6 C -20 -8 -8 -12 0 -2 C 8 -12 22 -8 26 6 Z" fill="#f2fffc" opacity="0.9"/><circle cx="-14" cy="-12" r="4" fill="#f2fffc"/><circle cx="6" cy="-20" r="4" fill="#f2fffc"/><circle cx="22" cy="-10" r="3.4" fill="#f2fffc"/></g>` +
      `<path d="M110 678 C 160 684 214 686 262 676" fill="none" stroke="#d8faf4" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M96 700 C 150 708 200 706 244 694" fill="none" stroke="#d8faf4" stroke-width="3" stroke-linecap="round" opacity="0.45"/>` +
      `<path d="M330 640 C 368 650 404 666 436 688" fill="none" stroke="#d8faf4" stroke-width="3.4" stroke-linecap="round" opacity="0.5"/>`,
  );

  // MACAWS: perched on left branch, two flying through the mist
  s.add(`<path d="M-20 312 C 40 300 96 288 156 292" fill="none" stroke="#4a3a2c" stroke-width="14" stroke-linecap="round"/>`);
  s.add(leafFan(40, 300, 66, [-150, -110, -70, -30], "#1f6a50", "#5fb088"));
  s.add(macaw(118, 266, 0.62, 6, 1, true));
  s.add(s.halo(454, 250, 70, "#fff6d8", 0.4, 0.4));
  s.add(macaw(450, 250, 0.92, -10, 1, false));
  s.add(macaw(526, 190, 0.66, 14, -1, false));
  // a few scattered red feathers
  s.add(
    `<path d="M362 300 C 372 292 386 296 386 306 C 374 310 364 308 362 300 Z" fill="#e0322e" opacity="0.85"/>` +
      `<path d="M304 240 C 312 234 322 236 322 244 C 314 248 306 246 304 240 Z" fill="#ff6a5a" opacity="0.8"/>` +
      `<path d="M486 330 C 494 324 504 326 504 334 C 496 338 488 336 486 330 Z" fill="#ffd43a" opacity="0.8"/>`,
  );

  // hanging vines from the top
  for (const [vx, vl, sw] of [[40, 250, 5], [98, 190, 4], [176, 150, 4], [464, 176, 4], [552, 250, 5]] as const) {
    s.add(`<path d="M${vx} 0 C ${vx - 22} ${vl * 0.4} ${vx + 20} ${vl * 0.7} ${vx - 8} ${vl}" fill="none" stroke="#2a6a4c" stroke-width="${sw}" stroke-linecap="round"/>`);
    for (let k = 0; k < 5; k++) {
      const t = 0.22 + k * 0.16;
      s.add(leaf(vx + Math.sin(t * 4) * 10, vl * t, 28, k % 2 ? -28 : 208, k % 2 ? "#3f9a62" : "#2f8054", "#9fe0a0"));
    }
  }

  // foreground tropical leaves & ferns framing bottom corners
  s.add(
    leafFan(-6, 806, 190, [-70, -46, -22, 4], "#0f4438", "#2f8060") +
      leafFan(606, 810, 190, [-184, -160, -136, -110], "#0f4438", "#2f8060") +
      leafFan(50, 830, 150, [-88, -64, -40], "#134c3c", "#2f8060") +
      leafFan(552, 832, 150, [-142, -118, -92], "#134c3c", "#2f8060"),
  );
  s.add(
    broadLeaf(16, 704, 140, -34, "#0f4438", "#3f9470") +
      broadLeaf(590, 716, 140, -146, "#0f4438", "#3f9470") +
      broadLeaf(300, 840, 115, -86, "#123f38", "#2f7a62"),
  );
  s.add(
    fern(96, 800, 120, -52, "#1c5a46", "#2f7a5a", "#123f36", 9),
    fern(506, 804, 120, -128, "#1c5a46", "#2f7a5a", "#123f36", 9),
  );
  // mist wisps & sparkles
  s.add(
    `<g filter="${s.blur(7)}" opacity="0.34"><ellipse cx="300" cy="470" rx="150" ry="18" fill="#ffffff"/><ellipse cx="170" cy="420" rx="100" ry="14" fill="#ffffff"/><ellipse cx="470" cy="450" rx="90" ry="14" fill="#ffffff"/></g>`,
    sparkle(286, 352, 7, "#ffffff", 0.9), sparkle(340, 320, 6, "#fff6d8", 0.85), sparkle(228, 448, 6, "#ffffff", 0.85), sparkle(424, 486, 6, "#fff6d8", 0.85), sparkle(196, 636, 6, "#ffffff", 0.85), sparkle(438, 702, 6, "#fff6d8", 0.85),
  );
  s.add(dust(2278, 36, [100, 260], [520, 700], 56, ["#ffffff", "#fff6c8", "#d8faf4"], { rMax: 2.8, sparkle: 0.42, oMin: 0.35, oMax: 0.9 }));

  s.vignette(0.36, "#08262a");
}

/* ================================================================== */
/* 228 — The Redwood Night                                             */
/* ================================================================== */

function palmSil(x: number, y: number, h: number, lean: number, col: string, sw = 6): string {
  let g = `<g transform="translate(${f(x)} ${f(y)})">`;
  const tx = lean;
  const ty = -h;
  g += `<path d="M0 0 C ${f(lean * 0.2)} ${f(-h * 0.4)} ${f(lean * 0.8)} ${f(-h * 0.7)} ${f(tx)} ${f(ty)}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
  for (const a of [-172, -140, -110, -78, -48, -18, 12]) {
    g += `<path d="M0 0 C 10 -10 26 -16 50 -10 C 36 -6 18 -2 0 5 Z" fill="${col}" transform="translate(${f(tx)} ${f(ty)}) rotate(${a})"/>`;
  }
  g += `<circle cx="${f(tx - 5)}" cy="${f(ty + 6)}" r="5" fill="${col}"/><circle cx="${f(tx + 6)}" cy="${f(ty + 8)}" r="4.4" fill="${col}"/>`;
  g += `</g>`;
  return g;
}

export function card228(s: Scene): void {
  const sky = s.lin([
    [0, "#040a20"],
    [0.26, "#0a1838"],
    [0.52, "#122a54"],
    [0.76, "#1b3a64"],
    [1, "#244a6e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);

  // milky way & stars
  s.add(
    `<path d="M-40 420 C 120 300 300 160 640 -40 L 640 60 C 380 200 180 360 -40 520 Z" fill="#9fc4ff" opacity="0.1" filter="${s.blur(16)}"/>` +
      `<path d="M-40 420 C 120 300 300 160 640 -40 L 640 20 C 380 150 180 300 -40 470 Z" fill="#dfe8ff" opacity="0.07" filter="${s.blur(10)}"/>`,
  );
  s.add(starfield(2281, 130, [10, 10, 590, 520], ["#ffffff", "#d8e6ff", "#ffe9c0", "#bfd8ff"], { rMax: 2.1, sparkle: 0.2, sparkleR: 5.6, oMin: 0.3, oMax: 0.95 }));
  s.add(starfield(2282, 34, [40, 20, 560, 380], ["#ffffff", "#e8f0ff"], { rMax: 2.8, sparkle: 0.5, sparkleR: 7, oMin: 0.5, oMax: 1 }));

  // crescent moon upper right
  s.add(s.halo(488, 112, 170, "#cfe0ff", 0.5, 0.32));
  s.add(crescent(488, 112, 46, "#fff6dc", 26, 1, `filter="${s.glow(7, 2)}"`));
  s.add(sparkle(420, 80, 9, "#fffbe8", 0.95), sparkle(548, 176, 7, "#fff6dc", 0.9), sparkle(374, 150, 6, "#ffffff", 0.85));

  // distant misty forest ridge
  s.add(ridge([[0, 560], [80, 520], [170, 540], [260, 506], [350, 534], [440, 510], [530, 536], [600, 516]], "#143044", 820, { opacity: 0.8 }));
  s.add(ridge([[0, 606], [110, 576], [230, 596], [350, 570], [470, 594], [600, 574]], "#0f2638", 820, { opacity: 0.9 }));
  s.add(`<rect x="0" y="500" width="600" height="140" fill="${s.lin([[0, "#8fb8e0", 0], [0.5, "#8fb8e0", 0.18], [1, "#8fb8e0", 0]])}"/>`);

  // distant tall redwood silhouettes
  for (const [tx, tw, th] of [[190, 34, 420], [444, 30, 440], [222, 22, 380], [404, 24, 400], [84, 26, 460]] as const) {
    s.add(`<path d="M${tx - tw / 2} 620 L${tx - tw * 0.36} ${620 - th} L${tx + tw * 0.36} ${620 - th} L${tx + tw / 2} 620 Z" fill="#0c2232" opacity="0.85"/>`);
  }

  // moon rays through the forest
  s.add(`<path d="M488 112 L120 640 L240 700 Z" fill="${s.linAt([[0, "#cfe4ff", 0.22], [1, "#cfe4ff", 0]], 488, 112, 180, 670)}" filter="${s.blur(10)}"/>`);
  s.add(`<path d="M488 112 L360 660 L500 700 Z" fill="${s.linAt([[0, "#cfe4ff", 0.18], [1, "#cfe4ff", 0]], 488, 112, 430, 680)}" filter="${s.blur(12)}"/>`);

  // forest floor clearing
  const floor = s.lin([[0, "#1c3a3e"], [0.45, "#142c32"], [1, "#0a1a22"]]);
  s.add(ridge([[0, 668], [110, 646], [220, 664], [330, 650], [440, 666], [540, 648], [600, 660]], floor, 820));

  // great redwood trunks
  const barkG = s.linAt([[0, "#8a4a34"], [0.28, "#5e3028"], [0.6, "#3a1e22"], [1, "#1c1018"]], 0, 100, 600, 800);
  const barkL = s.linAt([[0, "#d98a5a"], [0.4, "#9a5638"], [1, "#3f2024"]], 0, 100, 600, 800);
  // left colossal trunk
  s.add(
    `<path d="M-30 820 C -14 700 -6 560 -8 420 C -10 280 -4 150 14 -20 L 152 -20 C 140 120 146 280 156 420 C 166 560 188 700 224 820 Z" fill="${barkG}"/>`,
  );
  // left trunk furrows & rim
  s.add(
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M36 -10 C 26 140 24 300 34 460 C 42 600 58 720 78 820" stroke="#241218" stroke-width="10" opacity="0.55"/>` +
      `<path d="M84 -10 C 74 150 78 320 90 480 C 98 610 118 730 142 820" stroke="#241218" stroke-width="8" opacity="0.5"/>` +
      `<path d="M126 40 C 122 200 128 360 142 520 C 150 620 166 720 190 810" stroke="#ffcf9a" stroke-width="7" opacity="0.45"/>` +
      `<path d="M60 120 C 56 260 62 420 78 560 C 86 640 100 720 118 790" stroke="#c97a52" stroke-width="4" opacity="0.4"/>` +
      `<path d="M14 240 C 26 236 38 240 48 250 M18 470 C 32 464 44 470 54 480 M34 650 C 48 644 62 650 74 662" stroke="#1c0e14" stroke-width="6" opacity="0.5"/>` +
      `</g>`,
  );
  // right colossal trunk
  s.add(
    `<path d="M448 820 C 474 700 492 560 494 420 C 496 280 486 140 500 -20 L 630 -20 C 612 140 616 300 616 440 C 616 580 620 700 640 820 Z" fill="${barkG}"/>`,
  );
  s.add(
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M524 -10 C 520 160 522 330 530 500 C 536 630 546 740 560 820" stroke="#241218" stroke-width="10" opacity="0.55"/>` +
      `<path d="M572 -10 C 574 160 578 330 582 500 C 586 630 590 730 598 810" stroke="#241218" stroke-width="7" opacity="0.5"/>` +
      `<path d="M504 60 C 500 220 502 380 512 540 C 518 640 528 730 542 810" stroke="#ffcf9a" stroke-width="7" opacity="0.5"/>` +
      `<path d="M546 180 C 548 320 552 460 562 600 C 568 680 576 740 586 800" stroke="#c97a52" stroke-width="4" opacity="0.4"/>` +
      `<path d="M556 300 C 568 294 582 300 594 312 M570 560 C 580 554 592 558 600 568" stroke="#1c0e14" stroke-width="6" opacity="0.5"/>` +
      `</g>`,
  );
  // central giant redwood (behind tent)
  s.add(
    `<path d="M240 820 C 254 700 260 580 258 470 C 256 330 250 190 262 40 C 264 20 266 4 268 -20 L 348 -20 C 350 10 354 34 356 60 C 368 200 360 340 358 480 C 356 600 370 710 398 820 Z" fill="${barkL}"/>`,
  );
  s.add(
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M284 10 C 274 160 272 320 278 470 C 282 600 292 720 310 820" stroke="#3a1c20" stroke-width="9" opacity="0.5"/>` +
      `<path d="M326 0 C 320 160 324 320 328 480 C 332 610 344 720 362 810" stroke="#3a1c20" stroke-width="8" opacity="0.5"/>` +
      `<path d="M262 100 C 260 240 258 380 262 500" stroke="#ffd49a" stroke-width="6" opacity="0.55"/>` +
      `<path d="M344 120 C 350 260 352 400 350 520" stroke="#ffcf9a" stroke-width="5" opacity="0.45"/>` +
      `<path d="M296 220 L296 300 M310 420 L310 500 M292 560 L292 640" stroke="#2a141a" stroke-width="8" stroke-linecap="round" opacity="0.5"/>` +
      `<path d="M268 470 C 282 462 296 464 306 474 M330 520 C 340 512 352 514 360 524" stroke="#2a141a" stroke-width="6" opacity="0.45"/>` +
      `</g>`,
  );

  // high canopy boughs & foliage silhouettes at top corners
  s.add(
    `<path d="M-20 60 C 60 80 130 116 190 168 C 150 174 96 156 40 132 C 74 160 98 188 110 218 C 62 196 18 166 -20 132 Z" fill="#0b2c32"/>` +
      `<path d="M620 80 C 548 96 486 128 430 178 C 472 184 520 168 566 148 C 540 174 520 200 508 228 C 550 208 588 182 620 152 Z" fill="#0b2c32"/>` +
      `<path d="M-20 180 C 40 200 96 232 138 274 C 100 272 56 254 16 230 Z" fill="#0e3438"/>`,
  );
  s.add(foliageCluster(66, 60, 76, ["#0e343a", "#134246", "#1a5250", "#0a2a34"], 2284, 13));
  s.add(foliageCluster(540, 60, 80, ["#0e343a", "#134246", "#1a5250", "#0a2a34"], 2285, 13));
  s.add(foliageCluster(250, 26, 58, ["#0f363a", "#154648", "#1c5450"], 2286, 10));

  // branch on the right trunk where the owl perches
  s.add(
    `<path d="M494 344 C 456 336 420 342 380 356 L 382 376 C 420 364 458 360 494 368 Z" fill="#3a2024"/>` +
      `<path d="M494 344 C 456 336 420 342 380 356" fill="none" stroke="#ffcf9a" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
  );
  s.add(foliageCluster(388, 350, 26, ["#123c3c", "#1a4a46", "#236052"], 2287, 7));
  s.add(leafFan(462, 336, 58, [-150, -118, -86, -54], "#164844", "#3f8a72"));

  // OWL perched on the branch, watching the stars
  const owl = `<g transform="translate(430 306)">` +
    // body
    `<path d="M-30 44 C -36 10 -30 -22 -14 -34 C 0 -42 14 -42 18 -34 C 32 -22 36 10 30 44 Z" fill="${s.lin([[0, "#9a7654"], [0.5, "#6e5038"], [1, "#42302a"]])}"/>` +
    // folded wing
    `<path d="M14 -22 C 30 -8 36 16 28 40 C 20 28 14 8 12 -12 Z" fill="#4f382c"/>` +
    `<path d="M16 -10 C 24 4 26 20 24 34" fill="none" stroke="#c9a878" stroke-width="3" stroke-linecap="round" opacity="0.55"/>` +
    // chest feathers
    `<path d="M-22 30 C -18 12 -8 2 0 0 C 8 2 18 12 22 30 C 12 42 -12 42 -22 30 Z" fill="#e0c49a"/>` +
    `<g fill="none" stroke="#7a5a3e" stroke-width="2.8" stroke-linecap="round" opacity="0.7">` +
      `<path d="M-10 12 C -4 18 4 18 10 12 M-14 22 C -6 28 6 28 14 22 M-10 32 C -4 36 4 36 10 32"/>` +
      `</g>` +
    // ear tufts
    `<path d="M-26 -34 C -32 -50 -22 -58 -12 -46 Z" fill="#5a4030"/><path d="M26 -36 C 34 -52 24 -60 12 -46 Z" fill="#5a4030"/>` +
    // head
    `<circle cx="0" cy="-30" r="28" fill="#8a6848"/>` +
    `<path d="M-22 -42 C -12 -58 12 -58 22 -42 C 12 -50 -12 -50 -22 -42 Z" fill="#c09a6a" opacity="0.65"/>` +
    // facial discs
    `<circle cx="-12" cy="-30" r="15" fill="#e8d2ac"/><circle cx="12" cy="-30" r="15" fill="#e8d2ac"/>` +
    // big moon-gold eyes
    `<circle cx="-12" cy="-30" r="10" fill="#ffd95a"/><circle cx="12" cy="-30" r="10" fill="#ffd95a"/>` +
    `<circle cx="-12" cy="-30" r="5.6" fill="#141018"/><circle cx="12" cy="-30" r="5.6" fill="#141018"/>` +
    `<circle cx="-14" cy="-32.4" r="2" fill="#fff"/><circle cx="10" cy="-32.4" r="2" fill="#fff"/>` +
    `<circle cx="-12" cy="-30" r="11" fill="none" stroke="#5a4030" stroke-width="2.6"/><circle cx="12" cy="-30" r="11" fill="none" stroke="#5a4030" stroke-width="2.6"/>` +
    // beak
    `<path d="M-5 -18 L0 -8 L5 -18 Z" fill="#f2b04a"/>` +
    // talons gripping branch
    `<path d="M-12 44 L-14 54 M-4 44 L-4 56 M4 44 L4 56 M12 44 L14 54" stroke="#e8b84a" stroke-width="5" stroke-linecap="round"/>` +
    // moon rim light on right side of head & body
    `<path d="M22 -48 C 34 -34 38 -8 32 22" fill="none" stroke="#dff0ff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
    `</g>`;
  s.add(owl);

  // foreground forest floor mound where the tent rests
  s.add(ridge([[0, 716], [80, 698], [180, 708], [300, 692], [420, 704], [520, 692], [600, 702]], s.lin([[0, "#1c3a3c"], [0.5, "#112830"], [1, "#081820"]]), 820));
  s.add(ridge([[0, 762], [100, 744], [230, 760], [360, 746], [500, 764], [600, 750]], s.lin([[0, "#142e34"], [1, "#07141c"]]), 820));
  s.add(
    `<g fill="none" stroke="#2a5050" stroke-linecap="round" opacity="0.5"><path d="M40 724 C 90 714 140 720 180 730" stroke-width="3.4"/><path d="M430 720 C 476 710 528 716 566 726" stroke-width="3.4"/><path d="M110 750 C 160 742 220 746 270 756" stroke-width="3"/><path d="M360 760 C 420 752 480 760 540 768" stroke-width="3"/></g>`,
  );

  // TENT — tiny glowing A-frame at the foot of the central redwood
  s.add(ellipse(308, 706, 150, 34, "#ffcf7a", 'opacity="0.28" filter="' + s.blur(14) + '"'));
  s.add(s.halo(300, 652, 190, "#ffd27a", 0.55, 0.3));
  const tent = `<g transform="translate(296 700)">` +
    // warm light pool on ground
    `<ellipse cx="6" cy="8" rx="108" ry="20" fill="#ffcf7a" opacity="0.45" filter="${s.blur(5)}"/>` +
    // side panel (3/4 view, receding right)
    `<path d="M0 -112 L74 -96 L126 -6 L50 2 Z" fill="${s.lin([[0, "#f2a45a"], [0.5, "#c9733c"], [1, "#8a4428"]])}"/>` +
    `<path d="M0 -112 L74 -96" fill="none" stroke="#ffe6b0" stroke-width="5" stroke-linecap="round" opacity="0.8"/>` +
    `<path d="M36 -56 L96 -48 M24 -28 L112 -22" fill="none" stroke="#7a3a22" stroke-width="3" opacity="0.35"/>` +
    // front face glowing
    `<path d="M-76 2 L0 -112 L76 2 Z" fill="${s.linAt([[0, "#fff0b8"], [0.45, "#ffd27a"], [1, "#f29a4a"]], 0, -112, 0, 2)}"/>` +
    `<path d="M-76 2 L0 -112 L76 2 Z" fill="none" stroke="#ffe9b8" stroke-width="4" opacity="0.75"/>` +
    // doorway flaps open
    `<path d="M-36 2 L0 -82 L4 2 Z" fill="#d97a34"/>` +
    `<path d="M4 2 L0 -82 L38 2 Z" fill="#b8622c"/>` +
    // lantern inside tent
    `<circle cx="2" cy="-26" r="26" fill="#fff6c8" opacity="0.85" filter="${s.blur(5)}"/>` +
    `<circle cx="2" cy="-26" r="9" fill="#fffbe6"/>` +
    `<path d="M0 -82 L4 2" stroke="#7a3a1c" stroke-width="3" opacity="0.7"/>` +
    // seams & patch
    `<path d="M-40 -52 L0 -112 L40 -52" fill="none" stroke="#fff6d8" stroke-width="2.6" opacity="0.5"/>` +
    `<rect x="-54" y="-26" width="18" height="14" rx="3" fill="#c9733c" opacity="0.7" transform="rotate(-12 -45 -19)"/>` +
    // ridge pole & guy ropes
    `<path d="M0 -112 L74 -96" stroke="#5a3424" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M0 -112 L-104 4 M0 -112 L118 -4" stroke="#d8c8a8" stroke-width="2.6" opacity="0.7"/>` +
    `<path d="M-104 4 L-110 12 M118 -4 L124 4" stroke="#8a6a4a" stroke-width="4" stroke-linecap="round"/>` +
    `</g>`;
  s.add(tent);

  // little lantern on a stump beside the tent + campfire sparks
  s.add(
    `<g transform="translate(166 706)">` +
      `<ellipse cx="0" cy="4" rx="30" ry="14" fill="#4a2e24"/>` +
      `<rect x="-24" y="-8" width="48" height="14" rx="6" fill="#5f3c2c"/>` +
      `<path d="M-10 -8 C -10 -30 10 -30 10 -8 Z" fill="none" stroke="#9a6a3a" stroke-width="4"/>` +
      `<circle cx="0" cy="-40" r="26" fill="#ffd67a" opacity="0.55" filter="${s.blur(5)}"/>` +
      `<rect x="-12" y="-52" width="24" height="32" rx="7" fill="#fff0b0" filter="${s.glow(4, 2)}"/>` +
      `<rect x="-12" y="-52" width="24" height="32" rx="7" fill="none" stroke="#8a5a2e" stroke-width="3.4"/>` +
      `<path d="M-14 -52 L14 -52 L10 -60 L-10 -60 Z" fill="#6e4526"/>` +
      `<path d="M0 -60 L0 -52 M-12 -36 L12 -36" stroke="#8a5a2e" stroke-width="2.4" opacity="0.8"/>` +
      `<circle cx="0" cy="-36" r="6.4" fill="#fffbe6"/>` +
      `</g>`,
  );
  s.add(s.halo(166, 670, 80, "#ffd67a", 0.7, 0.3));

  // foreground ferns, logs & mushrooms
  s.add(
    `<path d="M-20 820 L-20 760 C 48 744 112 758 158 792 L 176 820 Z" fill="#0a1c24"/>` +
      `<path d="M620 820 L620 768 C 560 752 500 766 456 796 L 438 820 Z" fill="#0a1c24"/>` +
      `<path d="M232 820 C 262 794 318 784 368 796 C 394 802 414 812 428 820 Z" fill="#122a32"/>`,
  );
  s.add(
    fern(34, 800, 140, -52, "#123a3c", "#1f5248", "#0a2428", 10),
    fern(78, 812, 120, -28, "#1a4a44", "#2a6452", "#0a2428", 9),
    fern(566, 806, 140, -128, "#123a3c", "#1f5248", "#0a2428", 10),
    fern(514, 814, 120, -152, "#1a4a44", "#2a6452", "#0a2428", 9),
    fern(420, 816, 90, -108, "#173f3e", "#265a4c", "#0a2428", 8),
  );
  // glowing little mushrooms
  for (const [mx, my, ms] of [[90, 752, 1], [124, 772, 0.8], [494, 774, 0.9], [538, 758, 0.7]] as const) {
    s.add(
      `<g transform="translate(${mx} ${my}) scale(${ms})"><path d="M-3 0 L-3 -16 L3 -16 L3 0 Z" fill="#e8d8c0"/><path d="M-14 -16 C -14 -30 14 -30 14 -16 Z" fill="#ff8a5a"/><circle cx="-6" cy="-21" r="2.6" fill="#fff3d8"/><circle cx="4" cy="-24" r="2" fill="#fff3d8"/><circle cx="8" cy="-19" r="1.8" fill="#fff3d8"/></g>`,
    );
  }
  // campfire embers & forest fireflies
  s.add(
    sparkle(352, 648, 6, "#ffd67a", 0.85), sparkle(240, 628, 5, "#ffe9b0", 0.8), sparkle(180, 652, 5, "#ffd67a", 0.8),
    sparkle(402, 250, 5, "#fffbe8", 0.85), sparkle(330, 190, 5, "#dfeaff", 0.85), sparkle(250, 280, 4.6, "#fff6dc", 0.8),
  );
  s.add(dust(2288, 28, [200, 600], [410, 700], 30, ["#ffd67a", "#ffe9b0", "#fff3c8"], { rMax: 2.4, sparkle: 0.5, oMin: 0.45, oMax: 0.95 }));
  s.add(dust(2289, 18, [340, 480], [560, 660], 26, ["#ffe08a", "#c8ffb0"], { rMax: 2.2, sparkle: 0.4, oMin: 0.4, oMax: 0.9 }));

  s.vignette(0.46, "#030814");
}


export const wildB: Array<(s: Scene) => void> = [card211, card212, card213, card214, card215, card216, card217, card218, card219, card220, card221, card222, card223, card224, card225, card226, card227, card228];


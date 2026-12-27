/**
 * Dream Machines deck: cards 247–264.
 * Original storybook-invention illustrations built with the local kit.
 * Each function composes a 600x800 portrait scene from deterministic vector
 * primitives (no text, no external assets, no raster images).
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
  note,
  gear,
  scatter,
  strokePath,
  lightShaft,
  clockDial,
  paperBoat,
  rose,
  roseSmall,
  heart,
  type Pt,
} from "./kit.ts";

/* ------------------------------------------------------------------ */
/* Local helpers                                                       */
/* ------------------------------------------------------------------ */

function poly(pts: Pt[], fill: string, extra = ""): string {
  return `<polygon points="${pts.map((p) => `${f(p[0])},${f(p[1])}`).join(" ")}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

function pg(d: string, fill: string, extra = ""): string {
  return `<path d="${d}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

function sp(d: string, stroke: string, w = 3, extra = ""): string {
  return strokePath(d, stroke, w, extra);
}

function rr(x: number, y: number, w: number, h: number, rx: number, fill: string, extra = ""): string {
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(rx)}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

function ci(x: number, y: number, r: number, fill: string, extra = ""): string {
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

function gp(transform: string, inner: string, extra = ""): string {
  return `<g transform="${transform}"${extra ? " " + extra : ""}>${inner}</g>`;
}

/** Brass wind-up key; origin at base of shaft, handle extends upward. */
function windKey(x: number, y: number, sc: number, rot: number, color: string, hole: string, shade: string): string {
  return gp(
    `translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})`,
    `<rect x="-5" y="-46" width="10" height="48" rx="3.5" fill="${color}"/>` +
      `<rect x="-5" y="-46" width="4" height="48" rx="2" fill="${shade}" opacity=".55"/>` +
      `<rect x="-10" y="-14" width="20" height="7" rx="3.5" fill="${shade}"/>` +
      `<path d="M-4 -44 C-40 -42 -42 -84 -15 -84 C-4 -84 0 -74 0 -66 C0 -74 4 -84 15 -84 C42 -84 40 -42 4 -44 Z" fill="${color}"/>` +
      `<path d="M-4 -44 C-40 -42 -42 -84 -15 -84 C-24 -70 -22 -52 -4 -44 Z" fill="${shade}" opacity=".35"/>` +
      `<ellipse cx="-17" cy="-64" rx="10" ry="9" fill="${hole}"/><ellipse cx="17" cy="-64" rx="10" ry="9" fill="${hole}"/>`,
  );
}

/** Origami crane facing right; origin at body centre, ~100 units wide. */
function crane(x: number, y: number, sc: number, rot: number, fill: string, shade: string, light = "#ffffff"): string {
  return gp(
    `translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})`,
    poly([[-4, -8], [12, -60], [26, -8]], shade) +
      poly([[-28, 2], [-58, -32], [-40, -8], [-10, 6]], shade) +
      poly([[-26, 4], [-2, -15], [22, 2], [-4, 15]], fill) +
      poly([[14, -4], [42, -38], [59, -33], [42, -25], [25, 5]], fill) +
      poly([[43, -33], [59, -33], [51, -24]], shade) +
      poly([[-6, -8], [8, -62], [30, -8]], fill) +
      poly([[-6, -8], [8, -62], [10, -12]], light, 'opacity=".6"') +
      sp("M-2 -13 L16 -9 M8 -54 L20 -8", shade, 1.5, 'opacity=".45"'),
  );
}

/** Tiny ant facing right; origin under thorax. */
function ant(x: number, y: number, sc: number, rot: number, body: string, hi = "#ffe0a8"): string {
  return gp(
    `translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})`,
    sp("M-6 -1 L-11 5 M-3 0 L-5 6 M4 -2 L9 4 M2 0 L4 6 M12 -3 L17 3 M10 -1 L12 5", body, 1.5) +
      sp("M18 -5 L22 -12 L25 -11 M16 -5 L19 -13 L22 -14", body, 1.2) +
      `<ellipse cx="-7" cy="-1" rx="3.6" ry="2.8" fill="${body}"/><ellipse cx="1" cy="-1" rx="3.3" ry="2.9" fill="${body}"/><circle cx="10" cy="-2" r="4.2" fill="${body}"/><circle cx="11.6" cy="-3" r="1" fill="${hi}"/>`,
  );
}

function bubble(x: number, y: number, r: number, color = "#bff4ff", o = 0.55): string {
  return gp(
    `translate(${f(x)} ${f(y)})`,
    `<circle r="${f(r)}" fill="${color}" fill-opacity=".13" stroke="${color}" stroke-width="${f(Math.max(1.2, r * 0.14))}" opacity="${f(o)}"/>` +
      `<circle cx="${f(-r * 0.32)}" cy="${f(-r * 0.34)}" r="${f(r * 0.2)}" fill="#fff" opacity="${f(o)}"/>` +
      `<path d="M${f(r * 0.58)} ${f(r * 0.12)} A${f(r * 0.62)} ${f(r * 0.62)} 0 0 1 ${f(r * 0.18)} ${f(r * 0.58)}" fill="none" stroke="${color}" stroke-width="${f(Math.max(1, r * 0.1))}" stroke-linecap="round" opacity="${f(o * 0.8)}"/>`,
  );
}

/* ------------------------------------------------------------------ */
/* 247 — The Clockwork Jellyfish                                       */
/* ------------------------------------------------------------------ */

export function card247(s: Scene): void {
  const bg = s.linAt(
    [
      [0, "#05111f"],
      [0.25, "#0a2136"],
      [0.52, "#0d3449"],
      [0.78, "#0b2a3c"],
      [1, "#05121d"],
    ],
    300,
    0,
    300,
    800,
  );
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 270, 290, "#3fb9b0", 0.3, 0.45));
  s.add(
    lightShaft(s, [[168, -30], [238, -30], [430, 600], [235, 600]], "#7feadc", 0.2, 10),
    lightShaft(s, [[300, -30], [362, -30], [478, 500], [330, 500]], "#ffe2a0", 0.14, 12),
    lightShaft(s, [[56, -30], [108, -30], [195, 650], [30, 650]], "#4fbfc6", 0.15, 12),
  );
  s.add(scatter(24701, 46, [0, 30, 600, 640], ["#7fe6dc", "#ffe3a0", "#9fb8ff", "#c9fff4"], 0.7, 2.2, 0.2, 0.75));
  s.add(starfield(24702, 16, [20, 20, 580, 430], ["#fff2c8", "#9ff2e8"], { rMax: 1.6, sparkle: 0.5, sparkleR: 5, color: "#fff6d8" }));

  // distant reef shelves
  s.add(waveBand(650, 16, 150, "#0a293c", 0.4, 820, { opacity: 0.85 }));
  s.add(waveBand(692, 20, 120, "#0c3144", 1.8, 820));
  s.add(s.halo(300, 700, 280, "#3fb9a8", 0.22, 0.45));

  // far tiny jellyfish silhouettes
  s.add(
    gp(
      "translate(88 250) scale(0.55)",
      pg("M-34 0 C-34 -30 -12 -44 0 -44 C12 -44 34 -30 34 0 C24 8 10 8 0 2 C-10 8 -24 8 -34 0 Z", "#1d5566", 'opacity=".7"') +
        sp("M-22 6 C-26 34 -16 46 -22 72 M-8 8 C-10 40 -2 54 -8 86 M8 8 C10 40 2 54 8 86 M22 6 C26 34 16 46 22 72", "#2a7180", 3, 'opacity=".6"'),
    ),
    gp(
      "translate(526 176) scale(0.4)",
      pg("M-34 0 C-34 -30 -12 -44 0 -44 C12 -44 34 -30 34 0 C24 8 10 8 0 2 C-10 8 -24 8 -34 0 Z", "#1d4d64", 'opacity=".6"') +
        sp("M-22 6 C-26 34 -16 46 -22 72 M-8 8 C-10 40 -2 54 -8 86 M8 8 C10 40 2 54 8 86 M22 6 C26 34 16 46 22 72", "#28687c", 3, 'opacity=".55"'),
    ),
  );

  // ---- glowing tentacles ----
  const glowF = s.glow(5, 2);
  const strands: Array<[number, number, number, number, string, string, number]> = [
    [186, 300, 34, 0.4, "#e6a653", "#ffd87a", 7],
    [226, 350, 44, 1.5, "#d9914a", "#ffcf7a", 8],
    [270, 330, 30, 2.6, "#f0bb63", "#ffe6a0", 6],
    [330, 330, 30, 3.4, "#f0bb63", "#ffe6a0", 6],
    [374, 350, 44, 4.4, "#d9914a", "#ffcf7a", 8],
    [414, 300, 34, 5.4, "#e6a653", "#ffd87a", 7],
  ];
  let tent = "";
  for (const [x0, len, sway, ph, col, hi, sw] of strands) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      pts.push([x0 + Math.sin(t * Math.PI * 2.15 + ph) * sway * t + (x0 - 300) * 0.14 * t, 334 + len * t]);
    }
    const d = smoothPath(pts, 0.7);
    tent += sp(d, col, sw);
    tent += sp(d, hi, sw * 0.4, 'opacity=".9"');
    for (let i = 1; i <= 5; i++) {
      const [bx, by] = pts[i];
      const br = i === 5 ? 5 : 3.6 - i * 0.3;
      tent += ci(bx, by, br + 3.5, "#ffca6a", 'opacity=".28"') + ci(bx, by, br, "#fff1be");
    }
  }
  // thin teal filaments
  for (const [x0, len, sway, ph] of [
    [252, 260, 26, 0.9],
    [300, 330, 22, 2.1],
    [348, 240, 28, 3.3],
    [204, 200, 32, 5.0],
    [398, 210, 30, 0.2],
  ] as const) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      pts.push([x0 + Math.sin(t * 5 + ph) * sway * t, 336 + len * t]);
    }
    tent += sp(smoothPath(pts, 0.75), "#63d6cc", 3.2, 'opacity=".8"') + sp(smoothPath(pts, 0.75), "#c9fff4", 1.2, 'opacity=".8"');
  }
  s.add(`<g filter="${glowF}">${tent}</g>`);

  // ---- bell glow underneath ----
  s.add(s.halo(300, 344, 150, "#ffc45c", 0.55, 0.38));
  s.add(ellipse(300, 340, 104, 30, s.radAt([[0, "#fff3c2"], [0.5, "#ffc65e"], [1, "#c97a3a", 0]], 300, 340, 110), 'opacity=".85"'));

  // ---- brass bell ----
  const brass = s.linAt(
    [
      [0, "#ffe9ab"],
      [0.25, "#f0bf68"],
      [0.55, "#cf8a44"],
      [0.82, "#95552f"],
      [1, "#6a3622"],
    ],
    170,
    180,
    440,
    340,
  );
  const brassDark = s.linAt([[0, "#c8823f"], [1, "#5e3020"]], 0, 200, 0, 350);
  s.add(s.halo(300, 250, 210, "#ffd27a", 0.28, 0.45));
  s.add(
    pg(
      "M148 322 C146 232 212 170 300 170 C388 170 454 232 452 322 C432 338 406 336 388 322 C374 346 344 348 328 326 C316 345 284 345 272 326 C256 348 226 346 212 322 C194 336 168 338 148 322 Z",
      brass,
    ),
    // back rim shadow
    pg("M148 322 C168 342 194 342 212 322 C226 350 256 352 272 326 C284 348 316 348 328 326 C344 352 374 350 388 322 C406 340 432 342 452 322 C440 360 380 372 300 372 C220 372 160 360 148 322 Z", "#3d2018", 'opacity=".55"'),
    // dome seam panels
    sp("M214 202 C228 250 230 292 224 330", "#8a4a2a", 2.6, 'opacity=".55"'),
    sp("M386 202 C372 250 370 292 376 330", "#8a4a2a", 2.6, 'opacity=".55"'),
    sp("M196 238 C250 210 350 210 404 238", "#fff1c2", 2.4, 'opacity=".45"'),
    // big highlight
    pg("M196 262 C204 214 248 190 288 186 C252 204 222 232 214 274 Z", "#fff7da", 'opacity=".55"'),
    ellipse(356, 206, 22, 9, "#fff2c4", 'opacity=".4" transform="rotate(32 356 206)"'),
  );
  // inner ring band
  s.add(sp("M154 312 C190 330 242 336 300 336 C358 336 410 330 446 312", "#7a4026", 5, 'opacity=".7"'));
  // rivets around seam
  for (let i = 0; i < 11; i++) {
    const a = Math.PI * (1.08 + (i / 10) * 0.84);
    const rx = 300 + Math.cos(a) * 132;
    const ry = 300 + Math.sin(a) * 112;
    s.add(ci(rx, ry, 4.2, "#7a4026", 'opacity=".7"'), ci(rx - 1, ry - 1, 2.2, "#ffe6a8", 'opacity=".85"'));
  }

  // crown valve on top
  s.add(
    rr(286, 154, 28, 20, 5, "#b9723c"),
    rr(290, 156, 8, 18, 3, "#f2c16a", 'opacity=".7"'),
    `<ellipse cx="300" cy="150" rx="17" ry="6" fill="#e6ad55"/><ellipse cx="300" cy="147" rx="17" ry="5" fill="#ffe09a"/>`,
    sp("M300 143 L300 122", "#e6ad55", 5),
    ci(300, 116, 11, "#ffd87a"),
    ci(297, 113, 4, "#fff8de"),
  );
  s.add(s.halo(300, 116, 36, "#ffe6a0", 0.6, 0.4));

  // clock dial
  s.add(
    ci(300, 258, 58, "#5c3324"),
    ci(300, 258, 54, "#e8b25a"),
    ci(300, 258, 50, "#8a4a2a"),
    clockDial(s, 300, 258, 45, "#fff2d2", "#b9723c", "#4a2a1c", 302, 65, { ticks: 12, major: 3, rimW: 7 }),
    sp("M266 232 A42 42 0 0 1 292 215", "#ffffff", 3.5, 'opacity=".5"'),
  );
  // gears bolted on the bell
  s.add(
    gear(212, 290, 34, 10, "#e8b25a", "#6b3b28", 12),
    gear(392, 292, 27, 9, "#f0c272", "#74402a", 24),
    gear(236, 318, 15, 8, "#cf8a44", "#5a2f20", 5),
    gear(368, 320, 13, 7, "#cf8a44", "#5a2f20", 15),
    ci(212, 290, 4, "#ffefc0"),
    ci(392, 292, 3.4, "#ffefc0"),
  );
  // little pipes linking clock to gears
  s.add(
    sp("M246 270 C230 270 224 276 214 280", "#8a4a2a", 6),
    sp("M246 270 C230 270 224 276 214 280", "#f0c272", 2.2, 'opacity=".7"'),
    sp("M356 266 C372 268 380 276 390 280", "#8a4a2a", 6),
    sp("M356 266 C372 268 380 276 390 280", "#f0c272", 2.2, 'opacity=".7"'),
  );

  // ---- coral reef foreground ----
  const reefBack = "#123b4a";
  s.add(
    ridge([[0, 742], [90, 712], [190, 734], [300, 706], [420, 728], [520, 704], [600, 726]], reefBack, 820),
    ridge([[0, 772], [110, 748], [250, 766], [390, 742], [520, 760], [600, 748]], "#0d2c3c", 820),
  );
  // branching corals (left pink, right orange)
  const coral = (dx: number, dy: number, sc: number, c1: string, c2: string, flip = 1): string =>
    gp(
      `translate(${f(dx)} ${f(dy)}) scale(${f(sc * flip)} ${f(sc)})`,
      sp("M0 0 C-4 -34 6 -54 -2 -96 M-1 -44 C-22 -58 -34 -66 -42 -96 M0 -62 C20 -76 30 -86 34 -112 M-1 -80 C10 -92 16 -102 18 -122 M-26 -74 C-34 -84 -38 -94 -38 -106", c1, 13) +
        sp("M0 0 C-4 -34 6 -54 -2 -96 M-1 -44 C-22 -58 -34 -66 -42 -96 M0 -62 C20 -76 30 -86 34 -112 M-1 -80 C10 -92 16 -102 18 -122", c2, 4.5, 'opacity=".75"'),
    );
  s.add(coral(92, 690, 1.15, "#e0607a", "#ffb0b8", 1), coral(524, 700, 1.25, "#e8874a", "#ffd08a", -1));

  // tube anemones with glowing tips
  for (const [ax, ay, hh, c, tip] of [
    [168, 722, 54, "#2f8a80", "#9ff5e4"],
    [190, 716, 38, "#3b7f92", "#b8e6ff"],
    [458, 716, 58, "#7a3f8a", "#f0b8ff"],
    [480, 708, 40, "#3b7f92", "#b8e6ff"],
    [136, 728, 36, "#2f8a80", "#9ff5e4"],
  ] as const) {
    s.add(
      rr(ax - 8, ay - hh, 16, hh, 7, c),
      ellipse(ax, ay - hh, 10, 5, "#0e2c3a"),
      ci(ax, ay - hh - 3, 4.5, tip, 'opacity=".95"'),
      s.halo(ax, ay - hh - 3, 20, tip, 0.5, 0.4),
    );
  }
  // kelp ribbons
  for (const [kx, c, sw, phase] of [
    [36, "#1f6b5e", 12, 0.2],
    [58, "#2a8a70", 8, 1.6],
    [566, "#1f6b5e", 12, 2.2],
    [546, "#2a8a70", 8, 0.8],
  ] as const) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 5; i++) pts.push([kx + Math.sin(i * 1.2 + phase) * 18, 790 - i * 54]);
    s.add(sp(smoothPath(pts, 0.8), c, sw));
  }
  // little fish
  s.add(
    fish(112, 452, 62, "#ffcf6a", "#ff9260", { belly: "#fff1c2", eye: "#3a2a22", stripe: "#e86a4a" }),
    fish(506, 508, 54, "#8fe6dc", "#5fb8c8", { belly: "#e6fffb", eye: "#1f3540", flip: -1 }),
    fish(462, 596, 40, "#f09ab0", "#d86a8a", { belly: "#ffe0ea", eye: "#3a2a22", flip: -1, opacity: 0.9 }),
  );

  // sea star + shells on foreground reef
  s.add(
    gp(
      "translate(96 764) rotate(-14)",
      `<ellipse cx="0" cy="-16" rx="9" ry="18" fill="#ff8a9a"/><ellipse cx="0" cy="-16" rx="9" ry="18" fill="#ff8a9a" transform="rotate(72)"/><ellipse cx="0" cy="-16" rx="9" ry="18" fill="#ff8a9a" transform="rotate(144)"/><ellipse cx="0" cy="-16" rx="9" ry="18" fill="#ff8a9a" transform="rotate(216)"/><ellipse cx="0" cy="-16" rx="9" ry="18" fill="#ff8a9a" transform="rotate(288)"/><circle r="9" fill="#ffd0b0"/>`,
    ),
    ci(478, 762, 13, "#f2d2b0"),
    sp("M470 754 C474 764 482 766 486 756 M468 762 L488 762", "#b98a6a", 2, 'opacity=".6"'),
  );

  // bubbles rising
  s.add(
    bubble(474, 372, 13, "#bff4ff", 0.6),
    bubble(498, 322, 8, "#bff4ff", 0.5),
    bubble(452, 300, 6, "#ffe9b0", 0.55),
    bubble(122, 590, 10, "#bff4ff", 0.5),
    bubble(144, 546, 6, "#bff4ff", 0.45),
    bubble(520, 428, 9, "#bff4ff", 0.45),
    bubble(88, 350, 7, "#ffe9b0", 0.45),
  );

  s.add(
    sparkle(228, 178, 9, "#fff6d8", 0.9, 15),
    sparkle(422, 170, 7, "#fff6d8", 0.85, 30),
    sparkle(236, 520, 6, "#ffe6a0", 0.8, 10),
    sparkle(386, 560, 6, "#ffe6a0", 0.75, 20),
  );
  s.vignette(0.5, "#030b16");
}

/* ------------------------------------------------------------------ */
/* 248 — The Kite-Powered Bicycle                                      */
/* ------------------------------------------------------------------ */

export function card248(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#4ea8cd"],
      [0.35, "#84cfe0"],
      [0.62, "#c4ecdf"],
      [0.85, "#f7f2cf"],
      [1, "#fbe6b6"],
    ],
    320,
    0,
    300,
    800,
  );
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun
  s.add(s.halo(118, 138, 150, "#fff2b8", 0.75, 0.4), ci(118, 138, 44, "#fff6d2"), ci(118, 138, 34, "#fffbe8", 'opacity=".8"'));
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    s.add(sp(`M${f(118 + Math.cos(a) * 58)} ${f(138 + Math.sin(a) * 58)} L${f(118 + Math.cos(a) * 76)} ${f(138 + Math.sin(a) * 76)}`, "#fff6d2", 4, 'opacity=".55"'));
  }
  // clouds
  s.add(
    cloud(462, 150, 172, "#fff8e8", 0.92),
    cloud(474, 150, 118, "#ffe9d2", 0.5),
    cloud(72, 248, 128, "#fff6e2", 0.8),
    cloud(540, 306, 108, "#fdf3d8", 0.75),
    cloud(232, 92, 96, "#fff8ea", 0.65),
  );
  s.add(gull(286, 172, 1.0, "#fffdf2", 0.85), gull(330, 148, 0.7, "#fffdf2", 0.8), gull(510, 230, 0.8, "#f7ffe9", 0.8));

  // distant hills and windmill
  s.add(ridge([[0, 478], [110, 438], [232, 462], [356, 418], [482, 446], [600, 412]], "#9fd4bb", 820, { opacity: 0.85 }));
  s.add(ridge([[0, 506], [120, 474], [250, 494], [390, 462], [510, 486], [600, 468]], "#74b99b", 820, { opacity: 0.9 }));
  // tiny windmill on far hill
  s.add(
    gp(
      "translate(132 452)",
      poly([[-9, 0], [0, -38], [9, 0]], "#f7ecd2") +
        poly([[-11, 0], [0, -14], [11, 0]], "#c96a4a") +
        sp("M0 -36 L0 -58 M-20 -48 L20 -34 M-20 -34 L20 -48", "#f7ecd2", 4) +
        ci(0, -58, 3, "#c96a4a"),
    ),
  );
  // mid hills the bicycle rides over
  const hillMid = s.linAt([[0, "#6db67a"], [0.5, "#4f9a66"], [1, "#2f7354"]], 0, 520, 0, 760);
  s.add(ridge([[-30, 624], [70, 586], [190, 548], [330, 534], [470, 552], [560, 580], [630, 600]], hillMid, 820));
  // winding pale lane on the hill
  s.add(
    pg("M-20 706 C 90 664 210 630 332 610 C 452 592 540 594 630 576 L630 606 C 540 624 462 624 344 642 C 232 658 118 692 12 736 Z", "#f4e2b4", 'opacity=".65"'),
  );
  // little round trees on the ridge
  s.add(
    roundTree(58, 598, 34, 30, "#5a3d2e", "#3f8a5e", "#7fc27a", "#ffd166"),
    roundTree(552, 588, 40, 34, "#5a3d2e", "#357c5a", "#6fb86f", "#ff9a8a"),
    roundTree(508, 574, 26, 24, "#5a3d2e", "#4a9668", "#8ccf82"),
  );

  // ---- kite ----
  // ribbon tail
  s.add(
    sp("M400 300 C 360 340 322 300 288 334 C 252 370 244 418 196 430 C 168 438 150 462 140 486", "#fff3d6", 4.5),
    poly([[330, 318], [316, 336], [340, 338]], "#ffd166"),
    poly([[292, 334], [284, 356], [306, 348]], "#7fd4c8"),
    poly([[238, 394], [226, 412], [250, 414]], "#ffd166"),
    poly([[196, 432], [180, 446], [202, 454]], "#7fd4c8"),
    poly([[156, 464], [142, 474], [150, 490]], "#ff8f7a"),
  );
  // kite strings to bicycle
  s.add(
    sp("M398 298 C 392 356 380 408 376 462", "#fff8e0", 2.6, 'opacity=".9"'),
    sp("M338 206 C 272 286 218 390 178 514", "#fff8e0", 2.4, 'opacity=".8"'),
    sp("M344 196 C 288 274 238 366 204 484", "#fff8e0", 1.6, 'opacity=".55"'),
  );
  const kite = gp(
    "translate(426 202) rotate(-9)",
    // string cross
    sp("M0 -104 L0 116 M-78 -2 L80 -6", "#e8c890", 2.8, 'opacity=".8"') +
      // four facets
      poly([[0, -108], [82, -4], [0, -2]], "#ff9a7a") +
      poly([[0, -108], [-80, 2], [0, -2]], "#ffd97a") +
      poly([[0, -2], [82, -4], [0, 114]], "#e2554a") +
      poly([[0, -2], [-80, 2], [0, 114]], "#c93f52") +
      // spars and highlight
      sp("M0 -100 L0 104 M-72 0 L74 -4", "#fff3d6", 2.2, 'opacity=".55"') +
      poly([[0, -108], [82, -4], [0, -2]], "#ffffff", 'opacity=".14"') +
      ci(0, -104, 5, "#ffe6a0") +
      ci(0, 110, 4, "#ffe6a0"),
  );
  s.add(s.halo(426, 202, 150, "#ffd27a", 0.25, 0.45), kite);
  // wind streaks
  s.add(
    sp("M92 210 C 150 190 196 198 248 184", "#ffffff", 5, 'opacity=".55"'),
    sp("M56 300 C 124 282 172 290 224 272", "#ffffff", 4, 'opacity=".45"'),
    sp("M486 346 C 520 334 552 338 590 322", "#ffffff", 4, 'opacity=".5"'),
  );

  // ---- bicycle + child ----
  // rear dust puffs
  s.add(
    ci(96, 590, 20, "#fff3d0", 'opacity=".5"'),
    ci(122, 572, 15, "#fff3d0", 'opacity=".55"'),
    ci(72, 612, 14, "#fff3d0", 'opacity=".45"'),
    ci(144, 604, 9, "#fff3d0", 'opacity=".5"'),
    sp("M40 566 C 84 550 122 556 158 542", "#ffffff", 4, 'opacity=".55"'),
    sp("M28 616 C 70 606 96 612 124 602", "#ffffff", 3.5, 'opacity=".5"'),
  );

  // ground shadow
  s.add(ellipse(296, 630, 170, 18, "#1f4a44", 'opacity=".28"'));

  // wheels
  const wheel = (cx: number, cy: number, r: number): string => {
    let g = "";
    g += ci(cx, cy, r, "#2c3440");
    g += ci(cx, cy, r - 9, "#e9f2e2", 'opacity=".0"');
    g += `<circle cx="${cx}" cy="${cy}" r="${r - 8}" fill="none" stroke="#f7ead0" stroke-width="4"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="${r - 3}" fill="none" stroke="#3d4a56" stroke-width="2.5" opacity=".5"/>`;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.15;
      g += sp(`M${f(cx + Math.cos(a) * 8)} ${f(cy + Math.sin(a) * 8)} L${f(cx + Math.cos(a) * (r - 9))} ${f(cy + Math.sin(a) * (r - 9))}`, "#f7ead0", 2.2, 'opacity=".9"');
    }
    g += ci(cx, cy, 10, "#e6a94e") + ci(cx, cy, 4.5, "#5a3a28");
    return g;
  };
  s.add(wheel(204, 562, 55), wheel(388, 556, 55));

  // frame
  const red = "#d94f45";
  const redHi = "#f2795f";
  s.add(
    // rear rack
    sp("M176 512 L280 496 M176 512 L204 562 M240 506 L204 562", "#3d4a56", 4.5),
    rr(158, 504, 46, 10, 4, "#e6a94e"),
    // chain & crank
    sp("M204 562 L294 562", "#3d4a56", 3.5, 'stroke-dasharray="3 5"'),
    ci(294, 562, 15, "#3d4a56"),
    ci(294, 562, 9, "#e6a94e"),
    sp("M294 562 L280 582 M294 562 L312 544", "#f7ead0", 4.5),
    rr(268, 578, 22, 8, 3, "#3d4a56"),
    rr(304, 534, 22, 8, 3, "#3d4a56"),
    // frame tubes
    sp("M204 562 L262 490 L294 562 Z", red, 9),
    sp("M262 490 L366 482 L294 562", red, 9),
    sp("M366 482 L388 556", red, 8),
    sp("M262 490 L258 476", "#3d4a56", 6),
    sp("M204 562 L262 490 L366 482", redHi, 2.6, 'opacity=".7"'),
    // saddle
    `<ellipse cx="256" cy="474" rx="24" ry="8" fill="#5a3a28" transform="rotate(-6 256 474)"/>`,
    `<ellipse cx="252" cy="472" rx="15" ry="4" fill="#8a5a3a" transform="rotate(-6 252 472)"/>`,
    // handlebar
    sp("M366 482 L366 456", "#3d4a56", 6),
    sp("M366 458 C 376 448 390 448 396 456 M366 458 C 356 450 346 452 340 460", "#f2e6cc", 5),
    ci(396, 456, 5, "#8a5a3a"),
    ci(340, 460, 5, "#8a5a3a"),
    // front lantern lamp
    rr(380, 470, 14, 16, 5, "#ffe08a"),
    rr(378, 468, 18, 5, 2, "#e6a94e"),
  );
  s.add(s.halo(388, 478, 30, "#ffe6a0", 0.55, 0.4));

  // child
  s.add(
    // far leg
    sp("M274 494 C 292 506 302 520 300 536", "#2f5a80", 15),
    sp("M300 536 L288 560", "#2f5a80", 13),
    `<ellipse cx="292" cy="566" rx="13" ry="7" fill="#3a2a3a" transform="rotate(-16 292 566)"/>`,
    // near leg
    sp("M268 498 C 286 512 296 528 302 544", "#3f6f9a", 16),
    sp("M302 544 L312 556", "#3f6f9a", 13),
    `<ellipse cx="316" cy="560" rx="14" ry="7.5" fill="#3a2a3a" transform="rotate(10 316 560)"/>`,
    // torso leaning forward
    pg("M258 494 C 258 470 272 452 294 446 C 308 444 318 456 314 472 C 310 492 296 504 278 504 C 266 506 258 502 258 494 Z", "#f2b544"),
    pg("M276 458 C 284 448 296 446 304 450 C 296 456 288 462 282 472 Z", "#ffd97a", 'opacity=".8"'),
    // scarf streaming back
    pg("M282 448 C 252 434 226 450 196 430 C 216 456 238 464 270 462 Z", "#f26a54"),
    pg("M270 462 C 244 460 222 470 200 490 C 226 482 248 478 274 472 Z", "#e2554a"),
    // arms to handlebar
    sp("M300 462 C 330 456 356 452 378 456", "#f2b544", 13),
    sp("M306 470 C 334 470 360 464 386 462", "#e09a34", 11),
    ci(380, 457, 7.5, "#ffd7b5"),
    ci(388, 463, 7, "#ffd7b5"),
    // head
    ci(298, 426, 19, "#ffd7b5"),
    // hair
    pg("M280 422 C 280 406 300 398 314 408 C 322 414 320 426 312 430 C 304 420 290 418 280 422 Z", "#6b3f2e"),
    // cap
    pg("M276 418 C 280 396 304 388 322 398 C 328 402 330 410 328 416 C 314 408 294 410 282 422 Z", "#2f8f8a"),
    `<ellipse cx="320" cy="412" rx="16" ry="6" fill="#267a76" transform="rotate(-8 320 412)"/>`,
    // goggles on cap
    `<circle cx="298" cy="402" r="8" fill="#cfeef2" stroke="#e6a94e" stroke-width="3.5"/><circle cx="314" cy="399" r="7" fill="#cfeef2" stroke="#e6a94e" stroke-width="3.5"/>`,
    sp("M305 400 L307 399", "#e6a94e", 3),
    // face details
    ci(304, 427, 2.2, "#2a2238"),
    sp("M300 435 Q 305 439 310 434", "#b5554a", 2.2),
    ci(294, 434, 3.5, "#ff9a9a", 'opacity=".55"'),
  );
  // scarf fluttering near neck
  s.add(sp("M270 446 C 254 436 242 438 230 426", "#ffb08a", 3, 'opacity=".6"'));

  // tiny flag on rear rack
  s.add(
    sp("M176 510 L176 474", "#5a3a28", 3.5),
    poly([[176, 476], [206, 482], [176, 492]], "#ffd166"),
  );

  // ---- foreground hill, grass, flowers ----
  const fg = s.linAt([[0, "#3d8a5c"], [0.5, "#2c6e50"], [1, "#173f3c"]], 0, 690, 0, 800);
  s.add(ridge([[-20, 742], [80, 716], [190, 732], [300, 706], [420, 726], [520, 704], [630, 724]], fg, 820));
  for (const [gx, gy, gs] of [
    [28, 764, 34],
    [92, 748, 26],
    [166, 760, 30],
    [464, 750, 28],
    [528, 760, 34],
    [586, 748, 26],
    [376, 764, 22],
  ] as const) {
    s.add(grassTuft(gx, gy, gs, "#1f5044"));
  }
  s.add(
    wildflower(56, 766, 52, 12, "#fff3d6", "#ffd166", "#276453", 6, 4),
    wildflower(118, 754, 40, 10, "#ff8f9a", "#ffe08a", "#276453", 6, -4),
    wildflower(500, 762, 50, 12, "#ffd166", "#e8874a", "#276453", 7, 4),
    wildflower(560, 754, 42, 10, "#ffb3c1", "#ffe08a", "#276453", 6, -3),
    wildflower(584, 776, 34, 8, "#fff3d6", "#ffd166", "#276453", 5, 2),
    wildflower(410, 770, 34, 8, "#9fd8e8", "#ffe08a", "#276453", 6, 3),
  );
  s.add(sparkle(330, 250, 8, "#fff8dc", 0.8, 12), sparkle(520, 260, 6, "#fff8dc", 0.7, 20), sparkle(152, 332, 6, "#fff8dc", 0.65, 8));
  s.vignette(0.3, "#12243a");
}

/* ------------------------------------------------------------------ */
/* 249 — The Mechanical Snail                                          */
/* ------------------------------------------------------------------ */

export function card249(s: Scene): void {
  const bg = s.linAt(
    [
      [0, "#ffeccd"],
      [0.38, "#fbd9a8"],
      [0.7, "#f3c184"],
      [1, "#e0a06c"],
    ],
    300,
    0,
    300,
    800,
  );
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(472, 132, 230, "#fff0b0", 0.7, 0.4), ci(472, 132, 40, "#fff6d4"), ci(472, 132, 30, "#fffbe8", 'opacity=".8"'));
  s.add(
    lightShaft(s, [[520, -20], [610, -20], [430, 480], [250, 480]], "#fff3c8", 0.26, 12),
    lightShaft(s, [[380, -20], [430, -20], [310, 400], [210, 400]], "#fff8dc", 0.16, 10),
  );
  // drifting motes
  s.add(scatter(24901, 34, [20, 40, 580, 420], ["#fff6d8", "#ffe6a0", "#ffffff"], 1, 3.4, 0.25, 0.7));

  // distant hedges
  s.add(
    s.halo(300, 430, 300, "#d8f0b0", 0.35, 0.45),
    ridge([[0, 468], [90, 424], [200, 446], [330, 412], [460, 440], [600, 416]], "#b4d598", 820, { opacity: 0.85 }),
  );
  for (const [bx, by, br, c] of [
    [40, 430, 86, "#a6cf8c"],
    [140, 418, 78, "#98c682"],
    [252, 408, 84, "#a6cf8c"],
    [370, 420, 76, "#93c07e"],
    [480, 410, 88, "#a6cf8c"],
    [576, 430, 74, "#8fbc7a"],
  ] as const) {
    s.add(ci(bx, by, br, c, 'opacity=".92"'));
  }
  // mid hedge
  s.add(
    ridge([[0, 528], [100, 494], [220, 512], [330, 486], [450, 508], [600, 482]], "#6fa571", 820),
    ridge([[0, 560], [130, 536], [260, 552], [400, 530], [600, 548]], "#4f8762", 820),
  );
  // hedge blossoms
  for (const [fx, fy, fc] of [
    [52, 470, "#fff2c8"],
    [88, 452, "#ffb8c8"],
    [176, 486, "#fff2c8"],
    [310, 462, "#ffd9e0"],
    [346, 496, "#fff2c8"],
    [422, 478, "#ffb8c8"],
    [512, 470, "#fff2c8"],
    [556, 500, "#ffd9e0"],
  ] as const) {
    s.add(ci(fx, fy, 6, fc, 'opacity=".85"'), ci(fx, fy, 2.4, "#f0b85a"));
  }
  // hanging vine from top-left corner
  s.add(
    sp("M-10 60 C 40 90 56 150 42 224", "#4f8a5c", 6),
    sp("M42 224 C 36 258 54 282 48 310", "#4f8a5c", 4.5),
  );
  for (const [lx, ly, la, ls] of [
    [16, 92, 30, 44],
    [58, 128, 100, 40],
    [20, 158, 150, 42],
    [70, 190, 60, 38],
    [28, 236, 120, 40],
    [66, 270, 50, 34],
    [42, 310, 100, 30],
  ] as const) {
    s.add(leaf(lx, ly, ls, la, "#5e9a68", "#a8d8a8"));
  }
  for (const [wx, wy, wr, wc] of [
    [94, 100, 8, "#ffd9e0"],
    [108, 112, 7, "#fff2c8"],
    [82, 116, 7, "#ffb8c8"],
    [118, 132, 8, "#ffd9e0"],
    [96, 142, 7, "#fff2c8"],
    [128, 158, 8, "#ffb8c8"],
    [108, 172, 7, "#ffd9e0"],
    [138, 190, 7, "#fff2c8"],
    [118, 204, 8, "#ffb8c8"],
    [148, 222, 6, "#ffd9e0"],
    [128, 238, 7, "#fff2c8"],
  ] as const) {
    s.add(ci(wx, wy, wr, wc, 'opacity=".92"'), ci(wx - 1, wy - 1, wr * 0.35, "#ffffff", 'opacity=".6"'));
  }

  // ---- ground: lawn and winding stone path ----
  const lawn = s.linAt([[0, "#79b26c"], [0.45, "#5e9a5e"], [1, "#33684e"]], 0, 560, 0, 800);
  s.add(ridge([[-20, 640], [90, 600], [220, 618], [350, 596], [480, 616], [640, 592]], lawn, 820));
  const pathG = s.linAt([[0, "#f7e2ba"], [0.5, "#eac89a"], [1, "#cfa070"]], 0, 610, 0, 800);
  s.add(
    pg(
      "M-20 812 L-20 708 C 70 668 170 656 268 648 C 384 638 470 630 630 604 L630 646 C 500 668 414 678 314 692 C 212 706 118 736 44 792 L44 812 Z",
      pathG,
    ),
  );
  // path edge highlight & stones
  s.add(sp("M-18 708 C 74 668 172 656 268 648 C 384 638 470 630 628 606", "#fff3d6", 4, 'opacity=".6"'));
  for (const [sx, sy, srx, sry, rot] of [
    [70, 730, 34, 12, -12],
    [150, 692, 30, 10, -8],
    [236, 664, 36, 11, -6],
    [470, 650, 32, 10, -6],
    [552, 634, 28, 9, -8],
    [56, 778, 38, 13, -10],
    [336, 680, 26, 8, -5],
    [120, 760, 26, 9, -8],
  ] as const) {
    s.add(`<ellipse cx="${sx}" cy="${sy}" rx="${srx}" ry="${sry}" fill="#f9ead0" opacity=".65" transform="rotate(${rot} ${sx} ${sy})"/>`);
  }

  // ---- metallic flower trail behind the snail ----
  const metalFlower = (x: number, y: number, sc: number, petal: string, lean: number): string => {
    const hx = x + lean;
    const hy = y - 58 * sc;
    let g = sp(`M${f(x)} ${f(y)} C${f(x + lean * 0.3)} ${f(y - 20 * sc)} ${f(x + lean * 0.8)} ${f(y - 38 * sc)} ${f(hx)} ${f(hy)}`, "#6fbfb0", 4.2 * sc);
    g += gp(
      `translate(${f(hx)} ${f(hy)}) scale(${f(sc)})`,
      [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-13" rx="7.5" ry="12" fill="${petal}" transform="rotate(${a})"/>`).join("") +
        gear(0, 0, 11, 8, "#f0bf5e", "#7a4a2a", 10) +
        ci(0, 0, 3.5, "#fff3c8"),
    );
    return g;
  };
  s.add(
    metalFlower(58, 774, 1.0, "#ffd0da", -4),
    metalFlower(94, 740, 1.08, "#fff2c8", 5),
    metalFlower(128, 704, 0.96, "#c9e6f0", -4),
    metalFlower(156, 672, 0.84, "#ffd0da", 4),
  );
  for (const [fx, fy] of [
    [58, 714],
    [94, 680],
    [128, 644],
    [156, 612],
  ] as const) {
    s.add(s.halo(fx, fy, 24, "#ffe6a0", 0.55, 0.4), sparkle(fx + 9, fy - 4, 5, "#fffbe8", 0.9, 12));
  }

  // ---- snail shadow ----
  s.add(ellipse(318, 664, 190, 18, "#6a4428", 'opacity=".24"'));

  // ---- wind-up key behind the shell ----
  s.add(s.halo(408, 302, 62, "#ffd27a", 0.45, 0.42), windKey(360, 362, 0.98, 40, "#f0bf5e", "#6a3c2a", "#b9723c"));

  // ---- shell ----
  s.add(
    s.halo(316, 470, 190, "#ffd27a", 0.3, 0.45),
    gear(316, 470, 137, 18, "#b9713f", "#63341f", 5),
    ci(316, 470, 118, s.radAt([[0, "#ffe9a8"], [0.42, "#eab05c"], [0.78, "#b56a3a"], [1, "#7a3f28"]], 276, 414, 190)),
    `<circle cx="316" cy="470" r="116" fill="none" stroke="#6f3a24" stroke-width="5" opacity=".5"/>`,
    `<circle cx="316" cy="470" r="107" fill="none" stroke="#ffe6a0" stroke-width="2.6" opacity=".55"/>`,
  );
  // rivets around shell rim
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.2;
    const rx = 316 + Math.cos(a) * 111;
    const ry = 470 + Math.sin(a) * 111;
    s.add(ci(rx, ry, 3.6, "#7a4026", 'opacity=".75"'), ci(rx - 1, ry - 1, 1.8, "#ffe6a8", 'opacity=".9"'));
  }
  // clock in the shell
  s.add(
    ci(316, 470, 92, "#5a301f"),
    ci(316, 470, 88, "#e8b25a"),
    clockDial(s, 316, 470, 80, "#123c46", "#c9883f", "#ffe8a8", 42, 252, { ticks: 12, major: 3, rimW: 12 }),
    sp("M262 428 A76 76 0 0 1 320 394", "#bff2ee", 5, 'opacity=".4"'),
    sp("M352 532 A76 76 0 0 1 372 498", "#0c2c36", 4, 'opacity=".5"'),
  );
  // side gears bolted on the shell
  s.add(
    gear(222, 520, 27, 9, "#e8b25a", "#6b3b28", 20),
    gear(410, 528, 22, 8, "#f0c272", "#74402a", 12),
    gear(240, 554, 13, 7, "#cf8a44", "#5a2f20", 5),
    ci(222, 520, 3.6, "#ffefc0"),
    ci(410, 528, 3, "#ffefc0"),
  );

  // ---- snail body ----
  const bodyG = s.linAt(
    [
      [0, "#ffe3a0"],
      [0.3, "#e8ae5a"],
      [0.62, "#c07a3e"],
      [1, "#7c4328"],
    ],
    140,
    500,
    480,
    670,
  );
  s.add(
    pg(
      "M118 640 C 104 612 128 592 166 596 C 232 604 336 622 424 600 C 450 590 476 592 492 606 C 514 628 492 656 444 662 C 360 674 224 670 160 660 C 134 656 122 648 118 640 Z",
      bodyG,
    ),
    // foot skirt and seams
    pg("M118 640 C 150 664 250 676 340 670 C 420 666 470 656 492 634 C 498 654 470 668 432 672 C 350 682 226 678 158 666 C 136 660 122 650 118 640 Z", "#6a3a24", 'opacity=".55"'),
    sp("M150 616 C 232 624 336 636 424 616", "#ffe8a8", 3, 'opacity=".55"'),
    sp("M164 634 C 240 646 344 650 430 636", "#7a4328", 3, 'opacity=".5"'),
    // tail curl
    sp("M126 632 C 104 622 94 602 106 590", "#b9713f", 7),
  );
  // rivets along body
  for (let i = 0; i < 7; i++) {
    const bx = 172 + i * 38;
    const by = 637 + Math.sin((i / 6) * Math.PI) * 9;
    s.add(ci(bx, by, 3.8, "#7a4026", 'opacity=".7"'), ci(bx - 1, by - 1, 1.8, "#ffe6a8", 'opacity=".85"'));
  }
  // ---- neck and head ----
  s.add(
    pg(
      "M414 608 C 432 574 446 538 462 510 C 472 488 498 476 520 486 C 544 498 544 528 526 548 C 510 566 494 578 484 602 C 480 612 472 622 458 624 C 440 624 422 618 414 608 Z",
      bodyG,
    ),
    sp("M462 512 C 470 538 462 566 448 596", "#fff0bc", 4, 'opacity=".5"'),
    sp("M500 490 C 522 498 526 524 512 542", "#7a4328", 3.5, 'opacity=".45"'),
    // smile & cheek
    sp("M488 538 Q 500 550 514 540", "#5c3324", 3.2),
    ci(520, 530, 5.5, "#ff9a9a", 'opacity=".55"'),
    ci(474, 536, 2.4, "#7a4026", 'opacity=".6"'),
  );
  // eye stalks
  s.add(
    sp("M488 490 C 478 466 472 448 474 434", "#a86236", 6.5),
    sp("M488 490 C 478 466 472 448 474 434", "#f0bf6a", 2.4, 'opacity=".7"'),
    sp("M514 486 C 522 462 530 448 538 438", "#a86236", 6.5),
    sp("M514 486 C 522 462 530 448 538 438", "#f0bf6a", 2.4, 'opacity=".7"'),
    ci(473, 428, 13, "#b9713f"),
    ci(473, 428, 9, "#143a44"),
    ci(473, 428, 5.5, "#7fe6dc"),
    ci(471, 426, 2.2, "#ffffff"),
    ci(540, 432, 13, "#b9713f"),
    ci(540, 432, 9, "#143a44"),
    ci(540, 432, 5.5, "#7fe6dc"),
    ci(538, 430, 2.2, "#ffffff"),
  );
  s.add(s.halo(473, 428, 22, "#9ff5e4", 0.45, 0.4), s.halo(540, 432, 22, "#9ff5e4", 0.45, 0.4));
  // tiny steam puff from a rear vent on the shell
  s.add(
    rr(188, 406, 20, 14, 5, "#b9713f"),
    rr(194, 388, 8, 20, 3, "#8a4f2e"),
    sp("M198 384 C 184 366 208 352 194 332 C 184 316 198 302 194 288", "#fff6e0", 9, 'opacity=".55"'),
  );

  // ---- foreground foliage & flowers ----
  s.add(
    leaf(-18, 818, 116, -48, "#3f7f5a", "#8fcf9a"),
    leaf(-10, 808, 94, -18, "#4a9266", "#a8dca8"),
    leaf(14, 824, 102, -72, "#2f6f52", "#7fc08a"),
    leaf(616, 812, 150, -128, "#3f7f5a", "#8fcf9a"),
    leaf(606, 796, 124, -100, "#4a9266", "#a8dca8"),
    leaf(584, 818, 132, -152, "#2f6f52", "#7fc08a"),
    leaf(520, 812, 108, -118, "#57a06c", "#b0e0b0"),
  );
  s.add(
    wildflower(566, 772, 74, 15, "#fff3d6", "#ffd166", "#2f6f52", 6, -4),
    wildflower(606, 742, 56, 12, "#ffb3c1", "#ffe08a", "#2f6f52", 6, -2),
    wildflower(24, 748, 44, 10, "#ffd166", "#e8874a", "#2f6f52", 7, 4),
    wildflower(524, 786, 42, 10, "#ff9a9a", "#ffe08a", "#2f6f52", 6, 3),
  );
  // little brass butterfly near the sun
  s.add(
    gp(
      "translate(432 238) rotate(-14)",
      `<ellipse cx="-10" cy="-4" rx="12" ry="8" fill="#ffb8c8" opacity=".9" transform="rotate(-30 -10 -4)"/><ellipse cx="10" cy="-4" rx="12" ry="8" fill="#ffd9e0" opacity=".9" transform="rotate(30 10 -4)"/><ellipse cx="-8" cy="6" rx="8" ry="6" fill="#ffe9a8" opacity=".9" transform="rotate(24 -8 6)"/><ellipse cx="8" cy="6" rx="8" ry="6" fill="#ffb8c8" opacity=".9" transform="rotate(-24 8 6)"/><rect x="-1.6" y="-9" width="3.2" height="18" rx="1.6" fill="#6b3b28"/>`,
    ),
  );
  s.add(sparkle(226, 212, 8, "#fff8dc", 0.8, 12), sparkle(360, 262, 6, "#fff8dc", 0.7, 20), sparkle(98, 302, 6, "#fff8dc", 0.6, 10));
  s.vignette(0.32, "#4a2416");
}

/* ------------------------------------------------------------------ */
/* 250 — The Dream Elevator                                            */
/* ------------------------------------------------------------------ */

export function card250(s: Scene): void {
  const bg = s.linAt(
    [
      [0, "#0b0f2c"],
      [0.3, "#1a1f52"],
      [0.58, "#2d3476"],
      [0.8, "#4a4a98"],
      [1, "#6d5cab"],
    ],
    300,
    0,
    300,
    800,
  );
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(25001, 70, [0, 0, 600, 610], ["#fff6d8", "#ffe6a0", "#bcd4ff", "#e6d6ff"], { rMax: 1.9, sparkle: 0.22, sparkleR: 6, color: "#fff8e0" }));
  // milky glow band
  s.add(s.halo(180, 240, 230, "#6a6ad8", 0.22, 0.45), s.halo(430, 360, 200, "#b36ad8", 0.18, 0.45));

  // crescent moon top-right
  s.add(
    s.halo(456, 132, 120, "#ffe6a0", 0.55, 0.4),
    crescent(456, 132, 46, "#ffe6a0", -24),
    crescent(456, 132, 38, "#fff3c8", -24, 0.65),
  );

  // far clouds
  s.add(
    cloud(96, 300, 136, "#3f4388", 0.75),
    cloud(520, 300, 128, "#454a92", 0.7),
    cloud(90, 560, 160, "#5a56a0", 0.8),
    cloud(540, 560, 160, "#5a56a0", 0.8),
    cloud(452, 470, 110, "#6b62b0", 0.5),
    cloud(140, 440, 100, "#6b62b0", 0.45),
  );

  // top pulley wheel and cable
  const cable = sp("M291 800 L291 86", "#e6a94e", 4.5) + sp("M309 800 L309 86", "#e6a94e", 4.5) + sp("M293 800 L293 86", "#ffe9a8", 1.8, 'opacity=".8"') + sp("M307 800 L307 86", "#ffe9a8", 1.8, 'opacity=".8"');
  s.add(cable);
  for (let y = 120; y < 760; y += 26) {
    s.add(sp(`M291 ${y} L309 ${y + 6}`, "#b9713c", 2, 'opacity=".65"'));
  }
  s.add(
    s.halo(300, 74, 76, "#ffd27a", 0.45, 0.4),
    gear(300, 76, 38, 12, "#e6a94e", "#3a2438", 0, 1),
    ci(300, 76, 16, "#b9713c"),
    ci(300, 76, 8, "#ffe6a0"),
    // tiny top anchor
    sp("M300 40 L300 22", "#e6a94e", 4),
    sparkle(300, 20, 8, "#fff6d8", 0.9, 0),
  );

  // bottom cloud bank (back)
  s.add(
    cloudBank(716, 20, 160, "#3f3f86", 0.4, 820, 0.95),
    cloud(120, 760, 300, "#4a4a98", 1),
    cloud(486, 772, 320, "#4a4a98", 1),
    cloud(300, 742, 280, "#5b57aa", 1),
  );

  // elevator shaft brackets / side guide rails faint
  s.add(sp("M212 760 L212 300", "#8a86c8", 3, 'opacity=".25"'), sp("M388 760 L388 300", "#8a86c8", 3, 'opacity=".25"'));

  // ---- elevator car ----
  // warm interior halo
  s.add(s.halo(300, 452, 190, "#ffcf7a", 0.35, 0.45));
  // car shadow on cable behind
  rr(286, 290, 28, 30, 6, "#b9713c");
  rr(290, 294, 8, 22, 4, "#ffe09a", 'opacity=".7"');
  // roof dome
  const brassV = s.linAt([[0, "#ffe9a8"], [0.3, "#eab35c"], [0.65, "#c07c3e"], [1, "#7c4528"]], 220, 300, 380, 360);
  const brassH = s.linAt([[0, "#ffe9a8"], [0.35, "#e8b25a"], [0.7, "#b9713c"], [1, "#7c4528"]], 0, 0, 1, 0.2);
  s.add(
    pg("M226 354 C 226 314 260 296 300 296 C 340 296 374 314 374 354 Z", brassV),
    sp("M260 340 C 262 318 280 304 300 302", "#fff4c8", 3.4, 'opacity=".6"'),
    sp("M300 302 L300 348", "#7c4528", 2.4, 'opacity=".45"'),
    // curly roof ornaments
    sp("M232 340 C 214 330 208 344 218 352 M368 340 C 386 330 392 344 382 352", "#e6a94e", 5),
    // roof eave
    rr(212, 346, 176, 18, 9, brassH),
    rr(216, 349, 168, 5, 2.5, "#fff0bc", 'opacity=".55"'),
    // glass shell
    rr(218, 362, 164, 238, 14, "#0e2044", 'opacity=".88"'),
  );
  const glass = s.linAt(
    [
      [0, "#bff4f0", 0.42],
      [0.4, "#6fd0dc", 0.16],
      [0.75, "#3f8fc0", 0.22],
      [1, "#7fd8e0", 0.48],
    ],
    218,
    362,
    382,
    600,
  );
  s.add(rr(220, 364, 160, 234, 12, glass));

  // interior light
  s.add(s.halo(296, 442, 92, "#ffd27a", 0.6, 0.42));
  // back wall pattern inside: tiny stars
  s.add(scatter(25002, 12, [244, 384, 356, 500], ["#ffe6a0", "#bff4f0", "#ffc2d8"], 1, 2.4, 0.3, 0.75));

  // button panel on right
  s.add(
    rr(342, 398, 26, 78, 9, "#7c4528"),
    rr(345, 401, 20, 72, 7, "#e8b25a"),
    rr(348, 405, 14, 20, 4, "#123048"),
  );
  for (const [by, bc] of [
    [432, "#ffe08a"],
    [443, "#7fe6dc"],
    [454, "#ff9ab8"],
    [465, "#ffe08a"],
  ] as const) {
    s.add(ci(355, by, 4.2, bc), ci(354, by - 1, 1.5, "#ffffff", 'opacity=".85"'));
  }
  // miniature gauge dial above buttons
  s.add(ci(355, 414, 5, "#fff2cc"), sp("M355 414 L358 411", "#7c4528", 1.6));

  // ---- bellhop mouse ----
  // tail
  s.add(sp("M262 566 C 242 572 236 552 246 542", "#c9b8e0", 4.5));
  // legs & shoes
  s.add(
    `<ellipse cx="282" cy="590" rx="13" ry="6.5" fill="#2e2a4a"/><ellipse cx="308" cy="590" rx="13" ry="6.5" fill="#2e2a4a"/>`,
    sp("M284 574 L282 586 M306 574 L308 586", "#4a456e", 9),
  );
  // coat body
  s.add(
    pg("M270 570 C 264 544 268 518 290 510 C 312 516 318 544 314 570 C 300 578 282 578 270 570 Z", "#c9485a"),
    pg("M290 514 C 304 518 310 544 306 570 C 300 574 292 575 286 574 C 288 548 286 528 290 514 Z", "#e8b25a", 'opacity=".28"'),
    sp("M266 554 C 280 568 300 570 316 556", "#7c2a3c", 6),
    // brass buttons
    ci(286, 530, 3.2, "#ffe08a"),
    ci(285, 544, 3.2, "#ffe08a"),
    ci(284, 558, 3.2, "#ffe08a"),
    // tiny bow tie / collar
    poly([[280, 512], [290, 518], [280, 524]], "#fff3d6"),
    poly([[300, 512], [290, 518], [300, 524]], "#f0d2a8"),
  );
  // arm to lever
  s.add(
    sp("M308 528 C 326 530 338 540 346 550", "#c9485a", 10),
    ci(348, 551, 7, "#f2e6f6"),
  );
  // left arm holding little lantern
  s.add(
    sp("M272 528 C 258 536 248 548 244 560", "#c9485a", 10),
    ci(243, 562, 6.5, "#f2e6f6"),
    sp("M243 568 L243 578", "#e8b25a", 2.4),
    s.halo(243, 592, 26, "#ffd27a", 0.7, 0.4),
    rr(235, 578, 16, 22, 5, "#ffd97a", 'opacity=".85"'),
    rr(233, 576, 20, 5, 2, "#b9713c"),
    ci(243, 590, 4, "#fff8dc"),
  );
  // head
  s.add(
    ci(290, 498, 22, "#bdb6dc"),
    ellipse(286, 504, 12, 10, "#e6e0f4"),
    // ears
    ci(266, 478, 16, "#bdb6dc"),
    ci(266, 478, 10, "#ffb3c8"),
    ci(314, 478, 16, "#bdb6dc"),
    ci(314, 478, 10, "#ffb3c8"),
    // bellhop pillbox cap
    pg("M268 474 C 272 454 308 454 312 474 Z", "#c9485a"),
    rr(264, 470, 52, 8, 4, "#ffe08a"),
    rr(282, 450, 16, 8, 4, "#e8b25a"),
    sp("M290 450 L290 440", "#ffe08a", 3),
    ci(290, 438, 3.6, "#ffe08a"),
    // face
    ci(281, 498, 2.4, "#241f3a"),
    ci(299, 498, 2.4, "#241f3a"),
    ci(290, 505, 3.4, "#ff9ab8"),
    sp("M283 510 Q 290 514 297 510", "#7c3a4a", 2),
    sp("M276 503 L266 501 M276 507 L267 509 M304 503 L314 501 M304 507 L313 509", "#f2ecff", 1.4, 'opacity=".7"'),
    ci(276, 504, 3.4, "#ff9ab8", 'opacity=".5"'),
    ci(304, 504, 3.4, "#ff9ab8", 'opacity=".5"'),
  );
  // lever
  s.add(
    sp("M350 588 L358 534", "#c9883f", 5.5),
    sp("M350 588 L358 534", "#ffe6a0", 1.8, 'opacity=".7"'),
    ci(359, 530, 8, "#ff8a9a"),
    ci(357, 528, 3, "#ffd6de"),
    rr(340, 582, 24, 10, 4, "#b9713c"),
  );

  // brass posts & floor
  s.add(
    rr(212, 362, 14, 238, 5, brassH),
    rr(374, 362, 14, 238, 5, brassH),
    rr(256, 364, 6, 234, 3, "#c9883f", 'opacity=".8"'),
    rr(338, 364, 6, 234, 3, "#c9883f", 'opacity=".8"'),
    // post highlights
    sp("M217 370 L217 590", "#fff4c8", 2.4, 'opacity=".6"'),
    sp("M379 370 L379 590", "#fff4c8", 2.4, 'opacity=".6"'),
  );
  // glass reflections (clipped)
  const clip = s.clipRaw(`<rect x="220" y="364" width="160" height="234" rx="12"/>`);
  s.add(
    `<g clip-path="${clip}">` +
      pg("M240 360 L286 360 L232 606 L188 606 Z", "#ffffff", 'opacity=".13"') +
      pg("M300 360 L318 360 L264 606 L246 606 Z", "#ffffff", 'opacity=".1"') +
      pg("M352 360 L364 360 L310 606 L298 606 Z", "#ffffff", 'opacity=".12"') +
      `</g>`,
  );
  // floor band + base
  s.add(
    rr(212, 590, 176, 22, 9, brassH),
    rr(216, 594, 168, 5, 2.5, "#fff0bc", 'opacity=".5"'),
    pg("M232 612 L300 660 L368 612 Z", brassV),
    sp("M300 616 L300 656", "#7c4528", 2.4, 'opacity=".45"'),
    rr(290, 660, 20, 8, 3, "#b9713c"),
  );
  // hanging lamp under car
  s.add(
    s.halo(300, 692, 58, "#ffd27a", 0.65, 0.4),
    sp("M300 668 L300 678", "#b9713c", 3),
    rr(286, 678, 28, 30, 8, "#ffdf8a", 'opacity=".9"'),
    rr(282, 674, 36, 7, 3, "#b9713c"),
    rr(290, 706, 20, 6, 3, "#b9713c"),
    ci(300, 692, 6, "#fffbe8"),
  );
  // side hanging lanterns from roof corners
  for (const [lx, ly] of [
    [206, 398],
    [394, 398],
  ] as const) {
    s.add(
      sp(`M${lx} 354 L${lx} ${ly - 16}`, "#b9713c", 2.6),
      s.halo(lx, ly, 28, "#ffe08a", 0.6, 0.4),
      rr(lx - 8, ly - 12, 16, 22, 6, "#ffe08a"),
      rr(lx - 10, ly - 15, 20, 5, 2.5, "#b9713c"),
      ci(lx, ly, 4, "#fffbe8"),
    );
  }

  // front clouds overlapping the base
  s.add(
    cloud(74, 742, 230, "#6a63b4", 0.98),
    cloud(528, 752, 250, "#6a63b4", 0.98),
    cloud(300, 758, 230, "#7b72c2", 0.95),
    cloud(160, 780, 260, "#9086d0", 0.92),
    cloud(450, 790, 300, "#857bc8", 0.95),
  );
  // cloud highlights
  s.add(
    cloud(60, 730, 150, "#9a92d8", 0.5),
    cloud(536, 740, 160, "#9a92d8", 0.45),
    cloud(286, 746, 140, "#aaa0e0", 0.45),
  );
  // distant floating things: tiny bottle / star / balloon?
  s.add(
    s.halo(110, 392, 34, "#ffe08a", 0.5, 0.4),
    poly([[110, 380], [118, 394], [110, 408], [102, 394]], "#ffe08a"),
    sp("M110 408 C 106 418 114 424 108 434", "#ffe08a", 2.4, 'opacity=".7"'),
    s.halo(508, 220, 26, "#bff4ff", 0.45, 0.4),
    ci(508, 220, 10, "#bff4ff", 'opacity=".75"'),
    ci(514, 232, 6, "#ffb3c8", 'opacity=".8"'),
  );
  s.vignette(0.42, "#05081c");
}

/* ------------------------------------------------------------------ */
/* 251 — The Paper City                                                */
/* ------------------------------------------------------------------ */

export function card251(s: Scene): void {
  const wall = s.linAt(
    [
      [0, "#ffe9d2"],
      [0.5, "#f9d6b4"],
      [1, "#eec096"],
    ],
    300,
    0,
    300,
    560,
  );
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(lightShaft(s, [[440, -20], [620, -20], [380, 560], [60, 560]], "#fff6d8", 0.5, 16));
  s.add(scatter(25101, 16, [20, 20, 580, 450], ["#fff8e8", "#ffe6c0"], 5, 15, 0.2, 0.38));

  // desk
  const desk = s.linAt([[0, "#cf9769"], [0.4, "#b97f55"], [1, "#8f5c3e"]], 0, 512, 0, 800);
  s.add(rr(0, 516, 600, 290, 0, desk), sp("M0 520 L600 520", "#e6b88c", 4, 'opacity=".6"'));
  for (const [gy, gx] of [
    [556, 60],
    [742, 40],
    [786, 430],
    [604, 500],
  ] as const) {
    s.add(sp(`M${gx} ${gy} C ${gx + 70} ${gy - 8} ${gx + 150} ${gy + 6} ${gx + 230} ${gy - 2}`, "#7c4c32", 2, 'opacity=".28"'));
  }

  // paper sun and folded clouds in the wall sky
  s.add(
    s.halo(506, 118, 120, "#fff0b0", 0.65, 0.4),
    gp(
      "translate(506 118)",
      [0, 45, 90, 135, 180, 225, 270, 315].map((a) => poly([[0, -46], [12, -74], [0, -64], [-12, -74]], "#ffd27a", `transform="rotate(${a + 22})"`)).join("") +
        poly([[0, -42], [40, 0], [0, 0]], "#ffe6a0") +
        poly([[0, -42], [-40, 0], [0, 0]], "#fff3c8") +
        poly([[0, 0], [40, 0], [0, 42]], "#ffd27a") +
        poly([[0, 0], [-40, 0], [0, 42]], "#ffe6a0"),
    ),
  );
  const paperCloud = (x: number, y: number, sc: number, fill: string, shade: string, s1 = 1): string =>
    gp(
      `translate(${f(x)} ${f(y)}) scale(${f(sc * s1)} ${f(sc)})`,
      poly([[-48, 14], [-36, -10], [-10, -20], [2, -6], [22, -24], [46, -6], [50, 14]], fill) +
        poly([[-48, 14], [-36, -10], [-10, -20], [-6, 14]], shade) +
        poly([[2, -6], [22, -24], [46, -6], [26, 14], [10, 14]], shade, 'opacity=".6"') +
        poly([[-36, -10], [-10, -20], [2, -6], [-14, 4]], "#ffffff", 'opacity=".55"') +
        poly([[22, -24], [46, -6], [24, -2]], "#ffffff", 'opacity=".35"'),
    );
  s.add(
    sp("M116 0 L116 108", "#d9a878", 1.6, 'opacity=".55"'),
    sp("M358 0 L358 74", "#d9a878", 1.6, 'opacity=".55"'),
    paperCloud(116, 142, 1.2, "#fffdf8", "#dbe5f2"),
    paperCloud(360, 96, 0.9, "#fff7f0", "#ffd3de"),
    paperCloud(236, 200, 0.62, "#fffdf8", "#dbe5f2", 1),
  );

  // ---- sheet of paper on the desk ----
  s.add(
    poly([[34, 566], [578, 532], [594, 792], [22, 796]], "#5a3524", 'opacity=".28" transform="translate(8 10)"'),
    poly([[28, 552], [574, 520], [588, 784], [16, 790]], "#fffbf1"),
    poly([[28, 552], [574, 520], [577, 540], [30, 572]], "#f2e6d2", 'opacity=".8"'),
    sp("M44 566 L566 536 L578 770 L34 778 Z", "#b8c8d8", 2.2, 'opacity=".55" stroke-dasharray="9 7"'),
    // fold creases
    sp("M300 538 L306 784 M40 660 L578 640 M24 730 L586 710", "#b8c8d8", 1.8, 'opacity=".35" stroke-dasharray="6 8"'),
  );

  // ---- paper city: back row towers ----
  // T1 slim left
  s.add(
    poly([[72, 652], [72, 488], [98, 460], [98, 652]], "#fffdf7"),
    poly([[98, 460], [124, 486], [124, 652], [98, 652]], "#d9e2f0"),
    poly([[72, 488], [98, 452], [124, 486], [98, 460]], "#ffc9d4"),
    poly([[81, 500], [91, 500], [91, 516], [81, 516]], "#9fd8e8"),
    poly([[81, 534], [91, 534], [91, 550], [81, 550]], "#ffd166"),
    poly([[81, 568], [91, 568], [91, 584], [81, 584]], "#9fd8e8"),
    poly([[81, 602], [91, 602], [91, 618], [81, 618]], "#b7a4e8"),
    poly([[104, 490], [118, 500], [118, 516], [104, 506]], "#9cc2de"),
    poly([[104, 530], [118, 540], [118, 556], [104, 546]], "#ffd166"),
    poly([[104, 574], [118, 584], [118, 600], [104, 590]], "#9cc2de"),
  );
  // T2 tall center-left mint spire
  let t2 = poly([[150, 652], [150, 398], [190, 350], [190, 652]], "#fffdf8");
  t2 += poly([[190, 350], [230, 396], [230, 652], [190, 652]], "#ffe0e8");
  t2 += poly([[150, 398], [190, 336], [230, 396], [190, 350]], "#8fd4d0");
  t2 += poly([[181, 350], [190, 298], [199, 350]], "#5fb8b0");
  t2 += sp("M190 302 L190 288", "#e8b25a", 3) + ci(190, 286, 4, "#ffd166");
  const t2cols = ["#ffd166", "#bfe4ee", "#bfe4ee", "#ffb3c8", "#bfe4ee", "#ffd166"];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 2; c++) {
      const col = t2cols[(r + c * 2) % t2cols.length];
      t2 += rr(159 + c * 17, 410 + r * 34, 10, 15, 1.5, col, 'opacity=".92"');
    }
    const scol = t2cols[(r + 3) % t2cols.length];
    t2 += poly([[199, 414 + r * 34], [212, 426 + r * 34], [212, 441 + r * 34], [199, 429 + r * 34]], scol, 'opacity=".85"');
    t2 += poly([[217, 430 + r * 34], [226, 438 + r * 34], [226, 451 + r * 34], [217, 443 + r * 34]], "#f7b8c8", 'opacity=".8"');
  }
  s.add(t2, s.halo(190, 300, 46, "#ffe6a0", 0.4, 0.4));

  // T3 middle mint/butter
  s.add(
    poly([[242, 652], [242, 448], [270, 422], [270, 652]], "#fff9f2"),
    poly([[270, 422], [300, 448], [300, 652], [270, 652]], "#bfe4ee"),
    poly([[242, 448], [270, 416], [300, 448], [270, 422]], "#ffd166"),
    poly([[250, 470], [259, 470], [259, 486], [250, 486]], "#ffb3c8"),
    poly([[250, 504], [259, 504], [259, 520], [250, 520]], "#9fd8e8"),
    poly([[250, 538], [259, 538], [259, 554], [250, 554]], "#ffd166"),
    poly([[250, 572], [259, 572], [259, 588], [250, 588]], "#9fd8e8"),
    poly([[276, 454], [292, 466], [292, 484], [276, 472]], "#8cc2d8"),
    poly([[276, 498], [292, 510], [292, 528], [276, 516]], "#ffe6a0"),
    poly([[276, 542], [292, 554], [292, 572], [276, 560]], "#8cc2d8"),
  );
  // T4 tall pink zigzag roof
  let t4 = poly([[320, 652], [320, 428], [358, 386], [358, 652]], "#fffdf8");
  t4 += poly([[358, 386], [398, 426], [398, 652], [358, 652]], "#ffc2cf");
  t4 += poly([[320, 428], [338, 404], [358, 376], [378, 404], [398, 426], [358, 386]], "#ff9aae");
  t4 += poly([[358, 386], [398, 426], [358, 376]], "#ffd0da", 'opacity=".8"');
  for (let r = 0; r < 5; r++) {
    t4 += rr(331, 442 + r * 38, 11, 16, 1.5, r % 2 ? "#ffd166" : "#bfe4ee", 'opacity=".92"');
    t4 += poly([[368, 432 + r * 38], [388, 448 + r * 38], [388, 466 + r * 38], [368, 450 + r * 38]], r % 2 ? "#ff9ab8" : "#ffe6a0", 'opacity=".85"');
  }
  s.add(t4);
  // T5 lavender right
  s.add(
    poly([[420, 652], [420, 496], [452, 466], [452, 652]], "#fff8fc"),
    poly([[452, 466], [488, 494], [488, 652], [452, 652]], "#d6c8f0"),
    poly([[420, 496], [452, 456], [488, 494], [452, 466]], "#b7a4e8"),
    poly([[429, 512], [439, 512], [439, 528], [429, 528]], "#ffd166"),
    poly([[429, 546], [439, 546], [439, 562], [429, 562]], "#9fd8e8"),
    poly([[429, 580], [439, 580], [439, 596], [429, 596]], "#ffb3c8"),
    poly([[460, 494], [476, 506], [476, 524], [460, 512]], "#b8a8dc"),
    poly([[460, 536], [476, 548], [476, 566], [460, 554]], "#ffe6a0"),
  );
  // T6 small far right
  s.add(
    poly([[506, 652], [506, 536], [530, 514], [530, 652]], "#fffdf7"),
    poly([[530, 514], [556, 536], [556, 652], [530, 652]], "#e6dff2"),
    poly([[506, 536], [530, 508], [556, 536], [530, 514]], "#ffc9d4"),
    poly([[514, 552], [522, 552], [522, 566], [514, 566]], "#9fd8e8"),
    poly([[514, 584], [522, 584], [522, 598], [514, 598]], "#ffd166"),
    poly([[537, 540], [549, 550], [549, 564], [537, 554]], "#b7a4c8"),
  );

  // ---- river of blue folded paper ----
  const riverD = "M610 636 C 548 656 500 676 448 690 C 396 704 368 716 322 734 C 268 756 214 772 150 790 C 112 800 74 806 34 812";
  s.add(
    sp(riverD, "#7fb9d8", 58),
    sp(riverD, "#a8d8ec", 42),
    sp(riverD, "#cfeef6", 16, 'opacity=".8"'),
    // paper-bank facets
    sp("M610 660 C 548 680 500 700 448 714 C 396 728 368 740 322 758 C 268 780 214 796 150 814", "#fffbf1", 5, 'opacity=".85"'),
    sp("M610 612 C 548 632 500 652 448 666 C 396 680 368 692 322 710 C 268 732 214 748 150 766", "#fffbf1", 5, 'opacity=".85"'),
  );
  // fold zigzags in river
  for (const [rx, ry, rw] of [
    [520, 672, 26],
    [440, 704, 22],
    [340, 742, 24],
    [232, 780, 20],
    [120, 804, 18],
  ] as const) {
    s.add(poly([[rx - rw, ry], [rx, ry - 8], [rx + rw, ry + 2], [rx, ry + 6]], "#e6f6fb", 'opacity=".55"'));
  }

  // ---- folded bridge across the river ----
  s.add(
    sp("M448 690 Q 466 748 532 762", "#7fb9d8", 14, 'opacity=".65"'),
    sp("M448 682 Q 468 738 534 752", "#8fd0d8", 12),
    sp("M442 660 Q 462 718 530 732", "#fffdf7", 24),
    sp("M438 650 Q 458 708 526 722", "#ffe0e8", 6, 'opacity=".85"'),
    // railing posts with caps
    sp("M424 644 L424 664 M446 676 L446 696 M474 706 L474 726 M504 726 L504 744 M530 730 L530 746", "#b7a4e8", 5),
    ci(424, 640, 5, "#ffd166") + ci(446, 672, 5, "#ff8fa3") + ci(474, 702, 5, "#ffd166") + ci(504, 722, 5, "#8fd0d8"),
    sp("M418 640 Q 458 702 534 718", "#fffdf7", 5),
    sp("M418 640 Q 458 702 534 718", "#d6c8f0", 2, 'opacity=".6"'),
  );
  // little bridge flags
  s.add(
    sp("M420 640 L420 610", "#b7a4e8", 3),
    poly([[420, 612], [446, 618], [420, 630]], "#ff8fa3"),
    sp("M474 706 L474 680", "#b7a4e8", 3),
    poly([[474, 682], [496, 688], [474, 698]], "#ffd166"),
  );

  // ---- paper boats ----
  const boatCols = { light: "#fffdf8", mid: "#ffe1e8", shade: "#f7a8bd", line: "#c9708a" };
  const boatCols2 = { light: "#fffdf8", mid: "#cfeef6", shade: "#8fcfe6", line: "#4f9ab8" };
  s.add(
    paperBoat(560, 656, 0.58, 16, boatCols),
    paperBoat(416, 720, 0.62, -14, boatCols2),
    paperBoat(262, 778, 0.72, -12, boatCols),
    sp("M528 672 C 538 666 550 666 560 670", "#ffffff", 3, 'opacity=".5"'),
    sp("M382 736 C 394 730 408 730 420 734", "#ffffff", 3, 'opacity=".45"'),
  );

  // ---- front row folded houses ----
  const house = (x: number, base: number, w: number, h: number, fill: string, side: string, roof: string): string =>
    poly([[x, base], [x, base - h], [x + w * 0.56, base - h - w * 0.46], [x + w * 0.56, base]], fill) +
    poly([[x + w * 0.56, base - h - w * 0.46], [x + w, base - h], [x + w, base], [x + w * 0.56, base]], side) +
    poly([[x - 5, base - h], [x + w * 0.56, base - h - w * 0.6], [x + w + 5, base - h]], roof) +
    poly([[x + w * 0.56, base - h - w * 0.6], [x + w + 5, base - h], [x + w * 0.56, base - h - w * 0.36]], "#ffffff", 'opacity=".28"') +
    rr(x + w * 0.16, base - h * 0.62, w * 0.16, h * 0.34, 2, "#6b7a9a") +
    poly([[x + w * 0.64, base - h * 0.66], [x + w * 0.86, base - h * 0.5], [x + w * 0.86, base - h * 0.22], [x + w * 0.64, base - h * 0.38]], "#ffd166");
  s.add(
    house(58, 706, 62, 52, "#fffdf7", "#e2e9f4", "#ff9aae"),
    house(354, 700, 58, 48, "#fffdf7", "#ffe0e8", "#8fd4d0"),
    house(464, 664, 50, 42, "#fffdf7", "#d6c8f0", "#ffd166"),
    house(240, 708, 44, 34, "#fffdf7", "#cfe6f2", "#ffb3c8"),
  );
  // sparkle trees among houses
  for (const [tx, ty, tr, tc] of [
    [132, 650, 15, "#8fd4d0"],
    [328, 640, 13, "#ffd166"],
    [536, 664, 14, "#ffb3c8"],
    [308, 682, 10, "#b7a4e8"],
  ] as const) {
    s.add(ci(tx, ty, tr, tc, 'opacity=".9"'), ci(tx - tr * 0.3, ty - tr * 0.3, tr * 0.45, "#ffffff", 'opacity=".5"'));
  }

  // tiny folded paper birds in the wall sky
  s.add(
    poly([[272, 300], [288, 286], [294, 298], [288, 302]], "#fffdf8"),
    poly([[288, 302], [294, 298], [306, 286], [302, 300]], "#e2e9f4"),
    poly([[60, 236], [72, 224], [78, 234], [72, 238]], "#fffdf8"),
    poly([[72, 238], [78, 234], [88, 224], [84, 236]], "#ffd3de"),
  );

  // ---- desk props in the foreground ----
  // pencil
  s.add(
    gp(
      "translate(114 748) rotate(-9)",
      `<ellipse cx="0" cy="20" rx="110" ry="10" fill="#5a3524" opacity=".25"/>` +
        rr(-78, -11, 156, 22, 3, "#ffd166") +
        rr(-78, -11, 156, 7, 2, "#ffe6a0") +
        rr(-78, 3, 156, 8, 2, "#e8a83a", 'opacity=".8"') +
        sp("M-60 -11 L-60 11 M60 -11 L60 11", "#c9883f", 2, 'opacity=".6"') +
        poly([[-78, -11], [-78, 11], [-114, 0]], "#f2d2a8") +
        poly([[-100, -4], [-100, 4], [-114, 0]], "#4a3a4a") +
        rr(78, -12, 16, 24, 4, "#d6dde8") +
        rr(94, -12, 20, 24, 7, "#ff8fa3") +
        rr(96, -12, 16, 7, 5, "#ffb3c2", 'opacity=".7"'),
    ),
  );
  // scissors
  s.add(
    gp(
      "translate(522 738) rotate(34) scale(0.92)",
      `<ellipse cx="0" cy="18" rx="70" ry="12" fill="#5a3524" opacity=".25"/>` +
        poly([[6, -2], [-66, -24], [-72, -16], [-10, 6]], "#d6dde8") +
        poly([[6, 2], [-66, 24], [-72, 16], [-10, -6]], "#b9c4d4") +
        poly([[-20, -6], [-66, -24], [-72, -16], [-26, 2]], "#ffffff", 'opacity=".55"') +
        sp("M0 0 L-12 -6 M0 0 L-12 6", "#8a96a8", 3) +
        ci(0, 0, 5.5, "#e8b25a") +
        `<ellipse cx="22" cy="-20" rx="24" ry="12" fill="none" stroke="#ff8fa3" stroke-width="8" transform="rotate(-28 22 -20)"/>` +
        `<ellipse cx="22" cy="20" rx="24" ry="12" fill="none" stroke="#ffb3c2" stroke-width="8" transform="rotate(28 22 20)"/>`,
    ),
  );
  // confetti, paper stars and scraps
  s.add(
    poly([[330, 758], [350, 748], [362, 766], [340, 772]], "#ffd166"),
    poly([[352, 772], [368, 764], [372, 780]], "#ffb3c8"),
    poly([[310, 780], [330, 776], [322, 792]], "#9fd8e8"),
    poly([[394, 778], [414, 772], [410, 790]], "#b7a4e8"),
    star5(478, 782, 10, "#ffd166", 0.95, -80),
    star5(64, 742, 8, "#ff9aae", 0.9, -70),
    sparkle(566, 612, 8, "#ffe6a0", 0.9, 12),
    sparkle(46, 560, 7, "#ffffff", 0.8, 15),
    sparkle(374, 452, 8, "#fff6d8", 0.85, 10),
    sparkle(252, 420, 7, "#fff6d8", 0.8, 20),
  );
  s.vignette(0.24, "#4a2a18");
}

/* ------------------------------------------------------------------ */
/* 252 — The Gear Garden Gate                                          */
/* ------------------------------------------------------------------ */

export function card252(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#251f4c"],
      [0.28, "#4f2f6a"],
      [0.52, "#8d4578"],
      [0.74, "#de7662"],
      [1, "#ffcf8c"],
    ],
    300,
    0,
    300,
    640,
  );
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(25201, 42, [0, 0, 600, 300], ["#fff6d8", "#ffe6a0", "#d6c8ff"], { rMax: 1.8, sparkle: 0.25, sparkleR: 6, color: "#fff6d8" }));
  s.add(s.halo(486, 102, 90, "#ffe6a0", 0.5, 0.4), crescent(486, 102, 34, "#ffe6a0", -28));
  s.add(gull(120, 180, 0.8, "#ffd9c8", 0.7), gull(160, 156, 0.6, "#ffd9c8", 0.65), birdSil(548, 190, 0.6, "#3f2c58", 0.7, -10));

  // ---- garden beyond the gate ----
  s.add(s.halo(300, 560, 300, "#ffd98a", 0.55, 0.45));
  s.add(waveBand(548, 14, 180, "#2c5c4c", 0.5, 820, { opacity: 0.95 }));
  // labyrinth hedges (thick curls of green)
  const hedge = (d: string, w: number): string => sp(d, "#2e634f", w) + sp(d, "#4f8f68", w * 0.4, 'opacity=".55" transform="translate(0 -6)"');
  s.add(
    hedge("M630 566 C 570 520 500 520 448 566", 36),
    hedge("M610 508 C 560 470 500 474 464 510", 28),
    hedge("M150 566 C 190 528 250 526 286 556", 34),
    hedge("M330 538 C 360 512 410 512 438 534", 26),
    hedge("M352 586 C 392 558 448 560 484 592", 30),
    hedge("M556 610 C 520 592 486 600 470 622", 26),
    hedge("M128 612 C 168 588 220 592 252 616", 24),
  );
  // pale path into the labyrinth
  s.add(
    sp("M300 812 C 292 746 268 700 288 660 C 304 628 294 604 324 584 C 358 560 412 552 466 566", "#b98f6a", 46),
    sp("M300 812 C 292 746 268 700 288 660 C 304 628 294 604 324 584 C 358 560 412 552 466 566", "#f4dcb8", 38),
    sp("M300 812 C 294 750 278 704 298 664 C 316 628 306 608 334 590 C 366 568 414 562 460 574", "#fbe9cc", 12, 'opacity=".75"'),
  );
  for (const [px, py, pr] of [
    [300, 780, 16],
    [288, 742, 13],
    [290, 706, 12],
    [312, 668, 12],
    [336, 636, 10],
    [372, 610, 10],
    [416, 590, 9],
  ] as const) {
    s.add(ellipse(px, py, pr, pr * 0.42, "#fbe9cc", 'opacity=".7"'));
  }
  // roses scattered on hedge & path
  const rosesBack: Array<[number, number, number, string, string, string]> = [
    [480, 548, 17, "#e2556e", "#ff8aa0", "#ffd0d8"],
    [538, 580, 15, "#ff9ab0", "#ffc2d0", "#fff0f2"],
    [448, 504, 14, "#e86a7a", "#ffa8b4", "#ffe0e2"],
    [584, 636, 18, "#e2556e", "#ff8aa0", "#ffd0d8"],
    [410, 548, 12, "#ffb3c8", "#ffd6e0", "#fff4f6"],
    [270, 534, 14, "#e2556e", "#ff8aa0", "#ffd0d8"],
    [232, 574, 13, "#ff9ab0", "#ffc2d0", "#fff0f2"],
    [334, 522, 12, "#ffb3c8", "#ffd6e0", "#fff4f6"],
    [350, 596, 13, "#e86a7a", "#ffa8b4", "#ffe0e2"],
  ];
  for (const [rx, ry, rr2, c1, c2, c3] of rosesBack) {
    s.add(roseSmall(rx, ry, rr2, 20, c1, c2, c3, "#8a2a44"));
  }
  for (const [lx, ly, la] of [
    [456, 528, 40],
    [514, 562, 120],
    [428, 532, 160],
    [560, 606, 60],
    [292, 556, 150],
    [250, 550, 30],
    [370, 578, 70],
    [338, 610, 130],
  ] as const) {
    s.add(leaf(lx, ly, 30, la, "#3f7f5a", "#8fcf9a"));
  }
  // tiny glowing fountain/urn in the heart of the maze
  s.add(
    s.halo(376, 548, 40, "#ffe6a0", 0.65, 0.4),
    rr(368, 540, 16, 18, 4, "#c9a982"),
    ellipse(376, 540, 14, 5, "#e8d0b0"),
    ci(376, 532, 4, "#ffe6a0"),
    sp("M376 534 C 372 524 380 518 376 508", "#ffe6a0", 2.4, 'opacity=".8"'),
  );

  // ---- gate pillars ----
  const stone = s.linAt([[0, "#f4e2c6"], [0.5, "#dcc09c"], [1, "#a98768"]], 50, 300, 150, 800);
  const stoneR = s.linAt([[0, "#f4e2c6"], [0.5, "#dcc09c"], [1, "#a98768"]], 450, 300, 550, 800);
  const pillar = (x: number, grad: string): string => {
    let g = rr(x, 300, 94, 510, 3, grad);
    // block seams
    for (const by of [382, 464, 548, 632, 714]) {
      g += sp(`M${x} ${by} L${x + 94} ${by}`, "#8f6f55", 2.2, 'opacity=".45"');
    }
    for (const [bx1, by1, bx2, by2] of [
      [x + 46, 300, x + 46, 382],
      [x + 22, 382, x + 22, 464],
      [x + 66, 464, x + 66, 548],
      [x + 38, 548, x + 38, 632],
      [x + 70, 632, x + 70, 714],
    ] as const) {
      g += sp(`M${bx1} ${by1} L${bx2} ${by2}`, "#8f6f55", 2, 'opacity=".4"');
    }
    // shading & highlight
    g += rr(x, 300, 12, 510, 3, "#fff4dc", 'opacity=".45"');
    g += rr(x + 78, 300, 16, 510, 3, "#6b4a3a", 'opacity=".22"');
    // base plinth
    g += rr(x - 12, 764, 118, 40, 5, grad) + rr(x - 12, 764, 118, 8, 4, "#f7e8d0", 'opacity=".55"');
    // cap
    g += rr(x - 14, 286, 122, 22, 5, "#e8c88a") + rr(x - 14, 286, 122, 7, 3.5, "#fff0c2", 'opacity=".7"');
    g += rr(x - 6, 270, 106, 18, 6, "#d9b06a") + rr(x - 6, 270, 106, 5, 2.5, "#ffe6a0", 'opacity=".6"');
    // lantern
    const lx = x + 47;
    g += sp(`M${lx} 270 L${lx} 252`, "#8a6a4a", 5);
    g += s.halo(lx, 230, 46, "#ffd27a", 0.7, 0.4);
    g += rr(lx - 13, 220, 26, 34, 8, "#ffe08a") + rr(lx - 17, 214, 34, 8, 4, "#8a5a3a") + rr(lx - 14, 252, 28, 7, 3, "#8a5a3a");
    g += ci(lx, 236, 6, "#fffbe8");
    return g;
  };
  s.add(pillar(56, stone), pillar(450, stoneR));

  // ---- wrought-iron arch ----
  const iron = "#20313e";
  const ironHi = "#4f6a7e";
  s.add(
    pg("M96 306 C 96 98 504 98 504 306 L482 306 C 482 124 118 124 118 306 Z", iron),
    sp("M100 296 C 102 104 498 104 500 296", ironHi, 3.4, 'opacity=".65"'),
    // outer iron curls inside the arch
    sp("M138 292 C 142 232 178 198 214 186 C 190 208 178 236 186 262 C 192 282 218 284 226 264 C 232 246 214 236 204 250", iron, 9),
    sp("M462 292 C 458 232 422 198 386 186 C 410 208 422 236 414 262 C 408 282 382 284 374 264 C 368 246 386 236 396 250", iron, 9),
    sp("M138 292 C 142 232 178 198 214 186", ironHi, 2.6, 'opacity=".55"'),
    sp("M462 292 C 458 232 422 198 386 186", ironHi, 2.6, 'opacity=".55"'),
  );
  // central brass rosette gear
  s.add(
    s.halo(300, 172, 92, "#ffd27a", 0.55, 0.4),
    gear(300, 172, 50, 14, "#e8b25a", "#5c3324", 8),
    gear(300, 172, 30, 10, "#b9713c", "#6b3b28", 18),
    gear(300, 172, 17, 8, "#ffe09a", "#8a4a2a", 0),
    ci(300, 172, 5, "#7c4528"),
  );
  // flanking gears
  s.add(gear(212, 238, 26, 9, "#e8b25a", "#5c3324", 12), gear(390, 238, 30, 10, "#f0c272", "#5c3324", 5), gear(352, 188, 15, 7, "#e8b25a", "#5c3324", 0), ci(212, 238, 4, "#ffe6a0"), ci(390, 238, 4.5, "#ffe6a0"));

  // climbing vines and roses across the arch
  s.add(
    sp("M112 300 C 140 208 208 150 288 132 C 372 122 458 190 488 300", "#4f9a5c", 6),
    sp("M112 300 C 140 208 208 150 288 132 C 372 122 458 190 488 300", "#8fd68a", 2.2, 'opacity=".6"'),
    sp("M262 142 C 276 160 290 150 300 128 C 312 104 336 102 344 122 C 350 138 334 146 328 134", "#4f9a5c", 4.4),
  );
  for (const [lx, ly, la] of [
    [152, 240, -50],
    [182, 190, -20],
    [232, 158, 20],
    [278, 148, 70],
    [322, 132, -40],
    [364, 150, 30],
    [414, 180, 110],
    [452, 240, 60],
    [130, 280, -80],
    [472, 286, -100],
  ] as const) {
    s.add(leaf(lx, ly, 30, la, "#5aa862", "#b4e6a8"));
  }
  for (const [rx, ry, rr2, c1, c2, c3] of [
    [172, 208, 17, "#e2556e", "#ff8aa0", "#ffd0d8"],
    [258, 136, 16, "#ff9ab0", "#ffc2d0", "#fff0f2"],
    [340, 114, 18, "#e2556e", "#ff8aa0", "#ffd0d8"],
    [434, 206, 18, "#ffb3c8", "#ffd6e0", "#fff4f6"],
    [466, 272, 15, "#e86a7a", "#ffa8b4", "#ffe0e2"],
  ] as const) {
    s.add(roseSmall(rx, ry, rr2, 15, c1, c2, c3, "#8a2a44"));
  }

  // ---- gate leaves swung open ----
  const leafPanel = (hingeX: number, farX: number, topY: number, farTopY: number, botY: number, farBotY: number, gears: Array<[number, number, number]>): string => {
    let g = "";
    // faint mesh fill
    g += poly([[hingeX, topY], [farX, farTopY], [farX, farBotY], [hingeX, botY]], "#122632", 'opacity=".28"');
    // vertical bars
    const n = 4;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = hingeX + (farX - hingeX) * t;
      const ty = topY + (farTopY - topY) * t;
      const by = botY + (farBotY - botY) * t;
      g += sp(`M${f(x)} ${f(ty)} L${f(x)} ${f(by)}`, iron, i === 0 || i === n ? 10 : 6);
      if (i === 0 || i === n) g += sp(`M${f(x)} ${f(ty)} L${f(x)} ${f(by)}`, ironHi, 2.4, 'opacity=".5"');
    }
    // top & bottom rails following the perspective
    g += sp(`M${hingeX} ${topY + 10} L${farX} ${farTopY + 10}`, iron, 10);
    g += sp(`M${hingeX} ${botY - 12} L${farX} ${farBotY - 10}`, iron, 10);
    g += sp(`M${hingeX} ${(topY + botY) / 2 + 4} L${farX} ${(farTopY + farBotY) / 2 + 6}`, iron, 6, 'opacity=".85"');
    // little scroll flourish
    const mx = (hingeX + farX) / 2;
    g += sp(`M${f(mx)} ${f((topY + farTopY) / 2 + 44)} C ${f(mx - 16)} ${f((topY + farTopY) / 2 + 26)} ${f(mx + 14)} ${f((topY + farTopY) / 2 + 20)} ${f(mx + 8)} ${f((topY + farTopY) / 2 + 36)}`, "#c9883f", 4.4);
    // inset brass gears
    for (const [gx, gy, gr] of gears) {
      g += gear(gx, gy, gr, 9, "#e8b25a", "#5c3324", 12) + ci(gx, gy, Math.max(2.4, gr * 0.16), "#ffe6a0");
    }
    return g;
  };
  s.add(
    leafPanel(150, 240, 360, 386, 748, 716, [
      [194, 470, 29],
      [212, 548, 20],
    ]),
    // handle ring on left leaf
    `<circle cx="228" cy="628" r="9" fill="none" stroke="#e8b25a" stroke-width="4"/>`,
    leafPanel(450, 380, 360, 386, 748, 716, [
      [414, 466, 28],
      [398, 544, 19],
    ]),
    `<circle cx="392" cy="628" r="9" fill="none" stroke="#e8b25a" stroke-width="4"/>`,
  );
  // vines curling through gate gears
  s.add(
    sp("M150 420 C 186 430 200 452 220 470 C 240 488 222 520 200 540", "#4f9a5c", 4.6),
    sp("M150 420 C 186 430 200 452 220 470 C 240 488 222 520 200 540", "#9fe09a", 1.8, 'opacity=".6"'),
    leaf(196, 446, 24, -30, "#5aa862", "#b4e6a8"),
    leaf(224, 490, 24, 40, "#5aa862", "#b4e6a8"),
    leaf(186, 512, 22, -150, "#4f9a5c", "#a4dc9c"),
    roseSmall(224, 476, 13, 20, "#e2556e", "#ff8aa0", "#ffd0d8", "#8a2a44"),
    roseSmall(192, 548, 12, 50, "#ffb3c8", "#ffd6e0", "#fff4f6", "#8a2a44"),
  );

  // ---- big brass key hanging on the right pillar ----
  s.add(
    sp("M497 380 L497 402", "#8a6a4a", 4),
    s.halo(497, 520, 64, "#ffd27a", 0.4, 0.4),
    gp(
      "translate(497 418) rotate(14)",
      `<circle cx="0" cy="0" r="22" fill="none" stroke="#e8b25a" stroke-width="9"/>` +
        `<circle cx="0" cy="0" r="22" fill="none" stroke="#ffe6a0" stroke-width="2.6" opacity=".7"/>` +
        rr(-5, 18, 10, 104, 4, "#e8b25a") +
        rr(-2, 22, 3, 96, 1.5, "#ffe6a0", 'opacity=".65"') +
        rr(-10, 14, 20, 8, 3, "#b9713c") +
        rr(4, 82, 24, 10, 3, "#e8b25a") +
        rr(4, 98, 18, 9, 3, "#e8b25a") +
        rr(4, 82, 24, 3, 1.5, "#ffe6a0", 'opacity=".6"'),
    ),
    // ribbon through the key bow
    pg("M476 420 C 460 446 470 470 456 492 C 472 488 480 470 488 448 Z", "#ff8fa3"),
    pg("M488 446 C 496 470 486 492 500 512 C 484 508 476 490 480 466 Z", "#e2556e"),
  );

  // ---- foreground flower bushes ----
  s.add(
    ridge([[-20, 700], [50, 660], [120, 690], [160, 740], [170, 820], [-20, 820]], "#1f4a40", 820),
    ridge([[620, 680], [550, 650], [490, 684], [450, 740], [440, 820], [620, 820]], "#1f4a40", 820),
  );
  for (const [fx, fy, fr] of [
    [26, 760, 54],
    [96, 786, 58],
    [140, 796, 44],
    [560, 760, 60],
    [500, 794, 52],
    [584, 706, 48],
  ] as const) {
    s.add(s.halo(fx, fy, fr * 1.4, "#3f8a5c", 0.25, 0.45), ci(fx, fy, fr, "#2f6b50"), ci(fx - fr * 0.25, fy - fr * 0.3, fr * 0.5, "#4f9166"));
  }
  for (const [lx, ly, la] of [
    [40, 770, -50],
    [84, 760, -20],
    [120, 800, -70],
    [558, 770, -130],
    [520, 756, -100],
    [578, 800, -150],
    [586, 716, -40],
  ] as const) {
    s.add(leaf(lx, ly, 54, la, "#3f8a5c", "#9fe09a"));
  }
  const frontRoses: Array<[number, number, number, string, string, string]> = [
    [42, 736, 24, "#e2556e", "#ff8aa0", "#ffd0d8"],
    [98, 772, 20, "#ffb3c8", "#ffd6e0", "#fff4f6"],
    [132, 748, 15, "#e86a7a", "#ffa8b4", "#ffe0e2"],
    [552, 746, 25, "#e2556e", "#ff8aa0", "#ffd0d8"],
    [512, 782, 18, "#ff9ab0", "#ffc2d0", "#fff0f2"],
    [586, 704, 16, "#ffb3c8", "#ffd6e0", "#fff4f6"],
  ];
  for (const [rx, ry, rr2, c1, c2, c3] of frontRoses) {
    s.add(roseSmall(rx, ry, rr2, 25, c1, c2, c3, "#8a2a44"));
  }

  // stone flags in the foreground path
  s.add(
    ellipse(296, 792, 46, 15, "#f4dcb8", 'opacity=".95"'),
    ellipse(298, 790, 34, 9, "#fbe9cc", 'opacity=".7"'),
    ellipse(248, 772, 26, 10, "#e6c69c", 'opacity=".8"'),
    ellipse(352, 768, 28, 10, "#e6c69c", 'opacity=".8"'),
  );

  // fireflies & sparkles
  s.add(
    s.halo(206, 396, 20, "#ffe6a0", 0.6, 0.4),
    ci(206, 396, 3.4, "#fff6d8"),
    s.halo(410, 606, 22, "#ffe6a0", 0.55, 0.4),
    ci(410, 606, 3.6, "#fff6d8"),
    s.halo(144, 560, 18, "#ffe6a0", 0.5, 0.4),
    ci(144, 560, 3, "#fff6d8"),
    s.halo(532, 456, 18, "#ffe6a0", 0.5, 0.4),
    ci(532, 456, 3, "#fff6d8"),
    sparkle(330, 250, 8, "#fff6d8", 0.9, 12),
    sparkle(260, 96, 6, "#fff6d8", 0.8, 20),
    sparkle(560, 330, 7, "#fff6d8", 0.8, 15),
    sparkle(80, 220, 6, "#fff6d8", 0.75, 10),
    sparkle(344, 688, 7, "#ffe6a0", 0.85, 10),
  );
  s.vignette(0.42, "#150c24");
}

/* ------------------------------------------------------------------ */
/* 253 — The Glass-Winged Glider                                       */
/* ------------------------------------------------------------------ */

export function card253(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#2b2258"],
      [0.22, "#5a347e"],
      [0.45, "#a44a8c"],
      [0.66, "#e8747e"],
      [0.84, "#ffb07e"],
      [1, "#ffe0a8"],
    ],
    300,
    0,
    300,
    800,
  );
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(25301, 30, [0, 0, 600, 300], ["#fff6d8", "#ffe6a0", "#e6d6ff"], { rMax: 1.8, sparkle: 0.3, sparkleR: 6, color: "#fff6d8" }));
  // sun low near horizon
  s.add(s.halo(446, 512, 220, "#ffe6a0", 0.65, 0.42), ci(446, 512, 60, "#fff0be"), ci(446, 512, 44, "#fffbe6", 'opacity=".85"'));
  s.add(
    lightShaft(s, [[380, 470], [520, 470], [640, 800], [200, 800]], "#ffe6b0", 0.18, 16),
    lightShaft(s, [[410, 480], [490, 480], [520, 800], [330, 800]], "#fff0c8", 0.14, 14),
  );
  // high clouds
  s.add(
    cloud(108, 190, 160, "#b06a9e", 0.75),
    cloud(112, 184, 120, "#e08aa8", 0.7),
    cloud(520, 250, 140, "#c4749e", 0.65),
    cloud(524, 244, 96, "#f0a0b0", 0.6),
    cloud(256, 108, 110, "#8a5a9c", 0.45),
    cloud(60, 356, 110, "#d67a9c", 0.55),
  );
  s.add(gull(170, 288, 0.8, "#ffe6d8", 0.8), gull(206, 268, 0.6, "#ffe6d8", 0.75), gull(498, 350, 0.7, "#ffe6d8", 0.7), birdSil(92, 436, 0.55, "#5a347e", 0.6, 8));

  // ---- sea of clouds (back layers) ----
  s.add(
    cloudBank(610, 22, 170, "#b56aa8", 0.4, 820, 0.95),
    cloud(94, 660, 300, "#a85c9e", 0.95),
    cloud(506, 674, 320, "#b062a2", 0.95),
    cloud(300, 648, 260, "#c978ac", 0.95),
    cloud(170, 706, 320, "#e08ab0", 0.95),
    cloud(470, 724, 340, "#e894b0", 0.95),
    cloudBank(736, 24, 150, "#f2a2b2", 1.2, 820, 0.95),
    cloud(100, 760, 280, "#d67ea8", 0.95),
    cloud(520, 770, 300, "#cf78a4", 0.95),
  );
  // cloud highlights
  s.add(
    cloud(84, 644, 170, "#f2a6bc", 0.55),
    cloud(500, 660, 170, "#f2a6bc", 0.5),
    cloud(300, 632, 140, "#ffc2c2", 0.5),
    cloud(462, 706, 180, "#ffc8c0", 0.5),
    cloud(166, 690, 150, "#ffc0c0", 0.45),
    cloud(300, 744, 190, "#ffcbbd", 0.32),
  );

  // ---- glass-winged glider ----
  const glassUp = s.linAt(
    [
      [0, "#bfeee8", 0.78],
      [0.3, "#ffe6a0", 0.62],
      [0.55, "#ffb0c8", 0.62],
      [0.8, "#c8a4ff", 0.6],
      [1, "#8fd8e8", 0.7],
    ],
    -30,
    0,
    92,
    -212,
  );
  const glassDn = s.linAt(
    [
      [0, "#c8a4ff", 0.7],
      [0.45, "#ff9ab8", 0.55],
      [1, "#8fd8e8", 0.74],
    ],
    -30,
    10,
    80,
    150,
  );
  const wood = s.linAt(
    [
      [0, "#f2c07a"],
      [0.35, "#c98848"],
      [0.72, "#8a5236"],
      [1, "#5c3324"],
    ],
    0,
    -28,
    0,
    28,
  );
  const upperWingD = "M-42 -12 L 50 -20 C 72 -84 88 -150 94 -216 C 68 -208 44 -196 24 -180 C -6 -130 -28 -70 -42 -12 Z";
  const lowerWingD = "M-42 10 L 44 16 C 62 64 76 110 82 156 C 58 148 34 136 18 122 C -8 86 -28 46 -42 10 Z";
  let gl = "";
  // tail fin & tailplane
  gl += poly([[-188, 14], [-164, -32], [-126, -36], [-118, 8]], "#e8b25a");
  gl += poly([[-188, 14], [-164, -32], [-150, 6]], "#c9883f");
  gl += sp("M-158 -22 L-126 -26", "#fff0c2", 3, 'opacity=".6"');
  gl += poly([[-186, 12], [-210, -6], [-176, 0]], "#c9883f");
  gl += poly([[-176, 26], [-204, 38], [-162, 34]], "#b9713c");
  // lower glass wing
  gl += pg(lowerWingD, glassDn);
  gl += sp("M-42 10 L 44 16 C 62 64 76 110 82 156", "#8a5236", 8);
  gl += sp("M-42 10 L 44 16 C 62 64 76 110 82 156", "#e8b25a", 2.6, 'opacity=".7"');
  gl += sp("M26 18 C 36 56 50 96 62 134 M-8 14 C 2 48 12 84 24 118 M-28 12 C -18 40 -10 66 0 96", "#fff4dc", 2.4, 'opacity=".55"');
  gl += sp("M18 122 C 34 136 58 148 82 156", "#5c3324", 5, 'opacity=".7"');
  gl += ci(82, 156, 5, "#e8b25a");
  gl += poly([[-20, 26], [30, 30], [56, 96], [-2, 84]], "#ffffff", 'opacity=".16"');
  // upper glass wing
  gl += pg(upperWingD, glassUp);
  gl += poly([[-30, -40], [10, -150], [30, -176], [-8, -70]], "#ffffff", 'opacity=".28"');
  gl += poly([[44, -60], [70, -150], [84, -196], [58, -110]], "#ffffff", 'opacity=".2"');
  gl += sp("M-20 -24 C 0 -80 22 -136 46 -186 M8 -20 C 30 -78 52 -136 72 -200 M-36 -16 L 44 -20", "#6b3f30", 3.2, 'opacity=".65"');
  gl += sp("M-42 -12 L 50 -20 C 72 -84 88 -150 94 -216", "#8a5236", 9);
  gl += sp("M-42 -12 L 50 -20 C 72 -84 88 -150 94 -216", "#e8b25a", 3, 'opacity=".75"');
  gl += sp("M24 -180 C 44 -196 68 -208 94 -216", "#5c3324", 6);
  gl += ci(94, -216, 6, "#e8b25a");
  gl += ci(58, -44, 3.4, "#e8b25a");
  // fuselage
  gl += pg(
    "M-186 16 C -130 -6 -64 -18 8 -18 C 72 -18 128 -12 160 -2 C 166 4 158 11 144 13 C 70 24 -40 28 -122 26 C -150 24 -172 20 -186 16 Z",
    wood,
  );
  gl += pg("M-150 8 C -90 -6 -30 -12 30 -12 C 82 -12 124 -8 150 -2 C 110 2 40 6 -30 10 C -80 12 -120 12 -150 8 Z", "#ffe6a8", 'opacity=".38"');
  gl += sp("M-176 18 C -110 10 -20 8 60 8 C 104 8 134 6 154 8", "#5c3324", 2.6, 'opacity=".55"');
  gl += poly([[-120, 20], [-40, 16], [40, 13], [110, 10], [104, 14], [20, 20], [-64, 24]], "#e2554a", 'opacity=".8"');
  for (const rx of [-130, -96, -62, 70, 104, 136]) {
    gl += ci(rx, rx < 0 ? 14 : 6, 2.4, "#ffe6a0", 'opacity=".85"');
  }
  // cockpit ring
  gl += ellipse(-4, -18, 34, 10, "#5c3324");
  gl += ellipse(-4, -18, 28, 7, "#2c1e2a");
  gl += sp("M28 -22 C 34 -36 30 -52 20 -58", "#cfeef2", 5, 'opacity=".65"');
  // pilot
  gl += pg("M-24 -20 C -18 -38 2 -44 16 -36 C 26 -30 26 -18 16 -12 Z", "#3f8f8a");
  gl += sp("M12 -30 C 22 -20 24 -10 18 2", "#3f8f8a", 11);
  gl += ci(20, 2, 6.5, "#ffd7b5");
  // scarf streaming behind
  gl += pg("M-18 -34 C -56 -52 -90 -28 -128 -44 C -156 -56 -168 -40 -188 -52 C -166 -26 -140 -32 -118 -22 C -88 -10 -54 -34 -18 -22 Z", "#ff8a6a");
  gl += sp("M-18 -30 C -54 -40 -84 -18 -120 -32 C -142 -40 -154 -34 -170 -38", "#ffd166", 3.2, 'opacity=".85"');
  // head with leather cap & goggles
  gl += ci(0, -48, 27, "#ffd7b5");
  gl += pg("M-28 -52 C -28 -72 -10 -82 8 -80 C 26 -78 32 -64 28 -50 C 12 -58 -10 -60 -28 -52 Z", "#7c4a34");
  gl += ellipse(-9, -40, 12, 11, "#cfeef2", 'stroke="#e8b25a" stroke-width="4"');
  gl += ellipse(13, -41, 12, 11, "#cfeef2", 'stroke="#e8b25a" stroke-width="4"');
  gl += sp("M3 -42 L1 -42", "#e8b25a", 4);
  gl += sp("M-28 -58 L28 -58", "#5c3324", 4, 'opacity=".6"');
  gl += ci(-20, -36, 2.5, "#ffffff", 'opacity=".8"') + ci(3, -38, 2.5, "#ffffff", 'opacity=".8"');
  gl += sp("M-4 -40 C 0 -30 8 -28 14 -32", "#7c4a34", 3, 'opacity=".55"');
  gl += sp("M-6 -30 Q 0 -25 8 -30", "#b5554a", 2.2);
  // little ear flap & cap buttons
  gl += ci(-22, -50, 5, "#5c3324") + ci(24, -52, 4, "#e8b25a");
  // wing struts from fuselage to wings
  gl += sp("M-10 12 L 26 88 M 16 10 L 58 -98", "#8a5236", 5);
  gl += sp("M-10 12 L 26 88 M 16 10 L 58 -98", "#e8b25a", 1.8, 'opacity=".65"');
  s.add(
    s.halo(310, 330, 260, "#ffd9a0", 0.22, 0.45),
    gp("translate(292 352) rotate(-16)", gl),
  );
  // glints on glass
  s.add(
    sparkle(346, 152, 10, "#ffffff", 0.9, 14),
    sparkle(424, 468, 8, "#fff6d8", 0.85, 20),
    sparkle(238, 404, 8, "#fff6d8", 0.8, 10),
    sparkle(396, 300, 6, "#ffffff", 0.8, 12),
  );

  // foreground wisps of cloud
  s.add(
    cloud(70, 760, 230, "#c47aa8", 0.95),
    cloud(540, 776, 260, "#b96ea2", 0.95),
    cloud(304, 792, 300, "#e69ab8", 0.95),
    cloud(52, 746, 130, "#ffc8cc", 0.4),
    cloud(548, 762, 140, "#ffc8cc", 0.35),
  );
  // warm sparkles drifting
  s.add(dust(25302, 24, [120, 560], [540, 440], 100, ["#fff2c8", "#ffd0a0", "#ffe0e8"], { rMax: 3, sparkle: 0.3, oMin: 0.25, oMax: 0.8 }));
  s.vignette(0.38, "#1c1038");
}

/* ------------------------------------------------------------------ */
/* 254 — The Robot's Picnic                                            */
/* ------------------------------------------------------------------ */

export function card254(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#6cbbe8"],
      [0.45, "#a8dff0"],
      [0.8, "#dcf3e2"],
      [1, "#f4f7d8"],
    ],
    300,
    0,
    300,
    560,
  );
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(104, 112, 150, "#fff4b8", 0.75, 0.4), ci(104, 112, 42, "#fff6d2"), ci(104, 112, 32, "#fffbe8", 'opacity=".8"'));
  s.add(gull(246, 146, 0.9, "#ffffff", 0.85), gull(292, 124, 0.65, "#ffffff", 0.8), gull(490, 176, 0.75, "#ffffff", 0.75));
  // clouds
  s.add(
    cloud(468, 132, 160, "#ffffff", 0.92),
    cloud(470, 130, 110, "#f0faf2", 0.6),
    cloud(210, 212, 122, "#ffffff", 0.8),
    cloud(556, 252, 100, "#ffffff", 0.72),
    cloud(58, 236, 90, "#ffffff", 0.7),
  );
  // distant hills & tiny farmhouse
  s.add(
    ridge([[0, 470], [110, 432], [230, 456], [360, 420], [490, 448], [600, 424]], "#a4d6b0", 820, { opacity: 0.88 }),
    ridge([[0, 506], [130, 476], [270, 494], [420, 470], [600, 492]], "#7cc28e", 820, { opacity: 0.92 }),
  );
  s.add(
    gp(
      "translate(462 452)",
      rr(0, -22, 26, 22, 2, "#fff6e2") +
        poly([[-5, -22], [13, -38], [31, -22]], "#e8685e") +
        rr(15, -12, 6, 12, 2, "#8a5a3a") +
        rr(5, -16, 6, 7, 1, "#ffe08a"),
    ),
  );

  // ---- big trees framing left and right ----
  s.add(
    roundTree(50, 582, 250, 124, "#6b4632", "#3f8a5a", "#7cc078", "#ffb3c8"),
    roundTree(556, 566, 172, 86, "#6b4632", "#357a54", "#6fb86f", "#ffd166"),
  );

  // ---- meadow ----
  const meadow = s.linAt([[0, "#8acb6c"], [0.45, "#66ae5e"], [1, "#2f7048"]], 0, 540, 0, 800);
  s.add(ridge([[-20, 578], [100, 548], [230, 566], [360, 544], [490, 564], [620, 542]], meadow, 820));
  s.add(ridge([[-20, 650], [120, 628], [280, 646], [440, 626], [620, 648]], "#4f9958", 820, { opacity: 0.55 }));

  // ---- checkered picnic blanket ----
  const blanketPts: Pt[] = [[168, 606], [470, 594], [566, 736], [78, 758]];
  const bClip = s.clipRaw(`<polygon points="${blanketPts.map((p) => `${p[0]},${p[1]}`).join(" ")}"/>`);
  s.add(poly(blanketPts.map(([x, y]) => [x + 6, y + 10] as Pt), "#1f4a3a", 'opacity=".28"'));
  s.add(poly(blanketPts, "#fff6e8"));
  let checks = "";
  for (let i = 0; i <= 12; i++) {
    const tx = 168 + i * 25.2;
    const bx = 78 + i * 40.7;
    checks += sp(`M${f(tx)} 606 L${f(bx)} 758`, "#ef6f6f", 13, 'opacity=".5"');
  }
  for (const [ty, by, x0, x1] of [
    [618, 626, 60, 580],
    [636, 650, 60, 580],
    [656, 676, 60, 580],
    [680, 704, 60, 580],
    [706, 734, 60, 580],
    [734, 754, 60, 580],
  ] as const) {
    checks += sp(`M${x0} ${ty} L${x1} ${by}`, "#ef6f6f", 12, 'opacity=".5"');
  }
  s.add(`<g clip-path="${bClip}">${checks}</g>`);
  s.add(
    poly(blanketPts, "none", 'stroke="#e25555" stroke-width="5" stroke-linejoin="round"'),
    // fringe tassels along bottom edge
    [90, 128, 166, 204, 242, 280, 318, 356, 394, 432, 470, 508, 546].map((x) => {
      const t = (x - 78) / (566 - 78);
      return sp(`M${x} ${f(758 - t * 22)} l${f(-3 + t * 4)} 11`, "#fff6e8", 3.4);
    }).join(""),
  );

  // ---- robot ----
  const robotTeal = s.linAt([[0, "#a8e6dc"], [0.5, "#6fc4bc"], [1, "#3f8f92"]], 180, 460, 274, 570);
  const robotHead = s.linAt([[0, "#fff2d6"], [0.55, "#ffe0b0"], [1, "#e8b87a"]], 196, 400, 258, 460);
  // robot sitting shadow
  s.add(ellipse(232, 606, 88, 18, "#8a3a3a", 'opacity=".22"'));
  // legs stretched right
  s.add(
    sp("M220 556 C 256 566 292 576 322 582", "#3f8f92", 24),
    sp("M220 552 C 256 562 292 572 322 578", "#6fc4bc", 8, 'opacity=".7"'),
    sp("M232 574 C 262 588 300 600 340 606", "#357f84", 24),
    sp("M232 570 C 262 584 300 596 340 602", "#5fb4b0", 8, 'opacity=".65"'),
    // feet
    pg("M316 570 C 330 562 352 568 356 582 C 358 596 342 600 326 596 C 314 592 310 580 316 570 Z", "#e8b25a"),
    pg("M334 594 C 348 586 370 592 374 606 C 376 620 360 624 344 620 C 332 616 328 604 334 594 Z", "#d9a04a"),
    sp("M320 574 C 330 572 342 576 348 584", "#ffe6a0", 3, 'opacity=".6"'),
    // knee joints
    ci(286, 578, 12, "#e8b25a"),
    ci(286, 578, 5, "#8a5a3a"),
  );
  // left arm resting on blanket
  s.add(
    sp("M190 492 C 166 508 150 534 152 560", "#4fa0a0", 18),
    ci(152, 540, 10, "#e8b25a"),
    ci(152, 562, 12, "#ffd7b5"),
  );
  // body
  s.add(
    rr(178, 462, 104, 104, 22, robotTeal),
    rr(178, 462, 104, 28, 16, "#b8f0e4", 'opacity=".45"'),
    rr(194, 484, 72, 62, 13, "#fff2d2"),
    rr(194, 484, 72, 16, 10, "#ffe0a8", 'opacity=".7"'),
    // belly details: dial, buttons, heart
    ci(214, 512, 10, "#5fb0ac"),
    ci(214, 512, 6, "#fff6e0"),
    sp("M214 512 L218 507", "#5fb0ac", 2),
    ci(240, 502, 5, "#ff8a8a"),
    ci(252, 502, 5, "#ffd166"),
    ci(240, 516, 5, "#7fd4e8"),
    ci(252, 516, 5, "#b7a4e8"),
    heart(230, 534, 10, "#ef6f6f"),
    // body rivets
    ci(188, 476, 3, "#e8b25a"),
    ci(272, 476, 3, "#e8b25a"),
    ci(188, 552, 3, "#e8b25a"),
    ci(272, 552, 3, "#e8b25a"),
    // shoulder joints
    ci(180, 492, 12, "#e8b25a"),
    ci(280, 492, 12, "#e8b25a"),
    ci(180, 492, 5, "#8a5a3a"),
    ci(280, 492, 5, "#8a5a3a"),
  );
  // right arm extending with sandwich
  s.add(
    sp("M282 492 C 306 502 322 520 334 536", "#4fa0a0", 18),
    ci(310, 510, 10, "#e8b25a"),
    ci(310, 510, 4, "#8a5a3a"),
    sp("M334 536 C 342 542 348 546 354 548", "#4fa0a0", 14),
    ci(358, 549, 10, "#ffd7b5"),
    // sandwich triangle in hand
    gp(
      "translate(362 540) rotate(14)",
      poly([[-22, 8], [20, 10], [0, -22]], "#f7d99a") +
        poly([[-18, 4], [16, 6], [0, -16]], "#fff2cc") +
        poly([[-16, 3], [14, 5], [0, -10]], "#8fd06a") +
        poly([[-12, -2], [10, 0], [0, -8]], "#ff8a7a") +
        sp("M-22 8 L 20 10", "#d9a85a", 4),
    ),
  );
  // crumbs falling from sandwich
  s.add(
    ci(376, 560, 3, "#f7d99a"),
    ci(382, 574, 2.4, "#f7d99a"),
    ci(366, 574, 2, "#fff2cc"),
    ci(390, 590, 2.6, "#f7d99a"),
    ci(378, 600, 2, "#ffe0a8"),
  );
  // head
  s.add(
    // neck
    rr(218, 450, 24, 16, 5, "#b9713c"),
    // ear knobs
    ci(190, 424, 11, "#e8b25a"),
    ci(266, 424, 11, "#e8b25a"),
    ci(190, 424, 4, "#8a5a3a"),
    ci(266, 424, 4, "#8a5a3a"),
    // head box
    rr(196, 396, 64, 58, 15, robotHead),
    rr(196, 396, 64, 16, 12, "#b8f0e4", 'opacity=".55"'),
    // antenna
    sp("M228 396 C 226 380 232 368 236 360", "#8a5a3a", 4),
    s.halo(240, 354, 26, "#ffd166", 0.65, 0.4),
    ci(240, 354, 9, "#ffd166"),
    ci(237, 351, 3, "#fffbe8"),
    // face screen
    rr(206, 410, 44, 28, 10, "#1f3f52"),
    ci(218, 422, 5.2, "#ffe08a"),
    ci(238, 422, 5.2, "#ffe08a"),
    ci(216.4, 420.4, 1.8, "#ffffff"),
    ci(236.4, 420.4, 1.8, "#ffffff"),
    sp("M220 431 Q 228 436 236 431", "#ffe08a", 2.4),
    ci(208, 440, 3.4, "#ff9a9a", 'opacity=".55"'),
    ci(248, 440, 3.4, "#ff9a9a", 'opacity=".55"'),
    // little flower tucked by ear
    flowerHead(274, 404, 10, "#fff6e8", "#ffd166", 6, 10),
  );
  // little bird perched on robot's head
  s.add(
    gp(
      "translate(214 390)",
      `<ellipse cx="0" cy="-6" rx="12" ry="9" fill="#7fc4e8"/><circle cx="9" cy="-13" r="7.5" fill="#8fd0ee"/><polygon points="15,-14 23,-11 15,-9" fill="#ffb347"/><circle cx="11" cy="-14" r="1.5" fill="#2a2a3a"/><path d="M-8 -8 C-16 -14 -20 -8 -24 -12 C-18 -4 -12 -2 -6 -4 Z" fill="#5fa8d8"/><path d="M-2 -4 C0 0 6 0 8 -4" fill="none" stroke="#fff6e0" stroke-width="2.4"/><circle cx="-2" cy="-2" r="2.4" fill="#ffd166"/>`,
    ),
  );

  // ---- picnic basket ----
  s.add(
    ellipse(474, 680, 66, 14, "#8a3a3a", 'opacity=".22"'),
    // handle
    sp("M432 600 C 432 548 516 548 516 600", "#b97a42", 10),
    sp("M432 600 C 432 548 516 548 516 600", "#e8b25a", 3, 'opacity=".6"'),
    // cloth & contents peeking
    poly([[424, 604], [444, 570], [470, 588], [494, 566], [520, 600]], "#fff6e8"),
    poly([[424, 604], [444, 570], [456, 592]], "#ef6f6f", 'opacity=".85"'),
    // baguette
    gp(
      "translate(506 574) rotate(34)",
      rr(-9, -48, 18, 66, 9, "#e8b25a") +
        sp("M-4 -34 L4 -28 M-5 -18 L4 -12 M-4 -2 L4 4", "#b97a42", 2.6, 'opacity=".7"'),
    ),
    // apple
    ci(446, 590, 11, "#ef6f6f"),
    ci(443, 586, 3.4, "#ffc2c2", 'opacity=".7"'),
    sp("M446 580 L448 574", "#7a4a2a", 2.4),
    // basket body
    pg("M416 604 C 420 640 430 676 446 684 L496 684 C 512 676 522 640 526 604 Z", "#c98848"),
    pg("M416 604 C 420 640 430 676 446 684 L462 684 C 448 668 442 636 440 604 Z", "#e0a45c", 'opacity=".7"'),
    ellipse(471, 604, 55, 14, "#8a5632"),
    ellipse(471, 602, 48, 10, "#b97a42"),
    rr(414, 600, 114, 12, 6, "#e0a45c"),
    // weave
    sp("M424 630 L520 630 M428 650 L516 650 M434 668 L510 668", "#8a5632", 3.2, 'opacity=".6"'),
    sp("M440 612 L448 682 M462 612 L466 684 M486 612 L482 684 M506 612 L502 678", "#8a5632", 3, 'opacity=".5"'),
    // cloth corner hanging
    poly([[500, 604], [536, 606], [520, 634], [506, 618]], "#fff6e8"),
    poly([[506, 604], [536, 606], [524, 620]], "#ef6f6f", 'opacity=".7"'),
  );

  // ---- plate with picnic food ----
  s.add(
    ellipse(352, 652, 62, 16, "#1f4a3a", 'opacity=".2"'),
    ellipse(350, 644, 60, 18, "#e6ecf0"),
    ellipse(350, 641, 52, 14, "#ffffff"),
    ellipse(350, 642, 42, 10, "#f2f6f8"),
    // sandwiches
    gp(
      "translate(330 632) rotate(-8)",
      poly([[-24, 8], [22, 8], [-2, -18]], "#f7d99a") +
        poly([[-18, 5], [16, 5], [-2, -13]], "#fff2cc") +
        poly([[-14, 3], [12, 3], [-2, -8]], "#8fd06a") +
        poly([[-10, 0], [8, 0], [-2, -6]], "#ff8a7a"),
    ),
    gp(
      "translate(372 634) rotate(10)",
      poly([[-22, 8], [20, 8], [-2, -17]], "#f7d99a") +
        poly([[-16, 5], [14, 5], [-2, -12]], "#fff2cc") +
        poly([[-12, 3], [10, 3], [-2, -7]], "#ffd166") +
        poly([[-8, 0], [6, 0], [-2, -5]], "#ff8a7a"),
    ),
    // cupcake
    gp(
      "translate(352 620)",
      poly([[-11, 0], [11, 0], [7, 16], [-7, 16]], "#ff9ab8") +
        sp("M-6 2 L-4 14 M0 2 L0 14 M6 2 L4 14", "#ffd0da", 2, 'opacity=".8"') +
        `<path d="M-13 0 C -15 -10 -6 -14 0 -18 C 6 -14 15 -10 13 0 Z" fill="#fff6e8"/>` +
        ci(0, -19, 4.2, "#ef5a6a"),
        ),
    // strawberries
    ci(384, 646, 6, "#ef5a6a"),
    ci(396, 648, 5, "#ef5a6a"),
    ci(442, 606, 0.1, "#000000", 'opacity="0"'),
  );

  // ---- ants marching across the blanket ----
  s.add(
    sp("M-10 792 C 90 760 200 746 300 730 C 390 716 470 690 520 664 C 548 648 566 664 580 686", "#8a5a3a", 2.6, 'opacity=".22" stroke-dasharray="2 9"'),
    ant(560, 760, 1.25, -160, "#3a2a4a", "#ffd9a0"),
    ant(524, 724, 1.2, -155, "#3a2a4a", "#ffd9a0"),
    ant(486, 692, 1.15, -150, "#3a2a4a", "#ffd9a0"),
    ant(446, 672, 1.15, -160, "#3a2a4a", "#ffd9a0"),
    ant(408, 658, 1.1, -170, "#3a2a4a", "#ffd9a0"),
    ant(392, 632, 1.05, 190, "#3a2a4a", "#ffd9a0"),
    ant(420, 640, 1.0, -175, "#3a2a4a", "#ffd9a0"),
    ant(300, 724, 1.1, -160, "#3a2a4a", "#ffd9a0"),
    ant(228, 738, 1.05, 160, "#3a2a4a", "#ffd9a0"),
    ant(540, 610, 0.85, 120, "#3a2a4a", "#ffd9a0"),
  );

  // ---- foreground grass, flowers, butterfly ----
  for (const [gx, gy, gs] of [
    [20, 772, 44],
    [68, 792, 38],
    [148, 790, 34],
    [286, 804, 30],
    [508, 800, 42],
    [566, 778, 44],
    [590, 742, 36],
    [430, 804, 30],
  ] as const) {
    s.add(grassTuft(gx, gy, gs, "#2f7048"));
  }
  s.add(
    wildflower(36, 790, 66, 15, "#fff6e0", "#ffd166", "#2f7048", 6, 6),
    wildflower(96, 786, 52, 12, "#ffb3c8", "#ffe08a", "#2f7048", 6, -5),
    wildflower(580, 772, 64, 15, "#ffd166", "#e8874a", "#2f7048", 7, -6),
    wildflower(532, 794, 48, 11, "#fff6e0", "#ffd166", "#2f7048", 6, 4),
    wildflower(196, 792, 44, 10, "#ff9ab8", "#ffe08a", "#2f7048", 6, 3),
    wildflower(404, 782, 40, 10, "#b7a4ff", "#ffe08a", "#2f7048", 6, -3),
  );
  // butterfly
  s.add(
    gp(
      "translate(118 560) rotate(-16)",
      `<ellipse cx="-10" cy="-4" rx="12" ry="8" fill="#ffd166" opacity=".95" transform="rotate(-30 -10 -4)"/><ellipse cx="10" cy="-4" rx="12" ry="8" fill="#ffb3c8" opacity=".95" transform="rotate(30 10 -4)"/><ellipse cx="-8" cy="6" rx="8" ry="6" fill="#ff9a8a" opacity=".9" transform="rotate(24 -8 6)"/><ellipse cx="8" cy="6" rx="8" ry="6" fill="#ffd166" opacity=".9" transform="rotate(-24 8 6)"/><rect x="-1.6" y="-9" width="3.2" height="18" rx="1.6" fill="#5a3a2a"/>`,
    ),
  );
  s.add(sparkle(150, 340, 7, "#ffffff", 0.8, 12), sparkle(410, 380, 6, "#ffffff", 0.7, 18), sparkle(500, 470, 6, "#fff8dc", 0.65, 10));
  s.vignette(0.26, "#143a2a");
}

/* ------------------------------------------------------------------ */
/* 255 — The Dream Factory                                             */
/* ------------------------------------------------------------------ */

export function card255(s: Scene): void {
  const bg = s.linAt(
    [
      [0, "#0e0a28"],
      [0.32, "#1c1446"],
      [0.62, "#332060"],
      [0.85, "#2a1848"],
      [1, "#190e2c"],
    ],
    300,
    0,
    300,
    800,
  );
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(25501, 64, [0, 0, 600, 400], ["#fff6d8", "#ffe6a0", "#c8b8ff", "#ffc2e0"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6, color: "#fff6d8" }));
  s.add(s.halo(452, 108, 130, "#ffe09a", 0.55, 0.4), crescent(452, 108, 42, "#ffe09a", -28), crescent(452, 108, 33, "#fff3c8", -28, 0.55));
  s.add(cloud(120, 300, 180, "#2c2260", 0.8), cloud(522, 268, 150, "#30246a", 0.7), cloud(60, 190, 120, "#241c54", 0.65));

  // distant rooftops
  s.add(ridge([[0, 442], [80, 420], [150, 436], [230, 412], [320, 434], [420, 408], [520, 430], [600, 414]], "#241a4c", 820));
  for (const [rx, ry, rw, rh, roof] of [
    [30, 424, 34, 40, "#2f2258"],
    [86, 414, 24, 34, "#3a2a66"],
    [510, 418, 30, 36, "#2f2258"],
    [560, 408, 26, 42, "#3a2a66"],
  ] as const) {
    s.add(rr(rx, ry, rw, rh, 2, "#2a1e50"), poly([[rx - 4, ry], [rx + rw / 2, ry - 16], [rx + rw + 4, ry]], roof));
  }

  // ---- chimney with star smoke ----
  const smokeF = s.blur(5);
  s.add(
    `<g filter="${smokeF}" opacity=".8">` +
      sp("M92 196 C 70 164 118 140 100 106 C 86 78 128 58 148 36", "#9f8ed8", 26, 'opacity=".55"') +
      sp("M98 176 C 136 150 156 130 178 96 C 196 68 176 50 208 28", "#c0a8f0", 18, 'opacity=".45"') +
      `</g>`,
  );
  s.add(star5(148, 42, 10, "#ffe08a", 0.95, -80), star5(182, 82, 7, "#fff2c4", 0.9, -70), star5(114, 118, 8, "#ffe08a", 0.85, -90), star5(198, 36, 6, "#ffc2e0", 0.9, -80), ci(140, 86, 3, "#fff6d8"), ci(164, 60, 2.4, "#fff6d8"));
  s.add(
    poly([[50, 660], [68, 216], [118, 216], [128, 660]], s.linAt([[0, "#8a4a62"], [0.5, "#5e3358"], [1, "#3a2148"]], 56, 216, 120, 660)),
    rr(60, 202, 66, 20, 6, "#8a4f6a"),
    rr(60, 202, 66, 6, 3, "#c98a9a", 'opacity=".6"'),
    rr(64, 250, 54, 7, 3, "#3a2148", 'opacity=".5"'),
    rr(62, 320, 58, 7, 3, "#3a2148", 'opacity=".5"'),
    rr(58, 400, 62, 7, 3, "#3a2148", 'opacity=".5"'),
    poly([[66, 216], [76, 216], [64, 560], [54, 560]], "#fff0dc", 'opacity=".2"'),
  );

  // ---- factory hall ----
  const wall = s.linAt([[0, "#4a2c64"], [0.45, "#3a2256"], [1, "#22143a"]], 0, 380, 0, 780);
  s.add(
    // sawtooth roof
    poly([[30, 392], [30, 340], [140, 392]], "#523074"),
    poly([[140, 392], [140, 344], [250, 392]], "#4a2c6a"),
    poly([[250, 392], [390, 392], [390, 338], [500, 392]], "#432862"),
    poly([[500, 392], [500, 346], [580, 389], [580, 392]], "#3f265c"),
    rr(26, 386, 560, 400, 6, wall),
    rr(26, 386, 560, 14, 4, "#6a3f86", 'opacity=".5"'),
    // big roof gears
    s.halo(452, 356, 84, "#ffd27a", 0.45, 0.4),
    gear(452, 356, 48, 12, "#d99a4a", "#2c1838", 12),
    gear(508, 392, 26, 9, "#c07a3e", "#2c1838", 20),
    ci(452, 356, 7, "#ffe6a0"),
    // right little vent stack
    rr(544, 318, 26, 74, 5, "#5a3560"),
    rr(538, 310, 38, 12, 5, "#8a4f6a"),
    sp("M557 306 C 552 286 568 276 560 258", "#c0a8f0", 8, 'opacity=".45"'),
  );

  // ---- interior arch cutaway ----
  const archD = "M62 692 L62 526 C 62 436 138 410 300 410 C 462 410 538 436 538 526 L538 692 Z";
  const archClip = s.clipRaw(`<path d="${archD}"/>`);
  s.add(pg(archD, s.linAt([[0, "#6b3c68"], [0.45, "#8a4a62"], [0.8, "#5a3258"], [1, "#3a2248"]], 0, 410, 0, 692)));
  let interior = "";
  // back wall paneling & shelves with tiny bottles
  interior += sp("M62 544 L538 544", "#2f1c44", 4, 'opacity=".5"');
  interior += rr(84, 462, 150, 10, 4, "#3a2248") + rr(392, 462, 126, 10, 4, "#3a2248");
  for (let i = 0; i < 5; i++) {
    const c = ["#ffd27a", "#7fe6dc", "#ff9ab8", "#c8a4ff", "#9ff5c4"][i];
    interior += s.halo(102 + i * 26, 448, 16, c, 0.55, 0.4) + rr(96 + i * 26, 434, 12, 26, 5, c, 'opacity=".8"') + rr(100 + i * 26, 427, 4, 8, 2, "#e8b25a");
    interior += s.halo(412 + i * 20, 448, 14, c, 0.5, 0.4) + rr(407 + i * 20, 436, 10, 22, 4, c, 'opacity=".8"');
  }
  // pipes
  interior += sp("M104 510 L 214 510 C 232 510 232 528 232 540", "#8a4f3a", 12) + sp("M104 510 L 214 510 C 232 510 232 528 232 540", "#e8a45a", 4, 'opacity=".7"');
  interior += `<circle cx="152" cy="510" r="12" fill="none" stroke="#e8b25a" stroke-width="5"/><circle cx="152" cy="510" r="4" fill="#e8b25a"/>`;
  interior += sp("M532 500 L 452 500 C 436 500 436 516 436 526", "#8a4f3a", 12) + sp("M532 500 L 452 500 C 436 500 436 516 436 526", "#e8a45a", 4, 'opacity=".7"');
  // floor strip
  interior += rr(62, 664, 476, 30, 0, "#2a1a3e");
  interior += sp("M62 666 L538 666", "#6a4a8a", 3, 'opacity=".5"');
  // hanging lamps
  for (const [lx, ly] of [
    [128, 470],
    [500, 462],
  ] as const) {
    interior += sp(`M${lx} 412 L${lx} ${ly - 16}`, "#3a2248", 4);
    interior += s.halo(lx, ly, 38, "#ffd27a", 0.65, 0.4) + rr(lx - 11, ly - 14, 22, 26, 8, "#ffe08a") + rr(lx - 14, ly - 18, 28, 6, 3, "#c9883f") + ci(lx, ly, 5, "#fffbe8");
  }
  s.add(`<g clip-path="${archClip}">${interior}</g>`);
  // arch trim
  s.add(
    sp("M62 692 L62 526 C 62 436 138 410 300 410 C 462 410 538 436 538 526 L538 692", "#c9883f", 11),
    sp("M62 692 L62 526 C 62 436 138 410 300 410 C 462 410 538 436 538 526 L538 692", "#ffe0a0", 3, 'opacity=".65"'),
    rr(52, 690, 496, 26, 8, s.linAt([[0, "#a8643a"], [0.5, "#7a4534"], [1, "#4a2a30"]], 0, 690, 0, 720)),
    rr(56, 694, 488, 5, 2.5, "#e8b25a", 'opacity=".55"'),
  );

  // ---- funnel & dream stream ----
  s.add(
    s.halo(310, 500, 110, "#ffe08a", 0.45, 0.42),
    sp("M244 420 L 268 420 M352 420 L 376 420", "#e8b25a", 6),
    rr(262, 414, 96, 16, 7, s.linAt([[0, "#ffe6a0"], [0.5, "#d99a4a"], [1, "#9a5a34"]], 262, 414, 358, 430)),
    pg("M270 428 L 350 428 L 334 478 L 324 502 L 296 502 L 286 478 Z", s.linAt([[0, "#f0b868"], [0.5, "#c07a3e"], [1, "#7c4530"]], 270, 428, 350, 502)),
    pg("M276 432 L 292 432 L 302 500 L 296 500 L 286 478 Z", "#fff0c2", 'opacity=".35"'),
    rr(292, 498, 36, 10, 4, "#8a4f34"),
    ci(310, 456, 5, "#ffe6a0"),
  );
  // stream of luminous dream liquid
  s.add(
    `<path d="M310 506 L310 544" stroke="#ffe08a" stroke-width="20" stroke-linecap="round" opacity=".35" filter="${s.blur(4)}"/>`,
    sp("M310 506 L310 542", "#ffe08a", 8),
    sp("M310 506 L310 542", "#fffbe6", 3),
  );
  s.add(
    dust(25502, 18, [304, 508], [316, 546], 16, ["#fffbe6", "#ffe08a", "#7fe6dc", "#ffc2e0"], { rMax: 2.6, sparkle: 0.35, oMin: 0.5, oMax: 1 }),
  );

  // ---- conveyor belt ----
  s.add(
    // supports
    sp("M150 646 L 146 682 M300 634 L 298 676 M452 622 L 456 678", "#3a2444", 9),
    sp("M134 682 L 166 682 M286 676 L 314 676 M440 678 L 470 678", "#2c1a3a", 7),
    // belt
    sp("M92 645 L 544 606", "#1f1634", 26),
    sp("M92 636 L 544 597", "#5c4c7c", 5, 'opacity=".85"'),
    sp("M92 653 L 544 614", "#3a2a52", 5, 'opacity=".8"'),
    // motion ticks on belt
    sp("M132 640 L 168 637 M198 629 L 234 626 M262 620 L 298 617 M328 611 L 364 608 M396 603 L 432 600 M462 595 L 498 592", "#8a7aaa", 3, 'opacity=".6"'),
  );
  // rollers
  s.add(
    gear(102, 641, 30, 10, "#c9883f", "#2a1a3a", 6),
    ci(102, 641, 9, "#ffe0a0"),
    gear(532, 606, 26, 10, "#c9883f", "#2a1a3a", 14),
    ci(532, 606, 8, "#ffe0a0"),
  );
  for (const [rx, ry, rr3] of [
    [170, 638, 11],
    [250, 631, 11],
    [330, 625, 11],
    [410, 618, 11],
    [480, 612, 11],
  ] as const) {
    s.add(ci(rx, ry, rr3, "#43305c"), ci(rx, ry, rr3 * 0.45, "#e8b25a"));
  }

  // ---- dream bottles on the belt ----
  const bottle = (x: number, bottom: number, kind: "moon" | "cloud" | "star" | "planet" | "heart", col: string, glow: string): string => {
    let b = s.halo(x, bottom - 34, 56, glow, 0.55, 0.42);
    b += rr(x - 20, bottom - 56, 40, 56, 15, col, 'opacity=".26"');
    b += rr(x - 9, bottom - 76, 18, 24, 5, col, 'opacity=".3"');
    b += rr(x - 21, bottom - 57, 42, 57, 16, "none", `stroke="#d9f6f2" stroke-width="2.6" opacity=".85"`);
    b += rr(x - 10, bottom - 77, 20, 24, 5, "none", 'stroke="#d9f6f2" stroke-width="2.4" opacity=".8"');
    b += rr(x - 9, bottom - 84, 18, 10, 3.5, "#e8b25a") + rr(x - 9, bottom - 84, 18, 3.5, 1.5, "#ffe6a0", 'opacity=".7"');
    b += ellipse(x, bottom - 6, 15, 5, "#ffffff", 'opacity=".22"');
    b += rr(x - 15, bottom - 48, 6, 32, 3, "#ffffff", 'opacity=".55"');
    b += ellipse(x, bottom - 30, 15, 17, col, 'opacity=".45"');
    if (kind === "moon") b += crescent(x - 2, bottom - 30, 11, "#fff2c8", -30);
    if (kind === "cloud") b += cloud(x - 2, bottom - 22, 30, "#fffbe6", 0.95) + sparkle(x + 2, bottom - 42, 5, "#fffbe6", 0.95, 10);
    if (kind === "star") b += star5(x, bottom - 30, 13, "#fff2c8", 0.98, -80) + ci(x - 8, bottom - 42, 2.4, "#fffbe6") + ci(x + 9, bottom - 20, 2, "#fffbe6");
    if (kind === "planet") b += `<circle cx="${x - 1}" cy="${bottom - 30}" r="10" fill="#fff2c8"/><ellipse cx="${x - 1}" cy="${bottom - 30}" rx="16" ry="5" fill="none" stroke="#ffe08a" stroke-width="2.6" transform="rotate(-20 ${x - 1} ${bottom - 30})"/>`;
    if (kind === "heart") b += heart(x, bottom - 28, 13, "#ffe6e0");
    return b;
  };
  s.add(
    bottle(142, 622, "moon", "#7fd8f0", "#7fe6dc"),
    bottle(222, 616, "cloud", "#ffb8d0", "#ff9ab8"),
    bottle(302, 610, "star", "#ffe08a", "#ffe08a"),
    bottle(384, 604, "planet", "#c8a4ff", "#c8a4ff"),
    bottle(464, 598, "heart", "#9ff5c4", "#9ff5c4"),
  );

  // ---- little brass robot arm nudging the last bottle ----
  s.add(
    rr(538, 700, 44, 34, 8, "#5a3560"),
    sp("M548 704 L 520 650 L 486 606", "#b9713c", 13),
    sp("M548 704 L 520 650 L 486 606", "#f0c272", 4, 'opacity=".65"'),
    ci(520, 650, 11, "#e8b25a"),
    ci(520, 650, 5, "#7c4530"),
    ci(486, 606, 9, "#e8b25a"),
    sp("M486 606 L 472 598 M486 606 L 474 618", "#b9713c", 7),
    ci(470, 596, 4, "#ffe6a0"),
    ci(472, 620, 4, "#ffe6a0"),
  );

  // ---- foreground crates & gears ----
  s.add(
    // left crate
    poly([[24, 782], [46, 706], [178, 706], [196, 782]], "#4a2e4c"),
    poly([[24, 782], [46, 706], [66, 706], [48, 782]], "#6b3f62"),
    poly([[46, 706], [178, 706], [178, 722], [42, 722]], "#6b3f62"),
    rr(34, 742, 164, 8, 3, "#8a5670", 'opacity=".65"'),
    rr(30, 766, 168, 8, 3, "#8a5670", 'opacity=".5"'),
    sp("M70 722 L 64 782 M134 722 L 138 782", "#3a2240", 4, 'opacity=".6"'),
    // bottles in left crate
    s.halo(84, 690, 40, "#ffd27a", 0.55, 0.4),
    rr(72, 664, 26, 48, 10, "#ffd27a", 'opacity=".32"'),
    rr(72, 664, 26, 48, 10, "none", 'stroke="#fff2d6" stroke-width="2.2" opacity=".8"'),
    rr(79, 650, 12, 18, 4, "#ffd27a", 'opacity=".4"'),
    rr(78, 644, 14, 8, 3, "#e8b25a"),
    star5(85, 688, 9, "#fff6d8", 0.95, -80),
    s.halo(128, 682, 40, "#7fe6dc", 0.5, 0.4),
    rr(116, 656, 26, 52, 10, "#7fe6dc", 'opacity=".3"'),
    rr(116, 656, 26, 52, 10, "none", 'stroke="#d9f6f2" stroke-width="2.2" opacity=".8"'),
    rr(123, 642, 12, 18, 4, "#7fe6dc", 'opacity=".4"'),
    rr(122, 636, 14, 8, 3, "#e8b25a"),
    cloud(129, 694, 28, "#fffbe6", 0.95),
    // right crate with gears
    poly([[430, 790], [446, 722], [574, 722], [588, 790]], "#3f2850"),
    poly([[430, 790], [446, 722], [468, 722], [454, 790]], "#5e3c6a"),
    poly([[446, 722], [574, 722], [574, 738], [442, 738]], "#5e3c6a"),
    rr(440, 756, 148, 8, 3, "#7c5488", 'opacity=".6"'),
    gear(482, 704, 30, 10, "#d99a4a", "#2c1838", 10),
    gear(526, 710, 22, 8, "#c07a3e", "#2c1838", 22),
    gear(556, 692, 15, 7, "#e8b25a", "#2c1838", 6),
    ci(482, 704, 6, "#ffe6a0"),
  );
  s.add(dust(25503, 22, [80, 550], [520, 420], 110, ["#ffe08a", "#ffc2e0", "#9ff5e4", "#c8a4ff"], { rMax: 2.6, sparkle: 0.4, oMin: 0.25, oMax: 0.8 }));
  s.add(sparkle(250, 336, 7, "#fff6d8", 0.85, 12), sparkle(560, 420, 7, "#fff6d8", 0.8, 20), sparkle(392, 330, 6, "#fff6d8", 0.75, 10));
  s.vignette(0.46, "#080418");
}

/* ------------------------------------------------------------------ */
/* 256 — The Camera and the Wind                                       */
/* ------------------------------------------------------------------ */

export function card256(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#2c7c92"],
      [0.3, "#5eb0a4"],
      [0.56, "#b6d6a0"],
      [0.78, "#f4d092"],
      [1, "#ffe4b2"],
    ],
    300,
    0,
    300,
    700,
  );
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(486, 248, 190, "#ffe9a8", 0.7, 0.42), ci(486, 248, 44, "#fff2c4"), ci(486, 248, 34, "#fffbe8", 'opacity=".85"'));
  s.add(
    lightShaft(s, [[420, 220], [560, 220], [420, 800], [40, 800]], "#ffe9b0", 0.2, 16),
    lightShaft(s, [[470, 240], [520, 240], [300, 800], [130, 800]], "#fff0c8", 0.13, 14),
  );
  s.add(
    cloud(120, 172, 150, "#fff2d8", 0.85),
    cloud(124, 170, 104, "#ffe2bc", 0.55),
    cloud(410, 142, 130, "#fff2d8", 0.8),
    cloud(560, 300, 110, "#fff2d4", 0.75),
    cloud(56, 312, 96, "#fff0d2", 0.65),
  );
  s.add(gull(262, 190, 0.9, "#fffbe8", 0.85), gull(304, 168, 0.65, "#fffbe8", 0.8), gull(540, 196, 0.75, "#fffbe8", 0.8));
  // tiny hot air balloon
  s.add(
    gp(
      "translate(126 226) rotate(-6)",
      `<path d="M0 -26 C 18 -26 24 -10 16 4 C 10 14 6 18 4 22 L-4 22 C-6 18 -10 14 -16 4 C-24 -10 -18 -26 0 -26 Z" fill="#ff9a7a"/>` +
        `<path d="M0 -26 C 8 -26 12 -10 8 4 C 5 14 3 18 2 22 L-2 22 C-3 18 -5 14 -8 4 C-12 -10 -8 -26 0 -26 Z" fill="#ffe0a0"/>` +
        sp("M-4 22 L-3 30 M4 22 L3 30", "#7a4a2a", 1.6) +
        rr(-5, 30, 10, 8, 2, "#b9713c"),
    ),
  );

  // valley and hills
  s.add(
    ridge([[0, 494], [120, 456], [240, 476], [360, 444], [480, 470], [600, 450]], "#7fb0a4", 820, { opacity: 0.7 }),
    ridge([[0, 524], [140, 494], [280, 510], [420, 486], [600, 506]], "#6aa38c", 820, { opacity: 0.85 }),
  );
  // winding river in the valley
  s.add(
    pg("M348 508 C 320 538 372 560 428 570 C 486 580 522 602 566 630 L596 630 C 552 594 502 568 442 558 C 396 550 366 534 382 508 Z", "#c8ecf0", 'opacity=".85"'),
    sp("M372 520 C 364 544 410 558 462 568", "#ffffff", 3, 'opacity=".5"'),
  );
  s.add(pine(70, 536, 60, "#4f8a74", 0.85), pine(100, 540, 44, "#4f8a74", 0.8), pine(516, 524, 56, "#4f8a74", 0.8), pine(548, 534, 44, "#4f8a74", 0.75));
  // tiny cottage in valley
  s.add(
    gp(
      "translate(236 516)",
      rr(0, -18, 26, 18, 2, "#fff2dc") + poly([[-4, -18], [13, -32], [30, -18]], "#e8755a") + rr(13, -12, 6, 12, 1.5, "#7a4a3a") + rr(4, -13, 6, 6, 1, "#ffd166") + sp("M22 -30 C 24 -40 18 -46 24 -56", "#fff6e0", 3, 'opacity=".6"'),
    ),
  );
  // midground hills
  s.add(
    ridge([[-20, 640], [80, 596], [200, 580], [330, 600], [460, 626], [620, 640]], s.linAt([[0, "#6aa86a"], [0.55, "#4f8f5e"], [1, "#356f54"]], 0, 580, 0, 720)),
    ridge([[-20, 716], [110, 686], [260, 700], [400, 680], [520, 700], [630, 690]], s.linAt([[0, "#4f9458"], [0.5, "#3a7a50"], [1, "#1f5344"]], 0, 680, 0, 800)),
  );
  s.add(roundTree(60, 590, 44, 38, "#5a3d2e", "#3f8058", "#78b87a"), roundTree(560, 630, 40, 34, "#5a3d2e", "#357055", "#6aa86a"));

  // ---- camera on tripod ----
  s.add(ellipse(246, 726, 120, 16, "#1f4a3c", 'opacity=".3"'));
  // tripod legs (behind body)
  s.add(
    sp("M234 474 L 144 712", "#5c3a2a", 11),
    sp("M234 474 L 144 712", "#a06a44", 3, 'opacity=".7"'),
    sp("M246 474 L 336 706", "#5c3a2a", 11),
    sp("M246 474 L 336 706", "#a06a44", 3, 'opacity=".7"'),
    sp("M240 476 L 247 722", "#432a22", 9),
    sp("M186 606 L 160 690 M186 606 L 204 700", "#8a5236", 4, 'opacity=".8"'),
    sp("M290 592 L 316 678 M290 592 L 278 676", "#8a5236", 4, 'opacity=".8"'),
    ci(186, 606, 8, "#e8b25a"),
    ci(290, 592, 8, "#e8b25a"),
    ci(186, 606, 3.4, "#7c4530"),
    ci(290, 592, 3.4, "#7c4530"),
    // brass feet
    poly([[136, 714], [154, 710], [158, 726], [138, 730]], "#e8b25a"),
    poly([[328, 708], [346, 702], [350, 718], [332, 724]], "#e8b25a"),
    poly([[240, 720], [254, 720], [256, 734], [238, 734]], "#b9713c"),
    // head plate
    rr(210, 458, 62, 14, 5, "#c9883f"),
    rr(210, 458, 62, 5, 2.5, "#ffe6a0", 'opacity=".7"'),
    ci(240, 472, 9, "#b9713c"),
    ci(240, 472, 4, "#ffe6a0"),
  );

  // camera body
  const leather = s.linAt([[0, "#3f7f88"], [0.4, "#2a5f6c"], [1, "#173c4c"]], 170, 350, 326, 466);
  const brassC = s.linAt([[0, "#ffe6a0"], [0.45, "#e0a44a"], [1, "#9a5f34"]], 170, 326, 330, 400);
  s.add(
    // strap loop
    pg("M176 372 C 140 398 132 446 156 484 C 164 494 178 488 172 476 C 154 448 158 412 182 390 Z", "#c9603f"),
    sp("M172 378 C 144 404 138 444 158 476", "#ff9a6a", 2.4, 'opacity=".65"'),
    // body
    rr(170, 352, 156, 112, 18, leather),
    rr(178, 362, 140, 34, 12, "#5fa0a0", 'opacity=".22"'),
    // leather texture lines
    sp("M186 388 L 308 388 M186 404 L 308 404 M186 420 L 308 420 M186 436 L 308 436", "#102c3a", 1.8, 'opacity=".35"'),
    // brass top & bottom plates
    rr(166, 340, 164, 24, 9, brassC),
    rr(170, 344, 156, 6, 3, "#fff0c2", 'opacity=".65"'),
    rr(166, 448, 164, 18, 9, brassC),
    rr(170, 452, 156, 4, 2, "#fff0c2", 'opacity=".45"'),
    // corner caps
    rr(170, 356, 14, 14, 4, "#e0a44a"),
    rr(312, 356, 12, 14, 4, "#e0a44a"),
    rr(170, 436, 14, 14, 4, "#e0a44a"),
    rr(312, 436, 12, 14, 4, "#e0a44a"),
    // front emblem gear
    ci(214, 412, 21, "#1c4654"),
    gear(214, 412, 17, 9, "#e8b25a", "#5c3324", 0),
    ci(214, 412, 4.5, "#ffe6a0"),
    // viewfinder box
    rr(190, 316, 44, 30, 8, "#c9883f"),
    rr(194, 320, 36, 8, 4, "#ffe6a0", 'opacity=".6"'),
    ci(210, 332, 9, "#173c4c"),
    ci(210, 332, 6, "#8fd8e0"),
    ci(208, 330, 2, "#ffffff"),
    // shutter button & winder
    ci(248, 336, 7, "#e2554a"),
    ci(246, 334, 2.4, "#ffb0a0"),
    ci(316, 332, 12, "#c9883f"),
    ci(316, 332, 5, "#7c4530"),
    sp("M316 332 L 332 322", "#e8b25a", 4),
    ci(334, 320, 5, "#ffe6a0"),
  );
  // flash dish on top
  s.add(
    sp("M286 342 L 294 314", "#b9713c", 6),
    s.halo(302, 292, 96, "#fff2c4", 0.75, 0.4),
    gp(
      "translate(302 292) rotate(-18)",
      `<circle r="30" fill="#c9b08a"/><circle r="27" fill="#fff2d2"/><circle r="20" fill="none" stroke="#e0c8a0" stroke-width="2.4"/><circle r="12" fill="none" stroke="#e0c8a0" stroke-width="2.4"/><circle r="9" fill="#fffbe8"/>` +
        sp("M-24 -10 A 26 26 0 0 1 -2 -25", "#ffffff", 4, 'opacity=".8"'),
    ),
    sparkle(320, 268, 12, "#fffbe8", 0.95, 10),
    sparkle(282, 278, 7, "#fffbe8", 0.8, 20),
  );
  // lens assembly on right side
  s.add(
    ellipse(332, 406, 30, 56, brassC),
    ellipse(338, 406, 27, 52, "#183f4e"),
    ellipse(342, 406, 23, 47, "#2a5f6c"),
    ellipse(346, 406, 22, 46, "none", 'stroke="#e8b25a" stroke-width="5"'),
    ellipse(348, 406, 17, 38, s.radAt([[0, "#ffffff"], [0.28, "#bfeef2"], [0.58, "#7fb8e0"], [0.82, "#8a6ad0"], [1, "#3a2a6a"]], 344, 396, 46)),
    ellipse(348, 406, 8, 18, "#1c2a5a", 'opacity=".7"'),
    ellipse(344, 392, 5, 12, "#ffffff", 'opacity=".55" transform="rotate(20 344 392)"'),
    // focus ring ticks
    [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const a = -Math.PI * 0.86 + (i / 6) * Math.PI * 1.72;
      return sp(`M${f(334 + Math.cos(a) * 23)} ${f(406 + Math.sin(a) * 48)} L${f(334 + Math.cos(a) * 28)} ${f(406 + Math.sin(a) * 55)}`, "#ffe6a0", 2.6, 'opacity=".8"');
    }).join(""),
    // little top detail
    rr(296, 350, 20, 10, 4, "#b9713c"),
  );
  s.add(s.halo(366, 406, 46, "#bff4ff", 0.45, 0.4));

  // ---- swirling wind ribbons & leaves ----
  s.add(
    // soft glow under swirl
    s.halo(486, 350, 240, "#ffe9b8", 0.25, 0.45),
    // ribbons
    sp("M372 368 C 410 306 468 292 514 256 C 558 222 548 162 500 162 C 462 162 448 208 482 226 C 524 248 584 212 590 152", "#ffcf7a", 15, 'opacity=".9"'),
    sp("M372 368 C 410 306 468 292 514 256 C 558 222 548 162 500 162 C 462 162 448 208 482 226 C 524 248 584 212 590 152", "#fff6dc", 5, 'opacity=".55"'),
    sp("M370 398 C 420 356 490 372 538 330 C 584 290 566 244 526 250 C 490 256 486 300 518 314 C 558 332 592 300 600 260", "#ff9a7a", 15, 'opacity=".92"'),
    sp("M370 398 C 420 356 490 372 538 330 C 584 290 566 244 526 250 C 490 256 486 300 518 314 C 558 332 592 300 600 260", "#fff0e0", 5, 'opacity=".5"'),
    sp("M374 424 C 432 446 484 408 536 432 C 584 454 584 512 534 524 C 492 534 476 496 508 480 C 542 464 582 490 596 530", "#6fd6c8", 15, 'opacity=".9"'),
    sp("M374 424 C 432 446 484 408 536 432 C 584 454 584 512 534 524 C 492 534 476 496 508 480 C 542 464 582 490 596 530", "#e6fffa", 5, 'opacity=".5"'),
    sp("M366 386 C 392 330 436 300 476 286 C 512 274 540 288 550 312", "#e6a8d8", 11, 'opacity=".85"'),
    sp("M366 386 C 392 330 436 300 476 286 C 512 274 540 288 550 312", "#fff0fa", 3.4, 'opacity=".55"'),
    // thin wind arcs
    sp("M398 440 C 440 468 470 452 500 470", "#ffffff", 4, 'opacity=".5"'),
    sp("M404 292 C 436 254 478 238 512 212", "#ffffff", 4, 'opacity=".45"'),
    sp("M532 566 C 552 574 576 570 592 556", "#ffffff", 3.4, 'opacity=".45"'),
  );
  // leaves in the swirl
  for (const [lx, ly, llen, la, lc, lv] of [
    [432, 330, 30, -40, "#7fbf6a", "#cfeeb0"],
    [494, 286, 26, 20, "#ffd166", "#fff0b8"],
    [544, 240, 28, -70, "#ff8a6a", "#ffd0b8"],
    [504, 190, 22, 150, "#e8b25a", "#fff0c0"],
    [470, 250, 24, 40, "#4f9a6a", "#b4e6b0"],
    [430, 452, 30, -30, "#7fbf6a", "#cfeeb0"],
    [486, 470, 26, 60, "#ffd166", "#fff0b8"],
    [546, 478, 26, -50, "#4f9a6a", "#b4e6b0"],
    [570, 520, 24, 120, "#ff8a6a", "#ffd0b8"],
    [544, 424, 22, -110, "#e8b25a", "#fff0c0"],
    [404, 336, 22, 30, "#8fcf7a", "#e0f8c8"],
    [478, 412, 22, 170, "#ffb3c8", "#ffe6ee"],
    [588, 316, 22, 80, "#7fbf6a", "#cfeeb0"],
    [520, 392, 20, -20, "#ffd166", "#fff0b8"],
  ] as const) {
    s.add(leaf(lx, ly, llen * 1.28, la, lc, lv));
  }
  // little glowing motes
  s.add(dust(25601, 26, [420, 380], [590, 300], 120, ["#fff6d8", "#ffe08a", "#bff4f0", "#ffc8e0"], { rMax: 3, sparkle: 0.3, oMin: 0.35, oMax: 0.9 }));

  // ---- foreground meadow & flowers ----
  for (const [gx, gy, gs] of [
    [20, 764, 44],
    [66, 786, 36],
    [118, 800, 34],
    [232, 786, 28],
    [368, 792, 30],
    [560, 764, 44],
    [596, 736, 38],
    [494, 800, 30],
  ] as const) {
    s.add(grassTuft(gx, gy, gs, "#235a46"));
  }
  s.add(
    wildflower(40, 784, 66, 15, "#fff2dc", "#ffd166", "#235a46", 6, 6),
    wildflower(96, 780, 52, 12, "#ff8a6a", "#ffe08a", "#235a46", 6, -4),
    wildflower(574, 780, 64, 15, "#ffd166", "#e8874a", "#235a46", 7, -6),
    wildflower(522, 794, 44, 11, "#fff2dc", "#ffd166", "#235a46", 6, 3),
    wildflower(178, 792, 40, 10, "#ffb3c8", "#ffe08a", "#235a46", 6, 3),
    wildflower(406, 790, 36, 9, "#c9a4ff", "#ffe08a", "#235a46", 6, -3),
  );
  // a little mushroom & rocks
  s.add(
    ellipse(452, 768, 28, 9, "#3a6a54", 'opacity=".6"'),
    rr(446, 746, 14, 22, 6, "#fff2dc"),
    pg("M430 748 C 432 728 472 728 474 748 Z", "#e8685a"),
    ci(444, 740, 3, "#fff2dc"),
    ci(460, 742, 2.4, "#fff2dc"),
    ellipse(316, 772, 22, 8, "#8fb0a0", 'opacity=".7"'),
  );
  s.add(sparkle(158, 500, 7, "#fff8dc", 0.8, 12), sparkle(348, 240, 8, "#fff8dc", 0.85, 16), sparkle(580, 396, 7, "#fff8dc", 0.8, 20), sparkle(320, 610, 6, "#fff8dc", 0.7, 10));
  s.vignette(0.3, "#0f2a2c");
}

/* ------------------------------------------------------------------ */
/* 257 — The Origami Engine                                            */
/* ------------------------------------------------------------------ */

export function card257(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#a4d8ee"],
      [0.4, "#d2edf4"],
      [0.72, "#fbe9e2"],
      [1, "#f9ded2"],
    ],
    300,
    0,
    300,
    800,
  );
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // folded paper sun
  s.add(
    s.halo(96, 108, 130, "#fff0b8", 0.7, 0.42),
    gp(
      "translate(96 108)",
      [0, 45, 90, 135, 180, 225, 270, 315].map((a) => poly([[0, -46], [12, -74], [0, -64], [-12, -74]], "#ffd97a", `transform="rotate(${a + 22})"`)).join("") +
        poly([[0, -42], [40, 0], [0, 0]], "#ffe6a0") +
        poly([[0, -42], [-40, 0], [0, 0]], "#fff6d8") +
        poly([[0, 0], [40, 0], [0, 42]], "#ffd97a") +
        poly([[0, 0], [-40, 0], [0, 42]], "#ffe6a0"),
    ),
  );
  // folded paper clouds
  const pCloud = (x: number, y: number, sc: number, fill: string, shade: string): string =>
    gp(
      `translate(${f(x)} ${f(y)}) scale(${f(sc)})`,
      poly([[-52, 12], [-38, -12], [-12, -24], [2, -8], [24, -28], [48, -8], [54, 12]], fill) +
        poly([[-52, 12], [-38, -12], [-12, -24], [-8, 12]], shade) +
        poly([[2, -8], [24, -28], [48, -8], [28, 12], [10, 12]], shade, 'opacity=".6"') +
        poly([[-38, -12], [-12, -24], [2, -8], [-16, 2]], "#ffffff", 'opacity=".55"') +
        sp("M-38 -12 L -12 -24 L 2 -8 L 24 -28 L 48 -8", "#b7c8e8", 2, 'opacity=".45"'),
    );
  s.add(
    pCloud(420, 128, 1.15, "#fffdf8", "#d4e2f4"),
    pCloud(172, 226, 0.82, "#fff8f4", "#ffd4de"),
    pCloud(544, 248, 0.72, "#fffdf8", "#d4e2f4"),
    pCloud(300, 74, 0.6, "#fff8f4", "#ffd4de"),
  );
  s.add(gull(250, 170, 0.85, "#ffffff", 0.85), gull(286, 152, 0.6, "#ffffff", 0.8), gull(490, 196, 0.7, "#ffffff", 0.75));

  // distant folded paper mountains
  s.add(
    poly([[-20, 470], [70, 372], [150, 446], [120, 470]], "#b7d6e8"),
    poly([[70, 372], [150, 446], [96, 470]], "#8fbcd8", 'opacity=".8"'),
    poly([[100, 470], [210, 344], [300, 440], [252, 472]], "#c8b8ec"),
    poly([[210, 344], [300, 440], [232, 472]], "#a48fd8", 'opacity=".8"'),
    poly([[196, 376], [210, 344], [232, 372], [214, 392], [204, 382]], "#fff6f4", 'opacity=".85"'),
    poly([[330, 470], [420, 382], [500, 452], [470, 474]], "#a8d8d0"),
    poly([[420, 382], [500, 452], [436, 474]], "#7fc0bc", 'opacity=".8"'),
    poly([[462, 474], [540, 402], [620, 468], [620, 490]], "#c8b8ec"),
    poly([[540, 402], [620, 468], [560, 490]], "#a48fd8", 'opacity=".75"'),
    poly([[528, 424], [540, 402], [560, 424], [542, 438]], "#fff6f4", 'opacity=".8"'),
  );
  // folded hills
  s.add(
    poly([[-20, 560], [90, 508], [210, 552], [330, 520], [470, 556], [620, 512], [620, 820], [-20, 820]], "#a8d8c0"),
    poly([[-20, 560], [90, 508], [150, 536], [20, 594]], "#c8e8d0", 'opacity=".7"'),
    poly([[330, 520], [470, 556], [400, 590], [250, 610]], "#8ac8b4", 'opacity=".7"'),
    poly([[470, 556], [620, 512], [620, 584], [470, 606]], "#7cbfb0", 'opacity=".7"'),
    poly([[-20, 640], [110, 600], [250, 632], [390, 598], [520, 626], [620, 598], [620, 820], [-20, 820]], "#7fc4a8"),
    poly([[110, 600], [250, 632], [170, 688], [10, 704]], "#9fd8bc", 'opacity=".65"'),
    poly([[390, 598], [520, 626], [440, 676], [300, 694]], "#66b09a", 'opacity=".65"'),
    sp("M-20 640 L 110 600 L 250 632 L 390 598 L 520 626 L 620 598", "#d6f2e4", 3, 'opacity=".6"'),
  );
  // paper pines on hills
  for (const [tx, ty, ts, tc] of [
    [54, 602, 0.8, "#4f9a8a"],
    [88, 592, 0.62, "#5fa896"],
    [524, 612, 0.8, "#4f9a8a"],
    [558, 602, 0.6, "#5fa896"],
    [342, 574, 0.6, "#4f9a8a"],
  ] as const) {
    s.add(
      gp(
        `translate(${f(tx)} ${f(ty)}) scale(${f(ts)})`,
        poly([[-16, 0], [0, -48], [16, 0]], tc) +
          poly([[0, -48], [16, 0], [2, 0]], "#3f8a7c", 'opacity=".7"') +
          poly([[-11, -14], [0, -50], [11, -14], [0, -22]], "#c8ecdc", 'opacity=".7"') +
          rr(-2.5, -2, 5, 10, 1, "#5a4a6a"),
      ),
    );
  }

  // ---- folded paper track ----
  const rail1: Pt[] = [[-30, 686], [100, 648], [200, 634], [300, 628], [400, 626], [500, 630], [630, 656]];
  const rail2: Pt[] = rail1.map(([x, y]) => [x, y + 22] as Pt);
  s.add(
    sp(smoothPath(rail2, 0.5), "#4a3a6e", 7),
    sp(smoothPath(rail1, 0.5), "#5a4a7a", 7),
    sp(smoothPath(rail1, 0.5), "#a490c8", 2.4, 'opacity=".7"'),
  );
  for (const [sx, sy] of [
    [-10, 697],
    [40, 676],
    [90, 663],
    [138, 651],
    [186, 644],
    [234, 639],
    [282, 635],
    [330, 633],
    [378, 632],
    [426, 632],
    [474, 634],
    [522, 640],
    [570, 649],
    [612, 660],
  ] as const) {
    s.add(sp(`M${sx - 11} ${sy + 4} L${sx + 14} ${sy - 4}`, "#c8b4dc", 7), sp(`M${sx - 11} ${sy + 4} L${sx + 14} ${sy - 4}`, "#8f7ab8", 2, 'opacity=".5"'));
  }

  // ---- paper engine shadow ----
  s.add(ellipse(268, 636, 190, 18, "#2f6a70", 'opacity=".24"'));

  // ---- paper smoke puffs ----
  const puff = (x: number, y: number, sc: number, fill: string, shade: string, op = 0.96): string =>
    gp(
      `translate(${f(x)} ${f(y)}) scale(${f(sc)})`,
      poly([[-36, 10], [-28, -12], [-4, -22], [10, -8], [28, -18], [40, 4], [28, 18], [-12, 20]], fill, `opacity="${op}"`) +
        poly([[-36, 10], [-28, -12], [-4, -22], [-2, 14]], shade, `opacity="${op * 0.8}"`) +
        poly([[10, -8], [28, -18], [40, 4], [20, 14], [4, 10]], shade, `opacity="${op * 0.55}"`) +
        sp("M-28 -12 L -4 -22 L 10 -8 L 28 -18", "#ffffff", 2.4, 'opacity=".5"'),
    );
  s.add(
    puff(272, 334, 0.72, "#fffefa", "#cfdcf0"),
    puff(234, 286, 0.95, "#fffefa", "#cfdcf0"),
    puff(296, 244, 1.05, "#fffaf6", "#f2cfdc"),
    puff(224, 204, 0.86, "#fffefa", "#cfdcf0"),
    puff(326, 178, 0.78, "#fffaf6", "#f2cfdc"),
    puff(262, 150, 0.66, "#fffefa", "#cfdcf0", 0.9),
    puff(360, 120, 0.5, "#fffaf6", "#f2cfdc", 0.8),
  );

  // ---- origami engine ----
  let eng = "";
  // cab side wall (teal) & front strip (cream)
  eng += poly([[104, 556], [104, 414], [178, 394], [178, 556]], "#5fb8b0");
  eng += poly([[104, 414], [178, 394], [178, 416], [104, 438]], "#a8e6dc", 'opacity=".75"');
  eng += poly([[104, 502], [178, 486], [178, 556], [104, 556]], "#3f8f92", 'opacity=".65"');
  eng += poly([[178, 394], [208, 404], [208, 558], [178, 556]], "#fff2dc");
  eng += poly([[178, 394], [208, 404], [208, 428], [178, 418]], "#ffe0b8", 'opacity=".8"');
  eng += sp("M178 394 L 178 556", "#2f7f84", 3.4, 'opacity=".55"');
  // cab roof (folded coral)
  eng += poly([[90, 424], [138, 358], [216, 378], [206, 400], [178, 396], [104, 416]], "#ff8fa3");
  eng += poly([[138, 358], [216, 378], [206, 400], [176, 384]], "#ffc2cd");
  eng += poly([[90, 424], [104, 416], [178, 396], [178, 404], [104, 428]], "#d95a78", 'opacity=".6"');
  eng += sp("M138 358 L 216 378", "#fff0f2", 3, 'opacity=".7"');
  // cab window with glow
  eng += s.halo(142, 456, 44, "#ffe08a", 0.55, 0.42);
  eng += rr(122, 430, 36, 42, 9, "#ffe9a8", 'stroke="#c9506e" stroke-width="4"');
  eng += sp("M140 432 L 140 470 M124 451 L 156 451", "#c9506e", 3, 'opacity=".7"');
  eng += rr(128, 436, 8, 14, 3, "#ffffff", 'opacity=".5"');
  eng += rr(104, 520, 74, 6, 2, "#2f7f84", 'opacity=".5" transform="rotate(-4 104 520)"');
  for (const [rx, ry] of [
    [114, 490],
    [166, 480],
    [114, 540],
    [166, 531],
  ] as const) {
    eng += ci(rx, ry, 3.2, "#fff2dc", 'opacity=".85"');
  }
  // boiler (faceted paper tube)
  eng += poly([[198, 478], [382, 458], [386, 470], [202, 492]], "#fffaf0");
  eng += poly([[202, 492], [386, 470], [388, 496], [204, 514]], "#ffc2cd");
  eng += poly([[204, 514], [388, 496], [386, 510], [202, 526]], "#ff8fa3");
  eng += poly([[202, 526], [386, 510], [380, 532], [200, 544]], "#e0607a");
  eng += poly([[200, 544], [380, 532], [376, 544], [204, 552]], "#b84a66", 'opacity=".85"');
  // boiler bands
  eng += sp("M238 473 L 233 542", "#ffd97a", 8);
  eng += sp("M326 463 L 321 535", "#ffd97a", 8);
  eng += sp("M238 473 L 233 542", "#fff0b8", 2.6, 'opacity=".7"');
  eng += sp("M326 463 L 321 535", "#fff0b8", 2.6, 'opacity=".7"');
  eng += ci(236, 500, 3, "#fff6dc") + ci(235, 522, 3, "#fff6dc") + ci(324, 490, 3, "#fff6dc") + ci(323, 512, 3, "#fff6dc");
  // boiler front octagon face
  eng += poly([[382, 458], [400, 468], [408, 486], [408, 516], [398, 536], [380, 532], [388, 496], [386, 470]], "#ffd6a0");
  eng += poly([[382, 458], [400, 468], [408, 486], [386, 470]], "#fff0d0");
  eng += poly([[398, 536], [380, 532], [386, 510], [408, 516]], "#e8a05a", 'opacity=".75"');
  eng += sp("M388 496 L 386 470 M388 496 L 408 486 M388 496 L 408 516 M388 496 L 398 536", "#d98a5a", 2, 'opacity=".5"');
  eng += ci(394, 496, 10, "#5a4a7a") + ci(394, 496, 5, "#ffe08a");
  // headlamp
  eng += poly([[372, 458], [386, 444], [396, 452], [384, 464]], "#5a4a7a");
  eng += s.halo(396, 442, 44, "#ffe6a0", 0.75, 0.42);
  eng += ci(396, 442, 14, "#5a4a7a") + ci(396, 442, 10, "#ffe6a0") + ci(394, 439, 3.4, "#fffbe8");
  // smokestack
  eng += poly([[284, 464], [294, 386], [330, 386], [330, 462]], "#7a6a9a");
  eng += poly([[284, 464], [294, 386], [306, 386], [300, 462]], "#b7a4d0", 'opacity=".75"');
  eng += poly([[278, 368], [342, 368], [332, 390], [290, 390]], "#ff8fa3");
  eng += poly([[278, 368], [342, 368], [336, 378], [284, 378]], "#ffc2cd");
  eng += ellipse(310, 368, 32, 7, "#4a3a68");
  eng += sp("M290 390 L 332 390", "#d95a78", 2.6, 'opacity=".6"');
  // running board platform
  eng += poly([[90, 552], [412, 542], [422, 556], [96, 568]], "#5a4a7a");
  eng += sp("M96 555 L 414 546", "#9f8ed0", 3, 'opacity=".65"');
  // cowcatcher
  eng += poly([[406, 540], [456, 594], [398, 598]], "#ff8fa3");
  eng += poly([[406, 540], [456, 594], [436, 594], [402, 552]], "#ffc2cd");
  eng += sp("M414 558 L 444 588 M411 570 L 428 588", "#fff8ec", 4);
  eng += sp("M406 540 L 456 594 L 398 598 Z", "#c9506e", 3, 'opacity=".65"');

  // paper wheels
  const paperWheel = (cx: number, cy: number, r: number, c1: string, c2: string, hub: string, rot = 0.2): string => {
    const pts: Pt[] = [];
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rot;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    let g = "";
    for (let i = 0; i < n; i++) {
      g += poly([[cx, cy], pts[i], pts[(i + 1) % n]], i % 2 === 0 ? c1 : c2);
    }
    g += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="none" stroke="${hub}" stroke-width="${f(r * 0.13)}"/>`;
    g += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.3)}" fill="${hub}"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.14)}" fill="#ffe08a"/>`;
    return g;
  };
  eng += paperWheel(176, 606, 32, "#fff8ec", "#f2d6d8", "#5a4a7a", 0.15);
  eng += paperWheel(368, 594, 29, "#fff8ec", "#f2d6e0", "#5a4a7a", 0.35);
  eng += paperWheel(262, 583, 46, "#fff8ec", "#ffd4dc", "#5a4a7a", 0.1);
  // coupling rod
  eng += sp("M176 606 L 262 583 L 368 594", "#5a4a7a", 6);
  eng += sp("M176 606 L 262 583 L 368 594", "#a490c8", 2, 'opacity=".7"');
  eng += ci(176, 606, 6, "#ffd97a") + ci(262, 583, 7, "#ffd97a") + ci(368, 594, 6, "#ffd97a");
  s.add(gp("translate(0 0)", eng));

  // ---- origami cranes ----
  s.add(
    crane(128, 330, 0.5, -8, "#ffd97a", "#e0a850", "#fff3c8"),
    crane(238, 444, 0.4, -4, "#8fe0d4", "#3f9a94", "#e6fffa"),
    crane(432, 306, 0.58, 10, "#ff9aa8", "#d95a78", "#ffd6de"),
    crane(504, 232, 0.5, -4, "#8fe0d4", "#3f9a94", "#e6fffa"),
    crane(552, 326, 0.42, 14, "#ffd97a", "#e0a850", "#fff3c8"),
    crane(392, 212, 0.44, -8, "#b7a4e8", "#7f6ac0", "#e6dcff"),
    crane(560, 172, 0.34, 4, "#ffb3c8", "#e0607a", "#ffe6ec"),
  );
  // paper stars & notes in the smoke
  s.add(
    star5(338, 262, 11, "#ffd97a", 0.95, -80),
    star5(286, 204, 8, "#ff9aa8", 0.9, -70),
    star5(364, 208, 7, "#8fe0d4", 0.9, -90),
    star5(232, 146, 8, "#ffd97a", 0.85, -80),
    note(378, 246, 0.8, "#7a6ab0", { type: "eighth", rot: 12, opacity: 0.85 }),
    note(258, 262, 0.7, "#7a6ab0", { type: "beamed", rot: -8, opacity: 0.8 }),
    note(452, 268, 0.7, "#7a6ab0", { type: "eighth", rot: 8, opacity: 0.8 }),
  );

  // ---- foreground folded paper hills & flowers ----
  s.add(
    poly([[-20, 820], [-20, 716], [80, 692], [190, 756], [244, 820]], "#4f9a8a"),
    poly([[-20, 716], [80, 692], [104, 742], [-20, 776]], "#6fb8a4", 'opacity=".8"'),
    poly([[80, 692], [190, 756], [130, 800], [40, 770]], "#3f8a7c", 'opacity=".7"'),
    poly([[620, 820], [620, 722], [528, 702], [430, 760], [386, 820]], "#4f9a8a"),
    poly([[620, 722], [528, 702], [508, 750], [620, 782]], "#6fb8a4", 'opacity=".8"'),
    poly([[528, 702], [430, 760], [486, 800], [574, 772]], "#3f8a7c", 'opacity=".7"'),
    sp("M-20 716 L 80 692 L 190 756 M620 722 L 528 702 L 430 760", "#d6f2e4", 3, 'opacity=".55"'),
  );
  // folded paper flowers
  const pFlower = (x: number, y: number, sc: number, col: string, shade: string): string =>
    gp(
      `translate(${f(x)} ${f(y)}) scale(${f(sc)})`,
      sp("M0 0 L 0 34", "#3f8a7c", 4) +
        poly([[-4, 22], [-22, 10], [-8, 30]], "#6fb8a4") +
        poly([[4, 18], [22, 6], [8, 26]], "#6fb8a4") +
        poly([[0, -26], [18, -8], [3, 0]], col) +
        poly([[0, -26], [-18, -8], [-3, 0]], shade) +
        poly([[18, -8], [16, 10], [3, 0]], col) +
        poly([[-18, -8], [-16, 10], [-3, 0]], shade) +
        ci(0, -2, 5, "#ffe08a"),
    );
  s.add(
    pFlower(52, 742, 1.0, "#ff9aa8", "#e0607a"),
    pFlower(112, 770, 0.85, "#ffd97a", "#e8b25a"),
    pFlower(534, 750, 1.0, "#ff9aa8", "#e0607a"),
    pFlower(478, 780, 0.8, "#b7a4e8", "#8f7ad0"),
    pFlower(580, 782, 0.75, "#ffd97a", "#e8b25a"),
  );
  s.add(sparkle(206, 300, 7, "#ffffff", 0.8, 12), sparkle(580, 420, 7, "#ffffff", 0.8, 20), sparkle(470, 404, 6, "#fff8dc", 0.75, 10), sparkle(62, 420, 6, "#ffffff", 0.7, 15));
  s.vignette(0.22, "#29425c");
}

/* ------------------------------------------------------------------ */
/* 258 — The Cloud Piano                                               */
/* ------------------------------------------------------------------ */

export function card258(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#353a8e"],
      [0.26, "#5d55b2"],
      [0.52, "#a578c8"],
      [0.76, "#ef98b8"],
      [1, "#ffd6b0"],
    ],
    300,
    0,
    300,
    800,
  );
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(25801, 44, [0, 0, 600, 330], ["#fff6d8", "#ffe6a0", "#e6d6ff"], { rMax: 1.9, sparkle: 0.3, sparkleR: 6, color: "#fff6d8" }));
  s.add(s.halo(482, 106, 116, "#ffe6a0", 0.55, 0.4), crescent(482, 106, 40, "#ffe6a0", -26), crescent(482, 106, 31, "#fff3c8", -26, 0.55));
  // pastel rainbow arcs
  const rainbowCols = ["#ff9ab0", "#ffd27a", "#a8e6c8", "#8fd0f0", "#b7a4ff"];
  rainbowCols.forEach((c, i) => {
    const r = 336 - i * 24;
    s.add(sp(`M${f(300 - r * 0.95)} ${f(690 - r * 0.33)} A${r} ${r} 0 0 1 ${f(300 + r * 0.95)} ${f(690 - r * 0.33)}`, c, 13, 'opacity=".24"'));
  });
  // high clouds
  s.add(
    cloud(92, 166, 150, "#7a68b8", 0.65),
    cloud(96, 162, 104, "#a888c8", 0.55),
    cloud(548, 246, 120, "#b47ab8", 0.55),
    cloud(264, 88, 104, "#6f62b0", 0.45),
    cloud(56, 368, 110, "#d08ab8", 0.5),
    cloud(566, 386, 100, "#d08ab8", 0.45),
  );
  s.add(gull(150, 268, 0.8, "#ffe6e8", 0.75), gull(186, 250, 0.6, "#ffe6e8", 0.7), gull(420, 300, 0.7, "#ffe6e8", 0.65));

  // ---- sea of clouds (back) ----
  s.add(
    cloudBank(660, 26, 180, "#9f74c4", 0.4, 820, 0.96),
    cloud(90, 700, 300, "#b984c8", 0.96),
    cloud(512, 706, 320, "#bf88cc", 0.96),
    cloud(300, 684, 280, "#d096d0", 0.96),
    cloud(64, 682, 170, "#e6b0d0", 0.5),
    cloud(540, 690, 170, "#e6b0d0", 0.45),
    cloud(296, 668, 150, "#f6c2d0", 0.5),
  );

  // glow behind piano
  s.add(s.halo(300, 440, 280, "#fff0c8", 0.42, 0.42));

  // ---- cloud piano (local origin at 300,452) ----
  const cloudFill = s.radAt([[0, "#ffffff"], [0.5, "#fdf5ff"], [0.82, "#e8daf6"], [1, "#cbb6e6"]], -50, -40, 300);
  const lidFill = s.linAt([[0, "#fff6dc"], [0.5, "#ffe4b4"], [1, "#f2c48a"]], 0, 0.05, 0.4, 1);
  let pi = "";
  // back/shadow cloud puffs behind body
  pi += cloud(-30, -40, 250, "#d8c2ee", 0.55);
  pi += cloud(150, -20, 220, "#e4d2f4", 0.5);
  // fluffy lobes along back of body
  pi += ci(-86, -40, 42, "#f6ecff") + ci(6, -56, 54, "#fff8ff") + ci(96, -42, 48, "#f6ecff") + ci(162, -8, 46, "#f0e4fc") + ci(184, 34, 36, "#e8daf6") + ci(-140, 4, 34, "#f6ecff");
  pi += ci(-30, -58, 26, "#ffffff") + ci(60, -60, 30, "#ffffff") + ci(130, -34, 22, "#ffffff");
  // lid (open, underside glowing like sunlit soundboard)
  pi += pg("M-132 -34 C -70 -112 40 -180 150 -194 C 172 -142 190 -72 194 -4 Z", lidFill);
  // strings / rays inside lid
  for (const [ex, ey] of [
    [-64, -118],
    [4, -152],
    [74, -172],
    [130, -178],
    [154, -134],
    [174, -76],
    [186, -20],
  ] as const) {
    pi += sp(`M-104 -28 C -56 -80 -8 -110 ${ex} ${ey}`, "#e8a85a", 2.6, 'opacity=".55"');
  }
  pi += sp("M-132 -34 C -70 -112 40 -180 150 -194 C 172 -142 190 -72 194 -4", "#ffffff", 9);
  pi += sp("M-132 -34 C -70 -112 40 -180 150 -194 C 172 -142 190 -72 194 -4", "#e0c8f2", 4);
  pi += sp("M-120 -50 C -60 -116 34 -168 118 -180", "#fffdf2", 4, 'opacity=".8"');
  pi += ci(150, -194, 8, "#fff8e8") + ci(194, -4, 8, "#fff8e8");
  // prop stick
  pi += sp("M118 -20 L 152 -146", "#e8b25a", 6) + sp("M118 -20 L 152 -146", "#fff0c2", 2, 'opacity=".7"') + ci(152, -146, 5, "#fff2cc");
  // golden rays spilling out from under lid
  pi += s.halo(20, -70, 150, "#ffe6a0", 0.55, 0.42);
  // piano body
  pi += pg("M-150 30 C -160 -10 -100 -46 -20 -52 C 60 -58 140 -40 180 0 C 204 26 196 66 160 84 L -110 96 C -140 88 -152 62 -150 30 Z", cloudFill);
  pi += pg("M-142 36 C -130 2 -74 -32 -4 -40 C 68 -46 138 -30 174 2", "#e0d0f2", 'opacity=".35"');
  // rim (golden trim along open top of body)
  pi += sp("M-146 24 C -98 -26 36 -46 158 2 C 184 14 190 48 168 76", "#c9883f", 9);
  pi += sp("M-146 24 C -98 -26 36 -46 158 2 C 184 14 190 48 168 76", "#ffe6a0", 4);
  // body shading & swirls
  pi += pg("M-140 62 C -70 92 60 78 158 52 C 160 66 152 78 132 86 L -110 96 C -128 90 -140 78 -140 62 Z", "#bfa8e2", 'opacity=".55"');
  pi += sp("M-96 58 C -40 74 40 66 120 44", "#ffffff", 4, 'opacity=".5"');
  pi += sp("M-60 20 C -10 4 60 2 120 20", "#ffffff", 5, 'opacity=".45"');
  // lid hinge detail
  pi += ci(-118, -30, 6, "#e8b25a") + ci(150, 0, 6, "#e8b25a");
  // music desk above keys
  pi += rr(-190, 2, 48, 26, 8, "#fff8ff") + rr(-186, 6, 40, 18, 5, "#f2e6ff");
  pi += note(-172, 21, 0.52, "#6f5ab8", { type: "beamed" });
  pi += sp("M-166 28 L -166 52", "#e8b25a", 4);
  // keyboard & keys
  pi += poly([[-234, 36], [-108, 22], [-104, 66], [-226, 80]], "#b7a4d8");
  pi += rr(-242, 30, 26, 82, 12, "#ffffff");
  pi += rr(-242, 30, 26, 28, 10, "#e8daf6");
  pi += ci(-229, 96, 4.5, "#e8b25a");
  const kA: Pt = [-218, 40];
  const kB: Pt = [-110, 28];
  const kD: Pt = [-212, 72];
  const kC: Pt = [-104, 60];
  const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  pi += poly([kA, kB, kC, kD], "#fffdf8");
  for (let i = 1; i < 11; i++) {
    const t = i / 11;
    const p1 = lerp(kA, kB, t);
    const p2 = lerp(kD, kC, t);
    pi += sp(`M${f(p1[0])} ${f(p1[1])} L${f(p2[0])} ${f(p2[1])}`, "#b9a8d8", 2);
  }
  for (const i of [0, 1, 2, 3, 4, 5, 6]) {
    const p = lerp(lerp(kA, kB, (i + 0.5) / 7), lerp(kD, kC, (i + 0.5) / 7), 0.36);
    pi += `<rect x="${f(p[0] - 4)}" y="${f(p[1] - 12)}" width="8" height="26" rx="2.4" fill="#3a3470" transform="rotate(-6 ${f(p[0])} ${f(p[1])})"/>`;
    pi += `<rect x="${f(p[0] - 2.5)}" y="${f(p[1] - 9)}" width="2" height="14" rx="1" fill="#7a72b8" transform="rotate(-6 ${f(p[0] - 1.5)} ${f(p[1] - 2)})"/>`;
  }
  // glowing pressed keys
  pi += poly([[-186, 44], [-172, 42.6], [-170, 70], [-184, 71.6]], "#ffe6a0", 'opacity=".9"');
  pi += poly([[-150, 41.4], [-136, 40], [-134, 67.4], [-148, 69]], "#ffe6a0", 'opacity=".9"');
  // cloud legs
  pi += ci(-196, 124, 16, "#f6ecff") + ci(-190, 148, 20, "#fbf4ff") + ci(-182, 174, 24, "#fffaff");
  pi += ci(152, 122, 18, "#ecdff8") + ci(158, 148, 22, "#f4eaff") + ci(166, 174, 26, "#fbf4ff");
  pi += ci(-2, 136, 16, "#d8c6ee") + ci(4, 158, 19, "#e2d2f4") + ci(10, 182, 22, "#ecdef8");
  pi += ci(-182, 166, 6, "#e8b25a") + ci(166, 166, 7, "#e8b25a") + ci(10, 174, 6, "#c9883f");
  s.add(gp("translate(300 452)", pi));

  // ---- front cloud bank (partially covering legs) ----
  s.add(
    cloud(60, 752, 250, "#dca8d4", 0.97),
    cloud(540, 758, 270, "#d8a2d0", 0.97),
    cloud(300, 746, 240, "#eab8d8", 0.95),
    cloud(180, 780, 280, "#f4c6da", 0.95),
    cloud(440, 786, 300, "#f0c0d6", 0.95),
    cloud(56, 738, 140, "#ffe0e4", 0.5),
    cloud(544, 744, 150, "#ffe0e4", 0.45),
    cloud(296, 730, 130, "#fff0f0", 0.45),
  );

  // ---- falling rain of notes ----
  const rainNotes: Array<[number, number, number, string, "single" | "eighth" | "beamed", number]> = [
    [64, 592, 0.85, "#ffe6a0", "eighth", -10],
    [126, 632, 0.95, "#bff4f0", "beamed", 6],
    [46, 668, 0.72, "#ffc2d8", "eighth", 10],
    [212, 650, 0.85, "#ffe6a0", "eighth", 8],
    [274, 610, 0.78, "#bff4f0", "beamed", -4],
    [180, 706, 0.8, "#ffc2d8", "eighth", 12],
    [340, 662, 0.72, "#ffe6a0", "eighth", 6],
    [430, 614, 0.86, "#bff4f0", "beamed", -8],
    [506, 664, 0.72, "#ffc2d8", "single", 10],
    [104, 720, 0.64, "#ffe6a0", "single", -6],
    [388, 712, 0.68, "#bff4f0", "eighth", 8],
  ];
  for (const [nx, ny, ns, nc, nt, nr] of rainNotes) {
    const hy = ny - 46;
    s.add(
      s.halo(nx + 4, ny - 12, 34, nc, 0.45, 0.4),
      sp(`M${nx + 8} ${ny - 64} C ${nx + 2} ${ny - 48} ${nx + 8} ${ny - 38} ${nx + 5} ${ny - 26}`, nc, 2.6, 'opacity=".55"'),
      dot(nx + 1, ny - 70, 2.6, nc, 0.6),
      note(nx, ny, ns, nc, { type: nt, rot: nr, opacity: 0.96 }),
    );
  }
  // little splashes where notes land on the clouds
  for (const [sx, sy] of [
    [126, 700],
    [274, 682],
    [430, 684],
    [180, 742],
    [506, 730],
  ] as const) {
    s.add(
      `<ellipse cx="${sx}" cy="${sy}" rx="22" ry="6" fill="none" stroke="#fff6e0" stroke-width="2.6" opacity=".7"/>`,
      `<ellipse cx="${sx}" cy="${sy}" rx="10" ry="3" fill="none" stroke="#ffffff" stroke-width="2.2" opacity=".75"/>`,
      sp(`M${sx - 12} ${sy - 4} C ${sx - 16} ${sy - 14} ${sx - 22} ${sy - 12} ${sx - 24} ${sy - 20}`, "#ffffff", 2.4, 'opacity=".65"'),
      sp(`M${sx + 10} ${sy - 4} C ${sx + 14} ${sy - 12} ${sx + 20} ${sy - 10} ${sx + 22} ${sy - 18}`, "#ffffff", 2.4, 'opacity=".6"'),
    );
  }
  // tiny drops of rain
  for (const [dx, dy] of [
    [30, 520],
    [168, 566],
    [242, 538],
    [310, 560],
    [470, 548],
    [556, 574],
    [88, 560],
    [364, 590],
  ] as const) {
    s.add(sp(`M${dx} ${dy} L${dx - 4} ${dy + 14}`, "#cfeffa", 3, 'opacity=".55"'));
  }
  // drifting sparkles
  s.add(dust(25802, 26, [60, 380], [540, 420], 150, ["#fff6d8", "#ffe08a", "#ffc2e0", "#bff4f0"], { rMax: 2.8, sparkle: 0.35, oMin: 0.3, oMax: 0.85 }));
  s.add(sparkle(248, 320, 8, "#fff6d8", 0.9, 12), sparkle(420, 372, 7, "#fff6d8", 0.85, 20), sparkle(96, 448, 7, "#fff6d8", 0.8, 10), sparkle(516, 456, 6, "#fff6d8", 0.8, 15));
  s.vignette(0.36, "#1c1450");
}

/* ------------------------------------------------------------------ */
/* 259 — The Wind-Up House                                             */
/* ------------------------------------------------------------------ */

export function card259(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#62b9e2"],
      [0.42, "#9fdcee"],
      [0.74, "#dff2d8"],
      [1, "#f9f2cc"],
    ],
    300,
    0,
    300,
    700,
  );
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(98, 108, 160, "#fff2b8", 0.75, 0.42), ci(98, 108, 42, "#fff6d2"), ci(98, 108, 32, "#fffbe8", 'opacity=".85"'));
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    s.add(sp(`M${f(98 + Math.cos(a) * 56)} ${f(108 + Math.sin(a) * 56)} L${f(98 + Math.cos(a) * 74)} ${f(108 + Math.sin(a) * 74)}`, "#fff6d2", 4, 'opacity=".55"'));
  }
  s.add(
    cloud(468, 140, 170, "#ffffff", 0.92),
    cloud(470, 138, 116, "#eefaf2", 0.6),
    cloud(228, 96, 110, "#ffffff", 0.8),
    cloud(552, 258, 104, "#ffffff", 0.72),
    cloud(52, 250, 96, "#ffffff", 0.7),
  );
  s.add(gull(262, 176, 0.9, "#ffffff", 0.85), gull(302, 158, 0.65, "#ffffff", 0.8), gull(518, 208, 0.7, "#ffffff", 0.75));

  // distant hills, trees, tiny windmill
  s.add(
    ridge([[0, 456], [110, 420], [240, 444], [370, 408], [500, 434], [600, 410]], "#a8d8b2", 820, { opacity: 0.85 }),
    ridge([[0, 496], [130, 466], [270, 486], [420, 460], [600, 484]], "#82c48e", 820, { opacity: 0.9 }),
  );
  s.add(
    roundTree(58, 560, 150, 86, "#6b4632", "#3f8a5a", "#7cc078", "#ffb3c8"),
    roundTree(560, 550, 140, 78, "#6b4632", "#357a54", "#6fb86f", "#ffd166"),
    roundTree(506, 566, 80, 52, "#6b4632", "#4a9466", "#8ccf82"),
  );

  // flower meadow
  const meadow = s.linAt([[0, "#8ccf6e"], [0.45, "#68b060"], [1, "#33764a"]], 0, 540, 0, 800);
  s.add(ridge([[-20, 580], [100, 550], [230, 570], [360, 546], [490, 568], [620, 544]], meadow, 820));

  // winding lane
  const lane = s.linAt([[0, "#f7e4bc"], [0.5, "#eccd9c"], [1, "#cfa372"]], 0, 600, 0, 800);
  s.add(
    pg("M-20 812 L-20 762 C 110 720 250 700 390 688 C 500 678 574 652 630 618 L630 690 C 560 718 480 730 390 740 C 260 756 130 784 64 812 Z", lane),
    sp("M-20 762 C 110 720 250 700 390 688 C 500 678 574 652 630 618", "#fff3d6", 4, 'opacity=".65"'),
    sp("M64 812 C 130 784 260 756 390 740 C 480 730 560 718 630 690", "#b98a5e", 4, 'opacity=".4"'),
  );
  for (const [sx, sy, srx, sry, rot] of [
    [90, 760, 28, 9, -14],
    [188, 720, 24, 8, -10],
    [430, 706, 28, 8, -8],
    [516, 676, 24, 7, -12],
    [372, 748, 24, 7, -8],
  ] as const) {
    s.add(`<ellipse cx="${sx}" cy="${sy}" rx="${srx}" ry="${sry}" fill="#f9ead0" opacity=".65" transform="rotate(${rot} ${sx} ${sy})"/>`);
  }
  // picket fence on right behind the lane
  s.add(sp("M424 592 L 620 566 M424 620 L 620 594", "#fff6e2", 6));
  for (let i = 0; i < 7; i++) {
    const fx = 432 + i * 28;
    const fy = 584 - i * 3.6;
    s.add(poly([[fx - 7, fy + 40], [fx - 7, fy], [fx, fy - 9], [fx + 7, fy], [fx + 7, fy + 40]], "#fff6e2"), poly([[fx + 1, fy + 40], [fx + 1, fy - 4], [fx + 7, fy], [fx + 7, fy + 40]], "#e2d2b8", 'opacity=".7"'));
  }
  // motion puffs behind the house
  s.add(
    ci(112, 648, 18, "#fff6e2", 'opacity=".55"'),
    ci(84, 670, 14, "#fff6e2", 'opacity=".5"'),
    ci(142, 676, 10, "#fff6e2", 'opacity=".5"'),
    sp("M36 626 C 72 612 100 616 132 604", "#ffffff", 4, 'opacity=".5"'),
    sp("M24 682 C 58 672 80 676 106 666", "#ffffff", 3.5, 'opacity=".45"'),
  );

  // ---- house shadow ----
  s.add(ellipse(298, 700, 200, 20, "#4a6a4a", 'opacity=".28"'));

  // ---- chimney smoke (behind roof) ----
  s.add(
    `<path d="M226 304 C 202 276 240 254 216 228 C 194 204 228 186 242 166 C 252 150 236 136 252 120" fill="none" stroke="#fffaf0" stroke-width="16" stroke-linecap="round" opacity=".72" filter="${s.blur(1.5)}"/>`,
    sp("M226 304 C 202 276 240 254 216 228 C 194 204 228 186 242 166 C 252 150 236 136 252 120", "#ffffff", 6, 'opacity=".75"'),
    cloud(272, 114, 90, "#ffffff", 0.9),
    cloud(266, 112, 56, "#f4f8f2", 0.6),
    star5(214, 192, 7, "#ffd166", 0.9, -80),
    star5(266, 152, 6, "#ff9ab8", 0.85, -70),
  );
  // chimney (behind roof)
  s.add(
    poly([[204, 382], [208, 318], [240, 318], [242, 386]], s.linAt([[0, "#e2805e"], [0.6, "#c9604a"], [1, "#9a4038"]], 204, 318, 242, 386)),
    rr(200, 304, 48, 16, 5, "#8a4a3a"),
    rr(200, 304, 48, 5, 2.5, "#c97a5e", 'opacity=".7"'),
    sp("M208 334 L 238 334 M207 350 L 239 350 M206 366 L 240 366", "#8a4034", 2.2, 'opacity=".45"'),
  );

  // ---- back wheels ----
  s.add(
    ci(246, 646, 31, "#3a2f4a"),
    `<circle cx="246" cy="646" r="25" fill="none" stroke="#8a7ab0" stroke-width="4" opacity=".6"/>`,
    ci(342, 646, 31, "#3a2f4a"),
    `<circle cx="342" cy="646" r="25" fill="none" stroke="#8a7ab0" stroke-width="4" opacity=".6"/>`,
  );

  // ---- house body ----
  const wallG = s.linAt([[0, "#fff6e4"], [0.55, "#fbe6c6"], [1, "#eacfa8"]], 180, 440, 400, 640);
  s.add(
    // axle beam
    rr(160, 610, 256, 18, 8, "#7a4a34"),
    rr(164, 612, 248, 6, 3, "#b97a4e", 'opacity=".7"'),
    // body
    poly([[176, 632], [184, 438], [394, 430], [402, 624]], wallG),
    // stone plinth
    poly([[168, 632], [166, 646], [408, 640], [402, 622]], "#d9b894"),
    sp("M168 634 L 406 628", "#b9936e", 3, 'opacity=".6"'),
    // timber frame
    sp("M186 446 L 180 630 M394 438 L 400 622 M180 552 L 400 544 M184 474 L 396 466", "#8a5638", 7, 'opacity=".85"'),
    sp("M188 448 L 394 440", "#b97a4e", 2.4, 'opacity=".6"'),
    // plaster texture lines
    sp("M218 500 L 236 498 M300 486 L 322 484 M244 594 L 262 592 M352 586 L 372 584", "#d9b88e", 2.4, 'opacity=".55"'),
  );
  // door
  s.add(
    pg("M264 630 L 264 574 C 264 548 304 548 304 574 L 304 630 Z", s.linAt([[0, "#8a5698"], [1, "#5a3a78"]], 264, 550, 304, 630)),
    pg("M270 626 L 270 576 C 270 558 298 558 298 576 L 298 626 Z", "#6f4486", 'opacity=".7"'),
    sp("M284 560 L 284 626", "#4a2f62", 2.4, 'opacity=".5"'),
    ci(294, 598, 4, "#ffe08a"),
    ci(286, 570, 8, "#ffe6a8", 'stroke="#8a5638" stroke-width="4"'),
    ` <circle cx="286" cy="588" r="9" fill="none" stroke="#8fd08a" stroke-width="4"/>`,
    ci(286, 578, 3, "#ff9ab8"),
    ci(286, 596, 3, "#ffd166"),
    rr(254, 630, 58, 10, 3, "#d9b894"),
    // little lantern by the door
    s.halo(322, 566, 24, "#ffe08a", 0.6, 0.42),
    sp("M322 548 L 322 556", "#7a4a34", 3),
    rr(314, 556, 16, 20, 6, "#ffe08a"),
    rr(312, 553, 20, 5, 2.5, "#b9713c"),
    ci(322, 566, 4, "#fffbe8"),
  );
  // windows with flower boxes
  const win = (x: number, y: number): string => {
    let g = s.halo(x + 21, y + 23, 44, "#ffd27a", 0.55, 0.42);
    g += rr(x - 10, y - 2, 9, 52, 3, "#4fa8a0") + rr(x + 43, y - 2, 9, 52, 3, "#4fa8a0");
    g += rr(x, y, 42, 46, 6, "#ffe08a");
    g += rr(x, y, 42, 46, 6, "none", 'stroke="#8a5638" stroke-width="5"');
    g += sp(`M${x + 21} ${y} L${x + 21} ${y + 46} M${x} ${y + 23} L${x + 42} ${y + 23}`, "#8a5638", 4.5);
    g += rr(x + 5, y + 5, 9, 15, 3, "#ffffff", 'opacity=".55"');
    g += rr(x - 7, y + 48, 56, 10, 3, "#b9713c");
    g += ci(x + 6, y + 48, 5, "#7fc06a") + ci(x + 20, y + 47, 6, "#8fd07a") + ci(x + 36, y + 47, 6, "#7fc06a") + ci(x + 48, y + 48, 5, "#8fd07a");
    g += ci(x + 10, y + 44, 4, "#ff8fa3") + ci(x + 26, y + 42, 4.5, "#ffd166") + ci(x + 42, y + 44, 4, "#ffb3c8");
    return g;
  };
  s.add(win(196, 492), win(326, 484));

  // ---- roof ----
  const roofG = s.linAt([[0, "#6fc4b8"], [0.5, "#3f9a96"], [1, "#25707c"]], 150, 290, 430, 460);
  s.add(
    poly([[138, 458], [280, 278], [442, 452]], roofG),
    poly([[280, 278], [442, 452], [398, 452], [280, 306]], "#2a7a82", 'opacity=".55"'),
    // roof tiles
    sp("M196 414 C 250 392 318 392 386 408", "#1f6470", 2.8, 'opacity=".5"'),
    sp("M174 440 C 240 416 322 416 408 434", "#1f6470", 2.8, 'opacity=".5"'),
    sp("M232 366 C 274 352 320 352 366 362", "#1f6470", 2.6, 'opacity=".45"'),
    sp("M222 426 L 214 442 M244 420 L 238 438 M268 416 L 264 436 M292 414 L 290 436 M316 414 L 316 436 M340 416 L 342 436 M364 420 L 368 438 M386 424 L 392 442", "#1f6470", 2.6, 'opacity=".45"'),
    sp("M214 388 L 208 402 M236 382 L 232 398 M260 378 L 258 396 M284 376 L 284 396 M308 378 L 310 396 M332 382 L 336 398 M354 386 L 360 402", "#1f6470", 2.4, 'opacity=".42"'),
    // eave trim & shadow
    sp("M138 458 L 442 452", "#ffd97a", 8),
    sp("M138 458 L 442 452", "#fff2c4", 3, 'opacity=".7"'),
    sp("M146 468 L 436 462", "#1c5560", 8, 'opacity=".7"'),
    // ridge & weather vane
    sp("M280 278 L 140 458 M280 278 L 442 452", "#ffd97a", 7),
    sp("M280 278 L 140 458 M280 278 L 442 452", "#fff2c4", 2.6, 'opacity=".65"'),
    sp("M280 278 L 280 244", "#b9713c", 5),
    sp("M256 256 L 304 251", "#e8b25a", 4.5),
    poly([[304, 251], [293, 243], [295, 258]], "#e8b25a"),
    poly([[256, 256], [263, 249], [263, 263]], "#e8b25a"),
    ci(280, 278, 7, "#ffe6a0"),
    // dormer round window
    s.halo(286, 386, 44, "#ffe08a", 0.6, 0.42),
    ci(286, 386, 29, "#e8b25a"),
    ci(286, 386, 23, "#ffe08a"),
    sp("M263 386 L 309 386 M286 363 L 286 409", "#8a5638", 4),
    `<circle cx="286" cy="386" r="26" fill="none" stroke="#8a5638" stroke-width="5"/>`,
    sp("M270 374 A20 20 0 0 1 292 366", "#ffffff", 4, 'opacity=".55"'),
    // little roof beams around dormer
    sp("M252 404 L 246 424 M320 402 L 328 422", "#1f6470", 3, 'opacity=".5"'),
  );

  // ---- giant wind-up key on the side ----
  s.add(
    s.halo(462, 446, 84, "#ffd27a", 0.55, 0.42),
    ci(398, 512, 18, "#b9713c"),
    ci(398, 512, 10, "#ffe6a0"),
    ci(398, 512, 4, "#7c4528"),
    windKey(398, 514, 1.04, 60, "#f0bf5e", "#5c3324", "#b9713c"),
  );

  // ---- front wheels ----
  const wheel = (cx: number, cy: number, r: number): string => {
    let g = ci(cx, cy, r, "#3a2f4a");
    g += `<circle cx="${cx}" cy="${cy}" r="${r - 7}" fill="none" stroke="#f2e2c2" stroke-width="5"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="${r - 3}" fill="none" stroke="#6a5a86" stroke-width="2.4" opacity=".6"/>`;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      g += sp(`M${f(cx + Math.cos(a) * 10)} ${f(cy + Math.sin(a) * 10)} L${f(cx + Math.cos(a) * (r - 10))} ${f(cy + Math.sin(a) * (r - 10))}`, "#ffd97a", 4.4);
    }
    g += ci(cx, cy, 13, "#e8b25a") + ci(cx, cy, 6, "#7a4a34") + ci(cx, cy, 2.4, "#ffe6a0");
    g += sp(`M${f(cx - r * 0.72)} ${f(cy - r * 0.42)} A${r} ${r} 0 0 1 ${f(cx + r * 0.2)} ${f(cy - r * 0.96)}`, "#8a7ab0", 3.4, 'opacity=".6"');
    return g;
  };
  s.add(wheel(198, 652, 44), wheel(392, 652, 44));
  // wheel nuts & brackets
  s.add(ci(198, 652, 0.1, "#000", 'opacity="0"'), rr(180, 612, 36, 12, 4, "#b9713c"), rr(374, 612, 36, 12, 4, "#b9713c"));

  // ---- foreground garden flowers ----
  for (const [gx, gy, gs] of [
    [24, 774, 42],
    [76, 796, 34],
    [152, 792, 32],
    [468, 782, 34],
    [552, 782, 42],
    [592, 752, 36],
  ] as const) {
    s.add(grassTuft(gx, gy, gs, "#2f7048"));
  }
  s.add(
    wildflower(42, 790, 72, 16, "#ff8fa3", "#ffe08a", "#2f7048", 6, 7),
    wildflower(104, 790, 56, 13, "#ffd166", "#e8874a", "#2f7048", 7, -5),
    wildflower(586, 776, 70, 16, "#fff6e0", "#ffd166", "#2f7048", 6, -7),
    wildflower(524, 796, 50, 12, "#ff9ab8", "#ffe08a", "#2f7048", 6, 5),
    wildflower(452, 792, 42, 10, "#b7a4ff", "#ffe08a", "#2f7048", 6, 3),
    wildflower(172, 800, 44, 10, "#fff6e0", "#ffd166", "#2f7048", 6, 4),
  );
  // little toadstools
  s.add(
    rr(132, 746, 9, 18, 4, "#fff3dc"),
    pg("M120 748 C 122 730 152 730 154 748 Z", "#e8685a"),
    ci(130, 740, 2.6, "#fff3dc"),
    ci(143, 742, 2.2, "#fff3dc"),
  );
  // butterfly
  s.add(
    gp(
      "translate(494 386) rotate(-14)",
      `<ellipse cx="-10" cy="-4" rx="12" ry="8" fill="#ffd166" opacity=".95" transform="rotate(-30 -10 -4)"/><ellipse cx="10" cy="-4" rx="12" ry="8" fill="#ffb3c8" opacity=".95" transform="rotate(30 10 -4)"/><ellipse cx="-8" cy="6" rx="8" ry="6" fill="#ff9a8a" opacity=".9" transform="rotate(24 -8 6)"/><ellipse cx="8" cy="6" rx="8" ry="6" fill="#ffd166" opacity=".9" transform="rotate(-24 8 6)"/><rect x="-1.6" y="-9" width="3.2" height="18" rx="1.6" fill="#5a3a2a"/>`,
    ),
  );
  s.add(sparkle(152, 348, 7, "#ffffff", 0.8, 12), sparkle(448, 320, 7, "#ffffff", 0.8, 18), sparkle(548, 448, 8, "#ffe6a0", 0.8, 14), sparkle(326, 268, 6, "#fff8dc", 0.8, 10));
  s.vignette(0.26, "#183a2a");
}

/* ------------------------------------------------------------------ */
/* 260 — The Automaton's Tea                                           */
/* ------------------------------------------------------------------ */

export function card260(s: Scene): void {
  const wall = s.linAt(
    [
      [0, "#3f7884"],
      [0.45, "#356672"],
      [1, "#264c58"],
    ],
    300,
    0,
    300,
    680,
  );
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // wallpaper stripes & motifs
  for (let i = 0; i < 14; i++) {
    s.add(poly([[i * 46 - 6, 0], [i * 46 + 14, 0], [i * 46 + 6, 560], [i * 46 - 14, 560]], "#5a98a0", 'opacity=".32"'));
  }
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 7; c++) {
      const dx = 24 + c * 92 + (r % 2) * 46;
      const dy = 46 + r * 108;
      if (dx === 70 || dx === 162 || (dx > 40 && dx < 250 && dy > 80 && dy < 520)) continue;
      s.add(gp(`translate(${dx} ${dy}) rotate(45)`, rr(-4, -4, 8, 8, 1.5, "#8fc8c0", 'opacity=".4"') + ci(0, 0, 2, "#ffd97a", 'opacity=".5"')));
    }
  }
  // wainscoting & floor
  s.add(
    rr(0, 558, 600, 126, 0, s.linAt([[0, "#4a3a4c"], [1, "#3a2c3e"]], 0, 558, 0, 684)),
    rr(0, 550, 600, 14, 0, "#8a5a44"),
    rr(0, 550, 600, 4, 0, "#d99a6a", 'opacity=".6"'),
    rr(0, 676, 600, 124, 0, s.linAt([[0, "#6f4a3c"], [0.5, "#583a34"], [1, "#33222c"]], 0, 676, 0, 800)),
    sp("M0 680 L 600 680", "#2c1c24", 5),
  );
  for (let i = 0; i < 8; i++) {
    s.add(rr(28 + i * 76, 574, 52, 86, 4, "none", 'stroke="#2c4a54" stroke-width="3" opacity=".6"'));
    s.add(sp(`M${50 + i * 76} 690 L ${30 + i * 76} 800`, "#3a2628", 2.4, 'opacity=".4"'));
  }
  // oval rug
  s.add(
    ellipse(300, 760, 280, 50, "#2c4a50", 'opacity=".75"'),
    ellipse(300, 760, 280, 50, "none", 'stroke="#c9883f" stroke-width="5" stroke-dasharray="14 8" opacity=".7"'),
    ellipse(300, 760, 236, 38, "none", 'stroke="#8a4a5a" stroke-width="4" opacity=".65"'),
  );

  // ---- arched window with sunset garden ----
  const winClip = s.clipRaw(`<path d="M78 356 L 78 176 C 78 112 124 82 156 82 C 188 82 234 112 234 176 L 234 356 Z"/>`);
  let wIn = "";
  wIn += `<rect x="70" y="74" width="172" height="292" fill="${s.linAt([[0, "#3a3f8e"], [0.4, "#8a5aa8"], [0.72, "#ef8a8a"], [1, "#ffd08a"]], 0, 74, 0, 366)}"/>`;
  wIn += s.halo(186, 236, 80, "#ffe6a0", 0.8, 0.4) + ci(186, 240, 24, "#fff2c4");
  wIn += cloud(112, 170, 70, "#ffc2d8", 0.7) + cloud(206, 140, 56, "#ffb8c8", 0.6);
  wIn += ridge([[70, 318], [110, 290], [154, 306], [196, 282], [242, 300]], "#5a4a82", 366);
  wIn += ridge([[70, 336], [120, 318], [170, 326], [212, 310], [242, 318]], "#3a3a68", 366);
  wIn += sp("M70 336 L 242 336 M70 336 L 240 336", "#2c2a52", 10, 'opacity=".6"');
  s.add(`<g clip-path="${winClip}">${wIn}</g>`);
  s.add(
    sp("M78 356 L 78 176 C 78 112 124 82 156 82 C 188 82 234 112 234 176 L 234 356 Z", "#f2e2c2", 8),
    sp("M70 350 L 242 350", "#b9713c", 12),
    sp("M70 350 L 242 350", "#ffe6a0", 3, 'opacity=".6"'),
    sp("M156 82 L 156 352 M78 176 L 234 176 M78 268 L 234 268", "#f2e2c2", 5),
    rr(66, 354, 180, 12, 4, "#d9b28a"),
    s.halo(160, 250, 210, "#ffe0a0", 0.26, 0.45),
    lightShaft(s, [[90, 150], [240, 150], [360, 690], [90, 690]], "#ffe0b0", 0.2, 16),
  );
  // curtains
  s.add(
    pg("M60 120 C 84 148 96 202 86 270 C 80 314 92 344 100 362 C 78 356 64 340 58 306 C 50 256 52 170 60 120 Z", "#3f8f8a"),
    pg("M60 120 C 84 148 96 202 86 270 C 82 230 72 176 60 120 Z", "#7fd0c8", 'opacity=".6"'),
    pg("M252 120 C 228 148 216 202 226 270 C 232 314 220 344 212 362 C 234 356 248 340 254 306 C 262 256 260 170 252 120 Z", "#3f8f8a"),
    pg("M252 120 C 228 148 216 202 226 270 C 230 230 240 176 252 120 Z", "#7fd0c8", 'opacity=".6"'),
    sp("M88 272 C 96 264 104 264 112 272", "#ffd97a", 6),
    sp("M224 272 C 216 264 208 264 200 272", "#ffd97a", 6),
    sp("M68 112 L 244 112", "#b9713c", 10),
    ci(64, 112, 10, "#e8b25a"),
    ci(248, 112, 10, "#e8b25a"),
    // potted plant on sill
    gp(
      "translate(222 344)",
      poly([[-11, 0], [11, 0], [8, 16], [-8, 16]], "#c9784a") + leaf(0, -2, 26, -110, "#5aa86a", "#b4e6a8") + leaf(0, -2, 24, -60, "#4f9660", "#a4dc9c") + leaf(0, -2, 22, -150, "#6ab87a", "#c4f0b8"),
    ),
  );

  // ---- framed picture on right wall ----
  s.add(
    ci(462, 212, 68, "#b9713c"),
    ci(462, 212, 60, "#f2c46a"),
    ci(462, 212, 52, "#ffe6a8"),
    ci(462, 212, 46, "#3a6a7a"),
    `<path d="M420 244 C 434 216 454 208 474 222 C 488 232 492 244 504 240 L 504 262 L 420 262 Z" fill="#2c5a66"/>`,
    ci(480, 196, 14, "#ffe6a0"),
    roseSmall(444, 232, 13, 20, "#ff9ab0", "#ffc2d0", "#fff0f2", "#8a2a44"),
    leaf(460, 238, 20, -30, "#5aa86a", "#b4e6a8"),
    sp("M470 156 L 470 132", "#b9713c", 4),
    ci(470, 128, 5, "#e8b25a"),
  );
  // hanging lamp top-right
  s.add(
    sp("M548 0 L 548 54", "#3a2c3e", 4),
    s.halo(548, 96, 80, "#ffe08a", 0.55, 0.42),
    pg("M516 76 C 518 56 578 56 580 76 Z", "#e8b25a"),
    pg("M520 74 C 522 60 574 60 576 74 Z", "#fff0c2", 'opacity=".7"'),
    ci(548, 92, 16, "#ffe08a"),
    ci(546, 90, 6, "#fffbe8"),
    rr(540, 52, 16, 10, 4, "#b9713c"),
  );

  // ---- sideboard / tea table with cloth ----
  // table cloth drape
  s.add(
    ellipse(214, 678, 180, 36, "#3a2c3e", 'opacity=".35"'),
    pg("M42 672 C 60 720 70 756 96 786 C 130 760 170 764 204 790 C 236 764 278 764 310 786 C 334 758 352 720 374 670 Z", "#f2e2c2"),
    pg("M42 672 C 60 720 70 756 96 786 C 112 760 126 744 138 700 Z", "#ffeede", 'opacity=".7"'),
    pg("M310 786 C 334 758 352 720 374 670 L 334 672 C 328 720 314 760 294 782 Z", "#d9c2a2", 'opacity=".65"'),
    sp("M128 700 C 124 730 118 754 112 770 M280 700 C 286 730 292 756 298 774", "#d9c2a2", 3, 'opacity=".6"'),
    // lace scallops
    [96, 128, 158, 190, 222, 254, 286, 314].map((x, i) => {
      const y = 786 - Math.abs(i - 3.5) * 4 + (i > 3 ? (i - 3) * 1.5 : 0);
      return ci(x, y + 6, 12, "#f7ecd8") + ci(x, y + 6, 5, "#c9b08a", 'opacity=".35"');
    }).join(""),
    ellipse(208, 666, 180, 36, s.linAt([[0, "#fff6e8"], [1, "#f0dcc0"]], 0, 630, 0, 700)),
    ellipse(208, 664, 162, 28, "none", 'stroke="#e0c8a8" stroke-width="2.4" stroke-dasharray="7 6" opacity=".8"'),
  );

  // ---- tea things on the table ----
  // cake stand left
  s.add(
    ellipse(136, 664, 46, 11, "#d9c2a2"),
    rr(132, 640, 8, 24, 3, "#b9713c"),
    ellipse(136, 638, 44, 11, "#fff6e8"),
    ellipse(136, 636, 38, 8, "#f2e2cc"),
    // cake
    pg("M108 636 L 108 600 C 108 584 164 584 164 600 L 164 636 C 164 644 108 644 108 636 Z", "#ffd9e0"),
    pg("M108 612 C 122 620 150 620 164 612 L 164 604 C 150 612 122 612 108 604 Z", "#fff6e8"),
    pg("M108 600 C 108 584 164 584 164 600 C 150 608 122 608 108 600 Z", "#fff6e8"),
    ci(126, 594, 4, "#ef5a6a") + ci(146, 594, 4, "#ef5a6a") + ci(136, 590, 4, "#ffe08a"),
    ci(118, 628, 3, "#ff9ab8") + ci(136, 630, 3, "#8fd4c8") + ci(152, 628, 3, "#ffd166"),
  );
  // plate of macarons center
  s.add(
    ellipse(222, 668, 42, 10, "#e6d6c2"),
    ellipse(222, 665, 36, 7, "#fffaf2"),
    // macarons
    gp("translate(208 654) rotate(-8)", `<ellipse cx="0" cy="4" rx="13" ry="7" fill="#ffb3c8"/><ellipse cx="0" cy="0" rx="13" ry="7" fill="#ffd0da"/><ellipse cx="0" cy="-4" rx="12" ry="6" fill="#ffb3c8"/><rect x="-12" y="-3" width="24" height="5" rx="2.5" fill="#fff4e0"/>`),
    gp("translate(234 656) rotate(10)", `<ellipse cx="0" cy="4" rx="12" ry="6.5" fill="#8fd8c8"/><ellipse cx="0" cy="0" rx="12" ry="6.5" fill="#bff0e4"/><ellipse cx="0" cy="-4" rx="11" ry="5.5" fill="#8fd8c8"/><rect x="-11" y="-3" width="22" height="5" rx="2.5" fill="#fff4e0"/>`),
    gp("translate(220 634) rotate(4)", `<ellipse cx="0" cy="4" rx="12" ry="6.5" fill="#c8b0f0"/><ellipse cx="0" cy="0" rx="12" ry="6.5" fill="#e2d4ff"/><ellipse cx="0" cy="-4" rx="11" ry="5.5" fill="#c8b0f0"/><rect x="-11" y="-3" width="22" height="5" rx="2.5" fill="#fff4e0"/>`),
  );
  // crystal vase with flowers right of table
  s.add(
    ellipse(310, 664, 20, 7, "#d9c2a2"),
    pg("M298 662 C 292 640 298 624 302 616 L 318 616 C 322 624 328 640 322 662 Z", "#a8dce0", 'opacity=".75"'),
    pg("M300 660 C 296 642 300 628 303 620 L 308 620 C 304 636 302 648 304 660 Z", "#ffffff", 'opacity=".55"'),
    sp("M310 618 C 306 590 298 574 290 560 M310 618 C 312 590 320 570 330 556 M310 618 C 310 594 312 574 310 548", "#5aa86a", 4),
    leaf(308, 596, 22, -150, "#5aa86a", "#b4e6a8"),
    leaf(314, 584, 22, -30, "#4f9660", "#a4dc9c"),
    flowerHead(290, 556, 14, "#ff9ab8", "#ffe08a", 6, 10),
    flowerHead(330, 552, 13, "#ffd166", "#e8874a", 7, 0),
    flowerHead(310, 544, 15, "#fff6e8", "#ffd166", 6, 20),
    s.halo(310, 552, 40, "#ffe0c0", 0.35, 0.4),
  );

  // ---- automaton butler ----
  const brassV = s.linAt([[0, "#fff0bc"], [0.25, "#f2c46a"], [0.55, "#d9954a"], [0.82, "#a8623a"], [1, "#7a4028"]], 360, 360, 460, 640);
  const brassL = s.linAt([[0, "#ffe9a8"], [0.4, "#eab35c"], [0.75, "#c07a3e"], [1, "#8a4a2c"]], 0, 0, 1, 0.4);
  // shadow under automaton
  s.add(ellipse(408, 704, 64, 14, "#2c1c24", 'opacity=".45"'));
  // legs
  s.add(
    sp("M392 616 L 388 686", "#a8623a", 16) + sp("M392 616 L 388 686", "#f2c46a", 5, 'opacity=".65"'),
    sp("M424 616 L 430 686", "#a8623a", 16) + sp("M424 616 L 430 686", "#f2c46a", 5, 'opacity=".65"'),
    ci(390, 652, 11, "#e8b25a") + ci(390, 652, 4.5, "#7a4028"),
    ci(427, 652, 11, "#e8b25a") + ci(427, 652, 4.5, "#7a4028"),
    // shoes
    pg("M370 696 C 370 684 398 682 404 692 C 406 704 390 710 376 708 C 368 706 366 702 370 696 Z", "#b9713c"),
    pg("M418 694 C 424 682 452 684 456 696 C 458 708 440 712 426 708 C 416 704 414 700 418 694 Z", "#b9713c"),
    sp("M374 692 C 384 688 394 690 400 696", "#ffe6a0", 3, 'opacity=".65"'),
    sp("M424 692 C 434 688 446 690 452 696", "#ffe6a0", 3, 'opacity=".65"'),
  );
  // right arm (viewer right) holding napkin
  s.add(
    sp("M444 482 C 472 504 486 534 472 558", "#c07a3e", 20),
    sp("M444 482 C 472 504 486 534 472 558", "#ffe0a0", 6, 'opacity=".6"'),
    ci(468, 522, 12, "#e8b25a") + ci(468, 522, 5, "#7a4028"),
    sp("M472 558 C 458 562 444 562 430 568", "#c07a3e", 17),
    ci(430, 568, 10, "#e8b25a") + ci(430, 568, 4, "#7a4028"),
    // napkin draped over forearm
    pg("M430 564 C 446 574 462 572 476 564 C 478 598 470 628 452 646 C 444 624 436 606 426 592 Z", "#fff6e8"),
    sp("M432 574 C 444 582 458 580 472 574", "#4fa0a0", 4, 'opacity=".8"'),
    sp("M438 600 C 446 606 456 604 466 598", "#e25555", 3, 'opacity=".75"'),
    sp("M452 646 C 450 632 450 620 452 610", "#d9c2a2", 2.4, 'opacity=".7"'),
  );
  // torso
  s.add(
    pg("M366 468 C 368 442 448 442 450 468 L 444 556 C 442 590 428 616 408 622 C 388 616 374 590 372 556 Z", brassV),
    pg("M366 468 C 370 452 386 446 400 446 C 390 460 384 480 384 504 L 374 556 Z", "#fff2c4", 'opacity=".35"'),
    // lapels & shirt V
    poly([[388, 452], [408, 500], [428, 452], [420, 444], [408, 470], [396, 444]], "#fff2d8"),
    poly([[388, 452], [398, 446], [408, 486], [386, 520]], "#b9713c", 'opacity=".55"'),
    poly([[428, 452], [418, 446], [408, 486], [430, 520]], "#8a4a2c", 'opacity=".5"'),
    // bow tie
    poly([[392, 454], [408, 462], [392, 470]], "#c93f4e"),
    poly([[424, 454], [408, 462], [424, 470]], "#e2555e"),
    rr(404, 457, 8, 10, 3, "#a8303e"),
    // chest gear window
    ci(408, 512, 33, "#5a3222"),
    ci(408, 512, 29, "#2c1c1e"),
    gear(408, 514, 22, 9, "#e8b25a", "#3a2620", 8),
    gear(426, 502, 11, 7, "#cf8a44", "#3a2620", 20),
    sp("M380 504 A30 30 0 0 1 404 484", "#bff4f0", 4, 'opacity=".55"'),
    // belly buttons & pocket watch chain
    ci(408, 556, 5, "#ffe6a0") + ci(408, 574, 5, "#ffe6a0") + ci(408, 592, 4.4, "#ffe6a0"),
    sp("M418 560 C 432 568 438 582 432 594", "#ffd97a", 3.2, 'opacity=".8"'),
    ci(432, 596, 5, "#ffe6a0"),
    // rivets
    ci(378, 470, 3.4, "#ffe6a0") + ci(438, 470, 3.4, "#ffe6a0") + ci(378, 548, 3.4, "#ffe6a0") + ci(438, 548, 3.4, "#ffe6a0"),
    // shoulders
    ci(366, 480, 17, "#d9954a") + ci(366, 480, 7, "#ffe6a0") + ci(366, 480, 3, "#7a4028"),
    ci(450, 480, 17, "#d9954a") + ci(450, 480, 7, "#ffe6a0") + ci(450, 480, 3, "#7a4028"),
  );
  // left arm holding the tray (drawn before tray)
  s.add(
    sp("M366 482 C 342 502 330 524 316 540", "#c07a3e", 20),
    sp("M366 482 C 342 502 330 524 316 540", "#ffe0a0", 6, 'opacity=".6"'),
    ci(340, 510, 12, "#e8b25a") + ci(340, 510, 5, "#7a4028"),
    // hand under tray
    ci(312, 540, 11, "#e8b25a") + ci(312, 540, 4.5, "#7a4028"),
  );
  // neck & head
  s.add(
    rr(396, 432, 24, 16, 5, "#b9713c"),
    rr(394, 438, 28, 6, 3, "#ffe6a0", 'opacity=".7"'),
    // head dome
    rr(378, 362, 60, 68, 22, brassV),
    rr(382, 366, 52, 20, 14, "#fff2c4", 'opacity=".4"'),
    // ear knobs / side gears
    gear(374, 398, 11, 8, "#e8b25a", "#5a3222", 8),
    gear(442, 398, 11, 8, "#e8b25a", "#5a3222", 16),
    // eyes
    ci(396, 396, 8, "#2c3e4a") + ci(396, 396, 5.4, "#ffe08a") + ci(394, 394, 2, "#ffffff"),
    ci(420, 396, 8, "#2c3e4a") + ci(420, 396, 5.4, "#ffe08a") + ci(418, 394, 2, "#ffffff"),
    // monocle
    `<circle cx="420" cy="396" r="12" fill="none" stroke="#ffd97a" stroke-width="3.4"/>`,
    sp("M430 404 C 438 420 446 428 452 446", "#ffd97a", 2, 'opacity=".8"'),
    // brows & cheeks
    sp("M388 384 C 392 380 399 380 403 383 M414 383 C 418 380 425 380 429 384", "#8a4a2c", 3, 'opacity=".75"'),
    ci(390, 412, 5, "#e8755a", 'opacity=".5"'),
    ci(428, 412, 5, "#e8755a", 'opacity=".5"'),
    // moustache & smile
    sp("M388 418 C 396 410 404 412 408 416 C 412 412 420 410 428 418", "#7a4028", 4.4),
    sp("M400 424 Q 408 430 416 424", "#7a4028", 2.8),
    // little wind-up key on top
    windKey(408, 364, 0.34, 0, "#f0bf5e", "#3a2c3e", "#b9713c"),
  );

  // ---- tray with teapot & steaming cups ----
  s.add(s.halo(286, 512, 96, "#ffe6b0", 0.42, 0.42));
  // teapot (silver)
  s.add(
    gp(
      "translate(250 508)",
      // spout
      pg("M-26 -8 C -44 -12 -48 -26 -52 -34 L -44 -34 C -40 -24 -34 -18 -22 -16 Z", "#d6e2e8") +
        sp("M-52 -34 L -44 -34", "#ffffff", 3, 'opacity=".8"') +
        // handle
        `<path d="M22 -24 C 42 -30 46 -6 28 2 C 40 -8 34 -20 22 -16 Z" fill="#b9c6d0"/>` +
        // body
        `<ellipse cx="0" cy="0" rx="30" ry="24" fill="${s.linAt([[0, "#ffffff"], [0.45, "#dbe6ec"], [1, "#98aab8"]], -20, -20, 24, 24)}"/>` +
        `<ellipse cx="-8" cy="-8" rx="12" ry="7" fill="#ffffff" opacity=".6"/>` +
        rr(-12, -30, 24, 9, 4, "#c9d6de") +
        ci(0, -33, 5, "#e8b25a") +
        // floral decoration
        sp("M-14 8 C -6 18 8 18 16 6", "#4fa0a0", 3, 'opacity=".75"') +
        ci(2, 6, 4, "#ff9ab8") +
        ci(10, 2, 2.6, "#ffd166"),
    ),
  );
  // tray
  s.add(
    `<ellipse cx="286" cy="552" rx="98" ry="19" fill="#8a96a8"/>`,
    `<ellipse cx="286" cy="548" rx="98" ry="19" fill="${s.linAt([[0, "#f2f6fa"], [0.5, "#c2ced8"], [1, "#8a98a8"]], 190, 530, 380, 566)}"/>`,
    `<ellipse cx="286" cy="546" rx="86" ry="14" fill="none" stroke="#ffffff" stroke-width="2.6" opacity=".7"/>`,
    `<ellipse cx="286" cy="548" rx="98" ry="19" fill="none" stroke="#e8b25a" stroke-width="4"/>`,
    rr(280, 568, 12, 12, 4, "#b9c6d0"),
    // cups
    gp(
      "translate(318 536)",
      `<ellipse cx="0" cy="10" rx="22" ry="6" fill="#d6e2e8"/>` +
        pg("M-15 2 C -14 18 14 18 15 2 Z", "#fffaf0") +
        sp("M-14 4 C -8 11 8 11 14 4", "#4fa0a0", 3.4) +
        `<ellipse cx="0" cy="2" rx="15" ry="5" fill="#fffaf0"/>` +
        `<ellipse cx="0" cy="2" rx="11" ry="3.4" fill="#c9784a"/>` +
        `<path d="M15 4 C 28 2 28 12 14 12" fill="none" stroke="#fffaf0" stroke-width="4"/>` +
        ci(-2, 2, 3.4, "#f2c46a"),
    ),
    gp(
      "translate(350 540)",
      `<ellipse cx="0" cy="10" rx="19" ry="5.4" fill="#d6e2e8"/>` +
        pg("M-13 2 C -12 16 12 16 13 2 Z", "#fffaf0") +
        sp("M-12 4 C -6 10 6 10 12 4", "#e2555e", 3) +
        `<ellipse cx="0" cy="2" rx="13" ry="4.4" fill="#fffaf0"/>` +
        `<ellipse cx="0" cy="2" rx="9" ry="3" fill="#c9784a"/>` +
        `<path d="M13 4 C 24 2 24 11 12 11" fill="none" stroke="#fffaf0" stroke-width="3.6"/>`,
    ),
  );
  // steam curls
  s.add(
    `<g opacity=".85">` +
      sp("M206 478 C 194 456 214 440 202 418 C 194 402 208 390 202 374", "#fffaf0", 7) +
      sp("M192 468 C 184 450 196 438 190 420", "#fffaf0", 4.4, 'opacity=".7"') +
      sp("M318 520 C 306 500 326 486 314 464 C 306 448 320 436 314 420", "#fffaf0", 8) +
      sp("M350 524 C 342 506 356 496 348 478 C 342 466 352 456 350 442", "#fffaf0", 6) +
      `</g>`,
  );
  s.add(
    sparkle(228, 398, 7, "#fff8dc", 0.85, 12),
    sparkle(336, 444, 6, "#fff8dc", 0.8, 20),
    sparkle(390, 500, 5, "#fff8dc", 0.7, 10),
    sparkle(470, 330, 6, "#fff8dc", 0.7, 14),
  );
  s.vignette(0.42, "#14202a");
}

/* ------------------------------------------------------------------ */
/* 261 — The Butterfly Dynamo                                          */
/* ------------------------------------------------------------------ */

export function card261(s: Scene): void {
  const sky = s.linAt(
    [
      [0, "#171140"],
      [0.24, "#382266"],
      [0.48, "#763a7c"],
      [0.68, "#c25a72"],
      [0.84, "#f39a6c"],
      [1, "#ffc07a"],
    ],
    300,
    0,
    300,
    700,
  );
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(26101, 54, [0, 0, 600, 340], ["#fff6d8", "#ffe6a0", "#d6c8ff", "#ffd0e0"], { rMax: 1.8, sparkle: 0.26, sparkleR: 6, color: "#fff6d8" }));
  s.add(s.halo(78, 98, 80, "#ffe6a0", 0.5, 0.4), crescent(78, 98, 26, "#ffe6a0", -24));
  s.add(
    cloud(514, 178, 150, "#5c3c84", 0.65),
    cloud(518, 174, 102, "#8a5498", 0.5),
    cloud(140, 246, 130, "#5a3a80", 0.5),
    cloud(56, 356, 110, "#9a5288", 0.5),
    cloud(556, 386, 110, "#c06890", 0.45),
  );
  s.add(gull(214, 214, 0.75, "#ffe0d0", 0.7), gull(248, 198, 0.55, "#ffe0d0", 0.65), gull(432, 264, 0.6, "#ffe0d0", 0.6));

  // ---- twilight garden background ----
  s.add(s.halo(300, 552, 300, "#ffb46a", 0.5, 0.45));
  s.add(
    ridge([[0, 560], [100, 532], [220, 552], [340, 524], [470, 548], [600, 520]], "#402e60", 820),
    ridge([[0, 596], [110, 574], [240, 590], [380, 566], [510, 586], [620, 570]], "#2c3458", 820),
  );
  // silhouette trees / bushes
  for (const [bx, by, br, c] of [
    [40, 588, 46, "#253252"],
    [102, 596, 34, "#2c3a5c"],
    [548, 578, 44, "#253252"],
    [486, 590, 32, "#2c3a5c"],
  ] as const) {
    s.add(ci(bx, by, br, c, 'opacity=".9"'), ci(bx - br * 0.25, by - br * 0.3, br * 0.5, "#3a4a6c", 'opacity=".45"'));
  }
  const garden = s.linAt([[0, "#2c5a54"], [0.5, "#1f464a"], [1, "#122e3a"]], 0, 620, 0, 800);
  s.add(ridge([[-20, 664], [90, 632], [210, 650], [330, 628], [460, 648], [600, 626]], garden, 820));
  s.add(ridge([[-20, 734], [110, 708], [260, 726], [410, 704], [620, 724]], s.linAt([[0, "#1c4046"], [1, "#0d2430"]], 0, 700, 0, 800), 820));

  // ---- butterfly ----
  const wingGlow = s.glow(5, 2);
  const gUL = s.linAt([[0, "#ffe9b0"], [0.3, "#ffb0c8"], [0.62, "#c86ad0"], [1, "#5a4ab8"]], 296, 290, 90, 160);
  const gUR = s.linAt([[0, "#fff0c0"], [0.3, "#9fe8e0"], [0.62, "#6a9ae0"], [1, "#5a4ab8"]], 304, 290, 510, 160);
  const gLL = s.linAt([[0, "#ffd6a0"], [0.45, "#ff8fa8"], [1, "#a85ac0"]], 296, 330, 130, 460);
  const gLR = s.linAt([[0, "#ffe0a8"], [0.45, "#8fe0d8"], [1, "#4f8ac8"]], 304, 330, 470, 460);
  const uL = "M296 286 C 244 196 166 118 82 148 C 64 208 92 272 146 306 C 194 336 252 336 296 320 Z";
  const uR = "M304 286 C 356 196 434 118 518 148 C 536 208 508 272 454 306 C 406 336 348 336 304 320 Z";
  const lL = "M296 328 C 244 350 168 382 120 446 C 144 510 238 500 300 426 Z";
  const lR = "M304 328 C 356 350 432 382 480 446 C 456 510 362 500 300 426 Z";
  const gem = (x: number, y: number, r: number, col: string, rim = "#8a4a3a"): string =>
    ci(x, y, r + 4, rim) + ci(x, y, r, col) + ci(x - r * 0.3, y - r * 0.32, r * 0.32, "#ffffff", 'opacity=".7"') + ci(x + r * 0.3, y + r * 0.3, r * 0.22, "#ffffff", 'opacity=".35"');
  let wing = "";
  // lower wings
  wing += pg(lL, gLL) + pg(lR, gLR);
  wing += pg(lL, "#ffffff", 'opacity=".1"') + pg(lR, "#ffffff", 'opacity=".1"');
  wing += sp(lL, "#e8b25a", 6) + sp(lR, "#e8b25a", 6) + sp(lL, "#5a2f3a", 2.4, 'opacity=".6"') + sp(lR, "#5a2f3a", 2.4, 'opacity=".6"');
  wing += sp("M296 344 C 252 384 204 424 150 454 M290 372 C 254 414 226 452 200 482 M272 408 C 246 438 222 466 196 486", "#8a4a3a", 3.4) + sp("M304 344 C 348 384 396 424 450 454 M310 372 C 346 414 374 452 400 482 M328 408 C 354 438 378 466 404 486", "#8a4a3a", 3.4);
  wing += sp("M296 344 C 252 384 204 424 150 454 M290 372 C 254 414 226 452 200 482", "#ffe6a0", 1.2, 'opacity=".65"') + sp("M304 344 C 348 384 396 424 450 454 M310 372 C 346 414 374 452 400 482", "#ffe6a0", 1.2, 'opacity=".65"');
  wing += gem(196, 422, 16, "#ffe08a") + gem(158, 450, 9, "#ff9ab8") + gem(404, 422, 16, "#8fe6e0") + gem(442, 450, 9, "#ffe08a");
  wing += sp("M148 434 C 172 404 208 390 236 388", "#ffffff", 4, 'opacity=".4"') + sp("M452 434 C 428 404 392 390 364 388", "#ffffff", 4, 'opacity=".4"');
  // upper wings
  wing += pg(uL, gUL) + pg(uR, gUR);
  wing += poly([[280, 290], [226, 336], [148, 304], [94, 196], [160, 156]], "#ffffff", 'opacity=".12"') + poly([[320, 290], [374, 336], [452, 304], [506, 196], [440, 156]], "#ffffff", 'opacity=".12"');
  wing += sp(uL, "#e8b25a", 7) + sp(uR, "#e8b25a", 7) + sp(uL, "#5a2f3a", 2.6, 'opacity=".6"') + sp(uR, "#5a2f3a", 2.6, 'opacity=".6"');
  wing += sp("M288 294 C 228 256 164 228 100 202 M286 304 C 226 290 170 288 112 280 M286 312 C 238 322 190 328 148 320", "#8a4a3a", 3.6) + sp("M312 294 C 372 256 436 228 500 202 M314 304 C 374 290 430 288 488 280 M314 312 C 362 322 410 328 452 320", "#8a4a3a", 3.6);
  wing += sp("M288 294 C 228 256 164 228 100 202 M286 304 C 226 290 170 288 112 280", "#ffe6a0", 1.2, 'opacity=".7"') + sp("M312 294 C 372 256 436 228 500 202 M314 304 C 374 290 430 288 488 280", "#ffe6a0", 1.2, 'opacity=".7"');
  wing += gem(178, 224, 22, "#fff0c0") + gem(124, 222, 13, "#8fe6e0") + gem(228, 288, 12, "#ff9ab8") + gem(422, 224, 22, "#ffc2d8") + gem(476, 222, 13, "#ffe08a") + gem(372, 288, 12, "#8fe6e0");
  wing += sp("M108 186 C 140 152 190 148 232 162", "#ffffff", 4.5, 'opacity=".45"') + sp("M492 186 C 460 152 410 148 368 162", "#ffffff", 4.5, 'opacity=".45"');
  s.add(s.halo(300, 300, 270, "#ffc47a", 0.28, 0.45), `<g filter="${wingGlow}">${wing}</g>`);

  // ---- butterfly body ----
  const brassBody = s.linAt([[0, "#fff0bc"], [0.3, "#efbc62"], [0.62, "#c07a3e"], [1, "#7c4228"]], 282, 230, 320, 430);
  s.add(
    // abdomen
    pg("M287 320 C 285 356 291 398 300 432 C 309 398 315 356 313 320 Z", brassBody),
    sp("M288 346 C 296 350 304 350 312 346 M289 368 C 296 372 305 372 312 368 M292 390 C 297 393 304 393 309 390 M296 410 C 299 412 302 412 305 410", "#7a4028", 3.4, 'opacity=".65"'),
    sp("M291 332 C 290 360 294 392 300 420", "#fff2c4", 2.6, 'opacity=".55"'),
    // thorax
    ellipse(300, 292, 25, 42, brassBody),
    gear(300, 292, 16, 9, "#ffe09a", "#7a4028", 10),
    ci(300, 292, 4, "#ffe6a0"),
    ci(288, 310, 3, "#fff2c4") + ci(312, 310, 3, "#fff2c4") + ci(300, 326, 3, "#fff2c4"),
    // head
    ci(300, 246, 23, brassBody),
    ci(296, 238, 9, "#fff2c4", 'opacity=".4"'),
    ci(292, 244, 5.6, "#2c1c22") + ci(292, 244, 3.6, "#ffe08a") + ci(291, 243, 1.4, "#ffffff"),
    ci(308, 244, 5.6, "#2c1c22") + ci(308, 244, 3.6, "#ffe08a") + ci(307, 243, 1.4, "#ffffff"),
    sp("M296 257 Q 300 261 304 257", "#7a4028", 2.4),
    // antennae
    sp("M289 228 C 266 200 244 190 238 162 C 234 140 256 132 262 148", "#e8b25a", 4.6),
    sp("M311 228 C 334 200 356 190 362 162 C 366 140 344 132 338 148", "#e8b25a", 4.6),
    sp("M289 228 C 266 200 244 190 238 162", "#fff2c4", 1.6, 'opacity=".7"'),
    sp("M311 228 C 334 200 356 190 362 162", "#fff2c4", 1.6, 'opacity=".7"'),
    s.halo(262, 148, 22, "#ffe6a0", 0.65, 0.4),
    s.halo(338, 148, 22, "#ffe6a0", 0.65, 0.4),
    ci(262, 148, 6, "#ffe6a0"),
    ci(338, 148, 6, "#ffe6a0"),
  );
  // brass shaft linking butterfly to dynamo flywheel
  s.add(
    sp("M300 432 L 300 548", "#8a4a34", 9),
    sp("M300 432 L 300 548", "#f0c272", 3.4, 'opacity=".7"'),
    sp("M296 446 L 286 468 L 302 484 L 288 510 L 300 526", "#fff2c8", 3.2, 'opacity=".9"'),
    sp("M306 450 L 318 472 L 302 490 L 316 516 L 304 532", "#ffe6a0", 2.6, 'opacity=".8"'),
    dust(26102, 22, [300, 432], [300, 548], 34, ["#fffbe6", "#ffe08a", "#ffc2e0"], { rMax: 2.8, sparkle: 0.35, oMin: 0.4, oMax: 1 }),
  );

  // ---- dynamo ----
  s.add(
    s.halo(300, 590, 170, "#ffd27a", 0.65, 0.42),
    // base
    rr(190, 650, 220, 26, 10, "#8a4a3a"),
    rr(182, 664, 236, 16, 8, "#5a2f3a"),
    rr(196, 654, 208, 6, 3, "#e8a45a", 'opacity=".6"'),
    // cable curves
    sp("M214 612 C 180 644 154 642 132 618 C 118 604 112 588 112 572", "#2c1c34", 8),
    sp("M386 614 C 420 644 446 642 468 618 C 482 604 488 588 488 572", "#2c1c34", 8),
    sp("M240 664 C 178 700 124 700 76 716", "#2c1c34", 8),
    sp("M360 664 C 422 700 478 702 534 718", "#2c1c34", 8),
    // coil drum
    rr(216, 556, 168, 96, 30, s.linAt([[0, "#ffe0a0"], [0.3, "#e8924a"], [0.65, "#b9553a"], [1, "#6a2f3a"]], 216, 556, 384, 652)),
  );
  // copper wire windings
  for (let i = 0; i < 12; i++) {
    const x = 234 + i * 12;
    s.add(sp(`M${x} 562 C ${x - 6} 592 ${x - 6} 622 ${x + 2} 646`, "#7a3028", 3, 'opacity=".55"'), sp(`M${x + 3} 562 C ${x - 3} 592 ${x - 3} 622 ${x + 5} 646`, "#ffd27a", 2.2, 'opacity=".7"'));
  }
  s.add(
    rr(208, 554, 20, 100, 10, s.linAt([[0, "#ffe6a0"], [0.5, "#c9883f"], [1, "#7a4228"]], 208, 554, 228, 654)),
    rr(372, 554, 20, 100, 10, s.linAt([[0, "#ffe6a0"], [0.5, "#c9883f"], [1, "#7a4228"]], 372, 554, 392, 654)),
    // glowing core
    ci(300, 596, 46, s.radAt([[0, "#fffdf0"], [0.4, "#ffe08a"], [0.75, "#ff9a4a"], [1, "#c9553a"]], 300, 596, 48)),
    ci(300, 596, 26, "#fffdf0", 'opacity=".9"'),
    `<circle cx="300" cy="596" r="52" fill="none" stroke="#ffe6a0" stroke-width="4" opacity=".8" stroke-dasharray="10 8"/>`,
    `<ellipse cx="300" cy="596" rx="86" ry="30" fill="none" stroke="#ffe6a0" stroke-width="2.6" opacity=".65" transform="rotate(-18 300 596)"/>`,
    `<ellipse cx="300" cy="596" rx="86" ry="30" fill="none" stroke="#9fe6e0" stroke-width="2.2" opacity=".55" transform="rotate(26 300 596)"/>`,
    // flywheel on top
    gear(300, 546, 34, 10, "#f0c272", "#6a2f3a", 8),
    ci(300, 546, 9, "#ffe6a0"),
    ci(300, 546, 4, "#7a4028"),
  );
  // energy arcs & sparks around core
  s.add(
    sp("M252 566 L 262 580 L 250 588 L 262 602", "#fff2c8", 3, 'opacity=".9"'),
    sp("M348 574 L 338 586 L 350 596 L 340 610", "#fff2c8", 3, 'opacity=".9"'),
    dust(26103, 20, [236, 560], [364, 636], 46, ["#fffbe6", "#ffe08a", "#9fe6e0", "#ffc2e0"], { rMax: 3, sparkle: 0.4, oMin: 0.5, oMax: 1 }),
  );

  // ---- glass garden lamps ----
  const lamp = (x: number, bulbY: number, baseY: number, sc: number): string => {
    let g = "";
    const bot = bulbY + 44 * sc;
    g += s.halo(x, bulbY, 74 * sc, "#ffd27a", 0.68, 0.42);
    g += sp(`M${x} ${f(bot)} L${x} ${baseY}`, "#5a3a4a", 7 * sc);
    g += sp(`M${x - 2} ${f(bot)} L${x - 2} ${baseY}`, "#a07a8a", 2 * sc, 'opacity=".6"');
    // cloche glass
    g += pg(`M${f(x - 27 * sc)} ${f(bot - 6 * sc)} L${f(x - 27 * sc)} ${f(bulbY - 2 * sc)} C ${f(x - 27 * sc)} ${f(bulbY - 38 * sc)} ${f(x + 27 * sc)} ${f(bulbY - 38 * sc)} ${f(x + 27 * sc)} ${f(bulbY - 2 * sc)} L${f(x + 27 * sc)} ${f(bot - 6 * sc)} Z`, s.linAt([[0, "#dff8fa", 0.34], [1, "#7fd8e0", 0.14]], 0, 0, 1, 1));
    g += pg(`M${f(x - 27 * sc)} ${f(bot - 6 * sc)} L${f(x - 27 * sc)} ${f(bulbY - 2 * sc)} C ${f(x - 27 * sc)} ${f(bulbY - 38 * sc)} ${f(x + 27 * sc)} ${f(bulbY - 38 * sc)} ${f(x + 27 * sc)} ${f(bulbY - 2 * sc)} L${f(x + 27 * sc)} ${f(bot - 6 * sc)} Z`, "none", 'stroke="#d9f6f2" stroke-width="3" opacity=".85"');
    g += sp(`M${f(x - 18 * sc)} ${f(bulbY + 6 * sc)} L${f(x - 18 * sc)} ${f(bulbY - 14 * sc)} C ${f(x - 18 * sc)} ${f(bulbY - 28 * sc)} ${f(x - 6 * sc)} ${f(bulbY - 32 * sc)} ${f(x - 2 * sc)} ${f(bulbY - 32 * sc)}`, "#ffffff", 3.4 * sc, 'opacity=".65"');
    // bulb
    g += ci(x, bulbY + 4 * sc, 15 * sc, "#ffe08a");
    g += ci(x, bulbY + 4 * sc, 8 * sc, "#fffbe8");
    g += sp(`M${f(x)} ${f(bulbY + 11 * sc)} L${f(x)} ${f(bulbY - 1 * sc)}`, "#ffb347", 2.2 * sc, 'opacity=".75"');
    g += sp(`M${f(x - 5 * sc)} ${f(bulbY + 9 * sc)} L${f(x + 5 * sc)} ${f(bulbY + 9 * sc)}`, "#ffb347", 2 * sc, 'opacity=".65"');
    // base & post cap
    g += rr(x - 31 * sc, bot - 8 * sc, 62 * sc, 11 * sc, 5 * sc, "#c9883f");
    g += rr(x - 31 * sc, bot - 8 * sc, 62 * sc, 4 * sc, 2 * sc, "#ffe6a0", 'opacity=".65"');
    g += rr(x - 15 * sc, bot + 2 * sc, 30 * sc, 13 * sc, 5 * sc, "#8a4a34");
    // little leaf curl at foot
    g += leaf(x + 6 * sc, baseY - 6, 30 * sc, -40, "#2f7f6a", "#8fd6b8");
    g += leaf(x - 6 * sc, baseY - 4, 26 * sc, -140, "#275f5c", "#7fc0b0");
    return g;
  };
  s.add(lamp(122, 528, 676, 1.0), lamp(480, 520, 676, 1.04), lamp(54, 674, 804, 1.34), lamp(548, 680, 804, 1.34));

  // ---- foreground flowers & grass ----
  for (const [gx, gy, gs] of [
    [24, 786, 40],
    [104, 790, 34],
    [190, 800, 30],
    [416, 800, 30],
    [598, 784, 40],
    [458, 792, 28],
  ] as const) {
    s.add(grassTuft(gx, gy, gs, "#0f2f38"));
  }
  const bloom = (x: number, y: number, h: number, r: number, petal: string, center: string, lean: number): string => {
    const tx = x + lean;
    const ty = y - h;
    let g = sp(`M${x} ${y} C ${x + lean * 0.3} ${y - h * 0.5} ${tx} ${ty + 16} ${tx} ${ty}`, "#2a6a5c", 5);
    g += leaf(x + lean * 0.25, y - h * 0.4, 34, lean > 0 ? 30 : 150, "#2a6a5c", "#7fc0a8");
    g += flowerHead(tx, ty, r, petal, center, 6, 12);
    return g;
  };
  s.add(
    s.halo(108, 690, 70, "#ffb0c8", 0.3, 0.45),
    bloom(96, 792, 116, 24, "#ff8fa8", "#ffe08a", 12),
    bloom(150, 800, 88, 19, "#ffd166", "#e8874a", -10),
    bloom(204, 800, 62, 15, "#ffb3c8", "#ffe08a", 6),
    bloom(486, 800, 70, 17, "#c8a4ff", "#ffe08a", -8),
    bloom(520, 792, 102, 22, "#8fe6e0", "#ffe08a", 10),
    bloom(574, 800, 66, 15, "#ffd166", "#e8874a", -6),
  );
  // fireflies
  for (const [fx, fy] of [
    [182, 520],
    [418, 450],
    [560, 470],
    [64, 560],
    [328, 664],
    [220, 700],
    [402, 712],
  ] as const) {
    s.add(s.halo(fx, fy, 20, "#ffe6a0", 0.6, 0.4), ci(fx, fy, 3.2, "#fff6d8"));
  }
  s.add(sparkle(352, 356, 8, "#fff6d8", 0.9, 12), sparkle(238, 380, 7, "#fff6d8", 0.85, 20), sparkle(452, 392, 7, "#fff6d8", 0.85, 10), sparkle(122, 150, 6, "#fff6d8", 0.75, 12));
  s.vignette(0.46, "#100a28");
}

/* ------------------------------------------------------------------ */
/* 262 — The Map-Printing Press                                        */
/* ------------------------------------------------------------------ */

export function card262(s: Scene): void {
  const wall = s.linAt(
    [
      [0, "#f2d8b2"],
      [0.5, "#e4c096"],
      [1, "#c9996c"],
    ],
    300,
    0,
    300,
    470,
  );
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(lightShaft(s, [[40, -20], [230, -20], [470, 470], [120, 470]], "#fff3d2", 0.42, 16));
  s.add(scatter(26201, 22, [20, 20, 580, 440], ["#fff6e0", "#ffe6c0"], 2, 6, 0.25, 0.5));

  // pinned maps on the wall
  s.add(
    gp(
      "translate(148 140) rotate(-4)",
      rr(-62, -56, 132, 124, 5, "#6b4632", 'opacity=".25" transform="translate(6 8)"') +
        rr(-66, -62, 132, 124, 5, "#fff6e4") +
        rr(-66, -62, 132, 124, 5, "none", 'stroke="#b9936a" stroke-width="3"') +
        `<path d="M-46 -30 C -28 -44 -6 -34 4 -20 C 14 -6 34 -8 46 -22 L 48 8 C 30 22 10 14 -2 4 C -14 -8 -32 -2 -48 12 Z" fill="#9fd0d0" opacity=".7" stroke="#2f7f8a" stroke-width="2.6"/>` +
        sp("M-44 38 C -20 22 0 36 18 32 C 34 28 42 40 50 34", "#2f7f8a", 2.4, 'opacity=".65"') +
        sp("M-44 46 C -24 34 -8 44 8 42", "#2f7f8a", 2, 'opacity=".45"') +
        sp("M-40 46 C -22 30 -10 8 -22 -14 C -30 -30 -18 -44 -2 -40 C 14 -36 30 -44 36 -28", "#c9604a", 2.8, 'stroke-dasharray="5 6"') +
        sp("M34 -30 L 44 -24 M44 -30 L 34 -24", "#c9604a", 3.4) +
        ci(-2, -60, 5, "#c9604a") +
        ci(-2, -59, 1.8, "#ffe6a0"),
    ),
    gp(
      "translate(506 128) rotate(4)",
      rr(-56, -52, 118, 112, 5, "#6b4632", 'opacity=".25" transform="translate(6 8)"') +
        rr(-60, -58, 118, 112, 5, "#fff6e4") +
        rr(-60, -58, 118, 112, 5, "none", 'stroke="#b9936a" stroke-width="3"') +
        poly([[-40, 26], [-16, -12], [4, 18]], "#8fd0d0") + poly([[-16, -12], [4, 18], [-18, 24]], "#4f9aa8") +
        poly([[-4, 30], [20, -22], [44, 26]], "#8fd0d0") + poly([[20, -22], [44, 26], [16, 32]], "#3f8a9a") +
        sp("M-40 34 C -20 28 0 40 18 36 C 34 32 44 40 48 36", "#2f7f8a", 3) +
        sp("M-42 42 C -22 38 -2 46 16 44", "#2f7f8a", 2.2, 'opacity=".6"') +
        ci(0, -54, 5, "#e8b25a") +
        ci(0, -53, 1.8, "#fff6e2"),
    ),
  );

  // desk
  const desk = s.linAt([[0, "#bd8052"], [0.4, "#9f6842"], [1, "#6b3f2c"]], 0, 468, 0, 800);
  s.add(
    rr(0, 468, 600, 332, 0, desk),
    rr(0, 464, 600, 10, 0, "#d99a6a"),
    sp("M0 474 L 600 474", "#5a3524", 3, 'opacity=".5"'),
    sp("M0 606 C 140 598 300 610 600 600", "#6b412c", 2.4, 'opacity=".4"'),
    sp("M0 726 C 180 716 380 730 600 718", "#6b412c", 2.4, 'opacity=".35"'),
    sp("M60 500 C 110 494 160 502 214 496 M388 636 C 450 628 510 638 574 630", "#7c4c32", 2, 'opacity=".35"'),
  );

  // press shadow
  s.add(ellipse(208, 692, 150, 18, "#2c1810", 'opacity=".38"'));

  // ---- printing press ----
  const tealG = s.linAt([[0, "#49a8b2"], [0.5, "#2f7f8a"], [1, "#1c5564"]], 0, 0, 1, 0.3);
  const brassG = s.linAt([[0, "#ffe9a8"], [0.45, "#e0a44a"], [1, "#9a5f34"]], 0, 0, 1, 0.6);
  // back shadow panel
  s.add(rr(112, 420, 184, 228, 8, "#1a4a56", 'opacity=".85"'));
  // posts
  s.add(
    rr(82, 404, 32, 250, 7, tealG),
    rr(284, 404, 32, 250, 7, tealG),
    sp("M90 414 L 90 640 M292 414 L 292 640", "#8fdce2", 3, 'opacity=".55"'),
    rr(78, 412, 40, 12, 5, "#e8b25a"),
    rr(280, 412, 40, 12, 5, "#e8b25a"),
    rr(78, 614, 40, 12, 5, "#e8b25a"),
    rr(280, 614, 40, 12, 5, "#e8b25a"),
  );
  // top beam & bottom base
  s.add(
    rr(68, 390, 262, 30, 9, tealG),
    rr(74, 394, 250, 6, 3, "#8fdce2", 'opacity=".5"'),
    rr(60, 646, 280, 36, 10, tealG),
    rr(66, 650, 268, 6, 3, "#8fdce2", 'opacity=".45"'),
    rr(156, 655, 88, 18, 6, "#e8b25a"),
    gear(200, 664, 8, 7, "#7a4228", "#ffe6a0", 0),
    rr(66, 678, 36, 14, 5, "#b9713c"),
    rr(298, 678, 36, 14, 5, "#b9713c"),
    ci(84, 405, 4, "#ffe6a0") + ci(314, 405, 4, "#ffe6a0") + ci(84, 660, 4, "#ffe6a0") + ci(314, 660, 4, "#ffe6a0"),
  );
  // screw column & wheel
  s.add(
    rr(192, 300, 22, 98, 4, brassG),
    rr(196, 302, 5, 94, 2, "#fff2c4", 'opacity=".6"'),
  );
  for (let i = 0; i < 9; i++) {
    s.add(sp(`M193 ${310 + i * 10} L 213 ${307 + i * 10}`, "#7a4528", 2.2, 'opacity=".55"'));
  }
  s.add(
    `<circle cx="203" cy="280" r="36" fill="none" stroke="#8a4a2a" stroke-width="11"/>`,
    `<circle cx="203" cy="280" r="36" fill="none" stroke="#e8b25a" stroke-width="7"/>`,
    `<circle cx="203" cy="280" r="36" fill="none" stroke="#fff2c4" stroke-width="2" opacity=".6"/>`,
  );
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 4 + 0.2;
    const x1 = 203 - Math.cos(a) * 46;
    const y1 = 280 - Math.sin(a) * 46;
    const x2 = 203 + Math.cos(a) * 46;
    const y2 = 280 + Math.sin(a) * 46;
    s.add(sp(`M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}`, "#b9713c", 7), ci(x1, y1, 7, "#ffe09a"), ci(x2, y2, 7, "#ffe09a"), ci(x1, y1, 3, "#b9713c"), ci(x2, y2, 3, "#b9713c"));
  }
  s.add(ci(203, 280, 13, "#e8b25a"), ci(203, 280, 6, "#7a4228"), ci(201, 278, 2, "#fff2c4"));

  // platen & bed
  s.add(
    rr(104, 476, 194, 30, 6, "#6b4632"),
    rr(108, 480, 186, 6, 3, "#a06a44", 'opacity=".65"'),
    rr(96, 508, 210, 20, 5, "#c9883f"),
    rr(100, 511, 202, 5, 2.5, "#ffe6a0", 'opacity=".6"'),
    ci(112, 490, 6, "#e8b25a") + ci(290, 490, 6, "#e8b25a"),
    // rollers
    rr(108, 530, 186, 24, 12, s.linAt([[0, "#f4f8fb"], [0.45, "#b8c6d2"], [1, "#6f8090"]], 0, 530, 0, 554)),
    rr(108, 530, 186, 7, 3.5, "#ffffff", 'opacity=".6"'),
    rr(100, 528, 16, 28, 7, "#d99a4a"),
    rr(286, 528, 16, 28, 7, "#d99a4a"),
    rr(108, 558, 186, 24, 12, s.linAt([[0, "#7fd0d4"], [0.45, "#2f8a96"], [1, "#154e5c"]], 0, 558, 0, 582)),
    rr(108, 558, 186, 6, 3, "#bff0f2", 'opacity=".55"'),
    rr(100, 556, 16, 28, 7, "#d99a4a"),
    rr(286, 556, 16, 28, 7, "#d99a4a"),
  );
  // ink drips on lower roller
  s.add(ci(136, 584, 4.4, "#2f8a96"), ci(196, 586, 3.4, "#2f8a96"), ci(256, 584, 4, "#2f8a96"));
  // crank
  s.add(
    gear(326, 468, 23, 10, "#e8b25a", "#6a3f2a", 8),
    ci(326, 468, 8, "#ffe6a0"),
    sp("M316 468 L 352 468", "#b9713c", 10),
    sp("M316 468 L 352 468", "#ffe6a0", 3, 'opacity=".6"'),
    sp("M352 468 L 382 510", "#e8b25a", 10),
    sp("M352 468 L 382 510", "#fff2c4", 3, 'opacity=".65"'),
    gp(
      "translate(388 516) rotate(-30)",
      rr(-8, -26, 16, 52, 8, "#b9713c") + rr(-8, -26, 16, 18, 8, "#e8b25a") + rr(-4, -22, 4, 40, 2, "#ffe6a0", 'opacity=".5"'),
    ),
    sp("M366 500 C 376 492 390 492 400 500", "#ffd97a", 3, 'opacity=".7" stroke-dasharray="4 5"'),
    sparkle(406, 490, 7, "#fff2c4", 0.9, 12),
  );

  // ---- map sheet rolling out of the press ----
  const sheetD = "M316 536 C 372 534 436 552 486 548 C 530 545 562 534 590 540 L 590 744 C 548 764 486 768 428 754 C 388 744 360 720 342 690 L 316 660 Z";
  s.add(pg(sheetD, "#2c1810", 'opacity=".3" transform="translate(8 10)"'));
  s.add(pg(sheetD, s.linAt([[0, "#fff9ea"], [0.5, "#f8e9cf"], [1, "#ecd5b0"]], 316, 536, 560, 760)));
  s.add(
    sp("M316 536 C 372 534 436 552 486 548 C 530 545 562 534 590 540", "#ffffff", 4, 'opacity=".65"'),
    sp("M316 538 L 316 660", "#b9936a", 4, 'opacity=".4"'),
    sp("M322 540 L 322 654", "#ffffff", 3, 'opacity=".55"'),
    sp("M342 690 C 360 720 388 744 428 754 C 486 768 548 764 590 744", "#b9936a", 3, 'opacity=".55"'),
  );
  // paper lip emerging from the rollers beside the post
  s.add(
    pg("M300 542 C 306 540 312 538 318 538 L 318 552 C 312 552 306 552 300 550 Z", "#f8e9cf"),
    sp("M300 542 C 306 540 312 538 318 538", "#ffffff", 2.6, 'opacity=".7"'),
  );
  // faint contour lines & creases on the sheet
  s.add(
    sp("M318 580 C 350 568 380 584 420 580 C 460 576 500 560 560 566", "#d0b890", 2.2, 'opacity=".65"'),
    sp("M470 620 C 510 608 546 618 582 606", "#d0b890", 2.2, 'opacity=".6"'),
    sp("M336 656 C 362 676 386 690 420 700", "#d0b890", 2, 'opacity=".55"'),
    sp("M462 742 C 500 752 540 748 578 730", "#d0b890", 2, 'opacity=".55"'),
    sp("M330 560 L 336 690 M420 552 L 428 754 M520 544 L 528 756", "#d0b890", 1.8, 'opacity=".35" stroke-dasharray="6 8"'),
  );
  // river
  const riverD = "M430 634 C 468 640 494 656 482 674 C 470 690 500 702 526 712 C 546 720 558 728 566 736";
  s.add(
    sp(riverD, "#b9936a", 16, 'opacity=".45" transform="translate(4 5)"'),
    sp(riverD, "#2f7f8a", 15),
    sp(riverD, "#6fc4cc", 7),
    sp(riverD, "#d6f4f4", 2.2, 'opacity=".8" stroke-dasharray="10 9"'),
  );
  // ---- pop-up mountains ----
  // peak 3 (far right, small)
  s.add(
    poly([[532, 616], [562, 550], [596, 608]], "#b9936a", 'opacity=".45" transform="translate(4 5)"'),
    poly([[522, 608], [552, 544], [560, 610]], "#8fd0d0"),
    poly([[552, 544], [592, 600], [560, 610]], "#3f8a9a"),
    poly([[540, 564], [552, 544], [566, 566], [554, 574]], "#fff9ee"),
    sp("M522 608 L 552 544 L 592 600", "#1f5568", 3.4),
    sp("M552 544 L 560 610", "#2c6a7c", 2.4, 'opacity=".55"'),
  );
  // peak 1 (big centre-right)
  s.add(
    poly([[394, 626], [466, 488], [538, 618]], "#b9936a", 'opacity=".45" transform="translate(5 6)"'),
    poly([[386, 620], [462, 480], [470, 626]], s.linAt([[0, "#a8e0dc"], [1, "#6fb8c0"]], 386, 620, 470, 626)),
    poly([[462, 480], [534, 610], [470, 626]], s.linAt([[0, "#5fa6b4"], [1, "#2c6f86"]], 462, 480, 534, 610)),
    poly([[438, 526], [462, 480], [486, 524], [470, 538], [454, 520]], "#fff9ee"),
    sp("M460 540 L 478 618 M468 566 L 488 612 M480 556 L 504 612 M492 580 L 516 610", "#1f5568", 2.2, 'opacity=".5"'),
    sp("M386 620 L 462 480 L 534 610", "#1f5568", 3.6),
    sp("M462 480 L 470 626", "#2c6a7c", 2.6, 'opacity=".6"'),
    sp("M398 612 L 450 506", "#ffffff", 3, 'opacity=".45"'),
  );
  // peak 2 (left small, foreground)
  s.add(
    poly([[328, 634], [362, 556], [404, 628]], "#b9936a", 'opacity=".45" transform="translate(4 5)"'),
    poly([[320, 628], [358, 548], [366, 634]], "#b7e6dc"),
    poly([[358, 548], [402, 622], [366, 634]], "#4f92a4"),
    poly([[344, 578], [358, 548], [372, 580], [360, 588]], "#fff9ee"),
    sp("M320 628 L 358 548 L 402 622", "#1f5568", 3.4),
    sp("M358 548 L 366 634", "#2c6a7c", 2.4, 'opacity=".55"'),
  );
  // paper pines & trees standing on the map
  for (const [tx, ty, ts, tc] of [
    [476, 622, 0.65, "#2f7f6a"],
    [500, 628, 0.5, "#3f9a80"],
    [558, 640, 0.56, "#2f7f6a"],
    [344, 660, 0.6, "#3f9a8a"],
    [566, 682, 0.5, "#2f7f6a"],
  ] as const) {
    s.add(
      gp(
        `translate(${tx} ${ty}) scale(${ts})`,
        poly([[-13, 0], [0, -38], [13, 0]], tc) +
          poly([[0, -38], [13, 0], [2, 0]], "#1f5568", 'opacity=".6"') +
          rr(-2.4, -2, 4.8, 10, 1.5, "#7a4a34"),
      ),
    );
  }
  // dashed trail & X
  s.add(
    sp("M322 592 C 342 580 362 584 382 598 C 396 608 408 612 424 616", "#c9604a", 3.4, 'stroke-dasharray="7 7"'),
    sp("M430 624 L 444 638 M444 624 L 430 638", "#c9604a", 5),
  );
  // compass rose
  s.add(
    gp(
      "translate(396 688)",
      ci(4, 5, 29, "#b9936a", 'opacity=".45"') +
        ci(0, 0, 28, "#fff9ec") +
        `<circle r="28" fill="none" stroke="#2f7f8a" stroke-width="3.4"/>` +
        `<circle r="21" fill="none" stroke="#2f7f8a" stroke-width="2" opacity=".6" stroke-dasharray="3 4"/>` +
        poly([[0, -24], [6, -6], [24, 0], [6, 6], [0, 24], [-6, 6], [-24, 0], [-6, -6]], "#2f7f8a") +
        poly([[0, -24], [0, 0], [-6, 6], [-24, 0], [-6, -6]], "#6fc4cc") +
        poly([[0, 24], [0, 0], [6, -6], [24, 0], [6, 6]], "#1f5f70") +
        ci(0, 0, 5, "#e8b25a") +
        ci(0, 0, 2, "#fff6e2"),
    ),
  );
  // small fish glyph in the river
  s.add(sp("M500 684 C 506 678 514 678 518 684 C 514 690 506 690 500 684 Z M518 684 L 526 678 L 524 690 Z", "#fff9ec", 2.6, 'opacity=".85"'));

  // ---- desk props ----
  // ink pot bottom-left
  s.add(
    ellipse(82, 782, 44, 10, "#2c1810", 'opacity=".35"'),
    rr(52, 724, 58, 56, 15, s.linAt([[0, "#3f9aa4"], [0.5, "#226472"], [1, "#123c48"]], 52, 724, 110, 780)),
    rr(60, 730, 9, 34, 4, "#bff0f2", 'opacity=".5"'),
    rr(66, 708, 30, 20, 7, "#2f7f8a"),
    rr(60, 696, 42, 15, 6, "#c9883f"),
    rr(60, 696, 42, 5, 2.5, "#ffe6a0", 'opacity=".65"'),
    rr(58, 752, 46, 20, 6, "#fff6e2", 'opacity=".85"'),
    sp("M64 764 C 72 756 82 768 92 758", "#2f7f8a", 2.6),
    ci(100, 782, 5, "#1f6a76"),
  );
  // pen / brush
  s.add(
    sp("M126 786 L 198 770", "#b9713c", 8),
    sp("M126 786 L 198 770", "#e8b25a", 2.6, 'opacity=".6"'),
    poly([[198, 770], [222, 760], [214, 774], [204, 778]], "#2f7f8a"),
    poly([[198, 770], [210, 776], [196, 778]], "#1c5564"),
    sp("M134 782 L 136 794", "#b9713c", 6),
  );
  // curling paper strip bottom centre
  s.add(
    pg("M236 788 C 258 772 286 772 310 782 C 340 794 374 786 396 768 C 408 782 398 800 378 806 L 244 808 C 230 804 228 796 236 788 Z", "#b9936a", 'opacity=".35" transform="translate(4 5)"'),
    pg("M236 786 C 258 770 286 770 310 780 C 340 792 374 784 396 766 C 408 780 398 798 378 804 L 244 806 C 230 802 228 794 236 786 Z", "#fff6e4"),
    `<ellipse cx="240" cy="796" rx="12" ry="12" fill="#f2dfc0" stroke="#b9936a" stroke-width="2.4"/>`,
    sp("M262 784 C 286 778 306 790 330 786 C 352 782 370 776 388 778", "#2f7f8a", 2.6, 'opacity=".7"'),
    sp("M276 796 C 300 792 322 798 344 794", "#2f7f8a", 2.2, 'opacity=".55"'),
  );
  // scattered ink drops & stars
  s.add(
    ci(444, 772, 4, "#2f7f8a", 'opacity=".7"'),
    ci(462, 784, 2.6, "#2f7f8a", 'opacity=".6"'),
    ci(132, 706, 3.4, "#2f7f8a", 'opacity=".55"'),
    star5(216, 736, 8, "#ffd166", 0.92, -80),
    star5(566, 706, 10, "#ffd166", 0.92, -70),
    sparkle(438, 400, 8, "#fff8dc", 0.85, 12),
    sparkle(242, 330, 7, "#fff8dc", 0.8, 18),
    sparkle(548, 360, 7, "#fff8dc", 0.8, 10),
  );
  s.vignette(0.34, "#3a1e12");
}

/* ------------------------------------------------------------------ */
/* 263 — The Star-Powered Loom                                         */
/* ------------------------------------------------------------------ */

export function card263(s: Scene): void {
  const wall = s.linAt(
    [
      [0, "#0c1434"],
      [0.42, "#182650"],
      [0.78, "#223a66"],
      [1, "#142244"],
    ],
    300,
    0,
    300,
    650,
  );
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // wall boards & ceiling beams
  for (const wx of [96, 300, 486]) {
    s.add(sp(`M${wx} 0 L ${wx} 636`, "#0c1630", 3, 'opacity=".4"'));
  }
  s.add(
    rr(0, 0, 600, 22, 0, "#1c1428"),
    sp("M0 22 L 600 22", "#3a2a3a", 3, 'opacity=".5"'),
    poly([[486, 22], [520, 22], [600, 150], [600, 196]], "#1c1428"),
    poly([[114, 22], [80, 22], [0, 150], [0, 196]], "#1c1428"),
  );
  // floor
  const floor = s.linAt([[0, "#4a3038"], [0.5, "#35222c"], [1, "#1a1222"]], 0, 636, 0, 800);
  s.add(
    rr(0, 636, 600, 164, 0, floor),
    sp("M0 636 L 600 636", "#221626", 4, 'opacity=".6"'),
    sp("M0 706 L 520 696 M0 764 L 600 744", "#1e1422", 2.6, 'opacity=".45"'),
  );
  for (const [x1, x2] of [
    [70, 30],
    [210, 186],
    [350, 354],
    [490, 520],
  ] as const) {
    s.add(sp(`M${x1} 638 L ${x2} 800`, "#1e1422", 2.2, 'opacity=".35"'));
  }
  // oval braided rug on floor at right
  s.add(
    ellipse(452, 766, 150, 32, "#3f2a44", 'opacity=".9"'),
    `<ellipse cx="452" cy="766" rx="150" ry="32" fill="none" stroke="#c9883f" stroke-width="4" stroke-dasharray="12 8" opacity=".55"/>`,
    `<ellipse cx="452" cy="766" rx="112" ry="22" fill="none" stroke="#b9567e" stroke-width="4" opacity=".45"/>`,
  );

  // ---- arched window ----
  const wClip = s.clipRaw(`<path d="M54 342 L 54 166 C 54 92 104 54 136 54 C 168 54 218 92 218 166 L 218 342 Z"/>`);
  let win = "";
  win += `<rect x="44" y="44" width="190" height="310" fill="${s.linAt([[0, "#080e2c"], [0.45, "#15265c"], [0.8, "#2f4488"], [1, "#5a5aa8"]], 0, 44, 0, 350)}"/>`;
  win += scatter(26302, 26, [56, 58, 220, 300], ["#fff6d8", "#ffe6a0", "#bfd8ff"], 1, 2.8, 0.5, 1);
  win += s.halo(166, 136, 70, "#ffe6a0", 0.6, 0.4) + crescent(166, 136, 26, "#ffe6a0", -24) + crescent(166, 136, 20, "#fff3c8", -24, 0.5);
  win += star5(92, 110, 6, "#fff6d8", 0.95, -80) + star5(112, 186, 5, "#ffe08a", 0.9, -70) + star5(194, 214, 5, "#fff6d8", 0.9, -85);
  win += ridge([[44, 312], [86, 286], [126, 300], [166, 276], [200, 292], [236, 282]], "#1c2c62", 350);
  win += ridge([[44, 336], [92, 314], [140, 324], [186, 304], [236, 318]], "#101c48", 350);
  for (const [tx, ty, ts] of [
    [78, 342, 0.55],
    [102, 338, 0.42],
    [188, 334, 0.5],
    [208, 340, 0.4],
  ] as const) {
    win += gp(`translate(${tx} ${ty}) scale(${ts})`, poly([[-14, 0], [0, -42], [14, 0]], "#0a1434") + rr(-2.4, -4, 4.8, 12, 1.5, "#0a1434"));
  }
  s.add(`<g clip-path="${wClip}">${win}</g>`);
  s.add(
    // window frame & mullions
    sp("M54 342 L 54 166 C 54 92 104 54 136 54 C 168 54 218 92 218 166 L 218 342 Z", "#5a3a30", 13),
    sp("M54 342 L 54 166 C 54 92 104 54 136 54 C 168 54 218 92 218 166 L 218 342 Z", "#a06a4a", 3, 'opacity=".6"'),
    sp("M136 56 L 136 342 M54 170 L 218 170 M54 256 L 218 256", "#6b4632", 6),
    sp("M136 58 L 136 340 M56 170 L 216 170", "#b97a52", 2, 'opacity=".5"'),
    rr(28, 348, 216, 16, 5, "#7a523a"),
    rr(34, 350, 204, 4, 2, "#c9883f", 'opacity=".7"'),
    ci(50, 348, 4.5, "#e8b25a") + ci(222, 348, 4.5, "#e8b25a"),
    // curtains
    pg("M34 54 C 66 82 80 142 70 212 C 64 258 72 310 84 358 C 58 350 42 330 34 300 Z", "#2f6a8a"),
    pg("M34 54 C 54 78 64 118 62 164 C 56 122 46 90 34 54 Z", "#6fb8c8", 'opacity=".55"'),
    sp("M46 84 C 64 132 68 190 58 250", "#1f4a66", 3, 'opacity=".55"'),
    sp("M52 262 C 64 254 76 254 86 262", "#ffd97a", 6),
    pg("M238 54 C 206 82 192 142 202 212 C 208 258 200 310 188 358 C 214 350 230 330 238 300 Z", "#2f6a8a"),
    pg("M238 54 C 218 78 208 118 210 164 C 216 122 226 90 238 54 Z", "#6fb8c8", 'opacity=".55"'),
    sp("M226 84 C 208 132 204 190 214 250", "#1f4a66", 3, 'opacity=".55"'),
    sp("M220 262 C 208 254 196 254 186 262", "#ffd97a", 6),
    sp("M24 48 L 248 48", "#b9713c", 10),
    ci(20, 48, 10, "#e8b25a") + ci(252, 48, 10, "#e8b25a"),
  );
  // little lantern on the sill
  s.add(
    s.halo(60, 330, 40, "#ffd27a", 0.65, 0.42),
    rr(50, 322, 20, 26, 6, "#ffe08a"),
    rr(48, 316, 24, 7, 3, "#b9713c"),
    rr(54, 310, 12, 7, 2.5, "#b9713c"),
    ci(60, 334, 5, "#fffbe8"),
    sp("M60 308 C 56 300 66 296 60 288", "#ffe08a", 2.2, 'opacity=".7"'),
    // potted plant on sill right
    gp("translate(204 342)", poly([[-10, 0], [10, 0], [7, 14], [-7, 14]], "#c9784a") + leaf(0, -1, 24, -110, "#4f9a78", "#a8e0c0") + leaf(0, -1, 22, -60, "#3f8a6a", "#98d8b8")),
  );

  // ---- starlight streaming from window to loom ----
  s.add(
    lightShaft(s, [[130, 140], [212, 100], [568, 268], [428, 352]], "#ffe6a0", 0.24, 16),
    lightShaft(s, [[150, 150], [196, 136], [512, 286], [452, 322]], "#fff2c4", 0.16, 12),
    sp("M178 142 C 250 142 330 176 398 226 C 428 248 448 264 462 276", "#ffe6a0", 3.2, 'opacity=".6" stroke-dasharray="3 10"'),
    dust(26301, 34, [200, 150], [490, 276], 62, ["#fff6d8", "#ffe08a", "#bff4f0"], { rMax: 2.8, sparkle: 0.36, oMin: 0.4, oMax: 1 }),
    star5(246, 152, 7, "#ffe08a", 0.95, -80),
    star5(312, 172, 9, "#fff2c8", 0.95, -75),
    star5(378, 212, 8, "#ffe08a", 0.95, -70),
    star5(436, 248, 6, "#bff4f0", 0.9, -85),
    star5(496, 266, 8, "#fff2c8", 0.95, -80),
  );

  // ---- child watching from a stool ----
  s.add(ellipse(126, 696, 56, 12, "#120c1c", 'opacity=".45"'));
  // stool
  s.add(
    sp("M96 616 L 86 692 M156 616 L 168 692 M126 622 L 128 694", "#6b4632", 10),
    sp("M96 616 L 86 692 M156 616 L 168 692", "#a06a44", 3, 'opacity=".55"'),
    sp("M94 660 L 160 660", "#7a523a", 6),
    ellipse(126, 612, 46, 12, "#8a5a3c"),
    ellipse(126, 608, 46, 11, "#b97a4e"),
    ellipse(122, 606, 30, 6, "#d99a6a", 'opacity=".5"'),
  );
  // far leg
  s.add(
    sp("M128 598 C 164 592 184 600 188 624", "#2f4a7a", 15),
    sp("M188 624 L 190 646", "#2f4a7a", 13),
    `<ellipse cx="196" cy="652" rx="14" ry="7" fill="#4a2c28"/>`,
  );
  // child
  s.add(
    s.halo(140, 536, 82, "#ffd27a", 0.26, 0.44),
    // near leg
    sp("M120 604 C 160 604 188 614 194 642", "#3a5f92", 16),
    sp("M194 642 L 196 662", "#3a5f92", 13),
    `<ellipse cx="203" cy="668" rx="15" ry="7.5" fill="#5a3524"/>`,
    sp("M190 668 L 214 668", "#2c1c22", 2.4, 'opacity=".5"'),
    // torso striped sweater
    pg("M96 600 C 90 566 98 530 120 518 C 142 516 154 538 150 572 C 148 592 140 602 126 606 Z", "#e8685a"),
    sp("M96 580 C 112 586 132 584 148 574", "#fff0d8", 8),
    sp("M100 556 C 114 562 134 558 148 548", "#fff0d8", 8),
    sp("M108 536 C 120 540 136 538 148 530", "#fff0d8", 7),
    // arm reaching toward the loom
    sp("M138 540 C 160 542 178 548 192 552", "#e8685a", 15),
    sp("M138 540 C 160 542 178 548 192 552", "#ff9a8a", 3, 'opacity=".5"'),
    sp("M184 550 L 190 552", "#fff0d8", 9),
    ci(196, 553, 8, "#ffd7b5"),
    // head
    ci(136, 492, 22, "#ffd7b5"),
    pg("M114 488 C 114 466 138 456 154 468 C 164 476 160 492 150 496 C 144 484 128 480 120 490 Z", "#5a3a2a"),
    sp("M118 480 C 100 482 92 498 96 514", "#5a3a2a", 11),
    ci(112, 478, 8, "#5a3a2a"),
    ci(110, 476, 3, "#e8b25a"),
    ci(145, 490, 2.4, "#2a2238"),
    sp("M142 500 Q 147 504 151 498", "#b5554a", 2.2),
    ci(138, 498, 3.2, "#ff9a9a", 'opacity=".55"'),
    sp("M150 486 C 154 486 158 489 158 493", "#ffd7b5", 5, 'opacity="0"'),
  );

  // ---- wooden loom ----
  const woodG = s.linAt([[0, "#c98856"], [0.45, "#96603e"], [1, "#5a382a"]], 0, 0, 1, 0.25);
  s.add(
    ellipse(444, 700, 150, 18, "#0e0a16", 'opacity=".45"'),
    // posts
    rr(326, 244, 26, 452, 7, woodG),
    rr(538, 244, 26, 452, 7, woodG),
    sp("M334 254 L 334 684", "#f0c090", 3, 'opacity=".5"'),
    sp("M546 254 L 546 684", "#f0c090", 3, 'opacity=".5"'),
    // braces
    sp("M352 286 L 388 312 M538 286 L 502 312", "#8a5638", 8),
    // top & bottom beams
    rr(310, 232, 270, 30, 9, woodG),
    rr(318, 237, 254, 5, 2.5, "#f0c090", 'opacity=".55"'),
    rr(320, 648, 248, 22, 8, woodG),
    rr(326, 652, 236, 4, 2, "#f0c090", 'opacity=".45"'),
    ci(320, 248, 12, "#e8b25a") + ci(572, 248, 12, "#e8b25a"),
    ci(320, 248, 5, "#ffe6a0") + ci(572, 248, 5, "#ffe6a0"),
    ci(338, 662, 6, "#ffe6a0") + ci(550, 662, 6, "#ffe6a0"),
  );
  // warp threads with glow
  const warpColors = ["#ffe08a", "#8fe6e0", "#ffc2d8", "#c8b8ff", "#ffe08a"];
  const warpGlow = s.glow(4, 2);
  let warp = "";
  for (let i = 0; i < 15; i++) {
    const x = 358 + i * 12.3;
    const c = warpColors[i % warpColors.length];
    warp += sp(`M${f(x)} 262 L ${f(x)} 512`, c, 2.2, 'opacity=".9"');
  }
  s.add(`<g filter="${warpGlow}" opacity=".85">${warp}</g>`);
  // heddle bars & strings
  s.add(
    rr(342, 340, 212, 12, 5, "#c9883f"),
    rr(342, 346, 212, 3, 1.5, "#ffe6a0", 'opacity=".6"'),
    rr(342, 400, 212, 12, 5, "#c9883f"),
    rr(342, 406, 212, 3, 1.5, "#ffe6a0", 'opacity=".6"'),
    ci(346, 346, 5, "#e8b25a") + ci(550, 346, 5, "#e8b25a") + ci(346, 406, 5, "#e8b25a") + ci(550, 406, 5, "#e8b25a"),
  );
  for (let i = 0; i < 8; i++) {
    const x = 364 + i * 24.6;
    s.add(sp(`M${f(x)} 352 L ${f(x)} 400`, "#ffe6c0", 1.6, 'opacity=".55"'));
  }
  // beater bar / reed
  s.add(
    rr(340, 462, 216, 16, 6, "#8a5638"),
    rr(344, 466, 208, 4, 2, "#d99a6a", 'opacity=".55"'),
    ...Array.from({ length: 15 }, (_, i) => sp(`M${f(356 + i * 12.3)} 478 L ${f(356 + i * 12.3)} 494`, "#c9883f", 2.2, 'opacity=".7"')),
  );
  // shuttles
  const shuttle = (x: number, y: number, sc: number, rot: number): string =>
    gp(
      `translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${sc})`,
      `<path d="M-42 0 C -28 -13 28 -13 42 0 C 28 13 -28 13 -42 0 Z" fill="#b9713c"/>` +
        `<path d="M-42 0 C -28 -13 0 -12 0 0 Z" fill="#e0a45c"/>` +
        `<path d="M-42 0 L -30 -2 L -28 2 Z" fill="#ffe6a0"/><path d="M42 0 L 30 -2 L 28 2 Z" fill="#ffe6a0"/>` +
        `<ellipse cx="0" cy="0" rx="17" ry="5.4" fill="#ffe08a"/><ellipse cx="-4" cy="-1.6" rx="8" ry="2" fill="#fffbe8"/>` +
        sp("M-28 -7 C -10 -12 12 -12 28 -7", "#fff2c4", 2, 'opacity=".55"'),
    );
  s.add(
    shuttle(430, 430, 1.0, 18),
    shuttle(506, 314, 0.82, -20),
    sp("M468 430 C 500 440 520 430 538 412", "#ffe08a", 2.6, 'opacity=".7"'),
  );

  // ---- woven star blanket ----
  const clothD = "M354 504 L 536 502 C 536 566 496 630 426 680 C 360 726 250 758 118 790 C 84 798 46 798 14 792 C 132 756 254 710 312 648 C 342 616 354 560 354 504 Z";
  const clothG = s.linAt(
    [
      [0, "#1e3a88"],
      [0.32, "#2c4ea8"],
      [0.62, "#4460bc"],
      [0.84, "#6c5cba"],
      [1, "#8a5aa8"],
    ],
    480,
    500,
    140,
    790,
  );
  s.add(
    pg(clothD, "#0a0818", 'opacity=".4" transform="translate(8 12)"'),
    s.halo(300, 650, 240, "#6a8ae8", 0.25, 0.45),
    pg(clothD, clothG),
  );
  // folds
  s.add(
    `<path d="${clothD}" fill="none" stroke="#ffe6a0" stroke-width="1" opacity="0"/>`,
    sp("M500 540 C 504 606 456 664 384 706 C 302 752 182 772 76 790", "#12246a", 26, 'opacity=".32"'),
    sp("M422 522 C 424 580 392 634 322 684 C 252 732 150 760 58 784", "#9fb6ff", 9, 'opacity=".18"'),
    sp("M374 520 C 366 582 330 634 274 676 C 208 724 118 754 40 780", "#0e1e5c", 18, 'opacity=".28"'),
    sp("M462 522 C 458 576 428 626 370 668 C 308 712 208 742 104 768", "#a8c0ff", 5, 'opacity=".2"'),
  );
  // gold & teal woven threads
  s.add(
    sp("M18 780 C 130 756 258 712 340 654 C 392 618 430 580 464 530", "#ffd97a", 5.5, 'opacity=".32"'),
    sp("M48 796 C 160 768 280 728 366 676 C 416 644 462 606 500 554", "#ffd97a", 3.6, 'opacity=".28"'),
    sp("M32 758 C 140 734 250 694 322 644 C 354 620 376 584 388 544", "#8fe6e0", 3.2, 'opacity=".28"'),
    sp("M92 788 C 190 762 290 728 372 678", "#ffd0e0", 2.8, 'opacity=".25"'),
  );
  // stars & moon woven into the blanket
  const clothStars: Array<[number, number, number, string]> = [
    [476, 548, 12, "#ffe08a"],
    [436, 594, 10, "#fff2c8"],
    [498, 596, 8, "#8fe6e0"],
    [366, 646, 13, "#ffe08a"],
    [312, 702, 9, "#fff2c8"],
    [238, 734, 11, "#ffe08a"],
    [154, 768, 9, "#8fe6e0"],
    [396, 556, 7, "#fff2c8"],
    [454, 634, 8, "#ffc2d8"],
    [290, 662, 6, "#fff2c8"],
    [196, 740, 7, "#ffe08a"],
    [82, 786, 6, "#fff2c8"],
  ];
  for (const [sx, sy, sr, sc2] of clothStars) {
    s.add(sparkle(sx, sy, sr * 1.5, sc2, 0.35, 12), star5(sx, sy, sr, sc2, 0.96, -80));
  }
  s.add(
    crescent(388, 626, 15, "#ffe08a", -25, 0.95),
    sparkle(268, 680, 7, "#fff2c8", 0.9, 10),
    sparkle(108, 784, 6, "#fff2c8", 0.85, 18),
    sparkle(452, 630, 6, "#ffe08a", 0.85, 20),
    sparkle(332, 726, 5, "#bff4f0", 0.85, 12),
    // top edge trim
    sp("M354 504 L 536 502", "#ffe6a0", 4.5, 'opacity=".9"'),
    sp("M354 504 C 354 560 342 616 312 648 C 254 710 132 756 14 792", "#ffd97a", 3, 'opacity=".5"'),
  );
  // fringe
  for (const [fx, fy] of [
    [108, 792],
    [94, 794],
    [80, 795],
    [66, 795],
    [52, 795],
    [38, 794],
    [24, 793],
  ] as const) {
    s.add(sp(`M${fx} ${fy} L ${fx - 2} ${fy + 13}`, "#ffd97a", 3, 'opacity=".85"'));
  }

  // ---- yarn basket on floor ----
  s.add(
    ellipse(514, 794, 66, 12, "#0c0816", 'opacity=".45"'),
    pg("M454 724 C 458 764 468 788 484 796 L 544 796 C 560 788 570 764 574 724 Z", "#b47a4c"),
    pg("M454 724 C 458 764 468 788 484 796 L 502 796 C 490 770 484 746 482 724 Z", "#d99a6a", 'opacity=".65"'),
    sp("M464 744 L 566 744 M470 764 L 560 764 M476 782 L 552 782", "#7a4a30", 3, 'opacity=".55"'),
    sp("M482 726 L 488 794 M512 726 L 514 796 M542 726 L 540 794", "#7a4a30", 2.6, 'opacity=".45"'),
    rr(446, 712, 136, 18, 9, "#d99a6a"),
    rr(450, 715, 128, 5, 2.5, "#ffd0a0", 'opacity=".55"'),
    // yarn balls
    ci(486, 708, 24, "#ffd97a"),
    sp("M468 698 C 478 690 496 692 504 702 M466 712 C 480 722 498 718 506 710 M478 688 C 492 694 500 704 500 716", "#e0a04a", 2.6, 'opacity=".7"'),
    ci(524, 702, 26, "#8fe6e0"),
    sp("M504 690 C 516 680 536 684 544 696 M502 706 C 518 718 538 712 546 702 M514 682 C 530 688 540 700 542 712", "#3fa0b0", 2.6, 'opacity=".7"'),
    ci(554, 716, 16, "#ffb3c8"),
    sp("M542 708 C 552 702 562 706 566 714 M542 720 C 552 726 562 722 566 716", "#d9608a", 2.4, 'opacity=".7"'),
    // knitting needles
    sp("M492 700 L 550 652", "#f2e2c2", 5),
    ci(552, 650, 5.5, "#e8b25a"),
    sp("M514 694 L 568 674", "#f2e2c2", 5),
    ci(570, 673, 5.5, "#e8b25a"),
    // loose yarn strand
    sp("M466 738 C 440 760 418 738 392 758 C 378 768 370 772 358 764", "#ffd97a", 3.4),
    sp("M466 738 C 440 760 418 738 392 758", "#fff2c4", 1.2, 'opacity=".6"'),
  );

  // ---- sleepy cat on the rug ----
  s.add(
    gp(
      "translate(340 768) scale(1.08)",
      `<ellipse cx="6" cy="-4" rx="42" ry="19" fill="#55406e"/>` +
        sp("M36 2 C 58 8 62 -14 44 -16", "#55406e", 9) +
        `<circle cx="-32" cy="-10" r="17" fill="#5e4878"/>` +
        poly([[-46, -22], [-44, -38], [-32, -26]], "#55406e") +
        poly([[-26, -26], [-18, -38], [-14, -20]], "#55406e") +
        poly([[-44, -34], [-44, -27], [-38, -28]], "#ffb3c8") +
        poly([[-21, -34], [-19, -27], [-25, -26]], "#ffb3c8") +
        `<path d="M-40 -10 Q -36 -5 -32 -10 M-26 -10 Q -22 -5 -18 -10" fill="none" stroke="#ffe08a" stroke-width="2.2" stroke-linecap="round"/>` +
        `<path d="M-22 -4 A30 20 0 0 1 32 -14" fill="none" stroke="#a88ad0" stroke-width="3" stroke-linecap="round" opacity=".55"/>` +
        `<path d="M-38 -22 A10 10 0 0 1 -26 -24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".3"/>` +
        `<ellipse cx="-8" cy="-18" rx="18" ry="3.4" fill="#ffd97a" opacity=".14"/>`,
    ),
  );

  s.add(
    dust(26303, 20, [140, 520], [420, 420], 120, ["#ffe08a", "#bff4f0", "#ffc2e0", "#fff2c8"], { rMax: 2.6, sparkle: 0.4, oMin: 0.25, oMax: 0.8 }),
    sparkle(284, 368, 7, "#fff6d8", 0.85, 12),
    sparkle(498, 428, 7, "#fff6d8", 0.8, 20),
    sparkle(228, 608, 6, "#fff6d8", 0.75, 10),
    sparkle(432, 716, 6, "#fff6d8", 0.7, 14),
  );
  s.vignette(0.48, "#070a18");
}

/* ------------------------------------------------------------------ */
/* 264 — The Clockwork Menagerie                                       */
/* ------------------------------------------------------------------ */

export function card264(s: Scene): void {
  s.add(rr(0, 0, 600, 820, 0, "#f7e6cc"));
  // striped tent wall
  for (let i = 0; i < 12; i++) {
    const x = -26 + i * 54;
    s.add(poly([[x, 0], [x + 28, 0], [x + 28, 820], [x, 820]], "#b23a52", 'opacity=".9"'));
  }
  s.add(rr(0, 0, 600, 820, 0, s.linAt([[0, "#1c0c26", 0.55], [0.2, "#1c0c26", 0.05], [0.8, "#1c0c26", 0.05], [1, "#1c0c26", 0.6]], 0, 0, 600, 0)));
  s.add(rr(0, 0, 600, 820, 0, s.linAt([[0, "#1c0c26", 0.25], [0.3, "#1c0c26", 0], [0.75, "#1c0c26", 0], [1, "#3a1430", 0.55]], 0, 0, 0, 800)));
  s.add(s.halo(300, 430, 320, "#ffe6b0", 0.36, 0.45));

  // side poles
  const poles: Array<[number, number]> = [
    [22, 1],
    [554, -1],
  ];
  for (const [px, dir] of poles) {
    s.add(
      rr(px, 88, 24, 694, 8, "#f6e3c5"),
      rr(px, 88, 9, 694, 4, "#fff8ea", 'opacity=".65"'),
      rr(px + 16, 88, 8, 694, 4, "#c9a67a", 'opacity=".55"'),
      rr(px - 8, 770, 40, 20, 6, "#e8b25a"),
      ci(px + 12, 78, 17, "#e8b25a"),
      ci(px + 8, 73, 5, "#fff2c4"),
      star5(px + 12, 46, 12, "#ffd166", 0.95, -90),
    );
    for (let j = 0; j < 9; j++) {
      s.add(sp(`M${px} ${110 + j * 74} L ${px + 24} ${132 + j * 74}`, "#e8b25a", 5, 'opacity=".75"'));
    }
    void dir;
  }

  // side curtains
  s.add(
    pg("M0 58 L 96 76 C 82 140 64 210 56 286 C 50 340 66 384 48 428 C 28 398 0 372 0 356 Z", "#8f2c46"),
    pg("M0 58 L 56 68 C 44 140 34 220 30 300 C 26 360 34 404 26 440 C 14 410 0 380 0 356 Z", "#b23a52", 'opacity=".7"'),
    sp("M64 100 C 54 170 40 240 34 330", "#5c1a30", 4, 'opacity=".5"'),
    sp("M84 84 C 72 150 58 220 48 300", "#4a1428", 3.4, 'opacity=".45"'),
    sp("M30 262 C 48 272 66 270 82 260", "#ffd166", 7),
    sp("M80 260 L 86 292", "#ffd166", 4),
    poly([[80, 290], [92, 290], [88, 312], [84, 312]], "#ffd166"),
    pg("M600 58 L 504 76 C 518 140 536 210 544 286 C 550 340 534 384 552 428 C 572 398 600 372 600 356 Z", "#8f2c46"),
    pg("M600 58 L 544 68 C 556 140 566 220 570 300 C 574 360 566 404 574 440 C 586 410 600 380 600 356 Z", "#b23a52", 'opacity=".7"'),
    sp("M536 100 C 546 170 560 240 566 330", "#5c1a30", 4, 'opacity=".5"'),
    sp("M516 84 C 528 150 542 220 552 300", "#4a1428", 3.4, 'opacity=".45"'),
    sp("M570 262 C 552 272 534 270 518 260", "#ffd166", 7),
    sp("M520 260 L 514 292", "#ffd166", 4),
    poly([[518, 290], [506, 290], [512, 312], [516, 312]], "#ffd166"),
  );

  // valance
  s.add(rr(0, 0, 600, 58, 0, "#7c2440"));
  for (let i = 0; i < 10; i++) {
    const cx = 30 + i * 60;
    const col = i % 2 === 0 ? "#a8324a" : "#f6e3c5";
    s.add(
      pg(`M${cx - 30} 54 A 30 30 0 0 0 ${cx + 30} 54 Z`, col),
      sp(`M${cx - 30} 55 A 30 30 0 0 0 ${cx + 30} 55`, "#e8b25a", 4, 'opacity=".9"'),
      sp(`M${cx - 16} 58 A 17 17 0 0 0 ${cx + 16} 58`, i % 2 === 0 ? "#d95a74" : "#e8d2b0", 2.4, 'opacity=".7"'),
    );
    if (i % 3 === 1) {
      s.add(sp(`M${cx} 82 L ${cx} 94`, "#e8b25a", 3), poly([[cx - 6, 94], [cx + 6, 94], [cx, 108]], "#ffd166"));
    }
  }
  s.add(rr(0, 0, 600, 8, 0, "#e8b25a"));

  // bunting
  const P0: Pt = [8, 100];
  const C1: Pt = [300, 156];
  const P1: Pt = [592, 104];
  let strD = `M${P0[0]} ${P0[1]} Q ${C1[0]} ${C1[1]} ${P1[0]} ${P1[1]}`;
  s.add(sp(strD, "#7a4a34", 3));
  const flagCols = ["#3f9a94", "#ffd166", "#c9405a", "#fff6e2", "#b7a4e8"];
  for (let i = 0; i < 12; i++) {
    const t = 0.07 + (i / 11) * 0.86;
    const x = (1 - t) * (1 - t) * P0[0] + 2 * t * (1 - t) * C1[0] + t * t * P1[0];
    const y = (1 - t) * (1 - t) * P0[1] + 2 * t * (1 - t) * C1[1] + t * t * P1[1];
    s.add(poly([[x - 14, y], [x + 14, y + 2], [x + 1, y + 34]], flagCols[i % flagCols.length]), sp(`M${f(x - 14)} ${f(y)} L${f(x + 14)} ${f(y + 2)}`, "#7a4a34", 2, 'opacity=".5"'));
  }

  // spotlight cones
  s.add(
    lightShaft(s, [[236, 78], [364, 78], [430, 700], [170, 700]], "#ffe6b0", 0.22, 16),
    lightShaft(s, [[60, 80], [176, 80], [214, 690], [20, 690]], "#ffdca0", 0.14, 14),
    lightShaft(s, [[424, 80], [540, 80], [580, 690], [386, 690]], "#ffdca0", 0.14, 14),
  );

  // floor & sawdust ring
  s.add(
    rr(0, 648, 600, 152, 0, s.linAt([[0, "#e6c48e"], [0.5, "#d4ac76"], [1, "#a87e58"]], 0, 648, 0, 800)),
    sp("M0 648 L 600 648", "#8a5e44", 4, 'opacity=".45"'),
    ellipse(300, 720, 258, 62, "#f7e2b4", 'opacity=".45"'),
    ellipse(124, 704, 90, 34, "#f7e2b4", 'opacity=".3"'),
    ellipse(474, 706, 86, 30, "#f7e2b4", 'opacity=".3"'),
    `<ellipse cx="300" cy="734" rx="256" ry="58" fill="none" stroke="#b9713c" stroke-width="10"/>`,
    `<ellipse cx="300" cy="732" rx="256" ry="58" fill="none" stroke="#e8b25a" stroke-width="3.4" stroke-dasharray="14 10" opacity=".8"/>`,
    scatter(26401, 60, [30, 690, 570, 796], ["#f2dcae", "#c9a26a", "#fff2d0", "#b98a5a"], 1, 3.4, 0.35, 0.8),
  );
  // rope pegs in foreground corners
  s.add(
    rr(22, 716, 12, 58, 5, "#8a5a3a"),
    rr(566, 716, 12, 58, 5, "#8a5a3a"),
    ci(28, 714, 8, "#e8b25a"),
    ci(572, 714, 8, "#e8b25a"),
  );

  // ---- pedestal drum helper ----
  const drum = (cx: number, topY: number, halfW: number, h: number): string => {
    let g = ellipse(cx + 6, topY + h, halfW * 1.24, 16, "#3a1e2e", 'opacity=".35"');
    const bodyD = `M${cx - halfW} ${topY} L${cx - halfW} ${topY + h - 14} C ${cx - halfW} ${topY + h + 6} ${cx + halfW} ${topY + h + 6} ${cx + halfW} ${topY + h - 14} L${cx + halfW} ${topY} Z`;
    g += pg(bodyD, "#f6e3c5");
    const clip = s.clipRaw(`<path d="${bodyD}"/>`);
    let stripes = "";
    const step = (halfW * 2) / 7;
    for (let j = 0; j < 4; j++) {
      const x0 = cx - halfW + step * (j * 2 + 0.35);
      stripes += rr(x0, topY, step * 0.85, h + 10, 0, "#b23a52");
    }
    stripes += rr(cx - halfW, topY, halfW * 0.42, h + 10, 0, "#ffffff", 'opacity=".18"');
    stripes += rr(cx + halfW * 0.56, topY, halfW * 0.44, h + 10, 0, "#3a1430", 'opacity=".22"');
    g += `<g clip-path="${clip}">${stripes}</g>`;
    g += sp(`M${cx - halfW} ${topY + h - 20} C ${cx - halfW + 6} ${topY + h - 4} ${cx + halfW - 6} ${topY + h - 4} ${cx + halfW} ${topY + h - 20}`, "#e8b25a", 9);
    g += sp(`M${cx - halfW} ${topY + h - 22} C ${cx - halfW + 6} ${topY + h - 8} ${cx + halfW - 6} ${topY + h - 8} ${cx + halfW} ${topY + h - 22}`, "#fff2c4", 2.6, 'opacity=".6"');
    g += ellipse(cx, topY, halfW, 15, "#fff2dc");
    g += `<ellipse cx="${cx}" cy="${topY}" rx="${halfW}" ry="15" fill="none" stroke="#e8b25a" stroke-width="6"/>`;
    g += `<ellipse cx="${cx}" cy="${topY}" rx="${halfW - 12}" ry="9" fill="none" stroke="#d9b88a" stroke-width="2.4" opacity=".7"/>`;
    // brass feet
    g += ci(cx - halfW + 14, topY + h + 4, 8, "#e8b25a") + ci(cx + halfW - 14, topY + h + 4, 8, "#e8b25a");
    return g;
  };
  s.add(drum(124, 612, 42, 68), drum(474, 626, 42, 58), drum(300, 590, 68, 92));

  // ---- clockwork lion (centre) ----
  const brassLion = s.linAt([[0, "#ffe9b0"], [0.35, "#f0bd64"], [0.7, "#c47e3c"], [1, "#7c4228"]], 250, 510, 360, 580);
  const brassLionV = s.linAt([[0, "#ffe6a0"], [0.4, "#e8ae56"], [0.75, "#b9713a"], [1, "#7c4228"]], 0, 0, 0.2, 1);
  s.add(s.halo(340, 500, 150, "#ffd27a", 0.5, 0.42));
  let lion = "";
  // tail
  lion += sp("M246 552 C 224 546 218 518 236 508 C 248 502 258 514 250 522", "#e8b25a", 8);
  lion += sp("M246 552 C 224 546 218 518 236 508 C 248 502 258 514 250 522", "#fff2c4", 2.4, 'opacity=".6"');
  lion += gear(236, 502, 13, 8, "#f0c272", "#7a4028", 8) + ci(236, 502, 3.4, "#ffe6a0");
  // back legs
  lion += rr(250, 546, 19, 38, 8, "#c9823f") + ellipse(258, 582, 16, 8, "#e8b25a") + sp("M250 583 L 252 589 M258 584 L 259 590", "#7a4028", 2, 'opacity=".6"');
  lion += rr(280, 550, 18, 34, 8, "#b9713c") + ellipse(288, 582, 15, 8, "#d99a4a") + sp("M281 583 L 282 589 M289 584 L 290 590", "#7a4028", 2, 'opacity=".6"');
  // body
  lion += pg("M240 546 C 238 516 266 504 300 508 C 332 510 358 518 368 538 C 374 554 362 570 340 574 L 270 578 C 250 576 238 564 240 546 Z", brassLion);
  lion += sp("M254 536 C 276 514 322 510 352 526", "#fff4cc", 4.4, 'opacity=".6"');
  lion += pg("M258 562 C 286 574 326 572 352 560 C 350 570 342 574 330 575 L 270 578 C 264 575 260 570 258 562 Z", "#8a4a2c", 'opacity=".4"');
  lion += sp("M276 524 L 276 568 M336 520 L 334 566", "#7a4028", 2.6, 'opacity=".45"');
  lion += gear(306, 546, 19, 9, "#ffd97a", "#7a4028", 10) + ci(306, 546, 5, "#ffe6a0");
  lion += ci(262, 540, 3, "#fff2c4") + ci(344, 540, 3, "#fff2c4") + ci(288, 560, 3, "#fff2c4") + ci(324, 558, 3, "#fff2c4");
  // front legs
  lion += rr(332, 544, 18, 40, 8, "#d9954a") + ellipse(340, 582, 16, 8, "#f2c46a") + sp("M332 583 L 333 589 M340 584 L 341 590", "#7a4028", 2, 'opacity=".6"');
  lion += rr(356, 548, 17, 38, 8, "#c9823f") + ellipse(364, 584, 15, 8, "#e8b25a") + sp("M356 585 L 357 591 M364 586 L 365 592", "#7a4028", 2, 'opacity=".6"');
  // wind-up key on back
  lion += windKey(276, 520, 0.72, -26, "#f0bf5e", "#5a2f20", "#b9713c");
  // mane
  lion += gp(
    "translate(352 490)",
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<ellipse cx="0" cy="-42" rx="14" ry="21" fill="${i % 2 ? "#d98a3f" : "#b9623a"}" transform="rotate(${i * 30})"/>`).join("") +
      `<circle r="36" fill="#e0a050"/>` +
      `<circle r="32" fill="none" stroke="#b9623a" stroke-width="3" stroke-dasharray="5 6" opacity=".6"/>`,
  );
  // head
  lion += ci(338, 466, 11, "#e8b25a") + ci(338, 466, 6, "#c9783a");
  lion += ci(376, 466, 11, "#e8b25a") + ci(376, 466, 6, "#c9783a");
  lion += ci(356, 492, 31, "#f2c46a");
  lion += ci(352, 484, 22, "#ffe09a", 'opacity=".4"');
  lion += ellipse(360, 504, 18, 13, "#fff0cc");
  lion += poly([[354, 498], [366, 498], [360, 506]], "#7a4028");
  lion += sp("M360 506 L 360 511 M354 511 Q 360 516 366 511", "#7a4028", 2.2);
  lion += ci(346, 486, 5.4, "#2c1c22") + ci(345, 485, 1.8, "#ffffff");
  lion += ci(371, 486, 5.4, "#2c1c22") + ci(370, 485, 1.8, "#ffffff");
  lion += sp("M339 477 C 343 473 350 473 354 476 M363 476 C 367 473 374 473 378 477", "#7a4028", 2.6, 'opacity=".75"');
  lion += sp("M346 505 L 332 501 M346 509 L 334 513 M374 505 L 388 501 M374 509 L 386 513", "#7a4028", 1.8, 'opacity=".65"');
  lion += ci(360, 474, 3.2, "#ffe6a0");
  // collar & bell
  lion += sp("M336 520 C 344 530 368 530 378 518", "#b83a52", 8);
  lion += ci(358, 532, 6, "#ffd166") + ci(356, 530, 2, "#fffbe8");
  s.add(lion);

  // ---- clockwork owl (left) ----
  s.add(s.halo(124, 556, 100, "#ffd27a", 0.45, 0.42));
  let owl = "";
  owl += sp("M156 548 L 160 582", "#b9713c", 6, 'opacity="0"');
  // feet
  owl += ellipse(114, 608, 10, 5, "#e8b25a") + ellipse(134, 608, 10, 5, "#e8b25a");
  owl += sp("M108 609 L 108 614 M114 610 L 114 615 M122 609 L 122 614 M128 609 L 128 614 M134 610 L 134 615 M140 609 L 140 614", "#7a4028", 2.2, 'opacity=".65"');
  // ear tufts
  owl += poly([[103, 524], [108, 504], [120, 518]], "#c9783a") + poly([[128, 518], [140, 504], [145, 524]], "#c9783a");
  // body
  owl += ellipse(124, 560, 35, 44, s.radAt([[0, "#ffe0a0"], [0.55, "#d9954a"], [1, "#8a4a2c"]], 112, 542, 66));
  owl += ellipse(124, 570, 23, 30, "#ffe6b8", 'opacity=".9"');
  owl += gear(124, 572, 16, 9, "#c9783a", "#7a4028", 8) + ci(124, 572, 4.6, "#ffe6a0");
  owl += sp("M108 586 C 116 596 132 596 140 586 M114 542 C 120 548 128 548 134 542", "#b9713c", 2.6, 'opacity=".65"');
  // wings
  owl += `<ellipse cx="94" cy="562" rx="13" ry="28" fill="#b9713c" transform="rotate(14 94 562)"/>` + `<ellipse cx="154" cy="562" rx="13" ry="28" fill="#b9713c" transform="rotate(-14 154 562)"/>`;
  owl += sp("M88 548 C 84 562 88 576 96 586 M160 548 C 164 562 160 576 152 586", "#ffe0a0", 2.6, 'opacity=".55"');
  owl += ci(94, 560, 3, "#ffe6a0") + ci(154, 560, 3, "#ffe6a0");
  // head
  owl += ci(124, 528, 27, "#e8b25a");
  owl += ci(120, 520, 18, "#ffe09a", 'opacity=".4"');
  owl += ci(111, 527, 14, "#f2c46a") + ci(111, 527, 10, "#2c1c22") + ci(111, 527, 6, "#ffe08a") + ci(109, 525, 2.2, "#ffffff");
  owl += ci(137, 527, 14, "#f2c46a") + ci(137, 527, 10, "#2c1c22") + ci(137, 527, 6, "#ffe08a") + ci(135, 525, 2.2, "#ffffff");
  owl += poly([[118, 534], [130, 534], [124, 545]], "#e8863a");
  owl += sp("M104 510 C 108 505 116 504 121 508 M127 508 C 132 504 140 505 144 510", "#7a4028", 2.8, 'opacity=".75"');
  owl += ci(100, 544, 4, "#e8755a", 'opacity=".45"') + ci(148, 544, 4, "#e8755a", 'opacity=".45"');
  // little key
  owl += windKey(158, 552, 0.36, 22, "#f0bf5e", "#5a2f20", "#b9713c");
  s.add(owl);

  // ---- clockwork rabbit (right) ----
  s.add(s.halo(474, 560, 104, "#ffd27a", 0.45, 0.42));
  let rab = "";
  // tail
  rab += ci(448, 592, 10, "#fff0cc") + ci(446, 590, 5, "#ffffff", 'opacity=".6"');
  // ears
  rab += `<ellipse cx="458" cy="496" rx="9" ry="32" fill="#e8b25a" transform="rotate(-10 458 496)"/>` + `<ellipse cx="458" cy="496" rx="4.6" ry="23" fill="#ffb3c8" transform="rotate(-10 458 496)"/>`;
  rab += `<ellipse cx="488" cy="494" rx="9" ry="33" fill="#e8b25a" transform="rotate(12 488 494)"/>` + `<ellipse cx="488" cy="494" rx="4.6" ry="24" fill="#ffb3c8" transform="rotate(12 488 494)"/>`;
  // feet
  rab += ellipse(458, 616, 14, 7, "#e8b25a") + ellipse(490, 616, 14, 7, "#e8b25a");
  // body
  rab += ellipse(474, 582, 28, 33, s.radAt([[0, "#ffe0a0"], [0.55, "#d9954a"], [1, "#8a4a2c"]], 464, 566, 52));
  rab += ellipse(472, 588, 18, 22, "#ffe6b8", 'opacity=".9"');
  rab += gear(474, 586, 13, 8, "#c9783a", "#7a4028", 10) + ci(474, 586, 4, "#ffe6a0");
  // paws
  rab += ellipse(466, 606, 8, 6, "#f2c46a") + ellipse(482, 606, 8, 6, "#f2c46a");
  rab += sp("M462 608 L 462 612 M470 608 L 470 612 M478 608 L 478 612 M486 608 L 486 612", "#7a4028", 1.8, 'opacity=".6"');
  // head
  rab += ci(472, 546, 23, "#f2c46a");
  rab += ci(468, 540, 15, "#ffe09a", 'opacity=".42"');
  rab += ci(463, 542, 4.4, "#2c1c22") + ci(462, 541, 1.6, "#ffffff");
  rab += ci(480, 542, 4.4, "#2c1c22") + ci(479, 541, 1.6, "#ffffff");
  rab += poly([[468, 552], [476, 552], [472, 558]], "#e8798a");
  rab += sp("M472 558 L 472 562 M466 562 Q 472 567 478 562", "#7a4028", 2);
  rab += sp("M458 554 L 444 550 M458 558 L 446 562 M486 554 L 500 550 M486 558 L 498 562", "#7a4028", 1.8, 'opacity=".6"');
  rab += ci(456, 554, 3.4, "#e8755a", 'opacity=".45"') + ci(488, 554, 3.4, "#e8755a", 'opacity=".45"');
  // key on side
  rab += windKey(504, 594, 0.4, 24, "#f0bf5e", "#5a2f20", "#b9713c");
  s.add(rab);

  // ---- floating notes, gears & stars ----
  s.add(
    s.halo(196, 300, 40, "#ffe6a0", 0.4, 0.42),
    note(196, 300, 0.95, "#ffe08a", { type: "beamed", rot: -10, opacity: 0.95 }),
    note(256, 236, 0.82, "#fff2c8", { type: "eighth", rot: 8, opacity: 0.92 }),
    note(424, 304, 0.95, "#9ff2e8", { type: "beamed", rot: 8, opacity: 0.95 }),
    note(486, 244, 0.82, "#ffc2d8", { type: "eighth", rot: -8, opacity: 0.92 }),
    note(536, 330, 0.76, "#ffe08a", { type: "single", rot: 10, opacity: 0.9 }),
    note(304, 190, 0.74, "#fff2c8", { type: "eighth", rot: -4, opacity: 0.9 }),
    note(98, 332, 0.72, "#ffc2d8", { type: "single", rot: 12, opacity: 0.88 }),
    gear(356, 344, 14, 8, "#e8b25a", "#7a4028", 10, 0.85),
    gear(150, 394, 10, 7, "#e8b25a", "#7a4028", 24, 0.8),
    star5(182, 214, 8, "#ffe08a", 0.9, -80),
    star5(392, 182, 7, "#fff2c8", 0.9, -70),
    star5(560, 410, 8, "#ffc2d8", 0.85, -80),
    star5(52, 438, 7, "#9ff2e8", 0.85, -70),
    sparkle(230, 380, 7, "#fff6d8", 0.9, 12),
    sparkle(470, 360, 7, "#fff6d8", 0.85, 20),
    sparkle(336, 122, 7, "#fff6d8", 0.85, 10),
    sparkle(112, 190, 6, "#fff6d8", 0.8, 16),
  );

  // ---- little mouse audience in foreground ----
  const mouse = (x: number, y: number, sc: number, flip: number): string =>
    gp(
      `translate(${f(x)} ${f(y)}) scale(${f(sc * flip)} ${f(sc)})`,
      sp("M-10 0 C -24 -4 -26 8 -40 4", "#3a2438", 3.6) +
        `<ellipse cx="0" cy="-10" rx="14" ry="17" fill="#3a2438"/>` +
        `<ellipse cx="-4" cy="-8" rx="8" ry="11" fill="#5a3a54" opacity=".7"/>` +
        `<circle cx="4" cy="-30" r="11" fill="#3a2438"/>` +
        `<circle cx="-4" cy="-38" r="7" fill="#3a2438"/><circle cx="-4" cy="-38" r="4" fill="#c97a8a"/>` +
        `<circle cx="8" cy="-39" r="7" fill="#3a2438"/><circle cx="8" cy="-39" r="4" fill="#c97a8a"/>` +
        `<circle cx="10" cy="-31" r="2" fill="#ffe08a"/><circle cx="15" cy="-27" r="2.2" fill="#ffb3c8"/>` +
        sp("M14 -24 L 24 -22 M14 -22 L 23 -18", "#f2e2d0", 1.2, 'opacity=".7"') +
        `<ellipse cx="6" cy="-2" rx="10" ry="5" fill="#2c1a2e"/>`,
    );
  s.add(mouse(46, 780, 1.0, 1), mouse(556, 786, 0.9, -1));
  s.add(sparkle(74, 720, 7, "#fff6d8", 0.85, 12), sparkle(520, 730, 7, "#fff6d8", 0.85, 20), sparkle(300, 770, 6, "#ffe6a0", 0.8, 10));
  s.vignette(0.42, "#1c0a1e");
}

/* END */

export const machinesB: Array<(s: Scene) => void> = [
  card247,
  card248,
  card249,
  card250,
  card251,
  card252,
  card253,
  card254,
  card255,
  card256,
  card257,
  card258,
  card259,
  card260,
  card261,
  card262,
  card263,
  card264,
];

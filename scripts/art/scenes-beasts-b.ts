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
  scatter,
  lightShaft,
  roseSmall,
  foliageCluster,
  strokePath,
  path,
  type Pt,
} from "./kit.ts";

/* ------------------------------------------------------------------ */
/* Local helpers                                                       */
/* ------------------------------------------------------------------ */

const eye = (x: number, y: number, r: number, iris = "#2c1c3c"): string =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff"/><circle cx="${f(x)}" cy="${f(y + r * 0.06)}" r="${f(r * 0.66)}" fill="${iris}"/><circle cx="${f(x - r * 0.24)}" cy="${f(y - r * 0.24)}" r="${f(r * 0.24)}" fill="#fff"/><circle cx="${f(x + r * 0.2)}" cy="${f(y + r * 0.22)}" r="${f(r * 0.11)}" fill="#fff" opacity="0.8"/>`;

const sleepEye = (x: number, y: number, w: number, color = "#3a2848", sw = 3.4): string =>
  strokePath(`M${f(x - w)} ${f(y)} Q${f(x)} ${f(y + w * 0.8)} ${f(x + w)} ${f(y)}`, color, sw);

const blush = (x: number, y: number, r: number, color = "#ff7f9c", op = 0.5): string =>
  ellipse(x, y, r, r * 0.62, color, `opacity="${f(op)}"`);

const smile = (x: number, y: number, w: number, color = "#4a2c3e", sw = 3, depth = 0.7): string =>
  strokePath(`M${f(x - w)} ${f(y)} Q${f(x)} ${f(y + w * depth)} ${f(x + w)} ${f(y)}`, color, sw);

const glowLine = (s: Scene, d: string, color: string, w: number, std = 6, op = 0.8): string =>
  `<g filter="${s.glow(std, 2)}" opacity="${f(op)}">${strokePath(d, color, w)}</g>`;

const musicArc = (x: number, y: number, r: number, a0: number, a1: number, color: string, sw = 2.5, op = 0.7): string => {
  const p0: Pt = [x + Math.cos((a0 * Math.PI) / 180) * r, y + Math.sin((a0 * Math.PI) / 180) * r];
  const p1: Pt = [x + Math.cos((a1 * Math.PI) / 180) * r, y + Math.sin((a1 * Math.PI) / 180) * r];
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return strokePath(`M${f(p0[0])} ${f(p0[1])} A${f(r)} ${f(r)} 0 ${large} 1 ${f(p1[0])} ${f(p1[1])}`, color, sw, `opacity="${f(op)}"`);
};

/** Spotted storybook mushroom, base at (x, y), h = total height, w = cap width. */
function toadstool(
  x: number,
  y: number,
  h: number,
  w: number,
  stem: string,
  cap: string,
  spot: string,
  spots: Array<[number, number, number]>,
  capGlow?: string,
): string {
  const capY = y - h;
  let g = `<g>`;
  if (capGlow) g += `<ellipse cx="${f(x)}" cy="${f(capY + w * 0.02)}" rx="${f(w * 0.72)}" ry="${f(w * 0.44)}" fill="${capGlow}" opacity="0.32"/>`;
  g += `<path d="M${f(x - w * 0.11)} ${f(y)} Q${f(x - w * 0.08)} ${f(y - h * 0.55)} ${f(x - w * 0.075)} ${f(capY + 6)} L${f(x + w * 0.075)} ${f(capY + 6)} Q${f(x + w * 0.09)} ${f(y - h * 0.55)} ${f(x + w * 0.14)} ${f(y)} Z" fill="${stem}"/>`;
  g += `<path d="M${f(x + w * 0.02)} ${f(y - h * 0.62)} Q${f(x + w * 0.06)} ${f(y - h * 0.4)} ${f(x + w * 0.07)} ${f(capY + 10)}" fill="none" stroke="#000" stroke-width="${f(Math.max(2, w * 0.03))}" opacity="0.12"/>`;
  g += `<path d="M${f(x - w * 0.13)} ${f(capY + w * 0.17)} Q${f(x)} ${f(capY + w * 0.26)} ${f(x + w * 0.14)} ${f(capY + w * 0.17)} Q${f(x)} ${f(capY + w * 0.21)} ${f(x - w * 0.13)} ${f(capY + w * 0.17)} Z" fill="#fff3d6" opacity="0.72"/>`;
  g += `<path d="M${f(x - w * 0.56)} ${f(capY + 4)} C${f(x - w * 0.52)} ${f(capY - w * 0.48)} ${f(x + w * 0.52)} ${f(capY - w * 0.48)} ${f(x + w * 0.56)} ${f(capY + 4)} Q${f(x)} ${f(capY + w * 0.16)} ${f(x - w * 0.56)} ${f(capY + 4)} Z" fill="${cap}"/>`;
  g += `<path d="M${f(x - w * 0.36)} ${f(capY - w * 0.12)} C${f(x - w * 0.24)} ${f(capY - w * 0.32)} ${f(x - w * 0.02)} ${f(capY - w * 0.39)} ${f(x + w * 0.12)} ${f(capY - w * 0.36)}" fill="none" stroke="#fff" stroke-width="${f(Math.max(2, w * 0.04))}" stroke-linecap="round" opacity="0.38"/>`;
  for (const [dx, dy, r] of spots) {
    g += `<ellipse cx="${f(x + dx * w)}" cy="${f(capY + dy * w)}" rx="${f(r * w)}" ry="${f(r * w * 0.78)}" fill="${spot}" opacity="0.92"/>`;
  }
  g += `</g>`;
  return g;
}

/** Scallop shell, centered at (x,y), pointing up, radius r. */
function scallop(x: number, y: number, r: number, c1: string, c2: string, rot = 0, op = 1): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" opacity="${f(op)}">`;
  g += `<path d="M0 ${f(r * 0.72)} C${f(-r * 0.95)} ${f(r * 0.38)} ${f(-r * 0.95)} ${f(-r * 0.45)} ${f(-r * 0.58)} ${f(-r * 0.62)} C${f(-r * 0.36)} ${f(-r * 0.9)} ${f(-r * 0.1)} ${f(-r * 0.8)} 0 ${f(-r * 0.98)} C${f(r * 0.1)} ${f(-r * 0.8)} ${f(r * 0.36)} ${f(-r * 0.9)} ${f(r * 0.58)} ${f(-r * 0.62)} C${f(r * 0.95)} ${f(-r * 0.45)} ${f(r * 0.95)} ${f(r * 0.38)} 0 ${f(r * 0.72)} Z" fill="${c1}"/>`;
  for (let i = -2; i <= 2; i++) {
    g += `<path d="M0 ${f(r * 0.58)} Q${f(i * r * 0.22)} ${f(-r * 0.1)} ${f(i * r * 0.27)} ${f(-r * 0.72)}" fill="none" stroke="${c2}" stroke-width="${f(Math.max(1.4, r * 0.075))}" stroke-linecap="round" opacity="0.7"/>`;
  }
  g += `<path d="M${f(-r * 0.42)} ${f(r * 0.42)} Q0 ${f(r * 0.86)} ${f(r * 0.42)} ${f(r * 0.42)} Q0 ${f(r * 0.62)} ${f(-r * 0.42)} ${f(r * 0.42)} Z" fill="${c2}" opacity="0.8"/>`;
  g += `<ellipse cx="${f(-r * 0.3)}" cy="${f(-r * 0.3)}" rx="${f(r * 0.18)}" ry="${f(r * 0.28)}" fill="#fff" opacity="0.28" transform="rotate(-24 ${f(-r * 0.3)} ${f(-r * 0.3)})"/>`;
  g += `</g>`;
  return g;
}

/** Bubble with iridescent rim and highlight. */
function bubble(x: number, y: number, r: number, tint = "#bfeaff", op = 0.75): string {
  let g = `<g opacity="${f(op)}">`;
  g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${tint}" fill-opacity="0.18" stroke="${tint}" stroke-width="${f(Math.max(1.4, r * 0.09))}"/>`;
  g += `<path d="M${f(x - r * 0.62)} ${f(y - r * 0.32)} A${f(r * 0.72)} ${f(r * 0.72)} 0 0 1 ${f(x - r * 0.12)} ${f(y - r * 0.66)}" fill="none" stroke="#fff" stroke-width="${f(Math.max(1.6, r * 0.11))}" stroke-linecap="round" opacity="0.85"/>`;
  g += `<circle cx="${f(x + r * 0.4)}" cy="${f(y + r * 0.42)}" r="${f(Math.max(1.2, r * 0.1))}" fill="#fff" opacity="0.7"/>`;
  g += `<path d="M${f(x + r * 0.62)} ${f(y - r * 0.02)} A${f(r * 0.7)} ${f(r * 0.7)} 0 0 1 ${f(x + r * 0.28)} ${f(y + r * 0.62)}" fill="none" stroke="#ffd6f0" stroke-width="${f(Math.max(1.2, r * 0.08))}" stroke-linecap="round" opacity="0.6"/>`;
  g += `</g>`;
  return g;
}

/** Leaf-umbrella on a short stalk. */
function leafUmbrella(x: number, y: number, r: number, c1: string, c2: string, rot = 0): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  g += `<path d="M0 0 L0 ${f(r * 0.9)}" stroke="${c2}" stroke-width="${f(Math.max(2, r * 0.1))}" stroke-linecap="round"/>`;
  g += `<path d="M${f(-r)} 0 C${f(-r * 0.9)} ${f(-r * 0.72)} ${f(r * 0.9)} ${f(-r * 0.72)} ${f(r)} 0 Q${f(r * 0.5)} ${f(-r * 0.16)} 0 ${f(r * 0.06)} Q${f(-r * 0.5)} ${f(-r * 0.16)} ${f(-r)} 0 Z" fill="${c1}"/>`;
  g += `<path d="M${f(-r * 0.82)} ${f(-r * 0.08)} Q0 ${f(-r * 0.3)} ${f(r * 0.82)} ${f(-r * 0.08)}" fill="none" stroke="${c2}" stroke-width="${f(Math.max(1.5, r * 0.08))}" stroke-linecap="round" opacity="0.8"/>`;
  g += `<path d="M0 ${f(r * 0.04)} L0 ${f(-r * 0.5)} M0 ${f(-r * 0.2)} L${f(-r * 0.42)} ${f(-r * 0.46)} M0 ${f(-r * 0.2)} L${f(r * 0.42)} ${f(-r * 0.46)}" fill="none" stroke="${c2}" stroke-width="${f(Math.max(1.2, r * 0.06))}" stroke-linecap="round" opacity="0.65"/>`;
  g += `</g>`;
  return g;
}

/* ================================================================== */
/* 139 — The Dreaming Unicorn                                          */
/* ================================================================== */

export function card139(s: Scene): void {
  const sky = s.lin([
    [0, "#0b0a30"],
    [0.28, "#251654"],
    [0.55, "#53307f"],
    [0.78, "#a65799"],
    [1, "#ff9fb4"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(110, 230, 230, "#7d6bff", 0.34, 0.4), s.halo(500, 420, 240, "#ff8fb8", 0.28, 0.4), s.halo(448, 148, 175, "#ffe8b8", 0.6, 0.3));
  s.add(starfield(1391, 74, [0, 0, 600, 540], ["#fff7e8", "#ffd6ec", "#cfd8ff"], { sparkle: 0.2, sparkleR: 4.4, rMax: 1.9 }));
  // crescent-touched moon
  s.add(s.halo(448, 148, 135, "#fff2c8", 0.5, 0.3));
  s.add(`<circle cx="448" cy="148" r="64" fill="#fff5dc"/>`);
  s.add(`<circle cx="426" cy="128" r="15" fill="#ffe6b8" opacity="0.55"/><circle cx="470" cy="168" r="10" fill="#ffe6b8" opacity="0.5"/><circle cx="462" cy="122" r="6" fill="#ffe6b8" opacity="0.5"/><circle cx="432" cy="168" r="5" fill="#ffe6b8" opacity="0.45"/>`);
  s.add(`<g opacity="0.7">${cloud(420, 202, 170, "#d9c2f4", 0.45)}${cloud(510, 216, 140, "#f6d8ef", 0.4)}</g>`);
  // shooting star
  s.add(`<path d="M84 92 L162 64" stroke="${s.linAt([[0, "#fff8e0", 0.9], [1, "#ffd6ec", 0]], 84, 92, 162, 64)}" stroke-width="3" stroke-linecap="round"/>`, sparkle(84, 92, 8, "#fff8e6", 0.95), star5(162, 64, 5, "#ffe9a8", 0.9));
  // rainbow dream ribbon looping through the sky
  const rainbow = s.linAt(
    [
      [0, "#ff8fb0"],
      [0.2, "#ffb27a"],
      [0.4, "#ffe27a"],
      [0.6, "#9fe6b8"],
      [0.8, "#86c8ff"],
      [1, "#c4a8ff"],
    ],
    0,
    0,
    600,
    0,
  );
  const ribbon = smoothPath([[26, 236], [118, 300], [238, 318], [352, 372], [448, 430], [528, 378], [566, 286], [610, 244]], 0.7);
  s.add(`<g filter="${s.glow(8, 2)}" opacity="0.75">${strokePath(ribbon, rainbow, 26)}</g>`);
  s.add(strokePath(ribbon, rainbow, 22, 'opacity="0.9"'), strokePath(ribbon, "#fff", 3, 'opacity="0.32" stroke-dasharray="2 16"'));
  // distant dream meadow ridges
  const farMeadow = s.lin([[0, "#5b4aa6"], [1, "#2a2568"]]);
  s.add(ridge([[0, 604], [100, 578], [220, 598], [332, 572], [460, 600], [600, 576]], farMeadow, 820));
  s.add(pine(46, 606, 62, "#2a2464"), pine(84, 598, 46, "#2a2464"), pine(558, 602, 66, "#2a2464"), pine(520, 594, 44, "#2a2464"));
  const midMeadow = s.lin([[0, "#3a2f83"], [0.55, "#2a2c70"], [1, "#141940"]]);
  s.add(ridge([[0, 672], [110, 646], [240, 668], [360, 642], [480, 668], [600, 650]], midMeadow, 820));
  s.add(s.halo(470, 700, 130, "#ff9fc4", 0.25, 0.42));
  // moonlit pond in the meadow
  s.add(ellipse(462, 737, 112, 28, "#1a1e56"), ellipse(462, 737, 112, 28, "none", 'stroke="#b8a8ff" stroke-width="2.5" opacity="0.55"'));
  const pond = s.lin([[0, "#ffb7d0"], [0.45, "#b98cf2"], [1, "#4945b8"]]);
  s.add(ellipse(462, 735, 98, 22, pond, 'opacity="0.9"'));
  s.add(ellipse(448, 731, 42, 8, "#fff0d0", 'opacity="0.55"'), ellipse(486, 740, 26, 4, "#ffd2ec", 'opacity="0.5"'));
  s.add(ellipse(430, 724, 9, 5, "#7cd6b2", 'opacity="0.8"'), ellipse(500, 730, 8, 5, "#7cd6b2", 'opacity="0.8"'));
  // meadow wildflowers
  const flowers: Array<[number, number, number, number, string, string, number]> = [
    [62, 700, 40, 10, "#ffd1e8", "#ffe08a", -4],
    [112, 682, 30, 8, "#c9b8ff", "#ffe08a", 3],
    [206, 690, 34, 9, "#fff3cf", "#ffb3c8", 2],
    [252, 712, 44, 11, "#ff9fc4", "#ffe08a", -3],
    [322, 692, 32, 8, "#a8e6d8", "#fff3b0", 4],
    [556, 706, 42, 10, "#ffd1e8", "#ffcf6b", 3],
    [514, 684, 30, 8, "#fff3cf", "#ffb3c8", -3],
    [366, 722, 34, 9, "#c9b8ff", "#ffe08a", 2],
  ];
  for (const [fx, fy, fh, fr, fp, fc, fl] of flowers) {
    s.add(wildflower(fx, fy, fh, fr, fp, fc, "#3e3a86", 7, fl, fx % 20));
  }
  // sparkles in the grass
  s.add(scatter(1392, 26, [20, 668, 580, 782], ["#ffe9a8", "#ffd1ec", "#b8f0e0"], 1.5, 3, 0.45, 0.95));
  s.add(grassTuft(30, 764, 44, "#2c2d72"), grassTuft(580, 752, 42, "#2c2d72"), grassTuft(162, 776, 34, "#353684"), grassTuft(334, 786, 36, "#353684"));
  // --- cloud bed ---
  s.add(cloud(286, 478, 376, "#b9a4ea", 0.55), cloud(318, 470, 360, "#d4c2f6", 0.82));
  s.add(cloud(288, 458, 372, "#dccffa"), cloud(220, 446, 268, "#ece2ff", 0.95), cloud(374, 452, 300, "#e6daff"));
  s.add(s.halo(288, 392, 230, "#ffd6ec", 0.34, 0.4));
  // --- sleeping unicorn (curled, head left) ---
  const coat = s.lin([[0, "#ffffff"], [0.55, "#f8f0ff"], [1, "#cbb6f0"]], 0, 0, 0, 1);
  const coatSh = "#b8a2e4";
  let uni = `<g transform="translate(292 404) rotate(-3)">`;
  // tail curling around right side
  const tailCols = ["#ff9fc0", "#ffd27a", "#a8e6ff", "#c4a8ff"];
  const tailCurves = [
    "M112 8 C156 -8 180 -30 168 -56 C160 -72 140 -68 140 -52 C140 -42 152 -40 156 -48",
    "M112 16 C162 8 196 -18 190 -50 C186 -70 164 -76 156 -60",
    "M108 24 C168 26 206 -8 202 -44",
    "M112 2 C148 -20 160 -40 150 -58",
  ];
  tailCurves.forEach((d, i) => {
    uni += strokePath(d, tailCols[i], 15 - i * 2, 'opacity="0.95"');
  });
  uni += strokePath("M118 12 C156 -2 178 -24 172 -46", "#fff", 4, 'opacity="0.45"');
  // body
  uni += `<ellipse cx="26" cy="12" rx="112" ry="66" fill="${coat}"/>`;
  uni += `<ellipse cx="42" cy="42" rx="88" ry="30" fill="${coatSh}" opacity="0.45"/>`;
  uni += `<path d="M-64 38 C-20 66 74 60 116 24 C82 74 -28 82 -64 38 Z" fill="#e6d8fb" opacity="0.7"/>`;
  // folded wing
  uni += `<path d="M26 -34 C64 -66 118 -54 134 -18 C108 -22 64 -20 26 -34 Z" fill="#e9ddff"/>`;
  uni += `<path d="M40 -34 C72 -50 104 -44 122 -22 M48 -28 C74 -38 98 -34 112 -20" fill="none" stroke="#b9a2e8" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`;
  // tucked hind leg
  uni += `<ellipse cx="82" cy="44" rx="52" ry="26" fill="#f3eaff"/>`;
  uni += `<ellipse cx="122" cy="52" rx="18" ry="13" fill="#d9c4f0"/><path d="M112 48 L124 58" stroke="#b49ada" stroke-width="2" opacity="0.6"/>`;
  // front paws tucked under chin
  uni += `<ellipse cx="-66" cy="44" rx="46" ry="22" fill="#fbf6ff"/>`;
  uni += `<ellipse cx="-98" cy="58" rx="17" ry="12" fill="#dcc8f2"/>`;
  // neck and head resting
  uni += `<path d="M-58 -24 C-58 -62 -96 -74 -126 -52 C-152 -32 -148 8 -114 20 C-84 30 -58 10 -58 -24 Z" fill="${coat}"/>`;
  // muzzle
  uni += `<ellipse cx="-136" cy="2" rx="30" ry="23" fill="#fbe8f4"/>`;
  uni += `<ellipse cx="-150" cy="-2" rx="4.5" ry="3.2" fill="#d89ab8" opacity="0.8"/>`;
  uni += sleepEye(-112, -18, 13, "#3a2848", 3.6);
  uni += strokePath("M-136 -50 Q-128 -62 -120 -48", "#3a2848", 2.6, 'opacity="0.6"');
  uni += blush(-118, 6, 12, "#ff9fb8", 0.65);
  uni += `<path d="M-152 12 Q-142 20 -130 14" fill="none" stroke="#7a4a68" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>`;
  // ear
  uni += `<path d="M-78 -54 C-84 -92 -68 -102 -58 -70 C-54 -58 -62 -46 -78 -54 Z" fill="#fbf6ff"/>`;
  uni += `<path d="M-74 -58 C-78 -82 -68 -88 -64 -68 Z" fill="#ffb3cc"/>`;
  // golden spiral horn
  const hornG = s.lin([[0, "#fff3b0"], [0.5, "#ffd166"], [1, "#e0953a"]], 0, 0, 1, 1);
  uni += `<path d="M-106 -44 L-152 -124 L-92 -58 Z" fill="${hornG}"/>`;
  uni += `<path d="M-112 -62 Q-104 -66 -98 -60 M-122 -80 Q-113 -84 -106 -77 M-132 -98 Q-124 -102 -117 -95" fill="none" stroke="#fff6d0" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>`;
  uni += sparkle(-154, -128, 8, "#fff3b0", 0.95);
  // rainbow mane cascading back
  const maneCurves: Array<[string, string, number]> = [
    ["M-72 -54 C-42 -82 9 -68 30 -40", "#ff9fc0", 17],
    ["M-66 -42 C-30 -60 16 -48 46 -24", "#ffd27a", 15],
    ["M-58 -32 C-24 -44 24 -36 66 -14", "#a8e6ff", 14],
    ["M-72 -64 C-32 -98 22 -82 52 -52", "#c4a8ff", 13],
    ["M-50 -22 C-18 -26 30 -22 76 -6", "#ffb38a", 11],
  ];
  for (const [d, c, w] of maneCurves) {
    uni += strokePath(d, c, w);
  }
  for (const [d, c, w] of maneCurves) {
    uni += strokePath(d, "#fff", Math.max(2, w * 0.16), 'opacity="0.38"');
  }
  uni += `</g>`;
  s.add(uni);
  // cloud puffs tucking the unicorn in, layered in front
  s.add(cloud(296, 548, 332, "#c4b0ec", 0.55));
  s.add(cloud(206, 544, 240, "#ffffff"), cloud(394, 546, 254, "#fdf8ff"), cloud(300, 552, 276, "#f6efff"));
  s.add(`<path d="M176 518 C220 504 300 510 366 522" fill="none" stroke="#d8c4f2" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`);
  // floating dream bubbles and star charms
  for (const [bx, by, br, bc] of [
    [96, 356, 26, "#ffd6ec"],
    [486, 344, 22, "#d6e6ff"],
    [516, 468, 18, "#ffe9b8"],
    [134, 498, 17, "#d6f4e8"],
  ] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="${bc}" opacity="0.2" stroke="${bc}" stroke-width="2.2"/>`, `<circle cx="${bx - br * 0.3}" cy="${by - br * 0.32}" r="${br * 0.2}" fill="#fff" opacity="0.8"/>`, sparkle(bx, by, br * 0.52, "#fff8e0", 0.95), s.halo(bx, by, br * 1.7, bc, 0.42, 0.4));
  }
  s.add(dust(1393, 30, [60, 340], [540, 520], 60, ["#ffe9a8", "#ffd1ec", "#d6e6ff"], { rMax: 2.8, sparkle: 0.35, oMin: 0.4, oMax: 0.95 }));
  // little star wakes near the cloud
  s.add(star5(170, 540, 6, "#ffe08a", 0.95), star5(420, 548, 7, "#ffd1ec", 0.95), sparkle(90, 560, 6, "#fff6dc", 0.9), sparkle(540, 590, 6, "#fff6dc", 0.9));
  // foreground flowers
  s.add(wildflower(38, 792, 58, 14, "#ffd1e8", "#ffe08a", "#232c62", 7, -5), wildflower(572, 790, 62, 14, "#c9b8ff", "#ffe08a", "#232c62", 7, 5));
  s.add(grassTuft(82, 796, 52, "#1a2150"), grassTuft(500, 798, 50, "#1a2150"));
  s.add(s.halo(240, 600, 90, "#ffb8d8", 0.3, 0.4), s.halo(470, 620, 80, "#ffe08a", 0.25, 0.4));
  s.vignette(0.38, "#070622");
}

/* ================================================================== */
/* 140 — The Dragon Who Knitted                                        */
/* ================================================================== */

export function card140(s: Scene): void {
  // cozy attic room
  const wall = s.lin([[0, "#24163e"], [0.4, "#4a2558"], [0.72, "#7d3e58"], [1, "#b06a50"]]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // ceiling beams
  s.add(`<path d="M0 0 L600 0 L600 64 L0 96 Z" fill="#2b1830"/>`, `<path d="M0 96 L600 64 L600 82 L0 118 Z" fill="#3c2340" opacity="0.8"/>`, `<rect x="120" y="0" width="20" height="92" fill="#221226" transform="rotate(-2 130 40)"/>`, `<rect x="452" y="0" width="18" height="80" fill="#221226"/>`);
  // arched window at upper left with twilight sky and moon
  s.add(`<g transform="translate(46 116)">` + `<path d="M0 220 L0 70 Q60 -24 120 70 L120 220 Z" fill="#2c1836"/>` + `<path d="M10 212 L10 72 Q60 -8 110 72 L110 212 Z" fill="${s.lin([[0, "#1a1b5e"], [0.55, "#5b3a9a"], [1, "#e58aa8"]])}"/>` + `<circle cx="78" cy="64" r="19" fill="#fff3c8"/>` + `<circle cx="72" cy="58" r="5" fill="#ffe4a8" opacity="0.6"/>` + starfield(1401, 16, [14, 20, 108, 120], ["#fff6d8", "#ffd6ec"], { sparkle: 0.3, sparkleR: 3 }) + ridge([[10, 180], [38, 162], [66, 178], [92, 160], [110, 174]], "#3a2a72", 212) + `<path d="M60 12 L60 212 M10 108 L110 108" stroke="#2c1836" stroke-width="7"/>` + `<path d="M12 212 L12 72 Q60 -6 108 72 L108 212" fill="none" stroke="#6b3a5c" stroke-width="8"/>` + `</g>`);
  // window sill + tiny potted plant
  s.add(`<rect x="30" y="328" width="150" height="14" rx="5" fill="#7b4658"/>`, `<rect x="38" y="342" width="134" height="8" rx="4" fill="#4a2a44" opacity="0.6"/>`);
  s.add(`<g transform="translate(138 306)"><path d="M-14 22 L14 22 L10 2 L-10 2 Z" fill="#c56a58"/><rect x="-14" y="0" width="28" height="8" rx="3" fill="#e08a70"/>${leaf(0, 2, 26, -110, "#4fa07a", "#9fe0b8")}${leaf(0, 2, 24, -60, "#63b88a", "#b8f0c8")}${leaf(0, 2, 22, -150, "#3f8a6a", "#9fe0b8")}</g>`);
  // shelf on right wall with yarn balls and books
  s.add(`<rect x="380" y="198" width="188" height="12" rx="4" fill="#6b3a4a"/>`, `<rect x="392" y="210" width="10" height="18" fill="#4a2638"/><rect x="540" y="210" width="10" height="18" fill="#4a2638"/>`);
  const yarnBall = (x: number, y: number, r: number, c: string, hi: string, line: string): string =>
    `<g><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/><path d="M${f(x - r * 0.8)} ${f(y - r * 0.2)} Q${f(x)} ${f(y - r * 0.9)} ${f(x + r * 0.82)} ${f(y - r * 0.1)} M${f(x - r * 0.7)} ${f(y + r * 0.5)} Q${f(x - r * 0.05)} ${f(y - r * 0.15)} ${f(x + r * 0.8)} ${f(y + r * 0.2)} M${f(x - r * 0.3)} ${f(y + r * 0.85)} Q${f(x + r * 0.3)} ${f(y + r * 0.1)} ${f(x + r * 0.1)} ${f(y - r * 0.86)}" fill="none" stroke="${line}" stroke-width="${f(Math.max(1.6, r * 0.1))}" stroke-linecap="round" opacity="0.7"/><ellipse cx="${f(x - r * 0.34)}" cy="${f(y - r * 0.36)}" rx="${f(r * 0.26)}" ry="${f(r * 0.16)}" fill="${hi}" opacity="0.7"/></g>`;
  s.add(yarnBall(418, 184, 18, "#ff8fa3", "#ffd6e0", "#c75a78"), yarnBall(456, 186, 15, "#ffd166", "#fff3b0", "#c9943a"), yarnBall(490, 184, 17, "#7ad7c8", "#d6faf2", "#3f9a8e"), yarnBall(526, 186, 15, "#b388ff", "#e6d8ff", "#7e5ac2"));
  s.add(`<rect x="394" y="160" width="12" height="38" rx="2" fill="#e07a68"/><rect x="408" y="150" width="14" height="48" rx="2" fill="#6a9ad8"/><rect x="544" y="166" width="16" height="32" rx="2" fill="#f2b84a"/>`);
  // warm lantern glow top center-right
  s.add(s.halo(360, 110, 230, "#ffd27a", 0.5, 0.35));
  s.add(`<path d="M340 0 L340 56 M380 0 L380 56" stroke="#3a2238" stroke-width="2.4"/>`, `<path d="M334 56 Q360 40 386 56 L390 88 Q360 102 330 88 Z" fill="#ffcf6b"/>`, `<path d="M336 60 Q360 46 384 60" fill="none" stroke="#fff3c4" stroke-width="4" opacity="0.8"/>`, `<rect x="330" y="84" width="60" height="7" rx="3" fill="#8a5a3e"/>`, `<rect x="344" y="46" width="32" height="8" rx="3" fill="#8a5a3e"/>`);
  // wooden floor
  const floor = s.lin([[0, "#6d3c42"], [0.4, "#8f5248"], [1, "#3a1e2c"]]);
  s.add(`<rect x="0" y="622" width="600" height="180" fill="${floor}"/>`);
  for (let i = 0; i < 5; i++) {
    s.add(`<path d="M0 ${f(646 + i * 36)} L600 ${f(628 + i * 38)}" stroke="#3d2030" stroke-width="3" opacity="0.55"/>`);
    s.add(`<path d="M${f(60 + i * 118)} ${f(640 + i * 37)} L${f(150 + i * 118)} ${f(638 + i * 37)}" stroke="#3d2030" stroke-width="2" opacity="0.3"/>`);
  }
  // round braided rug
  s.add(ellipse(304, 714, 256, 68, "#4a2742", 'opacity="0.55"'));
  s.add(ellipse(300, 704, 248, 66, "#b8586a"));
  s.add(ellipse(300, 704, 214, 54, "#f0a868"));
  s.add(ellipse(300, 704, 176, 42, "#8a4a7a"));
  s.add(ellipse(300, 704, 132, 30, "#ffd166"));
  s.add(`<ellipse cx="300" cy="704" rx="200" ry="50" fill="none" stroke="#ffe1a8" stroke-width="3" stroke-dasharray="10 12" opacity="0.55"/>`);
  // armchair / cushion behind the dragon
  s.add(`<g transform="translate(266 500)">` + `<rect x="-132" y="-100" width="264" height="180" rx="60" fill="#5b2e6e"/>` + `<rect x="-114" y="-84" width="228" height="150" rx="48" fill="#7a3d88"/>` + `<path d="M-108 -60 C-50 -92 60 -92 110 -58" fill="none" stroke="#b47ac4" stroke-width="8" stroke-linecap="round" opacity="0.55"/>` + `<circle cx="-96" cy="-74" r="8" fill="#ffd166"/><circle cx="96" cy="-74" r="8" fill="#ffd166"/>` + `</g>`);
  // --- DRAGON ---
  s.add(s.halo(252, 470, 220, "#ffb46a", 0.36, 0.4));
  const bodyG = s.lin([[0, "#ffb07a"], [0.45, "#f47a5c"], [1, "#c94a5a"]], 0, 0, 0, 1);
  const bellyG = s.lin([[0, "#fff0c8"], [1, "#ffcf9a"]], 0, 0, 0, 1);
  let dr = `<g transform="translate(248 512)">`;
  // tail curling out to the right behind body
  dr += `<path d="M86 58 C162 68 214 28 236 -24 C248 -54 276 -64 292 -42 C274 -46 256 -30 250 -8 C234 48 172 96 88 92 Z" fill="#d9555c"/>`;
  dr += `<path d="M214 14 C234 -14 258 -30 282 -26 C266 -16 254 0 246 22 Z" fill="#ff9f6a" opacity="0.8"/>`;
  // little spine plates along tail
  for (let i = 0; i < 5; i++) {
    const tx = 120 + i * 28;
    const ty = 74 - i * 16;
    dr += `<path d="M${tx} ${ty} L${tx + 12} ${ty - 18} L${tx + 20} ${ty - 4} Z" fill="#ffd166"/>`;
  }
  // dragon wings
  dr += `<path d="M-84 -70 C-140 -146 -168 -130 -160 -78 C-150 -86 -134 -76 -126 -52 C-112 -72 -94 -62 -84 -70 Z" fill="#8a5bc4"/>`;
  dr += `<path d="M-110 -96 C-140 -126 -158 -112 -150 -84" fill="none" stroke="#c9a8f0" stroke-width="4" opacity="0.7"/>`;
  dr += `<path d="M86 -76 C140 -140 170 -118 158 -68 C146 -78 132 -64 124 -44 C108 -62 94 -54 86 -76 Z" fill="#8a5bc4"/>`;
  dr += `<path d="M108 -98 C138 -118 154 -102 146 -78" fill="none" stroke="#c9a8f0" stroke-width="4" opacity="0.7"/>`;
  // round body
  dr += `<ellipse cx="0" cy="14" rx="118" ry="134" fill="${bodyG}"/>`;
  // belly patch with scale lines
  dr += `<ellipse cx="-4" cy="42" rx="80" ry="94" fill="${bellyG}"/>`;
  for (let i = 0; i < 4; i++) {
    dr += `<path d="M-68 ${f(-8 + i * 34)} Q-4 ${f(14 + i * 34)} 60 ${f(-8 + i * 34)}" fill="none" stroke="#e8a878" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>`;
  }
  // feet sticking out at bottom
  dr += `<ellipse cx="-58" cy="144" rx="42" ry="22" fill="#d9555c"/><ellipse cx="56" cy="144" rx="42" ry="22" fill="#d9555c"/>`;
  for (let i = -1; i <= 1; i++) {
    dr += `<ellipse cx="${-58 + i * 23}" cy="156" rx="8" ry="11" fill="#ffe6b8"/><ellipse cx="${56 + i * 23}" cy="156" rx="8" ry="11" fill="#ffe6b8"/>`;
  }
  // glasses & face
  dr += `<circle cx="-66" cy="-114" r="20" fill="none" stroke="#ffd166" stroke-width="5"/><circle cx="-18" cy="-114" r="20" fill="none" stroke="#ffd166" stroke-width="5"/><path d="M-46 -114 L-38 -114" stroke="#ffd166" stroke-width="5"/>`;
  // snout
  dr += `<ellipse cx="-38" cy="-76" rx="62" ry="44" fill="#ffb07a"/>`;
  dr += `<ellipse cx="-38" cy="-62" rx="50" ry="30" fill="#ffd6a8"/>`;
  dr += `<ellipse cx="-56" cy="-84" rx="5.5" ry="7" fill="#b85a4a"/><ellipse cx="-18" cy="-84" rx="5.5" ry="7" fill="#b85a4a"/>`;
  dr += smile(-38, -62, 28, "#8a3a3a", 4, 0.9);
  dr += `<path d="M-52 -46 Q-38 -36 -22 -46 Q-38 -40 -52 -46 Z" fill="#fff3e0" opacity="0.85"/>`;
  dr += eye(-70, -116, 11, "#3e2a4a");
  dr += eye(-18, -116, 11, "#3e2a4a");
  dr += blush(-90, -88, 14, "#ff6f7a", 0.55);
  dr += blush(6, -88, 14, "#ff6f7a", 0.55);
  // horns & ear frills
  dr += `<path d="M-82 -142 C-98 -174 -86 -192 -70 -168 C-64 -158 -68 -146 -82 -142 Z" fill="#ffd166"/>`;
  dr += `<path d="M8 -142 C24 -176 14 -194 -2 -168 C-8 -158 -4 -146 8 -142 Z" fill="#ffd166"/>`;
  dr += `<path d="M-92 -128 Q-116 -136 -106 -110 Q-92 -116 -84 -108 Z" fill="#ff8f7a"/>`;
  dr += `<path d="M20 -128 Q46 -136 36 -110 Q22 -116 14 -108 Z" fill="#ff8f7a"/>`;
  // head top scales / ridges
  dr += `<path d="M-64 -154 Q-38 -168 -12 -152" fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`;
  // ARMS holding knitting needles
  dr += `<path d="M-98 4 C-130 20 -132 58 -102 74 C-84 84 -68 72 -70 56" fill="none" stroke="${bodyG}" stroke-width="30" stroke-linecap="round"/>`;
  dr += `<path d="M92 -6 C126 4 138 34 116 52 C100 64 80 56 78 42" fill="none" stroke="${bodyG}" stroke-width="30" stroke-linecap="round"/>`;
  // hands
  dr += `<ellipse cx="-78" cy="54" rx="19" ry="16" fill="#ffcf9a"/><ellipse cx="86" cy="42" rx="19" ry="16" fill="#ffcf9a"/>`;
  // knitting needles crossing in front
  dr += `<line x1="-122" y1="8" x2="22" y2="102" stroke="#fff1d6" stroke-width="7" stroke-linecap="round"/><line x1="-122" y1="8" x2="22" y2="102" stroke="#c8a888" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`;
  dr += `<line x1="128" y1="-8" x2="-28" y2="96" stroke="#fff1d6" stroke-width="7" stroke-linecap="round"/><line x1="128" y1="-8" x2="-28" y2="96" stroke="#c8a888" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`;
  dr += `<circle cx="-124" cy="6" r="9" fill="#ffd166"/><circle cx="130" cy="-10" r="9" fill="#ffd166"/>`;
  // knitted fabric starting at needles, with rainbow stripes
  const scarfCols = ["#ff8fa3", "#ffd166", "#7ad7c8", "#b388ff", "#ff9f6a"];
  dr += `<g transform="rotate(2)">`;
  dr += `<path d="M-34 74 Q-58 110 -42 148 Q-10 162 26 148 Q40 130 24 112 L28 84 Z" fill="#ff8fa3"/>`;
  for (let i = 1; i < 5; i++) {
    dr += `<path d="M${-54 + i * 4} ${f(96 + i * 14)} Q${-12 + i * 2} ${f(110 + i * 14)} ${34 - i * 2} ${f(96 + i * 14)}" fill="none" stroke="${scarfCols[i]}" stroke-width="14" stroke-linecap="round"/>`;
  }
  dr += `<path d="M-50 96 Q-10 100 26 96 M-48 112 Q-8 116 30 112 M-46 128 Q-6 132 26 128" fill="none" stroke="#fff" stroke-width="2.4" opacity="0.45" stroke-dasharray="4 7"/>`;
  dr += `</g>`;
  dr += `</g>`;
  s.add(dr);
  // long striped scarf flowing off dragon's lap across the rug to the kitten
  const scarfPath = "M214 674 C178 706 146 662 108 690 C72 716 62 742 96 752 C140 764 170 706 220 730 C266 752 310 744 350 724 C396 702 424 720 458 734";
  s.add(`<g filter="${s.glow(4, 1)}" opacity="0.25">${strokePath(scarfPath, "#ffb46a", 28)}</g>`);
  // clean rainbow stripes via offset dashes along the ribbon
  s.add(strokePath(scarfPath, "#ffd166", 28));
  s.add(strokePath(scarfPath, "#ff8fa3", 28, 'stroke-dasharray="19 61" stroke-dashoffset="0"'));
  s.add(strokePath(scarfPath, "#7ad7c8", 28, 'stroke-dasharray="19 61" stroke-dashoffset="-20"'));
  s.add(strokePath(scarfPath, "#b388ff", 28, 'stroke-dasharray="19 61" stroke-dashoffset="-40"'));
  s.add(strokePath(scarfPath, "#ff9f6a", 28, 'stroke-dasharray="19 61" stroke-dashoffset="-60"'));
  s.add(strokePath(scarfPath, "#fff", 3, 'opacity="0.32" stroke-dasharray="2 12"'));
  // tassels on scarf end
  for (let i = 0; i < 5; i++) {
    s.add(`<path d="M${450 + i * 3} ${730 + i * 2} L${458 + i * 5} ${748 + i * 2}" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>`);
  }
  // --- YARN BALLS ---
  s.add(s.halo(486, 704, 90, "#ffb8c8", 0.38, 0.42));
  s.add(yarnBall(482, 706, 44, "#ff8fa3", "#ffd6e0", "#c75a78"));
  s.add(yarnBall(536, 742, 26, "#ffd166", "#fff6c8", "#c9943a"));
  s.add(yarnBall(64, 748, 32, "#7ad7c8", "#dcfaf4", "#3f9a8e"));
  s.add(yarnBall(118, 712, 22, "#b388ff", "#e9dcff", "#7e5ac2"));
  // loose yarn strands
  s.add(strokePath("M452 690 C420 662 398 688 378 702 C348 720 326 706 300 690", "#ff8fa3", 5), strokePath("M452 690 C420 662 398 688 378 702 C348 720 326 706 300 690", "#ffd6e0", 2, 'opacity="0.6"'));
  s.add(strokePath("M520 728 C496 690 470 676 452 690", "#ffd166", 4), strokePath("M88 724 C98 692 132 690 146 704", "#7ad7c8", 4));
  // --- KITTEN tangled in yarn ---
  let kit = `<g transform="translate(452 648)">`;
  // tail
  kit += `<path d="M30 18 C62 22 78 -2 74 -26 C72 -38 58 -38 58 -26 C58 -16 68 -16 68 -24" fill="none" stroke="#ffd9a8" stroke-width="12" stroke-linecap="round"/>`;
  kit += `<path d="M74 -26 C72 -38 58 -38 58 -26" fill="none" stroke="#f0a858" stroke-width="6" stroke-linecap="round"/>`;
  // body pouncing
  kit += `<ellipse cx="6" cy="22" rx="38" ry="30" fill="#fff0d8"/>`;
  kit += `<path d="M-10 4 C-4 -12 20 -12 28 4 C18 12 -2 12 -10 4 Z" fill="#f0b878"/>`;
  kit += `<path d="M-4 44 Q-20 58 -4 58 M18 44 Q34 58 18 58" fill="none" stroke="#f0b878" stroke-width="9" stroke-linecap="round"/>`;
  // head
  kit += `<circle cx="-24" cy="-16" r="30" fill="#ffe4bc"/>`;
  kit += `<path d="M-44 -38 L-48 -66 L-26 -48 Z" fill="#ffd9a8"/><path d="M-40 -42 L-42 -58 L-30 -48 Z" fill="#ffb3c0"/>`;
  kit += `<path d="M-8 -40 L2 -64 L10 -38 Z" fill="#ffd9a8"/><path d="M-5 -42 L1 -56 L5 -40 Z" fill="#ffb3c0"/>`;
  kit += eye(-36, -18, 7.5, "#3a2a4a") + eye(-14, -18, 7.5, "#3a2a4a");
  kit += `<path d="M-29 -6 L-24 -2 L-19 -6 Q-24 0 -29 -6 Z" fill="#e88898"/>`;
  kit += `<path d="M-31 2 Q-24 8 -17 2" fill="none" stroke="#7a4a4a" stroke-width="2.4" stroke-linecap="round"/>`;
  kit += `<path d="M-44 -4 L-66 -8 M-44 2 L-64 4 M-4 -4 L16 -8 M-4 2 L14 4" stroke="#fff6e8" stroke-width="2" stroke-linecap="round" opacity="0.8"/>`;
  kit += blush(-42, -6, 6, "#ff9fb0", 0.6) + blush(-8, -6, 6, "#ff9fb0", 0.6);
  // paws raised, tangled in yarn
  kit += `<ellipse cx="-14" cy="6" rx="10" ry="14" fill="#ffe4bc" transform="rotate(-28 -14 6)"/><ellipse cx="22" cy="0" rx="10" ry="14" fill="#ffe4bc" transform="rotate(24 22 0)"/>`;
  // yarn loop around kitten
  kit += `<path d="M-38 18 C-20 46 30 38 46 8 C58 -16 34 -34 20 -20" fill="none" stroke="#ff8fa3" stroke-width="5" stroke-linecap="round"/>`;
  kit += `<path d="M-26 -28 C-4 -46 28 -28 36 0" fill="none" stroke="#ffd166" stroke-width="4.5" stroke-linecap="round"/>`;
  kit += `</g>`;
  s.add(kit);
  // small knitting basket right edge
  s.add(`<g transform="translate(556 690)"><path d="M-34 0 L34 0 L26 36 L-26 36 Z" fill="#c58a52"/><path d="M-32 8 L32 8 M-28 20 L28 20" stroke="#8a5a34" stroke-width="3" opacity="0.6"/><path d="M-30 0 Q0 -42 30 0" fill="none" stroke="#a86a3e" stroke-width="6"/><ellipse cx="-8" cy="-6" rx="15" ry="12" fill="#b388ff"/><ellipse cx="12" cy="-10" rx="13" ry="11" fill="#ff8fa3"/></g>`);
  // floating sparkles & button-like motes
  s.add(dust(1402, 28, [120, 180], [500, 560], 110, ["#ffe6a8", "#ffd1e0", "#c9e6ff"], { rMax: 2.8, sparkle: 0.34, oMin: 0.35, oMax: 0.9 }));
  s.add(sparkle(316, 300, 8, "#fff1c4", 0.9), sparkle(478, 342, 6, "#ffd6e0", 0.85), sparkle(126, 382, 6, "#fff1c4", 0.8));
  // warm foreground glow & vignette
  s.add(s.halo(300, 760, 260, "#ffb86b", 0.18, 0.5));
  s.vignette(0.36, "#14081c");
}

/* ================================================================== */
/* 141 — The Jackalope's Orchard                                       */
/* ================================================================== */

export function card141(s: Scene): void {
  const sky = s.lin([
    [0, "#2f1b5c"],
    [0.28, "#6c2f7d"],
    [0.55, "#c24f7e"],
    [0.78, "#f58a6c"],
    [1, "#ffd27a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(206, 448, 250, "#ffd88a", 0.62, 0.3), s.halo(430, 280, 220, "#ff8f9c", 0.28, 0.4));
  // setting sun
  s.add(`<circle cx="206" cy="452" r="82" fill="${s.radAt([[0, "#fff6cc"], [0.55, "#ffd27a"], [1, "#ff9e6a"]], 206, 452, 86)}" filter="${s.glow(8, 2)}"/>`);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    s.add(`<path d="M${f(206 + Math.cos(a) * 102)} ${f(452 + Math.sin(a) * 102)} L${f(206 + Math.cos(a) * 128)} ${f(452 + Math.sin(a) * 128)}" stroke="#ffe3a0" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`);
  }
  s.add(starfield(1411, 26, [0, 0, 600, 250], ["#fff4dc", "#ffe0b0"], { sparkle: 0.25, sparkleR: 4, rMax: 1.6, oMin: 0.3, oMax: 0.8 }));
  s.add(`<g opacity="0.65">${cloud(96, 170, 160, "#ffb0a0", 0.5)}${cloud(468, 136, 190, "#ffc8a0", 0.45)}${cloud(330, 232, 150, "#ffe0b0", 0.4)}</g>`, gull(80, 268, 0.7, "#ffe8c8", 0.75, 2.6), gull(122, 246, 0.5, "#ffe8c8", 0.7, 2.6), gull(486, 204, 0.55, "#ffe8c8", 0.65, 2.6));
  // distant hills
  s.add(ridge([[0, 506], [100, 474], [220, 498], [340, 466], [470, 494], [600, 470]], s.lin([[0, "#8d3f7e"], [1, "#5a2a6c"]]), 820, { opacity: 0.9 }));
  s.add(ridge([[0, 552], [120, 520], [250, 546], [380, 512], [510, 540], [600, 522]], s.lin([[0, "#6f326e"], [1, "#3e1e56"]]), 820));
  // orchard ground
  s.add(ridge([[0, 624], [130, 588], [270, 608], [400, 582], [530, 606], [600, 592]], s.lin([[0, "#8f4a5e"], [0.5, "#5e2c56"], [1, "#2c1840"]]), 820));
  // winding golden path
  s.add(`<path d="M236 592 C206 622 300 640 272 672 C246 704 164 724 138 800 L430 800 C360 744 342 706 354 676 C368 640 268 620 240 592 Z" fill="${s.linAt([[0, "#ffd88a", 0.85], [0.5, "#e89a72", 0.75], [1, "#9c4e68", 0.6]], 250, 590, 300, 800)}"/>`);
  s.add(`<path d="M254 612 C240 638 310 650 288 682 C270 708 216 734 198 786" fill="none" stroke="#fff0c8" stroke-width="5" stroke-linecap="round" opacity="0.35" stroke-dasharray="2 14"/>`);
  // background orchard trees
  const tree = (x: number, y: number, h: number, r: number, cp: string, hi: string, trunk: string, fruit: string): string =>
    `<g>` +
    `<path d="M${f(x - r * 0.14)} ${f(y + 6)} Q${f(x - r * 0.05)} ${f(y - h * 0.5)} ${f(x - r * 0.16)} ${f(y - h * 0.86)} L${f(x - r * 0.02)} ${f(y - h)} L${f(x + r * 0.1)} ${f(y - h * 0.88)} Q${f(x + r * 0.1)} ${f(y - h * 0.5)} ${f(x + r * 0.2)} ${f(y + 6)} Z" fill="${trunk}"/>` +
    `<path d="M${f(x)} ${f(y - h * 0.58)} Q${f(x - r * 0.42)} ${f(y - h * 0.72)} ${f(x - r * 0.5)} ${f(y - h * 0.84)}" fill="none" stroke="${trunk}" stroke-width="${f(Math.max(5, r * 0.12))}" stroke-linecap="round"/>` +
    `<path d="M${f(x + r * 0.04)} ${f(y - h * 0.62)} Q${f(x + r * 0.42)} ${f(y - h * 0.76)} ${f(x + r * 0.5)} ${f(y - h * 0.9)}" fill="none" stroke="${trunk}" stroke-width="${f(Math.max(5, r * 0.11))}" stroke-linecap="round"/>` +
    `<circle cx="${f(x - r * 0.56)}" cy="${f(y - h * 0.88)}" r="${f(r * 0.62)}" fill="${cp}"/><circle cx="${f(x + r * 0.54)}" cy="${f(y - h * 0.92)}" r="${f(r * 0.6)}" fill="${cp}"/><circle cx="${f(x - r * 0.16)}" cy="${f(y - h * 1.12)}" r="${f(r * 0.66)}" fill="${cp}"/><circle cx="${f(x + r * 0.2)}" cy="${f(y - h * 1.08)}" r="${f(r * 0.58)}" fill="${cp}"/><circle cx="${f(x)}" cy="${f(y - h * 0.9)}" r="${f(r * 0.78)}" fill="${cp}"/>` +
    `<circle cx="${f(x - r * 0.3)}" cy="${f(y - h * 1.16)}" r="${f(r * 0.36)}" fill="${hi}" opacity="0.6"/><circle cx="${f(x - r * 0.5)}" cy="${f(y - h * 0.9)}" r="${f(r * 0.22)}" fill="${hi}" opacity="0.5"/>` +
    [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const a = i * 1.7 + x * 0.03;
      const rr = r * (0.3 + (i % 3) * 0.18);
      return `<circle cx="${f(x + Math.cos(a) * rr)}" cy="${f(y - h * 0.95 + Math.sin(a) * rr * 0.8)}" r="${f(Math.max(3, r * 0.075))}" fill="${fruit}"/><circle cx="${f(x + Math.cos(a) * rr - r * 0.02)}" cy="${f(y - h * 0.95 + Math.sin(a) * rr * 0.8 - r * 0.025)}" r="${f(Math.max(1.2, r * 0.027))}" fill="#fff" opacity="0.6"/>`;
    }).join("") +
    `</g>`;
  s.add(
    tree(72, 566, 150, 42, "#7c336e", "#d06a8a", "#3a1e42", "#e84a5a"),
    tree(532, 574, 156, 44, "#85386e", "#d67a8c", "#3a1e42", "#e84a5a"),
    tree(160, 552, 110, 32, "#9c406a", "#f09a7a", "#47234a", "#f25a4a"),
    tree(448, 548, 120, 34, "#a0456e", "#f4a07a", "#47234a", "#f25a4a"),
  );
  s.add(s.halo(300, 610, 220, "#ffd6a0", 0.28, 0.45));
  // orchard lanterns hanging between trees
  const lanternPts: Array<[number, number, string]> = [[116, 338, "#ffcf6b"], [188, 360, "#ff9fb8"], [414, 354, "#ffcf6b"], [484, 332, "#ff9fb8"]];
  s.add(`<path d="M64 314 Q150 376 238 330 M362 330 Q450 380 544 312" fill="none" stroke="#4a2550" stroke-width="2.5" opacity="0.8"/>`);
  for (const [lx, ly, lc] of lanternPts) {
    s.add(s.halo(lx, ly, 36, lc, 0.6, 0.35), `<line x1="${lx}" y1="${ly - 20}" x2="${lx}" y2="${ly - 8}" stroke="#4a2550" stroke-width="2.4"/>`, `<ellipse cx="${lx}" cy="${ly}" rx="10" ry="13" fill="${lc}"/>`, `<rect x="${lx - 6}" y="${ly - 15}" width="12" height="4" rx="2" fill="#6b3a4a"/><rect x="${lx - 6}" y="${ly + 11}" width="12" height="4" rx="2" fill="#6b3a4a"/>`);
  }
  // falling autumn leaves
  const rand = rng(1412);
  for (let i = 0; i < 16; i++) {
    const lx = 30 + rand() * 540;
    const ly = 220 + rand() * 380;
    const lc = ["#ffb347", "#ff7f6a", "#ffd166", "#e85a6a"][i % 4];
    s.add(`<ellipse cx="${f(lx)}" cy="${f(ly)}" rx="${f(4 + rand() * 4)}" ry="${f(2 + rand() * 2.4)}" fill="${lc}" opacity="${f(0.55 + rand() * 0.35)}" transform="rotate(${f(rand() * 180)} ${f(lx)} ${f(ly)})"/>`);
  }
  // --- JACKALOPE ---
  s.add(ellipse(330, 744, 116, 22, "#231038", 'opacity="0.55"'));
  s.add(s.halo(322, 590, 180, "#ffe0a8", 0.36, 0.42));
  let jk = `<g transform="translate(326 722)">`;
  // fluffy tail
  jk += `<circle cx="82" cy="-86" r="26" fill="#fff2dc"/><circle cx="96" cy="-100" r="18" fill="#ffe0b8"/><circle cx="72" cy="-72" r="16" fill="#fff8ec"/>`;
  // hind legs / feet
  jk += `<ellipse cx="36" cy="-4" rx="34" ry="15" fill="#b87648"/><ellipse cx="34" cy="-12" rx="42" ry="26" fill="#d9995f"/>`;
  jk += `<ellipse cx="-34" cy="-2" rx="34" ry="15" fill="#a86a40"/><ellipse cx="-36" cy="-10" rx="40" ry="24" fill="#cc8a56"/>`;
  // body pear standing
  const fur = s.lin([[0, "#eeb47e"], [0.5, "#c98550"], [1, "#965834"]], 0, 0, 0, 1);
  jk += `<ellipse cx="6" cy="-128" rx="76" ry="106" fill="${fur}"/>`;
  jk += `<ellipse cx="-8" cy="-112" rx="45" ry="72" fill="#ffe4c4"/>`;
  jk += `<path d="M30 -212 C58 -214 76 -188 72 -158" fill="none" stroke="#8a4e30" stroke-width="5" stroke-linecap="round" opacity="0.4"/>`;
  // neckerchief
  jk += `<path d="M-48 -212 Q0 -190 46 -214 L34 -186 Q0 -172 -34 -188 Z" fill="#3f9a8a"/>`;
  jk += `<path d="M12 -192 L30 -154 L8 -160 L-6 -178 Z" fill="#52b4a2"/>`;
  // arms holding basket in front
  jk += `<path d="M-38 -176 C-78 -156 -86 -116 -60 -94" fill="none" stroke="#c98550" stroke-width="28" stroke-linecap="round"/>`;
  jk += `<path d="M46 -178 C84 -158 92 -118 66 -96" fill="none" stroke="#c98550" stroke-width="28" stroke-linecap="round"/>`;
  // basket (will be in front of arms)
  jk += `<g transform="translate(2 -56)">`;
  jk += `<path d="M-72 -8 Q-62 54 -44 58 L46 58 Q64 54 74 -8 Z" fill="#b7773e"/>`;
  jk += `<path d="M-70 8 L72 8 M-66 24 L68 24 M-60 40 L62 40 M-28 -4 L-24 56 M0 -6 L0 58 M28 -4 L24 56" fill="none" stroke="#7d4a24" stroke-width="3.4" opacity="0.65"/>`;
  jk += `<path d="M-70 -8 Q0 -20 72 -8 L72 4 Q0 -4 -70 4 Z" fill="#d99a5a"/>`;
  jk += `<path d="M-58 -8 C-52 -82 54 -82 58 -8" fill="none" stroke="#9a5e2e" stroke-width="9" stroke-linecap="round"/><path d="M-56 -10 C-50 -76 52 -76 56 -10" fill="none" stroke="#d99a5a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`;
  // apples in basket
  const apple = (ax: number, ay: number, r: number, c1 = "#e83a48", c2 = "#ff8a7a"): string =>
    `<g><circle cx="${f(ax)}" cy="${f(ay)}" r="${f(r)}" fill="${c1}"/><path d="M${f(ax - r * 0.45)} ${f(ay - r * 0.1)} Q${f(ax - r * 0.5)} ${f(ay - r * 0.62)} ${f(ax - r * 0.05)} ${f(ay - r * 0.7)}" fill="none" stroke="${c2}" stroke-width="${f(Math.max(2, r * 0.18))}" stroke-linecap="round" opacity="0.75"/><path d="M${f(ax)} ${f(ay - r * 0.72)} Q${f(ax + r * 0.2)} ${f(ay - r * 1.08)} ${f(ax + r * 0.44)} ${f(ay - r * 0.9)}" fill="none" stroke="#6b4a2e" stroke-width="${f(Math.max(2, r * 0.13))}" stroke-linecap="round"/>${leaf(ax + r * 0.08, ay - r * 0.82, r * 0.8, -28, "#6faa5a", "#c8e89a")}</g>`;
  jk += apple(-38, -16, 22) + apple(-2, -24, 24) + apple(34, -16, 21) + apple(-20, -36, 17, "#f25a3a", "#ffb07a") + apple(20, -40, 18, "#e83a48", "#ff9a8a");
  jk += `</g>`;
  // head
  jk += `<g transform="translate(-6 -262)">`;
  // ears (behind antlers)
  jk += `<path d="M-22 -38 C-34 -96 -26 -142 -12 -144 C2 -142 4 -94 -4 -38 Z" fill="#d99a64"/>`;
  jk += `<path d="M-19 -46 C-28 -92 -22 -130 -12 -134 C-4 -130 -2 -92 -7 -46 Z" fill="#ffc8c0"/>`;
  jk += `<path d="M24 -38 C24 -94 44 -128 58 -122 C68 -110 56 -64 38 -34 Z" fill="#c98550"/>`;
  jk += `<path d="M30 -46 C32 -88 46 -112 53 -110 C58 -100 50 -66 39 -42 Z" fill="#ffc0b8"/>`;
  // head shape
  jk += `<ellipse cx="4" cy="2" rx="62" ry="56" fill="${s.lin([[0, "#f2bc86"], [1, "#c98550"]], 0, 0, 0, 1)}"/>`;
  // cheeks / muzzle
  jk += `<ellipse cx="-16" cy="20" rx="34" ry="26" fill="#fff0d8"/><ellipse cx="32" cy="20" rx="30" ry="24" fill="#fff0d8"/>`;
  jk += `<ellipse cx="8" cy="8" rx="12" ry="8" fill="#d97a72"/>`;
  jk += `<path d="M8 14 Q8 24 2 28 M8 14 Q8 24 16 28" fill="none" stroke="#7a4636" stroke-width="3" stroke-linecap="round"/>`;
  jk += `<path d="M-8 32 Q8 42 24 32" fill="none" stroke="#7a4636" stroke-width="3" stroke-linecap="round"/>`;
  jk += eye(-26, -6, 11, "#3a2440") + eye(28, -6, 11, "#3a2440");
  jk += `<path d="M-38 -22 Q-28 -30 -16 -24 M18 -24 Q30 -30 40 -22" fill="none" stroke="#8a5636" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`;
  jk += blush(-38, 12, 11, "#ff8f8a", 0.55) + blush(44, 12, 11, "#ff8f8a", 0.55);
  // whiskers
  jk += `<path d="M-44 22 L-76 14 M-44 28 L-78 30 M52 22 L84 14 M52 28 L86 30" stroke="#fff6e8" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>`;
  // antlers! branching golden
  const antler = (baseX: number, dir: number, c1: string, c2: string): string => {
    let g = `<g transform="translate(${baseX} -34) scale(${dir} 1)">`;
    g += `<path d="M0 0 C-4 -38 10 -72 26 -104 C36 -122 52 -136 68 -140" fill="none" stroke="${c1}" stroke-width="12" stroke-linecap="round"/>`;
    g += `<path d="M12 -52 C34 -62 52 -78 62 -98" fill="none" stroke="${c1}" stroke-width="9" stroke-linecap="round"/>`;
    g += `<path d="M22 -86 C2 -96 -12 -108 -20 -124" fill="none" stroke="${c1}" stroke-width="9" stroke-linecap="round"/>`;
    g += `<path d="M40 -118 C46 -136 44 -150 36 -164" fill="none" stroke="${c1}" stroke-width="8" stroke-linecap="round"/>`;
    g += `<path d="M28 -102 C54 -116 72 -122 88 -118" fill="none" stroke="${c1}" stroke-width="7" stroke-linecap="round"/>`;
    g += `<path d="M4 -16 C10 -54 22 -84 36 -106" fill="none" stroke="${c2}" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`;
    g += `<circle cx="68" cy="-140" r="5" fill="${c2}"/><circle cx="62" cy="-98" r="4" fill="${c2}"/><circle cx="-20" cy="-124" r="4" fill="${c2}"/><circle cx="36" cy="-164" r="4" fill="${c2}"/><circle cx="88" cy="-118" r="4" fill="${c2}"/>`;
    g += `</g>`;
    return g;
  };
  jk += antler(-22, -1, "#f2c078", "#fff0c0") + antler(28, 1, "#e8b060", "#ffe6a8");
  // forehead tuft
  jk += `<path d="M-8 -46 Q4 -64 16 -48 Q8 -42 4 -34 Q-2 -42 -8 -46 Z" fill="#c98550"/>`;
  jk += `</g>`;
  jk += `</g>`;
  s.add(jk);
  // floating apples/leaves near basket
  s.add(`<ellipse cx="448" cy="660" rx="16" ry="15" fill="#e83a48"/>`, `<ellipse cx="442" cy="654" rx="4" ry="6" fill="#ff9a8a" opacity="0.75"/>`, leaf(448, 646, 16, -35, "#6faa5a", "#c8e89a"));
  // foreground grass, flowers and scattered apples
  s.add(grassTuft(36, 792, 56, "#2a1840"), grassTuft(566, 796, 58, "#2a1840"), grassTuft(110, 760, 38, "#3b2354"), grassTuft(492, 772, 40, "#3b2354"));
  s.add(wildflower(56, 774, 44, 11, "#ffb3a0", "#ffe08a", "#2e1c46", 6, -3), wildflower(548, 764, 40, 11, "#ffd6a0", "#e8933a", "#2e1c46", 7, 3), wildflower(494, 790, 34, 9, "#ffc8d8", "#ffe08a", "#2e1c46", 6, -2));
  s.add(`<circle cx="118" cy="770" r="15" fill="#e83a48"/><circle cx="113" cy="764" r="4" ry="6" fill="#ff9a8a" opacity="0.7"/><path d="M118 756 Q124 744 136 748" fill="none" stroke="#6b4a2e" stroke-width="3" stroke-linecap="round"/>`);
  s.add(`<circle cx="512" cy="784" r="12" fill="#f25a3a"/><circle cx="508" cy="780" r="3.4" fill="#ffb09a" opacity="0.75"/>`);
  // fireflies & glowing motes
  for (const [fx, fy] of [[110, 620], [492, 636], [210, 562], [402, 578], [88, 500], [526, 486]] as const) {
    s.add(s.halo(fx, fy, 20, "#ffe08a", 0.65, 0.35), dot(fx, fy, 2.6, "#fff6c8", 0.98));
  }
  s.add(dust(1413, 26, [30, 450], [570, 700], 60, ["#ffe6a8", "#ffd0c0", "#fff2d8"], { rMax: 2.5, sparkle: 0.3, oMin: 0.35, oMax: 0.9 }));
  s.vignette(0.42, "#1c0c2c");
}

/* ================================================================== */
/* 142 — The Thunderbird's Nest                                        */
/* ================================================================== */

export function card142(s: Scene): void {
  const sky = s.lin([
    [0, "#0f0e2e"],
    [0.28, "#1e2058"],
    [0.55, "#3a4788"],
    [0.78, "#6c79b4"],
    [1, "#b8b4dc"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(300, 250, 300, "#ffd88a", 0.38, 0.36), s.halo(300, 590, 260, "#ffd27a", 0.38, 0.4));
  s.add(starfield(1421, 36, [0, 0, 600, 310], ["#fff6e0", "#ffe0b0", "#d6dcff"], { sparkle: 0.24, sparkleR: 4.2, rMax: 1.7, oMin: 0.3, oMax: 0.9 }));
  // deep storm clouds framing the sky
  s.add(cloud(70, 152, 270, "#25245e", 0.85), cloud(530, 128, 300, "#282762", 0.85), cloud(120, 232, 200, "#35367a", 0.7), cloud(500, 240, 210, "#323374", 0.7));
  s.add(cloud(300, 96, 260, "#2a2964", 0.65));
  // distant soft lightning bolts
  const boltL = "M66 96 L116 196 L84 232 L132 318 L100 352 L146 438";
  const boltR = "M544 86 L488 208 L522 242 L474 330 L506 362 L466 448";
  s.add(glowLine(s, boltL, "#fff0b0", 5, 7, 0.85), glowLine(s, boltR, "#fff0b0", 4.5, 7, 0.8));
  s.add(strokePath(boltL, "#fff8dc", 2.4, 'opacity="0.95"'), strokePath(boltR, "#fff8dc", 2.2, 'opacity="0.95"'));
  s.add(strokePath("M116 196 L150 206 M132 318 L166 322 M488 208 L454 222 M474 330 L440 338", "#ffe9a8", 2.4, 'opacity="0.7"'));
  // cloud sea
  s.add(cloudBank(556, 22, 210, "#454c8c", 0.5, 820, 0.8), cloudBank(602, 18, 170, "#6266a8", 1.4, 820, 0.62), cloudBank(654, 14, 140, "#8884c0", 2.2, 820, 0.45));
  // --- soft riding lightning bolt ---
  const rideBolt = "M146 356 L202 374 L242 350 L300 380 L352 354 L398 374 L456 346";
  s.add(glowLine(s, rideBolt, "#ffe27a", 10, 12, 0.9), glowLine(s, rideBolt, "#fff6c8", 5, 5, 1));
  s.add(strokePath(rideBolt, "#fffdf0", 2.6, 'opacity="0.95"'));
  s.add(sparkle(196, 362, 7, "#fff3b0", 0.95), sparkle(300, 372, 8, "#fff3b0", 0.95), sparkle(408, 360, 7, "#fff3b0", 0.95));
  // --- THUNDERBIRD ---
  const wingGrad = s.lin([[0, "#fff0a8"], [0.4, "#ffd166"], [0.75, "#f29a3a"], [1, "#c2682c"]], 0, 0, 0, 1);
  const wing = (flip: number, rot: number): string =>
    `<g transform="rotate(${rot}) scale(${flip} 1)">` +
    `<path d="M-26 -34 C-86 -106 -176 -154 -272 -152 C-250 -128 -238 -102 -236 -76 C-208 -96 -180 -82 -172 -56 C-144 -76 -116 -60 -104 -34 C-80 -50 -56 -38 -42 -12 Z" fill="${wingGrad}"/>` +
    `<path d="M-236 -76 C-208 -96 -180 -82 -172 -56 C-192 -52 -218 -60 -236 -76 Z" fill="#fff0b8" opacity="0.5"/>` +
    `<path d="M-172 -56 C-144 -76 -116 -60 -104 -34 C-124 -34 -152 -42 -172 -56 Z" fill="#fff0b8" opacity="0.45"/>` +
    `<path d="M-104 -34 C-80 -50 -56 -38 -42 -12 C-64 -14 -86 -22 -104 -34 Z" fill="#fff0b8" opacity="0.4"/>` +
    `<path d="M-30 -42 C-90 -110 -176 -150 -258 -150" fill="none" stroke="#fff6d0" stroke-width="6" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M-76 -76 C-116 -104 -166 -128 -220 -138 M-100 -58 C-140 -82 -184 -100 -228 -108 M-128 -36 C-162 -54 -198 -66 -230 -72 M-52 -52 C-84 -76 -124 -96 -168 -108" fill="none" stroke="#b85e28" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M-232 -138 C-244 -112 -244 -90 -236 -76 M-172 -108 C-178 -86 -176 -70 -172 -56 M-110 -76 C-112 -56 -108 -44 -104 -34" fill="none" stroke="#8a4a2a" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M-64 -72 C-104 -96 -150 -116 -196 -128" fill="none" stroke="#fff3c0" stroke-width="5" stroke-linecap="round" opacity="0.35"/>` +
    `<ellipse cx="-48" cy="-34" rx="30" ry="22" fill="#ffd166" transform="rotate(-24 -48 -34)"/>` +
    `</g>`;
  let bird = `<g transform="translate(300 236)">`;
  // tail fan
  const tailAngles = [-52, -34, -17, 0, 17, 34, 52];
  tailAngles.forEach((ang, i) => {
    const tc = i % 2 === 0 ? "#f2a03a" : "#ffc85a";
    bird += `<g transform="rotate(${ang} 0 46)"><path d="M-13 46 C-22 82 -20 124 -2 152 C16 126 20 84 12 46 Z" fill="${tc}"/><path d="M-2 100 C-6 120 -4 138 -2 152 C4 134 5 116 2 100 Z" fill="#a84e2a" opacity="0.7"/><path d="M-6 60 L-6 112" stroke="#fff0b8" stroke-width="3" stroke-linecap="round" opacity="0.5"/></g>`;
  });
  // wings behind body
  bird += wing(1, -7) + wing(-1, 7);
  // body
  bird += `<ellipse cx="0" cy="6" rx="58" ry="86" fill="${wingGrad}"/>`;
  bird += `<ellipse cx="0" cy="14" rx="40" ry="62" fill="#fff0c8" opacity="0.85"/>`;
  for (let r = 0; r < 4; r++) {
    bird += `<path d="M${-30 + r * 2} ${-24 + r * 22} Q0 ${-6 + r * 22} ${30 - r * 2} ${-24 + r * 22}" fill="none" stroke="#e0a050" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`;
  }
  // head crest
  bird += `<path d="M-8 -108 C-34 -140 -40 -176 -28 -196 C-18 -172 -6 -156 2 -148 C2 -178 12 -200 26 -210 C26 -178 20 -146 12 -122 Z" fill="#f2a03a"/>`;
  bird += `<path d="M-18 -132 C-36 -156 -40 -176 -28 -196 C-24 -174 -14 -156 -6 -146 Z" fill="#ffe08a"/>`;
  bird += `<path d="M10 -128 C16 -162 22 -184 30 -198 C30 -172 26 -144 20 -122 Z" fill="#ffd166"/>`;
  // legs/talons gripping bolt (local y ~ 104-138 = global 340-374)
  bird += `<path d="M-30 76 L-38 108 M30 76 L38 108" stroke="#f2a83a" stroke-width="10" stroke-linecap="round"/>`;
  bird += `<g fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"><path d="M-38 108 Q-54 118 -58 132 M-38 108 Q-38 124 -42 136 M-38 108 Q-22 120 -18 132 M38 108 Q54 118 58 132 M38 108 Q38 124 42 136 M38 108 Q22 120 18 132"/></g>`;
  bird += `<g fill="#fff3b0"><circle cx="-59" cy="134" r="3.4"/><circle cx="-42" cy="138" r="3.4"/><circle cx="-17" cy="134" r="3.4"/><circle cx="59" cy="134" r="3.4"/><circle cx="42" cy="138" r="3.4"/><circle cx="17" cy="134" r="3.4"/></g>`;
  // head
  bird += `<circle cx="0" cy="-76" r="46" fill="#ffe6a8"/>`;
  bird += `<path d="M-38 -96 C-12 -122 24 -122 40 -94 C20 -106 -12 -106 -38 -96 Z" fill="#fff8e0" opacity="0.8"/>`;
  // facial disc / cheeks
  bird += `<ellipse cx="-20" cy="-72" rx="18" ry="15" fill="#fff8e6"/><ellipse cx="20" cy="-72" rx="18" ry="15" fill="#fff8e6"/>`;
  // brows
  bird += `<path d="M-36 -96 Q-22 -102 -8 -90 M36 -96 Q22 -102 8 -90" fill="none" stroke="#b8642c" stroke-width="5" stroke-linecap="round"/>`;
  // eyes
  bird += `<circle cx="-18" cy="-72" r="10" fill="#ffcf4a"/><circle cx="-18" cy="-72" r="5.4" fill="#2c1c38"/><circle cx="-20.4" cy="-74.4" r="2" fill="#fff"/>`;
  bird += `<circle cx="18" cy="-72" r="10" fill="#ffcf4a"/><circle cx="18" cy="-72" r="5.4" fill="#2c1c38"/><circle cx="15.6" cy="-74.4" r="2" fill="#fff"/>`;
  // beak
  bird += `<path d="M-22 -62 Q0 -76 22 -62 Q20 -42 0 -24 Q-20 -42 -22 -62 Z" fill="#f2943a"/>`;
  bird += `<path d="M-18 -58 Q0 -50 18 -58 Q0 -62 -18 -58 Z" fill="#ffe08a" opacity="0.8"/>`;
  bird += `<path d="M-16 -48 Q0 -38 16 -48" fill="none" stroke="#a84e2a" stroke-width="3.4" stroke-linecap="round"/>`;
  // little facial feather tufts
  bird += `<path d="M-40 -56 L-52 -48 L-38 -44 Z M40 -56 L52 -48 L38 -44 Z" fill="#ffd166"/>`;
  bird += `</g>`;
  s.add(bird);
  // crag
  const crag = s.lin([[0, "#343568"], [0.5, "#22224e"], [1, "#111130"]]);
  s.add(`<path d="M-20 820 L56 734 L112 690 L204 654 L300 674 L398 650 L468 674 L544 720 L624 820 Z" fill="${crag}"/>`);
  s.add(`<path d="M112 690 L164 712 L132 786 L70 800 L-4 820 L56 734 Z" fill="#3c3e74" opacity="0.65"/>`, `<path d="M398 650 L434 706 L382 782 L474 820 L544 720 L468 674 Z" fill="#3a3c70" opacity="0.6"/>`, `<path d="M204 654 L246 698 L214 760 L300 800 L322 706 L300 674 Z" fill="#2c2d60" opacity="0.6"/>`);
  s.add(`<path d="M118 692 L184 662 L242 668" fill="none" stroke="#a8b4e8" stroke-width="4" stroke-linecap="round" opacity="0.35"/><path d="M372 664 L426 660 L458 676" fill="none" stroke="#a8b4e8" stroke-width="4" stroke-linecap="round" opacity="0.3"/>`);
  // pines on crag edges
  s.add(pine(28, 804, 150, "#111638", 0.95), pine(572, 802, 160, "#111638", 0.95), pine(72, 792, 86, "#161c44", 0.9), pine(530, 786, 92, "#161c44", 0.9));
  // nest fluff
  s.add(cloud(300, 690, 390, "#4a4e8e", 0.75), cloud(300, 670, 372, "#9a98d4", 0.85), cloud(300, 650, 342, "#d8d2f4"));
  // twigs behind
  for (let i = 0; i < 8; i++) {
    const tx = 150 + i * 43;
    s.add(`<path d="M${tx} 654 Q${tx + 14} 630 ${tx + 30} 644" fill="none" stroke="#7b6a8a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`);
  }
  // chicks
  const chick = (x: number, y: number, sc: number, c1: string, c2: string, tuft: string): string =>
    `<g transform="translate(${x} ${y}) scale(${sc})">` +
    `<circle cx="-26" cy="8" r="24" fill="${c1}"/><circle cx="26" cy="8" r="24" fill="${c1}"/><circle cx="-20" cy="-18" r="20" fill="${c1}"/><circle cx="20" cy="-18" r="20" fill="${c1}"/><circle cx="0" cy="0" r="34" fill="${c1}"/>` +
    `<ellipse cx="0" cy="14" rx="24" ry="18" fill="${c2}" opacity="0.85"/>` +
    `<path d="M-6 -32 Q-14 -50 -4 -54 Q0 -44 2 -34 Q8 -52 18 -50 Q14 -38 8 -30 Z" fill="${tuft}"/>` +
    eye(-13, -4, 8.5, "#2c1c3c") + eye(13, -4, 8.5, "#2c1c3c") +
    `<path d="M-10 8 L0 4 L10 8 L0 20 Z" fill="#ffb347"/><path d="M-6 10 L6 10 L0 17 Z" fill="#e88a2a"/>` +
    blush(-24, 8, 8, "#ff9b9b", 0.6) + blush(24, 8, 8, "#ff9b9b", 0.6) +
    `<path d="M-38 24 Q-50 16 -46 34 Q-36 34 -32 24 Z" fill="${c2}"/><path d="M38 24 Q50 16 46 34 Q36 34 32 24 Z" fill="${c2}"/>` +
    `</g>`;
  s.add(chick(222, 610, 0.92, "#fff3cf", "#ffe0a0", "#ffc85a"), chick(378, 612, 0.88, "#f4ecff", "#d9ccff", "#c4a8f0"), chick(300, 582, 1.08, "#fff8e8", "#ffe6b0", "#ffd166"));
  // front nest rim (low fluffy puffs so chicks peek over)
  s.add(ellipse(300, 696, 204, 54, "#c8bcec"), ellipse(300, 702, 194, 44, "#f2eaff"));
  const rimPuffs: Array<[number, number, number, string]> = [
    [138, 670, 26, "#e8defc"], [172, 656, 28, "#ffffff"], [206, 662, 25, "#f6f0ff"], [240, 670, 23, "#ffffff"],
    [274, 674, 22, "#f8f4ff"], [300, 678, 20, "#ffffff"], [328, 674, 22, "#f8f4ff"], [362, 670, 23, "#ffffff"],
    [396, 662, 25, "#f6f0ff"], [428, 656, 28, "#ffffff"], [462, 670, 26, "#e8defc"],
  ];
  for (const [px, py, pr, pc] of rimPuffs) s.add(`<circle cx="${px}" cy="${py}" r="${pr}" fill="${pc}"/>`);
  // twigs woven on front rim
  for (let i = 0; i < 9; i++) {
    const tx = 126 + i * 43;
    s.add(`<path d="M${tx} 692 Q${tx + 20} ${674 + (i % 3) * 8} ${tx + 44} 688" fill="none" stroke="#8a7898" stroke-width="4.4" stroke-linecap="round" opacity="0.65"/>`);
  }
  // sparks, feathers, embers
  s.add(dust(1422, 34, [100, 420], [500, 680], 80, ["#ffe6a8", "#fff3d0", "#ffd0b8"], { rMax: 2.8, sparkle: 0.36, oMin: 0.4, oMax: 0.95 }));
  s.add(`<g transform="translate(128 520) rotate(-28)"><path d="M0 0 C10 -8 24 -8 32 0 C22 6 10 8 0 0 Z" fill="#ffd166" opacity="0.85"/><path d="M2 0 L30 0" stroke="#c2682c" stroke-width="1.8" opacity="0.6"/></g>`);
  s.add(`<g transform="translate(470 546) rotate(22)"><path d="M0 0 C10 -8 24 -8 32 0 C22 6 10 8 0 0 Z" fill="#fff0c8" opacity="0.8"/><path d="M2 0 L30 0" stroke="#e0a050" stroke-width="1.8" opacity="0.5"/></g>`);
  s.add(`<g transform="translate(214 486) rotate(16)"><path d="M0 0 C7 -6 18 -6 24 0 C17 5 7 6 0 0 Z" fill="#ffc85a" opacity="0.75"/></g>`);
  s.vignette(0.4, "#07071e");
}

/* ================================================================== */
/* 143 — The Selkie's Song                                             */
/* ================================================================== */

export function card143(s: Scene): void {
  const sky = s.lin([
    [0, "#041128"],
    [0.3, "#0a2748"],
    [0.62, "#12465e"],
    [0.85, "#2b7482"],
    [1, "#5aa6a4"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(160, 148, 220, "#fff0c4", 0.55, 0.3), s.halo(360, 640, 260, "#ffd88a", 0.28, 0.4));
  s.add(starfield(1431, 64, [0, 0, 600, 470], ["#fff8e8", "#ffe4b8", "#cfe8ff"], { sparkle: 0.22, sparkleR: 4.4, rMax: 1.8, oMin: 0.35, oMax: 0.95 }));
  // big moon
  s.add(s.halo(158, 146, 132, "#fff2c8", 0.5, 0.32));
  s.add(`<circle cx="158" cy="146" r="70" fill="#fff6dc"/>`);
  s.add(`<circle cx="136" cy="126" r="14" fill="#ffe8bc" opacity="0.55"/><circle cx="180" cy="162" r="10" fill="#ffe8bc" opacity="0.5"/><circle cx="170" cy="112" r="6" fill="#ffe8bc" opacity="0.45"/><circle cx="140" cy="172" r="8" fill="#ffe8bc" opacity="0.4"/>`);
  s.add(`<g opacity="0.55">${cloud(116, 198, 190, "#7aa8c8", 0.5)}${cloud(214, 120, 140, "#a8c8e0", 0.35)}</g>`);
  // distant headlands
  s.add(ridge([[330, 470], [396, 430], [452, 448], [516, 408], [566, 426], [610, 406]], s.lin([[0, "#123c58"], [1, "#081f38"]]), 520, { opacity: 0.9 }));
  s.add(ridge([[0, 488], [70, 462], [146, 478], [200, 468]], "#0c2c48", 520, { opacity: 0.8 }));
  // sea
  const sea1 = s.lin([[0, "#1c6a80"], [0.4, "#0e4564"], [1, "#07223e"]]);
  s.add(waveBand(470, 7, 150, sea1, 0.4, 820));
  s.add(waveBand(512, 9, 120, s.lin([[0, "#165a78"], [1, "#082a48"]]), 1.7, 820, { opacity: 0.92 }));
  s.add(waveBand(566, 10, 140, s.lin([[0, "#0f4a6a"], [1, "#061c38"]]), 2.6, 820, { opacity: 0.95 }));
  // moon path on water
  for (let i = 0; i < 11; i++) {
    const yy = 478 + i * 14;
    const ww = 78 - i * 4 + (i % 3) * 14;
    s.add(ellipse(152 + Math.sin(i * 1.3) * 16, yy, Math.max(8, ww * 0.4), 3.4, "#ffe9b0", `opacity="${f(0.55 - i * 0.035)}"`));
  }
  // gentle crest lines on the sea
  const crests: Array<[number, number, number]> = [[420, 500, 40], [520, 540, 54], [250, 540, 46], [70, 590, 50], [560, 612, 44], [480, 650, 60], [28, 670, 46]];
  for (const [wx, wy, ww] of crests) {
    s.add(`<path d="M${wx} ${wy} q${ww * 0.25} ${-7} ${ww * 0.5} 0 q${ww * 0.25} ${-7} ${ww * 0.5} 0" fill="none" stroke="#9fe0dc" stroke-width="3" stroke-linecap="round" opacity="0.4"/>`);
  }
  // --- rock outcrop ---
  const rock = s.lin([[0, "#3c6680"], [0.45, "#1d3d5c"], [1, "#0a1c36"]]);
  s.add(`<path d="M-20 820 L38 738 L92 690 L150 628 L216 596 L292 604 L354 580 L420 598 L472 634 L540 680 L624 730 L624 820 Z" fill="${rock}"/>`);
  s.add(`<path d="M150 628 L216 596 L292 604 L256 656 L180 680 L102 700 Z" fill="#54829c" opacity="0.55"/>`);
  s.add(`<path d="M354 580 L420 598 L472 634 L422 672 L352 642 Z" fill="#3c6886" opacity="0.6"/>`);
  s.add(`<path d="M92 690 L150 628 L180 680 L132 746 L52 780 Z" fill="#2c5272" opacity="0.6"/>`);
  s.add(`<path d="M420 598 L472 634 L540 680 L512 740 L432 700 Z" fill="#173654" opacity="0.7"/>`);
  s.add(`<path d="M-20 820 L52 780 L132 746 L262 792 L420 760 L512 740 L624 780 L624 820 Z" fill="#0a1c36" opacity="0.75"/>`);
  s.add(`<path d="M150 628 L216 596 L292 604" fill="none" stroke="#a8d6e0" stroke-width="4" stroke-linecap="round" opacity="0.45"/><path d="M354 580 L420 598 L468 630" fill="none" stroke="#a8d6e0" stroke-width="4" stroke-linecap="round" opacity="0.4"/>`);
  s.add(`<path d="M262 792 C286 758 320 752 354 760" fill="none" stroke="#3a6a7e" stroke-width="8" stroke-linecap="round" opacity="0.5"/>`);
  // --- SELKIE ---
  s.add(s.halo(334, 500, 190, "#ffe0a8", 0.36, 0.42));
  let sel = `<g transform="translate(332 592)">`;
  // shimmering cloak backdrop draping over rock
  sel += `<path d="M-84 -92 C-142 -44 -152 28 -110 66 C-60 104 62 92 132 42 C82 48 28 34 -8 6 C-40 -18 -54 -60 -48 -92 Z" fill="${s.lin([[0, "#d6f4f8", 0.75], [0.5, "#8ad4e0", 0.5], [1, "#3a88a8", 0.25]], 0, 0, 0, 1)}"/>`;
  sel += `<path d="M-84 -92 C-142 -44 -152 28 -110 66 C-60 104 62 92 132 42" fill="none" stroke="#e8fcff" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`;
  sel += starfield(1432, 22, [-128, -96, 122, 76], ["#fff6d8", "#d6f6ff"], { sparkle: 0.4, sparkleR: 4, rMax: 1.7, oMin: 0.5, oMax: 0.95 });
  // seal lower body
  const sealG = s.lin([[0, "#e8f4fa"], [0.35, "#a8cfe0"], [0.7, "#5a94b4"], [1, "#2a5a7e"]], 0, 0, 0, 1);
  sel += `<path d="M-62 4 C-24 34 56 48 122 34 C158 26 186 8 204 20 C186 38 162 54 128 64 C64 82 -28 66 -74 34 Z" fill="${sealG}"/>`;
  sel += `<path d="M-40 30 C10 52 84 52 138 36 C84 66 4 68 -40 30 Z" fill="#fff" opacity="0.35"/>`;
  // tail flukes
  sel += `<path d="M190 24 C204 -10 240 -22 256 -10 C238 0 224 16 212 34 Z" fill="#8ec4dc"/><path d="M204 22 C226 20 250 26 262 44 C240 42 220 38 202 34 Z" fill="#5a94b4"/>`;
  // scale arcs on seal body
  for (let i = 0; i < 6; i++) {
    sel += `<path d="M${-38 + i * 30} ${26 + (i % 2) * 6} q14 14 28 0" fill="none" stroke="#f2fbff" stroke-width="2.6" stroke-linecap="round" opacity="0.35"/>`;
  }
  // front flipper on rock
  sel += `<ellipse cx="-46" cy="44" rx="42" ry="16" fill="#c2e0ec" transform="rotate(18 -46 44)"/><path d="M-74 52 Q-56 60 -34 54" fill="none" stroke="#7aaac4" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`;
  // torso & bodice
  sel += `<path d="M-40 -86 C-44 -52 -34 -12 -22 8 L42 14 C46 -20 44 -56 34 -88 Z" fill="#f6c8a8"/>`;
  sel += `<path d="M-40 -66 C-28 -54 -2 -50 34 -66 L40 -12 C22 6 -6 8 -26 4 C-34 -16 -40 -40 -40 -66 Z" fill="${s.lin([[0, "#e8fbff"], [0.5, "#9ee0e4"], [1, "#4aa8b8"]], 0, 0, 0, 1)}"/>`;
  for (let i = 0; i < 4; i++) {
    sel += `<path d="M${-34 + i * 5} ${-52 + i * 12} Q0 ${-40 + i * 12} ${30 - i * 4} ${-54 + i * 12}" fill="none" stroke="#f6feff" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>`;
  }
  // arms: one hand on heart, one resting on flipper
  sel += `<path d="M-36 -78 C-58 -62 -62 -34 -42 -22 C-30 -16 -18 -28 -20 -42" fill="none" stroke="#f6c8a8" stroke-width="16" stroke-linecap="round"/>`;
  sel += `<ellipse cx="-20" cy="-40" rx="11" ry="9" fill="#f8d0b0" transform="rotate(28 -20 -40)"/>`;
  sel += `<path d="M34 -78 C56 -64 62 -32 44 -10" fill="none" stroke="#f6c8a8" stroke-width="16" stroke-linecap="round"/>`;
  sel += `<ellipse cx="42" cy="-6" rx="13" ry="9" fill="#f8d0b0" transform="rotate(-18 42 -6)"/>`;
  // pearl necklace
  for (let i = 0; i < 7; i++) {
    const a = -0.8 + i * 0.26;
    sel += `<circle cx="${f(Math.sin(a) * 22)}" cy="${f(-70 + Math.cos(a) * 6)}" r="3.4" fill="#fff6e0"/><circle cx="${f(Math.sin(a) * 22 - 1)}" cy="${f(-71 + Math.cos(a) * 6)}" r="1.1" fill="#fff"/>`;
  }
  // hair flowing back
  const hair = s.lin([[0, "#2c3c58"], [0.5, "#164a62"], [1, "#0c2c48"]], 0, 0, 0, 1);
  sel += `<path d="M-36 -102 C-78 -96 -108 -64 -118 -18 C-124 10 -104 22 -92 4 C-84 -16 -86 -42 -66 -62 C-52 -76 -40 -82 -36 -102 Z" fill="${hair}"/>`;
  sel += `<path d="M-44 -116 C-84 -110 -116 -76 -128 -34 C-134 -12 -120 10 -106 -4 C-96 -22 -98 -52 -70 -76 C-58 -86 -48 -96 -44 -116 Z" fill="#1c4a64" opacity="0.85"/>`;
  sel += `<path d="M-62 -96 C-92 -78 -108 -52 -112 -22 M-74 -108 C-100 -92 -114 -66 -118 -40" fill="none" stroke="#7ec4d0" stroke-width="3" stroke-linecap="round" opacity="0.5"/>`;
  sel += `<path d="M34 -104 C68 -94 92 -64 98 -26 C102 -4 84 8 74 -8 C66 -24 70 -48 52 -66 Z" fill="${hair}"/>`;
  sel += `<path d="M48 -98 C74 -82 90 -54 92 -28" fill="none" stroke="#7ec4d0" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`;
  // face
  sel += `<ellipse cx="0" cy="-128" rx="35" ry="39" fill="#f8d2b4"/>`;
  sel += `<ellipse cx="-15" cy="-112" rx="12" ry="7" fill="#ff9f9f" opacity="0.5"/><ellipse cx="18" cy="-114" rx="11" ry="7" fill="#ff9f9f" opacity="0.45"/>`;
  // closed singing eyes, lashes
  sel += `<path d="M-24 -132 Q-16 -124 -8 -132 M10 -133 Q18 -125 26 -133" fill="none" stroke="#3a2c40" stroke-width="3.4" stroke-linecap="round"/>`;
  sel += `<path d="M-26 -132 L-30 -136 M-22 -127 L-26 -124 M28 -132 L32 -136 M24 -127 L28 -124" stroke="#3a2c40" stroke-width="2" stroke-linecap="round"/>`;
  sel += `<path d="M-12 -146 Q-4 -150 4 -146 M14 -146 Q21 -149 27 -144" fill="none" stroke="#3a2c40" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`;
  // singing mouth
  sel += `<ellipse cx="2" cy="-106" rx="8" ry="9.5" fill="#7a2c44"/>`;
  sel += `<ellipse cx="2" cy="-102" rx="4.6" ry="4.6" fill="#e87a8a"/>`;
  sel += `<path d="M-8 -110 Q2 -116 12 -110" fill="none" stroke="#c26a6a" stroke-width="2.4" stroke-linecap="round"/>`;
  // hair framing face
  sel += `<path d="M-34 -134 C-44 -156 -26 -176 -6 -170 C-20 -160 -26 -146 -26 -130 Z" fill="${hair}"/>`;
  sel += `<path d="M32 -136 C46 -158 28 -178 6 -172 C22 -162 28 -148 26 -130 Z" fill="${hair}"/>`;
  // shell crown
  const crownCols: Array<[string, string]> = [["#ffe6b0", "#ffb88a"], ["#ffd1e0", "#ff9fc4"], ["#d6f6ff", "#8ad8ec"], ["#ffd1e0", "#ff9fc4"], ["#ffe6b0", "#ffb88a"]];
  crownCols.forEach(([c1, c2], i) => {
    const a = -66 + i * 33;
    const rr = 27;
    sel += scallop(Math.sin((a * Math.PI) / 180) * rr, -158 - Math.cos(((a - 0) * Math.PI) / 180) * 10, 13 - Math.abs(i - 2) * 1.4, c1, c2, a, 1);
  });
  sel += `<circle cx="-12" cy="-166" r="3.6" fill="#fff8e8"/><circle cx="12" cy="-166" r="3.6" fill="#fff8e8"/><circle cx="0" cy="-172" r="4" fill="#ffe6a8"/>`;
  sel += `</g>`;
  s.add(sel);
  // glowing shells around rock
  const shellSpots: Array<[number, number, number, string, string, number, string]> = [
    [122, 654, 28, "#ffe0b0", "#ff9fa8", -24, "#ffd88a"],
    [458, 656, 24, "#d6f6ff", "#8ad8f0", 22, "#bfeaff"],
    [98, 726, 24, "#ffd1e0", "#ff8fb0", -40, "#ffb8d0"],
    [492, 718, 30, "#fff0c0", "#ffbd6a", 28, "#ffe08a"],
    [406, 606, 16, "#fff6e0", "#c4b8f0", 12, "#fff0c0"],
    [236, 746, 20, "#c8f6e8", "#68c8c0", -10, "#a8f0e0"],
  ];
  for (const [sx, sy, sr, c1, c2, rot, gc] of shellSpots) {
    s.add(s.halo(sx, sy, sr * 2.4, gc, 0.55, 0.36), scallop(sx, sy, sr, c1, c2, rot), `<circle cx="${sx}" cy="${f(sy + sr * 0.5)}" r="${f(sr * 0.16)}" fill="#fff8e8" filter="${s.glow(3, 1)}"/>`);
  }
  s.add(`<circle cx="172" cy="676" r="5" fill="#fff6e0"/><circle cx="190" cy="692" r="3.6" fill="#ffe0c0"/><circle cx="440" cy="688" r="4.4" fill="#fff6e0"/><circle cx="472" cy="700" r="3" fill="#ffe0c0"/>`);
  // tiny seal pup at lower right
  let pup = `<g transform="translate(486 734)">`;
  pup += `<ellipse cx="0" cy="20" rx="62" ry="24" fill="#0a1c36" opacity="0.45"/>`;
  pup += `<path d="M40 18 C74 16 98 4 114 -8 C102 14 84 28 52 36 Z" fill="#7ba8c0"/>`;
  pup += `<ellipse cx="0" cy="8" rx="48" ry="27" fill="${s.lin([[0, "#d6e8f0"], [0.5, "#94bcd2"], [1, "#4c7c9c"]], 0, 0, 0, 1)}"/>`;
  pup += `<ellipse cx="-12" cy="24" rx="36" ry="10" fill="#e8f4fa" opacity="0.55"/>`;
  pup += `<ellipse cx="-44" cy="20" rx="18" ry="7" fill="#6c98b4" transform="rotate(-18 -44 20)"/>`;
  pup += `<circle cx="-38" cy="-14" r="25" fill="#c2dae8"/>`;
  pup += eye(-48, -18, 7.5, "#241c38") + eye(-28, -18, 7.5, "#241c38");
  pup += `<ellipse cx="-52" cy="-6" rx="11" ry="8" fill="#e8f2f8"/><ellipse cx="-58" cy="-8" rx="4" ry="3" fill="#3a4a60"/><path d="M-52 -2 Q-52 4 -46 2" fill="none" stroke="#3a4a60" stroke-width="2" stroke-linecap="round"/>`;
  pup += `<path d="M-44 -8 L-68 -12 M-44 -3 L-68 0" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.75"/>`;
  pup += `<path d="M-22 -32 Q-20 -40 -12 -38 M-34 -32 Q-38 -40 -46 -36" fill="none" stroke="#8ab0c8" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`;
  pup += `</g>`;
  s.add(pup);
  // sea foam & splashes at rock base
  s.add(waveBand(768, 9, 86, s.lin([[0, "#1f7490"], [1, "#0a2a48"]]), 1.2, 820, { opacity: 0.9 }));
  s.add(`<path d="M59 764 Q99 748 139 762 M418 774 Q464 756 512 770 M244 786 Q290 774 334 786" fill="none" stroke="#d6f6f4" stroke-width="4.4" stroke-linecap="round" opacity="0.65"/>`);
  s.add(`<circle cx="146" cy="754" r="5" fill="#e8fbfa" opacity="0.8"/><circle cx="168" cy="744" r="3.4" fill="#e8fbfa" opacity="0.75"/><circle cx="506" cy="766" r="5" fill="#e8fbfa" opacity="0.75"/><circle cx="70" cy="760" r="4" fill="#e8fbfa" opacity="0.7"/>`);
  // musical notes rising toward moon
  const noteSpots: Array<[number, number, number, number, "single" | "eighth" | "beamed"]> = [
    [282, 456, 1.0, -12, "eighth"],
    [246, 396, 0.86, 10, "single"],
    [200, 338, 1.04, -8, "beamed"],
    [244, 286, 0.78, 14, "eighth"],
    [182, 232, 0.72, -16, "single"],
    [296, 518, 0.7, 8, "single"],
  ];
  for (const [nx, ny, ns, nr, nt] of noteSpots) {
    s.add(`<g filter="${s.glow(5, 2)}" opacity="0.9">${note(nx, ny, ns, "#ffe8b0", { type: nt, rot: nr })}</g>`, `<g opacity="0.95">${note(nx, ny, ns, "#fff8e0", { type: nt, rot: nr })}</g>`);
  }
  s.add(musicArc(310, 470, 72, -150, -96, "#ffe8b0", 3, 0.6), musicArc(310, 470, 102, -156, -112, "#ffe8b0", 2.6, 0.42), musicArc(310, 470, 134, -160, -124, "#ffe8b0", 2.2, 0.3));
  // sea thrift flowers on left rock
  s.add(wildflower(62, 724, 46, 11, "#ff9fb8", "#ffe08a", "#27506a", 6, -4), wildflower(102, 698, 34, 9, "#ffd1e0", "#ffe08a", "#27506a", 6, 3), wildflower(544, 704, 36, 10, "#d6b8ff", "#ffe08a", "#27506a", 6, -3));
  s.add(dust(1433, 32, [80, 300], [520, 750], 60, ["#ffe6a8", "#d6f6ff", "#fff3d8"], { rMax: 2.6, sparkle: 0.4, oMin: 0.4, oMax: 0.95 }));
  s.vignette(0.42, "#04101f");
}

/* ================================================================== */
/* 144 — The Dragonfruit Dragon                                        */
/* ================================================================== */

export function card144(s: Scene): void {
  const bg = s.lin([[0, "#0b2f3c"], [0.45, "#14545e"], [0.8, "#287c76"], [1, "#e8987a"]]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 390, 300, "#ffd88a", 0.34, 0.42), s.halo(80, 240, 180, "#ff8fb0", 0.22, 0.42), s.halo(530, 270, 180, "#8af0d0", 0.2, 0.42));
  // distant market stalls silhouette
  s.add(`<path d="M0 340 L0 520 L600 520 L600 340 Z" fill="#0d3c48" opacity="0.45"/>`);
  s.add(`<path d="M0 0 L600 0 L600 130 Q540 150 490 128 Q430 152 370 128 Q310 152 250 128 Q190 152 130 128 Q70 152 0 128 Z" fill="${s.lin([[0, "#1f5a64"], [1, "#0e3c48"]])}"/>`);
  // striped awning
  const stripeCols = ["#e8437a", "#ffb347", "#2fb8a0", "#7b4fc9", "#ffd166"];
  for (let i = 0; i < 10; i++) {
    const x0 = -12 + i * 64;
    s.add(`<path d="M${x0} 0 L${x0 + 56} 0 L${x0 + 45} 106 Q${x0 + 26} 124 ${x0 + 8} 106 Z" fill="${stripeCols[i % stripeCols.length]}"/>`);
    s.add(`<path d="M${x0} 0 L${x0 + 14} 0 L${x0 + 8} 106 L${x0 - 6} 100 Z" fill="#000" opacity="0.12"/>`);
  }
  s.add(`<path d="M-18 0 L618 0 L618 46 L-18 46 Z" fill="#000" opacity="0.18"/>`);
  for (let i = 0; i < 10; i++) {
    const cx = 18 + i * 64;
    s.add(`<path d="M${cx - 34} 108 Q${cx} 146 ${cx + 34} 108 L${cx + 30} 118 Q${cx} 152 ${cx - 30} 118 Z" fill="#ffe0c0" opacity="0.4"/>`);
  }
  // warm string lights under awning
  s.add(`<path d="M0 132 Q150 186 300 142 Q450 98 600 146" fill="none" stroke="#3a2a3a" stroke-width="2.6" opacity="0.75"/>`);
  const bulbCols = ["#ffd166", "#ff9fb8", "#9fe6c8", "#c4a8ff"];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const bx = 20 + t * 560;
    const by = 138 + Math.sin(t * Math.PI) * 26 - Math.sin(t * Math.PI * 2) * 2;
    s.add(s.halo(bx, by + 8, 26, bulbCols[i % 4], 0.55, 0.34), `<line x1="${f(bx)}" y1="${f(by)}" x2="${f(bx)}" y2="${f(by + 6)}" stroke="#3a2a3a" stroke-width="2.4"/>`, `<ellipse cx="${f(bx)}" cy="${f(by + 13)}" rx="6" ry="8" fill="${bulbCols[i % 4]}"/>`);
  }
  // back shelves with jars & crates
  s.add(`<rect x="34" y="262" width="180" height="12" rx="4" fill="#7a4a3a"/><rect x="404" y="258" width="176" height="12" rx="4" fill="#7a4a3a"/>`);
  for (let i = 0; i < 4; i++) {
    const jx = 54 + i * 40;
    s.add(`<rect x="${jx}" y="222" width="28" height="40" rx="6" fill="${["#ffb347", "#7ad7c8", "#ff8fa3", "#c4a8ff"][i]}" opacity="0.9"/><rect x="${jx + 3}" y="216" width="22" height="9" rx="3" fill="#fff0d0"/><rect x="${jx + 6}" y="230" width="5" height="22" rx="2" fill="#fff" opacity="0.4"/>`);
  }
  for (let i = 0; i < 3; i++) {
    const jx = 424 + i * 50;
    s.add(`<ellipse cx="${jx + 14}" cy="238" rx="20" ry="24" fill="${["#e8437a", "#ffd166", "#2fb8a0"][i]}"/><ellipse cx="${jx + 8}" cy="230" rx="6" ry="9" fill="#fff" opacity="0.35"/>`);
  }
  // hanging lanterns
  for (const [lx, ly, lc] of [[78, 216, "#ffb347"], [522, 206, "#ff8fa3"], [470, 332, "#ffd166"], [112, 330, "#7ad7c8"]] as const) {
    s.add(`<line x1="${lx}" y1="${ly - 84}" x2="${lx}" y2="${ly - 24}" stroke="#3a2a3a" stroke-width="2.4"/>`, s.halo(lx, ly, 48, lc, 0.5, 0.35), `<ellipse cx="${lx}" cy="${ly}" rx="17" ry="22" fill="${lc}"/><path d="M${lx - 13} ${ly - 8} Q${lx - 9} ${ly - 18} ${lx} ${ly - 19}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.5"/><rect x="${lx - 10}" y="${ly - 26}" width="20" height="6" rx="2" fill="#5a3040"/><rect x="${lx - 10}" y="${ly + 20}" width="20" height="6" rx="2" fill="#5a3040"/><path d="M${lx} ${ly + 26} L${lx} ${ly + 42}" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/>`);
  }
  // wooden counter across the bottom
  const wood = s.lin([[0, "#a85a44"], [0.5, "#7a3e3a"], [1, "#3e1e2e"]]);
  s.add(`<path d="M0 648 L600 630 L600 800 L0 800 Z" fill="${wood}"/>`);
  s.add(`<path d="M0 648 L600 630 L600 652 L0 670 Z" fill="#c47a58"/>`);
  s.add(`<path d="M0 712 L600 692 M0 764 L600 746 M154 660 L140 800 M342 654 L350 800 M500 644 L522 800" stroke="#3a1c2c" stroke-width="3.4" opacity="0.4"/>`);
  // dragonfruit helper
  const dfruit = (x: number, y: number, r: number, rot = 0, c1 = "#f24a8a", c2 = "#ff9fc0", c3 = "#5cc86a"): string => {
    let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
    g += `<ellipse cx="0" cy="0" rx="${f(r * 0.82)}" ry="${f(r)}" fill="${c1}"/>`;
    g += `<ellipse cx="${f(-r * 0.22)}" cy="${f(-r * 0.3)}" rx="${f(r * 0.34)}" ry="${f(r * 0.42)}" fill="${c2}" opacity="0.65"/>`;
    const scales: Array<[number, number, number]> = [[0, -0.86, -90], [0.62, -0.46, -40], [-0.62, -0.44, -140], [0.74, 0.18, 10], [-0.74, 0.2, 170], [0, 0.6, 90]];
    for (const [dx, dy, ang] of scales) {
      g += `<g transform="translate(${f(dx * r)} ${f(dy * r)}) rotate(${ang})"><path d="M0 0 C${f(r * 0.16)} ${f(-r * 0.26)} ${f(r * 0.48)} ${f(-r * 0.3)} ${f(r * 0.62)} ${f(-r * 0.08)} C${f(r * 0.38)} ${f(r * 0.16)} ${f(r * 0.14)} ${f(r * 0.16)} 0 0 Z" fill="${c3}"/><path d="M${f(r * 0.18)} ${f(-r * 0.08)} Q${f(r * 0.36)} ${f(-r * 0.16)} ${f(r * 0.5)} ${f(-r * 0.08)}" fill="none" stroke="#c8f8a0" stroke-width="${f(Math.max(1.2, r * 0.07))}" stroke-linecap="round" opacity="0.7"/></g>`;
    }
    g += `<ellipse cx="${f(-r * 0.34)}" cy="${f(-r * 0.42)}" rx="${f(r * 0.12)}" ry="${f(r * 0.28)}" fill="#fff" opacity="0.4" transform="rotate(-24 ${f(-r * 0.34)} ${f(-r * 0.42)})"/>`;
    g += `</g>`;
    return g;
  };
  // back row of dragonfruits behind dragon
  s.add(dfruit(188, 520, 34, -18), dfruit(414, 516, 34, 16), dfruit(246, 494, 28, -8), dfruit(358, 492, 29, 10), dfruit(300, 500, 30, 0));
  // --- DRAGON (peeking from basket) ---
  s.add(s.halo(300, 420, 220, "#ffc8dc", 0.34, 0.42));
  let drg = `<g transform="translate(300 456)">`;
  // wings peeking
  drg += `<path d="M-50 -64 C-110 -110 -142 -86 -128 -42 C-112 -58 -94 -48 -84 -28 C-72 -46 -58 -40 -50 -64 Z" fill="#e8437a"/>`;
  drg += `<path d="M-78 -78 C-110 -92 -126 -78 -122 -54" fill="none" stroke="#ffb0c8" stroke-width="4" opacity="0.7"/>`;
  drg += `<path d="M50 -64 C110 -110 142 -86 128 -42 C112 -58 94 -48 84 -28 C72 -46 58 -40 50 -64 Z" fill="#e8437a"/>`;
  drg += `<path d="M78 -78 C110 -92 126 -78 122 -54" fill="none" stroke="#ffb0c8" stroke-width="4" opacity="0.7"/>`;
  // body/shoulders
  drg += `<ellipse cx="0" cy="34" rx="76" ry="74" fill="#f24a8a"/>`;
  drg += `<ellipse cx="0" cy="48" rx="42" ry="44" fill="#ffd0dc"/>`;
  // green-tipped scales on shoulders
  for (const [sx, sy, sa] of [[-62, 8, -150], [62, 8, -30], [-50, -8, -120], [50, -8, -60], [-72, 38, 170], [72, 38, 10]] as const) {
    drg += `<g transform="translate(${sx} ${sy}) rotate(${sa})"><path d="M0 0 C10 -16 28 -20 38 -8 C24 6 10 6 0 0 Z" fill="#5cc86a"/><path d="M10 -4 Q22 -12 32 -6" fill="none" stroke="#c8f8a0" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/></g>`;
  }
  // head
 drg += `<ellipse cx="0" cy="-48" rx="64" ry="56" fill="#f24a8a"/>`;
  drg += `<ellipse cx="0" cy="-60" rx="54" ry="40" fill="#ff7fae"/>`;
  // snout
  drg += `<ellipse cx="0" cy="-26" rx="42" ry="29" fill="#ffc0d2"/>`;
  drg += `<ellipse cx="-14" cy="-32" rx="4.8" ry="6" fill="#c8406a"/><ellipse cx="14" cy="-32" rx="4.8" ry="6" fill="#c8406a"/>`;
  drg += smile(0, -20, 22, "#9a2c50", 3.8, 0.9);
  drg += `<path d="M-12 -14 Q0 -6 12 -14 Q0 -10 -12 -14 Z" fill="#fff6f0" opacity="0.9"/>`;
  drg += eye(-27, -52, 15, "#1f4e4a") + eye(27, -52, 15, "#1f4e4a");
  drg += `<path d="M-42 -72 Q-28 -80 -14 -70 M42 -72 Q28 -80 14 -70" fill="none" stroke="#b02c60" stroke-width="4" stroke-linecap="round"/>`;
  drg += blush(-44, -36, 13, "#ff5a7a", 0.5) + blush(44, -36, 13, "#ff5a7a", 0.5);
  // two little green horns / leaf crest
  drg += `<path d="M-34 -94 C-46 -122 -34 -138 -18 -114 C-16 -104 -24 -96 -34 -94 Z" fill="#5cc86a"/><path d="M34 -94 C46 -122 34 -138 18 -114 C16 -104 24 -96 34 -94 Z" fill="#5cc86a"/>`;
  drg += `<path d="M-6 -102 C-14 -134 0 -150 6 -128 C14 -146 28 -132 18 -102 Z" fill="#72d87c"/><path d="M0 -104 L2 -130" stroke="#c8f8a0" stroke-width="2.8" stroke-linecap="round" opacity="0.7"/>`;
  // green scales on head
  for (const [sx, sy, sa] of [[-54, -74, -140], [54, -74, -40], [-48, -94, -110], [48, -92, -70]] as const) {
    drg += `<g transform="translate(${sx} ${sy}) rotate(${sa})"><path d="M0 0 C8 -13 23 -16 31 -6 C20 5 8 5 0 0 Z" fill="#5cc86a"/></g>`;
  }
  // tiny nostrils puffs
  drg += `<path d="M-52 -24 Q-66 -32 -74 -24 M52 -24 Q66 -32 74 -24" fill="none" stroke="#ffb8cc" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`;
  // raised waving paw right
  drg += `<path d="M56 14 C96 8 112 -14 114 -44" fill="none" stroke="#f24a8a" stroke-width="26" stroke-linecap="round"/>`;
  drg += `<ellipse cx="114" cy="-54" rx="19" ry="18" fill="#ff7fae"/><circle cx="102" cy="-66" r="6" fill="#ffc0d2"/><circle cx="114" cy="-72" r="6" fill="#ffc0d2"/><circle cx="126" cy="-66" r="6" fill="#ffc0d2"/>`;
  // left paw gripping rim
  drg += `<ellipse cx="-72" cy="54" rx="19" ry="16" fill="#ff7fae" transform="rotate(18 -72 54)"/><path d="M-84 46 Q-76 62 -62 56" fill="none" stroke="#c8406a" stroke-width="2.6" opacity="0.55"/>`;
  drg += `</g>`;
  s.add(drg);
  // front basket
  let basket = `<g transform="translate(300 648)">`;
  basket += `<ellipse cx="0" cy="-96" rx="146" ry="62" fill="#f24a8a"/>`;
  basket += `<ellipse cx="0" cy="-96" rx="146" ry="62" fill="${s.radAt([[0, "transparent"], [1, "#a82c5c"]], 0, -96, 150)}" opacity="0.3"/>`;
  basket += `<path d="M-130 -56 Q-118 62 -84 78 L84 78 Q118 62 130 -56 Z" fill="${s.lin([[0, "#e0a060"], [0.5, "#b8743e"], [1, "#7a462c"]], 0, 0, 0, 1)}"/>`;
  basket += `<path d="M-126 -38 L126 -38 M-122 -14 L122 -14 M-114 12 L114 12 M-100 38 L100 38 M-84 62 L84 62" fill="none" stroke="#7a462c" stroke-width="3.6" opacity="0.6"/>`;
  for (let i = -4; i <= 4; i++) {
    basket += `<path d="M${i * 27} -56 Q${i * 24} 10 ${i * 20} 76" fill="none" stroke="#7a462c" stroke-width="3.2" opacity="0.45"/>`;
  }
  basket += `<path d="M-138 -62 Q0 -96 138 -62 L132 -38 Q0 -68 -132 -38 Z" fill="#f0b878"/>`;
  basket += `<path d="M-132 -46 Q0 -76 132 -46" fill="none" stroke="#8a5430" stroke-width="4" opacity="0.55"/>`;
  basket += `</g>`;
  s.add(basket);
  // dragonfruits overflowing in front of dragon lower / in basket
  s.add(dfruit(196, 596, 38, -24), dfruit(408, 592, 38, 22), dfruit(246, 622, 34, -8), dfruit(354, 624, 34, 12), dfruit(300, 640, 36, 0));
  // fruit leaves and sparkles around basket
  s.add(leaf(174, 580, 28, -140, "#5cc86a", "#c8f8a0"), leaf(428, 580, 28, -40, "#5cc86a", "#c8f8a0"), leaf(300, 674, 26, 80, "#72d87c", "#c8f8a0"));
  // left crate with mangoes & oranges
  s.add(`<g transform="translate(72 704)">`);
  s.add(`<rect x="-58" y="-48" width="116" height="58" rx="8" fill="#a8643c"/><path d="M-58 -22 L58 -22 M-42 -48 L-42 10 M42 -48 L42 10" stroke="#6a3a28" stroke-width="3.4" opacity="0.6"/>`);
  for (const [fx, fy, fr, fc] of [[-36, -44, 22, "#ffb347"], [-8, -56, 24, "#ffd166"], [22, -50, 23, "#ff8f4a"], [46, -38, 19, "#ffd166"], [-28, -64, 17, "#ff8f4a"], [12, -72, 18, "#ffb347"]] as const) {
    s.add(`<circle cx="${fx}" cy="${fy}" r="${fr}" fill="${fc}"/><ellipse cx="${fx - fr * 0.3}" cy="${fy - fr * 0.34}" rx="${fr * 0.24}" ry="${fr * 0.34}" fill="#fff6c8" opacity="0.55"/>`, leaf(fx + 2, fy - fr * 0.76, 18, -34, "#5cc86a", "#c8f8a0"));
  }
  s.add(`</g>`);
  // right basket with starfruit & kiwi
  s.add(`<g transform="translate(534 696)">`);
  s.add(`<path d="M-46 -40 Q-42 26 -30 34 L30 34 Q42 26 46 -40 Z" fill="#c58a52"/><path d="M-42 -16 L42 -16 M-36 10 L36 10" stroke="#8a5a34" stroke-width="3" opacity="0.6"/>`);
  const starfruit = (x: number, y: number, r: number, rot: number): string => {
    const pts: string[] = [];
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? r : r * 0.46;
      const a = ((rot + i * 36) * Math.PI) / 180;
      pts.push(`${f(x + Math.cos(a) * rr)},${f(y + Math.sin(a) * rr)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="#ffd94a"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.22)}" fill="#fff3b0" opacity="0.7"/>`;
  };
  s.add(starfruit(-18, -48, 24, 8), starfruit(18, -44, 24, 24), starfruit(0, -68, 22, 0));
  s.add(`<circle cx="-2" cy="-22" r="15" fill="#8a9a4a"/><ellipse cx="-2" cy="-22" rx="8" ry="11" fill="#c8d878"/><circle cx="-2" cy="-22" r="3" fill="#5a6a2a"/>`);
  s.add(`</g>`);
  // foreground dragonfruit on counter: whole + halved
  s.add(dfruit(86, 752, 40, -12), dfruit(196, 780, 24, 16, "#e8437a", "#ff9fc0"));
  s.add(`<g transform="translate(506 756)">` + `<ellipse cx="0" cy="0" rx="44" ry="34" fill="#f24a8a"/><ellipse cx="0" cy="-2" rx="34" ry="25" fill="#fff6ec"/><ellipse cx="0" cy="-2" rx="34" ry="25" fill="none" stroke="#ffd6e0" stroke-width="3"/>` + scatter(1445, 22, [-24, -14, 24, 12], ["#2c2438", "#4a3a52"], 1.4, 2.6, 0.75, 0.95) + `<path d="M-40 -10 C-34 -42 -6 -52 16 -40 C28 -34 30 -18 20 -6 C0 -22 -22 -20 -40 -10 Z" fill="#5cc86a"/></g>`);
  // hanging painted fruit garland / little flags in back
  s.add(`<path d="M142 300 Q210 342 278 304" fill="none" stroke="#3a2a3a" stroke-width="2.4" opacity="0.65"/>`);
  for (let i = 0; i < 5; i++) {
    const fx = 156 + i * 26;
    const fy = 316 + Math.sin((i / 4) * Math.PI) * 12;
    s.add(`<path d="M${fx - 9} ${fy} L${fx + 9} ${fy} L${fx} ${fy + 24} Z" fill="${stripeCols[(i + 1) % 5]}"/>`);
  }
  // sparkles, fruit flies, dust
  s.add(dust(1446, 32, [60, 300], [540, 680], 80, ["#ffe6a8", "#ffd0e4", "#c8f8e8"], { rMax: 2.8, sparkle: 0.38, oMin: 0.4, oMax: 0.95 }));
  s.add(sparkle(142, 430, 8, "#fff1c4", 0.9), sparkle(466, 410, 7, "#ffd6e4", 0.9), sparkle(250, 362, 6, "#fff1c4", 0.85));
  s.vignette(0.35, "#081e2a");
}

/* ================================================================== */
/* 145 — The Three-Headed Puppy                                        */
/* ================================================================== */

export function card145(s: Scene): void {
  const sky = s.lin([[0, "#5fb8e8"], [0.4, "#96dcf2"], [0.78, "#d8f2e8"], [1, "#fff2c8"]]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(504, 108, 190, "#fff2b0", 0.62, 0.3), s.halo(300, 700, 280, "#ffe6a0", 0.28, 0.45));
  s.add(`<circle cx="504" cy="108" r="46" fill="#fff4c4" filter="${s.glow(8, 2)}"/>`);
  s.add(cloud(110, 152, 190, "#ffffff", 0.92), cloud(330, 96, 140, "#fffdf8", 0.86), cloud(486, 208, 160, "#ffffff", 0.75), cloud(58, 300, 150, "#fff8f4", 0.6));
  s.add(gull(204, 190, 0.7, "#fffdf8", 0.9, 3), gull(246, 170, 0.5, "#fffdf8", 0.85, 3), gull(390, 240, 0.55, "#fffdf8", 0.8, 3));
  // distant hills
  s.add(ridge([[0, 492], [110, 452], [240, 478], [350, 440], [470, 476], [600, 448]], s.lin([[0, "#7cc08a"], [1, "#5a9e82"]]), 820, { opacity: 0.9 }));
  s.add(ridge([[0, 548], [120, 514], [250, 540], [390, 508], [520, 538], [600, 520]], s.lin([[0, "#69b070"], [1, "#458a60"]]), 820));
  // large park trees
  s.add(roundTree(62, 636, 180, 96, "#6b4636", "#3f8a5a", "#8fd68a", "#ff9fb8"));
  s.add(roundTree(558, 630, 166, 92, "#6b4636", "#3a8258", "#8ad084", "#ffd166"));
  s.add(roundTree(152, 588, 96, 56, "#6b4636", "#54a06a", "#a4e09a", "#ff9fb8"));
  // white picket fence behind pup
  for (let i = 0; i < 15; i++) {
    const fx = 12 + i * 41;
    s.add(`<path d="M${fx} 566 L${fx} 518 L${fx + 8} 506 L${fx + 16} 518 L${fx + 16} 566 Z" fill="#fff8ec"/><path d="M${fx + 12} 566 L${fx + 16} 566 L${fx + 16} 522 L${fx + 12} 526 Z" fill="#e0d0c0" opacity="0.6"/>`);
  }
  s.add(`<rect x="0" y="532" width="600" height="9" fill="#fff2e0"/><rect x="0" y="554" width="600" height="8" fill="#f0e0cc"/>`);
  // park bench in background right
  s.add(`<g transform="translate(474 588)"><rect x="-54" y="-38" width="108" height="10" rx="4" fill="#b87448"/><rect x="-54" y="-22" width="108" height="10" rx="4" fill="#c88458"/><rect x="-48" y="-44" width="8" height="62" fill="#8a5434"/><rect x="40" y="-44" width="8" height="62" fill="#8a5434"/></g>`);
  // lawn
  s.add(ridge([[0, 600], [130, 572], [260, 590], [400, 566], [530, 590], [600, 578]], s.lin([[0, "#5bae62"], [0.5, "#3f9152"], [1, "#2c7248"]]), 820));
  s.add(`<path d="M0 700 Q160 654 320 676 Q470 698 600 660 L600 820 L0 820 Z" fill="${s.lin([[0, "#4fa05c"], [1, "#286844"]])}" opacity="0.85"/>`);
  // path curving behind puppy
  s.add(`<path d="M248 592 C220 614 296 640 260 678 C232 706 150 738 136 800 L328 800 C300 750 340 716 362 684 C390 646 322 622 282 592 Z" fill="${s.linAt([[0, "#ffe2b0", 0.85], [1, "#d6a878", 0.65]], 260, 590, 250, 800)}"/>`);
  // background flowers
  const bgFlowers: Array<[number, number, number, number, string, string]> = [[44, 656, 36, 9, "#fff3cf", "#ffd166"], [104, 622, 30, 8, "#ff9fb8", "#ffe08a"], [540, 642, 36, 9, "#ffd166", "#e8933a"], [500, 616, 28, 8, "#fff3cf", "#ffc85a"], [194, 608, 26, 7, "#c4b2ff", "#ffe08a"], [412, 612, 28, 7, "#ff9fb8", "#ffe08a"]];
  for (const [fx, fy, fh, fr, fp, fc] of bgFlowers) s.add(wildflower(fx, fy, fh, fr, fp, fc, "#2f7248", 7, (fx % 11) - 5));
  // --- THREE-HEADED PUPPY ---
  s.add(ellipse(312, 708, 162, 26, "#22543c", 'opacity="0.42"'));
  s.add(s.halo(312, 566, 260, "#fff0b8", 0.36, 0.42));
  const furG = s.lin([[0, "#ffd58a"], [0.45, "#f2b25a"], [1, "#c47a3a"]], 0, 0, 0, 1);
  const furLight = s.lin([[0, "#fff0c8"], [1, "#f2c078"]], 0, 0, 0, 1);
  let pup = `<g transform="translate(306 568)">`;
  // tail wagging
  pup += `<path d="M108 -24 C152 -38 184 -68 176 -104 C172 -122 150 -120 148 -102 C146 -88 158 -84 164 -94" fill="none" stroke="${furG}" stroke-width="26" stroke-linecap="round"/>`;
  pup += `<path d="M118 -28 C156 -42 182 -68 176 -98" fill="none" stroke="#fff0c8" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`;
  pup += `<path d="M150 -128 Q176 -112 196 -128 M154 -104 Q182 -92 202 -104" fill="none" stroke="#fff6d8" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`;
  // bounding legs behind body
  pup += `<path d="M-70 10 C-110 24 -144 34 -166 58" fill="none" stroke="#d99448" stroke-width="30" stroke-linecap="round"/>`;
  pup += `<ellipse cx="-172" cy="62" rx="20" ry="13" fill="#8f5a34" transform="rotate(28 -172 62)"/>`;
  pup += `<path d="M-52 28 C-74 54 -92 78 -110 92" fill="none" stroke="#c98542" stroke-width="28" stroke-linecap="round"/>`;
  pup += `<ellipse cx="-116" cy="96" rx="15" ry="19" fill="#8f5a34" transform="rotate(-38 -116 96)"/>`;
  // body bean
  pup += `<ellipse cx="0" cy="8" rx="122" ry="64" fill="${furG}"/>`;
  pup += `<ellipse cx="-8" cy="34" rx="92" ry="34" fill="#fff0c8" opacity="0.85"/>`;
  pup += `<path d="M-96 14 C-50 -14 50 -14 100 10" fill="none" stroke="#b87438" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`;
  // front legs bounding toward ball
  pup += `<path d="M52 34 C84 26 116 10 144 4" fill="none" stroke="${furG}" stroke-width="30" stroke-linecap="round"/>`;
  pup += `<ellipse cx="150" cy="2" rx="20" ry="14" fill="#f8d8a0" transform="rotate(-12 150 2)"/>`;
  pup += `<path d="M68 46 C100 52 130 50 160 42" fill="none" stroke="#e8a858" stroke-width="28" stroke-linecap="round"/>`;
  pup += `<ellipse cx="166" cy="40" rx="20" ry="13" fill="#f8d8a0" transform="rotate(8 166 40)"/>`;
  // leashes backdrop loops (drawn before heads, over body)
  const leashRed = "M-96 -42 C-160 -18 -152 -84 -96 -104 C-40 -124 6 -84 -30 -56";
  const leashTeal = "M-18 -98 C-86 -150 -118 -72 -60 -36 C-8 -4 46 -52 18 -82";
  const leashYellow = "M62 -72 C128 -110 156 -34 104 4 C64 34 20 16 34 -18 C44 -42 82 -40 104 -16 C130 12 164 32 204 26";
  s.add(strokePath(leashRed, "#e85a6a", 6, 'opacity="0.95"'), strokePath(leashRed, "#ffb0b8", 2, 'opacity="0.6"'));
  s.add(strokePath(leashTeal, "#2fa8a0", 6, 'opacity="0.95"'), strokePath(leashTeal, "#a8f0e8", 2, 'opacity="0.6"'));
  s.add(strokePath(leashYellow, "#f2b23a", 6, 'opacity="0.95"'), strokePath(leashYellow, "#fff0b0", 2, 'opacity="0.6"'));
  s.add(`<circle cx="-100" cy="-44" r="9" fill="#ffd166" stroke="#b8732a" stroke-width="3"/><circle cx="-22" cy="-98" r="9" fill="#ffd166" stroke="#b8732a" stroke-width="3"/><circle cx="62" cy="-74" r="9" fill="#ffd166" stroke="#b8732a" stroke-width="3"/>`);
  // HEAD HELPER
  const head = (hx: number, hy: number, rot: number, fur: string, ear: string, collar: string, patch: boolean, tongue = true): string => {
    let g = `<g transform="translate(${hx} ${hy}) rotate(${rot})">`;
    // floppy ears behind
    g += `<path d="M-38 -28 C-78 -42 -92 -4 -72 28 C-58 40 -42 24 -38 4 Z" fill="${ear}"/>`;
    g += `<path d="M38 -30 C74 -46 92 -10 74 22 C60 36 44 20 40 2 Z" fill="${ear}"/>`;
    // neck
    g += `<path d="M-24 34 L-20 66 L24 66 L26 32 Z" fill="${fur}"/>`;
    // head
    g += `<ellipse cx="0" cy="0" rx="58" ry="52" fill="${fur}"/>`;
    if (patch) g += `<ellipse cx="-24" cy="-16" rx="24" ry="22" fill="${ear}" opacity="0.85"/>`;
    // muzzle
    g += `<ellipse cx="0" cy="18" rx="36" ry="28" fill="#fff4e0"/>`;
    // eyes happy
    g += eye(-24, -10, 11, "#3a2440") + eye(24, -10, 11, "#3a2440");
    g += `<path d="M-37 -26 Q-24 -34 -12 -26 M12 -26 Q24 -34 37 -26" fill="none" stroke="${ear}" stroke-width="3.6" stroke-linecap="round" opacity="0.75"/>`;
    // nose
    g += `<ellipse cx="0" cy="8" rx="12" ry="9" fill="#3a2638"/><ellipse cx="-3" cy="5" rx="4" ry="2.6" fill="#fff" opacity="0.55"/>`;
    // open smile + tongue
    g += `<path d="M-22 22 Q0 44 22 22 Q0 32 -22 22 Z" fill="#7a3644"/>`;
    if (tongue) g += `<path d="M-8 30 Q-10 52 2 54 Q12 50 8 30 Z" fill="#ff8fa3"/><path d="M0 34 L0 48" stroke="#e06a82" stroke-width="2.2" stroke-linecap="round"/>`;
    g += `<path d="M-22 22 Q0 34 22 22" fill="none" stroke="#5a2c38" stroke-width="3.2" stroke-linecap="round"/>`;
    g += blush(-40, 8, 10, "#ff8f8a", 0.55) + blush(40, 8, 10, "#ff8f8a", 0.55);
    // collar
    g += `<path d="M-28 48 Q0 64 28 46 L26 58 Q0 76 -26 60 Z" fill="${collar}"/>`;
    g += `<circle cx="0" cy="68" r="8" fill="#ffd166" stroke="#c8923a" stroke-width="2.6"/><circle cx="0" cy="68" r="3" fill="#fff3c4"/>`;
    g += `</g>`;
    return g;
  };
  // Three heads, layered back-to-front
  pup += head(-72, -86, -16, furG, "#c47a3a", "#e85a6a", false, true);
  pup += head(66, -82, 15, "#f6c678", "#b8743a", "#f2b23a", true, true);
  pup += head(-4, -114, 0, "#fff0c8", "#d99448", "#2fa8a0", false, true);
  // little neck fur tufts for center
  pup += `<path d="M-40 -146 Q-30 -162 -18 -150 M16 -152 Q30 -164 42 -148 M-2 -158 Q6 -172 16 -158" fill="none" stroke="#fff6e0" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
  pup += `</g>`;
  s.add(pup);
  // leash from right head toward foreground post? tied to small wooden stake bottom left
  s.add(strokePath("M130 474 C90 460 50 486 66 532 C80 572 34 596 28 626", "#e85a6a", 6), strokePath("M130 474 C90 460 50 486 66 532 C80 572 34 596 28 626", "#ffb0b8", 2, 'opacity="0.55"'));
  s.add(`<g transform="translate(26 634) rotate(-6)"><rect x="-10" y="-28" width="20" height="42" rx="6" fill="#b87448"/><ellipse cx="0" cy="16" rx="22" ry="8" fill="#7a4a30" opacity="0.65"/><circle cx="0" cy="-20" r="7" fill="#e0a468"/></g>`);
  // red ball foreground right
  s.add(ellipse(472, 740, 44, 11, "#1e4e38", 'opacity="0.45"'));
  s.add(s.halo(470, 706, 84, "#ff8a8a", 0.5, 0.38));
  const ball = s.radAt([[0, "#ff8a7a"], [0.55, "#e83a48"], [1, "#a8203a"]], 460, 690, 46, 452, 680);
  s.add(`<circle cx="470" cy="704" r="38" fill="${ball}"/>`);
  s.add(`<path d="M438 684 Q470 700 504 682 M438 722 Q470 708 502 722" fill="none" stroke="#ffd6c8" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`);
  s.add(`<ellipse cx="454" cy="686" rx="9" ry="13" fill="#fff" opacity="0.5" transform="rotate(-26 454 686)"/>`);
  s.add(`<path d="M414 730 Q398 712 402 692 M420 744 Q400 734 392 718" fill="none" stroke="#fff6e0" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`);
  // little grass bits and flowers foreground
  s.add(grassTuft(36, 794, 54, "#235e40"), grassTuft(566, 796, 56, "#235e40"), grassTuft(112, 772, 36, "#2c6c48"), grassTuft(390, 780, 34, "#2c6c48"), grassTuft(548, 752, 34, "#2c6c48"));
  const fgF: Array<[number, number, number, number, string, string, number]> = [[74, 752, 42, 12, "#fff3cf", "#ffd166", -4], [140, 792, 34, 10, "#ff9fb8", "#ffe08a", 3], [544, 774, 46, 12, "#c4b2ff", "#ffe08a", 4], [330, 796, 32, 9, "#ffd166", "#e8933a", -2], [248, 776, 30, 9, "#fff3cf", "#ffb347", 3]];
  for (const [fx, fy, fh, fr, fp, fc, fl] of fgF) s.add(wildflower(fx, fy, fh, fr, fp, fc, "#286646", 7, fl, fx % 17));
  // butterflies
  const butterfly = (bx: number, by: number, sc: number, c1: string, c2: string, rot: number): string =>
    `<g transform="translate(${bx} ${by}) rotate(${rot}) scale(${sc})"><path d="M0 0 C-22 -26 -40 -14 -26 4 C-18 14 -6 8 0 0 Z" fill="${c1}"/><path d="M0 0 C22 -26 40 -14 26 4 C18 14 6 8 0 0 Z" fill="${c1}"/><path d="M0 4 C-16 18 -26 26 -12 26 C-4 26 0 14 0 4 Z" fill="${c2}"/><path d="M0 4 C16 18 26 26 12 26 C4 26 0 14 0 4 Z" fill="${c2}"/><ellipse cx="0" cy="4" rx="3.4" ry="12" fill="#4a3038"/><circle cx="-12" cy="-8" r="4" fill="#fff" opacity="0.4"/><circle cx="12" cy="-8" r="4" fill="#fff" opacity="0.4"/></g>`;
  s.add(butterfly(118, 420, 1.1, "#ffb347", "#ffd166", -18), butterfly(494, 470, 0.9, "#ff9fc4", "#ffd1e0", 16), butterfly(170, 690, 0.8, "#c4a8ff", "#e6d8ff", 10));
  // grass & petals flying
  s.add(dust(1452, 30, [40, 300], [560, 740], 90, ["#fff3c4", "#ffd1e0", "#ffffff"], { rMax: 2.8, sparkle: 0.34, oMin: 0.4, oMax: 0.9 }));
  s.vignette(0.3, "#123a30");
}

/* ================================================================== */
/* 146 — The Yeti's Snowman                                            */
/* ================================================================== */

export function card146(s: Scene): void {
  const sky = s.lin([[0, "#131c50"], [0.3, "#283a82"], [0.6, "#5c5cb0"], [0.82, "#b47aa8"], [1, "#f4b0a0"]]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(300, 500, 300, "#ffd0a8", 0.32, 0.4), s.halo(92, 110, 150, "#fff2c8", 0.4, 0.3));
  s.add(starfield(1461, 58, [0, 0, 600, 360], ["#fff8e8", "#e0e8ff", "#ffe4c0"], { sparkle: 0.24, sparkleR: 4.2, rMax: 1.8, oMin: 0.35, oMax: 0.95 }));
  // crescent moon
  s.add(crescent(92, 108, 38, "#fff4d4", -28), sparkle(144, 84, 7, "#fff6dc", 0.9));
  // aurora ribbons
  s.add(`<path d="M0 190 C120 120 220 220 340 160 C430 116 520 156 600 118" fill="none" stroke="#7af0c8" stroke-width="26" stroke-linecap="round" opacity="0.34" filter="${s.blur(9)}"/>`);
  s.add(`<path d="M0 240 C140 176 250 260 380 198 C470 156 540 196 600 164" fill="none" stroke="#b88aff" stroke-width="20" stroke-linecap="round" opacity="0.3" filter="${s.blur(9)}"/>`);
  s.add(`<path d="M10 170 C130 104 230 196 350 138" fill="none" stroke="#d6fff0" stroke-width="3" stroke-linecap="round" opacity="0.35"/>`);
  // mountain layers
  s.add(ridge([[0, 492], [90, 392], [176, 452], [264, 352], [360, 442], [448, 378], [536, 454], [600, 414]], s.lin([[0, "#4e5a9e"], [1, "#2c346e"]]), 820));
  // snow caps on far peaks
  s.add(`<path d="M264 352 L232 398 L252 390 L264 406 L280 386 L300 396 Z" fill="#e8ecff" opacity="0.92"/>`);
  s.add(`<path d="M90 392 L62 432 L82 424 L94 442 L110 420 L128 430 Z" fill="#e4e8ff" opacity="0.9"/>`);
  s.add(`<path d="M448 378 L422 414 L440 408 L452 422 L466 404 L486 414 Z" fill="#e4e8ff" opacity="0.9"/>`);
  s.add(`<path d="M536 454 L516 480 L532 476 L540 488 L550 474 L566 482 Z" fill="#dce2ff" opacity="0.85"/>`);
  s.add(ridge([[0, 560], [110, 486], [220, 538], [330, 470], [450, 542], [552, 492], [600, 518]], s.lin([[0, "#3c4688"], [1, "#20285e"]]), 820));
  s.add(`<path d="M110 486 L82 520 L102 514 L114 530 L128 510 L146 518 Z" fill="#f0f2ff" opacity="0.9"/><path d="M330 470 L300 510 L322 502 L334 520 L350 498 L372 508 Z" fill="#f0f2ff" opacity="0.9"/><path d="M552 492 L530 522 L546 518 L556 530 L568 514 L584 522 Z" fill="#e8ecff" opacity="0.85"/>`);
  // snow-covered pines mid
  s.add(pine(42, 656, 200, "#162254", 0.95, "#d8e4ff"), pine(562, 648, 206, "#162254", 0.95, "#d8e4ff"), pine(112, 626, 126, "#1c2a60", 0.92, "#cfdcff"), pine(494, 618, 130, "#1c2a60", 0.92, "#cfdcff"));
  // snow ground
  const snowG = s.lin([[0, "#f2f4ff"], [0.4, "#c8d4f6"], [1, "#7c90cc"]]);
  s.add(`<path d="M0 648 Q130 604 260 634 Q390 662 500 624 Q560 606 600 622 L600 820 L0 820 Z" fill="${snowG}"/>`);
  s.add(`<path d="M0 730 Q140 692 300 718 Q450 742 600 706 L600 820 L0 820 Z" fill="${s.lin([[0, "#a8b8e8"], [1, "#6478b8"]])}" opacity="0.85"/>`);
  s.add(`<path d="M20 692 Q130 660 250 680 M368 688 Q478 664 584 682" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`);
  // warm glow between friends
  s.add(s.halo(300, 620, 230, "#ffe0a8", 0.4, 0.42));
  // --- YETI ---
  let yeti = `<g transform="translate(208 684)">`;
  // feet
  yeti += `<ellipse cx="-58" cy="6" rx="52" ry="24" fill="#b4c8ec"/><ellipse cx="48" cy="8" rx="52" ry="24" fill="#a4bce4"/>`;
  yeti += `<ellipse cx="-78" cy="10" rx="14" ry="9" fill="#8aa4d4"/><ellipse cx="-50" cy="16" rx="14" ry="9" fill="#8aa4d4"/><ellipse cx="28" cy="18" rx="14" ry="9" fill="#8aa4d4"/><ellipse cx="56" cy="12" rx="14" ry="9" fill="#8aa4d4"/>`;
  // shaggy body silhouette
  const yetiFur = s.lin([[0, "#ffffff"], [0.45, "#e4eeff"], [1, "#9cb4e0"]], 0, 0, 0, 1);
  yeti += `<path d="M-96 -18 C-124 -62 -112 -122 -88 -152 C-104 -186 -86 -226 -52 -242 C-48 -282 -8 -300 22 -278 C54 -294 86 -264 82 -232 C112 -210 116 -168 96 -140 C124 -102 118 -52 92 -18 C60 14 -60 14 -96 -18 Z" fill="${yetiFur}"/>`;
  // fur tufts edges
  for (const [fx, fy, fr] of [[-102, -74, 24], [-112, -120, 22], [-88, -178, 24], [-70, -230, 22], [88, -96, 24], [102, -138, 22], [74, -212, 24], [50, -268, 22], [-26, -286, 20], [-76, -22, 22], [78, -22, 22]] as const) {
    yeti += `<circle cx="${fx}" cy="${fy}" r="${fr}" fill="${fx < 0 && fy < -200 ? "#f4f8ff" : "#dbe8ff"}" opacity="0.9"/>`;
  }
  yeti += `<ellipse cx="-8" cy="-100" rx="62" ry="76" fill="#c8dcf6" opacity="0.55"/>`;
  // belly fur strokes
  yeti += `<path d="M-30 -150 Q-24 -132 -32 -116 M0 -156 Q4 -134 -2 -118 M28 -148 Q34 -130 26 -114" fill="none" stroke="#9cb4e0" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`;
  // face mask
  yeti += `<ellipse cx="4" cy="-218" rx="52" ry="46" fill="#b8d0f0"/>`;
  yeti += `<ellipse cx="4" cy="-204" rx="42" ry="34" fill="#d6e6fa"/>`;
  // shaggy forehead fringe
  yeti += `<path d="M-48 -246 Q-28 -270 -4 -252 Q18 -274 38 -250 Q52 -256 56 -236 Q30 -252 8 -240 Q-16 -254 -48 -246 Z" fill="#f8fbff"/>`;
  // eyes
  yeti += eye(-16, -224, 11.5, "#2a3a6a") + eye(24, -224, 11.5, "#2a3a6a");
  yeti += `<path d="M-32 -240 Q-16 -248 0 -238 M12 -238 Q26 -248 40 -238" fill="none" stroke="#7b96c8" stroke-width="4.6" stroke-linecap="round"/>`;
  // cheeks & nose
  yeti += blush(-36, -202, 11, "#ff9fb8", 0.55) + blush(44, -202, 11, "#ff9fb8", 0.55);
  yeti += `<ellipse cx="4" cy="-208" rx="10" ry="7.5" fill="#7a96cc"/>`;
  // smile with tiny teeth
  yeti += `<path d="M-24 -188 Q4 -168 32 -188 Q4 -176 -24 -188 Z" fill="#4a3a6a"/>`;
  yeti += `<path d="M-16 -186 L-14 -176 L-8 -183 Z M0 -181 L2 -172 L8 -181 Z M16 -184 L18 -175 L24 -186 Z" fill="#fff" opacity="0.9"/>`;
  // little horns
  yeti += `<path d="M-34 -258 C-42 -282 -24 -292 -16 -268 Z" fill="#ffe0a8"/><path d="M36 -260 C46 -284 28 -294 20 -270 Z" fill="#ffe0a8"/>`;
  // teal scarf around neck
  yeti += `<path d="M-64 -170 Q0 -144 64 -172 Q70 -152 60 -142 Q0 -120 -62 -142 Q-70 -154 -64 -170 Z" fill="#2f9a94"/>`;
  yeti += `<path d="M-54 -160 Q0 -138 56 -162" fill="none" stroke="#a8f0e4" stroke-width="4" stroke-dasharray="8 10" opacity="0.85"/>`;
  yeti += `<path d="M50 -146 C74 -130 86 -106 80 -80 L60 -86 C64 -108 54 -126 38 -138 Z" fill="#2f9a94"/>`;
  yeti += `<path d="M66 -128 Q76 -110 72 -90" fill="none" stroke="#a8f0e4" stroke-width="3.4" stroke-dasharray="6 8" opacity="0.8"/>`;
  // left arm resting/waving
  yeti += `<path d="M-82 -142 C-132 -158 -154 -196 -144 -240" fill="none" stroke="${yetiFur}" stroke-width="42" stroke-linecap="round"/>`;
  yeti += `<ellipse cx="-146" cy="-254" rx="26" ry="24" fill="#e4eeff"/><circle cx="-160" cy="-274" r="9" fill="#e4eeff"/><circle cx="-140" cy="-280" r="9" fill="#e4eeff"/><circle cx="-126" cy="-266" r="9" fill="#e4eeff"/>`;
  // right arm reaching to wrap scarf around snowman
  yeti += `<path d="M84 -142 C128 -142 166 -160 190 -190" fill="none" stroke="${yetiFur}" stroke-width="42" stroke-linecap="round"/>`;
  yeti += `<ellipse cx="200" cy="-198" rx="24" ry="21" fill="#e4eeff"/>`;
  yeti += `</g>`;
  s.add(yeti);
  // --- red scarf being wrapped (from yeti's hand around snowman) ---
  const redScarf = "M202 478 C258 468 300 506 340 516 C388 528 420 496 432 466 C444 438 420 422 398 436";
  s.add(`<g filter="${s.glow(4, 1)}" opacity="0.25">${strokePath(redScarf, "#e8485a", 30)}</g>`);
  s.add(strokePath(redScarf, "#e8485a", 30));
  s.add(strokePath(redScarf, "#fff0c8", 6, 'opacity="0.85" stroke-dasharray="4 18"'));
  s.add(strokePath(redScarf, "#fff", 2.4, 'opacity="0.35" stroke-dasharray="2 12"'));
  // hanging red scarf end
  s.add(`<path d="M396 432 C410 462 414 492 406 520 L430 522 C440 490 438 456 428 432 Z" fill="#e8485a"/>`);
  s.add(`<path d="M408 444 L414 510" stroke="#fff0c8" stroke-width="5" stroke-dasharray="5 15" opacity="0.8" stroke-linecap="round"/>`);
  for (let i = 0; i < 4; i++) s.add(`<path d="M${406 + i * 6} 520 L${402 + i * 8} 536" stroke="#e8485a" stroke-width="4" stroke-linecap="round"/>`);
  // --- SNOWMAN ---
  let snow = `<g transform="translate(408 676)">`;
  snow += `<ellipse cx="0" cy="2" rx="98" ry="22" fill="#4a5a9a" opacity="0.4"/>`;
  const snowBall = s.radAt([[0, "#ffffff"], [0.6, "#e4eeff"], [1, "#b0c4ec"]], -18, -26, 100);
  snow += `<circle cx="0" cy="-58" r="70" fill="${snowBall}"/>`;
  snow += `<circle cx="4" cy="-142" r="52" fill="${snowBall}"/>`;
  snow += `<circle cx="8" cy="-216" r="42" fill="${snowBall}"/>`;
  // snow shading arcs
  snow += `<path d="M-56 -34 Q0 -8 58 -36" fill="none" stroke="#b8c8ee" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
  snow += `<path d="M-40 -118 Q4 -96 46 -120" fill="none" stroke="#b8c8ee" stroke-width="4.4" stroke-linecap="round" opacity="0.6"/>`;
  snow += `<path d="M-20 -188 Q8 -172 34 -190" fill="none" stroke="#b8c8ee" stroke-width="3.6" stroke-linecap="round" opacity="0.55"/>`;
  // coal buttons
  for (const [bx, by] of [[0, -96], [2, -66], [0, -36]] as const) snow += `<circle cx="${bx}" cy="${by}" r="7.5" fill="#26304e"/><circle cx="${bx - 2}" cy="${by - 2}" r="2" fill="#fff" opacity="0.35"/>`;
  // twig arms: left reaches to yeti, right waving
  snow += `<path d="M-48 -144 C-78 -160 -100 -152 -122 -166 M-88 -155 L-98 -176 M-104 -158 L-124 -148" fill="none" stroke="#5a3a2e" stroke-width="7" stroke-linecap="round"/>`;
  snow += `<path d="M50 -144 C82 -158 106 -184 110 -214 M96 -188 L122 -184 M106 -204 L92 -224" fill="none" stroke="#5a3a2e" stroke-width="7" stroke-linecap="round"/>`;
  // coal face
  snow += eye(-8, -224, 7.5, "#26304e") + eye(24, -224, 7.5, "#26304e");
  snow += `<path d="M-4 -240 Q-8 -230 -6 -224 M26 -240 Q30 -230 28 -224" fill="none" stroke="#26304e" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`;
  // carrot nose pointing left-down toward yeti
  snow += `<path d="M4 -212 L-28 -198 L6 -200 Z" fill="#ff9a4a"/><path d="M4 -210 L-22 -199" stroke="#ffd0a0" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>`;
  // coal smile
  const smilePts: Array<[number, number]> = [[-12, -192], [-4, -184], [8, -182], [20, -184], [30, -192]];
  for (const [px, py] of smilePts) snow += `<circle cx="${px}" cy="${py}" r="4.2" fill="#26304e"/>`;
  // rosy cheeks
  snow += `<circle cx="-16" cy="-204" r="8" fill="#ffb0c0" opacity="0.55"/><circle cx="32" cy="-204" r="8" fill="#ffb0c0" opacity="0.55"/>`;
  // top hat
  snow += `<path d="M-28 -252 L-24 -318 Q8 -328 38 -314 L38 -250 Z" fill="#232c52"/>`;
  snow += `<path d="M-28 -252 L-24 -270 Q8 -280 38 -266 L38 -250 Z" fill="#2f8a8e"/>`;
  snow += `<path d="M-26 -276 Q8 -288 38 -276" fill="none" stroke="#a8f0e4" stroke-width="3.4" opacity="0.75"/>`;
  snow += `<ellipse cx="6" cy="-250" rx="48" ry="12" fill="#2c3662"/>`;
  snow += `<path d="M-28 -318 Q8 -330 38 -314" fill="none" stroke="#e8f0ff" stroke-width="7" stroke-linecap="round" opacity="0.85"/>`;
  // holly sprig on hat
  snow += leaf(28, -266, 22, -30, "#4faa6a", "#c8f0b0") + leaf(28, -266, 20, 40, "#3f8f5a", "#c8f0b0") + `<circle cx="28" cy="-266" r="5" fill="#e8485a"/><circle cx="34" cy="-260" r="4.6" fill="#e8485a"/>`;
  // red scarf wrap on snowman neck (front layer)
  snow += `<path d="M-34 -186 Q8 -166 48 -184 Q52 -166 44 -158 Q6 -142 -34 -162 Q-42 -174 -34 -186 Z" fill="#e8485a"/>`;
  snow += `<path d="M-28 -178 Q8 -160 44 -176" fill="none" stroke="#fff0c8" stroke-width="4" stroke-dasharray="7 12" opacity="0.9"/>`;
  snow += `</g>`;
  s.add(snow);
  // --- warm lantern planted in snow ---
  s.add(s.halo(514, 704, 80, "#ffd27a", 0.65, 0.35));
  s.add(`<path d="M512 716 L512 744" stroke="#5a3a2e" stroke-width="4" stroke-linecap="round"/>`, `<rect x="496" y="686" width="34" height="42" rx="8" fill="#ffcf6b" filter="${s.glow(5, 2)}"/>`, `<rect x="496" y="686" width="34" height="42" rx="8" fill="none" stroke="#8a5a3e" stroke-width="4"/>`, `<path d="M494 686 Q513 670 532 686 Z" fill="#8a5a3e"/><rect x="492" y="724" width="42" height="8" rx="3" fill="#8a5a3e"/><path d="M506 730 L520 730 L524 742 L502 742 Z" fill="#8a5a3e"/>`, `<ellipse cx="513" cy="704" rx="7" ry="10" fill="#fff3c0"/>`);
  // small footprints in foreground snow
  for (let i = 0; i < 5; i++) {
    const fx = 72 + i * 38;
    const fy = 770 - i * 6;
    s.add(`<ellipse cx="${fx}" cy="${fy}" rx="10" ry="5" fill="#6a80bc" opacity="0.35" transform="rotate(${i % 2 === 0 ? -8 : 8} ${fx} ${fy})"/>`);
  }
  // snow flurries
  s.add(scatter(1462, 70, [10, 20, 590, 760], ["#ffffff", "#e0ecff", "#fff6e8"], 1.4, 4.2, 0.45, 0.95));
  s.add(sparkle(112, 566, 6, "#fff6dc", 0.9), sparkle(520, 566, 6, "#fff6dc", 0.85), sparkle(300, 360, 7, "#fff3d0", 0.85), sparkle(236, 300, 5, "#fff6dc", 0.75));
  // snow tufts & little sprigs foreground
  s.add(`<ellipse cx="60" cy="782" rx="70" ry="26" fill="#e8f0ff" opacity="0.65"/><ellipse cx="552" cy="780" rx="74" ry="26" fill="#e8f0ff" opacity="0.6"/>`);
  s.add(`<path d="M126 688 Q138 668 152 684 M136 690 Q150 676 160 694" fill="none" stroke="#7ea070" stroke-width="4" stroke-linecap="round"/>`);
  for (let i = 0; i < 3; i++) s.add(`<circle cx="${130 + i * 9}" cy="${680 - (i % 2) * 6}" r="5" fill="#e8485a"/>`);
  s.vignette(0.38, "#0a1236");
}

/* ================================================================== */
/* 147 — The Merpony's Tidepool                                        */
/* ================================================================== */

export function card147(s: Scene): void {
  const sky = s.lin([
    [0, "#34246e"],
    [0.28, "#6e3890"],
    [0.52, "#b4529e"],
    [0.74, "#f5828e"],
    [0.92, "#ffc07e"],
    [1, "#ffe2a0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(388, 414, 250, "#ffe0a0", 0.62, 0.32), s.halo(140, 240, 220, "#ff9fc4", 0.26, 0.42));
  s.add(starfield(1471, 32, [0, 0, 600, 290], ["#fff6e0", "#ffe0f0", "#d6dcff"], { sparkle: 0.25, sparkleR: 4, rMax: 1.7, oMin: 0.35, oMax: 0.9 }));
  // sun low over the sea
  s.add(`<circle cx="388" cy="412" r="66" fill="${s.radAt([[0, "#fff6cc"], [0.55, "#ffd27a"], [1, "#ff9f7a"]], 388, 412, 70)}" filter="${s.glow(10, 2)}"/>`);
  // sunset clouds
  s.add(cloud(96, 214, 200, "#ff9fb4", 0.62), cloud(224, 296, 160, "#ffb8b0", 0.5), cloud(514, 260, 180, "#ffc09a", 0.55), cloud(472, 160, 140, "#e89ab8", 0.45));
  s.add(`<path d="M68 238 Q96 216 128 236 M480 282 Q514 264 548 284" fill="none" stroke="#fff0d8" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`);
  s.add(gull(114, 300, 0.75, "#fff4e8", 0.85, 2.8), gull(162, 276, 0.55, "#fff4e8", 0.8, 2.8), gull(496, 220, 0.6, "#fff4e8", 0.8, 2.8), gull(534, 330, 0.5, "#fff4e8", 0.7, 2.6));
  // little distant island
  s.add(ridge([[436, 440], [480, 416], [520, 424], [556, 404], [604, 432]], "#6a3f7e", 460, { opacity: 0.75 }));
  // ocean layers
  s.add(waveBand(436, 7, 150, s.lin([[0, "#ffb08a"], [0.45, "#e87a94"], [1, "#8a4a98"]]), 0.4, 820));
  s.add(waveBand(482, 9, 130, s.lin([[0, "#c46a9a"], [0.5, "#6c4a9e"], [1, "#3c448e"]]), 1.7, 820, { opacity: 0.92 }));
  s.add(waveBand(542, 11, 150, s.lin([[0, "#5b4a9e"], [1, "#27356e"]]), 2.6, 820, { opacity: 0.94 }));
  // sun glints on water
  for (let i = 0; i < 9; i++) {
    const gy = 448 + i * 13;
    const gw = 26 + i * 9 + (i % 2) * 12;
    s.add(ellipse(388 + Math.sin(i * 1.6) * 10, gy, gw * 0.5, 3.2, "#ffe6a8", `opacity="${f(0.68 - i * 0.055)}"`));
  }
  for (const [cx, cy, cw] of [[94, 486, 54], [188, 530, 62], [532, 512, 56], [466, 566, 48], [72, 568, 44], [262, 566, 40]] as const) {
    s.add(`<path d="M${cx} ${cy} q${cw * 0.25} -7 ${cw * 0.5} 0 q${cw * 0.25} -7 ${cw * 0.5} 0" fill="none" stroke="#ffd6e0" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`);
  }
  // foreground rock shelf
  const rock = s.lin([[0, "#6a4f90"], [0.42, "#43316a"], [1, "#1d163e"]]);
  s.add(`<path d="M0 592 C56 576 108 592 158 620 C230 660 300 672 362 652 C420 634 464 606 520 604 C554 602 582 614 600 628 L600 820 L0 820 Z" fill="${rock}"/>`);
  s.add(`<path d="M0 592 C56 576 108 592 158 620 C138 654 92 668 32 656 L0 646 Z" fill="#8264a8" opacity="0.55"/>`);
  s.add(`<path d="M520 604 C554 602 582 614 600 628 L600 696 C564 678 544 650 520 604 Z" fill="#5b4486" opacity="0.6"/>`);
  s.add(`<path d="M0 592 C56 576 108 592 158 620 C230 660 300 672 362 652" fill="none" stroke="#ffd0b8" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`);
  // tidepool
  s.add(s.halo(300, 700, 250, "#8af0e8", 0.42, 0.4));
  s.add(ellipse(300, 702, 232, 76, "#3a2a62"), ellipse(300, 698, 226, 72, "none", 'stroke="#8c72b8" stroke-width="5" opacity="0.6"'));
  s.add(ellipse(300, 698, 216, 65, s.radAt([[0, "#c8fbf2"], [0.42, "#6fdce0"], [0.78, "#4a9ed4"], [1, "#e88ab0"]], 300, 698, 224)));
  s.add(ellipse(300, 694, 214, 62, "none", 'stroke="#fff6e8" stroke-width="3" opacity="0.5"'));
  // pool ripples & reflections
  s.add(ellipse(360, 714, 80, 18, "#ffd0c8", 'opacity="0.25"'), ellipse(232, 676, 58, 12, "#fff6e8", 'opacity="0.4"'), ellipse(366, 672, 42, 8, "#ffffff", 'opacity="0.35"'));
  s.add(`<path d="M186 712 Q228 702 270 712 M336 736 Q386 724 436 734 M250 666 Q300 656 350 666" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`);
  // rocks around pool rim
  for (const [rx, ry, rrx, rry, rc] of [[104, 664, 28, 16, "#7d62a6"], [476, 668, 30, 17, "#6a5098"], [522, 734, 34, 20, "#523c80"], [78, 746, 30, 18, "#4a3678"], [432, 770, 38, 16, "#2f2458"], [178, 778, 34, 15, "#3a2c62"]] as const) {
    s.add(ellipse(rx, ry, rrx, rry, rc), ellipse(rx - rrx * 0.2, ry - rry * 0.36, rrx * 0.5, rry * 0.34, "#c4a8e0", 'opacity="0.35"'));
  }
  // --- MERPONY ---
  s.add(s.halo(214, 540, 200, "#ffd0e8", 0.38, 0.42));
  let mp = `<g transform="translate(188 652)">`;
  // tail fin behind
  mp += `<path d="M126 26 C154 0 190 -12 224 -4 C202 8 182 24 170 46 Z" fill="#7fe0e0"/><path d="M150 8 C172 -2 196 -4 220 -4" fill="none" stroke="#e8ffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`;
  mp += `<path d="M122 46 C156 44 188 58 206 82 C178 78 148 72 124 62 Z" fill="#5ac8d8"/><path d="M136 54 C160 58 180 66 198 78" fill="none" stroke="#d6ffff" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`;
  // long flowing tail
  const tailG = s.lin([[0, "#ffc4e0"], [0.42, "#e0a8f4"], [0.76, "#8ecdf0"], [1, "#5ed4dc"]], 0, 0, 0, 1);
  mp += `<path d="M-36 -88 C16 -86 66 -56 96 -18 C114 10 136 30 158 34 C142 58 114 66 86 54 C44 38 2 2 -40 -34 Z" fill="${tailG}"/>`;
  mp += `<path d="M-20 -56 C22 -40 58 -10 92 22 C108 36 122 44 138 46" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.45"/>`;
  for (const [sx, sy] of [[-8, -48], [14, -36], [36, -20], [58, -4], [80, 14], [104, 30]] as const) {
    mp += `<path d="M${sx} ${sy} q11 12 24 3" fill="none" stroke="#fff3fa" stroke-width="2.8" stroke-linecap="round" opacity="0.55"/>`;
  }
  // little dorsal fin
  mp += `<path d="M-18 -82 C-8 -110 18 -108 26 -86 C12 -92 -2 -86 -8 -76 Z" fill="#ff9fc4"/><path d="M-10 -86 C-2 -102 12 -102 18 -92" fill="none" stroke="#ffd6e8" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>`;
  // torso
  const bodyG = s.lin([[0, "#fff6fb"], [0.55, "#f2d8f8"], [1, "#d6b4f2"]], 0, 0, 0, 1);
  mp += `<path d="M-42 -148 C-56 -118 -50 -80 -30 -50 L30 -38 C44 -74 42 -122 24 -158 Z" fill="${bodyG}"/>`;
  mp += `<path d="M-24 -138 C-36 -112 -34 -80 -22 -58 C-4 -50 14 -50 24 -56 C34 -84 32 -118 18 -144 Z" fill="#fff" opacity="0.45"/>`;
  // seashell saddle / waist frill
  mp += `<path d="M-34 -62 Q0 -42 32 -58 L36 -42 Q0 -22 -38 -44 Z" fill="#ffb0cc"/>`;
  for (let i = 0; i < 5; i++) mp += `<circle cx="${-26 + i * 13}" cy="${-48 + Math.abs(i - 2) * 5}" r="4.6" fill="#fff8e0"/>`;
  // neck
  mp += `<path d="M-8 -152 C-8 -186 4 -210 20 -228 L58 -212 C50 -180 44 -150 36 -126 Z" fill="${bodyG}"/>`;
  // mane flowing down back
  const maneDefs: Array<[string, string]> = [
    ["M8 -252 C-38 -252 -74 -208 -88 -146 C-98 -104 -78 -74 -62 -94", "#6fd6e0"],
    ["M2 -238 C-36 -226 -64 -186 -72 -130 C-76 -102 -58 -94 -48 -116", "#ff9fc4"],
    ["M16 -244 C-16 -216 -38 -174 -42 -122 C-44 -98 -28 -92 -22 -112", "#b8a0f8"],
    ["M24 -228 C0 -196 -14 -158 -16 -116", "#ffd27a"],
  ];
  for (const [d, c] of maneDefs) {
    mp += strokePath(d, c, 18);
  }
  for (const [d] of maneDefs) mp += strokePath(d, "#fff", 3.4, 'opacity="0.4"');
  // ears
  mp += `<path d="M8 -242 C-4 -280 8 -294 24 -266 C28 -254 22 -244 8 -242 Z" fill="#f6dcfa"/><path d="M12 -246 C6 -270 12 -278 20 -260 Z" fill="#ffb0cc"/>`;
  // head
  mp += `<ellipse cx="34" cy="-212" rx="41" ry="37" fill="${s.lin([[0, "#fff6fb"], [1, "#ecd0f6"]], 0, 0, 0, 1)}"/>`;
  // muzzle
  mp += `<ellipse cx="70" cy="-196" rx="29" ry="23" fill="#ffeaf4"/>`;
  mp += `<ellipse cx="80" cy="-203" rx="4.4" ry="5.6" fill="#d48ab0"/><ellipse cx="66" cy="-199" rx="3.4" ry="4.4" fill="#d48ab0"/>`;
  mp += `<path d="M62 -186 Q72 -176 84 -186" fill="none" stroke="#8a4e74" stroke-width="3" stroke-linecap="round"/>`;
  mp += eye(32, -216, 11.5, "#1f8282");
  mp += `<path d="M21 -228 Q32 -235 44 -226" fill="none" stroke="#a878c0" stroke-width="3.6" stroke-linecap="round"/>`;
  mp += `<path d="M20 -218 L12 -226 M44 -220 L52 -228" stroke="#5a3a5a" stroke-width="2.4" stroke-linecap="round"/>`;
  mp += blush(24, -196, 11, "#ff8fb0", 0.55);
  // shell crown
  mp += scallop(10, -254, 14, "#ffe6b0", "#ffb08a", -30) + scallop(30, -262, 16, "#ffd1e6", "#ff8fbc", -6) + scallop(52, -252, 13, "#d6f6ff", "#7fd0e8", 24);
  mp += `<circle cx="20" cy="-264" r="4" fill="#fff8e8"/><circle cx="42" cy="-264" r="4" fill="#fff8e8"/><circle cx="31" cy="-270" r="4.6" fill="#ffe08a"/>`;
  // forelegs reaching to arrange a starfish
  mp += `<path d="M32 -132 C54 -118 72 -92 88 -56" fill="none" stroke="#f2d8f8" stroke-width="19" stroke-linecap="round"/>`;
  mp += `<path d="M24 -112 C44 -96 58 -68 70 -34" fill="none" stroke="#e4c4f2" stroke-width="17" stroke-linecap="round"/>`;
  mp += `<ellipse cx="92" cy="-50" rx="13" ry="10" fill="#8fe0e0" transform="rotate(28 92 -50)"/><ellipse cx="73" cy="-28" rx="12" ry="9" fill="#8fe0e0" transform="rotate(22 73 -28)"/>`;
  // starfish she is placing at the pool edge
  mp += star5(118, -28, 29, "#ff9f5a", 1, -82, 0.5) + star5(118, -28, 15, "#ffd166", 1, -82, 0.55) + `<circle cx="118" cy="-28" r="4" fill="#fff3c0" opacity="0.8"/>`;
  for (let i = 0; i < 5; i++) {
    const a = ((-82 + i * 72) * Math.PI) / 180;
    mp += `<circle cx="${f(118 + Math.cos(a) * 18)}" cy="${f(-28 + Math.sin(a) * 18)}" r="2.2" fill="#fff3d8" opacity="0.85"/>`;
  }
  mp += `</g>`;
  s.add(mp);
  // fish in tidepool
  s.add(fish(372, 712, 44, "#7fe0e0", "#ff9fc4", { belly: "#fff3b8", rot: -8, eye: "#2a2a52" }), fish(236, 708, 34, "#ffb3d0", "#b8a0f8", { belly: "#fff3e0", rot: 8, flip: -1, eye: "#2a2a52" }));
  s.add(`<circle cx="398" cy="716" r="3.4" fill="#fff" opacity="0.7"/><circle cx="404" cy="708" r="2.4" fill="#fff" opacity="0.65"/><circle cx="224" cy="700" r="2.8" fill="#fff" opacity="0.7"/>`);
  // starfish in the pool and on rocks
  const starfish = (x: number, y: number, r: number, rot: number, c1: string, c2: string): string =>
    star5(x, y, r, c1, 1, rot, 0.5) +
    star5(x, y, r * 0.52, c2, 1, rot, 0.56) +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.14)}" fill="#fff6e0" opacity="0.8"/>` +
    [0, 1, 2, 3, 4].map((i) => {
      const a = ((rot + i * 72) * Math.PI) / 180;
      return `<circle cx="${f(x + Math.cos(a) * r * 0.62)}" cy="${f(y + Math.sin(a) * r * 0.62)}" r="${f(r * 0.08)}" fill="#fff6e0" opacity="0.85"/>`;
    }).join("");
  s.add(starfish(236, 728, 24, -60, "#ff9fb8", "#ffd166"), starfish(432, 704, 22, -20, "#ffb347", "#fff0b0"), starfish(486, 748, 19, 14, "#b8a0f8", "#ffd6f0"), starfish(152, 780, 18, -40, "#ff8f8a", "#ffe0a0"));
  // sea anemones along pool edges
  const anemone = (x: number, y: number, r: number, c1: string, c2: string): string => {
    let g = `<g>`;
    for (let i = 0; i < 9; i++) {
      const a = -80 + i * 20;
      const ar = (a * Math.PI) / 180;
      const tx = x + Math.cos(ar) * r;
      const ty = y - Math.sin(ar) * r;
      const mx = x + Math.cos(ar) * r * 0.55;
      const my = y - Math.sin(ar) * r * 0.55;
      g += `<path d="M${x} ${y} Q${f(mx - 4)} ${f(my)} ${f(tx)} ${f(ty)}" fill="none" stroke="${c1}" stroke-width="${f(Math.max(4, r * 0.17))}" stroke-linecap="round"/>`;
      g += `<circle cx="${f(tx)}" cy="${f(ty)}" r="${f(Math.max(3, r * 0.13))}" fill="${c2}"/>`;
    }
    g += `<ellipse cx="${x}" cy="${y + 3}" rx="${f(r * 0.42)}" ry="${f(r * 0.2)}" fill="${c1}"/>`;
    g += `</g>`;
    return g;
  };
  s.add(anemone(514, 672, 30, "#ff8fa3", "#ffe0a0"), anemone(94, 690, 26, "#7fe0c8", "#fff3b0"), anemone(420, 760, 24, "#b8a0f8", "#ffd6f0"), anemone(258, 780, 22, "#ffb347", "#fff0c0"));
  // shells on rim
  s.add(scallop(140, 736, 24, "#ffe6b0", "#ff9fb0", -26), scallop(466, 690, 22, "#ffd1e0", "#e88ab0", 24), scallop(544, 758, 24, "#d6f6ff", "#7fc8e8", 34), scallop(78, 698, 18, "#fff0c8", "#ffb47a", -34), scallop(342, 778, 20, "#e8dcff", "#a890e0", -12), scallop(204, 766, 17, "#ffe0e8", "#ff9fb8", 12));
  s.add(`<circle cx="170" cy="708" r="4.6" fill="#fff6e0"/><circle cx="184" cy="722" r="3.4" fill="#ffe0c0"/><circle cx="486" cy="718" r="4" fill="#fff6e0"/><circle cx="500" cy="706" r="3" fill="#ffe0c0"/><circle cx="108" cy="760" r="3.6" fill="#fff6e0"/>`);
  // sea grass & bubbles
  s.add(`<g fill="none" stroke="#4fc8b0" stroke-width="5" stroke-linecap="round"><path d="M74 772 Q64 738 86 712 M92 776 Q96 746 112 724 M530 716 Q548 690 538 666 M548 726 Q566 702 568 680"/></g>`, leaf(70, 756, 44, -108, "#5ad0a8", "#c8f8d8"), leaf(86, 770, 38, -76, "#4ab898", "#b8f0d8"), leaf(544, 728, 40, -70, "#5ad0a8", "#c8f8d8"));
  for (const [bx, by, br, bt] of [[258, 590, 9, "#d6f8ff"], [282, 574, 5.5, "#ffe6f2"], [326, 600, 7, "#d6f8ff"], [352, 580, 4.5, "#fff3c8"], [442, 590, 8, "#ffd6ec"], [464, 570, 4.6, "#d6f8ff"], [168, 640, 8, "#fff3c8"], [210, 612, 5, "#d6f8ff"], [384, 642, 5.4, "#ffd6ec"]] as const) {
    s.add(bubble(bx, by, br, bt, 0.8));
  }
  // foreground flowers & sparkles
  s.add(wildflower(34, 764, 46, 11, "#ffd1e8", "#ffe08a", "#3a2c62", 6, -4), wildflower(574, 786, 42, 10, "#d6c4ff", "#ffe08a", "#3a2c62", 6, 4), wildflower(526, 690, 34, 9, "#ff9fb8", "#ffe08a", "#3a2c62", 6, 3));
  s.add(dust(1472, 34, [60, 380], [540, 760], 70, ["#ffe6a8", "#ffd0e4", "#c8f8f4"], { rMax: 2.8, sparkle: 0.38, oMin: 0.4, oMax: 0.95 }));
  s.add(sparkle(130, 590, 7, "#fff3d0", 0.9), sparkle(474, 598, 7, "#fff3d0", 0.9), sparkle(540, 650, 6, "#ffd6ec", 0.85));
  s.vignette(0.4, "#150a30");
}

/* ================================================================== */
/* 148 — The Fairy's Laundry Day                                       */
/* ================================================================== */

export function card148(s: Scene): void {
  const bg = s.lin([
    [0, "#0a2838"],
    [0.3, "#0f4250"],
    [0.58, "#186660"],
    [0.82, "#2a8a70"],
    [1, "#4aa87e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(466, 322, 250, "#ffe0a8", 0.42, 0.4), s.halo(140, 470, 230, "#9af0d8", 0.34, 0.4), s.halo(300, 700, 280, "#ffe0a0", 0.28, 0.46));
  s.add(starfield(1481, 40, [0, 0, 600, 340], ["#fff6dc", "#d6fff0", "#ffe0f0"], { sparkle: 0.28, sparkleR: 4.2, rMax: 1.7, oMin: 0.35, oMax: 0.9 }));
  // crescent moon & soft clouds
  s.add(s.halo(92, 92, 100, "#fff2c8", 0.45, 0.32), crescent(92, 92, 34, "#fff4d4", -30), sparkle(140, 68, 6, "#fff6dc", 0.9), sparkle(386, 96, 7, "#ffe8c0", 0.85));
  s.add(cloud(260, 172, 200, "#2a6e72", 0.55), cloud(490, 208, 170, "#286a6c", 0.5), cloud(74, 212, 140, "#225e66", 0.45));
  // glade hills
  s.add(ridge([[0, 522], [110, 486], [240, 512], [372, 478], [500, 508], [600, 486]], s.lin([[0, "#1c6a62"], [1, "#0e3e4c"]]), 820, { opacity: 0.85 }));
  s.add(ridge([[0, 604], [130, 566], [270, 594], [410, 560], [540, 590], [600, 574]], s.lin([[0, "#2b8a6e"], [1, "#165a56"]]), 820));
  // distant mushrooms / flowers
  s.add(toadstool(82, 600, 84, 62, "#d8f0e0", "#ff9fb8", "#fff3d8", [[-0.2, -0.18, 0.08], [0.2, -0.24, 0.06], [0, -0.06, 0.06]]), toadstool(526, 606, 96, 68, "#d8f0e0", "#ffb347", "#fff3d8", [[-0.22, -0.2, 0.075], [0.18, -0.26, 0.065], [0.02, -0.06, 0.055]]));
  // big framing trees / foliage
  s.add(`<path d="M0 800 L0 0 L64 0 C44 120 34 250 48 380 C60 490 44 640 62 800 Z" fill="#0c3038"/>`, `<path d="M600 800 L600 0 L546 0 C564 128 570 260 556 386 C544 500 560 650 542 800 Z" fill="#0c3038"/>`);
  s.add(`<path d="M36 348 C64 320 96 322 128 334 C98 346 72 356 52 380 Z" fill="#124048"/>`, `<path d="M560 338 C528 310 496 316 466 332 C496 342 524 352 544 376 Z" fill="#124048"/>`);
  s.add(foliageCluster(52, 82, 96, ["#12484c", "#186056", "#1f7462"], 1482, 12), foliageCluster(552, 70, 96, ["#12484c", "#186056", "#1f7462"], 1483, 12), foliageCluster(110, 44, 60, ["#1f7a64", "#2a9072", "#3aa682"], 1484, 9));
  // clothesline rope
  const ropePath = "M44 236 Q300 392 558 226";
  s.add(strokePath(ropePath, "#e8d8b8", 4, 'opacity="0.9"'), strokePath(ropePath, "#fff6e0", 1.6, 'opacity="0.55"'));
  s.add(`<path d="M34 232 Q44 236 54 230 M548 222 Q558 226 568 220" fill="none" stroke="#d8c098" stroke-width="5" stroke-linecap="round"/>`);
  // rope point helper
  const rx = (t: number): number => (1 - t) * (1 - t) * 44 + 2 * (1 - t) * t * 300 + t * t * 558;
  const ry = (t: number): number => (1 - t) * (1 - t) * 236 + 2 * (1 - t) * t * 392 + t * t * 226;
  const peg = (x: number, y: number, rot = 0): string =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><rect x="-4" y="-10" width="8" height="22" rx="3" fill="#f0c88a"/><rect x="-1.5" y="-8" width="3" height="16" rx="1.5" fill="#c89058" opacity="0.7"/></g>`;
  const gown = (x: number, y: number, w: number, h: number, c1: string, c2: string, trim: string, rot = 0): string => {
    let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
    g += `<path d="M${-w * 0.25} 8 C${-w * 0.48} 2 ${-w * 0.5} ${h * 0.16} ${-w * 0.3} ${h * 0.22} C${-w * 0.22} ${h * 0.12} ${-w * 0.14} ${h * 0.08} ${-w * 0.14} ${h * 0.06} Z" fill="${c1}"/>`;
    g += `<path d="M${w * 0.25} 8 C${w * 0.48} 2 ${w * 0.5} ${h * 0.16} ${w * 0.3} ${h * 0.22} C${w * 0.22} ${h * 0.12} ${w * 0.14} ${h * 0.08} ${w * 0.14} ${h * 0.06} Z" fill="${c1}"/>`;
    g += `<path d="M${-w * 0.25} 4 L${w * 0.25} 4 L${w * 0.3} ${h * 0.34} L${-w * 0.3} ${h * 0.34} Z" fill="${c1}"/>`;
    g += `<path d="M${-w * 0.32} ${h * 0.32} L${w * 0.32} ${h * 0.32} L${w * 0.6} ${h} Q0 ${h * 1.12} ${-w * 0.6} ${h} Z" fill="${c2}"/>`;
    g += `<path d="M${-w * 0.6} ${h} Q0 ${h * 1.12} ${w * 0.6} ${h}" fill="none" stroke="${trim}" stroke-width="${f(Math.max(3, w * 0.06))}" stroke-dasharray="1 10" stroke-linecap="round" opacity="0.9"/>`;
    g += `<path d="M${-w * 0.31} ${h * 0.32} L${w * 0.31} ${h * 0.32}" stroke="${trim}" stroke-width="${f(Math.max(3, h * 0.045))}" stroke-linecap="round"/>`;
    g += `<path d="M${-w * 0.14} ${h * 0.42} Q${-w * 0.2} ${h * 0.68} ${-w * 0.3} ${h * 0.96} M${w * 0.1} ${h * 0.42} Q${w * 0.16} ${h * 0.68} ${w * 0.24} ${h * 0.96}" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity="0.35"/>`;
    g += `<circle cx="0" cy="${h * 0.38}" r="${f(w * 0.1)}" fill="${trim}"/>`;
    g += sparkle(0, h * 0.38, w * 0.1, "#fff8e0", 0.95);
    g += `</g>`;
    return g;
  };
  // garment positions along rope
  const p1x = rx(0.17), p1y = ry(0.17);
  const p2x = rx(0.3), p2y = ry(0.3);
  const p3x = rx(0.43), p3y = ry(0.43);
  const p4x = rx(0.56), p4y = ry(0.56);
  const p5x = rx(0.69), p5y = ry(0.69);
  const p6x = rx(0.84), p6y = ry(0.84);
  // 1 pink gown
  s.add(gown(p1x, p1y + 2, 68, 144, "#ffb0c8", "#ff8fb0", "#ffe08a", -3), peg(p1x - 14, p1y - 2, -10), peg(p1x + 14, p1y + 2, 8));
  s.add(sparkle(p1x + 4, p1y + 70, 7, "#fff6dc", 0.9), sparkle(p1x - 18, p1y + 114, 5, "#fff6dc", 0.85));
  // 2 pair of socks
  const sock = (sx: number, sy: number, c1: string, c2: string, rot: number): string =>
    `<g transform="translate(${f(sx)} ${f(sy)}) rotate(${rot})"><path d="M-9 0 L9 0 L11 52 C22 54 28 62 24 72 C16 80 -2 78 -10 68 C-14 60 -12 48 -10 40 Z" fill="${c1}"/><path d="M-9 14 L10 14 M-9 26 L10 26" stroke="${c2}" stroke-width="5"/><path d="M-10 62 C-2 70 12 70 22 66" fill="none" stroke="${c2}" stroke-width="7" stroke-linecap="round"/></g>`;
  s.add(sock(p2x - 12, p2y + 2, "#6fd6c8", "#fff6e0", -8), sock(p2x + 12, p2y + 4, "#ffd166", "#ff9f9a", 10), peg(p2x - 12, p2y - 2), peg(p2x + 12, p2y, 4));
  // 3 starry lavender cape
  {
    const cx = p3x, cy = p3y + 2;
    s.add(`<g transform="translate(${f(cx)} ${f(cy)}) rotate(2)">` +
      `<path d="M-44 4 Q0 -2 44 4 L58 116 Q30 108 18 124 Q0 110 -16 124 Q-32 110 -58 116 Z" fill="${s.lin([[0, "#c4a8ff"], [0.6, "#8f6ee0"], [1, "#5c42b0"]], 0, 0, 0, 1)}"/>` +
      `<path d="M-44 4 Q0 -2 44 4" fill="none" stroke="#ffe08a" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M-50 104 Q-30 96 -16 112 Q0 98 16 112 Q30 96 50 104" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/>` +
      star5(-18, 38, 10, "#fff3b0", 0.95) + star5(16, 56, 8, "#fff3b0", 0.9) + star5(-8, 80, 7, "#ffe6a8", 0.9) + star5(28, 24, 6, "#ffe6a8", 0.9) + sparkle(0, 20, 7, "#fff6dc", 0.9) +
      `</g>`, peg(cx - 20, cy - 2, -8), peg(cx + 20, cy + 2, 6));
  }
  // 4 golden dress
  s.add(gown(p4x, p4y + 4, 58, 122, "#ffe08a", "#ffb347", "#ff8f8a", 4), peg(p4x - 12, p4y + 2, -8), peg(p4x + 12, p4y + 6, 8));
  s.add(roseSmall(p4x + 2, p4y + 50, 10, 12, "#ff8f8a", "#ffb8a8", "#ffe08a"));
  // 5 striped little shirt
  {
    const cx = p5x, cy = p5y + 4;
    let sh = `<g transform="translate(${f(cx)} ${f(cy)}) rotate(3)">`;
    sh += `<path d="M-14 4 L-42 22 L-34 42 L-18 32 L-16 86 Q0 94 18 86 L20 32 L36 42 L44 22 L16 4 Q0 14 -14 4 Z" fill="#7ae0d0"/>`;
    for (let i = 0; i < 4; i++) sh += `<path d="M-16 ${24 + i * 16} Q0 ${30 + i * 16} 18 ${24 + i * 16}" fill="none" stroke="#fff6e0" stroke-width="5" opacity="0.85"/>`;
    sh += `<path d="M-14 4 Q0 16 16 4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="42" r="4.6" fill="#ffd166"/></g>`;
    s.add(sh, peg(cx - 10, cy - 2), peg(cx + 10, cy + 1, 6));
  }
  // 6 bubble gown forming from soap bubbles
  const bgx = p6x, bgy = p6y + 4;
  s.add(peg(bgx - 14, bgy - 2, -10), peg(bgx + 14, bgy, 8));
  s.add(`<g transform="translate(${f(bgx)} ${f(bgy)}) rotate(-2)">` +
    `<path d="M-22 4 L22 4 L30 34 L-30 34 Z" fill="#e6faff" opacity="0.4" stroke="#ffffff" stroke-width="2.6" stroke-dasharray="5 6"/>` +
    `<path d="M-32 32 L32 32 L60 122 Q30 138 0 126 Q-30 138 -60 122 Z" fill="#e6faff" opacity="0.34" stroke="#ffffff" stroke-width="2.8" stroke-dasharray="6 7"/>` +
    `<path d="M-32 32 L32 32" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>` +
    `</g>`);
  const bubbleGownSpots: Array<[number, number, number, string]> = [
    [-26, 36, 15, "#ffd6ec"], [0, 34, 17, "#d6f6ff"], [26, 38, 14, "#fff3b8"], [-38, 62, 16, "#d6f6ff"], [-12, 62, 18, "#ffe0f0"],
    [16, 64, 16, "#d6fff0"], [42, 68, 14, "#fff0c0"], [-28, 92, 16, "#fff0c0"], [2, 90, 18, "#ffd6ec"], [30, 98, 16, "#d6f6ff"],
    [-44, 114, 13, "#d6fff0"], [-8, 122, 15, "#d6f6ff"], [26, 126, 14, "#fff3b8"], [52, 118, 12, "#ffe0f0"],
  ];
  for (const [dx, dy, dr, dc] of bubbleGownSpots) s.add(bubble(bgx + dx, bgy + dy, dr, dc, 0.72));
  s.add(sparkle(bgx - 6, bgy + 22, 8, "#fff8e0", 0.95), sparkle(bgx + 34, bgy + 56, 6, "#fff6dc", 0.9), sparkle(bgx - 32, bgy + 80, 5, "#fff6dc", 0.9));
  s.add(bubble(bgx + 66, bgy + 142, 9, "#d6f6ff", 0.75), bubble(bgx + 42, bgy + 158, 6, "#ffe0f0", 0.7), bubble(bgx - 12, bgy + 160, 7, "#fff3b8", 0.7), bubble(bgx + 80, bgy + 112, 5, "#d6fff0", 0.7));
  // --- FAIRY ---
  s.add(s.halo(160, 490, 190, "#ffe6a8", 0.42, 0.4), s.halo(264, 400, 120, "#b8fff0", 0.36, 0.42));
  let fairy = `<g transform="translate(142 504) scale(1.16)">`;
  // wings
  const wings: Array<[string, string, string]> = [
    ["M-8 -62 C-62 -148 -136 -128 -112 -66 C-96 -30 -44 -24 -8 -42 Z", "#b8f6ec", "#ffffff"],
    ["M-6 -42 C-56 -66 -112 -62 -118 -22 C-124 16 -68 26 -10 -8 Z", "#d6c8ff", "#ffffff"],
    ["M8 -58 C48 -130 112 -118 96 -60 C84 -26 40 -22 8 -38 Z", "#b8f6ec", "#ffffff"],
    ["M6 -38 C50 -58 98 -50 98 -14 C98 20 46 22 8 -4 Z", "#ffd6ec", "#ffffff"],
  ];
  for (const [wd, wf] of wings) {
    fairy += `<g opacity="0.68" filter="${s.glow(4, 1)}">${path(wd, wf)}</g>`;
  }
  for (const [wd] of wings) fairy += `<path d="${wd}" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.75"/>`;
  fairy += `<path d="M-8 -62 C-44 -84 -84 -82 -104 -62 M-6 -42 C-40 -40 -80 -28 -104 -14 M8 -58 C42 -80 74 -78 92 -58 M6 -38 C38 -34 68 -22 88 -8" fill="none" stroke="#fff" stroke-width="2" opacity="0.6"/>`;
  // legs
  fairy += `<path d="M-10 -6 L-16 34 M10 -6 L18 30" stroke="#ffdcc4" stroke-width="9" stroke-linecap="round"/>`;
  fairy += `<ellipse cx="-18" cy="38" rx="10" ry="6" fill="#ffd166" transform="rotate(-18 -18 38)"/><ellipse cx="20" cy="34" rx="10" ry="6" fill="#ffd166" transform="rotate(14 20 34)"/>`;
  // petal dress
  fairy += `<path d="M-20 -48 L20 -48 L44 -6 Q22 8 12 -2 Q0 12 -12 -2 Q-26 8 -46 -6 Z" fill="${s.lin([[0, "#63d8b4"], [1, "#2a9a8c"]], 0, 0, 0, 1)}"/>`;
  fairy += `<path d="M-18 -48 Q0 -42 18 -48 L20 -34 Q0 -28 -20 -34 Z" fill="#8fe6c8"/>`;
  fairy += `<path d="M-34 -8 Q-22 0 -12 -4 M-6 -2 Q0 8 8 -2 M16 -4 Q28 2 38 -8" fill="none" stroke="#fff6d8" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>`;
  fairy += `<circle cx="0" cy="-34" r="5" fill="#ffe08a"/><circle cx="0" cy="-34" r="2.4" fill="#ff9f9a"/>`;
  // neck & head
  fairy += `<rect x="-6" y="-62" width="12" height="16" rx="5" fill="#ffdcc4"/>`;
  fairy += `<circle cx="2" cy="-84" r="23" fill="#ffe0c8"/>`;
  // hair bun & locks
  fairy += `<circle cx="-18" cy="-96" r="15" fill="#d8607a"/><circle cx="-22" cy="-102" r="9" fill="#f08098" opacity="0.7"/>`;
  fairy += `<path d="M-20 -86 C-30 -104 -12 -114 6 -108 C22 -106 28 -92 24 -78 C12 -92 -6 -92 -20 -86 Z" fill="#d8607a"/>`;
  fairy += `<path d="M-16 -78 C-22 -62 -16 -50 -8 -46 C-10 -58 -8 -68 -4 -76 Z" fill="#e87890"/>`;
  fairy += `<path d="M22 -88 C30 -76 28 -62 22 -54 C22 -66 18 -76 14 -82 Z" fill="#e87890"/>`;
  // flower crown
  for (const [fx, fy, fc, fr] of [[-10, -108, "#ffd166", 8], [4, -112, "#ff9fb8", 9], [18, -106, "#c4a8ff", 8], [-22, -100, "#7ae0d0", 7]] as const) {
    fairy += flowerHead(fx, fy, fr, fc, "#fff3b0", 6, fx * 5);
  }
  // face
  fairy += `<path d="M4 -84 Q9 -80 14 -84" fill="none" stroke="#4a2c40" stroke-width="3" stroke-linecap="round"/>`;
  fairy += `<path d="M4 -80 L1 -77 M14 -84 L17 -81" stroke="#4a2c40" stroke-width="2" stroke-linecap="round"/>`;
  fairy += `<path d="M4 -70 Q10 -64 16 -70" fill="none" stroke="#b85a6a" stroke-width="2.8" stroke-linecap="round"/>`;
  fairy += blush(0, -72, 6, "#ff8f9c", 0.6) + blush(22, -72, 6, "#ff8f9c", 0.55);
  // arms: left on hip, right holding wand
  fairy += `<path d="M-14 -48 C-32 -42 -38 -28 -28 -18" fill="none" stroke="#ffdcc4" stroke-width="8" stroke-linecap="round"/>`;
  fairy += `<path d="M16 -46 C36 -44 52 -48 64 -56" fill="none" stroke="#ffdcc4" stroke-width="8" stroke-linecap="round"/>`;
  // wand
  fairy += `<line x1="58" y1="-52" x2="112" y2="-90" stroke="#ffe0a0" stroke-width="5" stroke-linecap="round"/><line x1="58" y1="-52" x2="112" y2="-90" stroke="#c89058" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>`;
  fairy += `<g filter="${s.glow(5, 2)}">${star5(116, -92, 16, "#fff3b0")}</g>`;
  fairy += star5(116, -92, 14, "#ffe08a") + sparkle(116, -92, 8, "#ffffff", 0.95);
  fairy += `<path d="M58 -52 C44 -62 48 -74 56 -70 M58 -52 C64 -64 76 -64 74 -54" fill="none" stroke="#ff8fa3" stroke-width="4" stroke-linecap="round"/>`;
  fairy += `</g>`;
  s.add(fairy);
  // magic trail from wand tip to bubble gown
  const trail = "M278 397 C318 360 354 416 390 396 C412 384 424 400 438 408";
  s.add(`<g filter="${s.glow(6, 2)}" opacity="0.75">${strokePath(trail, "#fff3b0", 5)}</g>`, strokePath(trail, "#fffbe8", 2.2, 'opacity="0.9" stroke-dasharray="4 10"'));
  s.add(sparkle(300, 378, 8, "#fff6d8", 0.95), sparkle(342, 408, 7, "#ffd6ec", 0.9), sparkle(384, 396, 8, "#fff6d8", 0.95), sparkle(424, 406, 6, "#d6fff0", 0.9));
  s.add(bubble(322, 388, 7, "#ffe6f2", 0.75), bubble(366, 406, 6, "#d6f6ff", 0.75), bubble(410, 396, 5, "#fff3b8", 0.75));
  // floating bubbles around scene
  for (const [bx, by, br, bt] of [[212, 560, 13, "#ffd6ec"], [94, 382, 11, "#d6f6ff"], [470, 512, 15, "#fff3b8"], [524, 420, 9, "#ffd6ec"], [356, 556, 10, "#d6f6ff"], [90, 566, 8, "#fff3b8"], [540, 588, 11, "#d6fff0"], [260, 610, 7, "#d6f6ff"], [404, 478, 8, "#ffd6ec"]] as const) {
    s.add(bubble(bx, by, br, bt, 0.72));
  }
  // --- foreground wash tub & basket ---
  // wooden tub with suds bottom left
  s.add(`<g transform="translate(150 704) scale(1.28)">`);
  s.add(`<ellipse cx="0" cy="24" rx="82" ry="20" fill="#0c3038" opacity="0.5"/>`);
  s.add(`<path d="M-70 -18 L-58 26 Q0 42 58 26 L70 -18 Z" fill="${s.lin([[0, "#c88a5a"], [0.5, "#9a6040"], [1, "#5a342c"]], 0, 0, 0, 1)}"/>`);
  for (let i = 0; i < 3; i++) s.add(`<path d="M-66 ${-4 + i * 13} Q0 ${12 + i * 13} 66 ${-4 + i * 13}" fill="none" stroke="#5a342c" stroke-width="3.2" opacity="0.6"/>`);
  s.add(`<ellipse cx="0" cy="-18" rx="70" ry="20" fill="#d8a070"/><ellipse cx="0" cy="-16" rx="60" ry="15" fill="#9ae0dc"/>`);
  s.add(`<ellipse cx="-8" cy="-22" rx="42" ry="15" fill="#e8fbfa"/>`, bubble(-30, -30, 15, "#d6f6ff", 0.8), bubble(-2, -38, 19, "#ffe0f0", 0.8), bubble(26, -26, 13, "#fff3b8", 0.8), bubble(-46, -16, 10, "#d6fff0", 0.78), bubble(44, -14, 9, "#d6f6ff", 0.78));
  s.add(`<path d="M-64 -4 Q-58 20 -48 26" fill="none" stroke="#fff6e0" stroke-width="3.4" stroke-linecap="round" opacity="0.35"/>`);
  s.add(`</g>`);
  // wicker laundry basket bottom right
  s.add(`<g transform="translate(466 696) scale(1.22)">`);
  s.add(`<ellipse cx="0" cy="32" rx="76" ry="18" fill="#0c3038" opacity="0.5"/>`);
  // folded linens peeking over
  s.add(`<path d="M-52 -30 Q0 -46 54 -30 L50 -6 L-50 -6 Z" fill="#ffd1e0"/><path d="M-44 -40 Q0 -54 42 -40 L38 -18 L-40 -18 Z" fill="#c4e8ff"/><path d="M-34 -48 Q0 -58 32 -48 L28 -30 L-30 -30 Z" fill="#fff3b8"/>`);
  s.add(`<path d="M-62 -14 Q0 -28 62 -14 L52 34 Q0 48 -52 34 Z" fill="${s.lin([[0, "#d8a468"], [0.5, "#b47c48"], [1, "#70442e"]], 0, 0, 0, 1)}"/>`);
  s.add(`<path d="M-58 -4 Q0 -16 58 -4 M-54 12 Q0 0 54 12 M-50 26 Q0 16 50 26" fill="none" stroke="#70442e" stroke-width="3" opacity="0.6"/>`);
  for (let i = -3; i <= 3; i++) s.add(`<path d="M${i * 16} -14 L${i * 13} 36" fill="none" stroke="#70442e" stroke-width="2.6" opacity="0.45"/>`);
  s.add(`<path d="M-58 -14 C-74 -66 74 -66 58 -14" fill="none" stroke="#b47c48" stroke-width="8" stroke-linecap="round"/><path d="M-56 -18 C-68 -58 68 -58 56 -18" fill="none" stroke="#e0b478" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`);
  s.add(bubble(-40, 6, 10, "#ffd6ec", 0.75), bubble(46, 0, 8, "#d6f6ff", 0.75));
  s.add(`</g>`);
  // foreground foliage, flowers, grass
  s.add(leaf(28, 792, 112, -64, "#1e7862", "#7ad8b4"), leaf(66, 800, 96, -40, "#2a9472", "#9ae8c8"), leaf(574, 792, 112, -116, "#1e7862", "#7ad8b4"), leaf(536, 800, 96, -140, "#2a9472", "#9ae8c8"), leaf(244, 802, 78, -86, "#247e66", "#86dcb8"));
  s.add(grassTuft(230, 792, 44, "#1c6656"), grassTuft(368, 796, 42, "#1c6656"), grassTuft(42, 760, 44, "#25806a"), grassTuft(566, 756, 44, "#25806a"));
  s.add(wildflower(302, 786, 46, 12, "#ffd1e8", "#ffe08a", "#1c6656", 7, 2, 10), wildflower(206, 776, 38, 10, "#c4b2ff", "#ffe08a", "#1c6656", 6, -3, 5), wildflower(408, 788, 36, 9, "#fff3cf", "#ffd166", "#1c6656", 7, 4, 8), wildflower(570, 760, 34, 9, "#ff9fb8", "#ffe08a", "#1c6656", 6, 3));
  // fireflies
  for (const [fx, fy] of [[96, 470], [516, 356], [230, 330], [386, 270], [74, 624], [536, 650], [322, 512], [188, 260]] as const) {
    s.add(s.halo(fx, fy, 22, "#ffe6a0", 0.62, 0.34), dot(fx, fy, 2.6, "#fff8d0", 0.95));
  }
  s.add(dust(1485, 34, [50, 250], [560, 680], 100, ["#ffe6a8", "#ffd6ec", "#c8fbf0"], { rMax: 2.8, sparkle: 0.42, oMin: 0.4, oMax: 0.95 }));
  s.vignette(0.38, "#051c26");
}

/* ================================================================== */
/* 149 — The Imp's Paint Pots                                          */
/* ================================================================== */

export function card149(s: Scene): void {
  const bg = s.lin([[0, "#081e2a"], [0.35, "#0f3d40"], [0.7, "#1c5c4c"], [1, "#2f7a54"]]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(280, 560, 270, "#ffe0a0", 0.34, 0.42), s.halo(112, 250, 190, "#ffe6a0", 0.34, 0.42), s.halo(480, 450, 190, "#8af0d8", 0.2, 0.42));
  s.add(lightShaft(s, [[30, 0], [230, 0], [420, 600], [190, 650]], "#ffe6a0", 0.24, 14), lightShaft(s, [[240, 0], [340, 0], [520, 550], [400, 590]], "#d6ffe8", 0.14, 12));
  // distant forest silhouettes
  s.add(pine(74, 605, 200, "#0d3038", 0.8), pine(140, 600, 150, "#0f3a3e", 0.75), pine(520, 600, 200, "#0d3038", 0.8), pine(456, 596, 150, "#0f3a3e", 0.72), pine(280, 592, 120, "#123e40", 0.55));
  // framing trunks
  s.add(`<path d="M0 0 L70 0 C54 170 44 340 62 520 C72 630 52 720 68 800 L0 800 Z" fill="#0a222c"/>`, `<path d="M600 0 L530 0 C548 180 560 350 542 536 C530 644 550 728 536 800 L600 800 Z" fill="#0a222c"/>`);
  s.add(`<path d="M40 40 C34 200 30 360 44 520 M560 60 C566 220 570 380 556 540" fill="none" stroke="#1a4048" stroke-width="3" stroke-linecap="round" opacity="0.5" stroke-dasharray="16 22"/>`);
  s.add(foliageCluster(32, 64, 74, ["#0c2d32", "#123e3c", "#1b5248"], 1491, 10), foliageCluster(566, 58, 74, ["#0c2d32", "#123e3c", "#1b5248"], 1492, 10), foliageCluster(110, 30, 50, ["#1b5248", "#246a56", "#318462"], 1493, 8));
  // branch with squirrel perch
  s.add(`<path d="M0 268 C56 258 112 284 160 270 C132 292 76 298 0 304 Z" fill="#332a34"/>`, leaf(156, 270, 34, -24, "#2f8a5c", "#9fe0a8"), leaf(132, 286, 30, 34, "#267a52", "#8fd8a0"), leaf(58, 282, 28, 72, "#267a52", "#8fd8a0"));
  // background trunk right canopy
  s.add(foliageCluster(540, 150, 58, ["#12433f", "#1c5c4c", "#28785a"], 1494, 8));
  // ground
  s.add(ridge([[0, 628], [108, 592], [236, 614], [362, 586], [478, 612], [600, 590]], s.lin([[0, "#2c7c56"], [0.55, "#175046"], [1, "#0b2c32"]]), 820));
  s.add(`<path d="M0 704 Q150 668 300 692 Q450 716 600 678 L600 820 L0 820 Z" fill="${s.lin([[0, "#1c5e48"], [1, "#0a2a2e"]])}" opacity="0.85"/>`);
  // background mushrooms silhouettes
  s.add(toadstool(258, 608, 84, 56, "#2a6c58", "#1c6254", "#3a8a68", [[-0.2, -0.2, 0.08], [0.18, -0.22, 0.06]]), toadstool(406, 604, 68, 46, "#2a6c58", "#1b5e56", "#3a8a68", [[-0.16, -0.22, 0.075], [0.18, -0.18, 0.06]]));
  // paint mushroom helper
  const paintShroom = (x: number, y: number, h: number, w: number, cap: string, stem: string, cols: string[]): string => {
    const spots: Array<[number, number, number]> = [
      [-0.27, -0.2, 0.085], [0.16, -0.27, 0.072], [0.0, -0.08, 0.066], [-0.04, -0.34, 0.055],
      [0.3, -0.08, 0.062], [-0.32, 0.02, 0.045], [0.12, 0.05, 0.045], [-0.14, 0.06, 0.036],
    ];
    let g = toadstool(x, y, h, w, stem, cap, "#fff", [], undefined);
    spots.forEach(([dx, dy, r], i) => {
      g += `<ellipse cx="${f(x + dx * w)}" cy="${f(y - h + dy * w)}" rx="${f(r * w)}" ry="${f(r * w * 0.78)}" fill="${cols[i % cols.length]}" opacity="0.96"/>`;
      g += `<ellipse cx="${f(x + dx * w - r * w * 0.25)}" cy="${f(y - h + dy * w - r * w * 0.22)}" rx="${f(r * w * 0.28)}" ry="${f(r * w * 0.18)}" fill="#fff" opacity="0.5"/>`;
    });
    // painterly drips at cap edge
    g += `<path d="M${f(x - w * 0.28)} ${f(y - h + w * 0.08)} q-2 ${f(w * 0.09)} 4 ${f(w * 0.09)} q6 0 4 ${f(-w * 0.09)} Z" fill="${cols[0]}" opacity="0.85"/>`;
    g += `<path d="M${f(x + w * 0.24)} ${f(y - h + w * 0.07)} q-2 ${f(w * 0.07)} 4 ${f(w * 0.07)} q6 0 4 ${f(-w * 0.07)} Z" fill="${cols[1]}" opacity="0.85"/>`;
    return g;
  };
  // giant painted toadstools
  s.add(s.halo(128, 408, 170, "#ff8fb0", 0.32, 0.42), paintShroom(128, 706, 250, 176, "#e8487a", "#fff0d6", ["#ffe066", "#4fd6c8", "#b388ff", "#9ae86a", "#fff0c0", "#ff9f5a"]));
  s.add(s.halo(446, 346, 200, "#7af0d8", 0.3, 0.42), paintShroom(446, 724, 336, 212, "#2aa89a", "#ffeccf", ["#ff8fb8", "#ffe066", "#ff9f5a", "#b388ff", "#ff5a7a", "#fff0c0"]));
  s.add(paintShroom(352, 650, 122, 86, "#ffb347", "#fff0d6", ["#ff8fb8", "#4fd6c8", "#b388ff", "#9ae86a"]));
  s.add(paintShroom(42, 786, 64, 48, "#8f6ae0", "#e8f4e0", ["#ffe066", "#ff8fb8"]), paintShroom(566, 790, 88, 64, "#ff8fa3", "#fff0d6", ["#4fd6c8", "#ffe066", "#b388ff"]));
  // paint spills & puddles on the ground
  s.add(`<ellipse cx="172" cy="748" rx="76" ry="20" fill="#2fb8a0" opacity="0.72"/><ellipse cx="160" cy="744" rx="44" ry="10" fill="#8af0d8" opacity="0.6"/>`);
  s.add(`<ellipse cx="364" cy="770" rx="84" ry="22" fill="#e8487a" opacity="0.68"/><ellipse cx="384" cy="766" rx="36" ry="9" fill="#ffb0c8" opacity="0.6"/>`);
  s.add(`<ellipse cx="442" cy="750" rx="50" ry="15" fill="#ffd166" opacity="0.7"/>`);
  s.add(`<path d="M118 762 C180 742 228 780 286 760 C334 744 388 780 444 756" fill="none" stroke="#ffe066" stroke-width="7" stroke-linecap="round" opacity="0.6" stroke-dasharray="26 14"/>`);
  s.add(scatter(1495, 26, [70, 700, 560, 794], ["#ff8fb8", "#ffe066", "#4fd6c8", "#b388ff", "#ff9f5a"], 2.4, 6, 0.65, 0.95));
  // --- PAINT POT HELPER ---
  const paintPot = (x: number, y: number, w: number, h: number, c1: string, c2: string, paint: string, rot = 0): string => {
    let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
    g += `<ellipse cx="0" cy="4" rx="${f(w * 0.5)}" ry="${f(w * 0.12)}" fill="#071c20" opacity="0.45"/>`;
    g += `<path d="M${f(-w * 0.3)} ${f(-h * 0.86)} C${f(-w * 0.56)} ${f(-h * 0.68)} ${f(-w * 0.52)} ${f(-h * 0.2)} ${f(-w * 0.36)} ${f(-h * 0.14)}" fill="none" stroke="${c2}" stroke-width="${f(w * 0.055)}" stroke-linecap="round"/>`;
    g += `<path d="M${f(-w * 0.36)} ${f(-h)} L${f(-w * 0.44)} -4 Q0 ${f(w * 0.11)} ${f(w * 0.44)} -4 L${f(w * 0.36)} ${f(-h)} Z" fill="${s.lin([[0, c1], [0.6, c1], [1, c2]], 0, 0, 0, 1)}"/>`;
    g += `<ellipse cx="0" cy="${f(-h)}" rx="${f(w * 0.38)}" ry="${f(w * 0.1)}" fill="${paint}"/>`;
    g += `<ellipse cx="${f(-w * 0.1)}" cy="${f(-h)}" rx="${f(w * 0.13)}" ry="${f(w * 0.03)}" fill="#fff" opacity="0.45"/>`;
    g += `<ellipse cx="0" cy="${f(-h)}" rx="${f(w * 0.38)}" ry="${f(w * 0.1)}" fill="none" stroke="${c2}" stroke-width="${f(w * 0.06)}"/>`;
    g += `<path d="M${f(-w * 0.28)} ${f(-h * 0.78)} L${f(-w * 0.32)} ${f(-h * 0.2)}" stroke="#fff" stroke-width="${f(w * 0.05)}" stroke-linecap="round" opacity="0.28"/>`;
    g += `<path d="M${f(-w * 0.25)} ${f(-h + w * 0.06)} q-2 ${f(h * 0.14)} 4 ${f(h * 0.14)} q6 0 4 ${f(-h * 0.14)} Z" fill="${paint}"/>`;
    g += `<path d="M${f(w * 0.2)} ${f(-h + w * 0.07)} q-2 ${f(h * 0.1)} 4 ${f(h * 0.1)} q6 0 4 ${f(-h * 0.1)} Z" fill="${paint}"/>`;
    g += `<circle cx="4" cy="${f(-h * 0.48)}" r="${f(w * 0.1)}" fill="#fff3d8" opacity="0.3"/>`;
    g += `<path d="M2 ${f(-h * 0.55)} l3 6 l6 1 l-4 4 l1 6 l-6 -3 l-6 3 l1 -6 l-4 -4 l6 -1 Z" fill="#fff3d8" opacity="0.35"/>`;
    g += `</g>`;
    return g;
  };
  // big paint pot under the imp (drawn before imp so feet rest on its paint)
  s.add(s.halo(250, 678, 110, "#ffb0d0", 0.35, 0.4));
  s.add(paintPot(250, 754, 140, 88, "#e8487a", "#9a2454", "#ffb0d0"));
  // --- IMP ---
  const brushP = s.lin([[0, "#ff7fae"], [0.4, "#ffd166"], [0.7, "#5fe0c8"], [1, "#b388ff"]], 0, 0, 0, 1);
  let imp = `<g transform="translate(250 584)">`;
  // legs & feet
  imp += `<path d="M-14 46 L-18 72" stroke="#8f72dc" stroke-width="15" stroke-linecap="round"/>`;
  imp += `<ellipse cx="-20" cy="78" rx="18" ry="9" fill="#5b3fa8"/>`;
  imp += `<path d="M14 46 C24 52 32 56 28 64" fill="none" stroke="#8f72dc" stroke-width="15" stroke-linecap="round"/>`;
  imp += `<ellipse cx="22" cy="67" rx="16" ry="8" fill="#5b3fa8" transform="rotate(-22 22 67)"/>`;
  // tunic & overalls
  imp += `<path d="M-24 2 L24 2 L30 50 Q0 58 -30 50 Z" fill="#ffd166"/>`;
  imp += `<path d="M-22 22 L22 22 L30 50 Q0 58 -30 50 Z" fill="#2f9a9a"/>`;
  imp += `<path d="M-14 22 L-10 4 M14 22 L10 4" stroke="#2f9a9a" stroke-width="7" stroke-linecap="round"/>`;
  imp += `<circle cx="-10" cy="8" r="4.2" fill="#ffe08a"/><circle cx="10" cy="8" r="4.2" fill="#ffe08a"/>`;
  imp += `<circle cx="8" cy="36" r="4" fill="#ff8fb8"/><circle cx="-12" cy="42" r="3.4" fill="#ffe066"/><circle cx="16" cy="28" r="3" fill="#8af0d8"/>`;
  // left arm holding palette
  imp += `<path d="M-24 12 C-44 16 -58 22 -64 28" fill="none" stroke="#8f72dc" stroke-width="13" stroke-linecap="round"/>`;
  imp += `<g transform="translate(-78 32) rotate(-14)"><ellipse rx="27" ry="18" fill="#e0a468"/><ellipse rx="27" ry="18" fill="none" stroke="#a86a3a" stroke-width="2.4"/><ellipse cx="14" cy="5" rx="5.5" ry="4" fill="#1f5e4a"/><circle cx="-14" cy="-6" r="5.4" fill="#ff8fb8"/><circle cx="-2" cy="-10" r="5" fill="#ffe066"/><circle cx="12" cy="-8" r="4.8" fill="#4fd6c8"/><circle cx="-14" cy="8" r="5" fill="#b388ff"/><circle cx="2" cy="6" r="4.4" fill="#ff9f5a"/></g>`;
  // right arm holding brush
  imp += `<path d="M24 8 C42 2 56 -2 64 -8" fill="none" stroke="#8f72dc" stroke-width="13" stroke-linecap="round"/>`;
  imp += `<circle cx="66" cy="-9" r="9.5" fill="#a588e8"/>`;
  imp += `<line x1="62" y1="-6" x2="118" y2="-40" stroke="#c8854a" stroke-width="8" stroke-linecap="round"/><line x1="64" y1="-8" x2="116" y2="-41" stroke="#f0b478" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`;
  imp += `<path d="M113 -43 L127 -28 L135 -36 L121 -51 Z" fill="#cfd8e8"/><path d="M115 -40 L127 -30" stroke="#8a98b0" stroke-width="2" opacity="0.7"/>`;
  imp += `<path d="M130 -36 C146 -46 162 -54 168 -54 C164 -42 150 -28 134 -22 Z" fill="${brushP}"/>`;
  imp += `<circle cx="166" cy="-46" r="5" fill="#ffd166"/><path d="M142 -28 L138 -11" stroke="#ff7fae" stroke-width="5" stroke-linecap="round"/><circle cx="138" cy="-8" r="4.6" fill="#ff7fae"/>`;
  imp += `<circle cx="156" cy="-22" r="3.4" fill="#5fe0c8"/>`;
  // ears
  imp += `<path d="M-32 -58 L-82 -86 L-42 -34 Z" fill="#8f72dc"/><path d="M-38 -58 L-70 -78 L-44 -42 Z" fill="#ffb0d0"/>`;
  imp += `<path d="M32 -58 L82 -86 L42 -34 Z" fill="#8f72dc"/><path d="M38 -58 L70 -78 L44 -42 Z" fill="#ffb0d0"/>`;
  // horns
  imp += `<path d="M-22 -82 C-34 -112 -14 -122 -8 -94 Z" fill="#ff8f6a"/><path d="M-20 -86 C-26 -104 -16 -108 -12 -94 Z" fill="#ffd0a0" opacity="0.6"/>`;
  imp += `<path d="M22 -82 C34 -112 14 -122 8 -94 Z" fill="#ff8f6a"/><path d="M20 -86 C26 -104 16 -108 12 -94 Z" fill="#ffd0a0" opacity="0.6"/>`;
  // hair tuft
  imp += `<path d="M-10 -88 C-16 -116 12 -122 18 -92 C10 -100 -2 -98 -10 -88 Z" fill="#2fb8a8"/><path d="M2 -94 C4 -106 10 -110 14 -100" fill="none" stroke="#8af0d8" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>`;
  // head
  imp += `<circle cx="0" cy="-48" r="42" fill="${s.radAt([[0, "#b99df2"], [0.65, "#8f72dc"], [1, "#6b4ec0"]], -10, -62, 54)}"/>`;
  imp += `<path d="M-32 -64 Q-21 -72 -8 -64 M8 -64 Q21 -72 32 -64" fill="none" stroke="#493178" stroke-width="4.4" stroke-linecap="round"/>`;
  // golden eyes with slit pupils
  for (const ex of [-17, 17]) {
    imp += `<circle cx="${ex}" cy="-48" r="12" fill="#fff"/><circle cx="${ex}" cy="-48" r="9" fill="#ffcf4a"/><ellipse cx="${ex}" cy="-47" rx="4.2" ry="7.4" fill="#35224e"/><circle cx="${ex - 3.4}" cy="-52" r="2.6" fill="#fff"/><circle cx="${ex + 3.2}" cy="-44" r="1.4" fill="#fff" opacity="0.8"/>`;
  }
  imp += `<ellipse cx="0" cy="-35" rx="4.4" ry="3.2" fill="#6a4a9a"/>`;
  imp += blush(-29, -34, 8, "#ff8fb0", 0.6) + blush(29, -34, 8, "#ff8fb0", 0.6);
  // cheeky grin with fang
  imp += `<path d="M-23 -27 Q0 -6 23 -27 Q0 -18 -23 -27 Z" fill="#452450"/>`;
  imp += `<path d="M-13 -22 Q0 -12 13 -22" fill="none" stroke="#e87a8e" stroke-width="3.4" stroke-linecap="round"/>`;
  imp += `<path d="M9 -21 L13 -10 L18 -24 Z" fill="#fff8e8"/>`;
  // paint splotches on face
  imp += `<circle cx="-31" cy="-42" r="3.6" fill="#4fd6c8"/><circle cx="31" cy="-55" r="3.2" fill="#ff8fb8"/><circle cx="-14" cy="-28" r="2.4" fill="#ffe066"/><circle cx="20" cy="-34" r="2.2" fill="#4fd6c8"/>`;
  imp += `</g>`;
  s.add(imp);
  // side paint pots
  s.add(paintPot(86, 776, 102, 100, "#ffcf4a", "#b8782a", "#ffe88a"));
  s.add(paintPot(528, 776, 108, 102, "#2fb8a8", "#166e70", "#8af0e0"));
  // tipped small pot spilling orange paint
  s.add(`<g transform="translate(404 756) rotate(74)">${paintPot(0, 0, 68, 58, "#ff9f5a", "#b85a2a", "#ffcf8a")}</g>`);
  s.add(`<ellipse cx="432" cy="776" rx="52" ry="14" fill="#ffb347" opacity="0.85"/><ellipse cx="420" cy="772" rx="16" ry="5" fill="#ffe6a8" opacity="0.65"/>`);
  // little paint footprints / splashes
  for (let i = 0; i < 4; i++) {
    s.add(ellipse(464 + i * 22, 782 - (i % 2) * 8, 7, 4, ["#ff8fb8", "#4fd6c8", "#ffe066", "#b388ff"][i], 'opacity="0.75" transform="rotate(-20 480 780)"'));
  }
  // --- SQUIRREL ON BRANCH (top left) ---
  let sq1 = `<g transform="translate(108 264)">`;
  sq1 += `<path d="M-8 -6 C-44 -24 -48 -70 -26 -88 C-10 -100 4 -84 -8 -70 C-18 -58 -18 -38 -2 -26 Z" fill="#d97a3a"/><path d="M-12 -14 C-38 -30 -40 -64 -24 -78" fill="none" stroke="#ffb878" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`;
  sq1 += `<ellipse cx="2" cy="-28" rx="20" ry="26" fill="#e08a48"/><ellipse cx="6" cy="-24" rx="11" ry="17" fill="#fff0d8"/>`;
  sq1 += `<circle cx="14" cy="-58" r="18" fill="#e08a48"/><path d="M4 -70 L6 -88 L18 -74 Z" fill="#e08a48"/><path d="M20 -72 L30 -86 L28 -68 Z" fill="#e08a48"/>`;
  sq1 += `<ellipse cx="26" cy="-52" rx="12" ry="10" fill="#fff0d8"/><circle cx="33" cy="-55" r="3.2" fill="#4a2e38"/><circle cx="20" cy="-60" r="5.4" fill="#2c1c30"/><circle cx="18.6" cy="-61.8" r="1.8" fill="#fff"/>`;
  sq1 += `<path d="M14 -48 Q22 -42 30 -48" fill="none" stroke="#7a4a3a" stroke-width="2.4" stroke-linecap="round"/>`;
  sq1 += `<ellipse cx="22" cy="-30" rx="9" ry="7" fill="#e08a48"/><ellipse cx="32" cy="-28" rx="9" ry="7" fill="#e08a48"/><ellipse cx="28" cy="-22" rx="8" ry="9" fill="#b8743a"/><path d="M23 -28 Q28 -32 33 -28" fill="none" stroke="#6a4428" stroke-width="2.4"/>`;
  sq1 += `<ellipse cx="2" cy="-2" rx="15" ry="6" fill="#c96e32"/><ellipse cx="18" cy="-2" rx="14" ry="6" fill="#c96e32"/>`;
  sq1 += `</g>`;
  s.add(sq1);
  // --- GROUND SQUIRREL (right) watching ---
  let sq2 = `<g transform="translate(516 624)">`;
  sq2 += `<ellipse cx="0" cy="2" rx="36" ry="10" fill="#0a2a2e" opacity="0.45"/>`;
  sq2 += `<path d="M18 -18 C58 -28 66 -80 38 -100 C20 -112 6 -90 22 -76 C36 -62 38 -40 22 -30 Z" fill="#d97a3a"/><path d="M28 -22 C52 -36 56 -70 40 -88" fill="none" stroke="#ffb878" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`;
  sq2 += `<ellipse cx="0" cy="-24" rx="24" ry="34" fill="#e08a48"/><ellipse cx="-2" cy="-20" rx="14" ry="22" fill="#fff0d8"/>`;
  sq2 += `<ellipse cx="-8" cy="4" rx="14" ry="6" fill="#c96e32"/><ellipse cx="10" cy="5" rx="14" ry="6" fill="#c96e32"/>`;
  sq2 += `<circle cx="-10" cy="-58" r="20" fill="#e08a48"/><path d="M-20 -72 L-24 -92 L-8 -78 Z" fill="#e08a48"/><path d="M2 -74 L12 -90 L12 -70 Z" fill="#e08a48"/>`;
  sq2 += `<ellipse cx="-24" cy="-52" rx="12" ry="10" fill="#fff0d8"/><circle cx="-33" cy="-55" r="3.2" fill="#4a2e38"/><circle cx="-12" cy="-62" r="5.6" fill="#2c1c30"/><circle cx="-13.6" cy="-64" r="1.8" fill="#fff"/>`;
  sq2 += `<path d="M-24 -46 Q-16 -40 -8 -46" fill="none" stroke="#7a4a3a" stroke-width="2.4" stroke-linecap="round"/>`;
  sq2 += `<path d="M-20 -28 C-28 -26 -32 -20 -26 -14 C-18 -18 -10 -22 -4 -28" fill="none" stroke="#e08a48" stroke-width="11" stroke-linecap="round"/><circle cx="-28" cy="-14" r="6" fill="#e08a48"/>`;
  sq2 += `<circle cx="-30" cy="-20" r="5" fill="#b8743a"/><path d="M-33 -24 L-31 -18" stroke="#6a4428" stroke-width="2" stroke-linecap="round"/>`;
  sq2 += `</g>`;
  s.add(sq2);
  // foreground ferns, leaves, mushrooms, sparkles
  s.add(leaf(28, 798, 100, -62, "#267a52", "#8fe0a8"), leaf(66, 804, 88, -36, "#2f8f5e", "#a8ecb8"), leaf(574, 798, 100, -118, "#267a52", "#8fe0a8"), leaf(536, 804, 88, -144, "#2f8f5e", "#a8ecb8"));
  s.add(grassTuft(40, 762, 50, "#124a40"), grassTuft(460, 792, 42, "#124a40"), grassTuft(188, 788, 38, "#175a48"), grassTuft(574, 766, 44, "#124a40"));
  s.add(wildflower(232, 788, 36, 9, "#ffd1e8", "#ffe066", "#175a48", 6, -3), wildflower(486, 786, 34, 8, "#c4b2ff", "#ffe066", "#175a48", 6, 3), wildflower(344, 794, 30, 8, "#fff3cf", "#ffcf4a", "#175a48", 6, 2));
  // paint splashes in the air
  s.add(`<circle cx="380" cy="548" r="6" fill="#ff8fb8"/><circle cx="392" cy="528" r="4.4" fill="#ffe066"/><circle cx="368" cy="520" r="3.6" fill="#4fd6c8"/><circle cx="404" cy="552" r="3" fill="#b388ff"/><path d="M359 530 Q366 514 378 512" fill="none" stroke="#ffe6a8" stroke-width="2.4" stroke-dasharray="2 8" stroke-linecap="round"/>`);
  s.add(`<circle cx="420" cy="548" r="4.2" fill="#4fd6c8"/><circle cx="304" cy="620" r="4" fill="#ffe066"/><circle cx="196" cy="478" r="3.6" fill="#ff8fb8"/>`);
  // fireflies & glow dust
  for (const [fx, fy] of [[180, 340], [520, 330], [96, 540], [564, 560], [326, 300], [416, 250], [204, 636], [462, 622]] as const) {
    s.add(s.halo(fx, fy, 22, "#ffe6a0", 0.62, 0.34), dot(fx, fy, 2.6, "#fff8d0", 0.95));
  }
  s.add(dust(1496, 36, [50, 240], [560, 720], 100, ["#ffe6a8", "#ffd0e4", "#b8f8e8"], { rMax: 2.8, sparkle: 0.42, oMin: 0.4, oMax: 0.95 }));
  s.add(sparkle(190, 434, 7, "#fff6dc", 0.9), sparkle(510, 444, 7, "#fff6dc", 0.9), sparkle(300, 366, 6, "#ffe8b0", 0.85));
  s.vignette(0.4, "#04161c");
}

/* ================================================================== */
/* 150 — The Chimera's Picnic                                          */
/* ================================================================== */

export function card150(s: Scene): void {
  const sky = s.lin([[0, "#3d9edc"], [0.4, "#7fd0ee"], [0.75, "#c8eee4"], [1, "#fff4cc"]]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(92, 102, 200, "#fff2b0", 0.65, 0.3), s.halo(300, 620, 290, "#ffe6a0", 0.3, 0.46));
  s.add(`<circle cx="92" cy="102" r="46" fill="#fff4c4" filter="${s.glow(8, 2)}"/>`);
  s.add(cloud(300, 154, 210, "#ffffff", 0.92), cloud(498, 214, 170, "#fffdf8", 0.86), cloud(112, 250, 150, "#fffbf4", 0.72), cloud(390, 92, 120, "#fffdf8", 0.68));
  s.add(gull(170, 208, 0.65, "#fffdf8", 0.9, 2.8), gull(208, 190, 0.48, "#fffdf8", 0.85, 2.6), gull(448, 282, 0.52, "#fffdf8", 0.8, 2.6));
  // distant rolling hills
  s.add(ridge([[0, 456], [110, 414], [236, 442], [360, 404], [484, 438], [600, 410]], s.lin([[0, "#8fd09a"], [1, "#5ea888"]]), 820, { opacity: 0.9 }));
  s.add(ridge([[0, 510], [130, 476], [262, 502], [400, 470], [530, 500], [600, 484]], s.lin([[0, "#6fbe78"], [1, "#3f9064"]]), 820));
  s.add(roundTree(54, 548, 104, 56, "#7a5038", "#3f8f58", "#9ae098", "#ff9fb8"), roundTree(566, 540, 96, 52, "#7a5038", "#3a8658", "#96dc96", "#ffd166"));
  // sunny hill foreground
  s.add(ridge([[0, 592], [140, 562], [300, 586], [460, 558], [600, 584]], s.lin([[0, "#78cc6e"], [0.55, "#52a85a"], [1, "#35864c"]]), 820));
  s.add(`<path d="M0 712 Q150 672 300 698 Q460 724 600 682 L600 820 L0 820 Z" fill="${s.lin([[0, "#5cb462"], [1, "#2c7846"]])}" opacity="0.85"/>`);
  // wildflowers on hill
  const hillFlowers: Array<[number, number, number, number, string, string, number]> = [
    [40, 660, 34, 10, "#fff3cf", "#ffd166", -3], [84, 620, 28, 8, "#ff9fb8", "#ffe08a", 3], [548, 640, 34, 10, "#ffd166", "#e8933a", 3],
    [504, 600, 28, 8, "#c4b2ff", "#ffe08a", -3], [162, 598, 26, 8, "#ff9fb8", "#ffe08a", 2], [436, 592, 26, 8, "#fff3cf", "#ffcf4a", -2],
  ];
  for (const [fx, fy, fh, fr, fp, fc, fl] of hillFlowers) s.add(wildflower(fx, fy, fh, fr, fp, fc, "#2c7746", 7, fl, fx % 19));
  // --- CHECKERED PICNIC BLANKET ---
  const tl: Pt = [126, 634], tr: Pt = [480, 614], br: Pt = [580, 782], bl: Pt = [38, 792];
  const bil = (u: number, v: number): Pt => {
    const bx = bl[0] + (br[0] - bl[0]) * u;
    const by = bl[1] + (br[1] - bl[1]) * u;
    const tx = tl[0] + (tr[0] - tl[0]) * u;
    const ty = tl[1] + (tr[1] - tl[1]) * u;
    return [bx + (tx - bx) * v, by + (ty - by) * v];
  };
  let cloth = "";
  const colsN = 9, rowsN = 5;
  for (let r = 0; r < rowsN; r++) {
    for (let c = 0; c < colsN; c++) {
      const p00 = bil(c / colsN, r / rowsN);
      const p10 = bil((c + 1) / colsN, r / rowsN);
      const p11 = bil((c + 1) / colsN, (r + 1) / rowsN);
      const p01 = bil(c / colsN, (r + 1) / rowsN);
      const col = (r + c) % 2 === 0 ? "#fff0da" : "#e86472";
      cloth += `<path d="M${f(p00[0])} ${f(p00[1])} L${f(p10[0])} ${f(p10[1])} L${f(p11[0])} ${f(p11[1])} L${f(p01[0])} ${f(p01[1])} Z" fill="${col}"/>`;
    }
  }
  s.add(`<ellipse cx="304" cy="734" rx="288" ry="78" fill="#225e3c" opacity="0.32" transform="rotate(-2 304 734)"/>`);
  s.add(`<g>${cloth}</g>`);
  s.add(`<path d="M126 634 L480 614 L580 782 L38 792 Z" fill="none" stroke="#ffd166" stroke-width="7" stroke-linejoin="round" opacity="0.9"/>`);
  s.add(`<path d="M126 634 L480 614 L580 782 L38 792 Z" fill="none" stroke="#fff6e0" stroke-width="2.4" stroke-dasharray="3 10" stroke-linejoin="round" opacity="0.8"/>`);
  for (let i = 0; i < 21; i++) {
    const t = i / 20;
    const fx = bl[0] + (br[0] - bl[0]) * t;
    const fy = bl[1] + (br[1] - bl[1]) * t;
    s.add(`<line x1="${f(fx)}" y1="${f(fy)}" x2="${f(fx + 2)}" y2="${f(fy + 13)}" stroke="#ffd166" stroke-width="3.4" stroke-linecap="round"/>`);
  }
  // --- PICNIC BASKET (left) ---
  s.add(`<g transform="translate(96 624)">`);
  s.add(`<ellipse cx="6" cy="46" rx="76" ry="16" fill="#245c3c" opacity="0.4"/>`);
  s.add(`<path d="M-24 -36 C-10 -102 88 -100 100 -30 L86 -24 C76 -78 12 -80 0 -28 Z" fill="#b47a44"/><path d="M-18 -38 C-6 -92 80 -90 92 -32" fill="none" stroke="#e0b478" stroke-width="4" opacity="0.55"/>`);
  // open lid behind
  s.add(`<path d="M-60 -6 C-80 -52 -36 -76 8 -72 C48 -70 74 -46 58 -8 Z" fill="#b47a44" stroke="#8a5a34" stroke-width="3"/>`);
  s.add(`<path d="M-48 -16 C-62 -50 -28 -64 8 -62 C40 -60 60 -42 48 -16" fill="none" stroke="#e0b478" stroke-width="4" opacity="0.55"/>`);
  // cloth & goodies inside
  s.add(`<path d="M-58 -12 Q0 -28 60 -12 L52 4 Q0 -10 -50 4 Z" fill="#fff0d8"/><path d="M-44 -22 Q-36 -34 -28 -20 Q-18 -34 -8 -20 Q2 -32 12 -18 Q24 -32 34 -16 Q44 -26 50 -12 Z" fill="#fff6e8"/>`);
  s.add(`<path d="M-40 -24 L-64 -88 C-68 -98 -56 -102 -50 -92 L-16 -26 Z" fill="#e8b46a"/><path d="M-54 -82 L-28 -32 M-48 -90 L-22 -40" stroke="#c8863a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`);
  s.add(`<path d="M44 -22 L58 -88 C62 -100 78 -96 74 -82 L60 -18 Z" fill="#3f8f6a"/><rect x="54" y="-96" width="18" height="10" rx="4" fill="#2c6e50"/><rect x="50" y="-56" width="17" height="20" rx="3" fill="#fff0d8"/>`);
  s.add(`<circle cx="-4" cy="-28" r="18" fill="#e83a48"/><ellipse cx="-10" cy="-34" rx="5" ry="7" fill="#ff9a8a" opacity="0.7"/><path d="M-4 -44 Q2 -54 12 -50" fill="none" stroke="#6b4a2e" stroke-width="3" stroke-linecap="round"/>`, `<circle cx="22" cy="-24" r="15" fill="#ffd166"/><ellipse cx="18" cy="-30" rx="4" ry="6" fill="#fff6c8" opacity="0.7"/>`);
  // wicker body
  s.add(`<path d="M-62 -6 L58 -6 L46 46 Q0 58 -48 44 Z" fill="${s.lin([[0, "#d69a5c"], [0.55, "#b47a44"], [1, "#7a4c30"]], 0, 0, 0, 1)}"/>`);
  s.add(`<path d="M-58 6 Q0 18 54 6 M-54 20 Q0 32 50 20 M-50 34 Q0 44 48 34 M-30 -4 L-24 42 M0 -6 L0 46 M28 -4 L24 42" fill="none" stroke="#7a4c30" stroke-width="3.2" opacity="0.55"/>`);
  s.add(`<path d="M-62 -6 L58 -6" stroke="#f0c080" stroke-width="6" stroke-linecap="round"/>`);
  s.add(`</g>`);
  // --- LEMONADE STREAM (drawn before pitcher/bunny so ends nestle in cup) ---
  s.add(`<path d="M370 548 C378 566 388 580 402 594" fill="none" stroke="#ffe066" stroke-width="8" stroke-linecap="round"/>`, `<path d="M370 548 C378 566 388 580 402 594" fill="none" stroke="#fff6c0" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`, `<circle cx="380" cy="572" r="3.4" fill="#ffe066"/><circle cx="392" cy="588" r="2.6" fill="#fff3b0"/>`);
  // --- CHIMERA ---
  s.add(s.halo(252, 560, 250, "#ffe6a0", 0.4, 0.42));
  let ch = `<g transform="translate(252 558)">`;
  // dragon tail behind
  ch += strokePath("M52 34 C106 66 158 58 178 20 C192 -6 184 -36 164 -46", "#2f9a9a", 26);
  ch += strokePath("M52 34 C106 66 158 58 178 20 C192 -6 184 -36 164 -46", "#8ae8dc", 4, 'opacity="0.65" stroke-dasharray="10 18"');
  ch += `<path d="M88 54 q10 8 20 0 M114 56 q10 8 20 -2 M142 46 q10 6 18 -4 M164 24 q8 2 14 -8" fill="none" stroke="#c8fff0" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`;
  // little orange frill on tail
  for (const [fx, fy] of [[100, 46], [128, 50], [156, 34], [174, 4], [174, -22]] as const) ch += `<path d="M${fx} ${fy} L${fx + 14} ${fy - 10} L${fx + 6} ${fy + 8} Z" fill="#ffb347"/>`;
  // dragon tail head
  ch += `<circle cx="164" cy="-54" r="23" fill="#2f9a9a"/><ellipse cx="184" cy="-48" rx="21" ry="15" fill="#7fe0d4"/>`;
  ch += `<path d="M152 -74 C146 -94 162 -102 170 -82 Z" fill="#ffb347"/><path d="M174 -74 C180 -94 166 -104 158 -84 Z" fill="#ffb347"/>`;
  ch += eye(162, -60, 8.5, "#e89a20") + eye(186, -58, 6.4, "#e89a20");
  ch += `<ellipse cx="196" cy="-50" rx="2.8" ry="2.2" fill="#1f5e60"/><path d="M176 -42 Q188 -34 200 -42" fill="none" stroke="#1f5e60" stroke-width="2.8" stroke-linecap="round"/><path d="M186 -40 Q190 -34 194 -40 Z" fill="#ff8f9a"/>`;
  ch += `<circle cx="150" cy="-46" r="5" fill="#ff9f8a" opacity="0.45"/>`;
  // lion body
  const lionG = s.lin([[0, "#ffd27a"], [0.5, "#f2b04a"], [1, "#c88434"]], 0, 0, 0, 1);
  ch += `<ellipse cx="24" cy="44" rx="72" ry="64" fill="#e8a640"/>`;
  ch += `<path d="M-58 -18 C-74 26 -64 86 -36 108 C-4 122 44 106 58 62 C70 24 58 -24 34 -46 Z" fill="${lionG}"/>`;
  ch += `<ellipse cx="-14" cy="42" rx="42" ry="58" fill="#fff0c8"/>`;
  // left front leg & paw
  ch += `<path d="M-30 32 C-36 62 -42 84 -46 98" fill="none" stroke="#f2b04a" stroke-width="30" stroke-linecap="round"/>`;
  ch += `<ellipse cx="-48" cy="106" rx="26" ry="16" fill="#ffe0a0"/><path d="M-60 104 L-60 112 M-48 102 L-48 112 M-36 104 L-36 112" stroke="#c88434" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`;
  // hind foot
  ch += `<ellipse cx="54" cy="102" rx="36" ry="18" fill="#f2b04a"/><ellipse cx="42" cy="106" rx="18" ry="12" fill="#ffe0a0"/><path d="M34 104 L34 112 M44 102 L44 112 M54 104 L54 112" stroke="#c88434" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`;
  // right arm holding pitcher (arm up to paw)
  ch += `<path d="M30 18 C50 22 68 8 78 -6" fill="none" stroke="#f2b04a" stroke-width="27" stroke-linecap="round"/>`;
  // pitcher
  ch += `<g transform="translate(96 -14) rotate(28)">`;
  ch += `<path d="M-20 -24 L12 -24 L22 -12 L20 22 L-20 22 Z" fill="#fff8e8" opacity="0.82" stroke="#fff" stroke-width="2.5"/>`;
  ch += `<path d="M-17 -4 Q0 0 18 -4 L17 20 L-17 20 Z" fill="#ffd94a" opacity="0.92"/><ellipse cx="0" cy="-4" rx="16" ry="4" fill="#fff3b0"/>`;
  ch += `<path d="M-20 -16 C-44 -14 -44 14 -20 14" fill="none" stroke="#fff6e0" stroke-width="5" stroke-linecap="round"/>`;
  ch += `<circle cx="8" cy="-22" r="10" fill="#ffe14a" stroke="#fff6d0" stroke-width="2.5"/><path d="M8 -22 L8 -30 M8 -22 L15 -20 M8 -22 L12 -15 M8 -22 L4 -15 M8 -22 L1 -20" stroke="#fff6d0" stroke-width="1.3" opacity="0.85"/>`;
  ch += `<path d="M-12 -18 L-2 -18" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`;
  ch += `</g>`;
  ch += `<ellipse cx="79" cy="-6" rx="18" ry="15" fill="#ffd27a"/><path d="M68 -14 Q74 -2 84 0" fill="none" stroke="#c88434" stroke-width="2.4" opacity="0.6"/>`;
  // goat neck & head (upper left, behind mane)
  ch += `<path d="M-48 -106 C-64 -132 -78 -152 -86 -170 L-56 -184 C-46 -160 -32 -134 -18 -114 Z" fill="#fff0dc"/>`;
  ch += `<path d="M-58 -112 C-62 -134 -72 -152 -80 -166" fill="none" stroke="#e0c8a8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`;
  // bell
  ch += `<path d="M-54 -126 Q-40 -112 -30 -124" fill="none" stroke="#e8485a" stroke-width="6" stroke-linecap="round"/><circle cx="-42" cy="-114" r="9" fill="#ffd166" stroke="#c8923a" stroke-width="2.4"/><circle cx="-42" cy="-110" r="2.4" fill="#8a5a2a"/>`;
  // goat horns behind head
  ch += `<path d="M-64 -204 C-52 -242 -28 -250 -12 -234 C-28 -232 -42 -220 -50 -198 Z" fill="#d9a45a"/><path d="M-58 -208 C-48 -234 -30 -238 -20 -230" fill="none" stroke="#fff0c8" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`;
  ch += `<path d="M-88 -198 C-86 -232 -66 -244 -50 -232 C-64 -228 -74 -216 -78 -196 Z" fill="#c8944e"/>`;
  // goat ear
  ch += `<ellipse cx="-46" cy="-190" rx="16" ry="8" fill="#fff0dc" transform="rotate(-26 -46 -190)"/><ellipse cx="-46" cy="-190" rx="9" ry="4" fill="#ffb8c0" transform="rotate(-26 -46 -190)"/>`;
  // goat head
  ch += `<ellipse cx="-78" cy="-188" rx="33" ry="27" fill="#fff0dc"/>`;
  ch += `<ellipse cx="-100" cy="-178" rx="17" ry="13" fill="#ffe4cc"/>`;
  ch += `<path d="M-94 -170 C-98 -148 -88 -134 -82 -146 C-80 -156 -86 -162 -86 -170 Z" fill="#fff0dc"/>`;
  ch += eye(-82, -194, 8.5, "#3a2a4a") + eye(-58, -200, 6.8, "#3a2a4a");
  ch += `<path d="M-92 -208 Q-82 -214 -72 -208" fill="none" stroke="#b8946a" stroke-width="3" stroke-linecap="round"/>`;
  ch += `<ellipse cx="-106" cy="-182" rx="3.4" ry="2.6" fill="#b87a6a"/><path d="M-112 -172 Q-102 -164 -92 -172" fill="none" stroke="#8a5a4a" stroke-width="2.6" stroke-linecap="round"/>`;
  ch += blush(-74, -178, 8, "#ff9f9a", 0.5);
  // little sandwich in goat mouth
  ch += `<g transform="translate(-112 -162) rotate(-16)"><path d="M-16 6 L18 6 L-2 -16 Z" fill="#f6d89a"/><path d="M-14 3 L16 3" stroke="#6fc86a" stroke-width="4" stroke-linecap="round"/><path d="M-10 8 L12 8" stroke="#e85a5a" stroke-width="4" stroke-linecap="round"/><path d="M-16 6 L18 6 L14 12 L-12 12 Z" fill="#e8c078"/></g>`;
  // lion mane
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 - 0.3;
    const mx = -2 + Math.cos(a) * 47;
    const my = -74 + Math.sin(a) * 43;
    ch += `<circle cx="${f(mx)}" cy="${f(my)}" r="25" fill="${i % 2 === 0 ? "#c86532" : "#df7a36"}"/>`;
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.4;
    ch += `<circle cx="${f(-2 + Math.cos(a) * 44)}" cy="${f(-74 + Math.sin(a) * 40)}" r="15" fill="#f09a4a" opacity="0.55"/>`;
  }
  // goat neck joining the lion's back (overlay so it reads as one beast)
  ch += `<path d="M-72 -176 C-62 -152 -50 -132 -38 -112" fill="none" stroke="#fff0dc" stroke-width="24" stroke-linecap="round"/><path d="M-66 -170 C-58 -150 -48 -132 -40 -116" fill="none" stroke="#e0c8a8" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`;
  // lion ears peeking
  ch += `<circle cx="-38" cy="-108" r="15" fill="#f2b04a"/><circle cx="-38" cy="-108" r="8" fill="#ffb0b0"/>`;
  ch += `<circle cx="34" cy="-108" r="15" fill="#f2b04a"/><circle cx="34" cy="-108" r="8" fill="#ffb0b0"/>`;
  // lion face
  ch += `<ellipse cx="-2" cy="-72" rx="47" ry="42" fill="#ffd27a"/>`;
  // eyes
  ch += eye(-19, -80, 9.5, "#5a3324") + eye(15, -80, 9.5, "#5a3324");
  ch += `<path d="M-32 -94 Q-20 -100 -10 -92 M8 -92 Q20 -100 32 -94" fill="none" stroke="#b8782a" stroke-width="3.6" stroke-linecap="round"/>`;
  // muzzle
  ch += `<ellipse cx="-15" cy="-55" rx="20" ry="15" fill="#fff3dc"/><ellipse cx="11" cy="-55" rx="20" ry="15" fill="#fff3dc"/>`;
  ch += `<ellipse cx="-2" cy="-61" rx="9" ry="6.6" fill="#7a4036"/><ellipse cx="-4" cy="-63" rx="3" ry="1.8" fill="#fff" opacity="0.5"/>`;
  ch += `<path d="M-2 -55 Q-12 -42 -23 -50 M-2 -55 Q8 -42 19 -50" fill="none" stroke="#5a3228" stroke-width="3.2" stroke-linecap="round"/>`;
  ch += `<path d="M-11 -47 Q-2 -34 7 -47 Q-2 -42 -11 -47 Z" fill="#7a3644"/><ellipse cx="-2" cy="-42" rx="5" ry="3.4" fill="#ff8f9a"/>`;
  ch += `<path d="M-34 -56 L-54 -60 M-34 -50 L-54 -46 M30 -56 L50 -60 M30 -50 L50 -46" stroke="#fff6e0" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>`;
  ch += blush(-36, -62, 10, "#ff8f8a", 0.55) + blush(34, -62, 10, "#ff8f8a", 0.55);
  // little tuft on top
  ch += `<path d="M-10 -114 Q-2 -130 8 -116 Q2 -110 -2 -104 Q-4 -110 -10 -114 Z" fill="#e8883a"/>`;
  ch += `</g>`;
  s.add(ch);
  // --- BUNNY FRIEND with cup ---
  let bun = `<g transform="translate(440 606)">`;
  bun += `<ellipse cx="2" cy="44" rx="44" ry="12" fill="#245c3c" opacity="0.35"/>`;
  // ears
  bun += `<ellipse cx="-18" cy="-94" rx="11" ry="34" fill="#fffdf8" transform="rotate(-10 -18 -94)"/><ellipse cx="-18" cy="-94" rx="5.5" ry="24" fill="#ffc0d0" transform="rotate(-10 -18 -94)"/>`;
  bun += `<ellipse cx="12" cy="-96" rx="11" ry="34" fill="#fffdf8" transform="rotate(10 12 -96)"/><ellipse cx="12" cy="-96" rx="5.5" ry="24" fill="#ffc0d0" transform="rotate(10 12 -96)"/>`;
  // tail & body
  bun += `<circle cx="30" cy="20" r="14" fill="#fffdf8"/><ellipse cx="4" cy="10" rx="29" ry="35" fill="#fffdf8"/>`;
  bun += `<path d="M-18 10 Q-10 34 8 40 Q22 30 22 4 Q4 22 -18 10 Z" fill="#c8f0e0" opacity="0.85"/>`;
  bun += `<ellipse cx="-10" cy="42" rx="16" ry="8" fill="#fff8f0"/><ellipse cx="18" cy="42" rx="16" ry="8" fill="#fff8f0"/>`;
  // head
  bun += `<circle cx="-4" cy="-38" r="28" fill="#fffdf8"/>`;
  // sunhat
  bun += `<ellipse cx="-4" cy="-60" rx="40" ry="10" fill="#ffe0a0"/><path d="M-26 -62 C-26 -90 18 -90 18 -62 Z" fill="#ffd27a"/><path d="M-26 -66 Q-4 -58 18 -66" fill="none" stroke="#2f9a94" stroke-width="6" stroke-linecap="round"/>`;
  bun += `<circle cx="14" cy="-76" r="6" fill="#ff9fb8"/><circle cx="14" cy="-76" r="2.4" fill="#ffe08a"/>`;
  // face
  bun += eye(-16, -42, 7.5, "#3a2838") + eye(7, -42, 7.5, "#3a2838");
  bun += `<ellipse cx="-5" cy="-32" rx="5" ry="3.8" fill="#ff9fb0"/><path d="M-5 -28 Q-12 -22 -17 -26 M-5 -28 Q2 -22 8 -26" fill="none" stroke="#7a4a4a" stroke-width="2.4" stroke-linecap="round"/>`;
  bun += blush(-22, -32, 7, "#ff9fb0", 0.55) + blush(12, -32, 7, "#ff9fb0", 0.55);
  bun += `<path d="M-22 -30 L-38 -34 M-22 -25 L-38 -24 M12 -30 L28 -34 M12 -25 L28 -24" stroke="#e8d8d0" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>`;
  // arm & cup
  bun += `<path d="M-4 -2 C-16 2 -26 4 -34 4" fill="none" stroke="#fffdf8" stroke-width="11" stroke-linecap="round"/>`;
  bun += `<g transform="translate(-38 4)"><rect x="-13" y="-12" width="24" height="24" rx="5" fill="#ffd166"/><path d="M-13 -4 L11 -4" stroke="#fff3c0" stroke-width="3" opacity="0.8"/><path d="M11 -6 C22 -6 22 8 11 8" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/><ellipse cx="-1" cy="-12" rx="11" ry="3.4" fill="#fff3b0"/></g>`;
  bun += `<ellipse cx="-34" cy="3" rx="7" ry="6" fill="#fffdf8"/>`;
  bun += `</g>`;
  s.add(bun);
  // --- HEDGEHOG FRIEND ---
  let hed = `<g transform="translate(522 656)">`;
  hed += `<ellipse cx="0" cy="20" rx="38" ry="10" fill="#245c3c" opacity="0.35"/>`;
  // spikes
  for (let i = 0; i < 9; i++) {
    const a = (-170 + i * 21) * (Math.PI / 180);
    const bx = Math.cos(a) * 25;
    const by = Math.sin(a) * 22 - 2;
    const tx = Math.cos(a) * 45;
    const ty = Math.sin(a) * 39 - 2;
    const nx = -Math.sin(a) * 9;
    const ny = Math.cos(a) * 9;
    hed += `<path d="M${f(bx - nx)} ${f(by - ny)} L${f(tx)} ${f(ty)} L${f(bx + nx)} ${f(by + ny)} Z" fill="${i % 2 === 0 ? "#6b4632" : "#8a5e42"}"/>`;
  }
  hed += `<ellipse cx="0" cy="0" rx="34" ry="26" fill="#c98452"/>`;
  hed += `<ellipse cx="-6" cy="4" rx="22" ry="15" fill="#e8a468" opacity="0.7"/>`;
  // face pointing left
  hed += `<ellipse cx="-28" cy="-2" rx="20" ry="16" fill="#ffe0b8"/>`;
  hed += `<circle cx="-46" cy="-2" r="4.6" fill="#3a2632"/><circle cx="-28" cy="-8" r="5.6" fill="#2c1c30"/><circle cx="-29.6" cy="-9.8" r="1.8" fill="#fff"/>`;
  hed += `<path d="M-36 4 Q-28 10 -20 4" fill="none" stroke="#7a4a3a" stroke-width="2.4" stroke-linecap="round"/>`;
  hed += `<circle cx="-14" cy="2" r="5" fill="#ff9f9a" opacity="0.45"/>`;
  hed += `<ellipse cx="-22" cy="22" rx="12" ry="6" fill="#8a5e42"/><ellipse cx="6" cy="22" rx="12" ry="6" fill="#8a5e42"/>`;
  // tiny sandwich
  hed += `<g transform="translate(-32 12) rotate(-10)"><path d="M-11 4 L12 4 L0 -10 Z" fill="#f6d89a"/><path d="M-9 2 L10 2" stroke="#6fc86a" stroke-width="3.4" stroke-linecap="round"/><path d="M-6 6 L8 6" stroke="#e85a5a" stroke-width="3" stroke-linecap="round"/></g>`;
  hed += `</g>`;
  s.add(hed);
  // little bluebird on blanket
  let bbird = `<g transform="translate(352 682)">`;
  bbird += `<ellipse cx="0" cy="14" rx="16" ry="5" fill="#245c3c" opacity="0.3"/>`;
  bbird += `<ellipse cx="0" cy="0" rx="16" ry="13" fill="#5ab8e8"/><ellipse cx="-2" cy="5" rx="10" ry="7" fill="#fff0d8"/>`;
  bbird += `<circle cx="-10" cy="-10" r="10" fill="#6fc4f0"/><path d="M-20 -12 L-30 -9 L-20 -6 Z" fill="#ffb347"/><circle cx="-12" cy="-12" r="2.6" fill="#2c2030"/><circle cx="-13" cy="-13" r="0.9" fill="#fff"/>`;
  bbird += `<path d="M2 -2 C10 -8 18 -4 16 4 C10 4 4 2 2 -2 Z" fill="#3f98d0"/><path d="M8 12 L8 17 M-2 12 L-2 17 M-5 17 L11 17 M-8 17 L5 17" stroke="#e8933a" stroke-width="2.2" stroke-linecap="round"/>`;
  bbird += `</g>`;
  s.add(bbird);
  // --- sandwiches plate, fruit bowl, cupcakes foreground ---
  s.add(`<g transform="translate(300 716)">`);
  s.add(`<ellipse cx="0" cy="10" rx="58" ry="17" fill="#245c3c" opacity="0.32"/>`);
  s.add(`<ellipse cx="0" cy="0" rx="58" ry="18" fill="#fff6e8"/><ellipse cx="0" cy="0" rx="46" ry="13" fill="#ffffff"/><ellipse cx="0" cy="0" rx="58" ry="18" fill="none" stroke="#7fc8d8" stroke-width="3.4"/>`);
  // three sandwich halves
  const sandwich = (sx: number, sy: number, rot: number, sc = 1): string =>
    `<g transform="translate(${sx} ${sy}) rotate(${rot}) scale(${sc})"><path d="M-24 10 L24 10 L-2 -26 Z" fill="#f2cf8e"/><path d="M-21 6 L22 6 L-2 -22 Z" fill="#ffe8b8"/><path d="M-20 4 L20 4" stroke="#6fc86a" stroke-width="5" stroke-linecap="round"/><path d="M-17 8 L16 8" stroke="#e85a5a" stroke-width="4.4" stroke-linecap="round"/><path d="M-6 -6 L10 -6" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/><path d="M-22 10 L24 10 L20 16 L-18 16 Z" fill="#d9a45a"/></g>`;
  s.add(sandwich(-18, -2, -8, 0.92), sandwich(14, 2, 10, 0.92), sandwich(0, -16, 2, 0.88));
  s.add(`</g>`);
  // strawberry bowl bottom right
  s.add(`<g transform="translate(494 742)">`);
  s.add(`<ellipse cx="0" cy="22" rx="48" ry="12" fill="#245c3c" opacity="0.32"/>`);
  s.add(`<path d="M-42 -6 Q-36 26 0 28 Q36 26 42 -6 Z" fill="#2f9a94"/><ellipse cx="0" cy="-6" rx="42" ry="12" fill="#7fe0d0"/><path d="M-38 -2 Q0 12 38 -2" fill="none" stroke="#fff6e0" stroke-width="3" opacity="0.6"/>`);
  for (const [fx, fy, fr, fc] of [[-22, -12, 13, "#e83a4a"], [-2, -18, 14, "#f24a58"], [20, -12, 13, "#e83a4a"], [-10, -24, 11, "#f25a5a"], [12, -24, 11, "#e8424a"]] as const) {
    s.add(`<circle cx="${fx}" cy="${fy}" r="${fr}" fill="${fc}"/><ellipse cx="${fx - fr * 0.3}" cy="${fy - fr * 0.3}" rx="${fr * 0.22}" ry="${fr * 0.3}" fill="#ffb8b0" opacity="0.65"/><path d="M${fx - 5} ${fy - fr + 2} L${fx} ${fy - fr - 3} L${fx + 4} ${fy - fr + 2} L${fx + 8} ${fy - fr + 1}" fill="none" stroke="#4fa85a" stroke-width="3.4" stroke-linecap="round"/>`);
  }
  s.add(`</g>`);
  // cupcakes
  s.add(`<g transform="translate(552 700)">`);
  s.add(`<ellipse cx="0" cy="18" rx="30" ry="8" fill="#245c3c" opacity="0.3"/>`);
  s.add(`<path d="M-18 -2 L18 -2 L13 18 L-13 18 Z" fill="#7fc8d8"/><path d="M-18 -2 L-10 18 M-6 -2 L-4 18 M6 -2 L4 18 M18 -2 L10 18" stroke="#4f98b0" stroke-width="2.4" opacity="0.55"/>`);
  s.add(`<path d="M-20 -2 C-24 -18 -10 -20 -8 -14 C-8 -26 8 -26 8 -14 C14 -20 24 -14 20 -2 Z" fill="#ffd1e0"/><path d="M-16 -8 C-8 -14 6 -14 16 -8" fill="none" stroke="#ff9fb8" stroke-width="3" stroke-linecap="round" opacity="0.75"/><circle cx="0" cy="-22" r="5.4" fill="#e83a4a"/><path d="M0 -27 Q2 -32 6 -31" fill="none" stroke="#4fa85a" stroke-width="2.4" stroke-linecap="round"/>`);
  s.add(`</g>`);
  // lemon halves & apple near basket
  s.add(`<g transform="translate(184 744)"><circle cx="0" cy="0" r="16" fill="#fff0a0"/><circle cx="0" cy="0" r="12" fill="#ffe066"/><path d="M0 0 L0 -12 M0 0 L11 -5 M0 0 L9 8 M0 0 L-9 8 M0 0 L-11 -5" stroke="#fff8d0" stroke-width="1.8" opacity="0.85"/></g>`);
  s.add(`<circle cx="222" cy="776" r="16" fill="#e83a48"/><ellipse cx="216" cy="770" rx="4.6" ry="6.4" fill="#ff9a8a" opacity="0.7"/><path d="M222 760 Q228 750 238 754" fill="none" stroke="#6b4a2e" stroke-width="3" stroke-linecap="round"/>`);
  // foreground grass, flowers, butterflies
  s.add(grassTuft(30, 794, 50, "#246a40"), grassTuft(572, 792, 50, "#246a40"), grassTuft(96, 772, 34, "#2e7a4a"), grassTuft(544, 764, 34, "#2e7a4a"));
  s.add(wildflower(56, 760, 46, 12, "#fff3cf", "#ffd166", "#246a40", 7, -4), wildflower(586, 752, 42, 11, "#ff9fb8", "#ffe08a", "#246a40", 6, 4), wildflower(134, 792, 32, 9, "#c4b2ff", "#ffe08a", "#246a40", 6, -2), wildflower(420, 794, 30, 9, "#fff3cf", "#ffcf4a", "#246a40", 6, 3));
  const bfly = (bx: number, by: number, sc: number, c1: string, c2: string, rot: number): string =>
    `<g transform="translate(${bx} ${by}) rotate(${rot}) scale(${sc})"><path d="M0 0 C-22 -26 -40 -14 -26 4 C-18 14 -6 8 0 0 Z" fill="${c1}"/><path d="M0 0 C22 -26 40 -14 26 4 C18 14 6 8 0 0 Z" fill="${c1}"/><path d="M0 4 C-16 18 -26 26 -12 26 C-4 26 0 14 0 4 Z" fill="${c2}"/><path d="M0 4 C16 18 26 26 12 26 C4 26 0 14 0 4 Z" fill="${c2}"/><ellipse cx="0" cy="4" rx="3.4" ry="12" fill="#4a3038"/><circle cx="-12" cy="-8" r="4" fill="#fff" opacity="0.4"/><circle cx="12" cy="-8" r="4" fill="#fff" opacity="0.4"/></g>`;
  s.add(bfly(160, 420, 1.0, "#ffb347", "#ffd166", -16), bfly(506, 426, 0.9, "#ff9fc4", "#ffd1e0", 18), bfly(390, 566, 0.72, "#c4a8ff", "#e6d8ff", 8));
  s.add(dust(1502, 30, [40, 260], [560, 700], 90, ["#fff3c4", "#ffd1e0", "#ffffff"], { rMax: 2.8, sparkle: 0.36, oMin: 0.4, oMax: 0.9 }));
  s.vignette(0.28, "#123a30");
}

/* ================================================================== */
/* 151 — The Ogre's Flower Crown                                       */
/* ================================================================== */

export function card151(s: Scene): void {
  const sky = s.lin([[0, "#7fcbe8"], [0.42, "#b8e6ee"], [0.74, "#ffe9d8"], [1, "#ffd6dc"]]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(498, 100, 230, "#fff2b8", 0.66, 0.3), s.halo(400, 560, 200, "#ffe0a0", 0.4, 0.42));
  s.add(`<circle cx="500" cy="98" r="46" fill="#fff4c4" filter="${s.glow(9, 2)}"/>`);
  s.add(cloud(104, 156, 200, "#ffffff", 0.92), cloud(332, 100, 138, "#fffdf8", 0.86), cloud(520, 214, 168, "#fff8f4", 0.72), cloud(54, 286, 140, "#fffbf4", 0.6));
  s.add(gull(186, 196, 0.65, "#fffdf8", 0.9, 2.8), gull(224, 178, 0.48, "#fffdf8", 0.85, 2.6), gull(430, 246, 0.52, "#fffdf8", 0.8, 2.6));
  // far hills
  s.add(ridge([[0, 452], [104, 418], [224, 446], [350, 408], [486, 442], [600, 414]], s.lin([[0, "#b4c4ec"], [1, "#8f9fda"]]), 820, { opacity: 0.9 }));
  s.add(ridge([[0, 512], [126, 480], [262, 506], [396, 474], [526, 504], [600, 488]], s.lin([[0, "#8fd08a"], [1, "#62aa7a"]]), 820));
  s.add(ridge([[0, 588], [136, 556], [286, 582], [436, 554], [600, 580]], s.lin([[0, "#9be08c"], [0.55, "#72bc70"], [1, "#4b9a5e"]]), 820));
  s.add(`<path d="M0 700 Q150 660 304 688 Q460 716 600 674 L600 820 L0 820 Z" fill="${s.lin([[0, "#6fc06c"], [1, "#3a8852"]])}" opacity="0.88"/>`);
  s.add(lightShaft(s, [[470, 60], [600, 140], [420, 620], [240, 560]], "#fff2c0", 0.2, 16));
  // midground flowers
  const midF: Array<[number, number, number, number, string, string, number]> = [
    [44, 622, 34, 10, "#fffaf0", "#ffd166", -3], [96, 596, 28, 8, "#ff9fb8", "#ffe08a", 3], [548, 602, 34, 10, "#fffaf0", "#ffd166", 3],
    [504, 586, 28, 8, "#c4b2ff", "#ffe08a", -3], [172, 588, 26, 8, "#ffd166", "#e8933a", 2], [452, 592, 26, 8, "#fffaf0", "#ffd166", -2], [352, 604, 22, 7, "#ff9fb8", "#ffe08a", 4],
  ];
  for (const [fx, fy, fh, fr, fp, fc, fl] of midF) s.add(wildflower(fx, fy, fh, fr, fp, fc, "#3a8252", 9, fl, fx % 23));
  // --- OGRE ---
  s.add(ellipse(244, 700, 190, 32, "#2f6e48", 'opacity="0.36"'));
  s.add(s.halo(318, 556, 250, "#ffe8b0", 0.36, 0.42));
  const ogreG = s.lin([[0, "#a2dc94"], [0.5, "#74ba76"], [1, "#4c8e60"]], 0, 0, 0, 1);
  const flowerHalo = s.halo(204, -174, 110, "#ffd6e0", 0.6, 0.36);
  let og = `<g transform="translate(226 688)">`;
  // folded legs & feet
  og += `<ellipse cx="-52" cy="-30" rx="68" ry="48" fill="#5f9e66"/><ellipse cx="48" cy="-14" rx="48" ry="26" fill="#558e60"/>`;
  og += `<ellipse cx="-8" cy="0" rx="36" ry="17" fill="#74b878"/><ellipse cx="52" cy="4" rx="26" ry="13" fill="#6aac72"/>`;
  og += `<circle cx="-34" cy="4" r="8" fill="#9ad696"/><circle cx="-14" cy="8" r="8" fill="#9ad696"/><circle cx="8" cy="4" r="8" fill="#9ad696"/>`;
  // torso
  og += `<ellipse cx="16" cy="-138" rx="98" ry="110" fill="${ogreG}"/>`;
  og += `<ellipse cx="28" cy="-112" rx="60" ry="74" fill="#b2e6a2" opacity="0.52"/>`;
  og += `<path d="M22 -78 Q28 -72 34 -78" fill="none" stroke="#4c8e60" stroke-width="3.6" stroke-linecap="round" opacity="0.65"/>`;
  // patched vest panels
  og += `<path d="M-72 -206 C-98 -150 -90 -78 -54 -44 L-28 -58 C-56 -100 -62 -156 -44 -198 Z" fill="#c8784c"/>`;
  og += `<path d="M74 -224 C104 -166 98 -86 66 -48 L42 -62 C66 -104 68 -168 52 -214 Z" fill="#b86a44"/>`;
  og += `<path d="M-64 -178 C-78 -136 -74 -92 -56 -64 M66 -196 C80 -152 76 -104 60 -72" fill="none" stroke="#f0b078" stroke-width="3.4" stroke-linecap="round" opacity="0.5"/>`;
  // patch on vest
  og += `<rect x="-76" y="-128" width="24" height="22" rx="4" fill="#ffd166" transform="rotate(-12 -64 -117)"/><path d="M-72 -124 L-58 -114 M-58 -126 L-72 -112" stroke="#b86a44" stroke-width="2.4" opacity="0.7"/>`;
  // left arm resting on knee
  og += `<path d="M-72 -198 C-112 -164 -118 -102 -90 -62 C-78 -46 -58 -52 -62 -72" fill="none" stroke="#6eae70" stroke-width="40" stroke-linecap="round"/>`;
  og += `<ellipse cx="-64" cy="-42" rx="30" ry="22" fill="#82c284" transform="rotate(16 -64 -42)"/><path d="M-76 -34 Q-66 -26 -54 -32 M-70 -44 Q-60 -36 -48 -42" fill="none" stroke="#4c8e60" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`;
  // right arm extended holding flower
  og += `<path d="M62 -208 C104 -218 148 -190 168 -152" fill="none" stroke="#6eae70" stroke-width="40" stroke-linecap="round"/>`;
  og += `<path d="M74 -214 C110 -216 140 -192 160 -160" fill="none" stroke="#a8e09a" stroke-width="6" stroke-linecap="round" opacity="0.4"/>`;
  og += `<ellipse cx="176" cy="-140" rx="30" ry="24" fill="#82c284" transform="rotate(26 176 -140)"/>`;
  // flower stem & bloom in hand
  og += `<path d="M176 -142 C186 -152 192 -160 200 -168" fill="none" stroke="#3f8a58" stroke-width="7" stroke-linecap="round"/>`;
  og += leaf(188, -156, 26, -154, "#4f9e62", "#b8ecb0") + leaf(190, -158, 24, -34, "#5aae6c", "#c8f4c0");
  og += flowerHalo + flowerHead(204, -174, 31, "#ff9fc0", "#ffe08a", 10, 8) + flowerHead(204, -174, 20, "#ffc0d8", "#ffd166", 9, 20);
  og += `<circle cx="204" cy="-174" r="9" fill="#ffe08a"/><circle cx="202" cy="-176" r="3" fill="#fff6d0"/>`;
  // fingers over stem
  og += `<ellipse cx="181" cy="-150" rx="11" ry="8" fill="#8fd090" transform="rotate(36 181 -150)"/><ellipse cx="172" cy="-136" rx="11" ry="8" fill="#8fd090" transform="rotate(-8 172 -136)"/>`;
  // head group
  og += `<g transform="translate(12 -276)">`;
  // ears
  og += `<path d="M-48 -24 C-82 -44 -96 -14 -60 4 Z" fill="#6eae70"/><path d="M-54 -20 C-74 -30 -80 -14 -62 -2 Z" fill="#ffb8c0"/>`;
  og += `<path d="M50 -26 C86 -46 100 -14 62 4 Z" fill="#6eae70"/><path d="M56 -22 C76 -32 82 -14 64 -2 Z" fill="#ffb8c0"/>`;
  // face
  og += `<circle cx="0" cy="0" r="64" fill="${s.radAt([[0, "#a2dc94"], [0.68, "#7cbe7c"], [1, "#529064"]], -14, -18, 72)}"/>`;
  og += `<ellipse cx="2" cy="24" rx="48" ry="36" fill="#8fd08c" opacity="0.45"/>`;
  // eyes
  og += eye(-22, -12, 13, "#6a4a2a") + eye(26, -12, 13, "#6a4a2a");
  og += `<path d="M-38 -34 Q-22 -42 -6 -32 M10 -32 Q26 -42 42 -34" fill="none" stroke="#3f7a58" stroke-width="5.4" stroke-linecap="round"/>`;
  og += `<path d="M-40 -26 L-48 -30 M44 -26 L52 -30" stroke="#3f7a58" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`;
  // nose
  og += `<ellipse cx="4" cy="10" rx="22" ry="17" fill="#4f9060"/><ellipse cx="-3" cy="4" rx="6" ry="3.8" fill="#a8e09a" opacity="0.65"/>`;
  // smile + tusks
  og += `<path d="M-28 30 Q4 48 34 28 Q4 40 -28 30 Z" fill="#365a4a"/>`;
  og += `<path d="M-28 31 L-24 14 L-17 31 Z" fill="#fff3d6"/><path d="M21 31 L28 14 L33 30 Z" fill="#fff3d6"/>`;
  og += `<path d="M-2 38 Q4 44 10 38" fill="none" stroke="#e88a9a" stroke-width="4" stroke-linecap="round"/>`;
  // cheeks
  og += blush(-40, 12, 14, "#ff8f8a", 0.55) + blush(46, 10, 13, "#ff8f8a", 0.5);
  og += scatter(1513, 10, [-48, -2, 52, 28], ["#4c8e60"], 1.6, 2.8, 0.35, 0.6);
  // mossy hair tufts at brow
  og += `<circle cx="-30" cy="-54" r="12" fill="#5f9e66"/><circle cx="-8" cy="-60" r="11" fill="#6eae70"/><circle cx="24" cy="-56" r="12" fill="#5f9e66"/><circle cx="44" cy="-46" r="10" fill="#6eae70"/>`;
  // flower crown
  og += `<path d="M-56 -42 Q0 -76 58 -42" fill="none" stroke="#3f8258" stroke-width="12" stroke-linecap="round"/>`;
  og += leaf(-52, -40, 28, -136, "#4f9e62", "#c0f0b8") + leaf(-26, -58, 28, -104, "#5aae6c", "#c8f4c0") + leaf(30, -58, 28, -72, "#5aae6c", "#c8f4c0") + leaf(56, -42, 28, -44, "#4f9e62", "#c0f0b8");
  og += flowerHead(-38, -56, 16, "#c4b2ff", "#ffe08a", 8, 10) + flowerHead(44, -56, 15, "#ffd166", "#ff9f5a", 8, 26);
  og += flowerHead(-22, -64, 23, "#fffaf0", "#ffd166", 11, 0) + roseSmall(14, -76, 22, 14, "#ff9fc0", "#ffc8dc", "#ffe6ef", "#c85a7a");
  og += flowerHead(38, -50, 16, "#fffaf0", "#ffd166", 10, 18);
  og += `<circle cx="-50" cy="-58" r="5.4" fill="#ff9fb8"/><circle cx="60" cy="-50" r="5" fill="#c4b2ff"/><circle cx="0" cy="-58" r="4.4" fill="#7fe0c8"/>`;
  // ribbons trailing
  og += `<path d="M-48 -40 C-82 -34 -102 -12 -112 12 M-44 -44 C-78 -46 -100 -30 -116 -6" fill="none" stroke="#9be8d0" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
  og += `</g>`;
  og += `</g>`;
  s.add(og);
  // --- MOUSE on mossy stone ---
  s.add(`<ellipse cx="444" cy="686" rx="66" ry="24" fill="#2f6e48" opacity="0.36"/>`);
  s.add(`<ellipse cx="444" cy="676" rx="58" ry="22" fill="#8a8aa4"/><ellipse cx="440" cy="666" rx="52" ry="18" fill="#a4a4bc"/>`);
  s.add(`<path d="M392 666 Q440 646 490 664 Q462 658 440 660 Q414 658 392 666 Z" fill="#6fae6a"/>`);
  s.add(s.halo(424, 524, 90, "#ffd0e4", 0.5, 0.36));
  let mouse = `<g transform="translate(438 656)">`;
  // tail
  mouse += `<path d="M12 4 C48 14 68 4 64 -18 C62 -30 48 -30 48 -18" fill="none" stroke="#d0b0b8" stroke-width="6" stroke-linecap="round"/>`;
  // feet
  mouse += `<ellipse cx="-8" cy="6" rx="12" ry="6" fill="#d8b8c0"/><ellipse cx="10" cy="6" rx="12" ry="6" fill="#d8b8c0"/>`;
  // body
  mouse += `<ellipse cx="2" cy="-22" rx="24" ry="31" fill="#c8b8c2"/><ellipse cx="-6" cy="-20" rx="14" ry="23" fill="#fff0e8"/>`;
  // ears
  mouse += `<circle cx="-28" cy="-78" r="19" fill="#c8b8c2"/><circle cx="-28" cy="-78" r="12" fill="#ffb8c4"/>`;
  mouse += `<circle cx="8" cy="-84" r="19" fill="#c8b8c2"/><circle cx="8" cy="-84" r="12" fill="#ffb8c4"/>`;
  // raised arms reaching for the flower
  mouse += `<path d="M-8 -32 C-20 -38 -30 -48 -36 -58" fill="none" stroke="#c8b8c2" stroke-width="9" stroke-linecap="round"/>`;
  mouse += `<path d="M4 -26 C-8 -32 -20 -40 -26 -48" fill="none" stroke="#bcaeb8" stroke-width="8.5" stroke-linecap="round"/>`;
  mouse += `<circle cx="-37" cy="-60" r="5.6" fill="#f0c8d0"/><circle cx="-27" cy="-50" r="5.2" fill="#f0c8d0"/>`;
  // head
  mouse += `<circle cx="-10" cy="-56" r="26" fill="#d0c0ca"/>`;
  mouse += `<ellipse cx="-32" cy="-50" rx="17" ry="13" fill="#fff0e8"/>`;
  mouse += `<circle cx="-47" cy="-53" r="5" fill="#ff8fa3"/><ellipse cx="-45" cy="-55" rx="1.8" ry="1.2" fill="#fff" opacity="0.8"/>`;
  mouse += eye(-22, -62, 7.2, "#3a2a44");
  mouse += `<path d="M-44 -44 Q-36 -36 -28 -42" fill="none" stroke="#8a5a68" stroke-width="2.4" stroke-linecap="round"/>`;
  mouse += blush(-28, -44, 7, "#ff9fb8", 0.6);
  mouse += `<path d="M-48 -58 L-68 -62 M-48 -52 L-68 -48 M-44 -64 L-60 -72" stroke="#fff6f0" stroke-width="2" stroke-linecap="round" opacity="0.85"/>`;
  // tiny flower tucked by ear
  mouse += flowerHead(8, -90, 8, "#fffaf0", "#ffd166", 8, 8) + `<path d="M8 -82 Q12 -74 6 -72" fill="none" stroke="#4f9e62" stroke-width="2.4" stroke-linecap="round"/>`;
  mouse += `</g>`;
  s.add(mouse);
  // sparkle trail between flower & mouse
  s.add(sparkle(414, 548, 7, "#fff6dc", 0.95), sparkle(430, 566, 5, "#ffe0ec", 0.9), sparkle(404, 588, 4.5, "#fff6dc", 0.85), sparkle(452, 512, 5, "#ffe6a8", 0.85));
  // butterflies
  const bfly = (bx: number, by: number, sc: number, c1: string, c2: string, rot: number): string =>
    `<g transform="translate(${bx} ${by}) rotate(${rot}) scale(${sc})"><path d="M0 0 C-22 -26 -40 -14 -26 4 C-18 14 -6 8 0 0 Z" fill="${c1}"/><path d="M0 0 C22 -26 40 -14 26 4 C18 14 6 8 0 0 Z" fill="${c1}"/><path d="M0 4 C-16 18 -26 26 -12 26 C-4 26 0 14 0 4 Z" fill="${c2}"/><path d="M0 4 C16 18 26 26 12 26 C4 26 0 14 0 4 Z" fill="${c2}"/><ellipse cx="0" cy="4" rx="3.4" ry="12" fill="#4a3038"/><circle cx="-12" cy="-8" r="4" fill="#fff" opacity="0.45"/><circle cx="12" cy="-8" r="4" fill="#fff" opacity="0.45"/></g>`;
  s.add(bfly(330, 404, 1.05, "#ffb347", "#ffd166", -14), bfly(504, 430, 0.9, "#ff9fc4", "#ffd1e0", 16), bfly(140, 512, 0.85, "#c4a8ff", "#e6d8ff", 8), bfly(360, 640, 0.72, "#ffd166", "#fff0c0", -8));
  // foreground flowers, grass
  s.add(grassTuft(32, 792, 54, "#2c7848"), grassTuft(570, 792, 52, "#2c7848"), grassTuft(214, 792, 36, "#348a50"), grassTuft(390, 794, 34, "#348a50"));
  s.add(wildflower(58, 776, 118, 22, "#fffaf0", "#ffd166", "#2f7a4a", 11, -5, 0), wildflower(560, 770, 108, 21, "#fffaf0", "#ffd166", "#2f7a4a", 11, 5, 12));
  s.add(wildflower(128, 794, 72, 15, "#ffc0d8", "#ffe08a", "#2f7a4a", 9, 3, 10), wildflower(488, 798, 64, 14, "#c4b2ff", "#ffe08a", "#2f7a4a", 9, -3, 6));
  s.add(wildflower(288, 796, 56, 12, "#fffaf0", "#ffd166", "#2f7a4a", 10, 2, 8), wildflower(358, 792, 44, 10, "#ff9fb8", "#ffe08a", "#2f7a4a", 8, -2, 4));
  s.add(leaf(20, 798, 68, -52, "#3f9060", "#a8e6a0"), leaf(580, 798, 68, -128, "#3f9060", "#a8e6a0"));
  s.add(dust(1514, 32, [50, 240], [560, 720], 90, ["#fff3c4", "#ffd1e0", "#ffffff"], { rMax: 2.8, sparkle: 0.38, oMin: 0.4, oMax: 0.92 }));
  s.vignette(0.26, "#163828");
}

/* ================================================================== */
/* 152 — The Phoenix Kite                                              */
/* ================================================================== */

export function card152(s: Scene): void {
  const sky = s.lin([
    [0, "#26124e"],
    [0.24, "#5a1c6c"],
    [0.48, "#a8366e"],
    [0.7, "#e8625c"],
    [0.88, "#ffa64a"],
    [1, "#ffe08a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(206, 560, 270, "#ffe0a0", 0.64, 0.34), s.halo(372, 250, 270, "#ffb46a", 0.42, 0.4));
  s.add(starfield(1521, 48, [0, 0, 600, 340], ["#fff6e0", "#ffe0b8", "#ffd6e0"], { sparkle: 0.26, sparkleR: 4.4, rMax: 1.8, oMin: 0.35, oMax: 0.92 }));
  // setting sun
  s.add(`<circle cx="206" cy="560" r="60" fill="${s.radAt([[0, "#fff6cc"], [0.55, "#ffd27a"], [1, "#ff9a5a"]], 206, 560, 64)}" filter="${s.glow(10, 2)}"/>`);
  // sunset clouds
  s.add(cloud(100, 336, 190, "#d85a88", 0.62), cloud(506, 410, 200, "#e8788a", 0.58), cloud(430, 520, 160, "#ffb08a", 0.6), cloud(80, 524, 150, "#ffc09a", 0.52), cloud(544, 280, 150, "#a8468a", 0.5));
  s.add(`<path d="M62 352 Q98 334 136 352 M448 536 Q490 518 532 540 M466 300 Q500 284 536 302" fill="none" stroke="#fff0d8" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`);
  // distant birds
  s.add(gull(90, 228, 0.6, "#ffe0c8", 0.75, 2.6), gull(128, 208, 0.45, "#ffe0c8", 0.7, 2.6), gull(526, 170, 0.5, "#ffe0c8", 0.65, 2.6));
  // tiny distant fireworks
  const firework = (fx: number, fy: number, r: number, col: string): string => {
    let g = `<g opacity="0.75">`;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g += `<line x1="${f(fx + Math.cos(a) * r * 0.3)}" y1="${f(fy + Math.sin(a) * r * 0.3)}" x2="${f(fx + Math.cos(a) * r)}" y2="${f(fy + Math.sin(a) * r)}" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>`;
      g += `<circle cx="${f(fx + Math.cos(a) * r * 1.12)}" cy="${f(fy + Math.sin(a) * r * 1.12)}" r="2.2" fill="${col}"/>`;
    }
    g += `</g>`;
    return g;
  };
  s.add(firework(120, 142, 34, "#ffd6a0"), firework(516, 104, 28, "#ffc0d8"));
  // --- PHOENIX KITE ---
  const kx = 372, ky = 252;
  // kite tails trailing down-left
  const tails: Array<[string, string, number]> = [
    ["M-2 88 C-36 164 -102 210 -138 284 C-160 330 -130 372 -96 354", "#ff5a5a", 12],
    ["M2 90 C-10 176 -66 236 -84 300 C-96 344 -48 378 -26 346", "#ffb347", 11],
    ["M6 88 C32 168 -2 246 -22 314 C-34 358 22 384 36 350", "#ffd166", 10],
    ["M0 90 C-56 146 -136 168 -188 222 C-214 250 -202 292 -168 280", "#ff8fa3", 9],
    ["M4 90 C48 142 108 172 148 226 C170 256 148 288 120 274", "#ff7a4a", 8],
  ];
  // little bows on tails
  const bow = (x: number, y: number, r: number, c1: string, c2: string, rot: number): string =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><path d="M0 0 L${-r} ${-r * 0.7} L${-r} ${r * 0.7} Z" fill="${c1}"/><path d="M0 0 L${r} ${-r * 0.7} L${r} ${r * 0.7} Z" fill="${c2}"/><circle r="${f(r * 0.26)}" fill="#fff3c0"/></g>`;
  // kite body group (tails drawn inside local coordinates so they stream from the kite base)
  let kite = `<g transform="translate(${kx} ${ky}) rotate(-6)">`;
  for (const [d, c, w] of tails) {
    kite += `<g filter="${s.glow(5, 2)}" opacity="0.5">${strokePath(d, c, w + 4)}</g>` + strokePath(d, c, w) + strokePath(d, "#fff3d8", 2.2, 'opacity="0.45" stroke-dasharray="6 12"');
  }
  kite += bow(-58, 176, 13, "#ffd166", "#ff8fa3", -24) + bow(-82, 246, 11, "#ff8fa3", "#ffe08a", 16) + bow(-18, 178, 12, "#ffd166", "#ffb347", 28) + bow(-30, 270, 10, "#ff9f9a", "#ffe08a", -18) + bow(30, 194, 11, "#ffe08a", "#ff8fa3", 20) + bow(18, 282, 10, "#ffd166", "#ff8fa3", -14) + bow(-112, 204, 10, "#ffe08a", "#ff9f9a", 22) + bow(-128, 256, 9, "#ffd166", "#ff8fa3", -18) + bow(76, 186, 10, "#ff8fa3", "#ffe08a", 18) + bow(98, 226, 9, "#ffe08a", "#ffb347", -20);
  const wingG = s.lin([[0, "#fff0a8"], [0.35, "#ffcf5a"], [0.68, "#ff8a4a"], [1, "#d83a52"]], 0, 0, 0, 1);
  const wing = (flip: number, rot: number): string =>
    `<g transform="rotate(${rot}) scale(${flip} 1)">` +
    `<path d="M-12 -16 C-78 -66 -168 -94 -250 -82 C-230 -56 -216 -32 -210 -8 C-182 -28 -154 -14 -142 10 C-118 -12 -90 0 -76 22 C-58 2 -34 6 -20 24 Z" fill="${wingG}"/>` +
    // trailing feather gilded tips
    `<path d="M-250 -82 C-230 -56 -216 -32 -210 -8 C-224 -18 -238 -40 -244 -62 Z" fill="#a82048" opacity="0.6"/>` +
    `<path d="M-210 -8 C-182 -28 -154 -14 -142 10 C-160 0 -182 -2 -204 -6 Z" fill="#fff0a8" opacity="0.55"/>` +
    `<path d="M-142 10 C-118 -12 -90 0 -76 22 C-96 12 -116 12 -138 12 Z" fill="#a82048" opacity="0.55"/>` +
    `<path d="M-76 22 C-58 2 -34 6 -20 24 C-38 16 -56 16 -72 22 Z" fill="#fff0a8" opacity="0.5"/>` +
    // feather layers
    `<path d="M-34 -26 C-86 -58 -148 -80 -208 -82 M-42 -10 C-94 -38 -150 -56 -206 -58 M-50 8 C-98 -12 -146 -24 -196 -32" fill="none" stroke="#b83448" stroke-width="4.4" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M-60 -42 C-104 -62 -150 -76 -194 -80 M-70 -22 C-112 -38 -150 -46 -188 -48 M-80 0 C-114 -10 -148 -16 -178 -18" fill="none" stroke="#fff3c0" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
    // kite spars
    `<path d="M-14 -10 L-210 -8 M-14 -10 L-142 10 M-14 -10 L-76 22 M-6 -16 C-84 -62 -168 -90 -246 -80" fill="none" stroke="#fff6dc" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M-12 -16 C-78 -66 -168 -94 -250 -82" fill="none" stroke="#ffe08a" stroke-width="6.5" stroke-linecap="round" opacity="0.9"/>` +
    `<circle cx="-142" cy="10" r="5" fill="#fff3c0"/><circle cx="-76" cy="22" r="5" fill="#fff3c0"/><circle cx="-210" cy="-8" r="5" fill="#fff3c0"/>` +
    `</g>`;
  kite += wing(1, 4) + wing(-1, -6);
  // side streamers from wingtips
  kite += `<path d="M-240 -74 C-270 -50 -274 -16 -258 12" fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round" opacity="0.85"/><path d="M244 -80 C274 -56 280 -20 264 8" fill="none" stroke="#ff8fa3" stroke-width="6" stroke-linecap="round" opacity="0.85"/>`;
  kite += bow(-254, 4, 9, "#ff8fa3", "#ffd166", -20) + bow(260, -2, 9, "#ffd166", "#ff8fa3", 20);
  // phoenix head (above body)
  kite += `<path d="M-2 -60 C6 -86 22 -100 42 -106" fill="none" stroke="#ffcf5a" stroke-width="24" stroke-linecap="round"/>`;
  kite += `<path d="M-6 -64 C-30 -92 -56 -112 -84 -118 C-64 -98 -52 -78 -48 -58 Z" fill="#ff7a4a"/>`;
  kite += `<path d="M0 -74 C-18 -112 -46 -136 -74 -144 C-52 -122 -38 -100 -32 -76 Z" fill="#ffd166"/>`;
  kite += `<path d="M6 -78 C-2 -118 -24 -148 -50 -162 C-32 -134 -24 -108 -22 -82 Z" fill="#ff8fa3"/>`;
  kite += `<ellipse cx="44" cy="-108" rx="30" ry="25" fill="#ffcf5a" stroke="#fff0c0" stroke-width="3"/>`;
  kite += `<path d="M68 -114 L102 -102 L68 -94 Z" fill="#ff8f3a"/><path d="M68 -101 L94 -100 L68 -94 Z" fill="#d85a2a"/>`;
  kite += `<circle cx="50" cy="-116" r="7.4" fill="#2c1c38"/><circle cx="48" cy="-118.4" r="2.4" fill="#fff"/><path d="M40 -126 Q48 -132 58 -126" fill="none" stroke="#b83448" stroke-width="3" stroke-linecap="round"/>`;
  kite += `<ellipse cx="34" cy="-100" rx="7" ry="5" fill="#ff8f8a" opacity="0.6"/><path d="M58 -92 Q66 -86 72 -94" fill="none" stroke="#b83448" stroke-width="2.6" stroke-linecap="round"/>`;
  // body diamond
  kite += `<path d="M0 -68 L36 -8 L22 66 L0 98 L-22 66 L-36 -8 Z" fill="${s.lin([[0, "#ff9a5a"], [0.5, "#f24a52"], [1, "#b8244c"]], 0, 0, 0, 1)}" stroke="#ffd166" stroke-width="6" stroke-linejoin="round"/>`;
  kite += `<path d="M0 -68 L0 98 M-36 -8 L36 -8" stroke="#fff0c0" stroke-width="2.6" opacity="0.6"/>`;
  kite += `<path d="M0 -50 L22 -8 L14 50 L0 74 L-14 50 L-22 -8 Z" fill="none" stroke="#ffe08a" stroke-width="2.4" opacity="0.55"/>`;
  // sun emblem
  kite += `<circle cx="0" cy="8" r="22" fill="#ffd166" stroke="#fff3c0" stroke-width="3"/>`;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    kite += `<path d="M${f(Math.cos(a) * 26)} ${f(8 + Math.sin(a) * 26)} L${f(Math.cos(a) * 34)} ${f(8 + Math.sin(a) * 34)}" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/>`;
  }
  kite += `<circle cx="0" cy="8" r="10" fill="#ff8a4a"/><circle cx="-3" cy="5" r="3.4" fill="#fff3c0" opacity="0.75"/>`;
  kite += `</g>`;
  s.add(`<g filter="${s.glow(7, 2)}" opacity="0.45"><ellipse cx="${kx}" cy="${ky + 6}" rx="150" ry="120" fill="#ffb46a"/></g>`);
  s.add(kite);
  // kite string to rooftops
  s.add(`<g filter="${s.glow(3, 1)}" opacity="0.4">${strokePath("M373 344 C350 458 274 546 236 602", "#ffe0a8", 4)}</g>`, strokePath("M373 344 C350 458 274 546 236 602", "#fff6e0", 2, 'opacity="0.9"'));
  // --- TOWN & ROOFTOPS ---
  s.add(ridge([[0, 640], [120, 618], [240, 636], [380, 610], [500, 632], [600, 614]], "#3a1b52", 820, { opacity: 0.55 }));
  // distant skyline
  s.add(`<g opacity="0.85">` + [
    [22, 624, 38, 60], [68, 612, 30, 72], [104, 630, 44, 54], [480, 620, 34, 64], [522, 606, 42, 78], [568, 626, 34, 58],
  ].map(([bx, by, bw, bh]) => `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#3b1c5a"/><path d="M${bx - 4} ${by} L${bx + bw / 2} ${by - 20} L${bx + bw + 4} ${by} Z" fill="#4e2360"/><rect x="${bx + bw * 0.3}" y="${by + 14}" width="7" height="10" fill="#ffcf6b" opacity="0.8"/><rect x="${bx + bw * 0.62}" y="${by + 30}" width="7" height="10" fill="#ffcf6b" opacity="0.6"/>`).join("") + `</g>`);
  // main left house
  s.add(`<rect x="-10" y="684" width="160" height="130" fill="#3a2056"/>`, `<path d="M-20 688 Q-8 676 6 662 L72 610 L138 664 Q152 678 164 686 Q118 696 72 682 Q26 696 -20 688 Z" fill="#8a3a5c"/>`, `<path d="M72 610 L72 682 M30 648 L72 678 M114 648 L72 678" stroke="#5e2448" stroke-width="3" opacity="0.55"/>`, `<rect x="42" y="708" width="42" height="50" rx="4" fill="#ffcf6b" opacity="0.9" filter="${s.glow(5, 1)}"/><path d="M63 708 L63 758 M42 732 L84 732" stroke="#6a3048" stroke-width="4"/>`);
  // main center house with flat roof ridge for kids
  s.add(`<rect x="148" y="700" width="206" height="110" fill="#341c52"/>`, `<path d="M130 704 L154 652 L308 652 L356 704 Z" fill="#74295a"/>`, `<path d="M154 652 L308 652" stroke="#ffb08a" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`);
  for (let i = 0; i < 5; i++) s.add(`<path d="M${160 + i * 28} 656 L${150 + i * 36} 702 M${172 + i * 28} 656 L${176 + i * 34} 702" stroke="#4c1c48" stroke-width="2.6" opacity="0.45"/>`);
  s.add(`<rect x="298" y="624" width="18" height="36" fill="#5a2250"/><rect x="294" y="620" width="26" height="8" rx="3" fill="#8a3a5c"/>`);
  s.add(`<rect x="196" y="724" width="40" height="46" rx="4" fill="#ffcf6b" opacity="0.9" filter="${s.glow(5, 1)}"/><path d="M216 724 L216 770 M196 746 L236 746" stroke="#5a2848" stroke-width="4"/>`);
  s.add(`<rect x="264" y="724" width="40" height="46" rx="4" fill="#ffb86a" opacity="0.85"/><path d="M284 724 L284 770 M264 746 L304 746" stroke="#5a2848" stroke-width="4"/>`);
  // main right house
  s.add(`<rect x="362" y="682" width="250" height="132" fill="#3a2058"/>`, `<path d="M350 686 Q366 672 384 660 L448 612 L518 660 Q556 674 612 678 L612 696 Q520 708 448 686 Q396 700 350 686 Z" fill="#903a58"/>`, `<path d="M448 612 L448 686 M404 650 L448 682 M492 650 L448 682" stroke="#642648" stroke-width="3" opacity="0.55"/>`);
  s.add(`<rect x="462" y="706" width="52" height="58" rx="4" fill="#ffd166" opacity="0.92" filter="${s.glow(6, 1)}"/><path d="M488 706 L488 764 M462 734 L514 734" stroke="#642648" stroke-width="4"/>`);
  s.add(`<rect x="554" y="652" width="20" height="40" fill="#5a2250"/><rect x="550" y="648" width="28" height="8" rx="3" fill="#903a58"/>`);
  // rooftop figures (children watching kite)
  // child 1 (left, red coat, pointing arm up)
  s.add(`<g transform="translate(220 654)">` + `<ellipse cx="0" cy="0" rx="24" ry="6" fill="#2a143a" opacity="0.5"/>` + `<path d="M-12 0 L-9 -26 L9 -26 L13 0 Z" fill="#c8324a"/>` + `<path d="M-8 -22 L-17 -38 L-11 -40 L-2 -26 Z" fill="#c8324a"/>` + `<path d="M8 -22 L18 -38 L25 -34 L11 -18 Z" fill="#c8324a"/>` + `<circle cx="0" cy="-36" r="12" fill="#3a2044"/>` + `<path d="M-14 -40 Q0 -54 14 -40 Q0 -46 -14 -40 Z" fill="#ffb347"/>` + `<path d="M-11 -28 Q-22 -30 -30 -42" fill="none" stroke="#c8324a" stroke-width="5" stroke-linecap="round"/>` + `<circle cx="14" cy="-22" r="4.4" fill="#ffcf9a"/><path d="M12 -20 L19 -40 L24 -38 L16 -18 Z" fill="#e8b088"/>` + `</g>`);
  // child 2 (right, mint coat, scarf)
  s.add(`<g transform="translate(258 654)">` + `<ellipse cx="0" cy="0" rx="22" ry="6" fill="#2a143a" opacity="0.5"/>` + `<path d="M-11 0 L-8 -24 L8 -24 L12 0 Z" fill="#2f9a94"/>` + `<path d="M-8 -20 L-18 -34 L-12 -37 L-2 -24 Z" fill="#2f9a94"/>` + `<path d="M8 -20 L18 -36 L24 -32 L10 -16 Z" fill="#2f9a94"/>` + `<circle cx="0" cy="-34" r="11.5" fill="#3a2044"/>` + `<path d="M-12 -38 Q0 -50 12 -38 Q0 -44 -12 -38 Z" fill="#ffd166"/>` + `<path d="M10 -28 C24 -26 32 -32 38 -42" fill="none" stroke="#ffcf6b" stroke-width="6" stroke-linecap="round"/>` + `<circle cx="-14" cy="-32" r="4" fill="#ffcf9a"/>` + `</g>`);
  // string reaches hand of child1
  s.add(`<path d="M236 602 L228 606" stroke="#fff6e0" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>`);
  // tiny balcony figure / adult on right house roof silhouettes
  s.add(`<g transform="translate(446 614)"><path d="M-9 0 L-7 -24 L7 -24 L10 0 Z" fill="#3a2050"/><circle cx="0" cy="-32" r="10" fill="#3a2050"/><path d="M8 -22 L19 -38" stroke="#3a2050" stroke-width="5" stroke-linecap="round"/><path d="M-7 0 L-7 8 M7 0 L7 8" stroke="#3a2050" stroke-width="5" stroke-linecap="round"/></g>`);
  // foreground rooftop silhouette & lantern string
  s.add(`<path d="M0 800 L0 766 Q130 744 270 768 Q430 794 600 748 L600 800 Z" fill="#241236"/>`);
  s.add(`<path d="M0 766 Q130 744 270 768 Q430 794 600 748" fill="none" stroke="#ffb88a" stroke-width="3" opacity="0.45"/>`);
  s.add(`<path d="M0 724 Q160 758 300 742 Q450 724 600 716" fill="none" stroke="#2a1638" stroke-width="3" opacity="0.85"/>`);
  const lcols = ["#ff8f5a", "#ff5a6a", "#ffd166", "#ff9fc4"];
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8;
    const lx = 28 + t * 544;
    const ly = 716 + Math.sin(t * Math.PI) * 34 - (i > 4 ? (i - 4) * 2 : 0);
    s.add(s.halo(lx, ly + 12, 38, lcols[i % 4], 0.55, 0.34), `<line x1="${f(lx)}" y1="${f(ly)}" x2="${f(lx)}" y2="${f(ly + 6)}" stroke="#2a1638" stroke-width="2.4"/>`, `<ellipse cx="${f(lx)}" cy="${f(ly + 17)}" rx="10" ry="13" fill="${lcols[i % 4]}"/><rect x="${f(lx - 6)}" y="${f(ly + 3)}" width="12" height="4" rx="2" fill="#3a1c3a"/><rect x="${f(lx - 6)}" y="${f(ly + 28)}" width="12" height="4" rx="2" fill="#3a1c3a"/>`);
  }
  // dark rooftops / chimneys foreground corners
  s.add(`<path d="M0 800 L0 736 L64 716 L128 800 Z" fill="#1b0e2c"/>`, `<path d="M600 800 L600 700 L548 690 L500 800 Z" fill="#1b0e2c"/>`);
  s.add(`<g opacity="0.85"><rect x="28" y="704" width="16" height="34" fill="#261338"/><rect x="556" y="664" width="18" height="38" fill="#261338"/></g>`);
  // embers, sparkles, dust
  s.add(dust(1522, 44, [90, 330], [540, 660], 70, ["#ffe6a8", "#ffd0a0", "#ffb8a0"], { rMax: 2.8, sparkle: 0.42, oMin: 0.4, oMax: 0.95 }));
  s.add(sparkle(480, 340, 8, "#fff1c4", 0.92), sparkle(316, 460, 6, "#ffe6a8", 0.88), sparkle(262, 260, 7, "#fff1c4", 0.86), sparkle(432, 522, 6, "#ffd6e0", 0.85));
  s.vignette(0.4, "#180a2a");
}

/* ================================================================== */
/* 153 — The Unicorn's Skateboard                                      */
/* ================================================================== */

export function card153(s: Scene): void {
  const sky = s.lin([[0, "#6570d8"], [0.3, "#9388e4"], [0.58, "#e8a8de"], [0.82, "#ffd0d0"], [1, "#fff0d0"]]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(92, 108, 210, "#fff2b8", 0.55, 0.32), s.halo(340, 580, 270, "#ffe0f0", 0.32, 0.44));
  s.add(starfield(1531, 38, [0, 0, 600, 360], ["#fff6e0", "#ffe0f0", "#d6e0ff"], { sparkle: 0.32, sparkleR: 4.4, rMax: 1.7, oMin: 0.4, oMax: 0.9 }));
  // pastel rainbow arc
  const rainbowCols = ["#ff8fb0", "#ffb47a", "#ffe27a", "#9fe6b8", "#86c8ff", "#b8a0ff"];
  let rainbowSvg = "";
  rainbowCols.forEach((c, i) => {
    const r = 448 - i * 17;
    const a0 = (-84 * Math.PI) / 180;
    const a1 = (4 * Math.PI) / 180;
    const x0 = 56 + Math.cos(a0) * r, y0 = 604 + Math.sin(a0) * r;
    const x1 = 56 + Math.cos(a1) * r, y1 = 604 + Math.sin(a1) * r;
    rainbowSvg += strokePath(`M${f(x0)} ${f(y0)} A${f(r)} ${f(r)} 0 0 1 ${f(x1)} ${f(y1)}`, c, 17, 'opacity="0.55"');
  });
  s.add(rainbowSvg);
  // sun / bright orb
  s.add(`<circle cx="92" cy="108" r="44" fill="#fff4cc" opacity="0.92" filter="${s.glow(9, 2)}"/>`);
  // puffy clouds
  s.add(cloud(126, 220, 170, "#ffffff", 0.88), cloud(462, 168, 200, "#fffdf8", 0.82), cloud(332, 284, 150, "#ffeef8", 0.72), cloud(62, 372, 140, "#fff6fb", 0.62), cloud(536, 322, 160, "#f6f0ff", 0.58));
  // distant pastel hills / lollipop trees
  s.add(ridge([[0, 548], [110, 512], [240, 536], [370, 504], [500, 534], [600, 512]], s.lin([[0, "#b8d8f0"], [1, "#98b8e8"]]), 820, { opacity: 0.9 }));
  const lolli: Array<[number, number, number, string]> = [[72, 566, 30, "#ffb8d8"], [130, 550, 24, "#ffd6a0"], [500, 556, 30, "#b8e8d8"], [552, 568, 24, "#ffe08a"]];
  s.add(`<g opacity="0.85">` + lolli.map(([tx, ty, tr, tc]) => `<rect x="${tx - 3}" y="${ty}" width="6" height="34" fill="#a888c8"/><circle cx="${tx}" cy="${ty - tr * 0.4}" r="${tr}" fill="${tc}"/><circle cx="${tx - tr * 0.3}" cy="${ty - tr * 0.6}" r="${tr * 0.3}" fill="#fff" opacity="0.5"/>`).join("") + `</g>`);
  // --- CLOUD PARK RAMPS ---
  s.add(cloud(64, 752, 340, "#d8c8f8", 0.92), cloud(170, 780, 360, "#f0e4ff"), cloud(530, 742, 330, "#e2d2fa"), cloud(440, 772, 340, "#fbf4ff"));
  s.add(cloud(548, 660, 250, "#cbbcff", 0.92), cloud(566, 686, 262, "#ede2ff"), cloud(576, 712, 240, "#ffffff"));
  s.add(cloud(34, 704, 220, "#e4d6ff"), cloud(96, 732, 250, "#f8f2ff"));
  s.add(cloud(292, 748, 300, "#f4ecff"), cloud(322, 772, 340, "#fffaff"));
  // little rainbow trail from behind board
  const trailG = s.linAt([[0, "#ff8fb0"], [0.25, "#ffb47a"], [0.5, "#ffe27a"], [0.75, "#9fe6b8"], [1, "#86c8ff"]], 60, 0, 420, 0);
  const trailD = "M82 664 C136 612 188 692 250 650 C296 618 322 640 352 646";
  s.add(`<g filter="${s.glow(7, 2)}" opacity="0.6">${strokePath(trailD, trailG, 26)}</g>`, strokePath(trailD, trailG, 20, 'opacity="0.88"'), strokePath(trailD, "#fff", 3.4, 'opacity="0.45" stroke-dasharray="2 16"'));
  s.add(sparkle(126, 634, 8, "#fff6dc", 0.95), sparkle(214, 642, 7, "#ffe6a8", 0.9), sparkle(292, 630, 6, "#fff6dc", 0.9), sparkle(236, 592, 5, "#ffd6ec", 0.85));
  // --- UNICORN ON SKATEBOARD ---
  s.add(s.halo(338, 500, 230, "#fff0c8", 0.36, 0.42));
  let uni = `<g transform="translate(326 494)">`;
  // tail streaming back-left
  const tailCols = ["#ff8fb0", "#ffd27a", "#8fe6d0", "#b8a0ff"];
  const tailDs = [
    "M-62 4 C-108 -18 -144 -52 -176 -98 C-186 -112 -170 -122 -158 -108",
    "M-66 14 C-118 4 -162 -22 -196 -62 C-206 -76 -188 -86 -176 -72",
    "M-62 24 C-114 28 -160 14 -198 -16",
    "M-58 -6 C-98 -40 -126 -74 -146 -114",
  ];
  tailDs.forEach((d, i) => {
    uni += strokePath(d, tailCols[i], 16 - i * 2);
  });
  tailDs.forEach((d, i) => {
    uni += strokePath(d, "#fff", Math.max(2, 5 - i * 0.6), 'opacity="0.42"');
  });
  // far-side legs (darker)
  uni += `<path d="M28 24 C48 44 58 68 64 94" fill="none" stroke="#d8c8f8" stroke-width="24" stroke-linecap="round"/><ellipse cx="65" cy="99" rx="13" ry="10" fill="#ffd166"/>`;
  uni += `<path d="M-40 24 C-52 46 -64 68 -72 92" fill="none" stroke="#d8c8f8" stroke-width="24" stroke-linecap="round"/><ellipse cx="-74" cy="97" rx="13" ry="10" fill="#ffd166"/>`;
  // body leaning forward
  const coatU = s.lin([[0, "#ffffff"], [0.55, "#faf2ff"], [1, "#d2c0f2"]], 0, 0, 0, 1);
  uni += `<ellipse cx="-4" cy="0" rx="88" ry="52" fill="${coatU}" transform="rotate(8 -4 0)"/>`;
  uni += `<path d="M-72 18 C-30 44 44 42 74 12 C40 52 -36 56 -72 18 Z" fill="#d8c8f4" opacity="0.55"/>`;
  // near-side legs
  uni += `<path d="M52 22 C70 44 76 68 74 96" fill="none" stroke="${coatU}" stroke-width="26" stroke-linecap="round"/><ellipse cx="74" cy="101" rx="15" ry="11" fill="#ffd166"/><path d="M66 98 L82 104" stroke="#e0a040" stroke-width="2.6" opacity="0.6"/>`;
  uni += `<path d="M-24 24 C-32 50 -38 72 -36 96" fill="none" stroke="${coatU}" stroke-width="26" stroke-linecap="round"/><ellipse cx="-34" cy="101" rx="15" ry="11" fill="#ffd166"/><path d="M-42 98 L-26 104" stroke="#e0a040" stroke-width="2.6" opacity="0.6"/>`;
  // knee pads / elbow pads
  uni += `<ellipse cx="66" cy="58" rx="17" ry="13" fill="#ff8fb0" transform="rotate(28 66 58)"/><ellipse cx="60" cy="54" rx="8" ry="5" fill="#ffd0e0" opacity="0.65" transform="rotate(28 60 54)"/>`;
  uni += `<ellipse cx="-32" cy="62" rx="16" ry="12" fill="#7fd8d0" transform="rotate(70 -32 62)"/><ellipse cx="-35" cy="58" rx="7" ry="4.6" fill="#d6fff8" opacity="0.65" transform="rotate(70 -35 58)"/>`;
  // neck & head leaning forward
  uni += `<path d="M40 -14 C64 -26 86 -48 100 -76" fill="none" stroke="${coatU}" stroke-width="46" stroke-linecap="round"/>`;
  uni += `<path d="M52 -6 C72 -22 90 -44 102 -68" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.4"/>`;
  // head
  uni += `<g transform="translate(104 -98) rotate(12)">`;
  // ear back
  uni += `<path d="M-24 -22 C-34 -58 -18 -68 -6 -42 C-4 -32 -10 -24 -24 -22 Z" fill="#f8f0ff"/><path d="M-20 -26 C-26 -48 -18 -54 -12 -38 Z" fill="#ffb0cc"/>`;
  // head ellipse
  uni += `<ellipse cx="0" cy="0" rx="46" ry="38" fill="${coatU}"/>`;
  // muzzle
  uni += `<ellipse cx="34" cy="12" rx="26" ry="21" fill="#fff2fa"/>`;
  uni += `<ellipse cx="50" cy="4" rx="4" ry="5.4" fill="#d484a8"/>`;
  // big happy eye
  uni += eye(14, -8, 12.5, "#3a8a86");
  uni += `<path d="M1 -22 Q14 -29 28 -20" fill="none" stroke="#a87cc0" stroke-width="3.6" stroke-linecap="round"/>`;
  uni += `<path d="M1 -10 L-7 -16 M27 -10 L35 -16" stroke="#4a3550" stroke-width="2.6" stroke-linecap="round"/>`;
  uni += blush(2, 10, 11, "#ff8fb0", 0.58);
  // big grin with teeth
  uni += `<path d="M22 18 Q40 34 58 14 Q42 24 22 18 Z" fill="#6a3a5e"/>`;
  uni += `<path d="M28 21 Q40 30 52 18 Q40 25 28 21 Z" fill="#fff6f8"/>`;
  uni += `<path d="M36 26 Q42 34 48 24" fill="none" stroke="#ff8fa3" stroke-width="4" stroke-linecap="round"/>`;
  // striped helmet
  uni += `<path d="M-48 -14 C-62 -62 -14 -88 34 -68 C48 -60 50 -42 46 -28 C26 -46 -10 -50 -36 -30 C-40 -22 -44 -16 -48 -14 Z" fill="#3fb8b0"/>`;
  // helmet stripes
  uni += `<path d="M-44 -28 C-28 -54 6 -64 42 -52" fill="none" stroke="#ffe066" stroke-width="11" stroke-linecap="round" opacity="0.95"/>`;
  uni += `<path d="M-34 -48 C-16 -70 14 -76 42 -64" fill="none" stroke="#ff8fb0" stroke-width="9" stroke-linecap="round" opacity="0.95"/>`;
  uni += `<path d="M-48 -12 C-54 -34 -40 -58 -16 -70" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`;
  uni += `<path d="M-44 -14 C-26 -30 8 -36 36 -22" fill="none" stroke="#fff8e0" stroke-width="5" stroke-linecap="round"/>`;
  uni += `<path d="M-36 -34 L-24 -42 L-26 -26 Z" fill="#fff8e0" opacity="0.9"/>`;
  // chin strap
  uni += `<path d="M-34 -22 C-28 4 -10 20 6 26" fill="none" stroke="#2f8a88" stroke-width="5" stroke-linecap="round"/><circle cx="6" cy="26" r="5.4" fill="#ffe066" stroke="#c8923a" stroke-width="2"/>`;
  // little star on helmet
  uni += star5(-16, -52, 8, "#fff8e0", 0.95, -90);
  // golden horn curling up-forward
  const hornG = s.lin([[0, "#fff3b0"], [0.5, "#ffd166"], [1, "#e0953a"]], 0, 0, 0, 1);
  uni += `<path d="M22 -66 L62 -134 L10 -54 Z" fill="${hornG}"/>`;
  uni += `<path d="M26 -74 Q33 -72 36 -64 M35 -90 Q42 -88 45 -80 M45 -106 Q51 -104 54 -96 M54 -120 Q59 -118 61 -111" fill="none" stroke="#fff6d0" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>`;
  uni += sparkle(65, -139, 9, "#fff3b0", 0.95);
  // rainbow mane flowing back from under helmet
  const maneColsU = ["#ff8fb0", "#ffd27a", "#8fe6d0", "#b8a0ff"];
  const maneDs = [
    "M-26 -38 C-58 -62 -96 -66 -132 -52",
    "M-32 -28 C-64 -42 -102 -38 -140 -16",
    "M-38 -18 C-66 -24 -98 -14 -126 8",
    "M-34 -48 C-60 -76 -92 -92 -124 -88",
  ];
  maneDs.forEach((d, i) => {
    uni += strokePath(d, maneColsU[i], 14 - i * 1.5);
  });
  maneDs.forEach((d, i) => {
    uni += strokePath(d, "#fff", Math.max(2, 4.4 - i * 0.5), 'opacity="0.42"');
  });
  uni += `</g>`;
  // tail? done
  uni += `</g>`;
  s.add(uni);
  // --- SKATEBOARD ---
  let board = `<g transform="translate(336 622) rotate(11)">`;
  board += `<ellipse cx="0" cy="42" rx="104" ry="17" fill="#5a4a9a" opacity="0.32"/>`;
  // trucks & wheels
  board += `<path d="M-58 14 L-52 30 M58 14 L52 30" stroke="#c8d0e8" stroke-width="8" stroke-linecap="round"/>`;
  board += `<circle cx="-56" cy="32" r="17" fill="#ff8fb0"/><circle cx="-56" cy="32" r="8" fill="#fff3c0"/><circle cx="-56" cy="32" r="3.4" fill="#c85a88"/>`;
  board += `<circle cx="56" cy="34" r="17" fill="#ff8fb0"/><circle cx="56" cy="34" r="8" fill="#fff3c0"/><circle cx="56" cy="34" r="3.4" fill="#c85a88"/>`;
  board += `<path d="M-92 4 C-112 0 -116 -14 -104 -18" fill="none" stroke="#3fb8b0" stroke-width="13" stroke-linecap="round"/><path d="M92 4 C112 0 116 -14 104 -18" fill="none" stroke="#3fb8b0" stroke-width="13" stroke-linecap="round"/>`;
  // deck
  board += `<path d="M-110 -6 C-108 16 -90 18 -68 14 L68 14 C92 18 110 14 112 -8 C100 0 90 2 68 0 L-68 0 C-90 2 -100 0 -110 -6 Z" fill="#ffd166"/>`;
  board += `<path d="M-104 -2 C-96 8 -84 8 -66 6 L66 6 C88 8 100 8 106 -2" fill="none" stroke="#ff8fb0" stroke-width="6" stroke-linecap="round"/>`;
  board += `<path d="M-56 2 L50 2" stroke="#3fb8b0" stroke-width="5" stroke-linecap="round" opacity="0.9"/>`;
  board += star5(-4, 0, 8, "#fff8e0", 0.95) + `<circle cx="-24" cy="2" r="3.4" fill="#fff8e0" opacity="0.9"/><circle cx="18" cy="2" r="3.4" fill="#fff8e0" opacity="0.9"/>`;
  board += `</g>`;
  s.add(board);
  // motion lines & sparkles behind board
  s.add(`<path d="M170 630 Q130 640 92 634 M182 654 Q138 668 100 664 M198 598 Q160 596 128 584" fill="none" stroke="#fff6e0" stroke-width="5" stroke-linecap="round" opacity="0.72"/>`);
  s.add(`<path d="M148 560 l-24 -10 M158 542 l-18 -18" stroke="#fff6e0" stroke-width="4.4" stroke-linecap="round" opacity="0.65"/>`);
  // front cloud puffs overlapping bottom
  s.add(cloud(90, 806, 270, "#f8f2ff"), cloud(330, 816, 320, "#ffffff"), cloud(520, 806, 250, "#f0e6ff"));
  s.add(`<circle cx="424" cy="748" r="16" fill="#fff"/><circle cx="450" cy="756" r="12" fill="#fff"/><circle cx="188" cy="744" r="13" fill="#fff"/>`);
  // floating stars, little hearts, dust
  s.add(star5(126, 476, 9, "#fff3b0", 0.95, -80), star5(494, 452, 10, "#ffd6ec", 0.95, -70), star5(438, 380, 7, "#fff3b0", 0.9), star5(222, 382, 7, "#c8f0ff", 0.9));
  s.add(sparkle(482, 536, 8, "#fff6dc", 0.92), sparkle(160, 448, 7, "#fff6dc", 0.9), sparkle(550, 404, 6, "#ffe6a8", 0.85), sparkle(86, 560, 7, "#ffd6ec", 0.85));
  s.add(dust(1532, 40, [50, 200], [550, 720], 90, ["#fff3c4", "#ffd1e8", "#d6ecff", "#ffffff"], { rMax: 2.8, sparkle: 0.4, oMin: 0.4, oMax: 0.95 }));
  s.vignette(0.24, "#2a1e5a");
}

/* ================================================================== */
/* 154 — The Dragon's Bubble Bath                                      */
/* ================================================================== */

export function card154(s: Scene): void {
  const wall = s.lin([[0, "#164e64"], [0.35, "#2f7c88"], [0.7, "#68b4b0"], [1, "#a8dcd0"]]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(s.halo(528, 136, 220, "#ffe2a8", 0.62, 0.32), s.halo(100, 146, 190, "#bfe8ff", 0.42, 0.36), s.halo(300, 430, 250, "#ffd6e0", 0.26, 0.42));
  // tiled walls
  for (let r = 0; r < 7; r++) {
    const y = 76 + r * 70;
    s.add(`<path d="M0 ${y} L600 ${y}" stroke="#fff" stroke-opacity="0.12" stroke-width="2.4" fill="none"/>`);
    let d = "";
    for (let cIdx = 0; cIdx < 12; cIdx++) {
      const x = cIdx * 54 + (r % 2 ? 27 : 0);
      d += `M${x} ${y} L${x} ${y + 70} `;
    }
    s.add(`<path d="${d}" stroke="#fff" stroke-opacity="0.1" stroke-width="2.2" fill="none"/>`);
  }
  // decorative tile trim
  s.add(`<rect x="0" y="552" width="600" height="44" fill="#fff8ec" opacity="0.22"/>`);
  for (let i = 0; i < 15; i++) {
    s.add(`<path d="M${i * 44 + 6} 562 l14 12 l-14 12 l-14 -12 Z" fill="#fff8ec" opacity="0.22"/>`);
  }
  // arched window at upper left
  s.add(`<path d="M28 262 L28 126 Q102 26 176 126 L176 262 Z" fill="#fff8f0"/>`, `<path d="M40 250 L40 130 Q102 46 164 130 L164 250 Z" fill="${s.lin([[0, "#101c58"], [0.55, "#2c4a9a"], [1, "#6a8ac8"]])}"/>`);
  s.add(`<circle cx="128" cy="116" r="16" fill="#fff3c8"/><circle cx="122" cy="110" r="5" fill="#ffe4a8" opacity="0.55"/>`);
  s.add(starfield(1541, 14, [46, 66, 158, 236], ["#fff6dc", "#ffe6b8"], { sparkle: 0.3, sparkleR: 3.2, rMax: 1.5, oMin: 0.5, oMax: 0.95 }));
  s.add(`<path d="M102 86 L102 250 M40 176 L164 176" fill="none" stroke="#fff8f0" stroke-width="6"/>`, `<path d="M48 250 L48 130 Q102 54 156 130 L156 250" fill="none" stroke="#f0e4d4" stroke-width="4" opacity="0.8"/>`);
  s.add(`<rect x="20" y="258" width="164" height="15" rx="6" fill="#fffdf8"/><rect x="26" y="273" width="152" height="8" rx="4" fill="#b8d4dc" opacity="0.6"/>`);
  // small potted fern on windowsill
  s.add(`<g transform="translate(150 236)"><path d="M-14 22 L14 22 L10 0 L-10 0 Z" fill="#e88a8a"/><rect x="-14" y="-2" width="28" height="8" rx="3" fill="#ffb0a8"/>${leaf(0, 0, 26, -112, "#4fa886", "#b8f0d4")}${leaf(0, 0, 24, -62, "#63b896", "#c4f4dc")}${leaf(0, 0, 22, -152, "#3f9478", "#a8e8c8")}${leaf(0, 0, 20, 18, "#4fa886", "#b8f0d4")}</g>`);
  // shelf at right with folded towels & jars
  s.add(`<rect x="388" y="240" width="192" height="12" rx="4" fill="#c89068"/><rect x="404" y="252" width="10" height="20" fill="#8a5a44"/><rect x="556" y="252" width="10" height="20" fill="#8a5a44"/>`);
  s.add(`<g transform="translate(424 220)"><rect x="-30" y="0" width="62" height="18" rx="8" fill="#fff0dc"/><rect x="-28" y="-16" width="58" height="18" rx="8" fill="#a8e6d8"/><rect x="-26" y="-32" width="54" height="18" rx="8" fill="#ffb8cc"/><path d="M-18 -9 L20 -9 M-16 -25 L18 -25" stroke="#fff" stroke-width="3" opacity="0.55"/></g>`);
  s.add(`<g transform="translate(520 240)"><rect x="-18" y="-44" width="34" height="44" rx="8" fill="#d6f6ff" opacity="0.72"/><rect x="-14" y="-52" width="26" height="10" rx="4" fill="#e8b878"/><rect x="-12" y="-30" width="22" height="22" rx="5" fill="#ffc8d8"/><path d="M-8 -36 L-8 -6" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.55"/></g>`, `<g transform="translate(556 240)"><rect x="-16" y="-34" width="32" height="34" rx="7" fill="#ffe6b0" opacity="0.85"/><rect x="-12" y="-40" width="24" height="9" rx="4" fill="#c89068"/><circle cx="0" cy="-16" r="7" fill="#fff8e8" opacity="0.7"/></g>`);
  // hanging towel rail
  s.add(`<rect x="408" y="296" width="140" height="8" rx="4" fill="#e8c070"/>`);
  s.add(`<path d="M424 302 L478 302 L472 432 Q452 442 432 432 Z" fill="#ffd1dc"/><path d="M432 316 L472 316 M430 336 L473 336" stroke="#fff8f0" stroke-width="5" opacity="0.85"/><path d="M442 430 Q452 448 462 430 Z" fill="#ffb0c4"/>`);
  s.add(`<path d="M502 304 L538 304 L534 406 Q520 414 506 406 Z" fill="#a8e6dc"/><path d="M510 350 L532 360 M506 370 L534 380" stroke="#fff8f0" stroke-width="4" opacity="0.75"/>`);
  // candle sconce right
  s.add(`<path d="M556 172 L556 196 M542 196 L570 196" stroke="#e8b84a" stroke-width="5" stroke-linecap="round"/>`, s.halo(556, 156, 44, "#ffe08a", 0.7, 0.34), `<rect x="549" y="166" width="14" height="26" rx="4" fill="#fff3e0"/><ellipse cx="556" cy="152" rx="6" ry="11" fill="#ffcf6b" filter="${s.glow(4, 2)}"/><ellipse cx="556" cy="155" rx="3" ry="6" fill="#fff6d0"/>`);
  // floor
  s.add(`<rect x="0" y="596" width="600" height="204" fill="${s.lin([[0, "#d8c2b4"], [0.5, "#c0b0b4"], [1, "#8e8ea8"]], 0, 0, 0, 1)}"/>`);
  for (let r2 = 0; r2 < 3; r2++) {
    for (let c2 = 0; c2 < 6; c2++) {
      const tx = c2 * 118 - (r2 % 2) * 59;
      const ty = 606 + r2 * 56;
      if ((r2 + c2) % 2 === 0) s.add(`<rect x="${tx}" y="${ty}" width="116" height="54" fill="#fff6ec" opacity="0.35"/>`);
      else s.add(`<rect x="${tx}" y="${ty}" width="116" height="54" fill="#6fc8c4" opacity="0.35"/>`);
    }
  }
  s.add(`<path d="M0 604 L600 604 M0 660 L600 660 M0 716 L600 716 M0 772 L600 772" stroke="#8a8098" stroke-width="2.4" opacity="0.35" fill="none"/>`);
  s.add(`<rect x="0" y="592" width="600" height="14" fill="#fff0dc" opacity="0.6"/>`);
  // bath mat
  s.add(`<ellipse cx="300" cy="750" rx="242" ry="44" fill="#22525e" opacity="0.35"/><ellipse cx="300" cy="744" rx="232" ry="40" fill="#ffe4e0"/><ellipse cx="300" cy="744" rx="200" ry="32" fill="#ffc8d6" opacity="0.75"/><ellipse cx="300" cy="744" rx="166" ry="24" fill="#fff6f0"/><ellipse cx="300" cy="744" rx="120" ry="16" fill="#ffd6e2" opacity="0.75"/>`);
  s.add(`<path d="M88 748 Q300 790 512 748" fill="none" stroke="#fff8f0" stroke-width="4" stroke-dasharray="10 14" stroke-linecap="round" opacity="0.8"/>`);
  // steam wisps
  s.add(`<g filter="${s.blur(7)}" opacity="0.42" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"><path d="M190 356 C170 304 208 272 190 226"/><path d="M402 346 C424 298 388 266 406 218"/><path d="M300 336 C288 292 318 274 306 242"/></g>`);
  // --- BATHTUB ---
  s.add(`<ellipse cx="300" cy="736" rx="232" ry="36" fill="#163a48" opacity="0.35"/>`);
  // claw feet
  const gold = s.lin([[0, "#fff0b0"], [0.5, "#e8b84a"], [1, "#a8742a"]], 0, 0, 0, 1);
  s.add(`<path d="M122 690 C102 712 108 740 134 748 C154 752 164 734 150 726 C138 720 134 708 142 692 Z" fill="${gold}"/>`, `<path d="M478 690 C498 712 492 740 466 748 C446 752 436 734 450 726 C462 720 466 708 458 692 Z" fill="${gold}"/>`, `<circle cx="134" cy="746" r="10" fill="#c8923a"/><circle cx="466" cy="746" r="10" fill="#c8923a"/>`);
  // tub body
  s.add(`<path d="M42 540 C58 630 122 696 300 700 C478 696 542 630 558 540 Z" fill="${s.lin([[0, "#ffffff"], [0.45, "#f0f8fa"], [0.8, "#c4e0ea"], [1, "#8fbfd0"]], 0, 0, 0, 1)}"/>`);
  s.add(`<path d="M470 610 C512 590 538 566 550 538 C540 618 482 678 388 696 C448 678 470 646 470 610 Z" fill="#86b4c8" opacity="0.5"/>`);
  s.add(`<path d="M88 574 C106 632 156 672 234 688" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity="0.8"/>`);
  s.add(`<path d="M116 592 C124 612 136 630 150 644" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`);
  // rim
  s.add(`<ellipse cx="300" cy="540" rx="258" ry="62" fill="#f4fcfc" stroke="#b8d6e2" stroke-width="5"/>`);
  s.add(`<ellipse cx="300" cy="536" rx="236" ry="48" fill="#3c8ca8"/>`);
  s.add(`<ellipse cx="300" cy="538" rx="236" ry="48" fill="none" stroke="#6ab8c8" stroke-width="4"/>`);
  s.add(`<path d="M108 512 C154 482 218 466 300 466" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.85"/>`);
  // gold faucet on right rim
  s.add(`<path d="M516 540 C556 536 562 492 528 486 C510 483 504 500 518 504" fill="none" stroke="${gold}" stroke-width="13" stroke-linecap="round"/>`, `<circle cx="518" cy="506" r="9" fill="#ffe08a" stroke="#b8822a" stroke-width="2.6"/>`, `<path d="M492 534 L508 526 M500 546 L510 536" stroke="${gold}" stroke-width="9" stroke-linecap="round"/>`, `<circle cx="494" cy="532" r="8" fill="#ffd166" stroke="#b8822a" stroke-width="2.6"/><circle cx="502" cy="546" r="8" fill="#ffd166" stroke="#b8822a" stroke-width="2.6"/>`, `<path d="M524 518 Q528 528 524 534" fill="none" stroke="#bfeef8" stroke-width="4" stroke-linecap="round" opacity="0.9"/><circle cx="524" cy="540" r="4.4" fill="#d6f8ff"/>`);
  // back foam behind dragon
  s.add(`<g fill="#e6faff"><circle cx="204" cy="512" r="48"/><circle cx="248" cy="488" r="42"/><circle cx="356" cy="486" r="44"/><circle cx="400" cy="510" r="48"/><circle cx="300" cy="496" r="46"/></g>`);
  s.add(`<g fill="#ffffff" opacity="0.7"><circle cx="196" cy="500" r="24"/><circle cx="364" cy="478" r="22"/><circle cx="412" cy="498" r="22"/></g>`);
  // --- DRAGON ---
  s.add(s.halo(300, 420, 190, "#ffe0e8", 0.36, 0.42));
  const dragonG = s.lin([[0, "#ffc0cc"], [0.45, "#ff8fa3"], [1, "#d94a70"]], 0, 0, 0, 1);
  const duck = (x: number, y: number, sc: number, rot: number): string =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${sc})">` +
    `<ellipse cx="0" cy="4" rx="34" ry="10" fill="#1f4e60" opacity="0.25"/>` +
    `<path d="M-26 -2 C-40 -10 -44 -2 -34 6 C-26 10 -20 6 -16 2 Z" fill="#ffd23a"/>` +
    `<ellipse cx="0" cy="-4" rx="26" ry="19" fill="${s.lin([[0, "#fff07a"], [0.6, "#ffd23a"], [1, "#e8a820"]], 0, 0, 0, 1)}"/>` +
    `<circle cx="18" cy="-24" r="15" fill="#ffe04a"/><ellipse cx="15" cy="-30" rx="7" ry="4" fill="#fff6b0" opacity="0.7"/>` +
    `<path d="M31 -25 L47 -21 L32 -16 Z" fill="#ff9a3a"/><path d="M31 -21 L43 -20 L32 -17 Z" fill="#e87a2a"/>` +
    `<circle cx="21" cy="-27" r="3.4" fill="#2a1e34"/><circle cx="20" cy="-28" r="1.1" fill="#fff"/>` +
    `<path d="M-12 -8 C-2 -18 12 -12 10 2 C2 0 -6 -2 -12 -8 Z" fill="#f2c028"/>` +
    `<path d="M-16 14 C-4 18 12 16 22 10" fill="none" stroke="#b8f0ff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>` +
    `<circle cx="-30" cy="10" r="9" fill="#e8fbff" opacity="0.75"/><circle cx="-38" cy="18" r="5" fill="#e8fbff" opacity="0.75"/>` +
    `</g>`;
  let dr = `<g transform="translate(300 448)">`;
  // wings behind
  dr += `<path d="M-44 -10 C-98 -60 -136 -44 -122 -8 C-108 -20 -92 -8 -84 8 C-68 -6 -54 0 -44 10 Z" fill="#ffb0c0"/><path d="M-50 -8 C-88 -40 -114 -32 -108 -14 M-54 -2 C-84 -20 -96 -6 -90 6" fill="none" stroke="#e86a88" stroke-width="3.6" stroke-linecap="round" opacity="0.65"/>`;
  dr += `<path d="M44 -10 C98 -60 136 -44 122 -8 C108 -20 92 -8 84 8 C68 -6 54 0 44 10 Z" fill="#ffb0c0"/><path d="M50 -8 C88 -40 114 -32 108 -14 M54 -2 C84 -20 96 -6 90 6" fill="none" stroke="#e86a88" stroke-width="3.6" stroke-linecap="round" opacity="0.65"/>`;
  // torso & belly
  dr += `<ellipse cx="0" cy="22" rx="54" ry="64" fill="${dragonG}"/>`;
  dr += `<ellipse cx="0" cy="28" rx="34" ry="46" fill="#ffe4c4"/>`;
  for (let i = 0; i < 3; i++) dr += `<path d="M-24 ${4 + i * 16} Q0 ${14 + i * 16} 24 ${4 + i * 16}" fill="none" stroke="#e0a880" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/>`;
  // arms
  dr += `<path d="M-46 12 C-76 32 -94 56 -96 76" fill="none" stroke="${dragonG}" stroke-width="26" stroke-linecap="round"/>`;
  dr += `<ellipse cx="-96" cy="82" rx="24" ry="17" fill="#ffb0c0"/><path d="M-110 86 L-108 96 M-96 88 L-96 98 M-82 86 L-84 96" stroke="#e86a88" stroke-width="2.8" stroke-linecap="round" opacity="0.65"/>`;
  dr += `<path d="M46 12 C72 2 88 -10 98 -24" fill="none" stroke="${dragonG}" stroke-width="26" stroke-linecap="round"/>`;
  dr += `<ellipse cx="104" cy="-30" rx="22" ry="19" fill="#ffb0c0"/><circle cx="94" cy="-44" r="7" fill="#ffd0d8"/><circle cx="106" cy="-50" r="7" fill="#ffd0d8"/><circle cx="118" cy="-44" r="7" fill="#ffd0d8"/>`;
  // ears/frills & horns
  dr += `<path d="M-48 -62 C-82 -86 -94 -62 -66 -46 Z" fill="#ff9fb0"/><path d="M-54 -62 C-74 -74 -78 -60 -64 -52 Z" fill="#ffd0d8"/>`;
  dr += `<path d="M48 -62 C82 -86 94 -62 66 -46 Z" fill="#ff9fb0"/><path d="M54 -62 C74 -74 78 -60 64 -52 Z" fill="#ffd0d8"/>`;
  dr += `<path d="M-34 -90 C-42 -122 -22 -130 -14 -100 Z" fill="${s.lin([[0, "#fff3c0"], [1, "#e8b84a"]], 0, 0, 0, 1)}"/>`;
  dr += `<path d="M34 -90 C42 -122 22 -130 14 -100 Z" fill="${s.lin([[0, "#fff3c0"], [1, "#e8b84a"]], 0, 0, 0, 1)}"/>`;
  // head
  dr += `<circle cx="0" cy="-46" r="56" fill="${s.radAt([[0, "#ffd0d8"], [0.6, "#ff96aa"], [1, "#de5a7a"]], -14, -64, 68)}"/>`;
  // forehead curl
  dr += `<path d="M-12 -98 C-4 -112 12 -112 18 -98 C8 -104 -2 -102 -8 -94 Z" fill="#e85a7a"/>`;
  // snout
  dr += `<ellipse cx="0" cy="14" rx="42" ry="30" fill="#ffd0d8"/>`;
  dr += `<ellipse cx="-14" cy="8" rx="4.4" ry="5.6" fill="#c84a6a"/><ellipse cx="14" cy="8" rx="4.4" ry="5.6" fill="#c84a6a"/>`;
  dr += `<path d="M-20 22 Q0 36 20 22" fill="none" stroke="#a83a5a" stroke-width="3.8" stroke-linecap="round"/>`;
  dr += `<path d="M-12 28 Q0 36 12 28" fill="none" stroke="#fff0f0" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`;
  // eyes looking up at duck
  for (const ex of [-22, 22]) {
    dr += `<circle cx="${ex}" cy="-50" r="15" fill="#fff"/><circle cx="${ex}" cy="-55" r="10" fill="#2f8a82"/><ellipse cx="${ex}" cy="-56" rx="4.4" ry="7" fill="#1d2a38"/><circle cx="${ex - 3}" cy="-61" r="3" fill="#fff"/><circle cx="${ex + 3}" cy="-52" r="1.6" fill="#fff" opacity="0.8"/>`;
  }
  dr += `<path d="M-38 -70 Q-24 -78 -10 -70 M10 -70 Q24 -78 38 -70" fill="none" stroke="#b83a5a" stroke-width="4" stroke-linecap="round"/>`;
  dr += blush(-40, -24, 12, "#ff6f8a", 0.55) + blush(40, -24, 12, "#ff6f8a", 0.55);
  // tiny bubbles on snout
  dr += bubble(-36, -6, 8, "#d6f8ff", 0.85) + bubble(-48, -16, 5, "#ffe0f0", 0.85) + bubble(38, -6, 7, "#fff3b8", 0.85) + bubble(-28, -20, 4, "#d6f8ff", 0.85);
  dr += `</g>`;
  s.add(dr);
  // rubber duck perched on dragon's head
  s.add(duck(306, 342, 0.92, -6));
  // front foam mountain & spill
  s.add(`<g fill="#ffffff"><circle cx="120" cy="566" r="34"/><circle cx="164" cy="542" r="42"/><circle cx="212" cy="526" r="46"/><circle cx="258" cy="538" r="50"/><circle cx="306" cy="524" r="54"/><circle cx="354" cy="534" r="50"/><circle cx="402" cy="524" r="46"/><circle cx="448" cy="542" r="44"/><circle cx="492" cy="566" r="34"/></g>`);
  s.add(`<g fill="#eafbff"><circle cx="96" cy="598" r="26"/><circle cx="150" cy="592" r="34"/><circle cx="212" cy="586" r="38"/><circle cx="270" cy="592" r="42"/><circle cx="332" cy="590" r="42"/><circle cx="388" cy="586" r="38"/><circle cx="450" cy="592" r="34"/><circle cx="504" cy="598" r="26"/></g>`);
  s.add(`<g fill="#ffffff"><circle cx="118" cy="580" r="22" fill="#f6fdff"/><circle cx="268" cy="546" r="30"/><circle cx="342" cy="552" r="28"/><circle cx="406" cy="546" r="26"/><circle cx="470" cy="582" r="22"/></g>`);
  s.add(`<g fill="#eafbff" opacity="0.9"><circle cx="204" cy="634" r="30"/><circle cx="250" cy="648" r="34"/><circle cx="304" cy="652" r="38"/><circle cx="358" cy="648" r="34"/><circle cx="406" cy="632" r="30"/><circle cx="304" cy="676" r="28"/></g>`);
  s.add(`<path d="M132 538 Q158 518 186 528 M236 500 Q262 484 288 496 M328 496 Q356 482 382 500 M424 522 Q448 506 474 520 M176 622 Q204 600 234 614 M290 624 Q322 604 352 622 M382 620 Q410 604 434 620" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`);
  // iridescent bubbles on foam
  for (const [bx, by, br, bt] of [[170, 552, 18, "#ffd6ec"], [244, 524, 16, "#d6f6ff"], [348, 538, 20, "#fff3b8"], [440, 552, 16, "#ffd6ec"], [300, 604, 22, "#d6f6ff"], [222, 650, 16, "#ffe0f0"], [386, 650, 14, "#d6f6ff"], [300, 706, 15, "#fff3b8"]] as const) {
    s.add(bubble(bx, by, br, bt, 0.88));
  }
  // floating rubber ducks in the foam / on mat
  s.add(duck(134, 576, 0.8, -10), duck(470, 578, 0.78, 10), duck(520, 754, 0.62, 8));
  // bubbles floating in the room
  for (const [bx, by, br, bt, hl] of [
    [82, 312, 34, "#d6f6ff", 1], [510, 290, 28, "#ffd6ec", 1], [300, 194, 20, "#fff3b8", 0], [420, 226, 15, "#d6f6ff", 0],
    [170, 238, 16, "#ffd6ec", 0], [542, 402, 22, "#d6f6ff", 1], [62, 462, 17, "#fff3b8", 0], [430, 384, 12, "#ffd6ec", 0],
    [248, 292, 10, "#d6fff0", 0], [536, 208, 10, "#fff3b8", 0], [126, 406, 12, "#d6f6ff", 0], [366, 284, 8, "#ffe0f0", 0], [556, 490, 13, "#ffd6ec", 0],
  ] as const) {
    if (hl) s.add(s.halo(bx, by, br * 2.1, bt, 0.35, 0.38));
    s.add(bubble(bx, by, br, bt, 0.82));
  }
  // bubbles on floor foreground
  s.add(bubble(86, 772, 15, "#d6f6ff", 0.8), bubble(454, 792, 11, "#ffd6ec", 0.8), bubble(184, 786, 9, "#fff3b8", 0.8), bubble(572, 654, 14, "#d6f6ff", 0.8), bubble(28, 678, 12, "#ffd6ec", 0.8));
  s.add(sparkle(112, 276, 7, "#fff6dc", 0.9), sparkle(466, 260, 6, "#fff6dc", 0.9), sparkle(350, 322, 6, "#ffe6a8", 0.85), sparkle(244, 214, 5, "#ffd6ec", 0.85));
  s.add(dust(1542, 32, [40, 160], [560, 720], 100, ["#ffffff", "#d6f6ff", "#ffd6ec"], { rMax: 2.8, sparkle: 0.38, oMin: 0.4, oMax: 0.95 }));
  s.vignette(0.36, "#062a34");
}

/* ================================================================== */
/* 155 — The Mushroom Gnome                                            */
/* ================================================================== */

export function card155(s: Scene): void {
  const sky = s.lin([[0, "#080b2c"], [0.34, "#101a48"], [0.64, "#173058"], [0.86, "#1c4652"], [1, "#1e5a54"]]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(498, 96, 170, "#fff0c0", 0.5, 0.3), s.halo(164, 632, 230, "#ffd27a", 0.45, 0.38), s.halo(470, 360, 190, "#8ac8ff", 0.26, 0.42));
  s.add(starfield(1551, 66, [0, 0, 600, 470], ["#fff8e8", "#ffe8c0", "#cfe0ff"], { sparkle: 0.24, sparkleR: 4.4, rMax: 1.9, oMin: 0.35, oMax: 0.95 }));
  s.add(crescent(498, 96, 36, "#fff4d4", -28), sparkle(446, 62, 6, "#fff6dc", 0.9));
  // thin night clouds
  s.add(cloud(120, 180, 190, "#1a2c5e", 0.6), cloud(420, 214, 190, "#1d3064", 0.55), cloud(240, 120, 150, "#182858", 0.45));
  // distant hills & garden
  s.add(ridge([[0, 498], [114, 462], [240, 488], [378, 454], [512, 486], [600, 468]], s.lin([[0, "#183a5a"], [1, "#0e2444"]]), 820, { opacity: 0.9 }));
  // distant glowing mushrooms
  s.add(s.halo(54, 546, 70, "#8af0d8", 0.5, 0.36), toadstool(54, 578, 96, 72, "#2a5660", "#2a8a86", "#a8f8e8", [[-0.2, -0.2, 0.08], [0.18, -0.24, 0.06], [0, -0.06, 0.05]]));
  s.add(s.halo(562, 552, 70, "#ffb8d8", 0.45, 0.36), toadstool(562, 582, 104, 78, "#2a5660", "#8a4a9a", "#ffc8e8", [[-0.2, -0.2, 0.08], [0.18, -0.22, 0.06], [0, -0.05, 0.05]]));
  s.add(pine(300, 560, 124, "#0f2c44", 0.65), pine(340, 556, 96, "#123048", 0.6), pine(396, 566, 136, "#0f2c44", 0.65));
  // garden ground
  s.add(ridge([[0, 606], [110, 574], [236, 600], [368, 568], [500, 598], [600, 580]], s.lin([[0, "#1e5e50"], [0.5, "#144448"], [1, "#0a2636"]]), 820));
  s.add(`<path d="M0 716 Q150 680 300 704 Q450 730 600 690 L600 820 L0 820 Z" fill="${s.lin([[0, "#154a46"], [1, "#081e2e"]])}" opacity="0.88"/>`);
  // winding parade path
  s.add(`<path d="M88 726 Q180 744 268 742 Q388 740 480 760 Q548 776 610 796" fill="none" stroke="#e8c888" stroke-width="46" stroke-linecap="round" opacity="0.28"/>`);
  s.add(`<path d="M92 726 Q180 742 268 740 Q388 738 480 758 Q548 774 606 794" fill="none" stroke="#fff0c0" stroke-width="3" stroke-linecap="round" opacity="0.45" stroke-dasharray="3 18"/>`);
  // --- GIANT MUSHROOMS ---
  s.add(toadstool(184, 640, 390, 298, "#f0e0c4", "#d83a58", "#fff0d2", [[-0.26, -0.18, 0.075], [0.04, -0.3, 0.05], [0.26, -0.14, 0.066], [-0.08, -0.04, 0.044], [0.34, 0.0, 0.036], [-0.38, -0.01, 0.036], [0.12, -0.2, 0.04]]));
  s.add(`<path d="M148 470 C146 530 140 594 158 646 L204 646 C218 590 212 528 208 468 Z" fill="#f6e8d0" opacity="0.5"/>`);
  // stem details (door? spots)
  s.add(`<path d="M140 514 Q176 500 210 514 M136 566 Q176 550 214 566" fill="none" stroke="#d8c0a0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`);
  s.add(`<ellipse cx="162" cy="600" rx="13" ry="17" fill="#d8c4a4" opacity="0.75"/><ellipse cx="190" cy="618" rx="8" ry="10" fill="#d8c4a4" opacity="0.6"/>`);
  // glowing spots under cap
  for (const [gx, gy] of [[96, 258], [148, 232], [212, 268], [258, 246], [310, 260]] as const) {
    s.add(s.halo(gx, gy, 26, "#ffd88a", 0.5, 0.34), dot(gx, gy, 3.4, "#fff4cc", 0.95));
  }
  s.add(toadstool(470, 612, 310, 212, "#e8d8d0", "#4548b8", "#98f0e8", [[-0.24, -0.18, 0.07], [0.18, -0.26, 0.058], [0.0, -0.06, 0.052], [0.32, -0.02, 0.04], [-0.34, 0.0, 0.036]]));
  s.add(s.halo(470, 368, 150, "#8ad8ff", 0.42, 0.4));
  s.add(`<circle cx="436" cy="336" r="5" fill="#ffd6f0"/><circle cx="502" cy="352" r="4.4" fill="#fff0a8"/><circle cx="476" cy="320" r="3.8" fill="#ffd6f0"/>`);
  s.add(toadstool(566, 606, 204, 142, "#e8d8d4", "#c84a88", "#ffe0f0", [[-0.2, -0.18, 0.07], [0.16, -0.24, 0.055], [0, -0.05, 0.05]]));
  // --- LANTERN & GNOME ---
  s.add(s.halo(156, 628, 215, "#ffd27a", 0.6, 0.34));
  s.add(ellipse(236, 712, 96, 22, "#05141f", 'opacity="0.55"'));
  let gn = `<g transform="translate(232 702)">`;
  // boots
  gn += `<path d="M12 -8 C10 -20 24 -22 30 -14 L32 0 C20 6 6 4 0 0 C2 -8 6 -10 12 -8 Z" fill="#6e442e"/><path d="M-26 -6 C-34 -18 -18 -22 -10 -14 L-6 0 C-18 6 -34 4 -40 0 C-38 -8 -32 -10 -26 -6 Z" fill="#7a4c32"/>`;
  // tunic
  gn += `<path d="M-30 -96 C-44 -72 -46 -40 -40 -18 Q0 -6 42 -18 C46 -44 42 -76 30 -96 Z" fill="${s.lin([[0, "#5a8ae8"], [0.55, "#3a64c4"], [1, "#23408e"]], 0, 0, 0, 1)}"/>`;
  gn += `<path d="M-40 -18 Q0 -6 42 -18" fill="none" stroke="#8fb8ff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`;
  // belt & buckle
  gn += `<path d="M-42 -46 Q0 -34 43 -46 L42 -34 Q0 -22 -42 -34 Z" fill="#5a3a2c"/><rect x="-10" y="-44" width="20" height="18" rx="4" fill="#ffd166" stroke="#b8822a" stroke-width="2.6"/><rect x="-4" y="-38" width="8" height="6" rx="2" fill="#5a3a2c"/>`;
  // patch & star on tunic
  gn += `<rect x="-26" y="-76" width="20" height="18" rx="4" fill="#7fb0ff" transform="rotate(-8 -16 -67)"/><path d="M-22 -70 L-10 -62" stroke="#23408e" stroke-width="2.4" opacity="0.7"/>`;
  gn += star5(24, -70, 8, "#ffe08a", 0.95, -90);
  // right arm swinging back
  gn += `<path d="M26 -86 C44 -78 54 -66 56 -54" fill="none" stroke="#4a76d8" stroke-width="17" stroke-linecap="round"/><circle cx="58" cy="-50" r="10" fill="#ffd2b0"/>`;
  // left arm extended holding lantern
  gn += `<path d="M-26 -84 C-48 -88 -64 -96 -76 -104" fill="none" stroke="#4a76d8" stroke-width="18" stroke-linecap="round"/><circle cx="-78" cy="-106" r="11" fill="#ffd2b0"/>`;
  // lantern (hanging from hand at -78,-106)
  gn += `<g transform="translate(-78 -106)">`;
  gn += `<path d="M-12 18 C-14 2 14 2 12 18" fill="none" stroke="#d8a43a" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="20" r="4" fill="#ffd166"/>`;
  gn += `<path d="M-20 32 L20 32 L12 18 L-12 18 Z" fill="#c8902e"/><rect x="-22" y="30" width="44" height="6" rx="3" fill="#e8b84a"/>`;
  gn += `<path d="M-15 36 L15 36 L11 64 Q0 70 -11 64 Z" fill="#ffe98a" filter="${s.glow(8, 2)}"/>`;
  gn += `<path d="M-15 36 L15 36 L11 64 Q0 70 -11 64 Z" fill="none" stroke="#d8a43a" stroke-width="3.6"/>`;
  gn += `<ellipse cx="0" cy="53" rx="6" ry="10" fill="#ff9a3a"/><ellipse cx="0" cy="55" rx="2.8" ry="6" fill="#fff6c0"/>`;
  gn += `<path d="M-8 36 L-6 64 M8 36 L6 64" stroke="#d8a43a" stroke-width="2.8" opacity="0.85"/>`;
  gn += `<rect x="-17" y="67" width="34" height="7" rx="3" fill="#c8902e"/>`;
  gn += `</g>`;
  // face & beard
  gn += `<circle cx="0" cy="-132" r="27" fill="#ffd6b4"/>`;
  // beard
  gn += `<circle cx="-8" cy="-76" r="20" fill="#f8f4f0"/><circle cx="12" cy="-66" r="23" fill="#f8f4f0"/><circle cx="-14" cy="-54" r="18" fill="#f0ecf0"/><circle cx="8" cy="-44" r="19" fill="#f8f4f0"/><circle cx="-2" cy="-34" r="14" fill="#e8e4ec"/>`;
  gn += `<path d="M-18 -68 Q-8 -58 -4 -72 M16 -58 Q8 -50 4 -62" fill="none" stroke="#c8c8dc" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`;
  // mustache
  gn += `<path d="M-4 -108 C-20 -118 -32 -108 -28 -98 C-20 -102 -12 -100 -4 -106 Z" fill="#fffdf8"/><path d="M-4 -108 C10 -118 24 -108 20 -98 C12 -102 4 -100 -4 -106 Z" fill="#fffdf8"/>`;
  // nose
  gn += `<ellipse cx="-5" cy="-118" rx="13" ry="11" fill="#ff9f8a"/><ellipse cx="-9" cy="-122" rx="4" ry="3" fill="#ffd0c0" opacity="0.75"/>`;
  // eyes happy closed
  gn += `<path d="M-18 -140 Q-12 -134 -6 -140 M4 -140 Q10 -134 16 -140" fill="none" stroke="#3a2a3a" stroke-width="3.4" stroke-linecap="round"/>`;
  gn += `<path d="M-24 -150 Q-14 -156 -6 -148 M6 -148 Q14 -156 22 -150" fill="none" stroke="#f4f0ec" stroke-width="5" stroke-linecap="round"/>`;
  gn += blush(-20, -126, 8, "#ff8f9a", 0.55) + blush(14, -126, 8, "#ff8f9a", 0.55);
  // pointed red hat
  gn += `<path d="M-36 -152 C-40 -196 -14 -232 18 -254 C36 -266 66 -266 86 -246 C62 -250 42 -240 32 -216 C22 -192 24 -170 30 -150 Q-2 -138 -36 -152 Z" fill="${s.lin([[0, "#ff7a7a"], [0.5, "#e8485a"], [1, "#a82448"]], 0, 0, 0, 1)}"/>`;
  gn += `<path d="M-28 -164 C-30 -198 -8 -226 20 -246" fill="none" stroke="#ffb0a8" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`;
  gn += `<path d="M-36 -152 Q-4 -136 30 -150" fill="none" stroke="#fff0d8" stroke-width="11" stroke-linecap="round"/>`;
  gn += `<path d="M-36 -152 Q-4 -138 30 -150" fill="none" stroke="#d8c0a8" stroke-width="3" stroke-linecap="round" opacity="0.6" transform="translate(0 5)"/>`;
  // hat patch & stars
  gn += `<rect x="2" y="-204" width="22" height="20" rx="4" fill="#c8384e" transform="rotate(12 13 -194)"/><path d="M5 -200 L20 -187 M21 -201 L6 -188" stroke="#ffd0c0" stroke-width="2.4" opacity="0.7"/>`;
  gn += star5(-10, -192, 8, "#ffe08a", 0.95, -90) + star5(26, -172, 6, "#ffe8a8", 0.9, -70);
  gn += `<circle cx="86" cy="-244" r="8" fill="#ffd166"/><circle cx="83" cy="-247" r="2.6" fill="#fff6c0"/>`;
  gn += `</g>`;
  s.add(gn);
  // --- SNAILS ---
  const snail = (x: number, y: number, sc: number, bodyC: string, shellC: string, shellC2: string, leafC1: string, leafC2: string): string => {
    let g = `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">`;
    g += `<ellipse cx="0" cy="22" rx="68" ry="13" fill="#04121c" opacity="0.5"/>`;
    g += leafUmbrella(10, -36, 44, leafC1, leafC2, -8);
    // body/foot
    g += `<path d="M-64 8 C-72 2 -68 -8 -54 -8 L22 -6 C44 -6 56 0 56 10 C56 18 40 20 22 20 L-50 14 Z" fill="${bodyC}"/>`;
    g += `<path d="M-48 8 Q-18 14 14 10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.35"/>`;
    // head & neck
    g += `<path d="M-52 -6 C-56 -22 -62 -30 -70 -26 C-80 -20 -74 -4 -58 -2 Z" fill="${bodyC}"/>`;
    // eye stalks
    g += `<path d="M-64 -22 C-70 -34 -78 -44 -82 -48 M-58 -24 C-58 -36 -60 -46 -60 -52" fill="none" stroke="${bodyC}" stroke-width="4.6" stroke-linecap="round"/>`;
    g += `<circle cx="-83" cy="-50" r="6" fill="#fff"/><circle cx="-85" cy="-50" r="2.8" fill="#231a30"/><circle cx="-60" cy="-54" r="6" fill="#fff"/><circle cx="-62" cy="-54" r="2.8" fill="#231a30"/>`;
    g += `<path d="M-74 -14 Q-66 -8 -58 -14" fill="none" stroke="#7a5a40" stroke-width="2.4" stroke-linecap="round"/>`;
    // shell
    g += `<circle cx="4" cy="-30" r="31" fill="${shellC}"/>`;
    g += `<circle cx="-8" cy="-42" r="12" fill="#fff" opacity="0.32"/>`;
    g += `<path d="M4 -30 C14 -34 17 -22 9 -14 C-3 -4 -20 -12 -20 -28 C-20 -44 0 -54 16 -46 C28 -38 28 -20 18 -10" fill="none" stroke="${shellC2}" stroke-width="4.6" stroke-linecap="round"/>`;
    g += `<circle cx="22" cy="-36" r="4" fill="${shellC2}" opacity="0.55"/><circle cx="-4" cy="-50" r="3.4" fill="${shellC2}" opacity="0.5"/><circle cx="12" cy="-8" r="3.6" fill="${shellC2}" opacity="0.5"/>`;
    // little sparkle on umbrella
    g += `<circle cx="4" cy="-64" r="4.4" fill="#fff" opacity="0.8"/>`;
    g += `</g>`;
    return g;
  };
  s.add(snail(350, 710, 0.96, "#f2d6a8", "#e86a88", "#a82c52", "#58c480", "#b0f0bc"));
  s.add(snail(438, 742, 0.82, "#eadac8", "#8a7ae0", "#4a3aa8", "#ffb347", "#ffe0a0"));
  s.add(snail(518, 786, 1.12, "#f2d2a2", "#ffb347", "#c86a2a", "#ff8fa8", "#ffd0d8"));
  // little snail sparkles & trail glints
  s.add(`<circle cx="300" cy="732" r="2.6" fill="#ffe6a8" opacity="0.8"/><circle cx="404" cy="732" r="2.4" fill="#ffe6a8" opacity="0.8"/><circle cx="568" cy="764" r="2.8" fill="#ffd6ec" opacity="0.85"/><circle cx="462" cy="706" r="2.2" fill="#c8fff0" opacity="0.8"/>`);
  // foreground glowing little mushrooms, ferns & dew
  s.add(s.halo(56, 746, 84, "#ffb86a", 0.55, 0.36));
  // small glowing toadstools foreground (using toadstool)
  s.add(toadstool(54, 782, 88, 70, "#e8e4dc", "#ff9f4a", "#fff3d0", [[-0.2, -0.2, 0.08], [0.18, -0.24, 0.06], [0, -0.06, 0.055]]));
  s.add(toadstool(552, 794, 82, 66, "#e8e4dc", "#4ac8b8", "#d6fff8", [[-0.2, -0.18, 0.075], [0.18, -0.24, 0.06], [0, -0.05, 0.05]]));
  s.add(toadstool(112, 796, 50, 40, "#e8e4dc", "#ff8fa8", "#ffe6f0", [[-0.14, -0.18, 0.1], [0.16, -0.16, 0.08]]));
  s.add(leaf(28, 802, 102, -58, "#1c6a5a", "#8ae0b8"), leaf(66, 806, 86, -34, "#288a6a", "#a8f0c8"), leaf(586, 806, 68, -126, "#1c6a5a", "#8ae0b8"), leaf(574, 814, 48, -152, "#288a6a", "#a8f0c8"));
  s.add(grassTuft(40, 770, 46, "#154a44"), grassTuft(574, 766, 48, "#154a44"), grassTuft(160, 790, 38, "#1a5850"), grassTuft(430, 796, 36, "#1a5850"), grassTuft(300, 804, 34, "#1a5850"));
  // dew drops on leaves
  for (const [dx, dy] of [[82, 748], [100, 762], [528, 760], [548, 744], [206, 780]] as const) {
    s.add(`<circle cx="${dx}" cy="${dy}" r="5" fill="#d6f8ff" opacity="0.7"/><circle cx="${dx - 1.6}" cy="${dy - 1.8}" r="1.8" fill="#fff" opacity="0.9"/>`);
  }
  // fireflies & sparkles
  for (const [fx, fy] of [[92, 400], [520, 484], [294, 330], [420, 286], [68, 610], [390, 646], [566, 618], [220, 470], [340, 220], [552, 380]] as const) {
    s.add(s.halo(fx, fy, 22, "#ffe6a0", 0.62, 0.34), dot(fx, fy, 2.6, "#fff8d0", 0.95));
  }
  s.add(dust(1552, 38, [40, 200], [560, 720], 100, ["#ffe6a8", "#d6fff0", "#ffd6ec"], { rMax: 2.8, sparkle: 0.42, oMin: 0.4, oMax: 0.95 }));
  s.add(sparkle(130, 300, 7, "#fff6dc", 0.9), sparkle(470, 520, 6, "#fff6dc", 0.85), sparkle(248, 380, 6, "#ffe8b0", 0.85), sparkle(414, 478, 5, "#d6fff0", 0.85));
  s.vignette(0.4, "#040a20");
}

/* ================================================================== */
/* 156 — The Great Beast Ball                                          */
/* ================================================================== */

export function card156(s: Scene): void {
  // --- grand hall shell ---
  const wall = s.lin([[0, "#130c34"], [0.34, "#281656"], [0.68, "#452678"], [1, "#221046"]]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(s.halo(300, 150, 310, "#ffe6b0", 0.55, 0.34), s.halo(300, 520, 280, "#a06ae8", 0.28, 0.42), s.halo(300, 712, 270, "#ffd6a0", 0.26, 0.44));
  // wall panel texture
  s.add(`<path d="M0 96 L600 96" stroke="#7a56b8" stroke-width="3" opacity="0.35"/><path d="M214 106 Q300 82 386 106 M40 150 L560 150" fill="none" stroke="#f0c878" stroke-width="2.4" opacity="0.3" stroke-dasharray="2 12"/>`);
  // arch window helper
  const archPath = (x0: number, top: number, w: number, bottom: number, inset: number): string => {
    const l = x0 + inset, r = x0 + w - inset, t = top + inset, rr = (r - l) / 2;
    return `M${f(l)} ${f(bottom)} L${f(l)} ${f(t + rr)} A${f(rr)} ${f(rr)} 0 0 1 ${f(r)} ${f(t + rr)} L${f(r)} ${f(bottom)} Z`;
  };
  const drawWindow = (cx: number, top: number, w: number, bottom: number, pts: Array<[number, number, number]>, moon: boolean): string => {
    const x0 = cx - w / 2;
    let g = `<path d="${archPath(x0, top, w, bottom, 0)}" fill="#d8b06a"/>`;
    g += `<path d="${archPath(x0, top, w, bottom, 9)}" fill="${s.lin([[0, "#0a103c"], [0.5, "#25247e"], [1, "#5c50b0"]], 0, 0, 0, 1)}"/>`;
    if (moon) g += `<circle cx="${cx + 34}" cy="${top + 76}" r="24" fill="#fff0c4" filter="${s.glow(6, 2)}"/><circle cx="${cx + 26}" cy="${top + 68}" r="7" fill="#ffe0a8" opacity="0.5"/>`;
    for (const [px, py, pr] of pts) g += sparkle(px, py, pr, "#fff4dc", 0.92) + `<circle cx="${px + pr * 1.8}" cy="${py + pr * 1.2}" r="${(pr * 0.28).toFixed(2)}" fill="#fff6e0" opacity="0.8"/>`;
    g += `<path d="M${cx} ${top + 8} L${cx} ${bottom} M${f(x0 + 9)} ${f(top + w * 0.5)} L${f(x0 + w - 9)} ${f(top + w * 0.5)} M${f(x0 + 9)} ${f(top + w * 0.78)} L${f(x0 + w - 9)} ${f(top + w * 0.78)}" fill="none" stroke="#e8c888" stroke-width="5"/>`;
    g += `<path d="${archPath(x0, top, w, bottom, 9)}" fill="none" stroke="#8a6a3a" stroke-width="3"/>`;
    g += `<rect x="${f(x0 - 8)}" y="${bottom}" width="${w + 16}" height="12" rx="4" fill="#c8a05a"/>`;
    return g;
  };
  // side and center windows
  s.add(drawWindow(128, 194, 90, 514, [[100, 256, 4], [146, 286, 4], [108, 326, 5], [150, 368, 4], [122, 412, 4], [140, 452, 3]], false));
  s.add(drawWindow(472, 194, 90, 514, [[448, 248, 4], [494, 282, 5], [456, 324, 4], [498, 370, 4], [470, 418, 4], [490, 456, 3]], false));
  s.add(drawWindow(300, 132, 174, 542, [[246, 214, 5], [270, 252, 4], [334, 244, 5], [356, 290, 4], [254, 304, 4], [274, 356, 4], [346, 376, 5], [262, 408, 4], [328, 436, 4], [302, 492, 4]], true));
  // --- checkerboard floor ---
  s.add(`<rect x="0" y="590" width="600" height="210" fill="#241452"/>`);
  const rowsY = [590, 632, 686, 750, 820];
  let floorTiles = "";
  for (let r = 0; r < 4; r++) {
    const y0 = rowsY[r], y1 = rowsY[r + 1];
    const hw0 = 306 + r * 48, hw1 = 306 + (r + 1) * 48;
    for (let i = -5; i < 5; i++) {
      const xa0 = 300 + (i / 5) * hw0, xb0 = 300 + ((i + 1) / 5) * hw0;
      const xa1 = 300 + (i / 5) * hw1, xb1 = 300 + ((i + 1) / 5) * hw1;
      const col = (r + i + 10) % 2 === 0 ? "#ecdcf6" : "#46307e";
      floorTiles += `<path d="M${f(xa0)} ${y0} L${f(xb0)} ${y0} L${f(xb1)} ${y1} L${f(xa1)} ${y1} Z" fill="${col}"/>`;
    }
  }
  s.add(floorTiles);
  s.add(`<rect x="0" y="590" width="600" height="210" fill="${s.lin([[0, "#0a0630", 0.38], [0.45, "#0a0630", 0.02], [1, "#0a0630", 0.42]])}"/>`);
  s.add(`<rect x="0" y="584" width="600" height="9" fill="#d8b06a"/><rect x="0" y="580" width="600" height="5" fill="#8a6a3a" opacity="0.7"/>`);
  s.add(`<path d="M0 624 Q150 604 300 618 Q450 632 600 608 M0 706 Q180 680 340 700 Q480 716 600 692" fill="none" stroke="#fff6e8" stroke-width="3" opacity="0.25"/>`);
  // columns between windows
  const colG = s.lin([[0, "#fff0c8"], [0.42, "#dcb87c"], [1, "#8e6c46"]], 0, 0, 0, 1);
  const column = (cx: number, w: number): string => {
    let g = `<g>`;
    g += `<rect x="${f(cx - w / 2)}" y="160" width="${w}" height="432" fill="${colG}"/>`;
    g += `<path d="M${f(cx - w * 0.22)} 178 L${f(cx - w * 0.22)} 580 M${f(cx + w * 0.22)} 178 L${f(cx + w * 0.22)} 580" stroke="#7a5a34" stroke-width="2.6" opacity="0.45" fill="none"/>`;
    g += `<path d="M${f(cx - w * 0.36)} 190 L${f(cx - w * 0.36)} 570" stroke="#fff6dc" stroke-width="3" opacity="0.35" fill="none"/>`;
    g += `<rect x="${f(cx - w * 0.82)}" y="132" width="${f(w * 1.64)}" height="16" rx="5" fill="#f0d090"/><rect x="${f(cx - w * 0.64)}" y="148" width="${f(w * 1.28)}" height="14" rx="4" fill="#c8a05a"/>`;
    g += `<rect x="${f(cx - w * 0.86)}" y="584" width="${f(w * 1.72)}" height="18" rx="5" fill="#d8b06a"/><rect x="${f(cx - w * 0.7)}" y="576" width="${f(w * 1.4)}" height="9" rx="3" fill="#f0d090"/>`;
    g += `<path d="M${f(cx - w * 0.56)} 126 Q${f(cx)} 116 ${f(cx + w * 0.56)} 126" fill="none" stroke="#ffe8b0" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`;
    g += `</g>`;
    return g;
  };
  s.add(column(190, 32), column(410, 32));
  // edge curtains & top valance
  const drapeG = s.lin([[0, "#9a2a66"], [0.45, "#6a1e5c"], [1, "#3a1048"]], 0, 0, 0, 1);
  s.add(`<path d="M0 0 L76 0 C62 150 76 300 54 424 C44 496 60 566 52 650 L0 650 Z" fill="${drapeG}"/>`);
  s.add(`<path d="M18 4 C10 160 26 310 8 438 C2 510 14 572 10 640 M42 2 C36 150 54 306 32 428 C24 498 38 568 32 646" fill="none" stroke="#c86a9a" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`);
  s.add(`<path d="M0 422 Q28 440 58 420 L54 444 Q28 462 0 446 Z" fill="#e8c070"/><circle cx="40" cy="444" r="8" fill="#ffe08a"/><path d="M40 450 L36 478 M40 450 L44 478 M40 450 L40 482" stroke="#ffd166" stroke-width="3.4" stroke-linecap="round"/>`);
  s.add(`<path d="M600 0 L524 0 C538 150 524 300 546 424 C556 496 540 566 548 650 L600 650 Z" fill="${drapeG}"/>`);
  s.add(`<path d="M582 4 C590 160 574 310 592 438 C598 510 586 572 590 640 M558 2 C564 150 546 306 568 428 C576 498 562 568 568 646" fill="none" stroke="#c86a9a" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`);
  s.add(`<path d="M600 422 Q572 440 542 420 L546 444 Q572 462 600 446 Z" fill="#e8c070"/><circle cx="560" cy="444" r="8" fill="#ffe08a"/><path d="M560 450 L556 478 M560 450 L564 478 M560 450 L560 482" stroke="#ffd166" stroke-width="3.4" stroke-linecap="round"/>`);
  // top valance swags
  s.add(`<path d="M0 0 L600 0 L600 58 Q540 98 480 58 Q420 96 360 56 Q300 96 240 56 Q180 96 120 58 Q60 98 0 58 Z" fill="${s.lin([[0, "#6a1e6c"], [0.5, "#4c165c"], [1, "#3a104c"]], 0, 0, 0, 1)}"/>`);
  s.add(`<path d="M0 58 Q60 98 120 58 Q180 96 240 56 Q300 96 360 56 Q420 96 480 58 Q540 98 600 58" fill="none" stroke="#e8c070" stroke-width="6" stroke-linecap="round"/>`);
  s.add(`<path d="M0 66 Q60 106 120 66 Q180 104 240 64 Q300 104 360 64 Q420 104 480 66 Q540 106 600 66" fill="none" stroke="#ffd88a" stroke-width="2.4" stroke-dasharray="2 10" stroke-linecap="round" opacity="0.75"/>`);
  for (const tx of [120, 240, 360, 480]) s.add(`<circle cx="${tx}" cy="${tx === 120 || tx === 480 ? 62 : 60}" r="6" fill="#ffe08a"/><path d="M${tx} 68 L${tx - 3} 86 M${tx} 68 L${tx + 3} 86" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>`);
  // --- star chandelier ---
  s.add(s.halo(300, 150, 230, "#ffe6a8", 0.6, 0.34));
  let chand = `<g>`;
  chand += `<line x1="300" y1="0" x2="300" y2="92" stroke="#e0b86a" stroke-width="4" stroke-dasharray="7 6"/>`;
  chand += `<path d="M284 92 Q300 78 316 92 Q300 104 284 92 Z" fill="#f0d090"/>`;
  chand += `<path d="M300 98 L300 158" stroke="#d8b06a" stroke-width="9" stroke-linecap="round"/>`;
  chand += `<ellipse cx="300" cy="124" rx="19" ry="9" fill="#f4d898"/><ellipse cx="300" cy="154" rx="28" ry="10" fill="#e0b86a"/>`;
  const armEnds: Array<[number, number]> = [[176, 116], [216, 146], [258, 164], [300, 170], [342, 164], [384, 146], [424, 116]];
  for (const [ax, ay] of armEnds) {
    chand += `<path d="M300 132 Q${f((300 + ax) / 2)} ${f(ay + 30)} ${ax} ${ay}" fill="none" stroke="#d8b06a" stroke-width="5" stroke-linecap="round"/>`;
    chand += `<path d="M300 144 Q${f((300 + ax) / 2)} ${f(ay + 22)} ${ax} ${ay}" fill="none" stroke="#8a6a3a" stroke-width="2" opacity="0.55"/>`;
  }
  for (const [ax, ay] of armEnds) {
    chand += s.halo(ax, ay - 28, 34, "#ffe6a8", 0.68, 0.34);
    chand += `<ellipse cx="${ax}" cy="${ay - 2}" rx="11" ry="4.6" fill="#e8c070"/>`;
    chand += `<rect x="${ax - 5}" y="${ay - 20}" width="10" height="19" rx="3" fill="#fff6e6"/>`;
    chand += `<ellipse cx="${ax}" cy="${ay - 29}" rx="6" ry="10" fill="#ffd166" filter="${s.glow(4, 2)}"/><ellipse cx="${ax}" cy="${ay - 27}" rx="3" ry="6" fill="#fff6c8"/>`;
    chand += `<path d="M${ax} ${ay + 2} L${ax} ${ay + 14}" stroke="#ffe6b0" stroke-width="2.4"/><path d="M${ax} ${ay + 12} L${ax + 6} ${ay + 20} L${ax} ${ay + 30} L${ax - 6} ${ay + 20} Z" fill="#d6f4ff" opacity="0.85"/>`;
    chand += star5(ax, ay + 44, 6.4, "#ffe08a", 0.95, -90) + `<line x1="${ax}" y1="${ay + 30}" x2="${ax}" y2="${ay + 38}" stroke="#ffe6b0" stroke-width="2"/>`;
  }
  chand += `<path d="M176 140 Q238 196 300 174 Q362 196 424 140" fill="none" stroke="#fff0c8" stroke-width="2.6" stroke-dasharray="3 8" opacity="0.85"/>`;
  chand += `<path d="M216 168 Q260 200 300 184 Q340 200 384 168" fill="none" stroke="#bfeaff" stroke-width="2.4" stroke-dasharray="2 8" opacity="0.75"/>`;
  for (const [cx2, cy2] of [[224, 176], [262, 190], [300, 182], [338, 190], [376, 176], [300, 196]] as const) {
    chand += `<path d="M${cx2} ${cy2 - 7} L${cx2 + 6} ${cy2} L${cx2} ${cy2 + 9} L${cx2 - 6} ${cy2} Z" fill="#d6f8ff" opacity="0.85"/>`;
  }
  chand += `<path d="M288 172 L300 206 L312 172 Z" fill="#bfeaff" opacity="0.85"/><circle cx="300" cy="140" r="9" fill="#fff3c0" filter="${s.glow(5, 2)}"/>`;
  chand += `</g>`;
  s.add(chand);
  // --- BACKGROUND MASKED DANCERS ---
  // left pair: griffin & masked cat lady
  let gr = `<g transform="translate(62 660) scale(0.7)">`;
  gr += `<ellipse cx="2" cy="4" rx="48" ry="10" fill="#080428" opacity="0.4"/>`;
  gr += `<path d="M-16 -50 C-58 -42 -78 -66 -72 -92 C-68 -106 -52 -102 -56 -88 C-58 -78 -50 -72 -40 -72" fill="none" stroke="#d8a64a" stroke-width="9" stroke-linecap="round"/><path d="M-74 -92 C-86 -108 -68 -120 -60 -104 C-66 -100 -68 -94 -70 -86 Z" fill="#c8883a"/>`;
  gr += `<path d="M-14 -98 C-68 -152 -126 -146 -144 -112 C-114 -114 -94 -96 -88 -74 C-70 -86 -48 -76 -40 -58 Z" fill="#f2e6cc"/><path d="M-14 -98 C-62 -140 -112 -136 -134 -114" fill="none" stroke="#c8b080" stroke-width="3"/><path d="M-34 -106 C-70 -132 -104 -132 -122 -120 M-40 -90 C-68 -106 -92 -108 -106 -102" fill="none" stroke="#c8b080" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>`;
  gr += `<ellipse cx="0" cy="-70" rx="34" ry="46" fill="#d8a64a"/><ellipse cx="-6" cy="-64" rx="18" ry="30" fill="#f0cc84" opacity="0.65"/>`;
  gr += `<path d="M-14 -34 C-20 -16 -20 -4 -16 2 L-2 2 C-2 -10 0 -22 4 -34 Z" fill="#c8943a"/><path d="M12 -36 C14 -18 20 -4 28 2 L42 0 C36 -12 34 -24 34 -38 Z" fill="#c8943a"/>`;
  gr += `<path d="M18 -100 C40 -112 58 -114 68 -108" fill="none" stroke="#d8a64a" stroke-width="16" stroke-linecap="round"/><ellipse cx="72" cy="-108" rx="10" ry="8" fill="#e8bc68"/>`;
  gr += `<circle cx="22" cy="-138" r="24" fill="#fff4dc"/><path d="M4 -144 Q22 -162 44 -144" fill="none" stroke="#d8b06a" stroke-width="4"/>`;
  gr += `<path d="M42 -136 L64 -128 L42 -122 Z" fill="#ffb347"/>`;
  gr += `<path d="M8 -148 L36 -148 L32 -135 L12 -135 Z" fill="#6a3ab0"/><circle cx="19" cy="-141" r="3.2" fill="#fff6e0"/><circle cx="31" cy="-141" r="3.2" fill="#fff6e0"/>`;
  gr += `<path d="M20 -116 Q28 -108 36 -118" fill="none" stroke="#c89a5a" stroke-width="3" stroke-linecap="round"/>`;
  gr += `<path d="M-1 -108 L7 -100 L-3 -96 Z" fill="#ff8fa3"/><path d="M-1 -108 L7 -100 L-3 -96 Z" fill="#ff8fa3" transform="translate(14 0)"/>`;
  gr += `</g>`;
  s.add(gr);
  let lcat = `<g transform="translate(142 656) scale(0.68)">`;
  lcat += `<ellipse cx="0" cy="10" rx="38" ry="9" fill="#080428" opacity="0.4"/>`;
  lcat += `<path d="M-15 -68 L15 -68 L42 2 Q0 16 -42 2 Z" fill="#b89ae8"/><path d="M-15 -68 L15 -68 L22 -32 L-22 -32 Z" fill="#e2d2ff"/>`;
  lcat += `<path d="M-38 0 Q0 14 38 0" fill="none" stroke="#fff0c0" stroke-width="4.4" stroke-linecap="round" opacity="0.85"/><path d="M-26 6 Q0 16 26 6" fill="none" stroke="#ffe08a" stroke-width="2.4" stroke-dasharray="2 7" stroke-linecap="round" opacity="0.8"/>`;
  lcat += `<path d="M-12 -66 C-28 -84 -38 -98 -44 -106" fill="none" stroke="#c8a8e8" stroke-width="10" stroke-linecap="round"/><circle cx="-46" cy="-108" r="6" fill="#fff0e0"/>`;
  lcat += `<path d="M12 -66 C26 -82 34 -98 38 -110" fill="none" stroke="#c8a8e8" stroke-width="10" stroke-linecap="round"/><circle cx="38" cy="-112" r="6" fill="#fff0e0"/>`;
  lcat += `<circle cx="0" cy="-88" r="20" fill="#fff0e0"/><path d="M-17 -98 L-22 -124 L-4 -106 Z" fill="#fff0e0"/><path d="M17 -98 L22 -124 L4 -106 Z" fill="#fff0e0"/><path d="M-14 -100 L-17 -116 L-7 -106 Z" fill="#ffc0d0"/><path d="M14 -100 L17 -116 L7 -106 Z" fill="#ffc0d0"/>`;
  lcat += `<path d="M-14 -94 Q0 -88 14 -94 L12 -83 Q0 -79 -12 -83 Z" fill="#fffaf4" stroke="#c8b0e0" stroke-width="1.6"/><circle cx="-7" cy="-89" r="2.6" fill="#2a1a3a"/><circle cx="7" cy="-89" r="2.6" fill="#2a1a3a"/>`;
  lcat += `<ellipse cx="0" cy="-79" rx="3.2" ry="2.4" fill="#ff9fb8"/><path d="M-6 -75 Q0 -70 6 -75" fill="none" stroke="#a87a8a" stroke-width="2" stroke-linecap="round"/>`;
  lcat += `<path d="M16 -72 C28 -64 32 -52 26 -44" fill="none" stroke="#d8c0f4" stroke-width="8" stroke-linecap="round" opacity="0.8"/>`;
  lcat += `</g>`;
  s.add(lcat);
  // right pair: masked fox & masked bunny
  let fox = `<g transform="translate(559 656) scale(0.62)">`;
  fox += `<ellipse cx="0" cy="4" rx="42" ry="9" fill="#080428" opacity="0.4"/>`;
  fox += `<path d="M14 -46 C44 -48 64 -30 68 -6 C54 -10 42 -2 36 10 C30 -10 22 -26 10 -34 Z" fill="#e08a48"/><path d="M56 -16 C62 -9 68 -6 68 -6 C62 -8 56 -8 48 -6 Z" fill="#fff4e8"/>`;
  fox += `<path d="M-12 -40 C-14 -22 -18 -8 -24 0 L-8 0 C-4 -12 -2 -24 0 -38 Z" fill="#4a1c46"/><path d="M14 -40 C14 -22 20 -8 28 0 L42 0 C36 -12 34 -24 34 -40 Z" fill="#4a1c46"/>`;
  fox += `<ellipse cx="2" cy="-78" rx="28" ry="40" fill="#e08a48"/>`;
  fox += `<path d="M-22 -104 L22 -104 L30 -24 Q0 -10 -30 -24 Z" fill="#7a2a5c"/><path d="M-7 -104 L7 -104 L5 -30 L-5 -30 Z" fill="#fff0dc"/>`;
  fox += `<circle cx="0" cy="-94" r="4.2" fill="#ffd166"/>`;
  fox += `<path d="M-22 -100 C-30 -106 -34 -114 -38 -120" fill="none" stroke="#7a2a5c" stroke-width="12" stroke-linecap="round"/><circle cx="-40" cy="-122" r="6.4" fill="#fff0dc"/>`;
  fox += `<path d="M22 -100 C30 -106 34 -114 38 -122" fill="none" stroke="#7a2a5c" stroke-width="12" stroke-linecap="round"/><circle cx="40" cy="-124" r="6.4" fill="#fff0dc"/>`;
  // fox head
  fox += `<path d="M-18 -148 L-26 -178 L-4 -158 Z" fill="#e08a48"/><path d="M-20 -156 L-24 -172 L-10 -158 Z" fill="#3a2040"/>`;
  fox += `<path d="M10 -154 L26 -176 L26 -146 Z" fill="#e08a48"/><path d="M14 -154 L24 -168 L24 -150 Z" fill="#3a2040"/>`;
  fox += `<circle cx="0" cy="-134" r="24" fill="#e08a48"/><ellipse cx="-16" cy="-128" rx="17" ry="12" fill="#fff0dc"/><circle cx="-31" cy="-129" r="3.6" fill="#2a1c34"/>`;
  fox += `<path d="M-16 -142 Q0 -136 16 -142 L14 -131 Q0 -127 -14 -131 Z" fill="#3a1c4e"/><circle cx="-7" cy="-136" r="2.6" fill="#fff6e0"/><circle cx="7" cy="-136" r="2.6" fill="#fff6e0"/>`;
  fox += `<path d="M-22 -118 Q-14 -112 -6 -118" fill="none" stroke="#7a4a3a" stroke-width="2.4" stroke-linecap="round"/>`;
  // gold bow tie
  fox += `<path d="M0 -104 L-14 -112 L-14 -96 Z" fill="#ffd166"/><path d="M0 -104 L14 -112 L14 -96 Z" fill="#ffd166"/><circle cx="0" cy="-104" r="3.6" fill="#ffe8a0"/>`;
  fox += `</g>`;
  s.add(fox);
  let bny = `<g transform="translate(524 656) scale(0.62)">`;
  bny += `<ellipse cx="0" cy="8" rx="38" ry="9" fill="#080428" opacity="0.4"/>`;
  bny += `<ellipse cx="-9" cy="-166" rx="9" ry="34" fill="#f4f0ff" transform="rotate(-8 -9 -166)"/><ellipse cx="-9" cy="-166" rx="4.6" ry="23" fill="#ffc0d8" transform="rotate(-8 -9 -166)"/>`;
  bny += `<ellipse cx="11" cy="-164" rx="9" ry="34" fill="#f4f0ff" transform="rotate(9 11 -164)"/><ellipse cx="11" cy="-164" rx="4.6" ry="23" fill="#ffc0d8" transform="rotate(9 11 -164)"/>`;
  bny += `<path d="M-17 -70 L17 -70 L46 2 Q0 14 -46 2 Z" fill="#2fa8a0"/><path d="M-17 -70 L17 -70 L23 -34 L-23 -34 Z" fill="#7fe0d0"/>`;
  bny += `<path d="M-42 0 Q0 14 42 0" fill="none" stroke="#ffe08a" stroke-width="4.4" stroke-linecap="round" opacity="0.85"/><path d="M-30 6 Q0 16 30 6" fill="none" stroke="#fff6e0" stroke-width="2.4" stroke-dasharray="2 7" stroke-linecap="round" opacity="0.8"/>`;
  bny += `<path d="M16 -96 C22 -104 26 -112 28 -116" fill="none" stroke="#3fb8ac" stroke-width="10" stroke-linecap="round"/><circle cx="30" cy="-117" r="6" fill="#f4f0ff"/>`;
  bny += `<path d="M-16 -96 C-22 -104 -26 -112 -28 -118" fill="none" stroke="#3fb8ac" stroke-width="10" stroke-linecap="round"/><circle cx="-30" cy="-120" r="6" fill="#f4f0ff"/>`;
  bny += `<circle cx="0" cy="-134" r="22" fill="#f4f0ff"/>`;
  bny += `<path d="M-14 -144 Q0 -139 14 -144 L12 -133 Q0 -129 -12 -133 Z" fill="#fffaf4" stroke="#ffd166" stroke-width="2"/><circle cx="-7" cy="-139" r="2.6" fill="#2a1a3a"/><circle cx="7" cy="-139" r="2.6" fill="#2a1a3a"/>`;
  bny += `<ellipse cx="0" cy="-127" rx="3.6" ry="2.6" fill="#ff9fb8"/><path d="M-6 -121 Q0 -116 6 -121" fill="none" stroke="#a87a8a" stroke-width="2" stroke-linecap="round"/>`;
  bny += blush(-16, -126, 5, "#ff9fb8", 0.55) + `<circle cx="18" cy="-112" r="6" fill="#fff0dc"/><circle cx="18" cy="-112" r="2.6" fill="#ffd166"/>`;
  bny += `</g>`;
  s.add(bny);
  // joined-hand sparkles for background pairs
  s.add(sparkle(112, 584, 6, "#ffe6a0", 0.9), sparkle(538, 584, 6, "#ffe6a0", 0.9));
  // --- FLOOR GLOW & SHADOWS FOR MAIN COUPLE ---
  s.add(s.halo(312, 702, 280, "#ffe6b0", 0.44, 0.42), ellipse(312, 698, 228, 34, "#ffd6a0", 'opacity="0.25"'));
  s.add(ellipse(210, 696, 82, 18, "#0c0834", 'opacity="0.32"'), ellipse(424, 696, 94, 20, "#0c0834", 'opacity="0.32"'));
  // --- UNICORN (left of the dancing pair) ---
  const coatU = s.lin([[0, "#ffffff"], [0.55, "#faf2ff"], [1, "#d0bef2"]], 0, 0, 0, 1);
  const hornU = s.lin([[0, "#fff3b0"], [0.5, "#ffd166"], [1, "#e0953a"]], 0, 0, 0, 1);
  let uniB = `<g transform="translate(206 684)">`;
  const uTails: Array<[string, string, number]> = [
    ["M-26 -108 C-58 -122 -86 -146 -106 -178", "#8fe6d0", 12],
    ["M-28 -100 C-64 -108 -96 -128 -122 -158", "#ff8fb0", 14],
    ["M-28 -92 C-64 -92 -98 -104 -130 -130", "#ffd27a", 13],
    ["M-24 -116 C-52 -128 -78 -150 -94 -176", "#b8a0ff", 11],
  ];
  const uTailD = "M-26 -108 C-58 -122 -86 -146 -106 -178";
  uTails.forEach(([d, c, w]) => {
    uniB += strokePath(d, c, w) + strokePath(d, "#fff", 3.4, 'opacity="0.42"');
  });
  void uTailD;
  // hind legs
  uniB += `<path d="M-18 -102 C-28 -70 -36 -38 -32 -12" fill="none" stroke="#dcccf8" stroke-width="22" stroke-linecap="round"/><ellipse cx="-32" cy="-5" rx="16" ry="9" fill="#ffd166"/>`;
  uniB += `<path d="M2 -102 C-4 -70 -14 -40 -14 -18" fill="none" stroke="${coatU}" stroke-width="22" stroke-linecap="round"/><ellipse cx="-14" cy="-11" rx="16" ry="9" fill="#ffd166"/>`;
  // torso
  uniB += `<ellipse cx="8" cy="-136" rx="44" ry="64" fill="${coatU}" transform="rotate(-14 8 -136)"/>`;
  uniB += `<ellipse cx="-2" cy="-150" rx="22" ry="34" fill="#fff" opacity="0.4" transform="rotate(-14 -2 -150)"/>`;
  uniB += `<path d="M-26 -104 Q6 -90 40 -106" fill="none" stroke="#d6c6f6" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`;
  // starry sash
  uniB += `<path d="M-26 -106 Q6 -92 40 -108 L44 -88 Q6 -72 -32 -88 Z" fill="#b8a0f0"/><path d="M-26 -106 Q6 -92 40 -108" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/>`;
  uniB += star5(-6, -92, 5.4, "#fff3b0", 0.95) + star5(22, -96, 4.4, "#fff3b0", 0.9);
  // far arm on hip
  uniB += `<path d="M22 -158 C40 -146 52 -130 58 -114" fill="none" stroke="#d8c8f8" stroke-width="19" stroke-linecap="round"/><ellipse cx="60" cy="-109" rx="11" ry="12" fill="#ffd166" transform="rotate(-22 60 -109)"/>`;
  // raised arm to dragon
  uniB += `<path d="M34 -168 C58 -176 86 -182 108 -188" fill="none" stroke="${coatU}" stroke-width="22" stroke-linecap="round"/><ellipse cx="112" cy="-189" rx="13" ry="11" fill="#ffd166" transform="rotate(-10 112 -189)"/>`;
  // neck
  uniB += `<path d="M22 -176 C34 -200 44 -222 54 -236" fill="none" stroke="${coatU}" stroke-width="44" stroke-linecap="round"/>`;
  // head
  uniB += `<g transform="translate(56 -236) rotate(8)">`;
  uniB += `<path d="M-22 -26 C-32 -58 -18 -68 -6 -40 C-4 -32 -10 -24 -22 -26 Z" fill="#f8f0ff"/><path d="M-18 -30 C-24 -48 -17 -54 -11 -38 Z" fill="#ffb0cc"/>`;
  uniB += `<ellipse cx="0" cy="0" rx="35" ry="31" fill="${coatU}"/>`;
  uniB += `<ellipse cx="30" cy="8" rx="20" ry="17" fill="#fff2fa"/>`;
  uniB += `<ellipse cx="44" cy="4" rx="3.6" ry="4.6" fill="#d484a8"/>`;
  uniB += eye(10, -4, 10.5, "#2f8680");
  uniB += `<path d="M-2 -17 Q10 -24 22 -16" fill="none" stroke="#a87cc0" stroke-width="3.2" stroke-linecap="round"/>`;
  uniB += `<path d="M1 -6 L-6 -12 M20 -6 L27 -12" stroke="#4a3550" stroke-width="2.4" stroke-linecap="round"/>`;
  uniB += blush(-2, 10, 9, "#ff8fb0", 0.58);
  uniB += `<path d="M17 17 Q32 34 50 12 Q33 23 17 17 Z" fill="#6a3a5e"/><path d="M25 21 Q34 29 44 17 Q34 23 25 21 Z" fill="#fff6f8"/><path d="M30 27 Q34 34 40 24" fill="none" stroke="#ff8fa3" stroke-width="3.6" stroke-linecap="round"/>`;
  // golden horn
  uniB += `<path d="M-8 -24 L56 -88 L18 -18 Z" fill="${hornU}"/>`;
  uniB += `<path d="M2 -34 Q8 -32 12 -25 M13 -46 Q19 -44 23 -37 M24 -58 Q30 -56 34 -49 M35 -70 Q41 -68 45 -61 M46 -81 Q51 -79 54 -73" fill="none" stroke="#fff6d0" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>`;
  uniB += sparkle(58, -90, 8, "#fff3b0", 0.95);
  // rainbow mane
  const uMane: Array<[string, string, number]> = [
    ["M-4 -40 C-28 -66 -60 -74 -86 -66", "#b8a0ff", 10],
    ["M-18 -30 C-40 -56 -70 -58 -94 -38", "#ff8fb0", 12],
    ["M-22 -18 C-46 -38 -76 -36 -100 -12", "#ffd27a", 11],
    ["M-24 -4 C-44 -18 -70 -14 -90 6", "#8fe6d0", 10],
  ];
  uMane.forEach(([d, c, w]) => {
    uniB += strokePath(d, c, w) + strokePath(d, "#fff", 2.8, 'opacity="0.42"');
  });
  uniB += star5(-18, -22, 5.4, "#ffe08a", 0.95, -90);
  uniB += `</g>`;
  uniB += `</g>`;
  s.add(uniB);
  // --- DRAGON (right of the dancing pair) ---
  const dragG = s.lin([[0, "#8ff0d4"], [0.45, "#45bca4"], [1, "#228a82"]], 0, 0, 0, 1);
  const hornD = s.lin([[0, "#fff3c0"], [1, "#e0a848"]], 0, 0, 0, 1);
  let drgB = `<g transform="translate(422 684)">`;
  // tail
  drgB += strokePath("M20 -98 C68 -114 96 -88 100 -48 C102 -26 118 -18 128 -30", "#2f9a8a", 24);
  drgB += strokePath("M20 -98 C68 -114 96 -88 100 -48 C102 -26 118 -18 128 -30", "#9af0e0", 4, 'opacity="0.6" stroke-dasharray="9 16"');
  drgB += `<path d="M124 -32 C140 -46 158 -40 152 -22 C146 -10 132 -14 124 -32 Z" fill="#ff8fa3"/>`;
  for (const [fx, fy, fa] of [[54, -108, -18], [76, -104, -5], [94, -82, 22], [104, -56, 55]] as const) {
    drgB += `<path d="M${fx} ${fy} L${fx + 16} ${fy - 12} L${fx + 12} ${fy + 5} Z" fill="#ffcf6b" transform="rotate(${fa} ${fx} ${fy})"/>`;
  }
  // wing behind
  drgB += `<path d="M24 -168 C62 -232 106 -236 120 -194 C104 -192 94 -176 92 -154 C78 -166 62 -156 54 -136 C44 -148 34 -144 24 -168 Z" fill="${s.lin([[0, "#ffd0cc"], [0.5, "#ff8fa3"], [1, "#d8547c"]], 0, 0, 0, 1)}"/>`;
  drgB += `<path d="M28 -168 C62 -224 98 -228 114 -198" fill="none" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;
  drgB += `<path d="M44 -172 C64 -194 84 -200 100 -188 M54 -154 C70 -170 86 -172 96 -164 M64 -136 C78 -148 88 -148 94 -142" fill="none" stroke="#c8406a" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`;
  // legs
  drgB += `<path d="M16 -102 C22 -72 24 -40 20 -16" fill="none" stroke="#278a80" stroke-width="24" stroke-linecap="round"/><ellipse cx="16" cy="-8" rx="24" ry="12" fill="#3fb0a0"/><ellipse cx="2" cy="-5" rx="6" ry="4.6" fill="#fff0c8"/><ellipse cx="16" cy="-3" rx="6" ry="4.6" fill="#fff0c8"/><ellipse cx="30" cy="-5" rx="6" ry="4.6" fill="#fff0c8"/>`;
  drgB += `<path d="M-14 -100 C-22 -70 -26 -38 -24 -18" fill="none" stroke="#2f9a8a" stroke-width="24" stroke-linecap="round"/><ellipse cx="-26" cy="-10" rx="24" ry="12" fill="#45b8a4"/><ellipse cx="-40" cy="-7" rx="6" ry="4.6" fill="#fff0c8"/><ellipse cx="-26" cy="-5" rx="6" ry="4.6" fill="#fff0c8"/><ellipse cx="-12" cy="-7" rx="6" ry="4.6" fill="#fff0c8"/>`;
  // torso & belly
  drgB += `<ellipse cx="0" cy="-134" rx="46" ry="60" fill="${dragG}" transform="rotate(8 0 -134)"/>`;
  drgB += `<ellipse cx="-12" cy="-130" rx="29" ry="47" fill="#fff0c8" transform="rotate(8 -12 -130)"/>`;
  for (let i = 0; i < 4; i++) drgB += `<path d="M-34 ${-156 + i * 18} Q-12 ${-148 + i * 18} 10 ${-156 + i * 18}" fill="none" stroke="#e0b080" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`;
  // back spines
  for (const [sx, sy] of [[30, -176], [38, -158], [42, -138], [42, -116]] as const) drgB += `<path d="M${sx} ${sy} L${sx + 15} ${sy - 6} L${sx + 8} ${sy + 12} Z" fill="#ffcf6b"/>`;
  // removed duplicate tail? (already drawn)
  // far arm on hip
  drgB += `<path d="M28 -152 C52 -136 56 -120 46 -108" fill="none" stroke="#3fb0a0" stroke-width="18" stroke-linecap="round"/><ellipse cx="44" cy="-106" rx="11" ry="9" fill="#7fe6c8"/>`;
  // arm to unicorn
  drgB += `<path d="M-30 -162 C-56 -176 -84 -184 -104 -188" fill="none" stroke="#3fb0a0" stroke-width="22" stroke-linecap="round"/><ellipse cx="-108" cy="-189" rx="12" ry="11" fill="#7fe6c8"/>`;
  // neck
  drgB += `<path d="M-16 -178 C-28 -202 -38 -220 -46 -234" fill="none" stroke="${dragG}" stroke-width="40" stroke-linecap="round"/>`;
  // bow tie
  drgB += `<path d="M-18 -190 L-42 -204 L-40 -178 Z" fill="#ff5a6a"/><path d="M-18 -190 L4 -204 L2 -178 Z" fill="#ff5a6a"/><circle cx="-18" cy="-190" r="7" fill="#ffd166"/><circle cx="-18" cy="-190" r="3" fill="#fff6d0"/>`;
  // head
  drgB += `<g transform="translate(-52 -232) rotate(-8)">`;
  drgB += `<path d="M-4 -28 C8 -56 32 -66 46 -50 C30 -54 16 -42 10 -22 Z" fill="${hornD}"/><path d="M8 -26 C20 -50 42 -54 50 -38 C36 -44 24 -36 18 -20 Z" fill="#ffd166" opacity="0.85"/>`;
  drgB += `<path d="M8 -18 C34 -26 44 -6 22 6 Z" fill="#ff8fa3"/><path d="M12 -14 C28 -18 32 -6 20 0 Z" fill="#ffd0cc" opacity="0.8"/>`;
  drgB += `<ellipse cx="0" cy="0" rx="36" ry="32" fill="${dragG}"/>`;
  drgB += `<ellipse cx="-28" cy="8" rx="22" ry="16" fill="#b8f4e0"/>`;
  drgB += `<ellipse cx="-38" cy="4" rx="3.4" ry="4.4" fill="#1f6a64"/><ellipse cx="-24" cy="1" rx="3" ry="4" fill="#1f6a64"/>`;
  drgB += eye(-10, -8, 10.5, "#b8721a");
  drgB += `<path d="M-22 -21 Q-10 -28 2 -19" fill="none" stroke="#1f7a70" stroke-width="3.2" stroke-linecap="round"/>`;
  drgB += `<path d="M-9 -9 L-15 -14 M1 -9 L7 -14" stroke="#1f5e58" stroke-width="2.2" stroke-linecap="round"/>`;
  drgB += blush(8, 8, 8.4, "#ff8f9a", 0.55);
  drgB += `<path d="M-36 16 Q-20 30 -2 14" fill="none" stroke="#1f5e58" stroke-width="3.4" stroke-linecap="round"/>`;
  drgB += `<path d="M-28 19 L-24 27 L-19 21 Z" fill="#fff6e0"/>`;
  drgB += `<path d="M10 -4 C16 -8 22 -4 20 2" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>`;
  drgB += `</g>`;
  drgB += `</g>`;
  s.add(drgB);
  // joined hands glow + floating hearts
  s.add(s.halo(316, 495, 52, "#ffe6a8", 0.85, 0.36), sparkle(316, 494, 9, "#fff8e0", 0.96), sparkle(296, 432, 6, "#ffe6a8", 0.9), sparkle(366, 404, 7, "#ffd6e0", 0.9));
  s.add(`<g filter="${s.glow(4, 2)}">${heart(382, 428, 11, "#ff8fa3")}${heart(404, 400, 7, "#ffd166")}</g>`);
  // --- floating notes & festive sparkles ---
  s.add(note(108, 268, 0.92, "#ffe6b0", { type: "eighth", rot: -12 }), note(486, 280, 0.86, "#ffd6ec", { type: "beamed", rot: 10 }), note(556, 356, 0.74, "#ffe6b0", { type: "single", rot: 14 }), note(66, 382, 0.8, "#d6f8ff", { type: "beamed", rot: -8 }), note(438, 434, 0.8, "#ffe6b0", { type: "eighth", rot: 8 }), note(150, 390, 0.7, "#ffd6ec", { type: "single", rot: 12 }), note(354, 316, 0.72, "#fff0c0", { type: "eighth", rot: -6 }));
  s.add(starfield(1562, 28, [50, 200, 550, 480], ["#ffe6a8", "#ffd6ec", "#d6f8ff"], { sparkle: 0.42, sparkleR: 5.4, rMax: 1.9, oMin: 0.4, oMax: 0.95 }));
  // floor confetti stars & petals
  const confettiCols = ["#ffe08a", "#ff9fc4", "#8fe8dc", "#c8b0ff", "#fff6e0"];
  const cf: Array<[number, number, number, string]> = [[86, 730, 6, "#ffe08a"], [142, 766, 5, "#ff9fc4"], [214, 744, 5.4, "#c8b0ff"], [304, 772, 6.2, "#ffe08a"], [406, 754, 5, "#8fe8dc"], [484, 778, 6, "#ff9fc4"], [552, 742, 5, "#ffe08a"], [468, 716, 4.4, "#c8b0ff"], [268, 732, 4.6, "#8fe8dc"], [130, 784, 4.4, "#fff6e0"], [370, 790, 5, "#ffe08a"], [52, 778, 5, "#ff9fc4"]];
  for (const [sx, sy, sr, sc2] of cf) s.add(star5(sx, sy, sr, sc2, 0.9, -90 + (sx % 40)));
  for (const [px, py, pr] of [[176, 724, 6], [342, 752, 5], [512, 726, 5], [64, 754, 4.4], [286, 788, 4.6]] as const) {
    s.add(`<ellipse cx="${px}" cy="${py}" rx="${pr}" ry="${pr * 0.6}" fill="#ff8fa3" opacity="0.8" transform="rotate(${px % 60} ${px} ${py})"/>`);
  }
  s.add(dust(1563, 46, [40, 120], [560, 760], 100, ["#ffe6a8", "#ffd6ec", "#d6f8ff", "#fff6e0"], { rMax: 3, sparkle: 0.44, oMin: 0.4, oMax: 0.96 }));
  s.add(sparkle(232, 326, 8, "#fff6dc", 0.92), sparkle(452, 338, 7, "#ffe6a8", 0.9), sparkle(160, 458, 6, "#ffd6ec", 0.88), sparkle(520, 472, 6, "#d6f8ff", 0.88), sparkle(310, 286, 6, "#fff6dc", 0.85));
  s.vignette(0.4, "#090524");
}

export const beastsB: Array<(s: Scene) => void> = [
  card139,
  card140,
  card141,
  card142,
  card143,
  card144,
  card145,
  card146,
  card147,
  card148,
  card149,
  card150,
  card151,
  card152,
  card153,
  card154,
  card155,
  card156,
];

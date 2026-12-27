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

/* ================================================================== */
/* Local illustration helpers                                          */
/* ================================================================== */

function bubble(x: number, y: number, r: number, color = "#bff4ff", o = 0.55): string {
  return (
    `<g opacity="${f(o)}">` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="${f(Math.max(1.2, r * 0.13))}"/>` +
    `<circle cx="${f(x - r * 0.32)}" cy="${f(y - r * 0.34)}" r="${f(r * 0.2)}" fill="#ffffff" opacity="0.85"/>` +
    `<path d="M${f(x + r * 0.52)} ${f(y + r * 0.28)} A${f(r * 0.62)} ${f(r * 0.62)} 0 0 0 ${f(x + r * 0.3)} ${f(y + r * 0.55)}" fill="none" stroke="${color}" stroke-width="${f(Math.max(1, r * 0.1))}" stroke-linecap="round" opacity="0.6"/>` +
    `</g>`
  );
}

function starfish(
  x: number,
  y: number,
  r: number,
  fill: string,
  light: string,
  rot = 0,
  accent = "#8a3550",
  face = false,
): string {
  let arms = "";
  for (let i = 0; i < 5; i++) {
    arms += `<ellipse cx="0" cy="${f(-r * 0.52)}" rx="${f(r * 0.26)}" ry="${f(r * 0.5)}" fill="${fill}" transform="rotate(${i * 72})"/>`;
  }
  let dots = "";
  for (let i = 0; i < 5; i++) {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    dots += `<circle cx="${f(Math.cos(a) * r * 0.72)}" cy="${f(Math.sin(a) * r * 0.72)}" r="${f(r * 0.075)}" fill="${light}" opacity="0.85"/>`;
    dots += `<circle cx="${f(Math.cos(a) * r * 0.52)}" cy="${f(Math.sin(a) * r * 0.52)}" r="${f(r * 0.045)}" fill="${accent}" opacity="0.5"/>`;
  }
  const f2 = face
    ? `<circle cx="${f(-r * 0.15)}" cy="${f(-r * 0.02)}" r="${f(r * 0.062)}" fill="#2a1a3a"/><circle cx="${f(r * 0.15)}" cy="${f(-r * 0.02)}" r="${f(r * 0.062)}" fill="#2a1a3a"/>` +
      `<circle cx="${f(-r * 0.13)}" cy="${f(-r * 0.04)}" r="${f(r * 0.02)}" fill="#fff"/>` +
      `<circle cx="${f(r * 0.17)}" cy="${f(-r * 0.04)}" r="${f(r * 0.02)}" fill="#fff"/>` +
      `<path d="M${f(-r * 0.12)} ${f(r * 0.13)} Q0 ${f(r * 0.25)} ${f(r * 0.12)} ${f(r * 0.13)}" fill="none" stroke="#2a1a3a" stroke-width="${f(Math.max(1.5, r * 0.055))}" stroke-linecap="round"/>` +
      `<circle cx="${f(-r * 0.29)}" cy="${f(r * 0.1)}" r="${f(r * 0.07)}" fill="#ff6b8a" opacity="0.45"/><circle cx="${f(r * 0.29)}" cy="${f(r * 0.1)}" r="${f(r * 0.07)}" fill="#ff6b8a" opacity="0.45"/>`
    : "";
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">` +
    arms +
    `<circle r="${f(r * 0.43)}" fill="${fill}"/>` +
    `<circle cx="${f(-r * 0.12)}" cy="${f(-r * 0.14)}" r="${f(r * 0.2)}" fill="${light}" opacity="0.35"/>` +
    dots +
    `<circle r="${f(r * 0.16)}" fill="${light}" opacity="0.45"/>` +
    f2 +
    `</g>`
  );
}

function seaweed(x: number, y: number, h: number, color: string, phase = 0, w = 7): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    pts.push([x + Math.sin(phase + t * 3.4) * h * 0.09, y - h * t]);
  }
  return (
    strokePath(smoothPath(pts), color, w) +
    strokePath(smoothPath(pts.map(([px, py]) => [px - w * 0.2, py] as Pt)), "#bff4d8", Math.max(1.5, w * 0.24), 'opacity="0.28"')
  );
}

function coralBranch(x: number, y: number, h: number, color: string, seed = 1, width = 11, highlight = "#ffe8e0"): string {
  const rand = rng(seed);
  let out = "";
  const lean = (rand() - 0.5) * h * 0.24;
  const pts: Pt[] = [
    [x, y],
    [x + lean * 0.25, y - h * 0.35],
    [x + lean * 0.75, y - h * 0.7],
    [x + lean, y - h],
  ];
  out += strokePath(smoothPath(pts), color, width);
  for (let i = 0; i < 5; i++) {
    const t = 0.24 + i * 0.15;
    const bx = x + lean * t * t * 0.85;
    const by = y - h * t;
    const side = i % 2 === 0 ? -1 : 1;
    const bl = h * (0.14 + rand() * 0.12);
    const ex = bx + side * bl * (0.85 + rand() * 0.35);
    const ey = by - bl * (0.95 + rand() * 0.35);
    out += strokePath(
      `M${f(bx)} ${f(by)} Q${f(bx + side * bl * 0.45)} ${f(by - bl * 0.35)} ${f(ex)} ${f(ey)}`,
      color,
      Math.max(5, width * (1 - t * 0.32)),
    );
    out += `<circle cx="${f(ex)}" cy="${f(ey)}" r="${f(Math.max(4.5, width * 0.64))}" fill="${color}"/>`;
    out += `<circle cx="${f(ex - 1.6)}" cy="${f(ey - 1.6)}" r="${f(Math.max(1.6, width * 0.24))}" fill="${highlight}" opacity="0.5"/>`;
  }
  out += `<circle cx="${f(x + lean)}" cy="${f(y - h)}" r="${f(Math.max(5, width * 0.72))}" fill="${color}"/>`;
  out += `<circle cx="${f(x + lean - 2)}" cy="${f(y - h - 2)}" r="${f(Math.max(1.8, width * 0.26))}" fill="${highlight}" opacity="0.5"/>`;
  out += strokePath(smoothPath(pts.map(([px, py]) => [px - width * 0.18, py] as Pt)), highlight, Math.max(1.6, width * 0.2), 'opacity="0.28"');
  return out;
}

function wateringCan(x: number, y: number, s: number, fill: string, accent = "#7fd6e0"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">` +
    `<path d="M-16 -12 L14 -12 L18 14 L-20 14 Z" fill="${fill}"/>` +
    `<path d="M-16 -12 L-10 -12 L-14 14 L-20 14 Z" fill="#ffffff" opacity="0.25"/>` +
    `<path d="M-14 -6 L-40 -22 L-44 -16 L-18 4 Z" fill="${fill}"/>` +
    `<ellipse cx="-43" cy="-18" rx="7" ry="9" fill="${accent}" transform="rotate(32 -43 -18)"/>` +
    `<circle cx="-45" cy="-20" r="1.4" fill="#1a3a4a" opacity="0.6"/><circle cx="-41" cy="-16" r="1.4" fill="#1a3a4a" opacity="0.6"/><circle cx="-47" cy="-15" r="1.4" fill="#1a3a4a" opacity="0.6"/>` +
    `<path d="M14 -8 C30 -8 30 10 16 10" fill="none" stroke="${fill}" stroke-width="5" stroke-linecap="round"/>` +
    `<rect x="-18" y="-16" width="34" height="6" rx="3" fill="${accent}"/>` +
    `</g>`
  );
}

function seahorse(x: number, y: number, s: number, body: string, belly: string, accent: string, eye = "#1c1a3a"): string {
  const bodyCurve = "M0 -32 C14 -32 20 -18 14 -6 C8 6 -4 12 -4 24 C-4 36 8 44 18 40 C28 36 28 22 18 20";
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">` +
    // dorsal crest
    `<path d="M2 -48 L8 -64 L12 -46 Z" fill="${accent}"/><path d="M10 -44 L20 -56 L20 -38 Z" fill="${accent}" opacity="0.85"/>` +
    // body + tail
    `<path d="${bodyCurve}" fill="none" stroke="${body}" stroke-width="19" stroke-linecap="round"/>` +
    // dorsal fin
    `<path d="M15 -16 C31 -20 35 -6 24 4 C20 -3 16 -8 12 -12 Z" fill="${accent}"/>` +
    `<path d="M24 -2 C29 4 26 12 19 14" fill="none" stroke="${accent}" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>` +
    // belly stripe
    `<path d="M-7 -27 C4 -25 8 -16 5 -8 C1 4 -10 10 -10 23 C-10 32 -2 38 7 37" fill="none" stroke="${belly}" stroke-width="6.5" stroke-linecap="round" opacity="0.92"/>` +
    // head
    `<circle cx="0" cy="-37" r="15" fill="${body}"/>` +
    // snout
    `<path d="M-8 -43 L-34 -35 L-32 -27 L-8 -28 Z" fill="${body}"/>` +
    `<ellipse cx="-35" cy="-31" rx="3.2" ry="4.6" fill="${belly}"/>` +
    `<circle cx="-4" cy="-40" r="3" fill="${eye}"/><circle cx="-3" cy="-41" r="1" fill="#fff"/>` +
    `<circle cx="-6" cy="-31" r="2.4" fill="${accent}" opacity="0.65"/>` +
    // crown / coronet
    `<path d="M-8 -50 L-4 -58 L2 -51 L8 -57 L12 -48 Z" fill="${accent}"/>` +
    `</g>`
  );
}

function jellyBalloon(x: number, y: number, r: number, fill: string, light: string, toX: number, toY: number): string {
  const cx = x;
  const cy = y;
  const sx = cx + r * 0.2;
  const sy = cy + r * 1.25;
  const str = `M${f(sx)} ${f(sy)} Q${f(sx - 20)} ${f((sy + toY) / 2)} ${f(toX)} ${f(toY)}`;
  let tents = "";
  for (let i = -2; i <= 2; i++) {
    const tx = cx + i * r * 0.34;
    const len = r * (0.85 + (i % 2 === 0 ? 0.25 : 0.05));
    tents += strokePath(
      `M${f(tx)} ${f(cy + r * 0.38)} C${f(tx - 8)} ${f(cy + r * 0.38 + len * 0.35)} ${f(tx + 10)} ${f(cy + r * 0.45 + len * 0.6)} ${f(tx + (i % 2 === 0 ? -5 : 6))} ${f(cy + r * 0.38 + len)}`,
      light,
      4.4,
      'opacity="0.82"',
    );
  }
  const dome = `M${f(-r)} 0 C${f(-r)} ${f(-r * 1.05)} ${f(-r * 0.55)} ${f(-r * 1.35)} 0 ${f(-r * 1.35)} C${f(r * 0.55)} ${f(-r * 1.35)} ${f(r)} ${f(-r * 1.05)} ${f(r)} 0 C${f(r * 0.62)} ${f(r * 0.3)} ${f(r * 0.2)} ${f(r * 0.36)} 0 ${f(r * 0.36)} C${f(-r * 0.2)} ${f(r * 0.36)} ${f(-r * 0.62)} ${f(r * 0.3)} ${f(-r)} 0 Z`;
  return (
    `<g>` +
    `<path d="${str}" fill="none" stroke="#fff3d8" stroke-width="2.4" opacity="0.8"/>` +
    tents +
    `<g transform="translate(${f(cx)} ${f(cy)})">` +
    `<path d="${dome}" fill="${fill}"/>` +
    `<path d="M${f(-r * 0.7)} ${f(-r * 0.35)} C${f(-r * 0.65)} ${f(-r * 0.9)} ${f(-r * 0.3)} ${f(-r * 1.1)} 0 ${f(-r * 1.12)} C${f(-r * 0.3)} ${f(-r * 0.86)} ${f(-r * 0.45)} ${f(-r * 0.5)} ${f(-r * 0.42)} ${f(-r * 0.2)} Z" fill="${light}" opacity="0.45"/>` +
    `<circle cx="${f(r * 0.28)}" cy="${f(-r * 0.55)}" r="${f(r * 0.14)}" fill="${light}" opacity="0.65"/>` +
    `<path d="${dome}" fill="none" stroke="${light}" stroke-width="3" opacity="0.6"/>` +
    `</g></g>`
  );
}

function snowflake(x: number, y: number, r: number, o = 0.75): string {
  let d = "";
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 * Math.PI) / 180;
    const ex = x + Math.cos(a) * r;
    const ey = y + Math.sin(a) * r;
    d += `M${f(x)} ${f(y)} L${f(ex)} ${f(ey)} `;
    const mx = x + Math.cos(a) * r * 0.6;
    const my = y + Math.sin(a) * r * 0.6;
    for (const da of [-0.7, 0.7]) {
      d += `M${f(mx)} ${f(my)} L${f(mx + Math.cos(a + da) * r * 0.32)} ${f(my + Math.sin(a + da) * r * 0.32)} `;
    }
  }
  return `<path d="${d}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(1.3, r * 0.14))}" stroke-linecap="round" opacity="${f(o)}"/>`;
}

function bookStack(x: number, y: number, w: number, colors: string[], s = 1, rot = 0): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})">`;
  colors.forEach((c, i) => {
    const yy = -i * (w * 0.2 + 3);
    const off = i % 2 === 0 ? 0 : w * 0.06;
    g += `<rect x="${f(-w / 2 + off)}" y="${f(yy - w * 0.18)}" width="${f(w * 0.92)}" height="${f(w * 0.19)}" rx="2.5" fill="${c}"/>`;
    g += `<rect x="${f(-w / 2 + off + 5)}" y="${f(yy - w * 0.18 + 3)}" width="${f(w * 0.15)}" height="${f(w * 0.19 - 6)}" fill="#fff6e0" opacity="0.85"/>`;
    g += `<path d="M${f(-w * 0.25 + off)} ${f(yy - w * 0.09)} L${f(w * 0.32 + off)} ${f(yy - w * 0.09)}" stroke="#ffffff" stroke-width="${f(w * 0.025)}" stroke-linecap="round" opacity="0.35"/>`;
  });
  return g + `</g>`;
}

function balloonShape(x: number, y: number, rx: number, ry: number, fill: string, hi: string, knot = true): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)})">` +
    `<ellipse rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"/>` +
    `<path d="M${f(-rx * 0.62)} ${f(-ry * 0.28)} C${f(-rx * 0.6)} ${f(-ry * 0.78)} ${f(-rx * 0.2)} ${f(-ry * 0.96)} ${f(rx * 0.02)} ${f(-ry * 0.96)} C${f(-rx * 0.25)} ${f(-ry * 0.66)} ${f(-rx * 0.36)} ${f(-ry * 0.34)} ${f(-rx * 0.34)} ${f(-ry * 0.12)} Z" fill="${hi}" opacity="0.45"/>` +
    `<ellipse cx="${f(rx * 0.3)}" cy="${f(-ry * 0.5)}" rx="${f(rx * 0.1)}" ry="${f(ry * 0.16)}" fill="${hi}" opacity="0.6" transform="rotate(28 ${f(rx * 0.3)} ${f(-ry * 0.5)})"/>` +
    (knot ? `<path d="M-5 ${f(ry)} L0 ${f(ry + 9)} L5 ${f(ry)} Z" fill="${fill}"/>` : "") +
    `</g>`
  );
}

function tinyPerson(x: number, y: number, s: number, coat: string, hat: string, skin = "#ffd8b8"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">` +
    `<ellipse cx="-7" cy="30" rx="6" ry="11" fill="#2a2a4a"/><ellipse cx="7" cy="30" rx="6" ry="11" fill="#2a2a4a"/>` +
    `<path d="M-15 8 C-17 -12 -10 -22 0 -22 C10 -22 17 -12 15 8 L12 28 L-12 28 Z" fill="${coat}"/>` +
    `<path d="M-12 2 L-22 12 M12 2 L22 8" stroke="${coat}" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="0" cy="-30" r="11" fill="${skin}"/>` +
    `<path d="M-12 -34 C-10 -46 10 -46 12 -34 Z" fill="${hat}"/>` +
    `<path d="M-12 -34 L-16 -30 L-12 -28 Z" fill="${hat}"/>` +
    `<path d="M-8 -19 C-2 -14 2 -14 8 -19" fill="none" stroke="${hat}" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="-4" cy="-30" r="1.4" fill="#2a2030"/><circle cx="4" cy="-30" r="1.4" fill="#2a2030"/>` +
    `</g>`
  );
}

/* ================================================================== */
/* 57 — The Submarine Garden                                           */
/* ================================================================== */

export function card57(s: Scene): void {
  const bg = s.lin([
    [0, "#127a92"],
    [0.24, "#0c5a7c"],
    [0.58, "#0a3a62"],
    [1, "#061c3c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(5701, 28, [0, 0, 600, 340], ["#bff4ff", "#ffe9a8", "#8fe6f0"], { rMax: 1.8, sparkle: 0.28, sparkleR: 5, oMin: 0.25, oMax: 0.7 }));
  s.add(lightShaft(s, [[60, 0], [200, 0], [470, 610], [210, 610]], "#8feaf2", 0.22, 18));
  s.add(lightShaft(s, [[300, 0], [410, 0], [600, 470], [450, 610]], "#7fdcf0", 0.16, 20));
  s.add(lightShaft(s, [[-30, 0], [40, 0], [250, 480], [60, 540]], "#9fe6d8", 0.14, 18));
  // distant reef silhouettes
  s.add(ridge([[0, 648], [80, 590], [170, 618], [270, 576], [380, 624], [490, 592], [600, 634]], "#0b3d60", 820, { opacity: 0.75 }));
  s.add(ridge([[0, 700], [120, 660], [250, 682], [380, 654], [520, 684], [600, 664]], "#092f52", 820, { opacity: 0.9 }));
  // far fish school
  s.add(fish(498, 236, 26, "#8fd8e8", "#5fb4cc", { opacity: 0.5, flip: -1 }), fish(538, 214, 22, "#8fd8e8", "#5fb4cc", { opacity: 0.45, flip: -1 }), fish(474, 204, 20, "#a8e0ec", "#5fb4cc", { opacity: 0.4, flip: -1 }), fish(548, 258, 18, "#8fd8e8", "#5fb4cc", { opacity: 0.4, flip: -1 }));

  // sandy seabed
  s.add(`<path d="M0 710 C110 686 220 710 330 696 C440 682 530 704 600 688 L600 800 L0 800 Z" fill="${s.lin([[0, "#ecd092"], [0.38, "#d2aa6e"], [1, "#87654b"]])}"/>`);
  s.add(`<path d="M0 742 C130 720 260 744 400 726 C480 716 550 730 600 720 L600 800 L0 800 Z" fill="${s.linAt([[0, "#c69a62"], [1, "#6f5244"]], 0, 720, 0, 800)}" opacity="0.85"/>`);
  s.add(strokePath("M20 760 C130 742 220 758 340 744 C440 732 520 744 590 736", "#f4dca8", 3.5, 'opacity="0.4"'));

  // coral garden — back layer
  s.add(seaweed(48, 716, 200, "#1f8a72", 0.4, 9), seaweed(86, 722, 150, "#2aa888", 1.9, 8), seaweed(566, 716, 190, "#1f8a72", 2.4, 9), seaweed(528, 726, 136, "#2aa888", 0.8, 8));
  s.add(coralBranch(482, 716, 270, "#ff8fa3", 571, 13), coralBranch(546, 716, 214, "#b98cff", 572, 11), coralBranch(420, 720, 190, "#ffb347", 573, 10), coralBranch(580, 730, 140, "#ff7a6a", 574, 9));
  s.add(coralBranch(74, 726, 150, "#ff9a7a", 575, 9), coralBranch(140, 728, 112, "#b98cff", 576, 8), coralBranch(370, 738, 96, "#ffd166", 577, 8));

  // garden flowers growing from coral
  const flowers: Array<[number, number, number, string, string, string]> = [
    [436, 486, 23, "#ffd6a8", "#ffb347", "#ff8fa3"],
    [506, 442, 24, "#fff0f5", "#ffd166", "#ffb0c4"],
    [558, 500, 20, "#ffe4c4", "#ff9a5a", "#c9a0ff"],
    [482, 546, 19, "#ffd0e0", "#ffe08a", "#ff8fa3"],
    [394, 548, 18, "#fff3cf", "#ffd166", "#ffb347"],
    [538, 578, 17, "#e8dcff", "#ffd166", "#b98cff"],
    [456, 592, 16, "#ffd6c8", "#ffb347", "#ff9a7a"],
  ];
  for (const [fx, fy, fr, petal, center, stem] of flowers) {
    s.add(strokePath(`M${f(fx + 14)} ${f(fy + 30)} Q${f(fx + 10)} ${f(fy + 18)} ${f(fx)} ${f(fy + 6)}`, stem, 4.5));
    s.add(leaf(fx + 10, fy + 22, 18, 150, "#2fae8a", "#bff4d8"), leaf(fx + 12, fy + 26, 17, 25, "#2fae8a", "#bff4d8"));
    s.add(flowerHead(fx, fy, fr, petal, center, 7, fx * 0.3));
    s.add(s.halo(fx, fy, fr * 1.9, center, 0.22, 0.4));
  }
  // left small blossoms
  s.add(flowerHead(92, 632, 15, "#ffd6e0", "#ffd166", 6, 14), strokePath("M92 646 Q88 672 96 700", "#39a88a", 4));
  s.add(flowerHead(148, 658, 13, "#fff0c8", "#ffb347", 6, 0), strokePath("M148 670 Q152 692 144 712", "#39a88a", 3.5));

  // light beam from submarine
  const beam = s.linAt([[0, "#fff0a8", 0.42], [0.55, "#ffe08a", 0.18], [1, "#ffe08a", 0]], 348, 360, 600, 430);
  s.add(`<path d="M346 350 L600 292 L600 500 L346 386 Z" fill="${beam}" filter="${s.blur(9)}"/>`);

  // little fish gardeners
  s.add(coralBranch(302, 722, 156, "#ff9a7a", 578, 9));
  s.add(strokePath("M306 580 Q300 554 288 536", "#ff9a7a", 4.5), leaf(296, 560, 18, 155, "#2fae8a", "#bff4d8"), leaf(300, 566, 17, 20, "#2fae8a", "#bff4d8"));
  s.add(flowerHead(288, 522, 19, "#fff0c8", "#ffd166", 7, 10), s.halo(288, 522, 40, "#ffd166", 0.22, 0.4));
  s.add(s.halo(378, 456, 62, "#ffd166", 0.25, 0.4));
  s.add(fish(394, 452, 64, "#ffb347", "#ff7a5c", { belly: "#ffe6b8", eye: "#2a2040", flip: -1, rot: -5, stripe: "#ffe08a" }));
  s.add(wateringCan(334, 464, 0.95, "#8fe0e8", "#ffffff"));
  s.add(`<g opacity="0.88">${dot(292, 486, 2.6, "#bff4ff", 0.9)}${dot(284, 497, 2.2, "#bff4ff", 0.85)}${dot(296, 500, 2.2, "#bff4ff", 0.8)}${dot(278, 510, 2, "#bff4ff", 0.78)}${dot(289, 512, 2.4, "#bff4ff", 0.82)}</g>`);
  s.add(fish(160, 592, 48, "#c99cff", "#8f6ae0", { belly: "#f0e2ff", eye: "#241a40", flip: 1, rot: 5, stripe: "#e2ccff" }));

  // SUBMARINE
  const subG = s.linAt([[0, "#ffe98a"], [0.42, "#ffd04e"], [0.78, "#f2a83a"], [1, "#c97c2a"]], 120, 300, 310, 440);
  const subD = s.linAt([[0, "#e8a23a"], [1, "#a85e24"]], 120, 350, 320, 450);
  const brass = s.linAt([[0, "#ffe9a8"], [0.5, "#e0a64a"], [1, "#9a6428"]], 0, 0, 0, 1);
  s.add(s.halo(240, 366, 205, "#ffd166", 0.3, 0.42));
  s.add(
    `<g transform="translate(228 356) rotate(-7)">` +
      // shadow / under hull fin
      `<path d="M-88 44 L-40 76 L24 74 L58 44 Z" fill="${subD}" opacity="0.9"/>` +
      `<rect x="-62" y="60" width="94" height="9" rx="4.5" fill="#8a4e22"/>` +
      // propeller
      `<g transform="translate(-136 2)">` +
      `<path d="M0 -6 C-22 -34 -38 -22 -20 -2 C-12 4 -6 4 0 2 Z" fill="${brass}"/>` +
      `<path d="M0 6 C-22 34 -38 22 -20 2 C-12 -4 -6 -4 0 -2 Z" fill="${brass}"/>` +
      `<ellipse cx="0" cy="0" rx="10" ry="7" fill="#8a5a2a"/><circle cx="2" cy="0" r="3.5" fill="#ffe9a8"/>` +
      `</g>` +
      `<path d="M-112 -26 C-120 -26 -126 -18 -126 -10" fill="none" stroke="#bff4ff" stroke-width="3" stroke-linecap="round" opacity="0.45"/>` +
      `<path d="M-114 22 C-122 22 -128 16 -130 8" fill="none" stroke="#bff4ff" stroke-width="3" stroke-linecap="round" opacity="0.4"/>` +
      // tail fin top
      `<path d="M-96 -44 C-112 -80 -86 -96 -60 -54 Z" fill="${subG}"/>` +
      `<path d="M-96 -44 C-106 -68 -94 -82 -78 -62 Z" fill="#fff3b8" opacity="0.35"/>` +
      // hull
      `<path d="M-126 0 C-126 -46 -88 -60 -16 -60 L76 -60 C112 -60 132 -34 132 0 C132 34 112 60 76 60 L-16 60 C-88 60 -126 46 -126 0 Z" fill="${subG}"/>` +
      `<path d="M-126 6 C-118 40 -82 60 -16 60 L76 60 C108 60 128 40 132 10 C110 34 76 44 12 44 L-58 44 C-94 44 -116 30 -126 6 Z" fill="${subD}" opacity="0.55"/>` +
      `<path d="M-112 -38 C-98 -52 -66 -56 -28 -56" fill="none" stroke="#fff8d0" stroke-width="7" stroke-linecap="round" opacity="0.6"/>` +
      // racing stripe
      `<path d="M-122 18 C-60 30 60 30 126 14 L130 24 C64 42 -62 42 -120 28 Z" fill="#2a8a9a" opacity="0.8"/>` +
      `<path d="M-118 24 C-60 36 62 36 126 20" fill="none" stroke="#bff4ff" stroke-width="2.5" opacity="0.6"/>` +
      // rivets
      `<circle cx="-100" cy="-8" r="3" fill="#b8742a"/><circle cx="-80" cy="-34" r="3" fill="#b8742a"/><circle cx="-30" cy="-42" r="3" fill="#b8742a"/><circle cx="28" cy="-42" r="3" fill="#b8742a"/><circle cx="-88" cy="30" r="3" fill="#b8742a"/><circle cx="-24" cy="38" r="3" fill="#b8742a"/><circle cx="42" cy="38" r="3" fill="#b8742a"/>` +
      // conning tower
      `<path d="M-34 -58 C-36 -76 -30 -100 8 -100 C42 -100 58 -80 56 -58 Z" fill="${subG}"/>` +
      `<path d="M-30 -76 C-20 -92 22 -96 48 -78 C28 -84 -8 -82 -30 -76 Z" fill="#fff8d0" opacity="0.45"/>` +
      `<rect x="-16" y="-108" width="44" height="14" rx="7" fill="${brass}"/><rect x="-8" y="-104" width="28" height="5" rx="2.5" fill="#fff3c4" opacity="0.7"/>` +
      // periscope
      `<path d="M18 -104 L18 -146 L38 -146 L38 -136 L29 -136 L29 -104 Z" fill="${brass}"/>` +
      `<circle cx="36" cy="-141" r="6" fill="#bff4ff"/><circle cx="34.5" cy="-143" r="2" fill="#fff"/>` +
      // antenna
      `<path d="M-20 -100 L-26 -152" stroke="#b8742a" stroke-width="4" stroke-linecap="round"/><circle cx="-27" cy="-156" r="6" fill="#ff7a6a" filter="${s.glow(4, 2)}"/>` +
      // portholes
      `<g>` +
      [[-58, 2, 19], [-6, 2, 20]].map(([px, py, pr]) =>
        `<circle cx="${f(px)}" cy="${f(py)}" r="${f(pr + 6)}" fill="${brass}"/>` +
        `<circle cx="${f(px)}" cy="${f(py)}" r="${f(pr)}" fill="#0e4a68"/>` +
        `<circle cx="${f(px)}" cy="${f(py)}" r="${f(pr)}" fill="${s.radAt([[0, "#c8f8ff"], [0.6, "#6fd6e8"], [1, "#2a8aa8"]], px - 5, py - 5, pr * 1.4)}"/>` +
        `<path d="M${f(px - pr * 0.45)} ${f(py - pr * 0.25)} C${f(px - pr * 0.45)} ${f(py - pr * 0.5)} ${f(px - pr * 0.2)} ${f(py - pr * 0.6)} ${f(px)} ${f(py - pr * 0.62)}" fill="none" stroke="#ffffff" stroke-width="${f(pr * 0.2)}" stroke-linecap="round" opacity="0.65"/>` +
        (px === -6 ? `<path d="M-14 10 Q-6 2 2 8 Q-2 14 -6 18 Z" fill="#ff8a5a"/>` : `<path d="M-64 12 C-62 4 -56 2 -50 6 C-52 12 -58 14 -64 12 Z" fill="#8fd06a"/>`)
      ).join("") +
      `</g>` +
      // nose cockpit window
      `<circle cx="86" cy="-2" r="32" fill="${brass}"/>` +
      `<circle cx="86" cy="-2" r="24" fill="${s.radAt([[0, "#e8ffff"], [0.55, "#8fe6f0"], [1, "#2a86a8"]], 80, -10, 34)}"/>` +
      `<path d="M70 -12 C76 -20 88 -22 96 -16" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
      `<circle cx="82" cy="2" r="5" fill="#ffb347"/><circle cx="82" cy="2" r="2.2" fill="#2a2030"/><path d="M94 4 Q100 8 92 14 Q88 10 90 6 Z" fill="#ff8a5a"/>` +
      // headlight
      `<circle cx="128" cy="22" r="14" fill="${brass}"/><circle cx="131" cy="22" r="9" fill="#fff8c8" filter="${s.glow(5, 2)}"/>` +
      // rudder detail & bolts
      `<circle cx="52" cy="-44" r="4" fill="#8a4e22"/><circle cx="-40" cy="42" r="4" fill="#8a4e22"/>` +
      `</g>`,
  );
  // bubbles from propeller and periscope
  s.add(bubble(58, 332, 15, "#bff4ff", 0.65), bubble(34, 286, 10, "#bff4ff", 0.55), bubble(74, 268, 7, "#bff4ff", 0.5), bubble(90, 356, 8, "#bff4ff", 0.5), bubble(44, 240, 5, "#bff4ff", 0.45));
  s.add(bubble(300, 386, 9, "#ffe9a8", 0.6), bubble(322, 356, 6, "#ffe9a8", 0.5), bubble(286, 344, 5, "#bff4ff", 0.5));
  s.add(bubble(470, 310, 8, "#bff4ff", 0.5), bubble(505, 270, 5, "#bff4ff", 0.45), bubble(430, 250, 6, "#ffe9a8", 0.5), bubble(555, 320, 7, "#bff4ff", 0.45));

  // foreground sand life
  s.add(starfish(268, 758, 24, "#ff9a7a", "#ffd6a8", -12, "#a84a52", true));
  s.add(`<path d="M310 772 C322 760 346 762 352 774 C338 780 320 780 310 772 Z" fill="#ffe6d0"/><path d="M324 770 L330 764 M334 770 L338 762 M342 772 L344 766" stroke="#e8a08a" stroke-width="2" stroke-linecap="round"/>`);
  s.add(`<path d="M424 760 C438 744 464 748 470 762 C454 770 436 768 424 760 Z" fill="#ffd0b8"/><path d="M436 756 L448 754 M442 760 L454 758 M452 762 L462 760" stroke="#e89880" stroke-width="2" stroke-linecap="round"/>`);
  s.add(seaweed(14, 800, 208, "#1c7a68", 1.2, 11), seaweed(40, 800, 150, "#28a080", 2.8, 9), seaweed(584, 800, 190, "#1c7a68", 0.2, 11), seaweed(558, 800, 130, "#28a080", 2.2, 9));
  // foreground tiny fish
  s.add(fish(94, 724, 38, "#ffd166", "#ff8a5c", { flip: 1, belly: "#fff0c8", rot: -8 }));
  s.add(sparkle(360, 300, 8, "#fff6dc", 0.9), sparkle(540, 420, 7, "#ffe9a8", 0.85), sparkle(120, 470, 6, "#bff4ff", 0.8), sparkle(404, 690, 7, "#fff", 0.8), sparkle(176, 540, 5, "#ffe9a8", 0.8));
  s.vignette(0.36, "#03102a");
}

/* ================================================================== */
/* 58 — The Giant's Boots                                              */
/* ================================================================== */

export function card58(s: Scene): void {
  const sky = s.lin([
    [0, "#11183f"],
    [0.32, "#263468"],
    [0.62, "#5f5f96"],
    [0.82, "#c48a94"],
    [1, "#f4b08a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(5801, 46, [0, 0, 600, 380], ["#fff7d6", "#ffe9a8", "#d8e4ff"], { rMax: 1.9, sparkle: 0.22, sparkleR: 6 }));
  s.add(s.halo(446, 112, 130, "#ffe9b8", 0.5, 0.35));
  s.add(`<circle cx="446" cy="112" r="42" fill="#fff3cf" filter="${s.glow(8, 2)}"/>`);
  s.add(`<circle cx="432" cy="100" r="9" fill="#f4dca8" opacity="0.55"/><circle cx="458" cy="124" r="12" fill="#f4dca8" opacity="0.45"/><circle cx="448" cy="92" r="5" fill="#f4dca8" opacity="0.4"/>`);
  s.add(cloud(128, 168, 190, "#4a4f8a", 0.55), cloud(512, 214, 170, "#5a5590", 0.5), cloud(300, 96, 140, "#3f4782", 0.4));
  // distant snowy hills
  s.add(ridge([[0, 566], [90, 520], [190, 548], [300, 506], [420, 544], [520, 512], [600, 540]], "#4a5a8e", 820, { opacity: 0.85 }));
  s.add(ridge([[0, 604], [130, 580], [270, 598], [410, 574], [560, 592], [600, 586]], "#6a7cac", 820, { opacity: 0.75 }));
  // pines flanking the village
  s.add(pine(34, 668, 150, "#1c3152", 0.95, "#dfeaff"), pine(76, 682, 112, "#19304a", 0.95, "#d8e6ff"), pine(572, 664, 160, "#1c3152", 0.95, "#dfeaff"), pine(526, 690, 108, "#19304a", 0.95, "#d8e6ff"));
  s.add(pine(146, 614, 88, "#223a5e", 0.9, "#e6f0ff"), pine(460, 606, 82, "#223a5e", 0.9, "#e6f0ff"));
  // snow ground
  s.add(`<path d="M0 640 C100 616 200 648 310 630 C430 610 520 644 600 624 L600 800 L0 800 Z" fill="${s.lin([[0, "#dfeaff"], [0.45, "#a8c0e8"], [1, "#5c74aa"]])}"/>`);
  s.add(`<path d="M0 712 C120 684 240 716 360 696 C460 680 540 700 600 688 L600 800 L0 800 Z" fill="${s.linAt([[0, "#c6daf6"], [1, "#6a84b8"]], 0, 680, 0, 800)}"/>`);
  s.add(strokePath("M0 668 C90 644 160 664 250 652", "#ffffff", 4, 'opacity="0.5"'));

  // warm glow behind village
  s.add(s.halo(300, 480, 270, "#ffb86b", 0.35, 0.42));

  const leather = s.linAt([[0, "#c8773f"], [0.35, "#a8562c"], [0.75, "#7a3a20"], [1, "#4e2216"]], 80, 280, 260, 690);
  const leatherLight = s.linAt([[0, "#e09a5a"], [1, "#a85a2c"]], 0, 0, 0, 1);
  const leatherDark = "#3e1b13";
  const sole = "#2c1410";
  const glowWin = s.lin([[0, "#fff3b8"], [0.55, "#ffd166"], [1, "#f08a3a"]]);

  const bootD = "M0 0 L118 0 L118 294 C118 314 134 326 158 326 L240 326 C268 326 286 346 286 368 C286 386 272 398 252 398 L28 398 C10 398 0 386 0 366 Z";

  function boot(transform: string, windows: Array<[number, number, number, number]>, mirrored: boolean, doorX: number): string {
    let g = `<g transform="${transform}">`;
    // heel
    g += `<rect x="8" y="394" width="52" height="18" rx="4" fill="${sole}"/><rect x="142" y="398" width="38" height="10" rx="4" fill="${sole}"/>`;
    // boot body
    g += `<path d="${bootD}" fill="${leather}"/>`;
    // shading along sole and toe
    g += `<path d="M0 352 C0 382 12 398 30 398 L252 398 C270 398 286 386 286 368 C286 378 268 386 246 386 L34 386 C16 386 4 374 0 352 Z" fill="${leatherDark}" opacity="0.55"/>`;
    g += `<path d="M8 0 L26 0 L26 306 C26 334 44 344 66 346 L42 344 C20 338 8 322 8 300 Z" fill="#ffffff" opacity="0.14"/>`;
    // cuff
    g += `<rect x="-10" y="-20" width="138" height="28" rx="10" fill="${leatherLight}"/>`;
    g += `<path d="M-8 -18 C20 -26 84 -26 126 -18 L126 -10 C84 -18 20 -18 -8 -10 Z" fill="#fff6e6" opacity="0.9"/>`;
    g += `<path d="M-10 6 L128 6" stroke="${leatherDark}" stroke-width="3" opacity="0.35"/>`;
    // pull tab
    g += `<path d="M${mirrored ? 118 : 0} -8 C${mirrored ? 142 : -24} -14 ${mirrored ? 146 : -28} 6 ${mirrored ? 122 : -4} 10" fill="none" stroke="${leatherLight}" stroke-width="8" stroke-linecap="round"/>`;
    // sole stitching
    g += `<path d="M18 378 L248 378" fill="none" stroke="#f2d09a" stroke-width="2.4" stroke-dasharray="7 7" opacity="0.55"/>`;
    g += `<path d="M8 336 C56 348 150 348 226 346" fill="none" stroke="${leatherDark}" stroke-width="3" opacity="0.35"/>`;
    // seams
    g += `<path d="M118 10 L118 290" stroke="${leatherDark}" stroke-width="3" opacity="0.28"/>`;
    g += `<path d="M24 40 C54 44 84 44 110 40" fill="none" stroke="#f2c08a" stroke-width="2" stroke-dasharray="5 6" opacity="0.4"/>`;
    // snow on toe cap
    g += `<path d="M190 322 C222 322 262 336 276 358 C258 350 236 348 214 350 C200 342 190 334 190 322 Z" fill="#f4fbff" opacity="0.94"/>`;
    g += `<path d="M188 322 C222 322 258 334 280 356" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`;
    // windows
    for (const [wx, wy, ww, wh] of windows) {
      g += s.halo(wx + ww / 2, wy + wh / 2, ww * 1.7, "#ffcf6b", 0.45, 0.4).replace("<circle", `<circle`);
      g += `<rect x="${f(wx - 5)}" y="${f(wy - 5)}" width="${f(ww + 10)}" height="${f(wh + 10)}" rx="5" fill="${leatherDark}"/>`;
      g += `<rect x="${f(wx)}" y="${f(wy)}" width="${f(ww)}" height="${f(wh)}" rx="3" fill="${glowWin}"/>`;
      g += `<path d="M${f(wx + ww / 2)} ${f(wy)} L${f(wx + ww / 2)} ${f(wy + wh)} M${f(wx)} ${f(wy + wh / 2)} L${f(wx + ww)} ${f(wy + wh / 2)}" stroke="${leatherDark}" stroke-width="2.6" opacity="0.75"/>`;
      g += `<path d="M${f(wx + ww * 0.16)} ${f(wy + wh * 0.76)} L${f(wx + ww * 0.16)} ${f(wy + wh * 0.2)}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`;
      g += `<rect x="${f(wx - 8)}" y="${f(wy + wh + 3)}" width="${f(ww + 16)}" height="5" rx="2.5" fill="${leatherLight}"/>`;
    }
    // round toe porthole
    g += s.halo(214, 350, 50, "#ffd166", 0.42, 0.4);
    g += `<circle cx="214" cy="350" r="22" fill="${leatherDark}"/><circle cx="214" cy="350" r="16" fill="${glowWin}"/>`;
    g += `<path d="M214 334 L214 366 M198 350 L230 350" stroke="${leatherDark}" stroke-width="3"/>`;
    // door
    g += `<path d="M${doorX} 398 L${doorX} 320 C${doorX} 300 ${doorX + 18} 292 ${doorX + 22} 292 C${doorX + 26} 292 ${doorX + 44} 300 ${doorX + 44} 320 L${doorX + 44} 398 Z" fill="${leatherDark}"/>`;
    g += `<path d="M${doorX + 5} 398 L${doorX + 5} 322 C${doorX + 5} 306 ${doorX + 16} 299 ${doorX + 22} 299 C${doorX + 28} 299 ${doorX + 39} 306 ${doorX + 39} 322 L${doorX + 39} 398 Z" fill="${glowWin}"/>`;
    g += `<path d="M${doorX + 22} 299 L${doorX + 22} 398 M${doorX + 5} 350 L${doorX + 39} 350" stroke="${leatherDark}" stroke-width="3"/>`;
    g += `<circle cx="${doorX + 33}" cy="366" r="3" fill="#ffe9a8"/>`;
    g += `<path d="M${doorX - 6} 398 L${doorX + 50} 398 L${doorX + 54} 406 L${doorX - 10} 406 Z" fill="#e8d8c0"/><path d="M${doorX - 4} 401 L${doorX + 52} 401" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`;
    // little awning above door
    g += `<path d="M${doorX - 12} 296 L${doorX + 56} 296 L${doorX + 48} 284 L${doorX - 4} 284 Z" fill="#f4e0c0"/><path d="M${doorX - 8} 290 L${doorX + 52} 290" stroke="#d86a5a" stroke-width="4" stroke-dasharray="8 8"/>`;
    // flower box under a window
    g += `<rect x="22" y="${windows[1][1] + windows[1][3] + 8}" width="58" height="9" rx="3" fill="#5a2e1c"/><circle cx="32" cy="${windows[1][1] + windows[1][3] + 6}" r="5" fill="#ff8fa3"/><circle cx="46" cy="${windows[1][1] + windows[1][3] + 4}" r="5.5" fill="#ffd166"/><circle cx="60" cy="${windows[1][1] + windows[1][3] + 6}" r="5" fill="#ff8fa3"/><circle cx="72" cy="${windows[1][1] + windows[1][3] + 6}" r="4" fill="#8fd06a"/>`;
    g += `</g>`;
    return g;
  }

  // chimneys behind
  s.add(`<g transform="translate(38 286) scale(0.88)">` +
    `<rect x="78" y="-96" width="28" height="92" rx="3" fill="${s.linAt([[0, "#a85a3a"], [1, "#5a2e20"]], 0, -100, 0, 0)}"/>` +
    `<path d="M74 -98 L110 -98 L104 -108 L80 -108 Z" fill="#e8f2ff"/><rect x="76" y="-78" width="32" height="8" fill="#c9744a" opacity="0.8"/>` +
    `<path d="M88 -84 L84 -74 M96 -62 L92 -52 M88 -42 L92 -32" stroke="#4a241a" stroke-width="2.5" opacity="0.5"/>` +
    `</g>`);
  s.add(`<g transform="translate(562 268) scale(-0.9 0.9)">` +
    `<rect x="70" y="-88" width="30" height="86" rx="3" fill="${s.linAt([[0, "#a85a3a"], [1, "#5a2e20"]], 0, -90, 0, 0)}"/>` +
    `<path d="M66 -90 L104 -90 L98 -100 L72 -100 Z" fill="#e8f2ff"/><rect x="68" y="-70" width="34" height="8" fill="#c9744a" opacity="0.8"/>` +
    `<path d="M82 -76 L86 -66 M92 -56 L88 -46 M82 -36 L86 -26" stroke="#4a241a" stroke-width="2.5" opacity="0.5"/>` +
    `</g>`);

  // left boot (toe pointing right)
  s.add(
    boot(
      "translate(34 294) scale(0.88)",
      [
        [18, 46, 24, 30],
        [66, 46, 24, 30],
        [18, 132, 24, 30],
        [66, 132, 24, 30],
        [42, 216, 26, 32],
        [148, 292, 26, 30],
      ],
      false,
      36,
    ),
  );
  // right boot (mirrored, toe pointing left)
  s.add(
    boot(
      "translate(566 276) scale(-0.9 0.9)",
      [
        [18, 40, 24, 30],
        [66, 40, 24, 30],
        [18, 126, 24, 30],
        [66, 126, 24, 30],
        [42, 210, 26, 32],
        [150, 286, 26, 30],
      ],
      true,
      36,
    ),
  );

  // chimneys' smoke (drawn after boots so it rises in front)
  const smoke: Array<[number, number, number, number]> = [
    [110, 208, 14, 0.62],
    [98, 180, 18, 0.52],
    [118, 148, 22, 0.42],
    [100, 110, 26, 0.32],
    [128, 148, 16, 0.4],
    [482, 194, 14, 0.6],
    [496, 166, 18, 0.5],
    [478, 132, 23, 0.4],
    [504, 102, 26, 0.3],
    [458, 128, 15, 0.38],
  ];
  for (const [sx, sy, sr, so] of smoke) {
    s.add(`<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#e8e4f4" opacity="${so}"/>`);
  }

  // bunting strung between the boots
  s.add(strokePath("M198 372 C250 408 342 406 404 364", "#f4d8a8", 2.6, 'opacity="0.85"'));
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8;
    const x = 198 + (404 - 198) * t;
    const y = 372 + Math.sin(t * Math.PI) * 31;
    const col = ["#ff8fa3", "#ffd166", "#8fe0d0", "#c9a0ff"][i % 4];
    s.add(`<path d="M${f(x - 9)} ${f(y)} L${f(x + 9)} ${f(y)} L${f(x)} ${f(y + 18)} Z" fill="${col}"/>`);
  }

  // lamp posts + tiny villagers
  for (const [lx, ly] of [[258, 658], [344, 652]] as const) {
    s.add(s.halo(lx, ly - 54, 38, "#ffe08a", 0.5, 0.4));
    s.add(`<rect x="${lx - 2.5}" y="${ly - 52}" width="5" height="56" rx="2" fill="#2a2038"/><path d="M${lx - 9} ${ly - 50} L${lx + 9} ${ly - 50} L${lx + 7} ${ly - 68} L${lx - 7} ${ly - 68} Z" fill="#ffd166"/><path d="M${lx - 7} ${ly - 68} L${lx} ${ly - 76} L${lx + 7} ${ly - 68} Z" fill="#2a2038"/>`);
  }
  s.add(tinyPerson(292, 676, 0.62, "#e2554a", "#fff3d8"), tinyPerson(320, 682, 0.56, "#3f9a9a", "#ffd166"));
  s.add(tinyPerson(226, 690, 0.5, "#c98bff", "#ffe9a8"), tinyPerson(398, 686, 0.54, "#ff8a5c", "#fff3d8"));
  s.add(tinyPerson(52, 706, 0.62, "#ffd166", "#e2554a"), tinyPerson(548, 700, 0.56, "#8fd06a", "#ffe9a8"));

  // snow drifts in front of the boots
  s.add(`<path d="M0 756 C70 738 130 758 200 750 C250 744 270 726 300 740 C350 760 420 748 480 756 C530 762 570 748 600 754 L600 800 L0 800 Z" fill="${s.linAt([[0, "#eef6ff"], [0.6, "#c2d8f4"], [1, "#8ca8d4"]], 0, 735, 0, 800)}"/>`);
  s.add(`<path d="M0 788 C90 770 180 792 280 780 C380 768 470 788 600 774 L600 800 L0 800 Z" fill="#7a96c6" opacity="0.8"/>`);

  // snowflakes and sparkles
  s.add(scatter(5811, 54, [0, 20, 600, 740], ["#ffffff", "#e8f2ff", "#d8e8ff"], 1.4, 4.2, 0.45, 0.95));
  s.add(snowflake(92, 118, 12, 0.8), snowflake(530, 356, 10, 0.75), snowflake(206, 214, 8, 0.65), snowflake(352, 92, 9, 0.7), snowflake(552, 470, 7, 0.65), snowflake(66, 420, 7, 0.6));
  s.add(sparkle(360, 250, 8, "#fff6dc", 0.9), sparkle(150, 360, 7, "#ffe9a8", 0.85), sparkle(486, 374, 7, "#fff", 0.85), sparkle(272, 128, 6, "#ffe9a8", 0.8), sparkle(414, 610, 7, "#fff6dc", 0.85));
  s.vignette(0.38, "#050818");
}

/* ================================================================== */
/* 59 — The Starfish Circus                                            */
/* ================================================================== */

export function card59(s: Scene): void {
  const bg = s.lin([
    [0, "#191442"],
    [0.34, "#252866"],
    [0.68, "#1b3e6e"],
    [1, "#0f2c52"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(5901, 34, [0, 0, 600, 340], ["#fff3d8", "#ffb8d8", "#9fe8f0"], { rMax: 1.9, sparkle: 0.3, sparkleR: 6, oMin: 0.3, oMax: 0.85 }));
  s.add(lightShaft(s, [[30, 0], [120, 0], [360, 640], [220, 640]], "#ffd166", 0.2, 18));
  s.add(lightShaft(s, [[480, 0], [570, 0], [390, 640], [480, 640]], "#ff8fb8", 0.2, 18));
  // distant underwater coral silhouettes
  s.add(ridge([[0, 620], [80, 560], [160, 600], [260, 556], [370, 610], [470, 566], [600, 606]], "#12274e", 820, { opacity: 0.85 }));
  // bubbles
  s.add(bubble(64, 120, 12, "#bff4ff", 0.5), bubble(112, 78, 7, "#bff4ff", 0.45), bubble(540, 108, 10, "#ffe9a8", 0.5), bubble(566, 168, 6, "#bff4ff", 0.45), bubble(34, 300, 9, "#bff4ff", 0.4), bubble(586, 340, 8, "#ffe9a8", 0.45), bubble(108, 372, 6, "#bff4ff", 0.45));

  // circus tent canopy
  const canopyD = "M300 86 C232 128 152 186 78 280 C152 304 222 316 300 318 C378 316 448 304 522 280 C448 186 368 128 300 86 Z";
  const canopyClip = s.clipRaw(`<path d="${canopyD}"/>`);
  s.add(s.halo(300, 250, 250, "#ff8fa3", 0.22, 0.45));
  s.add(`<g clip-path="${canopyClip}">`);
  s.add(`<rect x="60" y="70" width="490" height="270" fill="#fff0e0"/>`);
  for (let i = 0; i < 8; i++) {
    if (i % 2 === 0) {
      const xa = 300 - 230 + i * 57.5;
      const xb = xa + 57.5;
      const ya = 288 + 18 * Math.sin(((i + 0.5) / 8) * Math.PI);
      const yb = 288 + 18 * Math.sin(((i + 1.5) / 8) * Math.PI);
      s.add(`<path d="M300 80 L${f(xa)} ${f(ya)} L${f(xb)} ${f(yb)} Z" fill="${i % 4 === 0 ? "#ff6f8e" : "#e84a7a"}"/>`);
    }
  }
  s.add(`<path d="M300 86 C250 140 210 210 190 318 L120 300 C160 220 226 146 300 86 Z" fill="#ffd166" opacity="0.22"/>`);
  s.add(`<path d="M78 280 C152 304 222 316 300 318 C378 316 448 304 522 280" fill="none" stroke="#ffe9c8" stroke-width="9" opacity="0.65"/>`);
  s.add(`</g>`);
  // scalloped valance
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 78 + 444 * t;
    const y = 276 + 38 * Math.sin(t * Math.PI);
    const col = i % 2 === 0 ? "#ffe9c8" : "#ffd166";
    s.add(`<path d="M${f(x - 29)} ${f(y - 4)} Q${f(x)} ${f(y + 34)} ${f(x + 29)} ${f(y - 4)} Z" fill="${col}"/>`);
    s.add(`<circle cx="${f(x)}" cy="${f(y + 20)}" r="6" fill="${i % 2 === 0 ? "#ff8fa3" : "#3fb0c8"}"/>`);
  }
  // peak flag and star finial
  s.add(`<path d="M300 86 L300 40" stroke="#ffe9c8" stroke-width="5" stroke-linecap="round"/>`);
  s.add(`<path d="M302 42 C328 38 342 50 366 46 C350 58 332 64 302 58 Z" fill="#ffd166"/>`);
  s.add(s.halo(300, 88, 40, "#ffd166", 0.45, 0.4), star5(300, 88, 17, "#ffd166", 1, -90));
  // tent poles
  for (const px of [104, 496]) {
    s.add(`<rect x="${px - 6}" y="296" width="12" height="376" fill="${s.linAt([[0, "#ffe9c8"], [1, "#d8a87a"]], px - 6, 0, px + 6, 0)}"/>`);
    s.add(`<path d="M${px} 320 L${px} 670" stroke="#e2556a" stroke-width="12" stroke-dasharray="22 24" opacity="0.85"/>`);
    s.add(`<circle cx="${px}" cy="298" r="10" fill="#ffd166"/>`);
  }
  // side curtains
  s.add(`<path d="M104 310 C130 360 166 470 150 662 L116 662 C124 500 112 380 104 310 Z" fill="#e84a7a" opacity="0.9"/>`);
  s.add(`<path d="M496 310 C470 360 434 470 450 662 L484 662 C476 500 488 380 496 310 Z" fill="#e84a7a" opacity="0.9"/>`);
  s.add(`<path d="M104 310 C126 370 150 450 148 560" fill="none" stroke="#ffb0c4" stroke-width="4" opacity="0.6"/><path d="M496 310 C474 370 450 450 452 560" fill="none" stroke="#ffb0c4" stroke-width="4" opacity="0.6"/>`);

  // sandy ring floor
  s.add(`<ellipse cx="300" cy="682" rx="252" ry="72" fill="${s.linAt([[0, "#f6dca4"], [0.6, "#e2b878"], [1, "#b8864e"]], 0, 610, 0, 754)}"/>`);
  s.add(`<ellipse cx="300" cy="682" rx="238" ry="63" fill="none" stroke="#e2556a" stroke-width="9" opacity="0.8"/>`);
  s.add(`<ellipse cx="300" cy="682" rx="220" ry="54" fill="none" stroke="#fff3d8" stroke-width="5" stroke-dasharray="20 14" opacity="0.85"/>`);
  s.add(`<ellipse cx="300" cy="698" rx="196" ry="34" fill="#8a5a3a" opacity="0.25" filter="${s.blur(7)}"/>`);

  // jellyfish balloons
  s.add(s.halo(452, 194, 80, "#ffd166", 0.22, 0.4));
  s.add(jellyBalloon(124, 178, 44, "#ff8fb8", "#ffe1ec", 498, 506));
  s.add(jellyBalloon(466, 152, 48, "#b48cff", "#eee2ff", 498, 506));
  s.add(jellyBalloon(536, 262, 38, "#ffd166", "#fff3c8", 498, 506));
  s.add(jellyBalloon(74, 300, 34, "#5fd6e0", "#d8fbff", 498, 506));
  s.add(jellyBalloon(392, 128, 28, "#ff9a7a", "#ffe4d8", 498, 506));

  // pedestal for ringmaster
  s.add(`<ellipse cx="468" cy="628" rx="70" ry="20" fill="#3a6a96" opacity="0.8"/>`);
  s.add(`<path d="M410 594 L526 594 L542 632 C516 648 420 648 394 632 Z" fill="${s.linAt([[0, "#e84a7a"], [1, "#a8265a"]], 400, 590, 540, 650)}"/>`);
  s.add(`<ellipse cx="468" cy="594" rx="58" ry="16" fill="#ffd166"/>`);
  s.add(`<path d="M410 610 C440 624 498 624 526 610" fill="none" stroke="#fff3d8" stroke-width="5" stroke-dasharray="14 10" opacity="0.8"/>`);
  s.add(`<path d="M432 594 L432 560 M504 594 L504 560" stroke="#ffd166" stroke-width="6"/>`);
  s.add(star5(468, 556, 14, "#ffd166", 1, -90));

  // Seashorse ringmaster on pedestal
  s.add(s.halo(466, 500, 96, "#ffb86b", 0.3, 0.42));
  s.add(seahorse(464, 512, 1.42, "#ffb04a", "#ffe2a8", "#ff6f8e", "#2a1a3a"));
  // top hat
  s.add(`<g transform="translate(464 436) scale(0.95)">` +
    `<rect x="-22" y="-30" width="44" height="30" rx="4" fill="#1c1a3a"/>` +
    `<rect x="-31" y="-4" width="62" height="9" rx="4.5" fill="#1c1a3a"/>` +
    `<rect x="-22" y="-15" width="44" height="8" fill="#ff6f8e"/>` +
    `<ellipse cx="-10" cy="-22" rx="4" ry="7" fill="#4a4870" opacity="0.7"/>` +
    `</g>`);
  // bright red bow tie
  s.add(`<path d="M464 492 L440 478 L440 506 Z" fill="#e84a6a"/><path d="M464 492 L488 478 L488 506 Z" fill="#e84a6a"/><circle cx="464" cy="492" r="6.5" fill="#ffd166"/>`);

  // Circus ball
  s.add(s.halo(232, 620, 96, "#5fd6e0", 0.3, 0.42));
  s.add(`<circle cx="232" cy="622" r="58" fill="${s.radAt([[0, "#8fe8f0"], [0.55, "#3fb0cc"], [1, "#1c6a96"]], 214, 602, 74)}"/>`);
  s.add(`<path d="M176 606 C206 618 258 618 288 606" fill="none" stroke="#ffd166" stroke-width="9" opacity="0.9"/>`);
  s.add(`<path d="M176 640 C206 652 258 652 288 640" fill="none" stroke="#ff8fa3" stroke-width="9" opacity="0.9"/>`);
  s.add(`<path d="M206 574 C222 590 222 652 206 668" fill="none" stroke="#fff3d8" stroke-width="7" opacity="0.85"/>`);
  s.add(`<path d="M258 574 C242 590 242 652 258 668" fill="none" stroke="#fff3d8" stroke-width="7" opacity="0.85"/>`);
  s.add(`<ellipse cx="212" cy="592" rx="16" ry="10" fill="#ffffff" opacity="0.4" transform="rotate(-28 212 592)"/>`);

  // Starfish acrobats
  s.add(s.halo(232, 534, 90, "#ff8fa3", 0.28, 0.42));
  s.add(starfish(232, 528, 66, "#ff7a8e", "#ffd0c8", 14, "#a82a52", true));
  // waving little arms? starfish already 5 arms; add little ankle legs? no
  // second starfish twirling ribbons
  s.add(s.halo(340, 404, 74, "#ffd166", 0.28, 0.42));
  s.add(strokePath("M298 386 C252 320 302 274 366 302 C410 322 404 372 372 386", "#ffe9c8", 5, 'opacity="0.75"'));
  s.add(strokePath("M374 416 C430 452 442 516 386 546 C350 562 320 534 330 502", "#ffb0c4", 5, 'opacity="0.7"'));
  s.add(starfish(344, 400, 50, "#ffb347", "#ffe9b8", -22, "#b85a2a", true));
  // juggling bubbles/balls around second starfish
  s.add(`<circle cx="286" cy="318" r="10" fill="#5fd6e0"/><circle cx="284" cy="315" r="3" fill="#fff" opacity="0.7"/>`);
  s.add(`<circle cx="410" cy="332" r="9" fill="#ff8fb8"/><circle cx="408" cy="329" r="2.6" fill="#fff" opacity="0.7"/>`);
  s.add(`<circle cx="414" cy="452" r="8" fill="#ffd166"/><circle cx="412" cy="450" r="2.4" fill="#fff" opacity="0.7"/>`);
  // small third starfish balancing on ring edge
  s.add(starfish(540, 660, 26, "#c99cff", "#f0e2ff", 24, "#6a4ab0", true));
  s.add(starfish(112, 664, 22, "#5fd6e0", "#d8fbff", -18, "#1c7a96", true));

  // audience fish around the ring
  s.add(fish(86, 724, 52, "#ffb347", "#ff7a5c", { belly: "#fff0c8", flip: 1, rot: -8, stripe: "#ffe08a" }));
  s.add(fish(516, 728, 56, "#c99cff", "#8f6ae0", { belly: "#f0e2ff", flip: -1, rot: 6, stripe: "#e2ccff" }));
  s.add(fish(428, 744, 40, "#5fd6e0", "#2f9ab8", { belly: "#d8fbff", flip: -1, rot: -4 }));
  s.add(fish(176, 748, 36, "#ff8fa3", "#e2557a", { belly: "#ffe0e8", flip: 1, rot: 4 }));
  // tiny seahorse spectators
  s.add(seahorse(558, 592, 0.62, "#8fd06a", "#e8ffc8", "#ffd166"));

  // foreground coral & seaweed framing
  s.add(seaweed(20, 800, 188, "#1c8a7a", 0.5, 10), seaweed(54, 800, 128, "#2aa890", 2.2, 8), seaweed(584, 800, 176, "#1c8a7a", 1.4, 10), seaweed(554, 800, 116, "#2aa890", 0.2, 8));
  s.add(coralBranch(18, 792, 140, "#ff8fa3", 591, 10), coralBranch(584, 792, 130, "#ffb347", 592, 10));
  s.add(s.halo(300, 680, 90, "#ffd166", 0.2, 0.4));
  // confetti / sparkles
  s.add(scatter(5915, 30, [70, 60, 530, 620], ["#ffd166", "#ff8fb8", "#8fe8f0", "#fff3d8"], 1.6, 4, 0.45, 0.9));
  s.add(sparkle(184, 112, 8, "#fff3d8", 0.9), sparkle(352, 200, 7, "#ffe9a8", 0.85), sparkle(430, 260, 6, "#ffb8d8", 0.8), sparkle(90, 468, 6, "#bff4ff", 0.8), sparkle(552, 476, 7, "#fff3d8", 0.85));
  s.vignette(0.4, "#06061e");
}

/* ================================================================== */
/* 60 — The Wishing Well                                               */
/* ================================================================== */

export function card60(s: Scene): void {
  const sky = s.lin([
    [0, "#0e1440"],
    [0.3, "#24245f"],
    [0.56, "#4c3a80"],
    [0.78, "#8a5c8e"],
    [1, "#d88a8a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(6001, 58, [0, 0, 600, 430], ["#fff7d6", "#ffe9a8", "#d8e0ff"], { rMax: 2, sparkle: 0.24, sparkleR: 7, oMin: 0.35, oMax: 0.95 }));
  s.add(s.halo(486, 122, 120, "#fff0c8", 0.42, 0.35));
  s.add(crescent(486, 122, 38, "#fff3cf", -24, 1, `filter="${s.glow(6, 2)}"`));
  s.add(cloud(120, 196, 230, "#3a356e", 0.55), cloud(470, 232, 190, "#4a3d7c", 0.5), cloud(250, 132, 170, "#2e2c66", 0.42));
  // distant hills
  s.add(ridge([[0, 520], [100, 476], [210, 506], [320, 462], [440, 500], [540, 470], [600, 494]], "#2c2c5e", 820, { opacity: 0.9 }));
  s.add(ridge([[0, 566], [130, 530], [260, 558], [400, 520], [520, 552], [600, 536]], "#243258", 820, { opacity: 0.95 }));
  // meadow
  s.add(ridge([[0, 646], [120, 606], [260, 636], [420, 600], [540, 628], [600, 614]], s.lin([[0, "#2f5a66"], [1, "#16344c"]]), 820));
  s.add(ridge([[0, 730], [140, 694], [300, 720], [460, 688], [600, 714]], s.lin([[0, "#224a5a"], [1, "#102840"]]), 820));
  // winding path
  s.add(`<path d="M312 652 C350 690 270 748 332 800 L372 800 C312 744 388 692 350 650 Z" fill="#8a8ab8" opacity="0.35"/>`);
  // background pines & bushes
  s.add(pine(46, 650, 150, "#163050", 0.95), pine(104, 632, 94, "#17345a", 0.9), pine(552, 628, 132, "#163050", 0.95), pine(500, 644, 84, "#17345a", 0.9));

  // magical glow from well
  s.add(s.halo(248, 500, 250, "#ffd98a", 0.36, 0.42));

  // Wishing well
  // stone base
  const stoneGrad = s.linAt([[0, "#c8c2e0"], [0.45, "#8a86b8"], [1, "#4a4a7e"]], 150, 530, 330, 680);
  s.add(`<path d="M160 566 L160 638 C160 670 198 690 248 690 C298 690 336 670 336 638 L336 566 Z" fill="${stoneGrad}"/>`);
  for (let row = 0; row < 4; row++) {
    const y = 570 + row * 27;
    for (let col = 0; col < 4; col++) {
      const x = 166 + col * 42 + (row % 2 === 0 ? 0 : -14);
      s.add(`<rect x="${x}" y="${y}" width="38" height="23" rx="6" fill="${col % 2 === 0 ? "#a6a0cc" : "#8e88bc"}" opacity="0.6"/>`);
      s.add(`<path d="M${x + 4} ${y + 4} L${x + 32} ${y + 4}" stroke="#e2dcf4" stroke-width="2" stroke-linecap="round" opacity="0.35"/>`);
    }
  }
  // moss on stones
  s.add(`<path d="M162 620 C176 612 186 628 198 620 C204 640 186 648 176 640 Z" fill="#4a8a6a" opacity="0.65"/>`);
  s.add(`<path d="M300 652 C314 642 328 648 334 636 C336 656 320 664 306 660 Z" fill="#4a8a6a" opacity="0.55"/>`);
  // well rim
  s.add(`<ellipse cx="248" cy="566" rx="92" ry="28" fill="#d4d0ea"/>`);
  s.add(`<ellipse cx="248" cy="560" rx="92" ry="28" fill="${s.radAt([[0, "#fff6cf"], [0.35, "#ffd98a"], [0.75, "#8a86c8"], [1, "#4a4a80"]], 248, 560, 100)}"/>`);
  s.add(`<ellipse cx="248" cy="560" rx="70" ry="19" fill="${s.radAt([[0, "#fffbe8"], [0.4, "#ffe6a0"], [0.72, "#6fd6e8"], [1, "#1c4a7a"]], 248, 562, 78)}"/>`);
  s.add(`<ellipse cx="248" cy="562" rx="70" ry="19" fill="none" stroke="#fff3cf" stroke-width="4" opacity="0.8"/>`);
  // wooden posts
  const wood = s.linAt([[0, "#c98a54"], [0.5, "#8a5234"], [1, "#4e2a1c"]], 0, 0, 1, 0);
  s.add(`<rect x="168" y="392" width="16" height="176" rx="4" fill="${wood}"/><rect x="312" y="392" width="16" height="176" rx="4" fill="${wood}"/>`);
  s.add(`<path d="M172 400 L172 560 M316 400 L316 560" stroke="#e8b888" stroke-width="2.5" opacity="0.4"/>`);
  // roof
  s.add(`<path d="M138 414 L248 318 L358 414 C310 432 186 432 138 414 Z" fill="${s.linAt([[0, "#c85a52"], [0.6, "#9a3a44"], [1, "#5e2238"]], 140, 330, 360, 430)}"/>`);
  s.add(`<path d="M154 418 L248 334 L342 418" fill="none" stroke="#e88a6a" stroke-width="4" opacity="0.55"/>`);
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    s.add(strokePath(`M${f(172 + t * 150)} ${f(402 - Math.sin(t * Math.PI) * 44)} C${f(180 + t * 140)} ${f(408 - Math.sin(t * Math.PI) * 38)} ${f(196 + t * 126)} ${f(414 - Math.sin(t * Math.PI) * 28)} ${f(210 + t * 110)} ${f(418 - Math.sin(t * Math.PI) * 20)}`, "#5a1e2e", 2.5, 'opacity="0.4"'));
  }
  // ridge beam & finial
  s.add(`<path d="M136 416 C186 432 310 432 360 416" fill="none" stroke="#4e2a1c" stroke-width="7" stroke-linecap="round"/>`);
  s.add(`<circle cx="248" cy="318" r="9" fill="#ffd166"/>`);
  // pulley + rope + crank
  s.add(`<circle cx="248" cy="436" r="11" fill="#e0a64a"/><circle cx="248" cy="436" r="4" fill="#6a4020"/>`);
  s.add(`<rect x="322" y="470" width="34" height="10" rx="5" fill="#c98a54"/><rect x="350" y="480" width="9" height="32" rx="4" fill="#8a5234"/>`);
  s.add(strokePath("M248 446 C240 470 250 490 248 508", "#f4e0b8", 3.4));
  // bucket with glowing wishes
  s.add(`<g transform="translate(248 522) rotate(-8)">` +
    `<path d="M-26 -20 L26 -20 L20 22 L-20 22 Z" fill="${s.linAt([[0, "#c98a54"], [1, "#6a3e24"]], -26, 0, 26, 0)}"/>` +
    `<rect x="-30" y="-25" width="60" height="9" rx="4.5" fill="#5a3420"/>` +
    `<path d="M-24 -10 L-19 18 M24 -10 L19 18" stroke="#e8b888" stroke-width="3" opacity="0.5"/>` +
    `<path d="M-25 -23 C-25 -46 25 -46 25 -23" fill="none" stroke="#f4e0b8" stroke-width="3.4"/>` +
    `<path d="M-22 -20 C-20 -32 20 -32 22 -20 Z" fill="${s.radAt([[0, "#fffbe8"], [0.5, "#ffe08a"], [1, "#ffb84a"]], 0, -24, 26)}"/>` +
    star5(-10, -20, 7, "#fffbe8", 1, -90) + star5(8, -22, 9, "#fff3cf", 1, -90, 0.4) +
    `</g>`);
  // lantern hanging from roof
  s.add(`<path d="M172 430 L172 448" stroke="#f4e0b8" stroke-width="3"/><rect x="163" y="448" width="18" height="24" rx="5" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffd166"], [1, "#f08a3a"]], 172, 460, 18)}" filter="${s.glow(5, 2)}"/>`);
  s.add(s.halo(172, 460, 42, "#ffd166", 0.5, 0.4));
  s.add(`<path d="M162 448 L172 440 L182 448 Z" fill="#4e2a1c"/><rect x="161" y="472" width="22" height="5" rx="2" fill="#4e2a1c"/>`);

  // CHILD at right holding the rope/crank
  s.add(s.halo(386, 600, 70, "#ffe9b8", 0.25, 0.42));
  s.add(
    `<g transform="translate(388 602)">` +
    `<ellipse cx="0" cy="92" rx="40" ry="10" fill="#0c1a2e" opacity="0.45"/>` +
    // legs & boots
    `<rect x="-20" y="46" width="15" height="40" rx="6" fill="#3a4a7a"/><rect x="8" y="46" width="15" height="40" rx="6" fill="#3a4a7a"/>` +
    `<path d="M-24 82 L-2 82 L-2 94 L-26 94 C-30 94 -30 86 -24 82 Z" fill="#c85a4a"/><path d="M6 82 L28 82 L32 94 L4 94 Z" fill="#c85a4a"/>` +
    // coat
    `<path d="M-30 8 C-34 -16 -24 -38 0 -40 C24 -38 34 -16 30 8 L34 52 C18 60 -18 60 -34 52 Z" fill="${s.linAt([[0, "#ffe08a"], [0.7, "#ffc04a"], [1, "#e8933a"]], 0, -40, 0, 60)}"/>` +
    `<path d="M0 -40 L0 56" stroke="#d88a2a" stroke-width="2.5" opacity="0.5"/>` +
    `<circle cx="-8" cy="6" r="3.4" fill="#fff3cf"/><circle cx="-8" cy="24" r="3.4" fill="#fff3cf"/><circle cx="-8" cy="42" r="3.4" fill="#fff3cf"/>` +
    // arms reaching to rope/crank
    `<path d="M-28 -20 C-52 -34 -70 -48 -92 -58" fill="none" stroke="#ffd166" stroke-width="14" stroke-linecap="round"/>` +
    `<path d="M24 -18 C40 -34 48 -50 44 -66" fill="none" stroke="#ffc04a" stroke-width="13" stroke-linecap="round"/>` +
    `<circle cx="-94" cy="-59" r="8" fill="#ffd8b8"/><circle cx="44" cy="-68" r="8" fill="#ffd8b8"/>` +
    // scarf
    `<path d="M-22 -36 C-8 -28 8 -28 22 -36 L22 -25 C8 -17 -8 -17 -22 -25 Z" fill="#e2555a"/>` +
    `<path d="M18 -30 C32 -26 40 -14 42 -2 C32 -6 24 -16 16 -22 Z" fill="#e2555a"/>` +
    // head
    `<circle cx="0" cy="-58" r="27" fill="#ffd8b8"/>` +
    `<path d="M-27 -62 C-30 -88 -8 -98 6 -94 C26 -92 32 -76 27 -58 C18 -70 2 -74 -12 -70 C-18 -68 -22 -64 -27 -62 Z" fill="#5a3524"/>` +
    `<path d="M-27 -58 C-38 -54 -40 -38 -32 -30 C-30 -42 -28 -48 -22 -52 Z" fill="#5a3524"/>` +
    `<path d="M27 -58 C38 -54 40 -38 32 -30 C30 -42 28 -48 22 -52 Z" fill="#5a3524"/>` +
    `<circle cx="-10" cy="-56" r="3.2" fill="#2a1a2a"/><circle cx="10" cy="-56" r="3.2" fill="#2a1a2a"/>` +
    `<circle cx="-9" cy="-57" r="1.1" fill="#fff"/><circle cx="11" cy="-57" r="1.1" fill="#fff"/>` +
    `<path d="M-7 -44 Q0 -36 8 -44" fill="none" stroke="#a84a4a" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="-17" cy="-48" r="5" fill="#ff8a8a" opacity="0.5"/><circle cx="17" cy="-48" r="5" fill="#ff8a8a" opacity="0.5"/>` +
    `</g>`,
  );
  // rope from crank to child's hand
  s.add(strokePath("M346 480 C330 500 310 520 296 522", "#f4e0b8", 3.4));
  s.add(strokePath("M296 544 C330 530 356 500 358 480", "#f4e0b8", 3.4, 'opacity="0.9"'));

  // Rising wishes swirl from the well
  const wishGlow = s.glow(6, 2);
  s.add(strokePath("M244 542 C310 490 168 460 238 396 C300 340 196 300 268 236 C322 188 300 128 356 84", "#ffe6a0", 11, `opacity="0.35" filter="${s.blur(5)}"`));
  s.add(strokePath("M264 548 C350 500 250 448 328 386 C396 332 306 286 388 224 C442 184 428 130 470 96", "#8fe6f0", 9, `opacity="0.28" filter="${s.blur(5)}"`));
  s.add(strokePath("M232 540 C290 484 172 452 236 392 C286 344 206 300 262 244", "#fff3cf", 3.2, 'opacity="0.65"'));
  s.add(strokePath("M270 546 C338 494 258 452 322 392 C378 340 314 298 372 248", "#bff4ff", 2.8, 'opacity="0.55"'));

  // glowing stars & orbs rising
  const wishes: Array<[number, number, number, string]> = [
    [270, 520, 15, "#ffe08a"],
    [226, 494, 11, "#bff4ff"],
    [296, 470, 12, "#fff3cf"],
    [198, 450, 9, "#ffb8d8"],
    [258, 424, 14, "#ffe08a"],
    [332, 408, 10, "#bff4ff"],
    [214, 370, 10, "#fff3cf"],
    [288, 344, 13, "#ffe08a"],
    [362, 330, 8, "#ffb8d8"],
    [244, 292, 9, "#bff4ff"],
    [316, 258, 11, "#fff3cf"],
    [398, 246, 8, "#ffe08a"],
    [278, 202, 10, "#ffe08a"],
    [352, 158, 9, "#bff4ff"],
    [426, 164, 7, "#ffb8d8"],
    [300, 124, 8, "#fff3cf"],
    [476, 86, 7, "#ffe08a"],
    [144, 324, 7, "#bff4ff"],
    [160, 252, 6, "#ffe08a"],
    [112, 402, 6, "#ffb8d8"],
    [500, 288, 6, "#fff3cf"],
    [456, 356, 5, "#ffe08a"],
    [410, 430, 5, "#bff4ff"],
  ];
  for (const [wx, wy, wr, wc] of wishes) {
    s.add(s.halo(wx, wy, wr * 3.4, wc, 0.42, 0.35));
    s.add(`<g filter="${wishGlow}">${star5(wx, wy, wr, wc, 1, wy * 0.7, 0.42)}</g>`);
  }
  s.add(dust(6012, 46, [240, 530], [340, 100], 120, ["#fff3cf", "#ffe08a", "#8fe6f0", "#ffb8d8"], { rMin: 1.2, rMax: 3.2, sparkle: 0.38, oMin: 0.45, oMax: 0.95 }));
  s.add(sparkle(170, 180, 10, "#fff3cf", 0.9), sparkle(420, 102, 9, "#ffe08a", 0.9), sparkle(64, 300, 7, "#bff4ff", 0.85), sparkle(548, 208, 8, "#ffe9a8", 0.85), sparkle(238, 68, 7, "#fff", 0.85), sparkle(500, 444, 6, "#ffe08a", 0.8));

  // wishing coins / sparkles near well rim
  s.add(`<g filter="${wishGlow}">${star5(204, 556, 9, "#ffd166", 1, -90)}${star5(294, 566, 8, "#fff3cf", 1, -90)}${sparkle(184, 540, 7, "#fff3cf", 0.95)}${sparkle(312, 544, 6, "#ffd166", 0.9)}</g>`);

  // foreground meadow flowers & fireflies
  const stems = "#1c4a50";
  s.add(
    wildflower(48, 770, 92, 17, "#ffe9c8", "#ffd166", stems, 7, -8),
    wildflower(102, 792, 74, 15, "#c9b8ff", "#fff3cf", stems, 6, 10),
    wildflower(166, 784, 60, 13, "#ffb8d0", "#ffe08a", stems, 7, -4),
    wildflower(474, 778, 84, 17, "#fff3cf", "#ffd166", stems, 7, 8),
    wildflower(532, 794, 68, 14, "#ffb8d0", "#ffe08a", stems, 6, -8),
    wildflower(584, 778, 92, 16, "#c9b8ff", "#fff3cf", stems, 7, 6),
    wildflower(282, 792, 58, 12, "#ffe9c8", "#ffd166", stems, 6, 4),
    wildflower(398, 790, 52, 11, "#ffd6e0", "#ffe08a", stems, 6, -5),
  );
  s.add(grassTuft(22, 792, 54, "#1a4450"), grassTuft(128, 800, 44, "#1a4450"), grassTuft(448, 798, 46, "#1a4450"), grassTuft(560, 800, 50, "#1a4450"));
  // small mushrooms
  s.add(`<g transform="translate(78 756)"><rect x="-5" y="-16" width="10" height="18" rx="4" fill="#e8d8c8"/><path d="M-18 -14 C-16 -32 16 -32 18 -14 Z" fill="#d85a6a"/><circle cx="-7" cy="-22" r="3" fill="#fff3d8"/><circle cx="6" cy="-18" r="2.4" fill="#fff3d8"/></g>`);
  // fireflies
  for (const [fx, fy, fr] of [[88, 610, 2.6], [146, 572, 2.2], [452, 630, 2.4], [512, 588, 2], [388, 676, 2.4], [230, 704, 2], [566, 680, 2.2], [34, 688, 2.2], [420, 556, 2]] as const) {
    s.add(s.halo(fx, fy, fr * 5, "#ffe08a", 0.6, 0.4), dot(fx, fy, fr, "#fff6c8", 0.95));
  }
  s.vignette(0.42, "#05061c");
}

/* ================================================================== */
/* 61 — The Sleepy Moon                                                */
/* ================================================================== */

function tiptoeStar(x: number, y: number, r: number, fill: string, phase = 0): string {
  const up = phase % 2 === 0;
  const legCol = "#c99a5a";
  const legs =
    `<path d="M${f(x - r * 0.3)} ${f(y + r * 0.45)} L${f(x - r * 0.42)} ${f(y + r * 1.05)} L${f(x - r * 0.6)} ${f(y + r * 1.12)}" fill="none" stroke="${legCol}" stroke-width="${f(r * 0.14)}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${f(x + r * 0.22)} ${f(y + r * 0.45)} L${f(x + (up ? r * 0.38 : r * 0.18))} ${f(y + r * (up ? 0.78 : 1.02))} L${f(x + (up ? r * 0.58 : r * 0.34))} ${f(y + r * (up ? 0.8 : 1.1))}" fill="none" stroke="${legCol}" stroke-width="${f(r * 0.14)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const arms =
    `<path d="M${f(x - r * 0.62)} ${f(y + r * 0.05)} Q${f(x - r * 0.95)} ${f(y - r * 0.12)} ${f(x - r * 1.05)} ${f(y - r * 0.34)}" fill="none" stroke="${legCol}" stroke-width="${f(r * 0.12)}" stroke-linecap="round"/>` +
    `<path d="M${f(x + r * 0.66)} ${f(y + r * 0.05)} Q${f(x + r * 0.98)} ${f(y + r * 0.16)} ${f(x + r * 1.08)} ${f(y + r * 0.4)}" fill="none" stroke="${legCol}" stroke-width="${f(r * 0.12)}" stroke-linecap="round"/>`;
  const face =
    `<path d="M${f(x - r * 0.34)} ${f(y - r * 0.02)} Q${f(x - r * 0.22)} ${f(y + r * 0.1)} ${f(x - r * 0.1)} ${f(y - r * 0.02)}" fill="none" stroke="#6a4a3a" stroke-width="${f(Math.max(1.6, r * 0.09))}" stroke-linecap="round"/>` +
    `<path d="M${f(x + r * 0.1)} ${f(y - r * 0.02)} Q${f(x + r * 0.22)} ${f(y + r * 0.1)} ${f(x + r * 0.34)} ${f(y - r * 0.02)}" fill="none" stroke="#6a4a3a" stroke-width="${f(Math.max(1.6, r * 0.09))}" stroke-linecap="round"/>` +
    `<path d="M${f(x - r * 0.14)} ${f(y + r * 0.24)} Q${f(x)} ${f(y + r * 0.36)} ${f(x + r * 0.14)} ${f(y + r * 0.24)}" fill="none" stroke="#6a4a3a" stroke-width="${f(Math.max(1.6, r * 0.08))}" stroke-linecap="round"/>` +
    `<circle cx="${f(x - r * 0.42)}" cy="${f(y + r * 0.18)}" r="${f(r * 0.1)}" fill="#ff8a8a" opacity="0.45"/><circle cx="${f(x + r * 0.42)}" cy="${f(y + r * 0.18)}" r="${f(r * 0.1)}" fill="#ff8a8a" opacity="0.45"/>`;
  return `<g>${legs}${arms}${star5(x, y, r, fill, 1, -90, 0.5)}${face}</g>`;
}

export function card61(s: Scene): void {
  const bg = s.lin([
    [0, "#090f34"],
    [0.32, "#161f56"],
    [0.64, "#262c6c"],
    [1, "#34387a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(6101, 66, [0, 0, 600, 560], ["#fff7d6", "#ffe9a8", "#d8e2ff", "#ffd8ec"], { rMax: 2.1, sparkle: 0.26, sparkleR: 8, oMin: 0.32, oMax: 0.95 }));
  s.add(s.halo(300, 390, 320, "#ffe0a0", 0.42, 0.38));
  s.add(s.halo(300, 390, 210, "#fff3cf", 0.35, 0.34));
  // soft night clouds
  s.add(cloud(96, 170, 190, "#3a4488", 0.45), cloud(512, 218, 200, "#3f488c", 0.45), cloud(320, 108, 140, "#2e3878", 0.35));
  s.add(cloud(64, 420, 170, "#343e80", 0.35), cloud(548, 460, 160, "#343e80", 0.35));

  // cloud pillow
  s.add(cloud(154, 518, 250, "#c2c4f2", 0.95), cloud(458, 520, 250, "#b4b8ee", 0.95));
  s.add(cloud(310, 548, 460, "#d8d8fa", 0.98));
  s.add(cloud(110, 548, 190, "#e8e6ff", 0.85), cloud(500, 548, 190, "#dedefa", 0.85));

  // big crescent moon, lying in bed
  const moonGrad = s.linAt([[0, "#fff8dc"], [0.45, "#ffe8a8"], [0.8, "#ffd27a"], [1, "#eca84e"]], 130, 230, 360, 530);
  s.add(`<g transform="translate(300 378) rotate(-78)">` +
    `<path d="M90 -120 A150 150 0 1 0 90 120 A125 125 0 1 1 90 -120 Z" fill="${moonGrad}"/>` +
    `<path d="M64 -96 A132 132 0 0 0 40 108" fill="none" stroke="#fffbe8" stroke-width="7" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M-134 -40 C-126 -64 -108 -82 -86 -92" fill="none" stroke="#e8a84e" stroke-width="5" stroke-linecap="round" opacity="0.35"/>` +
    // craters
    `<circle cx="-118" cy="-64" r="15" fill="#e8b05a" opacity="0.38"/><circle cx="-112" cy="66" r="11" fill="#e8b05a" opacity="0.34"/><circle cx="-44" cy="104" r="8" fill="#e8b05a" opacity="0.3"/>` +
    `<circle cx="-108" cy="-64" r="9" fill="#fff3cf" opacity="0.35"/>` +
    `</g>`);
  // fix: draw clear symmetric face on rotated moon (overlays in screen coordinates)
  // (closed eyes + tiny smile oriented upright on the moon's belly)
  s.add(`<g>` +
    `<path d="M242 472 Q252 482 262 470" fill="none" stroke="#6a4630" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M288 482 Q298 492 308 480" fill="none" stroke="#6a4630" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M240 466 L234 460 M262 465 L267 458" stroke="#6a4630" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M288 476 L283 470 M308 475 L313 468" stroke="#6a4630" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M266 498 Q275 508 286 496" fill="none" stroke="#6a4630" stroke-width="4" stroke-linecap="round"/>` +
    `<ellipse cx="232" cy="486" rx="10" ry="6" fill="#ff9a8a" opacity="0.5"/><ellipse cx="314" cy="494" rx="10" ry="6" fill="#ff9a8a" opacity="0.5"/>` +
    `</g>`);
  // faint crater overlay on lower moon
  s.add(`<circle cx="356" cy="424" r="12" fill="#e8b05a" opacity="0.32"/><circle cx="386" cy="460" r="7" fill="#e8b05a" opacity="0.28"/><circle cx="334" cy="498" r="6" fill="#e8b05a" opacity="0.25"/>`);

  // nightcap on the upper-left horn
  s.add(`<g transform="translate(206 288) rotate(-28)">` +
    `<path d="M-28 12 C-38 -18 -28 -46 6 -58 C36 -68 70 -46 78 -18 C58 -30 34 -30 10 -22 C-6 -16 -16 -4 -30 14 Z" fill="${s.linAt([[0, "#b8a4ff"], [1, "#7a6ae0"]], -20, -50, 60, 10)}"/>` +
    `<path d="M-8 -36 C12 -50 36 -52 56 -38" fill="none" stroke="#ffe9c8" stroke-width="7" opacity="0.85"/>` +
    `<path d="M2 -22 C22 -36 50 -34 68 -18" fill="none" stroke="#5fd0d8" stroke-width="8" opacity="0.85"/>` +
    `<path d="M-30 10 C-18 -4 -6 -14 12 -18 L18 -8 C0 -4 -12 6 -22 18 Z" fill="#fff3dc"/>` +
    `<path d="M76 -18 C92 -24 108 -12 104 4 C98 18 78 16 72 2 C68 -8 70 -14 76 -18 Z" fill="#fff6e8"/>` +
    `<circle cx="88" cy="0" r="6" fill="#d8d0f8" opacity="0.6"/>` +
    `</g>`);
  // tiny sleepy swirls drifting up from the moon
  s.add(strokePath("M316 396 C326 386 338 394 330 404 C324 412 312 408 316 398", "#fff3cf", 3.2, 'opacity="0.55"'));
  s.add(strokePath("M344 366 C358 352 376 364 364 378 C356 388 338 382 344 368", "#fff3cf", 3.6, 'opacity="0.42"'));
  s.add(strokePath("M382 330 C400 312 424 328 408 346 C396 358 374 350 382 332", "#fff3cf", 4, 'opacity="0.32"'));

  // quilt blanket tucked over the moon
  const blanketGrad = s.linAt([[0, "#8f9ae4"], [0.5, "#6874cc"], [1, "#454fa4"]], 120, 510, 480, 670);
  s.add(`<path d="M108 560 C128 536 168 544 196 528 C238 504 286 514 318 518 C360 524 400 506 444 522 C478 534 496 558 492 590 C488 628 476 654 454 670 C400 694 220 700 144 674 C112 660 96 622 100 592 C102 578 103 568 108 560 Z" fill="${blanketGrad}"/>`);
  s.add(`<path d="M100 560 C130 534 164 546 198 530 C240 508 286 518 318 520 C360 526 400 510 444 524 C474 534 490 552 494 576 C476 562 448 558 420 566 C384 574 348 554 312 562 C274 570 236 556 198 566 C160 574 128 562 100 578 Z" fill="#f0eeff" opacity="0.94"/>`);
  s.add(`<path d="M100 578 C130 566 162 574 198 566 C236 556 274 570 312 562 C348 554 384 574 420 566 C448 558 476 562 494 576" fill="none" stroke="#fff6e8" stroke-width="5" opacity="0.75"/>`);
  s.add(strokePath("M128 612 C210 634 380 636 466 608", "#3e4894", 3, 'stroke-dasharray="10 9" opacity="0.45"'));
  // blanket stars & moons pattern
  for (const [bx, by, br, bt] of [
    [158, 618, 10, "s"], [214, 644, 8, "s"], [274, 618, 11, "m"], [336, 648, 9, "s"],
    [398, 618, 10, "s"], [446, 644, 9, "m"], [240, 666, 7, "s"], [368, 668, 7, "s"], [188, 596, 7, "m"], [308, 596, 8, "s"], [420, 594, 6, "m"],
  ] as const) {
    if (bt === "s") s.add(star5(bx, by, br, "#ffe6a0", 0.85, -90, 0.44));
    else s.add(crescent(bx, by, br * 1.15, "#ffe6a0", 30, 0.85));
  }
  // folded blanket edge at top right
  s.add(`<path d="M400 520 C438 518 470 540 484 566 C460 558 434 566 414 580 C404 560 396 540 400 520 Z" fill="#a8b2f0"/>`);
  s.add(strokePath("M408 530 C432 530 456 542 472 560", "#fff6e8", 4, 'opacity="0.5"'));

  // puffy cloud bed beneath
  s.add(`<g>` +
    `<circle cx="70" cy="668" r="52" fill="#9fa6e8"/><circle cx="150" cy="678" r="58" fill="#aab0ee"/><circle cx="240" cy="684" r="54" fill="#9fa6e8"/><circle cx="330" cy="682" r="56" fill="#aab0ee"/><circle cx="420" cy="676" r="58" fill="#9fa6e8"/><circle cx="510" cy="666" r="56" fill="#aab0ee"/><circle cx="578" cy="690" r="54" fill="#8f98e0"/>` +
    `</g>`);
  s.add(`<rect x="0" y="684" width="600" height="120" fill="#7f8ad4" opacity="0.85"/>`);
  s.add(cloudBank(712, 16, 190, "#8c96dc", 0.4, 820, 0.95));
  s.add(cloudBank(746, 14, 170, "#b4bcf0", 1.1, 820, 0.97));
  s.add(cloudBank(782, 10, 140, "#dfe2fc", 2.0, 820, 1));
  // underside cloud highlights
  s.add(strokePath("M20 676 C70 656 118 660 160 678", "#e8eaff", 5, 'opacity="0.5"'), strokePath("M330 676 C382 656 432 656 478 678", "#e8eaff", 5, 'opacity="0.45"'));
  // dark folds under blanket
  s.add(`<path d="M146 678 C230 698 380 696 458 672 C420 714 190 720 146 678 Z" fill="#3a4490" opacity="0.4"/>`);

  // tiptoeing little stars
  const walkers: Array<[number, number, number, string, number]> = [
    [86, 734, 17, "#ffe08a", 0],
    [158, 746, 19, "#fff0b8", 1],
    [232, 738, 15, "#ffd98a", 0],
    [452, 744, 18, "#ffe08a", 1],
    [526, 736, 15, "#fff0b8", 0],
  ];
  for (const [sx, sy, sr, sc, ph] of walkers) {
    s.add(s.halo(sx, sy, sr * 2.6, sc, 0.35, 0.4));
    s.add(tiptoeStar(sx, sy, sr, sc, ph));
  }
  // one tiptoeing star carries a tiny candle-lantern
  s.add(`<g transform="translate(512 706)"><path d="M0 0 L12 -20" stroke="#c99a5a" stroke-width="2.6" stroke-linecap="round"/><rect x="4" y="-34" width="14" height="18" rx="4" fill="#fff0b8" filter="${s.glow(4, 2)}"/><path d="M4 -34 L11 -42 L18 -34 Z" fill="#c99a5a"/><circle cx="11" cy="-25" r="4" fill="#fffbe8"/></g>`);
  s.add(s.halo(466, 730, 86, "#ffe6a0", 0.22, 0.4));
  // footprints / hush lines in cloud
  s.add(strokePath("M110 770 Q126 766 142 772 M186 778 Q202 774 220 780 M254 770 Q270 766 286 772 M480 776 Q498 772 516 778", "#f4f4ff", 3.2, 'opacity="0.45"'));
  // scattered sparkles
  s.add(sparkle(116, 280, 9, "#fff3cf", 0.9), sparkle(522, 332, 10, "#ffe9a8", 0.9), sparkle(436, 150, 8, "#fff6dc", 0.85), sparkle(70, 546, 7, "#ffe9a8", 0.8), sparkle(546, 590, 7, "#fff3cf", 0.85), sparkle(260, 144, 7, "#d8e2ff", 0.85), sparkle(360, 690, 6, "#fff", 0.8));
  // tiny hanging stars on threads from top
  s.add(strokePath("M56 0 L56 78 M556 0 L556 104", "#c8c8f0", 1.6, 'opacity="0.35"'));
  s.add(star5(56, 88, 11, "#ffe08a", 0.95, -90), star5(556, 114, 10, "#fff0b8", 0.95, -90));
  s.vignette(0.42, "#04061c");
}

/* ================================================================== */
/* 62 — The Music Box Mountain                                         */
/* ================================================================== */

function skier(x: number, y: number, s: number, coat: string, scarf: string, hat: string, rot: number): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})">` +
    // skis
    `<path d="M-38 36 L28 36 Q40 36 44 28" fill="none" stroke="#c85a3a" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M-32 42 L34 42 Q46 42 50 34" fill="none" stroke="#8a3a2a" stroke-width="5" stroke-linecap="round"/>` +
    // poles
    `<path d="M26 4 L38 36 M-18 -2 L-34 32" stroke="#8a8aa8" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="38" cy="36" r="3.6" fill="none" stroke="#8a8aa8" stroke-width="2"/><circle cx="-34" cy="32" r="3.6" fill="none" stroke="#8a8aa8" stroke-width="2"/>` +
    // legs
    `<path d="M-3 10 L-12 34 M4 10 L13 34" stroke="#2a3054" stroke-width="8" stroke-linecap="round"/>` +
    // coat
    `<path d="M-12 12 C-18 -8 -10 -26 4 -28 C18 -26 22 -6 16 12 Z" fill="${coat}"/>` +
    `<path d="M-6 6 C-8 -8 -2 -18 6 -20" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.35"/>` +
    // arms
    `<path d="M10 -16 L24 -2 L30 6 M-4 -16 L-18 -4 L-20 0" fill="none" stroke="${coat}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
    // scarf
    `<path d="M-8 -23 Q3 -18 14 -24" fill="none" stroke="${scarf}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-6 -22 C-20 -20 -30 -30 -44 -28 C-34 -22 -26 -14 -10 -16 Z" fill="${scarf}"/>` +
    // head
    `<circle cx="4" cy="-40" r="12" fill="#ffd8b8"/>` +
    `<path d="M-9 -42 C-9 -56 14 -58 17 -44 Z" fill="${hat}"/>` +
    `<path d="M17 -44 L28 -46 L20 -38 Z" fill="${hat}"/>` +
    `<rect x="-7" y="-43" width="22" height="8" rx="4" fill="#2a3054"/>` +
    `<circle cx="5" cy="-39" r="3.4" fill="#8fe8f4"/><circle cx="4" cy="-40" r="1.2" fill="#fff"/>` +
    `<path d="M2 -31 Q6 -27 10 -31" fill="none" stroke="#a85a4a" stroke-width="2.2" stroke-linecap="round"/>` +
    `</g>`
  );
}

export function card62(s: Scene): void {
  const sky = s.lin([
    [0, "#3f3d86"],
    [0.28, "#6e62b4"],
    [0.54, "#c48ec8"],
    [0.76, "#f4b4c2"],
    [1, "#ffe0b8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(6201, 34, [0, 0, 600, 240], ["#fff7d6", "#ffe9a8", "#ffe0ec"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6, oMin: 0.3, oMax: 0.85 }));
  s.add(s.halo(300, 246, 250, "#ffe6c0", 0.55, 0.36));
  s.add(`<circle cx="300" cy="246" r="66" fill="#fff4d8" opacity="0.75" filter="${s.glow(14, 2)}"/>`);
  s.add(cloud(96, 224, 200, "#f0c0d4", 0.6), cloud(512, 176, 210, "#ffd4dc", 0.55), cloud(432, 320, 160, "#f4b8c8", 0.45), cloud(108, 388, 150, "#e8b0d0", 0.4), cloud(556, 424, 140, "#ffd0c8", 0.4));
  // distant mountains
  s.add(ridge([[0, 580], [70, 470], [120, 510], [180, 430], [260, 560], [340, 520], [420, 440], [500, 510], [560, 456], [600, 540]], "#8a76b8", 820, { opacity: 0.8 }));
  s.add(`<path d="M70 470 L96 506 L70 498 L48 512 Z" fill="#f0e4ff" opacity="0.75"/><path d="M420 440 L448 480 L420 470 L398 484 Z" fill="#f0e4ff" opacity="0.75"/><path d="M560 456 L584 492 L560 484 L540 496 Z" fill="#f0e4ff" opacity="0.65"/>`);
  // snow ground base
  s.add(`<path d="M0 682 C100 656 200 684 300 670 C410 654 500 682 600 662 L600 800 L0 800 Z" fill="${s.lin([[0, "#f4f8ff"], [0.45, "#cfe0f4"], [1, "#8ea8d4"]])}"/>`);
  s.add(`<path d="M0 748 C120 726 240 756 360 736 C460 720 540 740 600 728 L600 800 L0 800 Z" fill="#a8c0e4" opacity="0.8"/>`);

  // ---- Snowy peak (lid of the music box) ----
  const peakGrad = s.linAt([[0, "#ffffff"], [0.45, "#f0f7ff"], [0.78, "#c6dcf2"], [1, "#9cbce0"]], 160, 140, 450, 560);
  s.add(`<path d="M300 116 C332 178 360 238 394 302 C426 362 456 436 476 522 L124 522 C144 436 174 362 206 302 C240 238 268 178 300 116 Z" fill="${peakGrad}"/>`);
  s.add(`<path d="M300 116 C332 178 360 238 394 302 C426 362 456 436 476 522 L334 522 C344 426 336 302 300 116 Z" fill="#9cbce0" opacity="0.5"/>`);
  s.add(`<path d="M300 116 C332 178 360 238 394 302 C412 336 430 372 446 414 C416 348 372 272 330 200 C318 178 308 148 300 116 Z" fill="#ffffff" opacity="0.65"/>`);
  s.add(strokePath("M270 214 C258 246 244 276 232 306 M334 220 C352 258 370 294 386 330 M224 356 C206 398 190 440 178 484 M382 362 C400 404 416 446 430 486", "#b0cce8", 3.2, 'opacity="0.6"'));
  s.add(`<path d="M196 448 C230 466 262 470 300 464 C338 470 372 462 408 446 C388 480 350 492 300 488 C252 492 214 478 196 448 Z" fill="#ffffff" opacity="0.7"/>`);
  // snow lip over the box
  s.add(`<path d="M108 520 C150 498 220 508 300 500 C380 508 450 494 494 520 C450 536 380 530 300 534 C220 530 150 538 108 520 Z" fill="#ffffff"/>`);
  s.add(`<path d="M108 520 C160 534 230 528 300 532 C370 528 444 534 494 520" fill="none" stroke="#cfe2f6" stroke-width="5" opacity="0.8"/>`);

  // ---- Music box chest base ----
  const boxGrad = s.linAt([[0, "#3f7cac"], [0.45, "#2c5e90"], [1, "#173c6a"]], 116, 512, 484, 682);
  const gold = s.linAt([[0, "#fff0b0"], [0.45, "#f2c04e"], [1, "#b87828"]], 0, 0, 0, 1);
  s.add(`<rect x="116" y="514" width="368" height="168" rx="28" fill="${boxGrad}"/>`);
  s.add(`<rect x="116" y="514" width="368" height="168" rx="28" fill="none" stroke="${gold}" stroke-width="8"/>`);
  s.add(`<rect x="130" y="528" width="340" height="140" rx="20" fill="none" stroke="#ffe6a0" stroke-width="2.6" opacity="0.65"/>`);
  // wood/lacquer sheen
  s.add(`<path d="M146 538 C210 530 300 530 380 536" fill="none" stroke="#9fd8f4" stroke-width="5" stroke-linecap="round" opacity="0.35"/>`);
  // vertical brass bands
  s.add(`<rect x="166" y="514" width="12" height="168" fill="${gold}" opacity="0.85"/><rect x="422" y="514" width="12" height="168" fill="${gold}" opacity="0.85"/>`);
  // corner ornaments
  for (const [cx, cy] of [[142, 540], [458, 540], [142, 656], [458, 656]] as const) {
    s.add(`<path d="M${cx - 12} ${cy} C${cx - 12} ${cy - 14} ${cx} ${cy - 16} ${cx + 6} ${cy - 6} C${cx + 10} ${cy} ${cx + 4} ${cy + 8} ${cx - 2} ${cy + 4}" fill="none" stroke="#ffe6a0" stroke-width="3.4" stroke-linecap="round"/>`);
    s.add(`<circle cx="${cx}" cy="${cy}" r="3.4" fill="#fff0b0"/>`);
  }
  // central medallion with snowflake
  s.add(`<circle cx="300" cy="584" r="44" fill="#1a4674"/><circle cx="300" cy="584" r="44" fill="none" stroke="${gold}" stroke-width="6"/>`);
  s.add(`<circle cx="300" cy="584" r="34" fill="none" stroke="#ffe6a0" stroke-width="2" opacity="0.55"/>`);
  s.add(star5(300, 584, 25, "#bfe4f8", 0.95, -90, 0.5));
  s.add(snowflake(300, 584, 23, 0.85));
  // keyhole plate
  s.add(`<circle cx="300" cy="644" r="17" fill="${gold}"/><circle cx="300" cy="641" r="6" fill="#3a2414"/><path d="M297 644 L292 658 L308 658 L303 644 Z" fill="#3a2414"/>`);
  s.add(`<circle cx="294" cy="637" r="2" fill="#fff6d0" opacity="0.8"/>`);
  // side scrollwork
  for (const dir of [-1, 1]) {
    const ox = 300 + dir * 96;
    s.add(`<path d="M${ox} 566 C${ox + dir * 16} 566 ${ox + dir * 20} 584 ${ox + dir * 8} 592 C${ox + dir * 0} 596 ${ox + dir * -4} 586 ${ox + dir * 4} 582 M${ox - dir * 6} 614 C${ox + dir * 8} 610 ${ox + dir * 14} 624 ${ox + dir * 4} 630" fill="none" stroke="#ffe6a0" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>`);
    s.add(`<circle cx="${ox}" cy="600" r="4" fill="#ffe6a0" opacity="0.9"/>`);
  }

  // ---- Giant wind-up key on the summit ----
  s.add(s.halo(318, 86, 110, "#ffe08a", 0.45, 0.38));
  s.add(`<g transform="translate(300 150) rotate(17)">` +
    `<rect x="-8" y="-84" width="16" height="88" rx="8" fill="${gold}"/>` +
    `<rect x="-3" y="-82" width="4" height="80" rx="2" fill="#fff6d0" opacity="0.65"/>` +
    `<ellipse cx="0" cy="-6" rx="19" ry="7" fill="${gold}"/><ellipse cx="0" cy="-74" rx="17" ry="6" fill="${gold}"/>` +
    `<circle cx="-23" cy="-108" r="22" fill="none" stroke="${gold}" stroke-width="13"/>` +
    `<circle cx="23" cy="-108" r="22" fill="none" stroke="${gold}" stroke-width="13"/>` +
    `<circle cx="-23" cy="-108" r="22" fill="none" stroke="#fff6d0" stroke-width="3.5" opacity="0.5" stroke-dasharray="28 90"/>` +
    `<circle cx="23" cy="-108" r="22" fill="none" stroke="#fff6d0" stroke-width="3.5" opacity="0.5" stroke-dasharray="28 90"/>` +
    `<circle cx="0" cy="-108" r="13" fill="${gold}"/><circle cx="0" cy="-108" r="5" fill="#8a5a20"/>` +
    `</g>`);
  // turning motion arcs around key
  s.add(strokePath("M240 76 C224 46 246 14 278 6", "#fff0b0", 4, 'opacity="0.75" stroke-dasharray="14 10"'));
  s.add(strokePath("M360 62 C384 82 396 108 388 132", "#fff0b0", 4, 'opacity="0.65" stroke-dasharray="14 10"'));
  s.add(sparkle(236, 44, 9, "#fff6dc", 0.95), sparkle(378, 40, 8, "#fff0b0", 0.9), sparkle(274, 16, 6, "#fff", 0.9));

  // ski tracks
  s.add(strokePath("M252 168 C216 230 186 292 146 356 C124 392 104 430 84 470", "#b8d2ec", 3.4, 'opacity="0.65"'));
  s.add(strokePath("M348 178 C384 236 414 294 452 352 C474 386 494 422 512 462", "#b8d2ec", 3.4, 'opacity="0.65"'));
  s.add(strokePath("M300 470 C334 478 366 486 392 506", "#b8d2ec", 3, 'opacity="0.6"'));

  // skiers
  s.add(skier(196, 338, 0.88, "#ff6f7a", "#ffd166", "#fff3dc", -16));
  s.add(`<g opacity="0.85">${dot(154, 372, 5, "#ffffff", 0.8)}${dot(142, 382, 3.4, "#ffffff", 0.75)}${dot(130, 392, 2.6, "#ffffff", 0.7)}</g>`);
  s.add(skier(424, 330, 0.92, "#2fa8b8", "#ff8fa3", "#ffe08a", 15));
  s.add(`<g opacity="0.85">${dot(464, 366, 5, "#ffffff", 0.8)}${dot(476, 378, 3.4, "#ffffff", 0.75)}${dot(488, 390, 2.6, "#ffffff", 0.7)}</g>`);
  s.add(skier(352, 452, 0.78, "#9a7ae0", "#5fd6d0", "#ffd166", 8));
  s.add(skier(116, 456, 0.62, "#ffb347", "#5fd6d0", "#ff8fa3", -8));

  // wind ribbon & musical notes
  s.add(strokePath("M34 268 C130 180 236 128 338 130 C430 132 512 170 580 116", "#fff6dc", 3.6, 'opacity="0.55" stroke-dasharray="2 10"'));
  s.add(strokePath("M24 360 C110 300 176 240 262 214", "#ffe6a0", 3, 'opacity="0.5" stroke-dasharray="2 9"'));
  s.add(strokePath("M420 392 C470 360 524 316 580 284", "#ffe6a0", 3, 'opacity="0.5" stroke-dasharray="2 9"'));
  const notes: Array<[number, number, number, string, "single" | "eighth" | "beamed", number]> = [
    [88, 206, 0.82, "#fff6dc", "beamed", -14],
    [162, 152, 0.7, "#ffe08a", "eighth", -8],
    [248, 112, 0.8, "#fff3dc", "beamed", 8],
    [428, 132, 0.76, "#ffd6e8", "eighth", 12],
    [506, 210, 0.82, "#fff6dc", "beamed", 16],
    [544, 316, 0.68, "#ffe08a", "single", 10],
    [72, 326, 0.66, "#bff4ff", "eighth", -18],
    [352, 206, 0.62, "#fff6dc", "eighth", 6],
    [456, 430, 0.58, "#fff3dc", "beamed", 14],
    [130, 264, 0.52, "#ffe08a", "single", -10],
    [516, 470, 0.5, "#ffd6e8", "eighth", 8],
  ];
  for (const [nx, ny, ns, nc, nt, nr] of notes) {
    s.add(s.halo(nx, ny, 34 * ns, nc, 0.2, 0.4));
    s.add(note(nx, ny, ns, nc, { type: nt, rot: nr }));
  }
  s.add(clef(82, 438, 0.78, "#fff3dc", 4, 0.65, -10));
  s.add(dust(6212, 32, [60, 120], [540, 420], 120, ["#fff6dc", "#ffe08a", "#ffd6e8"], { rMin: 1.2, rMax: 3, sparkle: 0.35, oMin: 0.35, oMax: 0.85 }));

  // base pines and chalet
  s.add(pine(38, 700, 150, "#21406a", 0.95, "#ffffff"), pine(84, 708, 100, "#1c3860", 0.95, "#f4f8ff"), pine(562, 694, 160, "#21406a", 0.95, "#ffffff"), pine(516, 706, 104, "#1c3860", 0.95, "#f4f8ff"));
  // tiny chalet
  s.add(`<g transform="translate(470 624)">` +
    `<rect x="-26" y="-16" width="52" height="34" fill="#8a5234"/><path d="M-34 -16 L0 -42 L34 -16 Z" fill="#5a3020"/><path d="M-34 -16 L0 -42 L34 -16 L30 -14 L0 -35 L-30 -14 Z" fill="#ffffff"/>` +
    `<rect x="-9" y="-4" width="18" height="20" rx="2" fill="#ffd166"/><path d="M0 -4 L0 16 M-9 6 L9 6" stroke="#6a3e24" stroke-width="2"/>` +
    `<rect x="14" y="-36" width="9" height="18" fill="#6a3e24"/><circle cx="18" cy="-48" r="7" fill="#e8e4f4" opacity="0.5"/><circle cx="24" cy="-60" r="9" fill="#e8e4f4" opacity="0.35"/>` +
    `</g>`);
  s.add(s.halo(470, 630, 40, "#ffd166", 0.4, 0.4));

  // foreground snowdrifts & powder
  s.add(`<path d="M0 764 C90 742 170 768 270 754 C360 742 440 766 600 748 L600 800 L0 800 Z" fill="#e8f2ff" opacity="0.82"/>`);
  s.add(ridge([[0, 560], [60, 588], [120, 620], [150, 720], [0, 740]], "#f4f9ff", 820, { opacity: 0.8 }));
  s.add(ridge([[600, 572], [540, 600], [486, 630], [470, 730], [600, 748]], "#eef6ff", 820, { opacity: 0.75 }));
  s.add(scatter(6218, 50, [0, 20, 600, 760], ["#ffffff", "#f0f6ff", "#fff0e0"], 1.4, 4, 0.4, 0.9));
  s.add(snowflake(66, 116, 11, 0.8), snowflake(520, 92, 9, 0.75), snowflake(188, 196, 8, 0.65), snowflake(452, 246, 9, 0.65), snowflake(560, 386, 8, 0.65), snowflake(58, 500, 7, 0.6));
  s.add(sparkle(206, 260, 7, "#fff", 0.9), sparkle(404, 270, 6, "#fff6dc", 0.85), sparkle(260, 440, 6, "#ffe9a8", 0.85), sparkle(360, 570, 7, "#fff", 0.85), sparkle(150, 666, 6, "#fff6dc", 0.8));
  s.vignette(0.36, "#0c0a2a");
}

/* ================================================================== */
/* 63 — The Penguin Beach                                              */
/* ================================================================== */

function penguin(
  x: number,
  y: number,
  s: number,
  opts: { rot?: number; glasses?: boolean; scarf?: string; beak?: string; belly?: string } = {},
): string {
  const { rot = 0, glasses = false, scarf, beak = "#ffa63a", belly = "#fff6ea" } = opts;
  const body = "#1d2a44";
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})">`;
  // feet
  g += `<ellipse cx="-15" cy="57" rx="13" ry="7" fill="${beak}"/><ellipse cx="15" cy="57" rx="13" ry="7" fill="${beak}"/>`;
  // flippers
  g += `<path d="M-29 4 C-47 14 -48 36 -37 45 C-28 42 -25 24 -21 12 Z" fill="${body}"/>`;
  g += `<path d="M29 4 C47 14 48 36 37 45 C28 42 25 24 21 12 Z" fill="${body}"/>`;
  // body
  g += `<ellipse cx="0" cy="10" rx="35" ry="50" fill="${body}"/>`;
  g += `<ellipse cx="0" cy="16" rx="24" ry="38" fill="${belly}"/>`;
  // head
  g += `<circle cx="0" cy="-40" r="26" fill="${body}"/>`;
  g += `<ellipse cx="0" cy="-34" rx="19" ry="17" fill="${belly}"/>`;
  // beak
  g += `<path d="M-8 -31 L8 -31 L0 -21 Z" fill="${beak}"/><path d="M-5 -29 L5 -29 L0 -24 Z" fill="#ffd08a" opacity="0.6"/>`;
  if (glasses) {
    g += `<rect x="-19" y="-49" width="16" height="13" rx="6" fill="#1a1a2e"/><rect x="3" y="-49" width="16" height="13" rx="6" fill="#1a1a2e"/>`;
    g += `<path d="M-3 -44 L3 -44 M-19 -44 L-26 -47 M19 -44 L26 -47" stroke="#1a1a2e" stroke-width="3" stroke-linecap="round"/>`;
    g += `<path d="M-16 -46 L-10 -46 M6 -46 L12 -46" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>`;
  } else {
    g += `<circle cx="-9" cy="-42" r="3.2" fill="#2a1a2a"/><circle cx="9" cy="-42" r="3.2" fill="#2a1a2a"/><circle cx="-8" cy="-43" r="1.1" fill="#fff"/><circle cx="10" cy="-43" r="1.1" fill="#fff"/>`;
  }
  g += `<circle cx="-15" cy="-31" r="4.4" fill="#ff9a9a" opacity="0.5"/><circle cx="15" cy="-31" r="4.4" fill="#ff9a9a" opacity="0.5"/>`;
  if (scarf) {
    g += `<path d="M-22 -16 Q0 -8 22 -16 L22 -6 Q0 2 -22 -6 Z" fill="${scarf}"/>`;
    g += `<path d="M14 -10 C26 -6 32 6 30 18 C22 12 16 4 12 -4 Z" fill="${scarf}"/>`;
  }
  g += `</g>`;
  return g;
}

export function card63(s: Scene): void {
  const sky = s.lin([
    [0, "#4ec0e8"],
    [0.42, "#8fe0f4"],
    [0.72, "#d4f4f6"],
    [1, "#fff0cc"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(486, 118, 170, "#fff3c0", 0.6, 0.35));
  s.add(`<circle cx="486" cy="118" r="52" fill="#fff6d0" filter="${s.glow(10, 2)}"/>`);
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    s.add(`<line x1="${f(486 + Math.cos(a) * 68)}" y1="${f(118 + Math.sin(a) * 68)}" x2="${f(486 + Math.cos(a) * 86)}" y2="${f(118 + Math.sin(a) * 86)}" stroke="#fff6d0" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`);
  }
  s.add(cloud(118, 148, 220, "#ffffff", 0.92), cloud(340, 190, 170, "#f4fbff", 0.85), cloud(540, 228, 160, "#ffffff", 0.8), cloud(64, 268, 150, "#e8f8ff", 0.7));
  s.add(gull(206, 104, 0.9, "#ffffff", 0.95, 3), gull(258, 84, 0.65, "#ffffff", 0.9, 3), gull(388, 140, 0.7, "#ffffff", 0.9, 3), gull(560, 330, 0.6, "#ffffff", 0.85, 3));

  // ocean
  const sea = s.lin([
    [0, "#1f8cb8"],
    [0.3, "#3fb4d0"],
    [0.72, "#7fd8e2"],
    [1, "#b8f0e8"],
  ]);
  s.add(`<rect x="0" y="318" width="600" height="360" fill="${sea}"/>`);
  s.add(`<rect x="0" y="314" width="600" height="8" fill="#d4f8ff" opacity="0.75"/>`);
  // horizon distant island
  s.add(`<path d="M426 330 C452 310 480 308 506 322 C524 316 548 318 566 330 Z" fill="#5aa8a0" opacity="0.7"/>`);
  s.add(`<path d="M498 318 C506 302 518 302 524 318 Z" fill="#6ab8a8" opacity="0.7"/>`);
  // wave strokes
  for (const [x, y, w, o] of [
    [50, 354, 70, 0.5], [220, 372, 90, 0.45], [420, 352, 76, 0.5], [120, 410, 86, 0.45],
    [330, 426, 100, 0.45], [520, 404, 74, 0.5], [40, 470, 90, 0.5], [250, 480, 80, 0.4],
    [470, 486, 90, 0.45], [150, 540, 110, 0.45], [540, 556, 70, 0.45],
  ] as const) {
    s.add(strokePath(`M${x} ${y} q${w / 4} -8 ${w / 2} 0 t${w / 2} 0`, "#e8fcff", 3.2, `opacity="${o}"`));
  }
  // sparkle glints on water
  s.add(scatter(6301, 30, [20, 340, 580, 560], ["#ffffff", "#d8fbff", "#fff3c0"], 1.4, 3.6, 0.4, 0.9));

  // Iceberg — jagged peaks behind a stepped snow shelf
  const iceBack = s.linAt([[0, "#f8feff"], [0.5, "#d4f2fc"], [1, "#98d6ee"]], 100, 360, 390, 570);
  const iceG = s.linAt([[0, "#ffffff"], [0.4, "#e8faff"], [0.75, "#b4e6f6"], [1, "#68bcde"]], 36, 460, 456, 612);
  s.add(s.halo(240, 516, 252, "#bff4ff", 0.38, 0.42));
  s.add(ellipse(244, 606, 224, 20, "#237fa8", 'opacity="0.38"'));
  // back peaks
  s.add(`<path d="M92 524 L114 452 L136 404 L162 364 L186 418 L204 470 L212 514 Z" fill="${iceBack}"/>`);
  s.add(`<path d="M162 364 L186 418 L204 470 L212 514 L172 508 L146 462 L158 414 Z" fill="#a2daee" opacity="0.72"/>`);
  s.add(strokePath("M162 364 L158 414 L146 462 L172 508", "#ffffff", 4.2, 'opacity="0.85"'));
  s.add(`<path d="M212 502 L238 434 L256 400 L280 446 L292 498 Z" fill="${iceBack}"/>`);
  s.add(`<path d="M256 400 L280 446 L292 498 L264 498 L250 452 Z" fill="#98d4ea" opacity="0.68"/>`);
  s.add(`<path d="M298 514 L328 442 L350 402 L378 430 L398 476 L410 522 Z" fill="${iceBack}"/>`);
  s.add(`<path d="M350 402 L378 430 L398 476 L410 522 L368 518 L342 462 Z" fill="#92d0e8" opacity="0.72"/>`);
  s.add(strokePath("M350 402 L342 462 L368 518", "#ffffff", 4.2, 'opacity="0.85"'));
  s.add(`<path d="M52 552 L74 500 L90 528 L98 572 Z" fill="${iceBack}"/>`);
  // main body
  s.add(`<path d="M32 600 C44 566 62 538 86 512 L110 488 L144 478 L190 468 L240 474 L288 462 L332 470 L372 480 L404 504 L430 544 L458 600 C350 618 132 618 32 600 Z" fill="${iceG}"/>`);
  // facets
  s.add(`<path d="M32 600 L86 512 L110 488 L144 478 L176 530 L128 600 Z" fill="#ffffff" opacity="0.72"/>`);
  s.add(`<path d="M190 468 L240 474 L288 462 L332 470 L372 480 L344 558 L280 544 L240 602 L128 600 L176 530 Z" fill="#d2f0fb" opacity="0.72"/>`);
  s.add(`<path d="M240 474 L288 462 L332 470 L372 480 L404 504 L430 544 L458 600 L344 600 L344 558 Z" fill="#88cce6" opacity="0.76"/>`);
  s.add(`<path d="M86 512 L110 488 L144 478 L176 530 L128 600 L32 600 Z" fill="#b4e4f6" opacity="0.46"/>`);
  s.add(strokePath("M86 512 L110 488 L144 478 L190 468 L240 474 L288 462 L332 470 L372 480 L404 504", "#ffffff", 6.5, 'opacity="0.95"'));
  s.add(strokePath("M190 468 L176 530 L128 600 M288 462 L280 544 L344 600 M372 480 L344 558", "#56a9ca", 3.2, 'opacity="0.55"'));
  s.add(strokePath("M86 512 L128 600 M240 474 L280 544", "#ffffff", 3, 'opacity="0.5"'));
  // snowy terrace where the penguins relax
  s.add(`<path d="M64 516 C132 490 276 486 372 508 C400 518 400 534 372 544 C282 564 132 560 72 542 C50 534 48 522 64 516 Z" fill="#f8feff"/>`);
  s.add(`<path d="M72 542 C132 560 282 564 372 544 C392 536 398 524 392 514 C384 534 356 546 312 550 C236 558 140 552 86 534 Z" fill="#aee0f4" opacity="0.82"/>`);
  s.add(strokePath("M72 520 C140 502 268 500 368 516", "#ffffff", 5, 'opacity="0.95"'));
  // small ice mound for the chick
  s.add(`<path d="M62 566 C74 548 120 548 136 566 C122 576 78 576 62 566 Z" fill="#f4fcff"/>`);
  s.add(`<path d="M66 566 C80 574 118 574 132 566" fill="none" stroke="#a8dcf0" stroke-width="4" opacity="0.7"/>`);

  // waterline foam & ripples around iceberg
  s.add(strokePath("M22 602 C70 590 118 600 166 596 C222 592 274 606 332 598 C386 592 422 602 470 594", "#ffffff", 8, 'opacity="0.92"'));
  s.add(strokePath("M20 615 C86 629 168 625 244 631 C324 637 396 627 478 615", "#d4f8ff", 4.5, 'opacity="0.72"'));
  s.add(strokePath("M62 630 C130 640 196 638 258 644 M318 642 C368 646 412 636 450 630", "#8fe0ec", 3.4, 'opacity="0.7"'));

  // ---- beach sand foreground ----
  s.add(`<path d="M0 672 C90 630 176 650 256 676 C350 706 474 654 600 606 L600 800 L0 800 Z" fill="${s.linAt([[0, "#fff0c4"], [0.4, "#ffe0a4"], [0.78, "#f2c27a"], [1, "#d89a56"]], 0, 620, 0, 800)}"/>`);
  s.add(strokePath("M0 672 C90 630 176 650 256 676 C350 706 474 654 600 606", "#ffffff", 8, 'opacity="0.92"'));
  s.add(strokePath("M0 686 C90 646 176 666 256 692 C350 720 474 668 600 622", "#b8f0ec", 5, 'opacity="0.65"'));
  // sand texture dots
  s.add(scatter(6305, 54, [20, 650, 580, 790], ["#fff6dc", "#e8b46e", "#d8a05a", "#ffffff"], 1.2, 3, 0.35, 0.8));

  // ---- Penguins on the iceberg ----
  // 1) Sunbathing penguin on a striped towel (left)
  s.add(s.halo(198, 486, 92, "#ffe9b8", 0.25, 0.4));
  s.add(`<path d="M78 510 L242 492 L276 530 L108 554 Z" fill="#ff8a9a"/>`);
  for (let i = 0; i < 5; i++) {
    const t = (i + 0.5) / 5;
    const tx = 78 + 164 * t;
    const ty = 510 - 18 * t;
    const bx = 108 + 168 * t;
    const by = 554 - 24 * t;
    s.add(`<path d="M${f(tx)} ${f(ty)} L${f(bx)} ${f(by)}" stroke="#fff3dc" stroke-width="11" opacity="0.9"/>`);
  }
  // little pillow
  s.add(`<g transform="translate(148 478) rotate(-18)">` +
    `<rect x="-32" y="-14" width="64" height="28" rx="12" fill="#fff3dc"/>` +
    `<path d="M-20 -14 C-14 -6 -14 6 -20 14 M16 -14 C22 -6 22 6 16 14" fill="none" stroke="#5fd6d0" stroke-width="4" opacity="0.8"/>` +
    `</g>`);
  s.add(`<g transform="translate(198 500) rotate(-64)">${penguin(0, 0, 0.8, { glasses: true })}</g>`);
  // 2) Standing penguin with swim ring (right)
  s.add(s.halo(352, 478, 82, "#fff3c0", 0.25, 0.4));
  s.add(penguin(352, 474, 0.9, { glasses: true, scarf: "#5fd6d0" }));
  s.add(`<ellipse cx="352" cy="494" rx="44" ry="16" fill="none" stroke="#ff7a8a" stroke-width="15"/>`);
  s.add(`<path d="M327 482 C335 476 345 474 352 474 M370 476 C382 480 390 488 392 496" fill="none" stroke="#fff3dc" stroke-width="15" stroke-linecap="round"/>`);
  s.add(`<ellipse cx="352" cy="494" rx="44" ry="16" fill="none" stroke="#ff4f6a" stroke-width="3" opacity="0.5"/>`);
  s.add(`<ellipse cx="316" cy="488" rx="9" ry="4" fill="#fff" opacity="0.6" transform="rotate(-26 316 488)"/>`);
  // one flipper raised waving
  s.add(`<path d="M398 492 C418 476 424 452 414 436 C402 442 394 458 388 472 Z" fill="#1d2a44"/>`);
  // 3) Smaller penguin with an ice cream (center)
  s.add(penguin(262, 488, 0.64, { glasses: true, scarf: "#ffd166" }));
  s.add(`<g transform="translate(300 482) rotate(8)">` +
    `<path d="M-10 -4 L10 -4 L0 30 Z" fill="#e8a85a"/><path d="M-7 0 L-2 22 M5 -2 L1 18" stroke="#c9853a" stroke-width="2"/>` +
    `<circle cx="0" cy="-12" r="13" fill="#ffb8d0"/><circle cx="-8" cy="-20" r="10" fill="#bff0e0"/><circle cx="8" cy="-20" r="10" fill="#fff3c0"/>` +
    `<path d="M-8 -20 C-6 -28 2 -30 6 -24" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>` +
    `<circle cx="8" cy="-32" r="4.4" fill="#e2555a"/>` +
    `</g>`);
  // 4) tiny chick on the ice mound
  s.add(penguin(98, 540, 0.42, { glasses: true, beak: "#ffb347" }));
  // cold drink on the towel
  s.add(`<g transform="translate(104 524) rotate(-6)">` +
    `<path d="M-9 -14 L9 -14 L6 14 L-6 14 Z" fill="#ffd166" opacity="0.92"/>` +
    `<rect x="-10" y="-16" width="20" height="5" rx="2.5" fill="#fff3dc"/>` +
    `<path d="M2 -16 L12 -38" stroke="#ff7a8a" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M8 -38 C20 -44 28 -36 26 -28 C24 -22 14 -22 10 -28 Z" fill="#ff7a8a"/>` +
    `<circle cx="-3" cy="2" r="3" fill="#ff8a5a" opacity="0.8"/>` +
    `</g>`);
  // little ice flag on the right peak
  s.add(`<path d="M350 404 L350 364" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><path d="M352 366 L384 374 L352 388 Z" fill="#ff8a8a"/>`);
  s.add(star5(350, 358, 9, "#ffd166", 1, -90));

  // ---- Palm tree on right ----
  s.add(`<path d="M548 706 C548 626 524 548 500 462 C490 428 478 396 458 366" fill="none" stroke="#8a5a36" stroke-width="24" stroke-linecap="round"/>`);
  s.add(`<path d="M542 704 C542 626 518 550 494 464 C484 430 472 398 452 368" fill="none" stroke="#c98a54" stroke-width="10" stroke-linecap="round" opacity="0.75"/>`);
  for (let i = 0; i < 8; i++) {
    const t = i / 8;
    const px = 548 - 86 * t - 8 * t * t;
    const py = 706 - 330 * t;
    s.add(`<path d="M${f(px - 12)} ${f(py)} Q${f(px)} ${f(py + 6)} ${f(px + 12)} ${f(py - 4)}" fill="none" stroke="#5f3a22" stroke-width="3" opacity="0.6"/>`);
  }
  // fronds
  const frondCols = ["#1f8a5a", "#2fa86a", "#48c078", "#2a9a62"];
  const frondAngles: Array<[number, number, number, number]> = [
    [-166, 132, 98, 0], [-138, 122, 86, 1], [-108, 118, 82, 2], [-72, 124, 90, 3],
    [-38, 130, 96, 1], [-8, 136, 102, 0], [24, 120, 84, 2], [162, 108, 76, 3],
  ];
  for (const [ang, len, drop, ci] of frondAngles) {
    const rad = (ang * Math.PI) / 180;
    const ex = 458 + Math.cos(rad) * len;
    const ey = 366 + Math.sin(rad) * len * 0.62 + drop * 0.5;
    const mx = 458 + Math.cos(rad) * len * 0.55;
    const my = 366 + Math.sin(rad) * len * 0.4 - 26;
    s.add(`<path d="M458 366 Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)} Q${f(mx + 8)} ${f(my + 38)} 458 366 Z" fill="${frondCols[ci]}"/>`);
    s.add(`<path d="M460 366 Q${f(mx)} ${f(my + 4)} ${f(ex)} ${f(ey)}" fill="none" stroke="#bff4c8" stroke-width="3" opacity="0.45"/>`);
    for (let k = 1; k <= 5; k++) {
      const tt = k / 6;
      const bx = 458 + Math.cos(rad) * len * tt;
      const by = 366 + Math.sin(rad) * len * 0.62 * tt + drop * 0.5 * tt * tt - 22 * Math.sin(tt * Math.PI);
      s.add(`<path d="M${f(bx)} ${f(by)} Q${f(bx + 10)} ${f(by + 22)} ${f(bx + 4)} ${f(by + 38)}" fill="none" stroke="${frondCols[(ci + 1) % 4]}" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`);
    }
  }
  s.add(`<circle cx="450" cy="372" r="12" fill="#8a5a34"/><circle cx="470" cy="376" r="11" fill="#7a4a2a"/><circle cx="458" cy="388" r="10" fill="#9a6a3e"/>`);
  // starfruit / coconut highlight
  s.add(`<circle cx="446" cy="368" r="4" fill="#d8a86a" opacity="0.7"/>`);

  // ---- Beach props ----
  // umbrella left (clean scalloped panels)
  s.add(`<path d="M158 782 C150 706 138 642 126 592" stroke="#c98a54" stroke-width="8" stroke-linecap="round"/>`);
  const apex: Pt = [126, 592];
  const rimPts: Pt[] = [];
  for (let k = 0; k <= 6; k++) {
    const t = k / 6;
    rimPts.push([32 + t * 188, 642 + 20 * Math.sin(t * Math.PI)]);
  }
  const panelCols = ["#ff7a8a", "#fff3dc", "#5fd6d0", "#fff3dc", "#ff7a8a", "#fff3dc"];
  for (let k = 0; k < 6; k++) {
    const [x1, y1] = rimPts[k];
    const [x2, y2] = rimPts[k + 1];
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 + 12;
    s.add(`<path d="M${apex[0]} ${apex[1]} Q${f((apex[0] + x1) / 2 - 4)} ${f((apex[1] + y1) / 2 - 8)} ${f(x1)} ${f(y1)} Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)} Q${f((apex[0] + x2) / 2 + 4)} ${f((apex[1] + y2) / 2 - 8)} ${apex[0]} ${apex[1]} Z" fill="${panelCols[k]}"/>`);
  }
  s.add(strokePath(rimPts.map(([px, py], i) => `${i === 0 ? "M" : "L"}${f(px)} ${f(py)}`).join(" "), "#fff8e8", 3.2, 'opacity="0.65"'));
  s.add(`<circle cx="126" cy="590" r="8" fill="#ffd166"/><path d="M126 582 L126 566" stroke="#c98a54" stroke-width="4" stroke-linecap="round"/>`);
  // beach towel under umbrella
  s.add(`<path d="M56 716 L206 690 L236 744 L84 776 Z" fill="#5fd6d0"/>`);
  s.add(`<path d="M80 711 L108 764 M112 706 L140 757 M146 701 L174 750 M180 696 L208 745" stroke="#fff3dc" stroke-width="8" opacity="0.85"/>`);
  // beach ball
  s.add(s.halo(258, 732, 48, "#fff3c0", 0.3, 0.4));
  s.add(`<circle cx="258" cy="732" r="29" fill="#fff6e6"/>`);
  s.add(`<path d="M258 703 C240 716 238 748 258 761 C278 748 276 716 258 703 Z" fill="#ff7a8a"/>`);
  s.add(`<path d="M231 722 C246 716 270 716 285 722 C280 708 268 704 258 703 C248 704 236 708 231 722 Z" fill="#5fd6d0"/>`);
  s.add(`<path d="M231 742 C246 748 270 748 285 742 C280 756 268 760 258 761 C248 760 236 756 231 742 Z" fill="#ffd166"/>`);
  s.add(`<ellipse cx="246" cy="716" rx="8" ry="5" fill="#fff" opacity="0.65" transform="rotate(-28 246 716)"/>`);
  // surfboard leaning on right
  s.add(`<g transform="translate(556 662) rotate(9)">` +
    `<path d="M0 -112 C26 -84 30 -22 22 42 C18 78 8 98 0 108 C-8 98 -18 78 -22 42 C-30 -22 -26 -84 0 -112 Z" fill="#fff3dc"/>` +
    `<path d="M0 -110 C6 -40 8 40 0 106 C-6 78 -8 30 -8 -30 C-8 -70 -5 -96 0 -110 Z" fill="#ff8a8a"/>` +
    `<path d="M-10 -20 C-4 -22 4 -22 10 -20 M-10 34 C-4 32 4 32 10 34" stroke="#5fd6d0" stroke-width="8" fill="none"/>` +
    `<path d="M0 -112 C26 -84 30 -22 22 42" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.65"/>` +
    `</g>`);
  // shells & starfish & sandals
  s.add(starfish(430, 744, 26, "#ff8a6a", "#ffd0a8", 18, "#a84a4a", false));
  s.add(`<path d="M338 762 C352 746 384 750 386 768 C368 778 346 774 338 762 Z" fill="#ffe0d0"/><path d="M350 760 L362 754 M358 764 L370 756 M366 768 L378 762" stroke="#e89880" stroke-width="2.4" stroke-linecap="round"/>`);
  s.add(`<g transform="translate(478 778) rotate(-16)"><ellipse cx="-14" cy="0" rx="11" ry="22" fill="#5fd6d0"/><ellipse cx="14" cy="4" rx="11" ry="22" fill="#5fd6d0"/><path d="M-18 -16 Q-8 0 -18 16 M10 -12 Q20 4 10 20" fill="none" stroke="#fff3dc" stroke-width="4"/></g>`);
  // tiny sandcastle
  s.add(`<g transform="translate(58 742)">` +
    `<path d="M-28 28 L-24 0 L-14 0 L-14 8 L-4 8 L-4 -2 L6 -2 L6 8 L16 8 L16 0 L26 0 L30 28 Z" fill="#f2c27a"/>` +
    `<path d="M-28 28 L-24 0 L-14 0 L-14 8 L-4 8 L-4 -2 L6 -2 L6 8 L16 8 L16 0 L26 0 L30 28 Z" fill="none" stroke="#c9944e" stroke-width="2.4"/>` +
    `<path d="M-6 28 L-6 14 Q0 8 6 14 L6 28 Z" fill="#b8823e"/>` +
    `<path d="M0 -2 L0 -16" stroke="#c98a54" stroke-width="3"/><path d="M0 -16 L14 -12 L0 -8 Z" fill="#ff7a8a"/>` +
    `</g>`);
  // sunglasses pair & sunscreen on sand
  s.add(`<g transform="translate(328 704) rotate(8)"><rect x="-20" y="-10" width="17" height="13" rx="6" fill="#2a2a44"/><rect x="3" y="-10" width="17" height="13" rx="6" fill="#2a2a44"/><path d="M-3 -5 L3 -5" stroke="#2a2a44" stroke-width="3"/><path d="M-17 -7 L-11 -7 M6 -7 L12 -7" stroke="#fff" stroke-width="2" opacity="0.7" stroke-linecap="round"/></g>`);
  s.add(`<g transform="translate(408 686) rotate(-8)"><rect x="-10" y="-22" width="20" height="32" rx="6" fill="#ffd166"/><rect x="-8" y="-30" width="16" height="10" rx="3" fill="#ff8a8a"/><rect x="-6" y="-10" width="12" height="12" rx="2" fill="#fff6e6"/><path d="M-4 -6 L4 -6" stroke="#ff8a8a" stroke-width="2.4"/></g>`);

  // foreground grass tufts & flowers at sand corners
  s.add(grassTuft(24, 790, 66, "#3f9a62"), grassTuft(590, 782, 74, "#3f9a62"), grassTuft(514, 796, 48, "#2f8a58"));
  s.add(s.halo(230, 456, 100, "#ffffff", 0.2, 0.4));
  s.add(sparkle(142, 310, 8, "#ffffff", 0.95), sparkle(344, 312, 7, "#fff6d0", 0.9), sparkle(556, 420, 6, "#fff", 0.9), sparkle(420, 620, 6, "#fff6dc", 0.85), sparkle(200, 660, 5, "#bff4ff", 0.85));
  s.vignette(0.28, "#083a5a");
}

/* ================================================================== */
/* 64 — The Balloon Race                                               */
/* ================================================================== */

function hotAirBasket(x: number, y: number, w: number, h: number, ropeTopY: number, ropeSpread: number, pilot?: { scarf: string; hat: string }): string {
  let g = "";
  const hw = w / 2;
  g += `<path d="M${f(x - ropeSpread)} ${ropeTopY} L${f(x - hw)} ${y} M${f(x + ropeSpread)} ${ropeTopY} L${f(x + hw)} ${y}" stroke="#f4e0b8" stroke-width="2.2" opacity="0.8"/>`;
  g += `<path d="M${f(x - ropeSpread * 0.4)} ${ropeTopY} L${f(x - hw * 0.45)} ${y} M${f(x + ropeSpread * 0.4)} ${ropeTopY} L${f(x + hw * 0.45)} ${y}" stroke="#f4e0b8" stroke-width="1.8" opacity="0.55"/>`;
  // burner glow
  g += `<ellipse cx="${f(x)}" cy="${f(y - 12)}" rx="22" ry="16" fill="#ffb347" opacity="0.28"/>`;
  g += `<ellipse cx="${f(x)}" cy="${f(y - 10)}" rx="12" ry="11" fill="#ffe08a" opacity="0.35"/>`;
  g += `<path d="M${f(x - 7)} ${f(y - 4)} Q${f(x)} ${f(y - 26)} ${f(x + 7)} ${f(y - 4)} Z" fill="#ffd166" opacity="0.95"/><path d="M${f(x - 3)} ${f(y - 4)} Q${f(x)} ${f(y - 16)} ${f(x + 3)} ${f(y - 4)} Z" fill="#fff6d0"/>`;
  // wicker basket
  g += `<path d="M${f(x - hw)} ${f(y)} L${f(x + hw)} ${f(y)} L${f(x + hw * 0.84)} ${f(y + h)} L${f(x - hw * 0.84)} ${f(y + h)} Z" fill="#b8783e"/>`;
  g += `<path d="M${f(x - hw)} ${f(y)} L${f(x - hw * 0.86)} ${f(y + h)} L${f(x - hw * 0.3)} ${f(y + h)} L${f(x - hw * 0.36)} ${f(y)} Z" fill="#8a5428" opacity="0.7"/>`;
  g += `<path d="M${f(x - hw * 0.9)} ${f(y + h * 0.36)} L${f(x + hw * 0.9)} ${f(y + h * 0.36)} M${f(x - hw * 0.86)} ${f(y + h * 0.68)} L${f(x + hw * 0.86)} ${f(y + h * 0.68)}" stroke="#6a3e1e" stroke-width="2" opacity="0.5"/>`;
  g += `<rect x="${f(x - hw - 3)}" y="${f(y - 5)}" width="${f(w + 6)}" height="8" rx="4" fill="#7a4a24"/>`;
  if (pilot) {
    g += `<circle cx="${f(x - w * 0.08)}" cy="${f(y - 2)}" r="${f(Math.min(10, w * 0.2))}" fill="#ffd8b8"/>`;
    g += `<path d="M${f(x - w * 0.24)} ${f(y - 4)} Q${f(x - w * 0.08)} ${f(y - 22)} ${f(x + w * 0.08)} ${f(y - 4)} Z" fill="${pilot.hat}"/>`;
    g += `<path d="M${f(x - w * 0.28)} ${f(y + 2)} Q${f(x)} ${f(y + 10)} ${f(x + w * 0.12)} ${f(y + 2)} L${f(x + w * 0.1)} ${f(y + 7)} Q${f(x)} ${f(y + 14)} ${f(x - w * 0.28)} ${f(y + 7)} Z" fill="${pilot.scarf}"/>`;
  }
  return g;
}

export function card64(s: Scene): void {
  const sky = s.lin([
    [0, "#6a92d6"],
    [0.26, "#9c9fe4"],
    [0.5, "#e8acc8"],
    [0.72, "#ffc0b0"],
    [1, "#ffe6b8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(6401, 28, [0, 0, 600, 220], ["#fff7d6", "#ffe9a8", "#ffe0ec"], { rMax: 1.8, sparkle: 0.26, sparkleR: 6, oMin: 0.3, oMax: 0.85 }));
  // rising sun
  s.add(s.halo(302, 576, 270, "#fff0c0", 0.65, 0.34));
  s.add(`<circle cx="302" cy="576" r="66" fill="#fff3c8" filter="${s.glow(12, 2)}"/>`);
  s.add(`<circle cx="302" cy="576" r="88" fill="none" stroke="#fff0c0" stroke-width="3" opacity="0.35"/>`);
  s.add(cloud(104, 176, 220, "#f4d0e0", 0.8), cloud(486, 130, 220, "#ffe0d0", 0.78), cloud(316, 276, 160, "#ffd4d8", 0.55), cloud(78, 372, 180, "#e6c0e4", 0.55), cloud(532, 338, 160, "#ffcfc4", 0.58), cloud(520, 436, 150, "#ffd8c8", 0.45), cloud(120, 480, 140, "#f0c8dc", 0.45));
  // birds
  s.add(gull(354, 228, 0.8, "#fff6ec", 0.9, 3), gull(394, 210, 0.55, "#fff6ec", 0.85, 3), gull(72, 282, 0.6, "#fff6ec", 0.85, 3));

  // distant hills & countryside
  s.add(ridge([[0, 600], [90, 566], [190, 586], [300, 556], [420, 584], [520, 562], [600, 578]], "#8fb896", 820, { opacity: 0.85 }));
  s.add(ridge([[0, 636], [120, 606], [250, 626], [390, 596], [520, 622], [600, 608]], s.lin([[0, "#c8d488"], [1, "#8fb87a"]]), 820));
  // patchwork fields (perspective wedges)
  const fields = [
    ["M0 800 L0 646 C70 634 130 642 186 664 L150 800 Z", "#e8c86a"],
    ["M150 800 L186 664 C250 646 316 650 372 676 L390 800 Z", "#9cc47c"],
    ["M390 800 L372 676 C432 650 500 648 600 668 L600 800 Z", "#c8b0dc"],
    ["M250 716 C330 688 430 690 530 720 L600 800 L250 800 Z", "#7fba88"],
    ["M0 714 C70 690 150 696 214 720 L250 800 L0 800 Z", "#d8a078"],
    ["M340 700 C400 682 470 686 520 706 L470 756 C430 738 380 734 330 742 Z", "#e8d48a"],
  ] as const;
  for (const [d, c] of fields) s.add(`<path d="${d}" fill="${c}"/>`);
  // hedge lines / field furrows
  s.add(strokePath("M0 646 C70 634 130 642 186 664 C250 646 316 650 372 676 C432 650 500 648 600 668", "#5a8a5e", 5, 'opacity="0.7"'));
  s.add(strokePath("M186 664 C166 704 154 754 150 800 M372 676 C374 718 380 760 390 800 M54 690 C116 704 150 740 176 790", "#6a9a6a", 3.4, 'opacity="0.55"'));
  s.add(strokePath("M26 758 C100 728 170 722 232 730 M246 744 C320 706 420 704 512 724 M36 738 C84 712 144 708 200 716", "#ffffff", 2.6, 'opacity="0.3"'));
  // winding river
  s.add(`<path d="M334 606 C312 644 372 668 344 706 C320 738 388 762 368 800 L420 800 C430 758 372 740 396 708 C422 672 356 650 368 610 Z" fill="${s.linAt([[0, "#bfe8f0"], [0.5, "#7fc8e4"], [1, "#5aa8d0"]], 0, 606, 0, 800)}"/>`);
  s.add(strokePath("M346 606 C326 644 384 668 358 706 C336 738 398 762 382 800", "#e8fcff", 3.4, 'opacity="0.8"'));
  // mini village
  const houses: Array<[number, number, number, string]> = [
    [124, 622, 1, "#e2554a"], [148, 616, 1.1, "#3f8a9a"], [172, 626, 0.9, "#d98a3a"], [96, 630, 0.8, "#8a5aa8"], [206, 616, 0.85, "#e2554a"],
  ];
  for (const [hx, hy, hs, hc] of houses) {
    s.add(`<g transform="translate(${hx} ${hy}) scale(${hs})"><rect x="-11" y="-14" width="22" height="20" fill="#fff0d8"/><path d="M-15 -14 L0 -28 L15 -14 Z" fill="${hc}"/><rect x="-4" y="-8" width="8" height="14" fill="#c98a54"/><rect x="-8" y="-8" width="4" height="5" fill="#ffd166"/></g>`);
  }
  // church spire
  s.add(`<g transform="translate(150 584)"><rect x="-8" y="-36" width="16" height="44" fill="#fff0dc"/><path d="M-10 -36 L0 -72 L10 -36 Z" fill="#5a6a9a"/><circle cx="0" cy="-36" r="5" fill="#ffd166"/></g>`);
  // trees hedgerow
  const randT = rng(6404);
  for (let i = 0; i < 26; i++) {
    const tx = 10 + randT() * 580;
    const ty = 640 + randT() * 60;
    const tr = 5 + randT() * 5;
    s.add(`<circle cx="${f(tx)}" cy="${f(ty)}" r="${f(tr)}" fill="${i % 3 === 0 ? "#4a8a5a" : "#5f9a62"}"/><rect x="${f(tx - 1.5)}" y="${f(ty + tr - 2)}" width="3" height="${f(tr * 0.5)}" fill="#6a4a2a"/>`);
  }
  // finish gate on the right hillside
  s.add(`<g transform="translate(470 586) rotate(-6)">` +
    `<rect x="-62" y="-2" width="7" height="86" fill="#fff3dc"/><rect x="56" y="-2" width="7" height="86" fill="#fff3dc"/>` +
    `<rect x="-62" y="10" width="7" height="12" fill="#e2554a"/><rect x="-62" y="34" width="7" height="12" fill="#e2554a"/><rect x="-62" y="58" width="7" height="12" fill="#e2554a"/>` +
    `<rect x="56" y="10" width="7" height="12" fill="#e2554a"/><rect x="56" y="34" width="7" height="12" fill="#e2554a"/><rect x="56" y="58" width="7" height="12" fill="#e2554a"/>` +
    `<rect x="-62" y="-4" width="125" height="24" fill="#fff6e6" stroke="#5a3a3a" stroke-width="2.5"/>` +
    [0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
      `<rect x="${-62 + i * 15.6}" y="${-4}" width="15.6" height="12" fill="${i % 2 === 0 ? "#2a2a3a" : "#fff6e6"}"/><rect x="${-62 + i * 15.6}" y="${8}" width="15.6" height="12" fill="${i % 2 === 0 ? "#fff6e6" : "#2a2a3a"}"/>`
    ).join("") +
    `</g>`);
  s.add(s.halo(470, 582, 70, "#ffe9a8", 0.35, 0.4));

  // ---- Patchwork classic balloon (mid) ----
  const patchClip = s.clipRaw(`<path d="M0 -78 C44 -78 68 -46 68 -8 C68 28 30 58 18 74 L-18 74 C-30 58 -68 28 -68 -8 C-68 -46 -44 -78 0 -78 Z"/>`);
  s.add(`<g transform="translate(318 136) scale(0.74)">` +
    `<path d="M0 -78 C44 -78 68 -46 68 -8 C68 28 30 58 18 74 L-18 74 C-30 58 -68 28 -68 -8 C-68 -46 -44 -78 0 -78 Z" fill="#fff3dc"/>` +
    `<g clip-path="${patchClip}">` +
    `<rect x="-70" y="-80" width="50" height="50" fill="#ff8fa3"/><rect x="-20" y="-80" width="46" height="52" fill="#ffd166"/><rect x="26" y="-80" width="48" height="48" fill="#6fd0d8"/>` +
    `<rect x="-70" y="-30" width="44" height="50" fill="#b48cff"/><rect x="-26" y="-28" width="52" height="48" fill="#ff9a6a"/><rect x="26" y="-32" width="50" height="54" fill="#8fd06a"/>` +
    `<rect x="-70" y="20" width="52" height="40" fill="#5fc8d0"/><rect x="-18" y="20" width="40" height="60" fill="#ff8fa3"/><rect x="22" y="22" width="52" height="58" fill="#ffd166"/>` +
    `</g>` +
    `<path d="M-46 -68 C-30 -40 -30 40 -22 74 M0 -78 L0 74 M46 -68 C30 -40 30 40 22 74" fill="none" stroke="#fff6e6" stroke-width="3.4" opacity="0.8"/>` +
    `<path d="M0 -78 C44 -78 68 -46 68 -8 C68 28 30 58 18 74 L-18 74 C-30 58 -68 28 -68 -8 C-68 -46 -44 -78 0 -78 Z" fill="none" stroke="#fff6e6" stroke-width="4"/>` +
    hotAirBasket(0, 100, 34, 24, 76, 20, { scarf: "#ffd166", hat: "#e2554a" }) +
    `</g>`);
  // far small balloons
  s.add(`<g transform="translate(532 122) scale(0.44)">` +
    `<path d="M0 -64 C38 -64 56 -36 56 -6 C56 26 24 52 14 64 L-14 64 C-24 52 -56 26 -56 -6 C-56 -36 -38 -64 0 -64 Z" fill="#8fd0a8"/>` +
    `<path d="M-30 -58 C-12 -20 -12 30 -6 64 L6 64 C12 30 12 -20 30 -58 Z" fill="#fff3dc" opacity="0.8"/>` +
    `<path d="M0 -64 C38 -64 56 -36 56 -6" fill="none" stroke="#fff6e6" stroke-width="4" opacity="0.7"/>` +
    hotAirBasket(0, 86, 28, 20, 66, 16) +
    `</g>`);
  s.add(`<g transform="translate(82 112) scale(0.34)">` +
    `<path d="M0 -64 C38 -64 56 -36 56 -6 C56 26 24 52 14 64 L-14 64 C-24 52 -56 26 -56 -6 C-56 -36 -38 -64 0 -64 Z" fill="#ffb0c8"/>` +
    `<path d="M-24 -58 C-10 -20 -10 30 -4 64 L4 64 C10 30 10 -20 24 -58 Z" fill="#fff3dc" opacity="0.8"/>` +
    hotAirBasket(0, 86, 28, 20, 66, 16) +
    `</g>`);
  s.add(dust(6408, 22, [80, 180], [520, 120], 50, ["#fff6dc", "#ffe0ec"], { rMin: 1, rMax: 2.6, sparkle: 0.3 }));

  // ---- Teapot balloon (big left) ----
  s.add(s.halo(186, 300, 170, "#ffe6b0", 0.3, 0.4));
  s.add(`<g transform="translate(186 286) rotate(-8)">` +
    // spout
    `<path d="M-74 -30 C-102 -34 -124 -52 -138 -84 C-124 -86 -112 -80 -104 -68 C-94 -54 -80 -46 -62 -44 Z" fill="#3fa8b8"/>` +
    `<path d="M-136 -84 C-128 -86 -120 -82 -114 -76" fill="none" stroke="#ffe6a0" stroke-width="5" stroke-linecap="round"/>` +
    // handle
    `<path d="M70 -38 C120 -44 126 38 68 36" fill="none" stroke="#2f8fa8" stroke-width="17" stroke-linecap="round"/>` +
    `<path d="M70 -38 C120 -44 126 38 68 36" fill="none" stroke="#ffe6a0" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
    // teapot body
    `<path d="M-80 4 C-80 -54 -44 -82 0 -82 C44 -82 80 -54 80 4 C80 52 46 76 0 76 C-46 76 -80 52 -80 4 Z" fill="${s.linAt([[0, "#fff6e0"], [0.45, "#ffe2a8"], [1, "#f2b86a"]], -60, -70, 60, 76)}"/>` +
    // teal bands + diamond pattern
    `<path d="M-78 34 C-46 54 46 54 78 34 L72 52 C42 68 -42 68 -72 52 Z" fill="#3fa8b8"/>` +
    `<path d="M-72 -42 C-40 -54 40 -54 72 -42 L78 -28 C40 -40 -40 -40 -78 -28 Z" fill="#3fa8b8" opacity="0.9"/>` +
    `<path d="M-50 -6 L-34 -24 L-18 -6 L-34 12 Z M-16 -4 L0 -22 L16 -4 L0 14 Z M18 -6 L34 -24 L50 -6 L34 12 Z M-34 22 L-18 6 L-2 22 L-18 38 Z M2 22 L18 6 L34 22 L18 38 Z" fill="#ff8fa3" opacity="0.85"/>` +
    // dots & highlights
    `<circle cx="-58" cy="-44" r="4" fill="#fff6e0" opacity="0.8"/><circle cx="58" cy="-44" r="4" fill="#fff6e0" opacity="0.8"/><circle cx="-60" cy="42" r="4" fill="#fff6e0" opacity="0.75"/><circle cx="60" cy="42" r="4" fill="#fff6e0" opacity="0.75"/>` +
    `<path d="M-58 -58 C-42 -70 -16 -76 6 -76" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.65"/>` +
    // lid
    `<path d="M-36 -80 C-30 -102 30 -102 36 -80 Z" fill="#3fa8b8"/>` +
    `<path d="M-34 -84 C-18 -92 18 -92 34 -84" fill="none" stroke="#ffe6a0" stroke-width="4" opacity="0.85"/>` +
    `<circle cx="0" cy="-104" r="11" fill="#ffd166"/><circle cx="-3" cy="-107" r="3" fill="#fff6d0" opacity="0.75"/>` +
    // little rosy cheek & eye decoration? keep object
    hotAirBasket(0, 186, 58, 40, 76, 34, { scarf: "#ff8fa3", hat: "#3fa8b8" }) +
    `</g>`);
  // steam puffs from spout
  s.add(`<circle cx="44" cy="176" r="12" fill="#fff6ec" opacity="0.55"/><circle cx="28" cy="160" r="16" fill="#fff6ec" opacity="0.45"/><circle cx="48" cy="140" r="11" fill="#fff6ec" opacity="0.35"/>`);

  // ---- Mushroom balloon (big right) ----
  s.add(s.halo(438, 268, 160, "#ffd6c0", 0.3, 0.4));
  const capClip = s.clipRaw(`<path d="M-104 12 C-104 -62 -54 -98 8 -98 C68 -98 112 -60 112 12 C74 30 -64 30 -104 12 Z"/>`);
  s.add(`<g transform="translate(436 256) rotate(6)">` +
    // stem
    `<path d="M-32 22 C-26 60 -36 94 -46 124 L38 124 C30 90 24 58 30 22 Z" fill="${s.linAt([[0, "#fff6e6"], [0.55, "#ffe2c8"], [1, "#e8b898"]], -30, 20, 30, 124)}"/>` +
    `<path d="M-16 26 C-13 60 -19 92 -25 120" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
    // window on stem
    `<circle cx="0" cy="76" r="15" fill="#8a5234"/><circle cx="0" cy="76" r="10" fill="${s.radAt([[0, "#fff6d0"], [0.6, "#ffd166"], [1, "#e8933a"]], 0, 76, 13)}"/><path d="M0 66 L0 86 M-10 76 L10 76" stroke="#8a5234" stroke-width="2.4"/>` +
    // gills underside
    `<path d="M-104 12 C-64 34 74 34 112 12 C70 48 -62 48 -104 12 Z" fill="#ffe6c8"/>` +
    `<path d="M-84 18 C-50 32 50 32 88 16 M-58 26 C-30 36 30 36 60 24" fill="none" stroke="#d8a878" stroke-width="2.6" opacity="0.75"/>` +
    // cap
    `<path d="M-104 12 C-104 -62 -54 -98 8 -98 C68 -98 112 -60 112 12 C74 30 -64 30 -104 12 Z" fill="${s.linAt([[0, "#ff8072"], [0.55, "#e8545a"], [1, "#c83a4e"]], -60, -90, 60, 24)}"/>` +
    `<g clip-path="${capClip}">` +
    `<ellipse cx="-48" cy="-40" rx="21" ry="16" fill="#fff3dc" transform="rotate(-20 -48 -40)"/>` +
    `<ellipse cx="18" cy="-62" rx="24" ry="18" fill="#fff3dc" transform="rotate(12 18 -62)"/>` +
    `<ellipse cx="70" cy="-28" rx="18" ry="14" fill="#fff3dc" transform="rotate(24 70 -28)"/>` +
    `<ellipse cx="-10" cy="-12" rx="16" ry="12" fill="#fff3dc"/>` +
    `<ellipse cx="-84" cy="0" rx="12" ry="9" fill="#fff3dc"/><ellipse cx="98" cy="4" rx="13" ry="10" fill="#fff3dc"/>` +
    `<path d="M-74 -74 C-52 -88 -24 -94 2 -94" fill="none" stroke="#ffb8a8" stroke-width="8" stroke-linecap="round" opacity="0.55"/>` +
    `</g>` +
    `<path d="M-104 12 C-104 -62 -54 -98 8 -98 C68 -98 112 -60 112 12" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.6"/>` +
    hotAirBasket(0, 178, 54, 38, 124, 30, { scarf: "#ffd166", hat: "#3fa8b8" }) +
    `</g>`);

  // wind motion lines & race pennants
  s.add(strokePath("M36 292 C20 296 8 298 -6 296 M40 316 C22 320 10 322 -4 320", "#fff6e8", 3.4, 'opacity="0.65"'));
  s.add(strokePath("M300 336 C282 340 266 340 250 336 M314 358 C294 362 278 362 262 358", "#fff6e8", 3.2, 'opacity="0.55"'));
  s.add(strokePath("M568 260 C584 262 594 262 606 260 M560 284 C578 288 592 288 606 286", "#fff6e8", 3.2, 'opacity="0.6"'));
  // trailing ribbon banners from baskets
  s.add(`<path d="M158 494 C130 498 108 490 86 502 C108 506 132 510 158 504 Z" fill="#ff8fa3"/>`);
  s.add(`<path d="M424 478 C400 484 382 480 366 492 C384 496 404 496 424 490 Z" fill="#5fd6d0"/>`);
  s.add(`<path d="M196 494 C222 500 246 494 268 504 C246 508 222 510 196 504 Z" fill="#ffd166" opacity="0.9"/>`);
  // confetti & sparkles
  s.add(scatter(6414, 44, [30, 60, 570, 540], ["#fff6dc", "#ff9fb8", "#8fe8f0", "#ffd166", "#c9a0ff"], 1.8, 4.2, 0.5, 0.95));
  s.add(sparkle(300, 80, 9, "#fff6dc", 0.95), sparkle(58, 206, 8, "#ffe9a8", 0.9), sparkle(560, 388, 7, "#fff", 0.9), sparkle(238, 128, 6, "#ffd6e8", 0.85), sparkle(408, 396, 7, "#fff6dc", 0.85), sparkle(146, 420, 6, "#ffe9a8", 0.85));
  // foreground flowers bottom corners
  s.add(grassTuft(20, 800, 64, "#3f8a5a"), grassTuft(88, 802, 46, "#357a52"), grassTuft(566, 800, 68, "#3f8a5a"), grassTuft(506, 804, 44, "#357a52"));
  s.add(wildflower(46, 790, 66, 12, "#fff3dc", "#ffd166", "#2f6a4a", 7, -4), wildflower(104, 798, 48, 10, "#ff9fb8", "#ffe08a", "#2f6a4a", 6, 4), wildflower(556, 794, 62, 12, "#ffd166", "#e2554a", "#2f6a4a", 7, 4), wildflower(592, 790, 50, 10, "#c9b8ff", "#ffe08a", "#2f6a4a", 6, -4));
  s.vignette(0.3, "#1a1a4a");
}

/* ================================================================== */
/* 65 — The Secret Treehouse                                           */
/* ================================================================== */

function hangingLantern(x: number, y: number, s: number, cordTop: number, hue = "#ffd166"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">` +
    `<path d="M0 ${f((cordTop - y) / s)} L0 -18" stroke="#c8b080" stroke-width="2.4" opacity="0.8"/>` +
    `<path d="M-12 -16 L12 -16 L9 -26 L-9 -26 Z" fill="#8a5a2a"/>` +
    `<path d="M-13 -16 C-17 -4 -14 10 0 14 C14 10 17 -4 13 -16 Z" fill="${hue}" opacity="0.92"/>` +
    `<path d="M-8 -12 C-11 -2 -9 6 0 9 C9 6 11 -2 8 -12 Z" fill="#fff8d8"/>` +
    `<path d="M-14 4 L14 4" stroke="#8a5a2a" stroke-width="2" opacity="0.6"/>` +
    `<path d="M-12 12 L12 12 L8 19 L-8 19 Z" fill="#8a5a2a"/>` +
    `</g>`
  );
}

export function card65(s: Scene): void {
  const sky = s.lin([
    [0, "#1f6f8e"],
    [0.28, "#4a98a8"],
    [0.54, "#8fc4b4"],
    [0.78, "#f0d49c"],
    [1, "#ffd08a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(492, 446, 230, "#fff0c0", 0.65, 0.34));
  s.add(`<circle cx="492" cy="446" r="50" fill="#fff4cf" filter="${s.glow(12, 2)}"/>`);
  s.add(cloud(124, 196, 230, "#f4e4cc", 0.58), cloud(486, 148, 210, "#f2d8bc", 0.52), cloud(306, 96, 160, "#cfe0d4", 0.42), cloud(70, 356, 160, "#f4dcb8", 0.45));
  s.add(gull(160, 128, 0.8, "#fff6e8", 0.9, 3), gull(204, 108, 0.55, "#fff6e8", 0.85, 3), gull(546, 244, 0.62, "#fff6e8", 0.85, 3));
  // distant sea & islands
  s.add(`<rect x="0" y="486" width="600" height="76" fill="${s.lin([[0, "#3f8fa2"], [0.5, "#5faab0"], [1, "#8ac4b8"]])}"/>`);
  s.add(ridge([[0, 492], [70, 470], [150, 486], [230, 466], [300, 486], [370, 474], [440, 488], [520, 468], [600, 486]], "#2f6f82", 560, { opacity: 0.85 }));
  s.add(`<path d="M40 484 C64 462 96 462 122 484 Z" fill="#387a88" opacity="0.8"/>`);
  s.add(`<path d="M64 498 L64 474 L82 490 L64 492 Z" fill="#fff6e6" opacity="0.85"/><path d="M62 498 L62 472 L48 490 Z" fill="#ffe9c8" opacity="0.8"/><path d="M44 500 L86 500 L80 505 L50 505 Z" fill="#5a3a2a" opacity="0.8"/>`);
  for (const [wx, wy, ww] of [[120, 512, 46], [252, 526, 60], [410, 508, 50], [520, 532, 44], [330, 542, 38]] as const) {
    s.add(strokePath(`M${wx} ${wy} q${ww / 4} -4 ${ww / 2} 0 t${ww / 2} 0`, "#d8f4ec", 2.6, 'opacity="0.65"'));
  }
  // distant shore
  s.add(ridge([[0, 552], [120, 536], [260, 552], [420, 534], [600, 550]], "#3f7a6a", 820, { opacity: 0.9 }));

  // ---- Canopy back layers ----
  s.add(foliageCluster(122, 250, 158, ["#1d4a42", "#245c4a", "#2c6e52"], 651, 17));
  s.add(foliageCluster(262, 128, 148, ["#215444", "#2a6a50", "#357c58"], 652, 16));
  s.add(foliageCluster(428, 120, 146, ["#1f5242", "#2a6a50", "#358058"], 653, 16));
  s.add(foliageCluster(548, 232, 132, ["#1d4a42", "#25604c", "#2e7054"], 654, 14));
  s.add(foliageCluster(54, 408, 108, ["#215444", "#2a6a50", "#357c58"], 655, 12));
  s.add(foliageCluster(572, 410, 96, ["#1f5242", "#2a6a50", "#357c58"], 656, 11));
  s.add(foliageCluster(150, 170, 100, ["#3a7c58", "#4c9460", "#62aa68", "#7fbc74"], 657, 12));
  s.add(foliageCluster(360, 104, 96, ["#3a7c58", "#4c9460", "#62aa68", "#7cba72"], 658, 12));
  s.add(foliageCluster(502, 184, 84, ["#367656", "#488e5e", "#62a868"], 659, 10));
  s.add(foliageCluster(70, 336, 66, ["#3f8260", "#549c66", "#70b270"], 660, 8));
  // leaf details & golden rim
  const randL = rng(6565);
  for (let i = 0; i < 34; i++) {
    const lx = 24 + randL() * 556;
    const ly = 60 + randL() * 360;
    if (lx > 236 && lx < 482 && ly > 250 && ly < 430) continue;
    const ll = 14 + randL() * 16;
    s.add(leaf(lx, ly, ll, randL() * 360, pick(randL, ["#6fae6a", "#8fc478", "#b4d488", "#4f9560"]), "#d8e8a8"));
  }
  for (const [lx, ly, lr] of [[92, 176, 5], [168, 132, 6], [286, 88, 5], [392, 96, 6], [474, 128, 5], [566, 200, 5]] as const) {
    s.add(s.halo(lx, ly, lr * 5, "#ffe9a8", 0.45, 0.4), dot(lx, ly, lr * 0.6, "#fff3c4", 0.9));
  }

  // ---- Giant tree trunk & limbs ----
  const bark = s.linAt([[0, "#b87648"], [0.35, "#8a5436"], [0.72, "#5f3a28"], [1, "#3c2218"]], 180, 400, 330, 800);
  s.add(`<path d="M178 800 C196 704 220 616 238 528 C242 496 238 460 222 412 L256 402 C272 452 278 494 282 538 C304 492 336 448 380 414 L402 432 C362 466 330 512 314 566 C302 632 306 716 320 800 Z" fill="${bark}"/>`);
  // roots
  s.add(`<path d="M178 800 C150 760 112 744 62 754 C108 764 142 782 158 800 Z" fill="#4a2c1e"/><path d="M320 800 C356 762 398 748 456 762 C410 770 368 784 344 800 Z" fill="#42261a"/>`);
  // bark texture
  s.add(strokePath("M216 780 C226 700 244 620 252 544 C256 500 252 462 240 428", "#3e2418", 4.5, 'opacity="0.55"'));
  s.add(strokePath("M258 790 C264 706 274 628 286 574 C298 522 328 478 368 444", "#3e2418", 4, 'opacity="0.5"'));
  s.add(strokePath("M236 760 C242 690 256 620 262 572", "#e0a070", 3, 'opacity="0.35"'));
  s.add(strokePath("M276 770 C280 700 290 640 300 598", "#d89464", 2.6, 'opacity="0.3"'));
  s.add(ellipse(270, 640, 14, 22, "#3a2216", 'opacity="0.55"'), ellipse(270, 640, 8, 13, "#2a1810", 'opacity="0.6"'));
  s.add(ellipse(242, 720, 10, 16, "#3a2216", 'opacity="0.45"'));
  // big branch supporting ship & upper branches
  s.add(`<path d="M280 574 C338 540 424 524 510 512 C528 510 536 524 520 534 C442 548 360 566 302 616 Z" fill="#5f3a28"/>`);
  s.add(`<path d="M278 566 C340 532 424 518 508 508" fill="none" stroke="#b87848" stroke-width="4" opacity="0.55"/>`);
  s.add(`<path d="M246 476 C220 430 184 392 142 366 L152 346 C202 372 242 416 270 462 Z" fill="#6a402c"/>`);
  s.add(`<path d="M276 518 C308 470 348 436 400 414 L406 430 C360 452 322 486 290 532 Z" fill="#5f3a28"/>`);
  // branch leaves
  s.add(foliageCluster(142, 352, 64, ["#2a6a50", "#3a8258", "#4f9a62"], 661, 9));
  s.add(foliageCluster(404, 414, 50, ["#2a6a50", "#3a8258", "#549c66"], 662, 7));
  // hanging vines
  s.add(strokePath("M168 362 C158 412 176 446 164 494", "#3f7a52", 3.4), strokePath("M182 372 C190 420 174 452 186 486", "#4f9460", 2.8));
  s.add(leaf(160, 404, 16, 140, "#6fae6a", "#c8e098"), leaf(176, 434, 15, 30, "#5a9e64", "#c8e098"), leaf(166, 468, 15, 160, "#6fae6a", "#c8e098"), leaf(184, 452, 14, 20, "#7fba70", "#c8e098"));
  s.add(strokePath("M532 448 C528 492 546 520 534 560", "#3f7a52", 3.2), leaf(538, 492, 15, 35, "#6fae6a", "#c8e098"), leaf(530, 526, 15, 145, "#5a9e64", "#c8e098"), leaf(540, 548, 13, 40, "#7fba70", "#c8e098"));

  // ---- The ship-treehouse ----
  s.add(s.halo(406, 430, 190, "#ffd98a", 0.22, 0.42));
  const hullWood = s.linAt([[0, "#e2a066"], [0.35, "#c47c44"], [0.72, "#935228"], [1, "#5e3019"]], 270, 390, 480, 530);
  const hullDark = "#5e3019";
  const brassG = s.linAt([[0, "#fff0b0"], [0.5, "#e8b450"], [1, "#a86a28"]], 0, 0, 0, 1);
  // hull
  s.add(`<path d="M244 428 L302 428 C360 418 446 408 520 390 L548 382 C552 430 526 486 474 512 C416 538 336 534 294 506 C266 486 252 456 244 428 Z" fill="${hullWood}"/>`);
  s.add(`<path d="M252 444 C330 470 446 462 540 406 C548 430 530 474 478 502 C420 528 340 524 298 498 C274 482 260 462 252 444 Z" fill="#5e3019" opacity="0.35"/>`);
  // plank lines
  s.add(strokePath("M262 452 C344 480 450 466 536 414", "#6a3a20", 3.2, 'opacity="0.6"'));
  s.add(strokePath("M282 484 C356 504 448 492 516 448", "#6a3a20", 3, 'opacity="0.55"'));
  s.add(strokePath("M310 512 C370 526 440 514 492 478", "#55301c", 2.8, 'opacity="0.5"'));
  s.add(strokePath("M268 434 C350 446 452 432 534 398", "#ffe0b0", 3.4, 'opacity="0.45"'));
  // wooden sheer stripe at deck
  s.add(`<path d="M244 428 L302 428 C360 418 446 408 520 390 L548 382 L546 396 C480 414 380 430 300 440 L248 440 Z" fill="#8a4a26"/>`);
  s.add(strokePath("M250 434 C360 426 460 410 542 388", "#f4c890", 2.6, 'opacity="0.6"'));
  // portholes
  for (const [px, py] of [[342, 470], [420, 468]] as const) {
    s.add(s.halo(px, py, 38, "#ffd166", 0.5, 0.4));
    s.add(`<circle cx="${px}" cy="${py}" r="18" fill="${brassG}"/><circle cx="${px}" cy="${py}" r="12" fill="${s.radAt([[0, "#fff6c8"], [0.55, "#ffd166"], [1, "#e8903a"]], px, py, 15)}"/>`);
    s.add(`<path d="M${px - 12} ${py} L${px + 12} ${py} M${px} ${py - 12} L${px} ${py + 12}" stroke="#8a5a24" stroke-width="2.6"/>`);
    s.add(`<circle cx="${px - 6}" cy="${py - 7}" r="2.6" fill="#fff" opacity="0.75"/>`);
  }
  // stern cabin
  s.add(`<rect x="280" y="370" width="88" height="58" rx="4" fill="${s.linAt([[0, "#b86c3e"], [1, "#7a4224"]], 280, 370, 368, 428)}"/>`);
  s.add(`<path d="M270 372 L324 340 L378 372 Z" fill="${s.linAt([[0, "#e2705a"], [0.6, "#c04a4a"], [1, "#8a2f3a"]], 280, 340, 370, 372)}"/>`);
  s.add(`<path d="M270 372 L324 340 L378 372" fill="none" stroke="#ffd0b0" stroke-width="4" opacity="0.5"/>`);
  s.add(`<path d="M286 376 L324 350 L362 376" fill="none" stroke="#8a2f3a" stroke-width="2.6" opacity="0.45"/>`);
  s.add(s.halo(324, 398, 44, "#ffd166", 0.5, 0.4));
  s.add(`<rect x="309" y="384" width="30" height="30" rx="5" fill="#4a2a18"/><rect x="313" y="388" width="22" height="22" rx="3" fill="${s.lin([[0, "#fff6c8"], [1, "#ffb84a"]])}"/>`);
  s.add(`<path d="M324 388 L324 410 M313 399 L335 399" stroke="#5a321c" stroke-width="2.6"/>`);
  s.add(`<path d="M280 370 L280 428 M368 370 L368 428" stroke="#5a3018" stroke-width="3" opacity="0.5"/>`);
  s.add(`<path d="M288 404 C296 412 296 420 292 428 M356 388 C348 394 344 408 348 418" fill="none" stroke="#5a3018" stroke-width="2" opacity="0.45"/>`);
  // prow scroll ornament
  s.add(strokePath("M520 390 C534 378 550 380 552 394 C554 408 538 414 530 402 C526 394 534 388 542 392", "#e0a64a", 5.4));
  // bowsprit
  s.add(strokePath("M526 394 L578 362", "#8a5434", 7));
  // deck railing
  s.add(strokePath("M398 414 C440 404 484 396 522 388", "#7a4424", 4.4));
  for (const [rx, ry] of [[382, 418], [414, 412], [446, 406], [478, 400], [510, 394]] as const) {
    s.add(`<path d="M${rx} ${ry} L${rx} ${ry - 20}" stroke="#8a5434" stroke-width="4" stroke-linecap="round"/>`);
  }
  s.add(strokePath("M382 398 C428 388 474 380 510 374", "#a86a3e", 3.6));
  // mast
  const mastG = s.linAt([[0, "#e2a066"], [0.5, "#a86a3c"], [1, "#6a3c20"]], 0, 0, 1, 0);
  s.add(`<rect x="402" y="160" width="13" height="262" rx="4" fill="${mastG}"/>`);
  s.add(`<circle cx="408.5" cy="158" r="8" fill="${brassG}"/>`);
  // rigging ropes
  s.add(`<path d="M408 168 L300 424 M408 168 L536 388 M408 214 L520 390" fill="none" stroke="#f0dcb8" stroke-width="2" opacity="0.65"/>`);
  // crow's nest small platform
  s.add(`<path d="M392 204 L426 204 L420 224 L398 224 Z" fill="#8a5434"/><rect x="388" y="198" width="42" height="7" rx="3" fill="#b87844"/>`);
  // main sail
  const sailGrad = s.linAt([[0, "#fff6e0"], [0.45, "#ffe8c0"], [1, "#e8c088"]], 414, 220, 512, 380);
  s.add(`<path d="M416 224 C462 238 502 286 518 360 C476 378 442 384 416 382 Z" fill="${sailGrad}"/>`);
  s.add(`<path d="M416 224 C438 232 460 248 478 268 C454 288 442 320 438 382 L416 382 Z" fill="#ff8a6a" opacity="0.82"/>`);
  s.add(`<path d="M416 270 C448 280 484 302 506 344 L500 360 C474 320 446 300 416 290 Z" fill="#fff6e0" opacity="0.55"/>`);
  s.add(`<path d="M416 224 C462 238 502 286 518 360 C476 378 442 384 416 382 Z" fill="none" stroke="#b88048" stroke-width="3.4"/>`);
  s.add(strokePath("M440 244 C460 284 468 332 466 380 M478 284 C492 316 500 344 504 362", "#c89458", 2.4, 'opacity="0.55"'));
  // boom
  s.add(`<path d="M412 384 L520 362" stroke="#7a4424" stroke-width="6" stroke-linecap="round"/>`);
  // jib sail
  s.add(`<path d="M414 246 C462 286 506 334 544 384 C512 388 472 382 422 370 Z" fill="${s.linAt([[0, "#fff6e4"], [1, "#f2d8a8"]], 414, 246, 540, 384)}" opacity="0.96"/>`);
  s.add(`<path d="M422 270 C466 306 506 346 532 378 L512 378 C480 342 448 312 418 290 Z" fill="#5fc8c8" opacity="0.75"/>`);
  s.add(`<path d="M414 246 C462 286 506 334 544 384 C512 388 472 382 422 370 Z" fill="none" stroke="#b88048" stroke-width="3"/>`);
  // flag pennant
  s.add(`<path d="M410 150 C442 138 474 156 506 142 C482 166 448 172 410 166 Z" fill="#ff7a6a"/>`);
  s.add(star5(426, 156, 7, "#ffe9a8", 0.95, -90));
  s.add(strokePath("M408 144 L408 166", "#8a5434", 4.4));
  // anchor from bow
  s.add(strokePath("M508 500 C512 520 510 538 508 552", "#f0dcb8", 2.8));
  s.add(`<g transform="translate(508 558)"><circle cx="0" cy="-10" r="7" fill="none" stroke="#4a4a5a" stroke-width="4"/><path d="M0 -4 L0 22 M-16 8 C-14 22 14 22 16 8 M-20 12 L-12 2 M20 12 L12 2" fill="none" stroke="#4a4a5a" stroke-width="5" stroke-linecap="round"/></g>`);

  // rope ladder
  s.add(strokePath("M284 440 C270 502 250 566 232 638", "#e8d4ac", 3.6));
  s.add(strokePath("M300 442 C286 506 268 570 252 644", "#e8d4ac", 3.6));
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.6) / 10;
    const lx1 = 284 - 52 * t;
    const ly1 = 440 + 198 * t;
    const lx2 = 300 - 48 * t;
    const ly2 = 442 + 202 * t;
    s.add(`<path d="M${f(lx1)} ${f(ly1)} L${f(lx2)} ${f(ly2)}" stroke="#a87444" stroke-width="5" stroke-linecap="round"/>`);
  }

  // children on deck
  s.add(tinyPerson(380, 392, 0.9, "#ffd166", "#e2554a"));
  s.add(`<path d="M392 368 C408 360 420 354 432 350" fill="none" stroke="#ffd166" stroke-width="7" stroke-linecap="round"/><circle cx="433" cy="349" r="4.5" fill="#ffd8b8"/>`);
  s.add(tinyPerson(456, 378, 0.94, "#3fb0b0", "#ff8a5a"));
  // telescope
  s.add(`<g transform="translate(468 352) rotate(-22)">` +
    `<rect x="-8" y="-6" width="46" height="12" rx="4" fill="${brassG}"/>` +
    `<rect x="38" y="-10" width="26" height="20" rx="5" fill="${brassG}"/>` +
    `<ellipse cx="64" cy="0" rx="4" ry="10" fill="#8fe8f4"/><ellipse cx="63" cy="-3" rx="1.6" ry="4" fill="#fff"/>` +
    `<rect x="-14" y="-4" width="10" height="8" rx="3" fill="#8a5a24"/>` +
    `</g>`);
  s.add(`<path d="M466 366 C474 362 480 356 484 350" fill="none" stroke="#3fb0b0" stroke-width="7" stroke-linecap="round"/>`);
  // hanging lanterns
  s.add(s.halo(226, 342, 46, "#ffd166", 0.55, 0.4));
  s.add(hangingLantern(226, 336, 1.05, 302));
  s.add(s.halo(548, 426, 46, "#ffd166", 0.55, 0.4));
  s.add(hangingLantern(548, 420, 0.95, 390));
  s.add(s.halo(300, 330, 40, "#ffd166", 0.45, 0.4));
  s.add(hangingLantern(300, 324, 0.88, 280));

  // foreground foliage & flowers framing bottom
  s.add(foliageCluster(44, 772, 120, ["#1f5044", "#2a6a52", "#3a8258", "#4f9a62"], 663, 13));
  s.add(foliageCluster(566, 780, 116, ["#1f5044", "#2a6a52", "#3a8258", "#4f9a62"], 664, 12));
  s.add(foliageCluster(104, 742, 78, ["#4c9460", "#62aa68", "#7cba72", "#9cc878"], 665, 9));
  s.add(foliageCluster(510, 748, 74, ["#4c9460", "#62aa68", "#7cba72", "#9cc878"], 666, 9));
  s.add(leaf(24, 720, 46, -38, "#3a8258", "#b8e0a8"), leaf(86, 800, 42, -70, "#2f7050", "#b8e0a8"), leaf(566, 720, 46, -142, "#3a8258", "#b8e0a8"), leaf(518, 800, 42, -108, "#2f7050", "#b8e0a8"));
  const flowers65: Array<[number, number, number, string, string, number, number]> = [
    [56, 756, 76, "#fff3dc", "#ffd166", 7, -6],
    [100, 786, 58, "#ff9fb8", "#ffe08a", 6, 4],
    [520, 782, 66, "#ffd166", "#e2554a", 7, -4],
    [568, 772, 58, "#fff3dc", "#ffd166", 6, 6],
    [480, 790, 48, "#c9b8ff", "#ffe08a", 6, -3],
    [156, 800, 46, "#ffd6e0", "#ffd166", 6, 3],
  ];
  for (const [fx, fy, fh, petal, cen, np, lean] of flowers65) {
    s.add(wildflower(fx, fy, fh, 16, petal, cen, "#2a5a44", np, lean));
  }
  s.add(grassTuft(22, 798, 54, "#2a5a44"), grassTuft(580, 800, 56, "#2a5a44"), grassTuft(430, 800, 44, "#2a5a44"));
  // little mushrooms at trunk base
  s.add(`<g transform="translate(232 770)"><rect x="-6" y="-18" width="12" height="20" rx="4" fill="#f4e0c8"/><path d="M-20 -16 C-16 -36 16 -36 20 -16 Z" fill="#e2554a"/><circle cx="-8" cy="-25" r="3.4" fill="#fff3d8"/><circle cx="7" cy="-22" r="2.8" fill="#fff3d8"/></g>`);
  s.add(`<g transform="translate(262 786) scale(0.7)"><rect x="-6" y="-18" width="12" height="20" rx="4" fill="#f4e0c8"/><path d="M-20 -16 C-16 -36 16 -36 20 -16 Z" fill="#e2554a"/><circle cx="-7" cy="-25" r="3.4" fill="#fff3d8"/></g>`);
  // falling leaves, fireflies, sparkles
  s.add(scatter(6520, 22, [120, 260, 520, 720], ["#ffd166", "#9cc878", "#ffb08a", "#fff3c4"], 2, 4.6, 0.45, 0.9));
  for (const [fx, fy, fr] of [[86, 604, 2.6], [164, 568, 2.2], [476, 610, 2.4], [544, 560, 2], [336, 660, 2], [404, 640, 2.2], [42, 512, 2]] as const) {
    s.add(s.halo(fx, fy, fr * 5, "#ffe08a", 0.6, 0.4), dot(fx, fy, fr, "#fff6c8", 0.95));
  }
  s.add(sparkle(150, 250, 8, "#fff3cf", 0.9), sparkle(520, 190, 8, "#ffe9a8", 0.9), sparkle(312, 60, 7, "#fff", 0.85), sparkle(566, 300, 6, "#ffe9a8", 0.8), sparkle(112, 454, 6, "#fff6dc", 0.85), sparkle(462, 594, 6, "#fff3cf", 0.85));
  s.vignette(0.36, "#061a26");
}

/* ================================================================== */
/* 66 — The Comet Fish                                                 */
/* ================================================================== */

function cometTail(
  s: Scene,
  tailX: number,
  tailY: number,
  fromX: number,
  fromY: number,
  len: number,
  bend: number,
  c1: string,
  c2: string,
  c3: string,
  seed: number,
  glowId: string,
): string {
  // quadratic centerline with perpendicular bow
  const mx = (tailX + fromX) / 2;
  const my = (tailY + fromY) / 2;
  const dx = fromX - tailX;
  const dy = fromY - tailY;
  const dl = Math.hypot(dx, dy) || 1;
  const nx = -dy / dl;
  const ny = dx / dl;
  const cx = mx + nx * bend;
  const cy = my + ny * bend;
  const grad = s.linAt([[0, c1, 0.95], [0.45, c2, 0.72], [1, c3, 0]], tailX, tailY, fromX, fromY);
  const grad2 = s.linAt([[0, "#ffffff", 0.85], [0.5, c2, 0.6], [1, c3, 0]], tailX, tailY, fromX, fromY);
  const ribbon = (widthScale: number, fill: string, bendOff: number, alpha = 1): string => {
    const N = 8;
    const left: Pt[] = [];
    const right: Pt[] = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const omt = 1 - t;
      const px = omt * omt * tailX + 2 * omt * t * (cx + nx * bendOff) + t * t * fromX;
      const py = omt * omt * tailY + 2 * omt * t * (cy + ny * bendOff) + t * t * fromY;
      const tx = 2 * omt * (cx + nx * bendOff - tailX) + 2 * t * (fromX - cx - nx * bendOff);
      const ty = 2 * omt * (cy + ny * bendOff - tailY) + 2 * t * (fromY - cy - ny * bendOff);
      const tl = Math.hypot(tx, ty) || 1;
      const pnx = -ty / tl;
      const pny = tx / tl;
      const w = len * widthScale * Math.sin(Math.PI * Math.pow(t, 0.62)) * (1 - 0.25 * t) + 1.2;
      left.push([px + pnx * w, py + pny * w]);
      right.push([px - pnx * w, py - pny * w]);
    }
    const pts: Pt[] = [...left, ...right.reverse()];
    const d = smoothPath(pts, 0.35) + " Z";
    return `<path d="${d}" fill="${fill}"${alpha < 1 ? ` opacity="${f(alpha)}"` : ""}/>`;
  };
  let out = "";
  out += `<g filter="${glowId}">${ribbon(0.115, grad, 0, 0.95)}</g>`;
  out += ribbon(0.055, grad, -len * 0.17, 0.9);
  out += ribbon(0.045, grad2, len * 0.14, 0.85);
  out += strokePath(`M${f(tailX)} ${f(tailY)} Q${f(cx)} ${f(cy)} ${f(fromX)} ${f(fromY)}`, "#ffffff", 3.2, 'opacity="0.5"');
  // sparks along the tail
  const sparkCols = [c1, c2, "#ffffff", "#ffe9a8"];
  out += dust(seed, 17, [fromX, fromY], [tailX, tailY], len * 0.42, sparkCols, { rMin: 1.4, rMax: 3.8, sparkle: 0.42, oMin: 0.5, oMax: 1 });
  const rand = rng(seed + 7);
  for (let i = 0; i < 5; i++) {
    const t = 0.14 + rand() * 0.82;
    const omt = 1 - t;
    const px = omt * omt * tailX + 2 * omt * t * cx + t * t * fromX + (rand() - 0.5) * len * 0.42;
    const py = omt * omt * tailY + 2 * omt * t * cy + t * t * fromY + (rand() - 0.5) * len * 0.26;
    out += sparkle(px, py, 5 + rand() * 7, pick(rand, sparkCols), 0.65 + rand() * 0.35, rand() * 45);
  }
  return out;
}

function cometFish(
  s: Scene,
  x: number,
  y: number,
  len: number,
  rot: number,
  palette: { body: string; body2: string; body3: string; fin: string; belly: string; stripe: string; t1: string; t2: string; t3: string },
  fromX: number,
  fromY: number,
  bend: number,
  seed: number,
  glowId: string,
  tailW = 1,
): string {
  const rad = (rot * Math.PI) / 180;
  const tx = x + Math.cos(rad) * (-52 * (len / 100));
  const ty = y + Math.sin(rad) * (-52 * (len / 100));
  const bodyG = s.lin([[0, palette.body], [0.5, palette.body2], [1, palette.body3]]);
  let out = "";
  out += s.halo(x, y, len * 1.25, palette.body2, 0.32, 0.42);
  out += cometTail(s, tx, ty, fromX, fromY, len * tailW, bend, palette.t1, palette.t2, palette.t3, seed, glowId);
  // outer glow of fish
  out += `<g filter="${glowId}">${fish(x, y, len, bodyG, palette.fin, { belly: palette.belly, eye: "#1c1a3a", rot, flip: 1, stripe: palette.stripe })}</g>`;
  // extra glowing rim highlight
  out += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(len / 100)})" opacity="0.8">` +
    `<path d="M-24 -8 C-10 -22 16 -24 34 -8" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>` +
    `<circle cx="20" cy="-14" r="4" fill="#ffffff" opacity="0.55"/>` +
    `</g>`;
  // tiny trailing sparks near tail fin
  const rand = rng(seed + 21);
  for (let i = 0; i < 4; i++) {
    out += dot(tx + (rand() - 0.5) * len * 0.35, ty + (rand() - 0.5) * len * 0.35, 1.5 + rand() * 2.4, pick(rand, ["#ffffff", palette.t1, palette.t2]), 0.7 + rand() * 0.3);
  }
  return out;
}

export function card66(s: Scene): void {
  const sky = s.lin([
    [0, "#060b28"],
    [0.26, "#101a4c"],
    [0.52, "#231f62"],
    [0.76, "#462670"],
    [1, "#783478"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(270, 260, 260, "#3a6ae0", 0.2, 0.42));
  s.add(s.halo(420, 330, 220, "#d04a9a", 0.18, 0.42));
  s.add(starfield(6601, 60, [0, 0, 600, 520], ["#fff7d6", "#ffe9a8", "#cfe0ff", "#ffd0ec"], { rMax: 2.2, sparkle: 0.26, sparkleR: 8, oMin: 0.3, oMax: 0.98 }));
  // crescent moon
  s.add(s.halo(102, 118, 92, "#fff0c8", 0.42, 0.36));
  s.add(crescent(102, 118, 32, "#fff3cf", -24, 1, `filter="${s.glow(6, 2)}"`));
  s.add(cloud(488, 104, 190, "#3a2c70", 0.45), cloud(250, 86, 160, "#2e2866", 0.35));
  // distant mountains
  s.add(ridge([[0, 512], [70, 474], [130, 498], [210, 460], [290, 496], [370, 462], [460, 496], [530, 470], [600, 490]], "#131a44", 820));
  s.add(`<path d="M210 460 L230 484 L210 478 L192 486 Z" fill="#8f9ad8" opacity="0.5"/><path d="M370 462 L390 486 L370 480 L352 488 Z" fill="#8f9ad8" opacity="0.45"/><path d="M70 474 L86 494 L70 488 L56 496 Z" fill="#8f9ad8" opacity="0.4"/>`);
  s.add(pine(36, 536, 74, "#0b1232", 0.95), pine(78, 540, 56, "#0b1232", 0.95), pine(548, 534, 70, "#0b1232", 0.95), pine(584, 540, 58, "#0b1232", 0.95));
  // lake
  const lake = s.lin([
    [0, "#1e2a66"],
    [0.22, "#172258"],
    [0.6, "#0d1640"],
    [1, "#060c28"],
  ]);
  s.add(`<rect x="0" y="520" width="600" height="280" fill="${lake}"/>`);
  s.add(`<rect x="0" y="518" width="600" height="5" fill="#ffb8d8" opacity="0.5"/>`);
  // lake shimmer lines
  for (const [lx, ly, lw, lo] of [
    [40, 548, 90, 0.4], [180, 560, 120, 0.35], [360, 552, 100, 0.35], [480, 572, 110, 0.3],
    [80, 604, 140, 0.3], [300, 596, 100, 0.25], [420, 628, 130, 0.25], [140, 656, 160, 0.22],
    [480, 676, 120, 0.22], [240, 700, 150, 0.18], [60, 736, 170, 0.16], [440, 748, 140, 0.15],
  ] as const) {
    s.add(strokePath(`M${lx} ${ly} q${lw / 4} -5 ${lw / 2} 0 t${lw / 2} 0`, "#9fb8f4", 2.6, `opacity="${lo}"`));
  }
  // moon reflection on water
  for (let i = 0; i < 6; i++) {
    s.add(ellipse(102 + Math.sin(i * 1.7) * 8, 540 + i * 17, 26 - i * 3, 3.2, "#fff0c8", `opacity="${0.5 - i * 0.06}"`));
  }
  // lake glow reflections from comets
  const glowRe = s.blur(8);
  s.add(`<g filter="${glowRe}" opacity="0.5"><ellipse cx="118" cy="590" rx="90" ry="26" fill="#7ff0f4"/><ellipse cx="170" cy="628" rx="70" ry="20" fill="#ff7ab8"/><ellipse cx="340" cy="650" rx="80" ry="22" fill="#ffd166"/><ellipse cx="488" cy="592" rx="60" ry="18" fill="#b48cff"/></g>`);
  for (const [x0, col, y0, n] of [[118, "#7ff0f4", 566, 7], [70, "#ff7ab8", 556, 6], [486, "#c9a0ff", 560, 6], [310, "#ffd166", 600, 5]] as const) {
    for (let i = 0; i < n; i++) {
      s.add(ellipse(x0 + Math.sin(i * 1.4) * 18, y0 + i * 20, 34 - i * 3.6, 2.8, col, `opacity="${0.5 - i * 0.055}"`));
    }
  }
  // star reflections
  s.add(scatter(6604, 20, [20, 535, 580, 780], ["#fff7d6", "#cfe0ff", "#ffd0ec"], 1.2, 2.8, 0.25, 0.75));

  const glowF = s.glow(5, 2);
  // main comet fish (big, center-left, leaping up-right)
  s.add(cometFish(
    s, 322, 332, 152, -33,
    { body: "#d8fbff", body2: "#5fe0ec", body3: "#2a8ab8", fin: "#ffd166", belly: "#e8ffff", stripe: "#ffffff", t1: "#7ff0f4", t2: "#ff9ac8", t3: "#ffe08a" },
    124, 548, 84, 6611, glowF, 1.35,
  ));
  // splash at main launch point
  s.add(s.halo(124, 548, 86, "#7ff0f4", 0.45, 0.4));
  s.add(`<path d="M84 550 C98 516 108 534 122 500 C134 530 146 520 160 550 C140 560 104 560 84 550 Z" fill="#bff4ff" opacity="0.75"/>`);
  s.add(`<path d="M96 550 C108 528 114 538 122 516 C130 538 140 530 150 550 Z" fill="#ffffff" opacity="0.85"/>`);
  s.add(`<ellipse cx="122" cy="552" rx="66" ry="12" fill="none" stroke="#bff4ff" stroke-width="4.5" opacity="0.8"/>`);
  s.add(`<ellipse cx="122" cy="558" rx="92" ry="16" fill="none" stroke="#7ff0f4" stroke-width="3" opacity="0.55"/>`);
  s.add(scatter(6612, 16, [64, 488, 188, 560], ["#ffffff", "#bff4ff", "#ffe08a", "#ffb8d8"], 1.8, 5, 0.6, 0.98));

  // second comet fish (left, arcing higher)
  s.add(cometFish(
    s, 168, 236, 102, -56,
    { body: "#ffe0f0", body2: "#ff8fbe", body3: "#d04a92", fin: "#ffd166", belly: "#fff0f8", stripe: "#ffe9a8", t1: "#ff8ac4", t2: "#ffd166", t3: "#b48cff" },
    58, 540, -48, 6613, glowF, 1.0,
  ));
  s.add(s.halo(58, 540, 58, "#ff8ac4", 0.4, 0.4));
  s.add(`<path d="M32 542 C42 520 48 532 58 508 C68 530 78 524 86 542 C70 548 46 548 32 542 Z" fill="#ffd0e8" opacity="0.75"/>`);
  s.add(`<ellipse cx="58" cy="544" rx="48" ry="9" fill="none" stroke="#ffb8dc" stroke-width="3.6" opacity="0.75"/>`);
  s.add(scatter(6614, 10, [20, 494, 104, 552], ["#ffffff", "#ffb8dc", "#ffe08a"], 1.6, 4.2, 0.55, 0.95));

  // third comet fish (right, mid-high)
  s.add(cometFish(
    s, 456, 206, 90, -16,
    { body: "#fff6d0", body2: "#ffcf5a", body3: "#e08a3a", fin: "#ff8fa3", belly: "#fffbe8", stripe: "#ffffff", t1: "#ffd166", t2: "#ff9a8a", t3: "#b48cff" },
    494, 544, 52, 6615, glowF, 0.9,
  ));
  s.add(s.halo(494, 544, 52, "#ffd166", 0.38, 0.4));
  s.add(`<path d="M472 546 C480 526 488 536 496 516 C504 536 512 530 518 546 C504 552 484 552 472 546 Z" fill="#fff0c8" opacity="0.75"/>`);
  s.add(`<ellipse cx="496" cy="548" rx="42" ry="8" fill="none" stroke="#ffe0a0" stroke-width="3.2" opacity="0.72"/>`);
  // tiny distant comet fish
  s.add(cometFish(
    s, 364, 114, 44, -8,
    { body: "#f0e8ff", body2: "#b8a4ff", body3: "#7a6ae0", fin: "#ffd0ec", belly: "#ffffff", stripe: "#ffffff", t1: "#c9b8ff", t2: "#ffb8dc", t3: "#7ff0f4" },
    300, 420, 34, 6616, glowF, 0.7,
  ));
  // floating sparkles & star dust in sky
  s.add(sparkle(252, 208, 10, "#fff6dc", 0.95), sparkle(520, 146, 9, "#ffe9a8", 0.95), sparkle(112, 324, 8, "#bff4ff", 0.9), sparkle(416, 340, 7, "#ffd8ec", 0.85), sparkle(556, 420, 7, "#fff3cf", 0.85), sparkle(46, 430, 7, "#c9b8ff", 0.85), sparkle(300, 450, 6, "#fff", 0.85), sparkle(196, 140, 7, "#ffe9a8", 0.85));
  s.add(dust(6620, 22, [60, 380], [520, 160], 90, ["#fff3cf", "#c9b8ff", "#ffd8ec"], { rMin: 1, rMax: 2.6, sparkle: 0.4, oMin: 0.35, oMax: 0.85 }));

  // foreground shores & reeds silhouettes
  s.add(`<path d="M0 660 C44 684 86 712 118 760 C138 788 150 800 156 800 L0 800 Z" fill="#081026"/>`);
  s.add(`<path d="M600 636 C560 664 522 702 492 752 C478 776 470 792 466 800 L600 800 Z" fill="#081026"/>`);
  // reeds left
  for (const [rx, rh, lean] of [[26, 196, -8], [44, 236, 10], [64, 172, -4], [86, 210, 12], [16, 140, 5]] as const) {
    s.add(strokePath(`M${rx} 740 C${rx + lean * 0.4} ${740 - rh * 0.5} ${rx + lean} ${740 - rh * 0.85} ${rx + lean * 1.3} ${740 - rh}`, "#0c1a38", 4.4));
    s.add(`<ellipse cx="${rx + lean * 1.1}" cy="${740 - rh + 16}" rx="5.5" ry="17" fill="#13244c" transform="rotate(${lean * 1.6} ${rx + lean * 1.1} ${740 - rh + 16})"/>`);
    s.add(`<path d="M${rx + lean * 0.8} ${720 - rh * 0.7} Q${rx + lean + 22} ${700 - rh * 0.75} ${rx + lean + 34} ${690 - rh * 0.66}" fill="none" stroke="#12264a" stroke-width="3.6" stroke-linecap="round"/>`);
  }
  // reeds right
  for (const [rx, rh, lean] of [[586, 200, 8], [564, 232, -10], [544, 168, 6], [526, 190, -8], [596, 140, -4]] as const) {
    s.add(strokePath(`M${rx} 730 C${rx + lean * 0.4} ${730 - rh * 0.5} ${rx + lean} ${730 - rh * 0.85} ${rx + lean * 1.3} ${730 - rh}`, "#0a1632", 4.2));
    s.add(`<ellipse cx="${rx + lean * 1.1}" cy="${730 - rh + 15}" rx="5.2" ry="16" fill="#112048" transform="rotate(${lean * 1.6} ${rx + lean * 1.1} ${730 - rh + 15})"/>`);
  }
  // glowing rim on reeds facing lake
  s.add(strokePath("M44 620 C52 570 48 540 52 506", "#5fb8d8", 2, 'opacity="0.5"'), strokePath("M564 620 C558 566 552 526 552 500", "#5fb8d8", 2, 'opacity="0.45"'));
  // fireflies over the lake edge
  for (const [fx, fy, fr] of [[78, 604, 2.4], [148, 682, 2.2], [452, 676, 2.2], [512, 626, 2.4], [276, 720, 2], [344, 690, 1.8], [566, 706, 2]] as const) {
    s.add(s.halo(fx, fy, fr * 6, "#ffe08a", 0.6, 0.4), dot(fx, fy, fr, "#fff6c8", 0.95));
  }
  // a tiny glowing fish silhouette reflection far left
  s.add(`<g opacity="0.25"><path d="M40 660 C52 652 70 652 80 660 C70 668 52 668 40 660 Z" fill="#bff4ff"/><path d="M40 660 L28 652 L28 668 Z" fill="#bff4ff"/></g>`);
  s.vignette(0.44, "#03051c");
}

/* ================================================================== */
/* 67 — The Clockmaker's Mouse                                         */
/* ================================================================== */

export function card67(s: Scene): void {
  const wall = s.lin([
    [0, "#241228"],
    [0.38, "#3c2036"],
    [0.74, "#4a2a3a"],
    [1, "#281424"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // subtle wall paneling / beams
  for (let i = 0; i < 6; i++) {
    s.add(`<rect x="${i * 108 - 6}" y="0" width="106" height="650" fill="${i % 2 === 0 ? "#ffffff" : "#000000"}" opacity="0.025"/>`);
  }
  s.add(`<rect x="0" y="0" width="600" height="30" fill="#1c0e22"/><path d="M0 30 L600 30" stroke="#5a3044" stroke-width="3" opacity="0.6"/>`);
  s.add(`<rect x="330" y="0" width="16" height="660" fill="#1c1020" opacity="0.55"/>`);

  // ---- Window with night sky ----
  const winG = s.lin([[0, "#0c1740"], [0.55, "#1c2f6a"], [1, "#2a4484"]]);
  s.add(`<path d="M396 252 L396 112 C396 64 438 42 466 42 C494 42 540 64 540 112 L540 252 Z" fill="#5a3424"/>`);
  s.add(`<path d="M406 242 L406 114 C406 74 442 52 466 52 C490 52 530 74 530 114 L530 242 Z" fill="${winG}"/>`);
  s.add(starfield(6701, 26, [412, 60, 524, 234], ["#fff7d6", "#ffe9a8", "#cfe0ff"], { rMax: 1.8, sparkle: 0.26, sparkleR: 5, oMin: 0.4, oMax: 0.95 }));
  s.add(s.halo(486, 118, 44, "#fff0c8", 0.42, 0.4));
  s.add(crescent(486, 118, 24, "#fff3cf", -22, 1, `filter="${s.glow(4, 2)}"`));
  // mullions
  s.add(`<path d="M466 52 L466 242 M406 150 L530 150 M406 206 L530 206" stroke="#5a3424" stroke-width="6"/>`);
  s.add(`<path d="M466 52 L466 242 M406 150 L530 150" stroke="#8a5a3a" stroke-width="2" opacity="0.6"/>`);
  s.add(`<rect x="386" y="246" width="164" height="16" rx="5" fill="#6a4028"/><rect x="384" y="242" width="168" height="7" rx="3.5" fill="#b87a48"/>`);
  // cool light spill from window
  s.add(`<path d="M406 246 L530 246 L556 650 L300 650 Z" fill="${s.linAt([[0, "#6f9aff", 0.28], [1, "#6f9aff", 0]], 460, 250, 430, 650)}" filter="${s.blur(10)}"/>`);

  // ---- Pendant lamp ----
  s.add(`<path d="M146 0 L146 74" stroke="#3a2418" stroke-width="4"/>`);
  s.add(s.halo(146, 132, 270, "#ffd68a", 0.48, 0.36));
  s.add(`<path d="M100 118 C104 86 188 86 192 118 Z" fill="${s.linAt([[0, "#ffe08a"], [0.6, "#e0a64a"], [1, "#9a6428"]], 100, 88, 192, 118)}"/>`);
  s.add(`<rect x="94" y="114" width="104" height="10" rx="5" fill="#8a5a28"/>`);
  s.add(`<circle cx="146" cy="134" r="14" fill="#fff8d0" filter="${s.glow(8, 2)}"/>`);
  s.add(`<path d="M146 146 L60 620 L380 620 L146 146 Z" fill="${s.linAt([[0, "#ffe0a0", 0.24], [1, "#ffe0a0", 0]], 146, 146, 220, 620)}" filter="${s.blur(12)}"/>`);

  // ---- Left wall shelves ----
  for (const sy of [188, 292]) {
    s.add(`<rect x="18" y="${sy}" width="176" height="11" rx="4" fill="#7a4a2a"/><rect x="18" y="${sy}" width="176" height="4" rx="2" fill="#b87a48" opacity="0.8"/>`);
    s.add(`<path d="M34 ${sy + 11} L34 ${sy + 28} M174 ${sy + 11} L174 ${sy + 28}" stroke="#4a2a18" stroke-width="8"/>`);
  }
  // shelf 1 items
  s.add(`<g transform="translate(44 ${188})"><rect x="-13" y="-34" width="26" height="34" rx="5" fill="#8fd0d8" opacity="0.5" stroke="#d8f4f8" stroke-width="2"/><rect x="-10" y="-27" width="20" height="7" rx="2" fill="#c8b090"/><circle cx="-4" cy="-14" r="5" fill="#e0a64a"/><circle cx="6" cy="-10" r="4" fill="#b8783a"/></g>`);
  s.add(`<g transform="translate(84 ${188})"><rect x="-22" y="-7" width="44" height="7" rx="2" fill="#c85a4a"/><rect x="-19" y="-14" width="38" height="7" rx="2" fill="#3f8a9a"/><rect x="-17" y="-21" width="34" height="7" rx="2" fill="#ffd166"/><rect x="-14" y="-27" width="28" height="6" rx="2" fill="#8a6ac8"/></g>`);
  s.add(`<g transform="translate(134 ${188})"><circle r="19" fill="#e0a64a"/><circle r="14" fill="#fff0d0"/><path d="M0 0 L0 -10 M0 0 L7 5" stroke="#3a2418" stroke-width="2.6" stroke-linecap="round"/><circle r="2.4" fill="#3a2418"/></g>`);
  s.add(`<g transform="translate(170 ${188})"><path d="M-8 0 L-8 -26 C-8 -34 8 -34 8 -26 L8 0 Z" fill="#b48cff" opacity="0.65"/><rect x="-5" y="-28" width="10" height="6" rx="2" fill="#8a5a34"/></g>`);
  // shelf 2 items
  s.add(`<g transform="translate(42 ${292})"><rect x="-16" y="-28" width="32" height="28" rx="4" fill="#8fd0d8" opacity="0.45" stroke="#d8f4f8" stroke-width="2"/><circle cx="0" cy="-14" r="8" fill="none" stroke="#e0a64a" stroke-width="4"/><path d="M-6 -22 L6 -8" stroke="#c85a4a" stroke-width="3"/></g>`);
  s.add(gear(88, 268, 20, 9, "#e0a64a", "#4a2a20", 12));
  s.add(gear(112, 280, 12, 7, "#c8783a", "#3a2018", 5));
  s.add(`<g transform="translate(152 ${292})"><rect x="-20" y="-8" width="40" height="8" rx="2" fill="#f4e6c8"/><path d="M-20 -6 C-6 -16 6 -16 20 -6 L20 -2 L-20 -2 Z" fill="#ffd8a8" opacity="0.8"/></g>`);
  s.add(`<g transform="translate(178 ${292})"><rect x="-6" y="-30" width="12" height="30" rx="3" fill="#c85a4a"/><rect x="-8" y="-34" width="16" height="7" rx="3" fill="#e0a64a"/></g>`);

  // ---- Big clock / mechanism on left-center ----
  s.add(s.halo(212, 388, 190, "#ffcf7a", 0.3, 0.42));
  const brass = s.linAt([[0, "#fff0b0"], [0.42, "#e8b450"], [0.78, "#b87a30"], [1, "#84521e"]], 90, 250, 320, 520);
  const brassDark = s.linAt([[0, "#d49a44"], [1, "#7a4a1e"]], 0, 0, 0, 1);
  // wooden backing board
  s.add(`<rect x="74" y="254" width="276" height="290" rx="22" fill="${s.linAt([[0, "#5a3524"], [1, "#2e1a20"]], 74, 254, 350, 544)}"/>`);
  s.add(`<rect x="74" y="254" width="276" height="290" rx="22" fill="none" stroke="#8a5a34" stroke-width="6"/>`);
  for (const [bx, by] of [[94, 274], [330, 274], [94, 524], [330, 524]] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="6" fill="${brass}"/><path d="M${bx - 4} ${by} L${bx + 4} ${by}" stroke="#6a4020" stroke-width="2"/>`);
  }
  // outer brass ring
  s.add(`<circle cx="212" cy="388" r="140" fill="${brass}"/>`);
  s.add(`<circle cx="212" cy="388" r="130" fill="${brassDark}"/>`);
  s.add(`<circle cx="212" cy="388" r="122" fill="#f8ecd0"/>`);
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    s.add(`<circle cx="${f(212 + Math.cos(a) * 133)}" cy="${f(388 + Math.sin(a) * 133)}" r="4" fill="#fff0b0" opacity="0.8"/>`);
  }
  s.add(clockDial(s, 212, 388, 118, "#fff4da", "#c98a3e", "#3a2418", 344, 62, { ticks: 12, major: 3, rimW: 12 }));
  s.add(`<circle cx="212" cy="388" r="92" fill="none" stroke="#c89a5a" stroke-width="2" opacity="0.5"/>`);
  // subdial
  s.add(`<circle cx="212" cy="472" r="26" fill="#f8ecd0" stroke="${brass}" stroke-width="5"/><path d="M212 472 L224 460 M212 472 L212 488" stroke="#3a2418" stroke-width="2.4" stroke-linecap="round"/><circle cx="212" cy="472" r="3" fill="#3a2418"/>`);
  // glass glint
  s.add(`<path d="M128 316 C152 282 196 264 240 266" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.35"/>`);
  // brand plate (decorative gear emblem, no text)
  s.add(`<rect x="172" y="530" width="80" height="22" rx="7" fill="${brass}"/><circle cx="188" cy="541" r="5" fill="#5a3218"/><circle cx="212" cy="541" r="6" fill="none" stroke="#5a3218" stroke-width="2.4"/><circle cx="236" cy="541" r="5" fill="#5a3218"/>`);

  // ---- Gear train beneath/right of clock ----
  const gearGlow = s.glow(4, 1);
  s.add(s.halo(250, 592, 150, "#ffcf6a", 0.3, 0.42));
  s.add(`<g filter="${gearGlow}" opacity="0.9">` +
    gear(148, 594, 46, 12, "#c88a3a", "#3a2020", 8) +
    gear(236, 604, 58, 14, "#e8b450", "#3a2020", 4) +
    gear(314, 576, 36, 10, "#b87830", "#2a1820", 12) +
    gear(116, 540, 22, 8, "#d8a048", "#2a1820", 6) +
    gear(358, 620, 20, 7, "#a86828", "#221018", 15) +
    `</g>`);
  s.add(`<circle cx="236" cy="604" r="16" fill="#6a4020"/><circle cx="236" cy="604" r="7" fill="#ffe6a0"/>`);
  s.add(`<circle cx="148" cy="594" r="12" fill="#5a3418"/><circle cx="148" cy="594" r="5" fill="#ffe6a0"/>`);
  s.add(`<circle cx="314" cy="576" r="10" fill="#4a2a14"/><circle cx="314" cy="576" r="4" fill="#ffe6a0"/>`);

  // ---- Workbench ----
  const benchG = s.linAt([[0, "#c4824a"], [0.3, "#9a5e34"], [1, "#5a341e"]], 0, 644, 0, 680);
  s.add(`<rect x="280" y="644" width="340" height="34" rx="6" fill="${benchG}"/>`);
  s.add(`<rect x="280" y="644" width="340" height="8" rx="4" fill="#e8b478" opacity="0.75"/>`);
  s.add(`<path d="M300 678 L300 800 M560 678 L560 800" stroke="#4a2a18" stroke-width="18"/>`);
  s.add(`<rect x="300" y="700" width="260" height="18" fill="#3a2018"/><rect x="324" y="724" width="126" height="62" rx="5" fill="#4a2a1a" stroke="#6a3e24" stroke-width="3"/><circle cx="386" cy="754" r="6" fill="#e0a64a"/>`);
  s.add(`<rect x="466" y="724" width="112" height="62" rx="5" fill="#4a2a1a" stroke="#6a3e24" stroke-width="3"/><circle cx="522" cy="754" r="6" fill="#e0a64a"/>`);
  s.add(`<path d="M284 678 L620 678" stroke="#2a1620" stroke-width="5"/>`);
  // floor strip
  s.add(`<rect x="0" y="678" width="290" height="122" fill="#1a0e1a"/><path d="M0 700 L290 700 M0 740 L290 740 M0 780 L290 780" stroke="#2a1828" stroke-width="2" opacity="0.7"/>`);
  // toolbox/books on left of bench
  s.add(`<rect x="22" y="672" width="252" height="26" rx="4" fill="#3a2228"/><rect x="22" y="672" width="252" height="6" rx="3" fill="#6a4034"/>`);
  s.add(`<rect x="34" y="650" width="52" height="22" rx="4" fill="#8a3e32"/><path d="M34 660 L86 660" stroke="#e0a64a" stroke-width="3"/><circle cx="60" cy="643" r="7" fill="none" stroke="#e0a64a" stroke-width="3.5"/>`);

  s.add(`<g transform="translate(340 640) rotate(-4)"><rect x="-44" y="-12" width="88" height="22" rx="3" fill="#e8e0c8"/><path d="M-30 -4 C-16 -16 4 -16 22 -4 M-24 4 C-10 12 12 12 28 2" fill="none" stroke="#5a7aa8" stroke-width="2.2"/><circle cx="0" cy="-2" r="7" fill="none" stroke="#5a7aa8" stroke-width="2.2"/><circle cx="0" cy="-2" r="2.4" fill="#5a7aa8"/></g>`);
  s.add(gear(310, 632, 13, 8, "#d8a048", "#3a2018", 10), gear(342, 634, 8, 6, "#c87838", "#3a2018", 20));
  s.add(`<path d="M378 630 L432 624" stroke="#8a8aa8" stroke-width="5" stroke-linecap="round"/><path d="M432 624 L452 622" stroke="#c85a3a" stroke-width="8" stroke-linecap="round"/><rect x="374" y="624" width="14" height="12" rx="4" fill="#e0a64a"/>`);

  // ---- Giant brass key being wound ----
  s.add(s.halo(398, 549, 104, "#ffe08a", 0.44, 0.38));
  // arbor plate on gear housing
  s.add(`<rect x="292" y="519" width="46" height="62" rx="10" fill="${brassDark}"/><circle cx="306" cy="550" r="14" fill="${brass}"/><circle cx="306" cy="550" r="6" fill="#3a2018"/>`);
  s.add(`<g transform="rotate(-4 390 550)">` +
    // shaft
    `<rect x="306" y="540" width="88" height="18" rx="9" fill="${brass}"/>` +
    `<rect x="310" y="544" width="80" height="5" rx="2.5" fill="#fff6d0" opacity="0.65"/>` +
    `<rect x="334" y="533" width="10" height="32" rx="5" fill="${brass}" stroke="#8a5a24" stroke-width="1.5"/><rect x="368" y="533" width="10" height="32" rx="5" fill="#b87830" stroke="#8a5a24" stroke-width="1.5"/>` +
    // twin-loop wind-up bow
    `<circle cx="404" cy="524" r="23" fill="none" stroke="${brass}" stroke-width="13"/>` +
    `<circle cx="404" cy="574" r="23" fill="none" stroke="${brass}" stroke-width="13"/>` +
    `<circle cx="404" cy="524" r="23" fill="none" stroke="#fff6d0" stroke-width="3" opacity="0.5" stroke-dasharray="24 96"/>` +
    `<circle cx="404" cy="524" r="23" fill="none" stroke="#8a5a24" stroke-width="2" opacity="0.55"/>` +
    `<circle cx="404" cy="574" r="23" fill="none" stroke="#8a5a24" stroke-width="2" opacity="0.6"/>` +
    `<circle cx="392" cy="549" r="15" fill="${brass}" stroke="#8a5a24" stroke-width="2.4"/><circle cx="392" cy="549" r="5" fill="#6a4020"/>` +
    `</g>`);
  // turning motion arcs
  s.add(strokePath("M354 492 C390 468 430 482 446 508", "#ffe6a0", 4, 'opacity="0.8" stroke-dasharray="12 9"'));
  s.add(strokePath("M358 608 C394 622 430 608 446 582", "#ffe6a0", 3.6, 'opacity="0.7" stroke-dasharray="12 9"'));

  // ---- The mouse ----
  s.add(s.halo(518, 578, 100, "#ffd68a", 0.28, 0.4));
  // tail
  s.add(strokePath("M546 634 C570 646 592 630 591 608 C591 590 578 580 569 594 C563 604 571 612 579 603", "#e8a090", 8));
  s.add(strokePath("M546 634 C570 646 592 630 591 608 C591 590 578 580 569 594 C563 604 571 612 579 603", "#ffc0b0", 3, 'opacity="0.5"'));
  const fur = s.lin([[0, "#d69a6a"], [0.5, "#b87850"], [1, "#8a5638"]]);
  s.add(
    `<g transform="translate(68 2)">` +
    // feet
    `<ellipse cx="440" cy="632" rx="20" ry="9" fill="#e8a890"/><ellipse cx="476" cy="632" rx="20" ry="9" fill="#e8a890"/>` +
    `<path d="M428 632 L424 638 M436 633 L434 640 M446 633 L446 640" stroke="#c88070" stroke-width="2" stroke-linecap="round"/>` +
    // body
    `<path d="M432 628 C418 600 424 558 456 548 C492 540 512 574 506 610 C502 630 488 636 464 636 C448 636 438 634 432 628 Z" fill="${fur}"/>` +
    // belly
    `<ellipse cx="448" cy="600" rx="22" ry="32" fill="#ffe0c0" transform="rotate(8 448 600)"/>` +
    // little teal vest/apron
    `<path d="M456 566 C474 570 494 576 502 594 C506 612 498 628 482 634 C472 612 460 590 442 576 Z" fill="#2f8a8a"/>` +
    `<path d="M472 584 C482 590 490 600 492 612 C484 612 476 606 470 598 Z" fill="#256e70"/>` +
    `<circle cx="480" cy="602" r="4" fill="#ffd166"/><path d="M468 578 C476 584 482 594 486 604" fill="none" stroke="#bff4e8" stroke-width="2" opacity="0.55"/>` +
    // head (snout pointing left)
    `<path d="M438 550 C420 548 398 558 388 570 C380 580 388 592 404 592 C422 592 448 586 460 572 C464 560 454 550 438 550 Z" fill="${fur}"/>` +
    `<path d="M404 586 C420 588 440 582 452 570" fill="none" stroke="#ffe0c0" stroke-width="3.5" opacity="0.6" stroke-linecap="round"/>` +
    // ears
    `<circle cx="444" cy="528" r="24" fill="${fur}"/><circle cx="444" cy="528" r="14" fill="#ffb0a8"/>` +
    `<circle cx="480" cy="520" r="26" fill="${fur}"/><circle cx="480" cy="520" r="15" fill="#ffb0a8"/>` +
    `<path d="M436 540 C442 534 450 532 456 536" fill="none" stroke="#8a5638" stroke-width="3.5" opacity="0.55" stroke-linecap="round"/>` +
    // spectacles & eye
    `<circle cx="420" cy="562" r="11" fill="#fff6e6" opacity="0.35"/><circle cx="420" cy="562" r="11" fill="none" stroke="#ffd166" stroke-width="3.4"/><path d="M431 560 C440 552 448 548 456 546" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="419" cy="562" r="4.2" fill="#2a1820"/><circle cx="418" cy="560.8" r="1.4" fill="#fff"/>` +
    // nose & whiskers
    `<circle cx="386" cy="574" r="6.5" fill="#ff9a9a"/><circle cx="384.5" cy="572" r="2" fill="#fff" opacity="0.7"/>` +
    `<path d="M384 580 L356 586 M384 586 L360 596 M388 570 L360 562" stroke="#fff0d8" stroke-width="2" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M396 588 C400 592 406 594 412 592" fill="none" stroke="#7a4030" stroke-width="2.4" stroke-linecap="round"/>` +
    `</g>` +
    // arms gripping the key bow
    `<path d="M506 600 C480 576 452 550 438 535" fill="none" stroke="${fur}" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M520 614 C490 600 460 584 442 571" fill="none" stroke="#b87850" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="436" cy="533" r="8" fill="#ffd0b8"/><circle cx="441" cy="571" r="8" fill="#ffd0b8"/>` +
    `<path d="M432 531 L427 527 M438 530 L435 525 M437 570 L432 566 M443 568 L439 564" stroke="#d89a80" stroke-width="2" stroke-linecap="round"/>`,
  );

  // ---- Wall clocks / decor right ----
  s.add(`<g transform="translate(498 348)">` +
    `<path d="M-24 0 L0 -28 L24 0 Z" fill="#7a4a2a"/><rect x="-20" y="0" width="40" height="42" rx="4" fill="#8a5434"/>` +
    `<rect x="-14" y="6" width="28" height="24" rx="3" fill="#ffd166"/><path d="M0 6 L0 30" stroke="#6a4028" stroke-width="2.4"/><path d="M-8 30 L-8 56" stroke="#e0a64a" stroke-width="2"/><circle cx="-8" cy="58" r="5" fill="#e0a64a"/><path d="M8 30 L8 52" stroke="#e0a64a" stroke-width="2"/><circle cx="8" cy="54" r="4" fill="#e0a64a"/>` +
    `</g>`);
  s.add(s.halo(498, 366, 40, "#ffd166", 0.3, 0.4));
  s.add(`<g transform="translate(76 366)"><circle r="26" fill="#e0a64a"/><circle r="19" fill="#fff0d0"/><path d="M0 0 L0 -12 M0 0 L8 6" stroke="#3a2418" stroke-width="2.8" stroke-linecap="round"/><circle r="3" fill="#3a2418"/></g>`);
  s.add(gear(548, 458, 30, 10, "#c88a3a", "#3a2018", 12), gear(588, 490, 16, 7, "#e0a64a", "#3a2018", 4));
  s.add(`<g transform="translate(468 448)"><path d="M-18 0 L0 -16 L18 0" fill="none" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><path d="M-12 -28 L0 -16 L12 -28" fill="none" stroke="#c8783a" stroke-width="4" stroke-linecap="round"/><path d="M0 -16 L0 -44" stroke="#e0a64a" stroke-width="3"/><circle cx="0" cy="-46" r="5" fill="#ffd166"/></g>`);

  // ---- Dust motes & sparkles ----
  s.add(scatter(6712, 38, [60, 180, 560, 640], ["#ffe6a0", "#fff3cf", "#ffd166"], 1.2, 3, 0.3, 0.8));
  s.add(sparkle(358, 486, 8, "#fff3cf", 0.9), sparkle(426, 500, 7, "#ffe9a8", 0.9), sparkle(262, 282, 7, "#fff6dc", 0.85), sparkle(118, 468, 6, "#ffe9a8", 0.8), sparkle(510, 278, 6, "#fff", 0.85), sparkle(566, 596, 6, "#ffe9a8", 0.85));
  s.vignette(0.42, "#0e0514");
}

/* ================================================================== */
/* 68 — The Butterfly Cathedral                                        */
/* ================================================================== */

function stainedWing(
  s: Scene,
  wingD: string,
  cells: Array<[number, number, number, number, string, number]>,
  leadFrom: Pt,
  leadTo: Pt[],
  baseGrad: string,
): string {
  const clip = s.clipRaw(`<path d="${wingD}"/>`);
  let g = `<g clip-path="${clip}">`;
  g += `<path d="${wingD}" fill="${baseGrad}"/>`;
  for (const [cx, cy, rx, ry, col, rot] of cells) {
    g += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${col}" stroke="#182254" stroke-width="4.5" transform="rotate(${rot} ${cx} ${cy})"/>`;
    g += `<ellipse cx="${cx - rx * 0.28}" cy="${cy - ry * 0.28}" rx="${rx * 0.34}" ry="${ry * 0.24}" fill="#ffffff" opacity="0.28"/>`;
  }
  for (const [lx, ly] of leadTo) {
    g += `<path d="M${leadFrom[0]} ${leadFrom[1]} L${lx} ${ly}" stroke="#182254" stroke-width="4.2" opacity="0.9"/>`;
  }
  g += `</g>`;
  g += `<path d="${wingD}" fill="none" stroke="#182254" stroke-width="5.5"/>`;
  return g;
}

function butterfly(x: number, y: number, s: number, rot: number, c1: string, c2: string, glowId?: string): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})"${glowId ? ` filter="url(#${glowId})"` : ""}>`;
  g += `<path d="M0 0 C-8 -24 -36 -34 -44 -18 C-48 -4 -26 4 0 2 Z" fill="${c1}"/>`;
  g += `<path d="M0 0 C8 -24 36 -34 44 -18 C48 -4 26 4 0 2 Z" fill="${c1}"/>`;
  g += `<path d="M0 2 C-6 18 -26 26 -32 16 C-34 8 -18 4 0 4 Z" fill="${c2}"/>`;
  g += `<path d="M0 2 C6 18 26 26 32 16 C34 8 18 4 0 4 Z" fill="${c2}"/>`;
  g += `<circle cx="-22" cy="-14" r="6" fill="#ffffff" opacity="0.45"/><circle cx="22" cy="-14" r="6" fill="#ffffff" opacity="0.45"/>`;
  g += `<circle cx="-14" cy="12" r="4" fill="#ffffff" opacity="0.4"/><circle cx="14" cy="12" r="4" fill="#ffffff" opacity="0.4"/>`;
  g += `<ellipse cx="0" cy="2" rx="3.4" ry="15" fill="#2a2440"/>`;
  g += `<path d="M-1 -12 C-6 -24 -14 -28 -18 -24 M1 -12 C6 -24 14 -28 18 -24" fill="none" stroke="#2a2440" stroke-width="2" stroke-linecap="round"/>`;
  g += `<circle cx="-18" cy="-24" r="2" fill="#2a2440"/><circle cx="18" cy="-24" r="2" fill="#2a2440"/>`;
  return g + `</g>`;
}

export function card68(s: Scene): void {
  const bg = s.lin([
    [0, "#11183c"],
    [0.35, "#1d2652"],
    [0.72, "#283062"],
    [1, "#1a2046"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // subtle stone texture
  s.add(scatter(6802, 18, [0, 0, 600, 640], ["#2a3468", "#38427a", "#0e1434"], 2, 6, 0.15, 0.35));
  // vault ribs
  s.add(strokePath("M0 40 C90 110 190 150 300 162 C410 150 510 110 600 40", "#3a4478", 12, 'opacity="0.85"'));
  s.add(strokePath("M0 76 C98 138 196 172 300 182 C404 172 502 138 600 76", "#2c3666", 8, 'opacity="0.8"'));
  s.add(strokePath("M110 0 C180 70 250 110 300 118 C350 110 420 70 490 0", "#323c70", 9, 'opacity="0.75"'));
  // outer pointed arch molding
  s.add(strokePath("M96 250 C96 132 182 66 300 22 C418 66 504 132 504 250", "#48528a", 18));
  s.add(strokePath("M96 250 C96 132 182 66 300 22 C418 66 504 132 504 250", "#7680b8", 4, 'opacity="0.6"'));
  s.add(strokePath("M118 258 C120 158 196 94 300 54 C404 94 480 158 482 258", "#2a3466", 10));
  // stone blocks around arch
  for (const [ax, ay, rot] of [[150, 136, -36], [228, 66, -18], [300, 30, 0], [372, 66, 18], [450, 136, 36]] as const) {
    s.add(`<rect x="${ax - 16}" y="${ay - 8}" width="32" height="16" rx="4" fill="#3a4478" opacity="0.85" transform="rotate(${rot} ${ax} ${ay})"/>`);
  }

  // ---- Stained-glass window ----
  const winD = "M150 470 L150 262 C150 178 212 106 300 58 C388 106 450 178 450 262 L450 470 Z";
  s.add(s.halo(300, 288, 260, "#ffd6ec", 0.26, 0.42));
  s.add(`<path d="M134 488 L134 260 C134 164 206 84 300 34 C394 84 466 164 466 260 L466 488 Z" fill="#465086"/>`);
  s.add(`<path d="M134 488 L134 260 C134 164 206 84 300 34 C394 84 466 164 466 260 L466 488 Z" fill="none" stroke="#6f7ab2" stroke-width="5"/>`);
  // carved quatrefoil at apex
  s.add(`<circle cx="300" cy="46" r="12" fill="#2a3466"/><circle cx="300" cy="46" r="7" fill="#ffd166"/>`);
  // glass background
  const glassBg = s.linAt([[0, "#1b3f86"], [0.45, "#2a4c9c"], [0.8, "#16326c"], [1, "#112456"]], 160, 70, 440, 480);
  s.add(`<path d="${winD}" fill="${glassBg}"/>`);
  const winClip = s.clipRaw(`<path d="${winD}"/>`);
  // leaded diamond lattice + stars in background
  let lattice = `<g clip-path="${winClip}" opacity="0.75">`;
  for (let i = 0; i < 8; i++) {
    const x0 = 90 + i * 55;
    lattice += `<path d="M${x0} 40 L${x0 + 420} 500 M${x0 + 420} 40 L${x0} 500" stroke="#2f52a0" stroke-width="2.2" opacity="0.55"/>`;
  }
  // dark blue glass border band
  lattice += `<path d="${winD}" fill="none" stroke="#0d1a48" stroke-width="26" opacity="0.6"/>`;
  lattice += `</g>`;
  s.add(lattice);
  // little background stars in glass
  s.add(starfield(6808, 8, [170, 110, 430, 450], ["#9fc4ff", "#ffe6a0", "#b8a4ff"], { rMax: 2, sparkle: 0.32, sparkleR: 6, oMin: 0.35, oMax: 0.8 }));
  // stone frame inner trim
  s.add(`<path d="${winD}" fill="none" stroke="#1c2858" stroke-width="11"/>`);
  s.add(`<path d="${winD}" fill="none" stroke="#7c88c0" stroke-width="3" opacity="0.55"/>`);
  // sill
  s.add(`<rect x="120" y="470" width="360" height="22" rx="6" fill="#4a548c"/><rect x="120" y="470" width="360" height="6" rx="3" fill="#8a94c8" opacity="0.65"/><path d="M136 492 L464 492" stroke="#232c5c" stroke-width="8" opacity="0.7"/>`);

  // ---- Butterfly stained glass ----
  s.add(s.halo(300, 286, 160, "#ffe0a8", 0.36, 0.4));
  const wingBaseL = s.linAt([[0, "#ff9ac4"], [0.45, "#b48cff"], [1, "#4f8cff"]], 150, 180, 290, 380);
  const upperL = "M292 268 C266 226 218 182 170 174 C148 170 138 190 148 214 C160 244 196 280 240 294 C264 302 284 292 292 268 Z";
  const lowerL = "M292 300 C262 292 220 306 196 338 C180 360 188 382 214 378 C246 372 278 350 292 322 Z";
  const upperCellsL: Array<[number, number, number, number, string, number]> = [
    [186, 202, 30, 22, "#ffd166", -20],
    [238, 208, 28, 20, "#ff7fa8", 12],
    [168, 246, 24, 22, "#4fd6c8", 8],
    [222, 252, 28, 22, "#b48cff", -8],
    [266, 270, 20, 16, "#ff9a5a", 10],
    [204, 276, 22, 14, "#7a9aff", -6],
    [156, 212, 16, 12, "#ff9a5a", -24],
  ];
  const lowerCellsL: Array<[number, number, number, number, string, number]> = [
    [236, 334, 22, 18, "#ff7fa8", -10],
    [210, 356, 18, 14, "#ffd166", 6],
    [264, 338, 16, 14, "#4fd6c8", 12],
    [246, 362, 15, 11, "#b48cff", -4],
  ];
  const upperLeadL: Pt[] = [[160, 190], [222, 180], [184, 262], [244, 292], [282, 262]];
  const lowerLeadL: Pt[] = [[204, 318], [222, 376], [270, 372]];
  // left wings defined once, mirrored for the right side
  const wingMarkup = stainedWing(s, upperL, upperCellsL, [292, 268], upperLeadL, wingBaseL) + stainedWing(s, lowerL, lowerCellsL, [292, 302], lowerLeadL, wingBaseL);
  const wingId = s.uid("wing");
  s.defs.push(`<g id="${wingId}">${wingMarkup}</g>`);
  s.add(`<use href="#${wingId}"/>`);
  s.add(`<use href="#${wingId}" transform="translate(600 0) scale(-1 1)"/>`);
  // butterfly body, head, antennae
  const bodyG = s.linAt([[0, "#fff0b0"], [0.5, "#f2c04e"], [1, "#b07828"]], 288, 230, 312, 380);
  s.add(`<ellipse cx="300" cy="288" rx="13" ry="36" fill="${bodyG}" stroke="#5a3a18" stroke-width="3.4"/>`);
  s.add(`<circle cx="300" cy="248" r="13" fill="${bodyG}" stroke="#5a3a18" stroke-width="3.4"/>`);
  s.add(`<path d="M288 300 C300 320 300 350 300 378 C300 356 300 326 312 300 Z" fill="#ffe6a0" opacity="0.55"/>`);
  for (let i = 0; i < 4; i++) {
    s.add(`<path d="M${291 - i * 1.5} ${288 + i * 16} Q300 ${296 + i * 16} ${309 + i * 1.5} ${288 + i * 16}" fill="none" stroke="#7a5220" stroke-width="2.6" opacity="0.7"/>`);
  }
  s.add(`<path d="M292 240 C282 220 268 208 254 204 M308 240 C318 220 332 208 346 204" fill="none" stroke="#ffe6a0" stroke-width="4" stroke-linecap="round"/>`);
  s.add(`<circle cx="252" cy="203" r="6" fill="#ffd166"/><circle cx="348" cy="203" r="6" fill="#ffd166"/>`);
  s.add(`<circle cx="296" cy="245" r="2.4" fill="#3a2418"/><circle cx="304" cy="245" r="2.4" fill="#3a2418"/>`);
  // glass gleams & sparkles on window
  s.add(`<path d="M168 284 C178 320 190 350 200 382" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.25"/>`);
  s.add(sparkle(190, 238, 8, "#fff6e0", 0.9), sparkle(390, 206, 8, "#fff6e0", 0.9), sparkle(250, 340, 6, "#fff", 0.85), sparkle(356, 350, 6, "#fff0b0", 0.85), sparkle(300, 128, 9, "#ffffff", 0.9));

  // ---- Colored light shafts into the nave ----
  s.add(lightShaft(s, [[180, 330], [250, 330], [120, 700], [-40, 700]], "#ff8fb8", 0.2, 13));
  s.add(lightShaft(s, [[236, 300], [318, 300], [230, 760], [60, 760]], "#ffd166", 0.2, 14));
  s.add(lightShaft(s, [[292, 300], [370, 300], [400, 760], [230, 760]], "#5fd6d0", 0.2, 14));
  s.add(lightShaft(s, [[352, 330], [430, 330], [600, 720], [430, 720]], "#b48cff", 0.2, 13));
  s.add(lightShaft(s, [[400, 400], [446, 400], [560, 660], [446, 660]], "#ff9a6a", 0.16, 12));
  // floor pools of colored light
  for (const [px, py, prx, pry, col] of [[178, 712, 130, 34, "#ff8fb8"], [300, 730, 150, 40, "#5fd6d0"], [420, 706, 120, 30, "#b48cff"], [250, 748, 110, 30, "#ffd166"]] as const) {
    s.add(ellipse(px, py, prx, pry, col, `opacity="0.18" filter="${s.blur(10)}"`));
  }

  // ---- Columns ----
  const stone = s.linAt([[0, "#5a649c"], [0.35, "#3f4a80"], [0.75, "#2a3362"], [1, "#1b2248"]], 0, 0, 1, 0);
  for (const side of [0, 1]) {
    const x0 = side === 0 ? 26 : 506;
    s.add(`<rect x="${x0}" y="236" width="68" height="536" fill="${stone}"/>`);
    // fluting
    for (let i = 0; i < 3; i++) {
      s.add(`<path d="M${x0 + 14 + i * 20} 250 L${x0 + 14 + i * 20} 752" stroke="#1c244e" stroke-width="3.4" opacity="0.55"/>`);
    }
    // stone joints
    for (let j = 0; j < 5; j++) {
      s.add(`<path d="M${x0} ${292 + j * 100} L${x0 + 68} ${292 + j * 100}" stroke="#1a224a" stroke-width="2.4" opacity="0.5"/>`);
    }
    // capital
    s.add(`<path d="M${x0 - 12} 236 L${x0 + 80} 236 L${x0 + 70} 208 L${x0 - 2} 208 Z" fill="#4f5a94"/>`);
    s.add(`<path d="M${x0 - 12} 236 L${x0 + 80} 236" stroke="#8a94c8" stroke-width="4" opacity="0.65"/>`);
    s.add(`<path d="M${x0 + 6} 224 C${x0 + 18} 212 ${x0 + 34} 220 ${x0 + 34} 228 C${x0 + 40} 216 ${x0 + 58} 216 ${x0 + 64} 226" fill="none" stroke="#7a84bc" stroke-width="3.4" opacity="0.65" stroke-linecap="round"/>`);
    // base
    s.add(`<path d="M${x0 - 10} 772 L${x0 + 78} 772 L${x0 + 68} 750 L${x0} 750 Z" fill="#465088"/>`);
    s.add(`<rect x="${x0 - 14}" y="772" width="96" height="16" rx="4" fill="#333c6e"/>`);
    // vines on columns
    s.add(strokePath(`M${x0 + 12} 760 C${x0 + 52} 700 ${x0 + 8} 640 ${x0 + 44} 580 C${x0 + 68} 540 ${x0 + 26} 500 ${x0 + 42} 456`, "#3f8a62", 3.6));
    for (let k = 0; k < 5; k++) {
      const vy = 740 - k * 58;
      const vx = side === 0 ? 34 + Math.sin(k * 1.4) * 16 : 538 + Math.sin(k * 1.4) * 16;
      s.add(leaf(vx, vy, 17, side === 0 ? -30 + k * 14 : 210 - k * 14, k % 2 === 0 ? "#4f9e6a" : "#6fb87a", "#c8e8a8"));
      if (k % 2 === 0) s.add(flowerHead(vx + (side === 0 ? 12 : -12), vy - 8, 6, "#ffd6e8", "#ffd166", 5, k * 30));
    }
  }
  // hanging vines from arch
  s.add(strokePath("M112 292 C104 336 126 366 114 412", "#3f8a62", 3.2), leaf(116, 326, 15, 30, "#5fae70", "#c8e8a8"), leaf(114, 360, 15, 150, "#4f9e6a", "#c8e8a8"), leaf(118, 394, 14, 40, "#6fb87a", "#c8e8a8"));
  s.add(strokePath("M488 292 C496 336 474 366 486 412", "#3f8a62", 3.2), leaf(486, 326, 15, 150, "#5fae70", "#c8e8a8"), leaf(488, 360, 15, 30, "#4f9e6a", "#c8e8a8"), leaf(484, 394, 14, 140, "#6fb87a", "#c8e8a8"));

  // ---- Floor ----
  s.add(`<path d="M0 640 L600 640 L600 800 L0 800 Z" fill="${s.linAt([[0, "#2a3262"], [0.5, "#202850"], [1, "#141a3a"]], 0, 640, 0, 800)}"/>`);
  // perspective tiles
  for (let i = -6; i <= 6; i++) {
    s.add(`<path d="M${300 + i * 34} 640 L${300 + i * 92} 800" stroke="#161d44" stroke-width="2.4" opacity="0.55"/>`);
  }
  for (let j = 0; j < 5; j++) {
    const y = 652 + j * 32 + j * j * 2.4;
    s.add(`<path d="M0 ${y} L600 ${y}" stroke="#161d44" stroke-width="2.4" opacity="0.5"/>`);
  }
  // mossy aisles
  s.add(`<ellipse cx="300" cy="712" rx="230" ry="46" fill="#3f7a5a" opacity="0.25" filter="${s.blur(10)}"/>`);

  // ---- Garden growing inside ----
  // soft back greenery
  s.add(foliageCluster(88, 652, 96, ["#1f5a48", "#2a7054", "#358260", "#479668"], 681, 10));
  s.add(foliageCluster(512, 650, 96, ["#1f5a48", "#2a7054", "#358260", "#479668"], 682, 10));
  s.add(foliageCluster(196, 672, 70, ["#2a7054", "#358260", "#479668", "#5aaa70"], 683, 7));
  s.add(foliageCluster(408, 672, 70, ["#2a7054", "#358260", "#479668", "#5aaa70"], 684, 7));
  s.add(foliageCluster(300, 690, 58, ["#2f7658", "#3f8c62", "#54a06c"], 685, 6));
  // ferns & leaves
  const randF = rng(6868);
  for (let i = 0; i < 12; i++) {
    const fx = 30 + randF() * 540;
    const fy = 660 + randF() * 120;
    if (Math.abs(fx - 300) < 36 && fy < 720) continue;
    s.add(leaf(fx, fy, 22 + randF() * 24, randF() * 360, pick(randF, ["#3f8a62", "#54a06c", "#6fb87a", "#8cc684"]), "#d0ecb0"));
  }
  // tall flower spires (foxgloves / delphiniums) framing center
  for (const [sx, sy, sh, col] of [[154, 720, 150, "#c9a0ff"], [436, 708, 130, "#9fbcff"], [462, 724, 156, "#ffd6a0"]] as const) {
    s.add(strokePath(`M${sx} ${sy} C${sx - 10} ${sy - sh * 0.5} ${sx + 8} ${sy - sh * 0.8} ${sx + 2} ${sy - sh}`, "#3f8a62", 5));
    for (let k = 0; k < 4; k++) {
      const t = 0.38 + k * 0.16;
      const bx = sx + (k % 2 === 0 ? -9 : 9);
      const by = sy - sh * t;
      s.add(flowerHead(bx, by, 13 - k * 1.0, col, "#ffe08a", 5, k * 25));
    }
  }
  // roses (two large hero blooms, rest compact)
  s.add(rose(84, 682, 36, 14, "#ff8fb0", "#ffc0d4", "#fff0f4", "#9a2a54"));
  s.add(roseSmall(128, 720, 24, -18, "#ffd166", "#ffe6a8", "#fff8dc", "#a8702a"));
  s.add(rose(516, 692, 36, -8, "#d0a8ff", "#e6ccff", "#fff4ff", "#5a3a9a"));
  s.add(roseSmall(474, 734, 23, 22, "#ff9a8a", "#ffc8b8", "#fff0e8", "#9a3a2a"));
  s.add(roseSmall(244, 754, 21, 10, "#ff8fb0", "#ffd0e0", "#fff6fa", "#9a2a54"));
  s.add(roseSmall(362, 758, 19, -12, "#fff0c0", "#ffe0a0", "#fff8e0", "#a88030"));
  s.add(roseSmall(58, 742, 20, 12, "#ffb0c8", "#ffdce8", "#fff4f8", "#9a2a54"));
  // lilies & daisies
  for (const [fx, fy, fr, petal, center] of [
    [112, 760, 20, "#ffffff", "#ffd166"], [334, 716, 18, "#ffffff", "#ffd166"],
    [498, 770, 20, "#e8dcff", "#ffd166"], [366, 786, 16, "#ffd6e8", "#ffe08a"],
    [154, 778, 16, "#ffffff", "#ffd166"],
  ] as const) {
    s.add(wildflower(fx, fy, 44, fr, petal, center, "#3f8a62", 7, (fx % 7) - 3));
  }
  // grass tufts along floor
  for (const [gx, gy, gs] of [[36, 790, 58], [286, 796, 48], [574, 792, 58]] as const) {
    s.add(grassTuft(gx, gy, gs, "#3f8a62"));
  }
  // fallen petals on floor
  s.add(scatter(6872, 12, [120, 700, 480, 790], ["#ffb0d0", "#ffe0a0", "#d0b0ff", "#ffffff"], 2, 4, 0.5, 0.9));

  // butterflies fluttering in the beams
  const glowB = s.glow(4, 2);
  s.add(s.halo(226, 512, 40, "#ffd6e8", 0.35, 0.4));
  s.add(butterfly(226, 512, 1.05, -18, "#ff9ac4", "#ffd166", glowB));
  s.add(s.halo(384, 472, 36, "#ffe6a8", 0.35, 0.4));
  s.add(butterfly(384, 472, 0.92, 22, "#ffd166", "#ff9ac4", glowB));
  s.add(butterfly(142, 592, 0.8, -30, "#8fe8f0", "#b48cff", glowB));
  s.add(butterfly(472, 588, 0.82, 26, "#b48cff", "#ff9ac4", glowB));
  // glowing motes in light shafts
  s.add(dust(6876, 18, [180, 380], [240, 760], 90, ["#fff3cf", "#ffd6ec", "#bff4f4", "#ffe08a"], { rMin: 1.2, rMax: 3.4, sparkle: 0.42, oMin: 0.45, oMax: 0.95 }));
  s.add(sparkle(252, 430, 7, "#fff6dc", 0.9), sparkle(350, 420, 7, "#ffe9a8", 0.9), sparkle(300, 596, 6, "#fff", 0.85), sparkle(120, 508, 6, "#ffd6ec", 0.85), sparkle(486, 512, 6, "#bff4f4", 0.85));
  s.vignette(0.42, "#06091e");
}

/* ================================================================== */
/* 69 — The Bicycle for Five                                           */
/* ================================================================== */

export function card69(s: Scene): void {
  const sky = s.lin([
    [0, "#4aa6e8"],
    [0.3, "#7ecdf0"],
    [0.58, "#c4ecf0"],
    [0.82, "#fff0c4"],
    [1, "#ffe0a0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(486, 116, 190, "#fff6c8", 0.62, 0.35));
  s.add(`<circle cx="486" cy="116" r="50" fill="#fff8d8" filter="${s.glow(11, 2)}"/>`);
  s.add(cloud(120, 152, 230, "#ffffff", 0.92), cloud(360, 102, 170, "#f6fcff", 0.85), cloud(544, 196, 170, "#ffffff", 0.88), cloud(74, 282, 160, "#e8f8ff", 0.72));
  s.add(gull(206, 208, 0.85, "#ffffff", 0.95, 3), gull(252, 186, 0.6, "#ffffff", 0.9, 3), gull(398, 222, 0.66, "#ffffff", 0.9, 3));

  // distant hills
  s.add(ridge([[0, 470], [100, 428], [210, 454], [320, 420], [450, 452], [550, 426], [600, 446]], "#8fc8b8", 820, { opacity: 0.9 }));
  s.add(ridge([[0, 514], [130, 478], [270, 506], [410, 472], [540, 502], [600, 488]], "#6fb28e", 820));
  // round trees on distant hills
  s.add(roundTree(56, 512, 28, 30, "#6a4a34", "#3f8a62", "#6fb87a"), roundTree(548, 496, 26, 30, "#6a4a34", "#3f8a62", "#6fb87a"), roundTree(474, 490, 22, 23, "#6a4a34", "#4a9668", "#7fc484"), roundTree(154, 500, 20, 22, "#6a4a34", "#4a9668", "#7fc484"));
  // meadow
  s.add(`<path d="M0 536 C100 506 220 532 330 512 C420 496 520 520 600 504 L600 800 L0 800 Z" fill="${s.lin([[0, "#b4dc84"], [0.35, "#8cc86a"], [0.72, "#5aa854"], [1, "#2f7a46"]])}"/>`);
  s.add(`<path d="M0 588 C130 558 240 588 360 566 C460 548 540 570 600 554 L600 800 L0 800 Z" fill="${s.linAt([[0, "#78bc5e"], [1, "#3a8448"]], 0, 556, 0, 800)}" opacity="0.85"/>`);
  // winding path
  s.add(`<path d="M-20 684 C140 642 360 664 620 600 L620 674 C380 740 160 722 -20 770 Z" fill="${s.linAt([[0, "#f8e6b4"], [0.55, "#f0d494"], [1, "#d8b274"]], 0, 620, 0, 780)}"/>`);
  s.add(strokePath("M-20 684 C140 642 360 664 620 600", "#fff6d8", 5, 'opacity="0.75"'));
  s.add(strokePath("M-20 762 C160 716 380 734 620 666", "#c8a468", 4, 'opacity="0.55"'));
  // meadow flowers (background)
  s.add(dust(6940, 46, [20, 566], [580, 640], 46, ["#fff6dc", "#ffd166", "#ff9fb8", "#c9b8ff"], { rMin: 1.6, rMax: 3.6, sparkle: 0.24, oMin: 0.55, oMax: 0.95 }));
  for (const [fx, fy, fh, petal, center] of [
    [52, 614, 56, "#fff6e0", "#ffd166"], [112, 586, 40, "#ffd166", "#e2554a"], [176, 604, 42, "#ff9fb8", "#ffe08a"],
    [516, 582, 54, "#fff6e0", "#ffd166"], [558, 606, 42, "#ffd166", "#e2554a"], [440, 570, 36, "#c9b8ff", "#ffe08a"],
    [24, 568, 38, "#ff9fb8", "#ffe08a"], [588, 556, 34, "#fff6e0", "#ffd166"],
  ] as const) {
    s.add(wildflower(fx, fy, fh, 12, petal, center, "#3f8a4a", 6, ((fx % 7) - 3) * 2));
  }
  s.add(grassTuft(70, 660, 38, "#3f8a4a"), grassTuft(554, 654, 40, "#3f8a4a"), grassTuft(436, 610, 34, "#3f8a4a"));

  // bike shadow
  s.add(ellipse(302, 700, 224, 18, "#2a5a3a", 'opacity="0.3"'));

  // ---- Bicycle ----
  const tire = "#2a2438";
  const frameC = "#e2554a";
  const frameHi = "#ff9a88";
  const cream = "#fff0c8";
  const gold = s.linAt([[0, "#fff0b0"], [0.5, "#f2c04e"], [1, "#b87828"]], 0, 0, 0, 1);
  // wheels
  for (const [wx, wy] of [[108, 642], [512, 622]] as const) {
    s.add(`<circle cx="${wx}" cy="${wy}" r="58" fill="none" stroke="${tire}" stroke-width="11"/>`);
    s.add(`<circle cx="${wx}" cy="${wy}" r="50" fill="none" stroke="${cream}" stroke-width="3.4" opacity="0.85"/>`);
    s.add(`<circle cx="${wx}" cy="${wy}" r="58" fill="none" stroke="#6a6478" stroke-width="2" stroke-dasharray="4 9" opacity="0.6"/>`);
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 * Math.PI) / 180;
      s.add(`<line x1="${wx}" y1="${wy}" x2="${f(wx + Math.cos(a) * 50)}" y2="${f(wy + Math.sin(a) * 50)}" stroke="#e8dcc8" stroke-width="2.2" opacity="0.8"/>`);
    }
    s.add(`<circle cx="${wx}" cy="${wy}" r="9" fill="${gold}"/><circle cx="${wx}" cy="${wy}" r="3.6" fill="#5a3a20"/>`);
  }
  // fenders
  s.add(strokePath("M52 620 C64 574 128 562 168 594", "#5fc8c8", 8), strokePath("M456 598 C474 556 540 552 574 590", "#5fc8c8", 8));
  // frame
  const tube = (d: string, w = 10) => strokePath(d, frameC, w) + strokePath(d, frameHi, w * 0.3, 'opacity="0.65"');
  s.add(
    `<g stroke-linecap="round" fill="none">` +
    // rear triangle
    `<path d="M108 642 L154 584 L204 650 Z" stroke="${frameC}" stroke-width="9"/>` +
    `<path d="M108 642 L154 584 L204 650" stroke="${frameHi}" stroke-width="2.6" opacity="0.6"/>` +
    // long top tube & down tube
    `<path d="M154 584 C230 592 360 580 470 552" stroke="${frameC}" stroke-width="11"/>` +
    `<path d="M204 650 C290 646 390 632 478 574" stroke="${frameC}" stroke-width="11"/>` +
    `<path d="M156 580 C232 588 362 576 468 548" stroke="${frameHi}" stroke-width="3.2" opacity="0.6"/>` +
    `<path d="M206 646 C292 642 390 628 474 570" stroke="${frameHi}" stroke-width="3" opacity="0.55"/>` +
    // head tube & fork
    `<path d="M464 540 L482 592" stroke="${frameC}" stroke-width="12"/>` +
    `<path d="M480 588 L512 622" stroke="${frameC}" stroke-width="10"/>` +
    `<path d="M480 586 L510 618" stroke="${frameHi}" stroke-width="3" opacity="0.6"/>` +
    // chain
    `<path d="M108 650 L204 658" stroke="#3a3448" stroke-width="3" stroke-dasharray="5 4"/>` +
    `<circle cx="204" cy="650" r="15" fill="none" stroke="#3a3448" stroke-width="4"/>` +
    `</g>`,
  );
  // chainring & front chainring detail
  s.add(`<circle cx="204" cy="650" r="9" fill="${gold}"/><circle cx="204" cy="650" r="4" fill="#5a3a20"/>`);
  // seat posts + saddles
  for (const [sx, sy] of [[152, 574], [220, 578], [292, 578], [360, 574], [428, 570]] as const) {
    s.add(`<path d="M${sx} ${sy + 12} L${sx} ${sy + 2}" stroke="#7a5a3a" stroke-width="5"/>`);
    s.add(`<path d="M${sx - 18} ${sy} Q${sx} ${sy - 8} ${sx + 18} ${sy} Q${sx + 14} ${sy + 8} ${sx} ${sy + 6} Q${sx - 14} ${sy + 7} ${sx - 18} ${sy} Z" fill="#8a5a34"/>`);
  }
  // pedals
  for (const [px, py] of [[170, 646], [238, 656], [310, 652], [378, 646], [446, 642]] as const) {
    s.add(`<path d="M${px - 14} ${py} L${px + 14} ${py}" stroke="#4a4458" stroke-width="6" stroke-linecap="round"/>`);
  }
  // handlebars
  s.add(strokePath("M470 552 L468 530 C466 520 486 516 494 524", "#4a4458", 7), strokePath("M456 528 C462 522 470 522 476 524", "#4a4458", 7));
  s.add(`<circle cx="466" cy="526" r="7" fill="${gold}"/><circle cx="466" cy="526" r="3" fill="#fff6d0"/>`);
  // basket with flowers
  s.add(`<path d="M494 554 L540 548 L534 584 L500 588 Z" fill="#d89a54"/>`);
  s.add(`<path d="M496 564 L538 558 M497 576 L536 570 M508 552 L512 588 M522 550 L524 586" stroke="#a86a34" stroke-width="2.4" opacity="0.65"/>`);
  s.add(`<path d="M494 554 Q510 544 540 548" fill="none" stroke="#8a5430" stroke-width="5"/>`);
  s.add(flowerHead(504, 542, 11, "#fff6e0", "#ffd166", 6), flowerHead(524, 538, 12, "#ff9fb8", "#ffe08a", 6), flowerHead(538, 544, 9, "#ffd166", "#e2554a", 6));
  s.add(leaf(514, 548, 18, -40, "#3f9a5a", "#b8e8a8"), leaf(530, 550, 18, 20, "#4faa68", "#b8e8a8"));

  // ---- Riders (left to right) ----
  // 1) OWL
  s.add(
    `<g>` +
    // leg to pedal
    `<path d="M158 576 L172 640" stroke="#c9803a" stroke-width="7" stroke-linecap="round"/><ellipse cx="178" cy="642" rx="13" ry="6" fill="#e8a03a"/>` +
    // body
    `<ellipse cx="156" cy="544" rx="31" ry="35" fill="${s.linAt([[0, "#c89460"], [0.6, "#a87648"], [1, "#845a36"]], 130, 510, 185, 580)}"/>` +
    `<path d="M134 534 C146 520 168 520 178 536 C174 560 162 572 154 574 C144 570 136 556 134 534 Z" fill="#f2dab0"/>` +
    `<path d="M142 546 l8 8 l8 -8 M146 558 l8 8 l8 -8 M150 570 l6 5 l6 -5" fill="none" stroke="#c8a878" stroke-width="2.4" stroke-linecap="round"/>` +
    // folded wing
    `<path d="M172 532 C190 540 192 566 174 578 C178 562 176 546 168 538 Z" fill="#8a5c34"/>` +
    // head
    `<circle cx="158" cy="506" r="26" fill="#b88350"/>` +
    `<path d="M138 490 L132 470 L150 480 Z M178 490 L188 470 L170 480 Z" fill="#9a6a3e"/>` +
    `<circle cx="147" cy="506" r="14" fill="#f6e4bc"/><circle cx="169" cy="506" r="14" fill="#f6e4bc"/>` +
    `<circle cx="149" cy="506" r="6" fill="#ffd166"/><circle cx="167" cy="506" r="6" fill="#ffd166"/><circle cx="150" cy="506" r="3.2" fill="#2a1a2a"/><circle cx="166" cy="506" r="3.2" fill="#2a1a2a"/>` +
    `<circle cx="148.6" cy="504.6" r="1.1" fill="#fff"/><circle cx="164.6" cy="504.6" r="1.1" fill="#fff"/>` +
    `<path d="M158 512 L152 522 L158 526 L164 522 Z" fill="#f2a03a"/>` +
    // scarf
    `<path d="M136 528 Q158 538 180 528 L181 538 Q158 548 135 538 Z" fill="#3fa8b8"/>` +
    // arm forward
    `<path d="M174 534 C188 536 200 542 208 548" fill="none" stroke="#b88350" stroke-width="11" stroke-linecap="round"/><circle cx="209" cy="548" r="6" fill="#9a6a3e"/>` +
    `</g>`,
  );
  // 2) RABBIT
  s.add(
    `<g>` +
    `<path d="M220 576 L234 640 L246 642" fill="none" stroke="#f4e8d8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="246" cy="642" rx="11" ry="6" fill="#f4e8d8"/>` +
    // body with blue overalls
    `<ellipse cx="224" cy="550" rx="27" ry="34" fill="${s.linAt([[0, "#fffaf0"], [0.7, "#f0e2ce"], [1, "#d8c4aa"]], 196, 516, 252, 580)}"/>` +
    `<path d="M199 558 C216 552 238 552 251 560 L247 586 C232 590 210 590 198 584 Z" fill="#4f9ad8"/>` +
    `<path d="M210 560 L214 540 M240 560 L238 540" stroke="#4f9ad8" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="214" cy="540" r="4" fill="#ffd166"/><circle cx="238" cy="540" r="4" fill="#ffd166"/>` +
    `<path d="M214 568 L236 568" stroke="#3a7ab8" stroke-width="3" opacity="0.6"/>` +
    // ear back (floppy)
    `<path d="M236 498 C248 464 264 460 268 472 C270 488 252 504 240 508 Z" fill="#fff4e6"/><path d="M242 496 C252 474 260 472 262 480 C262 490 252 500 244 504 Z" fill="#ffb0b8"/>` +
    // ear upright
    `<path d="M218 500 C210 464 216 440 226 442 C236 446 236 474 230 500 Z" fill="#fff4e6"/><path d="M221 496 C216 468 220 452 226 452 C231 456 230 476 226 498 Z" fill="#ffb0b8"/>` +
    // head
    `<circle cx="230" cy="512" r="23" fill="#fff8ee"/>` +
    `<ellipse cx="245" cy="520" rx="12" ry="10" fill="#fffdf8"/>` +
    `<circle cx="236" cy="504" r="4.2" fill="#2a1a2a"/><circle cx="237" cy="502.8" r="1.4" fill="#fff"/>` +
    `<ellipse cx="254" cy="516" rx="4.6" ry="3.6" fill="#ff8a9a"/>` +
    `<path d="M250 522 Q246 528 240 524 M250 522 Q254 528 258 524" fill="none" stroke="#b07a6a" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M250 518 L274 512 M250 522 L276 524 M248 526 L270 536" stroke="#c8a890" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>` +
    // arm forward
    `<path d="M246 546 C260 544 272 546 282 548" fill="none" stroke="#fff4e6" stroke-width="11" stroke-linecap="round"/><circle cx="283" cy="548" r="6" fill="#fff8ee"/>` +
    `</g>`,
  );
  // 3) BEAR (big, center)
  s.add(
    `<g>` +
    // legs
    `<path d="M286 570 L304 630 L322 634" fill="none" stroke="#8a5a38" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="324" cy="636" rx="17" ry="9" fill="#7a4c2c"/>` +
    `<path d="M276 572 L284 642" stroke="#7a4c2c" stroke-width="15" stroke-linecap="round"/><ellipse cx="288" cy="646" rx="14" ry="8" fill="#6a3e22"/>` +
    // body
    `<ellipse cx="292" cy="542" rx="39" ry="45" fill="${s.linAt([[0, "#cf905c"], [0.55, "#ae7244"], [1, "#84502c"]], 254, 496, 332, 588)}"/>` +
    `<ellipse cx="301" cy="554" rx="24" ry="30" fill="#ecc898"/>` +
    // red bandana
    `<path d="M268 522 C282 516 304 516 320 524 L314 540 C298 532 280 532 266 538 Z" fill="#e2554a"/>` +
    `<path d="M276 530 C280 522 284 518 290 514" fill="none" stroke="#ffb0a0" stroke-width="3" opacity="0.5"/>` +
    // arm to fox
    `<path d="M320 532 C332 534 342 540 350 544" fill="none" stroke="#ae7244" stroke-width="16" stroke-linecap="round"/><circle cx="351" cy="544" r="8" fill="#8a5a38"/>` +
    // head
    `<circle cx="280" cy="466" r="12" fill="#ae7244"/><circle cx="280" cy="466" r="6" fill="#e8b888"/>` +
    `<circle cx="330" cy="464" r="12" fill="#ae7244"/><circle cx="330" cy="464" r="6" fill="#e8b888"/>` +
    `<circle cx="304" cy="490" r="30" fill="${s.linAt([[0, "#cf905c"], [1, "#9a6238"]], 276, 462, 334, 520)}"/>` +
    `<ellipse cx="318" cy="500" rx="17" ry="13" fill="#f0d0a4"/>` +
    `<ellipse cx="324" cy="494" rx="7.5" ry="5.4" fill="#3a2418"/><ellipse cx="322" cy="492" rx="2.2" ry="1.4" fill="#fff" opacity="0.6"/>` +
    `<path d="M318 502 Q320 508 326 502" fill="none" stroke="#6a4028" stroke-width="2.4" stroke-linecap="round"/>` +
    `<circle cx="295" cy="480" r="4.8" fill="#2a1820"/><circle cx="317" cy="478" r="4.8" fill="#2a1820"/><circle cx="296.4" cy="478.6" r="1.6" fill="#fff"/><circle cx="318.4" cy="476.6" r="1.6" fill="#fff"/>` +
    `<circle cx="288" cy="492" r="7" fill="#ff8a8a" opacity="0.4"/><circle cx="330" cy="488" r="6" fill="#ff8a8a" opacity="0.4"/>` +
    `</g>`,
  );
  // 4) FOX
  s.add(
    `<g>` +
    // tail behind
    `<path d="M344 554 C324 560 316 540 324 522 C334 524 342 538 348 548 Z" fill="#f08a3a"/><path d="M322 524 C326 522 330 526 330 532 C328 530 324 528 322 524 Z" fill="#fff0dc"/>` +
    // leg
    `<path d="M362 574 L376 636 L390 638" fill="none" stroke="#5a3a2a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="392" cy="638" rx="12" ry="6" fill="#4a2e20"/>` +
    // body
    `<ellipse cx="360" cy="548" rx="26" ry="33" fill="${s.linAt([[0, "#ffb05a"], [0.55, "#f08a3a"], [1, "#c8682a"]], 336, 518, 388, 580)}"/>` +
    `<ellipse cx="370" cy="552" rx="14" ry="22" fill="#fff0dc"/>` +
    // green vest
    `<path d="M352 538 C364 546 378 548 388 542 L386 570 C376 576 362 574 354 566 Z" fill="#3f8a7a"/>` +
    `<path d="M356 540 L354 526 M380 540 L382 526" stroke="#3f8a7a" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="359" cy="548" r="3.4" fill="#ffd166"/>` +
    // arm to child
    `<path d="M384 540 C396 540 406 542 414 546" fill="none" stroke="#f08a3a" stroke-width="11" stroke-linecap="round"/><circle cx="415" cy="546" r="6" fill="#5a3a2a"/>` +
    // ears
    `<path d="M350 494 L346 462 L368 480 Z" fill="#f08a3a"/><path d="M352 488 L350 470 L362 482 Z" fill="#5a3a2a"/>` +
    `<path d="M372 484 L390 456 L398 484 Z" fill="#f08a3a"/><path d="M376 482 L387 466 L391 482 Z" fill="#5a3a2a"/>` +
    // head
    `<circle cx="370" cy="508" r="23" fill="${s.linAt([[0, "#ffb05a"], [1, "#e87c30"]], 348, 486, 394, 530)}"/>` +
    `<path d="M384 498 C398 502 412 508 418 514 C408 522 396 524 384 522 Z" fill="#f08a3a"/>` +
    `<path d="M384 516 C396 518 408 518 416 514 C408 524 394 526 384 522 Z" fill="#fff0dc"/>` +
    `<circle cx="418" cy="514" r="4.8" fill="#2a1820"/><circle cx="416.6" cy="512.6" r="1.4" fill="#fff"/>` +
    `<circle cx="380" cy="502" r="4.2" fill="#2a1820"/><circle cx="381.4" cy="500.8" r="1.4" fill="#fff"/>` +
    `<ellipse cx="386" cy="514" rx="10" ry="7" fill="#fff0dc" opacity="0.55"/>` +
    `<path d="M400 524 Q406 528 412 522" fill="none" stroke="#8a4020" stroke-width="2.2" stroke-linecap="round"/>` +
    // scarf
    `<path d="M352 530 Q370 538 388 528 L388 538 Q370 548 350 540 Z" fill="#e2554a"/>` +
    `<path d="M354 536 C340 532 330 540 318 532 C328 548 342 548 354 544 Z" fill="#e2554a"/>` +
    `</g>`,
  );
  // 5) CHILD (front, holding handlebar)
  s.add(
    `<g>` +
    // leg
    `<path d="M430 572 L444 634 L456 638" fill="none" stroke="#3f6aa8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="460" cy="638" rx="12" ry="7" fill="#8a4a3a"/>` +
    // coat
    `<ellipse cx="430" cy="544" rx="25" ry="34" fill="${s.linAt([[0, "#ffe08a"], [0.6, "#ffc04a"], [1, "#e8933a"]], 404, 510, 458, 580)}"/>` +
    `<path d="M412 548 C424 556 440 556 452 548" fill="none" stroke="#d88a2a" stroke-width="2.6" opacity="0.6"/>` +
    `<circle cx="440" cy="554" r="3.2" fill="#fff3cf"/><circle cx="440" cy="566" r="3.2" fill="#fff3cf"/>` +
    `<path d="M416 578 C426 584 438 584 448 576 L446 584 C436 590 424 590 414 584 Z" fill="#e8933a" opacity="0.7"/>` +
    // scarf
    `<path d="M410 518 Q430 528 448 516 L448 528 Q430 538 408 528 Z" fill="#e2554a"/>` +
    `<path d="M414 524 C398 518 386 528 370 518 C380 536 398 538 414 534 Z" fill="#e2554a"/>` +
    // arm to handlebar
    `<path d="M448 538 C458 534 466 530 472 529" fill="none" stroke="#ffc04a" stroke-width="11" stroke-linecap="round"/><circle cx="474" cy="529" r="6" fill="#ffd8b8"/>` +
    // head
    `<circle cx="436" cy="506" r="21" fill="#ffd8b8"/>` +
    `<path d="M416 504 C412 484 430 474 446 480 C456 484 458 496 456 506 C450 494 434 490 416 504 Z" fill="#6a4030"/>` +
    `<path d="M414 508 C406 510 404 522 412 526 C412 518 414 514 418 512 Z" fill="#6a4030"/>` +
    `<path d="M418 494 C426 478 452 476 460 490 C454 486 446 490 442 496 C436 488 426 490 418 494 Z" fill="#e2554a"/>` +
    `<path d="M458 490 C466 488 472 494 470 500 C464 498 460 496 456 496 Z" fill="#e2554a"/>` +
    `<path d="M444 506 C448 510 454 510 458 506" fill="none" stroke="#6a4030" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="448" cy="509" r="3.4" fill="#2a1820"/><circle cx="449" cy="508" r="1.1" fill="#fff"/>` +
    `<path d="M442 521 Q448 527 455 520" fill="none" stroke="#b0564a" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="448" cy="516" r="4.4" fill="#ff8a8a" opacity="0.55"/>` +
    `</g>`,
  );

  // motion lines, dust & butterflies
  s.add(strokePath("M36 600 L-10 608 M48 628 L8 634 M30 660 L-8 666", "#fff8e8", 4, 'opacity="0.7"'));
  s.add(strokePath("M18 556 L-8 560", "#fff8e8", 3.2, 'opacity="0.55"'));
  s.add(s.halo(58, 690, 50, "#fff3c8", 0.3, 0.4));
  s.add(`<circle cx="48" cy="692" r="15" fill="#fff3d8" opacity="0.65"/><circle cx="22" cy="696" r="10" fill="#fff3d8" opacity="0.5"/><circle cx="74" cy="682" r="9" fill="#fff3d8" opacity="0.5"/>`);
  // butterflies
  for (const [bx, by, bs, bc1, bc2, br] of [[134, 472, 1.1, "#ff9fb8", "#ffd166", -22], [492, 464, 1.0, "#ffd166", "#ff9fb8", 18], [336, 418, 0.85, "#8fd8ff", "#ffd6e8", -10]] as const) {
    s.add(butterfly(bx, by, bs, br, bc1, bc2));
  }
  s.add(scatter(6980, 36, [20, 360, 580, 660], ["#fff6dc", "#ffd166", "#ff9fb8", "#c9b8ff", "#bff4ff"], 1.8, 4.2, 0.5, 0.95));
  s.add(sparkle(300, 82, 9, "#fff6dc", 0.95), sparkle(566, 300, 8, "#fff", 0.9), sparkle(50, 430, 7, "#ffe9a8", 0.85), sparkle(230, 332, 6, "#fff6dc", 0.85), sparkle(544, 720, 7, "#fff", 0.85));
  // foreground flowers & grass
  s.add(grassTuft(18, 806, 66, "#2f7a46"), grassTuft(88, 808, 46, "#2f7a46"), grassTuft(580, 804, 68, "#2f7a46"), grassTuft(510, 808, 46, "#2f7a46"));
  s.add(wildflower(46, 796, 68, 18, "#fff6e0", "#ffd166", "#2f7a46", 7, -5), wildflower(108, 804, 48, 14, "#ff9fb8", "#ffe08a", "#2f7a46", 6, 4), wildflower(562, 796, 62, 18, "#ffd166", "#e2554a", "#2f7a46", 7, 5), wildflower(598, 800, 46, 13, "#c9b8ff", "#ffe08a", "#2f7a46", 6, -4), wildflower(490, 804, 40, 12, "#fff6e0", "#ffd166", "#2f7a46", 6, 2));
  s.vignette(0.28, "#163a4a");
}

/* ================================================================== */
/* 70 — The Bookshop Cat                                               */
/* ================================================================== */

function flyingBook(x: number, y: number, s: number, rot: number, cover: string, pages = "#fff3dc", wing = true): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})">` +
    (wing ? `<path d="M-4 -8 C-22 -28 -40 -26 -44 -14 C-34 -16 -24 -10 -16 -2 C-28 -6 -38 -2 -40 8 C-26 4 -14 4 -4 4 Z" fill="#fff8ec" opacity="0.92"/><path d="M4 -8 C22 -28 40 -26 44 -14 C34 -16 24 -10 16 -2 C28 -6 38 -2 40 8 C26 4 14 4 4 4 Z" fill="#fff8ec" opacity="0.92"/>` : "") +
    `<rect x="-18" y="-6" width="36" height="26" rx="3" fill="${cover}"/>` +
    `<rect x="-14" y="-3" width="30" height="20" rx="2" fill="${pages}"/>` +
    `<path d="M0 -3 L0 17" stroke="${cover}" stroke-width="2.4"/>` +
    `<path d="M-18 -2 L-14 -3 L-14 17 L-18 20 Z" fill="#000" opacity="0.15"/>` +
    `<path d="M-12 4 L-4 4 M-12 9 L-5 9 M4 4 L12 4 M5 9 L12 9" stroke="#c8a878" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>` +
    `</g>`
  );
}

export function card70(s: Scene): void {
  const sky = s.lin([
    [0, "#1c245c"],
    [0.24, "#43387e"],
    [0.48, "#8c508c"],
    [0.68, "#dc7a7c"],
    [0.84, "#ffb07a"],
    [1, "#ffd49a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(7001, 22, [0, 0, 600, 260], ["#fff7d6", "#ffe9a8", "#ffd0e0"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6, oMin: 0.35, oMax: 0.85 }));
  s.add(s.halo(90, 102, 80, "#fff0c8", 0.36, 0.38));
  s.add(crescent(90, 102, 24, "#fff3cf", -22, 1, `filter="${s.glow(5, 2)}"`));
  s.add(cloud(116, 178, 220, "#7c5a9c", 0.5), cloud(494, 170, 210, "#e88a8a", 0.55), cloud(478, 332, 180, "#ffb8a0", 0.55), cloud(62, 376, 170, "#c88aa8", 0.45), cloud(310, 82, 150, "#5c4a90", 0.35));
  s.add(s.halo(320, 600, 280, "#ffd08a", 0.35, 0.38));
  // birds silhouettes
  s.add(birdSil(248, 150, 0.7, "#3a2c5e", 0.75, -8), birdSil(286, 128, 0.5, "#3a2c5e", 0.7, 6), birdSil(532, 262, 0.62, "#4a2c5e", 0.7, -4));

  // ---- Distant rooftops ----
  s.add(ridge([[0, 624], [110, 594], [230, 614], [360, 588], [480, 612], [600, 596]], "#4a3268", 820, { opacity: 0.85 }));
  function roofBuilding(x: number, y: number, w: number, h: number, wall: string, roof: string, chimney: boolean, seed: number): string {
    const r = rng(seed);
    let g = `<g>`;
    const top = y - h;
    g += `<rect x="${x}" y="${top}" width="${w}" height="${h + 10}" fill="${wall}"/>`;
    // pitched roof
    g += `<path d="M${x - 8} ${top} L${x + w / 2} ${top - w * 0.38} L${x + w + 8} ${top} Z" fill="${roof}"/>`;
    g += `<path d="M${x - 8} ${top} L${x + w / 2} ${top - w * 0.38}" stroke="#ffffff" stroke-width="2.6" opacity="0.2"/>`;
    if (chimney) {
      const cx = x + w * (0.62 + r() * 0.18);
      g += `<rect x="${cx}" y="${top - w * 0.4}" width="13" height="26" fill="${wall}"/><rect x="${cx - 3}" y="${top - w * 0.4 - 4}" width="19" height="6" rx="2" fill="${roof}"/>`;
    }
    // glowing windows
    const cols = Math.max(1, Math.floor(w / 38));
    for (let c = 0; c < cols; c++) {
      for (let row = 0; row < 2; row++) {
        if (r() < 0.5) {
          const wx = x + 14 + c * ((w - 26) / cols);
          const wy = top + 16 + row * 30;
          if (wy + 14 < y + 2) {
            g += `<rect x="${f(wx)}" y="${f(wy)}" width="12" height="15" rx="2" fill="${r() < 0.7 ? "#ffd166" : "#ffb36a"}" opacity="0.92"/>`;
          }
        }
      }
    }
    // dormer window on roof
    if (r() < 0.42 && w > 50) {
      const dx = x + w * (0.32 + r() * 0.3);
      const dy = top - w * 0.18;
      g += `<path d="M${f(dx - 10)} ${f(dy + 10)} L${f(dx)} ${f(dy - 8)} L${f(dx + 10)} ${f(dy + 10)} Z" fill="${roof}"/>`;
      g += `<rect x="${f(dx - 6)}" y="${f(dy + 2)}" width="12" height="12" rx="2" fill="#ffe0a0"/>`;
    }
    g += `</g>`;
    return g;
  }
  // back row of roofs
  s.add(
    roofBuilding(-10, 668, 92, 86, "#3a2c64", "#5a3a70", true, 7002) +
    roofBuilding(72, 680, 78, 104, "#43306a", "#7a4272", false, 7003) +
    roofBuilding(162, 672, 96, 94, "#34285e", "#4f3a78", true, 7004) +
    roofBuilding(250, 690, 70, 120, "#3d2e64", "#6a3c74", true, 7005) +
    roofBuilding(368, 676, 86, 90, "#3a2c60", "#58407e", false, 7006) +
    roofBuilding(452, 682, 76, 108, "#40306a", "#7c4478", true, 7007) +
    roofBuilding(520, 668, 92, 88, "#352a60", "#543a76", false, 7008),
  );
  // church spire
  s.add(`<g transform="translate(140 634)"><rect x="-14" y="-46" width="28" height="70" fill="#3a3066"/><path d="M-18 -46 L0 -108 L18 -46 Z" fill="#4f3c7a"/><circle cx="0" cy="-62" r="7" fill="#ffe0a0"/><path d="M0 -108 L0 -126" stroke="#c8a060" stroke-width="3"/><path d="M0 -124 L14 -118 L0 -112 Z" fill="#ff9a8a"/></g>`);
  // closer rooftops
  s.add(
    roofBuilding(-26, 760, 128, 122, "#2b2456", "#3f3568", true, 7010) +
    roofBuilding(118, 752, 106, 100, "#30275c", "#4d3a70", false, 7011) +
    roofBuilding(320, 760, 118, 112, "#2a2354", "#443668", true, 7012) +
    roofBuilding(462, 754, 110, 128, "#2e2658", "#393066", true, 7013) +
    roofBuilding(556, 772, 88, 108, "#282252", "#3c3264", false, 7014),
  );
  // tree tops poking between
  s.add(foliageCluster(256, 724, 42, ["#2f3a5a", "#3a4668", "#46527a"], 7015, 9), foliageCluster(450, 718, 38, ["#2f3a5a", "#3a4668", "#46527a"], 7016, 8));
  // glow from town windows
  s.add(`<g opacity="0.5">${[40, 190, 280, 398, 500, 580].map((gx) => `<circle cx="${gx}" cy="${700 + (gx % 23)}" r="26" fill="#ffb86b" filter="${s.blur(7)}"/>`).join("")}</g>`);

  // mid clouds between shop and town
  s.add(cloud(110, 640, 300, "#e8b4d0", 0.86), cloud(504, 622, 290, "#f4c0c8", 0.82), cloud(304, 704, 350, "#c89ecc", 0.72));
  s.add(cloud(64, 712, 220, "#f4c8d8", 0.62), cloud(548, 720, 220, "#f4c8d0", 0.6));

  // ---- Balloon strings & balloons ----
  const balloonDefs: Array<[number, number, number, number, string, string, number, number]> = [
    // x, y, rx, ry, fill, hi, attachX, attachY
    [186, 204, 29, 36, "#b48cff", "#eee2ff", 196, 372],
    [248, 220, 28, 34, "#7fd6a8", "#dcffe8", 244, 360],
    [408, 200, 31, 38, "#ff9a6a", "#ffe0cc", 404, 368],
    [336, 224, 29, 35, "#ffb0c8", "#ffe4ec", 346, 356],
    [226, 152, 36, 44, "#ff7a8a", "#ffd4dc", 226, 344],
    [292, 114, 40, 48, "#5fc8d0", "#d4f8f8", 290, 332],
    [356, 142, 36, 44, "#ffd166", "#fff0c0", 352, 340],
    [300, 178, 32, 39, "#ff8a5a", "#ffd8c0", 310, 350],
  ];
  for (const [bx, by, brx, bry, fill, hi, ax, ay] of balloonDefs) {
    const knotY = by + bry + 8;
    s.add(strokePath(`M${f(bx)} ${f(knotY)} C${f(bx - 26)} ${f(knotY + 40)} ${f(ax + 18)} ${f((knotY + ay) / 2)} ${f(ax)} ${f(ay)}`, "#ffe9c8", 2.2, 'opacity="0.72"'));
  }
  for (const [bx, by, brx, bry, fill, hi] of balloonDefs) {
    s.add(balloonShape(bx, by, brx, bry, fill, hi));
  }
  // extra little highlight sparkles on balloons
  s.add(sparkle(304, 92, 7, "#fff6dc", 0.9), sparkle(206, 134, 6, "#fff", 0.85), sparkle(382, 128, 6, "#fff6dc", 0.85));

  // ---- Flying bookshop ----
  const woodG = s.linAt([[0, "#ffe6b4"], [0.4, "#f4c888"], [0.8, "#d89a5e"], [1, "#b06e40"]], 156, 392, 444, 570);
  const roofG = s.linAt([[0, "#3f8c96"], [0.45, "#2f707e"], [1, "#1e4c62"]], 160, 300, 440, 400);
  const darkWood = "#5e3824";
  const brass = s.linAt([[0, "#fff0b0"], [0.5, "#e8b450"], [1, "#a86a28"]], 0, 0, 0, 1);
  s.add(s.halo(300, 470, 220, "#ffd68a", 0.26, 0.42));
  // hanging ropes under shop for ladder & anchor (behind shop)
  // wooden keel / base
  s.add(`<path d="M170 556 C160 590 190 608 300 610 C410 608 440 590 430 556 Z" fill="${s.linAt([[0, "#a86a3c"], [0.6, "#7a4628"], [1, "#4e2a1c"]], 180, 556, 420, 610)}"/>`);
  s.add(`<path d="M170 562 C200 584 400 584 430 562" fill="none" stroke="#e0a068" stroke-width="4" opacity="0.5"/>`);
  // small rudder
  s.add(`<path d="M204 574 L180 596 L190 612 L216 592 Z" fill="#6a3a22"/>`);
  // facade
  s.add(`<rect x="156" y="392" width="288" height="170" rx="10" fill="${woodG}"/>`);
  // timber frame
  s.add(`<path d="M156 408 L444 408 M174 394 L174 560 M426 394 L426 560 M444 446 L444 560 M156 446 L156 560" stroke="${darkWood}" stroke-width="7" opacity="0.7"/>`);
  s.add(`<rect x="156" y="392" width="288" height="170" rx="10" fill="none" stroke="${darkWood}" stroke-width="8"/>`);
  s.add(`<path d="M164 420 C210 414 260 416 300 418" fill="none" stroke="#fff6dc" stroke-width="4" opacity="0.4"/>`);
  // roof
  s.add(`<path d="M136 402 L300 292 L464 402 C440 412 400 416 300 416 C200 416 160 412 136 402 Z" fill="${roofG}"/>`);
  s.add(`<path d="M300 292 L464 402 C440 412 400 416 300 416 Z" fill="#000000" opacity="0.12"/>`);
  s.add(`<path d="M300 292 L150 398 M300 292 L450 398" stroke="#6fc0c0" stroke-width="4" opacity="0.45"/>`);
  for (let i = 1; i <= 4; i++) {
    const t = i / 5;
    s.add(strokePath(`M${f(300 - 152 * t)} ${f(400 - 100 * t * 0.92)} Q300 ${f(410 - 92 * t)} ${f(300 + 152 * t)} ${f(400 - 100 * t * 0.92)}`, "#1a4256", 2.8, 'opacity="0.55"'));
  }
  // scalloped roof trim
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const x = 144 + 312 * t;
    const y = 400 + 12 * Math.sin(t * Math.PI);
    s.add(`<path d="M${f(x - 15)} ${f(y)} Q${f(x)} ${f(y + 20)} ${f(x + 15)} ${f(y)} Z" fill="${i % 2 === 0 ? "#ff9a8a" : "#ffe0a8"}"/>`);
  }
  // ridge ornament / finial
  s.add(`<path d="M300 292 L300 274" stroke="${brass}" stroke-width="5" stroke-linecap="round"/><circle cx="300" cy="270" r="8" fill="${brass}"/><path d="M300 266 C316 260 328 268 340 262 C328 280 312 282 300 278 Z" fill="#ff9a8a"/>`);
  // chimney
  s.add(`<rect x="366" y="310" width="24" height="58" rx="4" fill="#7a4628"/><rect x="362" y="304" width="32" height="10" rx="4" fill="#a86a3c"/>`);
  s.add(`<circle cx="382" cy="284" r="11" fill="#fff6ec" opacity="0.55"/><circle cx="396" cy="264" r="14" fill="#fff6ec" opacity="0.42"/><circle cx="378" cy="242" r="10" fill="#fff6ec" opacity="0.32"/>`);

  // big display window (left)
  s.add(s.halo(246, 474, 110, "#ffd166", 0.5, 0.4));
  s.add(`<rect x="176" y="430" width="136" height="100" rx="8" fill="${darkWood}"/>`);
  s.add(`<rect x="184" y="438" width="120" height="84" rx="5" fill="${s.lin([[0, "#fff6cf"], [0.55, "#ffdf96"], [1, "#ffb85c"]])}"/>`);
  // window shelves & books
  s.add(`<path d="M184 466 L304 466 M184 492 L304 492 M184 510 L304 510" stroke="#a86a34" stroke-width="4"/>`);
  const spineCols = ["#e2554a", "#3f9ad8", "#5fc8c8", "#b48cff", "#ff9fb8", "#8fd06a", "#ffd166", "#f08a3a"];
  const randSp = rng(7030);
  for (let row = 0; row < 3; row++) {
    let bx = 190;
    const shelfY = 438 + 28 + row * 27;
    const hMax = row === 2 ? 18 : 22;
    while (bx < 296) {
      const bw = 8.5 + randSp() * 7;
      const bh = hMax - randSp() * 7;
      if (randSp() < 0.85) {
        const col = pick(randSp, spineCols);
        s.add(`<rect x="${f(bx)}" y="${f(shelfY - bh)}" width="${f(bw)}" height="${f(bh)}" rx="1.5" fill="${col}"/>`);
        if (randSp() < 0.45) s.add(`<path d="M${f(bx + 2)} ${f(shelfY - bh + 4)} L${f(bx + bw - 2)} ${f(shelfY - bh + 4)}" stroke="#fff6dc" stroke-width="1.4" opacity="0.5"/>`);
      }
      bx += bw + 1.8;
    }
  }
  // open book on display + tiny lamp inside window
  s.add(`<g transform="translate(246 500) rotate(-3)"><path d="M-24 6 C-16 -2 -6 -4 0 0 C6 -4 16 -2 24 6 L24 12 C16 6 6 4 0 8 C-6 4 -16 6 -24 12 Z" fill="#fffaf0"/><path d="M0 0 L0 8" stroke="#c8a878" stroke-width="2"/><path d="M-24 6 C-16 -2 -6 -4 0 0 C6 -4 16 -2 24 6" fill="none" stroke="#e2554a" stroke-width="3"/></g>`);
  s.add(`<circle cx="232" cy="448" r="6" fill="#fffbe8" filter="${s.glow(4, 2)}"/>`);
  // window glint
  s.add(`<path d="M192 444 C206 442 218 442 230 444" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`);
  // awning
  for (let i = 0; i < 8; i++) {
    const ax = 172 + i * 17.5;
    s.add(`<path d="M${f(ax)} 420 L${f(ax + 17.5)} 420 L${f(ax + 19.5)} 434 Q${f(ax + 8.75)} 442 ${f(ax - 2)} 434 Z" fill="${i % 2 === 0 ? "#ff8a7a" : "#fff0d0"}"/>`);
  }
  s.add(`<path d="M170 420 L314 420" stroke="${darkWood}" stroke-width="5" stroke-linecap="round"/>`);
  // flower box under window
  s.add(`<rect x="184" y="530" width="122" height="14" rx="4" fill="#5e3824"/><rect x="188" y="528" width="114" height="6" rx="3" fill="#8a5434"/>`);
  for (let i = 0; i < 6; i++) {
    const fx = 200 + i * 20;
    s.add(leaf(fx, 532, 15, i % 2 === 0 ? -50 : -130, "#3f9a62", "#b8e8a8"));
    s.add(flowerHead(fx + (i % 2) * 3, 524 - (i % 3) * 3, 8.5, ["#ff8fa8", "#ffd166", "#ffb0d0"][i % 3], "#ffe9a8", 5, i * 24));
  }

  // door (right)
  s.add(s.halo(358, 488, 60, "#ffd166", 0.42, 0.4));
  s.add(`<path d="M328 552 L328 446 C328 426 344 418 358 416 C372 418 388 426 388 446 L388 552 Z" fill="${darkWood}"/>`);
  s.add(`<path d="M335 548 L335 448 C335 432 348 425 358 424 C368 425 381 432 381 448 L381 548 Z" fill="${s.lin([[0, "#fff3c4"], [0.6, "#ffd27a"], [1, "#e89a48"]])}"/>`);
  s.add(`<path d="M358 424 L358 548 M335 474 L381 474" stroke="${darkWood}" stroke-width="4" opacity="0.75"/>`);
  s.add(`<path d="M343 548 L343 504 L373 504 L373 548 Z" fill="#a86a3c"/><path d="M346 510 L370 510 M346 522 L370 522 M346 534 L370 534" stroke="#7a4628" stroke-width="2.5" opacity="0.6"/>`);
  s.add(`<circle cx="374" cy="490" r="4.6" fill="${brass}"/><circle cx="374" cy="490" r="1.8" fill="#6a4020"/>`);
  s.add(`<rect x="316" y="548" width="84" height="12" rx="4" fill="#6a3e24"/><rect x="320" y="546" width="76" height="5" rx="2.5" fill="#b87844"/>`);

  // hanging sign with book emblem
  s.add(`<path d="M398 408 C420 404 436 406 452 410 L452 414 C436 410 420 408 398 412 Z" fill="#3a2a30"/>`);
  s.add(`<path d="M440 410 L440 430" stroke="#3a2a30" stroke-width="4"/>`);
  s.add(`<g transform="translate(440 448) rotate(-4)">` +
    `<path d="M-28 -18 L0 -24 L28 -18 L28 20 L0 14 L-28 20 Z" fill="#8a5434" stroke="#5e3824" stroke-width="3"/>` +
    `<path d="M-22 -12 C-12 -16 -4 -16 0 -13 C4 -16 12 -16 22 -12 L22 12 C12 8 4 8 0 11 C-4 8 -12 8 -22 12 Z" fill="#fff3dc"/>` +
    `<path d="M0 -13 L0 11" stroke="#8a5434" stroke-width="2.4"/>` +
    `<path d="M-15 -4 C-10 -6 -6 -6 -4 -5 M4 -5 C8 -6 12 -6 15 -4 M-15 3 C-10 1 -6 1 -4 2 M4 2 C8 1 12 1 15 3" stroke="#c8a878" stroke-width="2" stroke-linecap="round" fill="none"/>` +
    `</g>`);
  s.add(s.halo(440, 448, 48, "#ffd166", 0.22, 0.4));
  // lantern by door
  s.add(s.halo(324, 434, 36, "#ffd166", 0.55, 0.4));
  s.add(`<path d="M324 420 L324 428" stroke="#3a2a30" stroke-width="3"/><path d="M316 430 L332 430 L330 420 L318 420 Z" fill="#3a2a30"/><rect x="317" y="430" width="14" height="18" rx="4" fill="${s.lin([[0, "#fffbe0"], [1, "#ffb84a"]])}" filter="${s.glow(4, 2)}"/><path d="M314 448 L334 448" stroke="#3a2a30" stroke-width="4" stroke-linecap="round"/>`);

  // ---- Cat bookseller on right platform ----
  // little platform/step
  s.add(`<path d="M398 552 L474 552 L466 566 L406 566 Z" fill="#8a5434"/><path d="M398 552 L474 552" stroke="#e0a878" stroke-width="4"/>`);
  s.add(`<path d="M410 566 L400 592 M462 566 L472 592" stroke="#5e3824" stroke-width="6" stroke-linecap="round"/>`);
  // stack of books beside cat
  s.add(bookStack(458, 550, 42, ["#3f9ad8", "#e2554a", "#ffd166"], 0.78, 0));
  s.add(s.halo(430, 504, 76, "#ffd68a", 0.3, 0.4));
  s.add(
    `<g transform="translate(426 514)">` +
    // tail
    `<path d="M18 34 C44 40 56 20 50 0 C46 -14 32 -16 30 -4 C38 -8 42 2 38 12 C34 22 26 26 16 26 Z" fill="#f08a3a"/>` +
    `<path d="M36 26 C44 20 46 10 44 2 M24 30 C34 28 40 22 42 16" fill="none" stroke="#c86a26" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>` +
    // body
    `<path d="M-25 40 C-31 14 -24 -10 0 -14 C22 -12 29 12 25 40 Z" fill="${s.linAt([[0, "#ffb05a"], [0.6, "#f08a3a"], [1, "#c8682a"]], -22, -10, 24, 40)}"/>` +
    // white belly/chest
    `<ellipse cx="-4" cy="18" rx="15" ry="23" fill="#fff4e6"/>` +
    // green apron/vest
    `<path d="M-24 14 C-28 26 -26 36 -22 40 L-16 40 C-18 30 -18 20 -16 10 Z" fill="#3f8a6a"/>` +
    `<path d="M22 12 C27 22 28 32 24 40 L17 40 C20 30 20 20 17 10 Z" fill="#3f8a6a"/>` +
    `<path d="M-14 4 L-10 16 M14 4 L10 16" stroke="#3f8a6a" stroke-width="4.4" stroke-linecap="round"/>` +
    `<path d="M-10 22 L14 22 L12 38 L-8 38 Z" fill="#2f7a5e"/>` +
    `<circle cx="-8" cy="20" r="3" fill="#ffd166"/><circle cx="12" cy="20" r="3" fill="#ffd166"/>` +
    `<path d="M-2 27 L8 27" stroke="#bff4e0" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>` +
    // front paws/legs
    `<path d="M-12 30 L-13 44 L-2 44 L-2 32" fill="#fff4e6"/><path d="M5 32 L6 44 L17 44 L16 30" fill="#fff4e6"/>` +
    `<path d="M-12 37 L-12 42 M-7 37 L-7 42 M9 37 L9 42 M14 37 L14 42" stroke="#d8c0a8" stroke-width="1.8" stroke-linecap="round"/>` +
    // book held in paw
    `<g transform="translate(4 26) rotate(-8)"><rect x="-13" y="-9" width="26" height="18" rx="3" fill="#3f9ad8"/><rect x="-10" y="-6" width="9" height="12" fill="#fff3dc"/><rect x="1" y="-6" width="9" height="12" fill="#fff3dc"/><path d="M0 -6 L0 6" stroke="#3f9ad8" stroke-width="2"/></g>` +
    // waving arm/paw
    `<path d="M-17 10 C-27 4 -34 -4 -36 -12" fill="none" stroke="#f08a3a" stroke-width="10" stroke-linecap="round"/><circle cx="-37" cy="-14" r="7" fill="#fff4e6"/><circle cx="-38" cy="-16" r="2" fill="#ff9a9a"/><circle cx="-35" cy="-18" r="1.6" fill="#ff9a9a"/>` +
    // head
    `<path d="M-24 -40 L-22 -68 L-4 -50 Z" fill="#f08a3a"/><path d="M-21 -44 L-20 -60 L-10 -50 Z" fill="#ffb0b0"/>` +
    `<path d="M4 -50 L22 -68 L24 -38 Z" fill="#f08a3a"/><path d="M10 -50 L20 -60 L21 -43 Z" fill="#ffb0b0"/>` +
    `<circle cx="0" cy="-36" r="24" fill="${s.linAt([[0, "#ffb05a"], [0.65, "#f08a3a"], [1, "#d8742e"]], -18, -58, 18, -14)}"/>` +
    // forehead stripes
    `<path d="M-6 -58 L-4 -48 M2 -59 L2 -48 M10 -56 L8 -47 M-14 -54 L-10 -46" stroke="#c8682a" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>` +
    // white muzzle/blaze
    `<path d="M0 -58 C4 -50 5 -44 4 -38 L16 -32 C20 -24 10 -16 0 -16 C-10 -16 -20 -24 -16 -32 L-4 -38 C-5 -44 -4 -50 0 -58 Z" fill="#fff4e6"/>` +
    // glasses
    `<circle cx="-11" cy="-38" r="10.5" fill="#fff4e6" fill-opacity="0.2" stroke="#ffd166" stroke-width="3.4"/><circle cx="11" cy="-38" r="10.5" fill="#fff4e6" fill-opacity="0.2" stroke="#ffd166" stroke-width="3.4"/><path d="M-0.5 -38 L0.5 -38" stroke="#ffd166" stroke-width="3.4"/>` +
    `<circle cx="-11" cy="-38" r="4.4" fill="#2f5a3a"/><circle cx="11" cy="-38" r="4.4" fill="#2f5a3a"/><circle cx="-11" cy="-38" r="2.2" fill="#1a1a2a"/><circle cx="11" cy="-38" r="2.2" fill="#1a1a2a"/>` +
    `<circle cx="-12.4" cy="-39.6" r="1.5" fill="#fff"/><circle cx="9.6" cy="-39.6" r="1.5" fill="#fff"/>` +
    // nose & mouth
    `<path d="M-4 -30 L4 -30 L0 -26 Z" fill="#ff8a9a"/>` +
    `<path d="M0 -26 Q-3 -21 -7 -24 M0 -26 Q3 -21 7 -24" fill="none" stroke="#8a5a44" stroke-width="2.2" stroke-linecap="round"/>` +
    // whiskers
    `<path d="M-12 -27 L-30 -30 M-12 -23 L-29 -20 M12 -27 L30 -30 M12 -23 L29 -20" stroke="#fff4e6" stroke-width="1.8" stroke-linecap="round" opacity="0.9"/>` +
    // cheek stripes
    `<path d="M-22 -34 L-16 -33 M-22 -28 L-17 -29 M22 -34 L16 -33 M22 -28 L17 -29" stroke="#c8682a" stroke-width="2.8" stroke-linecap="round" opacity="0.85"/>` +
    `<circle cx="-16" cy="-27" r="4.4" fill="#ff9a8a" opacity="0.45"/><circle cx="16" cy="-27" r="4.4" fill="#ff9a8a" opacity="0.45"/>` +
    `</g>`,
  );

  // ---- Shop base details: ladder, anchor, lantern, floating books ----
  // rope ladder hanging from left base
  s.add(strokePath("M186 584 C174 626 160 668 144 708", "#f0dcb8", 3.6), strokePath("M204 588 C192 630 178 672 164 712", "#f0dcb8", 3.6));
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const lx1 = 186 - 40 * t;
    const ly1 = 584 + 120 * t;
    const lx2 = 204 - 38 * t;
    const ly2 = 588 + 120 * t;
    s.add(`<path d="M${f(lx1)} ${f(ly1)} L${f(lx2)} ${f(ly2)}" stroke="#b87844" stroke-width="5" stroke-linecap="round"/>`);
  }
  // anchor hanging from right base
  s.add(strokePath("M412 590 C414 614 412 634 410 654", "#f0dcb8", 3.2));
  s.add(`<g transform="translate(410 664)"><circle cx="0" cy="-11" r="8" fill="none" stroke="#3a3048" stroke-width="4.5"/><path d="M0 -4 L0 24 M-18 8 C-16 24 16 24 18 8 M-22 12 L-14 2 M22 12 L14 2" fill="none" stroke="#3a3048" stroke-width="5.4" stroke-linecap="round"/></g>`);
  // keel hanging lantern
  s.add(s.halo(300, 624, 50, "#ffd166", 0.55, 0.4));
  s.add(`<path d="M300 610 L300 620" stroke="#8a6a4a" stroke-width="3"/>`);
  s.add(hangingLantern(300, 630, 1.2, 612));
  // hanging book bundles
  s.add(`<g transform="translate(256 600) rotate(4)">${bookStack(0, 22, 34, ["#b48cff", "#ff9fb8", "#5fc8c8"], 0.8, 0)}<path d="M0 -34 L0 -16" stroke="#f0dcb8" stroke-width="3"/></g>`);
  // floating books with wings
  s.add(s.halo(102, 286, 46, "#ffd6b8", 0.35, 0.4));
  s.add(flyingBook(102, 286, 1.1, -16, "#3f9ad8"));
  s.add(s.halo(526, 318, 44, "#ffd6b8", 0.35, 0.4));
  s.add(flyingBook(526, 318, 1.05, 14, "#e2554a"));
  s.add(s.halo(76, 462, 38, "#ffd6b8", 0.32, 0.4));
  s.add(flyingBook(76, 462, 0.9, 18, "#5fc8a8"));
  s.add(flyingBook(538, 476, 0.82, -20, "#ffd166"));
  s.add(flyingBook(162, 540, 0.68, -8, "#b48cff"));
  // loose pages / sparkles trail
  s.add(dust(7012, 20, [180, 590], [120, 720], 60, ["#fff3cf", "#ffd6a8", "#ffd166"], { rMin: 1.4, rMax: 3.4, sparkle: 0.38, oMin: 0.45, oMax: 0.95 }));
  s.add(dust(7014, 13, [420, 590], [500, 700], 46, ["#fff3cf", "#ffb8d0", "#ffd166"], { rMin: 1.2, rMax: 3, sparkle: 0.34, oMin: 0.45, oMax: 0.9 }));
  // small paper pages fluttering
  for (const [px, py, pr] of [[130, 600, -18], [500, 566, 20], [86, 572, 8], [544, 600, -12], [252, 688, 12]] as const) {
    s.add(`<rect x="-10" y="-7" width="20" height="14" rx="2" fill="#fff6e0" transform="translate(${px} ${py}) rotate(${pr})" opacity="0.9"/>`);
  }
  // sparkles
  s.add(sparkle(146, 130, 9, "#fff6dc", 0.95), sparkle(470, 100, 8, "#ffe9a8", 0.9), sparkle(552, 210, 7, "#fff", 0.9), sparkle(60, 386, 7, "#ffe0c8", 0.85), sparkle(320, 250, 7, "#ffd6e8", 0.85), sparkle(496, 426, 6, "#fff6dc", 0.85), sparkle(228, 434, 6, "#ffe9a8", 0.85), sparkle(302, 736, 6, "#fff", 0.8));
  // clouds drifting in front of base corners
  s.add(cloud(24, 782, 260, "#f0c0d4", 0.72), cloud(590, 774, 250, "#d8a8c8", 0.7));
  s.vignette(0.38, "#140c2e");
}

export const scenesH: Array<(s: Scene) => void> = [
  card57,
  card58,
  card59,
  card60,
  card61,
  card62,
  card63,
  card64,
  card65,
  card66,
  card67,
  card68,
  card69,
  card70,
];

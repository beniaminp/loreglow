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
  lightShaft,
  pine,
  roundTree,
  leaf,
  grassTuft,
  flowerHead,
  wildflower,
  fish,
  paperBoat,
  note,
  clef,
  gear,
  clockDial,
  envelope,
  foliageCluster,
  scatter,
  strokePath,
  cityRow,
  type Pt,
} from "./kit.ts";

/* ================================================================== */
/* 01 — The Moon Boat                                                  */
/* ================================================================== */

export function card01(s: Scene): void {
  const sky = s.lin([
    [0, "#060a2c"],
    [0.34, "#151a5a"],
    [0.62, "#3a2f7e"],
    [0.8, "#7b4a8e"],
    [1, "#a25d86"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(101, 66, [0, 0, 600, 470], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#ffd1dc"], { rMax: 1.9, sparkle: 0.16, sparkleR: 6 }));
  // faint milky band
  s.add(ellipse(420, 130, 230, 36, "#b9a8ff", 'opacity="0.08" transform="rotate(-24 420 130)" filter="' + s.blur(14) + '"'));
  s.add(s.halo(300, 318, 320, "#ffc75a", 0.5, 0.5));
  // crescent moon
  const moonGrad = s.lin(
    [[0, "#fff6d4"], [0.28, "#ffd678"], [0.62, "#f3a03e"], [1, "#d4702a"]],
    0.15,
    0,
    0.55,
    1,
  );
  s.add(`<g filter="${s.glow(9, 2)}">${crescent(300, 315, 200, moonGrad, -28)}</g>`);
  // craters tucked into the thick part of the crescent
  for (const [cx, cy, r, o] of [
    [188, 418, 25, 0.16],
    [286, 462, 19, 0.15],
    [140, 365, 17, 0.13],
    [232, 352, 11, 0.12],
    [222, 486, 10, 0.14],
  ] as const) {
    s.add(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#c9782c" opacity="${o}"/>`);
    s.add(`<path d="M${cx - r * 0.7} ${cy - r * 0.1} A${r * 0.8} ${r * 0.8} 0 0 1 ${cx + r * 0.3} ${cy - r * 0.65}" fill="none" stroke="#fff2c4" stroke-width="2" stroke-linecap="round" opacity="0.28"/>`);
  }
  // soft clouds drifting near the moon
  s.add(cloud(478, 262, 190, "#8d76c0", 0.28));
  s.add(cloud(452, 282, 120, "#c29ad4", 0.2));
  s.add(cloud(84, 528, 200, "#6d58a8", 0.26));
  s.add(cloud(505, 486, 150, "#9a6cae", 0.24));
  // shooting star
  const ss = s.linAt([[0, "#fff3cf", 0], [1, "#fff3cf", 0.9]], 505, 62, 428, 120);
  s.add(`<path d="M505 62 L428 120" stroke="${ss}" stroke-width="2.6" stroke-linecap="round"/>`, sparkle(424, 122, 8, "#fff6dc", 0.95, 15));

  // sea
  const sea = s.lin([[0, "#3a4694"], [0.22, "#1d2868"], [0.6, "#111848"], [1, "#070b2a"]]);
  s.add(`<rect x="0" y="560" width="600" height="240" fill="${sea}"/>`);
  const hz = s.linAt([[0, "#ffcf7a", 0], [0.5, "#ffd58a", 0.65], [1, "#ffcf7a", 0]], 0, 556, 0, 572);
  s.add(`<rect x="0" y="556" width="600" height="14" fill="${hz}"/>`);
  s.add(waveBand(590, 5, 150, "#4655a8", 0.5, 820, { opacity: 0.5 }));
  s.add(waveBand(628, 7, 170, "#2c3c88", 1.8, 820, { opacity: 0.62 }));
  s.add(waveBand(672, 9, 190, "#1f2c72", 0.2, 820, { opacity: 0.78 }));
  s.add(waveBand(720, 11, 210, "#141d58", 2.4, 820, { opacity: 0.9 }));
  s.add(waveBand(768, 12, 230, "#0b113c", 1.1, 820, { opacity: 0.95 }));
  // golden reflection
  s.add(s.halo(300, 665, 190, "#ffb85a", 0.24, 0.5));
  const refl = s.lin([[0, "#ffe6a0", 0.85], [1, "#f6a94a", 0.15]]);
  for (const [cx, cy, rx, ry, o] of [
    [300, 588, 64, 3.5, 0.8],
    [294, 603, 46, 4, 0.7],
    [306, 623, 72, 5, 0.7],
    [290, 648, 38, 4.5, 0.6],
    [300, 678, 84, 6, 0.55],
    [286, 712, 46, 5, 0.5],
    [302, 748, 94, 6.5, 0.4],
    [280, 786, 58, 5, 0.3],
  ] as const) {
    s.add(ellipse(cx, cy, rx, ry, refl, `opacity="${o}"`));
  }
  s.add(scatter(1107, 26, [60, 590, 560, 795], ["#ffe9a8", "#fff7d6"], 1, 2.6, 0.25, 0.85));
  s.add(sparkle(218, 622, 6, "#fff3cf", 0.8), sparkle(392, 690, 7, "#ffe9a8", 0.75), sparkle(160, 742, 6, "#fff3cf", 0.6), sparkle(455, 760, 5, "#ffe9a8", 0.65));

  // paper boat with child
  s.add(ellipse(300, 668, 86, 10, "#060a26", 'opacity="0.55"'));
  s.add(paperBoat(300, 640, 1.15, -6, { light: "#fffaf0", mid: "#ffe4b8", shade: "#e2a768", line: "#9b5f34" }));
  // scarf tails
  s.add(
    `<path d="M322 602 C302 594 284 598 264 612 C282 612 298 618 316 618 Z" fill="#f2705b"/>`,
    `<path d="M320 608 C306 610 292 618 282 630 C298 628 312 626 324 620 Z" fill="#ff9277"/>`,
  );
  // raised arm
  s.add(
    `<path d="M318 614 Q300 592 283 570" fill="none" stroke="#f2705b" stroke-width="12" stroke-linecap="round"/>`,
    `<circle cx="279" cy="564" r="7.5" fill="#ffd9b8"/>`,
    `<path d="M345 614 Q357 620 366 606" fill="none" stroke="#e85c52" stroke-width="10" stroke-linecap="round"/>`,
    `<circle cx="368" cy="603" r="6" fill="#ffd9b8"/>`,
  );
  // torso
  s.add(
    `<path d="M312 606 C316 594 342 592 350 606 L362 642 C345 650 322 650 306 642 Z" fill="#f2705b"/>`,
    `<path d="M312 606 C322 614 340 616 352 606 L356 618 C340 626 320 624 308 618 Z" fill="#e85c52"/>`,
    `<rect x="313" y="597" width="30" height="13" rx="6.5" fill="#ffd166"/>`,
  );
  // head
  s.add(
    `<circle cx="332" cy="577" r="19" fill="#ffd9b8"/>`,
    `<path d="M312 575 C309 557 330 549 347 559 C356 566 356 578 350 585 C344 571 327 565 314 575 Z" fill="#1c1c48"/>`,
    `<circle cx="350" cy="560" r="7.5" fill="#1c1c48"/>`,
    `<circle cx="323" cy="579" r="2" fill="#1c1c48"/><circle cx="336" cy="577" r="2" fill="#1c1c48"/>`,
    `<path d="M322 586 Q328 591 335 585" fill="none" stroke="#9b4a3a" stroke-width="1.8" stroke-linecap="round"/>`,
    `<circle cx="318" cy="584" r="3.2" fill="#ff8f7a" opacity="0.55"/>`,
  );
  // foam and wake
  s.add(
    strokePath("M214 648 Q228 636 240 648 Q250 640 260 648", "#ffe9b8", 3, 'opacity="0.75"'),
    strokePath("M356 654 Q372 642 384 654 Q394 646 404 654", "#ffe9b8", 3, 'opacity="0.7"'),
    strokePath("M236 662 Q300 676 376 660", "#ffe9b8", 2.6, 'opacity="0.35"'),
    dot(346, 636, 3, "#fff7d6", 0.8),
    dot(370, 644, 2.2, "#fff7d6", 0.7),
  );
  // foreground wave curls
  s.add(
    `<path d="M-12 748 C56 712 118 716 152 744 C112 734 72 742 42 764 L42 800 L-12 800 Z" fill="#0a0f38"/>`,
    `<path d="M612 762 C556 730 512 736 484 762 C524 750 560 758 588 778 L588 800 L612 800 Z" fill="#0a0f38"/>`,
    strokePath("M8 742 C58 714 112 720 144 742", "#7f8fdc", 2.4, 'opacity="0.5"'),
    strokePath("M496 760 C534 744 566 750 592 770", "#7f8fdc", 2.4, 'opacity="0.45"'),
    sparkle(96, 738, 7, "#fff3cf", 0.85),
    sparkle(540, 752, 6, "#fff3cf", 0.8),
    dot(70, 760, 2.4, "#ffd27a", 0.7),
    dot(566, 782, 2.6, "#ffd27a", 0.65),
  );
  s.vignette(0.36, "#04061e");
}

/* ================================================================== */
/* 02 — Fox Lantern                                                    */
/* ================================================================== */

function birch(
  x: number,
  yBase: number,
  yTop: number,
  w: number,
  lean: number,
  light: string,
  dark: string,
  seed: number,
  marks = 9,
  opacity = 1,
  snow?: string,
): string {
  const rand = rng(seed);
  const h = yBase - yTop;
  const midX = x + lean;
  const d = `M${f(x - w / 2)} ${f(yBase)} C${f(x - w / 2 + lean * 0.2)} ${f(yBase - h * 0.35)} ${f(midX - w * 0.42)} ${f(yBase - h * 0.7)} ${f(midX - w * 0.3)} ${f(yTop)} L${f(midX + w * 0.3)} ${f(yTop)} C${f(midX + w * 0.45)} ${f(yBase - h * 0.7)} ${f(x + w / 2 + lean * 0.2)} ${f(yBase - h * 0.35)} ${f(x + w / 2)} ${f(yBase)} Z`;
  let g = `<g${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}>`;
  // branches
  const branches = 3;
  for (let i = 0; i < branches; i++) {
    const t = 0.22 + i * 0.2 + rand() * 0.08;
    const bx = x + lean * t;
    const by = yBase - h * (0.55 + i * 0.14);
    const dir = i % 2 === 0 ? 1 : -1;
    const len = w * (2.2 + rand() * 1.6);
    g += strokePath(
      `M${f(bx)} ${f(by)} Q${f(bx + dir * len * 0.55)} ${f(by - len * 0.4)} ${f(bx + dir * len)} ${f(by - len * 0.85)}`,
      light,
      Math.max(2, w * 0.09),
      opacity < 1 ? 'opacity="0.9"' : "",
    );
  }
  g += `<path d="${d}" fill="${light}"/>`;
  // shade on right side
  g += `<path d="M${f(x + w * 0.08)} ${f(yBase)} C${f(x + w * 0.12 + lean * 0.2)} ${f(yBase - h * 0.35)} ${f(midX + w * 0.04)} ${f(yBase - h * 0.7)} ${f(midX + w * 0.06)} ${f(yTop)} L${f(midX + w * 0.3)} ${f(yTop)} C${f(midX + w * 0.45)} ${f(yBase - h * 0.7)} ${f(x + w / 2 + lean * 0.2)} ${f(yBase - h * 0.35)} ${f(x + w / 2)} ${f(yBase)} Z" fill="${dark}" opacity="0.18"/>`;
  // dark birch marks
  for (let i = 0; i < marks; i++) {
    const t = 0.06 + rand() * 0.86;
    const my = yBase - h * t;
    const mx = x + lean * t - w * 0.36 + rand() * w * 0.4;
    const mw = w * (0.24 + rand() * 0.42) * (1 - t * 0.35);
    const mh = Math.max(2, w * (0.07 + rand() * 0.06));
    g += `<rect x="${f(mx)}" y="${f(my)}" width="${f(mw)}" height="${f(mh)}" rx="${f(mh / 2)}" fill="${dark}" opacity="${f(0.55 + rand() * 0.3)}"/>`;
  }
  if (snow) {
    g += `<ellipse cx="${f(x)}" cy="${f(yBase + 2)}" rx="${f(w * 1.6)}" ry="${f(w * 0.55)}" fill="${snow}"/>`;
  }
  g += `</g>`;
  return g;
}

export function card02(s: Scene): void {
  const sky = s.lin([
    [0, "#050f26"],
    [0.4, "#0c2144"],
    [0.75, "#17365e"],
    [1, "#244a74"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(202, 58, [0, 0, 600, 430], ["#fff7d6", "#cfe2ff", "#ffe9a8"], { rMax: 1.8, sparkle: 0.16, sparkleR: 5.5 }));
  // crescent moon
  s.add(s.halo(474, 96, 110, "#ffe3a0", 0.35, 0.45));
  s.add(crescent(474, 96, 38, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -28));
  // distant mountains and forest
  s.add(ridge([[0, 500], [90, 455], [180, 488], [280, 440], [370, 486], [470, 448], [600, 492]], "#1a355f", 820, { opacity: 0.9 }));
  s.add(`<g opacity="0.85">${[
    [40, 560, 130],
    [100, 548, 100],
    [150, 566, 140],
    [215, 552, 110],
    [270, 562, 90],
    [470, 560, 120],
    [430, 560, 100],
  ]
    .map(([x, y, h]) => pine(x, y, h, "#122a50"))
    .join("")}</g>`);
  // far snow
  s.add(ridge([[0, 560], [120, 538], [250, 560], [400, 536], [600, 558]], s.lin([[0, "#7c9cc8"], [1, "#4d6f9f"]]), 820));
  // faint aurora-style winter glow
  s.add(ellipse(300, 380, 320, 90, "#5fa8d8", 'opacity="0.12" filter="' + s.blur(22) + '"'));

  // back birches
  s.add(birch(84, 600, 110, 13, 10, "#9db8dd", "#10233f", 21, 8, 0.75));
  s.add(birch(455, 610, 150, 16, -8, "#a9c2e4", "#12263f", 22, 8, 0.8));
  s.add(pine(170, 612, 150, "#1a3558", 0.95, "#d7e6f8"));
  s.add(pine(404, 606, 120, "#1b385d", 0.92, "#cbdcf2"));
  s.add(pine(558, 622, 180, "#152f52", 1, "#d7e6f8"));
  // mid snow bank
  s.add(ridge([[0, 612], [110, 590], [240, 606], [370, 584], [490, 604], [600, 590]], s.lin([[0, "#d7e6f8"], [1, "#8fb0d6"]]), 820));
  // near birches
  s.add(birch(44, 792, -10, 34, -14, "#e9e2d4", "#232a44", 23, 12, 1, "#eef5ff"));
  s.add(birch(548, 760, -20, 30, 8, "#efe8da", "#222942", 24, 12, 1, "#eef5ff"));

  // foreground snow drift
  s.add(ridge([[0, 700], [130, 664], [280, 684], [430, 670], [600, 712]], s.lin([[0, "#f2f7ff"], [0.55, "#d3e3f5"], [1, "#9dbbe0"]]), 820));
  // warm light pool from lantern
  s.add(ellipse(228, 700, 170, 30, s.radAt([[0, "#ffcf7a", 0.55], [1, "#ffcf7a", 0]], 228, 700, 170)));

  // footprints in snow behind fox
  for (const [fx, fy, o] of [
    [438, 704, 0.4],
    [476, 712, 0.34],
    [512, 707, 0.3],
    [548, 720, 0.24],
    [582, 716, 0.2],
  ] as const) {
    s.add(ellipse(fx, fy, 7, 3.5, "#6f8fbd", `opacity="${o}" transform="rotate(-8 ${fx} ${fy})"`));
  }

  // fox glow behind
  s.add(s.halo(258, 610, 190, "#ffb347", 0.55, 0.42));
  // FOX (facing left), local origin at ground below body
  const fox = `<g transform="translate(352 676)">
    <!-- tail -->
    <path d="M36 -62 C56 -104 108 -116 140 -92 C160 -76 162 -42 142 -24 C126 -36 124 -58 104 -68 C84 -78 60 -64 42 -46 Z" fill="#e97a3a"/>
    <path d="M122 -101 C146 -94 162 -70 152 -40 C148 -27 138 -20 128 -24 C146 -46 144 -78 118 -95 Z" fill="#fff3df"/>
    <path d="M60 -84 C82 -104 112 -108 134 -94" fill="none" stroke="#ffb066" stroke-width="5" stroke-linecap="round" opacity="0.5"/>
    <!-- far legs -->
    <path d="M-44 -40 L-52 -4 Q-52 4 -44 4 L-36 4 L-34 -36 Z" fill="#2a1a30"/>
    <path d="M30 -40 L26 -4 Q26 4 34 4 L42 4 L46 -42 Z" fill="#2a1a30"/>
    <!-- body -->
    <path d="M-70 -60 C-60 -90 -12 -92 22 -88 C50 -86 64 -70 60 -48 C56 -30 34 -28 10 -30 L-44 -30 C-64 -32 -74 -46 -70 -60 Z" fill="url(#foxbody)"/>
    <!-- chest fluff -->
    <path d="M-68 -62 C-54 -72 -40 -64 -34 -48 C-30 -36 -40 -28 -54 -30 C-66 -34 -74 -48 -68 -62 Z" fill="#fff1d6"/>
    <!-- near legs -->
    <path d="M-66 -44 C-70 -26 -74 -12 -72 -2 Q-72 5 -64 5 L-56 5 C-54 -12 -50 -28 -46 -44 Z" fill="#f08a4b"/>
    <path d="M-72 -4 L-56 -4 L-56 4 L-72 4 Z" fill="#2a1a30"/>
    <path d="M44 -42 C48 -24 52 -12 50 -2 Q50 5 58 5 L66 5 C68 -12 66 -28 62 -46 Z" fill="#e97a3a"/>
    <path d="M50 -4 L66 -4 L66 4 L50 4 Z" fill="#2a1a30"/>
    <!-- neck -->
    <path d="M-72 -70 C-72 -90 -86 -104 -96 -112 L-68 -126 C-54 -110 -44 -92 -42 -74 Z" fill="#f08a4b"/>
    <!-- head -->
    <g>
      <path d="M-100 -114 L-108 -148 L-84 -126 Z" fill="#d9662e"/>
      <path d="M-80 -120 L-72 -150 L-62 -112 Z" fill="#f08a4b"/>
      <path d="M-100 -122 L-104 -138 L-90 -126 Z" fill="#2a1a30"/>
      <path d="M-78 -124 L-73 -140 L-66 -118 Z" fill="#ffd9b8"/>
      <ellipse cx="-86" cy="-100" rx="25" ry="23" fill="#f08a4b"/>
      <path d="M-100 -108 C-114 -108 -130 -98 -142 -87 C-145 -82 -140 -78 -134 -79 C-118 -80 -102 -83 -88 -88 Z" fill="#f08a4b"/>
      <path d="M-104 -88 C-118 -88 -132 -86 -137 -81 C-122 -71 -100 -72 -86 -82 Z" fill="#fff1d6"/>
      <circle cx="-142" cy="-86" r="5" fill="#1a1424"/>
      <path d="M-106 -102 Q-100 -107 -94 -101" fill="none" stroke="#2a1a30" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-84 -96 Q-78 -92 -84 -86" fill="none" stroke="#ffd0a0" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>
      <circle cx="-114" cy="-92" r="9" fill="#ffd9b8" opacity="0.35"/>
    </g>
    <!-- lantern cord + lantern -->
    <path d="M-140 -80 Q-150 -66 -144 -52" fill="none" stroke="#4a2a1c" stroke-width="2.6" stroke-linecap="round"/>
    <g transform="translate(-144 -34)">
      <path d="M-9 -14 L9 -14 L6 -8 L-6 -8 Z" fill="#7a4a22"/>
      <path d="M-6 -8 L6 -8 L7 2 L-7 2 Z" fill="#ffcf6b"/>
      <circle cx="0" cy="4" r="11" fill="#ffd87f"/>
      <circle cx="0" cy="4" r="7" fill="#fff6cf"/>
      <path d="M0 -2 C4 2 4 6 0 9 C-4 6 -4 2 0 -2 Z" fill="#ff9f3a"/>
      <path d="M-8 14 L8 14 L6 18 L-6 18 Z" fill="#7a4a22"/>
      <path d="M-3 -14 Q0 -22 3 -14" fill="none" stroke="#4a2a1c" stroke-width="2.4"/>
    </g>
  </g>`;
  s.defs.push(
    `<linearGradient id="foxbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f79a55"/><stop offset="1" stop-color="#d9682e"/></linearGradient>`,
  );
  s.add(fox);
  // lantern halo in front
  s.add(s.halo(208, 642, 150, "#ffcf6b", 0.6, 0.3));
  s.add(`<circle cx="208" cy="642" r="46" fill="${s.radAt([[0, "#fff6cf", 0.65], [1, "#ffb347", 0]])}" filter="${s.blur(6)}"/>`);

  // foreground snow drift and sparkles
  s.add(ridge([[0, 768], [110, 748], [250, 772], [420, 760], [600, 780]], s.lin([[0, "#ffffff"], [1, "#cfe0f4"]]), 820, { opacity: 0.95 }));
  const tuft = "#5f7fae";
  s.add(grassTuft(60, 742, 34, tuft), grassTuft(140, 706, 22, tuft), grassTuft(520, 744, 36, tuft), grassTuft(470, 716, 20, tuft));
  // falling snow
  s.add(scatter(2077, 64, [0, 20, 600, 780], ["#ffffff", "#e6f0ff", "#cfe2ff"], 1, 3.2, 0.3, 0.85));
  // warm sparkles around lantern
  s.add(dust(2088, 22, [150, 690], [260, 560], 40, ["#ffe6a8", "#ffd166", "#fff6dc"], { rMax: 2.8, sparkle: 0.25 }));
  s.add(sparkle(312, 250, 7, "#fff", 0.8), sparkle(150, 190, 5, "#cfe2ff", 0.7), sparkle(410, 320, 4, "#fff", 0.65));
  s.vignette(0.4, "#040b1c");
}

/* ================================================================== */
/* 03 — Sky Whale                                                      */
/* ================================================================== */

export function card03(s: Scene): void {
  const sky = s.lin([
    [0, "#050a2a"],
    [0.3, "#0e1c54"],
    [0.56, "#243f88"],
    [0.76, "#5a68b2"],
    [0.9, "#b184b8"],
    [1, "#e7a58e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(303, 78, [0, 0, 600, 520], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#ffd1dc"], { rMax: 2.1, sparkle: 0.16, sparkleR: 7 }));
  // milky nebula washes
  s.add(ellipse(430, 180, 240, 60, "#7a6bff", 'opacity="0.16" filter="' + s.blur(26) + '" transform="rotate(-18 430 180)"'));
  s.add(ellipse(140, 330, 180, 50, "#3fd0d8", 'opacity="0.12" filter="' + s.blur(24) + '" transform="rotate(14 140 330)"'));
  // crescent moon
  s.add(s.halo(104, 118, 130, "#ffe6a0", 0.42, 0.4));
  s.add(crescent(104, 118, 52, s.lin([[0, "#fff7dc"], [1, "#f4c66c"]]), -30));
  // planet with ring
  s.add(s.halo(500, 132, 70, "#ff9f7a", 0.35, 0.4));
  s.add(`<circle cx="500" cy="132" r="26" fill="${s.radAt([[0, "#ffd0a8"], [0.6, "#f08a6a"], [1, "#a8486a"]], 494, 126, 36)}"/>`);
  s.add(`<ellipse cx="500" cy="132" rx="46" ry="11" fill="none" stroke="#ffe1b8" stroke-width="4" opacity="0.8" transform="rotate(-18 500 132)"/>`);

  // far cloud horizon
  s.add(cloudBank(612, 16, 230, "#8f8fd4", 0.8, 820, 0.55));
  s.add(cloudBank(642, 20, 180, "#c9a7d8", 2.2, 820, 0.5));
  s.add(cloud(110, 622, 210, "#a9a4de", 0.55));
  s.add(cloud(500, 604, 230, "#d4b4dc", 0.5));
  s.add(cloud(300, 650, 180, "#e2c0d8", 0.4));

  // stardust trail behind whale
  s.add(dust(3031, 44, [70, 440], [20, 590], 52, ["#ffd166", "#ffe9a8", "#7fe3f0", "#fff"], { rMax: 3, sparkle: 0.22 }));

  // WHALE
  s.add(s.halo(350, 310, 240, "#6fb0ff", 0.3, 0.5));
  const whale = `<g transform="translate(328 322) rotate(-16)">
    <!-- tail flukes -->
    <path d="M-168 2 C-206 -8 -242 -46 -270 -78 C-236 -76 -206 -62 -184 -42 C-192 -72 -190 -100 -178 -124 C-152 -96 -140 -48 -142 -4 Z" fill="#24438a"/>
    <path d="M-178 16 C-208 26 -236 56 -258 92 C-224 88 -194 70 -172 44 Z" fill="#1d3878"/>
    <!-- dorsal fin -->
    <path d="M-56 -88 C-50 -124 -28 -142 -2 -140 C-18 -122 -20 -104 -24 -86 Z" fill="#2a4a92"/>
    <!-- body -->
    <path d="M-190 8 C-180 -56 -112 -102 -16 -104 C74 -106 150 -82 186 -34 C202 -10 196 28 168 46 C118 86 20 100 -64 86 C-126 76 -166 46 -190 8 Z" fill="url(#whaleBody)"/>
    <!-- back highlight -->
    <path d="M-150 -48 C-100 -92 -20 -100 60 -90 C110 -84 150 -64 172 -38" fill="none" stroke="#9cc6f4" stroke-width="12" stroke-linecap="round" opacity="0.35"/>
    <!-- belly -->
    <path d="M-166 40 C-112 78 -26 94 52 84 C114 76 160 56 182 26 C158 72 96 104 2 104 C-80 104 -144 82 -166 40 Z" fill="#d5e8fa"/>
    <!-- belly grooves -->
    <g fill="none" stroke="#5b80bc" stroke-width="3" stroke-linecap="round" opacity="0.5">
      <path d="M96 66 C120 64 148 52 168 36"/>
      <path d="M46 80 C72 78 104 70 132 56"/>
      <path d="M-8 86 C20 86 48 80 72 72"/>
      <path d="M-62 82 C-38 86 -12 86 12 84"/>
    </g>
    <!-- near flipper -->
    <path d="M12 34 C-6 76 -42 112 -88 122 C-78 86 -52 50 -22 26 Z" fill="#213f86"/>
    <path d="M4 44 C-12 74 -40 100 -70 112" fill="none" stroke="#78a6e0" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
    <!-- face -->
    <circle cx="124" cy="-20" r="12" fill="#fff8ec"/>
    <circle cx="127" cy="-20" r="7" fill="#111a3f"/>
    <circle cx="129" cy="-23" r="2.4" fill="#fff"/>
    <path d="M186 16 C170 32 142 38 120 30" fill="none" stroke="#16295f" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="140" cy="8" rx="13" ry="8" fill="#ff9f8a" opacity="0.35"/>
    <!-- starry back speckles -->
    <g fill="#ffe9a8">
      <circle cx="-90" cy="-70" r="2.6" opacity="0.8"/><circle cx="-36" cy="-84" r="2" opacity="0.7"/><circle cx="26" cy="-80" r="2.8" opacity="0.85"/><circle cx="72" cy="-66" r="2" opacity="0.7"/><circle cx="-128" cy="-38" r="2.2" opacity="0.7"/><circle cx="118" cy="-52" r="2.2" opacity="0.7"/>
    </g>
    <g fill="#9fe6ff">
      <circle cx="-62" cy="-58" r="1.8" opacity="0.8"/><circle cx="0" cy="-64" r="1.8" opacity="0.7"/><circle cx="48" cy="-52" r="1.6" opacity="0.7"/><circle cx="-110" cy="-16" r="1.6" opacity="0.6"/>
    </g>
    <!-- blowhole star spray -->
    <path d="M64 -102 C60 -122 48 -136 34 -142" fill="none" stroke="#cfe8ff" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>
    <path d="M68 -102 C76 -124 92 -134 108 -136" fill="none" stroke="#cfe8ff" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>
  </g>`;
  s.defs.push(
    `<linearGradient id="whaleBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a7bc8"/><stop offset="0.55" stop-color="#2c4f9c"/><stop offset="1" stop-color="#1b3478"/></linearGradient>`,
  );
  s.add(`<g filter="${s.glow(6, 1)}">${whale}</g>`);
  // stars from blowhole
  s.add(sparkle(366, 178, 9, "#fff3cf", 0.95), sparkle(398, 190, 6, "#9fe6ff", 0.9), sparkle(344, 168, 5, "#fff", 0.85), dot(378, 160, 2.4, "#ffe9a8", 0.9), dot(410, 172, 2, "#fff", 0.8));

  // clouds drifting in front of whale
  s.add(cloud(148, 492, 250, s.lin([[0, "#eef0ff"], [1, "#aeb6ec"]]), 0.9));
  s.add(cloud(160, 478, 150, "#f7f3ff", 0.5));
  s.add(cloud(492, 528, 200, s.lin([[0, "#f3dcf0"], [1, "#b9a2df"]]), 0.82));
  s.add(cloud(468, 512, 110, "#fdeefb", 0.45));
  s.add(cloud(330, 560, 170, "#c4c8f2", 0.45));

  // tiny village below
  s.add(ridge([[0, 706], [120, 684], [250, 702], [390, 680], [520, 700], [600, 690]], s.lin([[0, "#1c2f5a"], [1, "#0b1532"]]), 820));
  s.add(s.halo(318, 688, 170, "#ffb85a", 0.3, 0.45));
  // houses
  const houses: Array<[number, number, number, string, string]> = [
    [236, 690, 30, "#f4d9b0", "#e2554a"],
    [272, 694, 38, "#ffe6c4", "#2f6f8a"],
    [318, 696, 34, "#f4d9b0", "#d9624f"],
    [360, 690, 30, "#ffe6c4", "#3d7a8a"],
    [398, 694, 26, "#f4d9b0", "#8a4a7a"],
  ];
  let village = "";
  for (const [hx, hy, hw, wall, roof] of houses) {
    const hh = hw * 0.8;
    village += `<rect x="${hx}" y="${hy - hh}" width="${hw}" height="${hh}" fill="${wall}"/>`;
    village += `<path d="M${hx - 5} ${hy - hh} L${hx + hw / 2} ${hy - hh - hw * 0.52} L${hx + hw + 5} ${hy - hh} Z" fill="${roof}"/>`;
    village += `<rect x="${hx + hw * 0.2}" y="${hy - hh * 0.72}" width="${hw * 0.2}" height="${hw * 0.24}" fill="#ffcf6b"/>`;
    village += `<rect x="${hx + hw * 0.58}" y="${hy - hh * 0.72}" width="${hw * 0.2}" height="${hw * 0.24}" fill="#ffcf6b" opacity="0.85"/>`;
    village += `<rect x="${hx + hw * 0.42}" y="${hy - hh * 0.3}" width="${hw * 0.18}" height="${hh * 0.3}" fill="${roof}" opacity="0.7"/>`;
  }
  // church spire
  village += `<rect x="208" y="646" width="16" height="48" fill="#f4d9b0"/><path d="M204 646 L216 610 L228 646 Z" fill="#2f6f8a"/><rect x="212" y="656" width="8" height="12" rx="4" fill="#ffcf6b"/>`;
  s.add(village);
  s.add([118, 168, 450, 478, 548, 560].map((x, i) => pine(x, 702 + (i % 3) * 6, 46 + (i % 4) * 14, "#0e1c3c", 0.95)).join(""));
  // foreground hill + pines
  s.add(ridge([[0, 742], [120, 722], [260, 742], [420, 726], [600, 750]], s.lin([[0, "#0d1a3c"], [1, "#060d24"]]), 820));
  s.add([30, 78, 520, 572].map((x, i) => pine(x, 790 + (i % 2) * 8, 150 + i * 16, "#081430", 1)).join(""));
  s.add(gull(430, 590, 0.8, "#ffe9d6", 0.7), gull(466, 574, 0.55, "#ffe9d6", 0.6));
  s.add(sparkle(250, 660, 6, "#ffd166", 0.8), sparkle(390, 650, 5, "#ffd166", 0.7), sparkle(470, 300, 6, "#fff", 0.7));
  s.vignette(0.36, "#040822");
}

/* ================================================================== */
/* 04 — Clockwork Garden                                               */
/* ================================================================== */

function clockFlower(
  s: Scene,
  cx: number,
  cy: number,
  R: number,
  petals: number,
  petalA: string,
  petalB: string,
  petalC: string,
  face: string,
  rim: string,
  hand: string,
  hDeg: number,
  mDeg: number,
  rotOffset = 0,
): string {
  let g = `<g>`;
  const clockR = R * 0.44;
  for (let i = 0; i < petals; i++) {
    const a = rotOffset + (i / petals) * 360;
    g += `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(a)})">`;
    g += `<ellipse cx="0" cy="${f(-R * 0.58)}" rx="${f(R * 0.2)}" ry="${f(R * 0.42)}" fill="${petalA}"/>`;
    g += `<ellipse cx="0" cy="${f(-R * 0.62)}" rx="${f(R * 0.115)}" ry="${f(R * 0.3)}" fill="${petalB}"/>`;
    g += `<path d="M0 ${f(-R * 0.36)} L0 ${f(-R * 0.88)}" stroke="${petalC}" stroke-width="${f(R * 0.028)}" stroke-linecap="round" opacity="0.5"/>`;
    g += `<circle cx="0" cy="${f(-R * 0.94)}" r="${f(R * 0.026)}" fill="${petalC}" opacity="0.6"/>`;
    g += `</g>`;
  }
  g += clockDial(s, cx, cy, clockR, face, rim, hand, hDeg, mDeg, { rimW: clockR * 0.15 });
  g += `</g>`;
  return g;
}

export function card04(s: Scene): void {
  const bg = s.lin([
    [0, "#071a2e"],
    [0.35, "#0e3144"],
    [0.68, "#1a4d52"],
    [1, "#28604f"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(404, 36, [0, 0, 600, 360], ["#fff3cf", "#ffe9a8", "#b8e6d8"], { rMax: 1.6, sparkle: 0.22, sparkleR: 5 }));
  s.add(s.halo(455, 150, 150, "#ffe2a0", 0.32, 0.45));
  const moonFill = s.radAt([[0, "#fff6d6"], [0.7, "#ffe2a0"], [1, "#f0bc6a"]], 440, 135, 90);
  s.add(`<circle cx="455" cy="150" r="64" fill="${moonFill}" opacity="0.92"/>`);
  s.add(dot(432, 128, 11, "#e8b25e", 0.4), dot(470, 168, 15, "#e8b25e", 0.3), dot(482, 126, 7, "#e8b25e", 0.35), dot(446, 180, 6, "#e8b25e", 0.3));
  s.add(s.halo(300, 430, 310, "#ffc861", 0.34, 0.42));
  // far hills and hedges
  s.add(ridge([[0, 612], [100, 580], [220, 602], [340, 570], [470, 596], [600, 574]], "#0a2836"));
  s.add(foliageCluster(56, 580, 104, ["#0e3a44", "#12454a", "#0b2c3a"], 41, 12));
  s.add(foliageCluster(548, 566, 110, ["#0e3a44", "#12454a", "#0b2c3a"], 42, 12));
  // background gears
  s.add(gear(116, 206, 46, 10, "#c98a3c", "#0e3144", 12, 0.32));
  s.add(gear(506, 356, 58, 12, "#2f7a7a", "#1a4d52", 8, 0.35));
  s.add(gear(76, 420, 30, 8, "#e0a64a", "#14404a", 20, 0.3));
  s.add(gear(548, 470, 26, 8, "#c98a3c", "#1a4d52", 0, 0.35));
  // ground
  s.add(ridge([[0, 694], [120, 672], [280, 692], [430, 672], [600, 694]], s.lin([[0, "#18493f"], [1, "#092428"]]), 820));

  // stems
  const stemGrad = s.linAt([[0, "#3aa882"], [1, "#14524e"]], 0, 640, 0, 320);
  const stemGrad2 = s.linAt([[0, "#48b88a"], [1, "#175a54"]], 0, 700, 0, 420);
  s.add(
    strokePath("M186 704 C150 566 190 430 160 330", stemGrad, 20),
    strokePath("M182 704 C146 566 186 430 156 330", "#b8f0d0", 4, 'opacity="0.28"'),
    strokePath("M352 708 C366 590 428 522 408 430", stemGrad2, 26),
    strokePath("M346 706 C360 592 420 524 400 432", "#b8f0d0", 5, 'opacity="0.26"'),
    strokePath("M98 708 C86 652 114 602 100 572", stemGrad, 14),
  );
  const leafGradA = s.lin([[0, "#48b890"], [1, "#155a54"]]);
  const leafGradB = s.lin([[0, "#ffd67a"], [1, "#c9852f"]]);
  const leaves = [
    [158, 548, 82, -152, leafGradA],
    [176, 470, 70, -28, leafGradA],
    [162, 392, 56, 178, leafGradB],
    [388, 620, 92, -142, leafGradA],
    [398, 552, 86, -32, leafGradA],
    [408, 486, 64, 162, leafGradB],
    [352, 690, 78, 198, leafGradB],
    [102, 664, 54, -150, leafGradA],
    [100, 632, 48, -26, leafGradB],
  ] as const;
  for (const [lx, ly, len, ang, fill] of leaves) s.add(leafHelper(lx, ly, len, ang, fill));
  // gear bud and vine spiral
  s.add(strokePath("M474 704 C466 650 484 612 478 582", "#1f6a5c", 9));
  s.add(gear(478, 562, 26, 10, leafGradB, "#123b40", 10));
  s.add(leafHelper(474, 652, 52, -34, leafGradA), leafHelper(472, 664, 46, -150, leafGradA));

  // flowers
  const goldPetal = s.lin([[0, "#ffe9a8"], [0.55, "#ffc75a"], [1, "#e8933a"]]);
  const coralPetal = s.lin([[0, "#ffd0a0"], [0.5, "#ff9a6a"], [1, "#e2554a"]]);
  const creamPetal = s.lin([[0, "#fff3d6"], [1, "#ffd28a"]]);
  const dialFace = "#fff6e2";
  const brass = "#c98a3c";
  const ink = "#3a2a3a";
  s.add(`<g filter="${s.glow(8, 1)}">${clockFlower(s, 160, 286, 98, 10, goldPetal, creamPetal, "#a8642a", dialFace, brass, ink, 305, 60, 8)}</g>`);
  s.add(s.halo(160, 286, 150, "#ffd166", 0.3, 0.4));
  s.add(`<g filter="${s.glow(8, 1)}">${clockFlower(s, 410, 356, 122, 12, coralPetal, goldPetal, "#9a3a2e", dialFace, brass, ink, 130, 300, 0)}</g>`);
  s.add(s.halo(410, 356, 170, "#ffb86b", 0.32, 0.4));
  s.add(`<g filter="${s.glow(6, 1)}">${clockFlower(s, 100, 532, 64, 8, creamPetal, s.lin([[0, "#ffe0b0"], [1, "#ff9f7a"]]), "#a8642a", dialFace, brass, ink, 55, 240, 22)}</g>`);
  // sparkles and ticks drifting
  s.add(sparkle(246, 250, 8, "#ffe9a8", 0.85), sparkle(522, 270, 7, "#fff3cf", 0.8), sparkle(280, 460, 6, "#ffd166", 0.7), sparkle(64, 330, 6, "#ffe9a8", 0.7), sparkle(330, 190, 5, "#fff", 0.7));

  // winding key in the big stem
  s.add(
    `<g transform="translate(336 548) rotate(18)">` +
      `<circle cx="-16" cy="-13" r="13" fill="none" stroke="#ffd166" stroke-width="9"/>` +
      `<circle cx="-16" cy="13" r="13" fill="none" stroke="#ffd166" stroke-width="9"/>` +
      `<circle cx="-16" cy="-13" r="13" fill="none" stroke="#fff3cf" stroke-width="3" opacity="0.6"/>` +
      `<rect x="-2" y="-6" width="54" height="12" rx="6" fill="#ffd166"/>` +
      `<rect x="6" y="-2.5" width="40" height="3" rx="1.5" fill="#fff3cf" opacity="0.7"/>` +
      `<circle cx="-16" cy="0" r="9" fill="#e8a53a"/>` +
      `</g>`,
    strokePath("M292 522 A42 42 0 0 1 320 508", "#ffe08a", 4, 'opacity="0.7"'),
    strokePath("M276 560 A46 46 0 0 0 290 588", "#ffe08a", 4, 'opacity="0.5"'),
  );

  // CHILD winding the flower
  // legs + boots
  s.add(
    `<rect x="248" y="690" width="15" height="36" rx="7" fill="#1c3a5a"/><rect x="242" y="716" width="26" height="16" rx="8" fill="#e2554a"/>`,
    `<rect x="272" y="690" width="15" height="36" rx="7" fill="#1c3a5a"/><rect x="268" y="716" width="26" height="16" rx="8" fill="#e2554a"/>`,
  );
  // scarf tails flying left
  s.add(
    `<path d="M252 644 C232 634 214 638 198 652 C220 654 236 660 252 660 Z" fill="#f2705b"/>`,
    `<path d="M254 652 C238 654 224 662 214 674 C232 672 246 670 260 664 Z" fill="#ff9277"/>`,
  );
  // torso (teal overalls + cream shirt)
  s.add(
    `<path d="M240 648 C258 638 284 640 294 654 L300 700 C280 710 256 710 236 700 Z" fill="${s.lin([[0, "#2f8a96"], [1, "#174f66"]])}"/>`,
    `<path d="M262 644 L266 690 M276 644 L278 690" stroke="#12404f" stroke-width="3" opacity="0.5"/>`,
    `<rect x="266" y="664" width="26" height="20" rx="5" fill="#1f6f7e"/>`,
    `<circle cx="268" cy="652" r="3" fill="#ffd166"/><circle cx="290" cy="656" r="3" fill="#ffd166"/>`,
    `<path d="M236 646 C258 636 286 638 296 652 L294 662 C280 652 256 652 238 660 Z" fill="#f2705b"/>`,
  );
  // arms reaching to key
  s.add(
    `<path d="M284 656 Q310 626 322 566" fill="none" stroke="#e8d2b0" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M268 660 Q288 624 314 562" fill="none" stroke="#fff1d6" stroke-width="15" stroke-linecap="round"/>`,
    `<circle cx="321" cy="560" r="9" fill="#ffd3b0"/><circle cx="313" cy="558" r="9" fill="#ffd3b0"/>`,
  );
  // head
  s.add(
    `<circle cx="240" cy="594" r="13" fill="#231c46"/><circle cx="286" cy="588" r="14" fill="#231c46"/>`,
    `<circle cx="236" cy="590" r="4" fill="#ffd166"/><circle cx="282" cy="583" r="4" fill="#ffd166"/>`,
    `<circle cx="266" cy="616" r="27" fill="#ffd3b0"/>`,
    `<path d="M240 612 C238 588 258 578 278 584 C292 588 296 602 290 612 C280 600 262 598 248 608 Z" fill="#231c46"/>`,
    `<circle cx="279" cy="614" r="2.6" fill="#231c46"/><circle cx="290" cy="610" r="2.6" fill="#231c46"/>`,
    `<path d="M276 624 Q284 630 291 622" fill="none" stroke="#9b4a3a" stroke-width="2.4" stroke-linecap="round"/>`,
    `<circle cx="272" cy="622" r="4.5" fill="#ff8f7a" opacity="0.55"/>`,
  );

  // foreground leaves and foliage
  s.add(
    leafHelper(10, 792, 150, -58, "#0d3a3c", "#2f7a6a"),
    leafHelper(58, 806, 118, -86, "#124a48", "#3a8f7a"),
    leafHelper(592, 800, 150, -124, "#0d3a3c", "#2f7a6a"),
    leafHelper(540, 812, 112, -98, "#124a48", "#3a8f7a"),
    foliageCluster(40, 760, 56, ["#0c3038", "#114448", "#0a282e"], 49, 8),
    foliageCluster(560, 756, 56, ["#0c3038", "#114448", "#0a282e"], 50, 8),
  );
  s.add(gear(88, 752, 34, 10, "#d99a3c", "#0c2c30", 18, 0.9));
  s.add(gear(112, 712, 20, 8, "#2f8a8a", "#0c2c30", 0, 0.9));
  s.add(grassTuft(210, 730, 26, "#0e3a38"), grassTuft(420, 738, 30, "#0e3a38"), grassTuft(470, 720, 22, "#0e3a38"));
  // fireflies
  s.add(scatter(4041, 18, [40, 220, 560, 720], ["#ffe08a", "#ffd166", "#fff6cf"], 1.5, 3.4, 0.35, 0.9));
  s.add(s.halo(246, 330, 20, "#ffe08a", 0.5, 0.4), s.halo(498, 560, 22, "#ffe08a", 0.45, 0.4), s.halo(70, 470, 18, "#ffe08a", 0.45, 0.4));
  s.add(starfield(4042, 14, [60, 620, 560, 740], ["#ffe9a8", "#a8f0d8"], { rMax: 2.2, sparkle: 0.4, sparkleR: 4.5 }));
  s.vignette(0.4, "#041018");
}

// local alias so leaf() from the kit can be called tersely above
function leafHelper(x: number, y: number, len: number, ang: number, fill: string, vein?: string): string {
  return leaf(x, y, len, ang, fill, vein);
}

/* ================================================================== */
/* 05 — Umbrella Rain                                                  */
/* ================================================================== */

export function card05(s: Scene): void {
  const sky = s.lin([
    [0, "#0d1238"],
    [0.3, "#231f58"],
    [0.58, "#4a2c6e"],
    [0.82, "#7c4178"],
    [1, "#b05a7a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(505, 22, [0, 0, 600, 200], ["#ffe9a8", "#bcd4ff"], { rMax: 1.6, sparkle: 0.2, sparkleR: 5, oMax: 0.8 }));
  // distant skyline
  s.add(cityRow(51, 664, "#2c2866", "#ffcf7b", 9, 70, 150, 0.28, 0.8));
  s.add(s.halo(300, 650, 260, "#ff9a7a", 0.22, 0.5));
  s.add(cityRow(52, 716, "#1b1848", "#ffcf7b", 7, 120, 225, 0.36, 1, "#23205a"));
  // drifting mist
  s.add(cloudBank(668, 10, 260, "#8a5a9a", 0.6, 820, 0.2));

  // storm cloud overhead
  s.add(cloud(150, 176, 230, "#39346f", 0.85));
  s.add(cloud(470, 158, 240, "#332f68", 0.85));
  s.add(cloud(305, 206, 450, s.lin([[0, "#5a529c"], [1, "#2a2760"]])));
  s.add(cloud(290, 184, 280, "#7a70bc", 0.35));

  // diagonal rain
  {
    const rand = rng(53);
    let rain = "";
    for (let i = 0; i < 32; i++) {
      const x = 20 + rand() * 560;
      const y = 190 + rand() * 380;
      const len = 20 + rand() * 22;
      rain += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - len * 0.28)}" y2="${f(y + len)}" stroke="#b9c4ff" stroke-width="1.8" stroke-linecap="round" opacity="${f(0.18 + rand() * 0.22)}"/>`;
    }
    s.add(rain);
  }

  // on the ledge: dark foreground rooftop / street
  s.add(`<path d="M0 722 C100 708 210 718 300 712 C420 704 520 714 600 704 L600 800 L0 800 Z" fill="#0b0a26"/>`);
  s.add(`<path d="M0 722 C100 708 210 718 300 712 C420 704 520 714 600 704" fill="none" stroke="#3a3570" stroke-width="3" opacity="0.6"/>`);

  // lamppost on the left
  s.add(s.halo(100, 456, 110, "#ffcf7b", 0.45, 0.4));
  s.add(
    strokePath("M58 744 L58 488 Q58 452 96 452 L100 452", "#12102f", 8),
    `<path d="M84 452 L116 452 L110 478 L90 478 Z" fill="#1a1840"/>`,
    `<rect x="90" y="462" width="20" height="22" rx="4" fill="${s.lin([[0, "#fff3cf"], [1, "#ffb347"]])}"/>`,
    `<path d="M82 452 L118 452 L114 442 L86 442 Z" fill="#12102f"/>`,
    `<rect x="48" y="736" width="20" height="12" rx="4" fill="#12102f"/>`,
  );

  // puddle
  s.add(ellipse(302, 744, 196, 26, s.lin([[0, "#2f4f86"], [1, "#14244f"]])));
  s.add(ellipse(302, 744, 196, 26, "none", `stroke="#8ab6ff" stroke-width="2.5" opacity="0.4"`));
  s.add(ellipse(302, 742, 30, 15, "#ffd166", 'opacity="0.35" filter="' + s.blur(5) + '"'));
  s.add(ellipse(228, 752, 34, 7, "none", 'stroke="#9fc6ff" stroke-width="2" opacity="0.45"'));
  s.add(ellipse(388, 736, 26, 6, "none", 'stroke="#9fc6ff" stroke-width="2" opacity="0.4"'));

  // shaft (drawn before child)
  s.add(strokePath("M301 196 C302 330 306 470 309 612", "#6b3f2a", 6), strokePath("M309 612 Q309 632 294 632 Q283 632 285 620", "#6b3f2a", 6));

  // CHILD in yellow raincoat
  // boots
  s.add(
    `<rect x="284" y="704" width="20" height="26" rx="8" fill="#e2554a"/><rect x="280" y="720" width="28" height="15" rx="7" fill="#c9443c"/>`,
    `<rect x="308" y="704" width="20" height="26" rx="8" fill="#e2554a"/><rect x="306" y="720" width="28" height="15" rx="7" fill="#c9443c"/>`,
  );
  // coat
  s.add(
    `<path d="M276 602 C272 640 268 678 270 706 L336 706 C336 676 332 640 326 602 C316 592 286 592 276 602 Z" fill="${s.lin([[0, "#ffe08a"], [1, "#f2a93b"]])}"/>`,
    `<path d="M301 602 L303 706" stroke="#d9952e" stroke-width="2.6" opacity="0.6"/>`,
    `<circle cx="309" cy="624" r="3.2" fill="#8a5a2a"/><circle cx="310" cy="650" r="3.2" fill="#8a5a2a"/><circle cx="311" cy="676" r="3.2" fill="#8a5a2a"/>`,
    `<path d="M278 676 L294 676 L294 692 L278 692 Z" fill="#e8a53a" opacity="0.7"/>`,
  );
  // arm catching stars + arm holding shaft
  s.add(
    `<path d="M324 618 Q344 624 360 606" fill="none" stroke="#f7b743" stroke-width="13" stroke-linecap="round"/>`,
    `<circle cx="364" cy="601" r="8" fill="#ffd9b8"/>`,
    `<path d="M282 616 Q290 596 304 592" fill="none" stroke="#ffe08a" stroke-width="13" stroke-linecap="round"/>`,
    `<circle cx="307" cy="591" r="8" fill="#ffd9b8"/>`,
  );
  // head
  s.add(
    `<circle cx="272" cy="548" r="12" fill="#221c4a"/><circle cx="330" cy="546" r="12" fill="#221c4a"/>`,
    `<circle cx="268" cy="544" r="4" fill="#ffd166"/><circle cx="326" cy="542" r="4" fill="#ffd166"/>`,
    `<circle cx="300" cy="572" r="27" fill="#ffd9b8"/>`,
    `<path d="M274 568 C272 546 292 534 314 540 C330 544 334 560 328 570 C318 558 298 556 278 568 Z" fill="#221c4a"/>`,
    `<circle cx="292" cy="573" r="2.8" fill="#221c4a"/><circle cx="309" cy="570" r="2.8" fill="#221c4a"/>`,
    `<path d="M293 583 Q300 590 309 582" fill="none" stroke="#9b4a3a" stroke-width="2.6" stroke-linecap="round"/>`,
    `<circle cx="284" cy="582" r="4.6" fill="#ff8f7a" opacity="0.55"/><circle cx="316" cy="579" r="4.6" fill="#ff8f7a" opacity="0.55"/>`,
    `<path d="M280 598 C292 604 310 604 322 598 L324 608 C310 614 292 614 278 608 Z" fill="#e2554a"/>`,
  );

  // UMBRELLA canopy
  const domeD =
    "M96 378 C98 268 186 186 300 186 C414 186 502 268 504 378 Q470 400 436 380 Q402 400 368 380 Q334 400 300 380 Q266 400 232 380 Q198 400 164 380 Q130 400 96 378 Z";
  const domeG = s.lin([[0, "#ff9d8d"], [0.5, "#ef6f6c"], [1, "#a83252"]]);
  s.add(`<path d="${domeD}" fill="${domeG}"/>`);
  // shaded side panels
  s.add(
    `<path d="M300 186 C414 186 502 268 504 378 Q470 400 436 380 Q402 400 368 380 Q334 400 300 380 Z" fill="#8a2a4a" opacity="0.28"/>`,
    `<path d="M300 186 C266 240 244 310 232 380 Q266 400 300 380 Z" fill="#ffd0c0" opacity="0.16"/>`,
  );
  // ribs
  s.add(
    strokePath("M300 186 C330 250 356 320 368 380", "#9a2a46", 3.4, 'opacity="0.55"'),
    strokePath("M300 186 C270 250 240 320 232 380", "#9a2a46", 3.4, 'opacity="0.5"'),
    strokePath("M300 186 C390 230 440 300 436 380", "#9a2a46", 3.4, 'opacity="0.55"'),
    strokePath("M300 186 C210 230 158 300 164 380", "#9a2a46", 3.4, 'opacity="0.5"'),
    strokePath("M300 186 C302 250 303 320 300 380", "#9a2a46", 2.6, 'opacity="0.4"'),
  );
  // scallop trim + highlight
  s.add(
    strokePath("M118 366 C124 274 200 202 298 196", "#ffe0d6", 8, 'opacity="0.5"'),
    `<circle cx="470" cy="392" r="4" fill="#ffd166"/><circle cx="402" cy="394" r="4" fill="#ffd166"/><circle cx="334" cy="394" r="4" fill="#ffd166"/><circle cx="266" cy="394" r="4" fill="#ffd166"/><circle cx="198" cy="394" r="4" fill="#ffd166"/><circle cx="130" cy="392" r="4" fill="#ffd166"/>`,
    `<rect x="297" y="168" width="6" height="22" rx="3" fill="#e2a53a"/>`,
    `<circle cx="300" cy="164" r="8" fill="#ffd166"/>`,
  );
  // falling fish and stars around the umbrella
  s.add(
    fish(146, 292, 62, "#f2705b", "#ffd166", { belly: "#ffe6c4", rot: 72 }),
    fish(456, 284, 64, "#ffb703", "#f2705b", { belly: "#fff1cf", rot: 104, flip: -1 }),
    fish(486, 396, 48, "#4cc9f0", "#2a8ab0", { belly: "#e6f8ff", rot: 68 }),
    fish(108, 426, 46, "#ffb703", "#e07a2e", { belly: "#fff1cf", rot: 108 }),
    fish(196, 236, 36, "#c77dff", "#7b4bb8", { belly: "#f3e6ff", rot: 84 }),
    fish(414, 212, 36, "#ff8fa3", "#e5486a", { belly: "#ffe6ec", rot: 96, flip: -1 }),
    fish(532, 498, 38, "#f4a261", "#e76f51", { belly: "#ffeeda", rot: 76 }),
    fish(84, 542, 36, "#4cc9f0", "#2a8ab0", { belly: "#e6f8ff", rot: 102 }),
    fish(212, 736, 44, "#ffb703", "#f2705b", { belly: "#fff1cf", rot: -28 }),
  );
  // stars raining
  s.add(
    sparkle(190, 350, 11, "#ffe08a", 0.95), sparkle(414, 330, 12, "#fff3cf", 0.95), sparkle(128, 490, 9, "#ffd166", 0.9),
    sparkle(474, 346, 8, "#fff3cf", 0.9), sparkle(372, 260, 7, "#ffe08a", 0.85), sparkle(244, 280, 6, "#fff", 0.8),
    sparkle(524, 300, 7, "#ffe08a", 0.85), sparkle(176, 226, 6, "#fff3cf", 0.8), sparkle(246, 760, 8, "#ffe08a", 0.8),
    sparkle(386, 766, 8, "#fff3cf", 0.8), star5(300, 230, 9, "#ffe08a", 0.95, -90), star5(370, 322, 6, "#fff3cf", 0.85),
    star5(112, 366, 6, "#ffd166", 0.85), star5(506, 446, 7, "#ffe08a", 0.85),
  );
  // splash in the puddle
  s.add(
    strokePath("M206 742 Q216 724 226 742 M216 742 Q222 730 232 736", "#bfe0ff", 2.6, 'opacity="0.6"'),
    dot(208, 730, 2.4, "#bfe0ff", 0.7), dot(232, 724, 2, "#bfe0ff", 0.6),
  );
  s.vignette(0.4, "#06061c");
}

/* ================================================================== */
/* 06 — Stag of the Aurora                                             */
/* ================================================================== */

interface AuroraOpts {
  x0: number;
  x1: number;
  base: number;
  amp: [number, number];
  freq: [number, number];
  phase: [number, number];
  thick: number;
  top: string;
  mid: string;
  bot: string;
  seed: number;
  opacity?: number;
}

function aurora(o: AuroraOpts, s: Scene): string {
  const yAt = (x: number): number =>
    o.base + o.amp[0] * Math.sin(x * o.freq[0] + o.phase[0]) + o.amp[1] * Math.sin(x * o.freq[1] + o.phase[1]);
  const N = 26;
  const xs: number[] = [];
  for (let i = 0; i <= N; i++) xs.push(o.x0 + ((o.x1 - o.x0) * i) / N);
  const op = o.opacity ?? 1;
  const topPts = xs.map((x) => [x, yAt(x)] as Pt);
  const botPts = xs.map((x) => [x, yAt(x) + o.thick * (0.72 + 0.28 * Math.sin(x * 0.035 + o.phase[0]))] as Pt);
  const d =
    smoothPath(topPts, 0.5) +
    " L" +
    botPts
      .slice()
      .reverse()
      .map((p) => `${f(p[0])} ${f(p[1])}`)
      .join(" L") +
    " Z";
  const midX = (o.x0 + o.x1) / 2;
  const topMidY = yAt(midX);
  const g = s.linAt(
    [[0, o.top, 0.0], [0.12, o.top, 0.6 * op], [0.45, o.mid, 0.36 * op], [1, o.bot, 0]],
    midX,
    topMidY - 6,
    midX,
    topMidY + o.thick,
  );
  let out = `<g filter="${s.blur(5)}"><path d="${d}" fill="${g}"/></g>`;
  out += `<g filter="${s.glow(3, 1)}">${strokePath(smoothPath(topPts, 0.5), o.top, 8, `opacity="${f(0.7 * op)}"`)}</g>`;
  const rand = rng(o.seed);
  let rays = "";
  for (let i = 0; i < 16; i++) {
    const x = o.x0 + 20 + rand() * (o.x1 - o.x0 - 40);
    const y = yAt(x) + 6;
    const len = o.thick * (0.32 + rand() * 0.55);
    const col = rand() < 0.5 ? o.top : o.mid;
    rays += `<rect x="${f(x - 2)}" y="${f(y)}" width="${f(3 + rand() * 3)}" height="${f(len)}" rx="2" fill="${col}" opacity="${f((0.16 + rand() * 0.24) * op)}"/>`;
  }
  out += `<g filter="${s.blur(1.6)}">${rays}</g>`;
  return out;
}

export function card06(s: Scene): void {
  const sky = s.lin([
    [0, "#041226"],
    [0.3, "#08223e"],
    [0.56, "#0f3854"],
    [0.72, "#154866"],
    [1, "#0b213f"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(606, 72, [0, 0, 600, 420], ["#eafcff", "#fff3cf", "#b8f0e0", "#d8c8ff"], { rMax: 1.9, sparkle: 0.18, sparkleR: 6 }));
  // aurora ribbons
  s.add(
    aurora({ x0: -40, x1: 640, base: 132, amp: [26, 16], freq: [0.016, 0.041], phase: [0.4, 1.2], thick: 150, top: "#7ff5d2", mid: "#48c9b0", bot: "#2a8fa8", seed: 61, opacity: 0.9 }, s),
    aurora({ x0: -40, x1: 640, base: 206, amp: [20, 18], freq: [0.021, 0.05], phase: [2.2, 0.3], thick: 120, top: "#c09cff", mid: "#8a6cf0", bot: "#4f7fe0", seed: 62, opacity: 0.8 }, s),
    aurora({ x0: -40, x1: 640, base: 286, amp: [16, 10], freq: [0.024, 0.06], phase: [4.0, 1.8], thick: 76, top: "#6fe8f0", mid: "#3fb8d8", bot: "#2a7ab8", seed: 63, opacity: 0.65 }, s),
  );
  // far mountains
  s.add(ridge([[0, 478], [66, 420], [128, 458], [210, 380], [286, 448], [362, 396], [446, 470], [520, 424], [600, 488]], s.lin([[0, "#23486f"], [1, "#132c52"]]), 600));
  // snow caps
  s.add(
    `<path d="M210 380 L186 412 L204 406 L214 420 L228 402 Z" fill="#e8f4fb" opacity="0.85"/>`,
    `<path d="M362 396 L340 422 L356 416 L366 430 L380 414 Z" fill="#e8f4fb" opacity="0.8"/>`,
    `<path d="M66 420 L48 444 L62 438 L72 452 L84 438 Z" fill="#d6e8f4" opacity="0.7"/>`,
    `<path d="M520 424 L502 446 L516 440 L526 452 L540 440 Z" fill="#d6e8f4" opacity="0.7"/>`,
  );
  // mid ridge
  s.add(ridge([[0, 512], [90, 470], [180, 506], [280, 462], [380, 508], [470, 478], [600, 516]], s.lin([[0, "#16335a"], [1, "#0c1e3e"]]), 600));
  // mist above lake
  s.add(cloudBank(540, 6, 200, "#9fe0dc", 0.5, 600, 0.14));

  // lake
  const lake = s.lin([[0, "#154468"], [0.3, "#0d2c4e"], [0.7, "#091d3a"], [1, "#06142c"]]);
  s.add(`<rect x="0" y="556" width="600" height="244" fill="${lake}"/>`);
  // pines along far shore
  {
    const rand = rng(64);
    let forest = "";
    for (let x = -6; x < 610; x += 15 + rand() * 10) {
      const h = 30 + rand() * 46;
      forest += pine(x, 562 + rand() * 8, h, "#0a1f3c", 0.95);
    }
    s.add(forest);
  }
  // aurora reflection on lake
  s.add(`<g filter="${s.blur(10)}" opacity="0.5">`);
  s.add(ellipse(220, 640, 120, 40, "#5fe0c0", 'opacity="0.4"'), ellipse(360, 668, 130, 36, "#9a7cf0", 'opacity="0.35"'), ellipse(300, 720, 160, 40, "#48c0d8", 'opacity="0.28"'), ellipse(420, 750, 110, 30, "#b48cf0", 'opacity="0.22"'));
  s.add(`</g>`);
  // horizontal ripples
  {
    const rand = rng(65);
    let rip = "";
    for (let i = 0; i < 26; i++) {
      const y = 580 + rand() * 190;
      const x = 80 + rand() * 440;
      const w = 18 + rand() * 64;
      rip += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + w)}" y2="${f(y)}" stroke="${rand() < 0.5 ? "#8fe8d8" : "#b8a8ff"}" stroke-width="${f(1.2 + rand() * 1.8)}" stroke-linecap="round" opacity="${f(0.14 + rand() * 0.26)}"/>`;
    }
    s.add(rip);
  }
  s.add(scatter(661, 22, [30, 575, 570, 780], ["#c8f8ec", "#ffffff", "#d8c8ff"], 1, 2.4, 0.3, 0.8));

  // rocky ledge from the right
  s.add(s.halo(310, 560, 230, "#6fe0d0", 0.18, 0.5));
  s.add(`<path d="M150 704 C220 650 330 634 424 640 C494 646 552 634 612 620 L612 800 L130 800 Z" fill="${s.lin([[0, "#12294a"], [1, "#07142a"]])}"/>`);
  // snow on ledge top
  s.add(`<path d="M170 692 C236 650 330 634 424 640 C494 646 552 634 606 622 C560 648 506 664 432 662 C336 658 248 668 186 704 Z" fill="#dcecf8" opacity="0.85"/>`);
  s.add(`<path d="M470 652 C520 650 564 640 600 632" fill="none" stroke="#8fb6d6" stroke-width="3" opacity="0.5"/>`);

  // STAG
  const bodyGrad = s.linAt([[0, "#ffffff"], [0.55, "#e4eefb"], [1, "#b9d0ea"]], 0, -440, 0, -40);
  const antlerGlow = s.glow(5, 1);
  const antler = (d: string, color: string, w: number, shine?: string): string =>
    `<g filter="${antlerGlow}">${strokePath(d, color, w)}${shine ? strokePath(d, shine, w * 0.42, 'opacity="0.8"') : ""}</g>`;
  // far antler
  const farAntler =
    antler("M-132 -306 C-148 -338 -166 -362 -190 -380 C-208 -394 -220 -410 -228 -430", "#9fc4d8", 9, "#d8eef6") +
    antler("M-144 -330 C-162 -336 -182 -346 -198 -360", "#9fc4d8", 7, "#d8eef6") +
    antler("M-166 -356 C-184 -362 -202 -374 -216 -390", "#9fc4d8", 6.5, "#d8eef6") +
    antler("M-186 -376 C-196 -396 -200 -414 -198 -432", "#9fc4d8", 6, "#d8eef6");
  // near antler
  const nearAntler =
    antler("M-118 -304 C-108 -340 -88 -366 -58 -386 C-34 -402 -14 -422 -2 -450", "#eaf6fb", 12, "#ffffff") +
    antler("M-112 -332 C-128 -348 -144 -366 -154 -390", "#eaf6fb", 10, "#ffffff") +
    antler("M-98 -356 C-100 -380 -94 -402 -82 -422", "#eaf6fb", 9, "#ffffff") +
    antler("M-74 -378 C-68 -402 -56 -420 -40 -436", "#eaf6fb", 8.5, "#ffffff") +
    antler("M-46 -392 C-34 -376 -18 -364 -2 -358", "#eaf6fb", 8, "#ffffff") +
    antler("M-26 -420 C-12 -406 2 -392 18 -384", "#eaf6fb", 7.5, "#ffffff") +
    antler("M-108 -318 C-86 -338 -66 -348 -46 -350", "#eaf6fb", 8.5, "#ffffff") +
    antler("M-70 -346 C-66 -366 -56 -380 -42 -390", "#eaf6fb", 7, "#ffffff");

  const stag =
    `<g transform="translate(316 656) scale(0.98)">` +
    farAntler +
    // far legs
    strokePath("M-56 -110 C-58 -74 -68 -40 -66 -6", "#b6cfe8", 11) +
    strokePath("M47 -106 C64 -74 54 -42 64 -6", "#b6cfe8", 11) +
    `<rect x="-75" y="-10" width="18" height="12" rx="4" fill="#243350"/><rect x="55" y="-10" width="18" height="12" rx="4" fill="#243350"/>` +
    // tail
    `<path d="M92 -166 C110 -154 114 -136 106 -118 C99 -132 92 -142 84 -148 Z" fill="#f4f9ff"/>` +
    // body
    `<path d="M-92 -158 C-84 -204 -38 -218 8 -208 C56 -202 96 -182 102 -142 C106 -110 84 -96 54 -98 L-44 -102 C-78 -102 -98 -124 -92 -158 Z" fill="${bodyGrad}"/>` +
    `<ellipse cx="18" cy="-116" rx="60" ry="16" fill="#9fb9da" opacity="0.32"/>` +
    // near front leg
    strokePath("M-34 -112 C-36 -74 -44 -38 -40 -6", "#f8fbff", 12) +
    // near hind leg with hock
    strokePath("M66 -116 C82 -88 68 -60 76 -42 C82 -26 78 -12 76 -6", "#f4f9ff", 12) +
    `<rect x="-49" y="-10" width="18" height="12" rx="4" fill="#2a3a58"/><rect x="67" y="-10" width="18" height="12" rx="4" fill="#2a3a58"/>` +
    // neck
    `<path d="M-94 -156 C-108 -192 -122 -232 -140 -266 C-150 -286 -136 -304 -114 -302 C-86 -282 -60 -228 -40 -186 C-34 -166 -66 -148 -94 -156 Z" fill="${bodyGrad}"/>` +
    // head
    `<path d="M-140 -300 C-158 -304 -176 -296 -190 -286 C-195 -282 -189 -275 -180 -277 C-162 -280 -144 -282 -128 -286 Z" fill="#fbfdff"/>` +
    `<ellipse cx="-126" cy="-292" rx="27" ry="22" fill="#fbfdff" transform="rotate(-16 -126 -292)"/>` +
    `<path d="M-112 -304 C-102 -324 -86 -334 -72 -332 C-80 -316 -92 -304 -104 -296 Z" fill="#f4f9ff"/>` +
    `<path d="M-106 -302 C-98 -316 -88 -322 -80 -324 C-86 -312 -94 -302 -100 -296 Z" fill="#bcd0ea" opacity="0.8"/>` +
    `<ellipse cx="-190" cy="-283" rx="5.5" ry="4.4" fill="#26324f"/>` +
    `<path d="M-179 -277 Q-170 -275 -162 -280" fill="none" stroke="#9fb4d0" stroke-width="2" stroke-linecap="round"/>` +
    `<ellipse cx="-139" cy="-294" rx="4.2" ry="5.2" fill="#141c3a"/>` +
    `<circle cx="-137.5" cy="-296" r="1.5" fill="#fff"/>` +
    `<path d="M-146 -302 Q-139 -306 -132 -301" fill="none" stroke="#8fa8c8" stroke-width="2" stroke-linecap="round"/>` +
    // mint rim light
    `<path d="M-116 -298 C-88 -276 -62 -228 -42 -190" fill="none" stroke="#a8f0e0" stroke-width="5" stroke-linecap="round" opacity="0.85" filter="${s.blur(1.5)}"/>` +
    `<path d="M-36 -190 C-10 -212 40 -214 84 -192" fill="none" stroke="#a8f0e0" stroke-width="5" stroke-linecap="round" opacity="0.7" filter="${s.blur(1.5)}"/>` +
    nearAntler +
    `</g>`;
  s.add(stag);

  // foreground framing: snow banks + pines
  s.add(ridge([[-20, 760], [70, 730], [160, 752], [220, 800], [-20, 800]], s.lin([[0, "#e8f3fb"], [1, "#9db9da"]]), 820));
  s.add(pine(40, 800, 190, "#0a1c3a", 1, "#d7e8f6"), pine(520, 812, 120, "#0b1f3e", 1, "#d7e8f6"), pine(584, 806, 170, "#091a36", 1, "#d7e8f6"));
  s.add(sparkle(258, 540, 7, "#b8f8e8", 0.85), sparkle(420, 590, 6, "#d8c8ff", 0.8), sparkle(160, 420, 6, "#fff", 0.7), sparkle(470, 250, 7, "#b8f8e8", 0.75), sparkle(520, 500, 5, "#fff", 0.7));
  s.add(scatter(674, 26, [0, 200, 600, 760], ["#eafcff", "#c8f0ff"], 1, 2.4, 0.2, 0.6));
  s.vignette(0.42, "#03101c");
}

/* ================================================================== */
/* 07 — Teacup Storm                                                   */
/* ================================================================== */

export function card07(s: Scene): void {
  const bg = s.lin([
    [0, "#170f25"],
    [0.38, "#2c1834"],
    [0.72, "#4a2638"],
    [1, "#261321"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // dim window top-left
  s.add(`<g opacity="0.55"><rect x="40" y="42" width="150" height="232" rx="16" fill="#27345e"/><path d="M115 42 L115 274 M40 158 L190 158" stroke="#170f25" stroke-width="10"/></g>`);
  s.add(lightShaft(s, [[56, 70], [186, 110], [300, 520], [110, 600]], "#9fc4ff", 0.15, 16));
  // bokeh
  for (const [bx, by, br, bc, bo] of [
    [474, 116, 40, "#ffb86b", 0.22],
    [524, 216, 26, "#ff9f6b", 0.2],
    [396, 78, 22, "#ffe0a0", 0.2],
    [78, 366, 30, "#ff8fa3", 0.14],
    [545, 366, 34, "#ffd166", 0.16],
  ] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="${bc}" opacity="${bo}" filter="${s.blur(8)}"/>`);
  }
  s.add(s.halo(300, 380, 330, "#ffb86b", 0.2, 0.5));
  // steam behind everything
  s.add(
    `<g filter="${s.blur(6)}" opacity="0.3" fill="none" stroke="#fff1e0" stroke-width="14" stroke-linecap="round">` +
      `<path d="M112 430 C78 360 130 320 96 250 C76 204 116 176 98 120"/>` +
      `<path d="M498 430 C536 370 486 326 520 262 C542 220 512 186 526 140"/>` +
      `</g>`,
  );
  // table
  s.add(`<rect x="0" y="692" width="600" height="108" fill="${s.lin([[0, "#5c3030"], [1, "#210f1e"]])}"/>`);
  s.add(`<path d="M0 692 L600 692" stroke="#9a5a44" stroke-width="4" opacity="0.6"/>`);
  // saucer
  const saucerG = s.linAt([[0, "#fff6e8"], [0.6, "#ecd4bd"], [1, "#c7a58c"]], 0, 660, 0, 750);
  s.add(ellipse(300, 706, 258, 46, "#1a0c1a", 'opacity="0.5"'));
  s.add(ellipse(300, 702, 256, 44, saucerG));
  s.add(ellipse(300, 698, 196, 30, "#bf9f8a", 'opacity="0.55"'));
  s.add(ellipse(300, 702, 250, 41, "none", 'stroke="#3f62b4" stroke-width="4" opacity="0.6"'));
  s.add(strokePath("M66 696 C100 672 170 660 240 658", "#fff8ee", 3.4, 'opacity="0.7"'));

  // handle (right)
  s.add(
    strokePath("M512 462 C596 446 616 560 522 592", "#e8cfb6", 30),
    strokePath("M512 456 C590 440 610 554 522 588", "#fff6e8", 14, 'opacity="0.8"'),
    strokePath("M520 466 C580 458 594 548 526 576", "#3f62b4", 5, 'opacity="0.6"'),
  );
  // cup foot
  s.add(`<path d="M212 664 Q300 704 388 664 L380 690 Q300 716 220 690 Z" fill="#e2c8ae"/>`);
  s.add(strokePath("M218 670 Q300 706 382 670", "#d9a24a", 5, 'opacity="0.85"'));

  // cup body
  const cupG = s.linAt([[0, "#fff8ec"], [0.3, "#f8e6d2"], [0.62, "#ecd3ba"], [1, "#c9a88e"]], 70, 0, 530, 0);
  s.add(`<path d="M72 420 C76 520 128 636 204 662 C268 684 332 684 396 662 C472 636 524 520 528 420 Z" fill="${cupG}"/>`);
  s.add(`<path d="M72 420 C76 520 128 636 204 662 C150 600 108 500 100 420 Z" fill="#9a7868" opacity="0.28"/>`);
  // cobalt decoration
  s.add(
    strokePath("M82 468 C150 526 450 526 518 468", "#2f4fa0", 22, 'opacity="0.92"'),
    strokePath("M84 468 C150 526 450 526 516 468", "#6f90d8", 5, 'opacity="0.7"'),
    strokePath("M88 506 C170 556 430 556 512 506", "#3f62b4", 6, 'opacity="0.8"'),
    strokePath("M96 530 C180 572 420 572 504 530", "#3f62b4", 2.6, 'opacity="0.6"'),
  );
  // painted wave motifs along band
  {
    let mot = "";
    for (let i = 0; i < 8; i++) {
      const t = 0.1 + i * 0.114;
      const x = (1 - t) * (1 - t) * 82 + 2 * (1 - t) * t * 300 + t * t * 518;
      const y = (1 - t) * (1 - t) * 470 + 2 * (1 - t) * t * 530 + t * t * 470;
      mot += sparkle(x, y, 6, "#cfe2ff", 0.9, i * 12);
    }
    s.add(mot);
  }
  // porcelain shine
  s.add(strokePath("M120 500 C128 560 156 614 196 644", "#ffffff", 9, 'opacity="0.38"'));

  // inner tea opening
  s.add(ellipse(300, 420, 228, 58, "#e8cfb6"));
  s.add(ellipse(300, 421, 221, 53, s.linAt([[0, "#0c2c3a"], [1, "#1c5a68"]], 0, 366, 0, 476)));

  // stormy sea inside the cup (clipped)
  const cupClip = s.clipRaw('<ellipse cx="300" cy="422" rx="221" ry="53"/>');
  s.add(`<g clip-path="${cupClip}">`);
  s.add(waveBand(398, 5, 90, "#1f7a86", 0.4, 520, { opacity: 0.95 }));
  s.add(waveBand(410, 6, 76, "#166672", 1.8, 520, { opacity: 0.95 }));
  s.add(waveBand(424, 4, 60, "#24909a", 3.0, 520, { opacity: 0.9 }));
  s.add(waveBand(438, 5, 70, "#124f5c", 0.9, 520, { opacity: 0.9 }));
  s.add(strokePath("M108 404 Q132 394 156 404 Q180 414 204 402", "#d8f8f2", 3, 'opacity="0.7"'));
  s.add(strokePath("M354 412 Q382 402 410 412 Q438 422 466 408", "#d8f8f2", 3, 'opacity="0.65"'));
  s.add(strokePath("M236 446 Q262 438 288 446 Q314 454 340 444", "#bfeee8", 2.6, 'opacity="0.5"'));
  s.add(`</g>`);

  // SHIP
  const ship = `<g transform="translate(298 404) rotate(-7) scale(0.86)">
    <ellipse cx="0" cy="10" rx="86" ry="10" fill="#e8fbf6" opacity="0.35"/>
    <path d="M-68 -8 L70 -8 C60 12 40 24 12 28 L-18 28 C-44 22 -60 10 -68 -8 Z" fill="#a83248"/>
    <path d="M-62 -1 L64 -1" stroke="#ffd166" stroke-width="4"/>
    <path d="M-68 -8 L-92 -24 L-76 -24 L-56 -8 Z" fill="#8a283c"/>
    <rect x="-3" y="-152" width="6" height="148" rx="3" fill="#5a3524"/>
    <path d="M3 -152 L36 -141 L3 -128 Z" fill="#ff7b6b"/>
    <ellipse cx="0" cy="-116" rx="12" ry="4.5" fill="#7a4a2a"/>
    <path d="M6 -114 C52 -104 60 -62 8 -50 Z" fill="#fff3dc"/>
    <path d="M9 -96 C38 -90 44 -70 9 -64 Z" fill="#ff9a7a" opacity="0.9"/>
    <path d="M8 -46 C46 -40 48 -12 8 -6 Z" fill="#fff3dc"/>
    <path d="M9 -34 C32 -30 34 -18 9 -14 Z" fill="#2f8a9a" opacity="0.85"/>
    <path d="M-4 -140 L-68 -10 L-8 -22 Z" fill="#ffe9c8"/>
    <path d="M-5 -122 L-46 -28 L-9 -38 Z" fill="#ffd0b0" opacity="0.6"/>
    <circle cx="58" cy="-14" r="4.5" fill="#ffe08a"/>
    <circle cx="-3" cy="-152" r="4" fill="#ffd166"/>
  </g>`;
  s.add(ship);

  // big curling waves breaking over the rim
  s.add(
    `<path d="M62 428 C82 384 132 372 160 398 C138 394 120 404 112 420 C128 410 150 412 164 428 Z" fill="#1f7a86"/>`,
    strokePath("M92 406 C108 386 134 386 148 400", "#e8fbf6", 6, 'opacity="0.9"'),
    `<path d="M536 430 C514 384 468 374 440 398 C462 394 480 404 488 420 C472 410 450 412 436 428 Z" fill="#1b6f7c"/>`,
    strokePath("M506 406 C490 386 466 386 452 400", "#e8fbf6", 6, 'opacity="0.9"'),
    dot(170, 408, 5, "#e8fbf6", 0.85), dot(186, 396, 3.4, "#e8fbf6", 0.75), dot(430, 408, 5, "#e8fbf6", 0.85), dot(414, 396, 3.2, "#e8fbf6", 0.7),
    dot(142, 418, 3.6, "#bfeee8", 0.8), dot(458, 418, 3.6, "#bfeee8", 0.8),
  );

  // storm clouds above the cup
  s.add(s.halo(310, 300, 150, "#ffd166", 0.22, 0.4));
  s.add(
    cloud(214, 246, 190, "#31335c"),
    cloud(394, 240, 205, "#2b2d54"),
    cloud(300, 224, 240, "#42457a"),
    cloud(296, 212, 150, "#5c5f96", 0.65),
    cloud(254, 240, 110, "#7a7cb0", 0.3),
  );
  // rain
  {
    const rand = rng(71);
    let rain = "";
    for (let i = 0; i < 20; i++) {
      const x = 180 + rand() * 240;
      const y = 240 + rand() * 100;
      const len = 18 + rand() * 20;
      rain += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - 7)}" y2="${f(y + len)}" stroke="#cfe2ff" stroke-width="2" stroke-linecap="round" opacity="${f(0.3 + rand() * 0.35)}"/>`;
    }
    s.add(`<g filter="${s.glow(2, 1)}">${rain}</g>`);
  }
  // lightning bolts
  s.add(
    `<g filter="${s.glow(5, 2)}">` +
      `<path d="M320 244 L296 300 L314 300 L290 368 L332 294 L314 294 L336 244 Z" fill="#ffe08a"/>` +
      `<path d="M212 250 L198 288 L210 288 L194 328 L222 286 L210 286 L224 250 Z" fill="#ffe08a" opacity="0.85"/>` +
      `</g>`,
    sparkle(290, 368, 8, "#fff6cf", 0.95), sparkle(194, 332, 6, "#fff6cf", 0.85),
  );

  // rim ring
  s.add(
    `<ellipse cx="300" cy="420" rx="228" ry="58" fill="none" stroke="#fff6e8" stroke-width="14"/>`,
    `<ellipse cx="300" cy="418" rx="234" ry="61" fill="none" stroke="#ffe6c8" stroke-width="3" opacity="0.7"/>`,
    strokePath("M96 400 C128 372 200 358 276 358", "#ffffff", 5, 'opacity="0.85"'),
  );
  // a fish leaping out of the tea
  s.add(fish(420, 350, 44, "#ffb703", "#f2705b", { belly: "#fff1cf", rot: -48 }));
  s.add(strokePath("M404 372 Q410 358 418 366 M414 376 Q422 360 432 370", "#d8f8f2", 3, 'opacity="0.8"'));

  // cookie, sugar cubes and spoon on the saucer
  s.add(
    `<g transform="translate(102 704) rotate(-7)"><ellipse cx="0" cy="0" rx="26" ry="11" fill="#d9dee8"/><ellipse cx="0" cy="-1" rx="17" ry="6.5" fill="#aeb8cc"/><rect x="22" y="-4" width="110" height="8" rx="4" fill="#d9dee8"/><path d="M34 -2 L122 -2" stroke="#ffffff" stroke-width="2" opacity="0.7"/></g>`,
    `<circle cx="506" cy="690" r="21" fill="#d99a55"/><circle cx="506" cy="688" r="15" fill="#f0bd7a"/>` +
      [[500, 684], [510, 690], [504, 696], [513, 682]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="2.8" fill="#6b3a22"/>`).join(""),
    `<rect x="528" y="688" width="15" height="14" rx="3" fill="#fff6ea"/><rect x="544" y="692" width="15" height="12" rx="3" fill="#f0dcc6"/>`,
  );
  s.add(sparkle(260, 330, 7, "#fff3cf", 0.85), sparkle(360, 340, 5, "#ffe08a", 0.8), sparkle(106, 470, 6, "#fff", 0.7), sparkle(498, 540, 6, "#fff", 0.65));
  s.vignette(0.42, "#100815");
}

export const scenesA: Array<(s: Scene) => void> = [card01, card02, card03, card04, card05, card06, card07];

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
  paperBoat,
  note,
  clef,
  gear,
  clockDial,
  envelope,
  foliageCluster,
  scatter,
  strokePath,
  lightShaft,
  cityRow,
  rose,
  roseSmall,
  type Pt,
} from "./kit.ts";

/* ================================================================== */
/* 08 — Library of Birds                                               */
/* ================================================================== */

function bookBird(
  x: number,
  y: number,
  s: number,
  rot: number,
  c: { body: string; wing: string; wing2: string; accent: string },
  flip = 1,
): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s * flip)} ${f(s)})">` +
    // far wing
    `<path d="M-4 -6 C-20 -34 -46 -50 -78 -46 C-66 -30 -48 -12 -24 -2 Z" fill="${c.wing2}"/>` +
    `<path d="M-16 -12 C-30 -26 -48 -38 -68 -42" fill="none" stroke="${c.accent}" stroke-width="2.4" stroke-linecap="round" opacity="0.4"/>` +
    // tail
    `<path d="M-34 8 C-52 2 -68 2 -84 10 C-72 14 -64 20 -60 28 C-50 20 -42 16 -30 14 Z" fill="${c.accent}"/>` +
    // body
    `<path d="M-40 10 C-22 0 -4 -8 14 -8 C26 -8 36 -10 42 -4 C46 0 44 8 36 10 C22 16 -6 20 -40 10 Z" fill="${c.body}"/>` +
    `<path d="M-6 12 C8 6 24 2 38 2 C28 12 10 16 -6 12 Z" fill="#ffffff" opacity="0.25"/>` +
    // head + beak
    `<circle cx="39" cy="-5" r="10.5" fill="${c.body}"/>` +
    `<path d="M48 -6 L68 -1 L48 4 Z" fill="#ffd166"/>` +
    `<circle cx="42" cy="-7" r="2.3" fill="#1c1640"/><circle cx="42.6" cy="-7.7" r="0.8" fill="#fff"/>` +
    // near wing
    `<path d="M2 -4 C6 -34 26 -60 58 -70 C52 -48 44 -26 30 -4 Z" fill="${c.wing}"/>` +
    `<path d="M16 -14 C24 -34 38 -52 54 -62" fill="none" stroke="${c.wing2}" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M22 -12 C30 -26 40 -38 50 -46" fill="none" stroke="${c.wing2}" stroke-width="2.4" stroke-linecap="round" opacity="0.5"/>` +
    `</g>`
  );
}

function openBook(
  x: number,
  y: number,
  s: number,
  rot: number,
  pageA: string,
  pageB: string,
  cover: string,
  ink = "#b07a4a",
): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})">` +
    `<path d="M-48 8 C-30 -6 -8 -8 0 -2 C8 -8 30 -6 48 8 L44 28 C28 18 10 18 0 24 C-10 18 -28 18 -44 28 Z" fill="${cover}"/>` +
    `<path d="M-43 0 C-27 -13 -9 -13 0 -5 L0 19 C-10 13 -27 13 -41 22 Z" fill="${pageA}"/>` +
    `<path d="M43 0 C27 -13 9 -13 0 -5 L0 19 C10 13 27 13 41 22 Z" fill="${pageB}"/>` +
    `<path d="M-34 -1 C-23 -8 -12 -8 -5 -4 M-34 5 C-23 -2 -12 -2 -5 2 M-33 11 C-23 4 -12 4 -6 8" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" opacity="0.5"/>` +
    `<path d="M34 -1 C23 -8 12 -8 5 -4 M34 5 C23 -2 12 -2 5 2 M33 11 C23 4 12 4 6 8" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" opacity="0.5"/>` +
    `</g>`
  );
}

export function card08(s: Scene): void {
  const bg = s.lin([
    [0, "#1a0d1f"],
    [0.4, "#33192b"],
    [0.75, "#4a2333"],
    [1, "#1f0e1c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(310, 430, 340, "#ffb85a", 0.28, 0.45));

  // bookshelves ------------------------------------------------------
  const bookCols = ["#e2554a", "#ffd166", "#2f8a9a", "#b388ff", "#f4a261", "#58b07a", "#f28ab2", "#f6e6c8", "#4a6fdc", "#c95d2e", "#8a5a9a", "#e9c46a"];
  const shelf = (x0: number, y0: number, w: number, rows: number, seed: number, rowH = 102): string => {
    const rand = rng(seed);
    let g = `<rect x="${x0}" y="${y0}" width="${w}" height="${rows * rowH}" fill="#24121f"/>`;
    for (let r = 0; r < rows; r++) {
      const top = y0 + r * rowH;
      const boardY = top + rowH - 16;
      g += `<rect x="${x0}" y="${top}" width="${w}" height="${rowH - 18}" fill="#311826"/>`;
      let cx = x0 + 6;
      while (cx < x0 + w - 14) {
        const bw = 11 + rand() * 13;
        const bh = 46 + rand() * 30;
        const col = bookCols[Math.floor(rand() * bookCols.length)];
        const lean = rand() < 0.1 ? (rand() < 0.5 ? -6 : 6) : 0;
        g += `<rect x="${f(cx)}" y="${f(boardY - bh)}" width="${f(bw)}" height="${f(bh)}" rx="2" fill="${col}" transform="${lean ? `rotate(${lean} ${f(cx + bw / 2)} ${f(boardY)})` : ""}"/>`;
        g += `<rect x="${f(cx + 2)}" y="${f(boardY - bh + 7)}" width="${f(bw - 4)}" height="3" fill="#fff" opacity="0.35"/>`;
        if (rand() < 0.6) g += `<rect x="${f(cx + 2)}" y="${f(boardY - bh * 0.42)}" width="${f(bw - 4)}" height="2.4" fill="#1a0c1a" opacity="0.45"/>`;
        if (rand() < 0.3) g += `<circle cx="${f(cx + bw / 2)}" cy="${f(boardY - bh * 0.62)}" r="${f(bw * 0.16)}" fill="#ffe9b0" opacity="0.7"/>`;
        cx += bw + 1.5;
      }
      // board
      g += `<rect x="${x0}" y="${boardY}" width="${w}" height="14" fill="#6b3f2a"/>`;
      g += `<rect x="${x0}" y="${boardY}" width="${w}" height="4" fill="#9a6142" opacity="0.8"/>`;
      g += `<rect x="${x0}" y="${boardY + 14}" width="${w}" height="6" fill="#120814" opacity="0.5"/>`;
    }
    // side posts
    g += `<rect x="${x0}" y="${y0}" width="9" height="${rows * rowH}" fill="#6b3f2a"/>`;
    g += `<rect x="${x0 + w - 9}" y="${y0}" width="9" height="${rows * rowH}" fill="#6b3f2a"/>`;
    return g;
  };
  s.add(shelf(0, 26, 164, 7, 801, 104));
  s.add(shelf(452, 8, 148, 7, 802, 104));

  // arched window ----------------------------------------------------
  const winD = "M214 214 A96 96 0 0 1 406 214 L406 436 L214 436 Z";
  s.add(`<path d="${winD}" fill="none" stroke="#43283a" stroke-width="34"/>`);
  s.add(`<path d="${winD}" fill="#5c3a52" stroke="none" transform="translate(0 -2)" opacity="0.0"/>`);
  const skyG = s.lin([[0, "#081540"], [0.55, "#1f3a82"], [1, "#4a58a8"]]);
  s.add(`<path d="${winD}" fill="${skyG}"/>`);
  const winClip = s.clipRaw(`<path d="${winD}"/>`);
  s.add(`<g clip-path="${winClip}">`);
  s.add(starfield(803, 26, [214, 118, 406, 430], ["#fff3cf", "#bcd4ff", "#ffe9a8"], { rMax: 1.7, sparkle: 0.18, sparkleR: 4.5 }));
  s.add(s.halo(362, 172, 50, "#ffe6a0", 0.35, 0.4));
  s.add(crescent(362, 172, 24, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -25));
  s.add(cloud(268, 372, 130, "#6a74c0", 0.35));
  // mullions
  s.add(
    `<path d="M310 118 L310 436 M214 236 L406 236 M214 334 L406 334 M310 214 L378 146 M310 214 L310 118 M310 214 L242 146" fill="none" stroke="#5c3a2c" stroke-width="7"/>`,
    `<path d="M310 118 L310 436 M214 236 L406 236" fill="none" stroke="#9a6a48" stroke-width="2" opacity="0.5"/>`,
    `<path d="M232 130 L290 130 L240 430 L208 430 Z" fill="#ffffff" opacity="0.07"/>`,
  );
  s.add(`</g>`);
  s.add(`<path d="${winD}" fill="none" stroke="#3a2030" stroke-width="10"/>`);
  s.add(`<path d="${winD}" fill="none" stroke="#8a5638" stroke-width="5"/>`);
  s.add(`<rect x="192" y="434" width="236" height="18" rx="4" fill="#a8704a"/>`, `<rect x="200" y="452" width="220" height="8" fill="#180c1a" opacity="0.5"/>`);

  // light shafts from the window
  s.add(lightShaft(s, [[238, 150], [326, 140], [210, 720], [10, 760]], "#ffe2a0", 0.17, 14));
  s.add(lightShaft(s, [[320, 140], [404, 160], [580, 640], [400, 730]], "#ffd08a", 0.14, 16));

  // desk & books -----------------------------------------------------
  s.add(`<rect x="0" y="700" width="600" height="100" fill="${s.lin([[0, "#2c1424"], [1, "#130812"]])}"/>`);
  s.add(`<path d="M0 700 L600 700" stroke="#7a4634" stroke-width="5" opacity="0.7"/>`);
  s.add(s.halo(296, 680, 170, "#ffd98a", 0.5, 0.38));
  s.add(openBook(298, 684, 2.25, -2, s.lin([[0, "#fff3d6"], [1, "#e8cfa0"]]), s.lin([[0, "#ffecc8"], [1, "#d9ba88"]]), "#8a2f3a"));
  // closed book stack
  s.add(
    `<g transform="translate(74 760)"><rect x="-46" y="-16" width="96" height="18" rx="4" fill="#2f7a8a"/><rect x="-40" y="-34" width="88" height="18" rx="4" fill="#e2554a"/><rect x="-44" y="-50" width="82" height="16" rx="4" fill="#ffd166"/><rect x="-38" y="-12" width="80" height="4" fill="#fff3d6" opacity="0.8"/><rect x="-32" y="-30" width="72" height="4" fill="#fff3d6" opacity="0.8"/><rect x="-36" y="-46" width="66" height="4" fill="#b8761e" opacity="0.8"/></g>`,
  );
  // candle right
  s.add(s.halo(512, 664, 70, "#ffcf6b", 0.5, 0.4));
  s.add(`<rect x="500" y="684" width="24" height="48" rx="5" fill="#f6e6c8"/><ellipse cx="512" cy="684" rx="9" ry="4" fill="#fff6e0"/><path d="M512 682 C520 670 518 658 512 646 C506 658 504 670 512 682 Z" fill="#ffb347"/><path d="M512 680 C516 672 515 664 512 658 C509 664 508 672 512 680 Z" fill="#fff3c4"/>`);
  s.add(`<ellipse cx="512" cy="734" rx="30" ry="7" fill="#c9a26a"/>`);

  // pages & birds spiralling up into the window ---------------
  s.add(dust(804, 46, [290, 650], [340, 220], 60, ["#ffe9a8", "#ffd166", "#fff6dc", "#ffb3a8"], { rMax: 3.1, sparkle: 0.22 }));
  s.add(dust(805, 18, [330, 240], [520, 80], 34, ["#ffe9a8", "#ffd166", "#fff6dc"], { rMax: 2.8, sparkle: 0.25 }));
  // fluttering books along the trail
  s.add(openBook(240, 566, 0.95, -28, "#fff3d6", "#ffe2b8", "#e2554a"));
  s.add(openBook(190, 474, 0.72, 20, "#fff3d6", "#ffe2b8", "#2f8a9a"));
  // loose pages
  for (const [px, py, pr, ps, pc] of [
    [300, 540, 24, 0.5, "#fff3d6"],
    [332, 472, -32, 0.44, "#ffe9c8"],
    [236, 418, 40, 0.4, "#fff3d6"],
    [372, 356, -18, 0.4, "#ffe9c8"],
    [258, 320, 15, 0.36, "#fff3d6"],
    [430, 330, 34, 0.38, "#ffd9c0"],
    [392, 250, -40, 0.3, "#fff3d6"],
    [452, 96, 28, 0.34, "#ffe9c8"],
    [545, 180, -20, 0.3, "#ffd9c0"],
    [160, 560, -30, 0.42, "#ffe9c8"],
  ] as const) {
    s.add(`<rect x="${-14}" y="${-18}" width="28" height="36" rx="2" fill="${pc}" transform="translate(${px} ${py}) rotate(${pr}) scale(${ps})"/>`);
  }
  const birdDefs: Array<[number, number, number, number, { body: string; wing: string; wing2: string; accent: string }, number?]> = [
    [262, 604, 0.5, -52, { body: "#ffd166", wing: "#fff3d6", wing2: "#e8a53a", accent: "#f2705b" }],
    [212, 522, 0.66, -44, { body: "#ffd166", wing: "#fff3d6", wing2: "#e0a64a", accent: "#2f9a9a" }],
    [318, 512, 0.56, -24, { body: "#f2705b", wing: "#ffe9d6", wing2: "#d9524a", accent: "#ffd166" }],
    [356, 430, 0.82, -40, { body: "#2f9aa8", wing: "#e6fbf6", wing2: "#1f7484", accent: "#ffd166" }],
    [268, 388, 0.72, -52, { body: "#b388ff", wing: "#f3e6ff", wing2: "#7b54c9", accent: "#ff8fb0" }],
    [326, 314, 0.92, -34, { body: "#ffd166", wing: "#fff6e0", wing2: "#e2a03a", accent: "#f2705b" }],
    [296, 228, 0.7, -46, { body: "#58b07a", wing: "#e8fbdc", wing2: "#2f8058", accent: "#ffd166" }],
    [428, 176, 0.6, -56, { body: "#f2705b", wing: "#ffe9d6", wing2: "#d9524a", accent: "#ffd166" }],
    [506, 108, 0.82, -32, { body: "#9a6cf0", wing: "#e8d8ff", wing2: "#6a44c0", accent: "#5fd0d8" }, 1],
    [560, 220, 0.46, -40, { body: "#f28ab2", wing: "#ffe6ef", wing2: "#c95d8a", accent: "#ffd166" }, 1],
    [468, 300, 0.42, -30, { body: "#2f9aa8", wing: "#e6fbf6", wing2: "#1f7484", accent: "#ffd166" }],
    [384, 118, 0.36, -50, { body: "#ffd166", wing: "#fff6e0", wing2: "#e2a03a", accent: "#f2705b" }],
  ];
  for (const [bx, by, bs, brot, bc, flip] of birdDefs) {
    s.add(bookBird(bx, by, bs, brot, bc, flip ?? 1));
  }
  s.add(sparkle(300, 448, 8, "#ffe9a8", 0.9), sparkle(356, 232, 7, "#fff6dc", 0.85), sparkle(258, 270, 6, "#ffd166", 0.8), sparkle(480, 170, 7, "#fff3cf", 0.85), sparkle(190, 380, 6, "#ffe9a8", 0.8), sparkle(430, 560, 6, "#ffe9a8", 0.8));
  s.vignette(0.45, "#0c0510");
}

/* ================================================================== */
/* 09 — Lighthouse Heart                                               */
/* ================================================================== */

export function card09(s: Scene): void {
  const sky = s.lin([
    [0, "#0f153a"],
    [0.3, "#262a62"],
    [0.55, "#4d3a78"],
    [0.74, "#8a5284"],
    [0.88, "#c4738a"],
    [1, "#e8a38a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(909, 52, [0, 0, 600, 420], ["#fff3cf", "#ffe9a8", "#d8c8ff"], { rMax: 1.9, sparkle: 0.16, sparkleR: 6 }));
  s.add(ellipse(430, 470, 260, 70, "#ff9a8a", 'opacity="0.22" filter="' + s.blur(26) + '"'));
  s.add(cloud(110, 150, 190, "#5a529a", 0.35), cloud(470, 110, 210, "#4a4688", 0.3), cloud(520, 470, 200, "#c48aa8", 0.3), cloud(90, 420, 170, "#7a5a98", 0.25));

  // sea
  const sea = s.lin([[0, "#3a3a7c"], [0.2, "#222a66"], [0.55, "#131c4a"], [1, "#081030"]]);
  s.add(`<rect x="0" y="560" width="600" height="240" fill="${sea}"/>`);
  s.add(waveBand(584, 5, 150, "#4a4c94", 0.5, 820, { opacity: 0.5 }));
  s.add(waveBand(620, 7, 170, "#2a3478", 1.8, 820, { opacity: 0.6 }));
  s.add(waveBand(664, 9, 190, "#1c2862", 0.3, 820, { opacity: 0.75 }));
  s.add(waveBand(712, 10, 210, "#131d50", 2.4, 820, { opacity: 0.88 }));
  s.add(waveBand(762, 12, 230, "#0b1238", 1.1, 820, { opacity: 0.95 }));

  // heart reflection in the sea
  s.add(`<g filter="${s.blur(2.5)}">`);
  for (const [cx, cy, rx, ry, o] of [
    [432, 604, 64, 5, 0.45],
    [452, 634, 46, 4.5, 0.4],
    [420, 668, 80, 6, 0.35],
    [470, 706, 50, 5, 0.3],
    [430, 752, 94, 6.5, 0.25],
  ] as const) {
    s.add(ellipse(cx, cy, rx, ry, s.linAt([[0, "#ffd6b0", o], [1, "#ff7b9a", o * 0.4]], cx - rx, 0, cx + rx, 0)));
  }
  s.add(`</g>`);

  // light beam + heart (behind cliff tower top)
  const beamG = s.linAt([[0, "#ffe0c0", 0.78], [0.5, "#ff9a9a", 0.42], [1, "#ff7b9a", 0.3]], 178, 298, 430, 322);
  s.add(`<g filter="${s.blur(10)}" opacity="0.75"><path d="M180 282 C262 226 328 198 408 224 L408 428 C328 438 260 340 180 314 Z" fill="${beamG}"/></g>`);
  s.add(`<path d="M180 288 C262 244 330 220 402 240 L402 406 C330 414 262 330 180 308 Z" fill="${beamG}"/>`);
  s.add(strokePath("M184 296 C262 262 330 240 386 250", "#ffe9d6", 3, 'opacity="0.55"'));
  s.add(strokePath("M184 300 C262 300 330 356 386 392", "#ffd0b0", 2.4, 'opacity="0.4"'));
  // the heart
  s.add(s.halo(422, 322, 190, "#ff8f9a", 0.55, 0.4));
  s.add(heart(422, 324, 132, "#ffb3c0", 'filter="' + s.blur(9) + '" opacity="0.75"'));
  const heartG = s.lin([[0, "#fff6e6"], [0.3, "#ffc2a8"], [0.68, "#ff6f8e"], [1, "#e03a68"]]);
  s.add(`<g filter="${s.glow(9, 2)}">${heart(422, 324, 108, heartG)}</g>`);
  s.add(heart(392, 286, 36, "#fff6ea", 'opacity="0.5"'));
  s.add(heart(404, 268, 13, "#ffffff", 'opacity="0.55"'));
  s.add(strokePath("M348 356 C368 388 420 400 464 380", "#ffd6c4", 4, 'opacity="0.45"'));
  // little drifting hearts
  s.add(
    `<g transform="rotate(14 556 246)" opacity="0.85">${heart(556, 246, 22, "#ffb3c0")}</g>`,
    `<g transform="rotate(22 584 318)" opacity="0.8">${heart(584, 318, 12, "#ff8fa3")}</g>`,
    `<g transform="rotate(-8 516 186)" opacity="0.85">${heart(516, 186, 10, "#ffd6c4")}</g>`,
  );
  s.add(sparkle(486, 300, 8, "#fff6dc", 0.95), sparkle(520, 390, 7, "#ffd6c4", 0.85), sparkle(344, 268, 6, "#fff6dc", 0.85), sparkle(560, 340, 6, "#fff", 0.8), sparkle(300, 402, 5, "#ffd6c4", 0.75));

  // guiding dust trail from heart to ship
  s.add(dust(911, 22, [470, 420], [496, 638], 26, ["#ffd6b0", "#ffe9a8", "#ff9f9a"], { rMax: 2.6, sparkle: 0.25 }));
  s.add(strokePath("M474 430 C510 500 520 560 498 628", "#ffd6c4", 2.4, 'dasharray="2 10" opacity="0.65"'));

  // SHIP on the right
  s.add(ellipse(486, 696, 82, 9, "#060c26", 'opacity="0.55"'));
  s.add(s.halo(486, 640, 90, "#ffb86b", 0.28, 0.4));
  s.add(
    `<g transform="translate(486 668)">` +
      `<path d="M-64 0 L64 0 L42 24 L-42 24 Z" fill="#131c44"/>` +
      `<path d="M-56 5 L56 5" stroke="#ff9f8a" stroke-width="3" opacity="0.75"/>` +
      `<rect x="-2.5" y="-122" width="5" height="122" fill="#131c44"/>` +
      `<path d="M4 -114 C46 -98 52 -56 8 -44 Z" fill="#ffe6c8"/>` +
      `<path d="M4 -40 C38 -32 40 -10 6 -6 Z" fill="#ffb8a8"/>` +
      `<path d="M-6 -106 L-50 -8 L-8 -16 Z" fill="#f6dcc4" opacity="0.88"/>` +
      `<path d="M3 -122 L30 -113 L3 -102 Z" fill="#ff7b8a"/>` +
      `<circle cx="-46" cy="-8" r="5" fill="#ffe08a"/>` +
      `</g>`,
  );
  s.add(strokePath("M462 676 Q486 670 510 676", "#e8f0ff", 2.6, 'opacity="0.4"'), strokePath("M452 686 Q486 680 520 686", "#e8f0ff", 2.4, 'opacity="0.3"'));

  // sea sparkle lines
  s.add(scatter(912, 20, [200, 590, 580, 780], ["#ffd6b0", "#9aa8ff", "#fff3cf"], 1, 2.4, 0.25, 0.75));

  // CLIFF (left)
  s.add(`<path d="M0 556 C58 536 140 540 198 568 C236 586 252 626 250 692 L254 800 L0 800 Z" fill="${s.linAt([[0, "#1b2450"], [0.5, "#101838"], [1, "#080d24"]], 0, 540, 60, 800)}"/>`);
  s.add(`<path d="M0 556 C58 536 140 540 198 568 C160 552 70 552 0 566 Z" fill="#2f6a6a" opacity="0.8"/>`);
  s.add(`<path d="M40 640 C90 620 150 618 210 640 C170 650 120 664 90 700 C70 678 56 656 40 640 Z" fill="#232e60" opacity="0.5"/>`);
  s.add(`<path d="M30 740 C90 712 170 720 230 760 L240 800 L20 800 Z" fill="#070c22" opacity="0.8"/>`);

  // LIGHTHOUSE
  const towerD = "M128 596 L200 596 L182 330 L148 330 Z";
  const towerG = s.linAt([[0, "#fff8ee"], [0.5, "#f2e2d6"], [1, "#b8a2b4"]], 128, 0, 200, 0);
  s.add(`<path d="${towerD}" fill="${towerG}"/>`);
  const twClip = s.clipRaw(`<path d="${towerD}"/>`);
  s.add(`<g clip-path="${twClip}">` +
    `<rect x="118" y="378" width="96" height="50" fill="#e8555a"/>` +
    `<rect x="118" y="480" width="96" height="50" fill="#e8555a"/>` +
    `<rect x="118" y="566" width="96" height="38" fill="#e8555a"/>` +
    `<path d="M118 600 L186 600 L168 330 L118 330 Z" fill="#4a3a74" opacity="0.2"/>` +
    `<path d="M138 372 L150 372 L142 428 L132 428 Z" fill="#ffffff" opacity="0.22"/>` +
    `</g>`);
  // door + windows
  s.add(`<path d="M152 596 L152 562 Q164 546 176 562 L176 596 Z" fill="#1c2a4e"/>`, `<circle cx="170" cy="578" r="2.6" fill="#ffd166"/>`, `<path d="M144 600 L184 600 L188 612 L140 612 Z" fill="#c9b4c4"/>`);
  s.add(s.halo(164, 436, 34, "#ffd166", 0.55, 0.4), `<rect x="156" y="424" width="16" height="24" rx="8" fill="#ffe08a"/>`, `<rect x="156" y="520" width="16" height="24" rx="8" fill="#ffd166" opacity="0.9"/>`);
  // gallery + lantern room
  s.add(
    `<rect x="138" y="326" width="54" height="10" rx="4" fill="#1b2748"/>`,
    `<path d="M140 306 L190 306 M140 306 L140 326 M152 306 L152 326 M165 306 L165 326 M178 306 L178 326 M190 306 L190 326" stroke="#1b2748" stroke-width="4" stroke-linecap="round"/>`,
    s.halo(165, 300, 78, "#ffe6a0", 0.8, 0.35),
    `<rect x="150" y="280" width="30" height="42" rx="3" fill="${s.lin([[0, "#fff6cf"], [1, "#ffb347"]])}" filter="${s.glow(5, 2)}"/>`,
    `<path d="M150 280 L150 322 M160 280 L160 322 M170 280 L170 322 M180 280 L180 322 M148 322 L182 322" stroke="#1b2748" stroke-width="3.4"/>`,
    `<path d="M142 280 Q165 240 188 280 Z" fill="#d94a5a"/>`,
    `<path d="M165 240 L165 228" stroke="#1b2748" stroke-width="4" stroke-linecap="round"/>`,
    `<circle cx="165" cy="244" r="5" fill="#ffd166"/>`,
  );
  // cliff grass & flowers
  s.add(grassTuft(44, 566, 26, "#2f6a6a"), grassTuft(96, 552, 22, "#2f6a6a"), grassTuft(222, 606, 28, "#2f6a6a"), grassTuft(238, 660, 22, "#1b4a52"));
  s.add(wildflower(42, 640, 34, 9, "#ff9fb0", "#ffd166", "#1f4a52", 6, -4), wildflower(78, 700, 26, 8, "#fff3cf", "#ffd166", "#1f4a52", 6, 3));

  // fog banks
  s.add(`<g filter="${s.blur(10)}">` + cloudBank(566, 10, 240, "#cdb4db", 0.4, 620, 0.3) + cloud(420, 596, 320, "#d8c4e8", 0.22) + cloud(110, 470, 200, "#cdb4db", 0.14) + `</g>`);
  s.add(cloud(352, 540, 180, "#e0c8ea", 0.22));

  // foreground rocks bottom-right
  s.add(`<path d="M420 800 C440 760 490 730 548 722 C580 716 600 704 606 694 L606 800 Z" fill="${s.linAt([[0, "#0d1434"], [1, "#060a1c"]], 420, 720, 560, 800)}"/>`);
  s.add(`<path d="M452 780 C478 752 516 738 556 734 C522 748 492 764 470 790 Z" fill="#232c5c" opacity="0.5"/>`);
  s.add(grassTuft(468, 768, 26, "#12203e"), grassTuft(540, 736, 24, "#12203e"), grassTuft(586, 716, 22, "#12203e"));
  // foreground dark wave
  s.add(waveBand(772, 10, 240, "#070d26", 1.2, 820, { opacity: 0.95 }));
  s.add(strokePath("M60 776 Q120 764 180 776", "#6a78c8", 2.6, 'opacity="0.5"'), strokePath("M250 786 Q320 774 384 786", "#6a78c8", 2.4, 'opacity="0.45"'));
  s.add(sparkle(286, 640, 7, "#ffd6b0", 0.85), sparkle(534, 600, 6, "#fff3cf", 0.8), sparkle(240, 520, 5, "#ffd6b0", 0.75), sparkle(96, 700, 6, "#ffe9a8", 0.6));
  s.vignette(0.42, "#06081c");
}

/* ================================================================== */
/* 10 — Elephant Balloon                                               */
/* ================================================================== */

export function card10(s: Scene): void {
  const sky = s.lin([
    [0, "#2f7fb8"],
    [0.28, "#66b6dc"],
    [0.5, "#a9dcea"],
    [0.66, "#f6e3c6"],
    [0.8, "#ffd3a8"],
    [1, "#ffc596"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun glow
  s.add(s.halo(486, 492, 250, "#fff0c0", 0.65, 0.35));
  s.add(`<circle cx="486" cy="492" r="58" fill="#fff6d6" filter="${s.glow(10, 2)}"/>`);
  // soft light rays
  s.add(lightShaft(s, [[486, 492], [300, 60], [170, 80]], "#fff3cf", 0.16, 16));
  s.add(lightShaft(s, [[486, 492], [430, 40], [560, 20]], "#fff3cf", 0.13, 16));
  // clouds
  s.add(cloud(118, 188, 200, s.lin([[0, "#fffaf0"], [1, "#ffe6d0"]]), 0.92));
  s.add(cloud(112, 172, 120, "#ffffff", 0.45));
  s.add(cloud(430, 262, 250, s.lin([[0, "#fffaf0"], [1, "#ffe0cc"]]), 0.88));
  s.add(cloud(420, 242, 150, "#ffffff", 0.4));
  s.add(cloud(540, 96, 150, "#fff8ee", 0.85));
  s.add(cloud(260, 428, 160, "#fff3e2", 0.55));
  s.add(cloud(46, 380, 130, "#fff3e2", 0.5));
  s.add(gull(122, 292, 0.9, "#ffffff", 0.85, 3), gull(170, 262, 0.65, "#ffffff", 0.8, 3), gull(486, 356, 0.7, "#ffffff", 0.8, 3));

  // distant hills
  s.add(ridge([[0, 566], [120, 538], [260, 560], [400, 532], [600, 556]], "#8fbca8", 820, { opacity: 0.85 }));
  s.add(ridge([[0, 606], [140, 570], [300, 596], [450, 564], [600, 600]], s.lin([[0, "#6aa882"], [1, "#4f8f72"]]), 820));
  // tiny far trees
  s.add([60, 210, 360, 520, 566].map((x, i) => roundTree(x, 598 + (i % 2) * 8, 16 + (i % 3) * 6, 14 + (i % 2) * 5, "#4a6a5a", "#3f7f6e", "#6fb08e")).join(""));
  // mid meadow
  s.add(ridge([[0, 664], [150, 630], [330, 652], [470, 618], [600, 645]], s.lin([[0, "#5fa06e"], [1, "#3f7d5c"]]), 820));
  // winding path
  s.add(`<path d="M328 810 C300 760 380 726 350 690 C330 668 356 654 372 642 L386 646 C368 664 356 676 372 698 C398 734 336 772 372 810 Z" fill="#f4d9a8" opacity="0.75"/>`);
  // near meadow
  s.add(ridge([[0, 720], [150, 688], [330, 706], [470, 676], [600, 700]], s.lin([[0, "#4a9162"], [1, "#2a6248"]]), 820));
  s.add(ridge([[0, 772], [140, 752], [320, 770], [470, 748], [600, 766]], s.lin([[0, "#2f6f52"], [1, "#1c4a3c"]]), 820));

  // wildflowers in the meadow
  {
    const rand = rng(1010);
    let fl = "";
    for (let i = 0; i < 34; i++) {
      const x = 20 + rand() * 560;
      const y = 640 + rand() * 120;
      const c = pick(rand, ["#ff8f7a", "#ffe08a", "#fff6e6", "#ffb3c8", "#c9b8ff"]);
      fl += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2.2 + rand() * 2.6)}" fill="${c}" opacity="${f(0.7 + rand() * 0.3)}"/>`;
    }
    s.add(fl);
  }
  // foreground flowers & grass
  s.add(
    grassTuft(50, 792, 46, "#1c4a3c"), grassTuft(120, 770, 34, "#1c4a3c"), grassTuft(560, 790, 44, "#1c4a3c"), grassTuft(492, 770, 30, "#1c4a3c"),
    wildflower(70, 792, 62, 15, "#ffd166", "#e8933a", "#2a6248", 8, -8, 10),
    wildflower(126, 786, 48, 12, "#ff9f8a", "#ffd166", "#2a6248", 7, 6, -8),
    wildflower(545, 796, 56, 16, "#fff6e6", "#ffd166", "#2a6248", 8, 6, 12),
    wildflower(494, 788, 42, 11, "#c9b8ff", "#ffe08a", "#2a6248", 7, -5, -6),
    wildflower(416, 772, 36, 10, "#ffb3c8", "#ffd166", "#2a6248", 6, 4),
  );

  // ELEPHANT BALLOON
  s.add(s.halo(398, 262, 220, "#dbe8ff", 0.42, 0.4));
  const elG = s.radAt([[0, "#dfeaff"], [0.45, "#a9c2f2"], [1, "#7592dc"]], 340, 210, 210);
  const elDark = s.linAt([[0, "#8ea9ea"], [1, "#6a86d0"]], 0, 180, 0, 360);
  const elephant =
    `<g transform="translate(398 262) rotate(-6)">` +
    // tail
    `<path d="M88 8 C110 12 122 28 112 44" fill="none" stroke="#7f9be0" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M108 42 C114 48 112 56 104 56 C98 54 98 46 104 44 Z" fill="#6884cc"/>` +
    // far legs
    `<rect x="-28" y="44" width="24" height="44" rx="12" fill="#7f9be0"/>` +
    `<rect x="52" y="38" width="24" height="42" rx="12" fill="#7f9be0"/>` +
    // body
    `<path d="M-80 8 C-86 -50 -42 -88 14 -86 C68 -84 98 -46 92 4 C88 42 54 58 10 56 C-36 54 -76 44 -80 8 Z" fill="${elG}"/>` +
    // near legs
    `<rect x="-54" y="40" width="26" height="48" rx="13" fill="${elDark}"/>` +
    `<rect x="26" y="42" width="26" height="46" rx="13" fill="${elDark}"/>` +
    `<ellipse cx="-41" cy="82" rx="9" ry="5" fill="#5a76c2" opacity="0.7"/><ellipse cx="39" cy="82" rx="9" ry="5" fill="#5a76c2" opacity="0.7"/>` +
    // blanket
    `<path d="M-24 -84 C10 -90 46 -80 64 -62 L56 -26 C36 -42 4 -44 -28 -38 Z" fill="#ff8f7a"/>` +
    `<path d="M-24 -84 C10 -90 46 -80 64 -62 L61 -48 C42 -62 10 -68 -26 -64 Z" fill="#ffb09a" opacity="0.7"/>` +
    `<path d="M-28 -38 C4 -44 36 -42 56 -26 L52 -18 C34 -30 6 -32 -24 -28 Z" fill="#ffd166"/>` +
    star5(16, -56, 11, "#fff3cf", 0.95, -90) +
    `<circle cx="-12" cy="-22" r="3" fill="#ffd166"/><circle cx="34" cy="-14" r="3" fill="#ffd166"/>` +
    // head
    `<ellipse cx="-62" cy="-20" rx="48" ry="45" fill="${s.radAt([[0, "#dbe8ff"], [0.6, "#a9c2f2"], [1, "#7f9be0"]], -74, -38, 70)}"/>` +
    // ear
    `<path d="M-44 -58 C-14 -76 16 -50 10 -16 C6 10 -18 26 -42 20 C-24 2 -22 -32 -44 -58 Z" fill="#809ce4"/>` +
    `<path d="M-36 -48 C-16 -60 2 -42 -2 -20 C-6 -4 -20 6 -32 6 C-20 -10 -20 -32 -36 -48 Z" fill="#a9c0f0" opacity="0.8"/>` +
    // trunk
    `<path d="M-100 -28 C-130 -30 -152 -8 -148 18 C-144 42 -120 54 -104 40 C-113 39 -124 33 -126 19 C-128 2 -113 -8 -94 -8 Z" fill="#9bb6ee"/>` +
    `<path d="M-102 -24 C-126 -24 -144 -8 -144 12" fill="none" stroke="#dfeaff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    // tusk, eye, cheek
    `<path d="M-90 10 C-92 20 -86 26 -78 22 C-84 20 -86 16 -86 10 Z" fill="#fff6e0"/>` +
    `<circle cx="-74" cy="-28" r="10" fill="#fff8ee"/><circle cx="-77" cy="-27" r="6.4" fill="#1c2450"/><circle cx="-79" cy="-29.5" r="2.2" fill="#fff"/>` +
    `<path d="M-88 -42 Q-76 -48 -64 -40" fill="none" stroke="#6a86d0" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="-84" cy="-8" r="9" fill="#ff9a9a" opacity="0.45"/>` +
    // balloon sheen & knot
    `<path d="M-44 -56 C-16 -76 30 -76 56 -56" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.4"/>` +
    `<ellipse cx="-86" cy="-46" rx="9" ry="6" fill="#ffffff" opacity="0.5" transform="rotate(-30 -86 -46)"/>` +
    `<path d="M2 54 L18 54 L10 70 Z" fill="#7592dc"/>` +
    `</g>`;
  s.add(elephant);
  // string with bows
  s.add(strokePath("M404 326 C424 420 336 462 272 552", "#fff8ec", 3, 'opacity="0.9"'));
  s.add(
    `<path d="M388 376 l-14 -8 l2 14 Z M388 376 l14 -6 l-4 14 Z" fill="#ff8f7a"/>`,
    `<path d="M350 444 l-14 -6 l3 13 Z M350 444 l14 -5 l-5 13 Z" fill="#ffd166"/>`,
    `<path d="M312 500 l-13 -5 l4 12 Z M312 500 l12 -7 l-3 13 Z" fill="#63d0c8"/>`,
  );

  // CHILD
  s.add(ellipse(258, 724, 48, 9, "#17402f", 'opacity="0.45"'));
  // legs
  s.add(
    `<rect x="244" y="676" width="16" height="40" rx="8" fill="#2a6a7a"/><rect x="238" y="706" width="30" height="17" rx="8" fill="#b8562e"/>`,
    `<rect x="268" y="676" width="16" height="40" rx="8" fill="#2a6a7a"/><rect x="264" y="706" width="30" height="17" rx="8" fill="#b8562e"/>`,
  );
  // scarf tails
  s.add(`<path d="M262 606 C242 594 222 598 204 610 C224 612 240 620 258 622 Z" fill="#f2705b"/>`, `<path d="M260 612 C244 614 230 622 220 634 C238 632 252 630 264 624 Z" fill="#ff9277"/>`);
  // coat
  s.add(
    `<path d="M238 610 C258 600 286 602 296 618 L304 686 C282 696 252 696 230 686 Z" fill="${s.lin([[0, "#ffe08a"], [1, "#f2a93b"]])}"/>`,
    `<path d="M266 606 L268 690" stroke="#d9952e" stroke-width="2.6" opacity="0.6"/>`,
    `<circle cx="274" cy="632" r="3.2" fill="#8a5a2a"/><circle cx="276" cy="656" r="3.2" fill="#8a5a2a"/><circle cx="277" cy="678" r="3.2" fill="#8a5a2a"/>`,
    `<path d="M236 668 L254 668 L254 684 L236 684 Z" fill="#e8a53a" opacity="0.7"/>`,
  );
  // arms: raised holding string, other waving
  s.add(
    `<path d="M286 624 Q290 590 278 560" fill="none" stroke="#f7b743" stroke-width="14" stroke-linecap="round"/>`,
    `<circle cx="276" cy="554" r="8.5" fill="#ffd9b8"/>`,
    `<path d="M240 628 Q224 610 216 588" fill="none" stroke="#ffe08a" stroke-width="14" stroke-linecap="round"/>`,
    `<circle cx="215" cy="582" r="8.5" fill="#ffd9b8"/>`,
  );
  // head
  s.add(
    `<circle cx="242" cy="550" r="13" fill="#3a2448"/><circle cx="294" cy="544" r="13" fill="#3a2448"/>`,
    `<circle cx="238" cy="546" r="4.2" fill="#ffd166"/><circle cx="290" cy="540" r="4.2" fill="#ffd166"/>`,
    `<circle cx="268" cy="572" r="27" fill="#ffd9b8"/>`,
    `<path d="M241 566 C240 544 262 534 284 540 C298 546 300 560 294 570 C282 558 262 556 244 568 Z" fill="#3a2448"/>`,
    `<circle cx="273" cy="570" r="2.8" fill="#2a1c3a"/><circle cx="288" cy="565" r="2.8" fill="#2a1c3a"/>`,
    `<path d="M276 580 Q284 586 291 578" fill="none" stroke="#9b4a3a" stroke-width="2.6" stroke-linecap="round"/>`,
    `<circle cx="270" cy="579" r="4.6" fill="#ff8f7a" opacity="0.55"/><circle cx="294" cy="574" r="4.2" fill="#ff8f7a" opacity="0.5"/>`,
    `<path d="M250 596 C264 604 284 604 296 596 L298 606 C284 612 264 612 248 606 Z" fill="#f2705b"/>`,
  );
  // butterflies & floating petals
  s.add(
    `<g transform="translate(438 640) rotate(-16)"><path d="M0 0 C-18 -22 -30 -8 -4 6 Z" fill="#fff3cf"/><path d="M0 0 C18 -22 30 -8 4 6 Z" fill="#ffd166"/><path d="M0 2 C-12 18 -24 10 -4 4 Z" fill="#ffe9a8"/><path d="M0 2 C12 18 24 10 4 4 Z" fill="#f2b84a"/><rect x="-1.4" y="-6" width="2.8" height="14" rx="1.4" fill="#6a4a2a"/></g>`,
    `<g transform="translate(130 512) rotate(18)"><path d="M0 0 C-14 -18 -24 -6 -3 5 Z" fill="#ffd6e0"/><path d="M0 0 C14 -18 24 -6 3 5 Z" fill="#ff9fb8"/><path d="M0 2 C-10 14 -20 8 -3 3 Z" fill="#ffe9f0"/><path d="M0 2 C10 14 20 8 3 3 Z" fill="#f28ab2"/><rect x="-1.2" y="-5" width="2.4" height="12" rx="1.2" fill="#6a4a2a"/></g>`,
  );
  s.add(sparkle(322, 186, 8, "#fff6dc", 0.9), sparkle(488, 400, 7, "#fff6dc", 0.85), sparkle(176, 470, 6, "#fff", 0.8), sparkle(420, 560, 6, "#fff6dc", 0.8), dot(308, 210, 3, "#fff", 0.8), dot(468, 196, 3.4, "#fff", 0.75));
  s.vignette(0.22, "#1a3a5a");
}

/* ================================================================== */
/* 11 — Midnight Train                                                 */
/* ================================================================== */

export function card11(s: Scene): void {
  const sky = s.lin([
    [0, "#05092a"],
    [0.3, "#111852"],
    [0.58, "#282b78"],
    [0.8, "#47398a"],
    [1, "#2a2466"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(1111, 92, [0, 0, 600, 560], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#ffd1dc"], { rMax: 2.1, sparkle: 0.16, sparkleR: 7 }));
  // nebula washes
  s.add(ellipse(190, 250, 210, 56, "#6a5cff", 'opacity="0.18" filter="' + s.blur(26) + '" transform="rotate(-20 190 250)"'));
  s.add(ellipse(430, 360, 200, 50, "#b05ad8", 'opacity="0.14" filter="' + s.blur(24) + '" transform="rotate(14 430 360)"'));
  // ringed planet
  s.add(s.halo(486, 122, 120, "#ffd9b0", 0.35, 0.4));
  s.add(`<ellipse cx="486" cy="122" rx="74" ry="17" fill="none" stroke="#ffd9b0" stroke-width="6" opacity="0.55" transform="rotate(-18 486 122)"/>`);
  s.add(`<circle cx="486" cy="122" r="46" fill="${s.radAt([[0, "#fff3d6"], [0.55, "#ffd0a0"], [1, "#d98a8a"]], 472, 108, 70)}"/>`);
  s.add(`<path d="M446 132 C470 148 512 144 530 124" fill="none" stroke="#e8a08a" stroke-width="5" opacity="0.5"/>`);
  s.add(`<ellipse cx="486" cy="122" rx="74" ry="17" fill="none" stroke="#ffe9c8" stroke-width="4" opacity="0.85" transform="rotate(-18 486 122)" stroke-dasharray="120 60 200 40"/>`);
  s.add(`<path d="M418 146 C444 140 462 132 476 122" fill="none" stroke="#ffe9c8" stroke-width="4" stroke-linecap="round" transform="rotate(-18 486 122)" opacity="0.0"/>`);
  // crescent moon
  s.add(s.halo(96, 106, 90, "#ffe6a0", 0.35, 0.4));
  s.add(crescent(96, 106, 36, s.lin([[0, "#fff7dc"], [1, "#f4c66c"]]), -28));
  // shooting star
  const ss = s.linAt([[0, "#fff3cf", 0], [1, "#fff3cf", 0.9]], 214, 34, 156, 78);
  s.add(`<path d="M214 34 L156 78" stroke="${ss}" stroke-width="2.4" stroke-linecap="round"/>`, sparkle(153, 80, 6, "#fff6dc", 0.9, 20));

  // floating islands -------------------------------------------------
  const rockA = s.linAt([[0, "#3c4288"], [0.55, "#1c2056"], [1, "#0c0e30"]], 0, 510, 0, 720);
  const rockB = s.linAt([[0, "#383e82"], [0.55, "#1a1e52"], [1, "#0b0d2e"]], 0, 470, 0, 690);
  const grassA = s.lin([[0, "#4aa892"], [1, "#1f5c6c"]]);
  const grassB = s.lin([[0, "#52b09a"], [1, "#225f6e"]]);

  // waterfall left
  s.add(strokePath("M100 680 C106 720 96 756 106 800", "#8fe6f2", 7, 'opacity="0.55"'), strokePath("M100 684 C105 720 97 752 104 786", "#ffffff", 2.4, 'opacity="0.6"'));
  s.add(dust(1112, 12, [96, 790], [110, 800], 26, ["#8fe6f2", "#ffffff"], { rMax: 2.6, sparkle: 0.3 }));

  // LEFT ISLAND
  s.add(`<path d="M20 526 C50 514 100 532 220 526 C206 566 192 594 172 622 C150 650 126 672 100 694 C84 668 62 638 46 602 C34 578 26 552 20 526 Z" fill="${rockA}"/>`);
  s.add(`<path d="M60 542 C80 590 94 632 98 688 C86 642 68 592 46 560 Z" fill="#6a72c2" opacity="0.32"/>`);
  s.add(`<path d="M150 542 C146 582 130 622 104 684 C132 642 160 602 178 552 Z" fill="#0d1038" opacity="0.5"/>`);
  s.add(`<path d="M18 524 C42 502 92 498 130 504 C166 498 198 508 222 524 C170 540 66 540 18 524 Z" fill="${grassA}"/>`);
  s.add(strokePath("M28 523 C72 506 166 506 214 522", "#8fe8d0", 4, 'opacity="0.7"'));
  // left island props
  s.add(roundTree(66, 518, 22, 17, "#2a3a68", "#2f8a7e", "#7fd0b4"));
  s.add(pine(104, 520, 36, "#17425a", 1, "#9fe0d8"));
  s.add(`<g transform="translate(148 520)"><rect x="-15" y="-24" width="30" height="24" fill="#ffe6c4"/><path d="M-20 -24 L0 -42 L20 -24 Z" fill="#e2554a"/><rect x="-9" y="-16" width="8" height="10" fill="#ffcf6b"/><rect x="3" y="-16" width="8" height="10" fill="#ffcf6b" opacity="0.85"/><rect x="-3" y="-9" width="6" height="9" fill="#8a4a3a"/></g>`);
  s.add(`<g transform="translate(190 524)"><rect x="-11" y="-18" width="22" height="18" fill="#f4d9b0"/><path d="M-15 -18 L0 -32 L15 -18 Z" fill="#2f7a8a"/><rect x="-5" y="-12" width="6" height="8" fill="#ffcf6b"/></g>`);
  s.add(pine(38, 524, 30, "#17425a", 1, "#9fe0d8"));
  // dangling floating rocks under left island
  s.add(`<path d="M52 706 L82 696 L96 716 L74 730 Z" fill="#242a66"/><path d="M140 700 L160 692 L166 710 L150 718 Z" fill="#1f245c"/>`);

  // RIGHT ISLAND
  s.add(strokePath("M470 668 C474 708 464 742 474 792", "#8fe6f2", 6, 'opacity="0.5"'));
  s.add(`<path d="M390 476 C420 464 480 480 600 472 C594 520 576 560 550 596 C524 630 496 652 470 676 C450 644 430 608 412 568 C402 540 394 508 390 476 Z" fill="${rockB}"/>`);
  s.add(`<path d="M424 494 C444 544 460 590 470 668 C456 610 438 560 410 518 Z" fill="#6a72c2" opacity="0.3"/>`);
  s.add(`<path d="M540 492 C530 540 508 590 478 662 C510 618 552 566 576 500 Z" fill="#0c0f36" opacity="0.5"/>`);
  s.add(`<path d="M386 474 C420 454 524 452 600 468 C566 488 440 492 386 474 Z" fill="${grassB}"/>`);
  s.add(strokePath("M396 474 C440 458 530 458 592 468", "#9fe8d8", 4, 'opacity="0.7"'));
  // right island props: little observatory tower, house, trees
  s.add(s.halo(522, 420, 60, "#ffd166", 0.35, 0.4));
  s.add(`<g transform="translate(522 466)"><path d="M-15 0 L15 0 L11 -52 L-11 -52 Z" fill="#f6e6d2"/><rect x="-15" y="-34" width="30" height="11" fill="#e2554a"/><rect x="-15" y="-14" width="30" height="11" fill="#e2554a"/><ellipse cx="0" cy="-58" rx="17" ry="9" fill="#1c2a52"/><rect x="-10" y="-70" width="20" height="14" rx="3" fill="#ffe08a" filter="${s.glow(4, 2)}"/><path d="M-13 -70 Q0 -88 13 -70 Z" fill="#d94a5a"/><rect x="-3" y="-3" width="7" height="10" rx="3" fill="#2a2a66"/></g>`);
  s.add(`<g transform="translate(452 466)"><rect x="-16" y="-22" width="32" height="22" fill="#ffe6c4"/><path d="M-21 -22 L0 -40 L21 -22 Z" fill="#3a9aa0"/><rect x="-10" y="-15" width="9" height="10" fill="#ffcf6b"/><rect x="3" y="-15" width="9" height="10" fill="#ffcf6b" opacity="0.85"/></g>`);
  s.add(roundTree(584, 462, 26, 19, "#26345f", "#2f8a7e", "#7fd0b4"));
  s.add(pine(422, 470, 34, "#17425a", 1, "#9fe0d8"), pine(556, 462, 30, "#17425a", 1, "#9fe0d8"));
  s.add(`<path d="M510 690 L536 680 L546 700 L524 712 Z" fill="#22275e"/><path d="M420 664 L438 656 L444 672 L428 680 Z" fill="#1e2358"/>`);

  // BRIDGE -----------------------------------------------------------
  s.add(`<path d="M186 522 Q300 420 422 490" fill="none" stroke="#151a48" stroke-width="20" stroke-linecap="round"/>`);
  s.add(`<path d="M186 516 Q300 414 422 484" fill="none" stroke="#3a448c" stroke-width="4" opacity="0.9"/>`);
  // trusses under the deck
  s.add(
    `<g fill="none" stroke="#2e3678" stroke-linecap="round">` +
      `<path d="M198 522 Q232 566 270 476" stroke-width="7"/>` +
      `<path d="M270 476 Q312 554 352 472" stroke-width="7"/>` +
      `<path d="M352 472 Q392 524 412 488" stroke-width="7"/>` +
      `<path d="M232 548 L232 494 M312 538 L312 460 M388 516 L388 480" stroke-width="4" opacity="0.8"/>` +
      `</g>`,
  );
  s.add(`<g fill="none" stroke="#e2554a" stroke-width="3" stroke-linecap="round">` +
    `<path d="M204 526 Q240 556 268 502" stroke-dasharray="2 9"/><path d="M276 486 Q314 538 348 494" stroke-dasharray="2 9"/><path d="M356 478 Q388 512 408 492" stroke-dasharray="2 9"/>` +
    `</g>`);
  // railing
  {
    let rail = `<path d="M184 506 Q300 404 424 474" fill="none" stroke="#8a94e0" stroke-width="2.6" opacity="0.75"/>`;
    for (const t of [0.06, 0.17, 0.28, 0.39, 0.5, 0.61, 0.72, 0.83, 0.94]) {
      const px = (1 - t) * (1 - t) * 190 + 2 * (1 - t) * t * 300 + t * t * 418;
      const py = (1 - t) * (1 - t) * 518 + 2 * (1 - t) * t * 424 + t * t * 486;
      rail += `<line x1="${f(px)}" y1="${f(py - 2)}" x2="${f(px)}" y2="${f(py - 18)}" stroke="#8a94e0" stroke-width="2.4" opacity="0.7"/>`;
    }
    s.add(rail);
  }

  // TRAIN ------------------------------------------------------------
  s.add(s.halo(214, 420, 80, "#ffe08a", 0.4, 0.35));
  const train =
    `<g transform="translate(292 486) rotate(-7) scale(0.86)">` +
    // smoke puffs
    `<g opacity="0.85">` +
      `<circle cx="-86" cy="-92" r="10" fill="#cfd6ff" opacity="0.7"/>` +
      `<circle cx="-104" cy="-110" r="14" fill="#bcc6ff" opacity="0.62"/>` +
      `<circle cx="-130" cy="-124" r="19" fill="#aab6f6" opacity="0.52"/>` +
      `<circle cx="-160" cy="-130" r="24" fill="#98a6ee" opacity="0.38"/>` +
    `</g>` +
    // carriages
    `<rect x="56" y="-46" width="50" height="36" rx="8" fill="${s.lin([[0, "#c25a7c"], [1, "#7e2c54"]])}"/>` +
    `<rect x="53" y="-50" width="56" height="8" rx="4" fill="#161b44"/>` +
    `<rect x="64" y="-38" width="9" height="13" rx="2" fill="#ffe08a"/><rect x="76" y="-38" width="9" height="13" rx="2" fill="#ffe08a"/><rect x="88" y="-38" width="9" height="13" rx="2" fill="#ffe08a"/>` +
    `<circle cx="68" cy="-7" r="8" fill="#0e1436" stroke="#ffd166" stroke-width="2.2"/><circle cx="94" cy="-7" r="8" fill="#0e1436" stroke="#ffd166" stroke-width="2.2"/>` +
    `<rect x="4" y="-46" width="50" height="36" rx="8" fill="${s.lin([[0, "#3fa3a8"], [1, "#1f6478"]])}"/>` +
    `<rect x="1" y="-50" width="56" height="8" rx="4" fill="#161b44"/>` +
    `<rect x="12" y="-38" width="9" height="13" rx="2" fill="#ffe08a"/><rect x="24" y="-38" width="9" height="13" rx="2" fill="#ffe08a"/><rect x="36" y="-38" width="9" height="13" rx="2" fill="#ffe08a"/>` +
    `<circle cx="16" cy="-7" r="8" fill="#0e1436" stroke="#ffd166" stroke-width="2.2"/><circle cx="42" cy="-7" r="8" fill="#0e1436" stroke="#ffd166" stroke-width="2.2"/>` +
    `<rect x="-3" y="-16" width="8" height="4" fill="#ffd166"/>` +
    // locomotive
    `<rect x="-76" y="-44" width="48" height="27" rx="13" fill="${s.lin([[0, "#3f8aa8"], [1, "#1c4668"]])}"/>` +
    `<rect x="-62" y="-46" width="7" height="31" fill="#ffd166"/><rect x="-50" y="-46" width="5" height="31" fill="#ffd166" opacity="0.8"/>` +
    `<rect x="-32" y="-68" width="28" height="50" rx="6" fill="${s.lin([[0, "#f26b5a"], [1, "#b23a4a"]])}"/>` +
    `<rect x="-36" y="-73" width="36" height="8" rx="4" fill="#161b44"/>` +
    `<rect x="-25" y="-60" width="14" height="14" rx="2.5" fill="#ffe08a"/>` +
    `<rect x="-75" y="-68" width="12" height="24" rx="3" fill="#161b44"/>` +
    `<rect x="-80" y="-73" width="22" height="7" rx="3.5" fill="#ffd166"/>` +
    `<ellipse cx="-50" cy="-46" rx="8" ry="6" fill="#ffd166"/>` +
    `<path d="M-78 -8 L-96 2 L-76 2 Z" fill="#ffd166"/>` +
    `<circle cx="-80" cy="-34" r="6.5" fill="#fff6cf" filter="${s.glow(5, 2)}"/>` +
    `<circle cx="-66" cy="-12" r="12" fill="#0e1436" stroke="#ffd166" stroke-width="2.6"/><circle cx="-38" cy="-12" r="12" fill="#0e1436" stroke="#ffd166" stroke-width="2.6"/><circle cx="-66" cy="-12" r="3" fill="#ffd166"/><circle cx="-38" cy="-12" r="3" fill="#ffd166"/>` +
    `<rect x="-20" y="-14" width="12" height="4" rx="2" fill="#ffd166"/><rect x="54" y="-14" width="10" height="4" rx="2" fill="#ffd166"/>` +
    `<circle cx="103" cy="-22" r="4.5" fill="#ff7b6b" filter="${s.glow(4, 1)}"/>` +
    `</g>`;
  s.add(train);
  // headlight beam
  s.add(`<path d="M186 432 L96 470 L110 512 L196 462 Z" fill="${s.linAt([[0, "#ffe9a8", 0.5], [1, "#ffe9a8", 0]], 190, 440, 96, 490)}" filter="${s.blur(5)}"/>`);

  // drifting clouds below
  s.add(`<g filter="${s.blur(6)}" opacity="0.55">${cloudBank(744, 14, 230, "#3a3f8c", 0.6, 820, 0.8)}</g>`);
  s.add(cloudBank(772, 12, 190, "#272b70", 1.9, 820, 0.9));
  s.add(cloud(88, 792, 250, "#1e2264", 0.92), cloud(524, 792, 260, "#1a1e5a", 0.92));
  s.add(cloud(420, 720, 150, "#444a9a", 0.3));
  s.add(dust(1113, 30, [40, 700], [560, 690], 70, ["#fff3cf", "#ffe9a8", "#bcd4ff"], { rMax: 2.6, sparkle: 0.25 }));
  s.add(sparkle(170, 418, 7, "#fff6dc", 0.9), sparkle(300, 404, 6, "#ffe9a8", 0.85), sparkle(430, 430, 6, "#fff", 0.8), sparkle(250, 250, 7, "#ffe9a8", 0.8), sparkle(560, 300, 6, "#bcd4ff", 0.75));
  s.vignette(0.42, "#04061e");
}

/* ================================================================== */
/* 12 — The Rose Key                                                   */
/* ================================================================== */

export function card12(s: Scene): void {
  const bg = s.lin([
    [0, "#061a20"],
    [0.4, "#0f3036"],
    [0.75, "#164046"],
    [1, "#0a2228"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // faint wall stones
  {
    const rand = rng(1201);
    let stones = "";
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 4; c++) {
        const w = 120 + rand() * 40;
        const x = c * 150 + (r % 2) * 70 - 70;
        const y = 30 + r * 122;
        stones += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="98" rx="16" fill="#ffffff" opacity="${f(0.02 + rand() * 0.025)}"/>`;
      }
    }
    s.add(stones);
  }
  s.add(s.halo(340, 430, 340, "#ffcf6b", 0.2, 0.45));
  // floor
  s.add(`<rect x="0" y="742" width="600" height="58" fill="${s.lin([[0, "#0b2228"], [1, "#041014"]])}"/>`);
  s.add(`<path d="M0 742 L600 742" stroke="#2a6a62" stroke-width="3" opacity="0.6"/>`);
  // light spilling from the keyhole onto the floor
  s.add(`<path d="M388 512 L120 800 L596 800 L424 512 Z" fill="${s.linAt([[0, "#ffd166", 0.32], [1, "#ffd166", 0]], 405, 515, 330, 790)}"/>`);

  // DOOR
  const doorD = "M276 256 A128 128 0 0 1 532 256 L532 746 L276 746 Z";
  s.add(`<path d="${doorD}" fill="none" stroke="#1a4448" stroke-width="36"/>`);
  s.add(`<path d="${doorD}" fill="none" stroke="#0e2a30" stroke-width="6"/>`);
  s.add(`<path d="${doorD}" fill="${s.linAt([[0, "#1c4e56"], [0.5, "#123a42"], [1, "#0a262e"]], 280, 120, 540, 750)}"/>`);
  const doorClip = s.clipRaw(`<path d="${doorD}"/>`);
  {
    let planks = "";
    for (let x = 298; x <= 520; x += 26) {
      planks += `<line x1="${x}" y1="120" x2="${x}" y2="750" stroke="#08202a" stroke-width="3" opacity="0.55"/><line x1="${x + 2.5}" y1="120" x2="${x + 2.5}" y2="750" stroke="#3a7a80" stroke-width="1.4" opacity="0.3"/>`;
    }
    s.add(`<g clip-path="${doorClip}">${planks}</g>`);
  }
  s.add(`<path d="M316 262 A88 88 0 0 1 492 262 L492 392 L316 392 Z" fill="#0d3038" stroke="#2f6a6e" stroke-width="4"/>`);
  s.add(`<path d="M326 268 A78 78 0 0 1 482 268 L482 382 L326 382 Z" fill="none" stroke="#1f5058" stroke-width="2.5" opacity="0.8"/>`);
  s.add(`<rect x="316" y="566" width="84" height="150" rx="8" fill="#0d3038" stroke="#2f6a6e" stroke-width="4"/>`, `<rect x="408" y="566" width="84" height="150" rx="8" fill="#0d3038" stroke="#2f6a6e" stroke-width="4"/>`);
  s.add(star5(404, 302, 30, "#2f6a6e", 0.65, -90), star5(404, 302, 17, "#1f5058", 0.85, -90));
  {
    let studs = "";
    for (let y = 420; y <= 730; y += 44) {
      studs += `<circle cx="292" cy="${y}" r="4.5" fill="#e0b05a" opacity="0.8"/><circle cx="516" cy="${y}" r="4.5" fill="#e0b05a" opacity="0.8"/>`;
    }
    s.add(studs);
  }
  // keyhole glow & escutcheon
  s.add(s.halo(404, 486, 140, "#ffd166", 0.55, 0.35));
  s.add(`<g filter="${s.blur(6)}" opacity="0.5"><path d="M404 486 L236 548 L252 602 Z" fill="#ffe08a"/><path d="M404 486 L532 590 L580 552 Z" fill="#ffe08a"/><path d="M404 486 L340 710 L440 720 Z" fill="#ffe08a"/></g>`);
  const gold = s.linAt([[0, "#fff3c4"], [0.35, "#ffd166"], [0.75, "#d99a2b"], [1, "#b8761e"]], 370, 440, 440, 540);
  s.add(`<g filter="${s.glow(5, 1)}"><circle cx="404" cy="452" r="20" fill="${gold}"/><circle cx="404" cy="520" r="20" fill="${gold}"/><circle cx="370" cy="486" r="20" fill="${gold}"/><circle cx="438" cy="486" r="20" fill="${gold}"/><circle cx="404" cy="486" r="36" fill="${gold}"/></g>`);
  s.add(`<circle cx="404" cy="486" r="27" fill="none" stroke="#b8761e" stroke-width="3" opacity="0.7"/>`);
  s.add(`<circle cx="404" cy="478" r="12" fill="#051418"/><path d="M395 484 L413 484 L419 512 L389 512 Z" fill="#051418"/>`);
  s.add(`<circle cx="404" cy="479" r="7" fill="${s.radAt([[0, "#fff6cf", 1], [1, "#ffb347", 0.2]], 404, 479, 8)}"/>`);
  s.add(`<circle cx="464" cy="490" r="14" fill="none" stroke="${gold}" stroke-width="6.5"/><circle cx="464" cy="470" r="8" fill="${gold}"/>`);
  // keystone
  s.add(`<path d="M404 68 L440 102 L404 144 L368 102 Z" fill="#1c4e52" stroke="#3a8a82" stroke-width="4"/>`, star5(404, 104, 16, "#ffd166", 0.95, -90));

  // ivy along the arch
  {
    let ivyG = "";
    for (const [a, sz, col, off] of [
      [196, 26, "#1f6a52", 0],
      [214, 22, "#2f8a62", 4],
      [236, 26, "#1b5a4a", -3],
      [262, 20, "#35a070", 5],
      [292, 24, "#1f6a52", 0],
      [322, 22, "#2f8a62", -4],
      [344, 26, "#1b5a4a", 3],
    ] as const) {
      const rad = (a * Math.PI) / 180;
      const x = 404 + (152 + off) * Math.cos(rad);
      const y = 256 + (152 + off) * Math.sin(rad);
      ivyG += leaf(x, y, sz, a + 130 + off * 6, col, "#8fe0b0");
    }
    s.add(ivyG);
  }

  // back vines
  s.add(strokePath("M40 790 C70 700 100 620 128 540 C150 480 180 430 230 380", "#1c5238", 7));
  // KEY
  const keyGold = s.linAt([[0, "#fff6cf"], [0.3, "#ffd166"], [0.65, "#e0a23a"], [1, "#a8681c"]], 0, -44, 0, 64);
  const key = `<g transform="translate(290 400) rotate(32)"><g filter="${s.glow(7, 1)}">` +
    `<circle cx="-148" cy="0" r="40" fill="none" stroke="${keyGold}" stroke-width="14"/>` +
    `<circle cx="-148" cy="0" r="40" fill="none" stroke="#fff3c4" stroke-width="3.4" opacity="0.55"/>` +
    `<circle cx="-148" cy="-48" r="15" fill="none" stroke="${keyGold}" stroke-width="9"/>` +
    `<circle cx="-196" cy="-10" r="12" fill="none" stroke="${keyGold}" stroke-width="8"/>` +
    `<circle cx="-100" cy="14" r="12" fill="none" stroke="${keyGold}" stroke-width="8"/>` +
    `<rect x="-112" y="-8" width="276" height="16" rx="8" fill="${keyGold}"/>` +
    `<rect x="-104" y="-3.5" width="246" height="3.6" rx="1.8" fill="#fff6d6" opacity="0.6"/>` +
    `<rect x="-110" y="-15" width="12" height="30" rx="5" fill="${keyGold}"/>` +
    `<rect x="-94" y="-12" width="8" height="24" rx="4" fill="${keyGold}"/>` +
    `<rect x="92" y="-15" width="14" height="30" rx="5" fill="${keyGold}"/>` +
    `<rect x="110" y="-12" width="8" height="24" rx="4" fill="${keyGold}"/>` +
    `<path d="M122 6 L122 66 L140 66 L140 48 L133 48 L133 38 L148 38 L148 60 L166 60 L166 6 Z" fill="${keyGold}"/>` +
    `<path d="M126 12 L160 12" stroke="#fff6d6" stroke-width="3" opacity="0.5"/>` +
    star5(-148, 0, 13, keyGold, 1, -90) +
    `</g></g>`;
  s.add(key);

  // crimson ribbon tied at the bow of the key
  s.add(
    `<path d="M214 454 C190 432 172 442 180 460 C188 472 204 464 214 458 Z" fill="#c9184a"/>`,
    `<path d="M214 456 C234 438 256 444 250 462 C244 474 226 466 214 460 Z" fill="#e5385a"/>`,
    `<path d="M212 458 C198 484 184 506 162 522 C186 518 204 504 220 480 Z" fill="#b0143f"/>`,
    `<path d="M216 460 C226 490 240 512 262 528 C246 512 238 488 228 464 Z" fill="#d62a52"/>`,
    `<circle cx="214" cy="457" r="7" fill="#ff7b8f"/>`,
  );

  // front vines
  s.add(
    strokePath("M70 770 C120 680 160 590 205 505 C245 430 280 340 350 300 C420 262 500 300 548 370 C566 396 574 430 574 470", "#236244", 8),
    strokePath("M200 792 C230 720 290 660 360 640 C430 622 500 650 560 700 C578 714 592 730 604 752", "#1f5a3e", 8),
    strokePath("M250 602 C280 562 310 522 350 502 C390 482 430 482 470 502", "#2a6f4c", 5),
  );
  // leaves
  for (const [lx, ly, len, ang, col] of [
    [96, 664, 34, -140, "#2f8a5a"],
    [118, 610, 30, -30, "#1f6a4a"],
    [142, 548, 32, -150, "#35a070"],
    [176, 470, 30, -20, "#2f8a5a"],
    [214, 404, 28, -130, "#1b5a44"],
    [262, 336, 30, -40, "#3aa676"],
    [318, 286, 28, -120, "#2f8a5a"],
    [392, 278, 28, -30, "#1f6a4a"],
    [462, 304, 30, -140, "#35a070"],
    [520, 356, 28, -40, "#2f8a5a"],
    [552, 420, 26, -130, "#1b5a44"],
    [562, 474, 24, -30, "#2f8a5e"],
    [250, 752, 32, -150, "#2f8a5a"],
    [302, 690, 28, -30, "#1f6a4a"],
    [350, 660, 30, 160, "#35a070"],
    [432, 634, 28, -20, "#2f8a5a"],
    [500, 656, 30, 24, "#1b5a44"],
    [548, 692, 28, 60, "#2f8a5a"],
    [300, 554, 26, -140, "#35a070"],
    [412, 474, 26, -30, "#1f6a4a"],
    [456, 506, 24, 40, "#2f8a5a"],
  ] as const) {
    s.add(leaf(lx, ly, len, ang, col, "#a8e8c0"));
  }
  // roses
  const roseDefs: Array<[number, number, number, number, [string, string, string]]> = [
    [124, 610, 34, 10, ["#a81238", "#e0305a", "#ff7b8f"]],
    [212, 470, 40, -12, ["#b0143f", "#e5385a", "#ff8fa3"]],
    [300, 585, 46, 18, ["#a81238", "#e0305a", "#ff7b8f"]],
    [402, 640, 36, -6, ["#b0143f", "#e5385a", "#ff9aae"]],
    [478, 592, 50, 12, ["#a81238", "#e0305a", "#ff7b8f"]],
    [538, 430, 42, -14, ["#b0143f", "#e5385a", "#ff8fa3"]],
    [368, 322, 30, 8, ["#a81238", "#e0305a", "#ff9aae"]],
    [168, 704, 30, 22, ["#b0143f", "#e5385a", "#ff8fa3"]],
    [574, 560, 26, -8, ["#a81238", "#e0305a", "#ff7b8f"]],
    [88, 510, 24, 6, ["#b0143f", "#e5385a", "#ff9aae"]],
  ];
  for (const [rx, ry, rr, rrot, cols] of roseDefs) {
    s.add(s.halo(rx, ry, rr * 1.7, "#ff5f7a", 0.18, 0.45));
    s.add(rr >= 42 ? rose(rx, ry, rr, rrot, cols[0], cols[1], cols[2]) : roseSmall(rx, ry, rr, rrot, cols[0], cols[1], cols[2]));
  }
  // little buds
  s.add(roseSmall(238, 388, 16, 20, "#a81238", "#e0305a", "#ff7b8f"), roseSmall(452, 350, 16, -10, "#b0143f", "#e5385a", "#ff8fa3"), roseSmall(522, 692, 18, 12, "#a81238", "#e0305a", "#ff7b8f"));

  // foreground foliage & fallen petals
  s.add(foliageCluster(30, 790, 80, ["#0b2c2c", "#0f3a36", "#092424"], 121, 10), foliageCluster(572, 792, 82, ["#0b2c2c", "#0f3a36", "#092424"], 122, 10));
  s.add(
    leaf(20, 800, 110, -62, "#0c3432", "#2f7a6a"), leaf(586, 804, 118, -118, "#0c3432", "#2f7a6a"),
    `<ellipse cx="248" cy="778" rx="9" ry="5" fill="#e0305a" opacity="0.85" transform="rotate(-24 248 778)"/>`,
    `<ellipse cx="470" cy="782" rx="8" ry="4.6" fill="#c9184a" opacity="0.8" transform="rotate(18 470 782)"/>`,
    `<ellipse cx="382" cy="768" rx="7" ry="4" fill="#ff7b8f" opacity="0.8" transform="rotate(-10 382 768)"/>`,
  );
  s.add(sparkle(232, 344, 9, "#fff3c4", 0.95), sparkle(360, 430, 8, "#ffe08a", 0.9), sparkle(452, 388, 7, "#fff6dc", 0.9), sparkle(190, 560, 6, "#ffe08a", 0.85), sparkle(300, 470, 6, "#fff6dc", 0.85), sparkle(540, 500, 7, "#ffe08a", 0.8));
  s.add(dust(1212, 24, [210, 380], [470, 470], 46, ["#ffe08a", "#fff6dc", "#ffd166"], { rMax: 2.8, sparkle: 0.28 }));
  s.vignette(0.46, "#03100f");
}

/* ================================================================== */
/* 13 — Cat & Comet                                                    */
/* ================================================================== */

export function card13(s: Scene): void {
  const sky = s.lin([
    [0, "#070a2c"],
    [0.26, "#15174e"],
    [0.5, "#30236a"],
    [0.7, "#593676"],
    [0.85, "#964a74"],
    [1, "#cf6f6c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(1313, 92, [0, 0, 600, 600], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#ffd1dc"], { rMax: 2.1, sparkle: 0.18, sparkleR: 7 }));
  s.add(ellipse(150, 320, 230, 60, "#5a4ae0", 'opacity="0.2" filter="' + s.blur(26) + '" transform="rotate(-24 150 320)"'));
  s.add(ellipse(470, 440, 200, 50, "#b04a9a", 'opacity="0.16" filter="' + s.blur(24) + '" transform="rotate(-18 470 440)"'));
  // crescent moon
  s.add(s.halo(96, 100, 100, "#ffe6a0", 0.3, 0.4));
  s.add(crescent(96, 100, 34, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));

  // COMET -------------------------------------------------------------
  const tail1 = s.linAt([[0, "#fff6dc", 0.78], [0.35, "#ffb8a8", 0.45], [1, "#8f7cff", 0]], 308, 276, 600, 34);
  const tail2 = s.linAt([[0, "#fff3c4", 0.92], [0.42, "#ffb36b", 0.7], [1, "#ff6b8a", 0]], 310, 275, 590, 84);
  const tail3 = s.linAt([[0, "#ffffff", 0.95], [0.5, "#ffe9a8", 0.7], [1, "#ff9ab0", 0]], 314, 274, 540, 140);
  s.add(`<g filter="${s.blur(6)}"><path d="M300 262 C370 176 470 74 630 8 C552 96 462 190 334 290 Z" fill="${tail1}"/></g>`);
  s.add(`<g filter="${s.blur(2.5)}"><path d="M306 266 C378 196 470 122 612 72 C528 148 438 224 328 292 Z" fill="${tail2}"/></g>`);
  s.add(`<g filter="${s.blur(1.2)}"><path d="M312 272 C372 222 448 168 554 124 C478 186 396 242 324 286 Z" fill="${tail3}"/></g>`);
  s.add(
    strokePath("M318 262 C392 190 478 128 590 82", "#fff6dc", 3.2, 'opacity="0.8"'),
    strokePath("M326 278 C392 234 456 194 532 158", "#ffd0b8", 2.6, 'opacity="0.7"'),
    strokePath("M306 252 C376 174 470 94 576 40", "#ffe9a8", 2.2, 'opacity="0.6"'),
    strokePath("M338 284 C408 250 470 220 540 196", "#9fe6ff", 2.2, 'opacity="0.55"'),
  );
  s.add(dust(1314, 34, [340, 276], [566, 76], 30, ["#fff6dc", "#ffe9a8", "#ffb8a8", "#9fe6ff"], { rMax: 2.8, sparkle: 0.3 }));
  // comet head
  s.add(s.halo(310, 270, 130, "#fff0c0", 0.78, 0.32));
  s.add(`<g filter="${s.glow(10, 2)}"><circle cx="310" cy="270" r="16" fill="#fffdf2"/><circle cx="310" cy="270" r="10" fill="#ffffff"/></g>`);
  s.add(sparkle(310, 270, 34, "#fff6dc", 0.95), sparkle(310, 270, 22, "#ffe9a8", 0.9, 45));
  s.add(`<g fill="none" stroke="#fff6dc" stroke-width="2" stroke-linecap="round" opacity="0.7"><path d="M310 224 L310 238 M310 302 L310 316 M264 270 L278 270 M342 270 L356 270"/></g>`);
  s.add(sparkle(548, 118, 8, "#fff6dc", 0.9), sparkle(474, 178, 6, "#ffe9a8", 0.85), sparkle(398, 226, 5, "#fff", 0.8), sparkle(236, 360, 6, "#ffe9a8", 0.75), sparkle(508, 402, 5, "#fff", 0.75));

  // city skyline ------------------------------------------------------
  s.add(s.halo(300, 680, 270, "#ff9a7a", 0.24, 0.5));
  s.add(cityRow(1301, 708, "#2a2360", "#ffcf7b", 10, 70, 150, 0.3, 0.95, ["#2a2360"]));
  s.add(cityRow(1302, 748, "#191444", "#ffcf7b", 8, 110, 205, 0.4, 1, ["#201a54", "#1c184c"]));
  s.add(cloudBank(716, 8, 240, "#7a4a84", 0.4, 820, 0.22));

  // foreground rooftop
  const ridgeY = (x: number): number => (x <= 350 ? 700 - ((x + 10) * 82) / 360 : 618 + ((x - 350) * 72) / 260);
  s.add(`<path d="M-10 700 L350 618 L610 690 L610 800 L-10 800 Z" fill="${s.linAt([[0, "#1b174c"], [0.45, "#0f0c34"], [1, "#080622"]], 0, 620, 0, 800)}"/>`);
  s.add(strokePath("M-10 700 L350 618 L610 690", "#463e8a", 4, 'opacity="0.85"'));
  // scalloped roof tiles
  {
    let tiles = "";
    for (let k = 1; k <= 4; k++) {
      const off = k * 30;
      let d = "";
      for (let x = -30; x < 620; x += 38) {
        const y = ridgeY(x) + off;
        d += `M${f(x)} ${f(y)} q19 13 38 0 `;
      }
      tiles += `<path d="${d}" fill="none" stroke="#302a70" stroke-width="2.4" opacity="${f(0.55 - k * 0.06)}"/>`;
    }
    s.add(tiles);
  }

  // water tower silhouette far left
  s.add(
    `<g opacity="0.9"><rect x="52" y="612" width="34" height="36" rx="6" fill="#1b174e"/><path d="M48 612 L69 592 L90 612 Z" fill="#1b174e"/><path d="M58 648 L54 684 M80 648 L84 684 M58 666 L80 666" stroke="#1b174e" stroke-width="4" stroke-linecap="round"/></g>`,
  );
  // chimney
  s.add(
    `<g>` +
      `<circle cx="398" cy="498" r="10" fill="#a99ad8" opacity="0.28"/><circle cx="414" cy="474" r="15" fill="#a99ad8" opacity="0.22"/><circle cx="442" cy="450" r="21" fill="#a99ad8" opacity="0.16"/><circle cx="480" cy="432" r="27" fill="#a99ad8" opacity="0.1"/>` +
      `<rect x="372" y="540" width="48" height="106" fill="${s.linAt([[0, "#2c2666"], [1, "#171340"]], 372, 0, 420, 0)}"/>` +
      `<path d="M372 562 L420 562 M372 588 L420 588 M372 614 L420 614 M372 640 L420 640 M396 540 L396 562 M384 562 L384 588 M408 562 L408 588 M392 588 L392 614 M414 588 L414 614 M384 614 L384 640 M404 614 L404 640" stroke="#131036" stroke-width="2.6" opacity="0.7"/>` +
      `<rect x="364" y="528" width="64" height="14" rx="5" fill="#332c74"/><rect x="376" y="512" width="40" height="18" rx="4" fill="#28225f"/>` +
      `<path d="M372 544 L372 636" stroke="#ff9f8a" stroke-width="3" opacity="0.35"/>` +
      `</g>`,
  );
  // string lights from chimney to right edge
  {
    let lights = strokePath("M420 548 Q520 612 604 664", "#4a4488", 2.4, 'opacity="0.8"');
    const cols = ["#ff8f7a", "#ffd166", "#63d0c8", "#ff9fb8", "#ffe9a8", "#b9a8ff", "#ff8f7a"];
    for (let i = 0; i < 7; i++) {
      const t = 0.1 + i * 0.125;
      const x = (1 - t) * (1 - t) * 420 + 2 * (1 - t) * t * 520 + t * t * 604;
      const y = (1 - t) * (1 - t) * 548 + 2 * (1 - t) * t * 612 + t * t * 664;
      lights += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x)}" y2="${f(y + 8)}" stroke="#4a4488" stroke-width="2"/>`;
      lights += s.halo(x, y + 14, 22, cols[i], 0.5, 0.4);
      lights += `<circle cx="${f(x)}" cy="${f(y + 14)}" r="5.5" fill="${cols[i]}" filter="${s.glow(3, 1)}"/>`;
    }
    s.add(lights);
  }
  // antenna right
  s.add(`<path d="M566 690 L566 642 M554 654 L578 654 M558 666 L574 666" stroke="#1b174e" stroke-width="3.4" stroke-linecap="round"/>`);

  // mug beside the cat
  s.add(s.halo(295, 628, 30, "#ffcf7b", 0.25, 0.4));
  s.add(
    `<g transform="translate(296 632)"><path d="M-11 -16 L11 -16 L9 8 L-9 8 Z" fill="#f2705b"/><path d="M-11 -16 L11 -16" stroke="#fff3cf" stroke-width="3"/><path d="M11 -10 Q22 -8 20 0 Q18 6 10 2" fill="none" stroke="#f2705b" stroke-width="4"/><path d="M-8 8 L8 8" stroke="#c9443c" stroke-width="3"/></g>`,
    strokePath("M292 612 C286 602 296 596 292 586 M302 612 C298 604 306 598 302 590", "#ffe6d0", 2.4, 'opacity="0.5"'),
  );

  // CAT on the roof ridge (back three-quarter view, one eye on the comet)
  const cat = `<g transform="translate(244 640)">` +
    // tail
    `<path d="M26 0 C64 4 84 -16 72 -40 C66 -52 50 -52 48 -40 C58 -42 62 -32 58 -22 C52 -8 38 -4 22 -6 Z" fill="#100f30"/>` +
    `<path d="M26 0 C62 2 78 -16 72 -36" fill="none" stroke="#ffb86b" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>` +
    // body
    `<path d="M-28 0 C-38 -38 -28 -78 -8 -94 C0 -102 20 -102 28 -94 C48 -78 52 -38 38 0 Z" fill="#0f0e2e"/>` +
    `<path d="M30 -84 C46 -66 48 -34 38 -4" fill="none" stroke="#ffb86b" stroke-width="3" stroke-linecap="round" opacity="0.5"/>` +
    // head
    `<path d="M-14 -122 L-18 -154 L6 -134 Z" fill="#0f0e2e"/><path d="M14 -134 L36 -154 L36 -120 Z" fill="#0f0e2e"/>` +
    `<path d="M-11 -128 L-14 -146 L0 -135 Z" fill="#3a2450"/><path d="M19 -135 L32 -146 L32 -126 Z" fill="#3a2450"/>` +
    `<circle cx="10" cy="-110" r="25" fill="#0f0e2e"/>` +
    `<path d="M-14 -126 L-18 -154 L6 -134" fill="none" stroke="#ffb86b" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M14 -134 L36 -154 L36 -120" fill="none" stroke="#ffb86b" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>` +
    // upturned eye looking at the comet
    `<ellipse cx="26" cy="-112" rx="5.6" ry="4.4" fill="#ffd166" transform="rotate(-18 26 -112)"/>` +
    `<ellipse cx="27" cy="-112.5" rx="2" ry="3.8" fill="#1a1424" transform="rotate(-18 27 -112.5)"/>` +
    `<path d="M20 -118 Q26 -121 32 -117" fill="none" stroke="#ffb86b" stroke-width="2" stroke-linecap="round" opacity="0.7"/>` +
    // little paws
    `<ellipse cx="-12" cy="-2" rx="10" ry="6" fill="#0f0e2e"/><ellipse cx="14" cy="-2" rx="10" ry="6" fill="#0f0e2e"/>` +
    `</g>`;
  s.add(cat);

  // potted night flowers in the lower right corner
  s.add(
    `<g transform="translate(540 764)">` +
      `<path d="M-34 -34 L34 -34 L24 30 L-24 30 Z" fill="${s.linAt([[0, "#3a3478"], [1, "#1a1648"]], -34, 0, 34, 0)}"/>` +
      `<rect x="-40" y="-44" width="80" height="14" rx="6" fill="#463e8a"/>` +
      `<path d="M-6 -44 C-30 -80 -46 -104 -62 -124" fill="none" stroke="#1f4a52" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M0 -44 C2 -86 12 -116 26 -140" fill="none" stroke="#1f4a52" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M8 -44 C28 -76 46 -92 66 -102" fill="none" stroke="#1f4a52" stroke-width="5" stroke-linecap="round"/>` +
      leaf(-22, -72, 34, -150, "#1f5a5a", "#7fd0b8") + leaf(14, -84, 34, -40, "#256a5e", "#8fe0c8") + leaf(34, -70, 30, -10, "#1f5a5a", "#7fd0b8") +
      flowerHead(-62, -128, 20, "#ff9fb8", "#ffd166", 6, 10) + flowerHead(28, -146, 22, "#ffe9a8", "#f28a5a", 6, -8) + flowerHead(68, -106, 18, "#c9b8ff", "#ffd166", 6, 12) +
      `</g>`,
  );
  s.add(scatter(1315, 16, [20, 470, 580, 660], ["#ffe9a8", "#ffb8a8", "#bcd4ff"], 1.2, 2.8, 0.3, 0.8));
  s.vignette(0.44, "#05061c");
}

/* ================================================================== */
/* 14 — Paper Cranes                                                   */
/* ================================================================== */

function crane(
  x: number,
  y: number,
  s: number,
  rot: number,
  c: { light: string; mid: string; dark: string },
  flip = 1,
): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s * flip)} ${f(s)})">` +
    `<path d="M-18 -6 L-8 -64 L10 -8 Z" fill="${c.dark}"/>` +
    `<path d="M-20 2 L-64 -42 L-50 -48 L-6 6 Z" fill="${c.mid}"/>` +
    `<path d="M-20 2 L-64 -42 L-34 -18 Z" fill="${c.light}"/>` +
    `<path d="M16 2 L52 -38 L64 -30 L34 12 Z" fill="${c.mid}"/>` +
    `<path d="M52 -38 L67 -46 L68 -32 L58 -28 Z" fill="${c.light}"/>` +
    `<path d="M-32 4 L2 -12 L34 4 L4 20 Z" fill="${c.light}"/>` +
    `<path d="M2 -12 L34 4 L4 20 Z" fill="${c.mid}"/>` +
    `<path d="M-10 -8 L8 -82 L26 -12 Z" fill="${c.light}"/>` +
    `<path d="M8 -82 L26 -12 L8 -10 Z" fill="${c.mid}"/>` +
    `<path d="M8 -82 L9 -10" stroke="${c.dark}" stroke-width="2" opacity="0.45"/>` +
    `</g>`
  );
}

export function card14(s: Scene): void {
  const sky = s.lin([
    [0, "#2b2878"],
    [0.2, "#51469c"],
    [0.4, "#8a64b4"],
    [0.58, "#e08fb0"],
    [0.72, "#ffb99e"],
    [0.84, "#ffd9a8"],
    [1, "#ffecc4"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(1414, 30, [0, 0, 600, 260], ["#fff3cf", "#ffe9a8", "#ffd6e0"], { rMax: 1.7, sparkle: 0.22, sparkleR: 5, oMax: 0.85 }));
  // rising sun
  s.add(s.halo(420, 646, 290, "#fff0c0", 0.8, 0.3));
  s.add(s.halo(420, 646, 150, "#fffbe8", 0.8, 0.4));
  const sunG = s.radAt([[0, "#fffdf0"], [0.55, "#ffe9a8"], [1, "#ffb86b"]], 406, 620, 130);
  s.add(`<circle cx="420" cy="640" r="92" fill="${sunG}" filter="${s.glow(12, 2)}"/>`);
  // sun rays
  s.add(lightShaft(s, [[420, 640], [180, 40], [40, 60]], "#fff3cf", 0.2, 16));
  s.add(lightShaft(s, [[420, 640], [380, 20], [520, 10]], "#fff3cf", 0.16, 16));
  s.add(lightShaft(s, [[420, 640], [600, 120], [620, 260]], "#ffe6c4", 0.16, 16));

  // clouds
  s.add(cloud(110, 262, 200, "#c89ad8", 0.55));
  s.add(cloud(486, 356, 230, "#ffd0c2", 0.65));
  s.add(cloud(300, 176, 170, "#e6b0d8", 0.45));
  s.add(cloud(120, 536, 210, "#ffc4b8", 0.55));
  s.add(cloud(540, 536, 180, "#ffe2cc", 0.6));
  s.add(cloud(520, 210, 130, "#ffd9d0", 0.45));
  // far mountains & sea
  s.add(ridge([[0, 668], [70, 612], [140, 652], [210, 676]], "#6a4a9e", 700, { opacity: 0.85 }));
  s.add(ridge([[430, 676], [510, 604], [600, 648]], "#7a52a8", 700, { opacity: 0.8 }));
  s.add(`<rect x="0" y="656" width="600" height="150" fill="${s.lin([[0, "#f6a0b0"], [0.5, "#ffc6a4"], [1, "#ffe4bc"]])}"/>`);
  s.add(waveBand(674, 4, 150, "#ffe0c0", 0.4, 820, { opacity: 0.75 }));
  s.add(waveBand(700, 5, 170, "#ffd0b0", 1.8, 820, { opacity: 0.7 }));
  s.add(waveBand(728, 6, 190, "#ffc0ac", 3.0, 820, { opacity: 0.7 }));
  // sun reflection path on water
  s.add(`<g filter="${s.blur(2)}">` + [[420, 670, 60, 4], [416, 686, 44, 4], [424, 704, 68, 4.5], [414, 724, 40, 4]].map(([x, y, rx, ry]) => ellipse(x, y, rx, ry, "#fff6d6", 'opacity="0.7"')).join("") + `</g>`);

  const pink = { light: "#ffe6ec", mid: "#ffb3c8", dark: "#e88aa8" };
  const cream = { light: "#fffaf0", mid: "#ffe6c4", dark: "#e8c49a" };
  const lilac = { light: "#f3e8ff", mid: "#cdb0f5", dark: "#a688dd" };
  const coral = { light: "#ffe0d6", mid: "#ffb09a", dark: "#e8826e" };
  const gold = { light: "#fff6d6", mid: "#ffe08a", dark: "#e8bd5c" };
  const teal = { light: "#e6fbf6", mid: "#a8e6dc", dark: "#6cc4bc" };

  // far small cranes
  s.add(crane(98, 132, 0.36, -8, gold, -1), crane(566, 112, 0.36, 10, lilac), crane(330, 92, 0.34, -4, coral), crane(76, 420, 0.42, -6, cream, -1), crane(566, 430, 0.38, 6, teal, -1));

  // ribbons from the cranes down to the girl
  s.add(
    strokePath("M322 424 C326 360 304 312 280 270", "#ff8f7a", 3.6, 'opacity="0.9"'),
    strokePath("M326 424 C364 360 392 322 424 296", "#ffd166", 3.6, 'opacity="0.9"'),
    strokePath("M226 502 C194 452 168 392 158 336", "#7fd8d0", 3.4, 'opacity="0.85"'),
    strokePath("M240 508 C212 500 184 476 162 446", "#ffa8c0", 2.8, 'opacity="0.8"'),
  );

  // GIRL floating
  s.add(s.halo(266, 480, 120, "#fff3d6", 0.35, 0.35));
  // trailing legs
  s.add(
    `<path d="M240 508 C224 524 206 540 190 552" fill="none" stroke="#ffd9c0" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M248 514 C236 534 222 550 208 564" fill="none" stroke="#ffd9c0" stroke-width="12" stroke-linecap="round"/>`,
    `<ellipse cx="184" cy="556" rx="13" ry="8" fill="#f2705b" transform="rotate(36 184 556)"/>`,
    `<ellipse cx="202" cy="568" rx="13" ry="8" fill="#ff8f7a" transform="rotate(38 202 568)"/>`,
  );
  // skirt
  s.add(
    `<path d="M234 492 C198 500 160 522 130 560 C174 566 222 544 264 512 Z" fill="${s.lin([[0, "#d6c2ff"], [1, "#8f76e8"]])}"/>`,
    `<path d="M136 554 C176 556 216 538 250 514" fill="none" stroke="#fff3d6" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M164 540 C192 534 224 518 248 502" fill="none" stroke="#7a62d0" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>`,
  );
  // torso
  s.add(
    `<path d="M244 480 C258 466 282 470 288 488 C282 508 262 514 244 506 Z" fill="#fff1e6"/>`,
    `<path d="M242 500 C258 506 276 504 288 496 L290 506 C276 514 258 516 240 510 Z" fill="#ff8f7a"/>`,
  );
  // left arm reaching back
  s.add(`<path d="M248 488 C226 490 206 500 188 514" fill="none" stroke="#fff1e6" stroke-width="12" stroke-linecap="round"/>`, `<circle cx="184" cy="518" r="8" fill="#ffd9c0"/>`);
  // head
  s.add(
    `<circle cx="278" cy="448" r="23" fill="#ffd9c0"/>`,
    `<path d="M256 446 C252 426 272 416 292 422 C304 428 306 442 300 450 C290 438 270 436 258 448 Z" fill="#3c2458"/>`,
    `<path d="M258 442 C230 428 202 436 170 456 C196 454 220 462 242 472 C248 460 252 450 258 442 Z" fill="#3c2458"/>`,
    `<path d="M242 468 C216 456 190 452 160 458" fill="none" stroke="#5a3a7a" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`,
    star5(300, 430, 7, "#ffd166", 0.95, -90) +
    `<path d="M284 448 Q288 443 292 448" fill="none" stroke="#3c2458" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M296 444 Q299 440 302 444" fill="none" stroke="#3c2458" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M282 458 Q289 465 297 456" fill="none" stroke="#a84a48" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="276" cy="458" r="4.6" fill="#ff8f8a" opacity="0.55"/>`,
  );
  // raised arm gripping the ribbons
  s.add(
    `<path d="M280 484 C300 462 316 440 322 420" fill="none" stroke="#fff1e6" stroke-width="13" stroke-linecap="round"/>`,
    `<circle cx="323" cy="417" r="9" fill="#ffd9c0"/>`,
    `<path d="M316 416 L330 410 M316 422 L331 420" stroke="#ff8f7a" stroke-width="3.4" stroke-linecap="round"/>`,
  );

  // main cranes carrying her
  s.add(crane(270, 252, 0.88, -8, cream));
  s.add(crane(362, 186, 1.0, 6, pink, -1));
  s.add(crane(442, 282, 0.74, 14, lilac));
  s.add(crane(192, 196, 0.58, -14, coral, -1));
  s.add(crane(506, 184, 0.52, 10, gold));
  s.add(crane(388, 356, 0.56, 10, gold, -1));
  s.add(crane(150, 330, 0.54, -10, teal, -1));
  s.add(crane(524, 372, 0.62, -6, pink));
  // tiny bows where ribbons meet cranes
  s.add(
    `<path d="M270 268 l-10 -6 l2 10 Z M270 268 l10 -4 l-3 10 Z" fill="#ff8f7a"/>`,
    `<path d="M424 300 l-10 -6 l2 10 Z M424 300 l10 -4 l-3 10 Z" fill="#ff8f7a"/>`,
  );

  // floating feathers, petals & sparkles
  for (const [px, py, pr, pc] of [
    [330, 350, 20, "#fff3d6"], [216, 300, -30, "#ffd6e0"], [470, 230, 12, "#fff3d6"], [120, 250, 35, "#ffe9a8"], [540, 300, -20, "#ffd6e0"], [420, 440, 18, "#fff3d6"], [180, 420, -16, "#ffe6c4"], [560, 60, 24, "#fff3d6"],
  ] as const) {
    s.add(`<ellipse cx="${px}" cy="${py}" rx="13" ry="4.6" fill="${pc}" opacity="0.8" transform="rotate(${pr} ${px} ${py})"/>`);
  }
  s.add(sparkle(318, 318, 8, "#fff6dc", 0.95), sparkle(408, 250, 7, "#fff3cf", 0.9), sparkle(236, 392, 6, "#fff6dc", 0.85), sparkle(486, 320, 7, "#ffe9a8", 0.85), sparkle(342, 120, 6, "#fff", 0.8), sparkle(130, 460, 6, "#ffe9a8", 0.8), sparkle(556, 250, 5, "#fff", 0.8));

  // foreground cloud bank
  s.add(cloudBank(752, 16, 220, "#ffe8d8", 0.5, 820, 0.96));
  s.add(cloudBank(780, 14, 180, "#f6b0c0", 1.7, 820, 0.92));
  s.add(cloud(92, 794, 250, "#ffeede", 0.96), cloud(520, 796, 250, "#ffd6d6", 0.94));
  s.add(cloud(70, 776, 140, "#ffffff", 0.4), cloud(544, 780, 130, "#fff6ea", 0.4));
  s.vignette(0.26, "#2a1a4a");
}

export const scenesB: Array<(s: Scene) => void> = [card08, card09, card10, card11, card12, card13, card14];

/**
 * Extended deck: cards 71–84.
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

function bowl(x: number, y: number, sc: number, body = "#fff3e0", band = "#4f8ef7", soup = "#ffd166"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    `<ellipse cx="0" cy="11" rx="11" ry="3.4" fill="${body}"/>` +
    `<path d="M-26 -9 C-24 18 24 18 26 -9 Z" fill="${body}"/>` +
    `<path d="M-22 1 C-13 9 13 9 22 1" fill="none" stroke="${band}" stroke-width="4" opacity="0.8"/>` +
    `<ellipse cx="0" cy="-9" rx="26" ry="7" fill="${body}"/>` +
    `<ellipse cx="0" cy="-9" rx="21" ry="5" fill="${soup}"/>` +
    `<ellipse cx="-9" cy="-10" rx="6" ry="2" fill="#fff6d8" opacity="0.7"/>` +
    `</g>`
  );
}

/** Tiny storybook child; origin at the feet, ~52 units tall before scaling. */
function kid(
  x: number,
  y: number,
  sc: number,
  shirt: string,
  pants: string,
  hair: string,
  pose = 0,
  skin = "#ffd7b5",
  rot = 0,
): string {
  let arms = "";
  if (pose === 1) {
    arms =
      `<path d="M-8 -36 C-18 -44 -22 -54 -20 -62" fill="none" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/><circle cx="-20" cy="-63" r="4" fill="${skin}"/>` +
      `<path d="M8 -36 C16 -32 20 -26 20 -20" fill="none" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/><circle cx="20" cy="-19" r="4" fill="${skin}"/>`;
  } else if (pose === 2) {
    arms =
      `<path d="M-8 -38 C-16 -48 -16 -58 -12 -66" fill="none" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/><circle cx="-11" cy="-67" r="4" fill="${skin}"/>` +
      `<path d="M8 -38 C16 -48 16 -58 12 -66" fill="none" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/><circle cx="11" cy="-67" r="4" fill="${skin}"/>`;
  } else if (pose === 3) {
    arms =
      `<path d="M-8 -36 C-16 -34 -20 -30 -22 -24" fill="none" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/><circle cx="-22" cy="-23" r="4" fill="${skin}"/>` +
      `<path d="M8 -36 C18 -38 26 -42 32 -48" fill="none" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/><circle cx="33" cy="-49" r="4" fill="${skin}"/>`;
  } else {
    arms =
      `<path d="M-8 -36 C-15 -32 -18 -26 -18 -20" fill="none" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/><circle cx="-18" cy="-19" r="4" fill="${skin}"/>` +
      `<path d="M8 -36 C15 -32 18 -26 18 -20" fill="none" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/><circle cx="18" cy="-19" r="4" fill="${skin}"/>`;
  }
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    `<path d="M-8 -18 L-7 -3 M8 -18 L7 -3" stroke="${pants}" stroke-width="8" stroke-linecap="round"/>` +
    `<ellipse cx="-8" cy="-1" rx="7" ry="3.5" fill="#3a2a3a"/><ellipse cx="8" cy="-1" rx="7" ry="3.5" fill="#3a2a3a"/>` +
    arms +
    `<path d="M-11 -38 C-11 -28 -8 -18 0 -16 C8 -18 11 -28 11 -38 Z" fill="${shirt}"/>` +
    `<circle cx="0" cy="-46" r="10.5" fill="${skin}"/>` +
    `<path d="M-11 -48 C-10 -58 10 -58 11 -48 C6 -52 -4 -53 -11 -48 Z" fill="${hair}"/>` +
    `<circle cx="7" cy="-56" r="5" fill="${hair}"/>` +
    `<circle cx="-4" cy="-45" r="1.5" fill="#2a2238"/><circle cx="4" cy="-45" r="1.5" fill="#2a2238"/>` +
    `<path d="M-2.6 -40 Q0 -37.6 2.6 -40" fill="none" stroke="#b5554a" stroke-width="1.5" stroke-linecap="round"/>` +
    `<circle cx="-7" cy="-41" r="1.8" fill="#ff9a9a" opacity="0.6"/><circle cx="7" cy="-41" r="1.8" fill="#ff9a9a" opacity="0.6"/>` +
    `</g>`
  );
}

function pennant(x: number, y: number, w: number, h: number, fill: string, dir = 1, curl = 0.22): string {
  return (
    `<path d="M${f(x)} ${f(y)} C${f(x + dir * w * 0.35)} ${f(y - h * 0.28)} ${f(x + dir * w * 0.65)} ${f(y + h * curl)} ${f(x + dir * w)} ${f(y + h * 0.06)} C${f(x + dir * w * 0.62)} ${f(y + h * 0.36)} ${f(x + dir * w * 0.36)} ${f(y + h * 0.72)} ${f(x)} ${f(y + h)} Z" fill="${fill}"/>`
  );
}

/* ------------------------------------------------------------------ */
/* 71 — The Star Soup                                                  */
/* ------------------------------------------------------------------ */

export function card71(s: Scene): void {
  const bg = s.lin([
    [0, "#071322"],
    [0.3, "#0e2638"],
    [0.58, "#153a44"],
    [0.82, "#1d4038"],
    [1, "#102226"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(7101, 48, [0, 0, 600, 340], ["#fff6d8", "#ffe6a0", "#bfe6ff"], { rMax: 1.8, sparkle: 0.22, sparkleR: 5.5 }));
  s.add(s.halo(300, 260, 250, "#6fc4a8", 0.3, 0.45));

  // distant forest ridges and pines
  s.add(ridge([[0, 440], [110, 404], [220, 428], [330, 398], [450, 424], [600, 402]], "#0c2a38", 820, { opacity: 0.92 }));
  for (const [x, y, h, o] of [
    [36, 474, 124, 0.9],
    [98, 480, 98, 0.84],
    [158, 468, 112, 0.8],
    [430, 474, 116, 0.82],
    [492, 478, 96, 0.86],
    [556, 468, 128, 0.9],
  ] as const) {
    s.add(pine(x, y, h, "#0a2231", o));
  }
  s.add(ridge([[0, 512], [120, 490], [240, 506], [360, 486], [480, 504], [600, 488]], "#143a3a", 820, { opacity: 0.9 }));

  // forest clearing
  s.add(
    ridge(
      [[0, 594], [96, 570], [200, 584], [300, 566], [404, 584], [512, 566], [600, 588]],
      s.lin([[0, "#245040"], [0.45, "#2e5a3a"], [1, "#152f2a"]]),
      820,
    ),
  );
  s.add(ridge([[0, 700], [130, 676], [280, 692], [430, 672], [600, 690]], s.lin([[0, "#1d4336"], [1, "#0d2224"]]), 820));

  // framing trees
  s.add(
    `<path d="M-12 810 L-12 -10 L70 -10 C58 110 46 220 70 334 C88 420 58 528 80 648 C88 706 72 764 76 810 Z" fill="#071720"/>`,
    `<path d="M70 -10 C58 110 46 220 70 334 C88 420 58 528 80 648" fill="none" stroke="#1e3f42" stroke-width="5" opacity="0.7"/>`,
    `<path d="M610 810 L610 -10 L530 -10 C544 126 562 240 538 352 C520 442 552 542 530 660 C522 712 540 770 536 810 Z" fill="#071720"/>`,
    `<path d="M530 -10 C544 126 562 240 538 352 C520 442 552 542 530 660" fill="none" stroke="#1e3f42" stroke-width="5" opacity="0.7"/>`,
    `<path d="M42 118 C104 92 158 82 218 58 C170 94 126 122 54 160 Z" fill="#071720"/>`,
    `<path d="M556 110 C500 84 448 74 392 52 C438 88 480 114 546 150 Z" fill="#071720"/>`,
  );
  s.add(
    foliageCluster(30, 46, 92, ["#071720", "#0c2426", "#0a1e22"], 7102, 12),
    foliageCluster(120, 34, 62, ["#0a1e22", "#0e2c2a", "#071720"], 7103, 9),
    foliageCluster(566, 44, 94, ["#071720", "#0c2426", "#0a1e22"], 7104, 12),
    foliageCluster(476, 30, 60, ["#0a1e22", "#0e2c2a", "#071720"], 7105, 9),
  );
  // glowing hanging firefly jars under branches
  for (const [jx, jy] of [[118, 142], [478, 124]] as const) {
    s.add(
      strokePath(`M${jx} ${jy - 46} L${jx} ${jy - 20}`, "#2a3a40", 2.4, 'opacity="0.8"'),
      s.halo(jx, jy, 34, "#ffe08a", 0.55, 0.4),
      `<rect x="${jx - 9}" y="${jy - 16}" width="18" height="26" rx="6" fill="#ffe9a8" opacity="0.4"/><rect x="${jx - 9}" y="${jy - 16}" width="18" height="26" rx="6" fill="none" stroke="#c9a25a" stroke-width="2"/><rect x="${jx - 5}" y="${jy - 20}" width="10" height="5" rx="2" fill="#8a6a3a"/>`,
      dot(jx - 2, jy - 2, 2.2, "#fff6c8", 0.95),
      dot(jx + 4, jy + 4, 1.6, "#ffe08a", 0.85),
    );
  }

  // warm firelight on the ground
  s.add(s.halo(300, 690, 270, "#ffb347", 0.42, 0.4));

  // tripod and hanging chain
  s.add(
    `<g stroke="#1a1210" stroke-linecap="round" fill="none">` +
      `<path d="M300 352 L142 716" stroke-width="11"/>` +
      `<path d="M300 352 L458 716" stroke-width="11"/>` +
      `<path d="M300 358 L320 706" stroke-width="8" opacity="0.75"/>` +
      `<path d="M300 358 L142 716" stroke="#3a2a22" stroke-width="3" opacity="0.6"/>` +
      `</g>` +
      `<circle cx="300" cy="350" r="13" fill="#3a2a22"/><circle cx="300" cy="350" r="7" fill="#6a4a32"/>`,
  );
  // chain & handle
  s.add(
    strokePath("M300 366 L300 462", "#9aa8b8", 4.4, 'stroke-dasharray="2 9"'),
    `<path d="M300 460 C300 474 254 478 248 506 M300 460 C300 474 346 478 352 506" fill="none" stroke="#59606e" stroke-width="7" stroke-linecap="round"/>`,
    `<circle cx="300" cy="460" r="6" fill="#8a96a6"/>`,
  );

  // flames under the cauldron
  const fireOuter = s.linAt([[0, "#ffd166"], [0.5, "#ff9a3c"], [1, "#e2482e"]], 300, 620, 300, 736);
  s.add(
    `<path d="M214 726 C196 692 226 674 236 650 C252 676 254 696 268 704 C270 676 288 654 300 624 C318 660 336 676 338 704 C354 690 356 670 370 656 C382 686 400 702 386 728 C356 748 244 748 214 726 Z" fill="${fireOuter}"/>`,
    `<path d="M244 728 C234 706 250 692 260 674 C272 692 278 706 290 712 C296 692 306 676 314 664 C326 690 334 706 344 714 C354 700 360 690 368 684 C376 704 372 722 356 734 C324 744 270 742 244 728 Z" fill="#ffe08a"/>`,
    `<path d="M276 732 C270 716 282 704 292 692 C300 704 306 714 313 718 C320 708 324 700 330 696 C336 710 334 726 322 734 C306 740 288 738 276 732 Z" fill="#fff6d0" opacity="0.9"/>`,
  );
  // logs
  s.add(
    `<g stroke-linecap="round">` +
      `<path d="M212 722 L392 748" stroke="#4a2a1a" stroke-width="20"/>` +
      `<path d="M388 720 L208 750" stroke="#3a2016" stroke-width="18"/>` +
      `<path d="M212 722 L392 748" stroke="#7a4526" stroke-width="5" opacity="0.7"/>` +
      `<ellipse cx="392" cy="748" rx="7" ry="10" fill="#a86a3a" transform="rotate(9 392 748)"/>` +
      `<ellipse cx="208" cy="750" rx="7" ry="9" fill="#a86a3a" transform="rotate(-10 208 750)"/>` +
      `</g>`,
  );
  // embers
  s.add(dust(7106, 26, [300, 640], [300, 420], 130, ["#ffd166", "#ff9a3c", "#fff0b8"], { rMax: 2.8, sparkle: 0.25, oMin: 0.35, oMax: 0.95 }));

  // the great cauldron
  s.add(s.halo(300, 540, 190, "#ffb703", 0.35, 0.42));
  const iron = s.linAt([[0, "#54607a"], [0.3, "#333c52"], [0.68, "#1c2234"], [1, "#0f1320"]], 208, 520, 396, 640);
  s.add(
    `<path d="M204 506 C198 574 232 628 300 630 C368 628 402 574 396 506 Z" fill="${iron}"/>`,
    `<path d="M222 540 C226 584 250 610 286 618" fill="none" stroke="#7a88a4" stroke-width="7" stroke-linecap="round" opacity="0.4"/>`,
    `<path d="M366 548 C364 578 352 600 332 614" fill="none" stroke="#39445e" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
    `<ellipse cx="300" cy="504" rx="104" ry="27" fill="#1a2030"/>`,
    `<ellipse cx="300" cy="500" rx="104" ry="25" fill="#3c465e"/>`,
    `<ellipse cx="300" cy="498" rx="88" ry="19" fill="${s.radAt([[0, "#fff3b8"], [0.45, "#ffcf5a"], [0.82, "#e88a24"], [1, "#a85a18"]], 282, 488, 105)}"/>`,
  );
  // glowing soup surface details: bubbles and tiny stars
  s.add(
    ellipse(264, 492, 26, 6, "#fff6d8", 'opacity="0.35"'),
    `<circle cx="266" cy="498" r="9" fill="#ffe9a0" opacity="0.85"/><circle cx="263" cy="495" r="3" fill="#fffbe8" opacity="0.9"/>`,
    `<circle cx="330" cy="503" r="7" fill="#ffe08a" opacity="0.85"/><circle cx="328" cy="501" r="2.4" fill="#fffbe8" opacity="0.9"/>`,
    `<circle cx="300" cy="488" r="5" fill="#ffdf7a" opacity="0.8"/>`,
    `<circle cx="348" cy="492" r="4" fill="#ffe9a8" opacity="0.8"/>`,
    `<circle cx="236" cy="503" r="4.4" fill="#ffd166" opacity="0.8"/>`,
    star5(282, 491, 14, "#fff8dc", 0.98, -90),
    star5(322, 497, 11, "#fff0b0", 0.96, -78),
    star5(250, 501, 8, "#ffec99", 0.92, -100),
    star5(303, 484, 7, "#fffbe8", 0.92, -86),
    star5(340, 489, 7, "#ffe08a", 0.9, -72),
    sparkle(266, 482, 7, "#fffbe8", 0.95, 12),
    sparkle(340, 503, 6, "#fffbe8", 0.95, 12),
  );

  // steam curls carrying little stars up
  const steam = s.lin([[0, "#fff3cf", 0.55], [0.6, "#ffe6b0", 0.3], [1, "#ffe6b0", 0]]);
  s.add(
    `<path d="M252 478 C214 430 268 392 236 336 C210 292 254 252 232 206" fill="none" stroke="${steam}" stroke-width="20" stroke-linecap="round" filter="${s.blur(5)}"/>`,
    `<path d="M348 478 C386 432 332 390 366 334 C392 290 350 250 372 208" fill="none" stroke="${steam}" stroke-width="20" stroke-linecap="round" filter="${s.blur(5)}"/>`,
    `<path d="M300 470 C282 420 324 386 300 340 C280 300 316 274 302 232" fill="none" stroke="${steam}" stroke-width="14" stroke-linecap="round" filter="${s.blur(4)}"/>`,
    strokePath("M254 472 C220 430 268 392 240 340 C214 294 250 260 236 224", "#fff3cf", 3, 'opacity="0.4"'),
    strokePath("M346 472 C382 430 334 392 362 338 C386 294 350 258 368 226", "#fff3cf", 3, 'opacity="0.38"'),
  );
  for (const [sx, sy, sr, rot] of [
    [224, 300, 10, -12],
    [246, 236, 7, 14],
    [356, 292, 11, 8],
    [338, 208, 8, -10],
    [292, 268, 7, 18],
    [386, 344, 6, 10],
    [208, 374, 6, -8],
  ] as const) {
    s.add(s.halo(sx, sy, sr * 3.2, "#ffe08a", 0.5, 0.4), star5(sx, sy, sr, "#ffe9a0", 0.96, -90 + rot), star5(sx, sy, sr * 0.44, "#fffbe8", 0.9, -90 + rot));
  }
  s.add(sparkle(170, 250, 7, "#fff3cf", 0.85), sparkle(420, 240, 7, "#ffe9a8", 0.85), sparkle(280, 152, 6, "#fffbe8", 0.8), sparkle(448, 320, 6, "#ffe9a8", 0.8));

  // FOX on the left, holding a bowl
  const fox = `<g transform="translate(122 676) scale(1.02)">` +
    // tail
    `<path d="M-22 -54 C-70 -62 -102 -98 -94 -134 C-66 -128 -44 -108 -26 -84 C-42 -98 -58 -106 -72 -104 C-54 -86 -36 -68 -22 -48 Z" fill="#e8743a"/>` +
    `<path d="M-94 -134 C-86 -124 -80 -116 -75 -108 C-82 -114 -88 -124 -94 -134 Z" fill="#fff3e0"/>` +
    // body
    `<ellipse cx="0" cy="-48" rx="32" ry="42" fill="${s.radAt([[0, "#ffa35c"], [0.65, "#f08a4b"], [1, "#cf622e"]], -8, -62, 56)}"/>` +
    `<ellipse cx="4" cy="-44" rx="19" ry="28" fill="#fff3e0"/>` +
    `<ellipse cx="-15" cy="-4" rx="14" ry="8" fill="#5a2e1e"/><ellipse cx="15" cy="-4" rx="14" ry="8" fill="#5a2e1e"/>` +
    // head
    `<path d="M-26 -110 L-35 -150 L-6 -128 Z" fill="#e8743a"/><path d="M26 -110 L35 -150 L6 -128 Z" fill="#e8743a"/>` +
    `<path d="M-24 -116 L-30 -140 L-13 -127 Z" fill="#ffd6c0"/><path d="M24 -116 L30 -140 L13 -127 Z" fill="#ffd6c0"/>` +
    `<circle cx="0" cy="-98" r="29" fill="${s.lin([[0, "#ffad66"], [1, "#e8743a"]])}"/>` +
    `<path d="M-22 -92 C-16 -78 16 -78 22 -92 C16 -70 -16 -70 -22 -92 Z" fill="#fff3e0"/>` +
    `<ellipse cx="0" cy="-90" rx="15" ry="11" fill="#fff3e0"/>` +
    `<ellipse cx="0" cy="-96" rx="5.5" ry="4.2" fill="#3a2030"/>` +
    `<path d="M-2.5 -91 Q0 -86 2.5 -91" fill="none" stroke="#6a3a2a" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M-16 -104 Q-11 -108 -6 -104 M6 -104 Q11 -108 16 -104" fill="none" stroke="#3a2030" stroke-width="2.8" stroke-linecap="round"/>` +
    `<circle cx="-18" cy="-94" r="5" fill="#ff8f7a" opacity="0.55"/><circle cx="18" cy="-94" r="5" fill="#ff8f7a" opacity="0.55"/>` +
    // arms to bowl
    `<path d="M-26 -64 C-34 -56 -30 -46 -18 -42" fill="none" stroke="#e8743a" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M26 -64 C34 -56 30 -46 18 -42" fill="none" stroke="#e8743a" stroke-width="11" stroke-linecap="round"/>` +
    bowl(0, -34, 0.95, "#fff3e0", "#ffb703", "#ffcf5a") +
    `</g>`;
  s.add(fox);
  // tiny star over fox's bowl
  s.add(sparkle(132, 626, 5, "#ffe9a0", 0.9));

  // BEAR on the right, holding a bowl
  const bear = `<g transform="translate(480 686) scale(0.98)">` +
    `<circle cx="-30" cy="-132" r="13" fill="#8f5a32"/><circle cx="30" cy="-132" r="13" fill="#8f5a32"/>` +
    `<circle cx="-30" cy="-132" r="7" fill="#e0aa6a"/><circle cx="30" cy="-132" r="7" fill="#e0aa6a"/>` +
    `<ellipse cx="0" cy="-46" rx="37" ry="46" fill="${s.radAt([[0, "#c98a52"], [0.6, "#a96a3a"], [1, "#7c4826"]], -8, -64, 62)}"/>` +
    `<ellipse cx="2" cy="-42" rx="23" ry="31" fill="#e6b87c"/>` +
    `<ellipse cx="-17" cy="-4" rx="16" ry="9" fill="#6a3e22"/><ellipse cx="17" cy="-4" rx="16" ry="9" fill="#6a3e22"/>` +
    `<circle cx="0" cy="-110" r="33" fill="${s.lin([[0, "#c98a52"], [1, "#94603a"]])}"/>` +
    `<ellipse cx="0" cy="-98" rx="19" ry="14" fill="#f0cf9a"/>` +
    `<ellipse cx="0" cy="-106" rx="6.4" ry="4.8" fill="#3a2230"/>` +
    `<path d="M-5 -98 Q0 -92 5 -98" fill="none" stroke="#5a3320" stroke-width="2.4" stroke-linecap="round"/>` +
    `<circle cx="-14" cy="-116" r="3.6" fill="#24161f"/><circle cx="14" cy="-116" r="3.6" fill="#24161f"/>` +
    `<circle cx="-13" cy="-117.2" r="1.1" fill="#fff"/><circle cx="15" cy="-117.2" r="1.1" fill="#fff"/>` +
    `<circle cx="-22" cy="-104" r="5.5" fill="#ff9a8a" opacity="0.5"/><circle cx="22" cy="-104" r="5.5" fill="#ff9a8a" opacity="0.5"/>` +
    `<path d="M-31 -68 C-40 -58 -34 -48 -22 -42" fill="none" stroke="#94603a" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M31 -68 C40 -58 34 -48 22 -42" fill="none" stroke="#94603a" stroke-width="12" stroke-linecap="round"/>` +
    bowl(0, -32, 1.0, "#e6f4f4", "#3f9a9a", "#ffcf5a") +
    `</g>`;
  s.add(bear);

  // RABBIT sitting in the left foreground with a bowl
  const bunny = `<g transform="translate(52 772) scale(0.9)">` +
    `<ellipse cx="-11" cy="-58" rx="9" ry="28" fill="#fff6e8" transform="rotate(-10 -11 -58)"/><ellipse cx="-11" cy="-58" rx="4.4" ry="18" fill="#ffb6b6" transform="rotate(-10 -11 -58)"/>` +
    `<ellipse cx="11" cy="-56" rx="9" ry="28" fill="#fff6e8" transform="rotate(12 11 -56)"/><ellipse cx="11" cy="-56" rx="4.4" ry="18" fill="#ffb6b6" transform="rotate(12 11 -56)"/>` +
    `<ellipse cx="0" cy="-26" rx="27" ry="27" fill="${s.lin([[0, "#fff6e8"], [1, "#e8d4c0"]])}"/>` +
    `<circle cx="0" cy="-44" r="22" fill="#fff6e8"/>` +
    `<circle cx="-8" cy="-48" r="3" fill="#2a1c2f"/><circle cx="8" cy="-48" r="3" fill="#2a1c2f"/>` +
    `<circle cx="-7" cy="-49" r="1" fill="#fff"/><circle cx="9" cy="-49" r="1" fill="#fff"/>` +
    `<path d="M-3 -42 L3 -42 L0 -38 Z" fill="#f28a8a"/>` +
    `<path d="M0 -38 Q-3 -34 -6 -37 M0 -38 Q3 -34 6 -37" fill="none" stroke="#8a5a5a" stroke-width="1.8" stroke-linecap="round"/>` +
    `<circle cx="-14" cy="-40" r="4.5" fill="#ff9a9a" opacity="0.5"/><circle cx="14" cy="-40" r="4.5" fill="#ff9a9a" opacity="0.5"/>` +
    bowl(0, -14, 0.82, "#fff0d8", "#f08a4b", "#ffcf5a") +
    `</g>`;
  s.add(bunny);

  // HEDGEHOG in the right foreground
  const hedge = `<g transform="translate(548 774) scale(0.92)">` +
    `<path d="M-40 -22 C-46 -52 -24 -74 2 -74 C28 -74 48 -54 42 -22 C28 -8 -26 -8 -40 -22 Z" fill="#6a4634"/>` +
    `<path d="M-32 -30 L-36 -50 L-20 -42 L-20 -64 L-4 -52 L2 -74 L14 -54 L28 -66 L28 -44 L42 -42 L34 -26 Z" fill="#8a6042" opacity="0.85"/>` +
    `<ellipse cx="-4" cy="-22" rx="28" ry="22" fill="#f6dcc0"/>` +
    `<path d="M-32 -22 C-38 -16 -34 -8 -24 -8" fill="#f6dcc0"/>` +
    `<circle cx="-36" cy="-20" r="4.6" fill="#3a2430"/>` +
    `<circle cx="-10" cy="-28" r="3.2" fill="#2a1c28"/><circle cx="10" cy="-28" r="3.2" fill="#2a1c28"/>` +
    `<circle cx="-9" cy="-29" r="1" fill="#fff"/><circle cx="11" cy="-29" r="1" fill="#fff"/>` +
    `<path d="M-4 -20 Q0 -16 4 -20" fill="none" stroke="#7a4a3a" stroke-width="2" stroke-linecap="round"/>` +
    `<circle cx="-18" cy="-18" r="4.6" fill="#ff9a8a" opacity="0.5"/><circle cx="16" cy="-18" r="4.6" fill="#ff9a8a" opacity="0.55"/>` +
    `<ellipse cx="-16" cy="-6" rx="9" ry="5" fill="#c98a5a"/><ellipse cx="14" cy="-6" rx="9" ry="5" fill="#c98a5a"/>` +
    bowl(22, -10, 0.62, "#fff0d8", "#6a9a6a", "#ffcf5a") +
    `</g>`;
  s.add(hedge);

  // foreground grass, mushrooms & fireflies
  s.add(
    grassTuft(24, 792, 42, "#0d2624"),
    grassTuft(590, 796, 42, "#0d2624"),
    grassTuft(150, 788, 30, "#143a30"),
    grassTuft(460, 784, 32, "#143a30"),
    `<g transform="translate(156 776)"><rect x="-4" y="-14" width="8" height="16" rx="3" fill="#f2e2c4"/><path d="M-15 -12 C-15 -28 15 -28 15 -12 Z" fill="#e2543a"/><circle cx="-6" cy="-19" r="3" fill="#fff3d8"/><circle cx="5" cy="-16" r="2.4" fill="#fff3d8"/></g>`,
    `<g transform="translate(430 782) scale(0.8)"><rect x="-4" y="-14" width="8" height="16" rx="3" fill="#f2e2c4"/><path d="M-15 -12 C-15 -28 15 -28 15 -12 Z" fill="#f08a4b"/><circle cx="-5" cy="-19" r="3" fill="#fff3d8"/><circle cx="6" cy="-17" r="2.4" fill="#fff3d8"/></g>`,
    `<g transform="translate(404 744) scale(0.62)"><rect x="-4" y="-14" width="8" height="16" rx="3" fill="#f2e2c4"/><path d="M-15 -12 C-15 -28 15 -28 15 -12 Z" fill="#ffb703"/><circle cx="0" cy="-20" r="3.4" fill="#fff3d8"/></g>`,
  );
  for (const [fx, fy, fr] of [
    [196, 620, 3.4],
    [414, 600, 3.6],
    [92, 536, 3],
    [512, 530, 3.2],
    [366, 690, 2.8],
    [64, 660, 2.8],
    [536, 680, 2.6],
    [250, 740, 2.4],
  ] as const) {
    s.add(s.halo(fx, fy, fr * 7, "#ffe08a", 0.55, 0.35), dot(fx, fy, fr, "#fff6c8", 0.98));
  }
  s.add(sparkle(446, 520, 6, "#ffe9a8", 0.9), sparkle(160, 500, 6, "#fff3cf", 0.85), sparkle(314, 396, 7, "#fff3cf", 0.9), star5(238, 660, 5, "#ffe08a", 0.85));
  s.add(dust(7107, 26, [60, 620], [560, 640], 80, ["#ffe9a8", "#ffd166", "#a8e6c0"], { rMax: 2.4, sparkle: 0.3, oMin: 0.35, oMax: 0.9 }));
  s.vignette(0.42, "#050e18");
}

/* ------------------------------------------------------------------ */
/* 72 — The Ice Cream Mountain                                         */
/* ------------------------------------------------------------------ */

export function card72(s: Scene): void {
  const sky = s.lin([
    [0, "#4fc3e8"],
    [0.3, "#8fdcf0"],
    [0.58, "#d6f0e8"],
    [0.8, "#ffe6c8"],
    [1, "#ffd2b0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun
  s.add(s.halo(92, 112, 170, "#fff3b0", 0.85, 0.3));
  s.add(`<circle cx="92" cy="112" r="46" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffe98a"], [1, "#ffc94a"]], 92, 112, 48)}" filter="${s.glow(10, 2)}"/>`);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.2;
    s.add(strokePath(`M${f(92 + Math.cos(a) * 60)} ${f(112 + Math.sin(a) * 60)} L${f(92 + Math.cos(a) * 78)} ${f(112 + Math.sin(a) * 78)}`, "#ffe08a", 4, 'opacity="0.6"'));
  }
  s.add(
    cloud(486, 118, 200, "#ffffff", 0.9),
    cloud(420, 148, 120, "#fff6ea", 0.75),
    cloud(120, 232, 170, "#ffffff", 0.85),
    cloud(530, 268, 150, "#fff4e6", 0.8),
    cloud(64, 380, 120, "#fffaf0", 0.7),
    gull(410, 236, 0.62, "#5a7a9a", 0.6, 2.6),
    gull(452, 220, 0.46, "#5a7a9a", 0.55, 2.6),
  );

  // distant hills & tiny landscape
  s.add(
    ridge([[0, 610], [96, 574], [200, 596], [310, 566], [420, 594], [520, 570], [600, 588]], "#8fd8b8", 820, { opacity: 0.9 }),
    ridge([[0, 654], [120, 626], [250, 648], [390, 620], [510, 644], [600, 630]], "#68c08e", 820),
  );
  for (const [tx, ty, sc] of [[36, 636, 0.86], [556, 632, 0.9], [92, 650, 0.7], [500, 652, 0.72], [66, 606, 0.6], [540, 606, 0.62]] as const) {
    s.add(roundTree(tx, ty, 28 * sc, 20 * sc, "#7a5232", "#3fa06a", "#8fe0a0"));
  }
  // meadow foreground
  s.add(ridge([[0, 738], [120, 716], [250, 730], [380, 712], [500, 728], [600, 714]], s.lin([[0, "#7fd066"], [0.55, "#54b45c"], [1, "#2f8a54"]]), 820));
  s.add(ridge([[0, 782], [150, 766], [300, 780], [450, 762], [600, 776]], s.lin([[0, "#52b05a"], [1, "#277a4c"]]), 820));
  s.add(s.halo(305, 520, 300, "#fff0d0", 0.25, 0.5));

  // shadows at the base
  s.add(ellipse(306, 730, 258, 34, "#1f5a44", 'opacity="0.4"'));

  // --- bottom scoop: strawberry ---
  const berry = s.linAt([[0, "#ffc2d2"], [0.38, "#ff8fab"], [0.75, "#ee5f88"], [1, "#c93a6e"]], 170, 490, 380, 720);
  const berryBottom = s.linAt([[0, "#f0688f"], [0.6, "#d94a78"], [1, "#a82a5c"]], 0, 620, 0, 730);
  s.add(
    // drips
    `<path d="M172 652 C168 684 178 708 194 706 C210 704 208 678 214 660 Z" fill="${berryBottom}"/>`,
    `<path d="M432 642 C436 688 452 722 470 714 C486 706 472 668 468 640 Z" fill="${berryBottom}"/>`,
    `<path d="M312 662 C314 702 332 734 352 730 C372 726 356 690 356 660 Z" fill="${berryBottom}"/>`,
    // bottom ruffles
    ...[[188, 662, 52], [256, 682, 56], [330, 686, 58], [404, 678, 54], [462, 654, 46]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cx < 250 ? "#ef6b90" : cx > 420 ? "#d04876" : "#e85a84"}"/>`),
    `<ellipse cx="305" cy="590" rx="210" ry="106" fill="${berry}"/>`,
  );
  // strawberry texture: seeds & highlights & fruit chunks
  s.add(
    `<path d="M138 572 C160 520 216 492 280 486" fill="none" stroke="#ffe6ee" stroke-width="13" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M190 528 C214 508 244 500 268 500" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M418 610 C448 590 468 562 474 536" fill="none" stroke="#b02a5a" stroke-width="10" stroke-linecap="round" opacity="0.35"/>`,
  );
  {
    const rand = rng(7201);
    for (let i = 0; i < 24; i++) {
      const a = rand() * Math.PI * 2;
      const rr = Math.sqrt(rand()) * 0.8;
      const x = 305 + Math.cos(a) * 190 * rr;
      const y = 598 + Math.sin(a) * 88 * rr;
      if (y > 676) continue;
      s.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="2" ry="3.4" fill="#fff0d8" opacity="0.8" transform="rotate(${f(rand() * 180)} ${f(x)} ${f(y)})"/>`);
    }
  }
  // strawberry pieces pressed in
  s.add(
    `<path d="M190 610 C204 592 228 594 234 612 C238 630 216 646 198 640 C184 634 182 622 190 610 Z" fill="#d93a62"/><path d="M196 610 C206 600 220 602 224 612" fill="none" stroke="#ffb0c4" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M386 566 C402 550 428 556 432 574 C434 592 412 604 394 596 C380 588 378 578 386 566 Z" fill="#c92f5c"/><path d="M392 566 C402 558 416 560 420 570" fill="none" stroke="#ffb0c4" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`,
  );

  // wafer sticks poking from the bottom scoop
  const wafer = s.lin([[0, "#f6d9a0"], [1, "#c9863e"]]);
  s.add(
    `<g transform="translate(118 622) rotate(-132)"><rect x="0" y="-13" width="122" height="26" rx="13" fill="${wafer}"/><path d="M14 -12 L28 12 M38 -12 L52 12 M62 -12 L76 12 M86 -12 L100 12" stroke="#a8602a" stroke-width="4" opacity="0.65"/></g>`,
    `<g transform="translate(496 604) rotate(48)"><rect x="0" y="-13" width="126" height="26" rx="13" fill="${wafer}"/><path d="M14 -12 L28 12 M38 -12 L52 12 M62 -12 L76 12 M86 -12 L100 12" stroke="#a8602a" stroke-width="4" opacity="0.65"/></g>`,
  );

  // --- middle scoop: vanilla with chocolate drizzle ---
  const vanilla = s.linAt([[0, "#fffbe8"], [0.45, "#ffefc0"], [0.8, "#ffd98a"], [1, "#e8b05a"]], 170, 370, 420, 560);
  const choc = s.lin([[0, "#8a5230"], [1, "#5e321c"]]);
  s.add(
    `<path d="M200 508 C194 548 204 574 220 572 C236 570 232 540 240 520 Z" fill="#f2cf86"/>`,
    `<path d="M404 498 C410 546 424 576 442 568 C456 560 442 524 434 500 Z" fill="#e8bd74"/>`,
    `<path d="M292 512 C292 548 310 574 328 568 C344 562 332 532 334 508 Z" fill="#edc57c"/>`,
    [[214, 512, 46], [270, 534, 52], [344, 536, 54], [410, 514, 48], [456, 494, 38]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cx < 300 ? "#f8dfa4" : cx > 420 ? "#e8bd74" : "#f2d28c"}"/>`).join(""),
    `<ellipse cx="302" cy="452" rx="166" ry="92" fill="${vanilla}"/>`,
    // chocolate drizzle cap with drips
    `<path d="M152 430 C176 384 234 364 296 362 C360 360 430 390 452 432 C424 452 398 436 366 448 C330 462 298 436 264 448 C226 460 190 446 152 430 Z" fill="${choc}"/>`,
    `<path d="M220 444 C214 470 216 490 230 492 C244 494 244 468 246 446 Z" fill="#6a3a20"/>`,
    `<path d="M312 444 C312 476 322 500 338 496 C352 492 344 462 348 438 Z" fill="#6a3a20"/>`,
    `<path d="M398 438 C400 462 408 482 420 476 C432 470 424 452 424 432 Z" fill="#6a3a20"/>`,
    `<path d="M186 410 C210 384 252 372 288 372" fill="none" stroke="#c98a5a" stroke-width="8" stroke-linecap="round" opacity="0.55"/>`,
  );
  // rainbow sprinkles on the vanilla scoop
  {
    const rand = rng(7202);
    const colors = ["#ff6b8a", "#ffd166", "#4ecdc4", "#9b72f2", "#4f8ef7", "#ff9a4a", "#ffffff"];
    for (let i = 0; i < 22; i++) {
      const a = rand() * Math.PI * 2;
      const rr = Math.sqrt(rand()) * 0.84;
      const x = 302 + Math.cos(a) * 150 * rr;
      const y = 470 + Math.sin(a) * 75 * rr;
      if (y > 512 || y < 400) continue;
      const c = colors[i % colors.length];
      s.add(`<rect x="${f(x - 5)}" y="${f(y - 2)}" width="10" height="4" rx="2" fill="${c}" transform="rotate(${f(rand() * 180)} ${f(x)} ${f(y)})"/>`);
    }
  }

  // --- top scoop: mint chip ---
  const mint = s.linAt([[0, "#d8fbe8"], [0.4, "#a4efd2"], [0.78, "#66d0b4"], [1, "#3fa890"]], 220, 260, 380, 420);
  s.add(
    `<path d="M244 384 C240 412 250 432 264 430 C278 428 274 404 280 388 Z" fill="#8fe4cc"/>`,
    `<path d="M352 378 C354 410 366 432 380 426 C392 420 382 394 378 376 Z" fill="#58c2a8"/>`,
    [[252, 386, 34], [300, 400, 38], [348, 388, 36], [382, 370, 26]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cx < 290 ? "#a8f0d8" : "#7adcc4"}"/>`).join(""),
    `<ellipse cx="300" cy="330" rx="120" ry="78" fill="${mint}"/>`,
    `<path d="M204 318 C220 280 256 258 296 254" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round" opacity="0.55"/>`,
    // choc chips
    ...[
      [258, 336, -18], [330, 308, 22], [286, 372, 10], [356, 356, -16], [308, 288, -8], [232, 356, 24], [378, 324, 14], [274, 310, 30],
    ].map(([cx, cy, r]) => `<path d="M${cx - 7} ${cy + 2} C${cx - 8} ${cy - 6} ${cx + 4} ${cy - 9} ${cx + 7} ${cy - 2} C${cx + 9} ${cy + 6} ${cx - 2} ${cy + 8} ${cx - 7} ${cy + 2} Z" fill="#6a3a22" transform="rotate(${r} ${cx} ${cy})"/><path d="M${cx - 3} ${cy - 3} Q${cx} ${cy - 5} ${cx + 3} ${cy - 3}" fill="none" stroke="#a86a48" stroke-width="2" stroke-linecap="round" opacity="0.7"/>`),
    // mint leaf
    `<path d="M300 270 C310 248 332 244 344 252 C334 270 316 278 300 270 Z" fill="#3f9a6a"/><path d="M304 268 C316 262 328 256 340 254" fill="none" stroke="#8fe0b0" stroke-width="2.4" stroke-linecap="round"/>`,
  );

  // whipped cream swirl
  const cream = s.radAt([[0, "#ffffff"], [0.6, "#fffaf0"], [1, "#f6e2c2"]], 286, 214, 70);
  s.add(
    `<circle cx="262" cy="242" r="36" fill="${cream}"/>`,
    `<circle cx="338" cy="238" r="36" fill="${cream}"/>`,
    `<circle cx="300" cy="214" r="42" fill="${cream}"/>`,
    `<circle cx="300" cy="240" r="40" fill="${cream}"/>`,
    `<circle cx="300" cy="188" r="27" fill="#fffdf6"/>`,
    `<path d="M276 202 C286 188 310 184 326 194" fill="none" stroke="#f2dcc0" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M252 242 C262 228 280 222 294 224" fill="none" stroke="#f6e6d0" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
  );
  // cherry on top
  s.add(s.halo(298, 156, 76, "#ff5a6e", 0.4, 0.4));
  s.add(
    `<path d="M298 134 C300 112 312 96 330 88" fill="none" stroke="#4a8a3a" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M312 100 C324 86 344 82 356 88 C346 100 328 106 312 100 Z" fill="#4faa5a"/>`,
    `<path d="M314 98 C326 94 340 90 350 89" fill="none" stroke="#9fe0a0" stroke-width="2.2" stroke-linecap="round"/>`,
    `<circle cx="298" cy="154" r="28" fill="${s.radAt([[0, "#ff8a9a"], [0.45, "#f03a54"], [0.85, "#c2183a"], [1, "#8f0f2c"]], 288, 144, 40)}"/>`,
    `<ellipse cx="287" cy="143" rx="9" ry="6" fill="#ffffff" opacity="0.7" transform="rotate(-32 287 143)"/>`,
    `<circle cx="306" cy="162" r="4" fill="#ff9aa8" opacity="0.55"/>`,
  );
  s.add(sparkle(344, 130, 9, "#fff8dc", 0.95), sparkle(258, 132, 7, "#fff8dc", 0.9), sparkle(400, 236, 7, "#ffffff", 0.85));

  // giant spoon planted on the right
  s.add(
    `<g transform="rotate(16 512 630)">` +
      `<rect x="503" y="560" width="18" height="176" rx="9" fill="#cfd9e8"/>` +
      `<rect x="506" y="560" width="6" height="176" rx="3" fill="#ffffff" opacity="0.6"/>` +
      `<ellipse cx="512" cy="546" rx="30" ry="42" fill="#e6eef8"/>` +
      `<ellipse cx="512" cy="546" rx="22" ry="33" fill="#b9c8dc"/>` +
      `<path d="M494 530 C502 518 516 514 524 522" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>` +
      `<ellipse cx="512" cy="716" rx="18" ry="12" fill="#e6eef8"/>` +
      `</g>`,
  );

  // climbers & wafer ladder
  s.add(
    `<g stroke="#b87a3e" stroke-linecap="round" fill="none">` +
      `<path d="M144 738 L180 556" stroke-width="7"/><path d="M170 742 L206 560" stroke-width="7"/>` +
      `<path d="M150 716 L176 720 M155 690 L181 694 M160 664 L186 668 M165 638 L191 642 M170 612 L196 616 M174 586 L200 590" stroke-width="5"/>` +
      `</g>`,
    kid(158, 648, 0.82, "#ff6b6b", "#3f6fb5", "#4a2a1a", 2, "#ffd7b5", -8),
    kid(214, 552, 0.82, "#ffd166", "#2bb3a3", "#3a2418", 1),
    kid(408, 432, 0.86, "#4f8ef7", "#ff8fab", "#e8b04a", 3),
    kid(244, 302, 0.8, "#9b72f2", "#ffd166", "#4a2a1a", 2, "#ffd7b5", -10),
    kid(522, 742, 0.95, "#2bb3a3", "#f26b4e", "#3a2418", 3),
    // little spoon for the kid on the middle scoop
    `<g transform="rotate(-24 452 424)"><rect x="446" y="420" width="5" height="46" rx="2.5" fill="#cfd9e8"/><ellipse cx="448.5" cy="466" rx="10" ry="14" fill="#e6eef8"/></g>`,
  );
  // tiny flag near the cherry marking the summit
  s.add(
    `<path d="M300 126 L300 86" stroke="#7a5232" stroke-width="4" stroke-linecap="round"/>`,
    pennant(300, 86, 46, 28, "#ff6b6b", 1),
  );

  // foreground meadow details: flowers, grass, bunny cloud shape? keep flowers
  s.add(
    grassTuft(40, 782, 36, "#2a7a4c"),
    grassTuft(574, 788, 38, "#2a7a4c"),
    grassTuft(214, 796, 30, "#1f6a48"),
    grassTuft(420, 790, 32, "#1f6a48"),
    wildflower(72, 792, 52, 13, "#fff6e8", "#ffd166", "#2a7a4c", 7, -4),
    wildflower(122, 776, 40, 11, "#ff8fab", "#ffe08a", "#2a7a4c", 6, 4),
    wildflower(488, 784, 44, 12, "#ffd166", "#f08a4b", "#2a7a4c", 7, 3),
    wildflower(548, 792, 50, 13, "#c9b8ff", "#ffe08a", "#2a7a4c", 6, -4),
  );
  // sprinkles fallen on the grass & floating sparkles
  {
    const rand = rng(7203);
    const colors = ["#ff6b8a", "#ffd166", "#4ecdc4", "#9b72f2", "#4f8ef7", "#ffffff"];
    for (let i = 0; i < 20; i++) {
      const x = 30 + rand() * 540;
      const y = 742 + rand() * 48;
      const c = colors[i % colors.length];
      s.add(`<rect x="${f(x - 4.5)}" y="${f(y - 1.8)}" width="9" height="3.6" rx="1.8" fill="${c}" transform="rotate(${f(rand() * 180)} ${f(x)} ${f(y)})"/>`);
    }
  }
  s.add(sparkle(400, 120, 7, "#fff", 0.9), sparkle(200, 180, 6, "#fff8dc", 0.85), sparkle(524, 340, 6, "#fff", 0.85), sparkle(100, 470, 6, "#fff8dc", 0.85), sparkle(486, 470, 6, "#fff8dc", 0.85));
  s.vignette(0.16, "#3a1e48");
}

/* ------------------------------------------------------------------ */
/* 73 — The Toy Shop at Midnight                                       */
/* ------------------------------------------------------------------ */

function crenelD(x0: number, x1: number, yTop: number, yBot: number, n: number, th = 15): string {
  const tw = (x1 - x0) / (2 * n - 1);
  let d = `M${f(x0)} ${f(yBot)} L${f(x0)} ${f(yTop)}`;
  for (let i = 0; i < n; i++) {
    const a = x0 + 2 * i * tw;
    const b = a + tw;
    d += ` L${f(a)} ${f(yTop - th)} L${f(b)} ${f(yTop - th)} L${f(b)} ${f(yTop)}`;
  }
  d += ` L${f(x1)} ${f(yBot)} Z`;
  return d;
}

export function card73(s: Scene): void {
  const wall = s.lin([
    [0, "#1c1038"],
    [0.4, "#34205c"],
    [0.75, "#472a6e"],
    [1, "#2a1748"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // faint wallpaper stars
  s.add(scatter(7301, 46, [0, 0, 600, 650], ["#6a4a9a", "#7a55a8", "#8a60b0"], 1.2, 3.2, 0.3, 0.55));

  // floor
  s.add(
    `<rect x="0" y="654" width="600" height="146" fill="${s.lin([[0, "#8a5230"], [0.45, "#6a3a26"], [1, "#3a1e22"]])}"/>`,
    `<rect x="0" y="650" width="600" height="12" fill="#2a1632"/>`,
    `<rect x="0" y="650" width="600" height="4" fill="#b07a3e" opacity="0.6"/>`,
  );
  for (const [y, o] of [[690, 0.35], [732, 0.32], [778, 0.3]] as const) {
    s.add(strokePath(`M0 ${y} L600 ${y}`, "#3a1e1e", 3, `opacity="${o}"`));
  }
  s.add(strokePath("M240 660 L150 800 M360 660 L450 800 M120 660 L30 790 M480 660 L570 790", "#3a1e1e", 2.4, 'opacity="0.35"'));
  // oval rug
  s.add(
    ellipse(300, 742, 244, 58, "#4b2456", 'opacity="0.85"'),
    ellipse(300, 742, 244, 58, "none", 'stroke="#e8b06a" stroke-width="5" opacity="0.65"'),
    ellipse(300, 742, 208, 46, "none", 'stroke="#c77dff" stroke-width="3" stroke-dasharray="10 12" opacity="0.6"'),
  );

  // arched midnight window
  s.add(
    `<path d="M268 344 L268 168 A112 112 0 0 1 492 168 L492 344 Z" fill="#1a0f36"/>`,
    `<path d="M276 338 L276 168 A104 104 0 0 1 484 168 L484 338 Z" fill="#c98a4a"/>`,
    `<path d="M286 330 L286 170 A94 94 0 0 1 474 170 L474 330 Z" fill="${s.lin([[0, "#081238"], [0.55, "#122a66"], [1, "#2a4a8a"]])}"/>`,
  );
  // night sky in window
  s.add(s.halo(418, 142, 72, "#ffe9a8", 0.5, 0.4));
  s.add(crescent(418, 142, 26, "#ffe9a8", -24));
  s.add(scatter(7302, 22, [296, 88, 464, 320], ["#fff6dc", "#ffe9a8", "#cfe6ff"], 1, 2.6, 0.5, 0.95));
  s.add(
    sparkle(336, 122, 6, "#fff6dc", 0.95), sparkle(446, 214, 5, "#ffe9a8", 0.9), sparkle(314, 250, 5, "#fff", 0.85),
    strokePath("M380 86 L380 330 M292 208 L468 208 M292 270 L468 270 M380 170 L316 110 M380 170 L444 110 M380 170 L380 80", "#c98a4a", 5, 'opacity="0.85"'),
    `<rect x="256" y="334" width="248" height="18" rx="6" fill="#d99a58"/><rect x="256" y="334" width="248" height="5" rx="2.5" fill="#ffe0a8" opacity="0.65"/>`,
    `<path d="M268 352 L268 370 L492 370 L492 352 Z" fill="#2a1748" opacity="0.5"/>`,
  );
  // tiny curtains at window edges
  s.add(
    `<path d="M280 170 C300 196 300 250 290 300 C280 280 274 240 276 200 Z" fill="#7a2a66" opacity="0.85"/>`,
    `<path d="M480 170 C460 196 460 250 470 300 C480 280 486 240 484 200 Z" fill="#7a2a66" opacity="0.85"/>`,
  );

  // wall clock showing midnight
  s.add(s.halo(126, 152, 86, "#ffe9b0", 0.28, 0.45));
  s.add(`<circle cx="126" cy="152" r="58" fill="#3a2050"/><circle cx="126" cy="152" r="58" fill="none" stroke="#c77dff" stroke-width="4" opacity="0.5"/>`);
  s.add(gear(126, 152, 66, 12, "#6a4a9a", "#2a1748", 8, 0.55));
  s.add(clockDial(s, 126, 152, 48, "#fff2d8", "#c98a3c", "#3a2248", 0, 0, { ticks: 12, major: 3 }));
  s.add(`<circle cx="126" cy="212" r="6" fill="#c98a3c"/><rect x="123" y="214" width="6" height="22" rx="3" fill="#c98a3c"/><circle cx="126" cy="240" r="10" fill="#f0c060"/>`);

  // bunting & string lights
  for (const [x, y, c] of [[22, 66, "#ff6b7a"], [56, 78, "#ffd166"], [90, 86, "#4ecdc4"], [124, 90, "#9b72f2"], [158, 90, "#4f8ef7"], [192, 86, "#ff9a4a"], [226, 78, "#ff6b7a"], [260, 66, "#4ecdc4"]] as const) {
    s.add(`<path d="M${x - 16} ${y} L${x + 16} ${y} L${x} ${y + 30} Z" fill="${c}"/>`);
  }
  s.add(strokePath("M0 58 Q140 100 280 56", "#d8b070", 3.4));
  s.add(strokePath("M520 54 Q560 72 604 58", "#d8b070", 3.4));
  for (const [lx, ly, lc] of [[534, 72, "#ffe08a"], [562, 78, "#ff9fb8"], [590, 72, "#8fe0e0"]] as const) {
    s.add(s.halo(lx, ly + 12, 26, lc, 0.55, 0.4), `<circle cx="${lx}" cy="${ly + 12}" r="8" fill="${lc}"/>`);
  }

  // hanging lamp
  s.add(
    `<path d="M204 0 L204 74" stroke="#120c26" stroke-width="4"/>`,
    `<path d="M176 110 C180 86 192 74 204 74 C216 74 228 86 232 110 Z" fill="${s.lin([[0, "#ff9a7a"], [1, "#e8556a"]])}"/>`,
    `<ellipse cx="204" cy="110" rx="28" ry="7" fill="#ffd166"/>`,
    `<circle cx="204" cy="116" r="11" fill="#fff6c8" filter="${s.glow(6, 2)}"/>`,
  );
  s.add(`<path d="M176 110 C150 200 110 340 60 700 L350 700 C300 340 258 200 232 110 Z" fill="${s.lin([[0, "#ffe9a8", 0.22], [1, "#ffe9a8", 0]])}"/>`);

  // shelves with quiet toys
  for (const side of [0, 1]) {
    const sx = side === 0 ? 8 : 492;
    s.add(`<rect x="${sx}" y="256" width="100" height="408" rx="8" fill="#2a163e"/><rect x="${sx + 5}" y="262" width="90" height="396" rx="5" fill="#3c2156"/>`);
    for (const sy of [340, 456, 566]) {
      s.add(`<rect x="${sx - 3}" y="${sy}" width="106" height="12" rx="5" fill="#a8683a"/><rect x="${sx - 3}" y="${sy}" width="106" height="4" rx="2" fill="#e0a868" opacity="0.7"/>`);
    }
  }
  // shelf toys: left
  s.add(
    // rocket
    `<g transform="translate(40 340)"><path d="M0 -62 C18 -42 20 -12 12 0 L-12 0 C-20 -12 -18 -42 0 -62 Z" fill="#e6eef8"/><path d="M0 -62 C8 -50 12 -38 12 0 L-12 0 C-12 -38 -8 -50 0 -62 Z" fill="#c4d2e4"/><circle cx="0" cy="-22" r="7" fill="#4f8ef7"/><path d="M-12 -8 L-24 4 L-12 4 Z" fill="#ff6b6b"/><path d="M12 -8 L24 4 L12 4 Z" fill="#ff6b6b"/></g>`,
    // stacking rings
    `<g transform="translate(76 340)"><rect x="-4" y="-34" width="8" height="34" rx="4" fill="#d9a86a"/><ellipse cx="0" cy="-4" rx="24" ry="8" fill="#4ecdc4"/><ellipse cx="0" cy="-12" rx="19" ry="7" fill="#ffd166"/><ellipse cx="0" cy="-20" rx="14" ry="6" fill="#ff6b7a"/><circle cx="0" cy="-34" r="6" fill="#9b72f2"/></g>`,
    // jack-in-box
    `<g transform="translate(56 456)"><rect x="-22" y="-26" width="44" height="26" rx="4" fill="#ffd166"/><path d="M-22 -26 L0 -38 L22 -26 Z" fill="#ff6b7a"/><path d="M0 -26 C-8 -42 8 -46 4 -58" fill="none" stroke="#c9d6e2" stroke-width="3"/><circle cx="4" cy="-64" r="9" fill="#fff3e0"/><path d="M-4 -66 L10 -72 L6 -58 Z" fill="#9b72f2"/><circle cx="2" cy="-64" r="1.3" fill="#2a1c3a"/><circle cx="7" cy="-64" r="1.3" fill="#2a1c3a"/></g>`,
    // blocks & ball
    `<g transform="translate(46 566)"><rect x="-18" y="-22" width="22" height="22" rx="4" fill="#4f8ef7"/><rect x="6" y="-22" width="22" height="22" rx="4" fill="#ff9a4a"/><rect x="-6" y="-44" width="22" height="22" rx="4" fill="#4ecdc4"/><circle cx="-8" cy="-32" r="4" fill="#fff6dc"/><path d="M14 -12 L20 -20 L26 -12 L20 -4 Z" fill="#fff6dc"/></g>`,
    // jack-in-box / doll left bottom
    `<g transform="translate(72 566)"><circle cx="0" cy="-20" r="17" fill="#ffb3c8"/><path d="M-17 -20 C-17 -40 17 -40 17 -20 C8 -30 -8 -30 -17 -20 Z" fill="#7a4a3a"/><circle cx="-5" cy="-19" r="2" fill="#2a1c3a"/><circle cx="5" cy="-19" r="2" fill="#2a1c3a"/><path d="M-3 -14 Q0 -11 3 -14" fill="none" stroke="#b5554a" stroke-width="1.6"/></g>`,
  );
  // shelf toys: right
  s.add(
    // toy train
    `<g transform="translate(542 340)"><rect x="-30" y="-22" width="36" height="20" rx="5" fill="#ff6b7a"/><rect x="8" y="-30" width="20" height="28" rx="4" fill="#4f8ef7"/><rect x="-22" y="-30" width="14" height="12" rx="3" fill="#ffd166"/><circle cx="-18" cy="0" r="7" fill="#2a1c3a"/><circle cx="-18" cy="0" r="3" fill="#c9d6e2"/><circle cx="0" cy="0" r="7" fill="#2a1c3a"/><circle cx="0" cy="0" r="3" fill="#c9d6e2"/><circle cx="20" cy="0" r="7" fill="#2a1c3a"/><circle cx="20" cy="0" r="3" fill="#c9d6e2"/></g>`,
    // nesting doll
    `<g transform="translate(524 456)"><path d="M-15 0 C-20 -16 -18 -32 0 -38 C18 -32 20 -16 15 0 Z" fill="#e8556a"/><circle cx="0" cy="-36" r="12" fill="#ffd9bc"/><path d="M-12 -38 C-10 -52 10 -52 12 -38 C6 -44 -6 -44 -12 -38 Z" fill="#ffd166"/><circle cx="-4" cy="-35" r="1.5" fill="#2a2030"/><circle cx="4" cy="-35" r="1.5" fill="#2a2030"/><circle cx="0" cy="-20" r="5" fill="#ffd166"/></g>`,
    // robot toy
    `<g transform="translate(552 462)"><rect x="-16" y="-28" width="32" height="28" rx="6" fill="#4ecdc4"/><rect x="-11" y="-46" width="22" height="18" rx="5" fill="#8fe6de"/><circle cx="-5" cy="-37" r="2.4" fill="#2a1c3a"/><circle cx="5" cy="-37" r="2.4" fill="#2a1c3a"/><path d="M0 -46 L0 -54" stroke="#c9d6e2" stroke-width="2.4"/><circle cx="0" cy="-55" r="3" fill="#ff6b7a"/></g>`,
    // teddy left small
    `<g transform="translate(536 566)"><circle cx="-13" cy="-44" r="7" fill="#c98a52"/><circle cx="13" cy="-44" r="7" fill="#c98a52"/><ellipse cx="0" cy="-16" rx="18" ry="18" fill="#c98a52"/><ellipse cx="0" cy="-13" rx="10" ry="10" fill="#ffe6c0"/><circle cx="0" cy="-38" r="15" fill="#d99a5e"/><circle cx="-5" cy="-40" r="1.8" fill="#2a1c2a"/><circle cx="5" cy="-40" r="1.8" fill="#2a1c2a"/><ellipse cx="0" cy="-34" rx="6" ry="4.4" fill="#ffe6c0"/><circle cx="0" cy="-35" r="2" fill="#3a2020"/></g>`,
    // spinning tops & ball right bottom
    `<g transform="translate(558 566)"><path d="M-14 -18 C-18 0 0 8 0 8 C0 8 18 0 14 -18 Z" fill="#9b72f2"/><path d="M-14 -18 C-8 -8 8 -8 14 -18 Z" fill="#ffd166"/><rect x="-3" y="-34" width="6" height="16" rx="3" fill="#d9a86a"/><circle cx="0" cy="-35" r="5" fill="#4ecdc4"/></g>`,
  );

  // shadows on floor
  s.add(
    ellipse(204, 640, 74, 16, "#1a0c26", 'opacity="0.5"'),
    ellipse(330, 640, 60, 14, "#1a0c26", 'opacity="0.5"'),
    ellipse(448, 638, 56, 13, "#1a0c26", 'opacity="0.5"'),
  );

  // TEDDY BEAR dancing with party hat
  const fur = s.linAt([[0, "#f0b878"], [0.55, "#d09050"], [1, "#a86838"]], 170, 440, 240, 640);
  const teddy = `<g transform="translate(200 636)">` +
    // legs
    `<ellipse cx="-24" cy="-16" rx="21" ry="20" fill="#b8783e"/><ellipse cx="24" cy="-16" rx="21" ry="20" fill="#a86838"/>` +
    `<ellipse cx="-24" cy="-14" rx="13" ry="12" fill="#f2d2a2"/><ellipse cx="24" cy="-14" rx="13" ry="12" fill="#f2d2a2"/>` +
    // arms up
    `<path d="M-38 -88 C-60 -104 -72 -124 -68 -146" fill="none" stroke="#b8783e" stroke-width="19" stroke-linecap="round"/>` +
    `<circle cx="-68" cy="-148" r="13" fill="#f0b878"/><circle cx="-68" cy="-148" r="7" fill="#f2d2a2"/>` +
    `<path d="M38 -88 C58 -100 72 -120 78 -138" fill="none" stroke="#a86838" stroke-width="19" stroke-linecap="round"/>` +
    `<circle cx="79" cy="-140" r="13" fill="#e0a060"/><circle cx="79" cy="-140" r="7" fill="#f2d2a2"/>` +
    // body
    `<ellipse cx="0" cy="-64" rx="45" ry="50" fill="${fur}"/>` +
    `<ellipse cx="0" cy="-58" rx="29" ry="33" fill="#ffe6c0"/>` +
    `<path d="M-22 -78 C-12 -70 12 -70 22 -78" fill="none" stroke="#e8c090" stroke-width="3" opacity="0.6"/>` +
    // ears
    `<circle cx="-33" cy="-172" r="16" fill="#d09050"/><circle cx="33" cy="-172" r="16" fill="#b8783e"/>` +
    `<circle cx="-33" cy="-172" r="8.5" fill="#ffd6a8"/><circle cx="33" cy="-172" r="8.5" fill="#ffd6a8"/>` +
    // head
    `<circle cx="0" cy="-140" r="41" fill="${s.lin([[0, "#f0b878"], [1, "#cc8a4c"]])}"/>` +
    `<ellipse cx="0" cy="-128" rx="20" ry="15" fill="#ffe6c0"/>` +
    `<ellipse cx="0" cy="-135" rx="9" ry="6.4" fill="#4a2a1c"/>` +
    `<path d="M0 -129 L0 -124 M-8 -122 Q0 -115 8 -122" fill="none" stroke="#5a3320" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="-16" cy="-148" r="4.6" fill="#2a1c2a"/><circle cx="16" cy="-148" r="4.6" fill="#2a1c2a"/>` +
    `<circle cx="-14.8" cy="-149.4" r="1.5" fill="#fff"/><circle cx="17.2" cy="-149.4" r="1.5" fill="#fff"/>` +
    `<circle cx="-26" cy="-132" r="6.5" fill="#ff9a8a" opacity="0.55"/><circle cx="26" cy="-132" r="6.5" fill="#ff9a8a" opacity="0.55"/>` +
    // party hat
    `<path d="M-24 -174 L24 -174 L2 -228 Z" fill="#ff6b7a"/>` +
    `<path d="M-17 -190 L19 -190 L13 -202 L-11 -202 Z" fill="#ffd166"/>` +
    `<path d="M-9 -212 L11 -212 L4 -226 Z" fill="#4ecdc4"/>` +
    `<ellipse cx="0" cy="-174" rx="25" ry="6" fill="#ffd166"/><circle cx="2" cy="-230" r="7" fill="#fff3cf" filter="${s.glow(3, 1)}"/>` +
    `</g>`;
  s.add(teddy);

  // TIN ROBOT with balloon
  const tin = s.linAt([[0, "#a8f0e8"], [0.45, "#5fc8c8"], [1, "#2f8a96"]], 294, 490, 370, 632);
  const robot = `<g transform="translate(332 636)">` +
    // legs
    `<rect x="-32" y="-38" width="18" height="38" rx="7" fill="#3a8a96"/><rect x="14" y="-38" width="18" height="38" rx="7" fill="#2f7886"/>` +
    `<rect x="-42" y="-12" width="30" height="14" rx="6" fill="#d9e4ee"/><rect x="12" y="-12" width="30" height="14" rx="6" fill="#c4d2e0"/>` +
    // balloon string + balloon
    `<path d="M66 -78 C94 -118 66 -178 96 -240" fill="none" stroke="#fff3e0" stroke-width="2.6" opacity="0.8"/>` +
    s.halo(98, -268, 58, "#ff9a9a", 0.35, 0.4) +
    `<ellipse cx="98" cy="-272" rx="33" ry="40" fill="${s.radAt([[0, "#ff9fb0"], [0.55, "#ff6b7a"], [1, "#d93e5a"]], 88, -286, 56)}"/>` +
    `<ellipse cx="86" cy="-286" rx="9" ry="14" fill="#fff" opacity="0.45" transform="rotate(-28 86 -286)"/>` +
    `<path d="M92 -234 L104 -234 L98 -224 Z" fill="#c93850"/>` +
    // arms up
    `<path d="M-40 -98 C-62 -110 -76 -134 -72 -158" fill="none" stroke="#4aaab0" stroke-width="15" stroke-linecap="round"/>` +
    `<circle cx="-72" cy="-160" r="11" fill="#d9e4ee"/><circle cx="-72" cy="-160" r="4.5" fill="#ffd166"/>` +
    `<path d="M40 -98 C58 -102 68 -94 66 -78" fill="none" stroke="#3a8a96" stroke-width="15" stroke-linecap="round"/>` +
    `<circle cx="66" cy="-76" r="11" fill="#c4d2e0"/>` +
    // body
    `<rect x="-42" y="-118" width="84" height="88" rx="17" fill="${tin}"/>` +
    `<rect x="-42" y="-118" width="84" height="88" rx="17" fill="none" stroke="#1f5f6a" stroke-width="3" opacity="0.5"/>` +
    `<rect x="-26" y="-104" width="52" height="46" rx="9" fill="#0f2a3a"/>` +
    `<circle cx="-13" cy="-88" r="8" fill="#ffd166"/><circle cx="13" cy="-88" r="8" fill="#ff8fab"/><circle cx="0" cy="-70" r="6" fill="#8fe6de"/>` +
    `<path d="M-16 -86 L-4 -82 M4 -82 L16 -86" stroke="#7a6a3a" stroke-width="2" opacity="0.6"/>` +
    `<circle cx="-34" cy="-110" r="3.6" fill="#d9e4ee"/><circle cx="34" cy="-110" r="3.6" fill="#d9e4ee"/><circle cx="-34" cy="-38" r="3.6" fill="#d9e4ee"/><circle cx="34" cy="-38" r="3.6" fill="#d9e4ee"/>` +
    // head
    `<rect x="-32" y="-172" width="64" height="54" rx="15" fill="${s.lin([[0, "#a8f0e8"], [1, "#4fb0b8"]])}"/>` +
    `<rect x="-24" y="-160" width="48" height="27" rx="11" fill="#0d2234"/>` +
    `<circle cx="-11" cy="-147" r="6" fill="#ffe066" filter="${s.glow(3, 1)}"/><circle cx="11" cy="-147" r="6" fill="#ffe066" filter="${s.glow(3, 1)}"/>` +
    `<circle cx="-9.5" cy="-148.5" r="1.8" fill="#fff"/><circle cx="12.5" cy="-148.5" r="1.8" fill="#fff"/>` +
    `<path d="M-8 -139 Q0 -133 8 -139" fill="none" stroke="#7fe0d8" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="-34" cy="-146" r="7" fill="#d9e4ee"/><circle cx="34" cy="-146" r="7" fill="#c4d2e0"/>` +
    `<path d="M0 -172 L0 -190" stroke="#c4d2e0" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-194" r="7" fill="#ff6b7a" filter="${s.glow(4, 1)}"/>` +
    `</g>`;
  s.add(robot);

  // DOLL in a party dress
  const doll = `<g transform="translate(448 634)">` +
    // legs & shoes
    `<rect x="-15" y="-30" width="9" height="30" rx="4.5" fill="#fff3e0"/><rect x="6" y="-30" width="9" height="30" rx="4.5" fill="#fff3e0"/>` +
    `<path d="M-15 -22 L-6 -22 M-15 -14 L-6 -14 M6 -22 L15 -22 M6 -14 L15 -14" stroke="#e8556a" stroke-width="3"/>` +
    `<ellipse cx="-13" cy="-2" rx="11" ry="5" fill="#7a3a8a"/><ellipse cx="13" cy="-2" rx="11" ry="5" fill="#7a3a8a"/>` +
    // arms
    `<path d="M12 -74 C24 -84 32 -98 36 -112" fill="none" stroke="#ffd9bc" stroke-width="8" stroke-linecap="round"/>` +
    `<circle cx="36" cy="-114" r="6" fill="#ffd9bc"/>` +
    `<circle cx="10" cy="-76" r="9" fill="#ff9ab8"/>` +
    `<path d="M-12 -74 C-26 -68 -32 -54 -28 -42" fill="none" stroke="#ffd9bc" stroke-width="8" stroke-linecap="round"/>` +
    `<circle cx="-28" cy="-40" r="6" fill="#ffd9bc"/>` +
    `<circle cx="-10" cy="-76" r="9" fill="#ff9ab8"/>` +
    // dress
    `<path d="M-14 -80 C-30 -52 -42 -20 -46 4 C-22 18 22 18 46 4 C42 -20 30 -52 14 -80 Z" fill="${s.lin([[0, "#ffb3c8"], [0.55, "#ff7ea8"], [1, "#d94a86"]])}"/>` +
    `<path d="M-46 4 C-34 18 34 18 46 4 L42 -4 C28 8 -28 8 -42 -4 Z" fill="#fff0f4"/>` +
    `<path d="M-18 -56 C-26 -36 -32 -18 -34 0 M18 -56 C26 -36 32 -18 34 0" fill="none" stroke="#ffd6e2" stroke-width="4" opacity="0.5"/>` +
    `<path d="M-30 -2 C-20 6 20 6 30 -2" fill="none" stroke="#ffd166" stroke-width="5" opacity="0.8"/>` +
    `<circle cx="0" cy="-56" r="7" fill="#ffd166"/><circle cx="0" cy="-56" r="3" fill="#fff3cf"/>` +
    // head
    `<circle cx="0" cy="-108" r="26" fill="#ffd9bc"/>` +
    `<path d="M-27 -112 C-30 -134 -8 -146 12 -138 C26 -132 30 -118 26 -106 C14 -122 -10 -124 -27 -112 Z" fill="#ffd166"/>` +
    `<circle cx="-27" cy="-118" r="13" fill="#ffd166"/><circle cx="27" cy="-118" r="13" fill="#ffd166"/>` +
    `<path d="M-30 -122 C-24 -128 -18 -124 -20 -116 M30 -122 C24 -128 18 -124 20 -116" fill="none" stroke="#e8a83a" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="-9" cy="-108" r="3.4" fill="#3a2440"/><circle cx="9" cy="-108" r="3.4" fill="#3a2440"/>` +
    `<circle cx="-8" cy="-109.4" r="1.2" fill="#fff"/><circle cx="10" cy="-109.4" r="1.2" fill="#fff"/>` +
    `<path d="M-10 -102 L-6 -105 M10 -102 L6 -105" stroke="#3a2440" stroke-width="1.6" stroke-linecap="round"/>` +
    `<path d="M-4 -98 Q0 -93 4 -98" fill="none" stroke="#d94a6a" stroke-width="2.4" stroke-linecap="round"/>` +
    `<circle cx="-17" cy="-100" r="5.5" fill="#ff9a9a" opacity="0.55"/><circle cx="17" cy="-100" r="5.5" fill="#ff9a9a" opacity="0.55"/>` +
    // tiny party crown
    `<path d="M-12 -134 L-14 -148 L-5 -140 L0 -152 L5 -140 L14 -148 L12 -134 Z" fill="#ffd166"/>` +
    `</g>`;
  s.add(doll);
  s.add(sparkle(408, 470, 6, "#fff6dc", 0.9), sparkle(476, 508, 5, "#ffe9a8", 0.85), sparkle(156, 470, 6, "#ffe9a8", 0.85));

  // confetti & streamers
  {
    const rand = rng(7303);
    const colors = ["#ff6b7a", "#ffd166", "#4ecdc4", "#9b72f2", "#4f8ef7", "#ff9a4a", "#fff3e0", "#ff9ab8"];
    for (let i = 0; i < 46; i++) {
      const x = 16 + rand() * 568;
      const y = 36 + rand() * 590;
      const c = colors[i % colors.length];
      if (i % 3 === 0) {
        s.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(2.4 + rand() * 3.4)}" fill="${c}" opacity="0.85"/>`);
      } else {
        s.add(`<rect x="${f(x - 4)}" y="${f(y - 2)}" width="${f(7 + rand() * 4)}" height="${f(4 + rand() * 2)}" rx="1.6" fill="${c}" transform="rotate(${f(rand() * 180)} ${f(x)} ${f(y)})" opacity="0.88"/>`);
      }
    }
  }
  s.add(
    strokePath("M96 200 C128 236 78 280 112 320 C140 350 100 392 128 430", "#ff9ab8", 4, 'opacity="0.75"'),
    strokePath("M504 190 C532 224 490 266 520 300 C546 330 512 366 536 400", "#8fe0e0", 4, 'opacity="0.7"'),
    strokePath("M286 150 C312 174 276 206 300 236", "#ffd166", 4, 'opacity="0.75"'),
  );
  // music notes floating
  s.add(
    note(110, 430, 0.62, "#ffe08a", { type: "eighth", rot: -12 }),
    note(556, 420, 0.58, "#8fe0e0", { type: "beamed", rot: 8 }),
    note(396, 410, 0.52, "#ff9fb8", { type: "single", rot: 14 }),
    note(280, 380, 0.48, "#fff3cf", { type: "eighth", rot: -6 }),
  );

  // foreground toys: spinning top, drum, blocks
  s.add(
    `<g transform="translate(108 748)">` +
      `<ellipse cx="0" cy="18" rx="34" ry="8" fill="#1a0c26" opacity="0.5"/>` +
      `<path d="M-26 -18 C-32 0 -6 14 0 22 C6 14 32 0 26 -18 Z" fill="${s.lin([[0, "#ff9a4a"], [0.5, "#ffd166"], [1, "#ff6b7a"]])}"/>` +
      `<path d="M-26 -18 C-14 -8 14 -8 26 -18 C18 -26 -18 -26 -26 -18 Z" fill="#9b72f2"/>` +
      `<ellipse cx="0" cy="-20" rx="26" ry="7" fill="#c8a8ff"/>` +
      `<rect x="-3.5" y="-44" width="7" height="22" rx="3.5" fill="#e8b06a"/><circle cx="0" cy="-46" r="6" fill="#4ecdc4"/>` +
      `<path d="M-40 -30 C-46 -18 -44 -6 -38 0 M40 -30 C46 -18 44 -6 38 0" fill="none" stroke="#fff3cf" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
    `<g transform="translate(300 762)">` +
      `<ellipse cx="0" cy="16" rx="54" ry="12" fill="#1a0c26" opacity="0.5"/>` +
      `<path d="M-46 -24 L46 -24 L40 10 C22 18 -22 18 -40 10 Z" fill="#e8556a"/>` +
      `<ellipse cx="0" cy="-24" rx="46" ry="13" fill="#fff0d8"/><ellipse cx="0" cy="-24" rx="38" ry="9" fill="#ffb3c8"/>` +
      `<path d="M-44 -14 L-34 -6 L-22 -16 L-10 -6 L2 -16 L14 -6 L26 -16 L38 -6 L44 -14" fill="none" stroke="#ffd166" stroke-width="4" stroke-linejoin="round"/>` +
      `<path d="M-30 -44 L-8 -30 M30 -44 L8 -30" stroke="#d9a86a" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="-31" cy="-45" r="5" fill="#ffd166"/><circle cx="31" cy="-45" r="5" fill="#ffd166"/>` +
      `</g>`,
    `<g transform="translate(478 756)">` +
      `<ellipse cx="0" cy="16" rx="48" ry="10" fill="#1a0c26" opacity="0.5"/>` +
      `<rect x="-38" y="-26" width="34" height="34" rx="6" fill="#4f8ef7"/><rect x="2" y="-26" width="34" height="34" rx="6" fill="#ffb703"/>` +
      `<rect x="-18" y="-54" width="34" height="34" rx="6" fill="#4ecdc4"/>` +
      `<path d="M-20 -38 L-6 -32 L-4 -46 L-18 -50 Z" fill="#fff0d8"/>` +
      `<path d="M9 -12 C9 -22 29 -22 29 -12 C29 -4 9 -4 9 -12 Z" fill="#ff6b7a"/><circle cx="19" cy="-13" r="5" fill="#fff0d8"/>` +
      `<circle cx="-21" cy="-9" r="5" fill="#ffd166"/>` +
      `</g>`,
    `<ellipse cx="548" cy="744" rx="24" ry="24" fill="${s.radAt([[0, "#ffe08a"], [0.6, "#ff9a4a"], [1, "#d94a5a"]], 540, 736, 32)}"/>` +
      `<path d="M528 744 C540 736 556 736 568 744" fill="none" stroke="#fff3cf" stroke-width="5" opacity="0.8"/>`,
  );
  // fairy dust
  s.add(dust(7304, 30, [120, 360], [520, 560], 120, ["#ffe9a8", "#ffd1e8", "#c8f0ff"], { rMax: 2.4, sparkle: 0.4, oMin: 0.4, oMax: 0.9 }));
  s.add(s.halo(204, 560, 160, "#ffcf6b", 0.18, 0.45));
  s.vignette(0.4, "#0c0620");
}

/* ------------------------------------------------------------------ */
/* 74 — The Gigantic Sandcastle                                        */
/* ------------------------------------------------------------------ */

export function card74(s: Scene): void {
  const sky = s.lin([
    [0, "#2c2266"],
    [0.26, "#683472"],
    [0.5, "#c0526c"],
    [0.7, "#f07e56"],
    [0.86, "#ffb262"],
    [1, "#ffd88a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // setting sun
  s.add(s.halo(424, 456, 250, "#ffe0a0", 0.75, 0.32));
  s.add(`<circle cx="424" cy="456" r="62" fill="${s.radAt([[0, "#fffbe4"], [0.5, "#ffe69a"], [0.85, "#ffb95a"], [1, "#ff9a4a"]], 424, 456, 64)}" filter="${s.glow(14, 2)}"/>`);
  s.add(
    lightShaft(s, [[424, 456], [120, 60], [10, 90]], "#ffe0a8", 0.16, 16),
    cloud(110, 176, 210, "#8f4a86", 0.42),
    cloud(492, 120, 190, "#a35888", 0.4),
    cloud(512, 288, 180, "#f0806a", 0.55),
    cloud(132, 330, 180, "#d96a72", 0.48),
    cloud(330, 218, 160, "#ffbc98", 0.5),
    gull(210, 150, 0.62, "#5a2a5a", 0.6, 2.8),
    gull(252, 132, 0.46, "#5a2a5a", 0.55, 2.8),
    gull(496, 220, 0.5, "#ffe6d0", 0.8, 2.8),
  );

  // sea band & horizon
  s.add(`<rect x="0" y="470" width="600" height="140" fill="${s.lin([[0, "#6a5a9a"], [0.18, "#3a6a94"], [0.55, "#1f567e"], [1, "#17446a"]])}"/>`);
  s.add(`<rect x="0" y="468" width="600" height="5" fill="#ffe0a8" opacity="0.65"/>`);
  const sunRefl = s.lin([[0, "#ffe9a8", 0.9], [1, "#ff9a5a", 0.1]]);
  for (const [x, y, rx, ry, o] of [[424, 484, 62, 4.4, 0.85], [420, 500, 44, 4.4, 0.72], [428, 518, 58, 4.8, 0.6], [422, 540, 38, 4.4, 0.5], [418, 564, 48, 5, 0.34]] as const) {
    s.add(ellipse(x, y, rx, ry, sunRefl, `opacity="${o}"`));
  }
  s.add(strokePath("M300 492 Q340 486 380 492 M456 508 Q496 500 540 508 M250 520 Q300 512 350 520 M470 546 Q520 538 570 546", "#9fc8e0", 3, 'opacity="0.4"'));
  // distant island silhouette
  s.add(`<path d="M-10 470 C20 448 54 448 78 462 C100 452 128 456 146 470 Z" fill="#3a2a68" opacity="0.8"/>`);

  // beach sand
  const sand = s.lin([[0, "#ffd79a"], [0.4, "#f2bc74"], [0.75, "#d09252"], [1, "#9a6038"]]);
  s.add(`<path d="M0 590 C96 578 190 566 288 572 C392 578 504 550 600 546 L600 800 L0 800 Z" fill="${sand}"/>`);
  s.add(strokePath("M0 590 C96 578 190 566 288 572 C392 578 504 550 600 546", "#fff0c8", 7, 'opacity="0.75"'));
  // wet sand sheen
  s.add(ellipse(150, 604, 90, 8, "#ffe6b8", 'opacity="0.4"'), ellipse(520, 566, 70, 6, "#ffe6b8", 'opacity="0.35"'));

  // incoming waves on the left foreground
  const wave1 = s.linAt([[0, "#3f9ab0"], [0.5, "#246e92"], [1, "#164e76"]], 0, 600, 240, 720);
  s.add(
    `<path d="M-20 610 C70 602 150 608 204 628 C160 636 128 656 122 694 C112 734 60 770 -20 782 Z" fill="${wave1}"/>`,
    `<path d="M-20 640 C40 630 96 638 136 658 C96 668 72 696 68 734 C52 762 14 778 -20 784 Z" fill="#1c5a84" opacity="0.7"/>`,
    strokePath("M-10 612 C70 604 150 610 202 628", "#fff6e8", 10),
    strokePath("M-10 644 C44 634 94 642 132 658", "#bfe6ec", 7, 'opacity="0.85"'),
  );
  // foam scallops along the wave edge
  for (const [fx, fy, fr] of [[196, 632, 13], [176, 646, 15], [158, 666, 14], [140, 690, 15], [126, 718, 14], [108, 744, 14], [82, 764, 14], [48, 778, 14], [158, 626, 10], [124, 686, 11]] as const) {
    s.add(`<circle cx="${fx}" cy="${fy}" r="${fr}" fill="#fff6e8"/><circle cx="${fx - 3}" cy="${fy - 3}" r="${fr * 0.42}" fill="#c8ecf0" opacity="0.7"/>`);
  }
  s.add(scatter(7401, 26, [10, 600, 190, 720], ["#fff6e8", "#bfe6ec"], 1.6, 4.4, 0.55, 0.95));

  // castle ground shadow & moat
  s.add(ellipse(300, 704, 238, 30, "#6a3e26", 'opacity="0.45"'));
  s.add(
    `<ellipse cx="300" cy="708" rx="168" ry="24" fill="${s.lin([[0, "#3f8ea6"], [1, "#1c5478"]])}"/>`,
    `<ellipse cx="300" cy="706" rx="152" ry="18" fill="#2a6e92" opacity="0.8"/>`,
    strokePath("M170 704 Q210 694 250 702 M330 710 Q380 702 430 708", "#a8e0ea", 3, 'opacity="0.7"'),
  );

  // sandcastle colors
  const sandLight = s.linAt([[0, "#ffe0a8"], [0.45, "#f2bc74"], [1, "#c9884a"]], 100, 380, 500, 710);
  const sandMid = s.linAt([[0, "#f6cc86"], [0.5, "#dca25c"], [1, "#b4743e"]], 100, 300, 500, 710);
  const sandShade = "#a8683a";
  const roofL = s.linAt([[0, "#f2b672"], [1, "#c47a44"]], 0, 300, 0, 420);
  const roofR = s.linAt([[0, "#e0a060"], [1, "#a85e34"]], 0, 300, 0, 420);

  // courtyard wall (behind towers & keep, visible between)
  s.add(
    `<path d="${crenelD(186, 414, 566, 702, 9, 15)}" fill="${sandLight}" stroke="#f6d8a0" stroke-width="2"/>`,
    `<path d="M192 640 L408 640 M192 668 L408 668" stroke="${sandShade}" stroke-width="2.4" opacity="0.4"/>`,
    `<path d="M220 610 L220 612 M250 592 L250 640 M360 590 L360 646 M386 606 L386 660" stroke="${sandShade}" stroke-width="2.2" opacity="0.35"/>`,
    // hanging banners on the wall
    `<path d="M212 582 L236 582 L236 638 L224 650 L212 638 Z" fill="#e8556a"/><path d="M212 582 L236 582 L236 590 L212 590 Z" fill="#ffd166"/>`,
    `<path d="M368 582 L392 582 L392 638 L380 650 L368 638 Z" fill="#2bb3a3"/><path d="M368 582 L392 582 L392 590 L368 590 Z" fill="#ffd166"/>`,
    star5(224, 612, 7, "#ffe6c0", 0.85), heart(380, 612, 7, "#ffe6c0", 'opacity="0.85"'),
  );

  // left tower with conical roof
  s.add(
    `<path d="${crenelD(108, 190, 408, 700, 4, 15)}" fill="${sandLight}" stroke="#f6d8a0" stroke-width="2"/>`,
    `<path d="M168 408 L168 700 L190 700 L190 408 Z" fill="${sandShade}" opacity="0.3"/>`,
    `<ellipse cx="104" cy="408" rx="13" ry="6" fill="${sandLight}"/><ellipse cx="194" cy="408" rx="13" ry="6" fill="${sandLight}"/>`,
    // conical roof
    `<path d="M98 404 L149 308 L200 404 Z" fill="${roofL}"/>`,
    `<path d="M149 308 L200 404 L152 404 Z" fill="#a8602e" opacity="0.3"/>`,
    `<path d="M114 382 Q149 370 184 382 M126 358 Q149 348 172 358 M137 334 Q149 327 161 334" fill="none" stroke="#ffe0b0" stroke-width="3.4" opacity="0.55"/>`,
    // flag
    `<path d="M149 308 L149 262" stroke="#7a4a26" stroke-width="5" stroke-linecap="round"/>`,
    pennant(149, 262, 50, 28, "#2bb3a3", 1),
    // windows
    `<path d="M139 472 L139 452 A10 10 0 0 1 159 452 L159 472 Z" fill="#5a321c"/><circle cx="149" cy="460" r="5" fill="#ffcf6b" filter="${s.glow(3, 1)}"/><rect x="135" y="472" width="28" height="6" rx="3" fill="#ffe6b8"/>`,
    `<path d="M139 574 L139 554 A10 10 0 0 1 159 554 L159 574 Z" fill="#5a321c"/><circle cx="149" cy="562" r="5" fill="#ffcf6b" filter="${s.glow(3, 1)}"/><rect x="135" y="574" width="28" height="6" rx="3" fill="#ffe6b8"/>`,
    // sand texture
    `<path d="M120 512 Q149 504 178 512 M120 616 Q149 608 178 616 M116 660 Q149 652 182 660" fill="none" stroke="${sandShade}" stroke-width="2.4" opacity="0.35"/>`,
  );
  // right tower with conical roof
  s.add(
    `<path d="${crenelD(410, 492, 400, 700, 4, 15)}" fill="${sandLight}" stroke="#f6d8a0" stroke-width="2"/>`,
    `<path d="M470 400 L470 700 L492 700 L492 400 Z" fill="${sandShade}" opacity="0.32"/>`,
    `<ellipse cx="406" cy="400" rx="13" ry="6" fill="${sandLight}"/><ellipse cx="496" cy="400" rx="13" ry="6" fill="${sandLight}"/>`,
    `<path d="M400 396 L451 296 L502 396 Z" fill="${roofR}"/>`,
    `<path d="M451 296 L502 396 L454 396 Z" fill="#8f4e28" opacity="0.3"/>`,
    `<path d="M416 376 Q451 364 486 376 M428 352 Q451 342 474 352 M439 328 Q451 321 463 328" fill="none" stroke="#ffe0b0" stroke-width="3.4" opacity="0.55"/>`,
    `<path d="M451 296 L451 250" stroke="#7a4a26" stroke-width="5" stroke-linecap="round"/>`,
    pennant(451, 250, 50, 28, "#ff6b6b", 1),
    `<path d="M441 470 L441 450 A10 10 0 0 1 461 450 L461 470 Z" fill="#5a321c"/><circle cx="451" cy="458" r="5" fill="#ffcf6b" filter="${s.glow(3, 1)}"/><rect x="437" y="470" width="28" height="6" rx="3" fill="#ffe6b8"/>`,
    `<path d="M441 572 L441 552 A10 10 0 0 1 461 552 L461 572 Z" fill="#5a321c"/><circle cx="451" cy="560" r="5" fill="#ffcf6b" filter="${s.glow(3, 1)}"/><rect x="437" y="572" width="28" height="6" rx="3" fill="#ffe6b8"/>`,
    // carved spiral stair on right side
    `<path d="M476 608 C468 622 486 632 476 644 C468 656 486 666 476 678" fill="none" stroke="${sandShade}" stroke-width="3" opacity="0.45"/>`,
  );

  // central keep
  s.add(
    `<path d="${crenelD(252, 348, 296, 700, 4, 17)}" fill="${sandMid}" stroke="#f6d8a0" stroke-width="2"/>`,
    `<path d="M326 296 L326 700 L348 700 L348 296 Z" fill="${sandShade}" opacity="0.3"/>`,
    // decorative belt
    `<rect x="246" y="348" width="108" height="13" rx="4" fill="#ffd88a"/><path d="M256 354 L344 354" stroke="#c98a4a" stroke-width="2" stroke-dasharray="6 6" opacity="0.6"/>`,
    // flag
    `<path d="M300 298 L300 228" stroke="#7a4a26" stroke-width="6" stroke-linecap="round"/>`,
    s.halo(300, 234, 34, "#ffd166", 0.4, 0.4),
    `<circle cx="300" cy="228" r="6" fill="#ffd166"/>`,
    pennant(300, 234, 76, 42, "#ff5a6a", 1, 0.2),
    star5(330, 252, 7, "#ffe6a0", 0.9),
    // upper window with light
    `<path d="M284 416 L284 388 A16 16 0 0 1 316 388 L316 416 Z" fill="#5a321c"/><path d="M288 412 L288 390 A12 12 0 0 1 312 390 L312 412 Z" fill="#ffcf6b" opacity="0.75"/><path d="M300 380 L300 416 M288 400 L312 400" stroke="#7a4a2a" stroke-width="2.4"/><rect x="278" y="416" width="44" height="7" rx="3" fill="#ffe6b8"/>`,
    // small middle window
    `<path d="M288 502 L288 478 A12 12 0 0 1 312 478 L312 502 Z" fill="#5a321c"/><circle cx="300" cy="488" r="6" fill="#ffcf6b" filter="${s.glow(3, 1)}"/><rect x="283" y="502" width="34" height="6" rx="3" fill="#ffe6b8"/>`,
    // balcony ledge
    `<rect x="240" y="532" width="120" height="12" rx="5" fill="#ffe0a8"/><path d="M244 538 L356 538" stroke="#c98a4a" stroke-width="2" opacity="0.5"/>`,
    // gate arch
    `<path d="M266 702 L266 642 A34 34 0 0 1 334 642 L334 702 Z" fill="#4a2a18"/>`,
    `<path d="M271 702 L271 644 A29 29 0 0 1 329 644 L329 702 Z" fill="${s.lin([[0, "#ffc46a"], [0.5, "#e88a3a"], [1, "#8a4a24"]])}"/>`,
    `<path d="M286 674 L286 702 M300 654 L300 702 M314 674 L314 702 M276 660 L324 660 M276 682 L324 682" stroke="#3a1e10" stroke-width="4" opacity="0.75"/>`,
    // carved arch trim
    `<path d="M262 702 L262 640 A38 38 0 0 1 338 640 L338 702" fill="none" stroke="#ffe0a8" stroke-width="6"/>`,
    // drawbridge
    `<path d="M264 702 L336 702 L352 730 L248 730 Z" fill="#b87a42" stroke="#7a4a26" stroke-width="3"/>`,
    `<path d="M279 704 L270 728 M300 704 L300 730 M321 704 L330 728" stroke="#7a4a26" stroke-width="2.4" opacity="0.7"/>`,
    // chains
    strokePath("M258 640 L254 704 M342 640 L346 704", "#d9b070", 3, 'stroke-dasharray="4 5" opacity="0.8"'),
    // sand texture lines
    `<path d="M260 566 Q300 558 340 566 M256 606 Q300 598 344 606" fill="none" stroke="${sandShade}" stroke-width="2.4" opacity="0.32"/>`,
    // shells decor
    star5(330, 556, 8, "#ffd166", 0.9, -78), heart(272, 562, 7, "#ff9a8a", 'opacity="0.8"'),
  );

  // little builders
  s.add(
    // kid waving from the keep top
    kid(300, 292, 0.84, "#ffd166", "#3f6fb5", "#4a2a1a", 1),
    // kid atop left wall with flag
    `<path d="M226 550 L226 512" stroke="#7a4a26" stroke-width="3" stroke-linecap="round"/>`,
    pennant(226, 512, 30, 18, "#ffd166", 1),
    kid(232, 548, 0.78, "#2bb3a3", "#8a4a2a", "#5a3320", 0),
    // kid with spade at base right
    `<g transform="rotate(-20 526 664)"><rect x="522" y="644" width="6" height="56" rx="3" fill="#d9a86a"/><path d="M512 700 C512 684 540 684 540 700 C528 710 520 710 512 700 Z" fill="#c9d6e2"/></g>`,
    kid(504, 714, 1.04, "#ff8fab", "#4f8ef7", "#7a4a2a", 3),
    // bucket & spade at base left
    `<g transform="translate(96 704)"><path d="M-22 -26 L22 -26 L17 6 C8 12 -8 12 -17 6 Z" fill="#e8556a"/><ellipse cx="0" cy="-26" rx="22" ry="6" fill="#ff8a9a"/><path d="M-14 -26 C-14 -48 14 -48 14 -26" fill="none" stroke="#ffd166" stroke-width="4"/><path d="M12 -34 L28 -70" stroke="#d9a86a" stroke-width="5" stroke-linecap="round"/><ellipse cx="29" cy="-73" rx="8" ry="11" fill="#c9d6e2" transform="rotate(24 29 -73)"/></g>`,
    kid(56, 706, 0.92, "#4ecdc4", "#ff9a4a", "#3a2418", 1),
  );

  // crab guard in front of the gate
  const crab = `<g transform="translate(300 748)">` +
    `<ellipse cx="0" cy="12" rx="34" ry="7" fill="#6a3e26" opacity="0.45"/>` +
    // legs
    `<path d="M-22 2 C-34 4 -40 10 -44 16 M-18 8 C-28 12 -32 16 -34 22 M22 2 C34 4 40 10 44 16 M18 8 C28 12 32 16 34 22" fill="none" stroke="#c93838" stroke-width="4" stroke-linecap="round"/>` +
    // claws raised
    `<path d="M-24 -6 C-38 -10 -46 -22 -42 -34" fill="none" stroke="#e2483a" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-52 -44 C-58 -30 -46 -18 -34 -24 C-28 -34 -38 -48 -52 -44 Z" fill="#ff6b5a"/><path d="M-50 -40 L-38 -28" stroke="#c93838" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M24 -6 C38 -10 46 -22 42 -34" fill="none" stroke="#e2483a" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M52 -44 C58 -30 46 -18 34 -24 C28 -34 38 -48 52 -44 Z" fill="#ff6b5a"/><path d="M50 -40 L38 -28" stroke="#c93838" stroke-width="3" stroke-linecap="round"/>` +
    // body
    `<ellipse cx="0" cy="0" rx="27" ry="18" fill="${s.radAt([[0, "#ff8a6a"], [0.6, "#ee5544"], [1, "#c23234"]], -6, -6, 34)}"/>` +
    `<path d="M-20 -4 C-8 -12 8 -12 20 -4" fill="none" stroke="#ffb09a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    // eye stalks
    `<path d="M-9 -14 L-10 -26 M9 -14 L10 -26" stroke="#c93838" stroke-width="4.4" stroke-linecap="round"/>` +
    `<circle cx="-10" cy="-28" r="6.4" fill="#fff6e8"/><circle cx="10" cy="-28" r="6.4" fill="#fff6e8"/>` +
    `<circle cx="-11" cy="-28" r="3.2" fill="#2a1c2a"/><circle cx="9" cy="-28" r="3.2" fill="#2a1c2a"/>` +
    `<circle cx="-12" cy="-29" r="1.1" fill="#fff"/><circle cx="8" cy="-29" r="1.1" fill="#fff"/>` +
    `<path d="M-6 2 Q0 7 6 2" fill="none" stroke="#7a1c22" stroke-width="2.4" stroke-linecap="round"/>` +
    `<circle cx="-13" cy="1" r="4" fill="#ffb09a" opacity="0.5"/><circle cx="13" cy="1" r="4" fill="#ffb09a" opacity="0.5"/>` +
    `</g>`;
  s.add(crab);

  // foreground beach details
  s.add(
    // starfish
    `<g transform="translate(76 772) rotate(-12)">` + star5(0, 0, 26, "#ff7a5a", 0.95, -90, 0.5) + star5(0, 0, 15, "#ffb08a", 0.85, -90, 0.5) + `<circle cx="0" cy="0" r="5" fill="#ffe0c0" opacity="0.8"/>` + `</g>`,
    // scallop shell
    `<g transform="translate(182 768) rotate(8)"><path d="M0 14 C-30 12 -36 -14 -22 -26 C-12 -34 12 -34 22 -26 C36 -14 30 12 0 14 Z" fill="#ffe6d8"/><path d="M0 12 L-20 -24 M0 12 L-10 -30 M0 12 L0 -32 M0 12 L10 -30 M0 12 L20 -24" stroke="#e89a8a" stroke-width="3" opacity="0.7"/><ellipse cx="0" cy="12" rx="12" ry="5" fill="#f2b8a0"/></g>`,
    // spiral shell right
    `<g transform="translate(548 772)"><path d="M0 10 C-22 10 -32 -4 -26 -18 C-20 -32 6 -34 20 -22 C32 -12 30 8 14 12 C2 15 -10 8 -8 -2 C-6 -10 4 -12 8 -6 C10 -2 6 2 2 0" fill="none" stroke="#ffd6b8" stroke-width="8" stroke-linecap="round"/><path d="M0 10 C-22 10 -32 -4 -26 -18 C-20 -32 6 -34 20 -22" fill="none" stroke="#c98a6a" stroke-width="2.4" opacity="0.5"/></g>`,
    // little shells & pebbles
    ellipse(410, 760, 8, 5, "#ffe6c8", 'opacity="0.9"'), ellipse(426, 768, 5, 3.4, "#e8b08a", 'opacity="0.9"'), ellipse(390, 776, 6, 4, "#fff0d8", 'opacity="0.8"'),
    ellipse(238, 744, 6, 3.6, "#f2c8a8", 'opacity="0.85"'), ellipse(146, 738, 4.6, 3, "#ffe6c8", 'opacity="0.85"'),
  );
  s.add(strokePath("M60 742 Q140 732 220 742 M380 742 Q460 730 556 740 M100 780 Q170 770 240 778", "#b8784a", 2.6, 'opacity="0.45"'));
  s.add(scatter(7402, 34, [30, 600, 570, 790], ["#fff0c8", "#c9884a", "#ffe0a8"], 1, 2.6, 0.3, 0.7));
  s.add(
    sparkle(416, 318, 7, "#fff6dc", 0.9), sparkle(170, 266, 6, "#ffe9a8", 0.85), sparkle(500, 220, 6, "#fff", 0.85),
    sparkle(68, 590, 6, "#fff6e8", 0.9), sparkle(228, 622, 5, "#fff6e8", 0.85), sparkle(360, 452, 5, "#ffe9a8", 0.85),
  );
  s.add(s.halo(300, 620, 200, "#ffd88a", 0.16, 0.45));
  s.vignette(0.32, "#2a1240");
}

/* ------------------------------------------------------------------ */
/* 75 — The Snail's Greenhouse                                         */
/* ------------------------------------------------------------------ */

export function card75(s: Scene): void {
  const sky = s.lin([
    [0, "#7fcbe4"],
    [0.32, "#b8e4e0"],
    [0.6, "#e8f2cc"],
    [0.82, "#fff0c4"],
    [1, "#ffe2ac"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(506, 104, 190, "#fff4c0", 0.8, 0.32));
  s.add(`<circle cx="506" cy="104" r="46" fill="${s.radAt([[0, "#fffbe4"], [0.55, "#ffe98a"], [1, "#ffcf62"]], 506, 104, 48)}" filter="${s.glow(10, 2)}"/>`);
  s.add(
    cloud(116, 132, 190, "#ffffff", 0.88),
    cloud(432, 188, 160, "#fffaf0", 0.82),
    cloud(84, 260, 136, "#fffdf4", 0.7),
    cloud(538, 300, 140, "#fff6e6", 0.7),
    gull(330, 120, 0.56, "#5a7a8a", 0.55, 2.6),
    gull(368, 104, 0.42, "#5a7a8a", 0.5, 2.6),
  );
  // distant hills
  s.add(
    ridge([[0, 530], [110, 486], [230, 514], [350, 478], [470, 508], [600, 482]], "#a4d69a", 820, { opacity: 0.9 }),
    ridge([[0, 572], [120, 540], [250, 562], [390, 534], [520, 558], [600, 544]], "#7cc47e", 820),
  );
  // little cottage on the hill
  s.add(
    `<g transform="translate(514 524)">` +
      `<rect x="-22" y="-26" width="44" height="28" fill="#fff2dc"/><path d="M-28 -26 L0 -48 L28 -26 Z" fill="#e86a5a"/>` +
      `<rect x="10" y="-48" width="9" height="16" fill="#c98a6a"/><rect x="-14" y="-18" width="10" height="12" fill="#7a4a3a"/><rect x="-10" y="-15" width="3" height="5" fill="#ffd166"/><rect x="2" y="-18" width="12" height="10" fill="#ffcf6b"/>` +
      `<path d="M14 -48 C16 -60 24 -64 28 -70 C24 -58 22 -54 22 -48" fill="none" stroke="#fff6e8" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
  );
  // trees
  s.add(
    roundTree(42, 606, 58, 40, "#8a5a36", "#4a9a62", "#9fe0a0"),
    roundTree(574, 596, 52, 36, "#8a5a36", "#3f8e5c", "#8fd898"),
    roundTree(106, 566, 34, 24, "#8a5a36", "#5eb074", "#b0ecb0"),
  );
  // meadow
  s.add(
    ridge([[0, 618], [120, 590], [260, 606], [400, 582], [520, 602], [600, 590]], s.lin([[0, "#8fd06a"], [0.5, "#6cb85e"], [1, "#4a9a54"]]), 820),
    ridge([[0, 700], [150, 674], [320, 690], [470, 668], [600, 686]], s.lin([[0, "#68b45e"], [0.5, "#4f9e56"], [1, "#347a48"]]), 820),
  );
  // winding path
  s.add(
    `<path d="M402 592 C420 620 340 640 290 664 C238 690 150 704 40 760 L-10 800 L250 800 C260 754 330 706 396 684 C460 664 520 640 470 598 Z" fill="${s.lin([[0, "#ffe9c0"], [1, "#e8bc86"]])}" opacity="0.85"/>`,
    strokePath("M402 592 C420 620 340 640 290 664 C238 690 150 704 40 760", "#fff6e0", 4, 'opacity="0.7"'),
  );

  // slime trail behind the snail
  s.add(
    `<path d="M596 776 C548 784 486 764 440 738 C468 728 524 738 576 744 C592 746 600 764 596 776 Z" fill="#e8fbf4" opacity="0.55"/>`,
    strokePath("M592 774 C548 780 494 762 448 740", "#ffffff", 3, 'opacity="0.75"'),
  );
  s.add(sparkle(574, 760, 5, "#ffffff", 0.85), sparkle(506, 756, 4, "#e8fbf4", 0.85));

  // snail shadow
  s.add(ellipse(312, 752, 240, 28, "#1e4a34", 'opacity="0.35"'));

  // SNAIL body
  const bodyGrad = s.linAt([[0, "#ffefc8"], [0.45, "#f6d39a"], [1, "#dba468"]], 80, 600, 520, 760);
  s.add(
    `<path d="M88 716 C114 690 198 682 300 688 C408 694 504 684 552 700 C576 708 570 738 530 748 C430 768 228 770 144 754 C104 746 72 734 88 716 Z" fill="${bodyGrad}"/>`,
    // foot skirt
    `<path d="M104 738 C200 760 410 760 544 732 C556 742 544 754 512 760 C410 776 222 778 138 760 C108 754 94 746 104 738 Z" fill="#c98a56" opacity="0.55"/>`,
    `<path d="M108 730 C190 748 300 754 410 748 C470 744 520 738 546 726" fill="none" stroke="#fff3d8" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    // tail curl highlight
    `<path d="M520 692 C548 694 560 706 554 720" fill="none" stroke="#ffe6bc" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`,
  );
  // neck & head
  s.add(
    `<path d="M164 714 C126 700 96 660 104 606" fill="none" stroke="${bodyGrad}" stroke-width="74" stroke-linecap="round"/>`,
    `<path d="M150 706 C118 688 98 654 102 612" fill="none" stroke="#fff0ce" stroke-width="8" stroke-linecap="round" opacity="0.5"/>`,
    `<circle cx="102" cy="566" r="46" fill="${s.radAt([[0, "#fff0cc"], [0.6, "#f6d39a"], [1, "#dba468"]], 88, 548, 64)}"/>`,
    // eye stalks
    `<path d="M82 532 C74 508 70 488 70 474" fill="none" stroke="#e8bc84" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M124 528 C130 504 132 486 132 472" fill="none" stroke="#e8bc84" stroke-width="10" stroke-linecap="round"/>`,
    `<circle cx="70" cy="466" r="15" fill="#fffaf0" stroke="#dba468" stroke-width="3"/><circle cx="124" cy="464" r="15" fill="#fffaf0" stroke="#dba468" stroke-width="3"/>`,
    `<circle cx="64" cy="468" r="7" fill="#2a2030"/><circle cx="118" cy="466" r="7" fill="#2a2030"/>`,
    `<circle cx="61.5" cy="465.5" r="2.4" fill="#fff"/><circle cx="115.5" cy="463.5" r="2.4" fill="#fff"/>`,
    // face
    `<circle cx="78" cy="588" r="10" fill="#ff9a9a" opacity="0.5"/>`,
    `<path d="M64 586 C74 602 98 604 112 590" fill="none" stroke="#a8623a" stroke-width="4.4" stroke-linecap="round"/>`,
    `<path d="M62 584 C60 590 64 594 68 592" fill="none" stroke="#a8623a" stroke-width="3.6" stroke-linecap="round"/>`,
    // little leaf necklace / garden hat? add tiny leaf sprout on head
    leaf(118, 522, 26, -46, "#5fb074", "#b8f0b8"),
  );

  // SHELL with spiral
  const shellGrad = s.radAt([[0, "#ffe0a0"], [0.45, "#f2b25e"], [0.8, "#d08a44"], [1, "#9c5e2c"]], 300, 520, 170);
  s.add(s.halo(336, 540, 180, "#ffd98a", 0.28, 0.45));
  s.add(
    `<circle cx="336" cy="556" r="126" fill="${shellGrad}"/>`,
    `<circle cx="336" cy="556" r="126" fill="none" stroke="#8a4e24" stroke-width="5" opacity="0.4"/>`,
    `<path d="M254 500 C282 446 350 428 398 464" fill="none" stroke="#ffe9b8" stroke-width="14" stroke-linecap="round" opacity="0.45"/>`,
  );
  {
    const pts: Pt[] = [];
    for (let i = 0; i <= 44; i++) {
      const t = i * 0.3;
      const rr = 9 + t * 8.2;
      pts.push([336 + Math.cos(t + 2.4) * rr, 558 + Math.sin(t + 2.4) * rr]);
    }
    s.add(strokePath(smoothPath(pts), "#9a5a28", 10, 'opacity="0.75"'), strokePath(smoothPath(pts), "#ffd690", 3.4, 'opacity="0.55"'));
    // shell ribs
    for (const a of [-2.2, -1.3, -0.35, 0.62, 1.5, 2.3]) {
      const r1 = 92, r2 = 121;
      s.add(strokePath(`M${f(336 + Math.cos(a) * r1)} ${f(558 + Math.sin(a) * r1)} L${f(336 + Math.cos(a) * r2)} ${f(558 + Math.sin(a) * r2)}`, "#8a4e24", 3.4, 'opacity="0.35"'));
    }
  }
  // saddle base for greenhouse
  s.add(
    `<ellipse cx="342" cy="512" rx="114" ry="20" fill="#b87842"/>`,
    `<ellipse cx="342" cy="506" rx="114" ry="20" fill="#e8bc84"/>`,
  );

  // GREENHOUSE on the shell
  const gx = 232, gy = 352, gw = 212, gh = 154;
  const glass = s.lin([[0, "#f2fffb", 0.5], [0.5, "#c8f4ec", 0.36], [1, "#8ad8d0", 0.44]]);
  s.add(
    // interior warm glow
    `<path d="M${gx} ${gy} L${gx + gw} ${gy} L${gx + gw} ${gy + gh} L${gx} ${gy + gh} Z" fill="${s.lin([[0, "#fff6d8"], [0.55, "#ffeab8"], [1, "#d8e8b8"]])}"/>`,
    `<path d="M${gx - 10} ${gy} L${342} 244 L${gx + gw + 10} ${gy} Z" fill="${s.lin([[0, "#f4fff4"], [1, "#c8ecdc"]])}"/>`,
  );
  // plants inside
  s.add(
    // small tree left
    `<path d="M282 502 L282 440" stroke="#8a5a36" stroke-width="7" stroke-linecap="round"/>`,
    `<circle cx="282" cy="424" r="26" fill="#4fae6a"/><circle cx="264" cy="436" r="18" fill="#6cc47e"/><circle cx="300" cy="436" r="18" fill="#3f9a5e"/><circle cx="272" cy="412" r="11" fill="#9fe0a0" opacity="0.7"/>`,
    // fern centre
    `<path d="M338 500 C334 450 340 408 352 372" fill="none" stroke="#3f9a5e" stroke-width="6" stroke-linecap="round"/>`,
    leaf(338, 476, 34, -158, "#4fae6a", "#b0ecb0"),
    leaf(340, 456, 34, -24, "#3f9a5e", "#a0e0a8"),
    leaf(344, 432, 32, -152, "#5fbe78", "#c0f0c0"),
    leaf(346, 406, 30, -30, "#4fae6a", "#b0ecb0"),
    leaf(350, 384, 24, -86, "#6cc47e", "#c8f4c8"),
    // flowering pots right
    `<path d="M398 502 L390 470 L426 470 L418 502 Z" fill="#d8784a"/><rect x="386" y="464" width="44" height="9" rx="4" fill="#e88a5a"/>`,
    `<path d="M408 466 C402 444 410 428 414 416" fill="none" stroke="#3f9a5e" stroke-width="4.4" stroke-linecap="round"/>`,
    leaf(406, 454, 20, -150, "#5fbe78"), leaf(410, 440, 20, -30, "#4fae6a"),
    flowerHead(414, 410, 15, "#ff8fab", "#ffe08a", 6, 8),
    // small cactus pot
    `<path d="M250 500 L246 478 L270 478 L266 500 Z" fill="#c98a5a"/>`,
    `<rect x="252" y="452" width="12" height="28" rx="6" fill="#5fb074"/><path d="M252 468 C242 468 242 458 246 456 M264 464 C274 464 274 454 270 452" fill="none" stroke="#5fb074" stroke-width="6" stroke-linecap="round"/>`,
    flowerHead(258, 448, 8, "#ffd166", "#f08a4a", 5, 20),
    // hanging vine from roof
    `<path d="M368 336 C380 366 360 392 374 424 C382 442 372 456 376 468" fill="none" stroke="#4fae6a" stroke-width="4.4" stroke-linecap="round"/>`,
    leaf(372, 366, 15, 30, "#6cc47e"), leaf(366, 394, 15, 152, "#5fbe78"), leaf(374, 424, 15, 28, "#6cc47e"), leaf(374, 448, 14, 155, "#5fbe78"),
    // tiny shelf with pots
    `<rect x="280" y="458" width="46" height="6" rx="3" fill="#b07848"/>`,
    `<path d="M286 458 L288 446 L300 446 L302 458 Z" fill="#e88a6a"/><circle cx="294" cy="440" r="7" fill="#ff8fab"/><circle cx="294" cy="440" r="3" fill="#ffe08a"/>`,
    // watering can inside? skip
  );
  // glass overlay & shine
  s.add(
    `<path d="M${gx} ${gy} L${gx + gw} ${gy} L${gx + gw} ${gy + gh} L${gx} ${gy + gh} Z" fill="${glass}"/>`,
    `<path d="M${gx - 10} ${gy} L342 244 L${gx + gw + 10} ${gy} Z" fill="${glass}" opacity="0.8"/>`,
    `<path d="M254 370 L296 370 L262 486 L238 486 Z" fill="#ffffff" opacity="0.24"/>`,
    `<path d="M310 282 L326 264 L332 350 L318 350 Z" fill="#ffffff" opacity="0.2"/>`,
  );
  // greenhouse frame
  const frame = "#fff8ea";
  s.add(
    `<path d="M${gx} ${gy} L${gx + gw} ${gy} L${gx + gw} ${gy + gh} L${gx} ${gy + gh} Z" fill="none" stroke="${frame}" stroke-width="8" stroke-linejoin="round"/>`,
    `<path d="M${gx - 12} ${gy} L342 244 L${gx + gw + 12} ${gy}" fill="none" stroke="${frame}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    `<path d="M${gx + 52} ${gy} L${gx + 52} ${gy + gh} M${gx + 106} ${gy} L${gx + 106} ${gy + gh} M${gx + 160} ${gy} L${gx + 160} ${gy + gh} M${gx} ${gy + 78} L${gx + gw} ${gy + 78}" fill="none" stroke="${frame}" stroke-width="5" opacity="0.92"/>`,
    `<path d="M342 244 L${gx + 52} ${gy} M342 244 L${gx + 106} ${gy} M342 244 L${gx + 160} ${gy} M342 244 L${gx - 8} ${gy} M342 244 L${gx + gw + 8} ${gy}" fill="none" stroke="${frame}" stroke-width="5" opacity="0.9"/>`,
    // roof round window
    `<circle cx="342" cy="312" r="17" fill="#d8f6f0" stroke="${frame}" stroke-width="6"/><path d="M342 295 L342 329 M325 312 L359 312" stroke="${frame}" stroke-width="4"/>`,
    // finial & weathervane leaf
    `<path d="M342 244 L342 224" stroke="#c98a4a" stroke-width="6" stroke-linecap="round"/>`,
    leaf(342, 224, 26, -40, "#7ad08a", "#d0f6d0"),
    // brick base
    `<rect x="224" y="506" width="228" height="28" rx="9" fill="#c98a5a"/>`,
    `<rect x="224" y="506" width="228" height="9" rx="4.5" fill="#e8b07a"/>`,
    `<path d="M252 515 L252 534 M296 515 L296 534 M340 515 L340 534 M384 515 L384 534 M428 515 L428 534 M232 524 L452 524" stroke="#9a6238" stroke-width="2.6" opacity="0.55"/>`,
    // door steps arch at front
    `<path d="M322 534 L322 514 L362 514 L362 534 Z" fill="#8a5230"/><path d="M328 534 L328 520 L356 520 L356 534 Z" fill="#ffd98a"/>`,
  );
  // chimney on roof with leaf steam
  s.add(
    `<path d="M404 300 L404 270 L422 270 L422 290 Z" fill="#d88a5a"/><rect x="400" y="264" width="26" height="9" rx="4" fill="#b8683e"/>`,
    `<circle cx="418" cy="246" r="10" fill="#f2fff6" opacity="0.8"/><circle cx="430" cy="228" r="13" fill="#f2fff6" opacity="0.68"/><circle cx="422" cy="208" r="9" fill="#f2fff6" opacity="0.5"/>`,
    leaf(444, 214, 18, -30, "#8fd88a", "#d8f6d0"),
  );

  // tiny mouse gardener on the shell edge with watering can
  s.add(
    `<g transform="translate(196 540) scale(1.2)">` +
      `<ellipse cx="0" cy="8" rx="18" ry="13" fill="#b8b0c4"/><circle cx="4" cy="-4" r="12" fill="#c8c0d4"/>` +
      `<circle cx="-5" cy="-14" r="7" fill="#b8b0c4"/><circle cx="-5" cy="-14" r="4" fill="#ffb6c0"/><circle cx="13" cy="-14" r="7" fill="#b8b0c4"/><circle cx="13" cy="-14" r="4" fill="#ffb6c0"/>` +
      `<circle cx="8" cy="-5" r="2" fill="#2a2030"/><circle cx="15" cy="-4" r="1.8" fill="#2a2030"/><circle cx="17" cy="-1" r="2.8" fill="#ff9aa8"/>` +
      `<circle cx="2" cy="0" r="3" fill="#ff9a9a" opacity="0.5"/>` +
      `<path d="M14 0 C26 4 30 12 26 20" fill="none" stroke="#9a90aa" stroke-width="3.4" stroke-linecap="round"/>` +
      // watering can
      `<path d="M20 2 L38 2 L34 16 L22 16 Z" fill="#5fb884"/><ellipse cx="29" cy="2" rx="10" ry="4" fill="#8fd8a8"/><path d="M38 6 L50 0" stroke="#5fb884" stroke-width="4.4" stroke-linecap="round"/><circle cx="50" cy="0" r="4" fill="#8fd8a8"/>` +
      `<circle cx="54" cy="6" r="2" fill="#bfeaff"/><circle cx="57" cy="12" r="1.6" fill="#bfeaff"/><circle cx="52" cy="12" r="1.4" fill="#bfeaff"/>` +
      `</g>`,
  );

  // foreground flowers, grass & butterflies
  s.add(
    grassTuft(30, 790, 40, "#2f7a4c"),
    grassTuft(588, 792, 40, "#2f7a4c"),
    grassTuft(180, 792, 32, "#3a8a52"),
    grassTuft(460, 792, 34, "#3a8a52"),
    wildflower(66, 786, 60, 15, "#ff9fb8", "#ffe08a", "#2f7a4c", 7, -5),
    wildflower(126, 790, 46, 12, "#ffd166", "#f08a4b", "#2f7a4c", 6, 4),
    wildflower(504, 788, 56, 14, "#fff6e8", "#ffd166", "#2f7a4c", 7, 4),
    wildflower(558, 790, 44, 12, "#c9b8ff", "#ffe08a", "#2f7a4c", 6, -4),
    wildflower(398, 786, 36, 10, "#ffb3c8", "#ffd166", "#2f7a4c", 6, 3),
    // mushrooms
    `<g transform="translate(234 778)"><rect x="-4" y="-14" width="8" height="16" rx="3" fill="#fff0d8"/><path d="M-15 -12 C-15 -28 15 -28 15 -12 Z" fill="#e85a5a"/><circle cx="-6" cy="-19" r="3" fill="#fff6e8"/><circle cx="6" cy="-17" r="2.4" fill="#fff6e8"/></g>`,
  );
  // butterflies
  for (const [bx, by, bc, rot] of [[152, 470, "#ffd166", -16], [488, 424, "#ff9fb8", 14], [434, 690, "#b8a0ff", 10]] as const) {
    s.add(
      `<g transform="translate(${bx} ${by}) rotate(${rot})"><path d="M0 0 C-16 -20 -28 -6 -3 5 Z" fill="${bc}"/><path d="M0 0 C16 -20 28 -6 3 5 Z" fill="${bc}" opacity="0.85"/><path d="M0 2 C-11 15 -23 9 -3 3 Z" fill="#fff6e8"/><path d="M0 2 C11 15 23 9 3 3 Z" fill="#fff6e8"/><path d="M0 -6 L0 8" stroke="#4a3a2a" stroke-width="2" stroke-linecap="round"/></g>`,
    );
  }
  s.add(
    sparkle(430, 236, 7, "#fffbe8", 0.92), sparkle(212, 300, 6, "#fffbe8", 0.85), sparkle(572, 372, 6, "#fff6d8", 0.8),
    sparkle(140, 664, 6, "#fffbe8", 0.8), sparkle(486, 620, 5, "#fffbe8", 0.8), sparkle(80, 470, 5, "#ffe9a8", 0.8),
  );
  s.add(dust(7501, 28, [180, 380], [500, 620], 90, ["#fffbe8", "#ffe9a8", "#c8f4e0"], { rMax: 2.4, sparkle: 0.35, oMin: 0.35, oMax: 0.85 }));
  s.vignette(0.24, "#184030");
}

/* ------------------------------------------------------------------ */
/* 76 — The Mermaid's Song                                             */
/* ------------------------------------------------------------------ */

export function card76(s: Scene): void {
  const sky = s.lin([
    [0, "#050a2c"],
    [0.3, "#0b1e50"],
    [0.58, "#123a72"],
    [0.82, "#1c5c8e"],
    [1, "#2a7a9e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(7601, 74, [0, 0, 600, 520], ["#fff6dc", "#ffe9a8", "#bfe6ff", "#d8d0ff"], { rMax: 2, sparkle: 0.24, sparkleR: 6.4, oMin: 0.35, oMax: 0.95 }));
  // moon
  s.add(s.halo(438, 170, 170, "#fff0b8", 0.62, 0.3));
  s.add(`<circle cx="438" cy="170" r="68" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffeeb2"], [1, "#f6d27a"]], 420, 148, 96)}" filter="${s.glow(12, 2)}"/>`);
  s.add(
    `<circle cx="416" cy="150" r="13" fill="#e8c070" opacity="0.35"/><circle cx="458" cy="190" r="17" fill="#e8c070" opacity="0.3"/><circle cx="452" cy="136" r="8" fill="#e8c070" opacity="0.3"/><circle cx="408" cy="196" r="9" fill="#e8c070" opacity="0.28"/><circle cx="436" cy="176" r="6" fill="#e8c070" opacity="0.25"/>`,
  );
  s.add(
    cloud(108, 136, 200, "#17306a", 0.55),
    cloud(492, 264, 190, "#1f4a82", 0.45),
    cloud(160, 270, 170, "#1a4076", 0.38),
    cloud(546, 112, 140, "#22457c", 0.4),
  );
  // sea
  s.add(`<rect x="0" y="552" width="600" height="248" fill="${s.lin([[0, "#1f6a94"], [0.3, "#12467a"], [0.65, "#0c2c5c"], [1, "#071a3e"]])}"/>`);
  s.add(`<rect x="0" y="550" width="600" height="4" fill="#9fe6f0" opacity="0.65"/>`);
  // moon reflection
  const refl = s.lin([[0, "#fff2b8", 0.85], [1, "#9fe6f0", 0.05]]);
  for (const [x, y, rx, ry, o] of [[438, 566, 46, 4.4, 0.8], [438, 586, 30, 4.6, 0.7], [436, 610, 44, 5.4, 0.6], [440, 640, 26, 5, 0.5], [436, 674, 38, 5.6, 0.4], [440, 712, 24, 5, 0.3], [438, 752, 34, 5.4, 0.2]] as const) {
    s.add(ellipse(x, y, rx, ry, refl, `opacity="${o}"`));
  }
  s.add(strokePath("M330 592 Q376 584 424 592 M468 616 Q512 606 556 616 M310 660 Q356 650 404 660", "#7fc8e0", 3, 'opacity="0.35"'));
  // distant island silhouette
  s.add(`<path d="M470 552 C498 528 546 526 572 540 C588 534 602 538 610 552 Z" fill="#0c2850" opacity="0.85"/>`);
  s.add(`<path d="M500 542 C508 530 520 524 524 510 C528 524 536 530 544 538 Z" fill="#0c2850"/>`);

  // the rock
  const rockGrad = s.linAt([[0, "#4a5c86"], [0.35, "#2f406a"], [0.75, "#1a2a50"], [1, "#0e1a36"]], 30, 540, 360, 800);
  s.add(s.halo(190, 560, 150, "#64dfdf", 0.22, 0.45));
  s.add(
    `<path d="M-20 810 L-20 706 C24 676 46 640 58 606 C78 578 118 566 162 560 L216 554 C256 564 292 596 312 642 C334 690 364 736 396 810 Z" fill="${rockGrad}"/>`,
    `<path d="M60 606 C82 578 120 566 164 560 L216 554 C244 562 270 578 288 602 C252 584 212 578 176 580 C130 582 90 592 60 606 Z" fill="#7f96c0" opacity="0.45"/>`,
    `<path d="M176 582 C206 590 230 612 246 640 C222 628 198 612 174 600 Z" fill="#6a80aa" opacity="0.35"/>`,
    `<path d="M64 640 C70 668 62 700 40 726 M248 676 C270 704 288 738 300 778 M110 740 C120 762 118 784 108 806" fill="none" stroke="#0a142c" stroke-width="4" opacity="0.5"/>`,
    // moss & barnacles
    `<path d="M76 636 C100 618 136 622 150 644 C130 656 98 656 76 636 Z" fill="#2f8a8a" opacity="0.5"/>`,
    `<circle cx="210" cy="622" r="4" fill="#8fb8d8" opacity="0.6"/><circle cx="226" cy="638" r="3" fill="#8fb8d8" opacity="0.5"/><circle cx="118" cy="680" r="3.4" fill="#8fb8d8" opacity="0.5"/>`,
    // base foam
    strokePath("M20 760 Q110 744 190 762 Q270 780 356 758", "#9fe6f0", 6, 'opacity="0.5"'),
  );
  s.add(ellipse(300, 790, 310, 26, "#0a2248", 'opacity="0.55"'));

  // MERMAID
  // hair back mass
  s.add(
    `<path d="M176 440 C138 446 104 482 92 524 C82 560 100 594 128 600 C112 574 114 544 132 522 C126 556 146 584 176 594 C160 562 162 520 186 496 Z" fill="${s.lin([[0, "#ff9ab0"], [0.5, "#ef6a8e"], [1, "#c23e6e"]])}"/>`,
  );
  // tail
  const tailGrad = s.linAt([[0, "#9ff2e0"], [0.45, "#4fd0c8"], [0.8, "#2a9ab8"], [1, "#1c6a9a"]], 170, 540, 340, 700);
  s.add(
    `<path d="M170 544 C220 552 262 588 286 630 C302 656 324 670 352 674 C330 696 298 694 278 668 C254 640 236 610 208 590 C192 578 176 570 158 566 Z" fill="${tailGrad}"/>`,
    // tail fin
    `<path d="M340 674 C358 646 392 634 424 644 C404 660 380 676 354 684 Z" fill="${s.lin([[0, "#9ff2e8"], [1, "#3ab0c8"]])}"/>`,
    `<path d="M346 678 C370 684 394 700 408 728 C378 720 350 702 334 686 Z" fill="${s.lin([[0, "#6fe0dc"], [1, "#2a8ab0"]])}"/>`,
    strokePath("M356 674 C378 662 396 652 416 646 M350 680 C368 690 386 704 398 718", "#d8fbf6", 3, 'opacity="0.7"'),
    // scales
    ([
      [198, 566, "12 8"], [214, 584, "16 8"], [230, 604, "16 8"], [246, 626, "16 8"], [263, 646, "16 8"], [282, 664, "16 8"], [302, 678, "14 8"],
    ] as Array<[number, number, string]>).map(([x, y, da]) => `<path d="M${x} ${y} q6 6 12 0 M${x + 8} ${y + 10} q6 6 12 0" fill="none" stroke="#e8fff8" stroke-width="2.6" stroke-linecap="round" opacity="0.6" stroke-dasharray="${da}"/>`),
    // hip fin frills
    `<path d="M166 556 C150 560 140 576 146 590 C156 580 166 574 178 574 Z" fill="#8fe8e0" opacity="0.85"/>`,
  );
  // torso
  s.add(
    `<path d="M163 500 C154 520 156 544 172 558 L196 556 C202 536 200 514 190 498 Z" fill="${s.lin([[0, "#ffd9bc"], [1, "#f2b08e"]])}"/>`,
    `<ellipse cx="176" cy="518" rx="18" ry="12" fill="#f2b08e" opacity="0.5"/>`,
    // shell top
    `<path d="M158 502 C146 498 142 484 152 478 C162 474 174 484 174 498 Z" fill="#ffb3d0"/><path d="M154 496 C150 490 150 484 154 480 M162 498 C160 490 164 482 168 482" fill="none" stroke="#e86a9a" stroke-width="2" opacity="0.6"/>`,
    `<path d="M198 502 C210 498 214 484 204 478 C194 474 182 484 182 498 Z" fill="#ffc2d8"/><path d="M202 496 C206 490 206 484 202 480 M194 498 C196 490 192 482 188 482" fill="none" stroke="#e86a9a" stroke-width="2" opacity="0.6"/>`,
    // left arm resting on rock
    `<path d="M158 504 C146 520 134 540 132 558" fill="none" stroke="#ffcfa8" stroke-width="12" stroke-linecap="round"/>`,
    `<circle cx="132" cy="561" r="7.5" fill="#ffcfa8"/>`,
    `<path d="M148 530 C156 528 164 530 170 534" fill="none" stroke="#64dfdf" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    // right arm lifted toward the song
    `<path d="M188 502 C206 492 228 474 252 452" fill="none" stroke="#ffcfa8" stroke-width="12" stroke-linecap="round"/>`,
    `<circle cx="256" cy="448" r="8" fill="#ffcfa8"/>`,
    `<circle cx="242" cy="462" r="5" fill="#ffe9a8"/><circle cx="242" cy="462" r="2.4" fill="#64dfdf"/>`,
  );
  // head
  s.add(
    `<circle cx="176" cy="468" r="26" fill="${s.radAt([[0, "#ffe2c8"], [0.7, "#ffcfa8"], [1, "#f0b08e"]], 170, 458, 34)}"/>`,
    // hair front
    `<path d="M150 462 C146 436 172 424 194 436 C204 442 206 456 200 466 C194 450 178 444 162 452 C158 456 154 460 150 462 Z" fill="#ff8fa8"/>`,
    `<path d="M160 446 C174 436 192 438 200 452" fill="none" stroke="#ffd0dc" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M152 474 C138 494 128 516 124 540 C136 526 146 508 156 490 Z" fill="#ef6a8e"/>`,
    // face (singing, eyes closed)
    `<path d="M170 464 Q177 458 184 463" fill="none" stroke="#3a2440" stroke-width="3" stroke-linecap="round"/>`,
    `<path d="M170 465 L166 461 M184 463 L188 459" stroke="#3a2440" stroke-width="2" stroke-linecap="round"/>`,
    `<path d="M186 468 C192 468 194 472 191 474" fill="none" stroke="#e89a7a" stroke-width="2.4" stroke-linecap="round"/>`,
    `<ellipse cx="191" cy="484" rx="6" ry="5.4" fill="#b83e5e"/><ellipse cx="192" cy="486" rx="3.4" ry="2.4" fill="#ff9ab0"/>`,
    `<circle cx="166" cy="482" r="5.5" fill="#ff9a9a" opacity="0.55"/>`,
    // pearls in hair
    `<circle cx="160" cy="446" r="4" fill="#fff6e8"/><circle cx="172" cy="440" r="3.4" fill="#ffe9d8"/><circle cx="184" cy="442" r="3.2" fill="#fff6e8"/>`,
    `<path d="M162 436 L166 428 L172 434 L178 426 L184 434" fill="none" stroke="#ffe9a8" stroke-width="2.6" stroke-linejoin="round"/>`,
  );

  // SONG: glowing fish & notes along an arc to the moon
  const arcPts: Array<[number, number, number, number, string, string]> = [
    [246, 384, 34, -54, "#ff9ab8", "#ffd166"],
    [280, 331, 42, -51, "#ffd166", "#ff8a4a"],
    [315, 286, 50, -45, "#64dfdf", "#3a8ac8"],
    [351, 248, 54, -38, "#c9b8ff", "#8f7ae8"],
    [389, 219, 44, -28, "#ffb3c8", "#ff7a9a"],
    [426, 198, 34, -24, "#ffe9a8", "#ffcf5a"],
  ];
  s.add(
    strokePath("M214 444 Q320 230 454 186", "#9fe6f0", 3, 'opacity="0.32" stroke-dasharray="2 12"'),
    dust(7602, 56, [222, 430], [452, 188], 44, ["#fff6dc", "#64dfdf", "#ffd1e8", "#ffe9a8"], { rMax: 2.8, sparkle: 0.42, oMin: 0.4, oMax: 0.95 }),
  );
  for (const [fx, fy, len, rot, body, fin] of arcPts) {
    s.add(s.halo(fx, fy, len * 1.05, body, 0.42, 0.4));
  }
  for (const [fx, fy, len, rot, body, fin] of arcPts) {
    s.add(fish(fx, fy, len, body, fin, { belly: "#fff6e8", rot }));
  }
  // trailing tiny fish near her hand
  s.add(s.halo(232, 424, 28, "#64dfdf", 0.4, 0.4), fish(230, 424, 24, "#9ff2e8", "#64dfdf", { rot: -58, belly: "#ffffff" }));
  // musical notes
  s.add(s.halo(252, 428, 30, "#ffe9a8", 0.4, 0.4), note(250, 430, 0.62, "#ffe9a8", { type: "eighth", rot: -8 }));
  s.add(s.halo(310, 386, 26, "#9fe6f0", 0.35, 0.4), note(308, 388, 0.54, "#9fe6f0", { type: "beamed", rot: 10 }));
  s.add(note(368, 318, 0.5, "#ffd1e8", { type: "single", rot: -10 }), note(412, 262, 0.44, "#fff3cf", { type: "eighth", rot: 14 }));
  s.add(clef(286, 470, 0.52, "#9fe6f0", 4.4, 0.65, -12));
  s.add(sparkle(268, 414, 8, "#fff6dc", 0.95), sparkle(332, 344, 7, "#9fe6f0", 0.9), sparkle(398, 288, 8, "#ffe9a8", 0.92), sparkle(452, 226, 7, "#fff", 0.9), sparkle(300, 218, 6, "#bfe6ff", 0.85), sparkle(500, 176, 6, "#ffe9a8", 0.85));

  // foreground sea waves
  s.add(
    waveBand(720, 14, 210, s.lin([[0, "#12487c"], [1, "#0a2a56"]]), 0.4, 820),
    waveBand(754, 12, 170, s.lin([[0, "#0f3a6c"], [1, "#071c40"]]), 2.0, 820),
    waveBand(784, 10, 150, "#071a3e", 4.0, 820),
    strokePath("M0 706 Q50 694 104 704 M140 714 Q190 702 246 712 M410 716 Q470 704 530 714 M540 744 Q574 736 606 742", "#8fe0ec", 4, 'opacity="0.55"'),
    strokePath("M20 762 Q80 748 140 760 M330 768 Q390 754 450 766 M480 788 Q540 774 600 786", "#64c8dc", 4, 'opacity="0.45"'),
  );
  // little fish swimming in the sea (audience)
  s.add(
    fish(516, 732, 44, "#2a8ab8", "#ffd166", { belly: "#64dfdf", rot: -8, opacity: 0.85 }),
    fish(556, 762, 34, "#3a6ea8", "#ff9ab8", { belly: "#9fe6f0", rot: -14, flip: -1, opacity: 0.8 }),
    fish(96, 792, 32, "#1f6a9a", "#64dfdf", { belly: "#8fd8ec", rot: 6, opacity: 0.75 }),
  );
  // bubbles & splash
  for (const [bx, by, br] of [[322, 690, 5], [342, 664, 3.4], [308, 650, 3], [358, 622, 4.2], [332, 606, 2.6]] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="none" stroke="#9fe6f0" stroke-width="2" opacity="0.7"/><circle cx="${bx - br * 0.3}" cy="${by - br * 0.3}" r="${br * 0.3}" fill="#d8fbf6" opacity="0.8"/>`);
  }
  s.add(scatter(7603, 20, [292, 610, 380, 752], ["#d8fbf6", "#9fe6f0"], 1.4, 3.6, 0.5, 0.9));
  s.vignette(0.42, "#03081e");
}

/* ------------------------------------------------------------------ */
/* 77 — The Panda's Paint Box                                          */
/* ------------------------------------------------------------------ */

function bamboo(x: number, baseY: number, h: number, w: number, fill: string, node: string, leafFill: string): string {
  const top = baseY - h;
  let g = `<g>`;
  g += `<rect x="${f(x - w / 2)}" y="${f(top)}" width="${f(w)}" height="${f(h + 10)}" rx="${f(w / 2)}" fill="${fill}"/>`;
  g += `<rect x="${f(x - w / 2 + w * 0.18)}" y="${f(top + 8)}" width="${f(w * 0.2)}" height="${f(h - 14)}" rx="${f(w * 0.1)}" fill="#ffffff" opacity="0.22"/>`;
  for (let y = top + 54; y < baseY - 10; y += 68) {
    g += `<path d="M${f(x - w / 2)} ${f(y)} Q${f(x)} ${f(y + 5)} ${f(x + w / 2)} ${f(y)}" fill="none" stroke="${node}" stroke-width="${f(Math.max(2.4, w * 0.12))}" opacity="0.75"/>`;
    g += `<path d="M${f(x - w / 2)} ${f(y + 5)} Q${f(x)} ${f(y + 10)} ${f(x + w / 2)} ${f(y + 5)}" fill="none" stroke="#ffffff" stroke-width="1.8" opacity="0.35"/>`;
  }
  g += leaf(x - w * 0.3, top + 22, w * 2.2, 200, leafFill, "#d8f4c8");
  g += leaf(x + w * 0.3, top + 46, w * 2.4, -24, leafFill, "#d8f4c8");
  g += leaf(x + w * 0.3, top + 108, w * 2.0, 18, leafFill, "#d8f4c8");
  g += `</g>`;
  return g;
}

function paintSplat(x: number, y: number, r: number, color: string): string {
  let g = "";
  const blobs: Array<[number, number, number]> = [[0, 0, 1], [-0.86, 0.22, 0.5], [0.82, -0.3, 0.56], [0.3, 0.76, 0.46], [-0.42, -0.66, 0.42]];
  for (const [dx, dy, k] of blobs) {
    g += `<circle cx="${f(x + dx * r)}" cy="${f(y + dy * r)}" r="${f(r * 0.44 * k + r * 0.12)}" fill="${color}"/>`;
  }
  return g;
}

export function card77(s: Scene): void {
  const bg = s.lin([
    [0, "#bfe8e0"],
    [0.3, "#d8f2e0"],
    [0.6, "#f0f6d8"],
    [0.85, "#fff0d0"],
    [1, "#ffe2b8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // soft sun & rays
  s.add(s.halo(510, 92, 180, "#fff6c8", 0.8, 0.3));
  s.add(`<circle cx="510" cy="92" r="36" fill="${s.radAt([[0, "#fffbe4"], [0.6, "#ffe98a"], [1, "#ffd25e"]], 510, 92, 38)}" filter="${s.glow(8, 2)}"/>`);
  s.add(
    lightShaft(s, [[510, 92], [250, 200], [160, 430]], "#fff8dc", 0.28, 14),
    lightShaft(s, [[510, 92], [420, 240], [540, 460]], "#fff8dc", 0.22, 14),
  );
  // distant hills
  s.add(
    ridge([[0, 540], [110, 500], [240, 524], [360, 490], [480, 516], [600, 496]], "#b2e0c0", 820, { opacity: 0.85 }),
    ridge([[0, 592], [120, 562], [280, 584], [420, 556], [540, 578], [600, 566]], "#8fd0a0", 820),
  );
  // bamboo grove
  s.add(
    cloud(120, 150, 160, "#ffffff", 0.82),
    cloud(396, 118, 150, "#fffaf0", 0.72),
    bamboo(38, 780, 710, 30, "#5fae68", "#2f7a4c", "#3f9a5c"),
    bamboo(92, 780, 600, 20, "#77c07a", "#3f8a58", "#4faa68"),
    bamboo(556, 780, 730, 32, "#56a464", "#2a7048", "#3a9058"),
    bamboo(500, 780, 610, 20, "#79c27c", "#3f8a58", "#4faa68"),
    bamboo(148, 700, 380, 14, "#9fd49a", "#5aa06a", "#7fc084"),
    bamboo(444, 700, 420, 15, "#9fd49a", "#5aa06a", "#7fc084"),
  );
  // meadow ground
  s.add(
    ridge([[0, 672], [120, 654], [260, 668], [400, 650], [520, 666], [600, 656]], s.lin([[0, "#a4dc88"], [0.5, "#74c078"], [1, "#4fa862"]]), 820),
    ridge([[0, 748], [140, 736], [300, 748], [450, 732], [600, 744]], s.lin([[0, "#68b86e"], [1, "#3a9258"]]), 820),
  );
  s.add(ellipse(248, 706, 130, 22, "#1f5a40", 'opacity="0.32"'));

  // PANDA
  const panda = `<g transform="translate(242 700)">` +
    // legs
    `<ellipse cx="-40" cy="-16" rx="33" ry="23" fill="#2a2838"/><ellipse cx="42" cy="-16" rx="33" ry="23" fill="#2a2838"/>` +
    `<ellipse cx="-42" cy="-14" rx="16" ry="11" fill="#56526a" opacity="0.7"/><ellipse cx="40" cy="-14" rx="16" ry="11" fill="#56526a" opacity="0.7"/>` +
    // body
    `<ellipse cx="0" cy="-126" rx="71" ry="86" fill="${s.radAt([[0, "#ffffff"], [0.6, "#f4f6fa"], [1, "#d4dae6"]], -16, -160, 130)}"/>` +
    `<path d="M-66 -186 C-34 -158 34 -158 66 -186 C60 -204 30 -214 0 -214 C-30 -214 -60 -204 -66 -186 Z" fill="#2a2838"/>` +
    // left arm with palette
    `<path d="M-56 -178 C-84 -170 -98 -152 -92 -132" fill="none" stroke="#2a2838" stroke-width="31" stroke-linecap="round"/>` +
    `<circle cx="-88" cy="-128" r="18" fill="#2a2838"/>` +
    // palette
    `<g transform="rotate(-16 -88 -132)"><ellipse cx="-92" cy="-134" rx="46" ry="32" fill="#eab97c" stroke="#b87a42" stroke-width="4"/><ellipse cx="-116" cy="-124" rx="9" ry="7" fill="#8a5a38"/><circle cx="-112" cy="-144" r="8" fill="#ff6b8a"/><circle cx="-92" cy="-152" r="8" fill="#ffd166"/><circle cx="-72" cy="-146" r="8" fill="#4ecdc4"/><circle cx="-66" cy="-128" r="8" fill="#9b72f2"/><circle cx="-88" cy="-128" r="8" fill="#ff9a4a"/><circle cx="-82" cy="-141" r="4" fill="#ffffff" opacity="0.45"/></g>` +
    // right arm raised with giant brush
    `<path d="M56 -178 C86 -188 108 -214 124 -246" fill="none" stroke="#2a2838" stroke-width="31" stroke-linecap="round"/>` +
    `<circle cx="126" cy="-248" r="19" fill="#2a2838"/>` +
    // brush
    `<g transform="rotate(-49.2 126 -248)"><rect x="120" y="-390" width="12" height="168" rx="6" fill="${s.lin([[0, "#e8b070"], [1, "#b87a42"]])}" transform="rotate(180 126 -306)"/>` +
      `<rect x="117" y="-390" width="18" height="22" rx="4" fill="#cfd9e8"/><rect x="117" y="-384" width="18" height="4" fill="#9fb0c8"/>` +
      `<path d="M117 -390 C114 -414 122 -434 134 -444 C144 -428 148 -408 135 -390 Z" fill="${s.lin([[0, "#ffd166"], [0.35, "#ff8fab"], [0.7, "#4ecdc4"], [1, "#9b72f2"]])}"/>` +
      `<path d="M124 -396 C124 -412 130 -424 136 -430" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      `<circle cx="114" cy="-396" r="6" fill="#ff6b8a"/><circle cx="148" cy="-404" r="5" fill="#ffd166"/><circle cx="140" cy="-384" r="4" fill="#4ecdc4"/>` +
    `</g>` +
    // head
    `<circle cx="0" cy="-240" r="64" fill="${s.radAt([[0, "#ffffff"], [0.62, "#f6f8fb"], [1, "#d8dee8"]], -14, -268, 90)}"/>` +
    `<circle cx="-50" cy="-292" r="23" fill="#2a2838"/><circle cx="50" cy="-292" r="23" fill="#2a2838"/>` +
    `<circle cx="-50" cy="-292" r="11" fill="#4e4a62"/><circle cx="50" cy="-292" r="11" fill="#4e4a62"/>` +
    `<ellipse cx="-25" cy="-250" rx="18" ry="24" fill="#2a2838" transform="rotate(-18 -25 -250)"/>` +
    `<ellipse cx="25" cy="-250" rx="18" ry="24" fill="#2a2838" transform="rotate(18 25 -250)"/>` +
    `<circle cx="-23" cy="-252" r="7.5" fill="#fff"/><circle cx="28" cy="-252" r="7.5" fill="#fff"/>` +
    `<circle cx="-21" cy="-252" r="4.2" fill="#1e1c2c"/><circle cx="30" cy="-252" r="4.2" fill="#1e1c2c"/>` +
    `<circle cx="-19.6" cy="-253.6" r="1.6" fill="#fff"/><circle cx="31.4" cy="-253.6" r="1.6" fill="#fff"/>` +
    `<path d="M-8 -228 Q0 -236 8 -228 Q0 -222 -8 -228 Z" fill="#2a2838"/>` +
    `<path d="M0 -224 L0 -219 M0 -219 Q-8 -212 -15 -217 M0 -219 Q8 -212 15 -217" fill="none" stroke="#2a2838" stroke-width="3.2" stroke-linecap="round"/>` +
    `<circle cx="-40" cy="-228" r="9" fill="#ff9fb0" opacity="0.55"/><circle cx="41" cy="-228" r="9" fill="#ff9fb0" opacity="0.55"/>` +
    // little paint smudges on cheek & ear
    `<circle cx="34" cy="-220" r="4.5" fill="#ff8fab" opacity="0.85"/><circle cx="42" cy="-212" r="3" fill="#4ecdc4" opacity="0.85"/>` +
    `</g>`;
  s.add(panda);
  // hovering flower paint splash at brush tip
  s.add(
    s.halo(494, 306, 70, "#ffe9b0", 0.55, 0.4),
    sparkle(504, 286, 9, "#fffbe4", 0.95), sparkle(478, 304, 6, "#ffb3d0", 0.9), sparkle(516, 326, 6, "#a8f0e8", 0.9),
  );

  // rainbow paint sweep & blooming flowers
  s.add(
    `<path d="M498 322 C564 332 578 396 540 440 C506 478 548 520 566 548" fill="none" stroke="#ff8fab" stroke-width="9" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M490 330 C548 356 546 410 508 446" fill="none" stroke="#ffd166" stroke-width="8" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M486 336 C520 392 478 448 436 482 C402 510 412 564 458 594" fill="none" stroke="#4ecdc4" stroke-width="9" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M482 344 C462 402 420 430 392 468" fill="none" stroke="#9b72f2" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`,
  );
  // splats behind flowers
  s.add(
    paintSplat(534, 368, 34, "#ff8fab"),
    paintSplat(566, 448, 30, "#ffd166"),
    paintSplat(452, 470, 34, "#9b72f2"),
    paintSplat(524, 548, 34, "#ff7a7a"),
    paintSplat(412, 596, 30, "#4ecdc4"),
    paintSplat(380, 440, 26, "#4f8ef7"),
    paintSplat(568, 636, 26, "#c9a0ff"),
  );
  // paint droplets
  s.add(scatter(7701, 34, [356, 300, 590, 650], ["#ff6b8a", "#ffd166", "#4ecdc4", "#9b72f2", "#4f8ef7", "#ff9a4a"], 2, 5.6, 0.55, 0.9));
  // blooming flowers
  s.add(
    rose(534, 366, 36, 18, "#ff8fab", "#ffb3c8", "#ffe0e8", "#c94a72"),
    rose(566, 446, 31, -12, "#ffd166", "#ffe08a", "#fff3c0", "#c98a2a"),
    rose(452, 468, 34, 14, "#b08af2", "#d0b8ff", "#f0e8ff", "#6a4ab8"),
    rose(524, 548, 34, -8, "#ff7a7a", "#ffa3a3", "#ffe0e0", "#c94a4a"),
    roseSmall(412, 594, 26, 12, "#4ecdc4", "#9fe6e0", "#e0fbf8", "#2a8a8a"),
    roseSmall(382, 438, 24, -18, "#4f8ef7", "#9fc0ff", "#e8f0ff", "#2a5ab8"),
    roseSmall(568, 634, 24, 20, "#c9a0ff", "#e0ccff", "#f6f0ff", "#7a5ab8"),
  );
  // smaller painted blossoms & leaves along the sweep
  s.add(
    leaf(506, 402, 30, 30, "#4fae6a", "#b8e8b8"), leaf(478, 520, 28, 150, "#4fae6a", "#b8e8b8"),
    leaf(540, 500, 26, -30, "#3f9a5e", "#b8e8b8"), leaf(420, 520, 24, 170, "#5fbe78", "#b8e8b8"),
    flowerHead(478, 394, 20, "#fff6e8", "#ffb703", 6, 12),
    flowerHead(576, 392, 18, "#ffb3c8", "#fff3c0", 6, -8),
    flowerHead(408, 540, 20, "#fff3c0", "#ff8a4a", 7, 6),
    flowerHead(484, 610, 18, "#ffd6e8", "#ffd166", 6, 20),
    wildflower(330, 690, 70, 16, "#ff8fab", "#ffe08a", "#3f8a56", 7, -6),
    wildflower(566, 706, 78, 17, "#ffd166", "#ff8a4a", "#3f8a56", 7, 6),
    wildflower(452, 690, 56, 13, "#c9b8ff", "#ffe08a", "#3f8a56", 6, 3),
  );

  // paint box foreground
  s.add(
    `<g transform="translate(0 0)">` +
      `<ellipse cx="464" cy="786" rx="118" ry="16" fill="#1f5a40" opacity="0.35"/>` +
      // open lid
      `<path d="M380 726 L396 676 L552 664 L548 716 Z" fill="#a86a3a" stroke="#7a4a2a" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M398 688 L534 678 L530 706 L392 716 Z" fill="#c98a52" opacity="0.75"/>` +
      paintSplat(432, 700, 20, "#ff8fab") + paintSplat(486, 690, 18, "#ffd166") + paintSplat(516, 700, 16, "#4ecdc4") +
      // box body
      `<path d="M370 726 L554 716 L562 776 C500 790 430 790 366 780 Z" fill="${s.lin([[0, "#e0a868"], [0.55, "#c98a52"], [1, "#9a5e34"]])}" stroke="#7a4a2a" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M370 726 L554 716 L556 734 L368 744 Z" fill="#f0bc7c"/>` +
      // paint pots
      [["#ff6b8a", 392], ["#ffd166", 420], ["#7fd66a", 448], ["#4ecdc4", 476], ["#4f8ef7", 504], ["#9b72f2", 532]].map(([c, x]) => `<circle cx="${x}" cy="${734 + ((Number(x) - 392) * -0.011)}" r="11.5" fill="${c}" stroke="#fff3dc" stroke-width="2.5"/><path d="M${Number(x) - 5} ${731 + ((Number(x) - 392) * -0.011)} q5 -4 10 0" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`).join("") +
      `<path d="M386 764 Q460 772 540 760" fill="none" stroke="#7a4a2a" stroke-width="3" opacity="0.5"/>` +
      // tiny heart carving on box front
      heart(462, 762, 9, "#ffe9c8", 'opacity="0.75"') +
    `</g>` +
    // paint water jar with brushes
    `<g transform="translate(340 754)">` +
      `<ellipse cx="0" cy="30" rx="34" ry="6" fill="#1f5a40" opacity="0.32"/>` +
      `<path d="M-22 -6 L22 -6 L19 26 C10 32 -10 32 -19 26 Z" fill="#d8f0ee" opacity="0.75" stroke="#ffffff" stroke-width="3"/>` +
      `<path d="M-19 8 L19 8 L17 25 C9 30 -9 30 -17 25 Z" fill="#8fd8e8" opacity="0.85"/>` +
      `<path d="M-9 -6 L-18 -62" stroke="#b87a42" stroke-width="6" stroke-linecap="round"/><path d="M-19 -62 C-24 -74 -12 -80 -8 -68 Z" fill="#ff8fab"/>` +
      `<path d="M4 -6 L18 -54" stroke="#c98a52" stroke-width="6" stroke-linecap="round"/><path d="M18 -54 C24 -64 32 -58 26 -48 Z" fill="#4ecdc4"/>` +
      `<path d="M-14 -2 L-14 16" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
    `</g>`,
  );
  // spilled rainbow paint puddle bottom-left
  s.add(
    `<path d="M28 786 C36 764 88 756 132 764 C162 770 166 788 138 794 C96 802 40 798 28 786 Z" fill="#fff3dc" opacity="0.8"/>`,
    `<path d="M48 786 C58 772 90 770 106 778 C98 790 62 794 48 786 Z" fill="#ff8fab" opacity="0.8"/>`,
    `<path d="M96 782 C104 770 132 770 144 780 C136 790 108 792 96 782 Z" fill="#ffd166" opacity="0.8"/>`,
    `<path d="M72 786 C80 780 96 780 102 786 C94 792 78 792 72 786 Z" fill="#4ecdc4" opacity="0.85"/>`,
  );
  // butterflies, grass & sparkles
  for (const [bx, by, bc, rot] of [[176, 468, "#ffb3d0", -16], [574, 260, "#ffd166", 12]] as const) {
    s.add(`<g transform="translate(${bx} ${by}) rotate(${rot})"><path d="M0 0 C-14 -20 -26 -8 -3 4 Z" fill="${bc}"/><path d="M0 0 C14 -20 26 -8 3 4 Z" fill="${bc}" opacity="0.85"/><path d="M0 2 C-10 14 -20 8 -3 3 Z" fill="#fff6e8"/><path d="M0 2 C10 14 20 8 3 3 Z" fill="#fff6e8"/><path d="M0 -6 L0 8" stroke="#4a3a2a" stroke-width="2" stroke-linecap="round"/></g>`);
  }
  s.add(
    grassTuft(24, 786, 34, "#2a7a4c"), grassTuft(586, 790, 36, "#2a7a4c"), grassTuft(196, 786, 26, "#2a7a4c"),
    sparkle(346, 262, 7, "#fffbe4", 0.9), sparkle(432, 250, 6, "#ffd1e8", 0.85), sparkle(576, 190, 6, "#fffbe4", 0.85),
    sparkle(314, 410, 5, "#fffbe4", 0.8), sparkle(536, 506, 6, "#fffbe4", 0.85),
  );
  s.add(dust(7702, 26, [360, 320], [560, 620], 80, ["#fff6dc", "#ffd1e8", "#b8f0e8"], { rMax: 2.4, sparkle: 0.4, oMin: 0.35, oMax: 0.9 }));
  s.vignette(0.2, "#123a34");
}

/* ------------------------------------------------------------------ */
/* 78 — The Paper Airplane Pilot                                       */
/* ------------------------------------------------------------------ */

export function card78(s: Scene): void {
  const sky = s.lin([
    [0, "#2f8fd8"],
    [0.3, "#5cb4e8"],
    [0.58, "#9cd8f2"],
    [0.8, "#d8f0f4"],
    [1, "#fff0d6"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun
  s.add(s.halo(84, 98, 160, "#fff6c8", 0.85, 0.3));
  s.add(`<circle cx="84" cy="98" r="40" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffe98a"], [1, "#ffce58"]], 84, 98, 42)}" filter="${s.glow(9, 2)}"/>`);
  // clouds
  s.add(
    cloud(486, 126, 230, "#ffffff", 0.95),
    cloud(556, 176, 140, "#fff8ec", 0.8),
    cloud(132, 252, 190, "#ffffff", 0.88),
    cloud(512, 306, 170, "#fffaf2", 0.82),
    cloud(58, 400, 130, "#ffffff", 0.78),
    cloud(352, 190, 120, "#ffffff", 0.55),
  );
  // distant mountains with snow caps
  s.add(
    ridge([[0, 604], [80, 548], [150, 590], [250, 512], [350, 588], [450, 524], [540, 584], [600, 550]], "#9cc4dc", 820, { opacity: 0.9 }),
    poly([[228, 536], [250, 512], [272, 530], [258, 538], [248, 526], [238, 540]], "#ffffff", 'opacity="0.9"'),
    poly([[428, 542], [450, 524], [472, 540], [458, 546], [448, 534], [438, 548]], "#ffffff", 'opacity="0.9"'),
    ridge([[0, 656], [86, 604], [180, 644], [286, 576], [396, 642], [500, 592], [600, 632]], "#5f9cb8", 820),
    poly([[262, 604], [286, 576], [310, 600], [296, 606], [286, 588], [274, 608]], "#eaf6fc", 'opacity="0.92"'),
    poly([[476, 614], [500, 592], [524, 612], [510, 618], [500, 604], [488, 620]], "#eaf6fc", 'opacity="0.92"'),
    ridge([[0, 704], [110, 668], [230, 692], [356, 650], [470, 686], [600, 660]], s.lin([[0, "#3f8498"], [1, "#2a647c"]]), 820),
  );
  // winding river in valley
  s.add(
    `<path d="M300 660 C330 680 250 696 272 716 C290 734 230 752 200 800 L286 800 C300 764 350 742 328 716 C310 694 358 678 340 656 Z" fill="${s.lin([[0, "#c8ecf6"], [1, "#8fd0e8"]])}" opacity="0.85"/>`,
    strokePath("M312 668 C334 686 268 700 288 718 C304 734 252 754 224 794", "#ffffff", 3, 'opacity="0.6"'),
  );
  // tiny pines on front ridge
  for (const [px, py, ph] of [[40, 706, 42], [86, 690, 36], [156, 700, 34], [500, 704, 38], [552, 698, 44], [588, 720, 32]] as const) {
    s.add(pine(px, py, ph, "#245a6e", 0.9));
  }
  // clouds low in the valley
  s.add(
    cloud(150, 636, 150, "#ffffff", 0.75),
    cloud(486, 610, 170, "#ffffff", 0.7),
    cloud(372, 676, 130, "#f6fbff", 0.6),
  );

  // flight trail loop
  s.add(
    strokePath("M36 610 C10 548 62 498 138 508 C186 514 204 540 180 560 C160 578 118 564 130 534", "#ffffff", 4.4, 'stroke-dasharray="3 12" opacity="0.75"'),
    strokePath("M60 548 C104 512 166 520 208 552", "#ffffff", 3, 'stroke-dasharray="2 10" opacity="0.5"'),
  );
  // tiny distant paper planes
  s.add(
    `<g transform="translate(92 320) rotate(-14) scale(0.32)"><path d="M80 0 L-70 -44 L-26 -6 Z" fill="#ffffff"/><path d="M80 0 L-26 -6 L-60 40 Z" fill="#dceaf8"/><path d="M80 0 L-26 -6 L-36 16 Z" fill="#b8d0e8"/></g>`,
    `<g transform="translate(530 250) rotate(-20) scale(0.24)"><path d="M80 0 L-70 -44 L-26 -6 Z" fill="#ffffff"/><path d="M80 0 L-26 -6 L-60 40 Z" fill="#dceaf8"/><path d="M80 0 L-26 -6 L-36 16 Z" fill="#b8d0e8"/></g>`,
    gull(210, 168, 0.5, "#4a7a9a", 0.6, 2.6),
    gull(242, 152, 0.36, "#4a7a9a", 0.55, 2.6),
    gull(430, 370, 0.42, "#4a7a9a", 0.55, 2.6),
  );

  // THE PAPER AIRPLANE
  const N: Pt = [184, 0], A: Pt = [-152, -102], B: Pt = [-56, -16], Cc: Pt = [-96, 52], D: Pt = [-138, 112], E: Pt = [-22, 34];
  const plane = `<g transform="translate(286 430) rotate(-15)">` +
    // far wing
    poly([N, A, B], "#d4e4f6") +
    poly([N, A, [-70, -30]], "#e8f1fb") +
    // lower wing
    poly([N, B, E], "#ffffff") +
    poly([N, E, D], "#eef5fd") +
    // inner keel shadow
    poly([N, B, Cc], "#b6cde6") +
    poly([N, Cc, [-58, 62]], "#cbdcf0") +
    // wing shading along lower edge
    poly([[-138, 112], E, [-22, 34]], "#dbe9f8") +
    // fold creases
    strokePath("M184 0 L-56 -16", "#8aa8c8", 2.6, 'opacity="0.65"') +
    strokePath("M184 0 L-96 52", "#7a98b8", 2.6, 'opacity="0.55"') +
    strokePath("M-56 -16 L-152 -102", "#7a98b8", 2.2, 'opacity="0.4"') +
    strokePath("M-96 52 L-138 112", "#7a98b8", 2.2, 'opacity="0.4"') +
    strokePath("M-96 52 L-22 34", "#7a98b8", 2, 'opacity="0.35"') +
    // wing highlight
    strokePath("M154 2 L-40 -28", "#ffffff", 5, 'opacity="0.8"') +
    // little roundel / compass star on the wing
    `<g transform="translate(36 12)"><circle r="17" fill="#4f8ef7"/><circle r="17" fill="none" stroke="#fff" stroke-width="3"/><path d="M0 -11 L3.4 -3.4 L11 0 L3.4 3.4 L0 11 L-3.4 3.4 L-11 0 L-3.4 -3.4 Z" fill="#fff"/></g>` +
    // rivet / fold patch details
    `<path d="M-104 84 L-80 66 M-92 92 L-70 76" stroke="#b8cde4" stroke-width="3" stroke-linecap="round" opacity="0.8"/>` +
    // motion streaks behind wing
    strokePath("M-168 -56 L-206 -42 M-152 86 L-198 100 M-144 -88 L-178 -104", "#ffffff", 5, 'opacity="0.65"') +
    strokePath("M-164 -40 L-188 -31", "#dff2ff", 4, 'opacity="0.5"') +
    `</g>`;
  s.add(plane);

  // MOUSE PILOT (local coords in plane's frame, positioned above the wing)
  const mp = `<g transform="translate(286 430) rotate(-15)">` +
    // tail curling behind
    `<path d="M-34 -30 C-64 -22 -78 -40 -68 -56 C-62 -66 -48 -62 -50 -50" fill="none" stroke="#ffb6c8" stroke-width="6" stroke-linecap="round"/>` +
    // scarf streaming behind
    `<path d="M-24 -94 C-62 -108 -104 -86 -146 -104 C-160 -110 -170 -104 -176 -96 C-150 -84 -112 -62 -78 -76 C-56 -84 -40 -86 -22 -78 Z" fill="${s.lin([[0, "#ff7a7a"], [1, "#d93e58"]])}"/>` +
    `<path d="M-70 -98 C-88 -96 -104 -90 -120 -96 M-120 -96 L-136 -102 C-128 -92 -120 -88 -112 -86" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M-150 -102 L-164 -108 M-148 -96 L-162 -92 M-142 -90 L-154 -82" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>` +
    // body / aviator jacket
    `<ellipse cx="-12" cy="-48" rx="29" ry="31" fill="${s.lin([[0, "#b87a4a"], [1, "#7a4a2c"]])}"/>` +
    `<path d="M-34 -58 C-24 -70 0 -70 10 -56 C0 -52 -24 -52 -34 -58 Z" fill="#f6e2c0"/>` +
    `<circle cx="-12" cy="-38" r="5" fill="#ffd166"/><circle cx="-12" cy="-38" r="2.4" fill="#c98a2a"/>` +
    // arms: left gripping cockpit edge, right waving
    `<path d="M-32 -52 C-48 -42 -52 -28 -44 -16" fill="none" stroke="#8f5a36" stroke-width="14" stroke-linecap="round"/>` +
    `<circle cx="-43" cy="-14" r="8" fill="#f6e2c0"/>` +
    `<path d="M10 -52 C26 -62 36 -76 40 -90" fill="none" stroke="#8f5a36" stroke-width="14" stroke-linecap="round"/>` +
    `<circle cx="41" cy="-93" r="8.5" fill="#f6e2c0"/>` +
    // head
    `<circle cx="-8" cy="-90" r="29" fill="${s.radAt([[0, "#d8d4e0"], [0.65, "#aaa4ba"], [1, "#807a96"]], -14, -100, 40)}"/>` +
    // ears
    `<circle cx="-34" cy="-110" r="18" fill="#b8b2c8"/><circle cx="-34" cy="-110" r="10.5" fill="#ffb6c8"/>` +
    `<circle cx="18" cy="-114" r="18" fill="#b8b2c8"/><circle cx="18" cy="-114" r="10.5" fill="#ffb6c8"/>` +
    // aviator cap
    `<path d="M-36 -96 C-38 -118 -16 -128 4 -124 C22 -122 32 -108 28 -92 C18 -106 0 -112 -14 -108 C-24 -104 -30 -96 -36 -96 Z" fill="#7a4a2c"/>` +
    `<path d="M-36 -96 C-42 -88 -36 -80 -28 -82 L-22 -92 Z" fill="#6a3e24"/>` +
    `<path d="M28 -94 C34 -86 28 -78 20 -82 L18 -92 Z" fill="#6a3e24"/>` +
    // goggle strap
    `<path d="M-36 -100 C-12 -112 14 -112 28 -98" fill="none" stroke="#4a2a18" stroke-width="6" opacity="0.8"/>` +
    // goggles over eyes
    `<circle cx="-19" cy="-90" r="12.5" fill="#8a5a34" stroke="#3a2214" stroke-width="2.4"/><circle cx="-19" cy="-90" r="9" fill="${s.lin([[0, "#d8f6ff"], [1, "#6fc4ee"]])}"/>` +
    `<circle cx="-17" cy="-88" r="3.2" fill="#22304a"/><circle cx="-16" cy="-90" r="1.2" fill="#fff"/>` +
    `<circle cx="8" cy="-92" r="12.5" fill="#8a5a34" stroke="#3a2214" stroke-width="2.4"/><circle cx="8" cy="-92" r="9" fill="${s.lin([[0, "#d8f6ff"], [1, "#6fc4ee"]])}"/>` +
    `<circle cx="10" cy="-90" r="3.2" fill="#22304a"/><circle cx="11" cy="-92" r="1.2" fill="#fff"/>` +
    `<path d="M-7 -92 Q-5 -96 -3 -92" fill="none" stroke="#3a2214" stroke-width="3"/>` +
    // muzzle, nose, smile, whiskers, rosy cheeks
    `<ellipse cx="-4" cy="-76" rx="14" ry="10.5" fill="#ece8f0"/>` +
    `<ellipse cx="-2" cy="-80" rx="5.4" ry="4" fill="#ff8fa3"/>` +
    `<path d="M-6 -73 Q-2 -69 2 -73" fill="none" stroke="#5a4a6a" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M-14 -78 L-34 -84 M-14 -74 L-36 -72 M8 -78 L26 -86 M8 -74 L28 -74" stroke="#6a5a7a" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>` +
    `<circle cx="-23" cy="-76" r="5" fill="#ff9fb0" opacity="0.55"/><circle cx="16" cy="-78" r="5" fill="#ff9fb0" opacity="0.55"/>` +
    `</g>`;
  s.add(mp);
  // sparkles around the flight path
  s.add(
    sparkle(486, 388, 8, "#fff8e0", 0.95), sparkle(124, 468, 7, "#ffffff", 0.9), sparkle(240, 548, 6, "#fff3c4", 0.85),
    sparkle(560, 468, 6, "#ffffff", 0.85), sparkle(66, 470, 5, "#fff8e0", 0.85), sparkle(408, 554, 6, "#fff8e0", 0.85),
  );
  // foreground cloud sea
  s.add(
    cloudBank(746, 15, 230, "#e8f6fc", 0.4, 820, 0.95),
    cloudBank(774, 12, 190, "#ffffff", 1.8, 820, 0.97),
    cloud(74, 782, 240, "#f6fcff", 0.97),
    cloud(520, 788, 250, "#eef8fe", 0.96),
    cloud(300, 796, 190, "#ffffff", 0.9),
    cloud(160, 760, 130, "#ffffff", 0.55),
    cloud(430, 766, 140, "#ffffff", 0.5),
  );
  s.vignette(0.2, "#123a5c");
}

/* ------------------------------------------------------------------ */
/* 79 — The Cactus Orchestra                                           */
/* ------------------------------------------------------------------ */

function armadillo(x: number, y: number, sc: number, flip: number, accent: string, dance = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc * flip)} ${f(sc)})">` +
    // tail
    `<path d="M-38 -34 C-62 -32 -74 -44 -78 -58 C-66 -54 -54 -48 -36 -46 Z" fill="#b07a52"/>` +
    // back leg
    `<path d="M-22 -18 C-26 -6 -28 0 -24 2" stroke="#9a6440" stroke-width="9" stroke-linecap="round" fill="none"/>` +
    `<ellipse cx="-24" cy="2" rx="10" ry="4" fill="#8a5638"/>` +
    // body shell
    `<path d="M-44 -30 C-44 -70 -12 -86 16 -80 C36 -76 48 -58 48 -36 C44 -18 22 -10 0 -10 C-24 -10 -40 -16 -44 -30 Z" fill="${s0("#c98a5a", "#8a5638")}"/>` +
    // shell bands
    `<path d="M-28 -70 C-22 -50 -22 -28 -28 -14 M-10 -82 C-4 -58 -4 -30 -10 -11 M10 -83 C16 -60 16 -32 10 -11 M28 -78 C34 -60 34 -38 28 -16" fill="none" stroke="#6a3e26" stroke-width="4" opacity="0.65"/>` +
    `<path d="M-34 -60 C-20 -80 14 -88 34 -74" fill="none" stroke="#f0c090" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
    // belly
    `<path d="M-36 -26 C-16 -12 20 -10 42 -26 C40 -14 18 -4 -2 -4 C-22 -4 -34 -12 -36 -26 Z" fill="#f0cfa0"/>` +
    // head + snout
    `<path d="M36 -58 C48 -70 66 -72 76 -62 C84 -54 82 -44 72 -42 C58 -40 44 -44 36 -48 Z" fill="#d09a68"/>` +
    `<path d="M74 -62 C86 -62 94 -58 98 -52 C90 -48 80 -48 74 -50 Z" fill="#c98a5a"/>` +
    `<circle cx="95" cy="-53" r="4.6" fill="#3a2420"/>` +
    `<circle cx="64" cy="-60" r="4" fill="#2a1c24"/><circle cx="65" cy="-61.4" r="1.4" fill="#fff"/>` +
    `<path d="M74 -46 Q82 -42 88 -48" fill="none" stroke="#6a3e2a" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="62" cy="-48" r="5.5" fill="#ff9a9a" opacity="0.5"/>` +
    // ear
    `<path d="M46 -68 C44 -82 56 -86 60 -74 Z" fill="#b07a52"/>` +
    // arm with maraca / raised
    `<path d="M30 -58 C46 -74 54 -92 50 -106" fill="none" stroke="#c98a5a" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="50" cy="-108" r="8" fill="#d09a68"/>` +
    // accent (flower / neckerchief)
    accent +
    // front dancing leg kicked up
    `<path d="M0 -10 C4 4 10 12 20 12" stroke="#b07a52" stroke-width="11" stroke-linecap="round" fill="none"/>` +
    `<ellipse cx="24" cy="12" rx="11" ry="5" fill="#8a5638"/>` +
    // motion swirls
    `<path d="M-64 -88 C-78 -74 -80 -58 -72 -44 M62 0 C74 -4 82 -14 84 -26" fill="none" stroke="#ffe6c0" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
    `<circle cx="-66" cy="-98" r="4" fill="#ffe6c0" opacity="0.7"/><circle cx="88" cy="-38" r="3.4" fill="#ffe6c0" opacity="0.6"/>` +
    `</g>`
  );
}
// tiny local gradient helper alias to keep armadillo signature tidy
function s0(a: string, b: string): string {
  return `url(#armadillo-shell)`;
}

export function card79(s: Scene): void {
  // register the shared shell gradient
  s.defs.push(
    `<linearGradient id="armadillo-shell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0a878"/><stop offset="0.55" stop-color="#c08454"/><stop offset="1" stop-color="#7a4a30"/></linearGradient>`,
  );
  const sky = s.lin([
    [0, "#2a1452"],
    [0.22, "#642066"],
    [0.44, "#b83a64"],
    [0.62, "#ea644e"],
    [0.8, "#ffa24c"],
    [1, "#ffd27a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(7901, 26, [0, 0, 600, 230], ["#ffe9c0", "#fff3e0", "#ffd1c8"], { rMax: 1.8, sparkle: 0.24, sparkleR: 5.5, oMax: 0.85 }));
  // sun
  s.add(s.halo(300, 430, 300, "#ffe0a0", 0.7, 0.32));
  s.add(`<circle cx="300" cy="430" r="96" fill="${s.radAt([[0, "#fffbe0"], [0.45, "#ffe08a"], [0.82, "#ffb04a"], [1, "#ff8a3a"]], 300, 430, 100)}" filter="${s.glow(14, 2)}"/>`);
  s.add(
    cloud(102, 140, 190, "#6e2768", 0.45),
    cloud(492, 108, 180, "#8a3272", 0.42),
    cloud(462, 238, 170, "#d8586a", 0.48),
    cloud(120, 268, 160, "#c24a6a", 0.42),
  );
  s.add(gull(210, 168, 0.62, "#ffd6b0", 0.7, 2.8), gull(250, 150, 0.45, "#ffd6b0", 0.65, 2.8), gull(420, 190, 0.5, "#ffd6b0", 0.65, 2.8));

  // mesas & desert ridges
  s.add(
    `<path d="M-20 590 L-20 486 C20 478 34 466 42 438 L120 434 C130 456 150 468 196 476 L196 590 Z" fill="#7a2a5a" opacity="0.85"/>`,
    `<path d="M400 590 L400 496 C440 488 456 470 470 442 L548 438 C560 460 582 470 620 476 L620 590 Z" fill="#6a2456" opacity="0.88"/>`,
    `<path d="M230 520 C260 496 316 490 356 502 C388 492 428 500 448 522 L448 590 L210 590 Z" fill="#8a2e5c" opacity="0.75"/>`,
    ridge([[0, 566], [100, 540], [220, 556], [340, 534], [470, 552], [600, 536]], "#5c1f4c", 820, { opacity: 0.92 }),
  );
  // desert ground
  s.add(
    ridge([[0, 616], [120, 594], [260, 612], [400, 590], [530, 610], [600, 600]], s.lin([[0, "#f2a05e"], [0.5, "#d06848"], [1, "#9a3c40"]]), 820),
    ridge([[0, 706], [150, 678], [320, 696], [470, 670], [600, 690]], s.lin([[0, "#d86848"], [0.55, "#a8443e"], [1, "#702a3c"]]), 820),
    ridge([[0, 776], [150, 760], [320, 772], [480, 752], [600, 768]], s.lin([[0, "#b04a40"], [0.5, "#7a2e3c"], [1, "#4a1c32"]]), 820),
  );
  s.add(strokePath("M60 648 Q150 636 240 648 M360 636 Q450 626 540 640 M110 744 Q220 728 330 742 M390 732 Q470 720 560 734", "#ffcf8a", 3, 'opacity="0.35"'));

  // papel picado bunting
  s.add(strokePath("M-10 66 Q170 128 350 70", "#ffe0b0", 3.4), strokePath("M310 62 Q460 118 610 56", "#ffe0b0", 3.4));
  {
    const cols = ["#ffd166", "#4ecdc4", "#ff6b8a", "#9b72f2", "#7fd66a", "#ff9a4a", "#ffe9d8"];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) / 8;
      const x = -10 + t * 360;
      const y = 66 + (128 - 66) * 4 * t * (1 - t) * 0.86;
      s.add(`<path d="M${f(x - 15)} ${f(y)} L${f(x + 15)} ${f(y)} L${f(x)} ${f(y + 28)} Z" fill="${cols[i % cols.length]}"/>`);
      const x2 = 310 + t * 300;
      const y2 = 62 + (118 - 62) * 4 * t * (1 - t) * 0.62;
      s.add(`<path d="M${f(x2 - 15)} ${f(y2)} L${f(x2 + 15)} ${f(y2)} L${f(x2)} ${f(y2 + 28)} Z" fill="${cols[(i + 3) % cols.length]}"/>`);
    }
  }

  // ground shadows for performers
  s.add(
    ellipse(128, 706, 84, 16, "#3a1434", 'opacity="0.5"'),
    ellipse(300, 728, 80, 16, "#3a1434", 'opacity="0.5"'),
    ellipse(468, 706, 84, 16, "#3a1434", 'opacity="0.5"'),
    ellipse(148, 776, 76, 14, "#2a0e2c", 'opacity="0.5"'),
    ellipse(456, 780, 76, 14, "#2a0e2c", 'opacity="0.5"'),
  );
  // glow behind band
  s.add(s.halo(300, 560, 260, "#ffb05a", 0.25, 0.45));

  // CACTUS 1 (left): guitarist with sombrero
  const cg = s.lin([[0, "#7fd68a"], [0.45, "#4fae6e"], [1, "#237a58"]]);
  s.add(
    `<g transform="translate(128 706)">` +
      // arms behind body
      `<path d="M-20 -100 C-58 -104 -70 -84 -70 -52" fill="none" stroke="#3f9a64" stroke-width="26" stroke-linecap="round"/>` +
      `<path d="M-58 -96 C-50 -90 -44 -82 -40 -72" fill="none" stroke="#a8e6a8" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
      `<path d="M20 -96 C52 -98 66 -82 66 -56" fill="none" stroke="#3f9a64" stroke-width="26" stroke-linecap="round"/>` +
      // body
      `<rect x="-29" y="-238" width="58" height="240" rx="29" fill="${cg}"/>` +
      `<path d="M-14 -230 L-14 -8 M2 -232 L2 -6 M16 -226 L16 -10" stroke="#1f6a4c" stroke-width="3.4" opacity="0.45"/>` +
      `<path d="M-20 -226 C-24 -160 -24 -90 -20 -16" fill="none" stroke="#c8f4c0" stroke-width="5" opacity="0.5" stroke-linecap="round"/>` +
      // spines
      [
        [-29, -190, -1], [-29, -150, -1], [-29, -110, -1], [-29, -70, -1], [29, -196, 1], [29, -156, 1], [29, -116, 1], [29, -76, 1], [12, -212, 1], [-12, -178, -1],
      ].map(([px, py, d]) => `<path d="M${px} ${py} l${d * 10} -4 M${px} ${py} l${d * 9} 4" stroke="#ffe9a8" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>`).join("") +
      // face
      `<path d="M-16 -150 Q-10 -158 -4 -150 M4 -150 Q10 -158 16 -150" fill="none" stroke="#1c3a2c" stroke-width="4.4" stroke-linecap="round"/>` +
      `<path d="M-8 -136 Q0 -126 8 -136 Q0 -131 -8 -136 Z" fill="#3a1c2c"/>` +
      `<circle cx="-20" cy="-136" r="7" fill="#ff9a8a" opacity="0.55"/><circle cx="20" cy="-136" r="7" fill="#ff9a8a" opacity="0.55"/>` +
      // sombrero
      `<ellipse cx="0" cy="-236" rx="66" ry="16" fill="#f2b24a"/><ellipse cx="0" cy="-240" rx="66" ry="15" fill="#ffd166"/>` +
      `<path d="M-28 -242 C-26 -272 26 -272 28 -242 Z" fill="#f6bd52"/>` +
      `<path d="M-29 -246 C-10 -238 10 -238 29 -246" fill="none" stroke="#e8556a" stroke-width="7"/>` +
      `<path d="M-18 -258 L18 -258" stroke="#ffe9b0" stroke-width="4" stroke-dasharray="4 7" opacity="0.8"/>` +
      `<circle cx="0" cy="-242" r="5" fill="#4ecdc4"/>` +
      // guitar (in front)
      `<g transform="rotate(-28 12 -70) translate(0 -44)">` +
        `<rect x="2" y="-98" width="13" height="104" rx="5" fill="#6a3e22"/><rect x="5" y="-94" width="3.4" height="96" rx="1.7" fill="#c98a5a" opacity="0.7"/>` +
        `<rect x="-3" y="-118" width="23" height="28" rx="6" fill="#4a2a18"/>` +
        `<circle cx="-2" cy="-110" r="4.4" fill="#ffd166"/><circle cx="20" cy="-108" r="4.4" fill="#ffd166"/><circle cx="-2" cy="-97" r="4.4" fill="#ffd166"/><circle cx="20" cy="-95" r="4.4" fill="#ffd166"/>` +
        `<ellipse cx="8" cy="14" rx="37" ry="32" fill="${s.lin([[0, "#ffd08a"], [0.5, "#e8984a"], [1, "#a85e2c"]])}" stroke="#7a4220" stroke-width="3.4"/>` +
        `<ellipse cx="8" cy="-12" rx="27" ry="23" fill="#f2b45e"/>` +
        `<circle cx="8" cy="2" r="13" fill="#2a1610"/><circle cx="8" cy="2" r="15.5" fill="none" stroke="#ffe0a0" stroke-width="3" opacity="0.8"/>` +
        `<circle cx="8" cy="2" r="8" fill="#4a2a1a"/>` +
        `<rect x="-2" y="23" width="22" height="7" rx="3" fill="#3a1e14"/>` +
        `<path d="M4 -114 L4 26 M8 -114 L8 26 M12 -114 L12 26" stroke="#fff3d0" stroke-width="1.8" opacity="0.85"/>` +
        `<path d="M-26 12 C-26 -8 42 -8 42 12" fill="none" stroke="#7a4426" stroke-width="5"/>` +
      `</g>` +
      // strumming arm over guitar
      `<path d="M22 -88 C42 -80 52 -66 40 -52" fill="none" stroke="#4fae6e" stroke-width="22" stroke-linecap="round"/>` +
      `<path d="M22 -96 C36 -88 44 -78 42 -66" fill="none" stroke="#c8f4c0" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
      // flowers on cactus
      flowerHead(-18, -220, 13, "#ff8fab", "#ffe08a", 6, 10) +
      flowerHead(22, -208, 11, "#ffd166", "#ff8a4a", 6, -8) +
      `</g>`,
  );

  // CACTUS 2 (centre): maraca player with flower crown
  s.add(
    `<g transform="translate(300 726)">` +
      // raised arms behind
      `<path d="M-28 -160 C-62 -186 -78 -220 -82 -256" fill="none" stroke="#3f9a64" stroke-width="28" stroke-linecap="round"/>` +
      `<path d="M-46 -184 C-60 -206 -68 -228 -70 -248" fill="none" stroke="#b8f0b0" stroke-width="4.4" stroke-linecap="round" opacity="0.45"/>` +
      `<path d="M28 -160 C62 -186 78 -220 82 -252" fill="none" stroke="#46a46a" stroke-width="28" stroke-linecap="round"/>` +
      `<path d="M48 -186 C62 -208 70 -228 72 -244" fill="none" stroke="#b8f0b0" stroke-width="4.4" stroke-linecap="round" opacity="0.45"/>` +
      // body
      `<rect x="-33" y="-278" width="66" height="280" rx="33" fill="${s.lin([[0, "#8fe096"], [0.5, "#55b474"], [1, "#2a825c"]])}"/>` +
      `<path d="M-16 -268 L-16 -8 M2 -270 L2 -6 M18 -264 L18 -10" stroke="#1f6a4c" stroke-width="3.6" opacity="0.45"/>` +
      `<path d="M-23 -262 C-27 -180 -27 -100 -23 -16" fill="none" stroke="#d8f8cc" stroke-width="5.4" opacity="0.5" stroke-linecap="round"/>` +
      [
        [-33, -222, -1], [-33, -176, -1], [-33, -130, -1], [-33, -84, -1], [33, -228, 1], [33, -182, 1], [33, -136, 1], [33, -90, 1], [14, -250, 1], [-14, -200, -1],
      ].map(([px, py, d]) => `<path d="M${px} ${py} l${d * 11} -4 M${px} ${py} l${d * 10} 4" stroke="#ffe9a8" stroke-width="2.8" stroke-linecap="round" opacity="0.85"/>`).join("") +
      // face (singing)
      `<path d="M-20 -206 Q-13 -216 -6 -206 M6 -206 Q13 -216 20 -206" fill="none" stroke="#1c3a2c" stroke-width="4.8" stroke-linecap="round"/>` +
      `<ellipse cx="0" cy="-184" rx="11" ry="13" fill="#3a1c2c"/><ellipse cx="0" cy="-179" rx="6" ry="5" fill="#ff8a9a"/>` +
      `<circle cx="-24" cy="-190" r="8" fill="#ff9a8a" opacity="0.55"/><circle cx="24" cy="-190" r="8" fill="#ff9a8a" opacity="0.55"/>` +
      // flower crown
      flowerHead(-24, -276, 15, "#ff8fab", "#ffe08a", 6, 8) +
      flowerHead(0, -286, 17, "#ffd166", "#ff8a4a", 7, 0) +
      flowerHead(24, -274, 15, "#c9a0ff", "#ffe08a", 6, -10) +
      leaf(-34, -268, 22, -160, "#3f9a64", "#b8f0b0") + leaf(34, -268, 22, -22, "#3f9a64", "#b8f0b0") +
      // maracas
      `<g transform="rotate(-18 -82 -270)"><rect x="-86" y="-286" width="8" height="34" rx="4" fill="#b87a42"/><ellipse cx="-82" cy="-298" rx="18" ry="22" fill="${s.lin([[0, "#ffd166"], [1, "#f08a4a"]])}"/><path d="M-94 -302 C-88 -308 -76 -308 -70 -302 M-94 -294 C-88 -300 -76 -300 -70 -294" fill="none" stroke="#e8556a" stroke-width="4" stroke-linecap="round"/><circle cx="-72" cy="-314" r="4" fill="#ffd166"/></g>` +
      `<g transform="rotate(18 82 -266)"><rect x="78" y="-282" width="8" height="34" rx="4" fill="#b87a42"/><ellipse cx="82" cy="-294" rx="18" ry="22" fill="${s.lin([[0, "#4ecdc4"], [1, "#2a9aa8"]])}"/><path d="M70 -298 C76 -304 88 -304 94 -298 M70 -290 C76 -296 88 -296 94 -290" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/><circle cx="94" cy="-310" r="4" fill="#ffd166"/></g>` +
      // shake marks
      `<path d="M-112 -322 C-118 -310 -118 -298 -112 -288 M-122 -334 C-132 -314 -132 -296 -122 -278 M114 -318 C120 -306 120 -294 114 -284 M124 -330 C134 -310 134 -292 124 -274" fill="none" stroke="#ffe6b0" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
      `<circle cx="-62" cy="-322" r="4.4" fill="#ff8fab"/><circle cx="60" cy="-330" r="4.4" fill="#4ecdc4"/><circle cx="-104" cy="-262" r="3.6" fill="#ffd166"/>` +
      `</g>`,
  );

  // CACTUS 3 (right): trumpeter with bandana
  s.add(
    `<g transform="translate(468 706)">` +
      `<path d="M-20 -102 C-56 -108 -68 -88 -64 -56" fill="none" stroke="#4f9a5e" stroke-width="25" stroke-linecap="round"/>` +
      `<path d="M22 -104 C44 -112 60 -128 66 -148" fill="none" stroke="#4f9a5e" stroke-width="25" stroke-linecap="round"/>` +
      `<rect x="-27" y="-236" width="54" height="238" rx="27" fill="${s.lin([[0, "#b4e488"], [0.5, "#78bc6a"], [1, "#3f8a56"]])}"/>` +
      `<path d="M-12 -226 L-12 -8 M2 -230 L2 -6 M15 -224 L15 -10" stroke="#2f6a48" stroke-width="3.4" opacity="0.45"/>` +
      `<path d="M-18 -224 C-22 -160 -22 -90 -18 -16" fill="none" stroke="#e0f8c8" stroke-width="5" opacity="0.5" stroke-linecap="round"/>` +
      [
        [-27, -188, -1], [-27, -148, -1], [-27, -108, -1], [-27, -68, -1], [27, -194, 1], [27, -154, 1], [27, -114, 1], [27, -74, 1],
      ].map(([px, py, d]) => `<path d="M${px} ${py} l${d * 10} -4 M${px} ${py} l${d * 9} 4" stroke="#ffe9a8" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>`).join("") +
      // face (puffed cheeks, eyes closed)
      `<path d="M-17 -168 Q-11 -160 -5 -168 M4 -168 Q10 -160 16 -168" fill="none" stroke="#1c3a2c" stroke-width="4.4" stroke-linecap="round"/>` +
      `<circle cx="18" cy="-152" r="10" fill="#9fdc8a" stroke="#2f6a48" stroke-width="2.6" opacity="0.9"/>` +
      `<circle cx="-20" cy="-150" r="7" fill="#ff9a8a" opacity="0.55"/>` +
      // bandana
      `<path d="M-26 -128 C-10 -118 10 -118 26 -128 L24 -112 C8 -104 -8 -104 -24 -112 Z" fill="#e8556a"/>` +
      `<path d="M20 -116 L40 -100 L30 -96 L16 -108 Z" fill="#c93a5a"/>` +
      `<path d="M-24 -128 C-10 -120 10 -120 24 -128" fill="none" stroke="#ffd166" stroke-width="3" opacity="0.8"/>` +
      // trumpet
      `<g transform="rotate(-16 40 -140) translate(4 -170) scale(0.84) translate(-4 170)">` +
        `<rect x="4" y="-176" width="98" height="11" rx="5.5" fill="${s.lin([[0, "#ffe08a"], [1, "#d9922a"]])}"/>` +
        `<path d="M100 -188 C122 -188 132 -208 146 -210 L146 -132 C132 -134 122 -154 100 -154 Z" fill="${s.lin([[0, "#fff0a8"], [0.5, "#ffcf4a"], [1, "#c9862a"]])}"/>` +
        `<path d="M124 -196 C130 -180 130 -166 124 -148" fill="none" stroke="#fff6d0" stroke-width="3.4" opacity="0.75"/>` +
        `<rect x="60" y="-188" width="10" height="34" rx="4" fill="#e0a840"/><rect x="76" y="-188" width="10" height="34" rx="4" fill="#e0a840"/>` +
        `<circle cx="65" cy="-192" r="5" fill="#fff0b0"/><circle cx="81" cy="-192" r="5" fill="#fff0b0"/>` +
        `<path d="M4 -170 L-4 -170" stroke="#c9862a" stroke-width="6" stroke-linecap="round"/>` +
      `</g>` +
      // arm holding trumpet
      `<path d="M22 -96 C46 -102 58 -122 58 -140" fill="none" stroke="#78bc6a" stroke-width="22" stroke-linecap="round"/>` +
      `<path d="M24 -104 C40 -108 50 -122 52 -134" fill="none" stroke="#e0f8c8" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
      // flower on top
      flowerHead(0, -242, 15, "#ff8fab", "#ffe08a", 6, 10) +
      flowerHead(-16, -230, 10, "#ffd166", "#ff8a4a", 5, 0) +
      `</g>`,
  );

  // little barrel cactus front-left
  s.add(
    `<g transform="translate(48 758)">` +
      `<ellipse cx="0" cy="10" rx="40" ry="9" fill="#3a1434" opacity="0.5"/>` +
      `<ellipse cx="0" cy="-22" rx="34" ry="36" fill="${s.lin([[0, "#8fdc8a"], [1, "#3f9a64"]])}"/>` +
      `<path d="M-14 -52 C-22 -30 -22 -8 -12 12 M2 -58 L2 14 M16 -52 C24 -30 24 -8 14 12" fill="none" stroke="#237a58" stroke-width="3.4" opacity="0.5"/>` +
      `<circle cx="-9" cy="-24" r="2.8" fill="#2a1c2c"/><circle cx="9" cy="-24" r="2.8" fill="#2a1c2c"/>` +
      `<path d="M-5 -16 Q0 -11 5 -16" fill="none" stroke="#2a1c2c" stroke-width="2.4" stroke-linecap="round"/>` +
      flowerHead(0, -58, 15, "#ff8fab", "#ffe08a", 6, 0) +
      `</g>`,
  );

  // ARMADILLOS dancing in foreground
  s.add(
    armadillo(150, 774, 1.0, 1, `<path d="M36 -44 C46 -38 56 -40 62 -48 C54 -50 48 -52 40 -56 Z" fill="#ffd166"/><circle cx="54" cy="-46" r="5" fill="#ff6b8a"/>`),
    armadillo(452, 780, 1.02, -1, `<path d="M34 -44 L54 -40 L50 -30 L32 -34 Z" fill="#4ecdc4"/><circle cx="48" cy="-36" r="4" fill="#ffd166"/>`),
  );
  // music notes floating
  s.add(
    note(64, 480, 0.74, "#ffe08a", { type: "eighth", rot: -14 }),
    note(196, 360, 0.66, "#ffd1b8", { type: "beamed", rot: 8 }),
    note(400, 330, 0.72, "#ffe08a", { type: "beamed", rot: -8 }),
    note(540, 420, 0.66, "#ff9fb8", { type: "eighth", rot: 12 }),
    note(330, 250, 0.56, "#fff3cf", { type: "single", rot: -6 }),
    note(472, 286, 0.52, "#ffd166", { type: "eighth", rot: 10 }),
    note(232, 470, 0.46, "#ffd1c8", { type: "single", rot: -12 }),
    note(506, 556, 0.54, "#ffe08a", { type: "beamed", rot: 6 }),
    clef(548, 306, 0.54, "#ffe08a", 4.4, 0.55, 8),
    sparkle(176, 420, 7, "#fff3cf", 0.9), sparkle(360, 400, 6, "#ffe08a", 0.88), sparkle(430, 212, 6, "#fff3cf", 0.85),
    sparkle(90, 596, 6, "#ffd1c8", 0.85), sparkle(560, 500, 6, "#fff3cf", 0.85),
  );
  // desert details: rocks, weeds
  s.add(
    `<path d="M40 690 C52 668 84 668 96 690 Z" fill="#6a2a48"/><path d="M504 680 C514 662 544 662 554 680 Z" fill="#6a2a48"/>`,
    grassTuft(250, 790, 30, "#8a3e44"), grassTuft(370, 792, 28, "#8a3e44"), grassTuft(560, 790, 30, "#6a2e3c"),
    flowerHead(242, 774, 12, "#ffd166", "#ff8a4a", 6, 10), flowerHead(384, 776, 11, "#ff9fb8", "#ffe08a", 6, -8),
  );
  s.add(dust(7902, 24, [90, 720], [520, 740], 60, ["#ffe6b0", "#ffd1c8", "#ffb703"], { rMax: 2.6, sparkle: 0.35, oMin: 0.35, oMax: 0.85 }));
  s.vignette(0.34, "#220a2e");
}

/* ------------------------------------------------------------------ */
/* 80 — The Weather Witch                                              */
/* ------------------------------------------------------------------ */

function weatherJar(s: Scene, x: number, y: number, sc: number, kind: "rain" | "snow" | "sun" | "bolt" | "wind" | "cloud" | "star"): string {
  const cfg: Record<string, { tint: string; liquid: [string, string]; glow: string }> = {
    rain: { tint: "#c8ecff", liquid: ["#8fd8ff", "#3f9ae0"], glow: "#7fd0ff" },
    snow: { tint: "#eaf8ff", liquid: ["#ffffff", "#bfe6f6"], glow: "#d8f4ff" },
    sun: { tint: "#fff4c0", liquid: ["#ffe98a", "#ffb43a"], glow: "#ffe08a" },
    bolt: { tint: "#fff0b8", liquid: ["#ffe066", "#b89aff"], glow: "#ffe066" },
    wind: { tint: "#d8fff6", liquid: ["#a8f0e0", "#4fc8b8"], glow: "#8fe8d8" },
    cloud: { tint: "#ffe6f0", liquid: ["#ffd1e2", "#ff9ab8"], glow: "#ffb8d0" },
    star: { tint: "#e8e0ff", liquid: ["#d0b8ff", "#8f6ae8"], glow: "#c9a8ff" },
  };
  const c = cfg[kind];
  let icon = "";
  if (kind === "rain") {
    icon = `<path d="M-17 -48 C-24 -48 -24 -58 -15 -58 C-14 -68 -2 -70 2 -62 C12 -66 18 -58 15 -52 C22 -50 20 -44 14 -46 Z" fill="#ffffff"/><path d="M-10 -38 L-13 -28 M0 -38 L-3 -26 M10 -38 L7 -28" stroke="#3f9ae0" stroke-width="4" stroke-linecap="round"/>`;
  } else if (kind === "snow") {
    icon = `<g stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"><path d="M0 -68 L0 -40 M-12 -61 L12 -47 M12 -61 L-12 -47"/><path d="M-20 -36 L-20 -24 M-26 -33 L-14 -27 M-14 -33 L-26 -27" stroke-width="2.8"/><circle cx="16" cy="-28" r="2.6" fill="#fff" stroke="none"/><circle cx="-4" cy="-24" r="2.2" fill="#fff" stroke="none"/></g>`;
  } else if (kind === "sun") {
    icon = `<circle cx="0" cy="-50" r="14" fill="#fff6b8"/><g stroke="#fff6b8" stroke-width="3.6" stroke-linecap="round"><path d="M0 -72 L0 -66 M0 -34 L0 -28 M-22 -50 L-16 -50 M16 -50 L22 -50 M-15 -65 L-11 -61 M11 -39 L15 -35 M15 -65 L11 -61 M-11 -39 L-15 -35"/></g>`;
  } else if (kind === "bolt") {
    icon = `<path d="M4 -72 L-12 -46 L-2 -46 L-8 -24 L14 -52 L4 -52 Z" fill="#fff3a0"/><circle cx="-16" cy="-34" r="2.4" fill="#fff"/><circle cx="16" cy="-64" r="2" fill="#fff"/>`;
  } else if (kind === "wind") {
    icon = `<path d="M-18 -58 C-4 -58 -10 -70 2 -68 C12 -66 10 -54 -2 -56 M-20 -48 C0 -48 8 -48 18 -50 C28 -52 24 -38 12 -42 M-14 -36 C2 -36 12 -38 22 -32" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round"/>`;
  } else if (kind === "cloud") {
    icon = `<path d="M-20 -42 C-24 -54 -12 -62 -4 -56 C2 -68 20 -66 22 -52 C32 -52 32 -38 20 -38 L-14 -38 C-22 -38 -24 -40 -20 -42 Z" fill="#ffffff"/><path d="M-8 -30 q4 6 8 0 M6 -30 q4 6 8 0" stroke="#ff8fb0" stroke-width="3.4" stroke-linecap="round" fill="none"/>`;
  } else {
    icon = `<path d="M0 -70 L5 -56 L20 -54 L9 -44 L12 -28 L0 -36 L-12 -28 L-9 -44 L-20 -54 L-5 -56 Z" fill="#fff3c4"/><circle cx="-17" cy="-24" r="2.4" fill="#fff"/><circle cx="17" cy="-26" r="2" fill="#fff"/>`;
  }
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    s.halo(0, -42, 58, c.glow, 0.48, 0.42) +
    `<rect x="-22" y="-98" width="44" height="14" rx="5" fill="#c98a4a"/><rect x="-15" y="-88" width="30" height="12" rx="4" fill="#e8c088"/>` +
    `<rect x="-27" y="-80" width="54" height="80" rx="15" fill="${c.tint}" opacity="0.5"/>` +
    `<path d="M-22 -18 L-22 -62 C-22 -70 -16 -74 -8 -74 L8 -74 C16 -74 22 -70 22 -62 L22 -18 C22 -8 16 -3 6 -3 L-6 -3 C-16 -3 -22 -8 -22 -18 Z" fill="${s.lin([[0, c.liquid[0]], [1, c.liquid[1]]])}" opacity="0.88"/>` +
    `<rect x="-27" y="-80" width="54" height="80" rx="15" fill="none" stroke="#ffffff" stroke-width="3.4" opacity="0.75"/>` +
    `<path d="M-19 -70 C-19 -62 -19 -52 -19 -44" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" opacity="0.65"/>` +
    icon +
    `</g>`
  );
}

export function card80(s: Scene): void {
  const wall = s.lin([
    [0, "#24123e"],
    [0.4, "#3f2260"],
    [0.75, "#55307c"],
    [1, "#2c1648"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // subtle wallpaper stars/moons
  s.add(scatter(8001, 34, [0, 0, 600, 650], ["#7a55a8", "#8a60b8", "#6a4a96"], 1.4, 3.6, 0.25, 0.5));
  // floor
  s.add(
    `<rect x="0" y="690" width="600" height="110" fill="${s.lin([[0, "#7a4830"], [0.4, "#5a322a"], [1, "#301a2e"]])}"/>`,
    `<rect x="0" y="686" width="600" height="10" fill="#2a142e"/>`,
    `<rect x="0" y="686" width="600" height="3.4" fill="#b07a4a" opacity="0.6"/>`,
  );
  s.add(strokePath("M0 728 L600 728 M0 766 L600 766 M180 696 L120 800 M360 696 L420 800 M540 696 L600 764", "#331a28", 2.6, 'opacity="0.5"'));
  s.add(ellipse(300, 758, 230, 46, "#3a2060", 'opacity="0.7"'), ellipse(300, 758, 230, 46, "none", 'stroke="#c77dff" stroke-width="4" opacity="0.4" stroke-dasharray="10 12"'));

  // arched window with night sky (top-left)
  s.add(
    `<path d="M38 236 L38 126 A64 64 0 0 1 166 126 L166 236 Z" fill="#1c1038"/>`,
    `<path d="M44 230 L44 126 A58 58 0 0 1 160 126 L160 230 Z" fill="#b87a48"/>`,
    `<path d="M52 222 L52 128 A50 50 0 0 1 152 128 L152 222 Z" fill="${s.lin([[0, "#0a1640"], [0.6, "#163a72"], [1, "#2c5a8e"]])}"/>`,
    crescent(122, 112, 18, "#ffe9a8", -28),
  );
  s.add(scatter(8002, 16, [60, 84, 146, 214], ["#fff6dc", "#ffe9a8", "#cfe6ff"], 1, 2.4, 0.5, 0.95));
  s.add(
    sparkle(82, 140, 5, "#fff6dc", 0.95), sparkle(130, 176, 4.4, "#ffe9a8", 0.9),
    strokePath("M102 74 L102 222 M52 170 L152 170", "#b87a48", 5),
    `<rect x="30" y="230" width="146" height="14" rx="5" fill="#d99a58"/><rect x="30" y="230" width="146" height="4" rx="2" fill="#ffe0a8" opacity="0.6"/>`,
    // little potted herb on the sill
    `<path d="M126 230 L122 210 L154 210 L150 230 Z" fill="#c9784a"/><path d="M138 210 C132 196 138 184 140 176 M138 204 C146 192 154 190 160 190 M138 202 C128 192 120 192 116 194" fill="none" stroke="#6fbf7a" stroke-width="4.4" stroke-linecap="round"/>` +
      leaf(140, 184, 18, -58, "#7fd08a", "#c8f4c8") + leaf(156, 192, 16, -18, "#6fc07a", "#c8f4c8") + leaf(122, 194, 16, -160, "#7fd08a", "#c8f4c8"),
  );
  // sparkle glow from window
  s.add(`<path d="M52 222 L160 222 L270 660 L80 680 Z" fill="${s.lin([[0, "#8fc8ff", 0.14], [1, "#8fc8ff", 0]])}"/>`);

  // hanging copper pots & herbs (top-right beam)
  s.add(
    `<rect x="344" y="34" width="256" height="10" rx="5" fill="#1e1234"/>`,
    strokePath("M380 44 L380 70", "#c98a4a", 4), `<path d="M360 82 C360 70 400 70 400 82 L398 104 C390 112 370 112 362 104 Z" fill="${s.lin([[0, "#ffd08a"], [0.5, "#e0964a"], [1, "#a85e2a"]])}"/><ellipse cx="380" cy="80" rx="22" ry="6" fill="#ffbe6a"/><circle cx="380" cy="76" r="4" fill="#6a3e22"/>`,
    strokePath("M446 44 L446 80", "#c98a4a", 4), `<path d="M430 92 C430 80 462 80 462 92 C462 110 446 116 446 116 C446 116 430 110 430 92 Z" fill="#d98a4a"/><circle cx="446" cy="86" r="5" fill="#ffd08a"/>`,
    strokePath("M512 44 L512 74", "#c98a4a", 4), `<path d="M508 74 L508 108 M516 74 L516 100 M504 74 L520 74" stroke="#a8683a" stroke-width="4" stroke-linecap="round"/>`,
    // hanging herb bundles
    strokePath("M556 44 L556 74", "#c98a4a", 4),
    leaf(556, 78, 30, 116, "#6fbf7a", "#c8f4c8"), leaf(556, 78, 30, 64, "#5fae6a", "#c8f4c8"), leaf(556, 78, 26, 90, "#7fd08a", "#c8f4c8"),
    leaf(548, 86, 22, 150, "#5fae6a"), leaf(564, 86, 22, 30, "#6fbf7a"),
    `<rect x="548" y="70" width="16" height="8" rx="3" fill="#e8556a"/>`,
  );

  // shelf unit with weather jars
  s.add(
    `<rect x="414" y="256" width="180" height="410" rx="10" fill="#2a163c"/>`,
    `<rect x="420" y="262" width="168" height="398" rx="6" fill="#3c2156"/>`,
  );
  for (const sy of [388, 508, 624]) {
    s.add(`<rect x="410" y="${sy}" width="188" height="14" rx="6" fill="#b87a48"/><rect x="410" y="${sy}" width="188" height="4.4" rx="2" fill="#ffd08a" opacity="0.65"/>`);
  }
  // jars on shelves: 3 + 3 + 2 (with legs hidden nicely)
  s.add(
    weatherJar(s, 456, 384, 0.92, "rain"),
    weatherJar(s, 504, 384, 0.92, "snow"),
    weatherJar(s, 552, 384, 0.92, "sun"),
    weatherJar(s, 452, 504, 0.94, "bolt"),
    weatherJar(s, 500, 504, 0.94, "wind"),
    weatherJar(s, 549, 504, 0.94, "cloud"),
    weatherJar(s, 462, 620, 1.04, "rain"),
    weatherJar(s, 540, 620, 1.04, "star"),
  );
  // sparkles around jars
  s.add(sparkle(438, 322, 5, "#cfefff", 0.9), sparkle(574, 318, 5, "#fff3c0", 0.9), sparkle(478, 440, 5, "#ffe066", 0.85), sparkle(566, 438, 4.4, "#ffc4dc", 0.85), sparkle(500, 570, 5, "#d8fff6", 0.85));

  // STOVE & CAULDRON
  s.add(s.halo(286, 640, 210, "#ffb050", 0.32, 0.42));
  // brick stove
  s.add(
    `<path d="M186 756 L186 664 C186 650 200 642 216 642 L360 642 C376 642 390 650 390 664 L390 756 Z" fill="${s.lin([[0, "#6a5480"], [0.5, "#4a3a66"], [1, "#2f2448"]])}"/>`,
    `<rect x="178" y="636" width="220" height="22" rx="9" fill="#8a749e"/><rect x="178" y="636" width="220" height="8" rx="4" fill="#c0b0d8" opacity="0.6"/>`,
    // brick lines
    `<path d="M206 688 L370 688 M206 716 L370 716 M240 666 L240 688 M320 666 L320 688 M280 688 L280 716 M350 688 L350 716 M230 716 L230 756 M330 716 L330 756" stroke="#241a3a" stroke-width="3" opacity="0.45"/>`,
    // firebox arch
    `<path d="M242 756 L242 712 A44 44 0 0 1 330 712 L330 756 Z" fill="#1c1028"/>`,
    `<path d="M250 756 L250 714 A36 36 0 0 1 322 714 L322 756 Z" fill="${s.radAt([[0, "#fff3a0"], [0.45, "#ffb03a"], [1, "#d8482a"]], 286, 742, 74)}"/>`,
    `<path d="M262 756 C258 738 270 726 280 714 C288 728 294 740 300 744 C306 732 312 724 318 716 C322 738 316 750 306 756 Z" fill="#ffe066" opacity="0.9"/>`,
  );
  // cauldron pot on stove
  const pot = s.linAt([[0, "#5a6480"], [0.35, "#343c54"], [0.75, "#1e2338"], [1, "#11131f"]], 210, 540, 370, 650);
  s.add(
    `<ellipse cx="290" cy="540" rx="82" ry="20" fill="#1a1a2c"/>`,
    `<path d="M212 540 C208 596 238 642 290 644 C342 642 372 596 368 540 Z" fill="${pot}"/>`,
    `<path d="M228 566 C232 600 252 622 280 634" fill="none" stroke="#8592ae" stroke-width="7" stroke-linecap="round" opacity="0.45"/>`,
    `<ellipse cx="290" cy="538" rx="82" ry="19" fill="#4a5670"/>`,
    `<ellipse cx="290" cy="535" rx="68" ry="14" fill="${s.radAt([[0, "#f6f0ff"], [0.45, "#c8a8ff"], [0.8, "#8f6ae0"], [1, "#5a3aa8"]], 280, 530, 84)}"/>`,
    // handles
    `<path d="M208 552 C186 548 184 576 206 578 M372 552 C394 548 396 576 374 578" fill="none" stroke="#3a4258" stroke-width="8" stroke-linecap="round"/>`,
    // brew bubbles
    `<circle cx="262" cy="532" r="9" fill="#e0d0ff" opacity="0.85"/><circle cx="300" cy="528" r="7" fill="#d0c0ff" opacity="0.8"/><circle cx="332" cy="536" r="5.4" fill="#f6f0ff" opacity="0.85"/><circle cx="280" cy="526" r="4" fill="#ffffff" opacity="0.8"/>`,
    sparkle(318, 520, 6, "#ffffff", 0.9), sparkle(250, 518, 5, "#e0d0ff", 0.85),
  );

  // WITCH (standing to the left, stirring the pot)
  s.add(s.halo(132, 560, 150, "#ffcf8a", 0.24, 0.45));
  const robe = s.linAt([[0, "#8a5ad0"], [0.5, "#5f3aa8"], [1, "#3a2070"]], 70, 540, 190, 750);
  const witch = `<g transform="translate(0 0)">` +
    // shadow
    `<ellipse cx="130" cy="748" rx="72" ry="13" fill="#1a0c2a" opacity="0.55"/>` +
    // boots
    `<path d="M96 738 C100 748 100 754 110 756 L138 756 C142 750 136 744 126 742 L120 726 Z" fill="#5a3424"/><path d="M142 738 C146 748 148 754 158 756 L182 756 C186 750 180 744 170 742 L162 726 Z" fill="#4a2a1e"/>` +
    // robe
    `<path d="M116 548 C90 590 72 670 62 740 C92 760 166 760 196 738 C186 668 168 592 146 548 Z" fill="${robe}"/>` +
    `<path d="M92 640 C84 678 78 712 74 738 M140 620 C150 670 160 706 168 736" fill="none" stroke="#2a1658" stroke-width="5" opacity="0.5"/>` +
    // apron
    `<path d="M118 574 C106 614 100 676 102 730 C124 742 160 740 178 726 C176 670 168 610 154 570 Z" fill="${s.lin([[0, "#fff0d8"], [1, "#f2d0a0"]])}"/>` +
    `<path d="M118 574 C130 566 146 566 154 570" fill="none" stroke="#e8a860" stroke-width="5"/>` +
    `<rect x="122" y="650" width="42" height="34" rx="8" fill="none" stroke="#e0a868" stroke-width="4" opacity="0.7"/>` +
    heart(144, 668, 8, "#ff8fa8") +
    // belt
    `<path d="M106 610 C126 618 150 616 172 606" fill="none" stroke="#4a2a1a" stroke-width="8" stroke-linecap="round"/>` +
    `<rect x="132" y="605" width="18" height="15" rx="4" fill="#ffd166"/>` +
    // left arm on hip
    `<path d="M110 560 C84 574 78 600 96 614" fill="none" stroke="#5f3aa8" stroke-width="24" stroke-linecap="round"/>` +
    `<circle cx="98" cy="614" r="11" fill="#ffd9bc"/>` +
    // right arm holding spoon
    `<path d="M146 562 C170 566 196 562 214 552" fill="none" stroke="#6c40b8" stroke-width="25" stroke-linecap="round"/>` +
    `<circle cx="218" cy="550" r="12" fill="#ffd9bc"/>` +
    // spoon reaching into pot
    `<path d="M196 584 L296 542" stroke="#b87a42" stroke-width="8" stroke-linecap="round"/>` +
    `<ellipse cx="300" cy="542" rx="15" ry="10" fill="#d99a5a" transform="rotate(-22 300 542)"/>` +
    `<path d="M196 584 L296 542" stroke="#f0c080" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>` +
    // hair braids behind face
    `<path d="M100 492 C86 512 84 548 96 568 C104 558 108 540 108 520 Z" fill="#e8843a"/>` +
    `<path d="M110 498 C104 526 102 556 108 578" fill="none" stroke="#ffb060" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M108 578 C104 590 110 602 118 608" fill="none" stroke="#ff9a4a" stroke-width="8" stroke-linecap="round"/>` +
    `<circle cx="118" cy="610" r="6" fill="#4ecdc4"/>` +
    // head
    `<circle cx="136" cy="502" r="32" fill="${s.radAt([[0, "#ffe6cc"], [0.7, "#ffd0ac"], [1, "#f0b08c"]], 128, 492, 42)}"/>` +
    // hair cap & bangs
    `<path d="M104 496 C100 470 118 458 140 458 C160 458 172 470 168 492 C158 478 138 474 122 480 C114 484 108 490 104 496 Z" fill="#f2924a"/>` +
    `<path d="M112 482 C124 474 140 474 152 480" fill="none" stroke="#ffc080" stroke-width="4" stroke-linecap="round" opacity="0.75"/>` +
    // face
    `<path d="M120 500 Q126 494 132 500" fill="none" stroke="#3a2438" stroke-width="3.6" stroke-linecap="round"/>` +
    `<path d="M142 498 Q148 492 154 498" fill="none" stroke="#3a2438" stroke-width="3.6" stroke-linecap="round"/>` +
    `<circle cx="150" cy="503" r="7" fill="none" stroke="#ffd166" stroke-width="2.6" opacity="0.9"/><circle cx="134" cy="503" r="7" fill="none" stroke="#ffd166" stroke-width="2.6" opacity="0.9"/><path d="M141 502 Q144 500 147 502" fill="none" stroke="#ffd166" stroke-width="2.4"/>` +
    `<path d="M140 512 C146 514 150 518 148 522 C144 524 140 520 140 516" fill="none" stroke="#e09a7a" stroke-width="2.8" stroke-linecap="round"/>` +
    `<path d="M128 520 Q140 532 154 520" fill="none" stroke="#b84a5a" stroke-width="3.8" stroke-linecap="round"/>` +
    `<circle cx="118" cy="514" r="7" fill="#ff9a8a" opacity="0.55"/><circle cx="158" cy="512" r="7" fill="#ff9a8a" opacity="0.55"/>` +
    // hat
    `<path d="M68 482 C84 470 186 468 204 478 C198 492 168 498 136 498 C104 498 74 494 68 482 Z" fill="#3a1e68"/>` +
    `<path d="M86 482 C100 472 172 470 190 478" fill="none" stroke="#6a44a8" stroke-width="4" opacity="0.7"/>` +
    `<path d="M102 480 C102 452 118 424 138 396 C150 378 148 358 132 344 C158 352 168 376 158 402 C150 428 152 456 170 478 Z" fill="${s.lin([[0, "#6a44a8"], [0.55, "#4a2882"], [1, "#2f1858"]])}"/>` +
    `<path d="M106 470 C114 448 128 424 142 404" fill="none" stroke="#8a60c8" stroke-width="4.4" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M104 468 C120 462 154 462 170 472 L170 458 C152 450 122 450 104 456 Z" fill="#ffb703"/>` +
    `<rect x="130" y="456" width="16" height="14" rx="3" fill="#ffe08a" stroke="#b87a2a" stroke-width="2.4"/>` +
    // patch on hat
    `<rect x="120" y="408" width="18" height="16" rx="3" fill="#8a60c8" transform="rotate(-32 129 416)"/><path d="M118 414 L126 410 M126 420 L134 414" stroke="#ffd166" stroke-width="2" transform="rotate(-32 129 416)"/>` +
    // star charms on hat
    star5(140, 376, 7, "#ffe08a", 0.95, -90) + star5(92, 484, 7, "#ffe08a", 0.9, -90) +
    `</g>`;
  s.add(witch);

  // magic steam cloud & weather rising from pot
  s.add(
    s.halo(306, 350, 130, "#d8c4ff", 0.45, 0.4),
    `<path d="M282 512 C264 470 310 452 290 414 C272 380 318 366 306 330" fill="none" stroke="#e8d8ff" stroke-width="16" stroke-linecap="round" opacity="0.4" filter="${s.blur(4)}"/>`,
    `<path d="M318 516 C340 480 300 456 326 422 C348 392 316 372 330 342" fill="none" stroke="#c8f0ff" stroke-width="13" stroke-linecap="round" opacity="0.38" filter="${s.blur(4)}"/>`,
  );
  // cloud formation
  const cloudW = s.lin([[0, "#ffffff"], [0.55, "#e8e0ff"], [1, "#b8a4e8"]]);
  s.add(
    `<g transform="translate(304 336)">` +
      `<ellipse cx="-42" cy="10" rx="42" ry="30" fill="${cloudW}"/><ellipse cx="42" cy="12" rx="44" ry="28" fill="${cloudW}"/>` +
      `<ellipse cx="0" cy="-6" rx="54" ry="38" fill="${cloudW}"/><ellipse cx="-18" cy="16" rx="44" ry="24" fill="${cloudW}"/>` +
      `<path d="M-40 -4 C-26 -18 8 -20 28 -6" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.75"/>` +
      // rain drops & snowflakes falling back to pot
      `<g fill="#4fa8f0"><path d="M-34 44 C-38 52 -38 58 -34 60 C-30 58 -30 52 -34 44 Z"/><path d="M-16 48 C-20 56 -20 62 -16 64 C-12 62 -12 56 -16 48 Z"/><path d="M-48 54 C-52 62 -52 68 -48 70 C-44 68 -44 62 -48 54 Z"/></g>` +
      `<g stroke="#ffffff" stroke-width="3" stroke-linecap="round"><path d="M24 44 L24 60 M17 48 L31 56 M31 48 L17 56"/><path d="M46 40 L46 54 M40 43 L52 51 M52 43 L40 51"/><path d="M8 58 L8 68 M3 61 L13 65 M13 61 L3 65"/></g>` +
      `</g>`,
  );
  // swirling magic dust from cloud toward jars
  s.add(
    strokePath("M350 336 C400 318 420 352 448 384 C468 406 480 430 484 456", "#d8c4ff", 4, 'stroke-dasharray="2 12" opacity="0.7"'),
    dust(8003, 34, [352, 336], [500, 470], 42, ["#ffe9a8", "#c8f0ff", "#ffd1e8", "#d8c4ff"], { rMax: 2.8, sparkle: 0.42, oMin: 0.4, oMax: 0.95 }),
    sparkle(368, 306, 8, "#fff6dc", 0.95), sparkle(410, 342, 6, "#c8f0ff", 0.9), sparkle(296, 282, 7, "#ffe9a8", 0.9), sparkle(344, 386, 6, "#ffd1e8", 0.9),
  );
  // bubbles floating
  for (const [bx, by, br] of [[236, 470, 7], [222, 436, 4.4], [356, 448, 5.6], [372, 412, 3.6], [246, 414, 4]] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="#e8dcff" opacity="0.3"/><circle cx="${bx}" cy="${by}" r="${br}" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.7"/><circle cx="${bx - br * 0.3}" cy="${by - br * 0.3}" r="${br * 0.3}" fill="#fff" opacity="0.85"/>`);
  }

  // black cat in foreground right
  s.add(
    `<g transform="translate(420 764)">` +
      `<ellipse cx="0" cy="8" rx="46" ry="10" fill="#1a0c2a" opacity="0.55"/>` +
      `<path d="M34 -8 C64 -12 78 -34 66 -52 C60 -60 48 -56 50 -46" fill="none" stroke="#1a1528" stroke-width="12" stroke-linecap="round"/>` +
      `<path d="M-30 4 C-36 -34 -20 -66 4 -70 C26 -66 36 -36 30 4 Z" fill="#1e1930"/>` +
      `<circle cx="2" cy="-76" r="26" fill="#231d38"/>` +
      `<path d="M-20 -90 L-26 -118 L-6 -102 Z" fill="#231d38"/><path d="M24 -90 L32 -118 L12 -102 Z" fill="#231d38"/>` +
      `<path d="M-19 -94 L-22 -110 L-10 -101 Z" fill="#ff9ab0"/><path d="M23 -94 L27 -110 L15 -101 Z" fill="#ff9ab0"/>` +
      `<ellipse cx="-9" cy="-78" rx="5.4" ry="6.6" fill="#ffe066"/><ellipse cx="13" cy="-78" rx="5.4" ry="6.6" fill="#ffe066"/>` +
      `<ellipse cx="-9" cy="-78" rx="2" ry="5.2" fill="#1a1024"/><ellipse cx="13" cy="-78" rx="2" ry="5.2" fill="#1a1024"/>` +
      `<path d="M2 -70 L-2 -66 L2 -63 L6 -66 Z" fill="#ff9ab0"/>` +
      `<path d="M2 -63 Q-3 -59 -7 -62 M2 -63 Q7 -59 11 -62" fill="none" stroke="#0f0c18" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="M-24 -72 L-42 -76 M-24 -68 L-42 -64 M28 -72 L46 -76 M28 -68 L46 -64" stroke="#c8c0d8" stroke-width="2" stroke-linecap="round" opacity="0.65"/>` +
      // collar with tiny bell & star charm
      `<path d="M-18 -54 C-6 -46 12 -46 22 -54" fill="none" stroke="#e8556a" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="4" cy="-47" r="6" fill="#ffd166"/>` +
      // paws
      `<ellipse cx="-18" cy="4" rx="10" ry="6" fill="#231d38"/><ellipse cx="18" cy="4" rx="10" ry="6" fill="#231d38"/>` +
      `</g>`,
  );
  s.add(
    sparkle(472, 688, 6, "#ffe9a8", 0.9), sparkle(64, 606, 6, "#d8c4ff", 0.85), sparkle(210, 258, 6, "#cfefff", 0.85),
    sparkle(390, 470, 5, "#fff3c0", 0.85),
  );
  s.vignette(0.4, "#100720");
}

/* ------------------------------------------------------------------ */
/* 81 — The Moonlit Masquerade                                         */
/* ------------------------------------------------------------------ */

export function card81(s: Scene): void {
  const sky = s.lin([
    [0, "#0a0830"],
    [0.32, "#18124e"],
    [0.62, "#30206a"],
    [0.85, "#2c1c58"],
    [1, "#171238"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(8101, 64, [0, 0, 600, 620], ["#fff6dc", "#ffe9a8", "#d8c8ff", "#bfe6ff"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6 }));
  // moon
  s.add(s.halo(300, 140, 190, "#ffe9b0", 0.62, 0.3));
  s.add(`<circle cx="300" cy="140" r="56" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffeeb4"], [1, "#f6d27e"]], 282, 120, 80)}" filter="${s.glow(12, 2)}"/>`);
  s.add(
    `<circle cx="282" cy="122" r="11" fill="#e8c070" opacity="0.35"/><circle cx="320" cy="158" r="14" fill="#e8c070" opacity="0.3"/><circle cx="318" cy="112" r="7" fill="#e8c070" opacity="0.3"/><circle cx="274" cy="162" r="8" fill="#e8c070" opacity="0.28"/>`,
  );

  // distant forest silhouette
  s.add(
    ridge([[0, 556], [100, 520], [220, 546], [330, 512], [450, 542], [600, 516]], "#150f3c", 820, { opacity: 0.9 }),
    pine(60, 540, 130, "#120e36", 0.85), pine(104, 546, 96, "#140f3a", 0.8), pine(508, 548, 104, "#140f3a", 0.82), pine(550, 542, 132, "#120e36", 0.85),
    ridge([[0, 600], [120, 578], [260, 594], [400, 572], [520, 590], [600, 580]], "#1a2450", 820),
  );

  // forest framing trunks & canopies
  s.add(
    `<path d="M-12 810 L-12 -10 L44 -10 C38 100 34 200 44 310 C52 410 34 520 46 640 C50 710 40 770 44 810 Z" fill="#0a0c26"/>`,
    `<path d="M612 810 L612 -10 L560 -10 C566 110 570 210 560 320 C552 420 570 530 558 650 C554 716 562 774 558 810 Z" fill="#0a0c26"/>`,
    `<path d="M8 140 C60 118 106 104 168 76 C118 112 72 142 20 188 Z" fill="#0a0c26"/>`,
    `<path d="M592 130 C540 108 492 96 430 70 C478 106 526 136 578 178 Z" fill="#0a0c26"/>`,
  );
  s.add(
    foliageCluster(26, 40, 86, ["#0a0c26", "#101536", "#0c1030"], 8102, 12),
    foliageCluster(106, 26, 56, ["#0c1030", "#12183c", "#0a0c26"], 8103, 9),
    foliageCluster(574, 38, 88, ["#0a0c26", "#101536", "#0c1030"], 8104, 12),
    foliageCluster(492, 24, 56, ["#0c1030", "#12183c", "#0a0c26"], 8105, 9),
  );
  // clearing ground
  s.add(
    ridge([[0, 664], [120, 642], [260, 656], [400, 636], [520, 654], [600, 644]], s.lin([[0, "#203a62"], [0.5, "#1a2b52"], [1, "#101a3c"]]), 820),
    ellipse(300, 712, 262, 74, "#2c3a72", 'opacity="0.75"'),
    ellipse(300, 712, 220, 58, "#3a4a88", 'opacity="0.45"'),
    ellipse(300, 712, 262, 74, "none", 'stroke="#a88fe0" stroke-width="3" opacity="0.35" stroke-dasharray="4 12"'),
  );
  s.add(ridge([[0, 786], [140, 766], [300, 780], [460, 760], [600, 778]], "#0c1430", 820));
  s.add(
    grassTuft(28, 790, 40, "#0e1838"), grassTuft(572, 792, 40, "#0e1838"), grassTuft(140, 792, 30, "#132246"), grassTuft(470, 790, 30, "#132246"),
    grassTuft(226, 750, 24, "#1a2e52"), grassTuft(384, 752, 24, "#1a2e52"),
  );

  // lantern strings
  s.add(
    strokePath("M-10 92 Q 140 210 294 118", "#6a5a6a", 3),
    strokePath("M306 118 Q 460 214 610 88", "#6a5a6a", 3),
  );
  const lanterns: Array<[number, number, string]> = [
    [58, 152, "#ffd166"],
    [140, 176, "#ff8fa3"],
    [226, 158, "#8fe0e0"],
    [380, 160, "#ffb703"],
    [462, 174, "#c9a0ff"],
    [542, 150, "#ff9a6a"],
  ];
  for (const [lx, ly, lc] of lanterns) {
    s.add(
      strokePath(`M${lx} ${ly - 32} L${lx} ${ly - 19}`, "#3a3048", 2.2),
      s.halo(lx, ly, 48, lc, 0.55, 0.38),
      `<ellipse cx="${lx}" cy="${ly}" rx="14" ry="18" fill="${s.radAt([[0, "#fff6d8"], [0.45, lc], [1, lc]], lx - 3, ly - 5, 26)}"/>`,
      `<path d="M${lx - 9} ${ly - 13} Q${lx - 13} ${ly} ${lx - 9} ${ly + 13} M${lx} ${ly - 18} L${lx} ${ly + 18} M${lx + 9} ${ly - 13} Q${lx + 13} ${ly} ${lx + 9} ${ly + 13}" fill="none" stroke="#fff3d8" stroke-width="1.8" opacity="0.55"/>`,
      `<rect x="${lx - 7}" y="${ly - 22}" width="14" height="6" rx="2.4" fill="#e8b05a"/><rect x="${lx - 6}" y="${ly + 16}" width="12" height="5" rx="2.2" fill="#e8b05a"/>`,
      strokePath(`M${lx} ${ly + 21} L${lx} ${ly + 32}`, lc, 2.6, 'opacity="0.9"'),
      `<circle cx="${lx}" cy="${ly + 34}" r="3" fill="${lc}"/>`,
    );
  }

  // FOX GENTLEMAN (left of centre)
  const foxCoat = s.linAt([[0, "#5a44a8"], [0.55, "#3a2a7e"], [1, "#241a56"]], 180, 470, 280, 650);
  s.add(
    `<g transform="translate(230 652)">` +
      `<ellipse cx="0" cy="4" rx="72" ry="13" fill="#0a0a24" opacity="0.5"/>` +
      // cape behind
      `<path d="M-18 -164 C-62 -152 -96 -112 -118 -58 C-90 -72 -66 -68 -46 -48 C-44 -84 -32 -116 -14 -144 Z" fill="${s.lin([[0, "#442f8a"], [1, "#241a56"]])}"/>` +
      `<path d="M-112 -64 C-88 -76 -66 -72 -48 -56" fill="none" stroke="#c9a0ff" stroke-width="3.4" opacity="0.5"/>` +
      // tail
      `<path d="M-22 -82 C-66 -72 -104 -94 -122 -132 C-98 -142 -68 -132 -46 -112 C-56 -126 -68 -134 -82 -136 C-62 -116 -38 -100 -14 -94 Z" fill="${s.lin([[0, "#ffa65c"], [1, "#e8743a"]])}"/>` +
      `<path d="M-122 -132 C-112 -137 -102 -136 -93 -131 C-99 -120 -112 -119 -122 -132 Z" fill="#fff3e0"/>` +
      // legs
      `<path d="M-14 -76 C-20 -52 -24 -28 -24 -10" stroke="#2a2050" stroke-width="19" stroke-linecap="round" fill="none"/>` +
      `<ellipse cx="-28" cy="-4" rx="17" ry="7" fill="#5e3626" transform="rotate(-6 -28 -4)"/>` +
      `<path d="M8 -74 C16 -56 24 -36 32 -20" stroke="#35286a" stroke-width="19" stroke-linecap="round" fill="none"/>` +
      `<ellipse cx="38" cy="-14" rx="17" ry="7" fill="#5e3626" transform="rotate(18 38 -14)"/>` +
      // coat
      `<path d="M-30 -168 C-38 -136 -42 -104 -52 -70 C-28 -62 -8 -60 4 -62 C10 -90 22 -120 28 -150 C22 -168 8 -178 -4 -178 C-14 -178 -24 -176 -30 -168 Z" fill="${foxCoat}"/>` +
      `<path d="M-34 -124 C-32 -150 -26 -166 -14 -174" fill="none" stroke="#7a62c8" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
      `<path d="M-10 -170 L14 -166 L8 -122 L-4 -122 Z" fill="#fff0d8"/>` +
      `<circle cx="0" cy="-148" r="3.4" fill="#ffd166"/><circle cx="-1" cy="-132" r="3.4" fill="#ffd166"/>` +
      // cravat
      `<path d="M-10 -172 C-4 -166 4 -166 12 -172 C10 -162 4 -156 -2 -158 C-8 -160 -10 -166 -10 -172 Z" fill="#4ecdc4"/><circle cx="1" cy="-166" r="4.5" fill="#8fe6e0"/>` +
      // left arm out
      `<path d="M-26 -148 C-46 -140 -62 -128 -72 -112" fill="none" stroke="#3f2f80" stroke-width="17" stroke-linecap="round"/>` +
      `<circle cx="-73" cy="-110" r="8.5" fill="#f08a4b"/>` +
      // right arm toward partner
      `<path d="M24 -148 C44 -142 60 -140 72 -140" fill="none" stroke="#3f2f80" stroke-width="17" stroke-linecap="round"/>` +
      `<ellipse cx="65" cy="-140" rx="5" ry="9" fill="#fff0d8"/>` +
      `<circle cx="77" cy="-140" r="8.5" fill="#f08a4b"/>` +
      // ears
      `<path d="M-24 -212 L-36 -252 L-8 -226 Z" fill="#e8743a"/><path d="M-22 -216 L-29 -240 L-13 -224 Z" fill="#ffd6c0"/>` +
      `<path d="M20 -216 L38 -250 L6 -226 Z" fill="#e8743a"/><path d="M20 -218 L32 -240 L12 -226 Z" fill="#ffd6c0"/>` +
      // head
      `<circle cx="0" cy="-196" r="33" fill="${s.lin([[0, "#ffad66"], [1, "#e8743a"]])}"/>` +
      `<path d="M-20 -186 C-12 -170 26 -168 36 -184 C26 -164 -10 -166 -20 -186 Z" fill="#fff3e0"/>` +
      `<ellipse cx="16" cy="-184" rx="20" ry="13" fill="#fff3e0"/>` +
      `<ellipse cx="33" cy="-188" rx="5.6" ry="4.2" fill="#3a2030"/>` +
      `<path d="M30 -184 Q24 -178 17 -181" fill="none" stroke="#7a4a3a" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="24" cy="-176" r="5" fill="#ff9a8a" opacity="0.5"/>` +
      // gold half-mask
      `<path d="M-31 -204 C-18 -221 16 -223 37 -208 C35 -196 29 -190 23 -190 L14 -198 C4 -204 -8 -202 -18 -194 L-26 -188 C-32 -192 -32 -198 -31 -204 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#e0a02a"]])}" stroke="#b87a2a" stroke-width="2.2"/>` +
      `<path d="M-26 -202 L-14 -208 L-18 -196 Z M28 -204 L18 -210 L24 -196 Z" fill="#fff3c0" opacity="0.55"/>` +
      // eyes inside mask holes
      `<ellipse cx="-8" cy="-200" rx="5.6" ry="4.4" fill="#2a1c2c"/><ellipse cx="14" cy="-200" rx="5.6" ry="4.4" fill="#2a1c2c"/>` +
      `<circle cx="-6.6" cy="-201.4" r="1.6" fill="#fff"/><circle cx="15.4" cy="-201.4" r="1.6" fill="#fff"/>` +
      // mask plume & star
      leaf(-24, -208, 34, -150, "#64dfdf", "#d8fbf8") + leaf(-26, -206, 26, -122, "#8fe0e0", "#ffffff") +
      star5(31, -207, 7.5, "#fff6d0", 0.98, -84) +
      // whiskers
      `<path d="M22 -184 L44 -188 M22 -180 L44 -176" stroke="#fff3e0" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>` +
      `</g>`,
  );

  // RABBIT LADY (right of centre)
  const gown = s.linAt([[0, "#ffe0ff"], [0.35, "#f0b8ff"], [0.7, "#c484f0"], [1, "#8a4ad0"]], 330, 520, 430, 660);
  s.add(
    `<g transform="translate(376 652)">` +
      `<ellipse cx="0" cy="4" rx="82" ry="13" fill="#0a0a24" opacity="0.5"/>` +
      // tail puff
      `<circle cx="46" cy="-118" r="15" fill="#fff6ec"/><circle cx="42" cy="-122" r="7" fill="#ffe4e0" opacity="0.6"/>` +
      // ears
      `<g transform="rotate(-12 -14 -244)"><ellipse cx="-14" cy="-244" rx="10.5" ry="34" fill="#fff8ec"/><ellipse cx="-14" cy="-244" rx="4.8" ry="23" fill="#ffb6c4"/></g>` +
      `<g transform="rotate(10 12 -246)"><ellipse cx="12" cy="-246" rx="10.5" ry="34" fill="#fff8ec"/><ellipse cx="12" cy="-246" rx="4.8" ry="23" fill="#ffb6c4"/></g>` +
      // gown skirt
      `<path d="M-20 -132 C-56 -112 -88 -64 -98 -18 C-70 8 70 10 100 -16 C90 -62 56 -110 20 -132 Z" fill="${gown}"/>` +
      `<path d="M-60 -66 C-44 -88 -22 -104 0 -112 M12 -104 C38 -90 60 -68 74 -40 M-78 -34 C-60 -44 -42 -46 -26 -44" fill="none" stroke="#7a3ab8" stroke-width="4" opacity="0.45" stroke-linecap="round"/>` +
      `<path d="M-98 -18 C-70 8 70 10 100 -16 C94 0 62 18 2 18 C-58 18 -92 2 -98 -18 Z" fill="#ffe0ff"/>` +
      `<path d="M-88 -8 C-60 12 60 14 90 -10" fill="none" stroke="#fff6ff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>` +
      `<path d="M-26 -118 C-46 -92 -58 -62 -62 -34" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.32"/>` +
      sparkle(-34, -66, 6, "#fff6ff", 0.9, 14) + sparkle(34, -48, 5, "#fff6ff", 0.85, -10) + sparkle(54, -86, 5, "#fff6ff", 0.8, 20) +
      `<path d="M-22 -14 C-14 -8 -10 0 -8 6 L-20 6 Z" fill="#f6d8e8"/><path d="M24 -12 C30 -6 32 0 30 6 L18 4 Z" fill="#f6d8e8"/>` +
      // bodice
      `<path d="M-22 -176 C-24 -158 -18 -140 -12 -126 L12 -126 C18 -142 24 -160 22 -176 C12 -184 -12 -184 -22 -176 Z" fill="${s.lin([[0, "#e8b8ff"], [1, "#a868e8"]])}"/>` +
      `<path d="M-14 -172 C-12 -166 12 -166 14 -172 C10 -180 -10 -180 -14 -172 Z" fill="#fff6ec"/>` +
      `<path d="M-12 -126 C-4 -120 4 -120 12 -126 L14 -116 C4 -110 -4 -110 -14 -116 Z" fill="#ffd166"/>` +
      `<path d="M0 -120 C14 -122 28 -128 32 -136 C34 -128 24 -118 12 -114 C22 -108 32 -102 34 -96 C26 -96 12 -106 2 -112 Z" fill="#ffe08a"/>` +
      // puffed sleeves
      `<circle cx="-24" cy="-168" r="13" fill="#f2c8ff"/><circle cx="24" cy="-168" r="13" fill="#e8b0ff"/>` +
      // left arm to fox
      `<path d="M-28 -162 C-44 -154 -56 -148 -64 -145" fill="none" stroke="#ffdcc4" stroke-width="8.5" stroke-linecap="round"/>` +
      `<circle cx="-67" cy="-145" r="7" fill="#fff8ec"/>` +
      // right arm raised gracefully
      `<path d="M28 -164 C42 -174 50 -192 54 -210" fill="none" stroke="#ffdcc4" stroke-width="8.5" stroke-linecap="round"/>` +
      `<circle cx="55" cy="-214" r="7" fill="#fff8ec"/>` +
      `<circle cx="49" cy="-190" r="4.4" fill="#ffd166"/><circle cx="49" cy="-190" r="2" fill="#64dfdf"/>` +
      // head
      `<circle cx="0" cy="-190" r="31" fill="${s.radAt([[0, "#fffdf8"], [0.65, "#fff6ec"], [1, "#efdcd0"]], -8, -202, 44)}"/>` +
      `<ellipse cx="-2" cy="-180" rx="15" ry="11" fill="#fff0e4"/>` +
      `<path d="M-6 -184 Q-2 -188 2 -184 Q0 -179 -2 -179 Q-4 -179 -6 -184 Z" fill="#f28a9a"/>` +
      `<path d="M-2 -178 L-2 -175 M-2 -175 Q-6 -171 -10 -174 M-2 -175 Q2 -171 6 -174" fill="none" stroke="#8a5a6a" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="-18" cy="-176" r="6" fill="#ff9fb0" opacity="0.55"/><circle cx="15" cy="-176" r="6" fill="#ff9fb0" opacity="0.55"/>` +
      // lavender mask
      `<path d="M-30 -199 C-16 -214 16 -215 30 -199 C28 -189 23 -184 17 -184 L9 -192 C1 -198 -9 -197 -16 -190 L-23 -184 C-27 -188 -30 -193 -30 -199 Z" fill="${s.lin([[0, "#f2d2ff"], [1, "#a86ae0"]])}" stroke="#ffd166" stroke-width="2.2"/>` +
      `<ellipse cx="-10" cy="-195" rx="5.8" ry="4.6" fill="#2a1c2c"/><ellipse cx="11" cy="-195" rx="5.8" ry="4.6" fill="#2a1c2c"/>` +
      `<circle cx="-8.6" cy="-196.4" r="1.7" fill="#fff"/><circle cx="12.4" cy="-196.4" r="1.7" fill="#fff"/>` +
      `<path d="M-16 -199 L-21 -202 M5 -200 L0 -203 M16 -199 L21 -202" stroke="#2a1c2c" stroke-width="1.8" stroke-linecap="round"/>` +
      // mask feathers
      leaf(22, -202, 36, -42, "#ffd166", "#fff3c0") + leaf(24, -200, 32, -64, "#f0a0ff", "#ffe6ff") + leaf(26, -198, 26, -22, "#8fe0e0", "#e0fbf8") +
      star5(28, -204, 6.5, "#fff6d0", 0.95, -90) +
      // flower crown
      flowerHead(-14, -224, 9, "#ffd166", "#ff9a4a", 5, 0) + flowerHead(16, -226, 8, "#ff9fb8", "#fff3c0", 5, 18) +
      // whiskers
      `<path d="M-14 -178 L-32 -176 M-14 -174 L-30 -168 M12 -178 L30 -176 M12 -174 L28 -168" stroke="#d8c0c4" stroke-width="1.7" stroke-linecap="round" opacity="0.8"/>` +
      `</g>`,
  );

  // masked guests at the edges
  // raccoon guest (left)
  s.add(
    `<g transform="translate(64 704) scale(0.8)">` +
      `<ellipse cx="0" cy="2" rx="42" ry="9" fill="#0a0a24" opacity="0.5"/>` +
      `<path d="M24 -34 C58 -32 68 -58 54 -74 C48 -80 38 -76 40 -68" fill="none" stroke="#5a5278" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M44 -64 C48 -60 52 -58 56 -58 M36 -50 C42 -48 46 -48 50 -50" stroke="#c8c0e0" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.7"/>` +
      `<ellipse cx="0" cy="-48" rx="30" ry="42" fill="#4a4468"/>` +
      `<path d="M-18 -84 L-8 -56 L-26 -66 L-28 -48 L-12 -32 L12 -32 L28 -48 L26 -66 L8 -56 L18 -84 Z" fill="#2a7a8a"/>` +
      `<circle cx="0" cy="-46" r="4" fill="#ffd166"/><circle cx="-9" cy="-50" r="3" fill="#ffd166"/><circle cx="9" cy="-50" r="3" fill="#ffd166"/>` +
      `<circle cx="-24" cy="-112" r="27" fill="#8a84a8"/><path d="M-42 -124 L-44 -146 L-24 -134 Z" fill="#6a6488"/><path d="M18 -134 L42 -146 L38 -122 Z" fill="#6a6488"/>` +
      `<path d="M-46 -122 C-36 -138 36 -138 46 -122 C46 -112 38 -108 30 -112 L14 -116 C4 -120 -6 -120 -16 -116 L-30 -112 C-38 -108 -46 -112 -46 -122 Z" fill="#2bb3a3"/>` +
      `<circle cx="-14" cy="-116" r="4.4" fill="#1a1626"/><circle cx="14" cy="-116" r="4.4" fill="#1a1626"/>` +
      `<circle cx="-12.8" cy="-117.4" r="1.6" fill="#fff"/><circle cx="15.2" cy="-117.4" r="1.6" fill="#fff"/>` +
      `<ellipse cx="0" cy="-98" rx="12" ry="9" fill="#e8e0f0"/>` +
      `<ellipse cx="0" cy="-102" rx="4.6" ry="3.4" fill="#2a1c2c"/>` +
      `<path d="M-4 -96 Q0 -91 4 -96" fill="none" stroke="#4a3a5a" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="M-22 -48 C-38 -54 -42 -40 -30 -36 M22 -48 C38 -54 42 -40 30 -36" fill="none" stroke="#5a5478" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="-28" cy="-34" r="7.5" fill="#e8e0f0"/><circle cx="28" cy="-34" r="7.5" fill="#e8e0f0"/>` +
      `<path d="M-14 -30 L-4 -16 L-14 -8 Z M14 -30 L4 -16 L14 -8 Z" fill="#3a8a9a" opacity="0.7"/>` +
      `</g>`,
  );
  // bear cub guest (right)
  s.add(
    `<g transform="translate(540 698) scale(0.82)">` +
      `<ellipse cx="0" cy="4" rx="40" ry="9" fill="#0a0a24" opacity="0.5"/>` +
      `<circle cx="-24" cy="-128" r="12" fill="#b8784a"/><circle cx="24" cy="-128" r="12" fill="#b8784a"/>` +
      `<circle cx="-24" cy="-128" r="6.5" fill="#f0c898"/><circle cx="24" cy="-128" r="6.5" fill="#f0c898"/>` +
      `<ellipse cx="0" cy="-62" rx="32" ry="40" fill="#b8784a"/>` +
      `<ellipse cx="0" cy="-58" rx="20" ry="26" fill="#f0cfa0"/>` +
      `<path d="M-28 -78 C-46 -92 -52 -110 -48 -124 M28 -78 C46 -92 52 -110 48 -124" fill="none" stroke="#b8784a" stroke-width="14" stroke-linecap="round"/>` +
      `<circle cx="-48" cy="-126" r="8" fill="#d9a06a"/><circle cx="48" cy="-126" r="8" fill="#d9a06a"/>` +
      `<circle cx="0" cy="-108" r="27" fill="#c98a56"/>` +
      `<path d="M-30 -114 C-18 -130 18 -130 30 -114 C28 -104 22 -100 16 -100 L8 -106 C0 -112 -8 -110 -16 -104 L-22 -100 C-28 -104 -30 -108 -30 -114 Z" fill="#e0aaff" stroke="#ffd166" stroke-width="2"/>` +
      `<circle cx="-10" cy="-109" r="4.2" fill="#2a1c2c"/><circle cx="11" cy="-109" r="4.2" fill="#2a1c2c"/>` +
      `<circle cx="-8.8" cy="-110.4" r="1.5" fill="#fff"/><circle cx="12.2" cy="-110.4" r="1.5" fill="#fff"/>` +
      `<ellipse cx="0" cy="-96" rx="14" ry="10" fill="#f6dfb8"/>` +
      `<ellipse cx="0" cy="-101" rx="5.4" ry="4" fill="#3a2230"/>` +
      `<path d="M-4 -95 Q0 -90 4 -95" fill="none" stroke="#6a3e2a" stroke-width="2.2" stroke-linecap="round"/>` +
      `<circle cx="-17" cy="-96" r="5" fill="#ff9a8a" opacity="0.5"/><circle cx="17" cy="-96" r="5" fill="#ff9a8a" opacity="0.5"/>` +
      leaf(20, -116, 24, -42, "#ff9fb8", "#ffe0e8") + leaf(22, -114, 20, -68, "#ffe08a", "#fff6d0") +
      `<path d="M-8 -76 L0 -70 L8 -76 L4 -66 L0 -56 L-4 -66 Z" fill="#64dfdf"/>` +
      `</g>`,
  );

  // sparkles, flying confetti & fireflies
  s.add(
    sparkle(292, 316, 8, "#fff6dc", 0.95), sparkle(368, 356, 7, "#ffe9a8", 0.9), sparkle(226, 386, 6, "#e0c8ff", 0.9),
    sparkle(118, 436, 6, "#fff6dc", 0.85), sparkle(488, 424, 6, "#ffe9a8", 0.85), sparkle(182, 248, 6, "#fff6dc", 0.85),
    sparkle(422, 250, 6, "#e0c8ff", 0.85), sparkle(560, 330, 6, "#ffe9a8", 0.85),
    strokePath("M160 470 C196 448 236 470 268 498", "#e0aaff", 3, 'opacity="0.4" stroke-dasharray="2 10"'),
    strokePath("M440 470 C406 448 366 470 334 498", "#ffd166", 3, 'opacity="0.4" stroke-dasharray="2 10"'),
  );
  // ribbon swirls & rose petals
  s.add(
    `<path d="M120 738 C190 756 250 748 300 730 C350 748 420 756 484 734" fill="none" stroke="#c9a0ff" stroke-width="4" stroke-linecap="round" opacity="0.4"/>`,
    `<path d="M70 752 C140 772 210 766 264 748 M338 750 C400 768 470 770 534 750" fill="none" stroke="#ffd166" stroke-width="3.4" stroke-linecap="round" opacity="0.35"/>`,
  );
  s.add(scatter(8106, 30, [40, 360, 560, 740], ["#ffd1dc", "#e0c8ff", "#ffe9a8", "#c8f0ff"], 2, 4.4, 0.4, 0.85));
  for (const [fx, fy] of [[96, 560], [172, 480], [456, 466], [518, 570], [266, 318], [402, 302], [60, 468], [552, 448]] as const) {
    s.add(s.halo(fx, fy, 17, "#ffe08a", 0.6, 0.35), dot(fx, fy, 2.6, "#fff6c8", 0.98));
  }
  s.add(dust(8107, 30, [140, 420], [460, 500], 110, ["#ffe9a8", "#e0c8ff", "#ffd1e0"], { rMax: 2.6, sparkle: 0.4, oMin: 0.35, oMax: 0.9 }));
  s.vignette(0.42, "#06051e");
}

/* ------------------------------------------------------------------ */
/* 82 — The Hot Chocolate Hot Spring                                   */
/* ------------------------------------------------------------------ */

function marshmallow(s: Scene, x: number, y: number, w: number, h: number, rot = 0, toast = true): string {
  const rx = h * 0.36;
  const hw = w / 2, hh = h / 2;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">` +
    `<ellipse cx="0" cy="${f(hh + 5)}" rx="${f(w * 0.5)}" ry="${f(h * 0.2)}" fill="#3f2418" opacity="0.35"/>` +
    `<rect x="${f(-hw)}" y="${f(-hh)}" width="${f(w)}" height="${f(h)}" rx="${f(rx)}" fill="${s.radAt([[0, "#fffdf8"], [0.55, "#fff4e4"], [0.85, "#f6dfc6"], [1, "#e6c8ac"]], -w * 0.18, -h * 0.25, w * 0.8)}"/>` +
    `<path d="M${f(-hw + rx)} ${f(-hh + 4)} Q0 ${f(-hh - 2)} ${f(hw - rx)} ${f(-hh + 4)}" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>` +
    `<path d="M${f(-hw + 5)} ${f(hh - 7)} Q0 ${f(hh - 1)} ${f(hw - 5)} ${f(hh - 7)}" fill="none" stroke="#e0be9e" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
    (toast
      ? `<ellipse cx="${f(hw * 0.34)}" cy="${f(-hh * 0.28)}" rx="${f(w * 0.16)}" ry="${f(h * 0.16)}" fill="#f0c896" opacity="0.45"/><ellipse cx="${f(-hw * 0.3)}" cy="${f(hh * 0.26)}" rx="${f(w * 0.13)}" ry="${f(h * 0.13)}" fill="#eec090" opacity="0.35"/>`
      : "") +
    `<ellipse cx="${f(-hw * 0.36)}" cy="${f(-hh * 0.34)}" rx="${f(w * 0.16)}" ry="${f(h * 0.12)}" fill="#ffffff" opacity="0.55"/>` +
    `</g>`
  );
}
export function card82(s: Scene): void {
  const sky = s.lin([
    [0, "#0e1a36"],
    [0.3, "#1e345e"],
    [0.58, "#3c608c"],
    [0.82, "#769ec0"],
    [1, "#b2cfe0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(8201, 34, [0, 0, 600, 300], ["#fff6dc", "#dfeeff", "#ffe9a8"], { rMax: 1.8, sparkle: 0.22, sparkleR: 5.5, oMax: 0.85 }));
  // soft twilight glow on horizon
  s.add(s.halo(300, 500, 280, "#ffd6b0", 0.32, 0.45));
  // distant snowy ridges
  s.add(
    ridge([[0, 470], [90, 432], [200, 462], [310, 420], [430, 456], [540, 428], [600, 450]], "#6f8fb4", 820, { opacity: 0.9 }),
    poly([[286, 440], [310, 420], [336, 438], [322, 444], [310, 430], [298, 444]], "#f2f8ff", 'opacity="0.85"'),
    poly([[518, 440], [540, 428], [566, 446], [552, 450], [540, 436], [528, 450]], "#f2f8ff", 'opacity="0.8"'),
    ridge([[0, 520], [120, 492], [260, 512], [400, 486], [520, 506], [600, 494]], "#4a6a90", 820),
  );
  // snowy pines
  for (const [px, py, ph, op] of [[96, 566, 150, 0.95], [180, 560, 112, 0.88], [418, 566, 130, 0.9], [508, 560, 160, 0.95], [282, 540, 92, 0.75], [350, 544, 104, 0.78]] as const) {
    s.add(pine(px, py, ph, "#22415e", op, "#eaf4ff"));
  }
  // big framing pines
  s.add(
    pine(42, 706, 470, "#16324a", 1, "#e6f2fc"),
    pine(104, 678, 300, "#1c3c56", 1, "#e6f2fc"),
    pine(566, 710, 480, "#142e46", 1, "#e6f2fc"),
    pine(498, 680, 290, "#1c3c56", 1, "#e6f2fc"),
  );
  // snow ground
  s.add(
    ridge([[0, 598], [100, 570], [230, 590], [360, 566], [490, 588], [600, 572]], s.lin([[0, "#eaf4fc"], [0.55, "#cfe2f4"], [1, "#a8c4de"]]), 820),
    ellipse(300, 760, 290, 46, "#2a425e", 'opacity="0.35"'),
  );

  // warm glow of the cocoa pool
  s.add(s.halo(300, 650, 300, "#ffb46a", 0.4, 0.42));
  // outer snow rim
  s.add(`<ellipse cx="300" cy="652" rx="274" ry="126" fill="#eef6ff"/>`);
  s.add(`<ellipse cx="300" cy="648" rx="270" ry="122" fill="none" stroke="#ffffff" stroke-width="8" opacity="0.8"/>`);
  // hot chocolate pool
  const cocoa = s.radAt([[0, "#c9854c"], [0.4, "#9a562a"], [0.75, "#6d3a1e"], [1, "#44200f"]], 280, 618, 290);
  s.add(
    `<ellipse cx="300" cy="648" rx="252" ry="110" fill="${s.linAt([[0, "#5a2e16"], [1, "#2f140a"]], 0, 540, 0, 760)}"/>`,
    `<ellipse cx="300" cy="646" rx="246" ry="103" fill="${cocoa}"/>`,
    ellipse(276, 610, 150, 44, "#d09058", 'opacity="0.25"'),
  );
  // latte swirls
  const creamSwirl = (d: string, w: number, o = 0.78) =>
    strokePath(d, "#f2d6b4", w, `opacity="${o}"`) + strokePath(d, "#fff0dc", w * 0.36, `opacity="${f(o * 0.8)}"`);
  s.add(
    creamSwirl("M138 664 C178 642 238 650 248 674 C256 694 222 704 206 688 C194 674 214 660 232 666", 13),
    creamSwirl("M430 606 C466 594 500 610 494 632 C488 650 458 650 450 636 C444 624 460 616 472 622", 11),
    creamSwirl("M376 720 C414 712 456 724 452 744 C448 760 414 758 406 742", 11),
    creamSwirl("M150 602 C176 590 208 594 216 608", 9, 0.65),
  );
  // bubbles
  for (const [bx, by, br] of [[182, 700, 7], [220, 660, 4.4], [428, 664, 6], [466, 706, 4.6], [256, 730, 5], [352, 742, 6.4], [160, 636, 4], [404, 610, 4.4]] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="#b87a4a" opacity="0.55"/><circle cx="${bx}" cy="${by}" r="${br}" fill="none" stroke="#f2d0a8" stroke-width="1.8" opacity="0.75"/><circle cx="${bx - br * 0.32}" cy="${by - br * 0.34}" r="${br * 0.3}" fill="#fff6e4" opacity="0.85"/>`);
  }

  // back rim marshmallow rocks (behind bear)
  s.add(
    marshmallow(s, 112, 588, 92, 62, -14),
    marshmallow(s, 492, 588, 100, 66, 12),
    marshmallow(s, 200, 572, 68, 46, -6),
    marshmallow(s, 408, 574, 74, 48, 8),
  );

  // BEAR soaking in the cocoa
  const bearFur = s.radAt([[0, "#c98a54"], [0.55, "#a4683c"], [1, "#7a4a28"]], 334, 530, 86);
  s.add(
    `<g transform="translate(350 556)">` +
      // shoulders/body
      `<ellipse cx="0" cy="56" rx="70" ry="56" fill="#8f5a34"/>` +
      `<ellipse cx="0" cy="34" rx="46" ry="38" fill="#c98a54" opacity="0.7"/>` +
      // ears
      `<circle cx="-44" cy="-42" r="18" fill="#9a6038"/><circle cx="44" cy="-42" r="18" fill="#9a6038"/>` +
      `<circle cx="-44" cy="-42" r="9.5" fill="#e8b888"/><circle cx="44" cy="-42" r="9.5" fill="#e8b888"/>` +
      // head
      `<circle cx="0" cy="0" r="53" fill="${bearFur}"/>` +
      `<path d="M-34 -30 C-22 -42 8 -44 26 -34" fill="none" stroke="#e8b07a" stroke-width="7" stroke-linecap="round" opacity="0.65"/>` +
      // muzzle
      `<ellipse cx="0" cy="20" rx="29" ry="22" fill="#f2d6ae"/>` +
      `<ellipse cx="0" cy="8" rx="11" ry="7.6" fill="#3a2218"/>` +
      `<ellipse cx="-3.4" cy="5.6" rx="3.4" ry="2" fill="#8a6a5a" opacity="0.8"/>` +
      `<path d="M0 16 L0 21 M0 21 Q-9 29 -17 22 M0 21 Q9 29 17 22" fill="none" stroke="#5a3420" stroke-width="3.4" stroke-linecap="round"/>` +
      // blissful closed eyes
      `<path d="M-26 -8 Q-19 -16 -12 -8 M12 -8 Q19 -16 26 -8" fill="none" stroke="#3a2218" stroke-width="4.2" stroke-linecap="round"/>` +
      `<path d="M-28 -10 L-31 -14 M26 -10 L29 -14" stroke="#3a2218" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="-36" cy="14" r="9" fill="#ff9a8a" opacity="0.52"/><circle cx="36" cy="14" r="9" fill="#ff9a8a" opacity="0.52"/>` +
      // little steam / marshmallow on head? keep a tiny swirl of cream on ear tip
      `<path d="M-52 -62 C-56 -72 -46 -78 -42 -70 C-38 -76 -28 -72 -32 -62 Z" fill="#fff6e8" opacity="0.9"/>` +
      `</g>`,
  );
  // foreground cocoa patch & bear paws resting in the cocoa
  s.add(
    `<path d="M258 640 C284 624 314 630 348 628 C382 626 414 622 442 640 C452 656 432 674 404 678 C364 684 314 684 280 674 C260 666 250 652 258 640 Z" fill="${s.lin([[0, "#8a4c26"], [0.6, "#6a381c"], [1, "#4a2210"]])}"/>`,
    ellipse(320, 662, 44, 10, "#b87a4c", 'opacity="0.25"'),
    `<ellipse cx="298" cy="660" rx="22" ry="15" fill="#c98a54"/><ellipse cx="298" cy="660" rx="13" ry="9" fill="#e8b888"/><circle cx="298" cy="655" r="4.6" fill="#8a5230"/><circle cx="290" cy="662" r="3.6" fill="#8a5230"/><circle cx="306" cy="662" r="3.6" fill="#8a5230"/>`,
    `<ellipse cx="402" cy="654" rx="22" ry="15" fill="#b87a48"/><ellipse cx="402" cy="654" rx="13" ry="9" fill="#e8b888"/><circle cx="402" cy="649" r="4.6" fill="#8a5230"/><circle cx="394" cy="656" r="3.6" fill="#8a5230"/><circle cx="410" cy="656" r="3.6" fill="#8a5230"/>`,
    strokePath("M274 646 C286 640 300 642 308 648 M392 638 C402 634 412 636 420 642", "#f2d0a8", 4, 'opacity="0.55"'),
  );

  // floating marshmallows in the pool
  s.add(
    marshmallow(s, 196, 640, 42, 28, -14, false),
    marshmallow(s, 158, 694, 36, 24, 10, false),
    marshmallow(s, 250, 716, 40, 26, -4, false),
    marshmallow(s, 448, 696, 42, 28, 12, false),
    marshmallow(s, 478, 652, 34, 22, -8, false),
    marshmallow(s, 352, 738, 38, 24, 6, false),
  );
  // cinnamon sticks
  s.add(
    `<g transform="translate(462 620) rotate(-24)"><rect x="-36" y="-8" width="72" height="16" rx="8" fill="#c98a52"/><rect x="-36" y="-8" width="72" height="6" rx="3" fill="#e8b278" opacity="0.7"/><circle cx="28" cy="0" r="7" fill="#8a5630"/><path d="M28 0 C26 -4 23 -3 24 0 C25 3 28 3 28 0" fill="none" stroke="#5a3420" stroke-width="2"/></g>`,
    `<g transform="translate(148 634) rotate(18)"><rect x="-30" y="-7" width="60" height="14" rx="7" fill="#b87a46"/><rect x="-30" y="-7" width="60" height="5" rx="2.5" fill="#e0a870" opacity="0.65"/><circle cx="23" cy="0" r="6" fill="#7a4a2a"/></g>`,
  );

  // front rim marshmallow rocks
  s.add(
    marshmallow(s, 64, 668, 94, 74, -8),
    marshmallow(s, 128, 744, 104, 72, 6),
    marshmallow(s, 258, 772, 120, 62, -2),
    marshmallow(s, 410, 768, 108, 64, 5),
    marshmallow(s, 536, 702, 98, 78, 10),
  );
  // marshmallow stack on left rim
  s.add(
    marshmallow(s, 84, 600, 56, 34, -12, true),
    marshmallow(s, 84, 572, 52, 30, 8, true),
  );

  // steam wisps rising
  const steam = s.lin([[0, "#fff2dc", 0.55], [0.55, "#ffe6c8", 0.32], [1, "#ffe6c8", 0]]);
  s.add(
    `<path d="M238 590 C206 532 252 486 220 426 C198 386 230 350 214 314" fill="none" stroke="${steam}" stroke-width="24" stroke-linecap="round" filter="${s.blur(6)}"/>`,
    `<path d="M330 580 C362 522 318 478 352 420 C376 378 344 346 362 308" fill="none" stroke="${steam}" stroke-width="22" stroke-linecap="round" filter="${s.blur(6)}"/>`,
    `<path d="M438 600 C470 548 434 502 462 452 C480 418 462 390 472 364" fill="none" stroke="${steam}" stroke-width="19" stroke-linecap="round" filter="${s.blur(6)}"/>`,
    strokePath("M240 578 C214 530 252 486 224 432 C206 396 228 366 218 336", "#fff6e8", 3.6, 'opacity="0.42"'),
    strokePath("M332 568 C356 520 322 480 350 428 C370 392 346 360 358 330", "#fff6e8", 3.4, 'opacity="0.4"'),
    strokePath("M438 588 C462 546 436 504 458 460", "#fff6e8", 3, 'opacity="0.35"'),
  );

  // mug & tray in foreground left
  s.add(
    `<g transform="translate(112 738)">` +
      `<ellipse cx="0" cy="26" rx="72" ry="14" fill="#243c58" opacity="0.4"/>` +
      `<ellipse cx="0" cy="18" rx="68" ry="16" fill="#b8784a"/><ellipse cx="0" cy="13" rx="68" ry="16" fill="${s.lin([[0, "#e8b278"], [1, "#b87a46"]])}"/><ellipse cx="0" cy="13" rx="52" ry="11" fill="none" stroke="#a8683a" stroke-width="3" opacity="0.5"/>` +
      // mug
      `<path d="M-30 -28 L-26 10 C-24 20 24 20 26 10 L30 -28 Z" fill="#e8556a"/>` +
      `<path d="M-30 -28 L-26 10 C-24 16 -18 18 -12 19 L-14 -28 Z" fill="#ff8a9a" opacity="0.55"/>` +
      `<path d="M24 -18 C46 -18 46 8 22 6" fill="none" stroke="#e8556a" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M-28 -14 C-10 -8 10 -8 28 -14 L28 -4 C10 2 -10 2 -28 -4 Z" fill="#fff0d8"/>` +
      heart(0, -9, 5.5, "#e8556a") +
      `<ellipse cx="0" cy="-28" rx="30" ry="9" fill="#fff0d8"/><ellipse cx="0" cy="-28" rx="25" ry="6.6" fill="#7a4424"/>` +
      `<rect x="-16" y="-34" width="13" height="9" rx="3" fill="#fffaf0"/><rect x="-2" y="-32" width="13" height="9" rx="3" fill="#fff4e4"/>` +
      `<path d="M-8 -38 C-14 -48 -4 -52 -8 -60 M8 -38 C4 -46 12 -50 8 -58" fill="none" stroke="#fff6e8" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
      `</g>`,
  );

  // lantern post on the right
  s.add(
    `<g transform="translate(566 668)">` +
      `<rect x="-5" y="-192" width="10" height="220" rx="4" fill="#3a2c3e"/>` +
      `<path d="M0 -190 C-8 -206 -32 -206 -44 -196" fill="none" stroke="#3a2c3e" stroke-width="7" stroke-linecap="round"/>` +
      s.halo(-44, -170, 68, "#ffcf6b", 0.55, 0.38) +
      `<g transform="translate(-44 -170)"><path d="M-11 -22 L11 -22 L15 -12 L-15 -12 Z" fill="#b87a3a"/><path d="M-13 -12 L13 -12 L10 14 L-10 14 Z" fill="${s.lin([[0, "#fff3b0"], [1, "#ffb43a"]])}"/><path d="M-4 -12 L-4 14 M4 -12 L4 14" stroke="#b87a3a" stroke-width="2" opacity="0.6"/><rect x="-12" y="14" width="24" height="6" rx="2.4" fill="#b87a3a"/><circle cx="0" cy="2" r="5" fill="#fffbe8"/></g>` +
      `</g>`,
  );

  // snowfall & sparkles
  s.add(scatter(8202, 70, [10, 40, 590, 720], ["#ffffff", "#e4f0ff", "#fff6e8"], 1.4, 4.2, 0.45, 0.95));
  for (const [sx, sy, sr] of [[90, 180, 9], [472, 132, 10], [322, 224, 8], [538, 288, 8], [64, 332, 8], [400, 332, 7]] as const) {
    s.add(
      `<g transform="translate(${sx} ${sy})" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.85"><path d="M0 -${sr} L0 ${sr} M-${sr} 0 L${sr} 0 M-${sr * 0.7} -${sr * 0.7} L${sr * 0.7} ${sr * 0.7} M-${sr * 0.7} ${sr * 0.7} L${sr * 0.7} -${sr * 0.7}"/></g>`,
    );
  }
  // snowdrift foreground corners
  s.add(
    cloud(18, 806, 206, "#f2f8ff", 0.95), cloud(576, 802, 216, "#e8f2fc", 0.95), cloud(316, 810, 170, "#f8fcff", 0.9),
  );
  s.add(
    sparkle(302, 470, 7, "#fff6dc", 0.9), sparkle(206, 390, 6, "#ffe9c8", 0.85), sparkle(388, 456, 6, "#fff6dc", 0.85),
    sparkle(510, 576, 6, "#ffe9a8", 0.85), sparkle(150, 596, 6, "#fff6dc", 0.85),
  );
  s.vignette(0.4, "#0a1a34");
}

/* ------------------------------------------------------------------ */
/* 83 — The Origami Forest                                             */
/* ------------------------------------------------------------------ */

function origamiPine(x: number, baseY: number, h: number, w: number, cL: string, cM: string, cD: string, trunk = "#c99a8e"): string {
  let g = `<g>`;
  g += `<polygon points="${x - w * 0.04},${baseY} ${x + w * 0.04},${baseY} ${x + w * 0.05},${baseY - h * 0.16} ${x - w * 0.05},${baseY - h * 0.16}" fill="${trunk}"/>`;
  g += `<polygon points="${x - w * 0.04},${baseY} ${x},${baseY} ${x},${baseY - h * 0.16} ${x - w * 0.05},${baseY - h * 0.16}" fill="#a87a78" opacity="0.5"/>`;
  const tiers: Array<[number, number, number]> = [
    [0.56, 1.0, 1.0],
    [0.28, 0.8, 0.72],
    [0.0, 0.6, 0.46],
  ];
  for (const [topFrac, baseFrac, halfW] of tiers) {
    const ay = baseY - h * (1 - topFrac);
    const by = baseY - h * (1 - baseFrac);
    const hw = (w / 2) * halfW;
    g += `<polygon points="${x},${f(ay)} ${x - hw},${f(by)} ${x + hw * 0.06},${f(by + 4)}" fill="${cL}"/>`;
    g += `<polygon points="${x},${f(ay)} ${x + hw * 0.06},${f(by + 4)} ${x + hw},${f(by)}" fill="${cD}"/>`;
    g += `<polygon points="${x},${f(ay)} ${x - hw * 0.42},${f(ay + (by - ay) * 0.62)} ${x + hw * 0.06},${f(by + 4)}" fill="${cM}" opacity="0.85"/>`;
    g += `<path d="M${x} ${f(ay)} L${x + hw * 0.06} ${f(by + 4)}" stroke="#ffffff" stroke-width="2" opacity="0.65"/>`;
  }
  g += `</g>`;
  return g;
}

function origamiCrane(x: number, y: number, sc: number, rot: number, c1: string, c2: string, c3: string): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    // far wing
    `<polygon points="-4,-2 -22,-40 2,-10" fill="${c1}"/>` +
    `<polygon points="-4,-2 -22,-40 -12,-12" fill="${c2}" opacity="0.75"/>` +
    // tail
    `<polygon points="-2,0 -36,10 -18,2" fill="${c2}"/>` +
    // body
    `<polygon points="-34,8 -6,-6 14,-2 22,8 -4,12" fill="${c3}"/>` +
    `<polygon points="-34,8 -6,-6 0,2 -18,10" fill="${c1}"/>` +
    // neck & head
    `<polygon points="10,-3 30,-22 35,-17 20,6" fill="${c3}"/>` +
    `<polygon points="30,-22 45,-22 34,-15" fill="${c1}"/>` +
    `<polygon points="10,-3 18,-12 22,6" fill="${c2}" opacity="0.8"/>` +
    // near wing
    `<polygon points="2,-2 30,-30 16,4" fill="${c3}"/>` +
    `<polygon points="2,-2 30,-30 22,-10" fill="${c1}"/>` +
    `<path d="M2 -2 L24 -22 M-2 0 L-24 6" stroke="#ffffff" stroke-width="1.4" opacity="0.7"/>` +
    `</g>`
  );
}

export function card83(s: Scene): void {
  const sky = s.lin([
    [0, "#7f7ad4"],
    [0.28, "#b49ce4"],
    [0.52, "#eab4dc"],
    [0.74, "#ffd8c4"],
    [1, "#fff2d8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // faceted origami sun
  s.add(s.halo(470, 128, 190, "#fff2c8", 0.75, 0.3));
  {
    const cx = 470, cy = 128, R = 58;
    const pts: Pt[] = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const rr = i % 2 === 0 ? R : R * 0.8;
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    for (let i = 0; i < 12; i++) {
      s.add(poly([[cx, cy], pts[i], pts[(i + 1) % 12]], i % 2 === 0 ? "#ffe08a" : "#ffc46a", 'opacity="0.95"'));
    }
    s.add(poly([[cx, cy], [cx - R * 0.78, cy - R * 0.28], [cx - R * 0.35, cy - R * 0.64]], "#fff6c8", 'opacity="0.7"'));
    s.add(`<circle cx="${cx}" cy="${cy}" r="${R * 0.46}" fill="#fff3b8" opacity="0.85"/>`);
  }
  // paper-cut clouds
  const paperCloud = (x: number, y: number, w: number, c1: string, c2: string, op = 0.9) =>
    `<g transform="translate(${x} ${y})" opacity="${op}">` +
    `<polygon points="${-w * 0.5},0 ${-w * 0.34},${-w * 0.16} ${-w * 0.12},${-w * 0.11} ${w * 0.04},${-w * 0.27} ${w * 0.26},${-w * 0.13} ${w * 0.46},${-w * 0.07} ${w * 0.5},0" fill="${c1}"/>` +
    `<polygon points="${-w * 0.34},${-w * 0.16} ${-w * 0.12},${-w * 0.11} ${w * 0.04},${-w * 0.27} ${w * 0.02},${-w * 0.1} ${-w * 0.24},${-w * 0.06}" fill="${c2}"/>` +
    `<polygon points="${w * 0.04},${-w * 0.27} ${w * 0.26},${-w * 0.13} ${w * 0.46},${-w * 0.07} ${w * 0.2},${-w * 0.05}" fill="${c2}" opacity="0.7"/>` +
    `</g>`;
  s.add(
    paperCloud(120, 166, 210, "#ffffff", "#e4d8f4", 0.9),
    paperCloud(486, 232, 170, "#fffdf8", "#f0e0f0", 0.82),
    paperCloud(226, 292, 140, "#ffffff", "#e8dcf4", 0.7),
    paperCloud(64, 340, 120, "#fff8f0", "#f0dce8", 0.65),
  );

  // origami birds in sky
  s.add(
    origamiCrane(150, 176, 1.05, -8, "#ff9fa0", "#ffd0c0", "#fff6e8"),
    origamiCrane(244, 122, 0.72, 6, "#8fc8f8", "#d8ecff", "#fff6e8"),
    origamiCrane(466, 320, 0.82, -14, "#ffd27a", "#fff0c0", "#fff6e8"),
    origamiCrane(536, 246, 0.62, 10, "#c8a8f8", "#e6d8ff", "#fff6e8"),
    origamiCrane(110, 436, 0.6, 14, "#8fe0c8", "#d6f8ec", "#fff6e8"),
  );

  // layered faceted hills
  const hill = (pts: Pt[], c1: string, c2: string, c3: string, fac: Pt[][]) => {
    let g = poly(pts, c1);
    fac.forEach((fpts, i) => {
      g += poly(fpts, i % 2 === 0 ? c2 : c3);
    });
    g += `<path d="M${pts.map((p) => `${p[0]} ${p[1]}`).join(" L")} Z" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.45"/>`;
    return g;
  };
  // far lavender hills
  s.add(
    hill([[0, 560], [120, 506], [250, 536], [360, 490], [480, 528], [600, 494], [600, 820], [0, 820]], "#b8a8e8", "#d0c2f4", "#a696e0", [
      [[120, 506], [250, 536], [170, 620], [40, 600]],
      [[360, 490], [480, 528], [410, 624], [300, 600]],
    ]),
  );
  // mint mid hills
  s.add(
    hill([[0, 638], [110, 588], [240, 626], [350, 572], [470, 610], [600, 566], [600, 820], [0, 820]], "#9fe0cc", "#b8eedc", "#86d2be", [
      [[110, 588], [240, 626], [160, 720], [20, 690]],
      [[350, 572], [470, 610], [390, 720], [280, 700]],
      [[470, 610], [600, 566], [600, 720], [500, 730]],
    ]),
  );
  // peach & cream foreground
  s.add(
    hill([[0, 726], [130, 682], [280, 712], [420, 668], [600, 704], [600, 820], [0, 820]], "#ffe2c4", "#d9f0da", "#f6c8b4", [
      [[130, 682], [280, 712], [200, 804], [30, 780]],
      [[420, 668], [600, 704], [600, 804], [470, 790]],
      [[280, 712], [420, 668], [470, 790], [360, 810]],
    ]),
  );

  // origami pines
  s.add(
    origamiPine(222, 590, 128, 70, "#a8d8f4", "#8fc4e8", "#6fa8d4"),
    origamiPine(348, 574, 140, 74, "#a8e6d4", "#8fd4c0", "#68b8a6"),
    origamiPine(150, 668, 230, 108, "#c4b2f0", "#a996e2", "#8c78cc"),
    origamiPine(458, 668, 236, 112, "#ffc2d4", "#f4a6bc", "#d986a4"),
    origamiPine(64, 742, 350, 156, "#8fe0d2", "#72c8ba", "#4fa89c"),
    origamiPine(544, 748, 366, 160, "#98d8f0", "#7ec0de", "#5a9cc4"),
    origamiPine(260, 726, 130, 64, "#bfe8d0", "#a4d8be", "#82b8a2"),
    origamiPine(392, 732, 140, 68, "#ffd8c8", "#f6bea8", "#dc9c88"),
  );

  // ORIGAMI DEER
  s.add(s.halo(306, 540, 190, "#fff6e0", 0.5, 0.42));
  // soft ground shadow
  s.add(poly([[-56, 6], [10, 14], [86, 0], [58, -14], [-22, -12]], "#7fb098", 'opacity="0.35"'));
  const deer = `<g transform="translate(306 664)">` +
    // far back leg
    poly([[16, -92], [32, -90], [30, -40], [36, -2], [22, -2], [18, -42]], "#e6d2bc") +
    poly([[22, -2], [36, -2], [35, -13], [22, -13]], "#b87a56") +
    // far front leg
    poly([[-44, -106], [-28, -106], [-34, -50], [-26, -4], [-40, -4], [-46, -50]], "#e9d6c0") +
    poly([[-40, -4], [-26, -4], [-28, -15], [-41, -15]], "#b87a56") +
    // tail
    poly([[56, -140], [78, -160], [66, -124]], "#f2dcc4") +
    poly([[60, -138], [73, -151], [66, -130]], "#d8b694") +
    // torso
    poly([[-48, -132], [-20, -154], [22, -160], [58, -144], [62, -116], [30, -92], [-22, -92], [-46, -108]], "#fff6e8") +
    poly([[-20, -154], [22, -160], [58, -144], [50, -132], [8, -140], [-22, -134]], "#ffffff") +
    poly([[-46, -108], [-22, -92], [30, -92], [62, -116], [52, -110], [24, -102], [-18, -102]], "#eed8be") +
    // torso crease facets
    poly([[-22, -134], [8, -140], [2, -106], [-18, -102]], "#f8ecdc", 'opacity="0.9"') +
    strokePath("M-22 -134 L8 -140 L2 -106 M50 -132 L24 -102", "#d8b898", 2.2, 'opacity="0.7"') +
    // near back leg
    poly([[38, -90], [55, -88], [57, -42], [66, -8], [50, -3], [42, -40]], "#fff6e8") +
    poly([[55, -88], [61, -86], [63, -42], [72, -10], [66, -8], [57, -42]], "#ead0b4") +
    poly([[50, -3], [66, -8], [68, 4], [52, 4]], "#c98a5e") +
    // near front leg
    poly([[-25, -106], [-8, -100], [-14, -46], [-8, -6], [-23, -4], [-29, -46]], "#fffaf0") +
    poly([[-8, -100], [-2, -98], [-7, -46], [-2, -8], [-8, -6], [-14, -46]], "#ecd4b8") +
    poly([[-23, -4], [-8, -6], [-6, 6], [-21, 6]], "#c98a5e") +
    // neck
    poly([[-44, -114], [-74, -198], [-44, -206], [-16, -130]], "#fff6e8") +
    poly([[-44, -114], [-16, -130], [-8, -118], [-30, -102]], "#efd9be") +
    poly([[-62, -166], [-74, -198], [-62, -200], [-50, -150]], "#ffffff", 'opacity="0.7"') +
    strokePath("M-64 -194 L-34 -118", "#dcc0a0", 2.4, 'opacity="0.8"') +
    // back ear
    poly([[-78, -206], [-86, -238], [-64, -218]], "#e8d0b8") +
    // head
    poly([[-70, -198], [-100, -218], [-140, -202], [-108, -190], [-72, -186]], "#fffaf0") +
    poly([[-72, -186], [-108, -190], [-140, -202], [-134, -192], [-102, -180], [-76, -176]], "#f0d6b8") +
    poly([[-140, -202], [-147, -198], [-138, -190], [-134, -192]], "#6a4a3a") +
    poly([[-100, -218], [-118, -206], [-84, -204]], "#ffffff", 'opacity="0.8"') +
    // ear
    poly([[-64, -204], [-56, -242], [-42, -212]], "#f6e6d4") +
    poly([[-60, -208], [-55, -230], [-48, -214]], "#ffc0cc") +
    // antlers (back)
    poly([[-64, -208], [-52, -246], [-36, -280], [-45, -284], [-62, -252], [-74, -212]], "#d09a5c") +
    poly([[-52, -246], [-76, -264], [-82, -258], [-60, -236]], "#e8b06a") +
    poly([[-44, -268], [-24, -278], [-22, -271], [-40, -258]], "#e8b06a") +
    poly([[-36, -280], [-26, -294], [-35, -266]], "#e8b06a") +
    // antlers (front)
    poly([[-78, -206], [-88, -242], [-112, -276], [-104, -282], [-80, -250], [-68, -212]], "#f2bc78") +
    poly([[-88, -242], [-118, -248], [-119, -240], [-94, -230]], "#f2bc78") +
    poly([[-100, -262], [-82, -274], [-78, -266], [-94, -252]], "#e6ac68") +
    poly([[-112, -276], [-126, -290], [-106, -264]], "#ffd08a") +
    strokePath("M-74 -210 L-104 -274 M-54 -216 L-40 -274 M-86 -240 L-112 -244", "#ffffff", 2, 'opacity="0.55"') +
    // eye, brow, cheek
    `<circle cx="-102" cy="-198" r="5.4" fill="#3a2a30"/><circle cx="-103.6" cy="-199.8" r="1.9" fill="#fff"/>` +
    strokePath("M-111 -208 L-97 -210", "#b89a86", 2.8, 'opacity="0.85"') +
    `<path d="M-116 -186 Q-112 -182 -108 -186" fill="none" stroke="#c98a72" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>` +
    `<circle cx="-120" cy="-188" r="5.4" fill="#ff9fb0" opacity="0.48"/>` +
    `</g>`;
  s.add(deer);
  // tiny origami bird resting near the deer
  s.add(origamiCrane(190, 706, 0.52, 6, "#ffd27a", "#fff0c0", "#fff6e8"));

  // folded paper flowers & foreground tufts
  const paperTulip = (x: number, y: number, h: number, c1: string, c2: string, c3: string) =>
    `<g transform="translate(${x} ${y})">` +
    `<path d="M0 0 C-2 ${-h * 0.4} 2 ${-h * 0.6} 0 ${-h}" fill="none" stroke="#6fbeb0" stroke-width="4" stroke-linecap="round"/>` +
    `<polygon points="0,${-h * 0.45} -18,${-h * 0.62} -4,${-h * 0.36}" fill="${c3}"/>` +
    `<polygon points="0,${-h * 0.5} 18,${-h * 0.72} 4,${-h * 0.4}" fill="#8fd4c0"/>` +
    `<polygon points="0,${-h} -15,${-h * 0.8} 0,${-h * 0.72}" fill="${c1}"/>` +
    `<polygon points="0,${-h} 0,${-h * 0.72} 15,${-h * 0.8}" fill="${c2}"/>` +
    `<polygon points="0,${-h} -7,${-h * 0.84} 0,${-h * 0.78}" fill="#ffffff" opacity="0.5"/>` +
    `</g>`;
  s.add(
    paperTulip(40, 776, 92, "#ff9fb8", "#e87a9c", "#8fd4c0"),
    paperTulip(86, 792, 76, "#ffd27a", "#f2b45a", "#8fd4c0"),
    paperTulip(516, 788, 84, "#c8a8f8", "#a888e8", "#8fd4c0"),
    paperTulip(566, 774, 96, "#ff9fb8", "#e87a9c", "#8fd4c0"),
    paperTulip(186, 770, 66, "#f6f0e0", "#e0d4c0", "#8fd4c0"),
    paperTulip(424, 774, 72, "#ffb8a8", "#f09a88", "#8fd4c0"),
    // folded grass blades
    poly([[140, 766], [148, 722], [154, 766]], "#7fcfb8"),
    poly([[152, 768], [166, 734], [164, 770]], "#6bb8a6"),
    poly([[438, 768], [446, 728], [454, 768]], "#7fcfb8"),
    poly([[454, 770], [468, 740], [464, 774]], "#6bb8a6"),
    poly([[296, 790], [304, 758], [310, 790]], "#7fcfb8"),
    poly([[362, 786], [370, 756], [376, 786]], "#6bb8a6"),
  );
  // floating folded petals & sparkles
  s.add(
    poly([[262, 386], [276, 396], [266, 408]], "#ffb8d0"),
    poly([[350, 420], [362, 410], [366, 426]], "#c8b0f8"),
    poly([[100, 520], [114, 514], [110, 530]], "#ffd8a0"),
    poly([[510, 500], [522, 492], [526, 508]], "#a8e0f0"),
    poly([[196, 470], [206, 462], [208, 476]], "#ffc8d8"),
    sparkle(250, 210, 7, "#fffbe8", 0.92), sparkle(330, 172, 6, "#fffbe8", 0.88), sparkle(520, 340, 6, "#fff8e0", 0.85),
    sparkle(252, 500, 6, "#fffbe8", 0.9), sparkle(392, 500, 6, "#fffbe8", 0.85), sparkle(60, 620, 5, "#fffbe8", 0.85),
    sparkle(556, 630, 5, "#fffbe8", 0.85),
  );
  s.add(dust(8301, 28, [100, 300], [520, 560], 100, ["#fffbe8", "#ffd8ec", "#d8f0ff"], { rMax: 2.6, sparkle: 0.38, oMin: 0.35, oMax: 0.9 }));
  s.vignette(0.2, "#4a3c74");
}

/* ------------------------------------------------------------------ */
/* 84 — The Lorekeeper's Table                                         */
/* ------------------------------------------------------------------ */

interface RabbitOpts {
  rot?: number;
  sleepy?: boolean;
  wink?: boolean;
  earL?: number;
  earR?: number;
  armL?: "none" | "up" | "down";
  armR?: "none" | "up" | "down";
  extra?: string;
}

function rabbit(x: number, y: number, r: number, color: string, o: RabbitOpts = {}): string {
  const k = r / 40;
  const { rot = 0, sleepy = false, wink = false, earL = -10, earR = 10, armL = "none", armR = "none", extra = "" } = o;
  const arm = (side: -1 | 1, mode: "none" | "up" | "down") => {
    if (mode === "none") return "";
    const sx = side * 27;
    if (mode === "up") {
      const hx = side * 45, hy = -26;
      return (
        `<path d="M${sx} 12 C${side * 42} 2 ${side * 48} -10 ${hx} ${hy}" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/>` +
        `<circle cx="${hx}" cy="${hy - 2}" r="7.2" fill="#fff8ec"/>` +
        `<path d="M${sx} 12 C${side * 42} 2 ${side * 48} -10 ${hx} ${hy}" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.22"/>`
      );
    }
    return (
      `<path d="M${sx} 18 C${side * 34} 26 ${side * 36} 34 ${side * 31} 42" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="${side * 30}" cy="43" r="7.2" fill="#fff8ec"/>`
    );
  };
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(k)})">` +
    // ears
    `<g transform="rotate(${f(earL)} -14 -44)"><ellipse cx="-14" cy="-44" rx="9.8" ry="25" fill="#fff8ec"/><ellipse cx="-14" cy="-44" rx="4.7" ry="16" fill="#ffb6c0"/></g>` +
    `<g transform="rotate(${f(earR)} 14 -44)"><ellipse cx="14" cy="-44" rx="9.8" ry="25" fill="#fff8ec"/><ellipse cx="14" cy="-44" rx="4.7" ry="16" fill="#ffb6c0"/></g>` +
    // round body
    `<circle cx="0" cy="0" r="40" fill="${color}"/>` +
    `<circle cx="0" cy="0" r="40" fill="none" stroke="#ffffff" stroke-width="2.4" opacity="0.25"/>` +
    `<path d="M-34 12 A38 38 0 0 0 34 12" fill="none" stroke="#1a1028" stroke-width="7" opacity="0.14"/>` +
    `<path d="M-30 -14 C-26 -28 -12 -34 0 -34" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.28"/>` +
    // feet
    `<ellipse cx="-17" cy="36" rx="11" ry="6.5" fill="#fff8ec"/><ellipse cx="17" cy="36" rx="11" ry="6.5" fill="#fff8ec"/>` +
    // face
    `<ellipse cx="0" cy="8" rx="25" ry="21" fill="#fff8ec"/>` +
    `<circle cx="-10" cy="4" r="5.4" fill="#ffb0b8" opacity="0.55"/><circle cx="10" cy="4" r="5.4" fill="#ffb0b8" opacity="0.55"/>` +
    // eyes
    (sleepy
      ? `<path d="M-15 2 Q-10 -4 -5 2 M5 2 Q10 -4 15 2" fill="none" stroke="#2a1c3f" stroke-width="3" stroke-linecap="round"/>`
      : wink
        ? `<circle cx="-10" cy="1" r="3.5" fill="#2a1c3f"/><circle cx="-11.2" cy="-0.4" r="1.2" fill="#fff"/><path d="M5 2 Q10 -4 15 2" fill="none" stroke="#2a1c3f" stroke-width="3" stroke-linecap="round"/>`
        : `<circle cx="-10" cy="1" r="3.6" fill="#2a1c3f"/><circle cx="10" cy="1" r="3.6" fill="#2a1c3f"/><circle cx="-11.2" cy="-0.5" r="1.25" fill="#fff"/><circle cx="8.8" cy="-0.5" r="1.25" fill="#fff"/>`) +
    // nose & mouth
    `<path d="M-4 10 Q0 8 4 10 Q2 15 0 15 Q-2 15 -4 10 Z" fill="#e87a8a"/>` +
    `<path d="M0 15 L0 18 M0 18 Q-4.4 22 -8.4 19 M0 18 Q4.4 22 8.4 19" fill="none" stroke="#5a3a4a" stroke-width="1.9" stroke-linecap="round"/>` +
    // whiskers
    `<path d="M-21 12 L-34 10 M-21 16 L-33 19 M21 12 L34 10 M21 16 L33 19" stroke="#d8b8b4" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>` +
    arm(-1, armL) +
    arm(1, armR) +
    extra +
    `</g>`
  );
}

function miniCard(x: number, y: number, w: number, h: number, rot: number, accent: string, motif: "star" | "moon" | "heart" | "fish" | "flower" | "sun"): string {
  let m = "";
  if (motif === "star") m = `<path d="M0 -9 L2.8 -3 L9 -2.4 L4.4 1.8 L5.6 7.8 L0 4.8 L-5.6 7.8 L-4.4 1.8 L-9 -2.4 L-2.8 -3 Z" fill="${accent}"/>`;
  else if (motif === "moon") m = `<path d="M3 -9 A9 9 0 1 0 3 9 A7 7 0 1 1 3 -9 Z" fill="${accent}" transform="rotate(-18)"/>`;
  else if (motif === "heart") m = heart(0, 0, 9.5, accent);
  else if (motif === "fish") m = `<path d="M-10 0 C-5 -7 5 -7 9 0 C5 7 -5 7 -10 0 Z" fill="${accent}"/><path d="M8 0 L15 -6 L15 6 Z" fill="${accent}"/><circle cx="-4" cy="-1" r="1.4" fill="#fff"/>`;
  else if (motif === "flower") m = flowerHead(0, 0, 9, accent, "#ffd166", 5, 10);
  else m = `<circle r="6" fill="${accent}"/><g stroke="${accent}" stroke-width="2" stroke-linecap="round"><path d="M0 -11 L0 -8 M0 8 L0 11 M-11 0 L-8 0 M8 0 L11 0 M-8 -8 L-6 -6 M6 6 L8 8 M8 -8 L6 -6 M-6 6 L-8 8"/></g>`;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">` +
    `<rect x="${f(-w / 2 + 2)}" y="${f(-h / 2 + 3)}" width="${f(w)}" height="${f(h)}" rx="6" fill="#160c24" opacity="0.4"/>` +
    `<rect x="${f(-w / 2)}" y="${f(-h / 2)}" width="${f(w)}" height="${f(h)}" rx="6" fill="#fff8ea" stroke="${accent}" stroke-width="2.6"/>` +
    `<rect x="${f(-w / 2 + 4)}" y="${f(-h / 2 + 4)}" width="${f(w - 8)}" height="${f(h - 8)}" rx="3.4" fill="none" stroke="${accent}" stroke-width="1.2" opacity="0.45"/>` +
    m +
    `</g>`
  );
}

export function card84(s: Scene): void {
  const sky = s.lin([
    [0, "#060a2a"],
    [0.28, "#111a4e"],
    [0.55, "#282264"],
    [0.78, "#4a2f6e"],
    [1, "#2a1c48"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(8401, 88, [0, 0, 600, 560], ["#fff6dc", "#ffe9a8", "#d8e4ff", "#ffd1dc"], { rMax: 2, sparkle: 0.26, sparkleR: 6.6, oMin: 0.35, oMax: 0.98 }));
  // crescent moon
  s.add(s.halo(300, 136, 210, "#ffe9b0", 0.62, 0.3));
  s.add(crescent(302, 136, 62, "#ffe9b0", -16, 1, `filter="${s.glow(10, 2)}"`));
  s.add(crescent(314, 128, 48, "#fff6d4", -16, 0.55));
  s.add(sparkle(236, 108, 8, "#fff6dc", 0.95), sparkle(372, 96, 7, "#ffe9a8", 0.92), sparkle(408, 168, 6, "#fff6dc", 0.88), sparkle(196, 188, 6, "#ffe9a8", 0.85), sparkle(300, 60, 6, "#fff6dc", 0.9));
  // wispy night clouds
  s.add(
    cloud(96, 470, 220, "#1c1a54", 0.65),
    cloud(508, 452, 200, "#241c5a", 0.6),
    cloud(300, 506, 170, "#221a52", 0.45),
  );
  // distant silhouetted forest & hills
  s.add(
    ridge([[0, 548], [110, 512], [220, 536], [330, 506], [450, 532], [600, 508]], "#131a40", 820, { opacity: 0.95 }),
    pine(44, 572, 130, "#0f1636", 0.95), pine(96, 580, 96, "#101838", 0.92), pine(160, 560, 84, "#101838", 0.85),
    pine(452, 566, 92, "#101838", 0.88), pine(514, 578, 108, "#101838", 0.92), pine(566, 570, 138, "#0f1636", 0.95),
  );
  // meadow ground
  s.add(
    ridge([[0, 620], [120, 596], [260, 610], [400, 590], [520, 608], [600, 598]], s.lin([[0, "#1c3a54"], [0.5, "#183048"], [1, "#0e1e34"]]), 820),
    ridge([[0, 744], [160, 724], [320, 738], [480, 720], [600, 734]], s.lin([[0, "#182c44"], [0.5, "#12233a"], [1, "#0a1628"]]), 820),
  );
  // fairy-light swags
  s.add(
    strokePath("M-10 210 Q 110 264 232 204", "#6a5a5a", 3),
    strokePath("M368 204 Q 494 264 610 208", "#6a5a5a", 3),
  );
  for (const [lx, ly, lc, lr] of [
    [34, 231, "#ffe08a", 3.4], [92, 247, "#ffd166", 3.8], [152, 243, "#ffb3c8", 3.4], [204, 221, "#ffe08a", 3],
    [396, 221, "#8fe0e0", 3], [450, 243, "#ffe08a", 3.4], [508, 247, "#ffb3c8", 3.8], [566, 231, "#ffe08a", 3.4],
  ] as const) {
    s.add(s.halo(lx, ly, lr * 5.2, lc, 0.6, 0.35), dot(lx, ly, lr, lc, 0.98), dot(lx, ly, lr * 0.45, "#fffbe8", 0.95));
  }

  // glow behind the gathering
  s.add(s.halo(300, 590, 310, "#ffcf7a", 0.35, 0.45));
  s.add(ellipse(300, 756, 262, 38, "#080f20", 'opacity="0.55"'));

  // BACK-ROW RABBITS (drawn before the table so they sit behind it)
  const coral = "#f26b4e", amber = "#f2a93b", teal = "#2bb3a3", skyBlue = "#4f8ef7", violet = "#9b72f2", rose = "#e85d8d";
  // back-left: Coral rabbit with a star clip, holding a card up
  s.add(
    rabbit(150, 528, 42, coral, {
      wink: false,
      armR: "up",
      extra:
        `<path d="M20 -30 L24 -20 L35 -18 L27 -11 L29 0 L20 -5 L11 0 L13 -11 L5 -18 L16 -20 Z" fill="#ffd166" transform="translate(8 -6) scale(0.6)"/>` +
        flowerHead(-25, -34, 8, "#fff0d8", "#ffd166", 5, 12),
    }),
  );
  // back-right: Teal rabbit with tiny round glasses
  s.add(
    rabbit(450, 528, 42, teal, {
      armL: "up",
      extra:
        `<circle cx="-10" cy="1" r="8.4" fill="none" stroke="#ffd166" stroke-width="2.2" opacity="0.95"/><circle cx="10" cy="1" r="8.4" fill="none" stroke="#ffd166" stroke-width="2.2" opacity="0.95"/><path d="M-2 1 L2 1" stroke="#ffd166" stroke-width="2.2"/>` +
        `<path d="M-16 28 Q0 20 16 28" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round" opacity="0.9"/>` +
        heart(0, 33, 5.5, "#ffd166"),
    }),
  );

  // STORYTELLER (centre, larger, amber rabbit with leafy crown & raised storytelling paw)
  s.add(
    rabbit(300, 500, 54, amber, {
      armL: "down",
      armR: "up",
      extra:
        // golden scarf/collar
        `<path d="M-26 30 C-12 38 12 38 26 30 L24 42 C10 48 -10 48 -24 42 Z" fill="#ffd166"/>` +
        `<path d="M18 38 C30 42 38 50 40 60 C30 56 22 50 16 44 Z" fill="#ffb703"/>` +
        `<circle cx="0" cy="39" r="6.5" fill="#fff6d8"/><path d="M0 33 L1.8 37 L6 37.4 L2.8 40 L3.8 44 L0 41.8 L-3.8 44 L-2.8 40 L-6 37.4 L-1.8 37 Z" fill="#e8932a"/>` +
        // leafy golden crown between the ears
        leaf(-14, -48, 20, -128, "#7fd08a", "#d8f6c8") + leaf(14, -48, 20, -52, "#7fd08a", "#d8f6c8") +
        leaf(0, -50, 22, -90, "#9fdc96", "#e8fad8") +
        `<circle cx="0" cy="-48" r="5" fill="#fff6d8"/><circle cx="0" cy="-48" r="4" fill="#ffd166"/>`,
    }),
  );
  // little glowing star held aloft by the storyteller
  s.add(
    s.halo(382, 416, 46, "#ffe08a", 0.6, 0.38),
    `<path d="M382 416 C372 446 384 468 368 512 C360 480 372 452 382 416 Z" fill="${s.lin([[0, "#fff6c8", 0.65], [1, "#ffe08a", 0]])}"/>`,
    `<g filter="${s.glow(4, 2)}">` + star5(382, 414, 17, "#ffe08a", 0.98, -90) + star5(382, 414, 8, "#fffbe8", 0.95, -90) + `</g>`,
    sparkle(412, 382, 6, "#fff6dc", 0.9), sparkle(356, 372, 5, "#ffe9a8", 0.85),
  );

  // SIDE RABBITS (drawn behind table edge)
  // left: Sky rabbit with bow tie, paw on table
  s.add(
    rabbit(54, 628, 38, skyBlue, {
      armR: "down",
      extra:
        `<path d="M-14 30 L0 36 L-14 42 Z M14 30 L0 36 L14 42 Z" fill="#ffd166"/><circle cx="0" cy="36" r="4.6" fill="#fff6d8"/>` +
        `<circle cx="-10" cy="1" r="3.6" fill="#2a1c3f"/><circle cx="10" cy="1" r="3.6" fill="#2a1c3f"/><circle cx="-11.2" cy="-0.5" r="1.25" fill="#fff"/><circle cx="8.8" cy="-0.5" r="1.25" fill="#fff"/>`,
    }),
  );
  // right: Violet rabbit with a flower behind ear
  s.add(
    rabbit(546, 628, 38, violet, {
      armL: "down",
      sleepy: false,
      extra:
        flowerHead(24, -38, 11, "#ffd166", "#ff8a4a", 6, 12) +
        `<path d="M-26 30 C-12 38 12 38 26 30" fill="none" stroke="#e0aaff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    }),
  );

  // TABLE
  // legs & shadow
  s.add(
    `<path d="M186 676 L166 796 L190 796 L208 684 Z" fill="#4a2618"/>`,
    `<path d="M414 676 L434 796 L410 796 L392 684 Z" fill="#3f2016"/>`,
    `<path d="M292 700 L288 782 L312 782 L308 700 Z" fill="#3a1c14"/>`,
  );
  // table edge (thickness)
  s.add(
    `<ellipse cx="300" cy="668" rx="232" ry="76" fill="#522716"/>`,
    `<path d="M68 656 C72 698 176 738 300 738 C424 738 528 698 532 656 L532 668 C528 710 424 750 300 750 C176 750 72 710 68 668 Z" fill="#5e2e1a"/>`,
  );
  // table top with radial lantern light
  const tableTop = s.radAt([[0, "#ffd690"], [0.3, "#f0aa60"], [0.62, "#c4763e"], [0.9, "#8f4e2a"], [1, "#6a3520"]], 300, 638, 252);
  s.add(
    `<ellipse cx="300" cy="652" rx="232" ry="74" fill="${tableTop}"/>`,
    `<ellipse cx="300" cy="652" rx="232" ry="74" fill="none" stroke="#ffcf8a" stroke-width="3" opacity="0.45"/>`,
    // wood grain arcs
    strokePath("M102 668 C160 700 260 714 360 710 C430 706 484 686 504 664", "#7a3f22", 3, 'opacity="0.35"'),
    strokePath("M124 630 C190 604 280 594 372 600", "#ffe2b0", 3, 'opacity="0.28"'),
    strokePath("M420 630 C462 640 494 652 510 668 M92 646 C108 630 132 616 160 606", "#7a3f22", 2.4, 'opacity="0.3"'),
  );
  // table runner / starry cloth
  s.add(
    `<ellipse cx="300" cy="658" rx="174" ry="50" fill="#232c66" opacity="0.92"/>`,
    `<ellipse cx="300" cy="658" rx="174" ry="50" fill="none" stroke="#ffd166" stroke-width="3.4" opacity="0.85"/>`,
    `<ellipse cx="300" cy="658" rx="158" ry="42" fill="none" stroke="#7f8fe0" stroke-width="2" stroke-dasharray="3 9" opacity="0.8"/>`,
  );
  // starry pattern on cloth
  {
    const rand = rng(8402);
    for (let i = 0; i < 12; i++) {
      const a = rand() * Math.PI * 2;
      const rr = Math.sqrt(rand()) * 0.82;
      const x = 300 + Math.cos(a) * 140 * rr;
      const y = 658 + Math.sin(a) * 35 * rr;
      const isStar = i % 2 === 0;
      s.add(isStar ? star5(x, y, 4 + rand() * 2.4, "#ffe08a", 0.75, -90) : dot(x, y, 1.8, "#c8d0ff", 0.8));
    }
  }

  // CARDS on the table
  s.add(
    miniCard(196, 642, 44, 62, -20, "#ff8a5a", "sun"),
    miniCard(240, 678, 42, 58, -8, "#4f8ef7", "moon"),
    miniCard(356, 684, 42, 58, 8, "#2bb3a3", "fish"),
    miniCard(406, 646, 44, 62, 22, "#9b72f2", "flower"),
    miniCard(300, 696, 40, 54, -3, "#e85d8d", "heart"),
    // deck stack at right
    `<g transform="translate(455 668) rotate(16)">` +
      [0, 1, 2, 3, 4].map((i) => `<rect x="-24" y="${-34 - i * 2.4}" width="48" height="68" rx="6" fill="${i % 2 === 0 ? "#3a2a7a" : "#2c2068"}" stroke="#ffd166" stroke-width="2"/>`).join("") +
      `<rect x="-24" y="-44" width="48" height="68" rx="6" fill="#3a2a7a" stroke="#ffd166" stroke-width="2.4"/>` +
      `<path d="M0 -30 L11 -10 L0 10 L-11 -10 Z" fill="none" stroke="#ffd166" stroke-width="2"/>` +
      star5(0, -10, 6.5, "#ffd166", 0.95, -90) +
      `</g>`,
  );
  // little mugs on table edges
  s.add(
    `<g transform="translate(134 670)"><ellipse cx="0" cy="10" rx="22" ry="7" fill="#3a1c14" opacity="0.4"/><path d="M-15 -12 L-12 8 C-10 14 10 14 12 8 L15 -12 Z" fill="#ff8a7a"/><path d="M12 -6 C24 -6 24 6 11 5" fill="none" stroke="#ff8a7a" stroke-width="5"/><ellipse cx="0" cy="-12" rx="15" ry="5" fill="#fff0d8"/><ellipse cx="0" cy="-12" rx="12" ry="3.6" fill="#7a4424"/><rect x="-6" y="-16" width="6" height="4" rx="1.5" fill="#fffaf0"/><rect x="2" y="-15" width="6" height="4" rx="1.5" fill="#fff4e4"/></g>`,
    `<g transform="translate(470 642)"><ellipse cx="0" cy="10" rx="22" ry="7" fill="#3a1c14" opacity="0.4"/><path d="M-15 -12 L-12 8 C-10 14 10 14 12 8 L15 -12 Z" fill="#4ecdc4"/><path d="M-15 -6 L-13 6 C-11 12 11 12 13 6 L15 -6 Z" fill="none" stroke="#fff0d8" stroke-width="2.4" opacity="0.7"/><ellipse cx="0" cy="-12" rx="15" ry="5" fill="#fff0d8"/><ellipse cx="0" cy="-12" rx="12" ry="3.6" fill="#7a4424"/><rect x="-5" y="-16" width="6" height="4" rx="1.5" fill="#fffaf0"/></g>`,
  );

  // LANTERN in the centre of the table
  s.add(
    s.halo(300, 592, 176, "#ffe0a0", 0.8, 0.34),
    `<ellipse cx="300" cy="642" rx="34" ry="11" fill="#7a4a24" opacity="0.6"/>`,
    `<ellipse cx="300" cy="636" rx="28" ry="9" fill="#b87a34"/><ellipse cx="300" cy="632" rx="28" ry="9" fill="#e8b25a"/>`,
    `<rect x="292" y="612" width="16" height="22" rx="5" fill="#c98a3a"/>` +
    `<path d="M272 606 C268 580 280 558 300 556 C320 558 332 580 328 606 C322 618 278 618 272 606 Z" fill="${s.radAt([[0, "#fffbe0"], [0.45, "#ffe27a"], [0.85, "#ffb43a"], [1, "#e88a2a"]], 300, 588, 46)}" stroke="#e0a04a" stroke-width="4"/>` +
    `<path d="M284 560 C280 578 280 594 284 610 M300 556 L300 616 M316 560 C320 578 320 594 316 610" fill="none" stroke="#c98a3a" stroke-width="2.6" opacity="0.55"/>` +
    `<path d="M300 600 C292 590 296 578 300 572 C304 578 308 590 300 600 Z" fill="#fffdf0"/>` +
    `<path d="M282 556 L318 556 L312 542 L288 542 Z" fill="#c98a3a"/><rect x="284" y="536" width="32" height="8" rx="4" fill="#e8b25a"/>` +
    `<path d="M288 536 C290 520 310 520 312 536" fill="none" stroke="#d9a04a" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M270 606 L330 606" stroke="#b87a34" stroke-width="5" stroke-linecap="round"/>`,
  );
  // warm light rays from lantern
  s.add(
    `<path d="M288 576 L140 700 L170 716 Z" fill="${s.lin([[0, "#ffe9a8", 0.22], [1, "#ffe9a8", 0]])}"/>`,
    `<path d="M312 576 L460 700 L430 716 Z" fill="${s.lin([[0, "#ffe9a8", 0.22], [1, "#ffe9a8", 0]])}"/>`,
    `<path d="M292 560 L250 380 L272 380 Z" fill="${s.lin([[0, "#ffe9a8", 0.16], [1, "#ffe9a8", 0]])}"/>`,
    `<path d="M308 560 L350 380 L328 380 Z" fill="${s.lin([[0, "#ffe9a8", 0.16], [1, "#ffe9a8", 0]])}"/>`,
  );

  // OVERLAY PAWS & CARDS (resting on table / held)
  // back-left coral rabbit paw on table + card
  s.add(
    `<ellipse cx="170" cy="584" rx="12" ry="8" fill="#fff8ec"/><ellipse cx="134" cy="588" rx="11" ry="7.5" fill="#fff8ec"/>`,
    miniCard(190, 612, 40, 56, -12, "#f26b4e", "star"),
  );
  // back-right teal rabbit paws + card
  s.add(
    `<ellipse cx="430" cy="584" rx="12" ry="8" fill="#fff8ec"/><ellipse cx="466" cy="588" rx="11" ry="7.5" fill="#fff8ec"/>`,
    miniCard(414, 618, 38, 54, 14, "#2bb3a3", "moon"),
  );
  // storyteller left paw on the table edge
  s.add(`<ellipse cx="266" cy="572" rx="13" ry="8.5" fill="#fff8ec"/><ellipse cx="266" cy="572" rx="6" ry="3.6" fill="#ffcfc0"/>`);
  // left sky rabbit paw + two cards fanned
  s.add(
    miniCard(112, 626, 36, 50, -22, "#4f8ef7", "heart"),
    miniCard(128, 632, 36, 50, -4, "#ffd166", "star"),
    `<ellipse cx="100" cy="640" rx="12" ry="8" fill="#fff8ec"/>`,
  );
  // right violet rabbit paw + two cards
  s.add(
    miniCard(490, 630, 36, 50, 18, "#9b72f2", "moon"),
    miniCard(474, 626, 36, 50, 2, "#2bb3a3", "star"),
    `<ellipse cx="500" cy="640" rx="12" ry="8" fill="#fff8ec"/>`,
  );

  // FRONT RABBIT (rose) sitting in front of table holding a fan of cards
  s.add(
    `<ellipse cx="300" cy="790" rx="70" ry="13" fill="#050b18" opacity="0.5"/>`,
    rabbit(300, 754, 36, rose, {
      armL: "down",
      armR: "down",
      extra:
        `<path d="M-22 34 C-10 42 10 42 22 34" fill="none" stroke="#ffe0e8" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>` +
        flowerHead(-22, -34, 7.5, "#fff0e8", "#ffd166", 5, 10),
    }),
    miniCard(350, 744, 28, 40, 14, "#ff8a5a", "sun"),
    miniCard(364, 754, 28, 40, 0, "#4f8ef7", "moon"),
    miniCard(374, 766, 28, 40, -12, "#2bb3a3", "star"),
    `<ellipse cx="340" cy="758" rx="10" ry="7" fill="#fff8ec"/><ellipse cx="352" cy="776" rx="10" ry="7" fill="#fff8ec"/>`,
  );

  // foreground meadow flowers, grass & fireflies
  s.add(
    grassTuft(26, 794, 38, "#0e1e32"), grassTuft(580, 794, 38, "#0e1e32"), grassTuft(160, 792, 28, "#12263c"), grassTuft(444, 792, 28, "#12263c"),
    wildflower(46, 790, 54, 13, "#ffd166", "#ff9a4a", "#1e3a4a", 6, -4),
    wildflower(94, 794, 40, 10, "#ffb3c8", "#ffe08a", "#1e3a4a", 6, 3),
    wildflower(506, 794, 44, 11, "#c9b8ff", "#ffe08a", "#1e3a4a", 6, -3),
    wildflower(552, 792, 56, 13, "#fff3cf", "#ffd166", "#1e3a4a", 7, 4),
    // little ground lantern at bottom right
    s.halo(564, 748, 46, "#ffcf6b", 0.55, 0.38),
    `<g transform="translate(564 762)"><rect x="-13" y="-16" width="26" height="24" rx="7" fill="${s.lin([[0, "#fff3b0"], [1, "#ffb43a"]])}" stroke="#e0a04a" stroke-width="3"/><path d="M-8 -16 L0 -26 L8 -16 Z" fill="#c98a3a"/><rect x="-11" y="8" width="22" height="5" rx="2.4" fill="#c98a3a"/><circle cx="0" cy="-3" r="4.4" fill="#fffbe8"/></g>`,
  );
  // fireflies
  for (const [fx, fy] of [[112, 556], [496, 540], [212, 612], [394, 600], [160, 712], [444, 726], [84, 486], [522, 478], [256, 348], [344, 340]] as const) {
    s.add(s.halo(fx, fy, 20, "#ffe08a", 0.62, 0.35), dot(fx, fy, 2.8, "#fff6c8", 0.98));
  }
  s.add(
    sparkle(150, 386, 7, "#fff6dc", 0.9), sparkle(452, 372, 7, "#ffe9a8", 0.9), sparkle(96, 300, 6, "#fff6dc", 0.85),
    sparkle(510, 302, 6, "#ffe9a8", 0.85), sparkle(216, 444, 5, "#fff6dc", 0.85), sparkle(392, 456, 5, "#ffe9a8", 0.85),
  );
  s.add(dust(8403, 34, [90, 560], [510, 630], 70, ["#ffe9a8", "#fff6dc", "#ffd1e8"], { rMax: 2.6, sparkle: 0.42, oMin: 0.4, oMax: 0.95 }));
  s.vignette(0.4, "#060a20");
}

export const scenesI: Array<(s: Scene) => void> = [
  card71,
  card72,
  card73,
  card74,
  card75,
  card76,
  card77,
  card78,
  card79,
  card80,
  card81,
  card82,
  card83,
  card84,
];

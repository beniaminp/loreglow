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
  cityRow,
  type Pt,
} from "./kit.ts";

/* ================================================================== */
/* 15 — Snowman's Summer                                               */
/* ================================================================== */

export function card15(s: Scene): void {
  const sky = s.lin([
    [0, "#2a8fd4"],
    [0.32, "#62b8e6"],
    [0.55, "#b4e2ea"],
    [0.75, "#fff0cc"],
    [1, "#ffe2ac"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(96, 100, 180, "#fff3c0", 0.65, 0.3));
  s.add(lightShaft(s, [[96, 100], [20, 560], [250, 560]], "#fff3cf", 0.15, 14));
  s.add(`<circle cx="96" cy="100" r="52" fill="#fff6d0" filter="${s.glow(10, 2)}"/>`);
  s.add(
    cloud(410, 150, 190, "#ffffff", 0.95),
    cloud(404, 138, 110, "#fff8ec", 0.5),
    cloud(540, 250, 150, "#fff8ee", 0.9),
    cloud(190, 290, 150, "#ffffff", 0.85),
    cloud(300, 84, 120, "#ffffff", 0.7),
    gull(330, 204, 0.8, "#ffffff", 0.9, 3),
    gull(380, 180, 0.55, "#ffffff", 0.85, 3),
    gull(566, 176, 0.6, "#ffffff", 0.8, 3),
  );
  // sea
  s.add(`<rect x="0" y="424" width="600" height="200" fill="${s.lin([[0, "#0f86b8"], [0.4, "#28a6cc"], [1, "#7fdfd6"]])}"/>`);
  s.add(`<rect x="0" y="422" width="600" height="5" fill="#fff3d0" opacity="0.6"/>`);
  // tiny island with palms
  s.add(`<path d="M478 432 C496 412 544 408 574 426 C560 434 500 436 478 432 Z" fill="#5f9a7a"/><path d="M486 432 C506 424 544 422 568 428 L562 434 L492 436 Z" fill="#ffe2a8"/>`);
  s.add(`<g transform="translate(538 424)"><path d="M0 0 C2 -26 6 -44 14 -58" fill="none" stroke="#4a6a4a" stroke-width="4" stroke-linecap="round"/><path d="M14 -58 C28 -72 44 -68 48 -56 C36 -58 26 -56 18 -50 Z" fill="#3f8f6a"/><path d="M14 -58 C2 -74 -14 -72 -22 -62 C-10 -62 0 -58 10 -52 Z" fill="#4fa47a"/><path d="M14 -58 C20 -74 8 -88 -4 -88 C4 -78 8 -68 10 -56 Z" fill="#3f8f6a"/></g>`);
  // sailboat
  s.add(`<g transform="translate(152 470)"><path d="M-22 0 L22 0 L14 10 L-14 10 Z" fill="#e2554a"/><rect x="-1" y="-30" width="2.4" height="30" fill="#3a3a5a"/><path d="M2 -28 L20 -4 L2 -4 Z" fill="#fff8ec"/><path d="M-2 -24 L-16 -4 L-2 -4 Z" fill="#ffd166"/></g>`);
  s.add(strokePath("M20 470 Q60 462 100 470 M180 486 Q230 478 280 486 M320 462 Q360 454 400 462 M420 500 Q470 492 520 500", "#e6fbf8", 3, 'opacity="0.65"'));
  s.add(strokePath("M60 520 Q120 512 180 520 M300 532 Q360 524 420 532 M480 514 Q530 506 580 514", "#e6fbf8", 3.4, 'opacity="0.6"'));

  // sand
  const sandG = s.lin([[0, "#ffeec4"], [0.45, "#f8d08e"], [1, "#e8a85e"]]);
  s.add(ridge([[0, 600], [120, 586], [260, 596], [400, 574], [520, 562], [600, 552]], sandG, 820));
  s.add(strokePath("M-6 600 C120 586 260 596 400 574 C520 562 600 552 606 551", "#fffaf0", 10, 'opacity="0.9"'), strokePath("M0 590 C120 576 262 586 400 564 C520 552 600 542 606 541", "#d6f6ee", 4, 'opacity="0.65"'));
  s.add(strokePath("M40 662 Q120 650 200 662 M360 622 Q440 610 520 620 M430 704 Q500 692 570 702", "#e0a45a", 3, 'opacity="0.45"'));

  // striped towel (lower right)
  const towelClip = s.clipRaw('<rect x="-124" y="-30" width="248" height="60" rx="10"/>');
  s.add(`<g transform="translate(474 730) rotate(-7)">` +
    `<rect x="-124" y="-30" width="248" height="60" rx="10" fill="#f2705b"/>` +
    `<g clip-path="${towelClip}"><rect x="-96" y="-34" width="22" height="68" fill="#fff3d6"/><rect x="-44" y="-34" width="10" height="68" fill="#2ec4b6"/><rect x="18" y="-34" width="22" height="68" fill="#fff3d6"/><rect x="64" y="-34" width="10" height="68" fill="#2ec4b6"/><rect x="-126" y="-8" width="252" height="8" fill="#fff3d6" opacity="0.55"/></g>` +
    `<rect x="-124" y="-30" width="248" height="60" rx="10" fill="none" stroke="#c9443c" stroke-width="2.4" opacity="0.5"/>` +
    `</g>`);

  // beach umbrella (upper right)
  const domeD =
    "M-100 0 C-98 -82 -46 -112 0 -112 C46 -112 98 -82 100 0 Q83 17 67 4 Q50 19 33 4 Q17 17 0 4 Q-17 19 -33 4 Q-50 19 -67 4 Q-83 17 -100 0 Z";
  s.add(ellipse(552, 712, 70, 12, "#a86a3a", 'opacity="0.35"'));
  s.add(strokePath("M548 708 C544 620 536 540 528 452", "#f6e6c8", 7), strokePath("M548 708 C544 620 536 540 528 452", "#c9a26a", 2.2, 'opacity="0.6"'));
  {
    const clip = s.clipRaw(`<path d="${domeD}"/>`);
    s.add(`<g transform="translate(528 454) rotate(-14)">` +
      `<path d="${domeD}" fill="#f2705b"/>` +
      `<g clip-path="${clip}"><path d="M0 -112 L-66 6 L-34 6 Z" fill="#fff3dc"/><path d="M0 -112 L34 6 L66 6 Z" fill="#fff3dc"/><path d="M0 -112 L-2 6 L2 6 Z" fill="#ffb09a"/></g>` +
      `<path d="M0 -112 L-100 0 M0 -112 L-67 4 M0 -112 L-33 4 M0 -112 L0 4 M0 -112 L33 4 M0 -112 L67 4 M0 -112 L100 0" fill="none" stroke="#b23a4a" stroke-width="2.6" opacity="0.55"/>` +
      `<path d="M-88 -22 C-74 -68 -40 -96 0 -102" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.35"/>` +
      `<rect x="-3" y="-128" width="6" height="20" rx="3" fill="#c98a3c"/><circle cx="0" cy="-132" r="7" fill="#ffd166"/>` +
      `<circle cx="-100" cy="6" r="4" fill="#ffd166"/><circle cx="-67" cy="10" r="4" fill="#ffd166"/><circle cx="-33" cy="10" r="4" fill="#ffd166"/><circle cx="0" cy="10" r="4" fill="#ffd166"/><circle cx="33" cy="10" r="4" fill="#ffd166"/><circle cx="67" cy="10" r="4" fill="#ffd166"/><circle cx="100" cy="6" r="4" fill="#ffd166"/>` +
      `</g>`);
  }

  // beach ball (lower left)
  s.add(
    `<g transform="translate(104 694)"><ellipse cx="4" cy="36" rx="38" ry="8" fill="#8a5a2a" opacity="0.35"/>` +
      `<circle r="34" fill="#fff6e8"/><path d="M0 0 L-28 -20 A34 34 0 0 1 28 -20 Z" fill="#f2705b"/><path d="M0 0 L-34 4 A34 34 0 0 0 -4 34 Z" fill="#2ec4b6"/><path d="M0 0 L4 34 A34 34 0 0 0 34 4 Z" fill="#ffd166"/>` +
      `<circle r="8" fill="#fff6e8"/><path d="M-20 -14 C-12 -24 0 -28 10 -26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.7"/><circle r="34" fill="none" stroke="#c9443c" stroke-width="2" opacity="0.4"/></g>`,
  );

  // melting puddle under the snowman
  s.add(ellipse(262, 742, 128, 18, s.lin([[0, "#8fdcf0"], [1, "#4fb6dc"]]), 'opacity="0.9"'));
  s.add(ellipse(246, 740, 62, 7, "#d6f6ff", 'opacity="0.6"'));
  s.add(strokePath("M168 742 Q262 754 360 742", "#2a8fbc", 2.6, 'opacity="0.5"'));

  // SNOWMAN
  s.add(ellipse(262, 742, 86, 11, "#1f5a8a", 'opacity="0.3"'));
  const ball = (cx: number, cy: number, r: number): string => {
    const g = s.radAt([[0, "#ffffff"], [0.5, "#eef6ff"], [0.82, "#c4dcf2"], [1, "#9ebfe4"]], cx - r * 0.3, cy - r * 0.36, r * 1.55);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${g}"/>`;
  };
  // twig arm left
  s.add(strokePath("M214 566 C184 548 156 540 126 526", "#5a3a2a", 7), strokePath("M166 540 C156 524 148 512 136 502", "#5a3a2a", 5), strokePath("M148 532 C130 534 118 540 108 548", "#5a3a2a", 5));
  // base & middle & head
  s.add(ball(262, 662, 82), ball(262, 566, 59), ball(264, 480, 45));
  // head highlight
  s.add(strokePath("M232 458 C240 446 256 438 272 438", "#ffffff", 6, 'opacity="0.8"'));
  // coal buttons
  s.add(dot(262, 548, 6, "#1c2238"), dot(262, 568, 6, "#1c2238"), dot(262, 588, 6, "#1c2238"), dot(258, 544, 1.8, "#fff", 0.6), dot(258, 564, 1.8, "#fff", 0.6), dot(258, 584, 1.8, "#fff", 0.6));
  // scarf
  s.add(
    `<path d="M220 516 C238 534 286 536 306 516 L307 534 C286 552 236 550 218 534 Z" fill="#f2705b"/>`,
    `<path d="M244 526 L246 546 M274 528 L276 548" stroke="#fff3dc" stroke-width="7" opacity="0.85"/>`,
    `<path d="M222 528 C196 514 168 520 142 540 C166 540 190 552 216 554 Z" fill="#e8555a"/>`,
    `<path d="M190 522 C186 532 184 542 186 552 M166 526 C162 534 160 542 160 550" stroke="#fff3dc" stroke-width="6" opacity="0.8"/>`,
  );
  // carrot nose
  s.add(`<path d="M300 478 L342 490 L304 496 Z" fill="${s.linAt([[0, "#ffb347"], [1, "#e8762a"]], 300, 484, 342, 492)}"/>`, `<path d="M308 482 L334 488" stroke="#ffe0a8" stroke-width="2.4" opacity="0.7"/>`);
  // smile (coal dots)
  s.add(dot(286, 504, 3.4, "#1c2238"), dot(294, 508, 3.4, "#1c2238"), dot(303, 509, 3.4, "#1c2238"), dot(312, 506, 3.4, "#1c2238"), dot(319, 501, 3.2, "#1c2238"));
  // coral sunglasses
  s.add(
    `<rect x="230" y="464" width="28" height="21" rx="9" fill="${s.lin([[0, "#1c4a6a"], [1, "#0e2a44"]])}" stroke="#ff8f7a" stroke-width="4.4"/>`,
    `<rect x="266" y="462" width="28" height="21" rx="9" fill="${s.lin([[0, "#1c4a6a"], [1, "#0e2a44"]])}" stroke="#ff8f7a" stroke-width="4.4"/>`,
    `<path d="M258 470 Q262 465 266 469" fill="none" stroke="#ff8f7a" stroke-width="4.4" stroke-linecap="round"/>`,
    `<path d="M294 468 L310 462 M230 470 L222 468" stroke="#ff8f7a" stroke-width="4.4" stroke-linecap="round"/>`,
    `<path d="M238 469 L248 480 M274 467 L284 478" stroke="#9fe6ff" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>`,
  );
  // right twig arm holding ice cream
  s.add(strokePath("M312 562 C344 546 374 530 398 510", "#5a3a2a", 7), strokePath("M352 540 C362 548 368 554 372 562", "#5a3a2a", 5));
  // ice cream cone
  s.add(
    `<g transform="translate(406 520) rotate(8)">` +
      `<path d="M-19 -20 L19 -20 L0 46 Z" fill="#e0a45a"/><path d="M-19 -20 L19 -20 L0 46 Z" fill="none" stroke="#b8763a" stroke-width="2.4"/>` +
      `<path d="M-12 -14 L10 14 M12 -14 L-10 14 M-6 -18 L4 26" stroke="#b8763a" stroke-width="2.4" opacity="0.7"/>` +
      `<path d="M-24 -26 C-34 -38 -30 -58 -16 -64 C-10 -84 14 -84 20 -62 C34 -56 36 -38 24 -26 Z" fill="#8fe0c8"/>` +
      `<circle cx="0" cy="-60" r="20" fill="#ff9fb0"/><circle cx="-6" cy="-66" r="6" fill="#ffc4d0" opacity="0.7"/>` +
      `<circle cx="-2" cy="-82" r="17" fill="#fff3cf"/><circle cx="-8" cy="-88" r="5" fill="#fff" opacity="0.8"/>` +
      `<circle cx="2" cy="-100" r="7" fill="#e5385a"/><path d="M4 -106 Q10 -114 16 -112" fill="none" stroke="#3a6a4a" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M-20 -34 C-10 -24 8 -22 22 -32" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
      `</g>`,
  );

  // FRIEND with her own ice cream (lower right)
  s.add(
    `<g transform="translate(474 712)">` +
      `<ellipse cx="0" cy="18" rx="38" ry="8" fill="#8a5a2a" opacity="0.32"/>` +
      // legs
      `<rect x="-14" y="-6" width="13" height="26" rx="6" fill="#ffd9b8"/><rect x="6" y="-6" width="13" height="26" rx="6" fill="#ffd9b8"/>` +
      `<ellipse cx="-8" cy="22" rx="14" ry="6" fill="#ffd166"/><ellipse cx="12" cy="22" rx="14" ry="6" fill="#ffd166"/>` +
      // dress
      `<path d="M-20 -52 C-2 -58 14 -56 22 -46 L30 -6 C12 2 -14 2 -30 -6 Z" fill="${s.lin([[0, "#3fc4bc"], [1, "#1f8a94"]])}"/>` +
      `<path d="M-26 -16 C-10 -10 10 -10 26 -16" fill="none" stroke="#fff3d6" stroke-width="3" stroke-linecap="round" opacity="0.8"/>` +
      // arm holding cone up-left
      `<path d="M-18 -44 Q-34 -56 -44 -66" fill="none" stroke="#ffd9b8" stroke-width="10" stroke-linecap="round"/>` +
      // ice cream (held)
      `<g transform="translate(-48 -88) rotate(-12)"><path d="M-11 -12 L11 -12 L0 24 Z" fill="#e0a45a"/><circle cx="0" cy="-16" r="14" fill="#ffd166"/><circle cx="0" cy="-34" r="13" fill="#f28ab2"/><circle cx="2" cy="-48" r="5" fill="#e5385a"/></g>` +
      // other arm
      `<path d="M20 -42 Q32 -34 36 -22" fill="none" stroke="#ffd9b8" stroke-width="10" stroke-linecap="round"/>` +
      // head
      `<circle cx="2" cy="-70" r="21" fill="#ffd9b8"/>` +
      `<path d="M-18 -74 C-16 -88 6 -94 20 -84 C14 -80 6 -80 -2 -78 Z" fill="#7a4a2a"/>` +
      `<path d="M-22 -66 C-28 -78 -18 -92 -4 -92 C14 -94 26 -80 24 -64 C12 -76 -8 -78 -22 -66 Z" fill="#ffe0a0"/>` +
      `<path d="M-22 -66 C-8 -78 12 -78 24 -64 L26 -70 C12 -86 -10 -86 -24 -72 Z" fill="#f2705b"/>` +
      `<path d="M-28 -66 C-14 -56 14 -56 30 -66 C28 -56 12 -50 0 -50 C-12 -50 -26 -56 -28 -66 Z" fill="#ffe6b0"/>` +
      `<circle cx="-4" cy="-68" r="2.6" fill="#3a2448"/><circle cx="10" cy="-68" r="2.6" fill="#3a2448"/>` +
      `<path d="M-2 -59 Q4 -53 10 -59" fill="none" stroke="#9b4a3a" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="-10" cy="-62" r="4" fill="#ff8f7a" opacity="0.55"/><circle cx="16" cy="-62" r="4" fill="#ff8f7a" opacity="0.55"/>` +
      `</g>`,
  );

  // shells, starfish
  s.add(
    star5(152, 774, 22, "#ff8f7a", 0.95, -82, 0.5) + star5(152, 774, 9, "#ffb3a0", 0.8, -82, 0.5),
    `<g transform="translate(356 780) rotate(12)"><path d="M0 8 C-26 8 -32 -10 -22 -20 C-8 -26 8 -26 22 -20 C32 -10 26 8 0 8 Z" fill="#ffe6d0"/><path d="M0 6 L-16 -16 M0 6 L-6 -20 M0 6 L6 -20 M0 6 L16 -16" stroke="#e8a88a" stroke-width="2.4" stroke-linecap="round"/></g>`,
    `<g transform="translate(556 642) rotate(-18)"><path d="M0 7 C-18 7 -24 -8 -16 -16 C-6 -22 6 -22 16 -16 C24 -8 18 7 0 7 Z" fill="#ffd6e0"/><path d="M0 5 L-11 -12 M0 5 L0 -16 M0 5 L11 -12" stroke="#e88aa8" stroke-width="2.2" stroke-linecap="round"/></g>`,
    `<g transform="translate(218 764) rotate(-6)"><path d="M-16 6 C-22 -6 -8 -18 0 -8 C8 -18 22 -6 16 6 C4 8 -4 8 -16 6 Z" fill="#8fe0d8"/><path d="M-8 -4 L0 -8 L8 -4" fill="none" stroke="#4fb6b0" stroke-width="2.4"/></g>`,
  );
  // sparkles
  s.add(sparkle(330, 360, 8, "#ffffff", 0.9), sparkle(160, 360, 6, "#fff6dc", 0.85), sparkle(470, 320, 7, "#ffffff", 0.85), sparkle(556, 560, 6, "#fff6dc", 0.8), sparkle(90, 560, 6, "#ffffff", 0.8), dot(346, 330, 3, "#fff", 0.8), dot(446, 300, 3.4, "#fff", 0.75));
  s.vignette(0.16, "#1a4a7a");
}

/* ================================================================== */
/* 16 — Garden Gate                                                    */
/* ================================================================== */

export function card16(s: Scene): void {
  const bg = s.lin([
    [0, "#061a26"],
    [0.38, "#0c3640"],
    [0.72, "#14504a"],
    [1, "#0a262c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(360, 420, 340, "#b06cff", 0.28, 0.45));
  // soft far foliage
  s.add(foliageCluster(60, 220, 180, ["#0d333c", "#12443f", "#0a2a34"], 161, 16));
  s.add(foliageCluster(548, 200, 160, ["#0d333c", "#12443f", "#0a2a34"], 162, 14));
  s.add(foliageCluster(24, 520, 110, ["#0d333c", "#12443f", "#0a2a34"], 163, 10));
  s.add(`<rect x="0" y="560" width="80" height="200" fill="#0a2a30" opacity="0.35"/>`);
  // ground
  s.add(ridge([[0, 694], [150, 674], [320, 686], [470, 670], [600, 682]], s.lin([[0, "#184a44"], [1, "#0a2628"]]), 820));
  // flagstones leading to the door
  s.add(ellipse(300, 790, 90, 18, "#2a5f5e", 'opacity="0.65"'), ellipse(336, 762, 66, 14, "#2f6a66", 'opacity="0.65"'), ellipse(356, 734, 54, 12, "#3a7a70", 'opacity="0.7"'));

  // PORTAL -----------------------------------------------------------
  const archD = "M252 252 A108 108 0 0 1 468 252 L468 686 L252 686 Z";
  s.add(`<path d="${archD}" fill="none" stroke="#1f4a4c" stroke-width="38"/>`);
  s.add(`<path d="${archD}" fill="none" stroke="#0e2c30" stroke-width="6"/>`);
  s.add(`<path d="${archD}" fill="${s.lin([[0, "#0c0a30"], [0.4, "#241658"], [0.72, "#4a1e7a"], [1, "#7a2c8e"]])}"/>`);
  const portalClip = s.clipRaw(`<path d="${archD}"/>`);
  s.add(`<g clip-path="${portalClip}">`);
  s.add(s.halo(360, 430, 200, "#ff7bd0", 0.42, 0.4));
  s.add(ellipse(310, 520, 130, 44, "#ff5fb0", 'opacity="0.38" filter="' + s.blur(14) + '" transform="rotate(-24 310 520)"'));
  s.add(ellipse(420, 300, 120, 40, "#4fd8ff", 'opacity="0.36" filter="' + s.blur(14) + '" transform="rotate(18 420 300)"'));
  s.add(starfield(1616, 74, [252, 142, 468, 690], ["#fff7d6", "#ffe9a8", "#ffd1f0", "#bcd4ff"], { rMax: 2.2, sparkle: 0.2, sparkleR: 7 }));
  // spiral galaxy
  s.add(`<g filter="${s.blur(5)}" opacity="0.75"><ellipse cx="360" cy="426" rx="98" ry="36" fill="none" stroke="#ffb3e8" stroke-width="13" transform="rotate(-28 360 426)"/><ellipse cx="360" cy="426" rx="64" ry="22" fill="none" stroke="#9fe6ff" stroke-width="7" transform="rotate(-28 360 426)"/></g>`);
  s.add(`<ellipse cx="360" cy="426" rx="44" ry="16" fill="#fff6ff" opacity="0.55" filter="${s.blur(4)}" transform="rotate(-28 360 426)"/>`);
  s.add(sparkle(360, 426, 18, "#fff6ff", 0.97), sparkle(360, 426, 10, "#ffd1f0", 0.9, 45));
  // ringed planet
  s.add(`<ellipse cx="404" cy="304" rx="50" ry="12" fill="none" stroke="#ffe9c8" stroke-width="5" opacity="0.85" transform="rotate(-22 404 304)"/>`);
  s.add(`<circle cx="404" cy="304" r="30" fill="${s.radAt([[0, "#ffe6c8"], [0.55, "#ff9fb8"], [1, "#a04ac8"]], 396, 294, 42)}"/>`);
  s.add(`<ellipse cx="404" cy="304" rx="50" ry="12" fill="none" stroke="#ffe9c8" stroke-width="5" opacity="0.85" transform="rotate(-22 404 304)" stroke-dasharray="82 90 130 40"/>`);
  // crescent & shooting star
  s.add(crescent(304, 230, 26, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -25));
  s.add(strokePath("M322 322 L424 418", "#fff3ff", 3, 'opacity="0.8"'), sparkle(428, 422, 7, "#fff", 0.95, 20));
  // tiny stars & hearts of light
  s.add(sparkle(286, 590, 8, "#fff3ff", 0.9), sparkle(436, 566, 7, "#9fe6ff", 0.9), sparkle(320, 362, 6, "#fff", 0.85), sparkle(452, 470, 6, "#ffd1f0", 0.85), sparkle(392, 622, 6, "#fff", 0.85));
  s.add(`</g>`);
  s.add(`<path d="${archD}" fill="none" stroke="#2a6668" stroke-width="14"/>`);
  s.add(`<path d="${archD}" fill="none" stroke="#e0b05a" stroke-width="4" opacity="0.85"/>`);
  // keystone
  s.add(`<path d="M360 94 L396 128 L360 170 L324 128 Z" fill="#286064" stroke="#4aa69a" stroke-width="4"/>`, star5(360, 130, 17, "#ffd166", 0.95, -90));

  // open gate leaf hinged on the left
  const leafD = "M252 686 L252 150 L158 194 L158 724 Z";
  s.add(`<path d="${leafD}" fill="${s.linAt([[0, "#2a6a68"], [0.5, "#184a50"], [1, "#0e323a"]], 158, 0, 252, 0)}"/>`);
  s.add(
    `<path d="M242 180 L168 214 L168 708 L242 678 Z" fill="none" stroke="#3a8a80" stroke-width="4" opacity="0.8"/>`,
    `<path d="M226 216 L184 236 L184 392 L226 384 Z" fill="#0e343c" stroke="#3a8a80" stroke-width="3"/>`,
    `<path d="M226 420 L184 428 L184 664 L226 646 Z" fill="#0e343c" stroke="#3a8a80" stroke-width="3"/>`,
    `<rect x="238" y="248" width="26" height="12" rx="4" fill="#e0b05a"/><rect x="236" y="596" width="28" height="12" rx="4" fill="#e0b05a"/>`,
    `<circle cx="182" cy="470" r="12" fill="none" stroke="#ffd166" stroke-width="5"/>`,
    strokePath("M158 724 L158 194", "#ffe0a0", 4, 'opacity="0.75"'),
    strokePath("M252 150 L158 194", "#ffe0a0", 3, 'opacity="0.5"'),
  );

  // threshold + light spill
  s.add(`<path d="M226 684 L494 684 L510 704 L212 704 Z" fill="#2a6668"/>`, `<path d="M226 684 L494 684" stroke="#5ab0a0" stroke-width="4" opacity="0.85"/>`, `<rect x="212" y="704" width="298" height="10" fill="#0c2a2e" opacity="0.6"/>`);
  s.add(`<path d="M252 702 L470 702 L610 800 L30 800 Z" fill="${s.linAt([[0, "#ffb3e8", 0.45], [0.45, "#b06cff", 0.22], [1, "#7a3cff", 0]], 360, 702, 300, 800)}"/>`);
  // stardust spilling out
  s.add(dust(1617, 44, [360, 706], [300, 800], 150, ["#fff3ff", "#ffd1f0", "#ffe9a8", "#9fe6ff"], { rMax: 3.4, sparkle: 0.3 }));
  s.add(dust(1618, 26, [360, 420], [230, 760], 120, ["#fff3ff", "#ffd1f0", "#ffe9a8"], { rMax: 2.8, sparkle: 0.3 }));

  // vines & blossoms around the arch
  {
    let v = "";
    const r = 136;
    for (const [a, sz, col, off] of [
      [198, 28, "#1f6a52", 4],
      [214, 24, "#2f8a62", -2],
      [230, 26, "#1b5a4a", 5],
      [248, 22, "#35a070", -4],
      [286, 24, "#1f6a52", 4],
      [304, 22, "#2f8a62", -3],
      [322, 26, "#1b5a4a", 5],
      [338, 24, "#35a070", 0],
    ] as const) {
      const rad = (a * Math.PI) / 180;
      v += leaf(360 + (r + off) * Math.cos(rad), 252 + (r + off) * Math.sin(rad), sz, a + 128 + off * 6, col, "#a8f0c8");
    }
    // climbing vine on the right post
    v += strokePath("M492 690 C500 630 488 560 498 490 C504 450 494 420 500 380", "#1f6a52", 6);
    v += leaf(496, 640, 28, -40, "#2f8a62", "#a8f0c8") + leaf(492, 590, 26, -150, "#1b5a4a", "#a8f0c8") + leaf(498, 540, 26, -30, "#35a070", "#a8f0c8") + leaf(496, 480, 24, -140, "#2f8a62", "#a8f0c8");
    s.add(v);
    s.add(roseSmall(240, 200, 20, 10, "#a81238", "#e0305a", "#ff8fa3"), roseSmall(478, 190, 22, -10, "#b0143f", "#e5385a", "#ff9aae"), roseSmall(510, 420, 18, 12, "#a81238", "#e0305a", "#ff8fa3"), roseSmall(226, 330, 16, -8, "#b0143f", "#e5385a", "#ffb3c0"));
  }

  // CHILD reaching for the gate
  s.add(ellipse(204, 742, 54, 9, "#041418", 'opacity="0.5"'));
  s.add(
    `<rect x="184" y="706" width="20" height="34" rx="9" fill="#1c3a5a"/><rect x="178" y="728" width="30" height="14" rx="6" fill="#3a2a5a"/>`,
    `<rect x="208" y="704" width="20" height="34" rx="9" fill="#1c3a5a"/><rect x="204" y="726" width="30" height="14" rx="6" fill="#3a2a5a"/>`,
  );
  // cloak
  s.add(
    `<path d="M172 610 C190 590 232 592 244 614 C256 650 258 692 252 724 C226 736 192 734 168 720 C160 684 162 644 172 610 Z" fill="${s.lin([[0, "#ff9a8a"], [0.55, "#e8555a"], [1, "#b23a55"]])}"/>`,
    `<path d="M206 620 C210 660 206 700 200 730" fill="none" stroke="#b23a55" stroke-width="3" opacity="0.55"/>`,
    `<path d="M236 612 C250 650 254 692 250 722" fill="none" stroke="#ffe0a0" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
    // satchel
    `<path d="M164 650 C186 658 208 660 236 652" fill="none" stroke="#1f5a66" stroke-width="5" opacity="0.85"/>`,
    `<rect x="158" y="656" width="30" height="28" rx="7" fill="#2a7a86"/><rect x="158" y="664" width="30" height="6" fill="#1c5a66"/><circle cx="173" cy="670" r="3.4" fill="#ffd166"/>`,
  );
  // reaching arm
  s.add(`<path d="M230 628 Q248 610 262 598" fill="none" stroke="#e8555a" stroke-width="14" stroke-linecap="round"/>`, `<path d="M230 628 Q248 610 260 600" fill="none" stroke="#ffb09a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`, `<circle cx="266" cy="595" r="8" fill="#ffd9b8"/>`);
  // head
  s.add(
    `<circle cx="214" cy="578" r="25" fill="#ffd9b8"/>`,
    `<path d="M194 568 C172 560 152 566 132 584 C154 584 174 590 194 598 Z" fill="#6a2f3e"/>`,
    `<path d="M188 578 C190 554 214 544 234 556 C244 564 244 578 238 586 C228 574 208 570 192 580 Z" fill="#6a2f3e"/>`,
    `<path d="M226 596 C244 592 262 584 276 570 C258 574 242 582 228 588 Z" fill="#6a2f3e" opacity="0.0"/>`,
    `<circle cx="220" cy="595" r="9" fill="#0a2a30" opacity="0.0"/>`,
    `<circle cx="224" cy="576" r="2.8" fill="#2a1c3a"/>`,
    `<path d="M222 586 Q228 591 234 585" fill="none" stroke="#9b4a3a" stroke-width="2.4" stroke-linecap="round"/>`,
    `<circle cx="216" cy="586" r="4.4" fill="#ff8f7a" opacity="0.55"/>`,
    `<path d="M196 600 C206 608 228 608 240 598 L244 610 C228 616 204 614 192 606 Z" fill="#c9443c"/>`,
    `<path d="M200 566 C204 574 204 584 200 592" fill="none" stroke="#ffb3a0" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`,
  );

  // tiny rabbit watching from the right
  s.add(
    `<g transform="translate(544 726)"><ellipse cx="0" cy="12" rx="26" ry="6" fill="#041418" opacity="0.5"/>` +
      `<ellipse cx="0" cy="-12" rx="18" ry="21" fill="#fff1e6"/><circle cx="-18" cy="-6" r="7" fill="#ffe6da"/>` +
      `<circle cx="-10" cy="-38" r="14" fill="#fff6ee"/>` +
      `<path d="M-16 -48 C-18 -72 -22 -86 -26 -88 C-24 -70 -22 -56 -10 -46 Z" fill="#fff6ee"/><path d="M-6 -50 C-4 -74 -2 -88 2 -90 C4 -72 2 -58 -2 -46 Z" fill="#fff6ee"/>` +
      `<path d="M-17 -52 C-18 -68 -21 -78 -23 -80 C-22 -68 -20 -56 -14 -48 Z" fill="#ffb3c8"/>` +
      `<circle cx="-14" cy="-38" r="2.6" fill="#2a1c3a"/><circle cx="-24" cy="-32" r="5" fill="#ffb3c8" opacity="0.5"/>` +
      `<ellipse cx="10" cy="8" rx="12" ry="5" fill="#fff6ee"/>` +
      `</g>`,
  );

  // foreground foliage & flowers framing
  s.add(
    leaf(0, 800, 150, -58, "#08242c", "#2a7a6a"), leaf(46, 812, 120, -84, "#0c3034", "#3a8a7a"), leaf(600, 800, 150, -122, "#08242c", "#2a7a6a"), leaf(556, 812, 118, -96, "#0c3034", "#3a8a7a"),
    wildflower(64, 798, 76, 19, "#ffd166", "#e8933a", "#1c4a4a", 8, -8, 10),
    wildflower(116, 802, 58, 15, "#ff8f7a", "#ffd166", "#1c4a4a", 7, 6, -8),
    wildflower(528, 802, 66, 18, "#c9b8ff", "#ffe88a", "#1c4a4a", 8, 7, 12),
    wildflower(580, 804, 46, 13, "#ffe9f0", "#ffd166", "#1c4a4a", 7, -4, -6),
    foliageCluster(30, 770, 60, ["#082028", "#0c3034", "#061a20"], 165, 8),
    foliageCluster(574, 766, 58, ["#082028", "#0c3034", "#061a20"], 166, 8),
  );
  // fireflies & stars
  s.add(scatter(1620, 26, [20, 200, 580, 760], ["#fff3ff", "#ffd1f0", "#ffe9a8", "#9fe6ff"], 1.4, 3.2, 0.3, 0.9));
  s.add(s.halo(500, 610, 20, "#fff3ff", 0.5, 0.4), s.halo(120, 480, 22, "#ffe9a8", 0.45, 0.4), s.halo(420, 740, 18, "#ffd1f0", 0.5, 0.4));
  s.add(sparkle(286, 520, 8, "#fff3ff", 0.9), sparkle(446, 260, 7, "#ffd1f0", 0.9), sparkle(168, 330, 6, "#ffe9a8", 0.8), sparkle(520, 520, 7, "#9fe6ff", 0.85), sparkle(334, 766, 7, "#fff", 0.85));
  s.vignette(0.46, "#03101a");
}

/* ================================================================== */
/* 17 — The Music Tree                                                 */
/* ================================================================== */

export function card17(s: Scene): void {
  const bg = s.lin([
    [0, "#05152e"],
    [0.35, "#0c2c48"],
    [0.7, "#144650"],
    [1, "#1c5a50"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(1717, 54, [0, 0, 600, 360], ["#fff3cf", "#ffe9a8", "#b8f0e0"], { rMax: 1.9, sparkle: 0.2, sparkleR: 6 }));
  s.add(s.halo(104, 96, 96, "#ffe6a0", 0.3, 0.4));
  s.add(crescent(104, 96, 36, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));
  // distant forest
  s.add(`<g opacity="0.85">`);
  for (const [x, y] of [[28, 330], [86, 280], [530, 300], [580, 360]] as const) {
    s.add(`<rect x="${x - 8}" y="${y}" width="16" height="${720 - y}" fill="#0a2438"/>` + foliageCluster(x, y - 30, 64, ["#0c3040", "#0f3a46", "#0a2a3a"], x, 7));
  }
  s.add(`</g>`);
  s.add(foliageCluster(56, 556, 110, ["#0d3242", "#103e48", "#0a2a3a"], 171, 12));
  s.add(foliageCluster(552, 540, 110, ["#0d3242", "#103e48", "#0a2a3a"], 172, 12));
  s.add(s.halo(300, 320, 290, "#ffc861", 0.48, 0.42));
  s.add(lightShaft(s, [[300, 300], [90, 680], [190, 700]], "#ffe2a0", 0.15, 14));
  s.add(lightShaft(s, [[300, 300], [420, 680], [540, 660]], "#ffe2a0", 0.15, 14));
  // ground
  s.add(ridge([[0, 702], [120, 684], [280, 698], [430, 680], [600, 698]], s.lin([[0, "#184a44"], [1, "#0a2628"]]), 820));

  // canopy foliage base
  s.add(foliageCluster(300, 300, 210, ["#12424e", "#164e58", "#0e3444"], 173, 22));
  for (const [cx, cy, r, col, hi] of [
    [160, 340, 74, "#134552", "#1f6470"],
    [440, 330, 76, "#134552", "#1f6470"],
    [300, 220, 90, "#175260", "#237a80"],
    [222, 272, 68, "#1a5f66", "#2a8a86"],
    [384, 274, 70, "#1a5f66", "#2a8a86"],
    [300, 338, 82, "#144a58", "#1f6470"],
  ] as const) {
    s.add(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/><circle cx="${cx - r * 0.25}" cy="${cy - r * 0.28}" r="${r * 0.5}" fill="${hi}" opacity="0.45"/>`);
  }

  // branches
  const br = "#1b1f46";
  s.add(
    strokePath("M294 480 C244 438 192 404 142 332", br, 26),
    strokePath("M202 396 C182 352 172 314 162 282", br, 14),
    strokePath("M242 424 C252 362 262 330 270 292", br, 12),
    strokePath("M308 480 C368 438 420 394 474 332", br, 26),
    strokePath("M410 398 C430 352 450 312 466 272", br, 14),
    strokePath("M364 432 C362 372 352 332 346 292", br, 12),
    strokePath("M300 470 C302 396 302 320 300 244", br, 20),
    strokePath("M272 506 C212 486 152 474 102 452", br, 14),
    strokePath("M332 504 C396 486 466 476 512 456", br, 14),
  );
  // branch highlights
  s.add(
    strokePath("M290 474 C240 432 188 398 138 328", "#3c4a8a", 4, 'opacity="0.45"'),
    strokePath("M304 474 C364 432 416 390 470 328", "#3c4a8a", 4, 'opacity="0.45"'),
    strokePath("M300 462 C302 390 302 318 300 250", "#3c4a8a", 4, 'opacity="0.4"'),
  );

  // piano-key trunk
  const trunkD = "M240 740 C254 662 256 560 268 452 L332 452 C344 560 346 662 360 740 Z";
  s.add(`<path d="${trunkD}" fill="${s.linAt([[0, "#fff3dc"], [0.5, "#f0dfc2"], [1, "#c9b088"]], 240, 0, 360, 0)}"/>`);
  const trunkClip = s.clipRaw(`<path d="${trunkD}"/>`);
  {
    let keys = "";
    // white key dividers
    for (let x = 250; x <= 352; x += 14) {
      keys += `<line x1="${x}" y1="452" x2="${x}" y2="742" stroke="#1b1d3c" stroke-width="2.6"/>`;
    }
    // black keys (2-3 pattern): boundaries at 250+14k
    const blackAt = [1, 2, 4, 5, 6, 8, 9, 11, 12, 13];
    for (const k of blackAt) {
      const bx = 250 + 14 * k;
      keys += `<rect x="${bx - 4.6}" y="458" width="9.2" height="98" rx="3" fill="#15172e"/><rect x="${bx - 3}" y="462" width="2.4" height="86" rx="1.2" fill="#3a3f70" opacity="0.7"/>`;
    }
    s.add(`<g clip-path="${trunkClip}">${keys}</g>`);
  }
  // trunk shading + ebony cap
  s.add(
    `<path d="M240 740 C254 662 256 560 268 452 L282 452 C274 560 272 662 264 740 Z" fill="#3a2a3a" opacity="0.25"/>`,
    `<path d="M332 452 C344 560 346 662 360 740 L348 740 C336 662 332 560 324 452 Z" fill="#5a3a2a" opacity="0.3"/>`,
    `<rect x="262" y="444" width="76" height="16" rx="8" fill="#181c40"/>`,
    `<rect x="270" y="447" width="40" height="4" rx="2" fill="#3c4a8a" opacity="0.6"/>`,
    `<rect x="252" y="716" width="96" height="14" rx="7" fill="#181c40"/>`,
  );

  // glowing notes as leaves
  const glowF = s.glow(5, 1);
  s.add(`<g filter="${glowF}">`);
  const noteDefs: Array<[number, number, number, "single" | "eighth" | "beamed", string, number]> = [
    [300, 178, 1.12, "beamed", "#ffe08a", -8],
    [160, 300, 1.0, "eighth", "#ffd166", -12],
    [204, 250, 0.9, "beamed", "#fff3cf", 6],
    [382, 236, 1.0, "beamed", "#ffe08a", 10],
    [452, 312, 1.02, "eighth", "#ffd166", 14],
    [236, 362, 0.8, "eighth", "#fff3cf", 18],
    [354, 342, 0.84, "beamed", "#ffc861", -6],
    [300, 266, 0.74, "eighth", "#fff6dc", -18],
    [130, 402, 0.7, "single", "#ffe08a", 10],
    [492, 402, 0.72, "eighth", "#ffd166", -14],
    [398, 158, 0.7, "single", "#fff3cf", -20],
    [252, 162, 0.64, "eighth", "#ffd166", 12],
    [330, 116, 0.62, "eighth", "#ffe9a8", -8],
    [432, 396, 0.6, "single", "#ffe9a8", 22],
    [186, 420, 0.58, "beamed", "#ffd166", -16],
    [520, 318, 0.56, "single", "#fff3cf", 16],
    [92, 322, 0.56, "eighth", "#ffe08a", -10],
    [442, 108, 0.5, "beamed", "#ffd166", 8],
    [202, 82, 0.5, "single", "#ffe9a8", -12],
    [548, 228, 0.46, "eighth", "#ffd166", 14],
    [70, 238, 0.46, "single", "#ffe9a8", 6],
  ];
  for (const [nx, ny, ns, nt, nc, nr] of noteDefs) {
    s.add(note(nx, ny, ns, nc, { type: nt, rot: nr }));
  }
  s.add(
    clef(122, 300, 0.72, "#ffd166", 5, 0.95, 4),
    clef(474, 244, 0.8, "#ffe08a", 5, 0.95, 8),
    clef(332, 414, 0.5, "#fff3cf", 5, 0.9, -4),
    clef(392, 86, 0.46, "#ffd166", 5, 0.9, 6),
  );
  s.add(`</g>`);
  // fairy-light dots between notes
  s.add(scatter(1718, 26, [90, 130, 510, 430], ["#fff3cf", "#ffe08a", "#ffd166"], 1.6, 4.2, 0.45, 0.95));
  s.add(s.halo(160, 300, 50, "#ffd166", 0.4, 0.35), s.halo(452, 312, 52, "#ffd166", 0.4, 0.35), s.halo(300, 178, 58, "#ffe08a", 0.45, 0.35), s.halo(204, 250, 44, "#fff3cf", 0.35, 0.35));
  // notes drifting up to the sky
  s.add(note(360, 58, 0.5, "#ffe08a", { type: "eighth", rot: 10, opacity: 0.85 }), note(84, 176, 0.5, "#ffd166", { type: "beamed", rot: -8, opacity: 0.8 }), note(536, 136, 0.55, "#fff3cf", { type: "eighth", rot: 12, opacity: 0.8 }), note(174, 128, 0.4, "#ffd166", { type: "single", rot: -12, opacity: 0.75 }));

  // woodland audience -----------------------------------------------
  // rabbit (left)
  s.add(
    `<g transform="translate(124 720)">` +
      `<ellipse cx="0" cy="0" rx="42" ry="8" fill="#041418" opacity="0.5"/>` +
      `<ellipse cx="4" cy="-26" rx="23" ry="27" fill="#efe8ff"/>` +
      `<circle cx="-22" cy="-20" r="10" fill="#fff8f0"/>` +
      `<path d="M-10 0 C-12 -16 -2 -26 10 -26 C22 -24 26 -10 24 0 Z" fill="#e2d8f8"/>` +
      `<ellipse cx="-6" cy="-3" rx="15" ry="6" fill="#f6f0ff"/>` +
      `<path d="M10 -66 C6 -92 2 -108 -4 -112 C-2 -92 0 -74 4 -62 Z" fill="#f6f0ff"/>` +
      `<path d="M18 -68 C16 -96 18 -112 24 -116 C26 -96 26 -78 26 -64 Z" fill="#f6f0ff"/>` +
      `<path d="M12 -68 C9 -88 6 -100 2 -104 C4 -88 6 -74 8 -64 Z" fill="#ffb3c8"/>` +
      `<path d="M20 -70 C19 -92 20 -104 23 -108 C25 -92 25 -78 25 -66 Z" fill="#ffb3c8"/>` +
      `<circle cx="18" cy="-54" r="17" fill="#f6f0ff"/>` +
      `<circle cx="26" cy="-56" r="2.8" fill="#2a1c3a"/><circle cx="27" cy="-57" r="0.9" fill="#fff"/>` +
      `<ellipse cx="35" cy="-50" rx="3.6" ry="2.8" fill="#ff8fa3"/>` +
      `<path d="M8 -34 C16 -38 24 -36 30 -30" fill="none" stroke="#c9b8e8" stroke-width="4.4" stroke-linecap="round"/>` +
      `<circle cx="14" cy="-48" r="4.6" fill="#ffb3c8" opacity="0.5"/>` +
      `</g>`,
  );
  // fox (right)
  s.add(
    `<g transform="translate(478 722)">` +
      `<ellipse cx="0" cy="0" rx="44" ry="8" fill="#041418" opacity="0.5"/>` +
      `<path d="M22 -14 C54 -20 76 -46 72 -72 C62 -54 44 -42 20 -38 Z" fill="#f08a4b"/>` +
      `<path d="M62 -60 C70 -54 74 -46 73 -38 C68 -46 62 -52 56 -56 Z" fill="#fff3df"/>` +
      `<path d="M-18 -4 C-28 -36 -18 -68 2 -74 C22 -70 32 -40 26 -4 Z" fill="#ee8240"/>` +
      `<path d="M-16 -8 C-24 -34 -16 -58 -4 -64 C-12 -46 -12 -26 -6 -8 Z" fill="#fff1d6"/>` +
      `<rect x="-20" y="-42" width="11" height="42" rx="5.5" fill="#e0742f"/><rect x="-5" y="-42" width="11" height="42" rx="5.5" fill="#ee8240"/>` +
      `<path d="M-26 -84 C-48 -84 -64 -72 -71 -63 C-74 -58 -68 -55 -62 -57 C-50 -61 -36 -64 -24 -64 Z" fill="#f08a4b"/>` +
      `<path d="M-26 -78 C-46 -78 -60 -68 -65 -62 C-52 -64 -36 -66 -22 -70 Z" fill="#fff1d6"/>` +
      `<circle cx="-69" cy="-62" r="4.2" fill="#1a1424"/>` +
      `<circle cx="-10" cy="-80" r="22" fill="#f08a4b"/>` +
      `<path d="M-24 -94 L-30 -122 L-8 -102 Z" fill="#d9662e"/><path d="M-6 -100 L4 -124 L12 -94 Z" fill="#f08a4b"/>` +
      `<path d="M-24 -98 L-27 -114 L-14 -103 Z" fill="#2a1a30"/><path d="M-4 -102 L2 -116 L8 -99 Z" fill="#ffd9b8"/>` +
      `<circle cx="-26" cy="-84" r="2.8" fill="#2a1a30"/>` +
      `<path d="M-30 -76 Q-24 -72 -18 -78" fill="none" stroke="#2a1a30" stroke-width="2.2" stroke-linecap="round"/>` +
      `<circle cx="-18" cy="-74" r="4.4" fill="#ffb3a0" opacity="0.5"/>` +
      `</g>`,
  );
  // owl on lower-left branch
  s.add(
    `<g transform="translate(140 438)">` +
      `<ellipse cx="0" cy="2" rx="20" ry="25" fill="#d9c8b8"/>` +
      `<ellipse cx="0" cy="8" rx="13" ry="16" fill="#fff1dc"/>` +
      `<path d="M-18 -14 L-22 -28 L-8 -20 Z" fill="#b8a08a"/><path d="M18 -14 L22 -28 L8 -20 Z" fill="#b8a08a"/>` +
      `<circle cx="-7" cy="-6" r="7.5" fill="#fff8ec"/><circle cx="7" cy="-6" r="7.5" fill="#fff8ec"/>` +
      `<circle cx="-7" cy="-6" r="3.6" fill="#1c1a36"/><circle cx="7" cy="-6" r="3.6" fill="#1c1a36"/>` +
      `<path d="M0 -2 L-5 4 L5 4 Z" fill="#ffb347"/>` +
      `<path d="M-16 4 C-12 12 -8 20 0 24 C8 20 12 12 16 4" fill="none" stroke="#a8886a" stroke-width="3" opacity="0.7"/>` +
      `<path d="M-9 28 L-9 36 M9 28 L9 36 M-13 36 L-5 36 M5 36 L13 36" stroke="#ffb347" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="-15" cy="-2" r="4.4" fill="#ff9a8a" opacity="0.45"/><circle cx="15" cy="-2" r="4.4" fill="#ff9a8a" opacity="0.45"/>` +
      `</g>`,
  );
  // little blue bird on the right branch
  s.add(
    `<g transform="translate(498 448)"><ellipse cx="0" cy="0" rx="14" ry="11" fill="#6fd0d8"/><circle cx="11" cy="-8" r="8" fill="#8fe0e6"/><path d="M18 -9 L28 -6 L18 -3 Z" fill="#ffb703"/><path d="M-10 0 C-22 -4 -26 4 -14 8 Z" fill="#3fa8b8"/><circle cx="13" cy="-10" r="2" fill="#1c1a36"/><path d="M-2 10 L-2 18 M4 10 L4 18" stroke="#ffb703" stroke-width="2.6"/><path d="M-4 2 C2 -2 8 0 10 4" fill="none" stroke="#3fa8b8" stroke-width="2.6" stroke-linecap="round"/></g>`,
  );

  // glowing mushrooms, grass and flowers
  s.add(
    grassTuft(64, 754, 34, "#0e3636"), grassTuft(210, 738, 26, "#0e3636"), grassTuft(392, 740, 28, "#0e3636"), grassTuft(552, 760, 36, "#0e3636"),
    wildflower(58, 764, 42, 11, "#ffe08a", "#e8933a", "#164a44", 7, -4),
    wildflower(560, 770, 46, 12, "#ff9fb8", "#ffe08a", "#164a44", 7, 4),
  );
  // glowing mushrooms
  for (const [mx, my, ms] of [[180, 752, 1], [420, 750, 0.9], [452, 764, 0.7]] as const) {
    s.add(s.halo(mx, my - 10 * ms, 42, "#7fe6d0", 0.35, 0.4));
    s.add(`<g transform="translate(${mx} ${my}) scale(${ms})"><rect x="-5" y="-20" width="10" height="22" rx="5" fill="#f0e6d2"/><path d="M-22 -18 C-22 -38 22 -38 22 -18 Z" fill="#63d8c8"/><circle cx="-10" cy="-26" r="3.4" fill="#e6fff8"/><circle cx="6" cy="-30" r="3.8" fill="#e6fff8"/><circle cx="13" cy="-22" r="2.6" fill="#e6fff8"/></g>`);
  }
  // sparkles and fireflies
  s.add(scatter(1719, 22, [30, 420, 570, 740], ["#ffe08a", "#fff3cf", "#a8f0e0"], 1.4, 3.4, 0.35, 0.9));
  s.add(s.halo(232, 646, 20, "#ffe08a", 0.5, 0.4), s.halo(376, 612, 18, "#ffe08a", 0.5, 0.4), s.halo(86, 666, 20, "#a8f0e0", 0.45, 0.4));
  s.add(sparkle(262, 432, 8, "#fff6dc", 0.9), sparkle(438, 356, 7, "#ffe9a8", 0.9), sparkle(396, 212, 8, "#fff", 0.9), sparkle(118, 232, 6, "#ffe9a8", 0.85), sparkle(352, 74, 6, "#fff", 0.8));
  s.vignette(0.42, "#030c1a");
}

/* ================================================================== */
/* 18 — Message in a Bottle                                            */
/* ================================================================== */

export function card18(s: Scene): void {
  const sky = s.lin([
    [0, "#050c28"],
    [0.3, "#0b2048"],
    [0.6, "#123a66"],
    [0.85, "#1f5680"],
    [1, "#2f6f92"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(1818, 84, [0, 0, 600, 440], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#9fe6ff"], { rMax: 2.1, sparkle: 0.17, sparkleR: 7 }));
  s.add(ellipse(170, 250, 220, 56, "#3a6cff", 'opacity="0.17" filter="' + s.blur(26) + '" transform="rotate(-18 170 250)"'));
  s.add(ellipse(380, 160, 180, 44, "#3fd0d8", 'opacity="0.12" filter="' + s.blur(22) + '" transform="rotate(12 380 160)"'));
  // crescent moon
  s.add(s.halo(470, 96, 130, "#ffe6a0", 0.42, 0.4));
  s.add(crescent(470, 96, 46, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));
  // shooting star
  const ss = s.linAt([[0, "#fff3cf", 0], [1, "#fff3cf", 0.9]], 238, 60, 170, 104);
  s.add(`<path d="M238 60 L170 104" stroke="${ss}" stroke-width="2.4" stroke-linecap="round"/>`, sparkle(167, 106, 6, "#fff6dc", 0.9));
  s.add(cloud(130, 432, 220, "#3f6a9e", 0.5), cloud(510, 420, 204, "#4a6a9e", 0.45), cloud(320, 442, 160, "#5a7ab0", 0.3));

  // sea
  const sea = s.lin([[0, "#1a4f80"], [0.3, "#0f3764"], [0.7, "#0a2348"], [1, "#061630"]]);
  s.add(`<rect x="0" y="436" width="600" height="220" fill="${sea}"/>`);
  s.add(waveBand(452, 4, 140, "#2a6496", 0.4, 820, { opacity: 0.55 }));
  s.add(waveBand(478, 5, 160, "#1c4a7c", 1.6, 820, { opacity: 0.6 }));
  s.add(waveBand(512, 6, 180, "#153a6a", 0.2, 820, { opacity: 0.7 }));
  s.add(waveBand(556, 6, 200, "#0e2c56", 2.2, 820, { opacity: 0.8 }));
  // moon reflection on the sea
  const refl = s.lin([[0, "#ffe6a0", 0.7], [1, "#ffd166", 0.05]]);
  for (const [x, y, rx, ry, o] of [
    [462, 452, 44, 3, 0.7],
    [468, 468, 30, 3.4, 0.6],
    [458, 488, 52, 4, 0.55],
    [466, 512, 28, 3.4, 0.5],
    [460, 544, 40, 4.4, 0.4],
    [452, 584, 24, 3.6, 0.3],
  ] as const) {
    s.add(ellipse(x, y, rx, ry, refl, `opacity="${o}"`));
  }
  s.add(scatter(1819, 22, [30, 460, 570, 580], ["#ffe9a8", "#9fe6ff", "#fff"], 1, 2.4, 0.25, 0.8));

  // shoreline + wet sand + dry sand
  s.add(`<path d="M0 604 C130 592 240 612 360 588 C470 566 540 562 600 550 L600 800 L0 800 Z" fill="${s.lin([[0, "#3c3e7c"], [0.45, "#262860"], [1, "#15163e"]])}"/>`);
  s.add(strokePath("M-6 604 C130 592 240 612 360 588 C470 566 540 562 606 550", "#c8f0f6", 8, 'opacity="0.6"'));
  s.add(strokePath("M0 616 C130 604 240 624 360 600 C470 578 540 574 606 562", "#9fd8ea", 3.4, 'opacity="0.4"'));
  s.add(`<path d="M0 690 C120 664 280 690 420 672 C500 660 560 668 600 664 L600 800 L0 800 Z" fill="${s.lin([[0, "#4c4886"], [0.5, "#2c2a60"], [1, "#181840"]])}"/>`);
  s.add(strokePath("M20 702 C120 682 260 704 400 688 C490 676 560 684 592 680", "#8a86d0", 3, 'opacity="0.35"'));
  s.add(scatter(1820, 26, [10, 680, 590, 790], ["#bfe6ff", "#ffe9a8", "#ffd1f0"], 1, 2.6, 0.2, 0.75));

  // footprints leading away
  for (const [fx, fy, fr, o] of [
    [74, 772, -22, 0.5],
    [108, 756, -26, 0.42],
    [64, 740, -18, 0.34],
    [92, 722, -28, 0.28],
  ] as const) {
    s.add(ellipse(fx, fy, 11, 5.5, "#141434", `opacity="${o}" transform="rotate(${fr} ${fx} ${fy})"`));
  }

  // warm glow spilling from the bottle + light pool on sand
  s.add(s.halo(300, 644, 260, "#ffc75a", 0.42, 0.4));
  s.add(ellipse(296, 690, 180, 34, s.radAt([[0, "#ffcf6b", 0.5], [1, "#ffcf6b", 0]], 296, 690, 180)));

  // BOTTLE
  const bottleG = `<g transform="translate(296 642) rotate(-24)">`;
  // glass silhouette
  const glassD = "M-168 -50 C-178 -50 -184 -40 -184 -28 L-184 28 C-184 40 -178 50 -168 50 L34 50 C62 50 82 26 100 22 L150 20 L150 -20 L100 -22 C82 -26 62 -50 34 -50 Z";
  s.add(`${bottleG}<path d="${glassD}" fill="#8fe6f2" opacity="0.2"/>`);
  // inner night sky clipped
  const innerClip = s.clipRaw('<rect x="-162" y="-44" width="198" height="88" rx="40"/><path d="M10 -44 L60 -44 C80 -44 92 -20 106 -18 L154 -16 L154 16 L106 18 C92 20 80 44 60 44 L10 44 Z"/>');
  s.add(`<g clip-path="${innerClip}">`);
  s.add(`<rect x="-170" y="-52" width="330" height="104" fill="${s.lin([[0, "#0c1840"], [0.55, "#1e2e6e"], [1, "#3a4a96"]])}"/>`);
  s.add(starfield(1821, 26, [-160, -46, 80, 10], ["#fff7d6", "#ffe9a8", "#bcd4ff"], { rMax: 1.6, sparkle: 0.25, sparkleR: 4 }));
  s.add(s.halo(44, -14, 34, "#ffe6a0", 0.5, 0.4));
  s.add(crescent(46, -18, 11, "#fff3c4", -25));
  // tiny city glow
  s.add(s.halo(-42, 6, 110, "#ffb85a", 0.55, 0.42));
  // city base water
  s.add(waveBand(27, 2.4, 28, "#16305e", 0.5, 60, { opacity: 0.95 }));
  s.add(waveBand(33, 2, 24, "#0e2248", 1.8, 60, { opacity: 0.95 }));
  // skyline
  const towers: Array<[number, number, number, string, string, "spire" | "dome" | "gable" | "step" | "flat"]> = [
    [-128, 13, 36, "#ffd0a0", "#e88a5a", "gable"],
    [-114, 15, 54, "#ffc08a", "#c96a4a", "spire"],
    [-96, 18, 74, "#ffe2b8", "#d98a4a", "dome"],
    [-76, 15, 46, "#ffb87a", "#b85a4a", "step"],
    [-58, 21, 64, "#ffd9a8", "#c96a4a", "gable"],
    [-36, 30, 86, "#ffe9c8", "#e08a4a", "dome"],
    [-8, 17, 58, "#ffc890", "#b85a4a", "spire"],
    [10, 15, 42, "#ffe0b0", "#c96a4a", "gable"],
    [24, 11, 30, "#ffb87a", "#b85a4a", "flat"],
  ];
  for (const [tx, tw, th, col, roof, kind] of towers) {
    const ty = 28 - th;
    s.add(`<rect x="${tx - tw / 2}" y="${ty}" width="${tw}" height="${th}" fill="${col}"/>`);
    if (kind === "gable") s.add(`<path d="M${tx - tw / 2 - 2} ${ty} L${tx} ${ty - tw * 0.7} L${tx + tw / 2 + 2} ${ty} Z" fill="${roof}"/>`);
    else if (kind === "spire") s.add(`<path d="M${tx - tw / 2} ${ty} L${tx} ${ty - 22} L${tx + tw / 2} ${ty} Z" fill="${roof}"/>`);
    else if (kind === "dome") s.add(`<path d="M${tx - tw / 2} ${ty} C${tx - tw / 2} ${ty - tw * 0.9} ${tx + tw / 2} ${ty - tw * 0.9} ${tx + tw / 2} ${ty} Z" fill="${roof}"/>`);
    else if (kind === "step") s.add(`<rect x="${tx - tw / 2 - 3}" y="${ty - 5}" width="${tw + 6}" height="6" fill="${roof}"/><rect x="${tx - tw / 4}" y="${ty - 12}" width="${tw / 2}" height="8" fill="${roof}"/>`);
    else s.add(`<rect x="${tx - tw / 2 - 2}" y="${ty - 4}" width="${tw + 4}" height="5" fill="${roof}"/>`);
    // windows
    const rows = Math.max(1, Math.floor(th / 17));
    for (let r = 0; r < rows; r++) {
      const wy = ty + 8 + r * 15;
      if (wy > 24) continue;
      s.add(`<rect x="${tx - tw * 0.24}" y="${wy}" width="${Math.max(2.6, tw * 0.18)}" height="5" rx="1" fill="#fff6d6" opacity="0.95"/><rect x="${tx + tw * 0.06}" y="${wy}" width="${Math.max(2.6, tw * 0.18)}" height="5" rx="1" fill="#fff6d6" opacity="0.85"/>`);
    }
  }
  s.add(star5(-36, 28 - 86 - 22, 6, "#fff3cf", 0.95, -90), star5(-114, 28 - 54 - 30, 4, "#ffe9a8", 0.9, -90));
  // city reflections
  s.add(`<g opacity="0.45">` + [[-36, 40, 16], [-96, 38, 10], [-58, 39, 9], [-8, 38, 8]].map(([x, y, rx]) => ellipse(x, y, rx, 2.2, "#ffd166")).join("") + `</g>`);
  // warm haze inside glass
  s.add(`<rect x="-170" y="-52" width="330" height="104" fill="${s.linAt([[0, "#ffcf6b", 0], [0.5, "#ffcf6b", 0.16], [1, "#ffcf6b", 0]], -180, 0, 160, 0)}"/>`);
  s.add(`</g>`);
  // glass highlights & outline
  s.add(
    strokePath("M-158 -38 L22 -38", "#ffffff", 7, 'opacity="0.55"'),
    strokePath("M-166 -22 L-160 -22", "#ffffff", 6, 'opacity="0.6"'),
    strokePath("M60 -34 C78 -30 88 -14 98 -10", "#ffffff", 5, 'opacity="0.45"'),
    strokePath("M-160 40 L26 40", "#bff4fa", 4, 'opacity="0.35"'),
    `<path d="${glassD}" fill="none" stroke="#d6f8ff" stroke-width="4" opacity="0.7"/>`,
  );
  // neck lip, cork and twine
  s.add(
    `<rect x="144" y="-26" width="16" height="52" rx="7" fill="#bff0f8" opacity="0.6" stroke="#e6fbff" stroke-width="3"/>`,
    `<rect x="160" y="-18" width="30" height="36" rx="9" fill="${s.lin([[0, "#e8bc7a"], [1, "#b8824a"]])}"/>`,
    `<path d="M166 -8 L186 -8 M166 4 L186 4" stroke="#966636" stroke-width="2.4" opacity="0.6"/>`,
    `<path d="M112 -24 C118 -8 118 8 112 24 M124 -23 C130 -8 130 8 124 23 M136 -22 C142 -8 142 8 136 22" fill="none" stroke="#d9b07a" stroke-width="4" opacity="0.9"/>`,
  );
  // hanging scroll tag
  s.add(
    strokePath("M128 24 C130 40 138 46 140 56", "#d9b07a", 3),
    `<g transform="translate(142 70) rotate(10)"><rect x="-10" y="-16" width="20" height="34" rx="7" fill="#fff3dc"/><path d="M-10 -8 L10 -8 M-10 6 L10 6" stroke="#e0b05a" stroke-width="3"/><path d="M0 -16 L0 18" stroke="#f2705b" stroke-width="4" opacity="0.85"/><circle cx="0" cy="0" r="5" fill="#f2705b"/></g>`,
  );
  // crusted sand specks on the glass
  s.add(dot(-120, 46, 2.4, "#8f8ad8", 0.7), dot(-70, 48, 2, "#8f8ad8", 0.6), dot(-20, 47, 2.6, "#8f8ad8", 0.65), dot(-146, 50, 3, "#8f8ad8", 0.7));
  s.add(`</g>`);
  // glowing motes rising from the bottle
  s.add(dust(1822, 34, [300, 640], [330, 430], 80, ["#ffe6a0", "#ffd166", "#fff6dc", "#9fe6ff"], { rMax: 3, sparkle: 0.28 }));
  s.add(sparkle(246, 560, 8, "#fff3cf", 0.95), sparkle(390, 530, 7, "#ffe9a8", 0.9), sparkle(190, 600, 6, "#fff", 0.85), sparkle(430, 620, 6, "#ffe9a8", 0.85), sparkle(326, 470, 7, "#fff3cf", 0.85));

  // shells & starfish on the night beach
  s.add(
    s.halo(110, 736, 38, "#ffcf6b", 0.2, 0.4),
    star5(110, 738, 24, "#ff8f7a", 0.95, -80, 0.5) + star5(110, 738, 10, "#ffb3a0", 0.85, -80, 0.5),
    `<g transform="translate(512 756) rotate(-14)"><path d="M0 8 C-26 8 -32 -10 -22 -20 C-8 -26 8 -26 22 -20 C32 -10 26 8 0 8 Z" fill="#c9b8f0"/><path d="M0 6 L-16 -16 M0 6 L-6 -20 M0 6 L6 -20 M0 6 L16 -16" stroke="#8f7ad0" stroke-width="2.4" stroke-linecap="round"/></g>`,
    `<g transform="translate(548 690) rotate(16)"><path d="M0 7 C-18 7 -24 -8 -16 -16 C-6 -22 6 -22 16 -16 C24 -8 18 7 0 7 Z" fill="#ffd6e0"/><path d="M0 5 L-11 -12 M0 5 L0 -16 M0 5 L11 -12" stroke="#d98ab0" stroke-width="2.2" stroke-linecap="round"/></g>`,
    `<g transform="translate(464 736) rotate(10)"><path d="M-18 6 C-24 -6 -8 -18 0 -8 C8 -18 24 -6 18 6 C5 8 -5 8 -18 6 Z" fill="#8fe0d8"/><path d="M-9 -4 L0 -8 L9 -4" fill="none" stroke="#4fb6b0" stroke-width="2.4"/></g>`,
    `<ellipse cx="224" cy="756" rx="14" ry="9" fill="#ffe6d0" transform="rotate(-20 224 756)"/><ellipse cx="224" cy="756" rx="8" ry="4" fill="#f2b89a" transform="rotate(-20 224 756)"/>`,
  );
  s.add(grassTuft(40, 796, 30, "#1c2a5a"), grassTuft(580, 786, 28, "#1c2a5a"));
  s.vignette(0.42, "#03081c");
}

/* ================================================================== */
/* 19 — Kite Dragon                                                    */
/* ================================================================== */

function tiledRoof(x: number, y: number, w: number, roof: string, roofHi: string, wall: string, wallH: number): string {
  const h = w * 0.62;
  let g = `<g>`;
  // wall
  g += `<rect x="${f(x - w * 0.62)}" y="${f(y + h * 0.06)}" width="${f(w * 1.24)}" height="${wallH}" fill="${wall}"/>`;
  g += `<rect x="${f(x - w * 0.62)}" y="${f(y + h * 0.06)}" width="${f(w * 1.24)}" height="5" fill="#000" opacity="0.12"/>`;
  // beams & lit windows
  const ww = w * 0.22, wh = Math.min(22, wallH * 0.42);
  for (const dx of [-0.36, 0.36]) {
    g += `<rect x="${f(x + w * dx - ww / 2)}" y="${f(y + h * 0.06 + wallH * 0.28)}" width="${f(ww)}" height="${f(wh)}" rx="3" fill="#ffdf8a"/>`;
    g += `<path d="M${f(x + w * dx)} ${f(y + h * 0.06 + wallH * 0.28)} L${f(x + w * dx)} ${f(y + h * 0.06 + wallH * 0.28 + wh)} M${f(x + w * dx - ww / 2)} ${f(y + h * 0.06 + wallH * 0.28 + wh / 2)} L${f(x + w * dx + ww / 2)} ${f(y + h * 0.06 + wallH * 0.28 + wh / 2)}" stroke="${roof}" stroke-width="2" opacity="0.7"/>`;
  }
  // curved roof
  const d = `M${f(x - w)} ${f(y + 4)} C${f(x - w * 0.78)} ${f(y - 2)} ${f(x - w * 0.5)} ${f(y - h * 0.3)} ${f(x - w * 0.4)} ${f(y - h)} L${f(x + w * 0.4)} ${f(y - h)} C${f(x + w * 0.5)} ${f(y - h * 0.3)} ${f(x + w * 0.78)} ${f(y - 2)} ${f(x + w)} ${f(y + 4)} C${f(x + w * 0.6)} ${f(y + h * 0.2)} ${f(x - w * 0.6)} ${f(y + h * 0.2)} ${f(x - w)} ${f(y + 4)} Z`;
  g += `<path d="${d}" fill="${roof}"/>`;
  g += `<path d="M${f(x - w * 0.93)} ${f(y + 1)} C${f(x - w * 0.7)} ${f(y - 4)} ${f(x - w * 0.5)} ${f(y - h * 0.34)} ${f(x - w * 0.42)} ${f(y - h * 0.8)}" fill="none" stroke="${roofHi}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`;
  g += `<path d="M${f(x - w * 0.42)} ${f(y - h)} L${f(x + w * 0.42)} ${f(y - h)}" stroke="${roofHi}" stroke-width="${f(Math.max(4, w * 0.06))}" stroke-linecap="round"/>`;
  g += `<path d="M${f(x - w * 0.3)} ${f(y - h * 0.72)} L${f(x + w * 0.3)} ${f(y - h * 0.72)} M${f(x - w * 0.2)} ${f(y - h * 0.42)} L${f(x + w * 0.2)} ${f(y - h * 0.42)}" stroke="${roofHi}" stroke-width="2.6" opacity="0.5"/>`;
  // upturned eave tips
  g += `<path d="M${f(x - w)} ${f(y + 4)} q-10 -2 -14 -12 q10 6 16 6 Z" fill="${roof}"/><path d="M${f(x + w)} ${f(y + 4)} q10 -2 14 -12 q-10 6 -16 6 Z" fill="${roof}"/>`;
  g += `</g>`;
  return g;
}

export function card19(s: Scene): void {
  const sky = s.lin([
    [0, "#2478c0"],
    [0.3, "#58aadc"],
    [0.6, "#9fd8ea"],
    [0.85, "#ffe6c0"],
    [1, "#ffe0b0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun
  s.add(s.halo(512, 96, 160, "#fff3c0", 0.65, 0.3));
  s.add(`<circle cx="512" cy="96" r="46" fill="#fff6d0" filter="${s.glow(10, 2)}"/>`);
  // clouds
  s.add(
    cloud(118, 150, 200, "#ffffff", 0.95),
    cloud(112, 134, 120, "#fff8ec", 0.5),
    cloud(380, 260, 170, "#ffffff", 0.85),
    cloud(80, 392, 150, "#fff8ee", 0.8),
    cloud(546, 452, 170, "#fff8ee", 0.85),
    cloud(330, 70, 130, "#ffffff", 0.7),
  );
  // wind swirls
  s.add(
    strokePath("M30 300 C74 276 122 284 134 306 C142 322 122 334 110 322 C102 312 112 300 124 304", "#ffffff", 4, 'opacity="0.6"'),
    strokePath("M480 150 C520 130 560 138 570 158 C576 172 560 182 550 172", "#ffffff", 3.6, 'opacity="0.55"'),
    strokePath("M420 480 C456 462 492 468 504 486 C512 500 496 510 486 500", "#ffffff", 3.4, 'opacity="0.5"'),
    strokePath("M170 470 C200 456 228 460 240 474", "#ffffff", 3.2, 'opacity="0.5"'),
  );
  s.add(gull(250, 340, 0.75, "#ffffff", 0.85, 3), gull(296, 318, 0.5, "#ffffff", 0.8, 3), gull(548, 330, 0.6, "#ffffff", 0.8, 3));

  // distant hills
  s.add(ridge([[0, 654], [90, 620], [190, 644], [300, 612], [420, 640], [520, 610], [600, 636]], "#8fc4c4", 820, { opacity: 0.8 }));
  s.add(ridge([[0, 678], [120, 650], [250, 672], [390, 648], [520, 670], [600, 656]], "#6aa8a0", 820, { opacity: 0.9 }));

  // far roofs
  s.add(tiledRoof(60, 690, 40, "#c98a9a", "#e8b0b8", "#ffe6d0", 36), tiledRoof(160, 678, 36, "#7aa8b8", "#a8d0d8", "#fff0dc", 34), tiledRoof(250, 688, 40, "#d9a07a", "#f0c898", "#ffe6d0", 36), tiledRoof(370, 676, 38, "#b88aa8", "#d8b0c8", "#fff0dc", 34), tiledRoof(470, 686, 42, "#8ab0a0", "#b8d8c8", "#ffe6d0", 36), tiledRoof(560, 676, 36, "#d98a8a", "#f0b0a8", "#fff0dc", 34));
  // reddish trees between roofs
  s.add(roundTree(120, 706, 20, 15, "#6a4a5a", "#e07a6a", "#ffb09a"), roundTree(308, 706, 18, 14, "#6a4a5a", "#5aa89a", "#8fd0c0"), roundTree(430, 704, 22, 16, "#6a4a5a", "#f2a06a", "#ffd0a0"));
  // mid roofs
  s.add(tiledRoof(78, 734, 74, "#d9534a", "#ff8a6a", "#fff0dc", 62), tiledRoof(222, 724, 62, "#2a7a8a", "#4aa8b8", "#fff0dc", 58), tiledRoof(420, 730, 78, "#6a4a9a", "#9a7ac8", "#fff0dc", 64), tiledRoof(548, 742, 70, "#d9624a", "#ff9a7a", "#fff0dc", 60));

  // KITE DRAGON ------------------------------------------------------
  // string from boy to the dragon (drawn before the dragon)
  s.add(strokePath("M314 600 C336 540 356 468 344 402", "#fff8e8", 2.8, 'opacity="0.9"'));
  // tail ribbons
  s.add(
    `<path d="M316 420 C296 448 268 456 248 488 C276 476 302 462 324 428 Z" fill="#ff6b6b"/>`,
    `<path d="M312 424 C286 464 260 488 228 510 C262 500 296 472 320 434 Z" fill="#ffd166"/>`,
    `<path d="M320 424 C312 460 296 488 276 518 C298 494 318 464 330 428 Z" fill="#2ec4b6"/>`,
  );
  const segs: Array<[number, number, number, string, string, string, number]> = [
    // x, y, r, main, dark, accent, finAngle
    [288, 228, 24, "#ff7b6b", "#d94a52", "#ffd166", -70],
    [338, 198, 25, "#ffd166", "#e0a03a", "#2ec4b6", -100],
    [394, 184, 26, "#2ec4b6", "#1f8f9a", "#ffd166", -95],
    [448, 204, 26, "#ff7b6b", "#d94a52", "#ffe9c8", -60],
    [486, 246, 25, "#ffd166", "#e0a03a", "#2ec4b6", -20],
    [498, 298, 24, "#9b6be0", "#6f44b8", "#ffd166", 24],
    [476, 342, 22, "#2ec4b6", "#1f8f9a", "#ff7b6b", 62],
    [430, 366, 20, "#ff7b6b", "#d94a52", "#ffe9c8", 92],
    [384, 362, 18, "#ffd166", "#e0a03a", "#2ec4b6", 118],
    [344, 384, 16, "#2ec4b6", "#1f8f9a", "#ff7b6b", 140],
    [318, 416, 14, "#ff7b6b", "#d94a52", "#ffd166", 160],
  ];
  s.add(`<g filter="${s.glow(5, 1)}">`);
  // connecting cord
  s.add(strokePath(smoothPath(segs.map((g) => [g[0], g[1]] as Pt), 0.5), "#ffe9c8", 4, 'opacity="0.8"'));
  for (const [sx, sy, r, main, dark, accent, finAng] of segs) {
    // spine fin
    s.add(`<g transform="translate(${sx} ${sy}) rotate(${finAng})"><path d="M-9 ${-r * 0.7} Q-4 ${-r * 1.7} 6 ${-r * 1.95} Q2 ${-r * 1.25} 9 ${-r * 0.6} Z" fill="${accent}"/></g>`);
    const g = s.radAt([[0, main], [0.7, main], [1, dark]], sx - r * 0.35, sy - r * 0.4, r * 1.6);
    s.add(`<circle cx="${sx}" cy="${sy}" r="${r}" fill="${g}"/>`);
    s.add(`<circle cx="${sx}" cy="${sy}" r="${f(r * 0.66)}" fill="none" stroke="${accent}" stroke-width="3" opacity="0.9"/>`);
    s.add(star5(sx, sy, r * 0.36, accent, 0.95, -90));
    s.add(`<circle cx="${sx - r * 0.3}" cy="${sy - r * 0.34}" r="${f(r * 0.2)}" fill="#fff" opacity="0.35"/>`);
    // trailing little tassel
    s.add(`<circle cx="${sx + r * 0.92}" cy="${sy + r * 0.5}" r="4" fill="${accent}"/>`);
  }
  // DRAGON HEAD (facing left toward the children)
  s.add(
    `<g transform="translate(214 214) rotate(-8)">` +
      // mane flames behind head
      `<path d="M18 -36 C46 -60 78 -52 90 -24 C68 -28 54 -18 50 -2 C70 2 82 18 80 38 C60 28 44 24 30 28 C24 8 18 -10 18 -36 Z" fill="#2ec4b6"/>` +
      `<path d="M30 -26 C48 -42 66 -40 76 -24 C60 -24 50 -16 46 -4 C60 0 68 10 68 22 C54 16 42 14 32 16 Z" fill="#63d8d0" opacity="0.8"/>` +
      // horns
      `<path d="M8 -30 C14 -58 32 -74 58 -78 C44 -62 38 -44 40 -26 Z" fill="${s.lin([[0, "#fff6e0"], [1, "#ffd166"]])}"/>` +
      `<path d="M24 -26 C34 -48 52 -58 72 -58 C58 -46 52 -34 52 -22 Z" fill="#ffe6b0"/>` +
      // lower jaw + mouth interior
      `<path d="M-84 16 C-64 30 -32 34 -6 24 C-14 46 -46 54 -74 42 C-88 36 -92 24 -84 16 Z" fill="#ffd166"/>` +
      `<path d="M-82 10 C-58 12 -28 12 -2 8 C-12 30 -50 36 -78 22 Z" fill="#5a1630"/>` +
      `<path d="M-62 20 C-46 16 -28 20 -18 26 C-34 30 -52 30 -62 20 Z" fill="#ff7b9a"/>` +
      // upper skull
      `<path d="M-84 -2 C-84 -12 -72 -24 -52 -28 C-32 -44 0 -46 22 -34 C40 -24 44 -2 34 12 L6 10 C-16 12 -46 12 -70 8 C-80 8 -86 4 -84 -2 Z" fill="${s.lin([[0, "#ff9a8a"], [0.6, "#ff6b6b"], [1, "#d94a52"]])}"/>` +
      `<ellipse cx="-78" cy="-8" rx="12" ry="9" fill="#ffb09a"/>` +
      `<path d="M-86 -8 Q-80 -14 -74 -9" fill="none" stroke="#b83a4a" stroke-width="2.4" stroke-linecap="round"/>` +
      // teeth
      `<path d="M-72 8 L-66 20 L-60 8 Z M-54 9 L-48 21 L-42 9 Z M-36 10 L-30 20 L-24 10 Z" fill="#fff8ec"/>` +
      // cheek & eye
      `<circle cx="-30" cy="-12" r="14" fill="#fff8ec"/>` +
      `<circle cx="-34" cy="-11" r="8" fill="#1c1a3a"/><circle cx="-37" cy="-14" r="2.8" fill="#fff"/>` +
      `<path d="M-46 -28 Q-30 -36 -14 -26" fill="none" stroke="#b83a4a" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="-48" cy="2" r="8" fill="#ff9a9a" opacity="0.5"/>` +
      // whiskers
      strokePath("M-88 -2 C-112 -10 -128 -24 -120 -38", "#2ec4b6", 5) +
      strokePath("M-86 10 C-110 18 -122 32 -114 46", "#ffd166", 4.4) +
      // little bow under chin
      `<path d="M-14 34 l-12 8 l2 -12 Z M-14 34 l10 10 l-6 -14 Z" fill="#ff7b6b"/>` +
      `</g>`,
  );
  s.add(`</g>`);
  // sparkles near dragon
  s.add(sparkle(280, 180, 8, "#fff6dc", 0.95), sparkle(500, 190, 7, "#ffe9a8", 0.9), sparkle(540, 350, 6, "#fff", 0.85), sparkle(250, 400, 6, "#ffe9a8", 0.85), sparkle(424, 290, 6, "#fff6dc", 0.85), dot(346, 150, 3, "#fff", 0.8), dot(456, 140, 3.4, "#fff", 0.75));

  // FOREGROUND HILL + KIDS
  s.add(`<path d="M0 800 L0 776 C90 760 170 730 260 712 C320 702 380 710 440 728 C500 746 560 764 600 772 L600 800 Z" fill="${s.lin([[0, "#5eaa6c"], [1, "#2c6c50"]])}"/>`);
  s.add(strokePath("M6 776 C96 760 174 732 260 714 C320 704 380 712 438 730 C498 748 556 766 598 774", "#9fe0a0", 4, 'opacity="0.6"'));
  // grass & wildflowers on hill
  s.add(grassTuft(64, 760, 30, "#2a6a4c"), grassTuft(160, 740, 26, "#2a6a4c"), grassTuft(420, 744, 28, "#2a6a4c"), grassTuft(520, 770, 32, "#2a6a4c"));
  s.add(wildflower(96, 768, 36, 11, "#fff3cf", "#ffd166", "#2a6a4c", 6, -4), wildflower(500, 778, 40, 12, "#ffd166", "#e8783a", "#2a6a4c", 7, 4), wildflower(556, 786, 34, 10, "#ff9fb8", "#ffd166", "#2a6a4c", 6, -3));

  // girl pointing
  const girl = `<g transform="translate(230 716)">` +
    `<ellipse cx="0" cy="0" rx="40" ry="8" fill="#1c4a3a" opacity="0.5"/>` +
    `<circle cx="-26" cy="-100" r="13" fill="#2a2148"/><circle cx="26" cy="-102" r="13" fill="#2a2148"/>` +
    `<circle cx="-30" cy="-96" r="4.4" fill="#ff8f7a"/><circle cx="30" cy="-98" r="4.4" fill="#ff8f7a"/>` +
    // legs
    `<rect x="-14" y="-34" width="13" height="30" rx="6" fill="#ffd3b0"/><rect x="4" y="-34" width="13" height="30" rx="6" fill="#ffd3b0"/>` +
    `<ellipse cx="-8" cy="-2" rx="14" ry="7" fill="#2f8a9a"/><ellipse cx="12" cy="-2" rx="14" ry="7" fill="#2f8a9a"/>` +
    // dress
    `<path d="M-22 -84 C-6 -92 12 -90 22 -80 L32 -32 C12 -24 -14 -24 -34 -32 Z" fill="${s.lin([[0, "#ff9a8a"], [1, "#e2555a"]])}"/>` +
    `<path d="M-30 -42 C-12 -36 10 -36 28 -42" fill="none" stroke="#fff3d6" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>` +
    `<path d="M-18 -82 Q0 -74 18 -82 L18 -74 Q0 -66 -18 -74 Z" fill="#fff3d6"/>` +
    // arm pointing up
    `<path d="M18 -76 Q38 -94 50 -116" fill="none" stroke="#ffd3b0" stroke-width="11" stroke-linecap="round"/>` +
    `<circle cx="52" cy="-120" r="7.5" fill="#ffd3b0"/>` +
    `<path d="M-20 -76 Q-34 -62 -38 -46" fill="none" stroke="#ffd3b0" stroke-width="11" stroke-linecap="round"/>` +
    // head
    `<circle cx="0" cy="-112" r="22" fill="#ffd9c0"/>` +
    `<path d="M-22 -110 C-24 -130 -6 -138 12 -132 C26 -128 28 -114 22 -106 C12 -118 -8 -120 -24 -110 Z" fill="#2a2148"/>` +
    `<circle cx="-4" cy="-115" r="2.8" fill="#2a1c3a"/><circle cx="10" cy="-117" r="2.8" fill="#2a1c3a"/>` +
    `<path d="M0 -105 Q6 -98 12 -105" fill="none" stroke="#a84a48" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="-10" cy="-106" r="4.4" fill="#ff8f8a" opacity="0.55"/><circle cx="16" cy="-108" r="4.2" fill="#ff8f8a" opacity="0.5"/>` +
    `</g>`;
  s.add(girl);

  // boy with the kite spool
  const boy = `<g transform="translate(312 706)">` +
    `<ellipse cx="0" cy="0" rx="42" ry="8" fill="#1c4a3a" opacity="0.5"/>` +
    `<rect x="-16" y="-32" width="14" height="28" rx="6" fill="#ffd3b0"/><rect x="6" y="-32" width="14" height="28" rx="6" fill="#ffd3b0"/>` +
    `<ellipse cx="-10" cy="-2" rx="15" ry="7" fill="#e2554a"/><ellipse cx="14" cy="-2" rx="15" ry="7" fill="#e2554a"/>` +
    `<path d="M-20 -66 L22 -66 L26 -28 L-24 -28 Z" fill="#2a7a8a"/>` +
    `<path d="M-22 -94 C-8 -102 12 -100 24 -90 L26 -62 C10 -56 -10 -56 -24 -62 Z" fill="#fff3dc"/>` +
    `<path d="M-24 -88 C-8 -96 12 -94 24 -86" fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>` +
    // arm holding spool high
    `<path d="M22 -84 Q40 -94 52 -108" fill="none" stroke="#fff3dc" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="54" cy="-110" r="7.5" fill="#ffd3b0"/>` +
    `<g transform="translate(60 -112) rotate(24)"><rect x="-6" y="-15" width="12" height="30" rx="4" fill="#d99a55"/><rect x="-8" y="-18" width="16" height="6" rx="3" fill="#a86a3a"/><rect x="-8" y="12" width="16" height="6" rx="3" fill="#a86a3a"/><path d="M-4 -10 L4 -10 M-4 -4 L4 -4 M-4 2 L4 2 M-4 8 L4 8" stroke="#ffd166" stroke-width="2.4"/></g>` +
    `<path d="M-22 -82 Q-36 -68 -40 -52" fill="none" stroke="#fff3dc" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="-41" cy="-49" r="7.5" fill="#ffd3b0"/>` +
    // head + cap
    `<circle cx="0" cy="-118" r="22" fill="#ffd9c0"/>` +
    `<path d="M-22 -122 C-22 -142 -2 -150 16 -142 C28 -136 30 -122 24 -114 C14 -126 -6 -128 -22 -120 Z" fill="#2a2148"/>` +
    `<path d="M-24 -128 C-12 -146 14 -148 28 -130 L34 -126 C14 -138 -8 -138 -26 -122 Z" fill="#2f8a9a"/>` +
    `<path d="M10 -132 C30 -134 46 -128 52 -120 C38 -120 22 -122 10 -126 Z" fill="#1f6f80"/>` +
    `<circle cx="-4" cy="-116" r="2.8" fill="#2a1c3a"/><circle cx="11" cy="-118" r="2.8" fill="#2a1c3a"/>` +
    `<path d="M0 -106 Q7 -99 13 -106" fill="none" stroke="#a84a48" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="-10" cy="-108" r="4.4" fill="#ff8f8a" opacity="0.55"/><circle cx="17" cy="-110" r="4.2" fill="#ff8f8a" opacity="0.5"/>` +
    `</g>`;
  s.add(boy);

  // foreground grass framing corners
  s.add(grassTuft(20, 800, 44, "#1f5a44"), grassTuft(580, 804, 46, "#1f5a44"), grassTuft(130, 796, 30, "#235f48"), grassTuft(470, 798, 32, "#235f48"));
  s.vignette(0.18, "#163a6a");
}

/* ================================================================== */
/* 20 — Sleeping Giant                                                 */
/* ================================================================== */

function sheep(
  x: number,
  y: number,
  sc: number,
  flip = 1,
  graze = false,
  body = "#fff6e6",
  shade = "#d9c9b8",
  face = "#3a3040",
): string {
  const head = graze
    ? `<ellipse cx="34" cy="-24" rx="12" ry="10" fill="${face}"/><ellipse cx="40" cy="-30" rx="6" ry="7" fill="${face}"/><circle cx="37" cy="-22" r="2" fill="#fff"/>`
    : `<ellipse cx="34" cy="-44" rx="12" ry="11" fill="${face}"/><ellipse cx="44" cy="-46" rx="9" ry="8" fill="${face}"/><circle cx="41" cy="-48" r="2" fill="#fff"/><path d="M24 -52 Q16 -58 12 -52" fill="none" stroke="${face}" stroke-width="5" stroke-linecap="round"/>`;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc * flip)} ${f(sc)})">` +
    `<ellipse cx="2" cy="2" rx="36" ry="6" fill="#1c3a34" opacity="0.3"/>` +
    `<path d="M-18 -22 L-18 -2 M-8 -22 L-8 -2 M12 -22 L12 -2 M22 -22 L22 -2" stroke="${face}" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="-16" cy="-34" r="16" fill="${body}"/><circle cx="2" cy="-40" r="20" fill="${body}"/><circle cx="20" cy="-34" r="16" fill="${body}"/><circle cx="2" cy="-27" r="18" fill="${body}"/>` +
    `<path d="M-20 -32 C-10 -48 10 -52 26 -40 C16 -34 2 -32 -12 -32 Z" fill="${shade}" opacity="0.45"/>` +
    head +
    `</g>`
  );
}

export function card20(s: Scene): void {
  const sky = s.lin([
    [0, "#5fa8d8"],
    [0.3, "#8fd0e0"],
    [0.55, "#cfe8dc"],
    [0.78, "#ffe9c0"],
    [1, "#ffe0b0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(120, 380, 220, "#fff0c0", 0.6, 0.3));
  s.add(lightShaft(s, [[120, 380], [330, 60], [480, 80]], "#fff3cf", 0.15, 16));
  s.add(`<circle cx="120" cy="380" r="54" fill="#fff6d8" filter="${s.glow(12, 2)}"/>`);
  s.add(
    cloud(430, 150, 200, "#fffaf0", 0.9),
    cloud(424, 138, 120, "#ffffff", 0.4),
    cloud(140, 180, 150, "#fff8ee", 0.85),
    cloud(540, 300, 150, "#fff6e8", 0.8),
    cloud(280, 100, 120, "#ffffff", 0.7),
    gull(360, 180, 0.8, "#ffffff", 0.9, 3),
    gull(410, 160, 0.55, "#ffffff", 0.85, 3),
    gull(500, 240, 0.6, "#ffffff", 0.8, 3),
  );
  // distant hills
  s.add(ridge([[0, 560], [100, 520], [220, 548], [340, 512], [470, 544], [600, 516]], "#93bfa8", 820, { opacity: 0.85 }));
  s.add(ridge([[0, 600], [120, 570], [250, 592], [400, 562], [520, 586], [600, 568]], "#7aab92", 820, { opacity: 0.9 }));

  // GIANT TORSO = mountain hill
  const giantG = s.linAt([[0, "#8fbf8a"], [0.4, "#5f9472"], [0.75, "#3f7362"], [1, "#254f56"]], 120, 340, 420, 800);
  s.add(`<path d="M20 800 L44 724 C92 650 158 592 212 528 C248 470 292 372 350 356 C412 344 446 410 466 474 C480 520 520 540 560 548 C584 552 600 558 612 566 L612 800 Z" fill="${giantG}"/>`);
  // meadow highlight streaks on the hillside
  s.add(
    ellipse(338, 408, 82, 30, "#b8d898", 'opacity="0.5" transform="rotate(-24 338 408)"'),
    ellipse(262, 512, 76, 28, "#a8cc8c", 'opacity="0.42" transform="rotate(-42 262 512)"'),
    ellipse(430, 560, 96, 32, "#8fc084", 'opacity="0.35" transform="rotate(12 430 560)"'),
    ellipse(544, 610, 60, 24, "#6fa27c", 'opacity="0.5"'),
  );
  // mossy contour curves
  s.add(
    strokePath("M238 560 C286 498 326 436 366 398", "#2a5a52", 4, 'opacity="0.4"'),
    strokePath("M300 640 C356 606 410 592 470 600", "#2a5a52", 4, 'opacity="0.38"'),
    strokePath("M474 486 C494 530 536 554 588 566", "#2a5a52", 4, 'opacity="0.4"'),
    strokePath("M80 704 C140 660 196 620 250 560", "#3f7360", 4, 'opacity="0.45"'),
  );
  // tiny pines on the hump
  s.add(pine(304, 452, 50, "#1f4f48", 1, "#bfe0c8"), pine(338, 406, 42, "#1f4f48", 1, "#bfe0c8"), pine(272, 494, 36, "#265a50", 1, "#a8d0b8"), pine(372, 392, 34, "#265a50"));
  // moss dots & tiny flowers on torso
  s.add(scatter(2010, 30, [220, 420, 560, 680], ["#fff3cf", "#ffd166", "#ff9fb8", "#bfe0a0"], 1.6, 3.6, 0.35, 0.85));

  // winding path from the little house
  s.add(strokePath("M408 452 C398 492 414 530 394 566 C376 600 396 644 378 694", "#f6e2b8", 8, 'opacity="0.8"'));
  // tiny house on the shoulder
  s.add(s.halo(410, 418, 56, "#ffd98a", 0.5, 0.4));
  s.add(
    `<g>` +
      `<rect x="424" y="376" width="10" height="22" fill="#b8564a"/>` +
      `<path d="M428 372 C420 360 434 352 428 340 C424 332 434 326 432 318" fill="none" stroke="#fff6e8" stroke-width="5" stroke-linecap="round" opacity="0.6"/>` +
      `<rect x="386" y="402" width="46" height="38" fill="#fff0d8"/>` +
      `<path d="M380 402 L409 374 L438 402 Z" fill="#e8554a"/>` +
      `<path d="M380 402 L409 374 L409 402 Z" fill="#ff7f6a" opacity="0.6"/>` +
      `<rect x="398" y="412" width="13" height="13" rx="2" fill="#ffd166" filter="${s.glow(3, 1)}"/>` +
      `<path d="M404.5 412 L404.5 425 M398 418.5 L411 418.5" stroke="#b8564a" stroke-width="2"/>` +
      `<rect x="416" y="420" width="9" height="20" rx="2" fill="#7a4a3a"/>` +
      `<path d="M372 440 L372 426 M380 440 L380 426 M364 430 L386 430 M364 436 L386 436" stroke="#a8704a" stroke-width="3" stroke-linecap="round"/>` +
      `</g>`,
  );

  // giant's forearm resting in the meadow beside his face, ending in a mossy hand
  s.add(
    strokePath("M30 776 C126 732 236 704 326 696", "#6fa673", 54),
    strokePath("M30 764 C126 720 236 692 326 684", "#a0cc8e", 26, 'opacity="0.6"'),
    strokePath("M40 800 C136 760 238 734 322 724", "#356a5a", 6, 'opacity="0.5"'),
    `<ellipse cx="366" cy="674" rx="19" ry="9.5" fill="#a4d098" transform="rotate(-14 366 674)"/><ellipse cx="380" cy="689" rx="20" ry="9.5" fill="#93c08a"/>` ,
    `<ellipse cx="376" cy="704" rx="18" ry="9" fill="#86b682" transform="rotate(10 376 704)"/><ellipse cx="357" cy="715" rx="15" ry="8.5" fill="#78a97a" transform="rotate(18 357 715)"/>`,
    `<ellipse cx="342" cy="694" rx="38" ry="27" fill="#93c08a"/>`,
    `<path d="M336 674 C352 662 376 664 390 680" fill="none" stroke="#d6ecbc" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M352 688 C364 692 378 692 392 688 M350 704 C362 710 376 712 388 708" fill="none" stroke="#356a5a" stroke-width="3.6" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M322 674 C344 666 364 668 378 676" fill="none" stroke="#c4e0a8" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`,
  );

  // GIANT'S HEAD (sleeping, turned up toward the sky)
  s.add(s.halo(204, 590, 210, "#ffe6b0", 0.25, 0.4));
  // hair / crown foliage behind the head
  s.add(foliageCluster(84, 560, 58, ["#3f7360", "#4a8068", "#2f5a52"], 202, 12));
  s.add(pine(58, 544, 52, "#1f4f48", 1, "#bfe0c8"), pine(104, 524, 38, "#265a50", 1, "#a8d0b8"), wildflower(136, 542, 26, 9, "#fff3cf", "#ffd166", "#3f7360", 6, 4));
  // ear
  s.add(`<ellipse cx="86" cy="616" rx="24" ry="32" fill="#7fae78"/>`, strokePath("M86 600 C98 606 98 626 86 634 C78 624 78 610 86 600", "#3f6b5a", 4.5, 'opacity="0.75"'));
  // head base
  const headG = s.radAt([[0, "#c4e0ac"], [0.45, "#98c48f"], [0.82, "#70a27a"], [1, "#4f8268"]], 136, 556, 150);
  s.add(`<ellipse cx="172" cy="604" rx="102" ry="88" fill="${headG}"/>`);
  // forehead & brow
  s.add(
    strokePath("M168 560 C196 542 230 544 252 560", "#3f6b5a", 8, 'opacity="0.8"'),
    strokePath("M142 584 C126 602 120 624 128 646", "#5f9472", 4.5, 'opacity="0.4"'),
    strokePath("M206 534 C226 528 246 532 262 544", "#d6ecbc", 5, 'opacity="0.5"'),
  );
  // closed eye
  s.add(
    strokePath("M182 590 C196 606 214 606 228 590", "#1f403c", 6),
    strokePath("M190 600 L185 609 M202 604 L202 614 M214 600 L220 608", "#1f403c", 3.6, 'opacity="0.85"'),
    ellipse(218, 624, 18, 11, "#ff9f8a", 'opacity="0.4"'),
  );
  // nose bump
  s.add(
    `<ellipse cx="258" cy="566" rx="33" ry="25" fill="#aed49c" transform="rotate(-14 258 566)"/>`,
    `<path d="M250 574 C264 582 282 580 292 570" fill="none" stroke="#3f6b5a" stroke-width="4.5" stroke-linecap="round" opacity="0.7"/>`,
    `<ellipse cx="274" cy="578" rx="5.5" ry="3.8" fill="#356a5a" opacity="0.75"/>`,
    strokePath("M236 548 C252 540 270 542 282 552", "#e6f6cc", 5, 'opacity="0.55"'),
  );
  // gentle sleeping smile
  s.add(strokePath("M206 640 C220 656 240 652 254 636", "#1f403c", 6), strokePath("M250 646 Q258 648 262 640", "#1f403c", 4.5, 'opacity="0.85"'));
  // beard as moss & wildflowers
  s.add(foliageCluster(140, 694, 58, ["#3f7360", "#2f5a52", "#4a8068"], 203, 13));
  s.add(foliageCluster(216, 692, 48, ["#3f7360", "#2f5a52", "#4a8068"], 204, 10));
  s.add(scatter(2040, 16, [92, 664, 256, 736], ["#fff3cf", "#ff9fb8", "#ffe08a", "#b8e0a0"], 2.4, 4.6, 0.5, 0.9));

  // SHEEP
  s.add(sheep(342, 480, 0.66, -1, false));
  s.add(sheep(336, 606, 0.66, 1, true));
  s.add(sheep(522, 566, 0.68, 1, true));
  s.add(sheep(146, 764, 1.04, 1, true));
  s.add(sheep(408, 766, 1.0, -1, true));

  // foreground meadow strip
  s.add(ridge([[0, 760], [110, 744], [240, 758], [360, 748], [480, 756], [600, 744]], s.lin([[0, "#5aa06a"], [1, "#2f6c52"]]), 820));
  s.add(
    grassTuft(40, 790, 38, "#22584a"), grassTuft(226, 786, 30, "#22584a"), grassTuft(300, 794, 36, "#22584a"), grassTuft(478, 788, 32, "#22584a"), grassTuft(566, 796, 40, "#22584a"),
    wildflower(76, 798, 46, 13, "#ffd166", "#e8933a", "#2f6c52", 8, -5, 8),
    wildflower(260, 800, 42, 12, "#ff9fb8", "#ffe08a", "#2f6c52", 7, 4, -6),
    wildflower(506, 800, 44, 13, "#fff3cf", "#ffd166", "#2f6c52", 8, -4, 6),
    wildflower(592, 800, 38, 11, "#c9b8ff", "#ffe08a", "#2f6c52", 7, 4),
  );
  // little wooden fence bottom-left
  s.add(
    `<g stroke="#8a5a3a" stroke-width="6" stroke-linecap="round"><path d="M18 772 L18 750 M44 776 L44 752 M70 778 L70 756 M10 760 L78 766 M10 768 L78 774"/></g>`,
  );
  // butterflies & sparkles
  s.add(
    `<g transform="translate(292 548) rotate(-14)"><path d="M0 0 C-14 -18 -24 -6 -3 5 Z" fill="#ffe9a8"/><path d="M0 0 C14 -18 24 -6 3 5 Z" fill="#ffd166"/><path d="M0 2 C-10 14 -20 8 -3 3 Z" fill="#fff3cf"/><path d="M0 2 C10 14 20 8 3 3 Z" fill="#f2b84a"/></g>`,
    `<g transform="translate(452 486) rotate(16)"><path d="M0 0 C-12 -16 -20 -6 -3 4 Z" fill="#ffd6e0"/><path d="M0 0 C12 -16 20 -6 3 4 Z" fill="#ff9fb8"/><path d="M0 2 C-8 12 -16 6 -3 3 Z" fill="#ffe9f0"/><path d="M0 2 C8 12 16 6 3 3 Z" fill="#f28ab2"/></g>`,
  );
  s.add(sparkle(332, 340, 8, "#fff6dc", 0.9), sparkle(470, 370, 7, "#fff", 0.85), sparkle(210, 480, 6, "#ffe9a8", 0.85), sparkle(560, 500, 6, "#fff6dc", 0.8));
  s.vignette(0.2, "#1a3a5a");
}

/* ================================================================== */
/* 21 — Umbrella Forest                                                */
/* ================================================================== */

interface UmbCols {
  light: string;
  main: string;
  dark: string;
  tip: string;
}

function umbrellaTree(
  s: Scene,
  cx: number,
  cy: number,
  r: number,
  rot: number,
  cols: UmbCols,
  base: [number, number],
  trunkColor = "#1c3654",
): string {
  const dome =
    "M-100 0 C-98 -82 -46 -112 0 -112 C46 -112 98 -82 100 0 Q83 17 67 4 Q50 19 33 4 Q17 17 0 4 Q-17 19 -33 4 Q-50 19 -67 4 Q-83 17 -100 0 Z";
  const sc = r / 100;
  const clip = s.clipRaw(`<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(rot)}) scale(${f(sc)})"><path d="${dome}"/></g>`);
  const attachY = cy + 8 * sc;
  const sway = (base[0] - cx) * 0.35;
  const trunk = `M${f(base[0])} ${f(base[1])} C${f(base[0] - 10 + sway)} ${f(base[1] - 110)} ${f(cx + 14 - sway)} ${f(attachY + 110)} ${f(cx)} ${f(attachY)}`;
  let out = strokePath(trunk, trunkColor, Math.max(9, r * 0.15 + 2));
  out += strokePath(trunk, "#5a8fb0", Math.max(2.6, r * 0.04), 'opacity="0.45"');
  // tiny leaves sprouting from trunk
  const t = 0.42;
  const lx = (1 - t) * (1 - t) * base[0] + 2 * (1 - t) * t * (base[0] - 10 + sway) + t * t * (cx + 14 - sway);
  const ly = (1 - t) * (1 - t) * base[1] + 2 * (1 - t) * t * (base[1] - 110) + t * t * (attachY + 110);
  out += leaf(lx, ly, r * 0.36, -150, cols.dark, cols.light) + leaf(lx + 6, ly + 20, r * 0.32, -30, cols.main, cols.light);
  out += `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(rot)}) scale(${f(sc)})">`;
  out += `<path d="${dome}" fill="${cols.main}"/>`;
  out += `<g clip-path="${clip}"><path d="M0 -112 L-68 10 L-34 10 Z" fill="${cols.light}" opacity="0.5"/><path d="M0 -112 L34 10 L68 10 Z" fill="${cols.light}" opacity="0.5"/><path d="M0 -112 L-4 8 L4 8 Z" fill="${cols.dark}" opacity="0.35"/><path d="M-100 0 C-96 -56 -66 -94 -28 -106 C-60 -86 -84 -50 -88 -4 Z" fill="${cols.light}" opacity="0.5"/></g>`;
  out += `<path d="M0 -112 L-100 0 M0 -112 L-67 4 M0 -112 L-33 4 M0 -112 L0 4 M0 -112 L33 4 M0 -112 L67 4 M0 -112 L100 0" fill="none" stroke="${cols.dark}" stroke-width="3" opacity="0.55"/>`;
  out += `<rect x="-3.4" y="-130" width="6.8" height="22" rx="3.4" fill="${cols.tip}"/><circle cx="0" cy="-134" r="8" fill="${cols.tip}"/>`;
  for (const dx of [-100, -67, -33, 0, 33, 67, 100]) {
    out += `<path d="M${dx} ${Math.abs(dx) === 100 ? 8 : 12} q-3 9 0 14 q3 -5 0 -14 Z" fill="#d6ecff" opacity="0.8"/>`;
  }
  out += `<circle cx="22" cy="30" r="3" fill="#d6ecff" opacity="0.7"/><circle cx="-44" cy="40" r="2.6" fill="#d6ecff" opacity="0.65"/>`;
  out += `</g>`;
  return out;
}

export function card21(s: Scene): void {
  const sky = s.lin([
    [0, "#101a38"],
    [0.35, "#1f2c58"],
    [0.7, "#364a7c"],
    [1, "#546a9c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // distant misty trees
  s.add(`<g opacity="0.55">`);
  for (const [x, y, r] of [[40, 400, 90], [180, 360, 80], [420, 350, 90], [570, 400, 90]] as const) {
    s.add(foliageCluster(x, y, r, ["#2a3e70", "#33497e", "#253664"], x, 9));
  }
  s.add(`</g>`);
  s.add(cloudBank(520, 14, 240, "#a8bce8", 0.4, 820, 0.13), cloudBank(600, 12, 200, "#c8d8f8", 1.6, 820, 0.14));
  // ground base
  s.add(`<rect x="0" y="640" width="600" height="160" fill="${s.lin([[0, "#1c2c56"], [0.5, "#111c3e"], [1, "#0a1230"]])}"/>`);
  // wet path
  s.add(`<path d="M244 800 L258 700 C268 672 332 672 344 700 L366 800 Z" fill="${s.lin([[0, "#3a4e86"], [1, "#1f2f5e"]])}"/>`);
  s.add(strokePath("M262 736 Q300 726 340 736 M270 766 Q302 758 350 768", "#7f9ce0", 3, 'opacity="0.4"'));

  // far umbrella trees
  s.add(umbrellaTree(s, 108, 442, 62, -5, { light: "#d8b8f8", main: "#8a6cd0", dark: "#5a3fa0", tip: "#c9a8f0" }, [112, 652], "#243a66"));
  s.add(umbrellaTree(s, 510, 432, 68, 6, { light: "#9fe6dc", main: "#2f9aa8", dark: "#1c6a7c", tip: "#8fe6dc" }, [512, 652], "#243a66"));
  s.add(umbrellaTree(s, 200, 524, 44, 2, { light: "#b8d0f8", main: "#5a7ec0", dark: "#3a5a9a", tip: "#9fb8f0" }, [204, 654], "#243a66"));
  // fog between layers
  s.add(`<g filter="${s.blur(8)}">${cloudBank(560, 10, 220, "#a8bce8", 2.4, 640, 0.26)}</g>`);

  // reflections under the mid umbrellas
  s.add(`<g filter="${s.blur(5)}" opacity="0.65">` +
    ellipse(148, 722, 78, 14, "#ffb703", 'opacity="0.4"') + ellipse(322, 720, 80, 14, "#b86cf0", 'opacity="0.4"') +
    ellipse(486, 726, 76, 14, "#ff6b6b", 'opacity="0.36"') + ellipse(244, 730, 56, 10, "#3a9ad8", 'opacity="0.34"') +
    `</g>`);
  s.add(strokePath("M90 706 Q120 700 150 706 M270 700 Q300 694 330 700 M450 706 Q482 700 514 706", "#9fb8f0", 2.6, 'opacity="0.35"'));

  // mid umbrella trees
  s.add(umbrellaTree(s, 150, 312, 98, -6, { light: "#ffe6a0", main: "#ffb703", dark: "#c47a1e", tip: "#ffe08a" }, [138, 702]));
  s.add(umbrellaTree(s, 322, 240, 104, 3, { light: "#e6c8ff", main: "#b46cf0", dark: "#7a3fb8", tip: "#ffd166" }, [316, 664]));
  s.add(umbrellaTree(s, 484, 338, 92, 7, { light: "#ffc8b8", main: "#ff6b6b", dark: "#c9444c", tip: "#ffe08a" }, [496, 694]));
  s.add(umbrellaTree(s, 246, 446, 76, -4, { light: "#a8e6ff", main: "#3a9ad8", dark: "#1f5f9a", tip: "#ffe08a" }, [262, 684], "#1a3050"));

  // splashes on the ground
  s.add(
    strokePath("M104 724 Q112 712 120 724 M120 724 Q126 716 132 720", "#bfe0ff", 2.4, 'opacity="0.5"'),
    strokePath("M398 716 Q406 706 414 716", "#bfe0ff", 2.4, 'opacity="0.45"'),
    strokePath("M206 742 Q212 734 218 742", "#bfe0ff", 2.2, 'opacity="0.4"'),
    strokePath("M536 744 Q544 734 552 744", "#bfe0ff", 2.2, 'opacity="0.45"'),
  );
  // mossy rocks & ferns
  s.add(
    `<ellipse cx="120" cy="764" rx="44" ry="18" fill="#1c3054"/><ellipse cx="116" cy="756" rx="30" ry="10" fill="#2c4a72" opacity="0.7"/>`,
    `<ellipse cx="500" cy="776" rx="52" ry="20" fill="#182a4c"/><ellipse cx="494" cy="766" rx="34" ry="10" fill="#294668" opacity="0.7"/>`,
  );

  // TRAVELER with a little coral umbrella (back view)
  s.add(
    `<g transform="translate(300 742)">` +
      `<ellipse cx="0" cy="0" rx="36" ry="7" fill="#060c20" opacity="0.55"/>` +
      `<rect x="-13" y="-18" width="11" height="20" rx="5" fill="#16264a"/><rect x="2" y="-18" width="11" height="20" rx="5" fill="#16264a"/>` +
      `<path d="M-18 -72 C-14 -84 14 -84 18 -72 L26 -16 C14 -8 -14 -8 -26 -16 Z" fill="${s.lin([[0, "#ffe08a"], [1, "#e8a030"]])}"/>` +
      `<path d="M0 -78 L0 -12" stroke="#c9852a" stroke-width="2.4" opacity="0.6"/>` +
      // backpack
      `<rect x="-14" y="-62" width="28" height="34" rx="9" fill="#2a7a8a"/><rect x="-9" y="-48" width="18" height="14" rx="5" fill="#1f5f6e"/><circle cx="0" cy="-41" r="2.6" fill="#ffd166"/>` +
      // scarf flying
      `<path d="M8 -72 C24 -76 40 -70 52 -58 C38 -62 24 -62 10 -64 Z" fill="#f2705b"/>` +
      // hood
      `<circle cx="0" cy="-84" r="17" fill="#ffe08a"/><circle cx="0" cy="-82" r="12" fill="#3a2440"/><path d="M-12 -90 C-6 -100 8 -100 13 -90" fill="none" stroke="#e8a030" stroke-width="4" stroke-linecap="round"/>` +
      // raised arm holding the mini umbrella
      `<path d="M16 -64 Q26 -70 30 -80" fill="none" stroke="#ffe08a" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="31" cy="-82" r="6.5" fill="#ffd9b8"/>` +
      `</g>`,
  );
  // mini umbrella
  {
    const miniD = "M-36 0 C-35 -25 -16 -38 0 -38 C16 -38 35 -25 36 0 Q30 7 24 1 Q18 8 12 1 Q6 8 0 1 Q-6 8 -12 1 Q-18 8 -24 1 Q-30 7 -36 0 Z";
    s.add(strokePath("M332 640 L324 666", "#f6e6c8", 3.4));
    s.add(`<g transform="translate(334 632) rotate(8)"><path d="${miniD}" fill="#ff7b6b"/><path d="M0 -38 L-22 4 L-6 4 Z" fill="#ffe9d8" opacity="0.85"/><path d="M0 -38 L12 4 L24 2 Z" fill="#ffe9d8" opacity="0.85"/><path d="M0 -38 L-36 0 M0 -38 L-24 1 M0 -38 L-12 1 M0 -38 L0 1 M0 -38 L12 1 M0 -38 L24 1 M0 -38 L36 0" fill="none" stroke="#c9444a" stroke-width="2" opacity="0.55"/><rect x="-2" y="-48" width="4" height="12" rx="2" fill="#ffd166"/></g>`);
  }

  // foreground umbrella trees framing the sides
  s.add(umbrellaTree(s, 26, 476, 90, -8, { light: "#ffc8d8", main: "#ff7fa8", dark: "#c94a7a", tip: "#ffe08a" }, [20, 764], "#182c50"));
  s.add(umbrellaTree(s, 574, 512, 94, 8, { light: "#c9b8ff", main: "#8a6cf0", dark: "#5a3fb8", tip: "#ffd166" }, [584, 772], "#182c50"));

  // foreground ferns, grass & glowing mushrooms
  s.add(
    foliageCluster(40, 792, 56, ["#0c1e3c", "#12284a", "#081630"], 211, 9),
    foliageCluster(566, 794, 58, ["#0c1e3c", "#12284a", "#081630"], 212, 9),
    leaf(8, 800, 120, -62, "#0c203e", "#3a6a9a"), leaf(594, 802, 124, -118, "#0c203e", "#3a6a9a"),
    grassTuft(250, 790, 26, "#12284a"), grassTuft(360, 792, 24, "#12284a"), grassTuft(206, 802, 30, "#12284a"), grassTuft(420, 804, 30, "#12284a"),
  );
  for (const [mx, my, ms, mc] of [[80, 784, 1, "#ff9fb8"], [516, 792, 0.9, "#8fe0f0"]] as const) {
    s.add(s.halo(mx, my - 12 * ms, 44, mc, 0.4, 0.4));
    s.add(`<g transform="translate(${mx} ${my}) scale(${ms})"><rect x="-5" y="-22" width="10" height="24" rx="5" fill="#f0e6d2"/><path d="M-22 -20 C-22 -40 22 -40 22 -20 Z" fill="${mc}"/><circle cx="-9" cy="-28" r="3.4" fill="#fff"/><circle cx="7" cy="-32" r="3.2" fill="#fff"/><circle cx="13" cy="-24" r="2.4" fill="#fff"/></g>`);
  }

  // rain
  {
    const rand = rng(2101);
    let rain = "";
    for (let i = 0; i < 54; i++) {
      const x = 10 + rand() * 590;
      const y = rand() * 760;
      const len = 24 + rand() * 34;
      rain += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - len * 0.24)}" y2="${f(y + len)}" stroke="${rand() < 0.5 ? "#cfe0ff" : "#9fb8f0"}" stroke-width="${f(1.4 + rand() * 1.4)}" stroke-linecap="round" opacity="${f(0.14 + rand() * 0.24)}"/>`;
    }
    s.add(rain);
  }
  // glowing rain sparkles
  s.add(scatter(2102, 18, [20, 420, 580, 760], ["#ffe9a8", "#bfe0ff", "#ffd1f0"], 1.4, 3, 0.35, 0.85));
  s.add(s.halo(150, 620, 24, "#ffe08a", 0.45, 0.4), s.halo(470, 610, 22, "#bfe0ff", 0.45, 0.4), s.halo(290, 656, 18, "#ffd1f0", 0.4, 0.4));
  s.vignette(0.44, "#05091e");
}

export const scenesC: Array<(s: Scene) => void> = [card15, card16, card17, card18, card19, card20, card21];

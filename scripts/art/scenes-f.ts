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
/* 36 — Mechanical Bird                                                */
/* ================================================================== */

export function card36(s: Scene): void {
  const bg = s.lin([
    [0, "#142c46"],
    [0.3, "#234e62"],
    [0.55, "#3f7a74"],
    [0.75, "#8fa878"],
    [0.9, "#f0b46a"],
    [1, "#ffd08a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // low sun
  s.add(s.halo(486, 566, 230, "#ffe6a8", 0.7, 0.32));
  s.add(`<circle cx="486" cy="566" r="54" fill="#fff3cc" filter="${s.glow(12, 2)}"/>`);
  s.add(lightShaft(s, [[486, 566], [140, 60], [30, 90]], "#ffe6b0", 0.14, 16));
  // bokeh circles
  for (const [bx, by, br, bc, bo] of [
    [90, 150, 46, "#ffe0a0", 0.22],
    [170, 250, 28, "#a8e6d0", 0.2],
    [520, 190, 38, "#ffb89a", 0.2],
    [420, 110, 24, "#fff3c4", 0.22],
    [60, 420, 34, "#ffcf8a", 0.16],
    [560, 380, 22, "#a8e6d0", 0.18],
    [340, 210, 18, "#ffe9c8", 0.18],
  ] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="${bc}" opacity="${bo}" filter="${s.blur(5)}"/>`);
  }
  s.add(gull(180, 120, 0.7, "#fff6e6", 0.8, 3), gull(224, 100, 0.5, "#fff6e6", 0.75, 3), gull(420, 250, 0.55, "#fff6e6", 0.75, 3));
  // distant hills
  s.add(ridge([[0, 612], [110, 584], [230, 604], [360, 578], [480, 600], [600, 582]], "#3f6a64", 820, { opacity: 0.85 }));
  // meadow
  s.add(ridge([[0, 708], [120, 678], [260, 696], [400, 668], [520, 688], [600, 672]], s.lin([[0, "#4a8a5e"], [1, "#235a48"]]), 820));
  s.add(ridge([[0, 762], [140, 740], [300, 756], [450, 734], [600, 752]], s.lin([[0, "#357550"], [1, "#184438"]]), 820));
  // background wildflowers
  s.add(
    wildflower(66, 708, 46, 12, "#fff3cf", "#ffd166", "#2a6248", 7, -4),
    wildflower(118, 696, 34, 10, "#ff9fb8", "#ffe08a", "#2a6248", 6, 4),
    wildflower(520, 696, 42, 12, "#ffd166", "#e8933a", "#2a6248", 7, 4),
    wildflower(574, 706, 36, 10, "#c9b8ff", "#ffe08a", "#2a6248", 6, -3),
    wildflower(430, 706, 30, 9, "#fff3cf", "#ffd166", "#2a6248", 6, 3),
  );
  s.add(s.halo(276, 560, 210, "#ffb86b", 0.3, 0.45));

  // ROBOT
  s.add(ellipse(272, 712, 130, 20, "#14382e", 'opacity="0.55"'));
  const metal = s.linAt([[0, "#eef6f8"], [0.45, "#b8d4dc"], [0.8, "#86a8b8"], [1, "#5f8296"]], 200, 420, 340, 680);
  const metalD = s.linAt([[0, "#9fbeca"], [1, "#628596"]], 210, 440, 330, 640);
  const brass = s.linAt([[0, "#ffe9a8"], [0.5, "#e0a64a"], [1, "#a86a2a"]], 0, 0, 0, 1);
  const robot = `<g transform="translate(272 640)">` +
    // feet
    `<ellipse cx="-38" cy="60" rx="34" ry="18" fill="${metalD}"/><ellipse cx="40" cy="60" rx="34" ry="18" fill="${metalD}"/>` +
    // wind-up key on the back (left)
    `<g transform="translate(-82 -78)"><rect x="0" y="-5" width="26" height="10" rx="4" fill="${brass}"/><circle cx="-14" cy="-16" r="15" fill="none" stroke="${brass}" stroke-width="8"/><circle cx="-14" cy="16" r="15" fill="none" stroke="${brass}" stroke-width="8"/></g>` +
    // far arm bent to chest
    `<path d="M-66 -74 C-96 -64 -104 -34 -76 -20 C-60 -12 -40 -30 -30 -48" fill="none" stroke="${metalD}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="-96" cy="-50" r="10" fill="${brass}"/>` +
    // body
    `<rect x="-74" y="-132" width="148" height="138" rx="40" fill="${metal}"/>` +
    `<path d="M-66 -124 C-40 -134 32 -134 62 -126" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M-70 0 L70 0" stroke="#5f8296" stroke-width="3" opacity="0.4"/>` +
    `<circle cx="-60" cy="-116" r="4" fill="${brass}"/><circle cx="60" cy="-116" r="4" fill="${brass}"/><circle cx="-60" cy="-10" r="4" fill="${brass}"/><circle cx="60" cy="-10" r="4" fill="${brass}"/>` +
    // patch
    `<rect x="38" y="-26" width="26" height="20" rx="4" fill="#e2554a" transform="rotate(8 51 -16)"/><path d="M42 -24 L44 -10 M52 -26 L52 -10 M62 -24 L60 -10" stroke="#fff3dc" stroke-width="2.4" opacity="0.7"/>` +
    // chest window with blooming flower
    s.halo(0, -66, 96, "#ffcf6b", 0.5, 0.4).replace("<circle", "<circle") +
    `<circle cx="0" cy="-66" r="44" fill="${brass}"/><circle cx="0" cy="-66" r="35" fill="#12293a"/>` +
    `<circle cx="0" cy="-66" r="33" fill="${s.radAt([[0, "#fff8d8"], [0.5, "#ffd97a"], [1, "#e8933a"]], 0, -62, 40)}"/>` +
    // flower inside
    `<path d="M-2 -36 C-8 -52 6 -58 2 -72" fill="none" stroke="#3f9a5a" stroke-width="5" stroke-linecap="round"/>` +
    leaf(-2, -48, 20, -150, "#3f9a5a", "#8fe0a0") + leaf(0, -56, 18, -30, "#4faa6a", "#8fe0a0") +
    `<g transform="translate(2 -82)">` + [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="0" cy="-14" rx="8.5" ry="12" fill="#ff9fb8" transform="rotate(${a})"/>`).join("") + `<circle r="8" fill="#ffe08a"/><circle r="3.4" fill="#e8933a"/></g>` +
    `<path d="M-26 -86 C-18 -96 -8 -98 0 -97" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
    // glass shine
    `<path d="M-24 -82 C-24 -74 -24 -66 -24 -58" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.45"/>` +
    // chest window bolts
    `<circle cx="0" cy="-108" r="3.6" fill="#8a5a2a"/><circle cx="0" cy="-24" r="3.6" fill="#8a5a2a"/><circle cx="-40" cy="-66" r="3.6" fill="#8a5a2a"/><circle cx="40" cy="-66" r="3.6" fill="#8a5a2a"/>` +
    // moss & tiny flowers on shoulder
    `<path d="M-74 -108 C-86 -96 -78 -78 -70 -86 C-64 -74 -52 -86 -60 -100 Z" fill="#4f9a6a"/>` +
    leaf(-70, -104, 26, -120, "#5fb07a", "#b8f0c8") + leaf(-64, -92, 22, -40, "#3f9a6a", "#a8e6b8") +
    // neck
    `<rect x="-20" y="-152" width="40" height="26" rx="8" fill="${metalD}"/><path d="M-12 -146 L-12 -132 M0 -148 L0 -132 M12 -146 L12 -132" stroke="#4a6a7c" stroke-width="3" opacity="0.7"/>` +
    // head
    `<rect x="-52" y="-236" width="104" height="88" rx="32" fill="${metal}"/>` +
    `<path d="M-42 -228 C-16 -238 20 -238 42 -228" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.55"/>` +
    `<rect x="-38" y="-218" width="76" height="46" rx="20" fill="#12293a"/>` +
    // glowing kind eyes
    `<path d="M-24 -188 C-20 -198 -8 -198 -4 -188" fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/><path d="M6 -188 C10 -198 22 -198 26 -188" fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M-10 -176 C-4 -170 6 -170 12 -176" fill="none" stroke="#ffb347" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="-30" cy="-176" r="6" fill="#ff9f8a" opacity="0.55"/><circle cx="32" cy="-176" r="6" fill="#ff9f8a" opacity="0.55"/>` +
    // ear bolts
    `<circle cx="-56" cy="-192" r="11" fill="${brass}"/><circle cx="56" cy="-192" r="11" fill="${brass}"/><circle cx="-56" cy="-192" r="4" fill="#8a5a2a"/><circle cx="56" cy="-192" r="4" fill="#8a5a2a"/>` +
    // antenna with leaf
    `<path d="M4 -236 C4 -256 10 -268 20 -278" fill="none" stroke="${metalD}" stroke-width="6" stroke-linecap="round"/><circle cx="22" cy="-280" r="9" fill="#ffd166" filter="${s.glow(4, 2)}"/>` +
    leaf(14, -262, 22, -28, "#4faa6a", "#a8e6b8") +
    // raised arm holding the bird
    `<path d="M66 -84 C96 -96 118 -116 128 -144" fill="none" stroke="${metal}" stroke-width="26" stroke-linecap="round"/>` +
    `<path d="M66 -88 C96 -100 118 -120 128 -148" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.45"/>` +
    `<circle cx="98" cy="-106" r="11" fill="${brass}"/><circle cx="98" cy="-106" r="4" fill="#8a5a2a"/>` +
    // hand: open palm & finger
    `<ellipse cx="136" cy="-152" rx="20" ry="17" fill="${metal}"/>` +
    `<rect x="130" y="-188" width="13" height="34" rx="6.5" fill="${metal}"/><circle cx="136.5" cy="-188" r="7" fill="${brass}" opacity="0.8"/>` +
    `<rect x="144" y="-166" width="22" height="12" rx="6" fill="${metalD}" transform="rotate(18 144 -166)"/>` +
    `</g>`;
  s.add(robot);

  // ground touching hand arm: robot's left hand resting by the heart window
  s.add(`<ellipse cx="-26" cy="-124" rx="15" ry="12" fill="${metalD}"/>`);

  // SINGING BIRD perched on the raised finger
  const bx = 392, by = 430;
  s.add(s.halo(bx - 4, by - 30, 100, "#ffcf7b", 0.35, 0.4));
  s.add(
    `<g transform="translate(${bx} ${by})">` +
      // tail
      `<path d="M18 -6 C42 -18 58 -34 70 -54 C54 -44 36 -34 20 -22 Z" fill="#e2554a"/>` +
      `<path d="M16 -2 C40 -8 58 -18 74 -32 C54 -26 34 -18 14 -12 Z" fill="#ffb09a"/>` +
      // body
      `<ellipse cx="0" cy="-6" rx="26" ry="23" fill="${s.radAt([[0, "#ffb37a"], [0.6, "#ff8a4a"], [1, "#e2553a"]], -6, -14, 34)}"/>` +
      `<path d="M-18 4 C-8 16 8 16 16 6 C6 14 -8 14 -18 4 Z" fill="#ffe6c8" opacity="0.85"/>` +
      // wing
      `<path d="M-2 -10 C10 -22 28 -22 34 -8 C24 0 10 2 -2 -10 Z" fill="#d94a3a"/>` +
      `<path d="M4 -10 C14 -16 24 -14 28 -8" fill="none" stroke="#ffb09a" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>` +
      // head
      `<circle cx="-18" cy="-24" r="16" fill="#ff9a5a"/>` +
      `<path d="M-10 -36 C-4 -44 8 -42 10 -34 C2 -36 -4 -34 -8 -30 Z" fill="#e2554a"/>` +
      // open singing beak
      `<path d="M-32 -28 L-50 -34 L-34 -22 Z" fill="#ffd166"/><path d="M-33 -20 L-48 -12 L-31 -16 Z" fill="#ffb347"/>` +
      `<circle cx="-22" cy="-27" r="3.2" fill="#1c1a3a"/><circle cx="-21" cy="-28.4" r="1.1" fill="#fff"/>` +
      `<circle cx="-12" cy="-16" r="5" fill="#ffd6b8" opacity="0.6"/>` +
      // feet gripping
      `<path d="M-6 14 L-6 24 M2 14 L2 24 M-12 24 L8 24" stroke="#ffb703" stroke-width="3.4" stroke-linecap="round"/>` +
      `</g>`,
  );
  // song arcs & notes floating between bird and robot
  s.add(
    `<g fill="none" stroke="#ffe08a" stroke-linecap="round"><path d="M336 384 C320 366 320 344 336 326" stroke-width="4.4" opacity="0.8"/><path d="M320 390 C298 364 298 334 320 308" stroke-width="3.6" opacity="0.55"/><path d="M306 396 C280 368 280 330 306 300" stroke-width="3" opacity="0.35"/></g>`,
    note(300, 330, 0.6, "#ffe08a", { type: "eighth", rot: -12 }),
    note(332, 290, 0.5, "#fff3cf", { type: "beamed", rot: 8 }),
    note(268, 368, 0.45, "#ffd1c8", { type: "single", rot: -8 }),
    note(358, 236, 0.4, "#ffe08a", { type: "single", rot: 12 }),
  );
  // little hearts & sparks between them
  s.add(heart(346, 330, 8, "#ff9fb8", 'opacity="0.9"'), heart(322, 270, 6, "#ffd6c8", 'opacity="0.85"'), sparkle(356, 392, 7, "#fff6dc", 0.95), sparkle(300, 420, 6, "#ffe9a8", 0.9), sparkle(396, 332, 6, "#fff", 0.9), sparkle(436, 300, 7, "#ffe9a8", 0.85));

  // foreground grass & flowers overlapping the robot's base
  s.add(
    grassTuft(250, 716, 34, "#1c4a3c"), grassTuft(310, 718, 38, "#1c4a3c"), grassTuft(196, 722, 30, "#1c4a3c"), grassTuft(360, 720, 30, "#1c4a3c"),
    wildflower(152, 760, 56, 15, "#ff9fb8", "#ffe08a", "#256048", 7, -5, 8),
    wildflower(96, 784, 44, 13, "#ffd166", "#e8933a", "#256048", 8, 4, -6),
    wildflower(436, 770, 50, 14, "#fff3cf", "#ffd166", "#256048", 8, 5, 6),
    wildflower(520, 788, 46, 13, "#c9b8ff", "#ffe08a", "#256048", 7, -4, -8),
    grassTuft(46, 792, 42, "#173e34"), grassTuft(568, 794, 44, "#173e34"), grassTuft(390, 790, 34, "#173e34"),
  );
  // butterflies & dandelion fluff
  s.add(
    `<g transform="translate(158, 512) rotate(-14)"><path d="M0 0 C-14 -18 -24 -6 -3 5 Z" fill="#ffe9a8"/><path d="M0 0 C14 -18 24 -6 3 5 Z" fill="#ffd166"/><path d="M0 2 C-10 14 -20 8 -3 3 Z" fill="#fff3cf"/><path d="M0 2 C10 14 20 8 3 3 Z" fill="#f2b84a"/></g>`,
    `<g transform="translate(506, 456) rotate(16)"><path d="M0 0 C-12 -16 -20 -6 -3 4 Z" fill="#ffd6e0"/><path d="M0 0 C12 -16 20 -6 3 4 Z" fill="#ff9fb8"/><path d="M0 2 C-8 12 -16 6 -3 3 Z" fill="#ffe9f0"/><path d="M0 2 C8 12 16 6 3 3 Z" fill="#f28ab2"/></g>`,
  );
  s.add(sparkle(120, 360, 6, "#fff6dc", 0.85), sparkle(540, 300, 7, "#ffe9a8", 0.85), sparkle(210, 200, 6, "#fff", 0.8), sparkle(452, 420, 6, "#fff6dc", 0.85));
  s.add(scatter(3637, 22, [60, 300, 560, 700], ["#fff3cf", "#ffe08a", "#a8e6d0"], 1.4, 3.4, 0.35, 0.85));
  s.vignette(0.3, "#102438");
}

/* ================================================================== */
/* 37 — Autumn Wizard                                                  */
/* ================================================================== */

function autumnLeaf(x: number, y: number, len: number, ang: number, fill: string, vein = "#ffe0a0"): string {
  return leaf(x, y, len, ang, fill, vein);
}

export function card37(s: Scene): void {
  const sky = s.lin([
    [0, "#281338"],
    [0.25, "#55234a"],
    [0.5, "#a2403e"],
    [0.72, "#e2703a"],
    [0.88, "#ffb84a"],
    [1, "#ffd27a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // setting sun
  s.add(s.halo(262, 560, 250, "#fff0b0", 0.7, 0.32));
  s.add(`<circle cx="262" cy="560" r="64" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffe08a"], [1, "#ffb04a"]], 262, 560, 66)}" filter="${s.glow(12, 2)}"/>`);
  s.add(cloud(110, 180, 200, "#6a3a6a", 0.5), cloud(470, 120, 200, "#7a3c62", 0.45), cloud(420, 300, 200, "#d96a5a", 0.5), cloud(120, 350, 170, "#c95a5a", 0.45), cloud(330, 80, 150, "#5a2f62", 0.4));
  s.add(gull(430, 210, 0.7, "#ffe0c0", 0.8, 3), gull(474, 192, 0.5, "#ffe0c0", 0.75, 3), gull(100, 250, 0.55, "#ffe0c0", 0.7, 3));

  // far hills & fields
  s.add(ridge([[0, 620], [100, 590], [220, 612], [350, 584], [470, 608], [600, 586]], "#7a3a2e", 820, { opacity: 0.85 }));
  s.add(ridge([[0, 660], [120, 636], [260, 656], [400, 630], [520, 650], [600, 638]], "#5f2c28", 820, { opacity: 0.92 }));
  // bare trees on horizon
  for (const [tx, ty, sc] of [[60, 642, 1.0], [524, 632, 0.9], [470, 642, 0.7]] as const) {
    s.add(
      `<g transform="translate(${tx} ${ty}) scale(${sc})" stroke="#3a1a24" stroke-linecap="round" fill="none">` +
        `<path d="M0 0 L0 -64 M0 -34 L-24 -58 M0 -42 L22 -66 M-12 -46 L-18 -70 M11 -54 L26 -50 M-12 -46 L-28 -42" stroke-width="7"/>` +
        `<circle cx="-18" cy="-70" r="12" fill="#ff9f3a" opacity="0.75" stroke="none"/><circle cx="24" cy="-66" r="13" fill="#e8553a" opacity="0.75" stroke="none"/><circle cx="-28" cy="-42" r="9" fill="#ffd166" opacity="0.8" stroke="none"/>` +
        `</g>`,
    );
  }
  // field ground
  s.add(ridge([[0, 720], [130, 692], [300, 710], [450, 690], [600, 706]], s.lin([[0, "#7a3a26"], [0.5, "#5a2a22"], [1, "#341620"]]), 820));
  s.add(`<path d="M0 800 L0 772 C130 748 280 760 420 744 C500 736 560 744 600 738 L600 800 Z" fill="${s.lin([[0, "#4a2220"], [1, "#24101a"]])}"/>`);
  s.add(strokePath("M40 752 Q120 738 200 748 M380 744 Q460 732 540 742", "#8a4a30", 3, 'opacity="0.5"'));

  // SCARECROW WIZARD ------------------------------------------------
  s.add(s.halo(178, 480, 200, "#ffcf6b", 0.28, 0.45));
  // post
  s.add(`<rect x="168" y="620" width="22" height="150" fill="#5a3222"/><path d="M178 620 L178 770" stroke="#8a5232" stroke-width="5" opacity="0.6"/>`);
  // crossbar arms (behind robe)
  s.add(`<rect x="66" y="468" width="234" height="20" rx="8" fill="#5a3222"/>`, `<rect x="66" y="468" width="234" height="6" rx="3" fill="#9a6238" opacity="0.6"/>`);
  // straw sticking from sleeves
  s.add(
    `<g stroke="#ffd166" stroke-width="6" stroke-linecap="round" fill="none"><path d="M72 478 L44 462 M72 478 L40 480 M72 478 L48 498 M292 478 L320 460 M292 478 L326 478 M292 478 L318 498"/></g>`,
    leaf(50, 476, 34, 170, "#d99a3a", "#ffe0a0"), leaf(310, 476, 34, -10, "#e8a84a", "#ffe6b8"),
  );
  // robe / coat
  s.add(
    `<path d="M132 462 C160 444 208 446 230 470 C244 520 252 580 258 636 C222 660 146 660 108 630 C114 574 122 514 132 462 Z" fill="${s.linAt([[0, "#5a3478"], [0.5, "#3f225e"], [1, "#281440"]], 110, 440, 260, 660)}"/>`,
    // plaid shirt at collar
    `<path d="M150 460 L178 520 L206 460 C192 450 164 450 150 460 Z" fill="#e8a84a"/><path d="M160 466 L176 506 M180 468 L178 500 M194 468 L182 506" stroke="#b85a3a" stroke-width="3.4" opacity="0.7"/>`,
    // rope belt
    `<path d="M132 566 C160 578 200 580 244 566 L246 580 C202 594 158 592 128 580 Z" fill="#c9853a"/>`,
    `<path d="M226 578 C238 590 240 602 232 612 M234 580 C246 588 250 598 250 608" fill="none" stroke="#c9853a" stroke-width="6" stroke-linecap="round"/>`,
    // patches & embroidery
    `<rect x="146" y="520" width="30" height="28" rx="5" fill="#2f8a8a" transform="rotate(-8 161 534)"/><path d="M150 522 L152 544 M160 518 L162 546 M170 522 L170 544" stroke="#bff0e8" stroke-width="2.6" opacity="0.7"/>`,
    `<rect x="200" y="598" width="28" height="24" rx="5" fill="#e2554a" transform="rotate(6 214 610)"/><path d="M206 602 L208 620 M216 600 L216 620 M224 602 L224 620" stroke="#ffe0a0" stroke-width="2.4" opacity="0.7"/>`,
    star5(174, 616, 11, "#ffd166", 0.9, -90) + crescent(214, 506, 11, "#ffd166", -25, 0.85) + star5(196, 500, 5, "#ffe9a8", 0.8) + star5(228, 536, 4, "#ffe9a8", 0.75),
    // ragged hem straw
    `<g stroke="#ffd166" stroke-width="5" stroke-linecap="round" fill="none"><path d="M122 636 L114 660 M142 646 L138 670 M164 652 L164 674 M188 652 L192 674 M212 648 L220 670 M236 640 L248 660"/></g>`,
    // fold lines
    `<path d="M158 470 C152 520 146 570 140 640 M196 470 C202 520 208 570 214 640" fill="none" stroke="#241238" stroke-width="3.4" opacity="0.5"/>`,
    `<path d="M132 474 C128 520 120 574 114 626" fill="none" stroke="#b89ad8" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
  );
  // burlap head
  s.add(
    `<circle cx="176" cy="410" r="36" fill="${s.radAt([[0, "#f6dba8"], [0.6, "#e2b878"], [1, "#b8884a"]], 164, 396, 52)}"/>`,
    `<path d="M144 396 C140 384 142 374 148 366 M208 396 C212 384 210 374 204 366" fill="none" stroke="#b8884a" stroke-width="3.4" opacity="0.6"/>`,
    // stitched seam
    `<path d="M152 400 C168 406 186 406 200 400" fill="none" stroke="#8a5a2a" stroke-width="2.6" stroke-dasharray="3 5" opacity="0.7"/>`,
    // button eye + X eye? both friendly: two round buttons
    `<circle cx="162" cy="404" r="9" fill="#2f2244"/><circle cx="162" cy="404" r="4" fill="#ffd166"/><circle cx="160.4" cy="402.4" r="1.4" fill="#fff"/>`,
    `<circle cx="190" cy="404" r="9" fill="#2f2244"/><circle cx="190" cy="404" r="4" fill="#ffd166"/><circle cx="188.4" cy="402.4" r="1.4" fill="#fff"/>`,
    // nose triangle & stitched smile
    `<path d="M176 408 L182 420 L170 420 Z" fill="#e8553a"/>`,
    `<path d="M160 430 Q176 444 194 428" fill="none" stroke="#5a3222" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M166 432 L166 439 M176 436 L176 444 M186 433 L187 440" stroke="#5a3222" stroke-width="2.8" stroke-linecap="round"/>`,
    `<circle cx="150" cy="422" r="7" fill="#ff9f6a" opacity="0.5"/><circle cx="202" cy="422" r="7" fill="#ff9f6a" opacity="0.5"/>`,
    // straw hair
    `<g stroke="#ffd166" stroke-width="6" stroke-linecap="round" fill="none"><path d="M144 420 L126 430 M142 410 L122 412 M208 420 L226 430 M210 410 L230 412"/></g>`,
  );
  // wizard hat
  s.add(
    `<ellipse cx="176" cy="382" rx="80" ry="20" fill="${s.linAt([[0, "#4a2a6e"], [1, "#231238"]], 96, 0, 256, 0)}"/>`,
    `<path d="M118 380 C122 320 164 280 214 264 C244 254 270 268 288 296 C262 290 238 304 224 330 C210 354 204 370 220 382 C186 392 148 392 118 380 Z" fill="${s.linAt([[0, "#6a3f96"], [0.5, "#44246e"], [1, "#2a1648"]], 120, 270, 280, 390)}"/>`,
    `<path d="M132 372 C146 322 180 288 222 274" fill="none" stroke="#b88ae0" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    // hat band
    `<path d="M120 376 C156 388 196 388 224 378 L224 392 C192 400 150 398 120 388 Z" fill="#ffb347"/>`,
    `<rect x="162" y="380" width="26" height="20" rx="5" fill="#ffe08a"/><rect x="168" y="386" width="14" height="9" rx="3" fill="#8a4a2a"/>`,
    // stars & moon on hat
    star5(190, 322, 11, "#ffe08a", 0.95, -90) + star5(154, 350, 7, "#ffe08a", 0.85, -90) + star5(224, 302, 7, "#fff3c4", 0.9, -90) + star5(250, 286, 5, "#ffe08a", 0.85, -90) + crescent(238, 338, 13, "#ffd166", -30, 0.85),
    // tip with dangling star
    `<path d="M284 292 C296 296 306 304 310 314" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>`, star5(312, 322, 8, "#ffe08a", 0.95, -90),
    // patch on hat
    `<rect x="150" y="312" width="24" height="20" rx="4" fill="#e2554a" transform="rotate(-18 162 322)"/><path d="M154 314 L156 328 M163 312 L165 328 M172 314 L172 326" stroke="#ffe0a0" stroke-width="2.2" opacity="0.7"/>`,
  );
  // arms: left sleeve waving toward leaves, right sleeve holding staff
  s.add(
    `<path d="M136 474 C106 478 82 476 62 470 C66 492 90 504 122 500 Z" fill="#4a2a6e"/>`,
    `<path d="M218 474 C236 476 250 480 262 486 C254 504 238 508 220 500 Z" fill="#4a2a6e"/>`,
  );
  // staff with glowing crystal
  s.add(
    s.halo(302, 288, 92, "#ffcf6b", 0.6, 0.35),
    strokePath("M262 496 C270 440 284 376 296 316", "#6a3a22", 11),
    strokePath("M262 496 C270 440 284 376 296 316", "#b8763a", 4, 'opacity="0.7"'),
    `<path d="M296 316 C290 300 294 286 304 280 C312 290 310 306 300 318 Z" fill="#6a3a22"/>`,
    `<circle cx="304" cy="284" r="18" fill="${s.radAt([[0, "#fffdf0"], [0.45, "#ffe066"], [1, "#ff9f2e"]], 300, 278, 24)}" filter="${s.glow(6, 2)}"/>`,
    `<path d="M300 266 C306 256 320 254 330 260 C320 264 312 272 308 280 Z" fill="#ffd166"/>`, leaf(296, 298, 28, 150, "#e8a84a", "#ffe6b8"), leaf(296, 296, 24, 30, "#d98a2a", "#ffe6b8"),
    // hand gripping staff
    `<ellipse cx="260" cy="490" rx="17" ry="14" fill="#e8c890"/><path d="M248 486 q10 6 22 2 M250 494 q10 6 22 2" fill="none" stroke="#b8884a" stroke-width="3"/>`,
  );

  // LEAF DRAGON ------------------------------------------------------
  const dragonPts: Array<[number, number]> = [[340, 240], [386, 196], [446, 164], [506, 170], [552, 214], [560, 272], [524, 322], [466, 342], [416, 362], [386, 400], [372, 446]];
  const spineD = smoothPath(dragonPts, 0.5);
  s.add(s.halo(460, 250, 210, "#ffb347", 0.25, 0.45));
  // wind swirls
  s.add(
    `<g fill="none" stroke="#ffe0a0" stroke-linecap="round" opacity="0.5"><path d="M326 330 C360 366 420 380 470 368" stroke-width="4"/><path d="M400 150 C450 112 520 118 574 152" stroke-width="4"/><path d="M500 380 C548 370 584 340 596 300" stroke-width="3.4"/></g>`,
  );
  // glowing body ribbon
  s.add(strokePath(spineD, s.linAt([[0, "#ffb347", 0.0], [0.25, "#ffb347", 0.55], [0.7, "#e8553a", 0.45], [1, "#e8553a", 0.0]], 340, 240, 380, 446), 40, 'filter="' + s.blur(6) + '"'));
  // scatter leaves along the spine
  {
    const rand = rng(3701);
    const cols = ["#ffd166", "#f4a261", "#e8553a", "#c9283e", "#ff8f3a", "#ffb347", "#9a3a4a", "#ffdf8a"];
    let dragonLeaves = "";
    for (let i = 0; i < dragonPts.length - 1; i++) {
      const [x0, y0] = dragonPts[i];
      const [x1, y1] = dragonPts[i + 1];
      const n = 4;
      for (let k = 0; k < n; k++) {
        const t = (k + 0.3) / n;
        const bx = x0 + (x1 - x0) * t + (rand() - 0.5) * 44;
        const by = y0 + (y1 - y0) * t + (rand() - 0.5) * 44;
        const len = 30 + rand() * 26;
        const ang = rand() * 360;
        const col = cols[Math.floor(rand() * cols.length)];
        dragonLeaves += autumnLeaf(bx, by, len, ang, col, "#ffe6b8");
      }
    }
    // extra big accent leaves along the body
    for (const [bx, by, len, ang, col] of [[372, 226, 48, -40, "#ffd166"], [432, 176, 52, 20, "#f4a261"], [500, 186, 50, -30, "#e8553a"], [542, 246, 46, 50, "#ffd166"], [512, 310, 48, 100, "#c9283e"], [446, 344, 44, 140, "#ffb347"], [398, 384, 40, 70, "#e8553a"], [322, 290, 38, -60, "#ffd166"]] as const) {
      dragonLeaves += autumnLeaf(bx, by, len, ang, col, "#ffe6b8");
    }
    s.add(`<g filter="${s.glow(2.5, 1)}">${dragonLeaves}</g>`);
  }
  // DRAGON HEAD (leaf-built, friendly, facing left toward the wizard)
  s.add(
    `<g transform="translate(352 214) rotate(-14)">` +
      // mane of fronds behind
      `<g filter="${s.glow(4, 1)}">` +
        autumnLeaf(10, -14, 64, -34, "#e8553a") + autumnLeaf(18, 2, 58, 6, "#ffb347") + autumnLeaf(8, 16, 52, 38, "#c9283e") + autumnLeaf(26, -24, 46, -62, "#ffd166") +
      `</g>` +
      // horns
      autumnLeaf(2, -24, 52, -108, "#ffd166", "#fff3dc") + autumnLeaf(16, -26, 44, -84, "#ffb347", "#fff3dc") +
      // upper snout
      `<path d="M-66 -2 C-60 -22 -30 -34 2 -28 C26 -24 38 -6 30 10 L-20 10 C-40 10 -58 6 -66 -2 Z" fill="${s.linAt([[0, "#ff9a4a"], [1, "#e8553a"]], -66, -30, 30, 10)}"/>` +
      `<path d="M-64 -8 C-72 -10 -78 -4 -74 2 C-68 6 -62 2 -62 -2 Z" fill="#ffd166"/>` +
      // open smiling mouth + lower jaw
      `<path d="M-62 8 C-48 14 -28 14 -12 8 C-20 28 -46 32 -64 22 Z" fill="#7a1c2c"/>`,
      `<path d="M-60 22 C-44 36 -18 32 -4 14 C-8 36 -40 46 -64 34 Z" fill="#ffd166"/>`,
      `<path d="M-48 12 L-42 22 L-36 12 Z M-28 12 L-22 21 L-16 11 Z" fill="#fff6e6"/>` +
      `<path d="M-40 28 C-28 24 -18 24 -10 28 C-20 34 -32 34 -40 28 Z" fill="#ff7b8a"/>` +
      // eye
      `<circle cx="-18" cy="-12" r="11" fill="#fff6e6"/><circle cx="-22" cy="-11" r="6.4" fill="#2a1424"/><circle cx="-24" cy="-13.4" r="2.2" fill="#fff"/>` +
      `<path d="M-32 -24 C-24 -30 -14 -28 -8 -20" fill="none" stroke="#9a2a2a" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="-36" cy="0" r="7" fill="#ffd166" opacity="0.65"/>` +
      // whisker leaves
      autumnLeaf(-58, 4, 38, 162, "#ffd166", "#fff3dc") + autumnLeaf(-56, 16, 34, 128, "#ffb347", "#fff3dc") +
      `</g>`,
  );
  // leaf dragon wing of fronds near the top of the arc
  s.add(
    `<g filter="${s.glow(3, 1)}">` +
      autumnLeaf(486, 176, 68, -72, "#ffd166") + autumnLeaf(500, 180, 62, -46, "#ffb347") + autumnLeaf(512, 190, 58, -20, "#e8553a") + autumnLeaf(476, 168, 52, -100, "#c9283e") +
      `</g>`,
  );

  // scattered leaves & magic embers
  {
    const rand = rng(3702);
    const cols = ["#ffd166", "#f4a261", "#e8553a", "#c9283e", "#ff8f3a", "#ffb347"];
    for (let i = 0; i < 22; i++) {
      const x = 30 + rand() * 550;
      const y = 110 + rand() * 600;
      if (x > 100 && x < 290 && y > 380 && y < 680) continue;
      const len = 18 + rand() * 22;
      const ang = rand() * 360;
      s.add(autumnLeaf(x, y, len, ang, cols[Math.floor(rand() * cols.length)], "#ffe6b8"));
    }
  }
  s.add(dust(3703, 30, [302, 290], [380, 470], 56, ["#fff3cf", "#ffe08a", "#ffb347"], { rMax: 2.8, sparkle: 0.35 }));
  s.add(sparkle(318, 246, 8, "#fff6dc", 0.95), sparkle(420, 130, 7, "#ffe9a8", 0.9), sparkle(562, 160, 6, "#fff", 0.85), sparkle(276, 410, 6, "#ffe9a8", 0.85), sparkle(500, 388, 6, "#fff6dc", 0.8));

  // foreground: pumpkins, corn stalks, fence, crows
  const pumpkin = (x: number, y: number, r: number, col: string, hi: string): string =>
    `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="${r * 0.82}" rx="${r * 1.2}" ry="${r * 0.22}" fill="#2a1014" opacity="0.5"/>` +
    `<ellipse cx="${-r * 0.42}" cy="0" rx="${r * 0.62}" ry="${r * 0.8}" fill="${col}"/><ellipse cx="${r * 0.42}" cy="0" rx="${r * 0.62}" ry="${r * 0.8}" fill="${col}"/>` +
    `<ellipse cx="0" cy="0" rx="${r * 0.68}" ry="${r * 0.86}" fill="${hi}"/><ellipse cx="${-r * 0.22}" cy="${-r * 0.24}" rx="${r * 0.16}" ry="${r * 0.34}" fill="#fff" opacity="0.25"/>` +
    `<path d="M0 ${-r * 0.84} C${-r * 0.06} ${-r * 1.12} ${r * 0.1} ${-r * 1.2} ${r * 0.24} ${-r * 1.18} C${r * 0.14} ${-r * 1.06} ${r * 0.14} ${-r * 0.96} ${r * 0.12} ${-r * 0.82} Z" fill="#3f6a3a"/>` +
    `<path d="M${r * 0.1} ${-r * 1.08} C${r * 0.34} ${-r * 1.22} ${r * 0.52} ${-r * 1.08} ${r * 0.5} ${-r * 0.94}" fill="none" stroke="#3f6a3a" stroke-width="${f(r * 0.1)}" stroke-linecap="round"/></g>`;
  s.add(pumpkin(64, 760, 40, "#e8822e", "#ffa23e"), pumpkin(128, 774, 28, "#d96a24", "#f6933a"), pumpkin(536, 768, 36, "#e8742a", "#ff9a3a"));
  // corn stalks right
  s.add(
    `<g stroke="#c9853a" stroke-width="6" stroke-linecap="round" fill="none"><path d="M578 800 C570 730 584 680 574 630"/><path d="M590 800 C590 740 600 700 604 660"/></g>`,
    leaf(578, 760, 46, -150, "#8a9a3a", "#d9d07a") + leaf(580, 740, 44, -30, "#a8a84a", "#e8e08a") + leaf(576, 700, 42, -140, "#8a9a3a", "#d9d07a") + leaf(582, 680, 40, -34, "#b8a84a", "#e8e08a") + leaf(576, 640, 40, 190, "#ffd166", "#fff0c0"),
  );
  // fence left
  s.add(`<g stroke="#6a4030" stroke-width="8" stroke-linecap="round"><path d="M20 776 L20 744 M52 780 L52 748 M84 782 L84 752 M10 760 L96 768 M10 770 L96 778"/></g>`);
  // crows
  s.add(
    `<g transform="translate(536 716)"><ellipse cx="0" cy="0" rx="15" ry="11" fill="#1c1024"/><circle cx="-12" cy="-10" r="9" fill="#1c1024"/><path d="M-20 -11 L-32 -8 L-20 -5 Z" fill="#ffb347"/><path d="M10 -4 C22 -10 30 -4 32 4 C22 2 16 4 10 8 Z" fill="#1c1024"/><circle cx="-14" cy="-12" r="1.8" fill="#ffd166"/><path d="M-4 10 L-4 20 M4 10 L4 20 M-9 20 L9 20" stroke="#ffb347" stroke-width="3" stroke-linecap="round"/></g>`,
    `<g transform="translate(498 704) scale(0.8)"><ellipse cx="0" cy="0" rx="15" ry="11" fill="#221226"/><circle cx="12" cy="-10" r="9" fill="#221226"/><path d="M20 -11 L32 -8 L20 -5 Z" fill="#ffb347"/><circle cx="14" cy="-12" r="1.8" fill="#ffd166"/></g>`,
    birdSil(160, 130, 1.0, "#3a1a2a", 0.8), birdSil(198, 112, 0.7, "#3a1a2a", 0.75), birdSil(128, 108, 0.55, "#3a1a2a", 0.7),
  );
  s.add(grassTuft(30, 792, 34, "#2a141c"), grassTuft(330, 764, 28, "#3a1a20"), grassTuft(420, 782, 32, "#2a141c"));
  s.vignette(0.38, "#180a1c");
}

/* ================================================================== */
/* 38 — Laundry Sea                                                    */
/* ================================================================== */

function sailboat(x: number, y: number, s: number, rot: number, sailA: string, sailB: string, hull: string, accent: string, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s * flip)} ${f(s)})">` +
    // hull
    `<path d="M-40 0 L40 0 L26 18 L-26 18 Z" fill="${hull}"/>` +
    `<path d="M-34 3 L34 3 L30 8 L-32 8 Z" fill="${accent}" opacity="0.9"/>` +
    `<path d="M-40 0 L40 0" stroke="#ffffff" stroke-width="2.6" opacity="0.6"/>` +
    // mast
    `<rect x="-2" y="-66" width="4.5" height="66" rx="2" fill="#8a5a3a"/>` +
    // main sail billowing
    `<path d="M3 -62 C34 -50 38 -16 6 -6 Z" fill="${sailA}"/>` +
    `<path d="M5 -44 C22 -38 26 -22 6 -16 Z" fill="${sailB}" opacity="0.85"/>` +
    `<path d="M3 -62 C34 -50 38 -16 6 -6" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.6"/>` +
    // jib
    `<path d="M-4 -52 C-20 -36 -28 -18 -30 -4 L-6 -8 Z" fill="${sailB}"/>` +
    `<path d="M-4 -40 C-14 -28 -20 -16 -22 -8" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.55"/>` +
    // clothespins on the sail
    `<rect x="14" y="-48" width="6" height="14" rx="2" fill="#e0b07a" transform="rotate(18 14 -48)"/><rect x="-16" y="-34" width="6" height="13" rx="2" fill="#d99a5a" transform="rotate(-24 -16 -34)"/>` +
    `<circle cx="0" cy="-68" r="4" fill="${accent}"/>` +
    `</g>`
  );
}

export function card38(s: Scene): void {
  const sky = s.lin([
    [0, "#2a92da"],
    [0.3, "#62bde8"],
    [0.55, "#a8dff0"],
    [0.78, "#fff0cf"],
    [1, "#ffe2b0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun
  s.add(s.halo(92, 104, 170, "#fff3c0", 0.7, 0.3));
  s.add(`<circle cx="92" cy="104" r="48" fill="#fff6d0" filter="${s.glow(10, 2)}"/>`);
  s.add(lightShaft(s, [[92, 104], [240, 0], [420, 0]], "#fff3cf", 0.14, 16));
  s.add(
    cloud(430, 140, 210, "#ffffff", 0.95),
    cloud(424, 126, 130, "#fffaf2", 0.5),
    cloud(540, 300, 160, "#ffffff", 0.88),
    cloud(180, 250, 160, "#fffaf2", 0.85),
    cloud(330, 70, 130, "#ffffff", 0.75),
  );
  s.add(gull(330, 208, 0.8, "#ffffff", 0.9, 3), gull(376, 188, 0.55, "#ffffff", 0.85, 3), gull(560, 190, 0.6, "#ffffff", 0.8, 3));
  // wind swirls
  s.add(
    strokePath("M60 380 C110 356 160 366 176 388 C184 402 168 414 154 404 C146 396 154 384 166 386", "#ffffff", 4, 'opacity="0.65"'),
    strokePath("M330 420 C390 400 450 410 474 436 C486 452 468 464 452 452", "#ffffff", 4, 'opacity="0.6"'),
    strokePath("M500 500 C540 488 574 494 590 512", "#ffffff", 3.4, 'opacity="0.55"'),
  );

  // SEA
  s.add(`<rect x="0" y="520" width="600" height="280" fill="${s.lin([[0, "#1184b4"], [0.22, "#2aa6c8"], [0.55, "#54c8d2"], [0.8, "#84e0d6"], [1, "#42b4c4"]])}"/>`);
  s.add(`<rect x="0" y="518" width="600" height="5" fill="#fff6dc" opacity="0.7"/>`);
  // sun glitter path on sea
  s.add(`<g filter="${s.blur(1.6)}">` + [[96, 534, 50, 3], [100, 552, 34, 3.4], [90, 574, 58, 4], [98, 600, 30, 3.6], [92, 632, 46, 4.4]].map(([x, y, rx, ry], i) => ellipse(x, y, rx, ry, "#fff6d6", `opacity="${0.75 - i * 0.12}"`)).join("") + `</g>`);
  // distant island & tiny boats
  s.add(`<path d="M492 522 C510 502 552 498 580 516 C562 524 510 526 492 522 Z" fill="#5fa888"/>`, `<g transform="translate(544 516)"><path d="M0 0 C2 -16 6 -28 12 -38" fill="none" stroke="#3a6a4a" stroke-width="3.4" stroke-linecap="round"/><path d="M12 -38 C24 -48 36 -46 40 -36 C30 -38 22 -36 16 -32 Z" fill="#3f9a6a"/><path d="M12 -38 C2 -50 -10 -48 -16 -40 C-8 -40 0 -38 8 -34 Z" fill="#4faa7a"/></g>`);
  s.add(sailboat(214, 512, 0.4, 0, "#fff8ec", "#ffd166", "#e2554a", "#ffd166", -1), sailboat(322, 506, 0.3, -3, "#fff8ec", "#ff9fb8", "#2f8a9a", "#ffd166"));
  // waves
  s.add(
    `<g fill="none" stroke="#e6fbf8" stroke-linecap="round" opacity="0.7"><path d="M20 560 Q60 550 100 560 M160 580 Q210 570 260 580 M330 566 Q380 556 430 566 M480 590 Q530 580 580 590" stroke-width="3.6"/><path d="M60 630 Q120 620 180 630 M250 656 Q310 646 370 656 M420 624 Q480 614 540 624 M120 700 Q190 688 260 700 M360 712 Q430 700 500 712" stroke-width="4.4"/><path d="M20 760 Q100 746 180 760 M280 770 Q360 756 440 770 M500 752 Q550 744 600 752" stroke-width="5"/></g>`,
  );

  // CLOTHESLINE
  s.add(strokePath("M64 320 C210 360 430 346 612 272", "#fff6e6", 4.5), strokePath("M64 320 C210 360 430 346 612 272", "#b8d8e8", 1.6, 'opacity="0.5" transform="translate(0 3)"'));
  // line height helper (quadratic approx): sample manually using similar curve to place items
  const lineY = (x: number): number => {
    // approximate the drawn cubic with a parabola fit through (64,320), (330,352), (612,272)
    const t = (x - 64) / 548;
    return (1 - t) * (1 - t) * 320 + 2 * (1 - t) * t * 366 + t * t * 272;
  };

  // 1) striped shirt
  {
    const x = 132, y = lineY(x) + 4;
    s.add(
      `<g transform="translate(${x} ${y}) rotate(4)">` +
        `<path d="M-34 8 L-52 30 L-36 44 L-24 28 L-22 84 C-8 90 14 90 28 84 L30 28 L42 44 L58 30 L40 8 C26 16 -14 18 -34 8 Z" fill="#fff6e6"/>` +
        `<path d="M-34 10 L-50 30 L-38 40 L-26 26 Z M40 10 L56 30 L42 40 L30 26 Z" fill="#2f9a9a"/>` +
        `<path d="M-24 44 L30 44 M-23 58 L29 58 M-22 72 L28 72" stroke="#2f9a9a" stroke-width="6" opacity="0.85"/>` +
        `<path d="M-12 12 L0 26 L12 12" fill="none" stroke="#2f9a9a" stroke-width="5" stroke-linejoin="round"/>` +
        `<rect x="-18" y="-12" width="7" height="20" rx="2.5" fill="#d99a55"/><rect x="14" y="-11" width="7" height="20" rx="2.5" fill="#d99a55"/>` +
        `</g>`,
    );
  }
  // 2) socks
  {
    const x = 212, y = lineY(x) + 2;
    s.add(
      `<g transform="translate(${x} ${y})">` +
        `<g transform="rotate(-8)"><path d="M-18 0 L-4 0 L-4 44 C-4 56 -14 62 -26 62 L-34 62 C-42 60 -42 48 -34 46 L-20 42 Z" fill="#ff8f7a"/><path d="M-18 4 L-4 4 L-4 16 L-18 16 Z" fill="#fff6e6"/><path d="M-40 50 L-8 46" stroke="#ffe08a" stroke-width="5"/><rect x="-15" y="-12" width="6" height="18" rx="2" fill="#d99a55"/></g>` +
        `<g transform="translate(22 -2) rotate(8)"><path d="M-16 0 L-2 0 L-2 42 C-2 54 -12 60 -24 60 L-30 60 C-38 58 -38 46 -30 44 L-18 40 Z" fill="#ffd166"/><path d="M-16 4 L-2 4 L-2 16 L-16 16 Z" fill="#2f9a9a"/><rect x="-13" y="-12" width="6" height="18" rx="2" fill="#d99a55"/></g>` +
        `</g>`,
    );
  }
  // 3) polka-dot dress billowing like a sail
  {
    const x = 286, y = lineY(x) + 2;
    s.add(
      `<g transform="translate(${x} ${y}) rotate(10)">` +
        `<path d="M-16 8 L-28 32 L-12 36 L-10 24 L-8 48 C14 58 44 56 66 40 C48 34 36 24 28 10 L24 8 L16 20 L4 22 L-4 20 Z" fill="#ff9fb8"/>` +
        `<path d="M-8 48 C14 58 44 56 66 40 C52 48 28 50 6 42 Z" fill="#fff3dc" opacity="0.85"/>` +
        `<circle cx="-2" cy="32" r="4.4" fill="#fff6e6"/><circle cx="14" cy="40" r="4.4" fill="#fff6e6"/><circle cx="32" cy="44" r="4.4" fill="#fff6e6"/><circle cx="48" cy="42" r="3.8" fill="#fff6e6"/><circle cx="20" cy="28" r="3.6" fill="#fff6e6"/>` +
        `<path d="M-4 22 Q8 34 24 24" fill="none" stroke="#ffd166" stroke-width="4.5" stroke-linecap="round"/>` +
        `<rect x="-10" y="-12" width="7" height="20" rx="2.5" fill="#d99a55"/><rect x="6" y="-12" width="7" height="20" rx="2.5" fill="#d99a55"/>` +
        `</g>`,
    );
  }
  // 4) big sheet-sail boat just taking off
  {
    const x = 386, y = lineY(x) + 2;
    s.add(
      `<g transform="rotate(8 ${x} ${y})">` +
        // flowing bedsheet sail
        `<path d="M${x - 4} ${y - 2} C${x + 46} ${y + 4} ${x + 58} ${y + 58} ${x + 8} ${y + 82} C${x - 8} ${y + 56} ${x - 14} ${y + 26} ${x - 4} ${y - 2} Z" fill="#fffaf0"/>` +
        `<path d="M${x + 8} ${y + 20} C${x + 28} ${y + 30} ${x + 34} ${y + 50} ${x + 12} ${y + 64}" fill="none" stroke="#7fd0d8" stroke-width="5" opacity="0.7"/>` +
        `<path d="M${x - 4} ${y - 2} C${x + 46} ${y + 4} ${x + 58} ${y + 58} ${x + 8} ${y + 82}" fill="none" stroke="#cfe8f0" stroke-width="3.4" opacity="0.9"/>` +
        // little hull forming beneath
        `<path d="M${x - 28} ${y + 84} L${x + 48} ${y + 78} L${x + 34} ${y + 102} L${x - 14} ${y + 104} Z" fill="#2f9a9a"/>` +
        `<path d="M${x - 24} ${y + 88} L${x + 44} ${y + 83} L${x + 40} ${y + 90} L${x - 20} ${y + 94} Z" fill="#fff3dc" opacity="0.85"/>` +
        // pins & mast forming
        `<rect x="${x + 2}" y="${y - 14}" width="7" height="22" rx="2.5" fill="#d99a55"/><rect x="${x - 16}" y="${y - 12}" width="7" height="22" rx="2.5" fill="#d99a55"/>` +
        `<rect x="${x + 24}" y="${y + 76}" width="22" height="5" rx="2.5" fill="#e0b07a" transform="rotate(-56 ${x + 24} ${y + 76})"/>` +
        `<path d="M${x + 12} ${y + 84} L${x + 16} ${y + 28}" stroke="#8a5a3a" stroke-width="5" stroke-linecap="round"/>` +
        // sparkles of transformation
        sparkle(x + 54, y + 26, 7, "#fff6dc", 0.95) + sparkle(x - 28, y + 52, 6, "#ffe9a8", 0.9) + sparkle(x + 22, y + 110, 6, "#ffffff", 0.9) +
        `</g>`,
    );
  }
  // 5) & 6) full sailboats sailing on the clothesline
  {
    const x = 474, y = lineY(x) + 26;
    s.add(sailboat(x, y, 1.0, 6, "#fffaf0", "#ffd166", "#ef6f6c", "#ffe08a"));
    s.add(`<rect x="${x - 20}" y="${lineY(x) - 6}" width="7" height="22" rx="2.5" fill="#d99a55" transform="rotate(6 ${x - 20} ${lineY(x) - 6})"/><rect x="${x + 12}" y="${lineY(x) - 12}" width="7" height="22" rx="2.5" fill="#c98a4a" transform="rotate(6 ${x + 12} ${lineY(x) - 12})"/>`);
    const x2 = 552, y2 = lineY(x2) + 20;
    s.add(sailboat(x2, y2, 0.82, -4, "#fff6ea", "#63d0c8", "#2f8a9a", "#ffd166"));
    // dotted trail from clothes to boats
    s.add(strokePath("M312 430 C350 470 400 470 440 420", "#fff6dc", 3.4, 'stroke-dasharray="2 10" opacity="0.85"'), strokePath("M470 420 C506 440 546 420 594 388", "#fff6dc", 3, 'stroke-dasharray="2 10" opacity="0.75"'));
  }

  // POLE (left) and dune with laundry basket
  s.add(
    `<rect x="56" y="304" width="17" height="450" rx="8" fill="${s.linAt([[0, "#d99a55"], [0.5, "#a8643a"], [1, "#6a3e26"]], 56, 0, 73, 0)}"/>`,
    `<rect x="60" y="312" width="4.5" height="430" rx="2" fill="#ffe0a8" opacity="0.55"/>`,
    `<rect x="34" y="296" width="62" height="14" rx="7" fill="#b8763a"/><rect x="58" y="284" width="14" height="16" rx="5" fill="#d99a55"/>`,
  );
  // dune
  s.add(`<path d="M0 800 L0 706 C60 678 150 684 224 724 C262 744 290 774 302 800 Z" fill="${s.lin([[0, "#fff0c8"], [0.5, "#f6d290"], [1, "#dba262"]])}"/>`);
  s.add(strokePath("M0 708 C60 680 150 686 222 726 C258 746 284 772 298 800", "#fffaf0", 8, 'opacity="0.9"'));
  // wicker basket with laundry
  const basket = `<g transform="translate(126 744)">` +
    `<ellipse cx="2" cy="34" rx="70" ry="12" fill="#8a5a2a" opacity="0.4"/>` +
    // clothes peeking out
    `<path d="M-42 -14 C-58 -44 -26 -64 -4 -44 C8 -58 38 -52 36 -24 C58 -34 74 -10 58 4 L-46 4 Z" fill="#fff6ea"/>` +
    `<path d="M-22 -22 C-28 -48 -4 -60 10 -42 Z" fill="#ff9fb8"/>` +
    `<path d="M16 -24 C24 -50 48 -44 46 -20 Z" fill="#63d0c8"/>` +
    `<path d="M-52 4 L-34 -12 L-30 6 Z" fill="#ffd166"/>` +
    // basket body
    `<path d="M-62 0 L62 0 L50 42 C28 52 -28 52 -50 42 Z" fill="${s.linAt([[0, "#e0a85a"], [0.5, "#c48a42"], [1, "#96622e"]], -62, 0, 62, 0)}"/>` +
    `<path d="M-60 8 L60 8 M-56 20 L56 20 M-52 32 L52 32 M-32 0 L-28 46 M-10 0 L-8 50 M12 0 L12 50 M34 0 L30 46" stroke="#8a5a2a" stroke-width="3.4" opacity="0.65" fill="none"/>` +
    `<path d="M-62 0 L62 0" stroke="#ffe0a8" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-68 10 C-84 -14 -56 -28 -44 -6" fill="none" stroke="#b8763a" stroke-width="7" stroke-linecap="round"/>` +
    // a sock hanging out
    `<path d="M44 -8 C64 -14 72 6 84 6 C92 6 94 18 82 20 C66 24 52 12 42 4 Z" fill="#ff8f7a"/>` +
    `</g>`;
  s.add(basket);
  // floating suds & sparkles
  s.add(
    dot(74, 700, 9, "#ffffff", 0.7), dot(92, 680, 6, "#ffffff", 0.65), dot(60, 668, 5, "#ffffff", 0.6), dot(112, 660, 7, "#ffffff", 0.6),
    `<circle cx="84" cy="690" r="9" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.7"/>`,
    // grass on the dune
    grassTuft(36, 744, 32, "#4f9a6a"), grassTuft(210, 780, 28, "#4f9a6a"), wildflower(228, 786, 34, 10, "#ff9fb8", "#ffe08a", "#3f8a5a", 6, 4),
  );
  s.add(sparkle(170, 180, 7, "#fff6dc", 0.9), sparkle(500, 158, 8, "#ffffff", 0.9), sparkle(540, 372, 7, "#fff6dc", 0.9), sparkle(346, 470, 7, "#ffe9a8", 0.9), sparkle(432, 344, 6, "#ffffff", 0.85), sparkle(588, 330, 5, "#fff", 0.85));
  s.add(scatter(3838, 26, [200, 520, 590, 790], ["#fff6dc", "#e6fbf8", "#ffe9a8"], 1.6, 4, 0.5, 0.95));
  s.vignette(0.16, "#164a8a");
}

/* ================================================================== */
/* 39 — Ladder to the Moon                                             */
/* ================================================================== */

function bookStep(x: number, y: number, w: number, rot: number, cA: string, cB: string, cC: string, star = true): string {
  const w2 = w * 0.72;
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  g += `<ellipse cx="0" cy="3" rx="${f(w * 0.46)}" ry="7" fill="#04081e" opacity="0.45"/>`;
  // bottom book
  g += `<rect x="${f(-w / 2)}" y="-22" width="${f(w)}" height="22" rx="6" fill="${cA}"/>`;
  g += `<rect x="${f(-w / 2 + 7)}" y="-17" width="${f(w - 14)}" height="11" rx="3" fill="#fff3d6"/>`;
  g += `<path d="M${f(-w / 2 + 12)} -14 H${f(w / 2 - 14)} M${f(-w / 2 + 12)} -10.5 H${f(w / 2 - 22)}" stroke="#c9a878" stroke-width="1.8" opacity="0.75"/>`;
  g += `<rect x="${f(-w / 2)}" y="-22" width="9" height="22" rx="4" fill="#000" opacity="0.22"/>`;
  g += `<rect x="${f(-w / 2 + 16)}" y="-22" width="4" height="22" fill="#ffd166" opacity="0.75"/><rect x="${f(-w / 2 + 24)}" y="-22" width="2.6" height="22" fill="#ffd166" opacity="0.6"/>`;
  g += `<path d="M${f(w / 2 - 24)} -2 L${f(w / 2 - 24)} 14 L${f(w / 2 - 19)} 9 L${f(w / 2 - 14)} 14 L${f(w / 2 - 14)} -2 Z" fill="${cC}"/>`;
  // top book
  g += `<g transform="translate(${f(w * 0.05)} -22) rotate(${f(-rot * 0.4)})">`;
  g += `<rect x="${f(-w2 / 2)}" y="-15" width="${f(w2)}" height="15" rx="5" fill="${cB}"/>`;
  g += `<rect x="${f(-w2 / 2 + 6)}" y="-11" width="${f(w2 - 12)}" height="7" rx="2" fill="#fff3d6"/>`;
  g += `<rect x="${f(-w2 / 2)}" y="-15" width="8" height="15" rx="3.5" fill="#000" opacity="0.2"/>`;
  g += `<path d="M${f(-w2 / 2 + 14)} -15 v15" stroke="#ffe08a" stroke-width="3" opacity="0.8"/>`;
  if (star) g += star5(w2 / 2 - 16, -22, 6, "#ffe08a", 0.9, -90);
  g += `</g></g>`;
  return g;
}

export function card39(s: Scene): void {
  const sky = s.lin([
    [0, "#060a2e"],
    [0.3, "#111850"],
    [0.6, "#242a74"],
    [0.85, "#3c388c"],
    [1, "#2a2a70"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(3939, 100, [0, 0, 600, 660], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#d8c8ff", "#ffd1dc"], { rMax: 2.1, sparkle: 0.2, sparkleR: 7.5 }));
  s.add(ellipse(420, 180, 240, 50, "#6a5cff", 'opacity="0.18" filter="' + s.blur(24) + '" transform="rotate(-18 420 180)"'));
  s.add(ellipse(120, 520, 200, 46, "#b06ad8", 'opacity="0.14" filter="' + s.blur(24) + '" transform="rotate(16 120 520)"'));
  // shooting star
  const ss = s.linAt([[0, "#fff3cf", 0], [1, "#fff3cf", 0.9]], 470, 56, 410, 100);
  s.add(`<path d="M470 56 L410 100" stroke="${ss}" stroke-width="2.4" stroke-linecap="round"/>`, sparkle(407, 102, 6, "#fff6dc", 0.9));

  // THE MOON (upper left)
  s.add(s.halo(214, 172, 250, "#ffd98a", 0.5, 0.45));
  s.add(`<g transform="translate(214 172)" filter="${s.glow(9, 2)}">`);
  s.add(`<circle r="112" fill="${s.radAt([[0, "#fffbe8"], [0.5, "#ffeaa8"], [0.85, "#f6c664"], [1, "#e8a848"]], -30, -34, 170)}"/>`);
  s.add(`<ellipse cx="-26" cy="-30" rx="24" ry="17" fill="#d99a3a" opacity="0.3" transform="rotate(-20 -26 -30)"/>`, `<ellipse cx="34" cy="26" rx="28" ry="19" fill="#d99a3a" opacity="0.28"/>`, `<ellipse cx="-42" cy="40" rx="15" ry="11" fill="#d99a3a" opacity="0.26"/>`, `<ellipse cx="26" cy="-46" rx="11" ry="8" fill="#d99a3a" opacity="0.24"/>`, `<ellipse cx="8" cy="62" rx="10" ry="7" fill="#d99a3a" opacity="0.22"/>`);
  s.add(`<path d="M-92 -24 C-92 -56 -66 -86 -32 -96" fill="none" stroke="#fffbe8" stroke-width="8" stroke-linecap="round" opacity="0.65"/>`);
  s.add(`</g>`);
  s.add(`<circle cx="214" cy="172" r="112" fill="none" stroke="#fff6d6" stroke-width="3" opacity="0.5"/>`);
  // clouds around the sky
  s.add(cloud(452, 170, 200, "#5a5cb4", 0.4), cloud(80, 330, 190, "#4a4c9e", 0.35), cloud(486, 366, 180, "#6a5cb8", 0.36), cloud(110, 566, 210, "#3f4a9a", 0.32), cloud(392, 610, 150, "#6a6cc0", 0.4));

  // BOOK STAIRCASE
  const steps: Array<[number, number, number]> = [
    [462, 772, 152],
    [386, 750, 144],
    [306, 730, 136],
    [234, 700, 128],
    [190, 650, 120],
    [198, 598, 116],
    [246, 564, 112],
    [314, 550, 108],
    [372, 520, 104],
    [390, 472, 100],
    [356, 430, 98],
    [300, 406, 96],
    [254, 372, 94],
    [232, 324, 92],
    [258, 286, 90],
    [294, 278, 88],
  ];
  const bookCols: Array<[string, string, string]> = [
    ["#e2554a", "#ffd166", "#2f8a9a"],
    ["#2f8a9a", "#ff9fb8", "#ffd166"],
    ["#7a4a9a", "#ffe08a", "#ff8f7a"],
    ["#4a7ac8", "#fff3dc", "#ef6f6c"],
    ["#e8933a", "#2f9a8a", "#ffe08a"],
    ["#2f8a62", "#ffd166", "#ef6f6c"],
    ["#c94a6a", "#7fd0d8", "#ffe08a"],
    ["#d9a04a", "#4a7ac8", "#ff9fb8"],
    ["#5a6ad0", "#ffb09a", "#ffe08a"],
    ["#ef6f6c", "#fff3dc", "#2f9a9a"],
  ];
  // faint glow under each step
  steps.forEach(([x, y], i) => {
    const dx = (steps[Math.min(i + 1, steps.length - 1)][0] - steps[Math.max(i - 1, 0)][0]);
    const dy = (steps[Math.min(i + 1, steps.length - 1)][1] - steps[Math.max(i - 1, 0)][1]);
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang < -90) ang += 180;
    const c = bookCols[i % bookCols.length];
    const w = steps[i][2];
    s.add(s.halo(x, y - 26, w * 0.7, "#ffe08a", 0.22, 0.4));
  });
  // draw from top to bottom so lower steps overlap upper ones neatly
  for (let i = steps.length - 1; i >= 0; i--) {
    const [x, y, w] = steps[i];
    const xn = steps[Math.min(i + 1, steps.length - 1)][0];
    const yn = steps[Math.min(i + 1, steps.length - 1)][1];
    const xp = steps[Math.max(i - 1, 0)][0];
    const yp = steps[Math.max(i - 1, 0)][1];
    let ang = (Math.atan2(yn - yp, xn - xp) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang < -90) ang += 180;
    ang = Math.max(-32, Math.min(32, ang));
    const c = bookCols[i % bookCols.length];
    s.add(bookStep(x, y, w, ang, c[0], c[1], c[2], i % 3 !== 1));
  }
  // cloud wisps weaving through the stairs
  s.add(cloud(336, 482, 120, "#8a8cd8", 0.35), cloud(150, 616, 130, "#6a6cc0", 0.32), cloud(470, 600, 130, "#5a5cb4", 0.32));

  // floating pages
  for (const [px, py, pr, ps, pc] of [
    [340, 640, 22, 0.55, "#fff3d6"],
    [402, 576, -28, 0.5, "#ffe9c8"],
    [288, 480, 34, 0.46, "#fff3d6"],
    [316, 344, -18, 0.42, "#ffe9c8"],
    [196, 460, 16, 0.44, "#fff3d6"],
    [420, 320, 30, 0.4, "#ffd9c0"],
    [160, 258, -22, 0.36, "#fff3d6"],
    [360, 236, 26, 0.4, "#fff3d6"],
    [120, 600, -16, 0.42, "#ffe9c8"],
  ] as const) {
    s.add(`<g transform="translate(${px} ${py}) rotate(${pr}) scale(${ps})"><rect x="-14" y="-18" width="28" height="36" rx="3" fill="${pc}"/><path d="M-8 -8 H8 M-8 0 H8 M-8 8 H4" stroke="#c9a878" stroke-width="2" opacity="0.6"/></g>`);
  }

  // CLIMBING CHILD (standing on step 10, reaching toward the moon)
  s.add(`<g transform="translate(82 64)">`);
  const cx = 302, cy = 368;
  s.add(s.halo(cx - 10, cy - 90, 96, "#ffe08a", 0.32, 0.4));
  // raised arm holding a small glowing star
  s.add(
    `<path d="M282 316 C274 300 266 286 258 274" fill="none" stroke="#ffe08a" stroke-width="13" stroke-linecap="round"/>`,
    `<circle cx="256" cy="270" r="8.5" fill="#ffd9bc"/>`,
  );
  s.add(s.halo(246, 248, 46, "#ffe08a", 0.65, 0.35), star5(246, 248, 16, "#ffd166", 1, -90) + `<circle cx="246" cy="248" r="6" fill="#fff6dc"/>`);
  // boots
  s.add(`<rect x="286" y="358" width="15" height="20" rx="6" fill="#1c2850"/><rect x="278" y="370" width="28" height="12" rx="6" fill="#2a3a6a"/>`, `<rect x="304" y="352" width="15" height="22" rx="6" fill="#22305e"/><rect x="300" y="364" width="28" height="12" rx="6" fill="#2f4074"/>`);
  // other arm out for balance
  s.add(`<path d="M318 314 C334 300 344 288 350 276" fill="none" stroke="#f2a93b" stroke-width="13" stroke-linecap="round"/>`, `<circle cx="352" cy="272" r="8" fill="#ffd9bc"/>`);
  // coat
  s.add(
    `<path d="M282 372 C278 344 284 318 298 308 C314 314 324 340 320 372 C308 378 292 378 282 372 Z" fill="${s.lin([[0, "#ffe08a"], [1, "#e8a030"]])}"/>`,
    `<path d="M280 340 C292 348 310 348 322 340" fill="none" stroke="#fff3cf" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
    // backpack
    `<rect x="290" y="322" width="28" height="34" rx="9" fill="#2a8a9a"/><rect x="296" y="336" width="16" height="14" rx="5" fill="#1f6a7a"/><circle cx="304" cy="342" r="2.8" fill="#ffd166"/>`,
    // scarf
    `<path d="M282 310 C294 320 314 320 322 308 L324 320 C314 330 292 330 280 320 Z" fill="#ef6f6c"/>`,
    `<path d="M318 314 C334 316 346 310 356 300 C346 314 332 322 318 322 Z" fill="#ff9a8a"/>`,
  );
  // head
  s.add(
    `<circle cx="298" cy="286" r="23" fill="#ffd9bc"/>`,
    `<circle cx="314" cy="266" r="10" fill="#4a2a3a"/><circle cx="318" cy="262" r="3.6" fill="#ffd166"/>`,
    `<path d="M276 282 C274 262 294 252 312 258 C324 264 324 278 318 286 C308 274 290 272 278 284 Z" fill="#4a2a3a"/>`,
    `<circle cx="287" cy="286" r="2.8" fill="#1c1c3a"/><circle cx="299" cy="284" r="2.8" fill="#1c1c3a"/>`,
    `<path d="M286 296 Q292 302 300 295" fill="none" stroke="#a84a48" stroke-width="2.6" stroke-linecap="round"/>`,
    `<circle cx="283" cy="295" r="4.4" fill="#ff8f8a" opacity="0.55"/>`,
  );
  s.add(`</g>`);

  // reading nook knoll (bottom left)
  s.add(`<path d="M-10 800 L-10 752 C50 728 130 734 196 764 C226 778 246 792 256 800 Z" fill="${s.lin([[0, "#1c4a5c"], [0.5, "#123450"], [1, "#0a1f38"]])}"/>`);
  s.add(strokePath("M-6 752 C50 730 130 736 194 766 C222 780 242 792 252 800", "#5a9ab0", 4, 'opacity="0.6"'));
  // lantern on the knoll
  s.add(s.halo(70, 708, 70, "#ffcf6b", 0.6, 0.35));
  s.add(
    `<rect x="52" y="740" width="42" height="14" rx="4" fill="#b8763a"/><rect x="56" y="726" width="34" height="14" rx="4" fill="#8a5a3a"/>`,
    `<path d="M52 724 L52 700 C52 684 80 684 80 700 L80 724 Z" fill="#fff3c4" opacity="0.85" filter="${s.glow(3, 2)}"/>`,
    `<path d="M46 724 L86 724 L82 710 L50 710 Z" fill="#ffd166"/><path d="M46 724 L86 724" stroke="#8a5a3a" stroke-width="4"/><path d="M58 692 C58 680 74 680 74 692" fill="none" stroke="#8a5a3a" stroke-width="4"/>`,
    `<ellipse cx="66" cy="714" rx="6" ry="9" fill="#ffb347"/>`,
  );
  // open book & mug
  s.add(
    `<g transform="translate(142 776) rotate(-6)"><path d="M-44 4 C-28 -6 -8 -6 0 0 C8 -6 28 -6 44 4 L40 22 C26 14 8 14 0 20 C-8 14 -26 14 -40 22 Z" fill="#8a2f3a"/><path d="M-40 -2 C-26 -12 -8 -12 0 -4 L0 18 C-8 12 -26 12 -38 20 Z" fill="#fff3d6"/><path d="M40 -2 C26 -12 8 -12 0 -4 L0 18 C8 12 26 12 38 20 Z" fill="#ffe9c8"/><path d="M-30 -1 C-22 -6 -12 -6 -6 -3 M-30 5 C-22 0 -12 0 -6 3 M30 -1 C22 -6 12 -6 6 -3 M30 5 C22 0 12 0 6 3" fill="none" stroke="#b88a55" stroke-width="2" opacity="0.6"/></g>`,
    `<g transform="translate(206 780)"><rect x="-11" y="-14" width="22" height="24" rx="6" fill="#ef6f6c"/><path d="M11 -8 C21 -8 21 4 10 4" fill="none" stroke="#ef6f6c" stroke-width="4"/><ellipse cx="0" cy="-14" rx="10" ry="4" fill="#8a5a3a"/></g>`,
    strokePath("M202 758 C196 748 206 742 200 732 M210 758 C206 750 214 744 210 736", "#fff3dc", 3, 'opacity="0.5"'),
    leaf(28, 780, 40, -58, "#1f5a6a", "#7fb8c8"), leaf(40, 792, 34, -100, "#2a6a7a", "#8fc8d8"),
  );

  // sparkles & dust rising along the staircase
  s.add(dust(3940, 46, [450, 760], [270, 250], 110, ["#fff3cf", "#ffe08a", "#bcd4ff", "#fff"], { rMax: 3.2, sparkle: 0.32 }));
  s.add(sparkle(346, 470, 7, "#fff6dc", 0.9), sparkle(430, 540, 6, "#ffe9a8", 0.85), sparkle(268, 500, 7, "#fff", 0.85), sparkle(366, 348, 6, "#ffe9a8", 0.85), sparkle(190, 300, 6, "#fff6dc", 0.8), sparkle(438, 670, 7, "#ffe9a8", 0.85));
  s.vignette(0.4, "#04061e");
}

/* ================================================================== */
/* 40 — Bear's Campfire                                                */
/* ================================================================== */

export function card40(s: Scene): void {
  const sky = s.lin([
    [0, "#050f26"],
    [0.3, "#091e3c"],
    [0.6, "#10304c"],
    [0.85, "#184450"],
    [1, "#1c4a50"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(4040, 110, [0, 0, 600, 580], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#ffd1dc"], { rMax: 2.2, sparkle: 0.2, sparkleR: 7.5 }));
  s.add(ellipse(270, 220, 290, 46, "#6a6cff", 'opacity="0.2" filter="' + s.blur(24) + '" transform="rotate(-20 270 220)"'));
  s.add(ellipse(420, 300, 180, 30, "#b06ad8", 'opacity="0.14" filter="' + s.blur(20) + '" transform="rotate(-20 420 300)"'));
  s.add(s.halo(500, 88, 86, "#ffe6a0", 0.35, 0.4));
  s.add(crescent(500, 88, 28, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));

  // constellation where the sparks join the stars
  const cstars: Array<[number, number]> = [[432, 112], [474, 148], [420, 166], [486, 196], [450, 220], [510, 242]];
  s.add(`<g fill="none" stroke="#ffe08a" stroke-width="1.8" stroke-linecap="round" opacity="0.5"><path d="M432 112 L474 148 L486 196 L510 242 M474 148 L420 166 L450 220 L486 196 M420 166 L386 150"/></g>`);
  for (const [cx2, cy2] of cstars) s.add(s.halo(cx2, cy2, 18, "#ffe08a", 0.5, 0.35));
  s.add(sparkle(432, 112, 9, "#fff6dc", 1), sparkle(474, 148, 8, "#ffe9a8", 1, 20), sparkle(420, 166, 7, "#fff", 0.95), sparkle(486, 196, 9, "#fff6dc", 0.95, 15), sparkle(450, 220, 6, "#ffe9a8", 0.9), sparkle(510, 242, 7, "#fff", 0.9), star5(386, 150, 6, "#ffe9a8", 0.9));

  // far forest
  s.add(ridge([[0, 590], [90, 566], [200, 584], [320, 560], [440, 582], [560, 564], [600, 576]], "#0c243e", 820));
  {
    const rand = rng(4001);
    let forest = "";
    for (let x = 8; x < 600; x += 22 + rand() * 14) {
      const h = 64 + rand() * 54;
      forest += pine(x, 606 + rand() * 14, h, "#0c2540", 0.95);
    }
    s.add(forest);
  }
  // mid pines framing left & right
  s.add(
    pine(36, 726, 360, "#091e36", 1), pine(92, 714, 286, "#0b2440", 1), pine(140, 700, 210, "#0d2a46", 1),
    pine(566, 730, 372, "#091e36", 1), pine(512, 716, 296, "#0b2440", 1), pine(466, 702, 214, "#0d2a46", 1),
  );
  // clearing ground
  s.add(ridge([[0, 696], [120, 668], [260, 682], [400, 664], [520, 680], [600, 664]], s.lin([[0, "#1c4e48"], [1, "#0c2628"]]), 820));
  s.add(s.halo(300, 648, 260, "#ff9a3a", 0.42, 0.42));
  s.add(`<path d="M0 800 L0 772 C120 752 260 766 400 750 C480 742 550 750 600 742 L600 800 Z" fill="${s.lin([[0, "#18403c"], [1, "#081a1e"]])}"/>`);

  // TENT (left mid)
  s.add(s.halo(96, 624, 86, "#ffcf7b", 0.3, 0.4));
  s.add(
    `<path d="M36 648 L96 566 L156 648 Z" fill="${s.lin([[0, "#2a94a0"], [0.5, "#1f7484"], [1, "#134e5e"]])}"/>`,
    `<path d="M78 648 L96 606 L114 648 Z" fill="${s.lin([[0, "#fff3c4"], [1, "#ffb347"]])}" filter="${s.glow(4, 2)}"/>`,
    `<path d="M36 648 L96 566 L100 572 L44 648 Z" fill="#ffb09a" opacity="0.55"/>`,
    `<path d="M36 648 L36 664 M156 648 L156 664 M28 664 L44 664 M148 664 L164 664" stroke="#c9a878" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M36 648 L16 672 M156 648 L176 672" stroke="#d9c8a8" stroke-width="2.4" opacity="0.7"/>`,
    `<path d="M96 566 L96 550" stroke="#c9a878" stroke-width="4" stroke-linecap="round"/><path d="M96 550 L114 556 L96 562 Z" fill="#ef6f6c"/>`,
  );

  // CAMPFIRE
  // stone ring
  for (const [sx, sy, rx, ry, c] of [
    [246, 676, 18, 10, "#4a5a6a"],
    [268, 686, 18, 10, "#3a4a5a"],
    [298, 690, 20, 10, "#4f6070"],
    [330, 686, 18, 10, "#3a4a5a"],
    [352, 674, 18, 10, "#4a5a6a"],
    [338, 662, 15, 8, "#2f3f50"],
    [262, 662, 15, 8, "#2f3f50"],
  ] as const) {
    s.add(`<ellipse cx="${sx}" cy="${sy}" rx="${rx}" ry="${ry}" fill="${c}"/><ellipse cx="${sx - 3}" cy="${sy - 3}" rx="${rx * 0.6}" ry="${ry * 0.45}" fill="#7f90a0" opacity="0.45"/>`);
  }
  // crossed logs
  s.add(
    `<g stroke-linecap="round"><path d="M262 672 L338 654" stroke="#5a3524" stroke-width="15"/><path d="M264 656 L336 676" stroke="#7a4a2e" stroke-width="14"/><path d="M276 680 L326 666" stroke="#4a2a1c" stroke-width="11"/></g>`,
    `<ellipse cx="262" cy="672" rx="8" ry="8" fill="#c9854a"/><ellipse cx="338" cy="654" rx="8" ry="8" fill="#c9854a"/><ellipse cx="264" cy="656" rx="7" ry="7" fill="#e0a45a"/>`,
  );
  // flames
  s.add(
    `<g filter="${s.glow(10, 2)}">` +
      `<path d="M300 668 C262 642 268 606 286 590 C282 570 300 548 312 532 C312 562 334 570 330 598 C344 582 350 566 346 548 C370 582 374 640 338 668 Z" fill="#e8554a"/>` +
      `<path d="M300 668 C278 648 282 620 296 604 C296 584 308 566 316 550 C316 578 334 588 328 614 C340 602 342 588 340 578 C358 606 358 648 330 668 Z" fill="#ff9f1c"/>` +
      `<path d="M302 668 C288 652 292 632 302 620 C302 602 312 592 318 580 C320 602 332 614 326 636 C334 628 336 620 336 612 C346 630 346 654 328 668 Z" fill="#ffd166"/>` +
      `<path d="M306 668 C300 656 304 644 312 634 C314 624 320 618 322 608 C328 626 336 642 328 658 C326 664 316 670 306 668 Z" fill="#fff3c4"/>` +
      `</g>`,
  );
  s.add(s.halo(304, 640, 180, "#ffb347", 0.55, 0.35));

  // SPARKS RISING TO THE STARS
  const sparkCurve: Array<[number, number]> = [[300, 586], [282, 520], [324, 462], [306, 402], [338, 342], [374, 292], [394, 232], [428, 180], [434, 122]];
  s.add(strokePath(smoothPath(sparkCurve, 0.5), s.linAt([[0, "#ff9f3c", 0.0], [0.25, "#ffb347", 0.4], [0.65, "#ffe08a", 0.45], [1, "#fff6dc", 0.15]], 300, 586, 434, 122), 16, 'filter="' + s.blur(5) + '"'));
  {
    const rand = rng(4002);
    let sparks = "";
    for (let i = 0; i < 8; i++) {
      const [x0, y0] = sparkCurve[i];
      const [x1, y1] = sparkCurve[i + 1];
      for (let k = 0; k < 5; k++) {
        const t = (k + rand()) / 5;
        const px = x0 + (x1 - x0) * t + (rand() - 0.5) * 56;
        const py = y0 + (y1 - y0) * t + (rand() - 0.5) * 26;
        const progress = (i + t) / 8;
        const cols = progress < 0.3 ? ["#ff9f3c", "#ffb347", "#ffd166"] : progress < 0.65 ? ["#ffd166", "#ffe9a8", "#fff3c4"] : ["#fff6dc", "#ffffff", "#cfe2ff"];
        const col = cols[Math.floor(rand() * cols.length)];
        const r = (1 - progress * 0.45) * (2.4 + rand() * 2.6);
        if (rand() < 0.3) {
          sparks += sparkle(px, py, r * 2.2, col, 0.95, rand() * 40);
        } else {
          sparks += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(r)}" fill="${col}" opacity="${f(0.6 + rand() * 0.4)}"/>`;
        }
      }
    }
    s.add(`<g filter="${s.glow(3, 1)}">${sparks}</g>`);
  }
  // stray embers at the fire
  s.add(scatter(4003, 24, [200, 500, 404, 640], ["#ffb347", "#ffe08a", "#fff3c4"], 1.4, 3.4, 0.5, 0.95));

  // BEAR (left, sitting on a log, toasting a marshmallow)
  // log
  s.add(
    `<rect x="86" y="672" width="166" height="30" rx="15" fill="${s.linAt([[0, "#8a5636"], [0.5, "#6b4028"], [1, "#44261c"]], 0, 672, 0, 702)}"/>`,
    `<ellipse cx="90" cy="687" rx="15" ry="15" fill="#c48a56"/><ellipse cx="90" cy="687" rx="8" ry="8" fill="none" stroke="#8a5636" stroke-width="2.6"/>`,
    `<path d="M110 680 C150 676 200 676 240 680" fill="none" stroke="#a86e44" stroke-width="3" opacity="0.5"/>`,
  );
  s.add(
    `<g>` +
      // body
      `<path d="M118 678 C104 614 116 534 154 504 C174 490 214 490 232 508 C266 540 270 616 254 678 Z" fill="${s.linAt([[0, "#b87a4e"], [0.45, "#8f5a38"], [1, "#5f3824"]], 110, 0, 270, 0)}"/>` +
      `<ellipse cx="194" cy="606" rx="46" ry="60" fill="#cf9662" opacity="0.8"/>` +
      // feet
      `<ellipse cx="184" cy="680" rx="28" ry="14" fill="#6b4028"/><ellipse cx="226" cy="682" rx="28" ry="14" fill="#5a3522"/>` +
      `<ellipse cx="184" cy="680" rx="16" ry="8" fill="#c48a56"/><ellipse cx="226" cy="682" rx="16" ry="8" fill="#b87a4e"/>` +
      // ears
      `<circle cx="156" cy="468" r="21" fill="#8a5636"/><circle cx="156" cy="468" r="11" fill="#d9a06a"/>` +
      `<circle cx="240" cy="466" r="21" fill="#8a5636"/><circle cx="240" cy="466" r="11" fill="#d9a06a"/>` +
      // head
      `<circle cx="200" cy="506" r="54" fill="${s.radAt([[0, "#b87a4e"], [0.6, "#8f5a38"], [1, "#6b4028"]], 182, 486, 80)}"/>` +
      // muzzle
      `<ellipse cx="222" cy="524" rx="31" ry="24" fill="#f0cfa8"/>` +
      `<ellipse cx="234" cy="514" rx="13" ry="9.5" fill="#2a1c24"/><ellipse cx="230" cy="511" rx="4" ry="2.4" fill="#fff" opacity="0.45"/>` +
      `<path d="M214 534 Q226 546 240 532" fill="none" stroke="#4a2a22" stroke-width="4" stroke-linecap="round"/>` +
      // eyes
      `<circle cx="184" cy="492" r="6.4" fill="#1c1420"/><circle cx="182.4" cy="490" r="2" fill="#fff"/>` +
      `<circle cx="228" cy="490" r="6.8" fill="#1c1420"/><circle cx="226.4" cy="488" r="2.2" fill="#fff"/>` +
      `<path d="M172 476 Q184 470 196 476 M218 474 Q232 468 244 476" fill="none" stroke="#4a2a22" stroke-width="4" stroke-linecap="round"/>` +
      // cheeks & warm rim light
      `<circle cx="172" cy="514" r="9" fill="#ff9a7a" opacity="0.5"/><circle cx="252" cy="512" r="9" fill="#ff9a7a" opacity="0.55"/>` +
      `<path d="M244 512 C268 540 268 604 256 654" fill="none" stroke="#ffb86b" stroke-width="6" stroke-linecap="round" opacity="0.65"/>` +
      // scarf
      `<path d="M158 550 C182 566 230 566 256 548 L258 566 C232 584 182 584 156 566 Z" fill="#ffb703"/>` +
      `<path d="M232 568 C244 586 248 604 242 620 C232 606 226 590 224 572 Z" fill="#f2a000"/>` +
      `<path d="M176 558 L178 578 M196 562 L196 582 M216 562 L218 580" stroke="#e08a1e" stroke-width="4" opacity="0.7"/>` +
      // arm + paw holding stick
      `<path d="M246 580 C262 580 276 582 288 588" fill="none" stroke="#8f5a38" stroke-width="30" stroke-linecap="round"/>` +
      `<path d="M246 574 C262 574 276 576 288 582" fill="none" stroke="#c48a56" stroke-width="10" stroke-linecap="round" opacity="0.6"/>` +
      `<ellipse cx="294" cy="588" rx="18" ry="14" fill="#8a5636"/>` +
      // stick + marshmallow
      `<path d="M290 590 L346 570" stroke="#8a5a3a" stroke-width="5.5" stroke-linecap="round"/>` +
      s.halo(350, 566, 30, "#ffcf6b", 0.45, 0.4) +
      `<rect x="338" y="552" width="24" height="28" rx="9" fill="#fff3dc" transform="rotate(-16 350 566)"/>` +
      `<path d="M358 556 C364 560 364 568 360 572" fill="none" stroke="#e8a85a" stroke-width="5" stroke-linecap="round" transform="rotate(-16 350 566)" opacity="0.85"/>` +
      `</g>`,
  );

  // RABBIT (right, toasting a marshmallow on a stump)
  s.add(
    `<g>` +
      // stump
      `<rect x="390" y="662" width="84" height="38" rx="12" fill="${s.linAt([[0, "#8a5636"], [0.5, "#6b4028"], [1, "#44261c"]], 390, 0, 474, 0)}"/>` +
      `<ellipse cx="432" cy="662" rx="42" ry="12" fill="#c48a56"/><ellipse cx="432" cy="662" rx="26" ry="7" fill="none" stroke="#8a5636" stroke-width="2.4"/><ellipse cx="432" cy="662" rx="11" ry="3" fill="none" stroke="#8a5636" stroke-width="2"/>` +
      // tail
      `<circle cx="388" cy="640" r="16" fill="#fffaf2"/>` +
      // body
      `<ellipse cx="436" cy="606" rx="37" ry="48" fill="${s.linAt([[0, "#fff8ec"], [0.6, "#f2e4d0"], [1, "#d4c0a8"]], 400, 0, 474, 0)}"/>` +
      `<ellipse cx="426" cy="610" rx="22" ry="32" fill="#fffaf2" opacity="0.85"/>` +
      // feet
      `<ellipse cx="420" cy="674" rx="25" ry="11" fill="#fff6ea"/><ellipse cx="450" cy="676" rx="23" ry="10" fill="#f2e4d0"/>` +
      `<ellipse cx="416" cy="675" rx="8" ry="4" fill="#ffb3c0" opacity="0.8"/>` +
      // ears
      `<g transform="rotate(-14 406 532)"><ellipse cx="406" cy="532" rx="12" ry="44" fill="#fff8ec"/><ellipse cx="406" cy="534" rx="6" ry="32" fill="#ffb3c0"/></g>` +
      `<g transform="rotate(8 440 528)"><ellipse cx="440" cy="528" rx="13" ry="46" fill="#fffaf2"/><ellipse cx="440" cy="530" rx="6.5" ry="34" fill="#ffb3c0"/></g>` +
      // head
      `<circle cx="424" cy="592" r="32" fill="${s.radAt([[0, "#fffaf2"], [0.65, "#f6ead8"], [1, "#d8c6b0"]], 412, 580, 46)}"/>` +
      `<circle cx="390" cy="590" r="7" fill="#ffb3c0" opacity="0.5"/>` +
      `<ellipse cx="404" cy="600" rx="13" ry="9" fill="#fff6ea"/>` +
      // eyes, nose, mouth, whiskers
      `<circle cx="408" cy="584" r="5.4" fill="#2a1c2a"/><circle cx="406.6" cy="582.4" r="1.8" fill="#fff"/>` +
      `<circle cx="438" cy="584" r="5.6" fill="#2a1c2a"/><circle cx="436.6" cy="582.4" r="1.8" fill="#fff"/>` +
      `<path d="M398 598 L408 596 L406 603 Z" fill="#ff8fa3"/>` +
      `<path d="M404 604 Q398 610 392 604 M404 604 Q408 612 416 606" fill="none" stroke="#7a4a4a" stroke-width="2.8" stroke-linecap="round"/>` +
      `<path d="M388 596 L368 590 M388 602 L368 604 M444 598 L462 592 M444 604 L464 606" stroke="#c9b8a8" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>` +
      // warm rim light from the fire (left side)
      `<path d="M398 562 C384 580 386 612 404 640" fill="none" stroke="#ffb86b" stroke-width="5.5" stroke-linecap="round" opacity="0.7"/>` +
      // little flower by ear
      flowerHead(450, 550, 10, "#ffd166", "#e8933a", 6, 10) +
      // arm holding stick
      `<path d="M410 622 C394 620 380 618 368 614" fill="none" stroke="#f6ead8" stroke-width="17" stroke-linecap="round"/>` +
      `<ellipse cx="362" cy="613" rx="12" ry="10" fill="#f6ead8"/>` +
      `<path d="M360 616 L304 640" stroke="#8a5a3a" stroke-width="5" stroke-linecap="round"/>` +
      s.halo(300, 644, 28, "#ffcf6b", 0.45, 0.4) +
      `<rect x="288" y="632" width="23" height="27" rx="9" fill="#fff3dc" transform="rotate(14 300 646)"/>` +
      `<path d="M292 634 C288 640 288 648 292 654" fill="none" stroke="#e8a85a" stroke-width="5" stroke-linecap="round" transform="rotate(14 300 646)" opacity="0.85"/>` +
      `</g>`,
  );

  // lantern & camp gear on the right
  s.add(s.halo(540, 668, 56, "#ffcf6b", 0.5, 0.4));
  s.add(
    `<path d="M528 676 L528 650 C528 634 552 634 552 650 L552 676 Z" fill="#fff3c4" opacity="0.88" filter="${s.glow(3, 2)}"/>`,
    `<path d="M522 676 L558 676 L554 662 L526 662 Z" fill="#c98a3c"/><path d="M522 676 L558 676" stroke="#8a5a3a" stroke-width="4"/><path d="M532 642 C532 630 548 630 548 642" fill="none" stroke="#8a5a3a" stroke-width="4"/>`,
    `<ellipse cx="540" cy="664" rx="6" ry="8" fill="#ffb347"/>`,
    // marshmallow bag
    `<g transform="translate(496 696)"><path d="M-18 -18 L18 -18 L22 14 L-22 14 Z" fill="#fff6ea"/><path d="M-18 -18 C-22 -28 -8 -32 0 -24 C8 -32 22 -28 18 -18 Z" fill="#ffe6d0"/><rect x="-13" y="-4" width="26" height="8" fill="#ef8f8a"/><circle cx="-6" cy="8" r="4" fill="#fffaf2"/><circle cx="7" cy="8" r="4" fill="#fffaf2"/></g>`,
  );

  // foreground grass, rocks, mushrooms
  s.add(
    grassTuft(34, 792, 40, "#0e2e2e"), grassTuft(96, 784, 30, "#0e2e2e"), grassTuft(560, 788, 40, "#0e2e2e"), grassTuft(490, 790, 32, "#0e2e2e"), grassTuft(360, 786, 30, "#0e2e2e"), grassTuft(232, 788, 28, "#0e2e2e"),
    `<ellipse cx="150" cy="748" rx="24" ry="12" fill="#2c4a50"/><ellipse cx="146" cy="744" rx="15" ry="6" fill="#4a6a70" opacity="0.7"/>`,
    `<ellipse cx="470" cy="748" rx="20" ry="10" fill="#2c4a50"/><ellipse cx="467" cy="744" rx="12" ry="5" fill="#4a6a70" opacity="0.7"/>`,
  );
  for (const [mx, my, ms] of [[398, 744, 0.9], [424, 752, 0.7], [200, 758, 0.8]] as const) {
    s.add(s.halo(mx, my - 10 * ms, 32, "#ffcf8a", 0.3, 0.4));
    s.add(`<g transform="translate(${mx} ${my}) scale(${ms})"><rect x="-5" y="-18" width="10" height="20" rx="5" fill="#f0e6d2"/><path d="M-20 -16 C-20 -36 20 -36 20 -16 Z" fill="#e8825a"/><circle cx="-8" cy="-24" r="3.4" fill="#fff3dc"/><circle cx="7" cy="-27" r="3" fill="#fff3dc"/></g>`);
  }
  // fireflies
  s.add(scatter(4004, 18, [40, 500, 560, 740], ["#ffe08a", "#ffd166", "#ffb86b"], 1.4, 3.2, 0.4, 0.9));
  s.add(s.halo(64, 560, 18, "#ffe08a", 0.45, 0.4), s.halo(548, 560, 18, "#ffe08a", 0.45, 0.4), s.halo(440, 470, 16, "#ffd166", 0.4, 0.4));
  s.vignette(0.46, "#030b1c");
}

/* ================================================================== */
/* 41 — Tree of Seasons                                                */
/* ================================================================== */

function snowflake(x: number, y: number, s: number, color = "#ffffff", opacity = 1, rot = 0): string {
  const arm = "M0 0 L0 -16 M0 -10 L-5 -15 M0 -10 L5 -15";
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})" opacity="${f(opacity)}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round">` +
    [0, 60, 120].map((a) => `<path d="${arm}" transform="rotate(${a})"/>`).join("") +
    `<circle r="2.6" fill="${color}" stroke="none"/>` +
    `</g>`
  );
}

export function card41(s: Scene): void {
  const sky = s.lin([
    [0, "#7fb0e8"],
    [0.3, "#b0c8f0"],
    [0.6, "#f6dce8"],
    [0.82, "#ffe8cc"],
    [1, "#ffe2be"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // seasonal tints in the sky
  s.add(ellipse(80, 110, 210, 160, "#a8d4ff", 'opacity="0.55" filter="' + s.blur(34) + '"'));
  s.add(ellipse(520, 110, 210, 160, "#ffc0d8", 'opacity="0.5" filter="' + s.blur(34) + '"'));
  s.add(ellipse(80, 560, 210, 150, "#ffc890", 'opacity="0.45" filter="' + s.blur(34) + '"'));
  s.add(ellipse(520, 560, 210, 150, "#a8e4b8", 'opacity="0.4" filter="' + s.blur(34) + '"'));
  s.add(s.halo(300, 250, 260, "#fff6dc", 0.5, 0.45));
  s.add(cloud(120, 120, 170, "#ffffff", 0.75), cloud(480, 150, 180, "#fff4f4", 0.75), cloud(300, 80, 130, "#fffaf4", 0.7));
  // seasonal sky particles
  s.add(starfield(4141, 14, [10, 20, 180, 150], ["#ffffff", "#dcecff"], { rMax: 2, sparkle: 0.4, sparkleR: 5 }));
  // spring petals top right
  s.add(scatter(4142, 14, [430, 30, 590, 190], ["#ffb3d0", "#ffd6e6", "#fff0f6"], 2.4, 5, 0.6, 0.95));
  // sun rays bottom right
  s.add(lightShaft(s, [[470, 300], [590, 560], [470, 620]], "#fff3c4", 0.25, 12));
  s.add(lightShaft(s, [[450, 320], [400, 640], [520, 660]], "#fff3c4", 0.2, 14));

  // ground base
  s.add(ridge([[0, 724], [110, 700], [240, 716], [360, 702], [480, 712], [600, 696]], s.lin([[0, "#cfe4f6"], [0.5, "#f6e0c8"], [1, "#a8d69a"]]), 820));
  // left snow mound
  s.add(`<path d="M0 800 L0 726 C50 706 120 708 186 726 C228 738 258 760 272 800 Z" fill="${s.lin([[0, "#ffffff"], [0.6, "#e8f2fc"], [1, "#bcd6f0"]])}"/>`);
  // right green lawn
  s.add(`<path d="M232 800 C246 762 286 736 340 726 C410 712 500 706 600 696 L600 800 Z" fill="${s.lin([[0, "#7fc47a"], [1, "#3f8f5c"]])}"/>`);
  s.add(strokePath("M0 728 C50 708 120 710 186 728", "#ffffff", 5, 'opacity="0.8"'));

  // TREE
  const barkA = s.linAt([[0, "#9a6a45"], [0.5, "#6e4630"], [1, "#452a22"]], 250, 0, 350, 0);
  s.add(
    // roots
    `<path d="M250 742 C224 748 200 756 186 770 C222 766 246 760 268 752 Z" fill="#5a3828"/>`,
    `<path d="M346 742 C376 748 408 758 426 770 C390 766 360 760 332 752 Z" fill="#5a3828"/>`,
    // trunk
    `<path d="M262 744 C272 676 278 606 274 536 L326 536 C322 606 328 676 338 744 Z" fill="${barkA}"/>`,
    // bark lines
    `<path d="M282 730 C286 680 288 630 286 580 M302 736 C300 690 302 640 304 590 M318 702 C316 660 316 620 318 580" fill="none" stroke="#3f261e" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M272 600 C276 650 272 700 268 738" fill="none" stroke="#c99568" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
  );
  // main boughs: winter (upper-left), spring (upper-right), autumn (lower-left), summer (lower-right)
  const bough = (d: string, col: string, w: number): string => strokePath(d, col, w);
  s.add(
    bough("M284 552 C258 490 220 410 176 330 C156 294 132 262 108 238", "#6e4630", 26),
    bough("M176 330 C160 310 142 300 120 288 M214 394 C196 380 172 372 150 372", "#6e4630", 13),
    bough("M300 552 C332 482 376 400 430 322 C452 292 480 266 508 246", "#6e4630", 26),
    bough("M430 322 C446 308 466 302 486 300 M384 392 C402 380 426 374 448 376", "#6e4630", 13),
    bough("M280 600 C236 570 184 548 132 510 C104 492 82 474 64 452", "#6e4630", 24),
    bough("M150 522 C136 500 130 476 132 454 M200 556 C196 578 184 598 166 612", "#6e4630", 12),
    bough("M308 600 C354 572 406 546 462 508 C492 488 522 472 548 458", "#6e4630", 24),
    bough("M438 524 C456 540 480 548 504 548 M390 552 C396 574 412 594 432 606", "#6e4630", 12),
  );
  // snow on winter boughs
  s.add(
    strokePath("M102 232 C122 254 142 278 160 308 M132 280 C152 276 172 282 186 296 M122 286 C108 292 96 300 88 312", "#ffffff", 10, 'opacity="0.92"'),
    strokePath("M146 372 C168 372 190 380 206 392", "#ffffff", 8, 'opacity="0.9"'),
  );

  // CANOPY: one full crown of four seasons
  {
    // solid foliage masses [cx, cy, r, fill]
    const masses: Array<[number, number, number, string]> = [
      // winter
      [150, 172, 64, "#cfe4f8"], [94, 236, 56, "#bcd9f3"], [212, 136, 56, "#c6def6"], [126, 306, 58, "#b4d2ef"], [58, 322, 42, "#a9c8ea"], [238, 220, 52, "#c2def6"], [274, 148, 44, "#d6e6fa"],
      // spring
      [452, 172, 64, "#ffbcd6"], [512, 236, 54, "#ffa8c6"], [388, 138, 56, "#ffc6dc"], [480, 302, 56, "#ffabc8"], [540, 318, 42, "#ff9fbe"], [366, 226, 52, "#ffb2ce"], [336, 152, 40, "#ffd0e2"],
      // autumn
      [148, 412, 64, "#ffb05a"], [92, 468, 54, "#f5903e"], [214, 430, 58, "#ffc86a"], [126, 524, 50, "#ef8a3a"], [58, 540, 40, "#e8643c"], [252, 500, 50, "#f6a044"], [200, 364, 44, "#ffbe62"],
      // summer
      [456, 412, 64, "#5fae6a"], [516, 470, 54, "#4a9a62"], [386, 430, 58, "#76bf76"], [480, 524, 50, "#529f66"], [546, 542, 40, "#46925e"], [350, 500, 50, "#63b06e"], [416, 364, 46, "#4f9f64"],
    ];
    let canopy = "";
    for (const [cx, cy, r, fill] of masses) canopy += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
    // scalloped leafy edges [cx, cy, r, fill]
    const scallops: Array<[number, number, number, string]> = [
      [86, 146, 30, "#e4f1fc"], [172, 96, 30, "#e4f1fc"], [244, 100, 28, "#dcecfb"], [288, 184, 26, "#e4f1fc"], [62, 386, 26, "#dcecfb"], [188, 338, 30, "#e4f1fc"], [98, 390, 26, "#dcecfb"], [52, 266, 22, "#e4f1fc"], [206, 280, 26, "#dcecfb"],
      [388, 98, 28, "#ffd6e6"], [470, 104, 28, "#ffd6e6"], [550, 178, 24, "#ffd6e6"], [562, 264, 22, "#ffcce0"], [532, 370, 24, "#ffd6e6"], [420, 332, 26, "#ffd6e6"], [342, 286, 24, "#ffd6e6"], [304, 192, 22, "#ffd6e6"],
      [86, 364, 26, "#ffc46a"], [168, 346, 24, "#ffc46a"], [256, 392, 26, "#ffc46a"], [292, 462, 24, "#ffc46a"], [64, 600, 22, "#ffb85c"], [182, 568, 24, "#ffc46a"], [58, 462, 20, "#ffc46a"], [232, 552, 22, "#ffc46a"],
      [360, 366, 26, "#8ed488"], [462, 352, 26, "#8ed488"], [536, 404, 24, "#8ed488"], [568, 494, 22, "#8ed488"], [520, 576, 22, "#82ca7e"], [404, 552, 24, "#8ed488"], [320, 470, 24, "#8ed488"], [330, 542, 22, "#8ed488"],
    ];
    for (const [cx, cy, r, fill] of scallops) canopy += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
    s.add(canopy);
    // deeper colour patches for leafy texture
    const patches: Array<[number, number, number, string, number]> = [
      [110, 410, 14, "#e8643c", 0.7], [180, 470, 15, "#e8643c", 0.65], [64, 506, 12, "#d9553a", 0.65], [228, 434, 13, "#ef7a36", 0.6], [144, 552, 12, "#d9553a", 0.6], [250, 504, 13, "#ef7a36", 0.6], [190, 384, 12, "#ef7a36", 0.55], [92, 334, 11, "#ef7a36", 0.5],
      [430, 420, 14, "#3a8a5c", 0.6], [494, 460, 13, "#3a8a5c", 0.55], [374, 464, 13, "#3a8a5c", 0.55], [478, 506, 12, "#2f7a52", 0.55], [352, 512, 12, "#2f7a52", 0.55], [414, 388, 13, "#3a8a5c", 0.5], [536, 440, 11, "#3a8a5c", 0.5],
      [440, 150, 13, "#ff8fb8", 0.65], [500, 212, 12, "#ff8fb8", 0.6], [380, 202, 12, "#ff8fb8", 0.6], [474, 276, 13, "#ff8fb8", 0.6], [540, 300, 11, "#ff8fb8", 0.55], [410, 300, 12, "#ff8fb8", 0.55], [340, 196, 11, "#ff9fc0", 0.55],
    ];
    for (const [cx, cy, r, fill, o] of patches) canopy += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="${o}"/>`;
    s.add(canopy);
    // winter snow caps & icicles
    s.add(
      `<circle cx="140" cy="128" r="24" fill="#ffffff" opacity="0.92"/><circle cx="196" cy="100" r="20" fill="#ffffff" opacity="0.92"/><circle cx="90" cy="198" r="20" fill="#ffffff" opacity="0.9"/><circle cx="122" cy="270" r="20" fill="#ffffff" opacity="0.9"/><circle cx="48" cy="296" r="15" fill="#ffffff" opacity="0.9"/><circle cx="224" cy="180" r="18" fill="#ffffff" opacity="0.9"/><circle cx="60" cy="352" r="14" fill="#ffffff" opacity="0.85"/><circle cx="176" cy="318" r="15" fill="#ffffff" opacity="0.85"/>`,
      `<circle cx="76" cy="150" r="10" fill="#ffffff" opacity="0.85"/><circle cx="276" cy="150" r="10" fill="#eaf4ff" opacity="0.85"/><circle cx="198" cy="230" r="12" fill="#eef6ff" opacity="0.85"/><circle cx="142" cy="344" r="11" fill="#eef6ff" opacity="0.85"/>`,
      sparkle(118, 196, 9, "#ffffff", 0.95), sparkle(210, 156, 7, "#ffffff", 0.9), sparkle(70, 290, 6, "#eaf4ff", 0.9), sparkle(268, 122, 6, "#ffffff", 0.85),
      `<path d="M84 372 L88 398 L92 372 Z M136 464 L140 488 L144 464 Z M56 362 L60 382 L64 362 Z M180 416 L184 438 L188 416 Z M44 400 L47 416 L50 400 Z" fill="#e4f2ff" opacity="0.95"/>`,
    );
    // spring blossoms, fresh leaves & petals
    s.add(
      leaf(398, 284, 30, -40, "#7fc47a", "#d6f2c8") + leaf(482, 212, 28, 20, "#5fae6a", "#d6f2c8") + leaf(352, 256, 26, -150, "#8fd08a", "#e6f8d8") + leaf(522, 292, 24, -30, "#6fbc74", "#d6f2c8") + leaf(430, 240, 26, 30, "#6fbc74", "#d6f2c8"),
      flowerHead(448, 240, 13, "#ffffff", "#ffd166", 6, 10) + flowerHead(506, 280, 11, "#fff3dc", "#ffb3c8", 6, -8) + flowerHead(388, 226, 12, "#ffffff", "#ffd166", 6, 20) + flowerHead(470, 174, 11, "#fff0f6", "#ffd166", 6, 6) + flowerHead(540, 200, 10, "#ffffff", "#ffd166", 6, 14) + flowerHead(340, 160, 10, "#fff3dc", "#ffb3c8", 6, -10) + flowerHead(420, 132, 10, "#ffffff", "#ffd166", 6, 18) + flowerHead(512, 226, 10, "#fff6fa", "#ffd166", 6, -4),
    );
    // autumn leaf marks & summer apples
    s.add(
      autumnLeaf(94, 424, 28, -150, "#c9443a") + autumnLeaf(232, 402, 28, -30, "#e8623a") + autumnLeaf(164, 482, 26, 10, "#c9443a") + autumnLeaf(112, 548, 24, 140, "#e8623a") + autumnLeaf(198, 342, 24, -70, "#c9443a") + autumnLeaf(272, 462, 24, 30, "#c9443a") + autumnLeaf(70, 500, 22, -30, "#c9443a") + autumnLeaf(160, 400, 22, -120, "#e8623a"),
      leaf(424, 492, 30, 30, "#2f8a5a", "#a8e6b8") + leaf(538, 440, 26, -20, "#3f9a62", "#b8f0c8") + leaf(356, 478, 26, 150, "#2f8a5a", "#a8e6b8") + leaf(468, 370, 24, -60, "#3f9a62", "#b8f0c8") + leaf(508, 502, 24, 20, "#2f8a5a", "#a8e6b8"),
      `<circle cx="480" cy="436" r="8.4" fill="#e5484a"/><circle cx="477" cy="433" r="2.8" fill="#fff" opacity="0.7"/>`,
      `<circle cx="404" cy="454" r="8" fill="#e5484a"/><circle cx="401.4" cy="451.4" r="2.6" fill="#fff" opacity="0.7"/>`,
      `<circle cx="512" cy="472" r="7.6" fill="#e5484a"/><circle cx="509.6" cy="469.6" r="2.4" fill="#fff" opacity="0.7"/>`,
      `<circle cx="452" cy="474" r="7" fill="#f2705b"/><circle cx="450" cy="472" r="2.2" fill="#fff" opacity="0.7"/>`,
      `<circle cx="372" cy="418" r="7" fill="#e5484a"/><circle cx="369.6" cy="415.6" r="2.2" fill="#fff" opacity="0.7"/>`,
      `<circle cx="466" cy="560" r="7" fill="#e5484a"/><circle cx="463.6" cy="557.6" r="2.2" fill="#fff" opacity="0.7"/>`,
    );
  }
  // a few front twigs and branch tips for depth
  s.add(
    strokePath("M290 540 C262 478 226 404 180 326", "#7a4f36", 7, 'opacity="0.7"'),
    strokePath("M306 544 C338 474 382 396 434 318", "#7a4f36", 7, 'opacity="0.7"'),
    strokePath("M284 588 C240 562 190 542 140 504", "#7a4f36", 6, 'opacity="0.6"'),
    strokePath("M312 588 C356 562 406 538 458 504", "#7a4f36", 6, 'opacity="0.6"'),
    strokePath("M206 392 C192 410 180 430 172 452", "#7a4f36", 7, 'opacity="0.65"'),
    strokePath("M394 392 C410 410 424 430 434 452", "#7a4f36", 7, 'opacity="0.65"'),
  );

  // falling seasonal bits
  s.add(
    // snowflakes left
    snowflake(64, 420, 0.8, "#ffffff", 0.9, 14), snowflake(102, 610, 0.7, "#ffffff", 0.85, -8), snowflake(48, 650, 0.6, "#eaf4ff", 0.85, 20),
    // petals right
    `<ellipse cx="420" cy="330" rx="8" ry="4" fill="#ffb3d0" opacity="0.9" transform="rotate(-26 420 330)"/>`,
    `<ellipse cx="520" cy="330" rx="7" ry="3.6" fill="#ffc4da" opacity="0.9" transform="rotate(20 520 330)"/>`,
    `<ellipse cx="468" cy="360" rx="6" ry="3.2" fill="#ff9fc0" opacity="0.85" transform="rotate(-14 468 360)"/>`,
    // falling leaves left
    autumnLeaf(96, 562, 22, 140, "#e8623a", "#ffe0a0") + autumnLeaf(184, 606, 20, 40, "#ffb347", "#fff0c8") + autumnLeaf(232, 652, 18, 170, "#c9443a", "#ffe0a0") + autumnLeaf(60, 600, 18, -40, "#f28a3a", "#ffe0a0"),
  );
  // scattered ground details
  s.add(
    // snow sparkles & flowers
    `<circle cx="86" cy="756" r="4" fill="#ffffff" opacity="0.9"/><circle cx="142" cy="780" r="3.4" fill="#ffffff" opacity="0.85"/><circle cx="40" cy="782" r="3.8" fill="#ffffff" opacity="0.85"/>`,
    autumnLeaf(210, 764, 20, 150, "#e8623a", "#ffe0a0") + autumnLeaf(250, 782, 18, 30, "#ffb347", "#fff0c8"),
    wildflower(498, 762, 44, 13, "#ff9fb8", "#ffe08a", "#3f8f5c", 7, 4, 8) + wildflower(544, 790, 46, 14, "#ffd166", "#e8933a", "#3f8f5c", 8, -4, -6) + wildflower(452, 784, 34, 11, "#fff3cf", "#ffd166", "#3f8f5c", 6, 4),
    grassTuft(330, 786, 34, "#3a8a5a"), grassTuft(400, 794, 30, "#3a8a5a"), grassTuft(574, 796, 36, "#2f7a50"), grassTuft(280, 796, 26, "#4f9a62"),
  );
  // butterflies & birds
  s.add(
    `<g transform="translate(334 300) rotate(-14)"><path d="M0 0 C-14 -18 -24 -6 -3 5 Z" fill="#ffe9a8"/><path d="M0 0 C14 -18 24 -6 3 5 Z" fill="#ffd166"/><path d="M0 2 C-10 14 -20 8 -3 3 Z" fill="#fff3cf"/><path d="M0 2 C10 14 20 8 3 3 Z" fill="#f2b84a"/></g>`,
    `<g transform="translate(548 356) rotate(16)"><path d="M0 0 C-12 -16 -20 -6 -3 4 Z" fill="#ffd6e8"/><path d="M0 0 C12 -16 20 -6 3 4 Z" fill="#ff9fc8"/><path d="M0 2 C-8 12 -16 6 -3 3 Z" fill="#fff0f6"/><path d="M0 2 C8 12 16 6 3 3 Z" fill="#f28ab8"/></g>`,
    gull(252, 120, 0.6, "#fff6e6", 0.85, 3), gull(286, 104, 0.42, "#fff6e6", 0.8, 3),
  );
  s.add(s.halo(80, 775, 16, "#ffffff", 0.6, 0.4), s.halo(520, 745, 16, "#ffe08a", 0.55, 0.4));

  // GIRL beneath the tree
  s.add(ellipse(304, 752, 46, 9, "#2f5f4a", 'opacity="0.35"'));
  // legs & boots
  s.add(`<rect x="288" y="712" width="14" height="34" rx="6" fill="#4a3a6a"/><rect x="282" y="734" width="26" height="15" rx="7" fill="#8a4a3a"/>`, `<rect x="308" y="712" width="14" height="34" rx="6" fill="#54427a"/><rect x="304" y="734" width="26" height="15" rx="7" fill="#9a563f"/>`);
  // coat / dress
  s.add(
    `<path d="M282 664 C292 654 318 654 328 666 C334 694 332 716 324 730 C310 738 292 738 278 730 C272 712 272 686 282 664 Z" fill="${s.lin([[0, "#8f72d0"], [0.55, "#6a4cb0"], [1, "#493488"]])}"/>`,
    `<path d="M280 700 C296 708 316 708 330 700 L330 712 C314 720 294 720 278 712 Z" fill="#ffd166"/>`,
    `<path d="M276 668 C286 660 296 662 300 672 C290 676 280 678 274 676 Z" fill="#fff6ea"/>`,
    `<path d="M336 668 C326 660 316 662 312 672 C322 676 332 678 338 676 Z" fill="#fff6ea"/>`,
    `<circle cx="304" cy="676" r="3.4" fill="#8a5a2a"/><circle cx="304" cy="690" r="3.4" fill="#8a5a2a"/>`,
    // arms: one catching leaves, one reaching to petals
    `<path d="M282 676 C266 680 252 672 240 660" fill="none" stroke="#8f72d0" stroke-width="13" stroke-linecap="round"/>`,
    `<circle cx="236" cy="656" r="8" fill="#ffd9bc"/>`,
    `<path d="M328 678 C342 684 352 692 360 702" fill="none" stroke="#8f72d0" stroke-width="13" stroke-linecap="round"/>`,
    `<circle cx="363" cy="705" r="8" fill="#ffd9bc"/>`,
    // scarf
    `<path d="M284 654 C296 664 314 664 326 652 L328 664 C314 676 294 676 282 666 Z" fill="#ef6f6c"/>`,
    `<path d="M320 660 C334 658 346 650 354 640 C348 656 336 668 322 670 Z" fill="#ff9a8a"/>`,
  );
  // head looking up
  s.add(
    `<circle cx="302" cy="624" r="25" fill="#ffd9bc"/>`,
    `<circle cx="328" cy="598" r="11" fill="#7a4a2a"/><circle cx="331" cy="594" r="4" fill="#ffd166"/>`,
    `<path d="M278 620 C276 598 298 588 318 594 C332 600 332 616 326 624 C314 612 294 610 280 622 Z" fill="#7a4a2a"/>`,
    `<circle cx="296" cy="622" r="2.8" fill="#1c1c3a"/><circle cx="309" cy="619" r="2.8" fill="#1c1c3a"/>`,
    `<path d="M299 631 Q305 637 312 630" fill="none" stroke="#a84a48" stroke-width="2.6" stroke-linecap="round"/>`,
    `<circle cx="291" cy="629" r="4.6" fill="#ff8f8a" opacity="0.55"/>`,
  );
  // petals & leaf near her hands
  s.add(autumnLeaf(228, 648, 16, 130, "#e8623a", "#ffe0a0"), `<ellipse cx="368" cy="692" rx="7" ry="3.6" fill="#ffc4da" transform="rotate(-20 368 692)"/>`);
  s.add(sparkle(250, 220, 7, "#ffffff", 0.9), sparkle(548, 200, 7, "#ffe9a8", 0.9), sparkle(60, 360, 6, "#ffe9a8", 0.85), sparkle(520, 560, 6, "#ffffff", 0.85), sparkle(184, 660, 6, "#fff6dc", 0.85));
  s.vignette(0.16, "#3a2a5a");
}

/* ================================================================== */
/* 42 — Star Post Office                                               */
/* ================================================================== */

function goose(
  x: number,
  y: number,
  s: number,
  flip: number,
  rot: number,
  withLetter: boolean,
  glowId?: string,
): string {
  const letter = withLetter
    ? `<path d="M72 -44 C80 -38 82 -30 82 -22" fill="none" stroke="#ef8f8a" stroke-width="3"/>` +
      `<g transform="translate(84 -8) rotate(10)"${glowId ? ` filter="${glowId}"` : ""}>${envelope(0, 0, 32, "#fff6e6", "#c98a3a", 0, "#ef5f7a")}</g>`
    : "";
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s * flip)} ${f(s)})">` +
    // far wing (behind)
    `<path d="M-12 -8 C-24 -42 -52 -64 -86 -64 C-70 -42 -54 -20 -34 -4 Z" fill="#ded4ee"/>` +
    `<path d="M-36 -22 C-48 -38 -62 -50 -78 -58" fill="none" stroke="#c4b8dc" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
    // tail
    `<path d="M-40 6 C-58 2 -74 8 -88 20 C-70 20 -54 24 -42 30 Z" fill="#fffaf0"/>` +
    // feet trailing
    `<path d="M-22 20 L-46 32 M-12 22 L-32 38" stroke="#ffb703" stroke-width="4.4" stroke-linecap="round"/>` +
    // body
    `<ellipse cx="0" cy="0" rx="44" ry="24" fill="#fffaf0"/>` +
    `<path d="M-34 8 C-16 22 14 26 34 14 C16 28 -14 28 -34 8 Z" fill="#d8cce8" opacity="0.75"/>` +
    // neck & head
    `<path d="M26 -8 C42 -10 50 -24 58 -38" fill="none" stroke="#fffaf0" stroke-width="14" stroke-linecap="round"/>` +
    `<circle cx="62" cy="-44" r="12" fill="#fffaf0"/>` +
    `<path d="M70 -47 L88 -43 L70 -37 Z" fill="#ffb703"/><path d="M70 -44 L84 -43" stroke="#d98a1e" stroke-width="2"/>` +
    `<circle cx="64" cy="-48" r="2.4" fill="#1c1a3a"/><circle cx="64.8" cy="-49" r="0.8" fill="#fff"/>` +
    `<path d="M56 -56 C58 -62 66 -64 70 -58" fill="none" stroke="#e0d4f0" stroke-width="3" stroke-linecap="round"/>` +
    // near wing raised
    `<path d="M-8 -8 C2 -48 28 -78 68 -88 C56 -60 42 -32 26 -8 Z" fill="#ffffff"/>` +
    `<path d="M8 -20 C18 -44 36 -64 60 -78 M18 -16 C26 -34 40 -50 56 -62" fill="none" stroke="#d8cce8" stroke-width="3" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M-8 -8 C2 -48 28 -78 68 -88" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>` +
    letter +
    `</g>`
  );
}

export function card42(s: Scene): void {
  const sky = s.lin([
    [0, "#070d38"],
    [0.26, "#121b5a"],
    [0.52, "#272c7e"],
    [0.74, "#473a96"],
    [1, "#6f54ac"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(4242, 110, [0, 0, 600, 680], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#ffd1dc", "#d8c8ff"], { rMax: 2.1, sparkle: 0.2, sparkleR: 7.5 }));
  s.add(ellipse(330, 570, 280, 70, "#b06ad8", 'opacity="0.26" filter="' + s.blur(26) + '"'));
  s.add(ellipse(160, 480, 200, 50, "#4f8cff", 'opacity="0.18" filter="' + s.blur(24) + '" transform="rotate(-14 160 480)"'));
  // crescent moon
  s.add(s.halo(96, 96, 100, "#ffe6a0", 0.4, 0.4));
  s.add(crescent(96, 96, 36, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));
  // small ringed planet
  s.add(s.halo(522, 118, 60, "#ffb8c8", 0.3, 0.4));
  s.add(`<circle cx="522" cy="118" r="20" fill="${s.radAt([[0, "#ffe0c8"], [0.6, "#ff9fb8"], [1, "#a05ac8"]], 516, 112, 28)}"/>`, `<ellipse cx="522" cy="118" rx="34" ry="8" fill="none" stroke="#ffe9c8" stroke-width="4" opacity="0.85" transform="rotate(-20 522 118)"/>`);
  s.add(cloud(180, 186, 190, "#4f4498", 0.4), cloud(470, 236, 200, "#5a4aa4", 0.36), cloud(90, 340, 160, "#433a8c", 0.32));
  // shooting star
  const ss = s.linAt([[0, "#fff3cf", 0], [1, "#fff3cf", 0.9]], 280, 60, 218, 102);
  s.add(`<path d="M280 60 L218 102" stroke="${ss}" stroke-width="2.4" stroke-linecap="round"/>`, sparkle(215, 104, 6, "#fff6dc", 0.9));

  // distant cloud sea
  s.add(cloudBank(672, 14, 230, "#7a76cc", 0.5, 820, 0.55));
  s.add(cloudBank(706, 16, 190, "#a89ce0", 0.5, 820, 0.62));

  // dappled light paths in the sky
  s.add(
    strokePath("M300 380 C380 330 460 280 528 220 C560 190 580 160 598 128", "#ffe9a8", 3, 'stroke-dasharray="2 12" opacity="0.65"'),
    strokePath("M208 380 C150 330 104 290 50 262", "#ffe9a8", 3, 'stroke-dasharray="2 12" opacity="0.55"'),
    strokePath("M380 560 C460 520 520 470 560 420", "#ffe9a8", 2.6, 'stroke-dasharray="2 12" opacity="0.5"'),
  );

  // CLOUD ISLAND under the post office
  s.add(s.halo(300, 560, 250, "#ffcf7b", 0.36, 0.45));
  s.add(
    `<circle cx="176" cy="652" r="62" fill="#e2d4f6"/><circle cx="240" cy="640" r="82" fill="#f0e4fa"/><circle cx="312" cy="634" r="92" fill="#fbf2ff"/><circle cx="386" cy="642" r="84" fill="#f0e4fa"/><circle cx="452" cy="656" r="62" fill="#e2d4f6"/>`,
    `<ellipse cx="300" cy="672" rx="214" ry="46" fill="${s.linAt([[0, "#fff6fa"], [0.6, "#e2d2f4"], [1, "#ad9cd8"]], 0, 630, 0, 720)}"/>`,
    `<circle cx="205" cy="672" r="56" fill="#e8dcf8"/><circle cx="282" cy="684" r="64" fill="#f4eafd"/><circle cx="372" cy="680" r="60" fill="#e8dcf8"/><circle cx="440" cy="668" r="46" fill="#d8c8f0"/>`,
    `<path d="M120 676 C170 694 260 702 340 702 C410 702 470 692 508 674" fill="none" stroke="#b8a8e0" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`,
    `<path d="M180 624 C230 610 300 606 360 612" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.75"/>`,
  );

  // POST OFFICE BUILDING
  // left annex tower
  s.add(
    `<rect x="188" y="480" width="46" height="150" fill="${s.linAt([[0, "#fff3e0"], [0.6, "#f0d8bc"], [1, "#c9a88c"]], 188, 0, 234, 0)}"/>`,
    `<path d="M180 484 L211 412 L242 484 Z" fill="${s.linAt([[0, "#b08af0"], [0.5, "#7a58d0"], [1, "#5436a0"]], 180, 0, 242, 0)}"/>`,
    `<path d="M211 412 L211 384" stroke="#e0b05a" stroke-width="4" stroke-linecap="round"/><path d="M211 386 L236 394 L211 402 Z" fill="#ef6f6c"/><circle cx="211" cy="414" r="6" fill="#ffd166"/>`,
    `<circle cx="211" cy="512" r="12" fill="#ffe08a" filter="${s.glow(3, 1)}"/><circle cx="211" cy="512" r="12" fill="none" stroke="#8a5540" stroke-width="4"/><path d="M199 512 L223 512 M211 500 L211 524" stroke="#8a5540" stroke-width="2.6"/>`,
    `<path d="M188 556 L234 556 M188 596 L234 596" stroke="#8a5540" stroke-width="4" opacity="0.7"/>`,
  );
  // right annex
  s.add(
    `<path d="M354 630 L354 524 L434 524 L434 630 Z" fill="${s.linAt([[0, "#fff0dc"], [0.6, "#efd6ba"], [1, "#c9a88c"]], 354, 0, 434, 0)}"/>`,
    `<path d="M348 526 L394 484 L440 526 Z" fill="${s.linAt([[0, "#5fd0c8"], [0.5, "#2f9a9a"], [1, "#1c6f7a"]], 348, 0, 440, 0)}"/>`,
    `<path d="M356 524 L394 490 L432 524" fill="none" stroke="#9fe6e0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    `<rect x="378" y="556" width="30" height="34" rx="5" fill="#ffe08a" filter="${s.glow(3, 1)}"/><path d="M393 556 L393 590 M378 573 L408 573" stroke="#8a5540" stroke-width="3.4"/><rect x="374" y="590" width="38" height="7" rx="3" fill="#8a5540"/>`,
  );
  // main body
  s.add(
    `<rect x="224" y="512" width="156" height="120" rx="5" fill="${s.linAt([[0, "#fff6e8"], [0.55, "#f6e0c4"], [1, "#d6b696"]], 224, 0, 380, 0)}"/>`,
    `<rect x="236" y="446" width="132" height="70" rx="4" fill="${s.linAt([[0, "#fff8ec"], [0.6, "#f4e2ca"], [1, "#dcc0a0"]], 236, 0, 368, 0)}"/>`,
    // timber beams
    `<path d="M224 512 L380 512 M236 480 L368 480 M296 446 L296 512 M248 512 L248 630 M352 512 L352 630" stroke="#7a4a32" stroke-width="5" opacity="0.75"/>`,
    `<path d="M300 512 L300 548" stroke="#7a4a32" stroke-width="5" opacity="0.6"/>`,
  );
  // roof
  s.add(
    `<path d="M202 452 L300 368 L398 452 Z" fill="${s.linAt([[0, "#ff9a8a"], [0.45, "#e8555a"], [1, "#b83044"]], 200, 0, 400, 0)}"/>`,
    `<path d="M202 452 L300 368" fill="none" stroke="#ffc4b0" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M300 368 L398 452" fill="none" stroke="#9a2638" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M232 436 C250 426 270 428 282 434 M258 410 C274 400 292 402 304 408 M300 408 C316 400 336 404 348 416 M330 388 C342 382 356 386 364 396 M320 432 C340 424 362 428 374 440" fill="none" stroke="#b02a3e" stroke-width="3.4" stroke-linecap="round" opacity="0.5"/>`,
    `<rect x="204" y="448" width="192" height="10" rx="5" fill="#8a3a44"/>`,
    // attic window
    `<circle cx="300" cy="428" r="15" fill="#ffe08a" filter="${s.glow(3, 1)}"/><circle cx="300" cy="428" r="15" fill="none" stroke="#8a4a32" stroke-width="4.4"/><path d="M300 413 L300 443 M285 428 L315 428" stroke="#8a4a32" stroke-width="3"/>`,
    // chimney + heart smoke
    `<rect x="340" y="366" width="24" height="48" fill="#3a2a5a"/><rect x="335" y="358" width="34" height="11" rx="4" fill="#5a4a8a"/>`,
    `<g opacity="0.75"><circle cx="352" cy="344" r="8" fill="#e8dcf8"/><circle cx="364" cy="326" r="10" fill="#e8dcf8"/></g>`,
  );
  s.add(`<g transform="rotate(10 380 308)" opacity="0.8"><path d="M0 8 C-2 2 -10 -2 -10 -8 C-10 -14 -4 -16 0 -10 C4 -16 10 -14 10 -8 C10 -2 2 2 0 8 Z" fill="#ffd6e0" transform="translate(384 306)"/></g>`);
  // shop windows, door, awning
  s.add(
    `<rect x="236" y="560" width="30" height="36" rx="5" fill="#ffe08a" filter="${s.glow(3, 1)}"/><rect x="236" y="560" width="30" height="36" rx="5" fill="none" stroke="#7a4a32" stroke-width="5"/><path d="M251 560 L251 596 M236 578 L266 578" stroke="#7a4a32" stroke-width="3"/>`,
    `<rect x="334" y="560" width="30" height="36" rx="5" fill="#ffe08a" filter="${s.glow(3, 1)}"/><rect x="334" y="560" width="30" height="36" rx="5" fill="none" stroke="#7a4a32" stroke-width="5"/><path d="M349 560 L349 596 M334 578 L364 578" stroke="#7a4a32" stroke-width="3"/>`,
    // flower boxes
    `<rect x="232" y="596" width="38" height="8" rx="3" fill="#8a5540"/><circle cx="240" cy="594" r="5" fill="#ff9fb8"/><circle cx="251" cy="591" r="5.4" fill="#ffd166"/><circle cx="262" cy="594" r="5" fill="#fff3dc"/>`,
    `<rect x="330" y="596" width="38" height="8" rx="3" fill="#8a5540"/><circle cx="338" cy="594" r="5" fill="#fff3dc"/><circle cx="349" cy="591" r="5.4" fill="#ff9fb8"/><circle cx="360" cy="594" r="5" fill="#ffd166"/>`,
    // door
    `<path d="M280 632 L280 580 A20 20 0 0 1 320 580 L320 632 Z" fill="${s.linAt([[0, "#3fb0aa"], [1, "#1f7a86"]], 280, 0, 320, 0)}"/>`,
    `<path d="M280 632 L280 580 A20 20 0 0 1 320 580 L320 632 Z" fill="none" stroke="#ffd166" stroke-width="4.4"/>`,
    `<circle cx="300" cy="584" r="8" fill="#ffe08a" filter="${s.glow(3, 1)}"/>`,
    star5(300, 606, 8, "#ffd166", 0.95, -90) + `<circle cx="314" cy="614" r="2.8" fill="#ffd166"/>`,
    `<rect x="270" y="632" width="60" height="9" rx="4" fill="#c9b8d8"/>`,
    // striped awning
    `<path d="M268 562 C276 542 324 542 332 562 Z" fill="#ef6f6c"/>`,
    `<path d="M280 562 C282 546 294 544 298 562 Z M304 562 C308 544 320 546 322 562 Z" fill="#fff3dc"/>`,
    `<path d="M268 562 Q278 572 288 562 Q298 572 308 562 Q318 572 328 562 Q334 568 332 562 L328 555 L272 555 Z" fill="#ef6f6c"/>`,
  );
  // hanging sign with envelope emblem
  s.add(
    strokePath("M224 540 L188 540", "#7a4a32", 5),
    `<path d="M196 540 L196 552 M212 540 L212 552" stroke="#c9a878" stroke-width="3"/>`,
    `<rect x="176" y="552" width="56" height="36" rx="8" fill="#7a4a32"/><rect x="180" y="556" width="48" height="28" rx="5" fill="#fff3dc"/>`,
    envelope(204, 570, 28, "#ffd6c8", "#c96a5a", 0, "#ef5f7a"),
  );
  // lantern posts
  s.add(
    strokePath("M244 640 L244 606", "#3a2a5a", 5), s.halo(244, 598, 30, "#ffcf6b", 0.55, 0.4), `<rect x="236" y="588" width="16" height="20" rx="5" fill="#ffe08a" filter="${s.glow(3, 1)}"/><path d="M232 588 L256 588 L252 580 L236 580 Z" fill="#3a2a5a"/>`,
    strokePath("M356 640 L356 606", "#3a2a5a", 5), s.halo(356, 598, 30, "#ffcf6b", 0.55, 0.4), `<rect x="348" y="588" width="16" height="20" rx="5" fill="#ffe08a" filter="${s.glow(3, 1)}"/><path d="M344 588 L368 588 L364 580 L348 580 Z" fill="#3a2a5a"/>`,
  );
  // pillar postbox
  s.add(
    `<ellipse cx="164" cy="630" rx="26" ry="7" fill="#6a5ab0" opacity="0.4"/>`,
    `<rect x="148" y="580" width="32" height="50" rx="10" fill="${s.linAt([[0, "#ff7b6b"], [0.5, "#e5484a"], [1, "#b22f3e"]], 148, 0, 180, 0)}"/>`,
    `<path d="M146 584 C148 562 180 562 182 584 Z" fill="#d93a44"/><circle cx="164" cy="562" r="5" fill="#ffd166"/>`,
    `<rect x="155" y="592" width="18" height="6" rx="3" fill="#3a1420"/>`,
    `<rect x="154" y="606" width="20" height="12" rx="3" fill="#ffe08a"/><path d="M164 608 l2 4 l4 0 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 0 Z" fill="#c9303a"/>`,
    `<rect x="144" y="628" width="40" height="8" rx="4" fill="#8a2434"/>`,
  );
  // parcels, mail sack & letters
  s.add(
    `<g transform="translate(394 622)"><rect x="-24" y="-22" width="40" height="30" rx="5" fill="#e8b06a"/><path d="M-4 -22 L-4 8 M-24 -8 L16 -8" stroke="#c9443a" stroke-width="5"/><rect x="-8" y="-36" width="34" height="20" rx="4" fill="#8fd0d8"/><path d="M9 -36 L9 -16" stroke="#fff3dc" stroke-width="5"/></g>`,
    `<g transform="translate(354 620)"><path d="M-22 -16 C-22 -34 22 -34 22 -16 L26 14 C12 22 -12 22 -26 14 Z" fill="#fff3dc"/><path d="M-14 -24 L-8 -36 L2 -26 L10 -38 L18 -24 Z" fill="#ffe6c4"/><rect x="-14" y="-6" width="20" height="14" rx="3" fill="#ffd6c8" transform="rotate(-12 -4 1)"/><circle cx="0" cy="10" r="7" fill="#ef6f6c"/><path d="M-14 -16 C-4 -8 8 -8 16 -16" fill="none" stroke="#c98a3a" stroke-width="3"/></g>`,
    `<g transform="translate(428 634)"><rect x="-15" y="-11" width="30" height="20" rx="3" fill="#fff6e6" transform="rotate(-10 0 0)"/><path d="M-14 -9 L0 2 L14 -10" fill="none" stroke="#c98a3a" stroke-width="2.6" transform="rotate(-10 0 0)"/><circle cx="0" cy="1" r="3.4" fill="#ef5f7a"/></g>`,
  );

  // GEESE & GLOWING LETTERS
  const glowLetter = s.glow(4, 2);
  // paths/trails for letters
  s.add(dust(4243, 40, [420, 300], [560, 80], 46, ["#ffe9a8", "#fff6dc", "#ffd1e0"], { rMax: 2.8, sparkle: 0.36 }));
  s.add(dust(4244, 26, [200, 280], [40, 180], 40, ["#ffe9a8", "#fff6dc"], { rMax: 2.6, sparkle: 0.3 }));
  // geese
  s.add(s.halo(250, 130, 46, "#ffcf6b", 0.3, 0.4));
  s.add(goose(250, 130, 0.52, -1, -6, true, glowLetter));
  s.add(goose(86, 400, 0.7, 1, 5, true, glowLetter));
  s.add(goose(520, 418, 0.76, -1, -4, true, glowLetter));
  s.add(s.halo(140, 208, 70, "#ffcf6b", 0.35, 0.4), s.halo(438, 262, 80, "#ffcf6b", 0.35, 0.4));
  s.add(goose(140, 206, 0.95, 1, 6, true, glowLetter));
  s.add(goose(438, 262, 1.06, -1, -8, true, glowLetter));
  // perched geese on the roof & cloud sorting mail
  s.add(goose(262, 414, 0.5, 1, 12, false));
  s.add(goose(470, 622, 0.64, -1, 0, false));
  s.add(`<g transform="translate(492 618) rotate(8)"><rect x="-12" y="-9" width="24" height="17" rx="3" fill="#fff6e6"/><path d="M-11 -8 L0 1 L11 -8" fill="none" stroke="#c98a3a" stroke-width="2.4"/><circle cx="0" cy="1" r="3" fill="#ef5f7a"/></g>`);

  // floating glowing letters drifting out
  s.add(s.halo(552, 196, 30, "#ffcf6b", 0.5, 0.4), s.halo(92, 302, 28, "#ffcf6b", 0.5, 0.4), s.halo(352, 170, 24, "#ffcf6b", 0.45, 0.4), s.halo(516, 512, 24, "#ffcf6b", 0.42, 0.4));
  s.add(`<g filter="${glowLetter}">${envelope(552, 196, 34, "#fff6e6", "#c98a3a", -16, "#ef5f7a")}${envelope(92, 302, 30, "#fff6e6", "#c98a3a", 18, "#ef5f7a")}${envelope(352, 170, 26, "#fff6e6", "#c98a3a", 8, "#ef5f7a")}${envelope(516, 512, 26, "#fff6e6", "#c98a3a", -10, "#ef5f7a")}</g>`);

  // foreground cloud sea
  s.add(cloudBank(754, 18, 220, "#d8c8f4", 0.5, 820, 0.92), cloudBank(784, 14, 180, "#f6e8fa", 1.7, 820, 0.94));
  s.add(cloud(84, 794, 250, "#f4e8fc", 0.96), cloud(520, 798, 250, "#e6d6f8", 0.95), cloud(320, 792, 150, "#fff3fa", 0.55));
  s.add(cloud(70, 776, 140, "#ffffff", 0.4), cloud(544, 780, 130, "#fff6fc", 0.4));
  s.add(`<g opacity="0.85">${heart(402, 322, 9, "#ffb3c8")}</g>`);
  s.add(sparkle(180, 120, 8, "#fff6dc", 0.95), sparkle(360, 120, 7, "#ffe9a8", 0.9), sparkle(578, 330, 7, "#fff", 0.9), sparkle(44, 520, 6, "#ffe9a8", 0.85), sparkle(232, 330, 6, "#ffd1e0", 0.85), sparkle(430, 460, 7, "#fff6dc", 0.85));
  s.vignette(0.36, "#050822");
}

export const scenesF: Array<(s: Scene) => void> = [card36, card37, card38, card39, card40, card41, card42];
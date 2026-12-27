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
/* 29 — The Great Wave's Gift                                          */
/* ================================================================== */

function foamBlob(x: number, y: number, s: number, rot: number): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})">` +
    `<path d="M0 0 C-16 -8 -16 -28 0 -32 C6 -44 28 -44 34 -30 C50 -28 54 -8 40 0 C30 10 12 10 0 0 Z" fill="#fff6e8"/>` +
    `<circle cx="20" cy="-18" r="7" fill="#bfe8e8" opacity="0.7"/><circle cx="5" cy="-12" r="4" fill="#8fd0d8" opacity="0.6"/>` +
    `</g>`
  );
}

export function card29(s: Scene): void {
  const sky = s.lin([
    [0, "#1c2260"],
    [0.28, "#3f3382"],
    [0.52, "#84488a"],
    [0.72, "#e0756e"],
    [0.88, "#ffb46a"],
    [1, "#ffe0a0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(2929, 40, [0, 0, 600, 280], ["#fff7d6", "#ffe9a8", "#ffd1dc"], { rMax: 1.9, sparkle: 0.2, sparkleR: 6 }));
  // dawn sun at the horizon
  s.add(s.halo(420, 470, 190, "#fff0b0", 0.7, 0.32));
  s.add(`<circle cx="420" cy="466" r="58" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe08a"], [1, "#ffb35c"]], 420, 466, 60)}" filter="${s.glow(10, 2)}"/>`);
  s.add(cloud(118, 196, 210, "#9a5a9e", 0.5), cloud(440, 130, 190, "#7a4a94", 0.45), cloud(500, 290, 190, "#ffb09a", 0.55), cloud(150, 336, 170, "#d97a94", 0.45), cloud(380, 380, 150, "#ffd0a8", 0.6));
  s.add(gull(160, 120, 0.7, "#ffe6d0", 0.85, 3), gull(206, 100, 0.5, "#ffe6d0", 0.8, 3), gull(520, 180, 0.6, "#ffe6d0", 0.8, 3));

  // distant sea
  s.add(`<rect x="0" y="470" width="600" height="330" fill="${s.lin([[0, "#4a5a9e"], [0.25, "#2a4484"], [0.6, "#183668"], [1, "#0f2850"]])}"/>`);
  s.add(`<rect x="0" y="468" width="600" height="5" fill="#ffe9b8" opacity="0.65"/>`);
  const refl = s.lin([[0, "#ffe6a0", 0.8], [1, "#ffb86b", 0.08]]);
  for (const [x, y, rx, ry, o] of [[420, 484, 54, 3.4, 0.8], [424, 500, 38, 3.6, 0.7], [416, 520, 62, 4.4, 0.6], [420, 544, 34, 4, 0.5], [414, 574, 48, 5, 0.36]] as const) {
    s.add(ellipse(x, y, rx, ry, refl, `opacity="${o}"`));
  }
  s.add(strokePath("M330 492 Q360 486 390 492 M450 508 Q486 502 520 508 M300 530 Q340 523 380 530 M470 548 Q510 541 548 548", "#9fb6e8", 3, 'opacity="0.45"'));

  // THE GREAT WAVE
  const waveD =
    "M-20 800 L-20 520 C0 420 30 300 80 210 C110 150 170 112 230 124 C290 136 330 190 330 252 C330 292 300 322 262 326 C282 300 282 266 258 246 C232 228 196 246 184 286 C172 330 200 372 246 392 C300 416 356 452 392 520 C350 500 300 486 250 496 C200 506 170 540 160 600 L170 800 Z";
  s.add(s.halo(210, 300, 290, "#3fb0d8", 0.25, 0.45));
  s.add(`<path d="${waveD}" fill="${s.linAt([[0, "#3f9ab4"], [0.25, "#1f6494"], [0.6, "#143f78"], [1, "#0b2250"]], 60, 140, 260, 760)}"/>`);
  const waveClip = s.clipRaw(`<path d="${waveD}"/>`);
  s.add(`<g clip-path="${waveClip}">`);
  s.add(
    strokePath("M-10 520 C20 430 50 320 96 236", "#7fdce0", 9, 'opacity="0.4"'),
    strokePath("M14 566 C40 474 72 382 112 302", "#5fc4d8", 6, 'opacity="0.32"'),
    strokePath("M60 252 C92 182 142 138 200 132", "#9fe6e8", 9, 'opacity="0.45"'),
    strokePath("M206 138 C266 154 302 198 306 254", "#9fe6e8", 9, 'opacity="0.42"'),
    strokePath("M180 296 C170 342 198 380 248 400 C300 422 350 458 386 520", "#8fe0e0", 7, 'opacity="0.4"'),
    strokePath("M-20 640 C40 560 100 536 168 566", "#0a1c48", 10, 'opacity="0.5"'),
    strokePath("M-20 720 C60 644 132 626 204 664", "#0a1c48", 10, 'opacity="0.55"'),
    strokePath("M-20 780 C60 700 140 686 220 726", "#081a40", 12, 'opacity="0.6"'),
  );
  // darker inner barrel
  s.add(`<path d="M262 326 C282 300 282 266 258 246 C232 228 196 246 184 286 C176 316 188 350 214 372 C204 340 208 306 228 284 C246 264 272 274 280 300 Z" fill="#0a2452" opacity="0.45"/>`);
  s.add(`</g>`);
  // continuous foam cap along the crest and lip
  s.add(
    strokePath("M74 218 C104 152 166 110 232 122 C290 134 332 186 332 252 C332 294 300 324 262 330", "#fff6e8", 30),
    strokePath("M78 214 C108 154 168 116 230 128", "#d6f2f2", 9, 'opacity="0.8"'),
    // foam claws hanging from the lip
    `<path d="M300 300 C286 306 276 320 270 340 C284 334 296 326 310 314 Z" fill="#fff6e8"/>`,
    `<path d="M326 268 C324 288 314 306 300 320 C310 300 314 286 314 270 Z" fill="#fff6e8"/>`,
    `<path d="M318 218 C334 224 344 236 346 252 C336 240 326 232 314 228 Z" fill="#fff6e8"/>`,
  );
  // foam puffs along the crest and lip
  for (const [fx, fy, fs, fr] of [
    [80, 206, 0.95, -44],
    [114, 158, 1.06, -28],
    [156, 126, 1.14, -12],
    [206, 108, 1.2, 4],
    [252, 120, 1.04, 24],
    [290, 150, 0.9, 40],
    [316, 190, 0.84, 56],
    [324, 234, 0.74, 74],
    [312, 276, 0.68, 96],
    [290, 306, 0.6, 116],
    [262, 322, 0.5, 138],
  ] as const) {
    s.add(foamBlob(fx, fy, fs, fr));
  }
  // spray droplets
  s.add(scatter(2930, 34, [52, 86, 430, 350], ["#fff6e8", "#bfe8f0", "#ffe9c8"], 2, 6.4, 0.55, 0.95));
  s.add(sparkle(350, 260, 8, "#fff6e8", 0.9), sparkle(386, 214, 6, "#bfe8f0", 0.85), sparkle(302, 344, 6, "#fff", 0.85));

  // tiny island tucked below the curling wave
  s.add(s.halo(464, 630, 130, "#ffd98a", 0.28, 0.4));
  s.add(`<path d="M336 664 C366 614 470 600 544 636 C560 646 572 662 578 678 C520 696 396 694 336 664 Z" fill="${s.linAt([[0, "#ffe9b8"], [0.5, "#f6cc8a"], [1, "#d9985a"]], 340, 610, 560, 690)}"/>`);
  s.add(`<path d="M362 646 C392 608 470 598 530 624 C488 614 416 618 362 646 Z" fill="#6fb07a"/>`);
  s.add(`<path d="M356 668 C400 684 500 688 560 674" fill="none" stroke="#fff0c8" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`);
  // palms
  for (const [px, py, lean] of [[414, 610, -18], [512, 604, 20]] as const) {
    s.add(
      strokePath(`M${px} ${py + 34} C${px + lean * 0.3} ${py} ${px + lean * 0.8} ${py - 34} ${px + lean} ${py - 62}`, "#8a5a3a", 8),
      `<path d="M${px + lean} ${py - 62} C${px + lean - 34} ${py - 82} ${px + lean - 54} ${py - 66} ${px + lean - 62} ${py - 52} C${px + lean - 42} ${py - 60} ${px + lean - 20} ${py - 56} ${px + lean - 4} ${py - 50} Z" fill="#2f9a6a"/>`,
      `<path d="M${px + lean} ${py - 62} C${px + lean + 10} ${py - 88} ${px + lean + 38} ${py - 86} ${px + lean + 54} ${py - 70} C${px + lean + 34} ${py - 72} ${px + lean + 14} ${py - 66} ${px + lean + 4} ${py - 54} Z" fill="#3fae78"/>`,
      `<path d="M${px + lean} ${py - 62} C${px + lean + 22} ${py - 62} ${px + lean + 40} ${py - 48} ${px + lean + 44} ${py - 32} C${px + lean + 28} ${py - 44} ${px + lean + 12} ${py - 50} ${px + lean} ${py - 52} Z" fill="#2a8a62"/>`,
      `<path d="M${px + lean} ${py - 62} C${px + lean - 20} ${py - 58} ${px + lean - 36} ${py - 44} ${px + lean - 40} ${py - 30} C${px + lean - 24} ${py - 42} ${px + lean - 10} ${py - 48} ${px + lean} ${py - 50} Z" fill="#3fae78"/>`,
      `<circle cx="${px + lean - 6}" cy="${py - 56}" r="5" fill="#c9852a"/><circle cx="${px + lean + 6}" cy="${py - 56}" r="5" fill="#c9852a"/>`,
    );
  }
  // tiny hut
  s.add(`<rect x="452" y="592" width="34" height="24" fill="#fff0d8"/><path d="M446 592 L469 570 L492 592 Z" fill="#e8554a"/><rect x="462" y="600" width="10" height="16" fill="#7a4a3a"/><rect x="454" y="596" width="6" height="7" fill="#ffd166"/>`);
  // waves around the island
  s.add(
    `<path d="M318 690 C336 668 372 660 398 676 C382 680 366 690 358 702 C346 692 332 688 318 690 Z" fill="#1a5a86"/>`,
    strokePath("M330 684 C346 670 370 666 388 676", "#fff6e8", 4.5, 'opacity="0.85"'),
    `<path d="M560 696 C572 676 590 668 606 674 L606 704 C590 696 576 696 560 696 Z" fill="#1a5a86"/>`,
    strokePath("M566 690 C578 678 590 674 602 678", "#fff6e8", 4, 'opacity="0.8"'),
  );

  // foreground shore with the gift
  s.add(`<path d="M0 800 L0 772 C120 746 250 764 380 744 C470 730 548 738 600 722 L600 800 Z" fill="${s.linAt([[0, "#fff0c8"], [0.45, "#f6d290"], [1, "#dba262"]], 0, 724, 0, 800)}"/>`);
  s.add(strokePath("M0 772 C120 746 250 764 380 744 C470 730 548 738 600 722", "#fffaf0", 9, 'opacity="0.9"'));
  s.add(strokePath("M0 784 C120 760 250 776 380 756 C470 742 548 750 600 736", "#bfe6e6", 4, 'opacity="0.6"'));
  // wet sand sheen
  s.add(ellipse(280, 782, 140, 12, "#ffe9c0", 'opacity="0.55"'), ellipse(500, 772, 90, 9, "#ffe9c0", 'opacity="0.5"'));

  // open clam shell with glowing pearl
  s.add(s.halo(414, 720, 130, "#ffe6f0", 0.5, 0.4));
  s.add(
    `<path d="M336 744 C344 704 476 698 494 740 C456 756 378 756 336 744 Z" fill="${s.linAt([[0, "#ffd0d8"], [1, "#e89ab0"]], 336, 710, 494, 750)}"/>`,
    `<path d="M344 744 C356 712 372 722 386 748 M406 742 C410 714 420 714 424 744 M470 742 C454 714 438 724 430 746" fill="none" stroke="#c96a8a" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M348 726 C360 682 434 664 476 690 C470 720 404 736 348 726 Z" fill="${s.linAt([[0, "#fff0f4"], [1, "#ffc0d0"]], 350, 670, 470, 730)}"/>`,
    `<path d="M360 720 C376 690 400 682 420 682 M392 724 C404 694 430 678 456 686 M426 724 C436 704 454 694 470 700" fill="none" stroke="#e89ab0" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  );
  // big pearl
  s.add(s.halo(412, 708, 72, "#fff6ff", 0.75, 0.35));
  s.add(`<circle cx="412" cy="704" r="27" fill="${s.radAt([[0, "#ffffff"], [0.45, "#ffe6f2"], [0.8, "#d6c4f6"], [1, "#a8c8ec"]], 402, 693, 38)}" filter="${s.glow(5, 1)}"/>`);
  s.add(`<ellipse cx="403" cy="694" rx="8" ry="5" fill="#fff" opacity="0.85" transform="rotate(-30 403 694)"/>`, `<ellipse cx="404" cy="720" rx="15" ry="6" fill="#d6c8f8" opacity="0.55" transform="rotate(-20 404 720)"/>`, sparkle(436, 686, 7, "#fff", 0.95));
  // scattered pearls
  for (const [px, py, pr] of [[352, 752, 9], [462, 748, 10], [500, 760, 7], [320, 760, 8], [532, 742, 6], [382, 764, 6], [434, 770, 5]] as const) {
    s.add(s.halo(px, py, pr * 2.6, "#fff0fa", 0.5, 0.4), `<circle cx="${px}" cy="${py}" r="${pr}" fill="${s.radAt([[0, "#ffffff"], [0.55, "#f6e6ff"], [1, "#c0b0e8"]], px - pr * 0.3, py - pr * 0.35, pr * 1.5)}"/>`);
  }
  // gift fish on the shore
  s.add(
    fish(156, 750, 98, "#ff7b6b", "#ffd166", { belly: "#ffe6c4", rot: 14 }),
    fish(248, 776, 78, "#ffd166", "#f2705b", { belly: "#fff3cf", rot: -16, flip: -1 }),
    fish(554, 754, 74, "#3fb8c8", "#ffd166", { belly: "#e6fbf8", rot: 18, flip: -1 }),
    fish(118, 706, 46, "#8fe0f0", "#3a8ab8", { belly: "#ffffff", rot: -40 }),
  );
  // splashes & sparkles
  s.add(
    strokePath("M84 730 Q94 714 104 730 M100 734 Q108 722 118 730", "#e6fbf8", 3, 'opacity="0.75"'),
    dot(80, 720, 3.4, "#e6fbf8", 0.85), dot(122, 712, 2.8, "#e6fbf8", 0.8),
    star5(296, 752, 15, "#ff9f8a", 0.95, -80, 0.5) + star5(296, 752, 6, "#ffc4b0", 0.9, -80, 0.5),
    sparkle(380, 690, 8, "#fff6ff", 0.95), sparkle(452, 672, 7, "#ffe9a8", 0.9), sparkle(210, 728, 7, "#fff6dc", 0.9), sparkle(540, 716, 6, "#ffe9a8", 0.85), sparkle(140, 676, 6, "#fff", 0.85),
  );
  s.add(dust(2931, 24, [360, 700], [520, 620], 44, ["#fff6ff", "#ffe9a8", "#ffd1e8"], { rMax: 2.8, sparkle: 0.35 }));
  // foreground dark wave corner
  s.add(`<path d="M-10 800 C8 758 44 740 84 748 C58 760 42 778 38 800 Z" fill="#0c2a56"/>`, strokePath("M0 782 C14 758 42 746 68 750", "#9fe0e8", 4, 'opacity="0.7"'));
  s.vignette(0.3, "#120c38");
}

/* ================================================================== */
/* 30 — Puppet's Dream                                                 */
/* ================================================================== */

export function card30(s: Scene): void {
  const bg = s.lin([
    [0, "#100b22"],
    [0.4, "#261332"],
    [0.75, "#341a38"],
    [1, "#160d24"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(3030, 44, [0, 0, 600, 800], ["#ffe9a8", "#fff3cf", "#d8c8ff"], { rMax: 1.9, sparkle: 0.25, sparkleR: 6, oMax: 0.75 }));
  s.add(s.halo(300, 380, 330, "#ffb86b", 0.18, 0.5));

  // TOY THEATRE BOOTH
  const boothD = "M34 800 L34 250 C34 150 128 84 300 84 C472 84 566 150 566 250 L566 800 Z";
  s.add(`<path d="${boothD}" fill="${s.linAt([[0, "#4a2440"], [0.45, "#341a34"], [1, "#1f1028"]], 0, 80, 0, 800)}"/>`);
  s.add(`<path d="${boothD}" fill="none" stroke="#ffd166" stroke-width="7"/>`);
  s.add(`<path d="M52 800 L52 254 C52 162 140 102 300 102 C460 102 548 162 548 254 L548 800" fill="none" stroke="#c98a3c" stroke-width="4" opacity="0.65"/>`);
  // crest at top
  s.add(s.halo(300, 70, 90, "#ffe08a", 0.45, 0.35), star5(300, 64, 30, "#ffd166", 1, -90) + `<circle cx="300" cy="64" r="10" fill="#fff3c4"/>`);
  s.add(
    `<path d="M220 96 C232 64 262 52 300 86 C338 52 368 64 380 96 Z" fill="#c9284a"/>`,
    `<path d="M190 128 C200 100 222 88 246 96" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/><path d="M410 128 C400 100 378 88 354 96" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>`,
    `<circle cx="204" cy="146" r="7" fill="#ffe08a"/><circle cx="396" cy="146" r="7" fill="#ffe08a"/><circle cx="256" cy="104" r="5" fill="#ff9fb8"/><circle cx="344" cy="104" r="5" fill="#ff9fb8"/>`,
  );
  // painted stars on frame
  for (const [sx, sy, ss] of [[68, 300, 6], [70, 470, 5], [530, 320, 6], [532, 500, 5], [86, 636, 5], [516, 650, 5]] as const) {
    s.add(sparkle(sx, sy, ss, "#ffd166", 0.75));
  }

  // inner stage opening
  const openD = "M96 800 L96 320 C96 222 182 164 300 164 C418 164 504 222 504 320 L504 800 Z";
  s.add(`<path d="${openD}" fill="${s.linAt([[0, "#1a1238"], [0.5, "#2a1a4a"], [1, "#3a2040"]], 0, 160, 0, 800)}"/>`);
  s.add(`<path d="${openD}" fill="none" stroke="#c98a3c" stroke-width="6"/>`);

  // DREAM BUBBLE with the grand stage
  const bx = 300, by = 352, br = 152;
  s.add(s.halo(bx, by, 220, "#b8a8ff", 0.45, 0.45));
  s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="${s.radAt([[0, "#3a4a9e"], [0.45, "#4a2f88"], [0.8, "#2a1a5c"], [1, "#1a1240"]], bx - 30, by - 50, 200)}"/>`);
  const bubClip = s.clipRaw(`<circle cx="${bx}" cy="${by}" r="${br - 7}"/>`);
  s.add(`<g clip-path="${bubClip}">`);
  // dreamy backdrop: radiant spotlight & curtains
  s.add(starfield(3031, 26, [bx - 140, by - 140, bx + 140, by + 60], ["#fff3cf", "#ffe9a8", "#ffd1f0"], { rMax: 1.8, sparkle: 0.3, sparkleR: 5 }));
  s.add(`<path d="M300 196 L182 452 L418 452 Z" fill="${s.linAt([[0, "#fff3cf", 0.8], [0.6, "#ffe08a", 0.3], [1, "#ffe08a", 0]], 300, 200, 300, 452)}"/>`);
  s.add(s.halo(300, 300, 110, "#fff3cf", 0.5, 0.35));
  // grand curtains
  s.add(
    `<path d="M148 200 L148 480 L214 480 C206 420 190 350 178 200 Z" fill="#c9284a"/>`,
    `<path d="M452 200 L452 480 L386 480 C394 420 410 350 422 200 Z" fill="#b82244"/>`,
    `<path d="M148 200 C196 226 404 226 452 200 L452 238 C404 262 196 262 148 238 Z" fill="#e0305a"/>`,
    `<path d="M154 206 C200 230 400 230 446 206" fill="none" stroke="#ffd166" stroke-width="5"/>`,
    `<path d="M170 238 C178 310 190 390 204 470 M430 238 C422 310 410 390 396 470" fill="none" stroke="#8a1434" stroke-width="3.4" opacity="0.6"/>`,
    `<path d="M164 470 L204 470 L200 486 L170 486 Z" fill="#ffd166"/><path d="M436 470 L396 470 L400 486 L430 486 Z" fill="#ffd166"/>`,
  );
  // grand stage floor & footlights
  s.add(`<rect x="150" y="446" width="300" height="60" fill="${s.linAt([[0, "#8a5638"], [1, "#4a2a3a"]], 0, 446, 0, 500)}"/>`);
  s.add(`<path d="M150 446 L450 446" stroke="#ffd166" stroke-width="5"/>`);
  // dancing puppet (free, no strings!)
  const dancer = `<g transform="translate(300 438)">` +
    // shadow
    `<ellipse cx="2" cy="4" rx="42" ry="7" fill="#1a0c26" opacity="0.55"/>` +
    // back leg extended left
    `<path d="M-10 -26 C-34 -18 -56 -12 -72 -8" fill="none" stroke="#2a6a8a" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M-74 -8 C-84 -16 -94 -14 -98 -4 C-88 2 -78 2 -70 0 Z" fill="#8a3a4a"/>` +
    // front leg raised right
    `<path d="M6 -26 C28 -34 50 -34 66 -24 C76 -18 78 -6 70 2" fill="none" stroke="#2f7a98" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M68 -4 C80 -8 90 -2 92 8 C80 12 70 10 64 6 Z" fill="#8a3a4a"/>` +
    // body: cream shirt + coral vest
    `<path d="M-22 -64 C-10 -74 14 -74 26 -62 L22 -20 C10 -12 -10 -12 -22 -20 Z" fill="#fff1dc"/>` +
    `<path d="M-20 -64 C-8 -72 12 -72 24 -62 L20 -30 C8 -24 -8 -24 -18 -30 Z" fill="#ef6f6c"/>` +
    `<path d="M-14 -56 L0 -40 L14 -56" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>` +
    // arms raised
    `<path d="M-20 -60 C-40 -76 -52 -96 -56 -116" fill="none" stroke="#fff1dc" stroke-width="12" stroke-linecap="round"/><circle cx="-57" cy="-120" r="8" fill="#f4c88a"/>` +
    `<path d="M24 -60 C42 -80 54 -100 58 -122" fill="none" stroke="#fff1dc" stroke-width="12" stroke-linecap="round"/><circle cx="59" cy="-126" r="8" fill="#f4c88a"/>` +
    // joints
    `<circle cx="-18" cy="-22" r="4.5" fill="#c9852a"/><circle cx="14" cy="-24" r="4.5" fill="#c9852a"/>` +
    // head
    `<circle cx="2" cy="-94" r="23" fill="#f8d09a"/>` +
    `<path d="M-20 -98 C-22 -120 -2 -128 18 -120 C30 -114 32 -100 26 -92 C16 -104 -4 -108 -22 -98 Z" fill="#5a3222"/>` +
    `<circle cx="-14" cy="-80" r="9" fill="#5a3222"/><circle cx="18" cy="-84" r="9" fill="#5a3222"/>` +
    `<path d="M-8 -96 Q-2 -101 4 -96 M10 -98 Q15 -102 20 -97" fill="none" stroke="#3a2238" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M-4 -86 Q4 -78 12 -86" fill="none" stroke="#a84a48" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="-12" cy="-88" r="4.6" fill="#ff8f7a" opacity="0.55"/><circle cx="18" cy="-90" r="4.4" fill="#ff8f7a" opacity="0.5"/>` +
    // tiny crown of stars / feather cap
    `<path d="M-16 -114 L-22 -134 L-6 -122 L4 -140 L12 -122 L26 -132 L20 -112 Z" fill="#ffd166"/>` +
    `<circle cx="4" cy="-140" r="4" fill="#fff3c4"/>` +
    `</g>`;
  s.add(dancer);
  // audience silhouettes along the bottom of the bubble
  s.add(`<g fill="#140c2c" opacity="0.9">` + [162, 190, 222, 256, 294, 330, 362, 396, 428].map((x, i) => `<circle cx="${x}" cy="494" r="13"/><path d="M${x - 18} 526 C${x - 16} 506 ${x + 16} 506 ${x + 18} 526 Z"/>`).join("") + `</g>`);
  // sparkles & streamers in the dream
  s.add(
    `<path d="M206 330 C228 316 250 322 262 336" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 8"/>`,
    `<path d="M336 336 C352 318 380 314 398 326" fill="none" stroke="#ff9fb8" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 8"/>`,
  );
  s.add(note(234, 286, 0.6, "#ffe08a", { type: "eighth", rot: -12 }), note(372, 274, 0.58, "#ffd1f0", { type: "beamed", rot: 10 }), sparkle(222, 346, 7, "#fff6dc", 0.95), sparkle(390, 336, 7, "#ffe9a8", 0.95), sparkle(344, 222, 6, "#fff", 0.9), sparkle(252, 232, 5, "#ffd1f0", 0.85));
  s.add(`</g>`);
  // dream bubble rim
  s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="none" stroke="#d8c8ff" stroke-width="6" opacity="0.8"/>`);
  s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="none" stroke="#fff3ff" stroke-width="2.4" opacity="0.65" stroke-dasharray="2 12"/>`);
  s.add(strokePath("M176 300 C196 242 250 208 310 204", "#ffffff", 9, 'opacity="0.5"'));
  // trailing dream bubbles from the sleeping puppet
  s.add(s.halo(248, 616, 30, "#d8c8ff", 0.4, 0.4), `<circle cx="252" cy="608" r="15" fill="#bfb0ff" opacity="0.5" stroke="#fff3ff" stroke-width="2.4"/>`, `<circle cx="270" cy="566" r="10" fill="#d8c8ff" opacity="0.55" stroke="#fff3ff" stroke-width="2"/>`, `<circle cx="228" cy="574" r="6" fill="#ffd1f0" opacity="0.55"/>`, `<circle cx="244" cy="532" r="13" fill="#c9b8ff" opacity="0.6" stroke="#fff3ff" stroke-width="2"/>`, `<circle cx="212" cy="640" r="5" fill="#bfb0ff" opacity="0.6"/>`);

  // stage curtains inside the toy theatre
  s.add(
    `<path d="M90 318 L90 800 L156 800 C150 700 138 560 126 420 C118 360 106 332 90 318 Z" fill="#b82244"/>`,
    `<path d="M510 318 L510 800 L444 800 C450 700 462 560 474 420 C482 360 494 332 510 318 Z" fill="#a81c3e"/>`,
    `<path d="M90 318 C182 366 418 366 510 318 L510 360 C418 404 182 404 90 360 Z" fill="#d92a50"/>`,
    `<path d="M98 330 C186 372 414 372 502 330" fill="none" stroke="#ffd166" stroke-width="6"/>`,
    `<path d="M116 356 C122 372 120 388 126 404 M148 362 C156 380 150 398 156 414 M192 368 C196 386 190 402 194 418 M250 372 C252 388 248 402 250 418 M300 374 L300 420 M350 372 C348 388 352 402 350 418 M408 368 C404 386 410 402 406 418 M452 362 C444 380 450 398 444 414 M484 356 C478 372 480 388 474 404" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    `<circle cx="127" cy="420" r="14" fill="#ffd166"/><circle cx="473" cy="420" r="14" fill="#ffd166"/>`,
  );
  // stage floor
  s.add(`<rect x="100" y="716" width="400" height="86" fill="${s.linAt([[0, "#c9854a"], [0.4, "#9a5a34"], [1, "#5a2f24"]], 0, 716, 0, 802)}"/>`);
  s.add(`<path d="M100 716 L500 716" stroke="#ffd166" stroke-width="5"/>`);
  s.add(`<path d="M100 744 L500 744 M100 774 L500 774 M210 718 L170 800 M300 718 L300 800 M390 718 L430 800" stroke="#5a2f24" stroke-width="3" opacity="0.5"/>`);

  // warm spotlight on the sleeping puppet
  s.add(lightShaft(s, [[470, 250], [250, 690], [420, 710]], "#ffe6a8", 0.2, 12));
  s.add(ellipse(300, 760, 150, 26, "#ffe08a", 'opacity="0.22" filter="' + s.blur(8) + '"'));

  // SLEEPING MARIONETTE (slumped against a little trunk)
  s.add(s.halo(300, 720, 130, "#ffcf7b", 0.3, 0.4));
  // toy trunk prop
  s.add(`<rect x="356" y="694" width="86" height="62" rx="8" fill="#5a3a6a"/><rect x="352" y="686" width="94" height="18" rx="8" fill="#7a5090"/><path d="M360 716 L438 716 M360 736 L438 736" stroke="#ffd166" stroke-width="5" opacity="0.8"/><rect x="392" y="708" width="14" height="16" rx="3" fill="#ffd166"/>`);
  const puppet =
    `<g transform="translate(292 748)">` +
      // shadow
      `<ellipse cx="0" cy="2" rx="74" ry="12" fill="#2a1424" opacity="0.55"/>` +
      // legs sprawled (jointed wood)
      `<path d="M-8 -14 C-34 -4 -58 2 -84 6" fill="none" stroke="#2a7a8a" stroke-width="18" stroke-linecap="round"/>` +
      `<circle cx="-34" cy="-4" r="6" fill="#c9852a"/>` +
      `<path d="M-86 6 C-102 0 -116 4 -124 16 C-110 22 -94 20 -82 16 Z" fill="#8a3a4a"/>` +
      `<path d="M10 -12 C38 -8 64 -2 86 6" fill="none" stroke="#2f8a9a" stroke-width="18" stroke-linecap="round"/>` +
      `<circle cx="42" cy="-1" r="6" fill="#c9852a"/>` +
      `<path d="M84 4 C100 2 116 8 122 20 C106 24 92 20 80 14 Z" fill="#8a3a4a"/>` +
      // torso leaning right
      `<g transform="rotate(10)">` +
      `<path d="M-34 -72 C-24 -84 14 -86 30 -72 L30 -10 C14 0 -22 0 -36 -12 Z" fill="#fff1dc"/>` +
      `<path d="M-32 -70 C-20 -80 12 -80 28 -70 L26 -34 C10 -26 -12 -26 -28 -36 Z" fill="#ef6f6c"/>` +
      `<path d="M-22 -60 L0 -42 L22 -60" fill="none" stroke="#ffd166" stroke-width="4.4" stroke-linecap="round"/>` +
      `<circle cx="-11" cy="-50" r="3.4" fill="#ffd166"/><circle cx="11" cy="-50" r="3.4" fill="#ffd166"/>` +
      // arms limp
      `<path d="M-32 -66 C-56 -58 -74 -44 -86 -26" fill="none" stroke="#fff1dc" stroke-width="16" stroke-linecap="round"/><circle cx="-88" cy="-23" r="9" fill="#f4c88a"/>` +
      `<circle cx="-62" cy="-48" r="5" fill="#c9852a"/>` +
      `<path d="M28 -64 C46 -52 58 -40 64 -24" fill="none" stroke="#fff1dc" stroke-width="16" stroke-linecap="round"/><circle cx="65" cy="-21" r="9" fill="#f4c88a"/>` +
      `<circle cx="46" cy="-48" r="5" fill="#c9852a"/>` +
      // head tilted, sleeping
      `<g transform="translate(4 -106) rotate(12)">` +
      `<circle cx="0" cy="0" r="29" fill="#f8d09a"/>` +
      `<path d="M-27 -6 C-28 -32 -6 -42 16 -34 C30 -28 32 -12 26 -2 C14 -16 -8 -18 -28 -6 Z" fill="#6a3a28"/>` +
      `<circle cx="30" cy="-10" r="11" fill="#6a3a28"/><circle cx="28" cy="-14" r="4" fill="#ffd166"/>` +
      `<path d="M-14 -2 Q-6 6 2 -2 M12 -4 Q19 3 25 -4" fill="none" stroke="#3a2238" stroke-width="3.4" stroke-linecap="round"/>` +
      `<path d="M-6 12 Q2 18 10 11" fill="none" stroke="#a84a48" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="-18" cy="8" r="5.4" fill="#ff8f7a" opacity="0.55"/><circle cx="20" cy="6" r="5" fill="#ff8f7a" opacity="0.5"/>` +
      `<path d="M-20 -14 L-34 -8 L-22 0 Z" fill="#6a3a28"/>` +
      `</g>` +
      // floating sleepy stars
      `<g transform="translate(-64 -150) rotate(-12)">${star5(0, 0, 10, "#ffe08a", 0.95, -90)}</g>` +
      `<g transform="translate(-96 -178) rotate(10)">${star5(0, 0, 7, "#fff3cf", 0.85, -90)}</g>` +
      `<g transform="translate(-116 -200) rotate(-18)">${star5(0, 0, 5, "#ffe9a8", 0.75, -90)}</g>` +
      `</g>` +
      `</g>`;
  s.add(puppet);
  // slack strings & wooden control bar on the floor
  s.add(
    strokePath("M262 606 C244 648 224 704 214 728", "#f0d8b8", 2.6, 'opacity="0.8"'),
    strokePath("M300 560 C338 606 388 664 420 726", "#f0d8b8", 2.6, 'opacity="0.8"'),
    strokePath("M340 640 C372 684 420 714 462 742", "#f0d8b8", 2.4, 'opacity="0.75"'),
    `<g transform="translate(456 752) rotate(16)"><rect x="-36" y="-5" width="72" height="10" rx="5" fill="#d99a55"/><rect x="-30" y="-18" width="8" height="36" rx="4" fill="#b8763a"/><rect x="22" y="-18" width="8" height="36" rx="4" fill="#b8763a"/></g>`,
  );
  // toys on the stage: blocks & ball
  s.add(
    `<g transform="translate(162 758)"><rect x="-16" y="-16" width="32" height="32" rx="5" fill="#3a9aa8" transform="rotate(-8)"/></g>`,
    `<g transform="translate(392 770)"><rect x="-12" y="-12" width="24" height="24" rx="4" fill="#ffd166" transform="rotate(12)"/><circle cx="0" cy="0" r="5" fill="#ef6f6c"/></g>`,
    `<circle cx="130" cy="770" r="14" fill="#ff9fb8"/><path d="M118 766 C128 758 142 762 144 772 C134 766 126 768 118 774 Z" fill="#fff3dc" opacity="0.7"/>`,
  );
  // footlights along the front edge
  for (const lx of [140, 220, 300, 380, 460]) {
    s.add(s.halo(lx, 770, 26, "#ffcf6b", 0.45, 0.4), `<path d="M${lx - 12} 786 C${lx - 10} 772 ${lx + 10} 772 ${lx + 12} 786 Z" fill="#c98a3c"/>`, `<ellipse cx="${lx}" cy="780" rx="7" ry="5" fill="#fff3c4" filter="${s.glow(3, 2)}"/>`);
  }

  // foreground toys in the shadows (outside the theatre)
  s.add(
    `<g transform="translate(28 742)" opacity="0.9"><rect x="-16" y="0" width="34" height="46" rx="6" fill="#2a1838"/><rect x="-16" y="0" width="34" height="10" fill="#c9284a"/><circle cx="1" cy="-12" r="12" fill="#3a2448"/><path d="M-12 -22 L-10 -46 L2 -28 L18 -42 L16 -20 Z" fill="#c9284a"/><path d="M-10 46 L-10 56 M12 46 L12 56" stroke="#2a1838" stroke-width="7" stroke-linecap="round"/></g>`,
    `<g transform="translate(566 736)" opacity="0.9"><path d="M-34 40 C-40 8 -6 -2 20 2 C36 4 42 14 40 24 C26 28 10 30 -2 34 L-4 46 L4 46 L2 34 C16 32 28 30 44 30 C30 40 16 46 6 52 L18 52 L18 60 L-12 60 L-12 50 C-22 50 -30 46 -34 40 Z" fill="#2a1838"/><path d="M22 4 C34 -8 40 -24 34 -36 C28 -20 18 -12 10 -8 Z" fill="#3a2448"/><circle cx="34" cy="-36" r="6" fill="#c9284a"/><path d="M-34 58 L46 58" stroke="#3a2448" stroke-width="8" stroke-linecap="round"/></g>`,
  );
  s.add(sparkle(76, 300, 7, "#ffe9a8", 0.85), sparkle(520, 392, 7, "#fff6dc", 0.85), sparkle(186, 160, 6, "#ffd1f0", 0.8), sparkle(428, 560, 6, "#ffe9a8", 0.8), sparkle(110, 560, 5, "#fff", 0.75));
  // warm dust motes
  s.add(dust(3032, 26, [420, 280], [280, 720], 70, ["#ffe9a8", "#fff3cf", "#ffd1f0"], { rMax: 2.8, sparkle: 0.3 }));
  s.vignette(0.5, "#080412");
}

/* ================================================================== */
/* 31 — Balloon Clocktower                                             */
/* ================================================================== */

function balloon(x: number, y: number, rx: number, ry: number, colA: string, colB: string, tx: number, ty: number, rot = 0, gid = ""): string {
  return (
    `<g>` +
    strokePath(`M${f(x)} ${f(y + ry - 4)} C${f(x + (tx - x) * 0.15)} ${f(y + ry + 60)} ${f(tx - 18)} ${f(ty + 70)} ${f(tx)} ${f(ty)}`, "#fff8ee", 2.6, 'opacity="0.85"') +
    `<g transform="rotate(${f(rot)} ${f(x)} ${f(y)})">` +
    `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${gid ? `url(#${gid})` : colA}"/>` +
    `<ellipse cx="${f(x)}" cy="${f(y + ry - 2)}" rx="${f(rx * 0.24)}" ry="${f(ry * 0.16)}" fill="${colB}"/>` +
    `<ellipse cx="${f(x - rx * 0.34)}" cy="${f(y - ry * 0.36)}" rx="${f(rx * 0.22)}" ry="${f(ry * 0.34)}" fill="#ffffff" opacity="0.5" transform="rotate(-24 ${f(x - rx * 0.34)} ${f(y - ry * 0.36)})"/>` +
    `</g>` +
    `</g>`
  );
}

export function card31(s: Scene): void {
  const sky = s.lin([
    [0, "#3f9cd8"],
    [0.32, "#78c4e8"],
    [0.6, "#b8e4ec"],
    [0.82, "#ffe9c8"],
    [1, "#ffd9b0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(96, 110, 180, "#fff3c0", 0.65, 0.3));
  s.add(`<circle cx="96" cy="110" r="46" fill="#fff6d0" filter="${s.glow(10, 2)}"/>`);
  s.add(lightShaft(s, [[96, 110], [260, 0], [420, 0]], "#fff3cf", 0.14, 14));
  s.add(cloud(430, 130, 200, "#ffffff", 0.92), cloud(424, 116, 120, "#fff", 0.45), cloud(140, 300, 160, "#fff8ee", 0.85), cloud(540, 330, 150, "#fff6e8", 0.85), cloud(280, 60, 120, "#ffffff", 0.75), cloud(360, 560, 150, "#fff3e0", 0.6));
  s.add(gull(340, 250, 0.7, "#ffffff", 0.9, 3), gull(384, 232, 0.5, "#ffffff", 0.85, 3), gull(120, 430, 0.6, "#ffffff", 0.8, 3));
  // far hills
  s.add(ridge([[0, 660], [100, 630], [220, 652], [350, 622], [470, 648], [600, 626]], "#5fa08e", 820, { opacity: 0.9 }));
  s.add(ridge([[0, 682], [110, 656], [240, 676], [370, 648], [490, 672], [600, 652]], "#4f8f7c", 820, { opacity: 0.9 }));
  // town
  s.add(s.halo(300, 710, 280, "#ffcf8a", 0.25, 0.45));
  s.add(cityRow(3101, 704, "#e6c6a6", "#ffcf6b", 11, 48, 100, 0.45, 0.95, ["#d94a4a", "#237a8a", "#e8933a", "#7a4a9a"]));
  s.add(cityRow(3102, 742, "#cf9f7e", "#ffe08a", 8, 74, 132, 0.5, 1, ["#c94444", "#1c6f80", "#d9862e", "#5f408c"]));
  // trees around town
  s.add(roundTree(46, 734, 28, 24, "#6a4a3a", "#4f9a6a", "#8fd096"), roundTree(560, 742, 30, 26, "#6a4a3a", "#4f9a6a", "#8fd096"), pine(160, 724, 50, "#2f7a62"), pine(438, 726, 54, "#2f7a62"));
  // foreground plaza
  s.add(ridge([[0, 790], [120, 768], [300, 778], [460, 764], [600, 780]], s.lin([[0, "#8fc47a"], [0.5, "#5fa86a"], [1, "#357a56"]]), 820));
  s.add(strokePath("M60 784 Q120 774 180 782 M360 780 Q430 770 500 780", "#c9e6a0", 3, 'opacity="0.55"'));
  s.add(grassTuft(108, 786, 26, "#2f7a50"), grassTuft(486, 786, 26, "#2f7a50"), grassTuft(20, 796, 30, "#2f7a50"), grassTuft(582, 794, 30, "#2f7a50"));

  // TOWER BALLOONS (behind the tower top)
  const towerBalloons: Array<[number, number, number, number, string, string, string]> = [
    [136, 84, 34, 44, "#2ec4b6", "#1f8f9a", "#8fe6dc"],
    [200, 44, 38, 48, "#ef6f6c", "#c9444c", "#ffb8a8"],
    [266, 64, 34, 44, "#ffd166", "#e0a23a", "#fff0b8"],
    [326, 110, 30, 40, "#9b6be0", "#6f44b8", "#cdb0ff"],
    [96, 166, 28, 36, "#ffd166", "#e0a23a", "#fff0b8"],
    [288, 134, 22, 30, "#ff9fb8", "#d96a8a", "#ffd0dc"],
    [64, 250, 24, 32, "#c9a8f0", "#9a78d0", "#eee0ff"],
    [356, 56, 26, 34, "#fff3dc", "#e8c8a0", "#ffffff"],
  ];
  // strings converge at the tower roof/neck point (232, 250)
  for (const [bx, by, rx, ry, cA, cB, gl] of towerBalloons) {
    // create per-balloon gradient (light top-left -> color)
    const gid = s.uid("bg");
    s.defs.push(`<radialGradient id="${gid}" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stop-color="${gl}"/><stop offset="0.55" stop-color="${cA}"/><stop offset="1" stop-color="${cB}"/></radialGradient>`);
    s.add(balloon(bx, by, rx, ry, cA, cB, 228, 196, (bx - 210) * 0.08, gid));
  }

  // CLOCKTOWER (lifted, tilted)
  const tower = `<g transform="translate(262 650) rotate(-4)">` +
    // dangling roots & bricks from the lifted base
    `<path d="M-40 0 C-44 16 -36 26 -40 40 M-16 2 C-14 18 -18 28 -12 38 M12 2 C16 16 10 24 14 34 M38 0 C42 14 38 24 44 32" fill="none" stroke="#8a5a3a" stroke-width="4.5" stroke-linecap="round"/>` +
    `<rect x="-30" y="20" width="14" height="10" rx="2" fill="#d9a878" transform="rotate(-14 -23 25)"/><rect x="22" y="28" width="12" height="9" rx="2" fill="#e8c098" transform="rotate(18 28 32)"/>` +
    // base plinth
    `<path d="M-58 0 L58 0 L54 -16 L-54 -16 Z" fill="#d9a878"/>` +
    // tower body
    `<path d="M-50 -16 L-46 -140 L46 -140 L50 -16 Z" fill="${s.linAt([[0, "#fff3de"], [0.5, "#f2d6b0"], [1, "#d2a678"]], -50, 0, 50, 0)}"/>` +
    `<path d="M-46 -140 L-44 -280 L44 -280 L46 -140 Z" fill="${s.linAt([[0, "#fff6e4"], [0.5, "#f6dcb8"], [1, "#d8ae82"]], -46, 0, 46, 0)}"/>` +
    // stone bands
    `<rect x="-52" y="-148" width="104" height="12" rx="4" fill="#e8c498"/><rect x="-46" y="-52" width="96" height="10" rx="4" fill="#e8c498"/>` +
    `<path d="M-48 -148 L48 -148 M-44 -284 L44 -284" stroke="#b8865a" stroke-width="3" opacity="0.6"/>` +
    // brick hints
    `<path d="M-20 -120 L-20 -148 M16 -104 L16 -140 M-10 -80 L-10 -52 M22 -76 L22 -52 M-26 -180 L-26 -148 M14 -200 L14 -148 M0 -260 L0 -284 M-24 -284 L-24 -252" stroke="#c99a6a" stroke-width="2.6" opacity="0.55"/>` +
    // door & window at base
    `<path d="M-14 -16 L-14 -46 Q0 -58 14 -46 L14 -16 Z" fill="#2a7a8a"/>` +
    `<rect x="-8" y="-96" width="16" height="22" rx="8" fill="#ffe08a"/>` +
    // clock face
    clockDial(s, 0, -206, 42, "#fff8e8", "#2a8a9a", "#2a2a52", 305, 60, { rimW: 7, major: 3 }) +
    // belfry
    `<rect x="-38" y="-370" width="76" height="90" fill="#f6dcb8"/>` +
    `<path d="M-26 -370 L-26 -306 Q-26 -292 -14 -292 L-14 -370 Z" fill="#3a2a5a"/><path d="M26 -370 L26 -306 Q26 -292 14 -292 L14 -370 Z" fill="#3a2a5a"/>` +
    `<path d="M0 -360 L-14 -308 L-26 -300 L26 -300 L14 -308 Z" fill="#ffd166"/><circle cx="0" cy="-296" r="9" fill="#ffd166"/><circle cx="0" cy="-320" r="3" fill="#a86a2a"/>` +
    `<rect x="-46" y="-372" width="92" height="12" rx="4" fill="#e8c498"/>` +
    // roof
    `<path d="M-52 -384 L0 -486 L52 -384 Z" fill="${s.linAt([[0, "#ff9a8a"], [0.5, "#e2555a"], [1, "#a82f44"]], -52, 0, 52, 0)}"/>` +
    `<path d="M-38 -404 C-14 -412 14 -412 38 -404 M-24 -430 C-8 -436 8 -436 24 -430" fill="none" stroke="#ffc0b0" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M0 -486 L0 -516" stroke="#8a5a3a" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-488" r="9" fill="#ffd166"/>` +
    star5(0, -520, 15, "#ffd166", 1, -90) +
    // ropes wrapped around tower
    `<path d="M-54 -84 C-20 -70 20 -70 54 -84 M-55 -96 C-20 -82 20 -82 54 -96" fill="none" stroke="#b8763a" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-50 -84 C-50 -70 50 -70 50 -84" fill="none" stroke="#8a5a3a" stroke-width="3" opacity="0.5"/>` +
    // little bell rope
    `<path d="M34 -380 C44 -360 38 -340 46 -322" fill="none" stroke="#e0b05a" stroke-width="4" stroke-linecap="round"/><circle cx="47" cy="-318" r="6" fill="#ffd166"/>` +
    `</g>`;
  s.add(s.halo(262, 430, 260, "#fff3d6", 0.35, 0.45));
  s.add(tower);
  // motion dashes under the tower
  s.add(`<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity="0.65"><path d="M190 676 C196 692 196 706 190 720" stroke-width="4" stroke-dasharray="6 10"/><path d="M262 664 L262 704" stroke-width="4" stroke-dasharray="6 10"/><path d="M334 676 C328 692 328 706 334 720" stroke-width="4" stroke-dasharray="6 10"/></g>`);

  // GIRL lifted by her own balloons
  const girlBalloons: Array<[number, number, number, number, string, string, string]> = [
    [408, 126, 32, 41, "#ef6f6c", "#c9444c", "#ffb8a8"],
    [464, 84, 36, 46, "#ffd166", "#e0a23a", "#fff0b8"],
    [524, 130, 32, 41, "#2ec4b6", "#1f8f9a", "#8fe6dc"],
    [384, 200, 27, 35, "#9b6be0", "#6f44b8", "#cdb0ff"],
    [552, 204, 28, 36, "#ff9fb8", "#d96a8a", "#ffd0dc"],
    [446, 190, 25, 33, "#63d0c8", "#2a9a9a", "#bff0ea"],
    [504, 200, 27, 35, "#ffb703", "#e08a1e", "#ffe6a0"],
  ];
  for (const [bx, by, rx, ry, cA, cB, gl] of girlBalloons) {
    const gid = s.uid("bg");
    s.defs.push(`<radialGradient id="${gid}" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stop-color="${gl}"/><stop offset="0.55" stop-color="${cA}"/><stop offset="1" stop-color="${cB}"/></radialGradient>`);
    s.add(balloon(bx, by, rx, ry, cA, cB, 474, 392, (bx - 470) * 0.08, gid));
  }
  s.add(s.halo(470, 430, 130, "#fff3d6", 0.3, 0.45));
  // girl
  s.add(
    `<g transform="translate(470 418) rotate(-5)">` +
      // legs
      `<path d="M-8 96 C-10 118 -12 134 -16 148" fill="none" stroke="#ffd3b0" stroke-width="14" stroke-linecap="round"/>` +
      `<path d="M10 96 C16 116 22 132 30 144" fill="none" stroke="#ffd3b0" stroke-width="14" stroke-linecap="round"/>` +
      `<ellipse cx="-20" cy="156" rx="13" ry="8" fill="#c9444c" transform="rotate(20 -20 156)"/><ellipse cx="34" cy="152" rx="13" ry="8" fill="#c9444c" transform="rotate(-24 34 152)"/>` +
      // skirt flowing
      `<path d="M-24 58 C-52 86 -70 108 -84 132 C-50 136 -14 116 14 82 Z" fill="${s.lin([[0, "#8fe0d8"], [1, "#2f9a9a"]])}"/>` +
      `<path d="M-78 128 C-46 130 -16 112 8 86" fill="none" stroke="#fff3dc" stroke-width="4" stroke-linecap="round" opacity="0.85"/>` +
      // torso dress
      `<path d="M-20 22 C-6 10 16 12 26 26 C30 46 24 66 12 80 C-6 84 -24 74 -28 58 Z" fill="${s.lin([[0, "#fff6e8"], [1, "#ffe0c8"]])}"/>` +
      `<path d="M-24 58 C-10 66 10 66 20 60 L18 70 C6 76 -12 76 -24 68 Z" fill="#ef6f6c"/>` +
      // arms raised holding strings
      `<path d="M-20 28 C-30 10 -24 -8 -12 -20" fill="none" stroke="#ffe6d0" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M22 28 C30 12 26 -6 18 -22" fill="none" stroke="#fff1dc" stroke-width="13" stroke-linecap="round"/>` +
      `<circle cx="-11" cy="-24" r="8.5" fill="#ffd3b0"/><circle cx="17" cy="-26" r="8.5" fill="#ffd3b0"/>` +
      // head
      `<circle cx="0" cy="-24" r="26" fill="#ffd9bc"/>` +
      `<path d="M-26 -28 C-28 -52 -6 -62 14 -54 C30 -48 32 -30 26 -18 C14 -34 -8 -38 -28 -28 Z" fill="#5a3222"/>` +
      `<path d="M-24 -30 C-48 -30 -68 -20 -84 -4 C-62 -8 -42 -10 -24 -18 Z" fill="#5a3222"/>` +
      `<circle cx="-52" cy="-22" r="4.4" fill="#ffd166"/>` +
      `<circle cx="8" cy="-26" r="3" fill="#2a1c3a"/><circle cx="19" cy="-30" r="3" fill="#2a1c3a"/>` +
      `<path d="M6 -15 Q14 -7 22 -17" fill="none" stroke="#a84a48" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="2" cy="-16" r="5" fill="#ff8f8a" opacity="0.55"/><circle cx="24" cy="-20" r="4.6" fill="#ff8f8a" opacity="0.5"/>` +
      `</g>`,
  );

  // townsfolk looking up (tiny)
  const onlooker = (x: number, y: number, sc: number, col: string, hat: string): string =>
    `<g transform="translate(${x} ${y}) scale(${sc})"><ellipse cx="0" cy="2" rx="18" ry="5" fill="#8a5a3a" opacity="0.4"/><path d="M-11 0 L-9 -28 L9 -28 L11 0 Z" fill="${col}"/><circle cx="0" cy="-40" r="11" fill="#ffd9b8"/><path d="M-12 -46 C-10 -58 10 -58 12 -46 Z" fill="${hat}"/><path d="M-10 -26 C-24 -34 -26 -48 -24 -58" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/><circle cx="-24" cy="-60" r="4.6" fill="#ffd9b8"/></g>`;
  s.add(onlooker(72, 788, 1.0, "#2f8a9a", "#ffd166"), onlooker(132, 796, 0.85, "#ef6f6c", "#fff3dc"), onlooker(524, 792, 1.0, "#8a5a9a", "#ffd166"), onlooker(464, 798, 0.8, "#ffb703", "#ef6f6c"));
  // a few stray balloons drifting away
  s.add(
    `<g opacity="0.9"><ellipse cx="572" cy="420" rx="15" ry="19" fill="#ffd166"/><path d="M572 440 q-4 6 0 10" stroke="#fff8ee" stroke-width="2.4" fill="none"/><path d="M555 470 q3 8 -2 14" stroke="#fff8ee" stroke-width="2.4" fill="none"/></g>`,
  );
  s.add(sparkle(200, 180, 8, "#fff6dc", 0.95), sparkle(350, 300, 7, "#ffe9a8", 0.9), sparkle(548, 300, 6, "#fff", 0.85), sparkle(80, 380, 6, "#ffe9a8", 0.8), sparkle(416, 560, 6, "#fff6dc", 0.85));
  s.vignette(0.16, "#1a4a7a");
}

/* ================================================================== */
/* 32 — Polaroid Traveler                                              */
/* ================================================================== */

export function card32(s: Scene): void {
  const bg = s.lin([
    [0, "#1e2f44"],
    [0.4, "#334c68"],
    [0.8, "#4c6a86"],
    [1, "#1c2e42"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // distant rainy skyline
  s.add(cityRow(3201, 580, "#3a536c", "#ffd98a", 8, 150, 300, 0.28, 0.85, ["#31485e", "#2c4158"]));
  s.add(s.halo(60, 330, 120, "#ffe0a0", 0.4, 0.4));
  // left building
  s.add(`<rect x="0" y="130" width="104" height="470" fill="${s.linAt([[0, "#2c4058"], [1, "#1e2f44"]], 0, 0, 104, 0)}"/>`);
  {
    let wins = "";
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 3; c++) {
        const lit = (r * 3 + c) % 4 === 1;
        wins += `<rect x="${14 + c * 28}" y="${164 + r * 52}" width="17" height="26" rx="3" fill="${lit ? "#ffd98a" : "#1a2a3e"}" opacity="${lit ? 0.85 : 0.8}"/>`;
      }
    }
    s.add(wins);
  }
  s.add(`<path d="M0 150 L112 150 L104 172 L0 172 Z" fill="#3f5874"/>`);
  // awning
  s.add(`<g>` + [0, 20, 40, 60, 80].map((x, i) => `<path d="M${x} 486 L${x + 20} 486 L${x + 30} 512 L${x + 10} 512 Z" fill="${i % 2 === 0 ? "#ef6f6c" : "#fff3e0"}"/>`).join("") + `</g>`);
  // right building
  s.add(`<rect x="542" y="180" width="58" height="430" fill="#283c54"/>`, `<rect x="552" y="210" width="20" height="30" rx="4" fill="#ffd98a" opacity="0.8"/><rect x="552" y="280" width="20" height="30" rx="4" fill="#1a2a3e"/><rect x="552" y="350" width="20" height="30" rx="4" fill="#ffd98a" opacity="0.75"/><rect x="552" y="420" width="20" height="30" rx="4" fill="#1a2a3e"/>`);

  // streetlamp (left)
  s.add(s.halo(88, 322, 110, "#ffcf7b", 0.55, 0.35));
  s.add(
    strokePath("M42 706 L42 360 Q42 318 82 314 L92 314", "#16243a", 8),
    `<path d="M74 314 L108 314 L102 342 L82 342 Z" fill="#1c2c44"/>`,
    `<rect x="82" y="324" width="20" height="20" rx="4" fill="${s.lin([[0, "#fff6d0"], [1, "#ffb347"]])}" filter="${s.glow(4, 2)}"/>`,
    `<path d="M72 314 L110 314 L106 304 L76 304 Z" fill="#16243a"/>`,
    `<rect x="32" y="700" width="22" height="14" rx="4" fill="#16243a"/>`,
  );
  s.add(lightShaft(s, [[92, 338], [150, 690], [20, 720]], "#ffe0a0", 0.18, 12));

  // wet pavement
  s.add(`<rect x="0" y="654" width="600" height="146" fill="${s.lin([[0, "#243a52"], [0.4, "#152538"], [1, "#0a1522"]])}"/>`);
  s.add(`<path d="M0 654 L600 654" stroke="#6a8aa8" stroke-width="3" opacity="0.5"/>`);
  // reflections on wet street
  s.add(`<g filter="${s.blur(6)}" opacity="0.6">` +
    `<rect x="72" y="660" width="34" height="120" fill="#ffcf7b" opacity="0.45"/>` +
    `<rect x="170" y="700" width="50" height="90" fill="#ffe0a0" opacity="0.3"/>` +
    `<rect x="500" y="690" width="40" height="100" fill="#ffb86b" opacity="0.25"/>` +
    `</g>`);
  s.add(
    ellipse(120, 742, 44, 7, "none", 'stroke="#9fb8d8" stroke-width="2.4" opacity="0.5"'),
    ellipse(118, 742, 22, 3.6, "none", 'stroke="#cfe0f4" stroke-width="2" opacity="0.5"'),
    ellipse(464, 770, 54, 8, "none", 'stroke="#9fb8d8" stroke-width="2.4" opacity="0.5"'),
    ellipse(524, 726, 30, 5, "none", 'stroke="#9fb8d8" stroke-width="2.2" opacity="0.45"'),
    strokePath("M250 774 q10 -8 20 0 q10 8 20 0 M380 762 q8 -6 16 0 q8 6 16 0", "#9fb8d8", 2.4, 'opacity="0.45"'),
  );
  // rain (outside the photo)
  {
    const rand = rng(3202);
    let rain = "";
    for (let i = 0; i < 46; i++) {
      const x = rand() * 640 - 20;
      const y = rand() * 700;
      const len = 24 + rand() * 30;
      rain += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - len * 0.26)}" y2="${f(y + len)}" stroke="#cfe0f8" stroke-width="${f(1.4 + rand() * 1.4)}" stroke-linecap="round" opacity="${f(0.18 + rand() * 0.3)}"/>`;
    }
    s.add(rain);
  }

  // POLAROID FRAME (slightly tilted)
  s.add(`<g transform="rotate(3 340 400)">`);
  s.add(`<rect x="160" y="100" width="380" height="642" rx="16" fill="#06101e" opacity="0.55" filter="${s.blur(8)}"/>`);
  s.add(`<rect x="150" y="86" width="380" height="642" rx="16" fill="${s.linAt([[0, "#fffdf8"], [0.5, "#f4efe6"], [1, "#ded8cc"]], 150, 86, 530, 728)}"/>`);
  s.add(`<rect x="159" y="95" width="362" height="624" rx="10" fill="none" stroke="#c9c2b4" stroke-width="2" opacity="0.7"/>`);
  // photo window
  const photoClip = s.clipRaw('<rect x="170" y="106" width="340" height="488" rx="4"/>');
  s.add(`<g clip-path="${photoClip}">`);
  s.add(`<rect x="170" y="106" width="340" height="488" fill="${s.linAt([[0, "#2f9fe0"], [0.4, "#6fc8ee"], [0.72, "#c8ecf0"], [1, "#ffe9b8"]], 0, 106, 0, 460)}"/>`);
  // sun
  s.add(s.halo(462, 172, 130, "#fff3c0", 0.8, 0.3));
  s.add(`<circle cx="462" cy="172" r="34" fill="#fff6d0" filter="${s.glow(8, 2)}"/>`);
  s.add(lightShaft(s, [[462, 172], [200, 520], [380, 560]], "#fff3cf", 0.16, 14));
  s.add(cloud(252, 196, 120, "#ffffff", 0.95), cloud(392, 238, 130, "#fffaf2", 0.9), cloud(300, 286, 96, "#fff8ee", 0.8));
  s.add(gull(300, 210, 0.6, "#ffffff", 0.9, 3), gull(336, 196, 0.42, "#ffffff", 0.85, 3));
  // sea
  s.add(`<rect x="170" y="418" width="340" height="110" fill="${s.lin([[0, "#0f8ab8"], [0.5, "#2fb4d2"], [1, "#8fe4dc"]])}"/>`);
  s.add(`<rect x="170" y="416" width="340" height="4" fill="#fff3d0" opacity="0.65"/>`);
  s.add(strokePath("M188 442 Q214 436 240 442 M280 456 Q308 450 336 456 M400 436 Q430 430 460 436 M450 470 Q480 464 506 470", "#e6fbf8", 3, 'opacity="0.6"'));
  // tiny island & sailboat
  s.add(`<path d="M432 420 C444 408 474 406 492 418 C480 424 446 426 432 420 Z" fill="#5f9a7a"/>`, `<g transform="translate(240 438)"><path d="M-16 0 L16 0 L10 8 L-10 8 Z" fill="#e2554a"/><rect x="-1" y="-24" width="2.2" height="24" fill="#3a3a5a"/><path d="M2 -22 L16 -3 L2 -3 Z" fill="#fff8ec"/></g>`);
  // sand
  s.add(ridge([[170, 540], [236, 510], [320, 524], [410, 498], [512, 512]], s.lin([[0, "#ffedc2"], [0.5, "#f8d090"], [1, "#e8a85e"]]), 620));
  s.add(strokePath("M168 540 C236 512 320 524 410 500 C450 490 490 502 512 510", "#fffaf0", 8, 'opacity="0.9"'));
  s.add(strokePath("M180 566 Q240 552 300 566 M330 560 Q390 546 450 560 M420 588 Q460 578 500 588", "#e0a45a", 3, 'opacity="0.45"'));
  // palm tree
  s.add(strokePath("M486 566 C478 500 470 440 446 372", "#9a6238", 13), strokePath("M486 566 C478 500 470 440 446 372", "#d99a55", 6, 'opacity="0.7"'));
  for (const [dx, dy, cx1, cy1, col] of [
    [-70, -28, -40, -78, "#2f9a6a"],
    [70, -34, 42, -86, "#3fae78"],
    [60, 20, 58, -34, "#2a8a62"],
    [-66, 20, -64, -34, "#3fae78"],
    [-10, -70, 4, -92, "#35a070"],
  ] as const) {
    s.add(`<path d="M446 372 C${446 + cx1} ${372 + cy1} ${446 + dx * 0.7} ${372 + dy * 0.8} ${446 + dx} ${372 + dy} C${446 + dx * 0.5} ${372 + dy * 0.4} ${446 + dx * 0.2} ${372 + dy * 0.2} 448 376 Z" fill="${col}"/>`);
  }
  s.add(`<circle cx="440" cy="382" r="8" fill="#8a5232"/><circle cx="454" cy="384" r="8" fill="#8a5232"/>`);
  s.add(ellipse(482, 562, 44, 9, "#b87a3a", 'opacity="0.35"'));
  // beach ball & starfish
  s.add(`<g transform="translate(466 588) scale(0.7)"><circle r="28" fill="#fff6e8"/><path d="M0 0 L-23 -16 A28 28 0 0 1 23 -16 Z" fill="#f2705b"/><path d="M0 0 L-28 4 A28 28 0 0 0 -4 28 Z" fill="#2ec4b6"/><path d="M0 0 L4 28 A28 28 0 0 0 28 4 Z" fill="#ffd166"/><circle r="6" fill="#fff6e8"/></g>`);
  s.add(star5(306, 592, 15, "#ff9f8a", 0.95, -80, 0.5) + `<g transform="translate(414 596) rotate(-12)"><ellipse cx="0" cy="0" rx="14" ry="7" fill="#ffd6e0"/><path d="M-2 -6 L0 6 M6 -4 L4 5" stroke="#e88aa8" stroke-width="2"/></g>`);
  s.add(scatter(3203, 16, [180, 130, 500, 560], ["#ffffff", "#fff6dc", "#ffe9a8"], 1.4, 3.2, 0.5, 0.95));
  s.add(sparkle(214, 380, 6, "#ffffff", 0.9), sparkle(466, 340, 7, "#fff6dc", 0.9), sparkle(412, 264, 6, "#fff", 0.85));
  // glass sheen
  s.add(`<path d="M270 106 L340 106 L236 594 L166 594 Z" fill="#ffffff" opacity="0.08"/>`);
  s.add(`<path d="M372 106 L400 106 L296 594 L268 594 Z" fill="#ffffff" opacity="0.05"/>`);
  s.add(`</g>`);
  // photo window inner shadow
  s.add(`<rect x="170" y="106" width="340" height="488" rx="4" fill="none" stroke="#8a8478" stroke-width="3" opacity="0.55"/>`);
  // little doodles on the white band (no lettering)
  s.add(heart(204, 650, 13, "#ef6f6c"), star5(488, 648, 13, "#ffd166", 0.95, -90), `<g transform="translate(300 650)"><circle r="12" fill="none" stroke="#2a9a9a" stroke-width="4"/><circle r="4" fill="#2a9a9a"/></g>`, `<path d="M420 652 q8 -10 16 0 q8 10 16 0" fill="none" stroke="#c98a3c" stroke-width="4" stroke-linecap="round"/>`);
  // washi tape corners
  s.add(`<rect x="150" y="70" width="56" height="20" rx="3" fill="#ffd166" opacity="0.85" transform="rotate(-24 178 80)"/>`, `<rect x="482" y="70" width="56" height="20" rx="3" fill="#7fe0d8" opacity="0.85" transform="rotate(22 510 80)"/>`);
  s.add(`</g>`);

  // TRAVELER stepping through
  s.add(ellipse(120, 720, 36, 8, "#060e1a", 'opacity="0.55"'));
  s.add(ellipse(232, 704, 36, 7, "#b87a3a", 'opacity="0.4"'));
  // back leg & boot (rainy side)
  s.add(
    `<path d="M158 622 C140 656 120 688 108 708" fill="none" stroke="#2a3a5a" stroke-width="21" stroke-linecap="round"/>`,
    `<path d="M84 718 C82 706 92 698 106 698 L122 704 L122 722 L86 724 Z" fill="#b8762a"/><path d="M86 720 L122 718" stroke="#5a3a1a" stroke-width="4"/>`,
  );
  // front leg & boot (sunny side)
  s.add(
    `<path d="M170 622 C196 640 214 664 224 682" fill="none" stroke="#33456a" stroke-width="21" stroke-linecap="round"/>`,
    `<path d="M210 690 C212 680 222 674 234 676 L252 684 C258 690 256 700 248 702 L214 706 Z" fill="#ffd166"/><path d="M212 702 L252 700" stroke="#b8762a" stroke-width="4"/>`,
  );
  // backpack
  s.add(
    `<rect x="112" y="544" width="44" height="84" rx="14" fill="${s.linAt([[0, "#3fa8b0"], [1, "#1f6a7a"]], 112, 0, 156, 0)}"/>`,
    `<rect x="120" y="584" width="28" height="28" rx="8" fill="#2a8a9a"/><circle cx="134" cy="598" r="3.4" fill="#ffd166"/>`,
    `<rect x="112" y="530" width="46" height="16" rx="8" fill="#ef6f6c"/><path d="M120 530 L120 546 M134 530 L134 546 M148 530 L148 546" stroke="#fff3dc" stroke-width="3" opacity="0.7"/>`,
  );
  // coat
  s.add(
    `<path d="M152 548 C168 534 196 536 206 556 C216 590 208 630 190 656 L146 650 C134 620 136 580 152 548 Z" fill="${s.lin([[0, "#ffe08a"], [0.55, "#f2a93b"], [1, "#d9862e"]])}"/>`,
    `<path d="M152 548 C140 580 140 622 148 650 L158 652 C148 620 148 588 162 552 Z" fill="#3a5a8a" opacity="0.22"/>`,
    `<path d="M182 548 C192 586 190 626 180 654" fill="none" stroke="#c9852a" stroke-width="3" opacity="0.6"/>`,
    `<circle cx="188" cy="580" r="3.4" fill="#8a5a2a"/><circle cx="188" cy="606" r="3.4" fill="#8a5a2a"/><circle cx="186" cy="632" r="3.4" fill="#8a5a2a"/>`,
    `<path d="M196 542 C208 590 204 632 188 660" fill="none" stroke="#fff3cf" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
  );
  // scarf flying behind
  s.add(`<path d="M160 542 C138 528 114 530 92 544 C116 546 134 554 152 558 Z" fill="#ef6f6c"/>`, `<path d="M156 550 C138 554 120 566 106 580 C126 578 146 572 162 562 Z" fill="#ff9a8a"/>`);
  // arm holding suitcase
  s.add(
    `<path d="M196 566 C218 584 234 606 246 628" fill="none" stroke="#f7b743" stroke-width="15" stroke-linecap="round"/>`,
    `<path d="M196 564 C218 582 234 604 246 626" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    // suitcase
    `<g transform="translate(268 652) rotate(6)">` +
      `<rect x="-42" y="-24" width="84" height="56" rx="11" fill="${s.linAt([[0, "#d9955a"], [0.5, "#b8763a"], [1, "#8a5528"]], -42, 0, 42, 0)}"/>` +
      `<path d="M-16 -24 L-16 32 M16 -24 L16 32" stroke="#5a3520" stroke-width="7"/><rect x="-5" y="-10" width="10" height="14" rx="3" fill="#ffd166"/>` +
      `<path d="M-12 -24 C-12 -42 12 -42 12 -24" fill="none" stroke="#5a3520" stroke-width="6" stroke-linecap="round"/>` +
      star5(-28, 10, 7, "#fff3c4", 0.9, -90) + heart(28, 12, 6, "#ffd6c8", 'opacity="0.9"') +
      `</g>`,
    `<circle cx="247" cy="630" r="9" fill="#ffd9bc"/>`,
  );
  // head
  s.add(
    `<circle cx="182" cy="512" r="27" fill="#ffd9bc"/>`,
    `<path d="M158 510 C156 488 178 478 198 486 C212 492 214 506 208 516 C196 504 176 502 160 514 Z" fill="#3a2a4a"/>`,
    `<ellipse cx="182" cy="494" rx="42" ry="11" fill="#ffd166"/>`,
    `<path d="M152 494 C154 458 210 458 212 494 Z" fill="${s.lin([[0, "#ffe9a8"], [1, "#f0a93a"]])}"/>`,
    `<path d="M153 488 Q182 500 211 488" fill="none" stroke="#2a9a9a" stroke-width="7" stroke-linecap="round"/>`,
    `<circle cx="192" cy="508" r="2.9" fill="#2a1c3a"/><circle cx="204" cy="505" r="2.9" fill="#2a1c3a"/>`,
    `<path d="M204 510 Q210 508 212 514" fill="none" stroke="#c9856a" stroke-width="2.4" stroke-linecap="round"/>`,
    `<path d="M190 518 Q198 526 208 517" fill="none" stroke="#a84a48" stroke-width="2.8" stroke-linecap="round"/>`,
    `<circle cx="186" cy="517" r="4.8" fill="#ff8f8a" opacity="0.55"/>`,
    // warm rim light
    `<path d="M208 494 C216 502 214 524 206 536 C212 524 212 506 206 496 Z" fill="#fff6dc" opacity="0.75"/>`,
  );
  // little magic ripple where the boot crosses the frame
  s.add(
    strokePath("M168 684 q-12 -8 -22 0 M172 696 q-16 -10 -30 0", "#ffe9a8", 3, 'opacity="0.8"'),
    sparkle(236, 700, 7, "#fff6dc", 0.95), sparkle(206, 684, 5, "#fff", 0.9), sparkle(148, 666, 5, "#ffe9a8", 0.85),
  );
  // rain splashes
  s.add(
    strokePath("M52 726 q6 -8 12 0 M64 728 q5 -6 10 0 M90 756 q8 -10 16 0 M560 742 q6 -8 12 0", "#cfe0f8", 2.4, 'opacity="0.6"'),
  );
  s.vignette(0.36, "#081420");
}

/* ================================================================== */
/* 33 — Giant's Garden                                                 */
/* ================================================================== */

function sunPlant(s: Scene, sx: number, sy: number, r: number, seed = 1): string {
  const stemG = s.linAt([[0, "#3fa86a"], [1, "#1c6a52"]], 0, 720, 0, sy);
  let g = "";
  // stem
  g += strokePath(`M${f(sx)} 726 C${f(sx - 12)} ${f((726 + sy) / 2)} ${f(sx + 8)} ${f(sy + r * 1.6)} ${f(sx + 2)} ${f(sy + r * 0.9)}`, stemG, Math.max(4, r * 0.22));
  // leaves
  g += leaf(sx - 4, sy + r * 2.4 + 26, r * 1.5, -26, "#3f9a6a", "#a8e6b8");
  g += leaf(sx - 4, sy + r * 2.4 + 8, r * 1.4, -154, "#2f8a62", "#8fe0b0");
  // halo & orb
  g += s.halo(sx + 2, sy, r * 3.1, "#ffcf5b", 0.55, 0.36);
  // rays
  let rays = "";
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + seed * 0.3;
    const r1 = r * 1.18, r2 = r * (1.5 + (i % 2) * 0.22);
    rays += `<line x1="${f(sx + 2 + Math.cos(a) * r1)}" y1="${f(sy + Math.sin(a) * r1)}" x2="${f(sx + 2 + Math.cos(a) * r2)}" y2="${f(sy + Math.sin(a) * r2)}" stroke="#ffd166" stroke-width="${f(Math.max(3, r * 0.15))}" stroke-linecap="round"/>`;
  }
  g += rays;
  g += `<g filter="${s.glow(5, 1)}"><circle cx="${f(sx + 2)}" cy="${f(sy)}" r="${f(r)}" fill="${s.radAt([[0, "#fffdf0"], [0.45, "#ffe873"], [0.85, "#ffb02e"], [1, "#f28a1e"]], sx - r * 0.2, sy - r * 0.25, r * 1.6)}"/></g>`;
  g += `<ellipse cx="${f(sx - r * 0.24)}" cy="${f(sy - r * 0.3)}" rx="${f(r * 0.3)}" ry="${f(r * 0.2)}" fill="#ffffff" opacity="0.65" transform="rotate(-28 ${f(sx - r * 0.24)} ${f(sy - r * 0.3)})"/>`;
  // tiny seed dots
  g += leaf(sx + 2, sy - r * 0.1, r * 0.55, -60, "#ffd166", "#fff6dc");
  return g;
}

export function card33(s: Scene): void {
  const bg = s.lin([
    [0, "#081e2c"],
    [0.4, "#103a44"],
    [0.75, "#1b5750"],
    [1, "#0c2c30"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(3333, 34, [30, 30, 420, 280], ["#fff3cf", "#ffe9a8", "#b8f0e0"], { rMax: 1.8, sparkle: 0.24, sparkleR: 5 }));
  s.add(s.halo(90, 92, 84, "#ffe6a0", 0.4, 0.4));
  s.add(crescent(90, 92, 28, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));

  // greenhouse iron frame & glass panes
  s.add(
    `<path d="M20 800 L20 280 Q20 96 196 76 L460 76" fill="none" stroke="#1a4a52" stroke-width="14"/>`,
    `<path d="M20 280 Q20 96 196 76 L460 76" fill="none" stroke="#3a8a8a" stroke-width="4" opacity="0.6"/>`,
    `<path d="M118 80 L118 700 M236 76 L236 640 M20 262 Q150 232 320 256 M20 452 Q160 430 360 448" fill="none" stroke="#1a4a52" stroke-width="9"/>`,
    `<path d="M64 130 L150 86 L110 250 Z" fill="#ffffff" opacity="0.05"/><path d="M150 320 L210 286 L182 420 Z" fill="#ffffff" opacity="0.045"/>`,
    `<path d="M40 520 Q160 498 340 516" fill="none" stroke="#2a6a6a" stroke-width="3" opacity="0.5"/>`,
  );
  // hanging vines & lanterns from the top arch
  s.add(
    strokePath("M52 130 C64 180 48 220 66 262", "#2a7a5a", 5), leaf(56, 168, 30, -30, "#3f9a6a", "#a8e6b8"), leaf(54, 198, 28, -150, "#2f8a62", "#8fe0b0"), leaf(62, 230, 26, -20, "#3f9a6a", "#a8e6b8"),
    strokePath("M186 84 C178 130 196 160 186 196", "#2a7a5a", 5), leaf(184, 128, 28, -150, "#2f8a62", "#8fe0b0"), leaf(190, 156, 26, -30, "#3f9a6a", "#a8e6b8"),
    strokePath("M286 78 L286 140", "#3a8a8a", 2.6), s.halo(286, 158, 42, "#ffcf6b", 0.5, 0.4),
    `<path d="M272 142 L300 142 L296 172 L276 172 Z" fill="#ffd166" opacity="0.9"/><path d="M270 142 L302 142 L298 132 L274 132 Z" fill="#c98a3c"/><path d="M276 142 L276 172 M296 142 L296 172" stroke="#c98a3c" stroke-width="2.6"/>`,
  );

  // floor
  s.add(`<rect x="0" y="690" width="600" height="110" fill="${s.lin([[0, "#1a5450"], [0.4, "#113a3a"], [1, "#082024"]])}"/>`);
  s.add(`<path d="M0 690 L600 690" stroke="#3f8a80" stroke-width="4" opacity="0.6"/>`);
  s.add(`<path d="M0 736 L600 736 M0 776 L600 776 M140 690 L96 800 M320 690 L320 800 M480 690 L520 800" stroke="#0c2e32" stroke-width="3" opacity="0.6"/>`);

  // warm glow from the sun plants
  s.add(s.halo(190, 590, 290, "#ffb84a", 0.38, 0.45));

  // raised planter box & sun plants
  s.add(
    `<rect x="14" y="712" width="352" height="78" rx="14" fill="${s.linAt([[0, "#7a4a2e"], [0.5, "#5e3624"], [1, "#3c221a"]], 0, 712, 0, 790)}"/>`,
    `<rect x="14" y="712" width="352" height="12" rx="6" fill="#b8763e"/><path d="M50 734 L50 784 M120 734 L120 784 M200 734 L200 784 M280 734 L280 784 M336 734 L336 784" stroke="#3a2018" stroke-width="3" opacity="0.55"/>`,
    `<ellipse cx="190" cy="716" rx="166" ry="20" fill="#4a2e2a"/><ellipse cx="190" cy="712" rx="156" ry="15" fill="#5f3c30"/>`,
  );
  s.add(sunPlant(s, 80, 592, 25, 1));
  s.add(sunPlant(s, 144, 540, 32, 2));
  s.add(sunPlant(s, 212, 580, 24, 3));
  s.add(sunPlant(s, 272, 634, 19, 4));
  s.add(sunPlant(s, 118, 654, 17, 5));
  s.add(sunPlant(s, 316, 572, 20, 6));
  // tiny pots & buds
  s.add(
    `<g transform="translate(360 746)"><path d="M-20 -14 L20 -14 L14 24 L-14 24 Z" fill="#c9684a"/><rect x="-24" y="-22" width="48" height="10" rx="5" fill="#e8825a"/><ellipse cx="0" cy="-22" rx="18" ry="5" fill="#4a2e2a"/><path d="M0 -22 L0 -44" stroke="#3f9a6a" stroke-width="4"/><circle cx="0" cy="-50" r="10" fill="#ffe066" filter="${s.glow(4, 1)}"/></g>`,
    `<g transform="translate(416 760)"><path d="M-14 -10 L14 -10 L10 18 L-10 18 Z" fill="#b85a40"/><rect x="-17" y="-16" width="34" height="8" rx="4" fill="#d97a52"/><ellipse cx="0" cy="-18" rx="22" ry="8" fill="#3f8a6a"/><path d="M-6 -18 L-14 -34 M4 -18 L10 -38 M0 -18 L0 -44" stroke="#3f9a6a" stroke-width="3.4" stroke-linecap="round"/></g>`,
  );

  // GIANT (leaning in from the right)
  // torso
  s.add(
    `<path d="M318 810 C316 668 380 552 464 524 C540 508 600 536 632 590 L632 810 Z" fill="${s.linAt([[0, "#5fae7e"], [0.5, "#3a8a6a"], [1, "#1f5a54"]], 330, 520, 520, 800)}"/>`,
    `<path d="M372 566 C418 528 498 506 566 522 C596 530 618 548 630 568 C566 542 470 550 392 602 Z" fill="#fff3dc"/>`,
    // apron straps & pocket
    `<path d="M436 556 L452 640 M548 548 L574 630" stroke="#ffd166" stroke-width="10" stroke-linecap="round" opacity="0.9"/>`,
    `<rect x="454" y="678" width="112" height="82" rx="16" fill="#2f7a66"/><rect x="462" y="686" width="96" height="66" rx="11" fill="none" stroke="#7fd0a8" stroke-width="3" stroke-dasharray="6 7" opacity="0.7"/>`,
    // little flower in pocket
    `<path d="M510 686 L506 662" stroke="#3f9a6a" stroke-width="5" stroke-linecap="round"/><circle cx="505" cy="654" r="11" fill="#ffd166"/><circle cx="505" cy="654" r="4.6" fill="#c9852a"/>`,
    `<circle cx="446" cy="574" r="7" fill="#ffd166"/><circle cx="556" cy="566" r="7" fill="#ffd166"/>`,
  );
  // head
  s.add(s.halo(464, 256, 190, "#ffe0b0", 0.3, 0.45));
  const skinG = s.radAt([[0, "#ffe6c8"], [0.55, "#ffc89e"], [1, "#e8967a"]], 432, 214, 190);
  // hair curls under hat
  s.add(`<g fill="#a85a34"><circle cx="382" cy="196" r="22"/><circle cx="410" cy="176" r="20"/><circle cx="520" cy="174" r="20"/><circle cx="548" cy="196" r="22"/><circle cx="370" cy="224" r="16" fill="#8a4a2c"/><circle cx="560" cy="222" r="16" fill="#8a4a2c"/></g>`);
  s.add(`<ellipse cx="366" cy="272" rx="18" ry="25" fill="#ffc096"/><ellipse cx="366" cy="272" rx="8" ry="13" fill="#e8967a" opacity="0.7"/>`);
  s.add(`<circle cx="464" cy="252" r="98" fill="${skinG}"/>`);
  // face
  s.add(
    // cheeks & freckles
    ellipse(408, 296, 22, 15, "#ff9a8a", 'opacity="0.45"'), ellipse(530, 294, 22, 15, "#ff9a8a", 'opacity="0.45"'),
    // closed happy eyes
    strokePath("M392 250 C404 232 424 232 438 248", "#5a3222", 8), strokePath("M482 242 C498 226 520 226 536 244", "#5a3222", 8),
    // eyelash flicks
    strokePath("M392 250 l-8 4 M438 248 l8 4 M482 242 l-8 4 M536 244 l8 4", "#5a3222", 5, 'opacity="0.8"'),
    // bushy brows
    strokePath("M382 228 C398 210 426 208 446 218", "#8a5232", 12), strokePath("M476 214 C498 200 526 204 544 222", "#8a5232", 12),
    // nose
    `<ellipse cx="450" cy="268" rx="27" ry="21" fill="#ffb08a"/>`,
    `<path d="M438 274 C448 284 464 284 474 274" fill="none" stroke="#d9855e" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
    ellipse(458, 268, 9, 6, "#fff", 'opacity="0.4"'),
    // warm smile
    strokePath("M404 306 C432 344 486 342 512 300", "#7a3a2e", 8),
    strokePath("M416 322 C436 334 462 334 480 324", "#c96a5a", 5, 'opacity="0.55"'),
    // freckles
    dot(402, 286, 3.4, "#d9855e", 0.7), dot(414, 292, 3, "#d9855e", 0.7), dot(398, 298, 2.8, "#d9855e", 0.65),
    dot(532, 284, 3.4, "#d9855e", 0.7), dot(520, 292, 3, "#d9855e", 0.7), dot(538, 296, 2.8, "#d9855e", 0.65),
  );
  // straw hat
  s.add(
    `<ellipse cx="468" cy="186" rx="146" ry="40" fill="${s.linAt([[0, "#ffe9b0"], [0.5, "#f0c070"], [1, "#c98a45"]], 322, 0, 614, 0)}"/>`,
    `<ellipse cx="468" cy="190" rx="128" ry="30" fill="#b8763a" opacity="0.35"/>`,
    `<path d="M384 186 C388 96 548 96 552 186 C506 206 430 206 384 186 Z" fill="${s.linAt([[0, "#fff3cf"], [0.6, "#f6cf82"], [1, "#d99a50"]], 384, 0, 552, 0)}"/>`,
    `<path d="M400 168 C414 116 522 114 536 166" fill="none" stroke="#d99a50" stroke-width="3.4" opacity="0.55"/>`,
    `<path d="M392 184 C438 204 500 204 546 184 L548 200 C500 220 438 220 390 200 Z" fill="#2a9a8a"/>`,
    `<rect x="452" y="190" width="30" height="24" rx="5" fill="#ffd166"/><rect x="458" y="196" width="18" height="12" rx="3" fill="#c98a2a"/>`,
    // sprout on top
    strokePath("M470 108 C468 90 474 78 482 70", "#2f8a5a", 6), leaf(480, 72, 34, -34, "#4fb87a", "#b8f0c8"), leaf(476, 82, 28, -154, "#3fa86a", "#a8e6b8"),
  );

  // watering can + arm
  const can = `<g transform="translate(248 420) rotate(14)">` +
    `<rect x="-64" y="-54" width="128" height="104" rx="26" fill="${s.linAt([[0, "#5fc4bc"], [0.5, "#2f9a9a"], [1, "#1a6670"]], -64, 0, 64, 0)}"/>` +
    `<rect x="-64" y="-40" width="128" height="12" fill="#ffd166" opacity="0.85"/><rect x="-64" y="28" width="128" height="12" fill="#ffd166" opacity="0.85"/>` +
    `<path d="M-52 -20 C-56 -40 -40 -54 -20 -54" fill="none" stroke="#9fe6e0" stroke-width="6" stroke-linecap="round" opacity="0.55"/>` +
    // daisy emblem
    flowerHead(0, -2, 22, "#fff6e6", "#ffd166", 10, 12) +
    // spout
    `<path d="M-58 -10 L-130 -58 L-142 -40 L-64 24 Z" fill="#2a8a92"/><path d="M-64 -8 L-128 -50" stroke="#7fd8d0" stroke-width="4" opacity="0.6"/>` +
    `<ellipse cx="-140" cy="-52" rx="15" ry="27" fill="#1f747c" transform="rotate(-34 -140 -52)"/><circle cx="-142" cy="-56" r="3" fill="#9fe6e0"/><circle cx="-136" cy="-48" r="2.6" fill="#9fe6e0"/><circle cx="-146" cy="-44" r="2.6" fill="#9fe6e0"/>` +
    // handles
    `<path d="M58 -30 C114 -42 116 34 58 34" fill="none" stroke="#2a8a8a" stroke-width="18" stroke-linecap="round"/>` +
    `<path d="M58 -30 C114 -42 116 34 58 34" fill="none" stroke="#8fe0d8" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M-26 -54 C-18 -92 34 -92 40 -54" fill="none" stroke="#2a8a8a" stroke-width="12" stroke-linecap="round"/>` +
    `</g>`;
  s.add(can);
  // giant's arm & hand gripping the can handle
  s.add(
    strokePath("M446 604 C412 550 372 478 350 436", "#fff3dc", 56),
    strokePath("M438 588 C406 540 372 478 350 436", "#ffe6c0", 26, 'opacity="0.55"'),
    `<path d="M338 456 C350 448 368 454 376 468 L366 486 C352 480 340 470 334 462 Z" fill="#ffd166"/>`,
    `<ellipse cx="338" cy="422" rx="36" ry="31" fill="#ffc89e"/>`,
    `<ellipse cx="316" cy="408" rx="22" ry="10" fill="#ffd3ae" transform="rotate(-24 316 408)"/>`,
    `<ellipse cx="330" cy="398" rx="22" ry="10" fill="#ffc89e" transform="rotate(-14 330 398)"/>`,
    `<ellipse cx="344" cy="404" rx="20" ry="10" fill="#ffc89e" transform="rotate(-4 344 404)"/>`,
    `<ellipse cx="352" cy="418" rx="18" ry="10" fill="#f6b890" transform="rotate(8 352 418)"/>`,
    `<path d="M316 436 C326 448 344 452 360 446" fill="none" stroke="#d9855e" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
  );

  // sparkling water stream from the can onto the suns
  const waterG = s.linAt([[0, "#d6f8ff", 0.9], [1, "#8fe6e0", 0.25]], 130, 336, 150, 580);
  s.add(`<g filter="${s.glow(4, 1)}" fill="none" stroke="${waterG}" stroke-width="5" stroke-linecap="round">` +
    `<path d="M128 352 C98 400 72 470 80 540"/><path d="M128 352 C128 420 136 474 144 514"/><path d="M128 352 C160 404 196 448 228 500"/><path d="M128 352 C140 416 190 500 250 566"/><path d="M128 352 C112 414 100 470 106 500"/>` +
    `</g>`);
  s.add(scatter(3334, 42, [64, 360, 290, 590], ["#d6f8ff", "#ffffff", "#fff3c4", "#8fe6e0"], 2, 5.2, 0.55, 0.95));
  s.add(sparkle(146, 456, 7, "#fff6ff", 0.95), sparkle(112, 484, 6, "#ffffff", 0.9), sparkle(206, 486, 6, "#fff3c4", 0.9), sparkle(182, 430, 5, "#d6f8ff", 0.85));

  // foreground pots & ferns bottom-left/right
  s.add(
    leaf(8, 804, 110, -58, "#0b2c2e", "#3a8a7a"), leaf(52, 810, 86, -84, "#103a38", "#4a9a88"),
    foliageCluster(24, 772, 50, ["#0a2628", "#0f3838", "#082022"], 331, 8),
  );
  s.add(
    `<g transform="translate(574 772)"><path d="M-30 -18 L30 -18 L22 34 L-22 34 Z" fill="#c9684a"/><rect x="-36" y="-28" width="72" height="12" rx="6" fill="#e8825a"/><ellipse cx="0" cy="-28" rx="28" ry="7" fill="#4a2e2a"/><path d="M0 -28 C-10 -64 -26 -84 -44 -96 M0 -28 C2 -66 14 -90 30 -102 M0 -28 C8 -58 30 -70 48 -72" fill="none" stroke="#2f8a5a" stroke-width="5" stroke-linecap="round"/>${leaf(-26, -70, 34, -150, "#3f9a6a", "#a8e6b8")}${leaf(20, -72, 34, -34, "#2f8a62", "#8fe0b0")}${leaf(40, -68, 30, -8, "#3f9a6a", "#a8e6b8")}</g>`,
  );
  // butterfly + sparkles
  s.add(
    `<g transform="translate(318 470) rotate(-16)"><path d="M0 0 C-14 -18 -24 -6 -3 5 Z" fill="#ffe9a8"/><path d="M0 0 C14 -18 24 -6 3 5 Z" fill="#ffd166"/><path d="M0 2 C-10 14 -20 8 -3 3 Z" fill="#fff3cf"/><path d="M0 2 C10 14 20 8 3 3 Z" fill="#f2b84a"/></g>`,
  );
  s.add(scatter(3335, 22, [40, 420, 420, 700], ["#ffe08a", "#fff3c4", "#bff0e8"], 1.4, 3.2, 0.4, 0.9));
  s.add(sparkle(236, 380, 7, "#fff6dc", 0.9), sparkle(300, 640, 6, "#ffe9a8", 0.85), sparkle(560, 420, 6, "#bff0e8", 0.8), sparkle(74, 292, 5, "#fff", 0.8));
  s.vignette(0.4, "#04161c");
}

/* ================================================================== */
/* 34 — The Owl's Letter                                               */
/* ================================================================== */

export function card34(s: Scene): void {
  const sky = s.lin([
    [0, "#121236"],
    [0.3, "#242058"],
    [0.58, "#513476"],
    [0.82, "#a3537e"],
    [1, "#e88a6a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(3434, 72, [0, 0, 600, 520], ["#fff7d6", "#ffe9a8", "#d8c8ff", "#ffd1dc"], { rMax: 2.1, sparkle: 0.18, sparkleR: 7 }));
  s.add(s.halo(98, 94, 100, "#ffe6a0", 0.4, 0.4));
  s.add(crescent(98, 94, 34, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));
  s.add(cloud(190, 170, 200, "#5a4488", 0.4), cloud(420, 110, 190, "#4a3c80", 0.35), cloud(120, 330, 170, "#8a4f8a", 0.4), cloud(510, 380, 160, "#b86a8a", 0.35));
  // distant hills & trees
  s.add(ridge([[0, 590], [100, 556], [210, 586], [320, 556], [420, 584]], "#2a2058", 820, { opacity: 0.95 }));
  s.add(ridge([[0, 640], [130, 610], [280, 634], [400, 610], [470, 626], [470, 820], [0, 820]], "#1a1540", 820));
  s.add([24, 70, 120, 200, 250, 290].map((x, i) => pine(x, 660 + (i % 3) * 10, 62 + (i % 3) * 22, "#120f34", 0.95)).join(""));
  s.add(s.halo(430, 640, 240, "#ff9f7a", 0.2, 0.45));

  // HOUSE (right side)
  s.add(s.halo(442, 452, 230, "#ffcf7b", 0.42, 0.45));
  // wall
  s.add(`<rect x="296" y="256" width="320" height="544" fill="${s.linAt([[0, "#2e2554"], [0.55, "#221b44"], [1, "#130f2a"]], 296, 250, 600, 800)}"/>`);
  // faint bricks
  {
    let br = "";
    const rand = rng(3401);
    for (let r = 0; r < 11; r++) {
      const y = 290 + r * 46;
      br += `<path d="M300 ${y} L600 ${y}" stroke="#3f356e" stroke-width="2.2" opacity="0.4"/>`;
      for (let x = 304 + (r % 2) * 34; x < 600; x += 68) br += `<path d="M${x} ${y} L${x} ${y + 46}" stroke="#3f356e" stroke-width="2.2" opacity="0.3"/>`;
    }
    s.add(br);
    void rand;
  }
  // roof
  s.add(`<path d="M250 264 L600 128 L600 212 L306 314 Z" fill="${s.linAt([[0, "#3f326a"], [1, "#241c48"]], 260, 140, 560, 300)}"/>`);
  s.add(`<path d="M250 264 L600 128 L600 146 L262 280 Z" fill="#5a4a8a" opacity="0.55"/>`);
  s.add(`<path d="M300 278 L600 170 M330 284 L600 194" stroke="#1c1538" stroke-width="3.4" opacity="0.6"/>`);
  {
    let tiles = "";
    for (let i = 0; i < 9; i++) {
      const t = 0.12 + i * 0.1;
      const x = 300 + t * 290;
      const y = 254 - t * 96;
      tiles += `<path d="M${f(x)} ${f(y)} C${f(x + 10)} ${f(y + 14)} ${f(x + 30)} ${f(y + 16)} ${f(x + 40)} ${f(y + 10)}" fill="none" stroke="#6a5a9c" stroke-width="3" opacity="0.45"/>`;
    }
    s.add(tiles);
  }
  // chimney & smoke
  s.add(
    `<rect x="524" y="92" width="38" height="92" fill="#2f2658"/><rect x="518" y="84" width="50" height="14" rx="5" fill="#463a7a"/>`,
    `<path d="M540 276 C548 280 552 270 558 276 M540 306 C548 310 552 300 558 306" stroke="#241c48" stroke-width="3" opacity="0.5" fill="none"/>`,
    `<g opacity="0.55"><circle cx="548" cy="68" r="10" fill="#bfb0e0"/><circle cx="562" cy="48" r="14" fill="#bfb0e0"/><circle cx="584" cy="24" r="18" fill="#d8c8f0" opacity="0.7"/></g>`,
  );

  // WINDOW opening
  s.add(`<rect x="334" y="330" width="210" height="252" rx="12" fill="#5a3526"/>`);
  s.add(`<rect x="348" y="344" width="182" height="224" rx="6" fill="${s.linAt([[0, "#fff3cc"], [0.5, "#ffd184"], [1, "#e88a4a"]], 0, 344, 0, 568)}"/>`);
  const winClip = s.clipRaw('<rect x="348" y="344" width="182" height="224" rx="6"/>');
  s.add(`<g clip-path="${winClip}">`);
  // interior hints: curtain, shelf items, warm lamp glow
  s.add(s.halo(432, 470, 130, "#fff3c4", 0.55, 0.4));
  s.add(`<path d="M488 340 C470 392 478 456 498 498 L534 532 L534 340 Z" fill="#ffe6c8"/>`);
  s.add(`<path d="M498 340 C488 392 494 450 510 490 M512 340 C506 392 510 446 522 480" fill="none" stroke="#e8b88a" stroke-width="3.4" opacity="0.7"/>`);
  s.add(`<path d="M486 448 C498 452 512 460 520 470 L512 480 C504 470 494 462 482 460 Z" fill="#ef6f6c"/>`);
  // little shelf with star ornament + books silhouettes
  s.add(`<rect x="360" y="392" width="58" height="7" rx="3" fill="#c9854a" opacity="0.75"/>`, `<rect x="366" y="372" width="9" height="20" fill="#e2554a" opacity="0.65"/><rect x="377" y="366" width="8" height="26" fill="#2f8a9a" opacity="0.65"/><rect x="387" y="374" width="9" height="18" fill="#8a5a9a" opacity="0.65"/>`, star5(408, 382, 7, "#ffd166", 0.85, -90));
  s.add(`<path d="M360 520 C370 504 384 496 398 498" fill="none" stroke="#c9854a" stroke-width="4" opacity="0.5"/>`);
  s.add(`</g>`);

  // GIRL leaning out of the window
  s.add(
    // nightgown torso
    `<path d="M404 530 C410 500 452 494 472 522 L482 590 L398 590 Z" fill="${s.lin([[0, "#fff6ea"], [1, "#ffe2c8"]])}"/>`,
    `<path d="M404 532 C422 544 452 542 474 524" fill="none" stroke="#ef8f8a" stroke-width="6" stroke-linecap="round" opacity="0.85"/>`,
    // arm reaching toward the owl
    `<path d="M412 534 C392 532 372 522 354 510" fill="none" stroke="#fff6ea" stroke-width="18" stroke-linecap="round"/>`,
    `<path d="M412 538 C392 536 372 526 354 514" fill="none" stroke="#ffe0c8" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`,
    `<circle cx="348" cy="508" r="10" fill="#ffe2c8"/><path d="M342 506 l-8 -6 M344 510 l-9 -1 M346 514 l-7 4" stroke="#ffe2c8" stroke-width="5" stroke-linecap="round"/>`,
    // other arm resting on sill
    `<path d="M468 538 C486 550 500 558 510 562" fill="none" stroke="#fff6ea" stroke-width="17" stroke-linecap="round"/>`,
    `<circle cx="514" cy="564" r="9" fill="#ffe2c8"/>`,
    // hair back flowing
    `<path d="M444 448 C478 446 496 482 494 540 C486 566 466 578 450 566 C464 526 460 484 440 464 Z" fill="#7a3a2a"/>`,
    `<path d="M468 470 C480 496 478 530 468 560" fill="none" stroke="#a3533a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    // head
    `<circle cx="432" cy="468" r="31" fill="#ffe2c8"/>`,
    `<path d="M401 466 C400 438 422 428 446 434 C468 440 474 460 466 476 C452 458 424 454 404 470 Z" fill="#7a3a2a"/>`,
    `<path d="M406 458 C396 470 396 488 404 500 C398 486 400 470 410 460 Z" fill="#7a3a2a"/>`,
    // eyes looking left toward the owl
    `<ellipse cx="420" cy="468" rx="8.5" ry="9.5" fill="#fffaf0"/><circle cx="416" cy="469" r="5" fill="#3a2448"/><circle cx="414.4" cy="467" r="1.8" fill="#fff"/>`,
    `<ellipse cx="440" cy="467" rx="8" ry="9" fill="#fffaf0"/><circle cx="436" cy="468" r="4.6" fill="#3a2448"/><circle cx="434.6" cy="466" r="1.6" fill="#fff"/>`,
    `<path d="M408 456 Q420 450 430 456 M434 455 Q444 449 452 455" fill="none" stroke="#7a3a2a" stroke-width="3" stroke-linecap="round"/>`,
    // smile & cheeks
    `<path d="M420 485 Q430 496 443 483 Q432 500 420 485 Z" fill="#c9484a"/><path d="M424 491 Q431 494 438 490" fill="none" stroke="#ff9a9a" stroke-width="3" stroke-linecap="round"/>`,
    `<circle cx="410" cy="482" r="6" fill="#ff8f8a" opacity="0.55"/><circle cx="450" cy="480" r="5.6" fill="#ff8f8a" opacity="0.5"/>`,
  );

  // window sill & flower box
  s.add(`<rect x="322" y="574" width="236" height="18" rx="6" fill="#8a5540"/>`, `<rect x="330" y="592" width="220" height="10" fill="#4a3566" opacity="0.65"/>`);
  // open casements (in front of wall, framing the sides)
  s.add(
    `<path d="M334 338 L280 368 L280 606 L334 578 Z" fill="#1f6a74"/>`,
    `<path d="M294 384 L326 366 L326 434 L294 452 Z" fill="#ffd98a" opacity="0.75"/><path d="M294 468 L326 450 L326 518 L294 536 Z" fill="#ffd98a" opacity="0.75"/>`,
    `<path d="M280 368 L334 338 M294 384 L326 366 M294 452 L326 434 M294 536 L326 518" fill="none" stroke="#3a9aa0" stroke-width="4" opacity="0.8"/>`,
    `<path d="M334 338 L280 368 L280 606 L334 578 Z" fill="none" stroke="#154e58" stroke-width="5"/>`,
    `<path d="M542 338 L594 368 L594 606 L542 578 Z" fill="#1f6a74"/>`,
    `<path d="M550 384 L582 368 L582 436 L550 452 Z" fill="#ffd98a" opacity="0.75"/><path d="M550 468 L582 452 L582 520 L550 536 Z" fill="#ffd98a" opacity="0.75"/>`,
    `<path d="M594 368 L542 338 M550 384 L582 368 M550 452 L582 436 M550 536 L582 520" fill="none" stroke="#3a9aa0" stroke-width="4" opacity="0.8"/>`,
    `<path d="M542 338 L594 368 L594 606 L542 578 Z" fill="none" stroke="#154e58" stroke-width="5"/>`,
    `<circle cx="340" cy="378" r="4.4" fill="#ffd166"/><circle cx="340" cy="562" r="4.4" fill="#ffd166"/><circle cx="538" cy="378" r="4.4" fill="#ffd166"/><circle cx="538" cy="562" r="4.4" fill="#ffd166"/>`,
  );
  // window box with flowers
  s.add(`<rect x="336" y="592" width="204" height="30" rx="8" fill="#6b4030"/>`, `<rect x="336" y="592" width="204" height="8" rx="4" fill="#9a6146"/>`);
  s.add(
    leaf(352, 594, 38, -130, "#1f6a4a", "#7fd8a8"), leaf(372, 594, 34, -50, "#2f8a62", "#a8f0c8"), leaf(400, 594, 36, -120, "#1f6a4a", "#7fd8a8"),
    leaf(446, 594, 36, -60, "#2f8a62", "#a8f0c8"), leaf(478, 594, 38, -130, "#1f6a4a", "#7fd8a8"), leaf(516, 594, 34, -40, "#2f8a62", "#a8f0c8"),
    strokePath("M352 594 C340 616 342 634 332 648", "#2f8a62", 5), leaf(340, 624, 26, -100, "#3fa86a", "#a8f0c8"), strokePath("M520 594 C532 612 530 630 542 646", "#2f8a62", 5), leaf(532, 620, 26, -70, "#3fa86a", "#a8f0c8"),
    flowerHead(358, 574, 16, "#ff9fb8", "#ffe08a", 6, 10), flowerHead(392, 562, 19, "#fff3dc", "#ffb703", 7, -8), flowerHead(432, 570, 17, "#ef6f6c", "#ffe08a", 6, 14), flowerHead(470, 560, 20, "#ffd166", "#e8933a", 7, 6), flowerHead(504, 572, 16, "#c9a8ff", "#ffe08a", 6, -10), flowerHead(528, 582, 12, "#ff9fb8", "#ffe08a", 6, 16),
    flowerHead(336, 652, 11, "#ff9fb8", "#ffe08a", 6, 8), flowerHead(540, 650, 11, "#fff3dc", "#ffb703", 6, -6),
  );
  // lantern on the sill
  s.add(
    s.halo(516, 552, 46, "#ffcf6b", 0.55, 0.4),
    `<path d="M506 574 L506 548 C506 534 526 534 526 548 L526 574 Z" fill="#fff3c4" opacity="0.85" filter="${s.glow(3, 2)}"/>`,
    `<path d="M500 574 L532 574 L528 560 L504 560 Z" fill="#ffd166"/><path d="M500 574 L532 574" stroke="#8a5a34" stroke-width="4"/><path d="M506 544 L506 556 M526 544 L526 556 M516 540 L516 556" stroke="#8a5a34" stroke-width="3"/>`,
    `<circle cx="516" cy="564" r="5" fill="#ffb347"/>`,
  );

  // BARN OWL carrying the glowing letter
  s.add(s.halo(214, 356, 170, "#fff3cf", 0.25, 0.45));
  s.add(
    // far wing (left)
    `<path d="M196 352 C158 306 106 260 40 234 C68 286 92 338 120 386 C150 400 178 382 196 352 Z" fill="#e4daee"/>`,
    `<path d="M66 266 q8 18 26 22 M86 304 q10 18 28 22 M108 342 q10 16 28 20 M130 374 q10 12 22 14" fill="none" stroke="#c4b6dc" stroke-width="3.4" stroke-linecap="round"/>`,
    // tail
    `<path d="M194 416 L182 462 L202 448 L216 466 L230 424 Z" fill="#efe6f6"/>`,
    // body
    `<ellipse cx="214" cy="382" rx="39" ry="49" fill="${s.radAt([[0, "#ffffff"], [0.6, "#f4ecf8"], [1, "#cabce0"]], 200, 352, 80)}"/>`,
    `<path d="M188 374 q8 10 16 0 M206 386 q8 10 16 0 M196 400 q8 10 16 0 M216 372 q8 10 16 0 M220 392 q8 10 16 0" fill="none" stroke="#d0c0e0" stroke-width="3.2" stroke-linecap="round"/>`,
    // near wing (right, raised toward the window)
    `<path d="M226 344 C262 298 316 242 376 212 C356 266 336 320 304 364 C280 382 248 372 226 344 Z" fill="#fffaf0"/>`,
    `<path d="M262 356 q6 -14 20 -16 M288 332 q8 -14 22 -16 M314 302 q8 -14 22 -14 M338 270 q8 -12 20 -14" fill="none" stroke="#d8c8e0" stroke-width="3.4" stroke-linecap="round"/>`,
    `<path d="M226 344 C262 298 316 242 376 212" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
    // head & tufts
    `<path d="M214 318 L200 284 L230 306 Z" fill="#fffaf0"/><path d="M250 304 L272 278 L272 314 Z" fill="#fffaf0"/>`,
    `<circle cx="240" cy="336" r="32" fill="#fffaf0"/>`,
    // facial disc
    `<path d="M212 334 C212 310 242 304 254 322 C266 304 292 312 290 336 C288 360 264 368 252 354 C240 368 214 358 212 334 Z" fill="#ffffff" stroke="#e0d2ec" stroke-width="3.4"/>`,
    // eyes
    `<circle cx="234" cy="336" r="13.5" fill="#ffd166"/><circle cx="240" cy="336" r="7" fill="#1c1a3a"/><circle cx="242.6" cy="333" r="2.6" fill="#fff"/>`,
    `<circle cx="270" cy="334" r="13.5" fill="#ffd166"/><circle cx="276" cy="334" r="7" fill="#1c1a3a"/><circle cx="278.6" cy="331" r="2.6" fill="#fff"/>`,
    `<path d="M222 320 Q234 314 246 320 M262 318 Q274 312 284 322" fill="none" stroke="#d8c8e0" stroke-width="3.6" stroke-linecap="round"/>`,
    // beak
    `<path d="M248 344 L264 352 L246 358 Z" fill="#ffb703"/><path d="M248 350 L262 352" stroke="#d98a1e" stroke-width="2.4"/>`,
    // talons tucked
    `<path d="M204 426 l-6 12 M212 430 l-2 13 M220 430 l4 12" stroke="#ffb703" stroke-width="5" stroke-linecap="round"/>`,
  );
  // glowing letter in the owl's beak
  s.add(s.halo(320, 402, 86, "#ffd166", 0.6, 0.4));
  s.add(strokePath("M260 356 C276 362 290 366 302 374", "#ef8f8a", 4));
  s.add(`<g filter="${s.glow(4, 2)}">${envelope(324, 404, 64, "#fff6e6", "#c98a3a", 14, "#ef5f7a")}</g>`);
  s.add(sparkle(350, 442, 8, "#fff6dc", 0.95), sparkle(370, 400, 6, "#ffe9a8", 0.9), sparkle(296, 446, 6, "#fff", 0.9), sparkle(346, 366, 5, "#ffe9a8", 0.85));
  // sparkle trail from the letter toward the window
  s.add(dust(3436, 34, [352, 406], [400, 500], 40, ["#ffe9a8", "#fff6dc", "#ffd1c8"], { rMax: 2.8, sparkle: 0.34 }));

  // ivy climbing wall & roof edge
  s.add(
    strokePath("M312 800 C304 720 320 650 310 580 C302 530 320 480 314 420", "#1f5a4a", 6),
    leaf(312, 720, 32, -140, "#2f8a62", "#a8f0c8"), leaf(310, 680, 28, -30, "#1f6a52", "#7fe0b0"), leaf(312, 630, 30, -150, "#35a070", "#a8f0c8"), leaf(312, 560, 28, -40, "#2f8a62", "#a8f0c8"), leaf(314, 500, 26, -140, "#1f6a52", "#7fe0b0"), leaf(314, 446, 24, -30, "#35a070", "#a8f0c8"),
    roseSmall(306, 590, 18, 10, "#a81238", "#e0305a", "#ff8fa3"), roseSmall(322, 656, 16, -8, "#b0143f", "#e5385a", "#ff9aae"), roseSmall(306, 470, 15, 12, "#a81238", "#e0305a", "#ff8fa3"),
  );

  // foreground branch (bottom-left)
  s.add(
    `<path d="M-10 800 C30 760 86 728 156 704 C100 730 56 768 30 800 Z" fill="#0e0b26"/>`,
    strokePath("M-10 770 C34 746 84 716 130 682", "#0e0b26", 9),
    leaf(40, 748, 44, -120, "#141236", "#3a3a7a"), leaf(84, 728, 42, -60, "#100e2c", "#3a3a7a"), leaf(118, 706, 40, -140, "#141236", "#4a3a7a"), leaf(146, 690, 36, -30, "#100e2c", "#3a3a7a"),
    `<circle cx="66" cy="746" r="9" fill="#ef8f8a" opacity="0.85"/><circle cx="66" cy="746" r="3.6" fill="#ffe08a"/><circle cx="122" cy="698" r="8" fill="#ffd166" opacity="0.85"/><circle cx="122" cy="698" r="3.2" fill="#e8933a"/>`,
  );
  s.add(scatter(3437, 20, [20, 520, 320, 760], ["#ffe9a8", "#ffd1c8", "#fff6dc"], 1.4, 3.2, 0.35, 0.9));
  s.add(s.halo(180, 610, 20, "#ffe08a", 0.45, 0.4), s.halo(270, 700, 18, "#ffd1c8", 0.45, 0.4), s.halo(80, 640, 20, "#ffe9a8", 0.4, 0.4));
  s.add(sparkle(150, 250, 8, "#fff6dc", 0.9), sparkle(300, 170, 6, "#ffe9a8", 0.85), sparkle(468, 300, 6, "#fff", 0.8));
  s.vignette(0.42, "#080820");
}

/* ================================================================== */
/* 35 — Swing to the Stars                                             */
/* ================================================================== */

export function card35(s: Scene): void {
  const sky = s.lin([
    [0, "#070b32"],
    [0.28, "#151856"],
    [0.55, "#2e2676"],
    [0.78, "#503688"],
    [1, "#2a2160"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(3535, 106, [0, 0, 600, 640], ["#fff7d6", "#ffe9a8", "#d8c8ff", "#bcd4ff", "#ffd1dc"], { rMax: 2.1, sparkle: 0.2, sparkleR: 7.5 }));
  s.add(ellipse(300, 210, 290, 46, "#8a7cff", 'opacity="0.2" filter="' + s.blur(24) + '" transform="rotate(-24 300 210)"'));
  s.add(ellipse(360, 150, 200, 28, "#ffd6f0", 'opacity="0.16" filter="' + s.blur(18) + '" transform="rotate(-24 360 150)"'));

  // GIANT CRESCENT MOON (hammock for the swing)
  s.add(s.halo(392, 194, 260, "#ffcf6b", 0.5, 0.45));
  const moonG = s.lin([[0, "#fff7d8"], [0.3, "#ffd97e"], [0.65, "#f5a545"], [1, "#d4782e"]], 0.2, 0, 0.55, 1);
  s.add(`<g transform="translate(376 172) rotate(-148)" filter="${s.glow(10, 2)}">`);
  s.add(crescent(0, 0, 128, moonG, 0));
  s.add(`<ellipse cx="-128" cy="18" rx="16" ry="12" fill="#c9782c" opacity="0.2" transform="rotate(-20 -128 18)"/>`, `<ellipse cx="-98" cy="58" rx="10" ry="7" fill="#c9782c" opacity="0.2"/>`, `<ellipse cx="-138" cy="-34" rx="9" ry="7" fill="#c9782c" opacity="0.17"/>`);
  s.add(`<path d="M-146 -8 C-152 -24 -150 -42 -142 -56" fill="none" stroke="#fff6d6" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`);
  s.add(`</g>`);
  // anchor rings on the moon
  s.add(
    s.halo(316, 272, 26, "#ffe08a", 0.55, 0.4),
    `<circle cx="316" cy="272" r="9" fill="none" stroke="#ffd166" stroke-width="5"/>`,
    s.halo(444, 266, 26, "#ffe08a", 0.55, 0.4),
    `<circle cx="444" cy="266" r="9" fill="none" stroke="#ffd166" stroke-width="5"/>`,
  );

  // SWING ROPES & SEAT
  s.add(s.halo(264, 510, 110, "#fff3cf", 0.26, 0.42));
  s.add(
    strokePath("M316 276 C292 350 250 430 208 512", "#ffedd0", 5),
    strokePath("M316 276 C292 350 250 430 208 512", "#ffffff", 2, 'opacity="0.65"'),
    strokePath("M444 270 C422 350 374 440 322 522", "#ffedd0", 5),
    strokePath("M444 270 C422 350 374 440 322 522", "#ffffff", 2, 'opacity="0.65"'),
    // knots around rings
    `<path d="M310 282 l12 -10 M312 274 l12 10 M438 276 l12 -10 M440 268 l12 10" stroke="#ffedd0" stroke-width="4" stroke-linecap="round"/>`,
    // seat plank
    `<path d="M196 508 L330 522" stroke="#b8763a" stroke-width="15" stroke-linecap="round"/>`,
    `<path d="M196 505 L330 519" stroke="#e8b06a" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M200 502 L328 515" stroke="#ffe6b8" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>`,
  );

  // CHILD swinging out
  s.add(
    `<g>` +
      // back arm gripping the left rope
      `<path d="M272 456 C258 446 248 440 242 434" fill="none" stroke="#ffd9bc" stroke-width="12" stroke-linecap="round"/>`,
      `<circle cx="241" cy="432" r="8.4" fill="#ffd9bc"/>` +
      // legs kicked forward
      `<path d="M276 500 C296 498 316 504 332 518 C338 524 338 534 330 538" fill="none" stroke="#ffd9bc" stroke-width="15" stroke-linecap="round"/>` +
      `<path d="M268 508 C286 514 302 526 314 542 C318 550 314 558 306 560" fill="none" stroke="#ffd3b0" stroke-width="15" stroke-linecap="round"/>` +
      `<ellipse cx="332" cy="544" rx="14" ry="9" fill="#f2705b" transform="rotate(28 332 544)"/><ellipse cx="306" cy="566" rx="14" ry="9" fill="#e8555a" transform="rotate(34 306 566)"/>` +
      // skirt flowing back
      `<path d="M248 492 C222 498 190 496 158 480 C178 518 220 538 264 524 C276 518 282 506 284 496 Z" fill="${s.lin([[0, "#ffb3a0"], [0.55, "#f2705b"], [1, "#c93a55"]])}"/>` +
      `<path d="M166 486 C188 512 224 528 262 520" fill="none" stroke="#ffe0c8" stroke-width="4" stroke-linecap="round" opacity="0.85"/>` +
      // torso dress
      `<path d="M270 452 C286 442 308 446 316 462 C314 484 300 502 280 508 C264 500 258 474 270 452 Z" fill="${s.lin([[0, "#fff6e8"], [1, "#ffe0c8"]])}"/>` +
      `<path d="M262 490 C276 498 294 500 308 494 L304 506 C290 512 272 508 258 500 Z" fill="#ffd166"/>` +
      // front arm gripping the right rope
      `<path d="M312 462 C326 452 342 444 354 440" fill="none" stroke="#fff1dc" stroke-width="13" stroke-linecap="round"/>` +
      `<circle cx="356" cy="439" r="8.8" fill="#ffd9bc"/>` +
      // head, looking up at the stars
      `<circle cx="296" cy="424" r="27" fill="#ffd9bc"/>` +
      `<path d="M270 420 C266 396 288 386 310 392 C326 398 330 414 322 426 C310 412 288 410 272 422 Z" fill="#2a1c48"/>` +
      `<path d="M276 408 C250 398 220 406 190 424 C214 428 236 438 256 450 C262 434 268 420 276 408 Z" fill="#2a1c48"/>` +
      `<path d="M262 444 C240 438 218 438 200 444" fill="none" stroke="#4a3a78" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>` +
      star5(316, 404, 7, "#ffe08a", 0.95, -90) +
      `<circle cx="303" cy="424" r="3" fill="#2a1c3a"/><circle cx="315" cy="419" r="3" fill="#2a1c3a"/>` +
      `<path d="M301 436 Q308 443 316 434" fill="none" stroke="#a84a48" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="297" cy="434" r="5" fill="#ff8f8a" opacity="0.55"/>` +
      `</g>`,
  );

  // motion arc with stardust
  s.add(
    `<path d="M368 574 C320 620 226 624 162 580 C122 552 102 516 100 476" fill="none" stroke="#ffe08a" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="3 13" opacity="0.75"/>`,
  );
  s.add(dust(3536, 42, [310, 600], [150, 590], 50, ["#fff6dc", "#ffe9a8", "#bfe6ff", "#ffd1f0"], { rMax: 3.2, sparkle: 0.38 }));
  // little stars drifting near the swing
  s.add(sparkle(176, 470, 8, "#ffe9a8", 0.9), sparkle(386, 430, 8, "#fff6dc", 0.95), sparkle(236, 580, 7, "#fff", 0.9), sparkle(420, 336, 7, "#ffe9a8", 0.9), sparkle(524, 268, 7, "#fff6dc", 0.9), sparkle(268, 318, 6, "#bfe6ff", 0.85), star5(146, 530, 7, "#ffe08a", 0.9), star5(478, 420, 6, "#fff3cf", 0.9), star5(358, 520, 6, "#ffd1f0", 0.85));

  // SLEEPING TOWN below
  s.add(s.halo(300, 700, 280, "#ff9a7a", 0.2, 0.45));
  s.add(ridge([[0, 640], [110, 614], [230, 638], [360, 610], [480, 634], [600, 612]], "#1e1a54", 820));
  s.add(cityRow(3501, 706, "#241d5a", "#ffcf7b", 10, 48, 98, 0.3, 0.95, ["#2c2468", "#1f1a52"]));
  s.add(cityRow(3502, 748, "#17143f", "#ffcf7b", 8, 76, 134, 0.4, 1, ["#1f1a4e", "#141138"]));
  s.add(cloudBank(750, 8, 230, "#5a4a9a", 0.5, 820, 0.22));
  // tiny clock spire on a town building
  s.add(`<rect x="414" y="628" width="16" height="70" fill="#1f1a50"/><path d="M408 628 L422 592 L436 628 Z" fill="#2c2468"/><circle cx="422" cy="646" r="8" fill="#ffe08a" opacity="0.9"/>`);

  // foreground rooftop (bottom-left) with cat, and tree (bottom-right)
  s.add(
    `<path d="M-10 810 L-10 752 L130 726 L280 772 L280 810 Z" fill="${s.linAt([[0, "#15123c"], [1, "#08071e"]], 0, 720, 0, 800)}"/>`,
    `<path d="M-10 752 L130 726 L280 772" fill="none" stroke="#3a347a" stroke-width="4" opacity="0.8"/>`,
    `<rect x="52" y="690" width="34" height="56" fill="#121036"/><rect x="46" y="684" width="46" height="10" rx="4" fill="#22205a"/>`,
    // cat on the roof
    `<g transform="translate(150 732)"><path d="M14 0 C40 2 52 -14 44 -32 C40 -42 28 -42 27 -33 C34 -35 37 -27 33 -19 C28 -8 18 -5 6 -6 Z" fill="#080720"/><path d="M-14 0 C-20 -22 -14 -46 0 -54 C8 -58 18 -56 22 -50 C32 -40 32 -20 24 0 Z" fill="#0a0824"/><path d="M-10 -66 L-13 -88 L2 -74 Z" fill="#0a0824"/><path d="M10 -74 L24 -88 L24 -64 Z" fill="#0a0824"/><circle cx="8" cy="-62" r="15" fill="#0a0824"/><circle cx="14" cy="-63" r="3" fill="#ffd166"/><path d="M-24 0 C-34 2 -22 8 -10 6" fill="none" stroke="#ffe08a" stroke-width="3" stroke-linecap="round" opacity="0.5"/></g>`,
  );
  // tree on the right
  s.add(
    `<path d="M562 810 L558 700 L582 700 L578 810 Z" fill="#0c0a26"/>`,
    foliageCluster(566, 690, 80, ["#0b0a26", "#101030", "#080720"], 351, 12),
    foliageCluster(524, 726, 52, ["#0b0a26", "#101030", "#080720"], 352, 8),
    foliageCluster(596, 610, 60, ["#0c0b2a", "#111134", "#090822"], 353, 9),
  );
  // fireflies in the town
  s.add(scatter(3537, 20, [20, 620, 580, 790], ["#ffe08a", "#ffd1b8", "#fff3cf"], 1.4, 3.2, 0.4, 0.95));
  s.add(s.halo(70, 660, 20, "#ffe08a", 0.45, 0.4), s.halo(492, 676, 20, "#ffe08a", 0.45, 0.4));
  s.vignette(0.4, "#050620");
}

export const scenesE: Array<(s: Scene) => void> = [card29, card30, card31, card32, card33, card34, card35];
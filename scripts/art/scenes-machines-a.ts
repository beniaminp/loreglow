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
  paperBoat,
  note,
  clef,
  gear,
  clockDial,
  envelope,
  scatter,
  strokePath,
  lightShaft,
  roseSmall,
  cityRow,
  foliageCluster,
  type Pt,
} from "./kit.ts";

/* ------------------------------------------------------------------ */
/* Local helpers for the Dream Machines batch                          */
/* ------------------------------------------------------------------ */

const rivet = (x: number, y: number, r = 2.4, fill = "#8a5a2a"): string =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}"/><circle cx="${f(x - r * 0.3)}" cy="${f(y - r * 0.3)}" r="${f(r * 0.34)}" fill="#fff3cf" opacity="0.55"/>`;

function keyCap(x: number, y: number, r: number, cap: string, rim: string, mark: "star" | "heart" | "dot" | "ring" = "dot", rot = 0): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})">`;
  g += `<circle r="${f(r)}" fill="${rim}"/><circle r="${f(r * 0.82)}" fill="${cap}"/>`;
  g += `<circle cx="${f(-r * 0.26)}" cy="${f(-r * 0.28)}" r="${f(r * 0.24)}" fill="#fff" opacity="0.45"/>`;
  if (mark === "star") g += star5(0, 0, r * 0.42, rim, 0.75);
  else if (mark === "heart") g += heart(0, -r * 0.04, r * 0.5, rim, 'opacity="0.75"');
  else if (mark === "dot") g += `<circle r="${f(r * 0.2)}" fill="${rim}" opacity="0.7"/>`;
  else g += `<circle r="${f(r * 0.42)}" fill="none" stroke="${rim}" stroke-width="${f(r * 0.13)}" opacity="0.65"/>`;
  g += `</g>`;
  return g;
}

function glowOrb(s: Scene, x: number, y: number, r: number, color: string, hi = "#fff8e0", haloAlpha = 0.6): string {
  return s.halo(x, y, r * 2.4, color, haloAlpha, 0.36) +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${s.radAt([[0, hi], [0.55, color], [1, color]], x - r * 0.2, y - r * 0.25, r * 1.4)}" filter="${s.glow(Math.max(3, r * 0.28), 2)}"/>`;
}

function ribbon(d: string, color: string, width: number, hi: string, opacity = 1): string {
  return strokePath(d, color, width, `opacity="${f(opacity)}"`) +
    strokePath(d, hi, Math.max(1.2, width * 0.24), `opacity="${f(0.5 * opacity)}"`);
}

function fiveFlake(x: number, y: number, r: number, color: string, opacity = 1, rot = 0, sw = 1.8): string {
  let d = "";
  for (let i = 0; i < 6; i++) {
    const a = ((rot + i * 60) * Math.PI) / 180;
    const ux = Math.cos(a);
    const uy = Math.sin(a);
    const px = -uy;
    const py = ux;
    d += `M${f(x)} ${f(y)}L${f(x + ux * r)} ${f(y + uy * r)}`;
    const bx = x + ux * r * 0.62;
    const by = y + uy * r * 0.62;
    d += `M${f(bx - ux * r * 0.24 + px * r * 0.22)} ${f(by - uy * r * 0.24 + py * r * 0.22)}L${f(bx)} ${f(by)}L${f(bx - ux * r * 0.24 - px * r * 0.22)} ${f(by - uy * r * 0.24 - py * r * 0.22)}`;
  }
  return (
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${f(sw)}" stroke-linecap="round" opacity="${f(opacity)}"/>` +
    (r >= 9 ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(sw * 0.95)}" fill="${color}" opacity="${f(opacity)}"/>` : "")
  );
}

/** Translucent soap bubble with iridescent rim and highlight. */
function bubble(s: Scene, x: number, y: number, r: number, tint = "#bfefff"): string {
  const fill = s.radAt(
    [
      [0, "#ffffff", 0.02],
      [0.62, tint, 0.12],
      [0.88, tint, 0.3],
      [1, "#ffffff", 0.62],
    ],
    x - r * 0.25,
    y - r * 0.3,
    r * 1.5,
  );
  return (
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(1.6, r * 0.055))}" opacity="0.72"/>` +
    `<path d="M${f(x - r * 0.62)} ${f(y - r * 0.3)} A${f(r * 0.7)} ${f(r * 0.7)} 0 0 1 ${f(x - r * 0.18)} ${f(y - r * 0.66)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(2, r * 0.08))}" stroke-linecap="round" opacity="0.85"/>` +
    `<circle cx="${f(x + r * 0.38)}" cy="${f(y + r * 0.42)}" r="${f(Math.max(1.2, r * 0.07))}" fill="#fff" opacity="0.6"/>`
  );
}

/* ================================================================== */
/* 229 — The Cloud Typewriter                                          */
/* ================================================================== */

export function card229(s: Scene): void {
  const sky = s.lin([
    [0, "#1c2054"],
    [0.24, "#3c3680"],
    [0.48, "#7a54aa"],
    [0.68, "#d27ea6"],
    [0.84, "#f6b49c"],
    [1, "#ffe0b6"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(2291, 44, [0, 0, 600, 330], ["#fff3d0", "#ffe2c0", "#cfd8ff"], { rMax: 1.8, sparkle: 0.28, sparkleR: 6, oMin: 0.35, oMax: 0.95 }));
  // crescent moon
  s.add(s.halo(92, 112, 110, "#ffe9b8", 0.5, 0.32), crescent(92, 112, 38, "#fff0c4", -28));
  s.add(sparkle(158, 74, 7, "#fff6dc", 0.9, 12), sparkle(512, 96, 8, "#ffe9c8", 0.85, -14), sparkle(444, 46, 5, "#fff3d8", 0.8, 20));

  // high drifting clouds at the horizon
  s.add(
    cloud(86, 512, 190, "#c58cc0", 0.55),
    cloud(522, 486, 170, "#d896b8", 0.55),
    cloud(300, 556, 280, "#f0b0b0", 0.5),
    cloud(452, 300, 170, "#f4c8d4", 0.7),
  );
  // far hills
  s.add(ridge([[0, 634], [96, 606], [190, 624], [300, 600], [420, 626], [520, 604], [600, 620]], "#3a3274", 820, { opacity: 0.9 }));
  s.add(ridge([[0, 676], [120, 650], [250, 664], [380, 642], [500, 664], [600, 652]], "#2c5072", 820));
  // main grassy hilltop
  s.add(ridge([[0, 742], [90, 706], [200, 668], [310, 654], [420, 668], [520, 706], [600, 734]], s.linAt([[0, "#3f9a86"], [0.5, "#2c786e"], [1, "#174a54"]], 0, 650, 0, 800), 820));
  s.add(ridge([[0, 784], [140, 748], [300, 734], [460, 750], [600, 774]], s.linAt([[0, "#2c7466"], [1, "#123c46"]], 0, 730, 0, 800), 820));

  // warm glow for the typing cloud
  s.add(s.halo(304, 250, 250, "#ffe2ba", 0.5, 0.4));
  s.add(s.halo(304, 260, 150, "#fff3dc", 0.42, 0.42));

  // ribbon trails rising from the spools into the sky
  s.add(
    ribbon("M150 466 C96 420 128 350 84 300 C50 262 84 206 58 174", "#f47a6c", 12, "#ffd0c0"),
    ribbon("M452 466 C512 424 482 352 526 302 C560 264 520 208 548 170", "#3fb8b0", 12, "#c8fff4"),
    ribbon("M128 340 C170 320 190 286 228 292 C256 298 262 322 248 336", "#ffd166", 7, "#fff3c8", 0.9),
    ribbon("M474 342 C438 318 414 292 380 300 C352 306 346 330 360 344", "#ffb0c4", 7, "#fff0f4", 0.9),
    ribbon("M270 236 C232 208 196 228 176 196 C160 170 186 140 168 110", "#f8c86a", 7, "#fff3cf", 0.85),
  );
  // sparkles along ribbon path
  s.add(dust(2292, 24, [90, 330], [480, 120], 60, ["#fff3d0", "#ffe2a8", "#ffc8d8"], { rMax: 2.6, sparkle: 0.3, oMin: 0.4, oMax: 0.95 }));

  // cloud being typed: paper rises from platen and blooms into cloud
  s.add(
    cloud(302, 268, 320, "#e6d4f2"),
    cloud(246, 244, 210, "#f6e8f4"),
    cloud(366, 236, 216, "#fbeeda"),
    cloud(304, 210, 236, "#fff8ee"),
    cloud(262, 186, 150, "#fffdf6"),
    cloud(352, 196, 150, "#fff4e2"),
    cloud(414, 280, 128, "#f8e0e8", 0.95),
    s.halo(304, 240, 150, "#ffffff", 0.35, 0.45),
  );
  // tiny cloud sprites floating away
  s.add(
    cloud(478, 152, 120, "#f6d8e2", 0.92),
    cloud(474, 146, 86, "#fff4ee", 0.95),
    cloud(132, 236, 98, "#e0d2f6", 0.85),
    cloud(306, 92, 86, "#f8e4e8", 0.8),
  );
  s.add(sparkle(432, 128, 8, "#fff6dc", 0.9), sparkle(166, 180, 6, "#ffe9b8", 0.85), sparkle(504, 210, 7, "#ffe9c8", 0.85), sparkle(346, 124, 5, "#ffffff", 0.9));

  // paper sheet curling out of the platen into the cloud
  s.add(
    `<path d="M270 462 C266 420 286 396 274 352 C264 316 290 292 304 268 L346 268 C352 300 330 326 340 360 C348 388 334 420 340 462 Z" fill="${s.linAt([[0, "#fff6e4"], [0.6, "#f6e2c4"], [1, "#e2c8a8"]], 270, 268, 340, 462)}"/>`,
    `<path d="M270 462 C266 420 286 396 274 352 C264 316 290 292 304 268" fill="none" stroke="#b88a6a" stroke-width="2.4" opacity="0.55"/>`,
    `<path d="M340 462 C334 420 348 388 340 360 C330 326 352 300 346 268" fill="none" stroke="#fffaf0" stroke-width="3" opacity="0.7"/>`,
    `<path d="M284 420 C296 416 316 416 328 420 M280 394 C294 390 318 390 334 394 M284 368 C296 364 318 364 328 368 M288 342 C298 338 314 338 324 342" fill="none" stroke="#c9a682" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`,
    heart(296, 338, 6, "#f27a7a", 'opacity="0.8"'),
    star5(316, 366, 5.5, "#e8a84a", 0.85),
  );

  // typewriter shadow on hill
  s.add(ellipse(298, 672, 178, 26, "#0e2f3a", 'opacity="0.5"'));

  // ---- TYPEWRITER ----
  const brass = s.linAt([[0, "#fff0b4"], [0.32, "#f0c060"], [0.7, "#c98838"], [1, "#8a5622"]], 130, 450, 460, 640);
  const brassD = s.linAt([[0, "#e0a84c"], [1, "#8a5622"]], 140, 480, 450, 640);
  const tealBody = s.linAt([[0, "#3f9a98"], [0.35, "#277a80"], [0.75, "#1a5664"], [1, "#0f3a48"]], 150, 470, 440, 640);
  const tealPanel = s.linAt([[0, "#2c8086"], [0.5, "#1d6270"], [1, "#124452"]], 160, 490, 430, 610);
  const cream = s.lin([[0, "#fff6e0"], [1, "#e6cfa8"]]);

  s.add(
    // feet
    `<path d="M166 618 L212 618 L206 654 C190 660 172 658 160 650 Z" fill="${brassD}"/>`,
    `<path d="M434 618 L388 618 L394 654 C410 660 428 658 440 650 Z" fill="${brassD}"/>`,
    `<ellipse cx="186" cy="654" rx="34" ry="10" fill="#6a4020"/><ellipse cx="414" cy="654" rx="34" ry="10" fill="#6a4020"/>`,
    // wind-up key on the left
    `<g transform="translate(146 548)"><rect x="-44" y="-7" width="46" height="14" rx="5" fill="${brass}"/><circle cx="-54" cy="-21" r="17" fill="none" stroke="${brass}" stroke-width="9"/><circle cx="-54" cy="21" r="17" fill="none" stroke="${brass}" stroke-width="9"/><circle cx="-54" cy="-21" r="17" fill="none" stroke="#fff3cf" stroke-width="2.4" opacity="0.55"/></g>`,
    // body base
    `<path d="M132 600 C126 556 142 500 164 480 L432 480 C454 500 470 556 464 600 C462 624 444 638 418 640 L178 640 C152 638 134 624 132 600 Z" fill="${tealBody}"/>`,
    // brass side trims
    `<path d="M132 600 C128 562 140 514 158 490 L172 496 C154 524 146 566 150 606 C152 622 164 630 180 632 L180 640 C152 638 134 624 132 600 Z" fill="${brass}" opacity="0.92"/>`,
    `<path d="M464 600 C468 562 456 514 438 490 L424 496 C442 524 450 566 446 606 C444 622 432 630 416 632 L416 640 C444 638 462 624 464 600 Z" fill="${brass}" opacity="0.92"/>`,
    // front key panel
    `<path d="M170 494 C230 486 360 486 426 494 L444 604 C444 614 436 620 424 620 L172 620 C160 620 152 614 152 604 Z" fill="${tealPanel}"/>`,
    `<path d="M170 494 C230 486 360 486 426 494" fill="none" stroke="#8fe0d4" stroke-width="3" opacity="0.45"/>`,
    // gold pinstripe
    `<path d="M160 606 C230 614 370 614 436 606" fill="none" stroke="${brass}" stroke-width="4" opacity="0.85"/>`,
    rivet(136, 592, 3.2, "#8a5622"), rivet(460, 592, 3.2, "#8a5622"), rivet(144, 624, 2.8, "#8a5622"), rivet(452, 624, 2.8, "#8a5622"),
  );

  // keys (3 rows of 9) with a couple popping up
  const capColors = ["#fff3d8", "#ffd9b0", "#c8f0e8", "#ffe2e2"];
  const marks: Array<"star" | "heart" | "dot" | "ring"> = ["dot", "ring", "star", "dot", "heart", "ring", "dot", "star", "ring"];
  for (let row = 0; row < 3; row++) {
    const y = 520 + row * 30;
    const n = 9;
    const x0 = 196 + (row === 1 ? -3 : 0);
    const gap = 26.5;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * gap;
      const isPressed = (row === 0 && i === 2) || (row === 1 && i === 6);
      const pop = isPressed ? -10 : 0;
      s.add(
        `<ellipse cx="${f(x)}" cy="${f(y + 7)}" rx="11.5" ry="4.4" fill="#0c3440" opacity="0.7"/>`,
        `<rect x="${f(x - 3.5)}" y="${f(y + pop + 4)}" width="7" height="${f(10 - pop)}" fill="#8a5622"/>`,
        keyCap(x, y + pop, 12.5, capColors[(i + row) % capColors.length], "#b87a34", marks[i], (i % 2 ? 1 : -1) * 3),
      );
      if (isPressed) {
        s.add(
          `<path d="M${f(x - 16)} ${f(y - 22)} C${f(x - 20)} ${f(y - 44)} ${f(x - 4)} ${f(y - 52)} ${f(x - 12)} ${f(y - 74)}" fill="none" stroke="${row === 0 ? "#ffb8c8" : "#9fe8dc"}" stroke-width="5" stroke-linecap="round" opacity="0.9"/>`,
          sparkle(x + 14, y - 28, 6, "#fff3d0", 0.9, 14),
        );
      }
    }
  }
  // space bar
  s.add(`<rect x="234" y="610" width="132" height="13" rx="6.5" fill="${brass}"/><rect x="244" y="612" width="112" height="4" rx="2" fill="#fff3cf" opacity="0.55"/>`);

  // ribbon spools on the body shoulders
  s.add(
    `<ellipse cx="150" cy="480" rx="26" ry="17" fill="${brass}"/><ellipse cx="150" cy="476" rx="26" ry="16" fill="#f8d886"/><ellipse cx="150" cy="474" rx="14" ry="9" fill="#7a4428"/><ellipse cx="150" cy="472" rx="8" ry="5" fill="#f47a6c"/>`,
    `<ellipse cx="452" cy="480" rx="26" ry="17" fill="${brass}"/><ellipse cx="452" cy="476" rx="26" ry="16" fill="#f8d886"/><ellipse cx="452" cy="474" rx="14" ry="9" fill="#7a4428"/><ellipse cx="452" cy="472" rx="8" ry="5" fill="#3fb8b0"/>`,
  );

  // carriage + platen
  s.add(
    `<rect x="146" y="452" width="308" height="32" rx="15" fill="${brassD}"/>`,
    `<rect x="152" y="448" width="296" height="28" rx="14" fill="${brass}"/>`,
    `<rect x="168" y="440" width="264" height="26" rx="13" fill="${s.linAt([[0, "#5a3a34"], [0.45, "#3a2428"], [1, "#221420"]], 0, 440, 0, 468)}"/>`,
    `<rect x="180" y="446" width="240" height="6" rx="3" fill="#b08072" opacity="0.55"/>`,
    // carriage knobs
    `<circle cx="150" cy="460" r="15" fill="${brass}"/><circle cx="150" cy="460" r="6" fill="#8a5622"/>`,
    `<circle cx="450" cy="460" r="15" fill="${brass}"/><circle cx="450" cy="460" r="6" fill="#8a5622"/>`,
    // carriage rails
    `<path d="M176 478 L424 478" stroke="#8a5622" stroke-width="4" opacity="0.7"/>`,
    // paper bail
    `<rect x="250" y="434" width="100" height="7" rx="3.5" fill="${brass}"/><circle cx="256" cy="437" r="7" fill="#f8d886"/><circle cx="344" cy="437" r="7" fill="#f8d886"/>`,
    // typebars hint
    `<path d="M250 486 L282 452 M270 486 L292 452 M330 486 L316 452 M350 486 L326 452" stroke="#d8a85a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`,
    // little front badge/plate
    `<rect x="262" y="486" width="76" height="12" rx="6" fill="#f0c060" opacity="0.9"/><circle cx="300" cy="492" r="3.6" fill="#7a4428"/>`,
  );
  // paper emerging between platen and cloud
  s.add(`<path d="M280 444 L280 462 L320 462 L320 444 Z" fill="#f6e2c4"/>`);

  // glow spilling on typewriter top
  s.add(s.halo(300, 420, 130, "#ffe8c0", 0.28, 0.45));

  // foreground grass & flowers
  s.add(
    grassTuft(44, 782, 46, "#1f6a5a"), grassTuft(92, 798, 40, "#2c8470"), grassTuft(556, 786, 48, "#1f6a5a"),
    grassTuft(510, 800, 38, "#2c8470"), grassTuft(330, 806, 34, "#194e52"), grassTuft(240, 808, 30, "#256a62"),
    wildflower(56, 778, 52, 14, "#ffd9e8", "#ffd166", "#1f6a5a", 6, -6),
    wildflower(108, 798, 40, 12, "#c8b0ff", "#ffe08a", "#2c8470", 6, 4),
    wildflower(544, 790, 56, 15, "#ffb0c4", "#ffe08a", "#1f6a5a", 6, 5),
    wildflower(494, 802, 38, 11, "#fff3cf", "#ffd166", "#2c8470", 7, -3),
    wildflower(408, 796, 30, 9, "#ffd166", "#e8933a", "#1f6a5a", 6, 3),
  );
  s.add(scatter(2293, 16, [40, 690, 560, 790], ["#ffe9b8", "#ffc8d8", "#c8fff4"], 1.5, 3.2, 0.4, 0.9));
  s.add(s.halo(300, 760, 300, "#ffcf9a", 0.16, 0.5));
  s.vignette(0.34, "#0e0c2a");
}

function saucer(x: number, y: number, rx: number, ry: number, rot: number, rim: string, plate: string, hi: string): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">` +
    `<ellipse cx="0" cy="${f(ry * 0.35)}" rx="${f(rx * 0.95)}" ry="${f(ry * 0.8)}" fill="#3a1e1a" opacity="0.22"/>` +
    `<ellipse cx="0" cy="0" rx="${f(rx)}" ry="${f(ry)}" fill="${rim}"/>` +
    `<ellipse cx="0" cy="${f(-ry * 0.14)}" rx="${f(rx * 0.86)}" ry="${f(ry * 0.76)}" fill="${plate}"/>` +
    `<ellipse cx="0" cy="${f(-ry * 0.06)}" rx="${f(rx * 0.56)}" ry="${f(ry * 0.42)}" fill="none" stroke="${hi}" stroke-width="${f(Math.max(1.6, ry * 0.1))}" opacity="0.75"/>` +
    `<ellipse cx="${f(-rx * 0.34)}" cy="${f(-ry * 0.36)}" rx="${f(rx * 0.28)}" ry="${f(ry * 0.2)}" fill="#fff" opacity="0.4"/>` +
    `</g>`
  );
}

/* ================================================================== */
/* 230 — The Teacup Engine                                             */
/* ================================================================== */

export function card230(s: Scene): void {
  const wall = s.lin([[0, "#fbe0b4"], [0.45, "#f4bc86"], [0.8, "#e89a6c"], [1, "#c8785a"]]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // wallpaper stripes
  for (let i = 0; i < 15; i++) {
    s.add(`<rect x="${i * 44 - 8}" y="0" width="20" height="620" fill="#fff3d8" opacity="0.1"/>`);
  }

  // arched kitchen window
  const winSky = s.lin([[0, "#5aa8dc"], [0.55, "#9fd8ee"], [1, "#e6f6e6"]]);
  s.add(
    `<path d="M44 302 L44 144 A85 85 0 0 1 214 144 L214 302 Z" fill="#fff0d0"/>`,
    `<path d="M56 302 L56 146 A73 73 0 0 1 202 146 L202 302 Z" fill="${winSky}"/>`,
    cloud(88, 250, 90, "#ffffff", 0.8),
    `<circle cx="170" cy="122" r="24" fill="#fff3c4" filter="${s.glow(8, 2)}"/>`,
    `<path d="M56 302 L56 146 A73 73 0 0 1 202 146 L202 302 Z" fill="none" stroke="#c88a5a" stroke-width="5" opacity="0.4"/>`,
    `<rect x="125" y="74" width="8" height="228" fill="#fff0d0"/>`,
    `<rect x="56" y="176" width="146" height="8" fill="#fff0d0"/>`,
    `<rect x="56" y="236" width="146" height="8" fill="#fff0d0"/>`,
    // window sill
    `<rect x="30" y="298" width="198" height="18" rx="7" fill="#c8784a"/><rect x="30" y="296" width="198" height="10" rx="5" fill="#f6d6a8"/>`,
    // curtains
    `<path d="M40 86 C74 112 78 166 60 208 C82 246 80 276 68 304 L34 304 Z" fill="${s.lin([[0, "#f47a62"], [1, "#c84a44"]])}"/>`,
    `<path d="M52 100 C66 140 64 180 54 208 C66 240 62 276 56 300" fill="none" stroke="#ffb49a" stroke-width="4" opacity="0.55"/>`,
    `<path d="M218 86 C184 112 180 166 198 208 C176 246 178 276 190 304 L224 304 Z" fill="${s.lin([[0, "#f47a62"], [1, "#c84a44"]])}"/>`,
    `<path d="M206 100 C192 140 194 180 204 208 C192 240 196 276 202 300" fill="none" stroke="#ffb49a" stroke-width="4" opacity="0.55"/>`,
    `<rect x="48" y="204" width="26" height="10" rx="5" fill="#ffd166"/><rect x="184" y="204" width="26" height="10" rx="5" fill="#ffd166"/>`,
    // tiny potted herb on sill
    `<path d="M162 296 L184 296 L178 276 L168 276 Z" fill="#d87a4a"/><rect x="160" y="272" width="26" height="7" rx="3" fill="#f0a06a"/>`,
    leaf(173, 274, 20, -110, "#4f9a6a", "#a8e6b8"),
    leaf(173, 274, 18, -60, "#5fb07a", "#b8f0c8"),
    leaf(173, 274, 14, -150, "#3f8a5a", "#a8e6b8"),
  );
  s.add(lightShaft(s, [[118, 140], [330, 560], [120, 700]], "#fff2c8", 0.22, 16));

  // shelf on the right wall with jars & plates
  s.add(
    `<rect x="376" y="238" width="242" height="14" rx="5" fill="#a8643a"/><rect x="376" y="232" width="242" height="9" rx="4" fill="#f2c88c"/>`,
    `<path d="M410 252 L410 278 M566 252 L566 278" stroke="#8a4e2c" stroke-width="8" stroke-linecap="round"/>`,
    // jars
    `<rect x="402" y="186" width="38" height="48" rx="9" fill="#ffe6ec" opacity="0.85"/><rect x="406" y="178" width="30" height="11" rx="4" fill="#b8703c"/><rect x="407" y="200" width="28" height="29" rx="6" fill="#e85a6a" opacity="0.85"/>`,
    `<rect x="452" y="196" width="34" height="38" rx="8" fill="#fff3cf" opacity="0.85"/><rect x="456" y="188" width="26" height="10" rx="4" fill="#c88448"/><rect x="456" y="212" width="26" height="18" rx="5" fill="#f2c25a"/>`,
    `<rect x="498" y="180" width="36" height="54" rx="9" fill="#e6f8ec" opacity="0.8"/><rect x="502" y="172" width="28" height="11" rx="4" fill="#8a9a5a"/><rect x="503" y="206" width="26" height="24" rx="6" fill="#f6d86a"/>`,
    // plate stack
    `<ellipse cx="564" cy="226" rx="32" ry="9" fill="#fff3e0"/><ellipse cx="564" cy="220" rx="32" ry="9" fill="#ffe2c8"/><ellipse cx="564" cy="214" rx="32" ry="9" fill="#fff3e0"/><ellipse cx="564" cy="214" rx="20" ry="5" fill="none" stroke="#e88a6a" stroke-width="2.5" opacity="0.7"/>`,
  );

  // pendant lamp
  s.add(
    strokePath("M438 0 L438 74", "#7a4a2a", 4),
    `<path d="M404 112 C410 86 420 78 438 76 C456 78 466 86 472 112 Z" fill="${s.linAt([[0, "#ffe6a0"], [0.5, "#e8a84a"], [1, "#a8642a"]], 404, 76, 472, 116)}"/>`,
    `<ellipse cx="438" cy="112" rx="34" ry="7" fill="#8a4e22"/>`,
    s.halo(438, 128, 130, "#ffe2a0", 0.65, 0.32),
    `<circle cx="438" cy="124" r="13" fill="#fff6d0" filter="${s.glow(8, 2)}"/>`,
  );

  // tiled backsplash band
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 15; c++) {
      const tx = -22 + c * 44 + (r % 2 ? 22 : 0);
      const ty = 348 + r * 29;
      const accent = (r + c) % 9 === 0;
      s.add(
        `<rect x="${tx}" y="${ty}" width="40" height="25" rx="5" fill="${accent ? "#bfe8e0" : "#fff1d6"}" opacity="${accent ? 0.75 : 0.5}" stroke="#e0aa7a" stroke-width="1.6"/>`,
      );
    }
  }
  s.add(`<rect x="0" y="330" width="600" height="10" fill="#c8885a" opacity="0.55"/>`);

  // wooden table
  const table = s.linAt([[0, "#d89456"], [0.3, "#b8703e"], [0.75, "#8a4e2c"], [1, "#5a2e1e"]], 0, 598, 0, 800);
  s.add(
    `<rect x="0" y="596" width="600" height="204" fill="${table}"/>`,
    `<rect x="0" y="588" width="600" height="16" rx="6" fill="#e8b072"/>`,
    `<path d="M0 620 C140 610 280 626 420 614 C500 608 560 616 600 612" fill="none" stroke="#7a4226" stroke-width="3" opacity="0.45"/>`,
    `<path d="M40 668 C150 660 240 672 340 664 M360 704 C440 696 520 706 590 698" fill="none" stroke="#6a361e" stroke-width="3" opacity="0.4"/>`,
    `<ellipse cx="300" cy="702" rx="190" ry="16" fill="#4a2416" opacity="0.45"/>`,
  );
  // table runner cloth at very bottom
  s.add(
    `<path d="M0 754 C80 740 180 748 300 746 C420 744 520 738 600 750 L600 800 L0 800 Z" fill="${s.linAt([[0, "#3f9a98"], [1, "#1c5c68"]], 0, 738, 0, 800)}"/>`,
    `<path d="M0 756 C80 742 180 750 300 748 C420 746 520 740 600 752" fill="none" stroke="#ffe2a0" stroke-width="4" opacity="0.8"/>`,
    `<path d="M0 776 C90 764 190 772 300 770 C410 768 520 762 600 774" fill="none" stroke="#8fe0d4" stroke-width="3" stroke-dasharray="10 12" opacity="0.65"/>`,
  );

  // ---- orbiting saucers ----
  const orbit1 = s.blur(0.01);
  s.add(
    `<ellipse cx="292" cy="470" rx="252" ry="86" fill="none" stroke="#fff0c4" stroke-width="3" stroke-dasharray="4 14" opacity="0.55" transform="rotate(-8 292 470)"/>`,
    `<ellipse cx="292" cy="470" rx="216" ry="62" fill="none" stroke="#ffe2a8" stroke-width="2.4" stroke-dasharray="3 12" opacity="0.45" transform="rotate(6 292 470)"/>`,
  );
  void orbit1;
  // back-left saucer
  s.add(
    saucer(76, 398, 56, 16, -16, "#e8705a", "#fff4e2", "#3f9a98"),
    `<path d="M14 384 C34 360 84 350 122 366" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M20 392 C40 372 82 362 114 374" fill="none" stroke="#fff6dc" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>`,
  );
  // back-right saucer (spinning like a top)
  s.add(
    saucer(492, 342, 60, 18, 14, "#f0b04a", "#fff8ea", "#e8705a"),
    `<path d="M436 332 C462 306 512 300 548 318" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M446 342 C468 320 510 312 540 326" fill="none" stroke="#fff6dc" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>`,
    sparkle(548, 304, 6, "#ffe9b8", 0.9, 12),
  );

  // steam puffs from the smokestack (behind cup)
  s.add(s.halo(250, 230, 180, "#fff3dc", 0.3, 0.42));
  s.add(
    cloud(190, 300, 108, "#fff6ea", 0.96),
    cloud(244, 238, 148, "#fff3e0", 0.95),
    cloud(318, 186, 172, "#ffeede", 0.92),
    cloud(392, 142, 128, "#ffe8d8", 0.82),
    cloud(214, 212, 104, "#fffaf2", 0.9),
  );
  s.add(sparkle(358, 142, 8, "#fff3d0", 0.9, 10), sparkle(268, 174, 6, "#ffe9c0", 0.85), sparkle(446, 196, 5, "#fff6dc", 0.8));

  // ---- TEACUP ENGINE ----
  const cupTeal = s.linAt([[0, "#4fb4b0"], [0.28, "#2e8f96"], [0.65, "#1c6a7c"], [1, "#0f4458"]], 170, 410, 420, 606);
  const cupShade = s.linAt([[0, "#1c6a7c"], [1, "#0a3044"]], 260, 440, 380, 604);
  const brass = s.linAt([[0, "#fff0b4"], [0.35, "#efbe5e"], [0.72, "#c48436"], [1, "#84501e"]], 130, 430, 470, 640);
  const brassD = s.linAt([[0, "#d89a44"], [1, "#84501e"]], 130, 560, 470, 660);

  // smokestack (behind rim)
  s.add(
    `<path d="M206 410 L210 332 L232 332 L236 410 Z" fill="${brass}"/>`,
    `<rect x="198" y="320" width="46" height="18" rx="6" fill="${brass}"/><rect x="194" y="310" width="54" height="12" rx="6" fill="#f6d27a"/>`,
    `<rect x="204" y="358" width="34" height="8" rx="4" fill="#8a5622" opacity="0.7"/>`,
    `<path d="M212 336 L212 404" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    // brass dome behind rim
    `<path d="M322 412 C324 362 380 362 382 412 Z" fill="${brass}"/>`,
    `<path d="M336 398 C342 376 364 376 370 398" fill="none" stroke="#fff3cf" stroke-width="4" opacity="0.5"/>`,
    `<rect x="334" y="360" width="36" height="14" rx="7" fill="#f6d27a"/><circle cx="352" cy="356" r="9" fill="${brass}"/>`,
    rivet(334, 402, 2.6, "#8a5622"), rivet(370, 402, 2.6, "#8a5622"),
  );

  // cup handle (left)
  s.add(
    `<path d="M174 450 C84 436 76 548 180 548" fill="none" stroke="#0f4458" stroke-width="34" stroke-linecap="round"/>`,
    `<path d="M174 450 C84 436 76 548 180 548" fill="none" stroke="${cupTeal}" stroke-width="26" stroke-linecap="round"/>`,
    `<path d="M168 456 C98 448 94 536 172 540" fill="none" stroke="#fff3cf" stroke-width="5" stroke-linecap="round" opacity="0.45"/>`,
    `<path d="M150 444 C118 436 100 450 96 470" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
  );

  // chassis platform & details
  s.add(
    `<rect x="142" y="582" width="310" height="40" rx="16" fill="${brassD}"/>`,
    `<rect x="148" y="574" width="298" height="30" rx="14" fill="${brass}"/>`,
    `<rect x="158" y="580" width="278" height="7" rx="3.5" fill="#fff3cf" opacity="0.5"/>`,
    rivet(168, 596, 3.4, "#8a5622"), rivet(232, 596, 3.4, "#8a5622"), rivet(356, 596, 3.4, "#8a5622"), rivet(420, 596, 3.4, "#8a5622"),
    // buffer beam & cowcatcher at front right
    `<rect x="436" y="586" width="20" height="46" rx="7" fill="#c8783a"/>`,
    `<path d="M452 610 L494 644 L462 654 L440 628 Z" fill="${brassD}"/>`,
    `<path d="M458 618 L484 640 M452 628 L476 648" stroke="#ffe6a0" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
    // brass pipe from dome to chassis
    `<path d="M388 520 C430 520 424 560 448 566 L448 584" fill="none" stroke="${brass}" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M388 520 C430 520 424 560 448 566" fill="none" stroke="#fff3cf" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`,
    // headlamp
    `<rect x="430" y="546" width="26" height="26" rx="8" fill="${brass}"/>`,
    glowOrb(s, 460, 559, 11, "#ffd166", "#fffbe6", 0.55),
    `<path d="M480 552 L512 536 M484 566 L522 566 M480 580 L512 600" stroke="#ffe9a8" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
  );

  // giant teacup body
  s.add(
    `<path d="M160 420 C162 492 206 568 240 588 C262 600 322 600 344 588 C378 568 422 492 424 420 Z" fill="${cupTeal}"/>`,
    `<path d="M312 424 C334 486 342 552 328 594 C356 580 400 514 414 424 Z" fill="${cupShade}" opacity="0.55"/>`,
    `<path d="M184 440 C190 494 218 548 250 574" fill="none" stroke="#b8f4ec" stroke-width="10" stroke-linecap="round" opacity="0.38"/>`,
    `<path d="M198 448 C206 484 222 520 240 548" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    // gold base band
    `<path d="M232 566 C256 580 328 580 352 566 L346 586 C322 598 258 598 238 586 Z" fill="${brass}"/>`,
    `<path d="M242 576 C264 586 318 586 342 576" fill="none" stroke="#fff3cf" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`,
    // gold rim
    `<ellipse cx="292" cy="416" rx="142" ry="34" fill="${brass}"/>`,
    `<ellipse cx="292" cy="412" rx="142" ry="32" fill="#f8d886"/>`,
    `<ellipse cx="292" cy="414" rx="128" ry="25" fill="#123842"/>`,
    `<ellipse cx="292" cy="418" rx="116" ry="20" fill="${s.radAt([[0, "#ffcf7a"], [0.5, "#d8883e"], [1, "#7a3a22"]], 268, 412, 150)}"/>`,
    `<ellipse cx="256" cy="412" rx="44" ry="7" fill="#fff3cf" opacity="0.4"/>`,
    // tea surface tiny bubbles & steam
    `<circle cx="330" cy="420" r="5" fill="#ffe2a0" opacity="0.8"/><circle cx="348" cy="414" r="3.4" fill="#fff3cf" opacity="0.85"/>`,
    // decorative flowers & vines on cup
    `<path d="M236 488 C250 506 268 516 290 520 C316 524 338 516 356 500" fill="none" stroke="#ffe2a0" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M258 472 C250 486 252 500 262 508 M318 476 C330 488 336 502 332 514 M292 508 C286 524 286 538 292 548" fill="none" stroke="#ffe2a0" stroke-width="3.6" stroke-linecap="round" opacity="0.8"/>`,
    flowerHead(252, 486, 15, "#fff3dc", "#ffd166", 6, 10),
    flowerHead(332, 488, 17, "#ffd9c4", "#ffb347", 6, -8),
    flowerHead(292, 540, 14, "#fff3dc", "#ffd166", 6, 20),
    leaf(272, 506, 20, -140, "#9fe0c8", "#e8fff4"), leaf(312, 510, 20, -36, "#9fe0c8", "#e8fff4"),
    // pressure gauge on cup
    `<circle cx="366" cy="456" r="21" fill="${brass}"/>`,
    clockDial(s, 366, 456, 16, "#fff6e0", "#c48436", "#7a3a22", 40, 168, { ticks: 8, major: 4, rimW: 2.6 }),
    // little brass tap at lower side
    `<rect x="330" y="560" width="26" height="10" rx="4" fill="${brass}"/><circle cx="356" cy="565" r="7" fill="#f6d27a"/>`,
  );

  // sugar-cube cargo crate on rear chassis
  s.add(
    `<rect x="152" y="540" width="56" height="38" rx="6" fill="#a8643a"/><rect x="152" y="540" width="56" height="10" rx="4" fill="#d89456"/>`,
    `<rect x="160" y="524" width="18" height="18" rx="4" fill="#fff6e8"/><rect x="180" y="528" width="18" height="16" rx="4" fill="#ffeede"/><rect x="170" y="510" width="18" height="16" rx="4" fill="#fffaf0"/>`,
    `<path d="M170 548 L190 548 M170 560 L190 560" stroke="#ffe2a0" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
    // spoon lever
    `<path d="M204 540 C210 516 222 500 240 492" fill="none" stroke="${brass}" stroke-width="7" stroke-linecap="round"/>`,
    `<ellipse cx="246" cy="488" rx="13" ry="9" fill="${brass}" transform="rotate(-24 246 488)"/>`,
  );

  // wheels
  const wheel = (cx: number, cy: number, r: number) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1e2a32"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${f(r - 5)}" fill="#f0c060"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${f(r - 12)}" fill="#1c5c68"/>` +
    [0, 45, 90, 135].map((a) => `<line x1="${f(cx + Math.cos((a * Math.PI) / 180) * (r - 12))}" y1="${f(cy + Math.sin((a * Math.PI) / 180) * (r - 12))}" x2="${f(cx - Math.cos((a * Math.PI) / 180) * (r - 12))}" y2="${f(cy - Math.sin((a * Math.PI) / 180) * (r - 12))}" stroke="#f0c060" stroke-width="5" stroke-linecap="round"/>`).join("") +
    `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.36)}" fill="#f0c060"/><circle cx="${cx}" cy="${cy}" r="${f(r * 0.17)}" fill="#8a5622"/>` +
    `<path d="M${f(cx - r * 0.7)} ${f(cy - r * 0.4)} A${f(r * 0.82)} ${f(r * 0.82)} 0 0 1 ${f(cx - r * 0.1)} ${f(cy - r * 0.82)}" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`;
  s.add(
    `<path d="M196 620 L386 626" stroke="#8a5622" stroke-width="8" stroke-linecap="round"/>`,
    wheel(196, 632, 44),
    wheel(386, 636, 34),
    `<circle cx="196" cy="632" r="9" fill="#f8d886"/><circle cx="386" cy="636" r="8" fill="#f8d886"/>`,
  );

  // front-right spinning saucer (foreground)
  s.add(
    saucer(464, 678, 66, 17, 10, "#3f9a98", "#fff8ea", "#e8705a"),
    `<path d="M402 678 C424 652 476 640 520 656" fill="none" stroke="#fff6dc" stroke-width="4.4" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M410 690 C436 668 482 660 522 670" fill="none" stroke="#fff6dc" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
  );

  // cookie jar bottom-right
  s.add(
    `<g transform="translate(532 690)">`,
    `<rect x="-34" y="-44" width="68" height="78" rx="16" fill="#fff6e6" opacity="0.42" stroke="#fff" stroke-width="3"/>`,
    `<rect x="-26" y="-56" width="52" height="14" rx="6" fill="#d89456"/><circle cx="0" cy="-60" r="8" fill="#f0c060"/>`,
    `<circle cx="-10" cy="-2" r="15" fill="#d89456"/><circle cx="10" cy="10" r="15" fill="#c88448"/><circle cx="-8" cy="16" r="15" fill="#e0a45c"/>`,
    `<circle cx="-14" cy="-6" r="2.6" fill="#5a3220"/><circle cx="-4" cy="1" r="2.4" fill="#5a3220"/><circle cx="9" cy="5" r="2.6" fill="#5a3220"/><circle cx="15" cy="15" r="2.4" fill="#5a3220"/><circle cx="-13" cy="20" r="2.4" fill="#5a3220"/><circle cx="-2" cy="12" r="2.4" fill="#5a3220"/>`,
    `<path d="M-24 -34 L-24 -10" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    `</g>`,
  );
  // floating sparkles & steam wisps
  s.add(
    sparkle(116, 296, 6, "#fff3d0", 0.85, 10), sparkle(486, 268, 7, "#ffe9b8", 0.85, -8), sparkle(556, 470, 5, "#fff6dc", 0.8),
    `<path d="M282 384 C270 356 290 336 280 310 C274 292 286 278 282 262" fill="none" stroke="#fff6e0" stroke-width="7" stroke-linecap="round" opacity="0.55" filter="${s.blur(2)}"/>`,
    `<path d="M310 380 C322 356 306 336 316 314" fill="none" stroke="#fff6e0" stroke-width="6" stroke-linecap="round" opacity="0.5" filter="${s.blur(2)}"/>`,
  );
  s.vignette(0.3, "#3a1a10");
}

/* ================================================================== */
/* 231 — The Umbrella Helicopter                                       */
/* ================================================================== */

export function card231(s: Scene): void {
  const sky = s.lin([
    [0, "#3a94d4"],
    [0.3, "#6cc2e6"],
    [0.6, "#a8e2ec"],
    [0.82, "#e0f4dc"],
    [1, "#f6f2c8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun & rays
  s.add(s.halo(96, 118, 210, "#fff4c8", 0.75, 0.32));
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.15;
    s.add(`<path d="M${f(96 + Math.cos(a) * 58)} ${f(118 + Math.sin(a) * 58)} L${f(96 + Math.cos(a - 0.045) * 168)} ${f(118 + Math.sin(a - 0.045) * 168)} L${f(96 + Math.cos(a + 0.045) * 168)} ${f(118 + Math.sin(a + 0.045) * 168)} Z" fill="#fff6d4" opacity="0.22"/>`);
  }
  s.add(`<circle cx="96" cy="118" r="44" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 96, 118, 50)}" filter="${s.glow(9, 2)}"/>`);
  // clouds
  s.add(
    cloud(486, 130, 200, "#ffffff", 0.92),
    cloud(548, 172, 150, "#f2fbff", 0.8),
    cloud(168, 256, 140, "#f6fdff", 0.82),
    cloud(82, 506, 150, "#f4fbff", 0.7),
    cloud(566, 430, 140, "#f4fbff", 0.72),
  );
  s.add(gull(392, 92, 0.55, "#5a7a8a", 0.55, 3), gull(430, 78, 0.4, "#5a7a8a", 0.5, 3), gull(448, 208, 0.46, "#5a7a8a", 0.45, 3));

  // distant garden hills
  s.add(ridge([[0, 648], [110, 612], [230, 634], [350, 606], [470, 632], [600, 614]], "#8fd6a0", 820, { opacity: 0.92 }));
  s.add(ridge([[0, 686], [120, 660], [250, 678], [400, 654], [530, 674], [600, 664]], "#62b884", 820));
  // garden meadow
  s.add(ridge([[0, 728], [130, 706], [280, 722], [420, 702], [560, 724], [600, 718]], s.linAt([[0, "#6ec46c"], [0.5, "#48a064"], [1, "#267452"]], 0, 700, 0, 800), 820));
  // winding path
  s.add(
    `<path d="M248 800 C280 768 330 756 322 726 C316 704 350 694 372 682 L396 682 C368 700 348 710 352 730 C358 760 330 778 356 800 Z" fill="#f6e2b4" opacity="0.9"/>`,
    `<path d="M262 800 C292 770 334 756 328 728 C324 710 350 700 374 686" fill="none" stroke="#fff3d4" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
  );
  // picket fence midground
  s.add(
    `<g stroke="#fff3dc" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.9">` +
      Array.from({ length: 13 }, (_, i) => {
        const x = 20 + i * 48;
        const y = 690 + Math.sin(i * 0.7) * 5;
        return `<path d="M${x} ${y} L${x} ${y + 28}"/>`;
      }).join("") +
      `<path d="M6 700 C140 696 420 700 594 696" stroke-width="5"/><path d="M6 712 C140 708 420 712 594 708" stroke-width="4.4"/>` +
      `</g>`,
  );
  // background trees & bushes
  s.add(
    roundTree(54, 706, 56, 52, "#6a4a32", "#3f9a6a", "#8fe0a0", "#ffd166"),
    roundTree(546, 700, 60, 56, "#6a4a32", "#37906a", "#8fe0a0", "#ff9fb8"),
    foliageCluster(148, 734, 34, ["#3f9a68", "#58b47a", "#2f8260"], 2310, 8),
    foliageCluster(462, 728, 38, ["#3f9a68", "#58b47a", "#2f8260"], 2311, 9),
  );

  // breeze swirls & petals around the craft
  s.add(
    `<path d="M40 352 C84 318 128 356 172 322 C190 308 208 308 222 316" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M62 380 C96 356 128 382 156 362" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`,
    `<path d="M508 502 C542 484 572 500 592 470" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M488 534 C520 522 548 530 566 512" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
  );
  for (const [px, py, c, rot] of [
    [128, 352, "#ff9fb8", -30], [166, 392, "#ffd166", 20], [88, 428, "#fff3dc", 40],
    [506, 392, "#ff9fb8", 25], [548, 348, "#fff3dc", -15], [472, 540, "#9fe0a8", 30],
    [150, 548, "#ffd166", -40], [566, 544, "#ff9fb8", 10],
  ] as const) {
    s.add(`<ellipse cx="${px}" cy="${py}" rx="9" ry="4.6" fill="${c}" transform="rotate(${rot} ${px} ${py})" opacity="0.9"/>`);
  }

  // ---- UMBRELLA HELICOPTER ----
  s.add(s.halo(330, 300, 230, "#ffffff", 0.28, 0.45));
  // motion arcs of the spinning umbrella
  s.add(
    `<ellipse cx="330" cy="252" rx="212" ry="48" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-dasharray="150 70 40 70" opacity="0.72" transform="rotate(-4 330 252)"/>`,
    `<ellipse cx="330" cy="262" rx="184" ry="34" fill="none" stroke="#fff3d0" stroke-width="4" stroke-linecap="round" stroke-dasharray="80 90 140 90" opacity="0.65" transform="rotate(5 330 262)"/>`,
    `<path d="M112 262 C104 244 106 224 122 212" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M548 260 C556 244 552 226 536 216" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
  );

  // umbrella shaft & support cables
  s.add(
    `<path d="M252 468 L318 336 M400 468 L342 336" fill="none" stroke="#a8642e" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
    `<rect x="322" y="252" width="16" height="222" rx="7" fill="${s.linAt([[0, "#ffe9a8"], [0.45, "#e8b054"], [1, "#a8642e"]], 320, 260, 342, 470)}"/>`,
    `<rect x="316" y="300" width="28" height="10" rx="5" fill="#c8883a"/><rect x="316" y="408" width="28" height="10" rx="5" fill="#c8883a"/>`,
    `<path d="M326 262 L326 460" stroke="#fff3cf" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>`,
  );

  // umbrella canopy panels
  const edges: Pt[] = [[154, 292], [213, 304], [272, 311], [330, 313], [388, 311], [447, 304], [506, 292]];
  const seams: Array<[Pt, Pt]> = [
    [[154, 292], [154, 292]],
    [[213, 304], [246, 212]],
    [[272, 311], [282, 210]],
    [[330, 313], [330, 236]],
    [[388, 311], [378, 210]],
    [[447, 304], [414, 212]],
    [[506, 292], [506, 292]],
  ];
  const panelColors = ["#f0675a", "#fff0d6", "#f0675a", "#fff0d6", "#f0675a", "#fff0d6"];
  const panelDarks = ["#d84a46", "#f2d9b4", "#d84a46", "#f2d9b4", "#d84a46", "#f2d9b4"];
  let canopy = "";
  for (let i = 0; i < 6; i++) {
    const [p0, c0] = seams[i];
    const [p1, c1] = seams[i + 1];
    const midX = (p0[0] + p1[0]) / 2;
    const midY = (p0[1] + p1[1]) / 2 + 20;
    let d: string;
    if (i === 0) d = `M330 194 C262 194 184 228 154 292 Q${f(midX - 8)} ${f(midY)} ${p1[0]} ${p1[1]} Q${c1[0]} ${c1[1]} 330 196 Z`;
    else if (i === 5) d = `M330 196 Q${c0[0]} ${c0[1]} ${p0[0]} ${p0[1]} Q${f(midX + 8)} ${f(midY)} 506 292 C476 228 398 194 330 194 Z`;
    else d = `M330 196 Q${c0[0]} ${c0[1]} ${p0[0]} ${p0[1]} Q${f(midX)} ${f(midY)} ${p1[0]} ${p1[1]} Q${c1[0]} ${c1[1]} 330 196 Z`;
    canopy += `<path d="${d}" fill="${panelColors[i]}"/>`;
    canopy += `<path d="M${p0[0]} ${p0[1]} Q${f(midX)} ${f(midY)} ${p1[0]} ${p1[1]}" fill="none" stroke="${panelDarks[i]}" stroke-width="5" opacity="0.55"/>`;
  }
  s.add(canopy);
  s.add(
    `<path d="M330 196 Q246 212 213 304 M330 196 Q282 210 272 311 M330 196 L330 313 M330 196 Q378 210 388 311 M330 196 Q414 212 447 304" fill="none" stroke="#ffe6a8" stroke-width="3.4" opacity="0.65"/>`,
    `<path d="M232 238 C264 212 300 202 330 202" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.45"/>`,
    ...edges.slice(1, 6).map(([ex, ey]) => `<circle cx="${ex}" cy="${ey + 4}" r="6" fill="#f0c060"/><circle cx="${ex}" cy="${ey + 4}" r="2.6" fill="#fff3cf"/>`),
  );
  // hub cap & finial
  s.add(
    `<path d="M312 196 C314 176 346 176 348 196 Z" fill="${s.linAt([[0, "#fff0b4"], [1, "#b8782e"]], 310, 176, 350, 200)}"/>`,
    `<circle cx="330" cy="172" r="10" fill="#f0c060"/><circle cx="327" cy="169" r="3.4" fill="#fff8dc"/>`,
    `<ellipse cx="330" cy="197" rx="26" ry="6" fill="#a8642e"/>`,
  );

  // ---- wicker basket gondola ----
  const wicker = s.linAt([[0, "#f0bc72"], [0.35, "#d4944c"], [0.72, "#a8642e"], [1, "#7a4420"]], 250, 474, 410, 590);
  s.add(
    // pilot torso (behind rim)
    `<path d="M282 452 C280 480 300 506 326 506 C352 506 372 480 370 452 Z" fill="#d98848"/>`,
    `<path d="M298 462 C300 484 312 498 326 498 C340 498 352 484 354 462 Z" fill="#ffe6c4"/>`,
    // scarf tail fluttering left
    `<path d="M298 448 C268 438 248 452 220 434 C210 428 198 430 190 438 C204 440 214 444 224 452 C248 468 276 458 298 462 Z" fill="${s.linAt([[0, "#f47a5a"], [1, "#c8443a"]], 190, 430, 300, 465)}"/>`,
    `<path d="M296 452 C268 448 250 456 228 446" fill="none" stroke="#ffb49a" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
    // scarf wrap around neck
    `<path d="M288 444 C300 456 350 456 362 442 C364 456 352 466 326 466 C300 466 286 458 288 444 Z" fill="#e85a4a"/>`,
    // basket body
    `<path d="M252 486 L400 486 L380 584 C378 594 366 600 352 600 L300 600 C286 600 274 594 272 584 Z" fill="${wicker}"/>`,
    `<path d="M368 486 L400 486 L380 584 C378 594 366 600 352 600 L340 600 C356 590 366 548 368 486 Z" fill="#5a2e18" opacity="0.28"/>`,
    ...[502, 524, 546, 568].map((yy, idx) =>
      `<path d="M${256 - idx * 5} ${yy} C300 ${yy + 12} 352 ${yy + 12} ${396 + idx * 5} ${yy}" fill="none" stroke="${idx % 2 ? "#ffe6b0" : "#8a4e22"}" stroke-width="5" opacity="${idx % 2 ? 0.45 : 0.55}"/>`,
    ),
    `<path d="M278 488 C282 540 286 570 292 598 M308 488 C310 540 310 574 312 600 M334 488 C336 540 338 574 338 600 M360 488 C360 540 358 572 354 598 M384 488 C380 534 374 568 366 594" fill="none" stroke="#7a4420" stroke-width="4" opacity="0.55"/>`,
    `<path d="M266 508 L288 520 M286 508 L306 520 M314 508 L330 520 M340 508 L356 520 M368 508 L384 520 M264 548 L284 560 M290 548 L308 560 M318 548 L334 560 M344 548 L360 560 M370 548 L386 558 M272 574 L288 584 M300 574 L314 586 M326 574 L338 586 M350 574 L362 584" stroke="#ffe6b0" stroke-width="3" stroke-linecap="round" opacity="0.4"/>`,
    `<path d="M248 486 L266 486 L264 520 C256 512 250 502 248 486 Z" fill="#f0c060" opacity="0.9"/>`,
    `<path d="M404 486 L386 486 L388 520 C396 512 402 502 404 486 Z" fill="#f0c060" opacity="0.9"/>`,
    rivet(258, 496, 2.8, "#8a5622"), rivet(394, 496, 2.8, "#8a5622"),
    // landing skids
    `<path d="M262 612 C290 622 364 622 394 612 C404 608 414 606 420 598" fill="none" stroke="#a8642e" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M268 594 L280 614 M372 594 L384 614" stroke="#c8883a" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M266 609 C292 618 362 618 390 610" fill="none" stroke="#ffe6a0" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`,
  );

  // bear pilot head
  s.add(
    `<circle cx="291" cy="400" r="13" fill="#c87438"/><circle cx="291" cy="400" r="6.5" fill="#ffd9b0"/>`,
    `<circle cx="351" cy="396" r="13" fill="#c87438"/><circle cx="351" cy="396" r="6.5" fill="#ffd9b0"/>`,
    `<path d="M286 418 C284 390 302 378 324 378 C346 378 362 392 360 418 C356 404 342 398 324 398 C304 398 292 404 286 418 Z" fill="#2e7a80"/>`,
    `<path d="M286 416 C280 428 280 440 284 450 L298 446 C294 436 294 426 296 414 Z" fill="#2e7a80"/>`,
    `<path d="M360 414 C366 426 366 440 362 450 L348 446 C352 436 352 426 350 414 Z" fill="#2e7a80"/>`,
    `<path d="M294 394 C308 380 338 378 352 390" fill="none" stroke="#8fe0d4" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    `<circle cx="322" cy="424" r="32" fill="${s.radAt([[0, "#f2a862"], [0.65, "#dc8e4c"], [1, "#b86a36"]], 312, 412, 46)}"/>`,
    `<ellipse cx="322" cy="438" rx="17" ry="13" fill="#ffe8c8"/>`,
    `<ellipse cx="322" cy="430" rx="6.4" ry="4.6" fill="#4a2a20"/>`,
    `<path d="M322 434 L322 440 M322 440 Q317 446 312 442 M322 440 Q327 446 332 442" fill="none" stroke="#6a3a26" stroke-width="2.4" stroke-linecap="round"/>`,
    `<circle cx="308" cy="418" r="4.4" fill="#2a1a1a"/><circle cx="336" cy="418" r="4.4" fill="#2a1a1a"/>`,
    `<circle cx="309.4" cy="416.4" r="1.5" fill="#fff"/><circle cx="337.4" cy="416.4" r="1.5" fill="#fff"/>`,
    `<circle cx="298" cy="430" r="6.5" fill="#ff9a8a" opacity="0.55"/><circle cx="346" cy="430" r="6.5" fill="#ff9a8a" opacity="0.55"/>`,
    `<path d="M284 404 C298 398 346 396 360 402" fill="none" stroke="#7a4420" stroke-width="5" stroke-linecap="round"/>`,
    `<circle cx="307" cy="398" r="11.5" fill="#f0c060"/><circle cx="307" cy="398" r="8" fill="#8fe0f0"/><path d="M302 395 C304 391 309 390 312 392" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`,
    `<circle cx="337" cy="396" r="11.5" fill="#f0c060"/><circle cx="337" cy="396" r="8" fill="#8fe0f0"/><path d="M332 393 C334 389 339 388 342 390" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`,
    // raised waving arm (left)
    `<path d="M286 466 C270 456 256 442 250 424" fill="none" stroke="#c87438" stroke-width="17" stroke-linecap="round"/>`,
    `<circle cx="248" cy="418" r="12" fill="#dc8e4c"/>`,
    `<circle cx="240" cy="410" r="5" fill="#dc8e4c"/><circle cx="248" cy="405" r="5" fill="#dc8e4c"/><circle cx="256" cy="408" r="5" fill="#dc8e4c"/>`,
    `<ellipse cx="247" cy="420" rx="6" ry="5" fill="#ffe8c8"/>`,
    `<path d="M228 396 L220 388 M236 390 L232 380 M258 392 L262 380" stroke="#fff6dc" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>`,
  );

  // basket braided rim (in front of pilot & shaft)
  s.add(
    `<rect x="240" y="464" width="172" height="24" rx="12" fill="${s.linAt([[0, "#f6cc86"], [0.5, "#d4944c"], [1, "#9a5a2a"]], 240, 464, 412, 488)}"/>`,
    ...Array.from({ length: 17 }, (_, i) => `<ellipse cx="${252 + i * 9.6}" cy="476" rx="5" ry="7" fill="none" stroke="#7a4420" stroke-width="2.6" opacity="0.55"/>`),
    `<rect x="248" y="462" width="156" height="5" rx="2.5" fill="#ffe9b8" opacity="0.55"/>`,
    rivet(258, 476, 3, "#8a5622"), rivet(394, 476, 3, "#8a5622"),
    `<ellipse cx="378" cy="464" rx="14" ry="11" fill="#dc8e4c"/><ellipse cx="378" cy="466" rx="7" ry="5.5" fill="#ffe8c8"/>`,
  );

  // foreground garden flowers
  s.add(
    wildflower(46, 798, 108, 26, "#ff8fa3", "#ffe08a", "#2e7a52", 6, -10),
    wildflower(126, 806, 84, 22, "#ffd166", "#e8933a", "#2e7a52", 7, 8),
    wildflower(548, 800, 112, 26, "#fff3dc", "#ffd166", "#2e7a52", 7, 10),
    wildflower(478, 808, 78, 21, "#c8b0ff", "#ffe08a", "#2e7a52", 6, -6),
    wildflower(560, 760, 62, 17, "#ff9fb8", "#fff0c4", "#2e7a52", 6, 6),
    grassTuft(24, 800, 44, "#1f6a52"), grassTuft(210, 806, 34, "#2e7a52"), grassTuft(428, 804, 36, "#1f6a52"), grassTuft(584, 804, 42, "#2e7a52"),
  );
  // butterflies
  for (const [bx, by, s1, c1] of [[188, 690, 0.9, "#ffd166"], [430, 722, 0.75, "#ff9fb8"]] as const) {
    s.add(
      `<g transform="translate(${bx} ${by}) scale(${s1})">` +
        `<path d="M0 0 C-16 -20 -30 -14 -24 2 C-18 12 -6 8 0 0 Z" fill="${c1}"/>` +
        `<path d="M0 0 C16 -20 30 -14 24 2 C18 12 6 8 0 0 Z" fill="${c1}"/>` +
        `<path d="M0 0 C-12 6 -20 18 -10 20 C-4 20 -1 10 0 0 Z" fill="#fff3dc" opacity="0.9"/>` +
        `<path d="M0 0 C12 6 20 18 10 20 C4 20 1 10 0 0 Z" fill="#fff3dc" opacity="0.9"/>` +
        `<ellipse cx="0" cy="2" rx="2.4" ry="9" fill="#4a2e36"/>` +
        `</g>`,
    );
  }
  s.add(sparkle(378, 438, 6, "#fff6dc", 0.9, 12), sparkle(286, 322, 5, "#fff3d0", 0.85), s.halo(300, 730, 260, "#fff3c4", 0.18, 0.5));
  s.vignette(0.26, "#163a4a");
}

/* ================================================================== */
/* 232 — The Telephone Tree                                            */
/* ================================================================== */

function tinCan(s: Scene, x: number, y: number, w: number, h: number, rot: number, body: string, light: string, dark: string, label: string, mark: "heart" | "star" | "dot" = "heart"): string {
  const half = w / 2;
  const sh = w * 0.16;
  const g = s.lin([[0, light], [0.3, body], [0.68, dark], [0.88, body], [1, dark]]);
  let out = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  out += `<path d="M${f(-half)} ${f(-h / 2)} L${f(-half * 0.9)} ${f(h / 2)} Q0 ${f(h / 2 + sh)} ${f(half * 0.9)} ${f(h / 2)} L${f(half)} ${f(-h / 2)} Z" fill="${g}"/>`;
  out += `<path d="M${f(-half * 0.86)} ${f(-h * 0.06)} L${f(-half * 0.8)} ${f(h * 0.3)} Q0 ${f(h * 0.3 + sh)} ${f(half * 0.8)} ${f(h * 0.3)} L${f(half * 0.86)} ${f(-h * 0.06)} Z" fill="${label}"/>`;
  if (mark === "heart") out += heart(0, h * 0.12, w * 0.16, "#fff6e0", 'opacity="0.9"');
  else if (mark === "star") out += star5(0, h * 0.12, w * 0.17, "#fff6e0", 0.9);
  else out += `<circle cx="0" cy="${f(h * 0.12)}" r="${f(w * 0.1)}" fill="#fff6e0" opacity="0.85"/>`;
  // vertical highlight
  out += `<path d="M${f(-half * 0.62)} ${f(-h * 0.36)} L${f(-half * 0.56)} ${f(h * 0.34)}" stroke="#ffffff" stroke-width="${f(w * 0.09)}" stroke-linecap="round" opacity="0.5"/>`;
  // top opening
  out += `<ellipse cx="0" cy="${f(-h / 2)}" rx="${f(half)}" ry="${f(sh)}" fill="#d8e2e4"/>`;
  out += `<ellipse cx="0" cy="${f(-h / 2 + 1)}" rx="${f(half * 0.82)}" ry="${f(sh * 0.72)}" fill="#16283a"/>`;
  out += `<path d="M${f(-half * 0.82)} ${f(-h / 2)} Q0 ${f(-h / 2 - sh * 1.3)} ${f(half * 0.82)} ${f(-h / 2)}" fill="none" stroke="#fff" stroke-width="2.4" opacity="0.7"/>`;
  // bottom rim
  out += `<ellipse cx="0" cy="${f(h / 2)}" rx="${f(half * 0.9)}" ry="${f(sh * 0.8)}" fill="${dark}"/>`;
  out += `<ellipse cx="0" cy="${f(h / 2 - 2)}" rx="${f(half * 0.9)}" ry="${f(sh * 0.6)}" fill="#ffffff" opacity="0.2"/>`;
  out += `</g>`;
  return out;
}

function perchBird(s: Scene, x: number, y: number, sc: number, body: string, belly: string, wing: string, beak: string, opts: { flip?: number; rot?: number; legs?: boolean; eye?: string; tuft?: string } = {}): string {
  const { flip = 1, rot = 0, legs = true, eye = "#1e2a34", tuft } = opts;
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(sc * flip)} ${f(sc)})">`;
  if (legs) g += `<path d="M-6 22 L-6 32 M-6 32 L-12 35 M-6 32 L0 35 M8 22 L8 32 M8 32 L2 35 M8 32 L14 35" stroke="${beak}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
  g += `<path d="M-16 4 C-38 2 -44 20 -32 24 C-24 22 -18 16 -8 16 Z" fill="${wing}"/>`;
  g += `<ellipse cx="0" cy="0" rx="25" ry="24" fill="${s.lin([[0, body], [1, wing]])}"/>`;
  g += `<ellipse cx="-3" cy="9" rx="15" ry="12" fill="${belly}"/>`;
  g += `<path d="M-16 0 C-22 10 -14 19 -2 18 C-9 12 -9 6 -5 0 Z" fill="${wing}"/>`;
  g += `<circle cx="10" cy="-10" r="3.6" fill="${eye}"/><circle cx="11.2" cy="-11.2" r="1.3" fill="#fff"/>`;
  g += `<path d="M21 -9 L34 -5 L21 0 Z" fill="${beak}"/>`;
  g += `<path d="M20 -6 L30 -5 L20 -3 Z" fill="#000" opacity="0.2"/>`;
  g += `<path d="M6 -22 C8 -32 16 -34 20 -27 C15 -27 11 -24 8 -20 Z" fill="${tuft ?? wing}"/>`;
  g += `<circle cx="-10" cy="-5" r="5" fill="#ff9a8a" opacity="0.35"/>`;
  g += `</g>`;
  return g;
}

export function card232(s: Scene): void {
  const sky = s.lin([
    [0, "#083c58"],
    [0.28, "#116478"],
    [0.55, "#1f8c8c"],
    [0.78, "#6ecfae"],
    [0.92, "#f0e6a8"],
    [1, "#fbe6b0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // low glowing sun at left horizon
  s.add(s.halo(72, 560, 210, "#fff0b8", 0.6, 0.35));
  s.add(`<circle cx="72" cy="560" r="40" fill="#fff3c8" filter="${s.glow(12, 2)}"/>`);
  s.add(cloud(430, 170, 200, "#bfe8dc", 0.45), cloud(120, 132, 160, "#d4f0e4", 0.4), cloud(520, 330, 150, "#e6f6e0", 0.45));
  s.add(gull(380, 88, 0.5, "#0a3a4a", 0.55, 3), gull(420, 74, 0.38, "#0a3a4a", 0.5, 3), gull(238, 102, 0.42, "#0a3a4a", 0.45, 3));

  // distant hills
  s.add(ridge([[0, 660], [100, 620], [230, 644], [360, 612], [480, 640], [600, 620]], "#2c7c74", 820, { opacity: 0.9 }));
  s.add(ridge([[0, 706], [120, 680], [260, 696], [400, 674], [530, 694], [600, 686]], "#1f6464", 820));
  // foreground meadow
  s.add(ridge([[0, 752], [130, 728], [280, 742], [430, 722], [560, 742], [600, 736]], s.linAt([[0, "#2a8070"], [0.5, "#1c5e60"], [1, "#0e3c48"]], 0, 720, 0, 800), 820));

  // warm glow behind canopy
  s.add(s.halo(310, 250, 290, "#ffe6a8", 0.28, 0.42));

  // ---- TREE ----
  const bark = s.linAt([[0, "#c8844a"], [0.4, "#9a5a34"], [0.8, "#6e3c26"], [1, "#4a261c"]], 250, 420, 430, 800);
  s.add(
    // trunk
    `<path d="M296 800 C300 730 310 660 312 590 C300 540 250 490 196 440 C176 420 160 400 150 380 C190 398 236 430 282 476 C290 430 296 380 288 310 L344 306 C342 380 350 430 362 474 C404 428 452 390 494 360 C478 396 446 436 410 480 C388 514 374 548 374 592 C378 660 386 730 394 800 Z" fill="${bark}"/>`,
    // bark highlight & grooves
    `<path d="M318 780 C322 680 328 600 326 520 C324 490 314 460 300 436" fill="none" stroke="#e0a86a" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M352 780 C352 700 350 632 350 584 C350 548 362 514 382 488" fill="none" stroke="#4a2418" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M332 620 C330 588 336 556 348 530 M326 700 C328 668 330 640 330 618 M346 660 C346 640 348 620 352 604" fill="none" stroke="#5a2e1e" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    // roots
    `<path d="M296 790 C250 782 210 792 178 806 L240 808 C264 800 286 796 312 798 Z" fill="#5a2e1e"/>`,
    `<path d="M388 790 C432 782 470 792 500 806 L442 808 C420 800 400 798 376 798 Z" fill="#5a2e1e"/>`,
    // knots
    `<ellipse cx="338" cy="662" rx="14" ry="20" fill="#4a261c"/><ellipse cx="338" cy="662" rx="7" ry="11" fill="#7a4428"/>`,
  );

  // canopy blobs (back to front)
  const leafGroups: Array<[number, number, number, string]> = [
    [170, 286, 104, "#0f5a60"],
    [432, 276, 106, "#0f5a60"],
    [300, 190, 122, "#0f5a60"],
    [96, 366, 70, "#146a68"],
    [512, 350, 72, "#146a68"],
    [234, 168, 96, "#1a7a70"],
    [378, 168, 96, "#1a7a70"],
    [300, 286, 106, "#1a7a70"],
    [148, 250, 74, "#24967e"],
    [452, 242, 76, "#24967e"],
    [300, 146, 82, "#24967e"],
    [226, 190, 52, "#3ab492"],
    [382, 190, 48, "#3ab492"],
    [286, 118, 46, "#58cca2"],
    [116, 300, 34, "#46be98"],
    [486, 302, 36, "#46be98"],
  ];
  let canopySvg = "";
  for (const [cx, cy, cr, col] of leafGroups) {
    canopySvg += `<circle cx="${cx}" cy="${cy}" r="${cr}" fill="${col}"/>`;
  }
  // dappled highlight circles
  for (const [cx, cy, cr, col, op] of [
    [204, 152, 30, "#8fe8bc", 0.55], [330, 126, 26, "#8fe8bc", 0.5], [128, 248, 24, "#8fe8bc", 0.45],
    [446, 216, 26, "#8fe8bc", 0.5], [288, 232, 22, "#b8f4ce", 0.4], [506, 330, 20, "#8fe8bc", 0.45],
    [72, 360, 16, "#8fe8bc", 0.4], [388, 288, 18, "#8fe8bc", 0.4],
  ] as const) {
    canopySvg += `<circle cx="${cx}" cy="${cy}" r="${cr}" fill="${col}" opacity="${op}"/>`;
  }
  // individual leaves & golden/plum sprigs
  canopySvg += leaf(238, 118, 42, -40, "#6fd8a8", "#c8f8d8") + leaf(356, 120, 40, -140, "#6fd8a8", "#c8f8d8") + leaf(144, 214, 38, -160, "#58cca2", "#b8f4d4") + leaf(462, 206, 38, -20, "#58cca2", "#b8f4d4");
  canopySvg += leaf(96, 340, 34, -150, "#f0c060", "#fff0b8") + leaf(520, 326, 34, -30, "#e8a84a", "#ffe6a8") + leaf(300, 96, 34, -90, "#f0c060", "#fff0b8");
  canopySvg += leaf(186, 326, 32, 150, "#3ab492", "#b8f4d4") + leaf(430, 320, 32, 30, "#3ab492", "#b8f4d4");
  s.add(canopySvg);

  // ---- STRINGS ----
  const strCol = "#f6e4bc";
  const strShadow = "#0a3a44";
  const string = (d: string, w = 3.4) => strokePath(d, strShadow, w + 2.4, 'opacity="0.35"') + strokePath(d, strCol, w);
  s.add(
    // hangers from canopy
    string("M286 128 C294 148 296 164 288 178", 3),
    string("M132 232 C136 262 130 286 122 300", 3),
    string("M476 200 C480 232 474 252 468 264", 3),
    string("M540 376 C540 406 530 430 524 440", 3),
    string("M168 392 C176 424 182 446 190 460", 3),
    string("M52 556 C56 584 62 606 66 622", 3.4),
    string("M552 566 C548 598 540 624 534 640", 3.4),
    // threads between cans
    string("M286 216 C260 262 190 288 126 322", 3.4),
    string("M286 216 C338 258 418 250 464 286", 3.4),
    string("M126 334 C142 388 174 420 194 444", 3.4),
    string("M468 296 C496 332 516 388 522 424", 3.4),
    string("M196 488 C182 548 128 598 72 634", 3.4),
    string("M66 660 C190 742 420 748 532 664", 3.8),
    string("M524 470 C538 528 550 590 534 618", 3.4),
    // little decorative loop knots
    string("M204 268 C214 258 226 262 228 272", 2.6),
    string("M346 248 C350 236 362 236 366 246", 2.6),
    string("M452 520 C456 510 468 510 470 520", 2.6),
  );
  // tiny bow knots on strings
  for (const [bx, by, c] of [[205, 265, "#ffd166"], [348, 242, "#ff9fb8"], [150, 390, "#8fe0d4"], [512, 500, "#ffd166"], [300, 712, "#ff9fb8"]] as const) {
    s.add(`<path d="M${bx} ${by} C${bx - 14} ${by - 10} ${bx - 16} ${by + 6} ${bx} ${by + 2} C${bx + 14} ${by - 10} ${bx + 16} ${by + 6} ${bx} ${by + 2} Z" fill="${c}"/><circle cx="${bx}" cy="${by + 1}" r="3" fill="#fff3d8"/>`);
  }

  // ---- TIN CAN TELEPHONES ----
  s.add(
    tinCan(s, 120, 330, 46, 58, -14, "#e85a4a", "#ffb09a", "#a8282e", "#ffe6a8", "heart"),
    tinCan(s, 286, 200, 50, 62, 4, "#f4c04a", "#fff0a8", "#b8781e", "#2a7a7a", "star"),
    tinCan(s, 468, 278, 48, 60, 14, "#3f8ed8", "#a8d8ff", "#1c4e8a", "#fff0c4", "dot"),
    tinCan(s, 524, 448, 44, 56, 18, "#ff8fa3", "#ffd0d8", "#b84a62", "#fff6dc", "heart"),
    tinCan(s, 196, 472, 46, 58, -12, "#3fb8a8", "#a8f0e0", "#1a6a68", "#fff3c4", "star"),
    tinCan(s, 66, 644, 56, 70, -8, "#f08a3a", "#ffc88a", "#a84e1c", "#fff3dc", "heart"),
    tinCan(s, 532, 660, 54, 66, 10, "#fff0d0", "#fffaf0", "#c89a64", "#e85a5a", "star"),
  );
  // strings attached to can tops/bottoms drawn short overlay for realism
  s.add(
    string("M120 300 C122 310 122 320 122 328", 3.2),
    string("M468 264 C468 268 467 272 466 276", 3.2),
    string("M286 168 C286 174 286 178 286 184", 3.2),
    string("M196 444 C196 448 196 452 196 458", 3.2),
    string("M524 422 C524 426 524 430 524 434", 3.2),
    string("M72 610 C70 616 68 622 66 630", 3.4),
    string("M532 626 C532 630 532 632 532 638", 3.4),
  );

  // ---- BIRDS ----
  // perched on left branch
  s.add(
    perchBird(s, 136, 386, 1.05, "#ff8a6a", "#ffe2c4", "#e05a44", "#f2a03a", { rot: -6, tuft: "#e05a44" }),
    perchBird(s, 322, 158, 0.95, "#ffd166", "#fff3c8", "#e8a03a", "#e8703a", { flip: -1, rot: 4, tuft: "#e8a03a" }),
    // bird peeking out of blue can
    `<g transform="translate(464 250)">` +
      `<path d="M-12 16 C-26 24 -30 40 -18 42 C-10 38 -8 28 2 26 Z" fill="#7a68c8"/>` +
      `<ellipse cx="0" cy="0" rx="19" ry="20" fill="#a890e8"/>` +
      `<ellipse cx="-2" cy="8" rx="11" ry="10" fill="#fff0f8"/>` +
      `<circle cx="7" cy="-6" r="3.2" fill="#1e2a34"/><circle cx="8" cy="-7" r="1.1" fill="#fff"/>` +
      `<path d="M15 -6 L25 -6 L16 0 Z" fill="#f2a03a"/>` +
      `<circle cx="-7" cy="-2" r="4" fill="#ff9a8a" opacity="0.4"/>` +
      `<path d="M-2 -19 C2 -28 10 -26 10 -18" fill="#8a74d8"/>` +
      `</g>`,
    // blue bird on teal can
    perchBird(s, 196, 434, 0.84, "#6cc4e8", "#e0f6ff", "#3a8cc8", "#f2a03a", { rot: 5, tuft: "#3a8cc8" }),
    // flying bird upper-right carrying an envelope
    birdSil(420, 112, 0.9, "#fff0d0", 0.9, -8),
    `<g transform="translate(430 126) rotate(12)">` +
      `<ellipse cx="0" cy="0" rx="20" ry="17" fill="#ffe0b0"/><ellipse cx="2" cy="4" rx="12" ry="11" fill="#fff4e0"/>` +
      `<path d="M-8 -2 C-24 -18 -38 -14 -34 0 C-28 10 -16 8 -8 2 Z" fill="#f0a84a"/>` +
      `<path d="M8 -2 C24 -18 38 -14 34 0 C28 10 16 8 8 2 Z" fill="#f0a84a"/>` +
      `<circle cx="-4" cy="-4" r="2.8" fill="#1e2a34"/><circle cx="-3" cy="-5" r="1" fill="#fff"/>` +
      `<path d="M-13 -4 L-24 -2 L-13 2 Z" fill="#e8703a"/>` +
      `<path d="M6 -14 C8 -22 14 -22 16 -16" fill="#e8a03a"/>` +
      `</g>`,
    envelope(462, 116, 26, "#fff3d8", "#c88a52", 18, "#e85a5a"),
    // bird on right branch
    perchBird(s, 486, 528, 0.92, "#ffb0c4", "#fff0f4", "#e87a98", "#f2a03a", { flip: -1, rot: -5, tuft: "#e87a98" }),
    // bird on cream can lower right
    perchBird(s, 536, 622, 0.78, "#7fd8b8", "#e8fff4", "#3fa890", "#f2a03a", { rot: 3, tuft: "#3fa890" }),
  );
  // music notes from singing birds
  s.add(
    note(184, 340, 0.8, "#fff3d0", { type: "eighth", rot: -10 }),
    note(212, 312, 0.65, "#ffe2a0", { type: "single", rot: 12 }),
    note(424, 300, 0.72, "#fff3d0", { type: "eighth", rot: 8 }),
    note(446, 268, 0.58, "#ffd9e4", { type: "beamed", rot: -6 }),
  );
  // speech bubbles with little symbols
  s.add(
    `<g transform="translate(178 262)"><path d="M-32 -20 C-32 -34 32 -34 32 -20 C32 -6 8 -4 2 4 C0 -4 -32 -6 -32 -20 Z" fill="#fff8ea" stroke="#d8b888" stroke-width="2.4"/>${heart(0, -19, 10, "#e85a5a")}</g>`,
    `<g transform="translate(388 372)"><path d="M-28 -18 C-28 -30 28 -30 28 -18 C28 -6 6 -4 0 4 C-2 -4 -28 -6 -28 -18 Z" fill="#fff8ea" stroke="#d8b888" stroke-width="2.4"/>${star5(0, -17, 9, "#f0b040")}</g>`,
    `<g transform="translate(96 510)"><path d="M-26 -17 C-26 -29 26 -29 26 -17 C26 -5 6 -4 0 4 C-2 -4 -26 -6 -26 -17 Z" fill="#fff8ea" stroke="#d8b888" stroke-width="2.4"/>${sparkle(0, -17, 9, "#3fb8a8")}</g>`,
  );

  // foreground grass, flowers, mushrooms
  s.add(
    grassTuft(36, 796, 48, "#123e48"), grassTuft(96, 806, 38, "#1c5e60"), grassTuft(554, 800, 50, "#123e48"),
    grassTuft(492, 808, 36, "#1c5e60"), grassTuft(236, 808, 34, "#164a52"),
    wildflower(46, 792, 62, 16, "#ffd166", "#e8933a", "#1c5e60", 7, -6),
    wildflower(112, 806, 44, 12, "#ff9fb8", "#fff0c4", "#1c5e60", 6, 5),
    wildflower(566, 792, 58, 15, "#c8b0ff", "#ffe08a", "#1c5e60", 6, 6),
    wildflower(486, 806, 42, 12, "#fff3dc", "#ffd166", "#1c5e60", 6, -4),
    // mushrooms near roots
    `<g transform="translate(250 786)"><rect x="-5" y="-12" width="10" height="18" rx="4" fill="#f6e2c4"/><path d="M-17 -10 C-16 -26 16 -26 17 -10 Z" fill="#e85a5a"/><circle cx="-7" cy="-16" r="3.4" fill="#fff6e8"/><circle cx="6" cy="-19" r="2.6" fill="#fff6e8"/><circle cx="9" cy="-12" r="2.2" fill="#fff6e8"/></g>`,
    `<g transform="translate(424 790)"><rect x="-4" y="-9" width="8" height="15" rx="3.4" fill="#f6e2c4"/><path d="M-13 -8 C-12 -21 12 -21 13 -8 Z" fill="#f0a84a"/><circle cx="-4" cy="-13" r="2.6" fill="#fff6e8"/><circle cx="6" cy="-14" r="2.2" fill="#fff6e8"/></g>`,
  );
  s.add(dust(2321, 22, [60, 600], [540, 120], 120, ["#fff0c0", "#a8f0d0", "#ffd0d8"], { rMax: 2.6, sparkle: 0.35, oMin: 0.35, oMax: 0.9 }));
  s.vignette(0.4, "#041e2a");
}

/* ================================================================== */
/* 233 — The Bubble Submarine                                          */
/* ================================================================== */

export function card233(s: Scene): void {
  const sea = s.lin([
    [0, "#06163a"],
    [0.22, "#0a2e58"],
    [0.48, "#0d4c6a"],
    [0.72, "#12707e"],
    [0.9, "#1a8a86"],
    [1, "#0c3c52"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sea}"/>`);
  // light shafts from surface
  s.add(
    lightShaft(s, [[90, -20], [220, -20], [330, 520], [160, 560]], "#8fe8f0", 0.16, 14),
    lightShaft(s, [[300, -20], [400, -20], [540, 480], [390, 520]], "#8fe8f0", 0.13, 14),
    lightShaft(s, [[-20, 80], [40, 20], [220, 620], [110, 660]], "#8fe8f0", 0.1, 16),
  );
  s.add(s.halo(268, 392, 250, "#4fd0d8", 0.28, 0.45));
  s.add(s.halo(70, 110, 170, "#7fe0e8", 0.2, 0.45));

  // distant kelp silhouettes & reef
  s.add(
    ridge([[0, 692], [90, 666], [180, 690], [270, 664], [380, 690], [470, 662], [560, 686], [600, 672]], "#0a3550", 820, { opacity: 0.8 }),
    `<g fill="none" stroke="#0b3c56" stroke-width="9" stroke-linecap="round" opacity="0.8">` +
      `<path d="M48 760 C28 680 66 620 44 550 C30 506 54 470 42 430"/>` +
      `<path d="M566 760 C590 680 550 616 574 548 C588 506 566 470 578 434"/>` +
      `<path d="M104 760 C88 700 116 656 100 610"/>` +
      `<path d="M512 760 C530 704 504 664 520 622"/>` +
      `</g>`,
    // tiny distant fish silhouettes
    birdSil(112, 180, 0.42, "#0a3a56", 0.7, 8),
    birdSil(152, 154, 0.34, "#0a3a56", 0.65, -6),
    birdSil(520, 98, 0.4, "#0a3a56", 0.65, 6),
    fish(548, 210, 34, "#0d4260", "#0a3550", { opacity: 0.55, flip: -1, rot: -8 }),
  );

  // seabed
  s.add(
    ridge([[0, 742], [100, 716], [210, 734], [320, 712], [440, 736], [540, 720], [600, 732]], s.linAt([[0, "#2a8a80"], [0.4, "#1c6a6c"], [1, "#0c3a4e"]], 0, 710, 0, 800), 820),
    ridge([[0, 782], [140, 758], [300, 772], [460, 754], [600, 776]], s.linAt([[0, "#1f6c6c"], [1, "#092e44"]], 0, 750, 0, 800), 820),
  );
  s.add(scatter(2330, 16, [40, 742, 560, 790], ["#8fe0d0", "#f0c060", "#ffb0c4", "#3fa8a0"], 2, 4.4, 0.3, 0.7));

  // kelp foreground strands (left)
  const kelpStrand = (d: string, w: number, col: string, hi: string) =>
    strokePath(d, col, w) + strokePath(d, hi, Math.max(2, w * 0.26), 'opacity="0.5"');
  s.add(
    kelpStrand("M28 800 C58 720 12 656 48 580 C74 524 38 472 60 410", 18, "#1c7a5a", "#8fe0a0"),
    kelpStrand("M70 800 C96 734 62 676 94 610 C116 564 88 520 106 472", 14, "#24906a", "#a8f0b8"),
    kelpStrand("M574 800 C548 716 590 652 556 576 C530 520 566 468 544 406", 18, "#1c7a5a", "#8fe0a0"),
    kelpStrand("M532 800 C506 738 540 680 508 614 C486 568 514 524 496 478", 14, "#24906a", "#a8f0b8"),
    leaf(48, 580, 34, -140, "#2a9a6a", "#a8f0b8"), leaf(60, 470, 32, -30, "#2a9a6a", "#a8f0b8"),
    leaf(94, 640, 30, 160, "#37ac78", "#b8f4c8"), leaf(558, 588, 34, -40, "#2a9a6a", "#a8f0b8"),
    leaf(546, 470, 30, 210, "#2a9a6a", "#a8f0b8"), leaf(510, 656, 28, 20, "#37ac78", "#b8f4c8"),
  );

  // coral clumps
  const coral = (x: number, y: number, sc: number, col: string, col2: string) =>
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M0 0 L0 -46 M0 -22 L-24 -44 M0 -30 L22 -52 M-24 -44 L-30 -66 M-24 -44 L-12 -62 M22 -52 L34 -70 M22 -52 L12 -68" stroke="${col}" stroke-width="11"/>` +
    `<path d="M-2 -4 L-2 -44 M0 -24 L-20 -42 M2 -32 L20 -50" stroke="${col2}" stroke-width="4" opacity="0.6"/>` +
    `<circle cx="-30" cy="-68" r="5" fill="${col2}"/><circle cx="-12" cy="-64" r="5" fill="${col2}"/><circle cx="34" cy="-72" r="5" fill="${col2}"/><circle cx="12" cy="-70" r="5" fill="${col2}"/>` +
    `</g>`;
  s.add(
    coral(152, 772, 1.05, "#e8688a", "#ffc0d0"),
    coral(476, 778, 0.95, "#f0904a", "#ffe0a8"),
    coral(88, 790, 0.8, "#b07ae0", "#e8d0ff"),
    coral(526, 796, 0.7, "#e8688a", "#ffc0d0"),
  );
  // starfish & shells
  s.add(
    `<g transform="translate(300 772)">` + star5(0, 0, 20, "#ffb04a", 0.95, -90) + star5(0, 0, 20, "#ffd166", 0.45, -90) + [0, 72, 144, 216, 288].map((a) => `<circle cx="${f(Math.cos((a * Math.PI) / 180) * 9)}" cy="${f(Math.sin((a * Math.PI) / 180) * 9)}" r="1.8" fill="#fff3d0" opacity="0.8"/>`).join("") + `</g>`,
    `<g transform="translate(214 776)"><path d="M-16 6 C-18 -12 18 -12 16 6 C10 12 -10 12 -16 6 Z" fill="#ffe6d0"/><path d="M-16 6 C-10 -2 10 -2 16 6" fill="none" stroke="#d89a6a" stroke-width="2.4"/><path d="M-6 -8 L-8 6 M0 -10 L0 8 M6 -8 L8 6" stroke="#d89a6a" stroke-width="1.8" opacity="0.7"/></g>`,
  );

  // ---- BUBBLE SUBMARINE ----
  const brass = s.linAt([[0, "#fff0b4"], [0.32, "#f0c060"], [0.68, "#c48436"], [1, "#84501e"]], 100, 280, 420, 560);
  const brassD = s.linAt([[0, "#e0a84c"], [1, "#8a5622"]], 100, 300, 420, 560);
  const copper = s.linAt([[0, "#ffd0a0"], [0.4, "#e8904a"], [0.75, "#b85a2a"], [1, "#7a3418"]], 340, 430, 450, 520);

  // headlamp beam to the right (behind bubbles)
  s.add(lightShaft(s, [[372, 380], [600, 306], [600, 500], [372, 408]], "#fff0b8", 0.3, 10));

  // tail fins, shaft & propeller
  s.add(
    `<path d="M166 392 C146 356 126 332 98 322 C104 350 116 376 138 398 Z" fill="${brass}"/>`,
    `<path d="M166 400 C144 434 124 458 96 468 C104 440 116 414 138 394 Z" fill="${brassD}"/>`,
    `<path d="M154 380 C138 356 122 340 106 330" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    `<rect x="104" y="388" width="66" height="16" rx="7" fill="${brassD}"/>`,
    `<circle cx="100" cy="396" r="13" fill="${brass}"/><circle cx="100" cy="396" r="5" fill="#7a4420"/>`,
    // propeller blades
    `<g transform="translate(92 396)">` +
      [0, 120, 240].map((a) => `<ellipse cx="0" cy="-28" rx="12" ry="28" fill="${a === 0 ? "#f0c060" : "#e0a84c"}" transform="rotate(${a + 20})"/><ellipse cx="0" cy="-32" rx="4" ry="16" fill="#fff3cf" opacity="0.45" transform="rotate(${a + 20})"/>`).join("") +
      `<circle r="9" fill="#b8742e"/><circle r="4" fill="#fff0b4"/>` +
      `</g>`,
    `<path d="M60 360 C48 380 46 404 54 428" fill="none" stroke="#bfefff" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M42 372 C32 390 32 410 38 426" fill="none" stroke="#bfefff" stroke-width="3" stroke-linecap="round" opacity="0.4"/>`,
  );

  // curling exhaust pipe (right-bottom)
  s.add(
    `<path d="M332 462 C372 480 374 522 406 514 C432 508 420 468 434 446" fill="none" stroke="#6a3018" stroke-width="24" stroke-linecap="round"/>`,
    `<path d="M332 462 C372 480 374 522 406 514 C432 508 420 468 434 446" fill="none" stroke="${copper}" stroke-width="17" stroke-linecap="round"/>`,
    `<path d="M344 468 C376 484 378 514 404 510" fill="none" stroke="#ffe0b4" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    `<ellipse cx="436" cy="440" rx="15" ry="9" fill="#7a3418" transform="rotate(-24 436 440)"/><ellipse cx="436" cy="440" rx="11" ry="6" fill="#2a1410" transform="rotate(-24 436 440)"/>`,
    `<rect x="356" y="484" width="12" height="26" rx="5" fill="${brass}" transform="rotate(-32 362 497)"/>`,
  );

  // main glass sphere interior
  const cabClip = s.clipRaw('<circle cx="268" cy="392" r="96"/>');
  s.add(
    `<circle cx="268" cy="392" r="108" fill="${s.radAt([[0, "#a8ecf4", 0.75], [0.65, "#4fb8cc", 0.8], [1, "#1c6a86", 0.92]], 236, 356, 150)}"/>`,
    `<g clip-path="${cabClip}">` +
      // warm cabin background
      `<rect x="164" y="288" width="210" height="210" fill="${s.radAt([[0, "#ffe6a8"], [0.45, "#f2b05a"], [1, "#8a5a3a"]], 268, 388, 130)}"/>` +
      `<rect x="164" y="458" width="210" height="40" fill="#5a3a2a"/>` +
      `<path d="M164 458 L374 458" stroke="${brass}" stroke-width="8"/>` +
      // round porthole behind captain
      `<circle cx="216" cy="346" r="22" fill="#c88a3a"/><circle cx="216" cy="346" r="17" fill="#1c6a86"/>` +
      fish(216, 346, 22, "#ffb347", "#f08a3a", { rot: -6 }) +
      `<path d="M204 338 C208 332 218 330 224 334" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
      // hanging lamp
      strokePath("M276 300 L276 324", "#7a4420", 3) +
      s.halo(276, 342, 70, "#fff3c8", 0.7, 0.36) +
      `<path d="M262 330 C264 318 288 318 290 330 Z" fill="${brass}"/><circle cx="276" cy="334" r="9" fill="#fffbe8" filter="${s.glow(5, 2)}"/>` +
      // pressure gauge
      `<circle cx="322" cy="352" r="17" fill="${brass}"/>` +
      clockDial(s, 322, 352, 13, "#fff6e0", "#c48436", "#7a3a22", 120, 40, { ticks: 8, major: 4, rimW: 2.2 }) +
      // small shelf with jar
      `<rect x="302" y="444" width="52" height="6" rx="3" fill="#7a4420"/><rect x="316" y="420" width="20" height="24" rx="6" fill="#bfefff" opacity="0.7"/><rect x="314" y="416" width="24" height="6" rx="3" fill="${brass}"/><path d="M334 436 C338 428 338 422 332 418" fill="none" stroke="#3f9a5a" stroke-width="4" stroke-linecap="round"/>` +
      // captain bear
      `<path d="M234 462 C232 436 244 426 256 426 C268 426 280 436 278 462 Z" fill="#e8964a"/>` +
      `<path d="M242 454 C244 440 252 436 256 436 C260 436 268 440 270 454 Z" fill="#ffe6c4"/>` +
      `<circle cx="238" cy="392" r="7" fill="#c87438"/><circle cx="254" cy="384" r="7" fill="#c87438"/>` +
      `<path d="M228 404 C228 384 242 376 254 378 C266 380 274 390 272 406 C266 398 256 394 246 396 C238 398 232 400 228 404 Z" fill="#2e7a80"/>` +
      `<circle cx="243" cy="404" r="21" fill="${s.radAt([[0, "#f6b06a"], [0.7, "#dc8e4c"], [1, "#b86a36"]], 236, 396, 30)}"/>` +
      `<ellipse cx="246" cy="414" rx="11" ry="8.5" fill="#ffe8c8"/><ellipse cx="247" cy="409" rx="4" ry="3" fill="#4a2a20"/>` +
      `<path d="M247 412 Q244 417 240 414 M247 412 Q250 417 254 414" fill="none" stroke="#6a3a26" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="236" cy="400" r="3" fill="#2a1a1a"/><circle cx="250" cy="398" r="3" fill="#2a1a1a"/>` +
      `<circle cx="237" cy="399" r="1.1" fill="#fff"/><circle cx="251" cy="397" r="1.1" fill="#fff"/>` +
      `<path d="M226 390 C236 382 254 380 264 386" fill="none" stroke="#7a4420" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="237" cy="386" r="8" fill="${brass}"/><circle cx="237" cy="386" r="5.4" fill="#8fe0f0"/><circle cx="252" cy="384" r="8" fill="${brass}"/><circle cx="252" cy="384" r="5.4" fill="#8fe0f0"/>` +
      `<circle cx="231" cy="414" r="4.4" fill="#ff9a8a" opacity="0.5"/>` +
      // arm to wheel
      `<path d="M270 440 C286 436 298 430 306 424" fill="none" stroke="#c87438" stroke-width="13" stroke-linecap="round"/><circle cx="308" cy="424" r="9" fill="#dc8e4c"/>` +
      // ship wheel
      `<g transform="translate(324 428)">` +
        `<circle r="27" fill="none" stroke="#6a3a18" stroke-width="10"/><circle r="27" fill="none" stroke="${brass}" stroke-width="6"/>` +
        [0, 45, 90, 135].map((a) => `<line x1="${f(-Math.cos((a * Math.PI) / 180) * 33)}" y1="${f(-Math.sin((a * Math.PI) / 180) * 33)}" x2="${f(Math.cos((a * Math.PI) / 180) * 33)}" y2="${f(Math.sin((a * Math.PI) / 180) * 33)}" stroke="${brass}" stroke-width="5" stroke-linecap="round"/>`).join("") +
        [0, 90, 180, 270].map((a) => `<circle cx="${f(Math.cos((a * Math.PI) / 180) * 34)}" cy="${f(Math.sin((a * Math.PI) / 180) * 34)}" r="4.6" fill="#ffe6a0"/>`).join("") +
        `<circle r="8" fill="${brass}"/><circle r="3.4" fill="#7a4420"/>` +
      `</g>` +
      `</g>`,
    // glass shading overlay
    `<circle cx="268" cy="392" r="108" fill="${s.radAt([[0, "#ffffff", 0.28], [0.55, "#bfefff", 0.04], [0.86, "#1c6a86", 0.14], [1, "#0a304a", 0.5]], 220, 340, 140)}"/>`,
    // glass highlights
    `<path d="M188 356 C196 322 222 300 254 292" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M182 380 C182 370 184 362 188 352" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M330 480 C346 468 356 450 360 428" fill="none" stroke="#d8fbff" stroke-width="6" stroke-linecap="round" opacity="0.45"/>`,
    `<circle cx="344" cy="342" r="7" fill="#fff" opacity="0.7"/><circle cx="356" cy="360" r="3.6" fill="#fff" opacity="0.6"/>`,
  );

  // brass rim frame + rivets
  s.add(
    `<circle cx="268" cy="392" r="110" fill="none" stroke="#5a3218" stroke-width="20"/>`,
    `<circle cx="268" cy="392" r="110" fill="none" stroke="${brass}" stroke-width="14"/>`,
    `<circle cx="268" cy="392" r="117" fill="none" stroke="#fff3cf" stroke-width="3" opacity="0.5"/>`,
    `<path d="M178 314 A120 120 0 0 1 320 278" fill="none" stroke="#fff6dc" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`,
    ...Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      return rivet(268 + Math.cos(a) * 110, 392 + Math.sin(a) * 110, 4.4, "#7a4420");
    }),
  );

  // top hatch
  s.add(
    `<path d="M242 286 C244 260 292 260 294 286 Z" fill="${brass}"/>`,
    `<rect x="232" y="282" width="72" height="12" rx="6" fill="${brassD}"/>`,
    `<path d="M252 276 C256 266 280 266 284 276" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    `<rect x="260" y="248" width="16" height="16" rx="7" fill="#f6d27a"/>`,
  );
  // periscope
  s.add(
    `<path d="M306 300 L328 256 Q336 240 356 238 L392 234" fill="none" stroke="#6a3a18" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M306 300 L328 256 Q336 240 356 238 L392 234" fill="none" stroke="${brass}" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M310 292 L330 254 Q337 244 356 242" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    `<rect x="306" y="292" width="26" height="10" rx="5" fill="#c48436" transform="rotate(28 306 292)"/>`,
    `<ellipse cx="396" cy="234" rx="9" ry="15" fill="${brass}"/><ellipse cx="398" cy="234" rx="5.4" ry="10" fill="#8fe8f0"/>`,
    `<path d="M396 226 C398 230 399 234 398 240" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>`,
  );

  // belly band, skids & front lamp
  s.add(
    `<path d="M186 468 C214 510 322 510 350 468" fill="none" stroke="#5a3218" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M186 468 C214 510 322 510 350 468" fill="none" stroke="${brass}" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M200 492 L190 544 M336 492 L346 544" stroke="#8a5622" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M170 556 C220 544 316 544 366 556 C380 560 386 558 392 548" fill="none" stroke="#5a3218" stroke-width="16" stroke-linecap="round"/>`,
    `<path d="M170 556 C220 544 316 544 366 556 C380 560 386 558 392 548" fill="none" stroke="${brass}" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M186 552 C232 542 310 542 360 550" fill="none" stroke="#fff3cf" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
    // front headlamp
    `<rect x="358" y="380" width="24" height="30" rx="8" fill="${brass}"/>`,
    `<ellipse cx="384" cy="395" rx="8" ry="15" fill="#f6d27a"/>`,
    glowOrb(s, 388, 395, 10, "#ffe08a", "#fffbe8", 0.65),
  );

  // ---- BUBBLES ----
  s.add(
    bubble(s, 484, 186, 62, "#bfe8ff"),
    fish(484, 186, 62, "#ffb347", "#f08a3a", { belly: "#fff0c4", flip: -1, rot: -8 }),
    bubble(s, 484, 186, 62, "#dff4ff"),
    bubble(s, 98, 236, 40, "#d8f0ff"),
    sparkle(98, 236, 14, "#fff8e8", 0.7, 12),
    bubble(s, 150, 586, 32, "#c8f4ff"),
    bubble(s, 446, 548, 42, "#c8f4ff"),
    bubble(s, 536, 470, 28, "#ffd8f0"),
    bubble(s, 530, 326, 20, "#d8f0ff"),
    bubble(s, 72, 432, 24, "#d8f0ff"),
    bubble(s, 92, 326, 11, "#ffffff"),
    bubble(s, 452, 402, 15, "#ffffff"),
    bubble(s, 468, 356, 9, "#ffffff"),
    bubble(s, 486, 322, 6, "#ffffff"),
    bubble(s, 122, 520, 15, "#d8f0ff"),
    bubble(s, 566, 228, 12, "#d8f0ff"),
    bubble(s, 398, 636, 13, "#ffffff"),
  );

  // ---- FISH ----
  s.add(
    fish(408, 314, 68, "#ff7a8a", "#e8506a", { belly: "#ffd0d0", stripe: "#ffd0d0", rot: -7 }),
    fish(126, 482, 60, "#3fb8b0", "#1c7a88", { belly: "#c8f4e8", flip: -1, rot: 9 }),
    fish(512, 604, 58, "#b09ae8", "#7a68c8", { belly: "#f0e6ff", flip: -1, rot: -10 }),
    fish(190, 206, 44, "#ffd166", "#e8a03a", { belly: "#fff3c8", rot: 6 }),
    fish(386, 628, 40, "#ff9fb8", "#e87a98", { belly: "#ffe0e8", flip: -1, rot: 10 }),
    fish(392, 186, 32, "#8fe0e0", "#3fa8b8", { flip: -1, rot: -4, opacity: 0.85 }),
  );
  // tiny bubble trails behind fish
  s.add(
    `<circle cx="458" cy="292" r="4" fill="#d8f8ff" opacity="0.7"/><circle cx="470" cy="276" r="2.6" fill="#d8f8ff" opacity="0.6"/>`,
    `<circle cx="160" cy="462" r="4" fill="#d8f8ff" opacity="0.7"/><circle cx="174" cy="446" r="2.6" fill="#d8f8ff" opacity="0.6"/>`,
    `<circle cx="472" cy="592" r="3.6" fill="#d8f8ff" opacity="0.65"/>`,
  );
  s.add(scatter(2331, 26, [20, 40, 580, 700], ["#bfefff", "#8fe8f0", "#ffffff"], 1.2, 3.4, 0.25, 0.6));
  s.add(sparkle(206, 168, 6, "#fff6dc", 0.8, 12), sparkle(552, 272, 5, "#fff6dc", 0.75), sparkle(64, 184, 5, "#bff4ff", 0.7));
  s.vignette(0.44, "#03102a");
}

/* ================================================================== */
/* 234 — The Clockwork Caterpillar                                     */
/* ================================================================== */

export function card234(s: Scene): void {
  const sky = s.lin([
    [0, "#5aa8d8"],
    [0.26, "#8fd0e4"],
    [0.52, "#c8ecd4"],
    [0.76, "#f6f2c0"],
    [1, "#ffe6a8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun upper right
  s.add(s.halo(476, 108, 210, "#fff4c8", 0.78, 0.32));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.1;
    s.add(`<path d="M${f(476 + Math.cos(a) * 58)} ${f(108 + Math.sin(a) * 58)} L${f(476 + Math.cos(a - 0.04) * 160)} ${f(108 + Math.sin(a - 0.04) * 160)} L${f(476 + Math.cos(a + 0.04) * 160)} ${f(108 + Math.sin(a + 0.04) * 160)} Z" fill="#fff6d4" opacity="0.22"/>`);
  }
  s.add(`<circle cx="476" cy="108" r="44" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 476, 108, 50)}" filter="${s.glow(9, 2)}"/>`);
  s.add(
    cloud(150, 132, 190, "#ffffff", 0.9),
    cloud(330, 76, 140, "#f6fdff", 0.82),
    cloud(58, 236, 150, "#f6fdf6", 0.78),
    cloud(560, 250, 140, "#f6fdf6", 0.78),
  );
  s.add(gull(250, 168, 0.5, "#5a7a8a", 0.5, 3), gull(286, 154, 0.36, "#5a7a8a", 0.45, 3));

  // distant hills
  s.add(ridge([[0, 590], [110, 552], [230, 574], [350, 546], [470, 572], [600, 552]], "#a4dc9a", 820, { opacity: 0.92 }));
  s.add(ridge([[0, 628], [130, 600], [260, 618], [400, 594], [530, 616], [600, 606]], "#78c684", 820));
  // round background trees
  s.add(
    roundTree(80, 634, 40, 42, "#6a4a32", "#4fa86a", "#9fe0a0", "#ffd166"),
    roundTree(496, 622, 44, 46, "#6a4a32", "#46a06a", "#9fe0a0", "#ff9fb8"),
    roundTree(556, 640, 34, 36, "#6a4a32", "#3f9666", "#8fd898"),
  );
  // hedge band
  s.add(
    foliageCluster(40, 650, 48, ["#4aa868", "#62bc78", "#34925e"], 2340, 9),
    foliageCluster(160, 662, 40, ["#4aa868", "#62bc78", "#34925e"], 2341, 8),
    foliageCluster(420, 656, 44, ["#4aa868", "#62bc78", "#34925e"], 2342, 9),
    foliageCluster(570, 664, 44, ["#4aa868", "#62bc78", "#34925e"], 2343, 8),
  );
  // meadow
  s.add(ridge([[0, 706], [120, 678], [250, 694], [390, 668], [520, 688], [600, 678]], s.linAt([[0, "#78c86c"], [0.45, "#4aa462"], [1, "#267250"]], 0, 670, 0, 800), 820));

  // background brass flowers & wildflowers
  const gearFlower = (x: number, y: number, r: number, petal: string, hole: string, stemH: number) =>
    `<path d="M${f(x)} ${f(y)} C${f(x - 5)} ${f(y + stemH * 0.5)} ${f(x + 6)} ${f(y + stemH * 0.72)} ${f(x)} ${f(y + stemH)}" fill="none" stroke="#3a8a5a" stroke-width="5" stroke-linecap="round"/>` +
    leaf(x - 2, y + stemH * 0.55, r * 0.9, -150, "#4aa468", "#a8e8b0") +
    leaf(x + 1, y + stemH * 0.72, r * 0.88, -30, "#3f965e", "#a8e8b0") +
    gear(x, y, r, 7, petal, hole, 8) +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.18)}" fill="#8a5222"/>`;
  s.add(
    gearFlower(70, 624, 26, "#f0c060", "#fff0c0", 70),
    gearFlower(532, 614, 25, "#f0c060", "#fff0c0", 74),
    gearFlower(152, 700, 21, "#e89a5a", "#ffe0b0", 54),
    gearFlower(470, 690, 22, "#f0c060", "#fff0c0", 60),
    wildflower(114, 708, 44, 12, "#ff9fb8", "#fff0c4", "#3a8a5a", 6, -4),
    wildflower(558, 716, 48, 13, "#c8b0ff", "#ffe08a", "#3a8a5a", 6, 4),
    wildflower(232, 700, 32, 10, "#fff3dc", "#ffd166", "#3a8a5a", 6, 3),
    wildflower(398, 706, 30, 9, "#ffd166", "#e8933a", "#3a8a5a", 7, -3),
  );

  // large framing leaves upper-left
  s.add(
    `<path d="M-10 60 C70 40 130 78 176 140" fill="none" stroke="#3f8a52" stroke-width="10" stroke-linecap="round"/>`,
    leaf(8, 44, 106, 24, "#3f9a64", "#a8e8b8"),
    leaf(38, 52, 96, 66, "#4faa6c", "#b8f0c4"),
    leaf(74, 50, 82, 96, "#2f8a5c", "#9fe0b0"),
    leaf(18, 40, 84, -22, "#58b474", "#c8f8d0"),
    leaf(116, 94, 66, 42, "#3f9a64", "#a8e8b8"),
  );
  // swaying branches on right top
  s.add(
    `<path d="M610 100 C560 92 522 112 494 142" fill="none" stroke="#3f8a52" stroke-width="8" stroke-linecap="round"/>`,
    leaf(580, 96, 74, 176, "#3f9a64", "#a8e8b8"),
    leaf(548, 100, 68, 142, "#4faa6c", "#b8f0c4"),
    leaf(524, 116, 62, 86, "#2f8a5c", "#9fe0b0"),
  );

  // ---- big branch the caterpillar rides ----
  const branchPts: Pt[] = [[-20, 720], [90, 672], [180, 636], [270, 608], [360, 584], [450, 572], [530, 570], [620, 580]];
  const branchD = smoothPath(branchPts, 0.5);
  s.add(
    `<path d="${branchD}" fill="none" stroke="#4a6a34" stroke-width="36" stroke-linecap="round"/>`,
    `<path d="${branchD}" fill="none" stroke="#7fa64c" stroke-width="26" stroke-linecap="round"/>`,
    `<path d="${branchD}" fill="none" stroke="#c8e488" stroke-width="6" stroke-linecap="round" opacity="0.6" transform="translate(0 -6)"/>`,
    // side twigs & leaves
    `<path d="M64 684 C40 704 22 720 8 744" fill="none" stroke="#5a7a3c" stroke-width="12" stroke-linecap="round"/>`,
    leaf(26, 724, 62, 138, "#4aa868", "#b8f0c4"),
    leaf(14, 742, 52, 96, "#3f965e", "#a8e8b0"),
    `<path d="M470 572 C500 594 524 616 552 636" fill="none" stroke="#5a7a3c" stroke-width="12" stroke-linecap="round"/>`,
    leaf(512, 606, 60, 52, "#4faa6c", "#b8f0c4"),
    leaf(540, 626, 58, 88, "#3f9a64", "#a8e8b8"),
    leaf(384, 588, 58, 66, "#3f965e", "#a8e8b0"),
    leaf(360, 588, 48, 118, "#4aa868", "#b8f0c4"),
  );

  // shadow beneath caterpillar on branch
  s.add(`<path d="M96 640 C190 600 330 560 470 552" fill="none" stroke="#2a4a28" stroke-width="16" stroke-linecap="round" opacity="0.3"/>`);

  // ---- CLOCKWORK CATERPILLAR ----
  const segs: Array<[number, number, number, number, string]> = [
    [124, 590, 23, 0, "#ffe6a0"],
    [166, 570, 29, 1, "#8fe0d4"],
    [210, 548, 34, 2, "#ffe6a0"],
    [256, 524, 38, 3, "#8fe0d4"],
    [302, 498, 40, 4, "#ffe6a0"],
    [348, 472, 42, 5, "#8fe0d4"],
  ];
  // gauge glow around caterpillar
  s.add(s.halo(280, 500, 210, "#fff0b8", 0.3, 0.45));

  // tail spring curl
  s.add(
    `<path d="M108 600 C84 616 78 642 96 656 C110 666 128 656 124 642 C121 632 108 634 108 642" fill="none" stroke="#8a5222" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M108 600 C84 616 78 642 96 656 C110 666 128 656 124 642" fill="none" stroke="#f0c060" stroke-width="5" stroke-linecap="round"/>`,
    `<circle cx="124" cy="642" r="6" fill="#ffe6a0"/>`,
  );

  let catSvg = "";
  // roller wheels & struts (behind segments)
  const wheelCenters: Pt[] = [[124, 636], [166, 618], [210, 600], [256, 584], [302, 566], [348, 550], [408, 540]];
  wheelCenters.forEach(([wx, wy], i) => {
    const seg = segs[Math.min(i, segs.length - 1)];
    const ax = seg[0];
    const ay = seg[1] + seg[2] * 0.85;
    catSvg += `<path d="M${ax} ${ay} L${wx} ${wy}" stroke="#8a5222" stroke-width="10" stroke-linecap="round"/>`;
    catSvg += gear(wx, wy, 16, 6, "#c8843a", "#6a3a1c", i * 12, 1);
    catSvg += `<circle cx="${wx}" cy="${wy}" r="6.4" fill="#ffe6a0"/><circle cx="${wx}" cy="${wy}" r="2.6" fill="#8a5222"/>`;
  });

  segs.forEach(([cx, cy, r, idx, gearCol], i) => {
    // soft drop shadow
    catSvg += `<circle cx="${cx + 5}" cy="${cy + 8}" r="${r}" fill="#3a4a2a" opacity="0.24"/>`;
    // body disc
    catSvg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${s.radAt([[0, "#fff4c4"], [0.4, "#f4c660"], [0.78, "#cc8a3c"], [1, "#8a5222"]], cx - r * 0.32, cy - r * 0.36, r * 1.55)}"/>`;
    // outer copper rim
    catSvg += `<circle cx="${cx}" cy="${cy}" r="${f(r - 2.4)}" fill="none" stroke="${idx % 2 ? "#9a5a2a" : "#2e8f8a"}" stroke-width="${f(r * 0.16)}"/>`;
    catSvg += `<circle cx="${cx}" cy="${cy}" r="${f(r - 2.4)}" fill="none" stroke="#fff3cf" stroke-width="${f(r * 0.05)}" opacity="0.4"/>`;
    // top highlight arc
    catSvg += `<path d="M${f(cx - r * 0.66)} ${f(cy - r * 0.42)} A${f(r * 0.76)} ${f(r * 0.76)} 0 0 1 ${f(cx + r * 0.1)} ${f(cy - r * 0.76)}" fill="none" stroke="#ffffff" stroke-width="${f(r * 0.09)}" stroke-linecap="round" opacity="0.5"/>`;
    // inner gear
    catSvg += gear(cx, cy, r * 0.58, 7, gearCol, "#7a4620", idx * 19 + 8, 1);
    catSvg += `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.1)}" fill="#fff3cf"/>`;
    // rivets around rim
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + 0.3;
      const rr = r * 0.8;
      catSvg += rivet(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, Math.max(1.8, r * 0.065), "#8a5222");
    }
    // enamel studs
    catSvg += `<circle cx="${f(cx - r * 0.24)}" cy="${f(cy + r * 0.72)}" r="${f(Math.max(2.4, r * 0.09))}" fill="${idx % 2 ? "#ff8a7a" : "#3fb0a8"}"/>`;
    void i;
  });

  // ---- head ----
  const hx = 414;
  const hy = 470;
  const hr = 48;
  // antennae
  catSvg += `<path d="M400 428 C386 410 402 392 390 372" fill="none" stroke="#8a5222" stroke-width="7" stroke-linecap="round"/>`;
  catSvg += `<path d="M400 428 C386 410 402 392 390 372" fill="none" stroke="#f0c060" stroke-width="3.6" stroke-linecap="round"/>`;
  catSvg += `<circle cx="388" cy="366" r="9" fill="#ff8a7a"/><circle cx="385.5" cy="363.5" r="3" fill="#fff3dc" opacity="0.8"/>`;
  catSvg += `<path d="M432 426 C446 406 432 390 446 372" fill="none" stroke="#8a5222" stroke-width="7" stroke-linecap="round"/>`;
  catSvg += `<path d="M432 426 C446 406 432 390 446 372" fill="none" stroke="#f0c060" stroke-width="3.6" stroke-linecap="round"/>`;
  catSvg += `<circle cx="448" cy="366" r="9" fill="#3fb8b0"/><circle cx="445.5" cy="363.5" r="3" fill="#fff3dc" opacity="0.8"/>`;
  // wind-up key behind head
  catSvg += `<g transform="translate(408 420) rotate(-14)"><rect x="-6" y="-30" width="12" height="32" rx="5" fill="#c8843a"/><circle cx="-16" cy="-36" r="13" fill="none" stroke="#f0c060" stroke-width="7"/><circle cx="12" cy="-38" r="13" fill="none" stroke="#f0c060" stroke-width="7"/><circle cx="0" cy="-30" r="6" fill="#ffe6a0"/></g>`;
  // head disc
  catSvg += `<circle cx="${hx + 4}" cy="${hy + 7}" r="${hr}" fill="#3a4a2a" opacity="0.24"/>`;
  catSvg += `<circle cx="${hx}" cy="${hy}" r="${hr}" fill="${s.radAt([[0, "#fff4c4"], [0.4, "#f4c660"], [0.78, "#cc8a3c"], [1, "#8a5222"]], hx - 16, hy - 18, 74)}"/>`;
  catSvg += `<circle cx="${hx}" cy="${hy}" r="${hr - 3}" fill="none" stroke="#2e8f8a" stroke-width="9"/>`;
  catSvg += `<circle cx="${hx}" cy="${hy}" r="${hr - 8}" fill="none" stroke="#ffe6a0" stroke-width="2.6" opacity="0.75"/>`;
  catSvg += `<path d="M${hx - 34} ${hy - 22} A41 41 0 0 1 ${hx + 6} ${hy - 41}" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`;
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.2;
    catSvg += rivet(hx + Math.cos(a) * 40, hy + Math.sin(a) * 40, 3, "#8a5222");
  }
  // face screen
  catSvg += `<circle cx="${hx - 2}" cy="${hy - 2}" r="31" fill="#0f3a44"/>`;
  catSvg += `<circle cx="${hx - 2}" cy="${hy - 2}" r="31" fill="${s.radAt([[0, "#1f5a64"], [1, "#0a2632"]], hx - 10, hy - 12, 46)}"/>`;
  // eyes (glowing amber)
  catSvg += `<circle cx="${hx - 14}" cy="${hy - 8}" r="9.5" fill="#ffd166" filter="${s.glow(3, 2)}"/><circle cx="${hx + 15}" cy="${hy - 8}" r="9.5" fill="#ffd166" filter="${s.glow(3, 2)}"/>`;
  catSvg += `<circle cx="${hx - 12}" cy="${hy - 7}" r="4.6" fill="#3a2214"/><circle cx="${hx + 17}" cy="${hy - 7}" r="4.6" fill="#3a2214"/>`;
  catSvg += `<circle cx="${hx - 14}" cy="${hy - 10}" r="2" fill="#fff"/><circle cx="${hx + 15}" cy="${hy - 10}" r="2" fill="#fff"/>`;
  // brows
  catSvg += `<path d="M${hx - 23} ${hy - 20} Q${hx - 14} ${hy - 25} ${hx - 5} ${hy - 20} M${hx + 6} ${hy - 20} Q${hx + 15} ${hy - 25} ${hx + 24} ${hy - 20}" fill="none" stroke="#ffe6a0" stroke-width="3" stroke-linecap="round"/>`;
  // cheeks
  catSvg += `<circle cx="${hx - 22}" cy="${hy + 8}" r="6" fill="#ff8a7a" opacity="0.55"/><circle cx="${hx + 23}" cy="${hy + 8}" r="6" fill="#ff8a7a" opacity="0.55"/>`;
  // open munching smile
  catSvg += `<ellipse cx="${hx + 1}" cy="${hy + 14}" rx="10" ry="8" fill="#3a1418"/>`;
  catSvg += `<path d="M${hx - 7} ${hy + 10} Q${hx + 1} ${hy + 13} ${hx + 9} ${hy + 10}" fill="none" stroke="#fff3dc" stroke-width="3.4" stroke-linecap="round"/>`;
  catSvg += `<path d="M${hx - 4} ${hy + 18} Q${hx + 1} ${hy + 22} ${hx + 6} ${hy + 18}" fill="none" stroke="#ff8a8a" stroke-width="4" stroke-linecap="round"/>`;
  s.add(catSvg);

  // gear-shaped leaves being munched
  const gearLeaf = (x: number, y: number, r: number, rot: number, col: string, light: string, dark: string) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    `<path d="M${r * 0.7} ${r * 0.5} C${r * 1.3} ${r * 0.6} ${r * 1.7} ${r * 0.9} ${r * 2} ${r * 1.2}" fill="none" stroke="#4a8a4a" stroke-width="6" stroke-linecap="round"/>` +
    gear(0, 0, r, 8, dark, dark, 0, 1) +
    gear(0, 0, r - 3, 8, col, light, 0, 1) +
    `<circle r="${f(r * 0.46)}" fill="none" stroke="${light}" stroke-width="${f(r * 0.08)}" opacity="0.7"/>` +
    `<path d="M${f(-r * 0.5)} ${f(-r * 0.2)} A${f(r * 0.54)} ${f(r * 0.54)} 0 0 1 ${f(r * 0.16)} ${f(-r * 0.52)}" fill="none" stroke="#fff" stroke-width="${f(r * 0.08)}" stroke-linecap="round" opacity="0.4"/>` +
    `</g>`;
  s.add(
    gearLeaf(486, 498, 31, 12, "#5fb86a", "#d8f4a8", "#2f7a46"),
    // bite mark crumbs
    `<circle cx="458" cy="492" r="4" fill="#6fc070"/><circle cx="466" cy="508" r="3.4" fill="#8fd880"/><circle cx="452" cy="508" r="2.6" fill="#5fb86a"/>`,
    gearLeaf(108, 696, 24, -18, "#5fb86a", "#d8f4a8", "#2f7a46"),
    gearLeaf(566, 626, 22, 22, "#6fc070", "#e0f8b0", "#2f7a46"),
  );

  // brass butterflies & bee
  for (const [bx, by, sc, c1, rot] of [[226, 356, 0.85, "#ffd166", -16], [520, 404, 0.72, "#ff9fb8", 10]] as const) {
    s.add(
      `<g transform="translate(${bx} ${by}) rotate(${rot}) scale(${sc})">` +
        `<path d="M0 0 C-18 -24 -34 -18 -28 2 C-22 14 -8 10 0 0 Z" fill="${c1}"/>` +
        `<path d="M0 0 C18 -24 34 -18 28 2 C22 14 8 10 0 0 Z" fill="${c1}"/>` +
        `<circle cx="-17" cy="-8" r="5" fill="#fff3dc" opacity="0.7"/><circle cx="17" cy="-8" r="5" fill="#fff3dc" opacity="0.7"/>` +
        `<path d="M0 0 C-13 6 -22 20 -11 22 C-4 22 -1 11 0 0 Z" fill="#ffe6a0"/>` +
        `<path d="M0 0 C13 6 22 20 11 22 C4 22 1 11 0 0 Z" fill="#ffe6a0"/>` +
        `<ellipse cx="0" cy="2" rx="2.6" ry="10" fill="#5a3220"/><path d="M-2 -8 Q-8 -16 -11 -14 M2 -8 Q8 -16 11 -14" fill="none" stroke="#5a3220" stroke-width="1.8" stroke-linecap="round"/>` +
        `</g>`,
    );
  }
  // little bee near gears
  s.add(
    `<g transform="translate(340 690) rotate(-14)">` +
      `<ellipse cx="-12" cy="-8" rx="12" ry="7" fill="#d8f4ff" opacity="0.7" transform="rotate(-24 -12 -8)"/><ellipse cx="12" cy="-8" rx="12" ry="7" fill="#d8f4ff" opacity="0.7" transform="rotate(24 12 -8)"/>` +
      `<ellipse cx="0" cy="0" rx="15" ry="10" fill="#ffd166"/><path d="M-6 -9 L-6 9 M2 -10 L2 10" stroke="#4a3218" stroke-width="3.4"/><circle cx="12" cy="-2" r="2.2" fill="#2a1a1a"/>` +
      `<path d="M-15 0 L-22 2" stroke="#4a3218" stroke-width="2.4" stroke-linecap="round"/>` +
      `</g>`,
  );

  // foreground grass & flowers
  s.add(
    grassTuft(34, 800, 48, "#1f6a4e"), grassTuft(92, 806, 38, "#2c8060"), grassTuft(566, 804, 46, "#1f6a4e"),
    grassTuft(508, 808, 36, "#2c8060"), grassTuft(304, 810, 30, "#1f6a4e"),
    wildflower(382, 802, 54, 14, "#ff9fb8", "#fff0c4", "#2c8060", 6, 4),
    wildflower(44, 788, 56, 15, "#ffd166", "#e8933a", "#2c8060", 7, -5),
    wildflower(548, 788, 50, 14, "#c8b0ff", "#ffe08a", "#2c8060", 6, 5),
  );
  s.add(dust(2344, 22, [40, 620], [540, 240], 130, ["#fff3c8", "#ffe08a", "#c8f4d8"], { rMax: 2.6, sparkle: 0.35, oMin: 0.35, oMax: 0.9 }));
  s.add(sparkle(476, 446, 7, "#fff6dc", 0.9, 12), sparkle(170, 300, 6, "#ffe9b8", 0.85), sparkle(548, 330, 5, "#fff6dc", 0.8));
  s.vignette(0.28, "#143a2a");
}

/* ================================================================== */
/* 235 — The Flying Laundry                                            */
/* ================================================================== */

export function card235(s: Scene): void {
  const sky = s.lin([
    [0, "#3a8fd4"],
    [0.3, "#66bce8"],
    [0.58, "#a4dcf2"],
    [0.8, "#dff4ec"],
    [1, "#fff0cc"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // morning sun & clouds
  s.add(s.halo(510, 106, 190, "#fff4c8", 0.7, 0.32));
  s.add(`<circle cx="510" cy="106" r="38" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 510, 106, 44)}" filter="${s.glow(9, 2)}"/>`);
  s.add(
    cloud(128, 92, 180, "#ffffff", 0.9),
    cloud(380, 128, 150, "#f6fdff", 0.8),
    cloud(566, 210, 150, "#f4fbff", 0.8),
    cloud(72, 430, 150, "#f6fdff", 0.72),
    cloud(430, 520, 160, "#fffaf0", 0.62),
  );
  s.add(gull(286, 92, 0.5, "#5a7a8a", 0.5, 3), gull(322, 78, 0.36, "#5a7a8a", 0.45, 3), gull(548, 330, 0.42, "#5a7a8a", 0.42, 3));
  // wind swoosh lines
  s.add(
    `<path d="M28 210 C72 180 110 212 148 186" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M46 240 C76 222 100 236 124 222" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M320 250 C372 226 420 254 472 230 C512 212 548 226 576 210" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.68"/>`,
    `<path d="M348 282 C396 264 440 286 486 266" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M300 470 C346 452 390 472 430 454" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M378 540 C420 524 462 540 500 522" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.5"/>`,
  );
  // far hills & distant town
  s.add(ridge([[0, 638], [110, 610], [230, 628], [360, 602], [480, 626], [600, 610]], "#9bd4c4", 820, { opacity: 0.8 }));
  s.add(cityRow(2351, 706, "#cf907e", "#ffe6a8", 10, 44, 104, 0.45, 0.9, ["#bc6a56", "#c6765e", "#a85c4e"]));
  s.add(cityRow(2352, 756, "#b85e4a", "#ffe2a0", 8, 70, 150, 0.55, 1, ["#a84c40", "#c06a50", "#96443c"]));
  // distant smoke puffs
  s.add(cloud(112, 620, 54, "#fff6ec", 0.5), cloud(130, 592, 44, "#fff6ec", 0.4), cloud(438, 588, 46, "#fff6ec", 0.45));

  // foreground rooftops
  const roofL = s.linAt([[0, "#e0845c"], [0.5, "#c25e44"], [1, "#8a3a34"]], 0, 640, 280, 800);
  s.add(
    `<path d="M-10 820 L-10 704 C58 676 118 656 152 652 C212 686 262 736 302 820 Z" fill="${roofL}"/>`,
    `<path d="M-10 704 C58 676 118 656 152 652 L170 668 C118 678 62 698 10 724 Z" fill="#f0a47a" opacity="0.55"/>`,
    ...[0, 1, 2, 3].map((r) => `<path d="M-10 ${744 + r * 22} C70 ${706 + r * 22} 170 ${722 + r * 22} 274 ${790 + r * 22}" fill="none" stroke="#8a3a30" stroke-width="4" opacity="0.35"/>`),
    // dormer window on left roof
    `<path d="M74 706 L74 664 L112 640 L150 664 L150 706 Z" fill="#f2d4a8"/>`,
    `<path d="M66 668 L112 634 L158 668 Z" fill="#8a4a3c"/>`,
    `<rect x="86" y="668" width="52" height="34" rx="5" fill="${s.linAt([[0, "#fff3c0"], [1, "#ffc86a"]], 86, 668, 138, 702)}"/>`,
    `<path d="M112 668 L112 702 M86 685 L138 685" stroke="#d8a45c" stroke-width="4"/>`,
    `<rect x="80" y="702" width="64" height="8" rx="3" fill="#a85a44"/>`,
    // flower box
    `<rect x="82" y="708" width="60" height="14" rx="5" fill="#7a4a32"/>`,
    flowerHead(94, 706, 9, "#ffd166", "#e8933a", 6), flowerHead(112, 702, 10, "#ff9fb8", "#fff0c4", 6), flowerHead(130, 706, 9, "#ffd166", "#e8933a", 6),
  );
  // right foreground roof & chimney (anchor for clothesline)
  const roofR = s.linAt([[0, "#e08a5c"], [0.5, "#c4664a"], [1, "#7a3430"]], 360, 680, 600, 800);
  s.add(
    `<path d="M306 820 C356 756 428 712 512 678 C548 664 582 660 610 660 L610 820 Z" fill="${roofR}"/>`,
    `<path d="M512 678 C548 664 582 660 610 660 L610 676 C576 678 544 684 514 696 Z" fill="#f4b088" opacity="0.5"/>`,
    ...[0, 1, 2, 3].map((r) => `<path d="M330 ${750 + r * 22} C400 ${708 + r * 22} 502 ${680 + r * 22} 610 ${672 + r * 22}" fill="none" stroke="#8a3a30" stroke-width="4" opacity="0.35"/>`),
    // chimney
    `<rect x="534" y="596" width="44" height="92" rx="6" fill="${s.linAt([[0, "#d88a62"], [0.6, "#b05e46"], [1, "#8a4238"]], 534, 596, 578, 688)}"/>`,
    `<rect x="526" y="588" width="60" height="16" rx="6" fill="#8a4238"/>`,
    `<rect x="530" y="582" width="52" height="10" rx="4" fill="#e09a70"/>`,
    ...[0, 1, 2, 3].map((r) => `<path d="M542 ${612 + r * 18} L570 ${612 + r * 18}" stroke="#8a4238" stroke-width="3" opacity="0.5"/>`),
    // weather vane pole (clothesline tie)
    `<path d="M556 582 L556 530" stroke="#7a4a2a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M532 546 L580 546 L570 538 L592 546 L570 554 L580 546" fill="#f0c060"/>`,
    `<circle cx="556" cy="530" r="8" fill="#f0c060"/><circle cx="553.6" cy="527.6" r="2.6" fill="#fff3cf"/>`,
  );
  // cat on left roof ridge
  s.add(
    `<g transform="translate(158 650) scale(0.9)">` +
      `<path d="M22 18 C46 26 52 2 38 -8 C40 4 34 12 20 10 Z" fill="#d8783a"/>` +
      `<path d="M-14 18 C-22 0 -16 -26 0 -32 C16 -38 26 -26 24 -8 C24 2 22 10 20 18 Z" fill="#e8904a"/>` +
      `<ellipse cx="4" cy="-8" rx="11" ry="15" fill="#ffe6c4"/>` +
      `<circle cx="4" cy="-44" r="18" fill="#e8904a"/>` +
      `<path d="M-11 -54 L-14 -72 L-1 -62 Z" fill="#e8904a"/><path d="M19 -54 L24 -72 L9 -62 Z" fill="#e8904a"/>` +
      `<path d="M-8 -58 L-10 -67 L-2 -62 Z" fill="#ffb0a0"/><path d="M16 -58 L19 -67 L9 -62 Z" fill="#ffb0a0"/>` +
      `<circle cx="-3" cy="-46" r="3.2" fill="#2a1a1a"/><circle cx="11" cy="-46" r="3.2" fill="#2a1a1a"/>` +
      `<circle cx="-2" cy="-47" r="1" fill="#fff"/><circle cx="12" cy="-47" r="1" fill="#fff"/>` +
      `<path d="M3 -40 L6 -38 L9 -40" fill="none" stroke="#8a4a2a" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="M-12 -14 L-8 -22 M14 -16 L10 -24" stroke="#c8642a" stroke-width="4" stroke-linecap="round"/>` +
      `<ellipse cx="-8" cy="18" rx="10" ry="6" fill="#d8783a"/><ellipse cx="12" cy="18" rx="10" ry="6" fill="#d8783a"/>` +
      `</g>`,
  );

  // ---- FLYING MACHINE ----
  s.add(s.halo(170, 232, 170, "#fff3c8", 0.32, 0.42));
  // wing-flap arcs
  s.add(
    `<path d="M46 116 C80 86 132 74 178 80" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-dasharray="46 22" opacity="0.7"/>`,
    `<path d="M208 96 C254 78 302 86 334 112" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-dasharray="42 22" opacity="0.7"/>`,
    `<path d="M70 148 C100 126 132 118 160 118" fill="none" stroke="#fff6dc" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>`,
  );
  const canvas = s.linAt([[0, "#fff8e8"], [0.65, "#ffe6b8"], [1, "#f2c07a"]], 40, 100, 330, 230);
  const tealBody = s.linAt([[0, "#62c4bc"], [0.35, "#2e8f96"], [0.75, "#1c6272"], [1, "#0f3c50"]], 96, 200, 250, 280);
  const brassM = s.linAt([[0, "#fff0b4"], [0.35, "#efbe5e"], [0.72, "#c48436"], [1, "#84501e"]], 100, 180, 280, 300);
  s.add(
    `<g transform="translate(168 236)">` +
      // left wing
      `<path d="M-34 -22 C-78 -66 -126 -104 -154 -112 C-146 -86 -122 -52 -84 -14 C-64 -24 -48 -26 -34 -22 Z" fill="${canvas}" stroke="#b8783a" stroke-width="4"/>`,
      `<path d="M-46 -26 C-84 -62 -116 -88 -140 -100" fill="none" stroke="#e0705a" stroke-width="7" opacity="0.75"/>`,
      `<path d="M-58 -22 C-88 -48 -108 -64 -126 -76" fill="none" stroke="#3fa8a8" stroke-width="6" opacity="0.7"/>`,
      `<path d="M-44 -22 L-122 -84 M-62 -18 L-104 -52 M-76 -14 L-96 -34" stroke="#9a5a2a" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>`,
      // right wing
      `<path d="M16 -26 C60 -82 110 -120 152 -128 C142 -98 112 -60 74 -20 C52 -28 34 -30 16 -26 Z" fill="${canvas}" stroke="#b8783a" stroke-width="4"/>`,
      `<path d="M30 -30 C68 -76 104 -104 134 -118" fill="none" stroke="#3fa8a8" stroke-width="7" opacity="0.7"/>`,
      `<path d="M44 -24 C76 -58 98 -78 120 -92" fill="none" stroke="#e0705a" stroke-width="6" opacity="0.7"/>`,
      `<path d="M30 -28 L108 -100 M48 -22 L90 -64 M64 -18 L82 -40" stroke="#9a5a2a" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>`,
      // struts
      `<path d="M-24 -14 L-70 -40 M-22 -10 L-54 -22 M22 -18 L72 -44 M20 -12 L52 -20" stroke="#b8783a" stroke-width="5" stroke-linecap="round"/>`,
      // rear propeller
      `<circle cx="82" cy="8" r="38" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="18 14" opacity="0.55"/>`,
      `<ellipse cx="82" cy="-14" rx="9" ry="26" fill="#f0c060" opacity="0.9"/><ellipse cx="100" cy="20" rx="9" ry="24" fill="#e0a84c" opacity="0.85" transform="rotate(120 82 8)"/><ellipse cx="64" cy="20" rx="9" ry="24" fill="#ffe6a0" opacity="0.85" transform="rotate(-120 82 8)"/>`,
      `<circle cx="82" cy="8" r="10" fill="${brassM}"/><circle cx="82" cy="8" r="4" fill="#7a4420"/>`,
      // tail skid & tow hook
      `<path d="M52 38 C68 46 82 44 92 34" fill="none" stroke="${brassM}" stroke-width="7" stroke-linecap="round"/>`,
      // fuselage
      `<path d="M-72 6 C-74 -24 -48 -42 -8 -42 C34 -42 66 -24 72 6 C66 34 34 46 -8 46 C-44 46 -70 32 -72 6 Z" fill="${tealBody}"/>`,
      `<path d="M-70 14 C-40 38 28 42 68 14 C62 34 32 46 -8 46 C-42 46 -64 34 -70 14 Z" fill="${brassM}"/>`,
      `<path d="M-52 22 C-28 34 22 34 50 22" fill="none" stroke="#fff3cf" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`,
      `<path d="M-54 -18 C-38 -32 -10 -36 14 -34" fill="none" stroke="#b8f4ec" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
      rivet(-44, 22, 2.6, "#8a5622"), rivet(-16, 30, 2.6, "#8a5622"), rivet(14, 32, 2.6, "#8a5622"), rivet(42, 24, 2.6, "#8a5622"),
      // nose cone & headlamp
      `<path d="M-64 -16 C-82 -8 -84 12 -66 24 C-74 12 -74 -2 -64 -16 Z" fill="${brassM}"/>`,
      glowOrb(s, -78, 4, 9, "#ffe08a", "#fffbe8", 0.6),
      `<path d="M-88 0 L-128 -12 M-90 8 L-134 8 M-88 16 L-126 28" stroke="#fff0b8" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`,
      // cockpit rim & pilot
      `<ellipse cx="-8" cy="-36" rx="28" ry="11" fill="#0f3c50"/>`,
      `<ellipse cx="-8" cy="-36" rx="28" ry="11" fill="none" stroke="${brassM}" stroke-width="5"/>`,
      `<circle cx="-12" cy="-46" r="13" fill="#c87438"/><circle cx="-22" cy="-54" r="5" fill="#c87438"/><circle cx="-2" cy="-54" r="5" fill="#c87438"/>`,
      `<path d="M-25 -48 C-25 -62 -14 -68 -6 -66 C2 -64 8 -58 6 -48 C0 -54 -8 -56 -14 -54 C-18 -52 -22 -50 -25 -48 Z" fill="#2e7a80"/>`,
      `<ellipse cx="-12" cy="-42" rx="17" ry="15" fill="${s.radAt([[0, "#f6b06a"], [0.7, "#dc8e4c"], [1, "#b86a36"]], -16, -48, 26)}"/>`,
      `<ellipse cx="-10" cy="-40" rx="9" ry="7" fill="#ffe8c8"/><ellipse cx="-9" cy="-44" rx="3.4" ry="2.6" fill="#4a2a20"/>`,
      `<circle cx="-19" cy="-48" r="2.6" fill="#2a1a1a"/><circle cx="-4" cy="-48" r="2.6" fill="#2a1a1a"/><circle cx="-18.2" cy="-48.8" r="1" fill="#fff"/><circle cx="-3.2" cy="-48.8" r="1" fill="#fff"/>`,
      `<circle cx="-20" cy="-38" r="4.4" fill="#ff9a8a" opacity="0.5"/><circle cx="-1" cy="-38" r="4.4" fill="#ff9a8a" opacity="0.5"/>`,
      `<circle cx="-20" cy="-56" r="7.4" fill="${brassM}"/><circle cx="-20" cy="-56" r="4.8" fill="#8fe0f0"/><circle cx="-4" cy="-56" r="7.4" fill="${brassM}"/><circle cx="-4" cy="-56" r="4.8" fill="#8fe0f0"/>`,
      // scarf streaming right
      `<path d="M2 -42 C24 -50 40 -36 62 -40 C72 -42 78 -36 84 -30 C72 -30 64 -26 54 -26 C36 -26 22 -36 4 -30 Z" fill="#e85a4a"/>`,
      `<path d="M10 -38 C26 -40 38 -32 56 -34" fill="none" stroke="#ffb49a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`,
      // landing skid
      `<path d="M-34 54 C-10 66 26 66 48 54 C58 48 64 48 70 42" fill="none" stroke="${brassM}" stroke-width="8" stroke-linecap="round"/>`,
      `<path d="M-18 46 L-12 58 M24 46 L18 58" stroke="#a8642e" stroke-width="6" stroke-linecap="round"/>`,
      `</g>`,
  );

  // ---- CLOTHESLINE & LAUNDRY ----
  const lineD = "M232 272 C320 292 470 400 566 610";
  s.add(
    strokePath(lineD, "#6a4632", 4.6, 'opacity="0.5"'),
    strokePath(lineD, "#fff3d8", 3.2),
  );
  // helper for peg
  const peg = (x: number, y: number, rot = 0) =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><rect x="-3.6" y="-9" width="7.2" height="18" rx="3" fill="#e8b06a"/><rect x="-3.6" y="-9" width="2.6" height="18" rx="1.3" fill="#fff0c8" opacity="0.6"/><circle cx="0" cy="1" r="1.6" fill="#8a5622"/></g>`;

  // item 1: small coral socks near machine
  s.add(
    `<g transform="translate(270 288) rotate(14)">` +
      `<path d="M-18 0 L-18 34 C-18 48 -34 50 -36 38 C-38 30 -28 28 -28 22 L-28 0 Z" fill="#ff8a7a"/>` +
      `<path d="M4 0 L4 38 C4 52 -12 54 -14 42 C-16 34 -6 32 -6 26 L-6 0 Z" fill="#ff9fb8"/>` +
      `<path d="M-30 34 C-24 30 -18 34 -18 42 M-8 40 C-2 36 4 40 4 48" fill="none" stroke="#fff3dc" stroke-width="4" stroke-linecap="round"/>` +
      `<rect x="-21" y="-5" width="42" height="8" rx="4" fill="#fff3dc" opacity="0.8"/>` +
      `</g>`,
    peg(259, 282, 22), peg(281, 292, 22),
  );
  // item 2: striped shirt
  s.add(
    `<g transform="translate(312 308) rotate(10)">` +
      `<path d="M-20 -4 L-58 8 L-50 30 L-26 22 L-26 78 C-8 84 12 84 28 78 L28 20 L52 26 L58 4 L22 -6 C14 4 -12 4 -20 -4 Z" fill="#fff3e0"/>`,
      `<path d="M-52 10 L-46 28 L-44 22 L-48 6 Z M-42 8 L-38 26 M-34 6 L-32 24 M-26 14 L-26 70 C-22 72 -18 72 -14 72 L-14 14 Z" fill="#a890e8" opacity="0.65"/>`,
      `<path d="M-26 26 C-8 30 12 30 28 26 L28 38 C12 42 -8 42 -26 38 Z M-26 50 C-8 54 12 54 28 50 L28 62 C12 66 -8 66 -26 62 Z" fill="#7c68c8" opacity="0.55"/>`,
      `<path d="M30 24 L52 26 L58 4 L40 -2 L34 12 Z" fill="#fff3e0"/><path d="M34 14 L54 20 L56 10 L38 4 Z" fill="#a890e8" opacity="0.6"/>`,
      `<path d="M-14 -4 C-6 6 10 6 18 -4" fill="none" stroke="#7c68c8" stroke-width="4" stroke-linecap="round"/>`,
      `<path d="M-18 0 C-26 4 -34 8 -46 10" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
      `</g>`,
    peg(300, 302, 32), peg(325, 315, 32),
  );
  // item 3: big billowing sheet
  s.add(
    `<g transform="translate(400 374) rotate(12)">` +
      `<path d="M-52 -2 C-42 -14 42 -14 54 -2 C62 22 58 62 66 92 C46 84 30 98 12 90 C-6 82 -24 96 -42 88 C-48 60 -58 26 -52 -2 Z" fill="${s.lin([[0, "#fffaf0"], [0.5, "#fff0dc"], [1, "#f0d8b4"]])}"/>`,
      `<path d="M-36 4 C-42 34 -36 62 -42 84 M-12 2 C-18 30 -10 64 -16 86 M14 0 C12 32 22 60 14 88 M38 2 C44 28 38 60 48 86" fill="none" stroke="#e0c49c" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
      `<path d="M-44 0 C-26 -8 28 -8 46 0" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
      `<path d="M-34 70 C-16 78 10 74 30 84" fill="none" stroke="#d8b888" stroke-width="3.4" stroke-linecap="round" opacity="0.5"/>`,
      heart(4, 44, 11, "#ff9fb8", 'opacity="0.55"'),
      `</g>`,
    peg(382, 354, 42), peg(418, 382, 42),
  );
  // item 4: teal trousers
  s.add(
    `<g transform="translate(462 432) rotate(16)">` +
      `<path d="M-26 -4 L28 -4 L30 12 L30 76 C18 82 6 82 0 74 L0 28 L-2 74 C-10 80 -22 80 -30 74 L-26 12 Z" fill="${s.lin([[0, "#3f8eb8"], [1, "#1f5a80"]])}"/>`,
      `<path d="M-26 -4 L28 -4 L30 12 L-28 12 Z" fill="#2a6c92"/>`,
      `<path d="M-22 -4 L-22 -14 L22 -14 L22 -4" fill="none" stroke="#1f5a80" stroke-width="5" stroke-linejoin="round"/>`,
      `<path d="M-20 20 L-14 20 M-22 40 L-16 40 M18 24 L24 24 M20 46 L26 46" stroke="#9fd8e8" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`,
      `<path d="M-27 70 C-16 76 -8 76 -2 72 M4 72 C10 76 18 76 28 70" fill="none" stroke="#9fe0e8" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
      `<circle cx="0" cy="10" r="3.6" fill="#ffe6a0"/>`,
      `</g>`,
    peg(444, 418, 48), peg(474, 446, 48),
  );
  // item 5: coral polka-dot dress
  s.add(
    `<g transform="translate(506 498) rotate(18)">` +
      `<path d="M-18 -6 L18 -6 L14 22 L46 82 C26 90 -26 90 -46 82 L-14 22 Z" fill="${s.lin([[0, "#ff8a8a"], [0.6, "#e85a6a"], [1, "#b83a54"]])}"/>`,
      `<path d="M-16 -4 L0 4 L16 -4" fill="#ffd9c4"/>`,
      `<path d="M-14 22 C-4 28 4 28 14 22" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.85"/>`,
      `<circle cx="-10" cy="44" r="4.2" fill="#fff3dc" opacity="0.85"/><circle cx="10" cy="38" r="4.2" fill="#fff3dc" opacity="0.85"/><circle cx="22" cy="60" r="4.2" fill="#fff3dc" opacity="0.85"/><circle cx="-20" cy="64" r="4.2" fill="#fff3dc" opacity="0.85"/><circle cx="0" cy="72" r="4.2" fill="#fff3dc" opacity="0.85"/><circle cx="-30" cy="76" r="3.6" fill="#fff3dc" opacity="0.85"/><circle cx="34" cy="72" r="3.6" fill="#fff3dc" opacity="0.85"/>`,
      `<path d="M-44 78 C-24 86 24 86 44 78" fill="none" stroke="#ffd0c4" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
      `</g>`,
    peg(490, 476, 54), peg(520, 510, 54),
  );
  // item 6: yellow striped towel hanging near chimney
  s.add(
    `<g transform="translate(544 556) rotate(20)">` +
      `<path d="M-20 -6 L20 -6 L24 50 C8 58 -8 58 -24 50 Z" fill="#ffe08a"/>`,
      `<path d="M-12 -4 L-14 48 M0 -4 L0 52 M12 -4 L14 48" stroke="#ff9f6a" stroke-width="6" opacity="0.7"/>`,
      `<path d="M-22 46 C-8 54 8 54 22 46" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
      `</g>`,
    peg(532, 543, 58), peg(554, 566, 58),
  );
  // a runaway sock drifting up in the wind
  s.add(
    `<g transform="translate(336 186) rotate(-24)">` +
      `<path d="M-16 0 L-16 30 C-16 42 -30 44 -32 34 C-34 27 -25 25 -25 20 L-25 0 Z" fill="#ffd166"/>` +
      `<path d="M-26 30 C-20 26 -15 30 -15 37" fill="none" stroke="#fff3dc" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M-16 4 L-24 4 M-16 12 L-24 12" stroke="#e89a3a" stroke-width="3"/>` +
      `<path d="M10 18 C26 12 40 16 52 6 M14 30 C30 26 42 28 54 22" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" opacity="0.75"/>` +
      `</g>`,
  );
  // flying petals/leaves
  for (const [px, py, c, rot] of [[228, 160, "#ff9fb8", -30], [258, 380, "#9fe0a8", 25], [360, 460, "#ffd166", -15], [580, 396, "#ff9fb8", 35], [48, 350, "#fff3dc", 20], [300, 420, "#ffe6a0", -40]] as const) {
    s.add(`<ellipse cx="${px}" cy="${py}" rx="9" ry="4.6" fill="${c}" transform="rotate(${rot} ${px} ${py})" opacity="0.9"/>`);
  }
  s.add(sparkle(258, 252, 6, "#fff6dc", 0.9, 12), sparkle(470, 360, 6, "#fff3d0", 0.85), sparkle(548, 476, 5, "#fff6dc", 0.8));
  s.vignette(0.26, "#182a4a");
}

/* ================================================================== */
/* 236 — The Music Box Staircase                                       */
/* ================================================================== */

export function card236(s: Scene): void {
  const wall = s.lin([
    [0, "#120a2a"],
    [0.3, "#22164a"],
    [0.6, "#3a225c"],
    [0.82, "#4a2a62"],
    [1, "#241436"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(s.halo(340, 360, 320, "#ffb45a", 0.32, 0.42));
  s.add(s.halo(356, 286, 190, "#ffe6a8", 0.42, 0.4));
  // subtle wall planks
  for (let i = 0; i < 9; i++) {
    s.add(`<path d="M0 ${88 + i * 72} L600 ${88 + i * 72}" stroke="#0c0620" stroke-width="3" opacity="0.22"/>`);
  }

  // attic roof beams
  s.add(
    `<path d="M-10 -10 L150 -10 L-10 132 Z" fill="#2a1630"/>`,
    `<path d="M610 -10 L452 -10 L610 122 Z" fill="#2a1630"/>`,
    `<path d="M-10 128 L154 -10 L176 -10 L-10 152 Z" fill="#5a342a"/>`,
    `<path d="M-10 136 L162 -10" stroke="#a86a42" stroke-width="4" opacity="0.45"/>`,
    `<path d="M610 118 L448 -10 L426 -10 L610 142 Z" fill="#5a342a"/>`,
    `<path d="M610 126 L440 -10" stroke="#a86a42" stroke-width="4" opacity="0.45"/>`,
    `<rect x="-10" y="0" width="620" height="24" fill="#3a2028"/>`,
    `<rect x="-10" y="20" width="620" height="8" fill="#6a3c2c"/>`,
    // small hanging cobweb in top-left corner
    `<path d="M0 160 C34 156 64 138 82 108 M0 190 C44 184 84 160 108 120 M18 162 C36 158 54 144 66 124" fill="none" stroke="#cfd8ff" stroke-width="2" opacity="0.28"/>`,
  );

  // ---- arched attic window (upper right) ----
  const nightSky = s.lin([[0, "#081238"], [0.5, "#16245c"], [0.82, "#30327a"], [1, "#5a3a7a"]]);
  const wClip = s.clipRaw('<path d="M430 298 L430 170 A63 63 0 0 1 556 170 L556 298 Z"/>');
  s.add(
    `<path d="M414 300 L414 168 A78 78 0 0 1 570 168 L570 300 Z" fill="#c8884e"/>`,
    `<path d="M414 300 L414 168 A78 78 0 0 1 570 168 L570 300 Z" fill="none" stroke="#f2c88c" stroke-width="6" opacity="0.75"/>`,
    `<path d="M430 298 L430 170 A63 63 0 0 1 556 170 L556 298 Z" fill="${nightSky}"/>`,
    `<g clip-path="${wClip}">` +
      starfield(2361, 26, [430, 104, 556, 298], ["#fff3d0", "#cfd8ff", "#ffe2a0"], { rMin: 0.7, rMax: 1.8, sparkle: 0.25, sparkleR: 5 }) +
      s.halo(510, 154, 62, "#fff0c4", 0.55, 0.36) +
      crescent(510, 154, 22, "#fff3c8", -30) +
      cloud(456, 232, 74, "#3a3a80", 0.75) +
      cloud(548, 258, 64, "#2f2f72", 0.75) +
      // distant rooftops
      `<path d="M430 298 L430 276 L448 262 L466 276 L466 270 L486 254 L506 270 L506 280 L528 266 L550 282 L556 276 L556 298 Z" fill="#0b1638"/>` +
      `<rect x="476" y="270" width="7" height="8" fill="#ffe08a" opacity="0.8"/><rect x="520" y="276" width="6" height="7" fill="#ffe08a" opacity="0.7"/>` +
      `</g>`,
    `<path d="M493 106 L493 298 M430 198 L556 198 M430 246 L556 246" stroke="#f2c88c" stroke-width="7"/>`,
    `<path d="M430 202 L556 202 M434 250 L556 250" stroke="#8a4e2a" stroke-width="2.4" opacity="0.5"/>`,
    // sill
    `<rect x="404" y="296" width="176" height="16" rx="6" fill="#a8643a"/><rect x="404" y="294" width="176" height="9" rx="4" fill="#f0c080"/>`,
    // sill decor: tiny potted plant & candle
    `<path d="M436 294 L456 294 L451 276 L441 276 Z" fill="#d87a4a"/><rect x="434" y="272" width="24" height="6" rx="3" fill="#f0a06a"/>`,
    leaf(446, 274, 18, -112, "#4f9a6a", "#a8e6b8"), leaf(446, 274, 17, -64, "#5fb07a", "#b8f0c8"),
    `<rect x="540" y="272" width="11" height="22" rx="4" fill="#fff0d0"/><ellipse cx="545.5" cy="270" rx="5.5" ry="7" fill="#ffd166" filter="${s.glow(4, 2)}"/>`,
    // soft moonbeam
    lightShaft(s, [[470, 160], [548, 176], [420, 560], [300, 500]], "#bcd0ff", 0.12, 16),
  );

  // ---- glowing doorway at top of the staircase ----
  s.add(
    s.halo(356, 286, 170, "#ffe2a0", 0.65, 0.38),
    `<path d="M312 340 L312 278 A46 46 0 0 1 404 278 L404 340 Z" fill="#f0b04a"/>`,
    `<path d="M318 336 L318 278 A40 40 0 0 1 398 278 L398 336 Z" fill="${s.radAt([[0, "#fffdf0"], [0.45, "#fff0b4"], [0.8, "#ffcf6a"], [1, "#e8903a"]], 358, 300, 80)}"/>`,
    `<path d="M312 340 L312 278 A46 46 0 0 1 404 278" fill="none" stroke="#fff3cf" stroke-width="4" opacity="0.8"/>`,
    `<path d="M326 336 L326 280 A32 32 0 0 1 390 280 L390 336 Z" fill="none" stroke="#ffe6a0" stroke-width="3" opacity="0.6"/>`,
    sparkle(356, 250, 12, "#fffbe8", 0.95, 10), sparkle(326, 292, 7, "#fff6dc", 0.85, -12), sparkle(390, 300, 8, "#fff6dc", 0.9, 16),
  );

  // ---- central brass pole ----
  s.add(
    `<rect x="300" y="252" width="16" height="448" rx="8" fill="${s.linAt([[0, "#ffe9a8"], [0.45, "#d89a44"], [1, "#7a4420"]], 298, 260, 320, 700)}"/>`,
    `<rect x="303" y="258" width="4" height="436" rx="2" fill="#fff3cf" opacity="0.5"/>`,
    `<circle cx="308" cy="250" r="14" fill="#f0c060"/><circle cx="308" cy="250" r="6" fill="#fff3cf"/>`,
  );

  // ---- spiral staircase of piano-key steps ----
  type Step = { x: number; y: number; deg: number; i: number };
  const steps: Step[] = [];
  for (let i = 0; i < 16; i++) {
    const R = 150 - i * 3.6;
    const a = -2.15 + i * 0.605;
    const x = 280 + R * Math.cos(a);
    const y = 692 - i * 27 + 36 * Math.sin(a);
    const a2 = -2.15 + (i + 1) * 0.605;
    const a0 = -2.15 + (i - 1) * 0.605;
    const x1 = 280 + (150 - (i + 1) * 3.6) * Math.cos(a2);
    const y1 = 692 - (i + 1) * 27 + 36 * Math.sin(a2);
    const x0 = 280 + (150 - (i - 1) * 3.6) * Math.cos(a0);
    const y0 = 692 - (i - 1) * 27 + 36 * Math.sin(a0);
    let deg = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
    if (deg > 90) deg -= 180;
    if (deg < -90) deg += 180;
    deg = Math.max(-32, Math.min(32, deg * 0.7));
    steps.push({ x, y, deg, i });
  }
  steps.sort((p, q) => p.y - q.y);
  let stairSvg = "";
  for (const st of steps) {
    const { x, y, deg, i } = st;
    // warm glow behind every other step
    if (i % 3 === 1) stairSvg += s.halo(x, y - 4, 46, "#ffd166", 0.3, 0.4);
    stairSvg += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(deg)})">`;
    // side thickness
    stairSvg += `<rect x="-38" y="-9" width="76" height="26" rx="8" fill="#3a2450" opacity="0.85"/>`;
    stairSvg += `<rect x="-38" y="-12" width="76" height="23" rx="8" fill="${s.linAt([[0, "#fff6e0"], [0.6, "#f6e2bc"], [1, "#d8b888"]], x - 38, y - 12, x + 38, y + 11)}"/>`;
    stairSvg += `<rect x="-38" y="-12" width="76" height="23" rx="8" fill="none" stroke="#b88a5a" stroke-width="2.4" opacity="0.7"/>`;
    // black key inset on back half
    stairSvg += `<rect x="4" y="-11" width="30" height="11" rx="4" fill="#22162e"/><rect x="6" y="-9.5" width="24" height="3" rx="1.5" fill="#6a5480" opacity="0.65"/>`;
    // ivory highlight
    stairSvg += `<path d="M-34 ${f(-8)} L-8 ${f(-8)}" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.75"/>`;
    // gold trim glint
    if (i % 4 === 2) stairSvg += `<circle cx="-30" cy="4" r="3.4" fill="#f0c060"/>`;
    stairSvg += `</g>`;
    // glowing note spark above some steps
    if (i % 2 === 0 && i < 14) {
      stairSvg += s.halo(x + 6, y - 30, 22, "#ffe08a", 0.35, 0.4) + sparkle(x + 6, y - 30, 5.5, "#fff6dc", 0.9, i * 17);
    }
  }
  s.add(stairSvg);

  // ---- music box mechanism (bottom-left) ----
  s.add(ellipse(122, 782, 124, 20, "#0a0618", 'opacity="0.6"'));
  const mahogany = s.linAt([[0, "#b86a44"], [0.35, "#8a4632"], [0.75, "#5a2c28"], [1, "#341822"]], 22, 680, 220, 790);
  const brass = s.linAt([[0, "#fff0b4"], [0.32, "#f0c060"], [0.7, "#c48436"], [1, "#84501e"]], 30, 580, 230, 720);
  s.add(
    `<rect x="24" y="684" width="194" height="96" rx="12" fill="#1c0c1e" opacity="0.5"/>`,
    `<rect x="22" y="678" width="194" height="98" rx="12" fill="${mahogany}"/>`,
    `<rect x="22" y="678" width="194" height="98" rx="12" fill="none" stroke="#e0a060" stroke-width="3" opacity="0.6"/>`,
    `<path d="M30 700 L208 700" stroke="#f0b478" stroke-width="3" opacity="0.35"/>`,
    // top face
    `<path d="M34 662 L204 662 L216 684 L22 684 Z" fill="#d89456"/>`,
    `<path d="M34 662 L204 662 L216 684 L22 684 Z" fill="none" stroke="#7a4026" stroke-width="3"/>`,
    // corner brass brackets
    `<path d="M22 690 L44 690 L44 700 L32 700 L32 712 L22 712 Z" fill="${brass}"/>`,
    `<path d="M216 690 L194 690 L194 700 L206 700 L206 712 L216 712 Z" fill="${brass}"/>`,
    `<path d="M22 764 L32 764 L32 776 L44 776 L44 766 L22 766 Z" fill="#c48436" opacity="0.8"/>`,
    // side crank
    `<rect x="12" y="712" width="16" height="16" rx="6" fill="${brass}"/>`,
    `<path d="M14 720 L4 700" stroke="${brass}" stroke-width="7" stroke-linecap="round"/>`,
    `<circle cx="3" cy="696" r="10" fill="#e8705a"/><circle cx="0" cy="693" r="3.4" fill="#ffd0c0"/>`,
    // front gears & plate
    gear(176, 738, 25, 10, "#c4843a", "#4a2418", 8),
    gear(138, 746, 16, 8, "#e8b054", "#4a2418", 18),
    `<rect x="60" y="712" width="58" height="30" rx="8" fill="#4a2622" stroke="#f0c060" stroke-width="3"/>`,
    `<circle cx="89" cy="727" r="5.4" fill="#f0c060"/><circle cx="89" cy="733" r="2.6" fill="#4a2622"/>`,
    // pinned brass cylinder
    `<rect x="46" y="602" width="140" height="62" rx="14" fill="${s.linAt([[0, "#8a5222"], [0.22, "#ffe6a0"], [0.45, "#e8b054"], [0.72, "#a8642a"], [1, "#6a3a1c"]], 0, 602, 0, 664)}"/>`,
    `<ellipse cx="48" cy="633" rx="14" ry="31" fill="#b8742e"/><ellipse cx="48" cy="633" rx="9" ry="22" fill="#e8b054"/>`,
    `<ellipse cx="184" cy="633" rx="14" ry="31" fill="#9a5a24"/><ellipse cx="184" cy="633" rx="8" ry="20" fill="#6a3a1c"/>`,
    // pins & slots on cylinder
    ...[0, 1, 2, 3].map((r) =>
      Array.from({ length: 16 }, (_, c) => {
        const px = 68 + c * 7.6 + (r % 2) * 3.6;
        const py = 613 + r * 12.5 + (((c * 7 + r * 5) % 5) - 2) * 1.6;
        return (c * 3 + r * 5) % 4 === 0
          ? `<circle cx="${f(px)}" cy="${f(py)}" r="3.4" fill="#5a3018"/>`
          : `<circle cx="${f(px)}" cy="${f(py)}" r="2.2" fill="#fff3cf"/>`;
      }).join(""),
    ),
    `<path d="M64 608 C96 602 140 602 170 608" fill="none" stroke="#fff8e0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    // golden comb connecting to stairs
    `<path d="M168 662 L254 656 L256 674 L170 680 Z" fill="#e8b054"/>`,
    ...Array.from({ length: 11 }, (_, i) => `<path d="M${180 + i * 6.6} ${662 - i * 0.5} L${180 + i * 6.4} ${677 - i * 0.4}" stroke="#7a4620" stroke-width="2.6" opacity="0.65"/>`),
    `<path d="M170 663 L252 657" stroke="#fff3cf" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  );

  // ---- cat climbing the stairs (on right-side step, facing up-left) ----
  s.add(
    `<g transform="translate(410 584) scale(-1.04 1.04)">` +
      // tail curling back up
      `<path d="M-24 -34 C-50 -44 -62 -68 -52 -92 C-48 -102 -36 -102 -34 -92 C-42 -90 -46 -80 -42 -68 C-38 -54 -28 -48 -18 -46 Z" fill="#f0904a"/>`,
      `<path d="M-52 -90 C-46 -86 -44 -76 -44 -68 C-46 -60 -46 -54 -42 -48" fill="none" stroke="#fff0d8" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`,
      // back legs & body
      `<path d="M-34 -36 C-40 -22 -34 -10 -26 0 L-12 0 C-16 -12 -14 -24 -8 -34 Z" fill="#e8843e"/>`,
      `<ellipse cx="0" cy="-44" rx="34" ry="24" fill="${s.linAt([[0, "#ffb066"], [0.6, "#f0904a"], [1, "#d8743a"]], -30, -62, 30, -22)}" transform="rotate(-8 0 -44)"/>`,
      `<ellipse cx="8" cy="-34" rx="20" ry="12" fill="#fff0d8"/>`,
      `<path d="M-18 -60 C-10 -56 -2 -56 6 -58 M-12 -50 C-4 -46 4 -46 12 -48" fill="none" stroke="#d06a30" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
      // front legs (one stepping up)
      `<path d="M20 -36 C28 -26 34 -14 38 0 L52 0 C48 -14 42 -28 34 -42 Z" fill="#f0904a"/>`,
      `<path d="M-8 -30 C-2 -20 2 -8 4 0 L18 0 C14 -12 8 -24 2 -34 Z" fill="#e8843e"/>`,
      `<ellipse cx="-17" cy="1" rx="11" ry="5" fill="#fff0d8"/><ellipse cx="11" cy="1" rx="11" ry="5" fill="#fff0d8"/><ellipse cx="45" cy="1" rx="11" ry="5" fill="#fff0d8"/>`,
      // head looking up-left
      `<g transform="translate(34 -74) rotate(-10)">` +
        `<path d="M-20 -8 L-24 -30 L-6 -18 Z" fill="#f0904a"/><path d="M10 -16 L26 -32 L22 -8 Z" fill="#f0904a"/>`,
        `<path d="M-18 -12 L-20 -24 L-9 -17 Z" fill="#ffb0a0"/><path d="M13 -17 L22 -25 L20 -12 Z" fill="#ffb0a0"/>`,
        `<circle cx="0" cy="0" r="22" fill="${s.radAt([[0, "#ffbe7a"], [0.65, "#f0904a"], [1, "#d8743a"]], 0, -6, 32)}"/>`,
        `<ellipse cx="0" cy="8" rx="14" ry="10" fill="#fff0d8"/>`,
        `<path d="M-4 4 L4 4 L0 8 Z" fill="#ff8a8a"/>`,
        `<path d="M0 8 Q-5 13 -9 9 M0 8 Q5 13 9 9" fill="none" stroke="#8a4a2a" stroke-width="2" stroke-linecap="round"/>`,
        `<circle cx="-9" cy="-4" r="4.6" fill="#2e2a1e"/><circle cx="9" cy="-4" r="4.6" fill="#2e2a1e"/>`,
        `<circle cx="-7.6" cy="-5.6" r="1.6" fill="#fff"/><circle cx="10.4" cy="-5.6" r="1.6" fill="#fff"/>`,
        `<path d="M-20 -2 L-32 -4 M-20 4 L-32 6 M20 -2 L32 -4 M20 4 L32 6" stroke="#fff0d8" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>`,
        `<path d="M-22 -12 C-16 -26 10 -26 22 -12" fill="none" stroke="#f0904a" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
        `</g>`,
      // collar with bell
      `<path d="M16 -54 C24 -46 40 -46 48 -56" fill="none" stroke="#3fa8a8" stroke-width="6" stroke-linecap="round"/>`,
      `<circle cx="32" cy="-44" r="6" fill="#ffd166"/><circle cx="30.4" cy="-46" r="2" fill="#fff3cf"/>`,
      `</g>`,
    // tiny sparkle near cat's nose
    sparkle(462, 506, 5, "#fff6dc", 0.85, 12),
  );

  // ---- floating musical notes & clefs ----
  const glowy = (x: number, y: number, r: number, c = "#ffd166") => s.halo(x, y, r, c, 0.35, 0.4);
  s.add(
    glowy(252, 620, 34), note(248, 622, 1.0, "#ffe6a0", { type: "beamed", rot: -8 }),
    glowy(330, 540, 30), note(328, 548, 0.9, "#8fe8dc", { type: "eighth", rot: 8 }),
    glowy(446, 528, 32), note(444, 532, 0.95, "#ffd9e8", { type: "eighth", rot: -10 }),
    glowy(460, 408, 34), note(458, 414, 1.05, "#ffe6a0", { type: "beamed", rot: 6 }),
    glowy(108, 432, 30), note(104, 438, 0.92, "#8fe8dc", { type: "single", rot: -6 }),
    glowy(226, 336, 32), note(222, 342, 0.96, "#ffe6a0", { type: "eighth", rot: 10 }),
    glowy(292, 218, 30), note(288, 222, 0.88, "#ffd9e8", { type: "eighth", rot: -8 }),
    glowy(430, 620, 30), note(428, 624, 0.9, "#ffe6a0", { type: "beamed", rot: -4 }),
    glowy(470, 300, 28), clef(470, 302, 0.72, "#ffe6a0", 4.4, 0.9, 10),
    glowy(134, 580, 28), clef(134, 582, 0.62, "#8fe8dc", 4.2, 0.85, -8),
  );
  // notes & sparkles streaming from the doorway
  s.add(
    starfield(2362, 30, [60, 120, 540, 420], ["#ffe6a0", "#fff3d0", "#8fe8dc"], { rMax: 2.2, sparkle: 0.4, sparkleR: 6, oMin: 0.35, oMax: 0.95 }),
    sparkle(404, 236, 7, "#fff6dc", 0.9, 12), sparkle(306, 232, 6, "#ffe9b8", 0.85), sparkle(480, 360, 6, "#ffd9e8", 0.8),
  );

  // ---- attic floor & scattered sheet music ----
  const floor = s.linAt([[0, "#4a2a3e"], [0.4, "#34203a"], [1, "#1a1028"]], 0, 716, 0, 800);
  s.add(
    `<path d="M0 722 C120 712 300 720 600 714 L600 800 L0 800 Z" fill="${floor}"/>`,
    `<path d="M0 722 C120 712 300 720 600 714" fill="none" stroke="#8a5a6a" stroke-width="4" opacity="0.6"/>`,
    `<path d="M0 756 C160 746 360 758 600 748 M0 786 C180 774 400 790 600 780" fill="none" stroke="#1a1028" stroke-width="4" opacity="0.55"/>`,
    `<ellipse cx="210" cy="756" rx="170" ry="26" fill="#ffcf7a" opacity="0.16"/>`,
    // sheet music pages
    `<g transform="translate(468 760) rotate(-8)"><rect x="-58" y="-36" width="116" height="74" rx="4" fill="#fff0d4"/><path d="M-46 -18 L46 -18 M-46 -6 L46 -6 M-46 6 L46 6 M-46 18 L46 18" stroke="#c8a882" stroke-width="2"/><circle cx="-22" cy="-12" r="4.4" fill="#6a3a2a"/><path d="M-18 -12 L-18 -30" stroke="#6a3a2a" stroke-width="2.4"/><path d="M-18 -30 C-8 -28 -4 -22 -8 -18" fill="none" stroke="#6a3a2a" stroke-width="2.4"/><circle cx="12" cy="0" r="4.4" fill="#6a3a2a"/><path d="M16 0 L16 -18" stroke="#6a3a2a" stroke-width="2.4"/><circle cx="34" cy="12" r="4.4" fill="#6a3a2a"/><path d="M38 12 L38 -8" stroke="#6a3a2a" stroke-width="2.4"/><path d="M16 -18 L38 -8" stroke="#6a3a2a" stroke-width="4"/></g>`,
    `<g transform="translate(444 792) rotate(6)"><rect x="-44" y="-18" width="88" height="40" rx="4" fill="#f6e2c0"/><path d="M-34 -8 L34 -8 M-34 0 L34 0 M-34 8 L34 8" stroke="#c8a882" stroke-width="1.8"/></g>`,
  );

  // foreground light & dust
  s.add(dust(2363, 26, [150, 660], [400, 240], 120, ["#ffe6a0", "#fff3d0", "#8fe8dc"], { rMax: 2.6, sparkle: 0.35, oMin: 0.3, oMax: 0.85 }));
  s.vignette(0.42, "#080418");
}

/* ================================================================== */
/* 237 — The Snow Machine                                              */
/* ================================================================== */

export function card237(s: Scene): void {
  const sky = s.lin([
    [0, "#3f9bd8"],
    [0.3, "#72c4e8"],
    [0.58, "#a8e0e4"],
    [0.8, "#dcf2c8"],
    [1, "#f8f2c0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun upper-left
  s.add(s.halo(94, 104, 200, "#fff4c8", 0.78, 0.32));
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + 0.2;
    s.add(`<path d="M${f(94 + Math.cos(a) * 56)} ${f(104 + Math.sin(a) * 56)} L${f(94 + Math.cos(a - 0.045) * 160)} ${f(104 + Math.sin(a - 0.045) * 160)} L${f(94 + Math.cos(a + 0.045) * 160)} ${f(104 + Math.sin(a + 0.045) * 160)} Z" fill="#fff6d4" opacity="0.22"/>`);
  }
  s.add(`<circle cx="94" cy="104" r="42" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 94, 104, 48)}" filter="${s.glow(9, 2)}"/>`);
  s.add(
    cloud(462, 128, 200, "#ffffff", 0.92),
    cloud(548, 178, 140, "#f4fbff", 0.8),
    cloud(250, 78, 140, "#f6fdff", 0.78),
    cloud(60, 300, 130, "#f6fdff", 0.62),
  );

  // distant hills, trees, fence
  s.add(ridge([[0, 596], [110, 560], [230, 582], [350, 554], [470, 578], [600, 560]], "#9fdc98", 820, { opacity: 0.92 }));
  s.add(ridge([[0, 634], [130, 608], [260, 626], [400, 602], [530, 624], [600, 616]], "#74c684", 820));
  s.add(
    roundTree(60, 628, 46, 46, "#6a4a32", "#4aa86a", "#9fe0a0", "#ffd166"),
    roundTree(556, 620, 52, 50, "#6a4a32", "#42a068", "#9fe0a0", "#ff9fb8"),
  );
  // picket fence
  s.add(
    `<g stroke="#fff3dc" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.92">` +
      Array.from({ length: 13 }, (_, i) => {
        const x = 16 + i * 48;
        const y = 646 + Math.sin(i * 0.6) * 4;
        return `<path d="M${x} ${y} L${x} ${y + 28}"/>`;
      }).join("") +
      `<path d="M4 656 C140 652 420 656 596 652" stroke-width="5"/><path d="M4 668 C140 664 420 668 596 664" stroke-width="4.4"/>` +
      `</g>`,
  );
  // sunny lawn
  s.add(
    ridge([[0, 704], [130, 680], [280, 696], [430, 674], [550, 692], [600, 686]], s.linAt([[0, "#7ccc6e"], [0.45, "#4fa864"], [1, "#257450"]], 0, 678, 0, 800), 820),
    `<path d="M40 740 C140 724 250 732 360 726 M300 772 C400 756 500 764 580 754" fill="none" stroke="#3f9a5c" stroke-width="4" opacity="0.5"/>`,
  );

  // background sunflowers (right, with snow caps later) & garden flowers
  const sunflower = (x: number, y: number, h: number, r: number, lean: number, snowCap = false) => {
    const tx = x + lean;
    const ty = y - h;
    let g = `<path d="M${x} ${y} Q${x + lean * 0.35} ${y - h * 0.5} ${tx} ${ty}" fill="none" stroke="#3f8a4e" stroke-width="7" stroke-linecap="round"/>`;
    g += leaf(x + lean * 0.3, y - h * 0.42, 36, -150, "#4aa85e", "#a8e8b0") + leaf(x + lean * 0.4, y - h * 0.62, 34, -32, "#3f965a", "#a8e8b0");
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 360;
      g += `<ellipse cx="0" cy="${f(-r * 0.72)}" rx="${f(r * 0.24)}" ry="${f(r * 0.5)}" fill="${i % 2 ? "#ffd166" : "#f6b83a"}" transform="translate(${f(tx)} ${f(ty)}) rotate(${a})"/>`;
    }
    g += `<circle cx="${tx}" cy="${ty}" r="${f(r * 0.48)}" fill="#8a4e2a"/><circle cx="${tx - r * 0.12}" cy="${ty - r * 0.12}" r="${f(r * 0.26)}" fill="#b8703a"/>`;
    g += `<path d="M${tx - r * 0.3} ${ty - r * 0.45} C${tx - r * 0.5} ${ty - r * 0.85} ${tx} ${ty - r * 1.05} ${tx + r * 0.36} ${ty - r * 0.9} C${tx + r * 0.14} ${ty - r * 0.92} ${tx - r * 0.14} ${ty - r * 0.8} ${tx - r * 0.18} ${ty - r * 0.5} Z" fill="#ffffff" opacity="0.92"/>`;
    void snowCap;
    return g;
  };
  s.add(
    sunflower(520, 690, 150, 34, -8),
    sunflower(566, 704, 122, 28, 6),
    sunflower(70, 698, 132, 30, 6),
  );

  // ---- SNOW PLUME (behind child, over garden) ----
  s.add(s.halo(480, 400, 210, "#d8f4ff", 0.35, 0.42));
  s.add(
    `<path d="M340 560 C420 530 500 470 546 390 C580 330 560 250 486 214 C430 188 372 200 340 236" fill="none" stroke="#c8f0ff" stroke-width="46" stroke-linecap="round" opacity="0.28" filter="${s.blur(9)}"/>`,
    `<path d="M340 560 C420 530 500 470 546 390 C580 330 560 250 486 214 C430 188 372 200 340 236" fill="none" stroke="#ffffff" stroke-width="18" stroke-linecap="round" opacity="0.5" filter="${s.blur(3)}"/>`,
    `<path d="M350 552 C426 518 496 458 536 384 C562 326 546 262 486 228 C436 200 386 208 352 238" fill="none" stroke="#eafaff" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M552 400 C580 470 550 540 512 600 C494 632 500 670 522 702" fill="none" stroke="#c8f0ff" stroke-width="34" stroke-linecap="round" opacity="0.25" filter="${s.blur(8)}"/>`,
    `<path d="M552 400 C580 470 550 540 512 600 C494 632 500 670 522 702" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.5" filter="${s.blur(2)}"/>`,
    cloud(446, 476, 96, "#ffffff", 0.55),
    cloud(550, 342, 76, "#ffffff", 0.6),
    cloud(468, 248, 88, "#f6fdff", 0.6),
    cloud(518, 592, 82, "#ffffff", 0.55),
  );
  // spiral wind curls inside plume
  s.add(
    `<path d="M380 540 C396 520 426 528 424 508 C422 492 400 496 404 512" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M470 452 C490 432 512 416 512 392 C512 374 490 376 492 394" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M530 300 C546 280 540 258 520 252 C504 248 498 266 512 272" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M430 224 C410 210 386 214 368 228" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,
  );

  // ---- snow on right flower bed & small snowman ----
  s.add(
    `<path d="M436 700 C474 686 532 686 574 700 C552 712 462 712 436 700 Z" fill="#ffffff" opacity="0.92"/>`,
    `<path d="M446 698 C480 690 530 690 560 698" fill="none" stroke="#c8ecff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    // little snowman
    `<ellipse cx="502" cy="694" rx="28" ry="8" fill="#9fd8e8" opacity="0.45"/>`,
    `<circle cx="502" cy="676" r="22" fill="#ffffff"/><circle cx="502" cy="646" r="16" fill="#ffffff"/>`,
    `<path d="M490 682 C500 688 510 686 520 678" fill="none" stroke="#c8ecff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    `<circle cx="496" cy="642" r="2.4" fill="#2a2a3a"/><circle cx="508" cy="642" r="2.4" fill="#2a2a3a"/>`,
    `<path d="M503 646 L514 650 L503 653 Z" fill="#f08a3a"/>`,
    `<path d="M488 660 L470 652 M516 660 L534 650" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round"/>`,
    `<path d="M493 630 L518 630 L514 618 L497 618 Z" fill="#3f8eb8"/><rect x="491" y="628" width="30" height="5" rx="2.5" fill="#2a6c92"/>`,
    `<circle cx="502" cy="660" r="2.6" fill="#2a2a3a"/><circle cx="502" cy="668" r="2.6" fill="#2a2a3a"/>`,
  );
  // snowflakes along plume & drifting
  const flakes: Array<[number, number, number, number]> = [
    [358, 536, 13, 8], [384, 510, 9, 24], [412, 486, 17, -12], [444, 460, 11, 16], [474, 432, 19, 4],
    [506, 402, 13, -20], [530, 366, 17, 12], [546, 326, 11, 0], [542, 286, 15, 22], [518, 250, 11, -16],
    [484, 224, 17, 8], [446, 204, 9, 30], [404, 198, 13, -8], [368, 216, 8, 18], [390, 256, 8, 0],
    [562, 410, 9, 20], [536, 470, 13, -10], [564, 520, 8, 14], [512, 552, 15, 6], [548, 596, 10, -18],
    [486, 620, 11, 24], [530, 648, 13, 0], [470, 676, 8, 12], [562, 688, 12, -12], [430, 700, 7, 20],
    [360, 650, 8, 10], [300, 690, 6, 0], [582, 600, 8, 14], [588, 300, 8, -20], [328, 420, 7, 8],
    [470, 370, 10, 16], [400, 390, 8, -14], [280, 380, 6, 20], [212, 330, 7, 0],
  ];
  for (const [fx, fy, fr, frot] of flakes) {
    s.add(fiveFlake(fx, fy, fr, "#ffffff", 0.95, frot, Math.max(1.8, fr * 0.22)));
    if (fr >= 15) s.add(`<circle cx="${fx}" cy="${fy}" r="${f(fr * 1.35)}" fill="#d8f4ff" opacity="0.22"/>`);
  }
  s.add(s.halo(506, 402, 34, "#ffffff", 0.5, 0.4), s.halo(474, 432, 30, "#ffffff", 0.45, 0.4), s.halo(530, 366, 30, "#ffffff", 0.45, 0.4));

  // ---- SNOW MACHINE ----
  const brass = s.linAt([[0, "#fff0b4"], [0.3, "#f0c060"], [0.68, "#c48436"], [1, "#84501e"]], 100, 450, 340, 680);
  const brassD = s.linAt([[0, "#e0a84c"], [1, "#8a5622"]], 100, 500, 340, 690);
  const copper = s.linAt([[0, "#ffd0a0"], [0.4, "#e8904a"], [0.75, "#b85a2a"], [1, "#7a3418"]], 100, 440, 260, 560);
  s.add(
    ellipse(200, 680, 128, 16, "#1c4a3a", 'opacity="0.45"'),
    // chassis
    `<rect x="104" y="630" width="196" height="28" rx="13" fill="${brassD}"/>`,
    `<rect x="110" y="624" width="184" height="20" rx="9" fill="${brass}"/>`,
    rivet(124, 640, 3, "#8a5622"), rivet(190, 640, 3, "#8a5622"), rivet(282, 640, 3, "#8a5622"),
    // boiler tank
    `<rect x="114" y="522" width="160" height="98" rx="36" fill="${brass}"/>`,
    `<path d="M126 534 C170 526 220 526 262 534" fill="none" stroke="#fff6dc" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    `<rect x="146" y="522" width="12" height="98" fill="#b8742e" opacity="0.7"/><rect x="240" y="522" width="12" height="98" fill="#b8742e" opacity="0.7"/>`,
    `<path d="M114 590 C160 606 232 606 274 590 L274 604 C232 620 160 620 114 604 Z" fill="#7a4620" opacity="0.35"/>`,
    // hopper on top
    `<path d="M122 458 L196 458 L178 526 L142 526 Z" fill="${copper}"/>`,
    `<path d="M128 462 L138 462 L150 520 L144 520 Z" fill="#ffe6c0" opacity="0.45"/>`,
    `<ellipse cx="159" cy="456" rx="40" ry="12" fill="#c8883a"/>`,
    `<ellipse cx="159" cy="454" rx="34" ry="9" fill="#2a4a5a"/>`,
    `<ellipse cx="159" cy="450" rx="30" ry="8" fill="#d8f4ff"/>`,
    `<path d="M136 448 C144 436 154 442 160 432 C168 442 178 438 184 450 C170 456 148 456 136 448 Z" fill="#ffffff"/>`,
    `<rect x="144" y="438" width="13" height="13" rx="3" fill="#e8faff" transform="rotate(-12 150 444)"/><rect x="164" y="436" width="14" height="14" rx="3" fill="#f6fdff" transform="rotate(10 171 443)"/>`,
    rivet(132, 480, 2.6, "#8a5622"), rivet(188, 480, 2.6, "#8a5622"),
    // chimney with frosty puff (top-left)
    `<path d="M128 528 C110 502 110 482 122 466" fill="none" stroke="#6a3a18" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M128 528 C110 502 110 482 122 466" fill="none" stroke="${brass}" stroke-width="14" stroke-linecap="round"/>`,
    `<ellipse cx="120" cy="462" rx="13" ry="7" fill="#7a4620" transform="rotate(-36 120 462)"/>`,
    cloud(106, 434, 62, "#f6fdff", 0.85), cloud(86, 410, 48, "#ffffff", 0.7), cloud(124, 398, 40, "#f6fdff", 0.55),
    // lever
    `<path d="M136 518 L112 486" stroke="${brassD}" stroke-width="8" stroke-linecap="round"/><circle cx="110" cy="482" r="9" fill="#ff7a6a"/><circle cx="107.6" cy="479.6" r="3" fill="#ffd0c0"/>`,
    // glass frost dome
    `<circle cx="222" cy="512" r="23" fill="${s.radAt([[0, "#ffffff"], [0.55, "#bfeeff"], [1, "#5fb8d8"]], 216, 504, 30)}"/>`,
    `<circle cx="222" cy="512" r="23" fill="none" stroke="#8a5222" stroke-width="8"/><circle cx="222" cy="512" r="26" fill="none" stroke="${brass}" stroke-width="5"/>`,
    fiveFlake(222, 512, 11, "#ffffff", 0.95, 8, 2.2),
    `<path d="M210 500 C212 492 220 488 228 490" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>`,
    // pressure gauge
    `<circle cx="190" cy="574" r="20" fill="#8a5222"/><circle cx="190" cy="574" r="18" fill="${brass}"/>`,
    clockDial(s, 190, 574, 14, "#fff6e0", "#c48436", "#7a3a22", 140, 64, { ticks: 8, major: 4, rimW: 2.4 }),
    // exposed gear
    gear(146, 588, 20, 10, "#e8b054", "#5a3018", 12),
    // nozzle cannon (right)
    `<path d="M270 542 L308 552 L326 538 L336 584 L308 574 L270 590 Z" fill="${brass}"/>`,
    `<path d="M282 544 L282 588" stroke="#b8742e" stroke-width="6" opacity="0.7"/>`,
    `<ellipse cx="332" cy="561" rx="12" ry="27" fill="#b8742e" transform="rotate(6 332 561)"/>`,
    `<ellipse cx="330" cy="561" rx="8" ry="21" fill="#2a4a5a" transform="rotate(6 330 561)"/>`,
    `<ellipse cx="330" cy="561" rx="6" ry="17" fill="#8fe0f4" transform="rotate(6 330 561)" filter="${s.glow(4, 2)}"/>`,
    sparkle(344, 552, 7, "#ffffff", 0.95, 10), sparkle(346, 574, 5, "#e8faff", 0.9, -8),
    // wheels
    ...[
      [140, 672, 25],
      [264, 672, 21],
    ].map(
      ([cx, cy, r]) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#24343a"/><circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="#e8b054"/>` +
        `<circle cx="${cx}" cy="${cy}" r="${r - 9}" fill="#1c5c68"/>` +
        [0, 45, 90, 135].map((a) => `<line x1="${f(cx + Math.cos((a * Math.PI) / 180) * (r - 9))}" y1="${f(cy + Math.sin((a * Math.PI) / 180) * (r - 9))}" x2="${f(cx - Math.cos((a * Math.PI) / 180) * (r - 9))}" y2="${f(cy - Math.sin((a * Math.PI) / 180) * (r - 9))}" stroke="#f0c060" stroke-width="4" stroke-linecap="round"/>`).join("") +
        `<circle cx="${cx}" cy="${cy}" r="${f(r * 0.34)}" fill="#f0c060"/><circle cx="${cx}" cy="${cy}" r="${f(r * 0.15)}" fill="#8a5622"/>`,
    ),
    // flywheel & crank
    `<circle cx="256" cy="592" r="32" fill="#1c3a44" opacity="0.8"/>`,
    `<circle cx="256" cy="592" r="32" fill="none" stroke="#6a3a18" stroke-width="12"/>`,
    `<circle cx="256" cy="592" r="32" fill="none" stroke="${brass}" stroke-width="7"/>`,
    ...[0, 30, 60, 90, 120, 150].map((a) => `<line x1="${f(256 - Math.cos((a * Math.PI) / 180) * 28)}" y1="${f(592 - Math.sin((a * Math.PI) / 180) * 28)}" x2="${f(256 + Math.cos((a * Math.PI) / 180) * 28)}" y2="${f(592 + Math.sin((a * Math.PI) / 180) * 28)}" stroke="#f0c060" stroke-width="4.4" stroke-linecap="round"/>`),
    `<circle cx="256" cy="592" r="11" fill="#ffe6a0"/><circle cx="256" cy="592" r="4.6" fill="#8a5222"/>`,
    `<path d="M256 592 L326 600" stroke="#7a4420" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M256 592 L326 600" stroke="#f0c060" stroke-width="8" stroke-linecap="round"/>`,
    `<circle cx="326" cy="600" r="11" fill="#e85a4a"/><circle cx="322.4" cy="596.4" r="3.6" fill="#ffd0c0"/>`,
    // turning motion arcs
    `<path d="M222 566 C226 550 240 542 256 542" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.8"/><path d="M248 536 L260 542 L250 552" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`,
  );

  // ---- CHILD cranking ----
  s.add(
    ellipse(414, 696, 52, 10, "#1c4a3a", 'opacity="0.4"'),
    `<g>` +
      // legs & boots
      `<path d="M396 630 L388 680" stroke="#3f7a9a" stroke-width="19" stroke-linecap="round"/>`,
      `<path d="M424 630 L432 680" stroke="#357090" stroke-width="19" stroke-linecap="round"/>`,
      `<ellipse cx="384" cy="688" rx="17" ry="9" fill="#7a4a2e"/><ellipse cx="436" cy="688" rx="17" ry="9" fill="#7a4a2e"/>`,
      `<path d="M370 692 C378 696 390 696 398 692 M422 692 C432 696 444 696 452 692" fill="none" stroke="#f6e2c4" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
      // shorts/overall bottom
      `<rect x="382" y="606" width="56" height="34" rx="14" fill="#3f8eb0"/>`,
      // yellow tee
      `<rect x="382" y="560" width="56" height="64" rx="22" fill="#ffd166"/>`,
      `<path d="M390 566 C396 588 416 594 432 584" fill="none" stroke="#fff0b8" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
      // overall bib & straps
      `<path d="M392 592 L430 592 L434 630 L388 630 Z" fill="#3f8eb0"/>`,
      `<path d="M394 564 L396 594 M428 564 L428 594" stroke="#3f8eb0" stroke-width="9" stroke-linecap="round"/>`,
      `<circle cx="396" cy="594" r="4.4" fill="#ffe08a"/><circle cx="428" cy="594" r="4.4" fill="#ffe08a"/>`,
      `<path d="M402 606 L420 606 L418 620 L404 620 Z" fill="#2a6c8c" opacity="0.75"/>`,
      // far arm reaching to crank
      `<path d="M390 574 C372 580 352 588 334 596" fill="none" stroke="#ffd0a8" stroke-width="13" stroke-linecap="round"/>`,
      `<path d="M392 566 C380 566 370 570 364 576 L378 590 C382 582 386 578 394 578 Z" fill="#ffd166"/>`,
      // near arm
      `<path d="M426 586 C392 590 364 600 332 602" fill="none" stroke="#ffd0a8" stroke-width="14" stroke-linecap="round"/>`,
      `<path d="M426 572 C410 574 396 580 386 588 L400 600 C406 592 416 590 428 590 Z" fill="#ffd166"/>`,
      `<circle cx="328" cy="600" r="10" fill="#ffe0b8"/><path d="M322 596 L331 604 M327 592 L334 600" stroke="#e8b088" stroke-width="2.4" stroke-linecap="round"/>`,
      // head
      `<circle cx="410" cy="532" r="29" fill="#ffd0a8"/>`,
      `<path d="M382 534 C378 510 396 498 412 500 C430 502 440 516 438 534 C430 520 422 514 410 514 C398 514 388 522 382 534 Z" fill="#7a4a2a"/>`,
      `<circle cx="383" cy="540" r="7" fill="#7a4a2a"/><circle cx="438" cy="540" r="7" fill="#7a4a2a"/>`,
      // eyes looking left/up
      `<circle cx="399" cy="534" r="4.2" fill="#3a261c"/><circle cx="419" cy="532" r="4.2" fill="#3a261c"/>`,
      `<circle cx="397.6" cy="532.4" r="1.5" fill="#fff"/><circle cx="417.6" cy="530.4" r="1.5" fill="#fff"/>`,
      `<path d="M392 524 Q399 520 406 524 M412 522 Q419 518 426 522" fill="none" stroke="#5a3420" stroke-width="2.8" stroke-linecap="round"/>`,
      `<circle cx="390" cy="546" r="6.5" fill="#ff9a8a" opacity="0.55"/><circle cx="428" cy="544" r="6.5" fill="#ff9a8a" opacity="0.55"/>`,
      `<path d="M401 550 C406 560 418 560 424 549 C417 553 408 553 401 550 Z" fill="#b8443a"/>`,
      `<path d="M404 551 C409 555 416 555 421 551 Z" fill="#fff3dc"/>`,
      // straw hat
      `<ellipse cx="410" cy="512" rx="42" ry="11" fill="#f0c060"/>`,
      `<ellipse cx="410" cy="510" rx="42" ry="10" fill="none" stroke="#c8883a" stroke-width="2.4" opacity="0.7"/>`,
      `<path d="M384 510 C384 486 398 476 412 476 C428 476 438 488 438 510 C424 504 398 504 384 510 Z" fill="#f6d27a"/>`,
      `<path d="M386 504 C398 498 424 498 436 504 L436 510 C424 504 398 504 386 510 Z" fill="#e85a4a"/>`,
      `<path d="M406 478 C414 486 418 494 420 500" fill="none" stroke="#c8883a" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
      `</g>`,
    // effort/laughter sparkles
    sparkle(454, 508, 7, "#fff6dc", 0.9, 12), sparkle(360, 540, 6, "#fff3d0", 0.85),
  );

  // foreground flowers & grass (left, with light snow)
  s.add(
    wildflower(44, 800, 76, 19, "#ff9fb8", "#fff0c4", "#2f7a4e", 6, -8),
    wildflower(104, 808, 56, 15, "#ffd166", "#e8933a", "#2f7a4e", 7, 6),
    wildflower(168, 806, 44, 12, "#c8b0ff", "#ffe08a", "#2f7a4e", 6, -4),
    wildflower(574, 800, 64, 16, "#fff3dc", "#ffd166", "#2f7a4e", 6, 6),
    grassTuft(26, 802, 44, "#1f6a4a"), grassTuft(140, 808, 34, "#2f7a4e"), grassTuft(584, 808, 40, "#1f6a4a"), grassTuft(460, 808, 28, "#2f7a4e"),
    // snow caps on left flowers too
    `<path d="M54 722 C64 714 76 720 82 730 C72 728 62 728 54 722 Z" fill="#ffffff" opacity="0.85"/>`,
  );
  s.add(sparkle(206, 244, 7, "#fff6dc", 0.9, 12), sparkle(330, 132, 5, "#fff3d0", 0.8), sparkle(580, 448, 6, "#ffffff", 0.85));
  s.vignette(0.28, "#143a3a");
}

/* ================================================================== */
/* 238 — The Letter Balloon                                            */
/* ================================================================== */

export function card238(s: Scene): void {
  const sky = s.lin([
    [0, "#1e1c58"],
    [0.22, "#3c2a80"],
    [0.42, "#74409a"],
    [0.6, "#c05a8e"],
    [0.76, "#f0867a"],
    [0.9, "#ffb87a"],
    [1, "#ffe0a8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(2381, 34, [0, 0, 600, 290], ["#fff3d0", "#ffe0c8", "#d8d0ff"], { rMax: 1.8, sparkle: 0.3, sparkleR: 6, oMin: 0.35, oMax: 0.9 }));
  // low setting sun
  s.add(s.halo(430, 620, 260, "#ffe0a0", 0.7, 0.34));
  s.add(`<circle cx="430" cy="620" r="58" fill="${s.radAt([[0, "#fffbe8"], [0.5, "#ffe6a0"], [1, "#ffb86a"]], 430, 620, 66)}" filter="${s.glow(12, 2)}"/>`);
  s.add(lightShaft(s, [[430, 620], [140, 260], [30, 300]], "#ffe0b0", 0.12, 18));
  // high clouds lit pink
  s.add(
    cloud(110, 204, 190, "#d888b8", 0.5),
    cloud(500, 264, 170, "#e898b0", 0.55),
    cloud(310, 152, 150, "#c07ab8", 0.45),
    cloud(560, 430, 150, "#f4a0a0", 0.6),
    cloud(54, 452, 150, "#e890a8", 0.55),
  );
  s.add(gull(362, 132, 0.5, "#3a2a66", 0.55, 3), gull(398, 118, 0.36, "#3a2a66", 0.5, 3), gull(190, 90, 0.38, "#3a2a66", 0.45, 3));

  // distant hills & cloud sea
  s.add(ridge([[0, 712], [100, 690], [220, 706], [340, 684], [470, 704], [600, 690]], "#5a3a7e", 820, { opacity: 0.9 }));
  s.add(waveBand(704, 14, 220, "#e88a96", 0.6, 820, { opacity: 0.55, step: 20 }));
  s.add(waveBand(730, 16, 260, "#f6a68c", 2.1, 820, { opacity: 0.7, step: 20 }));
  s.add(waveBand(758, 14, 200, "#ffc89a", 4, 820, { opacity: 0.85, step: 20 }));
  s.add(waveBand(788, 12, 240, "#ffe4b8", 1.2, 820, { opacity: 0.95, step: 20 }));
  // wispy cloud bank puffs at bottom corners
  s.add(
    cloud(60, 800, 260, "#f6b0a8", 0.85),
    cloud(560, 802, 260, "#ffd8b0", 0.85),
    cloud(300, 810, 300, "#ffe8c4", 0.8),
  );

  // glow behind balloon cluster
  s.add(s.halo(300, 320, 280, "#ffe0b0", 0.5, 0.38));

  // ---- strings from basket rim up to balloons ----
  const strCol = "#ffe6bc";
  const string = (d: string, w = 3) => strokePath(d, "#5a303a", w + 2, 'opacity="0.35"') + strokePath(d, strCol, w);
  s.add(
    string("M232 522 C210 470 190 430 190 386", 3.2),
    string("M268 522 C264 400 250 320 252 252", 3.2),
    string("M304 520 C300 420 300 380 302 342", 3.4),
    string("M342 520 C360 420 374 300 382 242", 3.2),
    string("M368 524 C394 480 408 420 410 380", 3.2),
    // ribbon tails on balloons
    ribbon("M196 370 C176 392 190 416 168 438 C154 452 162 466 150 478", "#ff9fb8", 7, "#ffe0e8", 0.9),
    ribbon("M404 362 C426 386 410 406 430 428", "#ffd166", 7, "#fff3cf", 0.9),
    ribbon("M250 240 C232 224 242 202 228 188", "#8fe0d8", 6, "#e0fffa", 0.9),
  );

  // ---- glowing paper envelope balloons ----
  const envBalloon = (x: number, y: number, w: number, rot: number, c1: string, c2: string, line: string, seal: string): string => {
    const h = w * 0.72;
    const hw = w / 2;
    const hh = h / 2;
    const g = s.lin([[0, c1], [0.55, c2], [1, c2]]);
    return (
      `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">` +
      `<rect x="${f(-hw)}" y="${f(-hh)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.09)}" fill="${g}"/>` +
      `<rect x="${f(-hw)}" y="${f(-hh)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.09)}" fill="${s.radAt([[0, "#ffffff", 0.35], [0.6, "#ffffff", 0], [1, "#c0605a", 0.18]], 0, -hh * 0.3, hw * 1.3)}"/>` +
      `<path d="M${f(-hw + w * 0.04)} ${f(-hh + h * 0.05)} L0 ${f(hh * 0.16)} L${f(hw - w * 0.04)} ${f(-hh + h * 0.05)}" fill="none" stroke="${line}" stroke-width="${f(Math.max(2.4, w * 0.045))}" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>` +
      `<path d="M${f(-hw + w * 0.04)} ${f(hh - h * 0.06)} L${f(-w * 0.08)} ${f(h * 0.14)} M${f(hw - w * 0.04)} ${f(hh - h * 0.06)} L${f(w * 0.08)} ${f(h * 0.14)}" fill="none" stroke="${line}" stroke-width="${f(Math.max(2, w * 0.035))}" stroke-linecap="round" opacity="0.4"/>` +
      `<rect x="${f(hw - w * 0.26)}" y="${f(-hh + h * 0.12)}" width="${f(w * 0.15)}" height="${f(w * 0.17)}" rx="${f(w * 0.02)}" fill="#fffaf0" stroke="${line}" stroke-width="${f(Math.max(1.4, w * 0.02))}" opacity="0.9"/>` +
      star5(w * 0.325, -h * 0.19, w * 0.045, seal, 0.9, -90) +
      heart(0, hh * 0.14, w * 0.15, seal) +
      `<circle cx="${f(-hw * 0.56)}" cy="${f(-hh * 0.52)}" r="${f(w * 0.1)}" fill="#fff" opacity="0.5"/>` +
      `<path d="M${f(-hw + w * 0.12)} ${f(-hh + h * 0.14)} C${f(-hw + w * 0.2)} ${f(-hh + h * 0.34)} ${f(-hw + w * 0.16)} ${f(hh * 0.3)} ${f(-hw + w * 0.22)} ${f(hh * 0.62)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(2, w * 0.035))}" stroke-linecap="round" opacity="0.45"/>` +
      // little knot at bottom
      `<circle cx="0" cy="${f(hh + 2)}" r="${f(Math.max(3, w * 0.035))}" fill="${line}"/>` +
      `</g>`
    );
  };
  // halos under balloons
  s.add(
    s.halo(302, 300, 150, "#ffd8a0", 0.55, 0.4),
    s.halo(196, 356, 100, "#ffc8d8", 0.45, 0.4),
    s.halo(414, 344, 110, "#fff0b8", 0.5, 0.4),
    s.halo(250, 222, 96, "#c8f0ff", 0.42, 0.4),
    s.halo(380, 214, 100, "#ffd0e0", 0.45, 0.4),
  );
  // back balloons
  s.add(
    envBalloon(250, 214, 96, 8, "#d8f6ff", "#9fe0e8", "#4a8aa0", "#e85a5a"),
    envBalloon(382, 206, 104, -7, "#fff0d0", "#ffd0b8", "#b87a5a", "#e85a5a"),
    envBalloon(190, 350, 112, -16, "#ffe6ee", "#ffb8cc", "#c06880", "#c8445a"),
  );
  // main large central envelope balloon
  s.add(
    envBalloon(302, 306, 152, -4, "#fffbe8", "#ffe0a8", "#b8804a", "#e85a4a"),
    envBalloon(418, 340, 122, 11, "#fff3d8", "#ffc8a0", "#b8704a", "#d84a4a"),
  );
  // envelope flap highlight & heart shine on main balloon
  s.add(
    `<path d="M232 250 C250 232 292 226 322 236" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.65"/>`,
    sparkle(236, 296, 8, "#fff6dc", 0.95, 12), sparkle(372, 282, 7, "#fff6dc", 0.9, -10), sparkle(168, 322, 6, "#fff3d0", 0.85), sparkle(456, 318, 6, "#fff3d0", 0.85),
  );

  // ---- wicker basket ----
  s.add(
    s.halo(300, 590, 120, "#ffd8a0", 0.35, 0.42),
    // suspension ropes down to basket rim
    string("M230 518 L256 470 M370 520 L344 470 M300 518 L300 462", 2.6),
    // basket body
    `<path d="M246 540 L360 540 L344 636 C342 648 330 654 316 654 L288 654 C274 654 262 648 260 636 Z" fill="${s.linAt([[0, "#f4bc70"], [0.35, "#d8944a"], [0.72, "#a8642e"], [1, "#6e3e1e"]], 250, 536, 360, 652)}"/>`,
    `<path d="M342 540 L360 540 L344 636 C342 648 330 654 316 654 L304 654 C322 644 336 606 342 540 Z" fill="#4a2616" opacity="0.3"/>`,
    ...[558, 578, 598, 618].map((yy, i) => `<path d="M${250 - i * 2} ${yy} C290 ${yy + 12} 320 ${yy + 12} ${354 + i * 2} ${yy}" fill="none" stroke="${i % 2 ? "#ffe6b0" : "#7a4220"}" stroke-width="5" opacity="${i % 2 ? 0.5 : 0.55}"/>`),
    `<path d="M266 542 C270 584 274 622 282 650 M288 542 C290 586 290 622 292 652 M312 542 C312 586 312 622 310 652 M336 542 C334 586 330 622 322 650" fill="none" stroke="#7a4220" stroke-width="4" opacity="0.55"/>`,
    `<path d="M258 566 L278 578 M276 566 L294 578 M302 566 L316 578 M326 566 L340 578 M262 606 L280 616 M286 606 L300 618 M314 606 L326 618 M334 606 L344 614" stroke="#ffe6b0" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`,
    // brass corner brackets & plaque
    `<path d="M240 536 L262 536 L262 572 C252 564 244 552 240 536 Z" fill="#f0c060"/>`,
    `<path d="M366 536 L344 536 L344 572 C354 564 362 552 366 536 Z" fill="#f0c060"/>`,
    rivet(250, 546, 2.8, "#8a5622"), rivet(356, 546, 2.8, "#8a5622"),
    `<rect x="284" y="592" width="38" height="26" rx="7" fill="#f0c060" opacity="0.9"/>`,
    heart(303, 604, 7.5, "#b8622a", 'opacity="0.85"'),
    // glowing envelopes tucked in basket
    s.halo(264, 506, 56, "#ffe9b8", 0.55, 0.4),
    s.halo(330, 498, 56, "#ffe9b8", 0.55, 0.4),
    `<g transform="translate(262 504) rotate(-16)">` +
      `<rect x="-34" y="-25" width="68" height="48" rx="6" fill="${s.lin([[0, "#fffce8"], [1, "#ffe2a8"]])}" stroke="#c8904a" stroke-width="3"/>` +
      `<path d="M-32 -23 L0 2 L32 -23" fill="none" stroke="#c8904a" stroke-width="3" stroke-linejoin="round"/>` +
      heart(0, 8, 9, "#e85a4a") +
      `</g>`,
    `<g transform="translate(330 498) rotate(12)">` +
      `<rect x="-36" y="-26" width="72" height="50" rx="6" fill="${s.lin([[0, "#fff6ec"], [1, "#ffc8c8"]])}" stroke="#c07878" stroke-width="3"/>` +
      `<path d="M-34 -24 L0 4 L34 -24" fill="none" stroke="#c07878" stroke-width="3" stroke-linejoin="round"/>` +
      `<rect x="16" y="-22" width="13" height="15" rx="2" fill="#fffaf0" stroke="#c07878" stroke-width="2"/>` +
      heart(0, 10, 9, "#c8445a") +
      `</g>`,
    `<g transform="translate(296 508) rotate(0)">` +
      `<rect x="-26" y="-22" width="52" height="40" rx="5" fill="#fffbe8" stroke="#c89a5a" stroke-width="3"/>` +
      `<path d="M-24 -20 L0 0 L24 -20" fill="none" stroke="#c89a5a" stroke-width="3" stroke-linejoin="round"/>` +
      star5(0, 6, 8, "#f0b040") +
      `</g>`,
    // braided rim in front
    `<rect x="236" y="524" width="130" height="24" rx="12" fill="${s.linAt([[0, "#ffe0a0"], [0.5, "#d4944c"], [1, "#8a5028"]], 236, 524, 366, 548)}"/>`,
    ...Array.from({ length: 13 }, (_, i) => `<ellipse cx="${248 + i * 9.6}" cy="536" rx="4.6" ry="7" fill="none" stroke="#6e3e1e" stroke-width="2.4" opacity="0.55"/>`),
    `<rect x="244" y="522" width="114" height="5" rx="2.5" fill="#fff3cf" opacity="0.55"/>`,
    // suspension ring
    `<path d="M270 522 C276 506 324 506 330 522" fill="none" stroke="#c8883a" stroke-width="6" stroke-linecap="round"/>`,
    `<circle cx="300" cy="506" r="8" fill="#f0c060"/><circle cx="297.6" cy="503.6" r="2.8" fill="#fff3cf"/>`,
  );

  // ---- loose flying letters & sparkles ----
  const loose: Array<[number, number, number, number, string, string, string]> = [
    [104, 286, 52, -18, "#fff6e0", "#d89a6a", "#e85a5a"],
    [498, 180, 56, 16, "#fff0e8", "#c88a8a", "#d84a5a"],
    [142, 548, 54, -12, "#fffbe8", "#c8a070", "#e85a4a"],
    [496, 502, 52, 20, "#fff3dc", "#c89a6a", "#d84a4a"],
    [420, 604, 44, -8, "#fff6e0", "#d09a7a", "#e8705a"],
    [86, 420, 38, 14, "#fff0f4", "#c88a9a", "#c8445a"],
    [536, 388, 36, -14, "#fff8e8", "#c8a070", "#e85a4a"],
  ];
  for (const [ex, ey, ew, erot, efill, eline, eseal] of loose) {
    s.add(
      s.halo(ex, ey, ew * 0.95, "#ffe2a8", 0.45, 0.4),
      envelope(ex, ey, ew, efill, eline, erot, eseal),
      sparkle(ex + ew * 0.55, ey - ew * 0.5, 5, "#fff6dc", 0.9, 12),
    );
  }
  // little glow trails & hearts
  s.add(
    ribbon("M96 302 C72 318 76 344 54 360", "#ffc8d8", 4, "#fff0f4", 0.55),
    ribbon("M512 196 C534 210 532 236 556 250", "#ffe2a0", 4, "#fff8e0", 0.55),
    ribbon("M132 566 C110 582 114 606 92 622", "#ffc8d8", 4, "#fff0f4", 0.55),
    heart(490, 592, 10, "#ffb0c0", 'opacity="0.85"'),
    heart(136, 476, 8, "#ffd0d8", 'opacity="0.8"'),
    heart(560, 326, 8, "#ffe2a0", 'opacity="0.85"'),
    sparkle(198, 470, 8, "#fff6dc", 0.95, 12), sparkle(406, 462, 8, "#ffe9b8", 0.9, -8), sparkle(330, 424, 6, "#fff6dc", 0.85),
    sparkle(60, 250, 6, "#ffe9c8", 0.8), sparkle(566, 566, 6, "#fff6dc", 0.8),
  );
  // distant birds
  s.add(gull(474, 444, 0.42, "#4a2e66", 0.55, 3), gull(506, 430, 0.3, "#4a2e66", 0.5, 3));
  s.add(dust(2382, 26, [80, 640], [520, 200], 130, ["#fff3d0", "#ffd0a8", "#ffc8d8"], { rMax: 2.6, sparkle: 0.35, oMin: 0.35, oMax: 0.9 }));
  s.vignette(0.34, "#180e3a");
}

/* ================================================================== */
/* 239 — The Robot Gardener                                            */
/* ================================================================== */

export function card239(s: Scene): void {
  const sky = s.lin([
    [0, "#4d9fda"],
    [0.3, "#7ec8ea"],
    [0.58, "#b4e4e6"],
    [0.8, "#e0f4d4"],
    [1, "#fbf6c8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun upper-right
  s.add(s.halo(498, 104, 200, "#fff4c8", 0.78, 0.32));
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + 0.3;
    s.add(`<path d="M${f(498 + Math.cos(a) * 56)} ${f(104 + Math.sin(a) * 56)} L${f(498 + Math.cos(a - 0.045) * 160)} ${f(104 + Math.sin(a - 0.045) * 160)} L${f(498 + Math.cos(a + 0.045) * 160)} ${f(104 + Math.sin(a + 0.045) * 160)} Z" fill="#fff6d4" opacity="0.22"/>`);
  }
  s.add(`<circle cx="498" cy="104" r="42" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 498, 104, 48)}" filter="${s.glow(9, 2)}"/>`);
  s.add(
    cloud(140, 130, 190, "#ffffff", 0.92),
    cloud(360, 82, 140, "#f6fdff", 0.82),
    cloud(64, 268, 140, "#f6fdf6", 0.75),
    cloud(566, 236, 130, "#f6fdf6", 0.75),
  );
  s.add(gull(252, 172, 0.5, "#5a7a8a", 0.5, 3), gull(288, 158, 0.36, "#5a7a8a", 0.45, 3));

  // distant hills & hedge
  s.add(ridge([[0, 590], [110, 554], [230, 576], [350, 548], [470, 572], [600, 554]], "#a4dc9a", 820, { opacity: 0.92 }));
  s.add(ridge([[0, 630], [130, 604], [260, 622], [400, 598], [530, 620], [600, 610]], "#78c684", 820));
  s.add(
    foliageCluster(32, 636, 48, ["#4aa868", "#62bc78", "#34925e"], 2390, 9),
    foliageCluster(148, 642, 38, ["#4aa868", "#62bc78", "#34925e"], 2391, 8),
    foliageCluster(426, 642, 42, ["#4aa868", "#62bc78", "#34925e"], 2392, 9),
    foliageCluster(578, 644, 46, ["#4aa868", "#62bc78", "#34925e"], 2393, 9),
  );
  // sunny lawn
  s.add(ridge([[0, 696], [120, 672], [260, 686], [400, 664], [540, 682], [600, 676]], s.linAt([[0, "#7ccc6e"], [0.42, "#4fa864"], [1, "#257450"]], 0, 668, 0, 800), 820));

  // sunflower head helper
  const sunflowerHead = (x: number, y: number, r: number, rot: number, face = "#ffd166", face2 = "#f2a83a", center = "#8a4e2a", centerHi = "#b8703a"): string => {
    let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
    for (let i = 0; i < 16; i++) {
      g += `<ellipse cx="0" cy="${f(-r * 0.76)}" rx="${f(r * 0.2)}" ry="${f(r * 0.44)}" fill="${i % 2 ? face : face2}" transform="rotate(${f(i * 22.5)})"/>`;
    }
    for (let i = 0; i < 12; i++) {
      g += `<ellipse cx="0" cy="${f(-r * 0.62)}" rx="${f(r * 0.18)}" ry="${f(r * 0.35)}" fill="${face}" transform="rotate(${f(i * 30 + 15)})"/>`;
    }
    g += `<circle r="${f(r * 0.48)}" fill="${center}"/><circle r="${f(r * 0.36)}" fill="${centerHi}" opacity="0.5"/>`;
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4;
      const rr = (((i % 3) + 1) / 4) * r * 0.36;
      g += `<circle cx="${f(Math.cos(a) * rr)}" cy="${f(Math.sin(a) * rr)}" r="${f(Math.max(1.4, r * 0.045))}" fill="${center}" opacity="0.65"/>`;
    }
    g += `<path d="M${f(-r * 0.28)} ${f(-r * 0.34)} A${f(r * 0.44)} ${f(r * 0.44)} 0 0 1 ${f(r * 0.02)} ${f(-r * 0.44)}" fill="none" stroke="#ffe6b0" stroke-width="${f(r * 0.06)}" stroke-linecap="round" opacity="0.5"/>`;
    g += `</g>`;
    return g;
  };

  // ---- background sunflowers ----
  const stemL1 = "M52 806 C64 700 46 606 76 500";
  const stemL2 = "M152 806 C160 700 174 560 166 366";
  const stemR1 = "M556 806 C566 700 550 590 540 478";
  const stemR2 = "M486 806 C492 700 478 540 462 360";
  s.add(
    `<path d="${stemL2}" fill="none" stroke="#3a8a4e" stroke-width="10" stroke-linecap="round"/>`,
    leaf(164, 600, 52, -140, "#4aa45e", "#a8e8b0"), leaf(168, 520, 48, -34, "#3f965a", "#a8e8b0"), leaf(166, 690, 44, 160, "#3f965a", "#a8e8b0"),
    `<path d="${stemR2}" fill="none" stroke="#3a8a4e" stroke-width="9" stroke-linecap="round"/>`,
    leaf(480, 592, 50, -42, "#4aa45e", "#a8e8b0"), leaf(476, 500, 46, 148, "#3f965a", "#a8e8b0"),
    `<path d="${stemL1}" fill="none" stroke="#3f9052" stroke-width="12" stroke-linecap="round"/>`,
    leaf(60, 690, 58, -148, "#4aa85e", "#a8e8b0"), leaf(62, 596, 54, -30, "#3f965a", "#a8e8b0"), leaf(64, 768, 48, 162, "#3f965a", "#a8e8b0"),
    `<path d="${stemR1}" fill="none" stroke="#3f9052" stroke-width="12" stroke-linecap="round"/>`,
    leaf(550, 700, 58, -36, "#4aa85e", "#a8e8b0"), leaf(552, 606, 54, 150, "#3f965a", "#a8e8b0"), leaf(548, 772, 46, 18, "#3f965a", "#a8e8b0"),
    sunflowerHead(166, 350, 46, 10, "#ffd166", "#f0a83a"),
    sunflowerHead(462, 344, 44, -12, "#ffd166", "#f0a83a"),
    sunflowerHead(76, 486, 62, -6, "#ffd166", "#f2a83a"),
    sunflowerHead(540, 464, 60, 8, "#ffd166", "#f2a83a"),
  );
  // a little bird perched on right sunflower
  s.add(perchBird(s, 504, 414, 0.62, "#8fe0d4", "#e8fff4", "#3fa8a0", "#f2a03a", { flip: -1, tuft: "#3fa8a0" }));

  // ---- ROBOT GARDENER ----
  s.add(s.halo(300, 540, 220, "#fff0c0", 0.32, 0.45));
  s.add(ellipse(304, 700, 102, 18, "#1c4a3a", 'opacity="0.45"'));
  const robotTeal = s.linAt([[0, "#7fe0d4"], [0.3, "#3fa8a4"], [0.68, "#237c86"], [1, "#124c60"]], 220, 380, 390, 680);
  const robotTealD = s.linAt([[0, "#2e8a8e"], [1, "#0f4254"]], 220, 420, 390, 680);
  const brass = s.linAt([[0, "#fff0b4"], [0.35, "#eec05e"], [0.72, "#c48436"], [1, "#84501e"]], 180, 380, 420, 690);
  const cream = s.linAt([[0, "#fffbe8"], [0.55, "#ffecc8"], [1, "#e8c898"]], 250, 480, 350, 610);

  // legs & boots
  s.add(
    `<rect x="264" y="616" width="24" height="72" rx="11" fill="${robotTealD}"/>`,
    `<rect x="320" y="616" width="24" height="72" rx="11" fill="${robotTealD}"/>`,
    `<rect x="262" y="644" width="28" height="10" rx="5" fill="${brass}"/><rect x="318" y="644" width="28" height="10" rx="5" fill="${brass}"/>`,
    `<ellipse cx="272" cy="690" rx="26" ry="13" fill="${brass}"/><ellipse cx="336" cy="690" rx="26" ry="13" fill="${brass}"/>`,
    `<path d="M252 688 C262 680 284 680 294 688" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M316 688 C326 680 348 680 358 688" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    // raised waving arm (right)
    `<path d="M358 524 C390 526 408 514 414 492" fill="none" stroke="#6a3a1c" stroke-width="30" stroke-linecap="round"/>`,
    `<path d="M358 524 C390 526 408 514 414 492" fill="none" stroke="${robotTeal}" stroke-width="24" stroke-linecap="round"/>`,
    `<path d="M368 518 C388 518 400 510 406 496" fill="none" stroke="#b8f4ec" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
    `<circle cx="386" cy="526" r="13" fill="${brass}"/><circle cx="386" cy="526" r="5" fill="#8a5622"/>`,
    // waving hand
    `<g transform="translate(418 480) rotate(16)">` +
      `<ellipse cx="0" cy="0" rx="16" ry="18" fill="${brass}"/>` +
      `<rect x="-13" y="-36" width="10" height="26" rx="5" fill="${brass}"/><rect x="-1" y="-40" width="10" height="28" rx="5" fill="${brass}"/><rect x="11" y="-34" width="10" height="24" rx="5" fill="${brass}"/>` +
      `<ellipse cx="-18" cy="2" rx="8" ry="11" fill="${brass}" transform="rotate(-30 -18 2)"/>` +
      `<circle cx="0" cy="-2" r="7" fill="#fff3cf" opacity="0.35"/>` +
      `</g>`,
    `<path d="M436 446 C442 436 444 426 442 416 M452 454 C460 446 464 438 464 428 M424 438 C426 428 428 420 426 412" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
    // shoulder joints
    `<circle cx="246" cy="520" r="15" fill="${brass}"/><circle cx="246" cy="520" r="6" fill="#8a5622"/>`,
    `<circle cx="356" cy="520" r="15" fill="${brass}"/><circle cx="356" cy="520" r="6" fill="#8a5622"/>`,
  );

  // ---- watering can (tilted, left) ----
  const canG = [
    `<g transform="translate(178 548) rotate(-26)">`,
    `<path d="M40 -14 C92 -24 94 28 40 20" fill="none" stroke="#6a3a1c" stroke-width="18" stroke-linecap="round"/>`,
    `<path d="M40 -14 C92 -24 94 28 40 20" fill="none" stroke="${brass}" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M-38 12 L-100 -32" stroke="#0f4458" stroke-width="22" stroke-linecap="round"/>`,
    `<path d="M-38 12 L-100 -32" stroke="${robotTeal}" stroke-width="15" stroke-linecap="round"/>`,
    `<path d="M-44 4 L-96 -32" stroke="#b8f4ec" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M-46 -34 L44 -34 L40 34 C28 42 -28 42 -40 34 Z" fill="${robotTeal}"/>`,
    `<path d="M-46 -34 L44 -34 L42 -20 L-44 -20 Z" fill="${brass}"/>`,
    `<path d="M-40 26 C-26 34 26 34 40 26 L40 34 C28 42 -28 42 -40 34 Z" fill="${brass}"/>`,
    `<ellipse cx="-6" cy="-34" rx="34" ry="9" fill="#c48436"/>`,
    `<ellipse cx="-6" cy="-34" rx="27" ry="6" fill="#124c60"/>`,
    `<ellipse cx="-6" cy="-33" rx="24" ry="4.6" fill="#8fe0f4"/>`,
    `<path d="M-24 -8 C-28 4 -24 18 -14 26" fill="none" stroke="#b8f4ec" stroke-width="6" stroke-linecap="round" opacity="0.45"/>`,
    flowerHead(8, 4, 13, "#fff3dc", "#ffd166", 6, 8),
    leaf(-2, 16, 14, 140, "#9fe0c8", "#e8fff4"),
    `<path d="M-44 -18 L42 -18 M-40 18 L40 18" stroke="#fff3cf" stroke-width="3" opacity="0.5"/>`,
    rivet(-30, -6, 2.8, "#8a5622"), rivet(30, -6, 2.8, "#8a5622"),
    `<g transform="translate(-104 -36) rotate(-36)"><ellipse rx="18" ry="10" fill="#f0c060"/><ellipse rx="14" ry="7" fill="#e0a84c"/><circle cx="-6" cy="-1" r="1.8" fill="#7a4420"/><circle cx="0" cy="-2.5" r="1.8" fill="#7a4420"/><circle cx="6" cy="-1" r="1.8" fill="#7a4420"/><circle cx="-3" cy="3" r="1.8" fill="#7a4420"/><circle cx="3" cy="3" r="1.8" fill="#7a4420"/></g>`,
    `</g>`,
  ].join("");
  s.add(canG);

  // robot arm holding the can handle
  s.add(
    `<path d="M246 518 C224 500 218 512 236 522" fill="none" stroke="#6a3a1c" stroke-width="26" stroke-linecap="round"/>`,
    `<path d="M246 518 C224 500 218 512 236 522" fill="none" stroke="${robotTeal}" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M240 512 C228 504 224 508 228 514" fill="none" stroke="#b8f4ec" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    `<circle cx="238" cy="523" r="12" fill="${brass}"/><circle cx="238" cy="523" r="4.6" fill="#8a5622"/>`,
  );

  // ---- water stream from rose (global ~ (72, 566)) ----
  s.add(
    s.halo(114, 664, 96, "#bff0ff", 0.45, 0.42),
    `<path d="M74 572 C58 612 70 652 106 682" fill="none" stroke="#bfeeff" stroke-width="6" stroke-linecap="round" stroke-dasharray="16 10" opacity="0.85"/>`,
    `<path d="M78 574 C82 614 98 650 132 678" fill="none" stroke="#d8f8ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="12 10" opacity="0.85"/>`,
    `<path d="M82 574 C98 610 118 642 154 668" fill="none" stroke="#a8e4ff" stroke-width="4.6" stroke-linecap="round" stroke-dasharray="10 9" opacity="0.8"/>`,
    // teardrops
    ...[
      [64, 596, 0.9, -24], [82, 610, 1.1, -8], [58, 624, 0.8, -30], [94, 632, 0.95, 6],
      [78, 646, 0.85, -12], [114, 652, 1.0, 12], [94, 664, 0.8, -6], [132, 662, 0.8, 16],
      [112, 674, 0.7, 4], [148, 676, 0.7, 18], [62, 650, 0.7, -22], [130, 682, 0.65, 10],
    ].map(
      ([dx, dy, ds, dr]) =>
        `<g transform="translate(${dx} ${dy}) rotate(${dr}) scale(${ds})"><path d="M0 -9 C5 -2 7 2 7 5 C7 10 2 12 -2 12 C-7 12 -11 9 -7 2 Z" fill="#a8e4ff"/><circle cx="-3" cy="5" r="2" fill="#fff" opacity="0.8"/></g>`,
    ),
    // puddle on lawn
    `<ellipse cx="124" cy="706" rx="66" ry="13" fill="#8fdcf4" opacity="0.75"/>`,
    `<ellipse cx="124" cy="704" rx="50" ry="8" fill="#d8f8ff" opacity="0.7"/>`,
    `<ellipse cx="108" cy="702" rx="20" ry="3.4" fill="#fff" opacity="0.7"/>`,
    `<ellipse cx="124" cy="706" rx="74" ry="16" fill="none" stroke="#d8f8ff" stroke-width="2.4" opacity="0.55"/>`,
  );

  // ---- robot body + apron ----
  s.add(
    // body
    `<ellipse cx="302" cy="560" rx="66" ry="68" fill="#5a3218" opacity="0.22"/>`,
    `<ellipse cx="300" cy="554" rx="66" ry="68" fill="${robotTeal}"/>`,
    `<path d="M254 520 C268 486 332 486 346 520" fill="none" stroke="${brass}" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M246 592 C262 624 338 624 354 592" fill="none" stroke="${brass}" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M258 506 C272 494 288 490 302 490" fill="none" stroke="#b8f4ec" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    // cream apron
    `<path d="M268 500 L332 500 L344 590 C326 606 274 606 256 590 Z" fill="${cream}"/>`,
    `<path d="M268 500 L332 500 L334 514 L266 514 Z" fill="#ffd166"/>`,
    `<path d="M274 512 L274 596 M326 512 L326 596" stroke="#e0b888" stroke-width="2.4" stroke-dasharray="5 6" opacity="0.8"/>`,
    `<circle cx="270" cy="506" r="5.4" fill="${brass}"/><circle cx="330" cy="506" r="5.4" fill="${brass}"/>`,
    // daisy painted on apron
    flowerHead(294, 552, 18, "#ffffff", "#ffd166", 6, 6),
    leaf(278, 572, 20, 150, "#5fb07a", "#b8f0c8"), leaf(310, 574, 20, 26, "#5fb07a", "#b8f0c8"),
    // apron pocket with trowel
    `<path d="M302 568 L332 566 L330 596 L300 598 Z" fill="#f2d8a8" stroke="#d0a878" stroke-width="2.4"/>`,
    `<path d="M318 566 L322 544 L330 546 L326 570 Z" fill="${brass}"/><path d="M320 546 L310 530 C314 528 322 530 326 536 Z" fill="#f0c060"/>`,
    // rivets & bolts on body
    rivet(248, 556, 3.2, "#8a5622"), rivet(354, 556, 3.2, "#8a5622"), rivet(260, 608, 3, "#8a5622"), rivet(342, 608, 3, "#8a5622"),
    // neck
    `<rect x="282" y="478" width="40" height="24" rx="10" fill="${brass}"/><path d="M290 488 L314 488 M290 496 L314 496" stroke="#8a5622" stroke-width="3" opacity="0.6"/>`,
  );

  // ---- head ----
  s.add(
    `<circle cx="252" cy="430" r="12" fill="${brass}"/><circle cx="252" cy="430" r="4.6" fill="#8a5622"/>`,
    `<circle cx="352" cy="430" r="12" fill="${brass}"/><circle cx="352" cy="430" r="4.6" fill="#8a5622"/>`,
    // antenna
    `<path d="M302 386 C294 368 312 356 304 340 C300 332 308 324 310 318" fill="none" stroke="#8a5622" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M302 386 C294 368 312 356 304 340 C300 332 308 324 310 318" fill="none" stroke="${brass}" stroke-width="6" stroke-linecap="round"/>`,
    leaf(298, 376, 26, -34, "#4faa6a", "#b8f0c4"), leaf(304, 372, 22, -150, "#3f965a", "#a8e8b0"),
    glowOrb(s, 310, 314, 9, "#ffd166", "#fffbe6", 0.5),
    // head shell
    `<circle cx="302" cy="430" r="52" fill="${s.radAt([[0, "#8fe8dc"], [0.4, "#3fa8a4"], [0.78, "#237c86"], [1, "#124c60"]], 284, 410, 78)}"/>`,
    `<path d="M262 452 C276 478 330 478 344 452" fill="none" stroke="${brass}" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M266 400 C278 386 300 380 318 382" fill="none" stroke="#b8f4ec" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    // face plate
    `<rect x="262" y="402" width="80" height="62" rx="27" fill="#0f3a46"/>`,
    `<rect x="262" y="402" width="80" height="62" rx="27" fill="${s.radAt([[0, "#1f5a64"], [1, "#0a2632"]], 290, 420, 54)}"/>`,
    // glowing eyes
    `<circle cx="284" cy="428" r="10.5" fill="#ffd166" filter="${s.glow(3, 2)}"/><circle cx="320" cy="428" r="10.5" fill="#ffd166" filter="${s.glow(3, 2)}"/>`,
    `<circle cx="286" cy="429" r="5" fill="#3a2214"/><circle cx="322" cy="429" r="5" fill="#3a2214"/>`,
    `<circle cx="284" cy="426" r="2.2" fill="#fff"/><circle cx="320" cy="426" r="2.2" fill="#fff"/>`,
    `<path d="M274 414 Q284 410 294 414 M310 414 Q320 410 330 414" fill="none" stroke="#ffe6a0" stroke-width="3" stroke-linecap="round"/>`,
    `<path d="M290 444 Q302 456 314 444" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>`,
    `<circle cx="272" cy="444" r="6" fill="#ff8a7a" opacity="0.55"/><circle cx="332" cy="444" r="6" fill="#ff8a7a" opacity="0.55"/>`,
    // rivets around shell
    rivet(260, 412, 2.8, "#8a5622"), rivet(344, 412, 2.8, "#8a5622"), rivet(302, 480, 2.8, "#8a5622"),
    // little top dome cap
    `<path d="M286 386 C288 372 316 372 318 386 Z" fill="${brass}"/><rect x="296" y="368" width="12" height="10" rx="5" fill="#f6d27a"/>`,
  );

  // butterfly perched on antenna
  s.add(
    `<g transform="translate(322 302) rotate(-12)">` +
      `<path d="M0 0 C-16 -26 -34 -20 -28 0 C-22 14 -8 10 0 0 Z" fill="#ff8fb4"/>` +
      `<path d="M0 0 C16 -26 34 -20 28 0 C22 14 8 10 0 0 Z" fill="#ffb0c8"/>` +
      `<circle cx="-17" cy="-9" r="5.5" fill="#ffe6a0" opacity="0.85"/><circle cx="17" cy="-9" r="5.5" fill="#ffe6a0" opacity="0.85"/>` +
      `<path d="M0 0 C-12 7 -20 22 -9 23 C-3 22 -1 11 0 0 Z" fill="#ffd166"/>` +
      `<path d="M0 0 C12 7 20 22 9 23 C3 22 1 11 0 0 Z" fill="#ffe08a"/>` +
      `<ellipse cx="0" cy="2" rx="2.6" ry="10" fill="#4a2a3a"/>` +
      `<path d="M-2 -8 Q-8 -17 -12 -15 M2 -8 Q8 -17 12 -15" fill="none" stroke="#4a2a3a" stroke-width="1.8" stroke-linecap="round"/>` +
      `<circle cx="-12" cy="-15" r="2" fill="#4a2a3a"/><circle cx="12" cy="-15" r="2" fill="#4a2a3a"/>` +
      `</g>`,
  );
  // bee inspecting the antenna with dotted loop
  s.add(
    `<path d="M232 398 C236 368 260 380 254 358" fill="none" stroke="#fff6dc" stroke-width="2.6" stroke-dasharray="3 7" stroke-linecap="round" opacity="0.85"/>`,
    `<g transform="translate(262 348) rotate(-18)">` +
      `<ellipse cx="-13" cy="-9" rx="13" ry="7.5" fill="#e8faff" opacity="0.8" transform="rotate(-26 -13 -9)"/><ellipse cx="13" cy="-9" rx="13" ry="7.5" fill="#e8faff" opacity="0.8" transform="rotate(26 13 -9)"/>` +
      `<ellipse cx="0" cy="0" rx="16" ry="11" fill="#ffd166"/><path d="M-6 -10 L-6 10 M2 -11 L2 11" stroke="#4a3218" stroke-width="3.6"/><circle cx="13" cy="-2" r="2.4" fill="#2a1a1a"/><circle cx="13.8" cy="-2.8" r="0.9" fill="#fff"/>` +
      `<path d="M-16 0 L-24 2" stroke="#4a3218" stroke-width="2.6" stroke-linecap="round"/>` +
      `</g>`,
  );

  // foreground flower bed & grass
  s.add(
    wildflower(38, 794, 76, 20, "#ff9fb8", "#fff0c4", "#1f6a4a", 6, -8),
    wildflower(190, 794, 58, 16, "#ffd166", "#e8933a", "#1f6a4a", 7, 6),
    wildflower(344, 806, 44, 13, "#c8b0ff", "#ffe08a", "#1f6a4a", 6, 4),
    wildflower(466, 796, 62, 17, "#fff3dc", "#ffd166", "#1f6a4a", 6, -5),
    wildflower(576, 794, 70, 18, "#ff9fb8", "#fff0c4", "#1f6a4a", 6, 5),
    grassTuft(20, 802, 46, "#1f6a4a"), grassTuft(120, 808, 34, "#2c8060"), grassTuft(250, 810, 32, "#2c8060"), grassTuft(400, 808, 34, "#1f6a4a"), grassTuft(520, 810, 30, "#2c8060"), grassTuft(588, 806, 40, "#1f6a4a"),
    // little mushrooms bottom-center
    `<g transform="translate(378 760)"><rect x="-4" y="-10" width="8" height="14" rx="3.4" fill="#fff0d8"/><path d="M-13 -9 C-12 -22 12 -22 13 -9 Z" fill="#e85a5a"/><circle cx="-4" cy="-14" r="2.6" fill="#fff6e8"/><circle cx="5" cy="-15" r="2.2" fill="#fff6e8"/></g>`,
    `<g transform="translate(398 768)"><rect x="-3.4" y="-8" width="7" height="12" rx="3" fill="#fff0d8"/><path d="M-10 -7 C-9 -17 9 -17 10 -7 Z" fill="#f0a84a"/></g>`,
  );
  s.add(dust(2394, 24, [40, 640], [540, 280], 140, ["#fff3c8", "#ffe08a", "#c8f4d8"], { rMax: 2.6, sparkle: 0.35, oMin: 0.35, oMax: 0.9 }));
  s.add(sparkle(212, 296, 7, "#fff6dc", 0.9, 12), sparkle(378, 330, 6, "#fff3d0", 0.85), sparkle(70, 604, 5, "#bff0ff", 0.85), sparkle(150, 612, 5, "#ffffff", 0.85));
  s.vignette(0.26, "#153a2a");
}

/* ================================================================== */
/* 240 — The Dream Projector                                           */
/* ================================================================== */

export function card240(s: Scene): void {
  const room = s.lin([
    [0, "#0e0c2c"],
    [0.28, "#1c1848"],
    [0.6, "#2e2058"],
    [0.85, "#3a2456"],
    [1, "#1c1234"],
  ]);
  s.add(`<rect width="600" height="800" fill="${room}"/>`);
  s.add(s.halo(420, 290, 330, "#5a7ad8", 0.3, 0.42));
  s.add(s.halo(250, 540, 240, "#ffb45a", 0.28, 0.42));
  // subtle wall stripes
  for (let i = 0; i < 12; i++) {
    s.add(`<rect x="${i * 54 - 6}" y="0" width="22" height="706" fill="#ffffff" opacity="0.025"/>`);
  }

  // arched window upper-left (night sky)
  const wSky = s.lin([[0, "#0a1444"], [0.6, "#1a2a6e"], [1, "#3a3a86"]]);
  const wClip = s.clipRaw('<path d="M50 204 L50 126 A38 38 0 0 1 126 126 L126 204 Z"/>');
  s.add(
    `<path d="M38 206 L38 124 A50 50 0 0 1 138 124 L138 206 Z" fill="#b8845a"/>`,
    `<path d="M38 206 L38 124 A50 50 0 0 1 138 124 L138 206 Z" fill="none" stroke="#f0c890" stroke-width="4" opacity="0.7"/>`,
    `<path d="M50 204 L50 126 A38 38 0 0 1 126 126 L126 204 Z" fill="${wSky}"/>`,
    `<g clip-path="${wClip}">` +
      starfield(2401, 14, [50, 88, 126, 204], ["#fff3d0", "#d8e0ff"], { rMin: 0.7, rMax: 1.7, sparkle: 0.3, sparkleR: 4.5 }) +
      crescent(106, 126, 14, "#fff0c4", -26) +
      cloud(74, 178, 56, "#3a3a88", 0.8) +
      `</g>`,
    `<path d="M88 88 L88 204 M50 162 L126 162" stroke="#d8a870" stroke-width="5"/>`,
    `<rect x="30" y="202" width="116" height="10" rx="4" fill="#d8a870"/>`,
  );

  // window light shaft onto floor
  s.add(lightShaft(s, [[80, 200], [130, 208], [300, 690], [150, 720]], "#8fa8ff", 0.12, 14));

  // string of glowing bulbs across top
  s.add(
    strokePath("M142 38 C266 92 420 92 602 42", "#231a3a", 4),
  );
  const bulbs: Array<[number, number, string]> = [
    [184, 62, "#ffd166"], [232, 76, "#ff9fb8"], [284, 86, "#8fe8dc"], [338, 90, "#ffd166"],
    [392, 88, "#ffb07a"], [444, 80, "#8fe8dc"], [494, 68, "#ffd166"], [542, 56, "#ff9fb8"],
  ];
  for (const [bx, by, bc] of bulbs) {
    s.add(
      s.halo(bx, by + 8, 26, bc, 0.5, 0.4),
      `<rect x="${bx - 4.4}" y="${by - 4}" width="8.8" height="9" rx="2" fill="#5a4a6a"/>`,
      `<ellipse cx="${bx}" cy="${by + 9}" rx="7.4" ry="9.4" fill="${bc}" filter="${s.glow(3, 2)}"/>`,
      `<circle cx="${bx - 2}" cy="${by + 5.4}" r="2.2" fill="#fff" opacity="0.75"/>`,
    );
  }
  // hanging paper stars & moon from ceiling
  s.add(
    strokePath("M78 0 L78 52", "#6a5a8a", 2.4), star5(78, 66, 15, "#ffe08a", 0.95, -90), star5(78, 66, 6.4, "#fff6d0", 0.9, -90),
    strokePath("M556 24 L556 94", "#6a5a8a", 2.4), star5(556, 108, 13, "#ffd0e0", 0.95, -90), star5(556, 108, 5.6, "#fff0f8", 0.9, -90),
    strokePath("M340 0 L340 28", "#6a5a8a", 2.2), `<circle cx="340" cy="36" r="8" fill="#8fe8dc" opacity="0.9"/>`,
  );

  // ---- floor, rug & cushions ----
  const floor = s.linAt([[0, "#4a2c4a"], [0.4, "#35203e"], [1, "#1c122c"]], 0, 694, 0, 800);
  s.add(
    `<path d="M0 700 C140 690 300 698 600 688 L600 800 L0 800 Z" fill="${floor}"/>`,
    `<path d="M0 700 C140 690 300 698 600 688" fill="none" stroke="#7a5674" stroke-width="4" opacity="0.55"/>`,
    `<path d="M0 736 C180 726 380 738 600 726 M0 770 C200 758 400 774 600 762" fill="none" stroke="#1a102c" stroke-width="4" opacity="0.5"/>`,
    // oval woven rug
    `<ellipse cx="336" cy="768" rx="242" ry="42" fill="#5a3a78" opacity="0.9"/>`,
    `<ellipse cx="336" cy="768" rx="214" ry="34" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="14 10" opacity="0.7"/>`,
    `<ellipse cx="336" cy="768" rx="176" ry="26" fill="#3e2a66" opacity="0.7"/>`,
    `<ellipse cx="336" cy="768" rx="120" ry="16" fill="none" stroke="#8fe8dc" stroke-width="3" opacity="0.5"/>`,
  );

  // ---- projected cloud screen ----
  const scrClip = s.clipRaw('<rect x="304" y="188" width="258" height="166" rx="28"/>');
  const projSky = s.linAt([[0, "#081c52"], [0.45, "#144a86"], [0.8, "#1c7896"], [1, "#2aa0a8"]], 0, 188, 0, 354);
  s.add(s.halo(432, 272, 190, "#8fe8ff", 0.35, 0.42));
  s.add(
    `<g clip-path="${scrClip}">` +
      `<rect x="304" y="188" width="258" height="166" fill="${projSky}"/>` +
      starfield(2402, 26, [304, 188, 562, 290], ["#fff3d0", "#bfefff", "#ffe2a8"], { rMin: 0.8, rMax: 2.2, sparkle: 0.35, sparkleR: 6 }) +
      s.halo(498, 236, 52, "#fff0c4", 0.6, 0.36) +
      crescent(498, 234, 25, "#fff6d0", -24) +
      cloud(344, 254, 88, "#3a78b8", 0.65) +
      cloud(424, 234, 70, "#4a88c0", 0.55) +
      // swirling dream ocean
      waveBand(280, 8, 120, "#3a9ec4", 0.4, 360, { step: 24, x0: 296, x1: 570 }) +
      waveBand(300, 8, 96, "#1f72a8", 2.2, 360, { step: 24, x0: 296, x1: 570 }) +
      waveBand(322, 7, 80, "#134e88", 4.0, 360, { step: 24, x0: 296, x1: 570 }) +
      waveBand(340, 6, 70, "#0c3a6e", 1.2, 360, { step: 24, x0: 296, x1: 570 }) +
      // star reflections & swirls
      sparkle(346, 312, 7, "#fff6d8", 0.9, 10), sparkle(448, 322, 6, "#ffe9a8", 0.85, -12), sparkle(530, 316, 8, "#fff6d8", 0.9, 8),
      star5(390, 330, 8, "#ffe08a", 0.9, -90), star5(490, 336, 6, "#bff4ff", 0.85, -90),
      `<path d="M332 292 C368 280 396 296 430 284 C462 272 492 288 538 278" fill="none" stroke="#8fe8e4" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`,
      `<path d="M350 314 C382 304 408 316 440 306 C472 296 504 310 540 302" fill="none" stroke="#d8fbff" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>`,
      // dreamy fish jumping / little sail boat
      paperBoat(372, 300, 0.5, -6, { light: "#fffaf0", mid: "#ffe2b8", shade: "#e8b488" }),
      fish(478, 268, 38, "#ffd166", "#f0a03a", { belly: "#fff3c8", flip: -1, rot: -12, opacity: 0.9 }),
      sparkle(416, 224, 6, "#ffffff", 0.9, 0), sparkle(546, 214, 5, "#ffe9b0", 0.85, 16),
      `</g>`,
  );
  // cloud-curtain frame around the projected screen
  s.add(
    cloud(326, 200, 118, "#e2d6ff", 0.92),
    cloud(430, 192, 150, "#f0e6ff", 0.85),
    cloud(552, 204, 112, "#d8ccff", 0.92),
    cloud(560, 264, 96, "#e8dcff", 0.85),
    cloud(556, 342, 122, "#d4c8f8", 0.95),
    cloud(454, 356, 146, "#e6daff", 0.9),
    cloud(324, 350, 126, "#dcd0fc", 0.95),
    cloud(296, 276, 92, "#e6daff", 0.85),
  );
  s.add(
    sparkle(590, 190, 8, "#fff6dc", 0.9, 12), sparkle(292, 372, 6, "#fff3d0", 0.85), sparkle(574, 356, 6, "#ffe9b8", 0.85),
  );

  // ---- projector beam ----
  const beamG = s.linAt([[0, "#fff3c4", 0.5], [0.5, "#ffe2a0", 0.22], [1, "#ffe2a0", 0.08]], 244, 520, 316, 270);
  s.add(
    `<path d="M244 506 L302 192 L306 352 L244 534 Z" fill="${beamG}" filter="${s.blur(7)}"/>`,
    `<path d="M246 512 L302 212 L304 332 L246 524 Z" fill="${s.linAt([[0, "#fff8dc", 0.32], [1, "#fff0c0", 0.04]], 246, 518, 306, 272)}"/>`,
    // dust & stars inside the beam
    dust(2403, 24, [252, 500], [450, 280], 46, ["#fff6d8", "#ffe9a8", "#bff4ff"], { rMax: 2.6, sparkle: 0.45, oMin: 0.45, oMax: 0.95 }),
    sparkle(280, 420, 7, "#fffbe8", 0.95, 14), sparkle(304, 360, 8, "#ffe9b0", 0.9, -10), sparkle(286, 300, 6, "#ffffff", 0.9, 8),
    star5(346, 308, 9, "#fff6dc", 0.95, -90), sparkle(330, 386, 6, "#ffe9b0", 0.9, 0), sparkle(364, 420, 5, "#bff4ff", 0.85),
  );

  // ---- vintage projector on crate ----
  s.add(
    // crate shadow
    ellipse(142, 730, 108, 16, "#0a0618", 'opacity="0.55"'),
    // crate
    `<rect x="60" y="612" width="150" height="108" rx="8" fill="${s.linAt([[0, "#a8643a"], [0.45, "#7a442a"], [1, "#4a2620"]], 60, 612, 210, 720)}"/>`,
    `<rect x="60" y="612" width="150" height="14" rx="5" fill="#d89456"/>`,
    `<path d="M76 630 L76 712 M138 630 L138 712 M196 630 L196 712" stroke="#4a2620" stroke-width="4" opacity="0.5"/>`,
    `<path d="M68 636 L202 636 M68 700 L202 700" stroke="#3a1c18" stroke-width="6" opacity="0.55"/>`,
    `<rect x="72" y="646" width="52" height="34" rx="5" fill="#5a3024" stroke="#c8883a" stroke-width="2.4"/><path d="M80 656 L116 656 M80 666 L108 666" stroke="#f0c080" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`,
    // projector feet
    `<rect x="96" y="598" width="18" height="16" rx="6" fill="#c8883a"/><rect x="176" y="598" width="18" height="16" rx="6" fill="#c8883a"/>`,
    // projector body
    `<rect x="88" y="528" width="118" height="76" rx="16" fill="${s.linAt([[0, "#62c4bc"], [0.35, "#2e8f96"], [0.75, "#1c6272"], [1, "#0f3c50"]], 88, 528, 206, 604)}"/>`,
    `<rect x="96" y="536" width="102" height="10" rx="5" fill="#b8f4ec" opacity="0.45"/>`,
    `<rect x="100" y="580" width="92" height="14" rx="6" fill="#f0c060" opacity="0.9"/>`,
    ...[0, 1, 2, 3].map((i) => `<rect x="${110 + i * 14}" y="558" width="8" height="14" rx="4" fill="#0f3c50" opacity="0.65"/>`),
    `<circle cx="186" cy="566" r="12" fill="#f0c060"/><circle cx="186" cy="566" r="5" fill="#7a4420"/>`,
    rivet(102, 588, 2.6, "#8a5622"), rivet(190, 588, 2.6, "#8a5622"),
    // crank on left side
    `<circle cx="88" cy="566" r="10" fill="#e8b054"/>`,
    `<path d="M88 566 L68 550" stroke="#c8883a" stroke-width="7" stroke-linecap="round"/>`,
    `<circle cx="66" cy="548" r="8" fill="#e8705a"/><circle cx="63.6" cy="545.6" r="2.6" fill="#ffd0c0"/>`,
    // vents & brass trim
    `<path d="M126 602 L172 602" stroke="#8a5622" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
  );
  // reels on top
  const reel = (cx: number, cy: number, r: number, rot: number) =>
    `<g transform="translate(${cx} ${cy}) rotate(${rot})">` +
    `<circle r="${r}" fill="#1c3a4a"/><circle r="${r - 4}" fill="#f0c060"/>` +
    `<circle r="${r - 10}" fill="#2a2638"/>` +
    [0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${f(Math.cos((a * Math.PI) / 180) * r * 0.56)}" cy="${f(Math.sin((a * Math.PI) / 180) * r * 0.56)}" r="${f(r * 0.18)}" fill="#f6e2b8"/>`).join("") +
    `<circle r="${r * 0.24}" fill="#f0c060"/><circle r="${r * 0.09}" fill="#7a4420"/>` +
    `<path d="M${f(-r * 0.7)} ${f(-r * 0.5)} A${f(r * 0.86)} ${f(r * 0.86)} 0 0 1 ${f(-r * 0.05)} ${f(-r * 0.86)}" fill="none" stroke="#fff3cf" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>` +
    `</g>`;
  s.add(
    // film strip between reels and body
    `<path d="M124 470 C146 500 164 486 184 506 C194 516 198 522 202 530" fill="none" stroke="#2a2238" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M124 470 C146 500 164 486 184 506 C194 516 198 522 202 530" fill="none" stroke="#f0c060" stroke-width="3" stroke-dasharray="4 6" opacity="0.8"/>`,
    `<rect x="104" y="506" width="60" height="24" rx="6" fill="#c8883a"/>`,
    reel(125, 468, 41, -12),
    reel(180, 494, 32, 18),
    `<path d="M148 560 C158 596 150 640 166 682 C176 706 196 720 214 730" fill="none" stroke="#2a2238" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M152 560 C162 596 154 640 170 682 C180 706 200 720 218 730" fill="none" stroke="#f0c060" stroke-width="3.4" stroke-dasharray="5 8" opacity="0.9"/>`,
    // lens barrel (angled up-right)
    `<g transform="translate(194 548) rotate(-24)">` +
      `<rect x="0" y="-15" width="34" height="30" rx="7" fill="${s.linAt([[0, "#ffe9a8"], [0.5, "#e8b054"], [1, "#a8642a"]], 0, -15, 0, 15)}"/>`,
      `<rect x="14" y="-18" width="10" height="36" rx="4" fill="#c8883a"/>`,
      `<path d="M34 -15 L52 -22 L52 22 L34 15 Z" fill="#d89a44"/>`,
      glowOrb(s, 54, 0, 12, "#fff0b8", "#fffdf0", 0.7),
      `</g>`,
    // lens flare rays
    `<path d="M258 494 L276 470 M266 512 L292 500 M256 528 L278 536" stroke="#fff3c4" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
  );

  // ---- cushions & kids watching ----
  // big beanbag back
  s.add(
    `<path d="M188 748 C176 692 228 652 300 654 C372 656 420 690 414 748 C360 768 250 768 188 748 Z" fill="${s.linAt([[0, "#ff8a9a"], [0.55, "#e0587a"], [1, "#a83868"]], 190, 650, 420, 760)}"/>`,
    `<path d="M236 672 C268 660 330 658 368 668" fill="none" stroke="#ffc0c8" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    // teal cushion left
    `<ellipse cx="222" cy="742" rx="92" ry="42" fill="${s.linAt([[0, "#5fc8c0"], [1, "#237c86"]], 140, 706, 300, 786)}"/>`,
    `<ellipse cx="222" cy="740" rx="74" ry="30" fill="none" stroke="#b8f4ec" stroke-width="4" stroke-dasharray="10 9" opacity="0.6"/>`,
    `<circle cx="222" cy="740" r="8" fill="#ffe08a"/>`,
    // plum cushion right
    `<ellipse cx="478" cy="748" rx="96" ry="44" fill="${s.linAt([[0, "#a884e8"], [1, "#5a3a9a"]], 390, 710, 570, 790)}"/>`,
    `<ellipse cx="478" cy="746" rx="78" ry="32" fill="none" stroke="#e0d0ff" stroke-width="4" stroke-dasharray="10 9" opacity="0.55"/>`,
    `<circle cx="478" cy="746" r="8" fill="#ffe08a"/>`,
    // small mustard pillow
    `<ellipse cx="566" cy="772" rx="58" ry="28" fill="#e8a84a"/>`,
    `<ellipse cx="566" cy="770" rx="42" ry="18" fill="none" stroke="#fff0c0" stroke-width="3.4" stroke-dasharray="8 8" opacity="0.65"/>`,
    // knitted blanket
    `<path d="M150 782 C190 760 260 766 310 784 C280 800 180 802 150 782 Z" fill="#8fa8e8" opacity="0.9"/>`,
    `<path d="M168 784 C200 770 250 774 292 786" fill="none" stroke="#e0e8ff" stroke-width="4" stroke-dasharray="7 6" opacity="0.7"/>`,
  );

  // kid 1 (left, curly hair, plush bear)
  s.add(
    `<g transform="translate(296 704)">` +
      // back/jammies body leaning right looking up
      `<path d="M-34 48 C-44 16 -30 -18 2 -22 C30 -24 46 2 44 44 Z" fill="#3f8eb8"/>`,
      `<path d="M-26 40 C-30 16 -18 -4 2 -8 C22 -10 34 8 34 38 Z" fill="#5fb0c8" opacity="0.55"/>`,
      ...Array.from({ length: 5 }, (_, i) => `<path d="M${-24 + i * 14} ${10 + (i % 2) * 8} L${-18 + i * 14} ${34 - (i % 2) * 6}" stroke="#fff3dc" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`),
      // arm holding plush bear
      `<path d="M28 8 C46 2 58 14 60 30" fill="none" stroke="#3f8eb8" stroke-width="17" stroke-linecap="round"/>`,
      `<circle cx="62" cy="34" r="9" fill="#ffd0a8"/>`,
      // plush bear
      `<g transform="translate(64 46) rotate(8)">` +
        `<circle cx="-10" cy="-16" r="7" fill="#d8944a"/><circle cx="10" cy="-16" r="7" fill="#d8944a"/>` +
        `<circle cx="0" cy="-4" r="16" fill="#e8a85a"/><circle cx="0" cy="2" r="7" fill="#fff0d8"/><circle cx="0" cy="0" r="2.6" fill="#4a2a20"/>` +
        `<circle cx="-5.6" cy="-7" r="2" fill="#2a1a1a"/><circle cx="5.6" cy="-7" r="2" fill="#2a1a1a"/>` +
        `<ellipse cx="0" cy="18" rx="13" ry="14" fill="#d8944a"/><ellipse cx="0" cy="20" rx="7" ry="8" fill="#fff0d8"/>` +
        `<ellipse cx="-10" cy="26" rx="7" ry="5" fill="#c8843a"/><ellipse cx="10" cy="26" rx="7" ry="5" fill="#c8843a"/>` +
        `</g>`,
      // head
      `<circle cx="10" cy="-44" r="27" fill="#c8783a"/>`,
      ...Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * 360 + 10;
        return `<circle cx="${f(10 + Math.cos((a * Math.PI) / 180) * 21)}" cy="${f(-44 + Math.sin((a * Math.PI) / 180) * 21)}" r="10" fill="${i % 2 ? "#a85e2c" : "#c8783a"}"/>`;
      }),
      `<circle cx="10" cy="-42" r="21" fill="#e8b078"/>`,
      `<circle cx="4" cy="-44" r="3" fill="#2a1a1a"/><circle cx="18" cy="-46" r="3" fill="#2a1a1a"/>` +
      `<circle cx="5" cy="-45" r="1" fill="#fff"/><circle cx="19" cy="-47" r="1" fill="#fff"/>`,
      `<circle cx="0" cy="-36" r="4.6" fill="#ff9a8a" opacity="0.55"/><circle cx="22" cy="-38" r="4.6" fill="#ff9a8a" opacity="0.55"/>`,
      `<path d="M7 -32 C10 -28 16 -29 18 -34" fill="none" stroke="#8a4a2a" stroke-width="2.6" stroke-linecap="round"/>`,
      `</g>`,
  );

  // kid 2 (right, auburn ponytail, star pajamas, point up)
  s.add(
    `<g transform="translate(414 700)">` +
      // body
      `<path d="M-30 52 C-38 18 -24 -14 4 -16 C32 -18 44 8 40 50 Z" fill="#f6d27a"/>`,
      ...Array.from({ length: 5 }, (_, i) => star5(-18 + i * 11, 14 + (i % 2) * 16, 4.4, "#fffaf0", 0.85, -90)),
      ...Array.from({ length: 4 }, (_, i) => star5(-10 + i * 12, 36 + (i % 2) * 4, 4, "#e8845a", 0.7, -90)),
      // raised arm pointing toward screen
      `<path d="M-20 4 C-40 -16 -52 -36 -56 -54" fill="none" stroke="#f6d27a" stroke-width="16" stroke-linecap="round"/>`,
      `<circle cx="-57" cy="-58" r="8.6" fill="#ffd0a8"/>`,
      `<path d="M-62 -64 L-66 -80" stroke="#ffd0a8" stroke-width="6" stroke-linecap="round"/>`,
      // other arm resting
      `<path d="M32 10 C48 18 54 34 50 48" fill="none" stroke="#f6d27a" stroke-width="16" stroke-linecap="round"/>`,
      `<circle cx="49" cy="52" r="8.6" fill="#ffd0a8"/>`,
      // hair back + head
      `<circle cx="2" cy="-43" r="28" fill="#b8502e"/>`,
      `<circle cx="2" cy="-40" r="25" fill="#ffd0a8"/>`,
      `<path d="M-23 -46 C-18 -64 14 -68 26 -50 C16 -56 4 -54 -4 -48 C-12 -50 -18 -42 -22 -34 Z" fill="#b8502e"/>`,
      `<path d="M-24 -46 C-30 -32 -28 -18 -16 -10 C-22 -20 -22 -32 -18 -44 Z" fill="#b8502e"/>`,
      `<circle cx="-27" cy="-28" r="13" fill="#b8502e"/><circle cx="-30" cy="-30" r="5" fill="#e0784a" opacity="0.6"/>`,
      `<circle cx="16" cy="-62" r="9" fill="#b8502e"/>`,
      `<circle cx="-4" cy="-42" r="3.2" fill="#2a1a1a"/><circle cx="12" cy="-44" r="3.2" fill="#2a1a1a"/>`,
      `<circle cx="-3" cy="-43" r="1.1" fill="#fff"/><circle cx="13" cy="-45" r="1.1" fill="#fff"/>`,
      `<circle cx="-8" cy="-33" r="5" fill="#ff9a8a" opacity="0.55"/><circle cx="18" cy="-35" r="5" fill="#ff9a8a" opacity="0.55"/>`,
      `<path d="M2 -34 C4 -26 12 -26 14 -34 C10 -30 6 -30 2 -34 Z" fill="#b8443a"/>`,
      `<path d="M-24 -58 C-20 -70 -4 -72 4 -66" fill="none" stroke="#e0784a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
      // little star hair clip
      star5(22, -58, 7, "#ffd166", 0.95, -90),
      `</g>`,
    // popcorn bowl between kids
    `<g transform="translate(356 742)">` +
      `<path d="M-22 -8 L22 -8 L17 20 C8 25 -8 25 -17 20 Z" fill="#e85a5a"/>` +
      `<path d="M-22 -8 L22 -8 L21 -2 L-21 -2 Z" fill="#fff3dc"/><path d="M-12 -4 L-10 20 M0 -4 L0 22 M12 -4 L10 20" stroke="#fff3dc" stroke-width="3.4" opacity="0.8"/>` +
      `<circle cx="-10" cy="-13" r="6" fill="#fff6dc"/><circle cx="2" cy="-15" r="6.4" fill="#ffe6b0"/><circle cx="13" cy="-12" r="5.6" fill="#fff6dc"/><circle cx="-3" cy="-9" r="5.4" fill="#fff0c4"/><circle cx="8" cy="-8" r="5" fill="#fff6dc"/>` +
      `</g>`,
  );
  // sparkles of wonder around kids
  s.add(sparkle(248, 652, 6, "#fff6dc", 0.9, 12), sparkle(468, 640, 7, "#ffe9b8", 0.9, -10), sparkle(402, 614, 5, "#fff3d0", 0.85));
  s.add(dust(2404, 20, [80, 660], [560, 300], 120, ["#ffe6a0", "#bff4ff", "#ffd0e0"], { rMax: 2.4, sparkle: 0.4, oMin: 0.35, oMax: 0.85 }));
  s.vignette(0.42, "#070518");
}

/* ================================================================== */
/* 241 — The Pocket Observatory                                        */
/* ================================================================== */

export function card241(s: Scene): void {
  const sky = s.lin([
    [0, "#050a28"],
    [0.28, "#0d1848"],
    [0.55, "#1c2060"],
    [0.78, "#362a6e"],
    [1, "#4a3276"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // milky way glow
  s.add(`<ellipse cx="360" cy="210" rx="240" ry="64" fill="#6a7ae0" opacity="0.16" filter="${s.blur(28)}" transform="rotate(-24 360 210)"/>`);
  s.add(starfield(2411, 90, [0, 0, 600, 560], ["#fff6dc", "#ffe6a8", "#bcd4ff", "#e8d8ff"], { rMin: 0.5, rMax: 2.2, sparkle: 0.28, sparkleR: 7, oMin: 0.35, oMax: 1 }));
  // crescent moon top-left
  s.add(s.halo(88, 108, 130, "#ffe9b8", 0.55, 0.32), crescent(88, 108, 36, "#fff0c4", -28));
  s.add(sparkle(152, 74, 7, "#fff6dc", 0.9, 12), sparkle(534, 76, 8, "#ffe9c8", 0.85, -14));
  // shooting star
  s.add(
    `<path d="M484 128 C458 142 430 160 396 184" fill="none" stroke="${s.linAt([[0, "#fffbe8", 0.95], [1, "#fff3c8", 0]], 484, 128, 396, 184)}" stroke-width="4" stroke-linecap="round"/>`,
    sparkle(484, 128, 9, "#fffbe8", 0.95, 10),
    star5(430, 160, 6, "#ffe9b8", 0.9, -90),
  );
  // thin high clouds
  s.add(
    cloud(160, 250, 170, "#2a3478", 0.45),
    cloud(520, 330, 160, "#303a80", 0.42),
    cloud(74, 420, 140, "#2a3478", 0.38),
  );

  // distant hills
  s.add(ridge([[0, 632], [110, 598], [230, 618], [350, 590], [480, 614], [600, 596]], "#122c4e", 820, { opacity: 0.95 }));
  s.add(
    pine(34, 664, 74, "#0c2038", 0.9), pine(74, 676, 54, "#0c2038", 0.9), pine(566, 664, 78, "#0c2038", 0.9), pine(526, 678, 52, "#0c2038", 0.9),
  );
  s.add(ridge([[0, 676], [120, 652], [250, 668], [380, 646], [510, 666], [600, 654]], "#164060", 820));
  // warm glow behind the observatory
  s.add(s.halo(300, 470, 300, "#ffcf7a", 0.32, 0.42));
  s.add(s.halo(300, 320, 200, "#8fa8ff", 0.28, 0.42));

  // ---- pocket-watch observatory: opened lid (starry dome) ----
  const lidBrass = s.linAt([[0, "#fff0b4"], [0.3, "#f0c060"], [0.68, "#c48436"], [1, "#84501e"]], 170, 170, 440, 440);
  const lidSky = s.radAt([[0, "#34489a"], [0.45, "#1c2a6e"], [1, "#0c1240"]], 320, 270, 150);
  const lidClip = s.clipRaw('<circle cx="300" cy="300" r="110"/>');
  s.add(
    // crown & ring at the very top
    `<circle cx="300" cy="142" r="17" fill="none" stroke="#7a4520" stroke-width="12"/>`,
    `<circle cx="300" cy="142" r="17" fill="none" stroke="${lidBrass}" stroke-width="7"/>`,
    `<circle cx="300" cy="142" r="17" fill="none" stroke="#fff3cf" stroke-width="2.4" opacity="0.65"/>`,
    `<rect x="287" y="158" width="26" height="20" rx="6" fill="#b8742e"/><rect x="291" y="158" width="18" height="20" rx="5" fill="${lidBrass}"/>`,
    `<path d="M293 164 L307 164 M293 170 L307 170" stroke="#7a4520" stroke-width="2.6" opacity="0.65"/>`,
    // lid disc
    `<circle cx="300" cy="304" r="138" fill="#4a2616" opacity="0.55"/>`,
    `<circle cx="300" cy="300" r="136" fill="#7a4520"/>`,
    `<circle cx="300" cy="300" r="131" fill="${lidBrass}"/>`,
    `<circle cx="300" cy="300" r="120" fill="none" stroke="#8a5222" stroke-width="4" opacity="0.55"/>`,
    `<circle cx="300" cy="300" r="112" fill="#2a1a2a"/>`,
    `<circle cx="300" cy="300" r="110" fill="${lidSky}"/>`,
    // starry dome interior
    `<g clip-path="${lidClip}">` +
      starfield(2412, 34, [190, 190, 410, 410], ["#fff6dc", "#ffe6a8", "#bcd4ff"], { rMin: 0.7, rMax: 2, sparkle: 0.32, sparkleR: 6 }) +
      // constellation: little dipper-ish
      `<path d="M238 292 L266 274 L292 284 L318 262 L344 268 L362 246 M318 262 L332 292" fill="none" stroke="#ffe6a0" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>` +
      star5(238, 292, 5.5, "#fff6dc", 0.95, -90) + star5(266, 274, 4.6, "#ffe6a0", 0.95, -90) + star5(292, 284, 5, "#fff6dc", 0.95, -90) + star5(318, 262, 6, "#fff0c4", 0.98, -90) + star5(344, 268, 4.6, "#ffe6a0", 0.95, -90) + star5(362, 246, 5.2, "#fff6dc", 0.95, -90) + star5(332, 292, 4.2, "#bcd4ff", 0.9, -90) +
      // soft umbrella dome ribs
      `<path d="M300 190 C232 232 232 368 300 410 M300 190 C368 232 368 368 300 410 M196 300 Q300 268 404 300" fill="none" stroke="#f0c060" stroke-width="3" opacity="0.3"/>` +
      // dome slit opening to deeper sky
      `<path d="M328 214 C356 236 376 262 388 292 C366 286 344 280 318 278 C308 256 314 232 328 214 Z" fill="#060c2c" opacity="0.55"/>` +
      sparkle(358, 346, 7, "#fff6dc", 0.85, 10) + sparkle(244, 350, 6, "#ffe9b8", 0.8) +
      `</g>`,
    // rim rivets
    ...Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      return rivet(300 + Math.cos(a) * 124, 300 + Math.sin(a) * 124, 3.6, "#8a5622");
    }),
    `<path d="M208 246 A128 128 0 0 1 330 178" fill="none" stroke="#fff6dc" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    // little gear teeth crown on dome top
    gear(300, 190, 20, 10, "#e8b054", "#7a4520", 0),
  );

  // hinge between lid and body
  s.add(
    `<rect x="258" y="424" width="84" height="22" rx="10" fill="#7a4520"/>`,
    `<rect x="260" y="422" width="80" height="18" rx="8" fill="${lidBrass}"/>`,
    `<circle cx="278" cy="431" r="9" fill="#b8742e"/><circle cx="278" cy="431" r="3.4" fill="#ffe6a0"/>`,
    `<circle cx="322" cy="431" r="9" fill="#b8742e"/><circle cx="322" cy="431" r="3.4" fill="#ffe6a0"/>`,
  );

  // ---- lower watch body (observatory platform) ----
  const bodyBrass = s.linAt([[0, "#fff0b4"], [0.3, "#f0c060"], [0.68, "#c48436"], [1, "#84501e"]], 160, 420, 450, 700);
  const faceClip = s.clipRaw('<circle cx="300" cy="566" r="116"/>');
  s.add(
    ellipse(300, 712, 152, 22, "#081a2a", 'opacity="0.65"'),
    `<circle cx="300" cy="572" r="140" fill="#0a1e30" opacity="0.4"/>`,
    `<circle cx="300" cy="566" r="140" fill="#7a4520"/>`,
    `<circle cx="300" cy="566" r="135" fill="${bodyBrass}"/>`,
    `<circle cx="300" cy="566" r="124" fill="none" stroke="#8a5222" stroke-width="4" opacity="0.55"/>`,
    `<circle cx="300" cy="566" r="117" fill="#241a34"/>`,
    `<circle cx="300" cy="566" r="116" fill="${s.radAt([[0, "#3a3a8c"], [0.5, "#1c205a"], [1, "#0c1038"]], 280, 520, 150)}"/>`,
    // dial contents clipped
    `<g clip-path="${faceClip}">` +
      Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        const major = i % 6 === 0;
        const r1 = major ? 92 : 98;
        const r2 = 110;
        return `<line x1="${f(300 + Math.sin(a) * r1)}" y1="${f(566 - Math.cos(a) * r1)}" x2="${f(300 + Math.sin(a) * r2)}" y2="${f(566 - Math.cos(a) * r2)}" stroke="#ffe6a0" stroke-width="${major ? 5 : 3}" stroke-linecap="round" opacity="${major ? 0.95 : 0.6}"/>`;
      }).join("") +
      `<path d="M232 560 L248 596 L276 612 M352 640 L378 622 L384 592 M236 522 L258 510" fill="none" stroke="#8fe0e8" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>` +
      `<circle cx="232" cy="560" r="3.6" fill="#bfefff"/><circle cx="248" cy="596" r="3" fill="#bfefff"/><circle cx="276" cy="612" r="3.6" fill="#bfefff"/><circle cx="352" cy="640" r="3.4" fill="#bfefff"/><circle cx="378" cy="622" r="3" fill="#bfefff"/><circle cx="384" cy="592" r="3.6" fill="#bfefff"/><circle cx="236" cy="522" r="3" fill="#ffe6a0"/><circle cx="258" cy="510" r="3.4" fill="#ffe6a0"/>` +
      `<path d="M300 566 L262 478" stroke="#ffe6a0" stroke-width="9" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M300 566 L352 488" stroke="#ffd166" stroke-width="6" stroke-linecap="round" opacity="0.6"/>` +
      `<g transform="rotate(-28 300 566)"><path d="M300 566 L300 484" stroke="#ffe6a0" stroke-width="5" stroke-linecap="round" opacity="0.3"/><ellipse cx="300" cy="488" rx="9" ry="18" fill="#ffe6a0" opacity="0.3"/></g>` +
      `</g>`,
    `<circle cx="300" cy="566" r="116" fill="none" stroke="#ffe6a0" stroke-width="2.4" opacity="0.45"/>`,
    `<circle cx="300" cy="566" r="130" fill="none" stroke="#fff3cf" stroke-width="5" opacity="0.5" stroke-dasharray="120 260" stroke-linecap="round"/>`,
    // rim rivets
    ...Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2 + 0.1;
      return rivet(300 + Math.cos(a) * 126, 566 + Math.sin(a) * 126, 3.8, "#8a5622");
    }),
    // side crown knob (right)
    `<rect x="436" y="552" width="18" height="28" rx="6" fill="#b8742e"/><rect x="440" y="554" width="16" height="24" rx="6" fill="${bodyBrass}"/>`,
    `<path d="M444 560 L452 560 M444 566 L452 566 M444 572 L452 572" stroke="#7a4520" stroke-width="2.4"/>`,
    // brass stand feet/claws at base
    `<path d="M206 690 C188 696 180 708 184 716 C196 712 210 704 222 696 Z" fill="${bodyBrass}"/>`,
    `<path d="M394 690 C412 696 420 708 416 716 C404 712 390 704 378 696 Z" fill="${bodyBrass}"/>`,
  );

  // ---- telescope on tripod ----
  s.add(
    // tripod legs
    `<path d="M320 584 L262 706" stroke="#7a4520" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M320 584 L262 706" stroke="${bodyBrass}" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M324 584 L368 710" stroke="#7a4520" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M324 584 L368 710" stroke="${bodyBrass}" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M326 584 L408 692" stroke="#7a4520" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M326 584 L408 692" stroke="${bodyBrass}" stroke-width="8" stroke-linecap="round"/>`,
    `<circle cx="260" cy="708" r="8" fill="#c8883a"/><circle cx="368" cy="712" r="8" fill="#c8883a"/><circle cx="410" cy="694" r="8" fill="#c8883a"/>`,
    `<path d="M286 656 L350 664" stroke="#a8642e" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    // telescope tube (angled up-right)
    `<g transform="translate(322 574) rotate(-42)">` +
      `<rect x="-58" y="-9" width="22" height="18" rx="5" fill="#d89a44"/>`,
      `<circle cx="-62" cy="0" r="7" fill="#f0c060"/><circle cx="-62" cy="0" r="3" fill="#7a4420"/>`,
      `<rect x="-42" y="-17" width="134" height="34" rx="9" fill="${s.linAt([[0, "#8a5222"], [0.25, "#ffe9a8"], [0.5, "#e8b054"], [0.78, "#b8742e"], [1, "#6e3e1e"]], 0, -17, 0, 17)}"/>`,
      `<rect x="-12" y="-20" width="12" height="40" rx="5" fill="#a8642e"/><rect x="-14" y="-20" width="5" height="40" rx="2.5" fill="#f6d27a" opacity="0.8"/>`,
      `<rect x="38" y="-20" width="12" height="40" rx="5" fill="#a8642e"/><rect x="36" y="-20" width="5" height="40" rx="2.5" fill="#f6d27a" opacity="0.8"/>`,
      `<path d="M-34 -11 C-10 -13 10 -13 28 -10" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
      // lens hood
      `<path d="M92 -17 L116 -25 L116 25 L92 17 Z" fill="${s.linAt([[0, "#ffe9a8"], [0.5, "#e0a84c"], [1, "#a05e24"]], 92, -25, 116, 25)}"/>`,
      `<ellipse cx="115" cy="0" rx="8" ry="21" fill="#f0c060"/>`,
      `<ellipse cx="116" cy="0" rx="6" ry="17" fill="${s.radAt([[0, "#ffffff"], [0.45, "#8fe8ff"], [1, "#1c6a9a"]], 113, -5, 26)}"/>`,
      `<path d="M111 -10 C113 -14 117 -15 120 -14" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>`,
      // small finder scope on top
      `<rect x="26" y="-35" width="48" height="13" rx="5" fill="#c8883a"/><rect x="26" y="-36" width="48" height="6" rx="3" fill="#f6d27a" opacity="0.7"/>`,
      `<rect x="72" y="-38" width="12" height="19" rx="4" fill="#a05e24"/><rect x="40" y="-23" width="6" height="8" fill="#7a4420"/><rect x="56" y="-23" width="6" height="8" fill="#7a4420"/>`,
      // small gear ornament on tube
      gear(-26, 26, 10, 8, "#f0c060", "#7a4420", 12),
      `</g>`,
    // pivot
    `<circle cx="322" cy="578" r="13" fill="#7a4520"/><circle cx="322" cy="578" r="9" fill="${bodyBrass}"/><circle cx="322" cy="578" r="3.6" fill="#7a4420"/>`,
    `<path d="M318 590 C320 622 314 650 320 676" fill="none" stroke="#f0c060" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`,
  );

  // starlight beam from telescope lens (global ~ (407, 496))
  s.add(
    lightShaft(s, [[400, 482], [600, 246], [600, 356]], "#ffe9b0", 0.28, 9),
    `<path d="M414 478 L582 302 M424 494 L592 342 M404 468 L552 270" stroke="#fff3c8" stroke-width="2.6" stroke-linecap="round" opacity="0.55" stroke-dasharray="8 12"/>`,
    sparkle(456, 426, 8, "#fff6dc", 0.95, 12), sparkle(506, 382, 7, "#ffe9b0", 0.9, -10), sparkle(552, 330, 9, "#fffbe8", 0.95, 8), star5(480, 392, 5, "#bff4ff", 0.9, -90),
  );

  // ---- pocket watch chain curling down the hill ----
  s.add(
    strokePath("M166 592 C122 620 100 664 76 696 C62 714 50 730 42 742", "#3a2214", 10, 'opacity="0.5"'),
    strokePath("M166 592 C122 620 100 664 76 696 C62 714 50 730 42 742", "#f0c060", 6.4, 'stroke-dasharray="7 5"'),
    `<circle cx="42" cy="744" r="10" fill="none" stroke="#f0c060" stroke-width="5"/>`,
    s.halo(38, 766, 30, "#ffe08a", 0.55, 0.4),
    star5(38, 766, 16, "#ffd166", 1, -90), star5(38, 766, 7, "#fff6dc", 0.95, -90),
  );

  // ---- tiny astronomer bear on the hill ----
  s.add(
    `<g transform="translate(146 702)">` +
      `<ellipse cx="0" cy="2" rx="24" ry="6" fill="#081a2a" opacity="0.5"/>`,
      // coat body
      `<path d="M-16 0 C-20 -26 -12 -46 2 -48 C16 -46 22 -26 18 0 Z" fill="#3a5aa8"/>`,
      `<path d="M-2 -46 L2 -12 L6 -46 Z" fill="#fff0d0" opacity="0.85"/>`,
      `<circle cx="0" cy="-24" r="2.8" fill="#ffd166"/><circle cx="0" cy="-34" r="2.8" fill="#ffd166"/>`,
      // arm raised pointing up-right
      `<path d="M12 -34 C26 -44 36 -56 44 -68" fill="none" stroke="#3a5aa8" stroke-width="11" stroke-linecap="round"/>`,
      `<circle cx="46" cy="-70" r="6" fill="#ffe0b8"/>`,
      // feet
      `<ellipse cx="-9" cy="2" rx="10" ry="5.4" fill="#7a4a2e"/><ellipse cx="9" cy="2" rx="10" ry="5.4" fill="#7a4a2e"/>`,
      // head
      `<circle cx="-7" cy="-60" r="6.4" fill="#c8843a"/><circle cx="10" cy="-62" r="6.4" fill="#c8843a"/>`,
      `<circle cx="2" cy="-58" r="16" fill="#e8a85a"/>`,
      `<ellipse cx="4" cy="-53" rx="8" ry="6" fill="#fff0d8"/><ellipse cx="4" cy="-56" rx="2.6" ry="2" fill="#4a2a20"/>`,
      `<circle cx="-3" cy="-61" r="2.4" fill="#2a1a1a"/><circle cx="9" cy="-62" r="2.4" fill="#2a1a1a"/><circle cx="-2.2" cy="-61.8" r="0.9" fill="#fff"/><circle cx="9.8" cy="-62.8" r="0.9" fill="#fff"/>`,
      `<circle cx="-7" cy="-55" r="3.4" fill="#ff9a8a" opacity="0.5"/>`,
      // nightcap
      `<path d="M-13 -66 C-14 -84 -4 -96 18 -98 C14 -88 14 -80 18 -70 C10 -72 0 -70 -13 -66 Z" fill="#2e7a80"/>`,
      `<path d="M-13 -66 C-16 -70 -12 -78 -4 -82 C0 -74 4 -70 10 -68 Z" fill="#fff0d8" opacity="0.85"/>`,
      star5(16, -90, 5.4, "#ffd166", 0.95, -90),
      `<circle cx="20" cy="-98" r="5.4" fill="#fff0c4"/>`,
      // scarf
      `<path d="M-12 -46 C-4 -40 10 -40 16 -46 C14 -38 2 -36 -10 -40 Z" fill="#e85a5a"/>`,
      `</g>`,
    // fireflies around astronomer
    s.halo(206, 650, 18, "#ffe08a", 0.6, 0.4), dot(206, 650, 3, "#fff3c0", 0.95),
    s.halo(90, 634, 16, "#ffe08a", 0.55, 0.4), dot(90, 634, 2.8, "#fff3c0", 0.95),
  );

  // ---- foreground hill & grass ----
  s.add(
    ridge([[0, 714], [110, 692], [230, 708], [350, 694], [470, 712], [600, 696]], s.linAt([[0, "#2a7a78"], [0.45, "#175062"], [1, "#0a2438"]], 0, 690, 0, 800), 820),
    ridge([[0, 764], [140, 744], [300, 758], [460, 740], [600, 758]], s.linAt([[0, "#1c5c64"], [1, "#081c30"]], 0, 738, 0, 800), 820),
    grassTuft(24, 796, 46, "#0e3444"), grassTuft(80, 806, 34, "#164a58"), grassTuft(568, 794, 46, "#0e3444"), grassTuft(520, 806, 34, "#164a58"), grassTuft(420, 808, 30, "#0e3444"),
    wildflower(56, 792, 58, 15, "#7fa8e8", "#ffe08a", "#12404c", 6, -5),
    wildflower(588, 790, 54, 14, "#c8a8f0", "#ffe08a", "#12404c", 6, 5),
    wildflower(462, 804, 40, 11, "#8fe0d8", "#fff0c4", "#12404c", 6, 3),
    wildflower(238, 808, 34, 10, "#7fa8e8", "#ffe08a", "#12404c", 6, -3),
  );
  // fireflies & sparkles over meadow
  s.add(dust(2413, 18, [40, 740], [560, 640], 44, ["#ffe08a", "#bff4ff", "#fff3c8"], { rMax: 2.6, sparkle: 0.4, oMin: 0.4, oMax: 0.95 }));
  s.add(s.halo(300, 690, 240, "#6fd0d0", 0.14, 0.5));
  s.vignette(0.42, "#040818");
}

/* ================================================================== */
/* 242 — The Umbrella Elevator                                         */
/* ================================================================== */

export function card242(s: Scene): void {
  const sky = s.lin([
    [0, "#3a92d8"],
    [0.3, "#6cc2ea"],
    [0.58, "#a8e0ee"],
    [0.8, "#e4f4dc"],
    [1, "#fff0cc"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun & clouds
  s.add(s.halo(526, 92, 190, "#fff4c8", 0.75, 0.32));
  s.add(`<circle cx="526" cy="92" r="38" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 526, 92, 44)}" filter="${s.glow(9, 2)}"/>`);
  s.add(
    cloud(336, 176, 190, "#ffffff", 0.9),
    cloud(552, 256, 150, "#f4fbff", 0.82),
    cloud(70, 92, 160, "#f6fdff", 0.82),
    cloud(324, 420, 150, "#f6fdff", 0.72),
    cloud(574, 500, 130, "#f6fdff", 0.7),
  );
  s.add(gull(496, 200, 0.5, "#5a7a8a", 0.5, 3), gull(532, 186, 0.36, "#5a7a8a", 0.45, 3), gull(302, 300, 0.4, "#5a7a8a", 0.42, 3));

  // distant hills & treetops
  s.add(ridge([[0, 664], [110, 630], [230, 650], [350, 622], [470, 648], [600, 628]], "#8fd6a0", 820, { opacity: 0.85 }));
  s.add(ridge([[0, 702], [130, 678], [260, 694], [400, 670], [530, 692], [600, 684]], "#62b884", 820));
  s.add(
    foliageCluster(470, 742, 54, ["#3f9a68", "#58b47a", "#2f8260"], 2420, 10),
    foliageCluster(576, 760, 58, ["#3f9a68", "#58b47a", "#2f8260"], 2421, 10),
    foliageCluster(360, 790, 64, ["#37926a", "#4fae78", "#2a7a60"], 2422, 11),
  );

  // ---- tower ----
  s.add(s.halo(196, 420, 280, "#fff0c8", 0.35, 0.42));
  const stone = s.linAt([[0, "#fff2dc"], [0.35, "#f6dcb8"], [0.75, "#e0b08a"], [1, "#b87860"]], 104, 190, 292, 800);
  // roof (behind body)
  s.add(
    // spire/weather vane
    `<path d="M190 34 L190 74" stroke="#7a4a2a" stroke-width="6" stroke-linecap="round"/>`,
    `<circle cx="190" cy="32" r="8" fill="#f0c060"/>`,
    `<path d="M184 52 C204 44 222 46 236 38 C224 50 206 52 184 58 Z" fill="#f0675a"/>`,
    // cone roof
    `<path d="M190 62 C146 104 108 152 96 204 L284 204 C272 152 234 104 190 62 Z" fill="${s.linAt([[0, "#6fd0c8"], [0.4, "#2e8f96"], [0.78, "#1c6272"], [1, "#0f3c50"]], 96, 70, 284, 204)}"/>`,
    `<path d="M190 62 C158 114 142 160 134 204 M190 62 C222 114 238 160 246 204" fill="none" stroke="#8fe0d8" stroke-width="3.4" opacity="0.5"/>`,
    `<path d="M112 172 C150 184 230 184 268 172 M100 196 C148 208 232 208 280 196" fill="none" stroke="#16505e" stroke-width="3.4" opacity="0.45"/>`,
    `<path d="M146 108 C168 88 200 76 222 84" fill="none" stroke="#b8f4ec" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
    // eave trim
    `<rect x="88" y="198" width="204" height="22" rx="9" fill="#1c6272"/>`,
    `<rect x="88" y="196" width="204" height="12" rx="6" fill="#f0c060"/>`,
    ...Array.from({ length: 9 }, (_, i) => `<circle cx="${104 + i * 23}" cy="208" r="4" fill="#ffe6a0" opacity="0.85"/>`),
  );
  // tower body
  s.add(
    `<path d="M112 220 L280 220 L288 800 L104 800 Z" fill="${stone}"/>`,
    `<path d="M252 220 L280 220 L288 800 L262 800 Z" fill="#8a4e3a" opacity="0.22"/>`,
    `<path d="M124 220 L124 800" stroke="#fff8ec" stroke-width="7" opacity="0.35"/>`,
    `<rect x="108" y="218" width="176" height="18" rx="8" fill="#f0c060"/><rect x="116" y="236" width="160" height="8" fill="#a8643a" opacity="0.55"/>`,
    // stone blocks lines
    ...[280, 340, 400, 460, 520, 580, 640, 700, 760].map((yy, idx) => `<path d="M112 ${yy} L${f(288 - (yy - 220) * 0.013)} ${yy}" stroke="#b07858" stroke-width="3" opacity="0.32"/><path d="M${idx % 2 ? 150 : 204} ${yy} L${idx % 2 ? 150 : 204} ${yy + 60}" stroke="#b07858" stroke-width="2.6" opacity="0.25"/>`),
  );
  // tower windows
  const towerWindow = (cx: number, cy: number, w: number, h: number) =>
    `<path d="M${cx - w / 2} ${cy + h / 2} L${cx - w / 2} ${cy - h / 2 + w / 2} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${cy - h / 2 + w / 2} L${cx + w / 2} ${cy + h / 2} Z" fill="#c8883a"/>` +
    `<path d="M${cx - w / 2 + 6} ${cy + h / 2 - 6} L${cx - w / 2 + 6} ${cy - h / 2 + w / 2} A${w / 2 - 6} ${w / 2 - 6} 0 0 1 ${cx + w / 2 - 6} ${cy - h / 2 + w / 2} L${cx + w / 2 - 6} ${cy + h / 2 - 6} Z" fill="${s.linAt([[0, "#fff3c0"], [1, "#ffb44a"]], cx, cy - h / 2, cx, cy + h / 2)}"/>` +
    `<path d="M${cx} ${cy - h / 2 + 6} L${cx} ${cy + h / 2 - 6} M${cx - w / 2 + 6} ${cy} L${cx + w / 2 - 6} ${cy}" stroke="#b8783a" stroke-width="4"/>` +
    `<rect x="${cx - w / 2 - 8}" y="${cy + h / 2 - 2}" width="${w + 16}" height="10" rx="4" fill="#f0c060"/>` +
    `<rect x="${cx - w / 2 - 4}" y="${cy + h / 2 + 8}" width="${w + 8}" height="8" rx="3" fill="#7a4a32"/>` +
    flowerHead(cx - w * 0.26, cy + h / 2 + 6, 7, "#ff9fb8", "#ffe08a", 6) + flowerHead(cx + w * 0.2, cy + h / 2 + 6, 7, "#ffd166", "#e8933a", 6);
  s.add(
    towerWindow(196, 300, 44, 66),
    towerWindow(196, 470, 44, 66),
    towerWindow(196, 640, 44, 66),
    // round attic window
    `<circle cx="196" cy="392" r="22" fill="#c8883a"/><circle cx="196" cy="392" r="16" fill="#1e2a5a"/>` + star5(196, 392, 6, "#ffe08a", 0.9, -90) + crescent(204, 388, 6, "#fff0c4", -30),
  );

  // ivy on left side of tower
  s.add(
    `<path d="M118 790 C140 720 108 660 128 590 C144 536 116 480 136 420 C150 380 132 340 146 300" fill="none" stroke="#2e7a52" stroke-width="7" stroke-linecap="round"/>`,
    ...([[126, 740, 34, -150], [128, 704, 30, -30], [118, 648, 32, 160], [130, 592, 30, -140], [122, 536, 32, -20], [134, 478, 28, 150], [126, 420, 30, -150], [140, 362, 26, -30], [136, 314, 24, 150]] as const).map(([lx, ly, ll, la]) => leaf(lx, ly, ll, la, "#3f9a64", "#a8e8b0")),
    flowerHead(120, 676, 8, "#ffd166", "#e8933a", 6), flowerHead(132, 512, 8, "#ff9fb8", "#fff0c4", 6),
  );

  // ---- balconies (left side and lower right) ----
  const balcony = (cx: number, cy: number, w: number) =>
    // bracket & floor
    `<path d="M${cx - 12} ${cy + 10} L${cx - w * 0.5 - 6} ${cy} L${cx + w * 0.5 + 6} ${cy} Q${cx} ${cy + 26} ${cx - w * 0.5 - 6} ${cy} Z" fill="#c8883a"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${w * 0.5 + 6}" ry="12" fill="#f0c060"/><ellipse cx="${cx}" cy="${cy - 2}" rx="${w * 0.5}" ry="9" fill="#e8b054"/>` +
    // railing
    `<path d="M${cx - w * 0.46} ${cy - 2} C${cx - w * 0.46} ${cy - 14} ${cx - w * 0.44} ${cy - 30} ${cx - w * 0.42} ${cy - 36} L${cx + w * 0.42} ${cy - 36} C${cx + w * 0.44} ${cy - 30} ${cx + w * 0.46} ${cy - 14} ${cx + w * 0.46} ${cy - 2}" fill="none" stroke="#3f9a98" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M${cx - w * 0.4} ${cy - 38} L${cx + w * 0.4} ${cy - 38}" stroke="#f0c060" stroke-width="8" stroke-linecap="round"/>` +
    Array.from({ length: 7 }, (_, i) => `<path d="M${f(cx - w * 0.36 + i * w * 0.12)} ${cy - 6} L${f(cx - w * 0.36 + i * w * 0.12)} ${cy - 36}" stroke="#2e8f96" stroke-width="4" stroke-linecap="round"/>`).join("") +
    `<circle cx="${cx - w * 0.44}" cy="${cy - 38}" r="6" fill="#f0c060"/><circle cx="${cx + w * 0.44}" cy="${cy - 38}" r="6" fill="#f0c060"/>`;
  s.add(
    balcony(112, 322, 96),
    balcony(286, 618, 110),
    balcony(112, 522, 104),
    balcony(112, 714, 108),
  );

  // birds on balconies
  s.add(
    perchBird(s, 96, 284, 0.86, "#ff8a6a", "#ffe2c4", "#e05a44", "#f2a03a", { rot: -4, tuft: "#e05a44" }),
    perchBird(s, 146, 484, 0.9, "#6cc4e8", "#e0f6ff", "#3a8cc8", "#f2a03a", { flip: -1, rot: 5, tuft: "#3a8cc8" }),
    perchBird(s, 86, 676, 0.92, "#ffd166", "#fff3c8", "#e8a03a", "#e8703a", { rot: -5, tuft: "#e8a03a" }),
    perchBird(s, 318, 580, 0.95, "#8fe0d4", "#e8fff4", "#3fa8a0", "#f2a03a", { flip: -1, rot: 4, tuft: "#3fa8a0" }),
    // tiny bird perched on roof weather vane area
    birdSil(410, 232, 0.55, "#fff6e8", 0.9, 8),
    birdSil(366, 204, 0.42, "#fff6e8", 0.85, -6),
  );
  // music/speech bubbles from greeting birds
  s.add(
    `<g transform="translate(190 452)"><path d="M-24 -16 C-24 -28 24 -28 24 -16 C24 -4 6 -3 0 4 C-2 -3 -24 -5 -24 -16 Z" fill="#fff8ea" stroke="#d8b888" stroke-width="2.2"/>${heart(0, -15, 8.4, "#e85a5a")}</g>`,
    `<g transform="translate(246 552)"><path d="M-22 -15 C-22 -26 22 -26 22 -15 C22 -4 6 -3 0 4 C-2 -3 -22 -5 -22 -15 Z" fill="#fff8ea" stroke="#d8b888" stroke-width="2.2"/>${star5(0, -14, 8, "#f0b040")}</g>`,
  );

  // ---- crane arm, pulley & cable ----
  const woodBeam = s.linAt([[0, "#c8844a"], [0.5, "#9a5a32"], [1, "#6a3a22"]], 184, 74, 476, 104);
  s.add(
    // beam
    `<path d="M182 76 L482 76 L478 96 L186 96 Z" fill="${woodBeam}"/>`,
    `<path d="M186 82 L476 82" stroke="#f0b478" stroke-width="3.4" opacity="0.55"/>`,
    // support brace
    `<path d="M250 196 L112 196 L112 210 L242 210 Z" fill="#6a3a22" opacity="0"/>`,
    `<path d="M286 210 L398 90 L410 96 L298 214 Z" fill="#8a4e2c"/>`,
    `<path d="M286 210 L398 90" stroke="#d89456" stroke-width="3.4" opacity="0.5"/>`,
    // clamp at roof apex
    `<rect x="176" y="66" width="30" height="38" rx="7" fill="#c8883a"/><circle cx="191" cy="74" r="4" fill="#7a4420"/><circle cx="191" cy="94" r="4" fill="#7a4420"/>`,
    // pulley bracket & wheel
    `<path d="M426 76 L426 98 L450 98 L450 76 Z" fill="#c8883a"/>`,
    `<circle cx="438" cy="116" r="28" fill="#7a4520"/>`,
    `<circle cx="438" cy="116" r="24" fill="${s.linAt([[0, "#fff0b4"], [0.45, "#e8b054"], [1, "#a8642a"]], 414, 92, 462, 140)}"/>`,
    `<circle cx="438" cy="116" r="18" fill="none" stroke="#8a5222" stroke-width="3.4"/>`,
    ...[0, 45, 90, 135].map((a) => `<line x1="${f(438 - Math.cos((a * Math.PI) / 180) * 20)}" y1="${f(116 - Math.sin((a * Math.PI) / 180) * 20)}" x2="${f(438 + Math.cos((a * Math.PI) / 180) * 20)}" y2="${f(116 + Math.sin((a * Math.PI) / 180) * 20)}" stroke="#f6d27a" stroke-width="4" stroke-linecap="round"/>`),
    `<circle cx="438" cy="116" r="7.4" fill="#8a5222"/><circle cx="438" cy="116" r="3" fill="#fff3cf"/>`,
    // cable down to umbrella
    strokePath("M456 126 C460 168 446 196 442 240 C440 266 438 282 438 300", "#4a3226", 5.4, 'opacity="0.55"'),
    strokePath("M456 126 C460 168 446 196 442 240 C440 266 438 282 438 300", "#f6e2bc", 3.6),
    // small counterweight cable on left of pulley
    strokePath("M420 126 C414 156 408 176 404 204", "#f6e2bc", 3.2),
    `<rect x="392" y="204" width="24" height="34" rx="8" fill="${s.linAt([[0, "#f6d27a"], [1, "#a8642a"]], 392, 204, 416, 238)}"/>`,
    `<path d="M396 212 L412 212 M396 228 L412 228" stroke="#8a5222" stroke-width="2.6" opacity="0.7"/>`,
  );

  // ---- umbrella elevator ----
  s.add(s.halo(438, 420, 200, "#fff0c8", 0.32, 0.45));
  // shaft from hub down through platform
  s.add(
    `<rect x="432" y="300" width="12" height="300" rx="6" fill="${s.linAt([[0, "#fff0b4"], [0.45, "#e8b054"], [1, "#a8642a"]], 428, 300, 448, 600)}"/>`,
    `<rect x="435" y="306" width="3.4" height="282" rx="1.7" fill="#fff3cf" opacity="0.55"/>`,
  );
  // canopy dome panels (dome up, viewed slightly from below)
  const uEdges: Pt[] = [[326, 420], [363, 434], [401, 442], [438, 444], [475, 442], [513, 434], [550, 420]];
  const uSeams: Array<[Pt, Pt]> = [
    [[326, 420], [326, 420]],
    [[363, 434], [382, 332]],
    [[401, 442], [410, 318]],
    [[438, 444], [438, 330]],
    [[475, 442], [466, 318]],
    [[513, 434], [494, 332]],
    [[550, 420], [550, 420]],
  ];
  const uCols = ["#fff0d6", "#f0675a", "#fff0d6", "#f0675a", "#fff0d6", "#f0675a"];
  let uCanopy = "";
  for (let i = 0; i < 6; i++) {
    const [p0, c0] = uSeams[i];
    const [p1, c1] = uSeams[i + 1];
    const midX = (p0[0] + p1[0]) / 2;
    const midY = (p0[1] + p1[1]) / 2 + 20;
    let d: string;
    if (i === 0) d = `M438 300 C372 302 312 348 326 420 Q${f(midX - 6)} ${f(midY)} ${p1[0]} ${p1[1]} Q${c1[0]} ${c1[1]} 438 302 Z`;
    else if (i === 5) d = `M438 302 Q${c0[0]} ${c0[1]} ${p0[0]} ${p0[1]} Q${f(midX + 6)} ${f(midY)} 550 420 C564 348 504 302 438 300 Z`;
    else d = `M438 302 Q${c0[0]} ${c0[1]} ${p0[0]} ${p0[1]} Q${f(midX)} ${f(midY)} ${p1[0]} ${p1[1]} Q${c1[0]} ${c1[1]} 438 302 Z`;
    uCanopy += `<path d="${d}" fill="${uCols[i]}"/>`;
    uCanopy += `<path d="M${p0[0]} ${p0[1]} Q${f(midX)} ${f(midY)} ${p1[0]} ${p1[1]}" fill="none" stroke="${i === 1 || i === 3 || i === 5 ? "#b83a44" : "#d8b48c"}" stroke-width="4.4" opacity="0.5"/>`;
  }
  s.add(uCanopy);
  s.add(
    `<path d="M438 302 Q382 330 363 434 M438 302 Q410 326 401 442 M438 302 L438 444 M438 302 Q466 326 475 442 M438 302 Q494 330 513 434" fill="none" stroke="#ffe6a8" stroke-width="3.2" opacity="0.65"/>`,
    `<path d="M354 356 C376 330 406 312 438 306" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    ...uEdges.slice(1, 6).map(([ex, ey]) => `<circle cx="${ex}" cy="${ey + 6}" r="5.4" fill="#f0c060"/><circle cx="${ex}" cy="${ey + 6}" r="2.2" fill="#fff3cf"/>`),
    // hub cap
    `<path d="M420 302 C422 282 454 282 456 302 Z" fill="${s.linAt([[0, "#fff0b4"], [1, "#b8782e"]], 418, 280, 458, 304)}"/>`,
    `<ellipse cx="438" cy="303" rx="24" ry="6" fill="#a8642e"/>`,
    `<circle cx="438" cy="276" r="10" fill="#f0c060"/><circle cx="435.6" cy="273.6" r="3.4" fill="#fff8dc"/>`,
    `<circle cx="438" cy="292" r="7" fill="#f6d27a"/>`,
  );

  // hanging ropes from canopy rim to platform
  s.add(
    strokePath("M340 444 L384 536 M536 444 L492 536 M398 462 L404 540 M478 462 L472 540", "#6a4632", 4.4, 'opacity="0.8"'),
    strokePath("M340 444 L384 536 M536 444 L492 536 M398 462 L404 540 M478 462 L472 540", "#f6e2bc", 2.4),
    // platform (round deck)
    `<ellipse cx="438" cy="560" rx="104" ry="30" fill="#3a2218" opacity="0.35"/>`,
    `<ellipse cx="438" cy="550" rx="104" ry="28" fill="#7a4a2a"/>`,
    `<ellipse cx="438" cy="544" rx="104" ry="28" fill="${s.linAt([[0, "#f6d08a"], [0.5, "#d8984c"], [1, "#a05e2c"]], 334, 520, 542, 570)}"/>`,
    `<ellipse cx="438" cy="542" rx="88" ry="21" fill="#8a5228" opacity="0.55"/>`,
    `<ellipse cx="438" cy="540" rx="86" ry="20" fill="#c8883a" opacity="0.7"/>`,
    // rim studs
    ...Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return `<circle cx="${f(438 + Math.cos(a) * 97)}" cy="${f(544 + Math.sin(a) * 25)}" r="4" fill="#fff0c0"/><circle cx="${f(438 + Math.cos(a) * 97)}" cy="${f(544 + Math.sin(a) * 25)}" r="1.8" fill="#8a5222"/>`;
    }),
    // low back rail arc
    `<path d="M346 534 C352 486 398 470 438 468 C478 470 524 486 530 534" fill="none" stroke="#2e8f96" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M354 532 L356 504 M384 520 L386 482 M438 514 L438 470 M492 520 L490 482 M522 532 L520 504" stroke="#3f9a98" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M352 502 C392 464 480 462 522 502" fill="none" stroke="#f0c060" stroke-width="6" stroke-linecap="round"/>`,
    // umbrella crook handle under platform
    `<path d="M438 560 L438 606 C438 624 414 626 412 606" fill="none" stroke="#7a4420" stroke-width="13" stroke-linecap="round"/>`,
    `<path d="M438 560 L438 606 C438 624 414 626 412 606" fill="none" stroke="#f0c060" stroke-width="7" stroke-linecap="round"/>`,
  );

  // passengers: bunny & bluebird on platform
  s.add(
    // bunny (right side of deck)
    `<g transform="translate(478 538)">` +
      `<ellipse cx="0" cy="0" rx="26" ry="8" fill="#0a2a3a" opacity="0.35"/>`,
      // body
      `<path d="M-22 0 C-26 -34 -14 -56 2 -56 C18 -56 26 -36 22 0 Z" fill="#fff3e0"/>`,
      `<ellipse cx="2" cy="-24" rx="14" ry="20" fill="#ffe2c8"/>`,
      // feet
      `<ellipse cx="-14" cy="2" rx="13" ry="7" fill="#fff3e0"/><ellipse cx="14" cy="2" rx="13" ry="7" fill="#fff3e0"/>`,
      // arm holding rope
      `<path d="M-18 -36 C-34 -38 -40 -28 -42 -18" fill="none" stroke="#fff3e0" stroke-width="11" stroke-linecap="round"/>`,
      // head
      `<path d="M-14 -76 C-22 -100 -14 -118 -4 -112 C2 -106 4 -92 0 -78 Z" fill="#fff3e0"/><path d="M10 -78 C10 -102 20 -118 28 -110 C34 -102 30 -86 24 -74 Z" fill="#fff3e0"/>`,
      `<path d="M-10 -80 C-16 -98 -12 -108 -6 -104 C-2 -98 -2 -88 -2 -80 Z" fill="#ffb0c0"/><path d="M14 -80 C14 -98 20 -108 24 -104 C28 -98 24 -86 20 -78 Z" fill="#ffb0c0"/>`,
      `<circle cx="4" cy="-66" r="23" fill="#fff6e8"/>`,
      `<ellipse cx="8" cy="-58" rx="11" ry="8.4" fill="#ffe8d8"/>`,
      `<ellipse cx="10" cy="-62" rx="3.6" ry="2.8" fill="#e87888"/>`,
      `<path d="M10 -59 Q7 -55 4 -58 M10 -59 Q13 -55 16 -58" fill="none" stroke="#b87878" stroke-width="1.8" stroke-linecap="round"/>`,
      `<circle cx="-2" cy="-70" r="3.2" fill="#3a2a2a"/><circle cx="16" cy="-71" r="3.2" fill="#3a2a2a"/>` +
      `<circle cx="-1.2" cy="-71" r="1.1" fill="#fff"/><circle cx="16.8" cy="-72" r="1.1" fill="#fff"/>`,
      `<circle cx="-8" cy="-62" r="5" fill="#ff9a9a" opacity="0.5"/><circle cx="22" cy="-63" r="5" fill="#ff9a9a" opacity="0.5"/>`,
      // teal scarf
      `<path d="M-16 -44 C-4 -36 12 -36 22 -44 C22 -34 8 -28 -6 -32 Z" fill="#3fa8a8"/>`,
      `<path d="M18 -42 C28 -40 34 -34 38 -26 C30 -28 24 -32 16 -34 Z" fill="#2e8f96"/>`,
      `</g>`,
    // bluebird (left side of deck)
    `<g transform="translate(392 522)">` +
      `<ellipse cx="0" cy="18" rx="26" ry="8" fill="#0a2a3a" opacity="0.35"/>`,
      `<ellipse cx="0" cy="-12" rx="27" ry="28" fill="#5ab8e8"/>`,
      `<ellipse cx="-2" cy="0" rx="17" ry="17" fill="#d8f4ff"/>`,
      `<path d="M-22 -10 C-34 0 -32 16 -18 16 C-12 8 -12 0 -8 -8 Z" fill="#3a8cc8"/>`,
      `<circle cx="10" cy="-22" r="4.4" fill="#1e2a34"/><circle cx="11.4" cy="-23.4" r="1.6" fill="#fff"/>`,
      `<path d="M22 -22 L38 -16 L22 -10 Z" fill="#f2a03a"/>`,
      `<path d="M2 -38 C4 -50 14 -52 18 -44 C12 -44 8 -40 6 -34 Z" fill="#3a8cc8"/>`,
      `<ellipse cx="2" cy="-8" rx="10" ry="12" fill="#8fd4f0" opacity="0.7"/>`,
      `<path d="M-8 16 L-8 24 M-8 24 L-14 27 M-8 24 L-2 27 M8 16 L8 24 M8 24 L2 27 M8 24 L14 27" stroke="#f2a03a" stroke-width="2.6" stroke-linecap="round" fill="none"/>`,
      `</g>`,
    // sparkle & tiny hearts
    heart(444, 464, 8, "#ff8fa3", 'opacity="0.9"'), sparkle(506, 462, 7, "#fff6dc", 0.95, 12), sparkle(372, 474, 6, "#fff3d0", 0.9, -8),
  );

  // foreground foliage & flowers bottom
  s.add(
    wildflower(46, 804, 78, 20, "#ff8fa3", "#ffe08a", "#2c8060", 6, -8),
    wildflower(126, 810, 56, 15, "#ffd166", "#e8933a", "#2c8060", 7, 6),
    wildflower(410, 808, 46, 13, "#c8b0ff", "#ffe08a", "#2c8060", 6, 3),
    wildflower(486, 802, 62, 17, "#fff3dc", "#ffd166", "#2c8060", 6, -5),
    wildflower(570, 806, 72, 18, "#ff9fb8", "#fff0c4", "#2c8060", 6, 5),
    grassTuft(24, 808, 44, "#1f6a52"), grassTuft(212, 812, 34, "#2e7a5c"), grassTuft(340, 810, 32, "#265f52"), grassTuft(452, 812, 32, "#2e7a5c"), grassTuft(590, 808, 38, "#1f6a52"),
  );
  s.add(sparkle(566, 396, 6, "#fff6dc", 0.9, 12), sparkle(330, 240, 5, "#fff3d0", 0.85), sparkle(288, 356, 5, "#fff6dc", 0.8));
  s.vignette(0.26, "#123a4a");
}

/* ================================================================== */
/* 243 — The Cogwheel Birdcage                                         */
/* ================================================================== */

export function card243(s: Scene): void {
  const wall = s.lin([
    [0, "#221236"],
    [0.3, "#3a1c46"],
    [0.62, "#5a2c4c"],
    [0.85, "#6e3a4a"],
    [1, "#2e1630"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(s.halo(270, 430, 320, "#ffb45a", 0.32, 0.42));
  for (let i = 0; i < 7; i++) {
    s.add(`<path d="M0 ${90 + i * 82} L600 ${90 + i * 82}" stroke="#150a24" stroke-width="3" opacity="0.22"/>`);
  }

  // ---- arched window upper-right (night) ----
  const wSky = s.lin([[0, "#08103a"], [0.5, "#16225c"], [0.82, "#2e2e78"], [1, "#54367a"]]);
  const wClip = s.clipRaw('<path d="M410 326 L410 194 A60 60 0 0 1 530 194 L530 326 Z"/>');
  s.add(
    `<path d="M394 328 L394 192 A76 76 0 0 1 546 192 L546 328 Z" fill="#8a4a32"/>`,
    `<path d="M394 328 L394 192 A76 76 0 0 1 546 192 L546 328 Z" fill="none" stroke="#e8a868" stroke-width="6" opacity="0.75"/>`,
    `<path d="M410 326 L410 194 A60 60 0 0 1 530 194 L530 326 Z" fill="${wSky}"/>`,
    `<g clip-path="${wClip}">` +
      starfield(2431, 24, [410, 126, 530, 326], ["#fff3d0", "#cfd8ff", "#ffe2a0"], { rMin: 0.7, rMax: 1.8, sparkle: 0.28, sparkleR: 5 }) +
      s.halo(492, 178, 58, "#fff0c4", 0.55, 0.36) +
      crescent(492, 178, 20, "#fff3c8", -30) +
      cloud(440, 270, 70, "#34347c", 0.75) +
      `<path d="M410 326 L410 302 L430 288 L448 302 L448 294 L468 278 L488 294 L488 304 L508 292 L530 306 L530 326 Z" fill="#0a1438"/>` +
      `<rect x="458" y="296" width="7" height="9" fill="#ffe08a" opacity="0.85"/><rect x="502" y="300" width="6" height="8" fill="#ffe08a" opacity="0.75"/>` +
      `</g>`,
    `<path d="M470 130 L470 326 M410 222 L530 222 M410 274 L530 274" stroke="#e8a868" stroke-width="7"/>`,
    `<rect x="384" y="322" width="172" height="16" rx="6" fill="#6a3628"/><rect x="384" y="320" width="172" height="9" rx="4" fill="#e8a868"/>`,
    // curtain left
    `<path d="M372 118 C406 140 414 206 392 252 C408 286 404 318 392 340 L364 340 L364 124 Z" fill="${s.lin([[0, "#a85a8a"], [1, "#5e2e62"]])}"/>`,
    `<path d="M384 138 C402 172 398 214 384 250 C396 282 394 314 388 336" fill="none" stroke="#e8a0b8" stroke-width="4" opacity="0.45"/>`,
    `<rect x="378" y="244" width="24" height="9" rx="4.5" fill="#f0c060"/>`,
    // little potted plant on sill
    `<path d="M520 320 L542 320 L536 298 L526 298 Z" fill="#d87a4a"/><rect x="518" y="294" width="26" height="7" rx="3" fill="#f0a06a"/>`,
    leaf(531, 294, 22, -118, "#4f9a6a", "#a8e6b8"), leaf(531, 294, 20, -64, "#5fb07a", "#b8f0c8"),
    cloud(456, 356, 96, "#3a2050", 0.45),
  );
  s.add(lightShaft(s, [[470, 170], [540, 186], [360, 600], [240, 520]], "#b8c8ff", 0.1, 16));

  // ---- table ----
  const table = s.linAt([[0, "#7a423a"], [0.35, "#5a2e36"], [0.75, "#3e1e2e"], [1, "#241226"]], 0, 664, 0, 800);
  s.add(
    `<rect x="0" y="660" width="600" height="140" fill="${table}"/>`,
    `<rect x="0" y="654" width="600" height="12" rx="6" fill="#d8945c"/>`,
    `<path d="M0 666 L600 666" stroke="#f6c88a" stroke-width="3" opacity="0.45"/>`,
    `<path d="M40 712 C150 704 260 714 360 706 M300 752 C400 744 500 754 590 746" fill="none" stroke="#2a1424" stroke-width="3.4" opacity="0.45"/>`,
    // table runner cloth bottom
    `<path d="M0 768 C90 758 190 766 300 762 C420 758 520 752 600 762 L600 800 L0 800 Z" fill="${s.linAt([[0, "#5a2e62"], [1, "#30183e"]], 0, 752, 0, 800)}"/>`,
    `<path d="M0 770 C90 760 190 768 300 764 C420 760 520 754 600 764" fill="none" stroke="#f0c060" stroke-width="4" opacity="0.75"/>`,
    `<path d="M0 786 C100 776 200 784 300 780 C420 776 520 770 600 780" fill="none" stroke="#b888e0" stroke-width="2.6" stroke-dasharray="8 10" opacity="0.6"/>`,
  );

  // ---- cage base (music-box plinth) ----
  s.add(
    ellipse(238, 670, 128, 26, "#12081a", 'opacity="0.55"'),
    `<path d="M126 648 C126 668 186 686 238 686 C290 686 350 668 350 648 L350 674 C350 694 290 712 238 712 C186 712 126 694 126 674 Z" fill="${s.linAt([[0, "#a85a3a"], [0.45, "#7a3e2c"], [1, "#4a2226"]], 126, 648, 350, 710)}"/>`,
    `<ellipse cx="238" cy="648" rx="114" ry="26" fill="#5a2a20"/>`,
    `<ellipse cx="238" cy="642" rx="114" ry="25" fill="${s.linAt([[0, "#d89456"], [0.5, "#a85a34"], [1, "#6e3624"]], 124, 620, 352, 666)}"/>`,
    `<ellipse cx="238" cy="640" rx="98" ry="19" fill="#3e2220" opacity="0.6"/>`,
    `<ellipse cx="238" cy="638" rx="96" ry="18" fill="#7a4028"/>`,
    `<path d="M130 656 C170 676 306 676 346 656" fill="none" stroke="#f0c060" stroke-width="4" opacity="0.85"/>`,
    // base gears & plaque
    gear(172, 686, 14, 8, "#f0c060", "#5a2e1c", 8),
    gear(292, 684, 12, 8, "#e8a04a", "#5a2e1c", 20),
    `<rect x="212" y="674" width="52" height="24" rx="6" fill="#4a2622" stroke="#f0c060" stroke-width="3"/>`,
    heart(238, 686, 7, "#f0c060", 'opacity="0.9"'),
    // feet
    `<ellipse cx="156" cy="700" rx="18" ry="8" fill="#c8883a"/><ellipse cx="320" cy="700" rx="18" ry="8" fill="#c8883a"/>`,
  );

  // warm glow inside cage
  s.add(s.halo(238, 510, 120, "#ffe0a0", 0.5, 0.4));

  // ---- cage: back bars & interior ----
  const brass = s.linAt([[0, "#fff0b4"], [0.3, "#f0c060"], [0.68, "#c48436"], [1, "#84501e"]], 140, 240, 340, 660);
  const brassD = "#8a5222";
  let backBars = "";
  for (let i = 0; i < 7; i++) {
    const bx = 176 + i * 20.6;
    backBars += `<path d="M${f(bx)} 642 Q${f(bx + (bx - 238) * 0.05)} 520 ${f(bx + (bx - 238) * 0.06)} 404" fill="none" stroke="#8a5a32" stroke-width="3.4" opacity="0.55"/>`;
  }
  backBars += `<ellipse cx="238" cy="640" rx="92" ry="19" fill="#7a4424" opacity="0.6"/>`;
  backBars += `<ellipse cx="238" cy="402" rx="88" ry="17" fill="#7a4424" opacity="0.6"/>`;
  s.add(backBars);

  // interior: swing, bell, seed cup, feather
  s.add(
    // bell hanging from crown
    strokePath("M238 404 L238 440", "#8a5222", 3.4),
    `<path d="M226 452 C226 438 250 438 250 452 L254 460 L222 460 Z" fill="${s.linAt([[0, "#fff0b4"], [1, "#c48436"]], 222, 440, 254, 460)}"/><circle cx="238" cy="464" r="4" fill="#8a5222"/>`,
    // swing
    strokePath("M196 412 C202 462 226 474 232 498", "#c8883a", 4),
    strokePath("M280 412 C274 462 250 474 244 498", "#c8883a", 4),
    `<ellipse cx="238" cy="522" rx="42" ry="11" fill="none" stroke="#8a5222" stroke-width="9"/>`,
    `<ellipse cx="238" cy="520" rx="42" ry="11" fill="none" stroke="#f0c060" stroke-width="5"/>`,
    `<path d="M200 522 L276 522 M212 532 L264 532" stroke="#c8883a" stroke-width="4" stroke-linecap="round"/>`,
    // feather resting on swing
    `<g transform="translate(238 514) rotate(-18)"><path d="M0 0 C18 -12 36 -8 46 6 C30 10 12 8 0 0 Z" fill="#ffb0c8"/><path d="M4 0 C18 -6 32 -4 42 4" fill="none" stroke="#fff0f4" stroke-width="2.6" stroke-linecap="round"/><path d="M0 0 L-12 8" stroke="#d05a7a" stroke-width="2.6" stroke-linecap="round"/></g>`,
    // seed cup
    `<path d="M262 628 L290 628 L286 644 C280 648 272 648 266 644 Z" fill="${s.linAt([[0, "#ffe6a0"], [1, "#b8742e"]], 262, 628, 290, 646)}"/>`,
    `<ellipse cx="276" cy="628" rx="14" ry="4.4" fill="#8a5222"/><circle cx="272" cy="627" r="2.6" fill="#fff0c4"/><circle cx="279" cy="626" r="2.4" fill="#f6d27a"/>`,
  );

  // ---- cage body rings & front bars ----
  let frontBars = "";
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const bx = 150 + t * 176;
    const off = (bx - 238) / 88;
    const baseY = 642 + 17 * Math.sqrt(Math.max(0, 1 - off * off));
    const topX = 238 + (bx - 238) * 0.94;
    const topY = 400 + 17 * Math.sqrt(Math.max(0, 1 - Math.min(1, Math.abs(off)) ** 2));
    // dome bar to crown
    const gx = 238 + (topX - 238) * 0.14;
    frontBars += `<path d="M${f(bx)} ${f(baseY)} Q${f(bx + off * 8)} 520 ${f(topX)} ${f(topY)}" fill="none" stroke="${brassD}" stroke-width="7.4" stroke-linecap="round"/>`;
    frontBars += `<path d="M${f(bx)} ${f(baseY)} Q${f(bx + off * 8)} 520 ${f(topX)} ${f(topY)}" fill="none" stroke="#f0c060" stroke-width="3.8" stroke-linecap="round"/>`;
    frontBars += `<path d="M${f(topX)} ${f(topY)} C${f(topX)} ${f(topY - 46)} ${f(gx + (topX - gx) * 0.42)} ${f(318)} ${f(gx)} ${f(282)}" fill="none" stroke="${brassD}" stroke-width="7" stroke-linecap="round"/>`;
    frontBars += `<path d="M${f(topX)} ${f(topY)} C${f(topX)} ${f(topY - 46)} ${f(gx + (topX - gx) * 0.42)} ${f(318)} ${f(gx)} ${f(282)}" fill="none" stroke="#f0c060" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  s.add(frontBars);
  // decorative swirl lattice on lower body
  s.add(
    `<path d="M166 594 C196 610 216 588 238 602 C260 588 280 610 310 594 M172 574 C200 588 216 568 238 580 C260 568 276 588 304 574" fill="none" stroke="#f0c060" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>`,
    // base ring
    `<ellipse cx="238" cy="644" rx="94" ry="21" fill="#6a3a1c"/>`,
    `<ellipse cx="238" cy="640" rx="94" ry="21" fill="${brass}"/>`,
    `<ellipse cx="238" cy="640" rx="94" ry="21" fill="none" stroke="#fff3cf" stroke-width="3" opacity="0.5"/>`,
    `<ellipse cx="238" cy="638" rx="78" ry="14" fill="#5a2e1c" opacity="0.4"/>`,
    // shoulder ring
    `<ellipse cx="238" cy="402" rx="92" ry="20" fill="#6a3a1c"/>`,
    `<ellipse cx="238" cy="398" rx="92" ry="20" fill="${brass}"/>`,
    `<ellipse cx="238" cy="398" rx="92" ry="20" fill="none" stroke="#fff3cf" stroke-width="3" opacity="0.5"/>`,
    `<ellipse cx="238" cy="396" rx="76" ry="13" fill="#5a2e1c" opacity="0.35"/>`,
    ...Array.from({ length: 9 }, (_, i) => {
      const a = Math.PI + (i / 8) * Math.PI;
      return rivet(238 + Math.cos(a) * 94, 640 + Math.sin(a) * 21, 3, "#8a5222") + rivet(238 + Math.cos(a) * 92, 398 + Math.sin(a) * 20, 3, "#8a5222");
    }),
    // crown collar
    `<ellipse cx="238" cy="284" rx="34" ry="11" fill="#6a3a1c"/><ellipse cx="238" cy="280" rx="34" ry="10" fill="${brass}"/>`,
  );

  // ---- cogwheel crown ----
  s.add(
    // handle loop
    `<circle cx="238" cy="136" r="26" fill="none" stroke="#5a3018" stroke-width="15"/>`,
    `<circle cx="238" cy="136" r="26" fill="none" stroke="${brass}" stroke-width="10"/>`,
    `<path d="M218 124 A26 26 0 0 1 244 112" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    `<rect x="230" y="158" width="16" height="18" rx="6" fill="#b8742e"/>`,
    // gears
    gear(158, 268, 24, 9, "#f0c060", "#7a4520", 8),
    gear(328, 258, 27, 10, "#e8904a", "#7a3418", 14),
    gear(286, 228, 28, 10, "#5fc4b8", "#1c5a64", 4),
    gear(186, 222, 27, 9, "#e8b054", "#7a4520", 18),
    gear(238, 206, 50, 14, "#8a5222", "#5a2e1c", 0),
    gear(238, 204, 46, 14, "#f0c060", "#7a4520", 0),
    `<circle cx="238" cy="204" r="18" fill="#ffe6a0"/><circle cx="238" cy="204" r="8" fill="#8a5222"/>`,
    // gear highlights
    `<path d="M200 182 A46 46 0 0 1 240 160" fill="none" stroke="#fff6dc" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
    `<circle cx="286" cy="228" r="7" fill="#ffe6a0"/><circle cx="142" cy="270" r="6" fill="#ffe6a0"/><circle cx="336" cy="260" r="6" fill="#ffe6a0"/>`,
  );

  // ---- wind-up key on the left ----
  s.add(
    `<circle cx="142" cy="596" r="16" fill="${brass}"/><circle cx="142" cy="596" r="6" fill="#8a5222"/>`,
    `<rect x="86" y="590" width="58" height="12" rx="5" fill="${brass}"/>`,
    `<circle cx="76" cy="576" r="18" fill="none" stroke="#5a3018" stroke-width="13"/><circle cx="76" cy="576" r="18" fill="none" stroke="${brass}" stroke-width="8"/>`,
    `<circle cx="76" cy="608" r="18" fill="none" stroke="#5a3018" stroke-width="13"/><circle cx="76" cy="608" r="18" fill="none" stroke="${brass}" stroke-width="8"/>`,
    `<path d="M64 568 A18 18 0 0 1 82 560 M64 600 A18 18 0 0 1 82 592" fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`,
    // rotate motion arcs
    `<path d="M52 552 C74 530 112 534 128 560" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.8"/><path d="M118 548 L130 562 L112 568" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`,
    `<path d="M56 632 C82 654 114 646 130 622" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.7"/><path d="M116 634 L132 624 L134 642" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>`,
  );

  // ---- open golden door ----
  s.add(
    `<circle cx="312" cy="566" r="9" fill="#b8742e"/><circle cx="312" cy="566" r="4" fill="#ffe6a0"/>`,
    `<circle cx="314" cy="622" r="9" fill="#b8742e"/><circle cx="314" cy="622" r="4" fill="#ffe6a0"/>`,
    `<g transform="translate(310 544) rotate(24) scale(0.84)">` +
      `<path d="M4 -76 L4 -92 A31 31 0 0 1 66 -92 L66 118 L4 118 Z" fill="#2a1428" opacity="0.18"/>`,
      `<path d="M0 118 L0 -92 A31 31 0 0 1 62 -92 L62 118 Z" fill="none" stroke="#6a3a1c" stroke-width="13" stroke-linejoin="round"/>`,
      `<path d="M0 118 L0 -92 A31 31 0 0 1 62 -92 L62 118 Z" fill="none" stroke="#f0c060" stroke-width="8" stroke-linejoin="round"/>`,
      `<path d="M8 112 L8 -90 A23 23 0 0 1 54 -90 L54 112 Z" fill="none" stroke="#c8883a" stroke-width="3.4"/>`,
      `<path d="M20 114 L20 -80 M31 114 L31 -84 M42 114 L42 -80" stroke="#f0c060" stroke-width="4.4" stroke-linecap="round"/>`,
      `<path d="M14 -34 C24 -24 38 -24 48 -34 M14 18 C24 28 38 28 48 18" fill="none" stroke="#f0c060" stroke-width="4" stroke-linecap="round"/>`,
      `<circle cx="56" cy="40" r="6" fill="#ffe6a0"/><circle cx="56" cy="40" r="2.4" fill="#8a5222"/>`,
      `<path d="M8 104 L54 104" stroke="#ffe6a0" stroke-width="3.4" opacity="0.7"/>`,
      `</g>`,
  );

  // ---- origami birds flying out ----
  const origami = (x: number, y: number, sc: number, rot: number, cLight: string, cMid: string, cDark: string): string =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    `<path d="M-30 6 L-64 -6 L-46 20 Z" fill="${cLight}"/>` +
    `<path d="M-30 6 L-46 20 L-10 14 Z" fill="${cDark}" opacity="0.85"/>` +
    `<path d="M-14 10 L-42 46 L-2 22 L10 10 Z" fill="${cDark}"/>` +
    `<path d="M-2 -8 L18 -58 L36 -24 L14 -8 Z" fill="${cLight}"/>` +
    `<path d="M-2 -8 L18 -58 L12 -18 Z" fill="${cMid}"/>` +
    `<path d="M-30 8 L4 -10 L34 -2 L14 12 L-10 16 Z" fill="${cMid}"/>` +
    `<path d="M24 -5 L42 -24 L58 -17 L44 -6 L32 4 Z" fill="${cMid}"/>` +
    `<path d="M42 -24 L58 -17 L70 -12 L54 -8 Z" fill="${cDark}"/>` +
    `<path d="M-2 -8 L18 -58 M4 -10 L14 -8 M-10 16 L-2 22 M24 -5 L42 -24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.45"/>` +
    `</g>`;
  // perched bird on door top
  s.add(origami(378, 452, 0.6, 6, "#fff0c8", "#ffd166", "#e08a3a"));
  // flying birds
  s.add(
    origami(404, 474, 0.92, -26, "#c8f8f0", "#3fb8b0", "#1c7a80"),
    origami(364, 384, 1.02, -34, "#ffe0d4", "#f47a6a", "#b8423e"),
    origami(460, 326, 1.08, -22, "#fff4c8", "#ffd166", "#e08a3a"),
    origami(400, 240, 0.98, -30, "#f0e4ff", "#b09ae8", "#7a5ab8"),
    origami(522, 214, 1.04, -12, "#fffbe8", "#8fe0d4", "#2e8f96"),
    origami(310, 164, 0.84, -26, "#ffe4ee", "#ff9fb8", "#d05a7a"),
    origami(560, 120, 0.66, -8, "#fff0c8", "#ffb07a", "#d86a4a"),
  );
  // glow halos behind a few big birds
  s.add(
    s.halo(460, 326, 52, "#ffe6a0", 0.3, 0.4),
    s.halo(364, 384, 48, "#ffd0c0", 0.28, 0.4),
    s.halo(404, 474, 44, "#b8f4ec", 0.3, 0.4),
  );
  // sparkles & music notes trailing from cage door
  s.add(
    s.halo(344, 520, 40, "#ffe6a0", 0.3, 0.4),
    note(346, 524, 0.78, "#ffe6a0", { type: "eighth", rot: -10 }),
    note(398, 420, 0.7, "#ffd0e0", { type: "eighth", rot: 10 }),
    note(424, 292, 0.76, "#b8f4ec", { type: "beamed", rot: -6 }),
    note(480, 384, 0.68, "#ffe6a0", { type: "single", rot: 8 }),
    note(342, 288, 0.62, "#ffe6a0", { type: "eighth", rot: -8 }),
    note(556, 274, 0.6, "#ffd0e0", { type: "eighth", rot: 12 }),
    clef(466, 414, 0.58, "#ffe6a0", 4.2, 0.9, 8),
    sparkle(436, 420, 6, "#fff6dc", 0.9, 12), sparkle(342, 454, 6, "#ffe9b8", 0.9, -10),
    sparkle(492, 278, 7, "#fff6dc", 0.9, 8), sparkle(366, 214, 6, "#ffd9e8", 0.85), sparkle(544, 182, 6, "#fff3d0", 0.85),
    dust(2432, 24, [330, 560], [540, 180], 70, ["#ffe6a0", "#ffd0e0", "#b8f4ec"], { rMax: 2.6, sparkle: 0.4, oMin: 0.4, oMax: 0.95 }),
  );

  // ---- table props: candle, loose gears, feather ----
  s.add(
    // brass candlestick right
    s.halo(520, 598, 96, "#ffcf7a", 0.6, 0.36),
    `<ellipse cx="520" cy="662" rx="34" ry="10" fill="#3a1a24" opacity="0.6"/>`,
    `<ellipse cx="520" cy="658" rx="30" ry="9" fill="#c8883a"/><ellipse cx="520" cy="655" rx="30" ry="8" fill="#f0c060"/>`,
    `<path d="M514 654 L518 616 L522 616 L526 654 Z" fill="${brass}"/>`,
    `<ellipse cx="520" cy="616" rx="16" ry="5" fill="#e8b054"/>`,
    `<rect x="512" y="578" width="16" height="40" rx="5" fill="#fff3dc"/>`,
    `<path d="M512 584 C510 592 512 598 514 600 M528 588 C530 594 529 600 527 602" stroke="#ffe6b8" stroke-width="3.4" stroke-linecap="round" fill="none" opacity="0.8"/>`,
    `<path d="M520 566 C530 578 528 590 520 592 C512 590 510 578 520 566 Z" fill="${s.radAt([[0, "#fffbe8"], [0.5, "#ffd166"], [1, "#ff8a3a"]], 520, 582, 16)}" filter="${s.glow(5, 2)}"/>`,
    `<path d="M520 576 C525 582 524 588 520 590 C516 588 515 582 520 576 Z" fill="#fff6d0"/>`,
    // scattered loose gears
    gear(438, 720, 20, 9, "#c8883a", "#5a2e1c", 8),
    gear(398, 744, 13, 8, "#e8a04a", "#5a2e1c", 20),
    `<circle cx="466" cy="746" r="6" fill="#f0c060"/><circle cx="466" cy="746" r="2.4" fill="#8a5222"/>`,
    // fallen origami feather / folded paper
    `<g transform="translate(356 730) rotate(-14)"><path d="M0 0 L38 -12 L52 4 L18 14 Z" fill="#b09ae8"/><path d="M0 0 L38 -12 L26 2 Z" fill="#e0d0ff"/><path d="M26 2 L52 4 L18 14 Z" fill="#7a5ab8"/></g>`,
    // tiny fallen gear near cage base
    gear(120, 730, 12, 8, "#e8b054", "#5a2e1c", 12),
  );

  s.vignette(0.44, "#12061e");
}

/* ================================================================== */
/* 244 — The Cloud Harvester                                           */
/* ================================================================== */

export function card244(s: Scene): void {
  const sky = s.lin([
    [0, "#2b86d2"],
    [0.3, "#5cb4e6"],
    [0.58, "#96daee"],
    [0.8, "#cdf0e6"],
    [1, "#f6f2c8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun & clouds
  s.add(s.halo(520, 88, 190, "#fff4c8", 0.75, 0.32));
  s.add(`<circle cx="520" cy="88" r="38" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 520, 88, 44)}" filter="${s.glow(9, 2)}"/>`);
  s.add(
    cloud(492, 178, 190, "#ffffff", 0.9),
    cloud(118, 150, 170, "#ffffff", 0.86),
    cloud(330, 84, 130, "#f6fdff", 0.82),
    cloud(556, 340, 140, "#f4fbff", 0.78),
    cloud(350, 600, 180, "#ffffff", 0.62),
    cloud(44, 566, 120, "#f6fdff", 0.55),
  );
  s.add(gull(404, 104, 0.48, "#5a7a8a", 0.5, 3), gull(438, 90, 0.34, "#5a7a8a", 0.45, 3), gull(170, 240, 0.4, "#5a7a8a", 0.42, 3));

  // distant hills & patchwork fields
  s.add(ridge([[0, 626], [110, 592], [230, 612], [350, 584], [470, 610], [600, 592]], "#9fdc9c", 820, { opacity: 0.92 }));
  s.add(ridge([[0, 664], [130, 638], [260, 654], [400, 630], [530, 652], [600, 644]], s.linAt([[0, "#7ccc72"], [1, "#4fa864"]], 0, 634, 0, 700), 820));
  // patchwork farmland on mid hills
  s.add(
    `<path d="M24 664 C80 648 150 650 196 662 L176 686 C120 678 66 680 10 690 Z" fill="#f2d27a" opacity="0.85"/>`,
    `<path d="M198 652 C250 640 310 644 356 654 L342 678 C290 668 244 670 192 678 Z" fill="#a8dc78" opacity="0.9"/>`,
    `<path d="M360 646 C420 636 490 642 548 656 L530 678 C472 666 414 666 356 674 Z" fill="#f0c060" opacity="0.8"/>`,
    `<path d="M60 660 L84 662 M110 656 L134 660 M160 656 L182 660 M220 650 L244 652 M270 648 L294 652 M320 650 L342 654 M384 648 L408 650 M440 646 L464 650 M494 650 L518 654" stroke="#4f9a5c" stroke-width="3" opacity="0.5"/>`,
    // tiny village & trees
    roundTree(120, 650, 22, 22, "#6a4a32", "#4aa86a", "#9fe0a0"),
    roundTree(468, 648, 24, 24, "#6a4a32", "#46a06a", "#9fe0a0"),
    roundTree(510, 656, 18, 18, "#6a4a32", "#3f9666", "#8fd898"),
    `<g transform="translate(250 640)"><rect x="-12" y="-10" width="24" height="16" fill="#fff0d8"/><path d="M-16 -10 L0 -22 L16 -10 Z" fill="#d86a4a"/><rect x="-4" y="-3" width="8" height="9" fill="#8a5a3a"/></g>`,
    `<g transform="translate(410 640)"><rect x="-10" y="-8" width="20" height="13" fill="#fff0d8"/><path d="M-14 -8 L0 -18 L14 -8 Z" fill="#c85a44"/><rect x="-3" y="-2" width="6" height="7" fill="#8a5a3a"/></g>`,
    `<g transform="translate(548 636)"><rect x="-4" y="-34" width="8" height="34" fill="#c8884a"/><path d="M0 -32 L18 -24 L0 -16 Z" fill="#fff3dc"/><path d="M0 -32 L-14 -24 L0 -16 Z" fill="#f0c060" opacity="0.8"/><circle cx="0" cy="-24" r="4" fill="#8a5222"/></g>`,
  );
  // foreground meadow
  s.add(ridge([[0, 716], [120, 692], [260, 706], [400, 684], [530, 704], [600, 696]], s.linAt([[0, "#74c46c"], [0.42, "#48a064"], [1, "#237050"]], 0, 688, 0, 800), 820));
  s.add(ridge([[0, 772], [140, 748], [300, 764], [460, 742], [600, 760]], s.linAt([[0, "#3f9460"], [1, "#165040"]], 0, 744, 0, 800), 820));
  // foreground trees & flowers
  s.add(
    roundTree(52, 746, 42, 42, "#6a4a32", "#4aa86a", "#9fe0a0", "#ffd166"),
    roundTree(562, 746, 46, 44, "#6a4a32", "#42a068", "#9fe0a0", "#ff9fb8"),
    wildflower(112, 748, 40, 12, "#ff9fb8", "#fff0c4", "#2f7a4e", 6, -4),
    wildflower(508, 752, 44, 13, "#ffd166", "#e8933a", "#2f7a4e", 7, 4),
    wildflower(570, 788, 52, 15, "#c8b0ff", "#ffe08a", "#2f7a4e", 6, 5),
    wildflower(34, 792, 56, 16, "#fff3dc", "#ffd166", "#2f7a4e", 6, -5),
    grassTuft(86, 802, 38, "#1f6a4a"), grassTuft(172, 808, 30, "#2f7a4e"), grassTuft(438, 806, 32, "#1f6a4a"), grassTuft(586, 802, 38, "#2f7a4e"),
  );

  // ---- AIRSHIP ----
  s.add(s.halo(300, 250, 260, "#fff4d0", 0.28, 0.45));
  const brass = s.linAt([[0, "#fff0b4"], [0.3, "#f0c060"], [0.68, "#c48436"], [1, "#84501e"]], 150, 280, 430, 540);
  const brassD = s.linAt([[0, "#e0a84c"], [1, "#8a5622"]], 150, 280, 430, 540);
  const balTeal = s.linAt([[0, "#8fe8dc"], [0.35, "#3fa8a4"], [0.7, "#237c86"], [1, "#124c60"]], 196, 108, 446, 264);

  // tail fins (behind balloon)
  s.add(
    `<path d="M420 148 C446 124 470 104 492 96 C488 122 478 148 450 168 Z" fill="#f47a6a"/>`,
    `<path d="M424 144 C448 124 468 108 486 102" fill="none" stroke="#ffc0b8" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M420 232 C446 256 470 274 492 282 C488 256 478 230 450 212 Z" fill="${balTeal}"/>`,
    `<path d="M424 236 C448 256 468 270 486 276" fill="none" stroke="#b8f4ec" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M430 190 L500 190 L486 204 L444 204 Z" fill="${brass}"/>`,
    `<path d="M440 190 L480 160 L488 176 L452 200 Z" fill="#f0c060" opacity="0.9"/>`,
  );
  // balloon envelope
  s.add(
    `<path d="M196 196 C206 132 270 108 330 112 C392 116 436 148 446 188 C436 226 392 256 330 260 C270 264 206 244 196 196 Z" fill="${balTeal}"/>`,
    // cream & coral curved stripes
    `<path d="M238 118 C214 154 212 222 240 254 C214 248 202 222 200 196 C200 164 214 132 238 118 Z" fill="#fff0d8"/>`,
    `<path d="M252 114 C228 152 226 224 252 258 C280 262 304 262 326 260 C286 246 260 208 264 182 C266 158 284 128 312 114 Z" fill="#fff0d8" opacity="0.92"/>`,
    `<path d="M320 112 C346 132 352 160 348 186 C344 214 326 244 298 260 C330 262 360 254 384 242 C344 226 326 194 332 170 C336 146 352 124 376 116 Z" fill="#f47a6a" opacity="0.9"/>`,
    `<path d="M392 140 C408 158 412 180 408 200 C404 222 388 240 368 250 C392 248 414 234 428 216 C412 204 402 184 406 164 C408 152 412 142 420 134 Z" fill="#fff0d8" opacity="0.85"/>`,
    // brass bands
    `<path d="M246 118 C224 154 224 220 246 256" fill="none" stroke="${brass}" stroke-width="9"/>`,
    `<path d="M372 118 C398 146 404 198 386 236" fill="none" stroke="${brass}" stroke-width="9"/>`,
    `<path d="M222 150 C264 124 330 116 388 126" fill="none" stroke="#fff6dc" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    // patches & rivets
    `<rect x="280" y="150" width="26" height="22" rx="4" fill="#ffd166" stroke="#b8742e" stroke-width="2.4" transform="rotate(-8 293 161)"/>`,
    `<path d="M284 154 L302 166 M302 152 L284 168" stroke="#b8742e" stroke-width="2" opacity="0.6"/>`,
    rivet(252, 176, 3.2, "#8a5622"), rivet(254, 214, 3.2, "#8a5622"), rivet(374, 156, 3.2, "#8a5622"), rivet(386, 208, 3.2, "#8a5622"),
    // nose plate
    `<ellipse cx="200" cy="194" rx="20" ry="42" fill="${brass}"/><ellipse cx="200" cy="194" rx="12" ry="30" fill="#a8642a"/>`,
    // rigging ropes
    strokePath("M244 252 L252 306 M282 262 L288 308 M342 262 L346 308 M392 246 L378 304", "#6a4632", 4.4, 'opacity="0.8"'),
    strokePath("M244 252 L252 306 M282 262 L288 308 M342 262 L346 308 M392 246 L378 304", "#f6e2bc", 2.2),
  );
  // big front spinning fan on nose
  s.add(
    `<circle cx="186" cy="194" r="64" fill="none" stroke="#ffffff" stroke-width="5" stroke-dasharray="26 18" opacity="0.65"/>`,
    `<circle cx="186" cy="194" r="52" fill="none" stroke="#fff3d0" stroke-width="3.4" stroke-dasharray="16 14" opacity="0.55"/>`,
    ...[0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a} 186 194)"><ellipse cx="186" cy="150" rx="12" ry="36" fill="${a % 144 === 0 ? "#f0c060" : "#fff0d8"}"/><ellipse cx="186" cy="144" rx="4" ry="20" fill="#fff" opacity="0.5"/></g>`),
    `<circle cx="186" cy="194" r="15" fill="${brass}"/><circle cx="186" cy="194" r="6" fill="#7a4420"/>`,
  );

  // ---- gondola ----
  s.add(
    // shadow/hull
    `<path d="M238 310 L374 310 L362 362 C360 372 350 376 338 376 L274 376 C262 376 252 372 250 362 Z" fill="${s.linAt([[0, "#f0c060"], [0.4, "#c8883a"], [0.75, "#8a5222"], [1, "#5a3018"]], 238, 310, 374, 376)}"/>`,
    `<path d="M238 310 L374 310 L370 326 L242 326 Z" fill="${brass}"/>`,
    `<path d="M250 342 C290 350 322 350 362 342" fill="none" stroke="#7a4420" stroke-width="3.4" opacity="0.55"/>`,
    `<path d="M256 364 C292 372 322 372 356 364" fill="none" stroke="#ffe6a0" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    rivet(252, 318, 2.8, "#8a5222"), rivet(358, 318, 2.8, "#8a5222"),
    // roof rail
    `<path d="M244 300 L368 300" stroke="${brassD}" stroke-width="8" stroke-linecap="round"/><path d="M250 300 L250 310 M288 300 L288 310 M330 300 L330 310 M362 300 L362 310" stroke="#8a5222" stroke-width="4"/>`,
    // front porthole with pilot bear
    `<circle cx="270" cy="344" r="21" fill="${brass}"/><circle cx="270" cy="344" r="16" fill="${s.radAt([[0, "#fff3c8"], [0.6, "#ffc86a"], [1, "#c8783a"]], 266, 338, 24)}"/>`,
    `<circle cx="263" cy="334" r="5" fill="#c87438"/><circle cx="276" cy="334" r="5" fill="#c87438"/>`,
    `<ellipse cx="270" cy="348" rx="12" ry="11" fill="#dc8e4c"/>`,
    `<path d="M256 340 C256 328 266 324 272 324 C278 324 286 330 284 340 C278 334 268 334 262 338 Z" fill="#2e7a80"/>`,
    `<ellipse cx="270" cy="350" rx="7" ry="5.4" fill="#ffe8c8"/><ellipse cx="270" cy="347" rx="2.6" ry="2" fill="#4a2a20"/>`,
    `<circle cx="263" cy="344" r="2" fill="#2a1a1a"/><circle cx="276" cy="344" r="2" fill="#2a1a1a"/>`,
    `<circle cx="261" cy="340" r="4.4" fill="${brass}"/><circle cx="261" cy="340" r="3" fill="#8fe0f0"/><circle cx="274" cy="339" r="4.4" fill="${brass}"/><circle cx="274" cy="339" r="3" fill="#8fe0f0"/>`,
    // side windows
    `<circle cx="314" cy="344" r="11" fill="${brass}"/><circle cx="314" cy="344" r="7.4" fill="#ffd97a"/><circle cx="311" cy="341" r="2.4" fill="#fff" opacity="0.8"/>`,
    `<circle cx="342" cy="344" r="11" fill="${brass}"/><circle cx="342" cy="344" r="7.4" fill="#ffd97a"/><circle cx="339" cy="341" r="2.4" fill="#fff" opacity="0.8"/>`,
    // rear propeller
    `<circle cx="384" cy="336" r="28" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-dasharray="14 12" opacity="0.6"/>`,
    `<ellipse cx="384" cy="318" rx="8" ry="20" fill="#f0c060"/><ellipse cx="398" cy="344" rx="8" ry="20" fill="#fff0d8" transform="rotate(120 384 336)"/><ellipse cx="370" cy="344" rx="8" ry="20" fill="#f0c060" transform="rotate(-120 384 336)"/>`,
    `<circle cx="384" cy="336" r="8" fill="${brass}"/><circle cx="384" cy="336" r="3.2" fill="#7a4420"/>`,
    // cloud intake funnel at front-left
    `<path d="M150 300 L212 330 L212 360 L150 390 Z" fill="${s.linAt([[0, "#fff0b4"], [0.35, "#e8b054"], [0.75, "#b8742e"], [1, "#7a4420"]], 150, 300, 214, 390)}"/>`,
    // mesh lines on funnel
    `<path d="M164 308 L164 382 M178 316 L178 374 M192 323 L192 367 M150 326 L212 338 M150 350 L212 350 M150 374 L212 362" fill="none" stroke="#7a4420" stroke-width="2.6" opacity="0.55"/>`,
    `<ellipse cx="150" cy="345" rx="15" ry="46" fill="${brass}"/>`,
    `<ellipse cx="150" cy="345" rx="10" ry="37" fill="#2a3a4a"/>`,
    `<path d="M138 320 C130 336 130 356 138 372" fill="none" stroke="#bfefff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
    // intake pipe to gondola
    `<path d="M212 338 C224 338 232 338 242 338" stroke="#6a3a1c" stroke-width="18" stroke-linecap="round"/>`,
    `<path d="M212 338 C224 338 232 338 242 338" stroke="${brass}" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M214 334 C224 334 232 334 240 334" stroke="#fff3cf" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
  );

  // ---- clouds being pulled into funnel ----
  s.add(
    cloud(84, 352, 140, "#fff6ee", 0.96),
    cloud(46, 326, 88, "#ffffff", 0.95),
    cloud(104, 376, 90, "#f6fbff", 0.92),
    `<path d="M94 300 C116 312 128 322 140 332 M112 288 C130 304 140 318 148 330 M72 380 C96 372 118 370 136 362" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M120 264 C148 276 162 296 172 314 M148 252 C168 270 178 290 184 306" fill="none" stroke="#d8f4ff" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`,
    cloud(130, 340, 44, "#ffffff", 0.9),
    sparkle(160, 330, 6, "#fff6dc", 0.9, 12), sparkle(118, 318, 5, "#ffffff", 0.85),
  );

  // ---- hanging glass jars with captured clouds ----
  const jar = (x: number, y: number, w: number, h: number, rot: number, c1: string, c2: string, hi: string) =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">` +
    s.halo(0, 6, w * 1.15, c1, 0.45, 0.4) +
    `<rect x="${f(-w * 0.28)}" y="${f(-h * 0.56)}" width="${f(w * 0.56)}" height="${f(h * 0.16)}" rx="${f(w * 0.08)}" fill="${brass}"/>` +
    `<rect x="${f(-w * 0.24)}" y="${f(-h * 0.62)}" width="${f(w * 0.48)}" height="${f(h * 0.08)}" rx="${f(w * 0.06)}" fill="#f6d27a"/>` +
    `<rect x="${f(-w * 0.2)}" y="${f(-h * 0.44)}" width="${f(w * 0.4)}" height="${f(h * 0.14)}" fill="#bfeeff" opacity="0.4"/>` +
    `<rect x="${f(-w * 0.5)}" y="${f(-h * 0.32)}" width="${f(w)}" height="${f(h * 0.82)}" rx="${f(w * 0.28)}" fill="${s.radAt([[0, hi, 0.85], [0.55, c2, 0.58], [1, "#1c628a", 0.68]], -w * 0.15, -h * 0.1, w * 0.9)}"/>` +
    cloud(0, h * 0.44, w * 0.76, c1) +
    cloud(-w * 0.12, h * 0.3, w * 0.52, c2) +
    `<rect x="${f(-w * 0.5)}" y="${f(-h * 0.32)}" width="${f(w)}" height="${f(h * 0.82)}" rx="${f(w * 0.28)}" fill="none" stroke="#1c5a78" stroke-width="2.6" opacity="0.5"/>` +
    `<rect x="${f(-w * 0.5)}" y="${f(-h * 0.32)}" width="${f(w)}" height="${f(h * 0.82)}" rx="${f(w * 0.28)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(2.4, w * 0.06))}" opacity="0.95"/>` +
    `<path d="M${f(-w * 0.32)} ${f(-h * 0.14)} C${f(-w * 0.38)} ${f(h * 0.02)} ${f(-w * 0.34)} ${f(h * 0.2)} ${f(-w * 0.26)} ${f(h * 0.36)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(2.4, w * 0.07))}" stroke-linecap="round" opacity="0.75"/>` +
    `<circle cx="${f(x * 0 + w * 0.24)}" cy="${f(h * 0.3)}" r="${f(Math.max(1.6, w * 0.045))}" fill="#fff" opacity="0.75"/>` +
    sparkle(w * 0.14, -h * 0.06, Math.max(4, w * 0.12), "#fffbe8", 0.95, 12) +
    `</g>`;
  // ropes from gondola to jars
  s.add(
    strokePath("M254 372 C240 404 232 424 230 440", "#f6e2bc", 3),
    strokePath("M292 376 C292 412 290 434 288 452", "#f6e2bc", 3),
    strokePath("M342 376 C344 408 344 428 344 444", "#f6e2bc", 3),
    strokePath("M366 360 C384 400 400 428 406 452", "#f6e2bc", 3),
    strokePath("M230 440 L230 446 M288 452 L288 456 M344 444 L344 450 M406 452 L406 458", "#c8883a", 5),
  );
  s.add(
    jar(230, 482, 56, 72, -6, "#fff0d8", "#fffaf0", "#ffe2a8"),
    jar(288, 492, 48, 62, 4, "#ffdcec", "#fff4f8", "#ffc0d8"),
    jar(344, 482, 52, 68, -3, "#d8f6ff", "#ffffff", "#b8ecff"),
    jar(408, 494, 46, 60, 7, "#fff0d0", "#fff8e8", "#ffd890"),
  );
  // sparkles around jars
  s.add(sparkle(204, 446, 5, "#fff6dc", 0.9), sparkle(314, 450, 5, "#fff3d0", 0.85), sparkle(376, 448, 6, "#fff6dc", 0.9), sparkle(436, 458, 5, "#bff4ff", 0.85));

  // ---- rope ladder on the right ----
  s.add(
    `<path d="M372 370 C386 414 400 470 410 548 M388 370 C402 414 416 470 426 548" fill="none" stroke="#8a5a32" stroke-width="5" stroke-linecap="round"/>`,
    ...Array.from({ length: 9 }, (_, i) => {
      const t = i / 8;
      const lx = 372 + t * 38 + Math.sin(t * 3) * 2;
      const rx = 388 + t * 38 + Math.sin(t * 3) * 2;
      const yy = 384 + t * 158;
      return `<path d="M${f(lx)} ${f(yy)} L${f(rx)} ${f(yy + 3)}" stroke="#e8b06a" stroke-width="5" stroke-linecap="round"/><path d="M${f(lx)} ${f(yy - 1.6)} L${f(rx)} ${f(yy + 1.4)}" stroke="#fff0c8" stroke-width="2" stroke-linecap="round" opacity="0.65"/>`;
    }),
    // tiny bird on a rung
    `<g transform="translate(414 512)"><ellipse cx="0" cy="0" rx="11" ry="10" fill="#ff9fb8"/><ellipse cx="-2" cy="3" rx="6" ry="5" fill="#fff0f4"/><circle cx="5" cy="-2" r="1.8" fill="#2a1a1a"/><path d="M10 -1 L17 1 L10 3 Z" fill="#f2a03a"/><path d="M-8 6 C-14 8 -16 14 -12 16 C-8 16 -6 10 -2 8 Z" fill="#e87a98"/></g>`,
  );

  // tiny bunny farmer on hill bottom-left, gazing up
  s.add(
    `<g transform="translate(206 748)">` +
      `<ellipse cx="0" cy="22" rx="18" ry="5" fill="#1c4a3a" opacity="0.4"/>`,
      `<path d="M-6 20 L-6 2 M6 20 L6 2" stroke="#fff3e0" stroke-width="11" stroke-linecap="round"/>`,
      `<path d="M-14 2 C-16 -14 -8 -22 0 -22 C8 -22 16 -14 14 2 Z" fill="#f47a6a"/>`,
      `<path d="M-7 -30 C-10 -46 -6 -56 -2 -54 C2 -50 2 -40 0 -32 Z" fill="#fff3e0"/><path d="M7 -32 C8 -48 12 -56 16 -52 C18 -48 14 -38 12 -30 Z" fill="#fff3e0"/>`,
      `<circle cx="2" cy="-28" r="12" fill="#fff6e8"/><circle cx="-2" cy="-30" r="2.4" fill="#3a2a2a"/><circle cx="7" cy="-30" r="2.4" fill="#3a2a2a"/>` +
      `<circle cx="-4" cy="-24" r="3" fill="#ff9a9a" opacity="0.55"/><circle cx="9" cy="-24" r="3" fill="#ff9a9a" opacity="0.55"/>`,
      `<path d="M6 -18 C16 -22 22 -34 26 -44" fill="none" stroke="#f47a6a" stroke-width="8" stroke-linecap="round"/><circle cx="27" cy="-46" r="5" fill="#ffe0c8"/>`,
      `<path d="M-10 -38 C-4 -44 8 -44 14 -38" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>`,
      `</g>`,
    // motion/sparkle between bunny and jars
    sparkle(250, 632, 6, "#fff6dc", 0.9, 12), sparkle(262, 700, 5, "#ffe9b8", 0.85),
  );

  s.add(dust(2441, 22, [60, 600], [540, 160], 110, ["#fff6dc", "#d8f8ff", "#ffe6a0"], { rMax: 2.6, sparkle: 0.35, oMin: 0.35, oMax: 0.9 }));
  s.vignette(0.26, "#143a4a");
}

/* ================================================================== */
/* 245 — The Sewing Machine Rocket                                     */
/* ================================================================== */

export function card245(s: Scene): void {
  const space = s.lin([
    [0, "#050620"],
    [0.25, "#0c1240"],
    [0.52, "#1a1c5a"],
    [0.78, "#2e2268"],
    [1, "#452a70"],
  ]);
  s.add(`<rect width="600" height="800" fill="${space}"/>`);
  // nebula washes
  s.add(
    `<ellipse cx="120" cy="620" rx="190" ry="100" fill="#3fa8c8" opacity="0.16" filter="${s.blur(30)}"/>`,
    `<ellipse cx="510" cy="520" rx="170" ry="110" fill="#c05a9a" opacity="0.15" filter="${s.blur(30)}"/>`,
    `<ellipse cx="250" cy="460" rx="190" ry="120" fill="#6a4ac8" opacity="0.14" filter="${s.blur(30)}"/>`,
  );
  // stars & cross stitches
  s.add(starfield(2451, 86, [0, 0, 600, 800], ["#fff6dc", "#ffe6a8", "#bcd4ff", "#e8d8ff"], { rMin: 0.5, rMax: 2.2, sparkle: 0.25, sparkleR: 8, oMin: 0.35, oMax: 1 }));
  const xStitch = (x: number, y: number, r: number, c: string, o = 1): string =>
    `<g transform="translate(${f(x)} ${f(y)})" opacity="${f(o)}"><path d="M${f(-r)} ${f(-r)} L${f(r)} ${f(r)} M${f(-r)} ${f(r)} L${f(r)} ${f(-r)}" stroke="${c}" stroke-width="${f(Math.max(2, r * 0.28))}" stroke-linecap="round"/><path d="M${f(-r * 0.5)} 0 L0 ${f(-r * 0.5)} L${f(r * 0.5)} 0 L0 ${f(r * 0.5)} Z" fill="${c}" opacity="0.85"/></g>`;
  s.add(
    xStitch(80, 84, 7, "#ffe6a0", 0.9), xStitch(214, 52, 6, "#bcd4ff", 0.85), xStitch(330, 104, 8, "#ffe6a0", 0.9),
    xStitch(566, 62, 7, "#fff6dc", 0.85), xStitch(52, 330, 6, "#e8d8ff", 0.8), xStitch(186, 334, 7, "#8fe8e0", 0.85),
    xStitch(328, 636, 7, "#ffe6a0", 0.85), xStitch(566, 720, 8, "#ffd0e0", 0.8), xStitch(92, 716, 6, "#8fe8e0", 0.75),
    xStitch(284, 754, 6, "#ffe6a0", 0.8), xStitch(516, 606, 6, "#bcd4ff", 0.8),
  );

  // ---- big moon upper-right ----
  s.add(s.halo(450, 190, 240, "#ffe6b0", 0.55, 0.34));
  const moonG = s.radAt([[0, "#fffdf0"], [0.5, "#fff0c4"], [0.82, "#f2cf96"], [1, "#dcaa70"]], 430, 164, 120);
  s.add(
    `<circle cx="450" cy="190" r="80" fill="${moonG}"/>`,
    `<circle cx="450" cy="190" r="80" fill="${s.radAt([[0, "#ffffff", 0.35], [0.55, "#ffffff", 0], [1, "#b07a4a", 0.32]], 424, 154, 100)}"/>`,
    // craters
    `<ellipse cx="422" cy="160" rx="17" ry="14" fill="#e2b888" opacity="0.62"/><ellipse cx="419" cy="156" rx="10" ry="7" fill="#f6dcb4" opacity="0.6"/>`,
    `<ellipse cx="474" cy="216" rx="21" ry="17" fill="#e2b888" opacity="0.55"/><ellipse cx="470" cy="211" rx="12" ry="8" fill="#f6dcb4" opacity="0.55"/>`,
    `<ellipse cx="488" cy="162" rx="11" ry="9" fill="#e2b888" opacity="0.55"/><ellipse cx="486" cy="159" rx="6" ry="4" fill="#f6dcb4" opacity="0.55"/>`,
    `<ellipse cx="430" cy="222" rx="10" ry="8" fill="#e2b888" opacity="0.5"/>`,
    `<ellipse cx="462" cy="148" rx="7" ry="5.6" fill="#e2b888" opacity="0.5"/>`,
    `<ellipse cx="406" cy="198" rx="6" ry="5" fill="#e2b888" opacity="0.45"/>`,
    `<path d="M384 164 A78 78 0 0 1 452 114" fill="none" stroke="#fffdf4" stroke-width="7" stroke-linecap="round" opacity="0.65"/>`,
    `<circle cx="450" cy="190" r="80" fill="none" stroke="#ffe6a8" stroke-width="3" opacity="0.5"/>`,
  );

  // ---- button planet upper-left ----
  s.add(s.halo(104, 186, 110, "#8fe0e0", 0.45, 0.36));
  s.add(
    `<ellipse cx="104" cy="166" rx="66" ry="18" fill="none" stroke="#ffe6a8" stroke-width="2.6" stroke-dasharray="8 8" transform="rotate(-24 104 166)" opacity="0.75"/>`,
    `<circle cx="104" cy="186" r="34" fill="#3a2a6e"/>`,
    `<circle cx="104" cy="186" r="31" fill="${s.radAt([[0, "#b0a0f0"], [0.55, "#6a5ac0"], [1, "#3a2a7e"]], 94, 174, 44)}"/>`,
    `<circle cx="104" cy="186" r="25" fill="none" stroke="#ffd0e8" stroke-width="2.6" stroke-dasharray="5 6" opacity="0.75"/>`,
    `<circle cx="96" cy="179" r="5" fill="#2a1c54"/><circle cx="112" cy="179" r="5" fill="#2a1c54"/><circle cx="96" cy="194" r="5" fill="#2a1c54"/><circle cx="112" cy="194" r="5" fill="#2a1c54"/>`,
    `<path d="M96 179 L112 194 M112 179 L96 194" stroke="#ffe6b0" stroke-width="3.4" stroke-linecap="round"/>`,
    `<path d="M86 172 C90 162 100 156 110 158" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round" opacity="0.5"/>`,
    // tiny stitched moonlet & sparkles
    `<circle cx="166" cy="118" r="9" fill="#ffd0e8"/><circle cx="163" cy="115" r="3" fill="#fff" opacity="0.7"/>`,
    `<path d="M140 124 L154 124 M147 117 L147 131" stroke="#ffe6a8" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>`,
  );

  // ---- golden thread trail looping to the moon ----
  const threadD = "M368 494 C432 534 546 516 568 438 C592 360 516 304 462 342 C410 378 434 452 502 448 C560 444 596 366 566 292 C538 224 480 208 436 176 C410 154 384 156 368 178 C358 194 364 214 388 222";
  s.add(
    strokePath(threadD, "#4a2a10", 12.4, 'opacity="0.35"'),
    strokePath(threadD, "#d8942a", 8.4),
    strokePath(threadD, "#ffd166", 5.6),
    strokePath(threadD, "#fff6d8", 5.6, 'stroke-dasharray="2.4 17"'),
    strokePath(threadD, "#fffbe8", 1.8, 'opacity="0.65"'),
    // cross stitch marks along the thread
    xStitch(468, 502, 6, "#ffe6a0", 0.95), xStitch(552, 462, 6, "#fff6dc", 0.95), xStitch(568, 358, 6, "#ffe6a0", 0.95),
    xStitch(498, 326, 6, "#fff6dc", 0.9), xStitch(508, 438, 6, "#ffe6a0", 0.95), xStitch(586, 404, 5, "#ffd0e0", 0.9),
    xStitch(548, 246, 6, "#fff6dc", 0.95), xStitch(462, 188, 7, "#ffe6a0", 0.95), xStitch(384, 184, 6, "#fff6dc", 0.9),
    sparkle(380, 226, 9, "#fffbe8", 0.95, 12), sparkle(568, 438, 8, "#fff6dc", 0.9, 8), star5(436, 176, 8, "#fff6dc", 0.95, -90),
  );

  // ---- exhaust flame & smoke (down-left of machine) ----
  s.add(s.halo(86, 638, 150, "#ff9a5a", 0.45, 0.38));
  const flameGrad = s.linAt([[0, "#fff6c8"], [0.28, "#ffd166"], [0.58, "#ff8a4a"], [0.82, "#e8486a"], [1, "#8a2a8a"]], 146, 574, 12, 700);
  s.add(
    cloud(34, 690, 96, "#d8a0d8", 0.28),
    cloud(82, 726, 110, "#b888d0", 0.25),
    `<path d="M136 568 C104 574 72 586 42 606 C24 618 12 634 4 656 C28 652 50 646 70 634 C54 658 36 680 20 706 C56 696 92 672 116 642 C140 612 150 586 136 568 Z" fill="${flameGrad}"/>`,
    `<path d="M134 580 C108 586 82 596 58 614 C44 624 34 636 28 650 C48 644 66 636 82 624 C70 644 58 662 46 682 C74 668 98 648 114 622 C130 600 140 586 134 580 Z" fill="${s.linAt([[0, "#fff6c8"], [0.5, "#ffcf6a"], [1, "#ff7a4a"]], 136, 580, 34, 680)}"/>`,
    `<path d="M132 590 C114 594 96 602 82 614 C74 620 68 628 64 636 C78 630 92 622 102 612 C96 624 88 636 80 648 C98 636 112 620 122 604 Z" fill="#fffbe0"/>`,
    // embers & sparks
    `<circle cx="56" cy="612" r="4" fill="#ffe08a"/><circle cx="30" cy="640" r="3" fill="#ffd166"/><circle cx="68" cy="664" r="3.4" fill="#ff9a6a"/><circle cx="42" cy="690" r="2.6" fill="#ffe9a8"/><circle cx="94" cy="640" r="3" fill="#fff3c8"/><circle cx="14" cy="664" r="2.8" fill="#ffd0a0"/>`,
    sparkle(60, 636, 8, "#fff6dc", 0.95, 12), sparkle(28, 682, 6, "#ffe08a", 0.9, -10), sparkle(100, 660, 6, "#ffd0a0", 0.85),
  );

  // ---- sewing machine rocket (tilted up-right) ----
  s.add(s.halo(262, 486, 210, "#ffe6b0", 0.25, 0.45));
  const lacquer = s.linAt([[0, "#3a5a7a"], [0.28, "#1c3048"], [0.62, "#101c30"], [1, "#070e1c"]], 130, 380, 400, 570);
  const lacquer2 = s.linAt([[0, "#2e4a66"], [0.5, "#16283e"], [1, "#0a1424"]], 130, 400, 380, 560);
  const gold = s.linAt([[0, "#fff0b4"], [0.35, "#f0c060"], [0.72, "#c48436"], [1, "#8a5222"]], 100, 360, 420, 600);
  // nozzle (global)
  s.add(
    `<path d="M156 560 L126 548 L110 574 L108 608 L124 630 L160 624 Z" fill="${s.linAt([[0, "#f0c060"], [0.5, "#b8742e"], [1, "#6a3a1c"]], 110, 550, 160, 626)}"/>`,
    `<ellipse cx="118" cy="589" rx="14" ry="36" fill="#8a4e22" transform="rotate(22 118 589)"/>`,
    `<ellipse cx="116" cy="589" rx="9" ry="28" fill="#2a1414" transform="rotate(22 116 589)"/>`,
    `<path d="M132 560 L120 588 L132 618" fill="none" stroke="#ffe6a0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
  );
  s.add(
    `<g transform="translate(252 488) rotate(-24)">` +
      // base bed
      `<rect x="-128" y="24" width="264" height="42" rx="14" fill="${lacquer}"/>`,
      `<rect x="-124" y="54" width="254" height="14" rx="7" fill="${gold}"/>`,
      `<path d="M-114 32 C-70 26 -20 26 20 32 M44 32 C74 28 102 30 124 36" fill="none" stroke="#f0c060" stroke-width="3.6" stroke-linecap="round" opacity="0.8"/>`,
      `<path d="M-98 46 C-74 40 -50 46 -46 54 C-42 60 -52 64 -56 58 M-10 46 C14 40 38 46 42 54 C46 60 36 64 32 58" fill="none" stroke="#ffe6a0" stroke-width="2.8" stroke-linecap="round" opacity="0.65"/>`,
      `<path d="M-118 36 L-118 58 M122 40 L122 58" stroke="#ffe6a0" stroke-width="3" opacity="0.5"/>`,
      // stitch plate & little starry fabric under the needle
      `<rect x="64" y="26" width="62" height="9" rx="4" fill="#f0c060" opacity="0.9"/>`,
      `<path d="M62 26 C82 18 108 20 130 26 L126 42 C104 36 82 36 64 42 Z" fill="#2a3a8a"/>`,
      `<path d="M70 30 C90 24 108 26 124 30" fill="none" stroke="#ffe08a" stroke-width="2.8" stroke-dasharray="5 5" stroke-linecap="round"/>`,
      star5(86, 28, 3.4, "#fff3d0", 0.9, -90), star5(108, 27, 3, "#ffd0e8", 0.9, -90),
      // thimble nose cone
      `<path d="M126 26 C160 28 176 38 178 46 C176 54 160 64 126 66 Z" fill="${gold}"/>`,
      `<path d="M132 34 C154 36 166 42 170 46 C166 50 154 56 132 58" fill="none" stroke="#fff3cf" stroke-width="3" opacity="0.55"/>`,
      ...[[138, 38], [150, 36], [162, 40], [142, 46], [154, 44], [166, 46], [138, 54], [150, 52], [162, 52], [144, 60], [156, 60]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="2.6" fill="#8a5222" opacity="0.65"/>`),
      // column
      `<path d="M-114 28 C-120 -28 -116 -94 -98 -120 C-86 -136 -60 -132 -56 -110 C-48 -76 -52 -24 -48 28 Z" fill="${lacquer}"/>`,
      `<path d="M-108 24 C-112 -30 -108 -84 -94 -106" fill="none" stroke="#7fc8e0" stroke-width="5" stroke-linecap="round" opacity="0.4"/>`,
      `<path d="M-98 -104 C-84 -118 -68 -108 -78 -92 C-86 -82 -98 -88 -94 -98 M-88 -68 C-76 -78 -64 -66 -74 -54 M-92 -36 C-80 -44 -70 -34 -78 -24" fill="none" stroke="#f0c060" stroke-width="3.6" stroke-linecap="round" opacity="0.85"/>`,
      leaf(-84, -84, 18, 40, "#f0c060", "#fff3cf"), leaf(-80, -52, 16, -140, "#e8b054", "#fff3cf"),
      // arm
      `<path d="M-84 -126 C-36 -144 44 -142 90 -120 C104 -112 108 -98 106 -84 L-58 -80 C-74 -88 -86 -102 -84 -126 Z" fill="${lacquer2}"/>`,
      `<path d="M-76 -128 C-32 -140 40 -138 86 -118" fill="none" stroke="#8fe0e8" stroke-width="4.4" stroke-linecap="round" opacity="0.45"/>`,
      `<path d="M-68 -90 L90 -92" fill="none" stroke="#f0c060" stroke-width="3.4" opacity="0.85"/>`,
      // ornate gold filigree on arm
      `<path d="M-56 -108 C-40 -122 -22 -112 -30 -98 C-36 -88 -50 -94 -46 -104 M-16 -108 C2 -120 18 -108 10 -96 C4 -86 -10 -92 -6 -102 M28 -106 C46 -114 58 -102 50 -92" fill="none" stroke="#f0c060" stroke-width="3.4" stroke-linecap="round" opacity="0.9"/>`,
      flowerHead(68, -104, 9, "#f0c060", "#fff3dc", 6, 8),
      leaf(56, -96, 15, 140, "#e8b054", "#fff3cf"), leaf(82, -98, 14, -32, "#e8b054", "#fff3cf"),
      // needle head block
      `<path d="M86 -114 C108 -116 124 -104 126 -86 L126 -36 C126 -20 114 -12 102 -14 L86 -18 Z" fill="${lacquer}"/>`,
      `<path d="M108 -108 C118 -102 122 -92 122 -84" fill="none" stroke="#8fe0e8" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
      `<circle cx="108" cy="-72" r="7" fill="${gold}"/><circle cx="108" cy="-72" r="3" fill="#7a4420"/>`,
      `<circle cx="108" cy="-36" r="5" fill="${gold}"/>`,
      // needle bar, needle & presser foot
      `<rect x="98" y="-20" width="9" height="42" rx="4" fill="#e8e2d4"/>`,
      `<path d="M102.5 22 L102.5 50" stroke="#fffbe8" stroke-width="3.6" stroke-linecap="round"/>`,
      `<path d="M92 28 L112 28 L118 34 L94 34" fill="none" stroke="${gold}" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>`,
      // tension disc
      `<circle cx="76" cy="-82" r="8" fill="${gold}"/><circle cx="76" cy="-82" r="3" fill="#7a4420"/>`,
      // thread from spool to needle
      `<path d="M40 -138 C68 -128 58 -100 76 -86 C92 -74 98 -40 102 -18 C104 4 103 28 102.5 46" fill="none" stroke="#4a2a10" stroke-width="5.4" opacity="0.4"/>`,
      `<path d="M40 -138 C68 -128 58 -100 76 -86 C92 -74 98 -40 102 -18 C104 4 103 28 102.5 46" fill="none" stroke="#ffd166" stroke-width="3.4" stroke-linecap="round"/>`,
      // spool on top
      `<rect x="30" y="-158" width="6" height="20" rx="3" fill="${gold}"/>`,
      `<rect x="10" y="-152" width="44" height="10" rx="4" fill="${gold}"/>`,
      `<rect x="14" y="-144" width="36" height="26" rx="5" fill="#e8a83a"/>`,
      `<path d="M18 -138 L46 -138 M17 -131 L47 -131 M19 -124 L45 -124" stroke="#fff0b0" stroke-width="2.4" opacity="0.7"/>`,
      `<rect x="10" y="-122" width="44" height="10" rx="4" fill="${gold}"/>`,
      `<ellipse cx="32" cy="-142" rx="18" ry="4" fill="#ffe6a0" opacity="0.5"/>`,
      // handwheel on column left
      `<g transform="translate(-126 -40)">` +
        `<circle r="34" fill="#0c1626"/><circle r="34" fill="none" stroke="#7a4420" stroke-width="9"/><circle r="34" fill="none" stroke="${gold}" stroke-width="5"/>`,
        `<circle r="23" fill="none" stroke="#c8883a" stroke-width="4"/>`,
        [0, 45, 90, 135].map((a) => `<line x1="${f(-Math.cos((a * Math.PI) / 180) * 30)}" y1="${f(-Math.sin((a * Math.PI) / 180) * 30)}" x2="${f(Math.cos((a * Math.PI) / 180) * 30)}" y2="${f(Math.sin((a * Math.PI) / 180) * 30)}" stroke="#f0c060" stroke-width="5" stroke-linecap="round"/>`).join(""),
        `<circle r="11" fill="${gold}"/><circle r="4.4" fill="#7a4420"/>`,
        `<circle cx="-30" cy="-24" r="7" fill="#e85a5a"/>`,
        `<path d="M-26 -22 A28 28 0 0 1 -4 -30" fill="none" stroke="#fff6dc" stroke-width="3.6" stroke-linecap="round" opacity="0.65"/>`,
        `</g>`,
      `<path d="M-150 -70 C-166 -52 -162 -20 -142 -6" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.75"/><path d="M-148 -12 L-140 -4 L-152 4" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>`,
      // small side gears
      gear(-64, 40, 11, 8, "#e8b054", "#4a2a18", 10),
      `</g>`,
  );

  // ---- bottom cloud wisps ----
  s.add(
    cloud(58, 804, 230, "#5a3a8a", 0.55),
    cloud(542, 806, 230, "#4a347e", 0.55),
    cloud(300, 812, 280, "#3a2a6a", 0.45),
    `<path d="M8 764 C42 744 84 752 112 738 M488 756 C522 736 560 746 594 728" fill="none" stroke="#b89ae0" stroke-width="4" stroke-linecap="round" opacity="0.35"/>`,
  );
  // tiny distant moon-thread star sparkles
  s.add(sparkle(306, 314, 7, "#fff6dc", 0.9, 12), sparkle(540, 548, 6, "#ffe9b8", 0.85), sparkle(164, 272, 5, "#bcd4ff", 0.8), sparkle(396, 626, 6, "#fff6dc", 0.85));
  s.vignette(0.44, "#04041a");
}

/* ================================================================== */
/* 246 — The Impossible Bookshelf                                      */
/* ================================================================== */

function sampleCurve(pts: Pt[], n: number): Array<{ x: number; y: number; ang: number }> {
  const dense: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    for (let k = 0; k < 20; k++) {
      const t = k / 20;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const y =
        0.5 *
        (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      dense.push([x, y]);
    }
  }
  dense.push(pts[pts.length - 1]);
  const cum: number[] = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  }
  const total = cum[cum.length - 1];
  const out: Array<{ x: number; y: number; ang: number }> = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    const target = (k / (n - 1)) * total;
    while (j < cum.length - 2 && cum[j + 1] < target) j++;
    const seg = cum[j + 1] - cum[j] || 1;
    const u = (target - cum[j]) / seg;
    const x = dense[j][0] + (dense[j + 1][0] - dense[j][0]) * u;
    const y = dense[j][1] + (dense[j + 1][1] - dense[j][1]) * u;
    const a = Math.min(dense.length - 1, j + 2);
    const b = Math.max(0, j - 2);
    const ang = (Math.atan2(dense[a][1] - dense[b][1], dense[a][0] - dense[b][0]) * 180) / Math.PI;
    out.push({ x, y, ang });
  }
  return out;
}

export function card246(s: Scene): void {
  const bg = s.lin([
    [0, "#081428"],
    [0.28, "#0f2444"],
    [0.55, "#173a54"],
    [0.78, "#1c3048"],
    [1, "#0c162c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // dreamy light pools & nebula swirls
  s.add(
    `<ellipse cx="120" cy="640" rx="220" ry="140" fill="#2a8a8a" opacity="0.2" filter="${s.blur(34)}"/>`,
    `<ellipse cx="470" cy="240" rx="200" ry="150" fill="#7a4a9a" opacity="0.22" filter="${s.blur(34)}"/>`,
    `<ellipse cx="360" cy="520" rx="190" ry="170" fill="#ffb45a" opacity="0.2" filter="${s.blur(34)}"/>`,
    `<ellipse cx="280" cy="760" rx="240" ry="110" fill="#3a5ac8" opacity="0.16" filter="${s.blur(30)}"/>`,
  );
  s.add(starfield(2461, 50, [0, 0, 600, 800], ["#fff6dc", "#ffe6a8", "#bcd4ff", "#a8f0e4"], { rMin: 0.5, rMax: 2.2, sparkle: 0.3, sparkleR: 7, oMin: 0.3, oMax: 0.95 }));
  s.add(s.halo(352, 512, 210, "#ffcf8a", 0.35, 0.42));

  // ---- floating open-book helper ----
  const openBook = (x: number, y: number, sc: number, rot: number, cover: string, pageA: string, pageB: string): string =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    `<path d="M0 -2 C-16 -15 -34 -14 -48 -5 L-48 17 C-34 9 -16 10 0 21 C16 10 34 9 48 17 L48 -5 C34 -14 16 -15 0 -2 Z" fill="${cover}"/>` +
    `<path d="M0 -5 C-16 -17 -34 -16 -48 -7 L-48 14 C-34 6 -16 7 0 18 Z" fill="${pageA}"/>` +
    `<path d="M0 -5 C16 -17 34 -16 48 -7 L48 14 C34 6 16 7 0 18 Z" fill="${pageB}"/>` +
    `<path d="M0 -5 L0 18" stroke="#b8885a" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M-38 -2 C-28 -7 -18 -6 -8 -1 M-38 4 C-28 -1 -18 0 -8 5 M-38 10 C-28 5 -18 6 -8 11 M10 -1 C20 -6 30 -7 38 -3 M10 5 C20 0 30 -1 38 3 M10 11 C20 6 30 5 38 9" fill="none" stroke="#b89a7a" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M-48 -5 L-48 17 M48 -5 L48 17" stroke="${cover}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M-40 -12 C-26 -18 -14 -17 -4 -12" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.5"/>` +
    `</g>`;

  // ---- distant floating books & pages (background) ----
  s.add(
    openBook(84, 156, 0.86, -16, "#3fa8a4", "#fff6e4", "#ffe8c8"),
    openBook(196, 96, 0.66, 12, "#e8705a", "#fff6e4", "#ffecc8"),
    openBook(342, 112, 0.74, -8, "#b09ae8", "#fff6e4", "#ffe8c8"),
    openBook(470, 104, 0.62, 14, "#f0b040", "#fff6e4", "#ffecc8"),
    openBook(136, 548, 0.74, 14, "#3fa8a4", "#fff6e4", "#ffecc8"),
    openBook(520, 694, 0.82, -8, "#f0b040", "#fff6e4", "#ffe8c8"),
  );
  // drifting pages
  for (const [px, py, pr, psc, pc] of [
    [140, 172, -22, 1, "#fff6e4"], [268, 86, 12, 0.8, "#ffecc8"], [412, 138, -14, 0.9, "#fff6e4"],
    [548, 152, 18, 0.8, "#ffe8c8"], [64, 344, -18, 0.9, "#fff6e4"], [560, 596, -12, 0.9, "#ffecc8"],
    [452, 642, 16, 0.75, "#fff6e4"],
  ] as const) {
    s.add(
      `<g transform="translate(${px} ${py}) rotate(${pr}) scale(${psc})"><path d="M-14 -10 C-6 -14 6 -14 14 -10 L16 10 C8 6 -4 6 -14 10 Z" fill="${pc}"/><path d="M-8 -5 L6 -5 M-8 0 L6 0 M-7 5 L4 5" stroke="#b89a7a" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/></g>`,
    );
  }

  // ---- impossible bookshelf staircase ----
  const way: Pt[] = [
    [6, 804], [78, 774], [158, 746], [242, 718], [326, 690], [406, 656], [472, 606], [510, 540],
    [508, 472], [464, 418], [396, 388], [316, 376], [242, 384], [182, 406],
    [136, 368], [124, 310], [146, 252], [198, 212], [268, 192], [342, 188], [412, 198], [470, 222], [516, 258],
  ];
  const samples = sampleCurve(way, 22);
  const scAt = (k: number) => 1 - 0.26 * (k / (samples.length - 1));
  // handrail behind steps
  const railPts: Pt[] = samples.map((sp, k) => [sp.x + 5 * scAt(k), sp.y - 42 * scAt(k)]);
  const railD = smoothPath(railPts, 0.5);
  let railSvg = strokePath(railD, "#4a2618", 9, 'opacity="0.55"');
  railSvg += strokePath(railD, "#b8743e", 5.4);
  railSvg += strokePath(railD, "#ffd98a", 1.8, 'opacity="0.65"');
  let postsSvg = "";
  samples.forEach((sp, k) => {
    if (k % 4 === 0) {
      const sc = scAt(k);
      const rx = sp.x + 5 * sc;
      const ry = sp.y - 42 * sc;
      postsSvg += `<path d="M${f(sp.x)} ${f(sp.y - 8 * sc)} L${f(rx)} ${f(ry)}" stroke="#5a3018" stroke-width="6.4" stroke-linecap="round"/>`;
      postsSvg += `<path d="M${f(sp.x)} ${f(sp.y - 8 * sc)} L${f(rx)} ${f(ry)}" stroke="#c8883a" stroke-width="3.4" stroke-linecap="round"/>`;
      postsSvg += `<circle cx="${f(rx)}" cy="${f(ry)}" r="${f(5.4 * sc)}" fill="#f0c060"/>`;
    }
  });
  s.add(railSvg, postsSvg);

  const bookCols = ["#3fb0a8", "#f47a6a", "#ffd166", "#b09ae8", "#8fd4a0", "#e88ab0", "#f0a45a", "#6c8fe0", "#fff0d0", "#c85a7a"];
  type StepInfo = { sp: { x: number; y: number; ang: number }; k: number };
  const ordered: StepInfo[] = samples.map((sp, k) => ({ sp, k })).sort((a, b) => b.sp.y - a.sp.y);
  let stairSvg = "";
  for (const { sp, k } of ordered) {
    const sc = scAt(k);
    let ang = sp.ang;
    if (ang > 90) ang -= 180;
    if (ang < -90) ang += 180;
    ang = Math.max(-22, Math.min(22, ang * 0.7));
    // occasional warm glow behind empty step
    if (k % 4 === 1) stairSvg += s.halo(sp.x, sp.y - 10 * sc, 52 * sc, "#ffd166", 0.28, 0.4);
    // riser books
    let books = "";
    let bx = -32;
    let bi = k * 3 + 1;
    while (bx < 28) {
      const bw = 11 + ((bi * 7 + k) % 4) * 1.7;
      const bh = 15 + ((bi * 5 + k) % 8);
      const col = bookCols[(bi + k * 2) % bookCols.length];
      books += `<rect x="${f(bx)}" y="${f(26 - bh)}" width="${f(bw)}" height="${f(bh)}" rx="1.5" fill="${col}"/>`;
      if ((bi + k) % 3 === 0) books += `<rect x="${f(bx)}" y="${f(26 - bh + 3)}" width="${f(bw)}" height="2.2" fill="#fff3cf" opacity="0.7"/>`;
      bx += bw + 1.5;
      bi++;
    }
    stairSvg +=
      `<g transform="translate(${f(sp.x)} ${f(sp.y)}) rotate(${f(ang)}) scale(${f(sc)})">` +
      `<rect x="-40" y="-3" width="80" height="36" rx="7" fill="#06101e" opacity="0.4"/>` +
      `<rect x="-38" y="-2" width="76" height="28" rx="5" fill="#a05e36"/>` +
      books +
      `<rect x="-36" y="22.5" width="72" height="4.5" rx="2.2" fill="#6a3a20"/>` +
      `<rect x="-40" y="-15" width="80" height="18" rx="6" fill="#fff0d6"/>` +
      `<rect x="-40" y="-15" width="80" height="18" rx="6" fill="none" stroke="#c89a6a" stroke-width="2.2"/>` +
      `<path d="M-34 -10 L26 -10" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>` +
      `</g>`;
  }
  s.add(stairSvg);
  // rail end finials
  s.add(
    `<circle cx="${f(railPts[0][0])}" cy="${f(railPts[0][1])}" r="8" fill="#f0c060"/><circle cx="${f(railPts[railPts.length - 1][0])}" cy="${f(railPts[railPts.length - 1][1])}" r="7" fill="#f0c060"/>`,
  );

  // ---- floating tiny doors ----
  const tinyDoor = (x: number, y: number, sc: number, rot: number, frame: string, door: string, glow: string): string =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    s.halo(0, 0, 74, glow, 0.55, 0.4) +
    `<path d="M-30 54 L-30 -10 A30 30 0 0 1 30 -10 L30 54 Z" fill="${frame}"/>` +
    `<path d="M-23 50 L-23 -8 A23 23 0 0 1 23 -8 L23 50 Z" fill="${s.radAt([[0, "#fffdf0"], [0.5, "#fff0b4"], [1, "#ffc86a"]], 4, -6, 50)}"/>` +
    `<path d="M-21 50 L-21 -6 A21 21 0 0 1 14 -24 C4 -14 0 6 0 50 Z" fill="${door}"/>` +
    `<path d="M-16 44 L-16 -6 A15 15 0 0 1 -2 -19" fill="none" stroke="#fff3cf" stroke-width="2.6" opacity="0.55"/>` +
    `<path d="M-18 16 L-18 34 L-6 34 L-6 16 Z" fill="#000" opacity="0.14"/>` +
    `<circle cx="-6" cy="24" r="3.6" fill="#ffe6a0"/><circle cx="-6" cy="24" r="1.4" fill="#7a4a2a"/>` +
    `<path d="M-38 54 L38 54 L42 64 L-42 64 Z" fill="${frame}"/>` +
    `<path d="M-38 54 L38 54 L40 59 L-40 59 Z" fill="#fff3cf" opacity="0.4"/>` +
    `<path d="M-32 56 L-24 58 M-12 55 L2 56" stroke="#fff6dc" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>` +
    `</g>`;
  s.add(
    // door at left-mid
    tinyDoor(84, 388, 0.86, -8, "#2e8f96", "#e8705a", "#ffc88a"),
    // door at right-mid
    tinyDoor(562, 446, 0.72, 7, "#c8883a", "#f0b040", "#ffe0a0"),
    // door at top-right end of staircase
    tinyDoor(534, 232, 0.92, 9, "#2e8f96", "#e8705a", "#ffe0a0"),
    // door at lower-left reachable by ladder
    tinyDoor(94, 600, 0.62, -7, "#b09ae8", "#3fb0a8", "#ffe0c0"),
  );
  // ladder from lower flight to lower-left door
  const ladder = (x1: number, y1: number, x2: number, y2: number, rungs: number, w: number) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const nx = (-dy / len) * w;
    const ny = (dx / len) * w;
    let l = `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} M${f(x1 - nx)} ${f(y1 - ny)} L${f(x2 - nx)} ${f(y2 - ny)}" stroke="#4a2618" stroke-width="8" stroke-linecap="round"/>`;
    l += `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} M${f(x1 - nx)} ${f(y1 - ny)} L${f(x2 - nx)} ${f(y2 - ny)}" stroke="#d89456" stroke-width="4.4" stroke-linecap="round"/>`;
    for (let i = 1; i <= rungs; i++) {
      const t = i / (rungs + 1);
      const px = x1 + dx * t;
      const py = y1 + dy * t;
      l += `<path d="M${f(px + nx)} ${f(py + ny)} L${f(px - nx)} ${f(py - ny)}" stroke="#4a2618" stroke-width="7.4" stroke-linecap="round"/><path d="M${f(px + nx)} ${f(py + ny)} L${f(px - nx)} ${f(py - ny)}" stroke="#f0b478" stroke-width="3.8" stroke-linecap="round"/>`;
    }
    return l;
  };
  s.add(
    ladder(156, 736, 106, 634, 6, 13),
    // small leaning ladder on lower right flight
    ladder(492, 590, 548, 548, 4, 10),
  );

  // ---- floating armchair cat reading ----
  // floating mini-dais / clouds under armchair
  s.add(
    cloud(300, 650, 150, "#5a4a9a", 0.32),
    cloud(414, 656, 130, "#6a4a9a", 0.28),
    s.halo(456, 548, 92, "#ffcf7a", 0.55, 0.38),
  );
  // armchair & cat group
  s.add(
    `<g transform="translate(350 518) rotate(-5)">` +
      // small dangling legs of chair
      `<path d="M-48 38 L-56 62 M44 38 L52 62" stroke="#5a3020" stroke-width="9" stroke-linecap="round"/>`,
      `<circle cx="-57" cy="64" r="6" fill="#f0c060"/><circle cx="53" cy="64" r="6" fill="#f0c060"/>`,
      // backrest
      `<path d="M-62 -34 C-70 -92 -44 -128 0 -128 C44 -128 70 -92 62 -34 L58 20 L-58 20 Z" fill="${s.linAt([[0, "#d8729a"], [0.5, "#b04e7e"], [1, "#6e2e5c"]], -60, -126, 60, 20)}"/>`,
      `<path d="M-62 -34 C-78 -64 -78 -108 -54 -132 C-42 -120 -52 -100 -44 -84 C-52 -64 -50 -44 -58 -24 Z" fill="#a04472"/>`,
      `<path d="M62 -34 C78 -64 78 -108 54 -132 C42 -120 52 -100 44 -84 C52 -64 50 -44 58 -24 Z" fill="#8a3866"/>`,
      `<path d="M-44 -104 C-30 -120 -12 -124 0 -124 C12 -124 30 -120 44 -104" fill="none" stroke="#ffb8d0" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
      // tufting buttons & creases
      `<path d="M-28 -98 L0 -112 L28 -98 M-38 -74 L0 -92 L38 -74 M-28 -54 L0 -68 L28 -54 M-28 -98 L-38 -74 L-28 -54 M28 -98 L38 -74 L28 -54 M0 -112 L0 -68" fill="none" stroke="#6e2e5c" stroke-width="2" opacity="0.55"/>`,
      `<circle cx="0" cy="-112" r="4" fill="#ffd166"/><circle cx="-28" cy="-98" r="3.6" fill="#ffd166"/><circle cx="28" cy="-98" r="3.6" fill="#ffd166"/><circle cx="0" cy="-92" r="3.6" fill="#ffd166"/><circle cx="-38" cy="-74" r="3.4" fill="#ffd166"/><circle cx="38" cy="-74" r="3.4" fill="#ffd166"/><circle cx="0" cy="-68" r="3.4" fill="#ffd166"/>`,
      // seat cushion
      `<rect x="-64" y="2" width="128" height="40" rx="16" fill="${s.linAt([[0, "#e88ab0"], [0.55, "#c05a8c"], [1, "#8a3a6a"]], -64, 2, 64, 42)}"/>`,
      `<path d="M-52 10 C-26 2 26 2 52 10" fill="none" stroke="#ffd0e0" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
      `<path d="M-62 36 L62 36" stroke="#ffd166" stroke-width="3.4" opacity="0.85"/>`,
      // left armrest
      `<ellipse cx="-66" cy="-10" rx="18" ry="26" fill="#b04e7e"/><ellipse cx="-66" cy="-10" rx="11" ry="18" fill="#d8729a" opacity="0.7"/>`,
      `<path d="M-80 -32 C-88 -22 -88 -4 -80 8" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 7" opacity="0.85"/>`,
      // right armrest
      `<ellipse cx="66" cy="-10" rx="18" ry="26" fill="#9a406e"/><ellipse cx="66" cy="-10" rx="11" ry="18" fill="#c05a8c" opacity="0.75"/>`,
      `<path d="M80 -32 C88 -22 88 -4 80 8" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 7" opacity="0.85"/>`,
      // cat tail curling over right armrest
      `<path d="M36 12 C72 18 92 -4 84 -30 C80 -44 66 -44 66 -32" fill="none" stroke="#e8843e" stroke-width="13" stroke-linecap="round"/>`,
      `<path d="M36 12 C72 18 92 -4 84 -30 C80 -42 70 -43 67 -35" fill="none" stroke="#ffb066" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
      `<path d="M72 -42 C76 -38 78 -34 78 -28" fill="none" stroke="#fff0d8" stroke-width="7" stroke-linecap="round"/>`,
      // cat body
      `<ellipse cx="0" cy="-32" rx="34" ry="40" fill="${s.radAt([[0, "#ffb870"], [0.6, "#f0904a"], [1, "#d0703a"]], -10, -46, 56)}"/>`,
      `<ellipse cx="0" cy="-24" rx="21" ry="28" fill="#fff0d8"/>`,
      `<path d="M-24 -48 C-16 -44 -8 -44 0 -46 M-26 -34 C-18 -30 -10 -30 -2 -32" fill="none" stroke="#d06a30" stroke-width="3.6" stroke-linecap="round" opacity="0.55"/>`,
      // hind paw
      `<ellipse cx="-22" cy="4" rx="13" ry="8" fill="#f0904a"/><ellipse cx="-24" cy="3" rx="8" ry="5" fill="#fff0d8"/>`,
      // open book in paws
      `<g transform="translate(2 -10) rotate(-4)">` +
        `<path d="M0 -8 C-14 -18 -30 -16 -42 -8 L-42 20 C-30 12 -14 13 0 24 C14 13 30 12 42 20 L42 -8 C30 -16 14 -18 0 -8 Z" fill="#2e8f96"/>` +
        `<path d="M0 -11 C-14 -21 -30 -19 -42 -11 L-42 16 C-30 8 -14 9 0 20 Z" fill="#fff6e4"/>` +
        `<path d="M0 -11 C14 -21 30 -19 42 -11 L42 16 C30 8 14 9 0 20 Z" fill="#ffecc8"/>` +
        `<path d="M0 -11 L0 20" stroke="#b8885a" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>` +
        `<path d="M-33 -6 C-24 -11 -15 -10 -7 -5 M-33 0 C-24 -5 -15 -4 -7 1 M-33 6 C-24 1 -15 2 -7 7 M9 -5 C17 -10 26 -11 34 -6 M9 1 C17 -4 26 -5 34 0 M9 7 C17 2 26 1 34 6" fill="none" stroke="#b89a7a" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>` +
        star5(-21, 1, 4, "#f0b040", 0.85, -90) +
        `</g>`,
      // front paws holding book
      `<path d="M-26 -36 C-38 -30 -42 -18 -36 -8" fill="none" stroke="#f0904a" stroke-width="13" stroke-linecap="round"/>`,
      `<circle cx="-35" cy="-7" r="8" fill="#fff0d8"/>`,
      `<path d="M26 -36 C38 -30 42 -18 36 -8" fill="none" stroke="#f0904a" stroke-width="13" stroke-linecap="round"/>`,
      `<circle cx="35" cy="-7" r="8" fill="#fff0d8"/>`,
      // cat head
      `<path d="M-24 -92 L-30 -124 L-6 -108 Z" fill="#f0904a"/><path d="M24 -92 L30 -124 L6 -108 Z" fill="#f0904a"/>`,
      `<path d="M-21 -96 L-25 -116 L-10 -106 Z" fill="#ffb0b0"/><path d="M21 -96 L25 -116 L10 -106 Z" fill="#ffb0b0"/>`,
      `<circle cx="0" cy="-86" r="32" fill="${s.radAt([[0, "#ffbe7a"], [0.6, "#f0904a"], [1, "#d0703a"]], -8, -98, 46)}"/>`,
      `<path d="M-10 -114 C-6 -108 -4 -104 -3 -100 M2 -116 C4 -110 5 -104 5 -98 M12 -112 C12 -106 11 -102 10 -98" fill="none" stroke="#c8642a" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>`,
      `<ellipse cx="0" cy="-74" rx="18" ry="13" fill="#fff0d8"/>`,
      `<path d="M-5 -78 L5 -78 L0 -73 Z" fill="#ff8a9a"/>`,
      `<path d="M0 -73 Q-6 -67 -11 -72 M0 -73 Q6 -67 11 -72" fill="none" stroke="#8a4a2a" stroke-width="2.4" stroke-linecap="round"/>`,
      `<path d="M-18 -76 L-36 -80 M-18 -71 L-35 -68 M18 -76 L36 -80 M18 -71 L35 -68" stroke="#fff0d8" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>`,
      // spectacles & eyes
      `<circle cx="-13" cy="-90" r="11.5" fill="#fff8e8" opacity="0.25"/><circle cx="13" cy="-90" r="11.5" fill="#fff8e8" opacity="0.25"/>`,
      `<circle cx="-13" cy="-90" r="11.5" fill="none" stroke="#c8883a" stroke-width="3.4"/><circle cx="13" cy="-90" r="11.5" fill="none" stroke="#c8883a" stroke-width="3.4"/>`,
      `<path d="M-2 -92 Q0 -96 2 -92 M-24 -92 L-30 -94 M24 -92 L30 -94" fill="none" stroke="#c8883a" stroke-width="3" stroke-linecap="round"/>`,
      `<path d="M-19 -90 C-16 -96 -10 -96 -7 -90" fill="none" stroke="#3a2a1a" stroke-width="3.4" stroke-linecap="round"/>`,
      `<path d="M7 -90 C10 -96 16 -96 19 -90" fill="none" stroke="#3a2a1a" stroke-width="3.4" stroke-linecap="round"/>`,
      `<circle cx="-22" cy="-78" r="5.4" fill="#ff9a8a" opacity="0.55"/><circle cx="22" cy="-78" r="5.4" fill="#ff9a8a" opacity="0.55"/>`,
      // hanging brass lantern on bracket from right armrest
      `<path d="M72 -18 C100 -36 116 -20 112 6" fill="none" stroke="#6a3a1c" stroke-width="8" stroke-linecap="round"/>`,
      `<path d="M72 -18 C100 -36 116 -20 112 6" fill="none" stroke="#f0c060" stroke-width="4.6" stroke-linecap="round"/>`,
      `<path d="M112 8 L112 18" stroke="#c8883a" stroke-width="3.4"/>`,
      `<path d="M100 24 C104 18 120 18 124 24 Z" fill="#c8883a"/>`,
      `<rect x="100" y="24" width="24" height="32" rx="8" fill="${s.radAt([[0, "#fffbe8"], [0.5, "#ffe08a"], [1, "#ffb04a"]], 112, 38, 22)}"/>`,
      `<rect x="100" y="24" width="24" height="32" rx="8" fill="none" stroke="#8a5222" stroke-width="4"/>`,
      `<path d="M112 26 L112 54 M100 40 L124 40" stroke="#8a5222" stroke-width="2.6" opacity="0.8"/>`,
      `<path d="M98 56 L126 56 L122 64 L102 64 Z" fill="#c8883a"/>`,
      `<path d="M106 30 L106 46" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
      `</g>`,
  );
  // lantern glow (global ~ (459, 560))
  s.add(
    s.halo(459, 560, 130, "#ffd97a", 0.55, 0.34),
    `<circle cx="459" cy="560" r="46" fill="#fff3c0" opacity="0.2" filter="${s.blur(8)}"/>`,
    sparkle(438, 506, 7, "#fff6dc", 0.95, 12), sparkle(494, 588, 6, "#ffe9b8", 0.9, -8), sparkle(312, 446, 6, "#fff3d0", 0.85),
  );

  // ---- tiny mouse reading on floating closed book (lower right) ----
  s.add(
    `<g transform="translate(530 588) rotate(-4)">` +
      `<rect x="-48" y="14" width="96" height="16" rx="5" fill="#8a4e9a"/>` +
      `<rect x="-44" y="6" width="88" height="13" rx="4" fill="#fff0d6"/><path d="M-44 12 L44 12" stroke="#c8a882" stroke-width="2.4"/>` +
      `<rect x="-40" y="0" width="80" height="11" rx="4" fill="#f0b040"/>` +
      `<ellipse cx="-8" cy="-8" rx="16" ry="13" fill="#b8b0c8"/><circle cx="-20" cy="-16" r="6" fill="#c8c0d8"/><circle cx="2" cy="-18" r="6" fill="#c8c0d8"/><circle cx="-19" cy="-16" r="3" fill="#ffb0c0"/><circle cx="3" cy="-17" r="3" fill="#ffb0c0"/>` +
      `<ellipse cx="-2" cy="-14" rx="8" ry="6" fill="#f0e8f8"/><circle cx="-8" cy="-12" r="1.6" fill="#2a1a2a"/><circle cx="2" cy="-14" r="1.6" fill="#2a1a2a"/><circle cx="3" cy="-9" r="2" fill="#ff9fb8"/>` +
      `<path d="M-24 -2 C-36 2 -40 10 -46 8" fill="none" stroke="#b8b0c8" stroke-width="3.4" stroke-linecap="round"/>` +
      `<g transform="translate(-18 2) rotate(-6)"><path d="M0 -8 L16 -14 L16 8 L0 12 Z" fill="#3fb0a8"/><path d="M0 -10 L-14 -15 L-14 7 L0 12 Z" fill="#fff6e4"/><path d="M-10 -9 L-2 -6 M-10 -4 L-2 -1" stroke="#b89a7a" stroke-width="1.6" stroke-linecap="round"/></g>` +
      `</g>`,
    s.halo(530, 580, 54, "#ffe0a0", 0.3, 0.4),
  );

  // ---- foreground books & sparkles ----
  s.add(
    // bottom-right stack
    `<g transform="translate(556 780) rotate(-6)">` +
      `<rect x="-56" y="-20" width="112" height="26" rx="5" fill="#b04e7e"/><rect x="-50" y="-18" width="100" height="6" rx="3" fill="#ffd0e0" opacity="0.5"/>` +
      `<rect x="-48" y="-44" width="98" height="24" rx="5" fill="#2e8f96"/><path d="M-42 -34 L42 -34" stroke="#ffe6a0" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
      `<rect x="-40" y="-64" width="82" height="22" rx="5" fill="#f0b040"/><rect x="-34" y="-61" width="70" height="5" rx="2.5" fill="#fff3dc" opacity="0.55"/>` +
      `<path d="M14 -62 L14 -42" stroke="#8a5222" stroke-width="5"/>` +
      `</g>`,
    // bottom-left leaning book
    `<g transform="translate(44 786) rotate(8)"><rect x="-40" y="-26" width="80" height="30" rx="6" fill="#6c8fe0"/><rect x="-34" y="-22" width="68" height="6" rx="3" fill="#fff3dc" opacity="0.5"/><path d="M-30 -8 L30 -8" stroke="#ffe6a0" stroke-width="3" stroke-linecap="round" opacity="0.65"/></g>`,
    // glowing notes & stars rising from books
    note(120, 132, 0.72, "#ffe6a0", { type: "eighth", rot: -10 }), note(252, 78, 0.6, "#8fe8dc", { type: "single", rot: 12 }),
    note(392, 104, 0.68, "#ffd0e0", { type: "eighth", rot: 8 }), note(508, 330, 0.64, "#ffe6a0", { type: "beamed", rot: -6 }),
    note(112, 470, 0.62, "#8fe8dc", { type: "eighth", rot: 10 }), note(436, 700, 0.6, "#ffe6a0", { type: "single", rot: -8 }),
    sparkle(272, 260, 7, "#fff6dc", 0.95, 12), sparkle(424, 320, 7, "#ffe9b8", 0.9, -10), sparkle(588, 138, 6, "#ffd0e0", 0.85),
    sparkle(194, 566, 6, "#fff3d0", 0.85), sparkle(486, 694, 7, "#fff6dc", 0.9, 8), sparkle(350, 760, 6, "#ffe9b8", 0.85),
  );
  s.add(dust(2462, 24, [60, 660], [520, 160], 140, ["#fff3d0", "#ffd0a0", "#a8f0e4", "#ffc8e0"], { rMax: 2.8, sparkle: 0.38, oMin: 0.35, oMax: 0.95 }));
  s.vignette(0.44, "#050e1c");
}

/* __NEXT__ */

export const machinesA: Array<(s: Scene) => void> = [
  card229, card230, card231, card232, card233, card234, card235, card236, card237, card238, card239,
  card240, card241, card242, card243, card244, card245, card246,
];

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
  type Pt,
} from "./kit.ts";

/* ================================================================== */
/* 22 — Midnight Bakery                                                */
/* ================================================================== */

function moonBread(x: number, y: number, s: number, rot: number, id: string): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})">` +
    `<ellipse cx="0" cy="14" rx="34" ry="7" fill="#3a1a10" opacity="0.35"/>` +
    crescent(0, 0, 30, `url(#${id})`, 0, 1) +
    // inner toast highlight
    `<path d="M-19 -17 C-26 -4 -22 12 -8 19" fill="none" stroke="#fff3cf" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>` +
    `<circle cx="-20" cy="-6" r="1.8" fill="#fff6e0" opacity="0.9"/><circle cx="-12" cy="10" r="1.6" fill="#fff6e0" opacity="0.85"/><circle cx="-22" cy="5" r="1.4" fill="#fff6e0" opacity="0.8"/>` +
    `</g>`
  );
}

export function card22(s: Scene): void {
  const bg = s.lin([
    [0, "#241320"],
    [0.35, "#41221f"],
    [0.7, "#6a3a26"],
    [1, "#3a1c18"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 460, 340, "#ffb85a", 0.4, 0.45));
  // warm plaster wall arch pattern
  s.add(`<path d="M40 420 L40 180 Q40 110 110 110 L250 110" fill="none" stroke="#ffcf8a" stroke-width="14" opacity="0.07"/>`);

  // window (right) with midnight sky
  const winD = "M436 250 L436 160 A58 58 0 0 1 552 160 L552 250 Z";
  s.add(`<path d="${winD}" fill="#5a2f26" stroke="#3a1c18" stroke-width="14"/>`);
  s.add(`<path d="${winD}" fill="${s.lin([[0, "#081238"], [0.6, "#1a2c68"], [1, "#3a4a94"]])}"/>`);
  const winClip = s.clipRaw(`<path d="${winD}"/>`);
  s.add(`<g clip-path="${winClip}">`);
  s.add(starfield(2201, 22, [436, 100, 552, 250], ["#fff3cf", "#ffe9a8", "#bcd4ff"], { rMax: 1.8, sparkle: 0.22, sparkleR: 5 }));
  s.add(s.halo(506, 152, 44, "#ffe6a0", 0.4, 0.4));
  s.add(crescent(506, 152, 22, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));
  s.add(`<path d="M494 116 L494 250 M436 190 L552 190" stroke="#5a2f26" stroke-width="7"/>`);
  s.add(`</g>`);
  s.add(`<path d="${winD}" fill="none" stroke="#8a5540" stroke-width="6"/>`, `<rect x="420" y="248" width="148" height="14" rx="6" fill="#9a6146"/>`);

  // shelves with jars & loaves (left)
  s.add(`<rect x="0" y="244" width="200" height="12" fill="#7a4630"/><rect x="0" y="252" width="200" height="6" fill="#3a1c18" opacity="0.6"/>`, `<rect x="0" y="376" width="170" height="12" fill="#7a4630"/><rect x="0" y="384" width="170" height="6" fill="#3a1c18" opacity="0.6"/>`);
  // jars
  for (const [jx, jy, jw, jh, col, lid] of [
    [34, 244, 34, 46, "#c95a4a", "#ffd166"],
    [78, 244, 30, 54, "#e0a85a", "#8a4a2a"],
    [118, 244, 36, 42, "#5fa89a", "#ffd166"],
    [170, 244, 26, 50, "#b388ff", "#ffd166"],
  ] as const) {
    s.add(`<rect x="${jx}" y="${244 - jh}" width="${jw}" height="${jh}" rx="8" fill="${col}" opacity="0.82"/><rect x="${jx - 2}" y="${244 - jh - 8}" width="${jw + 4}" height="10" rx="4" fill="${lid}"/><rect x="${jx + 5}" y="${244 - jh + 8}" width="5" height="${jh - 18}" rx="2.5" fill="#fff" opacity="0.3"/>`);
  }
  // shelf 2 adjust: jars drawn at 244 are wrong y; reposition second row jars to y=376
  // (overlay shelf 2 with its own jars)
  s.add(`<rect x="0" y="376" width="170" height="12" fill="#7a4630"/>`);
  for (const [jx, jw, jh, col, lid] of [
    [22, 34, 44, "#f2b84a", "#8a4a2a"],
    [64, 28, 38, "#e2554a", "#ffd166"],
    [100, 36, 46, "#63c4b8", "#8a4a2a"],
    [142, 22, 34, "#c98ad8", "#ffd166"],
  ] as const) {
    s.add(`<rect x="${jx}" y="${376 - jh}" width="${jw}" height="${jh}" rx="8" fill="${col}" opacity="0.85"/><rect x="${jx - 2}" y="${376 - jh - 8}" width="${jw + 4}" height="10" rx="4" fill="${lid}"/><rect x="${jx + 5}" y="${376 - jh + 8}" width="5" height="${jh - 18}" rx="2.5" fill="#fff" opacity="0.3"/>`);
  }
  // cord for the hanging crescent mobile
  s.add(strokePath("M196 0 C194 40 188 70 182 96", "#c98a55", 2.6));
  // oven (left)
  s.add(
    `<path d="M18 700 L18 560 C18 486 62 448 114 448 C166 448 200 492 200 560 L200 700 Z" fill="${s.linAt([[0, "#a8543c"], [0.5, "#7a3a2c"], [1, "#3e1c1a"]], 18, 450, 200, 700)}"/>`,
    `<path d="M18 700 L18 560 C18 500 44 468 80 456" fill="none" stroke="#ffb878" stroke-width="5" stroke-linecap="round" opacity="0.35"/>`,
  );
  // brick lines on oven
  {
    let br = "";
    for (let r = 0; r < 4; r++) {
      const y = 500 + r * 40;
      br += `<path d="M24 ${y} L196 ${y}" stroke="#3a1a18" stroke-width="3" opacity="0.35"/>`;
      for (let x = 30 + (r % 2) * 24; x < 196; x += 48) br += `<path d="M${x} ${y - 40} L${x} ${y}" stroke="#3a1a18" stroke-width="3" opacity="0.3"/>`;
    }
    s.add(`<g clip-path="${s.clipRaw('<path d="M18 700 L18 560 C18 486 62 448 114 448 C166 448 200 492 200 560 L200 700 Z"/>')}">${br}</g>`);
  }
  s.add(s.halo(112, 610, 120, "#ffb347", 0.55, 0.4));
  s.add(`<path d="M52 700 L52 616 C52 566 176 566 176 616 L176 700 Z" fill="#2a1214"/>`);
  s.add(`<path d="M64 700 L64 622 C64 582 164 582 164 622 L164 700 Z" fill="${s.radAt([[0, "#fff3b0"], [0.45, "#ffb347"], [1, "#d9532a"]], 114, 660, 86)}" filter="${s.glow(8, 2)}"/>`);
  // flames inside oven
  s.add(`<path d="M86 694 C78 670 98 660 94 638 C108 654 114 664 110 680 C118 670 124 662 122 648 C138 668 140 684 132 694 Z" fill="#ffe08a" opacity="0.9"/>`, `<path d="M102 694 C98 680 108 672 106 660 C116 670 120 680 116 694 Z" fill="#fffbe8" opacity="0.9"/>`);
  // oven peel leaning
  s.add(strokePath("M196 706 L228 520", "#b8763a", 6), `<ellipse cx="232" cy="500" rx="28" ry="19" fill="#d99a55" transform="rotate(-18 232 500)"/><ellipse cx="232" cy="500" rx="20" ry="12" fill="#f0c07a" transform="rotate(-18 232 500)"/>`);

  // pendant lamps with warm glow
  for (const [lx, ly] of [[330, 96], [404, 60]] as const) {
    s.add(
      `<path d="M${lx} 0 L${lx} ${ly}" stroke="#3a1c18" stroke-width="3"/>`,
      s.halo(lx, ly + 26, 64, "#ffcf6b", 0.5, 0.4),
      `<path d="M${lx - 26} ${ly + 26} C${lx - 24} ${ly + 4} ${lx + 24} ${ly + 4} ${lx + 26} ${ly + 26} Z" fill="#e2554a"/>`,
      `<ellipse cx="${lx}" cy="${ly + 28}" rx="13" ry="6" fill="#fff3b0" filter="${s.glow(4, 2)}"/>`,
    );
  }
  // bunting
  {
    let bunt = strokePath("M226 30 Q400 100 600 34", "#f0c07a", 2.6, 'opacity="0.8"');
    const cols = ["#ffd166", "#f2705b", "#63c4b8", "#c9a8ff", "#fff3dc"];
    for (let i = 0; i < 9; i++) {
      const t = 0.08 + i * 0.105;
      const x = (1 - t) * (1 - t) * 226 + 2 * (1 - t) * t * 400 + t * t * 600;
      const y = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 100 + t * t * 34;
      bunt += `<path d="M${f(x - 11)} ${f(y)} L${f(x + 11)} ${f(y)} L${f(x)} ${f(y + 24)} Z" fill="${cols[i % cols.length]}"/>`;
    }
    s.add(bunt);
  }
  // steam wisps
  s.add(`<g filter="${s.blur(4)}" fill="none" stroke="#fff1dc" stroke-width="10" stroke-linecap="round" opacity="0.28"><path d="M270 592 C256 560 286 540 270 506 C258 480 280 462 270 440"/><path d="M420 604 C408 574 436 556 422 524 C412 500 432 484 424 462"/></g>`);

  // hanging crescent mobile (fixed)
  s.add(`<g transform="translate(196 108) rotate(18)">${crescent(0, 0, 22, s.lin([[0, "#fff6da"], [1, "#ffd166"]]), 0)}</g>`);

  // RACCOON BAKER
  // tail behind body
  s.add(
    `<path d="M344 672 C404 688 462 648 460 588 C458 548 428 526 400 536" fill="none" stroke="#7c879a" stroke-width="38" stroke-linecap="round"/>`,
    `<path d="M396 678 C414 674 430 668 444 656" fill="none" stroke="#2f3448" stroke-width="38" stroke-linecap="round" opacity="0.0"/>`,
  );
  // tail stripes
  s.add(
    `<path d="M452 620 C460 606 462 590 460 574" fill="none" stroke="#3a3f56" stroke-width="38" stroke-linecap="butt"/>`,
    `<path d="M430 548 C446 552 458 566 462 582" fill="none" stroke="#7c879a" stroke-width="38" stroke-linecap="butt"/>`,
    `<path d="M398 536 C412 532 426 536 438 544" fill="none" stroke="#3a3f56" stroke-width="34" stroke-linecap="round"/>`,
  );
  // body
  s.add(`<path d="M246 704 C240 628 256 548 300 520 C344 548 360 628 354 704 Z" fill="${s.linAt([[0, "#a8b2c4"], [0.6, "#7f8a9e"], [1, "#5c667c"]], 246, 0, 354, 0)}"/>`);
  s.add(`<ellipse cx="300" cy="612" rx="38" ry="54" fill="#c4ccda" opacity="0.55"/>`);
  // apron
  s.add(
    `<path d="M262 568 C282 576 318 576 338 568 L356 708 L244 708 Z" fill="${s.lin([[0, "#fff6e6"], [1, "#f2dcc2"]])}"/>`,
    `<path d="M280 566 C284 550 316 550 320 566" fill="none" stroke="#f2705b" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M270 572 L258 556 M330 572 L342 556" stroke="#f2705b" stroke-width="6" stroke-linecap="round"/>`,
    `<rect x="276" y="632" width="48" height="34" rx="9" fill="#f2705b"/><path d="M288 642 l12 12 l12 -12" fill="none" stroke="#fff3dc" stroke-width="3" stroke-linecap="round"/>`,
    `<path d="M252 600 C284 610 316 610 348 600" fill="none" stroke="#e8d0b4" stroke-width="4" opacity="0.7"/>`,
  );
  // arms (paws) holding a tray of crescent breads
  s.add(s.halo(300, 566, 110, "#ffcf6b", 0.28, 0.4));
  s.add(
    `<path d="M262 572 C232 586 206 588 180 576" fill="none" stroke="#8f9aae" stroke-width="30" stroke-linecap="round"/>`,
    `<path d="M338 572 C368 586 394 588 420 576" fill="none" stroke="#8f9aae" stroke-width="30" stroke-linecap="round"/>`,
  );
  // tray
  const breadG1 = s.lin([[0, "#fff0c4"], [0.45, "#ffcf7a"], [1, "#d9862e"]]);
  const breadG2 = s.lin([[0, "#ffe6b0"], [0.5, "#f6b85a"], [1, "#c47a2a"]]);
  s.add(
    `<ellipse cx="300" cy="586" rx="128" ry="24" fill="#3a1a10" opacity="0.35"/>`,
    `<ellipse cx="300" cy="576" rx="128" ry="24" fill="${s.linAt([[0, "#d99a5a"], [1, "#9a5a32"]], 170, 0, 430, 0)}"/>`,
    `<ellipse cx="300" cy="570" rx="120" ry="20" fill="#b8763e"/>`,
    `<ellipse cx="300" cy="566" rx="114" ry="17" fill="#c98a4a"/>`,
  );
  // crescent breads on tray (need gradient defs with ids)
  s.defs.push(`<linearGradient id="breadG1" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#fff0c4"/><stop offset="0.5" stop-color="#ffcf7a"/><stop offset="1" stop-color="#d9862e"/></linearGradient>`);
  s.defs.push(`<linearGradient id="breadG2" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#ffe6b0"/><stop offset="0.5" stop-color="#f6b85a"/><stop offset="1" stop-color="#c47a2a"/></linearGradient>`);
  s.add(moonBread(248, 548, 1.0, -12, "breadG1"), moonBread(318, 544, 1.08, 8, "breadG2"), moonBread(378, 554, 0.86, 16, "breadG1"));
  // paws over tray
  s.add(`<ellipse cx="182" cy="572" rx="20" ry="16" fill="#6a758a"/><ellipse cx="180" cy="566" rx="8" ry="6" fill="#444c62"/><ellipse cx="418" cy="572" rx="20" ry="16" fill="#6a758a"/><ellipse cx="420" cy="566" rx="8" ry="6" fill="#444c62"/>`);
  // head
  s.add(
    `<g transform="translate(300 474)">` +
      `<path d="M-42 -22 C-58 -58 -34 -76 -12 -50 Z" fill="#7c879a"/><path d="M42 -22 C58 -58 34 -76 12 -50 Z" fill="#7c879a"/>` +
      `<path d="M-38 -28 C-48 -50 -34 -62 -20 -46 Z" fill="#e8a0a8"/><path d="M38 -28 C48 -50 34 -62 20 -46 Z" fill="#e8a0a8"/>` +
      `<path d="M-52 6 C-68 10 -72 24 -54 30 C-60 20 -58 12 -52 6 Z" fill="#9aa5b8"/><path d="M52 6 C68 10 72 24 54 30 C60 20 58 12 52 6 Z" fill="#9aa5b8"/>` +
      `<ellipse cx="0" cy="0" rx="52" ry="45" fill="#9aa5b8"/>` +
      `<path d="M-22 -28 C-8 -40 8 -40 22 -28 L16 6 L0 12 L-16 6 Z" fill="#f4f0ea"/>` +
      // mask
      `<ellipse cx="-22" cy="-4" rx="21" ry="16" fill="#2f3448" transform="rotate(-10 -22 -4)"/>` +
      `<ellipse cx="22" cy="-4" rx="21" ry="16" fill="#2f3448" transform="rotate(10 22 4)"/>` +
      `<ellipse cx="-22" cy="-22" rx="13" ry="5.5" fill="#f4f0ea" transform="rotate(-12 -22 -22)"/>` +
      `<ellipse cx="22" cy="-22" rx="13" ry="5.5" fill="#f4f0ea" transform="rotate(12 22 -22)"/>` +
      `<circle cx="-19" cy="-3" r="9" fill="#fff8ec"/><circle cx="-17" cy="-2" r="5.2" fill="#2a2238"/><circle cx="-15" cy="-4.5" r="1.8" fill="#fff"/>` +
      `<circle cx="19" cy="-3" r="9" fill="#fff8ec"/><circle cx="17" cy="-2" r="5.2" fill="#2a2238"/><circle cx="19" cy="-4.5" r="1.8" fill="#fff"/>` +
      `<ellipse cx="0" cy="18" rx="23" ry="17" fill="#fbf6ee"/>` +
      `<ellipse cx="0" cy="9" rx="8.5" ry="6.2" fill="#2a2238"/><circle cx="-2.6" cy="7" r="2" fill="#fff" opacity="0.5"/>` +
      `<path d="M0 15 Q0 26 -11 26 M0 15 Q0 26 11 26" fill="none" stroke="#2a2238" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="-36" cy="15" r="7.5" fill="#ff8f8a" opacity="0.5"/><circle cx="36" cy="15" r="7.5" fill="#ff8f8a" opacity="0.5"/>` +
      // chef hat
      `<rect x="-38" y="-56" width="76" height="20" rx="7" fill="#fff6ea"/>` +
      `<circle cx="-28" cy="-70" r="21" fill="#fffaf2"/><circle cx="0" cy="-80" r="27" fill="#fffaf2"/><circle cx="28" cy="-70" r="21" fill="#fffaf2"/><circle cx="0" cy="-64" r="24" fill="#fffaf2"/>` +
      `<path d="M-28 -60 C-16 -66 16 -66 28 -60" fill="none" stroke="#e8d8c4" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
  );

  // COUNTER
  s.add(`<rect x="0" y="696" width="600" height="104" fill="${s.lin([[0, "#7a462a"], [0.25, "#5a3222"], [1, "#2a1414"]])}"/>`);
  s.add(`<rect x="0" y="692" width="600" height="12" fill="#b8763e"/><rect x="0" y="692" width="600" height="4" fill="#e8b06a" opacity="0.7"/>`);
  s.add(`<path d="M40 704 L40 800 M200 704 L200 800 M400 704 L400 800 M560 704 L560 800" stroke="#3a1c18" stroke-width="4" opacity="0.5"/>`);
  // items on counter: bread basket, cake, croissants
  s.add(
    `<g transform="translate(88 686)">` +
      `<path d="M-46 0 L46 0 L36 46 L-36 46 Z" fill="#c98a4a"/><path d="M-46 0 L46 0 L43 10 L-43 10 Z" fill="#e8b06a"/>` +
      `<path d="M-28 14 L-8 40 M0 12 L10 40 M28 14 L24 40 M-14 12 L-20 40 M14 12 L34 36" stroke="#96602e" stroke-width="3" opacity="0.6"/>` +
      `<rect x="-42" y="-40" width="24" height="44" rx="10" fill="#e8b06a" transform="rotate(-14 -30 -18)"/>` +
      `<rect x="-14" y="-48" width="24" height="52" rx="10" fill="#f2c27a" transform="rotate(-2 -2 -22)"/>` +
      `<rect x="14" y="-42" width="24" height="46" rx="10" fill="#d99a55" transform="rotate(12 26 -18)"/>` +
      `<path d="M-36 -28 L-22 -6 M-8 -36 L4 -6 M20 -28 L32 -8" stroke="#fff3cf" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
      `</g>`,
  );
  // cake on stand
  s.add(
    `<g transform="translate(472 682)">` +
      `<ellipse cx="0" cy="0" rx="52" ry="10" fill="#e8d8c8" opacity="0.4"/>` +
      `<rect x="-4" y="-26" width="8" height="26" fill="#d9b07a"/><ellipse cx="0" cy="-26" rx="46" ry="10" fill="#f6e6d0"/>` +
      `<rect x="-36" y="-64" width="72" height="38" rx="8" fill="#ffe6d0"/>` +
      `<path d="M-36 -64 C-34 -76 -16 -70 -8 -76 C0 -82 16 -72 24 -76 C32 -80 38 -72 36 -64 Z" fill="#ff9fb8"/>` +
      `<circle cx="-20" cy="-72" r="5" fill="#e5385a"/><circle cx="0" cy="-78" r="5" fill="#e5385a"/><circle cx="20" cy="-72" r="5" fill="#e5385a"/>` +
      `<path d="M-30 -56 L-30 -34 M-10 -54 L-10 -34 M10 -54 L10 -34 M30 -56 L30 -34" stroke="#f2705b" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
  );
  // extra moon breads on a board front-left-center
  s.add(`<ellipse cx="286" cy="744" rx="74" ry="18" fill="#d99a5a"/><ellipse cx="286" cy="740" rx="68" ry="14" fill="#f0c07a"/>`);
  s.add(moonBread(256, 724, 0.72, -14, "breadG1"), moonBread(300, 720, 0.78, 6, "breadG2"), moonBread(338, 728, 0.64, 16, "breadG1"));
  // croissant plate right-front
  s.add(`<ellipse cx="452" cy="760" rx="56" ry="14" fill="#f6e6d0"/><ellipse cx="452" cy="757" rx="48" ry="10" fill="#e8d0b4"/>`, moonBread(436, 742, 0.62, -18, "breadG2"), moonBread(468, 748, 0.58, 12, "breadG1"));
  // flour dust and sparkles
  s.add(dust(2202, 26, [220, 640], [360, 470], 90, ["#fff3cf", "#ffe9a8", "#fff"], { rMax: 2.6, sparkle: 0.3 }));
  s.add(scatter(2203, 22, [40, 420, 560, 700], ["#ffe9a8", "#fff3cf", "#ffd166"], 1.2, 3, 0.3, 0.85));
  s.add(sparkle(352, 604, 7, "#fff6dc", 0.95), sparkle(420, 520, 6, "#ffe9a8", 0.9), sparkle(212, 470, 6, "#fff6dc", 0.85), sparkle(524, 590, 5, "#ffe9a8", 0.8), sparkle(140, 420, 5, "#fff", 0.7));
  s.vignette(0.42, "#120810");
}

/* ================================================================== */
/* 23 — Astronaut Koi                                                  */
/* ================================================================== */

function koi(x: number, y: number, sc: number, rot: number, gid: string, fid: string, tid: string, opacity = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})"${opacity < 1 ? ` opacity="${opacity}"` : ""}>` +
    // tail fin
    `<path d="M-138 2 C-170 -36 -206 -52 -242 -46 C-218 -28 -200 -12 -192 4 C-206 22 -222 42 -244 60 C-206 58 -168 36 -136 12 Z" fill="url(#${tid})"/>` +
    `<path d="M-160 -8 C-186 -28 -212 -40 -232 -40 M-162 10 C-186 28 -210 44 -232 52" fill="none" stroke="#fff3dc" stroke-width="2.6" stroke-linecap="round" opacity="0.5"/>` +
    // far fins
    `<path d="M52 -44 C74 -72 104 -84 132 -78 C114 -64 100 -48 94 -30 Z" fill="url(#${fid})" opacity="0.75"/>` +
    `<path d="M-20 -48 C2 -80 44 -94 80 -82 C58 -74 40 -62 26 -44 Z" fill="url(#${fid})"/>` +
    // body
    `<path d="M-152 2 C-118 -36 -56 -56 4 -52 C52 -48 102 -30 134 -8 C148 0 146 16 128 24 C96 46 40 58 -16 52 C-74 44 -120 28 -152 2 Z" fill="url(#${gid})"/>` +
    // orange patches
    `<path d="M36 -48 C76 -52 116 -34 136 -10 C120 2 96 6 68 0 C56 -16 44 -34 36 -48 Z" fill="#ff6b2e" opacity="0.92"/>` +
    `<path d="M-66 -36 C-34 -50 2 -50 24 -42 C10 -24 -14 -10 -50 -8 C-60 -16 -66 -26 -66 -36 Z" fill="#ff7b2e" opacity="0.9"/>` +
    `<path d="M-120 -8 C-106 -22 -86 -28 -68 -24 C-76 -12 -92 -2 -110 2 Z" fill="#ff8f3a" opacity="0.8"/>` +
    // cream belly
    `<path d="M-134 14 C-92 42 -20 56 60 46 C102 40 130 28 140 12 C112 40 50 60 -20 54 C-80 48 -118 30 -134 14 Z" fill="#fffbe8" opacity="0.88"/>` +
    // scales
    `<g fill="none" stroke="#d9602a" stroke-width="2.4" opacity="0.32">` +
      `<path d="M-86 -18 q8 8 16 0 M-64 -26 q8 8 16 0 M-42 -28 q8 8 16 0 M-20 -28 q8 8 16 0 M2 -28 q8 8 16 0 M24 -26 q8 8 16 0"/>` +
      `<path d="M-76 -4 q8 8 16 0 M-54 -10 q8 8 16 0 M-32 -12 q8 8 16 0 M-10 -12 q8 8 16 0 M12 -12 q8 8 16 0 M34 -10 q8 8 16 0"/>` +
      `</g>` +
    // near pectoral fin
    `<path d="M52 30 C72 66 104 86 138 90 C118 68 104 46 100 26 Z" fill="url(#${fid})"/>` +
    `<path d="M70 44 C86 62 104 74 122 80" fill="none" stroke="#fff3dc" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>` +
    // gill, eye, mouth, barbels
    `<path d="M74 -20 C88 -6 88 8 74 22" fill="none" stroke="#c9541e" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>` +
    `<circle cx="108" cy="-16" r="9.5" fill="#fff8ec"/><circle cx="110" cy="-15" r="5.6" fill="#1c1a3a"/><circle cx="112" cy="-17.5" r="2" fill="#fff"/>` +
    `<path d="M138 12 C128 18 118 19 110 16" fill="none" stroke="#8a2f1e" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M132 14 C146 22 150 34 142 42" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M120 18 C128 28 126 38 116 44" fill="none" stroke="#ffb347" stroke-width="3.4" stroke-linecap="round"/>` +
    `</g>`
  );
}

export function card23(s: Scene): void {
  const bg = s.lin([
    [0, "#040720"],
    [0.32, "#0c1244"],
    [0.62, "#1a1a5c"],
    [1, "#2b2472"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(2323, 96, [0, 0, 600, 800], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#ffd1dc"], { rMax: 2.1, sparkle: 0.18, sparkleR: 7 }));
  s.add(ellipse(140, 280, 210, 70, "#6a5cff", 'opacity="0.2" filter="' + s.blur(26) + '" transform="rotate(-24 140 280)"'));
  s.add(ellipse(470, 600, 200, 70, "#b04ad8", 'opacity="0.16" filter="' + s.blur(26) + '" transform="rotate(18 470 600)"'));
  s.add(ellipse(420, 160, 160, 50, "#3fd0d8", 'opacity="0.14" filter="' + s.blur(22) + '"'));
  // crescent moon
  s.add(s.halo(88, 96, 96, "#ffe6a0", 0.35, 0.4));
  s.add(crescent(88, 96, 34, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));
  // ringed planet
  s.add(s.halo(506, 122, 96, "#ff9f7a", 0.35, 0.4));
  s.add(`<ellipse cx="506" cy="122" rx="58" ry="14" fill="none" stroke="#ffe1b8" stroke-width="5" opacity="0.6" transform="rotate(-20 506 122)"/>`);
  s.add(`<circle cx="506" cy="122" r="34" fill="${s.radAt([[0, "#ffd0a8"], [0.6, "#f08a6a"], [1, "#8a3a7a"]], 496, 112, 46)}"/>`);
  s.add(`<ellipse cx="506" cy="122" rx="58" ry="14" fill="none" stroke="#ffe1b8" stroke-width="5" opacity="0.85" transform="rotate(-20 506 122)" stroke-dasharray="96 70 120 44"/>`);
  // distant small koi swimming in space
  s.defs.push(
    `<linearGradient id="koi1body" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stop-color="#fff1e0"/><stop offset="0.5" stop-color="#ffb37a"/><stop offset="1" stop-color="#ff7b3a"/></linearGradient>`,
    `<linearGradient id="koi1fin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe6c8"/><stop offset="1" stop-color="#ff8f5a"/></linearGradient>`,
    `<linearGradient id="koi1tail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb37a" stop-opacity="0.2"/><stop offset="1" stop-color="#ffd6b8"/></linearGradient>`,
  );
  s.add(koi(96, 560, 0.3, -34, "koi1body", "koi1fin", "koi1tail", 0.9));
  s.add(s.halo(96, 560, 60, "#ff9f5a", 0.3, 0.4));

  // ASTRONAUT SUIT
  // backpack behind shoulders
  s.add(`<rect x="150" y="646" width="300" height="190" rx="46" fill="#aeb9d2"/>`);
  // torso / shoulders
  s.add(
    `<path d="M96 812 C104 698 176 606 300 600 C424 606 496 698 504 812 Z" fill="${s.linAt([[0, "#fbf7ee"], [0.55, "#dfe3ee"], [1, "#a8b2d0"]], 100, 610, 500, 800)}"/>`,
    `<path d="M146 800 C158 720 206 664 262 650" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M454 800 C442 720 394 664 338 650" fill="none" stroke="#8f9cc0" stroke-width="10" stroke-linecap="round" opacity="0.5"/>`,
  );
  // hoses
  s.add(
    `<path d="M158 706 C104 632 98 498 142 428" fill="none" stroke="#f2705b" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M158 706 C104 632 98 498 142 428" fill="none" stroke="#ffb09a" stroke-width="7" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M442 706 C496 632 502 498 458 428" fill="none" stroke="#f2705b" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M442 706 C496 632 502 498 458 428" fill="none" stroke="#ffb09a" stroke-width="7" stroke-linecap="round" opacity="0.6"/>`,
  );
  // collar ring
  s.add(`<ellipse cx="300" cy="606" rx="140" ry="38" fill="#cfd6e6"/><ellipse cx="300" cy="596" rx="138" ry="36" fill="#f6f2ea"/>`, `<ellipse cx="300" cy="602" rx="144" ry="40" fill="none" stroke="#e2554a" stroke-width="7" opacity="0.85"/>`);
  // chest panel
  s.add(
    `<rect x="234" y="676" width="132" height="82" rx="16" fill="#2a6486"/>`,
    `<rect x="246" y="688" width="52" height="26" rx="6" fill="#0f3a56"/><path d="M252 702 L264 694 L274 702 L288 692" fill="none" stroke="#7fe6f0" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    `<circle cx="318" cy="696" r="7" fill="#ff7b6b"/><circle cx="338" cy="696" r="7" fill="#ffd166"/><circle cx="318" cy="716" r="7" fill="#63d8c8"/><circle cx="338" cy="716" r="7" fill="#f6f2ea"/>`,
    `<rect x="246" y="726" width="108" height="16" rx="8" fill="#1f4f6a"/>`,
    `<path d="M190 690 L222 690 M190 702 L222 702" stroke="#e2554a" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M378 690 L410 690 M378 702 L410 702" stroke="#e2554a" stroke-width="7" stroke-linecap="round"/>`,
  );

  // HELMET
  s.add(s.halo(300, 386, 260, "#6fb0ff", 0.25, 0.5));
  const rimG = s.linAt([[0, "#ffffff"], [0.45, "#e2e6f0"], [0.8, "#b4bdd6"], [1, "#8794b8"]], 140, 200, 460, 580);
  s.add(`<circle cx="300" cy="386" r="192" fill="${rimG}"/>`);
  s.add(`<circle cx="300" cy="386" r="190" fill="none" stroke="#ffffff" stroke-width="6" opacity="0.65"/>`);
  // coral bezel ring
  const bezelG = s.linAt([[0, "#ffb09a"], [0.5, "#ef6f6c"], [1, "#b23a55"]], 160, 240, 440, 540);
  s.add(`<circle cx="300" cy="386" r="174" fill="${bezelG}"/>`);
  s.add(`<circle cx="300" cy="386" r="174" fill="none" stroke="#ffe0d0" stroke-width="3" opacity="0.5" stroke-dasharray="8 14"/>`);
  // visor inner world
  const visorR = 156;
  const visorClip = s.clipRaw(`<circle cx="300" cy="386" r="${visorR}"/>`);
  s.add(`<g clip-path="${visorClip}">`);
  s.add(`<circle cx="300" cy="386" r="${visorR}" fill="${s.radAt([[0, "#1a6aa4"], [0.45, "#0f3f7e"], [0.8, "#0a235a"], [1, "#141a56"]], 300, 410, 190)}"/>`);
  // currents / water ripples
  s.add(
    `<path d="M150 300 C210 270 290 306 360 280 C410 262 448 272 470 292" fill="none" stroke="#8fe6ff" stroke-width="8" stroke-linecap="round" opacity="0.22"/>`,
    `<path d="M150 470 C220 500 310 470 380 494 C420 508 450 500 468 486" fill="none" stroke="#63d8f0" stroke-width="8" stroke-linecap="round" opacity="0.2"/>`,
    `<ellipse cx="300" cy="392" rx="132" ry="132" fill="none" stroke="#bff0ff" stroke-width="2.4" opacity="0.14"/>`,
    `<ellipse cx="300" cy="392" rx="104" ry="104" fill="none" stroke="#bff0ff" stroke-width="2" opacity="0.12"/>`,
  );
  s.add(starfield(2324, 42, [150, 236, 452, 540], ["#fff7d6", "#ffe9a8", "#bcd4ff", "#ffd1f0"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6, oMin: 0.4, oMax: 1 }));
  s.add(s.halo(312, 388, 130, "#ffb36b", 0.38, 0.4));
  s.add(ellipse(246, 322, 90, 34, "#b05cff", 'opacity="0.28" filter="' + s.blur(12) + '" transform="rotate(-24 246 322)"'));
  s.add(ellipse(372, 452, 80, 30, "#3fd0d8", 'opacity="0.22" filter="' + s.blur(12) + '" transform="rotate(-24 372 452)"'));
  // koi!
  s.add(koi(306, 382, 0.7, -34, "koi1body", "koi1fin", "koi1tail"));
  // bubbles
  s.add(
    `<circle cx="222" cy="336" r="9" fill="none" stroke="#bff0ff" stroke-width="2.6" opacity="0.7"/><circle cx="219" cy="333" r="2.6" fill="#fff" opacity="0.8"/>`,
    `<circle cx="244" cy="304" r="5.5" fill="none" stroke="#bff0ff" stroke-width="2.2" opacity="0.65"/>`,
    `<circle cx="398" cy="300" r="7" fill="none" stroke="#bff0ff" stroke-width="2.4" opacity="0.65"/><circle cx="396" cy="298" r="2" fill="#fff" opacity="0.8"/>`,
    `<circle cx="362" cy="476" r="8" fill="none" stroke="#bff0ff" stroke-width="2.4" opacity="0.6"/>`,
    `<circle cx="342" cy="506" r="4.5" fill="none" stroke="#bff0ff" stroke-width="2" opacity="0.6"/>`,
  );
  // small golden fish companion
  s.add(fish(364, 410, 34, "#ffd166", "#ff9f4a", { belly: "#fff3cf", rot: -30, opacity: 0.95 }));
  // inner glass reflection
  s.add(
    strokePath("M186 330 C204 274 250 238 306 228", "#ffffff", 14, 'opacity="0.4"'),
    strokePath("M184 360 C184 346 186 334 190 322", "#ffffff", 8, 'opacity="0.4"'),
    strokePath("M406 506 C420 492 432 474 440 454", "#ffffff", 8, 'opacity="0.25"'),
  );
  s.add(`</g>`);
  s.add(`<circle cx="300" cy="386" r="${visorR}" fill="none" stroke="#0c1238" stroke-width="6" opacity="0.9"/>`);
  s.add(`<circle cx="300" cy="386" r="${visorR}" fill="none" stroke="#bff0ff" stroke-width="2.4" opacity="0.7"/>`);
  // helmet side lights & antenna
  s.add(
    `<rect x="116" y="356" width="22" height="52" rx="9" fill="#f6f2ea"/><circle cx="127" cy="372" r="6" fill="#63d8c8"/><circle cx="127" cy="392" r="6" fill="#e2554a"/>`,
    `<rect x="462" y="356" width="22" height="52" rx="9" fill="#f6f2ea"/><circle cx="473" cy="372" r="6" fill="#ffd166"/><circle cx="473" cy="392" r="6" fill="#63d8c8"/>`,
    `<path d="M404 212 L436 162" stroke="#cfd6e6" stroke-width="6" stroke-linecap="round"/><circle cx="440" cy="156" r="9" fill="#ff7b6b" filter="${s.glow(5, 2)}"/>`,
  );
  // floating star dust & sparkles outside
  s.add(dust(2325, 36, [80, 700], [520, 620], 70, ["#ffe9a8", "#bcd4ff", "#fff6dc", "#ffb8a8"], { rMax: 3, sparkle: 0.3 }));
  s.add(sparkle(160, 420, 8, "#fff6dc", 0.95), sparkle(476, 560, 7, "#ffe9a8", 0.9), sparkle(300, 150, 7, "#fff", 0.9), sparkle(544, 420, 6, "#bcd4ff", 0.85), sparkle(82, 720, 6, "#fff6dc", 0.8), sparkle(226, 692, 6, "#ffe9a8", 0.8));
  s.vignette(0.4, "#03051a");
}

/* ================================================================== */
/* 24 — Enchanted Carousel                                             */
/* ================================================================== */

export function card24(s: Scene): void {
  const sky = s.lin([
    [0, "#120f3c"],
    [0.3, "#2c2166"],
    [0.58, "#5a3a88"],
    [0.8, "#a35a98"],
    [1, "#e8929a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(2424, 70, [0, 0, 600, 480], ["#fff7d6", "#ffe9a8", "#d8c8ff", "#ffd1dc"], { rMax: 2, sparkle: 0.18, sparkleR: 6.5 }));
  s.add(s.halo(96, 98, 100, "#ffe6a0", 0.35, 0.4));
  s.add(crescent(96, 98, 36, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));
  s.add(cloud(500, 170, 200, "#7a5aa8", 0.45), cloud(130, 250, 180, "#8a5aa8", 0.4), cloud(470, 320, 200, "#e8a0b8", 0.35), cloud(90, 400, 160, "#c47a9a", 0.3));
  // distant hill line and trees
  s.add(ridge([[0, 640], [100, 610], [220, 632], [340, 604], [470, 628], [600, 608]], "#2a1c56", 820));
  s.add([36, 86, 540, 582].map((x, i) => pine(x, 660, 90 + (i % 2) * 26, "#1c1448", 0.95)).join(""));
  // plaza ground
  s.add(`<rect x="0" y="668" width="600" height="132" fill="${s.lin([[0, "#3a2a68"], [0.4, "#251a4e"], [1, "#120c2a"]])}"/>`);
  s.add(ellipse(300, 706, 278, 46, "#49387e", 'opacity="0.75"'));
  s.add(ellipse(300, 706, 278, 46, "none", 'stroke="#7a64b8" stroke-width="3" opacity="0.5"'));
  // lacquer base ring under carousel
  s.add(ellipse(300, 724, 252, 34, "#0e0a24", 'opacity="0.6"'));

  // POLES (behind mounts)
  const pole = (x: number): string =>
    `<rect x="${x - 5}" y="366" width="10" height="322" fill="${s.linAt([[0, "#ffe9b0"], [0.5, "#e0b05a"], [1, "#a8742e"]], x - 5, 0, x + 5, 0)}"/><rect x="${x - 2}" y="366" width="3" height="322" fill="#fff6dc" opacity="0.55"/>`;
  s.add(pole(198), pole(404), pole(300));

  // CAROUSEL PLATFORM
  s.add(`<path d="M62 668 L62 700 A238 48 0 0 0 538 700 L538 668 Z" fill="${s.linAt([[0, "#f6dcb8"], [0.5, "#d9a05a"], [1, "#a86a34"]], 0, 668, 0, 748)}"/>`);
  s.add(`<path d="M70 690 A232 44 0 0 0 530 690" fill="none" stroke="#e2554a" stroke-width="10" opacity="0.85"/>`);
  {
    let beads = "";
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * (i / 12);
      const x = 300 - Math.cos(a) * 226;
      const y = 692 + Math.sin(a) * 42;
      beads += `<circle cx="${f(x)}" cy="${f(y)}" r="4" fill="#ffe08a"/>`;
    }
    s.add(beads);
  }
  s.add(`<ellipse cx="300" cy="668" rx="238" ry="48" fill="${s.lin([[0, "#fff3dc"], [1, "#e0b888"]])}"/>`);
  s.add(`<ellipse cx="300" cy="668" rx="206" ry="39" fill="#c98f5a" opacity="0.55"/>`);
  s.add(`<ellipse cx="300" cy="668" rx="238" ry="48" fill="none" stroke="#ffe9b8" stroke-width="4" opacity="0.75"/>`);
  // central mirrored column
  s.add(`<rect x="286" y="330" width="28" height="340" fill="${s.linAt([[0, "#ffe9c8"], [0.4, "#f0c888"], [0.75, "#c98a4a"], [1, "#9a5f30"]], 286, 0, 314, 0)}"/>`);
  s.add(
    `<rect x="291" y="384" width="18" height="42" rx="5" fill="#8fe6f0" stroke="#ffd166" stroke-width="4"/><rect x="291" y="448" width="18" height="42" rx="5" fill="#ffc4d8" stroke="#ffd166" stroke-width="4"/><rect x="291" y="512" width="18" height="42" rx="5" fill="#8fe6f0" stroke="#ffd166" stroke-width="4"/>`,
    `<path d="M294 392 L300 416" stroke="#fff" stroke-width="3" opacity="0.7"/><path d="M294 456 L300 480" stroke="#fff" stroke-width="3" opacity="0.7"/><path d="M294 520 L300 544" stroke="#fff" stroke-width="3" opacity="0.7"/>`,
  );

  // CANOPY
  const coneD = "M300 146 C330 190 470 268 552 330 C440 386 160 386 48 330 C130 268 270 190 300 146 Z";
  const coneClip = s.clipRaw(`<path d="${coneD}"/>`);
  s.add(`<path d="${coneD}" fill="#fff3dc"/>`);
  {
    let stripes = "";
    const cols = ["#ef6f6c", "#fff3dc", "#ef6f6c", "#ffd166", "#fff3dc", "#2ec4b6", "#fff3dc", "#ef6f6c"];
    const colsB = ["#ef6f6c", "#fff3dc", "#ef6f6c", "#ffd166", "#2ec4b6", "#fff3dc", "#ef6f6c", "#ffd166"];
    for (let i = 0; i < 8; i++) {
      const t0 = Math.PI + (i / 8) * Math.PI;
      const t1 = Math.PI + ((i + 1) / 8) * Math.PI;
      const x0 = 300 + Math.cos(t0) * 260, y0 = 330 + Math.sin(t0) * 62;
      const x1 = 300 + Math.cos(t1) * 260, y1 = 330 + Math.sin(t1) * 62;
      stripes += `<path d="M300 140 L${f(x0)} ${f(y0)} L${f(x1)} ${f(y1)} Z" fill="${colsB[i]}"/>`;
    }
    s.add(`<g clip-path="${coneClip}">${stripes}<path d="M300 146 C290 220 200 330 120 360 C170 300 250 200 300 146 Z" fill="#ffffff" opacity="0.18"/></g>`);
  }
  // trim arc at canopy base
  s.add(`<path d="M48 330 C160 386 440 386 552 330" fill="none" stroke="#ffd166" stroke-width="8"/>`);
  // valance (teal scallops)
  {
    let val = `<path d="M48 332 C160 388 440 388 552 332 L552 356 C500 398 400 414 300 414 C200 414 100 398 48 356 Z" fill="#1f8a9a"/>`;
    for (let i = 0; i < 11; i++) {
      const t = (i + 0.5) / 11;
      const x = 62 + t * 476;
      const y = 376 + Math.sin(t * Math.PI) * 36;
      val += `<circle cx="${f(x)}" cy="${f(y + 8)}" r="11" fill="#2aa8b4"/>`;
    }
    s.add(val);
  }
  // glowing bulbs along the rim
  for (let i = 0; i < 13; i++) {
    const t = i / 12;
    const x = 60 + t * 480;
    const y = 336 + Math.sin(t * Math.PI) * 58;
    const c = ["#ffe08a", "#ff9fb8", "#8fe6f0"][i % 3];
    s.add(s.halo(x, y + 14, 22, c, 0.5, 0.4));
    s.add(`<circle cx="${f(x)}" cy="${f(y + 14)}" r="6" fill="${c}" filter="${s.glow(3, 1)}"/>`);
  }
  // finial
  s.add(s.halo(300, 108, 70, "#ffe08a", 0.55, 0.35), `<rect x="296" y="124" width="8" height="28" rx="4" fill="#e0b05a"/>`, star5(300, 98, 24, "#ffd166", 1, -90) + `<circle cx="300" cy="98" r="8" fill="#fff3c4"/>`);

  // UNICORN MOUNT (x=198, y=520)
  const unicorn =
    `<g transform="translate(198 520)">` +
      // tail
      `<path d="M42 -24 C82 -40 108 -14 100 28 C86 6 68 0 44 -8 Z" fill="#c9a8ff"/>` +
      `<path d="M60 -22 C84 -16 94 0 94 20" fill="none" stroke="#ffb3d0" stroke-width="8" stroke-linecap="round" opacity="0.8"/>` +
      // back far leg
      `<path d="M36 14 C44 34 56 48 50 68 L38 68 C36 50 26 36 20 22 Z" fill="#cdd6ea"/>` +
      // body
      `<path d="M-54 0 C-56 -30 -28 -48 4 -46 C36 -44 58 -26 56 0 C54 22 28 34 0 32 C-28 30 -52 20 -54 0 Z" fill="${s.lin([[0, "#fffaf0"], [1, "#f0d8d0"]])}"/>` +
      // near hind leg
      `<path d="M28 20 C30 40 30 58 28 70 L42 70 C44 52 46 34 46 18 Z" fill="#fff6ea"/><rect x="27" y="64" width="16" height="10" rx="4" fill="#ffd166"/>` +
      // saddle
      `<path d="M-24 -46 C0 -52 24 -48 34 -34 L28 -6 C12 -16 -12 -16 -28 -8 Z" fill="#ef6f6c"/>` +
      `<path d="M-28 -8 C-12 -16 12 -16 28 -6 L28 2 C12 -8 -12 -8 -28 0 Z" fill="#ffd166"/>` +
      star5(-2, -28, 9, "#fff3cf", 0.95, -90) +
      // raised front leg
      `<path d="M-44 8 C-60 12 -74 2 -82 -14 C-78 -22 -68 -22 -62 -14 C-58 -6 -50 -2 -38 -4 Z" fill="#fff6ea"/><rect x="-88" y="-22" width="14" height="12" rx="4" fill="#ffd166" transform="rotate(24 -81 -16)"/>` +
      // standing front leg
      `<path d="M-42 16 C-44 36 -46 54 -48 70 L-34 70 C-32 52 -28 36 -26 18 Z" fill="#f6e6da"/><rect x="-50" y="64" width="16" height="10" rx="4" fill="#ffd166"/>` +
      // neck
      `<path d="M-52 -6 C-58 -34 -72 -54 -86 -66 L-64 -82 C-44 -64 -24 -42 -20 -18 Z" fill="#fff6ea"/>` +
      // head
      `<path d="M-68 -70 C-80 -90 -108 -92 -122 -74 C-128 -64 -124 -50 -112 -48 L-88 -44 C-76 -44 -66 -56 -68 -70 Z" fill="#fffaf0"/>` +
      `<ellipse cx="-118" cy="-60" rx="10" ry="8" fill="#ffd9d0"/>` +
      `<circle cx="-122" cy="-62" r="2.4" fill="#b87a8a"/>` +
      `<path d="M-122 -72 C-128 -80 -134 -82 -138 -80" fill="none" stroke="#f0c8c0" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M-76 -86 L-72 -110 L-58 -88 Z" fill="#fff6ea"/><path d="M-74 -90 L-72 -102 L-64 -90 Z" fill="#ffb3c8"/>` +
      `<path d="M-104 -72 Q-96 -79 -88 -72" fill="none" stroke="#3a2a4a" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="-100" cy="-63" r="5" fill="#ffb3c8" opacity="0.5"/>` +
      // horn
      `<path d="M-98 -86 L-132 -124 L-82 -92 Z" fill="${s.lin([[0, "#fff3b0"], [1, "#f0a93a"]])}" filter="${s.glow(4, 1)}"/>` +
      `<path d="M-94 -92 L-110 -100 M-102 -102 L-118 -110" stroke="#d98a2a" stroke-width="2.4" opacity="0.7"/>` +
      // mane
      `<path d="M-70 -86 C-46 -82 -28 -62 -22 -36 C-36 -50 -52 -56 -66 -58 C-54 -68 -58 -78 -70 -86 Z" fill="#ff9fb8"/>` +
      `<path d="M-60 -66 C-40 -58 -26 -42 -20 -22 C-32 -36 -44 -42 -56 -44 Z" fill="#c9a8ff"/>` +
      `<path d="M-80 -92 C-56 -98 -32 -86 -20 -66 C-38 -76 -56 -78 -70 -74 Z" fill="#7fe0d8"/>` +
      `<path d="M-52 -54 C-38 -44 -28 -30 -22 -14" fill="none" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" opacity="0.85"/>` +
      `</g>`;
  s.add(unicorn);

  // GRIFFIN MOUNT (x=404, y=520)
  const griffin =
    `<g transform="translate(404 520)">` +
      // tail with tuft
      `<path d="M44 -16 C84 -18 104 -44 92 -70" fill="none" stroke="#e0a04a" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M92 -70 C102 -86 114 -86 120 -76 C110 -78 102 -72 96 -62 Z" fill="#ffcf6b"/>` +
      // far wing
      `<path d="M-16 -36 C-26 -76 -10 -114 20 -138 C14 -106 16 -74 22 -46 Z" fill="#e8c07a"/>` +
      // hind leg
      `<path d="M28 16 C40 34 44 52 38 68 L58 68 C62 48 58 22 46 6 Z" fill="#d9923a"/><ellipse cx="48" cy="68" rx="12" ry="6" fill="#ffcf6b"/>` +
      // body
      `<path d="M-46 4 C-48 -28 -20 -48 10 -46 C42 -44 60 -24 56 4 C52 26 24 36 -2 34 C-28 32 -44 22 -46 4 Z" fill="${s.lin([[0, "#ffe0a0"], [1, "#d9923a"]])}"/>` +
      // chest fluff
      `<path d="M-46 -8 C-60 -24 -54 -46 -36 -54 C-36 -38 -30 -24 -20 -14 Z" fill="#fff3dc"/>` +
      // saddle
      `<path d="M-18 -46 C6 -52 30 -46 40 -32 L34 -6 C18 -14 -6 -14 -22 -8 Z" fill="#1f8a9a"/>` +
      `<path d="M-22 -8 C-6 -14 18 -14 34 -6 L34 2 C18 -6 -6 -6 -22 0 Z" fill="#ffd166"/>` +
      star5(8, -28, 9, "#fff3cf", 0.95, -90) +
      // near front leg / talon
      `<path d="M-40 18 C-48 36 -52 54 -46 70 L-30 70 C-34 52 -28 36 -22 20 Z" fill="#e8a64a"/><path d="M-46 68 L-52 78 M-38 70 L-38 80 M-30 68 L-24 78" stroke="#fff3cf" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M-20 24 C-24 42 -24 58 -20 70 L-6 70 C-10 54 -8 40 -2 26 Z" fill="#d9923a"/>` +
      // neck
      `<path d="M-42 -16 C-52 -44 -58 -64 -68 -80 L-40 -90 C-30 -68 -18 -44 -10 -20 Z" fill="#fff3dc"/>` +
      // eagle head
      `<ellipse cx="-66" cy="-88" rx="25" ry="21" fill="#fff8ec" transform="rotate(-12 -66 -88)"/>` +
      `<path d="M-84 -92 C-106 -92 -116 -76 -110 -62 C-100 -70 -92 -74 -80 -74 Z" fill="${s.lin([[0, "#ffd166"], [1, "#f08a2e"]])}"/>` +
      `<path d="M-88 -74 C-98 -70 -102 -62 -98 -56 C-90 -60 -82 -64 -78 -68 Z" fill="#d97a22"/>` +
      `<circle cx="-74" cy="-92" r="7" fill="#fff"/><circle cx="-76" cy="-92" r="4" fill="#1c1a3a"/><circle cx="-77.4" cy="-93.6" r="1.4" fill="#fff"/>` +
      `<path d="M-86 -102 L-70 -100" stroke="#c47a2a" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M-58 -104 C-50 -122 -32 -122 -22 -108 C-34 -110 -46 -104 -52 -94 Z" fill="#ffe6b8"/>` +
      // near wing
      `<path d="M-6 -38 C6 -82 42 -118 92 -132 C76 -104 62 -74 58 -42 C42 -54 20 -52 6 -40 Z" fill="${s.lin([[0, "#fff6e0"], [1, "#ffd07a"]])}"/>` +
      `<path d="M10 -52 C26 -80 50 -102 78 -116 M20 -50 C36 -72 56 -90 76 -102 M8 -40 C20 -58 34 -72 50 -82" fill="none" stroke="#d99a3a" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>` +
      `</g>`;
  s.add(griffin);

  // swirl of magic motion around the base
  s.add(
    `<g fill="none" stroke-linecap="round"><path d="M70 738 C160 776 440 776 530 738" stroke="#ffb3d0" stroke-width="4" opacity="0.5" stroke-dasharray="14 20"/><path d="M90 752 C190 790 410 790 510 752" stroke="#ffe08a" stroke-width="3.4" opacity="0.45" stroke-dasharray="8 22"/></g>`,
    dust(2425, 40, [120, 730], [480, 730], 70, ["#ffe08a", "#ffb3d0", "#8fe6f0", "#fff6dc"], { rMax: 3, sparkle: 0.35 }),
  );

  // child watching from the lower left
  s.add(
    `<g transform="translate(88 764)">` +
      `<ellipse cx="0" cy="14" rx="34" ry="8" fill="#08061c" opacity="0.55"/>` +
      `<rect x="-12" y="-10" width="11" height="24" rx="5" fill="#2a2a5a"/><rect x="3" y="-10" width="11" height="24" rx="5" fill="#2a2a5a"/>` +
      `<ellipse cx="-6" cy="16" rx="12" ry="5" fill="#ffd166"/><ellipse cx="9" cy="16" rx="12" ry="5" fill="#ffd166"/>` +
      `<path d="M-20 -58 C-6 -68 12 -66 22 -56 L28 -6 C12 2 -12 2 -28 -6 Z" fill="${s.lin([[0, "#fff3dc"], [1, "#e8c4b8"]])}"/>` +
      `<path d="M-22 -34 L-34 -22" stroke="#fff3dc" stroke-width="10" stroke-linecap="round"/><circle cx="-36" cy="-20" r="6" fill="#ffd9b8"/>` +
      `<path d="M22 -38 Q34 -46 40 -58" fill="none" stroke="#fff3dc" stroke-width="10" stroke-linecap="round"/><circle cx="42" cy="-60" r="6" fill="#ffd9b8"/>` +
      `<circle cx="2" cy="-76" r="20" fill="#ffd9b8"/>` +
      `<path d="M-18 -80 C-20 -98 -2 -106 14 -100 C26 -96 28 -82 22 -74 C12 -86 -6 -88 -20 -80 Z" fill="#4a2a4a"/>` +
      `<circle cx="-8" cy="-64" r="9" fill="#4a2a4a"/><circle cx="14" cy="-66" r="9" fill="#4a2a4a"/>` +
      `<circle cx="-8" cy="-58" r="2.8" fill="#ffb3c8"/><circle cx="14" cy="-60" r="2.8" fill="#ffb3c8"/>` +
      `<circle cx="-4" cy="-78" r="2.4" fill="#2a1c3a"/><circle cx="9" cy="-79" r="2.4" fill="#2a1c3a"/>` +
      `<path d="M-2 -70 Q3 -65 8 -70" fill="none" stroke="#9b4a3a" stroke-width="2.2" stroke-linecap="round"/>` +
      `<circle cx="-11" cy="-72" r="3.6" fill="#ff8f7a" opacity="0.5"/><circle cx="15" cy="-73" r="3.6" fill="#ff8f7a" opacity="0.5"/>` +
      `</g>`,
  );
  s.add(sparkle(150, 150, 8, "#fff6dc", 0.95), sparkle(486, 228, 7, "#ffe9a8", 0.9), sparkle(556, 390, 6, "#fff", 0.85), sparkle(46, 520, 6, "#ffe9a8", 0.8), sparkle(268, 440, 5, "#fff6dc", 0.8));
  s.vignette(0.34, "#0c0828");
}

/* ================================================================== */
/* 25 — Map of Tomorrow                                                */
/* ================================================================== */

export function card25(s: Scene): void {
  const sky = s.lin([
    [0, "#0e2454"],
    [0.24, "#283a7c"],
    [0.5, "#6a5498"],
    [0.72, "#d98488"],
    [0.9, "#ffc27a"],
    [1, "#ffd99a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(2525, 44, [0, 0, 600, 300], ["#fff7d6", "#ffe9a8", "#d8c8ff"], { rMax: 1.9, sparkle: 0.2, sparkleR: 6 }));
  s.add(cloud(130, 186, 190, "#ffd6c8", 0.5), cloud(248, 112, 150, "#d8b8e0", 0.45), cloud(520, 252, 190, "#ffe6d0", 0.6), cloud(90, 334, 150, "#e8b8c8", 0.45), cloud(436, 344, 200, "#fff0e0", 0.65));
  // tiny floating islands in the sky
  s.add(
    `<g opacity="0.85"><path d="M112 292 C132 280 166 280 184 292 C176 306 162 318 148 334 C136 318 122 304 112 292 Z" fill="#6a5aa8"/><path d="M112 292 C132 282 166 282 184 292 C166 298 132 298 112 292 Z" fill="#8fd0a0"/><path d="M148 290 C150 276 156 268 164 262 M154 274 C164 268 172 270 178 276 C168 274 162 276 156 280 Z" fill="#3f9a7a"/></g>`,
    `<g opacity="0.75"><path d="M520 388 C538 378 562 378 578 388 C570 400 558 410 546 420 C536 408 528 398 520 388 Z" fill="#7a5ab0"/><path d="M520 388 C538 380 562 380 578 388 C562 394 538 394 520 388 Z" fill="#8fd0a0"/></g>`,
  );
  s.add(gull(330, 180, 0.7, "#fff6e6", 0.85, 3), gull(374, 162, 0.5, "#fff6e6", 0.8, 3));

  // sun / star at the end of the road
  s.add(s.halo(488, 102, 170, "#fff3c0", 0.75, 0.3));
  s.add(`<circle cx="488" cy="102" r="36" fill="${s.radAt([[0, "#fffdf0"], [0.6, "#ffe9a8"], [1, "#ffb85a"]], 488, 102, 40)}" filter="${s.glow(10, 2)}"/>`);
  s.add(sparkle(488, 102, 46, "#fff6dc", 0.75), sparkle(488, 102, 30, "#fff6dc", 0.9, 45));

  // desk
  s.add(`<rect x="0" y="520" width="600" height="280" fill="${s.lin([[0, "#11303f"], [0.4, "#0b2230"], [1, "#05131c"]])}"/>`);
  s.add(`<path d="M0 520 L600 520" stroke="#3f7a88" stroke-width="3" opacity="0.5"/>`);
  s.add(strokePath("M0 566 C160 554 380 572 600 558 M0 700 C200 690 420 706 600 692", "#1c4454", 3, 'opacity="0.55"'));

  // map sheet group
  s.add(`<g transform="rotate(-3 300 540)">`);
  const parchD = "M82 356 L242 348 L392 354 L522 344 L534 538 L524 742 L360 736 L200 744 L74 734 L84 540 Z";
  s.add(`<path d="${parchD}" fill="#041018" opacity="0.5" transform="translate(8 14)" filter="${s.blur(7)}"/>`);
  s.add(`<path d="${parchD}" fill="${s.linAt([[0, "#f9e8c0"], [0.5, "#edd29c"], [1, "#d0a970"]], 80, 344, 520, 748)}"/>`);
  // parchment edge & creases
  s.add(`<path d="${parchD}" fill="none" stroke="#a8763e" stroke-width="4" opacity="0.65"/>`);
  s.add(`<path d="M98 370 L516 362 L520 538 L512 724 L300 722 L94 720 L98 538 Z" fill="none" stroke="#8a5a34" stroke-width="2.4" opacity="0.5"/>`);
  s.add(`<path d="M222 351 L218 740 M392 354 L396 738 M82 540 L526 538" fill="none" stroke="#b88a55" stroke-width="2.6" opacity="0.45"/>`);
  // aged stains
  s.add(ellipse(480, 410, 46, 26, "#c99a5a", 'opacity="0.22"'), ellipse(140, 700, 56, 26, "#c99a5a", 'opacity="0.2"'), ellipse(430, 640, 40, 22, "#c99a5a", 'opacity="0.18"'));

  // map ink: continent
  s.add(`<path d="M116 452 C124 416 164 398 196 410 C224 392 270 404 278 438 C298 452 294 484 270 498 C250 520 212 520 192 506 C158 520 122 496 116 452 Z" fill="#f2d9a6" stroke="#2a6470" stroke-width="3.2"/>`);
  s.add(`<path d="M140 442 C160 426 188 430 200 442 C214 434 240 438 250 452" fill="none" stroke="#2a6470" stroke-width="2.2" opacity="0.55" stroke-dasharray="3 6"/>`);
  // waves around continent
  s.add(
    strokePath("M104 430 q6 -5 12 0 q6 5 12 0 M286 470 q6 -5 12 0 q6 5 12 0 M108 494 q6 -5 12 0 q6 5 12 0 M244 528 q6 -5 12 0 q6 5 12 0 M300 420 q6 -5 12 0 q6 5 12 0", "#2a6470", 2.4, 'opacity="0.6"'),
    // little ship
    `<g transform="translate(126 520) rotate(-8)" fill="none" stroke="#2a6470" stroke-width="2.4" stroke-linecap="round"><path d="M-14 4 L14 4 L8 12 L-8 12 Z" fill="#f2d9a6"/><path d="M0 4 L0 -14 M0 -12 L12 -2 L0 -2 Z" fill="#e8554a" stroke="none"/><path d="M-18 16 q6 -4 12 0 q6 4 12 0"/></g>`,
    // mountains
    `<g stroke="#2a6470" stroke-width="2.6" stroke-linejoin="round" fill="#f2d9a6"><path d="M336 446 L364 400 L392 446 Z"/><path d="M378 448 L412 392 L446 448 Z"/><path d="M426 452 L450 414 L474 452 Z"/></g>`,
    `<path d="M350 422 L364 432 L376 420 M396 418 L412 428 L426 414 M440 436 L450 442 L460 432" fill="none" stroke="#2a6470" stroke-width="2" opacity="0.6"/>`,
    // forest symbols
    `<g fill="#3f8a6a" stroke="#2a6470" stroke-width="1.8"><path d="M430 560 L440 538 L450 560 Z"/><path d="M450 566 L462 540 L474 566 Z"/><path d="M472 560 L482 536 L492 560 Z"/><path d="M444 586 L454 564 L464 586 Z"/></g>`,
    // little village
    `<g stroke="#2a6470" stroke-width="2" fill="#f2d9a6"><rect x="300" y="594" width="20" height="16"/><path d="M296 594 L310 580 L324 594 Z" fill="#e8554a"/><rect x="326" y="598" width="16" height="14"/><path d="M323 598 L334 586 L345 598 Z" fill="#2a8a9a"/></g>`,
  );

  // painted golden route on the map
  const routeD = "M148 668 C206 692 246 648 296 656 C356 666 408 622 380 572 C360 540 306 548 322 504";
  s.add(strokePath(routeD, "#b8762a", 11, 'opacity="0.45"'), strokePath(routeD, "#ffcf5c", 8), strokePath(routeD, "#fff3c4", 2.6, 'stroke-dasharray="2 14" opacity="0.95"'));
  // dotted route around map
  s.add(strokePath("M310 596 C360 580 420 566 452 544 C470 530 470 500 444 486", "#7a4a2a", 2.6, 'stroke-dasharray="2 9" opacity="0.6"'));
  // peeling curl at lift-off point
  s.add(ellipse(332, 506, 30, 10, "#8a5a34", 'opacity="0.45"'), `<path d="M316 498 C322 486 342 484 350 494 C344 492 336 496 334 504 C328 506 320 504 316 498 Z" fill="#fff3cf" stroke="#b8762a" stroke-width="2.4"/>`);

  // COMPASS (bottom-left on the map)
  const cG = s.linAt([[0, "#fff3c4"], [0.4, "#ffd166"], [0.8, "#d99a2b"], [1, "#a8681c"]], 104, 620, 190, 712);
  s.add(
    `<g transform="translate(146 662)">` +
      `<circle cx="3" cy="5" r="48" fill="#5a3a2a" opacity="0.4"/>` +
      `<circle r="52" fill="none" stroke="${cG}" stroke-width="6"/>` +
      `<circle r="45" fill="${cG}"/><circle r="37" fill="#f6e6c4"/><circle r="37" fill="none" stroke="#8a5a34" stroke-width="2" opacity="0.6"/>` +
      [0, 45, 90, 135].map((a) => `<path d="M0 -45 L0 45" stroke="#8a5a34" stroke-width="2" opacity="0.55" transform="rotate(${a})"/>`).join("") +
      // 8-point rose
      `<path d="M0 -36 L7 -7 L36 0 L7 7 L0 36 L-7 7 L-36 0 L-7 -7 Z" fill="#2a6470"/>` +
      `<path d="M0 -36 L7 -7 L0 0 Z M36 0 L7 7 L0 0 Z M0 36 L-7 7 L0 0 Z M-36 0 L-7 -7 L0 0 Z" fill="#e8554a"/>` +
      `<path d="M-25 -25 L-5 -6 L-25 25 L-6 5 Z M25 -25 L6 -5 L25 25 L5 6 Z" fill="#d99a2b"/>` +
      // needle
      `<g transform="rotate(42)"><path d="M0 -34 L8 0 L0 4 Z" fill="#e5484a"/><path d="M0 -34 L-8 0 L0 4 Z" fill="#ff8f7a"/><path d="M0 34 L8 0 L0 -4 Z" fill="#2a8a9a"/><path d="M0 34 L-8 0 L0 -4 Z" fill="#63c4c0"/></g>` +
      `<circle r="6" fill="${cG}"/><circle r="2.6" fill="#8a5a34"/>` +
      `<circle cx="0" cy="-58" r="9" fill="none" stroke="${cG}" stroke-width="5"/>` +
      `<path d="M-28 -22 C-20 -32 -10 -34 -2 -32" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
      `</g>`,
  );
  // wax seal
  s.add(
    `<g transform="translate(464 694)">` +
      `<path d="M-14 14 L-26 52 L-8 42 L2 58 L6 16 Z" fill="#b8324a"/><path d="M6 16 L18 54 L30 40 L40 46 L18 10 Z" fill="#e2555a"/>` +
      `<circle cx="0" cy="0" r="27" fill="#c9284a"/><circle cx="0" cy="0" r="21" fill="#e5485a"/>` +
      [0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${f(Math.cos((a * Math.PI) / 180) * 23)}" cy="${f(Math.sin((a * Math.PI) / 180) * 23)}" r="6" fill="#c9284a"/>`).join("") +
      `<circle cx="0" cy="0" r="21" fill="#e5485a"/>` + star5(0, 0, 12, "#ffd6b0", 0.95, -90) +
      `</g>`,
  );
  s.add(`</g>`); // end map group

  // LIFTED GOLDEN ROAD INTO THE SKY
  const roadPts: Array<[number, number]> = [[330, 494], [352, 476], [376, 456], [398, 430], [414, 398], [418, 364], [404, 330], [384, 304], [374, 272], [382, 238], [400, 204], [428, 174], [458, 148], [486, 124]];
  const roadD = smoothPath(roadPts, 0.5);
  s.add(s.halo(390, 300, 210, "#ffd166", 0.22, 0.5));
  s.add(`<g filter="${s.glow(8, 1)}">`);
  s.add(strokePath(roadD, "#a8642a", 26, 'opacity="0.55" transform="translate(3 7)"'));
  s.add(strokePath(roadD, s.linAt([[0, "#ffe08a"], [0.5, "#ffd166"], [1, "#fff0b8"]], 330, 494, 486, 124), 24));
  s.add(strokePath(roadD, "#fff6d6", 6, 'opacity="0.75" transform="translate(-3 -5)"'));
  s.add(`</g>`);
  // stepping ticks along the lifted road
  {
    let ticks = "";
    for (let i = 1; i < roadPts.length - 1; i++) {
      const [x, y] = roadPts[i];
      const [px, py] = roadPts[i - 1];
      const [nx, ny] = roadPts[i + 1];
      const dx = nx - px, dy = ny - py;
      const l = Math.hypot(dx, dy) || 1;
      const nxu = -dy / l, nyu = dx / l;
      ticks += `<path d="M${f(x - nxu * 10)} ${f(y - nyu * 10)} L${f(x + nxu * 10)} ${f(y + nyu * 10)}" stroke="#b8762a" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>`;
    }
    s.add(ticks);
  }
  // tiny traveler walking the lifted road
  s.add(
    `<g transform="translate(404 428) rotate(-52)">` +
      `<ellipse cx="0" cy="4" rx="9" ry="3" fill="#8a4a2a" opacity="0.35"/>` +
      `<path d="M-5 2 L-3 -10 L4 -10 L5 2 Z" fill="#2a7a8a"/><circle cx="0" cy="-15" r="5" fill="#ffd9b8"/><path d="M-5 -16 C-5 -21 5 -21 5 -16 Z" fill="#e2554a"/>` +
      `<rect x="-8" y="-11" width="5" height="8" rx="2" fill="#c9852a"/>` +
      `<circle cx="11" cy="-6" r="3.4" fill="#fff3c4" filter="${s.glow(4, 2)}"/>` +
      `</g>`,
  );
  // milestone flags along the road
  for (const [fx, fy, col] of [[416, 366, "#e8554a"], [374, 272, "#2a8a9a"], [424, 180, "#e8554a"]] as const) {
    s.add(`<path d="M${fx} ${fy} L${fx} ${fy - 26}" stroke="#8a5a34" stroke-width="3.4" stroke-linecap="round"/><path d="M${fx} ${fy - 26} L${fx + 20} ${fy - 20} L${fx} ${fy - 13} Z" fill="${col}"/>`);
  }
  // small clouds kissing the road
  s.add(cloud(392, 296, 150, "#fff0e0", 0.6), cloud(270, 232, 130, "#ffe6d8", 0.5));
  s.add(dust(2526, 50, [330, 486], [486, 120], 54, ["#fff3c4", "#ffe08a", "#fff6dc", "#ffd1b8"], { rMax: 3.2, sparkle: 0.32 }));
  s.add(sparkle(392, 318, 8, "#fff6dc", 0.95), sparkle(346, 446, 7, "#ffe9a8", 0.9), sparkle(456, 226, 7, "#fff", 0.9), sparkle(542, 168, 6, "#ffe9a8", 0.85), sparkle(220, 300, 6, "#fff6dc", 0.8));

  // desk props: ink bottle & quill (bottom right), rolled maps (bottom left)
  s.add(
    `<g transform="translate(42 772)">` +
      `<ellipse cx="8" cy="16" rx="52" ry="10" fill="#030c14" opacity="0.55"/>` +
      `<rect x="-44" y="-12" width="92" height="26" rx="13" fill="#ecd29c"/><ellipse cx="48" cy="1" rx="9" ry="13" fill="#f6e6c4"/><ellipse cx="48" cy="1" rx="4" ry="7" fill="#b88a55"/>` +
      `<rect x="-30" y="-26" width="82" height="24" rx="12" fill="#f6e6c4"/><ellipse cx="52" cy="-14" rx="8" ry="12" fill="#f9ecc8"/><ellipse cx="52" cy="-14" rx="3.5" ry="6" fill="#c99a5a"/>` +
      `<rect x="6" y="-16" width="8" height="36" fill="#e2554a"/><rect x="-6" y="-18" width="8" height="40" fill="#2a8a9a"/>` +
      `</g>`,
  );
  s.add(
    `<g transform="translate(546 742)">` +
      `<ellipse cx="2" cy="22" rx="34" ry="8" fill="#030c14" opacity="0.55"/>` +
      `<rect x="-20" y="-10" width="40" height="34" rx="9" fill="${s.linAt([[0, "#2a3f8e"], [1, "#121c4e"]], -20, 0, 20, 0)}"/>` +
      `<rect x="-10" y="-24" width="20" height="16" rx="4" fill="#2a3f8e"/><rect x="-11" y="-30" width="22" height="8" rx="3" fill="#c99a5a"/>` +
      `<rect x="-6" y="2" width="12" height="10" rx="2" fill="#ffe9c8"/><path d="M-3 5 L0 9 L3 5 Z" fill="#2a8a9a"/>` +
      `<path d="M-14 0 C-12 -10 -8 -14 -4 -12" fill="none" stroke="#9fb8ff" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
      // quill
      `<g transform="translate(4 -24) rotate(22)"><path d="M0 0 C10 -40 34 -76 64 -104 C58 -68 40 -34 8 -4 Z" fill="#fff3dc"/><path d="M60 -98 C56 -70 40 -40 10 -8 L4 -2 C36 -34 52 -66 60 -98 Z" fill="#7fc8c8"/><path d="M2 -2 C18 -34 38 -64 60 -96" fill="none" stroke="#8a5a34" stroke-width="2.6" stroke-linecap="round"/></g>` +
      `</g>`,
  );
  s.vignette(0.34, "#081626");
}

/* ================================================================== */
/* 26 — Monster Tea Party                                              */
/* ================================================================== */

function teacup(x: number, y: number, s: number, rot: number, cup = "#fff6ea", stripe = "#f2705b"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})">` +
    `<ellipse cx="0" cy="16" rx="28" ry="6" fill="#e8d8c8"/>` +
    `<path d="M-21 -8 L21 -8 C20 8 12 19 0 19 C-12 19 -20 8 -21 -8 Z" fill="${cup}"/>` +
    `<ellipse cx="0" cy="-8" rx="21" ry="6" fill="#c98a55"/><ellipse cx="0" cy="-8" rx="16" ry="4" fill="#8a5a34"/>` +
    `<path d="M20 -2 C33 -4 34 10 18 11" fill="none" stroke="${cup}" stroke-width="6"/><path d="M20 -2 C33 -4 34 10 18 11" fill="none" stroke="${stripe}" stroke-width="2" opacity="0.6"/>` +
    `<path d="M-20 -3 L20 -3" stroke="${stripe}" stroke-width="4.4"/>` +
    `<circle cx="-7" cy="6" r="2.6" fill="${stripe}" opacity="0.7"/><circle cx="5" cy="9" r="2.2" fill="${stripe}" opacity="0.7"/>` +
    `</g>`
  );
}

export function card26(s: Scene): void {
  const bg = s.lin([
    [0, "#0f353a"],
    [0.38, "#225a52"],
    [0.72, "#4a8a68"],
    [1, "#8abc84"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(110, 150, 230, "#fff0b0", 0.45, 0.35));
  s.add(lightShaft(s, [[100, 120], [420, 0], [560, 0]], "#fff3cf", 0.15, 16));
  s.add(lightShaft(s, [[100, 120], [60, 560], [210, 580]], "#fff3cf", 0.1, 14));
  // far forest
  s.add(foliageCluster(250, 74, 100, ["#164a44", "#1c5a4e", "#123e3c"], 261, 14));
  s.add(foliageCluster(48, 160, 130, ["#164a44", "#1c5a4e", "#123e3c"], 262, 14));
  s.add(foliageCluster(562, 140, 120, ["#164a44", "#1c5a4e", "#123e3c"], 263, 14));
  // ground
  s.add(ridge([[0, 690], [120, 664], [260, 682], [400, 660], [520, 678], [600, 662]], s.lin([[0, "#4a9a68"], [1, "#1f5a4a"]]), 820));
  // bushes
  s.add(foliageCluster(40, 660, 96, ["#1f5a4a", "#2a6f58", "#184a40"], 264, 11));
  s.add(foliageCluster(576, 664, 90, ["#1f5a4a", "#2a6f58", "#184a40"], 265, 10));
  // path stones to the mushroom door
  s.add(ellipse(424, 738, 84, 16, "#e6d2a8", 'opacity="0.75"'), ellipse(420, 700, 62, 12, "#ecd9b0", 'opacity="0.75"'), ellipse(422, 668, 46, 10, "#f0dfb8", 'opacity="0.8"'));

  // MUSHROOM HOUSE
  s.add(s.halo(424, 480, 200, "#ffcf8a", 0.25, 0.45));
  // stem
  s.add(`<path d="M366 668 C370 560 360 470 376 404 L472 404 C486 470 476 560 480 668 Z" fill="${s.linAt([[0, "#fff6e2"], [0.55, "#f2dcbc"], [1, "#cfae8e"]], 366, 0, 480, 0)}"/>`);
  s.add(`<path d="M448 668 C472 560 470 470 464 404 L472 404 C486 470 476 560 480 668 Z" fill="#7a5a4a" opacity="0.22"/>`);
  s.add(ellipse(360, 560, 16, 10, "#e8d0b0"), ellipse(486, 520, 12, 8, "#e8d0b0"));
  // door
  s.add(`<path d="M400 668 L400 610 A22 22 0 0 1 444 610 L444 668 Z" fill="#1f7a86"/>`, `<path d="M406 668 L406 612 A16 16 0 0 1 438 612 L438 668 Z" fill="#2a94a0"/>`, `<circle cx="432" cy="640" r="3.6" fill="#ffd166"/>`, `<circle cx="422" cy="604" r="8" fill="#ffe08a" filter="${s.glow(3, 1)}"/>`);
  // awning over the door
  s.add(`<path d="M392 590 L452 590 L462 602 L382 602 Z" fill="#f2705b"/>` + [396, 412, 428, 444].map((x) => `<path d="M${x} 590 L${x + 8} 590 L${x + 6} 602 L${x - 2} 602 Z" fill="#fff3dc"/>`).join(""));
  // round window
  s.add(s.halo(404, 496, 44, "#ffcf6b", 0.5, 0.4), `<circle cx="404" cy="496" r="21" fill="#ffe08a" filter="${s.glow(4, 1)}"/>`, `<path d="M383 496 L425 496 M404 475 L404 517" stroke="#8a5540" stroke-width="5"/>`, `<circle cx="404" cy="496" r="21" fill="none" stroke="#9a6146" stroke-width="6"/>`);
  s.add(`<circle cx="452" cy="536" r="12" fill="#ffd98a"/><circle cx="452" cy="536" r="12" fill="none" stroke="#9a6146" stroke-width="4"/><path d="M440 536 L464 536 M452 524 L452 548" stroke="#9a6146" stroke-width="3"/>`);
  // window box flowers
  s.add(`<rect x="384" y="520" width="42" height="10" rx="4" fill="#a85a3a"/>`, flowerHead(392, 514, 8, "#ff9fb8", "#ffe08a"), flowerHead(406, 510, 9, "#fff3cf", "#ffb703"), flowerHead(420, 516, 7, "#c9a8ff", "#ffe08a"));
  // cap
  s.add(`<path d="M292 420 C300 318 372 260 436 256 C504 260 556 322 562 420 C504 448 350 448 292 420 Z" fill="${s.radAt([[0, "#ff9a7a"], [0.55, "#ef5a5a"], [1, "#b8324a"]], 420, 320, 190)}"/>`);
  // cap spots
  s.add(
    ellipse(348, 360, 24, 17, "#fff3dc", 'opacity="0.92" transform="rotate(-22 348 360)"'),
    ellipse(432, 304, 30, 21, "#fff3dc", 'opacity="0.92" transform="rotate(-8 432 304)"'),
    ellipse(490, 366, 22, 15, "#fff3dc", 'opacity="0.92" transform="rotate(14 490 366)"'),
    ellipse(392, 406, 14, 9, "#fff3dc", 'opacity="0.92"'),
    ellipse(466, 402, 16, 10, "#fff3dc", 'opacity="0.92"'),
    ellipse(320, 402, 10, 7, "#fff3dc", 'opacity="0.9"'),
    ellipse(522, 414, 9, 6, "#fff3dc", 'opacity="0.9"'),
  );
  s.add(`<path d="M292 420 C350 448 504 448 562 420 C540 454 500 464 427 464 C354 464 314 454 292 420 Z" fill="#ffe6c8"/>`);
  s.add(`<path d="M330 300 C360 272 400 260 436 258" fill="none" stroke="#fff3dc" stroke-width="8" stroke-linecap="round" opacity="0.4"/>`);
  // chimney pipe on cap with heart smoke
  s.add(`<rect x="488" y="280" width="18" height="44" rx="5" fill="#8a4a3a" transform="rotate(14 497 302)"/><rect x="482" y="272" width="30" height="10" rx="4" fill="#b85a4a" transform="rotate(14 497 277)"/>`);
  s.add(`<g transform="rotate(14 524 260)" opacity="0.65">${heart(524, 260, 12, "#fff3dc")}</g>`);
  s.add(`<g opacity="0.6"><circle cx="522" cy="262" r="9" fill="#fff3dc"/><circle cx="536" cy="240" r="12" fill="#fff3dc"/><circle cx="556" cy="214" r="15" fill="#fff3dc" opacity="0.7"/></g>`);
  // flowers at base
  s.add(wildflower(370, 672, 34, 10, "#ff9fb8", "#ffe08a", "#2a6a4c", 6, -4), wildflower(480, 676, 38, 11, "#ffd166", "#e8933a", "#2a6a4c", 7, 4), wildflower(500, 690, 28, 9, "#fff3cf", "#ffd166", "#2a6a4c", 6, 3));

  // bunting overhead
  {
    let bunt = strokePath("M-10 66 Q150 152 300 96 Q440 144 610 58", "#fff3dc", 3.4, 'opacity="0.9"');
    const cols = ["#ff8f7a", "#ffd166", "#2ec4b6", "#c9a8ff", "#fff3dc"];
    for (let i = 0; i < 13; i++) {
      const t = 0.04 + i * 0.076;
      const x = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 150 + t * t * 300;
      const y = (1 - t) * (1 - t) * 66 + 2 * (1 - t) * t * 152 + t * t * 96;
      bunt += `<path d="M${f(x - 11)} ${f(y)} L${f(x + 11)} ${f(y)} L${f(x + (t < 0.5 ? 2 : -2))} ${f(y + 26)} Z" fill="${cols[i % cols.length]}"/>`;
    }
    for (let i = 0; i < 12; i++) {
      const t = 0.06 + i * 0.08;
      const x = (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * 440 + t * t * 610;
      const y = (1 - t) * (1 - t) * 96 + 2 * (1 - t) * t * 144 + t * t * 58;
      bunt += `<path d="M${f(x - 11)} ${f(y)} L${f(x + 11)} ${f(y)} L${f(x - 2)} ${f(y + 26)} Z" fill="${cols[(i + 2) % cols.length]}"/>`;
    }
    s.add(bunt);
  }

  // MONSTERS (behind the table) --------------------------------------
  const mintG = s.linAt([[0, "#c4f0d0"], [0.45, "#8fd8b0"], [1, "#4fa888"]], 60, 0, 170, 0);
  const mintD = "#4fa888";
  // 1) Mint furry monster (left)
  s.add(
    `<g transform="translate(138 692)">` +
      `<ellipse cx="0" cy="0" rx="88" ry="16" fill="#0c2a2a" opacity="0.45"/>` +
      // body
      `<path d="M-64 0 C-80 -58 -64 -140 -30 -172 C-22 -192 22 -192 30 -172 C64 -140 80 -58 64 0 Z" fill="${mintG}"/>` +
      // fur tufts
      `<path d="M-66 -28 l-16 10 l18 8 Z M-74 -98 l-18 6 l16 12 Z M66 -24 l16 8 l-16 12 Z M74 -96 l18 4 l-14 14 Z M-40 -176 l-12 -14 l16 -4 Z M42 -176 l12 -14 l-16 -4 Z" fill="#6cc4a4"/>` +
      // belly
      `<ellipse cx="0" cy="-64" rx="40" ry="56" fill="#d9f6e2" opacity="0.75"/>` +
      `<path d="M-30 -56 h60 M-24 -40 h48 M-30 -24 h60" stroke="#8fd8b0" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
      // horns
      `<path d="M-40 -176 C-50 -202 -40 -218 -26 -228 C-28 -208 -24 -192 -16 -180 Z" fill="#c9a8ff"/>` +
      `<path d="M40 -176 C50 -202 40 -218 26 -228 C28 -208 24 -192 16 -180 Z" fill="#c9a8ff"/>` +
      `<path d="M-36 -186 C-42 -202 -36 -212 -28 -218 C-30 -206 -28 -196 -24 -186 Z" fill="#eee0ff"/>` +
      // party hat
      `<path d="M-22 -196 L4 -258 L30 -196 Z" fill="#ffd166"/>` +
      `<path d="M-14 -216 L20 -216 L15 -206 L-9 -206 Z" fill="#f2705b"/><path d="M-8 -234 L14 -234 L11 -226 L-5 -226 Z" fill="#2ec4b6"/>` +
      `<circle cx="4" cy="-260" r="9" fill="#f2705b"/>` +
      // eyes
      `<circle cx="-20" cy="-140" r="17" fill="#fffaf0"/><circle cx="-13" cy="-138" r="8.4" fill="#1c2438"/><circle cx="-10.4" cy="-141" r="2.8" fill="#fff"/>` +
      `<circle cx="20" cy="-142" r="15" fill="#fffaf0"/><circle cx="26" cy="-140" r="7.4" fill="#1c2438"/><circle cx="28.4" cy="-143" r="2.4" fill="#fff"/>` +
      // cheeks
      `<circle cx="-44" cy="-112" r="11" fill="#ff9f9a" opacity="0.55"/><circle cx="48" cy="-114" r="11" fill="#ff9f9a" opacity="0.55"/>` +
      // grin with one tooth
      `<path d="M-24 -110 Q4 -84 38 -106 Q24 -76 0 -80 Q-18 -84 -24 -110 Z" fill="#2a2a44"/>` +
      `<path d="M2 -94 L16 -96 L14 -82 L4 -83 Z" fill="#fffaf0"/>` +
      // left arm with teacup
      `<path d="M-58 -108 C-82 -118 -98 -140 -104 -164" fill="none" stroke="#7ccfae" stroke-width="30" stroke-linecap="round"/>` +
      `<path d="M-58 -114 C-78 -124 -92 -142 -98 -162" fill="none" stroke="#c4f0d0" stroke-width="10" stroke-linecap="round" opacity="0.6"/>` +
      teacup(-106, -180, 1.15, -16) +
      strokePath("M-114 -204 C-124 -216 -110 -224 -118 -238", "#fff3dc", 4, 'opacity="0.6"') +
      `<ellipse cx="-110" cy="-164" rx="17" ry="14" fill="#6cc4a4"/>` +
      // right arm waving
      `<path d="M58 -104 C82 -100 102 -88 114 -68" fill="none" stroke="#7ccfae" stroke-width="28" stroke-linecap="round"/>` +
      `<circle cx="118" cy="-62" r="17" fill="#6cc4a4"/><circle cx="112" cy="-68" r="5" fill="#d9f6e2"/><circle cx="124" cy="-66" r="5" fill="#d9f6e2"/>` +
      `</g>`,
  );

  // 2) Lilac fluffy one-eyed monster (center)
  s.add(
    `<g transform="translate(314 690)">` +
      `<ellipse cx="0" cy="0" rx="86" ry="16" fill="#0c2a2a" opacity="0.45"/>` +
      // fluffy body
      `<g fill="${s.linAt([[0, "#e0c8ff"], [0.5, "#b896ee"], [1, "#8664cc"]], -70, 0, 70, 0)}">` +
      `<circle cx="0" cy="-72" r="64"/><circle cx="-44" cy="-48" r="42"/><circle cx="44" cy="-48" r="42"/><circle cx="-32" cy="-112" r="40"/><circle cx="32" cy="-112" r="40"/><circle cx="0" cy="-138" r="36"/>` +
      `</g>` +
      `<ellipse cx="0" cy="-56" rx="40" ry="48" fill="#f3e8ff" opacity="0.7"/>` +
      // fluff puffs
      `<circle cx="-58" cy="-34" r="16" fill="#b896ee"/><circle cx="58" cy="-34" r="16" fill="#a884e4"/><circle cx="-66" cy="-78" r="14" fill="#c9a8f5"/><circle cx="66" cy="-78" r="14" fill="#a884e4"/><circle cx="-48" cy="-130" r="13" fill="#c9a8f5"/><circle cx="48" cy="-130" r="13" fill="#a884e4"/>` +
      // tiny hat
      `<ellipse cx="4" cy="-168" rx="36" ry="9" fill="#1f8a9a"/><path d="M-14 -170 C-14 -198 22 -198 22 -170 Z" fill="#1f8a9a"/><path d="M-12 -176 C-4 -180 12 -180 20 -176 L20 -170 C12 -174 -4 -174 -12 -170 Z" fill="#ffd166"/>` +
      // antennae curls
      `<path d="M-28 -162 C-44 -178 -46 -194 -36 -204" fill="none" stroke="#8664cc" stroke-width="6" stroke-linecap="round"/><circle cx="-35" cy="-208" r="8" fill="#ffd166"/>` +
      `<path d="M30 -162 C46 -178 48 -194 38 -204" fill="none" stroke="#8664cc" stroke-width="6" stroke-linecap="round"/><circle cx="37" cy="-208" r="8" fill="#ff8f7a"/>` +
      // big single eye
      `<circle cx="0" cy="-112" r="32" fill="#fffaf0"/><circle cx="4" cy="-110" r="16" fill="#2a2244"/><circle cx="10" cy="-116" r="5.5" fill="#fff"/><circle cx="-2" cy="-102" r="2.8" fill="#fff" opacity="0.85"/>` +
      `<path d="M-24 -136 C-12 -146 12 -146 24 -136" fill="none" stroke="#8664cc" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      // cheeks & smile with fangs
      `<circle cx="-40" cy="-78" r="11" fill="#ff9fc0" opacity="0.6"/><circle cx="40" cy="-78" r="11" fill="#ff9fc0" opacity="0.6"/>` +
      `<path d="M-16 -76 Q0 -62 16 -76" fill="none" stroke="#2a2244" stroke-width="4.4" stroke-linecap="round"/>` +
      `<path d="M-11 -72 L-7 -61 L-2 -69 Z M11 -72 L7 -61 L2 -69 Z" fill="#fffaf0"/>` +
      // arms: holding cookie & waving
      `<path d="M-52 -60 C-64 -54 -70 -46 -72 -38" fill="none" stroke="#c9a8f5" stroke-width="24" stroke-linecap="round"/>` +
      `<circle cx="-72" cy="-34" r="14" fill="#b896ee"/><circle cx="-74" cy="-36" r="11" fill="#e8b06a"/><circle cx="-78" cy="-40" r="2.6" fill="#7a4a2a"/><circle cx="-69" cy="-33" r="2.6" fill="#7a4a2a"/><circle cx="-72" cy="-42" r="2.2" fill="#7a4a2a"/>` +
      `<path d="M52 -64 C68 -70 78 -82 82 -96" fill="none" stroke="#c9a8f5" stroke-width="24" stroke-linecap="round"/>` +
      `<circle cx="84" cy="-100" r="14" fill="#b896ee"/>` +
      `</g>`,
  );

  // 3) Orange round monster (right)
  s.add(
    `<g transform="translate(492 694)">` +
      `<ellipse cx="0" cy="0" rx="68" ry="13" fill="#0c2a2a" opacity="0.45"/>` +
      // ears
      `<path d="M-42 -126 C-70 -146 -84 -170 -78 -192 C-56 -184 -36 -162 -26 -140 Z" fill="#f29a2e"/><path d="M-48 -136 C-66 -150 -74 -164 -72 -178 C-58 -170 -46 -156 -38 -144 Z" fill="#ffd6a8"/>` +
      `<path d="M42 -126 C70 -146 84 -170 78 -192 C56 -184 36 -162 26 -140 Z" fill="#f29a2e"/><path d="M48 -136 C66 -150 74 -164 72 -178 C58 -170 46 -156 38 -144 Z" fill="#ffd6a8"/>` +
      // body
      `<ellipse cx="0" cy="-76" rx="62" ry="74" fill="${s.linAt([[0, "#ffc45a"], [0.5, "#ff9f2e"], [1, "#e07a24"]], -50, 0, 50, 0)}"/>` +
      `<ellipse cx="0" cy="-56" rx="40" ry="46" fill="#fff3cf" opacity="0.82"/>` +
      // tufts
      `<path d="M-8 -152 C-10 -166 0 -172 4 -160 C8 -172 18 -166 14 -152 Z" fill="#f29a2e"/>` +
      // tiny party hat
      `<path d="M-20 -186 L2 -232 L26 -186 Z" fill="#2ec4b6"/><path d="M-12 -202 L18 -202 L14 -194 L-8 -194 Z" fill="#fff3dc"/><circle cx="2" cy="-234" r="7" fill="#ffd166"/>` +
      // eyes (googly)
      `<circle cx="-22" cy="-106" r="16" fill="#fffaf0"/><circle cx="-27" cy="-104" r="8.4" fill="#2a1c2a"/><circle cx="-29.6" cy="-107" r="2.6" fill="#fff"/>` +
      `<circle cx="20" cy="-110" r="13" fill="#fffaf0"/><circle cx="16" cy="-108" r="6.6" fill="#2a1c2a"/><circle cx="14" cy="-110.4" r="2.2" fill="#fff"/>` +
      // freckles
      `<circle cx="-36" cy="-84" r="3" fill="#d96a2a" opacity="0.6"/><circle cx="-26" cy="-78" r="2.6" fill="#d96a2a" opacity="0.6"/><circle cx="36" cy="-84" r="3" fill="#d96a2a" opacity="0.6"/><circle cx="27" cy="-78" r="2.6" fill="#d96a2a" opacity="0.6"/>` +
      // wide toothy grin
      `<path d="M-32 -74 Q0 -46 32 -74 Q22 -52 0 -52 Q-22 -52 -32 -74 Z" fill="#3a1c2a"/>` +
      `<rect x="-12" y="-66" width="10" height="12" rx="3" fill="#fffaf0"/><rect x="2" y="-66" width="10" height="12" rx="3" fill="#fffaf0"/>` +
      // arms
      `<path d="M-50 -78 C-72 -84 -88 -94 -98 -106" fill="none" stroke="#f79a2e" stroke-width="26" stroke-linecap="round"/>` +
      `<circle cx="-100" cy="-108" r="15" fill="#f29a2e"/>` +
      `<path d="M50 -72 C66 -80 76 -92 80 -108" fill="none" stroke="#f79a2e" stroke-width="24" stroke-linecap="round"/>` +
      `<circle cx="81" cy="-112" r="13" fill="#f29a2e"/>` +
      `</g>`,
  );

  // TABLE (in front of monsters)
  s.add(`<path d="M92 684 C92 736 150 772 220 784 C270 792 330 792 380 784 C450 772 508 736 508 684 L508 672 L92 672 Z" fill="${s.lin([[0, "#2fa3a0"], [1, "#1a6b76"]])}"/>`);
  // cloth dots
  {
    const rand = rng(2601);
    let dots = "";
    for (let i = 0; i < 22; i++) {
      const x = 110 + rand() * 380;
      const y = 716 + rand() * 62;
      if (Math.abs(x - 300) < 10 + (1 - Math.abs(y - 760) / 50) * 0 && false) continue;
      dots += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(5 + rand() * 3)}" fill="#fff3dc" opacity="0.65"/>`;
    }
    s.add(`<g clip-path="${s.clipRaw('<path d=\"M92 684 C92 736 150 772 220 784 C270 792 330 792 380 784 C450 772 508 736 508 684 L508 672 L92 672 Z\"/>')}">${dots}</g>`);
  }
  s.add(ellipse(300, 686, 210, 52, "#155862", 'opacity="0.55"'));
  s.add(ellipse(300, 676, 208, 52, s.linAt([[0, "#43bcb2"], [1, "#248a92"]], 0, 624, 0, 728)));
  s.add(ellipse(300, 676, 208, 52, "none", 'stroke="#8fe0d0" stroke-width="3.4" opacity="0.6"'));
  s.add(ellipse(300, 676, 184, 42, "none", 'stroke="#fff3dc" stroke-width="2.4" opacity="0.28" stroke-dasharray="4 12"'));
  // big dots on table top
  s.add(dot(140, 686, 7, "#fff3dc", 0.7), dot(200, 706, 6, "#fff3dc", 0.65), dot(380, 710, 7, "#fff3dc", 0.65), dot(456, 692, 6, "#fff3dc", 0.65), dot(320, 712, 5, "#fff3dc", 0.6));

  // FOODS on the table
  // steam
  s.add(`<g fill="none" stroke="#fff6e8" stroke-width="7" stroke-linecap="round" opacity="0.45" filter="${s.blur(2)}"><path d="M236 610 C222 590 244 574 232 552 C222 534 240 520 232 504"/><path d="M322 588 C312 570 332 556 322 536 C314 520 330 508 324 492"/></g>`);
  // teapot
  s.add(
    `<g transform="translate(308 640)">` +
      `<ellipse cx="0" cy="44" rx="60" ry="10" fill="#0c3a44" opacity="0.5"/>` +
      // spout
      `<path d="M-36 -8 C-62 -14 -78 -34 -82 -56 C-70 -54 -60 -44 -52 -34 C-44 -24 -34 -18 -22 -16 Z" fill="#ef6f6c"/>` +
      `<path d="M-78 -52 C-72 -50 -66 -44 -60 -36" fill="none" stroke="#ffd0c4" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      // handle
      `<path d="M38 -16 C76 -24 84 24 40 30" fill="none" stroke="#ef6f6c" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M38 -16 C76 -24 84 24 40 30" fill="none" stroke="#ffb09a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      // body
      `<ellipse cx="0" cy="4" rx="50" ry="44" fill="${s.radAt([[0, "#ffb09a"], [0.55, "#ef6f6c"], [1, "#b83a52"]], -14, -14, 72)}"/>` +
      // cream dots & band
      `<circle cx="-20" cy="-8" r="7" fill="#fff3dc" opacity="0.9"/><circle cx="8" cy="-20" r="5" fill="#fff3dc" opacity="0.9"/><circle cx="24" cy="4" r="7" fill="#fff3dc" opacity="0.9"/><circle cx="-8" cy="20" r="5.4" fill="#fff3dc" opacity="0.9"/><circle cx="-28" cy="16" r="4.4" fill="#fff3dc" opacity="0.85"/>` +
      `<path d="M-48 8 C-30 26 30 26 48 8" fill="none" stroke="#ffd166" stroke-width="5" opacity="0.9"/>` +
      // lid & knob
      `<ellipse cx="0" cy="-38" rx="28" ry="9" fill="#d94a5a"/><path d="M-22 -40 C-18 -56 18 -56 22 -40 Z" fill="#ef6f6c"/>` +
      `<circle cx="0" cy="-60" r="9" fill="#ffd166"/><circle cx="-3" cy="-63" r="3" fill="#fff6dc"/>` +
      `</g>`,
  );
  // teacups
  s.add(teacup(166, 668, 1.15, -6), teacup(438, 674, 1.1, 8), teacup(248, 690, 0.86, -2, "#fff6ea", "#2a9a9a"), teacup(360, 692, 0.8, 4, "#fff6ea", "#ffd166"));
  // cookie plate
  s.add(
    `<g transform="translate(218 688)"><ellipse cx="0" cy="6" rx="42" ry="11" fill="#0c3a44" opacity="0.45"/><ellipse cx="0" cy="2" rx="42" ry="12" fill="#fff3dc"/><ellipse cx="0" cy="0" rx="34" ry="8" fill="#f0dcc0"/>` +
      `<circle cx="-14" cy="-4" r="11" fill="#d99a55"/><circle cx="10" cy="-8" r="12" fill="#e8ae68"/><circle cx="26" cy="0" r="9" fill="#d99a55"/>` +
      `<circle cx="-17" cy="-6" r="2.4" fill="#5a3222"/><circle cx="-9" cy="-1" r="2.2" fill="#5a3222"/><circle cx="8" cy="-10" r="2.6" fill="#5a3222"/><circle cx="14" cy="-5" r="2.2" fill="#5a3222"/><circle cx="26" cy="-1" r="2" fill="#5a3222"/>` +
      `</g>`,
  );
  // cake with berries
  s.add(
    `<g transform="translate(394 668)">` +
      `<ellipse cx="0" cy="18" rx="36" ry="9" fill="#0c3a44" opacity="0.45"/>` +
      `<rect x="-3" y="-10" width="6" height="26" fill="#e8c07a"/><ellipse cx="0" cy="-10" rx="34" ry="9" fill="#fff3dc"/>` +
      `<rect x="-26" y="-44" width="52" height="32" rx="7" fill="#ffe6d0"/>` +
      `<path d="M-26 -44 C-24 -54 -10 -50 -4 -56 C2 -60 12 -52 18 -55 C24 -58 28 -52 26 -44 Z" fill="#ff9fb8"/>` +
      `<circle cx="-14" cy="-54" r="5" fill="#e5485a"/><circle cx="2" cy="-58" r="5" fill="#e5485a"/><circle cx="16" cy="-54" r="5" fill="#e5485a"/>` +
      `<path d="M-20 -36 L-20 -18 M-6 -35 L-6 -18 M8 -35 L8 -18 M20 -36 L20 -18" stroke="#f2705b" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>` +
      `</g>`,
  );
  // foreground grass & flowers
  s.add(
    grassTuft(30, 800, 36, "#1c5048"), grassTuft(574, 802, 38, "#1c5048"), grassTuft(88, 802, 28, "#1c5048"), grassTuft(520, 802, 28, "#1c5048"),
    wildflower(44, 802, 44, 12, "#ff9fb8", "#ffe08a", "#2a6a4c", 7, -4),
    wildflower(578, 804, 40, 11, "#ffd166", "#e8933a", "#2a6a4c", 7, 4),
  );
  // butterflies & confetti
  s.add(
    `<g transform="translate(212 250) rotate(-14)"><path d="M0 0 C-16 -20 -28 -8 -3 6 Z" fill="#ffe08a"/><path d="M0 0 C16 -20 28 -8 3 6 Z" fill="#ffd166"/><path d="M0 2 C-12 16 -22 8 -3 4 Z" fill="#fff3cf"/><path d="M0 2 C12 16 22 8 3 4 Z" fill="#f2b84a"/></g>`,
    `<g transform="translate(420 188) rotate(18)"><path d="M0 0 C-14 -18 -24 -6 -3 5 Z" fill="#ffd6e8"/><path d="M0 0 C14 -18 24 -6 3 5 Z" fill="#ff9fc8"/><path d="M0 2 C-10 14 -20 8 -3 3 Z" fill="#fff0f6"/><path d="M0 2 C10 14 20 8 3 3 Z" fill="#f28ab8"/></g>`,
  );
  s.add(scatter(2602, 26, [60, 90, 560, 560], ["#ffe08a", "#fff3dc", "#ff9fc8", "#8fe6dc", "#c9a8ff"], 2, 5, 0.5, 0.9));
  s.add(sparkle(240, 330, 8, "#fff6dc", 0.95), sparkle(448, 250, 7, "#ffe9a8", 0.9), sparkle(160, 440, 6, "#fff", 0.85), sparkle(520, 420, 6, "#ffe9a8", 0.85));
  s.vignette(0.32, "#0a2428");
}

/* ================================================================== */
/* 27 — Snow Globe Summer                                              */
/* ================================================================== */

function snowflake(x: number, y: number, s: number, color = "#ffffff", opacity = 1, rot = 0): string {
  const arm = "M0 0 L0 -16 M0 -10 L-5 -15 M0 -10 L5 -15";
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})" opacity="${f(opacity)}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round">` +
    [0, 60, 120].map((a) => `<path d="${arm}" transform="rotate(${a})"/>`).join("") +
    `<circle r="2.6" fill="${color}" stroke="none"/>` +
    `</g>`
  );
}

export function card27(s: Scene): void {
  const bg = s.lin([
    [0, "#101a44"],
    [0.35, "#20356e"],
    [0.7, "#42629c"],
    [1, "#7a98cc"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(starfield(2727, 34, [0, 0, 600, 330], ["#dceaff", "#ffffff", "#ffe9a8"], { rMax: 1.7, sparkle: 0.22, sparkleR: 5, oMax: 0.8 }));
  // frosty haze & warm halo behind globe
  s.add(ellipse(150, 650, 220, 120, "#9fb8f0", 'opacity="0.16" filter="' + s.blur(26) + '"'));
  s.add(s.halo(300, 384, 300, "#ffcf7b", 0.5, 0.42));
  s.add(s.halo(300, 384, 200, "#ffe6b0", 0.35, 0.5));

  // back snow swirl
  s.add(`<g fill="none" stroke="#ffffff" stroke-linecap="round" filter="${s.blur(2.5)}" opacity="0.5">` +
    `<path d="M56 630 C4 480 80 300 214 198" stroke-width="6" stroke-dasharray="26 22"/>` +
    `<path d="M544 610 C596 500 570 370 528 290" stroke-width="5" stroke-dasharray="18 26"/>` +
    `<path d="M170 704 C80 650 30 566 24 466" stroke-width="7" stroke-dasharray="30 24"/>` +
    `<path d="M430 704 C520 672 580 610 598 524" stroke-width="6" stroke-dasharray="22 22"/>` +
    `</g>`);
  s.add(scatter(2728, 46, [0, 60, 600, 760], ["#ffffff", "#dceaff", "#c4d8ff"], 1, 3, 0.25, 0.75));

  // SNOW GLOBE inner summer scene
  const gcx = 300, gcy = 384, R = 200, Ri = 186;
  const innerClip = s.clipRaw(`<circle cx="${gcx}" cy="${gcy}" r="${Ri}"/>`);
  s.add(`<g clip-path="${innerClip}">`);
  s.add(`<circle cx="300" cy="384" r="${Ri}" fill="${s.lin([[0, "#3a9fe0"], [0.45, "#7fd0ee"], [0.75, "#ffe9bc"], [1, "#ffd69a"]])}"/>`);
  // sun
  s.add(s.halo(392, 282, 100, "#fff3c0", 0.8, 0.35));
  s.add(`<circle cx="392" cy="282" r="34" fill="#fff6cf" filter="${s.glow(6, 2)}"/>`);
  // clouds
  s.add(cloud(250, 306, 96, "#fffaf0", 0.92), cloud(430, 336, 84, "#fff6e8", 0.85), cloud(176, 336, 76, "#fffaf0", 0.8));
  // hills
  s.add(ridge([[116, 474], [200, 438], [300, 456], [400, 430], [490, 462]], "#8fd08a", 600));
  s.add(ridge([[116, 520], [210, 484], [320, 502], [420, 476], [496, 506]], s.lin([[0, "#6fbb7a"], [1, "#4a9a6a"]]), 600));
  // pond
  s.add(ellipse(184, 536, 36, 12, "#5fc4ea"), ellipse(180, 534, 22, 6, "#bff0ff", 'opacity="0.7"'));
  // cottage
  s.add(
    `<g>` +
      `<ellipse cx="262" cy="478" rx="62" ry="10" fill="#2f7a5a" opacity="0.35"/>` +
      `<rect x="286" y="410" width="24" height="46" fill="#ecd2b0"/>` +
      `<rect x="222" y="392" width="68" height="62" fill="#fff3dc"/>` +
      `<path d="M212 396 L256 350 L300 396 Z" fill="${s.lin([[0, "#ff8f7a"], [1, "#d94a4a"]])}"/>` +
      `<path d="M222 392 L256 356 L290 392" fill="none" stroke="#ffb09a" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
      `<rect x="274" y="362" width="13" height="26" fill="#b85a4a"/><rect x="271" y="358" width="19" height="7" rx="3" fill="#9a463a"/>` +
      `<path d="M280 354 C274 344 288 338 282 326 C278 320 286 314 284 308" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M234 454 L234 424 Q242 410 250 424 L250 454 Z" fill="#2a8a9a"/><circle cx="246" cy="438" r="2.6" fill="#ffd166"/>` +
      `<rect x="262" y="410" width="20" height="19" rx="3" fill="#ffe08a" filter="${s.glow(3, 1)}"/><path d="M272 410 L272 429 M262 419.5 L282 419.5" stroke="#8a5540" stroke-width="3"/>` +
      `<circle cx="256" cy="384" r="7" fill="#ffe08a"/><circle cx="256" cy="384" r="7" fill="none" stroke="#8a5540" stroke-width="3"/>` +
      `<path d="M256 377 L256 391 M249 384 L263 384" stroke="#8a5540" stroke-width="2.4"/>` +
      // flower box & tiny fence
      `<rect x="258" y="431" width="30" height="7" rx="3" fill="#a85a3a"/><circle cx="264" cy="429" r="4" fill="#ff7b9a"/><circle cx="273" cy="427" r="4.4" fill="#ffd166"/><circle cx="281" cy="429" r="4" fill="#fff3dc"/>` +
      `<path d="M206 468 L206 456 M214 466 L214 454 M222 464 L222 452 M298 462 L298 450 M306 464 L306 452" stroke="#fff3dc" stroke-width="3" stroke-linecap="round"/><path d="M204 460 L224 456 M296 454 L308 456" stroke="#fff3dc" stroke-width="2.6" stroke-linecap="round"/>` +
      `</g>`,
  );
  // winding path from door
  s.add(strokePath("M240 456 C226 478 268 490 250 512 C236 528 260 542 252 560", "#f6e2b8", 8, 'opacity="0.9"'));
  // tree left
  s.add(roundTree(188, 498, 38, 32, "#8a5a3a", "#4f9a5f", "#8fd07a", "#ff8f7a"));
  // sunflowers right
  for (const [fx, fy, fh, fr] of [[344, 506, 74, 15], [366, 514, 90, 17], [390, 508, 66, 13]] as const) {
    s.add(
      `<path d="M${fx} ${fy} Q${fx - 4} ${fy - fh * 0.5} ${fx + 2} ${fy - fh}" fill="none" stroke="#2f8a4a" stroke-width="5" stroke-linecap="round"/>` +
      leaf(fx - 1, fy - fh * 0.4, 22, -150, "#3f9a5a", "#8fd07a") + leaf(fx + 1, fy - fh * 0.55, 20, -30, "#3f9a5a", "#8fd07a") +
      flowerHead(fx + 2, fy - fh, fr, "#ffd166", "#8a4a2a", 11, 10),
    );
  }
  // butterflies & sparkles
  s.add(
    `<g transform="translate(318 398) rotate(-12)"><path d="M0 0 C-9 -12 -16 -4 -2 4 Z" fill="#fff3cf"/><path d="M0 0 C9 -12 16 -4 2 4 Z" fill="#ffd166"/></g>`,
    `<g transform="translate(214 350) rotate(14)"><path d="M0 0 C-8 -10 -14 -4 -2 3 Z" fill="#ffc4d8"/><path d="M0 0 C8 -10 14 -4 2 3 Z" fill="#ff9fb8"/></g>`,
  );
  s.add(scatter(2729, 18, [130, 220, 470, 560], ["#fff6dc", "#ffe08a", "#ffffff"], 1.2, 3, 0.4, 0.9));
  // inner glass vignette shading
  s.add(`<circle cx="${gcx}" cy="${gcy}" r="${Ri}" fill="${s.rad([[0, "#0a1a4e", 0], [0.7, "#0a1a4e", 0], [1, "#0a1a4e", 0.42]], 0.5, 0.5, 0.5)}"/>`);
  s.add(`</g>`);
  // globe glass
  s.add(`<circle cx="${gcx}" cy="${gcy}" r="${R}" fill="${s.radAt([[0, "#ffffff", 0.2], [0.4, "#dff6ff", 0.06], [0.82, "#9fc8f0", 0.05], [1, "#e6f8ff", 0.4]], 236, 306, 240)}"/>`);
  s.add(`<circle cx="${gcx}" cy="${gcy}" r="${R}" fill="none" stroke="#e6f8ff" stroke-width="6" opacity="0.8"/>`);
  s.add(
    strokePath("M150 322 C176 256 236 218 304 214", "#ffffff", 16, 'opacity="0.55"'),
    strokePath("M148 360 C148 342 152 324 156 308", "#ffffff", 8, 'opacity="0.5"'),
    strokePath("M414 512 C432 494 446 472 456 446", "#ffffff", 8, 'opacity="0.3"'),
    sparkle(172, 292, 9, "#fff6e8", 0.9),
  );

  // BASE (wooden pedestal)
  s.add(`<ellipse cx="300" cy="742" rx="190" ry="26" fill="#081430" opacity="0.55"/>`);
  s.add(`<ellipse cx="300" cy="596" rx="152" ry="26" fill="${s.linAt([[0, "#ffe9a8"], [0.5, "#e0a64a"], [1, "#a86a2a"]], 148, 0, 452, 0)}"/>`);
  s.add(`<path d="M172 602 C176 634 148 656 128 684 C118 704 136 726 176 732 L424 732 C464 726 482 704 472 684 C452 656 424 634 428 602 C380 630 220 630 172 602 Z" fill="${s.linAt([[0, "#9a5540"], [0.45, "#74382e"], [1, "#3c1c22"]], 120, 0, 480, 0)}"/>`);
  s.add(`<path d="M172 602 C220 630 380 630 428 602" fill="none" stroke="#ffcf8a" stroke-width="4" opacity="0.55"/>`);
  s.add(`<path d="M150 676 C220 704 380 704 450 676" fill="none" stroke="#c9855a" stroke-width="4" opacity="0.5"/>`);
  // gold plaque
  s.add(`<rect x="238" y="654" width="124" height="44" rx="12" fill="${s.linAt([[0, "#ffe9a8"], [0.5, "#f0bd5a"], [1, "#b8762a"]], 238, 0, 362, 0)}"/>`, `<rect x="244" y="660" width="112" height="32" rx="8" fill="none" stroke="#8a5a2a" stroke-width="2.4" opacity="0.6"/>`, star5(300, 676, 13, "#8a5a2a", 0.85, -90), `<circle cx="266" cy="676" r="3.4" fill="#8a5a2a" opacity="0.7"/><circle cx="334" cy="676" r="3.4" fill="#8a5a2a" opacity="0.7"/>`);
  s.add(`<rect x="140" y="712" width="320" height="22" rx="11" fill="#3a1a20"/>`, `<rect x="150" y="716" width="300" height="6" rx="3" fill="#8a4a3a" opacity="0.6"/>`);

  // front snow swirl & flakes
  s.add(`<g fill="none" stroke="#ffffff" stroke-linecap="round" filter="${s.glow(4, 1)}" opacity="0.7">` +
    `<path d="M80 716 C170 770 400 780 520 700" stroke-width="7" stroke-dasharray="30 26"/>` +
    `<path d="M52 560 C20 640 60 720 140 756" stroke-width="5" stroke-dasharray="16 24"/>` +
    `</g>`);
  s.add(snowflake(62, 96, 1.5, "#ffffff", 0.9, 12), snowflake(540, 150, 1.2, "#e6f2ff", 0.85, -8), snowflake(72, 356, 1.0, "#ffffff", 0.75, 20), snowflake(544, 476, 1.3, "#ffffff", 0.85, 10), snowflake(118, 650, 1.1, "#e6f2ff", 0.8, -14), snowflake(486, 692, 1.0, "#ffffff", 0.8, 24));
  // foreground snow drift & frosty pines
  s.add(ridge([[0, 778], [120, 756], [260, 772], [400, 756], [520, 770], [600, 758]], s.lin([[0, "#f2f8ff"], [1, "#b0c8ec"]]), 820));
  s.add(pine(38, 800, 196, "#142654", 1, "#cfe2ff"), pine(92, 812, 128, "#182c5c", 1, "#cfe2ff"), pine(568, 808, 190, "#142654", 1, "#cfe2ff"));
  s.add(scatter(2730, 60, [0, 20, 600, 790], ["#ffffff", "#e6f2ff", "#d0e2ff"], 1.2, 3.6, 0.35, 0.9));
  s.add(sparkle(214, 596, 8, "#fff6dc", 0.95), sparkle(420, 640, 7, "#ffe9a8", 0.9), sparkle(96, 470, 7, "#ffffff", 0.85), sparkle(520, 300, 6, "#ffffff", 0.85), sparkle(486, 744, 7, "#fff6dc", 0.85));
  s.vignette(0.36, "#081030");
}

/* ================================================================== */
/* 28 — Constellation Net                                              */
/* ================================================================== */

export function card28(s: Scene): void {
  const sky = s.lin([
    [0, "#0b0a30"],
    [0.3, "#1a1652"],
    [0.6, "#332670"],
    [0.82, "#553c88"],
    [1, "#3a2a66"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(2828, 100, [0, 0, 600, 620], ["#fff7d6", "#ffe9a8", "#d8c8ff", "#bcd4ff"], { rMax: 2.1, sparkle: 0.2, sparkleR: 7 }));
  // milky way band
  s.add(ellipse(360, 200, 290, 46, "#a88cff", 'opacity="0.22" filter="' + s.blur(22) + '" transform="rotate(-28 360 200)"'));
  s.add(ellipse(410, 150, 200, 26, "#ffd6f0", 'opacity="0.18" filter="' + s.blur(16) + '" transform="rotate(-28 410 150)"'));
  s.add(starfield(2829, 48, [140, 24, 570, 340], ["#ffffff", "#fff3cf", "#d8c8ff"], { rMax: 1.5, sparkle: 0.32, sparkleR: 4.5 }));
  // crescent moon
  s.add(s.halo(102, 104, 104, "#ffe6a0", 0.38, 0.4));
  s.add(crescent(102, 104, 38, s.lin([[0, "#fff6da"], [1, "#f4c66c"]]), -26));
  // shooting star
  const ss = s.linAt([[0, "#fff3cf", 0], [1, "#fff3cf", 0.9]], 226, 78, 164, 116);
  s.add(`<path d="M226 78 L164 116" stroke="${ss}" stroke-width="2.4" stroke-linecap="round"/>`, sparkle(161, 118, 6, "#fff6dc", 0.9));
  // low clouds & hills
  s.add(cloud(482, 560, 200, "#4a3a8a", 0.4), cloud(108, 580, 190, "#443480", 0.35));
  s.add(ridge([[0, 600], [110, 562], [230, 592], [360, 558], [480, 588], [600, 564]], "#2a2060", 820));
  s.add(ridge([[0, 628], [130, 606], [280, 624], [420, 602], [600, 622]], "#1a1650", 820));
  // field base
  s.add(`<path d="M0 800 L0 676 C120 652 260 668 400 652 C480 644 550 650 600 644 L600 800 Z" fill="${s.lin([[0, "#1c2a58"], [0.4, "#131d44"], [1, "#080e28"]])}"/>`);
  s.add(strokePath("M0 678 C120 654 260 670 400 654 C480 646 550 652 600 646", "#3a4a88", 3, 'opacity="0.5"'));

  // wildflower field (mid)
  {
    const rand = rng(2831);
    const cols: Array<[string, string]> = [["#c9a8ff", "#ffe08a"], ["#ff9fc8", "#ffe08a"], ["#fff3dc", "#ffd166"], ["#ffd166", "#e8933a"], ["#8fe6f0", "#fff3cf"], ["#b89cff", "#ffd166"]];
    for (let i = 0; i < 18; i++) {
      const x = 16 + rand() * 568;
      const y = 668 + rand() * 112;
      const h = 28 + rand() * 54;
      const r = 7 + rand() * 6;
      const [pc, cc] = cols[Math.floor(rand() * cols.length)];
      const lean = (rand() - 0.5) * 18;
      s.add(wildflower(x, y, h, r, pc, cc, "#25525e", 6 + Math.floor(rand() * 2), lean, rand() * 30));
    }
  }
  // fireflies
  s.add(s.halo(80, 690, 22, "#ffe08a", 0.45, 0.4), s.halo(548, 664, 20, "#8fe6f0", 0.45, 0.4), s.halo(430, 742, 18, "#ffd1f0", 0.45, 0.4));

  // STAR BUTTERFLY & NET ---------------------------------------------
  const bx = 446, by = 300;
  // net bag (behind butterfly)
  const netBag = `<path d="M386 388 C388 452 436 502 488 504 C514 448 506 380 475 326 Z" fill="#cfe0ff" opacity="0.2" stroke="#d6e6ff" stroke-width="2.4"/>` +
    `<g fill="none" stroke="#d6e6ff" stroke-width="1.8" opacity="0.5"><path d="M398 402 C420 442 452 472 488 482 M420 386 C444 420 470 446 490 456 M446 366 C462 394 480 412 496 428 M396 422 C430 426 470 410 498 372 M404 460 C440 454 480 430 502 392"/></g>`;
  s.add(netBag);
  // pole
  s.add(
    strokePath("M238 704 L430 362", "#b8763a", 10),
    strokePath("M238 700 L430 358", "#f0c07a", 6),
    strokePath("M241 695 L431 356", "#ffe6b8", 2.4, 'opacity="0.55"'),
    strokePath("M242 706 L268 660", "#2a6a7a", 13),
    strokePath("M248 706 L272 664", "#8fe0e0", 3, 'opacity="0.5"'),
  );

  // constellation butterfly
  const wingG1 = s.radAt([[0, "#fff6ff", 0.8], [0.5, "#ffb3e8", 0.5], [1, "#7a5cff", 0.25]], bx - 34, by - 24, 96);
  const wingG2 = s.radAt([[0, "#fffbe0", 0.85], [0.5, "#8fe6ff", 0.5], [1, "#4a6cff", 0.25]], bx + 24, by - 24, 96);
  s.add(s.halo(bx, by, 150, "#ffd98a", 0.5, 0.4));
  s.add(s.halo(bx, by, 86, "#9fe6ff", 0.45, 0.4));
  s.add(
    `<g transform="translate(${bx} ${by}) rotate(-12)">` +
      `<g filter="${s.glow(6, 1)}">` +
      `<path d="M0 0 C-24 -58 -84 -92 -116 -66 C-120 -28 -86 4 -46 14 Z" fill="${wingG1}"/>` +
      `<path d="M0 0 C10 -64 64 -104 104 -84 C112 -44 82 -2 38 14 Z" fill="${wingG2}"/>` +
      `<path d="M0 6 C-28 30 -64 48 -92 38 C-84 16 -54 0 -26 -4 Z" fill="${wingG1}" opacity="0.8"/>` +
      `<path d="M0 6 C22 32 56 50 82 44 C78 20 50 2 24 -2 Z" fill="${wingG2}" opacity="0.8"/>` +
      `</g>` +
      `<g fill="none" stroke="#ffe9a8" stroke-width="2.4" stroke-linecap="round" opacity="0.9">` +
      `<path d="M-8 -8 L-46 -52 L-92 -62 L-72 -28 L-30 0 Z"/><path d="M8 -10 L44 -70 L88 -78 L64 -34 L26 -2 Z"/>` +
      `<path d="M-10 10 L-54 22 L-78 36 L-34 14"/><path d="M10 10 L48 24 L70 40 L30 14"/><path d="M-30 0 L26 -2 M-8 -8 L8 -10"/>` +
      `</g>` +
      sparkle(-46, -52, 10, "#fff6dc", 1) + sparkle(-92, -62, 7, "#ffe9a8", 0.95, 20) + star5(-72, -28, 7, "#ffffff", 0.95) + star5(-30, 0, 6, "#ffe9a8", 0.95) +
      sparkle(44, -70, 11, "#fff6dc", 1, 15) + sparkle(88, -78, 8, "#bfe6ff", 0.95, 20) + star5(64, -34, 7, "#ffffff", 0.95) + star5(26, -2, 6, "#ffe9a8", 0.95) +
      sparkle(-54, 22, 6, "#ffd1f0", 0.9) + star5(-78, 36, 5, "#ffffff", 0.9) + sparkle(48, 24, 6, "#9fe6ff", 0.9) + star5(70, 40, 5, "#ffffff", 0.9) +
      `<ellipse cx="0" cy="4" rx="6" ry="22" fill="#fff6dc" filter="${s.glow(4, 2)}"/>` +
      `<circle cx="0" cy="-18" r="7" fill="#ffffff"/>` +
      `<path d="M-3 -24 C-10 -40 -22 -48 -32 -50 M3 -24 C10 -40 22 -48 32 -50" fill="none" stroke="#ffe9a8" stroke-width="2.6" stroke-linecap="round"/>` +
      sparkle(-32, -50, 5, "#fff6dc", 0.95) + sparkle(32, -50, 5, "#fff6dc", 0.95) +
      `</g>`,
  );
  // hoop
  s.add(`<g transform="translate(430 358) rotate(-34)" filter="${s.glow(4, 1)}"><ellipse rx="54" ry="34" fill="none" stroke="#c98a3c" stroke-width="9"/><ellipse rx="54" ry="34" fill="none" stroke="#ffd166" stroke-width="5"/><ellipse rx="54" ry="34" fill="none" stroke="#fff6dc" stroke-width="1.8" opacity="0.8"/></g>`);
  // stardust trail
  s.add(dust(2830, 46, [404, 334], [140, 630], 62, ["#fff6dc", "#ffe9a8", "#bfe6ff", "#ffd1f0"], { rMax: 3.2, sparkle: 0.35 }));

  // CHILD
  s.add(ellipse(250, 744, 56, 10, "#05081e", 'opacity="0.6"'));
  // back leg + boot
  s.add(`<path d="M236 690 C222 704 210 716 204 726" fill="none" stroke="#2a6a7a" stroke-width="18" stroke-linecap="round"/>`, `<path d="M188 736 C188 726 198 720 208 722 L222 726 L222 742 L190 744 Z" fill="#1c2850"/><path d="M190 738 L222 736" stroke="#3a4a88" stroke-width="3"/>`);
  // front leg + boot
  s.add(`<path d="M262 692 C268 708 274 722 276 732" fill="none" stroke="#2f7a88" stroke-width="19" stroke-linecap="round"/>`, `<path d="M262 728 L292 730 C300 732 302 742 294 744 L262 744 Z" fill="#22305e"/><path d="M262 736 L298 738" stroke="#3a4a88" stroke-width="3"/>`);
  // skirt
  s.add(
    `<path d="M232 652 C252 642 276 646 288 660 C298 680 302 700 298 718 C278 730 252 730 226 720 C218 698 222 674 232 652 Z" fill="${s.lin([[0, "#a8e6dc"], [0.5, "#5fbcb2"], [1, "#2f8a8a"]])}"/>`,
    `<path d="M230 706 C252 716 278 716 298 706" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M252 668 C248 686 244 702 240 718" fill="none" stroke="#2f8a8a" stroke-width="2.6" opacity="0.6"/>`,
  );
  // torso / cape
  s.add(
    `<path d="M232 600 C250 588 282 592 292 612 C298 630 296 650 288 662 C270 672 246 670 230 658 C222 638 222 616 232 600 Z" fill="${s.lin([[0, "#b8f0e6"], [1, "#63c0b6"]])}"/>`,
    `<path d="M236 664 C256 672 274 672 288 664" fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M284 608 C296 634 298 668 290 706" fill="none" stroke="#ffe9a8" stroke-width="4.4" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M238 598 C254 606 274 606 288 600" fill="none" stroke="#fff3dc" stroke-width="6" stroke-linecap="round" opacity="0.85"/>`,
    // satchel
    `<rect x="218" y="640" width="26" height="24" rx="7" fill="#c9852a"/><path d="M220 648 L242 648" stroke="#8a5a2a" stroke-width="4"/><circle cx="231" cy="654" r="3" fill="#ffe08a"/>` +
    `<path d="M236 606 C226 616 220 628 220 640" fill="none" stroke="#8a5a2a" stroke-width="4" opacity="0.8"/>`,
  );
  // far arm
  s.add(`<path d="M276 612 Q292 594 306 580" fill="none" stroke="#7fc8c0" stroke-width="13" stroke-linecap="round"/><circle cx="308" cy="578" r="7.6" fill="#ffd3b0"/>`);
  // head
  s.add(
    `<circle cx="238" cy="530" r="12" fill="#2a2048"/><circle cx="234" cy="526" r="4" fill="#ffd166"/>`,
    `<circle cx="258" cy="556" r="24" fill="#ffd9c0"/>`,
    `<path d="M234 554 C232 532 252 522 270 528 C284 534 286 548 280 558 C270 546 250 544 238 556 Z" fill="#2a2048"/>`,
    `<path d="M252 534 C240 534 228 544 218 558 C230 554 242 552 252 548 Z" fill="#2a2048"/>`,
    `<circle cx="268" cy="553" r="2.8" fill="#2a1c3a"/><circle cx="280" cy="549" r="2.8" fill="#2a1c3a"/>`,
    `<path d="M268 565 Q274 572 281 562" fill="none" stroke="#a84a48" stroke-width="2.8" stroke-linecap="round"/>`,
    `<circle cx="263" cy="563" r="4.6" fill="#ff8f8a" opacity="0.55"/>`,
  );
  // front arm reaching up the pole
  s.add(
    `<path d="M282 620 Q310 578 332 540" fill="none" stroke="#8fd8ce" stroke-width="15" stroke-linecap="round"/>`,
    `<path d="M282 618 Q310 576 332 540" fill="none" stroke="#d6f6f0" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
    `<circle cx="335" cy="535" r="9" fill="#ffd3b0"/>`,
    `<circle cx="306" cy="580" r="8.4" fill="#ffd3b0"/>`,
  );

  // foreground wildflowers & grass
  s.add(
    grassTuft(28, 800, 40, "#14304e"), grassTuft(578, 802, 42, "#14304e"), grassTuft(112, 800, 30, "#1a3a56"), grassTuft(492, 802, 30, "#1a3a56"),
    wildflower(58, 802, 90, 18, "#c9a8ff", "#ffe08a", "#25525e", 7, -6, 12),
    wildflower(112, 806, 60, 13, "#ff9fc8", "#ffe08a", "#25525e", 6, 5, -8),
    wildflower(534, 804, 86, 18, "#8fe6f0", "#fff3cf", "#25525e", 7, 6, 10),
    wildflower(488, 804, 54, 12, "#fff3dc", "#ffd166", "#25525e", 6, -4, -6),
  );
  s.add(sparkle(350, 384, 8, "#fff6dc", 0.9), sparkle(534, 250, 7, "#ffe9a8", 0.9), sparkle(174, 250, 6, "#ffffff", 0.85), sparkle(362, 118, 7, "#d8c8ff", 0.85), sparkle(540, 570, 6, "#8fe6f0", 0.85));
  s.vignette(0.36, "#060620");
}

export const scenesD: Array<(s: Scene) => void> = [card22, card23, card24, card25, card26, card27, card28];
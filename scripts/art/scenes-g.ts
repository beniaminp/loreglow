import {
  Scene,
  f,
  rng,
  smoothPath,
  ridge,
  waveBand,
  strokePath,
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
  gear,
  clockDial,
  scatter,
  lightShaft,
  roseSmall,
  cityRow,
  foliageCluster,
  type Pt,
} from "./kit.ts";

/* ================================================================== */
/* 43 — The Paper Theatre                                              */
/* ================================================================== */

export function card43(s: Scene): void {
  const bg = s.lin([
    [0, "#100b28"],
    [0.35, "#22133c"],
    [0.72, "#341a42"],
    [1, "#170d22"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // warm theatre aura
  s.add(s.halo(300, 390, 350, "#ffb45a", 0.34, 0.42));
  s.add(s.halo(300, 370, 220, "#ffe6a8", 0.28, 0.45));

  // arched night window, upper left
  s.add(
    `<path d="M44 232 L44 124 A48 48 0 0 1 140 124 L140 232 Z" fill="#0c1238"/>`,
    `<path d="M44 232 L44 124 A48 48 0 0 1 140 124 L140 232 Z" fill="${s.lin([[0, "#16205c"], [1, "#3a2c6a"]])}"/>`,
    starfield(4301, 16, [52, 92, 134, 210], ["#fff6d0", "#bcd6ff"], { rMin: 0.8, rMax: 1.8, sparkleR: 4, sparkle: 0.2 }),
    crescent(100, 136, 17, "#ffe6a0", -35),
    `<path d="M44 232 L44 124 A48 48 0 0 1 140 124 L140 232 Z" fill="none" stroke="#d9a25a" stroke-width="7"/>`,
    `<path d="M92 84 L92 232 M44 164 L140 164" stroke="#d9a25a" stroke-width="5" opacity="0.9"/>`,
    `<rect x="36" y="228" width="112" height="10" rx="4" fill="#8a5a34"/>`,
  );
  // pin-board / little framed star & hanging mobile, upper right
  s.add(
    `<g transform="translate(492 124) rotate(6)">` +
      `<rect x="-46" y="-58" width="92" height="112" rx="6" fill="#5a3728"/>` +
      `<rect x="-38" y="-50" width="76" height="96" rx="3" fill="${s.lin([[0, "#2c2460"], [1, "#5a2f5c"]])}"/>` +
      star5(0, -10, 22, "#ffe08a", 0.95) +
      `<circle cx="-18" cy="24" r="4" fill="#fff3cf" opacity="0.8"/><circle cx="20" cy="26" r="3" fill="#ffd166"/>` +
      `</g>`,
    strokePath("M442 62 C500 30 558 48 600 82", "#c9a25a", 2.4, 'opacity="0.75"'),
    [
      [480, 48],
      [516, 38],
      [552, 44],
    ].map(([x, y], i) => `<path d="M${x} ${y} L${x} ${y + 22 + i * 4}" stroke="#c9a25a" stroke-width="1.6"/><g transform="translate(${x} ${y + 34 + i * 4})">${star5(0, 0, 10 + i, "#ffd166", 0.95)}</g>`).join(""),
  );

  // string of warm fairy lights across top
  s.add(
    strokePath("M0 66 C120 130 240 118 300 92 C370 64 480 116 600 60", "#3a2a4a", 3),
    ...Array.from({ length: 9 }, (_, i) => {
      const t = (i + 0.5) / 9;
      const x = t * 600;
      const y = 66 + 66 * Math.sin(t * Math.PI) - 18 * Math.sin(t * Math.PI * 2) + 8;
      const c = ["#ffd166", "#ffb347", "#ffe9b0", "#ff9fb8"][i % 4];
      return s.halo(x, y + 8, 20, c, 0.5, 0.4) + dot(x, y + 8, 4.2, c, 1) + `<path d="M${f(x)} ${f(y - 2)} L${f(x)} ${f(y + 4)}" stroke="#3a2a4a" stroke-width="2"/>`;
    }),
  );

  // PAPER PROSCENIUM ARCH
  const paper = s.linAt([[0, "#fff0c4"], [0.45, "#f2cf86"], [1, "#c98e46"]], 110, 180, 490, 640);
  s.add(`<path d="M108 624 L108 332 A192 192 0 0 1 492 332 L492 624 Z" fill="${paper}" stroke="#8a5628" stroke-width="4"/>`);
  s.add(`<path d="M126 612 L126 334 A174 174 0 0 1 474 334 L474 612" fill="none" stroke="#fff3cf" stroke-width="4" opacity="0.65"/>`);
  // paper cutout dots + stars along the arch frame
  const archDots: string[] = [];
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI + (i / 14) * Math.PI;
    const x = 300 + Math.cos(a) * 183;
    const y = 332 + Math.sin(a) * 183;
    archDots.push(i % 2 === 0 ? dot(x, y, 4.6, "#b8742e", 0.85) : sparkle(x, y, 7, "#fff3cf", 0.9));
  }
  for (let i = 0; i < 6; i++) {
    archDots.push(dot(117, 370 + i * 44, 4.4, "#b8742e", 0.8), dot(483, 370 + i * 44, 4.4, "#b8742e", 0.8));
  }
  s.add(archDots.join(""));
  // scalloped paper crest at the top of the arch
  s.add(
    `<g transform="translate(300 132)">` +
      [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const ang = -150 + i * 20;
        const r = 26;
        const x = Math.cos((ang * Math.PI) / 180) * 56;
        const y = Math.sin((ang * Math.PI) / 180) * 56 - 6;
        return `<circle cx="${f(x)}" cy="${f(y)}" r="18" fill="${i % 2 ? "#f6d896" : "#ffe9b8"}" stroke="#a86a32" stroke-width="2.4"/>`;
      }).join("") +
      `<circle r="24" fill="#ffd166" stroke="#a86a32" stroke-width="3"/>` +
      star5(0, 0, 15, "#8a3a3e") +
      `</g>`,
  );

  // inner opening: deep plum backdrop
  s.add(`<path d="M152 606 L152 336 A148 148 0 0 1 448 336 L448 606 Z" fill="${s.lin([[0, "#1c1034"], [0.55, "#3c1d48"], [1, "#281232"]])}"/>`);

  // glowing shadow-play screen
  const screen = s.radAt(
    [
      [0, "#fffbe4"],
      [0.42, "#ffe9a8"],
      [0.78, "#f6bc62"],
      [1, "#d98a3e"],
    ],
    300,
    390,
    190,
  );
  s.add(
    s.halo(300, 408, 190, "#ffd27a", 0.55, 0.45),
    `<path d="M176 592 L176 342 A124 124 0 0 1 424 342 L424 592 Z" fill="${screen}"/>`,
    `<path d="M176 592 L176 342 A124 124 0 0 1 424 342 L424 592 Z" fill="none" stroke="#c98a46" stroke-width="4"/>`,
    `<path d="M190 590 L190 344 A110 110 0 0 1 410 344 L410 590" fill="none" stroke="#fff6dc" stroke-width="2" opacity="0.5" stroke-dasharray="2 9"/>`,
  );
  // shadow silhouettes on the glowing screen (inked paper cutouts)
  const ink = "#2c142a";
  s.add(
    // rolling ground
    `<path d="M176 592 L176 566 C220 544 262 560 300 566 C342 572 382 548 424 562 L424 592 Z" fill="${ink}" opacity="0.92"/>`,
    // castle tower
    `<g fill="${ink}" opacity="0.92">` +
      `<rect x="196" y="472" width="42" height="96"/>` +
      `<rect x="190" y="458" width="12" height="18"/><rect x="211" y="458" width="12" height="18"/><rect x="232" y="458" width="12" height="18"/>` +
      `<rect x="206" y="440" width="22" height="22"/><path d="M198 440 L217 418 L236 440 Z"/>` +
      `<rect x="213" y="486" width="8" height="13" rx="4" fill="#ffe6a0" opacity="0.85"/>` +
      `<path d="M217 418 L217 398 L234 404 L217 410" fill="${ink}"/>` +
      `</g>`,
    // mouse knight silhouette
    `<g fill="${ink}" opacity="0.95">` +
      `<ellipse cx="286" cy="556" rx="19" ry="24"/>` +
      `<circle cx="286" cy="520" r="15"/>` +
      `<circle cx="273" cy="507" r="8.5"/><circle cx="298" cy="505" r="8.5"/>` +
      `<path d="M298 522 L316 528 L300 534 Z"/>` +
      // cape fluttering
      `<path d="M272 540 C248 548 240 570 244 584 L270 574 Z"/>` +
      // arm & sword
      `<path d="M300 540 L330 526 L352 512" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M336 512 L368 486 L372 492 L344 520 Z"/>` +
      `<path d="M350 498 L366 512" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>` +
      // tail
      `<path d="M268 566 C242 572 236 592 256 594" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>` +
      // legs
      `<rect x="276" y="574" width="9" height="18" rx="4"/><rect x="290" y="574" width="9" height="18" rx="4"/>` +
      `</g>`,
    // paper dragon silhouette
    `<g fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round" opacity="0.92" stroke-dasharray="0.1 0">` +
      `<path d="M424 560 C394 566 384 534 402 516 C420 498 398 476 372 488 C348 500 354 532 372 544"/>` +
      `</g>` +
      `<g fill="${ink}" opacity="0.92">` +
      `<path d="M356 488 C342 470 352 448 374 444 C378 430 402 430 408 444 C426 444 438 458 430 470 L410 462 L398 474 L382 458 L368 470 Z"/>` +
      `<path d="M374 446 L360 428 L384 438 Z"/><path d="M404 442 L412 422 L420 444 Z"/>` +
      `<circle cx="390" cy="452" r="4" fill="#ffe9a8"/>` +
      `<path d="M420 470 C440 464 448 476 438 488 C430 496 420 490 424 482 Z"/>` +
      // little wing
      `<path d="M376 478 C398 466 420 480 430 498 C412 498 394 496 380 490 Z"/>` +
      `</g>`,
    // tiny cutout stars & crescent on screen top
    star5(240, 348, 8, ink, 0.8),
    star5(360, 330, 7, ink, 0.8),
    star5(398, 372, 5, ink, 0.75),
    crescent(222, 396, 12, ink, -30, 0.8),
    // smoke curls
    `<path d="M330 430 C322 412 340 404 332 388" fill="none" stroke="${ink}" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>`,
  );

  // RED PAPER CURTAINS
  const red = s.linAt([[0, "#f25a62"], [0.45, "#c9304a"], [1, "#7a1c3a"]], 150, 250, 450, 610);
  const redDark = "#761a34";
  s.add(
    // left curtain
    `<path d="M152 606 L152 306 C154 246 218 220 264 268 C228 286 210 334 206 392 C200 470 202 552 216 606 Z" fill="${red}"/>`,
    `<path d="M152 306 C156 252 212 228 254 262" fill="none" stroke="#ffb09a" stroke-width="5" opacity="0.45"/>`,
    `<path d="M178 270 C160 360 162 470 186 600" fill="none" stroke="${redDark}" stroke-width="6" opacity="0.55"/>`,
    `<path d="M206 392 C196 470 200 548 216 602" fill="none" stroke="${redDark}" stroke-width="5" opacity="0.5"/>`,
    `<path d="M186 396 C196 388 210 388 220 396 L220 410 C208 402 196 402 186 410 Z" fill="#ffd166"/>`,
    `<circle cx="204" cy="432" r="5" fill="#ffd166"/><path d="M204 437 L204 458" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>`,
    // right curtain
    `<path d="M448 606 L448 306 C446 246 382 220 336 268 C372 286 390 334 394 392 C400 470 398 552 384 606 Z" fill="${red}"/>`,
    `<path d="M448 306 C444 252 388 228 346 262" fill="none" stroke="#ffb09a" stroke-width="5" opacity="0.45"/>`,
    `<path d="M422 270 C440 360 438 470 414 600" fill="none" stroke="${redDark}" stroke-width="6" opacity="0.55"/>`,
    `<path d="M394 392 C404 470 400 548 384 602" fill="none" stroke="${redDark}" stroke-width="5" opacity="0.5"/>`,
    `<path d="M414 396 C404 388 390 388 380 396 L380 410 C392 402 404 402 414 410 Z" fill="#ffd166"/>`,
    `<circle cx="396" cy="432" r="5" fill="#ffd166"/><path d="M396 437 L396 458" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>`,
    // scalloped valance swags across top
    `<path d="M254 262 C268 310 330 314 346 262 C350 300 360 322 376 330 C346 352 254 352 224 330 C240 322 250 300 254 262 Z" fill="${red}"/>`,
    `<path d="M232 316 C258 336 342 336 368 316" fill="none" stroke="#ffb09a" stroke-width="3.4" opacity="0.5"/>`,
    `<circle cx="300" cy="338" r="9" fill="#ffd166"/><circle cx="300" cy="338" r="4" fill="#c9304a"/>`,
  );
  // sheer side swags / gold tassels
  s.add(
    strokePath("M152 262 C176 240 214 232 244 242", "#ffe9b0", 3.4, 'opacity="0.7"'),
    strokePath("M448 262 C424 240 386 232 356 242", "#ffe9b0", 3.4, 'opacity="0.7"'),
    // hanging paper stars on strings from top of arch
    strokePath("M244 218 L236 286", "#e8c684", 1.8),
    strokePath("M356 218 L364 286", "#e8c684", 1.8),
    star5(236, 300, 12, "#ffe08a", 0.96),
    star5(364, 300, 12, "#ffe08a", 0.96),
  );

  // STAGE FOOTLIGHTS along the book's top edge
  for (const fx of [182, 240, 300, 360, 418]) {
    s.add(
      s.halo(fx, 602, 30, "#ffd166", 0.6, 0.4),
      `<path d="M${fx - 11} 612 L${fx - 8} 594 L${fx + 8} 594 L${fx + 11} 612 Z" fill="#e8b25a"/>`,
      `<ellipse cx="${fx}" cy="594" rx="8" ry="6" fill="#fff6d0" filter="${s.glow(3, 1)}"/>`,
    );
  }

  // WOODEN TABLE FRONT
  s.add(
    `<rect x="0" y="700" width="600" height="100" fill="${s.linAt([[0, "#4a2a36"], [0.5, "#2c1828"], [1, "#160c1c"]], 0, 700, 0, 800)}"/>`,
    `<path d="M0 716 C120 704 210 712 300 706 C400 700 500 708 600 716" fill="none" stroke="#7a4a4a" stroke-width="3" opacity="0.5"/>`,
    `<path d="M30 748 C160 736 280 746 420 736 C500 730 550 736 590 742" fill="none" stroke="#6a3a42" stroke-width="2.4" opacity="0.4"/>`,
  );

  // OPEN BOOK STAGE BASE
  s.add(
    ellipse(300, 716, 255, 24, "#0a0612", 'opacity="0.6"'),
    // cover
    `<path d="M38 654 L300 690 L562 654 L570 684 L300 726 L30 684 Z" fill="${s.linAt([[0, "#a8323e"], [0.5, "#7a2038"], [1, "#4a1428"]], 30, 650, 570, 720)}" stroke="#3a0f20" stroke-width="3"/>`,
    `<path d="M48 660 L300 694 L552 660" fill="none" stroke="#ffcf8a" stroke-width="2.4" opacity="0.65"/>`,
    `<path d="M300 690 L300 726" stroke="#4a1428" stroke-width="4"/>`,
    // page blocks
    `<path d="M54 630 L300 652 L300 700 L54 676 Z" fill="#d9b98a"/>`,
    `<path d="M62 620 L300 642 L300 690 L62 666 Z" fill="${s.linAt([[0, "#fff6de"], [0.7, "#f4e2ba"], [1, "#dcc08c"]], 62, 620, 300, 690)}"/>`,
    `<path d="M546 630 L300 652 L300 700 L546 676 Z" fill="#d9b98a"/>`,
    `<path d="M538 620 L300 642 L300 690 L538 666 Z" fill="${s.linAt([[0, "#fbeed0"], [0.6, "#f2dcae"], [1, "#d4b47e"]], 538, 620, 300, 690)}"/>`,
    `<path d="M64 634 L292 654 M68 650 L288 670 M536 634 L308 654 M532 650 L312 670" fill="none" stroke="#c9a670" stroke-width="2" opacity="0.6"/>`,
    // open page center curl & a few illustrated squiggles
    `<path d="M300 642 C288 654 288 678 300 690" fill="none" stroke="#b88f58" stroke-width="3" opacity="0.65"/>`,
    `<path d="M96 640 C124 630 154 648 174 640 M410 640 C438 632 468 648 502 636" fill="none" stroke="#c9884a" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>`,
    sparkle(118, 652, 6, "#d99a3a", 0.8),
    sparkle(478, 652, 6, "#d99a3a", 0.8),
    star5(210, 656, 5, "#c9884a", 0.7),
    star5(392, 656, 5, "#c9884a", 0.7),
  );

  // PUPPETEER MICE ON THE PAGES
  const rodGlow = "#ffe6a8";
  s.add(
    // control rods from left mouse to the knight marionette
    strokePath("M124 560 C180 520 236 512 282 520", rodGlow, 2, 'opacity="0.65"'),
    strokePath("M132 552 C188 540 240 548 296 554", rodGlow, 2, 'opacity="0.5"'),
    // left mouse puppeteer
    `<g transform="translate(112 612)">` +
      `<ellipse cx="0" cy="2" rx="32" ry="8" fill="#0a0612" opacity="0.45"/>` +
      `<path d="M-14 -2 C-46 10 -64 -10 -48 -26" fill="none" stroke="#c9b2c0" stroke-width="5" stroke-linecap="round"/>` +
      `<ellipse cx="0" cy="-34" rx="21" ry="27" fill="${s.linAt([[0, "#e8dce8"], [0.6, "#b9a6c4"], [1, "#8a769c"]], -20, -60, 20, -8)}"/>` +
      `<ellipse cx="-6" cy="-26" rx="12" ry="16" fill="#f6e6dc" opacity="0.75"/>` +
      `<circle cx="-13" cy="-70" r="12" fill="#c2aecb"/><circle cx="13" cy="-72" r="12" fill="#c2aecb"/>` +
      `<circle cx="-13" cy="-70" r="7" fill="#f6a8b8"/><circle cx="13" cy="-72" r="7" fill="#f6a8b8"/>` +
      `<circle cx="2" cy="-62" r="16" fill="#d4c2da"/>` +
      `<ellipse cx="14" cy="-56" rx="11" ry="8" fill="#f6e6dc"/>` +
      `<circle cx="10" cy="-66" r="3" fill="#241428"/><circle cx="11" cy="-67" r="1" fill="#fff"/>` +
      `<circle cx="22" cy="-56" r="3.4" fill="#e8869a"/>` +
      `<path d="M24 -54 L38 -60 M24 -52 L38 -50" stroke="#fff3e0" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>` +
      `<path d="M-8 -10 L-12 2 L-2 2 Z M10 -10 L14 2 L4 2 Z" fill="#8a769c"/>` +
      `<path d="M12 -42 C26 -46 34 -56 40 -64" fill="none" stroke="#c2aecb" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M-18 -44 C-30 -42 -34 -32 -28 -24" fill="none" stroke="#b9a6c4" stroke-width="7" stroke-linecap="round"/>` +
      `<circle cx="12" cy="-36" r="4" fill="#ffd166"/>` +
      `</g>` +
      // right mouse narrator
      `<g transform="translate(488 610)">` +
      `<ellipse cx="0" cy="2" rx="30" ry="8" fill="#0a0612" opacity="0.45"/>` +
      `<path d="M12 -2 C42 10 58 -8 44 -24" fill="none" stroke="#e8c8a8" stroke-width="5" stroke-linecap="round"/>` +
      `<ellipse cx="0" cy="-32" rx="20" ry="25" fill="${s.linAt([[0, "#ffe6c8"], [0.6, "#e8b98c"], [1, "#b98458"]], -18, -56, 18, -8)}"/>` +
      `<circle cx="-12" cy="-66" r="11" fill="#e8c09a"/><circle cx="12" cy="-68" r="11" fill="#e8c09a"/>` +
      `<circle cx="-12" cy="-66" r="6.5" fill="#f2a0a8"/><circle cx="12" cy="-68" r="6.5" fill="#f2a0a8"/>` +
      `<circle cx="-1" cy="-58" r="15" fill="#f4d2ac"/>` +
      `<ellipse cx="-13" cy="-52" rx="10" ry="7.5" fill="#fff0dc"/>` +
      `<circle cx="-8" cy="-62" r="2.8" fill="#241428"/><circle cx="-8.6" cy="-63" r="0.9" fill="#fff"/>` +
      `<circle cx="-20" cy="-52" r="3" fill="#e8869a"/>` +
      `<path d="M-21 -50 L-34 -56 M-21 -48 L-34 -46" stroke="#fff3e0" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>` +
      // little red vest & scroll
      `<path d="M-16 -32 C-16 -18 -10 -8 0 -8 C10 -8 16 -18 16 -32 C8 -38 -8 -38 -16 -32 Z" fill="#c9304a"/>` +
      `<path d="M-8 -6 L-10 2 L-1 2 Z M8 -6 L11 2 L2 2 Z" fill="#b98458"/>` +
      `<path d="M-18 -26 C-28 -24 -30 -14 -22 -10" fill="none" stroke="#e8b98c" stroke-width="6.5" stroke-linecap="round"/>` +
      `<rect x="-40" y="-26" width="22" height="17" rx="3" fill="#fff6e0" transform="rotate(-14 -29 -18)"/>` +
      `<path d="M-37 -22 L-28 -19 M-38 -17 L-29 -14" stroke="#b98a56" stroke-width="1.8"/>` +
      `<circle cx="12" cy="-34" r="4" fill="#ffd166"/>` +
      `</g>`,
  );

  // FOREGROUND AUDIENCE MICE (seen from behind)
  const aud = (x: number, y: number, sc: number, tint: string, ear: string, extra = ""): string =>
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    `<path d="M18 34 C58 46 70 18 50 8" fill="none" stroke="${tint}" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M-34 40 C-38 6 -20 -10 0 -10 C22 -10 38 8 34 40 Z" fill="${tint}"/>` +
    `<circle cx="-22" cy="-22" r="14" fill="${tint}"/><circle cx="22" cy="-22" r="14" fill="${tint}"/>` +
    `<circle cx="-22" cy="-22" r="8" fill="${ear}" opacity="0.85"/><circle cx="22" cy="-22" r="8" fill="${ear}" opacity="0.85"/>` +
    `<circle cx="0" cy="-8" r="23" fill="${tint}"/>` +
    `<path d="M-17 -22 C-8 -32 8 -32 17 -22" fill="none" stroke="#ffcf8a" stroke-width="3.4" opacity="0.85"/>` +
    extra +
    `</g>`;
  s.add(
    `<ellipse cx="300" cy="786" rx="230" ry="20" fill="#0a0612" opacity="0.4"/>`,
    aud(146, 748, 1.05, "#3c2856", "#6a4470"),
    aud(456, 752, 0.98, "#3e2a5a", "#6c4874"),
    aud(304, 744, 1.2, "#35224e", "#624068", sparkle(46, -22, 12, "#ffe08a", 0.95) + `<path d="M40 6 L54 -18" stroke="#c9a25a" stroke-width="3" stroke-linecap="round"/>`),
    aud(232, 772, 0.8, "#2c1c42", "#52345c"),
    aud(382, 776, 0.78, "#2a1a40", "#50325a"),
  );

  // floating dust & warm sparkles
  s.add(
    dust(4343, 34, [90, 240], [520, 660], 150, ["#ffe6a8", "#ffd166", "#fff3cf"], { rMax: 2.6, sparkle: 0.35, oMin: 0.25, oMax: 0.8 }),
    sparkle(340, 372, 8, "#fff6dc", 0.9),
    sparkle(260, 410, 6, "#ffe9a8", 0.85),
    sparkle(78, 300, 6, "#ffe9a8", 0.8),
    sparkle(522, 340, 7, "#fff3cf", 0.85),
  );
  s.vignette(0.42, "#080414");
}

/* ================================================================== */
/* 44 — Lantern River                                                  */
/* ================================================================== */

export function card44(s: Scene): void {
  const sky = s.lin([
    [0, "#080f30"],
    [0.28, "#132155"],
    [0.55, "#263c7a"],
    [0.72, "#4a4a8a"],
    [0.85, "#8a5a78"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(4401, 82, [0, 0, 600, 360], ["#ffffff", "#ffe9b0", "#bcd6ff"], { rMin: 0.6, rMax: 1.9, sparkle: 0.18, sparkleR: 5, oMin: 0.35, oMax: 0.95 }));
  // full moon
  s.add(
    s.halo(458, 118, 170, "#ffe2a0", 0.5, 0.35),
    `<circle cx="458" cy="118" r="52" fill="${s.radAt([[0, "#fffbe6"], [0.7, "#ffe9a8"], [1, "#f2c070"]], 444, 104, 70)}" filter="${s.glow(9, 2)}"/>`,
    `<circle cx="438" cy="102" r="9" fill="#e8b86a" opacity="0.35"/><circle cx="476" cy="132" r="12" fill="#e8b86a" opacity="0.3"/><circle cx="468" cy="94" r="5" fill="#e8b86a" opacity="0.35"/><circle cx="442" cy="138" r="6" fill="#e8b86a" opacity="0.28"/>`,
  );
  // night clouds
  s.add(
    cloud(118, 118, 190, "#2a3a78", 0.55),
    cloud(300, 74, 150, "#1f2d66", 0.5),
    cloud(548, 214, 180, "#34447e", 0.45),
    cloud(64, 252, 170, "#2a3a78", 0.42),
    cloudBank(352, 16, 260, "#3a4886", 0.6, 430, 0.45),
  );

  // distant mountains
  s.add(
    ridge([[0, 400], [70, 356], [150, 392], [236, 348], [320, 388], [420, 350], [512, 386], [600, 358]], "#1c2858", 430, { opacity: 0.95 }),
    ridge([[0, 420], [110, 400], [230, 418], [340, 398], [470, 416], [600, 396]], "#263468", 440, { opacity: 0.95 }),
  );
  // pines & town lights along the far bank
  s.add(
    pine(56, 426, 54, "#111a3e"), pine(88, 428, 40, "#111a3e"), pine(534, 424, 58, "#111a3e"), pine(568, 428, 44, "#111a3e"), pine(504, 430, 36, "#111a3e"),
    // tiny pagoda silhouette on left bank
    `<g transform="translate(150 420)"><rect x="-4" y="-34" width="8" height="34" fill="#0e1636"/><path d="M-18 -22 L0 -34 L18 -22 Z" fill="#0e1636"/><path d="M-14 -12 L0 -22 L14 -12 Z" fill="#0e1636"/><rect x="-9" y="-20" width="18" height="20" fill="#0e1636"/><circle cx="0" cy="-14" r="3" fill="#ffcf7a"/></g>`,
  );
  // warm town lights on far shores
  const shoreLights = [
    [176, 412, 2.2], [188, 408, 1.8], [204, 414, 2.4], [222, 410, 1.8], [246, 416, 2.2],
    [360, 410, 2], [378, 414, 2.4], [396, 408, 1.8], [412, 412, 2.2], [432, 406, 2], [452, 412, 2.4], [474, 408, 1.8],
  ];
  const warmAura = s.rad([[0, "#ffb347", 0.58], [0.4, "#ffb347", 0.24], [1, "#ffb347", 0]]);
  const lanternBody = s.rad([[0, "#fffbe4"], [0.35, "#ffe08a"], [0.75, "#ffb347"], [1, "#e87a2e"]]);
  s.add(shoreLights.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="12" fill="${warmAura}"/>` + dot(x, y, r, "#ffe08a")).join(""));

  // RIVER
  const water = s.linAt([[0, "#25407e"], [0.25, "#1a326c"], [0.55, "#122556"], [1, "#081436"]], 300, 420, 300, 800);
  s.add(
    `<path d="M236 418 C252 466 150 500 86 556 C24 610 -20 700 -40 800 L640 800 L640 660 C560 600 470 530 366 418 Z" fill="${water}"/>`,
    `<path d="M236 418 C252 466 150 500 86 556 C24 610 -20 700 -40 800 L640 800 L640 660 C560 600 470 530 366 418 Z" fill="${s.linAt([[0, "#7a6a9a", 0.45], [0.25, "#000000", 0]], 300, 420, 300, 600)}"/>`,
    // moon glade on water
    `<ellipse cx="452" cy="520" rx="54" ry="90" fill="${s.radAt([[0, "#ffe6b0", 0.35], [1, "#ffe6b0", 0]], 452, 520, 90)}"/>`,
  );
  // water ripples
  const rip = rng(4402);
  for (let i = 0; i < 16; i++) {
    const y = 452 + rip() * 320;
    const x = 40 + rip() * 520;
    const w = 14 + rip() * (y > 600 ? 46 : 24);
    s.add(strokePath(`M${f(x)} ${f(y)} q${f(w * 0.25)} -4 ${f(w * 0.5)} 0 q${f(w * 0.25)} 4 ${f(w * 0.5)} 0`, "#7f9ce0", 1.8, `opacity="${f(0.14 + rip() * 0.22)}"`));
  }
  // moon reflection dashes
  for (let i = 0; i < 8; i++) {
    const y = 468 + i * 20;
    const w = 26 + i * 5;
    s.add(`<ellipse cx="${446 + Math.sin(i * 1.3) * 10}" cy="${y}" rx="${w}" ry="2.6" fill="#ffe6a8" opacity="${f(0.45 - i * 0.04)}"/>`);
  }

  // STONE ARCH BRIDGE (left foreground)
  const stone = s.linAt([[0, "#6a6c9e"], [0.45, "#44467a"], [1, "#252650"]], 0, 520, 250, 740);
  s.add(
    `<path d="M-20 562 C52 520 156 524 252 590 L252 760 L-20 760 Z" fill="${stone}"/>`,
    // arch opening showing water & glow
    `<path d="M40 760 L40 672 A78 82 0 0 1 196 672 L196 760 Z" fill="${s.linAt([[0, "#142a5e"], [1, "#081432"]], 118, 590, 118, 760)}"/>`,
    `<path d="M40 760 L40 672 A78 82 0 0 1 196 672 L196 760" fill="none" stroke="#1c1e42" stroke-width="8"/>`,
    // reflections in the arch opening
    s.halo(118, 684, 54, "#ffb347", 0.55, 0.4),
    `<ellipse cx="118" cy="690" rx="26" ry="10" fill="#ffb347" opacity="0.35"/>`,
    `<ellipse cx="118" cy="712" rx="34" ry="5" fill="#ffcf6b" opacity="0.28"/>`,
    `<ellipse cx="118" cy="734" rx="22" ry="4" fill="#ff9f3a" opacity="0.25"/>`,
    // stone block lines
    `<g fill="none" stroke="#2c2e5a" stroke-width="2.4" opacity="0.6">` +
      `<path d="M10 582 L70 566 M138 556 L236 582 M0 618 L36 610 M202 610 L250 624 M0 656 L34 650 M202 654 L250 662 M0 700 L36 696 M210 700 L250 706 M0 736 L34 734 M210 738 L250 742"/>` +
      `<path d="M110 538 L112 556 M176 548 L180 566 M62 550 L66 566 M224 574 L228 590"/>` +
      `</g>`,
    // deck rail & posts
    `<path d="M-10 558 C56 520 158 524 252 588" fill="none" stroke="#8f92c4" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M-10 532 C56 494 160 498 252 562" fill="none" stroke="#6c6ea2" stroke-width="6" stroke-linecap="round"/>`,
    [
      [18, 546, 502],
      [64, 530, 486],
      [112, 524, 480],
      [162, 530, 486],
      [212, 554, 510],
      [246, 580, 536],
    ].map(([x, y1, y2]) => `<rect x="${x - 6}" y="${y2}" width="12" height="${y1 - y2 + 16}" rx="4" fill="#7a7cae"/><circle cx="${x}" cy="${y2}" r="8.5" fill="#9a9cd0"/>`).join(""),
  );
  // stone lantern at bridge head
  s.add(
    s.halo(48, 492, 46, "#ffb347", 0.65, 0.4),
    `<rect x="40" y="544" width="16" height="58" fill="#55588c"/><rect x="30" y="534" width="36" height="12" rx="4" fill="#686ca0"/>`,
    `<rect x="34" y="500" width="28" height="34" rx="4" fill="#3c3f72"/><rect x="39" y="505" width="18" height="24" rx="2" fill="#ffe08a" filter="${s.glow(4, 2)}"/>`,
    `<path d="M26 500 L50 480 L74 500 Z" fill="#686ca0"/><circle cx="50" cy="478" r="5" fill="#a0a2d6"/>`,
  );

  // CHILD ON THE BRIDGE (watching lanterns)
  s.add(
    `<g transform="translate(148 532)">` +
      // boots
      `<rect x="-17" y="-10" width="14" height="16" rx="5" fill="#2a1c2e"/><rect x="4" y="-10" width="14" height="16" rx="5" fill="#2a1c2e"/>` +
      // coat
      `<path d="M-22 -10 C-26 -44 -18 -70 0 -72 C18 -70 26 -44 22 -10 Z" fill="${s.linAt([[0, "#ffb347"], [0.6, "#e8704a"], [1, "#a83a48"]], -22, -70, 22, -10)}"/>` +
      `<path d="M-14 -66 C-4 -58 10 -58 18 -64" fill="none" stroke="#ffe0a0" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
      // arms resting on the rail, one holding a little lantern
      `<path d="M-20 -58 C-34 -48 -36 -36 -24 -32" fill="none" stroke="#e8704a" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M20 -58 C34 -50 42 -40 46 -30" fill="none" stroke="#e8704a" stroke-width="10" stroke-linecap="round"/>` +
      // scarf
      `<path d="M-16 -74 C-4 -66 10 -66 18 -74 C14 -60 -8 -58 -18 -66 Z" fill="#ffe08a"/>` +
      `<path d="M12 -68 C24 -64 28 -48 24 -38 C18 -48 16 -58 10 -62 Z" fill="#ffcf6b"/>` +
      // head & hair
      `<circle cx="0" cy="-92" r="20" fill="#f6c8a8"/>` +
      `<path d="M-21 -94 C-22 -116 18 -120 22 -96 C14 -104 2 -104 -6 -98 C-12 -102 -18 -100 -21 -94 Z" fill="#2c1a2e"/>` +
      `<path d="M-20 -92 C-28 -84 -26 -76 -20 -76" fill="#2c1a2e"/>` +
      `<circle cx="-22" cy="-88" r="5" fill="#f6c8a8"/><circle cx="-8" cy="-88" r="2.4" fill="#2c1a2e"/>` +
      // hand lantern
      `<path d="M46 -30 L46 -14" stroke="#c9a25a" stroke-width="2.4"/>` +
      `</g>`,
    s.halo(194, 510, 44, "#ffb347", 0.75, 0.42),
    `<path d="M186 512 L202 512 L198 530 L190 530 Z" fill="${s.radAt([[0, "#fff6d0"], [0.6, "#ffc24a"], [1, "#e8702a"]], 194, 520, 14)}" filter="${s.glow(3, 1)}"/>`,
    `<path d="M184 512 L204 512 L200 506 L188 506 Z" fill="#c98a46"/>`,
    `<path d="M194 506 L194 500" stroke="#c9a25a" stroke-width="2"/>`,
  );

  // FLOATING LANTERNS along the river (far -> near)
  interface Lantern { x: number; y: number; r: number; c: string; }
  const lanterns: Lantern[] = [];
  const lr = rng(4403);
  const palette = ["#ffcf6b", "#ffb347", "#ff9f4a", "#ffe08a", "#ffb86b"];
  for (let i = 0; i < 28; i++) {
    const t = (i + 0.6) / 28;
    const y = 432 + 345 * Math.pow(t, 1.55);
    const center = 300 + 60 * Math.sin(t * 6.2) + 20 * Math.sin(t * 11);
    const half = 28 + 270 * Math.pow(t, 1.15);
    const x = Math.min(566, Math.max(34, center + (lr() - 0.5) * 2 * half));
    // keep a clear channel where the bridge sits
    if (x < 236 && y > 620) continue;
    const r = 4.4 + 22 * Math.pow(t, 1.35) * (0.75 + lr() * 0.5);
    lanterns.push({ x, y, r, c: palette[Math.floor(lr() * palette.length)] });
  }
  lanterns.sort((a, b) => a.y - b.y);
  for (const L of lanterns) {
    const { x, y, r, c } = L;
    const w = r * 1.32;
    const h = r * 1.5;
    s.add(
      // warm aura + water reflection
      `<circle cx="${f(x)}" cy="${f(y - h * 0.2)}" r="${f(r * 5.2)}" fill="${warmAura}"/>`,
      `<ellipse cx="${f(x)}" cy="${f(y + h * 1.5)}" rx="${f(w * 0.72)}" ry="${f(h * 1.5)}" fill="${c}" opacity="0.24"/>`,
      `<ellipse cx="${f(x)}" cy="${f(y + h * 1.15)}" rx="${f(w * 0.55)}" ry="${f(h * 0.34)}" fill="#fff0b8" opacity="0.38"/>`,
      `<ellipse cx="${f(x + r * 0.5)}" cy="${f(y + h * 1.95)}" rx="${f(w * 0.4)}" ry="${f(h * 0.16)}" fill="${c}" opacity="0.3"/>`,
      // lotus-petal paper base
      `<path d="M${f(x - w * 1.08)} ${f(y + h * 0.62)} Q${f(x)} ${f(y + h * 1.25)} ${f(x + w * 1.08)} ${f(y + h * 0.62)} L${f(x + w * 0.72)} ${f(y + h * 0.9)} Q${f(x)} ${f(y + h * 1.3)} ${f(x - w * 0.72)} ${f(y + h * 0.9)} Z" fill="#e88a4a" opacity="0.75"/>`,
      // glowing paper body
      `<path d="M${f(x - w)} ${f(y - h * 0.4)} Q${f(x - w * 0.92)} ${f(y - h * 1.25)} ${f(x - w * 0.42)} ${f(y - h * 1.35)} L${f(x + w * 0.42)} ${f(y - h * 1.35)} Q${f(x + w * 0.92)} ${f(y - h * 1.25)} ${f(x + w)} ${f(y - h * 0.4)} L${f(x + w * 0.82)} ${f(y + h * 0.52)} L${f(x - w * 0.82)} ${f(y + h * 0.52)} Z" fill="${lanternBody}"/>`,
      // inner flame
      `<ellipse cx="${f(x)}" cy="${f(y - h * 0.3)}" rx="${f(r * 0.34)}" ry="${f(r * 0.5)}" fill="#fffbe8" opacity="0.9"/>`,
      // rim & rib lines
      `<path d="M${f(x - w * 0.42)} ${f(y - h * 1.35)} L${f(x + w * 0.42)} ${f(y - h * 1.35)}" stroke="#c9702a" stroke-width="${f(Math.max(1, r * 0.1))}" stroke-linecap="round" opacity="0.65"/>`,
    );
    if (r > 9) {
      s.add(
        `<path d="M${f(x - w * 0.78)} ${f(y - h * 0.55)} Q${f(x - w * 0.2)} ${f(y - h * 0.1)} ${f(x + w * 0.78)} ${f(y - h * 0.55)}" fill="none" stroke="#d98a3a" stroke-width="${f(r * 0.07)}" opacity="0.45"/>`,
        `<path d="M${f(x - w * 0.5)} ${f(y - h * 1.02)} Q${f(x)} ${f(y - h * 0.74)} ${f(x + w * 0.5)} ${f(y - h * 1.02)}" fill="none" stroke="#fff3cf" stroke-width="${f(r * 0.07)}" opacity="0.55"/>`,
      );
    }
  }
  // reflections & ripples under bridge arch lantern cluster
  s.add(dust(4444, 18, [80, 470], [520, 760], 180, ["#ffe08a", "#ffb347", "#fff3cf"], { rMax: 2.4, sparkle: 0.45, oMin: 0.3, oMax: 0.85 }));

  // foreground right bank: reeds, rocks & a lantern resting near shore
  s.add(
    `<path d="M600 760 C560 744 516 756 486 800 L600 800 Z" fill="#0b1c34"/>`,
    `<path d="M600 778 C566 766 534 774 512 800 L600 800 Z" fill="#071426"/>`,
    // rocks
    ellipse(556, 772, 34, 16, "#1c2a4c"),
    ellipse(530, 782, 22, 11, "#243456"),
    // reeds
    [["M500 792 C492 740 494 706 506 676", "#123048"], ["M516 794 C516 748 524 712 538 688", "#173a54"], ["M484 796 C470 758 462 734 448 716", "#0e283e"]].map(([d, c]) => strokePath(d, c, 4.5)).join(""),
    ellipse(506, 676, 6, 16, "#2c3c5c"), ellipse(538, 688, 6, 15, "#35486a"), ellipse(448, 716, 5, 14, "#25355a"),
    // lily pads
    `<ellipse cx="70" cy="748" rx="42" ry="13" fill="#12405a"/><ellipse cx="70" cy="745" rx="40" ry="11" fill="#1c566a"/>`,
    `<ellipse cx="112" cy="772" rx="28" ry="9" fill="#164a62"/>`,
    // tiny foreground lantern near pads
    s.halo(96, 730, 44, "#ffb347", 0.65, 0.4),
    `<ellipse cx="96" cy="752" rx="24" ry="6" fill="#ffb347" opacity="0.35"/>`,
    `<path d="M82 726 Q80 708 92 702 L100 702 Q112 708 110 726 L104 736 L88 736 Z" fill="${s.radAt([[0, "#fffbe4"], [0.5, "#ffd166"], [1, "#e87a2e"]], 96, 718, 22)}"/>`,
    `<path d="M79 726 L113 726 L106 738 L86 738 Z" fill="#e8924a"/>`,
    `<path d="M88 702 L96 694 L104 702 Z" fill="#ffe0a0" opacity="0.85"/>`,
  );
  // petals on water
  s.add(scatter(4455, 16, [30, 600, 580, 790], ["#ff9fb8", "#ffd1c8", "#ffe08a"], 2, 4.5, 0.4, 0.75));
  s.add(sparkle(350, 172, 8, "#fff6dc", 0.9), sparkle(116, 190, 7, "#ffe9a8", 0.85), sparkle(548, 320, 6, "#fff", 0.85), sparkle(244, 286, 6, "#ffe9a8", 0.8));
  s.vignette(0.4, "#050a20");
}

/* ================================================================== */
/* 45 — The Cloud Shepherd                                             */
/* ================================================================== */

function cloudSheep(
  s: Scene,
  x: number,
  y: number,
  w: number,
  dir: number,
  body = "#fff8ec",
  shade = "#ffe0be",
  face = "#6a4a4e",
  bell?: string,
  mood = 0,
): string {
  const sx = w / 100;
  // fluffy cloud body built from overlapping puffs
  const puffs: string[] = [];
  const pr = rng(Math.round(x * 3 + y + w));
  for (let i = 0; i < 6; i++) {
    const px = -36 + i * 15 + (pr() - 0.5) * 5;
    const py = -8 - Math.sin((i / 5) * Math.PI) * 16 - pr() * 5;
    const r = 17 + pr() * 6;
    puffs.push(`<circle cx="${f(px)}" cy="${f(py)}" r="${f(r)}" fill="${body}"/>`);
  }
  const bodyG = `<g transform="translate(${f(x)} ${f(y)}) scale(${f(dir * sx)} ${f(sx)})">`;
  const faceG =
    // face on the leading (right) side
    `<ellipse cx="44" cy="-2" rx="17" ry="15" fill="${face}"/>` +
    `<ellipse cx="31" cy="-17" rx="9" ry="5.5" fill="${face}" transform="rotate(-32 31 -17)"/>` +
    `<ellipse cx="57" cy="-17" rx="9" ry="5.5" fill="${face}" transform="rotate(28 57 -17)"/>` +
    `<circle cx="40" cy="-6" r="3.4" fill="#1e1420"/><circle cx="51" cy="-6" r="3.4" fill="#1e1420"/>` +
    `<circle cx="41" cy="-7.2" r="1.1" fill="#fff"/><circle cx="52" cy="-7.2" r="1.1" fill="#fff"/>` +
    `<ellipse cx="45.5" cy="3" rx="4.5" ry="3.2" fill="#f2b0a8"/>` +
    (mood === 0
      ? `<path d="M41 6 Q45.5 10 50 6" fill="none" stroke="#2a1a22" stroke-width="2" stroke-linecap="round"/>`
      : `<ellipse cx="45.5" cy="7" rx="3" ry="3.6" fill="#2a1a22"/><path d="M42 7 Q45.5 10 49 7" fill="none" stroke="#2a1a22" stroke-width="1.6" stroke-linecap="round"/>`) +
    `<circle cx="34" cy="2" r="3.4" fill="#ff9fb0" opacity="0.5"/><circle cx="57" cy="2" r="3.4" fill="#ff9fb0" opacity="0.5"/>` +
    // dangling little legs
    `<rect x="-24" y="14" width="6" height="18" rx="3" fill="${face}"/><rect x="-8" y="17" width="6" height="18" rx="3" fill="${face}"/><rect x="10" y="16" width="6" height="17" rx="3" fill="${face}"/><rect x="24" y="12" width="6" height="16" rx="3" fill="${face}"/>` +
    `<rect x="-27" y="29" width="11" height="6" rx="3" fill="#3a2630"/><rect x="-11" y="32" width="11" height="6" rx="3" fill="#3a2630"/><rect x="7" y="30" width="11" height="6" rx="3" fill="#3a2630"/><rect x="21" y="25" width="11" height="6" rx="3" fill="#3a2630"/>` +
    (bell ? `<path d="M36 12 Q45 22 55 12" fill="none" stroke="#c98a3a" stroke-width="2.4"/><circle cx="45.5" cy="19" r="5" fill="${bell}"/><circle cx="45.5" cy="21" r="1.6" fill="#8a5a2a"/>` : "");
  return (
    bodyG +
    puffs.join("") +
    `<circle cx="-30" cy="6" r="16" fill="${body}"/><circle cx="18" cy="8" r="18" fill="${body}"/>` +
    `<path d="M-36 10 C-20 24 26 24 42 8 C24 20 -18 20 -36 10 Z" fill="${shade}" opacity="0.75"/>` +
    `<path d="M-28 -26 C-22 -34 -12 -34 -8 -28 C-14 -30 -20 -30 -28 -26 Z M-4 -34 C4 -40 12 -38 16 -32" fill="none" stroke="${shade}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>` +
    faceG +
    `</g>`
  );
}

export function card45(s: Scene): void {
  const sky = s.lin([
    [0, "#5fb4e8"],
    [0.3, "#8fd0f0"],
    [0.55, "#c8e8f4"],
    [0.75, "#ffe4bc"],
    [0.92, "#ffcf96"],
    [1, "#ffc184"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // rising sun low on horizon
  s.add(
    s.halo(452, 500, 300, "#fff0bc", 0.78, 0.3),
    s.halo(452, 500, 160, "#ffe08a", 0.65, 0.4),
    `<circle cx="452" cy="500" r="56" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffe89a"], [1, "#ffc25a"]], 452, 500, 58)}" filter="${s.glow(10, 2)}"/>`,
  );
  // soft sun rays fanning into sky
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI + 0.36 + i * 0.3;
    const x1 = 452 + Math.cos(a) * 80;
    const y1 = 500 + Math.sin(a) * 80;
    const x2 = 452 + Math.cos(a - 0.05) * 480;
    const y2 = 500 + Math.sin(a - 0.05) * 480;
    const x3 = 452 + Math.cos(a + 0.05) * 480;
    const y3 = 500 + Math.sin(a + 0.05) * 480;
    s.add(`<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} L${f(x3)} ${f(y3)} Z" fill="#fff3c8" opacity="0.14"/>`);
  }
  // soft background clouds
  s.add(
    cloud(86, 250, 170, "#fff6e8", 0.65),
    cloud(520, 78, 180, "#fffaf0", 0.68),
    cloud(180, 70, 130, "#fff6e8", 0.55),
    cloud(566, 430, 150, "#ffeed8", 0.6),
    cloud(36, 530, 150, "#fff2dc", 0.55),
  );
  s.add(gull(512, 232, 0.62, "#7a5a6a", 0.6, 3), gull(550, 216, 0.46, "#7a5a6a", 0.55, 3), gull(76, 420, 0.5, "#7a5a6a", 0.5, 3));

  // FLOCK OF SHEEP-CLOUDS
  // trailing woolly wisps
  s.add(
    strokePath("M62 336 C104 370 144 356 176 328", "#fff8ec", 3, 'opacity="0.6" stroke-dasharray="2 10"'),
    strokePath("M238 250 C286 286 332 282 366 260", "#fff8ec", 3, 'opacity="0.55" stroke-dasharray="2 10"'),
    strokePath("M436 196 C474 224 512 224 540 206", "#fff8ec", 3, 'opacity="0.5" stroke-dasharray="2 10"'),
  );
  // far tiny sheep clouds
  s.add(cloudSheep(s, 306, 132, 62, 1, "#fffaf2", "#ffe4c8", "#8a6a6a"));
  s.add(cloudSheep(s, 566, 116, 56, -1, "#fffaf2", "#ffe4c8", "#8a6a6a"));
  s.add(cloudSheep(s, 80, 168, 66, 1, "#fffaf2", "#ffe4c8", "#8a6a6a"));
  // main flock
  s.add(s.halo(150, 292, 90, "#fff3d8", 0.36, 0.4));
  s.add(cloudSheep(s, 150, 296, 126, 1, "#fffdf6", "#ffe0bc", "#6a4a52", "#ffd166"));
  s.add(s.halo(314, 232, 100, "#fff3d8", 0.34, 0.4));
  s.add(cloudSheep(s, 314, 236, 138, 1, "#fffaf0", "#ffdcb4", "#5e404a", "#f6bd60", 1));
  s.add(s.halo(472, 168, 100, "#fff3d8", 0.34, 0.4));
  s.add(cloudSheep(s, 472, 172, 128, -1, "#fffdf6", "#ffe4c2", "#6a4a52", "#ffd166"));
  s.add(cloudSheep(s, 474, 336, 132, -1, "#fffaf2", "#ffd8b2", "#5e404a", "#ffcf6b", 1));
  s.add(cloudSheep(s, 232, 372, 104, 1, "#fffdf6", "#ffe2c0", "#6a4a52"));
  s.add(s.halo(390, 300, 80, "#fff3d8", 0.28, 0.4));
  s.add(cloudSheep(s, 372, 436, 86, 1, "#fffaf0", "#ffe0bc", "#6a4a52", "#ffd166"));
  // little lamb cloud near shepherd
  s.add(cloudSheep(s, 292, 484, 72, 1, "#fffdf6", "#ffe4c2", "#6a4a52"));

  // distant hills
  s.add(
    ridge([[0, 560], [90, 520], [200, 548], [320, 506], [430, 540], [520, 520], [600, 544]], "#7fbfb4", 820, { opacity: 0.9 }),
    ridge([[0, 598], [120, 566], [250, 594], [380, 560], [500, 590], [600, 572]], "#5ca58c", 820, { opacity: 0.95 }),
  );
  // foreground shepherd hill
  s.add(
    ridge([[0, 658], [92, 626], [214, 618], [330, 646], [446, 694], [540, 738], [600, 764]], s.linAt([[0, "#7cc474"], [0.45, "#4f9e62"], [1, "#2a6e54"]], 0, 610, 600, 800), 820),
    ridge([[0, 750], [150, 722], [300, 744], [440, 758], [600, 742]], s.linAt([[0, "#3f8a5a"], [1, "#1f5a48"]], 0, 730, 300, 800), 820),
  );
  // distant tree clumps on hills
  s.add(
    roundTree(54, 646, 34, 24, "#5a4a3a", "#3f8a6a", "#8fd090"),
    roundTree(462, 706, 40, 28, "#5a4a3a", "#357a5c", "#7cc084"),
    roundTree(524, 730, 32, 24, "#5a4a3a", "#2f7056", "#6fb87c"),
  );
  // winding path on hill
  s.add(`<path d="M330 646 C360 672 420 688 470 712 C500 726 520 740 536 758" fill="none" stroke="#d8c08a" stroke-width="16" opacity="0.55" stroke-linecap="round"/>`);
  s.add(`<path d="M336 650 C364 674 420 690 468 714" fill="none" stroke="#f2deb0" stroke-width="4" opacity="0.5" stroke-dasharray="3 12" stroke-linecap="round"/>`);

  // wooden fence along the hill crest
  s.add(
    `<g stroke="#b9835a" stroke-width="5" stroke-linecap="round" fill="none">` +
      `<path d="M286 650 L286 678 M322 654 L322 682 M358 662 L358 690 M394 672 L394 700"/>` +
      `<path d="M280 660 L400 682 M280 670 L400 692" stroke="#d9a878" stroke-width="4"/>` +
      `</g>`,
  );

  // SHEPHERD on the hill
  s.add(s.halo(172, 566, 130, "#fff0c0", 0.32, 0.4));
  s.add(
    ellipse(168, 640, 54, 11, "#1f4a3c", 'opacity="0.45"'),
    `<g transform="translate(170 632)">` +
      // crook (behind arm)
      `<path d="M-54 4 C-60 -46 -58 -104 -52 -150 C-48 -168 -24 -170 -22 -150 C-21 -140 -32 -138 -34 -148" fill="none" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/>` +
      `<circle cx="-52" cy="-150" r="5" fill="#ffd166"/>` +
      // legs & boots
      `<rect x="-16" y="-34" width="13" height="34" rx="5" fill="#5a6a8a"/><rect x="4" y="-34" width="13" height="34" rx="5" fill="#5a6a8a"/>` +
      `<path d="M-20 -4 L-2 -4 L-2 6 L-22 6 Q-26 2 -20 -4 Z" fill="#5a3828"/><path d="M2 -4 L20 -4 L24 4 Q22 8 16 6 L2 6 Z" fill="#5a3828"/>` +
      // tunic
      `<path d="M-24 -34 C-30 -66 -22 -94 -2 -96 C18 -94 26 -66 22 -34 Z" fill="${s.linAt([[0, "#fff3cf"], [0.55, "#e8c98a"], [1, "#b98a4a"]], -24, -94, 22, -34)}"/>` +
      `<path d="M-23 -52 C-8 -46 8 -46 22 -52 L23 -44 C8 -38 -8 -38 -24 -44 Z" fill="#8a5a34"/>` +
      `<rect x="-4" y="-53" width="9" height="11" rx="2" fill="#ffd166"/>` +
      // cloak bundle
      `<path d="M-26 -88 C-46 -74 -50 -48 -38 -34 C-28 -28 -20 -40 -20 -56 Z" fill="#4a9a86"/>` +
      `<path d="M-38 -62 C-32 -56 -26 -54 -20 -56" fill="none" stroke="#8fd8c0" stroke-width="3" opacity="0.6"/>` +
      // raised arm to mouth (whistling)
      `<path d="M18 -78 C34 -78 42 -74 34 -64 C28 -58 18 -58 8 -52" fill="none" stroke="#e8c98a" stroke-width="12" stroke-linecap="round"/>` +
      `<circle cx="8" cy="-52" r="7" fill="#f6c8a8"/>` +
      // other arm to crook
      `<path d="M-22 -76 C-36 -70 -44 -60 -46 -50" fill="none" stroke="#e0c080" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="-46" cy="-48" r="6.5" fill="#f6c8a8"/>` +
      // scarf
      `<path d="M-20 -94 C-8 -86 8 -86 18 -94 C14 -80 -8 -78 -22 -86 Z" fill="#e86a5a"/>` +
      `<path d="M14 -88 C28 -84 34 -66 28 -54 C22 -66 18 -76 8 -82 Z" fill="#ff8a72"/>` +
      // head
      `<circle cx="-2" cy="-112" r="21" fill="#f6c8a8"/>` +
      `<path d="M-20 -114 C-22 -130 -10 -136 0 -134 C12 -136 22 -128 20 -114 C12 -122 2 -122 -4 -118 C-10 -122 -16 -120 -20 -114 Z" fill="#7a4a34"/>` +
      `<circle cx="12" cy="-112" r="2.8" fill="#3a2420"/><circle cx="12.6" cy="-113" r="0.9" fill="#fff"/>` +
      `<path d="M4 -104 Q8 -100 13 -104" fill="none" stroke="#a85a4a" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="9" cy="-108" r="5" fill="#ff9f90" opacity="0.45"/>` +
      // straw hat
      `<ellipse cx="-2" cy="-128" rx="38" ry="10" fill="#e8b85a"/>` +
      `<path d="M-22 -130 C-20 -152 16 -152 18 -130 Z" fill="#f6cf72"/>` +
      `<path d="M-22 -131 C-8 -138 8 -138 18 -131 L18 -124 C8 -130 -8 -130 -22 -124 Z" fill="#c9504a"/>` +
      `<path d="M-14 -140 C-6 -146 4 -146 12 -140" fill="none" stroke="#fff0b8" stroke-width="3" opacity="0.6"/>` +
      `</g>`,
  );
  // whistle sound: glowing little puffs & curls drifting up to the flock
  s.add(
    s.halo(202, 566, 26, "#fff3c8", 0.6, 0.42),
    `<g fill="none" stroke="#fff8e4" stroke-linecap="round" opacity="0.9">` +
      `<path d="M204 572 C218 566 226 556 224 544" stroke-width="4"/>` +
      `<path d="M210 588 C228 582 238 568 236 552" stroke-width="3.4" opacity="0.75"/>` +
      `<path d="M214 602 C236 596 248 578 246 558" stroke-width="3" opacity="0.55"/>` +
      `</g>` +
      `<path d="M222 540 C232 520 252 508 272 504" fill="none" stroke="#fff8e4" stroke-width="3" stroke-linecap="round" opacity="0.7" stroke-dasharray="2 10"/>` +
      heart(248, 520, 7, "#ffd6d0", 'opacity="0.85"'),
      sparkle(206, 546, 8, "#fff6dc", 0.95),
      sparkle(244, 486, 6, "#fff6dc", 0.85),
      sparkle(282, 540, 5, "#fff6dc", 0.8),
  );

  // foreground wildflowers & grass
  s.add(
    grassTuft(64, 728, 34, "#1f5a48"), grassTuft(452, 742, 38, "#1f5a48"), grassTuft(548, 772, 36, "#184a3e"), grassTuft(126, 762, 34, "#1f5a48"),
    wildflower(44, 738, 52, 14, "#fff6dc", "#ffd166", "#2a6e54", 7, -5, 8),
    wildflower(102, 758, 44, 12, "#ffb3c8", "#ffe08a", "#2a6e54", 6, 4, -6),
    wildflower(492, 766, 54, 15, "#fff6dc", "#ffd166", "#256048", 8, 5, 6),
    wildflower(558, 792, 44, 13, "#ffd166", "#e8933a", "#256048", 7, -4, -8),
    wildflower(382, 778, 40, 11, "#c9b8ff", "#ffe08a", "#256048", 6, 3, 4),
    wildflower(212, 792, 46, 13, "#ff9fb8", "#ffe08a", "#256048", 7, -3, 0),
    grassTuft(300, 792, 38, "#184a3e"), grassTuft(30, 796, 40, "#173e34"), grassTuft(576, 798, 40, "#173e34"),
  );
  // little lamb resting on the hill
  s.add(
    ellipse(430, 716, 44, 9, "#1f4a3c", 'opacity="0.4"'),
    cloudSheep(s, 428, 688, 82, -1, "#fffdf6", "#ffe2c0", "#6a4a52", "#ffcf6b"),
  );
  // butterflies
  s.add(
    `<g transform="translate(120, 486) rotate(-12)"><path d="M0 0 C-13 -17 -23 -6 -3 5 Z" fill="#ffe9a8"/><path d="M0 0 C13 -17 23 -6 3 5 Z" fill="#ffd166"/><path d="M0 2 C-9 13 -19 8 -3 3 Z" fill="#fff6dc"/><path d="M0 2 C9 13 19 8 3 3 Z" fill="#f2b84a"/></g>`,
    `<g transform="translate(520, 604) rotate(14)"><path d="M0 0 C-11 -15 -19 -5 -3 4 Z" fill="#ffd6e0"/><path d="M0 0 C11 -15 19 -5 3 4 Z" fill="#ff9fb8"/><path d="M0 2 C-8 11 -15 6 -3 3 Z" fill="#ffe9f0"/><path d="M0 2 C8 11 15 6 3 3 Z" fill="#f28ab2"/></g>`,
  );
  s.add(
    dust(4545, 26, [60, 540], [540, 720], 100, ["#fff6dc", "#ffe08a", "#fff"], { rMax: 2.4, sparkle: 0.4, oMin: 0.25, oMax: 0.75 }),
    sparkle(410, 92, 8, "#fffbe6", 0.9),
    sparkle(246, 92, 7, "#fffbe6", 0.85),
    sparkle(52, 356, 6, "#fffbe6", 0.85),
  );
  s.vignette(0.24, "#2a3a6a");
}

/* ================================================================== */
/* 46 — The Clockwork Whale                                            */
/* ================================================================== */

function bubble(x: number, y: number, r: number, o = 0.65): string {
  return (
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#bff0ee" fill-opacity="${f(o * 0.16)}" stroke="#d8fbf6" stroke-width="${f(Math.max(1, r * 0.14))}" stroke-opacity="${f(o)}"/>` +
    `<path d="M${f(x - r * 0.45)} ${f(y - r * 0.45)} A${f(r * 0.65)} ${f(r * 0.65)} 0 0 1 ${f(x - r * 0.05)} ${f(y - r * 0.68)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(1, r * 0.14))}" stroke-linecap="round" opacity="${f(o * 0.85)}"/>`
  );
}

export function card46(s: Scene): void {
  const sea = s.lin([
    [0, "#0d5a74"],
    [0.22, "#0f687c"],
    [0.5, "#0c4a66"],
    [0.78, "#072c48"],
    [1, "#041a32"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sea}"/>`);
  // sun shafts from the surface
  s.add(
    `<path d="M0 0 L600 0 L600 34 C480 70 360 46 240 78 C150 100 60 70 0 92 Z" fill="#3f9ab0" opacity="0.5"/>`,
    lightShaft(s, [[90, 0], [220, 0], [80, 560], [-60, 620]], "#8fe6e0", 0.2, 12),
    lightShaft(s, [[250, 0], [340, 0], [330, 640], [130, 700]], "#7fe0dc", 0.16, 14),
    lightShaft(s, [[430, 0], [520, 0], [600, 520], [420, 600]], "#9fe8e0", 0.14, 14),
  );
  // caustic light ripples near the top
  for (const [x, y, w, o] of [[90, 60, 90, 0.35], [250, 44, 120, 0.3], [420, 76, 100, 0.28], [520, 130, 70, 0.2], [60, 150, 60, 0.2], [340, 126, 56, 0.16]] as const) {
    s.add(`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="6" fill="#bff4f0" opacity="${o}"/>`);
  }
  // deep haze
  s.add(s.halo(300, 420, 300, "#1c8a9a", 0.32, 0.45));
  s.add(s.halo(430, 650, 220, "#ffb45a", 0.2, 0.4));

  // distant seabed silhouettes
  s.add(
    ridge([[0, 690], [90, 640], [180, 668], [290, 628], [410, 668], [520, 640], [600, 672]], "#0a3048", 820, { opacity: 0.85 }),
    ridge([[0, 742], [130, 706], [260, 730], [400, 704], [520, 736], [600, 720]], "#08263e", 820, { opacity: 0.95 }),
  );
  // sunken ruins arch, left
  s.add(
    `<g fill="#0d3a54" opacity="0.9"><rect x="20" y="640" width="22" height="100" rx="4"/><rect x="94" y="654" width="22" height="88" rx="4"/><path d="M20 644 C30 604 106 604 116 660 L96 660 C90 628 44 628 40 644 Z"/><rect x="-4" y="730" width="140" height="14" rx="4"/></g>`,
    `<path d="M210 744 L210 706 C210 680 244 680 244 706 L244 744 Z" fill="#0b334e" opacity="0.8"/>`,
  );
  // seabed floor
  s.add(
    `<path d="M0 756 C110 734 220 752 330 740 C430 728 520 748 600 732 L600 800 L0 800 Z" fill="${s.linAt([[0, "#0c3a52"], [0.5, "#082a42"], [1, "#041a30"]], 0, 730, 0, 800)}"/>`,
    `<path d="M0 778 C120 760 260 780 400 764 C490 754 550 766 600 760 L600 800 L0 800 Z" fill="#051c32"/>`,
  );
  // seaweed & corals along seabed
  const weed = (x: number, h: number, c: string, sw = 9): string => {
    const r = rng(Math.round(x * 7 + h));
    let d = `M${x} 768`;
    for (let i = 1; i <= 4; i++) {
      const yy = 768 - (h * i) / 4;
      const xx = x + (i % 2 ? 1 : -1) * (8 + r() * 10);
      d += ` Q${f(xx + (i % 2 ? -14 : 14))} ${f(yy + h / 8)} ${f(xx)} ${f(yy)}`;
    }
    return strokePath(d, c, sw, 'opacity="0.9"');
  };
  s.add(
    weed(36, 96, "#1c7a6a", 10), weed(64, 70, "#2a8a74", 8), weed(148, 84, "#186a60", 8),
    weed(560, 100, "#1c7a6a", 10), weed(532, 72, "#2a8a74", 8), weed(258, 60, "#17625c", 7), weed(330, 54, "#1f7a6c", 7),
  );
  // coral clusters
  s.add(
    `<g fill="none" stroke="#e87a6a" stroke-width="9" stroke-linecap="round" opacity="0.9"><path d="M104 764 L104 716 M104 740 L86 720 M104 730 L122 712 M86 720 L82 700 M122 712 L132 694"/><path d="M500 766 L500 730 M500 748 L484 732 M500 744 L516 730"/></g>`,
    `<g fill="none" stroke="#ffb06a" stroke-width="7" stroke-linecap="round" opacity="0.85"><path d="M196 766 L196 736 M196 752 L182 738 M196 748 L210 734"/></g>`,
    `<circle cx="82" cy="698" r="5" fill="#ffb3a0"/><circle cx="132" cy="692" r="5" fill="#ffb3a0"/><circle cx="484" cy="730" r="4" fill="#ffd1a0"/><circle cx="516" cy="728" r="4" fill="#ffd1a0"/>`,
    // shells & starfish
    `<g transform="translate(286 768)"><path d="M0 -14 C12 -12 14 6 0 12 C-14 6 -12 -12 0 -14 Z" fill="#f2c48a"/><path d="M0 -12 L0 10 M-6 -8 L0 0 M6 -8 L0 0 M-8 0 L0 4 M8 0 L0 4" stroke="#c98a4a" stroke-width="2"/></g>`,
    `<g transform="translate(404 762)">${star5(0, 0, 16, "#ff9f6a", 0.95, -90, 0.44)}<circle r="4" fill="#ffd6a0"/></g>`,
  );

  // SUNKEN CLOCK TOWER (right)
  s.add(
    `<g transform="translate(462 742) rotate(-7)">` +
      `<ellipse cx="0" cy="16" rx="76" ry="16" fill="#04182c" opacity="0.6"/>` +
      `<path d="M-52 18 L-46 -104 L46 -104 L52 18 Z" fill="${s.linAt([[0, "#2c6a7a"], [0.5, "#215468"], [1, "#13384e"]], -52, -104, 52, 18)}"/>` +
      // stone block hints & moss
      `<path d="M-46 -74 L46 -74 M-48 -36 L48 -36 M-50 0 L50 0 M-22 -104 L-24 16 M24 -104 L26 16" stroke="#184458" stroke-width="2.4" opacity="0.7" fill="none"/>` +
      `<path d="M-46 -102 C-28 -110 -10 -104 -2 -98 C10 -108 32 -108 44 -100 L44 -86 C24 -96 8 -92 -4 -86 C-18 -94 -34 -94 -46 -88 Z" fill="#2f8a6e" opacity="0.85"/>` +
      `<path d="M-52 18 L-48 4 C-30 10 -12 4 0 8 C14 2 34 10 50 4 L52 18 Z" fill="#1f6a5a" opacity="0.7"/>` +
      // arched door
      `<path d="M-16 18 L-16 -8 A16 16 0 0 1 16 -8 L16 18 Z" fill="#0a2438"/>` +
      `<path d="M-16 18 L-16 -8 A16 16 0 0 1 6 -22" fill="none" stroke="#4a8a94" stroke-width="3" opacity="0.7"/>` +
      // roof: broken copper cone
      `<path d="M-58 -104 L-6 -164 L16 -142 L58 -104 Z" fill="${s.linAt([[0, "#c9784a"], [0.6, "#94502e"], [1, "#5e2e22"]], -58, -104, 58, -164)}"/>` +
      `<path d="M-6 -164 L-6 -180" stroke="#c9784a" stroke-width="4" stroke-linecap="round"/><circle cx="-6" cy="-182" r="5" fill="#ffd166"/>` +
      `<path d="M-40 -114 L-6 -154" stroke="#ffb47a" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
      // big clock face
      `<circle cx="0" cy="-62" r="34" fill="#132c3e"/>` +
      clockDial(s, 0, -62, 30, "#f6e4bc", "#c9923a", "#3a2418", 10, 2, { ticks: 12, major: 4, rimW: 5 }) +
      `<path d="M-18 -74 L-4 -68 M6 -48 L16 -42" stroke="#132c3e" stroke-width="2.2" opacity="0.55"/>` +
      // stuck-on gear & barnacles
      gear(44, -22, 16, 8, "#c9923a", "#13384e", 12, 0.95) +
      `<circle cx="-34" cy="-10" r="5" fill="#e8d8b8" opacity="0.8"/><circle cx="-26" cy="2" r="4" fill="#e8d8b8" opacity="0.7"/><circle cx="34" cy="10" r="4" fill="#e8d8b8" opacity="0.7"/>` +
      `</g>`,
    s.halo(462, 640, 90, "#ffb45a", 0.28, 0.4),
  );

  // CLOCKWORK WHALE (brass, gears, clockwork)
  const brass = s.linAt([[0, "#fff0b8"], [0.25, "#f2c46a"], [0.55, "#d99a3e"], [0.82, "#a86a28"], [1, "#6e3e18"]], 80, 200, 520, 520);
  const brassDark = "#8a5622";
  s.add(s.halo(300, 316, 260, "#ffc46a", 0.24, 0.42));
  // floating steam / bubbles / tiny gears from blowhole
  const ventX = 344, ventY = 226;
  s.add(
    bubble(ventX + 8, ventY - 30, 10, 0.8), bubble(ventX + 22, ventY - 62, 16, 0.7), bubble(ventX + 2, ventY - 96, 22, 0.6),
    bubble(ventX + 40, ventY - 128, 13, 0.55), bubble(ventX - 22, ventY - 76, 8, 0.6), bubble(ventX + 6, ventY - 150, 9, 0.5),
    gear(ventX + 56, ventY - 86, 15, 8, "#e8b25a", "#8a5622", 18, 0.92),
    gear(ventX - 30, ventY - 128, 11, 7, "#f2c46a", "#8a5622", 8, 0.85),
    `<path d="M${ventX - 14} ${ventY} C${ventX - 4} ${ventY - 22} ${ventX + 18} ${ventY - 22} ${ventX + 26} ${ventY}" fill="none" stroke="#bff0ee" stroke-width="6" stroke-linecap="round" opacity="0.45"/>`,
  );
  // whale group
  const whale =
    `<g transform="translate(316 348) rotate(-9)">` +
    // tail flukes
    `<path d="M-170 2 C-204 -26 -240 -40 -262 -66 C-236 -64 -206 -52 -178 -26 C-186 -48 -188 -70 -182 -90 C-166 -72 -152 -48 -146 -18 Z" fill="${s.linAt([[0, "#f2c46a"], [1, "#96601f"]], -260, -80, -150, 0)}"/>` +
    `<path d="M-170 18 C-204 42 -236 54 -260 78 C-232 74 -202 62 -176 42 C-184 58 -186 74 -180 90 C-166 74 -152 54 -146 28 Z" fill="${s.linAt([[0, "#e0a64a"], [1, "#7a4a1c"]], -260, 80, -150, 20)}"/>` +
    `<path d="M-160 4 C-190 -8 -214 -22 -236 -42" fill="none" stroke="#ffe9b0" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
    // far-side pectoral fin peeking
    `<path d="M26 58 C34 96 66 118 98 122 C86 98 78 74 70 52 Z" fill="#8a5622"/>` +
    // body
    `<path d="M170 8 C154 -66 84 -102 2 -96 C-72 -90 -136 -54 -172 -2 C-160 10 -156 22 -174 40 C-132 68 -66 84 6 82 C82 80 150 60 170 8 Z" fill="${brass}" stroke="#6e4218" stroke-width="3"/>` +
    // top highlight
    `<path d="M148 -28 C118 -74 56 -88 -6 -82" fill="none" stroke="#fff3cf" stroke-width="7" stroke-linecap="round" opacity="0.55"/>` +
    // panel seams (riveted brass plates)
    `<g fill="none" stroke="#8a5622" stroke-width="2.6" opacity="0.65">` +
    `<path d="M120 -62 C138 -28 140 20 126 62 M64 -82 C86 -42 88 38 72 74 M-8 -88 C10 -44 12 40 -2 80 M-78 -72 C-62 -40 -58 26 -72 68 M-132 -36 C-122 -16 -120 22 -132 48"/>` +
    `</g>` +
    // rivets
    Array.from({ length: 14 }, (_, i) => {
      const t = i / 13;
      const x = 142 - t * 290;
      const y = -66 + Math.sin(t * Math.PI) * -18 + t * 62 + 22;
      return `<circle cx="${f(x)}" cy="${f(y + 6)}" r="3.2" fill="#fff0b8" opacity="0.75"/>`;
    }).join("") +
    // dorsal gear fin
    gear(-34, -96, 30, 10, "#e8b25a", "#7a4a1c", 12, 0.98) +
    `<circle cx="-34" cy="-96" r="8" fill="#fff0b8"/>` +
    // large flank gear
    gear(-28, 6, 44, 12, "#f2c46a", "#7a4a1c", 8) +
    gear(-28, 6, 22, 8, "#96601f", "#4a2c12", 30, 0.9) +
    gear(-86, 22, 26, 9, "#ffd884", "#8a5622", 14, 0.95) +
    gear(34, 40, 24, 8, "#e8b25a", "#8a5622", 20, 0.95) +
    gear(-118, -6, 16, 7, "#d99a3e", "#6e4218", 6, 0.9) +
    // connecting rods
    `<g stroke="#6e4218" stroke-width="6" stroke-linecap="round" opacity="0.85"><path d="M-86 22 L-46 -20 M-12 36 L22 40 M-34 -84 L-28 -40"/></g>` +
    // clock-dial eye / cheek on the head
    `<circle cx="92" cy="-16" r="42" fill="#7a4a1c"/><circle cx="92" cy="-16" r="37" fill="#3a2414"/>` +
    clockDial(s, 92, -16, 33, "#fbf0d0", "#d9a24a", "#3a2418", 10, 2, { ticks: 12, major: 4, rimW: 5 }) +
    `<path d="M82 -42 C88 -46 98 -46 104 -42" fill="none" stroke="#fff3cf" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
    // glowing lamp eye / brow bolt
    s.halo(142, -18, 22, "#ffe08a", 0.7, 0.42) +
    `<circle cx="142" cy="-18" r="8" fill="#fff6d0" filter="${s.glow(4, 2)}"/>` +
    // mouth smile line
    `<path d="M168 14 C146 36 112 44 78 46" fill="none" stroke="#5a3414" stroke-width="4" stroke-linecap="round"/>` +
    // ribbed throat plates (golden baleen plates)
    `<g fill="none" stroke-linecap="round">` +
      Array.from({ length: 7 }, (_, i) => {
        const x = 150 - i * 19;
        const yT = 26 + i * 3.4;
        const yB = 68 - i * 3.2;
        return `<path d="M${f(x)} ${f(yT)} C${f(x - 8)} ${f(yT + 18)} ${f(x - 12)} ${f(yB - 10)} ${f(x - 18)} ${f(yB)}" stroke="${i % 2 ? "#8a5622" : "#6e4218"}" stroke-width="5" opacity="0.8"/>` +
          `<path d="M${f(x - 3)} ${f(yT + 2)} C${f(x - 10)} ${f(yT + 18)} ${f(x - 14)} ${f(yB - 10)} ${f(x - 20)} ${f(yB)}" stroke="#fff0b8" stroke-width="2" opacity="0.5"/>`;
      }).join("") +
      `</g>` +
    // side porthole showing a glowing inner flame/gear
    `<circle cx="18" cy="-6" r="15" fill="#3a2414" stroke="#f2c46a" stroke-width="5"/>` +
    `<circle cx="18" cy="-6" r="9" fill="${s.radAt([[0, "#fffbe4"], [0.6, "#ffd166"], [1, "#e87a2e"]], 18, -6, 10)}"/>` +
    // pectoral fin (near side) with brass joints
    `<path d="M56 58 C58 92 82 116 114 122 C102 98 96 74 92 54 Z" fill="${s.linAt([[0, "#f2c46a"], [1, "#96601f"]], 56, 54, 114, 122)}" stroke="#6e4218" stroke-width="3"/>` +
    `<circle cx="84" cy="82" r="8" fill="#8a5622"/><circle cx="84" cy="82" r="3.4" fill="#fff0b8"/>` +
    `<path d="M68 64 C72 82 84 98 100 108" fill="none" stroke="#ffe9b0" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>` +
    // little brass propeller / wind-up key on the back
    `<g transform="translate(-112 -52) rotate(-18)"><rect x="-6" y="-34" width="12" height="26" rx="4" fill="#c9923a"/><circle cx="-16" cy="-34" r="12" fill="none" stroke="#f2c46a" stroke-width="7"/><circle cx="16" cy="-34" r="12" fill="none" stroke="#f2c46a" stroke-width="7"/></g>` +
    `</g>`;
  s.add(whale);

  // STARTLED FISH scattering
  s.add(
    s.halo(90, 430, 80, "#ffcf8a", 0.22, 0.4),
    fish(86, 430, 92, "#ff9f6a", "#ffd166", { belly: "#ffe6c8", stripe: "#e8604a", rot: -12, flip: -1 }),
    fish(150, 500, 64, "#ffd166", "#ff9f6a", { belly: "#fff3d0", stripe: "#f2a03a", rot: 10, flip: -1 }),
    fish(508, 200, 76, "#6fe0e0", "#3aa6b8", { belly: "#d8fbf6", stripe: "#3f8ab8", rot: 16, flip: 1 }),
    fish(546, 306, 62, "#ff9fb8", "#e86a9a", { belly: "#ffe0ea", stripe: "#d85a8a", rot: -6, flip: 1 }),
    fish(116, 300, 54, "#a8e6a0", "#5ab87a", { belly: "#e6fbe0", rot: -20, flip: 1 }),
    fish(214, 566, 58, "#c9b8ff", "#8a78e0", { belly: "#f0eaff", stripe: "#7a68d0", rot: 8, flip: -1 }),
    fish(520, 520, 70, "#ffb347", "#e8703a", { belly: "#ffe6c8", stripe: "#e8604a", rot: -14, flip: -1 }),
    // little alarm bubbles by fish
    bubble(126, 406, 5, 0.75), bubble(112, 390, 3.4, 0.7), bubble(462, 186, 5, 0.75), bubble(480, 168, 3.2, 0.65), bubble(178, 542, 4, 0.7),
  );
  // loose gears & bubbles drifting
  s.add(
    gear(502, 438, 17, 8, "#e8b25a", "#0c3a56", 20, 0.9),
    gear(76, 206, 13, 7, "#f2c46a", "#0c3a56", 4, 0.8),
    gear(238, 108, 10, 6, "#d99a3e", "#0c3a56", 16, 0.75),
    bubble(60, 508, 8, 0.6), bubble(176, 226, 7, 0.6), bubble(544, 380, 9, 0.55), bubble(470, 570, 7, 0.55),
    bubble(232, 290, 5, 0.6), bubble(408, 130, 6, 0.6), bubble(316, 470, 6, 0.55), bubble(40, 360, 5, 0.55),
  );
  // tiny bioluminescent motes
  s.add(
    dust(4646, 40, [40, 560], [560, 760], 140, ["#8ff0e8", "#ffe08a", "#bff4f0"], { rMax: 2.4, sparkle: 0.32, oMin: 0.25, oMax: 0.8 }),
    sparkle(120, 116, 7, "#d8fbf6", 0.85),
    sparkle(556, 148, 8, "#bff4f0", 0.85),
    sparkle(266, 648, 6, "#ffe08a", 0.8),
    sparkle(408, 690, 6, "#bff4f0", 0.8),
  );
  s.vignette(0.44, "#03101e");
}

/* ================================================================== */
/* 47 — The Lighthouse Library                                         */
/* ================================================================== */

export function card47(s: Scene): void {
  const sky = s.lin([
    [0, "#0a1234"],
    [0.28, "#152456"],
    [0.52, "#2c3d78"],
    [0.72, "#5a4f88"],
    [0.86, "#9a6a80"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(4701, 90, [0, 0, 600, 380], ["#ffffff", "#ffe9b0", "#bcd6ff"], { rMin: 0.6, rMax: 1.9, sparkle: 0.2, sparkleR: 5, oMin: 0.35, oMax: 0.95 }));
  // crescent moon upper-left
  s.add(
    s.halo(76, 108, 90, "#ffe2a0", 0.5, 0.35),
    crescent(80, 108, 34, "#ffe9a8", -28, 1, `filter="${s.glow(6, 2)}"`),
    `<circle cx="106" cy="96" r="6" fill="#fff6dc" opacity="0.9"/>`,
  );
  // night clouds
  s.add(
    cloud(470, 96, 190, "#243470", 0.55),
    cloud(560, 258, 170, "#3a4882", 0.45),
    cloud(120, 280, 160, "#2a3870", 0.42),
    cloudBank(540, 14, 220, "#5a4a82", 0.4, 620, 0.5),
  );
  s.add(gull(420, 180, 0.55, "#d8d0f0", 0.7, 3), gull(458, 164, 0.42, "#d8d0f0", 0.65, 3));

  // SEA
  const sea = s.linAt([[0, "#2a4a88"], [0.3, "#1a3870"], [0.65, "#122a5a"], [1, "#0a1a40"]], 300, 566, 300, 800);
  s.add(`<rect x="0" y="562" width="600" height="238" fill="${sea}"/>`);
  s.add(
    `<ellipse cx="300" cy="566" rx="360" ry="26" fill="#ffd08a" opacity="0.28"/>`,
    // moon glade
    `<ellipse cx="80" cy="640" rx="46" ry="70" fill="${s.radAt([[0, "#ffe6b0", 0.3], [1, "#ffe6b0", 0]], 80, 640, 80)}"/>`,
    // wave bands
    waveBand(612, 7, 120, "#1c3c7a", 0.4, 820, { opacity: 0.55 }),
    waveBand(656, 9, 150, "#22468a", 1.4, 820, { opacity: 0.5 }),
    waveBand(712, 10, 170, "#17346c", 2.2, 820, { opacity: 0.6 }),
    waveBand(764, 12, 190, "#102858", 0.2, 820, { opacity: 0.7 }),
  );
  // tiny lighthouse light reflection on water
  for (let i = 0; i < 10; i++) {
    const y = 592 + i * 17;
    const w = 34 + i * 7;
    s.add(`<ellipse cx="${332 + Math.sin(i * 1.1) * 14}" cy="${y}" rx="${w}" ry="3" fill="#ffe08a" opacity="${f(0.42 - i * 0.03)}"/>`);
  }
  // whitecaps & little waves
  for (const [x, y, w, o] of [[70, 650, 34, 0.5], [150, 704, 40, 0.45], [510, 690, 36, 0.5], [420, 742, 46, 0.45], [60, 764, 44, 0.5], [540, 770, 40, 0.45], [250, 784, 52, 0.4]] as const) {
    s.add(strokePath(`M${x} ${y} q${w * 0.25} -6 ${w * 0.5} 0 q${w * 0.25} 6 ${w * 0.5} 0`, "#8fb2e8", 2.6, `opacity="${o}"`));
  }
  // little sailboat with a lantern
  s.add(
    s.halo(504, 612, 40, "#ffcf6b", 0.5, 0.4),
    `<g transform="translate(504 640)">` +
      `<ellipse cx="0" cy="14" rx="40" ry="8" fill="#081a3a" opacity="0.5"/>` +
      `<path d="M-34 4 L34 4 L22 18 L-22 18 Z" fill="#3a2a4a"/><path d="M-34 4 L34 4" stroke="#c9923a" stroke-width="3"/>` +
      `<path d="M0 4 L0 -64" stroke="#7a5a4a" stroke-width="3.4"/>` +
      `<path d="M4 -60 C30 -42 34 -18 30 0 L4 0 Z" fill="${s.linAt([[0, "#fff3dc"], [1, "#e8c8a0"]], 4, -60, 30, 0)}"/>` +
      `<path d="M-4 -52 C-28 -36 -30 -14 -26 -2 L-4 -2 Z" fill="${s.linAt([[0, "#ffe6c0"], [1, "#c99a78"]], -4, -52, -28, -2)}"/>` +
      `<circle cx="8" cy="-8" r="6" fill="#ffe08a" filter="${s.glow(3, 1)}"/>` +
      `<path d="M2 0 L14 0 L12 8 L4 8 Z" fill="#3a2a4a"/>` +
      `</g>`,
    `<ellipse cx="504" cy="666" rx="26" ry="5" fill="#ffcf6b" opacity="0.25"/>`,
  );

  // BEAMS sweeping from the lantern room
  const beamR = s.linAt([[0, "#fff0b8", 0.62], [0.45, "#ffd98a", 0.3], [1, "#ffd98a", 0]], 244, 214, 600, 210);
  const beamL = s.linAt([[0, "#fff0b8", 0.45], [0.6, "#ffd98a", 0.16], [1, "#ffd98a", 0]], 210, 214, 0, 200);
  s.add(
    `<path d="M240 204 L600 76 L600 318 Z" fill="${beamR}" filter="${s.blur(5)}"/>`,
    `<path d="M214 206 L0 138 L0 276 Z" fill="${beamL}" filter="${s.blur(5)}"/>`,
  );

  // ROCKY ISLAND
  s.add(
    `<path d="M8 800 C16 740 54 690 112 664 C168 640 282 636 352 676 C402 704 432 752 444 800 Z" fill="${s.linAt([[0, "#4a4a72"], [0.55, "#2c2c50"], [1, "#14142e"]], 60, 660, 300, 800)}"/>`,
    `<path d="M30 800 C42 750 74 706 126 680 C186 654 280 650 344 688 C384 712 408 750 418 800 Z" fill="#222244" opacity="0.55"/>`,
    // cliff facets
    `<g fill="none" stroke="#6a6a9a" stroke-width="2.6" opacity="0.45" stroke-linecap="round">` +
      `<path d="M88 722 L130 700 L176 712 M58 764 L108 736 L158 752 M210 666 L250 684 L296 670 M318 706 L356 728 L392 762 M148 792 L188 766 L232 780 M300 792 L332 770"/>` +
      `</g>`,
    // grassy top
    ridge([[46, 676], [112, 654], [196, 646], [286, 650], [346, 668], [388, 704]], "#2f6a5e", 720, { opacity: 0.85 }),
    grassTuft(72, 664, 24, "#3f8a6a"), grassTuft(340, 672, 24, "#3f8a6a"), grassTuft(372, 692, 26, "#357a60"), grassTuft(104, 650, 20, "#4a9a76"),
    wildflower(392, 706, 26, 8, "#ffd166", "#e8933a", "#2f6a5e", 6, 3),
    wildflower(64, 684, 26, 8, "#ffd6e0", "#ffd166", "#2f6a5e", 6, -3),
    // stone steps from door
    `<g fill="#6a6a96"><rect x="266" y="666" width="34" height="8" rx="3"/><rect x="292" y="676" width="36" height="8" rx="3"/><rect x="316" y="688" width="38" height="8" rx="3"/><rect x="340" y="702" width="42" height="9" rx="3"/></g>`,
  );

  // LIGHTHOUSE LIBRARY TOWER
  // main shaft (cream stone, tapered)
  const tower = s.linAt([[0, "#fff0d0"], [0.4, "#f2d2a8"], [0.78, "#d9a478"], [1, "#a86a58"]], 130, 240, 330, 670);
  s.add(
    ellipse(228, 676, 118, 18, "#0e1028", 'opacity="0.5"'),
    `<path d="M126 668 L170 244 L282 244 L326 668 Z" fill="${tower}" stroke="#7a4a3e" stroke-width="3"/>`,
    // coral lighthouse bands
    `<path d="M162 318 L288 318 L291 350 L159 350 Z" fill="#e2645a"/>`,
    `<path d="M145 566 L307 566 L311 598 L141 598 Z" fill="#e2645a"/>`,
    `<path d="M130 642 L322 642 L326 668 L126 668 Z" fill="#d2544e"/>`,
    `<path d="M165 322 L285 322" stroke="#ffb09a" stroke-width="4" opacity="0.55"/>`,
    `<path d="M148 570 L303 570" stroke="#ffb09a" stroke-width="4" opacity="0.55"/>`,
    // stone blocks & side windows
    `<g fill="none" stroke="#b9826a" stroke-width="2" opacity="0.45">` +
      `<path d="M152 380 L302 380 M148 420 L306 420 M146 468 L308 468 M144 520 L312 520 M150 618 L304 618"/>` +
      `<path d="M168 360 L166 380 M264 360 L266 380 M176 400 L174 420 M280 400 L282 420 M160 450 L158 468 M294 450 L296 468 M156 500 L154 520 M300 500 L302 520"/>` +
      `</g>`,
    // little narrow windows with warm light on side faces (top)
    `<path d="M182 288 L182 304 A8 8 0 0 1 198 304 L198 288 Z" fill="#3a2a3a"/><path d="M184 292 L184 304 A6 6 0 0 1 196 304 L196 292 Z" fill="#ffe08a" opacity="0.85"/>`,
    `<path d="M262 288 L262 304 A8 8 0 0 1 278 304 L278 288 Z" fill="#3a2a3a"/><path d="M264 292 L264 304 A6 6 0 0 1 276 304 L276 292 Z" fill="#ffe08a" opacity="0.85"/>`,
    // climbing vines & flowers on tower right side
    strokePath("M286 560 C302 536 280 512 298 488 C308 472 292 456 300 438", "#3f8a62", 4),
    leaf(296, 548, 20, -24, "#4faa72", "#a8e6b8"), leaf(292, 522, 18, -150, "#3f9a68", "#9fe0b0"),
    leaf(296, 500, 19, 12, "#58b27c", "#b4ecc4"), leaf(300, 474, 17, -30, "#4faa72", "#a8e6b8"),
    leaf(298, 452, 18, -140, "#3f9a68", "#9fe0b0"),
    flowerHead(300, 536, 7, "#ff9fb8", "#ffe08a"), flowerHead(304, 486, 6, "#ffd6e0", "#ffe08a"), flowerHead(302, 448, 7, "#ffd166", "#e8933a"),
  );
  // CUTAWAY LIBRARY INTERIOR
  const cutD = "M162 614 L162 388 A64 64 0 0 1 290 388 L290 614 Z";
  const cutClip = s.clipRaw(`<path d="${cutD}"/>`);
  s.add(
    `<path d="${cutD}" fill="${s.radAt([[0, "#fff4cc"], [0.45, "#ffd88a"], [0.8, "#e09a54"], [1, "#9a5a34"]], 224, 460, 170)}"/>`,
    `<g clip-path="${cutClip}">` +
      // horizontal floors
      [450, 512, 574].map((y) => `<rect x="158" y="${y}" width="136" height="7" fill="#8a5030"/><rect x="158" y="${y}" width="136" height="2" fill="#ffd08a" opacity="0.5"/>`).join("") +
      // curved back bookshelves per floor (left side)
      (() => {
        let out = "";
        const floors = [
          { top: 388, base: 450 },
          { top: 458, base: 512 },
          { top: 520, base: 574 },
          { top: 582, base: 614 },
        ];
        const colors = ["#c93a4e", "#3a8ab8", "#e8a84a", "#4aa88a", "#8a6ac8", "#f2d8a8", "#d96a4a", "#3a6aa8"];
        const r = rng(4711);
        floors.forEach((fl, fi) => {
          const shelfH = fl.base - fl.top - 8;
          const rows = fi === 3 ? 1 : 2;
          for (let row = 0; row < rows; row++) {
            const baseY = fl.base - 6 - row * (shelfH / rows + 2);
            const bookH = Math.min(20, shelfH / rows - 3);
            let x = 168;
            while (x < 252) {
              const w = 4 + Math.floor(r() * 3);
              const h = bookH * (0.72 + r() * 0.28);
              const c = colors[Math.floor(r() * colors.length)];
              if (r() < 0.86) out += `<rect x="${f(x)}" y="${f(baseY - h)}" width="${w}" height="${f(h)}" rx="1" fill="${c}"/>`;
              x += w + 1.2;
            }
            out += `<rect x="164" y="${f(baseY)}" width="90" height="3.4" fill="#7a4428"/>`;
          }
        });
        return out;
      })() +
      // spiral staircase on the right wall
      (() => {
        let out = `<path d="M262 612 C282 560 240 530 262 486 C282 448 246 420 258 388" fill="none" stroke="#8a5030" stroke-width="8" stroke-linecap="round"/>`;
        for (let i = 0; i < 19; i++) {
          const y = 606 - i * 11.4;
          const cx = 262 + 12 * Math.sin(i * 1.35);
          out += `<rect x="${f(cx - 14)}" y="${f(y)}" width="28" height="4.4" rx="1.5" fill="${i % 2 ? "#c98a52" : "#e0a868"}"/>`;
        }
        out += `<path d="M272 612 C294 560 252 530 274 486 C294 448 258 420 270 388" fill="none" stroke="#ffe0a0" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>`;
        return out;
      })() +
      // tiny readers
      `<g transform="translate(198 448)"><circle cx="0" cy="-19" r="6.4" fill="#4a2a2c"/><path d="M-8 -12 C-8 -22 8 -22 8 -12 L10 0 L-10 0 Z" fill="#3a5a8a"/><path d="M-10 -9 L10 -8 L8 2 L-8 2 Z" fill="#fff3d0"/><path d="M0 -9 L0 2" stroke="#c98a52" stroke-width="1.4"/><circle cx="7" cy="-26" r="4" fill="#ffe08a" filter="${s.glow(2.5, 1)}"/></g>`,
      `<g transform="translate(208 510)"><circle cx="0" cy="-21" r="6" fill="#5a3a2a"/><path d="M-7 -14 L7 -14 L9 0 L-9 0 Z" fill="#c94a5a"/><circle cx="6" cy="-26" r="5" fill="#3a2a2c"/></g>`,
      `<g transform="translate(196 572)"><circle cx="0" cy="-18" r="6" fill="#4a2a2c"/><path d="M-8 -11 C-8 -20 8 -20 8 -11 L9 2 L-9 2 Z" fill="#4a9a8a"/><rect x="-11" y="-8" width="9" height="12" rx="2" fill="#fff3d0" transform="rotate(-14 -6 -2)"/></g>`,
      // hanging lamps inside
      ...[
        [214, 394, 18],
        [250, 440, 14],
        [182, 470, 14],
        [232, 534, 14],
        [186, 594, 12],
      ].map(([lx, ly, lr]) => s.halo(lx, ly, lr * 3, "#fff0b8", 0.65, 0.36) + `<path d="M${lx} ${ly - lr * 1.8} L${lx} ${ly - lr * 0.6}" stroke="#8a5030" stroke-width="2"/><circle cx="${lx}" cy="${ly}" r="${lr * 0.48}" fill="#fff6dc" filter="${s.glow(3, 1)}"/>`).join("") +
      // warm inner vignette at arch top
      `<path d="M162 388 A64 64 0 0 1 290 388 L290 404 L162 404 Z" fill="#8a5030" opacity="0.35"/>` +
      `</g>`,
    // cutaway frame
    `<path d="${cutD}" fill="none" stroke="#7a4632" stroke-width="8"/>`,
    `<path d="${cutD}" fill="none" stroke="#ffe0b0" stroke-width="3" opacity="0.85"/>`,
    // tiny arched door at base
    `<path d="M208 668 L208 630 A18 18 0 0 1 244 630 L244 668 Z" fill="#7a3a34"/>`,
    `<path d="M212 666 L212 632 A14 14 0 0 1 240 632 L240 666 Z" fill="${s.lin([[0, "#ffe6a0"], [1, "#e89a4a"]])}"/>`,
    `<path d="M226 618 L226 666" stroke="#8a5030" stroke-width="2.6"/>`,
  );

  // GALLERY, LANTERN ROOM & ROOF
  s.add(
    // gallery deck & railing
    `<rect x="150" y="236" width="152" height="12" rx="3" fill="#3a3a64"/>`,
    `<rect x="150" y="236" width="152" height="4" rx="2" fill="#8a8ab8" opacity="0.7"/>`,
    [156, 190, 262, 296].map((x) => `<rect x="${x - 3}" y="210" width="6" height="28" rx="2" fill="#3a3a64"/>`).join(""),
    `<rect x="150" y="210" width="152" height="4.4" rx="2" fill="#3a3a64"/>`,
    // glass lantern room
    `<rect x="184" y="182" width="84" height="54" fill="${s.lin([[0, "#d8f2f8"], [1, "#7ab4d0"]])}" opacity="0.85"/>`,
    `<circle cx="226" cy="210" r="22" fill="#fffbe4" filter="${s.glow(8, 2)}"/>`,
    `<circle cx="226" cy="210" r="26" fill="${s.radAt([[0, "#fffbe4", 0.95], [0.45, "#ffe08a", 0.55], [1, "#ffd166", 0]], 226, 210, 28)}"/>`,
    `<g stroke="#3a3a64" stroke-width="3.4" fill="none"><rect x="184" y="182" width="84" height="54"/><path d="M205 182 L205 236 M247 182 L247 236 M184 208 L268 208"/></g>`,
    // coral dome roof & finial
    `<path d="M174 186 C182 152 206 138 226 138 C246 138 270 152 278 186 Z" fill="${s.linAt([[0, "#f27462"], [0.5, "#d9544a"], [1, "#9a3040"]], 174, 186, 278, 138)}"/>`,
    `<path d="M184 178 C196 162 214 154 232 152" fill="none" stroke="#ffb09a" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M226 138 L226 112" stroke="#c9923a" stroke-width="4" stroke-linecap="round"/>`,
    `<circle cx="226" cy="110" r="7" fill="#ffd166"/>`,
    star5(226, 96, 6, "#ffe08a", 0.95),
  );

  // little stack of books & lantern by the door
  s.add(
    `<g transform="translate(272 664)">` +
      `<rect x="-16" y="-8" width="32" height="8" rx="2" fill="#3a8ab8"/><rect x="-13" y="-15" width="27" height="7" rx="2" fill="#c93a4e"/><rect x="-10" y="-21" width="21" height="6" rx="2" fill="#e8a84a"/>` +
      `<path d="M-14 -12 L14 -12 M-11 -18 L12 -18" stroke="#fff3d0" stroke-width="1.6" opacity="0.7"/>` +
      `</g>`,
    s.halo(270, 636, 30, "#ffcf6b", 0.6, 0.4),
    `<path d="M264 640 L276 640 L274 654 L266 654 Z" fill="#ffe08a" filter="${s.glow(3, 1)}"/><path d="M264 640 L262 634 L278 634 L276 640 Z" fill="#c9923a"/>`,
    strokePath("M270 626 L270 622", "#c9923a", 2.4),
  );

  // seabirds
  s.add(gull(360, 300, 0.56, "#fff3dc", 0.8, 3), gull(404, 274, 0.44, "#fff3dc", 0.75, 3), gull(494, 392, 0.5, "#ffe9c8", 0.7, 3));
  // sparkles & dust in beam
  s.add(
    dust(4747, 34, [270, 200], [570, 220], 70, ["#fff3cf", "#ffe08a", "#fff"], { rMax: 2.6, sparkle: 0.45, oMin: 0.3, oMax: 0.85 }),
    sparkle(532, 150, 8, "#fff6dc", 0.9),
    sparkle(470, 314, 6, "#ffe9a8", 0.85),
    sparkle(346, 176, 7, "#fff3cf", 0.85),
    sparkle(116, 420, 6, "#ffe9a8", 0.75),
    sparkle(556, 510, 6, "#fff", 0.8),
  );
  s.vignette(0.4, "#060a1e");
}

/* ================================================================== */
/* 48 — The Star Orchard                                               */
/* ================================================================== */

function starFruit(_s: Scene, aura: string, x: number, y: number, r: number, rot = 0, color = "#ffe08a", withStem = true): string {
  return (
    (withStem ? `<path d="M${f(x)} ${f(y - r * 1.5)} Q${f(x + r * 0.2)} ${f(y - r * 2.2)} ${f(x + r * 0.5)} ${f(y - r * 2.6)}" fill="none" stroke="#7a5a3a" stroke-width="${f(Math.max(1.6, r * 0.12))}" stroke-linecap="round"/>` : "") +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 2.8)}" fill="${aura}"/>` +
    star5(x, y, r * 1.42, color, 0.3, -90 + rot, 0.5) +
    star5(x, y, r, color, 1, -90 + rot, 0.5) +
    star5(x, y, r * 0.52, "#fffbe4", 0.9, -90 + rot, 0.5) +
    `<circle cx="${f(x - r * 0.24)}" cy="${f(y - r * 0.3)}" r="${f(r * 0.1)}" fill="#fff" opacity="0.9"/>`
  );
}

export function card48(s: Scene): void {
  const sky = s.lin([
    [0, "#0a0c30"],
    [0.3, "#1c1850"],
    [0.58, "#352266"],
    [0.78, "#4a2a6e"],
    [1, "#2a1a4a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(4801, 105, [0, 0, 600, 430], ["#ffffff", "#ffe9b0", "#c8d2ff"], { rMin: 0.6, rMax: 2, sparkle: 0.22, sparkleR: 6, oMin: 0.35, oMax: 0.95 }));
  // crescent moon
  s.add(
    s.halo(492, 110, 110, "#ffe2a0", 0.5, 0.34),
    crescent(496, 110, 46, "#ffecb0", -24, 1, `filter="${s.glow(7, 2)}"`),
    `<circle cx="466" cy="92" r="3.4" fill="#fff6dc"/><circle cx="520" cy="138" r="2.6" fill="#fff6dc"/>`,
  );
  s.add(
    cloud(106, 150, 190, "#2c2260", 0.5),
    cloud(556, 268, 170, "#3a2a6a", 0.45),
    cloud(66, 330, 150, "#2a2060", 0.42),
  );

  // far orchard hills
  s.add(
    ridge([[0, 560], [100, 530], [210, 552], [330, 526], [450, 550], [540, 532], [600, 548]], "#232a54", 820, { opacity: 0.95 }),
    ridge([[0, 596], [120, 574], [260, 592], [400, 570], [520, 590], [600, 578]], "#1c364e", 820, { opacity: 0.95 }),
  );
  // orchard ground
  s.add(
    ridge([[0, 636], [120, 612], [280, 626], [430, 606], [560, 624], [600, 634]], s.linAt([[0, "#27565a"], [0.45, "#1c4450"], [1, "#102c3e"]], 0, 610, 600, 800), 820),
    ridge([[0, 736], [150, 712], [310, 734], [460, 714], [600, 736]], s.linAt([[0, "#1a3e4a"], [1, "#0c2436"]], 0, 712, 300, 800), 820),
  );
  // winding orchard path
  s.add(
    `<path d="M310 640 C270 672 340 700 286 734 C250 758 286 784 320 800 L620 800 L620 756 C520 750 470 730 452 706 C430 678 380 658 348 640 Z" fill="#2a3a56" opacity="0.7"/>`,
  );
  // distant rows of small star trees
  const smallTrees: Array<[number, number, number, string]> = [
    [58, 628, 46, "#1c3e4c"], [140, 614, 40, "#204652"], [472, 612, 48, "#1c3e4c"], [556, 620, 52, "#234a54"], [380, 624, 36, "#1e4250"], [92, 664, 54, "#193846"], [520, 664, 58, "#1a3a48"],
  ];
  for (const [x, y, h, c] of smallTrees) {
    s.add(roundTree(x, y, h * 0.5, h * 0.52, "#3a2a3a", c, "#2f5c66"));
    const rr = rng(x * 3 + y);
    for (let i = 0; i < 4; i++) {
      s.add(dot(x + (rr() - 0.5) * h * 0.7, y - h * 0.62 + (rr() - 0.5) * h * 0.5, 2.2, "#ffe08a", 0.85));
    }
  }
  // wooden fence across mid-ground
  s.add(
    `<g stroke="#5a4058" stroke-width="5" stroke-linecap="round" fill="none">` +
      Array.from({ length: 9 }, (_, i) => {
        const x = 40 + i * 40;
        const y = 672 + Math.sin(i * 0.5) * 8;
        return `<path d="M${x} ${y} L${x} ${y + 34}"/>`;
      }).join("") +
      `<path d="M36 682 C160 674 300 692 398 680" stroke-width="4"/><path d="M36 696 C160 688 300 706 398 694" stroke-width="4"/>` +
      `</g>`,
  );

  // shared star-aura gradient
  const aura = s.rad([[0, "#ffd980", 0.55], [0.42, "#ffbe5a", 0.24], [1, "#ffbe5a", 0]]);

  // BACKGROUND CANOPY LAYER
  s.add(
    `<g>` +
      `<ellipse cx="120" cy="392" rx="98" ry="84" fill="#173e48"/>` +
      `<ellipse cx="244" cy="306" rx="112" ry="92" fill="#1b4850"/>` +
      `<ellipse cx="356" cy="356" rx="104" ry="86" fill="#183e4a"/>` +
      `<ellipse cx="420" cy="420" rx="82" ry="66" fill="#143640"/>` +
      `<ellipse cx="100" cy="468" rx="84" ry="62" fill="#143640"/>` +
      `<ellipse cx="240" cy="428" rx="118" ry="72" fill="#1d4c52"/>` +
      `</g>`,
  );
  // tree trunk & limbs
  s.add(
    `<ellipse cx="236" cy="708" rx="120" ry="18" fill="#081826" opacity="0.55"/>`,
    `<path d="M196 710 C206 654 188 600 178 548 C170 502 150 470 118 438 L138 426 C164 452 182 480 194 512 C206 470 228 430 256 398 L274 410 C248 442 228 480 220 522 C236 508 262 496 292 490 L296 508 C258 518 230 544 222 580 C214 622 218 664 234 708 Z" fill="${s.linAt([[0, "#5a3c52"], [0.45, "#3c283e"], [1, "#22182e"]], 180, 420, 260, 710)}"/>`,
    `<path d="M186 690 C196 640 182 588 174 548" fill="none" stroke="#8a6272" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M204 640 C202 600 212 556 220 524" fill="none" stroke="#2a1a30" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    // roots
    `<path d="M196 710 C170 700 146 704 128 716 C154 718 178 718 200 716 Z" fill="#2c1c32"/>`,
    `<path d="M234 710 C260 700 286 704 304 718 C278 720 252 718 230 716 Z" fill="#2c1c32"/>`,
    // branch twigs
    `<path d="M178 548 C152 522 124 512 96 516 M256 398 C286 372 318 366 348 372 M118 438 C96 420 72 418 52 426" fill="none" stroke="#3c283e" stroke-width="9" stroke-linecap="round"/>`,
  );
  // FRONT CANOPY CLUSTERS
  const blobs: Array<[number, number, number, string, string]> = [
    [86, 404, 72, "#1f5458", "#2f7270"],
    [156, 352, 84, "#266262", "#3a8a7c"],
    [248, 292, 92, "#2a6a64", "#469a82"],
    [342, 332, 88, "#235e5e", "#3c8a7a"],
    [416, 396, 74, "#1d5058", "#31787a"],
    [306, 412, 78, "#215a5c", "#37847a"],
    [176, 448, 74, "#1c4c54", "#2f7470"],
    [92, 486, 58, "#17424c", "#286468"],
    [402, 470, 56, "#143c48", "#246068"],
  ];
  let canopy = "";
  for (const [cx, cy, r, c, hi] of blobs) {
    canopy +=
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>` +
      `<g fill="${hi}" opacity="0.65">` +
      `<circle cx="${cx - r * 0.32}" cy="${cy - r * 0.34}" r="${r * 0.42}"/>` +
      `<circle cx="${cx + r * 0.3}" cy="${cy - r * 0.2}" r="${r * 0.28}"/>` +
      `<circle cx="${cx - r * 0.1}" cy="${cy - r * 0.52}" r="${r * 0.24}"/>` +
      `</g>` +
      `<g fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity="0.4">` +
      `<path d="M${cx - r * 0.5} ${cy + r * 0.1} q${r * 0.2} ${-r * 0.2} ${r * 0.4} 0 M${cx + r * 0.1} ${cy + r * 0.36} q${r * 0.2} ${-r * 0.18} ${r * 0.36} 0"/>` +
      `</g>`;
  }
  s.add(canopy);

  // HANGING STARS (ripe starfruit)
  const stars: Array<[number, number, number, number]> = [
    [74, 386, 12, 8], [118, 456, 14, -12], [150, 340, 15, 14], [194, 424, 13, -6],
    [246, 256, 16, 10], [286, 332, 14, -14], [330, 288, 13, 6], [374, 366, 15, 12],
    [426, 338, 12, -8], [454, 418, 13, 16], [404, 470, 11, -10], [352, 438, 12, 4],
    [128, 500, 12, -16], [72, 476, 10, 10], [280, 410, 13, -4],
    // smaller distant ones
    [252, 196, 7, 0], [308, 230, 6, 12], [190, 286, 8, -8], [418, 276, 8, 10], [560, 190, 6, 0], [48, 188, 6, 0],
  ];
  let starStr = "";
  for (const [x, y, r, rot] of stars) {
    // hang string to canopy
    starStr += starFruit(s, aura, x, y, r, rot, r > 12 ? "#ffe08a" : "#ffd166");
  }
  s.add(starStr);
  // hero star being picked (glowing brightest) near farmer's hand
  s.add(starFruit(s, aura, 210, 398, 19, 8, "#fff0a8"));

  // LADDER leaning into canopy
  s.add(
    `<g stroke-linecap="round">` +
      `<path d="M322 728 L224 386" stroke="#8a5a44" stroke-width="9"/>` +
      `<path d="M346 722 L246 382" stroke="#8a5a44" stroke-width="9"/>` +
      `<path d="M322 728 L224 386" stroke="#d49a62" stroke-width="4"/>` +
      `<path d="M346 722 L246 382" stroke="#d49a62" stroke-width="4"/>` +
      Array.from({ length: 14 }, (_, i) => {
        const t = (i + 0.6) / 14;
        const x1 = 322 - 98 * t;
        const y1 = 728 - 342 * t;
        const x2 = 346 - 100 * t;
        const y2 = 722 - 340 * t;
        return `<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="#c98a52" stroke-width="5.4"/><path d="M${f(x1)} ${f(y1 - 1.5)} L${f(x2)} ${f(y2 - 1.5)}" stroke="#f2c088" stroke-width="2"/>`;
      }).join("") +
      `</g>`,
  );
  // lantern hanging from a branch
  s.add(
    strokePath("M292 508 C300 480 310 468 322 462", "#3a2a3e", 3),
    s.halo(324, 484, 54, "#ffb347", 0.62, 0.4),
    `<path d="M314 464 L334 464 L330 480 L318 480 Z" fill="#c9923a"/><rect x="316" y="480" width="16" height="22" rx="5" fill="#ffe08a" filter="${s.glow(4, 2)}"/><rect x="313" y="500" width="22" height="5" rx="2.4" fill="#c9923a"/>`,
    `<path d="M316 484 L320 498 M324 484 L324 498 M332 484 L328 498" stroke="#c9803a" stroke-width="1.8" opacity="0.65"/>`,
  );

  // FARMER ON THE LADDER (reaching for the hero star)
  s.add(
    `<g transform="translate(274 560) rotate(-4)">` +
      // legs & boots on rung
      `<path d="M-14 -36 C-18 -22 -18 -8 -16 2" fill="none" stroke="#3f6e88" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M8 -36 C8 -22 10 -8 12 2" fill="none" stroke="#3f6e88" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M-26 2 L-10 2 L-8 10 L-28 10 Z" fill="#4a2e2a"/><path d="M6 2 L22 2 L26 10 L6 10 Z" fill="#4a2e2a"/>` +
      // torso: plaid shirt + overalls
      `<path d="M-20 -78 C-24 -60 -22 -40 -16 -32 L18 -32 C24 -42 24 -62 18 -78 Z" fill="${s.linAt([[0, "#ffd08a"], [0.55, "#e8a05a"], [1, "#c97842"]], -20, -78, 20, -32)}"/>` +
      `<path d="M-16 -58 L16 -58 L18 -32 L-16 -32 Z" fill="#3f6e88"/>` +
      `<path d="M-12 -78 L-8 -58 M12 -78 L8 -58" stroke="#3f6e88" stroke-width="5" stroke-linecap="round"/>` +
      `<rect x="-15" y="-52" width="12" height="12" rx="2" fill="#356078"/>` +
      // raised arm reaching up-left to star
      `<path d="M-14 -74 C-34 -88 -52 -112 -66 -144" fill="none" stroke="#e8a05a" stroke-width="12" stroke-linecap="round"/>` +
      `<path d="M-10 -70 C-28 -82 -46 -104 -60 -134" fill="none" stroke="#ffd08a" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
      `<circle cx="-66" cy="-150" r="7.5" fill="#f6c8a8"/>` +
      // other hand gripping ladder
      `<path d="M16 -74 C28 -66 34 -52 24 -44" fill="none" stroke="#e8a05a" stroke-width="11" stroke-linecap="round"/>` +
      `<circle cx="22" cy="-43" r="6.5" fill="#f6c8a8"/>` +
      // head & straw hat
      `<circle cx="-4" cy="-98" r="18" fill="#f6c8a8"/>` +
      `<path d="M-22 -100 C-24 -116 -12 -122 -4 -120 C8 -122 18 -114 16 -100 C8 -108 0 -108 -6 -104 C-12 -108 -18 -106 -22 -100 Z" fill="#5a3028"/>` +
      `<circle cx="-12" cy="-96" r="2.6" fill="#2e1a1c"/><circle cx="-11.4" cy="-97" r="0.9" fill="#fff"/>` +
      `<path d="M-18 -88 Q-13 -84 -8 -88" fill="none" stroke="#b0624a" stroke-width="2.2" stroke-linecap="round"/>` +
      `<circle cx="-16" cy="-91" r="4.6" fill="#ff9f90" opacity="0.45"/>` +
      `<ellipse cx="-2" cy="-114" rx="36" ry="9" fill="#e8b85a"/>` +
      `<path d="M-22 -116 C-20 -136 14 -136 18 -116 Z" fill="#f6cf72"/>` +
      `<path d="M-21 -117 C-8 -124 8 -124 17 -117 L17 -111 C8 -117 -8 -117 -21 -111 Z" fill="#3f6e88"/>` +
      `</g>`,
  );

  // CHILD WITH BASKET OF STARS (ground right)
  s.add(
    ellipse(390, 722, 56, 10, "#081826", 'opacity="0.5"'),
    `<g transform="translate(402 716)">` +
      // legs
      `<rect x="-12" y="-22" width="10" height="24" rx="4" fill="#3a2a4a"/><rect x="4" y="-22" width="10" height="24" rx="4" fill="#3a2a4a"/>` +
      `<path d="M-16 -2 L-4 -2 L-4 4 L-18 4 Z" fill="#2a1c30"/><path d="M2 -2 L14 -2 L18 4 L2 4 Z" fill="#2a1c30"/>` +
      // dress/coat
      `<path d="M-20 -22 C-22 -46 -14 -64 0 -66 C14 -64 22 -46 20 -22 Z" fill="${s.linAt([[0, "#ff9f7a"], [0.55, "#e86a6a"], [1, "#b84462"]], -20, -66, 20, -22)}"/>` +
      `<path d="M-16 -52 C-4 -44 8 -44 18 -50" fill="none" stroke="#ffd0a0" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>` +
      // arms holding basket (in front, left)
      `<path d="M-14 -58 C-28 -56 -36 -48 -36 -40" fill="none" stroke="#e86a6a" stroke-width="9" stroke-linecap="round"/>` +
      `<circle cx="-36" cy="-38" r="5.5" fill="#f6c8a8"/>` +
      // head, braids & hair
      `<circle cx="2" cy="-84" r="19" fill="#f6c8a8"/>` +
      `<path d="M-17 -88 C-18 -106 6 -112 18 -98 C10 -102 0 -102 -6 -96 C-10 -100 -14 -96 -17 -88 Z" fill="#4a2832"/>` +
      `<path d="M-16 -84 C-28 -82 -32 -72 -28 -62 C-22 -68 -20 -76 -16 -78 Z" fill="#4a2832"/>` +
      `<path d="M16 -98 C26 -90 28 -78 24 -70 C20 -78 16 -86 12 -90 Z" fill="#4a2832"/>` +
      `<circle cx="-24" cy="-60" r="4" fill="#ffd166"/><circle cx="20" cy="-72" r="4" fill="#ffd166"/>` +
      `<circle cx="-8" cy="-84" r="2.8" fill="#2e1a1c"/><circle cx="-9" cy="-85" r="0.9" fill="#fff"/>` +
      `<path d="M-14 -76 Q-9 -72 -4 -76" fill="none" stroke="#b0624a" stroke-width="2.2" stroke-linecap="round"/>` +
      `<circle cx="-13" cy="-80" r="4.8" fill="#ff9f90" opacity="0.45"/>` +
      `</g>` +
      // basket brimming with stars (held in front)
      `<g transform="translate(350 688)">` +
      `<circle cx="0" cy="-16" r="58" fill="${aura}"/>` +
      `<path d="M-30 -8 L30 -8 L22 26 L-22 26 Z" fill="${s.linAt([[0, "#e8b06a"], [0.5, "#c98a4a"], [1, "#8a5a30"]], -30, -8, 30, 26)}"/>` +
      `<path d="M-28 -4 L28 -4 M-25 6 L25 6 M-23 15 L23 15" stroke="#8a5a30" stroke-width="2" opacity="0.55"/>` +
      `<path d="M-20 -6 L-14 24 M-8 -6 L-4 24 M6 -6 L4 24 M18 -6 L14 24" stroke="#f2c88a" stroke-width="1.8" opacity="0.5"/>` +
      `<path d="M-30 -8 L30 -8" stroke="#7a4a2c" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M-24 -8 C-20 -34 20 -34 24 -8" fill="none" stroke="#c98a4a" stroke-width="4.4" stroke-linecap="round"/>` +
      starFruit(s, aura, -12, -16, 10, -10, "#ffe08a", false) +
      starFruit(s, aura, 8, -20, 11, 14, "#fff0a8", false) +
      starFruit(s, aura, 22, -8, 8, 0, "#ffd166", false) +
      starFruit(s, aura, -2, -30, 8, 22, "#ffd166", false) +
      `</g>`,
  );

  // ground basket & crate + fallen stars
  s.add(
    `<g transform="translate(96 736)">` +
      `<circle cx="0" cy="-14" r="46" fill="${aura}"/>` +
      `<ellipse cx="0" cy="22" rx="38" ry="7" fill="#06141e" opacity="0.5"/>` +
      `<path d="M-28 -6 L28 -6 L20 22 L-20 22 Z" fill="${s.linAt([[0, "#e8b06a"], [0.5, "#c98a4a"], [1, "#8a5a30"]], -28, -6, 28, 22)}"/>` +
      `<path d="M-26 -2 L26 -2 M-23 8 L23 8 M-21 16 L21 16" stroke="#8a5a30" stroke-width="2" opacity="0.55"/>` +
      `<path d="M-28 -6 L28 -6" stroke="#7a4a2c" stroke-width="5" stroke-linecap="round"/>` +
      starFruit(s, aura, -10, -14, 9, 8, "#ffe08a", false) + starFruit(s, aura, 10, -18, 10, -8, "#fff0a8", false) +
      `</g>`,
    `<g transform="translate(486 742)"><rect x="-34" y="-22" width="68" height="34" rx="4" fill="${s.linAt([[0, "#8a6a52"], [1, "#4a342c"]], 0, -22, 0, 12)}"/><path d="M-34 -10 L34 -10 M-34 2 L34 2 M-16 -22 L-16 12 M12 -22 L12 12" stroke="#3a2822" stroke-width="3" opacity="0.6"/></g>`,
    starFruit(s, aura, 470, 722, 9, -8, "#ffe08a", false),
    starFruit(s, aura, 494, 718, 11, 12, "#fff0a8", false),
    starFruit(s, aura, 512, 728, 7, 0, "#ffd166", false),
    starFruit(s, aura, 268, 762, 8, 10, "#ffe08a", false),
    starFruit(s, aura, 540, 768, 10, -12, "#fff0a8", false),
  );

  // foreground grass, flowers & sparkles
  s.add(
    grassTuft(58, 796, 40, "#10303c"), grassTuft(190, 786, 30, "#123440"), grassTuft(342, 792, 34, "#10303c"), grassTuft(578, 796, 38, "#0c2834"),
    grassTuft(250, 724, 24, "#1c4450"), grassTuft(556, 712, 26, "#1a404c"),
    wildflower(34, 786, 36, 10, "#ffd6e0", "#ffe08a", "#1a404c", 6, 3),
    wildflower(584, 760, 38, 11, "#ff9fb8", "#ffe08a", "#183a46", 6, -4),
    dust(4848, 34, [60, 420], [540, 700], 160, ["#ffe08a", "#ffd166", "#fff3cf"], { rMax: 2.6, sparkle: 0.45, oMin: 0.25, oMax: 0.85 }),
    sparkle(562, 330, 7, "#fff6dc", 0.9),
    sparkle(36, 300, 6, "#ffe9a8", 0.85),
    sparkle(436, 190, 7, "#fff", 0.85),
    sparkle(188, 150, 6, "#ffe9a8", 0.85),
  );
  s.vignette(0.4, "#05061c");
}

/* ================================================================== */
/* 49 — The Moon Jellyfish                                             */
/* ================================================================== */

function moonJelly(
  s: Scene,
  x: number,
  y: number,
  r: number,
  tentacles: number,
  seed: number,
  glowColor = "#ffe6a8",
  tentColor = "#ffd6a8",
  faceCute = false,
): string {
  const rr = rng(seed);
  let g = s.halo(x, y + r * 0.1, r * 2.6, glowColor, 0.42, 0.38);
  // tentacles
  const tent: string[] = [];
  for (let i = 0; i < tentacles; i++) {
    const tx = x + (i / Math.max(1, tentacles - 1) - 0.5) * r * 1.5;
    const len = r * (1.6 + rr() * 1.8);
    const sway = (rr() - 0.5) * r * 0.8;
    const pts: Pt[] = [];
    for (let k = 0; k <= 4; k++) {
      pts.push([tx + Math.sin(k * 1.3 + i * 1.7 + seed) * r * 0.16 + (sway * k) / 4, y + r * 0.55 + (len * k) / 4]);
    }
    tent.push(`<path d="${smoothPath(pts)}" fill="none" stroke="${tentColor}" stroke-width="${f(Math.max(1.4, r * 0.055))}" stroke-linecap="round" opacity="${f(0.55 + rr() * 0.3)}"/>`);
  }
  g += tent.join("");
  // frilly oral arms
  for (let i = 0; i < 3; i++) {
    const ox = x + (i - 1) * r * 0.36;
    g += `<path d="M${f(ox)} ${f(y + r * 0.4)} C${f(ox - r * 0.22)} ${f(y + r * 0.9)} ${f(ox + r * 0.24)} ${f(y + r * 1.3)} ${f(ox - r * 0.08)} ${f(y + r * 1.75)}" fill="none" stroke="#fff3dc" stroke-width="${f(r * 0.13)}" stroke-linecap="round" opacity="0.42"/>`;
  }
  // bell dome
  const bell = `M${f(x - r)} ${f(y + r * 0.42)} C${f(x - r * 1.02)} ${f(y - r * 0.78)} ${f(x + r * 1.02)} ${f(y - r * 0.78)} ${f(x + r)} ${f(y + r * 0.42)} C${f(x + r * 0.86)} ${f(y + r * 0.72)} ${f(x + r * 0.38)} ${f(y + r * 0.8)} ${f(x)} ${f(y + r * 0.8)} C${f(x - r * 0.38)} ${f(y + r * 0.8)} ${f(x - r * 0.86)} ${f(y + r * 0.72)} ${f(x - r)} ${f(y + r * 0.42)} Z`;
  g +=
    `<path d="${bell}" fill="${s.radAt([[0, "#fffbe8", 0.98], [0.4, "#ffedb4", 0.92], [0.78, "#f6c87a", 0.8], [1, "#d99a6a", 0.55]], x - r * 0.25, y - r * 0.35, r * 1.5)}" stroke="#fff6e0" stroke-width="${f(Math.max(1.6, r * 0.035))}" stroke-opacity="0.7"/>` +
    // moon-like maria patches
    `<g fill="#e0a86a" opacity="0.32">` +
    `<ellipse cx="${f(x - r * 0.42)}" cy="${f(y - r * 0.16)}" rx="${f(r * 0.2)}" ry="${f(r * 0.13)}" transform="rotate(-18 ${f(x - r * 0.42)} ${f(y - r * 0.16)})"/>` +
    `<ellipse cx="${f(x + r * 0.34)}" cy="${f(y - r * 0.26)}" rx="${f(r * 0.15)}" ry="${f(r * 0.1)}"/>` +
    `<ellipse cx="${f(x + r * 0.5)}" cy="${f(y + r * 0.08)}" rx="${f(r * 0.13)}" ry="${f(r * 0.09)}"/>` +
    `<ellipse cx="${f(x - r * 0.12)}" cy="${f(y - r * 0.4)}" rx="${f(r * 0.11)}" ry="${f(r * 0.07)}"/>` +
    `</g>` +
    // rim glow line
    `<path d="M${f(x - r * 0.9)} ${f(y + r * 0.4)} C${f(x - r * 0.6)} ${f(y + r * 0.68)} ${f(x + r * 0.6)} ${f(y + r * 0.68)} ${f(x + r * 0.9)} ${f(y + r * 0.4)}" fill="none" stroke="#fff6dc" stroke-width="${f(r * 0.09)}" stroke-linecap="round" opacity="0.7"/>` +
    // scalloped frill along rim
    Array.from({ length: 9 }, (_, i) => {
      const fx = x + ((i / 8) - 0.5) * r * 1.72;
      const fy = y + r * (0.62 + Math.cos(((i / 8) - 0.5) * Math.PI) * 0.14);
      return `<circle cx="${f(fx)}" cy="${f(fy)}" r="${f(r * 0.12)}" fill="#ffd6c0" opacity="0.72"/>`;
    }).join("") +
    // four-leaf clover gonads (moon jelly signature)
    `<g fill="none" stroke="#f2a4b4" stroke-width="${f(Math.max(2, r * 0.055))}" opacity="0.8">` +
    [0, 90, 180, 270].map((a) => `<path d="M${f(x)} ${f(y + r * 0.06)} q${f(r * 0.22)} ${f(-r * 0.02)} ${f(r * 0.2)} ${f(-r * 0.19)}" transform="rotate(${a + 45} ${f(x)} ${f(y + r * 0.06)})"/>`).join("") +
    `</g>` +
    // glossy highlight
    `<path d="M${f(x - r * 0.62)} ${f(y - r * 0.12)} C${f(x - r * 0.52)} ${f(y - r * 0.44)} ${f(x - r * 0.18)} ${f(y - r * 0.56)} ${f(x + r * 0.06)} ${f(y - r * 0.56)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(2, r * 0.07))}" stroke-linecap="round" opacity="0.65"/>`;
  if (faceCute) {
    // sleepy little face on the smaller jellies
    g +=
      `<path d="M${f(x - r * 0.28)} ${f(y + r * 0.08)} q${f(r * 0.08)} ${f(r * 0.08)} ${f(r * 0.16)} 0" fill="none" stroke="#8a5a4a" stroke-width="${f(r * 0.045)}" stroke-linecap="round"/>` +
      `<path d="M${f(x + r * 0.12)} ${f(y + r * 0.08)} q${f(r * 0.08)} ${f(r * 0.08)} ${f(r * 0.16)} 0" fill="none" stroke="#8a5a4a" stroke-width="${f(r * 0.045)}" stroke-linecap="round"/>` +
      `<circle cx="${f(x - r * 0.34)}" cy="${f(y + r * 0.2)}" r="${f(r * 0.08)}" fill="#ff9fb0" opacity="0.45"/>` +
      `<circle cx="${f(x + r * 0.34)}" cy="${f(y + r * 0.2)}" r="${f(r * 0.08)}" fill="#ff9fb0" opacity="0.45"/>` +
      `<path d="M${f(x - r * 0.05)} ${f(y + r * 0.22)} q${f(r * 0.05)} ${f(r * 0.06)} ${f(r * 0.1)} 0" fill="none" stroke="#8a5a4a" stroke-width="${f(r * 0.035)}" stroke-linecap="round"/>`;
  }
  return g;
}

export function card49(s: Scene): void {
  const sea = s.lin([
    [0, "#061238"],
    [0.28, "#0a1e5a"],
    [0.58, "#0c2c66"],
    [0.82, "#081c48"],
    [1, "#040e2a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sea}"/>`);
  // moonlight from the surface
  s.add(
    `<path d="M0 0 L600 0 L600 26 C470 58 360 36 250 62 C150 84 60 56 0 78 Z" fill="#3a5ea8" opacity="0.5"/>`,
    lightShaft(s, [[200, 0], [300, 0], [400, 560], [80, 620]], "#8fb8ff", 0.16, 16),
    lightShaft(s, [[330, 0], [420, 0], [580, 480], [320, 560]], "#a8d8ff", 0.12, 16),
    lightShaft(s, [[70, 0], [150, 0], [60, 420], [-80, 460]], "#7fa8f0", 0.1, 14),
  );
  // surface ripples glow at very top
  for (const [x, y, w, o] of [[90, 40, 80, 0.3], [280, 30, 110, 0.32], [470, 46, 86, 0.26], [170, 84, 54, 0.18], [390, 90, 64, 0.16]] as const) {
    s.add(`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="5" fill="#cfe0ff" opacity="${o}"/>`);
  }
  // distant tiny jelly silhouettes & fish
  s.add(
    moonJelly(s, 76, 128, 26, 4, 4911, "#bfe0ff", "#cfe0ff", false),
    moonJelly(s, 542, 108, 22, 4, 4912, "#bfe0ff", "#cfe0ff", false),
    moonJelly(s, 452, 196, 30, 5, 4913, "#ffe6a8", "#ffd6a8", false),
    moonJelly(s, 88, 272, 34, 5, 4914, "#ffe6a8", "#ffd6a8", true),
    moonJelly(s, 528, 348, 42, 6, 4915, "#ffe6a8", "#ffd6a8", true),
  );
  // big Moon Jellyfish (hero)
  s.add(moonJelly(s, 300, 268, 124, 13, 4901, "#ffe6a8", "#ffd8b0", false));
  // extra sparkle & tiny stars scattered on the big bell
  s.add(
    sparkle(360, 214, 7, "#fffbe4", 0.85),
    sparkle(238, 250, 5, "#fffbe4", 0.8),
    sparkle(330, 316, 5, "#fff6dc", 0.75),
    // drifting glowing particles rising
    dust(4949, 34, [110, 520], [430, 420], 160, ["#ffe6a8", "#fff3dc", "#9fd8f0"], { rMax: 2.6, sparkle: 0.45, oMin: 0.25, oMax: 0.85 }),
    dust(4948, 22, [380, 360], [560, 660], 90, ["#ffe6a8", "#9fd8f0", "#fff"], { rMax: 2.2, sparkle: 0.4, oMin: 0.25, oMax: 0.8 }),
  );

  // TORCH BEAM from the diver toward the big jelly
  const beam = s.linAt([[0, "#fff0b0", 0.4], [0.55, "#ffe0a0", 0.14], [1, "#ffe0a0", 0]], 176, 604, 300, 330);
  s.add(`<path d="M172 598 L282 312 L368 372 Z" fill="${beam}" filter="${s.blur(7)}"/>`);

  // DIVER (lower left, floating & looking up in wonder)
  s.add(
    `<g transform="translate(140 640) rotate(-10)">` +
      // fins / flippers
      `<path d="M-18 96 C-34 112 -42 132 -34 140 C-20 134 -6 118 -2 102 Z" fill="#3fb0b8"/>` +
      `<path d="M12 98 C18 122 30 142 44 146 C48 132 38 112 28 96 Z" fill="#2f94a0"/>` +
      `<path d="M-22 104 C-32 116 -36 128 -32 134" fill="none" stroke="#8fe0e0" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
      // legs
      `<path d="M-14 40 C-20 62 -20 82 -14 98" fill="none" stroke="#1c3e6a" stroke-width="22" stroke-linecap="round"/>` +
      `<path d="M14 40 C20 62 20 82 14 98" fill="none" stroke="#16345c" stroke-width="22" stroke-linecap="round"/>` +
      // air tank on back
      `<rect x="-38" y="-44" width="26" height="76" rx="11" fill="#c9a24a"/><rect x="-34" y="-38" width="7" height="60" rx="3" fill="#ffe6a0" opacity="0.55"/><rect x="-38" y="-6" width="26" height="6" fill="#7a5a2a"/>` +
      // torso suit
      `<path d="M-26 -52 C-34 -30 -30 22 -22 48 L22 48 C32 24 34 -26 24 -50 Z" fill="${s.linAt([[0, "#2f5f9a"], [0.5, "#1e4276"], [1, "#122a52"]], -30, -50, 30, 48)}"/>` +
      // belt & buckle
      `<rect x="-27" y="30" width="54" height="11" rx="4" fill="#c9923a"/><rect x="-8" y="28" width="18" height="15" rx="3" fill="#ffe0a0"/><circle cx="1" cy="35" r="4" fill="#8a5a2a"/>` +
      // chest patch light
      `<circle cx="10" cy="-24" r="6" fill="#7fe0e8" filter="${s.glow(3, 2)}"/>` +
      // far arm pointing up in wonder
      `<path d="M22 -42 C40 -58 52 -78 58 -102" fill="none" stroke="#1e4276" stroke-width="15" stroke-linecap="round"/>` +
      `<circle cx="59" cy="-106" r="8" fill="#f2c88a"/>` +
      `<path d="M56 -112 L64 -118" stroke="#f2c88a" stroke-width="5" stroke-linecap="round"/>` +
      // near arm holding torch
      `<path d="M-20 -38 C-30 -20 -34 2 -28 14" fill="none" stroke="#2f5f9a" stroke-width="16" stroke-linecap="round"/>` +
      `<circle cx="-28" cy="17" r="8.5" fill="#f2c88a"/>` +
      `<rect x="-38" y="12" width="22" height="16" rx="5" fill="#c9923a" transform="rotate(-32 -27 20)"/>` +
      `<rect x="-50" y="4" width="14" height="20" rx="4" fill="#ffe08a" filter="${s.glow(4, 2)}"/>` +
      // collar & brass helmet
      `<ellipse cx="0" cy="-52" rx="34" ry="12" fill="#c9923a"/>` +
      `<circle cx="2" cy="-88" r="36" fill="${s.radAt([[0, "#ffe9b0"], [0.4, "#e8b85a"], [0.78, "#b97e34"], [1, "#7a4e20"]], -10, -104, 50)}"/>` +
      `<circle cx="2" cy="-88" r="36" fill="none" stroke="#6e4218" stroke-width="3"/>` +
      // rivets around helmet
      [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const rad = (a * Math.PI) / 180;
        return `<circle cx="${f(2 + Math.cos(rad) * 30)}" cy="${f(-88 + Math.sin(rad) * 30)}" r="2.6" fill="#fff0b8" opacity="0.85"/>`;
      }).join("") +
      // front glass port with diver's face
      `<circle cx="10" cy="-88" r="23" fill="#7ab8d8"/><circle cx="10" cy="-88" r="20" fill="${s.radAt([[0, "#fff3d0"], [0.55, "#ffd6a0"], [1, "#c98a5a"]], 6, -94, 26)}"/>` +
      `<circle cx="4" cy="-90" r="2.8" fill="#2e1a1c"/><circle cx="19" cy="-90" r="2.8" fill="#2e1a1c"/><circle cx="4.8" cy="-91" r="0.9" fill="#fff"/><circle cx="19.8" cy="-91" r="0.9" fill="#fff"/>` +
      `<path d="M6 -78 Q12 -72 19 -78" fill="none" stroke="#8a4a3a" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="1" cy="-82" r="4" fill="#ff9f90" opacity="0.5"/><circle cx="22" cy="-82" r="4" fill="#ff9f90" opacity="0.5"/>` +
      `<path d="M-6 -100 C-2 -107 6 -110 12 -110" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
      // side porthole
      `<circle cx="-25" cy="-86" r="9" fill="#c9923a" stroke="#7a4e20" stroke-width="2.4"/><circle cx="-25" cy="-86" r="5.5" fill="#8fd0e8"/>` +
      // air hose trailing up-left
      `<path d="M-34 -76 C-62 -84 -74 -108 -66 -136 C-58 -160 -38 -166 -30 -150" fill="none" stroke="#c9a24a" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M-34 -76 C-62 -84 -74 -108 -66 -136" fill="none" stroke="#ffe6a0" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>` +
      `</g>`,
  );

  // bubbles rising from diver & jellies
  s.add(
    bubble(126, 528, 8, 0.7), bubble(114, 494, 5, 0.65), bubble(136, 466, 10, 0.6), bubble(120, 428, 4.4, 0.6),
    bubble(154, 438, 6, 0.55), bubble(86, 100, 10, 0.5), bubble(470, 600, 9, 0.55), bubble(496, 562, 5, 0.5),
    bubble(548, 604, 12, 0.5), bubble(562, 560, 6, 0.45), bubble(42, 452, 7, 0.5), bubble(66, 420, 4, 0.5),
  );

  // seabed silhouettes & glowing coral
  s.add(
    ridge([[0, 732], [80, 704], [170, 724], [270, 696], [380, 720], [480, 700], [560, 720], [600, 706]], "#081a3e", 820, { opacity: 0.95 }),
    ridge([[0, 764], [120, 744], [250, 762], [390, 738], [520, 758], [600, 748]], "#051230", 820),
    // glowing sea plants
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M42 790 C28 754 54 732 40 704" stroke="#2f8aa0" stroke-width="8" opacity="0.8"/>` +
      `<path d="M70 794 C82 762 60 744 76 718" stroke="#3fa8b0" stroke-width="6" opacity="0.75"/>` +
      `<path d="M548 792 C534 758 560 736 546 708" stroke="#2f8aa0" stroke-width="8" opacity="0.8"/>` +
      `<path d="M578 794 C590 764 570 746 584 722" stroke="#3fa8b0" stroke-width="6" opacity="0.7"/>` +
      `<path d="M486 788 C478 770 490 758 482 744" stroke="#4ac0c0" stroke-width="5" opacity="0.75"/>` +
      `</g>` +
      `<g fill="#ff9fb8" opacity="0.8"><circle cx="40" cy="702" r="6"/><circle cx="76" cy="716" r="5"/><circle cx="546" cy="706" r="6"/><circle cx="584" cy="720" r="5"/></g>` +
      `<g fill="#ffd166" opacity="0.7"><circle cx="40" cy="702" r="2.4"/><circle cx="546" cy="706" r="2.4"/></g>` +
      // shells & tiny starfish on seabed
      `<g transform="translate(200 770)">${star5(0, 0, 14, "#ff9f8a", 0.85, -90, 0.44)}</g>` +
      `<g transform="translate(430 774)"><path d="M0 -10 C10 -8 11 6 0 10 C-11 6 -10 -8 0 -10 Z" fill="#c9a0e0" opacity="0.8"/></g>`,
  );
  s.add(
    sparkle(332, 152, 8, "#fff6dc", 0.95),
    sparkle(190, 186, 6, "#ffe9a8", 0.85),
    sparkle(430, 260, 6, "#fff", 0.85),
    sparkle(542, 210, 7, "#ffe9a8", 0.85),
    sparkle(46, 340, 6, "#cfe0ff", 0.8),
    sparkle(252, 610, 6, "#ffe9a8", 0.75),
  );
  s.vignette(0.44, "#020818");
}

/* ================================================================== */
/* 50 — The Bell Tower Birds                                           */
/* ================================================================== */

function songbird(
  x: number,
  y: number,
  sc: number,
  body: string,
  wing: string,
  belly: string,
  opts: { rot?: number; fly?: boolean; open?: boolean; beak?: string; eye?: string; crest?: string; tail?: string } = {},
): string {
  const { rot = 0, fly = false, open = false, beak = "#ffb03a", eye = "#241828", crest, tail = wing } = opts;
  const q = (v: number) => String(Math.round(v * 100) / 100);
  if (fly) {
    return (
      `<g transform="translate(${q(x)} ${q(y)}) rotate(${q(rot)}) scale(${q(sc)})">` +
      // tail
      `<path d="M-18 2 C-36 -4 -50 -10 -62 -6 C-52 2 -48 8 -56 16 C-40 14 -28 10 -16 8 Z" fill="${tail}"/>` +
      // far wing
      `<path d="M2 -4 C12 -24 30 -38 50 -42 C42 -28 36 -16 28 -4 Z" fill="${wing}" opacity="0.85"/>` +
      // body
      `<path d="M-26 2 C-22 -14 -4 -20 12 -16 C24 -12 30 0 24 10 C14 18 -10 18 -26 2 Z" fill="${body}"/>` +
      `<path d="M-16 8 C-4 16 12 14 22 8 C12 16 -4 18 -16 8 Z" fill="${belly}" opacity="0.9"/>` +
      // near wing raised
      `<path d="M-4 -8 C-8 -30 -26 -52 -52 -62 C-44 -44 -40 -28 -44 -12 C-32 -16 -18 -14 -4 -8 Z" fill="${wing}"/>` +
      `<path d="M-8 -14 C-14 -30 -28 -46 -44 -54" fill="none" stroke="${belly}" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>` +
      // head
      `<circle cx="20" cy="-14" r="11" fill="${body}"/>` +
      (crest ? `<path d="M14 -23 C14 -32 20 -36 24 -34 C22 -30 20 -26 20 -22 Z" fill="${crest}"/>` : "") +
      `<circle cx="24" cy="-16" r="2.6" fill="${eye}"/><circle cx="24.8" cy="-17" r="0.9" fill="#fff"/>` +
      (open
        ? `<path d="M29 -16 L42 -20 L30 -11 Z" fill="${beak}"/><path d="M29 -11 L40 -6 L28 -8 Z" fill="${beak}" opacity="0.85"/>`
        : `<path d="M29 -15 L40 -11 L29 -8 Z" fill="${beak}"/>`) +
      `</g>`
    );
  }
  return (
    `<g transform="translate(${q(x)} ${q(y)}) rotate(${q(rot)}) scale(${q(sc)})">` +
    // tail
    `<path d="M-10 8 C-24 14 -38 20 -48 30 C-34 28 -22 26 -8 20 Z" fill="${tail}"/>` +
    `<path d="M-8 12 C-20 22 -28 32 -32 42 C-22 36 -12 30 -2 22 Z" fill="${tail}" opacity="0.85"/>` +
    // feet
    `<path d="M-8 28 L-8 40 M2 28 L2 40 M-14 40 L8 40 M-4 40 L12 40" stroke="${beak}" stroke-width="3" stroke-linecap="round"/>` +
    // body
    `<path d="M-18 24 C-26 4 -16 -20 2 -24 C20 -22 28 0 22 22 C12 34 -8 34 -18 24 Z" fill="${body}"/>` +
    `<path d="M-8 24 C-2 34 12 32 20 20 C16 32 -2 36 -8 24 Z" fill="${belly}"/>` +
    // wing
    `<path d="M-2 -8 C12 -10 22 2 16 16 C6 22 -8 18 -12 8 C-10 2 -8 -4 -2 -8 Z" fill="${wing}"/>` +
    `<path d="M0 0 C8 2 12 8 10 14" fill="none" stroke="${belly}" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>` +
    // head
    `<circle cx="10" cy="-34" r="16" fill="${body}"/>` +
    (crest ? `<path d="M2 -46 C0 -58 10 -62 14 -56 C10 -54 8 -50 8 -44 Z" fill="${crest}"/>` : "") +
    `<circle cx="15" cy="-37" r="3.6" fill="${eye}"/><circle cx="16.2" cy="-38.4" r="1.2" fill="#fff"/>` +
    `<path d="M22 -30 L38 -34 L24 -24 Z" fill="${beak}"/>` +
    (open ? `<path d="M24 -23 L36 -18 L22 -19 Z" fill="${beak}" opacity="0.85"/><path d="M25 -25 L34 -26 L25 -22 Z" fill="#7a2f2a"/>` : "") +
    `<ellipse cx="8" cy="-28" rx="5" ry="3.4" fill="#ff9f90" opacity="0.4"/>` +
    `</g>`
  );
}

export function card50(s: Scene): void {
  const sky = s.lin([
    [0, "#3f9bd8"],
    [0.3, "#79c4e8"],
    [0.55, "#b8e2ee"],
    [0.75, "#ffe6b8"],
    [0.9, "#ffd08a"],
    [1, "#ffc078"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // warm sun upper-left
  s.add(
    s.halo(96, 126, 240, "#fff4cc", 0.72, 0.32),
    `<circle cx="96" cy="126" r="46" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 96, 126, 50)}" filter="${s.glow(9, 2)}"/>`,
  );
  for (let i = 0; i < 6; i++) {
    const a = -0.5 + i * 0.55;
    s.add(`<path d="M${f(96 + Math.cos(a) * 64)} ${f(126 + Math.sin(a) * 64)} L${f(96 + Math.cos(a - 0.05) * 210)} ${f(126 + Math.sin(a - 0.05) * 210)} L${f(96 + Math.cos(a + 0.05) * 210)} ${f(126 + Math.sin(a + 0.05) * 210)} Z" fill="#fff6d6" opacity="0.18"/>`);
  }
  // painterly clouds
  s.add(
    cloud(510, 132, 210, "#fff8ec", 0.9),
    cloud(360, 86, 150, "#fff4e2", 0.82),
    cloud(64, 300, 170, "#fff6e8", 0.8),
    cloud(556, 356, 190, "#fff2e0", 0.82),
    cloud(196, 204, 120, "#fffaf0", 0.72),
    cloudBank(600, 22, 240, "#fff0d8", 0.4, 720, 0.55),
    cloud(84, 574, 190, "#fff4e4", 0.75),
    cloud(540, 566, 180, "#fff2e0", 0.72),
  );
  s.add(gull(268, 152, 0.55, "#7a5a5a", 0.55, 3), gull(304, 136, 0.42, "#7a5a5a", 0.5, 3));

  // distant hills & town
  s.add(
    ridge([[0, 632], [110, 598], [230, 620], [360, 590], [480, 616], [600, 592]], "#8fb89a", 820, { opacity: 0.9 }),
    ridge([[0, 690], [140, 664], [300, 682], [460, 656], [600, 676]], "#6a9a7a", 820, { opacity: 0.95 }),
    cityRow(5001, 724, "#d9a07a", "#fff0a8", 12, 56, 128, 0.55, 0.95, ["#c9664e", "#b8544e", "#d47a56", "#9a4a56"]),
    cityRow(5002, 790, "#8a5a58", "#ffd980", 9, 64, 140, 0.5, 1, ["#b85046", "#8a3a4e", "#c25e4a"]),
  );
  // town trees & church spire
  s.add(
    roundTree(54, 760, 46, 34, "#5a4038", "#3f7a5a", "#7fc084"),
    roundTree(548, 776, 54, 38, "#5a4038", "#356e54", "#6fb87c"),
    roundTree(486, 742, 34, 26, "#5a4038", "#3f7a5a", "#7fc084"),
    `<g transform="translate(110 708)"><rect x="-10" y="-46" width="20" height="48" fill="#c99a7a"/><path d="M-14 -46 L0 -82 L14 -46 Z" fill="#b8544e"/><circle cx="0" cy="-50" r="5" fill="#ffe08a"/></g>`,
  );

  // LEANING BELL TOWER (rotated group)
  const tw = `<g transform="translate(322 728) rotate(7)">`;
  const stoneL = s.linAt([[0, "#fff0d0"], [0.45, "#f2d0a4"], [0.8, "#d49a78"], [1, "#a8685a"]], -64, 0, 64, -520);
  s.add(
    ellipse(344, 738, 118, 20, "#3a3048", 'opacity="0.38"'),
    tw +
      // shaft
      `<path d="M-66 4 L-48 -470 L48 -470 L66 4 Z" fill="${stoneL}" stroke="#8a5446" stroke-width="3"/>` +
      // horizontal stone courses
      `<g fill="none" stroke="#b9826a" stroke-width="2" opacity="0.48">` +
      `<path d="M-62 -50 L62 -50 M-59 -110 L59 -110 M-56 -170 L56 -170 M-54 -230 L54 -230 M-51 -290 L51 -290 M-50 -350 L50 -350 M-49 -410 L49 -410"/>` +
      `<path d="M-40 -50 L-38 -110 M26 -50 L28 -110 M-30 -110 L-28 -170 M36 -110 L38 -170 M-44 -170 L-42 -230 M18 -170 L20 -230 M-20 -230 L-18 -290 M40 -230 L42 -290 M-34 -290 L-32 -350 M24 -290 L26 -350 M-16 -350 L-14 -410 M30 -350 L32 -410"/>` +
      `</g>` +
      // decorative coral band mid tower
      `<path d="M-58 -320 L58 -320 L57 -338 L-57 -338 Z" fill="#e0685a"/>` +
      `<g fill="#ffe09a">${[-42, -21, 0, 21, 42].map((x) => `<circle cx="${x}" cy="-329" r="4"/>`).join("")}</g>` +
      // small arched windows with warm light
      [
        [-16, -398],
        [16, -250],
        [-10, -140],
      ].map(([wx, wy]) =>
        `<path d="M${wx - 11} ${wy + 26} L${wx - 11} ${wy - 4} A11 11 0 0 1 ${wx + 11} ${wy - 4} L${wx + 11} ${wy + 26} Z" fill="#3a2a3c"/>` +
        `<path d="M${wx - 7} ${wy + 23} L${wx - 7} ${wy - 3} A7 7 0 0 1 ${wx + 7} ${wy - 3} L${wx + 7} ${wy + 23} Z" fill="#ffe08a" opacity="0.85"/>` +
        `<ellipse cx="${wx}" cy="${wy + 29}" rx="15" ry="4" fill="#c9906a"/>`,
      ).join("") +
      // base door
      `<path d="M-28 4 L-28 -44 A28 28 0 0 1 28 -44 L28 4 Z" fill="#5a3438"/>` +
      `<path d="M-22 4 L-22 -42 A22 22 0 0 1 22 -42 L22 4 Z" fill="${s.lin([[0, "#ffd88a"], [1, "#d97a4a"]])}"/>` +
      `<path d="M0 -64 L0 4" stroke="#8a4a3a" stroke-width="3"/>` +
      // climbing ivy & blossoms on the shaft
      strokePath("M-56 -10 C-68 -70 -46 -120 -58 -180 C-64 -220 -50 -260 -56 -300", "#3f8a5e", 4.4) +
      leaf(-60, -44, 22, -160, "#4faa6e", "#a8e6b8") + leaf(-56, -82, 20, -20, "#3f9a64", "#9fe0b0") +
      leaf(-60, -136, 22, -150, "#58b27c", "#b4ecc4") + leaf(-56, -196, 20, -24, "#4faa6e", "#a8e6b8") +
      leaf(-58, -256, 20, -140, "#3f9a64", "#9fe0b0") +
      flowerHead(-62, -58, 7, "#ff9fb8", "#ffe08a") + flowerHead(-54, -158, 7, "#ffd6e0", "#ffe08a") + flowerHead(-58, -286, 8, "#ffd166", "#e8933a") +
      // cornice under belfry
      `<rect x="-68" y="-488" width="136" height="18" rx="4" fill="#e8bc90"/>` +
      `<rect x="-68" y="-488" width="136" height="5" rx="2" fill="#ffe9c8" opacity="0.7"/>` +
      Array.from({ length: 7 }, (_, i) => `<path d="M${-60 + i * 20} -470 L${-50 + i * 20} -470 L${-55 + i * 20} -462 Z" fill="#b97a62"/>`).join("") +
      // belfry interior
      `<rect x="-52" y="-602" width="104" height="118" fill="${s.linAt([[0, "#4a3a62"], [0.5, "#2c2244"], [1, "#1c1632"]], -52, -602, 52, -484)}"/>` +
      // belfry stone face with 3 arched openings (drawn as columns + arches)
      `<rect x="-56" y="-602" width="13" height="118" fill="#e8bc90"/><rect x="43" y="-602" width="13" height="118" fill="#d9a878"/>` +
      `<path d="M-43 -500 L-43 -562 A14 14 0 0 1 -15 -562 L-15 -500 Z" fill="#d9a878"/>` +
      `<path d="M-39 -504 L-39 -562 A10 10 0 0 1 -19 -562 L-19 -504 Z" fill="#231c3a"/>` +
      `<path d="M15 -500 L15 -562 A14 14 0 0 1 43 -562 L43 -500 Z" fill="#d9a878"/>` +
      `<path d="M19 -504 L19 -562 A10 10 0 0 1 39 -562 L39 -504 Z" fill="#231c3a"/>` +
      `<path d="M-15 -500 L-15 -574 A15 15 0 0 1 15 -574 L15 -500 Z" fill="#e8bc90"/>` +
      `<path d="M-12 -502 L-12 -574 A12 12 0 0 1 12 -574 L12 -502 Z" fill="#231c3a"/>` +
      // spandrel arcs
      `<g fill="none" stroke="#b97a62" stroke-width="2.4" opacity="0.5"><path d="M-52 -584 C-40 -596 -28 -590 -26 -576 M26 -576 C28 -590 40 -596 52 -584"/></g>` +
      // bell yoke & bronze bell
      `<rect x="-24" y="-582" width="48" height="9" rx="4" fill="#6a4428"/><rect x="-30" y="-586" width="60" height="5" rx="2.4" fill="#8a5a34"/>` +
      `<path d="M-12 -574 L12 -574 L12 -566 L-12 -566 Z" fill="#8a5a34"/>` +
      `<path d="M0 -566 C-7 -566 -9 -558 -10 -548 C-12 -534 -18 -522 -24 -514 C-28 -508 -22 -504 -14 -504 L14 -504 C22 -504 28 -508 24 -514 C18 -522 12 -534 10 -548 C9 -558 7 -566 0 -566 Z" fill="${s.linAt([[0, "#fff0b8"], [0.35, "#f2c26a"], [0.7, "#c98a34"], [1, "#7a4c1e"]], -24, -560, 24, -504)}" stroke="#6e4218" stroke-width="2.4"/>` +
      `<path d="M-16 -516 C-8 -510 8 -510 16 -516" fill="none" stroke="#8a5a2a" stroke-width="3" opacity="0.8"/>` +
      `<path d="M-14 -520 C-18 -532 -14 -548 -6 -558" fill="none" stroke="#fff6dc" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
      star5(0, -532, 8, "#8a5a2a", 0.55) +
      `<circle cx="0" cy="-498" r="6.5" fill="#c98a34"/><path d="M0 -494 L0 -488" stroke="#c98a34" stroke-width="4" stroke-linecap="round"/>` +
      // bell motion arcs
      `<g fill="none" stroke="#ffe08a" stroke-linecap="round"><path d="M-32 -548 C-38 -534 -38 -520 -32 -508" stroke-width="4" opacity="0.8"/><path d="M-38 -552 C-46 -534 -46 -516 -38 -502" stroke-width="3" opacity="0.55"/><path d="M32 -548 C38 -534 38 -520 32 -508" stroke-width="4" opacity="0.8"/><path d="M38 -552 C46 -534 46 -516 38 -502" stroke-width="3" opacity="0.55"/></g>` +
      // top cornice
      `<rect x="-62" y="-616" width="124" height="16" rx="4" fill="#e8bc90"/>` +
      `<rect x="-62" y="-616" width="124" height="5" rx="2" fill="#ffe9c8" opacity="0.7"/>` +
      // terracotta roof
      `<path d="M-66 -616 L0 -706 L66 -616 Z" fill="${s.linAt([[0, "#f28468"], [0.5, "#d9604e"], [1, "#a83c42"]], -66, -616, 66, -706)}"/>` +
      `<path d="M-52 -626 C-30 -654 -10 -672 2 -684" fill="none" stroke="#ffb49a" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
      `<g fill="none" stroke="#9a3440" stroke-width="2.2" opacity="0.45"><path d="M-50 -630 L50 -630 M-34 -650 L34 -650 M-18 -670 L18 -670"/></g>` +
      // finial & weathervane
      `<path d="M0 -706 L0 -734" stroke="#c9923a" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="0" cy="-708" r="7" fill="#ffd166"/>` +
      `<path d="M-20 -726 L14 -718 L-20 -710 Z" fill="#ffd166"/><path d="M-18 -718 L22 -718" stroke="#c9923a" stroke-width="3.4" stroke-linecap="round"/>` +
      `</g>`,
  );
  // rope hanging from belfry (drawn outside rotated group for simpler coords, approximate)
  s.add(strokePath("M354 170 C360 230 348 280 356 336", "#c9a26a", 4, 'stroke-dasharray="1 0"'));

  // NESTS & CHICKS on the tower
  s.add(
    // nest on side ledge (mid-right of tower, local rotated coords evaluated manually)
    `<g transform="translate(393 430) rotate(7)">` +
      `<ellipse cx="0" cy="0" rx="34" ry="13" fill="#8a5a34"/>` +
      `<path d="M-34 -2 C-26 -16 26 -16 34 -2 C20 6 -20 6 -34 -2 Z" fill="#6e4428"/>` +
      `<g stroke="#c98a4a" stroke-width="3" stroke-linecap="round" fill="none"><path d="M-32 -4 L-38 -12 M-22 2 L-30 10 M22 2 L30 10 M32 -4 L38 -12 M-10 6 L-6 14 M12 6 L10 14"/></g>` +
      // two chicks with open beaks
      `<g transform="translate(-12 -18)"><ellipse cx="0" cy="0" rx="13" ry="12" fill="#ffe08a"/><path d="M-8 -18 C-6 -26 4 -26 6 -18 Z" fill="#ffd166"/><circle cx="-4" cy="-4" r="2.4" fill="#2a1a1c"/><circle cx="6" cy="-4" r="2.4" fill="#2a1a1c"/><path d="M6 -2 L18 -6 L8 4 Z" fill="#ff8a3a"/><path d="M8 2 L16 8 L4 6 Z" fill="#e8602a"/></g>` +
      `<g transform="translate(14 -16)"><ellipse cx="0" cy="0" rx="12" ry="11" fill="#ffec9a"/><circle cx="-4" cy="-3" r="2.2" fill="#2a1a1c"/><circle cx="6" cy="-3" r="2.2" fill="#2a1a1c"/><path d="M-10 0 L-20 -2 L-10 5 Z" fill="#ff8a3a"/></g>` +
      `</g>`,
    // nest of eggs tucked on the right cornice
    `<g transform="translate(436 244) rotate(7)">` +
      `<ellipse cx="0" cy="0" rx="26" ry="11" fill="#8a5a34"/>` +
      `<path d="M-26 -2 C-18 -14 18 -14 26 -2 C16 6 -16 6 -26 -2 Z" fill="#6e4428"/>` +
      `<g stroke="#c98a4a" stroke-width="3" stroke-linecap="round" fill="none"><path d="M-24 -4 L-30 -10 M24 -4 L30 -10 M-8 6 L-4 12 M8 6 L6 12"/></g>` +
      `<ellipse cx="-8" cy="-11" rx="8" ry="7" fill="#fff3dc"/><ellipse cx="7" cy="-10" rx="7.4" ry="6.4" fill="#ffd6c0"/>` +
      `<ellipse cx="0" cy="-16" rx="7.4" ry="6.4" fill="#bfe6f0"/>` +
      `</g>`,
  );

  // BIRDS: perched on roof, belfry, bell, windows & rail
  s.add(
    songbird(250, 178, 0.78, "#4a9ae0", "#2f78c0", "#ffe6b0", { rot: -6, crest: "#ffd166", open: true }),
    songbird(346, 240, 0.62, "#ffd166", "#f2a03a", "#fff3d0", { rot: 5, open: true, beak: "#e8643a" }),
    songbird(322, 112, 0.68, "#ff8a6a", "#e05a4e", "#ffe0c8", { rot: -4, open: true }),
    songbird(272, 520, 0.56, "#4ac9b0", "#2f9e8a", "#e6fff4", { rot: 0, open: true }),
    songbird(402, 616, 0.62, "#b08ae8", "#8a62c8", "#f0e4ff", { rot: 8, open: true }),
    songbird(220, 694, 0.7, "#ff9fb8", "#e86a92", "#fff0f4", { rot: -8, open: true }),
  );
  // birds flying around the tower
  s.add(
    songbird(144, 330, 0.9, "#4a9ae0", "#2f78c0", "#ffe6b0", { rot: -18, fly: true, open: true, crest: "#ffd166" }),
    songbird(496, 176, 0.82, "#ff8a6a", "#e05a4e", "#ffe0c8", { rot: 12, fly: true, open: true }),
    songbird(526, 360, 0.72, "#ffd166", "#e8a03a", "#fff3d0", { rot: -8, fly: true, open: true }),
    songbird(88, 474, 0.74, "#4ac9b0", "#2f9e8a", "#e6fff4", { rot: 16, fly: true, open: true }),
    songbird(462, 498, 0.66, "#b08ae8", "#8a62c8", "#f0e4ff", { rot: -14, fly: true, open: true }),
    songbird(196, 118, 0.56, "#fff3dc", "#e8c8a0", "#fff8ec", { rot: 8, fly: true, open: true, crest: "#ff8a6a" }),
  );
  // a bird tugging the bell rope
  s.add(songbird(360, 352, 0.6, "#4a9ae0", "#2f78c0", "#ffe6b0", { rot: 10, open: true }));

  // SOUND WAVES & MUSICAL NOTES rising from the bell
  s.add(
    `<g fill="none" stroke="#fff6dc" stroke-linecap="round">` +
      `<path d="M300 186 C270 156 250 122 252 84" stroke-width="4" opacity="0.75"/>` +
      `<path d="M288 200 C246 164 220 120 222 72" stroke-width="3.4" opacity="0.55"/>` +
      `<path d="M314 176 C314 144 330 116 354 98" stroke-width="4" opacity="0.75"/>` +
      `<path d="M330 186 C340 156 362 130 392 118" stroke-width="3.2" opacity="0.55"/>` +
      `</g>`,
    note(262, 150, 0.7, "#fff6dc", { type: "beamed", rot: -10 }),
    note(206, 206, 0.58, "#ffe08a", { type: "eighth", rot: 12 }),
    note(322, 106, 0.62, "#ffd6e0", { type: "eighth", rot: -8 }),
    note(386, 148, 0.58, "#fff3c8", { type: "beamed", rot: 8 }),
    note(146, 262, 0.5, "#ffe08a", { type: "single", rot: -12 }),
    note(506, 250, 0.62, "#ffe9b0", { type: "eighth", rot: 10 }),
    note(548, 302, 0.5, "#fff3dc", { type: "beamed", rot: -6 }),
    note(76, 386, 0.45, "#ffd6e0", { type: "single", rot: 8 }),
    note(450, 102, 0.54, "#fff6dc", { type: "eighth", rot: -14 }),
    // little hearts & sparkles
    heart(362, 142, 8, "#ff9fb8", 'opacity="0.85"'),
    heart(236, 98, 6, "#ffd6c8", 'opacity="0.8"'),
    sparkle(298, 82, 7, "#fff6dc", 0.9),
    sparkle(424, 196, 7, "#ffe9a8", 0.85),
    sparkle(188, 420, 6, "#fff3dc", 0.85),
    sparkle(558, 420, 6, "#ffe9a8", 0.85),
  );
  // foreground rooftop corner with flowers
  s.add(
    `<path d="M0 758 L172 732 L196 800 L0 800 Z" fill="${s.linAt([[0, "#b85a4e"], [0.5, "#8a3e4a"], [1, "#5a2a3e"]], 0, 730, 100, 800)}"/>` +
      `<g fill="none" stroke="#e88a6a" stroke-width="2.6" opacity="0.5"><path d="M12 760 L168 738 M20 776 L176 756 M32 792 L184 774"/></g>` +
      `<path d="M0 758 L172 732" stroke="#ffb09a" stroke-width="5" opacity="0.6"/>` +
      grassTuft(136, 746, 30, "#3f8a5e") +
      wildflower(118, 742, 34, 10, "#ff9fb8", "#ffe08a", "#3f8a5e", 6, 3) +
      wildflower(154, 738, 28, 9, "#fff3dc", "#ffd166", "#3f8a5e", 6, -3) +
      `<path d="M468 800 L492 752 L600 736 L600 800 Z" fill="${s.linAt([[0, "#a84a46"], [1, "#56263a"]], 470, 800, 600, 740)}"/>` +
      `<path d="M492 752 L600 736" stroke="#ffb09a" stroke-width="5" opacity="0.55"/>` +
      grassTuft(524, 768, 26, "#3f8a5e"),
  );
  s.add(
    scatter(5050, 18, [60, 300, 560, 720], ["#fff6dc", "#ffe08a", "#ffd6e0", "#bfe6ff"], 2, 4.5, 0.45, 0.85),
    sparkle(44, 620, 6, "#fff6dc", 0.8),
    sparkle(580, 640, 6, "#ffe9a8", 0.8),
  );
  s.vignette(0.22, "#3a2a4e");
}

/* ================================================================== */
/* 51 — The Red Thread                                                 */
/* ================================================================== */

function roofCat(
  x: number,
  y: number,
  sc: number,
  flip: number,
  body: string,
  chest: string,
  ear: string,
  eye: string,
  opts: { stripes?: string; pawUp?: boolean } = {},
): string {
  const { stripes, pawUp = false } = opts;
  const q = (v: number) => String(Math.round(v * 100) / 100);
  let g = `<g transform="translate(${q(x)} ${q(y)}) scale(${q(sc * flip)} ${q(sc)})">`;
  // tail curling behind
  g += `<path d="M-16 -8 C-44 -4 -56 -26 -46 -46 C-40 -58 -26 -56 -24 -44" fill="none" stroke="${body}" stroke-width="11" stroke-linecap="round"/>`;
  g += `<path d="M-45 -46 C-40 -58 -26 -56 -24 -44" fill="none" stroke="${chest}" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`;
  // body
  g += `<ellipse cx="0" cy="-34" rx="25" ry="34" fill="${body}"/>`;
  g += `<ellipse cx="11" cy="-30" rx="12" ry="22" fill="${chest}" opacity="0.92"/>`;
  if (stripes) {
    g += `<g fill="none" stroke="${stripes}" stroke-width="5" stroke-linecap="round" opacity="0.65">` +
      `<path d="M-20 -48 C-12 -44 -6 -44 0 -46 M-22 -32 C-14 -28 -8 -28 -2 -30 M-16 -16 C-10 -12 -4 -12 2 -14"/>` +
      `</g>`;
  }
  // hind foot & front legs
  g += `<ellipse cx="-14" cy="-4" rx="13" ry="7" fill="${body}"/>`;
  g += `<rect x="3" y="-22" width="10" height="22" rx="5" fill="${body}"/><ellipse cx="8" cy="-2" rx="8" ry="4.4" fill="${chest}"/>`;
  if (pawUp) {
    // raised paw holding the thread
    g += `<path d="M12 -48 C24 -50 32 -58 34 -66" fill="none" stroke="${body}" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="35" cy="-68" r="6" fill="${chest}"/>`;
  } else {
    g += `<rect x="15" y="-20" width="10" height="20" rx="5" fill="${body}"/><ellipse cx="20" cy="-2" rx="8" ry="4.4" fill="${chest}"/>`;
  }
  // head
  g += `<circle cx="14" cy="-76" r="22" fill="${body}"/>`;
  // ears
  g += `<path d="M-2 -90 L-4 -112 L14 -100 Z" fill="${body}"/><path d="M0 -94 L-1 -106 L8 -99 Z" fill="${ear}"/>`;
  g += `<path d="M18 -98 L32 -112 L34 -88 Z" fill="${body}"/><path d="M21 -97 L30 -105 L31 -92 Z" fill="${ear}"/>`;
  // face
  g += `<ellipse cx="10" cy="-78" rx="4.6" ry="5.6" fill="${eye}"/><ellipse cx="26" cy="-78" rx="4.6" ry="5.6" fill="${eye}"/>`;
  g += `<ellipse cx="11" cy="-78" rx="1.6" ry="4.4" fill="#1a1228"/><ellipse cx="27" cy="-78" rx="1.6" ry="4.4" fill="#1a1228"/>`;
  g += `<circle cx="9.4" cy="-80.4" r="1.4" fill="#fff"/><circle cx="25.4" cy="-80.4" r="1.4" fill="#fff"/>`;
  g += `<path d="M15 -69 L23 -69 L19 -64 Z" fill="${ear}"/>` +
    `<path d="M19 -64 Q15 -59 11 -62 M19 -64 Q23 -59 27 -62" fill="none" stroke="#3a2438" stroke-width="1.8" stroke-linecap="round"/>` +
    `<path d="M2 -70 L-12 -74 M2 -66 L-11 -64 M30 -70 L44 -74 M30 -66 L43 -64" stroke="${chest}" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>`;
  // chest fluff
  g += `<path d="M8 -58 C12 -52 20 -52 24 -58 C20 -52 12 -50 8 -58 Z" fill="${chest}"/>`;
  g += `</g>`;
  return g;
}

export function card51(s: Scene): void {
  const sky = s.lin([
    [0, "#080a2e"],
    [0.28, "#16164e"],
    [0.55, "#2a2164"],
    [0.78, "#472a6e"],
    [1, "#5e3074"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(5101, 110, [0, 0, 600, 560], ["#ffffff", "#ffe9b0", "#c8d2ff"], { rMin: 0.6, rMax: 2, sparkle: 0.22, sparkleR: 6, oMin: 0.35, oMax: 0.95 }));
  // full moon upper-right
  s.add(
    s.halo(450, 118, 190, "#ffe2a0", 0.55, 0.34),
    `<circle cx="450" cy="118" r="52" fill="${s.radAt([[0, "#fffbe6"], [0.65, "#ffe9a8"], [1, "#f2c070"]], 434, 102, 72)}" filter="${s.glow(8, 2)}"/>`,
    `<circle cx="430" cy="102" r="10" fill="#e8b86a" opacity="0.34"/><circle cx="468" cy="134" r="13" fill="#e8b86a" opacity="0.3"/><circle cx="458" cy="90" r="6" fill="#e8b86a" opacity="0.32"/><circle cx="434" cy="140" r="6" fill="#e8b86a" opacity="0.28"/>`,
  );
  s.add(
    cloud(104, 190, 190, "#201f5c", 0.5),
    cloud(548, 288, 170, "#2f2868", 0.45),
    cloud(250, 84, 140, "#1c1c54", 0.42),
    cloud(40, 372, 150, "#241f5e", 0.4),
    cloudBank(560, 18, 240, "#4a2f72", 0.5, 650, 0.45),
  );
  // distant city skyline
  s.add(
    cityRow(5102, 668, "#17163e", "#ffcf6b", 11, 30, 112, 0.4, 0.92),
    cityRow(5103, 706, "#1e1a48", "#ffcf6b", 8, 40, 96, 0.35, 0.95),
  );
  // lit town windows twinkle
  s.add(scatter(5104, 26, [24, 596, 580, 696], ["#ffe08a", "#ffcf6b", "#ffb347"], 1.8, 3.4, 0.5, 0.95));

  // LEFT HOUSE & ROOF
  s.add(
    `<rect x="-14" y="670" width="262" height="132" fill="${s.linAt([[0, "#2e2052"], [1, "#171232"]], 0, 670, 0, 800)}"/>`,
    `<g stroke="#3a2a60" stroke-width="2.4" opacity="0.55" fill="none"><path d="M-10 700 L244 700 M-10 738 L244 738 M-10 776 L244 776 M48 700 L48 738 M140 700 L140 738 M204 700 L204 738 M92 738 L92 776 M176 738 L176 776"/></g>`,
    // roof
    `<path d="M-28 670 L56 604 L224 604 L262 670 L262 692 L-28 692 Z" fill="${s.linAt([[0, "#5a3c72"], [0.5, "#3e2a5c"], [1, "#251a44"]], -20, 604, 260, 692)}"/>`,
    `<path d="M56 604 L224 604" stroke="#a07ac0" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M-28 670 L262 670" stroke="#1c1438" stroke-width="5" opacity="0.7"/>`,
    `<path d="M50 618 L232 618 M34 634 L244 634 M18 650 L254 650" fill="none" stroke="#8a64a8" stroke-width="2.4" opacity="0.35"/>`,
    `<g fill="none" stroke="#8a64a8" stroke-width="2" opacity="0.32">` +
      Array.from({ length: 8 }, (_, i) => `<path d="M${44 + i * 26} 618 q6 8 12 0 M${30 + i * 28} 634 q6 8 12 0"/>`).join("") +
      `</g>`,
    // chimney + smoke
    `<rect x="62" y="540" width="38" height="80" fill="${s.linAt([[0, "#7a3e62"], [1, "#4a2648"]], 62, 540, 100, 620)}"/>`,
    `<rect x="56" y="532" width="50" height="12" rx="4" fill="#8a4a6e"/>`,
    `<path d="M62 574 L100 574 M62 598 L100 598 M78 548 L78 574 M90 574 L90 598 M72 598 L72 620" stroke="#3a1c3e" stroke-width="2" opacity="0.55"/>`,
    `<path d="M80 526 C68 504 92 492 80 470 C70 452 86 440 80 420" fill="none" stroke="#b8b0d8" stroke-width="7" stroke-linecap="round" opacity="0.24"/>`,
    `<path d="M84 522 C96 502 78 486 90 466" fill="none" stroke="#d8d0f0" stroke-width="4" stroke-linecap="round" opacity="0.22"/>`,
    // arched glowing window
    `<path d="M56 780 L56 726 A32 32 0 0 1 120 726 L120 780 Z" fill="#3a2a5a"/>`,
    `<path d="M62 776 L62 728 A26 26 0 0 1 114 728 L114 776 Z" fill="${s.lin([[0, "#fff3c0"], [0.6, "#ffcf6b"], [1, "#e8903e"]])}"/>`,
    `<path d="M88 702 L88 776 M62 746 L114 746" stroke="#5a3a52" stroke-width="4"/>`,
    `<circle cx="76" cy="740" r="9" fill="#ffe9b0" opacity="0.55"/>`,
    s.halo(88, 748, 60, "#ffcf6b", 0.34, 0.4),
    // flower box under window
    `<rect x="52" y="778" width="72" height="14" rx="4" fill="#5a3a62"/>`,
    foliageCluster(72, 772, 16, ["#3f7a68", "#4f9a78", "#2f6a5c"], 5111, 5),
    flowerHead(64, 768, 6, "#ff9fb8", "#ffe08a"), flowerHead(86, 764, 6, "#ffd166", "#e8933a"), flowerHead(104, 770, 5, "#ffd6e0", "#ffe08a"),
    // ivy on left wall
    strokePath("M-6 672 C12 696 2 730 16 760 C24 776 16 790 20 800", "#3f7a62", 4),
    leaf(8, 700, 18, 20, "#4f9a76", "#a8e6b8"), leaf(12, 736, 18, 160, "#3f8a6a", "#9fe0b0"), leaf(18, 768, 18, 24, "#58a880", "#b4ecc4"),
  );

  // RIGHT HOUSE & ROOF
  s.add(
    `<rect x="342" y="708" width="272" height="100" fill="${s.linAt([[0, "#281c4c"], [1, "#141030"]], 342, 708, 342, 800)}"/>`,
    `<g stroke="#3a2a5c" stroke-width="2.4" opacity="0.5" fill="none"><path d="M342 742 L600 742 M342 778 L600 778 M420 708 L420 742 M512 708 L512 742 M468 742 L468 778"/></g>`,
    `<path d="M326 714 L398 650 L546 650 L612 694 L612 716 L326 716 Z" fill="${s.linAt([[0, "#563a70"], [0.55, "#3a2858"], [1, "#221840"]], 326, 650, 600, 716)}"/>`,
    `<path d="M398 650 L546 650" stroke="#a07ac0" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M326 714 L612 714" stroke="#191236" stroke-width="5" opacity="0.7"/>`,
    `<g fill="none" stroke="#8a64a8" stroke-width="2.4" opacity="0.34"><path d="M382 664 L564 664 M364 680 L584 680 M348 696 L600 696"/></g>`,
    // chimney on right house
    `<rect x="512" y="580" width="36" height="74" fill="${s.linAt([[0, "#743c5e"], [1, "#462646"]], 512, 580, 548, 654)}"/>`,
    `<rect x="506" y="572" width="48" height="12" rx="4" fill="#8a4a6e"/>`,
    `<path d="M512 608 L548 608 M516 632 L548 632 M530 582 L530 608 M522 608 L522 632 M540 608 L540 632" stroke="#3a1c3e" stroke-width="2" opacity="0.55"/>`,
    `<path d="M530 566 C518 546 540 534 528 514 C520 498 534 486 528 468" fill="none" stroke="#b8b0d8" stroke-width="6" stroke-linecap="round" opacity="0.24"/>`,
    // round window with warm light
    `<circle cx="476" cy="764" r="34" fill="#3a2a58"/><circle cx="476" cy="764" r="28" fill="${s.lin([[0, "#fff3c0"], [0.6, "#ffcf6b"], [1, "#e8903e"]])}"/>`,
    `<path d="M476 736 L476 792 M448 764 L504 764" stroke="#5a3a52" stroke-width="4"/>`,
    s.halo(476, 762, 56, "#ffcf6b", 0.3, 0.4),
    // flower box / trailing plant
    foliageCluster(546, 716, 18, ["#3f7a68", "#4f9a78", "#2f6a5c"], 5112, 6),
    flowerHead(538, 710, 6, "#ff9fb8", "#ffe08a"), flowerHead(558, 706, 6, "#ffd166", "#e8933a"),
  );

  // RED THREAD (glowing, arching between the cats)
  const threadD = "M200 548 C214 200 390 180 378 594";
  const blur = s.blur(6, [60, 120, 520, 560]);
  const glow = s.glow(5, 2);
  s.add(
    // warm pink glow behind the arch
    s.halo(296, 330, 190, "#ff5a6a", 0.22, 0.36),
    `<path d="${threadD}" fill="none" stroke="#ff3a5a" stroke-width="18" stroke-linecap="round" opacity="0.34" filter="${blur}"/>`,
    `<path d="${threadD}" fill="none" stroke="#ff5a6a" stroke-width="7" stroke-linecap="round" filter="${glow}"/>`,
    `<path d="${threadD}" fill="none" stroke="#ffb0a8" stroke-width="2.6" stroke-linecap="round" opacity="0.9"/>`,
    // looping knot & tiny bow near apex
    `<path d="M286 300 C270 282 250 288 258 306 C266 322 288 316 296 300 C306 282 328 280 334 298 C338 314 316 318 308 302" fill="none" stroke="#ff6a78" stroke-width="6" stroke-linecap="round" filter="${glow}"/>`,
    `<path d="M286 300 C270 282 250 288 258 306 M296 300 C306 282 328 280 334 298" fill="none" stroke="#ffd0c8" stroke-width="2" stroke-linecap="round" opacity="0.85"/>`,
    // dangling hearts from the bow
    heart(296, 326, 11, "#ff7a86", `filter="${glow}"`),
    heart(296, 326, 5, "#ffe0d8", 'opacity="0.8"'),
    heart(348, 392, 7, "#ff9aa2", 'opacity="0.85"'),
    heart(244, 382, 6, "#ff9aa2", 'opacity="0.8"'),
    // red thread wrapped around paws & collars
    `<ellipse cx="200" cy="548" rx="10" ry="6" fill="none" stroke="#ff6a78" stroke-width="4" transform="rotate(-40 200 548)"/>`,
    `<ellipse cx="378" cy="594" rx="10" ry="6" fill="none" stroke="#ff6a78" stroke-width="4" transform="rotate(40 378 594)"/>`,
  );

  // CATS
  s.add(
    ellipse(196, 610, 44, 8, "#0a0820", 'opacity="0.55"'),
    roofCat(172, 606, 1.05, 1, "#241c42", "#ffe6d0", "#f290a8", "#ffd166", { pawUp: true }),
  );
  s.add(
    ellipse(394, 656, 48, 8, "#0a0820", 'opacity="0.55"'),
    roofCat(420, 652, 1.08, -1, "#ffcf96", "#fff3dc", "#f290a8", "#ffe08a", { stripes: "#e8934e" }),
  );

  // foreground bounding roofs & details
  s.add(
    `<path d="M-10 800 L-10 690 L44 690 L44 800 Z" fill="#181234"/>`,
    // tiny potted plant beside right cat
    `<g transform="translate(520 648)"><path d="M-14 0 L14 0 L10 18 L-10 18 Z" fill="#8a4a52"/><path d="M-12 0 L12 0" stroke="#c97a6a" stroke-width="4"/><path d="M0 0 C-2 -16 6 -24 10 -30 M0 0 C-8 -14 -16 -18 -20 -22 M0 -6 C2 -16 -2 -24 -4 -30" fill="none" stroke="#3f8a6a" stroke-width="4" stroke-linecap="round"/><circle cx="10" cy="-32" r="5" fill="#ffd166"/><circle cx="-20" cy="-24" r="4.4" fill="#ff9fb8"/></g>`,
    // little bird perched on right roof corner
    birdSil(310, 722, 0.4, "#2a2050", 0.9),
    // lantern on left eave
    strokePath("M232 692 L232 706", "#c9923a", 2.4),
    s.halo(232, 716, 30, "#ffcf6b", 0.55, 0.4),
    `<rect x="224" y="706" width="16" height="20" rx="4" fill="#ffe08a" filter="${s.glow(3, 1)}"/><path d="M220 706 L244 706 L239 699 L225 699 Z" fill="#c9923a"/>`,
  );
  // stars, sparkles, dust
  s.add(
    dust(5151, 26, [150, 280], [470, 560], 130, ["#ffb0a8", "#ffd6d0", "#ffe08a"], { rMax: 2.4, sparkle: 0.45, oMin: 0.25, oMax: 0.8 }),
    sparkle(250, 168, 8, "#fff6dc", 0.95),
    sparkle(410, 246, 7, "#fff3cf", 0.9),
    sparkle(120, 300, 6, "#fff", 0.85),
    sparkle(530, 200, 7, "#ffe9a8", 0.85),
    sparkle(336, 150, 6, "#ffe9a8", 0.85),
    sparkle(564, 460, 6, "#fff", 0.8),
  );
  s.vignette(0.4, "#05041c");
}

/* ================================================================== */
/* 52 — The Umbrella Ferryman                                          */
/* ================================================================== */

export function card52(s: Scene): void {
  const sky = s.lin([
    [0, "#2e4e74"],
    [0.28, "#557e9c"],
    [0.52, "#8aaab8"],
    [0.72, "#c2ccc8"],
    [0.88, "#e8d2b4"],
    [1, "#f2dcb8"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // soft pale sun behind mist
  s.add(
    s.halo(422, 438, 240, "#ffe2b0", 0.65, 0.34),
    `<circle cx="422" cy="438" r="44" fill="#fff0c8" opacity="0.85" filter="${s.glow(12, 2)}"/>`,
  );
  // soft clouds
  s.add(
    cloud(96, 140, 200, "#e8e4e0", 0.5),
    cloud(480, 96, 180, "#dce4e4", 0.42),
    cloud(560, 250, 160, "#c8d8dc", 0.5),
    cloud(60, 300, 170, "#b8ccd4", 0.42),
  );
  // distant layered mountains
  s.add(
    ridge([[0, 470], [80, 420], [170, 450], [270, 406], [360, 438], [470, 396], [560, 430], [600, 416]], "#8aa8b8", 520, { opacity: 0.85 }),
    ridge([[0, 500], [110, 470], [220, 488], [340, 462], [470, 486], [600, 468]], "#6c8fa2", 540, { opacity: 0.9 }),
    ridge([[0, 516], [120, 500], [260, 512], [400, 498], [520, 510], [600, 504]], "#50788a", 560, { opacity: 0.9 }),
  );
  // mist banks drifting across mountains
  s.add(
    cloudBank(452, 12, 220, "#e8eeee", 0.3, 520, 0.42),
    cloudBank(486, 10, 180, "#f0f2ee", 1.2, 540, 0.46),
    cloud(90, 502, 220, "#eef2f0", 0.42),
    cloud(520, 480, 190, "#e6eeec", 0.4),
  );
  // far shore pines
  s.add(
    pine(24, 512, 50, "#3f6678", 0.8), pine(52, 514, 36, "#3f6678", 0.75), pine(82, 516, 28, "#456e80", 0.7),
    pine(572, 510, 54, "#3f6678", 0.8), pine(546, 514, 38, "#3f6678", 0.75), pine(522, 518, 26, "#456e80", 0.7),
  );
  // little distant pavilion on right shore
  s.add(
    `<g transform="translate(498 504)" opacity="0.75"><rect x="-12" y="-12" width="24" height="14" fill="#3a5e70"/><path d="M-22 -12 L0 -28 L22 -12 Z" fill="#34566a"/><path d="M-14 -2 L-14 8 M14 -2 L14 8" stroke="#34566a" stroke-width="3"/><circle cx="0" cy="-6" r="3.4" fill="#ffe08a"/></g>`,
  );

  // LAKE
  const lake = s.linAt([[0, "#8eb0b8"], [0.25, "#6c97a4"], [0.55, "#4a7888"], [0.8, "#2f5c70"], [1, "#1e4258"]], 300, 510, 300, 800);
  s.add(
    `<rect x="0" y="510" width="600" height="290" fill="${lake}"/>`,
    `<ellipse cx="422" cy="580" rx="120" ry="44" fill="${s.radAt([[0, "#ffe2b0", 0.35], [1, "#ffe2b0", 0]], 422, 580, 120)}"/>`,
    // pale sun reflection dashes
    Array.from({ length: 9 }, (_, i) => `<ellipse cx="${420 + Math.sin(i * 1.4) * 14}" cy="${548 + i * 22}" rx="${30 + i * 8}" ry="2.8" fill="#fff0c8" opacity="${f(0.4 - i * 0.035)}"/>`).join(""),
  );
  // ripples
  const rip = rng(5201);
  for (let i = 0; i < 28; i++) {
    const y = 528 + rip() * 250;
    const x = 30 + rip() * 540;
    const w = 16 + rip() * (y > 650 ? 44 : 26);
    s.add(strokePath(`M${f(x)} ${f(y)} q${f(w * 0.25)} -4 ${f(w * 0.5)} 0 q${f(w * 0.25)} 4 ${f(w * 0.5)} 0`, "#c8e0e4", 1.8, `opacity="${f(0.14 + rip() * 0.2)}"`));
  }
  // mist band floating over lake surface behind boat
  s.add(
    cloudBank(566, 10, 240, "#e6eeee", 0.8, 600, 0.34),
    cloud(70, 570, 190, "#eef2f0", 0.36),
    cloud(560, 584, 170, "#e8eeec", 0.32),
  );

  // reflections under boat, lantern & umbrella
  s.add(
    `<ellipse cx="296" cy="724" rx="190" ry="34" fill="#1e3c50" opacity="0.45"/>`,
    `<ellipse cx="292" cy="728" rx="150" ry="20" fill="#b84a50" opacity="0.16"/>`,
    s.halo(106, 706, 90, "#ffb347", 0.4, 0.36),
    `<ellipse cx="104" cy="706" rx="34" ry="10" fill="#ffb347" opacity="0.32"/>`,
    `<ellipse cx="104" cy="732" rx="22" ry="6" fill="#ffcf6b" opacity="0.24"/>`,
    `<ellipse cx="132" cy="676" rx="18" ry="4" fill="#1e3c50" opacity="0.4"/>`,
  );

  // BOAT (wooden ferry punt)
  s.add(
    `<g>` +
      // hull
      `<path d="M84 640 C150 660 440 660 506 632 C498 676 466 704 412 712 C332 724 236 724 162 712 C116 704 92 678 84 640 Z" fill="${s.linAt([[0, "#c98454"], [0.45, "#96583a"], [1, "#5a3028"]], 280, 640, 280, 720)}" stroke="#46241e" stroke-width="4"/>` +
      // inner rim highlight & prow curve
      `<path d="M88 642 C160 664 436 664 502 636" fill="none" stroke="#f2c08a" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M96 668 C170 688 430 688 494 660" fill="none" stroke="#6e3e2c" stroke-width="3.4" opacity="0.65"/>` +
      `<path d="M120 696 C200 712 400 712 470 692" fill="none" stroke="#f2c08a" stroke-width="2.6" opacity="0.35"/>` +
      // raised prow post with curl (left)
      `<path d="M88 642 C76 618 82 592 102 580 C116 572 132 580 128 594 C126 602 116 602 114 594" fill="none" stroke="#5a3028" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M88 642 C76 618 82 592 102 580 C116 572 132 580 128 594" fill="none" stroke="#c98454" stroke-width="4.4" stroke-linecap="round"/>` +
      // stern curve
      `<path d="M506 632 C514 610 520 592 508 578" fill="none" stroke="#5a3028" stroke-width="10" stroke-linecap="round"/>` +
      // bench planks
      `<rect x="150" y="648" width="176" height="10" rx="4" fill="#7a4630"/><rect x="150" y="648" width="176" height="3.4" rx="1.6" fill="#e0a26a" opacity="0.7"/>` +
      `<path d="M170 658 L166 698 M308 658 L312 700" stroke="#5a3028" stroke-width="5" opacity="0.7"/>` +
      // wooden ribs / planks on hull
      `<g fill="none" stroke="#5a3028" stroke-width="2.4" opacity="0.5"><path d="M148 676 C150 692 156 704 166 712 M220 682 C222 696 226 708 232 716 M300 684 L300 718 M380 680 C378 696 374 708 366 716 M446 670 C444 686 438 700 428 710"/></g>` +
      // little carved star on bow
      star5(136, 654, 7, "#ffd166", 0.85) +
      `</g>`,
  );

  // GIANT UMBRELLA
  const cusps: Array<[number, number]> = [[94, 302], [140, 306], [208, 308], [284, 306], [360, 308], [428, 306], [486, 302]];
  const apex: [number, number] = [290, 170];
  const panelCols = ["#c9544e", "#d97a4a", "#9a3e56", "#b84a50", "#d9744a", "#8a3a5a"];
  let canopy = "";
  // dark underside lip first
  canopy += `<path d="M94 302 C104 198 216 166 290 166 C364 166 476 198 486 302 C460 326 420 326 400 314 C360 334 316 330 284 314 C250 332 204 326 180 314 C158 326 120 322 94 302 Z" fill="#3a1e36" opacity="0.55"/>`;
  for (let i = 0; i < 6; i++) {
    const [ax, ay] = cusps[i];
    const [bx, by] = cusps[i + 1];
    const c1x = (apex[0] + ax) / 2 - 12;
    const c2x = (apex[0] + bx) / 2 + 12;
    const rimCx = (ax + bx) / 2;
    canopy += `<path d="M${apex[0]} ${apex[1]} Q${f(c1x)} 190 ${ax} ${ay} Q${f(rimCx)} ${f(Math.max(ay, by) + 26)} ${bx} ${by} Q${f(c2x)} 196 ${apex[0]} ${apex[1]} Z" fill="${panelCols[i]}"/>`;
  }
  // canopy top dome fill overlay + ribs + highlight + droplets
  canopy +=
    `<path d="M${apex[0]} ${apex[1]} C214 164 112 204 94 302 C104 292 128 290 140 306 C148 252 212 198 ${apex[0]} ${apex[1]} Z" fill="#ffd0a0" opacity="0.2"/>` +
    // ribs
    `<g fill="none" stroke="#5a2a38" stroke-width="3.4" stroke-linecap="round" opacity="0.75">` +
    cusps.slice(1, -1).map(([cx, cy]) => `<path d="M${apex[0]} ${apex[1]} Q${f((apex[0] + cx) / 2 - 6)} ${f(apex[1] + 60)} ${cx} ${cy}"/>`).join("") +
    `<path d="M${apex[0]} ${apex[1]} L94 302 M${apex[0]} ${apex[1]} L486 302"/>` +
    `</g>` +
    // top cap & finial
    `<path d="M${apex[0]} ${apex[1]} L${apex[0]} 152" stroke="#5a3028" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="${apex[0]}" cy="168" r="8" fill="#ffd166"/><circle cx="${apex[0]}" cy="168" r="3.4" fill="#c9544e"/>` +
    // sheen arcs
    `<path d="M168 244 C196 208 244 188 286 184" fill="none" stroke="#fff3dc" stroke-width="5" stroke-linecap="round" opacity="0.35"/>` +
    `<path d="M330 190 C372 198 410 222 432 256" fill="none" stroke="#ffe0c0" stroke-width="4" stroke-linecap="round" opacity="0.28"/>` +
    // rain droplets hanging off tips
    cusps.map(([cx, cy]) => `<path d="M${cx} ${cy + 2} C${cx - 3} ${cy + 8} ${cx - 2} ${cy + 13} ${cx} ${cy + 14} C${cx + 2} ${cy + 13} ${cx + 3} ${cy + 8} ${cx} ${cy + 2} Z" fill="#cfe8ee" opacity="0.72"/><circle cx="${cx - 1}" cy="${cy + 9}" r="1.2" fill="#fff" opacity="0.8"/>`).join("");
  s.add(s.halo(290, 300, 220, "#ffb47a", 0.16, 0.4), canopy);
  // umbrella pole & curved handle
  s.add(
    `<path d="M290 168 L290 644" stroke="#6e4428" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M287 170 L287 642" stroke="#d9a26a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`,
    `<path d="M290 644 C290 664 272 668 268 654" fill="none" stroke="#6e4428" stroke-width="7" stroke-linecap="round"/>`,
  );

  // LANTERN hanging at the prow
  s.add(
    `<path d="M120 640 C110 606 98 584 92 560" fill="none" stroke="#3a2a3a" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M92 560 C92 552 106 552 108 562" fill="none" stroke="#3a2a3a" stroke-width="4" stroke-linecap="round"/>`,
    s.halo(106, 584, 58, "#ffb347", 0.7, 0.4),
    `<path d="M100 566 L112 566" stroke="#c9923a" stroke-width="3"/><path d="M96 566 L116 566 L113 556 L99 556 Z" fill="#c9923a"/>`,
    `<rect x="98" y="566" width="16" height="26" rx="5" fill="${s.radAt([[0, "#fffbe4"], [0.5, "#ffd166"], [1, "#e8842e"]], 106, 576, 18)}" filter="${s.glow(4, 2)}"/>`,
    `<path d="M102 570 L102 588 M106 570 L106 588 M110 570 L110 588" stroke="#c9803a" stroke-width="1.6" opacity="0.65"/>`,
    `<rect x="95" y="590" width="22" height="6" rx="2.6" fill="#c9923a"/>`,
  );

  // ANIMAL PASSENGERS under the umbrella
  // Fox (left)
  s.add(
    `<g transform="translate(198 650)">` +
      // bushy tail curling up behind
      `<path d="M-18 -6 C-52 -4 -68 -30 -58 -50 C-48 -66 -28 -56 -34 -40 C-36 -32 -28 -26 -20 -26 Z" fill="#e8743a"/>` +
      `<path d="M-58 -50 C-52 -62 -38 -60 -34 -48 C-42 -50 -50 -48 -56 -40 Z" fill="#fff3dc"/>` +
      // body
      `<ellipse cx="0" cy="-28" rx="22" ry="28" fill="${s.linAt([[0, "#ff9a4a"], [0.6, "#e8743a"], [1, "#b84e2a"]], -20, -54, 20, 0)}"/>` +
      `<ellipse cx="10" cy="-26" rx="11" ry="19" fill="#fff3dc" opacity="0.92"/>` +
      `<ellipse cx="-12" cy="-4" rx="12" ry="6" fill="#b84e2a"/>` +
      // front legs
      `<rect x="6" y="-18" width="9" height="20" rx="4.5" fill="#e8743a"/><rect x="17" y="-18" width="9" height="20" rx="4.5" fill="#d9662e"/>` +
      `<ellipse cx="10" cy="-1" rx="7" ry="4" fill="#3a2428"/><ellipse cx="21" cy="-1" rx="7" ry="4" fill="#3a2428"/>` +
      // head facing right
      `<circle cx="14" cy="-62" r="19" fill="#f2863e"/>` +
      `<path d="M0 -74 L-4 -98 L16 -84 Z" fill="#f2863e"/><path d="M2 -77 L-1 -91 L11 -83 Z" fill="#3a2428"/>` +
      `<path d="M20 -84 L34 -98 L36 -74 Z" fill="#f2863e"/><path d="M23 -83 L33 -91 L33 -78 Z" fill="#3a2428"/>` +
      `<path d="M14 -62 C26 -60 34 -54 36 -46 C28 -44 20 -46 14 -52 Z" fill="#fff3dc"/>` +
      `<circle cx="12" cy="-64" r="2.8" fill="#2a1a20"/><circle cx="12.8" cy="-65" r="0.9" fill="#fff"/>` +
      `<ellipse cx="35" cy="-48" rx="4" ry="3.2" fill="#2a1a20"/>` +
      `<path d="M28 -42 Q32 -39 36 -43" fill="none" stroke="#5a3428" stroke-width="1.8" stroke-linecap="round"/>` +
      `<path d="M14 -76 C20 -80 28 -78 32 -72" fill="none" stroke="#ffe6c8" stroke-width="3" stroke-linecap="round" opacity="0.5"/>` +
      `</g>`,
  );
  // Rabbit (middle)
  s.add(
    `<g transform="translate(264 648)">` +
      // ears
      `<path d="M-8 -78 C-14 -100 -8 -122 0 -122 C8 -122 8 -100 2 -80 Z" fill="#f2ece4"/><path d="M-4 -82 C-8 -98 -4 -114 0 -114 C4 -112 4 -98 0 -82 Z" fill="#f6b8c0"/>` +
      `<path d="M8 -78 C14 -98 24 -116 32 -114 C40 -110 30 -92 18 -76 Z" fill="#e8e0d8"/><path d="M12 -80 C18 -94 26 -108 30 -106 C32 -102 26 -92 18 -80 Z" fill="#f6b8c0"/>` +
      // body
      `<ellipse cx="0" cy="-30" rx="22" ry="29" fill="${s.linAt([[0, "#fffaf2"], [0.65, "#e8e0d8"], [1, "#bcb4b4"]], -18, -56, 20, 0)}"/>` +
      `<ellipse cx="8" cy="-26" rx="12" ry="19" fill="#fffdf8"/>` +
      `<ellipse cx="-14" cy="-4" rx="12" ry="7" fill="#e8e0d8"/>` +
      // paws & feet
      `<rect x="2" y="-18" width="9" height="19" rx="4.5" fill="#e8e0d8"/><rect x="14" y="-18" width="9" height="19" rx="4.5" fill="#d8d0cc"/>` +
      `<ellipse cx="4" cy="-1" rx="9" ry="4.4" fill="#fffaf2"/><ellipse cx="19" cy="-1" rx="9" ry="4.4" fill="#fffaf2"/>` +
      // head
      `<circle cx="6" cy="-66" r="19" fill="#fffaf2"/>` +
      `<circle cx="-12" cy="-64" r="5" fill="#ffe6ea" opacity="0.7"/>` +
      `<circle cx="13" cy="-68" r="2.8" fill="#2a1a20"/><circle cx="13.8" cy="-69" r="0.9" fill="#fff"/>` +
      `<ellipse cx="24" cy="-60" rx="4" ry="3" fill="#f28a9a"/>` +
      `<path d="M19 -56 Q23 -52 27 -56" fill="none" stroke="#8a5a52" stroke-width="1.8" stroke-linecap="round"/>` +
      `<path d="M22 -58 L36 -62 M22 -57 L35 -52" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>` +
      `<circle cx="20" cy="-52" r="3.4" fill="#ff9fb0" opacity="0.5"/>` +
      `</g>`,
  );
  // Bear cub (right of rabbit)
  s.add(
    `<g transform="translate(328 652)">` +
      `<ellipse cx="0" cy="-26" rx="22" ry="27" fill="${s.linAt([[0, "#c98858"], [0.6, "#9a5e3e"], [1, "#6a3c2c"]], -18, -50, 18, 0)}"/>` +
      `<ellipse cx="7" cy="-24" rx="12" ry="17" fill="#e8b888" opacity="0.9"/>` +
      `<ellipse cx="-13" cy="-4" rx="11" ry="6" fill="#7a4832"/>` +
      `<rect x="2" y="-16" width="9" height="17" rx="4.5" fill="#9a5e3e"/><rect x="14" y="-16" width="9" height="17" rx="4.5" fill="#8a5038"/>` +
      `<ellipse cx="5" cy="-1" rx="8" ry="4" fill="#5a3428"/><ellipse cx="19" cy="-1" rx="8" ry="4" fill="#5a3428"/>` +
      // head
      `<circle cx="8" cy="-58" r="20" fill="#a86a46"/>` +
      `<circle cx="-5" cy="-74" r="8" fill="#a86a46"/><circle cx="-5" cy="-74" r="4.6" fill="#e8a88a"/>` +
      `<circle cx="22" cy="-74" r="8" fill="#a86a46"/><circle cx="22" cy="-74" r="4.6" fill="#e8a88a"/>` +
      `<ellipse cx="14" cy="-52" rx="10" ry="8" fill="#f2d0a8"/>` +
      `<circle cx="8" cy="-61" r="2.6" fill="#2a1a20"/><circle cx="22" cy="-61" r="2.6" fill="#2a1a20"/><circle cx="8.8" cy="-62" r="0.8" fill="#fff"/><circle cx="22.8" cy="-62" r="0.8" fill="#fff"/>` +
      `<ellipse cx="15" cy="-54" rx="3.6" ry="2.8" fill="#3a2420"/>` +
      `<path d="M11 -49 Q15 -45 19 -49" fill="none" stroke="#5a3428" stroke-width="1.8" stroke-linecap="round"/>` +
      `<circle cx="4" cy="-55" r="3.4" fill="#ff9f90" opacity="0.45"/><circle cx="24" cy="-55" r="3.4" fill="#ff9f90" opacity="0.45"/>` +
      `</g>`,
  );
  // little bluebird perched on the prow curl
  s.add(songbird(112, 566, 0.36, "#5aa8d8", "#3a82b8", "#e6f4ff", { rot: -14, open: false, crest: "#ffd166" }));

  // FERRYMAN at the stern
  s.add(
    `<g transform="translate(410 648)">` +
      // long coat / poncho
      `<path d="M-26 0 C-34 -30 -28 -72 -18 -94 C-8 -104 14 -104 24 -94 C34 -70 38 -30 28 0 Z" fill="${s.linAt([[0, "#5a9488"], [0.5, "#3f766e"], [1, "#264e50"]], -28, -94, 30, 0)}"/>` +
      `<path d="M-24 -60 C-8 -52 10 -52 26 -60" fill="none" stroke="#9ad8c0" stroke-width="4" opacity="0.5"/>` +
      `<path d="M-20 -30 C-8 -24 10 -24 24 -30" fill="none" stroke="#1f4246" stroke-width="4" opacity="0.45"/>` +
      // belt with pouch
      `<path d="M-28 -44 C-8 -36 12 -36 30 -44 L31 -34 C12 -26 -8 -26 -29 -34 Z" fill="#7a4e32"/>` +
      `<rect x="8" y="-38" width="12" height="11" rx="2.4" fill="#ffd166"/>` +
      // arm on pole (left)
      `<path d="M-16 -82 C-34 -78 -54 -80 -76 -74" fill="none" stroke="#4a847a" stroke-width="15" stroke-linecap="round"/>` +
      `<circle cx="-78" cy="-74" r="8" fill="#f2c8a0"/>` +
      // arm holding punt pole (right)
      `<path d="M20 -78 C34 -66 44 -54 50 -40" fill="none" stroke="#3f766e" stroke-width="15" stroke-linecap="round"/>` +
      `<circle cx="51" cy="-38" r="8" fill="#f2c8a0"/>` +
      // head, white beard & friendly face
      `<circle cx="2" cy="-114" r="21" fill="#f2c8a0"/>` +
      `<path d="M-18 -108 C-22 -124 -6 -132 6 -128 C20 -130 28 -116 22 -104 C20 -120 4 -122 -2 -116 C-8 -120 -14 -116 -18 -108 Z" fill="#d8d4d0"/>` +
      `<path d="M-12 -96 C-4 -84 12 -84 20 -96 C14 -88 -8 -86 -12 -96 Z" fill="#f4f0ea"/>` +
      `<path d="M-14 -104 C-4 -92 -2 -82 2 -78 C8 -84 12 -92 20 -102 C10 -98 -4 -98 -14 -104 Z" fill="#fffaf2"/>` +
      `<path d="M-2 -106 C2 -102 8 -102 12 -106" fill="none" stroke="#8a6a5a" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="8" cy="-114" r="2.8" fill="#2e1e1a"/><circle cx="8.8" cy="-115" r="0.9" fill="#fff"/>` +
      `<circle cx="-3" cy="-112" r="2.6" fill="#2e1e1a"/><circle cx="-2.2" cy="-113" r="0.8" fill="#fff"/>` +
      `<path d="M-8 -104 Q2 -98 10 -104" fill="none" stroke="#b0624a" stroke-width="2.2" stroke-linecap="round"/>` +
      `<circle cx="15" cy="-108" r="4.6" fill="#ff9f80" opacity="0.5"/>` +
      // conical straw rain hat
      `<path d="M-34 -122 C-22 -146 -4 -152 4 -152 C16 -152 34 -140 42 -118 C26 -110 -16 -110 -34 -122 Z" fill="${s.linAt([[0, "#ffe6a8"], [0.5, "#e8b86a"], [1, "#b87a42"]], -30, -150, 40, -116)}" stroke="#8a5a34" stroke-width="3"/>` +
      `<path d="M-26 -124 C-8 -138 16 -140 34 -122" fill="none" stroke="#fff3c8" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M-30 -122 C-12 -130 20 -130 38 -120" fill="none" stroke="#9a6238" stroke-width="2.4" opacity="0.6"/>` +
      // punt pole extending down into water
      `<path d="M60 40 L86 116" stroke="#5a3a2a" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M62 44 L84 112" stroke="#c98a52" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
      `</g>`,
    // arm connection behind umbrella pole hand
    `<ellipse cx="333" cy="574" rx="9" ry="7.5" fill="#f2c8a0"/>`,
  );

  // foreground reeds, lily pads & lotus (bottom corners)
  s.add(
    // left reeds
    `<path d="M0 800 L0 736 C30 748 54 772 66 800 Z" fill="#1c3e48"/>`,
    [["M26 790 C20 734 34 696 52 664", "#234e52"], ["M48 792 C56 742 44 706 30 674", "#1c4248"], ["M10 786 C14 746 4 714 -10 688", "#2a5a5a"]].map(([d, c]) => strokePath(d, c, 5.4)).join(""),
    ellipse(52, 660, 7, 19, "#5a4034"), ellipse(30, 670, 6.5, 17, "#6e4c3a"),
    // right reeds
    `<path d="M600 800 L600 742 C570 752 546 774 534 800 Z" fill="#183a46"/>`,
    [["M572 792 C578 742 564 706 546 678", "#224a52"], ["M550 794 C542 750 556 716 572 690", "#1a4048"], ["M588 788 C584 752 594 724 606 700", "#2a585a"]].map(([d, c]) => strokePath(d, c, 5.2)).join(""),
    ellipse(546, 674, 6.5, 18, "#5a4034"), ellipse(572, 686, 6.5, 17, "#6e4c3a"),
    // lily pads & lotus
    `<ellipse cx="148" cy="756" rx="42" ry="13" fill="#1f5058"/><ellipse cx="148" cy="753" rx="40" ry="11" fill="#2a6670"/>`,
    `<path d="M112 753 L148 753" stroke="#1a4048" stroke-width="4"/>`,
    `<ellipse cx="214" cy="776" rx="30" ry="9" fill="#245a62"/>`,
    flowerHead(270, 764, 13, "#ffd6e0", "#ffe08a", 8, 12),
    flowerHead(270, 766, 8, "#fff3f4", "#ffe08a", 6, 0),
    `<ellipse cx="270" cy="778" rx="26" ry="8" fill="#2a6670"/>`,
    // fireflies & sparkles
    dust(5252, 32, [40, 560], [560, 760], 130, ["#ffe08a", "#ffd6a0", "#d8f0f0"], { rMax: 2.4, sparkle: 0.4, oMin: 0.25, oMax: 0.85 }),
    sparkle(196, 194, 7, "#fff6dc", 0.85),
    sparkle(410, 214, 6, "#ffe9a8", 0.8),
    sparkle(520, 420, 6, "#fff", 0.75),
    sparkle(54, 420, 6, "#ffe9a8", 0.75),
  );
  s.vignette(0.32, "#14283a");
}

/* ================================================================== */
/* 53 — The Clockwork Seed                                             */
/* ================================================================== */

function sunGear(s: Scene, x: number, y: number, r: number, rot: number, fill: string, hole: string): string {
  return gear(x, y, r, 9, fill, hole, rot);
}

export function card53(s: Scene): void {
  const sky = s.lin([
    [0, "#4f9fe0"],
    [0.28, "#7fc4ec"],
    [0.55, "#b4e0f4"],
    [0.76, "#ffe8c4"],
    [0.9, "#ffdca0"],
    [1, "#ffd08a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // morning sun
  s.add(
    s.halo(486, 138, 230, "#fff4cc", 0.72, 0.32),
    `<circle cx="486" cy="138" r="46" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 486, 138, 50)}" filter="${s.glow(9, 2)}"/>`,
  );
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    s.add(`<path d="M${f(486 + Math.cos(a) * 58)} ${f(138 + Math.sin(a) * 58)} L${f(486 + Math.cos(a - 0.04) * 230)} ${f(138 + Math.sin(a - 0.04) * 230)} L${f(486 + Math.cos(a + 0.04) * 230)} ${f(138 + Math.sin(a + 0.04) * 230)} Z" fill="#fff6d8" opacity="0.16"/>`);
  }
  // clouds & birds
  s.add(
    cloud(108, 142, 190, "#fff8ec", 0.92),
    cloud(336, 88, 150, "#fff4e2", 0.84),
    cloud(52, 264, 150, "#fff6e8", 0.78),
    cloud(566, 288, 150, "#fff4e6", 0.82),
    gull(392, 184, 0.52, "#7a6a6a", 0.55, 3), gull(428, 168, 0.4, "#7a6a6a", 0.5, 3),
  );
  // distant blossoming hills & trees
  s.add(
    ridge([[0, 512], [90, 474], [200, 498], [320, 462], [430, 494], [520, 472], [600, 492]], "#9fd49a", 820, { opacity: 0.9 }),
    ridge([[0, 556], [120, 526], [250, 548], [390, 520], [510, 546], [600, 530]], "#72bc84", 820, { opacity: 0.95 }),
  );
  // distant blossom trees
  for (const [x, y, h, c, l, bl] of [[64, 540, 34, "#2f8a68", "#6fd098", "#ffc8d8"], [150, 528, 28, "#2f8a68", "#6fd098", "#fff0f4"], [498, 536, 36, "#2f8a68", "#6fd098", "#ffc0d4"], [556, 544, 30, "#2a8064", "#62c48c", "#ffd6e0"]] as const) {
    s.add(roundTree(x, y, h, h * 0.82, "#6a4a38", c, l, bl));
  }
  // garden fence along hill
  s.add(
    `<g stroke="#f6ead0" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.92">` +
      Array.from({ length: 12 }, (_, i) => {
        const x = 18 + i * 52;
        const y = 568 + Math.sin(i * 0.5) * 6;
        return `<path d="M${x} ${y} L${x} ${y + 30}"/>`;
      }).join("") +
      `<path d="M12 578 C140 574 420 578 592 574" stroke-width="5"/><path d="M12 590 C140 586 420 590 592 586" stroke-width="4.4"/>` +
      `</g>`,
  );
  // meadow
  s.add(
    ridge([[0, 616], [110, 592], [240, 610], [390, 584], [520, 606], [600, 596]], s.linAt([[0, "#6cc070"], [0.5, "#4a9e62"], [1, "#2e7a52"]], 0, 590, 600, 800), 820),
    // soil garden bed
    `<path d="M-10 806 L-10 716 C90 688 200 696 310 706 C430 716 520 696 610 706 L610 806 Z" fill="${s.linAt([[0, "#6a4632"], [0.45, "#4a2e28"], [1, "#2a1a22"]], 0, 696, 600, 800)}"/>`,
    `<path d="M-10 724 C100 698 210 706 312 716 C430 726 520 706 610 716" fill="none" stroke="#9a6a4a" stroke-width="5" opacity="0.5"/>`,
    // soil furrows & pebbles
    `<g fill="none" stroke="#2a1820" stroke-width="3" opacity="0.45"><path d="M40 748 C120 730 200 734 280 742 M340 748 C420 738 500 730 580 738 M80 782 C180 764 300 768 420 776 M300 792 C380 784 470 780 560 786"/></g>`,
    scatter(5311, 18, [30, 716, 570, 796], ["#8a6a52", "#c9a878", "#6a4a3a"], 2, 5, 0.4, 0.75),
    // grass bottom corners
    `<path d="M-10 806 L-10 758 C40 766 80 782 108 806 Z" fill="#2e7a52"/>`,
    `<path d="M610 806 L610 752 C560 762 520 780 492 806 Z" fill="#2a7250"/>`,
  );

  // glowing magic aura around sprout
  s.add(s.halo(368, 470, 230, "#ffe09a", 0.42, 0.4));
  s.add(s.halo(368, 470, 130, "#fff3c8", 0.35, 0.44));

  // BRASS SEED POD half-buried in soil
  s.add(
    `<ellipse cx="366" cy="690" rx="76" ry="20" fill="#1e1220" opacity="0.5"/>`,
    // soil mound
    `<path d="M300 700 C318 678 352 672 374 676 C400 674 432 686 446 704 C400 716 344 716 300 700 Z" fill="#3a2428"/>`,
    `<path d="M310 694 C334 680 356 678 372 680" fill="none" stroke="#7a5a42" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    // left shell half
    `<path d="M322 692 C312 668 322 646 344 636 C350 650 354 670 350 694 Z" fill="${s.linAt([[0, "#fff0b8"], [0.5, "#e8b25a"], [1, "#a86a2a"]], 314, 636, 352, 694)}" stroke="#7a4a1c" stroke-width="3"/>`,
    `<path d="M322 646 L326 688 M334 638 L336 692" stroke="#7a4a1c" stroke-width="2.4" opacity="0.5"/>`,
    // right shell half
    `<path d="M414 692 C424 668 414 646 392 636 C386 650 382 670 386 694 Z" fill="${s.linAt([[0, "#fff0b8"], [0.5, "#e8b25a"], [1, "#a86a2a"]], 382, 636, 424, 694)}" stroke="#7a4a1c" stroke-width="3"/>`,
    `<path d="M414 646 L410 688 M402 638 L400 692" stroke="#7a4a1c" stroke-width="2.4" opacity="0.5"/>`,
    // inner glow & tiny gear
    s.halo(368, 660, 44, "#fff0b8", 0.75, 0.4),
    gear(368, 666, 13, 8, "#ffe08a", "#e89a3a", 12),
    // sprout base collar
    `<ellipse cx="368" cy="650" rx="16" ry="8" fill="#c98a3a"/>`,
  );

  // CLOCKWORK SPROUT TREE
  const stem = "M368 650 C356 612 390 586 372 548 C356 518 388 492 368 456 C352 430 374 404 360 372";
  s.add(
    // main brass stem
    `<path d="${stem}" fill="none" stroke="#8a5622" stroke-width="15" stroke-linecap="round"/>`,
    `<path d="${stem}" fill="none" stroke="#e8b25a" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="${stem}" fill="none" stroke="#fff0c0" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="10 14" opacity="0.75"/>`,
    // branches
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M370 556 C340 534 306 506 286 464 C274 438 262 418 252 398" stroke="#8a5622" stroke-width="10"/><path d="M370 556 C340 534 306 506 286 464 C274 438 262 418 252 398" stroke="#e0a64a" stroke-width="6"/>` +
      `<path d="M372 492 C404 470 440 444 464 410 C476 392 488 376 498 360" stroke="#8a5622" stroke-width="10"/><path d="M372 492 C404 470 440 444 464 410 C476 392 488 376 498 360" stroke="#e0a64a" stroke-width="6"/>` +
      `<path d="M360 392 C342 372 326 350 316 322" stroke="#8a5622" stroke-width="8"/><path d="M360 392 C342 372 326 350 316 322" stroke="#e0a64a" stroke-width="4.6"/>` +
      `<path d="M362 384 C384 362 402 340 416 308" stroke="#8a5622" stroke-width="8"/><path d="M362 384 C384 362 402 340 416 308" stroke="#e0a64a" stroke-width="4.6"/>` +
      `<path d="M368 470 C390 462 408 452 426 436" stroke="#8a5622" stroke-width="7"/><path d="M368 470 C390 462 408 452 426 436" stroke="#e0a64a" stroke-width="4"/>` +
      `<path d="M366 520 C344 510 322 504 298 504" stroke="#8a5622" stroke-width="7"/><path d="M366 520 C344 510 322 504 298 504" stroke="#e0a64a" stroke-width="4"/>` +
      `</g>`,
    // spiral tendrils
    `<g fill="none" stroke="#e8b25a" stroke-width="4" stroke-linecap="round">` +
      `<path d="M300 506 C278 516 262 532 266 546 C270 558 286 554 286 542 C286 534 278 532 276 538"/>` +
      `<path d="M460 416 C478 426 492 442 488 456 C484 468 468 464 468 452 C468 444 476 442 478 448"/>` +
      `<path d="M330 356 C308 358 290 370 292 384 C294 394 308 392 310 382"/>` +
      `<path d="M404 330 C424 322 444 330 446 344 C448 356 432 360 428 348"/>` +
      `</g>`,
  );
  // gear leaves along branches
  const gearLeaves: Array<[number, number, number, string, string, number]> = [
    [332, 528, 20, "#f2c46a", "#6a9a54", 10], [306, 486, 18, "#e8b25a", "#5a8a4a", 20],
    [268, 430, 19, "#ffd884", "#6a9a54", 5], [248, 392, 16, "#f2c46a", "#5a8a4a", 18],
    [290, 448, 13, "#a8d870", "#3f7a48", 12], [402, 480, 20, "#f2c46a", "#6a9a54", 14],
    [444, 434, 18, "#ffd884", "#5a8a4a", 4], [480, 384, 19, "#e8b25a", "#6a9a54", 22],
    [502, 356, 15, "#f2c46a", "#5a8a4a", 8], [418, 318, 17, "#a8d870", "#3f7a48", 16],
    [316, 326, 18, "#f2c46a", "#5a8a4a", 9], [360, 372, 20, "#ffd884", "#6a9a54", 2],
    [392, 456, 14, "#a8d870", "#3f7a48", 20], [346, 566, 17, "#f2c46a", "#5a8a4a", 12],
    [372, 600, 14, "#e8b25a", "#5a8a4a", 6], [438, 462, 13, "#a8d870", "#3f7a48", 14],
  ];
  for (const [x, y, r, fill, hole, rot] of gearLeaves) {
    s.add(sunGear(s, x, y, r, rot, fill, hole));
  }
  // soft green leaves peeking behind gears
  s.add(
    leaf(340, 540, 32, -150, "#5fb06e", "#b8ecb8"), leaf(396, 470, 34, -34, "#4fa264", "#a8e6b0"),
    leaf(318, 360, 30, -120, "#62b474", "#b8ecb8"), leaf(410, 350, 30, -42, "#5fb06e", "#b8ecb8"),
    leaf(458, 402, 30, -20, "#4fa264", "#a8e6b0"), leaf(270, 410, 28, -140, "#5fb06e", "#b8ecb8"),
  );
  // blossoms on the clockwork tree
  const blooms: Array<[number, number, number, string, string, number]> = [
    [236, 342, 20, "#ffd6e0", "#ffe08a", 8], [294, 322, 18, "#fff0f4", "#ffd166", 14],
    [338, 286, 21, "#ffc0d4", "#ffe08a", 4], [398, 272, 20, "#fff0f4", "#ffd166", 10],
    [452, 318, 19, "#ffd6e0", "#ffe08a", 16], [512, 348, 17, "#ffc0d4", "#ffe08a", 6],
    [484, 448, 17, "#fff0f4", "#ffd166", 12], [266, 498, 16, "#ffd6e0", "#ffe08a", 2],
    [282, 380, 15, "#ffe6ec", "#ffd166", 18], [428, 392, 16, "#ffc0d4", "#ffe08a", 8],
    [232, 428, 14, "#fff0f4", "#ffd166", 10], [500, 296, 14, "#ffd6e0", "#ffe08a", 2],
  ];
  let bloomStr = "";
  for (const [x, y, r, p, c, rot] of blooms) {
    bloomStr += roseSmall(x, y, r, rot, p, "#ffb0c6", "#fff6f8", "#d96a8a");
  }
  s.add(bloomStr);
  s.add(
    // bud
    `<g transform="translate(546 322)"><ellipse cx="0" cy="0" rx="9" ry="13" fill="#ffb0c6" transform="rotate(24)"/><path d="M-4 10 C0 14 4 14 6 10" fill="none" stroke="#4fa264" stroke-width="4" stroke-linecap="round"/></g>`,
    `<path d="M498 360 C518 344 536 334 548 324" fill="none" stroke="#c98a3a" stroke-width="5" stroke-linecap="round"/>`,
  );
  // floating tiny gears & magic dust around sprout
  s.add(
    gear(238, 252, 14, 8, "#f2c46a", "#fff0c8", 14, 0.9),
    gear(492, 232, 12, 7, "#ffd884", "#fff0c8", 8, 0.85),
    gear(158, 344, 10, 6, "#e8b25a", "#fff0c8", 4, 0.8),
    gear(548, 486, 11, 7, "#f2c46a", "#fff0c8", 18, 0.85),
    dust(5353, 28, [180, 250], [540, 640], 150, ["#ffe9a8", "#fff6dc", "#ffd6e0", "#c8f0b0"], { rMax: 2.6, sparkle: 0.5, oMin: 0.3, oMax: 0.9 }),
    sparkle(210, 300, 8, "#fff6dc", 0.95),
    sparkle(440, 230, 7, "#fff6dc", 0.9),
    sparkle(548, 412, 7, "#ffe9a8", 0.85),
    sparkle(172, 470, 6, "#fff", 0.85),
  );

  // CHILD KNEELING (left), watching the sprout in wonder
  s.add(
    ellipse(182, 710, 74, 14, "#1e1220", 'opacity="0.5"'),
    `<g transform="translate(176 702)">` +
      // kneeling legs (bent)
      `<path d="M-34 4 C-44 -12 -34 -30 -14 -28 C4 -30 20 -22 30 -8 C34 0 24 8 10 6 L-24 6 Z" fill="#3a6e9a"/>` +
      `<path d="M-36 2 C-50 0 -56 -8 -48 -16 C-42 -22 -32 -18 -28 -10 Z" fill="#e8a05a"/>` +
      `<path d="M-50 -12 C-54 -16 -48 -22 -42 -18" fill="none" stroke="#c98042" stroke-width="3.4" stroke-linecap="round"/>` +
      // boots at back
      `<path d="M-42 4 C-58 4 -62 12 -54 16 L-26 12 C-26 6 -34 4 -42 4 Z" fill="#7a4632"/>` +
      // torso leaning forward (yellow-green raincoat)
      `<path d="M-22 -24 C-18 -58 2 -82 26 -80 C44 -76 50 -52 42 -24 C22 -12 -4 -12 -22 -24 Z" fill="${s.linAt([[0, "#ffe08a"], [0.5, "#f2b84a"], [1, "#d98a3a"]], -20, -80, 42, -16)}"/>` +
      `<path d="M-8 -22 C-6 -44 10 -66 26 -70 C36 -54 36 -36 30 -22 Z" fill="#4a8ab8"/>` +
      `<path d="M6 -72 C14 -84 28 -86 38 -78" fill="none" stroke="#4a8ab8" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="16" cy="-44" r="4.6" fill="#ffd166"/>` +
      // extended arms reaching toward the soil/sprout
      `<path d="M34 -64 C54 -64 74 -60 92 -54" fill="none" stroke="#f2b84a" stroke-width="15" stroke-linecap="round"/>` +
      `<path d="M38 -40 C58 -40 76 -42 94 -46" fill="none" stroke="#e8a63a" stroke-width="14" stroke-linecap="round"/>` +
      `<circle cx="96" cy="-53" r="8" fill="#f6c8a8"/><circle cx="98" cy="-46" r="8" fill="#f2c09e"/>` +
      // head tilted up toward sprout
      `<circle cx="34" cy="-106" r="23" fill="#f6c8a8"/>` +
      `<path d="M10 -108 C6 -128 22 -140 40 -136 C56 -136 64 -120 58 -104 C50 -116 34 -118 24 -112 C18 -114 14 -112 10 -108 Z" fill="#6a4030"/>` +
      `<path d="M48 -124 C58 -118 60 -106 56 -98 C50 -104 46 -112 42 -118 Z" fill="#6a4030"/>` +
      // face: big joyful eye, cheek, smile
      `<circle cx="46" cy="-108" r="3.4" fill="#2e1e1c"/><circle cx="47" cy="-109.2" r="1.2" fill="#fff"/>` +
      `<path d="M44 -99 Q50 -93 56 -98" fill="none" stroke="#b0624a" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="38" cy="-102" r="6" fill="#ff9f90" opacity="0.55"/>` +
      // straw hat with blue ribbon
      `<ellipse cx="34" cy="-132" rx="44" ry="11" fill="#f2cf72"/>` +
      `<path d="M10 -134 C14 -158 50 -160 56 -134 Z" fill="#ffe08a"/>` +
      `<path d="M11 -136 C24 -144 44 -144 55 -136 L55 -128 C44 -135 24 -135 11 -128 Z" fill="#4a8ab8"/>` +
      // tiny trowel in hand
      `<path d="M104 -50 L128 -38" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M126 -40 C138 -42 146 -34 140 -26 C132 -28 124 -34 126 -40 Z" fill="#c9d4dc"/>` +
      `</g>`,
  );

  // little brass watering can on the right
  s.add(
    `<g transform="translate(498 742)">` +
      `<ellipse cx="0" cy="22" rx="44" ry="8" fill="#1e1220" opacity="0.45"/>` +
      `<path d="M-30 -4 L18 -4 L22 20 C10 26 -14 26 -28 20 Z" fill="${s.linAt([[0, "#ffe6a0"], [0.5, "#e0a64a"], [1, "#a86a2a"]], -30, -4, 22, 22)}" stroke="#7a4a1c" stroke-width="3"/>` +
      `<ellipse cx="-4" cy="-4" rx="24" ry="7" fill="#c98a3a" stroke="#7a4a1c" stroke-width="2.6"/>` +
      `<ellipse cx="-4" cy="-4" rx="17" ry="4.4" fill="#6a9a54"/>` +
      `<path d="M20 6 C40 2 54 -8 62 -22" fill="none" stroke="#c98a3a" stroke-width="8" stroke-linecap="round"/>` +
      `<ellipse cx="64" cy="-24" rx="9" ry="6" fill="#ffd884" transform="rotate(-40 64 -24)" stroke="#7a4a1c" stroke-width="2.4"/>` +
      `<path d="M-28 -4 C-44 -18 -44 -32 -30 -34 C-22 -34 -20 -26 -26 -22" fill="none" stroke="#c98a3a" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="24" cy="10" r="3.6" fill="#8a5622"/><path d="M-22 6 L14 6" stroke="#fff0c0" stroke-width="3" stroke-linecap="round" opacity="0.5"/>` +
      `</g>`,
    // magic droplets from watering can spout
    dust(5354, 12, [558, 714], [450, 650], 24, ["#bfe8ff", "#fff6dc", "#ffe9a8"], { rMin: 1.6, rMax: 3.6, sparkle: 0.35, oMin: 0.5, oMax: 0.9 }),
  );

  // foreground spring flowers & butterflies
  s.add(
    grassTuft(56, 792, 40, "#2a7250"), grassTuft(148, 774, 30, "#2a7250"), grassTuft(548, 796, 38, "#236848"), grassTuft(436, 792, 32, "#236848"),
    wildflower(30, 776, 60, 16, "#ff9fb8", "#ffe08a", "#2a7250", 7, -6, 8),
    wildflower(88, 796, 48, 14, "#ffd166", "#e8933a", "#2a7250", 7, 4, -6),
    wildflower(250, 790, 54, 15, "#fff0f4", "#ffd166", "#236848", 8, 5, 4),
    wildflower(574, 762, 56, 16, "#ffd6e0", "#ffe08a", "#236848", 7, -5, -8),
    wildflower(390, 792, 44, 13, "#ffc0d4", "#ffe08a", "#236848", 6, 3, 0),
    grassTuft(318, 796, 34, "#1f5e42"),
    // butterflies
    `<g transform="translate(236, 330) rotate(-16)"><path d="M0 0 C-16 -22 -28 -8 -3 6 Z" fill="#ffe9a8"/><path d="M0 0 C16 -22 28 -8 3 6 Z" fill="#ffd166"/><path d="M0 2 C-11 16 -23 9 -3 4 Z" fill="#fff6dc"/><path d="M0 2 C11 16 23 9 3 4 Z" fill="#f2b84a"/></g>`,
    `<g transform="translate(508, 562) rotate(14)"><path d="M0 0 C-13 -18 -23 -6 -3 5 Z" fill="#ffd6e0"/><path d="M0 0 C13 -18 23 -6 3 5 Z" fill="#ff9fb8"/><path d="M0 2 C-9 13 -19 8 -3 3 Z" fill="#ffe9f0"/><path d="M0 2 C9 13 19 8 3 3 Z" fill="#f28ab2"/></g>`,
  );
  s.add(
    sparkle(500, 590, 7, "#fff6dc", 0.9),
    sparkle(96, 426, 6, "#ffe9a8", 0.8),
    sparkle(554, 174, 6, "#fff", 0.8),
  );
  s.vignette(0.24, "#2a3a52");
}

/* ================================================================== */
/* 54 — The Rain Painter                                               */
/* ================================================================== */

export function card54(s: Scene): void {
  const sky = s.lin([
    [0, "#34455f"],
    [0.3, "#4e6280"],
    [0.58, "#6e829e"],
    [0.8, "#93a4b8"],
    [1, "#aab6c4"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // brighter clearing on the right
  s.add(s.halo(528, 420, 320, "#e8ecf0", 0.4, 0.42));

  // RAINBOW ARC sweeping up the right side of the sky
  const rainbowCols = ["#ff6b6b", "#ffa04a", "#ffd93d", "#6bd68a", "#4ac2d8", "#6a8ae8", "#b07ae8"];
  rainbowCols.forEach((c, i) => {
    const R = 442 - i * 15;
    s.add(`<path d="M${f(540 - R)} 636 A${R} ${R} 0 0 1 540 ${f(636 - R)}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" opacity="0.66"/>`);
  });
  // gray rain clouds (left) & tinted cloud (right)
  s.add(
    cloud(92, 136, 220, "#3f516c", 0.95),
    cloud(236, 94, 170, "#4a5d78", 0.9),
    cloud(376, 144, 150, "#5c6e88", 0.78),
    cloud(544, 152, 200, "#e6dfe6", 0.92),
    cloud(510, 86, 130, "#f6e8e8", 0.7),
    cloudBank(330, 18, 250, "#6f819c", 0.5, 420, 0.4),
  );
  // soft rainbow glow on the right cloud
  s.add(s.halo(548, 152, 110, "#ffd9e0", 0.35, 0.4));

  // far skyline
  s.add(cityRow(5401, 632, "#394a64", "#a8bccc", 9, 80, 200, 0.22, 0.9));

  // LEFT BUILDING (still rainy slate-blue)
  s.add(
    `<rect x="-16" y="270" width="190" height="440" fill="${s.linAt([[0, "#3c4c68"], [0.55, "#2f3f5a"], [1, "#243248"]], -16, 270, 170, 700)}"/>`,
    `<rect x="-20" y="258" width="198" height="22" rx="4" fill="#2a3850"/><rect x="-20" y="258" width="198" height="6" rx="3" fill="#6a7e98" opacity="0.6"/>`,
    `<g fill="none" stroke="#243248" stroke-width="2" opacity="0.5"><path d="M-16 340 L174 340 M-16 452 L174 452 M-16 560 L174 560 M-16 676 L174 676"/></g>`,
    // windows
    [[18, 306, 0], [96, 306, 1], [18, 396, 1], [96, 396, 0], [18, 486, 0], [96, 486, 0], [18, 580, 1], [96, 580, 0]].map(([wx, wy, lit]) =>
      `<rect x="${wx - 4}" y="${wy - 4}" width="62" height="72" rx="4" fill="#223048"/>` +
      `<rect x="${wx}" y="${wy}" width="54" height="64" rx="2" fill="${lit ? s.lin([[0, "#ffe9b0"], [0.6, "#ffcf6b"], [1, "#e8903e"]]) : s.lin([[0, "#8aa0b8"], [1, "#4e6480"]])}"/>` +
      `<path d="M${wx + 27} ${wy} L${wx + 27} ${wy + 64} M${wx} ${wy + 32} L${wx + 54} ${wy + 32}" stroke="#2a3850" stroke-width="4"/>` +
      `<rect x="${wx - 8}" y="${wy + 64}" width="70" height="8" rx="3" fill="#5a6e8a"/>`,
    ).join(""),
    // fish-scale awning (slate) over shop door
    `<g>${Array.from({ length: 6 }, (_, i) => `<path d="M${-10 + i * 32} 640 C${-10 + i * 32} 654 ${22 + i * 32} 654 ${22 + i * 32} 640 Z" fill="${i % 2 ? "#40526e" : "#566984"}"/>`).join("")}</g>`,
    `<rect x="-10" y="628" width="192" height="14" fill="#5a6e8a"/><path d="M-10 640 L182 640" stroke="#2a3850" stroke-width="4"/>`,
    // door
    `<rect x="26" y="660" width="56" height="50" rx="4" fill="#223048"/><rect x="32" y="666" width="44" height="44" rx="2" fill="${s.lin([[0, "#ffd98a"], [1, "#c98446"]])}" opacity="0.85"/>`,
    // grey flower box
    `<rect x="88" y="632" width="74" height="14" rx="4" fill="#3a4a66"/>`,
    foliageCluster(104, 626, 14, ["#4a6274", "#5a7686", "#3f566a"], 5411, 5),
    foliageCluster(140, 626, 14, ["#4a6274", "#5a7686", "#3f566a"], 5412, 5),
    // little cat sheltering on the window sill
    `<g transform="translate(122 552)">` +
      `<path d="M12 6 C26 12 30 2 24 -6" fill="none" stroke="#2c3c56" stroke-width="5" stroke-linecap="round"/>` +
      `<ellipse cx="0" cy="0" rx="12" ry="15" fill="#2c3c56"/>` +
      `<circle cx="-2" cy="-15" r="10" fill="#2c3c56"/>` +
      `<path d="M-10 -20 L-12 -31 L-3 -25 Z M4 -25 L11 -32 L9 -20 Z" fill="#2c3c56"/>` +
      `<circle cx="-6" cy="-15" r="2" fill="#ffe08a"/><circle cx="2" cy="-15" r="2" fill="#ffe08a"/>` +
      `<path d="M-10 2 C-2 6 6 6 11 2" fill="none" stroke="#8aa0bc" stroke-width="2.4" opacity="0.6"/>` +
      `</g>`,
  );

  // MID BUILDINGS
  s.add(
    `<rect x="178" y="404" width="112" height="250" fill="${s.linAt([[0, "#4a5e7c"], [1, "#2e3f5a"]], 178, 404, 290, 654)}"/>`,
    `<rect x="172" y="394" width="124" height="18" rx="4" fill="#2c3a54"/>`,
    [[194, 428, 1], [244, 428, 0], [194, 490, 0], [244, 490, 1], [194, 552, 0], [244, 552, 0]].map(([wx, wy, lit]) =>
      `<rect x="${wx}" y="${wy}" width="38" height="44" rx="2" fill="${lit ? "#ffd98a" : "#6e84a0"}"/><path d="M${wx + 19} ${wy} L${wx + 19} ${wy + 44} M${wx} ${wy + 22} L${wx + 38} ${wy + 22}" stroke="#2a3850" stroke-width="3"/>`,
    ).join(""),
    `<rect x="314" y="440" width="108" height="214" fill="${s.linAt([[0, "#445874"], [1, "#2a3b56"]], 314, 440, 422, 654)}"/>`,
    `<rect x="308" y="430" width="120" height="18" rx="4" fill="#293750"/>`,
    [[330, 464, 0], [378, 464, 1], [330, 528, 1], [378, 528, 0], [330, 590, 0], [378, 590, 0]].map(([wx, wy, lit]) =>
      `<rect x="${wx}" y="${wy}" width="34" height="42" rx="2" fill="${lit ? "#ffd98a" : "#687e9a"}"/><path d="M${wx + 17} ${wy} L${wx + 17} ${wy + 42} M${wx} ${wy + 21} L${wx + 34} ${wy + 21}" stroke="#2a3850" stroke-width="3"/>`,
    ).join(""),
  );

  // RIGHT BUILDING (being painted in color)
  const wallClip = s.clipRect(424, 226, 190, 482);
  s.add(
    `<rect x="424" y="226" width="190" height="482" fill="${s.linAt([[0, "#4a5c7a"], [0.55, "#3a4c68"], [1, "#2c3c56"]], 424, 226, 610, 704)}"/>`,
    `<g clip-path="${wallClip}">` +
      // vivid paint swathes
      `<path d="M420 300 C460 258 530 250 610 280 L610 370 C540 350 480 372 440 348 Z" fill="#ff8a7a" opacity="0.86"/>` +
      `<path d="M446 330 C500 316 560 332 610 300 L610 420 C560 440 500 430 452 408 Z" fill="#ffd166" opacity="0.82"/>` +
      `<circle cx="536" cy="342" r="52" fill="#ffa07a" opacity="0.55"/>` +
      `<path d="M424 470 C474 440 532 448 610 420 L610 560 C552 580 476 566 430 590 Z" fill="#4ac9c0" opacity="0.84"/>` +
      `<path d="M470 520 C520 496 562 502 610 480 L610 640 C556 652 500 630 468 600 Z" fill="#b08ae8" opacity="0.8"/>` +
      `<circle cx="472" cy="612" r="58" fill="#ff9fb8" opacity="0.8"/>` +
      `<circle cx="592" cy="368" r="42" fill="#8fd66a" opacity="0.72"/>` +
      `<path d="M446 280 C470 274 492 278 506 286" fill="none" stroke="#fff3dc" stroke-width="8" stroke-linecap="round" opacity="0.42"/>` +
      `<path d="M514 452 C540 446 568 450 590 460" fill="none" stroke="#fff3dc" stroke-width="7" stroke-linecap="round" opacity="0.42"/>` +
      // paint drips
      `<g stroke-linecap="round">` +
      [[462, 392, 34, "#ff8a7a"], [514, 366, 46, "#ffd166"], [566, 392, 28, "#8fd66a"], [484, 560, 38, "#4ac9c0"], [548, 556, 44, "#b08ae8"], [596, 600, 30, "#ff9fb8"], [448, 632, 28, "#ff9fb8"]].map(([x, y, len, c]) =>
        `<path d="M${x} ${y} L${x} ${Number(y) + Number(len)}" stroke="${c}" stroke-width="9" opacity="0.85"/><circle cx="${x}" cy="${Number(y) + Number(len) + 4}" r="6" fill="${c}" opacity="0.9"/>`,
      ).join("") +
      `</g>` +
      // paint splatter dots
      scatter(5413, 16, [430, 240, 606, 690], ["#ff6b6b", "#ffd93d", "#4ac9c0", "#ff9fb8", "#b08ae8", "#8fd66a"], 3, 8, 0.5, 0.85) +
      `</g>`,
    // roof ledge with drips
    `<rect x="416" y="216" width="200" height="22" rx="4" fill="#2e3c56"/><rect x="416" y="216" width="200" height="6" rx="3" fill="#8a9ab4" opacity="0.55"/>`,
    [[452, 238, 22, "#ff8a7a"], [500, 238, 16, "#ffd166"], [548, 238, 26, "#4ac9c0"], [590, 238, 18, "#b08ae8"]].map(([x, y, len, c]) =>
      `<path d="M${x} ${y} L${x} ${Number(y) + Number(len)}" stroke="${c}" stroke-width="8" stroke-linecap="round" opacity="0.9"/><circle cx="${x}" cy="${Number(y) + Number(len) + 3}" r="5" fill="${c}"/>`,
    ).join(""),
    // colorful windows
    [[444, 262, "#ff8a7a", 1], [536, 262, "#ffd166", 0], [444, 350, "#4ac9c0", 0], [536, 350, "#b08ae8", 1], [444, 438, "#ffd166", 0], [536, 438, "#ff8a7a", 1], [444, 530, "#4ac9c0", 1], [536, 530, "#b08ae8", 0]].map(([wx, wy, frame, lit]) =>
      `<rect x="${Number(wx) - 5}" y="${Number(wy) - 5}" width="52" height="62" rx="4" fill="#2a3a52"/>` +
      `<rect x="${Number(wx) - 1}" y="${Number(wy) - 1}" width="44" height="54" rx="2" fill="${lit ? s.lin([[0, "#fff6dc"], [0.6, "#ffe08a"], [1, "#ffb85a"]]) : s.lin([[0, "#c8e6f2"], [1, "#6a9ec0"]])}"/>` +
      `<path d="M${Number(wx) + 21} ${Number(wy) - 1} L${Number(wx) + 21} ${Number(wy) + 53} M${Number(wx) - 1} ${Number(wy) + 26} L${Number(wx) + 43} ${Number(wy) + 26}" stroke="${frame}" stroke-width="4"/>` +
      `<rect x="${Number(wx) - 8}" y="${Number(wy) + 54}" width="58" height="8" rx="3" fill="${frame}"/>`,
    ).join(""),
    // flower boxes on two windows
    `<rect x="436" y="318" width="66" height="12" rx="3" fill="#b8684a"/>`,
    foliageCluster(450, 312, 13, ["#3f8a5e", "#58aa72", "#2f7450"], 5421, 5),
    foliageCluster(486, 312, 13, ["#3f8a5e", "#58aa72", "#2f7450"], 5422, 5),
    flowerHead(448, 306, 7, "#ff6b6b", "#ffe08a"), flowerHead(472, 302, 7, "#ffd93d", "#e8933a"), flowerHead(494, 306, 7, "#fff3dc", "#ffd166"),
    `<rect x="436" y="598" width="66" height="12" rx="3" fill="#8a6a4a"/>`,
    foliageCluster(452, 592, 13, ["#3f8a5e", "#58aa72", "#2f7450"], 5423, 5),
    flowerHead(448, 586, 7, "#ff9fb8", "#ffe08a"), flowerHead(476, 584, 7, "#b08ae8", "#ffe08a"),
    // striped colorful awning over door
    `<g>${Array.from({ length: 6 }, (_, i) => `<path d="M${428 + i * 30} 642 C${428 + i * 30} 658 ${458 + i * 30} 658 ${458 + i * 30} 642 Z" fill="${i % 2 ? "#ffd166" : "#ff7a6a"}"/>`).join("")}</g>`,
    `<rect x="426" y="630" width="184" height="14" fill="#ff9a7a"/><path d="M426 642 L610 642" stroke="#b8544a" stroke-width="4"/>`,
    // doorway
    `<path d="M492 704 L492 662 A30 30 0 0 1 552 662 L552 704 Z" fill="#2a4e5e"/>`,
    `<path d="M498 704 L498 664 A24 24 0 0 1 546 664 L546 704 Z" fill="${s.lin([[0, "#8ff0e0"], [1, "#3aa8a8"]])}"/>`,
    `<path d="M522 640 L522 704" stroke="#2a4e5e" stroke-width="4"/>`,
    // climbing painted vines & blossoms up the corner
    strokePath("M606 704 C592 650 610 596 596 540 C588 502 602 462 594 424", "#3f9a6a", 4.4),
    leaf(602, 660, 22, -160, "#58b27c", "#b4ecc4"), leaf(600, 606, 20, -20, "#4faa72", "#a8e6b8"),
    leaf(598, 548, 22, -150, "#62ba84", "#bff0cc"), leaf(596, 488, 20, -24, "#4faa72", "#a8e6b8"),
    leaf(594, 440, 20, -140, "#58b27c", "#b4ecc4"),
    flowerHead(606, 622, 8, "#ff9fb8", "#ffe08a"), flowerHead(598, 500, 8, "#ffd166", "#e8933a"), flowerHead(592, 428, 8, "#ffd6e0", "#ffe08a"),
  );

  // STREET LAMP (left) with warm glow
  s.add(
    `<path d="M162 660 L162 520 C162 500 174 488 196 488" fill="none" stroke="#232f44" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M156 664 L168 664 L172 706 L152 706 Z" fill="#232f44"/>`,
    s.halo(198, 512, 60, "#ffcf6b", 0.55, 0.38),
    `<path d="M188 494 L208 490 L212 506 L192 512 Z" fill="#2a3850"/><ellipse cx="200" cy="512" rx="8" ry="10" fill="#ffe08a" filter="${s.glow(3, 2)}"/>`,
  );

  // WET STREET
  s.add(
    `<rect x="0" y="640" width="600" height="160" fill="${s.linAt([[0, "#5a6e88"], [0.35, "#42546e"], [0.75, "#2e3e56"], [1, "#1f2e44"]], 0, 640, 0, 800)}"/>`,
    `<path d="M0 646 C160 638 440 638 600 646" fill="none" stroke="#8a9cb4" stroke-width="3" opacity="0.5"/>`,
    `<g stroke="#7a8ea8" stroke-width="2" opacity="0.25" fill="none">` +
      Array.from({ length: 12 }, (_, i) => `<path d="M${20 + (i % 4) * 150 + (i > 5 ? 40 : 0)} ${688 + Math.floor(i / 4) * 42} q30 -5 60 0"/>`).join("") +
      `</g>`,
    // gutter line
    `<path d="M142 664 L458 664" stroke="#1e2c42" stroke-width="5" opacity="0.45"/>`,
  );
  // puddles with rainbow reflections
  const puddle = (cx: number, cy: number, rx: number, ry: number, seed: number): string => {
    const rr = rng(seed);
    let g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${s.radAt([[0, "#8fc4e0", 0.85], [0.6, "#5a86a8", 0.8], [1, "#34506e", 0.65]], cx, cy, rx)}"/>`;
    g += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#b8d4e8" stroke-width="2.4" opacity="0.5"/>`;
    const cols = ["#ff7a7a", "#ffb05a", "#ffe066", "#7fe09a", "#5fd0e6", "#8a9af0", "#c08af0"];
    for (let i = 0; i < 4; i++) {
      const yy = cy - ry * 0.44 + i * (ry * 0.3);
      const w = rx * (0.5 + rr() * 0.38);
      const x0 = cx - w / 2 + (rr() - 0.5) * rx * 0.24;
      g += `<path d="M${f(x0)} ${f(yy)} q${f(w * 0.25)} ${f(-ry * 0.1)} ${f(w * 0.5)} 0 q${f(w * 0.25)} ${f(ry * 0.1)} ${f(w * 0.5)} 0" fill="none" stroke="${cols[(i + Math.floor(rr() * 3)) % 7]}" stroke-width="${f(Math.max(2, ry * 0.15))}" stroke-linecap="round" opacity="0.75"/>`;
    }
    g += `<ellipse cx="${cx - rx * 0.3}" cy="${cy - ry * 0.35}" rx="${rx * 0.22}" ry="${ry * 0.2}" fill="#fff" opacity="0.32"/>`;
    return g;
  };
  s.add(
    puddle(110, 752, 92, 25, 5431),
    puddle(420, 766, 86, 21, 5432),
    puddle(538, 716, 48, 13, 5433),
    puddle(260, 700, 42, 10, 5434),
  );

  // RAIN (gray on the left, colorful drops on the right)
  const rainR = rng(5441);
  for (let i = 0; i < 44; i++) {
    const x = 4 + rainR() * 430;
    const y = 30 + rainR() * 590;
    const len = 18 + rainR() * 24;
    s.add(strokePath(`M${f(x)} ${f(y)} l${f(-len * 0.22)} ${f(len)}`, "#cfe0ee", 2.2, `opacity="${f(0.22 + rainR() * 0.34)}"`));
  }
  // colorful raindrops on the painted side
  const colDrops = ["#ff6b6b", "#ffa04a", "#ffd93d", "#6bd68a", "#4ac2d8", "#8a8ae8", "#ff8fc0"];
  const dropR = rng(5442);
  for (let i = 0; i < 27; i++) {
    const x = 360 + dropR() * 236;
    const y = 60 + dropR() * 560;
    const r = 2.6 + dropR() * 4.4;
    const c = colDrops[Math.floor(dropR() * colDrops.length)];
    s.add(
      dropR() < 0.28
        ? sparkle(x, y, r * 2.2, c, 0.85, dropR() * 60)
        : `<path d="M${f(x)} ${f(y - r)} C${f(x + r)} ${f(y)} ${f(x + r * 0.8)} ${f(y + r * 1.1)} ${f(x)} ${f(y + r * 1.1)} C${f(x - r * 0.8)} ${f(y + r * 1.1)} ${f(x - r)} ${f(y)} ${f(x)} ${f(y - r)} Z" fill="${c}" opacity="${f(0.6 + dropR() * 0.32)}"/>`,
    );
  }

  // PAINT RIBBON flowing from the brush into the sky
  const ribbonPath = (dx: number, dy: number): string =>
    `M${f(376 + dx)} ${f(566 + dy)} C${f(422 + dx)} ${f(518 + dy)} ${f(438 + dx)} ${f(452 + dy)} ${f(388 + dx)} ${f(406 + dy)} C${f(334 + dx)} ${f(356 + dy)} ${f(348 + dx)} ${f(282 + dy)} ${f(414 + dx)} ${f(246 + dy)} C${f(466 + dx)} ${f(218 + dy)} ${f(516 + dx)} ${f(218 + dy)} ${f(544 + dx)} ${f(166 + dy)}`;
  s.add(`<path d="${ribbonPath(0, 0)}" fill="none" stroke="#fff6e8" stroke-width="74" stroke-linecap="round" opacity="0.16" filter="${s.blur(10)}"/>`);
  rainbowCols.forEach((c, i) => {
    const dy = (i - 3) * 8.4;
    const dx = (i - 3) * 1.6;
    s.add(`<path d="${ribbonPath(dx, dy)}" fill="none" stroke="${c}" stroke-width="10.5" stroke-linecap="round" opacity="0.92"/>`);
    if (i % 2 === 0) s.add(`<path d="${ribbonPath(dx, dy)}" fill="none" stroke="#fff3dc" stroke-width="2" stroke-linecap="round" opacity="0.32"/>`);
  });
  // ribbon swirl around the cloud + splashes of color
  s.add(
    `<path d="M494 178 C520 196 548 188 556 208 C562 224 540 236 528 224 C518 214 532 202 544 208" fill="none" stroke="#ffe08a" stroke-width="8" stroke-linecap="round" opacity="0.85"/>`,
    // glowing paint drops along the ribbon
    scatter(5443, 24, [340, 140, 570, 560], ["#ff6b6b", "#ffa04a", "#ffd93d", "#6bd68a", "#4ac2d8", "#b07ae8", "#ff9fc8"], 2.8, 6, 0.55, 0.9),
    sparkle(526, 148, 10, "#fff6dc", 0.95),
    sparkle(426, 206, 8, "#ffe9a8", 0.9),
    sparkle(330, 330, 7, "#fff", 0.85),
    sparkle(498, 300, 7, "#ffd6e0", 0.85),
    sparkle(390, 468, 6, "#fff6dc", 0.85),
    // little rainbow hearts & stars drifting
    heart(464, 288, 8, "#ff8fa8", 'opacity="0.85"'),
    heart(352, 258, 6, "#ffd166", 'opacity="0.85"'),
  );
  // color drops blooming into flowers on lower right
  s.add(
    wildflower(572, 772, 46, 12, "#ff6b6b", "#ffe08a", "#3f8a5e", 6, -4, 8),
    wildflower(534, 790, 40, 11, "#ffd93d", "#e8933a", "#3f8a5e", 6, 3, -6),
    wildflower(590, 730, 36, 10, "#b08ae8", "#ffe08a", "#3f8a5e", 6, 4),
    grassTuft(558, 796, 30, "#3f8a5e"), grassTuft(594, 796, 34, "#357a52"),
  );

  // CHILD PAINTER (center foreground)
  s.add(
    ellipse(268, 768, 68, 13, "#16202e", 'opacity="0.55"'),
    `<g transform="translate(268 764)">` +
      // red rain boots
      `<path d="M-28 -4 L-8 -4 L-8 10 C-14 14 -28 14 -34 10 C-34 2 -30 0 -28 -4 Z" fill="#e85a4a"/>` +
      `<path d="M12 -4 L32 -4 L34 8 C30 14 16 14 10 10 C10 2 12 0 12 -4 Z" fill="#d94a42"/>` +
      `<path d="M-30 8 C-22 11 -14 11 -10 8 M14 8 C20 11 28 11 32 8" fill="none" stroke="#ffb09a" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
      // yellow raincoat
      `<path d="M-34 -18 C-38 -52 -30 -94 -18 -106 C-8 -114 12 -114 22 -106 C36 -92 42 -52 38 -18 C22 -6 -18 -6 -34 -18 Z" fill="${s.linAt([[0, "#ffe680"], [0.45, "#ffd24a"], [1, "#e8a03a"]], -34, -110, 38, -8)}" stroke="#b87a28" stroke-width="3"/>` +
      `<path d="M-24 -100 C-10 -108 8 -108 20 -102" fill="none" stroke="#fff6c8" stroke-width="5" stroke-linecap="round" opacity="0.65"/>` +
      `<path d="M-4 -108 C-2 -74 -2 -42 -4 -14" fill="none" stroke="#b87a28" stroke-width="3.4" opacity="0.65"/>` +
      `<circle cx="2" cy="-86" r="4.6" fill="#c9882a"/><circle cx="2" cy="-64" r="4.6" fill="#c9882a"/><circle cx="2" cy="-42" r="4.6" fill="#c9882a"/>` +
      // collar / hood behind neck
      `<path d="M-24 -104 C-34 -114 -26 -128 -14 -124 C-4 -122 0 -112 -6 -104 Z" fill="#f2b83a"/>` +
      // left arm holding palette
      `<path d="M-26 -94 C-44 -88 -56 -78 -60 -66" fill="none" stroke="#ffd24a" stroke-width="17" stroke-linecap="round"/>` +
      `<path d="M-26 -94 C-44 -88 -56 -78 -60 -66" fill="none" stroke="#fff6c8" stroke-width="4" stroke-linecap="round" opacity="0.5"/>` +
      `<circle cx="-60" cy="-64" r="8.5" fill="#f6c8a8"/>` +
      // palette
      `<g transform="translate(-62 -62) rotate(-14)">` +
      `<ellipse cx="0" cy="0" rx="34" ry="24" fill="#d9a26a" stroke="#8a5a34" stroke-width="3"/>` +
      `<ellipse cx="-2" cy="-2" rx="29" ry="19" fill="#f2cf9a"/>` +
      `<ellipse cx="15" cy="6" rx="6.4" ry="5" fill="#8a5a34"/>` +
      `<circle cx="-18" cy="-8" r="6" fill="#ff6b6b"/><circle cx="-6" cy="-12" r="5.6" fill="#ffd93d"/><circle cx="8" cy="-12" r="5.4" fill="#4ac9c0"/>` +
      `<circle cx="-16" cy="6" r="5.6" fill="#8a8ae8"/><circle cx="-2" cy="9" r="5" fill="#ff9fc8"/>` +
      `</g>` +
      // right arm raised with paintbrush
      `<path d="M22 -96 C40 -100 54 -112 66 -128" fill="none" stroke="#ffd24a" stroke-width="17" stroke-linecap="round"/>` +
      `<path d="M22 -96 C40 -100 54 -112 66 -128" fill="none" stroke="#fff6c8" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
      `<circle cx="68" cy="-130" r="8.5" fill="#f6c8a8"/>` +
      // paintbrush
      `<path d="M60 -124 L104 -190" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M62 -126 L102 -186" stroke="#d9a26a" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M100 -184 L108 -197 L118 -192 L110 -179 Z" fill="#ffd166" stroke="#b87a28" stroke-width="2"/>` +
      `<path d="M108 -196 C118 -210 134 -212 142 -202 C130 -204 122 -198 116 -190 Z" fill="#ff8a7a"/>` +
      `<path d="M110 -192 C120 -200 130 -198 136 -190 C128 -192 120 -190 114 -184 Z" fill="#4ac9c0"/>` +
      // head
      `<circle cx="8" cy="-132" r="22" fill="#f6c8a8"/>` +
      // hair fringe under beret
      `<path d="M-14 -136 C-14 -152 4 -158 20 -152 C30 -148 34 -138 30 -128 C24 -136 14 -140 6 -138 C0 -142 -8 -140 -14 -136 Z" fill="#4a2e2e"/>` +
      `<path d="M-12 -128 C-16 -118 -12 -110 -6 -108 C-8 -116 -8 -122 -6 -128 Z" fill="#4a2e2e"/>` +
      // beret
      `<path d="M-18 -148 C-20 -168 8 -180 30 -172 C44 -166 44 -150 32 -144 C18 -140 -8 -140 -18 -148 Z" fill="#2f9a9a"/>` +
      `<path d="M-12 -156 C0 -168 18 -172 32 -166" fill="none" stroke="#8fe0dc" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
      `<circle cx="30" cy="-176" r="5" fill="#2f9a9a"/>` +
      // face: eye, smile, cheek
      `<circle cx="20" cy="-133" r="3.4" fill="#2e1e1c"/><circle cx="21" cy="-134.2" r="1.1" fill="#fff"/>` +
      `<path d="M16 -124 Q22 -118 29 -123" fill="none" stroke="#b0624a" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="13" cy="-127" r="5.6" fill="#ff9f90" opacity="0.55"/>` +
      `<circle cx="-4" cy="-130" r="4.6" fill="#f2bca0"/>` +
      `</g>`,
  );

  // paint cans & spilled color (bottom left)
  s.add(
    `<g transform="translate(96 766)">` +
      `<ellipse cx="0" cy="20" rx="46" ry="8" fill="#16202e" opacity="0.5"/>` +
      `<path d="M-26 -6 L26 -6 L22 20 L-22 20 Z" fill="${s.linAt([[0, "#a8b8c8"], [0.5, "#7a8ea2"], [1, "#4e6278"]], -26, -6, 26, 20)}" stroke="#3a4a60" stroke-width="3"/>` +
      `<ellipse cx="0" cy="-6" rx="26" ry="7" fill="#8a9eb2" stroke="#3a4a60" stroke-width="2.6"/>` +
      `<ellipse cx="0" cy="-6" rx="20" ry="4.6" fill="#4ac9c0"/>` +
      `<path d="M-8 -6 C-4 -12 4 -12 8 -6" fill="none" stroke="#3a4a60" stroke-width="3"/>` +
      `<path d="M24 4 C36 0 46 -8 50 -18" fill="none" stroke="#4ac9c0" stroke-width="7" stroke-linecap="round" opacity="0.85"/>` +
      `<circle cx="52" cy="-20" r="5" fill="#4ac9c0"/>` +
      `<path d="M-22 4 L16 4" stroke="#d8e4ee" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
      `</g>` +
      `<g transform="translate(142 782)">` +
      `<path d="M-22 -5 L22 -5 L19 17 L-19 17 Z" fill="${s.linAt([[0, "#a8b8c8"], [0.5, "#7a8ea2"], [1, "#4e6278"]], -22, -5, 22, 17)}" stroke="#3a4a60" stroke-width="3"/>` +
      `<ellipse cx="0" cy="-5" rx="22" ry="6" fill="#8a9eb2" stroke="#3a4a60" stroke-width="2.6"/>` +
      `<ellipse cx="0" cy="-5" rx="17" ry="4" fill="#ffd93d"/>` +
      `<path d="M-28 4 C-8 14 14 14 34 2" fill="none" stroke="#ffd93d" stroke-width="6" stroke-linecap="round" opacity="0.7"/>` +
      `</g>` +
      `<g transform="translate(46 792) rotate(-24)"><rect x="-4" y="-34" width="8" height="42" rx="3" fill="#8a5a34"/><rect x="-5" y="-14" width="10" height="10" fill="#ffd166"/><path d="M-5 -32 C-8 -46 8 -50 6 -34 Z" fill="#ff6b6b"/></g>` +
      `<ellipse cx="58" cy="788" rx="26" ry="6" fill="#4ac9c0" opacity="0.6"/><ellipse cx="30" cy="798" rx="14" ry="4" fill="#ff6b6b" opacity="0.65"/>`,
    // paint splashes
    scatter(5444, 15, [20, 700, 580, 796], ["#ff6b6b", "#ffd93d", "#4ac9c0", "#ff9fc8", "#b08ae8"], 2.6, 5.8, 0.55, 0.9),
  );
  // little rain puddle splash rings
  s.add(
    `<g fill="none" stroke="#cfe0ee" stroke-width="2" opacity="0.5"><ellipse cx="196" cy="726" rx="14" ry="4"/><ellipse cx="196" cy="726" rx="24" ry="7" opacity="0.6"/><ellipse cx="506" cy="760" rx="12" ry="3.4"/><ellipse cx="506" cy="760" rx="20" ry="5.6" opacity="0.6"/></g>`,
  );
  s.vignette(0.34, "#101a2a");
}

/* ================================================================== */
/* 55 — The Comet Choir                                                */
/* ================================================================== */

function owlChoir(
  x: number,
  y: number,
  sc: number,
  body: string,
  belly: string,
  dark: string,
  opts: { rot?: number; wingUp?: boolean; scarf?: string; beakOpen?: boolean; tuft?: string; bellyMarks?: boolean } = {},
): string {
  const { rot = 0, wingUp = false, scarf, beakOpen = true, tuft = dark } = opts;
  const q = (v: number) => String(Math.round(v * 100) / 100);
  const eye = (ex: number, ey: number, r: number): string =>
    `<circle cx="${ex}" cy="${ey}" r="${q(r + 3.2)}" fill="#3a2a2c"/>` +
    `<circle cx="${ex}" cy="${ey}" r="${q(r)}" fill="#ffd93d"/>` +
    `<circle cx="${ex}" cy="${ey - 0.6}" r="${q(r * 0.5)}" fill="#241c20"/>` +
    `<circle cx="${q(ex - r * 0.32)}" cy="${q(ey - r * 0.36)}" r="${q(r * 0.22)}" fill="#fffdf4"/>`;
  return (
    `<g transform="translate(${q(x)} ${q(y)}) rotate(${q(rot)}) scale(${q(sc)})">` +
    // talons
    `<g stroke="#ff9a3a" stroke-width="5" stroke-linecap="round" fill="none"><path d="M-16 -2 L-16 5 M-10 -2 L-8 5 M-22 -1 L-17 4 M10 -2 L8 5 M16 -2 L16 5 M22 -1 L17 4"/></g>` +
    // body
    `<path d="M0 -86 C28 -86 44 -58 42 -28 C40 -6 24 2 0 2 C-24 2 -40 -6 -42 -28 C-44 -58 -28 -86 0 -86 Z" fill="${body}"/>` +
    // belly
    `<ellipse cx="0" cy="-28" rx="24" ry="29" fill="${belly}" opacity="0.94"/>` +
    `<g fill="none" stroke="${dark}" stroke-width="2.6" stroke-linecap="round" opacity="0.45"><path d="M-10 -20 q5 5 10 0 M2 -20 q5 5 10 0 M-4 -10 q5 5 10 0 M4 -1 q5 4 10 0 M-14 -2 q5 4 10 0"/></g>` +
    // wings
    (wingUp
      ? `<path d="M-34 -56 C-56 -64 -72 -86 -74 -108 C-62 -100 -52 -98 -44 -102 C-48 -88 -44 -78 -36 -72 C-42 -68 -40 -60 -34 -56 Z" fill="${dark}"/>` +
        `<path d="M34 -54 C48 -48 56 -36 58 -22 C48 -26 40 -24 34 -18 C38 -30 38 -42 34 -54 Z" fill="${dark}"/>` +
        `<path d="M-64 -98 C-58 -86 -50 -76 -40 -68" fill="none" stroke="${belly}" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`
      : `<path d="M-38 -62 C-52 -48 -52 -20 -36 -8 C-40 -24 -38 -44 -28 -58 Z" fill="${dark}"/>` +
        `<path d="M38 -62 C52 -48 52 -20 36 -8 C40 -24 38 -44 28 -58 Z" fill="${dark}"/>` +
        `<path d="M-44 -42 C-46 -30 -44 -20 -40 -14 M44 -42 C46 -30 44 -20 40 -14" fill="none" stroke="${belly}" stroke-width="2.4" stroke-linecap="round" opacity="0.35"/>`) +
    // ear tufts
    `<path d="M-26 -76 L-36 -104 L-12 -86 Z" fill="${body}"/><path d="M-28 -82 L-33 -98 L-20 -88 Z" fill="${tuft}"/>` +
    `<path d="M26 -76 L36 -104 L12 -86 Z" fill="${body}"/><path d="M28 -82 L33 -98 L20 -88 Z" fill="${tuft}"/>` +
    // face disc
    `<circle cx="-14" cy="-56" r="21" fill="${belly}"/><circle cx="14" cy="-56" r="21" fill="${belly}"/>` +
    `<path d="M0 -78 C4 -72 4 -66 0 -62 C-4 -66 -4 -72 0 -78 Z" fill="${belly}"/>` +
    // eyes
    eye(-14, -58, 10) +
    eye(14, -58, 10) +
    // little feather brow ticks
    `<path d="M-24 -70 L-12 -74 M24 -70 L12 -74" stroke="${dark}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>` +
    // beak (open singing)
    (beakOpen
      ? `<path d="M0 -52 L-10 -42 L0 -39 L10 -42 Z" fill="#ffb03a"/><path d="M0 -39 L-8 -30 L0 -26 L8 -30 Z" fill="#e87a2a"/><path d="M-4 -38 L4 -38 L2 -32 L-2 -32 Z" fill="#7a2a2a"/>`
      : `<path d="M-8 -44 L0 -30 L8 -44 L0 -40 Z" fill="#ffb03a"/>`) +
    // scarf
    (scarf
      ? `<path d="M-30 -86 C-10 -78 12 -78 30 -86 C26 -74 10 -70 0 -74 C-12 -70 -26 -74 -30 -86 Z" fill="${scarf}"/><path d="M16 -78 C28 -74 32 -60 28 -46 C22 -56 18 -64 10 -70 Z" fill="${scarf}"/>`
      : "") +
    `</g>`
  );
}

export function card55(s: Scene): void {
  const sky = s.lin([
    [0, "#070a2c"],
    [0.26, "#18124a"],
    [0.52, "#2e1a62"],
    [0.76, "#48226e"],
    [1, "#5e2c72"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(5501, 115, [0, 0, 600, 560], ["#ffffff", "#ffe9b0", "#c8d2ff", "#ffd6f0"], { rMin: 0.6, rMax: 2, sparkle: 0.22, sparkleR: 6, oMin: 0.35, oMax: 0.95 }));
  // crescent moon upper-left
  s.add(
    s.halo(76, 110, 100, "#ffe2a0", 0.5, 0.34),
    crescent(80, 110, 36, "#ffecb0", -26, 1, `filter="${s.glow(7, 2)}"`),
    `<circle cx="112" cy="94" r="3.6" fill="#fff6dc"/><circle cx="54" cy="136" r="2.6" fill="#fff6dc"/>`,
  );
  // night clouds
  s.add(
    cloud(514, 262, 190, "#3a2a70", 0.55),
    cloud(92, 292, 170, "#321f64", 0.5),
    cloud(310, 74, 150, "#241a58", 0.45),
    cloud(572, 450, 150, "#4a2a72", 0.45),
    cloudBank(250, 14, 240, "#3f2a76", 0.5, 300, 0.22),
  );

  // COMET with long luminous tail
  const cx = 430, cy = 152;
  const tailG1 = s.linAt([[0, "#d8fff8", 0.95], [0.35, "#7fe8e0", 0.62], [1, "#4a8ad8", 0]], cx, cy, 70, 40);
  const tailG2 = s.linAt([[0, "#fff6dc", 0.95], [0.4, "#ffe08a", 0.55], [1, "#ffb86b", 0]], cx, cy, 100, 80);
  const tailG3 = s.linAt([[0, "#f0e0ff", 0.9], [0.4, "#b08aff", 0.55], [1, "#7a5ad8", 0]], cx, cy, 90, 10);
  s.add(
    s.halo(cx, cy, 190, "#8fe8e8", 0.45, 0.34),
    s.halo(cx, cy, 90, "#fffbe4", 0.55, 0.4),
    `<path d="M${cx} ${cy} L74 28 C108 20 160 48 214 84 Z" fill="${tailG3}" filter="${s.blur(3)}"/>`,
    `<path d="M${cx} ${cy} L58 58 C104 58 176 86 238 110 Z" fill="${tailG1}" filter="${s.blur(3)}"/>`,
    `<path d="M${cx} ${cy} L74 114 C120 108 190 120 252 132 Z" fill="${tailG2}" filter="${s.blur(3)}"/>`,
    `<path d="M${cx} ${cy} L96 46 C140 52 196 78 252 98 Z" fill="#fffbe8" opacity="0.5" filter="${s.blur(5)}"/>`,
    // comet head
    `<circle cx="${cx}" cy="${cy}" r="19" fill="#fffbe8" filter="${s.glow(10, 2)}"/>`,
    `<circle cx="${cx}" cy="${cy}" r="12" fill="#fff" opacity="0.9"/>`,
    `<path d="M${cx - 22} ${cy - 4} C${cx - 8} ${cy - 18} ${cx + 12} ${cy - 16} ${cx + 18} ${cy - 2}" fill="none" stroke="#bff8f0" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    // tail sparkles
    dust(5511, 36, [cx - 16, cy - 8], [96, 62], 26, ["#bff8f0", "#ffe08a", "#d8d0ff", "#fff"], { rMax: 2.8, sparkle: 0.5, oMin: 0.4, oMax: 0.95 }),
    dust(5512, 18, [cx - 30, cy + 10], [180, 136], 20, ["#ffe08a", "#fff6dc"], { rMax: 2.4, sparkle: 0.4, oMin: 0.35, oMax: 0.85 }),
    sparkle(cx + 34, cy - 26, 9, "#fff6dc", 0.95),
    sparkle(cx - 34, cy + 28, 7, "#bff8f0", 0.9),
    sparkle(330, 108, 6, "#ffe9a8", 0.85),
  );

  // distant town silhouette
  s.add(
    cityRow(5502, 676, "#1a1642", "#ffcf6b", 11, 40, 130, 0.32, 0.95, ["#221a4c", "#18143c"]),
    scatter(5503, 24, [20, 566, 580, 676], ["#ffe08a", "#ffcf6b", "#ffb347"], 1.8, 3.2, 0.45, 0.9),
  );
  // distant church spire & lit clock
  s.add(
    `<g transform="translate(64 600)" opacity="0.95"><rect x="-12" y="-36" width="24" height="60" fill="#1a1642"/><path d="M-16 -36 L0 -84 L16 -36 Z" fill="#1e1848"/><rect x="-4" y="-70" width="8" height="12" fill="#ffcf6b" opacity="0.85"/></g>`,
  );

  // choir warm glow behind the rooftop
  s.add(s.halo(300, 610, 290, "#ffb86b", 0.2, 0.42));

  // FOREGROUND ROOFTOPS & CHIMNEY
  s.add(
    `<path d="M-20 800 L-20 692 L36 648 L188 648 L228 628 L420 628 L462 660 L620 660 L620 800 Z" fill="${s.linAt([[0, "#3a2a68"], [0.4, "#241a4c"], [1, "#120e30"]], 0, 628, 0, 800)}"/>`,
    // ridge highlights
    `<path d="M36 648 L188 648 M228 628 L420 628 M462 660 L620 660" stroke="#8a6ab8" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M-20 692 L36 648 M188 648 L228 628 M420 628 L462 660" stroke="#6a4e98" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`,
    // tile rows
    `<g fill="none" stroke="#6a5298" stroke-width="2.4" opacity="0.35">` +
      `<path d="M-10 678 C60 670 140 676 200 666 M18 706 C110 698 200 704 280 692 M250 704 C340 696 430 704 520 694 M420 736 C480 728 550 734 610 726"/>` +
      Array.from({ length: 11 }, (_, i) => `<path d="M${22 + i * 52} 650 q10 12 20 0 M${10 + i * 54} 682 q10 12 20 0" opacity="0.6"/>`).join("") +
      `</g>`,
    // CHIMNEY (right) with cap
    `<rect x="448" y="552" width="58" height="126" fill="${s.linAt([[0, "#4a326e"], [0.5, "#35245a"], [1, "#1e1440"]], 448, 552, 506, 678)}" stroke="#1a1238" stroke-width="3"/>`,
    `<rect x="440" y="540" width="74" height="16" rx="5" fill="#5a3e82"/><rect x="440" y="540" width="74" height="5" rx="2.5" fill="#9a7ac8" opacity="0.65"/>`,
    `<g stroke="#1e1440" stroke-width="2.4" opacity="0.55" fill="none"><path d="M448 586 L506 586 M448 616 L506 616 M448 648 L506 648 M466 566 L466 586 M486 586 L486 616 M464 616 L464 648 M488 648 L488 672"/></g>`,
    // smoke curl
    `<path d="M476 532 C462 510 490 494 474 470 C462 450 484 438 476 416" fill="none" stroke="#b8a8e0" stroke-width="6" stroke-linecap="round" opacity="0.25"/>`,
    // warm attic window in the roof
    `<path d="M252 758 L252 722 A28 28 0 0 1 308 722 L308 758 Z" fill="#2a1c48"/>`,
    `<path d="M258 756 L258 724 A22 22 0 0 1 302 724 L302 756 Z" fill="${s.lin([[0, "#fff3c0"], [0.6, "#ffcf6b"], [1, "#e8903e"]])}"/>`,
    `<path d="M280 702 L280 756 M258 734 L302 734" stroke="#4a2a42" stroke-width="4"/>`,
    s.halo(280, 736, 64, "#ffcf6b", 0.36, 0.4),
    // chimney-top little flag / pot
    `<path d="M452 702 L530 702 L540 800 L438 800 Z" fill="#1a143e"/>`,
  );

  // OWL CHOIR (5 owls on roofs & chimney)
  s.add(
    // soft glow rims behind owls
    s.halo(76, 612, 64, "#ffd98a", 0.24, 0.4),
    s.halo(166, 606, 76, "#ffd98a", 0.26, 0.4),
    s.halo(292, 584, 96, "#ffd98a", 0.3, 0.4),
    s.halo(390, 596, 76, "#ffd98a", 0.26, 0.4),
    s.halo(480, 502, 70, "#ffd98a", 0.24, 0.4),
    owlChoir(76, 648, 0.96, "#8a6a5a", "#f2dfc4", "#5a3e3c", { rot: -7, tuft: "#5a3e3c", scarf: "#4ac9c0" }),
    owlChoir(166, 648, 1.16, "#c98f5a", "#ffe9c8", "#8a5636", { rot: 5, tuft: "#8a5636" }),
    owlChoir(292, 628, 1.32, "#f2d8b0", "#fff6e6", "#b98268", { rot: -3, wingUp: true, scarf: "#e8565a", tuft: "#c99274" }),
    owlChoir(390, 628, 1.08, "#9a7ab8", "#efe0ff", "#5e4682", { rot: 6, tuft: "#5e4682" }),
    owlChoir(480, 540, 1.0, "#6a8aa8", "#e4f0f8", "#3e5e7e", { rot: -4, tuft: "#3e5e7e", scarf: "#ffd166" }),
  );
  // conductor wand held out from the raised wing of the center owl
  s.add(
    `<path d="M196 482 L162 450" stroke="#ffe08a" stroke-width="4.4" stroke-linecap="round"/>`,
    s.halo(158, 446, 22, "#ffe08a", 0.65, 0.42),
    sparkle(158, 446, 9, "#fffbe4", 0.95),
  );

  // MUSICAL STREAM rising to the comet
  s.add(
    `<g fill="none" stroke-linecap="round">` +
      `<path d="M300 486 C246 408 278 330 350 290 C410 256 444 220 430 176" stroke="#ffe08a" stroke-width="5.5" opacity="0.5"/>` +
      `<path d="M352 500 C330 430 366 368 410 336 C464 302 486 250 452 194" stroke="#8fe8e0" stroke-width="4.6" opacity="0.48"/>` +
      `<path d="M428 490 C468 460 506 456 532 404 C552 366 552 334 540 312" stroke="#c8a0ff" stroke-width="4.2" opacity="0.42"/>` +
      `</g>` +
      // sound arcs beside the singers
      `<g fill="none" stroke="#fff3dc" stroke-linecap="round" opacity="0.72">` +
      `<path d="M40 566 C28 552 28 536 40 522" stroke-width="3.6"/><path d="M30 572 C14 552 14 530 30 510" stroke-width="3" opacity="0.6"/>` +
      `<path d="M234 560 C248 546 250 530 238 516" stroke-width="3.6"/><path d="M244 566 C262 546 262 524 246 504" stroke-width="3" opacity="0.6"/>` +
      `</g>`,
  );
  // glowing notes (big & small)
  s.add(
    note(224, 438, 0.96, "#ffe08a", { type: "beamed", rot: -12 }),
    note(276, 356, 0.72, "#8fe8e0", { type: "eighth", rot: 10 }),
    note(342, 300, 0.92, "#fff6dc", { type: "beamed", rot: -8 }),
    note(404, 246, 0.7, "#ffb3d8", { type: "eighth", rot: 12 }),
    note(456, 204, 0.6, "#ffe08a", { type: "single", rot: -10 }),
    note(148, 456, 0.72, "#c8a0ff", { type: "eighth", rot: 8 }),
    note(96, 512, 0.58, "#ffe08a", { type: "beamed", rot: -14 }),
    note(368, 414, 0.62, "#ffb3d8", { type: "single", rot: 14 }),
    note(494, 328, 0.7, "#8fe8e0", { type: "beamed", rot: 8 }),
    note(538, 396, 0.54, "#ffe08a", { type: "eighth", rot: -10 }),
    note(556, 282, 0.54, "#fff6dc", { type: "single", rot: 12 }),
    note(130, 380, 0.5, "#ffe08a", { type: "single", rot: -8 }),
    note(300, 214, 0.6, "#c8a0ff", { type: "eighth", rot: 6 }),
    // little hearts & sparkles
    heart(388, 292, 8, "#ff9fb8", 'opacity="0.85"'),
    heart(232, 332, 6, "#ffd6e0", 'opacity="0.8"'),
    sparkle(184, 240, 8, "#fff6dc", 0.95),
    sparkle(486, 222, 7, "#ffe9a8", 0.9),
    sparkle(600 - 22, 356, 6, "#fff", 0.85),
    sparkle(140, 588, 6, "#ffe9a8", 0.85),
    sparkle(360, 538, 6, "#fff6dc", 0.85),
  );
  // foreground roof edge decorations: potted flower & a small songbook
  s.add(
    `<g transform="translate(548 700)"><path d="M-16 0 L16 0 L12 22 L-12 22 Z" fill="#5a3e82"/><path d="M-14 0 L14 0" stroke="#9a7ac8" stroke-width="4"/><path d="M0 0 C-4 -18 4 -28 8 -34 M0 -4 C-8 -16 -18 -20 -22 -24 M0 -10 C2 -20 -4 -28 -6 -36" fill="none" stroke="#4aa87a" stroke-width="4.4" stroke-linecap="round"/><circle cx="8" cy="-36" r="6" fill="#ffd166"/><circle cx="-22" cy="-26" r="5" fill="#ff9fb8"/><circle cx="-6" cy="-38" r="4.6" fill="#c8a0ff"/></g>`,
    `<g transform="translate(36 742) rotate(-10)"><rect x="-18" y="-12" width="36" height="24" rx="3" fill="#f2e4c8"/><path d="M0 -12 L0 12" stroke="#b89a70" stroke-width="2.4"/><path d="M-14 -5 L-4 -5 M-14 1 L-5 1 M4 -5 L14 -5 M5 1 L14 1" stroke="#b89a70" stroke-width="1.8" opacity="0.7"/><circle cx="10" cy="7" r="3.4" fill="#e8565a"/></g>`,
    `<g transform="translate(30 742) rotate(8)"><rect x="-16" y="-11" width="32" height="22" rx="3" fill="#8fe0e0"/><path d="M-12 -4 L-2 -4 M-12 2 L-3 2" stroke="#3a8a96" stroke-width="1.8" opacity="0.7"/></g>`,
  );
  s.add(
    scatter(5555, 18, [60, 200, 540, 560], ["#ffe08a", "#8fe8e0", "#ffd6f0"], 2, 4.2, 0.4, 0.85),
  );
  s.vignette(0.42, "#05041e");
}

/* ================================================================== */
/* 56 — The Sunflower Clock                                            */
/* ================================================================== */

function sunflowerSymbol(id: string, front: string, back: string, center = "#5a3418"): string {
  let g = `<g id="${id}">`;
  for (let i = 0; i < 12; i++) {
    g += `<ellipse cx="0" cy="-29.6" rx="7.6" ry="16.8" fill="${back}" transform="rotate(${i * 30})"/>`;
  }
  for (let i = 0; i < 12; i++) {
    g += `<ellipse cx="0" cy="-27.2" rx="6.6" ry="14.4" fill="${front}" transform="rotate(${i * 30 + 15})"/>`;
  }
  g += `<circle r="18" fill="${center}"/><circle r="14" fill="#7a4a22"/><circle r="14.8" fill="none" stroke="#c98a3a" stroke-width="2.8" opacity="0.6"/>`;
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4;
    const rad = 10.8 * Math.sqrt(i / 7);
    g += `<circle cx="${f(Math.cos(a) * rad)}" cy="${f(Math.sin(a) * rad)}" r="2" fill="#e8b25a" opacity="0.72"/>`;
  }
  g += `<ellipse cx="-6.4" cy="-8" rx="4.8" ry="2.8" fill="#fff3c0" opacity="0.22"/></g>`;
  return g;
}

export function card56(s: Scene): void {
  const sky = s.lin([
    [0, "#3f9fe0"],
    [0.28, "#74c4ee"],
    [0.55, "#a8e0f6"],
    [0.76, "#d8f2f6"],
    [0.9, "#fff0c4"],
    [1, "#ffe2a0"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // reusable sunflower symbols (keeps the SVG compact)
  s.defs.push(
    sunflowerSymbol("sfGold", "#ffd84a", "#f2a51a"),
    sunflowerSymbol("sfLite", "#ffe066", "#f4aa1e"),
    sunflowerSymbol("sfWarm", "#ffd23f", "#ea9a1a"),
  );
  const sf = (x: number, y: number, r: number, rot: number, key = "sfGold"): string =>
    `<use href="#${key}" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(r / 40)})"/>`;
  // blazing sun upper-left
  s.add(
    s.halo(94, 118, 240, "#fff4cc", 0.78, 0.32),
    `<circle cx="94" cy="118" r="46" fill="${s.radAt([[0, "#fffbe8"], [0.6, "#ffe9a0"], [1, "#ffd166"]], 94, 118, 50)}" filter="${s.glow(9, 2)}"/>`,
  );
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.1;
    s.add(`<path d="M${f(94 + Math.cos(a) * 58)} ${f(118 + Math.sin(a) * 58)} L${f(94 + Math.cos(a - 0.05) * 250)} ${f(118 + Math.sin(a - 0.05) * 250)} L${f(94 + Math.cos(a + 0.05) * 250)} ${f(118 + Math.sin(a + 0.05) * 250)} Z" fill="#fff6d8" opacity="0.16"/>`);
  }
  // puffy summer clouds
  s.add(
    cloud(278, 102, 180, "#fffaf0", 0.92),
    cloud(524, 150, 190, "#fff8ec", 0.9),
    cloud(58, 264, 150, "#fff6e8", 0.8),
    cloud(576, 320, 140, "#fff6e8", 0.78),
    cloudBank(520, 16, 260, "#fff3dc", 0.4, 580, 0.4),
  );
  s.add(gull(214, 172, 0.5, "#7a6a6a", 0.5, 3), gull(248, 158, 0.38, "#7a6a6a", 0.45, 3));

  // distant hills, farmhouse & trees
  s.add(
    ridge([[0, 502], [110, 468], [220, 490], [340, 456], [460, 486], [560, 466], [600, 480]], "#8fd08e", 820, { opacity: 0.9 }),
    ridge([[0, 542], [120, 516], [260, 536], [400, 510], [520, 534], [600, 522]], "#63b274", 820, { opacity: 0.95 }),
    // farmhouse
    `<g transform="translate(70 524)"><rect x="-26" y="-26" width="52" height="30" fill="#f6e2b8"/><path d="M-34 -26 L0 -54 L34 -26 Z" fill="#d95a4a"/><rect x="-2" y="-16" width="14" height="20" fill="#8a4a34"/><rect x="-18" y="-16" width="10" height="10" fill="#ffe08a"/><rect x="20" y="-50" width="9" height="20" fill="#8a4a34"/><path d="M24 -52 C20 -66 34 -70 36 -58 C30 -62 28 -58 28 -52 Z" fill="#e8e4dc" opacity="0.7"/></g>`,
    roundTree(128, 534, 34, 28, "#6a4a34", "#3f8a5c", "#7fc884"),
    roundTree(26, 538, 30, 26, "#6a4a34", "#357e56", "#74bc7c"),
    roundTree(548, 526, 34, 28, "#6a4a34", "#3f8a5c", "#7fc884"),
    // white fence across the meadow
    `<g stroke="#f6ecd4" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.92">` +
      Array.from({ length: 12 }, (_, i) => {
        const x = 18 + i * 52;
        const y = 556 + Math.sin(i * 0.5) * 4;
        return `<path d="M${x} ${y} L${x} ${y + 26}"/>`;
      }).join("") +
      `<path d="M12 564 C140 560 420 564 592 560" stroke-width="4.4"/><path d="M12 576 C140 572 420 576 592 572" stroke-width="4"/>` +
      `</g>`,
  );

  // sunflower field ground
  s.add(
    ridge([[0, 592], [120, 574], [260, 592], [400, 570], [530, 590], [600, 582]], s.linAt([[0, "#7cc45a"], [0.45, "#56a44e"], [0.8, "#387e44"], [1, "#2a663c"]], 0, 570, 300, 800), 820),
    `<path d="M0 800 L0 724 C120 704 260 722 390 708 C480 698 550 712 600 704 L600 800 Z" fill="${s.linAt([[0, "#3a8448"], [1, "#1f5a36"]], 0, 700, 0, 800)}"/>`,
  );
  // background small sunflowers in the field
  const smallR = rng(5601);
  for (let i = 0; i < 12; i++) {
    const x = 28 + smallR() * 544;
    const y = 606 + smallR() * 86;
    const r = 13 + smallR() * 8;
    if (x > 420 && x < 512 && y > 640) continue;
    s.add(
      `<path d="M${f(x)} ${f(y)} Q${f(x + 5)} ${f(y + 34)} ${f(x - 3)} ${f(y + 62)}" fill="none" stroke="#2f7a44" stroke-width="4.4" stroke-linecap="round"/>`,
      leaf(x + 2, y + 34, 24, -160, "#3f8a4c", "#8fd088"), leaf(x + 1, y + 40, 24, -24, "#357e46", "#7fc480"),
      sf(x, y, r, smallR() * 60, i % 2 ? "sfLite" : "sfGold"),
    );
  }
  // mid-field grass & leaves
  s.add(
    grassTuft(420, 620, 26, "#2f7a44"), grassTuft(170, 628, 24, "#2f7a44"), grassTuft(568, 636, 28, "#2a7040"),
  );

  // HOUR-MARKER SUNFLOWERS (12 giant sunflowers in a clock ring)
  const cxClock = 310, cyClock = 372, ringR = 212;
  const markerPos: Pt[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    markerPos.push([cxClock + Math.sin(a) * ringR, cyClock - Math.cos(a) * ringR]);
  }
  // stems & leaves for the 12 sunflowers (drawn behind the clock dial)
  let stems = "";
  markerPos.forEach(([x, y], i) => {
    const rootX = cxClock + (x - cxClock) * 1.04;
    const rootY = 748 + (i % 2) * 14;
    const bend = Math.sin(i * 1.7) * 26;
    const d = `M${f(x)} ${f(y + 26)} C${f(x + bend)} ${f(y + 150)} ${f(rootX - bend)} ${f(rootY - 110)} ${f(rootX)} ${f(rootY)}`;
    stems +=
      `<path d="${d}" fill="none" stroke="#2f7a44" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#5eb258" stroke-width="4.4" stroke-linecap="round" opacity="0.8"/>`;
    // two leaves per stem
    const ly1 = y + 60 + (i % 3) * 30;
    const lx1 = x + bend * 0.4;
    const ly2 = y + 150 + (i % 2) * 30;
    const lx2 = rootX - bend * 0.5;
    if (ly1 < 740) stems += leaf(lx1, Math.min(736, ly1), 44, i % 2 ? -155 : -20, "#3f8a4c", "#9fe08a");
    if (ly2 < 742) stems += leaf(lx2, Math.min(738, ly2), 42, i % 2 ? -32 : -148, "#357e46", "#8ad684");
  });
  s.add(stems);
  // the 12 sunflower heads
  const headR = [41, 37, 38, 38, 37, 39, 44, 39, 37, 38, 38, 37];
  markerPos.forEach(([x, y], i) => {
    s.add(sf(x, y, headR[i], i * 17, i === 0 || i === 6 ? "sfLite" : i % 3 === 0 ? "sfWarm" : "sfGold"));
  });

  // CENTRAL CLOCK DIAL (honey-gold sunflower face)
  s.add(
    s.halo(cxClock, cyClock, 210, "#ffe08a", 0.42, 0.42),
    `<circle cx="${cxClock}" cy="${cyClock}" r="154" fill="${s.linAt([[0, "#ffe9a8"], [0.55, "#ffc85a"], [1, "#d9922e"]], 230, 280, 400, 480)}"/>`,
    `<circle cx="${cxClock}" cy="${cyClock}" r="154" fill="none" stroke="#b8742a" stroke-width="8"/>`,
    `<circle cx="${cxClock}" cy="${cyClock}" r="148" fill="${s.radAt([[0, "#fff8dc"], [0.45, "#ffedb8"], [0.82, "#ffd67a"], [1, "#f2b04a"]], cxClock - 26, cyClock - 30, 190)}" stroke="#c98a32" stroke-width="4"/>`,
    `<circle cx="${cxClock}" cy="${cyClock}" r="128" fill="none" stroke="#d9a04a" stroke-width="3" opacity="0.65"/>`,
    `<circle cx="${cxClock}" cy="${cyClock}" r="104" fill="none" stroke="#e8b866" stroke-width="2.4" opacity="0.55" stroke-dasharray="3 9"/>`,
  );
  // minute dots & hour ticks
  let ticks = "";
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const major = i % 5 === 0;
    const r1 = major ? 116 : 130;
    const r2 = 141;
    ticks += `<line x1="${f(cxClock + Math.sin(a) * r1)}" y1="${f(cyClock - Math.cos(a) * r1)}" x2="${f(cxClock + Math.sin(a) * r2)}" y2="${f(cyClock - Math.cos(a) * r2)}" stroke="#6e4218" stroke-width="${major ? 7 : 2.6}" stroke-linecap="round" opacity="${major ? 0.92 : 0.55}"/>`;
  }
  s.add(ticks);
  // tiny decorative seed dots around inner ring
  let seeds = "";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
    seeds += `<circle cx="${f(cxClock + Math.sin(a) * 108)}" cy="${f(cyClock - Math.cos(a) * 108)}" r="4.6" fill="#b8742a" opacity="0.72"/>`;
  }
  s.add(seeds);
  // clock hands (leaf-shaped green stems) at 10:10
  s.add(
    // hour hand (10 o'clock: -60 deg)
    `<g transform="translate(${cxClock} ${cyClock}) rotate(-60)">` +
      `<path d="M0 10 C-11 -12 -12 -46 0 -88 C12 -46 11 -12 0 10 Z" fill="#3a7a48" stroke="#255a38" stroke-width="3"/>` +
      `<path d="M0 0 L0 -78" stroke="#8fd088" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>` +
      `</g>` +
    // minute hand (2 o'clock: 60 deg)
    `<g transform="translate(${cxClock} ${cyClock}) rotate(60)">` +
      `<path d="M0 14 C-9 -14 -9 -70 0 -124 C9 -70 9 -14 0 14 Z" fill="#2f6e42" stroke="#1e5234" stroke-width="3"/>` +
      `<path d="M0 2 L0 -112" stroke="#8fd088" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M-10 -116 C-4 -132 4 -132 10 -116 C4 -122 -4 -122 -10 -116 Z" fill="#3a7a48"/>` +
      `</g>` +
    // center brass gear boss
    s.halo(cxClock, cyClock, 40, "#fff3c8", 0.55, 0.4),
    gear(cxClock, cyClock, 21, 10, "#e8b24a", "#7a4a1c", 12),
    `<circle cx="${cxClock}" cy="${cyClock}" r="8" fill="#fff0b8"/><circle cx="${cxClock}" cy="${cyClock}" r="3.4" fill="#8a5622"/>`,
    // glass reflection arc
    `<path d="M220 302 C238 262 274 236 316 228" fill="none" stroke="#fffbe8" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`,
    `<circle cx="398" cy="470" r="9" fill="#fff" opacity="0.25"/>`,
  );

  // RABBIT checking a pocket watch (lower right foreground)
  s.add(
    ellipse(452, 760, 56, 11, "#1f4a30", 'opacity="0.5"'),
    `<g transform="translate(456 756)">` +
      // fluffy tail
      `<circle cx="38" cy="-34" r="18" fill="#fffaf0"/><circle cx="46" cy="-42" r="11" fill="#fffdf8"/><circle cx="44" cy="-24" r="10" fill="#f2ead8"/>` +
      // feet
      `<ellipse cx="-24" cy="-4" rx="24" ry="9" fill="#f6efe0"/><ellipse cx="18" cy="-4" rx="24" ry="9" fill="#f0e8d8"/>` +
      `<path d="M-40 -4 L-34 -4 M-30 -7 L-24 -7 M-42 0 L-32 0 M4 -7 L10 -7 M16 -7 L22 -7 M6 0 L18 0" stroke="#c9b8a0" stroke-width="2.4" stroke-linecap="round"/>` +
      // body
      `<ellipse cx="6" cy="-54" rx="36" ry="50" fill="${s.linAt([[0, "#fffdf6"], [0.55, "#f2e8d2"], [1, "#d2c2a8"]], -28, -100, 40, -6)}"/>` +
      `<ellipse cx="-8" cy="-46" rx="22" ry="34" fill="#fffef8"/>` +
      // little teal vest
      `<path d="M-18 -88 C-2 -94 20 -90 32 -78 C38 -62 34 -42 26 -32 C14 -42 2 -54 -14 -60 C-26 -68 -26 -80 -18 -88 Z" fill="#3f8a9a"/>` +
      `<path d="M-14 -86 C0 -90 18 -86 30 -76" fill="none" stroke="#8fdce0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      `<circle cx="-4" cy="-62" r="4" fill="#ffd166"/><circle cx="10" cy="-72" r="4" fill="#ffd166"/>` +
      // head looking down-left at watch
      `<circle cx="-10" cy="-110" r="25" fill="#fffaf0"/>` +
      // ears (one upright, one flopped)
      `<path d="M-26 -124 C-38 -150 -42 -182 -30 -194 C-16 -184 -8 -154 -8 -130 Z" fill="#f6efe0"/><path d="M-24 -130 C-33 -152 -35 -174 -28 -184 C-19 -174 -14 -152 -13 -132 Z" fill="#f6b8c0"/>` +
      `<path d="M2 -130 C10 -156 26 -182 38 -184 C44 -172 34 -144 16 -120 Z" fill="#f0e8d8"/><path d="M6 -130 C13 -150 26 -170 34 -174 C36 -162 28 -144 15 -126 Z" fill="#f6b8c0"/>` +
      // muzzle, nose, eye, cheek, whiskers
      `<ellipse cx="-28" cy="-102" rx="14" ry="11" fill="#fffef8"/>` +
      `<ellipse cx="-38" cy="-105" rx="5" ry="3.8" fill="#f28a9a"/>` +
      `<circle cx="-22" cy="-116" r="4.4" fill="#2e1a1c"/><circle cx="-21" cy="-117.4" r="1.4" fill="#fff"/>` +
      `<path d="M-34 -98 Q-30 -94 -24 -96 Q-28 -100 -34 -98 Z" fill="#8a5a52"/>` +
      `<path d="M-40 -102 L-56 -106 M-40 -99 L-55 -96 M-26 -98 L-22 -84" stroke="#fffef8" stroke-width="2" stroke-linecap="round" opacity="0.85"/>` +
      `<circle cx="-28" cy="-113" r="6" fill="#ff9fb0" opacity="0.5"/>` +
      // arms holding pocket watch
      `<path d="M-14 -84 C-30 -78 -42 -72 -46 -66" fill="none" stroke="#f2e8d2" stroke-width="14" stroke-linecap="round"/>` +
      `<path d="M-8 -70 C-20 -64 -28 -62 -34 -64" fill="none" stroke="#f6efe0" stroke-width="12" stroke-linecap="round"/>` +
      // pocket watch
      `<g transform="translate(-46 -64) rotate(-8)">` +
      `<circle cx="0" cy="0" r="20" fill="#c98a2a"/><circle cx="0" cy="0" r="17" fill="#f2c45a"/><circle cx="0" cy="0" r="14" fill="#fff8e0" stroke="#8a5622" stroke-width="2"/>` +
      // watch ticks & hands at 10:10
      [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => {
        const rad = (a * Math.PI) / 180;
        return `<line x1="${f(Math.sin(rad) * 10)}" y1="${f(-Math.cos(rad) * 10)}" x2="${f(Math.sin(rad) * 12)}" y2="${f(-Math.cos(rad) * 12)}" stroke="#6e4218" stroke-width="1.8"/>`;
      }).join("") +
      `<line x1="0" y1="0" x2="${f(Math.sin((-60 * Math.PI) / 180) * 7)}" y2="${f(-Math.cos((-60 * Math.PI) / 180) * 7)}" stroke="#3a2a22" stroke-width="2.6" stroke-linecap="round"/>` +
      `<line x1="0" y1="0" x2="${f(Math.sin((60 * Math.PI) / 180) * 10.5)}" y2="${f(-Math.cos((60 * Math.PI) / 180) * 10.5)}" stroke="#3a2a22" stroke-width="2" stroke-linecap="round"/>` +
      `<circle r="2.6" fill="#c98a2a"/>` +
      `<circle cx="0" cy="-22" r="4.4" fill="none" stroke="#c98a2a" stroke-width="3"/>` +
      `</g>` +
      // watch chain to vest
      `<path d="M-44 -44 C-34 -34 -22 -40 -8 -52" fill="none" stroke="#ffd166" stroke-width="3.4" stroke-dasharray="1 5" stroke-linecap="round"/>` +
      `<circle cx="-8" cy="-52" r="4" fill="#ffd166"/>` +
      `</g>`,
  );

  // foreground sunflowers & foliage frame (corners)
  s.add(
    // bottom-left big sunflower
    `<path d="M58 800 C64 772 72 752 78 736" fill="none" stroke="#2f7a44" stroke-width="12" stroke-linecap="round"/>`,
    leaf(64, 780, 52, -34, "#3f8a4c", "#9fe08a"), leaf(70, 764, 44, -152, "#357e46", "#8ad684"),
    sf(80, 716, 44, 14, "sfLite"),
    // bottom-left small cluster
    `<path d="M148 800 C150 778 150 760 148 742" fill="none" stroke="#2f7a44" stroke-width="9" stroke-linecap="round"/>`,
    leaf(149, 778, 38, -150, "#3f8a4c", "#9fe08a"), leaf(149, 768, 36, -28, "#357e46", "#8ad684"),
    sf(146, 720, 27, -10, "sfGold"),
    // bottom-right corner sunflowers
    `<path d="M574 800 C570 766 568 742 570 720" fill="none" stroke="#2f7a44" stroke-width="11" stroke-linecap="round"/>`,
    leaf(570, 780, 44, -150, "#3f8a4c", "#9fe08a"), leaf(570, 758, 40, -28, "#357e46", "#8ad684"),
    sf(570, 698, 36, 8, "sfGold"),
    sf(596, 760, 22, -14, "sfLite"),
    // grass & daisies
    grassTuft(28, 796, 36, "#1f5a36"), grassTuft(218, 796, 30, "#1f5a36"), grassTuft(346, 794, 30, "#1f5a36"), grassTuft(524, 794, 32, "#1f5a36"),
    wildflower(258, 790, 38, 11, "#fff6dc", "#ffd166", "#23643c", 8, 3, 4),
    wildflower(386, 788, 34, 10, "#ffd166", "#e8933a", "#23643c", 7, -3, -6),
    // butterflies & bees
    `<g transform="translate(196, 246) rotate(-14)"><path d="M0 0 C-15 -20 -25 -8 -3 5 Z" fill="#ffe9a8"/><path d="M0 0 C15 -20 25 -8 3 5 Z" fill="#ffb347"/><path d="M0 2 C-10 14 -21 8 -3 4 Z" fill="#fff6dc"/><path d="M0 2 C10 14 21 8 3 4 Z" fill="#f2a03a"/></g>`,
    `<g transform="translate(506, 556) rotate(16)"><path d="M0 0 C-12 -17 -21 -6 -3 4 Z" fill="#fff3cf"/><path d="M0 0 C12 -17 21 -6 3 4 Z" fill="#ffd166"/><path d="M0 2 C-8 12 -17 7 -3 3 Z" fill="#fffaf0"/><path d="M0 2 C8 12 17 7 3 3 Z" fill="#f2b84a"/></g>`,
    // little bees
    `<g transform="translate(486, 286)"><ellipse cx="0" cy="0" rx="8" ry="6" fill="#ffd23f"/><path d="M-3 -5 L-3 5 M3 -5 L3 5" stroke="#3a2a22" stroke-width="2"/><ellipse cx="-4" cy="-7" rx="6" ry="4" fill="#fff" opacity="0.75" transform="rotate(-28 -4 -7)"/><circle cx="7" cy="-1" r="2" fill="#3a2a22"/></g>`,
    `<g transform="translate(128, 600)"><ellipse cx="0" cy="0" rx="7" ry="5" fill="#ffd23f"/><path d="M-2 -4 L-2 4 M3 -4 L3 4" stroke="#3a2a22" stroke-width="1.8"/><ellipse cx="2" cy="-6" rx="5" ry="3.4" fill="#fff" opacity="0.75" transform="rotate(24 2 -6)"/><circle cx="-6" cy="-1" r="1.8" fill="#3a2a22"/></g>`,
  );
  s.add(
    dust(5656, 34, [60, 280], [540, 720], 150, ["#fff6dc", "#ffe08a", "#ffd166"], { rMax: 2.6, sparkle: 0.45, oMin: 0.25, oMax: 0.85 }),
    sparkle(210, 236, 8, "#fffbe6", 0.95),
    sparkle(498, 230, 7, "#fff6dc", 0.9),
    sparkle(400, 588, 6, "#fff", 0.85),
    sparkle(176, 428, 6, "#ffe9a8", 0.8),
  );
  s.vignette(0.22, "#2a3a42");
}

export const scenesG: Array<(s: Scene) => void> = [
  card43,
  card44,
  card45,
  card46,
  card47,
  card48,
  card49,
  card50,
  card51,
  card52,
  card53,
  card54,
  card55,
  card56,
];

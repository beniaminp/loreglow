/**
 * Cosmic Voyages (part B): cards 103–120.
 * Original storybook space scenes drawn with the local illustration kit.
 * Each function composes a 600x800 portrait SVG using deterministic vector
 * primitives only — no text, no external assets, no raster images.
 */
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
  dust,
  leaf,
  grassTuft,
  flowerHead,
  note,
  clef,
  scatter,
  strokePath,
  lightShaft,
  clockDial,
  type Pt,
} from "./kit.ts";

/* ------------------------------------------------------------------ */
/* Local helpers                                                       */
/* ------------------------------------------------------------------ */

function poly(pts: Pt[], fill: string, extra = ""): string {
  return `<polygon points="${pts.map((p) => `${f(p[0])},${f(p[1])}`).join(" ")}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

function glassBubble(x: number, y: number, r: number, tint = "#bfe6ff", op = 0.2): string {
  return (
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${tint}" opacity="${op}"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#eaf6ff" stroke-width="${f(Math.max(2, r * 0.065))}" opacity="0.85"/>` +
    `<path d="M${f(x - r * 0.66)} ${f(y - r * 0.3)} A${f(r * 0.78)} ${f(r * 0.78)} 0 0 1 ${f(x - r * 0.1)} ${f(y - r * 0.74)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(2.2, r * 0.1))}" stroke-linecap="round" opacity="0.82"/>` +
    `<circle cx="${f(x + r * 0.48)}" cy="${f(y + r * 0.4)}" r="${f(Math.max(1.4, r * 0.075))}" fill="#ffffff" opacity="0.7"/>`
  );
}

function starBubble(s: Scene, x: number, y: number, r: number, glow = "#ffe6a8", star = "#fff3c4"): string {
  return (
    s.halo(x, y, r * 2.2, glow, 0.45, 0.4) +
    glassBubble(x, y, r) +
    star5(x, y, r * 0.46, star, 1, -90) +
    dot(x - r * 0.36, y - r * 0.36, r * 0.09, "#ffffff", 0.9)
  );
}

/** Banded planet with a tilted ring passing behind and in front. */
function ringedPlanet(
  s: Scene,
  x: number,
  y: number,
  r: number,
  cHi: string,
  cMid: string,
  cLo: string,
  ring: string,
  rot = -16,
  ringW = 0.2,
  ring2 = "#fff6e0",
): string {
  const body = s.radAt(
    [
      [0, cHi],
      [0.58, cMid],
      [1, cLo],
    ],
    x - r * 0.36,
    y - r * 0.4,
    r * 1.55,
  );
  const rx = r * 1.85;
  const ry = r * 0.48;
  const sw = r * ringW;
  const clip = s.clipRaw(`<rect x="-900" y="0.01" width="1800" height="900"/>`);
  const ringEl =
    `<ellipse rx="${f(rx)}" ry="${f(ry)}" fill="none" stroke="${ring}" stroke-width="${f(sw)}"/>` +
    `<ellipse rx="${f(rx * 0.76)}" ry="${f(ry * 0.76)}" fill="none" stroke="${ring2}" stroke-width="${f(sw * 0.24)}" opacity="0.82"/>`;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})">` +
    `<g opacity="0.62">${ringEl}</g>` +
    `<circle r="${f(r)}" fill="${body}"/>` +
    `<path d="M${f(-r * 0.92)} ${f(-r * 0.28)} Q0 ${f(r * 0.02)} ${f(r * 0.92)} ${f(-r * 0.28)}" fill="none" stroke="${cHi}" stroke-width="${f(r * 0.12)}" opacity="0.45"/>` +
    `<path d="M${f(-r * 0.88)} ${f(r * 0.28)} Q0 ${f(r * 0.62)} ${f(r * 0.88)} ${f(r * 0.28)}" fill="none" stroke="${cLo}" stroke-width="${f(r * 0.16)}" opacity="0.38"/>` +
    `<path d="M${f(-r * 0.64)} ${f(-r * 0.4)} C${f(-r * 0.36)} ${f(-r * 0.78)} ${f(r * 0.08)} ${f(-r * 0.82)} ${f(r * 0.34)} ${f(-r * 0.66)}" fill="none" stroke="#ffffff" stroke-width="${f(r * 0.1)}" stroke-linecap="round" opacity="0.36"/>` +
    `<g clip-path="${clip}" opacity="0.95">${ringEl}</g>` +
    `</g>`
  );
}

/** Layered flame tongues centered at x, base at y. */
function flame(
  x: number,
  y: number,
  w: number,
  h: number,
  outer = "#ff8a3c",
  mid = "#ffd166",
  core = "#fff3c4",
): string {
  const tongue = (k: number, dx: number, extraH = 1) => {
    const ww = (w * k) / 2;
    const hh = h * k * extraH;
    const bx = x + dx;
    return `M${f(bx - ww)} ${f(y)} C${f(bx - ww * 1.1)} ${f(y - hh * 0.3)} ${f(bx - ww * 0.36)} ${f(y - hh * 0.46)} ${f(bx - ww * 0.2)} ${f(y - hh * 0.72)} C${f(bx - ww * 0.04)} ${f(y - hh * 0.52)} ${f(bx + ww * 0.1)} ${f(y - hh * 0.5)} ${f(bx + ww * 0.16)} ${f(y - hh)} C${f(bx + ww * 0.34)} ${f(y - hh * 0.58)} ${f(bx + ww * 0.76)} ${f(y - hh * 0.42)} ${f(bx + ww)} ${f(y)} Z`;
  };
  return (
    `<path d="${tongue(1, 0)}" fill="${outer}"/>` +
    `<path d="${tongue(0.7, -w * 0.07)}" fill="${mid}"/>` +
    `<path d="${tongue(0.42, w * 0.06)}" fill="${core}"/>`
  );
}

interface KidOpts {
  shirt: string;
  pants: string;
  hair: string;
  skin?: string;
  pose?: number;
  rot?: number;
  hat?: string;
  boots?: string;
  hairLong?: boolean;
}

/** Small storybook child; origin at the feet, ~64 units tall at scale 1. */
function kid(x: number, y: number, sc: number, o: KidOpts): string {
  const { shirt, pants, hair, skin = "#ffd7b5", pose = 0, rot = 0, hat, boots = "#33283f", hairLong } = o;
  let arms = "";
  const arm = (d: string, hx: number, hy: number) =>
    `<path d="${d}" fill="none" stroke="${shirt}" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="4.2" fill="${skin}"/>`;
  if (pose === 1) {
    arms =
      arm("M-8 -38 C-18 -46 -24 -56 -25 -66", -25, -67) + arm("M8 -38 C18 -46 24 -56 25 -66", 25, -67);
  } else if (pose === 2) {
    arms =
      arm("M-8 -38 C-16 -44 -20 -52 -22 -60", -22, -61) + arm("M8 -38 C18 -34 24 -28 27 -22", 27, -21);
  } else if (pose === 3) {
    arms =
      arm("M-7 -38 C-4 -48 4 -56 12 -62", 13, -63) + arm("M9 -36 C16 -42 22 -48 27 -52", 27, -52);
  } else if (pose === 4) {
    arms =
      arm("M-8 -38 C-18 -40 -26 -42 -34 -43", -35, -43) + arm("M8 -38 C18 -40 26 -42 34 -43", 35, -43);
  } else if (pose === 5) {
    arms =
      arm("M-8 -38 C-14 -32 -17 -26 -18 -20", -18, -19) + arm("M8 -38 C16 -48 20 -60 21 -70", 22, -71);
  } else {
    arms =
      arm("M-8 -36 C-15 -32 -18 -26 -18 -20", -18, -19) + arm("M8 -36 C15 -32 18 -26 18 -20", 18, -19);
  }
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(sc)})">` +
    `<path d="M-7 -19 L-8 -4 M7 -19 L8 -4" stroke="${pants}" stroke-width="8" stroke-linecap="round"/>` +
    `<ellipse cx="-9" cy="-1.5" rx="7.4" ry="3.8" fill="${boots}"/><ellipse cx="9" cy="-1.5" rx="7.4" ry="3.8" fill="${boots}"/>` +
    arms +
    `<path d="M-11.5 -40 C-12.5 -28 -9 -18 0 -16 C9 -18 12.5 -28 11.5 -40 Z" fill="${shirt}"/>` +
    `<path d="M-9.5 -21 L9.5 -21" stroke="#000" stroke-width="1.6" opacity="0.14"/>` +
    (hairLong
      ? `<path d="M-12 -50 C-16 -40 -14 -30 -10 -28 L-8 -40 Z M12 -50 C16 -40 14 -30 10 -28 L8 -40 Z" fill="${hair}"/>`
      : "") +
    `<circle cx="0" cy="-48" r="11" fill="${skin}"/>` +
    `<path d="M-11.5 -50 C-11 -60 11 -60 11.5 -50 C7 -54 -3 -56 -11.5 -50 Z" fill="${hair}"/>` +
    `<circle cx="7.5" cy="-55" r="4.6" fill="${hair}"/>` +
    (hat
      ? `<path d="M-12 -55 C-10 -68 10 -68 12 -55 Z" fill="${hat}"/><rect x="-15" y="-56" width="30" height="4.6" rx="2.3" fill="${hat}"/>` +
        `<circle cx="0" cy="-68" r="3.4" fill="#fff3c4"/>`
      : "") +
    `<circle cx="-4" cy="-48" r="1.6" fill="#2a2238"/><circle cx="4" cy="-48" r="1.6" fill="#2a2238"/>` +
    `<circle cx="-3.4" cy="-48.6" r="0.5" fill="#fff"/><circle cx="4.6" cy="-48.6" r="0.5" fill="#fff"/>` +
    `<path d="M-2.8 -43 Q0 -40.4 2.8 -43" fill="none" stroke="#b5554a" stroke-width="1.5" stroke-linecap="round"/>` +
    `<circle cx="-7.2" cy="-44" r="2" fill="#ff9a9a" opacity="0.55"/><circle cx="7.2" cy="-44" r="2" fill="#ff9a9a" opacity="0.55"/>` +
    `</g>`
  );
}

/** Glowing glass milk bottle; base center at (x, y). */
function milkBottle(x: number, y: number, sc: number, glow = "#fff0b8"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    `<path d="M-8 -32 L-8 -24 C-12 -22 -12.5 -18 -12.5 -14 L-12.5 0 C-12.5 3 -10 5 -7 5 L7 5 C10 5 12.5 3 12.5 0 L12.5 -14 C12.5 -18 12 -22 8 -24 L8 -32 Z" fill="#d8f6ff" opacity="0.45" stroke="#f0fbff" stroke-width="2"/>` +
    `<path d="M-10.5 -12 C-10.5 -16 -8 -18 0 -18 C8 -18 10.5 -16 10.5 -12 L10.5 -1 C10.5 2 8 3.4 0 3.4 C-8 3.4 -10.5 2 -10.5 -1 Z" fill="${glow}"/>` +
    `<ellipse cx="0" cy="-12" rx="10" ry="3.6" fill="#fffbe8" opacity="0.9"/>` +
    `<rect x="-9" y="-39" width="18" height="8" rx="3" fill="#7fd6e8"/>` +
    `<path d="M-7 -8 L-7 0" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>` +
    `</g>`
  );
}

/* ================================================================== */
/* 103 — The Astronaut's Cat                                           */
/* ================================================================== */

export function card103(s: Scene): void {
  const bg = s.lin([
    [0, "#070a2e"],
    [0.34, "#1a1560"],
    [0.68, "#381c76"],
    [1, "#121a54"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(28, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="110" cy="170" rx="200" ry="120" fill="#7c3aed" opacity="0.36" filter="${neb}" transform="rotate(-18 110 170)"/>`,
    `<ellipse cx="480" cy="230" rx="190" ry="130" fill="#2b7bd6" opacity="0.34" filter="${neb}"/>`,
    `<ellipse cx="280" cy="600" rx="230" ry="120" fill="#c23a9a" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="80" cy="650" rx="150" ry="110" fill="#2a9db8" opacity="0.26" filter="${neb}"/>`,
  );
  s.add(starfield(1031, 80, [0, 0, 600, 640], ["#ffffff", "#cfe0ff", "#ffe6b8", "#d8c8ff"], { rMax: 1.9, sparkle: 0.2, sparkleR: 6, oMax: 0.95 }));

  // distant blue planet limb, lower right
  s.add(s.halo(512, 690, 250, "#6fb8ff", 0.36, 0.45));
  s.add(`<circle cx="520" cy="738" r="185" fill="${s.radAt([[0, "#a8ecff"], [0.45, "#3f8fe0"], [0.8, "#2a4fb0"], [1, "#16226a"]], 510, 650, 230)}"/>`);
  s.add(
    `<path d="M372 688 C430 646 510 646 574 672 C622 692 640 724 604 762" fill="none" stroke="#d8f4ff" stroke-width="16" stroke-linecap="round" opacity="0.34"/>`,
    `<path d="M414 768 C468 724 544 730 596 760" fill="none" stroke="#b8e8ff" stroke-width="10" stroke-linecap="round" opacity="0.3"/>`,
    `<path d="M462 630 C506 600 560 602 598 628" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.35"/>`,
    `<circle cx="520" cy="738" r="185" fill="none" stroke="#a8dcff" stroke-width="6" opacity="0.5"/>`,
  );

  // swooping orbit ribbon
  s.add(
    strokePath("M-20 772 C90 690 130 560 205 470 C280 380 400 250 606 92", "#a8d8ff", 4, 'stroke-dasharray="3 22" opacity="0.55"'),
    strokePath("M-20 786 C96 704 140 572 216 480 C292 390 412 262 610 106", "#ffd9a8", 2.4, 'stroke-dasharray="2 30" opacity="0.45"'),
  );

  // ASTRONAUT (right of centre, drifting down toward the cat)
  s.add(s.halo(372, 320, 185, "#9fb8ff", 0.32, 0.45));
  const suit = s.linAt([[0, "#ffffff"], [0.5, "#e6ebff"], [1, "#a9b6e8"]], 300, 160, 470, 520);
  const suitD = s.linAt([[0, "#cfd8ff"], [1, "#8e9cd8"]], 300, 160, 470, 520);
  const visor = s.radAt([[0, "#fff4d8"], [0.55, "#ffd9a8"], [1, "#c98a6a"]], 368, 200, 150);
  s.add(
    `<g transform="translate(378 318) rotate(12) scale(0.86)">` +
      // backpack
      `<rect x="-78" y="-126" width="62" height="108" rx="22" fill="#2a4fa8"/><rect x="-70" y="-116" width="20" height="86" rx="10" fill="#4f7ee0" opacity="0.8"/>` +
      `<path d="M-62 -136 L-62 -150 L-36 -150 L-36 -136" fill="none" stroke="#8fb8ff" stroke-width="7" stroke-linecap="round"/>` +
      // trailing legs
      `<path d="M-14 34 C-34 70 -48 104 -66 138" fill="none" stroke="${suit}" stroke-width="38" stroke-linecap="round"/>` +
      `<path d="M18 38 C10 82 0 118 -8 152" fill="none" stroke="${suitD}" stroke-width="38" stroke-linecap="round"/>` +
      `<path d="M-40 92 L-60 86 M-20 112 L-40 106 M0 118 L-18 112" stroke="#5fd4e8" stroke-width="7" stroke-linecap="round" opacity="0.85"/>` +
      `<ellipse cx="-68" cy="146" rx="28" ry="19" fill="#ff8763" transform="rotate(-36 -68 146)"/>` +
      `<ellipse cx="-10" cy="160" rx="28" ry="19" fill="#ff8763" transform="rotate(-14 -10 160)"/>` +
      `<path d="M-88 156 L-52 140" stroke="#ffd166" stroke-width="5" stroke-linecap="round" opacity="0.8"/>` +
      // far arm reaching up
      `<path d="M44 -40 C74 -66 92 -88 104 -112" fill="none" stroke="${suitD}" stroke-width="32" stroke-linecap="round"/>` +
      `<circle cx="108" cy="-118" r="19" fill="#ff8763"/>` +
      // torso
      `<rect x="-62" y="-64" width="124" height="134" rx="50" fill="${suit}"/>` +
      `<path d="M-46 -50 C-20 -60 22 -60 46 -50" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.8"/>` +
      `<rect x="-52" y="46" width="104" height="16" rx="8" fill="#ff8763"/>` +
      `<rect x="-34" y="-28" width="68" height="48" rx="14" fill="#232a62"/>` +
      `<circle cx="-17" cy="-10" r="7" fill="#5fd4e8"/><circle cx="3" cy="-10" r="7" fill="#ffd166"/><circle cx="22" cy="-10" r="7" fill="#ff8763"/>` +
      `<path d="M-20 8 L6 8 L14 14 L-20 14 Z" fill="#8fa8ff" opacity="0.8"/>` + star5(12, -4, 6, "#fff3c4") +
      // near arm reaching down-left toward the cat
      `<path d="M-50 -30 C-84 -10 -108 14 -126 40" fill="none" stroke="${suit}" stroke-width="34" stroke-linecap="round"/>` +
      `<path d="M-114 24 L-104 36" stroke="#5fd4e8" stroke-width="7" stroke-linecap="round"/>` +
      `<circle cx="-134" cy="48" r="20" fill="#ff8763"/>` +
      // helmet collar + bubble
      `<ellipse cx="2" cy="-58" rx="56" ry="18" fill="#ff8763"/><ellipse cx="2" cy="-60" rx="44" ry="12" fill="#ffd166"/>` +
      `<circle cx="2" cy="-126" r="64" fill="#bfe6ff" opacity="0.24"/>` +
      `<circle cx="2" cy="-126" r="64" fill="none" stroke="#eaf6ff" stroke-width="5" opacity="0.9"/>` +
      `<circle cx="2" cy="-126" r="53" fill="${visor}"/>` +
      // face
      `<path d="M-30 -146 C-24 -158 -6 -158 0 -146 C-8 -136 -24 -138 -30 -146 Z" fill="#6b4030"/>` +
      `<path d="M4 -146 C10 -158 28 -158 34 -146 C26 -136 10 -138 4 -146 Z" fill="#6b4030"/>` +
      `<circle cx="-19" cy="-126" r="5.4" fill="#2a2340"/><circle cx="23" cy="-126" r="5.4" fill="#2a2340"/>` +
      `<circle cx="-17.4" cy="-127.8" r="1.8" fill="#fff"/><circle cx="24.6" cy="-127.8" r="1.8" fill="#fff"/>` +
      `<path d="M-12 -108 Q2 -94 16 -108" fill="none" stroke="#8a4a3a" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="-34" cy="-110" r="8" fill="#ff9a9a" opacity="0.55"/><circle cx="38" cy="-110" r="8" fill="#ff9a9a" opacity="0.55"/>` +
      `<path d="M-42 -152 C-36 -170 -14 -178 8 -176" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.75"/>` +
      `<circle cx="50" cy="-104" r="5" fill="#ffffff" opacity="0.65"/>` +
      `</g>`,
  );

  // sparkle trail between astronaut and cat
  s.add(dust(1032, 24, [236, 392], [336, 300], 34, ["#fff3c4", "#bfe6ff", "#ffb8e6"], { rMax: 2.6, sparkle: 0.3, oMax: 0.9 }));

  // CAT IN BUBBLE HELMET (left, chasing star bubbles)
  s.add(s.halo(186, 452, 160, "#ffb46b", 0.3, 0.45));
  const fur = s.radAt([[0, "#ffd08a"], [0.55, "#ffab55"], [1, "#d97a34"]], 176, 440, 110);
  const catBubble = s.linAt([[0, "#dff4ff", 0.34], [0.55, "#a8d8ff", 0.12], [1, "#e8f8ff", 0.3]], 120, 350, 250, 480);
  s.add(
    `<g transform="translate(186 462) rotate(-12)">` +
      // tail
      `<path d="M-44 44 C-92 44 -104 8 -86 -16 C-76 -30 -58 -24 -62 -8 C-66 6 -58 18 -40 22" fill="none" stroke="#ffab55" stroke-width="22" stroke-linecap="round"/>` +
      `<path d="M-84 -4 C-80 -14 -70 -16 -66 -8" fill="none" stroke="#d97a34" stroke-width="8" stroke-linecap="round" opacity="0.8"/>` +
      // body + suit vest
      `<ellipse cx="0" cy="42" rx="46" ry="50" fill="${fur}"/>` +
      `<path d="M-34 2 C-20 14 20 14 34 2 L28 46 C14 56 -14 56 -28 46 Z" fill="#f5f8ff"/>` +
      `<path d="M-26 4 C-12 12 12 12 26 4" fill="none" stroke="#5fd4e8" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="0" cy="34" r="9" fill="#ffd166"/><circle cx="0" cy="34" r="4" fill="#ff8763"/>` +
      // feet
      `<ellipse cx="-22" cy="88" rx="18" ry="12" fill="#ffc070"/><ellipse cx="22" cy="88" rx="18" ry="12" fill="#ffc070"/>` +
      `<ellipse cx="-22" cy="90" rx="9" ry="5.5" fill="#ffe6c0"/><ellipse cx="22" cy="90" rx="9" ry="5.5" fill="#ffe6c0"/>` +
      // reaching paw up-right
      `<path d="M26 16 C46 4 60 -14 68 -32" fill="none" stroke="#ffab55" stroke-width="20" stroke-linecap="round"/>` +
      `<circle cx="70" cy="-36" r="13" fill="#ffc070"/>` +
      `<circle cx="64" cy="-44" r="4.4" fill="#ffecb0"/><circle cx="72" cy="-47" r="4.4" fill="#ffecb0"/><circle cx="80" cy="-41" r="4.4" fill="#ffecb0"/>` +
      // other paw
      `<path d="M-28 16 C-44 18 -54 12 -62 4" fill="none" stroke="#ffab55" stroke-width="19" stroke-linecap="round"/>` +
      `<circle cx="-65" cy="2" r="12" fill="#ffc070"/>` +
      // collar
      `<ellipse cx="0" cy="-10" rx="42" ry="15" fill="#ff8763"/><ellipse cx="0" cy="-13" rx="32" ry="10" fill="#ffd166"/>` +
      // bubble helmet
      `<circle cx="0" cy="-48" r="62" fill="${catBubble}"/>` +
      `<circle cx="0" cy="-48" r="62" fill="none" stroke="#f0fbff" stroke-width="5" opacity="0.9"/>` +
      // ears
      `<path d="M-38 -82 L-44 -116 L-14 -98 Z" fill="#ffab55"/><path d="M-36 -88 L-40 -108 L-22 -96 Z" fill="#ffd6c0"/>` +
      `<path d="M38 -82 L44 -116 L14 -98 Z" fill="#ffab55"/><path d="M36 -88 L40 -108 L22 -96 Z" fill="#ffd6c0"/>` +
      // head
      `<circle cx="0" cy="-52" r="42" fill="${fur}"/>` +
      `<path d="M-20 -86 L-14 -76 M-4 -90 L-2 -80 M12 -88 L10 -78 M26 -80 L20 -72" stroke="#d97a34" stroke-width="6" stroke-linecap="round" opacity="0.85"/>` +
      `<ellipse cx="0" cy="-38" rx="25" ry="19" fill="#fff0d4"/>` +
      `<ellipse cx="-16" cy="-56" rx="8" ry="10" fill="#2f7a78"/><ellipse cx="16" cy="-56" rx="8" ry="10" fill="#2f7a78"/>` +
      `<ellipse cx="-16" cy="-56" rx="3.4" ry="8" fill="#12222e"/><ellipse cx="16" cy="-56" rx="3.4" ry="8" fill="#12222e"/>` +
      `<circle cx="-18" cy="-60" r="3" fill="#fff"/><circle cx="14" cy="-60" r="3" fill="#fff"/>` +
      `<path d="M-5 -42 L5 -42 L0 -36 Z" fill="#ff8a9a"/>` +
      `<path d="M0 -36 C-2 -31 -8 -31 -10 -35 M0 -36 C2 -31 8 -31 10 -35" fill="none" stroke="#8a4a3a" stroke-width="2.4" stroke-linecap="round"/>` +
      `<path d="M-28 -42 L-48 -46 M-28 -37 L-48 -34 M28 -42 L48 -46 M28 -37 L48 -34" stroke="#fff6e6" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>` +
      `<circle cx="-28" cy="-38" r="6" fill="#ff9a9a" opacity="0.5"/><circle cx="28" cy="-38" r="6" fill="#ff9a9a" opacity="0.5"/>` +
      // glass highlights
      `<path d="M-42 -88 C-34 -100 -20 -106 -8 -106" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>` +
      `<circle cx="40" cy="-16" r="5" fill="#ffffff" opacity="0.65"/>` +
      `</g>`,
  );

  // STAR BUBBLES floating upward
  s.add(
    starBubble(s, 252, 352, 25, "#ffe6a8", "#fff3c4"),
    starBubble(s, 318, 288, 17, "#ffb8e6", "#ffe6f4"),
    starBubble(s, 414, 232, 32, "#ffe6a8", "#fff8dc"),
    starBubble(s, 496, 152, 22, "#a8e6ff", "#e8fbff"),
    starBubble(s, 136, 312, 15, "#ffd9a8", "#fff3c4"),
  );
  s.add(
    starBubble(s, 300, 196, 11, "#d8c8ff", "#ffffff"),
    starBubble(s, 462, 88, 13, "#ffe6a8", "#fff3c4"),
    starBubble(s, 556, 246, 12, "#ffb8e6", "#ffe6f4"),
    starBubble(s, 82, 208, 10, "#bfe6ff", "#ffffff"),
  );

  // floating asteroid, bottom left foreground
  s.add(
    ridge([[0, 702], [56, 678], [128, 706], [188, 760], [232, 820]], "#14153f", 820, { tension: 0.3 }),
    `<ellipse cx="64" cy="726" rx="24" ry="12" fill="#23245c" opacity="0.9"/><ellipse cx="126" cy="762" rx="15" ry="8" fill="#23245c" opacity="0.8"/>`,
    `<path d="M0 706 C50 684 104 700 156 732" fill="none" stroke="#6f8cff" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
    sparkle(96, 690, 10, "#fff3c4", 0.95),
    sparkle(56, 660, 6, "#bfe6ff", 0.85),
    sparkle(150, 726, 6, "#ffb8e6", 0.8),
  );
  s.add(cloud(40, 772, 190, "#2a2a70", 0.55), cloud(560, 792, 180, "#241f62", 0.5));
  s.add(dust(1033, 16, [60, 660], [520, 140], 120, ["#ffe6a8", "#bfe6ff", "#ffb8e6"], { rMax: 2.4, sparkle: 0.35, oMax: 0.85 }));
  s.add(sparkle(322, 420, 8, "#fff3c4", 0.9), sparkle(250, 500, 7, "#bfe6ff", 0.85));
  s.vignette(0.36, "#05061c");
}

/* ================================================================== */
/* 104 — The Moon Moth                                                 */
/* ================================================================== */

export function card104(s: Scene): void {
  const bg = s.lin([
    [0, "#0b0a2c"],
    [0.3, "#23154e"],
    [0.62, "#3f1f66"],
    [0.85, "#1d1750"],
    [1, "#0d1136"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="470" cy="210" rx="200" ry="160" fill="#ff8fab" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="120" cy="480" rx="180" ry="140" fill="#4fd4c8" opacity="0.2" filter="${neb}"/>`,
    `<ellipse cx="330" cy="640" rx="240" ry="120" fill="#7c5cff" opacity="0.25" filter="${neb}"/>`,
  );
  s.add(starfield(1041, 85, [0, 0, 600, 700], ["#ffffff", "#ffe9c8", "#ffd0e4", "#c8f0ff"], { rMax: 1.8, sparkle: 0.22, sparkleR: 6, oMax: 0.95 }));

  // big luminous full moon, upper left
  s.add(s.halo(146, 172, 230, "#ffe9b8", 0.55, 0.36));
  const moonG = s.radAt([[0, "#fffbe8"], [0.5, "#ffeab8"], [0.82, "#f7cf8a"], [1, "#e0a860"]], 120, 140, 170);
  s.add(
    `<circle cx="146" cy="172" r="96" fill="${moonG}"/>`,
    `<circle cx="112" cy="146" r="16" fill="#e8b878" opacity="0.55"/><circle cx="176" cy="128" r="11" fill="#e8b878" opacity="0.5"/>`,
    `<circle cx="168" cy="206" r="20" fill="#e8b878" opacity="0.45"/><circle cx="104" cy="206" r="9" fill="#e8b878" opacity="0.5"/>`,
    `<circle cx="142" cy="236" r="7" fill="#e8b878" opacity="0.45"/>`,
    `<path d="M76 150 C84 104 122 80 160 82" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.55"/>`,
  );

  // thin crescent moon accent, top right
  s.add(crescent(540, 92, 32, "#fff0c8", 200, 0.9), s.halo(540, 92, 70, "#ffe9b8", 0.35, 0.4));

  // distant wispy clouds
  s.add(cloud(470, 612, 260, "#3a2a72", 0.55), cloud(90, 648, 240, "#2f2466", 0.5), cloud(300, 690, 200, "#281f5c", 0.5));

  // MOTH — giant moon-patterned wings
  s.add(s.halo(322, 400, 250, "#ffb3d1", 0.34, 0.45));
  const wingG = s.linAt([[0, "#d9b8ff"], [0.45, "#ffb0d4"], [0.8, "#9be6d8"], [1, "#6fd0c8"]], 110, 220, 560, 560);
  const wingG2 = s.linAt([[0, "#ffd0e0"], [0.5, "#c9a8ff"], [1, "#7fdfd0"]], 140, 430, 500, 640);
  const wingEdge = "#fff0f8";
  const upWingL =
    "M-6 -30 C-58 -128 -168 -178 -224 -110 C-268 -56 -238 26 -160 44 C-104 56 -46 36 -6 12 Z";
  const upWingR =
    "M6 -30 C58 -128 168 -178 224 -110 C268 -56 238 26 160 44 C104 56 46 36 6 12 Z";
  const loWingL =
    "M-10 14 C-58 30 -140 46 -158 100 C-170 144 -132 190 -118 246 C-102 212 -78 178 -56 150 C-34 122 -16 84 -6 48 Z";
  const loWingR =
    "M10 14 C58 30 140 46 158 100 C170 144 132 190 118 246 C102 212 78 178 56 150 C34 122 16 84 6 48 Z";
  let moth = `<g transform="translate(300 404) rotate(26)">`;
  moth +=
    // hind wings
    `<path d="${loWingL}" fill="${wingG2}" opacity="0.94"/><path d="${loWingR}" fill="${wingG2}" opacity="0.94"/>` +
    `<path d="${loWingL}" fill="none" stroke="${wingEdge}" stroke-width="4" opacity="0.75"/><path d="${loWingR}" fill="none" stroke="${wingEdge}" stroke-width="4" opacity="0.75"/>` +
    // hind wing eyespots + tails
    `<circle cx="-106" cy="120" r="26" fill="#fff0d0" opacity="0.9"/><circle cx="-106" cy="120" r="17" fill="#ff8fab"/><circle cx="-106" cy="120" r="8" fill="#3a2258"/>` +
    `<circle cx="106" cy="120" r="26" fill="#fff0d0" opacity="0.9"/><circle cx="106" cy="120" r="17" fill="#ff8fab"/><circle cx="106" cy="120" r="8" fill="#3a2258"/>` +
    `<path d="M-124 232 C-130 256 -136 268 -144 278" fill="none" stroke="#ffd6e8" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M124 232 C130 256 136 268 144 278" fill="none" stroke="#ffd6e8" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
    // upper wings
    `<path d="${upWingL}" fill="${wingG}" opacity="0.95"/><path d="${upWingR}" fill="${wingG}" opacity="0.95"/>` +
    `<path d="${upWingL}" fill="none" stroke="${wingEdge}" stroke-width="4.5" opacity="0.85"/><path d="${upWingR}" fill="none" stroke="${wingEdge}" stroke-width="4.5" opacity="0.85"/>` +
    // wing veins
    `<path d="M-36 -18 C-92 -78 -150 -108 -206 -96 M-30 4 C-76 -14 -128 -8 -176 6 M-40 -42 C-72 -82 -98 -118 -116 -134" fill="none" stroke="#fff0f8" stroke-width="2.6" opacity="0.45"/>` +
    `<path d="M36 -18 C92 -78 150 -108 206 -96 M30 4 C76 -14 128 -8 176 6 M40 -42 C72 -82 98 -118 116 -134" fill="none" stroke="#fff0f8" stroke-width="2.6" opacity="0.45"/>` +
    // crescent moon markings
    crescent(-140, -74, 38, "#fff6d8", -30, 0.95, `filter="${s.glow(4, 2)}"`) +
    crescent(140, -74, 38, "#fff6d8", 30, 0.95, `filter="${s.glow(4, 2)}"`) +
    crescent(-132, -50, 16, "#ffe6a8", -10, 0.9) +
    crescent(132, -50, 16, "#ffe6a8", 10, 0.9) +
    // wing star freckles
    star5(-206, -42, 8, "#fff3c4", 0.95) + star5(206, -42, 8, "#fff3c4", 0.95) +
    star5(-168, 10, 6, "#ffffff", 0.85) + star5(168, 10, 6, "#ffffff", 0.85) +
    sparkle(-92, -58, 9, "#ffffff", 0.9) + sparkle(92, -58, 9, "#ffffff", 0.9) +
    sparkle(-70, 74, 7, "#fff3c4", 0.85) + sparkle(70, 74, 7, "#fff3c4", 0.85) +
    dot(-190, -16, 4, "#fff3c4", 0.8) + dot(190, -16, 4, "#fff3c4", 0.8) +
    dot(-132, 168, 4, "#fff", 0.8) + dot(132, 168, 4, "#fff", 0.8) +
    dot(-166, -92, 5, "#ffe6a8", 0.85) + dot(166, -92, 5, "#ffe6a8", 0.85);
  // fuzzy body
  moth +=
    `<ellipse cx="0" cy="44" rx="22" ry="64" fill="${s.linAt([[0, "#fff0d8"], [0.5, "#ffc8dc"], [1, "#c9a0f0"]], -22, -20, 22, 108)}"/>` +
    `<path d="M-20 16 Q0 26 20 16 M-22 38 Q0 50 22 38 M-18 60 Q0 70 18 60 M-14 80 Q0 88 14 80" fill="none" stroke="#b48ae0" stroke-width="3.4" opacity="0.6"/>` +
    `<ellipse cx="0" cy="-22" rx="26" ry="30" fill="#fff0d8"/>` +
    `<path d="M-24 -30 Q0 -44 24 -30 M-22 -16 Q0 -6 22 -16" fill="none" stroke="#f0b8c8" stroke-width="3.4" opacity="0.7"/>` +
    // head
    `<circle cx="0" cy="-68" r="22" fill="#fff0d8"/>` +
    `<circle cx="-10" cy="-72" r="6.5" fill="#3a2258"/><circle cx="10" cy="-72" r="6.5" fill="#3a2258"/>` +
    `<circle cx="-8" cy="-74" r="2.2" fill="#fff"/><circle cx="12" cy="-74" r="2.2" fill="#fff"/>` +
    `<circle cx="-13" cy="-82" r="3" fill="#ffd0e0" opacity="0.9"/><circle cx="13" cy="-82" r="3" fill="#ffd0e0" opacity="0.9"/>` +
    // feathered antennae
    `<path d="M-8 -86 C-24 -122 -48 -142 -76 -150" fill="none" stroke="#ffe6c8" stroke-width="4.5" stroke-linecap="round"/>` +
    `<path d="M8 -86 C24 -122 48 -142 76 -150" fill="none" stroke="#ffe6c8" stroke-width="4.5" stroke-linecap="round"/>` +
    `<path d="M-22 -106 L-34 -116 M-32 -118 L-48 -126 M-44 -128 L-62 -134 M-58 -138 L-76 -140 M-30 -104 L-38 -94 M-44 -116 L-54 -106 M-58 -128 L-70 -118 M-70 -140 L-84 -130" stroke="#ffe6c8" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>` +
    `<path d="M22 -106 L34 -116 M32 -118 L48 -126 M44 -128 L62 -134 M58 -138 L76 -140 M30 -104 L38 -94 M44 -116 L54 -106 M58 -128 L70 -118 M70 -140 L84 -130" stroke="#ffe6c8" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>` +
    `<circle cx="-78" cy="-151" r="6" fill="#fff3c4" filter="${s.glow(3, 2)}"/><circle cx="78" cy="-151" r="6" fill="#fff3c4" filter="${s.glow(3, 2)}"/>` +
    `</g>`;
  s.add(moth);

  // FLOATING LANTERN (upper right, the moth's destination)
  s.add(s.halo(476, 196, 150, "#ffd27a", 0.65, 0.36));
  s.add(
    `<g transform="translate(476 196)">` +
      `<path d="M0 -62 C-18 -78 -18 -96 0 -98 C18 -96 18 -78 0 -62" fill="none" stroke="#ffd166" stroke-width="5"/>` +
      `<path d="M-26 -52 L26 -52 L34 -38 L-34 -38 Z" fill="#c9743a"/><rect x="-34" y="-40" width="68" height="7" rx="3" fill="#ffb85c"/>` +
      `<path d="M-28 -32 L-22 38 L22 38 L28 -32 Z" fill="${s.linAt([[0, "#fff8d8"], [0.5, "#ffe08a"], [0.85, "#ffb347"], [1, "#f08a3a"]], -28, -32, 28, 40)}" opacity="0.95"/>` +
      `<path d="M-32 38 L32 38 L22 52 L-22 52 Z" fill="#c9743a"/>` +
      `<circle cx="0" cy="52" r="6" fill="#ffd166"/>` +
      `<path d="M-12 -30 L-10 38 M12 -30 L10 38 M0 -32 L0 38" stroke="#c9743a" stroke-width="4" opacity="0.8"/>` +
      `<path d="M-15 10 C-15 -8 -4 -16 0 -30 C4 -16 15 -8 15 10 C15 22 8 26 0 26 C-8 26 -15 22 -15 10 Z" fill="#fffbe0"/>` +
      `<path d="M-7 14 C-7 4 0 -2 0 -12 C0 -2 7 4 7 14 C7 20 4 22 0 22 C-4 22 -7 20 -7 14 Z" fill="#ffb347"/>` +
      `<path d="M-24 -30 L-20 -12" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
  );
  // lantern light motes drifting to the moth
  s.add(dust(1042, 30, [452, 230], [340, 380], 70, ["#ffe6a8", "#fff3c4", "#ffb8d8"], { rMax: 2.8, sparkle: 0.3, oMax: 0.95 }));
  s.add(dust(1043, 22, [300, 520], [110, 690], 80, ["#ffd0e4", "#c8f0ff", "#fff3c4"], { rMax: 2.4, sparkle: 0.25, oMin: 0.3, oMax: 0.85 }));

  // foreground: moon-garden silhouette bottom
  s.add(
    ridge([[0, 706], [70, 676], [150, 700], [230, 742], [300, 770], [390, 742], [480, 700], [560, 684], [600, 696]], s.lin([[0, "#1d1a4e"], [1, "#0b0c2a"]]), 820),
    ridge([[0, 756], [100, 734], [220, 752], [330, 778], [450, 750], [600, 734]], "#0a0a26", 820),
  );
  // silhouetted moonflowers & grasses
  for (const [fx, fy, fh, fl, col] of [
    [54, 730, 96, -12, "#ff9fc4"],
    [118, 722, 70, 8, "#ffd0e0"],
    [520, 724, 104, 14, "#c8b4ff"],
    [566, 732, 76, -8, "#ff9fc4"],
    [448, 738, 62, 6, "#ffd0e0"],
  ] as const) {
    const tx = fx + fl;
    const ty = fy - fh;
    s.add(
      `<path d="M${fx} ${fy} Q${fx + fl * 0.4} ${fy - fh * 0.5} ${tx} ${ty}" fill="none" stroke="#2a2462" stroke-width="4" stroke-linecap="round"/>`,
      `<ellipse cx="${tx - 12}" cy="${ty + 14}" rx="16" ry="8" fill="#2a2462" transform="rotate(-30 ${tx - 12} ${ty + 14})"/>`,
      leaf(tx, ty + 24, 26, -50, "#2a2462"), leaf(tx, ty + 40, 24, -130, "#241f58"),
      s.halo(tx, ty, 36, col, 0.45, 0.4),
      flowerHead(tx, ty, 17, col, "#ffe9a8", 5, 10),
    );
  }
  s.add(grassTuft(30, 780, 46, "#080920"), grassTuft(170, 790, 40, "#080920"), grassTuft(300, 800, 46, "#080920"), grassTuft(430, 788, 42, "#080920"), grassTuft(586, 782, 48, "#080920"));
  s.add(sparkle(230, 660, 8, "#fff3c4", 0.9), sparkle(386, 690, 7, "#ffd0e4", 0.85), sparkle(500, 560, 8, "#c8f0ff", 0.85), sparkle(70, 560, 7, "#fff3c4", 0.85));
  s.vignette(0.4, "#07061e");
}

/* ================================================================== */
/* 105 — The Milky Way Milkman                                         */
/* ================================================================== */

export function card105(s: Scene): void {
  const bg = s.lin([
    [0, "#06122c"],
    [0.32, "#0d2a48"],
    [0.64, "#172c5c"],
    [0.85, "#2a245e"],
    [1, "#101a3c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="150" cy="200" rx="200" ry="150" fill="#5fd4e8" opacity="0.24" filter="${neb}"/>`,
    `<ellipse cx="460" cy="130" rx="180" ry="130" fill="#c05ce8" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="420" cy="640" rx="220" ry="120" fill="#ff8fab" opacity="0.16" filter="${neb}"/>`,
  );
  s.add(starfield(1051, 85, [0, 0, 600, 760], ["#ffffff", "#bfe6ff", "#ffe6b8", "#ffd0e8"], { rMax: 1.9, sparkle: 0.22, sparkleR: 6, oMax: 0.95 }));

  // spiral galaxy, upper left
  s.add(s.halo(148, 190, 170, "#bfe6ff", 0.42, 0.38));
  let gal = `<g transform="translate(148 190) rotate(-22)">`;
  for (let i = 0; i < 5; i++) {
    gal += `<ellipse rx="${54 + i * 24}" ry="${18 + i * 9}" fill="none" stroke="${i % 2 ? "#ff9fd0" : "#8fe6ff"}" stroke-width="${8 - i}" opacity="${0.42 - i * 0.06}" transform="rotate(${i * 26})"/>`;
    gal += `<ellipse rx="${44 + i * 22}" ry="${11 + i * 6}" fill="#7fb8ff" opacity="${0.09 - i * 0.012}" transform="rotate(${i * 26})"/>`;
  }
  gal += `<ellipse rx="34" ry="15" fill="#fff6dc" opacity="0.92" filter="${s.glow(6, 2)}"/><ellipse rx="18" ry="8" fill="#ffffff"/></g>`;
  s.add(gal);
  s.add(
    sparkle(248, 128, 9, "#fff3c4", 0.9), sparkle(64, 262, 8, "#bfe6ff", 0.85), star5(196, 264, 7, "#ffe6b8", 0.9),
    star5(34, 96, 8, "#ffffff", 0.85), sparkle(286, 74, 9, "#ffd0e8", 0.85),
  );

  // a little delivered destination planet, upper right
  s.add(
    ringedPlanet(s, 494, 178, 54, "#ffe6a8", "#ffb07a", "#d86a6a", "#bfe6ff", -20, 0.18, "#ffffff"),
  );
  // doorstep + mailbox + delivered bottle on the little planet
  s.add(
    `<g transform="translate(494 178)">` +
      `<path d="M-20 10 L-20 -14 L-2 -24 L-2 10 Z" fill="#8a5a3a"/><path d="M2 10 L2 -10 L18 -4 L18 10 Z" fill="#5fd4e8" opacity="0.9"/>` +
      `<circle cx="-11" cy="-2" r="2.4" fill="#ffe08a"/><circle cx="10" cy="3" r="2.2" fill="#fff3c4"/>` +
      `<rect x="22" y="-32" width="5" height="46" fill="#c9a878"/><rect x="16" y="-44" width="20" height="14" rx="5" fill="#ff8763"/><path d="M16 -36 L-2 -30" stroke="#ffd166" stroke-width="3"/>` +
      `</g>`,
    s.halo(522, 136, 34, "#ffe6a8", 0.5, 0.4), milkBottle(526, 140, 0.62),
    `<circle cx="538" cy="206" r="9" fill="#5fd4e8" opacity="0.35"/><circle cx="458" cy="152" r="7" fill="#ffd0e8" opacity="0.4"/>`,
  );

  // small ringed planet, left
  s.add(ringedPlanet(s, 78, 336, 34, "#ffd6e8", "#c88ae8", "#7c5cd0", "#ffe6a8", 16, 0.2));

  // MILKY WAY ROAD ribbon
  const roadG = s.linAt([[0, "#d8f6ff", 0.95], [0.3, "#fff0d8", 0.95], [0.62, "#ffd6ec", 0.92], [1, "#b4b8ff", 0.88]], 40, 700, 560, 340);
  const roadShadow = s.linAt([[0, "#5fd4e8", 0.25], [1, "#7c5cff", 0.05]], 40, 700, 560, 340);
  s.add(s.halo(330, 540, 280, "#bfe6ff", 0.28, 0.45));
  s.add(
    `<path d="M-40 672 C120 648 196 528 300 474 C400 422 484 388 640 306 L640 430 C484 506 400 544 300 598 C196 652 120 766 -40 786 Z" fill="${roadShadow}" filter="${s.blur(10)}"/>`,
    `<path d="M-40 672 C120 648 196 528 300 474 C400 422 484 388 640 306 L640 430 C484 506 400 544 300 598 C196 652 120 766 -40 786 Z" fill="${roadG}"/>`,
    `<path d="M-40 672 C120 648 196 528 300 474 C400 422 484 388 640 306" fill="none" stroke="#ffffff" stroke-width="5" opacity="0.6"/>`,
    strokePath("M-40 730 C120 706 204 584 300 534 C400 482 484 448 640 370", "#ffffff", 5, 'stroke-dasharray="24 26" opacity="0.85"'),
  );
  // stars embedded in the road
  const rr = rng(1052);
  for (let i = 0; i < 26; i++) {
    const t = rr();
    const rx = -20 + t * 640;
    const ry = 716 - t * 330 + (rr() - 0.5) * 80 - Math.sin(t * 3.1) * 24;
    s.add(rr() < 0.35 ? sparkle(rx, ry, 4 + rr() * 5, rr() < 0.5 ? "#fff" : "#ffe6a8", 0.9) : dot(rx, ry, 1.4 + rr() * 2, "#ffffff", 0.8));
  }

  // SCOOTER + MILKMAN (heading up the road to the right)
  s.add(s.halo(296, 500, 150, "#ffe6a8", 0.3, 0.45));
  const tire = "#162f44";
  const rim = "#d8f4ff";
  const scBody = s.linAt([[0, "#8ff0e8"], [0.5, "#3fc4d0"], [1, "#1c7ea8"]], 190, 450, 420, 580);
  const skin = "#ffd2ad";
  let sc = `<g transform="translate(292 494) rotate(-17) scale(0.94)">`;
  // headlight cone
  sc += `<path d="M88 -22 L206 -62 L206 34 Z" fill="${s.linAt([[0, "#fff3b0", 0.6], [1, "#ffe08a", 0]], 88, -22, 206, 0)}" filter="${s.blur(4)}"/>`;
  // wheels
  for (const wx of [-86, 86]) {
    sc +=
      `<circle cx="${wx}" cy="64" r="36" fill="${tire}"/><circle cx="${wx}" cy="64" r="24" fill="none" stroke="${rim}" stroke-width="7"/>` +
      `<circle cx="${wx}" cy="64" r="9" fill="#ff8763"/>` +
      `<path d="M${wx - 22} 64 L${wx + 22} 64 M${wx} 42 L${wx} 86 M${wx - 16} 48 L${wx + 16} 80 M${wx - 16} 80 L${wx + 16} 48" stroke="${rim}" stroke-width="3" opacity="0.75"/>` +
      `<path d="M${wx - 26} 44 A36 36 0 0 1 ${wx + 14} 30" fill="none" stroke="#5fd4e8" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`;
  }
  // fenders + body
  sc +=
    `<path d="M-132 54 A46 46 0 0 1 -62 24" fill="none" stroke="${scBody}" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M62 24 A46 46 0 0 1 132 54" fill="none" stroke="${scBody}" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M-64 58 L44 58 C62 58 72 44 74 24 L80 -34 C81 -44 72 -50 62 -46 L46 -38 L48 -4 C48 12 38 20 22 20 L-54 20 C-72 20 -80 34 -78 46 Z" fill="${scBody}"/>` +
    `<path d="M-60 30 L46 30" stroke="#d8fbff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
    `<rect x="-58" y="-4" width="86" height="22" rx="11" fill="#2a3158"/>` +
    `<path d="M-52 2 L22 2" stroke="#ffb86b" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
    // front column, handlebars, mirror
    `<path d="M68 -40 C60 -62 46 -74 30 -78" fill="none" stroke="#bfe6ff" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M12 -76 L44 -82" stroke="#2a3158" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M50 -80 C66 -100 84 -98 92 -86" fill="none" stroke="#bfe6ff" stroke-width="4" stroke-linecap="round"/><ellipse cx="95" cy="-84" rx="11" ry="8" fill="#bfe6ff" stroke="#ffffff" stroke-width="2.4"/>` +
    // headlight
    `<circle cx="84" cy="-6" r="24" fill="#2a3158"/><circle cx="86" cy="-6" r="17" fill="${s.radAt([[0, "#ffffff"], [0.5, "#ffe9a8"], [1, "#ffb347"]], 86, -6, 18)}"/>` +
    `<circle cx="86" cy="-6" r="17" fill="none" stroke="#ffd166" stroke-width="3"/>` +
    // crate of bottles on the back
    `<g transform="translate(-104 -44)">` +
      `<rect x="-34" y="-2" width="72" height="58" rx="8" fill="#c9844a"/><rect x="-34" y="8" width="72" height="8" fill="#a8673a"/><rect x="-34" y="32" width="72" height="8" fill="#a8673a"/>` +
      `<path d="M-30 -2 L-30 -44 M34 -2 L34 -44" stroke="#a8673a" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M-30 -22 L36 -22" stroke="#e0a86a" stroke-width="6" stroke-linecap="round"/>` +
    `</g>`;
  // bottles with glow
  for (const [bx, by, bs] of [[-124, -60, 0.82], [-104, -64, 0.86], [-84, -60, 0.82], [-66, -58, 0.78]] as const) {
    sc += s.halo(bx, by - 14, 30, "#fff0b8", 0.55, 0.4) + milkBottle(bx, by, bs);
  }
  // milkman
  sc +=
    `<g transform="translate(-22 -84)">` +
      // legs
      `<path d="M-8 24 C4 40 20 46 38 48" fill="none" stroke="#25305a" stroke-width="20" stroke-linecap="round"/>` +
      `<ellipse cx="42" cy="48" rx="16" ry="10" fill="#3a2c44"/>` +
      // torso (white uniform)
      `<path d="M-26 -24 C-32 4 -24 28 0 32 C22 30 30 8 26 -20 Z" fill="#f6f8ff"/>` +
      `<path d="M-18 6 C-8 14 8 14 18 4" fill="none" stroke="#5fd4e8" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="4" cy="-2" r="4.6" fill="#ffd166"/><circle cx="4" cy="12" r="4.6" fill="#ffd166"/>` +
      // arm to handlebar
      `<path d="M14 -16 C32 -30 46 -42 62 -46" fill="none" stroke="#e8eeff" stroke-width="18" stroke-linecap="round"/>` +
      `<circle cx="64" cy="-47" r="12" fill="${skin}"/>` +
      // head
      `<circle cx="-4" cy="-54" r="27" fill="${skin}"/>` +
      `<path d="M-27 -66 C-22 -80 -2 -86 14 -78 C22 -74 24 -64 22 -60 C12 -70 -10 -70 -27 -58 Z" fill="#6a4530"/>` +
      `<circle cx="-14" cy="-56" r="4" fill="#2a2238"/><circle cx="8" cy="-56" r="4" fill="#2a2238"/>` +
      `<circle cx="-12.8" cy="-57.4" r="1.3" fill="#fff"/><circle cx="9.2" cy="-57.4" r="1.3" fill="#fff"/>` +
      `<path d="M-16 -44 C-8 -36 8 -36 14 -44 C8 -40 -8 -40 -16 -44 Z" fill="#8a5a3e"/>` +
      `<path d="M-8 -40 Q-2 -34 6 -40" fill="none" stroke="#8a5a3e" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="-20" cy="-48" r="5" fill="#ff9a9a" opacity="0.55"/><circle cx="15" cy="-48" r="5" fill="#ff9a9a" opacity="0.55"/>` +
      // cap
      `<path d="M-28 -72 C-24 -94 6 -98 20 -84 L26 -74 Z" fill="#3fc4d0"/>` +
      `<path d="M18 -78 C34 -78 44 -72 46 -64 L20 -68 Z" fill="#1c7ea8"/>` +
      `<circle cx="-4" cy="-86" r="5" fill="#fff3c4"/>` +
      // scarf/hand wave? little cape
      `</g>`;
  sc += `</g>`;
  s.add(sc);

  // speed lines & sparkles behind scooter
  s.add(
    strokePath("M112 602 C160 592 196 574 232 556", "#bfe6ff", 4, 'opacity="0.55"'),
    strokePath("M88 636 C142 630 182 612 212 596", "#ffffff", 3, 'opacity="0.45"'),
    strokePath("M148 562 C180 552 204 542 232 528", "#ffe6a8", 3.4, 'opacity="0.5"'),
    sparkle(160, 610, 8, "#fff3c4", 0.9), sparkle(232, 640, 7, "#bfe6ff", 0.9), sparkle(402, 430, 8, "#ffe6a8", 0.9),
    dust(1053, 20, [96, 610], [250, 548], 30, ["#fff3c4", "#bfe6ff", "#ffd0e8"], { rMax: 2.4, sparkle: 0.25, oMax: 0.9 }),
  );

  // foreground cloud bank bottom
  s.add(
    cloud(70, 772, 260, "#243070", 0.85), cloud(420, 792, 300, "#1d245c", 0.9), cloud(560, 760, 220, "#3a2c78", 0.75),
    cloud(250, 796, 240, "#161c4a", 0.9),
  );
  s.add(starfield(1054, 12, [20, 690, 580, 790], ["#bfe6ff", "#ffe6a8", "#ffffff"], { rMax: 2.2, sparkle: 0.3, sparkleR: 7, oMax: 0.85 }));
  s.vignette(0.38, "#05101f");
}

/* ================================================================== */
/* 106 — The Solar System Spinners                                     */
/* ================================================================== */

/** Planet spinning-top: planet ball center (x, y), radius r. */
function planetTop(
  s: Scene,
  x: number,
  y: number,
  r: number,
  cHi: string,
  cMid: string,
  cLo: string,
  band: string,
  opts: { wood?: string; ring?: string; tilt?: number; face?: boolean } = {},
): string {
  const { wood = "#d9944e", ring, tilt = 0, face = false } = opts;
  const woodG = s.linAt([[0, "#f2b870"], [0.5, wood], [1, "#8f5326"]], x - r * 1.2, y, x + r * 1.2, y + r * 2);
  const ball = s.radAt([[0, cHi], [0.58, cMid], [1, cLo]], x - r * 0.35, y - r * 0.38, r * 1.5);
  let g = `<g>`;
  // motion swirls around the top
  g +=
    `<ellipse cx="${f(x)}" cy="${f(y + r * 0.9)}" rx="${f(r * 1.9)}" ry="${f(r * 0.5)}" fill="none" stroke="#fff3c4" stroke-width="${f(r * 0.09)}" stroke-linecap="round" stroke-dasharray="${f(r * 0.7)} ${f(r * 0.5)}" opacity="0.55" transform="rotate(${f(tilt)} ${f(x)} ${f(y)})"/>`;
  // top body (inverted rounded cone)
  g +=
    `<path d="M${f(x - r * 1.34)} ${f(y + r * 0.44)} C${f(x - r * 1.5)} ${f(y + r * 1.16)} ${f(x - r * 0.5)} ${f(y + r * 1.72)} ${f(x)} ${f(y + r * 2.14)} C${f(x + r * 0.5)} ${f(y + r * 1.72)} ${f(x + r * 1.5)} ${f(y + r * 1.16)} ${f(x + r * 1.34)} ${f(y + r * 0.44)} Z" fill="${woodG}"/>` +
    `<path d="M${f(x - r * 1.28)} ${f(y + r * 0.74)} Q${f(x)} ${f(y + r * 1.18)} ${f(x + r * 1.28)} ${f(y + r * 0.74)}" fill="none" stroke="${band}" stroke-width="${f(r * 0.24)}" opacity="0.9"/>` +
    `<path d="M${f(x - r * 1.0)} ${f(y + r * 1.12)} Q${f(x)} ${f(y + r * 1.48)} ${f(x + r * 1.0)} ${f(y + r * 1.12)}" fill="none" stroke="#fff3d0" stroke-width="${f(r * 0.11)}" opacity="0.6"/>` +
    `<path d="M${f(x - r * 0.8)} ${f(y + r * 1.0)} C${f(x - r * 0.92)} ${f(y + r * 1.3)} ${f(x - r * 0.5)} ${f(y + r * 1.62)} ${f(x - r * 0.16)} ${f(y + r * 1.9)}" fill="none" stroke="#ffe6b8" stroke-width="${f(r * 0.1)}" stroke-linecap="round" opacity="0.45"/>` +
    `<circle cx="${f(x)}" cy="${f(y + r * 2.12)}" r="${f(r * 0.12)}" fill="#7a4520"/>`;
  // ring behind/around
  if (ring) {
    const clip = s.clipRaw(`<rect x="${f(x - r * 3)}" y="${f(y + 0.01)}" width="${f(r * 6)}" height="${f(r * 3)}"/>`);
    const ringEl = `<ellipse cx="${f(x)}" cy="${f(y + r * 0.04)}" rx="${f(r * 1.86)}" ry="${f(r * 0.48)}" fill="none" stroke="${ring}" stroke-width="${f(r * 0.2)}" transform="rotate(${f(tilt)} ${f(x)} ${f(y)})"/>`;
    g += `<g opacity="0.7">${ringEl}</g>`;
    g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${ball}"/>`;
    // bands
    g +=
      `<path d="M${f(x - r * 0.92)} ${f(y - r * 0.26)} Q${f(x)} ${f(y + r * 0.04)} ${f(x + r * 0.92)} ${f(y - r * 0.26)}" fill="none" stroke="${cHi}" stroke-width="${f(r * 0.14)}" opacity="0.5"/>` +
      `<path d="M${f(x - r * 0.86)} ${f(y + r * 0.3)} Q${f(x)} ${f(y + r * 0.6)} ${f(x + r * 0.86)} ${f(y + r * 0.3)}" fill="none" stroke="${cLo}" stroke-width="${f(r * 0.16)}" opacity="0.4"/>` +
      `<path d="M${f(x - r * 0.62)} ${f(y - r * 0.4)} C${f(x - r * 0.34)} ${f(y - r * 0.78)} ${f(x + r * 0.08)} ${f(y - r * 0.82)} ${f(x + r * 0.34)} ${f(y - r * 0.66)}" fill="none" stroke="#ffffff" stroke-width="${f(r * 0.1)}" stroke-linecap="round" opacity="0.4"/>` +
      `<g clip-path="${clip}">${ringEl}</g>`;
  } else {
    g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${ball}"/>`;
    g +=
      `<path d="M${f(x - r * 0.92)} ${f(y - r * 0.26)} Q${f(x)} ${f(y + r * 0.04)} ${f(x + r * 0.92)} ${f(y - r * 0.26)}" fill="none" stroke="${cHi}" stroke-width="${f(r * 0.15)}" opacity="0.5"/>` +
      `<path d="M${f(x - r * 0.86)} ${f(y + r * 0.3)} Q${f(x)} ${f(y + r * 0.6)} ${f(x + r * 0.86)} ${f(y + r * 0.3)}" fill="none" stroke="${cLo}" stroke-width="${f(r * 0.17)}" opacity="0.4"/>` +
      `<circle cx="${f(x - r * 0.36)}" cy="${f(y - r * 0.38)}" r="${f(r * 0.16)}" fill="#ffffff" opacity="0.45"/>` +
      `<path d="M${f(x - r * 0.62)} ${f(y - r * 0.44)} C${f(x - r * 0.34)} ${f(y - r * 0.8)} ${f(x + r * 0.08)} ${f(y - r * 0.84)} ${f(x + r * 0.34)} ${f(y - r * 0.66)}" fill="none" stroke="#ffffff" stroke-width="${f(r * 0.1)}" stroke-linecap="round" opacity="0.45"/>`;
  }
  if (face) {
    g +=
      `<circle cx="${f(x - r * 0.3)}" cy="${f(y - r * 0.06)}" r="${f(r * 0.09)}" fill="#2a2238"/><circle cx="${f(x + r * 0.3)}" cy="${f(y - r * 0.06)}" r="${f(r * 0.09)}" fill="#2a2238"/>` +
      `<path d="M${f(x - r * 0.16)} ${f(y + r * 0.18)} Q${f(x)} ${f(y + r * 0.34)} ${f(x + r * 0.16)} ${f(y + r * 0.18)}" fill="none" stroke="#5a2a3a" stroke-width="${f(r * 0.08)}" stroke-linecap="round"/>`;
  }
  g += `</g>`;
  return g;
}

export function card106(s: Scene): void {
  const bg = s.lin([
    [0, "#120c40"],
    [0.3, "#2a1870"],
    [0.62, "#44208a"],
    [0.86, "#2a1a62"],
    [1, "#140f3a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 262, 370, "#ffb347", 0.42, 0.42));
  // soft radiating sun rays in background
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const x1 = 300 + Math.cos(a - 0.08) * 640;
    const y1 = 262 + Math.sin(a - 0.08) * 640;
    const x2 = 300 + Math.cos(a + 0.08) * 640;
    const y2 = 262 + Math.sin(a + 0.08) * 640;
    s.add(`<path d="M300 262 L${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} Z" fill="#ffd88a" opacity="${i % 2 ? 0.05 : 0.09}"/>`);
  }
  s.add(starfield(1061, 75, [0, 0, 600, 760], ["#ffffff", "#ffe9c8", "#ffd0e8", "#c8e6ff", "#fff3b0"], { rMax: 1.9, sparkle: 0.25, sparkleR: 6.5, oMax: 0.95 }));

  // ORBIT RINGS (concentric ellipses around the sun)
  const cx = 300;
  const cy = 258;
  const orbit = (rx: number, ry: number, col: string, dash: string) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${col}" stroke-width="3.2" stroke-dasharray="${dash}" opacity="0.5" transform="rotate(-8 ${cx} ${cy})"/>`;
  s.add(orbit(168, 96, "#ffe6a8", "14 10"), orbit(232, 138, "#bfe6ff", "18 12"), orbit(284, 182, "#ffb8e6", "22 14"));
  // orbit glints
  s.add(
    sparkle(150, 216, 7, "#ffe6a8", 0.9), sparkle(450, 292, 8, "#bfe6ff", 0.9), sparkle(96, 420, 7, "#ffb8e6", 0.85),
    sparkle(520, 430, 8, "#fff3c4", 0.9), sparkle(250, 546, 7, "#bfe6ff", 0.85),
  );

  // the smiling SUN
  s.add(s.halo(300, 258, 190, "#ffe08a", 0.6, 0.34));
  // wavy corona petals
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * 360;
    s.add(
      `<g transform="translate(300 258) rotate(${f(a)})">` +
        `<path d="M0 -100 C-26 -128 -22 -162 0 -174 C22 -162 26 -128 0 -100 Z" fill="${i % 2 ? "#ff9f47" : "#ffd166"}" opacity="0.95"/>` +
        `<path d="M0 -104 C-12 -124 -10 -148 0 -158 C10 -148 12 -124 0 -104 Z" fill="#fff3c4" opacity="0.75"/>` +
        `</g>`,
    );
  }
  s.add(
    `<circle cx="300" cy="258" r="84" fill="${s.radAt([[0, "#fffbe0"], [0.42, "#ffe27a"], [0.82, "#ffb347"], [1, "#f08a3a"]], 278, 230, 120)}"/>` +
      `<path d="M246 206 C266 180 310 172 344 188" fill="none" stroke="#fffbe8" stroke-width="9" stroke-linecap="round" opacity="0.65"/>` +
      // face: closed happy eyes, cheeks, smile
      `<path d="M262 252 C270 240 286 240 294 252" fill="none" stroke="#7a4320" stroke-width="6.5" stroke-linecap="round"/>` +
      `<path d="M306 252 C314 240 330 240 338 252" fill="none" stroke="#7a4320" stroke-width="6.5" stroke-linecap="round"/>` +
      `<path d="M276 280 Q300 304 324 280" fill="none" stroke="#7a4320" stroke-width="6.5" stroke-linecap="round"/>` +
      `<circle cx="256" cy="272" r="10" fill="#ff8763" opacity="0.55"/><circle cx="344" cy="272" r="10" fill="#ff8763" opacity="0.55"/>`,
  );

  // SPINNING PLANETS on wooden tops, arranged on the orbits
  s.add(s.halo(148, 240, 70, "#5fd4e8", 0.3, 0.45));
  s.add(planetTop(s, 148, 232, 27, "#c8fbff", "#4fc8e0", "#1c6ea8", "#ffd166", { ring: "#ffe6a8", tilt: -14 }));
  s.add(s.halo(456, 248, 74, "#ff8fab", 0.3, 0.45));
  s.add(planetTop(s, 456, 240, 29, "#ffe0e8", "#ff7f9e", "#c03a6a", "#5fd4e8", { tilt: 12, face: true }));
  s.add(s.halo(440, 462, 82, "#c4a0ff", 0.3, 0.45));
  s.add(planetTop(s, 440, 452, 34, "#eadcff", "#a888f0", "#5c3aa8", "#ffd166", { ring: "#ffe6a8", tilt: 14 }));
  s.add(s.halo(150, 420, 78, "#ffb347", 0.3, 0.45));
  s.add(planetTop(s, 152, 410, 31, "#fff0b8", "#ffb347", "#d86a24", "#5fd4e8", { tilt: -12, face: true }));
  s.add(s.halo(304, 560, 62, "#8ff0b8", 0.28, 0.45));
  s.add(planetTop(s, 304, 548, 23, "#e0ffe8", "#5fd48a", "#1f8a58", "#ff8fab", { wood: "#c9844e", tilt: 10 }));

  // little confetti stars & swirls
  s.add(
    star5(214, 172, 9, "#ffe6a8", 0.9, -70), star5(392, 178, 8, "#ffb8e6", 0.9, -110), star5(240, 368, 7, "#bfe6ff", 0.9),
    star5(542, 350, 8, "#ffe6a8", 0.9), star5(66, 330, 7, "#ffb8e6", 0.85), sparkle(368, 388, 9, "#fff3c4", 0.9),
    sparkle(204, 482, 8, "#bfe6ff", 0.85), sparkle(520, 552, 9, "#ffe6a8", 0.85), sparkle(90, 608, 8, "#ffb8e6", 0.85),
  );

  // foreground cloud stage
  s.add(
    cloudBank(700, 26, 210, s.lin([[0, "#3a2a86"], [1, "#1b1550"]]), 0.6, 820, 0.95),
    cloudBank(752, 30, 170, s.lin([[0, "#2c2070"], [1, "#130f3c"]]), 2.2, 820, 1),
  );
  s.add(s.halo(262, 742, 80, "#ffe6a8", 0.35, 0.42));
  // child spinning the tops, bottom left
  s.add(s.halo(164, 690, 120, "#a888f0", 0.3, 0.45));
  s.add(
    kid(158, 752, 2.55, { shirt: "#5fd4e8", pants: "#2a2360", hair: "#5a3524", pose: 2, hat: "#ffd166", hairLong: true, rot: 4 }),
  );
  // string from raised hand to a little toy top spinning in front
  s.add(
    strokePath("M164 568 C196 590 220 640 252 692", "#fff3c4", 3.4, 'opacity="0.85"'),
    s.halo(274, 726, 62, "#ffd166", 0.5, 0.4),
    planetTop(s, 274, 708, 19, "#fff0b8", "#ff9f6b", "#c84a4a", "#5fd4e8", { tilt: 0 }),
    sparkle(238, 690, 8, "#fff3c4", 0.95), sparkle(316, 704, 7, "#bfe6ff", 0.9), sparkle(208, 620, 7, "#ffb8e6", 0.9),
  );
  s.add(grassTuft(60, 782, 34, "#191446"), grassTuft(500, 786, 36, "#191446"), grassTuft(562, 776, 28, "#191446"));
  s.vignette(0.36, "#0a0624");
}

/* ================================================================== */
/* 107 — The Rocket Ship Puppy                                         */
/* ================================================================== */

export function card107(s: Scene): void {
  const bg = s.lin([
    [0, "#130b34"],
    [0.32, "#321766"],
    [0.64, "#5a2478"],
    [0.86, "#7c2e70"],
    [1, "#26154e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="140" cy="120" rx="200" ry="130" fill="#b388ff" opacity="0.3" filter="${neb}"/>`,
    `<ellipse cx="500" cy="560" rx="200" ry="150" fill="#ff8fab" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="130" cy="660" rx="190" ry="140" fill="#ffb347" opacity="0.26" filter="${neb}"/>`,
  );
  s.add(starfield(1071, 85, [0, 0, 600, 760], ["#ffffff", "#ffe9c8", "#ffd0e8", "#d8c8ff", "#bfe6ff"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6.5, oMax: 0.95 }));
  // diagonal speed streaks
  s.add(
    strokePath("M40 320 L120 240", "#d8c8ff", 3.4, 'opacity="0.4"'),
    strokePath("M470 640 L560 550", "#ffd0e8", 3.4, 'opacity="0.4"'),
    strokePath("M60 560 L130 490", "#ffe6a8", 3, 'opacity="0.4"'),
    strokePath("M420 130 L510 40", "#bfe6ff", 3.4, 'opacity="0.45"'),
    strokePath("M320 700 L390 630", "#ffffff", 3, 'opacity="0.35"'),
  );

  // ringed planet upper-left
  s.add(s.halo(114, 166, 130, "#8fd8ff", 0.35, 0.42));
  s.add(ringedPlanet(s, 114, 166, 46, "#d8fbff", "#62c8e8", "#2a5cb8", "#ffe6a8", -20, 0.2, "#ffffff"));
  // little moon upper-right
  s.add(s.halo(532, 150, 80, "#ffe9b8", 0.4, 0.42));
  s.add(
    `<circle cx="532" cy="150" r="30" fill="${s.radAt([[0, "#fffbe8"], [0.55, "#ffe6a8"], [1, "#e0a860"]], 522, 140, 40)}"/>`,
    `<circle cx="522" cy="144" r="6" fill="#e0b070" opacity="0.6"/><circle cx="542" cy="160" r="4.5" fill="#e0b070" opacity="0.55"/>`,
    `<path d="M512 142 C516 128 528 122 540 124" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
  );
  s.add(sparkle(250, 120, 10, "#fff3c4", 0.95), sparkle(468, 78, 8, "#ffd0e8", 0.9), sparkle(60, 420, 8, "#bfe6ff", 0.9), star5(552, 330, 10, "#ffe6a8", 0.9));

  // exhaust puffs trailing down-left
  for (const [px, py, pr, pc, po] of [
    [196, 606, 24, "#ffb347", 0.55],
    [166, 644, 34, "#ff8fab", 0.45],
    [124, 682, 44, "#b388ff", 0.4],
    [72, 726, 54, "#8f6ae8", 0.32],
    [26, 756, 60, "#6a4ac8", 0.25],
    [212, 634, 16, "#ffe6a8", 0.6],
    [146, 706, 22, "#ffd0e8", 0.45],
  ] as const) {
    s.add(`<circle cx="${px}" cy="${py}" r="${pr}" fill="${pc}" opacity="${po}" filter="${s.blur(5)}"/>`);
  }
  s.add(dust(1072, 26, [196, 596], [40, 760], 48, ["#ffe6a8", "#ffb8e6", "#ffffff"], { rMax: 2.8, sparkle: 0.3, oMax: 0.9 }));

  // THE ROCKET SHIP (tilted up-right)
  s.add(s.halo(276, 386, 190, "#ffb86b", 0.35, 0.45));
  const bodyG = s.linAt([[0, "#ffffff"], [0.45, "#f2ecff"], [0.8, "#c8b8ee"], [1, "#9080c8"]], -54, 0, 54, 0);
  const noseG = s.linAt([[0, "#e0c8ff"], [0.45, "#b388ff"], [0.82, "#7c4ad8"], [1, "#4a2a9a"]], -46, 0, 46, 0);
  const finG = s.linAt([[0, "#ff9fc4"], [0.5, "#e858a0"], [1, "#8c2c78"]], -96, 0, -46, 0);
  const goldG = s.linAt([[0, "#fff0b8"], [0.5, "#ffc85c"], [1, "#d88a2a"]], -50, 0, 50, 0);
  let rk = `<g transform="translate(302 396) rotate(30) scale(1.02)">`;
  // flame + inner glow
  rk += `<circle cx="0" cy="108" r="76" fill="${s.radAt([[0, "#fff3b0", 0.9], [0.5, "#ff9f47", 0.5], [1, "#ff6a3c", 0]], 0, 108, 80)}"/>`;
  rk += `<g transform="translate(0 94) rotate(180)">${flame(0, 0, 84, 138, "#ff6a3c", "#ffb347", "#fff3c4")}</g>`;
  rk += `<g transform="translate(-30 96) rotate(180)">${flame(0, 0, 30, 66, "#ff8a3c", "#ffd166", "#fff3c4")}</g>`;
  rk += `<g transform="translate(30 96) rotate(180)">${flame(0, 0, 30, 66, "#ff8a3c", "#ffd166", "#fff3c4")}</g>`;
  // fins
  rk +=
    `<path d="M-48 6 C-84 18 -100 54 -98 94 C-84 86 -66 78 -48 70 Z" fill="${finG}"/>` +
    `<path d="M48 6 C84 18 100 54 98 94 C84 86 66 78 48 70 Z" fill="${finG}"/>` +
    `<path d="M-52 20 C-74 30 -84 52 -86 78" fill="none" stroke="#ffd0e4" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M52 20 C74 30 84 52 86 78" fill="none" stroke="#ffd0e4" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
    // thruster bell
    `<path d="M-34 84 L34 84 L42 104 L-42 104 Z" fill="#5a3a9a"/><rect x="-46" y="100" width="92" height="12" rx="6" fill="${goldG}"/>` +
    // body capsule
    `<path d="M0 -170 C38 -160 54 -118 54 -64 L54 50 C54 82 32 96 0 96 C-32 96 -54 82 -54 50 L-54 -64 C-54 -118 -38 -160 0 -170 Z" fill="${bodyG}"/>` +
    `<path d="M-40 -56 C-40 -98 -30 -130 -14 -148" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity="0.85"/>` +
    // nose cone
    `<path d="M0 -196 C18 -180 38 -154 46 -116 L-46 -116 C-38 -154 -18 -180 0 -196 Z" fill="${noseG}"/>` +
    `<path d="M-10 -180 C-22 -160 -30 -140 -34 -120" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.55"/>` +
    `<circle cx="0" cy="-198" r="9" fill="${goldG}" filter="${s.glow(4, 2)}"/>` +
    // gold collar + coral stripe
    `<rect x="-50" y="-122" width="100" height="14" rx="7" fill="${goldG}"/>` +
    `<rect x="-54" y="44" width="108" height="16" fill="#ff8a5c"/><rect x="-54" y="60" width="108" height="5" fill="#ffd166"/>` +
    `<circle cx="-38" cy="28" r="4" fill="#9a8ac8"/><circle cx="38" cy="28" r="4" fill="#9a8ac8"/><circle cx="-40" cy="78" r="4" fill="#9a8ac8"/><circle cx="40" cy="78" r="4" fill="#9a8ac8"/>` +
    // star stickers
    star5(-26, 74, 9, "#ffd166", 0.95) + star5(26, 70, 7, "#ffe6f4", 0.9) + star5(-30, -98, 6, "#fff3c4", 0.9) + star5(30, -98, 6, "#fff3c4", 0.9) +
    // porthole
    `<circle cx="0" cy="-36" r="50" fill="${goldG}"/><circle cx="0" cy="-36" r="41" fill="#181b4e"/>` +
    `<circle cx="0" cy="-36" r="41" fill="${s.radAt([[0, "#3a2e88"], [0.7, "#181b4e"], [1, "#0d1034"]], -10, -50, 58)}"/>` +
    `<circle cx="-24" cy="-58" r="2.4" fill="#fff" opacity="0.8"/><circle cx="26" cy="-62" r="2" fill="#fff" opacity="0.7"/><circle cx="16" cy="-10" r="2" fill="#ffe6a8" opacity="0.75"/>`;

  // PUPPY pilot leaning out of the porthole
  const furG = s.linAt([[0, "#fff0c8"], [0.45, "#ffd48a"], [1, "#e09a4e"]], -36, -90, 36, 2);
  const earG = s.linAt([[0, "#c9844e"], [1, "#8a4a2a"]], -70, -80, -26, -30);
  rk +=
    // chest/shoulders peeking out
    `<ellipse cx="0" cy="-4" rx="30" ry="22" fill="${furG}"/>` +
    `<path d="M-14 -2 C-10 6 10 6 14 -2 C8 2 -8 2 -14 -2 Z" fill="#fff3dc" opacity="0.85"/>` +
    // flapping ears
    `<path d="M24 -80 C46 -94 66 -82 64 -58 C62 -42 48 -34 38 -46 C31 -54 26 -68 24 -80 Z" fill="${earG}"/>` +
    `<path d="M-24 -80 C-50 -94 -76 -74 -72 -48 C-69 -30 -52 -24 -42 -36 C-33 -47 -26 -64 -24 -80 Z" fill="${earG}"/>` +
    `<path d="M-30 -76 C-48 -82 -64 -70 -64 -54" fill="none" stroke="#f2b07a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    // head
    `<ellipse cx="0" cy="-58" rx="38" ry="35" fill="${furG}"/>` +
    `<path d="M-18 -82 C-12 -94 4 -96 12 -86 C4 -90 -8 -88 -18 -82 Z" fill="#fff0c8" opacity="0.8"/>` +
    `<ellipse cx="0" cy="-44" rx="22" ry="16" fill="#fff3dc"/>` +
    // eyes
    `<circle cx="-15" cy="-62" r="8.5" fill="#3a2418"/><circle cx="15" cy="-62" r="8.5" fill="#3a2418"/>` +
    `<circle cx="-17.6" cy="-65" r="3" fill="#fff"/><circle cx="12.4" cy="-65" r="3" fill="#fff"/>` +
    `<circle cx="-12" cy="-59" r="1.4" fill="#fff" opacity="0.8"/><circle cx="18" cy="-59" r="1.4" fill="#fff" opacity="0.8"/>` +
    `<path d="M-24 -74 C-18 -82 -8 -84 -2 -80 M24 -74 C18 -82 8 -84 2 -80" fill="none" stroke="#c9844e" stroke-width="4.4" stroke-linecap="round"/>` +
    // nose + smiling mouth + tongue
    `<ellipse cx="0" cy="-49" rx="8.5" ry="6.4" fill="#3a2418"/><ellipse cx="-2.4" cy="-51" rx="2.4" ry="1.4" fill="#fff" opacity="0.65"/>` +
    `<path d="M0 -43 L0 -38 M-12 -40 C-8 -32 8 -32 12 -40" fill="none" stroke="#6a3a22" stroke-width="3.6" stroke-linecap="round"/>` +
    `<path d="M-6 -34 C-6 -22 6 -22 6 -34 Z" fill="#ff8a9a"/><path d="M0 -34 L0 -28" stroke="#e06a7a" stroke-width="2" stroke-linecap="round"/>` +
    `<circle cx="-26" cy="-48" r="6.5" fill="#ff9a9a" opacity="0.55"/><circle cx="26" cy="-48" r="6.5" fill="#ff9a9a" opacity="0.55"/>` +
    // red scarf around neck, tails streaming left
    `<path d="M-26 -22 C-52 -34 -74 -28 -96 -42 C-82 -22 -62 -10 -26 -8 Z" fill="#e8484a"/>` +
    `<path d="M-28 -12 C-52 -8 -68 6 -88 6 C-70 18 -44 22 -24 10 Z" fill="#c9343a"/>` +
    `<path d="M-48 -22 C-64 -24 -78 -26 -90 -32 M-48 8 C-62 10 -74 8 -84 6" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round" opacity="0.85"/>` +
    `<path d="M-30 -24 C-8 -12 12 -12 32 -24 L30 -4 C10 8 -10 8 -30 -6 Z" fill="#e8484a"/>` +
    `<path d="M-26 -12 C-8 -2 10 -2 28 -12" fill="none" stroke="#ffd166" stroke-width="4.5" stroke-linecap="round" opacity="0.9"/>` +
    `<circle cx="-30" cy="-14" r="10" fill="#c9343a"/>` +
    // paws on the rim
    `<ellipse cx="-28" cy="8" rx="15" ry="11" fill="${furG}" transform="rotate(-18 -28 8)"/>` +
    `<ellipse cx="28" cy="8" rx="15" ry="11" fill="${furG}" transform="rotate(18 28 8)"/>` +
    `<path d="M-34 6 L-34 12 M-27 4 L-27 11 M-20 6 L-20 12 M34 6 L34 12 M27 4 L27 11 M20 6 L20 12" stroke="#b8743a" stroke-width="2.4" stroke-linecap="round"/>` +
    `</g>`;
  s.add(rk);

  // glowing sparks around the ship
  s.add(
    sparkle(422, 236, 11, "#fff3c4", 0.95), sparkle(468, 312, 8, "#ffd0e8", 0.9), sparkle(208, 168, 9, "#ffe6a8", 0.9),
    sparkle(116, 470, 8, "#bfe6ff", 0.9), star5(478, 452, 9, "#ffe6a8", 0.9), star5(156, 300, 8, "#ffd0e8", 0.9),
    star5(372, 130, 9, "#ffffff", 0.9), sparkle(532, 500, 8, "#fff3c4", 0.85), sparkle(48, 570, 8, "#ffd0e8", 0.85),
  );

  // foreground asteroid + clouds
  s.add(
    ridge([[600, 704], [540, 692], [486, 720], [452, 768], [430, 820]], "#221a54", 820, { tension: 0.35 }),
    ridge([[0, 752], [60, 738], [130, 764], [210, 800], [250, 820]], "#1a1446", 820, { tension: 0.35 }),
    `<ellipse cx="520" cy="742" rx="26" ry="12" fill="#342a70" opacity="0.9"/><ellipse cx="70" cy="786" rx="20" ry="9" fill="#2a2260" opacity="0.9"/>`,
    `<path d="M452 768 C486 722 536 698 590 702" fill="none" stroke="#8f7ae8" stroke-width="5" stroke-linecap="round" opacity="0.45"/>`,
    sparkle(506, 676, 9, "#fff3c4", 0.9), sparkle(98, 726, 8, "#ffd0e8", 0.85),
  );
  s.add(cloud(64, 150, 170, "#3a2a7a", 0.4), cloud(556, 640, 190, "#3a2a7a", 0.4));
  s.vignette(0.38, "#08051e");
}

/* ================================================================== */
/* 108 — The Lunar Lighthouse                                          */
/* ================================================================== */

export function card108(s: Scene): void {
  const bg = s.lin([
    [0, "#070c2c"],
    [0.34, "#122256"],
    [0.66, "#262a6e"],
    [0.86, "#3a2f78"],
    [1, "#181a4a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="430" cy="300" rx="230" ry="130" fill="#4f7ae8" opacity="0.24" filter="${neb}" transform="rotate(-24 430 300)"/>`,
    `<ellipse cx="120" cy="180" rx="170" ry="120" fill="#b05ce8" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="300" cy="420" rx="190" ry="110" fill="#ffb86b" opacity="0.14" filter="${neb}"/>`,
  );
  s.add(starfield(1081, 95, [0, 0, 600, 600], ["#ffffff", "#fff0d0", "#cfe6ff", "#ffd8ec"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6.5, oMax: 0.95 }));
  // milky dust band
  s.add(
    `<path d="M-20 240 C140 190 300 150 620 60 L620 130 C320 220 150 260 -20 310 Z" fill="${s.linAt([[0, "#8fb8ff", 0], [0.5, "#8fb8ff", 0.15], [1, "#8fb8ff", 0]], 0, 260, 600, 80)}" filter="${s.blur(14)}"/>`,
  );
  // ringed planet top-left, tiny crescent right
  s.add(ringedPlanet(s, 78, 118, 30, "#d8c8ff", "#9a7ae8", "#5a3aa8", "#ffe6a8", 18, 0.2));
  s.add(crescent(540, 86, 26, "#fff3d0", 200, 0.92), s.halo(540, 86, 56, "#ffe9b8", 0.35, 0.4));

  // THE SWEEPING BEAM (behind ship, over sky)
  s.add(s.halo(182, 300, 190, "#ffd27a", 0.6, 0.34));
  const beamG = s.linAt([[0, "#fff0b0", 0.58], [0.45, "#ffd27a", 0.3], [1, "#ffb347", 0.02]], 190, 296, 630, 240);
  s.add(
    `<path d="M190 288 L640 78 L640 340 Z" fill="${beamG}" filter="${s.blur(7)}"/>`,
    `<path d="M194 284 L640 166 L640 268 Z" fill="${s.linAt([[0, "#fffbe0", 0.48], [1, "#ffe6a8", 0.04]], 194, 290, 640, 220)}" filter="${s.blur(4)}"/>`,
    `<path d="M190 288 L640 78 M190 300 L640 340" stroke="#fff3c4" stroke-width="2.4" opacity="0.35"/>`,
  );
  // glints inside beam
  s.add(dust(1082, 26, [230, 292], [580, 190], 80, ["#fff3c4", "#ffe08a", "#ffffff"], { rMax: 2.8, sparkle: 0.32, oMax: 0.9 }));

  // THE LUNAR SURFACE
  const moonG = s.linAt([[0, "#fff4e8"], [0.22, "#e6d6ff"], [0.55, "#b3a0e6"], [0.82, "#7466b8"], [1, "#4a4288"]], 300, 540, 300, 800);
  s.add(`<circle cx="300" cy="1300" r="736" fill="${moonG}"/>`);
  s.add(`<circle cx="300" cy="1300" r="736" fill="none" stroke="#fff6ff" stroke-width="8" opacity="0.55"/>`);
  // terminator shadow lower corners
  s.add(`<rect y="620" width="600" height="200" fill="${s.linAt([[0, "#1a1650", 0], [1, "#141040", 0.62]], 0, 620, 0, 800)}"/>`);
  // craters
  const crater = (cx: number, cy: number, rx: number, ry: number, op = 0.85) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#8f7ecb" opacity="${op * 0.5}"/>` +
    `<ellipse cx="${cx}" cy="${cy + 2}" rx="${rx * 0.86}" ry="${ry * 0.8}" fill="#6f60ad" opacity="${op * 0.42}"/>` +
    `<path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}" fill="none" stroke="#fff6ff" stroke-width="4" opacity="${op * 0.6}"/>` +
    `<path d="M${cx - rx * 0.82} ${cy + ry * 0.35} A${rx} ${ry} 0 0 0 ${cx + rx * 0.82} ${cy + ry * 0.35}" fill="none" stroke="#3a3278" stroke-width="4" opacity="${op * 0.45}"/>`;
  s.add(
    crater(470, 646, 82, 24), crater(106, 676, 62, 19), crater(372, 730, 56, 17), crater(540, 744, 48, 15),
    crater(226, 748, 44, 14), crater(58, 742, 36, 11), crater(300, 796, 70, 16, 0.7),
  );

  // lighthouse mound
  s.add(
    `<ellipse cx="180" cy="596" rx="104" ry="30" fill="#8a7ac8" opacity="0.85"/>`,
    `<ellipse cx="180" cy="592" rx="84" ry="22" fill="#b8a6ea" opacity="0.8"/>`,
    `<path d="M76 596 A104 30 0 0 1 284 596" fill="none" stroke="#fff6ff" stroke-width="5" opacity="0.6"/>`,
  );

  // THE LIGHTHOUSE
  s.add(s.halo(180, 300, 120, "#ffe08a", 0.55, 0.36));
  const towerShape = "M-44 0 L-27 -250 L27 -250 L44 0 Z";
  const towerClip = s.clipRaw(`<path d="${towerShape}"/>`);
  const coral = s.linAt([[0, "#ffb8a0"], [0.4, "#ff7a6b"], [1, "#c9425a"]], -44, 0, 44, 0);
  const cream = s.linAt([[0, "#fffdf4"], [0.45, "#fff0d8"], [1, "#d8b8c0"]], -44, 0, 44, 0);
  const glassG = s.linAt([[0, "#fffbe0"], [0.5, "#ffe08a"], [1, "#ffb347"]], -22, 0, 22, 0);
  s.add(
    `<g transform="translate(180 592)">` +
      // tower
      `<path d="${towerShape}" fill="${cream}"/>` +
      `<g clip-path="${towerClip}">` +
        `<rect x="-48" y="-250" width="96" height="40" fill="${coral}"/>` +
        `<rect x="-48" y="-170" width="96" height="42" fill="${coral}"/>` +
        `<rect x="-48" y="-88" width="96" height="42" fill="${coral}"/>` +
        `<path d="M-48 0 L-48 -250 L-22 -250 L-26 0 Z" fill="#ffffff" opacity="0.28"/>` +
        `<path d="M22 -250 L48 -250 L48 0 L26 0 Z" fill="#5a2a6a" opacity="0.24"/>` +
      `</g>` +
      `<path d="${towerShape}" fill="none" stroke="#ffe6d8" stroke-width="3" opacity="0.6"/>` +
      // door
      `<path d="M-15 0 L-15 -30 C-15 -44 15 -44 15 -30 L15 0 Z" fill="#3a2a6e"/>` +
      `<path d="M-10 0 L-10 -28 C-10 -37 10 -37 10 -28 L10 0 Z" fill="#ffd166"/>` +
      `<path d="M-10 -14 L10 -14 M0 -34 L0 0" stroke="#a8622a" stroke-width="3"/>` +
      `<circle cx="5" cy="-18" r="2.4" fill="#8a4a2a"/>` +
      // tower windows
      `<g fill="#ffe6a8" stroke="#c9425a" stroke-width="4">` +
        `<path d="M-9 -178 C-9 -190 9 -190 9 -178 L9 -160 L-9 -160 Z"/>` +
        `<path d="M-8 -102 C-8 -113 8 -113 8 -102 L8 -86 L-8 -86 Z"/>` +
      `</g>` +
      `<path d="M-5 -174 L-5 -162 M5 -174 L5 -162 M-4 -99 L-4 -88 M4 -99 L4 -88" stroke="#c9425a" stroke-width="2" opacity="0.7"/>` +
      // gallery balcony
      `<rect x="-44" y="-258" width="88" height="12" rx="4" fill="#c9425a"/>` +
      `<rect x="-46" y="-262" width="92" height="6" rx="3" fill="#ffb8a0"/>` +
      `<path d="M-40 -262 L-40 -284 M-26 -262 L-26 -286 M-12 -262 L-12 -287 M2 -262 L2 -287 M16 -262 L16 -287 M30 -262 L30 -286 M40 -262 L40 -284" stroke="#ffe6d8" stroke-width="3.4" stroke-linecap="round"/>` +
      `<path d="M-42 -284 L42 -284" stroke="#ffe6d8" stroke-width="4" stroke-linecap="round"/>` +
      // lantern room
      `<rect x="-23" y="-332" width="46" height="72" fill="${glassG}"/>` +
      `<path d="M-23 -332 L-23 -260 M-8 -332 L-8 -260 M8 -332 L-8 -260 M23 -332 L23 -260" stroke="#c9425a" stroke-width="4.5"/>` +
      `<circle cx="0" cy="-296" r="15" fill="#fffbe0" filter="${s.glow(8, 2)}"/>` +
      `<path d="M-23 -332 L-14 -344 L14 -344 L23 -332 Z" fill="#c9425a"/>` +
      // roof dome
      `<path d="M-32 -340 C-28 -372 28 -372 32 -340 Z" fill="${s.linAt([[0, "#ffb09a"], [0.5, "#f0605a"], [1, "#b5304a"]], -32, -340, 32, -372)}"/>` +
      `<path d="M-18 -356 C-10 -366 6 -368 16 -360" fill="none" stroke="#ffd8c8" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M0 -366 L0 -396" stroke="#ffe6a8" stroke-width="4.5" stroke-linecap="round"/>` +
      star5(0, -398, 11, "#ffe08a", 1) +
      `<circle cx="0" cy="-330" r="9" fill="#c9425a"/><circle cx="0" cy="-330" r="4.5" fill="#ffe6a8"/>` +
      `</g>`,
  );
  // light rays around lantern
  s.add(
    `<g transform="translate(180 296)" stroke="#fff3c4" stroke-linecap="round" opacity="0.7">` +
      `<path d="M-42 -26 L-62 -38 M-46 4 L-68 4 M-38 34 L-56 50 M40 -24 L58 -36" stroke-width="4"/>` +
      `</g>`,
    sparkle(180, 252, 10, "#fffbe0", 0.95), sparkle(126, 268, 8, "#ffe6a8", 0.9),
  );

  // TINY PASSING SHIP in the beam
  s.add(s.halo(470, 228, 120, "#ffe9b0", 0.55, 0.4));
  const sailG = s.linAt([[0, "#fffbe8"], [0.6, "#ffe9b8"], [1, "#f0c078"]], 440, 180, 520, 250);
  const sailS = s.linAt([[0, "#ffe6b8"], [1, "#d8945a"]], 430, 180, 466, 250);
  s.add(
    `<g transform="translate(468 232) rotate(-7) scale(0.92)">` +
      // starry wake
      `<path d="M-76 34 C-58 48 -22 52 8 46 M-64 44 C-42 58 -8 60 20 52" fill="none" stroke="#bfe6ff" stroke-width="4" stroke-linecap="round" opacity="0.7" stroke-dasharray="10 8"/>` +
      // hull
      `<path d="M-58 12 C-42 34 20 38 60 10 C44 32 14 44 -30 42 C-46 38 -56 28 -58 12 Z" fill="#8a4a3a"/>` +
      `<path d="M-54 18 C-38 32 20 34 56 14" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round" opacity="0.9"/>` +
      `<path d="M-56 10 C-30 22 28 22 58 8" fill="none" stroke="#fff3dc" stroke-width="5" stroke-linecap="round"/>` +
      // bowsprit + lantern
      `<path d="M58 8 L82 -4" stroke="#c9844a" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="78" cy="-4" r="14" fill="#ffe08a" opacity="0.45" filter="${s.blur(3)}"/>` +
      `<circle cx="78" cy="-4" r="7.5" fill="#fff3c4" filter="${s.glow(4, 2)}"/>` +
      // masts
      `<path d="M-4 18 L-4 -66 M-30 18 L-30 -44" stroke="#7a4226" stroke-width="6" stroke-linecap="round"/>` +
      // sails
      `<path d="M2 -60 C38 -50 44 -10 28 12 L4 10 Z" fill="${sailG}"/>` +
      `<path d="M2 -60 C-18 -52 -24 -14 -16 8 L2 10 Z" fill="${sailS}"/>` +
      `<path d="M-26 -40 C-46 -32 -50 -8 -44 8 L-28 9 Z" fill="${sailS}"/>` +
      `<path d="M-28 -40 C-38 -34 -42 -12 -38 6" fill="none" stroke="#fff3dc" stroke-width="3" opacity="0.6"/>` +
      `<path d="M2 -60 C16 -46 22 -18 18 8 M-9 -52 C-15 -30 -12 -6 -8 8" fill="none" stroke="#c9844a" stroke-width="2.6" opacity="0.55"/>` +
      // flag + portholes
      `<path d="M-4 -66 C8 -70 14 -66 20 -62 C12 -60 4 -58 -4 -58 Z" fill="#ff7a6b"/>` +
      `<circle cx="-30" cy="18" r="4" fill="#ffe6a8"/><circle cx="-12" cy="22" r="4" fill="#ffe6a8"/><circle cx="8" cy="22" r="4" fill="#ffe6a8"/>` +
      // wake stars
      star5(-72, 26, 5, "#ffe6a8", 0.9) + star5(-48, 40, 4, "#ffffff", 0.85) + star5(-88, 14, 4, "#bfe6ff", 0.85) +
      `</g>`,
  );

  // little glowing moon flowers foreground right
  for (const [fx, fy, fh, fl, col] of [
    [500, 742, 44, 8, "#fff0c8"],
    [552, 760, 56, -8, "#ffd0e4"],
    [438, 772, 34, 4, "#d8f0ff"],
  ] as const) {
    const tx = fx + fl;
    const ty = fy - fh;
    s.add(
      `<path d="M${fx} ${fy} Q${fx + fl * 0.4} ${fy - fh * 0.5} ${tx} ${ty}" fill="none" stroke="#4a4a98" stroke-width="4" stroke-linecap="round"/>`,
      leaf(tx, ty + 14, 20, -140, "#5a5aa8", "#9a9ae8"), leaf(tx, ty + 22, 20, -40, "#5a5aa8", "#9a9ae8"),
      s.halo(tx, ty, 32, col, 0.5, 0.4),
      flowerHead(tx, ty, 13, col, "#ffd166", 6, 12),
    );
  }
  s.add(grassTuft(30, 760, 34, "#2a2466"), grassTuft(268, 792, 36, "#262060"), grassTuft(596, 786, 38, "#262060"), sparkle(340, 612, 8, "#fff3c4", 0.9), sparkle(540, 560, 8, "#bfe6ff", 0.85));
  s.vignette(0.36, "#060822");
}

/* ================================================================== */
/* 109 — The Cosmic Campfire                                           */
/* ================================================================== */

function astroSit(
  s: Scene,
  x: number,
  y: number,
  sc: number,
  cHi: string,
  cMid: string,
  cLo: string,
  accent: string,
  armDir: number,
  opts: { hair?: string; skin?: string; mouthO?: boolean; helmetTint?: string } = {},
): string {
  const { hair = "#5a3a2c", skin = "#ffd7b5", mouthO = false } = opts;
  const suit = s.linAt([[0, cHi], [0.55, cMid], [1, cLo]], x - 40 * sc, y - 80 * sc, x + 40 * sc, y + 40 * sc);
  const bubble = s.linAt([[0, "#dff4ff", 0.36], [0.6, "#a8d8ff", 0.1], [1, "#e8f8ff", 0.3]], x - 40 * sc, y - 110 * sc, x + 40 * sc, y - 30 * sc);
  let g = `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">`;
  // tucked legs
  g +=
    `<ellipse cx="${f(armDir * -6)}" cy="42" rx="48" ry="20" fill="${cLo}"/><ellipse cx="${f(armDir * -6)}" cy="44" rx="34" ry="12" fill="${cMid}" opacity="0.8"/>` +
    `<ellipse cx="${f(armDir * 18)}" cy="52" rx="21" ry="12" fill="${accent}"/>`;
  // resting arm
  g +=
    `<path d="M${f(armDir * -24)} -12 C${f(armDir * -40)} 4 ${f(armDir * -38)} 24 ${f(armDir * -24)} 34" fill="none" stroke="${cLo}" stroke-width="17" stroke-linecap="round"/>` +
    `<circle cx="${f(armDir * -22)}" cy="36" r="10" fill="${accent}"/>`;
  // torso
  g +=
    `<path d="M-30 -24 C-34 -4 -32 20 -22 34 C-8 42 12 42 24 34 C34 20 34 -4 30 -24 Z" fill="${suit}"/>` +
    `<path d="M-20 -12 L-20 16" stroke="${accent}" stroke-width="5" stroke-linecap="round" opacity="0.9"/>` +
    `<rect x="-10" y="-6" width="28" height="22" rx="7" fill="#22284e"/><circle cx="-1" cy="2" r="4.2" fill="${accent}"/><circle cx="10" cy="2" r="4.2" fill="#ffd166"/>` +
    `<path d="M18 -22 C28 -14 32 0 34 12" fill="none" stroke="${cLo}" stroke-width="4" opacity="0.4"/>`;
  // arm toward the fire
  g +=
    `<path d="M${f(armDir * 26)} -14 C${f(armDir * 44)} -8 ${f(armDir * 58)} 2 ${f(armDir * 68)} 10" fill="none" stroke="${armDir > 0 ? cMid : cLo}" stroke-width="18" stroke-linecap="round"/>` +
    `<circle cx="${f(armDir * 70)}" cy="11" r="10" fill="${accent}"/>`;
  // collar
  g += `<ellipse cx="0" cy="-26" rx="34" ry="12" fill="${accent}"/><ellipse cx="0" cy="-29" rx="26" ry="8" fill="${cHi}"/>`;
  // bubble + head
  g +=
    `<circle cx="0" cy="-70" r="44" fill="${bubble}"/><circle cx="0" cy="-70" r="44" fill="none" stroke="#eaf6ff" stroke-width="3.6" opacity="0.9"/>` +
    `<circle cx="0" cy="-66" r="28" fill="${skin}"/>` +
    `<path d="M-28 -70 C-28 -98 28 -98 28 -70 C18 -82 4 -86 -6 -80 C-14 -86 -22 -82 -28 -70 Z" fill="${hair}"/>` +
    `<circle cx="-10" cy="-64" r="3.6" fill="#2a2340"/><circle cx="10" cy="-64" r="3.6" fill="#2a2340"/>` +
    `<circle cx="-8.8" cy="-65.4" r="1.2" fill="#fff"/><circle cx="11.2" cy="-65.4" r="1.2" fill="#fff"/>` +
    (mouthO
      ? `<ellipse cx="0" cy="-51" rx="6" ry="7" fill="#8a3a3a"/><ellipse cx="0" cy="-48" rx="3.6" ry="2.6" fill="#ff9a9a"/>`
      : `<path d="M-7 -54 Q0 -47 7 -54" fill="none" stroke="#8a3a3a" stroke-width="3.2" stroke-linecap="round"/>`) +
    `<circle cx="-18" cy="-54" r="5" fill="#ff9a9a" opacity="0.55"/><circle cx="18" cy="-54" r="5" fill="#ff9a9a" opacity="0.55"/>` +
    `<path d="M-30 -84 C-24 -98 -10 -104 2 -102" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.78"/>` +
    `<circle cx="32" cy="-54" r="4" fill="#ffffff" opacity="0.65"/>` +
    `</g>`;
  return g;
}

function marshmallow(x: number, y: number, rot: number, sc = 1, toasted = false): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    `<rect x="-9" y="-12" width="18" height="24" rx="7" fill="#fff6e4"/>` +
    `<rect x="-9" y="${toasted ? -12 : -12}" width="18" height="${toasted ? 7 : 4}" rx="3.5" fill="${toasted ? "#d98a3a" : "#ffe6b8"}"/>` +
    `<rect x="-6" y="6" width="12" height="4" rx="2" fill="#ffe0b0"/>` +
    `<path d="M-5 -5 L-5 2" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>` +
    `</g>`
  );
}

export function card109(s: Scene): void {
  const bg = s.lin([
    [0, "#060925"],
    [0.34, "#14144c"],
    [0.62, "#241a5e"],
    [0.84, "#2e1f5c"],
    [1, "#120f36"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="450" cy="220" rx="200" ry="140" fill="#5fd4e8" opacity="0.2" filter="${neb}"/>`,
    `<ellipse cx="120" cy="460" rx="180" ry="140" fill="#c05ce8" opacity="0.2" filter="${neb}"/>`,
    `<ellipse cx="300" cy="640" rx="240" ry="130" fill="#ff9f47" opacity="0.26" filter="${neb}"/>`,
  );
  s.add(starfield(1091, 100, [0, 0, 600, 640], ["#ffffff", "#ffe9c8", "#cfe6ff", "#ffd8ec"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6.5, oMax: 0.95 }));

  // Earth-like planet, upper left
  s.add(s.halo(114, 150, 130, "#6fb8ff", 0.5, 0.4));
  s.add(
    `<circle cx="114" cy="150" r="58" fill="${s.radAt([[0, "#8fe8ff"], [0.5, "#3f8fe0"], [0.85, "#2a4fb0"], [1, "#16256e"]], 96, 128, 82)}"/>` +
      `<path d="M84 122 C98 108 122 112 130 126 C142 132 140 150 124 152 C110 154 102 168 86 160 C74 152 74 134 84 122 Z" fill="#5fd48a" opacity="0.85"/>` +
      `<path d="M132 170 C146 162 166 166 168 180 C160 192 140 194 130 184 Z" fill="#5fd48a" opacity="0.8"/>` +
      `<path d="M70 168 C78 176 90 182 104 180" fill="none" stroke="#6fc88a" stroke-width="8" stroke-linecap="round" opacity="0.75"/>` +
      `<path d="M78 148 C100 132 132 130 152 144 M84 172 C104 186 136 186 158 172" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.5"/>` +
      `<circle cx="114" cy="150" r="58" fill="none" stroke="#bfe6ff" stroke-width="4" opacity="0.55"/>` +
      `<path d="M80 118 C90 98 110 90 128 92" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
  );
  // crescent moon upper right
  s.add(s.halo(524, 112, 70, "#ffe9b8", 0.42, 0.4), crescent(524, 112, 32, "#fff0c8", 200, 0.95));
  s.add(sparkle(300, 128, 10, "#fff3c4", 0.9), sparkle(430, 84, 8, "#bfe6ff", 0.9), star5(212, 210, 9, "#ffe6a8", 0.9), sparkle(70, 320, 8, "#ffd0e8", 0.85));

  // ground inside the dome
  s.add(
    ridge([[20, 704], [110, 656], [210, 638], [300, 632], [396, 638], [494, 660], [584, 704]], s.lin([[0, "#3f7a8a"], [0.35, "#2f5a6a"], [0.75, "#1e3852"], [1, "#10203a"]]), 820),
    ridge([[0, 760], [140, 728], [300, 740], [460, 724], [600, 754]], s.lin([[0, "#1c3250"], [1, "#0c1730"]]), 820),
  );
  // grass stroke highlights
  s.add(
    `<path d="M120 668 Q210 642 300 640 Q396 642 486 670" fill="none" stroke="#7fe0c8" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
  );

  // warm fire glow on ground
  s.add(s.halo(300, 648, 250, "#ffb347", 0.5, 0.4));

  // back astronaut (behind the fire)
  s.add(astroSit(s, 300, 512, 0.88, "#f0e8ff", "#b09cff", "#6a52d0", "#5fd4e8", 1, { hair: "#3a2a4a", skin: "#f0b088", mouthO: true }));

  // campfire: stone ring, logs, flames
  s.add(
    `<ellipse cx="300" cy="656" rx="92" ry="26" fill="#1a1438" opacity="0.55"/>`,
    `<g fill="#6a64a8">` +
      `<ellipse cx="224" cy="654" rx="17" ry="11"/><ellipse cx="252" cy="670" rx="18" ry="11"/><ellipse cx="300" cy="678" rx="19" ry="11"/>` +
      `<ellipse cx="348" cy="670" rx="18" ry="11"/><ellipse cx="376" cy="652" rx="17" ry="11"/>` +
      `</g>` +
      `<g fill="#9a94d8" opacity="0.7">` +
      `<ellipse cx="222" cy="650" rx="10" ry="5"/><ellipse cx="250" cy="665" rx="10" ry="5"/><ellipse cx="298" cy="673" rx="11" ry="5"/><ellipse cx="346" cy="665" rx="10" ry="5"/><ellipse cx="374" cy="648" rx="10" ry="5"/>` +
      `</g>`,
    // logs
    `<g stroke-linecap="round"><path d="M236 648 L372 670" stroke="#4a2a1a" stroke-width="20"/><path d="M366 644 L234 672" stroke="#3a2016" stroke-width="18"/>` +
      `<path d="M236 648 L372 670" stroke="#8a5230" stroke-width="5" opacity="0.7"/><ellipse cx="372" cy="670" rx="7" ry="10" fill="#c9844a" transform="rotate(10 372 670)"/><ellipse cx="234" cy="672" rx="7" ry="9" fill="#c9844a" transform="rotate(-12 234 672)"/></g>`,
  );
  s.add(s.halo(300, 584, 150, "#ffd166", 0.6, 0.38));
  s.add(flame(300, 650, 136, 178, "#ff6a3c", "#ffb347", "#fff3c4"));
  s.add(flame(258, 650, 54, 88, "#ff8a3c", "#ffd166", "#fff6d0"), flame(342, 650, 54, 92, "#ff8a3c", "#ffd166", "#fff6d0"));
  // embers
  s.add(dust(1092, 34, [300, 560], [290, 360], 90, ["#ffe08a", "#ffb347", "#fff3c4", "#ff8a5c"], { rMax: 2.8, sparkle: 0.3, oMin: 0.35, oMax: 0.95 }));

  // left & right astronauts
  s.add(astroSit(s, 166, 600, 0.96, "#d8fff4", "#5fd4c0", "#1f8a8a", "#ffd166", 1, { hair: "#7a3a2a", skin: "#ffd7b5" }));
  s.add(astroSit(s, 434, 600, 0.96, "#ffe6d8", "#ff9a6b", "#c8543a", "#ffe08a", -1, { hair: "#2a2440", skin: "#c98a64", mouthO: true }));
  // roasting sticks and marshmallows
  s.add(
    strokePath("M231 610 L286 564", "#d8b888", 4.5),
    strokePath("M369 610 L320 576", "#d8b888", 4.5),
    strokePath("M332 536 L306 580", "#d8b888", 4.5),
    marshmallow(288, 562, 32, 1, true),
    marshmallow(317, 574, -38, 1, false),
    marshmallow(304, 584, 22, 0.95, true),
  );

  // a little thermos and mugs on the ground
  s.add(
    `<g transform="translate(122 664) rotate(-8)">` +
      `<rect x="-11" y="-34" width="22" height="34" rx="7" fill="#5fd4e8"/><rect x="-10" y="-42" width="20" height="10" rx="4" fill="#ff8a5c"/><rect x="-11" y="-22" width="22" height="7" fill="#fff3dc"/>` +
      `</g>`,
    `<g transform="translate(478 668)">` +
      `<rect x="-13" y="-22" width="26" height="24" rx="6" fill="#ffd166"/><path d="M13 -16 C24 -16 24 -2 13 -4" fill="none" stroke="#ffd166" stroke-width="5"/><ellipse cx="0" cy="-21" rx="11" ry="4" fill="#8a5228"/><path d="M-4 -34 C-8 -42 4 -46 0 -54 M6 -34 C2 -42 12 -46 8 -54" fill="none" stroke="#fff6e0" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
      `</g>`,
  );

  // GLASS DOME (rim + highlights over the scene)
  const domePath = "M44 700 C22 340 146 82 300 82 C454 82 578 340 556 700";
  s.add(
    `<path d="${domePath} Z" fill="${s.linAt([[0, "#bfe6ff", 0.08], [0.5, "#8fd8ff", 0.02], [1, "#bfe6ff", 0.1]], 80, 100, 520, 700)}"/>`,
    `<path d="${domePath}" fill="none" stroke="#d8f4ff" stroke-width="12" opacity="0.75"/>`,
    `<path d="${domePath}" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.85"/>`,
    `<path d="M92 560 C78 400 128 232 226 142" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.45"/>`,
    `<path d="M116 610 C106 520 120 440 146 372" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.35"/>`,
    `<path d="M508 560 C520 460 504 356 462 262" fill="none" stroke="#bfe6ff" stroke-width="7" stroke-linecap="round" opacity="0.32"/>`,
    `<path d="M168 182 C196 150 234 128 274 118" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.55"/>`,
    // dome base rim
    `<path d="M36 700 C130 740 470 740 564 700 L568 730 C470 772 130 772 32 730 Z" fill="${s.linAt([[0, "#8f9ae8"], [0.5, "#c8d4ff"], [1, "#5a64b0"]], 0, 700, 0, 770)}"/>`,
    `<path d="M44 706 C140 744 460 744 556 706" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.6"/>`,
    `<circle cx="92" cy="722" r="6" fill="#5a64b0"/><circle cx="196" cy="742" r="6" fill="#5a64b0"/><circle cx="300" cy="748" r="6" fill="#5a64b0"/><circle cx="404" cy="742" r="6" fill="#5a64b0"/><circle cx="508" cy="722" r="6" fill="#5a64b0"/>`,
  );

  // foreground grass & rocks at the base
  s.add(
    grassTuft(70, 772, 42, "#12243e"), grassTuft(148, 780, 36, "#12243e"), grassTuft(492, 782, 40, "#12243e"), grassTuft(560, 772, 44, "#12243e"),
    grassTuft(250, 796, 34, "#0e1c34"), grassTuft(380, 794, 34, "#0e1c34"),
    `<ellipse cx="426" cy="764" rx="22" ry="9" fill="#3a4a88"/><ellipse cx="430" cy="761" rx="13" ry="5" fill="#6a7ac0"/>`,
    `<ellipse cx="118" cy="758" rx="16" ry="7" fill="#3a4a88"/>`,
    sparkle(112, 588, 8, "#fff3c4", 0.9), sparkle(486, 566, 8, "#bfe6ff", 0.85), sparkle(472, 372, 7, "#ffe6a8", 0.8),
  );
  // tiny reflections on dome
  s.add(star5(160, 332, 7, "#fff3c4", 0.9), star5(448, 468, 7, "#ffd0e8", 0.85));
  s.vignette(0.36, "#05061c");
}

/* ================================================================== */
/* 110 — The Shooting Star Express                                     */
/* ================================================================== */

export function card110(s: Scene): void {
  const bg = s.lin([
    [0, "#070b30"],
    [0.28, "#181c60"],
    [0.56, "#35257a"],
    [0.8, "#5a2d78"],
    [1, "#2a1b54"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="470" cy="180" rx="210" ry="160" fill="#ffb347" opacity="0.3" filter="${neb}"/>`,
    `<ellipse cx="140" cy="420" rx="190" ry="150" fill="#5fd4e8" opacity="0.18" filter="${neb}"/>`,
    `<ellipse cx="380" cy="640" rx="230" ry="130" fill="#ff8fab" opacity="0.22" filter="${neb}"/>`,
  );
  s.add(starfield(1101, 100, [0, 0, 600, 700], ["#ffffff", "#ffe9c8", "#ffd0e8", "#cfe6ff"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6.5, oMax: 0.95 }));

  // crescent moon upper left
  s.add(s.halo(86, 116, 100, "#ffe9b8", 0.45, 0.4), crescent(86, 116, 34, "#fff3d0", 200, 0.95));
  s.add(cloud(140, 168, 150, "#3e3184", 0.55), cloud(72, 214, 110, "#46388c", 0.42));
  s.add(sparkle(196, 96, 8, "#fff3c4", 0.9), star5(300, 70, 8, "#ffd0e8", 0.85));

  // THE SHOOTING STAR (head upper right)
  s.add(s.halo(478, 154, 200, "#ffe08a", 0.62, 0.32));
  s.add(
    `<g transform="translate(478 154)">` +
      [0, 45, 90, 135, 180, 225, 270, 315]
        .map((a) => `<path d="M0 -44 L0 -82" stroke="${a % 90 === 0 ? "#fff3c4" : "#ffd166"}" stroke-width="${a % 90 === 0 ? 5 : 3.4}" stroke-linecap="round" opacity="${a % 90 === 0 ? 0.85 : 0.6}" transform="rotate(${a})"/>`)
        .join("") +
      star5(0, 0, 46, "#ffd166", 1, -90, 0.44) +
      star5(0, 0, 30, "#fff3c4", 1, -90, 0.48) +
      `<circle r="11" fill="#ffffff" filter="${s.glow(5, 2)}"/>` +
      `</g>`,
  );
  s.add(sparkle(420, 96, 11, "#fff3c4", 0.95), sparkle(548, 214, 10, "#ffe6a8", 0.9), sparkle(392, 196, 8, "#ffffff", 0.9));

  // THE STARDUST TRAIL (a swooping ribbon from lower-left up to the star)
  const trail = "M30 706 C100 700 130 682 200 660 C280 640 350 600 392 500 C432 404 420 250 480 152";
  const trailG = s.linAt(
    [
      [0, "#7c6ae8", 0.15],
      [0.25, "#b388ff", 0.75],
      [0.55, "#ff8fab", 0.9],
      [0.8, "#ffd166", 0.95],
      [1, "#fff6d8", 0.98],
    ],
    30,
    706,
    480,
    152,
  );
  s.add(s.halo(250, 520, 270, "#ffb3c8", 0.3, 0.45));
  s.add(
    `<path d="${trail}" fill="none" stroke="${trailG}" stroke-width="76" stroke-linecap="round" opacity="0.42" filter="${s.blur(11)}"/>`,
    `<path d="${trail}" fill="none" stroke="${trailG}" stroke-width="36" stroke-linecap="round" opacity="0.92"/>`,
    `<path d="${trail}" fill="none" stroke="#fffbe8" stroke-width="8" stroke-linecap="round" stroke-dasharray="86 40" opacity="0.9"/>`,
    `<path d="M46 698 C108 686 142 670 202 650 C276 630 344 590 384 494 C422 398 414 252 468 164" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 22" opacity="0.7"/>`,
  );
  // sparkles sampled along the trail curves
  const segs: Array<[Pt, Pt, Pt, Pt]> = [
    [[30, 706], [100, 700], [130, 682], [200, 660]],
    [[200, 660], [280, 640], [350, 600], [392, 500]],
    [[392, 500], [432, 404], [420, 250], [480, 152]],
  ];
  const rand = rng(1102);
  const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ];
  };
  for (let i = 0; i < 46; i++) {
    const sg = segs[Math.floor(rand() * 3) % 3];
    const t = rand();
    const [px, py] = bez(sg[0], sg[1], sg[2], sg[3], t);
    const off = (rand() - 0.5) * 64;
    const col = ["#fff3c4", "#ffffff", "#ffd0e8", "#ffb8e6", "#bfe6ff"][Math.floor(rand() * 5) % 5];
    const x = px + off * 0.6;
    const y = py + off * 0.8;
    if (i % 3 === 0) s.add(sparkle(x, y, 4 + rand() * 6, col, 0.5 + rand() * 0.5, rand() * 45));
    else s.add(dot(x, y, 1.2 + rand() * 2.4, col, 0.45 + rand() * 0.5));
  }

  // CHILD ON THE STAR-WHEEL BICYCLE
  s.add(s.halo(232, 540, 155, "#ffd0a8", 0.34, 0.45));
  const starWheel = (wx: number, wy: number, rot: number) =>
    `<g transform="translate(${wx} ${wy}) rotate(${rot})">` +
    `<circle r="46" fill="#ffd166" opacity="0.4" filter="${s.blur(4)}"/>` +
    star5(0, 0, 44, "#ffd166", 1, 0, 0.5) +
    star5(0, 0, 34, "#fff0b8", 1, 0, 0.5) +
    `<circle r="22" fill="#2a1f5e"/><circle r="22" fill="none" stroke="#ffb347" stroke-width="5"/>` +
    `<circle r="7" fill="#ff8fab"/>` +
    [0, 72, 144, 216, 288].map((a) => `<path d="M0 0 L0 -21" stroke="#ffe6a8" stroke-width="3.4" stroke-linecap="round" transform="rotate(${a})"/>`).join("") +
    `</g>`;
  let bike = `<g transform="translate(206 568) rotate(-17) scale(1.06)">`;
  bike += starWheel(-68, 46, 8) + starWheel(68, 46, 26);
  // frame
  bike +=
    `<g fill="none" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M-68 46 L0 48 L-26 -22" stroke="#1f8a9a" stroke-width="9"/>` +
    `<path d="M-26 -22 L44 -24 L0 48" stroke="#3fc4d8" stroke-width="11"/>` +
    `<path d="M44 -24 L68 46" stroke="#3fc4d8" stroke-width="11"/>` +
    `<path d="M68 46 C60 20 52 2 44 -22" stroke="#2fb8c8" stroke-width="9"/>` +
    `<path d="M44 -24 L42 -56" stroke="#bfe6ff" stroke-width="9"/>` +
    `<path d="M28 -56 C40 -62 52 -62 62 -56" stroke="#ff8fab" stroke-width="9"/>` +
    `<path d="M28 -56 L22 -53 M62 -56 L67 -52" stroke="#2a2444" stroke-width="11"/>` +
    `</g>` +
    `<circle cx="0" cy="48" r="13" fill="#ffd166"/><circle cx="0" cy="48" r="5.5" fill="#2a2444"/>` +
    `<path d="M0 48 L-12 60 M-12 60 L-22 60" stroke="#2a2444" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M-44 -28 C-32 -36 -14 -36 -2 -30 L-6 -18 C-18 -24 -32 -24 -42 -18 Z" fill="#5a3a8a"/>`;
  // child
  bike +=
    // far leg (darker), reaching far pedal
    `<path d="M-18 -28 C0 -14 14 4 14 30" fill="none" stroke="#1f5f7e" stroke-width="15" stroke-linecap="round"/>` +
    `<ellipse cx="12" cy="40" rx="14" ry="8" fill="#2a2040" transform="rotate(8 12 40)"/>` +
    // torso (coral jacket, leaning forward)
    `<path d="M-34 -30 C-32 -52 -14 -70 8 -78 C24 -76 32 -60 28 -42 C22 -24 2 -12 -20 -14 C-30 -18 -36 -24 -34 -30 Z" fill="${s.linAt([[0, "#ffb890"], [0.45, "#ff8a5c"], [1, "#d85a44"]], -34, -24, 26, -74)}"/>` +
    `<path d="M-22 -24 C-14 -42 0 -58 14 -68" fill="none" stroke="#ffe0c8" stroke-width="6" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M4 -24 L22 -36" stroke="#ffd166" stroke-width="5" stroke-linecap="round" opacity="0.9"/>` +
    // near leg, bent on pedal
    `<path d="M-16 -24 C6 -18 16 -2 4 24 L-8 58" fill="none" stroke="#2f9ab8" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<ellipse cx="-9" cy="62" rx="16" ry="9" fill="#33283f" transform="rotate(12 -9 62)"/>` +
    // scarf streaming behind in the wind
    `<path d="M14 -80 C-6 -92 -34 -82 -62 -92 C-50 -76 -24 -68 6 -68 Z" fill="#ffd166"/>` +
    `<path d="M12 -72 C-8 -70 -28 -60 -50 -50 C-32 -50 -8 -56 12 -64 Z" fill="#ffb347"/>` +
    `<path d="M-14 -82 L-24 -74 M-34 -86 L-46 -78" stroke="#ff8a5c" stroke-width="3.6" stroke-linecap="round"/>` +
    // head, facing right
    `<circle cx="28" cy="-96" r="20" fill="#ffd7b5"/>` +
    `<path d="M8 -100 C6 -120 36 -126 48 -108 C38 -112 24 -112 16 -100 Z" fill="#6a4028"/>` +
    `<circle cx="10" cy="-94" r="7.5" fill="#6a4028"/>` +
    `<path d="M34 -116 C42 -124 52 -122 56 -114" fill="none" stroke="#6a4028" stroke-width="6.5" stroke-linecap="round"/>` +
    `<circle cx="36" cy="-96" r="3.4" fill="#2a2030"/><circle cx="37" cy="-97.4" r="1.1" fill="#fff"/>` +
    `<path d="M32 -86 Q38 -80 45 -86" fill="none" stroke="#a04a3a" stroke-width="3.2" stroke-linecap="round"/>` +
    `<circle cx="43" cy="-88" r="5" fill="#ff9a9a" opacity="0.6"/>` +
    `<path d="M50 -92 C54 -92 56 -88 53 -85" fill="none" stroke="#e0a882" stroke-width="3" stroke-linecap="round"/>` +
    star5(4, -66, 6, "#fff3c4", 0.95) +
    // near arm holding the handlebar
    `<path d="M8 -68 C22 -64 34 -60 44 -56" fill="none" stroke="#f07a50" stroke-width="13" stroke-linecap="round"/>` +
    `<circle cx="46" cy="-56" r="7" fill="#ffd7b5"/>` +
    // far arm stretched forward toward the star
    `<path d="M22 -72 C38 -76 52 -82 64 -90" fill="none" stroke="#ff8a5c" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="66" cy="-91" r="7.5" fill="#ffd7b5"/>` +
    `<path d="M66 -91 L76 -96 M66 -91 L74 -86" stroke="#ffd7b5" stroke-width="4" stroke-linecap="round"/>`;
  bike += `</g>`;
  s.add(bike);
  // wish sparkles from reaching hand toward the star
  s.add(
    dust(1103, 22, [250, 448], [446, 190], 36, ["#fff3c4", "#ffd0e8", "#ffffff"], { rMax: 2.6, sparkle: 0.4, oMax: 0.95 }),
    sparkle(252, 442, 10, "#fff3c4", 0.95), sparkle(322, 346, 8, "#ffffff", 0.9), star5(396, 258, 8, "#ffe6a8", 0.9),
    sparkle(294, 392, 7, "#ffd0e8", 0.85),
  );

  // foreground clouds
  s.add(
    cloudBank(736, 24, 200, s.lin([[0, "#3d2c80"], [1, "#1e1752"]]), 0.4, 820, 0.95),
    cloudBank(778, 26, 170, "#181344", 2.0, 820, 1),
    cloud(66, 736, 200, "#4a368c", 0.8), cloud(524, 720, 220, "#453484", 0.75),
  );
  s.add(starfield(1104, 14, [20, 690, 580, 790], ["#ffe6a8", "#ffffff", "#ffd0e8"], { rMax: 2.4, sparkle: 0.35, sparkleR: 8, oMax: 0.9 }));
  s.vignette(0.38, "#07061f");
}

/* ================================================================== */
/* 111 — The Asteroid Arcade                                           */
/* ================================================================== */

function bot(
  x: number,
  y: number,
  sc: number,
  bodyFill: string,
  cMid: string,
  cLo: string,
  cHi: string,
  eye: string,
  accent: string,
  visor: string,
  pose = 0,
  rot = 0,
): string {
  let arms = "";
  const arm = (d: string, hx: number, hy: number) =>
    `<path d="${d}" fill="none" stroke="${cLo}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="8.5" fill="${accent}"/>`;
  if (pose === 0) {
    arms = arm("M-40 -78 C-54 -68 -60 -54 -62 -42", -62, -40) + arm("M40 -78 C54 -68 60 -54 62 -42", 62, -40);
  } else if (pose === 1) {
    arms = arm("M-40 -78 C-54 -68 -58 -52 -60 -40", -60, -39) + arm("M40 -78 C54 -90 62 -108 64 -124", 64, -126);
  } else if (pose === 2) {
    arms = arm("M-40 -78 C-54 -92 -62 -108 -64 -120", -64, -122) + arm("M40 -78 C54 -92 62 -108 64 -120", 64, -122);
  } else {
    arms = arm("M-40 -80 C-54 -86 -62 -94 -68 -101", -68, -102) + arm("M40 -78 C52 -72 58 -62 58 -50", 58, -48);
  }
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    `<rect x="-26" y="-28" width="18" height="28" rx="8" fill="${cLo}"/><rect x="8" y="-28" width="18" height="28" rx="8" fill="${cLo}"/>` +
    `<ellipse cx="-17" cy="-1" rx="15" ry="7" fill="${cMid}"/><ellipse cx="17" cy="-1" rx="15" ry="7" fill="${cMid}"/>` +
    arms +
    `<rect x="-44" y="-100" width="88" height="80" rx="30" fill="${bodyFill}"/>` +
    `<path d="M-32 -92 C-18 -98 18 -98 32 -92" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.5"/>` +
    `<rect x="-22" y="-78" width="44" height="34" rx="10" fill="${visor}" opacity="0.85"/>` +
    `<circle cx="-8" cy="-64" r="4.5" fill="${accent}"/><circle cx="8" cy="-64" r="4.5" fill="#ffd166"/>` +
    `<rect x="-14" y="-56" width="28" height="5" rx="2.5" fill="${cHi}" opacity="0.7"/>` +
    `<rect x="-12" y="-110" width="24" height="14" rx="6" fill="${cLo}"/>` +
    `<rect x="-38" y="-164" width="76" height="58" rx="24" fill="${cMid}"/>` +
    `<path d="M-28 -157 C-16 -162 16 -162 28 -157" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.5"/>` +
    `<rect x="-28" y="-152" width="56" height="34" rx="14" fill="${visor}"/>` +
    (pose === 2
      ? `<path d="M-16 -138 Q-10 -146 -4 -138 M4 -138 Q10 -146 16 -138" fill="none" stroke="${eye}" stroke-width="5" stroke-linecap="round"/>`
      : `<circle cx="-11" cy="-136" r="6" fill="${eye}"/><circle cx="11" cy="-136" r="6" fill="${eye}"/><circle cx="-9" cy="-138" r="2" fill="#fff"/><circle cx="13" cy="-138" r="2" fill="#fff"/>`) +
    `<path d="M-6 -126 Q0 -121 6 -126" fill="none" stroke="${eye}" stroke-width="3.4" stroke-linecap="round" opacity="0.9"/>` +
    `<circle cx="-24" cy="-122" r="5" fill="#ff9a9a" opacity="0.5"/><circle cx="24" cy="-122" r="5" fill="#ff9a9a" opacity="0.5"/>` +
    `<path d="M0 -164 C2 -178 -4 -188 2 -196" fill="none" stroke="${cLo}" stroke-width="6" stroke-linecap="round"/><circle cx="3" cy="-198" r="8" fill="${accent}"/><circle cx="0.6" cy="-200" r="3" fill="#fff" opacity="0.6"/>` +
    `<circle cx="-40" cy="-136" r="9" fill="${cHi}"/><circle cx="40" cy="-136" r="9" fill="${cHi}"/>` +
    `</g>`
  );
}

export function card111(s: Scene): void {
  const bg = s.lin([
    [0, "#090624"],
    [0.35, "#1c0e48"],
    [0.68, "#281464"],
    [0.88, "#1a1150"],
    [1, "#0c0a2c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="120" cy="200" rx="200" ry="140" fill="#ff4fd8" opacity="0.26" filter="${neb}"/>`,
    `<ellipse cx="490" cy="300" rx="190" ry="150" fill="#2fd4f0" opacity="0.24" filter="${neb}"/>`,
    `<ellipse cx="300" cy="660" rx="250" ry="130" fill="#7c4fe8" opacity="0.3" filter="${neb}"/>`,
  );
  s.add(starfield(1111, 85, [0, 0, 600, 700], ["#ffffff", "#7fe8ff", "#ff9fe8", "#ffe08a", "#c8b4ff"], { rMax: 1.9, sparkle: 0.28, sparkleR: 6.5, oMax: 0.95 }));
  // pixel star clusters ("scoreboards")
  const pixelStar = (px: number, py: number, cell: number, fill: string, glow: string) => {
    const pts: Pt[] = [
      [0, -2], [0, -1], [0, 0], [-1, -1], [1, -1], [-2, 0], [2, 0], [-1, 1], [1, 1], [0, 2],
    ];
    let g = s.halo(px, py, 44, glow, 0.45, 0.4);
    for (const [dx, dy] of pts) g += `<rect x="${f(px + dx * cell - cell * 0.45)}" y="${f(py + dy * cell - cell * 0.45)}" width="${f(cell * 0.9)}" height="${f(cell * 0.9)}" rx="${f(cell * 0.16)}" fill="${fill}"/>`;
    return g;
  };
  s.add(
    pixelStar(88, 92, 7, "#ffe08a", "#ffb347"), pixelStar(120, 120, 5, "#7fe8ff", "#2fd4f0"), pixelStar(56, 128, 4, "#ff9fe8", "#ff4fd8"),
    pixelStar(510, 100, 7, "#ff9fe8", "#ff4fd8"), pixelStar(478, 128, 5, "#ffe08a", "#ffb347"), pixelStar(544, 138, 4, "#7fe8ff", "#2fd4f0"),
    pixelStar(300, 62, 5, "#ffffff", "#c8b4ff"),
  );
  // little plus-shaped neon sparks
  s.add(
    sparkle(200, 130, 9, "#7fe8ff", 0.9), sparkle(396, 150, 9, "#ff9fe8", 0.9), sparkle(250, 220, 8, "#ffe08a", 0.85),
    sparkle(350, 280, 8, "#7fe8ff", 0.85), sparkle(70, 360, 8, "#ff9fe8", 0.85), sparkle(540, 400, 9, "#ffe08a", 0.85),
  );

  // distant floating asteroids
  const miniRock = (x: number, y: number, r: number, rot: number) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">` +
    `<path d="M${-r} 0 C${-r * 0.9} ${-r * 0.8} ${-r * 0.2} ${-r} ${r * 0.3} ${-r * 0.84} C${r * 0.9} ${-r * 0.6} ${r * 1.1} ${-r * 0.1} ${r * 0.8} ${r * 0.5} C${r * 0.4} ${r * 0.92} ${-r * 0.4} ${r * 0.86} ${-r * 0.84} ${r * 0.4} Z" fill="${s.linAt([[0, "#8f7ad8"], [1, "#3f2f80"]], -r, -r, r, r)}"/>` +
    `<ellipse cx="${-r * 0.2}" cy="${-r * 0.1}" rx="${r * 0.25}" ry="${r * 0.16}" fill="#3a2a78" opacity="0.6"/>` +
    `<path d="M${-r * 0.6} ${-r * 0.3} C${-r * 0.3} ${-r * 0.7} ${r * 0.1} ${-r * 0.8} ${r * 0.4} ${-r * 0.66}" fill="none" stroke="#c8b4ff" stroke-width="3" stroke-linecap="round" opacity="0.5"/>` +
    `</g>`;
  s.add(miniRock(74, 262, 28, -14), miniRock(532, 248, 24, 18), miniRock(556, 606, 30, -8), miniRock(54, 566, 20, 20));

  // string light poles + wire
  s.add(
    `<path d="M88 586 L92 412 M512 592 L508 402" stroke="#7f8ad8" stroke-width="8" stroke-linecap="round"/>` +
      `<circle cx="92" cy="408" r="8" fill="#ffd166"/><circle cx="508" cy="398" r="8" fill="#ff9fe8"/>`,
  );
  const wirePts: Pt[] = [[92, 420], [162, 468], [238, 494], [316, 498], [392, 488], [458, 462], [508, 412]];
  s.add(strokePath(smoothPath(wirePts, 0.5), "#3a2f78", 4, 'opacity="0.9"'));
  const bulbCols = ["#ffe08a", "#ff8fd8", "#7fe8ff", "#ffb347", "#ffe08a", "#c8a4ff", "#7fe8ff", "#ff8fd8", "#ffe08a"];
  wirePts.slice(0, 7).forEach((p, i) => {
    s.add(
      s.halo(p[0], p[1] + 16, 26, bulbCols[i], 0.55, 0.4),
      `<path d="M${f(p[0])} ${f(p[1] + 2)} L${f(p[0])} ${f(p[1] + 10)}" stroke="#ffe6a8" stroke-width="3"/>` +
        `<ellipse cx="${f(p[0])}" cy="${f(p[1] + 17)}" rx="7.5" ry="10" fill="${bulbCols[i]}"/><circle cx="${f(p[0] - 2)}" cy="${f(p[1] + 14)}" r="2.4" fill="#ffffff" opacity="0.8"/>`,
    );
  });
  s.add(
    // extra swag between poles
    `<path d="M92 424 C200 520 404 522 508 414" fill="none" stroke="#2e2468" stroke-width="3.4" opacity="0.8"/>`,
    `<path d="M162 470 L174 490 L150 488 Z" fill="#ff8fd8" opacity="0.9"/><path d="M270 500 L282 520 L258 518 Z" fill="#7fe8ff" opacity="0.9"/><path d="M370 490 L382 510 L358 508 Z" fill="#ffe08a" opacity="0.9"/><path d="M440 472 L452 490 L430 490 Z" fill="#ff8fab" opacity="0.9"/>`,
  );

  // MAIN FLOATING ASTEROID
  s.add(s.halo(300, 640, 260, "#7c4fe8", 0.36, 0.45));
  const rockG = s.linAt([[0, "#a898f0"], [0.28, "#6f5cb8"], [0.6, "#463684"], [0.85, "#2a2058"], [1, "#181238"]], 180, 556, 420, 790);
  s.add(
    `<path d="M88 606 C126 562 206 566 300 574 C392 566 468 560 512 604 C528 652 478 706 424 738 C382 764 332 784 300 790 C264 784 210 760 166 730 C114 696 76 652 88 606 Z" fill="${rockG}"/>`,
    `<path d="M94 608 C130 568 208 570 300 578 C392 570 464 566 506 606" fill="none" stroke="#d8ccff" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`,
    // rock craters and facets
    `<ellipse cx="188" cy="656" rx="38" ry="16" fill="#33286e" opacity="0.75"/><path d="M152 652 A38 16 0 0 1 224 650" fill="none" stroke="#8f7ad8" stroke-width="4" opacity="0.6"/>`,
    `<ellipse cx="420" cy="682" rx="34" ry="14" fill="#2c2264" opacity="0.7"/><path d="M388 678 A34 14 0 0 1 452 676" fill="none" stroke="#8f7ad8" stroke-width="4" opacity="0.55"/>`,
    `<ellipse cx="320" cy="744" rx="46" ry="15" fill="#241c56" opacity="0.7"/>`,
    `<path d="M330 620 L346 664 L322 690 L300 650 Z" fill="#5fd4e8" opacity="0.4"/><path d="M340 654 L394 700 L372 714 L328 678 Z" fill="#ff8fd8" opacity="0.32"/>`,
    `<path d="M262 700 L236 742" stroke="#7fe8ff" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    // glowing crystals poking out underneath
    `<path d="M246 780 L232 812 L252 804 L262 786 Z" fill="#5fd4e8" opacity="0.8"/><path d="M366 776 L390 806 L372 800 L356 784 Z" fill="#ff8fd8" opacity="0.8"/>`,
  );

  // ARCADE CABINET
  const cabBody = s.linAt([[0, "#8a4ae0"], [0.45, "#6a35c0"], [1, "#3c1c80"]], -64, -110, 64, 104);
  const screenG = s.radAt([[0, "#5fe8ff"], [0.45, "#3a7ae8"], [0.82, "#5a2ac0"], [1, "#341a80"]], -18, -48, 92);
  s.add(
    `<g transform="translate(228 462)">` +
      `<ellipse cx="0" cy="30" rx="92" ry="88" fill="#ff4fd8" opacity="0.28" filter="${s.blur(12)}"/>` +
      `<path d="M-64 104 L-64 -66 C-64 -96 -50 -110 -30 -110 L30 -110 C50 -110 64 -96 64 -66 L64 104 Z" fill="${cabBody}"/>` +
      `<path d="M-64 -40 L-52 -40 L-52 104 L-64 104 Z" fill="#ff6ad8" opacity="0.65"/>` +
      `<path d="M64 -40 L52 -40 L52 104 L64 104 Z" fill="#3fd4e8" opacity="0.55"/>` +
      `<path d="M-64 -66 C-64 -96 -50 -110 -30 -110 L30 -110 C50 -110 64 -96 64 -66" fill="none" stroke="#ffe08a" stroke-width="4" opacity="0.8"/>` +
      // marquee
      `<rect x="-50" y="-102" width="100" height="30" rx="9" fill="#ffe08a"/>` +
      `<rect x="-44" y="-97" width="88" height="20" rx="6" fill="#2a1258"/>` +
      star5(-28, -87, 7, "#5fd4e8", 1) + star5(0, -87, 8, "#ffd166", 1) + star5(28, -87, 7, "#ff8fab", 1) +
      `<circle cx="-14" cy="-87" r="2.4" fill="#ffffff"/><circle cx="14" cy="-87" r="2.4" fill="#ffffff"/>` +
      // screen
      `<rect x="-50" y="-64" width="100" height="70" rx="11" fill="#151448"/>` +
      `<rect x="-42" y="-56" width="84" height="54" rx="7" fill="${screenG}"/>` +
      // pixel artwork on screen
      `<g fill="#fff6c8">` +
        `<rect x="-4" y="-48" width="8" height="8"/><rect x="-4" y="-40" width="8" height="8"/><rect x="-4" y="-32" width="8" height="8"/><rect x="-12" y="-32" width="8" height="8"/><rect x="4" y="-32" width="8" height="8"/><rect x="-20" y="-24" width="8" height="8"/><rect x="12" y="-24" width="8" height="8"/><rect x="-20" y="-16" width="8" height="8"/><rect x="12" y="-16" width="8" height="8"/><rect x="-28" y="-24" width="8" height="8"/><rect x="20" y="-24" width="8" height="8"/>` +
      `</g>` +
      `<g fill="#ff8fd8"><rect x="-34" y="-12" width="10" height="6"/><rect x="-22" y="-8" width="10" height="6"/><rect x="14" y="-6" width="24" height="3" opacity="0.6"/></g>` +
      `<g fill="#7fe8ff" opacity="0.85"><rect x="20" y="-48" width="6" height="6"/><rect x="28" y="-40" width="6" height="6"/><rect x="-34" y="-44" width="5" height="5"/><rect x="-40" y="-36" width="5" height="5"/></g>` +
      `<path d="M-38 -52 L-24 -52 M-38 -8 L-18 -8" stroke="#ffffff" stroke-width="2.4" opacity="0.35"/>` +
      // panel
      `<path d="M-70 6 L70 6 L78 28 L-78 28 Z" fill="#3fc4d8"/>` +
      `<path d="M-70 6 L70 6 L73 13 L-73 13 Z" fill="#8ff0f8" opacity="0.7"/>` +
      `<path d="M6 12 C2 -2 -2 -12 -10 -22" fill="none" stroke="#2a2058" stroke-width="7" stroke-linecap="round"/><circle cx="-11" cy="-26" r="10" fill="#ff4f5c"/><circle cx="-14" cy="-29" r="3.4" fill="#ffd0d0"/>` +
      `<circle cx="-42" cy="18" r="9" fill="#ffd166"/><circle cx="-44" cy="15" r="3" fill="#fff8dc"/><circle cx="42" cy="18" r="9" fill="#ff8fd8"/><circle cx="40" cy="15" r="3" fill="#ffe0f4"/>` +
      // lower panel
      `<rect x="-52" y="36" width="104" height="56" rx="9" fill="#341a70"/>` +
      s.halo(0, 62, 42, "#ffd166", 0.55, 0.4) +
      star5(0, 62, 20, "#ffd166", 1) + star5(0, 62, 10, "#fff6d8", 1) +
      `<circle cx="-38" cy="46" r="4" fill="#5fd4e8"/><circle cx="38" cy="46" r="4" fill="#5fd4e8"/>` +
      `<rect x="-30" y="94" width="60" height="7" rx="3.5" fill="#1c0f44"/>` +
      `</g>`,
  );

  // PLAYER CONSOLE with big joystick (foreground centre-right)
  s.add(s.halo(378, 500, 70, "#ff4f5c", 0.32, 0.4));
  s.add(
    `<g transform="translate(382 556)">` +
      `<path d="M-50 22 L-46 -6 C-44 -16 44 -16 46 -6 L50 22 Z" fill="${s.linAt([[0, "#ffb08a"], [0.5, "#ff7a6b"], [1, "#b8425a"]], -50, -16, 50, 22)}"/>` +
      `<ellipse cx="0" cy="-8" rx="43" ry="9" fill="#ffd0b8"/>` +
      `<circle cx="-26" cy="2" r="8" fill="#3fd4e8"/><circle cx="-28" cy="0" r="3" fill="#fff"/>` +
      `<circle cx="26" cy="2" r="8" fill="#ffd166"/><circle cx="24" cy="0" r="3" fill="#fff"/>` +
      `<path d="M4 -10 C2 -24 -2 -38 -8 -50" fill="none" stroke="#2a2058" stroke-width="9" stroke-linecap="round"/>` +
      `<circle cx="-9" cy="-58" r="18" fill="#ff4f5c"/><circle cx="-14" cy="-64" r="5.5" fill="#ffb0b0"/>` +
      `<path d="M-18 -76 C-12 -84 -2 -86 6 -82" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      `</g>`,
  );

  // ROBOTS
  const botOn = s.linAt([[0, "#d8fff4"], [0.5, "#5fd4c0"], [1, "#248a90"]], 396, 470, 484, 590);
  const botOr = s.linAt([[0, "#fff0c0"], [0.5, "#ffb347"], [1, "#d86a2a"]], 100, 520, 142, 590);
  const botPk = s.linAt([[0, "#ffe0f4"], [0.5, "#ff8fd8"], [1, "#a83a98"]], 480, 460, 540, 540);
  s.add(bot(446, 582, 0.92, botOn, "#4fc4b8", "#1f8a90", "#d8fff4", "#ffd166", "#ffd166", "#17204e", 3, 2));
  s.add(bot(122, 576, 0.62, botOr, "#ffb347", "#c85a2a", "#fff0c0", "#2a2a5c", "#5fd4e8", "#2a1e54", 1, -4));
  s.add(
    bot(514, 524, 0.56, botPk, "#ff8fd8", "#a83a98", "#ffe0f4", "#2a2a5c", "#ffe08a", "#2a1e54", 2, 6),
    s.halo(514, 534, 26, "#7fe8ff", 0.4, 0.4),
    `<path d="M508 530 L504 548 M520 530 L524 548" stroke="#7fe8ff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
  );
  // glowing tickets near little orange robot
  s.add(
    `<g transform="translate(162 540) rotate(-14)"><rect x="-13" y="-8" width="26" height="16" rx="3" fill="#ffe08a"/><path d="M-4 -8 L-4 8" stroke="#c88a2a" stroke-width="2" stroke-dasharray="3 3"/><circle cx="0" cy="0" r="3" fill="#ff8fab"/></g>`,
    `<g transform="translate(170 558) rotate(8)"><rect x="-12" y="-7" width="24" height="14" rx="3" fill="#ff9fe8"/><path d="M-3 -7 L-3 7" stroke="#a83a98" stroke-width="2" stroke-dasharray="3 3"/></g>`,
  );

  // sparkles, confetti & foreground rocks
  s.add(
    sparkle(330, 420, 9, "#ffe08a", 0.95), sparkle(150, 360, 8, "#7fe8ff", 0.9), sparkle(470, 380, 8, "#ff9fe8", 0.9),
    star5(280, 356, 8, "#ffe08a", 0.9), star5(410, 330, 7, "#7fe8ff", 0.9), sparkle(320, 660, 9, "#fff3c4", 0.95),
    scatter(1112, 26, [40, 220, 560, 560], ["#7fe8ff", "#ff9fe8", "#ffe08a", "#ffffff"], 1.6, 3.6, 0.4, 0.9),
  );
  s.add(
    ridge([[-10, 760], [56, 736], [132, 756], [196, 810]], "#1a1450", 820, { tension: 0.35 }),
    ridge([[610, 748], [540, 728], [478, 752], [420, 812]], "#191246", 820, { tension: 0.35 }),
    `<ellipse cx="64" cy="776" rx="20" ry="8" fill="#2c2470"/><ellipse cx="530" cy="770" rx="18" ry="7" fill="#2c2470"/>`,
    sparkle(160, 706, 8, "#7fe8ff", 0.9), sparkle(458, 724, 8, "#ffe08a", 0.9),
  );
  s.vignette(0.36, "#06051c");
}

/* ================================================================== */
/* 112 — The Space Gardener's Moon                                     */
/* ================================================================== */

export function card112(s: Scene): void {
  const bg = s.lin([
    [0, "#080e34"],
    [0.34, "#18205c"],
    [0.66, "#2a2a76"],
    [0.86, "#3a2f7e"],
    [1, "#1a1a4e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="470" cy="200" rx="200" ry="140" fill="#5fd4c8" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="110" cy="280" rx="180" ry="140" fill="#b05ce8" opacity="0.24" filter="${neb}"/>`,
    `<ellipse cx="300" cy="640" rx="250" ry="130" fill="#ffe08a" opacity="0.22" filter="${neb}"/>`,
  );
  s.add(starfield(1121, 100, [0, 0, 600, 560], ["#ffffff", "#fff0d0", "#cfe6ff", "#d8f0e8"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6.5, oMax: 0.95 }));
  // crescent moon + little ringed planet in sky
  s.add(s.halo(82, 104, 80, "#ffe9b8", 0.45, 0.4), crescent(82, 104, 30, "#fff3d0", 200, 0.95));
  s.add(ringedPlanet(s, 524, 124, 30, "#d8fff0", "#6fe0c8", "#2a8a9a", "#ffe6a8", 18, 0.2));
  s.add(sparkle(240, 100, 9, "#fff3c4", 0.9), sparkle(410, 70, 8, "#cfe6ff", 0.9), star5(320, 180, 8, "#ffe6a8", 0.85), sparkle(180, 220, 7, "#d8f0e8", 0.85));

  // THE MOON ground
  const moonG = s.linAt([[0, "#fff8e0"], [0.2, "#ffe9b8"], [0.48, "#ecd09c"], [0.72, "#bfa694"], [1, "#75689e"]], 300, 520, 300, 800);
  s.add(`<circle cx="300" cy="1290" r="770" fill="${moonG}"/>`);
  s.add(`<circle cx="300" cy="1290" r="770" fill="none" stroke="#fffdf0" stroke-width="9" opacity="0.65"/>`);
  s.add(`<circle cx="300" cy="1290" r="762" fill="none" stroke="#ffe0a8" stroke-width="16" opacity="0.25"/>`);
  // craters
  const crater = (cx: number, cy: number, rx: number, ry: number) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#b89a7a" opacity="0.55"/>` +
    `<ellipse cx="${cx}" cy="${cy + 2}" rx="${rx * 0.84}" ry="${ry * 0.74}" fill="#8f7898" opacity="0.45"/>` +
    `<path d="M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}" fill="none" stroke="#fffbe8" stroke-width="4.5" opacity="0.7"/>` +
    `<path d="M${cx - rx * 0.8} ${cy + ry * 0.4} A${rx} ${ry} 0 0 0 ${cx + rx * 0.8} ${cy + ry * 0.4}" fill="none" stroke="#7a6488" stroke-width="4" opacity="0.5"/>`;
  s.add(
    crater(110, 594, 58, 19), crater(438, 600, 52, 17), crater(520, 706, 74, 24),
    crater(96, 736, 50, 17), crater(306, 772, 56, 16), crater(200, 540, 30, 10),
  );

  // moon shadow overlay near bottom corners
  s.add(`<rect y="640" width="600" height="170" fill="${s.linAt([[0, "#1a1650", 0], [1, "#141040", 0.42]], 0, 640, 0, 810)}"/>`);

  // ambient glow from seedlings & watering
  s.add(s.halo(436, 580, 130, "#7ff0d0", 0.4, 0.42), s.halo(122, 660, 120, "#7ff0d0", 0.35, 0.44), s.halo(240, 520, 130, "#7fe0ff", 0.22, 0.45));

  // THE GARDENER
  const teal = s.linAt([[0, "#8ff0e0"], [0.45, "#3fb8a8"], [1, "#1f6a82"]], 160, 490, 248, 600);
  const straw = s.linAt([[0, "#fff3c4"], [0.5, "#ffd98a"], [1, "#d89a4a"]], 145, 400, 265, 440);
  s.add(
    `<g transform="translate(0 0)">` +
      // boots
      `<path d="M172 586 C168 604 162 612 168 616 L204 616 C208 608 204 594 200 586 Z" fill="#7a4a2e"/>` +
      `<path d="M214 586 C212 602 214 612 222 616 L254 616 C260 610 250 596 242 586 Z" fill="#8a5636"/>` +
      `<path d="M170 612 L204 612 M220 612 L252 612" stroke="#4a2a1c" stroke-width="6" stroke-linecap="round"/>` +
      // overalls legs
      `<path d="M178 544 C172 562 172 578 176 590 L206 590 C208 574 208 558 208 544 Z" fill="${teal}"/>` +
      `<path d="M206 544 C206 562 208 578 212 590 L242 590 C242 574 238 558 234 544 Z" fill="${teal}"/>` +
      `<path d="M176 578 L206 578 M212 578 L243 578" stroke="#1f5a70" stroke-width="4" opacity="0.6"/>` +
      // torso + shirt
      `<path d="M-0 0" />` +
      `<path d="M170 492 C166 512 168 536 176 550 C190 558 222 558 236 548 C244 532 242 508 236 490 Z" fill="${teal}"/>` +
      `<path d="M170 492 C164 486 162 478 164 470 L184 468 C186 480 184 490 180 496 Z" fill="#ffd166"/>` +
      `<path d="M236 490 C242 484 246 476 246 468 L226 464 C224 478 224 488 228 494 Z" fill="#ffd166"/>` +
      // bib + straps + pocket
      `<path d="M188 488 L224 486 L226 526 L186 528 Z" fill="#2f9a9a"/>` +
      `<path d="M188 490 L178 466 M224 488 L234 464" stroke="#2f9a9a" stroke-width="10" stroke-linecap="round"/>` +
      `<circle cx="179" cy="468" r="6" fill="#ffe08a"/><circle cx="233" cy="466" r="6" fill="#ffe08a"/>` +
      `<path d="M196 504 L216 502 L216 520 L196 522 Z" fill="#1f7a86" opacity="0.85"/>` +
      `<path d="M202 510 L211 510 M206.5 506 L206.5 516" stroke="#bff6e8" stroke-width="3" stroke-linecap="round"/>` +
      // neck
      `<rect x="194" y="474" width="22" height="18" rx="8" fill="#f0c09a"/>` +
      // head
      `<circle cx="203" cy="450" r="35" fill="${s.radAt([[0, "#ffe6c8"], [0.6, "#ffd0a8"], [1, "#e0a882"]], 192, 438, 46)}"/>` +
      `<path d="M168 452 C162 424 182 410 204 410 C228 410 246 426 240 454 C232 436 218 430 202 432 C186 430 174 438 168 452 Z" fill="#5a3a2c"/>` +
      `<circle cx="166" cy="462" r="9" fill="#5a3a2c"/><circle cx="240" cy="460" r="9" fill="#5a3a2c"/>` +
      // face
      `<circle cx="190" cy="452" r="4.4" fill="#2a2238"/><circle cx="216" cy="452" r="4.4" fill="#2a2238"/>` +
      `<circle cx="191.4" cy="450.4" r="1.4" fill="#fff"/><circle cx="217.4" cy="450.4" r="1.4" fill="#fff"/>` +
      `<path d="M198 464 Q203 472 209 464" fill="none" stroke="#a04a3a" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="180" cy="462" r="6.5" fill="#ff9a9a" opacity="0.55"/><circle cx="226" cy="462" r="6.5" fill="#ff9a9a" opacity="0.55"/>` +
      `<circle cx="186" cy="458" r="1.6" fill="#d88a6a" opacity="0.6"/><circle cx="222" cy="458" r="1.6" fill="#d88a6a" opacity="0.6"/>` +
      // straw hat
      `<ellipse cx="203" cy="424" rx="66" ry="17" fill="${straw}"/>` +
      `<ellipse cx="203" cy="420" rx="66" ry="16" fill="none" stroke="#fffbe8" stroke-width="4" opacity="0.6"/>` +
      `<path d="M168 420 C168 378 238 378 238 420 Z" fill="${s.linAt([[0, "#fff3c4"], [0.5, "#ffe0a0"], [1, "#d89a4a"]], 168, 380, 238, 420)}"/>` +
      `<path d="M170 412 C188 422 218 422 236 412 L238 422 C218 432 188 432 168 422 Z" fill="#3fb8a8"/>` +
      `<path d="M176 400 C188 388 218 388 230 400" fill="none" stroke="#fffbe8" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
      // sprig on hat
      leaf(228, 410, 20, -40, "#4fc48a", "#bff6d8") + star5(240, 394, 6, "#fff3c4", 0.95) +
      // arms to watering can
      `<path d="M176 494 C196 506 230 506 262 492" fill="none" stroke="#ffd166" stroke-width="20" stroke-linecap="round"/>` +
      `<path d="M230 488 C246 498 266 506 290 512" fill="none" stroke="#ffc85c" stroke-width="18" stroke-linecap="round" opacity="0.95"/>` +
      `<circle cx="266" cy="492" r="12" fill="#ffd7b5"/><circle cx="294" cy="512" r="12" fill="#ffd7b5"/>` +
      `</g>`,
  );

  // WATERING CAN (silver, tipped toward the seedlings)
  const silver = s.linAt([[0, "#ffffff"], [0.35, "#d8ecff"], [0.7, "#9cb8e0"], [1, "#5f7cb0"]], -40, -34, 40, 34);
  s.add(
    `<g transform="translate(322 510) rotate(26)">` +
      `<path d="M-36 -16 C-66 -22 -70 26 -36 28" fill="none" stroke="#8aa6d8" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M-18 -34 C-12 -58 16 -58 22 -34" fill="none" stroke="#a8c4ec" stroke-width="10" stroke-linecap="round"/>` +
      `<rect x="-38" y="-34" width="78" height="68" rx="18" fill="${silver}"/>` +
      `<ellipse cx="1" cy="-34" rx="38" ry="10" fill="#eaf4ff"/><ellipse cx="1" cy="-34" rx="28" ry="6" fill="#5f7cb0" opacity="0.55"/>` +
      `<path d="M36 4 L84 -18 L92 -4 L42 26 Z" fill="${silver}"/>` +
      `<path d="M38 10 L86 -12" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
      `<ellipse cx="92" cy="-9" rx="12" ry="20" fill="#b8d0f0" transform="rotate(24 92 -9)"/>` +
      `<g fill="#5f7cb0"><circle cx="88" cy="-20" r="2"/><circle cx="96" cy="-14" r="2"/><circle cx="90" cy="-4" r="2"/><circle cx="98" cy="2" r="2"/></g>` +
      `<path d="M-38 -2 C-38 -18 -24 -22 -8 -22" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.75"/>` +
      `<path d="M-20 14 L20 14" stroke="#6f8cc0" stroke-width="6" opacity="0.5"/>` +
      star5(-2, 6, 11, "#ffe08a", 0.95) +
      `</g>`,
  );

  // GLOWING WATER STREAM from the rose to the main crater
  s.add(
    `<path d="M408 540 C426 558 432 578 438 602" fill="none" stroke="#4fd4f0" stroke-width="24" stroke-linecap="round" opacity="0.32" filter="${s.blur(6)}"/>`,
    `<path d="M410 544 C424 560 428 578 432 598" fill="none" stroke="#5fd4f0" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 10"/>`,
    `<path d="M418 542 C434 560 442 578 448 594" fill="none" stroke="#9fe8ff" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 11"/>`,
    `<path d="M404 548 C412 566 418 582 424 600" fill="none" stroke="#5fd4f0" stroke-width="6" stroke-linecap="round" stroke-dasharray="8 12"/>`,
    `<path d="M414 548 C422 562 426 576 428 590" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="6 14" opacity="0.9"/>`,
    `<g fill="#bff6ff"><circle cx="424" cy="574" r="5"/><circle cx="444" cy="584" r="4.4"/><circle cx="414" cy="592" r="4"/><circle cx="436" cy="566" r="4.4"/><circle cx="430" cy="602" r="5"/><circle cx="450" cy="602" r="4"/></g>`,
    sparkle(406, 562, 8, "#d8fbff", 0.95), sparkle(448, 574, 7, "#ffffff", 0.9), sparkle(422, 590, 6, "#8ff0f8", 0.9),
  );

  // GLOWING SEEDLINGS in craters
  const sprout = (
    bx: number,
    by: number,
    scale: number,
    stems: Array<[number, number, number]>,
    cols: string[],
  ): string => {
    let g = s.halo(bx, by - 46 * scale, 92 * scale, "#8ff0d0", 0.5, 0.4);
    g += `<ellipse cx="${f(bx)}" cy="${f(by)}" rx="${f(46 * scale)}" ry="${f(14 * scale)}" fill="#8f7898" opacity="0.55"/>` +
      `<path d="M${f(bx - 46 * scale)} ${f(by)} A${f(46 * scale)} ${f(14 * scale)} 0 0 1 ${f(bx + 46 * scale)} ${f(by)}" fill="none" stroke="#fffbe8" stroke-width="${f(4 * scale)}" opacity="0.7"/>` +
      `<ellipse cx="${f(bx)}" cy="${f(by + 2)}" rx="${f(30 * scale)}" ry="${f(8 * scale)}" fill="#6fc4a8" opacity="0.45"/>`;
    stems.forEach(([dx, h, lean], i) => {
      const tx = bx + dx + lean;
      const ty = by - h;
      const col = cols[i % cols.length];
      g +=
        `<path d="M${f(bx + dx)} ${f(by)} Q${f(bx + dx + lean * 0.3)} ${f(by - h * 0.55)} ${f(tx)} ${f(ty)}" fill="none" stroke="${col}" stroke-width="${f(6.5 * scale)}" stroke-linecap="round"/>` +
        leaf(tx, ty + h * 0.34, 34 * scale, -160, col, "#f0fff8") +
        leaf(tx, ty + h * 0.56, 34 * scale, -22, col, "#f0fff8") +
        leaf(tx, ty + h * 0.78, 28 * scale, -145, "#4fc4a0", "#d8fff0") +
        s.halo(tx, ty - 4, 30 * scale, "#ffe6a8", 0.6, 0.4) +
        star5(tx, ty - 4, 15 * scale, "#ffe08a", 1) +
        `<circle cx="${f(tx)}" cy="${f(ty - 4)}" r="${f(6 * scale)}" fill="#fffbe8"/>` +
        `<circle cx="${f(tx)}" cy="${f(ty - 4)}" r="${f(2.6 * scale)}" fill="#ffb347"/>`;
    });
    g += `<ellipse cx="${f(bx)}" cy="${f(by + 4)}" rx="${f(36 * scale)}" ry="${f(7 * scale)}" fill="#8ff0d0" opacity="0.25"/>`;
    return g;
  };
  s.add(sprout(438, 612, 0.95, [[-14, 68, -10], [6, 96, 6], [20, 58, 14]], ["#5fe8c0", "#3fd4b0", "#8ff0d8"]));
  s.add(sprout(500, 712, 1.0, [[-12, 86, -12], [10, 70, 12]], ["#3fd4b0", "#5fe8c0"]));
  s.add(sprout(118, 716, 1.12, [[-16, 78, -14], [6, 104, 8], [22, 66, 16]], ["#5fe8c0", "#3fd4b0", "#8ff0d8"]));
  s.add(sprout(306, 688, 0.62, [[-6, 46, -6], [8, 58, 6]], ["#5fe8c0", "#8ff0d8"]));
  // floating pollen & glow motes
  s.add(dust(1122, 30, [420, 580], [470, 480], 64, ["#8ff0d0", "#ffe6a8", "#ffffff"], { rMax: 2.8, sparkle: 0.34, oMax: 0.95 }));
  s.add(dust(1123, 18, [110, 640], [150, 560], 46, ["#8ff0d0", "#ffe6a8", "#ffffff"], { rMax: 2.6, sparkle: 0.3, oMax: 0.9 }));

  // little trowel stuck in the moon soil, bottom right
  s.add(
    `<g transform="translate(544 716) rotate(14)">` +
      `<rect x="-6" y="-40" width="12" height="34" rx="5" fill="#c9844a"/>` +
      `<path d="M-14 -6 L14 -6 L10 34 C4 42 -4 42 -10 34 Z" fill="${s.linAt([[0, "#eaf4ff"], [1, "#8aa6d8"]], -14, -6, 14, 38)}"/>` +
      `<path d="M0 -6 L0 34" stroke="#ffffff" stroke-width="3" opacity="0.55"/>` +
      `</g>`,
  );
  // foreground rocks
  s.add(
    `<ellipse cx="66" cy="792" rx="34" ry="14" fill="#3a357a" opacity="0.85"/><ellipse cx="70" cy="787" rx="20" ry="8" fill="#6a64b0" opacity="0.7"/>`,
    `<ellipse cx="376" cy="806" rx="46" ry="16" fill="#3a357a" opacity="0.85"/>`,
    sparkle(280, 632, 8, "#d8fbff", 0.9), sparkle(388, 480, 7, "#fff3c4", 0.85), sparkle(540, 636, 8, "#8ff0d0", 0.85),
  );
  s.vignette(0.34, "#070a24");
}

/* ================================================================== */
/* 113 — The Cosmic Kite                                               */
/* ================================================================== */

export function card113(s: Scene): void {
  const bg = s.lin([
    [0, "#110a3a"],
    [0.3, "#2e186a"],
    [0.58, "#56227e"],
    [0.8, "#8a3a80"],
    [1, "#3a2064"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="470" cy="120" rx="200" ry="130" fill="#5fd4e8" opacity="0.28" filter="${neb}"/>`,
    `<ellipse cx="360" cy="360" rx="200" ry="150" fill="#ff8fab" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="120" cy="520" rx="180" ry="140" fill="#ffb347" opacity="0.18" filter="${neb}"/>`,
  );
  s.add(starfield(1131, 110, [0, 0, 600, 700], ["#ffffff", "#ffe9c8", "#ffd0e8", "#c8f0ff"], { rMax: 1.9, sparkle: 0.24, sparkleR: 6.5, oMax: 0.95 }));

  // distant big ringed planet lower-right, half hidden in clouds
  s.add(ringedPlanet(s, 512, 654, 68, "#d8f0ff", "#7a9ae8", "#3a3a98", "#ffe6a8", -14, 0.18));

  // PASSING COMET (upper right)
  s.add(s.halo(500, 122, 150, "#7fe8f0", 0.55, 0.36));
  const tailG = s.linAt([[0, "#bff6f8", 0.9], [0.45, "#5fd4e8", 0.5], [1, "#5fd4e8", 0]], 498, 122, 150, 54);
  const tailG2 = s.linAt([[0, "#fff3c4", 0.9], [0.5, "#ffd166", 0.45], [1, "#ffd166", 0]], 498, 122, 160, 150);
  s.add(
    `<path d="M500 104 C430 62 320 46 196 28 C330 58 420 86 494 130 Z" fill="${tailG}"/>`,
    `<path d="M500 110 C418 104 310 112 168 130 C312 128 414 126 496 136 Z" fill="${tailG2}" opacity="0.85"/>`,
    `<path d="M500 118 C438 132 344 158 238 196 C350 172 446 152 502 138 Z" fill="${tailG}" opacity="0.65"/>`,
    `<path d="M496 114 C420 78 330 64 236 52" fill="none" stroke="#fffbe8" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    `<g transform="translate(500 122)">` +
      `<circle r="36" fill="${s.radAt([[0, "#ffffff"], [0.42, "#c8fbff"], [0.8, "#5fd4e8"], [1, "#2a8ab8"]], 0, 0, 40)}"/>` +
      star5(0, 0, 28, "#fffbe8", 0.95, -90, 0.5) +
      `<circle r="10" fill="#ffffff" filter="${s.glow(5, 2)}"/>` +
      `</g>`,
    sparkle(414, 84, 9, "#d8fbff", 0.95), sparkle(330, 60, 8, "#fff3c4", 0.9), sparkle(280, 122, 8, "#c8fbff", 0.9),
    star5(430, 150, 7, "#fff3c4", 0.9), sparkle(548, 184, 8, "#ffffff", 0.9),
  );

  // TINY SWIRLING PLANETS
  const swirl = (x: number, y: number, rx: number, ry: number, rot: number, col: string) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="26 16 8 16" opacity="0.6" transform="rotate(${rot} ${x} ${y})"/>`;
  s.add(swirl(110, 318, 48, 26, -18, "#ffd0e8"), s.halo(110, 318, 66, "#ff8fab", 0.35, 0.42), ringedPlanet(s, 110, 318, 21, "#ffe0ec", "#ff8fab", "#a83a78", "#ffe6a8", -20, 0.22));
  s.add(swirl(498, 402, 54, 28, 16, "#c8fbff"), s.halo(498, 402, 74, "#5fd4e8", 0.35, 0.42), ringedPlanet(s, 498, 402, 25, "#e0fbff", "#5fd4e8", "#226a9a", "#ffd166", 16, 0.22));
  s.add(swirl(322, 458, 40, 22, -12, "#ffe6a8"), s.halo(322, 458, 54, "#ffb347", 0.35, 0.42), ringedPlanet(s, 322, 458, 16, "#fff0c8", "#ffb347", "#c05a3a", "#ffd0e8", -14, 0.24));
  s.add(swirl(80, 478, 32, 18, 20, "#d8c8ff"), s.halo(80, 478, 44, "#b388ff", 0.35, 0.42), ringedPlanet(s, 80, 478, 13, "#f0e8ff", "#a888f0", "#5a3aa8", "#bff6ff", 18, 0.25));

  // THE COSMIC KITE
  s.add(s.halo(390, 268, 150, "#fff0c8", 0.42, 0.4));
  // kite tail ribbon with bows
  s.add(
    `<path d="M346 378 C328 412 364 434 342 466 C322 496 352 520 332 552 C322 568 306 580 296 594" fill="none" stroke="#ffe08a" stroke-width="6" stroke-linecap="round" filter="${s.glow(3, 2)}"/>`,
    `<path d="M340 410 L320 402 L322 426 Z" fill="#ff8fab"/><path d="M340 410 L360 402 L356 426 Z" fill="#ffb8d8"/>` +
      `<path d="M344 462 L322 454 L326 480 Z" fill="#5fd4e8"/><path d="M344 462 L366 454 L362 480 Z" fill="#bff6ff"/>` +
      `<path d="M336 520 L314 514 L318 538 Z" fill="#ffd166"/><path d="M336 520 L358 514 L354 538 Z" fill="#fff0b8"/>` +
      star5(296, 598, 10, "#fff3c4", 0.95),
  );
  s.add(
    `<g transform="translate(388 262) rotate(18)">` +
      // body (4 quadrants)
      poly([[0, -88], [-64, 0], [0, 0]], "#ffd166") +
      poly([[0, -88], [64, 0], [0, 0]], "#ff7fa8") +
      poly([[0, 116], [-64, 0], [0, 0]], "#4fc8dc") +
      poly([[0, 116], [64, 0], [0, 0]], "#fff0d8") +
      // spars & frame
      `<path d="M0 -88 L0 116 M-64 0 L64 0" stroke="#3a2a6e" stroke-width="4.5" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M0 -88 L-64 0 L0 116 L64 0 Z" fill="none" stroke="#fffbe8" stroke-width="5" stroke-linejoin="round"/>` +
      // decorative stars on panels
      star5(-26, -22, 8, "#fffbe8", 0.95) + star5(28, -26, 7, "#fffbe8", 0.9) +
      star5(-26, 34, 7, "#fffbe8", 0.9) + star5(28, 44, 8, "#ff8fab", 0.9) +
      `<circle cx="0" cy="2" r="9" fill="#fff3c4"/><circle cx="0" cy="2" r="4" fill="#ff8fab"/>` +
      // corner tassels
      `<path d="M-64 0 L-78 -6 M-64 0 L-78 8 M64 0 L78 -6 M64 0 L78 8" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="-80" cy="-7" r="5" fill="#ff8fab"/><circle cx="-80" cy="9" r="5" fill="#5fd4e8"/><circle cx="80" cy="-7" r="5" fill="#ffd166"/><circle cx="80" cy="9" r="5" fill="#5fd4e8"/>` +
      `</g>`,
  );
  // glowing line tying the kite's top corner to the passing comet
  s.add(
    `<path d="M415 180 C442 162 464 144 488 126" fill="none" stroke="#bff6f8" stroke-width="4" stroke-linecap="round" filter="${s.glow(3, 2)}"/>`,
    sparkle(450, 152, 7, "#ffffff", 0.95), sparkle(432, 170, 5, "#fff3c4", 0.9),
  );
  // string to the child below
  s.add(
    `<path d="M198 556 C238 506 286 466 338 398 C346 388 352 380 356 372" fill="none" stroke="#fff6dc" stroke-width="3.4" stroke-linecap="round" opacity="0.9"/>`,
    dot(244, 500, 3, "#fff3c4", 0.9), dot(300, 438, 3, "#ffffff", 0.9), sparkle(280, 468, 6, "#fff3c4", 0.9), sparkle(332, 408, 6, "#ffd0e8", 0.9),
  );

  // cloud stage bottom + child flying the kite
  s.add(
    cloudBank(726, 24, 200, s.lin([[0, "#ffd0e0"], [0.4, "#d89ae0"], [1, "#5a3888"]]), 0.4, 820, 0.96),
    cloudBank(774, 26, 170, s.lin([[0, "#6a4694"], [1, "#2a1a58"]]), 2.0, 820, 1),
    cloud(58, 716, 200, "#ffe0e8", 0.85), cloud(544, 726, 210, "#f0b8d8", 0.8),
  );
  s.add(s.halo(158, 656, 130, "#ffe0b8", 0.36, 0.45));
  s.add(kid(152, 712, 2.5, { shirt: "#ff8a5c", pants: "#2a5a8a", hair: "#5a3524", pose: 3, hairLong: true, boots: "#33283f" }));
  // soft yellow scarf around the child's neck
  s.add(
    `<path d="M128 614 C140 626 164 626 176 612 L178 624 C166 638 138 638 124 626 Z" fill="#ffd166"/>`,
    `<path d="M130 624 C112 630 96 624 80 608 C100 608 118 612 132 616 Z" fill="#ffb347"/>`,
    `<path d="M112 626 L122 616 M96 620 L106 612" stroke="#ff8a5c" stroke-width="3.4" stroke-linecap="round"/>`,
    star5(150, 640, 6, "#fff3c4", 0.95),
  );

  // foreground sparkles
  s.add(
    sparkle(74, 250, 8, "#fff3c4", 0.9), sparkle(236, 292, 8, "#ffd0e8", 0.9), sparkle(566, 300, 9, "#c8fbff", 0.9),
    sparkle(464, 512, 8, "#fff3c4", 0.9), sparkle(252, 616, 8, "#c8fbff", 0.85), star5(544, 566, 9, "#ffe6a8", 0.9),
    star5(48, 620, 8, "#ffd0e8", 0.85), star5(408, 636, 8, "#fff3c4", 0.88),
  );
  s.vignette(0.36, "#08061f");
}

/* ================================================================== */
/* 114 — The Space Suit Sleepover                                      */
/* ================================================================== */

function bubbleFace(
  s: Scene,
  x: number,
  y: number,
  r: number,
  skin: string,
  hair: string,
  mood: "sleep" | "laugh" | "smile" = "smile",
): string {
  const bubble = s.linAt([[0, "#dff4ff", 0.42], [0.6, "#a8d8ff", 0.12], [1, "#e8f8ff", 0.34]], x - r, y - r, x + r, y + r);
  let g =
    `<g>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${bubble}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#eaf6ff" stroke-width="${f(r * 0.085)}" opacity="0.92"/>` +
    `<circle cx="${f(x)}" cy="${f(y + r * 0.1)}" r="${f(r * 0.68)}" fill="${skin}"/>` +
    `<path d="M${f(x - r * 0.68)} ${f(y - r * 0.02)} C${f(x - r * 0.66)} ${f(y - r * 0.78)} ${f(x + r * 0.66)} ${f(y - r * 0.78)} ${f(x + r * 0.68)} ${f(y - r * 0.02)} C${f(x + r * 0.4)} ${f(y - r * 0.4)} ${f(x - r * 0.2)} ${f(y - r * 0.42)} ${f(x - r * 0.68)} ${f(y - r * 0.02)} Z" fill="${hair}"/>`;
  if (mood === "sleep") {
    g +=
      `<path d="M${f(x - r * 0.38)} ${f(y + r * 0.06)} Q${f(x - r * 0.24)} ${f(y + r * 0.2)} ${f(x - r * 0.1)} ${f(y + r * 0.06)} M${f(x + r * 0.1)} ${f(y + r * 0.06)} Q${f(x + r * 0.24)} ${f(y + r * 0.2)} ${f(x + r * 0.38)} ${f(y + r * 0.06)}" fill="none" stroke="#2a2340" stroke-width="${f(r * 0.075)}" stroke-linecap="round"/>` +
      `<path d="M${f(x - r * 0.13)} ${f(y + r * 0.36)} Q${f(x)} ${f(y + r * 0.46)} ${f(x + r * 0.13)} ${f(y + r * 0.36)}" fill="none" stroke="#a04a3a" stroke-width="${f(r * 0.065)}" stroke-linecap="round"/>`;
  } else if (mood === "laugh") {
    g +=
      `<path d="M${f(x - r * 0.4)} ${f(y + r * 0.04)} Q${f(x - r * 0.24)} ${f(y - r * 0.1)} ${f(x - r * 0.08)} ${f(y + r * 0.04)} M${f(x + r * 0.08)} ${f(y + r * 0.04)} Q${f(x + r * 0.24)} ${f(y - r * 0.1)} ${f(x + r * 0.4)} ${f(y + r * 0.04)}" fill="none" stroke="#2a2340" stroke-width="${f(r * 0.075)}" stroke-linecap="round"/>` +
      `<path d="M${f(x - r * 0.22)} ${f(y + r * 0.3)} Q${f(x)} ${f(y + r * 0.62)} ${f(x + r * 0.22)} ${f(y + r * 0.3)} Z" fill="#8a3a3a"/><path d="M${f(x - r * 0.1)} ${f(y + r * 0.46)} Q${f(x)} ${f(y + r * 0.56)} ${f(x + r * 0.1)} ${f(y + r * 0.46)} Z" fill="#ff9a9a"/>`;
  } else {
    g +=
      `<circle cx="${f(x - r * 0.24)}" cy="${f(y + r * 0.1)}" r="${f(r * 0.09)}" fill="#2a2340"/><circle cx="${f(x + r * 0.24)}" cy="${f(y + r * 0.1)}" r="${f(r * 0.09)}" fill="#2a2340"/>` +
      `<circle cx="${f(x - r * 0.2)}" cy="${f(y + r * 0.06)}" r="${f(r * 0.03)}" fill="#fff"/><circle cx="${f(x + r * 0.28)}" cy="${f(y + r * 0.06)}" r="${f(r * 0.03)}" fill="#fff"/>` +
      `<path d="M${f(x - r * 0.16)} ${f(y + r * 0.38)} Q${f(x)} ${f(y + r * 0.54)} ${f(x + r * 0.16)} ${f(y + r * 0.38)}" fill="none" stroke="#a04a3a" stroke-width="${f(r * 0.07)}" stroke-linecap="round"/>`;
  }
  g +=
    `<circle cx="${f(x - r * 0.42)}" cy="${f(y + r * 0.32)}" r="${f(r * 0.1)}" fill="#ff9a9a" opacity="0.5"/><circle cx="${f(x + r * 0.42)}" cy="${f(y + r * 0.32)}" r="${f(r * 0.1)}" fill="#ff9a9a" opacity="0.5"/>` +
    `<path d="M${f(x - r * 0.64)} ${f(y - r * 0.36)} C${f(x - r * 0.48)} ${f(y - r * 0.7)} ${f(x - r * 0.18)} ${f(y - r * 0.82)} ${f(x + r * 0.08)} ${f(y - r * 0.8)}" fill="none" stroke="#ffffff" stroke-width="${f(r * 0.11)}" stroke-linecap="round" opacity="0.8"/>` +
    `<circle cx="${f(x + r * 0.66)}" cy="${f(y + r * 0.24)}" r="${f(r * 0.08)}" fill="#ffffff" opacity="0.65"/>` +
    `</g>`;
  return g;
}

function feather(x: number, y: number, rot: number, sc: number, fill = "#fff8f0"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${sc})">` +
    `<path d="M0 0 C14 -14 34 -12 44 0 C30 10 12 12 0 0 Z" fill="${fill}"/>` +
    `<path d="M0 0 C14 -4 28 -2 40 0" fill="none" stroke="#c8b8e0" stroke-width="2"/>` +
    `<path d="M10 0 L14 -6 M20 0 L24 -7 M28 0 L31 -5 M14 2 L18 7 M22 2 L26 6" stroke="#d8c8ec" stroke-width="1.8" stroke-linecap="round"/>` +
    `</g>`
  );
}

export function card114(s: Scene): void {
  const bg = s.lin([
    [0, "#151142"],
    [0.35, "#241a5a"],
    [0.68, "#332068"],
    [0.86, "#2a1a56"],
    [1, "#140f3c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  // wall panels
  s.add(
    `<rect x="18" y="24" width="564" height="752" rx="46" fill="none" stroke="#4a3f9a" stroke-width="4" opacity="0.5"/>`,
    `<rect x="34" y="40" width="532" height="720" rx="38" fill="none" stroke="#5a4eb0" stroke-width="2.4" opacity="0.35"/>`,
    `<path d="M18 300 L582 300 M18 540 L582 540 M150 300 L150 760 M450 300 L450 760" stroke="#4a3f9a" stroke-width="3" opacity="0.28"/>`,
  );
  // rivets
  const rr = rng(1141);
  for (let i = 0; i < 18; i++) {
    const side = i % 2 === 0;
    const x = side ? 30 : 570;
    const y = 70 + Math.floor(i / 2) * 80 + rr() * 20;
    s.add(`<circle cx="${x}" cy="${f(y)}" r="4" fill="#6a60c0" opacity="0.55"/><circle cx="${f(x - 1)}" cy="${f(y - 1)}" r="1.6" fill="#b8b0f0" opacity="0.6"/>`);
  }
  // subtle warm lamp glows
  const neb = s.blur(28, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="500" cy="600" rx="150" ry="150" fill="#ff9f6b" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="100" cy="700" rx="140" ry="130" fill="#5fd4e8" opacity="0.16" filter="${neb}"/>`,
  );

  // starry wall sparkle dots (wallpaper)
  s.add(scatter(1142, 26, [30, 60, 570, 760], ["#ffe6a8", "#7fe8ff", "#ff9fd0", "#c8b4ff"], 1.4, 3, 0.25, 0.6));

  // PORTHOLE WINDOW (top centre)
  s.add(s.halo(300, 164, 170, "#6fa8ff", 0.35, 0.42));
  const portClip = s.clipRaw(`<circle cx="300" cy="164" r="80"/>`);
  s.add(
    `<circle cx="300" cy="164" r="94" fill="${s.linAt([[0, "#c8c2ff"], [0.45, "#8a80d8"], [0.8, "#5a50a8"], [1, "#3a327a"]], 220, 84, 380, 244)}"/>` +
      `<circle cx="300" cy="164" r="84" fill="#1a1a60"/>` +
      `<g clip-path="${portClip}">` +
      `<circle cx="300" cy="164" r="80" fill="${s.radAt([[0, "#2a3a9a"], [0.6, "#121750"], [1, "#080a2c"]], 280, 140, 110)}"/>` +
      starfield(1143, 30, [220, 84, 380, 244], ["#ffffff", "#ffe6a8", "#bfe6ff", "#ffd0e8"], { rMax: 1.9, sparkle: 0.3, sparkleR: 5.5 }) +
      s.halo(266, 132, 44, "#ffe9b8", 0.55, 0.38) +
      crescent(266, 132, 20, "#fff3d0", 210, 0.95) +
      `<circle cx="340" cy="196" r="17" fill="${s.radAt([[0, "#ffd0e8"], [0.6, "#ff8fab"], [1, "#b03a78"]], 334, 190, 24)}"/>` +
      `<ellipse cx="340" cy="196" rx="27" ry="7" fill="none" stroke="#ffe6a8" stroke-width="4" transform="rotate(-18 340 196)" opacity="0.9"/>` +
      `<path d="M232 210 C252 230 278 240 304 242" fill="none" stroke="#bfe6ff" stroke-width="10" stroke-linecap="round" opacity="0.35"/>` +
      `</g>` +
      `<circle cx="300" cy="164" r="88" fill="none" stroke="#3a327a" stroke-width="8" opacity="0.65"/>` +
      `<path d="M244 126 C258 102 282 90 306 88" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M346 222 C352 216 356 210 358 204" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.4"/>`,
  );
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.39;
    const bx = 300 + Math.cos(a) * 88;
    const by = 164 + Math.sin(a) * 88;
    s.add(`<circle cx="${f(bx)}" cy="${f(by)}" r="5.5" fill="#d8d2ff"/><circle cx="${f(bx - 1)}" cy="${f(by - 1)}" r="2" fill="#ffffff" opacity="0.8"/>`);
  }
  // small side porthole upper-left
  s.add(
    `<circle cx="76" cy="126" r="34" fill="${s.linAt([[0, "#c8c2ff"], [1, "#5a50a8"]], 44, 94, 108, 158)}"/>` +
      `<circle cx="76" cy="126" r="26" fill="#13174e"/>` +
      starfield(1144, 10, [54, 104, 98, 148], ["#ffffff", "#ffe6a8", "#bfe6ff"], { rMax: 1.8, sparkle: 0.3, sparkleR: 4.5 }) +
      `<path d="M58 112 C64 104 74 100 82 102" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.55"/>`,
  );
  // hanging paper lantern, right
  s.add(
    `<path d="M522 0 L522 238" stroke="#7a70c8" stroke-width="4" opacity="0.8"/>`,
    s.halo(522, 268, 70, "#ffd27a", 0.7, 0.36),
    `<path d="M498 246 C498 226 546 226 546 246 L546 288 C546 308 498 308 498 288 Z" fill="${s.radAt([[0, "#fffbe0"], [0.5, "#ffe08a"], [1, "#ffb347"]], 516, 260, 42)}"/>`,
    `<rect x="506" y="230" width="32" height="8" rx="4" fill="#c9743a"/><rect x="506" y="298" width="32" height="8" rx="4" fill="#c9743a"/>`,
    `<path d="M508 248 L508 294 M522 244 L522 298 M536 248 L536 294" stroke="#e8984a" stroke-width="2.6" opacity="0.6"/>`,
    `<path d="M504 254 C504 244 512 240 518 238" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
  );
  // string lights across the top
  const wire: Pt[] = [[0, 56], [70, 88], [150, 66], [236, 50], [300, 58], [380, 48], [460, 70], [540, 60], [600, 44]];
  s.add(strokePath(smoothPath(wire, 0.5), "#4a3f8a", 3.6, 'opacity="0.9"'));
  const bulbPos: Array<[number, number, string]> = [
    [42, 78, "#ffe08a"], [110, 80, "#ff9fd8"], [188, 62, "#7fe8ff"], [262, 56, "#ffe08a"],
    [344, 52, "#ff9fd8"], [420, 62, "#ffe08a"], [494, 70, "#7fe8ff"], [566, 60, "#ff9fd8"],
  ];
  for (const [bx, by, col] of bulbPos) {
    s.add(
      s.halo(bx, by + 14, 26, col, 0.55, 0.4),
      `<path d="M${bx} ${by} L${bx} ${by + 8}" stroke="#ffe6a8" stroke-width="3"/>` +
        `<ellipse cx="${bx}" cy="${by + 16}" rx="8" ry="10.5" fill="${col}"/><circle cx="${bx - 2}" cy="${by + 13}" r="2.6" fill="#ffffff" opacity="0.8"/>`,
    );
  }

  const podFrame = (w: number, h: number, cHi: string, cMid: string, cLo: string) =>
    `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h * 0.46}" fill="${s.lin([[0, cHi], [0.45, cMid], [1, cLo]])}"/>` +
    `<rect x="${-w / 2 + 9}" y="${-h / 2 + 9}" width="${w - 18}" height="${h - 18}" rx="${h * 0.46 - 8}" fill="#1e1a52"/>` +
    `<rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" rx="${h * 0.46 - 12}" fill="${s.lin([[0, "#fff8ec"], [1, "#d8c8c8"]])}"/>` +
    `<path d="M${-w / 2 + 22} ${-h / 2 + 6} C${-w / 4} ${-h / 2 + 2} ${w / 4} ${-h / 2 + 2} ${w / 2 - 22} ${-h / 2 + 6}" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`;

  // BUNK A — sleeping astronaut (upper left)
  s.add(s.halo(176, 348, 140, "#7fe8ff", 0.26, 0.45));
  s.add(
    `<g transform="translate(176 350) rotate(-6)">` +
      podFrame(228, 104, "#a8f0ff", "#5fb8e0", "#2a6aa8") +
      // thruster glow underneath
      `<ellipse cx="0" cy="62" rx="60" ry="14" fill="#7fe8ff" opacity="0.28" filter="${s.blur(5)}"/>` +
      // pillow
      `<path d="M-102 -8 C-102 -28 -84 -30 -62 -28 C-46 -26 -34 -26 -32 -8 C-32 14 -44 24 -64 24 C-86 24 -102 16 -102 -8 Z" fill="#fff8f0"/>` +
      `<path d="M-96 -12 C-94 -22 -84 -24 -70 -22" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>` +
      // blanket
      `<path d="M-34 44 C-40 16 -18 0 8 4 C34 8 56 2 78 12 C96 20 104 34 104 46 L-34 46 Z" fill="${s.lin([[0, "#5fd4c8"], [0.6, "#2a9aa8"], [1, "#1a6a80"]])}"/>` +
      `<path d="M-30 22 C-8 32 30 22 62 28 C80 32 92 38 100 44" fill="none" stroke="#bff6ee" stroke-width="4" opacity="0.6"/>` +
      star5(6, 28, 7, "#fff3c4", 0.95) + star5(40, 20, 6, "#fff3c4", 0.85) + star5(74, 34, 7, "#ffe6a8", 0.9) + star5(-16, 36, 5, "#fff3c4", 0.8) +
      // teddy bear tucked in
      `<g transform="translate(-22 2) rotate(12)">` +
      `<circle cx="-12" cy="-14" r="7" fill="#d89a5a"/><circle cx="12" cy="-14" r="7" fill="#d89a5a"/>` +
      `<circle cx="0" cy="-4" r="14" fill="#f0b870"/><circle cx="-5" cy="-6" r="2.2" fill="#3a2418"/><circle cx="5" cy="-6" r="2.2" fill="#3a2418"/>` +
      `<ellipse cx="0" cy="0" rx="5.5" ry="4.4" fill="#fff0d8"/><circle cx="0" cy="-1.5" r="2" fill="#3a2418"/>` +
      `<ellipse cx="0" cy="14" rx="14" ry="12" fill="#f0b870"/><circle cx="-4" cy="8" r="5" fill="#e8a860"/><circle cx="4" cy="8" r="5" fill="#e8a860"/>` +
      `</g>` +
      bubbleFace(s, -58, -2, 39, "#ffd7b5", "#7a4a2a", "sleep") +
      // tiny sleep bubble
      `<circle cx="-16" cy="-28" r="5" fill="#ffffff" opacity="0.55"/><circle cx="-4" cy="-42" r="7" fill="#ffffff" opacity="0.45"/><circle cx="12" cy="-58" r="9" fill="#ffffff" opacity="0.35"/>` +
      `</g>`,
  );

  // BUNK B — pillow-fight astronaut (right middle)
  s.add(s.halo(432, 466, 140, "#ff9f6b", 0.28, 0.45));
  s.add(
    `<g transform="translate(430 470) rotate(5)">` +
      podFrame(218, 106, "#ffd0b0", "#ff9a6b", "#b04a4a") +
      `<ellipse cx="0" cy="64" rx="56" ry="13" fill="#ff9f6b" opacity="0.26" filter="${s.blur(5)}"/>` +
      // blanket over lap
      `<path d="M-98 44 C-84 22 -52 20 -24 26 C4 32 30 22 54 32 C72 40 90 42 100 46 L-98 46 Z" fill="${s.lin([[0, "#ffe08a"], [0.6, "#ffb347"], [1, "#d87a2a"]])}"/>` +
      `<path d="M-70 34 C-40 42 0 34 34 38 C58 40 78 44 92 44" fill="none" stroke="#fff3c4" stroke-width="4" opacity="0.6"/>` +
      star5(-52, 36, 6, "#fff8e0", 0.9) + star5(-10, 34, 6, "#fff8e0", 0.85) + star5(36, 36, 6, "#fff8e0", 0.9) +
      // body (striped pajamas)
      `<path d="M-38 40 C-44 14 -34 -16 -10 -24 C16 -28 32 -10 30 16 C28 34 18 42 18 42 Z" fill="#ff7a8a"/>` +
      `<path d="M-28 30 C-8 20 4 2 6 -20 M-10 36 C10 26 18 8 20 -12" fill="none" stroke="#ffe6e8" stroke-width="7" opacity="0.85"/>` +
      `<path d="M-16 18 C0 14 10 4 16 -8" fill="none" stroke="#fff3c4" stroke-width="4" stroke-linecap="round" opacity="0.9"/>` +
      // arms: left waving, right holding the swinging pillow
      `<path d="M-30 -6 C-40 -22 -46 -34 -52 -46" fill="none" stroke="#ff7a8a" stroke-width="17" stroke-linecap="round"/>` +
      `<path d="M20 -6 C34 -14 46 -20 56 -24" fill="none" stroke="#ff8a96" stroke-width="17" stroke-linecap="round"/>` +
      // swinging pillow at the right
      `<g transform="translate(72 -22) rotate(-28) scale(0.94)">` +
        `<path d="M-42 0 C-42 -20 -30 -24 -12 -22 C8 -20 36 -22 40 -6 C44 10 30 20 10 18 C-10 16 -32 20 -38 10 C-42 6 -42 2 -42 0 Z" fill="#ffe4ea" stroke="#e8b8c8" stroke-width="2.6"/>` +
        `<path d="M-34 -8 C-26 -16 -8 -16 6 -14" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>` +
        `<path d="M-26 8 C-6 12 16 6 30 4" fill="none" stroke="#e8b8c8" stroke-width="3" stroke-linecap="round" opacity="0.8"/>` +
        star5(0, 0, 7, "#ff8fab", 0.9) +
        `</g>` +
      // motion arcs beside the swinging pillow
      `<path d="M104 -44 C118 -34 122 -16 116 2" fill="none" stroke="#fff3c4" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `<path d="M112 -52 C128 -38 132 -14 124 6" fill="none" stroke="#ffe08a" stroke-width="3" stroke-linecap="round" opacity="0.5" stroke-dasharray="8 8"/>` +
      `<circle cx="-54" cy="-48" r="10" fill="#ffd7b5"/><circle cx="56" cy="-26" r="10" fill="#ffd7b5"/>` +
      bubbleFace(s, -12, -22, 39, "#c98a64", "#2a2440", "laugh") +
      `</g>`,
  );
  // feathers floating around bunk B
  s.add(
    feather(348, 384, -32, 0.9), feather(516, 392, 24, 0.8, "#ffe6f0"), feather(548, 470, -48, 0.75),
    feather(380, 544, 16, 0.85, "#e8f4ff"), feather(470, 576, -12, 0.7, "#fff0d8"), feather(310, 560, 38, 0.65),
  );

  // BUNK C — cosy cocoa astronaut (lower centre)
  s.add(s.halo(298, 648, 165, "#b388ff", 0.28, 0.45));
  s.add(
    `<g transform="translate(298 654) rotate(-4)">` +
      podFrame(254, 110, "#e0d0ff", "#a888f0", "#5a3aa8") +
      `<ellipse cx="0" cy="66" rx="64" ry="14" fill="#b388ff" opacity="0.28" filter="${s.blur(5)}"/>` +
      // pillow left
      `<path d="M-114 -10 C-114 -30 -96 -32 -76 -30 C-60 -28 -50 -26 -48 -8 C-48 12 -60 24 -80 24 C-100 24 -114 16 -114 -10 Z" fill="#fff0f8"/>` +
      `<path d="M-108 -12 C-106 -22 -96 -24 -84 -22" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>` +
      // blanket over legs
      `<path d="M-36 46 C-46 22 -24 10 4 12 C36 14 66 6 86 16 C104 24 116 36 118 48 L-36 48 Z" fill="${s.lin([[0, "#8f7ae8"], [0.55, "#5f4ac8"], [1, "#3a2a98"]])}"/>` +
      `<circle cx="-6" cy="28" r="6" fill="#ffe6a8"/><circle cx="34" cy="24" r="5" fill="#ffe6a8"/><circle cx="70" cy="32" r="6" fill="#ffe6a8"/><circle cx="-30" cy="36" r="4.5" fill="#ffe6a8"/>` +
      `<path d="M-28 24 C-4 34 36 24 70 30 C88 34 102 40 112 46" fill="none" stroke="#c8b8ff" stroke-width="4" opacity="0.6"/>` +
      // torso star pyjamas
      `<path d="M-32 34 C-40 8 -28 -18 -2 -22 C24 -24 38 -6 34 18 C32 32 22 38 22 38 Z" fill="#2f8ab8"/>` +
      star5(-14, 4, 7, "#ffe08a", 0.95) + star5(10, -6, 6, "#ffe08a", 0.9) + star5(16, 16, 5, "#fff3c4", 0.9) + star5(-6, 22, 5, "#fff3c4", 0.85) +
      // arm holding mug
      `<path d="M24 -4 C42 0 54 6 62 12" fill="none" stroke="#3fa0cc" stroke-width="17" stroke-linecap="round"/>` +
      `<g transform="translate(74 8) rotate(6)">` +
        `<rect x="-16" y="-18" width="32" height="30" rx="8" fill="#ff8a6b"/><path d="M16 -10 C30 -10 30 6 16 4" fill="none" stroke="#ff8a6b" stroke-width="6"/>` +
        `<ellipse cx="0" cy="-17" rx="14" ry="5" fill="#8a4a2a"/><ellipse cx="0" cy="-17" rx="10" ry="3.4" fill="#fff0d8"/>` +
        `<circle cx="-4" cy="-18" r="2.4" fill="#fff"/><circle cx="4" cy="-16" r="2.2" fill="#fff"/>` +
        `<path d="M-4 -26 C-8 -34 4 -38 0 -46 M8 -26 C4 -34 14 -38 10 -46" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
        `</g>` +
      `<circle cx="66" cy="13" r="10" fill="#ffd7b5"/>` +
      bubbleFace(s, -12, -36, 40, "#ffd7b5", "#c86a32", "smile") +
      // glowing star nightlight floating at right
      s.halo(102, -28, 34, "#ffe6a8", 0.55, 0.4) + star5(102, -28, 15, "#ffe08a", 1) + `<circle cx="102" cy="-28" r="4" fill="#fffbe8"/>` +
      `</g>`,
  );

  // floating extras: drifting pillow, star plush, slippers, sparkles
  s.add(
    s.halo(552, 330, 46, "#ffb8d8", 0.3, 0.4),
    `<g transform="translate(548 328) rotate(24)">` +
      `<path d="M-32 0 C-32 -16 -20 -18 -4 -16 C14 -14 30 -16 32 -4 C34 8 22 16 6 14 C-10 12 -26 14 -30 8 C-32 4 -32 2 -32 0 Z" fill="#ffc8d8"/>` +
      `<path d="M-24 -6 C-14 -12 0 -12 12 -10" fill="none" stroke="#fff0f6" stroke-width="4" stroke-linecap="round"/>` +
      star5(0, 0, 6, "#fffbe8", 0.9) +
      `</g>`,
    `<g transform="translate(70 594) rotate(-18)">` +
      `<path d="M0 0 C10 -12 36 -12 46 2 C50 12 36 18 20 16 C8 14 -2 8 0 0 Z" fill="#5fd4c8"/>` +
      `<path d="M30 14 C38 22 50 22 54 14" fill="none" stroke="#2a9aa8" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="36" cy="4" r="4" fill="#fff3c4"/>` +
      `</g>`,
    `<g transform="translate(92 630) rotate(10)">` +
      `<path d="M0 0 C10 -12 36 -12 46 2 C50 12 36 18 20 16 C8 14 -2 8 0 0 Z" fill="#ff9a6b"/>` +
      `<path d="M30 14 C38 22 50 22 54 14" fill="none" stroke="#c85a3a" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="36" cy="4" r="4" fill="#fff3c4"/>` +
      `</g>`,
    `<g transform="translate(544 616) rotate(14)">` +
      `<circle cx="0" cy="0" r="20" fill="#ffe08a"/><circle cx="-6" cy="-3" r="2.6" fill="#5a3a2a"/><circle cx="6" cy="-3" r="2.6" fill="#5a3a2a"/>` +
      `<path d="M-5 5 Q0 10 5 5" fill="none" stroke="#a04a3a" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="-12" cy="5" r="4" fill="#ff9a9a" opacity="0.55"/><circle cx="12" cy="5" r="4" fill="#ff9a9a" opacity="0.55"/>` +
      `</g>`,
  );
  s.add(
    sparkle(116, 250, 8, "#ffe6a8", 0.9), sparkle(410, 250, 9, "#7fe8ff", 0.9), sparkle(486, 330, 8, "#ffd0e8", 0.9),
    sparkle(86, 452, 8, "#c8b4ff", 0.85), sparkle(560, 540, 8, "#fff3c4", 0.85), star5(424, 590, 8, "#ffe6a8", 0.9),
    star5(156, 588, 7, "#7fe8ff", 0.85), sparkle(250, 752, 8, "#ffd0e8", 0.85), sparkle(482, 728, 8, "#ffe6a8", 0.85),
  );
  s.vignette(0.38, "#080620");
}

/* ================================================================== */
/* 115 — The Orbit Orchestra                                           */
/* ================================================================== */

export function card115(s: Scene): void {
  const bg = s.lin([
    [0, "#090934"],
    [0.32, "#1a1260"],
    [0.62, "#30208a"],
    [0.84, "#241866"],
    [1, "#100c3c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  s.add(s.halo(300, 206, 360, "#ffb347", 0.42, 0.42));
  // soft fan rays behind the orchestra
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    s.add(
      `<path d="M300 206 L${f(300 + Math.cos(a - 0.07) * 660)} ${f(206 + Math.sin(a - 0.07) * 660)} L${f(300 + Math.cos(a + 0.07) * 660)} ${f(206 + Math.sin(a + 0.07) * 660)} Z" fill="#ffe08a" opacity="${i % 2 ? 0.04 : 0.08}"/>`,
    );
  }
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="120" cy="520" rx="170" ry="140" fill="#5fd4e8" opacity="0.2" filter="${neb}"/>`,
    `<ellipse cx="500" cy="560" rx="180" ry="140" fill="#c05ce8" opacity="0.22" filter="${neb}"/>`,
  );
  s.add(starfield(1151, 100, [0, 0, 600, 740], ["#ffffff", "#ffe9c8", "#ffd0e8", "#cfe6ff", "#fff3b0"], { rMax: 1.9, sparkle: 0.26, sparkleR: 6.5, oMax: 0.95 }));

  // ORBIT STAFF LINES (like a musical staff wrapping the sun)
  const orbit = (rx: number, ry: number, op: number, dash = "") =>
    `<ellipse cx="300" cy="296" rx="${rx}" ry="${ry}" fill="none" stroke="#ffe6a8" stroke-width="${rx > 230 ? 3.6 : 2.8}" opacity="${op}"${dash ? ` stroke-dasharray="${dash}"` : ""} transform="rotate(-8 300 296)"/>`;
  s.add(orbit(192, 88, 0.42), orbit(216, 104, 0.34), orbit(242, 122, 0.44), orbit(270, 140, 0.3, "4 10"));

  // THE SHINING SUN (centre top)
  s.add(s.halo(300, 198, 190, "#ffe08a", 0.6, 0.34));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 360;
    s.add(
      `<g transform="translate(300 198) rotate(${a})">` +
        `<path d="M0 -72 C-20 -90 -16 -114 2 -134 C10 -114 24 -102 16 -82 Z" fill="${i % 2 ? "#ff9f47" : "#ffd166"}"/>` +
        `<path d="M0 -76 C-10 -90 -8 -108 2 -120 C8 -106 14 -96 8 -82 Z" fill="#fff3c4" opacity="0.7"/>` +
        `</g>`,
    );
  }
  s.add(
    `<circle cx="300" cy="198" r="66" fill="${s.radAt([[0, "#fffbe0"], [0.42, "#ffe27a"], [0.82, "#ffb347"], [1, "#f08a3a"]], 280, 172, 100)}"/>` +
      `<path d="M258 152 C276 130 314 122 342 136" fill="none" stroke="#fffbe8" stroke-width="8" stroke-linecap="round" opacity="0.65"/>` +
      `<path d="M266 194 C274 182 288 182 296 194" fill="none" stroke="#7a4320" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M306 194 C314 182 328 182 336 194" fill="none" stroke="#7a4320" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M280 218 Q300 240 322 218" fill="none" stroke="#7a4320" stroke-width="6" stroke-linecap="round"/>` +
      `<circle cx="262" cy="212" r="9" fill="#ff8763" opacity="0.55"/><circle cx="338" cy="212" r="9" fill="#ff8763" opacity="0.55"/>` +
      clef(72, 246, 0.72, "#ffe6a8", 5, 0.55, -8),
  );

  // FLOATING MUSICAL NOTES
  s.add(
    s.halo(118, 212, 34, "#ffd166", 0.35, 0.4), note(118, 216, 0.95, "#ffe08a", { type: "eighth", rot: -10 }),
    s.halo(486, 216, 34, "#7fe8ff", 0.35, 0.4), note(486, 220, 0.9, "#7fe8ff", { type: "beamed", rot: 8 }),
    note(194, 146, 0.76, "#ff9fd8", { type: "single", rot: -14 }),
    note(406, 148, 0.8, "#fff3c4", { type: "eighth", rot: 10 }),
    note(92, 396, 0.85, "#7fe8ff", { type: "single", rot: -8 }),
    note(512, 384, 0.85, "#ffe08a", { type: "beamed", rot: 6 }),
    note(304, 118, 0.7, "#ffffff", { type: "eighth", rot: 4 }),
    note(196, 232, 0.62, "#ffd166", { type: "beamed", rot: -6 }),
    sparkle(236, 132, 7, "#fff3c4", 0.9), sparkle(360, 264, 7, "#ffffff", 0.85), sparkle(142, 326, 6, "#ffd0e8", 0.85),
  );

  // LEFT PLANET — trumpet player
  s.add(s.halo(108, 300, 86, "#ff8fab", 0.35, 0.42));
  s.add(ringedPlanet(s, 110, 296, 33, "#ffe6ee", "#ff8fab", "#a83a78", "#ffe6a8", -16, 0.22));
  s.add(
    // face + bow tie
    `<path d="M96 294 Q100 288 104 294 M116 294 Q120 288 124 294" fill="none" stroke="#5a2248" stroke-width="3.4" stroke-linecap="round"/>` +
      `<path d="M104 304 Q110 310 116 304" fill="none" stroke="#5a2248" stroke-width="3.2" stroke-linecap="round"/>` +
      `<circle cx="94" cy="302" r="4.4" fill="#ffd0c0" opacity="0.65"/><circle cx="126" cy="302" r="4.4" fill="#ffd0c0" opacity="0.65"/>` +
      `<path d="M110 328 L98 320 L98 340 Z" fill="#5fd4e8"/><path d="M110 328 L122 320 L122 340 Z" fill="#5fd4e8"/><circle cx="110" cy="330" r="5" fill="#fff3c4"/>` +
      // little arms + golden horn
      `<path d="M132 294 C142 294 148 298 152 302" fill="none" stroke="#ff8fab" stroke-width="9" stroke-linecap="round"/>` +
      `<path d="M132 316 C142 318 150 318 156 314" fill="none" stroke="#ff8fab" stroke-width="9" stroke-linecap="round"/>` +
      `<path d="M150 302 L188 272 C204 274 210 302 194 312 L156 328 Z" fill="${s.linAt([[0, "#fff6c8"], [0.45, "#ffd166"], [1, "#e08a2a"]], 150, 300, 198, 288)}"/>` +
      `<ellipse cx="198" cy="292" rx="13" ry="22" fill="#ffe08a" transform="rotate(28 198 292)"/><ellipse cx="198" cy="292" rx="8" ry="15" fill="#c9742a" transform="rotate(28 198 292)"/>` +
      `<path d="M162 302 L176 292 M166 310 L180 300" stroke="#fffbe8" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `<circle cx="150" cy="302" r="7" fill="#ff8fab"/><circle cx="155" cy="325" r="7" fill="#ff8fab"/>`,
  );

  // RIGHT PLANET — singing soprano
  s.add(s.halo(494, 296, 86, "#5fd4e8", 0.35, 0.42));
  s.add(
    `<circle cx="494" cy="296" r="36" fill="${s.radAt([[0, "#e0fbff"], [0.5, "#5fd4e8"], [0.86, "#2a7aa8"], [1, "#1a4a80"]], 480, 280, 56)}"/>` +
      `<path d="M460 286 Q494 302 528 286" fill="none" stroke="#bff6ff" stroke-width="6" opacity="0.6"/>` +
      `<path d="M462 312 Q494 328 526 312" fill="none" stroke="#1a5a8a" stroke-width="7" opacity="0.45"/>` +
      `<path d="M470 276 C480 264 500 262 512 270" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.5"/>` +
      // singing face
      `<path d="M476 290 Q482 282 488 290 M504 290 Q510 282 516 290" fill="none" stroke="#143a5a" stroke-width="4" stroke-linecap="round"/>` +
      `<ellipse cx="496" cy="308" rx="7.5" ry="9.5" fill="#6a2a4a"/><ellipse cx="496" cy="312" rx="4.4" ry="4" fill="#ff9a9a"/>` +
      `<circle cx="472" cy="300" r="5.4" fill="#ffb0a8" opacity="0.6"/><circle cx="520" cy="300" r="5.4" fill="#ffb0a8" opacity="0.6"/>` +
      // arms raised, bow tie
      `<path d="M464 304 C448 298 438 288 432 276" fill="none" stroke="#4fc4d8" stroke-width="10" stroke-linecap="round"/><circle cx="432" cy="274" r="8" fill="#bff6ff"/>` +
      `<path d="M526 304 C542 298 552 288 558 276" fill="none" stroke="#4fc4d8" stroke-width="10" stroke-linecap="round"/><circle cx="558" cy="274" r="8" fill="#bff6ff"/>` +
      `<path d="M494 330 L482 322 L482 340 Z" fill="#ffd166"/><path d="M494 330 L506 322 L506 340 Z" fill="#ffd166"/><circle cx="494" cy="331" r="4.6" fill="#ff8fab"/>` +
      `<path d="M466 336 L474 352 L470 356 M522 336 L514 352 L518 356" stroke="#4fc4d8" stroke-width="9" stroke-linecap="round" fill="none"/>`,
  );
  s.add(note(546, 330, 0.7, "#7fe8ff", { type: "eighth", rot: 14 }), note(568, 358, 0.56, "#fff3c4", { type: "single", rot: 8 }));

  // LOWER-LEFT CRESCENT MOON HARP
  s.add(s.halo(102, 486, 92, "#ffe08a", 0.42, 0.4));
  s.add(
    `<g transform="rotate(-6 102 486)">` +
      crescent(102, 486, 48, "#ffe9b0", -30, 1) +
      `<path d="M92 440 C112 444 132 462 134 486 C134 508 120 526 100 534" fill="none" stroke="#ffe9b0" stroke-width="7" stroke-linecap="round"/>` +
      `<g stroke="#fffbe8" stroke-width="2.6" opacity="0.9"><path d="M96 450 L96 524 M106 446 L106 534 M116 452 L116 530 M126 464 L126 516 M134 480 L134 502"/></g>` +
      `<circle cx="58" cy="520" r="15" fill="#ffe6a8" opacity="0.9"/><circle cx="58" cy="520" r="9" fill="#ffb347"/>` +
      `</g>`,
    note(60, 402, 0.66, "#ffe08a", { type: "beamed", rot: -8 }), note(172, 476, 0.58, "#fff3c4", { type: "single", rot: 10 }),
    sparkle(156, 430, 7, "#fff3c4", 0.9),
  );

  // LOWER-RIGHT PLANET — little drummer
  s.add(s.halo(494, 544, 86, "#b388ff", 0.35, 0.42));
  s.add(
    `<circle cx="494" cy="540" r="31" fill="${s.radAt([[0, "#f4e8ff"], [0.5, "#b388ff"], [0.86, "#6a4ac8"], [1, "#3a2a98"]], 482, 524, 46)}"/>` +
      `<path d="M466 534 Q494 548 522 534" fill="none" stroke="#e0d0ff" stroke-width="5" opacity="0.6"/>` +
      `<path d="M476 538 Q482 532 488 538 M500 538 Q506 532 512 538" fill="none" stroke="#2a2058" stroke-width="3.6" stroke-linecap="round"/>` +
      `<path d="M484 550 Q494 560 504 550" fill="none" stroke="#2a2058" stroke-width="3.4" stroke-linecap="round"/>` +
      `<circle cx="472" cy="546" r="4.4" fill="#ffb0d8" opacity="0.6"/><circle cx="516" cy="546" r="4.4" fill="#ffb0d8" opacity="0.6"/>` +
      `<path d="M490 570 L480 562 L480 578 Z" fill="#ffd166"/><path d="M490 570 L500 562 L500 578 Z" fill="#ffd166"/><circle cx="490" cy="571" r="4" fill="#ff8fab"/>` +
      // arms with drumsticks
      `<path d="M466 552 C452 564 444 578 440 592" fill="none" stroke="#a888f0" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M522 552 C536 564 544 578 548 592" fill="none" stroke="#a888f0" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M440 590 L430 612 M548 590 L558 612" stroke="#e8c08a" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="438" cy="594" r="7" fill="#ffd7b5"/><circle cx="550" cy="594" r="7" fill="#ffd7b5"/>` +
      // drum
      `<ellipse cx="494" cy="610" rx="52" ry="15" fill="#7a2a5a"/>` +
      `<path d="M442 610 C442 640 546 640 546 610 Z" fill="${s.linAt([[0, "#ffb08a"], [0.5, "#ff7a6b"], [1, "#b8425a"]], 442, 606, 546, 630)}"/>` +
      `<ellipse cx="494" cy="606" rx="52" ry="14" fill="#fff3dc"/><ellipse cx="494" cy="606" rx="40" ry="9" fill="#ffe0b8"/>` +
      `<path d="M452 622 L466 634 L478 622 L492 634 L506 622 L520 634 L532 622" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M498 626 L504 632" stroke="#3a2058" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      `<path d="M432 600 C424 606 420 614 420 622 M556 600 C564 606 568 614 568 622" fill="none" stroke="#fff3c4" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`,
  );
  s.add(sparkle(560, 512, 7, "#fff3c4", 0.9), sparkle(424, 508, 6, "#ffd0e8", 0.85));

  // tiny moons drifting
  s.add(
    `<circle cx="228" cy="212" r="11" fill="#fff3d0"/><circle cx="224" cy="210" r="4" fill="#f0d098" opacity="0.7"/>`,
    `<circle cx="388" cy="380" r="9" fill="#d8f4ff"/><circle cx="385" cy="378" r="3.4" fill="#a8d4f0" opacity="0.75"/>`,
    `<circle cx="322" cy="424" r="8" fill="#ffd6ec"/><circle cx="320" cy="422" r="3" fill="#f0b0d0" opacity="0.75"/>`,
    strokePath("M212 208 C228 190 252 190 268 204", "#ffe6a8", 2.6, 'opacity="0.55" stroke-dasharray="5 8"'),
    strokePath("M372 384 C384 394 402 392 414 378", "#ffe6a8", 2.4, 'opacity="0.5" stroke-dasharray="5 8"'),
  );

  // THE CONDUCTOR on a floating podium
  s.add(s.halo(238, 602, 150, "#ffe6a8", 0.36, 0.42));
  // podium
  s.add(
    `<ellipse cx="238" cy="706" rx="82" ry="24" fill="${s.linAt([[0, "#8f70e0"], [0.55, "#4f3aa8"], [1, "#221a5a"]], 156, 690, 320, 724)}"/>` +
      `<path d="M164 700 A82 24 0 0 1 314 698" fill="none" stroke="#d8c8ff" stroke-width="5" stroke-linecap="round" opacity="0.6"/>` +
      `<ellipse cx="208" cy="716" rx="24" ry="8" fill="#3a2e88" opacity="0.7"/><ellipse cx="272" cy="712" rx="16" ry="6" fill="#3a2e88" opacity="0.6"/>` +
      `<path d="M170 724 L188 748 L198 728 Z" fill="#6a52c8" opacity="0.8"/><path d="M294 720 L322 740 L304 706 Z" fill="#b388ff" opacity="0.7"/>`,
  );
  // conductor figure
  s.add(
    `<g transform="translate(238 692) scale(1.04)">` +
      `<ellipse cx="0" cy="6" rx="46" ry="10" fill="#1a1648" opacity="0.5"/>` +
      // legs & boots
      `<path d="M-12 -36 L-12 -6 M10 -36 L10 -6" stroke="#22205e" stroke-width="16" stroke-linecap="round"/>` +
      `<ellipse cx="-15" cy="-2" rx="14" ry="7" fill="#2a2050"/><ellipse cx="13" cy="-2" rx="14" ry="7" fill="#2a2050"/>` +
      // left arm out
      `<path d="M-24 -96 C-44 -88 -58 -78 -68 -66" fill="none" stroke="#34348a" stroke-width="18" stroke-linecap="round"/><circle cx="-70" cy="-64" r="9.5" fill="#ffd7b5"/>` +
      // tailcoat
      `<path d="M-26 -104 C-36 -80 -34 -54 -48 -26 L-22 -34 L-14 -16 L-2 -16 L10 -34 L28 -26 L24 -60 C28 -78 26 -92 22 -104 Z" fill="${s.linAt([[0, "#4a4ab0"], [0.5, "#2c2c7a"], [1, "#18164c"]], -34, -100, 28, -20)}"/>` +
      `<path d="M-34 -56 C-38 -46 -42 -38 -46 -30" fill="none" stroke="#7a7ae0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      // shirt, bow tie, buttons
      `<path d="M-12 -102 L12 -102 L6 -52 L-4 -52 Z" fill="#fff3dc"/>` +
      `<path d="M0 -100 L-16 -108 L-16 -92 Z" fill="#ff7a6b"/><path d="M0 -100 L16 -108 L16 -92 Z" fill="#ff7a6b"/><circle cx="0" cy="-100" r="5" fill="#ffd166"/>` +
      `<circle cx="1" cy="-78" r="3" fill="#ffd166"/><circle cx="1" cy="-64" r="3" fill="#ffd166"/>` +
      // raised arm + baton
      `<path d="M22 -96 C36 -112 48 -126 58 -140" fill="none" stroke="#3a3a96" stroke-width="18" stroke-linecap="round"/>` +
      `<circle cx="60" cy="-143" r="9.5" fill="#ffd7b5"/>` +
      `<path d="M60 -145 L98 -184" stroke="#fff3c4" stroke-width="5.5" stroke-linecap="round" filter="${s.glow(3, 2)}"/>` +
      `<circle cx="100" cy="-186" r="11" fill="#ffe08a" opacity="0.5"/><circle cx="100" cy="-186" r="5.5" fill="#ffffff"/>` +
      // head
      `<circle cx="0" cy="-133" r="30" fill="${s.radAt([[0, "#ffe6c8"], [0.6, "#ffd0a8"], [1, "#e0a882"]], -10, -144, 40)}"/>` +
      `<circle cx="-29" cy="-128" r="9" fill="#f2f0ff"/><circle cx="29" cy="-128" r="9" fill="#f2f0ff"/>` +
      `<path d="M-29 -138 C-36 -164 -12 -174 2 -166 C18 -174 38 -160 30 -136 C24 -152 8 -152 0 -148 C-10 -154 -22 -150 -29 -138 Z" fill="#f2f0ff"/>` +
      `<path d="M-20 -134 Q-12 -142 -4 -134 M4 -134 Q12 -142 20 -134" fill="none" stroke="#3a3050" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M-5 -122 Q-2 -126 2 -122 Q5 -126 8 -121" fill="none" stroke="#d8a07a" stroke-width="3.4" stroke-linecap="round"/>` +
      `<path d="M0 -118 C-10 -128 -26 -124 -28 -114 C-18 -118 -8 -114 0 -110 C8 -114 18 -118 28 -114 C26 -124 10 -128 0 -118 Z" fill="#ffffff"/>` +
      `<path d="M-10 -106 Q0 -98 10 -106" fill="none" stroke="#a04a3a" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="-20" cy="-112" r="6" fill="#ff9a9a" opacity="0.55"/><circle cx="20" cy="-112" r="6" fill="#ff9a9a" opacity="0.55"/>` +
      `</g>`,
  );
  // baton swirl sweeping up into the orbit
  s.add(
    `<path d="M344 496 C394 452 430 402 438 346 C442 320 432 292 414 270" fill="none" stroke="#ffe6a8" stroke-width="5" stroke-linecap="round" opacity="0.55" stroke-dasharray="14 12"/>`,
    `<path d="M354 486 C396 446 422 404 430 356" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>`,
    sparkle(352, 488, 10, "#fff3c4", 0.95), sparkle(408, 420, 8, "#ffe6a8", 0.9), sparkle(436, 356, 7, "#ffffff", 0.9),
  );

  // foreground clouds & sparkles
  s.add(
    cloudBank(750, 24, 200, s.lin([[0, "#32267c"], [1, "#120e3e"]]), 0.5, 820, 0.96),
    cloudBank(786, 24, 170, "#0e0b30", 2.2, 820, 1),
    cloud(54, 754, 200, "#3a2e88", 0.85), cloud(550, 758, 200, "#34287c", 0.85),
  );
  s.add(
    sparkle(66, 598, 8, "#ffe6a8", 0.9), sparkle(410, 590, 8, "#7fe8ff", 0.9), star5(540, 650, 8, "#ffd0e8", 0.9),
    star5(170, 640, 7, "#ffe6a8", 0.88), sparkle(306, 720, 7, "#c8b4ff", 0.85), sparkle(486, 706, 8, "#fff3c4", 0.85),
  );
  s.vignette(0.38, "#07061f");
}

/* ================================================================== */
/* 116 — The Galactic Train Station                                    */
/* ================================================================== */

export function card116(s: Scene): void {
  const bg = s.lin([
    [0, "#140e40"],
    [0.28, "#321866"],
    [0.54, "#5a267c"],
    [0.76, "#8f3c7e"],
    [1, "#c05a78"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="480" cy="180" rx="200" ry="140" fill="#ffb347" opacity="0.24" filter="${neb}"/>`,
    `<ellipse cx="110" cy="300" rx="180" ry="150" fill="#5fd4e8" opacity="0.2" filter="${neb}"/>`,
    `<ellipse cx="300" cy="640" rx="260" ry="140" fill="#ff8fb8" opacity="0.24" filter="${neb}"/>`,
  );
  s.add(starfield(1161, 105, [0, 0, 600, 620], ["#ffffff", "#ffe9c8", "#ffd0e8", "#cfe6ff"], { rMax: 1.9, sparkle: 0.26, sparkleR: 6.5, oMax: 0.95 }));
  s.add(s.halo(78, 112, 110, "#8fd8ff", 0.35, 0.42), ringedPlanet(s, 78, 114, 34, "#e0f4ff", "#7a9ae8", "#3a3a98", "#ffe6a8", -18, 0.2));
  s.add(s.halo(544, 90, 76, "#ffe9b8", 0.42, 0.4), crescent(544, 90, 26, "#fff3d0", 200, 0.95));
  s.add(sparkle(210, 86, 9, "#fff3c4", 0.9), sparkle(398, 60, 8, "#ffd0e8", 0.9), star5(320, 110, 8, "#ffe6a8", 0.85), sparkle(584, 176, 8, "#cfe6ff", 0.9));

  // STAR RAIL curving in from the upper right to the platform
  const track = "M650 288 C584 312 538 352 484 394 C438 430 382 468 328 494 C302 506 282 514 258 524";
  s.add(s.halo(420, 420, 220, "#ffd0a8", 0.25, 0.45));
  s.add(
    `<path d="${track}" fill="none" stroke="${s.linAt([[0, "#ffe6a8", 0.4], [1, "#c8a4ff", 0.2]], 600, 290, 260, 520)}" stroke-width="44" stroke-linecap="round" filter="${s.blur(9)}"/>`,
    `<path d="${track}" fill="none" stroke="${s.linAt([[0, "#8a6ae0"], [0.5, "#b88ae8"], [1, "#ffd98a"]], 600, 290, 260, 520)}" stroke-width="26" stroke-linecap="round" opacity="0.92"/>`,
    `<path d="${track}" fill="none" stroke="#2a1c62" stroke-width="34" stroke-linecap="butt" stroke-dasharray="5 23" opacity="0.55"/>`,
    `<path d="${track}" fill="none" stroke="#fff6dc" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="36 22" opacity="0.92"/>`,
    `<path d="M646 306 C578 330 532 368 480 408 C434 442 380 478 328 504" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="3 20" opacity="0.7"/>`,
  );
  // sparkles along the track
  s.add(
    sparkle(566, 350, 8, "#fff3c4", 0.9), sparkle(526, 408, 7, "#ffffff", 0.9), sparkle(458, 436, 8, "#ffe6a8", 0.9),
    sparkle(398, 480, 7, "#ffd0e8", 0.9), sparkle(342, 512, 8, "#fff3c4", 0.9), star5(606, 366, 8, "#ffe6a8", 0.9),
    star5(490, 462, 7, "#ffd0e8", 0.85), sparkle(288, 548, 8, "#ffffff", 0.9),
  );

  // STAR SMOKE from the locomotive (drifting up-left)
  for (const [px, py, pr, po] of [
    [386, 306, 18, 0.5], [358, 280, 24, 0.46], [322, 256, 30, 0.4], [280, 236, 34, 0.34], [236, 224, 28, 0.28],
  ] as const) {
    s.add(`<circle cx="${px}" cy="${py}" r="${pr}" fill="#f0e0ff" opacity="${po}" filter="${s.blur(3)}"/>`);
  }
  s.add(star5(376, 286, 8, "#ffe08a", 0.95), star5(340, 250, 7, "#ffd0e8", 0.9), star5(300, 222, 6, "#c8f0ff", 0.9), sparkle(406, 282, 8, "#ffffff", 0.9), sparkle(264, 208, 7, "#ffe6a8", 0.85));

  // THE STAR TRAIN (arriving from upper right)
  s.add(s.halo(396, 394, 90, "#ffe08a", 0.55, 0.4));
  const tealG = s.lin([[0, "#d8fff8"], [0.4, "#5fe0d0"], [0.75, "#2a9ab8"], [1, "#1a5a8a"]]);
  const coralG = s.lin([[0, "#ffd0b8"], [0.5, "#ff8a6b"], [1, "#b8425a"]]);
  const goldB = s.lin([[0, "#fff3c4"], [0.5, "#ffd166"], [1, "#d88a2a"]]);
  const winG = s.lin([[0, "#fffbe0"], [0.55, "#ffe08a"], [1, "#ffb347"]]);
  s.add(
    `<g transform="translate(466 366) rotate(-24) scale(0.82)">` +
      // beam from headlight
      `<path d="M-108 -4 L-236 -58 L-236 54 Z" fill="${s.linAt([[0, "#fff3b0", 0.65], [1, "#ffe08a", 0]], -108, -4, -236, 0)}" filter="${s.blur(4)}"/>` +
      // wheels
      `<g>` +
      [-44, 14, 94, 146].map((wx) => `<circle cx="${wx}" cy="34" r="15" fill="#1c1a4a"/><circle cx="${wx}" cy="34" r="9.5" fill="none" stroke="${goldB}" stroke-width="4"/><circle cx="${wx}" cy="34" r="4" fill="#ff8a6b"/><path d="M${wx - 9} 34 L${wx + 9} 34 M${wx} 25 L${wx} 43" stroke="#ffd166" stroke-width="2.4" opacity="0.8"/>`).join("") +
      `<path d="M-44 34 L146 34" stroke="#d8c8ff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      `</g>` +
      // cowcatcher
      poly([[-104, 28], [-80, 28], [-88, 48], [-114, 44]], "#ff8a6b") +
      poly([[-100, 32], [-84, 32], [-88, 44], [-108, 42]], "#ffd166") +
      // coupling
      `<rect x="48" y="14" width="20" height="10" rx="4" fill="#ffd166"/>` +
      // carriage
      `<rect x="64" y="-58" width="110" height="92" rx="18" fill="${s.lin([[0, "#fff0f8"], [0.5, "#c8b0f0"], [1, "#7a66c8"]])}"/>` +
      `<rect x="58" y="-70" width="122" height="16" rx="8" fill="${coralG}"/><rect x="70" y="-72" width="98" height="6" rx="3" fill="#ffd8c8" opacity="0.6"/>` +
      `<rect x="64" y="18" width="110" height="8" fill="${goldB}" opacity="0.9"/>` +
      `<rect x="76" y="-46" width="34" height="34" rx="9" fill="${winG}"/><rect x="122" y="-46" width="34" height="34" rx="9" fill="${winG}"/>` +
      `<circle cx="94" cy="-24" r="9" fill="#6a4ac8" opacity="0.65"/><circle cx="94" cy="-36" r="5.5" fill="#6a4ac8" opacity="0.65"/>` +
      `<circle cx="138" cy="-26" r="8" fill="#c85a8a" opacity="0.6"/><circle cx="138" cy="-37" r="5" fill="#c85a8a" opacity="0.6"/>` +
      star5(118, 6, 8, "#ffd166", 0.95) +
      // locomotive boiler
      `<rect x="-104" y="-36" width="112" height="72" rx="33" fill="${tealG}"/>` +
      `<path d="M-78 -34 L-78 34 M-34 -35 L-34 35" stroke="${goldB}" stroke-width="7" opacity="0.92"/>` +
      `<path d="M-100 -22 C-84 -30 -70 -32 -54 -30" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.55"/>` +
      star5(-56, 8, 9, "#fff3c4", 0.95) +
      // headlight
      `<circle cx="-102" cy="-2" r="18" fill="${goldB}"/><circle cx="-103" cy="-2" r="12.5" fill="#fffbe0"/><circle cx="-106" cy="-6" r="4" fill="#ffffff"/>` +
      // smokestack + dome
      `<path d="M-80 -34 L-74 -74 L-52 -74 L-46 -34 Z" fill="#1f7a98"/><rect x="-78" y="-62" width="32" height="9" rx="4" fill="${goldB}"/><ellipse cx="-63" cy="-76" rx="16" ry="6" fill="#2a8ab0"/><ellipse cx="-63" cy="-77" rx="9" ry="3.4" fill="#8ff0e8"/>` +
      `<path d="M-28 -34 C-28 -54 0 -54 0 -34 Z" fill="${goldB}"/>` +
      // cab
      `<rect x="0" y="-70" width="58" height="106" rx="15" fill="${coralG}"/>` +
      `<rect x="-8" y="-82" width="74" height="17" rx="8" fill="#2a8ab0"/><rect x="-2" y="-84" width="62" height="6" rx="3" fill="#8ff0e8" opacity="0.65"/>` +
      `<rect x="10" y="-60" width="40" height="40" rx="10" fill="${winG}"/>` +
      `<circle cx="30" cy="-38" r="11" fill="#4a2a6a" opacity="0.62"/><circle cx="30" cy="-52" r="7" fill="#4a2a6a" opacity="0.62"/>` +
      `<rect x="0" y="18" width="58" height="8" fill="${goldB}" opacity="0.9"/>` +
      star5(30, 2, 8, "#fff3c4", 0.95) +
      `<circle cx="10" cy="-64" r="3.4" fill="#fff" opacity="0.7"/><circle cx="44" cy="-10" r="3.4" fill="#fff" opacity="0.55"/>` +
      // whistles / steam puffs
      `<path d="M-16 -70 L-20 -86 L-8 -86" fill="none" stroke="${goldB}" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="-14" cy="-92" r="7" fill="#fff3dc" opacity="0.75"/><circle cx="-2" cy="-98" r="9" fill="#fff3dc" opacity="0.6"/>` +
      `</g>`,
  );

  // floating platform rock underside
  s.add(
    `<path d="M84 612 C146 638 300 650 414 620 C382 674 330 712 244 724 C162 714 112 672 84 612 Z" fill="${s.linAt([[0, "#6a58b8"], [0.5, "#3a2e82"], [1, "#1e1854"]], 84, 612, 420, 720)}"/>`,
    `<path d="M164 720 L180 752 L196 724 Z" fill="#8f7ae8" opacity="0.8"/><path d="M312 720 L336 750 L344 712 Z" fill="#ff9fd8" opacity="0.7"/>`,
    `<ellipse cx="236" cy="688" rx="42" ry="12" fill="#2a2268" opacity="0.6"/><ellipse cx="342" cy="674" rx="28" ry="9" fill="#2a2268" opacity="0.55"/>`,
    `<path d="M120 644 C150 664 184 676 216 682" fill="none" stroke="#a894ff" stroke-width="5" stroke-linecap="round" opacity="0.45"/>`,
  );
  // clouds wrapping the platform
  s.add(
    cloud(88, 656, 260, "#f09ccc", 0.85), cloud(430, 648, 270, "#c890e8", 0.85),
    cloud(280, 704, 320, "#9a74d0", 0.9), cloud(120, 724, 220, "#7a5ac0", 0.85), cloud(478, 718, 220, "#6a4cb0", 0.85),
    cloud(300, 766, 300, "#5a409c", 0.9),
  );

  // PLATFORM SLAB
  s.add(
    `<path d="M36 556 C60 536 424 534 458 556 L434 618 C304 634 154 632 58 616 Z" fill="${s.linAt([[0, "#efe6ff"], [0.35, "#b8a6e8"], [0.75, "#7a68b8"], [1, "#4a3c8a"]], 300, 540, 300, 630)}"/>`,
    `<path d="M36 556 C70 540 424 538 458 556 C426 576 74 578 36 556 Z" fill="${s.linAt([[0, "#fff6f0"], [0.6, "#e0d2f8"], [1, "#b8a6e8"]], 60, 540, 440, 574)}"/>`,
    `<path d="M40 558 C84 574 418 574 454 556" fill="none" stroke="#ffe6a8" stroke-width="4.5" opacity="0.85"/>`,
    `<path d="M62 608 C162 624 310 624 432 608" fill="none" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
    // front panel details
    `<rect x="104" y="592" width="78" height="16" rx="8" fill="#4a3c8a" opacity="0.55"/><rect x="236" y="596" width="118" height="16" rx="8" fill="#4a3c8a" opacity="0.5"/><rect x="388" y="590" width="34" height="14" rx="7" fill="#4a3c8a" opacity="0.55"/>`,
    star5(204, 606, 8, "#ffe08a", 0.9) + star5(324, 610, 7, "#ffd0e8", 0.85) + star5(110, 610, 6, "#bff6ff", 0.85),
  );

  // CANOPY (glass arch, posts, clock, lamp)
  // posts
  s.add(
    `<rect x="96" y="356" width="10" height="200" rx="5" fill="${s.lin([[0, "#fff3e0"], [1, "#c8a888"]])}"/>` +
      `<path d="M86 552 L116 552 L112 566 L90 566 Z" fill="#ffd166"/><path d="M88 356 C76 346 76 334 90 330 C86 342 92 348 100 350" fill="none" stroke="#ffe6d8" stroke-width="6" stroke-linecap="round"/>` +
      `<rect x="316" y="356" width="10" height="200" rx="5" fill="${s.lin([[0, "#fff3e0"], [1, "#c8a888"]])}"/>` +
      `<path d="M306 552 L336 552 L332 566 L310 566 Z" fill="#ffd166"/><path d="M334 356 C346 346 346 334 332 330 C336 342 330 348 322 350" fill="none" stroke="#ffe6d8" stroke-width="6" stroke-linecap="round"/>`,
  );
  // glass arch roof
  const roofG = s.linAt([[0, "#bff6ff"], [0.45, "#6fd4e8"], [0.8, "#7a8ae0"], [1, "#b388ff"]], 90, 250, 330, 370);
  s.add(
    `<path d="M70 362 C86 282 150 246 214 244 C284 246 344 284 356 350 L330 356 C318 304 270 276 214 274 C160 276 112 302 96 368 Z" fill="${roofG}" opacity="0.88" stroke="#ffe6d8" stroke-width="5" stroke-linejoin="round"/>`,
    `<path d="M116 334 L100 302 M164 284 L158 254 M214 274 L214 244 M264 282 L272 252 M308 314 L324 290" stroke="#ffe6d8" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
    `<path d="M114 300 C140 272 176 256 214 254" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    // scalloped trim under arch
    `<path d="M104 366 Q122 382 140 358 Q158 376 178 350 Q196 366 214 342 Q232 366 250 350 Q270 376 288 358 Q306 382 326 356" fill="none" stroke="#ffe6a8" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    // star finial at apex
    `<path d="M214 244 L214 226" stroke="#ffe6d8" stroke-width="5" stroke-linecap="round"/>`,
    s.halo(214, 220, 34, "#ffe08a", 0.55, 0.4),
    star5(214, 218, 14, "#ffe08a", 1) + `<circle cx="214" cy="218" r="4.5" fill="#fffbe8"/>`,
  );
  // hanging station clock (no numerals)
  s.add(
    `<path d="M214 268 L214 322" stroke="#ffe6d8" stroke-width="4" stroke-dasharray="5 5"/>`,
    s.halo(214, 356, 62, "#ffd27a", 0.5, 0.4),
    clockDial(s, 214, 356, 35, "#fff6e0", "#ffb347", "#3a2e6e", 62, 300, { ticks: 12, major: 4, rimW: 6 }),
    `<circle cx="214" cy="318" r="7" fill="#ffd166"/><path d="M176 356 C176 336 190 324 206 320" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
  );
  // lamp post right
  s.add(
    `<path d="M414 554 L414 452 C414 432 432 424 450 424" fill="none" stroke="#ffe6d8" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M404 554 L424 554 L420 566 L408 566 Z" fill="#ffd166"/>` +
      `<path d="M450 424 L450 436" stroke="#ffe6d8" stroke-width="4"/>` +
      s.halo(450, 460, 50, "#ffd27a", 0.6, 0.4),
    `<path d="M436 440 L464 440 L468 470 L432 470 Z" fill="${s.lin([[0, "#fffbe0"], [0.5, "#ffe08a"], [1, "#ffb347"]], 0, 0, 0, 1)}"/>` +
      `<path d="M432 470 L468 470 L460 480 L440 480 Z" fill="#c9743a"/><path d="M448 440 L452 440 L454 470 L446 470 Z" fill="#c9743a" opacity="0.7"/>` +
      `<circle cx="450" cy="456" r="7" fill="#fffbe8"/>` +
      `<path d="M440 408 C440 400 460 400 460 408 Z" fill="#ff8a6b"/>`,
  );

  // TRAVELERS with suitcases (waiting on the platform)
  // 1) bear-ish child in teal coat, waving, coral suitcase
  s.add(
    s.halo(132, 566, 66, "#5fd4e8", 0.28, 0.42),
    `<ellipse cx="134" cy="600" rx="42" ry="9" fill="#4a3c8a" opacity="0.35"/>` +
      // suitcase
      `<g transform="translate(178 586) rotate(8)">` +
        `<rect x="-25" y="-18" width="50" height="38" rx="9" fill="#ff8a6b"/><rect x="-25" y="-8" width="50" height="7" fill="#ffd166"/>` +
        `<path d="M-10 -18 C-10 -30 10 -30 10 -18" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>` +
        star5(0, 6, 7, "#fff3c4", 0.95) + `<circle cx="-16" cy="12" r="4" fill="#ffd0c0" opacity="0.8"/>` +
        `</g>` +
      // legs
      `<path d="M118 580 L118 598 M142 580 L142 598" stroke="#2a5a8a" stroke-width="14" stroke-linecap="round"/>` +
      `<ellipse cx="112" cy="600" rx="12" ry="6" fill="#3a2a50"/><ellipse cx="138" cy="600" rx="12" ry="6" fill="#3a2a50"/>` +
      // body coat
      `<path d="M100 540 C96 562 102 584 118 588 L144 588 C158 582 160 558 154 538 C142 528 112 528 100 540 Z" fill="${s.lin([[0, "#8ff0e0"], [0.5, "#3fb8c0"], [1, "#1f7a98"]])}"/>` +
      `<path d="M126 538 L126 588" stroke="#1f6a88" stroke-width="3" opacity="0.55"/>` +
      `<circle cx="134" cy="552" r="4.4" fill="#ffd166"/><circle cx="134" cy="570" r="4.4" fill="#ffd166"/>` +
      `<path d="M116 538 C124 548 136 548 142 538" fill="none" stroke="#ffe6a8" stroke-width="5" stroke-linecap="round"/>` +
      // arm holding suitcase
      `<path d="M148 548 C162 552 172 560 176 568" fill="none" stroke="#2fa8b8" stroke-width="14" stroke-linecap="round"/><circle cx="177" cy="570" r="8" fill="#ffd7b5"/>` +
      // waving arm
      `<path d="M104 546 C92 530 88 514 90 500" fill="none" stroke="#2fa8b8" stroke-width="14" stroke-linecap="round"/><circle cx="90" cy="497" r="8.5" fill="#ffd7b5"/>` +
      // head + ears + hat
      `<circle cx="118" cy="490" r="14" fill="#ffd7b5"/><circle cx="142" cy="490" r="14" fill="#ffd7b5"/>` +
      `<circle cx="130" cy="512" r="29" fill="${s.radAt([[0, "#fff0d8"], [0.6, "#ffd7b0"], [1, "#d89a78"]], 120, 498, 40)}"/>` +
      `<path d="M104 506 C104 476 156 476 156 506 C148 494 112 494 104 506 Z" fill="#ff8a6b"/>` +
      `<circle cx="130" cy="474" r="8" fill="#fff3c4"/>` +
      `<circle cx="120" cy="514" r="3.4" fill="#3a2a3a"/><circle cx="140" cy="514" r="3.4" fill="#3a2a3a"/>` +
      `<circle cx="121" cy="512.8" r="1.1" fill="#fff"/><circle cx="141" cy="512.8" r="1.1" fill="#fff"/>` +
      `<path d="M124 524 Q130 530 136 524" fill="none" stroke="#a04a3a" stroke-width="3.2" stroke-linecap="round"/>` +
      `<circle cx="112" cy="522" r="5" fill="#ff9a9a" opacity="0.55"/><circle cx="148" cy="522" r="5" fill="#ff9a9a" opacity="0.55"/>`,
  );

  // 2) round lavender alien traveler with gold scarf, teal suitcase
  s.add(
    s.halo(244, 562, 62, "#b388ff", 0.28, 0.42),
    `<ellipse cx="242" cy="602" rx="36" ry="8" fill="#4a3c8a" opacity="0.35"/>` +
      // suitcase left
      `<g transform="translate(202 588) rotate(-6)">` +
        `<rect x="-23" y="-17" width="46" height="36" rx="9" fill="#2fb8c8"/><rect x="-23" y="-7" width="46" height="6" fill="#ffe6a8"/>` +
        `<path d="M-9 -17 C-9 -28 9 -28 9 -17" fill="none" stroke="#ffe6a8" stroke-width="5" stroke-linecap="round"/>` +
        star5(2, 6, 7, "#fff3c4", 0.95) +
        `</g>` +
      // feet
      `<ellipse cx="228" cy="600" rx="12" ry="6" fill="#4a3a88"/><ellipse cx="254" cy="600" rx="12" ry="6" fill="#4a3a88"/>` +
      // round body
      `<circle cx="240" cy="566" r="34" fill="${s.radAt([[0, "#f0e8ff"], [0.5, "#b89cf0"], [0.85, "#7a5ad0"], [1, "#4a3498"]], 228, 550, 50)}"/>` +
      `<ellipse cx="240" cy="578" rx="20" ry="15" fill="#e0d4ff" opacity="0.7"/>` +
      `<circle cx="232" cy="558" r="4" fill="#ffd166"/><circle cx="248" cy="558" r="4" fill="#ffd166"/>` +
      // scarf
      `<path d="M214 540 C224 552 256 552 266 538 L268 550 C258 564 226 564 212 552 Z" fill="#ffd166"/>` +
      `<path d="M216 550 C204 558 194 560 184 556 C194 568 208 570 222 560 Z" fill="#ffb347"/>` +
      // arms
      `<path d="M212 560 C202 566 198 574 196 580" fill="none" stroke="#9a7ce8" stroke-width="11" stroke-linecap="round"/>` +
      `<path d="M268 558 C282 552 292 544 298 536" fill="none" stroke="#9a7ce8" stroke-width="11" stroke-linecap="round"/><circle cx="300" cy="534" r="7" fill="#e0d4ff"/>` +
      // antennae
      `<path d="M228 514 C222 498 214 492 206 488 M252 514 C258 498 266 492 274 488" fill="none" stroke="#8a6ad8" stroke-width="4.5" stroke-linecap="round"/>` +
      s.halo(204, 486, 16, "#ffd166", 0.6, 0.4) + `<circle cx="204" cy="486" r="6" fill="#ffe08a"/>` +
      s.halo(276, 486, 16, "#ff8fd8", 0.6, 0.4) + `<circle cx="276" cy="486" r="6" fill="#ff8fd8"/>` +
      // eyes + smile
      `<ellipse cx="228" cy="532" rx="7" ry="9" fill="#2a2048"/><ellipse cx="252" cy="532" rx="7" ry="9" fill="#2a2048"/>` +
      `<circle cx="226" cy="528" r="2.6" fill="#fff"/><circle cx="250" cy="528" r="2.6" fill="#fff"/>` +
      `<path d="M234 544 Q240 550 246 544" fill="none" stroke="#4a2a6a" stroke-width="3.2" stroke-linecap="round"/>` +
      `<circle cx="218" cy="542" r="4.6" fill="#ffa8d8" opacity="0.6"/><circle cx="262" cy="542" r="4.6" fill="#ffa8d8" opacity="0.6"/>`,
  );

  // 3) tall egg-shaped gentleman traveler with beanie & gold suitcase, holding a star ticket
  s.add(
    s.halo(336, 558, 68, "#ffb347", 0.28, 0.42),
    `<ellipse cx="334" cy="602" rx="40" ry="9" fill="#4a3c8a" opacity="0.35"/>` +
      // suitcase
      `<g transform="translate(384 588) rotate(6)">` +
        `<rect x="-24" y="-18" width="48" height="38" rx="9" fill="#ffd166"/><rect x="-24" y="-8" width="48" height="7" fill="#ff8a6b"/>` +
        `<path d="M-9 -18 C-9 -29 9 -29 9 -18" fill="none" stroke="#c9743a" stroke-width="5" stroke-linecap="round"/>` +
        `<circle cx="-12" cy="8" r="5" fill="#ff8a6b" opacity="0.85"/>` + star5(8, 8, 6, "#fff3c4", 0.95) +
        `</g>` +
      // shoes
      `<ellipse cx="318" cy="600" rx="13" ry="6" fill="#3a2a50"/><ellipse cx="344" cy="600" rx="13" ry="6" fill="#3a2a50"/>` +
      // egg body coat
      `<path d="M304 596 C292 570 298 532 330 506 C362 530 372 568 358 594 C346 604 316 604 304 596 Z" fill="${s.lin([[0, "#ffd0a8"], [0.5, "#ff9a6b"], [1, "#b84a5a"]])}"/>` +
      `<path d="M330 520 L330 598" stroke="#fff0d8" stroke-width="4" opacity="0.65"/>` +
      `<circle cx="338" cy="552" r="4.6" fill="#ffe08a"/><circle cx="338" cy="570" r="4.6" fill="#ffe08a"/>` +
      // arm to suitcase, arm with ticket
      `<path d="M360 556 C372 564 380 572 384 576" fill="none" stroke="#f08a5c" stroke-width="14" stroke-linecap="round"/><circle cx="385" cy="577" r="8" fill="#ffd7b5"/>` +
      `<path d="M304 558 C290 554 280 546 272 536" fill="none" stroke="#f08a5c" stroke-width="14" stroke-linecap="round"/><circle cx="270" cy="534" r="8" fill="#ffd7b5"/>` +
      // star ticket in hand
      `<g transform="translate(262 518) rotate(-16)"><rect x="-14" y="-10" width="28" height="20" rx="4" fill="#fff3c4"/><path d="M0 -10 L0 10" stroke="#ffb347" stroke-width="2.4" stroke-dasharray="3 3"/>` +
        star5(-6, 0, 4.6, "#ff8a6b", 0.95) + star5(6, 0, 4.6, "#5fd4e8", 0.95) + `</g>` +
      // head
      `<circle cx="330" cy="486" r="30" fill="${s.radAt([[0, "#fff0d8"], [0.6, "#ffd7b0"], [1, "#d09878"]], 320, 472, 42)}"/>` +
      `<circle cx="300" cy="490" r="8" fill="#c88a68"/><circle cx="360" cy="490" r="8" fill="#c88a68"/>` +
      // round glasses
      `<circle cx="319" cy="486" r="10" fill="#ffffff" opacity="0.35"/><circle cx="343" cy="486" r="10" fill="#ffffff" opacity="0.35"/>` +
      `<circle cx="319" cy="486" r="10" fill="none" stroke="#3a2a5a" stroke-width="3.4"/><circle cx="343" cy="486" r="10" fill="none" stroke="#3a2a5a" stroke-width="3.4"/><path d="M329 486 L333 486" stroke="#3a2a5a" stroke-width="3.4"/>` +
      `<circle cx="320" cy="487" r="2.8" fill="#2a2040"/><circle cx="344" cy="487" r="2.8" fill="#2a2040"/>` +
      `<path d="M326 504 Q332 510 338 504" fill="none" stroke="#a04a3a" stroke-width="3.2" stroke-linecap="round"/>` +
      `<path d="M312 498 C314 494 318 492 320 494 M350 498 C348 494 344 492 342 494" fill="none" stroke="#f0f0ff" stroke-width="4.4" stroke-linecap="round"/>` +
      // beanie
      `<path d="M300 478 C298 446 360 444 360 476 C346 466 316 468 300 478 Z" fill="${s.lin([[0, "#ffe08a"], [1, "#e89a3a"]])}"/>` +
      `<rect x="298" y="470" width="64" height="11" rx="5.5" fill="#5fd4c8"/>` +
      `<circle cx="332" cy="444" r="9" fill="#fff3dc"/>`,
  );

  // floating luggage / little details on platform
  s.add(
    `<g transform="translate(282 578) rotate(-8)">` + 
      `<rect x="-15" y="-11" width="30" height="22" rx="5" fill="#b388ff"/><path d="M-6 -11 C-6 -19 6 -19 6 -11" fill="none" stroke="#ffe6a8" stroke-width="4"/>` +
      star5(0, 2, 5, "#fff3c4", 0.95) +
      `</g>`,
    `<g transform="translate(154 612)">` +
      `<path d="M-10 -14 C-10 -22 10 -22 10 -14 L12 6 L-12 6 Z" fill="#ffe08a"/>` +
      star5(0, -2, 6, "#ff8a6b", 0.95) +
      `</g>`,
  );

  // FOREGROUND clouds & sparkles
  s.add(
    cloudBank(742, 26, 200, s.lin([[0, "#e08ab8"], [0.45, "#a868c8"], [1, "#4a3288"]]), 0.4, 820, 0.95),
    cloudBank(780, 26, 170, "#3e2c78", 2.0, 820, 1),
    cloud(50, 742, 220, "#f0a0cc", 0.8), cloud(540, 752, 230, "#d090e0", 0.78),
    cloud(280, 786, 280, "#7a58b8", 0.85),
  );
  s.add(
    sparkle(66, 452, 8, "#fff3c4", 0.9), sparkle(476, 560, 8, "#c8f0ff", 0.9), star5(560, 480, 8, "#ffe6a8", 0.9),
    sparkle(360, 660, 8, "#ffffff", 0.85), sparkle(196, 680, 7, "#ffd0e8", 0.85), star5(430, 676, 8, "#ffe6a8", 0.88),
    sparkle(110, 700, 8, "#fff3c4", 0.85), sparkle(520, 690, 7, "#ffd0e8", 0.85),
  );
  s.vignette(0.34, "#0a0720");
}

/* ================================================================== */
/* 117 — The Star Jar                                                  */
/* ================================================================== */

export function card117(s: Scene): void {
  const bg = s.lin([
    [0, "#04122c"],
    [0.3, "#0a244c"],
    [0.58, "#123662"],
    [0.82, "#1a3066"],
    [1, "#0c1a40"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="470" cy="170" rx="220" ry="150" fill="#ffc85c" opacity="0.24" filter="${neb}"/>`,
    `<ellipse cx="110" cy="360" rx="180" ry="160" fill="#2fa8c8" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="360" cy="640" rx="230" ry="130" fill="#7c5ce0" opacity="0.22" filter="${neb}"/>`,
  );
  s.add(starfield(1171, 120, [0, 0, 600, 680], ["#ffffff", "#ffe9c8", "#cfe6ff", "#fff3b0", "#bfe6ff"], { rMax: 1.9, sparkle: 0.26, sparkleR: 6.5, oMax: 0.95 }));
  // crescent moon upper-left + wisps
  s.add(s.halo(84, 106, 90, "#ffe9b8", 0.45, 0.4), crescent(84, 106, 32, "#fff3d0", 200, 0.95));
  s.add(cloud(88, 214, 180, "#1e3f78", 0.55), cloud(520, 260, 170, "#22447e", 0.45));
  s.add(sparkle(220, 90, 8, "#fff3c4", 0.9), star5(330, 150, 8, "#bfe6ff", 0.85), sparkle(540, 196, 8, "#ffe6a8", 0.9));

  // falling stars streaking toward the jar
  const fallStar = (hx: number, hy: number, r: number, tx: number, ty: number, col: string, glow: string) =>
    s.halo(hx, hy, r * 4, glow, 0.5, 0.4) +
    `<path d="M${f(hx)} ${f(hy)} L${f(tx)} ${f(ty)}" stroke="${glow}" stroke-width="${f(r * 1.1)}" stroke-linecap="round" opacity="0.3" filter="${s.blur(3)}"/>` +
    `<path d="M${f(hx)} ${f(hy)} L${f(tx)} ${f(ty)}" stroke="${glow}" stroke-width="${f(r * 0.42)}" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M${f(hx)} ${f(hy)} L${f(hx + (tx - hx) * 0.62)} ${f(hy + (ty - hy) * 0.62)}" stroke="#fffbe8" stroke-width="${f(r * 0.18)}" stroke-linecap="round" opacity="0.9"/>` +
    `<circle cx="${f(hx)}" cy="${f(hy)}" r="${f(r * 0.5)}" fill="${glow}" opacity="0.5"/>` +
    star5(hx, hy, r, col, 1, -90, 0.46);
  s.add(
    fallStar(512, 98, 20, 586, 46, "#ffe08a", "#ffe6a8"),
    fallStar(472, 156, 14, 556, 92, "#fff3c4", "#ffd98a"),
    fallStar(432, 194, 11, 522, 134, "#ffe08a", "#ffe6a8"),
    fallStar(402, 214, 8, 474, 170, "#fff6d0", "#ffd98a"),
    fallStar(562, 300, 9, 622, 268, "#d8fbff", "#9fe8ff"),
  );
  // sparkling dust funnel into the jar mouth
  s.add(dust(1172, 34, [384, 236], [512, 100], 44, ["#fff3c4", "#ffe08a", "#ffffff", "#bfe6ff"], { rMax: 2.8, sparkle: 0.36, oMax: 0.95 }));
  s.add(sparkle(474, 236, 9, "#fff3c4", 0.95), sparkle(536, 172, 8, "#ffffff", 0.9), sparkle(430, 262, 8, "#ffe6a8", 0.9));

  // hills silhouettes behind the ladder
  s.add(
    ridge([[0, 700], [80, 670], [170, 688], [290, 662], [400, 688], [510, 668], [600, 690]], s.lin([[0, "#12305a"], [1, "#0c2044"]]), 820),
    `<path d="M0 700 C80 672 170 690 290 664 C400 690 510 670 600 692" fill="none" stroke="#4a8ab8" stroke-width="4" opacity="0.45"/>`,
    ridge([[0, 754], [110, 734], [240, 752], [370, 732], [500, 750], [600, 738]], s.lin([[0, "#0a1e3c"], [1, "#061226"]]), 820),
  );

  // THE WOODEN LADDER (leaning up to the right)
  const ladderG = s.linAt([[0, "#f0b070"], [0.45, "#c9844a"], [1, "#7a4a26"]], 0, -26, 0, 26);
  let ladder = `<g transform="translate(138 806) rotate(-70.3)">`;
  ladder +=
    `<rect x="0" y="-25" width="530" height="16" rx="8" fill="${ladderG}"/><rect x="0" y="9" width="530" height="16" rx="8" fill="${ladderG}"/>` +
    `<rect x="6" y="-22" width="516" height="4" rx="2" fill="#ffd9a0" opacity="0.65"/><rect x="6" y="12" width="516" height="4" rx="2" fill="#ffd9a0" opacity="0.65"/>`;
  for (let x = 26; x <= 500; x += 42) {
    ladder +=
      `<rect x="${x}" y="-24" width="12" height="52" rx="5" fill="${s.linAt([[0, "#e8a868"], [1, "#8a5228"]], 0, -24, 0, 28)}"/>` +
      `<rect x="${x + 2}" y="-20" width="3.5" height="42" rx="1.7" fill="#ffe0b0" opacity="0.6"/>`;
  }
  ladder += `<circle cx="160" cy="-1" r="4" fill="#7a4a26" opacity="0.7"/><circle cx="372" cy="-2" r="4" fill="#7a4a26" opacity="0.7"/><circle cx="455" cy="0" r="3.4" fill="#7a4a26" opacity="0.7"/></g>`;
  s.add(ladder);

  // soft warm glow from the jar
  s.add(s.halo(352, 312, 200, "#ffd27a", 0.42, 0.42));
  // child on the ladder reaching for the jar
  s.add(s.halo(252, 430, 110, "#bff6ff", 0.25, 0.45));
  s.add(kid(250, 492, 2.1, { shirt: "#5fd4c8", pants: "#2a3a6e", hair: "#7a4a2a", pose: 3, hairLong: true, boots: "#3a2a50" }));
  // little scarf around the child's neck
  s.add(
    `<path d="M226 446 C240 458 262 456 272 442 L274 456 C262 470 238 470 224 458 Z" fill="#ffd166"/>`,
    `<path d="M226 456 C210 464 194 462 180 452 C194 472 212 478 230 468 Z" fill="#ffb347"/>`,
    star5(268, 434, 7, "#fff3c4", 0.95),
  );

  // THE STAR JAR (open, tilted under the falling stars)
  s.add(
    `<g transform="translate(354 304) rotate(24)">` +
      // warm light escaping from the mouth
      `<path d="M-30 -72 L-56 -132 L56 -132 L30 -72 Z" fill="${s.linAt([[0, "#fff3c4", 0.55], [1, "#ffe08a", 0]], 0, -72, 0, -132)}" filter="${s.blur(5)}"/>` +
      // glass body
      `<path d="M-28 -44 L-28 -66 C-28 -74 -22 -78 -14 -78 L14 -78 C22 -78 28 -74 28 -66 L28 -44 C46 -40 52 -26 52 -8 L52 40 C52 56 40 66 24 66 L-24 66 C-40 66 -52 56 -52 40 L-52 -8 C-52 -26 -46 -40 -28 -44 Z" fill="${s.linAt([[0, "#d8fbff", 0.5], [0.45, "#8fe0f0", 0.22], [1, "#5fb8e8", 0.4]], -52, -70, 52, 66)}" stroke="#eafcff" stroke-width="4.5" stroke-linejoin="round"/>` +
      // glowing starlight collected inside
      `<path d="M-42 36 C-46 14 -38 -20 -28 -28 C-10 -36 12 -36 28 -28 C38 -18 46 10 42 36 C40 52 30 58 18 58 L-18 58 C-32 58 -40 50 -42 36 Z" fill="${s.radAt([[0, "#fffbe0"], [0.45, "#ffe08a"], [0.85, "#ffb347"], [1, "#f08a3a"]], 0, 14, 66)}" opacity="0.92"/>` +
      // tiny stars swirling inside the jar
      star5(-18, 20, 9, "#fffbe8", 1) + star5(16, 30, 8, "#fff6c8", 1) + star5(6, -2, 10, "#fffbe8", 1) + star5(-8, 44, 6, "#ffffff", 0.95) + star5(24, 6, 6, "#fff3c4", 0.95) +
      sparkle(-26, -4, 7, "#ffffff", 0.95) + sparkle(28, 46, 6, "#fffbe8", 0.9) + sparkle(-2, 26, 8, "#ffffff", 0.95) +
      `<circle cx="-14" cy="8" r="3" fill="#fff"/><circle cx="22" cy="18" r="2.6" fill="#fff"/><circle cx="-28" cy="34" r="2.4" fill="#fff"/>` +
      // glass rim / neck
      `<rect x="-30" y="-80" width="60" height="12" rx="6" fill="#eafcff" opacity="0.85"/>` +
      `<ellipse cx="0" cy="-78" rx="28" ry="8" fill="#fffbe8"/><ellipse cx="0" cy="-78" rx="20" ry="5" fill="#ffd166"/>` +
      `<path d="M-30 -44 C-26 -36 -26 -28 -30 -20 M30 -44 C26 -36 26 -28 30 -20" fill="none" stroke="#eafcff" stroke-width="4" opacity="0.8"/>` +
      // glass highlights
      `<path d="M-38 0 C-40 18 -38 36 -32 46" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>` +
      `<path d="M-34 -32 C-30 -38 -24 -42 -18 -44" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>` +
      `<circle cx="34" cy="40" r="5" fill="#ffffff" opacity="0.65"/>` +
      `<path d="M-24 58 C-8 64 10 64 26 56" fill="none" stroke="#eafcff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      `</g>`,
  );
  // wooden lid floating beside the jar
  s.add(
    `<g transform="translate(292 244) rotate(-24)">` +
      `<rect x="-18" y="-11" width="36" height="22" rx="6" fill="${s.lin([[0, "#e8b070"], [0.5, "#c9844a"], [1, "#8a5228"]], 0, 0, 0, 1)}"/>` +
      `<path d="M-12 -6 L12 -6 M-12 0 L12 0 M-12 6 L12 6" stroke="#8a5228" stroke-width="2.4" opacity="0.55"/>` +
      `</g>`,
    strokePath("M312 258 C322 268 330 282 334 296", "#ffe6a8", 3, 'opacity="0.55" stroke-dasharray="4 7"'),
  );

  // foreground: grass, glowing moon-flowers, light pool
  s.add(
    s.halo(242, 780, 170, "#ffd27a", 0.28, 0.42),
    grassTuft(60, 786, 44, "#0a1c38"), grassTuft(140, 800, 38, "#0a1c38"), grassTuft(330, 794, 40, "#0a1c38"),
    grassTuft(416, 786, 46, "#0a1c38"), grassTuft(560, 792, 44, "#0a1c38"),
  );
  for (const [fx, fy, fh, fl, col] of [
    [432, 744, 56, 8, "#d8fbff"],
    [506, 764, 68, -8, "#fff3c4"],
    [582, 748, 48, 6, "#ffd0e8"],
    [66, 762, 60, -6, "#fff3c4"],
  ] as const) {
    const tx = fx + fl;
    const ty = fy - fh;
    s.add(
      `<path d="M${fx} ${fy} Q${fx + fl * 0.4} ${fy - fh * 0.5} ${tx} ${ty}" fill="none" stroke="#1f5a7a" stroke-width="4" stroke-linecap="round"/>`,
      leaf(tx, ty + 16, 22, -140, "#1f6a6a", "#7fe0c8"), leaf(tx, ty + 24, 22, -40, "#1f6a6a", "#7fe0c8"),
      s.halo(tx, ty, 34, col, 0.5, 0.4),
      flowerHead(tx, ty, 14, col, "#ffd166", 6, 8),
    );
  }
  s.add(
    sparkle(120, 292, 8, "#cfe6ff", 0.9), sparkle(340, 414, 8, "#fff3c4", 0.9), sparkle(188, 574, 7, "#bfe6ff", 0.85),
    sparkle(468, 604, 8, "#ffe6a8", 0.9), star5(556, 652, 8, "#bfe6ff", 0.88), star5(148, 652, 8, "#fff3c4", 0.88),
    sparkle(388, 742, 8, "#ffffff", 0.85),
  );
  s.vignette(0.38, "#040a1c");
}

/* ================================================================== */
/* 118 — The Moon's Umbrella                                           */
/* ================================================================== */

function sleepyStar(x: number, y: number, r: number, fill = "#ffe08a", rot = 0): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">` +
    star5(0, 0, r, fill, 1, -90, 0.54) +
    `<path d="M${f(-r * 0.34)} ${f(-r * 0.02)} Q${f(-r * 0.22)} ${f(r * 0.12)} ${f(-r * 0.1)} ${f(-r * 0.02)} M${f(r * 0.1)} ${f(-r * 0.02)} Q${f(r * 0.22)} ${f(r * 0.12)} ${f(r * 0.34)} ${f(-r * 0.02)}" fill="none" stroke="#6a4520" stroke-width="${f(Math.max(2, r * 0.08))}" stroke-linecap="round"/>` +
    `<path d="M${f(-r * 0.1)} ${f(r * 0.24)} Q0 ${f(r * 0.32)} ${f(r * 0.1)} ${f(r * 0.24)}" fill="none" stroke="#6a4520" stroke-width="${f(Math.max(1.8, r * 0.065))}" stroke-linecap="round"/>` +
    `<circle cx="${f(-r * 0.44)}" cy="${f(r * 0.16)}" r="${f(r * 0.13)}" fill="#ff9a9a" opacity="0.55"/><circle cx="${f(r * 0.44)}" cy="${f(r * 0.16)}" r="${f(r * 0.13)}" fill="#ff9a9a" opacity="0.55"/>` +
    `</g>`
  );
}

export function card118(s: Scene): void {
  const bg = s.lin([
    [0, "#0c0a32"],
    [0.3, "#221754"],
    [0.6, "#39226e"],
    [0.84, "#2a1a58"],
    [1, "#110e36"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="150" cy="250" rx="200" ry="170" fill="#ffb347" opacity="0.24" filter="${neb}"/>`,
    `<ellipse cx="460" cy="480" rx="200" ry="150" fill="#b388ff" opacity="0.24" filter="${neb}"/>`,
    `<ellipse cx="110" cy="600" rx="170" ry="130" fill="#4fd4e8" opacity="0.2" filter="${neb}"/>`,
  );
  s.add(starfield(1181, 110, [0, 0, 600, 740], ["#ffffff", "#ffe9c8", "#ffd0e8", "#cfe6ff"], { rMax: 1.9, sparkle: 0.26, sparkleR: 6.5, oMax: 0.95 }));
  s.add(cloud(70, 186, 170, "#382b74", 0.5), cloud(536, 420, 180, "#33286e", 0.45), cloud(80, 430, 150, "#2f2668", 0.4));

  // METEOR SHOWER streaking past (outside the umbrella)
  const meteor = (hx: number, hy: number, tx: number, ty: number, r: number, col: string, glow: string) =>
    s.halo(hx, hy, r * 4.6, glow, 0.55, 0.4) +
    `<path d="M${f(hx)} ${f(hy)} L${f(tx)} ${f(ty)}" stroke="${glow}" stroke-width="${f(r * 1.6)}" stroke-linecap="round" opacity="0.3" filter="${s.blur(3)}"/>` +
    `<path d="M${f(hx)} ${f(hy)} L${f(tx)} ${f(ty)}" stroke="${glow}" stroke-width="${f(r * 0.72)}" stroke-linecap="round" opacity="0.85"/>` +
    `<path d="M${f(hx)} ${f(hy)} L${f(hx + (tx - hx) * 0.55)} ${f(hy + (ty - hy) * 0.55)}" stroke="#ffffff" stroke-width="${f(r * 0.3)}" stroke-linecap="round" opacity="0.9"/>` +
    `<circle cx="${f(hx)}" cy="${f(hy)}" r="${f(r)}" fill="${glow}"/><circle cx="${f(hx)}" cy="${f(hy)}" r="${f(r * 0.55)}" fill="#ffffff"/>`;
  s.add(
    meteor(548, 108, 644, 52, 9, "#7fe8f8", "#9fe8ff"),
    meteor(596, 214, 664, 172, 8, "#ffe08a", "#ffe6a8"),
    meteor(62, 512, 164, 452, 9, "#ffe08a", "#ffe6a8"),
    meteor(104, 610, 206, 552, 8, "#7fe8f8", "#9fe8ff"),
    meteor(558, 596, 646, 552, 8, "#ff9fd8", "#ffb8e6"),
    meteor(28, 300, 96, 254, 7, "#ffe08a", "#ffe6a8"),
    sparkle(592, 156, 8, "#fff3c4", 0.9), sparkle(40, 566, 9, "#c8f0ff", 0.9), sparkle(514, 636, 8, "#ffd0e8", 0.85),
  );
  // little fizzle puff where a stray meteor burned out
  s.add(
    `<g fill="none" stroke="#bfe6ff" stroke-width="4" stroke-linecap="round" opacity="0.7">` +
      `<path d="M28 662 C18 648 20 628 34 618 M48 668 C60 654 60 634 46 622"/>` +
      `</g>`,
    `<circle cx="38" cy="646" r="8" fill="#c8f0ff" opacity="0.8"/>`,
  );

  // THE MOON (upper left) holding the umbrella
  s.add(s.halo(150, 258, 240, "#ffe6a8", 0.55, 0.34));
  const moonG = s.lin([[0, "#fffbe8"], [0.45, "#ffeab0"], [0.82, "#ffd27a"], [1, "#e8a44a"]], 0, 0, 1, 1);
  s.add(
    `<g transform="translate(150 258) rotate(-18)">` +
      crescent(0, 0, 96, moonG, 0, 1) +
      `<path d="M-84 -30 C-80 -64 -52 -86 -22 -92" fill="none" stroke="#fffdf0" stroke-width="8" stroke-linecap="round" opacity="0.65"/>` +
      `<circle cx="-58" cy="-34" r="10" fill="#e8b060" opacity="0.45"/><circle cx="-64" cy="42" r="7" fill="#e8b060" opacity="0.45"/><circle cx="-30" cy="64" r="5" fill="#e8b060" opacity="0.4"/>` +
      `<path d="M-46 -16 Q-34 -4 -22 -16" fill="none" stroke="#7a4a26" stroke-width="5.5" stroke-linecap="round"/>` +
      `<path d="M-50 20 Q-36 34 -20 24" fill="none" stroke="#7a4a26" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="-64" cy="12" r="10" fill="#ff9a8a" opacity="0.5"/>` +
      `</g>`,
  );

  // THE BIG RED UMBRELLA (opened wide over the cloud)
  s.add(
    `<g transform="translate(312 272) rotate(8)">` +
      `<path d="M0 -128 L0 162 C0 194 34 198 38 172" fill="none" stroke="${s.linAt([[0, "#ffe6a8"], [0.5, "#d8a86a"], [1, "#a86a3a"]], 0, -128, 0, 190)}" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M0 -128 L0 150" stroke="#fff6dc" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>` +
      `<path d="M-198 34 C-192 -62 -106 -136 0 -136 C106 -136 192 -62 198 34 Q148 66 99 38 Q50 66 0 38 Q-50 66 -99 38 Q-148 66 -198 34 Z" fill="${s.radAt([[0, "#ffb09a"], [0.45, "#f2645c"], [0.82, "#d23a4e"], [1, "#9a2444"]], 0.38, 0.3, 0.8)}"/>` +
      `<path d="M0 -136 C106 -136 192 -62 198 34 Q148 66 99 38 Q50 66 0 38 Z" fill="#8a1c3c" opacity="0.22"/>` +
      `<path d="M0 -136 C-68 -96 -100 -20 -99 38 M0 -136 C-36 -80 -40 -10 0 38 M0 -136 C36 -80 40 -10 0 38 M0 -136 C68 -96 100 -20 99 38 M0 -136 C-140 -88 -178 -18 -198 34 M0 -136 C140 -88 178 -18 198 34" fill="none" stroke="#8a1c3c" stroke-width="3.4" stroke-linecap="round" opacity="0.55"/>` +
      `<path d="M-198 34 Q-148 66 -99 38 Q-50 66 0 38 Q50 66 99 38 Q148 66 198 34" fill="none" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" opacity="0.9"/>` +
      `<path d="M-190 26 C-178 -50 -104 -118 -10 -126" fill="none" stroke="#fff3dc" stroke-width="8" stroke-linecap="round" opacity="0.45"/>` +
      star5(-116, -34, 13, "#fff3d8", 0.92) + star5(-40, -74, 11, "#ffe6a8", 0.9) + star5(56, -62, 12, "#fff3d8", 0.88) + star5(134, -22, 12, "#ffe6a8", 0.85) +
      star5(-144, 4, 8, "#fff3d8", 0.85) + star5(-42, -8, 9, "#ffe6a8", 0.85) + star5(48, 4, 9, "#fff3d8", 0.85) + star5(146, 8, 8, "#ffe6a8", 0.8) +
      `<g fill="#fff3d8" opacity="0.75"><circle cx="-80" cy="-78" r="4"/><circle cx="4" cy="-100" r="4"/><circle cx="102" cy="-68" r="4"/><circle cx="-170" cy="-34" r="3.6"/><circle cx="-70" cy="-30" r="3.4"/><circle cx="102" cy="-16" r="3.4"/></g>` +
      `<path d="M-18 -132 L0 -152 L18 -132 Z" fill="#ffd166"/>` +
      `<circle cx="0" cy="-156" r="9" fill="#ffe08a"/>` +
      `</g>`,
  );
  s.add(
    s.halo(332, 122, 44, "#fff3c4", 0.55, 0.4),
    star5(332, 118, 12, "#fff3dc", 0.95),
    sparkle(248, 190, 8, "#fff3c4", 0.9), sparkle(432, 226, 8, "#ffe6a8", 0.9),
  );
  // moon's little arm holding the umbrella shaft
  s.add(
    `<path d="M178 322 C216 352 264 344 302 314" fill="none" stroke="#e8b874" stroke-width="17" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M176 318 C216 348 264 340 302 310" fill="none" stroke="${s.linAt([[0, "#fff6d8"], [1, "#ffd98a"]], 176, 318, 302, 310)}" stroke-width="14" stroke-linecap="round"/>` +
      `<path d="M190 320 C224 342 262 336 292 314" fill="none" stroke="#fffdf0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      `<circle cx="305" cy="307" r="13" fill="#fff3d0"/><circle cx="302" cy="304" r="4" fill="#ffffff" opacity="0.8"/>`,
  );

  // THE FLUFFY CLOUD sheltering sleepy stars
  s.add(s.halo(368, 486, 170, "#c8b4ff", 0.35, 0.42));
  s.add(
    cloud(374, 500, 360, "#9480d8", 0.95),
    cloud(350, 490, 300, "#c4b2f0"),
    cloud(392, 480, 230, "#e6dcff"),
  );
  s.add(s.halo(366, 428, 120, "#ffe08a", 0.5, 0.4));
  s.add(
    sleepyStar(292, 420, 29, "#ffe08a", -8), sleepyStar(372, 404, 24, "#fff0b8", 4), sleepyStar(444, 426, 28, "#ffd98a", 10),
    sleepyStar(220, 448, 19, "#ffe6a0", -12), sleepyStar(498, 450, 18, "#fff0b8", 8), sleepyStar(336, 444, 16, "#ffd98a", -4),
  );
  s.add(
    cloud(300, 496, 132, "#f2eaff"), cloud(440, 494, 142, "#fff6ff"), cloud(370, 504, 190, "#e0d2ff"),
    `<path d="M238 486 C268 478 298 480 326 488 M400 484 C430 476 460 478 490 488" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.65"/>`,
  );
  s.add(
    sparkle(256, 408, 8, "#ffe6a8", 0.95), sparkle(410, 398, 7, "#fff3c4", 0.9), star5(332, 386, 7, "#fff3dc", 0.9),
    sparkle(500, 508, 7, "#ffffff", 0.85), sparkle(214, 502, 7, "#ffd0e8", 0.85), sparkle(530, 426, 8, "#ffe6a8", 0.85),
  );

  // foreground dark clouds bottom
  s.add(
    cloudBank(748, 26, 200, s.lin([[0, "#3a2c7c"], [1, "#121038"]]), 0.6, 820, 0.96),
    cloudBank(786, 26, 170, "#0c0a2c", 2.2, 820, 1),
    cloud(50, 748, 220, "#453690", 0.85), cloud(556, 760, 220, "#3a2e80", 0.85),
    sparkle(92, 700, 8, "#c8f0ff", 0.85), sparkle(494, 712, 8, "#ffe6a8", 0.85), star5(232, 724, 8, "#ffd0e8", 0.85), star5(392, 734, 7, "#c8f0ff", 0.85),
  );
  s.vignette(0.38, "#07061e");
}

/* ================================================================== */
/* 119 — The Space Scarecrow                                           */
/* ================================================================== */

function crystalShard(s: Scene, x: number, y: number, h: number, w: number, cHi: string, cMid: string, cLo: string, glow: string): string {
  const tx = x + w * 0.24;
  const ty = y - h;
  return (
    s.halo(x, y - h * 0.56, h * 0.82, glow, 0.45, 0.4) +
    `<path d="M${f(x - w / 2)} ${f(y)} L${f(x - w / 2)} ${f(y - h * 0.68)} L${f(tx)} ${f(ty)} L${f(x + w / 2)} ${f(y - h * 0.62)} L${f(x + w / 2)} ${f(y)} Z" fill="${cMid}"/>` +
    `<path d="M${f(x - w / 2)} ${f(y)} L${f(x - w / 2)} ${f(y - h * 0.68)} L${f(tx)} ${f(ty)} L${f(x - w * 0.06)} ${f(y - h * 0.7)} L${f(x - w * 0.1)} ${f(y)} Z" fill="${cHi}"/>` +
    `<path d="M${f(x + w * 0.08)} ${f(y)} L${f(x + w * 0.04)} ${f(y - h * 0.7)} L${f(tx)} ${f(ty)} L${f(x + w / 2)} ${f(y - h * 0.62)} L${f(x + w / 2)} ${f(y)} Z" fill="${cLo}"/>` +
    `<path d="M${f(x - w / 2)} ${f(y - h * 0.68)} L${f(tx)} ${f(ty)} L${f(x + w / 2)} ${f(y - h * 0.62)}" fill="none" stroke="#ffffff" stroke-width="2.6" opacity="0.75"/>` +
    `<path d="M${f(x - w * 0.28)} ${f(y - h * 0.58)} L${f(x - w * 0.22)} ${f(y - h * 0.16)}" stroke="#ffffff" stroke-width="${f(Math.max(2, w * 0.1))}" stroke-linecap="round" opacity="0.55"/>` +
    `<path d="M${f(x - w * 0.02)} ${f(y - h * 0.7)} L${f(x + w * 0.1)} ${f(ty + h * 0.06)}" stroke="#ffffff" stroke-width="2" opacity="0.4"/>` +
    sparkle(tx + 2, ty - 5, Math.max(5, w * 0.36), "#ffffff", 0.95)
  );
}

function roboBird(x: number, y: number, sc: number, rot: number, body = "#9aa8e0", wing = "#5f70b8", eye = "#7fe8ff"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    `<path d="M-36 -4 L-4 -18 L-2 0 L-20 8 Z" fill="${wing}"/>` +
    `<path d="M2 -18 L38 -10 L10 2 L0 0 Z" fill="${wing}"/>` +
    `<path d="M-2 -18 L10 -18 L10 0 L-2 0 Z" fill="${body}" opacity="0.6"/>` +
    `<path d="M-30 8 L-12 4 L-24 22 Z" fill="${body}"/><path d="M-20 12 L-8 8 L-16 26 Z" fill="${wing}"/>` +
    `<path d="M-14 -6 C-10 -18 10 -20 16 -8 C20 2 10 12 -4 10 C-12 8 -16 4 -14 -6 Z" fill="${body}"/>` +
    `<circle cx="12" cy="-8" r="10" fill="${body}"/>` +
    `<path d="M20 -11 L34 -6 L20 -1 Z" fill="#ffb347"/>` +
    `<path d="M8 -18 L10 -29 L17 -18" fill="none" stroke="${wing}" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="15" cy="-8" r="4.6" fill="${eye}"/><circle cx="16" cy="-9.4" r="1.6" fill="#fff"/>` +
    `<path d="M-2 -8 L8 0 M-4 -13 L5 -5" stroke="${wing}" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>` +
    `<circle cx="-6" cy="-2" r="2" fill="${wing}"/><circle cx="2" cy="-3" r="2" fill="${wing}"/>` +
    `</g>`
  );
}

export function card119(s: Scene): void {
  const bg = s.lin([
    [0, "#150c3c"],
    [0.28, "#381968"],
    [0.54, "#6e2c80"],
    [0.78, "#b44a7c"],
    [1, "#5a2a66"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="460" cy="200" rx="210" ry="140" fill="#ff9fd0" opacity="0.24" filter="${neb}"/>`,
    `<ellipse cx="110" cy="260" rx="180" ry="140" fill="#5fd4e8" opacity="0.2" filter="${neb}"/>`,
    `<ellipse cx="300" cy="620" rx="260" ry="130" fill="#ffb347" opacity="0.18" filter="${neb}"/>`,
  );
  s.add(starfield(1191, 110, [0, 0, 600, 560], ["#ffffff", "#ffe9c8", "#ffd0e8", "#cfe6ff"], { rMax: 1.9, sparkle: 0.26, sparkleR: 6.5, oMax: 0.95 }));

  // GIANT RINGED PLANET filling the sky
  s.add(s.halo(300, 242, 320, "#d8a8ff", 0.36, 0.45));
  const gClipBack = s.clipRaw(`<rect x="-900" y="-900" width="1800" height="900.01"/>`);
  const gClipFront = s.clipRaw(`<rect x="-900" y="0.01" width="1800" height="900"/>`);
  const gRx = 330;
  const gRy = 68;
  const gRing =
    `<ellipse rx="${gRx}" ry="${gRy}" fill="none" stroke="#ffe6b8" stroke-width="27"/>` +
    `<ellipse rx="${gRx - 14}" ry="${gRy - 5}" fill="none" stroke="#b88ae0" stroke-width="6" opacity="0.6"/>` +
    `<ellipse rx="${gRx * 0.78}" ry="${gRy * 0.78}" fill="none" stroke="#fff6e0" stroke-width="8" opacity="0.85"/>` +
    `<ellipse rx="${gRx - 36}" ry="${gRy - 11}" fill="none" stroke="#ffb86b" stroke-width="4" opacity="0.65"/>`;
  s.add(
    `<g transform="translate(300 242) rotate(-13)">` +
      `<g clip-path="${gClipBack}" opacity="0.6">${gRing}</g>` +
      `<circle r="122" fill="${s.rad([[0, "#fff0f8"], [0.45, "#d8b4f0"], [0.8, "#9a72d8"], [1, "#5a3ca8"]], 0.36, 0.32, 0.76)}"/>` +
      `<path d="M-112 -40 Q0 -78 112 -40" fill="none" stroke="#fff6ff" stroke-width="16" stroke-linecap="round" opacity="0.42"/>` +
      `<path d="M-118 6 Q-20 40 40 20 Q84 6 118 14" fill="none" stroke="#ffd0ec" stroke-width="14" stroke-linecap="round" opacity="0.45"/>` +
      `<path d="M-106 56 Q0 88 108 52" fill="none" stroke="#7a58c0" stroke-width="16" stroke-linecap="round" opacity="0.4"/>` +
      `<ellipse cx="-52" cy="-18" rx="18" ry="10" fill="#ffffff" opacity="0.28"/><ellipse cx="42" cy="34" rx="24" ry="12" fill="#6a48b0" opacity="0.28"/>` +
      `<path d="M-92 -62 C-58 -98 -6 -112 40 -106" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round" opacity="0.5"/>` +
      `<circle r="122" fill="none" stroke="#fff0ff" stroke-width="5" opacity="0.5"/>` +
      `<g clip-path="${gClipFront}">${gRing}</g>` +
      `</g>`,
  );
  s.add(
    s.halo(92, 118, 34, "#ffe6a8", 0.45, 0.4), `<circle cx="92" cy="118" r="13" fill="#ffe9b8"/><circle cx="88" cy="114" r="4" fill="#e0b878" opacity="0.7"/>`,
    s.halo(534, 86, 30, "#7fe8ff", 0.45, 0.4), `<circle cx="534" cy="86" r="10" fill="#c8fbff"/><circle cx="531" cy="83" r="3" fill="#8fd8e8" opacity="0.7"/>`,
    sparkle(196, 86, 10, "#fff3c4", 0.95), sparkle(420, 64, 9, "#c8fbff", 0.9), star5(130, 404, 9, "#fff3c4", 0.9), sparkle(566, 420, 8, "#ffd0e8", 0.9),
  );

  // ROBOTIC BIRDS wheeling in the sky
  s.add(
    roboBird(470, 168, 1.0, -12, "#b8c4f0", "#6a78c8", "#7fe8ff"),
    roboBird(520, 244, 0.8, -4, "#f0c8a8", "#c8785a", "#ffe08a"),
    roboBird(410, 110, 0.68, -22, "#b8c4f0", "#7a5cc8", "#ff9fd8"),
    roboBird(106, 212, 0.82, 14, "#c8b0f0", "#8a6ad8", "#7fe8ff"),
    roboBird(64, 308, 0.62, 8, "#f0c8a8", "#c8785a", "#ffe08a"),
  );
  s.add(
    s.halo(486, 158, 22, "#7fe8ff", 0.6, 0.4),
    s.halo(528, 240, 18, "#ffe08a", 0.6, 0.4),
    `<path d="M392 82 C378 90 370 106 368 122" fill="none" stroke="#c8b4ff" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 8" opacity="0.7"/>`,
  );

  // distant hills and glowing field
  s.add(
    ridge([[0, 590], [90, 560], [190, 580], [300, 556], [410, 582], [510, 558], [600, 582]], s.lin([[0, "#8a3a82"], [0.5, "#5c2c78"], [1, "#3a1e5e"]]), 820),
    `<path d="M0 590 C90 562 190 582 300 558 C410 584 510 560 600 584" fill="none" stroke="#ffc8b0" stroke-width="4" opacity="0.5"/>`,
    ridge([[0, 632], [120, 610], [260, 628], [400, 606], [520, 626], [600, 612]], s.lin([[0, "#3e2068"], [1, "#221442"]]), 820),
    ridge([[0, 678], [140, 660], [300, 672], [460, 656], [600, 670]], s.lin([[0, "#281a54"], [0.6, "#1c123e"], [1, "#120c2c"]]), 820),
  );
  s.add(
    `<g fill="none" stroke="#4a3080" stroke-width="4" opacity="0.55">` +
      `<path d="M120 680 C132 720 110 760 60 800"/><path d="M190 678 C196 720 186 762 166 800"/><path d="M410 678 C404 720 414 762 436 800"/><path d="M482 676 C470 718 492 760 542 800"/><path d="M300 678 C300 720 300 762 300 800"/>` +
      `</g>`,
  );
  s.add(s.halo(300, 690, 220, "#ffb347", 0.24, 0.42));

  // crystal crop helper
  const palette = (kind: string): [string, string, string, string] =>
    kind === "cyan" ? ["#d8fbff", "#5fd4e8", "#2a7aa8", "#7fe8ff"]
      : kind === "pink" ? ["#ffe0f2", "#ff8fd0", "#b03a90", "#ff9fd8"]
      : kind === "gold" ? ["#fff6c8", "#ffd166", "#d88a2a", "#ffe08a"]
      : ["#f0d8ff", "#b388ff", "#6a3ac8", "#c8a0ff"];
  const cropRow = (items: Array<[number, number, number, number, string]>) =>
    items
      .map(([x, y, h, w, kind]) => {
        const g = palette(kind);
        return (
          leaf(x - 4, y - 4, h * 0.42, -150, "#3f9a8a", "#bff6e0") +
          leaf(x + 4, y - 4, h * 0.42, -30, "#4faa98", "#bff6e0") +
          crystalShard(s, x, y, h, w, g[0], g[1], g[2], g[3])
        );
      })
      .join("");
  // back row
  s.add(cropRow([
    [96, 668, 54, 15, "cyan"],
    [168, 672, 46, 13, "violet"],
    [238, 682, 40, 12, "pink"],
    [366, 682, 42, 12, "cyan"],
    [444, 672, 50, 14, "gold"],
    [520, 668, 56, 15, "violet"],
  ]));

  // THE SCARECROW (centre)
  s.add(s.halo(300, 470, 190, "#ffb347", 0.3, 0.45));
  s.add(
    `<rect x="291" y="398" width="18" height="310" rx="4" fill="${s.linAt([[0, "#e8a868"], [0.45, "#b8743a"], [1, "#6a4020"]], 291, 0, 309, 0)}"/>` +
      `<path d="M296 410 L296 700" stroke="#ffd9a0" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
  );
  s.add(
    `<rect x="176" y="428" width="248" height="17" rx="8" fill="${s.linAt([[0, "#d8944a"], [1, "#7a4a26"]], 176, 428, 424, 445)}"/>`,
    `<g stroke="#ffd166" stroke-width="6" stroke-linecap="round" fill="none"><path d="M180 436 L150 420 M180 436 L146 440 M180 436 L154 458 M420 436 L450 418 M420 436 L456 438 M420 436 L446 458"/></g>`,
    `<circle cx="150" cy="426" r="6" fill="#ffe08a"/><circle cx="442" cy="424" r="6" fill="#ffe08a"/>`,
  );
  const coatD = "M244 428 L358 428 C372 470 384 520 392 566 L360 556 L342 578 L312 560 L288 580 L262 558 L238 574 L214 556 C226 512 236 470 244 428 Z";
  const coatClip = s.clipRaw(`<path d="${coatD}"/>`);
  s.add(
    `<path d="${coatD}" fill="#3f8a98"/>` +
      `<g clip-path="${coatClip}">` +
      `<rect x="228" y="446" width="72" height="58" fill="#ff8a6b" transform="rotate(-6 264 475)"/>` +
      `<rect x="318" y="470" width="64" height="52" fill="#ffd166" transform="rotate(7 350 496)"/>` +
      `<rect x="254" y="510" width="62" height="48" fill="#8f6ae0" transform="rotate(-4 285 534)"/>` +
      `<rect x="322" y="524" width="58" height="42" fill="#fff0d8" transform="rotate(4 351 545)"/>` +
      `<rect x="214" y="430" width="44" height="42" fill="#fff0d8" transform="rotate(-8 236 451)"/>` +
      `<path d="M292 428 L312 428 L310 580 L290 580 Z" fill="#1f5a6a" opacity="0.45"/>` +
      `<g fill="none" stroke="#3a2a4a" stroke-width="2.6" stroke-dasharray="5 5" opacity="0.75">` +
        `<rect x="234" y="452" width="60" height="46" transform="rotate(-6 264 475)"/>` +
        `<rect x="324" y="476" width="52" height="40" transform="rotate(7 350 496)"/>` +
        `<rect x="260" y="516" width="50" height="36" transform="rotate(-4 285 534)"/>` +
        `<rect x="220" y="436" width="32" height="30" transform="rotate(-8 236 451)"/>` +
      `</g>` +
      `</g>` +
      `<path d="${coatD}" fill="none" stroke="#ffe0b0" stroke-width="4" opacity="0.65" stroke-linejoin="round"/>`,
  );
  s.add(
    `<g transform="rotate(-4 224 452)"><rect x="192" y="424" width="68" height="58" rx="16" fill="#ff8a6b"/><rect x="198" y="430" width="52" height="42" rx="11" fill="none" stroke="#ffe6b8" stroke-width="3" stroke-dasharray="5 5" opacity="0.8"/><path d="M214 438 L236 460 M236 438 L214 460" stroke="#fff0d8" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/></g>` +
      `<g transform="rotate(4 374 452)"><rect x="336" y="424" width="70" height="58" rx="16" fill="#c8a0ff"/><rect x="342" y="430" width="54" height="42" rx="11" fill="none" stroke="#fff0ff" stroke-width="3" stroke-dasharray="5 5" opacity="0.8"/><path d="M356 446 L376 466 M376 446 L356 466" stroke="#fff0ff" stroke-width="3.2" stroke-linecap="round" opacity="0.7"/></g>`,
    `<g stroke="#ffd166" stroke-width="5" stroke-linecap="round" fill="none"><path d="M194 446 L172 434 M194 456 L168 458 M406 446 L428 432 M406 456 L432 460"/></g>`,
    `<path d="M234 510 C270 522 330 522 370 508" fill="none" stroke="#ffe0a0" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M234 510 C270 522 330 522 370 508" fill="none" stroke="#c9844a" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 8"/>` +
      `<g fill="#ffe08a" stroke="#a86a2a" stroke-width="2.4"><circle cx="300" cy="466" r="7"/><circle cx="302" cy="492" r="7"/><circle cx="302" cy="540" r="7"/></g>` +
      `<path d="M286 512 C278 530 272 540 268 552 M314 514 C322 530 328 542 332 554" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>`,
  );
  s.add(
    `<g stroke="#ffd166" stroke-width="5" stroke-linecap="round" fill="none"><path d="M262 420 L250 404 M272 414 L268 396 M328 414 L334 396 M338 420 L352 406"/></g>`,
  );
  // sack head
  s.add(
    `<ellipse cx="300" cy="374" rx="46" ry="43" fill="${s.radAt([[0, "#fff6dc"], [0.55, "#f0d8a8"], [1, "#c09a68"]], 286, 358, 62)}"/>` +
      `<path d="M258 356 C272 346 286 348 294 360 M344 398 C338 412 324 420 308 422" fill="none" stroke="#b8905a" stroke-width="3" stroke-dasharray="5 5" opacity="0.7"/>` +
      `<circle cx="282" cy="366" r="9.5" fill="#3a2a5a"/><circle cx="282" cy="366" r="5" fill="#5a4a8a"/><path d="M277 361 L287 371 M287 361 L277 371" stroke="#ffe0a0" stroke-width="2.4" stroke-linecap="round"/>` +
      `<path d="M310 358 L326 374 M326 358 L310 374" stroke="#3a2a5a" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M276 392 Q300 412 324 390" fill="none" stroke="#5a3a2a" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M286 396 L284 404 M298 402 L298 410 M310 400 L314 408 M320 394 L328 400" stroke="#5a3a2a" stroke-width="3.4" stroke-linecap="round"/>` +
      `<circle cx="268" cy="384" r="7.5" fill="#ff9a8a" opacity="0.55"/><circle cx="332" cy="382" r="7.5" fill="#ff9a8a" opacity="0.55"/>` +
      `<rect x="310" y="392" width="22" height="18" rx="3" fill="#5fd4c8" transform="rotate(12 321 401)"/>` +
      `<path d="M313 396 L329 410 M329 394 L313 412" stroke="#1f6a7a" stroke-width="2.4" stroke-linecap="round"/>`,
  );
  // floppy patchwork hat
  s.add(
    `<ellipse cx="300" cy="336" rx="76" ry="17" fill="${s.linAt([[0, "#a888f0"], [0.5, "#7a4ac0"], [1, "#4a2a8a"]], 224, 0, 376, 0)}"/>` +
      `<ellipse cx="300" cy="334" rx="66" ry="12" fill="#5a3298" opacity="0.6"/>` +
      `<path d="M254 336 C256 292 280 252 326 230 C320 262 338 290 348 336 Z" fill="${s.linAt([[0, "#b89cff"], [0.5, "#7c4ac4"], [1, "#4c2a8c"]], 250, 250, 350, 336)}"/>` +
      `<path d="M258 328 C282 336 318 336 346 328 L346 336 C318 346 282 346 256 336 Z" fill="#ffd166"/>` +
      `<path d="M304 280 L322 270 L314 290 Z" fill="#ff8a6b"/>` +
      `<path d="M282 280 C288 268 296 258 310 248" fill="none" stroke="#e0d0ff" stroke-width="5" stroke-linecap="round" opacity="0.6"/>` +
      star5(318, 314, 10, "#ffe08a", 0.95) +
      `<g stroke="#ffd166" stroke-width="5" stroke-linecap="round" fill="none"><path d="M326 230 L338 214 M330 236 L350 226"/></g>` +
      `<circle cx="342" cy="212" r="7" fill="#ffe08a"/>`,
  );
  // robotic bird perched on the left arm
  s.add(
    roboBird(196, 402, 0.92, -6, "#c8d2f8", "#6a78c8", "#7fe8ff"),
    `<path d="M190 408 L188 428 M202 408 L204 428 M184 428 L208 428" stroke="#8a96d0" stroke-width="4.4" stroke-linecap="round"/>`,
    s.halo(210, 396, 22, "#7fe8ff", 0.55, 0.4),
  );

  // mid & foreground rows of crystal crops
  s.add(cropRow([
    [64, 716, 98, 26, "cyan"],
    [188, 704, 80, 22, "pink"],
    [396, 708, 86, 24, "violet"],
    [530, 712, 98, 26, "gold"],
  ]));
  s.add(
    grassTuft(118, 760, 40, "#1a1a48"), grassTuft(236, 774, 36, "#1a1a48"), grassTuft(372, 768, 38, "#1a1a48"), grassTuft(470, 762, 36, "#1a1a48"),
  );
  s.add(cropRow([
    [50, 796, 142, 36, "cyan"],
    [152, 796, 104, 28, "violet"],
    [240, 786, 64, 20, "gold"],
    [350, 790, 74, 22, "pink"],
    [468, 798, 132, 34, "pink"],
    [566, 798, 116, 30, "cyan"],
  ]));
  s.add(dust(1192, 26, [70, 680], [530, 730], 54, ["#7fe8ff", "#ff9fd8", "#ffe08a", "#ffffff"], { rMax: 2.8, sparkle: 0.34, oMax: 0.95 }));
  s.add(
    sparkle(224, 540, 8, "#fff3c4", 0.9), sparkle(392, 600, 8, "#c8fbff", 0.9), star5(160, 612, 8, "#ffe08a", 0.88),
    sparkle(544, 556, 8, "#ffd0e8", 0.9), sparkle(76, 612, 7, "#c8fbff", 0.85), star5(438, 542, 7, "#fff3c4", 0.85),
  );
  s.vignette(0.34, "#08041e");
}

/* ================================================================== */
/* 120 — The Voyager's Radio                                           */
/* ================================================================== */

export function card120(s: Scene): void {
  const bg = s.lin([
    [0, "#061630"],
    [0.3, "#0e2456"],
    [0.58, "#1e2a6a"],
    [0.82, "#30286a"],
    [1, "#12103a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${bg}"/>`);
  const neb = s.blur(30, [0, 0, 600, 800]);
  s.add(
    `<ellipse cx="400" cy="540" rx="210" ry="170" fill="#ffb347" opacity="0.28" filter="${neb}"/>`,
    `<ellipse cx="110" cy="250" rx="180" ry="150" fill="#2fa8c8" opacity="0.22" filter="${neb}"/>`,
    `<ellipse cx="480" cy="170" rx="180" ry="130" fill="#c05ce8" opacity="0.2" filter="${neb}"/>`,
  );
  s.add(starfield(1201, 110, [0, 0, 600, 660], ["#ffffff", "#ffe9c8", "#ffd0e8", "#cfe6ff"], { rMax: 1.9, sparkle: 0.26, sparkleR: 6.5, oMax: 0.95 }));

  // LITTLE ROCKET drifting past, upper left
  s.add(s.halo(108, 150, 90, "#ff9f8a", 0.35, 0.42));
  const rkBody = s.lin([[0, "#fffaf0"], [0.5, "#ffe0c8"], [1, "#c8a8c0"]], 0, 0, 1, 1);
  const rkCoral = s.lin([[0, "#ffc0a0"], [0.5, "#ff8a6b"], [1, "#b8425a"]], 0, 0, 0, 1);
  s.add(
    `<g transform="translate(112 148) rotate(-38) scale(0.56)">` +
      `<g transform="translate(0 94) rotate(180)">${flame(0, 0, 68, 110, "#ff7a3c", "#ffd166", "#fff3c4")}</g>` +
      `<path d="M-46 8 C-80 20 -92 52 -90 88 C-76 80 -60 72 -46 64 Z" fill="${rkCoral}"/>` +
      `<path d="M46 8 C80 20 92 52 90 88 C76 80 60 72 46 64 Z" fill="${rkCoral}"/>` +
      `<rect x="-34" y="82" width="68" height="12" rx="6" fill="#ffd166"/>` +
      `<path d="M0 -172 C36 -160 52 -118 52 -64 L52 48 C52 78 30 92 0 92 C-30 92 -52 78 -52 48 L-52 -64 C-52 -118 -36 -160 0 -172 Z" fill="${rkBody}"/>` +
      `<path d="M0 -194 C18 -178 36 -152 44 -116 L-44 -116 C-36 -152 -18 -178 0 -194 Z" fill="${rkCoral}"/>` +
      `<rect x="-48" y="-122" width="96" height="12" rx="6" fill="#5fd4c8"/>` +
      `<rect x="-52" y="42" width="104" height="14" fill="#5fd4c8"/>` +
      `<circle cx="0" cy="-38" r="34" fill="#ffd166"/><circle cx="0" cy="-38" r="26" fill="#17204e"/>` +
      `<circle cx="-8" cy="-46" r="7" fill="#8fe8ff" opacity="0.8"/><circle cx="9" cy="-30" r="4" fill="#fff3c4" opacity="0.85"/>` +
      `<circle cx="0" cy="-198" r="8" fill="#ffe08a" filter="${s.glow(4, 2)}"/>` +
      star5(-26, 66, 8, "#fff6dc", 0.95) +
      `</g>`,
    `<circle cx="146" cy="196" r="15" fill="#ffe0c8" opacity="0.42" filter="${s.blur(3)}"/>`,
    `<circle cx="172" cy="228" r="21" fill="#ffb0d0" opacity="0.32" filter="${s.blur(4)}"/>`,
    `<circle cx="206" cy="266" r="26" fill="#b388ff" opacity="0.24" filter="${s.blur(5)}"/>`,
    star5(152, 206, 6, "#fff3c4", 0.9), star5(188, 252, 7, "#ffd0e8", 0.85), sparkle(136, 182, 7, "#ffffff", 0.9),
  );

  // SINGING PLANETS
  s.add(s.halo(468, 146, 120, "#5fd4e8", 0.42, 0.4));
  s.add(ringedPlanet(s, 468, 146, 40, "#e0fbff", "#5fd4e8", "#1f6a9a", "#ffe6a8", -18, 0.2));
  s.add(
    `<path d="M448 140 Q455 130 462 140 M474 140 Q481 130 488 140" fill="none" stroke="#123a5a" stroke-width="4.2" stroke-linecap="round"/>` +
      `<ellipse cx="470" cy="160" rx="8.5" ry="10.5" fill="#5a2248"/><ellipse cx="470" cy="164" rx="5" ry="4.4" fill="#ff9a9a"/>` +
      `<circle cx="442" cy="152" r="5.6" fill="#ffb0a8" opacity="0.6"/><circle cx="496" cy="152" r="5.6" fill="#ffb0a8" opacity="0.6"/>` +
      `<path d="M430 156 C416 152 406 142 402 130" fill="none" stroke="#4fc4d8" stroke-width="9" stroke-linecap="round"/><circle cx="401" cy="128" r="8" fill="#bff6ff"/>` +
      `<path d="M506 156 C520 152 530 142 534 130" fill="none" stroke="#4fc4d8" stroke-width="9" stroke-linecap="round"/><circle cx="535" cy="128" r="8" fill="#bff6ff"/>`,
  );
  s.add(s.halo(528, 342, 84, "#ff8fab", 0.4, 0.4));
  s.add(ringedPlanet(s, 528, 342, 26, "#ffe6ee", "#ff8fab", "#a83a78", "#ffe6a8", 16, 0.22));
  s.add(
    `<path d="M516 338 Q520 332 524 338 M534 338 Q538 332 542 338" fill="none" stroke="#5a2248" stroke-width="3.2" stroke-linecap="round"/>` +
      `<path d="M522 350 Q529 358 536 350" fill="none" stroke="#5a2248" stroke-width="3.2" stroke-linecap="round"/>` +
      `<circle cx="512" cy="348" r="4" fill="#ffd0c0" opacity="0.65"/><circle cx="545" cy="348" r="4" fill="#ffd0c0" opacity="0.65"/>`,
  );
  s.add(s.halo(82, 318, 74, "#b388ff", 0.4, 0.4));
  s.add(
    `<circle cx="82" cy="318" r="23" fill="${s.radAt([[0, "#f0e8ff"], [0.55, "#b89cf0"], [0.9, "#6a4ac8"], [1, "#3a2a98"]], 74, 308, 34)}"/>` +
      `<path d="M64 314 Q70 306 76 314 M88 314 Q94 306 100 314" fill="none" stroke="#2a2058" stroke-width="3.4" stroke-linecap="round"/>` +
      `<ellipse cx="82" cy="328" rx="5.4" ry="6.6" fill="#3a2050"/><ellipse cx="82" cy="330" rx="3" ry="2.6" fill="#ff9a9a"/>` +
      `<circle cx="62" cy="324" r="4.4" fill="#ffb0d8" opacity="0.6"/><circle cx="102" cy="324" r="4.4" fill="#ffb0d8" opacity="0.6"/>` +
      `<path d="M56 344 C48 352 44 362 44 372" fill="none" stroke="#a888f0" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M108 344 C116 352 120 362 120 372" fill="none" stroke="#a888f0" stroke-width="8" stroke-linecap="round"/>`,
  );

  // SOUND WAVES & MUSICAL NOTES floating across the sky
  s.add(
    `<path d="M444 498 C494 470 530 420 544 358" fill="none" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" opacity="0.55" stroke-dasharray="16 12"/>`,
    `<path d="M462 488 C522 456 562 398 578 326" fill="none" stroke="#7fe8ff" stroke-width="4.4" stroke-linecap="round" opacity="0.5" stroke-dasharray="14 14"/>`,
    `<path d="M480 478 C548 444 592 382 610 306" fill="none" stroke="#ff9fd8" stroke-width="4" stroke-linecap="round" opacity="0.45" stroke-dasharray="12 16"/>`,
  );
  s.add(
    s.halo(496, 410, 28, "#ffd166", 0.4, 0.4), note(496, 414, 0.95, "#ffe08a", { type: "eighth", rot: -10 }),
    s.halo(556, 300, 28, "#7fe8ff", 0.4, 0.4), note(556, 304, 0.9, "#7fe8ff", { type: "beamed", rot: 10 }),
    note(420, 336, 0.82, "#ff9fd8", { type: "single", rot: -12 }),
    note(492, 242, 0.82, "#fff3c4", { type: "eighth", rot: 8 }),
    note(370, 140, 0.8, "#ffe08a", { type: "beamed", rot: -8 }),
    note(238, 228, 0.74, "#7fe8ff", { type: "single", rot: 10 }),
    note(150, 344, 0.76, "#ff9fd8", { type: "eighth", rot: -10 }),
    note(556, 470, 0.7, "#fff3c4", { type: "single", rot: 8 }),
    sparkle(348, 96, 9, "#fff3c4", 0.9), sparkle(586, 216, 8, "#ffd0e8", 0.9), sparkle(316, 292, 8, "#7fe8ff", 0.85),
    sparkle(164, 250, 7, "#ffe6a8", 0.85), star5(270, 318, 8, "#fff3c4", 0.88),
  );

  // COSY FLOATING RUG / LEDGE at the bottom
  s.add(s.halo(300, 700, 260, "#ffb86b", 0.3, 0.45));
  s.add(
    `<path d="M56 690 C120 724 480 724 544 690 C520 748 440 792 300 800 C160 792 80 748 56 690 Z" fill="${s.linAt([[0, "#4a3a92"], [0.5, "#2a2262"], [1, "#151040"]], 56, 690, 544, 800)}"/>`,
    `<path d="M148 764 L164 792 L184 766 Z" fill="#8f7ae8" opacity="0.7"/><path d="M420 762 L438 792 L456 762 Z" fill="#ff9fd8" opacity="0.65"/>`,
  );
  s.add(
    `<ellipse cx="300" cy="692" rx="262" ry="68" fill="${s.lin([[0, "#ffd0a0"], [0.35, "#ff9a6b"], [0.7, "#b05a8a"], [1, "#4a3a92"]], 0, 0, 1, 1)}"/>` +
      `<ellipse cx="300" cy="686" rx="246" ry="58" fill="${s.lin([[0, "#3fb8c8"], [0.5, "#2a7a9a"], [1, "#1f2a6a"]], 0, 0, 0, 1)}"/>` +
      `<ellipse cx="300" cy="684" rx="216" ry="46" fill="none" stroke="#ffe08a" stroke-width="6" stroke-dasharray="18 12" opacity="0.8"/>` +
      `<ellipse cx="300" cy="680" rx="176" ry="34" fill="#2a2a70" opacity="0.55"/>` +
      `<path d="M96 692 C170 724 430 724 504 692" fill="none" stroke="#ffe6b8" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`,
  );
  // fringe tassels along rug front edge
  for (let i = 0; i < 17; i++) {
    const t = i / 16;
    const fx = 70 + t * 460;
    const fy = 730 - Math.pow((t - 0.5) * 2, 2) * 14;
    s.add(
      `<path d="M${f(fx)} ${f(fy)} L${f(fx + (t - 0.5) * 14)} ${f(fy + 26)}" stroke="${i % 2 ? "#ffd166" : "#ff9a6b"}" stroke-width="5" stroke-linecap="round"/>` +
        `<circle cx="${f(fx + (t - 0.5) * 14)}" cy="${f(fy + 27)}" r="4" fill="${i % 2 ? "#fff3c4" : "#ffd0b0"}"/>`,
    );
  }
  // big floor cushion under robot, crate under radio
  s.add(
    `<ellipse cx="232" cy="652" rx="120" ry="30" fill="#1a1448" opacity="0.45"/>` +
      `<ellipse cx="226" cy="632" rx="106" ry="34" fill="${s.lin([[0, "#ffb09a"], [0.5, "#e8687a"], [1, "#8a2c5a"]])}"/>` +
      `<path d="M138 626 C166 614 290 614 316 626" fill="none" stroke="#ffd8c8" stroke-width="5" stroke-linecap="round" opacity="0.65"/>` +
      `<path d="M148 640 C180 652 274 652 306 640" fill="none" stroke="#a83a5a" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
    `<g transform="translate(406 642)">` +
      `<rect x="-66" y="-16" width="132" height="46" rx="10" fill="${s.lin([[0, "#6fd4d8"], [0.5, "#2f8aa8"], [1, "#1a4a7a"]])}"/>` +
      `<rect x="-66" y="-16" width="132" height="10" rx="5" fill="#ffe08a" opacity="0.85"/>` +
      `<path d="M-48 0 L48 0 M-48 14 L48 14" stroke="#1a4a7a" stroke-width="4" opacity="0.5"/>` +
      star5(0, 24, 9, "#ffe08a", 0.9) +
      `</g>`,
  );

  // potted star flower on left corner of rug
  s.add(
    `<g transform="translate(88 664)">` +
      `<path d="M-20 -4 L20 -4 L14 30 L-14 30 Z" fill="${s.lin([[0, "#ffb08a"], [1, "#c85a4a"]])}"/>` +
      `<rect x="-24" y="-12" width="48" height="12" rx="5" fill="#ffd0a8"/>` +
      `<path d="M0 -10 C-2 -30 -8 -42 -18 -52 M0 -10 C4 -32 12 -44 22 -52 M0 -10 C0 -28 0 -40 2 -56" fill="none" stroke="#3fb89a" stroke-width="5" stroke-linecap="round"/>` +
      leaf(-8, -34, 22, -150, "#4fc4a0", "#d8fff0") + leaf(6, -34, 22, -24, "#4fc4a0", "#d8fff0") +
      s.halo(-18, -56, 22, "#ffe08a", 0.55, 0.4) + star5(-18, -56, 10, "#ffe08a", 1) +
      s.halo(22, -56, 22, "#ff9fd8", 0.55, 0.4) + star5(22, -56, 10, "#ffb0e0", 1) +
      s.halo(2, -60, 24, "#fff3c4", 0.55, 0.4) + star5(2, -60, 11, "#fff3c4", 1) +
      `</g>`,
  );
  // little stack of books beside the cushion
  s.add(
    `<g transform="translate(336 668) rotate(-3)">` +
      `<rect x="-34" y="-6" width="68" height="14" rx="4" fill="#ff8a6b"/><rect x="-28" y="-8" width="56" height="4" rx="2" fill="#ffe0d0" opacity="0.7"/>` +
      `<rect x="-30" y="-20" width="62" height="14" rx="4" fill="#7fe0d0"/><rect x="-24" y="-22" width="50" height="4" rx="2" fill="#e0fff8" opacity="0.7"/>` +
      `<rect x="-26" y="-34" width="54" height="14" rx="4" fill="#ffd166"/><rect x="-20" y="-36" width="42" height="4" rx="2" fill="#fff6dc" opacity="0.8"/>` +
      star5(0, -27, 5, "#ff8a6b", 0.9) +
      `</g>`,
  );

  // WARM GLOW around the radio
  s.add(s.halo(402, 570, 190, "#ffd27a", 0.5, 0.4));
  // THE COZY ROBOT with glowing headphones (sitting, facing the radio)
  const copper = s.linAt([[0, "#fff6e0"], [0.45, "#ffcf94"], [0.8, "#e89a5a"], [1, "#b8663a"]], 166, 500, 292, 640);
  const copperD = s.linAt([[0, "#f0b47a"], [1, "#a85a34"]], 180, 540, 300, 640);
  s.add(
    `<g transform="translate(224 610)">` +
      `<ellipse cx="6" cy="34" rx="86" ry="20" fill="#5a2a4a" opacity="0.35"/>` +
      `<path d="M22 4 C56 16 86 26 118 42" fill="none" stroke="${copperD}" stroke-width="34" stroke-linecap="round"/>` +
      `<path d="M10 16 C44 32 76 46 104 58" fill="none" stroke="${copper}" stroke-width="34" stroke-linecap="round"/>` +
      `<ellipse cx="126" cy="46" rx="24" ry="15" fill="#3fb8c8" transform="rotate(18 126 46)"/><path d="M108 34 C122 32 136 38 144 46" fill="none" stroke="#8ff0e8" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
      `<ellipse cx="112" cy="64" rx="24" ry="15" fill="#2f9aa8" transform="rotate(20 112 64)"/><path d="M94 54 C108 52 122 58 130 66" fill="none" stroke="#8ff0e8" stroke-width="5" stroke-linecap="round" opacity="0.6"/>` +
      `<path d="M-58 -22 C-66 6 -52 34 -16 36 C22 38 44 14 40 -18 C28 -36 -40 -38 -58 -22 Z" fill="${s.linAt([[0, "#fff6e0"], [0.42, "#ffd09a"], [0.78, "#e8985a"], [1, "#b8663a"]], -58, -22, 42, 36)}"/>` +
      `<path d="M-44 -18 C-28 -28 6 -26 26 -16" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.55"/>` +
      `<circle cx="-6" cy="8" r="22" fill="#2a2a6a"/><circle cx="-6" cy="8" r="16" fill="#3fb8c8"/><circle cx="-6" cy="8" r="9" fill="#ffe08a"/>` +
      heart(-6, 8, 7, "#ff8a6b") +
      `<circle cx="-22" cy="22" r="4" fill="#ffd166"/><circle cx="12" cy="24" r="4" fill="#ff8a6b"/>` +
      `<path d="M-48 -18 C-66 0 -64 22 -42 32" fill="none" stroke="${copperD}" stroke-width="24" stroke-linecap="round"/><circle cx="-38" cy="33" r="14" fill="#3fb8c8"/>` +
      `<path d="M30 -14 C58 -10 84 2 106 12" fill="none" stroke="${copper}" stroke-width="24" stroke-linecap="round"/><circle cx="108" cy="13" r="14" fill="#3fb8c8"/>` +
      `<rect x="-18" y="-52" width="36" height="22" rx="9" fill="${copperD}"/>` +
      `<rect x="-62" y="-142" width="124" height="102" rx="42" fill="${copper}"/>` +
      `<path d="M-46 -132 C-26 -142 22 -142 44 -132" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.55"/>` +
      `<rect x="-44" y="-124" width="88" height="56" rx="24" fill="#1c2050"/>` +
      `<rect x="-40" y="-120" width="80" height="48" rx="21" fill="${s.radAt([[0, "#2a3a8a"], [0.65, "#161a48"], [1, "#0d1034"]], -8, -108, 66)}"/>` +
      `<path d="M-28 -100 Q-18 -86 -8 -100 M8 -100 Q18 -86 28 -100" fill="none" stroke="#ffe08a" stroke-width="6.5" stroke-linecap="round"/>` +
      `<path d="M-10 -80 Q0 -70 10 -80" fill="none" stroke="#ff9a6b" stroke-width="5.5" stroke-linecap="round"/>` +
      `<circle cx="-32" cy="-82" r="5.5" fill="#ff8a9a" opacity="0.6"/><circle cx="32" cy="-82" r="5.5" fill="#ff8a9a" opacity="0.6"/>` +
      `<path d="M0 -142 C2 -164 -4 -178 4 -190" fill="none" stroke="${copperD}" stroke-width="8" stroke-linecap="round"/>` +
      `<circle cx="5" cy="-196" r="26" fill="#7fe8ff" opacity="0.3" filter="${s.blur(5)}"/><circle cx="5" cy="-196" r="10" fill="#7fe8ff"/><circle cx="2" cy="-199" r="3.4" fill="#ffffff"/>` +
      // headphones
      `<circle cx="-64" cy="-84" r="52" fill="#ff8a6b" opacity="0.32" filter="${s.blur(8)}"/>` +
      `<path d="M-62 -96 C-68 -164 68 -164 62 -96" fill="none" stroke="#2f9aa8" stroke-width="15" stroke-linecap="round"/>` +
      `<path d="M-56 -104 C-60 -152 60 -152 56 -104" fill="none" stroke="#8ff0e8" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
      `<rect x="-86" y="-118" width="34" height="66" rx="16" fill="${s.lin([[0, "#ffb09a"], [0.5, "#ff7a6b"], [1, "#c8425a"]])}"/>` +
      `<rect x="-80" y="-110" width="22" height="50" rx="11" fill="none" stroke="#ffe08a" stroke-width="4.5" opacity="0.9"/>` +
      `<rect x="52" y="-118" width="34" height="66" rx="16" fill="${s.lin([[0, "#ffb09a"], [0.5, "#ff7a6b"], [1, "#c8425a"]])}"/>` +
      `<rect x="58" y="-110" width="22" height="50" rx="11" fill="none" stroke="#ffe08a" stroke-width="4.5" opacity="0.9"/>` +
      `<circle cx="-72" cy="-124" r="5" fill="#ffe08a"/><circle cx="72" cy="-124" r="5" fill="#ffe08a"/>` +
      `</g>`,
  );

  // THE VOYAGER'S RADIO (vintage, glowing)
  const radioBody = s.lin([[0, "#ffc0a0"], [0.45, "#ff8a6b"], [0.82, "#d24a5a"], [1, "#8a2448"]], 0, 0, 1, 1);
  s.add(
    `<g transform="translate(404 562) rotate(3)">` +
      `<path d="M-38 -58 C-38 -86 38 -86 38 -58" fill="none" stroke="#c9844a" stroke-width="9" stroke-linecap="round"/>` +
      `<path d="M36 -52 C58 -88 76 -122 86 -152" fill="none" stroke="#d8a86a" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="87" cy="-155" r="8" fill="#ffe08a" filter="${s.glow(4, 2)}"/>` +
      `<rect x="-46" y="56" width="22" height="10" rx="5" fill="#5a2a3a"/><rect x="24" y="56" width="22" height="10" rx="5" fill="#5a2a3a"/>` +
      `<rect x="-74" y="-58" width="148" height="116" rx="26" fill="${radioBody}"/>` +
      `<rect x="-66" y="-50" width="132" height="100" rx="20" fill="${s.lin([[0, "#fff6e0"], [0.55, "#ffe6c0"], [1, "#f0c89a"]])}"/>` +
      `<path d="M-58 -42 C-36 -50 36 -50 58 -42" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.75"/>` +
      `<circle cx="-30" cy="4" r="28" fill="#3a2a4a"/><circle cx="-30" cy="4" r="22" fill="none" stroke="#ffb86b" stroke-width="3" opacity="0.75"/>` +
      `<circle cx="-30" cy="4" r="15" fill="none" stroke="#ffb86b" stroke-width="3" opacity="0.65"/><circle cx="-30" cy="4" r="8" fill="#ffb86b" opacity="0.85"/>` +
      `<circle cx="-42" cy="-8" r="3" fill="#ffe6b8" opacity="0.8"/><circle cx="-18" cy="16" r="3" fill="#ffe6b8" opacity="0.8"/><circle cx="-42" cy="16" r="2.6" fill="#ffe6b8" opacity="0.7"/><circle cx="-18" cy="-8" r="2.6" fill="#ffe6b8" opacity="0.7"/>` +
      `<rect x="8" y="-34" width="52" height="38" rx="10" fill="#3a2050"/>` +
      `<rect x="12" y="-30" width="44" height="30" rx="8" fill="${s.radAt([[0, "#fffbe0"], [0.5, "#ffe08a"], [1, "#ffb347"]], 28, -18, 34)}"/>` +
      `<g stroke="#8a4a2a" stroke-width="2.6" stroke-linecap="round"><path d="M18 -12 L18 -20 M26 -12 L26 -24 M34 -12 L34 -22 M42 -12 L42 -18 M50 -12 L50 -22"/></g>` +
      `<path d="M22 -28 L42 -8" stroke="#d23a4e" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="-28" r="4" fill="#d23a4e"/>` +
      `<circle cx="20" cy="26" r="9" fill="#ffd166"/><path d="M20 19 L20 26" stroke="#8a4a2a" stroke-width="4" stroke-linecap="round"/>` +
      `<circle cx="48" cy="26" r="9" fill="#5fd4c8"/><path d="M48 19 L54 24" stroke="#1f6a7a" stroke-width="4" stroke-linecap="round"/>` +
      star5(34, 8, 8, "#ff8a6b", 0.95) +
      `<path d="M-84 -18 C-92 -10 -92 10 -84 18 M-92 -28 C-104 -14 -104 16 -92 28" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
  );
  // music notes popping right out of the radio
  s.add(
    s.halo(442, 462, 32, "#fff3c4", 0.5, 0.4), note(442, 466, 0.9, "#fff3c4", { type: "eighth", rot: -14 }),
    note(480, 512, 0.66, "#7fe8ff", { type: "single", rot: 8 }),
    sparkle(454, 420, 9, "#fff3c4", 0.95), sparkle(418, 492, 8, "#ffe08a", 0.9), star5(534, 414, 8, "#fff3c4", 0.9),
  );

  // cozy mug & blanket folds foreground
  s.add(
    `<g transform="translate(470 668) rotate(-4)">` +
      `<path d="M-14 24 C-18 4 -6 -4 8 -2 C22 0 26 10 22 24 C18 30 -8 30 -14 24 Z" fill="${s.lin([[0, "#8ff0e8"], [0.5, "#3fb8c8"], [1, "#1f6a98"]])}"/>` +
      `<path d="M-6 8 C-2 14 8 14 12 6" fill="none" stroke="#bff6ff" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M-22 20 C-14 28 16 30 28 20" fill="none" stroke="#1a4a7a" stroke-width="4" opacity="0.5"/>` +
      star5(4, 14, 6, "#ffe08a", 0.9) +
      `</g>`,
    `<g transform="translate(122 694)">` +
      `<path d="M-26 6 C-16 -12 22 -12 30 4 C34 14 18 22 -4 20 C-18 18 -30 14 -26 6 Z" fill="#ff9a6b"/>` +
      `<path d="M-16 0 C-4 -6 12 -6 22 0" fill="none" stroke="#ffd8c0" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
    `<g transform="translate(506 690)">` +
      `<path d="M-20 4 C-10 -12 24 -10 30 6 C32 16 16 22 -4 20 C-16 18 -24 12 -20 4 Z" fill="#b388ff"/>` +
      `<path d="M-10 2 C0 -4 14 -2 22 4" fill="none" stroke="#e0d0ff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>` +
      `</g>`,
  );
  s.add(
    sparkle(64, 560, 8, "#ffe6a8", 0.9), sparkle(548, 610, 8, "#7fe8ff", 0.9), star5(330, 620, 7, "#fff3c4", 0.88),
    sparkle(180, 752, 8, "#ffd0e8", 0.85), sparkle(420, 760, 8, "#fff3c4", 0.85),
  );
  s.vignette(0.36, "#07061e");
}

export const cosmosB: Array<(s: Scene) => void> = [
  card103,
  card104,
  card105,
  card106,
  card107,
  card108,
  card109,
  card110,
  card111,
  card112,
  card113,
  card114,
  card115,
  card116,
  card117,
  card118,
  card119,
  card120,
];

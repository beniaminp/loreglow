/**
 * Cozy Hearth — cards 157–174 (first half).
 * Warm interiors, gentle lamplight, steam, soft textures and everyday rituals.
 * Each scene is an original 600x800 portrait SVG composed with the kit DSL.
 */
import {
  Scene,
  f,
  rng,
  pick,
  ridge,
  sparkle,
  star5,
  dot,
  ellipse,
  starfield,
  cloud,
  crescent,
  heart,
  dust,
  pine,
  roundTree,
  leaf,
  flowerHead,
  wildflower,
  grassTuft,
  strokePath,
  lightShaft,
  scatter,
  envelope,
  foliageCluster,
  waveBand,
} from "./kit.ts";

/* ------------------------------------------------------------------ */
/* Local helpers                                                       */
/* ------------------------------------------------------------------ */

/** Soft layered steam wisp rising from (x, y). */
function wisp(x: number, y: number, h: number, sway: number, color = "#fff3dc", width = 12, opacity = 0.55): string {
  const d = `M${f(x)} ${f(y)} C${f(x - sway)} ${f(y - h * 0.26)} ${f(x + sway)} ${f(y - h * 0.46)} ${f(x)} ${f(y - h * 0.64)} C${f(x - sway * 0.8)} ${f(y - h * 0.82)} ${f(x + sway * 0.3)} ${f(y - h * 0.9)} ${f(x + sway * 0.34)} ${f(y - h)}`;
  return (
    `<g fill="none" stroke-linecap="round">` +
    `<path d="${d}" stroke="${color}" stroke-width="${f(width * 2.4)}" opacity="${f(opacity * 0.3)}"/>` +
    `<path d="${d}" stroke="${color}" stroke-width="${f(width)}" opacity="${f(opacity * 0.82)}"/>` +
    `<path d="${d}" stroke="#fffdf6" stroke-width="${f(width * 0.36)}" opacity="${f(opacity * 0.75)}" transform="translate(${f(-width * 0.28)} 0)"/>` +
    `</g>`
  );
}

/** Teacup on a saucer; origin at saucer bottom center. */
function teacup(x: number, y: number, sc: number, body: string, shade: string, tea: string, band = "#fff6e6", steam = false): string {
  const g =
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    `<ellipse cx="0" cy="10" rx="48" ry="11" fill="${shade}"/>` +
    `<ellipse cx="0" cy="7" rx="38" ry="8" fill="${body}"/>` +
    `<path d="M30 -22 C52 -26 56 -2 28 -4" fill="none" stroke="${shade}" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M-32 -36 C-33 -12 -22 2 0 2 C22 2 33 -12 32 -36 Z" fill="${body}"/>` +
    `<path d="M-29 -30 C-27 -18 -22 -8 -12 -2" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.5"/>` +
    `<path d="M-31 -20 C-10 -15 10 -15 31 -20" fill="none" stroke="${band}" stroke-width="5.5" opacity="0.92"/>` +
    `<ellipse cx="0" cy="-36" rx="32" ry="9" fill="${shade}"/>` +
    `<ellipse cx="0" cy="-35" rx="27" ry="6.5" fill="${tea}"/>` +
    `<ellipse cx="-8" cy="-36" rx="10" ry="2.4" fill="#ffffff" opacity="0.35"/>` +
    `</g>`;
  if (!steam) return g;
  return (
    g +
    wisp(x - 6 * sc, y - 42 * sc, 70 * sc, 12 * sc, "#fff6e6", 6 * sc, 0.55) +
    wisp(x + 10 * sc, y - 44 * sc, 48 * sc, 8 * sc, "#ffe9c8", 4.5 * sc, 0.42)
  );
}

/** Chunky mug; origin at base center. */
function mug(x: number, y: number, sc: number, body: string, shade: string, top = "#7a4226", marsh = false, steam = false): string {
  let g =
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    `<ellipse cx="0" cy="4" rx="42" ry="8" fill="${shade}" opacity="0.55"/>` +
    `<path d="M30 -44 C56 -46 58 -12 28 -14" fill="none" stroke="${shade}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M30 -44 C56 -46 58 -12 28 -14" fill="none" stroke="${body}" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M-32 -66 L32 -66 C33 -30 28 0 0 0 C-28 0 -33 -30 -32 -66 Z" fill="${body}"/>` +
    `<path d="M-26 -58 C-25 -34 -20 -10 -8 -3" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.45"/>` +
    `<path d="M-31 -34 C-10 -29 10 -29 31 -34" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.4"/>` +
    `<ellipse cx="0" cy="-66" rx="32" ry="8.5" fill="${shade}"/>` +
    `<ellipse cx="0" cy="-64" rx="27" ry="6" fill="${top}"/>`;
  if (marsh) {
    g +=
      `<ellipse cx="-11" cy="-66" rx="10" ry="6" fill="#fffaf0"/><ellipse cx="8" cy="-68" rx="9" ry="5.5" fill="#fff3e0"/><ellipse cx="20" cy="-64" rx="6" ry="4.5" fill="#fffaf0"/>` +
      `<path d="M-14 -68 Q-11 -71 -8 -68 M4 -70 Q7 -73 10 -70" stroke="#e8d0b0" stroke-width="1.8" fill="none" opacity="0.6"/>`;
  }
  g += `</g>`;
  if (!steam) return g;
  return (
    g +
    wisp(x - 4 * sc, y - 74 * sc, 66 * sc, 11 * sc, "#fff3dc", 5.5 * sc, 0.5) +
    wisp(x + 12 * sc, y - 72 * sc, 46 * sc, 8 * sc, "#ffe6c0", 4 * sc, 0.38)
  );
}

/** Curled sleeping cat; origin at ground center, faces left by default. */
function curledCat(x: number, y: number, sc: number, body: string, shade: string, light: string, stripe: string, flip = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc * flip)} ${f(sc)})">` +
    `<ellipse cx="0" cy="12" rx="106" ry="15" fill="#140c14" opacity="0.25"/>` +
    // tail curling around the front
    `<path d="M68 -44 C112 -32 114 8 66 17 C34 22 4 15 -22 27" fill="none" stroke="${shade}" stroke-width="24" stroke-linecap="round"/>` +
    `<path d="M92 -22 C100 -8 94 8 78 14" fill="none" stroke="${stripe}" stroke-width="6" stroke-linecap="round" opacity="0.55" stroke-dasharray="2 17"/>` +
    // body
    `<ellipse cx="6" cy="-40" rx="92" ry="54" fill="${body}"/>` +
    `<circle cx="52" cy="-32" r="42" fill="${light}" opacity="0.88"/>` +
    `<path d="M86 -54 C64 -42 56 -22 62 -2" fill="none" stroke="${shade}" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
    // back stripes
    `<path d="M-4 -84 C4 -68 4 -54 0 -42 M22 -90 C30 -72 30 -58 26 -44 M48 -86 C56 -70 54 -54 50 -42" fill="none" stroke="${stripe}" stroke-width="7.5" stroke-linecap="round" opacity="0.55"/>` +
    // ears
    `<path d="M-86 -60 L-94 -104 L-62 -84 Z" fill="${shade}"/>` +
    `<path d="M-54 -86 L-38 -116 L-26 -76 Z" fill="${shade}"/>` +
    `<path d="M-84 -68 L-88 -93 L-69 -80 Z" fill="#ffb3b8"/>` +
    `<path d="M-47 -85 L-40 -102 L-33 -79 Z" fill="#ffb3b8"/>` +
    // head
    `<circle cx="-62" cy="-58" r="38" fill="${body}"/>` +
    `<ellipse cx="-72" cy="-46" rx="21" ry="14" fill="${light}" opacity="0.9"/>` +
    `<path d="M-88 -64 Q-81 -57 -74 -64 M-58 -66 Q-51 -59 -44 -66" fill="none" stroke="#3a2430" stroke-width="3.8" stroke-linecap="round"/>` +
    `<path d="M-72 -52 L-65 -52 L-68.5 -47 Z" fill="#e8848a"/>` +
    `<path d="M-68.5 -47 Q-68.5 -42 -74 -43 M-68.5 -47 Q-68.5 -42 -63 -43" fill="none" stroke="#6a3a3a" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M-86 -48 L-108 -45 M-86 -43 L-106 -35 M-50 -49 L-30 -47 M-50 -44 L-32 -37" fill="none" stroke="#fff6e6" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>` +
    `<circle cx="-86" cy="-50" r="6.5" fill="#ff9a8a" opacity="0.45"/>` +
    // tucked paw
    `<ellipse cx="-34" cy="-8" rx="24" ry="12" fill="${light}"/>` +
    `<path d="M-46 -10 L-44 -2 M-36 -11 L-35 -2 M-26 -10 L-26 -2" stroke="${shade}" stroke-width="2" opacity="0.5" stroke-linecap="round"/>` +
    `</g>`
  );
}

/** Seated puppy facing viewer; origin at feet center. */
function puppySit(
  x: number,
  y: number,
  sc: number,
  fur: string,
  shade: string,
  belly: string,
  ear: string,
  collar: string,
  opts: { patch?: string; tongue?: boolean; wag?: boolean; eyeColor?: string } = {},
): string {
  const { patch, tongue = true, wag = true, eyeColor = "#2a1c28" } = opts;
  const eye = (cx: number) =>
    `<circle cx="${cx}" cy="-118" r="5.6" fill="${eyeColor}"/><circle cx="${cx - 1.6}" cy="-120" r="1.8" fill="#fff"/>`;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    `<ellipse cx="0" cy="6" rx="64" ry="13" fill="#140c14" opacity="0.24"/>` +
    (wag
      ? `<path d="M40 -28 C78 -34 96 -62 84 -84" fill="none" stroke="${fur}" stroke-width="18" stroke-linecap="round"/>` +
        `<path d="M50 -34 C76 -42 86 -60 82 -74" fill="none" stroke="${shade}" stroke-width="5" stroke-linecap="round" opacity="0.4"/>` +
        `<path d="M104 -70 Q112 -58 104 -48 M96 -84 Q110 -74 106 -60" fill="none" stroke="${shade}" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>`
      : "") +
    `<path d="M-46 -4 C-58 -44 -44 -92 0 -94 C44 -92 58 -44 46 -4 Z" fill="${fur}"/>` +
    `<ellipse cx="0" cy="-38" rx="30" ry="40" fill="${belly}"/>` +
    `<rect x="-30" y="-48" width="22" height="50" rx="11" fill="${fur}"/>` +
    `<rect x="8" y="-48" width="22" height="50" rx="11" fill="${fur}"/>` +
    `<ellipse cx="-19" cy="0" rx="14" ry="8" fill="${belly}"/><ellipse cx="19" cy="0" rx="14" ry="8" fill="${belly}"/>` +
    `<path d="M-17 -1 L-17 4 M-19 -1 L-19 4 M31 -1 L31 4 M29 -1 L29 4" stroke="${shade}" stroke-width="2" opacity="0.5" stroke-linecap="round"/>` +
    `<path d="M-36 -78 C-16 -66 16 -66 36 -78" fill="none" stroke="${collar}" stroke-width="11" stroke-linecap="round"/>` +
    `<circle cx="0" cy="-64" r="9" fill="#ffd166" stroke="#d99a2a" stroke-width="2.5"/><circle cx="-2" cy="-66" r="3" fill="#fff6c8" opacity="0.7"/>` +
    // floppy ears
    `<ellipse cx="-44" cy="-116" rx="19" ry="34" fill="${ear}" transform="rotate(14 -44 -116)"/>` +
    `<ellipse cx="44" cy="-116" rx="19" ry="34" fill="${ear}" transform="rotate(-14 44 -116)"/>` +
    // head
    `<circle cx="0" cy="-112" r="44" fill="${fur}"/>` +
    (patch ? `<ellipse cx="-24" cy="-120" rx="20" ry="22" fill="${patch}" opacity="0.9"/>` : "") +
    `<ellipse cx="0" cy="-98" rx="24" ry="18" fill="${belly}"/>` +
    `<ellipse cx="0" cy="-106" rx="8.5" ry="6" fill="#2e2230"/>` +
    `<path d="M0 -100 L0 -93 M0 -93 Q-8 -87 -15 -91 M0 -93 Q8 -87 15 -91" fill="none" stroke="#4a3030" stroke-width="2.6" stroke-linecap="round"/>` +
    eye(-18) +
    eye(18) +
    `<path d="M-26 -128 Q-19 -132 -12 -128 M12 -128 Q19 -132 26 -128" fill="none" stroke="${shade}" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>` +
    `<circle cx="-28" cy="-101" r="7.5" fill="#ff9a8a" opacity="0.5"/><circle cx="28" cy="-101" r="7.5" fill="#ff9a8a" opacity="0.5"/>` +
    (tongue ? `<path d="M-8 -89 Q0 -76 8 -89 Z" fill="#ff8a9a"/><path d="M0 -88 L0 -80" stroke="#e26a7a" stroke-width="1.8" stroke-linecap="round"/>` : "") +
    `</g>`
  );
}

/** Curved line of triangular party flags. */
function bunting(x1: number, y1: number, x2: number, y2: number, sag: number, n: number, colors: string[], size = 22): string {
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + sag * 2;
  const pt = (t: number): [number, number] => [
    (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2,
    (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2,
  ];
  let g = `<path d="M${f(x1)} ${f(y1)} Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}" fill="none" stroke="#7a5a44" stroke-width="2.6" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) {
    const a = pt((i + 0.15) / n);
    const b = pt((i + 0.85) / n);
    const m: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + size];
    g += `<path d="M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])} L${f(m[0])} ${f(m[1])} Z" fill="${colors[i % colors.length]}"/>`;
    g += `<path d="M${f(a[0])} ${f(a[1])} L${f((a[0] + m[0]) / 2)} ${f((a[1] + m[1]) / 2)}" stroke="#fff" stroke-width="1.6" opacity="0.3"/>`;
  }
  return g;
}

/** Bright balloon with highlight and knot (origin at balloon center). */
function balloon(x: number, y: number, rx: number, ry: number, color: string, shade: string, alpha = 1): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)})"${alpha < 1 ? ` opacity="${f(alpha)}"` : ""}>` +
    `<ellipse cx="0" cy="0" rx="${f(rx)}" ry="${f(ry)}" fill="${color}"/>` +
    `<path d="M${f(-rx * 0.62)} ${f(-ry * 0.36)} C${f(-rx * 0.74)} ${f(-ry * 0.64)} ${f(-rx * 0.38)} ${f(-ry * 0.84)} ${f(-rx * 0.14)} ${f(-ry * 0.82)}" fill="none" stroke="#ffffff" stroke-width="${f(rx * 0.16)}" stroke-linecap="round" opacity="0.4"/>` +
    `<ellipse cx="${f(-rx * 0.3)}" cy="${f(-ry * 0.44)}" rx="${f(rx * 0.14)}" ry="${f(ry * 0.2)}" fill="#ffffff" opacity="0.34" transform="rotate(24 ${f(-rx * 0.3)} ${f(-ry * 0.44)})"/>` +
    `<path d="M${f(-rx * 0.18)} ${f(ry - 2)} L${f(rx * 0.18)} ${f(ry - 2)} L0 ${f(ry + rx * 0.34)} Z" fill="${shade}"/>` +
    `<path d="M${f(rx * 0.46)} ${f(ry * 0.46)} C${f(rx * 0.86)} ${f(ry * 0.72)} ${f(rx * 0.6)} ${f(ry * 1.02)} 0 ${f(ry * 0.98)} C${f(-rx * 0.35)} ${f(ry * 0.96)} ${f(-rx * 0.55)} ${f(ry * 0.86)} ${f(-rx * 0.6)} ${f(ry * 0.74)}" fill="none" stroke="${shade}" stroke-width="${f(rx * 0.1)}" stroke-linecap="round" opacity="0.28"/>` +
    `</g>`
  );
}

/** Slanted rain streaks within a bounding box. */
function rainLines(seed: number, count: number, x0: number, y0: number, x1: number, y1: number, color: string, len = 28, op = 0.5): string {
  const rand = rng(seed);
  let g = "";
  for (let i = 0; i < count; i++) {
    const x = x0 + rand() * (x1 - x0);
    const y = y0 + rand() * (y1 - y0);
    const l = len * (0.55 + rand() * 0.9);
    g += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - l * 0.26)}" y2="${f(y + l)}" stroke="${color}" stroke-width="${f(1.1 + rand() * 1.5)}" stroke-linecap="round" opacity="${f(op * (0.45 + rand() * 0.55))}"/>`;
  }
  return g;
}

/** Translucent soap bubble. */
function bubble(x: number, y: number, r: number, tint = "#e8fbff", op = 0.8): string {
  return (
    `<g opacity="${f(op)}">` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${tint}" opacity="0.28"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(1.4, r * 0.12))}" opacity="0.88"/>` +
    `<path d="M${f(x - r * 0.58)} ${f(y - r * 0.3)} A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(x - r * 0.2)} ${f(y - r * 0.62)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(1.4, r * 0.15))}" stroke-linecap="round" opacity="0.9"/>` +
    `<circle cx="${f(x + r * 0.36)}" cy="${f(y + r * 0.38)}" r="${f(Math.max(1.2, r * 0.1))}" fill="#ffffff" opacity="0.7"/>` +
    `</g>`
  );
}

/** Fern frond growing from (x, y) toward angle `ang` degrees. */
function frond(x: number, y: number, len: number, ang: number, color: string, light: string, pairs = 7): string {
  const rad = (ang * Math.PI) / 180;
  const ex = x + Math.cos(rad) * len;
  const ey = y + Math.sin(rad) * len;
  const cx = x + Math.cos(rad) * len * 0.5 - Math.sin(rad) * len * 0.16;
  const cy = y + Math.sin(rad) * len * 0.5 + Math.cos(rad) * len * 0.16;
  let g = `<path d="M${f(x)} ${f(y)} Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}" fill="none" stroke="${light}" stroke-width="${f(Math.max(2, len * 0.032))}" stroke-linecap="round"/>`;
  for (let i = 1; i <= pairs; i++) {
    const t = i / (pairs + 1.25);
    const px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * ex;
    const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * ey;
    const ll = len * 0.26 * (1 - t * 0.62) + 5;
    g += leaf(px, py, ll, ang - 58, color);
    g += leaf(px, py, ll, ang + 58, color);
  }
  g += leaf(ex, ey, Math.max(8, len * 0.14), ang, light);
  return g;
}

/** Wicker / woven crosshatch patch clipped elsewhere. */
function weave(x: number, y: number, w: number, h: number, color: string, step = 18, sw = 2.4, op = 0.4): string {
  let g = `<g stroke="${color}" stroke-width="${sw}" opacity="${op}" stroke-linecap="round">`;
  for (let i = -h; i < w; i += step) {
    g += `<line x1="${f(x + i)}" y1="${f(y)}" x2="${f(x + i + h * 0.55)}" y2="${f(y + h)}"/>`;
    g += `<line x1="${f(x + i + h * 0.55)}" y1="${f(y)}" x2="${f(x + i)}" y2="${f(y + h)}"/>`;
  }
  return g + `</g>`;
}

/** Row of standing books on a shelf, baseline at `base`. */
function bookRow(seed: number, x0: number, x1: number, base: number, h: number, palette: string[]): string {
  const rand = rng(seed);
  let g = "";
  let x = x0;
  while (x < x1 - 12) {
    const w = 11 + rand() * 13;
    if (x + w > x1) break;
    const bh = h * (0.58 + rand() * 0.42);
    const c = pick(rand, palette);
    const lean = rand() < 0.14 ? (rand() < 0.5 ? -1 : 1) * (6 + rand() * 6) : 0;
    const y = base - bh;
    g += `<g transform="rotate(${f(lean)} ${f(x + w / 2)} ${f(base)})">` +
      `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(bh)}" rx="2.5" fill="${c}"/>` +
      `<rect x="${f(x + 2.5)}" y="${f(y + bh * 0.16)}" width="${f(w - 5)}" height="${f(Math.max(3, bh * 0.08))}" fill="#fff3dc" opacity="0.55"/>` +
      `<rect x="${f(x + 2.5)}" y="${f(y + bh * 0.78)}" width="${f(w - 5)}" height="${f(Math.max(2.5, bh * 0.06))}" fill="#fff3dc" opacity="0.4"/>` +
      `<rect x="${f(x)}" y="${f(y)}" width="3" height="${f(bh)}" rx="1.5" fill="#000" opacity="0.16"/>` +
      `</g>`;
    x += w + 1 + (rand() < 0.2 ? 3 : 0);
  }
  return g;
}

/** Stack of horizontal books; origin at bottom center. */
function bookStack(x: number, y: number, sc: number, colors: string[], n = 4, rot = 0): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">`;
  for (let i = 0; i < n; i++) {
    const w = 92 - i * 5 + (i % 2) * 9;
    const c = colors[i % colors.length];
    g +=
      `<g transform="translate(${i % 2 ? 5 : -4} ${-i * 17})">` +
      `<rect x="${f(-w / 2)}" y="-17" width="${f(w)}" height="17" rx="3.5" fill="${c}"/>` +
      `<rect x="${f(-w / 2 + 9)}" y="-14" width="${f(w - 22)}" height="11" rx="2" fill="#fff3dc"/>` +
      `<path d="M${f(-w / 2 + 15)} -10.5 L${f(w / 2 - 18)} -10.5 M${f(-w / 2 + 15)} -6.5 L${f(w / 2 - 34)} -6.5" stroke="#c9a878" stroke-width="2" opacity="0.6" stroke-linecap="round"/>` +
      `<rect x="${f(-w / 2)}" y="-17" width="7" height="17" rx="2" fill="#000" opacity="0.15"/>` +
      `</g>`;
  }
  return g + `</g>`;
}

/** Lemon with tip nubs and shine (origin at center). */
function lemon(x: number, y: number, sc: number, rot = 0): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})">` +
    `<path d="M-25 0 L-33 -4 L-30 4 Z M25 0 L33 -4 L30 4 Z" fill="#f2c94c"/>` +
    `<ellipse cx="0" cy="0" rx="26" ry="19" fill="#ffe066"/>` +
    `<path d="M-22 6 C-12 16 10 17 22 6 C10 20 -12 20 -22 6 Z" fill="#f2c94c" opacity="0.7"/>` +
    `<ellipse cx="-7" cy="-8" rx="11" ry="4.4" fill="#fff6b8" opacity="0.7" transform="rotate(-16 -7 -8)"/>` +
    `<circle cx="-16" cy="-2" r="1.6" fill="#e8b83a" opacity="0.7"/><circle cx="4" cy="6" r="1.4" fill="#e8b83a" opacity="0.6"/><circle cx="14" cy="-4" r="1.5" fill="#e8b83a" opacity="0.6"/>` +
    `</g>`
  );
}

/** Stitch-dashed patch for quilts. */
function quiltPatch(x: number, y: number, w: number, h: number, color: string, pattern: number, light = "#fff6e6", dark = "#3a2430"): string {
  let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${color}"/>`;
  const cx = x + w / 2;
  const cy = y + h / 2;
  if (pattern === 1) {
    g += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(Math.min(w, h) * 0.2)}" fill="${light}" opacity="0.8"/>`;
    g += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(Math.min(w, h) * 0.09)}" fill="${color}"/>`;
  } else if (pattern === 2) {
    g += `<path d="M${f(x + w * 0.2)} ${f(y + h * 0.3)} L${f(x + w * 0.8)} ${f(y + h * 0.3)} M${f(x + w * 0.2)} ${f(y + h * 0.52)} L${f(x + w * 0.8)} ${f(y + h * 0.52)} M${f(x + w * 0.2)} ${f(y + h * 0.74)} L${f(x + w * 0.8)} ${f(y + h * 0.74)}" stroke="${light}" stroke-width="${f(Math.max(2, h * 0.07))}" stroke-linecap="round" opacity="0.75"/>`;
  } else if (pattern === 3) {
    g += `<path d="M${f(cx)} ${f(cy - h * 0.22)} L${f(cx + w * 0.16)} ${f(cy)} L${f(cx)} ${f(cy + h * 0.22)} L${f(cx - w * 0.16)} ${f(cy)} Z" fill="${light}" opacity="0.72"/>`;
  } else if (pattern === 4) {
    for (const [dx, dy] of [[-0.24, -0.2], [0.22, -0.16], [-0.12, 0.22], [0.26, 0.22]] as const) {
      g += `<circle cx="${f(cx + dx * w)}" cy="${f(cy + dy * h)}" r="${f(Math.min(w, h) * 0.075)}" fill="${light}" opacity="0.8"/>`;
    }
  } else if (pattern === 5) {
    g += `<path d="M${f(x)} ${f(y)} L${f(x + w)} ${f(y + h)} M${f(x + w)} ${f(y)} L${f(x)} ${f(y + h)}" stroke="${light}" stroke-width="${f(Math.max(1.5, h * 0.05))}" opacity="0.4"/>`;
  }
  g += `<rect x="${f(x + 2.5)}" y="${f(y + 2.5)}" width="${f(w - 5)}" height="${f(h - 5)}" fill="none" stroke="${light}" stroke-width="2" stroke-dasharray="4 4.5" opacity="0.8"/>`;
  g += `<path d="M${f(x + w - 2)} ${f(y + 2)} L${f(x + w - 2)} ${f(y + h - 2)} M${f(x + 2)} ${f(y + h - 2)} L${f(x + w - 2)} ${f(y + h - 2)}" stroke="${dark}" stroke-width="1.6" opacity="0.14"/>`;
  return g;
}

/** Friendly framed mini-picture. */
function frame(x: number, y: number, w: number, h: number, outer: string, inner: string, art: string, rot = 0): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">` +
    `<rect x="${f(-w / 2)}" y="${f(-h / 2)}" width="${f(w)}" height="${f(h)}" rx="5" fill="${outer}"/>` +
    `<rect x="${f(-w / 2 + 7)}" y="${f(-h / 2 + 7)}" width="${f(w - 14)}" height="${f(h - 14)}" rx="3" fill="${inner}"/>` +
    art +
    `</g>`
  );
}

/* ================================================================== */
/* 157 — Rainy Window Cat                                              */
/* ================================================================== */

export function card157(s: Scene): void {
  // Wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#2a2136"], [0.45, "#3d2a3c"], [0.8, "#553240"], [1, "#2a1e2c"]])}"/>`);
  // wallpaper motif
  for (let gy = 0; gy < 6; gy++) {
    for (let gx = 0; gx < 5; gx++) {
      const px = 36 + gx * 132 + (gy % 2 ? 66 : 0);
      const py = 90 + gy * 128;
      if (px > 130 && px < 560 && py < 560) continue;
      s.add(`<g opacity="0.13" transform="translate(${px} ${py})"><circle r="3" fill="#ffcf9a"/><circle cx="12" cy="12" r="2" fill="#ffcf9a"/><circle cx="-12" cy="12" r="2" fill="#ffcf9a"/><circle cx="0" cy="24" r="2" fill="#ffcf9a"/><circle cx="-4" cy="4" r="1.5" fill="#ffcf9a"/></g>`);
    }
  }

  // Arched rainy window
  const winClip = s.clipRaw(`<path d="M178 540 L178 225 A168 168 0 0 1 514 225 L514 540 Z"/>`);
  s.add(s.halo(346, 290, 250, "#5aa6b8", 0.35, 0.45));
  const sky = s.lin([[0, "#12233e"], [0.45, "#1e4258"], [0.78, "#2e6270"], [1, "#3d7a80"]]);
  s.add(`<g clip-path="${winClip}">`);
  s.add(`<rect x="170" y="50" width="350" height="500" fill="${sky}"/>`);
  // misty moon glow behind clouds
  s.add(s.halo(430, 150, 110, "#bfe6ee", 0.4, 0.35));
  s.add(`<circle cx="430" cy="146" r="30" fill="#e8f6f4" opacity="0.75"/>`);
  s.add(cloud(392, 190, 150, "#3b6a7a", 0.7), cloud(270, 150, 120, "#2f5a6e", 0.55), cloud(462, 250, 100, "#4a7d88", 0.5));
  // distant rooftops and lit windows
  s.add(`<path d="M160 470 L214 442 L258 466 L300 430 L346 458 L402 428 L448 462 L500 438 L540 468 L540 560 L160 560 Z" fill="#152c40"/>`);
  s.add(`<path d="M300 430 L322 400 L344 430 Z M402 428 L421 402 L440 428 Z" fill="#1c3a50"/>`);
  for (const [wx, wy] of [[228, 486], [246, 498], [322, 486], [342, 500], [376, 482], [418, 494], [464, 488], [484, 502], [394, 506]] as const) {
    s.add(`<rect x="${wx}" y="${wy}" width="9" height="12" rx="1.5" fill="#ffcf7b" opacity="0.85"/>`);
  }
  s.add(s.halo(332, 492, 46, "#ffcf7b", 0.3, 0.4));
  // raindrops on glass: streaks, small beads, two sliding drops
  s.add(rainLines(1571, 34, 180, 62, 520, 520, "#bfe8f2", 30, 0.5));
  s.add(rainLines(1572, 22, 180, 62, 520, 520, "#e8fbff", 16, 0.42));
  for (const [dx, dy, dr] of [[214, 148, 3], [252, 236, 2.4], [306, 118, 2.6], [360, 196, 3], [474, 132, 2.6], [482, 320, 3.2], [242, 366, 2.8], [420, 396, 2.4], [274, 428, 2.6], [468, 452, 2.2]] as const) {
    s.add(`<circle cx="${dx}" cy="${dy}" r="${dr}" fill="#d8f4fa" opacity="0.55"/><circle cx="${dx - dr * 0.3}" cy="${dy - dr * 0.3}" r="${dr * 0.35}" fill="#fff" opacity="0.8"/>`);
  }
  s.add(
    `<path d="M238 186 C232 222 244 252 238 292 C234 310 246 322 252 310 C258 294 250 262 252 232 C254 208 246 190 238 186 Z" fill="#cdeef6" opacity="0.45"/>`,
    `<path d="M236 182 C230 216 240 246 236 284" fill="none" stroke="#e8fbff" stroke-width="2.2" opacity="0.65" stroke-linecap="round"/>`,
    `<ellipse cx="239" cy="304" rx="8" ry="10" fill="#d8f4fa" opacity="0.6"/>`,
    `<path d="M452 232 C446 264 456 288 450 318 C448 332 458 340 463 330 C468 316 460 292 462 268 C463 250 458 238 452 232 Z" fill="#cdeef6" opacity="0.4"/>`,
    `<ellipse cx="454" cy="324" rx="7" ry="9" fill="#d8f4fa" opacity="0.55"/>`,
    // condensation patch at lower corner
    `<path d="M180 440 C240 420 310 470 380 450 C430 436 480 460 514 446 L514 540 L180 540 Z" fill="#bfe0e8" opacity="0.16"/>`,
  );
  s.add(`</g>`);
  // window frame
  s.add(
    `<path d="M178 540 L178 225 A168 168 0 0 1 514 225 L514 540" fill="none" stroke="#7a4e36" stroke-width="18"/>`,
    `<path d="M178 540 L178 225 A168 168 0 0 1 514 225 L514 540" fill="none" stroke="#b07a50" stroke-width="5" opacity="0.7"/>`,
    `<path d="M346 58 L346 540 M178 318 L514 318" fill="none" stroke="#7a4e36" stroke-width="12"/>`,
    `<path d="M346 62 L346 536 M182 318 L510 318" fill="none" stroke="#c08a5a" stroke-width="3" opacity="0.55"/>`,
    `<ellipse cx="346" cy="318" rx="9" ry="9" fill="#8a5a3e"/>`,
    // glass sheen
    `<path d="M214 218 A134 134 0 0 1 284 114" fill="none" stroke="#ffffff" stroke-width="5" opacity="0.22" stroke-linecap="round"/>`,
    `<path d="M210 268 L300 176" stroke="#ffffff" stroke-width="4" opacity="0.12" stroke-linecap="round"/>`,
  );

  // Curtain rod and curtains
  s.add(
    `<rect x="-10" y="22" width="620" height="13" rx="6" fill="#8a5a3e"/><rect x="-10" y="24" width="620" height="4" fill="#c08a5a" opacity="0.7"/>`,
    `<circle cx="18" cy="28" r="14" fill="#c98a4a"/><circle cx="582" cy="28" r="14" fill="#c98a4a"/>`,
  );
  const curL = s.linAt([[0, "#8a3e4e"], [0.5, "#c9646a"], [1, "#e8907e"]], 0, 20, 180, 460);
  const curR = s.linAt([[0, "#e8907e"], [0.5, "#c9646a"], [1, "#7c3648"]], 470, 20, 600, 420);
  s.add(
    `<path d="M-8 28 L152 28 C140 120 104 190 96 286 C90 344 104 392 92 440 C60 456 20 452 -8 438 Z" fill="${curL}"/>`,
    `<path d="M20 28 C26 130 10 250 24 430 M64 28 C72 140 48 280 60 436 M108 28 C116 130 84 240 86 392" fill="none" stroke="#6e2c3e" stroke-width="6" opacity="0.35" stroke-linecap="round"/>`,
    `<path d="M-8 420 C24 436 62 440 96 428 L92 452 C60 464 20 462 -8 450 Z" fill="#ffd166" opacity="0.75"/>`,
    `<path d="M606 28 L494 28 C504 100 528 160 534 236 C540 296 526 356 540 406 C556 418 582 420 606 408 Z" fill="${curR}"/>`,
    `<path d="M578 28 C572 120 590 240 578 394 M540 28 C534 120 556 230 548 386" fill="none" stroke="#6e2c3e" stroke-width="6" opacity="0.32" stroke-linecap="round"/>`,
    `<path d="M606 392 C584 406 558 408 538 398 L540 416 C560 428 584 426 606 418 Z" fill="#ffd166" opacity="0.75"/>`,
  );
  // curtain tie-backs
  s.add(`<path d="M6 300 C34 310 74 310 102 296" fill="none" stroke="#ffd166" stroke-width="9" stroke-linecap="round"/><path d="M596 288 C572 298 548 298 530 286" fill="none" stroke="#ffd166" stroke-width="9" stroke-linecap="round"/>`);

  // Sill
  s.add(
    `<rect x="128" y="540" width="434" height="24" rx="6" fill="${s.lin([[0, "#b07a50"], [1, "#7a4e36"]])}"/>`,
    `<rect x="128" y="540" width="434" height="7" rx="3.5" fill="#d8a06c" opacity="0.75"/>`,
    `<rect x="146" y="564" width="400" height="14" rx="4" fill="#5e3a28"/>`,
    `<rect x="158" y="578" width="34" height="26" rx="5" fill="#5e3a28"/><rect x="500" y="578" width="34" height="26" rx="5" fill="#5e3a28"/>`,
  );

  // Side table + lamp on left
  s.add(s.halo(92, 388, 235, "#ffb765", 0.58, 0.4));
  s.add(
    `<rect x="18" y="512" width="128" height="18" rx="6" fill="${s.linAt([[0, "#a86a44"], [1, "#6e412c"]], 18, 512, 146, 530)}"/>`,
    `<rect x="34" y="530" width="14" height="164" rx="5" fill="#5a3424"/><rect x="118" y="530" width="14" height="164" rx="5" fill="#5a3424"/>`,
    `<circle cx="92" cy="492" r="26" fill="#8a5a3a"/><ellipse cx="92" cy="478" rx="18" ry="7" fill="#c98a4a"/>`,
    `<path d="M86 478 L86 424 L98 424 L98 478 Z" fill="${s.linAt([[0, "#ffd98a"], [1, "#b87a3a"]], 86, 424, 98, 478)}"/>`,
    `<circle cx="92" cy="420" r="10" fill="#c98a4a"/>`,
    `<path d="M36 414 L148 414 L128 326 L56 326 Z" fill="${s.lin([[0, "#ffe6a8"], [0.55, "#f6b25c"], [1, "#d8823c"]])}"/>`,
    `<path d="M56 326 L40 414 M76 326 L66 414 M98 326 L96 414 M120 326 L126 414" stroke="#b86a2e" stroke-width="3.5" opacity="0.45"/>`,
    `<path d="M56 326 L128 326" stroke="#fff0c4" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    `<ellipse cx="92" cy="414" rx="56" ry="9" fill="#b86a2e" opacity="0.55"/>`,
    `<ellipse cx="88" cy="396" rx="26" ry="12" fill="#fff3c4" opacity="0.5"/>`,
    `<rect x="26" y="500" width="46" height="11" rx="3" fill="#2f7d7a"/><rect x="30" y="492" width="42" height="9" rx="3" fill="#f28482"/>`,
  );
  // warm bulb glow
  s.add(s.halo(92, 398, 88, "#ffe6a8", 0.65, 0.35));

  // Floor, rug, cushion
  s.add(`<rect x="0" y="700" width="600" height="100" fill="${s.lin([[0, "#4a2c2a"], [1, "#2a1a20"]])}"/>`);
  s.add(`<path d="M0 704 L600 704 M0 742 L600 742 M0 778 L600 778" stroke="#2a161c" stroke-width="3" opacity="0.55"/>`);
  s.add(`<ellipse cx="318" cy="748" rx="250" ry="44" fill="${s.radAt([[0, "#3f8a8a"], [0.75, "#2f6a70"], [1, "#234c56"]], 318, 742, 250)}"/>`);
  s.add(`<ellipse cx="318" cy="748" rx="212" ry="32" fill="none" stroke="#ffd166" stroke-width="4" opacity="0.5" stroke-dasharray="10 12"/>`);
  s.add(`<ellipse cx="318" cy="752" rx="240" ry="38" fill="none" stroke="#7ac8c0" stroke-width="3" opacity="0.45"/>`);
  // cushion
  const cush = s.linAt([[0, "#ffb09a"], [0.5, "#e8806e"], [1, "#b8535a"]], 130, 620, 490, 760);
  s.add(
    `<ellipse cx="306" cy="746" rx="196" ry="22" fill="#140c14" opacity="0.4"/>`,
    `<path d="M122 690 C120 652 176 630 306 630 C436 630 492 652 490 690 C488 732 432 752 306 752 C180 752 124 732 122 690 Z" fill="${cush}"/>`,
    `<path d="M138 686 C150 664 200 646 306 646 C412 646 462 664 474 686" fill="none" stroke="#ffd1b8" stroke-width="5" opacity="0.5" stroke-linecap="round"/>`,
    `<path d="M140 706 C188 738 424 738 472 706" fill="none" stroke="#8a3a48" stroke-width="5" opacity="0.45" stroke-linecap="round" stroke-dasharray="2 12"/>`,
    `<circle cx="128" cy="688" r="12" fill="#ffd166"/><circle cx="484" cy="688" r="12" fill="#ffd166"/>`,
    `<circle cx="128" cy="688" r="5" fill="#d99a2a"/><circle cx="484" cy="688" r="5" fill="#d99a2a"/>`,
  );
  // cat
  s.add(curledCat(300, 648, 1.06, "#fff1dc", "#e0a45a", "#fffaf0", "#f0a04a", 1));
  // soft lamp light over the cat
  s.add(s.halo(260, 600, 250, "#ffc06a", 0.2, 0.5));

  // Teacup on sill with steam
  s.add(teacup(452, 534, 0.95, "#fff6e6", "#2f8a8a", "#c97a3a", "#2f8a8a", false));
  s.add(wisp(448, 486, 96, 16, "#fff6e6", 7, 0.55), wisp(462, 478, 70, 11, "#ffe6c0", 5, 0.42), wisp(438, 470, 44, 9, "#fff6e6", 4, 0.35));
  // little biscuit on a napkin
  s.add(`<path d="M386 538 L424 532 L430 542 L392 548 Z" fill="#fff6e6" opacity="0.85"/>`, `<ellipse cx="408" cy="536" rx="12" ry="6" fill="#e0a45a" transform="rotate(-8 408 536)"/><circle cx="404" cy="534" r="1.8" fill="#7a4a2a"/><circle cx="412" cy="537" r="1.6" fill="#7a4a2a"/>`);

  // Foreground: slippers, draped knit throw, droplets/sparkles
  s.add(
    `<g transform="translate(62 762)"><ellipse cx="0" cy="0" rx="36" ry="15" fill="#2f7d7a"/><path d="M-34 -2 C-30 -20 -6 -22 6 -12 C18 -22 38 -18 36 0 C20 10 -18 10 -34 -2 Z" fill="#7ac8c0"/><path d="M-20 -8 C-8 -18 6 -16 14 -8" fill="none" stroke="#fff6e6" stroke-width="5" stroke-linecap="round" opacity="0.8"/><ellipse cx="2" cy="-2" rx="24" ry="8" fill="#a8ded8" opacity="0.5"/></g>`,
    `<g transform="translate(132 778) scale(0.86)"><ellipse cx="0" cy="0" rx="36" ry="15" fill="#2f7d7a"/><path d="M-34 -2 C-30 -20 -6 -22 6 -12 C18 -22 38 -18 36 0 C20 10 -18 10 -34 -2 Z" fill="#7ac8c0"/><path d="M-20 -8 C-8 -18 6 -16 14 -8" fill="none" stroke="#fff6e6" stroke-width="5" stroke-linecap="round" opacity="0.8"/></g>`,
  );
  // knitted throw corner bottom right
  s.add(
    `<path d="M492 800 C490 754 512 722 548 704 C568 720 582 750 600 760 L600 800 Z" fill="${s.linAt([[0, "#ffcf8a"], [1, "#c97a3a"]], 490, 700, 600, 800)}"/>`,
    `<path d="M502 792 C506 758 524 734 548 718 M522 796 C528 764 544 742 564 726 M548 798 C552 772 566 754 584 742" fill="none" stroke="#a85a2a" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M492 796 L600 796" stroke="#ffe6b0" stroke-width="5" stroke-dasharray="3 8" stroke-linecap="round" opacity="0.8"/>`,
  );
  // floating dust in lamplight & sparkles
  s.add(dust(1573, 22, [60, 300], [250, 560], 60, ["#ffe6a8", "#fff3cf"], { rMax: 2.2, sparkle: 0.12, oMin: 0.2, oMax: 0.6 }));
  s.add(sparkle(120, 172, 7, "#ffe9a8", 0.8), sparkle(566, 130, 6, "#fff3cf", 0.75), sparkle(486, 588, 6, "#ffe6b0", 0.8));
  s.vignette(0.42, "#120a18");
}

/* ================================================================== */
/* 158 — Sunday Pancakes                                               */
/* ================================================================== */

export function card158(s: Scene): void {
  // Sunny kitchen wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#ffe7b8"], [0.4, "#ffd69a"], [1, "#f0a86a"]])}"/>`);
  // soft wallpaper checks / tiles hint
  for (let i = 0; i < 7; i++) {
    s.add(`<rect x="${24 + i * 88}" y="0" width="44" height="520" fill="#fff3d0" opacity="0.16"/>`);
  }
  // window top-left
  s.add(s.halo(128, 160, 210, "#fff6c8", 0.75, 0.4));
  const winG = s.lin([[0, "#8fd4ee"], [0.55, "#c8eef6"], [1, "#fff2c0"]]);
  s.add(
    `<rect x="28" y="46" width="204" height="236" rx="10" fill="#fff6e6"/>`,
    `<rect x="42" y="60" width="176" height="208" rx="4" fill="${winG}"/>`,
    `<circle cx="86" cy="118" r="30" fill="#fff3b0" opacity="0.85"/>`,
    cloud(152, 148, 110, "#ffffff", 0.85),
    cloud(92, 206, 90, "#ffffff", 0.7),
    `<path d="M42 238 C84 212 120 228 156 214 C182 204 202 214 218 208 L218 268 L42 268 Z" fill="#9fd08a" opacity="0.8"/>`,
    `<path d="M130 60 L130 268 M42 160 L218 160" stroke="#fff6e6" stroke-width="9"/>`,
    `<rect x="22" y="48" width="216" height="232" rx="10" fill="none" stroke="#c98a4a" stroke-width="10"/>`,
    `<rect x="22" y="48" width="216" height="232" rx="10" fill="none" stroke="#fff0c4" stroke-width="3" opacity="0.6"/>`,
    // gingham curtains
    `<path d="M14 40 L56 40 C62 88 50 134 44 176 C38 204 16 212 8 190 Z" fill="#ef8a7a"/>`,
    `<path d="M26 40 C30 90 22 140 18 184 M40 40 C44 90 34 140 32 190" stroke="#fff3dc" stroke-width="5" opacity="0.6" fill="none"/>`,
    `<path d="M246 40 L206 40 C200 88 210 132 216 172 C222 200 240 206 250 184 Z" fill="#ef8a7a"/>`,
    `<path d="M232 40 C228 90 236 140 240 182 M218 40 C214 90 224 140 226 188" stroke="#fff3dc" stroke-width="5" opacity="0.6" fill="none"/>`,
    `<rect x="0" y="28" width="264" height="11" rx="5.5" fill="#c98a4a"/>`,
  );
  // window sill with potted plant
  s.add(
    `<rect x="16" y="282" width="232" height="16" rx="6" fill="#b8783e"/><rect x="16" y="282" width="232" height="5" rx="2.5" fill="#e8b06a"/>`,
    `<g transform="translate(196 276)"><path d="M-16 -30 L16 -30 L11 0 L-11 0 Z" fill="#d87a4a"/><path d="M-14 -26 L14 -26" stroke="#ffb88a" stroke-width="4"/></g>`,
    frond(196, 250, 34, -120, "#4f9a5a", "#7cc47a", 3), frond(196, 250, 38, -70, "#3f8a52", "#7cc47a", 3), frond(196, 250, 30, -30, "#5aaa62", "#8fd48a", 3),
    leaf(196, 250, 26, -160, "#4f9a5a", "#8fd48a"), leaf(196, 250, 26, -15, "#3f8a52", "#8fd48a"),
  );
  // right wall shelf with jars & plates
  s.add(
    `<rect x="356" y="236" width="230" height="16" rx="5" fill="#b8783e"/><rect x="356" y="236" width="230" height="5" rx="2.5" fill="#e8b06a"/>`,
    // plates
    `<ellipse cx="404" cy="226" rx="34" ry="9" fill="#fff6e6" stroke="#7ac8c0" stroke-width="3"/><ellipse cx="404" cy="218" rx="30" ry="8" fill="#fff6e6" stroke="#7ac8c0" stroke-width="3"/><ellipse cx="404" cy="211" rx="26" ry="7" fill="#fff6e6" stroke="#7ac8c0" stroke-width="3"/>`,
    // honey jars
    `<g transform="translate(466 236)"><rect x="-17" y="-46" width="34" height="46" rx="8" fill="#ffcf5a" opacity="0.9"/><rect x="-17" y="-46" width="34" height="46" rx="8" fill="none" stroke="#d99a2a" stroke-width="2.5"/><rect x="-19" y="-56" width="38" height="12" rx="4" fill="#ef8a7a"/><path d="M-10 -38 L-10 -8" stroke="#fff6c8" stroke-width="5" stroke-linecap="round" opacity="0.6"/><rect x="-11" y="-28" width="22" height="14" rx="3" fill="#fff6e6" opacity="0.85"/></g>`,
    `<g transform="translate(512 236)"><rect x="-15" y="-38" width="30" height="38" rx="7" fill="#f08a6a" opacity="0.9"/><rect x="-15" y="-38" width="30" height="38" rx="7" fill="none" stroke="#c9624a" stroke-width="2.5"/><rect x="-17" y="-48" width="34" height="12" rx="4" fill="#7ac8c0"/><path d="M-8 -30 L-8 -8" stroke="#ffd6c0" stroke-width="4.5" stroke-linecap="round" opacity="0.6"/></g>`,
    `<g transform="translate(552 236)"><rect x="-13" y="-50" width="26" height="50" rx="6" fill="#a8ded8" opacity="0.85"/><rect x="-13" y="-50" width="26" height="50" rx="6" fill="none" stroke="#5aa8a8" stroke-width="2.5"/><rect x="-15" y="-60" width="30" height="12" rx="4" fill="#ffd166"/><path d="M-7 -40 L-7 -8" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6"/></g>`,
  );
  // sun shafts
  s.add(lightShaft(s, [[50, 70], [300, 520], [120, 540]], "#fff3b8", 0.34, 10));
  s.add(lightShaft(s, [[170, 70], [420, 520], [270, 540]], "#fff3c8", 0.24, 12));

  // kitchen counter behind
  s.add(`<rect x="0" y="526" width="600" height="20" fill="#d89a5a" opacity="0.5"/>`);

  // BEAR in apron behind table
  const bx = 214, by = 664;
  const fur = "#b87a48", furD = "#8a5630", furL = "#d89a62", muzzle = "#f0d2a0";
  const bear =
    `<g transform="translate(${bx} ${by})">` +
    // body
    `<path d="M-96 10 C-108 -84 -80 -178 0 -184 C80 -178 108 -84 96 10 Z" fill="${s.linAt([[0, furL], [0.55, fur], [1, furD]], bx - 90, by - 180, bx + 90, by)}"/>` +
    `<ellipse cx="0" cy="-78" rx="62" ry="76" fill="#f0d2a0" opacity="0.35"/>` +
    // apron straps + bib
    `<path d="M-44 -150 L-52 -66 M42 -152 L52 -66" stroke="#3f9a9a" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M-58 -86 C-30 -102 30 -102 58 -86 L66 18 L-66 18 Z" fill="${s.lin([[0, "#68c4bc"], [1, "#2f8a8a"]])}"/>` +
    `<path d="M-56 -80 C-28 -92 28 -92 56 -80" fill="none" stroke="#fff6e6" stroke-width="4" opacity="0.65"/>` +
    `<path d="M-42 -56 L42 -56 L48 4 L-48 4 Z" fill="none" stroke="#237070" stroke-width="3" stroke-dasharray="7 6" opacity="0.7"/>` +
    heart(0, -34, 17, "#ffd166") + heart(0, -34, 8, "#fff3c8", 'opacity="0.6"') +
    // arms
    `<path d="M-92 -132 C-140 -116 -154 -72 -132 -40" fill="none" stroke="${fur}" stroke-width="38" stroke-linecap="round"/>` +
    `<path d="M-126 -44 C-138 -60 -120 -82 -104 -78 C-88 -72 -86 -50 -102 -40 Z" fill="${furL}"/>` +
    // left arm holding spatula
    `<path d="M-114 -66 L-92 -150" stroke="#8a5630" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M-100 -148 L-84 -142 L-72 -186 L-90 -194 Z" fill="#c98a4a"/>` +
    `<path d="M-96 -152 L-80 -146 L-74 -170 L-90 -178 Z" fill="${s.linAt([[0, "#ffe6a8"], [1, "#c98a4a"]], -96, -152, -75, -180)}"/>` +
    `<path d="M-84 -170 L-80 -158 M-90 -176 L-86 -164" stroke="#8a5630" stroke-width="2.5" opacity="0.55"/>` +
    // right arm resting near honey
    `<path d="M92 -130 C132 -112 142 -76 126 -48" fill="none" stroke="${fur}" stroke-width="38" stroke-linecap="round"/>` +
    `<ellipse cx="124" cy="-42" rx="22" ry="17" fill="${furL}"/>` +
    `<circle cx="112" cy="-50" r="7" fill="${fur}" opacity="0.6"/><circle cx="126" cy="-55" r="7" fill="${fur}" opacity="0.6"/><circle cx="138" cy="-48" r="7" fill="${fur}" opacity="0.6"/>` +
    // ears
    `<circle cx="-58" cy="-262" r="28" fill="${fur}"/><circle cx="58" cy="-262" r="28" fill="${fur}"/>` +
    `<circle cx="-58" cy="-262" r="15" fill="#ffb6a0"/><circle cx="58" cy="-262" r="15" fill="#ffb6a0"/>` +
    // head
    `<circle cx="0" cy="-214" r="76" fill="${s.linAt([[0, furL], [0.6, fur], [1, furD]], bx - 50, by - 286, bx + 50, by - 150)}"/>` +
    `<ellipse cx="0" cy="-194" rx="44" ry="34" fill="${muzzle}"/>` +
    `<ellipse cx="0" cy="-204" rx="14" ry="10.5" fill="#3a2430"/>` +
    `<path d="M0 -194 L0 -182 M0 -182 Q-10 -172 -20 -178 M0 -182 Q10 -172 20 -178" fill="none" stroke="#5a3a2a" stroke-width="3.4" stroke-linecap="round"/>` +
    // happy closed eyes
    `<path d="M-40 -222 Q-30 -234 -20 -222 M20 -222 Q30 -234 40 -222" fill="none" stroke="#3a2430" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="-48" cy="-198" r="10" fill="#ff9a8a" opacity="0.5"/><circle cx="48" cy="-198" r="10" fill="#ff9a8a" opacity="0.5"/>` +
    // little chef kerchief on head? small white hat
    `<path d="M-44 -278 C-50 -312 -14 -320 0 -306 C14 -320 50 -312 44 -278 Z" fill="#fff6e6"/>` +
    `<path d="M-42 -280 C-18 -288 18 -288 42 -280 L42 -270 C18 -278 -18 -278 -42 -270 Z" fill="#f0d2a0"/>` +
    `<path d="M-22 -302 C-10 -310 10 -310 22 -302" fill="none" stroke="#e8c088" stroke-width="3.5" stroke-linecap="round"/>` +
    `</g>`;
  s.add(bear);

  // Flipped pancake in the air + motion arcs
  s.add(
    `<path d="M88 374 C76 350 90 326 112 322 M100 388 C82 366 92 340 106 332" fill="none" stroke="#fff3c8" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
    `<g transform="translate(146 320) rotate(-14)"><ellipse cx="0" cy="0" rx="42" ry="14" fill="#d89a4a"/><ellipse cx="0" cy="-5" rx="42" ry="14" fill="#f6c470"/><ellipse cx="-8" cy="-8" rx="18" ry="5" fill="#ffe0a0" opacity="0.7"/><path d="M-24 2 C-8 9 16 8 28 0" fill="none" stroke="#c9843a" stroke-width="3" opacity="0.5" stroke-linecap="round"/></g>`,
    `<circle cx="162" cy="290" r="4" fill="#ffe0a0" opacity="0.9"/><circle cx="118" cy="356" r="3.4" fill="#ffe0a0" opacity="0.85"/><circle cx="176" cy="348" r="3" fill="#fff3c8" opacity="0.9"/>`,
  );

  // TABLE foreground
  const tableTop = s.linAt([[0, "#d89a5a"], [0.4, "#b8783e"], [1, "#8a5630"]], 0, 604, 600, 800);
  s.add(
    `<path d="M-10 618 C120 598 480 598 610 618 L610 800 L-10 800 Z" fill="${tableTop}"/>`,
    `<path d="M-10 618 C120 598 480 598 610 618" fill="none" stroke="#f0c07a" stroke-width="7" opacity="0.65"/>`,
    `<path d="M40 664 C180 648 420 648 560 664 M80 736 C210 722 390 722 520 736" fill="none" stroke="#8a5630" stroke-width="3" opacity="0.35"/>`,
  );
  // gingham placemat under plate
  const matClip = s.clipRaw(`<path d="M312 626 L566 610 L592 716 L330 742 Z"/>`);
  s.add(`<g clip-path="${matClip}">`);
  s.add(`<rect x="300" y="600" width="310" height="150" fill="#fff6e6"/>`);
  for (let i = 0; i < 12; i++) {
    s.add(`<rect x="${300 + i * 26}" y="600" width="13" height="150" fill="#ef8a7a" opacity="0.55"/>`);
    s.add(`<rect x="300" y="${600 + i * 13}" width="310" height="6.5" fill="#ef8a7a" opacity="0.55"/>`);
  }
  s.add(`</g>`);
  s.add(`<path d="M312 626 L566 610 L592 716 L330 742 Z" fill="none" stroke="#ef8a7a" stroke-width="3" opacity="0.6"/>`);

  // PANCAKE STACK (hero, right-center)
  const px = 452, py = 660;
  s.add(s.halo(px, py - 60, 150, "#ffd98a", 0.4, 0.45));
  s.add(`<ellipse cx="${px + 4}" cy="${py + 42}" rx="128" ry="26" fill="#5a3420" opacity="0.35"/>`);
  // plate
  s.add(
    `<ellipse cx="${px}" cy="${py + 26}" rx="126" ry="32" fill="#e8e0d0"/>`,
    `<ellipse cx="${px}" cy="${py + 18}" rx="126" ry="32" fill="#fff6e6"/>`,
    `<ellipse cx="${px}" cy="${py + 18}" rx="96" ry="24" fill="none" stroke="#f0b878" stroke-width="4" opacity="0.7"/>`,
  );
  // syrup pool on plate
  s.add(`<path d="M352 ${py + 20} C356 ${py + 34} 392 ${py + 42} 438 ${py + 42} C486 ${py + 44} 540 ${py + 34} 552 ${py + 18} C520 ${py + 4} 392 ${py + 2} 352 ${py + 20} Z" fill="#d9842a"/>`);
  s.add(`<path d="M372 ${py + 20} C400 ${py + 10} 480 ${py + 10} 528 ${py + 22}" fill="none" stroke="#ffcf6a" stroke-width="5" opacity="0.6" stroke-linecap="round"/>`);
  // pancakes
  for (let i = 0; i < 6; i++) {
    const yy = py - i * 24;
    const wob = i % 2 ? 4 : -3;
    s.add(
      `<ellipse cx="${px + wob}" cy="${yy + 8}" rx="${102 - i * 2}" ry="24" fill="#b86e2a"/>`,
      `<ellipse cx="${px + wob}" cy="${yy}" rx="${104 - i * 2}" ry="25" fill="${i === 5 ? "#ffd68a" : "#f4b860"}"/>`,
      `<ellipse cx="${px + wob - 8}" cy="${yy - 4}" rx="${70 - i * 2}" ry="15" fill="#ffd68a" opacity="0.6"/>`,
      `<path d="M${px - 80} ${yy + 4} C${px - 40} ${yy + 16} ${px + 40} ${yy + 16} ${px + 82} ${yy + 2}" fill="none" stroke="#c9843a" stroke-width="3.4" opacity="0.55" stroke-linecap="round"/>`,
    );
  }
  const topY = py - 5 * 24 - 12;
  // syrup dripping over stack
  s.add(
    `<path d="M${px - 88} ${topY + 12} C${px - 100} ${topY + 46} ${px - 96} ${topY + 76} ${px - 86} ${topY + 76} C${px - 74} ${topY + 74} ${px - 76} ${topY + 40} ${px - 64} ${topY + 28} Z" fill="#e08a28"/>`,
    `<path d="M${px + 58} ${topY + 22} C${px + 68} ${topY + 54} ${px + 62} ${topY + 90} ${px + 72} ${topY + 90} C${px + 84} ${topY + 88} ${px + 80} ${topY + 50} ${px + 88} ${topY + 30} Z" fill="#e08a28"/>`,
    `<path d="M${px - 40} ${topY + 26} C${px - 44} ${topY + 46} ${px - 40} ${topY + 58} ${px - 32} ${topY + 58} C${px - 24} ${topY + 56} ${px - 24} ${topY + 38} ${px - 14} ${topY + 30} Z" fill="#e08a28"/>`,
    // syrup puddle on top
    `<path d="M${px - 76} ${topY + 8} C${px - 76} ${topY - 14} ${px - 30} ${topY - 22} ${px + 4} ${topY - 18} C${px + 46} ${topY - 22} ${px + 86} ${topY - 8} ${px + 82} ${topY + 12} C${px + 78} ${topY + 30} ${px + 30} ${topY + 34} ${px - 6} ${topY + 32} C${px - 46} ${topY + 34} ${px - 78} ${topY + 26} ${px - 76} ${topY + 8} Z" fill="${s.linAt([[0, "#ffcf5a"], [0.6, "#e8962e"], [1, "#c9741e"]], px - 70, topY - 20, px + 70, topY + 30)}"/>`,
    `<path d="M${px - 54} ${topY - 2} C${px - 30} ${topY - 12} ${px + 20} ${topY - 12} ${px + 48} ${topY - 2}" fill="none" stroke="#fff0b8" stroke-width="6" stroke-linecap="round" opacity="0.65"/>`,
  );
  // butter pat
  s.add(
    `<g transform="translate(${px + 10} ${topY - 22}) rotate(-8)"><rect x="-26" y="-16" width="52" height="30" rx="6" fill="#ffe37a"/><rect x="-26" y="-16" width="52" height="10" rx="5" fill="#fff2a8"/><path d="M-16 6 C-6 12 12 12 22 6" stroke="#e8b83a" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.7"/></g>`,
  );
  // blueberries on stack
  for (const [bx2, by2] of [[px - 46, topY - 12], [px + 44, topY + 6], [px - 18, topY + 14], [px + 26, topY - 10]] as const) {
    s.add(`<circle cx="${bx2}" cy="${by2}" r="11" fill="#4a4a9a"/><circle cx="${bx2 - 3}" cy="${by2 - 4}" r="3.4" fill="#a8b0f0" opacity="0.8"/><circle cx="${bx2 + 3}" cy="${by2 + 2}" r="1.6" fill="#2a2a6a"/>`);
  }
  // steam from pancakes
  s.add(wisp(px - 32, topY - 44, 92, 16, "#fffaf0", 7, 0.55), wisp(px + 28, topY - 40, 108, 18, "#fff6e6", 8, 0.5), wisp(px + 4, topY - 56, 64, 12, "#fffaf0", 5, 0.4));

  // Honey jar (right)
  s.add(
    `<g transform="translate(548 700)">` +
    `<ellipse cx="0" cy="6" rx="40" ry="10" fill="#5a3420" opacity="0.3"/>` +
    `<path d="M-28 -64 L28 -64 C36 -40 36 -12 26 0 L-26 0 C-36 -12 -36 -40 -28 -64 Z" fill="${s.linAt([[0, "#ffe08a"], [0.5, "#f6b840"], [1, "#d88a24"]], -28, -60, 28, 0)}"/>` +
    `<path d="M-22 -56 C-28 -34 -26 -14 -18 -4" fill="none" stroke="#fff3c0" stroke-width="5" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M-28 -64 C-18 -70 18 -70 28 -64 L28 -52 C18 -46 -18 -46 -28 -52 Z" fill="#ef8a7a"/>` +
    `<path d="M-28 -54 C-18 -48 18 -48 28 -54" fill="none" stroke="#fff6e6" stroke-width="3" opacity="0.6"/>` +
    `<rect x="-16" y="-40" width="32" height="24" rx="4" fill="#fff6e6" opacity="0.9"/>` +
    heart(0, -28, 7, "#ef8a7a") +
    // dipper sticking out
    `<path d="M8 -64 L22 -108" stroke="#c98a4a" stroke-width="8" stroke-linecap="round"/>` +
    `<ellipse cx="12" cy="-72" rx="9" ry="14" fill="#d89a4a" transform="rotate(-14 12 -72)"/><ellipse cx="21" cy="-104" rx="14" ry="10" fill="#d89a4a"/><path d="M14 -104 L28 -104 M15 -100 L27 -100" stroke="#a86a2a" stroke-width="2.4"/>` +
    `</g>`,
  );
  // honey drip from dipper
  s.add(`<path d="M558 622 C556 634 562 640 568 636 C572 632 568 624 566 618 Z" fill="#f6b840"/><ellipse cx="564" cy="640" rx="6" ry="8" fill="#f6b840"/>`);

  // Coffee/tea cup left foreground
  s.add(mug(86, 734, 1.0, "#fff6e6", "#7ac8c0", "#8a4a2a", false, true));
  s.add(`<path d="M-24 -34 L24 -34" stroke="#7ac8c0" stroke-width="6" transform="translate(86 734) scale(1.0)"/>`);
  // butter dish + napkin left-center
  s.add(
    `<path d="M132 738 L236 724 L252 752 L146 772 Z" fill="#fff6e6" opacity="0.9"/>`,
    `<path d="M132 738 L236 724 L252 752 L146 772 Z" fill="none" stroke="#7ac8c0" stroke-width="3" opacity="0.7"/>`,
    `<ellipse cx="194" cy="744" rx="38" ry="12" fill="#e8e0d0"/><rect x="168" y="726" width="52" height="20" rx="5" fill="#ffe37a"/><rect x="168" y="726" width="52" height="7" rx="3.5" fill="#fff2a8"/>`,
  );
  // fallen blueberries & honey drizzle on table
  s.add(`<circle cx="330" cy="742" r="7" fill="#4a4a9a"/><circle cx="328" cy="740" r="2.4" fill="#a8b0f0"/><circle cx="352" cy="756" r="6" fill="#4a4a9a"/><circle cx="350" cy="754" r="2" fill="#a8b0f0"/>`);
  // sun sparkles
  s.add(sparkle(300, 96, 10, "#fff6c8", 0.9), sparkle(474, 122, 8, "#fff3b8", 0.85), sparkle(560, 420, 7, "#fff6d8", 0.75), sparkle(64, 440, 6, "#fffbe8", 0.8), sparkle(292, 450, 6, "#fffbe8", 0.7));
  s.add(dust(1581, 20, [40, 90], [260, 480], 70, ["#fff6c8", "#ffe6a0"], { rMax: 2.2, sparkle: 0.16, oMin: 0.25, oMax: 0.65 }));
  s.vignette(0.3, "#4a2410");
}

/* ================================================================== */
/* 159 — The Knitting Basket                                           */
/* ================================================================== */

/** Kitten head; origin at head center, unit scale ~ r34. */
function kittenHead(cx: number, cy: number, r: number, fur: string, furD: string, light: string, eyes: "open" | "closed" | "wide" = "open", stripes?: string, eyeC = "#3a2430"): string {
  const k = r / 34;
  const eyeEls =
    eyes === "closed"
      ? `<path d="M-22 -2 Q-14 6 -6 -2 M6 -2 Q14 6 22 -2" fill="none" stroke="${eyeC}" stroke-width="3.6" stroke-linecap="round"/>`
      : eyes === "wide"
        ? `<circle cx="-14" cy="-2" r="7.5" fill="${eyeC}"/><circle cx="14" cy="-2" r="7.5" fill="${eyeC}"/><circle cx="-16.4" cy="-4.6" r="2.6" fill="#fff"/><circle cx="11.6" cy="-4.6" r="2.6" fill="#fff"/><circle cx="-11.6" cy="1" r="1.4" fill="#fff" opacity="0.7"/><circle cx="16.4" cy="1" r="1.4" fill="#fff" opacity="0.7"/>`
        : `<circle cx="-14" cy="-2" r="5.8" fill="${eyeC}"/><circle cx="14" cy="-2" r="5.8" fill="${eyeC}"/><circle cx="-15.8" cy="-4" r="2" fill="#fff"/><circle cx="12.2" cy="-4" r="2" fill="#fff"/>`;
  return (
    `<g transform="translate(${f(cx)} ${f(cy)}) scale(${f(k)})">` +
    `<path d="M-31 -14 L-33 -50 L-8 -30 Z" fill="${fur}"/><path d="M8 -30 L33 -50 L31 -14 Z" fill="${fur}"/>` +
    `<path d="M-27 -20 L-28 -40 L-14 -29 Z" fill="#ffb3b8"/><path d="M14 -29 L28 -40 L27 -20 Z" fill="#ffb3b8"/>` +
    `<circle r="34" fill="${fur}"/>` +
    (stripes ? `<path d="M-8 -34 L-5 -22 M0 -36 L0 -22 M8 -34 L5 -22" stroke="${stripes}" stroke-width="4.5" stroke-linecap="round" opacity="0.6"/>` : "") +
    `<ellipse cx="0" cy="13" rx="19" ry="13" fill="${light}"/>` +
    eyeEls +
    `<path d="M-4 8 L4 8 L0 13 Z" fill="#e8848a"/>` +
    `<path d="M0 13 Q0 19 -6 17 M0 13 Q0 19 6 17" fill="none" stroke="#6a3a3a" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M-18 10 L-40 6 M-18 14 L-38 18 M18 10 L40 6 M18 14 L38 18" fill="none" stroke="#fff6e6" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>` +
    `<circle cx="-24" cy="10" r="6" fill="#ff9a8a" opacity="0.45"/><circle cx="24" cy="10" r="6" fill="#ff9a8a" opacity="0.45"/>` +
    `</g>`
  );
}

/** Ball of yarn with wrapped strands. */
function yarnBall(x: number, y: number, r: number, color: string, shade: string, light: string): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)})">` +
    `<circle r="${f(r)}" fill="${color}"/>` +
    `<path d="M${f(-r * 0.86)} ${f(-r * 0.2)} C${f(-r * 0.3)} ${f(-r * 0.72)} ${f(r * 0.5)} ${f(-r * 0.7)} ${f(r * 0.84)} ${f(-r * 0.12)}" fill="none" stroke="${shade}" stroke-width="${f(Math.max(2.4, r * 0.11))}" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M${f(-r * 0.74)} ${f(r * 0.42)} C${f(-r * 0.1)} ${f(r * 0.02)} ${f(r * 0.5)} ${f(r * 0.02)} ${f(r * 0.8)} ${f(r * 0.34)}" fill="none" stroke="${shade}" stroke-width="${f(Math.max(2.4, r * 0.1))}" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M${f(-r * 0.5)} ${f(-r * 0.5)} C${f(-r * 0.04)} ${f(-r * 0.08)} ${f(r * 0.18)} ${f(r * 0.34)} ${f(r * 0.2)} ${f(r * 0.82)}" fill="none" stroke="${shade}" stroke-width="${f(Math.max(2.2, r * 0.09))}" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M${f(r * 0.32)} ${f(-r * 0.62)} C${f(r * 0.44)} ${f(-r * 0.2)} ${f(r * 0.3)} ${f(r * 0.24)} ${f(r * 0.06)} ${f(r * 0.5)}" fill="none" stroke="${light}" stroke-width="${f(Math.max(2.4, r * 0.1))}" stroke-linecap="round" opacity="0.65"/>` +
    `<ellipse cx="${f(-r * 0.32)}" cy="${f(-r * 0.38)}" rx="${f(r * 0.28)}" ry="${f(r * 0.16)}" fill="${light}" opacity="0.45" transform="rotate(-28 ${f(-r * 0.32)} ${f(-r * 0.38)})"/>` +
    `</g>`
  );
}

export function card159(s: Scene): void {
  // Wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#f8ddb0"], [0.45, "#efc288"], [0.8, "#d99a6e"], [1, "#b87a5a"]])}"/>`);
  for (let i = 0; i < 10; i++) {
    s.add(`<rect x="${i * 64}" y="0" width="30" height="672" fill="#fff3d8" opacity="0.22"/>`);
  }
  for (let gy = 0; gy < 5; gy++) {
    for (let gx = 0; gx < 8; gx++) {
      s.add(`<circle cx="${40 + gx * 76 + (gy % 2 ? 38 : 0)}" cy="${54 + gy * 108}" r="4" fill="#e8b06a" opacity="0.4"/>`);
    }
  }
  // Wainscot strip
  s.add(`<rect x="0" y="560" width="600" height="14" fill="#c98a5a" opacity="0.5"/>`);

  // Embroidery hoop on wall
  s.add(
    `<path d="M168 78 L150 44 L186 44 Z" fill="#7ac8c0" opacity="0.8"/>`,
    `<circle cx="168" cy="128" r="54" fill="#c98a4a"/><circle cx="168" cy="128" r="45" fill="#fff3dc"/>`,
    `<circle cx="168" cy="128" r="51" fill="none" stroke="#f0c07a" stroke-width="3" opacity="0.7"/>`,
    `<path d="M168 86 L168 72" stroke="#8a5630" stroke-width="5" stroke-linecap="round"/><circle cx="168" cy="68" r="7" fill="#8a5630"/>`,
    `<path d="M150 146 C144 128 150 108 168 104 C186 108 192 128 186 146" fill="none" stroke="#3f8a6a" stroke-width="4" stroke-linecap="round"/>`,
    leaf(156, 140, 22, -150, "#4f9a5a", "#8fd48a"), leaf(180, 142, 22, -30, "#4f9a5a", "#8fd48a"),
    `<circle cx="168" cy="126" r="16" fill="#ef8a7a"/><circle cx="168" cy="126" r="10" fill="#ffb3a0"/><circle cx="168" cy="126" r="5" fill="#ffd166"/>`,
    `<path d="M132 130 L138 134 M206 126 L200 130 M144 162 L150 156 M192 162 L186 156" stroke="#fff6e6" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 3" opacity="0.85"/>`,
  );
  // Small shelf right with plants & yarn
  s.add(
    `<rect x="392" y="182" width="190" height="14" rx="5" fill="#a86a44"/><rect x="392" y="182" width="190" height="5" rx="2.5" fill="#e0a870"/>`,
    `<path d="M404 182 L414 206 L406 182 Z M570 182 L560 206 L568 182 Z" fill="#8a5630" opacity="0.7"/>`,
    // pot with trailing plant
    `<g transform="translate(432 182)"><path d="M-20 -34 L20 -34 L14 0 L-14 0 Z" fill="#e8846a"/><path d="M-17 -30 L17 -30" stroke="#ffb8a0" stroke-width="4"/></g>`,
    frond(432, 148, 34, -130, "#4f9a6a", "#8fd49a", 3), frond(432, 148, 38, -50, "#3f8a5a", "#8fd49a", 3), frond(432, 148, 26, -90, "#5aaa6a", "#8fd49a", 3),
    `<path d="M456 182 C466 206 458 228 452 244" fill="none" stroke="#4f9a6a" stroke-width="4" stroke-linecap="round"/>`,
    leaf(460, 198, 18, 40, "#5aaa6a", "#a8e6b0"), leaf(458, 214, 18, 150, "#3f8a5a", "#a8e6b0"), leaf(454, 230, 16, 50, "#5aaa6a", "#a8e6b0"),
    yarnBall(506, 162, 22, "#f6b860", "#d08a2a", "#ffe0a0"),
    yarnBall(546, 164, 19, "#7ac8c0", "#3f8a8a", "#c0f0e8"),
  );

  // Floor + braided rug
  s.add(`<rect x="0" y="664" width="600" height="136" fill="${s.lin([[0, "#8a5638"], [1, "#5a3424"]])}"/>`);
  s.add(`<path d="M0 700 L600 700 M0 742 L600 742 M0 782 L600 782" stroke="#4a2a1e" stroke-width="3" opacity="0.45"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="290" ry="60" fill="#204a52"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="266" ry="52" fill="#2f8a8a"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="232" ry="43" fill="#ffd9b0"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="200" ry="36" fill="#ef8a7a"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="164" ry="29" fill="#fff3dc"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="124" ry="21" fill="#f6c470"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="262" ry="50" fill="none" stroke="#1e3e48" stroke-width="3" stroke-dasharray="4 10" opacity="0.5"/>`);

  // Floor lamp (far left, behind chair)
  s.add(s.halo(72, 196, 205, "#ffb765", 0.62, 0.4));
  s.add(
    `<path d="M36 700 L36 300 C36 236 56 204 78 204" fill="none" stroke="#8a5a3e" stroke-width="9" stroke-linecap="round"/>`,
    `<ellipse cx="36" cy="704" rx="34" ry="10" fill="#6e412c"/>`,
    `<path d="M40 252 L116 252 L98 180 L58 180 Z" fill="${s.lin([[0, "#ffe6a8"], [0.55, "#f6b25c"], [1, "#d8823c"]])}"/>`,
    `<path d="M58 180 L44 252 M78 180 L78 252 M98 180 L110 252" stroke="#b86a2e" stroke-width="3" opacity="0.4"/>`,
    `<ellipse cx="78" cy="252" rx="40" ry="6" fill="#b86a2e" opacity="0.6"/>`,
    `<path d="M64 256 L92 256 L86 276 L70 276 Z" fill="#ffe6a8" opacity="0.7"/>`,
  );

  // ARMCHAIR (rose / berry)
  const chairG = s.linAt([[0, "#f09a94"], [0.4, "#d8707a"], [0.8, "#b8536a"], [1, "#8a3a56"]], 70, 300, 380, 700);
  s.add(s.halo(220, 520, 220, "#ffcf8a", 0.25, 0.5));
  s.add(
    `<ellipse cx="222" cy="716" rx="178" ry="22" fill="#2a161c" opacity="0.4"/>`,
    // back
    `<path d="M104 570 L104 392 C104 318 152 284 220 284 C288 284 336 318 336 392 L336 570 Z" fill="${chairG}"/>`,
    `<path d="M126 392 C126 332 164 306 220 306 C276 306 314 332 314 392" fill="none" stroke="#ffc0b0" stroke-width="6" opacity="0.45"/>`,
    // tufting buttons/dimples
    `<circle cx="176" cy="374" r="7" fill="#8a3a56" opacity="0.65"/><circle cx="262" cy="374" r="7" fill="#8a3a56" opacity="0.65"/>`,
    `<circle cx="220" cy="426" r="7" fill="#8a3a56" opacity="0.65"/>`,
    `<path d="M176 374 L152 352 M176 374 L198 404 M262 374 L286 352 M262 374 L242 404 M220 426 L196 454 M220 426 L246 454" stroke="#8a3a56" stroke-width="3" opacity="0.32" stroke-linecap="round"/>`,
    // seat cushion
    `<path d="M106 548 C104 606 122 640 220 640 C318 640 336 606 334 548 C288 566 152 566 106 548 Z" fill="${s.lin([[0, "#f6a8a0"], [0.6, "#dc7c84"], [1, "#b8546c"]])}"/>`,
    `<path d="M126 566 C172 584 272 584 316 566" fill="none" stroke="#ffd0c0" stroke-width="5" opacity="0.5" stroke-linecap="round"/>`,
    // base + legs
    `<rect x="90" y="630" width="262" height="58" rx="24" fill="#9a405a"/>`,
    `<path d="M90 644 C160 656 280 656 352 644" fill="none" stroke="#ffb8a8" stroke-width="4" opacity="0.35"/>`,
    `<rect x="112" y="684" width="18" height="34" rx="7" fill="#6a4030"/><rect x="314" y="684" width="18" height="34" rx="7" fill="#6a4030"/>`,
    `<rect x="150" y="684" width="14" height="26" rx="6" fill="#5a3428"/><rect x="282" y="684" width="14" height="26" rx="6" fill="#5a3428"/>`,
    // armrests
    `<path d="M54 540 C50 490 82 462 122 470 C158 478 162 520 148 556 C136 592 104 636 68 628 C48 616 52 576 54 540 Z" fill="${s.linAt([[0, "#f4a09a"], [1, "#b25570"]], 54, 470, 150, 620)}"/>`,
    `<path d="M62 552 C88 530 118 516 136 500" fill="none" stroke="#ffc8b8" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M368 540 C372 490 344 462 302 470 C266 478 262 520 276 556 C288 592 318 636 354 628 C374 616 370 576 368 540 Z" fill="${s.linAt([[0, "#f4a09a"], [1, "#b25570"]], 368, 470, 276, 620)}"/>`,
    `<path d="M360 552 C336 530 308 516 290 500" fill="none" stroke="#ffc8b8" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    `<circle cx="100" cy="592" r="28" fill="#c9647a"/><circle cx="100" cy="592" r="18" fill="#e88a92" opacity="0.7"/>`,
    `<circle cx="324" cy="592" r="28" fill="#c9647a"/><circle cx="324" cy="592" r="18" fill="#e88a92" opacity="0.7"/>`,
  );
  // Half-knitted blanket draped over left arm & seat
  s.add(
    `<path d="M42 486 C70 462 120 468 150 494 C176 518 198 540 236 552 C262 562 270 592 252 612 C214 638 128 652 76 638 C50 626 34 594 44 560 C50 534 36 508 42 486 Z" fill="${s.linAt([[0, "#fff3dc"], [0.6, "#ffe0b8"], [1, "#e8b888"]], 42, 470, 250, 640)}"/>`,
    // knit stripes
    `<path d="M56 540 C92 554 140 552 172 540 M48 574 C90 592 156 590 204 574 M58 606 C102 622 170 620 228 598" fill="none" stroke="#ef8a7a" stroke-width="11" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M72 512 C100 522 128 522 152 516 M52 556 C88 570 136 568 166 558 M52 590 C96 606 158 604 206 588" fill="none" stroke="#3f9a9a" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 11" opacity="0.8"/>`,
    // knit stitches
    `<path d="M84 524 l5 7 l5 -7 M104 528 l5 7 l5 -7 M126 524 l5 7 l5 -7 M92 548 l5 7 l5 -7 M112 552 l5 7 l5 -7 M134 548 l5 7 l5 -7 M76 580 l5 7 l5 -7 M98 586 l5 7 l5 -7 M122 584 l5 7 l5 -7 M146 578 l5 7 l5 -7 M88 612 l5 7 l5 -7 M114 616 l5 7 l5 -7 M140 610 l5 7 l5 -7 M168 598 l5 7 l5 -7 M194 586 l5 7 l5 -7 M216 574 l5 7 l5 -7" fill="none" stroke="#c98a5a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>`,
    `<circle cx="160" cy="548" r="4.4" fill="#fff6e6" opacity="0.85"/><circle cx="184" cy="566" r="4.4" fill="#fff6e6" opacity="0.85"/><circle cx="208" cy="582" r="4.4" fill="#fff6e6" opacity="0.85"/><circle cx="104" cy="598" r="4.4" fill="#fff6e6" opacity="0.8"/><circle cx="128" cy="598" r="4.4" fill="#fff6e6" opacity="0.8"/>`,
    // ribbed edge
    `<path d="M76 638 C128 652 214 638 252 612" fill="none" stroke="#c98a5a" stroke-width="12" stroke-linecap="round" stroke-dasharray="4 8" opacity="0.85"/>`,
    // knitting needles
    `<path d="M196 500 L286 588" stroke="#c98a4a" stroke-width="7" stroke-linecap="round"/><circle cx="196" cy="500" r="8" fill="#e8b06a"/>`,
    `<path d="M246 482 L168 604" stroke="#c98a4a" stroke-width="7" stroke-linecap="round"/><circle cx="246" cy="482" r="8" fill="#e8b06a"/>`,
    `<path d="M262 566 C276 590 262 612 240 616" fill="none" stroke="#ef8a7a" stroke-width="4" stroke-linecap="round"/>`,
  );

  // Kitten 2: cream kitten on chair seat batting dangling yarn
  s.add(
    `<g transform="translate(286 556)">` +
    `<ellipse cx="0" cy="10" rx="34" ry="40" fill="#fff3dc"/>` +
    `<ellipse cx="-16" cy="22" rx="14" ry="18" fill="#f0d8b8"/>` +
    `<ellipse cx="20" cy="34" rx="14" ry="9" fill="#fffaf0"/><ellipse cx="-14" cy="36" rx="14" ry="9" fill="#fffaf0"/>` +
    `<path d="M24 12 C52 6 58 34 42 46" fill="none" stroke="#f0d8b8" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M-28 -2 C-44 -18 -42 -44 -20 -48" fill="none" stroke="#fff3dc" stroke-width="14" stroke-linecap="round"/>` +
    `</g>`,
    kittenHead(288, 492, 33, "#fff3dc", "#e8c8a0", "#fffaf0", "open", "#e8b060"),
    // dangling teal yarn strand
    `<path d="M392 610 C350 590 324 560 312 520 C308 506 300 508 296 522" fill="none" stroke="#4a9a9a" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M294 516 C300 506 314 512 312 524" fill="none" stroke="#7ac8c0" stroke-width="4" stroke-linecap="round"/>`,
  );

  // WICKER BASKET (foreground right)
  s.add(`<ellipse cx="438" cy="778" rx="146" ry="22" fill="#2a161c" opacity="0.42"/>`);
  // handle behind
  s.add(
    `<path d="M322 612 C324 500 540 494 552 606" fill="none" stroke="#8a5630" stroke-width="26" stroke-linecap="round"/>`,
    `<path d="M322 612 C324 500 540 494 552 606" fill="none" stroke="#d89a5a" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M330 560 C370 512 506 508 544 560" fill="none" stroke="#a86a3a" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 12" opacity="0.8"/>`,
  );
  const basketClip = s.clipRaw(`<path d="M316 606 C326 716 352 772 438 774 C524 772 550 716 560 606 Z"/>`);
  s.add(
    `<path d="M316 606 C326 716 352 772 438 774 C524 772 550 716 560 606 Z" fill="${s.linAt([[0, "#d89a5e"], [0.5, "#b87a46"], [1, "#7a4a2c"]], 316, 600, 560, 776)}"/>`,
    `<g clip-path="${basketClip}">${weave(296, 590, 290, 190, "#6e4226", 20, 3, 0.42)}${weave(306, 590, 290, 190, "#ffe0b0", 20, 2, 0.3)}</g>`,
    `<path d="M314 606 C360 636 516 636 562 606 C558 590 524 580 438 580 C352 580 318 590 314 606 Z" fill="#c98a52"/>`,
    `<path d="M314 606 C360 636 516 636 562 606" fill="none" stroke="#8a5630" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M316 602 C360 630 516 630 560 602" fill="none" stroke="#ffe0b0" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 10" opacity="0.8"/>`,
    `<ellipse cx="438" cy="606" rx="108" ry="22" fill="#5a3620"/>`,
  );
  // yarn inside basket
  s.add(
    yarnBall(352, 594, 36, "#ff8a7a", "#d85858", "#ffc0a8"),
    yarnBall(506, 598, 32, "#b9a8f0", "#8070c8", "#e0d8ff"),
    yarnBall(464, 574, 40, "#ffd166", "#d89a2a", "#fff0b0"),
  );
  // Kitten 1: orange tabby peeking from basket
  s.add(
    `<path d="M366 600 C362 574 378 560 402 562 C428 560 442 576 438 602 Z" fill="#f6a04a"/>`,
    `<ellipse cx="378" cy="598" rx="16" ry="11" fill="#fff0d8"/><ellipse cx="426" cy="600" rx="16" ry="11" fill="#fff0d8"/>`,
    `<path d="M376 604 L376 610 M388 604 L388 610 M418 606 L418 612 M430 604 L430 610" stroke="#c97a2e" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>`,
    kittenHead(402, 552, 32, "#f6a04a", "#d87a2e", "#fff0d8", "open", "#c96a26"),
  );
  // Kitten 1 paw reaching up with yarn
  s.add(`<path d="M446 572 C470 566 486 580 484 598" fill="none" stroke="#f6a04a" stroke-width="14" stroke-linecap="round"/><ellipse cx="486" cy="602" rx="12" ry="9" fill="#fff0d8"/>`);

  // Yarn strand trailing out of basket to floor & kitten 3
  s.add(
    `<path d="M332 624 C286 652 300 692 268 708 C250 718 240 736 268 752 C298 768 344 752 360 768" fill="none" stroke="#ff8a7a" stroke-width="5.5" stroke-linecap="round"/>`,
    `<path d="M352 606 C330 640 306 660 282 676" fill="none" stroke="#ff8a7a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
  );
  // Ball of yarn on floor left
  s.add(yarnBall(278, 744, 34, "#b9a8f0", "#8070c8", "#e8e0ff"));
  s.add(`<path d="M286 710 C310 692 330 702 322 726" fill="none" stroke="#b9a8f0" stroke-width="4.5" stroke-linecap="round"/>`);

  // Kitten 3: calico kitten on floor tangled in coral yarn
  s.add(
    `<ellipse cx="196" cy="762" rx="62" ry="14" fill="#2a161c" opacity="0.3"/>`,
    // body
    `<ellipse cx="202" cy="726" rx="48" ry="34" fill="#fff3dc"/>`,
    `<ellipse cx="172" cy="712" rx="26" ry="22" fill="#f6a04a"/>`,
    `<ellipse cx="234" cy="738" rx="24" ry="20" fill="#5a4a52"/>`,
    // hind leg up & tail
    `<path d="M238 726 C270 710 286 686 276 664" fill="none" stroke="#f6a04a" stroke-width="16" stroke-linecap="round"/>`,
    `<path d="M276 666 C282 652 296 652 296 664" fill="none" stroke="#fff3dc" stroke-width="12" stroke-linecap="round"/>`,
    // front paws
    `<ellipse cx="150" cy="748" rx="22" ry="12" fill="#fffaf0"/><ellipse cx="188" cy="754" rx="22" ry="12" fill="#fffaf0"/>`,
    // yarn loop around body
    `<path d="M138 736 C166 708 236 700 266 722 C288 740 280 764 250 766 C224 768 220 744 242 738" fill="none" stroke="#ff8a7a" stroke-width="5.5" stroke-linecap="round"/>`,
    kittenHead(162, 694, 31, "#fff3dc", "#e0b888", "#fffaf0", "wide", "#f6a04a"),
    `<path d="M138 682 C126 680 120 690 126 698" fill="none" stroke="#f6a04a" stroke-width="8" stroke-linecap="round"/>`,
  );

  // Sparkles / floating yarn fuzz
  s.add(dust(1591, 18, [100, 280], [420, 560], 110, ["#fff3c0", "#ffd9a0"], { rMax: 2.4, sparkle: 0.16, oMin: 0.25, oMax: 0.65 }));
  s.add(sparkle(558, 250, 7, "#fff6d8", 0.85), sparkle(316, 132, 7, "#fff6d8", 0.8), sparkle(470, 448, 6, "#ffe9c0", 0.8));
  s.vignette(0.34, "#3a1a16");
}

/* ================================================================== */
/* 160 — Tea for the Postman                                           */
/* ================================================================== */

export function card160(s: Scene): void {
  // Snowy dusk backdrop
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#25375c"], [0.4, "#3e5a82"], [0.72, "#7a9ab8"], [1, "#c8dcec"]])}"/>`);
  s.add(s.halo(160, 250, 260, "#a8c8e8", 0.35, 0.45));
  // distant snowy village silhouettes
  s.add(
    `<path d="M-10 556 L-10 470 L44 446 L92 474 L142 448 L196 478 L252 456 L320 490 L320 580 Z" fill="#2a3e60"/>`,
    `<path d="M44 446 L70 414 L92 474 Z M142 448 L168 416 L196 478 Z" fill="#34507a"/>`,
    `<path d="M-10 508 L44 492 L92 508 L142 492 L196 512 L252 498 L310 516 L310 560 L-10 560 Z" fill="#e8f2fa" opacity="0.85"/>`,
  );
  // window lights in village
  for (const [wx, wy] of [[20, 510], [64, 520], [116, 512], [160, 524], [220, 516]] as const) {
    s.add(`<rect x="${wx}" y="${wy}" width="10" height="13" rx="1.5" fill="#ffcf7b" opacity="0.9"/>`);
  }
  // snowy pine left edge
  s.add(pine(16, 650, 210, "#1e3a52", 1, "#e8f2fa"), pine(58, 670, 140, "#234458", 1, "#e8f2fa"));

  // House wall around door
  s.add(`<rect x="262" y="0" width="338" height="668" fill="${s.lin([[0, "#3a4a6a"], [0.5, "#4a5a7a"], [1, "#2e3c58"]])}"/>`);
  // brick hints
  for (let r = 0; r < 11; r++) {
    for (let c = 0; c < 7; c++) {
      const bx = 270 + c * 48 + (r % 2 ? 24 : 0);
      s.add(`<rect x="${bx}" y="${30 + r * 56}" width="42" height="22" rx="4" fill="#ffffff" opacity="0.055"/>`);
    }
  }
  // snow on top of wall / ledge
  s.add(`<path d="M256 0 L600 0 L600 26 C540 40 480 20 420 34 C360 46 300 26 256 38 Z" fill="#e8f4fc"/>`);
  // small snowy side window far left? keep wall left open for figure

  // DOORWAY with warm interior light
  const doorX = 296, doorY = 104, doorW = 246, doorH = 540;
  s.add(s.halo(doorX + doorW / 2, doorY + 300, 330, "#ffbe6a", 0.55, 0.42));
  s.add(
    `<rect x="${doorX - 14}" y="${doorY - 14}" width="${doorW + 28}" height="${doorH + 22}" rx="10" fill="#6e4226"/>`,
    `<rect x="${doorX - 6}" y="${doorY - 6}" width="${doorW + 12}" height="${doorH + 14}" rx="6" fill="#a86a3a"/>`,
  );
  // interior scene clipped
  const hallClip = s.clipRaw(`<rect x="${doorX}" y="${doorY}" width="${doorW}" height="${doorH}"/>`);
  s.add(`<g clip-path="${hallClip}">`);
  s.add(`<rect x="${doorX}" y="${doorY}" width="${doorW}" height="${doorH}" fill="${s.lin([[0, "#ffe3a0"], [0.45, "#ffc470"], [0.8, "#f09a52"], [1, "#b85e3a"]])}"/>`);
  // interior floor
  s.add(`<rect x="${doorX}" y="${doorY + 442}" width="${doorW}" height="110" fill="#a85a38"/>`);
  s.add(`<path d="M${doorX} ${doorY + 442} L${doorX + doorW} ${doorY + 442}" stroke="#7a3e26" stroke-width="6"/>`);
  s.add(`<path d="M${doorX + 40} ${doorY + 468} L${doorX + 190} ${doorY + 468} M${doorX + 60} ${doorY + 504} L${doorX + 230} ${doorY + 504}" stroke="#7a3e26" stroke-width="4" opacity="0.5"/>`);
  // interior wainscot / wallpaper
  s.add(`<rect x="${doorX}" y="${doorY + 330}" width="${doorW}" height="114" fill="#e88a52" opacity="0.6"/>`);
  s.add(`<path d="M${doorX} ${doorY + 330} L${doorX + doorW} ${doorY + 330}" stroke="#fff0c8" stroke-width="6" opacity="0.7"/>`);
  for (let i = 0; i < 5; i++) {
    s.add(`<rect x="${doorX + 14 + i * 48}" y="${doorY + 344}" width="36" height="84" rx="4" fill="#ffd9a0" opacity="0.35"/>`);
  }
  // framed landscape inside
  s.add(frame(doorX + 92, doorY + 104, 86, 68, "#8a5630", "#ffe9b8", `<path d="M-36 24 L-8 -8 L10 12 L24 -2 L36 20 Z" fill="#c98a5a"/><circle cx="20" cy="-16" r="9" fill="#ffb347"/>`, -3));
  // coat rack inside
  s.add(
    `<path d="M${doorX + 190} ${doorY + 140} L${doorX + 190} ${doorY + 280}" stroke="#7a4a2c" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M${doorX + 190} ${doorY + 152} L${doorX + 166} ${doorY + 166} M${doorX + 190} ${doorY + 152} L${doorX + 214} ${doorY + 166}" stroke="#7a4a2c" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M${doorX + 166} ${doorY + 170} C${doorX + 156} ${doorY + 206} ${doorX + 148} ${doorY + 240} ${doorX + 154} ${doorY + 268} L${doorX + 196} ${doorY + 268} C${doorX + 192} ${doorY + 230} ${doorX + 188} ${doorY + 196} ${doorX + 178} ${doorY + 168} Z" fill="#c9644a"/>`,
    `<path d="M${doorX + 214} ${doorY + 168} C${doorX + 232} ${doorY + 176} ${doorX + 238} ${doorY + 204} ${doorX + 230} ${doorY + 224} C${doorX + 216} ${doorY + 220} ${doorX + 210} ${doorY + 196} ${doorX + 204} ${doorY + 172} Z" fill="#7ac8c0"/>`,
  );
  // hanging ceiling lamp inside
  s.add(
    `<path d="M${doorX + 130} ${doorY} L${doorX + 130} ${doorY + 52}" stroke="#7a4a2c" stroke-width="4"/>`,
    `<path d="M${doorX + 100} ${doorY + 76} L${doorX + 160} ${doorY + 76} L${doorX + 148} ${doorY + 48} L${doorX + 112} ${doorY + 48} Z" fill="#fff0c0"/>`,
    `<ellipse cx="${doorX + 130}" cy="${doorY + 78}" rx="26" ry="8" fill="#ffcf6b" filter="${s.glow(5, 2)}"/>`,
  );
  s.add(`</g>`);
  // door panel open on right
  s.add(
    `<path d="M${doorX + doorW} ${doorY - 6} L${doorX + doorW + 20} ${doorY + 30} L${doorX + doorW + 20} ${doorY + doorH - 20} L${doorX + doorW} ${doorY + doorH + 8} Z" fill="#7a4228"/>`,
    `<path d="M${doorX + doorW + 5} ${doorY + 20} L${doorX + doorW + 14} ${doorY + 44} L${doorX + doorW + 14} ${doorY + doorH - 34} L${doorX + doorW + 5} ${doorY + doorH - 10} Z" fill="#9a5a38"/>`,
    `<circle cx="${doorX + doorW + 14}" cy="${doorY + 300}" r="7" fill="#ffd166"/>`,
  );
  // snow on door frame top
  s.add(`<path d="M${doorX - 16} ${doorY - 10} C${doorX + 30} ${doorY - 34} ${doorX + 90} ${doorY - 22} ${doorX + 130} ${doorY - 30} C${doorX + 180} ${doorY - 36} ${doorX + 230} ${doorY - 20} ${doorX + doorW + 14} ${doorY - 6} L${doorX + doorW - 4} ${doorY + 6} C${doorX + 170} ${doorY - 6} ${doorX + 70} ${doorY - 4} ${doorX - 2} ${doorY + 10} Z" fill="#eef8ff"/>`);

  // wreath on wall at far right? place small wreath on door glass? skip; add lantern left of door
  s.add(
    `<path d="M282 168 L282 200" stroke="#2a2230" stroke-width="5"/>`,
    `<path d="M262 208 L302 208 L296 242 L268 242 Z" fill="#ffe08a" filter="${s.glow(5, 2)}"/>`,
    `<path d="M258 208 L306 208 L298 194 L266 194 Z" fill="#3a3348"/><rect x="264" y="242" width="36" height="8" rx="3" fill="#3a3348"/>`,
    `<path d="M282 194 L282 184" stroke="#3a3348" stroke-width="5"/>`,
    s.halo(282, 222, 96, "#ffcf6b", 0.6, 0.4),
  );

  // Snowy ground
  s.add(`<path d="M0 640 C80 616 180 634 262 664 C320 684 420 660 600 650 L600 800 L0 800 Z" fill="${s.lin([[0, "#e8f4fc"], [0.55, "#c4dcee"], [1, "#8aa8c8"]])}"/>`);
  s.add(`<path d="M0 704 C90 690 190 712 280 746 C360 774 470 764 600 744 L600 800 L0 800 Z" fill="#f4fbff" opacity="0.75"/>`);
  s.add(ridge([[0, 742], [100, 726], [210, 744], [320, 770], [450, 750], [600, 738]], "#dcecf8", 820, { opacity: 0.7 }));

  // POSTMAN figure
  const skin = "#f6c49a", skinD = "#dc9a74";
  s.add(
    `<g transform="translate(172 746)">` +
    `<ellipse cx="0" cy="8" rx="96" ry="20" fill="#1a2638" opacity="0.35"/>` +
    // boots
    `<path d="M-58 -38 L-14 -38 L-12 0 L-78 0 C-82 -14 -72 -26 -58 -38 Z" fill="#3a2a26"/>` +
    `<path d="M18 -38 L62 -38 C74 -26 82 -14 78 0 L12 0 Z" fill="#3a2a26"/>` +
    `<path d="M-70 0 L-12 0 M12 0 L70 0" stroke="#1e1512" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M-54 -32 L-18 -32 M22 -32 L58 -32" stroke="#6a4a3a" stroke-width="4" opacity="0.7" stroke-linecap="round"/>` +
    // coat body
    `<path d="M-70 -320 C-112 -300 -122 -220 -112 -130 L-104 -44 C-56 -26 56 -26 104 -44 L112 -130 C122 -220 112 -300 70 -320 Z" fill="${s.linAt([[0, "#3f5e94"], [0.5, "#2c4676"], [1, "#1c2e54"]], -100, -320, 100, -30)}"/>` +
    // coat opening & brass buttons
    `<path d="M-4 -314 L-12 -40 M8 -314 L16 -40" fill="none" stroke="#1a2a50" stroke-width="5" opacity="0.7"/>` +
    `<circle cx="22" cy="-262" r="7" fill="#ffd166"/><circle cx="28" cy="-206" r="7" fill="#ffd166"/><circle cx="34" cy="-150" r="7" fill="#ffd166"/><circle cx="38" cy="-96" r="7" fill="#ffd166"/>` +
    // belt
    `<path d="M-106 -134 C-40 -118 48 -118 110 -134 L111 -116 C48 -100 -40 -100 -107 -116 Z" fill="#5a3626"/>` +
    `<rect x="10" y="-128" width="30" height="24" rx="5" fill="#ffd166"/><rect x="18" y="-122" width="14" height="12" rx="3" fill="#b8822a"/>` +
    // satchel strap
    `<path d="M-64 -314 C-20 -260 40 -180 86 -116" fill="none" stroke="#6e4226" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M-64 -314 C-20 -260 40 -180 86 -116" fill="none" stroke="#a86a3a" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 8" opacity="0.7"/>` +
    // satchel at right hip
    `<g transform="translate(90 -98) rotate(-8)">` +
    `<rect x="-20" y="-18" width="66" height="62" rx="12" fill="#9a5a32"/>` +
    `<path d="M-20 -6 C-4 -22 30 -22 46 -6 L46 10 C28 -2 -2 -2 -20 10 Z" fill="#c07a44"/>` +
    `<rect x="8" y="2" width="14" height="14" rx="4" fill="#ffd166"/>` +
    `<g transform="rotate(-16 6 -20)"><rect x="-16" y="-14" width="32" height="22" rx="3" fill="#fff6e6"/><path d="M-15 -13 L0 0 L15 -13" fill="none" stroke="#c98a3a" stroke-width="2.4"/><circle cx="0" cy="2" r="3.4" fill="#ef6f6c"/></g>` +
    `<rect x="22" y="-14" width="26" height="18" rx="3" fill="#ffd9c0" transform="rotate(14 22 -14)"/><path d="M23 -12 L35 -2 L47 -14" fill="none" stroke="#c98a3a" stroke-width="2.2" transform="rotate(14 22 -14)"/>` +
    `</g>` +
    // arms (holding tea)
    `<path d="M-86 -286 C-136 -252 -142 -196 -98 -166 C-70 -150 -30 -168 -8 -196" fill="none" stroke="#2c4676" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M84 -286 C126 -256 134 -204 96 -176 C70 -160 36 -172 12 -196" fill="none" stroke="#2c4676" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M-96 -272 C-126 -250 -130 -214 -112 -190" fill="none" stroke="#5a7ab0" stroke-width="6" stroke-linecap="round" opacity="0.5"/>` +
    // cuffs
    `<path d="M-42 -194 L-6 -210" stroke="#a8c0e0" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M36 -196 L6 -210" stroke="#a8c0e0" stroke-width="16" stroke-linecap="round"/>` +
    // cup held at chest
    `<g transform="translate(-6 -206)">` +
    `<path d="M-30 -22 L30 -22 C28 8 16 22 0 22 C-16 22 -28 8 -30 -22 Z" fill="#fff3e0"/>` +
    `<path d="M-27 -12 C-8 -6 8 -6 27 -12" fill="none" stroke="#ef8a7a" stroke-width="6" opacity="0.85"/>` +
    `<path d="M-30 -22 L30 -22 L32 -34 L-32 -34 Z" fill="#ef8a7a"/>` +
    `<ellipse cx="0" cy="-34" rx="28" ry="7" fill="#6e3a22"/>` +
    `<path d="M28 -14 C46 -16 48 8 24 8" fill="none" stroke="#fff3e0" stroke-width="8" stroke-linecap="round"/>` +
    `</g>` +
    // mittens
    `<ellipse cx="-34" cy="-190" rx="24" ry="19" fill="#ef6f6c"/><ellipse cx="30" cy="-196" rx="24" ry="19" fill="#ef6f6c"/>` +
    `<path d="M-48 -196 C-40 -210 -24 -210 -18 -198 M16 -202 C22 -214 38 -214 44 -202" fill="none" stroke="#ffb0a8" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
    // scarf
    `<path d="M-54 -318 C-20 -296 24 -296 56 -318 C70 -300 70 -280 56 -266 C22 -248 -24 -248 -58 -266 C-72 -282 -70 -302 -54 -318 Z" fill="#d94a4a"/>` +
    `<path d="M-50 -292 C-18 -276 20 -276 50 -292" fill="none" stroke="#ffb09a" stroke-width="7" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M44 -274 C74 -252 86 -214 82 -168 L54 -164 C58 -204 44 -234 24 -254 Z" fill="#c93a44"/>` +
    `<path d="M62 -180 L78 -178 M58 -196 L78 -194" stroke="#ffb09a" stroke-width="5" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M56 -166 L54 -150 M66 -164 L64 -148 M76 -164 L74 -148" stroke="#d94a4a" stroke-width="5" stroke-linecap="round"/>` +
    // head
    `<circle cx="0" cy="-382" r="50" fill="${skin}"/>` +
    `<ellipse cx="-46" cy="-378" rx="9" ry="12" fill="${skinD}"/><ellipse cx="46" cy="-378" rx="9" ry="12" fill="${skinD}"/>` +
    `<circle cx="-32" cy="-368" r="10" fill="#ff9a8a" opacity="0.55"/><circle cx="32" cy="-368" r="10" fill="#ff9a8a" opacity="0.55"/>` +
    // eyes (happy)
    `<path d="M-24 -388 Q-16 -398 -8 -388 M8 -388 Q16 -398 24 -388" fill="none" stroke="#3a2430" stroke-width="5" stroke-linecap="round"/>` +
    // nose & big smile
    `<ellipse cx="0" cy="-372" rx="9" ry="7" fill="#e88a7a"/>` +
    `<path d="M-22 -354 Q0 -334 22 -354" fill="none" stroke="#8a4a3a" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M-32 -344 Q-40 -352 -44 -362 M32 -344 Q40 -352 44 -362" fill="none" stroke="#c97a5a" stroke-width="3" stroke-linecap="round" opacity="0.5"/>` +
    // postman cap
    `<path d="M-52 -406 C-52 -448 -26 -468 0 -468 C26 -468 52 -448 52 -406 Z" fill="#2c4676"/>` +
    `<path d="M-60 -404 C-34 -424 34 -424 62 -404 C66 -392 50 -388 34 -392 C10 -398 -10 -398 -34 -392 C-50 -388 -64 -392 -60 -404 Z" fill="#3f5e94"/>` +
    `<path d="M-56 -398 C-26 -416 26 -416 58 -398" fill="none" stroke="#ffd166" stroke-width="5" opacity="0.9"/>` +
    `<circle cx="0" cy="-442" r="12" fill="#ffd166"/><circle cx="0" cy="-442" r="6" fill="#c98a2a"/>` +
    `</g>`,
  );
  // steam from postman's cup
  s.add(wisp(160, 520, 42, 8, "#fffdf4", 6, 0.6), wisp(174, 516, 28, 6, "#fff3dc", 4.5, 0.45));

  // TABLE bottom-right with teapot, kettle & cookies
  s.add(
    `<path d="M356 652 C420 632 530 630 610 646 L610 676 C530 660 430 662 356 678 Z" fill="${s.lin([[0, "#c98a52"], [1, "#8a5630"]])}"/>`,
    `<path d="M356 652 C420 632 530 630 610 646" fill="none" stroke="#f0c07a" stroke-width="5" opacity="0.65"/>`,
    `<rect x="384" y="674" width="16" height="110" rx="6" fill="#6e4226"/><rect x="558" y="664" width="16" height="120" rx="6" fill="#6e4226"/>`,
    `<ellipse cx="486" cy="774" rx="128" ry="18" fill="#1a2638" opacity="0.32"/>`,
  );
  // teapot (plump, rosy with cream dots)
  s.add(s.halo(474, 606, 120, "#ffcf8a", 0.35, 0.4));
  s.add(
    `<g transform="translate(476 644)">` +
    `<ellipse cx="0" cy="4" rx="62" ry="12" fill="#1a2638" opacity="0.28"/>` +
    // spout
    `<path d="M-54 -50 C-86 -52 -94 -80 -106 -92 C-112 -98 -120 -94 -118 -86 C-108 -64 -92 -34 -52 -22 Z" fill="#e8848a"/>` +
    // handle
    `<path d="M54 -58 C94 -78 104 -18 56 -14" fill="none" stroke="#c95e6e" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M56 -54 C86 -68 92 -24 60 -20" fill="none" stroke="#ffb8b0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    // body
    `<path d="M-62 -42 C-68 -84 -40 -104 0 -104 C40 -104 68 -84 62 -42 C58 -6 32 8 0 8 C-32 8 -58 -6 -62 -42 Z" fill="${s.linAt([[0, "#ffc0b0"], [0.45, "#ef8a8a"], [1, "#c95a6e"]], -60, -100, 60, 8)}"/>` +
    // cream dots
    `<circle cx="-30" cy="-62" r="6" fill="#fff3dc" opacity="0.85"/><circle cx="0" cy="-76" r="7" fill="#fff3dc" opacity="0.85"/><circle cx="32" cy="-56" r="6" fill="#fff3dc" opacity="0.85"/><circle cx="-12" cy="-34" r="6" fill="#fff3dc" opacity="0.8"/><circle cx="22" cy="-26" r="5" fill="#fff3dc" opacity="0.8"/>` +
    `<path d="M-44 -72 C-42 -50 -34 -28 -18 -14" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.4"/>` +
    // lid & knob
    `<ellipse cx="0" cy="-102" rx="38" ry="11" fill="#c95a6e"/><ellipse cx="0" cy="-108" rx="30" ry="9" fill="#ef8a8a"/>` +
    `<circle cx="0" cy="-124" r="11" fill="#ffd166"/><circle cx="-3" cy="-128" r="4" fill="#fff3c0"/>` +
    `</g>`,
  );
  // teapot steam
  s.add(wisp(470, 522, 70, 14, "#fffdf4", 6.5, 0.55), wisp(486, 514, 46, 9, "#fff3dc", 4.5, 0.4));
  // plate of cookies
  s.add(
    `<ellipse cx="548" cy="700" rx="66" ry="18" fill="#d8c8b8"/>` +
    `<ellipse cx="548" cy="694" rx="66" ry="18" fill="#fff6e6"/>` +
    `<ellipse cx="548" cy="694" rx="46" ry="12" fill="none" stroke="#7ac8c0" stroke-width="4" opacity="0.7"/>`,
    `<g transform="translate(520 682)"><ellipse cx="0" cy="0" rx="24" ry="12" fill="#e0a05a"/><ellipse cx="0" cy="-6" rx="24" ry="12" fill="#f0b86a"/><circle cx="-10" cy="-8" r="3.4" fill="#5a3626"/><circle cx="4" cy="-10" r="3.2" fill="#5a3626"/><circle cx="12" cy="-4" r="3" fill="#5a3626"/><circle cx="-2" cy="-2" r="2.8" fill="#5a3626"/></g>`,
    `<g transform="translate(552 678)"><ellipse cx="0" cy="0" rx="24" ry="12" fill="#e0a05a"/><ellipse cx="0" cy="-6" rx="24" ry="12" fill="#f6c078"/><circle cx="-8" cy="-8" r="3.4" fill="#5a3626"/><circle cx="8" cy="-9" r="3.2" fill="#5a3626"/><circle cx="0" cy="-3" r="3" fill="#5a3626"/><circle cx="14" cy="-3" r="2.6" fill="#5a3626"/></g>`,
    `<g transform="translate(536 696)"><ellipse cx="0" cy="0" rx="24" ry="12" fill="#d8944e"/><ellipse cx="0" cy="-6" rx="24" ry="12" fill="#f0b86a"/><circle cx="-12" cy="-7" r="3.2" fill="#5a3626"/><circle cx="2" cy="-10" r="3.4" fill="#5a3626"/><circle cx="12" cy="-5" r="3" fill="#5a3626"/></g>`,
  );
  // small steaming cup on table left
  s.add(teacup(398, 676, 0.72, "#fff6e6", "#2f8a8a", "#c97a3a", "#2f8a8a", true));
  // cookies on a small cloth, crumbs
  s.add(`<circle cx="484" cy="712" r="3.4" fill="#d8944e"/><circle cx="588" cy="720" r="3" fill="#d8944e"/><circle cx="452" cy="704" r="2.6" fill="#d8944e"/>`);

  // Snowfall over everything (kept off faces mostly by random seed)
  s.add(rainLines(1601, 0, 0, 0, 10, 10, "#ffffff", 1, 0));
  s.add(scatter(1602, 56, [0, 0, 600, 780], ["#ffffff", "#e8f4ff", "#cfe6fa"], 1.6, 4.2, 0.55, 0.95));
  s.add(scatter(1603, 16, [0, 0, 600, 720], ["#ffffff"], 4.4, 7, 0.3, 0.55));
  s.add(sparkle(96, 112, 9, "#ffffff", 0.9), sparkle(236, 70, 7, "#e8f4ff", 0.85), sparkle(578, 92, 8, "#ffffff", 0.85), sparkle(320, 408, 6, "#fff6d8", 0.8));
  // foreground snow mound bottom-left
  s.add(`<path d="M0 742 C50 716 130 724 190 756 C230 778 260 792 290 800 L0 800 Z" fill="#f6fbff"/>`);
  s.add(`<path d="M0 742 C50 716 130 724 190 756" fill="none" stroke="#ffffff" stroke-width="7" opacity="0.8" stroke-linecap="round"/>`);
  s.vignette(0.4, "#0c1830");
}

/* ================================================================== */
/* 161 — The Reading Nook                                              */
/* ================================================================== */

export function card161(s: Scene): void {
  // Wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#2c3a4e"], [0.45, "#3c4e5e"], [0.8, "#4a5a62"], [1, "#26323e"]])}"/>`);
  for (let i = 0; i < 12; i++) {
    s.add(`<rect x="${i * 52}" y="0" width="24" height="690" fill="#7ac8c0" opacity="0.07"/>`);
  }
  // small window top-left
  s.add(
    `<rect x="28" y="50" width="128" height="168" rx="10" fill="#7a5a44"/>`,
    `<rect x="38" y="60" width="108" height="148" rx="4" fill="${s.lin([[0, "#1c2c4e"], [0.6, "#3a5a7a"], [1, "#7a8aa0"]])}"/>`,
    starfield(1611, 10, [42, 64, 142, 150], ["#fff6d8", "#cfe6fa"], { rMax: 1.6, sparkle: 0.2, sparkleR: 4.5 }),
    crescent(112, 98, 20, "#fff0c0", 24, 0.9),
    `<path d="M86 60 L86 208 M38 134 L146 134" stroke="#7a5a44" stroke-width="7"/>`,
    `<path d="M24 216 L160 216 L152 232 L32 232 Z" fill="#9a7458"/>`,
    // curtains
    `<path d="M20 44 L58 44 C54 96 46 140 36 176 C26 178 18 170 16 152 Z" fill="#e8848a"/>`,
    `<path d="M164 44 L130 44 C134 96 142 140 150 176 C160 178 168 170 170 152 Z" fill="#e8848a"/>`,
    `<path d="M26 44 C32 96 26 138 24 166 M42 44 C46 96 38 140 32 172 M150 44 C146 96 152 140 156 170 M160 44 C156 96 162 136 164 160" stroke="#ffc0b0" stroke-width="4" fill="none" opacity="0.6"/>`,
    `<rect x="10" y="34" width="164" height="9" rx="4.5" fill="#c98a4a"/>`,
  );

  // FLOOR + RUG
  s.add(`<rect x="0" y="652" width="600" height="148" fill="${s.lin([[0, "#5a3e34"], [1, "#2e2028"]])}"/>`);
  s.add(`<path d="M0 700 L600 700 M0 748 L600 748 M0 788 L600 788" stroke="#221620" stroke-width="3" opacity="0.55"/>`);
  s.add(`<ellipse cx="300" cy="734" rx="286" ry="58" fill="#1e2e3e"/>`);
  s.add(`<ellipse cx="300" cy="734" rx="262" ry="50" fill="#2f6a70"/>`);
  s.add(`<ellipse cx="300" cy="734" rx="226" ry="41" fill="#7ac8c0" opacity="0.6"/>`);
  s.add(`<ellipse cx="300" cy="734" rx="188" ry="33" fill="#f0b86a"/>`);
  s.add(`<ellipse cx="300" cy="734" rx="150" ry="25" fill="#fff3dc" opacity="0.85"/>`);
  s.add(`<ellipse cx="300" cy="734" rx="258" ry="48" fill="none" stroke="#ffe0a0" stroke-width="3" stroke-dasharray="3 12" opacity="0.5"/>`);

  // TALL BOOKCASE on right
  s.add(
    `<rect x="380" y="54" width="212" height="612" rx="10" fill="${s.linAt([[0, "#8a5a3a"], [1, "#4e3024"]], 380, 54, 592, 666)}"/>`,
    `<rect x="392" y="66" width="188" height="586" rx="6" fill="#3a2a2a"/>`,
  );
  const shelfY = [66, 170, 274, 378, 482, 586, 652];
  const bookPal = ["#ef8a7a", "#f6c470", "#7ac8c0", "#c9a8f0", "#fff3dc", "#e06a6a", "#5aa8a8", "#f0a05a", "#8fb88a", "#d98aa8"];
  for (let i = 0; i < 5; i++) {
    const top = shelfY[i], bottom = shelfY[i + 1];
    s.add(`<rect x="392" y="${top}" width="188" height="8" fill="#2a1c20"/>`);
    s.add(`<rect x="392" y="${bottom - 12}" width="188" height="12" fill="#7a4e32"/>`);
    s.add(`<rect x="392" y="${bottom - 12}" width="188" height="4" fill="#b07a50" opacity="0.7"/>`);
    // warm glow strip along each shelf
    s.add(`<rect x="398" y="${top + 10}" width="176" height="${bottom - top - 24}" fill="#ffcf8a" opacity="0.07"/>`);
    const xStart = 398 + (i % 2) * 6;
    const xEnd = 574 - (i % 2) * 8;
    s.add(bookRow(1612 + i * 7, xStart, xEnd - (i === 2 ? 54 : 0), bottom - 12, bottom - top - 26, bookPal));
    if (i === 2) {
      // horizontal stack + tiny potted plant on shelf 3
      s.add(bookStack(536, bottom - 12, 0.42, ["#ef8a7a", "#7ac8c0", "#ffd166"], 3, 0));
      s.add(`<g transform="translate(478 ${bottom - 12})"><path d="M-14 -22 L14 -22 L10 0 L-10 0 Z" fill="#e8846a"/></g>`, frond(478, bottom - 34, 26, -120, "#5aaa6a", "#a8e6b0", 3), frond(478, bottom - 34, 28, -60, "#4f9a5a", "#a8e6b0", 3), frond(478, bottom - 34, 22, -90, "#5aaa6a", "#a8e6b0", 2));
    }
    if (i === 4) {
      // leaning row + globe-like ball
      s.add(`<g transform="translate(540 ${bottom - 12})"><circle r="18" fill="#7ac8c0"/><path d="M-12 -8 C-4 -14 6 -12 12 -4 M-10 6 C-2 2 6 4 12 10" fill="none" stroke="#3f8a8a" stroke-width="3"/><circle cx="-5" cy="-4" r="3" fill="#fff3dc" opacity="0.7"/></g>`);
    }
  }
  // top of bookcase: plant & books
  s.add(
    `<g transform="translate(426 42)"><path d="M-24 -30 L24 -30 L17 12 L-17 12 Z" fill="#d87a5a"/><path d="M-20 -26 L20 -26" stroke="#ffb896" stroke-width="5"/></g>`,
    frond(426, 12, 44, -130, "#4f9a6a", "#8fd49a", 4), frond(426, 12, 42, -50, "#3f8a5a", "#8fd49a", 4), frond(426, 12, 50, -92, "#5aaa6a", "#8fd49a", 4),
    `<path d="M470 42 C486 64 476 86 468 102" fill="none" stroke="#4f9a6a" stroke-width="4" stroke-linecap="round"/>`,
    leaf(482, 56, 18, 36, "#5aaa6a", "#a8e6b0"), leaf(478, 76, 18, 146, "#3f8a5a", "#a8e6b0"), leaf(470, 94, 16, 46, "#5aaa6a", "#a8e6b0"),
    bookStack(548, 52, 0.52, ["#7ac8c0", "#ef8a7a"], 2, 4),
  );

  // FLOOR LAMP behind armchair (left)
  s.add(s.halo(150, 240, 250, "#ffb765", 0.62, 0.4));
  s.add(
    `<ellipse cx="64" cy="704" rx="44" ry="12" fill="#1a1420"/>`,
    `<path d="M64 700 L64 330 C64 256 100 224 150 224" fill="none" stroke="#5a4034" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M66 700 L66 330 C66 260 100 228 148 228" fill="none" stroke="#c98a4a" stroke-width="3.5" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M114 268 L198 268 L178 188 L134 188 Z" fill="${s.lin([[0, "#fff0b8"], [0.5, "#ffcf6a"], [1, "#e08a3a"]])}"/>`,
    `<path d="M134 188 L122 268 M156 188 L156 268 M178 188 L190 268" stroke="#b86a2e" stroke-width="3" opacity="0.4"/>`,
    `<ellipse cx="156" cy="268" rx="42" ry="7" fill="#b86a2e" opacity="0.6"/>`,
    `<path d="M140 272 L172 272 L166 290 L146 290 Z" fill="#fff0b8" opacity="0.8"/>`,
    `<path d="M120 272 L196 620 L330 700 L180 720 L60 420 Z" fill="#ffd98a" opacity="0.1"/>`,
  );

  // ARMCHAIR
  const chG = s.linAt([[0, "#5ab0b0"], [0.45, "#368a94"], [0.85, "#22626e"], [1, "#173f4c"]], 40, 360, 400, 720);
  s.add(
    `<ellipse cx="212" cy="716" rx="184" ry="22" fill="#0e1418" opacity="0.45"/>`,
    // back
    `<path d="M92 580 L92 430 C92 356 142 318 214 318 C286 318 336 356 336 430 L336 580 Z" fill="${chG}"/>`,
    `<path d="M118 432 C118 374 158 342 214 342 C270 342 310 374 310 432" fill="none" stroke="#8fd4d0" stroke-width="6" opacity="0.45"/>`,
    `<circle cx="170" cy="420" r="7" fill="#124250" opacity="0.6"/><circle cx="258" cy="420" r="7" fill="#124250" opacity="0.6"/><circle cx="214" cy="472" r="7" fill="#124250" opacity="0.6"/>`,
    `<path d="M170 420 L146 396 M170 420 L192 448 M258 420 L282 396 M258 420 L238 448 M214 472 L190 500 M214 472 L240 500" stroke="#124250" stroke-width="3" opacity="0.32" stroke-linecap="round"/>`,
    // right wing peeking
    `<path d="M322 470 C356 462 372 500 364 556 C358 606 334 640 310 632 Z" fill="#1e5866"/>`,
    // seat cushion
    `<path d="M92 566 C88 626 118 656 214 656 C310 656 340 626 336 566 C286 586 144 586 92 566 Z" fill="${s.lin([[0, "#5ab0b0"], [1, "#22626e"]])}"/>`,
    `<path d="M112 584 C162 604 268 604 318 584" fill="none" stroke="#9fe0dc" stroke-width="5" opacity="0.45" stroke-linecap="round"/>`,
    // base & legs
    `<rect x="82" y="646" width="264" height="54" rx="22" fill="#1c4e5c"/>`,
    `<rect x="104" y="694" width="18" height="34" rx="7" fill="#4a2e22"/><rect x="306" y="694" width="18" height="34" rx="7" fill="#4a2e22"/>`,
    // left armrest
    `<path d="M44 552 C40 498 76 472 116 482 C154 492 158 534 144 570 C132 604 98 644 62 636 C42 622 42 588 44 552 Z" fill="${s.linAt([[0, "#63bcb8"], [1, "#1f5a68"]], 44, 478, 150, 634)}"/>`,
    `<path d="M54 562 C82 540 110 528 130 510" fill="none" stroke="#b8ece8" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
  );

  // READER in armchair
  // legs/blanket over lap
  s.add(
    // torso sweater (rose)
    `<path d="M150 494 C146 438 168 402 212 400 C252 402 272 438 268 496 C240 512 178 512 150 494 Z" fill="${s.lin([[0, "#f6a89a"], [0.6, "#e0747a"], [1, "#b8556a"]])}"/>`,
    `<path d="M176 410 C186 446 186 470 182 492 M244 410 C236 446 236 470 240 492" fill="none" stroke="#b8556a" stroke-width="4" opacity="0.45"/>`,
    // neck + head
    `<rect x="200" y="372" width="26" height="34" rx="10" fill="#e8b088"/>`,
    `<circle cx="212" cy="350" r="44" fill="#f6c8a0"/>`,
    // hair bun & hair
    `<circle cx="234" cy="306" r="24" fill="#8a4e36"/><path d="M238 292 C254 282 270 294 264 310" fill="none" stroke="#b86a4a" stroke-width="4" opacity="0.6" stroke-linecap="round"/>`,
    `<path d="M168 352 C164 316 188 294 214 294 C240 294 262 312 260 352 C248 332 228 326 208 328 C192 330 178 338 168 352 Z" fill="#8a4e36"/>`,
    `<path d="M172 336 C184 312 210 302 232 306" fill="none" stroke="#b86a4a" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M166 352 C160 368 160 380 166 388 L174 356 Z" fill="#8a4e36"/>`,
    // ears
    `<ellipse cx="168" cy="356" rx="8" ry="11" fill="#e8b088"/><ellipse cx="256" cy="356" rx="8" ry="11" fill="#e8b088"/>`,
    // blush, glasses, gentle smile (looking down)
    `<circle cx="190" cy="370" r="8" fill="#ff9a8a" opacity="0.5"/><circle cx="236" cy="370" r="8" fill="#ff9a8a" opacity="0.5"/>`,
    `<circle cx="194" cy="352" r="15" fill="none" stroke="#7a4a36" stroke-width="4"/><circle cx="230" cy="352" r="15" fill="none" stroke="#7a4a36" stroke-width="4"/><path d="M209 352 Q212 348 215 352" fill="none" stroke="#7a4a36" stroke-width="4"/>`,
    `<path d="M186 353 Q194 360 202 353 M222 353 Q230 360 238 353" fill="none" stroke="#3a2430" stroke-width="3.6" stroke-linecap="round"/>`,
    `<path d="M202 378 Q212 386 224 377" fill="none" stroke="#8a4a3a" stroke-width="4" stroke-linecap="round"/>`,
    // arms to book
    `<path d="M156 462 C144 494 152 520 180 522" fill="none" stroke="#e0747a" stroke-width="34" stroke-linecap="round"/>`,
    `<path d="M268 462 C282 494 274 520 246 522" fill="none" stroke="#d86a72" stroke-width="34" stroke-linecap="round"/>`,
    // open book
    `<g transform="translate(212 514)">` +
    `<path d="M-78 -14 C-50 -26 -22 -22 0 -6 C22 -22 50 -26 78 -14 L72 36 C46 26 22 26 0 40 C-22 26 -46 26 -72 36 Z" fill="#2f6a70"/>` +
    `<path d="M-72 -8 C-46 -20 -20 -16 0 0 L0 32 C-20 20 -44 20 -68 30 Z" fill="#fff6e6"/>` +
    `<path d="M72 -8 C46 -20 20 -16 0 0 L0 32 C20 20 44 20 68 30 Z" fill="#ffe9c8"/>` +
    `<path d="M-62 2 L-14 8 M-62 12 L-16 18 M-62 22 L-30 26 M62 2 L14 8 M62 12 L16 18 M62 22 L32 26" stroke="#b8946a" stroke-width="3" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M42 -6 L52 4 L62 -8 Z" fill="#ef8a7a" opacity="0.75"/>` +
    `</g>`,
    // hands
    `<ellipse cx="150" cy="520" rx="17" ry="13" fill="#f6c8a0"/><ellipse cx="274" cy="520" rx="17" ry="13" fill="#f6c8a0"/>`,
  );

  // Plaid blanket over lap
  s.add(
    `<path d="M128 536 C170 520 258 520 300 538 C318 584 318 640 298 682 C250 702 168 702 118 680 C110 632 112 580 128 536 Z" fill="${s.linAt([[0, "#ffe2b8"], [0.55, "#f6c488"], [1, "#d8945a"]], 112, 520, 318, 700)}"/>`,
    `<path d="M142 560 C188 572 242 572 292 560 M128 604 C180 618 250 618 306 602 M122 650 C176 668 254 666 300 646" fill="none" stroke="#ef8a7a" stroke-width="12" opacity="0.65"/>`,
    `<path d="M176 532 C168 590 164 640 168 692 M254 532 C258 590 262 640 256 692" fill="none" stroke="#3f8a8a" stroke-width="12" opacity="0.55"/>`,
    `<path d="M152 574 C200 586 246 586 286 572 M134 628 C184 644 252 642 300 624" fill="none" stroke="#fff6e6" stroke-width="3.5" opacity="0.7" stroke-dasharray="3 8"/>`,
    `<path d="M118 680 C168 702 250 702 298 682" fill="none" stroke="#b87a4a" stroke-width="12" stroke-linecap="round" stroke-dasharray="4 8"/>`,
    `<path d="M132 684 L128 702 M150 690 L148 708 M170 694 L169 712 M192 696 L192 714 M214 696 L214 714 M236 696 L237 714 M258 694 L260 712 M278 690 L282 708 M294 686 L298 702" stroke="#c98a5a" stroke-width="4" stroke-linecap="round"/>`,
  );

  // SLEEPY DOG on cushion at foot (foreground right-center)
  s.add(`<ellipse cx="366" cy="742" rx="112" ry="26" fill="#16222a" opacity="0.4"/>`);
  s.add(
    `<ellipse cx="366" cy="726" rx="104" ry="42" fill="${s.linAt([[0, "#7ac8c0"], [1, "#2f6a70"]], 262, 690, 470, 764)}"/>`,
    `<ellipse cx="366" cy="726" rx="82" ry="32" fill="none" stroke="#b8ece8" stroke-width="5" opacity="0.5" stroke-dasharray="3 10"/>`,
    // dog body
    `<ellipse cx="372" cy="690" rx="86" ry="50" fill="${s.linAt([[0, "#f0b05e"], [0.6, "#d88a44"], [1, "#b06a34"]], 286, 640, 458, 740)}"/>`,
    `<circle cx="420" cy="700" r="42" fill="#e8a052"/>`,
    `<path d="M444 670 C466 690 462 726 434 740" fill="none" stroke="#b06a34" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    `<ellipse cx="352" cy="724" rx="42" ry="20" fill="#f6d8a8"/>`,
    `<ellipse cx="310" cy="734" rx="20" ry="10" fill="#f6d8a8"/><ellipse cx="344" cy="740" rx="20" ry="10" fill="#f6d8a8"/>`,
    // tail
    `<path d="M448 706 C484 700 500 678 492 656 C480 662 470 680 446 690 Z" fill="#d88a44"/>`,
    // head resting on paws
    `<circle cx="298" cy="678" r="48" fill="#e8a052"/>`,
    `<ellipse cx="282" cy="674" rx="24" ry="20" fill="#f6d8a8"/>`,
    `<ellipse cx="278" cy="682" rx="26" ry="18" fill="#fbe6c0"/>`,
    `<ellipse cx="264" cy="670" rx="10" ry="13" fill="#5a3a2a" transform="rotate(-18 264 670)"/>`,
    // floppy ear
    `<path d="M308 642 C344 644 356 686 336 716 C322 702 312 682 300 664 Z" fill="#b06a34"/>`,
    // closed eyes, nose, smile
    `<path d="M258 676 Q266 684 274 676 M290 678 Q298 686 306 678" fill="none" stroke="#3a2430" stroke-width="4" stroke-linecap="round"/>`,
    `<ellipse cx="246" cy="688" rx="9" ry="6.5" fill="#3a2430"/>`,
    `<path d="M246 694 Q248 700 256 700 M248 698 Q242 704 236 700" fill="none" stroke="#6a3a2a" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="270" cy="696" r="7" fill="#ff9a8a" opacity="0.5"/>`,
    // little sleep bubble
    `<circle cx="232" cy="620" r="7" fill="#bfe6ff" opacity="0.65"/><circle cx="216" cy="600" r="10.5" fill="#bfe6ff" opacity="0.55"/><circle cx="198" cy="574" r="14" fill="#bfe6ff" opacity="0.42"/>`,
  );

  // Side stack of books + tea left bottom
  s.add(
    bookStack(86, 776, 0.92, ["#ef8a7a", "#3f8a94", "#ffd166", "#b9a8f0"], 4, -4),
    teacup(92, 702, 0.62, "#fff6e6", "#ef8a7a", "#c97a3a", "#ef8a7a", false),
  );
  s.add(wisp(86, 660, 56, 10, "#fff6e6", 5.5, 0.55), wisp(98, 654, 38, 7, "#ffe9c8", 4, 0.42));

  // dust motes in lamp light + sparkles
  s.add(dust(1613, 28, [120, 250], [330, 620], 90, ["#ffe6a8", "#fff3cf"], { rMax: 2.4, sparkle: 0.14, oMin: 0.25, oMax: 0.7 }));
  s.add(heart(402, 470, 9, "#ff9fb8", 'opacity="0.8"'), heart(416, 448, 6, "#ffd1c8", 'opacity="0.7"'));
  s.add(sparkle(552, 128, 7, "#fff6d8", 0.8), sparkle(284, 126, 6, "#fff3c0", 0.75), sparkle(492, 616, 6, "#ffe9a8", 0.75));
  s.vignette(0.42, "#0c1420");
}

/* ================================================================== */
/* 162 — Jam Day                                                       */
/* ================================================================== */

export function card162(s: Scene): void {
  // Sunlit kitchen wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#fff0c8"], [0.45, "#ffd998"], [0.8, "#f6b878"], [1, "#d8885a"]])}"/>`);
  for (let i = 0; i < 9; i++) {
    s.add(`<rect x="${i * 70}" y="0" width="34" height="620" fill="#fff8e0" opacity="0.26"/>`);
  }
  // Window upper right
  s.add(s.halo(458, 170, 210, "#fff6c8", 0.8, 0.4));
  s.add(
    `<rect x="350" y="42" width="218" height="246" rx="10" fill="#fff6e6"/>`,
    `<rect x="364" y="56" width="190" height="218" rx="4" fill="${s.lin([[0, "#8fd0ee"], [0.55, "#c8eef4"], [1, "#fff0b8"]])}"/>`,
    `<circle cx="420" cy="112" r="30" fill="#fff6b8" opacity="0.9"/>`,
    cloud(490, 142, 100, "#ffffff", 0.85),
    `<path d="M364 236 C404 214 448 228 486 212 C512 202 536 212 554 206 L554 274 L364 274 Z" fill="#9fd08a" opacity="0.8"/>`,
    `<path d="M458 56 L458 274 M364 166 L554 166" stroke="#fff6e6" stroke-width="9"/>`,
    `<rect x="344" y="44" width="230" height="242" rx="10" fill="none" stroke="#c98a4a" stroke-width="10"/>`,
    // red gingham curtains
    `<path d="M336 36 L384 36 C390 88 376 138 370 184 C362 212 340 218 330 194 Z" fill="#e05a5a"/>`,
    `<path d="M352 36 C356 90 346 142 342 192 M370 36 C374 90 362 142 358 196" stroke="#fff3dc" stroke-width="6" opacity="0.65" fill="none"/>`,
    `<path d="M572 36 L532 36 C524 86 536 132 542 176 C550 204 568 210 580 188 Z" fill="#e05a5a"/>`,
    `<path d="M556 36 C552 88 562 138 568 186 M540 36 C536 88 546 138 548 186" stroke="#fff3dc" stroke-width="6" opacity="0.65" fill="none"/>`,
    `<rect x="322" y="24" width="262" height="12" rx="6" fill="#c98a4a"/>`,
    `<rect x="338" y="288" width="242" height="16" rx="6" fill="#b8783e"/>`,
  );
  // shelf left with finished jam jars
  s.add(
    `<rect x="24" y="166" width="236" height="15" rx="5" fill="#b8783e"/><rect x="24" y="166" width="236" height="5" rx="2.5" fill="#e8b06a"/>`,
    `<path d="M42 180 L52 204 L44 180 Z M242 180 L232 204 L240 180 Z" fill="#8a5630" opacity="0.65"/>`,
  );
  for (const [jx, jw, jh, col, lid] of [[54, 34, 46, "#c92a3a", "#ffd166"], [98, 30, 38, "#e04a4a", "#7ac8c0"], [138, 36, 50, "#a81e36", "#ffd166"], [184, 30, 40, "#e86a4a", "#ef8a9a"], [224, 32, 44, "#b82a44", "#7ac8c0"]] as const) {
    s.add(
      `<g transform="translate(${jx} 166)">` +
      `<rect x="${-jw / 2}" y="${-jh}" width="${jw}" height="${jh}" rx="6" fill="${col}"/>` +
      `<rect x="${-jw / 2}" y="${-jh}" width="${jw}" height="${jh}" rx="6" fill="none" stroke="#6e1424" stroke-width="2" opacity="0.5"/>` +
      `<rect x="${-jw / 2 - 3}" y="${-jh - 9}" width="${jw + 6}" height="12" rx="4" fill="${lid}"/>` +
      `<path d="M${-jw / 2 + 6} ${-jh + 8} L${-jw / 2 + 6} ${-8}" stroke="#fff6e6" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
      `<rect x="${-jw / 2 + 4}" y="${-jh * 0.62}" width="${jw - 8}" height="${jh * 0.34}" rx="3" fill="#fff6e6" opacity="0.9"/>` +
      `<circle cx="0" cy="${-jh * 0.45}" r="${jw * 0.11}" fill="${col}"/>` +
      `</g>`,
    );
  }
  s.add(s.halo(140, 148, 150, "#ff8a6a", 0.22, 0.45));

  // sun shafts
  s.add(lightShaft(s, [[410, 70], [140, 560], [300, 600]], "#fff3b8", 0.34, 12));
  s.add(lightShaft(s, [[520, 80], [320, 570], [470, 600]], "#fff6c8", 0.26, 12));
  s.add(lightShaft(s, [[470, 70], [560, 520], [600, 520]], "#fff3c0", 0.2, 12));

  // GRANDMOTHER (left-center, behind table)
  s.add(
    `<g transform="translate(164 598)">` +
    // body blouse (lavender)
    `<path d="M-88 4 C-96 -78 -76 -138 0 -142 C76 -138 96 -78 88 4 Z" fill="${s.linAt([[0, "#c9b0e0"], [0.55, "#a88ac8"], [1, "#7a5ea8"]], -90, -140, 90, 4)}"/>` +
    // apron bib & straps
    `<path d="M-40 -132 L-48 -66 M38 -132 L48 -66" stroke="#fff6e6" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M-54 -80 C-28 -94 28 -94 54 -80 L62 10 L-62 10 Z" fill="#fff6e6"/>` +
    `<path d="M-50 -74 C-24 -86 24 -86 50 -74" fill="none" stroke="#f0b8a0" stroke-width="4" opacity="0.8"/>` +
    `<path d="M-40 -40 L40 -40 M-42 -14 L42 -14" stroke="#ef8a7a" stroke-width="3" opacity="0.45" stroke-dasharray="5 6"/>` +
    heart(0, -46, 12, "#e05a5a") +
    // left arm resting on table
    `<path d="M-82 -112 C-114 -84 -116 -40 -92 -8" fill="none" stroke="#a88ac8" stroke-width="34" stroke-linecap="round"/>` +
    `<ellipse cx="-88" cy="-4" rx="19" ry="14" fill="#f6c8a0"/>` +
    // right arm holding ladle
    `<path d="M78 -106 C116 -74 128 -22 104 14" fill="none" stroke="#a88ac8" stroke-width="34" stroke-linecap="round"/>` +
    `<ellipse cx="102" cy="20" rx="19" ry="15" fill="#f6c8a0"/>` +
    `<path d="M102 20 L152 82" stroke="#c98a4a" stroke-width="9" stroke-linecap="round"/><ellipse cx="158" cy="92" rx="18" ry="12" fill="#c98a4a" transform="rotate(38 158 92)"/>` +
    // head
    `<circle cx="0" cy="-200" r="48" fill="#f8cfa8"/>` +
    `<circle cx="-46" cy="-198" r="9" ry="12" fill="#e8b088"/><circle cx="46" cy="-198" r="9" ry="12" fill="#e8b088"/>` +
    // silver-lavender hair & bun
    `<circle cx="0" cy="-260" r="24" fill="#d8d0e0"/><path d="M-14 -270 C-4 -280 12 -280 18 -268" fill="none" stroke="#fff6f0" stroke-width="5" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M-48 -206 C-54 -244 -28 -266 0 -266 C28 -266 54 -244 48 -206 C34 -230 16 -238 -2 -238 C-22 -238 -38 -228 -48 -206 Z" fill="#d8d0e0"/>` +
    `<path d="M-38 -226 C-24 -248 8 -256 32 -240" fill="none" stroke="#fff6e6" stroke-width="6" stroke-linecap="round" opacity="0.7"/>` +
    `<path d="M-50 -212 C-56 -232 -46 -250 -34 -256 M50 -212 C56 -232 46 -250 34 -256" fill="none" stroke="#bfb4d0" stroke-width="5" stroke-linecap="round"/>` +
    // glasses
    `<circle cx="-21" cy="-204" r="17" fill="#ffffff" opacity="0.25"/><circle cx="21" cy="-204" r="17" fill="#ffffff" opacity="0.25"/>` +
    `<circle cx="-21" cy="-204" r="17" fill="none" stroke="#8a6a4a" stroke-width="4"/><circle cx="21" cy="-204" r="17" fill="none" stroke="#8a6a4a" stroke-width="4"/><path d="M-4 -204 Q0 -208 4 -204" fill="none" stroke="#8a6a4a" stroke-width="4"/>` +
    `<path d="M-29 -205 Q-21 -198 -13 -205 M13 -205 Q21 -198 29 -205" fill="none" stroke="#3a2430" stroke-width="3.4" stroke-linecap="round"/>` +
    // cheeks, nose, smile
    `<circle cx="-34" cy="-184" r="9" fill="#ff9a8a" opacity="0.5"/><circle cx="34" cy="-184" r="9" fill="#ff9a8a" opacity="0.5"/>` +
    `<ellipse cx="0" cy="-186" rx="8" ry="6" fill="#eaa07a"/>` +
    `<path d="M-16 -170 Q0 -156 16 -170" fill="none" stroke="#8a4a3a" stroke-width="4.5" stroke-linecap="round"/>` +
    `</g>`,
  );

  // CHILD (right, behind table, on stool)
  s.add(
    `<g transform="translate(498 566)">` +
    // stool
    `<rect x="-34" y="60" width="12" height="120" rx="5" fill="#8a5630"/><rect x="22" y="60" width="12" height="120" rx="5" fill="#8a5630"/>` +
    // overalls + yellow shirt
    `<path d="M-56 8 C-62 -50 -46 -86 0 -90 C46 -86 62 -50 56 8 Z" fill="#f6c470"/>` +
    `<path d="M-38 -84 L-34 -48 M34 -84 L34 -48" stroke="#2f8a9a" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M-44 -56 C-20 -68 20 -68 44 -56 L50 12 L-50 12 Z" fill="${s.lin([[0, "#5ab8bc"], [1, "#2f7a8a"]])}"/>` +
    `<circle cx="-24" cy="-44" r="5" fill="#ffd166"/><circle cx="24" cy="-44" r="5" fill="#ffd166"/>` +
    heart(0, -18, 10, "#fff6e6") +
    // arms holding a berry / lid
    `<path d="M-46 -60 C-76 -40 -78 -8 -58 14" fill="none" stroke="#f6c470" stroke-width="28" stroke-linecap="round"/>` +
    `<path d="M46 -60 C78 -44 84 -14 66 10" fill="none" stroke="#f6c470" stroke-width="28" stroke-linecap="round"/>` +
    `<circle cx="-56" cy="18" r="14" fill="#f8cfa8"/><circle cx="64" cy="14" r="14" fill="#f8cfa8"/>` +
    // strawberry in left hand
    `<path d="M-58 22 C-74 18 -78 36 -60 46 C-46 38 -44 24 -58 22 Z" fill="#e43a4a"/><path d="M-64 22 L-58 14 L-52 22 Z" fill="#4f9a5a"/><circle cx="-64" cy="30" r="2" fill="#ffe0a0"/><circle cx="-54" cy="36" r="2" fill="#ffe0a0"/>` +
    // head
    `<circle cx="0" cy="-128" r="40" fill="#f8cfa8"/>` +
    // pigtail buns + ribbons
    `<circle cx="-44" cy="-148" r="20" fill="#8a5636"/><circle cx="44" cy="-148" r="20" fill="#8a5636"/>` +
    `<path d="M-58 -160 L-46 -166 L-42 -152 Z M58 -160 L46 -166 L42 -152 Z" fill="#ef6f6c"/>` +
    `<path d="M-38 -138 C-34 -166 -14 -174 0 -174 C14 -174 34 -166 38 -138 C22 -150 10 -152 0 -152 C-10 -152 -22 -150 -38 -138 Z" fill="#8a5636"/>` +
    `<path d="M-34 -136 C-22 -150 -8 -152 0 -152" fill="none" stroke="#b87a4a" stroke-width="4.5" stroke-linecap="round" opacity="0.6"/>` +
    // face
    `<circle cx="-26" cy="-118" r="4.8" fill="#3a2430"/><circle cx="26" cy="-118" r="4.8" fill="#3a2430"/><circle cx="-27.6" cy="-120" r="1.7" fill="#fff"/><circle cx="24.4" cy="-120" r="1.7" fill="#fff"/>` +
    `<path d="M-34 -130 Q-26 -134 -18 -130 M18 -130 Q26 -134 34 -130" fill="none" stroke="#6a4230" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
    `<circle cx="-28" cy="-108" r="7.5" fill="#ff9a8a" opacity="0.5"/><circle cx="28" cy="-108" r="7.5" fill="#ff9a8a" opacity="0.5"/>` +
    `<path d="M-11 -104 Q0 -92 11 -104 Z" fill="#c94a4a"/><path d="M-8 -102 Q0 -96 8 -102" fill="none" stroke="#fff6e6" stroke-width="2.4"/>` +
    `</g>`,
  );

  // TABLE
  const tbl = s.linAt([[0, "#f0c07a"], [0.35, "#d89a5a"], [0.75, "#b8783e"], [1, "#8a5630"]], 0, 590, 600, 800);
  s.add(
    `<path d="M-10 618 C120 596 480 596 610 618 L610 800 L-10 800 Z" fill="${tbl}"/>`,
    `<path d="M-10 618 C120 596 480 596 610 618" fill="none" stroke="#ffe0a8" stroke-width="7" opacity="0.7"/>`,
    `<path d="M30 690 C170 674 430 674 570 690 M70 756 C200 742 400 742 530 756" fill="none" stroke="#8a5630" stroke-width="3" opacity="0.32"/>`,
    // gingham cloth across left/center
  );
  const clothClip = s.clipRaw(`<path d="M40 650 L436 632 L470 784 L64 800 Z"/>`);
  s.add(`<g clip-path="${clothClip}">`);
  s.add(`<rect x="30" y="620" width="460" height="190" fill="#fff6e6"/>`);
  for (let i = 0; i < 16; i++) {
    s.add(`<rect x="${30 + i * 30}" y="620" width="15" height="190" fill="#e05a5a" opacity="0.5"/>`);
    s.add(`<rect x="30" y="${620 + i * 15}" width="460" height="7.5" fill="#e05a5a" opacity="0.5"/>`);
  }
  s.add(`</g>`);
  s.add(`<path d="M40 650 L436 632 L470 784 L64 800 Z" fill="none" stroke="#c94a4a" stroke-width="3" opacity="0.55"/>`);

  // Copper pot at left-back on table with bubbling jam
  s.add(
    `<ellipse cx="84" cy="618" rx="66" ry="12" fill="#5a2a1e" opacity="0.3"/>`,
    `<path d="M32 548 C30 590 50 618 84 618 C118 618 138 590 136 548 Z" fill="${s.linAt([[0, "#f0a05a"], [0.45, "#c96a3a"], [1, "#8a3a24"]], 32, 548, 136, 618)}"/>`,
    `<path d="M44 566 C44 588 54 604 70 612" fill="none" stroke="#ffe0b0" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M138 562 C160 562 162 592 138 596" fill="none" stroke="#a84e2e" stroke-width="10" stroke-linecap="round"/>`,
    `<ellipse cx="84" cy="548" rx="52" ry="14" fill="#7a3220"/>`,
    `<ellipse cx="84" cy="546" rx="46" ry="11" fill="${s.radAt([[0, "#ff8a5a"], [0.6, "#d92a3a"], [1, "#8a1428"]], 76, 542, 50)}"/>`,
    `<ellipse cx="70" cy="542" rx="14" ry="4" fill="#ffb0a0" opacity="0.65"/>`,
    `<circle cx="96" cy="544" r="6" fill="#ff6a5a" opacity="0.9"/><circle cx="114" cy="548" r="4.5" fill="#ff6a5a" opacity="0.85"/><circle cx="76" cy="550" r="3.6" fill="#ff8a6a" opacity="0.85"/>`,
    // wooden spoon
    `<path d="M108 546 L150 470" stroke="#c98a4a" stroke-width="8" stroke-linecap="round"/><ellipse cx="108" cy="546" rx="12" ry="8" fill="#b8783e" transform="rotate(-30 108 546)"/>`,
  );
  s.add(wisp(84, 524, 80, 15, "#fff6e6", 7, 0.55), wisp(96, 516, 54, 10, "#ffe9d0", 5, 0.4));

  // HERO JAR being filled (center foreground)
  const hx = 330, hy = 748;
  s.add(s.halo(hx, hy - 60, 130, "#ff8a7a", 0.35, 0.42));
  s.add(
    `<ellipse cx="${hx}" cy="${hy + 4}" rx="68" ry="14" fill="#5a2a1e" opacity="0.32"/>`,
    // jar glass body
    `<path d="M${hx - 54} ${hy - 140} L${hx + 54} ${hy - 140} C${hx + 58} ${hy - 96} ${hx + 62} ${hy - 30} ${hx + 50} ${hy - 4} C${hx + 20} ${hy + 8} ${hx - 20} ${hy + 8} ${hx - 50} ${hy - 4} C${hx - 62} ${hy - 30} ${hx - 58} ${hy - 96} ${hx - 54} ${hy - 140} Z" fill="#ffe6e0" opacity="0.55"/>`,
    // jam inside (filling up to -106)
    `<path d="M${hx - 52} ${hy - 106} C${hx - 40} ${hy - 114} ${hx + 40} ${hy - 114} ${hx + 52} ${hy - 106} C${hx + 56} ${hy - 74} ${hx + 56} ${hy - 28} ${hx + 46} ${hy - 8} C${hx + 18} ${hy + 2} ${hx - 18} ${hy + 2} ${hx - 46} ${hy - 8} C${hx - 56} ${hy - 28} ${hx - 56} ${hy - 74} ${hx - 52} ${hy - 106} Z" fill="${s.linAt([[0, "#f0544e"], [0.45, "#cc243e"], [1, "#8a122e"]], hx - 50, hy - 110, hx + 50, hy)}"/>`,
    `<ellipse cx="${hx}" cy="${hy - 108}" rx="46" ry="9" fill="#ff6a5a" opacity="0.85"/>`,
    // berries & bubbles suspended in jam
    `<circle cx="${hx - 22}" cy="${hy - 62}" r="10" fill="#a81e36"/><circle cx="${hx - 25}" cy="${hy - 65}" r="3" fill="#ffb0a0" opacity="0.7"/>`,
    `<circle cx="${hx + 18}" cy="${hy - 44}" r="9" fill="#b82440"/><circle cx="${hx + 15}" cy="${hy - 47}" r="2.6" fill="#ffb0a0" opacity="0.7"/>`,
    `<circle cx="${hx - 6}" cy="${hy - 28}" r="6" fill="#f0544e" opacity="0.8"/>`,
    // glass highlights & rim
    `<path d="M${hx - 42} ${hy - 124} C${hx - 46} ${hy - 86} ${hx - 44} ${hy - 40} ${hx - 38} ${hy - 16}" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.58"/>`,
    `<path d="M${hx + 40} ${hy - 100} C${hx + 44} ${hy - 74} ${hx + 42} ${hy - 48} ${hx + 38} ${hy - 30}" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.4"/>`,
    `<ellipse cx="${hx}" cy="${hy - 140}" rx="56" ry="12" fill="#ffe6e0" opacity="0.75"/>`,
    `<ellipse cx="${hx}" cy="${hy - 140}" rx="56" ry="12" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.75"/>`,
    `<ellipse cx="${hx}" cy="${hy - 142}" rx="50" ry="9" fill="#a81e36" opacity="0.55"/>`,
    // blank label with berry icon
    `<rect x="${hx - 28}" y="${hy - 88}" width="56" height="42" rx="5" fill="#fff6e6" stroke="#e0b888" stroke-width="2"/>` +
    `<circle cx="${hx}" cy="${hy - 70}" r="10" fill="#d92a44"/><circle cx="${hx - 3}" cy="${hy - 73}" r="3" fill="#ffb0a0" opacity="0.7"/><path d="M${hx - 8} ${hy - 80} L${hx} ${hy - 86} L${hx + 8} ${hy - 80} Z" fill="#4f9a5a"/>` +
    `<path d="M${hx - 16} ${hy - 54} L${hx + 16} ${hy - 54}" stroke="#d92a44" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`,
  );
  // jam stream from ladle into hero jar
  s.add(
    `<path d="M268 614 C286 644 310 640 326 646" fill="none" stroke="#d92a44" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M270 616 C288 640 308 638 324 644" fill="none" stroke="#ff8a6a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    `<ellipse cx="330" cy="648" rx="20" ry="5" fill="#ff6a5a" opacity="0.8"/>`,
    `<circle cx="304" cy="620" r="4.5" fill="#e03a4a"/><circle cx="318" cy="634" r="3.4" fill="#ff8a6a"/>`,
  );

  // Jar row on the right behind hero
  for (const [jx, jy, jw, jh, col, lid] of [[438, 690, 54, 92, "#c9243c", "#7ac8c0"], [500, 674, 52, 86, "#a81e36", "#ffd166"], [556, 660, 46, 76, "#e04a4a", "#ef8a9a"]] as const) {
    s.add(
      `<g transform="translate(${jx} ${jy})">` +
      `<ellipse cx="0" cy="4" rx="${jw * 0.56}" ry="9" fill="#4a2218" opacity="0.25"/>` +
      `<rect x="${-jw / 2}" y="${-jh}" width="${jw}" height="${jh}" rx="${jw * 0.22}" fill="#ffe6dc" opacity="0.5"/>` +
      `<rect x="${-jw / 2 + 4}" y="${-jh + 12}" width="${jw - 8}" height="${jh - 16}" rx="${jw * 0.18}" fill="${col}"/>` +
      `<ellipse cx="0" cy="${-jh + 14}" rx="${jw / 2 - 4}" ry="5" fill="#ff6a5a" opacity="0.75"/>` +
      `<path d="M${-jw / 2 + 9} ${-jh + 22} L${-jw / 2 + 9} ${-12}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.5"/>` +
      `<rect x="${-jw / 2 - 4}" y="${-jh - 10}" width="${jw + 8}" height="15" rx="5" fill="${lid}"/>` +
      `<path d="M${-jw / 2 - 2} ${-jh - 6} L${jw / 2 + 2} ${-jh - 6}" stroke="#fff6e6" stroke-width="2.5" opacity="0.6" stroke-dasharray="3 4"/>` +
      `<rect x="${-jw * 0.32}" y="${-jh * 0.6}" width="${jw * 0.64}" height="${jh * 0.36}" rx="4" fill="#fff6e6" opacity="0.92"/>` +
      `<circle cx="0" cy="${-jh * 0.42}" r="${jw * 0.12}" fill="${col}"/>` +
      `</g>`,
    );
  }
  // Bowl of strawberries & raspberries front-left
  s.add(
    `<ellipse cx="152" cy="756" rx="86" ry="18" fill="#5a2a1e" opacity="0.3"/>`,
    `<path d="M74 694 C76 738 104 762 152 762 C200 762 228 738 230 694 Z" fill="${s.linAt([[0, "#8fd4d0"], [0.5, "#4aa8b0"], [1, "#2f7a8a"]], 74, 694, 230, 762)}"/>`,
    `<path d="M88 708 C90 736 108 750 130 756" fill="none" stroke="#d8f8f4" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M86 730 C120 742 184 742 218 730" fill="none" stroke="#fff6e6" stroke-width="4" opacity="0.5" stroke-dasharray="6 8"/>`,
    `<ellipse cx="152" cy="694" rx="78" ry="20" fill="#2f6a7a"/>`,
    // berries heap
    ([
      [104, 678, 22, "#e83a4a", "#ff8a7a"], [150, 664, 24, "#d92a44", "#ff9a8a"], [198, 678, 22, "#e04452", "#ff9a8a"],
      [126, 690, 20, "#c92440", "#ff8a7a"], [176, 690, 21, "#e83a4a", "#ffb0a0"], [152, 692, 19, "#b81e3a", "#ff8a8a"],
    ] as const).map(([cx, cy, cr, c, hi]) =>
      `<g><circle cx="${cx}" cy="${cy}" r="${cr}" fill="${c}"/><circle cx="${cx - cr * 0.3}" cy="${cy - cr * 0.3}" r="${cr * 0.3}" fill="${hi}" opacity="0.65"/><path d="M${cx - 8} ${cy - cr + 3} L${cx} ${cy - cr - 6} L${cx + 8} ${cy - cr + 3} Z" fill="#4f9a5a"/><path d="M${cx - 4} ${cy - cr - 2} L${cx + 4} ${cy - cr - 2}" stroke="#3a7a4a" stroke-width="4" stroke-linecap="round"/><circle cx="${cx - 4}" cy="${cy + 1}" r="1.6" fill="#ffe0a0"/><circle cx="${cx + 5}" cy="${cy + 4}" r="1.6" fill="#ffe0a0"/><circle cx="${cx + 1}" cy="${cy - 4}" r="1.4" fill="#ffe0a0"/></g>`,
    ).join(""),
    // raspberries
    ([
      [108, 704, 16, "#c9245a"], [146, 708, 17, "#d9306a"], [190, 706, 16, "#b81e52"],
    ] as const).map(([cx, cy, cr, c]) =>
      `<g><circle cx="${cx}" cy="${cy}" r="${cr}" fill="${c}"/>${[[-0.45, -0.3], [0.1, -0.5], [0.5, -0.1], [-0.2, 0.2], [0.3, 0.4], [-0.5, 0.3]].map(([dx, dy]) => `<circle cx="${cx + dx * cr}" cy="${cy + dy * cr}" r="${cr * 0.28}" fill="#f06a8a" opacity="0.6"/>`).join("")}</g>`,
    ).join(""),
  );

  // Wooden spoon, spilled berries, extra cloth right foreground
  s.add(
    `<path d="M392 772 L486 742" stroke="#c98a4a" stroke-width="10" stroke-linecap="round"/>`,
    `<ellipse cx="498" cy="738" rx="24" ry="15" fill="#d89a5a" transform="rotate(-18 498 738)"/><ellipse cx="498" cy="736" rx="16" ry="9" fill="#a86a3a" transform="rotate(-18 498 736)"/>`,
    `<circle cx="524" cy="770" r="11" fill="#d92a44"/><circle cx="521" cy="767" r="3.4" fill="#ffb0a0" opacity="0.7"/><path d="M516 760 L524 754 L532 760 Z" fill="#4f9a5a"/>`,
    `<circle cx="552" cy="784" r="9" fill="#e83a4a"/><circle cx="550" cy="782" r="2.8" fill="#ffb0a0" opacity="0.7"/>`,
    `<ellipse cx="286" cy="778" rx="34" ry="12" fill="#d92a44" opacity="0.5"/><ellipse cx="280" cy="774" rx="16" ry="5" fill="#ff9a8a" opacity="0.6"/>`,
  );
  // Blank cooking jars on table back-center
  s.add(
    `<g transform="translate(244 624)"><rect x="-26" y="-64" width="52" height="64" rx="10" fill="#ffece8" opacity="0.6"/><ellipse cx="0" cy="-64" rx="26" ry="7" fill="#ffffff" opacity="0.5"/><path d="M-16 -56 L-16 -10" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.6"/></g>`,
    `<g transform="translate(204 632)"><rect x="-22" y="-52" width="44" height="52" rx="9" fill="#ffece8" opacity="0.55"/><ellipse cx="0" cy="-52" rx="22" ry="6" fill="#ffffff" opacity="0.5"/><path d="M-13 -44 L-13 -10" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity="0.6"/></g>`,
  );

  // sparkles, hearts, sun dust
  s.add(dust(1621, 26, [60, 100], [380, 520], 120, ["#fff6c8", "#ffe6a0", "#fff"], { rMax: 2.6, sparkle: 0.2, oMin: 0.25, oMax: 0.7 }));
  s.add(sparkle(566, 322, 8, "#fff6d0", 0.85), sparkle(42, 352, 7, "#fff6e0", 0.8), sparkle(342, 156, 7, "#fffbe8", 0.85));
  s.add(heart(392, 556, 9, "#ff8a8a", 'opacity="0.75"'), heart(408, 534, 6, "#ffd1c8", 'opacity="0.7"'));
  s.vignette(0.32, "#4a1a10");
}

/* ================================================================== */
/* 163 — Greenhouse Breakfast                                          */
/* ================================================================== */

export function card163(s: Scene): void {
  // Soft morning sky seen through glass
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#cfe9dc"], [0.4, "#e6f3d8"], [0.75, "#f8ecc4"], [1, "#f0d4a0"]])}"/>`);
  // blurred garden foliage outside
  for (const [fx, fy, fr, fc, fo] of [[64, 560, 118, "#4f9a6a", 0.55], [170, 500, 86, "#7cc47a", 0.5], [506, 520, 124, "#3f8a5c", 0.55], [410, 560, 82, "#8fd48a", 0.42], [280, 590, 100, "#6ab87a", 0.32], [560, 330, 80, "#5aa86a", 0.3]] as const) {
    s.add(`<circle cx="${fx}" cy="${fy}" r="${fr}" fill="${fc}" opacity="${fo}" filter="${s.blur(9)}"/>`);
  }
  // morning sun
  s.add(s.halo(436, 130, 215, "#fff4b8", 0.85, 0.36));
  s.add(`<circle cx="436" cy="126" r="48" fill="#fff6c8"/>`, `<circle cx="436" cy="126" r="66" fill="#fff3b0" opacity="0.32"/>`);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.2;
    s.add(`<line x1="${f(436 + Math.cos(a) * 70)}" y1="${f(126 + Math.sin(a) * 70)}" x2="${f(436 + Math.cos(a) * 94)}" y2="${f(126 + Math.sin(a) * 94)}" stroke="#fff6c8" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`);
  }

  // Greenhouse glass panes
  const glassWash = s.lin([[0, "#e8fbee", 0.3], [0.5, "#d8f4ee", 0.16], [1, "#fff3c8", 0.24]]);
  s.add(
    `<path d="M30 170 L300 30 L570 170 L570 640 L30 640 Z" fill="${glassWash}"/>`,
    // reflections on panes
    `<path d="M70 560 L170 200 M120 600 L230 240 M330 590 L430 230 M400 600 L500 260 M480 590 L540 330" stroke="#ffffff" stroke-width="10" opacity="0.2" stroke-linecap="round"/>`,
  );
  // greenhouse frame (deep green iron)
  const fr = "#3c6a5a", frL = "#6a9c86";
  s.add(
    `<path d="M30 640 L30 170 L300 30 L570 170 L570 640" fill="none" stroke="${fr}" stroke-width="16"/>`,
    `<path d="M30 640 L30 170 L300 30 L570 170" fill="none" stroke="${frL}" stroke-width="4" opacity="0.7"/>`,
    `<path d="M150 170 L150 640 M270 170 L270 640 M330 170 L330 640 M450 170 L450 640" stroke="${fr}" stroke-width="10"/>`,
    `<path d="M150 170 L150 640 M270 170 L270 640 M330 170 L330 640 M450 170 L450 640" stroke="${frL}" stroke-width="2.4" opacity="0.55"/>`,
    `<path d="M30 300 L570 300 M30 446 L570 446 M30 574 L570 574" stroke="${fr}" stroke-width="9"/>`,
    `<path d="M30 300 L570 300 M30 446 L570 446 M30 574 L570 574" stroke="${frL}" stroke-width="2.2" opacity="0.55"/>`,
    // gable cross-bars
    `<path d="M150 170 L330 106 M450 170 L270 106 M300 30 L300 170" stroke="${fr}" stroke-width="8"/>`,
    // little iron rosette at apex
    `<circle cx="300" cy="48" r="15" fill="${fr}"/><circle cx="300" cy="48" r="8" fill="#ffe6a8"/>`,
  );
  // glass glints & droplets
  for (const [gx, gy, gr] of [[86, 246, 4], [196, 360, 3], [238, 210, 3.4], [394, 240, 4], [486, 356, 3], [512, 500, 3.6], [112, 498, 3.4], [372, 494, 3]] as const) {
    s.add(`<circle cx="${gx}" cy="${gy}" r="${gr}" fill="#ffffff" opacity="0.55"/><path d="M${gx - gr} ${gy} Q${gx} ${gy + gr * 2} ${gx + gr} ${gy}" fill="none" stroke="#fff" stroke-width="1.6" opacity="0.5"/>`);
  }

  // Tile floor
  s.add(`<rect x="0" y="640" width="600" height="160" fill="${s.lin([[0, "#e8b888"], [0.5, "#d8946a"], [1, "#a85e44"]])}"/>`);
  for (const ty of [668, 702, 744, 792]) {
    s.add(`<path d="M0 ${ty} L600 ${ty}" stroke="#fff0d8" stroke-width="4" opacity="0.5"/>`);
  }
  for (let i = -5; i <= 11; i++) {
    s.add(`<path d="M${300 + i * 34} 640 L${300 + i * 108} 800" stroke="#fff0d8" stroke-width="4" opacity="0.42"/>`);
  }
  s.add(`<rect x="0" y="640" width="600" height="12" fill="#3c6a5a" opacity="0.5"/>`);

  // Hanging baskets
  for (const [bx, by, seed, flowers] of [[82, 98, 1631, true], [528, 86, 1632, false]] as const) {
    s.add(
      `<path d="M${bx - 26} ${by - 44} L${bx} 0 M${bx + 26} ${by - 44} L${bx} 0 M${bx} ${by - 44} L${bx} 0" stroke="#7a6a4a" stroke-width="3" opacity="0.75"/>`,
      `<path d="M${bx - 44} ${by - 14} C${bx - 36} ${by + 20} ${bx + 36} ${by + 20} ${bx + 44} ${by - 14} Z" fill="#a86a3a"/>`,
      `<path d="M${bx - 44} ${by - 14} Q${bx} ${by - 2} ${bx + 44} ${by - 14}" fill="none" stroke="#7a4a2a" stroke-width="6"/>`,
      `<ellipse cx="${bx}" cy="${by - 18}" rx="44" ry="12" fill="#3f6a4a"/>`,
      foliageCluster(bx - 20, by - 26, 26, ["#3f8a5a", "#5aaa6a", "#7cc47a"], seed, 8),
      foliageCluster(bx + 22, by - 26, 26, ["#4f9a6a", "#6ab87a", "#8fd48a"], seed + 1, 8),
    );
    // trailing vines
    for (const [dx, len, lean] of [[-30, 150, -14], [-10, 190, 6], [18, 160, 20], [36, 120, 30]] as const) {
      const ex = bx + dx + lean, ey = by + len;
      s.add(`<path d="M${bx + dx} ${by - 8} C${bx + dx - 12} ${by + len * 0.4} ${bx + dx + lean + 8} ${by + len * 0.7} ${ex} ${ey}" fill="none" stroke="#3f8a5a" stroke-width="4" stroke-linecap="round"/>`);
      for (let k = 1; k <= 4; k++) {
        const t = k / 5;
        const px = bx + dx + (ex - bx - dx) * t + Math.sin(t * 3) * 6;
        const py = by - 8 + (ey - by + 8) * t;
        s.add(leaf(px, py, 22, k % 2 ? 28 : 152, k % 2 ? "#5aaa6a" : "#3f8a5a", "#a8e6b0"));
      }
    }
    if (flowers) {
      s.add(flowerHead(bx - 18, by - 34, 11, "#ff9fb8", "#ffe08a", 6, 10), flowerHead(bx + 16, by - 40, 12, "#fff6e6", "#ffd166", 6, -8), flowerHead(bx + 34, by - 26, 9, "#ffb3c8", "#ffe08a", 5, 16));
    } else {
      s.add(flowerHead(bx - 24, by - 32, 10, "#ffd166", "#e8843a", 6, 0), flowerHead(bx + 10, by - 38, 11, "#ff9fb8", "#ffe08a", 6, 14), flowerHead(bx + 32, by - 28, 9, "#fff6e6", "#ffd166", 6, -12));
    }
  }

  // Wrought-iron chairs behind table
  for (const dir of [-1, 1] as const) {
    const cx0 = 300 + dir * 220;
    s.add(
      `<g transform="translate(${cx0} 620) scale(${dir} 1)" fill="none" stroke="#324a44" stroke-width="7" stroke-linecap="round">` +
      `<path d="M0 0 L0 -190 M0 -190 C-34 -196 -42 -152 -8 -146 C22 -142 26 -176 0 -172"/>` +
      `<path d="M0 -186 C34 -180 36 -128 2 -120" stroke-width="5"/>` +
      `<path d="M0 -110 L0 -8 M-30 4 L0 -10 L30 4"/>` +
      `<circle cx="0" cy="-204" r="7" fill="#324a44" stroke="none"/>` +
      `</g>`,
    );
  }

  // Woven oval rug under table
  s.add(`<ellipse cx="300" cy="748" rx="224" ry="46" fill="#26443e" opacity="0.4"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="220" ry="44" fill="#e8d8b0"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="190" ry="35" fill="none" stroke="#3f8a7a" stroke-width="8" opacity="0.7"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="152" ry="26" fill="none" stroke="#c9744a" stroke-width="6" stroke-dasharray="14 10" opacity="0.7"/>`);

  // TABLE (wrought iron + cream cloth)
  s.add(
    `<path d="M300 604 L300 726" stroke="#324a44" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M300 724 C270 742 232 748 206 758 M300 724 C330 742 368 748 394 758 M300 724 C298 744 296 760 298 774" fill="none" stroke="#324a44" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M300 610 L300 716" stroke="#6a8a80" stroke-width="3.5" stroke-linecap="round" opacity="0.7"/>`,
    // cloth edge scallops underneath
    ...Array.from({ length: 25 }, (_, i) => {
      const a = Math.PI * (0.06 + (i / 24) * 0.88);
      return `<circle cx="${f(300 + Math.cos(a) * 202)}" cy="${f(566 + Math.sin(a) * 58 + 8)}" r="10" fill="#fff6e6"/>`;
    }),
    `<ellipse cx="300" cy="580" rx="208" ry="60" fill="#d8b894" opacity="0.55"/>`,
    `<ellipse cx="300" cy="564" rx="208" ry="60" fill="${s.lin([[0, "#fffdf4"], [0.6, "#fff3dc"], [1, "#f0d8b8"]])}"/>`,
    `<ellipse cx="300" cy="564" rx="176" ry="48" fill="none" stroke="#7ac8b8" stroke-width="4" opacity="0.6" stroke-dasharray="2 12"/>`,
    `<ellipse cx="270" cy="550" rx="90" ry="24" fill="#ffffff" opacity="0.55"/>`,
  );

  // Table setting: jam jar
  s.add(
    `<g transform="translate(130 560)">` +
    `<ellipse cx="0" cy="4" rx="24" ry="7" fill="#b8946a" opacity="0.4"/>` +
    `<rect x="-18" y="-48" width="36" height="48" rx="8" fill="#ffe6dc" opacity="0.65"/>` +
    `<rect x="-14" y="-38" width="28" height="32" rx="6" fill="#e04a4a"/>` +
    `<path d="M-9 -32 L-9 -12" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
    `<rect x="-21" y="-56" width="42" height="12" rx="4" fill="#ffd166"/>` +
    `<rect x="-11" y="-30" width="22" height="16" rx="3" fill="#fff6e6" opacity="0.92"/><circle cx="0" cy="-22" r="4.5" fill="#e04a4a"/>` +
    `</g>`,
  );
  // Plate with toast
  s.add(
    `<ellipse cx="206" cy="560" rx="62" ry="20" fill="#d8c0a0"/>`,
    `<ellipse cx="206" cy="554" rx="62" ry="20" fill="#fffdf6"/>`,
    `<ellipse cx="206" cy="554" rx="44" ry="13" fill="none" stroke="#7ac8b8" stroke-width="4" opacity="0.7"/>`,
    // toast 1
    `<g transform="translate(186 532) rotate(-6)"><path d="M-26 -18 C-26 -30 26 -30 26 -18 L28 15 L-28 15 Z" fill="#d89a4a"/><path d="M-21 -14 C-21 -23 21 -23 21 -14 L22 11 L-22 11 Z" fill="#f6d488"/><ellipse cx="0" cy="-1" rx="12" ry="7" fill="#ffe6a0" opacity="0.7"/><path d="M-10 -6 C-4 -10 4 -10 10 -6" stroke="#c9843a" stroke-width="2.4" fill="none" opacity="0.6"/></g>`,
    // toast 2 leaning
    `<g transform="translate(230 524) rotate(12)"><path d="M-24 -20 C-24 -32 24 -32 24 -20 L26 15 L-26 15 Z" fill="#c98a3e"/><path d="M-19 -16 C-19 -25 19 -25 19 -16 L20 11 L-20 11 Z" fill="#f6cc78"/><rect x="-11" y="-8" width="22" height="15" rx="4" fill="#ffe37a"/><path d="M-7 -1 L7 -1" stroke="#e8b83a" stroke-width="2.4" opacity="0.7"/></g>`,
    // butter pat on top
    `<g transform="translate(224 500) rotate(8)"><rect x="-11" y="-8" width="22" height="15" rx="3" fill="#fff2a0"/><rect x="-11" y="-8" width="22" height="5" rx="2.5" fill="#fffbd0"/></g>`,
  );
  // Teacup center with steam
  s.add(teacup(298, 546, 0.86, "#fff6e6", "#3f9a8a", "#c97a3a", "#3f9a8a", false));
  s.add(wisp(294, 500, 90, 15, "#fffdf4", 6.5, 0.58), wisp(308, 494, 62, 10, "#fff3dc", 5, 0.42));
  // Bowl of oranges
  s.add(
    `<ellipse cx="384" cy="566" rx="56" ry="15" fill="#b8946a" opacity="0.35"/>`,
    `<path d="M330 534 C332 558 352 572 384 572 C416 572 436 558 438 534 Z" fill="${s.linAt([[0, "#8fd8d0"], [1, "#2f8a8a"]], 330, 534, 438, 572)}"/>`,
    `<path d="M338 542 C340 556 352 564 366 568" fill="none" stroke="#d8f8f4" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
    `<ellipse cx="384" cy="534" rx="54" ry="15" fill="#267078"/>`,
    `<circle cx="364" cy="520" r="24" fill="#ffa23c"/><circle cx="392" cy="512" r="25" fill="#ffb24a"/><circle cx="410" cy="528" r="22" fill="#f6922a"/>`,
    `<circle cx="357" cy="512" r="7" fill="#ffd08a" opacity="0.65"/><circle cx="384" cy="503" r="7" fill="#ffd898" opacity="0.65"/>`,
    leaf(384, 490, 22, -24, "#4f9a5a", "#a8e6b0"), leaf(384, 490, 18, -150, "#3f8a5a", "#a8e6b0"), `<circle cx="384" cy="488" r="4" fill="#7a4a2a"/>`,
  );
  // Glass of orange juice
  s.add(
    `<g transform="translate(474 552)">` +
    `<ellipse cx="0" cy="2" rx="24" ry="7" fill="#b8946a" opacity="0.4"/>` +
    `<path d="M-18 -54 L18 -54 L14 0 L-14 0 Z" fill="#e8fbff" opacity="0.55"/>` +
    `<path d="M-16 -40 L16 -40 L12 -3 L-12 -3 Z" fill="#ffb03a"/>` +
    `<ellipse cx="0" cy="-40" rx="16" ry="5" fill="#ffd06a"/>` +
    `<path d="M-12 -48 L-10 -8" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M4 -54 L12 -78" stroke="#ef6f6c" stroke-width="4.5" stroke-linecap="round"/>` +
    `<path d="M-18 -54 L18 -54" stroke="#ffffff" stroke-width="3" opacity="0.8"/>` +
    `</g>`,
  );
  // Small flower vase
  s.add(
    `<g transform="translate(270 552)"><path d="M-12 -30 L12 -30 L8 0 L-8 0 Z" fill="#f0a05a"/></g>`,
    `<path d="M270 522 C268 500 280 490 282 476" fill="none" stroke="#4f9a5a" stroke-width="4"/>`,
    leaf(274, 502, 18, -150, "#5aaa6a", "#a8e6b0"),
    flowerHead(282, 472, 12, "#ff9fb8", "#ffe08a", 6, 12),
  );

  // Foreground potted fern (bottom-left)
  s.add(
    `<ellipse cx="76" cy="788" rx="86" ry="16" fill="#3a2418" opacity="0.35"/>`,
    `<path d="M18 700 L134 700 L112 790 L40 790 Z" fill="${s.linAt([[0, "#e8905a"], [0.6, "#c96a42"], [1, "#8a4430"]], 18, 700, 134, 790)}"/>`,
    `<rect x="10" y="686" width="132" height="26" rx="10" fill="#e89862"/>`,
    `<path d="M26 720 C26 760 40 778 56 784" fill="none" stroke="#ffc0a0" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`,
    frond(64, 690, 152, -150, "#2f7a52", "#6ab87a", 6),
    frond(76, 686, 178, -118, "#3f8a5a", "#8fd48a", 7),
    frond(84, 684, 160, -84, "#2f7a52", "#7cc47a", 7),
    frond(92, 686, 150, -52, "#3f8a5a", "#8fd48a", 6),
    frond(100, 690, 128, -22, "#4f9a6a", "#a8e6b0", 6),
    frond(58, 690, 110, -168, "#4f9a6a", "#a8e6b0", 5),
  );
  // Right foreground plant pot
  s.add(
    `<ellipse cx="552" cy="790" rx="62" ry="14" fill="#3a2418" opacity="0.35"/>`,
    `<path d="M510 704 L594 704 L578 790 L526 790 Z" fill="${s.linAt([[0, "#f0a06a"], [0.6, "#d47a4e"], [1, "#964c36"]], 510, 704, 594, 790)}"/>`,
    `<rect x="502" y="690" width="100" height="24" rx="9" fill="#f2a874"/>`,
    `<path d="M516 724 C518 756 528 774 540 782" fill="none" stroke="#ffc8a8" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`,
    // big leaves
    `<path d="M552 700 C548 640 536 600 518 566" fill="none" stroke="#3f7a52" stroke-width="6" stroke-linecap="round"/>`,
    leaf(548, 662, 62, -150, "#2f8a5a", "#7cc47a"), leaf(540, 628, 58, -36, "#3f9a6a", "#8fd48a"),
    `<path d="M556 700 C566 640 588 606 606 580" fill="none" stroke="#3f7a52" stroke-width="6" stroke-linecap="round"/>`,
    leaf(574, 650, 56, -40, "#3f9a6a", "#8fd48a"), leaf(584, 620, 52, -146, "#2f8a5a", "#7cc47a"),
    `<path d="M554 700 C554 660 556 628 552 596" fill="none" stroke="#3f7a52" stroke-width="6" stroke-linecap="round"/>`,
    leaf(554, 640, 64, -86, "#349260", "#8fd48a"), leaf(552, 612, 50, -96, "#48a870", "#a8e6b0"),
  );
  // Watering can on floor (right-center)
  s.add(
    `<g transform="translate(456 762)">` +
    `<ellipse cx="0" cy="20" rx="50" ry="10" fill="#3a2418" opacity="0.3"/>` +
    `<path d="M-36 -38 L30 -38 L34 10 C20 22 -22 22 -34 10 Z" fill="${s.linAt([[0, "#8fd8d0"], [0.6, "#4aa8a8"], [1, "#2a7880"]], -36, -38, 34, 20)}"/>` +
    `<path d="M-24 -30 C-26 -14 -22 0 -12 8" fill="none" stroke="#d8f8f4" stroke-width="5" stroke-linecap="round" opacity="0.6"/>` +
    `<path d="M32 -30 C64 -34 78 -56 88 -70 L98 -60 C86 -40 66 -12 32 -8 Z" fill="#3f9a9a"/>` +
    `<ellipse cx="94" cy="-66" rx="13" ry="9" fill="#7ac8c0" transform="rotate(-38 94 -66)"/>` +
    `<path d="M-30 -38 C-26 -64 16 -64 22 -38" fill="none" stroke="#2a7880" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M-20 -28 C0 -22 14 -22 22 -28" fill="none" stroke="#fff6e6" stroke-width="4" opacity="0.55" stroke-linecap="round"/>` +
    `</g>`,
  );
  // tiny butterfly by flowers
  s.add(
    `<g transform="translate(148 336) rotate(-14)"><ellipse cx="-9" cy="-5" rx="11" ry="8" fill="#ffb3c8" opacity="0.9" transform="rotate(-24 -9 -5)"/><ellipse cx="9" cy="-5" rx="11" ry="8" fill="#ffd166" opacity="0.9" transform="rotate(24 9 -5)"/><ellipse cx="-7" cy="5" rx="7" ry="5" fill="#ff9fb8" opacity="0.85"/><ellipse cx="7" cy="5" rx="7" ry="5" fill="#ffb347" opacity="0.85"/><rect x="-1.5" y="-8" width="3" height="16" rx="1.5" fill="#4a3030"/></g>`,
  );

  // Sun shafts, dust, sparkles
  s.add(lightShaft(s, [[430, 140], [70, 600], [250, 620]], "#fff6c8", 0.36, 14));
  s.add(lightShaft(s, [[446, 150], [330, 620], [500, 630]], "#fff3b8", 0.28, 14));
  s.add(dust(1633, 34, [180, 170], [430, 580], 130, ["#fff6c8", "#fffbe8", "#d8f8e0"], { rMax: 2.8, sparkle: 0.22, oMin: 0.3, oMax: 0.85 }));
  s.add(sparkle(560, 200, 8, "#fffbe8", 0.85), sparkle(36, 300, 7, "#fff6d8", 0.8), sparkle(300, 300, 6, "#ffffff", 0.75), sparkle(206, 430, 6, "#fff6e0", 0.8));
  s.vignette(0.3, "#123024");
}

/* ================================================================== */
/* 164 — Rain Boots by the Door                                        */
/* ================================================================== */

export function card164(s: Scene): void {
  // Entryway wall (sage) + floor
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#b8d2cc"], [0.45, "#9bbab8"], [0.8, "#7a9c9e"], [1, "#5e7e86"]])}"/>`);
  // beadboard lines on lower wall
  for (let i = 0; i < 20; i++) {
    s.add(`<rect x="${i * 31}" y="520" width="4" height="160" fill="#5e8286" opacity="0.28"/>`);
  }
  s.add(`<rect x="0" y="514" width="600" height="14" rx="4" fill="#fff3dc" opacity="0.75"/>`);
  // floor
  s.add(`<rect x="0" y="664" width="600" height="136" fill="${s.lin([[0, "#c98a5a"], [0.5, "#a86a44"], [1, "#6e412c"]])}"/>`);
  for (const fy of [700, 744, 786]) {
    s.add(`<path d="M0 ${fy} L600 ${fy}" stroke="#5a3424" stroke-width="4" opacity="0.45"/>`);
  }
  for (const [fx, fw] of [[90, 8], [240, 6], [430, 8], [540, 6]] as const) {
    s.add(`<rect x="${fx}" y="668" width="${fw}" height="${132}" fill="#5a3424" opacity="0.25"/>`);
  }

  // DOOR (center-right, teal-blue with glass pane)
  const dx = 296, dy = 34, dw = 252, dh = 632;
  s.add(
    // frame
    `<rect x="${dx - 18}" y="${dy - 16}" width="${dw + 36}" height="${dh + 28}" rx="8" fill="#fff3dc"/>`,
    `<rect x="${dx - 10}" y="${dy - 8}" width="${dw + 20}" height="${dh + 16}" rx="5" fill="#e8d4b4"/>`,
    // door slab
    `<rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" rx="4" fill="${s.linAt([[0, "#55909a"], [0.5, "#3f7a88"], [1, "#2c5e70"]], dx, dy, dx + dw, dy + dh)}"/>`,
    // door panels
    `<rect x="${dx + 22}" y="${dy + 330}" width="${dw - 44}" height="122" rx="8" fill="#2f6878"/>`,
    `<rect x="${dx + 30}" y="${dy + 338}" width="${dw - 60}" height="106" rx="5" fill="none" stroke="#7ab8c0" stroke-width="3" opacity="0.55"/>`,
    `<rect x="${dx + 22}" y="${dy + 474}" width="${dw - 44}" height="128" rx="8" fill="#2f6878"/>`,
    `<rect x="${dx + 30}" y="${dy + 482}" width="${dw - 60}" height="112" rx="5" fill="none" stroke="#7ab8c0" stroke-width="3" opacity="0.55"/>`,
  );
  // Glass pane in door with rainy garden outside
  const paneClip = s.clipRaw(`<path d="M${dx + 34} ${dy + 296} L${dx + 34} ${dy + 150} C${dx + 34} ${dy + 36} ${dx + dw - 34} ${dy + 36} ${dx + dw - 34} ${dy + 150} L${dx + dw - 34} ${dy + 296} Z"/>`);
  s.add(`<g clip-path="${paneClip}">`);
  s.add(`<rect x="${dx + 20}" y="${dy + 20}" width="${dw - 40}" height="300" fill="${s.lin([[0, "#5a7a98"], [0.5, "#7a9cb4"], [1, "#a8c4d0"]])}"/>`);
  s.add(cloud(dx + 100, dy + 104, 120, "#c8dae8", 0.7), cloud(dx + 190, dy + 142, 96, "#b8cfe0", 0.6));
  // hedge & tree outside
  s.add(`<circle cx="${dx + 208}" cy="${dy + 250}" r="56" fill="#3f7a6a" opacity="0.85"/><circle cx="${dx + 176}" cy="${dy + 264}" r="42" fill="#4f8a72" opacity="0.85"/>`);
  s.add(`<path d="M${dx} ${dy + 296} L${dx + dw} ${dy + 296}" stroke="none"/>`);
  s.add(`<path d="M${dx + 24} ${dy + 296} C${dx + 60} ${dy + 276} ${dx + 100} ${dy + 288} ${dx + 132} ${dy + 280} C${dx + 180} ${dy + 270} ${dx + 210} ${dy + 284} ${dx + dw - 24} ${dy + 276} L${dx + dw - 24} ${dy + 296} Z" fill="#3f7a6a"/>`);
  s.add(rainLines(1641, 26, dx + 24, dy + 36, dx + dw - 24, dy + 280, "#d8f0fa", 26, 0.62));
  s.add(rainLines(1642, 12, dx + 24, dy + 36, dx + dw - 24, dy + 280, "#ffffff", 14, 0.5));
  // droplets on pane glass
  for (const [px, py, pr] of [[66, 96, 3.4], [96, 164, 2.6], [130, 72, 2.8], [172, 130, 3.2], [196, 208, 2.6], [58, 226, 3], [152, 246, 2.4]] as const) {
    s.add(`<circle cx="${dx + px}" cy="${dy + py}" r="${pr}" fill="#e8f8ff" opacity="0.65"/><circle cx="${dx + px - pr * 0.3}" cy="${dy + py - pr * 0.2}" r="${pr * 0.35}" fill="#fff" opacity="0.9"/>`);
  }
  s.add(`</g>`);
  s.add(
    `<path d="M${dx + 34} ${dy + 296} L${dx + 34} ${dy + 150} C${dx + 34} ${dy + 36} ${dx + dw - 34} ${dy + 36} ${dx + dw - 34} ${dy + 150} L${dx + dw - 34} ${dy + 296} Z" fill="none" stroke="#fff3dc" stroke-width="12"/>`,
    `<path d="M${dx + 34} ${dy + 296} L${dx + 34} ${dy + 150} C${dx + 34} ${dy + 36} ${dx + dw - 34} ${dy + 36} ${dx + dw - 34} ${dy + 150} L${dx + dw - 34} ${dy + 296} Z" fill="none" stroke="#d8c4a4" stroke-width="3" opacity="0.8"/>`,
    `<path d="M${dx + dw / 2} ${dy + 62} L${dx + dw / 2} ${dy + 296} M${dx + 34} ${dy + 180} L${dx + dw - 34} ${dy + 180}" stroke="#fff3dc" stroke-width="8"/>`,
    // glass shine
    `<path d="M${dx + 62} ${dy + 162} L${dx + 112} ${dy + 86}" stroke="#ffffff" stroke-width="7" opacity="0.25" stroke-linecap="round"/>`,
    // door handle & lock
    `<rect x="${dx + 20}" y="${dy + 366}" width="16" height="46" rx="7" fill="#d8a84a"/>`,
    `<circle cx="${dx + 28}" cy="${dy + 388}" r="14" fill="${s.linAt([[0, "#ffe6a0"], [0.6, "#d8a03a"], [1, "#96641e"]], dx + 14, dy + 374, dx + 42, dy + 402)}"/>`,
    `<circle cx="${dx + 28}" cy="${dy + 388}" r="6" fill="#96641e"/>`,
    `<circle cx="${dx + 28}" cy="${dy + 444}" r="6" fill="#d8a84a"/>`,
    `<rect x="${dx + 21}" y="${dy + 441}" width="14" height="6" rx="3" fill="#3a2a1a"/>`,
  );

  // Door mat
  s.add(
    `<path d="M${dx - 16} 680 L${dx + dw + 14} 680 L${dx + dw + 30} 722 L${dx - 34} 722 Z" fill="#c9744a"/>`,
    `<path d="M${dx - 4} 688 L${dx + dw + 2} 688 L${dx + dw + 14} 714 L${dx - 18} 714 Z" fill="#f0b888"/>`,
    `<path d="M${dx + 8} 696 L${dx + dw - 10} 696 M${dx + 2} 706 L${dx + dw - 2} 706" stroke="#c9744a" stroke-width="4" stroke-dasharray="8 7" opacity="0.75"/>`,
  );

  // Coat hooks rail (left wall)
  s.add(
    `<rect x="26" y="76" width="230" height="24" rx="10" fill="#8a5a3e"/>`,
    `<rect x="26" y="78" width="230" height="6" rx="3" fill="#d89a62" opacity="0.7"/>`,
    `<circle cx="58" cy="100" r="10" fill="#c98a4a"/><circle cx="142" cy="100" r="10" fill="#c98a4a"/><circle cx="232" cy="100" r="10" fill="#c98a4a"/>`,
  );
  // YELLOW RAINCOAT hanging
  s.add(s.halo(136, 260, 190, "#ffe9a0", 0.3, 0.45));
  s.add(
    `<g transform="translate(132 96)">` +
    // hood
    `<path d="M-36 10 C-44 -30 -18 -56 6 -50 C30 -44 42 -16 34 12 Z" fill="#f6c53a"/>` +
    `<path d="M-24 4 C-30 -22 -12 -40 4 -36 C20 -32 28 -12 24 8 Z" fill="#d89a22"/>` +
    `<path d="M-14 2 C-18 -16 -6 -28 4 -26 C14 -24 18 -10 16 4 Z" fill="#a86e1a"/>` +
    // sleeves
    `<path d="M-52 56 C-88 86 -92 150 -74 208 L-42 196 C-52 150 -48 108 -22 86 Z" fill="#f0b832"/>` +
    `<path d="M56 58 C92 88 96 150 76 206 L44 194 C54 150 48 108 24 86 Z" fill="#ffd94a"/>` +
    // body
    `<path d="M-42 24 C-20 10 20 10 42 24 C56 90 58 190 52 268 L-52 268 C-58 190 -56 90 -42 24 Z" fill="${s.linAt([[0, "#ffe066"], [0.5, "#ffd23f"], [1, "#e0a020"]], -54, 20, 54, 268)}"/>` +
    // centre placket & buttons
    `<path d="M0 26 L0 266" stroke="#b8841e" stroke-width="5" opacity="0.7"/>` +
    `<circle cx="0" cy="70" r="8" fill="#fff3c8"/><circle cx="0" cy="118" r="8" fill="#fff3c8"/><circle cx="0" cy="166" r="8" fill="#fff3c8"/><circle cx="0" cy="214" r="8" fill="#fff3c8"/>` +
    // pocket
    `<path d="M-38 196 L-10 196 L-12 234 L-36 234 Z" fill="#f0b832" stroke="#b8841e" stroke-width="3"/>` +
    `<path d="M-36 198 L-12 198" stroke="#fff3c8" stroke-width="4" opacity="0.7"/>` +
    // shine & hood strings
    `<path d="M34 52 C44 110 46 180 44 246" fill="none" stroke="#fff3c8" stroke-width="7" stroke-linecap="round" opacity="0.5"/>` +
    `<path d="M-18 44 C-24 66 -24 82 -22 96 M12 42 C10 64 12 80 16 94" fill="none" stroke="#fff3c8" stroke-width="4.5" stroke-linecap="round"/>` +
    `<circle cx="-22" cy="100" r="6" fill="#fff3c8"/><circle cx="16" cy="98" r="6" fill="#fff3c8"/>` +
    `</g>`,
  );

  // UMBRELLA leaning beside door (closed, yellow)
  s.add(
    `<g transform="translate(250 716) rotate(7)">` +
    `<ellipse cx="0" cy="0" rx="44" ry="9" fill="#3a2418" opacity="0.35"/>` +
    `<path d="M-5 0 L-3 -360 L4 -360 L5 0 Z" fill="#6e4a34"/>` +
    `<path d="M-20 -8 C-24 -110 -16 -220 -8 -320 L8 -320 C16 -220 22 -110 18 -8 C10 2 -12 2 -20 -8 Z" fill="${s.linAt([[0, "#ffe066"], [0.5, "#ffcf3a"], [1, "#d89a22"]], -22, 0, 22, 0)}"/>` +
    `<path d="M-16 -60 C-12 -150 -8 -240 -4 -314 M12 -50 C8 -140 6 -230 4 -310" fill="none" stroke="#b8841e" stroke-width="3.5" opacity="0.45" stroke-linecap="round"/>` +
    `<path d="M-8 -320 C-8 -348 -2 -366 6 -374" fill="none" stroke="#a86e1a" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M6 -374 C16 -386 30 -362 20 -346 C14 -336 4 -342 8 -352" fill="none" stroke="#a86e1a" stroke-width="9" stroke-linecap="round"/>` +
    `<rect x="-20" y="-162" width="40" height="13" rx="5" fill="#fff3dc"/><circle cx="0" cy="-155" r="5" fill="#7ac8c0"/>` +
    `<path d="M-14 -12 C-4 -6 6 -6 14 -12" fill="none" stroke="#fff3c8" stroke-width="4" opacity="0.7" stroke-linecap="round"/>` +
    `</g>`,
  );

  // Puddle + reflection
  s.add(
    `<ellipse cx="220" cy="762" rx="136" ry="24" fill="#5a8a9a" opacity="0.55"/>`,
    `<ellipse cx="218" cy="760" rx="112" ry="17" fill="#8fc0cc" opacity="0.55"/>`,
    `<ellipse cx="168" cy="752" rx="38" ry="7" fill="#d8f4fa" opacity="0.6"/>`,
    `<path d="M282 756 C310 750 336 752 360 758 M108 768 C136 772 162 772 186 768" fill="none" stroke="#e8fbff" stroke-width="3" opacity="0.65" stroke-linecap="round"/>`,
  );

  // RAIN BOOTS (red with cream polka dots) in foreground left
  const boot = (bx: number, by: number, sc: number, rot: number, flip = 1) =>
    `<g transform="translate(${bx} ${by}) rotate(${rot}) scale(${sc * flip} ${sc})">` +
    `<ellipse cx="4" cy="4" rx="52" ry="11" fill="#2a161c" opacity="0.35"/>` +
    // boot shaft
    `<path d="M-30 -128 L18 -128 C20 -84 20 -44 24 -22 L40 -10 C54 -2 52 10 36 10 L-38 10 C-46 8 -46 -4 -34 -12 C-26 -38 -30 -86 -30 -128 Z" fill="${s.linAt([[0, "#ff8a7a"], [0.45, "#e84a4a"], [1, "#b02e3e"]], -36, -128, 42, 10)}"/>` +
    // cuff
    `<path d="M-34 -132 C-34 -146 22 -146 22 -132 L22 -112 C22 -100 -34 -100 -34 -112 Z" fill="#d93a44"/>` +
    `<path d="M-34 -132 C-34 -146 22 -146 22 -132" fill="none" stroke="#ffb0a0" stroke-width="5" opacity="0.65"/>` +
    // pull loops
    `<path d="M-26 -140 C-40 -160 -22 -172 -16 -154 M12 -140 C26 -160 8 -172 2 -154" fill="none" stroke="#c92e3e" stroke-width="7" stroke-linecap="round"/>` +
    // toe cap & sole
    `<path d="M22 6 L48 2 C56 2 58 12 46 14 L22 16 Z" fill="#fff3dc" opacity="0.85"/>` +
    `<path d="M-42 10 C-14 16 26 16 52 10 L52 20 C26 28 -14 28 -42 20 Z" fill="#7a2a34"/>` +
    `<path d="M-30 -100 C-30 -72 -28 -46 -20 -28" fill="none" stroke="#ffc8b8" stroke-width="6" stroke-linecap="round" opacity="0.55"/>` +
    // polka dots
    `<circle cx="-8" cy="-108" r="8" fill="#fff3dc"/><circle cx="10" cy="-86" r="7" fill="#fff3dc"/><circle cx="-14" cy="-76" r="8" fill="#fff3dc"/><circle cx="4" cy="-58" r="7" fill="#fff3dc"/><circle cx="-16" cy="-44" r="7.5" fill="#fff3dc"/><circle cx="8" cy="-30" r="7" fill="#fff3dc"/><circle cx="34" cy="-6" r="7" fill="#fff3dc"/>` +
    `</g>`;
  s.add(boot(128, 776, 0.95, -3, 1));
  s.add(boot(250, 760, 0.99, 3, 1));

  // EAGER PUPPY bottom-right
  s.add(s.halo(438, 690, 150, "#fff3c8", 0.32, 0.45));
  s.add(puppySit(446, 790, 1.22, "#fff1d8", "#d8b488", "#fffaf0", "#c98a52", "#e84a4a", { patch: "#d89a62", tongue: true, wag: true }));
  // little paw leash? add leash hanging from coat hook
  s.add(
    `<path d="M232 104 C216 150 244 186 224 232 C212 268 228 300 236 316" fill="none" stroke="#c95e4a" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M232 104 C218 148 244 184 226 230" fill="none" stroke="#ffb0a0" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 6" opacity="0.8"/>`,
    `<circle cx="236" cy="322" r="13" fill="none" stroke="#d8a84a" stroke-width="6"/>`,
  );

  // Foreground rain streaks outside? none (interior) - add wet footprints & small splash
  s.add(`<path d="M120 792 C128 784 140 784 148 792 M152 794 C160 786 172 786 180 794" fill="none" stroke="#8fc0cc" stroke-width="4" opacity="0.55" stroke-linecap="round"/>`);
  // sparkles / dust
  s.add(dust(1643, 20, [100, 180], [330, 560], 100, ["#fff6d8", "#ffe9b0"], { rMax: 2.6, sparkle: 0.18, oMin: 0.25, oMax: 0.65 }));
  s.add(sparkle(562, 120, 8, "#fffbe8", 0.85), sparkle(40, 372, 7, "#fff6e0", 0.8), sparkle(566, 540, 7, "#fff6d8", 0.75), sparkle(268, 470, 6, "#ffffff", 0.75));
  s.vignette(0.34, "#12242c");
}

/* ================================================================== */
/* 165 — The Blanket Fort                                              */
/* ================================================================== */

export function card165(s: Scene): void {
  // Dusk living room wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#2a2038"], [0.4, "#3e2c50"], [0.75, "#54385e"], [1, "#2a1c2e"]])}"/>`);
  for (let gy = 0; gy < 7; gy++) {
    for (let gx = 0; gx < 6; gx++) {
      s.add(`<g opacity="0.12" transform="translate(${30 + gx * 108 + (gy % 2 ? 54 : 0)} ${50 + gy * 100})"><path d="M0 -8 L8 0 L0 8 L-8 0 Z" fill="#ffcf9a"/></g>`);
    }
  }
  // Night window top-left
  s.add(
    `<rect x="28" y="46" width="118" height="150" rx="10" fill="#6a4a5a"/>`,
    `<rect x="38" y="56" width="98" height="130" rx="4" fill="${s.lin([[0, "#14203e"], [0.6, "#2c4068"], [1, "#4a5a82"]])}"/>`,
    starfield(1651, 12, [42, 60, 132, 150], ["#fff6d8", "#cfe6fa"], { rMax: 1.6, sparkle: 0.25, sparkleR: 4.5 }),
    crescent(106, 92, 18, "#fff0c0", 28, 0.95),
    `<path d="M87 56 L87 186 M38 122 L136 122" stroke="#6a4a5a" stroke-width="7"/>`,
    `<path d="M24 196 L150 196" stroke="#6a4a5a" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M20 44 L56 44 C52 92 44 128 32 160 C24 162 18 154 16 138 Z" fill="#a85a8a"/>`,
    `<path d="M154 44 L120 44 C124 92 132 128 144 160 C152 162 158 154 160 138 Z" fill="#a85a8a"/>`,
  );

  // Floor + rug
  s.add(`<rect x="0" y="654" width="600" height="146" fill="${s.lin([[0, "#3a2434"], [1, "#1c121e"]])}"/>`);
  s.add(`<path d="M0 700 L600 700 M0 748 L600 748" stroke="#201420" stroke-width="3" opacity="0.55"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="286" ry="54" fill="#1a1424"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="260" ry="46" fill="#2f7a7a"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="220" ry="37" fill="#ffd9a8"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="176" ry="28" fill="#c9647a"/>`);
  s.add(`<ellipse cx="300" cy="744" rx="132" ry="20" fill="#fff3dc" opacity="0.9"/>`);

  // Warm lantern glow that spills out of the fort
  s.add(s.halo(300, 520, 300, "#ffb85a", 0.55, 0.42));

  // BACK of fort interior (dark warm)
  s.add(`<path d="M206 672 L300 318 L394 672 Z" fill="${s.radAt([[0, "#ffe6a8"], [0.4, "#ffb85a"], [0.78, "#c96a4a"], [1, "#6a3648"]], 300, 500, 250)}"/>`);

  // Child sitting inside with book & mug
  s.add(
    `<g transform="translate(302 632)">` +
    // cushion under child
    `<ellipse cx="0" cy="10" rx="82" ry="24" fill="#e8847a"/>` +
    `<ellipse cx="0" cy="4" rx="76" ry="20" fill="#ffb09a"/>` +
    `<path d="M-62 2 C-30 -10 30 -10 62 2" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.6" stroke-dasharray="3 8"/>` +
    // crossed legs (teal pajamas)
    `<path d="M-62 -14 C-82 -32 -48 -56 -6 -44 L14 -20 C-14 -4 -44 2 -62 -14 Z" fill="#4a9a9a"/>` +
    `<path d="M62 -14 C82 -32 48 -56 6 -44 L-14 -20 C14 -4 44 2 62 -14 Z" fill="#3f8a8e"/>` +
    `<ellipse cx="-78" cy="-18" rx="16" ry="11" fill="#fff3dc"/><ellipse cx="78" cy="-18" rx="16" ry="11" fill="#fff3dc"/>` +
    // torso sweater (cream)
    `<path d="M-44 -34 C-48 -94 -30 -128 0 -130 C30 -128 48 -94 44 -34 C22 -22 -22 -22 -44 -34 Z" fill="${s.lin([[0, "#fff6e6"], [1, "#f0d0a8"]])}"/>` +
    `<path d="M-34 -78 L34 -78 M-36 -62 L36 -62" stroke="#ef8a7a" stroke-width="6" opacity="0.55"/>` +
    // arms holding open book
    `<path d="M-40 -114 C-70 -96 -70 -62 -42 -52" fill="none" stroke="#fff6e6" stroke-width="26" stroke-linecap="round"/>` +
    `<path d="M40 -114 C70 -96 70 -62 42 -52" fill="none" stroke="#f0d8b8" stroke-width="26" stroke-linecap="round"/>` +
    // open book (teal cover)
    `<g transform="translate(0 -68)">` +
    `<path d="M-52 -10 C-32 -20 -14 -18 0 -6 C14 -18 32 -20 52 -10 L48 26 C30 18 14 18 0 30 C-14 18 -30 18 -48 26 Z" fill="#2f8a8a"/>` +
    `<path d="M-46 -6 C-28 -14 -12 -12 0 0 L0 24 C-12 14 -28 14 -44 22 Z" fill="#fff6e6"/>` +
    `<path d="M46 -6 C28 -14 12 -12 0 0 L0 24 C12 14 28 14 44 22 Z" fill="#ffe9c8"/>` +
    `<path d="M-36 2 L-10 8 M-36 10 L-10 16 M36 2 L10 8 M36 10 L10 16" stroke="#b8946a" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>` +
    `</g>` +
    `<ellipse cx="-50" cy="-50" rx="13" ry="10" fill="#f8cfa8"/><ellipse cx="50" cy="-50" rx="13" ry="10" fill="#f8cfa8"/>` +
    // head
    `<circle cx="0" cy="-164" r="40" fill="#f8cfa8"/>` +
    // cozy nightcap (striped)
    `<path d="M-40 -180 C-38 -220 -10 -232 8 -222 C28 -212 42 -196 50 -172 C34 -184 12 -190 -8 -186 C-22 -184 -32 -180 -40 -178 Z" fill="#ef8a7a"/>` +
    `<path d="M-24 -212 C-16 -202 -12 -190 -12 -182 M2 -226 C6 -210 6 -196 2 -186 M22 -206 C26 -194 30 -182 34 -174" stroke="#fff3dc" stroke-width="5" opacity="0.7" fill="none"/>` +
    `<circle cx="52" cy="-170" r="11" fill="#fff3dc"/>` +
    // hair fringe
    `<path d="M-40 -170 C-34 -196 -12 -206 6 -200 C24 -196 38 -180 40 -164 C26 -178 8 -182 -8 -180 C-20 -178 -32 -172 -40 -170 Z" fill="#6a4230"/>` +
    // face
    `<path d="M-22 -166 Q-14 -158 -6 -166 M6 -166 Q14 -158 22 -166" fill="none" stroke="#3a2430" stroke-width="3.8" stroke-linecap="round"/>` +
    `<circle cx="-26" cy="-152" r="7.5" fill="#ff9a8a" opacity="0.55"/><circle cx="26" cy="-152" r="7.5" fill="#ff9a8a" opacity="0.55"/>` +
    `<path d="M-10 -146 Q0 -136 10 -146 Z" fill="#c94a4a"/><path d="M-6 -144 Q0 -139 6 -144" fill="none" stroke="#fff6e6" stroke-width="2.2"/>` +
    // mug beside knee
    `<g transform="translate(66 -34)"><path d="M-14 -26 L14 -26 L13 0 C6 6 -6 6 -13 0 Z" fill="#fff6e6"/><path d="M13 -20 C28 -22 28 0 12 -2" fill="none" stroke="#fff6e6" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="-26" rx="14" ry="4.5" fill="#8a4a2a"/><path d="M-12 -18 C-4 -14 4 -14 12 -18" stroke="#ef8a7a" stroke-width="4" fill="none"/></g>` +
    wisp(366, 574, 44, 7, "#fff3dc", 4.5, 0.55) +
    `</g>`,
  );
  // Lantern hanging inside from apex
  s.add(
    `<path d="M300 214 L300 360" stroke="#6e5a4a" stroke-width="3" stroke-dasharray="2 7"/>`,
    s.halo(300, 398, 130, "#ffe08a", 0.8, 0.35),
    `<path d="M284 382 L316 382 L322 366 L278 366 Z" fill="#8a4a32"/><path d="M288 382 L312 382 L310 424 L290 424 Z" fill="#ffe6a0" filter="${s.glow(4, 2)}"/>`,
    `<path d="M300 390 C294 398 294 410 300 418 C306 410 306 398 300 390 Z" fill="#fffbe8"/>`,
    `<rect x="286" y="424" width="28" height="8" rx="3" fill="#8a4a32"/>`,
    `<path d="M284 382 L282 428 M316 382 L318 428" stroke="#8a4a32" stroke-width="5" stroke-linecap="round"/>`,
  );

  // FORT — draped blankets forming A-frame
  // top canopy blanket (cream with stitches)
  s.add(
    `<path d="M296 136 C230 144 170 220 120 330 L88 680 C80 700 62 696 48 682 L52 640 C98 470 160 280 240 140 Z" fill="#f6d8a8" opacity="0.9"/>`,
  );
  // Left front blanket (rose with stars & dots)
  const fortL = s.clipRaw(`<path d="M300 148 C214 160 152 256 110 392 C82 482 66 588 56 688 C104 706 150 694 184 664 C216 590 232 476 258 364 C276 300 294 228 300 148 Z"/>`);
  s.add(
    `<path d="M300 148 C214 160 152 256 110 392 C82 482 66 588 56 688 C104 706 150 694 184 664 C216 590 232 476 258 364 C276 300 294 228 300 148 Z" fill="${s.linAt([[0, "#f6a89a"], [0.4, "#e87a86"], [0.8, "#c95a76"], [1, "#9a4262"]], 60, 140, 300, 700)}"/>`,
    `<g clip-path="${fortL}">`,
  );
  // patterns on left blanket
  for (const [sx, sy, sr] of [[130, 360, 14], [190, 260, 12], [96, 480, 13], [150, 560, 15], [220, 420, 12], [100, 620, 12], [206, 618, 14], [252, 300, 10], [170, 660, 11]] as const) {
    s.add(star5(sx, sy, sr, "#ffe9b0", 0.85, -90));
  }
  for (const [dx2, dy2] of [[150, 300], [90, 420], [210, 500], [120, 520], [246, 560], [80, 560], [176, 624], [250, 680], [100, 680], [226, 340]] as const) {
    s.add(`<circle cx="${dx2}" cy="${dy2}" r="5.5" fill="#fff3dc" opacity="0.75"/>`);
  }
  // folds
  s.add(
    `<path d="M260 180 C220 300 160 430 110 660 M206 200 C160 340 112 480 80 672 M150 290 C118 420 90 540 72 684" fill="none" stroke="#8a2e54" stroke-width="9" opacity="0.28" stroke-linecap="round"/>`,
    `<path d="M244 186 C204 306 144 436 96 660 M190 210 C144 350 98 486 68 668" fill="none" stroke="#ffd0c0" stroke-width="4" opacity="0.35" stroke-linecap="round"/>`,
  );
  s.add(`</g>`);
  // Right front blanket (mustard/teal stripes)
  const fortR = s.clipRaw(`<path d="M300 148 C386 160 448 256 490 392 C518 482 534 588 544 688 C496 706 450 694 416 664 C384 590 368 476 342 364 C324 300 306 228 300 148 Z"/>`);
  s.add(
    `<path d="M300 148 C386 160 448 256 490 392 C518 482 534 588 544 688 C496 706 450 694 416 664 C384 590 368 476 342 364 C324 300 306 228 300 148 Z" fill="${s.linAt([[0, "#7ad0c4"], [0.35, "#3f9a9a"], [0.75, "#2f7a7a"], [1, "#1e5660"]], 300, 140, 550, 700)}"/>`,
    `<g clip-path="${fortR}">`,
  );
  for (let i = 0; i < 7; i++) {
    s.add(`<path d="M${330 + i * 6} ${190 + i * 66} C${390 + i * 10} ${230 + i * 66} ${450 + i * 4} ${300 + i * 66} ${550} ${330 + i * 62}" fill="none" stroke="#ffe08a" stroke-width="18" opacity="0.78"/>`);
  }
  for (const [hx, hy] of [[420, 300], [470, 420], [410, 520], [500, 560], [452, 634], [388, 620], [506, 668]] as const) {
    s.add(heart(hx, hy, 10, "#fff3dc", 'opacity="0.72"'));
  }
  s.add(
    `<path d="M340 180 C380 300 440 430 490 660 M394 200 C440 340 488 480 520 672 M450 290 C482 420 510 540 528 684" fill="none" stroke="#124450" stroke-width="9" opacity="0.3" stroke-linecap="round"/>`,
    `<path d="M356 186 C396 306 456 436 504 660 M410 210 C456 350 502 486 532 668" fill="none" stroke="#b8f0e8" stroke-width="4" opacity="0.32" stroke-linecap="round"/>`,
  );
  s.add(`</g>`);
  // Canopy top fold + fringe along entrance edges
  s.add(
    `<path d="M300 128 C246 140 190 206 150 300 C196 250 250 210 300 200 C350 210 404 250 450 300 C410 206 354 140 300 128 Z" fill="${s.linAt([[0, "#fff0c8"], [1, "#f0b888"]], 300, 126, 300, 300)}"/>`,
    `<path d="M168 300 C204 258 252 222 300 212 C348 222 396 258 432 300" fill="none" stroke="#d88a5a" stroke-width="6" stroke-dasharray="4 10" opacity="0.7"/>`,
    // fringe along inner opening edges
    `<path d="M294 190 C270 300 238 470 188 660" fill="none" stroke="#ffe6b8" stroke-width="9" stroke-linecap="round" stroke-dasharray="3 12"/>`,
    `<path d="M306 190 C330 300 362 470 412 660" fill="none" stroke="#ffe6a0" stroke-width="9" stroke-linecap="round" stroke-dasharray="3 12"/>`,
    // clothespins holding apex
    `<rect x="288" y="128" width="12" height="30" rx="4" fill="#d89a5a"/><rect x="302" y="130" width="12" height="30" rx="4" fill="#c98a4a"/>`,
  );

  // FAIRY LIGHTS string across top
  const fl: Array<[number, number, string]> = [];
  for (let i = 0; i <= 11; i++) {
    const t = i / 11;
    const x = 18 + t * 564;
    const y = 28 + Math.sin(t * Math.PI) * 84 + t * 26;
    fl.push([x, y, i % 3 === 0 ? "#ffd166" : i % 3 === 1 ? "#ff9fb8" : "#8fe0d8"]);
  }
  s.add(`<path d="M-10 24 Q300 190 610 58" fill="none" stroke="#5a4a3a" stroke-width="3.5" opacity="0.8"/>`);
  for (const [fx, fy, fc] of fl) {
    s.add(s.halo(fx, fy + 14, 30, fc, 0.55, 0.35));
    s.add(`<line x1="${f(fx)}" y1="${f(fy)}" x2="${f(fx)}" y2="${f(fy + 8)}" stroke="#3a2a2a" stroke-width="3"/>`);
    s.add(`<circle cx="${f(fx)}" cy="${f(fy + 16)}" r="7.5" fill="${fc}"/><circle cx="${f(fx - 2)}" cy="${f(fy + 14)}" r="2.6" fill="#fffdf0" opacity="0.9"/>`);
  }

  // Foreground pillows & coziness
  // left big cushion (rose with stars)
  s.add(
    `<ellipse cx="128" cy="756" rx="112" ry="20" fill="#140c14" opacity="0.4"/>`,
    `<path d="M22 716 C18 676 62 660 130 662 C198 660 242 678 238 718 C234 756 190 772 130 772 C70 772 26 754 22 716 Z" fill="${s.linAt([[0, "#ffb3a0"], [0.6, "#e8848a"], [1, "#b8556e"]], 24, 662, 236, 772)}"/>`,
    `<path d="M42 712 C56 684 90 672 130 672 C170 672 204 684 218 712" fill="none" stroke="#fff3dc" stroke-width="5" opacity="0.5" stroke-linecap="round"/>`,
    star5(84, 720, 16, "#ffe08a", 0.85, -80), star5(142, 736, 12, "#fff3dc", 0.8, -100), star5(184, 710, 12, "#ffe08a", 0.8, -90),
    `<circle cx="30" cy="714" r="11" fill="#ffd166"/><circle cx="230" cy="714" r="11" fill="#ffd166"/>`,
  );
  // right striped pillow
  s.add(
    `<ellipse cx="474" cy="760" rx="106" ry="20" fill="#140c14" opacity="0.4"/>`,
    `<path d="M376 722 C372 682 412 664 474 664 C536 664 578 682 574 724 C570 760 530 776 474 776 C418 776 380 758 376 722 Z" fill="${s.linAt([[0, "#ffe08a"], [0.6, "#f6b85a"], [1, "#d8863a"]], 378, 664, 574, 776)}"/>`,
    `<path d="M410 672 C400 704 402 746 420 768 M452 666 C444 700 446 748 462 772 M500 666 C510 700 508 748 492 772 M542 676 C552 704 550 744 532 766" fill="none" stroke="#e8586a" stroke-width="13" opacity="0.65"/>`,
    `<path d="M388 716 C430 742 520 742 562 716" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.45" stroke-dasharray="3 9"/>`,
  );
  // teddy bear peeking at right of opening
  s.add(
    `<g transform="translate(380 688)">` +
    `<circle cx="-19" cy="-46" r="12" fill="#b87a48"/><circle cx="19" cy="-46" r="12" fill="#b87a48"/><circle cx="-19" cy="-46" r="6" fill="#e8b888"/><circle cx="19" cy="-46" r="6" fill="#e8b888"/>` +
    `<ellipse cx="0" cy="-6" rx="30" ry="32" fill="#c98a54"/>` +
    `<ellipse cx="0" cy="0" rx="17" ry="19" fill="#f0d0a0"/>` +
    `<circle cx="0" cy="-40" r="27" fill="#c98a54"/>` +
    `<ellipse cx="0" cy="-34" rx="13" ry="10" fill="#f0d0a0"/>` +
    `<ellipse cx="0" cy="-39" rx="4.6" ry="3.4" fill="#3a2430"/>` +
    `<circle cx="-10" cy="-48" r="3.2" fill="#2a1c28"/><circle cx="10" cy="-48" r="3.2" fill="#2a1c28"/><circle cx="-11" cy="-49" r="1" fill="#fff"/><circle cx="9" cy="-49" r="1" fill="#fff"/>` +
    `<circle cx="-16" cy="-38" r="4.6" fill="#ff9a8a" opacity="0.5"/><circle cx="16" cy="-38" r="4.6" fill="#ff9a8a" opacity="0.5"/>` +
    `<path d="M-9 -8 L9 -8 L9 12 L-9 12 Z" fill="#ef8a7a"/><path d="M0 -8 L-14 2 M0 -8 L14 2" stroke="#ef8a7a" stroke-width="8" stroke-linecap="round"/>` +
    `<ellipse cx="-24" cy="24" rx="12" ry="8" fill="#b87a48"/><ellipse cx="24" cy="24" rx="12" ry="8" fill="#b87a48"/>` +
    `</g>`,
  );
  // Open book & small stack + popcorn bowl front center
  s.add(
    `<g transform="translate(298 760)">` +
    `<ellipse cx="0" cy="10" rx="64" ry="12" fill="#140c14" opacity="0.35"/>` +
    `<path d="M-52 -4 C-30 -14 -12 -10 0 0 C12 -10 30 -14 52 -4 L48 22 C28 14 12 14 0 26 C-12 14 -28 14 -48 22 Z" fill="#3f9a9a"/>` +
    `<path d="M-46 0 C-28 -8 -12 -6 0 4 L0 22 C-12 14 -28 12 -44 18 Z" fill="#fff6e6"/>` +
    `<path d="M46 0 C28 -8 12 -6 0 4 L0 22 C12 14 28 12 44 18 Z" fill="#ffe9c8"/>` +
    `<path d="M-36 6 L-10 10 M-36 12 L-10 16 M36 6 L10 10 M36 12 L10 16" stroke="#b8946a" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>` +
    `</g>`,
    // popcorn bowl left-center
    `<g transform="translate(188 776)"><ellipse cx="0" cy="4" rx="40" ry="9" fill="#140c14" opacity="0.35"/><path d="M-34 -16 C-32 2 -18 10 0 10 C18 10 32 2 34 -16 Z" fill="#ef8a7a"/><path d="M-34 -16 L34 -16" stroke="#fff3dc" stroke-width="4"/><circle cx="-18" cy="-22" r="9" fill="#fff6e6"/><circle cx="0" cy="-26" r="10" fill="#ffe9c0"/><circle cx="18" cy="-22" r="9" fill="#fff6e6"/><circle cx="-6" cy="-32" r="8" fill="#fffaf0"/><circle cx="10" cy="-34" r="7" fill="#fff6e6"/></g>`,
    // small book stack right-front
    bookStack(566, 770, 0.62, ["#ef8a7a", "#ffd166", "#7ac8c0"], 3, 6),
  );
  // soft glow & dust + sparkles
  s.add(s.halo(300, 680, 170, "#ffcf8a", 0.2, 0.45));
  s.add(dust(1652, 26, [220, 380], [380, 640], 90, ["#ffe6a8", "#fff3cf"], { rMax: 2.6, sparkle: 0.2, oMin: 0.25, oMax: 0.7 }));
  s.add(sparkle(300, 270, 8, "#fff6d8", 0.9), sparkle(160, 214, 7, "#ffe9b8", 0.85), sparkle(452, 196, 7, "#ffe9b8", 0.85), sparkle(560, 330, 6, "#fff3cf", 0.8), sparkle(58, 470, 6, "#ffe9c0", 0.75));
  s.vignette(0.44, "#120a1c");
}

/* ================================================================== */
/* 166 — Cinnamon Buns                                                 */
/* ================================================================== */

export function card166(s: Scene): void {
  // Golden kitchen wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#f6d39a"], [0.4, "#f0b877"], [0.75, "#d88e5a"], [1, "#a8623e"]])}"/>`);
  // backsplash tiles
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 9; c++) {
      const tx = c * 70 - (r % 2 ? 35 : 0), ty = 280 + r * 52;
      s.add(`<rect x="${tx + 3}" y="${ty + 3}" width="64" height="46" rx="6" fill="#fff3dc" opacity="${0.14 + (r % 2) * 0.05}"/>`);
    }
  }
  // Window top-left with golden morning light
  s.add(s.halo(132, 150, 230, "#fff3c0", 0.85, 0.4));
  s.add(
    `<rect x="24" y="34" width="228" height="244" rx="10" fill="#fff6e6"/>`,
    `<rect x="38" y="48" width="200" height="216" rx="4" fill="${s.lin([[0, "#ffe9a8"], [0.5, "#ffd08a"], [1, "#ffb86a"]])}"/>`,
    `<circle cx="102" cy="120" r="38" fill="#fffbe0" opacity="0.92"/><circle cx="102" cy="120" r="56" fill="#fff6c8" opacity="0.35"/>`,
    cloud(176, 148, 100, "#fff6dc", 0.75),
    `<path d="M38 232 C84 208 128 224 166 208 C190 198 210 208 238 202 L238 264 L38 264 Z" fill="#e8a86a" opacity="0.55"/>`,
    `<path d="M138 48 L138 264 M38 156 L238 156" stroke="#fff6e6" stroke-width="9"/>`,
    `<rect x="18" y="36" width="240" height="240" rx="10" fill="none" stroke="#b8783e" stroke-width="10"/>`,
    // soft cream curtains
    `<path d="M10 28 L58 28 C64 84 48 132 42 178 C34 206 12 212 4 188 Z" fill="#fff3dc" opacity="0.92"/>`,
    `<path d="M24 28 C28 84 18 134 14 182 M42 28 C46 84 34 136 30 186" stroke="#e8c8a0" stroke-width="5" fill="none" opacity="0.75"/>`,
    `<path d="M262 28 L218 28 C212 82 226 130 232 174 C240 200 260 206 268 184 Z" fill="#fff3dc" opacity="0.92"/>`,
    `<path d="M248 28 C244 82 254 132 258 178 M230 28 C226 82 236 134 240 182" stroke="#e8c8a0" stroke-width="5" fill="none" opacity="0.75"/>`,
    `<rect x="0" y="16" width="276" height="11" rx="5.5" fill="#b8783e"/>`,
    `<rect x="12" y="272" width="252" height="16" rx="6" fill="#a86a38"/><rect x="12" y="272" width="252" height="5" rx="2.5" fill="#e8b06a"/>`,
  );
  // small plant & cinnamon jar on sill
  s.add(
    `<g transform="translate(212 272)"><path d="M-17 -32 L17 -32 L12 0 L-12 0 Z" fill="#ef8a6a"/><path d="M-14 -28 L14 -28" stroke="#ffb8a0" stroke-width="4"/></g>`,
    frond(212, 242, 32, -126, "#4f9a6a", "#8fd49a", 3), frond(212, 242, 36, -58, "#3f8a5a", "#8fd49a", 3), frond(212, 242, 28, -92, "#5aaa6a", "#8fd49a", 3),
    `<g transform="translate(64 272)"><rect x="-19" y="-40" width="38" height="40" rx="7" fill="#ffe6c8" opacity="0.8"/><rect x="-15" y="-32" width="30" height="28" rx="5" fill="#b8623a"/><rect x="-21" y="-48" width="42" height="11" rx="4" fill="#7ac8c0"/><path d="M-34 -26 L-18 -26" stroke="#8a5630" stroke-width="6" stroke-linecap="round"/></g>`,
  );
  // sun rays into scene
  s.add(lightShaft(s, [[90, 70], [140, 640], [360, 660]], "#fff3b8", 0.36, 12));
  s.add(lightShaft(s, [[190, 80], [380, 640], [550, 620]], "#fff0b0", 0.25, 14));

  // OVEN on right
  s.add(
    `<rect x="356" y="184" width="232" height="384" rx="14" fill="${s.linAt([[0, "#7ac8c0"], [0.45, "#3f8a92"], [1, "#225e6c"]], 356, 184, 588, 568)}"/>`,
    `<rect x="356" y="184" width="232" height="366" rx="14" fill="none" stroke="#1c4e5c" stroke-width="6"/>`,
    // control panel
    `<rect x="370" y="200" width="204" height="56" rx="10" fill="#1e5460"/>`,
    `<circle cx="398" cy="228" r="14" fill="#fff3dc"/><circle cx="398" cy="228" r="8" fill="#c98a4a"/><path d="M398 220 L398 214" stroke="#7a4a2a" stroke-width="3" stroke-linecap="round"/>`,
    `<circle cx="440" cy="228" r="14" fill="#fff3dc"/><circle cx="440" cy="228" r="8" fill="#c98a4a"/><path d="M446 222 L451 217" stroke="#7a4a2a" stroke-width="3" stroke-linecap="round"/>`,
    `<rect x="472" y="214" width="84" height="26" rx="8" fill="#ffe08a"/><circle cx="486" cy="227" r="5" fill="#ef6f6c"/><circle cx="504" cy="227" r="5" fill="#ef6f6c"/><circle cx="522" cy="227" r="5" fill="#ffd166"/><circle cx="540" cy="227" r="5" fill="#7ac8c0"/>`,
    // oven door + glowing window
    `<rect x="372" y="272" width="200" height="232" rx="12" fill="#2a6a78"/>`,
    `<rect x="372" y="272" width="200" height="232" rx="12" fill="none" stroke="#8fd8d0" stroke-width="4" opacity="0.55"/>`,
    `<rect x="396" y="336" width="152" height="126" rx="14" fill="#3a2418"/>`,
    `<rect x="402" y="342" width="140" height="114" rx="11" fill="${s.radAt([[0, "#fff0b0"], [0.45, "#ffb84a"], [0.85, "#e0642a"], [1, "#8a2e1a"]], 472, 412, 96)}"/>`,
    // warm glow radiating from oven window
    s.halo(472, 408, 132, "#ffb04a", 0.55, 0.4),
    // oven rack & baking buns silhouette inside
    `<path d="M410 428 L534 428 M410 444 L534 444" stroke="#7a2e18" stroke-width="4" opacity="0.55"/>`,
    `<ellipse cx="436" cy="420" rx="20" ry="10" fill="#c97a3a"/><ellipse cx="472" cy="420" rx="20" ry="10" fill="#d8883e"/><ellipse cx="508" cy="420" rx="20" ry="10" fill="#c97a3a"/>`,
    // glass shine
    `<path d="M414 434 L446 356" stroke="#fff6d8" stroke-width="8" opacity="0.3" stroke-linecap="round"/>`,
    // handle
    `<rect x="392" y="300" width="160" height="16" rx="8" fill="#d8d0c0"/><rect x="392" y="300" width="160" height="6" rx="3" fill="#fff6e6"/>`,
    // bottom drawer
    `<rect x="378" y="520" width="188" height="34" rx="8" fill="#2a6472"/><circle cx="472" cy="537" r="7" fill="#ffd166"/>`,
  );
  // gingham towel hanging from oven handle
  s.add(
    `<path d="M386 314 L458 314 L464 414 L392 414 Z" fill="#ef8a7a"/>`,
    `<path d="M402 314 L406 414 M424 314 L428 414 M446 314 L452 414" stroke="#fff3dc" stroke-width="5" opacity="0.65"/>`,
    `<path d="M392 346 L460 346 M391 380 L462 380" stroke="#fff3dc" stroke-width="5" opacity="0.65"/>`,
    `<path d="M392 412 L464 412" stroke="#fff3dc" stroke-width="5" stroke-dasharray="3 6" opacity="0.8"/>`,
  );

  // COUNTER / wood table foreground
  s.add(
    `<path d="M-10 520 C140 498 460 498 610 520 L610 800 L-10 800 Z" fill="${s.linAt([[0, "#d89a5e"], [0.35, "#b8783e"], [0.75, "#8e5a30"], [1, "#6a3e24"]], 0, 510, 600, 800)}"/>`,
    `<path d="M-10 520 C140 498 460 498 610 520" fill="none" stroke="#ffdca0" stroke-width="8" opacity="0.75"/>`,
    `<path d="M40 590 C180 574 420 574 560 590 M70 690 C200 676 400 676 530 690 M60 770 C190 760 410 760 540 770" fill="none" stroke="#7a4a28" stroke-width="3.5" opacity="0.32"/>`,
  );
  // flour dusting across counter
  for (const [fx, fy, fr, fo] of [[112, 560, 60, 0.3], [322, 744, 80, 0.24], [510, 620, 56, 0.25], [240, 640, 40, 0.22], [440, 764, 50, 0.2]] as const) {
    s.add(`<ellipse cx="${fx}" cy="${fy}" rx="${fr}" ry="${f(fr * 0.34)}" fill="#fff6e6" opacity="${fo}"/>`);
  }
  s.add(scatter(1661, 44, [40, 540, 560, 790], ["#fff6e6", "#ffe9c8"], 0.8, 2.4, 0.25, 0.65));

  // BAKING TRAY with 5 hero cinnamon buns, angled
  s.add(s.halo(316, 628, 250, "#ffcf6a", 0.36, 0.45));
  s.add(
    `<g transform="rotate(-4 310 650)">` +
    `<ellipse cx="312" cy="702" rx="238" ry="86" fill="#2a1610" opacity="0.42"/>` +
    // tray
    `<rect x="86" y="548" width="452" height="240" rx="26" fill="#4a4640"/>` +
    `<rect x="86" y="538" width="452" height="240" rx="26" fill="${s.linAt([[0, "#8a8680"], [0.45, "#5e5a56"], [1, "#3c3836"]], 86, 538, 538, 778)}"/>` +
    `<rect x="100" y="552" width="424" height="212" rx="18" fill="#f6e2b8"/>` +
    // parchment folds
    `<path d="M104 566 C210 548 450 552 520 570 M108 750 C230 768 420 766 518 748" fill="none" stroke="#d8b884" stroke-width="5" opacity="0.7"/>` +
    `<path d="M118 580 L500 574 M112 736 L508 742" stroke="#fff6e0" stroke-width="3" opacity="0.55" stroke-dasharray="14 10"/>` +
    // tray handles
    `<path d="M86 600 L66 610 L66 660 L86 668 M538 600 L558 610 L558 660 L538 668" fill="none" stroke="#3c3836" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` +
    `</g>`,
  );

  // Cinnamon bun helper
  const bun = (bx: number, by: number, r: number, rot: number) => {
    // spiral path (cinnamon swirl): Archimedean-ish spiral built from points
    const pts: string[] = [];
    const turns = 2.15;
    for (let i = 0; i <= 46; i++) {
      const t = i / 46;
      const ang = t * turns * Math.PI * 2 + rot;
      const rr = r * (0.08 + 0.72 * t);
      pts.push(`${i === 0 ? "M" : "L"}${f(Math.cos(ang) * rr)} ${f(Math.sin(ang) * rr)}`);
    }
    return (
      `<g transform="translate(${f(bx)} ${f(by)})">` +
      `<ellipse cx="0" cy="${f(r * 0.24)}" rx="${f(r * 1.02)}" ry="${f(r * 0.78)}" fill="#8a4a1e" opacity="0.4"/>` +
      // bun base & dome
      `<ellipse cx="0" cy="${f(r * 0.14)}" rx="${f(r)}" ry="${f(r * 0.84)}" fill="#b86a2a"/>` +
      `<ellipse cx="0" cy="${f(-r * 0.06)}" rx="${f(r)}" ry="${f(r * 0.82)}" fill="${s.radAt([[0, "#ffd88a"], [0.5, "#f0aa4e"], [0.85, "#d07e32"], [1, "#a85a22"]], -r * 0.2, -r * 0.34, r * 1.5)}"/>` +
      // cinnamon spiral
      `<path d="${pts.join(" ")}" fill="none" stroke="#8a4a1e" stroke-width="${f(Math.max(4, r * 0.13))}" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>` +
      `<path d="${pts.join(" ")}" fill="none" stroke="#5e2e10" stroke-width="${f(Math.max(2, r * 0.05))}" stroke-linecap="round" opacity="0.55"/>` +
      // highlight arcs
      `<path d="M${f(-r * 0.62)} ${f(-r * 0.36)} C${f(-r * 0.36)} ${f(-r * 0.68)} ${f(r * 0.14)} ${f(-r * 0.74)} ${f(r * 0.44)} ${f(-r * 0.5)}" fill="none" stroke="#fff0b8" stroke-width="${f(Math.max(3, r * 0.1))}" stroke-linecap="round" opacity="0.55"/>` +
      // icing zig-zag drizzle
      `<path d="M${f(-r * 0.72)} ${f(-r * 0.16)} C${f(-r * 0.46)} ${f(-r * 0.36)} ${f(-r * 0.28)} ${f(r * 0.04)} ${f(-r * 0.04)} ${f(-r * 0.18)} C${f(r * 0.18)} ${f(-r * 0.38)} ${f(r * 0.34)} ${f(-r * 0.02)} ${f(r * 0.58)} ${f(-r * 0.2)} C${f(r * 0.72)} ${f(-r * 0.32)} ${f(r * 0.8)} ${f(-r * 0.1)} ${f(r * 0.86)} ${f(-r * 0.02)}" fill="none" stroke="#fffaf0" stroke-width="${f(Math.max(5, r * 0.16))}" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M${f(-r * 0.6)} ${f(r * 0.2)} C${f(-r * 0.34)} ${f(r * 0.04)} ${f(-r * 0.14)} ${f(r * 0.38)} ${f(r * 0.1)} ${f(r * 0.22)} C${f(r * 0.36)} ${f(r * 0.06)} ${f(r * 0.54)} ${f(r * 0.32)} ${f(r * 0.76)} ${f(r * 0.16)}" fill="none" stroke="#fff6e6" stroke-width="${f(Math.max(4, r * 0.12))}" stroke-linecap="round" stroke-linejoin="round"/>` +
      // icing drips
      `<path d="M${f(-r * 0.7)} ${f(r * 0.12)} C${f(-r * 0.76)} ${f(r * 0.34)} ${f(-r * 0.66)} ${f(r * 0.46)} ${f(-r * 0.56)} ${f(r * 0.4)} C${f(-r * 0.58)} ${f(r * 0.28)} ${f(-r * 0.6)} ${f(r * 0.2)} ${f(-r * 0.7)} ${f(r * 0.12)} Z" fill="#fffaf0"/>` +
      `<path d="M${f(r * 0.5)} ${f(r * 0.24)} C${f(r * 0.5)} ${f(r * 0.48)} ${f(r * 0.64)} ${f(r * 0.54)} ${f(r * 0.68)} ${f(r * 0.4)} C${f(r * 0.64)} ${f(r * 0.32)} ${f(r * 0.6)} ${f(r * 0.26)} ${f(r * 0.5)} ${f(r * 0.24)} Z" fill="#fffaf0"/>` +
      `<circle cx="${f(-r * 0.2)}" cy="${f(-r * 0.3)}" r="${f(r * 0.07)}" fill="#ffffff" opacity="0.8"/>` +
      `</g>`
    );
  };
  // back row buns
  s.add(bun(222, 610, 58, 0.4));
  s.add(bun(402, 600, 56, 2.1));
  // front row buns (larger)
  s.add(bun(168, 704, 62, 1.2));
  s.add(bun(318, 718, 66, 0.2));
  s.add(bun(452, 694, 62, 2.8));
  // extra glossy highlights & crumbs
  s.add(
    `<circle cx="120" cy="752" r="4" fill="#c97a32"/><circle cx="384" cy="760" r="5" fill="#b86a2a"/><circle cx="524" cy="742" r="4" fill="#c97a32"/><circle cx="264" cy="774" r="3.4" fill="#d88a3e"/>`,
    `<circle cx="300" cy="672" r="5" fill="#fffaf0" opacity="0.85"/><circle cx="180" cy="670" r="4" fill="#fffaf0" opacity="0.8"/><circle cx="414" cy="576" r="4" fill="#fffaf0" opacity="0.8"/>`,
  );
  // steam from the buns
  s.add(wisp(246, 540, 112, 18, "#fffaf0", 9, 0.55), wisp(330, 524, 136, 20, "#fff6e6", 10, 0.5), wisp(420, 530, 108, 16, "#fffaf0", 8, 0.45), wisp(292, 506, 72, 14, "#fff3dc", 6, 0.38));

  // OVEN MITTS (quilted teal, rose cuffs)
  // left mitt foreground
  s.add(
    `<g transform="translate(62 742) rotate(-18)">` +
    `<ellipse cx="0" cy="16" rx="46" ry="12" fill="#2a1610" opacity="0.35"/>` +
    `<path d="M-30 -30 C-36 -78 -22 -112 6 -112 C34 -112 46 -80 42 -30 C48 -10 40 10 18 14 L-22 14 C-40 10 -44 -8 -38 -26 C-36 -28 -32 -28 -30 -30 Z" fill="${s.linAt([[0, "#63bcb4"], [0.5, "#3a8e94"], [1, "#236470"]], -38, -110, 44, 14)}"/>` +
    // thumb
    `<path d="M-34 -34 C-62 -46 -68 -20 -44 -6 Z" fill="#2f7e86"/>` +
    // quilted diamonds
    `<path d="M-20 -92 L30 -42 M-4 -108 L38 -66 M-28 -68 L16 -24 M-30 -42 L2 -10 M4 -110 L-22 -84 M26 -86 L-24 -36 M38 -58 L-12 -8" stroke="#b8f0e8" stroke-width="3" opacity="0.55" stroke-linecap="round"/>` +
    `<circle cx="2" cy="-72" r="4" fill="#1e5460" opacity="0.5"/><circle cx="-10" cy="-46" r="4" fill="#1e5460" opacity="0.5"/><circle cx="18" cy="-44" r="4" fill="#1e5460" opacity="0.5"/>` +
    // cuff
    `<path d="M-34 -14 L40 -18 L42 10 L-34 14 Z" fill="#ef8a7a"/>` +
    `<path d="M-32 0 L41 -4" stroke="#fff3dc" stroke-width="4" opacity="0.6" stroke-dasharray="4 6"/>` +
    `</g>`,
  );
  // second mitt back-right leaning near tray
  s.add(
    `<g transform="translate(548 662) rotate(22) scale(0.9)">` +
    `<ellipse cx="0" cy="16" rx="42" ry="10" fill="#2a1610" opacity="0.3"/>` +
    `<path d="M-30 -30 C-36 -78 -22 -112 6 -112 C34 -112 46 -80 42 -30 C48 -10 40 10 18 14 L-22 14 C-40 10 -44 -8 -38 -26 Z" fill="${s.linAt([[0, "#63bcb4"], [0.5, "#3a8e94"], [1, "#236470"]], -38, -110, 44, 14)}"/>` +
    `<path d="M-34 -34 C-62 -46 -68 -20 -44 -6 Z" fill="#2f7e86"/>` +
    `<path d="M-20 -92 L30 -42 M-4 -108 L38 -66 M-28 -68 L16 -24 M-30 -42 L2 -10 M4 -110 L-22 -84 M26 -86 L-24 -36" stroke="#b8f0e8" stroke-width="3" opacity="0.55" stroke-linecap="round"/>` +
    `<path d="M-34 -14 L40 -18 L42 10 L-34 14 Z" fill="#ef8a7a"/>` +
    `<path d="M-32 0 L41 -4" stroke="#fff3dc" stroke-width="4" opacity="0.6" stroke-dasharray="4 6"/>` +
    `</g>`,
  );

  // Small bowl of icing + spoon right-center
  s.add(
    `<g transform="translate(530 742)">` +
    `<ellipse cx="0" cy="10" rx="50" ry="12" fill="#2a1610" opacity="0.32"/>` +
    `<path d="M-42 0 C-40 -22 -20 -30 0 -30 C20 -30 40 -22 42 0 C34 18 18 24 0 24 C-18 24 -34 18 -42 0 Z" fill="#fff6e6"/>` +
    `<path d="M-42 0 C-24 -12 24 -12 42 0 C40 20 22 28 0 28 C-22 28 -40 20 -42 0 Z" fill="${s.lin([[0, "#fffdf6"], [1, "#f0dcc0"]])}"/>` +
    `<ellipse cx="0" cy="-2" rx="38" ry="12" fill="#fffaf0"/>` +
    `<ellipse cx="0" cy="-2" rx="28" ry="8" fill="none" stroke="#e8d0b0" stroke-width="3" opacity="0.7"/>` +
    `<path d="M12 -2 C34 -10 52 -24 62 -40" stroke="#c98a4a" stroke-width="8" stroke-linecap="round"/><ellipse cx="16" cy="0" rx="13" ry="8" fill="#c98a4a" transform="rotate(18 16 0)"/>` +
    `<path d="M-16 2 C-4 8 10 8 22 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>` +
    `</g>`,
  );
  // Cinnamon sticks tied with twine bottom-right & star anise
  s.add(
    `<g transform="translate(438 786) rotate(-12)">` +
    `<rect x="-44" y="-11" width="88" height="16" rx="7" fill="#8a4a26"/><rect x="-44" y="-9" width="88" height="4" rx="2" fill="#c07a44" opacity="0.7"/>` +
    `<rect x="-40" y="2" width="84" height="15" rx="7" fill="#a85a2e"/><rect x="-40" y="4" width="84" height="4" rx="2" fill="#d89050" opacity="0.7"/>` +
    `<rect x="-36" y="14" width="80" height="15" rx="7" fill="#7a3e20"/>` +
    `<path d="M-8 -12 C-2 -4 2 18 -4 28 M8 -12 C14 -4 16 14 10 26" stroke="#f6e2b8" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `</g>`,
  );
  // star anise & scattered cinnamon
  s.add(
    `<g transform="translate(112 796) rotate(14)"><g fill="#8a4a26">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="0" cy="-14" rx="5" ry="12" transform="rotate(${a})"/>`).join("")}</g><circle r="5" fill="#5e2e10"/></g>`,
  );
  // wooden rolling pin at top-left edge of counter
  s.add(
    `<g transform="translate(84 560) rotate(-64)"><rect x="-52" y="-12" width="104" height="24" rx="10" fill="#e0a86a"/><rect x="-52" y="-12" width="104" height="8" rx="4" fill="#ffe0a8" opacity="0.7"/><rect x="-28" y="-16" width="14" height="32" rx="5" fill="#c98a52"/><rect x="14" y="-16" width="14" height="32" rx="5" fill="#c98a52"/><path d="M-70 0 L-56 0 M56 0 L70 0" stroke="#c98a52" stroke-width="10" stroke-linecap="round"/></g>`,
  );

  // sparkling warm dust & glints
  s.add(dust(1662, 30, [60, 120], [420, 560], 120, ["#fff6c8", "#fffbe8", "#ffe6b0"], { rMax: 2.8, sparkle: 0.22, oMin: 0.3, oMax: 0.8 }));
  s.add(sparkle(556, 108, 9, "#fff6d0", 0.9), sparkle(286, 132, 8, "#fffbe8", 0.85), sparkle(96, 356, 7, "#fff6e0", 0.8), sparkle(342, 410, 6, "#fffbe8", 0.8), sparkle(560, 470, 6, "#fff6d8", 0.75));
  s.add(heart(520, 330, 7, "#ffb0a0", 'opacity="0.7"'));
  s.vignette(0.36, "#38180a");
}

/* ================================================================== */
/* 167 — The Soup Pot                                                  */
/* ================================================================== */

export function card167(s: Scene): void {
  // Warm kitchen wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#f8e0c4"], [0.4, "#f0c8a0"], [0.78, "#dc9e78"], [1, "#a86a56"]])}"/>`);
  for (let gy = 0; gy < 7; gy++) {
    for (let gx = 0; gx < 7; gx++) {
      s.add(`<rect x="${gx * 88 + (gy % 2 ? 44 : 0) - 10}" y="${gy * 84 + 20}" width="38" height="38" rx="8" fill="#fff3dc" opacity="0.14" transform="rotate(45 ${gx * 88 + (gy % 2 ? 44 : 0) + 9} ${gy * 84 + 39})"/>`);
    }
  }

  // Snowy window (top left-center)
  s.add(s.halo(198, 178, 210, "#9fc4e8", 0.3, 0.45));
  const wclip = s.clipRaw(`<rect x="62" y="54" width="272" height="246" rx="4"/>`);
  s.add(`<g clip-path="${wclip}">`);
  s.add(`<rect x="60" y="50" width="276" height="254" fill="${s.lin([[0, "#20345c"], [0.45, "#3e5e8c"], [0.8, "#7a9cc0"], [1, "#b8d0e4"]])}"/>`);
  s.add(`<circle cx="294" cy="98" r="24" fill="#fff6d8" opacity="0.9"/>`, s.halo(294, 98, 60, "#fff6d8", 0.35, 0.4));
  s.add(cloud(136, 136, 128, "#5a7aa0", 0.65), cloud(236, 170, 104, "#6a8ab0", 0.5));
  // snowy hills & pines
  s.add(ridge([[60, 248], [120, 224], [190, 242], [260, 218], [338, 244]], "#dceaf6", 310));
  s.add(ridge([[60, 268], [150, 252], [230, 266], [280, 250], [338, 262]], "#f4fbff", 310));
  s.add(pine(112, 262, 112, "#1e4054", 1, "#eef8ff"), pine(158, 272, 86, "#254a5a", 1, "#eef8ff"), pine(268, 268, 96, "#1e4054", 1, "#eef8ff"));
  // tiny distant cottage with lit window
  s.add(`<rect x="204" y="236" width="34" height="24" fill="#3a4e6a"/><path d="M198 238 L221 218 L244 238 Z" fill="#eef8ff"/><rect x="212" y="243" width="9" height="10" fill="#ffcf7b"/><rect x="226" y="243" width="7" height="10" fill="#ffcf7b" opacity="0.8"/>`);
  s.add(scatter(1671, 34, [64, 56, 332, 296], ["#ffffff", "#e8f4ff", "#cfe4fa"], 1.4, 3.6, 0.5, 0.95));
  s.add(scatter(1672, 9, [64, 56, 332, 296], ["#ffffff"], 3.8, 5.6, 0.3, 0.5));
  s.add(rainLines(1673, 0, 0, 0, 1, 1, "#ffffff", 1, 0));
  s.add(`</g>`);
  s.add(
    `<rect x="46" y="40" width="304" height="274" rx="10" fill="none" stroke="#e8c8a0" stroke-width="16"/>`,
    `<rect x="46" y="40" width="304" height="274" rx="10" fill="none" stroke="#b88a5e" stroke-width="4" opacity="0.7"/>`,
    `<path d="M198 54 L198 300 M62 172 L334 172" stroke="#e8c8a0" stroke-width="11"/>`,
    `<path d="M198 58 L198 296 M66 172 L330 172" stroke="#b88a5e" stroke-width="2.5" opacity="0.55"/>`,
    `<rect x="34" y="304" width="328" height="20" rx="7" fill="#e0b888"/><rect x="34" y="304" width="328" height="6" rx="3" fill="#fff0d0"/>`,
    // snow piled on outside sill
    `<path d="M54 306 C90 290 140 296 176 288 C214 280 260 292 300 286 C322 284 342 290 356 300 L356 310 L54 310 Z" fill="#f6fbff"/>`,
    // gingham teal curtains
    `<path d="M30 34 L86 34 C90 96 72 150 64 204 C56 242 28 248 16 222 Z" fill="#5ab0b0"/>`,
    `<path d="M30 34 C38 96 26 156 22 226 M54 34 C60 96 44 156 36 232 M76 34 C80 90 64 144 56 204" stroke="#d8f4f0" stroke-width="6" opacity="0.65" fill="none"/>`,
    `<path d="M366 34 L314 34 C310 94 326 146 334 198 C342 234 368 240 380 216 Z" fill="#5ab0b0"/>`,
    `<path d="M366 34 C358 94 368 152 372 220 M342 34 C338 94 352 152 358 226 M322 34 C318 88 332 140 340 198" stroke="#d8f4f0" stroke-width="6" opacity="0.65" fill="none"/>`,
    `<rect x="6" y="20" width="384" height="12" rx="6" fill="#a86a3a"/>`,
    `<circle cx="12" cy="26" r="11" fill="#d89a4a"/><circle cx="384" cy="26" r="11" fill="#d89a4a"/>`,
  );

  // Right wall shelf & hanging utensils
  s.add(
    `<rect x="392" y="110" width="188" height="15" rx="6" fill="#a86a3a"/><rect x="392" y="110" width="188" height="5" rx="2.5" fill="#e0a86a"/>`,
    // hooks
    `<path d="M422 125 L422 144 M468 125 L468 144 M514 125 L514 144 M556 125 L556 144" stroke="#7a4a2a" stroke-width="5" stroke-linecap="round"/>`,
    // ladle
    `<path d="M422 140 L422 206" stroke="#c8d0d8" stroke-width="8" stroke-linecap="round"/><path d="M404 206 C404 232 440 232 440 206 Z" fill="#d8e0e8"/><path d="M408 214 C416 224 430 224 436 214" fill="none" stroke="#96a8b8" stroke-width="3" opacity="0.6"/>`,
    // whisk
    `<path d="M468 140 L468 188" stroke="#8a5a3a" stroke-width="9" stroke-linecap="round"/><path d="M468 188 C448 204 450 232 468 236 C486 232 488 204 468 188 Z" fill="none" stroke="#c8d0d8" stroke-width="4"/><path d="M468 188 L468 234 M468 190 C458 208 458 224 462 234 M468 190 C478 208 478 224 474 234" fill="none" stroke="#c8d0d8" stroke-width="3"/>`,
    // copper pan
    `<path d="M498 190 L498 152" stroke="#7a4a2a" stroke-width="8" stroke-linecap="round"/><circle cx="514" cy="208" r="32" fill="${s.linAt([[0, "#f6b080"], [0.5, "#c96a3a"], [1, "#8a3e24"]], 486, 178, 544, 242)}"/><circle cx="514" cy="208" r="23" fill="#9a4a26"/><path d="M492 194 C500 184 514 180 526 184" fill="none" stroke="#ffe0c0" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    // dried herbs hanging
    `<path d="M556 144 L556 158" stroke="#7a5a3a" stroke-width="4"/><path d="M548 176 C554 164 560 160 564 158 C568 166 566 178 556 188 C550 182 546 180 548 176 Z" fill="#4f8a5a"/><path d="M552 170 L556 198 M560 164 L556 198" stroke="#2f5e3e" stroke-width="3" stroke-linecap="round"/>`,
    // lower shelf with jars
    `<rect x="402" y="268" width="180" height="13" rx="5" fill="#a86a3a"/><rect x="402" y="268" width="180" height="4" rx="2" fill="#e0a86a"/>`,
    `<g transform="translate(428 268)"><rect x="-17" y="-42" width="34" height="42" rx="7" fill="#ffe0c8" opacity="0.8"/><rect x="-13" y="-34" width="26" height="30" rx="5" fill="#e8843a"/><rect x="-18" y="-50" width="36" height="11" rx="4" fill="#7ac8c0"/></g>`,
    `<g transform="translate(470 268)"><rect x="-15" y="-36" width="30" height="36" rx="6" fill="#ffe0c8" opacity="0.8"/><rect x="-11" y="-28" width="22" height="24" rx="4" fill="#c94a3a"/><rect x="-16" y="-44" width="32" height="11" rx="4" fill="#ffd166"/></g>`,
    `<g transform="translate(512 268)"><path d="M-18 -30 L18 -30 L14 0 L-14 0 Z" fill="#ef8a6a"/><path d="M-15 -26 L15 -26" stroke="#ffb8a0" stroke-width="4"/></g>`,
    frond(512, 238, 30, -128, "#4f9a6a", "#8fd49a", 3), frond(512, 238, 34, -52, "#3f8a5a", "#8fd49a", 3), frond(512, 238, 26, -92, "#5aaa6a", "#8fd49a", 3),
    `<g transform="translate(552 268)"><rect x="-14" y="-34" width="28" height="34" rx="6" fill="#d8f0e8" opacity="0.75"/><rect x="-10" y="-26" width="20" height="22" rx="4" fill="#fff6e6"/><rect x="-15" y="-42" width="30" height="10" rx="4" fill="#a8d8c8"/></g>`,
  );

  // STOVE
  s.add(
    // stove top surface
    `<path d="M-12 602 C130 566 470 566 612 602 L612 672 C480 636 120 636 -12 672 Z" fill="${s.linAt([[0, "#4a5458"], [0.5, "#333c40"], [1, "#232a2e"]], 0, 570, 600, 670)}"/>`,
    `<path d="M-12 602 C130 566 470 566 612 602" fill="none" stroke="#8a989c" stroke-width="6" opacity="0.7"/>`,
    `<ellipse cx="296" cy="600" rx="176" ry="26" fill="#14181c" opacity="0.55"/>`,
    // front enamel range panel
    `<rect x="0" y="654" width="600" height="150" fill="${s.linAt([[0, "#6ab8b4"], [0.45, "#3f8a92"], [1, "#245e6a"]], 0, 654, 0, 800)}"/>`,
    `<rect x="0" y="650" width="600" height="16" fill="#d8c8b0"/>`,
    `<rect x="0" y="650" width="600" height="5" fill="#fff6e6"/>`,
    // knobs
    `<circle cx="64" cy="700" r="20" fill="#fff3dc"/><circle cx="64" cy="700" r="12" fill="#d89a3a"/><path d="M64 688 L64 694" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round"/>`,
    `<circle cx="118" cy="700" r="20" fill="#fff3dc"/><circle cx="118" cy="700" r="12" fill="#d89a3a"/><path d="M126 692 L130 688" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round"/>`,
    `<circle cx="484" cy="700" r="20" fill="#fff3dc"/><circle cx="484" cy="700" r="12" fill="#d89a3a"/><path d="M476 692 L472 688" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round"/>`,
    `<circle cx="540" cy="700" r="20" fill="#fff3dc"/><circle cx="540" cy="700" r="12" fill="#d89a3a"/><path d="M540 688 L540 694" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round"/>`,
    // oven door with warm glow
    `<rect x="196" y="680" width="208" height="104" rx="14" fill="#22545e"/>`,
    `<rect x="196" y="680" width="208" height="104" rx="14" fill="none" stroke="#9fd8d0" stroke-width="4" opacity="0.6"/>`,
    `<rect x="222" y="700" width="156" height="62" rx="10" fill="${s.radAt([[0, "#fff3c0"], [0.45, "#ffb84a"], [0.85, "#e0642a"], [1, "#8a2e1a"]], 300, 732, 80)}"/>`,
    `<path d="M232 730 L372 730 M232 748 L372 748" stroke="#7a2e18" stroke-width="3" opacity="0.45"/>`,
    `<path d="M236 750 L262 704" stroke="#fff6d8" stroke-width="6" opacity="0.35" stroke-linecap="round"/>`,
    `<rect x="212" y="670" width="176" height="14" rx="7" fill="#e0d4c0"/>`,
  );

  // Steam & warm halo behind pot
  s.add(s.halo(294, 470, 290, "#ffb85a", 0.42, 0.42));
  s.add(wisp(232, 378, 200, 26, "#fffaf0", 12, 0.55), wisp(300, 370, 232, 30, "#fff6e6", 13, 0.5), wisp(364, 380, 184, 22, "#fffaf0", 10, 0.42));

  // SOUP POT (hero)
  // handles
  s.add(
    `<path d="M148 462 C104 450 98 500 140 512" fill="none" stroke="#1e5664" stroke-width="22" stroke-linecap="round"/>`,
    `<path d="M148 462 C104 450 98 500 140 512" fill="none" stroke="#4aa0aa" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M444 462 C490 450 496 500 452 512" fill="none" stroke="#1e5664" stroke-width="22" stroke-linecap="round"/>`,
    `<path d="M444 462 C490 450 496 500 452 512" fill="none" stroke="#4aa0aa" stroke-width="8" stroke-linecap="round"/>`,
  );
  s.add(
    `<path d="M142 408 C138 500 156 574 196 600 C250 620 342 620 396 600 C436 574 454 500 450 408 Z" fill="${s.linAt([[0, "#8fe0d4"], [0.28, "#4aa8aa"], [0.62, "#2f7e8a"], [1, "#184c5c"]], 142, 408, 450, 610)}"/>`,
    // cream enamel band & motif
    `<path d="M146 520 C200 546 392 546 446 520 L448 548 C392 574 200 574 144 548 Z" fill="#fff6e6" opacity="0.9"/>`,
    `<path d="M156 534 C210 558 382 558 436 534" fill="none" stroke="#d8b890" stroke-width="3" opacity="0.7" stroke-dasharray="6 7"/>`,
    // highlight & shading
    `<path d="M172 438 C166 494 176 550 204 584" fill="none" stroke="#d8f8f4" stroke-width="14" stroke-linecap="round" opacity="0.42"/>`,
    `<path d="M420 446 C428 498 418 552 392 586" fill="none" stroke="#123c4a" stroke-width="12" stroke-linecap="round" opacity="0.35"/>`,
    // little embossed heart
    heart(296, 480, 14, "#fff6e6", 'opacity="0.75"'),
    // speckles
    `<circle cx="210" cy="466" r="3" fill="#fff6e6" opacity="0.55"/><circle cx="252" cy="444" r="2.6" fill="#fff6e6" opacity="0.5"/><circle cx="352" cy="452" r="2.8" fill="#fff6e6" opacity="0.5"/><circle cx="386" cy="478" r="3" fill="#fff6e6" opacity="0.45"/><circle cx="330" cy="572" r="2.6" fill="#fff6e6" opacity="0.4"/>`,
    // rim
    `<ellipse cx="296" cy="408" rx="154" ry="42" fill="#e8f4ee"/>`,
    `<ellipse cx="296" cy="408" rx="154" ry="42" fill="none" stroke="#1e5664" stroke-width="7"/>`,
    `<ellipse cx="296" cy="412" rx="138" ry="34" fill="#1c4a54"/>`,
  );
  // Soup surface
  s.add(
    `<ellipse cx="296" cy="416" rx="130" ry="29" fill="${s.radAt([[0, "#ffd67a"], [0.5, "#f6a83e"], [0.85, "#dc7628"], [1, "#b8541e"]], 280, 406, 140)}"/>`,
    `<ellipse cx="266" cy="408" rx="52" ry="10" fill="#ffe6a0" opacity="0.55"/>`,
  );
  // Soup ingredients
  s.add(
    // noodles
    `<path d="M222 420 C240 408 256 432 276 420 C294 408 310 430 330 418 M250 432 C272 422 288 440 310 430 M320 406 C338 398 352 414 368 406" fill="none" stroke="#fff0c8" stroke-width="5" stroke-linecap="round" opacity="0.9"/>`,
    // carrot rounds
    `<g transform="translate(244 410)"><circle r="15" fill="#f07828"/><circle r="10" fill="#ffa24a"/><circle r="4" fill="#ffd08a"/></g>`,
    `<g transform="translate(348 424)"><circle r="14" fill="#f07828"/><circle r="9" fill="#ffa24a"/><circle r="3.6" fill="#ffd08a"/></g>`,
    `<g transform="translate(300 398)"><circle r="11" fill="#f07828"/><circle r="7" fill="#ffa850"/><circle r="2.8" fill="#ffd08a"/></g>`,
    // peas
    `<circle cx="278" cy="426" r="7" fill="#6ab84a"/><circle cx="276" cy="424" r="2.4" fill="#c8f0a0" opacity="0.8"/>`,
    `<circle cx="326" cy="404" r="7" fill="#5aa842"/><circle cx="324" cy="402" r="2.4" fill="#c8f0a0" opacity="0.8"/>`,
    `<circle cx="372" cy="410" r="6" fill="#6ab84a"/><circle cx="382" cy="422" r="6.5" fill="#5aa842"/><circle cx="216" cy="424" r="6" fill="#6ab84a"/>`,
    // potato & herb
    `<rect x="294" y="424" width="20" height="14" rx="5" fill="#fff0b8" transform="rotate(-10 304 431)"/>`,
    leaf(238, 428, 22, -28, "#3f8a4a", "#8fd48a"), leaf(392, 416, 22, -150, "#4f9a5a", "#a8e6b0"), leaf(308, 410, 18, -80, "#4f9a5a", "#a8e6b0"),
    // bubbles
    `<circle cx="262" cy="396" r="9" fill="#ffe6a0" opacity="0.85"/><circle cx="259" cy="393" r="3" fill="#fffbe8"/>`,
    `<circle cx="342" cy="412" r="8" fill="#ffe6a0" opacity="0.85"/><circle cx="339" cy="409" r="2.6" fill="#fffbe8"/>`,
    `<circle cx="288" cy="434" r="6" fill="#ffdf8a" opacity="0.85"/><circle cx="364" cy="400" r="5" fill="#ffe6a0" opacity="0.85"/><circle cx="226" cy="402" r="5" fill="#ffe6a0" opacity="0.8"/>`,
  );
  // wooden spoon resting in pot
  s.add(
    `<path d="M252 412 L170 242" stroke="#8a5630" stroke-width="17" stroke-linecap="round"/>`,
    `<path d="M252 412 L170 242" stroke="#d89a5a" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M238 380 L196 292" stroke="#f6c888" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/>`,
    `<ellipse cx="176" cy="252" rx="14" ry="18" fill="#c98a4a" transform="rotate(-26 176 252)"/>`,
  );
  // little steam puffs above pot
  s.add(wisp(250, 360, 90, 16, "#fffdf6", 8, 0.55), wisp(342, 356, 110, 18, "#fff6e6", 8, 0.5));
  s.add(
    `<circle cx="212" cy="252" r="7" fill="#fff6e6" opacity="0.55"/><circle cx="242" cy="206" r="5" fill="#fff6e6" opacity="0.45"/><circle cx="386" cy="264" r="6" fill="#fff6e6" opacity="0.5"/><circle cx="368" cy="214" r="4.4" fill="#fff6e6" opacity="0.42"/>`,
  );

  // Bowl of soup on stove left
  s.add(s.halo(64, 588, 90, "#ffb85a", 0.35, 0.4));
  s.add(
    `<ellipse cx="64" cy="646" rx="60" ry="14" fill="#14181c" opacity="0.45"/>`,
    `<ellipse cx="64" cy="640" rx="58" ry="14" fill="#fff6e6"/>`,
    `<path d="M6 596 C8 624 30 644 64 644 C98 644 120 624 122 596 Z" fill="${s.linAt([[0, "#fffdf4"], [0.55, "#f6e6cc"], [1, "#d8bc98"]], 6, 596, 122, 644)}"/>`,
    `<path d="M16 606 C20 624 34 636 52 640" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M12 618 C40 630 88 630 116 618" fill="none" stroke="#3f9a9a" stroke-width="6" opacity="0.75"/>`,
    `<ellipse cx="64" cy="596" rx="58" ry="16" fill="#d8bc98"/>`,
    `<ellipse cx="64" cy="596" rx="50" ry="12" fill="#f6a83e"/>`,
    `<circle cx="48" cy="596" r="5" fill="#f07828"/><circle cx="48" cy="596" r="2.6" fill="#ffb060"/><circle cx="76" cy="592" r="4.4" fill="#6ab84a"/><circle cx="64" cy="600" r="4" fill="#ffe6a0"/>`,
    `<path d="M84 594 L118 566" stroke="#c98a4a" stroke-width="7" stroke-linecap="round"/><ellipse cx="120" cy="564" rx="9" ry="7" fill="#c98a4a" transform="rotate(-40 120 564)"/>`,
  );
  s.add(wisp(58, 580, 78, 12, "#fffdf6", 6, 0.55), wisp(74, 574, 52, 9, "#fff6e6", 4.5, 0.4));

  // Bread board right
  s.add(
    `<ellipse cx="526" cy="654" rx="74" ry="16" fill="#14181c" opacity="0.45"/>`,
    `<ellipse cx="526" cy="644" rx="72" ry="18" fill="#c98a52"/>`,
    `<ellipse cx="526" cy="640" rx="72" ry="18" fill="#e8b06a"/>`,
    // crusty loaf
    `<ellipse cx="524" cy="608" rx="58" ry="32" fill="#b86a2a"/>`,
    `<path d="M470 608 C470 576 504 560 532 562 C564 564 582 584 580 610 C570 634 522 640 492 630 C478 624 470 618 470 608 Z" fill="${s.linAt([[0, "#ffe0a0"], [0.45, "#e8a04a"], [1, "#b86a2a"]], 470, 562, 582, 634)}"/>`,
    `<path d="M494 588 L516 572 M512 600 L534 584 M532 610 L552 592" stroke="#8a4a1e" stroke-width="6" stroke-linecap="round" opacity="0.65"/>`,
    `<path d="M490 594 C508 576 544 574 566 590" fill="none" stroke="#fff0c0" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    `<circle cx="560" cy="620" r="3" fill="#8a4a1e" opacity="0.5"/><circle cx="540" cy="628" r="2.4" fill="#8a4a1e" opacity="0.45"/>`,
    // crumbs & knife
    `<path d="M446 640 L478 632" stroke="#c8d0d8" stroke-width="7" stroke-linecap="round"/><path d="M446 640 L436 642" stroke="#8a5630" stroke-width="9" stroke-linecap="round"/>`,
    `<circle cx="452" cy="652" r="3" fill="#d89a4a"/><circle cx="478" cy="658" r="2.4" fill="#d89a4a"/>`,
  );
  s.add(wisp(524, 574, 76, 12, "#fff6e6", 6, 0.45), wisp(548, 570, 52, 9, "#fff3dc", 4.5, 0.35));

  // Checkered towel over oven handle
  s.add(
    `<path d="M214 688 L292 688 L298 782 L220 782 Z" fill="#fff6e6"/>`,
    `<path d="M232 688 L236 782 M254 688 L258 782 M276 688 L280 782" stroke="#e8584a" stroke-width="7" opacity="0.55"/>`,
    `<path d="M218 712 L294 712 M219 742 L296 742" stroke="#e8584a" stroke-width="7" opacity="0.55"/>`,
    `<path d="M220 780 L298 780" stroke="#e8584a" stroke-width="7" stroke-dasharray="4 7" opacity="0.8"/>`,
  );

  // Snow seen softly falling? interior sparkles & glints
  s.add(sparkle(354, 104, 7, "#fff6e0", 0.8), sparkle(566, 62, 7, "#fffbe8", 0.8), sparkle(24, 360, 6, "#fff3d8", 0.75), sparkle(412, 610, 6, "#ffe9b8", 0.75));
  s.add(dust(1674, 22, [260, 220], [330, 370], 80, ["#fff6e0", "#ffe6b8"], { rMax: 2.4, sparkle: 0.16, oMin: 0.25, oMax: 0.65 }));
  s.vignette(0.38, "#2a1614");
}

/* ================================================================== */
/* 168 — Grandma's Quilt                                               */
/* ================================================================== */

export function card168(s: Scene): void {
  // Lavender-gray bedroom wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#e2d2e2"], [0.4, "#cbb8d4"], [0.78, "#a690b8"], [1, "#7a668e"]])}"/>`);
  for (let gy = 0; gy < 8; gy++) {
    for (let gx = 0; gx < 8; gx++) {
      s.add(`<g opacity="0.16" transform="translate(${40 + gx * 80 + (gy % 2 ? 40 : 0)} ${44 + gy * 84})"><path d="M0 -10 L10 0 L0 10 L-10 0 Z" fill="#fff6e6"/></g>`);
    }
  }
  // window center-top (dusk)
  s.add(
    `<rect x="204" y="46" width="186" height="188" rx="10" fill="#fff3dc"/>`,
    `<rect x="216" y="58" width="162" height="164" rx="4" fill="${s.lin([[0, "#2c3e6a"], [0.5, "#5a6e9a"], [0.85, "#c98a9a"], [1, "#f0b088"]])}"/>`,
    starfield(1681, 12, [220, 62, 374, 160], ["#fff6d8", "#ffe6c0"], { rMax: 1.8, sparkle: 0.25, sparkleR: 5 }),
    crescent(342, 104, 22, "#fff0c0", 24, 0.95),
    `<path d="M216 208 C248 186 280 198 308 186 C334 176 358 188 378 182 L378 222 L216 222 Z" fill="#7a6a9a" opacity="0.85"/>`,
    cloud(264, 148, 84, "#d8b0c0", 0.55),
    `<path d="M297 58 L297 222 M216 140 L378 140" stroke="#fff3dc" stroke-width="8"/>`,
    `<rect x="198" y="44" width="198" height="192" rx="10" fill="none" stroke="#e0b888" stroke-width="10"/>`,
    // honey curtains
    `<path d="M190 36 L234 36 C238 86 224 132 218 172 C210 198 190 202 182 182 Z" fill="#f0b05a"/>`,
    `<path d="M204 36 C208 88 198 136 194 182 M220 36 C224 88 212 136 208 184" stroke="#ffe0a0" stroke-width="5" fill="none" opacity="0.7"/>`,
    `<path d="M404 36 L366 36 C362 84 374 130 380 168 C388 194 404 198 412 180 Z" fill="#f0b05a"/>`,
    `<path d="M392 36 C388 86 396 134 400 180 M376 36 C372 86 382 134 386 182" stroke="#ffe0a0" stroke-width="5" fill="none" opacity="0.7"/>`,
    `<rect x="174" y="24" width="244" height="11" rx="5.5" fill="#b87a3e"/>`,
    `<rect x="192" y="232" width="210" height="16" rx="6" fill="#c98a4a"/><rect x="192" y="232" width="210" height="5" rx="2.5" fill="#ffe0a0"/>`,
  );
  // framed mini quilts on wall
  s.add(
    frame(96, 112, 70, 78, "#c98a4a", "#fff3dc", `<rect x="-28" y="-32" width="56" height="64" fill="#ef8a7a"/><rect x="-28" y="-32" width="28" height="32" fill="#7ac8c0"/><rect x="0" y="0" width="28" height="32" fill="#ffd166"/><rect x="0" y="-32" width="28" height="32" fill="#fff6e6"/><rect x="-28" y="0" width="28" height="32" fill="#b9a0d8"/>`, -3),
    // wall lamp top-right with warm glow
    s.halo(506, 148, 140, "#ffcf7a", 0.5, 0.4),
    `<path d="M506 210 L506 170" stroke="#b87a3e" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M474 172 L538 172 L524 128 L488 128 Z" fill="${s.lin([[0, "#ffe6a8"], [0.55, "#f6b25c"], [1, "#d8823c"]])}"/>`,
    `<path d="M488 128 L478 172 M506 128 L506 172 M524 128 L534 172" stroke="#b86a2e" stroke-width="3" opacity="0.42"/>`,
    `<ellipse cx="506" cy="172" rx="34" ry="6" fill="#b86a2e" opacity="0.55"/>`,
    frame(548, 116, 46, 58, "#c98a4a", "#fff3dc", `<circle cx="0" cy="-4" r="13" fill="#ef8a7a"/><circle cx="0" cy="-4" r="6" fill="#ffd166"/><path d="M-12 14 Q0 22 12 14" fill="none" stroke="#5ab0b0" stroke-width="4" stroke-linecap="round"/>`, 4),
  );

  // Floor + rug
  s.add(`<rect x="0" y="742" width="600" height="58" fill="${s.lin([[0, "#6e4a3c"], [1, "#3a2628"]])}"/>`);
  s.add(`<ellipse cx="300" cy="792" rx="280" ry="24" fill="#3f8a8a" opacity="0.55"/>`);
  s.add(`<ellipse cx="300" cy="792" rx="250" ry="18" fill="none" stroke="#ffe0a8" stroke-width="4" opacity="0.6" stroke-dasharray="10 10"/>`);

  // HEADBOARD (brass & wood) at left-back
  s.add(
    `<g transform="translate(52 524)">` +
    `<path d="M0 0 L0 -200 C0 -244 36 -262 72 -250 C108 -262 144 -244 144 -200 L144 0 Z" fill="#8a5638"/>` +
    `<path d="M0 0 L0 -200 C0 -244 36 -262 72 -250 C108 -262 144 -244 144 -200 L144 0" fill="none" stroke="#e8b05a" stroke-width="12"/>` +
    `<path d="M0 0 L0 -200 C0 -244 36 -262 72 -250 C108 -262 144 -244 144 -200 L144 0" fill="none" stroke="#fff0b0" stroke-width="3.5" opacity="0.7"/>` +
    [26, 48, 72, 96, 118].map((sx) => `<path d="M${sx} -8 L${sx} -232" stroke="#e0a850" stroke-width="8" stroke-linecap="round"/><circle cx="${sx}" cy="-236" r="8" fill="#f6c470"/>`).join("") +
    `<circle cx="0" cy="-248" r="13" fill="#e8b05a"/><circle cx="144" cy="-248" r="13" fill="#e8b05a"/>` +
    `</g>`,
  );

  // BED
  s.add(`<ellipse cx="338" cy="772" rx="276" ry="26" fill="#2a1620" opacity="0.45"/>`);
  // bed shadow/underframe & legs
  s.add(
    `<rect x="112" y="738" width="24" height="44" rx="8" fill="#5a3424"/><rect x="556" y="720" width="24" height="54" rx="8" fill="#5a3424"/>`,
    // bed rail
    `<path d="M88 712 C230 760 454 758 592 706 L592 742 C454 794 230 794 88 746 Z" fill="${s.linAt([[0, "#c98a52"], [0.5, "#a86a3a"], [1, "#6e4128"]], 88, 706, 592, 790)}"/>`,
    `<path d="M96 720 C236 766 448 764 584 714" fill="none" stroke="#f0c07a" stroke-width="5" opacity="0.6"/>`,
    // mattress thickness
    `<path d="M110 688 C250 722 450 724 570 688 L572 720 C448 756 250 754 110 718 Z" fill="${s.linAt([[0, "#fff3dc"], [1, "#d8c0a0"]], 110, 688, 570, 750)}"/>`,
    `<path d="M112 704 C250 738 452 738 570 702" fill="none" stroke="#c9a878" stroke-width="3.5" opacity="0.6" stroke-dasharray="6 8"/>`,
  );

  // PILLOWS at head (left)
  s.add(
    `<g transform="rotate(-8 176 478)"><ellipse cx="176" cy="482" rx="88" ry="42" fill="#fff6e6"/><ellipse cx="176" cy="476" rx="88" ry="42" fill="#fffaf0"/><path d="M104 476 C140 492 214 492 248 470" fill="none" stroke="#e8d4b8" stroke-width="4" opacity="0.7"/><ellipse cx="144" cy="466" rx="36" ry="14" fill="#fff" opacity="0.6"/></g>`,
    `<g transform="rotate(8 268 454)"><ellipse cx="268" cy="460" rx="74" ry="34" fill="#e8848a"/><ellipse cx="268" cy="454" rx="74" ry="34" fill="#f6a09a"/><path d="M212 454 C244 466 296 466 326 448" fill="none" stroke="#c95a6e" stroke-width="4" opacity="0.6"/><ellipse cx="244" cy="446" rx="30" ry="10" fill="#ffd0c0" opacity="0.6"/></g>`,
  );

  // QUILT top surface clipped
  const quiltPath = "M150 452 C260 430 440 436 560 470 C590 540 592 620 570 690 C450 724 250 722 110 690 C84 620 96 520 150 452 Z";
  const quiltClip = s.clipRaw(`<path d="${quiltPath}"/>`);
  const pal = ["#e8787a", "#f6c470", "#5ab0b0", "#fff3dc", "#b9a0d8", "#8fc08a", "#f0a05a", "#c95a7a", "#7ac8d0"];
  s.add(`<path d="${quiltPath}" fill="#fff3dc"/>`);
  s.add(`<g clip-path="${quiltClip}">`);
  const qrand = rng(1682);
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 7; c++) {
      const qx = 56 + c * 80, qy = 414 + r * 68;
      s.add(quiltPatch(qx, qy, 80, 68, pick(qrand, pal), Math.floor(qrand() * 6)));
    }
  }
  // soft folds & shading across the quilt
  s.add(
    `<path d="M150 452 C260 430 440 436 560 470 L570 520 C440 486 260 482 130 512 Z" fill="#ffffff" opacity="0.16"/>`,
    `<path d="M110 690 C250 722 450 724 570 690 L568 652 C450 690 250 690 106 652 Z" fill="#2a1630" opacity="0.22"/>`,
    `<path d="M292 450 C310 520 306 640 288 716 M424 452 C444 520 444 640 430 714" fill="none" stroke="#2a1630" stroke-width="14" opacity="0.14" stroke-linecap="round"/>`,
    `<path d="M276 454 C294 524 290 640 272 714 M408 454 C428 524 428 640 414 712" fill="none" stroke="#fff6e6" stroke-width="6" opacity="0.3" stroke-linecap="round"/>`,
    `<path d="M146 490 C240 462 430 468 556 500" fill="none" stroke="#fff6e6" stroke-width="5" opacity="0.3" stroke-linecap="round"/>`,
  );
  s.add(`</g>`);
  // quilt border + tassels
  s.add(
    `<path d="${quiltPath}" fill="none" stroke="#fff3dc" stroke-width="8" opacity="0.85"/>`,
    `<path d="${quiltPath}" fill="none" stroke="#c98a4a" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.7"/>`,
  );
  for (let i = 0; i < 19; i++) {
    const t = i / 18;
    const fx = 110 + t * 460;
    const fy = 690 + Math.sin(t * Math.PI) * 31 + 2;
    s.add(`<path d="M${f(fx)} ${f(fy)} L${f(fx)} ${f(fy + 16)}" stroke="#fff3dc" stroke-width="5" stroke-linecap="round"/><circle cx="${f(fx)}" cy="${f(fy + 17)}" r="4" fill="${["#ef8a7a", "#f6c470", "#5ab0b0"][i % 3]}"/>`);
  }

  // GRANDMOTHER sitting on bed left-center, stitching
  s.add(s.halo(206, 430, 190, "#ffcf8a", 0.25, 0.45));
  s.add(
    `<g transform="translate(204 606)">` +
    // skirt/lap spread on quilt
    `<path d="M-88 6 C-104 -32 -66 -72 0 -74 C66 -72 104 -32 88 6 C66 30 -66 30 -88 6 Z" fill="${s.linAt([[0, "#c98aa8"], [0.6, "#a86a94"], [1, "#7a4a78"]], -90, -70, 90, 26)}"/>` +
    `<path d="M-64 6 C-30 -6 30 -6 64 6" fill="none" stroke="#ffe0c8" stroke-width="4" opacity="0.45" stroke-linecap="round" stroke-dasharray="4 10"/>` +
    // apron over lap
    `<path d="M-44 -24 C-24 -36 24 -36 44 -24 L50 12 C20 24 -20 24 -50 12 Z" fill="#fff6e6"/>` +
    `<path d="M-42 -16 C-20 -26 20 -26 42 -16" fill="none" stroke="#ef8a7a" stroke-width="4" opacity="0.7" stroke-dasharray="5 6"/>` +
    // torso cardigan (rose-mauve)
    `<path d="M-64 -12 C-74 -90 -56 -162 0 -166 C56 -162 74 -90 64 -12 C36 6 -36 6 -64 -12 Z" fill="${s.linAt([[0, "#f0a0a8"], [0.5, "#d87a8e"], [1, "#a85476"]], -70, -160, 70, 0)}"/>` +
    // shawl collar & buttons
    `<path d="M-44 -160 C-30 -128 -14 -108 0 -100 C14 -108 30 -128 44 -160 C24 -168 -24 -168 -44 -160 Z" fill="#fff6e6"/>` +
    `<path d="M-32 -150 C-20 -124 -8 -112 0 -106 C8 -112 20 -124 32 -150" fill="none" stroke="#f0c8a8" stroke-width="4"/>` +
    `<circle cx="0" cy="-72" r="6" fill="#ffe0a0"/><circle cx="0" cy="-44" r="6" fill="#ffe0a0"/><circle cx="0" cy="-16" r="6" fill="#ffe0a0"/>` +
    // arms
    `<path d="M-58 -132 C-98 -108 -104 -66 -76 -44" fill="none" stroke="#d87a8e" stroke-width="38" stroke-linecap="round"/>` +
    `<path d="M58 -132 C94 -110 104 -74 82 -48" fill="none" stroke="#c96a84" stroke-width="38" stroke-linecap="round"/>` +
    // hoop with fabric in left hand
    `<g transform="translate(-70 -30) rotate(-12)">` +
    `<circle r="34" fill="#c98a4a"/><circle r="27" fill="#fffaf0"/>` +
    `<path d="M-22 -8 L0 -22 L22 -8 L22 14 L-22 14 Z" fill="#e8787a"/><path d="M-22 2 L22 2" stroke="#fff6e6" stroke-width="4" stroke-dasharray="4 5"/>` +
    `<path d="M6 -22 L18 -10 L8 -2 Z" fill="#ffd166"/><path d="M-22 14 L22 14" stroke="#5ab0b0" stroke-width="7"/>` +
    `<circle cx="0" cy="-34" r="6" fill="#e8b05a"/>` +
    `</g>` +
    `<ellipse cx="-58" cy="-28" rx="18" ry="14" fill="#f8cfa8"/>` +
    // right hand holding needle with thread
    `<ellipse cx="88" cy="-44" rx="18" ry="15" fill="#f8cfa8"/>` +
    `<path d="M92 -46 L132 -86" stroke="#e8eef4" stroke-width="5" stroke-linecap="round"/><circle cx="133" cy="-87" r="4" fill="#e8eef4"/>` +
    `<path d="M132 -86 C150 -62 136 -26 150 6 C160 30 144 54 152 76" fill="none" stroke="#e8586a" stroke-width="3.4" stroke-linecap="round"/>` +
    // head
    `<circle cx="0" cy="-206" r="44" fill="#f8cfa8"/>` +
    `<circle cx="-42" cy="-204" rx="8" ry="11" fill="#e8b088"/><circle cx="42" cy="-204" rx="8" ry="11" fill="#e8b088"/>` +
    // silver hair & bun
    `<circle cx="0" cy="-262" r="23" fill="#e0d8e8"/><path d="M-13 -272 C-4 -282 12 -280 18 -268" fill="none" stroke="#fff6f4" stroke-width="5" stroke-linecap="round" opacity="0.75"/>` +
    `<path d="M-44 -212 C-50 -250 -26 -270 0 -270 C26 -270 50 -250 44 -212 C32 -234 16 -242 -2 -242 C-20 -242 -34 -232 -44 -212 Z" fill="#e0d8e8"/>` +
    `<path d="M-34 -234 C-22 -254 8 -260 30 -244" fill="none" stroke="#fff6f4" stroke-width="6" stroke-linecap="round" opacity="0.75"/>` +
    // glasses
    `<circle cx="-19" cy="-208" r="16" fill="#ffffff" opacity="0.25"/><circle cx="19" cy="-208" r="16" fill="#ffffff" opacity="0.25"/>` +
    `<circle cx="-19" cy="-208" r="16" fill="none" stroke="#8a6a4a" stroke-width="4"/><circle cx="19" cy="-208" r="16" fill="none" stroke="#8a6a4a" stroke-width="4"/><path d="M-3 -208 Q0 -212 3 -208" fill="none" stroke="#8a6a4a" stroke-width="4"/>` +
    `<path d="M-26 -210 Q-19 -202 -12 -210 M12 -210 Q19 -202 26 -210" fill="none" stroke="#3a2430" stroke-width="3.4" stroke-linecap="round"/>` +
    // cheeks, nose, smile
    `<circle cx="-32" cy="-188" r="9" fill="#ff9a8a" opacity="0.5"/><circle cx="32" cy="-188" r="9" fill="#ff9a8a" opacity="0.5"/>` +
    `<ellipse cx="0" cy="-190" rx="8" ry="6" fill="#eaa07a"/>` +
    `<path d="M-15 -174 Q0 -160 15 -174" fill="none" stroke="#8a4a3a" stroke-width="4.5" stroke-linecap="round"/>` +
    `</g>`,
  );

  // CAT napping on finished quilt corner (bottom-right)
  s.add(`<ellipse cx="494" cy="664" rx="86" ry="18" fill="#3a2430" opacity="0.25"/>`);
  s.add(curledCat(494, 652, 0.66, "#fff1dc", "#e0a45a", "#fffaf0", "#f0a04a", 1));
  // sleepy bubbles
  s.add(`<circle cx="458" cy="586" r="5" fill="#fff6e6" opacity="0.55"/><circle cx="448" cy="568" r="7.5" fill="#fff6e6" opacity="0.45"/><circle cx="436" cy="544" r="10" fill="#fff6e6" opacity="0.35"/>`);

  // SEWING BASKET foreground bottom-left
  s.add(
    `<ellipse cx="86" cy="794" rx="104" ry="16" fill="#241820" opacity="0.4"/>`,
    // basket body
    `<path d="M-8 724 C-6 768 28 794 82 794 C136 794 170 768 172 724 Z" fill="${s.linAt([[0, "#e0a86a"], [0.5, "#b87a46"], [1, "#7a4a2c"]], -8, 724, 172, 794)}"/>`,
    `<path d="M-4 726 C40 746 126 746 168 726" fill="none" stroke="#7a4a2c" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M24 746 C26 772 42 786 60 790 M140 746 C138 770 124 784 108 788" fill="none" stroke="#ffd8a8" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M26 734 L34 786 M56 742 L60 790 M90 744 L90 792 M122 742 L118 788 M148 734 L140 786" stroke="#6e4226" stroke-width="5" opacity="0.4" stroke-linecap="round"/>`,
    // handle arc
    `<path d="M6 724 C4 660 160 660 158 724" fill="none" stroke="#8a5630" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M6 724 C4 660 160 660 158 724" fill="none" stroke="#e0b07a" stroke-width="6" stroke-linecap="round"/>`,
    `<ellipse cx="82" cy="724" rx="86" ry="16" fill="#5a3620"/>`,
    // spools & fabric
    `<g transform="translate(34 704) rotate(-14)"><rect x="-15" y="-18" width="30" height="36" rx="4" fill="#fff3dc"/><rect x="-11" y="-26" width="22" height="8" rx="3" fill="#c98a4a"/><rect x="-11" y="18" width="22" height="8" rx="3" fill="#c98a4a"/><path d="M-13 -12 L13 -12 M-13 0 L13 0 M-13 12 L13 12" stroke="#ef8a8a" stroke-width="5"/></g>`,
    `<g transform="translate(78 712) rotate(8)"><rect x="-14" y="-17" width="28" height="34" rx="4" fill="#fff3dc"/><rect x="-10" y="-24" width="20" height="8" rx="3" fill="#c98a4a"/><rect x="-10" y="16" width="20" height="8" rx="3" fill="#c98a4a"/><path d="M-12 -10 L12 -10 M-12 2 L12 2 M-12 12 L12 12" stroke="#4aa8aa" stroke-width="5"/></g>`,
    `<g transform="translate(122 716) rotate(20)"><rect x="-13" y="-15" width="26" height="30" rx="4" fill="#fff3dc"/><rect x="-9" y="-22" width="18" height="8" rx="3" fill="#c98a4a"/><path d="M-11 -8 L11 -8 M-11 3 L11 3" stroke="#f6b840" stroke-width="5"/></g>`,
    // fabric roll & scissors
    `<path d="M118 690 C146 678 172 684 176 700 C170 714 146 720 120 712 Z" fill="#f6a8b8"/><path d="M132 688 L130 714 M150 686 L150 714" stroke="#fff6e6" stroke-width="4" opacity="0.7"/>`,
    `<path d="M20 690 L58 652 M28 692 L62 662" stroke="#c8d0d8" stroke-width="6" stroke-linecap="round"/><circle cx="22" cy="690" r="8" fill="none" stroke="#ef6f6c" stroke-width="5"/><circle cx="30" cy="696" r="8" fill="none" stroke="#ef6f6c" stroke-width="5"/>`,
  );
  // Tomato pincushion on quilt foreground
  s.add(
    `<g transform="translate(310 686)"><ellipse cx="0" cy="12" rx="26" ry="7" fill="#3a2430" opacity="0.25"/><circle r="20" fill="#e84a4a"/><path d="M-14 -8 C-8 -14 8 -14 14 -8" fill="none" stroke="#ff9a8a" stroke-width="4" stroke-linecap="round" opacity="0.7"/><path d="M0 -20 L-6 -28 L2 -24 L8 -30 L6 -19 Z" fill="#4f9a5a"/><circle cx="-6" cy="-6" r="2" fill="#fff6e6"/><circle cx="7" cy="-2" r="2" fill="#ffd166"/><circle cx="0" cy="7" r="2" fill="#7ac8c0"/><circle cx="-9" cy="5" r="2" fill="#b9a0d8"/></g>`,
  );
  // loose buttons & sparkles
  s.add(`<circle cx="250" cy="778" r="6" fill="#f6c470"/><circle cx="250" cy="778" r="2" fill="#b87a3e"/><circle cx="272" cy="786" r="5" fill="#5ab0b0"/><circle cx="272" cy="786" r="1.8" fill="#2f6a70"/><circle cx="430" cy="780" r="5.4" fill="#ef8a7a"/><circle cx="430" cy="780" r="2" fill="#b85a5a"/>`);
  s.add(dust(1683, 24, [40, 280], [240, 560], 130, ["#fff6d8", "#ffe6c0", "#fff"], { rMax: 2.4, sparkle: 0.18, oMin: 0.25, oMax: 0.65 }));
  s.add(sparkle(300, 92, 7, "#fff6e0", 0.85), sparkle(460, 250, 7, "#ffe9c0", 0.8), sparkle(152, 320, 6, "#fff6e6", 0.75), sparkle(566, 390, 6, "#fff3dc", 0.75));
  s.vignette(0.36, "#1e1428");
}

/* ================================================================== */
/* 169 — The Hot Bath                                                  */
/* ================================================================== */

/** Front-facing seated cat; origin at base center. */
function sittingCat(x: number, y: number, sc: number, fur: string, shade: string, belly: string, light: string, stripe: string, eyeC = "#3a5a2e"): string {
  return (
    `<g transform="translate(${f(x)} ${f(y)}) scale(${f(sc)})">` +
    `<ellipse cx="0" cy="4" rx="54" ry="12" fill="#140c14" opacity="0.25"/>` +
    `<path d="M34 -20 C74 -22 86 6 62 22 C50 28 36 28 24 24" fill="none" stroke="${shade}" stroke-width="17" stroke-linecap="round"/>` +
    `<path d="M40 -16 C66 -16 76 4 60 16" fill="none" stroke="${stripe}" stroke-width="5" stroke-linecap="round" opacity="0.55" stroke-dasharray="2 13"/>` +
    `<path d="M-40 0 C-56 -46 -44 -94 0 -96 C44 -94 56 -46 40 0 Z" fill="${fur}"/>` +
    `<ellipse cx="0" cy="-40" rx="26" ry="40" fill="${belly}"/>` +
    `<path d="M-38 -54 C-28 -60 -20 -60 -12 -58 M38 -54 C28 -60 20 -60 12 -58 M-34 -30 C-26 -34 -20 -34 -14 -32 M34 -30 C26 -34 20 -34 14 -32" fill="none" stroke="${stripe}" stroke-width="5.5" stroke-linecap="round" opacity="0.55"/>` +
    `<rect x="-26" y="-34" width="20" height="36" rx="10" fill="${fur}"/><rect x="6" y="-34" width="20" height="36" rx="10" fill="${fur}"/>` +
    `<ellipse cx="-16" cy="0" rx="13" ry="8" fill="${light}"/><ellipse cx="16" cy="0" rx="13" ry="8" fill="${light}"/>` +
    `<path d="M-16 -1 L-16 4 M-10 -1 L-10 4 M16 -1 L16 4 M10 -1 L10 4" stroke="${shade}" stroke-width="2" opacity="0.5" stroke-linecap="round"/>` +
    `<path d="M-38 -140 L-44 -180 L-16 -158 Z" fill="${shade}"/><path d="M38 -140 L44 -180 L16 -158 Z" fill="${shade}"/>` +
    `<path d="M-36 -146 L-40 -168 L-23 -156 Z" fill="#ffb3b8"/><path d="M36 -146 L40 -168 L23 -156 Z" fill="#ffb3b8"/>` +
    `<circle cx="0" cy="-128" r="46" fill="${fur}"/>` +
    `<path d="M-10 -170 L-6 -154 M0 -172 L1 -156 M10 -170 L7 -154 M-30 -144 L-26 -136 M30 -144 L26 -136" stroke="${stripe}" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
    `<ellipse cx="0" cy="-110" rx="24" ry="17" fill="${light}"/>` +
    `<ellipse cx="-18" cy="-132" rx="9.5" ry="11.5" fill="${eyeC}"/><ellipse cx="18" cy="-132" rx="9.5" ry="11.5" fill="${eyeC}"/>` +
    `<ellipse cx="-18" cy="-132" rx="4" ry="8" fill="#1e2a18"/><ellipse cx="18" cy="-132" rx="4" ry="8" fill="#1e2a18"/>` +
    `<circle cx="-21.5" cy="-136" r="3.2" fill="#fff"/><circle cx="14.5" cy="-136" r="3.2" fill="#fff"/>` +
    `<circle cx="-14.5" cy="-127" r="1.6" fill="#fff" opacity="0.75"/><circle cx="21.5" cy="-127" r="1.6" fill="#fff" opacity="0.75"/>` +
    `<path d="M-5 -114 L5 -114 L0 -109 Z" fill="#e8848a"/>` +
    `<path d="M0 -109 Q0 -102 -7 -104 M0 -109 Q0 -102 7 -104" fill="none" stroke="#6a3a3a" stroke-width="2.4" stroke-linecap="round"/>` +
    `<path d="M-22 -112 L-48 -108 M-22 -107 L-46 -98 M22 -112 L48 -108 M22 -107 L46 -98" fill="none" stroke="#fff6e6" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>` +
    `<circle cx="-30" cy="-114" r="7" fill="#ff9a8a" opacity="0.45"/><circle cx="30" cy="-114" r="7" fill="#ff9a8a" opacity="0.45"/>` +
    `</g>`
  );
}

export function card169(s: Scene): void {
  // Seafoam tiled wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#c8e8e0"], [0.45, "#a2d6ce"], [0.8, "#7fbab6"], [1, "#5e989c"]])}"/>`);
  let tileLight = "";
  let tileGrid = `<path d="${Array.from({ length: 14 }, (_, r) => `M0 ${r * 52} H600`).join(" ")}" stroke="#e8fbf6" stroke-width="3" opacity="0.55"/>`;
  for (let r = 0; r < 13; r++) {
    for (let c = 0; c < 11; c++) {
      if ((r + c) % 2 === 0) {
        tileLight += `<rect x="${c * 58 - (r % 2 ? 29 : 0)}" y="${r * 52}" width="58" height="52" fill="#ffffff" opacity="0.16"/>`;
      }
    }
    let v = "";
    for (let c = -1; c <= 11; c++) {
      const x = c * 58 + (r % 2 ? 29 : 0);
      v += `M${x} ${r * 52} L${x} ${r * 52 + 52} `;
    }
    tileGrid += `<path d="${v.trim()}" stroke="#e8fbf6" stroke-width="3" opacity="0.55"/>`;
  }
  s.add(tileLight, tileGrid);

  // Dusk window top-right
  s.add(
    `<path d="M432 240 L432 112 C432 52 536 52 536 112 L536 240 Z" fill="#fff6e6"/>`,
    `<path d="M444 228 L444 116 C444 66 524 66 524 116 L524 228 Z" fill="${s.lin([[0, "#1e2e5a"], [0.55, "#3e568a"], [1, "#7a7a9e"]])}"/>`,
    starfield(1691, 10, [448, 74, 520, 180], ["#fff6d8", "#cfe6fa"], { rMax: 1.6, sparkle: 0.25, sparkleR: 4 }),
    crescent(502, 104, 15, "#fff0c0", 24, 0.95),
    `<path d="M484 72 L484 228 M444 160 L524 160" stroke="#fff6e6" stroke-width="6"/>`,
    `<path d="M424 238 L544 238 L534 256 L434 256 Z" fill="#e8d8c0"/>`,
    `<path d="M432 70 L432 112 C432 62 480 54 500 62" fill="#fff" opacity="0.14"/>`,
  );
  // small shelf top-left with bottles
  s.add(
    `<rect x="26" y="150" width="164" height="14" rx="6" fill="#c98a5a"/><rect x="26" y="150" width="164" height="5" rx="2.5" fill="#ffe0b0"/>`,
    `<g transform="translate(56 150)"><rect x="-17" y="-56" width="34" height="56" rx="9" fill="#ffb8c8"/><rect x="-12" y="-70" width="24" height="16" rx="4" fill="#fff3dc"/><rect x="-13" y="-42" width="26" height="22" rx="4" fill="#fff6e6" opacity="0.85"/><path d="M-13 -16 C-6 -10 6 -10 13 -16" fill="none" stroke="#fff" stroke-width="3.5" opacity="0.6"/></g>`,
    `<g transform="translate(102 150)"><rect x="-18" y="-44" width="36" height="44" rx="9" fill="#a8e0d8" opacity="0.85"/><rect x="-11" y="-58" width="22" height="15" rx="4" fill="#d89a5a"/><ellipse cx="0" cy="-20" rx="15" ry="11" fill="#fff6e6" opacity="0.55"/><path d="M-16 -34 L-16 -10" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.6"/></g>`,
    `<g transform="translate(144 150)"><rect x="-14" y="-34" width="28" height="34" rx="7" fill="#fff6e6"/><rect x="-16" y="-42" width="32" height="10" rx="4" fill="#ef8a7a"/><circle cx="0" cy="-18" r="8" fill="#7ac8c0"/></g>`,
    `<g transform="translate(180 150)"><path d="M-13 -26 L13 -26 L10 0 L-10 0 Z" fill="#ef8a6a"/></g>`,
    frond(180, 126, 26, -126, "#4f9a6a", "#8fd49a", 3), frond(180, 126, 28, -56, "#3f8a5a", "#8fd49a", 3),
    // small hanging bath brush on right wall below window
    `<path d="M558 286 L558 310" stroke="#b87a3e" stroke-width="4"/><rect x="540" y="310" width="36" height="60" rx="12" fill="#d89a5a"/><path d="M532 328 L584 328 L580 372 L536 372 Z" fill="#f6e2c0"/><path d="M540 340 L540 362 M550 338 L550 364 M560 338 L560 364 M570 338 L570 364 M578 340 L578 362" stroke="#b87a3e" stroke-width="3" opacity="0.6" stroke-linecap="round"/>`,
  );

  // Floor: warm checker tiles
  s.add(`<rect x="0" y="666" width="600" height="134" fill="#f0d8b8"/>`);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 9; c++) {
      if ((r + c) % 2 === 0) {
        s.add(`<path d="M${c * 76 - (r % 2 ? 38 : 0)} ${666 + r * 46} l76 0 l10 46 l-84 0 Z" fill="#e8a890" opacity="0.85"/>`);
      }
    }
  }
  s.add(`<path d="M0 666 L600 666" stroke="#fff6e6" stroke-width="8"/>`);
  s.add(`<path d="M-20 712 L620 712 M-20 762 L620 762" stroke="#fff6e6" stroke-width="4" opacity="0.6"/>`);

  // Soft warm glow (candle) & cool bath glow
  s.add(s.halo(56, 470, 220, "#ffcf7a", 0.55, 0.4));

  // FAUCET (brass) at left of tub
  s.add(
    `<path d="M104 470 L104 404 C104 372 140 372 142 400 L142 430" fill="none" stroke="#b8842e" stroke-width="18" stroke-linecap="round"/>`,
    `<path d="M104 470 L104 404 C104 372 140 372 142 400 L142 430" fill="none" stroke="#f0c060" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M92 470 L116 470 L114 502 L94 502 Z" fill="#d89a3a"/>`,
    `<circle cx="82" cy="456" r="15" fill="#e8b050"/><path d="M82 444 L82 468 M70 456 L94 456" stroke="#a86e1e" stroke-width="6" stroke-linecap="round"/><circle cx="82" cy="456" r="6" fill="#ffe08a"/>`,
    `<circle cx="128" cy="456" r="15" fill="#e8b050"/><path d="M128 444 L128 468 M116 456 L140 456" stroke="#a86e1e" stroke-width="6" stroke-linecap="round"/><circle cx="128" cy="456" r="6" fill="#ffe08a"/>`,
    // drip
    `<path d="M142 442 C136 452 142 460 148 456 C152 452 148 446 142 442 Z" fill="#bfe8f0" opacity="0.9"/>`,
  );

  // CLAWFOOT TUB
  const tubCx = 326;
  s.add(
    `<ellipse cx="${tubCx}" cy="672" rx="216" ry="24" fill="#2a3a40" opacity="0.35"/>`,
    // claw feet
    `<path d="M180 628 C168 648 160 662 172 680 C190 684 210 678 214 662 C212 646 204 632 200 620 Z" fill="#d89a3a"/><path d="M184 644 C176 656 176 666 186 672 C198 674 206 668 206 658" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M440 624 C428 644 420 658 432 676 C450 680 470 674 474 658 C472 642 464 628 460 616 Z" fill="#d89a3a"/><path d="M444 640 C436 652 436 662 446 668 C458 670 466 664 466 654" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/>`,
    `<circle cx="190" cy="676" r="13" fill="#b87a2e"/><circle cx="452" cy="672" r="13" fill="#b87a2e"/>`,
    // tub body
    `<path d="M100 436 C102 524 126 598 184 632 C252 664 404 660 474 626 C522 598 546 520 552 436 Z" fill="${s.linAt([[0, "#ffffff"], [0.28, "#fbf4e8"], [0.62, "#e8dcc8"], [1, "#b8b0a8"]], 100, 436, 552, 650)}"/>`,
    // subtle vertical ribs
    `<path d="M150 470 C152 532 168 584 200 612 M214 480 C214 540 224 588 248 616 M442 480 C442 540 430 588 406 616 M506 470 C504 532 488 584 456 612" fill="none" stroke="#c8bcae" stroke-width="5" opacity="0.45" stroke-linecap="round"/>`,
    // shine
    `<path d="M134 474 C138 528 156 574 188 602" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M220 492 C222 534 230 566 244 590" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`,
    // tub rim
    `<ellipse cx="${tubCx}" cy="436" rx="238" ry="60" fill="#fffaf0"/>`,
    `<ellipse cx="${tubCx}" cy="436" rx="238" ry="60" fill="none" stroke="#c8bcae" stroke-width="6"/>`,
    `<ellipse cx="${tubCx}" cy="440" rx="214" ry="48" fill="#7ab8bc"/>`,
    `<ellipse cx="${tubCx}" cy="444" rx="196" ry="40" fill="#a8dbe0"/>`,
  );
  // bubbles mound in tub
  const br = rng(1692);
  const bcols = ["#ffffff", "#fffaf0", "#eaf8fa", "#dff2f6"];
  for (let i = 0; i < 46; i++) {
    const t = br();
    const bx = 154 + t * 344;
    const arch = Math.sin(t * Math.PI);
    const maxLift = 120 * arch + 22;
    const by = 434 - br() * maxLift;
    const rr = 22 + br() * 26 * (0.6 + arch * 0.5);
    const c = bcols[Math.floor(br() * bcols.length)];
    s.add(`<circle cx="${f(bx)}" cy="${f(by)}" r="${f(rr)}" fill="${c}" opacity="0.97"/>`);
  }
  // front bubbles (overlap rim)
  for (let i = 0; i < 22; i++) {
    const t = br();
    const bx = 128 + t * 396;
    const arch = Math.sin(t * Math.PI);
    const by = 440 + br() * 26 * (0.4 + arch * 0.5);
    const rr = 18 + br() * 20;
    s.add(`<circle cx="${f(bx)}" cy="${f(by)}" r="${f(rr)}" fill="${bcols[Math.floor(br() * bcols.length)]}" opacity="0.97"/>`);
  }
  // bubble highlights & tiny bubbles
  for (let i = 0; i < 26; i++) {
    const t = br();
    const bx = 150 + t * 352;
    const by = 384 - br() * 76 * Math.sin(t * Math.PI);
    s.add(`<path d="M${f(bx - 7)} ${f(by - 3)} A9 9 0 0 1 ${f(bx + 1)} ${f(by - 9)}" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>`);
  }
  for (const [bx, by, brr] of [[188, 336, 12], [246, 300, 9], [278, 350, 13], [330, 310, 10], [414, 344, 12], [464, 320, 8], [222, 372, 9], [382, 372, 9], [302, 330, 7], [130, 416, 14], [512, 414, 12], [470, 432, 10]] as const) {
    s.add(bubble(bx, by, brr, "#eafcff", 0.92));
  }

  // RUBBER DUCK on bubbles
  s.add(
    `<g transform="translate(382 342) rotate(-7)">` +
    `<ellipse cx="0" cy="24" rx="44" ry="16" fill="#ffffff" opacity="0.9"/>` +
    `<path d="M42 -8 C62 -14 68 -34 60 -48 C50 -40 46 -26 36 -20 Z" fill="#f6b820"/>` +
    `<path d="M-44 8 C-40 -22 -8 -34 16 -24 C38 -16 46 6 36 22 C14 38 -30 34 -44 8 Z" fill="${s.linAt([[0, "#fff08a"], [0.5, "#ffd23f"], [1, "#e8a020"]], -44, -20, 40, 34)}"/>` +
    `<path d="M-26 -2 C-20 -14 -4 -18 8 -14 C-2 -6 -14 4 -26 8 Z" fill="#ffe680" opacity="0.8"/>` +
    `<path d="M-12 6 C8 0 24 4 32 14 C16 22 -4 22 -16 16 Z" fill="#f0b020" opacity="0.75"/>` +
    `<circle cx="18" cy="-34" r="26" fill="#ffd23f"/>` +
    `<circle cx="24" cy="-40" r="5" fill="#2a2230"/><circle cx="25.6" cy="-42" r="1.8" fill="#fff"/>` +
    `<path d="M40 -34 C60 -38 68 -28 62 -22 C54 -18 44 -22 38 -26 Z" fill="#f08a2a"/><path d="M42 -29 C52 -31 58 -28 60 -25" stroke="#c96a1e" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    `<circle cx="6" cy="-22" r="7" fill="#ff9a8a" opacity="0.45"/>` +
    `<path d="M-22 -14 C-14 -24 -2 -28 8 -24" fill="none" stroke="#fff6c0" stroke-width="6" stroke-linecap="round" opacity="0.75"/>` +
    `</g>`,
  );
  // steam rising from tub
  s.add(wisp(250, 330, 190, 26, "#fffdf6", 11, 0.42), wisp(330, 300, 216, 30, "#fffaf0", 12, 0.38), wisp(410, 326, 178, 24, "#fffdf6", 10, 0.34), wisp(290, 270, 120, 20, "#ffffff", 7, 0.28));

  // Floating bubbles
  for (const [bx, by, brr] of [[152, 262, 20], [198, 196, 13], [270, 128, 24], [340, 190, 11], [430, 132, 17], [492, 232, 14], [548, 178, 10], [76, 312, 12], [366, 92, 9], [514, 110, 8], [228, 96, 8], [142, 172, 7]] as const) {
    s.add(bubble(bx, by, brr, "#eafcff", 0.9));
  }

  // Candle on stool (left)
  s.add(
    // stool
    `<rect x="14" y="570" width="14" height="128" rx="6" fill="#8a5a3e"/><rect x="86" y="570" width="14" height="128" rx="6" fill="#8a5a3e"/>`,
    `<rect x="36" y="628" width="46" height="10" rx="5" fill="#8a5a3e"/>`,
    `<ellipse cx="58" cy="566" rx="58" ry="16" fill="#a86a44"/>`,
    `<ellipse cx="58" cy="560" rx="58" ry="16" fill="#e0a86a"/>`,
    `<ellipse cx="58" cy="560" rx="44" ry="10" fill="none" stroke="#b87a4a" stroke-width="3" opacity="0.55"/>`,
    // candle jar
    `<ellipse cx="58" cy="556" rx="30" ry="8" fill="#7a4a2a" opacity="0.35"/>`,
    `<path d="M32 558 L32 486 C32 472 84 472 84 486 L84 558 C72 564 44 564 32 558 Z" fill="#ffe6b0" opacity="0.55"/>`,
    `<path d="M38 554 L38 504 C38 494 78 494 78 504 L78 554 C68 558 48 558 38 554 Z" fill="#fff3d0"/>`,
    `<path d="M38 520 C50 526 66 526 78 520" fill="none" stroke="#ffe0a0" stroke-width="4" opacity="0.8"/>`,
    `<path d="M32 558 L32 490" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.55" stroke-linecap="round"/>`,
    `<ellipse cx="58" cy="486" rx="26" ry="7" fill="#fff6e0" opacity="0.7"/>`,
    // wick & flame
    `<path d="M58 500 L58 512" stroke="#5a3a2a" stroke-width="4" stroke-linecap="round"/>`,
    s.halo(58, 478, 86, "#ffcf6b", 0.8, 0.35),
    `<path d="M58 504 C46 492 48 474 58 460 C68 474 70 492 58 504 Z" fill="#ffb02e"/>`,
    `<path d="M58 500 C52 492 52 480 58 470 C64 480 64 492 58 500 Z" fill="#fff3a0"/>`,
    `<circle cx="58" cy="488" r="4" fill="#fffdf0"/>`,
    `<circle cx="58" cy="476" r="36" fill="#ffe6a0" opacity="0.35"/>`,
  );
  // folded towels bottom-left
  s.add(
    `<ellipse cx="70" cy="792" rx="74" ry="12" fill="#1a2a2e" opacity="0.35"/>`,
    `<rect x="8" y="760" width="124" height="26" rx="12" fill="#5ab0b0"/><rect x="8" y="760" width="124" height="9" rx="4.5" fill="#a8e0dc" opacity="0.7"/>`,
    `<rect x="16" y="738" width="108" height="24" rx="11" fill="#fff6e6"/><rect x="16" y="738" width="108" height="8" rx="4" fill="#ffffff" opacity="0.8"/>`,
    `<rect x="10" y="716" width="120" height="24" rx="11" fill="#f08a8a"/><rect x="10" y="716" width="120" height="8" rx="4" fill="#ffb8b0" opacity="0.75"/>`,
    `<path d="M36 716 L36 764 M76 716 L76 764 M104 738 L104 786" stroke="#fff6e6" stroke-width="3" opacity="0.55" stroke-dasharray="4 6"/>`,
  );
  // soap bar on tub rim & small bottle
  s.add(
    `<g transform="translate(140 398) rotate(-12)"><rect x="-26" y="-12" width="52" height="24" rx="9" fill="#ffb3c0"/><rect x="-26" y="-12" width="52" height="9" rx="4.5" fill="#ffd6dc"/><ellipse cx="-8" cy="0" rx="10" ry="4" fill="#fff6e6" opacity="0.6"/></g>`,
    `<g transform="translate(500 416)"><rect x="-15" y="-42" width="30" height="42" rx="8" fill="#ffd9a0" opacity="0.85"/><rect x="-10" y="-54" width="20" height="14" rx="4" fill="#d87a5a"/><ellipse cx="0" cy="-20" rx="12" ry="10" fill="#fff6e6" opacity="0.6"/></g>`,
  );

  // BATH MAT & CAT (bottom-right)
  s.add(
    `<ellipse cx="476" cy="762" rx="112" ry="30" fill="#1a2a2e" opacity="0.3"/>`,
    `<ellipse cx="476" cy="756" rx="112" ry="30" fill="#ef8a7a"/>`,
    `<ellipse cx="476" cy="756" rx="94" ry="24" fill="#ffb39c"/>`,
    `<ellipse cx="476" cy="756" rx="70" ry="17" fill="none" stroke="#fff6e6" stroke-width="4" opacity="0.75" stroke-dasharray="6 8"/>`,
  );
  for (let i = 0; i < 15; i++) {
    const a = Math.PI * (0.05 + (i / 14) * 0.9);
    const fx = 476 + Math.cos(a) * 108;
    const fy = 756 + Math.sin(a) * 28 + 4;
    s.add(`<path d="M${f(fx)} ${f(fy)} L${f(fx + Math.cos(a) * 9)} ${f(fy + 9)}" stroke="#fff6e6" stroke-width="4" stroke-linecap="round"/>`);
  }
  s.add(sittingCat(472, 782, 0.78, "#c4ccd4", "#8e9aa8", "#e8eef0", "#fffaf0", "#7e8a98", "#3a6a4a"));
  // tiny hearts & sparkles
  s.add(heart(408, 604, 8, "#ff9fb8", 'opacity="0.85"'), heart(424, 582, 6, "#ffd1c8", 'opacity="0.75"'));
  s.add(sparkle(356, 236, 8, "#fffbe8", 0.85), sparkle(114, 206, 7, "#fff6dc", 0.8), sparkle(566, 320, 6, "#fff6e0", 0.8), sparkle(300, 88, 7, "#ffffff", 0.8), sparkle(228, 148, 6, "#eafcff", 0.85));
  s.vignette(0.34, "#14282c");
}

/* ================================================================== */
/* 170 — The Lemonade Stand                                            */
/* ================================================================== */

export function card170(s: Scene): void {
  // Summer sky
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#7ac8ee"], [0.35, "#a8e0f4"], [0.55, "#dff4f0"], [0.7, "#fff3c4"], [1, "#8fd46a"]])}"/>`);
  // Sun top-right
  s.add(s.halo(508, 88, 190, "#fff6b8", 0.9, 0.36));
  s.add(`<circle cx="508" cy="86" r="46" fill="#fff3a0"/>`, `<circle cx="508" cy="86" r="64" fill="#fff6b8" opacity="0.35"/>`);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.26;
    s.add(`<line x1="${f(508 + Math.cos(a) * 68)}" y1="${f(86 + Math.sin(a) * 68)}" x2="${f(508 + Math.cos(a) * 92)}" y2="${f(86 + Math.sin(a) * 92)}" stroke="#fff3a0" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`);
  }
  s.add(cloud(122, 150, 190, "#ffffff", 0.9), cloud(300, 108, 130, "#ffffff", 0.8), cloud(430, 206, 150, "#ffffff", 0.75), cloud(60, 260, 110, "#fffaf0", 0.65));
  // birds
  s.add(`<path d="M260 186 Q268 178 276 186 Q284 178 292 186 M310 156 Q316 150 322 156 Q328 150 334 156" fill="none" stroke="#5a7a9a" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>`);

  // Rolling hills & meadow
  s.add(ridge([[0, 392], [100, 356], [210, 380], [320, 350], [440, 378], [540, 356], [600, 372]], "#8fd08a", 820, { opacity: 0.9 }));
  s.add(ridge([[0, 436], [120, 412], [250, 432], [390, 408], [520, 430], [600, 416]], "#6ec07a", 820));
  s.add(`<rect x="0" y="470" width="600" height="330" fill="${s.lin([[0, "#8fd46a"], [0.4, "#6aba5a"], [0.8, "#4a9a4a"], [1, "#2f7a3e"]])}"/>`);
  s.add(ridge([[0, 520], [120, 500], [260, 520], [420, 498], [600, 516]], "#7aca62", 820, { opacity: 0.7 }));

  // Picket fence behind stand
  for (let i = 0; i < 17; i++) {
    const fx = 14 + i * 36;
    s.add(`<path d="M${fx} 508 L${fx} 432 L${fx + 9} 420 L${fx + 18} 432 L${fx + 18} 508 Z" fill="#fffaf0"/><path d="M${fx + 13} 430 L${fx + 13} 506" stroke="#e0d4c0" stroke-width="2.4" opacity="0.65"/>`);
  }
  s.add(`<rect x="0" y="448" width="600" height="12" fill="#f0e6d2"/><rect x="0" y="486" width="600" height="12" fill="#e8dcc8"/>`);

  // LEMON TREE top-left
  s.add(
    `<path d="M96 520 C92 440 94 360 88 292 L112 292 C112 360 114 440 120 520 Z" fill="${s.linAt([[0, "#b87a4a"], [0.6, "#8a5632"], [1, "#5e3a24"]], 88, 290, 120, 520)}"/>`,
    `<path d="M100 400 C84 376 68 364 52 356 M104 360 C124 336 144 326 162 320" fill="none" stroke="#8a5632" stroke-width="12" stroke-linecap="round"/>`,
  );
  s.add(s.halo(96, 236, 180, "#8fd45a", 0.25, 0.45));
  s.add(
    foliageCluster(64, 240, 56, ["#3f8a4a", "#4f9a52", "#5aaa5a", "#6ab862"], 1701, 12),
    foliageCluster(136, 232, 56, ["#3f8a4a", "#4f9a52", "#5aaa5a", "#7cc46a"], 1702, 12),
    foliageCluster(98, 190, 62, ["#4f9a52", "#5aaa5a", "#6ab862", "#7cc46a"], 1703, 14),
    foliageCluster(44, 300, 36, ["#3f8a4a", "#4f9a52", "#5aaa5a"], 1704, 7),
    foliageCluster(158, 296, 36, ["#4f9a52", "#5aaa5a", "#6ab862"], 1705, 7),
  );
  // lemons on tree
  for (const [lx, ly, lr, lrot] of [[52, 214, 1, -24], [118, 168, 1, 16], [152, 244, 0.95, 30], [84, 282, 0.9, -12], [176, 300, 0.8, 8], [38, 278, 0.8, -30], [102, 220, 0.9, 20], [64, 336, 0.75, 4]] as const) {
    s.add(lemon(lx, ly, lr, lrot));
  }
  s.add(
    leaf(126, 186, 26, -40, "#3f8a4a", "#8fd48a"), leaf(70, 232, 24, -140, "#3f8a4a", "#8fd48a"), leaf(160, 264, 24, -20, "#4f9a52", "#8fd48a"), leaf(112, 306, 22, -70, "#4f9a52", "#8fd48a"),
  );

  // Bunting across top
  s.add(bunting(26, 52, 574, 76, 44, 13, ["#ef6f6c", "#ffd166", "#7ac8c0", "#fff6e6", "#f6a05a", "#ff9fb8"], 24));

  // STAND
  // back posts & awning
  s.add(
    `<rect x="134" y="330" width="16" height="250" fill="#c98a52"/><rect x="134" y="330" width="5" height="250" fill="#ffd8a8" opacity="0.6"/>`,
    `<rect x="450" y="330" width="16" height="250" fill="#c98a52"/><rect x="450" y="330" width="5" height="250" fill="#ffd8a8" opacity="0.6"/>`,
    // awning canopy striped yellow & cream, scalloped
    `<path d="M96 274 L504 274 L530 338 L70 338 Z" fill="#ffd23f"/>`,
    `<g clip-path="${s.clipRaw(`<path d="M96 274 L504 274 L530 338 L70 338 Z"/>`)}">` + [0, 2, 4, 6, 8].map((i) => `<path d="M${100 + i * 52} 270 L${80 + i * 52} 344 L${106 + i * 52} 344 L${126 + i * 52} 270 Z" fill="#fff6e6"/>`).join("") + `</g>`,
    // scalloped valance
    ...Array.from({ length: 10 }, (_, i) => `<circle cx="${86 + i * 47.5}" cy="338" r="24" fill="${i % 2 ? "#ffd23f" : "#fff6e6"}"/>`),
    `<path d="M70 338 L530 338" stroke="#e0a82a" stroke-width="4" opacity="0.5"/>`,
    `<rect x="64" y="330" width="472" height="12" rx="6" fill="#e8a82a"/>`,
    // pole finials
    `<circle cx="82" cy="270" r="12" fill="#e8846a"/><circle cx="522" cy="270" r="12" fill="#7ac8c0"/>`,
  );
  // hanging sign with lemon emblem (no text)
  s.add(
    `<path d="M270 356 L300 330 M342 356 L312 330" stroke="#8a5a3a" stroke-width="4"/>`,
    `<rect x="256" y="356" width="100" height="56" rx="14" fill="#fff6e6" stroke="#e0a82a" stroke-width="5"/>`,
    `<circle cx="306" cy="384" r="20" fill="#fff3c8"/>`,
    lemon(306, 384, 0.62, -12), leaf(318, 374, 14, -40, "#4f9a52", "#8fd48a"),
    `<circle cx="270" cy="384" r="4" fill="#ffd23f"/><circle cx="342" cy="384" r="4" fill="#ffd23f"/>`,
  );

  // GIRL behind counter (left)
  s.add(
    `<g transform="translate(216 562)">` +
    // torso: cream tee + teal overalls
    `<path d="M-46 0 C-50 -44 -36 -70 0 -72 C36 -70 50 -44 46 0 Z" fill="#fff6e6"/>` +
    `<path d="M-32 -66 L-28 -34 M30 -66 L28 -34" stroke="#3f9a9a" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M-36 -40 C-18 -50 18 -50 36 -40 L40 0 L-40 0 Z" fill="#4aa8aa"/>` +
    `<circle cx="-20" cy="-32" r="4.6" fill="#ffd166"/><circle cx="18" cy="-32" r="4.6" fill="#ffd166"/>` +
    // braids behind
    `<path d="M-40 -104 C-58 -92 -62 -66 -56 -46" fill="none" stroke="#8a5636" stroke-width="16" stroke-linecap="round"/><circle cx="-56" cy="-44" r="10" fill="#ef6f6c"/>`,
    `<path d="M40 -104 C58 -92 62 -66 56 -46" fill="none" stroke="#8a5636" stroke-width="16" stroke-linecap="round"/><circle cx="56" cy="-44" r="10" fill="#ef6f6c"/>`,
    // head
    `<circle cx="0" cy="-108" r="38" fill="#f8cfa8"/>` +
    // hair fringe
    `<path d="M-38 -112 C-36 -140 -14 -150 0 -148 C16 -150 36 -140 38 -112 C24 -126 8 -128 -2 -126 C-14 -126 -28 -122 -38 -112 Z" fill="#8a5636"/>` +
    // straw hat
    `<ellipse cx="0" cy="-140" rx="64" ry="17" fill="#f6d488"/><ellipse cx="0" cy="-142" rx="64" ry="15" fill="#ffe6a8"/>` +
    `<path d="M-34 -142 C-34 -172 34 -172 34 -142 Z" fill="#f6d488"/><path d="M-34 -142 C-14 -150 14 -150 34 -142" fill="none" stroke="#ef6f6c" stroke-width="10"/>` +
    `<path d="M34 -144 C48 -136 52 -122 48 -110" fill="none" stroke="#ef6f6c" stroke-width="6" stroke-linecap="round"/>` +
    `<path d="M-26 -158 C-14 -166 14 -166 26 -158" fill="none" stroke="#fff3c8" stroke-width="4" stroke-linecap="round" opacity="0.8"/>` +
    // face
    `<circle cx="-14" cy="-106" r="4.8" fill="#3a2430"/><circle cx="14" cy="-106" r="4.8" fill="#3a2430"/><circle cx="-15.6" cy="-108" r="1.7" fill="#fff"/><circle cx="12.4" cy="-108" r="1.7" fill="#fff"/>` +
    `<circle cx="-24" cy="-96" r="7.5" fill="#ff9a8a" opacity="0.55"/><circle cx="24" cy="-96" r="7.5" fill="#ff9a8a" opacity="0.55"/>` +
    `<circle cx="-8" cy="-98" r="1.5" fill="#c98a6a"/><circle cx="2" cy="-96" r="1.5" fill="#c98a6a"/><circle cx="10" cy="-99" r="1.5" fill="#c98a6a"/>` +
    `<path d="M-10 -92 Q0 -80 10 -92 Z" fill="#c94a4a"/><path d="M-6 -90 Q0 -86 6 -90" fill="none" stroke="#fff6e6" stroke-width="2.2"/>` +
    // arm holding a glass of lemonade out to right
    `<path d="M36 -46 C62 -42 78 -26 86 -8" fill="none" stroke="#fff6e6" stroke-width="24" stroke-linecap="round"/>` +
    `<circle cx="88" cy="-4" r="12" fill="#f8cfa8"/>` +
    `<g transform="translate(98 -14) rotate(8)">` +
    `<path d="M-16 -32 L16 -32 L12 4 L-12 4 Z" fill="#e8fbff" opacity="0.7"/>` +
    `<path d="M-14 -24 L14 -24 L10 0 L-10 0 Z" fill="#ffe066"/>` +
    `<ellipse cx="0" cy="-24" rx="14" ry="4.5" fill="#fff0a0"/>` +
    `<circle cx="4" cy="-18" r="7" fill="#fff6c8" stroke="#ffd23f" stroke-width="3"/>` +
    `<path d="M6 -26 L14 -52" stroke="#ef6f6c" stroke-width="4" stroke-linecap="round"/>` +
    `</g>` +
    `</g>`,
  );

  // BOY behind counter (right)
  s.add(
    `<g transform="translate(386 562)">` +
    // torso coral shirt + striped apron? yellow shirt with collar
    `<path d="M-46 0 C-50 -42 -36 -68 0 -70 C36 -68 50 -42 46 0 Z" fill="#ffd166"/>` +
    `<path d="M-16 -68 L0 -52 L16 -68" fill="none" stroke="#e8a82a" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="0" cy="-34" r="5" fill="#fff6e6"/><circle cx="0" cy="-16" r="5" fill="#fff6e6"/>` +
    // head
    `<circle cx="0" cy="-106" r="36" fill="#f8cfa8"/>` +
    `<circle cx="-34" cy="-108" r="8" fill="#e8b088"/><circle cx="34" cy="-108" r="8" fill="#e8b088"/>` +
    // hair & cap
    `<path d="M-36 -112 C-34 -136 -12 -144 2 -142 C18 -144 34 -134 36 -112 C22 -124 6 -126 -6 -124 C-18 -124 -28 -120 -36 -112 Z" fill="#6a4230"/>` +
    `<path d="M-36 -134 C-34 -164 -6 -172 12 -166 C30 -160 38 -146 36 -134 Z" fill="#ef6f6c"/>` +
    `<path d="M8 -138 C32 -140 54 -134 62 -126 C50 -118 26 -120 6 -128 Z" fill="#d85a5a"/>` +
    `<circle cx="0" cy="-170" r="7" fill="#ffd166"/>` +
    // face
    `<path d="M-22 -108 Q-14 -100 -6 -108 M6 -108 Q14 -100 22 -108" fill="none" stroke="#3a2430" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="-24" cy="-96" r="7.5" fill="#ff9a8a" opacity="0.55"/><circle cx="24" cy="-96" r="7.5" fill="#ff9a8a" opacity="0.55"/>` +
    `<path d="M-12 -90 Q0 -76 12 -90 Z" fill="#c94a4a"/><path d="M-8 -88 Q0 -82 8 -88" fill="none" stroke="#fff6e6" stroke-width="2.4"/>` +
    // arm waving
    `<path d="M36 -46 C64 -52 80 -74 88 -94" fill="none" stroke="#ffd166" stroke-width="24" stroke-linecap="round"/>` +
    `<circle cx="90" cy="-98" r="13" fill="#f8cfa8"/>` +
    `<path d="M76 -108 Q82 -122 90 -114 M86 -114 Q94 -128 100 -114 M94 -112 Q104 -122 106 -108" fill="none" stroke="#f8cfa8" stroke-width="7" stroke-linecap="round"/>` +
    `</g>`,
  );

  // Counter top + front panel
  s.add(
    `<rect x="108" y="560" width="384" height="24" rx="10" fill="#c98a52"/>`,
    `<rect x="108" y="556" width="384" height="16" rx="8" fill="#f0c07a"/>`,
    `<rect x="108" y="556" width="384" height="5" rx="2.5" fill="#fff0c8" opacity="0.85"/>`,
    // front panel
    `<rect x="128" y="582" width="344" height="176" rx="12" fill="${s.linAt([[0, "#e0a86a"], [0.5, "#c98a52"], [1, "#8a5a32"]], 128, 582, 472, 758)}"/>`,
    `<rect x="128" y="582" width="344" height="176" rx="12" fill="none" stroke="#8a5a32" stroke-width="5"/>`,
    // planks
    `<path d="M242 584 L242 756 M300 584 L300 756 M358 584 L358 756" stroke="#8a5a32" stroke-width="4" opacity="0.45"/>`,
    `<path d="M136 622 C240 630 360 630 464 622 M136 700 C240 708 360 708 464 700" stroke="#7a4a2a" stroke-width="3" opacity="0.35" fill="none"/>`,
    // painted lemon emblem on front
    `<circle cx="300" cy="668" r="46" fill="#fff6e6" opacity="0.92"/><circle cx="300" cy="668" r="46" fill="none" stroke="#7ac8c0" stroke-width="5"/>`,
    lemon(296, 668, 1.0, -14), leaf(312, 650, 22, -44, "#4f9a52", "#8fd48a"), leaf(322, 674, 20, 24, "#3f8a4a", "#8fd48a"),
    // little hearts & flowers painted on panel
    heart(190, 632, 8, "#ef6f6c", 'opacity="0.8"'), heart(412, 634, 8, "#ef6f6c", 'opacity="0.8"'),
    `<circle cx="186" cy="716" r="6" fill="#7ac8c0"/><circle cx="412" cy="716" r="6" fill="#7ac8c0"/>`,
  );
  // front feet/posts
  s.add(`<rect x="120" y="752" width="22" height="34" rx="6" fill="#7a4a2a"/><rect x="458" y="752" width="22" height="34" rx="6" fill="#7a4a2a"/>`);

  // Items on counter
  // straw jar (left)
  s.add(
    `<g transform="translate(152 556)"><rect x="-20" y="-50" width="40" height="50" rx="9" fill="#d8f0ec" opacity="0.6"/><ellipse cx="0" cy="-50" rx="20" ry="6" fill="#ffffff" opacity="0.5"/>` +
    `<path d="M-10 -50 L-18 -96 M0 -50 L-4 -102 M10 -50 L16 -98 M-4 -50 L8 -104" stroke="#ef6f6c" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M-10 -50 L-18 -96 M0 -50 L-4 -102 M10 -50 L16 -98" stroke="#fff6e6" stroke-width="2" stroke-linecap="round" opacity="0.8"/>` +
    `<rect x="-16" y="-36" width="32" height="14" rx="3" fill="#fff6e6" opacity="0.85"/></g>`,
  );
  // Pitcher of lemonade (center-left)
  s.add(s.halo(278, 496, 100, "#ffe98a", 0.35, 0.45));
  s.add(
    `<g transform="translate(280 556)">` +
    `<ellipse cx="0" cy="4" rx="52" ry="10" fill="#5a3a20" opacity="0.3"/>` +
    // handle
    `<path d="M42 -96 C82 -96 86 -34 40 -30" fill="none" stroke="#bfe6e0" stroke-width="14" stroke-linecap="round"/>` +
    `<path d="M42 -96 C82 -96 86 -34 40 -30" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    // jug body
    `<path d="M-44 -118 L44 -118 C48 -100 58 -90 58 -56 C58 -16 44 0 0 0 C-44 0 -58 -16 -58 -56 C-58 -90 -48 -100 -44 -118 Z" fill="#e8fbff" opacity="0.72"/>` +
    // lemonade
    `<path d="M-50 -92 C-26 -82 26 -82 50 -92 C54 -56 54 -26 40 -10 C24 2 -24 2 -40 -10 C-54 -26 -54 -56 -50 -92 Z" fill="${s.linAt([[0, "#fff3a0"], [0.5, "#ffe066"], [1, "#f6c030"]], 0, -92, 0, 0)}"/>` +
    `<ellipse cx="0" cy="-92" rx="50" ry="11" fill="#fff6c0"/>` +
    // lemon slices & ice
    `<g transform="translate(-16 -60) rotate(-18)"><circle r="16" fill="#fff6c8" stroke="#ffd23f" stroke-width="5"/><path d="M0 0 L0 -11 M0 0 L9 -6 M0 0 L9 6 M0 0 L0 11 M0 0 L-9 6 M0 0 L-9 -6" stroke="#ffe066" stroke-width="3"/></g>` +
    `<g transform="translate(20 -38) rotate(22)"><circle r="14" fill="#fff6c8" stroke="#ffd23f" stroke-width="5"/><path d="M0 0 L0 -9 M0 0 L8 4 M0 0 L0 9 M0 0 L-8 4" stroke="#ffe066" stroke-width="3"/></g>` +
    `<rect x="-30" y="-80" width="20" height="18" rx="5" fill="#ffffff" opacity="0.55" transform="rotate(-12 -30 -80)"/>` +
    `<rect x="14" y="-72" width="16" height="14" rx="4" fill="#ffffff" opacity="0.45" transform="rotate(16 14 -72)"/>` +
    `<path d="M-44 -108 C-50 -78 -50 -40 -40 -18" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.7"/>` +
    `<ellipse cx="0" cy="-118" rx="44" ry="10" fill="#ffffff" opacity="0.8"/><ellipse cx="0" cy="-118" rx="34" ry="6" fill="#fff3a0" opacity="0.7"/>` +
    `</g>`,
  );
  // Stack of cups
  s.add(
    `<g transform="translate(352 556)">` +
    `<path d="M-18 -44 L26 -44 L20 0 L-12 0 Z" fill="#fff6e6"/><path d="M-18 -44 L26 -44 L24 -34 L-17 -34 Z" fill="#7ac8c0"/>` +
    `<ellipse cx="4" cy="-44" rx="22" ry="6" fill="#ffffff"/><ellipse cx="4" cy="-44" rx="15" ry="3.6" fill="#7ac8c0" opacity="0.6"/>` +
    `<path d="M-16 -22 L24 -22" stroke="#7ac8c0" stroke-width="4" opacity="0.7"/>` +
    `<path d="M-14 -38 L12 -38" stroke="#fff" stroke-width="3" opacity="0.7"/>` +
    `<path d="M-22 -54 L22 -54 L16 -10 L-16 -10 Z" fill="#fffaf0"/><path d="M-22 -54 L22 -54 L20 -44 L-21 -44 Z" fill="#ef8a7a"/>` +
    `</g>`,
  );
  // Bowl of lemons
  s.add(
    `<ellipse cx="430" cy="558" rx="52" ry="10" fill="#5a3a20" opacity="0.28"/>`,
    `<path d="M384 524 C386 548 404 560 430 560 C456 560 474 548 476 524 Z" fill="${s.linAt([[0, "#8fdcd4"], [1, "#2f9a9a"]], 384, 524, 476, 560)}"/>`,
    `<path d="M392 532 C394 544 404 552 416 556" fill="none" stroke="#d8fbf6" stroke-width="4.5" stroke-linecap="round" opacity="0.65"/>`,
    `<ellipse cx="430" cy="524" rx="46" ry="12" fill="#278a8a"/>`,
    lemon(412, 512, 0.86, -18), lemon(448, 510, 0.84, 20), lemon(430, 524, 0.8, 4),
    leaf(438, 494, 18, -40, "#4f9a52", "#8fd48a"),
  );

  // Foreground meadow, basket of lemons, daisies, grass
  s.add(ridge([[0, 772], [140, 750], [300, 768], [450, 746], [600, 762]], "#2f7a3e", 820));
  s.add(
    grassTuft(26, 794, 44, "#2a6e36"), grassTuft(578, 796, 44, "#2a6e36"), grassTuft(544, 792, 34, "#2f7a3e"), grassTuft(332, 796, 32, "#2f7a3e"),
    wildflower(40, 788, 56, 14, "#ffffff", "#ffd23f", "#2a6e36", 7, -4), wildflower(92, 796, 42, 11, "#ffd23f", "#e8843a", "#2a6e36", 7, 3),
    wildflower(512, 792, 50, 14, "#ffffff", "#ffd23f", "#2a6e36", 8, 4), wildflower(562, 796, 44, 12, "#ffd23f", "#e8843a", "#2a6e36", 7, -3),
    wildflower(470, 796, 38, 10, "#ffb3c8", "#ffe08a", "#2a6e36", 6, 2),
  );
  // basket with lemons bottom-left
  s.add(
    `<ellipse cx="148" cy="790" rx="76" ry="14" fill="#1a3a1e" opacity="0.4"/>`,
    `<path d="M84 744 C88 772 112 790 148 790 C184 790 208 772 212 744 Z" fill="${s.linAt([[0, "#e0a86a"], [0.5, "#b87a46"], [1, "#7a4a2c"]], 84, 744, 212, 790)}"/>`,
    `<path d="M84 744 C112 756 184 756 212 744" fill="none" stroke="#7a4a2c" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M100 754 L118 786 M128 760 L138 790 M160 760 L156 790 M188 754 L176 786" stroke="#7a4a2c" stroke-width="4" opacity="0.45" stroke-linecap="round"/>`,
    `<path d="M86 744 C84 690 212 690 210 744" fill="none" stroke="#a86a3a" stroke-width="12" stroke-linecap="round"/>`,
    `<ellipse cx="148" cy="744" rx="62" ry="12" fill="#5a3620"/>`,
    lemon(116, 730, 0.92, -22), lemon(152, 722, 0.98, 8), lemon(184, 732, 0.86, 28),
    leaf(160, 706, 20, -50, "#4f9a52", "#8fd48a"), leaf(130, 716, 18, -140, "#3f8a4a", "#8fd48a"),
  );
  // single glass of lemonade on grass right-bottom + lemon
  s.add(
    `<g transform="translate(414 780)">` +
    `<ellipse cx="0" cy="8" rx="34" ry="9" fill="#1a3a1e" opacity="0.4"/>` +
    `<path d="M-22 -58 L22 -58 L17 0 L-17 0 Z" fill="#e8fbff" opacity="0.65"/>` +
    `<path d="M-19 -42 L19 -42 L14 -3 L-14 -3 Z" fill="#ffe066"/>` +
    `<ellipse cx="0" cy="-42" rx="19" ry="6" fill="#fff6b8"/>` +
    `<circle cx="-4" cy="-24" r="11" fill="#fff6c8" stroke="#ffd23f" stroke-width="4"/><path d="M-4 -24 L-4 -33 M-4 -24 L3 -20 M-4 -24 L-4 -15 M-4 -24 L-11 -20" stroke="#ffe066" stroke-width="2.6"/>` +
    `<path d="M8 -58 L20 -92" stroke="#ef6f6c" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M-15 -52 L-12 -8" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>` +
    `</g>`,
    lemon(468, 786, 0.9, 12),
  );
  // little bee hovering near the lemon basket
  s.add(
    `<g transform="translate(226 700) rotate(-16) scale(0.9)"><ellipse cx="0" cy="0" rx="14" ry="10" fill="#ffd23f"/><path d="M-5 -9 L-5 9 M3 -10 L3 10" stroke="#3a2a1a" stroke-width="3.4"/><ellipse cx="-2" cy="-11" rx="10" ry="6" fill="#ffffff" opacity="0.75" transform="rotate(-24 -2 -11)"/><ellipse cx="4" cy="-12" rx="8" ry="5" fill="#ffffff" opacity="0.65" transform="rotate(18 4 -12)"/><circle cx="12" cy="-2" r="2.4" fill="#2a1c14"/><path d="M-12 -2 L-24 -8 M-12 2 L-26 -2" stroke="#3a2a1a" stroke-width="2.4" stroke-linecap="round"/><path d="M-40 0 C-34 -8 -30 8 -24 0 C-20 -8 -16 8 -10 0" fill="none" stroke="#3a2a1a" stroke-width="2" stroke-dasharray="3 5" opacity="0.5"/></g>`,
  );
  // butterflies
  s.add(
    `<g transform="translate(492 332) rotate(14)"><ellipse cx="-10" cy="-6" rx="12" ry="9" fill="#ffb3c8" transform="rotate(-24 -10 -6)"/><ellipse cx="10" cy="-6" rx="12" ry="9" fill="#ffd166" transform="rotate(24 10 -6)"/><ellipse cx="-8" cy="6" rx="8" ry="6" fill="#ff9fb8"/><ellipse cx="8" cy="6" rx="8" ry="6" fill="#ffb347"/><rect x="-1.6" y="-8" width="3.2" height="17" rx="1.6" fill="#4a3030"/></g>`,
    `<g transform="translate(210 304) rotate(-10) scale(0.7)"><ellipse cx="-10" cy="-6" rx="12" ry="9" fill="#fff6e6" transform="rotate(-24 -10 -6)"/><ellipse cx="10" cy="-6" rx="12" ry="9" fill="#a8e0f4" transform="rotate(24 10 -6)"/><ellipse cx="-8" cy="6" rx="8" ry="6" fill="#fff" /><ellipse cx="8" cy="6" rx="8" ry="6" fill="#8fd4ee"/><rect x="-1.6" y="-8" width="3.2" height="17" rx="1.6" fill="#4a3030"/></g>`,
  );
  // sun sparkles & meadow flowers dots
  s.add(scatter(1702, 26, [0, 600, 600, 790], ["#ffffff", "#ffe066", "#ffb3c8", "#fff6c8"], 2.2, 5, 0.5, 0.9));
  s.add(sparkle(566, 196, 8, "#fffbe8", 0.9), sparkle(156, 102, 7, "#fff6d8", 0.85), sparkle(432, 286, 6, "#fffbe8", 0.8), sparkle(52, 442, 6, "#fff6d8", 0.75));
  s.vignette(0.26, "#124a3a");
}

/* ================================================================== */
/* 171 — The Sleepy Train Ride                                         */
/* ================================================================== */

export function card171(s: Scene): void {
  // Warm wood-and-cream carriage interior
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#f8e8c8"], [0.35, "#efcf9e"], [0.72, "#dcaa74"], [1, "#a86a46"]])}"/>`);
  for (let i = 0; i < 6; i++) {
    s.add(`<rect x="${i * 112 + 8}" y="0" width="12" height="800" fill="#b87a4e" opacity="0.14"/>`);
    s.add(`<rect x="${i * 112 + 20}" y="0" width="3" height="800" fill="#fff3dc" opacity="0.35"/>`);
  }
  // ceiling panel
  s.add(
    `<path d="M0 0 L600 0 L600 86 C420 66 180 66 0 86 Z" fill="${s.lin([[0, "#fff3dc"], [1, "#f0d4a8"]])}"/>`,
    `<path d="M0 86 C180 66 420 66 600 86" fill="none" stroke="#c98a52" stroke-width="8"/>`,
    `<path d="M0 78 C180 58 420 58 600 78" fill="none" stroke="#fff6e6" stroke-width="4" opacity="0.8"/>`,
  );

  // BIG WINDOW with rolling hills
  s.add(s.halo(300, 270, 300, "#b8e4f0", 0.35, 0.45));
  const outClip = s.clipRaw(`<rect x="86" y="116" width="428" height="320" rx="16"/>`);
  s.add(`<g clip-path="${outClip}">`);
  s.add(`<rect x="86" y="116" width="428" height="320" fill="${s.lin([[0, "#7cc8ee"], [0.45, "#b8e6f4"], [0.75, "#e8f6e4"], [1, "#fff3c8"]])}"/>`);
  s.add(s.halo(446, 170, 100, "#fff6c0", 0.75, 0.38));
  s.add(`<circle cx="446" cy="166" r="30" fill="#fff6c8"/>`);
  s.add(cloud(184, 174, 134, "#ffffff", 0.92), cloud(330, 148, 104, "#ffffff", 0.85), cloud(112, 236, 110, "#ffffff", 0.72), cloud(468, 232, 100, "#ffffff", 0.7));
  s.add(`<path d="M236 198 Q244 190 252 198 Q260 190 268 198 M496 206 Q503 199 510 206 Q517 199 524 206" fill="none" stroke="#5a86a0" stroke-width="3.2" stroke-linecap="round" opacity="0.7"/>`);
  // far hills
  s.add(ridge([[86, 330], [170, 296], [260, 316], [350, 286], [444, 310], [520, 292]], "#7cc08a", 460));
  s.add(ridge([[86, 356], [180, 326], [300, 348], [420, 318], [520, 344]], "#5eaa6c", 460));
  // patchwork fields on the hillsides
  s.add(
    `<path d="M86 354 C164 330 232 352 302 340 C382 326 442 344 520 328 L520 366 C442 380 372 360 302 374 C222 388 152 366 86 390 Z" fill="#f6d46a"/>`,
    `<path d="M86 390 C160 366 240 390 320 376 C400 362 462 382 520 368 L520 402 C452 414 390 396 320 408 C240 420 160 398 86 420 Z" fill="#a8d46a"/>`,
    `<path d="M86 420 C160 398 240 420 320 408 C400 396 452 412 520 402 L520 430 C452 440 390 424 320 434 C240 444 160 426 86 446 Z" fill="#6aba5a"/>`,
    // crop rows
    `<path d="M118 372 L150 386 M156 364 L188 378 M196 358 L228 372 M244 350 L276 364 M292 348 L324 362 M342 340 L374 354 M392 336 L424 350 M442 332 L470 344 M486 328 L512 338" stroke="#e0a83a" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M130 402 L162 416 M174 398 L206 412 M222 392 L254 406 M270 390 L302 404 M322 384 L354 398 M374 380 L406 394 M426 376 L458 390 M474 374 L504 386" stroke="#5e9a4a" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
  );
  // near meadow
  s.add(ridge([[86, 452], [170, 428], [270, 444], [370, 420], [460, 438], [520, 424]], "#4f9a52", 470));
  // farmhouse & trees
  s.add(
    `<g transform="translate(352 330)"><rect x="-26" y="-20" width="52" height="34" fill="#fff3dc"/><path d="M-34 -18 L0 -44 L34 -18 Z" fill="#d85a4a"/><rect x="16" y="-40" width="9" height="18" fill="#a85a44"/><rect x="-16" y="-10" width="12" height="12" fill="#7ac8c0"/><rect x="6" y="-10" width="12" height="12" fill="#ffcf6b"/><path d="M-4 14 L-4 2 L4 2 L4 14 Z" fill="#b86a3a"/></g>`,
    `<path d="M196 444 L196 408 M250 446 L250 414 M436 442 L436 408" stroke="#c98a5a" stroke-width="4" opacity="0.8"/>`,
    `<path d="M176 424 L270 422 M176 436 L270 434 M420 424 L456 422 M420 434 L456 432" stroke="#e8d0a8" stroke-width="3.4" opacity="0.8"/>`,
  );
  s.add(
    roundTree(152, 400, 50, 30, "#7a4a2a", "#3f8a4a", "#7cc46a"),
    roundTree(236, 418, 40, 24, "#7a4a2a", "#4f9a52", "#8fd47a"),
    roundTree(462, 404, 46, 28, "#7a4a2a", "#3f8a4a", "#7cc46a"),
    pine(300, 440, 60, "#2f7a4a", 1), pine(320, 446, 44, "#3f8a52", 1),
    roundTree(114, 428, 34, 20, "#7a4a2a", "#4f9a52", "#8fd47a"),
  );
  // tiny sheep on hill
  s.add(
    `<g transform="translate(404 426)"><ellipse cx="0" cy="0" rx="11" ry="7" fill="#fffaf0"/><circle cx="-9" cy="-4" r="5" fill="#fffaf0"/><circle cx="-1" cy="-6" r="5.4" fill="#fffaf0"/><circle cx="7" cy="-4" r="5" fill="#fffaf0"/><circle cx="-13" cy="-2" r="4" fill="#4a3a3a"/><path d="M-5 6 L-5 12 M4 6 L4 12" stroke="#4a3a3a" stroke-width="2.4" stroke-linecap="round"/></g>`,
    `<g transform="translate(436 436) scale(0.8)"><ellipse cx="0" cy="0" rx="11" ry="7" fill="#fffaf0"/><circle cx="-9" cy="-4" r="5" fill="#fffaf0"/><circle cx="-1" cy="-6" r="5.4" fill="#fffaf0"/><circle cx="7" cy="-4" r="5" fill="#fffaf0"/><circle cx="-13" cy="-2" r="4" fill="#4a3a3a"/><path d="M-5 6 L-5 12 M4 6 L4 12" stroke="#4a3a3a" stroke-width="2.4" stroke-linecap="round"/></g>`,
  );
  // passing hedge blur at window bottom edge
  s.add(foliageCluster(110, 446, 42, ["#2f7a46", "#3f8a4e", "#4f9a58"], 1711, 9), foliageCluster(510, 444, 46, ["#2f7a46", "#3f8a4e", "#4f9a58"], 1712, 9));
  s.add(`</g>`);
  // window frame + glass shine + brass latch
  s.add(
    `<rect x="74" y="104" width="452" height="344" rx="24" fill="none" stroke="#b87a4e" stroke-width="18"/>`,
    `<rect x="74" y="104" width="452" height="344" rx="24" fill="none" stroke="#e8b87a" stroke-width="5" opacity="0.75"/>`,
    `<rect x="82" y="112" width="436" height="328" rx="18" fill="none" stroke="#7a4a2c" stroke-width="4" opacity="0.75"/>`,
    `<path d="M112 200 L214 130 M104 250 L168 206 M446 428 L508 386" stroke="#ffffff" stroke-width="9" opacity="0.2" stroke-linecap="round"/>`,
    `<rect x="288" y="430" width="24" height="14" rx="6" fill="#d8a84a"/><circle cx="300" cy="437" r="4.4" fill="#ffe6a0"/>`,
  );
  // curtain rod & rose curtains
  s.add(
    `<rect x="18" y="82" width="564" height="12" rx="6" fill="#a86a3a"/><rect x="18" y="84" width="564" height="4" rx="2" fill="#f0c07a" opacity="0.8"/>`,
    `<circle cx="18" cy="88" r="12" fill="#e0a850"/><circle cx="582" cy="88" r="12" fill="#e0a850"/>`,
    `<path d="M34 90 L112 90 C114 156 98 218 88 270 C78 302 48 306 34 282 Z" fill="${s.linAt([[0, "#f6a0a0"], [0.5, "#e87a84"], [1, "#b8546c"]], 34, 90, 112, 300)}"/>`,
    `<path d="M52 90 C56 150 46 216 44 288 M76 90 C82 150 70 220 66 294 M98 90 C102 148 88 214 82 274" fill="none" stroke="#a84460" stroke-width="5" opacity="0.4" stroke-linecap="round"/>`,
    `<path d="M36 268 C52 282 74 282 92 266 L86 286 C68 296 50 294 38 286 Z" fill="#ffd166"/>`,
    `<path d="M566 90 L490 90 C488 154 502 214 512 264 C522 294 550 298 566 276 Z" fill="${s.linAt([[0, "#b8546c"], [0.5, "#e87a84"], [1, "#f6a0a0"]], 490, 90, 566, 300)}"/>`,
    `<path d="M546 90 C542 150 552 214 554 282 M524 90 C518 148 530 216 534 288 M504 90 C500 146 512 212 518 268" fill="none" stroke="#a84460" stroke-width="5" opacity="0.4" stroke-linecap="round"/>`,
    `<path d="M564 264 C548 278 526 278 508 262 L514 282 C532 292 550 290 562 282 Z" fill="#ffd166"/>`,
  );

  // Overhead luggage rack (top right)
  s.add(
    `<path d="M292 16 L292 68 M574 16 L574 68" stroke="#a86a3a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M276 64 L594 64 L594 74 L276 74 Z" fill="#c98a4a"/><rect x="276" y="64" width="318" height="4" fill="#ffe0a8" opacity="0.75"/>`,
    `<path d="M292 74 C292 90 314 90 314 74 M552 74 C552 90 574 90 574 74" fill="none" stroke="#a86a3a" stroke-width="6" stroke-linecap="round"/>`,
    // suitcase
    `<g transform="translate(366 62)"><rect x="-54" y="-46" width="108" height="46" rx="9" fill="#b86a4a"/><rect x="-54" y="-46" width="108" height="16" rx="8" fill="#d8886a" opacity="0.8"/><rect x="-34" y="-50" width="20" height="8" rx="3" fill="#8a4a32"/><rect x="14" y="-50" width="20" height="8" rx="3" fill="#8a4a32"/><path d="M-20 -42 L-20 0 M20 -42 L20 0" stroke="#7a3e2a" stroke-width="7"/><rect x="-30" y="-30" width="18" height="12" rx="3" fill="#ffd166"/><rect x="10" y="-26" width="16" height="16" rx="3" fill="#7ac8c0"/></g>`,
    // hat box
    `<g transform="translate(476 62)"><rect x="-34" y="-38" width="68" height="38" rx="8" fill="#fff3dc"/><rect x="-36" y="-42" width="72" height="12" rx="5" fill="#7ac8c0"/><path d="M-32 -18 L32 -18" stroke="#e8848a" stroke-width="8" opacity="0.85"/><circle cx="0" cy="-28" r="5" fill="#ffd166"/></g>`,
    // folded blanket
    `<g transform="translate(548 62)"><rect x="-26" y="-26" width="52" height="26" rx="8" fill="#ef8a7a"/><rect x="-26" y="-20" width="52" height="7" fill="#fff3dc" opacity="0.7"/></g>`,
  );

  // Wall sconce left
  s.add(
    s.halo(38, 210, 120, "#ffcf7a", 0.5, 0.4),
    `<path d="M14 248 L32 226" stroke="#b87a3a" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M18 228 L50 228 L44 190 L24 190 Z" fill="${s.lin([[0, "#ffe6a8"], [0.55, "#f6b25c"], [1, "#d8823c"]])}"/>`,
    `<path d="M24 190 L20 228 M36 190 L36 228" stroke="#b86a2e" stroke-width="2.6" opacity="0.45"/>`,
  );

  // SEAT (teal velvet bench)
  s.add(s.halo(240, 640, 240, "#ffcf8a", 0.22, 0.5));
  // seat back
  s.add(
    `<path d="M28 652 L28 520 C28 476 64 452 124 452 L336 452 C396 452 428 478 428 520 L428 652 Z" fill="${s.linAt([[0, "#7ac8c0"], [0.35, "#3f9a9c"], [0.75, "#267a84"], [1, "#175462"]], 28, 452, 428, 660)}"/>`,
    `<path d="M44 520 C44 488 74 468 124 468 L336 468 C386 468 412 488 412 520" fill="none" stroke="#b8ece8" stroke-width="5" opacity="0.55"/>`,
    // channel tufting
    `<path d="M126 462 C118 520 118 586 126 646 M226 458 C220 520 220 586 226 646 M326 462 C334 520 334 586 326 646" fill="none" stroke="#154c5a" stroke-width="7" opacity="0.35" stroke-linecap="round"/>`,
    `<path d="M142 464 C136 520 136 586 142 644 M242 460 C238 520 238 586 242 644 M310 464 C316 520 316 586 310 644" fill="none" stroke="#9fe0dc" stroke-width="3.5" opacity="0.32" stroke-linecap="round"/>`,
    `<circle cx="176" cy="556" r="7" fill="#154c5a" opacity="0.6"/><circle cx="276" cy="552" r="7" fill="#154c5a" opacity="0.6"/><circle cx="376" cy="556" r="7" fill="#154c5a" opacity="0.6"/>`,
  );
  // small round mustard pillow on seat back right
  s.add(
    `<ellipse cx="382" cy="620" rx="44" ry="42" fill="#d89a3a"/>`,
    `<circle cx="382" cy="620" r="40" fill="#ffd166"/>`,
    `<circle cx="382" cy="620" r="32" fill="none" stroke="#e8a82a" stroke-width="4" opacity="0.7" stroke-dasharray="4 7"/>`,
    `<circle cx="382" cy="620" r="6" fill="#d89a3a"/>`,
  );
  // seat cushion
  s.add(
    `<path d="M16 680 C16 646 54 626 124 626 L344 626 C410 626 444 646 444 680 C444 716 406 734 336 734 L118 734 C54 734 16 714 16 680 Z" fill="${s.linAt([[0, "#8fd8d0"], [0.4, "#4aa8aa"], [0.8, "#2a7e88"], [1, "#1b5866"]], 16, 626, 444, 736)}"/>`,
    `<path d="M46 668 C120 646 342 646 418 668" fill="none" stroke="#c8f4f0" stroke-width="6" opacity="0.5" stroke-linecap="round"/>`,
    `<path d="M40 716 C130 734 340 734 426 714" fill="none" stroke="#154c5a" stroke-width="6" opacity="0.4" stroke-linecap="round"/>`,
    // brass-tacked wooden base
    `<rect x="14" y="730" width="434" height="38" rx="12" fill="${s.linAt([[0, "#b87a4a"], [0.5, "#8a5630"], [1, "#5e3a22"]], 14, 730, 448, 768)}"/>`,
    `<path d="M26 740 C130 754 330 754 436 738" fill="none" stroke="#e8b87a" stroke-width="4" opacity="0.6"/>`,
  );
  for (let i = 0; i < 13; i++) {
    s.add(`<circle cx="${44 + i * 31}" cy="754" r="4.6" fill="#ffd166"/><circle cx="${44 + i * 31}" cy="754" r="1.8" fill="#b8822a"/>`);
  }
  // right armrest
  s.add(
    `<rect x="410" y="574" width="46" height="196" rx="22" fill="${s.linAt([[0, "#7ac8c0"], [0.5, "#3f9a9c"], [1, "#1b5866"]], 410, 574, 456, 770)}"/>`,
    `<path d="M424 598 C422 650 424 700 428 746" fill="none" stroke="#c8f4f0" stroke-width="5" opacity="0.5" stroke-linecap="round"/>`,
    `<path d="M410 620 C424 608 442 608 456 620" fill="none" stroke="#c98a4a" stroke-width="6" stroke-linecap="round"/>`,
  );

  // SLEEPING PUPPY under rose blanket on the seat
  s.add(
    `<g transform="translate(216 668)">` +
    `<ellipse cx="0" cy="54" rx="128" ry="18" fill="#104450" opacity="0.45"/>` +
    // body
    `<ellipse cx="14" cy="0" rx="104" ry="54" fill="${s.linAt([[0, "#fbe2b8"], [0.5, "#f0c488"], [1, "#cf9a62"]], 14 - 90, -50, 14 + 90, 54)}"/>` +
    `<circle cx="62" cy="-2" r="44" fill="#f6d4a0" opacity="0.85"/>` +
    `<path d="M96 -30 C80 -18 72 4 78 24" fill="none" stroke="#c08a52" stroke-width="5" stroke-linecap="round" opacity="0.55"/>` +
    // tail curled at front
    `<path d="M106 26 C134 34 140 54 116 60 C104 62 94 56 88 50" fill="none" stroke="#e0b076" stroke-width="18" stroke-linecap="round"/>` +
    `</g>`,
  );
  // blanket draped over body (rose with cream stripes & waffle dots)
  s.add(
    `<g transform="translate(216 668)">` +
    `<path d="M-36 -34 C2 -62 62 -62 104 -34 C128 -6 126 40 100 64 C62 82 6 80 -30 64 C-52 38 -54 -4 -36 -34 Z" fill="${s.linAt([[0, "#ffb6a8"], [0.45, "#ef8a8c"], [1, "#c05a72"]], -40, -54, 110, 76)}"/>` +
    `<path d="M-32 -18 C4 -42 64 -40 106 -16 M-40 14 C0 -8 74 -6 122 16 M-38 44 C2 26 72 28 118 46" fill="none" stroke="#fff3dc" stroke-width="10" opacity="0.7"/>`,
    `<path d="M-24 -28 C12 -52 68 -50 104 -26 M-30 30 C8 12 74 14 116 34" fill="none" stroke="#ffd166" stroke-width="4.5" opacity="0.85" stroke-dasharray="4 10"/>`,
    // waffle dots
    ...[[-10, -4], [22, -16], [54, -14], [84, 2], [10, 24], [44, 26], [76, 40], [-18, 24]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="3" fill="#fff6e6" opacity="0.75"/>`),
    // folded top edge
    `<path d="M-36 -34 C2 -62 62 -62 104 -34 C92 -46 54 -50 22 -42 C0 -36 -20 -28 -36 -34 Z" fill="#fff3dc" opacity="0.85"/>`,
    // fringe
    `<path d="M-28 62 L-28 78 M-14 66 L-14 82 M2 70 L2 86 M18 72 L18 88 M34 72 L34 88 M50 72 L50 88 M66 70 L66 86 M82 66 L82 82 M98 60 L100 76" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/>`,
    `</g>`,
  );
  // puppy head resting on paws
  s.add(
    `<g transform="translate(216 668)">` +
    `<ellipse cx="-96" cy="50" rx="30" ry="14" fill="#fbe6c0"/>` +
    `<path d="M-124 48 L-124 54 M-116 50 L-116 56 M-108 50 L-108 56" stroke="#c08a52" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
    `<circle cx="-72" cy="8" r="48" fill="${s.linAt([[0, "#fbe2b8"], [0.6, "#f0c488"], [1, "#d8a468"]], -110, -30, -30, 52)}"/>` +
    // golden patch over eye
    `<ellipse cx="-52" cy="0" rx="22" ry="24" fill="#e0a468" opacity="0.85"/>` +
    // floppy ear
    `<path d="M-42 -22 C-8 -26 -4 22 -30 48 C-48 34 -54 8 -56 -12 Z" fill="#b87a48"/>` +
    `<path d="M-38 -10 C-22 -6 -20 16 -32 32" fill="none" stroke="#8a5630" stroke-width="4" opacity="0.5" stroke-linecap="round"/>` +
    // muzzle
    `<ellipse cx="-86" cy="26" rx="28" ry="20" fill="#fff6e6"/>` +
    `<ellipse cx="-94" cy="18" rx="10" ry="7.5" fill="#3a2430"/>` +
    `<path d="M-94 25 Q-94 32 -103 30 M-94 25 Q-94 32 -85 30" fill="none" stroke="#6a3a2a" stroke-width="2.8" stroke-linecap="round"/>` +
    // closed happy eyes
    `<path d="M-84 -8 Q-76 0 -68 -8 M-46 -8 Q-38 0 -30 -8" fill="none" stroke="#3a2430" stroke-width="4.4" stroke-linecap="round"/>` +
    `<circle cx="-92" cy="4" r="8" fill="#ff9a8a" opacity="0.5"/><circle cx="-46" cy="6" r="8" fill="#ff9a8a" opacity="0.5"/>` +
    // brows
    `<path d="M-88 -22 Q-80 -26 -72 -22 M-42 -22 Q-34 -26 -26 -22" fill="none" stroke="#b87a48" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>` +
    `</g>`,
  );
  // sleepy bubbles
  s.add(`<circle cx="120" cy="622" r="6" fill="#bfe6ff" opacity="0.7"/><circle cx="104" cy="598" r="9.5" fill="#bfe6ff" opacity="0.6"/><circle cx="84" cy="568" r="13.5" fill="#bfe6ff" opacity="0.45"/><circle cx="58" cy="534" r="18" fill="#bfe6ff" opacity="0.32"/>`);

  // TABLE right foreground
  s.add(
    `<ellipse cx="504" cy="782" rx="92" ry="14" fill="#3a2018" opacity="0.4"/>`,
    `<path d="M504 636 L504 762" stroke="#7a4a2c" stroke-width="22" stroke-linecap="round"/>`,
    `<path d="M504 636 L504 756" stroke="#c98a52" stroke-width="9" stroke-linecap="round"/>`,
    `<ellipse cx="504" cy="774" rx="76" ry="13" fill="#8a5630"/><ellipse cx="504" cy="768" rx="76" ry="13" fill="#b87a4a"/>`,
    `<ellipse cx="504" cy="626" rx="116" ry="32" fill="#5e3a22"/>`,
    `<ellipse cx="504" cy="614" rx="116" ry="32" fill="${s.lin([[0, "#e0a86a"], [0.5, "#b87a46"], [1, "#8a5630"]])}"/>`,
    `<ellipse cx="504" cy="614" rx="116" ry="32" fill="none" stroke="#ffe0a8" stroke-width="4" opacity="0.65"/>`,
    `<path d="M414 632 C470 650 544 650 594 632" fill="none" stroke="#6e4126" stroke-width="4" opacity="0.45"/>`,
    // doily
    `<ellipse cx="480" cy="610" rx="62" ry="17" fill="#fff6e6" opacity="0.9"/>`,
    `<ellipse cx="480" cy="610" rx="48" ry="11" fill="none" stroke="#f0d8b8" stroke-width="3" stroke-dasharray="3 6"/>`,
  );
  s.add(teacup(474, 604, 0.86, "#fff6e6", "#e8848a", "#c97a3a", "#e8848a", false));
  s.add(wisp(466, 552, 96, 15, "#fffdf6", 7, 0.55), wisp(482, 546, 66, 11, "#fff3dc", 5, 0.42));
  // cookie plate
  s.add(
    `<ellipse cx="548" cy="620" rx="38" ry="12" fill="#d8c0a0"/>`,
    `<ellipse cx="548" cy="616" rx="38" ry="12" fill="#fff6e6"/>`,
    `<g transform="translate(540 606)"><ellipse cx="0" cy="0" rx="19" ry="9" fill="#d8944e"/><ellipse cx="0" cy="-5" rx="19" ry="9" fill="#f0b86a"/><circle cx="-7" cy="-6" r="2.8" fill="#5a3626"/><circle cx="4" cy="-8" r="2.6" fill="#5a3626"/><circle cx="9" cy="-2" r="2.6" fill="#5a3626"/></g>`,
    `<g transform="translate(560 602)"><ellipse cx="0" cy="0" rx="17" ry="8" fill="#d8944e"/><ellipse cx="0" cy="-5" rx="17" ry="8" fill="#f6c078"/><circle cx="-5" cy="-6" r="2.4" fill="#5a3626"/><circle cx="6" cy="-5" r="2.4" fill="#5a3626"/></g>`,
  );
  // tiny flower vase
  s.add(
    `<g transform="translate(422 604)"><path d="M-11 -24 L11 -24 L8 0 L-8 0 Z" fill="#7ac8c0"/></g>`,
    `<path d="M422 580 C420 562 426 552 430 542" fill="none" stroke="#4f9a5a" stroke-width="4"/>`,
    leaf(424, 566, 16, -150, "#5aaa6a", "#a8e6b0"),
    flowerHead(432, 538, 11, "#fff6e6", "#ffd166", 6, 12),
  );

  // Floor strip bottom
  s.add(`<rect x="0" y="768" width="600" height="32" fill="${s.lin([[0, "#5e3a26"], [1, "#2a1812"]])}" opacity="0.9"/>`);

  // warm sun shafts, dust, sparkles
  s.add(lightShaft(s, [[160, 150], [40, 590], [260, 600]], "#fff3c8", 0.28, 14));
  s.add(lightShaft(s, [[300, 140], [260, 620], [470, 620]], "#fff6d0", 0.22, 14));
  s.add(dust(1712, 26, [110, 170], [360, 560], 110, ["#fff6d8", "#fffbe8"], { rMax: 2.4, sparkle: 0.16, oMin: 0.25, oMax: 0.65 }));
  s.add(heart(332, 566, 8, "#ff9fb8", 'opacity="0.8"'), heart(318, 544, 6, "#ffd1c8", 'opacity="0.7"'));
  s.add(sparkle(562, 340, 7, "#fffbe8", 0.85), sparkle(36, 420, 6, "#ffe9c0", 0.75), sparkle(566, 520, 6, "#fff6d8", 0.75));
  s.vignette(0.36, "#2a140e");
}

/* ================================================================== */
/* 172 — Fireplace Socks                                               */
/* ================================================================== */

/** Hanging sock with heel/toe accent; origin at top peg. */
function sock(x: number, y: number, rot: number, sc: number, base: string, accent: string, cuff: string, pattern: "stripes" | "dots" | "patch" | "zigzag"): string {
  let deco = "";
  if (pattern === "stripes") {
    deco = `<rect x="-16" y="24" width="31" height="10" fill="${accent}"/><rect x="-16" y="46" width="31" height="9" fill="${accent}"/><path d="M12 74 L40 78 L38 88 L10 86 Z" fill="${accent}"/>`;
  } else if (pattern === "dots") {
    deco = `<circle cx="-6" cy="30" r="5.4" fill="${accent}"/><circle cx="8" cy="46" r="5.4" fill="${accent}"/><circle cx="-4" cy="60" r="5" fill="${accent}"/><circle cx="20" cy="80" r="5" fill="${accent}"/><circle cx="0" cy="82" r="4.4" fill="${accent}"/>`;
  } else if (pattern === "patch") {
    deco = `<rect x="-11" y="36" width="21" height="18" rx="3" fill="${accent}"/><path d="M-8 38 L-8 52 M-2 38 L-2 52 M4 38 L4 52" stroke="${cuff}" stroke-width="2" opacity="0.8"/><circle cx="24" cy="82" r="6" fill="${accent}"/>`;
  } else {
    deco = `<path d="M-16 28 L-8 36 L0 28 L8 36 L15 28 M-16 44 L-8 52 L0 44 L8 52 L15 44 M10 68 L18 76 L26 68 L34 76" fill="none" stroke="${accent}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${sc})">` +
    `<rect x="-6" y="-10" width="12" height="16" rx="4" fill="#e0b05a"/><circle cx="0" cy="-6" r="4" fill="#ffe6a0"/>` +
    `<path d="M-18 2 L16 2 L15 58 C15 68 30 68 38 76 C46 84 42 94 30 94 L-14 94 C-24 94 -26 84 -20 76 L-18 58 Z" fill="${base}"/>` +
    // shading & knit ribs
    `<path d="M10 10 L9 62 C9 72 22 74 34 82" fill="none" stroke="#000" stroke-width="4" opacity="0.12" stroke-linecap="round"/>` +
    `<path d="M-10 18 L-10 64 M-3 18 L-3 70 M4 18 L3 66" stroke="#fff" stroke-width="2" opacity="0.16" stroke-linecap="round"/>` +
    deco +
    // heel & toe patches
    `<path d="M-18 66 C-8 62 -2 70 -2 82 L-18 82 Z" fill="${accent}" opacity="0.9"/>` +
    `<path d="M26 78 C38 76 44 86 36 92 L24 92 Z" fill="${accent}" opacity="0.9"/>` +
    // cuff
    `<rect x="-20" y="-2" width="38" height="20" rx="6" fill="${cuff}"/>` +
    `<path d="M-18 6 L16 6 M-18 12 L16 12" stroke="#000" stroke-width="2" opacity="0.14"/>` +
    `<path d="M-17 5 L14 5" stroke="#fff" stroke-width="2.4" opacity="0.5" stroke-dasharray="3 4"/>` +
    `</g>`
  );
}

export function card172(s: Scene): void {
  // Deep plum-brown evening room
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#352330"], [0.4, "#4c2f38"], [0.75, "#3e262e"], [1, "#22141c"]])}"/>`);
  for (let gy = 0; gy < 8; gy++) {
    for (let gx = 0; gx < 7; gx++) {
      s.add(`<g opacity="0.12" transform="translate(${34 + gx * 92 + (gy % 2 ? 46 : 0)} ${40 + gy * 88})"><circle r="3" fill="#ffcf9a"/><circle cx="22" cy="22" r="2.4" fill="#ffcf9a"/><circle cx="-22" cy="22" r="2.4" fill="#ffcf9a"/></g>`);
    }
  }
  // Night window top-left
  s.add(
    `<rect x="22" y="46" width="132" height="176" rx="10" fill="#fff3dc"/>`,
    `<rect x="32" y="56" width="112" height="156" rx="4" fill="${s.lin([[0, "#16264c"], [0.55, "#2e4a78"], [1, "#6a86ac"]])}"/>`,
    starfield(1721, 12, [36, 60, 140, 150], ["#fff6d8", "#cfe6fa"], { rMax: 1.8, sparkle: 0.22, sparkleR: 5 }),
    crescent(114, 96, 19, "#fff0c0", 24, 0.95),
    `<path d="M32 198 C60 180 86 190 108 180 C122 174 136 180 144 178 L144 212 L32 212 Z" fill="#dceaf6"/>`,
    pine(66, 196, 42, "#1e4054", 1, "#eef8ff"), pine(122, 200, 34, "#254a5a", 1, "#eef8ff"),
    scatter(1722, 14, [36, 60, 140, 204], ["#ffffff", "#e8f4ff"], 1.4, 3, 0.5, 0.95),
    `<path d="M88 56 L88 212 M32 134 L144 134" stroke="#fff3dc" stroke-width="7"/>`,
    `<path d="M14 30 L60 30 C56 84 46 128 36 162 C28 170 18 160 12 140 Z" fill="#8a3e5a"/>`,
    `<path d="M162 30 L122 30 C126 84 134 126 142 160 C150 168 158 160 164 140 Z" fill="#8a3e5a"/>`,
    `<rect x="6" y="18" width="170" height="10" rx="5" fill="#c98a4a"/>`,
    `<rect x="12" y="220" width="152" height="16" rx="6" fill="#a86a3a"/><rect x="12" y="220" width="152" height="5" rx="2.5" fill="#e0a870"/>`,
  );
  // framed mini winter picture
  s.add(frame(82, 330, 62, 70, "#c98a4a", "#fff3dc", `<path d="M-22 22 L-4 -4 L8 12 L16 2 L24 20 Z" fill="#8a9ab8"/><circle cx="10" cy="-12" r="7" fill="#ffd166"/><path d="M-22 14 L22 14" stroke="#fff" stroke-width="5" opacity="0.75"/>`, -3));

  // Floor & kilim rug
  s.add(`<rect x="0" y="668" width="600" height="132" fill="${s.lin([[0, "#3a2622"], [1, "#1a1016"]])}"/>`);
  s.add(`<path d="M0 706 L600 706 M0 748 L600 748" stroke="#1e1216" stroke-width="3" opacity="0.6"/>`);
  s.add(`<ellipse cx="310" cy="742" rx="296" ry="52" fill="#1c1218"/>`);
  s.add(`<ellipse cx="310" cy="742" rx="270" ry="45" fill="#2f7a7a"/>`);
  s.add(`<ellipse cx="310" cy="742" rx="228" ry="36" fill="#f0b05a"/>`);
  s.add(`<ellipse cx="310" cy="742" rx="186" ry="28" fill="#c95a4a"/>`);
  s.add(`<ellipse cx="310" cy="742" rx="140" ry="20" fill="#fff3dc" opacity="0.85"/>`);
  s.add(`<ellipse cx="310" cy="742" rx="264" ry="43" fill="none" stroke="#ffe0a8" stroke-width="4" stroke-dasharray="10 12" opacity="0.6"/>`);

  // CHIMNEY BREAST (brick)
  const brickClip = s.clipRaw(`<rect x="132" y="66" width="296" height="602" rx="14"/>`);
  s.add(`<rect x="132" y="66" width="296" height="602" rx="14" fill="#6e3e36"/>`);
  s.add(`<g clip-path="${brickClip}">`);
  const brand = rng(1723);
  const bcols = ["#8a4e40", "#9a5a48", "#7a4238", "#a86850", "#84483c", "#94523e"];
  for (let r = 0; r < 17; r++) {
    for (let c = 0; c < 8; c++) {
      const bw = 54 + brand() * 18;
      const bx = 122 + c * 56 - (r % 2 ? 28 : 0) + brand() * 6;
      const by = 70 + r * 36 + brand() * 4;
      s.add(`<rect x="${f(bx)}" y="${f(by)}" width="${f(bw)}" height="28" rx="5" fill="${bcols[Math.floor(brand() * bcols.length)]}"/>`);
    }
  }
  s.add(`<rect x="132" y="66" width="296" height="602" fill="${s.lin([[0, "#ffcf8a", 0.16], [0.5, "#000", 0], [1, "#000", 0.28]])}"/>`);
  s.add(`</g>`);
  s.add(`<rect x="132" y="66" width="296" height="602" rx="14" fill="none" stroke="#4e2a26" stroke-width="8"/>`);

  // FIREBOX opening
  const fireArch = "M188 664 L188 492 C188 412 246 380 300 380 C354 380 412 412 412 492 L412 664 Z";
  s.add(
    `<path d="${fireArch}" fill="#3a2624"/>`,
    `<path d="${fireArch}" fill="${s.radAt([[0, "#5a2e22"], [0.55, "#2e1818"], [1, "#160c10"]], 300, 540, 200)}"/>`,
    `<path d="M206 664 L206 498 C206 430 254 400 300 400 C346 400 394 430 394 498 L394 664 Z" fill="none" stroke="#8a4a36" stroke-width="10" opacity="0.75"/>`,
  );
  // glow halo
  s.add(s.halo(300, 560, 330, "#ff9a3a", 0.6, 0.4));

  // LOGS & GRATE inside firebox
  s.add(
    `<g stroke-linecap="round">` +
    `<path d="M224 634 L378 606" stroke="#3e2016" stroke-width="26"/>` +
    `<path d="M224 634 L378 606" stroke="#7a3e22" stroke-width="9" opacity="0.8"/>` +
    `<path d="M374 646 L228 616" stroke="#4a2618" stroke-width="24"/>` +
    `<path d="M374 646 L228 616" stroke="#8a4a26" stroke-width="8" opacity="0.75"/>` +
    `<ellipse cx="378" cy="606" rx="10" ry="13" fill="#b86a3a" transform="rotate(10 378 606)"/><ellipse cx="376" cy="607" rx="5" ry="7" fill="#7a3e22" transform="rotate(10 376 607)"/>` +
    `<ellipse cx="230" cy="616" rx="10" ry="13" fill="#a85a30" transform="rotate(-12 230 616)"/><ellipse cx="232" cy="617" rx="5" ry="7" fill="#6e341e" transform="rotate(-12 232 617)"/>` +
    `</g>` +
    // grate
    `<path d="M212 652 L388 652 M228 640 L228 664 M262 640 L262 664 M300 640 L300 664 M338 640 L338 664 M372 640 L372 664" stroke="#1c1416" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="212" cy="652" r="9" fill="#1c1416"/><circle cx="388" cy="652" r="9" fill="#1c1416"/>`,
  );
  // FLAMES
  const flameOuter = s.linAt([[0, "#ffd166"], [0.45, "#ff8a2e"], [1, "#d8402a"]], 300, 470, 300, 646);
  s.add(
    `<path d="M204 636 C190 590 226 566 238 528 C254 550 260 574 276 578 C280 538 300 506 314 464 C332 504 348 530 346 566 C364 552 372 528 388 508 C402 548 420 590 396 632 C362 660 238 660 204 636 Z" fill="${flameOuter}"/>`,
    `<path d="M232 636 C224 602 246 582 258 556 C272 576 280 592 296 594 C300 560 312 536 320 508 C336 538 344 562 344 588 C356 578 364 562 372 548 C384 576 390 606 372 630 C342 648 262 650 232 636 Z" fill="#ffc24a"/>`,
    `<path d="M262 636 C256 612 274 596 284 576 C296 594 306 606 318 608 C324 586 332 570 338 552 C350 578 352 606 340 626 C318 640 282 642 262 636 Z" fill="#fff0a0"/>`,
    `<path d="M292 634 C288 618 298 606 306 592 C314 606 322 616 326 626 C318 636 302 638 292 634 Z" fill="#fffbe8"/>`,
    // small side flames
    `<path d="M214 632 C210 608 226 594 234 574 C244 594 246 612 240 630 Z" fill="#ff9a3a" opacity="0.9"/>`,
    `<path d="M374 628 C370 604 382 590 390 572 C398 592 402 610 396 628 Z" fill="#ff8a2e" opacity="0.9"/>`,
  );
  // embers & sparks
  s.add(
    `<circle cx="252" cy="640" r="6" fill="#ffe08a" opacity="0.95"/><circle cx="316" cy="646" r="7" fill="#ffb347" opacity="0.9"/><circle cx="356" cy="638" r="5" fill="#ffe08a" opacity="0.9"/><circle cx="288" cy="650" r="4.4" fill="#ff6a2a" opacity="0.85"/>`,
    dust(1724, 34, [300, 600], [300, 250], 120, ["#ffd166", "#ff9a3c", "#fff0b8"], { rMax: 3, sparkle: 0.3, oMin: 0.35, oMax: 0.95 }),
  );
  // inner firebox arch highlight
  s.add(`<path d="${fireArch}" fill="none" stroke="#8a4e3a" stroke-width="10"/>`);
  // hearth slab
  s.add(
    `<path d="M118 662 L482 662 L500 696 C360 712 240 712 100 696 Z" fill="${s.lin([[0, "#8a7a70"], [1, "#4e423e"]])}"/>`,
    `<path d="M118 662 L482 662 L486 670 L114 670 Z" fill="#b8a898"/>`,
    `<path d="M140 686 C260 696 360 696 462 684" fill="none" stroke="#2a2020" stroke-width="4" opacity="0.4"/>`,
  );
  // logs sitting at left of hearth
  s.add(
    `<g transform="translate(152 648) rotate(-8)"><rect x="-32" y="-9" width="64" height="18" rx="9" fill="#6e3e24"/><rect x="-32" y="-9" width="64" height="6" rx="3" fill="#a86a3a" opacity="0.7"/><ellipse cx="32" cy="0" rx="7" ry="9" fill="#c98a52"/><ellipse cx="32" cy="0" rx="3.4" ry="4.6" fill="#7a4a2a"/></g>`,
    `<g transform="translate(160 634) rotate(4)"><rect x="-28" y="-8" width="56" height="16" rx="8" fill="#7a4528"/><rect x="-28" y="-8" width="56" height="5" rx="2.5" fill="#b87a44" opacity="0.7"/><ellipse cx="-28" cy="0" rx="6" ry="8" fill="#c98a52"/><ellipse cx="-28" cy="0" rx="3" ry="4" fill="#7a4a2a"/></g>`,
  );

  // MANTEL shelf & corbels
  s.add(
    `<path d="M108 330 L132 330 L132 372 C120 372 112 362 108 348 Z" fill="#5e3a26"/>`,
    `<path d="M452 330 L428 330 L428 372 C440 372 448 362 452 348 Z" fill="#5e3a26"/>`,
    `<rect x="96" y="300" width="384" height="30" rx="8" fill="${s.linAt([[0, "#b87a4a"], [0.5, "#8a5630"], [1, "#5e3a22"]], 96, 300, 480, 330)}"/>`,
    `<rect x="88" y="294" width="400" height="14" rx="7" fill="#d89a5e"/>`,
    `<rect x="88" y="294" width="400" height="5" rx="2.5" fill="#ffe0a8" opacity="0.7"/>`,
  );
  // Mantel decorations: greenery, candles, small frame, tiny berries
  s.add(
    // greenery sprigs at corners
    leaf(122, 294, 34, -150, "#3f7a5a", "#7cc49a"), leaf(128, 294, 30, -30, "#2f6a4e", "#7cc49a"), leaf(474, 294, 34, -30, "#3f7a5a", "#7cc49a"), leaf(470, 294, 30, -150, "#2f6a4e", "#7cc49a"),
    `<circle cx="110" cy="280" r="6" fill="#d94a4a"/><circle cx="132" cy="274" r="5" fill="#e85a4a"/><circle cx="490" cy="278" r="6" fill="#d94a4a"/><circle cx="468" cy="272" r="5" fill="#e85a4a"/>`,
    // candlesticks
    `<g transform="translate(160 294)"><rect x="-16" y="-10" width="32" height="10" rx="4" fill="#d8a84a"/><rect x="-6" y="-42" width="12" height="34" rx="3" fill="#d8a84a"/><rect x="-10" y="-66" width="20" height="26" rx="5" fill="#fff3dc"/><ellipse cx="0" cy="-66" rx="10" ry="4" fill="#ffe6b0"/>` +
    s.halo(160, 280, 42, "#ffcf6b", 0.7, 0.35) +
    `<path d="M0 -68 C-8 -78 -6 -92 0 -100 C6 -90 8 -78 0 -68 Z" fill="#ffb02e"/><path d="M0 -70 C-4 -78 -4 -86 0 -92 C4 -86 4 -78 0 -70 Z" fill="#fff3a0"/></g>`,
    `<g transform="translate(430 294)"><rect x="-16" y="-10" width="32" height="10" rx="4" fill="#d8a84a"/><rect x="-6" y="-38" width="12" height="30" rx="3" fill="#d8a84a"/><rect x="-10" y="-60" width="20" height="24" rx="5" fill="#ffe0c8"/><ellipse cx="0" cy="-60" rx="10" ry="4" fill="#fff3dc"/>` +
    s.halo(430, 276, 40, "#ffcf6b", 0.7, 0.35) +
    `<path d="M0 -62 C-8 -72 -6 -84 0 -92 C6 -84 8 -72 0 -62 Z" fill="#ffb02e"/><path d="M0 -64 C-4 -72 -4 -80 0 -86 C4 -80 4 -72 0 -64 Z" fill="#fff3a0"/></g>`,
    // tiny framed picture & pine cone
    frame(228, 262, 44, 52, "#d8a84a", "#fff3dc", `<circle cx="0" cy="-6" r="11" fill="#ef8a7a"/><path d="M-12 14 Q0 20 12 14" fill="none" stroke="#5ab0b0" stroke-width="4" stroke-linecap="round"/>`),
    `<g transform="translate(374 282)"><ellipse cx="0" cy="8" rx="20" ry="6" fill="#5a3622" opacity="0.5"/><path d="M-14 8 C-18 -10 -8 -26 0 -30 C8 -26 18 -10 14 8 C6 12 -6 12 -14 8 Z" fill="#8a5636"/><path d="M-8 -14 L8 -10 M-10 -2 L10 2 M-6 8 L6 6 M-4 -22 L4 -18" stroke="#c98a52" stroke-width="3" opacity="0.7" stroke-linecap="round"/></g>`,
  );

  // HANGING SOCKS (mismatched, drying by the fire)
  s.add(
    sock(252, 326, -5, 0.92, "#ef7a72", "#fff3dc", "#ffd166", "stripes"),
    sock(310, 326, 3, 0.86, "#f6c470", "#4aa8aa", "#fff6e6", "dots"),
    sock(362, 326, -3, 0.84, "#4aa8aa", "#ffb3a0", "#fff6e6", "patch"),
    sock(206, 326, 6, 0.8, "#b9a0d8", "#ffd166", "#5ab0b0", "zigzag"),
  );

  // ARMCHAIR (right) with napping cat
  s.add(
    `<ellipse cx="520" cy="764" rx="150" ry="20" fill="#120c12" opacity="0.45"/>`,
    // back
    `<path d="M446 706 L446 502 C446 422 486 386 544 386 C598 386 632 420 632 500 L632 706 Z" fill="${s.linAt([[0, "#7ac8c0"], [0.35, "#3f9a9c"], [0.75, "#267a84"], [1, "#164e5c"]], 446, 386, 600, 720)}"/>`,
    `<path d="M464 502 C464 440 498 406 544 406 C590 406 620 440 620 502" fill="none" stroke="#c8f4f0" stroke-width="6" opacity="0.45"/>`,
    `<circle cx="500" cy="486" r="7" fill="#12424e" opacity="0.55"/><circle cx="556" cy="486" r="7" fill="#12424e" opacity="0.55"/><circle cx="528" cy="540" r="7" fill="#12424e" opacity="0.55"/>`,
    `<path d="M500 486 L476 462 M500 486 L522 514 M556 486 L580 462 M556 486 L536 514 M528 540 L504 568 M528 540 L552 568" stroke="#12424e" stroke-width="3" opacity="0.32" stroke-linecap="round"/>`,
    // left wing
    `<path d="M420 590 C414 522 440 478 478 488 C510 498 516 546 502 594 C490 632 462 668 432 660 C414 646 418 618 420 590 Z" fill="${s.linAt([[0, "#7ac8c0"], [1, "#1e626e"]], 420, 480, 500, 660)}"/>`,
    `<path d="M432 590 C454 570 478 558 492 540" fill="none" stroke="#c8f4f0" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    // seat cushion
    `<path d="M430 636 C430 682 462 706 526 706 C584 706 612 682 612 636 C566 654 476 654 430 636 Z" fill="${s.linAt([[0, "#8fd8d0"], [1, "#267a84"]], 430, 636, 612, 706)}"/>`,
    `<path d="M446 650 C486 668 560 668 598 650" fill="none" stroke="#d8fbf8" stroke-width="5" opacity="0.45" stroke-linecap="round"/>`,
    // base & legs
    `<rect x="434" y="696" width="180" height="50" rx="20" fill="#195460"/>`,
    `<rect x="462" y="740" width="18" height="32" rx="7" fill="#4a2e22"/><rect x="560" y="740" width="18" height="32" rx="7" fill="#4a2e22"/>`,
    `<circle cx="460" cy="716" r="5" fill="#ffd166"/><circle cx="492" cy="728" r="5" fill="#ffd166"/><circle cx="530" cy="732" r="5" fill="#ffd166"/><circle cx="568" cy="728" r="5" fill="#ffd166"/>`,
  );
  // Napping cat on the armchair
  s.add(curledCat(518, 650, 0.66, "#fff1dc", "#e0a45a", "#fffaf0", "#f0a04a", 1));
  s.add(`<circle cx="488" cy="580" r="5" fill="#fff6e6" opacity="0.55"/><circle cx="478" cy="562" r="7.5" fill="#fff6e6" opacity="0.45"/><circle cx="466" cy="538" r="10" fill="#fff6e6" opacity="0.32"/>`);

  // SIDE TABLE + COCOA (foreground left)
  s.add(
    `<ellipse cx="86" cy="790" rx="86" ry="13" fill="#120c12" opacity="0.45"/>`,
    `<path d="M86 706 L86 770" stroke="#5e3a26" stroke-width="20"/>`,
    `<path d="M86 706 L86 764" stroke="#a86a3e" stroke-width="7"/>`,
    `<ellipse cx="86" cy="780" rx="62" ry="12" fill="#7a4a2c"/><ellipse cx="86" cy="774" rx="62" ry="12" fill="#b07a48"/>`,
    `<ellipse cx="86" cy="698" rx="88" ry="25" fill="#5e3a26"/>`,
    `<ellipse cx="86" cy="688" rx="88" ry="25" fill="${s.lin([[0, "#e0a86a"], [0.5, "#b87a46"], [1, "#8a5630"]])}"/>`,
    `<ellipse cx="86" cy="688" rx="88" ry="25" fill="none" stroke="#ffe0a8" stroke-width="4" opacity="0.6"/>`,
    // doily
    `<ellipse cx="80" cy="686" rx="62" ry="17" fill="#fff6e6" opacity="0.88"/>`,
    `<ellipse cx="80" cy="686" rx="48" ry="11" fill="none" stroke="#f0d8b8" stroke-width="3" stroke-dasharray="4 6"/>`,
  );
  s.add(s.halo(84, 660, 150, "#ffcf8a", 0.3, 0.45));
  s.add(mug(76, 686, 1.02, "#e8706a", "#b84a56", "#7a4226", true, false));
  // cream stripe on mug
  s.add(`<path d="M50 642 C70 648 92 648 108 642" fill="none" stroke="#fff6e6" stroke-width="6" opacity="0.8"/>`);
  s.add(wisp(70, 610, 96, 15, "#fffdf6", 7, 0.55), wisp(88, 604, 70, 11, "#fff3dc", 5.5, 0.42), wisp(58, 594, 44, 9, "#fffdf6", 4, 0.35));
  // cookie on tiny plate beside mug
  s.add(
    `<ellipse cx="136" cy="684" rx="30" ry="9" fill="#c9a878"/><ellipse cx="136" cy="680" rx="30" ry="9" fill="#fff6e6"/>`,
    `<g transform="translate(134 672)"><ellipse cx="0" cy="2" rx="19" ry="9" fill="#d8944e"/><ellipse cx="0" cy="-3" rx="19" ry="9" fill="#f0b86a"/><circle cx="-7" cy="-4" r="2.8" fill="#5a3626"/><circle cx="4" cy="-6" r="2.6" fill="#5a3626"/><circle cx="10" cy="0" r="2.4" fill="#5a3626"/></g>`,
  );
  // log stack foreground bottom-left corner
  s.add(
    `<g transform="translate(36 782) rotate(-10)"><rect x="-30" y="-9" width="60" height="18" rx="9" fill="#6e3e24"/><rect x="-30" y="-9" width="60" height="6" rx="3" fill="#a86a3a" opacity="0.7"/><ellipse cx="30" cy="0" rx="7" ry="9" fill="#d89a5a"/><ellipse cx="30" cy="0" rx="3.4" ry="4.6" fill="#8a5630"/></g>`,
    `<g transform="translate(52 796) rotate(3)"><rect x="-28" y="-8" width="56" height="16" rx="8" fill="#7a4528"/><rect x="-28" y="-8" width="56" height="5" rx="2.5" fill="#b87a44" opacity="0.7"/><ellipse cx="-28" cy="0" rx="6" ry="8" fill="#d89a5a"/><ellipse cx="-28" cy="0" rx="3" ry="4" fill="#8a5630"/></g>`,
  );

  // warm firelight overlay & dust, sparkles
  s.add(s.halo(300, 560, 330, "#ffb04a", 0.2, 0.45));
  s.add(dust(1725, 26, [180, 420], [420, 560], 110, ["#ffe6a8", "#ffcf80", "#fff3cf"], { rMax: 2.6, sparkle: 0.2, oMin: 0.25, oMax: 0.7 }));
  s.add(sparkle(552, 300, 7, "#ffe9b8", 0.8), sparkle(34, 470, 6, "#fff3d8", 0.75), sparkle(300, 252, 6, "#fff6d8", 0.8));
  s.vignette(0.46, "#100818");
}

/* ================================================================== */
/* 173 — The Picnic Blanket                                            */
/* ================================================================== */

export function card173(s: Scene): void {
  // Bright meadow sky
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#6ec4ec"], [0.28, "#a8e0f4"], [0.46, "#dff4ec"], [0.58, "#fff3c4"], [1, "#7ac85e"]])}"/>`);
  s.add(s.halo(508, 86, 180, "#fff6b8", 0.85, 0.36));
  s.add(`<circle cx="508" cy="84" r="42" fill="#fff3a0"/>`, `<circle cx="508" cy="84" r="58" fill="#fff6b8" opacity="0.35"/>`);
  s.add(cloud(128, 138, 176, "#ffffff", 0.92), cloud(320, 108, 130, "#ffffff", 0.85), cloud(452, 178, 128, "#ffffff", 0.78));
  s.add(`<path d="M238 168 Q245 161 252 168 Q259 161 266 168 M284 190 Q290 184 296 190 Q302 184 308 190 M76 202 Q83 195 90 202 Q97 195 104 202" fill="none" stroke="#5a86a0" stroke-width="3.2" stroke-linecap="round" opacity="0.7"/>`);

  // Distant hills & trees
  s.add(ridge([[0, 318], [100, 290], [210, 308], [320, 286], [430, 306], [530, 288], [600, 302]], "#8fd08a", 820, { opacity: 0.9 }));
  s.add(ridge([[0, 348], [110, 326], [240, 344], [370, 322], [500, 342], [600, 330]], "#6ec07a", 820));
  s.add(
    roundTree(64, 356, 54, 36, "#7a4a2a", "#3f8a4a", "#7cc46a"),
    roundTree(140, 342, 44, 30, "#7a4a2a", "#4f9a52", "#8fd47a"),
    roundTree(486, 352, 50, 34, "#7a4a2a", "#3f8a4a", "#7cc46a"),
    roundTree(558, 338, 38, 26, "#7a4a2a", "#4f9a52", "#8fd47a"),
    pine(214, 344, 52, "#2f7a4a", 1), pine(414, 342, 44, "#3f8a52", 1),
  );
  // Meadow
  s.add(`<rect x="0" y="360" width="600" height="440" fill="${s.lin([[0, "#8fd46a"], [0.35, "#6ec05a"], [0.75, "#4a9e4a"], [1, "#2f7e3c"]])}"/>`);
  s.add(ridge([[0, 420], [140, 398], [280, 420], [430, 396], [600, 416]], "#7aca62", 820, { opacity: 0.7 }));
  // wildflower specks in mid meadow
  s.add(scatter(1731, 40, [0, 384, 600, 460], ["#ffffff", "#ffe066", "#ffb3c8", "#fff6c8"], 2.2, 5, 0.55, 0.95));
  s.add(scatter(1732, 24, [0, 700, 600, 790], ["#ffffff", "#ffe066", "#ffb3c8"], 2.4, 5.5, 0.55, 0.95));

  // PICNIC BLANKET (red gingham, angled)
  const blanket = "M92 452 C190 426 430 426 528 452 C574 540 592 640 584 722 C440 764 180 760 24 716 C40 630 62 528 92 452 Z";
  s.add(`<ellipse cx="310" cy="742" rx="286" ry="40" fill="#1e4a22" opacity="0.4"/>`);
  s.add(`<path d="${blanket}" fill="#fffaf0"/>`);
  const gClip = s.clipRaw(`<path d="${blanket}"/>`);
  s.add(`<g clip-path="${gClip}">`);
  // gingham checks: wide red bands crossing
  for (let i = 0; i < 26; i++) {
    s.add(`<rect x="${-30 + i * 26}" y="410" width="13" height="360" fill="#e85858" opacity="0.62"/>`);
    s.add(`<rect x="-40" y="${424 + i * 13}" width="680" height="6.5" fill="#e85858" opacity="0.62" transform="rotate(-3 300 560)"/>`);
  }
  // cloth folds & shading
  s.add(
    `<path d="M92 452 C190 426 430 426 528 452 L536 490 C430 462 190 462 82 490 Z" fill="#ffffff" opacity="0.2"/>`,
    `<path d="M24 716 C180 760 440 764 584 722 L582 682 C440 724 180 720 28 676 Z" fill="#5a1420" opacity="0.18"/>`,
    `<path d="M600 470 C500 486 430 480 360 470 M74 640 C160 664 260 670 360 660 M360 470 C350 540 360 620 390 720" fill="none" stroke="#7a1a26" stroke-width="12" opacity="0.14" stroke-linecap="round"/>`,
    `<path d="M300 446 C286 520 288 620 300 736 M470 452 C490 540 496 640 480 730" fill="none" stroke="#ffffff" stroke-width="8" opacity="0.25" stroke-linecap="round"/>`,
  );
  s.add(`</g>`);
  // blanket edge trim & fringe
  s.add(
    `<path d="${blanket}" fill="none" stroke="#fff6e6" stroke-width="9" opacity="0.9"/>`,
    `<path d="${blanket}" fill="none" stroke="#c93e48" stroke-width="3" stroke-dasharray="8 8" opacity="0.7"/>`,
  );
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    // cubic bezier bottom edge: P0(24,716) P1(180,760) P2(440,764) P3(584,722)
    const u = 1 - t;
    const fx = u * u * u * 24 + 3 * u * u * t * 180 + 3 * u * t * t * 440 + t * t * t * 584;
    const fy = u * u * u * 716 + 3 * u * u * t * 760 + 3 * u * t * t * 764 + t * t * t * 722;
    s.add(`<path d="M${f(fx)} ${f(fy + 2)} L${f(fx + (t - 0.5) * 8)} ${f(fy + 18)}" stroke="#fff6e6" stroke-width="4.5" stroke-linecap="round"/>`);
  }

  // WICKER BASKET (left-center)
  s.add(
    `<ellipse cx="196" cy="676" rx="118" ry="22" fill="#3a1a1a" opacity="0.3"/>`,
    // open lid behind (tilted)
    `<g transform="translate(116 552) rotate(-22)">` +
    `<path d="M0 0 L150 0 C156 -22 140 -38 120 -40 L26 -40 C8 -36 -4 -20 0 0 Z" fill="${s.linAt([[0, "#e8b06e"], [0.5, "#c98a4e"], [1, "#9a6236"]], 0, -40, 150, 0)}"/>` +
    `<path d="M8 -8 C46 -14 106 -14 142 -8 M14 -22 C50 -28 102 -28 134 -22 M20 -32 C52 -36 96 -36 124 -32" fill="none" stroke="#8a5630" stroke-width="4" opacity="0.5"/>` +
    `<path d="M0 0 L150 0" stroke="#7a4a2a" stroke-width="8" stroke-linecap="round"/>` +
    `</g>`,
    // handle arch
    `<path d="M138 566 C140 488 286 484 292 566" fill="none" stroke="#8a5630" stroke-width="22" stroke-linecap="round"/>`,
    `<path d="M138 566 C140 488 286 484 292 566" fill="none" stroke="#d89a5a" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M150 530 C176 494 256 490 282 522" fill="none" stroke="#a86a3a" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 12" opacity="0.8"/>`,
    // contents behind rim: baguette & cloth
    `<path d="M218 566 C246 544 282 508 318 486 C330 480 340 490 332 502 C306 532 278 558 252 576 Z" fill="#e0a45a"/>`,
    `<path d="M236 560 C262 534 294 506 322 490" fill="none" stroke="#f6cc8a" stroke-width="7" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M248 546 L262 554 M268 528 L280 536 M288 510 L300 518" stroke="#a86a32" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M140 566 C160 548 196 552 214 566 L214 586 L136 586 Z" fill="#fff6e6"/>`,
    // basket body
    `<path d="M104 568 C110 640 136 678 198 680 C260 678 286 640 292 568 Z" fill="${s.linAt([[0, "#e8b06e"], [0.45, "#c98a4e"], [1, "#8a5630"]], 104, 568, 292, 682)}"/>`,
    `<g clip-path="${s.clipRaw(`<path d="M104 568 C110 640 136 678 198 680 C260 678 286 640 292 568 Z"/>`)}">${weave(88, 548, 220, 150, "#7a4a2a", 22, 3.2, 0.45)}${weave(96, 548, 212, 150, "#ffe0a8", 22, 2, 0.32)}</g>`,
    `<path d="M100 566 C150 586 246 586 296 566" fill="none" stroke="#7a4a2a" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M102 562 C150 582 246 582 294 562" fill="none" stroke="#ffe0a8" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 10" opacity="0.8"/>`,
  );
  // grapes spilling from basket front
  s.add(
    `<path d="M196 620 C216 612 240 620 256 636" fill="none" stroke="#5a8a3a" stroke-width="5" stroke-linecap="round"/>`,
    [
      [206, 636, 10, "#8a5ac0"], [224, 630, 10, "#9a6ad0"], [242, 638, 10, "#7a4ab0"], [214, 650, 10, "#9a6ad0"], [232, 652, 10, "#8a5ac0"], [250, 650, 9, "#a878e0"], [226, 666, 9, "#7a4ab0"], [244, 666, 9, "#9a6ad0"],
    ].map(([gx, gy, gr, gc]) => `<g><circle cx="${gx}" cy="${gy}" r="${gr}" fill="${gc}"/><circle cx="${(gx as number) - 3}" cy="${(gy as number) - 3}" r="3" fill="#e0c8ff" opacity="0.55"/></g>`).join(""),
    leaf(190, 616, 24, -150, "#4f9a52", "#8fd48a"), leaf(254, 630, 22, -22, "#3f8a4a", "#8fd48a"),
  );

  // Loose fruit (apple, green apple, lemon)
  s.add(
    `<g><circle cx="266" cy="704" r="26" fill="#e04a4a"/><path d="M248 700 C250 686 262 678 276 680" fill="none" stroke="#ff9a8a" stroke-width="6" stroke-linecap="round" opacity="0.65"/><circle cx="258" cy="694" r="4" fill="#ffd0c8" opacity="0.6"/><path d="M266 678 C264 668 270 660 276 658" fill="none" stroke="#6e4126" stroke-width="5" stroke-linecap="round"/><ellipse cx="278" cy="664" rx="12" ry="6" fill="#4f9a52" transform="rotate(20 278 664)"/></g>`,
    `<g><circle cx="322" cy="726" r="24" fill="#8fc85a"/><path d="M306 718 C310 706 322 700 336 704" fill="none" stroke="#d8f4a8" stroke-width="5.5" stroke-linecap="round" opacity="0.7"/><path d="M322 702 C320 692 326 686 332 684" fill="none" stroke="#6e4126" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="334" cy="690" rx="11" ry="5.5" fill="#4f9a52" transform="rotate(24 334 690)"/></g>`,
    lemon(282, 756, 0.86, -18),
  );

  // Plate of sandwiches (center-right)
  s.add(s.halo(394, 596, 130, "#fff3c8", 0.3, 0.45));
  s.add(
    `<ellipse cx="396" cy="634" rx="102" ry="26" fill="#3a1a1a" opacity="0.25"/>`,
    // napkin
    `<path d="M298 592 L474 560 L512 618 L330 654 Z" fill="#fff6e6" opacity="0.92"/>`,
    `<path d="M306 596 L470 566 L504 614 L334 646 Z" fill="none" stroke="#7ac8c0" stroke-width="3.4" opacity="0.7" stroke-dasharray="6 7"/>`,
    // plate
    `<ellipse cx="394" cy="616" rx="98" ry="25" fill="#d8c8b8"/>`,
    `<ellipse cx="394" cy="608" rx="98" ry="25" fill="#fffdf6"/>`,
    `<ellipse cx="394" cy="608" rx="76" ry="18" fill="none" stroke="#7ac8c0" stroke-width="4" opacity="0.65"/>`,
  );
  // sandwiches: neat triangular halves showing their layers
  const sando = (sx: number, sy: number, rot: number, sc: number) => {
    const tri = "M-46 14 L0 -40 L46 14 Z";
    const tc = s.clipRaw(`<path d="${tri}"/>`);
    return (
      `<g transform="translate(${f(sx)} ${f(sy)}) rotate(${rot}) scale(${sc})">` +
      `<ellipse cx="0" cy="16" rx="50" ry="10" fill="#b8946a" opacity="0.35"/>` +
      `<g clip-path="${tc}">` +
      `<rect x="-50" y="-42" width="100" height="60" fill="#f6cc8a"/>` +
      `<rect x="-50" y="4" width="100" height="12" fill="#e0a04a"/>` +
      `<path d="M-50 -4 C-36 -10 -26 0 -14 -5 C-4 -9 6 0 16 -5 C28 -10 38 0 50 -4 L50 2 C38 6 28 -2 16 3 C6 8 -4 -2 -14 3 C-26 8 -36 -2 -50 2 Z" fill="#6ab84a"/>` +
      `<rect x="-50" y="-11" width="100" height="7" fill="#f07828"/>` +
      `<path d="M-50 -17 L50 -17 L50 -12 C38 -8 30 -14 20 -11 C8 -8 2 -14 -10 -11 C-22 -8 -30 -14 -42 -11 L-50 -13 Z" fill="#ffe066"/>` +
      `<rect x="-50" y="-42" width="100" height="25" fill="#f0bc6a"/>` +
      `<rect x="-50" y="-24" width="100" height="7" fill="#fbe0a8" opacity="0.7"/>` +
      `</g>` +
      `<path d="${tri}" fill="none" stroke="#c98a3e" stroke-width="5" stroke-linejoin="round"/>` +
      `<circle cx="-10" cy="-28" r="2.4" fill="#fff3c8"/><circle cx="8" cy="-33" r="2.4" fill="#fff3c8"/><circle cx="18" cy="-22" r="2.2" fill="#fff3c8"/>` +
      `<path d="M8 -38 L18 -70" stroke="#c98a4a" stroke-width="4" stroke-linecap="round"/><circle cx="19" cy="-74" r="6" fill="#ef6f6c"/>` +
      `</g>`
    );
  };
  s.add(sando(358, 594, -9, 0.92), sando(416, 592, 7, 0.96), sando(388, 578, -2, 0.84));

  // Lemonade jar (back-right)
  s.add(
    `<g transform="translate(472 574)">` +
    `<ellipse cx="0" cy="6" rx="42" ry="10" fill="#3a1a1a" opacity="0.28"/>` +
    `<path d="M-32 -94 L32 -94 L30 -74 L26 -74 L26 0 C26 6 -26 6 -26 0 L-26 -74 L-30 -74 Z" fill="#e8fbff" opacity="0.65" stroke="#bfe0dc" stroke-width="3"/>` +
    `<path d="M-23 -72 L23 -72 L23 -5 C12 0 -12 0 -23 -5 Z" fill="${s.lin([[0, "#fff0a0"], [1, "#f6c63a"]])}"/>` +
    `<ellipse cx="0" cy="-72" rx="23" ry="6" fill="#fff6c0"/>` +
    `<circle cx="-8" cy="-44" r="13" fill="#fff6c8" stroke="#ffd23f" stroke-width="4"/><path d="M-8 -44 L-8 -54 M-8 -44 L0 -40 M-8 -44 L-8 -34 M-8 -44 L-16 -40" stroke="#ffe066" stroke-width="2.6"/>` +
    `<rect x="-18" y="-64" width="14" height="13" rx="4" fill="#ffffff" opacity="0.5" transform="rotate(-10 -18 -64)"/>` +
    `<path d="M-22 -88 L-20 -10" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.65"/>` +
    `<path d="M12 -76 L26 -122" stroke="#ef6f6c" stroke-width="7" stroke-linecap="round"/><path d="M12 -76 L26 -122" stroke="#fff6e6" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 8"/>` +
    `<rect x="-34" y="-104" width="68" height="12" rx="4" fill="#d8a84a"/><path d="M-28 -98 L28 -98" stroke="#ffe6a0" stroke-width="3" opacity="0.7"/>` +
    `</g>`,
  );

  // Bowl of berries (right)
  s.add(
    `<ellipse cx="512" cy="668" rx="62" ry="13" fill="#3a1a1a" opacity="0.3"/>`,
    `<path d="M454 614 C456 648 480 668 512 668 C544 668 568 648 570 614 Z" fill="${s.linAt([[0, "#8fdcd4"], [1, "#2f8a8a"]], 454, 614, 570, 668)}"/>`,
    `<path d="M464 624 C466 642 480 654 496 660" fill="none" stroke="#d8fbf6" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`,
    `<path d="M462 638 C486 650 538 650 562 638" fill="none" stroke="#fff6e6" stroke-width="4" opacity="0.55" stroke-dasharray="5 7"/>`,
    `<ellipse cx="512" cy="614" rx="58" ry="15" fill="#267078"/>`,
    // strawberries & blueberries
    [
      [488, 598, 19, -14], [518, 592, 20, 6], [542, 606, 17, 20], [504, 606, 17, -4],
    ].map(([bx, by, br, rot]) => `<g transform="translate(${bx} ${by}) rotate(${rot as number})"><path d="M0 ${(br as number) * 0.9} C${-(br as number) * 0.9} ${(br as number) * 0.2} ${-(br as number) * 0.8} ${-(br as number) * 0.7} 0 ${-(br as number) * 0.6} C${(br as number) * 0.8} ${-(br as number) * 0.7} ${(br as number) * 0.9} ${(br as number) * 0.2} 0 ${(br as number) * 0.9} Z" fill="#e83a4a"/><path d="M-5 -3 C-8 2 -6 7 0 10" fill="none" stroke="#ff9a8a" stroke-width="4" stroke-linecap="round" opacity="0.65"/><path d="M-10 ${-(br as number) * 0.55} L0 ${-(br as number) * 0.85} L10 ${-(br as number) * 0.55} Z" fill="#4f9a52"/><circle cx="-4" cy="2" r="1.6" fill="#ffe0a0"/><circle cx="4" cy="5" r="1.6" fill="#ffe0a0"/><circle cx="1" cy="-4" r="1.6" fill="#ffe0a0"/></g>`).join(""),
    `<circle cx="476" cy="614" r="7" fill="#4a4a9a"/><circle cx="474" cy="612" r="2.2" fill="#a8b0f0"/><circle cx="552" cy="622" r="7" fill="#4a4a9a"/><circle cx="550" cy="620" r="2.2" fill="#a8b0f0"/>`,
    leaf(508, 586, 24, -60, "#4f9a52", "#8fd48a"),
  );

  // Berry tart on small plate (front center-right)
  s.add(
    `<ellipse cx="408" cy="736" rx="76" ry="20" fill="#3a1a1a" opacity="0.28"/>`,
    `<ellipse cx="408" cy="730" rx="74" ry="20" fill="#d8c8b8"/>`,
    `<ellipse cx="408" cy="724" rx="74" ry="20" fill="#fffdf6"/>`,
    `<ellipse cx="408" cy="724" rx="58" ry="14" fill="none" stroke="#ef8a7a" stroke-width="4" opacity="0.65"/>`,
    // tart base
    `<ellipse cx="408" cy="712" rx="56" ry="16" fill="#c98a3e"/>`,
    `<ellipse cx="408" cy="704" rx="56" ry="17" fill="#f0c060"/>`,
    `<ellipse cx="408" cy="702" rx="46" ry="13" fill="#fff6e6"/>`,
    // berries & glaze
    `<circle cx="386" cy="698" r="11" fill="#e84a5a"/><circle cx="402" cy="694" r="12" fill="#d9304a"/><circle cx="420" cy="697" r="11" fill="#f0566a"/><circle cx="434" cy="703" r="9.5" fill="#c92440"/><circle cx="396" cy="707" r="9" fill="#8a5ac0"/><circle cx="414" cy="708" r="9" fill="#4a4a9a"/>`,
    `<circle cx="382" cy="694" r="3.4" fill="#ffb0a0" opacity="0.75"/><circle cx="399" cy="689" r="3.4" fill="#ffb0a0" opacity="0.75"/><circle cx="422" cy="693" r="3" fill="#ffb0a0" opacity="0.7"/>`,
    leaf(410, 686, 20, -40, "#4f9a52", "#8fd48a"), leaf(416, 688, 18, 6, "#3f8a4a", "#8fd48a"),
  );

  // Loose grapes & crumbs around blanket
  s.add(
    `<circle cx="454" cy="756" r="7" fill="#8a5ac0"/><circle cx="452" cy="754" r="2.2" fill="#e0c8ff" opacity="0.6"/><circle cx="468" cy="766" r="7" fill="#9a6ad0"/><circle cx="466" cy="764" r="2.2" fill="#e0c8ff" opacity="0.6"/>`,
    `<circle cx="338" cy="666" r="3.4" fill="#d8a85a"/><circle cx="350" cy="674" r="2.6" fill="#c9944e"/>`,
  );

  // ANTS marching across the blanket toward a crumb
  const ant = (ax: number, ay: number, rot: number) =>
    `<g transform="translate(${f(ax)} ${f(ay)}) rotate(${rot}) scale(0.82)">` +
    `<ellipse cx="-2" cy="4" rx="13" ry="4.6" fill="#2e1a1a" opacity="0.22"/>` +
    `<path d="M-10 -2 L-15 -9 M-9 3 L-14 10 M-1 4 L-2 11 M5 3 L9 10 M1 -4 L6 -10" stroke="#2a1818" stroke-width="2.4" stroke-linecap="round" fill="none"/>` +
    `<circle cx="-8" cy="1" r="5.6" fill="#2a1818"/><circle cx="0" cy="0" r="4.4" fill="#3a2020"/><circle cx="7" cy="1" r="6" fill="#2a1818"/><circle cx="12.8" cy="0" r="4.6" fill="#3a2020"/>` +
    `<circle cx="-15.2" cy="-1.4" r="1.5" fill="#fff6e6"/><circle cx="-14" cy="2" r="1.4" fill="#fff6e6"/>` +
    `<path d="M-15 -2 L-22 -8 M-15 -1 L-23 2" stroke="#2a1818" stroke-width="2" stroke-linecap="round" fill="none"/>` +
    `</g>`;
  s.add(
    `<path d="M594 746 C566 734 534 718 506 702 C488 692 468 684 450 681" fill="none" stroke="#3a2020" stroke-width="2.4" stroke-dasharray="2 12" stroke-linecap="round" opacity="0.4"/>`,
    ant(576, 736, -24), ant(540, 718, -18), ant(504, 700, -10), ant(470, 688, -4),
    // crumb
    `<circle cx="446" cy="680" r="5.4" fill="#f0c060"/><circle cx="438" cy="676" r="3.4" fill="#e0a84a"/><circle cx="452" cy="675" r="2.4" fill="#ffe6a0"/>`,
  );

  // Foreground grass, daisies & poppies framing corners
  s.add(
    grassTuft(20, 792, 60, "#2a6e36"), grassTuft(74, 796, 46, "#2f7a3e"), grassTuft(586, 794, 58, "#2a6e36"), grassTuft(532, 796, 44, "#2f7a3e"),
    wildflower(40, 794, 76, 18, "#ffffff", "#ffd23f", "#2a6e36", 8, -6),
    wildflower(98, 798, 56, 14, "#ffb3c8", "#ffe08a", "#2a6e36", 7, 4),
    wildflower(562, 796, 70, 17, "#ffffff", "#ffd23f", "#2a6e36", 8, 5),
    wildflower(506, 798, 52, 13, "#ff8a6a", "#ffe08a", "#2a6e36", 7, -4),
    wildflower(180, 792, 38, 11, "#ffd23f", "#e8843a", "#2a6e36", 6, 3),
    wildflower(446, 796, 36, 10, "#ffffff", "#ffd23f", "#2a6e36", 6, -3),
    grassTuft(250, 796, 36, "#256630"), grassTuft(384, 798, 34, "#256630"),
  );
  // Butterflies
  s.add(
    `<g transform="translate(496 390) rotate(12)"><ellipse cx="-11" cy="-6" rx="13" ry="10" fill="#ffb3c8" transform="rotate(-24 -11 -6)"/><ellipse cx="11" cy="-6" rx="13" ry="10" fill="#ffd166" transform="rotate(24 11 -6)"/><ellipse cx="-8" cy="6" rx="8" ry="6" fill="#ff9fb8"/><ellipse cx="8" cy="6" rx="8" ry="6" fill="#ffb347"/><rect x="-1.8" y="-8" width="3.6" height="18" rx="1.8" fill="#4a3030"/></g>`,
    `<g transform="translate(212 388) rotate(-14) scale(0.72)"><ellipse cx="-11" cy="-6" rx="13" ry="10" fill="#fff6e6" transform="rotate(-24 -11 -6)"/><ellipse cx="11" cy="-6" rx="13" ry="10" fill="#a8e0f4" transform="rotate(24 11 -6)"/><ellipse cx="-8" cy="6" rx="8" ry="6" fill="#fff"/><ellipse cx="8" cy="6" rx="8" ry="6" fill="#8fd4ee"/><rect x="-1.8" y="-8" width="3.6" height="18" rx="1.8" fill="#4a3030"/></g>`,
  );
  // sun sparkles & dust
  s.add(dust(1733, 20, [60, 120], [440, 300], 120, ["#fff6c8", "#fffbe8"], { rMax: 2.6, sparkle: 0.2, oMin: 0.25, oMax: 0.65 }));
  s.add(sparkle(576, 196, 8, "#fffbe8", 0.9), sparkle(310, 60, 7, "#fff6d8", 0.85), sparkle(430, 340, 6, "#fffbe8", 0.8), sparkle(160, 470, 6, "#fff6d8", 0.8));
  s.vignette(0.26, "#144a2a");
}

/* ================================================================== */
/* 174 — The Birthday Cake                                             */
/* ================================================================== */

export function card174(s: Scene): void {
  // Blush party wall
  s.add(`<rect width="600" height="800" fill="${s.lin([[0, "#ffe8de"], [0.4, "#ffd4c8"], [0.75, "#f6b6b2"], [1, "#d88892"]])}"/>`);
  // subtle polka dots on wall
  for (let gy = 0; gy < 7; gy++) {
    for (let gx = 0; gx < 7; gx++) {
      s.add(`<circle cx="${34 + gx * 92 + (gy % 2 ? 46 : 0)}" cy="${88 + gy * 86}" r="6" fill="#fff6e6" opacity="0.32"/>`);
    }
  }

  // Bunting
  s.add(bunting(18, 42, 582, 54, 46, 12, ["#ef6f6c", "#7ac8c0", "#ffd166", "#fff6e6", "#f6a05a", "#ff9fb8"], 26));

  // BALLOONS bobbing behind
  const bl = [
    [112, 226, 46, 56, "#ff8a8a", "#d85a6a"],
    [492, 206, 46, 56, "#5ab8b8", "#2f8a9a"],
    [398, 138, 36, 44, "#ffd166", "#d89a3a"],
    [206, 132, 34, 42, "#b9a0e0", "#8a70b8"],
    [552, 310, 34, 42, "#ff9fb8", "#d86a8a"],
    [54, 344, 30, 38, "#8fd4c8", "#4aa89a"],
  ] as const;
  for (const [bx, by, brx, bry, bc, bs] of bl) {
    s.add(s.halo(bx, by, brx * 2, bc, 0.28, 0.45));
    s.add(`<path d="M${bx} ${by + bry + 8} C${bx - 18} ${by + bry + 70} ${bx + 20} ${by + bry + 110} ${bx - 6} ${by + bry + 170}" fill="none" stroke="#b87a7a" stroke-width="2.6" opacity="0.65"/>`);
    s.add(`<line x1="${bx}" y1="${by + bry}" x2="${bx}" y2="${by + bry - 0}" stroke="${bs}" stroke-width="1"/>`);
    s.add(balloon(bx, by, brx, bry, bc, bs));
  }
  // confetti & curly streamers
  s.add(
    `<path d="M260 66 C280 100 240 126 268 156 C286 176 262 196 276 210" fill="none" stroke="#ff8a8a" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M448 66 C432 104 468 128 444 158 C428 178 448 196 438 214" fill="none" stroke="#5ab8b8" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M326 180 C344 202 320 224 338 246" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
  );
  const ccols = ["#ef6f6c", "#7ac8c0", "#ffd166", "#b9a0e0", "#f6a05a", "#ff9fb8"];
  const crand = rng(1741);
  for (let i = 0; i < 46; i++) {
    const cx = 20 + crand() * 560, cy = 60 + crand() * 430;
    const c = ccols[Math.floor(crand() * ccols.length)];
    const rot = Math.floor(crand() * 360);
    if (i % 3 === 0) {
      s.add(`<rect x="${f(cx)}" y="${f(cy)}" width="12" height="5" rx="2" fill="${c}" transform="rotate(${rot} ${f(cx)} ${f(cy)})" opacity="0.85"/>`);
    } else {
      s.add(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(2.4 + crand() * 2.6)}" fill="${c}" opacity="0.8"/>`);
    }
  }

  // PUPPY behind table (eagerly eyeing the cake), party hat
  s.add(s.halo(494, 520, 150, "#fff3c8", 0.35, 0.45));
  s.add(
    `<g transform="translate(494 556)">` +
    // body behind table
    `<path d="M-68 100 C-78 30 -56 -18 0 -22 C56 -18 78 30 68 100 Z" fill="${s.linAt([[0, "#fff6e6"], [1, "#ecd0a8"]], -60, -20, 60, 100)}"/>` +
    `<ellipse cx="0" cy="36" rx="38" ry="46" fill="#fffaf0"/>` +
    // collar
    `<path d="M-44 -2 C-22 12 22 12 44 -2" fill="none" stroke="#ef6f6c" stroke-width="12" stroke-linecap="round"/>` +
    `<circle cx="0" cy="16" r="10" fill="#ffd166" stroke="#d89a2a" stroke-width="2.6"/><circle cx="-2" cy="14" r="3.4" fill="#fff6c8" opacity="0.75"/>` +
    // ears behind head
    `<ellipse cx="-50" cy="-104" rx="20" ry="36" fill="#d89a62" transform="rotate(14 -50 -104)"/>` +
    `<ellipse cx="50" cy="-104" rx="20" ry="36" fill="#d89a62" transform="rotate(-14 50 -104)"/>` +
    `<ellipse cx="-50" cy="-100" rx="10" ry="22" fill="#f6c0b0" transform="rotate(14 -50 -100)" opacity="0.6"/><ellipse cx="50" cy="-100" rx="10" ry="22" fill="#f6c0b0" transform="rotate(-14 50 -100)" opacity="0.6"/>` +
    // head (slightly tilted toward cake)
    `<g transform="rotate(-5 0 -76)">` +
    `<circle cx="0" cy="-76" r="50" fill="${s.linAt([[0, "#fff6e6"], [0.6, "#fbe4c4"], [1, "#e8c498"]], -40, -120, 44, -26)}"/>` +
    // brown patch over right eye
    `<ellipse cx="24" cy="-88" rx="24" ry="25" fill="#e0aa70" opacity="0.9"/>` +
    `<ellipse cx="0" cy="-58" rx="27" ry="20" fill="#fffaf0"/>` +
    `<ellipse cx="0" cy="-66" rx="9.5" ry="7" fill="#3a2430"/>` +
    `<path d="M0 -59 L0 -52 M0 -52 Q-9 -46 -16 -50 M0 -52 Q9 -46 16 -50" fill="none" stroke="#6a3a2a" stroke-width="2.8" stroke-linecap="round"/>` +
    // hopeful eyes looking left toward cake
    `<ellipse cx="-20" cy="-86" rx="9.5" ry="11" fill="#3a2430"/><ellipse cx="22" cy="-86" rx="9.5" ry="11" fill="#3a2430"/>` +
    `<circle cx="-24" cy="-90" r="3.6" fill="#fff"/><circle cx="18" cy="-90" r="3.6" fill="#fff"/><circle cx="-17" cy="-82" r="1.6" fill="#fff" opacity="0.7"/><circle cx="25" cy="-82" r="1.6" fill="#fff" opacity="0.7"/>` +
    `<path d="M-32 -104 Q-22 -110 -12 -104 M12 -104 Q22 -110 32 -104" fill="none" stroke="#c98a52" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="-32" cy="-66" r="8.5" fill="#ff9a8a" opacity="0.55"/><circle cx="32" cy="-66" r="8.5" fill="#ff9a8a" opacity="0.55"/>` +
    // tongue hanging happily
    `<path d="M-9 -48 Q0 -30 9 -48 Z" fill="#ff8a9a"/><path d="M0 -47 L0 -36" stroke="#e26a7a" stroke-width="2.2" stroke-linecap="round"/>` +
    `</g>` +
    // party hat (striped cone with pom-pom)
    `<g transform="translate(-4 -168) rotate(-6)">` +
    `<path d="M-30 58 L30 58 L4 -58 Z" fill="#7ac8c0"/>` +
    `<path d="M-22 46 L16 -30 M-10 54 L14 -4 M6 58 L10 6" stroke="#fff6e6" stroke-width="10" opacity="0.85"/>` +
    `<path d="M-30 58 L30 58 L28 68 L-28 68 Z" fill="#ef6f6c"/>` +
    `<path d="M-30 58 C-18 50 18 50 30 58" fill="none" stroke="#ffb0a0" stroke-width="4" opacity="0.7"/>` +
    `<ellipse cx="4" cy="-64" rx="14" ry="13" fill="#ffd166"/><circle cx="0" cy="-68" r="4.4" fill="#fff6c8" opacity="0.75"/>` +
    `<path d="M-16 22 C-6 30 8 30 18 22" fill="none" stroke="#ffe066" stroke-width="7" opacity="0.85"/>` +
    `<circle cx="4" cy="38" r="6" fill="#ffd166"/>` +
    `</g>` +
    `</g>`,
  );

  // TABLE with festive cloth
  s.add(
    `<path d="M-10 622 C120 598 480 598 610 622 L610 800 L-10 800 Z" fill="${s.linAt([[0, "#fff6ea"], [0.35, "#ffe6d8"], [0.75, "#f6c8c0"], [1, "#d8989e"]], 0, 610, 600, 800)}"/>`,
    `<path d="M-10 622 C120 598 480 598 610 622" fill="none" stroke="#ffffff" stroke-width="8" opacity="0.8"/>`,
    // scallop lace trim under edge
    ...Array.from({ length: 22 }, (_, i) => `<circle cx="${6 + i * 28}" cy="${f(618 + Math.sin((i / 21) * Math.PI) * 7)}" r="11" fill="#fffaf0" opacity="0.9"/>`),
    // runner stripes & polka dots on cloth
    `<path d="M170 606 C240 618 360 618 430 606 L466 800 L134 800 Z" fill="#ef8a9a" opacity="0.35"/>`,
    `<path d="M196 614 C254 624 346 624 404 614 L434 800 L166 800 Z" fill="none" stroke="#fff6e6" stroke-width="4" opacity="0.7" stroke-dasharray="8 8"/>`,
  );
  for (const [dx, dy] of [[60, 680], [104, 748], [68, 782], [520, 700], [556, 770], [500, 782], [360, 700], [420, 760], [250, 768], [300, 730]] as const) {
    s.add(`<circle cx="${dx}" cy="${dy}" r="6" fill="#fff6e6" opacity="0.55"/>`);
  }

  // Puppy paws resting on table edge (drawn over table)
  s.add(
    `<g transform="translate(454 640) rotate(-8)"><ellipse cx="0" cy="0" rx="26" ry="17" fill="#fff6e6"/><ellipse cx="0" cy="3" rx="24" ry="12" fill="#f6dcb8"/><path d="M-12 -2 L-12 6 M0 -4 L0 6 M12 -2 L12 6" stroke="#c99a68" stroke-width="3" stroke-linecap="round" opacity="0.7"/><circle cx="-14" cy="-10" r="9" fill="#fff6e6"/><circle cx="0" cy="-13" r="9.5" fill="#fff6e6"/><circle cx="14" cy="-10" r="9" fill="#fff6e6"/></g>`,
    `<g transform="translate(540 654) rotate(8)"><ellipse cx="0" cy="0" rx="25" ry="16" fill="#f6dcb8"/><ellipse cx="0" cy="3" rx="22" ry="11" fill="#e8c498"/><path d="M-11 -2 L-11 6 M0 -4 L0 6 M11 -2 L11 6" stroke="#b8865a" stroke-width="3" stroke-linecap="round" opacity="0.7"/><circle cx="-13" cy="-9" r="8.6" fill="#fbe4c4"/><circle cx="0" cy="-12" r="9" fill="#fbe4c4"/><circle cx="13" cy="-9" r="8.6" fill="#fbe4c4"/></g>`,
  );

  // CAKE STAND + CAKE (hero)
  s.add(s.halo(300, 528, 250, "#ffcf7a", 0.5, 0.42));
  s.add(
    // stand shadow & base
    `<ellipse cx="300" cy="634" rx="164" ry="28" fill="#5a2430" opacity="0.35"/>`,
    `<ellipse cx="300" cy="628" rx="88" ry="16" fill="#e8d4c0"/>`,
    `<ellipse cx="300" cy="622" rx="88" ry="16" fill="#fffaf0"/>`,
    `<path d="M282 626 L282 578 L318 578 L318 626 Z" fill="#f0e0cc"/>`,
    `<path d="M286 622 L286 582 L298 582 L298 622 Z" fill="#fffdf6"/>`,
    `<ellipse cx="300" cy="576" rx="152" ry="28" fill="#d8b8a8"/>`,
    `<ellipse cx="300" cy="570" rx="152" ry="28" fill="#fffaf0"/>`,
    `<ellipse cx="300" cy="570" rx="132" ry="22" fill="none" stroke="#ffd166" stroke-width="5" opacity="0.85"/>`,
    `<path d="M196 566 C238 548 362 548 404 566" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
  );

  // Bottom tier (y 500..604)
  s.add(
    `<path d="M190 510 C190 502 196 498 204 498 L396 498 C404 498 410 502 410 510 L410 594 C410 608 372 614 300 614 C228 614 190 608 190 594 Z" fill="${s.linAt([[0, "#fffdf6"], [0.35, "#fff3e0"], [0.75, "#f6d8c0"], [1, "#dcb49c"]], 190, 498, 410, 614)}"/>`,
    // pink drip glaze
    `<path d="M190 510 C190 502 196 498 204 498 L396 498 C404 498 410 502 410 510 L410 530 C398 542 390 530 382 524 C372 540 358 548 350 532 C338 544 326 548 318 530 C308 542 296 546 288 532 C278 544 266 548 258 530 C250 544 236 548 228 532 C218 542 204 540 190 528 Z" fill="${s.lin([[0, "#ffc0c8"], [0.6, "#ff8fa8"], [1, "#f0708e"]])}"/>`,
    `<path d="M196 512 C196 504 200 502 206 502 L394 502 C400 502 404 504 404 512" fill="none" stroke="#ffe0e4" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M204 524 C240 540 360 540 396 524" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.5" stroke-linecap="round"/>`,
    // vertical shading highlight on left
    `<path d="M212 540 L212 590" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M388 542 L388 588" stroke="#dcae96" stroke-width="9" stroke-linecap="round" opacity="0.45"/>`,
  );
  // sprinkles bottom tier
  const sprand = rng(1742);
  const spcols = ["#ef6f6c", "#7ac8c0", "#ffd166", "#b9a0e0", "#ff8a6a", "#5ab0e0"];
  for (let i = 0; i < 38; i++) {
    const sx = 204 + sprand() * 192;
    const sy = 548 + sprand() * 52;
    const rot = Math.floor(sprand() * 180);
    s.add(`<rect x="${f(sx)}" y="${f(sy)}" width="11" height="4.4" rx="2.2" fill="${spcols[Math.floor(sprand() * spcols.length)]}" transform="rotate(${rot} ${f(sx)} ${f(sy)})"/>`);
  }
  // piped rosettes along bottom tier base
  for (let i = 0; i < 9; i++) {
    const rx = 204 + i * 24;
    s.add(`<g transform="translate(${rx} 604)"><circle r="15" fill="#fff6e6"/><circle cx="-3" cy="-3" r="9" fill="#fffaf0"/><path d="M-7 2 C-3 -6 5 -6 8 0 C4 6 -4 6 -7 2 Z" fill="#ffd6dc" opacity="0.7"/><circle cx="2" cy="-2" r="3" fill="#ff8fa8"/></g>`);
  }

  // Top tier (y 416..514)
  s.add(
    `<path d="M222 428 C222 420 228 416 236 416 L364 416 C372 416 378 420 378 428 L378 504 C378 516 348 522 300 522 C252 522 222 516 222 504 Z" fill="${s.linAt([[0, "#fffdf6"], [0.35, "#fff3e0"], [0.75, "#f6d8c0"], [1, "#dcb49c"]], 222, 416, 378, 522)}"/>`,
    // teal-mint drip glaze
    `<path d="M222 428 C222 420 228 416 236 416 L364 416 C372 416 378 420 378 428 L378 448 C366 460 356 448 348 442 C338 458 326 464 318 450 C308 460 296 464 288 450 C278 462 266 464 258 448 C250 462 236 466 228 452 C222 456 222 444 222 440 Z" fill="${s.lin([[0, "#b8f0e8"], [0.55, "#6accc4"], [1, "#3fa8a8"]])}"/>`,
    `<path d="M228 430 C228 424 232 420 238 420 L362 420 C368 420 372 424 372 430" fill="none" stroke="#e0fffb" stroke-width="4.5" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M236 440 C266 454 334 454 364 440" fill="none" stroke="#ffffff" stroke-width="3.5" opacity="0.5" stroke-linecap="round"/>`,
    `<path d="M242 458 L242 496" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M356 460 L356 494" stroke="#dcae96" stroke-width="7" stroke-linecap="round" opacity="0.42"/>`,
  );
  for (let i = 0; i < 24; i++) {
    const sx = 234 + sprand() * 132;
    const sy = 462 + sprand() * 42;
    const rot = Math.floor(sprand() * 180);
    s.add(`<rect x="${f(sx)}" y="${f(sy)}" width="10" height="4.2" rx="2.1" fill="${spcols[Math.floor(sprand() * spcols.length)]}" transform="rotate(${rot} ${f(sx)} ${f(sy)})"/>`);
  }
  // rosettes along top tier base
  for (let i = 0; i < 7; i++) {
    const rx = 238 + i * 20.6;
    s.add(`<g transform="translate(${rx} 514)"><circle r="13" fill="#fffaf0"/><circle cx="-2.6" cy="-2.6" r="8" fill="#ffffff"/><path d="M-6 2 C-2 -5 4 -5 7 0 C4 5 -3 5 -6 2 Z" fill="#c8f4ee" opacity="0.85"/><circle cx="2" cy="-2" r="2.6" fill="#3f9a9a"/></g>`);
  }

  // Cake top decorations: berries, mint, cream dollops
  s.add(
    `<ellipse cx="300" cy="418" rx="78" ry="13" fill="#fffdf6"/>`,
    // clouds of cream
    `<path d="M232 420 C228 410 238 402 248 406 C252 396 268 396 272 406 C282 402 292 408 290 418 Z" fill="#fff6e6"/>`,
    `<path d="M310 418 C308 408 318 402 328 406 C334 396 350 396 354 406 C364 404 372 410 368 420 Z" fill="#fff6e6"/>`,
    // strawberries & blueberries
    `<g transform="translate(258 406) rotate(-16)"><path d="M0 18 C-16 6 -16 -10 0 -12 C16 -10 16 6 0 18 Z" fill="#e83a4a"/><path d="M-6 -2 C-8 2 -5 7 0 10" stroke="#ff9a8a" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.7"/><path d="M-9 -10 L0 -18 L9 -10 Z" fill="#4f9a52"/><circle cx="-3" cy="2" r="1.5" fill="#ffe0a0"/><circle cx="4" cy="4" r="1.5" fill="#ffe0a0"/></g>`,
    `<g transform="translate(344 408) rotate(14)"><path d="M0 17 C-15 6 -15 -9 0 -11 C15 -9 15 6 0 17 Z" fill="#e83a4a"/><path d="M-5 -2 C-7 2 -4 6 0 9" stroke="#ff9a8a" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.7"/><path d="M-8 -9 L0 -17 L8 -9 Z" fill="#4f9a52"/><circle cx="3" cy="3" r="1.4" fill="#ffe0a0"/></g>`,
    `<circle cx="298" cy="410" r="9" fill="#4a4a9a"/><circle cx="295" cy="407" r="2.8" fill="#a8b0f0"/><circle cx="320" cy="416" r="8" fill="#4a4a9a"/><circle cx="318" cy="414" r="2.4" fill="#a8b0f0"/><circle cx="278" cy="416" r="7.4" fill="#4a4a9a"/><circle cx="276" cy="414" r="2.2" fill="#a8b0f0"/>`,
    leaf(300, 408, 24, -60, "#4f9a52", "#8fd48a"), leaf(300, 408, 22, -120, "#3f8a4a", "#8fd48a"),
  );

  // BIRTHDAY CANDLES with glowing flames
  const candle = (cx: number, base: number, h: number, c1: string, c2: string) => {
    let g = `<g transform="translate(${cx} ${base})">`;
    g += `<rect x="-7" y="${-h}" width="14" height="${h}" rx="5" fill="${c1}"/>`;
    for (let k = 0; k < 4; k++) {
      g += `<path d="M-7 ${-h + 8 + k * 12} L7 ${-h + 2 + k * 12} L7 ${-h + 8 + k * 12} L-7 ${-h + 14 + k * 12} Z" fill="${c2}"/>`;
    }
    g += `<rect x="-7" y="${-h}" width="5" height="${h}" rx="2.5" fill="#ffffff" opacity="0.35"/>`;
    g += `<path d="M0 ${-h} L0 ${-h - 8}" stroke="#5a3a2a" stroke-width="3" stroke-linecap="round"/>`;
    // halo & flame
    g += s.halo(0, -h - 22, 36, "#ffd166", 0.75, 0.35);
    g += `<path d="M0 ${-h - 6} C-11 ${-h - 18} -8 ${-h - 32} 0 ${-h - 42} C8 ${-h - 32} 11 ${-h - 18} 0 ${-h - 6} Z" fill="#ff9a2e"/>`;
    g += `<path d="M0 ${-h - 9} C-6 ${-h - 18} -4 ${-h - 28} 0 ${-h - 35} C4 ${-h - 28} 6 ${-h - 18} 0 ${-h - 9} Z" fill="#ffe066"/>`;
    g += `<path d="M0 ${-h - 12} C-3 ${-h - 18} -2 ${-h - 24} 0 ${-h - 28} C2 ${-h - 24} 3 ${-h - 18} 0 ${-h - 12} Z" fill="#fffbe8"/>`;
    g += `<circle cx="0" cy="${-h - 18}" r="3" fill="#fffdf0"/>`;
    g += `</g>`;
    return g;
  };
  s.add(
    candle(250, 414, 58, "#ff8fa8", "#fff6e6"),
    candle(275, 412, 66, "#5ab8b8", "#fff6e6"),
    candle(300, 410, 72, "#ffd166", "#ff8a6a"),
    candle(325, 412, 66, "#b9a0e0", "#fff6e6"),
    candle(350, 414, 58, "#ff8f6a", "#fff6e6"),
  );
  // glow wash over top of cake
  s.add(s.halo(300, 360, 160, "#ffe6a8", 0.35, 0.4));

  // PRESENT on table left
  s.add(
    `<g transform="translate(106 634) rotate(-6)">` +
    `<ellipse cx="0" cy="30" rx="66" ry="14" fill="#5a2430" opacity="0.3"/>` +
    `<rect x="-54" y="-34" width="108" height="64" rx="8" fill="${s.linAt([[0, "#5ab8b8"], [0.6, "#3f9a9a"], [1, "#267a84"]], -54, -34, 54, 30)}"/>` +
    `<rect x="-54" y="-34" width="108" height="20" rx="8" fill="#7ad0cc" opacity="0.75"/>` +
    `<rect x="-11" y="-34" width="22" height="64" fill="#ffd166"/><rect x="-54" y="-8" width="108" height="18" fill="#ffd166"/>` +
    `<path d="M-11 -34 L11 -34 M-54 -8 L54 -8" stroke="#fff6c8" stroke-width="3" opacity="0.6"/>` +
    // bow
    `<path d="M0 -34 C-34 -58 -44 -30 -8 -26 C-30 -64 -4 -70 0 -38 C4 -70 30 -64 8 -26 C44 -30 34 -58 0 -34 Z" fill="#ffd166"/>` +
    `<path d="M0 -34 C-22 -48 -28 -34 -6 -28 M0 -34 C22 -48 28 -34 6 -28" fill="none" stroke="#e0a82a" stroke-width="3.4" stroke-linecap="round"/>` +
    `<circle cx="0" cy="-34" r="7" fill="#ffe680"/>` +
    // little pattern dots
    `<circle cx="-36" cy="8" r="4" fill="#fff6e6" opacity="0.6"/><circle cx="36" cy="12" r="4" fill="#fff6e6" opacity="0.6"/>` +
    `</g>`,
  );

  // Small stack of plates + forks right-front / sprinkles pot front-left
  s.add(
    `<g transform="translate(146 752)">` +
    `<ellipse cx="0" cy="8" rx="64" ry="15" fill="#5a2430" opacity="0.3"/>` +
    `<ellipse cx="0" cy="0" rx="62" ry="16" fill="#e8d4c0"/><ellipse cx="0" cy="-8" rx="62" ry="16" fill="#fffaf0"/>` +
    `<ellipse cx="0" cy="-16" rx="62" ry="16" fill="#e8d4c0"/><ellipse cx="0" cy="-24" rx="62" ry="16" fill="#fffaf0"/>` +
    `<ellipse cx="0" cy="-24" rx="46" ry="11" fill="none" stroke="#ffd166" stroke-width="4" opacity="0.8"/>` +
    `<path d="M-58 -30 C-52 -36 -44 -36 -38 -30 C-30 -38 -20 -38 -12 -30" fill="none" stroke="#ff8fa8" stroke-width="4" stroke-linecap="round"/>` +
    `</g>`,
    // fork & napkin
    `<g transform="translate(500 752) rotate(8)"><path d="M-44 0 L36 -16 L48 22 L-32 38 Z" fill="#fff6e6"/><path d="M-38 4 L38 -10 L46 18 L-30 32 Z" fill="none" stroke="#7ac8c0" stroke-width="3" opacity="0.7" stroke-dasharray="5 6"/><path d="M4 -30 L30 6" stroke="#d8c8b8" stroke-width="5" stroke-linecap="round"/><path d="M0 -34 L-4 -26 M7 -37 L3 -29 M14 -39 L10 -31" stroke="#d8c8b8" stroke-width="4" stroke-linecap="round"/></g>`,
  );
  // little bowl of extra berries & dropped strawberry front-center
  s.add(
    `<g transform="translate(382 764)"><ellipse cx="0" cy="8" rx="44" ry="10" fill="#5a2430" opacity="0.28"/><path d="M-36 -4 C-34 12 -18 20 0 20 C18 20 34 12 36 -4 Z" fill="#ffd166"/><path d="M-36 -4 C-22 -12 22 -12 36 -4 L34 2 C20 -6 -20 -6 -34 2 Z" fill="#ffe680"/><ellipse cx="0" cy="-4" rx="32" ry="7" fill="#fff6e6"/><circle cx="-12" cy="-8" r="8" fill="#e84a5a"/><circle cx="4" cy="-10" r="8" fill="#d9304a"/><circle cx="18" cy="-6" r="7" fill="#8a5ac0"/><circle cx="-2" cy="-4" r="6" fill="#4a4a9a"/></g>`,
    `<g transform="translate(252 748) rotate(10)"><path d="M0 16 C-14 6 -14 -8 0 -10 C14 -8 14 6 0 16 Z" fill="#e83a4a"/><path d="M-4 -2 C-6 2 -4 6 0 9" stroke="#ff9a8a" stroke-width="3.6" fill="none" stroke-linecap="round" opacity="0.7"/><path d="M-8 -8 L0 -15 L8 -8 Z" fill="#4f9a52"/></g>`,
  );

  // Sprinkles + confetti on the table & floating sparkles
  s.add(
    scatter(1743, 30, [40, 660, 560, 792], ["#ef6f6c", "#7ac8c0", "#ffd166", "#b9a0e0", "#ff9fb8"], 2.4, 4.6, 0.6, 0.95),
  );
  s.add(dust(1744, 24, [140, 280], [460, 560], 130, ["#fff6c8", "#ffe6a8", "#fffbe8"], { rMax: 2.6, sparkle: 0.24, oMin: 0.3, oMax: 0.8 }));
  s.add(sparkle(354, 348, 8, "#fffbe8", 0.9), sparkle(250, 330, 7, "#fff6d8", 0.85), sparkle(140, 200, 8, "#fffbe8", 0.85), sparkle(546, 420, 7, "#fff6d8", 0.8), sparkle(430, 340, 6, "#fff3c8", 0.8), sparkle(64, 268, 6, "#fffbe8", 0.75));
  s.add(heart(74, 462, 10, "#ff8fa8", 'opacity="0.85"'), heart(560, 468, 9, "#ffb3c8", 'opacity="0.8"'), heart(236, 470, 7, "#ffd166", 'opacity="0.8"'));
  s.vignette(0.3, "#4a1a2a");
}

export const hearthA: Array<(s: Scene) => void> = [
  card157,
  card158,
  card159,
  card160,
  card161,
  card162,
  card163,
  card164,
  card165,
  card166,
  card167,
  card168,
  card169,
  card170,
  card171,
  card172,
  card173,
  card174,
];

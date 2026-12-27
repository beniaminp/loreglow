/**
 * Illustration kit for the storybook card deck.
 * A tiny deterministic SVG scene DSL: gradients, glows, masks, grain, and
 * reusable storybook primitives (stars, clouds, waves, fish, boats, trees...).
 * No randomness outside seeded PRNGs, no external assets, no text.
 */

export type Stop = [number | string, string, number?];

export const f = (v: number): string => {
  const r = Math.round(v * 100) / 100;
  return Object.is(r, -0) ? "0" : String(r);
};

/** Deterministic PRNG (mulberry32). */
export function rng(seed: number): () => number {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick<T>(rand: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length) % arr.length];
}

const stopStr = (stops: Stop[]): string =>
  stops
    .map(
      ([o, c, a]) =>
        `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${f(a)}"` : ""}/>`,
    )
    .join("");

export class Scene {
  defs: string[] = [];
  body: string[] = [];
  private count = 0;

  constructor(public seed = 1) {}

  uid(prefix = "d"): string {
    return `${prefix}${this.count++}`;
  }

  add(...parts: unknown[]): this {
    const push = (p: unknown) => {
      if (Array.isArray(p)) p.forEach(push);
      else if (typeof p === "string" && p.length) this.body.push(p);
    };
    parts.forEach(push);
    return this;
  }

  /** Linear gradient in objectBoundingBox units (default: top -> bottom). */
  lin(stops: Stop[], x1 = 0, y1 = 0, x2 = 0, y2 = 1): string {
    const id = this.uid("l");
    this.defs.push(
      `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stopStr(stops)}</linearGradient>`,
    );
    return `url(#${id})`;
  }

  linAt(stops: Stop[], x1: number, y1: number, x2: number, y2: number): string {
    const id = this.uid("l");
    this.defs.push(
      `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}">${stopStr(stops)}</linearGradient>`,
    );
    return `url(#${id})`;
  }

  /** Radial gradient in objectBoundingBox units. */
  rad(stops: Stop[], cx = 0.5, cy = 0.5, r = 0.5, fx?: number, fy?: number): string {
    const id = this.uid("r");
    this.defs.push(
      `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx !== undefined ? ` fx="${fx}" fy="${fy}"` : ""}>${stopStr(stops)}</radialGradient>`,
    );
    return `url(#${id})`;
  }

  radAt(stops: Stop[], cx: number, cy: number, r: number, fx = cx, fy = cy): string {
    const id = this.uid("r");
    this.defs.push(
      `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fx="${f(fx)}" fy="${f(fy)}">${stopStr(stops)}</radialGradient>`,
    );
    return `url(#${id})`;
  }

  /** Soft radial halo circle. */
  halo(x: number, y: number, r: number, color: string, alpha = 0.65, mid = 0.45): string {
    const g = this.radAt(
      [
        [0, color, alpha],
        [mid, color, alpha * 0.42],
        [1, color, 0],
      ],
      x,
      y,
      r,
    );
    return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${g}"/>`;
  }

  /** Blur filter (use for haze, bokeh, soft shadows). */
  blur(std = 6, region?: [number, number, number, number]): string {
    const id = this.uid("f");
    const r = region
      ? ` filterUnits="userSpaceOnUse" x="${region[0]}" y="${region[1]}" width="${region[2]}" height="${region[3]}"`
      : ` x="-60%" y="-60%" width="220%" height="220%"`;
    this.defs.push(
      `<filter id="${id}"${r} color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${std}"/></filter>`,
    );
    return `url(#${id})`;
  }

  /** Glow filter: blurred copy under the source graphic. */
  glow(std = 5, strength = 2, pad = 150): string {
    const id = this.uid("f");
    this.defs.push(
      `<filter id="${id}" x="-${pad}%" y="-${pad}%" width="${100 + pad * 2}%" height="${100 + pad * 2}%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${std}" result="b"/><feMerge>${`<feMergeNode in="b"/>`.repeat(strength)}<feMergeNode in="SourceGraphic"/></feMerge></filter>`,
    );
    return `url(#${id})`;
  }

  clipRect(x = 0, y = 0, w = 600, h = 800): string {
    const id = this.uid("c");
    this.defs.push(
      `<clipPath id="${id}"><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/></clipPath>`,
    );
    return `url(#${id})`;
  }

  clipRaw(inner: string): string {
    const id = this.uid("c");
    this.defs.push(`<clipPath id="${id}">${inner}</clipPath>`);
    return `url(#${id})`;
  }

  maskRaw(inner: string, x = 0, y = 0, w = 600, h = 800): string {
    const id = this.uid("m");
    this.defs.push(
      `<mask id="${id}" maskUnits="userSpaceOnUse" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}">${inner}</mask>`,
    );
    return `url(#${id})`;
  }

  /** Optional dark edge vignette; call after the scene is composed. */
  vignette(strength = 0.38, color = "#060818"): void {
    const g = this.radAt(
      [
        [0.55, color, 0],
        [0.85, color, strength * 0.55],
        [1, color, strength],
      ],
      300,
      390,
      560,
    );
    this.body.push(`<rect width="600" height="800" fill="${g}"/>`);
  }

  render(): string {
    const grainId = this.uid("grain");
    const seed = this.seed % 97;
    this.defs.push(
      `<filter id="${grainId}" filterUnits="userSpaceOnUse" x="0" y="0" width="600" height="800"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" seed="${seed}" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1"/></filter>`,
    );
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="600" height="800">` +
      `<defs>${this.defs.join("")}</defs>` +
      this.body.join("") +
      `<rect width="600" height="800" filter="url(#${grainId})" opacity="0.34" style="mix-blend-mode:soft-light"/>` +
      `</svg>`
    );
  }
}

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */

export type Pt = [number, number];

export function smoothPath(points: Pt[], tension = 0.5, move = true): string {
  if (points.length < 2) return "";
  let d = move ? `M${f(points[0][0])} ${f(points[0][1])}` : "";
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + ((p2[0] - p0[0]) * tension) / 6;
    const c1y = p1[1] + ((p2[1] - p0[1]) * tension) / 6;
    const c2x = p2[0] - ((p3[0] - p1[0]) * tension) / 6;
    const c2y = p2[1] - ((p3[1] - p1[1]) * tension) / 6;
    d += ` C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** Smooth closed shape filled down to `bottom`. */
export function ridge(
  points: Pt[],
  fill: string,
  bottom = 820,
  opts: { opacity?: number; tension?: number; extra?: string } = {},
): string {
  const { opacity = 1, tension = 0.5, extra = "" } = opts;
  const d =
    smoothPath(points, tension) +
    ` L${f(points[points.length - 1][0])} ${bottom} L${f(points[0][0])} ${bottom} Z`;
  return `<path d="${d}" fill="${fill}"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}${extra}/>`;
}

/** Wavy horizontal filled band (sea layers, cloud banks, hills). */
export function waveBand(
  y: number,
  amp: number,
  len: number,
  fill: string,
  phase = 0,
  bottom = 820,
  opts: { opacity?: number; x0?: number; x1?: number; step?: number; extra?: string } = {},
): string {
  const { opacity = 1, x0 = -40, x1 = 644, step = 20, extra = "" } = opts;
  const pts: Pt[] = [];
  for (let x = x0; x <= x1 + step; x += step) {
    pts.push([Math.min(x, x1), y + amp * Math.sin((x / len) * Math.PI * 2 + phase)]);
  }
  const d =
    smoothPath(pts, 0.5) +
    ` L${f(x1)} ${bottom} L${f(x0)} ${bottom} Z`;
  return `<path d="${d}" fill="${fill}"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}${extra}/>`;
}

export function path(d: string, fill: string, extra = ""): string {
  return `<path d="${d}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

export function strokePath(
  d: string,
  stroke: string,
  width = 3,
  extra = "",
): string {
  return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${f(width)}" stroke-linecap="round" stroke-linejoin="round"${extra ? " " + extra : ""}/>`;
}

/* ------------------------------------------------------------------ */
/* Sky primitives                                                      */
/* ------------------------------------------------------------------ */

/** Four-point sparkle star. */
export function sparkle(
  x: number,
  y: number,
  r: number,
  fill = "#ffffff",
  opacity = 1,
  rot = 0,
): string {
  const k = r;
  const d = `M0 ${f(-k)} Q${f(k * 0.16)} ${f(-k * 0.16)} ${f(k)} 0 Q${f(k * 0.16)} ${f(k * 0.16)} 0 ${f(k)} Q${f(-k * 0.16)} ${f(k * 0.16)} ${f(-k)} 0 Q${f(-k * 0.16)} ${f(-k * 0.16)} 0 ${f(-k)} Z`;
  return `<path d="${d}" fill="${fill}" transform="translate(${f(x)} ${f(y)})${rot ? ` rotate(${f(rot)})` : ""}"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}/>`;
}

/** Classic 5-point star. */
export function star5(
  x: number,
  y: number,
  r: number,
  fill: string,
  opacity = 1,
  rot = -90,
  inner = 0.46,
): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? r : r * inner;
    const a = ((rot + i * 36) * Math.PI) / 180;
    pts.push(`${f(x + rr * Math.cos(a))},${f(y + rr * Math.sin(a))}`);
  }
  return `<polygon points="${pts.join(" ")}" fill="${fill}"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}/>`;
}

export function dot(x: number, y: number, r: number, fill: string, opacity = 1): string {
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}/>`;
}

export function ellipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  extra = "",
): string {
  return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${extra ? " " + extra : ""}/>`;
}

export interface StarOpts {
  rMin?: number;
  rMax?: number;
  sparkle?: number; // chance a star is a 4-point sparkle
  oMin?: number;
  oMax?: number;
  sparkleR?: number;
  color?: string; // sparkle color
}

/** Seeded field of tiny stars. */
export function starfield(
  seed: number,
  count: number,
  area: [number, number, number, number],
  colors: string[],
  opts: StarOpts = {},
): string {
  const rand = rng(seed);
  const { rMin = 0.5, rMax = 1.7, sparkle: sparkleChance = 0.14, oMin = 0.35, oMax = 1, sparkleR = 5, color = "#fff" } = opts;
  const [x0, y0, x1, y1] = area;
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = x0 + rand() * (x1 - x0);
    const y = y0 + rand() * (y1 - y0);
    const c = colors[Math.floor(rand() * colors.length)];
    const o = oMin + rand() * (oMax - oMin);
    if (rand() < sparkleChance) {
      const r = sparkleR * (0.45 + rand() * 0.8);
      out += sparkle(x, y, r, color, o, rand() * 45);
    } else {
      const r = rMin + Math.pow(rand(), 2) * (rMax - rMin);
      out += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" opacity="${f(o)}"/>`;
    }
  }
  return out;
}

/** Puffy storybook cloud, centered at x, bottom at y, width w. */
export function cloud(x: number, y: number, w: number, fill: string, opacity = 1): string {
  const sx = w / 100;
  return `<path d="M-52 0 C-58 -4 -56 -14 -46 -16 C-46 -27 -33 -33 -23 -27 C-19 -42 4 -46 14 -34 C25 -42 43 -36 43 -23 C54 -22 58 -8 50 0 Z" fill="${fill}" transform="translate(${f(x)} ${f(y)}) scale(${f(sx)})"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}/>`;
}

/** Long soft cloud bank: wavy top filled to bottom. */
export function cloudBank(
  y: number,
  amp: number,
  len: number,
  fill: string,
  phase = 0,
  bottom = 820,
  opacity = 1,
): string {
  return waveBand(y, amp, len, fill, phase, bottom, { opacity, step: 24 });
}

/** Crescent moon opening toward +x, rotated clockwise by `rot` degrees. */
export function crescent(
  x: number,
  y: number,
  R: number,
  fill: string,
  rot = 0,
  opacity = 1,
  extra = "",
): string {
  const r = R * 1.097;
  const d = `M0 ${f(-R)} A${f(R)} ${f(R)} 0 0 0 0 ${f(R)} A${f(r)} ${f(r)} 0 0 1 0 ${f(-R)} Z`;
  return `<path d="${d}" fill="${fill}" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}${extra ? " " + extra : ""}/>`;
}

/** Heart centered near (x, y); `size` is half-width. */
export function heart(x: number, y: number, size: number, fill: string, extra = ""): string {
  const d =
    "M0 0.38 C-0.12 0.26 -0.52 0.02 -0.52 -0.24 C-0.52 -0.52 -0.16 -0.56 0 -0.26 C0.16 -0.56 0.52 -0.52 0.52 -0.24 C0.52 0.02 0.12 0.26 0 0.38 Z";
  return `<path d="${d}" fill="${fill}" transform="translate(${f(x)} ${f(y)}) scale(${f(size)})"${extra ? " " + extra : ""}/>`;
}

export function heartPathD(x: number, y: number, size: number): string {
  // axis-aligned heart as direct path (no transform), handy inside masks/clips
  return `M${f(x)} ${f(y + size * 0.38)} C${f(x - size * 0.12)} ${f(y + size * 0.26)} ${f(x - size * 0.52)} ${f(y + size * 0.02)} ${f(x - size * 0.52)} ${f(y - size * 0.24)} C${f(x - size * 0.52)} ${f(y - size * 0.52)} ${f(x - size * 0.16)} ${f(y - size * 0.56)} ${f(x)} ${f(y - size * 0.26)} C${f(x + size * 0.16)} ${f(y - size * 0.56)} ${f(x + size * 0.52)} ${f(y - size * 0.52)} ${f(x + size * 0.52)} ${f(y - size * 0.24)} C${f(x + size * 0.52)} ${f(y + size * 0.02)} ${f(x + size * 0.12)} ${f(y + size * 0.26)} ${f(x)} ${f(y + size * 0.38)} Z`;
}

/** Distant gull drawn as two curved wing strokes. */
export function gull(
  x: number,
  y: number,
  s: number,
  color = "#ffffff",
  opacity = 1,
  sw = 2.8,
): string {
  const d = "M-16 2 Q-8 -9 0 0 Q8 -9 16 2";
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${f(sw)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}/>`;
}

/** Small seagull silhouette (filled). */
export function birdSil(x: number, y: number, s: number, fill: string, opacity = 1, rot = 0): string {
  const d = "M-20 3 Q-10 -10 -1 -1 Q8 -11 20 2 Q10 -4 0 2 Q-9 -3 -20 3 Z";
  return `<path d="${d}" fill="${fill}" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}/>`;
}

/** Diagonal light ray / shaft. */
export function lightShaft(
  s: Scene,
  points: Pt[],
  color: string,
  alpha = 0.4,
  blurStd = 8,
): string {
  const d = "M" + points.map((p) => `${f(p[0])} ${f(p[1])}`).join(" L") + " Z";
  const g = s.linAt(
    [
      [0, color, alpha],
      [1, color, 0],
    ],
    points[0][0],
    points[0][1],
    points[2][0],
    points[2][1],
  );
  return `<path d="${d}" fill="${g}"${blurStd > 0 ? ` filter="${s.blur(blurStd)}"` : ""}/>`;
}

/** Twinkling dust / particles along a rough path between two points. */
export function dust(
  seed: number,
  count: number,
  from: Pt,
  to: Pt,
  spread: number,
  colors: string[],
  opts: { rMin?: number; rMax?: number; sparkle?: number; oMin?: number; oMax?: number } = {},
): string {
  const rand = rng(seed);
  const { rMin = 1, rMax = 3, sparkle: sparkleChance = 0.18, oMin = 0.3, oMax = 0.9 } = opts;
  let out = "";
  for (let i = 0; i < count; i++) {
    const t = rand();
    const nx = -(to[1] - from[1]);
    const ny = to[0] - from[0];
    const nl = Math.hypot(nx, ny) || 1;
    const off = (rand() - 0.5) * 2 * spread;
    const x = from[0] + (to[0] - from[0]) * t + (nx / nl) * off;
    const y = from[1] + (to[1] - from[1]) * t + (ny / nl) * off;
    const c = colors[Math.floor(rand() * colors.length)];
    const o = oMin + rand() * (oMax - oMin);
    if (rand() < sparkleChance) {
      out += sparkle(x, y, (rMax * 2.4) * (0.5 + rand()), c, o, rand() * 60);
    } else {
      out += dot(x, y, rMin + rand() * (rMax - rMin), c, o);
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Landscape primitives                                                */
/* ------------------------------------------------------------------ */

/** Layered fir tree silhouette; optional snow cap color. */
export function pine(x: number, y: number, h: number, fill: string, opacity = 1, snow?: string): string {
  const tiers: Array<[number, number, number]> = [
    [-1.0, -0.58, 0.17],
    [-0.8, -0.32, 0.245],
    [-0.56, -0.06, 0.32],
  ];
  let g = `<g${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}>`;
  g += `<rect x="${f(x - h * 0.035)}" y="${f(y - h * 0.1)}" width="${f(h * 0.07)}" height="${f(h * 0.16)}" fill="${fill}"/>`;
  for (const [ay, by, hw] of tiers) {
    const ax = x;
    const ayv = y + h * ay;
    const byv = y + h * by;
    const w = hw * h;
    const midY = ayv + (byv - ayv) * 0.58;
    g += `<path d="M${f(ax)} ${f(ayv)} Q${f(x - w * 0.42)} ${f(midY)} ${f(x - w)} ${f(byv)} L${f(x + w)} ${f(byv)} Q${f(x + w * 0.42)} ${f(midY)} ${f(ax)} ${f(ayv)} Z" fill="${fill}"/>`;
    if (snow) {
      const sw = w * 0.52;
      g += `<path d="M${f(ax)} ${f(ayv)} Q${f(x - sw)} ${f(ayv + (byv - ayv) * 0.5)} ${f(x - sw)} ${f(ayv + (byv - ayv) * 0.42)} Q${f(x)} ${f(ayv + (byv - ayv) * 0.24)} ${f(x + sw)} ${f(ayv + (byv - ayv) * 0.42)} Q${f(x + sw)} ${f(ayv + (byv - ayv) * 0.5)} ${f(ax)} ${f(ayv)} Z" fill="${snow}" opacity="0.9"/>`;
    }
  }
  g += `</g>`;
  return g;
}

/** Rounded storybook tree. `h` trunk height, `r` canopy radius. */
export function roundTree(
  x: number,
  y: number,
  h: number,
  r: number,
  trunk: string,
  canopy: string,
  light: string,
  fruit?: string,
): string {
  const cy = y - h;
  let g = `<g>`;
  g += `<path d="M${f(x - r * 0.13)} ${f(y + 4)} Q${f(x - r * 0.06)} ${f(y - h * 0.5)} ${f(x - r * 0.1)} ${f(cy)} L${f(x + r * 0.1)} ${f(cy)} Q${f(x + r * 0.06)} ${f(y - h * 0.5)} ${f(x + r * 0.16)} ${f(y + 4)} Z" fill="${trunk}"/>`;
  g += `<circle cx="${f(x - r * 0.58)}" cy="${f(cy + r * 0.18)}" r="${f(r * 0.7)}" fill="${canopy}"/>`;
  g += `<circle cx="${f(x + r * 0.58)}" cy="${f(cy + r * 0.14)}" r="${f(r * 0.68)}" fill="${canopy}"/>`;
  g += `<circle cx="${f(x - r * 0.24)}" cy="${f(cy - r * 0.34)}" r="${f(r * 0.66)}" fill="${canopy}"/>`;
  g += `<circle cx="${f(x + r * 0.26)}" cy="${f(cy - r * 0.38)}" r="${f(r * 0.62)}" fill="${canopy}"/>`;
  g += `<circle cx="${f(x)}" cy="${f(cy)}" r="${f(r * 0.86)}" fill="${canopy}"/>`;
  g += `<circle cx="${f(x - r * 0.34)}" cy="${f(cy - r * 0.5)}" r="${f(r * 0.46)}" fill="${light}" opacity="0.75"/>`;
  g += `<circle cx="${f(x - r * 0.5)}" cy="${f(cy - r * 0.18)}" r="${f(r * 0.26)}" fill="${light}" opacity="0.55"/>`;
  g += `<circle cx="${f(x + r * 0.22)}" cy="${f(cy - r * 0.62)}" r="${f(r * 0.22)}" fill="${light}" opacity="0.5"/>`;
  if (fruit) {
    const rand = rng(Math.round(x * 7 + y * 3 + r));
    for (let i = 0; i < 7; i++) {
      const a = rand() * Math.PI * 2;
      const rr = Math.sqrt(rand()) * r * 0.85;
      g += `<circle cx="${f(x + Math.cos(a) * rr)}" cy="${f(cy - r * 0.08 + Math.sin(a) * rr * 0.8)}" r="${f(r * 0.07 + 1)}" fill="${fruit}"/>`;
    }
  }
  g += `</g>`;
  return g;
}

/** Pointed leaf starting at (x, y), pointing along `ang` degrees. */
export function leaf(x: number, y: number, len: number, ang: number, fill: string, vein?: string): string {
  const w = len * 0.44;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})">` +
    `<path d="M0 0 C${f(len * 0.25)} ${f(-w)} ${f(len * 0.7)} ${f(-w * 0.9)} ${f(len)} 0 C${f(len * 0.7)} ${f(w * 0.8)} ${f(len * 0.25)} ${f(w * 0.9)} 0 0 Z" fill="${fill}"/>` +
    (vein
      ? `<path d="M${f(len * 0.08)} 0 L${f(len * 0.88)} 0" stroke="${vein}" stroke-width="${f(Math.max(1.2, len * 0.04))}" stroke-linecap="round" opacity="0.5"/>`
      : "") +
    `</g>`
  );
}

/** Tuft of grass blades. */
export function grassTuft(x: number, y: number, s: number, fill: string, rand?: () => number): string {
  const r = rand ?? rng(Math.round(x * 13 + y));
  let d = "";
  const n = 5;
  for (let i = 0; i < n; i++) {
    const bx = x + (i - (n - 1) / 2) * s * 0.28;
    const lean = (r() - 0.5) * s * 0.9;
    const hh = s * (0.55 + r() * 0.55);
    d += `M${f(bx - s * 0.09)} ${f(y)} Q${f(bx + lean * 0.4)} ${f(y - hh * 0.6)} ${f(bx + lean)} ${f(y - hh)} Q${f(bx + lean * 0.3 + s * 0.08)} ${f(y - hh * 0.5)} ${f(bx + s * 0.09)} ${f(y)} Z `;
  }
  return `<path d="${d.trim()}" fill="${fill}"/>`;
}

/** Simple 6-petal flower head (no stem). */
export function flowerHead(x: number, y: number, r: number, petal: string, center: string, petals = 6, rot = 0): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * 360;
    g += `<ellipse cx="0" cy="${f(-r * 0.62)}" rx="${f(r * 0.36)}" ry="${f(r * 0.58)}" fill="${petal}" transform="rotate(${f(a)})"/>`;
  }
  g += `<circle cx="0" cy="0" r="${f(r * 0.34)}" fill="${center}"/></g>`;
  return g;
}

/** Wildflower with stem and leaves. */
export function wildflower(x: number, y: number, h: number, r: number, petal: string, center: string, stem: string, petals = 6, lean = 0, rot = 0): string {
  const tx = x + lean;
  const ty = y - h;
  return (
    `<path d="M${f(x)} ${f(y + 3)} Q${f(x + lean * 0.3)} ${f(y - h * 0.5)} ${f(tx)} ${f(ty)}" fill="none" stroke="${stem}" stroke-width="${f(Math.max(2, r * 0.22))}" stroke-linecap="round"/>` +
    `<path d="M${f(x + lean * 0.3)} ${f(y - h * 0.4)} Q${f(x + lean * 0.3 - r * 1.4)} ${f(y - h * 0.55)} ${f(x + lean * 0.3 - r * 1.5)} ${f(y - h * 0.28)} Q${f(x + lean * 0.3 - r * 0.6)} ${f(y - h * 0.3)} ${f(x + lean * 0.3)} ${f(y - h * 0.4)} Z" fill="${stem}"/>` +
    flowerHead(tx, ty, r, petal, center, petals, rot)
  );
}

/* ------------------------------------------------------------------ */
/* Object primitives                                                   */
/* ------------------------------------------------------------------ */

/** Stylized fish facing right (when flip = 1). len = nose-to-tail length. */
export function fish(
  x: number,
  y: number,
  len: number,
  body: string,
  fin: string,
  opts: { belly?: string; eye?: string; rot?: number; flip?: number; opacity?: number; stripe?: string } = {},
): string {
  const { belly, eye = "#1a2035", rot = 0, flip = 1, opacity = 1, stripe } = opts;
  const sc = len / 100;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc * flip)} ${f(sc)})"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}>` +
    `<path d="M-22 0 C-34 -16 -46 -24 -52 -22 C-48 -12 -45 -4 -45 0 C-45 4 -48 12 -52 22 C-46 24 -34 16 -22 0 Z" fill="${fin}"/>` +
    `<path d="M-12 -15 C-2 -34 16 -34 22 -16 Z" fill="${fin}"/>` +
    `<path d="M-4 14 C2 28 14 28 18 14 Z" fill="${fin}" opacity="0.85"/>` +
    `<path d="M-30 0 C-22 -25 14 -28 41 -4 C20 25 -20 24 -30 0 Z" fill="${body}"/>` +
    (stripe ? `<path d="M-8 -20 C0 -8 2 8 -6 20 C4 16 12 -14 4 -22 Z" fill="${stripe}" opacity="0.6"/><path d="M12 -18 C16 -6 16 8 12 18 C20 10 20 -8 16 -20 Z" fill="${stripe}" opacity="0.5"/>` : "") +
    (belly ? `<path d="M-22 8 C-6 21 18 17 34 6 C16 23 -10 23 -22 8 Z" fill="${belly}" opacity="0.85"/>` : "") +
    `<path d="M18 -12 C12 -3 12 4 17 12" fill="none" stroke="${eye}" stroke-width="1.6" stroke-linecap="round" opacity="0.3"/>` +
    `<circle cx="27" cy="-5" r="2.8" fill="${eye}"/><circle cx="27.8" cy="-5.8" r="0.9" fill="#fff"/>` +
    `</g>`
  );
}

/** Paper boat facing forward; origin at waterline center, about 110 wide. */
export function paperBoat(
  x: number,
  y: number,
  s: number,
  rot: number,
  colors: { light: string; mid: string; shade: string; line?: string },
): string {
  const { light, mid, shade, line } = colors;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})">` +
    `<path d="M-50 2 L50 2 L30 25 L-30 25 Z" fill="${mid}"/>` +
    `<path d="M-50 2 L0 2 L0 25 L-30 25 Z" fill="${shade}"/>` +
    `<path d="M-50 2 L-42 -22 L-22 2 Z" fill="${shade}"/>` +
    `<path d="M50 2 L42 -22 L22 2 Z" fill="${mid}"/>` +
    `<path d="M0 -46 L23 2 L0 2 Z" fill="${mid}"/>` +
    `<path d="M0 -46 L-23 2 L0 2 Z" fill="${light}"/>` +
    (line ? `<path d="M0 -46 L0 25 M-50 2 L50 2" fill="none" stroke="${line}" stroke-width="1.4" opacity="0.35"/>` : "") +
    `</g>`
  );
}

/** Musical note glyphs. type: "single" | "eighth" | "beamed" | "double" */
export function note(
  x: number,
  y: number,
  s: number,
  fill: string,
  opts: { type?: "single" | "eighth" | "beamed"; rot?: number; opacity?: number; sw?: number } = {},
): string {
  const { type = "eighth", rot = 0, opacity = 1, sw = 1 } = opts;
  const head = (cx: number, cy: number, fillC = fill) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="8.2" ry="6.2" transform="rotate(-22 ${cx} ${cy})" fill="${fillC}"/>`;
  let inner = "";
  if (type === "single") {
    inner = head(0, 0) + `<rect x="5.4" y="-32" width="3.4" height="33" rx="1.6" fill="${fill}"/>`;
  } else if (type === "eighth") {
    inner =
      head(0, 0) +
      `<rect x="5.4" y="-32" width="3.4" height="33" rx="1.6" fill="${fill}"/>` +
      `<path d="M8.8 -32 C20 -26 22 -14 14 -4 C17 -14 12 -20 8.8 -22 Z" fill="${fill}"/>`;
  } else {
    inner =
      head(0, 0) +
      head(24, -5) +
      `<rect x="5.4" y="-32" width="3.4" height="33" rx="1.6" fill="${fill}"/>` +
      `<rect x="29.4" y="-37" width="3.4" height="33" rx="1.6" fill="${fill}"/>` +
      `<path d="M5.4 -32 L32.8 -37 L32.8 -28.5 L5.4 -23.5 Z" fill="${fill}"/>`;
  }
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s * sw)})"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}>${inner}</g>`;
}

/** Ornamental treble-clef-like flourish drawn with round strokes. */
export function clef(x: number, y: number, s: number, stroke: string, sw = 5, opacity = 1, rot = 0): string {
  const d =
    "M2 34 C-8 36 -12 26 -4 21 L2 18 L2 -28 C2 -38 11 -40 13 -31 C17 -19 3 -9 -8 1 C-19 11 -19 23 -8 27 C2 31 13 25 13 15 C13 6 5 1 -2 5 C-7 8 -6 15 -1 16 L2 18";
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}>${strokePath(d, stroke, sw)}</g>`;
}

/** Gear / cog. */
export function gear(
  x: number,
  y: number,
  r: number,
  teeth: number,
  fill: string,
  hole: string,
  rot = 0,
  opacity = 1,
): string {
  const pts: Pt[] = [];
  const ri = r * 0.8;
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step + rot * (Math.PI / 180);
    pts.push([x + ri * Math.cos(a - step * 0.27), y + ri * Math.sin(a - step * 0.27)]);
    pts.push([x + r * Math.cos(a - step * 0.14), y + r * Math.sin(a - step * 0.14)]);
    pts.push([x + r * Math.cos(a + step * 0.14), y + r * Math.sin(a + step * 0.14)]);
    pts.push([x + ri * Math.cos(a + step * 0.27), y + ri * Math.sin(a + step * 0.27)]);
  }
  const d = "M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(" L") + " Z";
  return (
    `<g${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}>` +
    `<path d="${d}" fill="${fill}"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.46)}" fill="${hole}"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.17)}" fill="${fill}"/>` +
    [0, 60, 120].map((a) => {
      const rad = ((a + rot) * Math.PI) / 180;
      return `<line x1="${f(x + r * 0.17 * Math.cos(rad))}" y1="${f(y + r * 0.17 * Math.sin(rad))}" x2="${f(x + r * 0.56 * Math.cos(rad))}" y2="${f(y + r * 0.56 * Math.sin(rad))}" stroke="${fill}" stroke-width="${f(r * 0.14)}" stroke-linecap="round"/>`;
    }).join("") +
    `</g>`
  );
}

/** Clock dial: face disc, ticks, hands. `hands` = [hourAngleDeg, minuteAngleDeg] clockwise from 12. */
export function clockDial(
  s: Scene,
  x: number,
  y: number,
  r: number,
  face: string,
  rim: string,
  handColor: string,
  hourDeg: number,
  minDeg: number,
  opts: { ticks?: number; major?: number; rimW?: number; opacity?: number } = {},
): string {
  const { ticks = 12, major = 4, rimW = r * 0.12, opacity = 1 } = opts;
  let g = `<g${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}>`;
  g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${rim}"/>`;
  g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r - rimW)}" fill="${face}"/>`;
  g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r - rimW * 1.9)}" fill="none" stroke="${rim}" stroke-width="${f(Math.max(1, r * 0.025))}" opacity="0.45"/>`;
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2;
    const isMajor = i % major === 0;
    const r1 = r - rimW * (isMajor ? 1.9 : 2.6);
    const r2 = r - rimW * 0.95 - (isMajor ? r * 0.12 : r * 0.05);
    g += `<line x1="${f(x + Math.sin(a) * r1)}" y1="${f(y - Math.cos(a) * r1)}" x2="${f(x + Math.sin(a) * r2)}" y2="${f(y - Math.cos(a) * r2)}" stroke="${handColor}" stroke-width="${f(Math.max(1.4, r * (isMajor ? 0.06 : 0.035)))}" stroke-linecap="round" opacity="${isMajor ? 0.9 : 0.55}"/>`;
  }
  const hand = (deg: number, len: number, w: number, tail = 0.14) => {
    const a = (deg * Math.PI) / 180;
    return `<line x1="${f(x - Math.sin(a) * r * tail)}" y1="${f(y + Math.cos(a) * r * tail)}" x2="${f(x + Math.sin(a) * r * len)}" y2="${f(y - Math.cos(a) * r * len)}" stroke="${handColor}" stroke-width="${f(w)}" stroke-linecap="round"/>`;
  };
  g += hand(hourDeg, 0.48, Math.max(2.4, r * 0.085));
  g += hand(minDeg, 0.72, Math.max(2, r * 0.06));
  g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(2.2, r * 0.08))}" fill="${handColor}"/>`;
  g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(1, r * 0.03))}" fill="${face}"/>`;
  g += `</g>`;
  return g;
}

/** Tiny closed envelope icon (for mail motifs). `w` = width. */
export function envelope(
  x: number,
  y: number,
  w: number,
  fill: string,
  line: string,
  rot = 0,
  seal?: string,
  glowId?: string,
): string {
  const h = w * 0.66;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})${glowId ? ` filter="url(#${glowId})"` : ""}">` +
    `<rect x="${f(-w / 2)}" y="${f(-h / 2)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.07)}" fill="${fill}"/>` +
    `<path d="M${f(-w / 2)} ${f(-h / 2 + w * 0.05)} L0 ${f(h * 0.1)} L${f(w / 2)} ${f(-h / 2 + w * 0.05)}" fill="none" stroke="${line}" stroke-width="${f(Math.max(1.4, w * 0.045))}" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>` +
    (seal ? heart(0, h * 0.08, w * 0.16, seal) : "") +
    `</g>`
  );
}

/** Simple foreground vignette framing: tufts of foliage in corners. */
export function foliageCluster(x: number, y: number, r: number, colors: string[], seed = 1, n = 9): string {
  const rand = rng(seed);
  let g = "";
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand()) * r;
    const cx = x + Math.cos(a) * rr * 1.25;
    const cy = y + Math.sin(a) * rr * 0.8;
    const cr = r * (0.3 + rand() * 0.32);
    g += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(cr)}" fill="${colors[i % colors.length]}" opacity="${f(0.85 + rand() * 0.15)}"/>`;
  }
  return g;
}

/** Seeded scattered dots (snow, rain-free confetti, fireflies). */
export function scatter(
  seed: number,
  count: number,
  area: [number, number, number, number],
  colors: string[],
  rMin = 1,
  rMax = 3,
  oMin = 0.3,
  oMax = 0.9,
): string {
  const rand = rng(seed);
  let out = "";
  const [x0, y0, x1, y1] = area;
  for (let i = 0; i < count; i++) {
    const x = x0 + rand() * (x1 - x0);
    const y = y0 + rand() * (y1 - y0);
    const c = colors[Math.floor(rand() * colors.length)];
    const r = rMin + rand() * (rMax - rMin);
    const o = oMin + rand() * (oMax - oMin);
    out += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" opacity="${f(o)}"/>`;
  }
  return out;
}

/** Seeded row of storybook city buildings with roofs and lit windows. */
export function cityRow(
  seed: number,
  baseY: number,
  fill: string,
  win: string,
  n: number,
  hMin: number,
  hMax: number,
  winChance: number,
  opacity = 1,
  roofColors?: string[],
): string {
  const rand = rng(seed);
  let g = `<g${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}>`;
  const widths: number[] = [];
  let acc = 0;
  for (let i = 0; i < n; i++) {
    const w = 34 + rand() * 48;
    widths.push(w);
    acc += w;
  }
  let cursor = -12;
  const scale = 624 / acc;
  for (let i = 0; i < n; i++) {
    const w = widths[i] * scale;
    const h = hMin + rand() * (hMax - hMin);
    const bx = cursor;
    const by = baseY - h;
    g += `<rect x="${f(bx)}" y="${f(by)}" width="${f(w + 1)}" height="${f(h + 6)}" fill="${fill}"/>`;
    const rt = rand();
    if (rt < 0.38) {
      g += `<path d="M${f(bx - 3)} ${f(by)} L${f(bx + w / 2)} ${f(by - 14 - rand() * 16)} L${f(bx + w + 3)} ${f(by)} Z" fill="${roofColors ? pick(rand, roofColors) : fill}"/>`;
    } else if (rt < 0.6) {
      g += `<rect x="${f(bx + w * 0.28)}" y="${f(by - 16)}" width="${f(w * 0.24)}" height="18" fill="${fill}"/><line x1="${f(bx + w * 0.4)}" y1="${f(by - 16)}" x2="${f(bx + w * 0.4)}" y2="${f(by - 36)}" stroke="${fill}" stroke-width="2.6"/>`;
    } else if (rt < 0.76) {
      g += `<path d="M${f(bx + w * 0.14)} ${f(by)} L${f(bx + w * 0.14)} ${f(by - 10)} L${f(bx + w * 0.5)} ${f(by - 22)} L${f(bx + w * 0.86)} ${f(by - 10)} L${f(bx + w * 0.86)} ${f(by)} Z" fill="${roofColors ? pick(rand, roofColors) : fill}"/>`;
    }
    const cols = Math.max(1, Math.floor((w - 8) / 14));
    const rows = Math.max(1, Math.floor((h - 14) / 19));
    const gx = (w - (cols * 14 - 5)) / 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rand() < winChance) {
          g += `<rect x="${f(bx + gx + c * 14 + 2)}" y="${f(by + 11 + r * 19)}" width="7" height="9" rx="1.5" fill="${win}" opacity="${f(0.55 + rand() * 0.45)}"/>`;
        }
      }
    }
    cursor += w;
  }
  g += `</g>`;
  return g;
}

/** Lush spiral rose bloom. `r` = overall radius. Compact output for small file sizes. */
export function rose(x: number, y: number, r: number, rot: number, cOuter: string, cMid: string, cInner: string, cLine = "#7a1228"): string {
  const q = (v: number): string => String(Math.round(v));
  let g = `<g transform="translate(${q(x)} ${q(y)}) rotate(${q(rot)})">`;
  g += `<circle r="${q(r * 0.84)}" fill="${cOuter}"/>`;
  const petal = (ang: number, dist: number, len: number, w: number, fill: string, hi?: string): string => {
    const d = `M0 0C${q(-w)} ${q(-len * 0.35)} ${q(-w * 0.86)} ${q(-len)} 0 ${q(-len)}C${q(w * 0.86)} ${q(-len)} ${q(w)} ${q(-len * 0.35)} 0 0Z`;
    return `<g transform="rotate(${q(ang)}) translate(0 ${q(-dist)})"><path d="${d}" fill="${fill}"/>${hi ? `<path d="M${q(-w * 0.4)} ${q(-len * 0.24)}C${q(-w * 0.45)} ${q(-len * 0.56)} ${q(-w * 0.2)} ${q(-len * 0.8)} 0 ${q(-len * 0.82)}" fill="none" stroke="${hi}" stroke-width="${q(Math.max(1.6, r * 0.06))}" stroke-linecap="round" opacity=".5"/>` : ""}</g>`;
  };
  for (let i = 0; i < 5; i++) g += petal(i * 72 + 14, r * 0.3, r * 0.64, r * 0.44, cOuter, cInner);
  for (let i = 0; i < 4; i++) g += petal(i * 90 + 40, r * 0.22, r * 0.52, r * 0.34, cMid, cInner);
  for (let i = 0; i < 4; i++) g += petal(i * 90 + 8, r * 0.1, r * 0.34, r * 0.23, cInner, "#fff");
  g += `<path d="M${q(-r * 0.16)} ${q(r * 0.02)}C${q(-r * 0.2)} ${q(-r * 0.2)} ${q(r * 0.12)} ${q(-r * 0.26)} ${q(r * 0.18)} ${q(-r * 0.06)}C${q(r * 0.22)} ${q(r * 0.1)} 0 ${q(r * 0.16)} ${q(-r * 0.04)} ${q(r * 0.04)}" fill="none" stroke="${cLine}" stroke-width="${q(Math.max(2, r * 0.08))}" stroke-linecap="round" opacity=".6"/>`;
  g += `<circle r="${q(r * 0.1)}" fill="${cLine}" opacity=".5"/>`;
  g += `</g>`;
  return g;
}

/** Compact 5-petal rose for small blooms. */
export function roseSmall(x: number, y: number, r: number, rot: number, cOuter: string, cMid: string, cInner: string, cLine = "#7a1228"): string {
  const q = (v: number): string => String(Math.round(v));
  let g = `<g transform="translate(${q(x)} ${q(y)}) rotate(${q(rot)})">`;
  g += `<circle r="${q(r * 0.86)}" fill="${cOuter}"/>`;
  for (let i = 0; i < 5; i++) g += `<ellipse cy="${q(-r * 0.42)}" rx="${q(r * 0.42)}" ry="${q(r * 0.5)}" fill="${cOuter}" transform="rotate(${i * 72 + 12})"/>`;
  for (let i = 0; i < 5; i++) g += `<ellipse cy="${q(-r * 0.26)}" rx="${q(r * 0.3)}" ry="${q(r * 0.36)}" fill="${cMid}" transform="rotate(${i * 72 + 44})"/>`;
  g += `<circle r="${q(r * 0.34)}" fill="${cInner}"/>`;
  g += `<path d="M${q(-r * 0.18)} ${q(r * 0.04)}C${q(-r * 0.2)} ${q(-r * 0.2)} ${q(r * 0.14)} ${q(-r * 0.22)} ${q(r * 0.18)} ${q(-r * 0.02)}C${q(r * 0.2)} ${q(r * 0.12)} 0 ${q(r * 0.15)} ${q(-r * 0.04)} ${q(r * 0.04)}" fill="none" stroke="${cLine}" stroke-width="${q(Math.max(2, r * 0.09))}" stroke-linecap="round" opacity=".55"/>`;
  g += `</g>`;
  return g;
}

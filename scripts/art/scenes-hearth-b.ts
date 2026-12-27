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
  dust,
  pine,
  roundTree,
  leaf,
  grassTuft,
  flowerHead,
  wildflower,
  note,
  clef,
  scatter,
  strokePath,
  lightShaft,
  rose,
  roseSmall,
  clockDial,
  foliageCluster,
  envelope,
  cityRow,
  gull,
  birdSil,
  type Pt,
} from "./kit.ts";

/* ================================================================== */
/* Shared local helpers                                                */
/* ================================================================== */

function steam(
  x: number,
  y: number,
  h: number,
  color: string,
  opacity = 0.55,
  sw = 5,
  seed = 1,
): string {
  const r = rng(seed);
  let g = `<g fill="none" stroke-linecap="round">`;
  for (let i = 0; i < 3; i++) {
    const off = (i - 1) * 14;
    const ph = r() * 5;
    const hh = h * (0.78 + r() * 0.26);
    let d = `M${f(x + off)} ${f(y)}`;
    for (let k = 1; k <= 4; k++) {
      const t = k / 4;
      const yy = y - hh * t;
      const xx = x + off + Math.sin(ph + t * 5.2) * (5 + t * 11);
      const px = x + off + Math.sin(ph + (t - 0.125) * 5.2) * (5 + (t - 0.125) * 11);
      d += ` Q${f(px + (t % 2 ? 8 : -8))} ${f(yy + hh / 8)} ${f(xx)} ${f(yy)}`;
    }
    g += strokePath(d, color, sw * (1 - i * 0.16), `opacity="${f(opacity * (1 - i * 0.2))}"`);
  }
  return g + `</g>`;
}

function snowflake(
  x: number,
  y: number,
  r: number,
  color = "#ffffff",
  opacity = 0.85,
  rot = 0,
  sw = 2,
): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" opacity="${f(opacity)}" fill="none" stroke="${color}" stroke-width="${f(sw)}" stroke-linecap="round">`;
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 * Math.PI) / 180;
    const ux = Math.cos(a);
    const uy = Math.sin(a);
    g += `<line x1="0" y1="0" x2="${f(ux * r)}" y2="${f(uy * r)}"/>`;
    for (const t of [0.52, 0.76]) {
      const bx = ux * r * t;
      const by = uy * r * t;
      const bl = r * 0.28 * (1.1 - t);
      for (const sg of [-1, 1]) {
        const a2 = a + sg * 0.85;
        g += `<line x1="${f(bx)}" y1="${f(by)}" x2="${f(bx + Math.cos(a2) * bl)}" y2="${f(by + Math.sin(a2) * bl)}"/>`;
      }
    }
  }
  return g + `</g>`;
}

function starCookie(
  x: number,
  y: number,
  r: number,
  rot: number,
  base: string,
  icing?: string,
  dots: string[] = [],
): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">`;
  g += `<g transform="translate(2.5 3.5)">${star5(0, 0, r, "#3a1d10", 0.24, -90, 0.54)}</g>`;
  g += star5(0, 0, r, base, 1, -90, 0.54);
  if (icing) {
    g += star5(0, 0, r * 0.68, icing, 1, -90, 0.58);
    g += `<path d="M${f(-r * 0.26)} ${f(-r * 0.14)} Q0 ${f(-r * 0.34)} ${f(r * 0.28)} ${f(-r * 0.12)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(1.4, r * 0.08))}" stroke-linecap="round" opacity="0.75"/>`;
    for (let i = 0; i < dots.length; i++) {
      const a = (i / Math.max(1, dots.length)) * Math.PI * 2 + 0.5;
      g += dot(Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.26, Math.max(1.5, r * 0.08), dots[i]);
    }
  } else {
    g += `<path d="M${f(-r * 0.2)} ${f(-r * 0.1)} Q0 ${f(-r * 0.26)} ${f(r * 0.2)} ${f(-r * 0.08)}" fill="none" stroke="#b8763a" stroke-width="${f(Math.max(1.2, r * 0.07))}" stroke-linecap="round" opacity="0.55"/>`;
    g += `<path d="M${f(-r * 0.1)} ${f(r * 0.05)} Q0 ${f(-r * 0.06)} ${f(r * 0.12)} ${f(r * 0.04)}" fill="none" stroke="#b8763a" stroke-width="${f(Math.max(1, r * 0.06))}" stroke-linecap="round" opacity="0.4"/>`;
  }
  return g + `</g>`;
}

function fernFrond(
  x0: number,
  y0: number,
  len: number,
  ang: number,
  bend: number,
  fill: string,
  light: string,
  n = 7,
  leafScale = 0.27,
): string {
  const a = (ang * Math.PI) / 180;
  const x2 = x0 + Math.cos(a) * len;
  const y2 = y0 + Math.sin(a) * len;
  const mx = (x0 + x2) / 2 - Math.sin(a) * bend;
  const my = (y0 + y2) / 2 + Math.cos(a) * bend;
  const pt = (t: number): [number, number] => [
    (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x2,
    (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y2,
  ];
  const tan = (t: number): number => {
    const dx = 2 * (1 - t) * (mx - x0) + 2 * t * (x2 - mx);
    const dy = 2 * (1 - t) * (my - y0) + 2 * t * (y2 - my);
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  };
  const d = `M${f(x0)} ${f(y0)} Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`;
  let dA = "";
  let dB = "";
  const leaflet = (px: number, py: number, phi: number, ll: number) => {
    const cs = Math.cos(phi);
    const sn = Math.sin(phi);
    const w = ll * 0.34;
    const tx = px + cs * ll;
    const ty = py + sn * ll;
    const bx = px + cs * ll * 0.34;
    const by = py + sn * ll * 0.34;
    return `M${f(px)} ${f(py)} Q${f(bx - sn * w)} ${f(by + cs * w)} ${f(tx)} ${f(ty)} Q${f(bx + sn * w * 0.82)} ${f(by - cs * w * 0.82)} ${f(px)} ${f(py)} Z`;
  };
  for (let i = 0; i < n; i++) {
    const t = 0.14 + (i / (n - 1)) * 0.86;
    const [px, py] = pt(t);
    const ta = tan(t);
    const ll = len * leafScale * (0.55 + Math.sin(Math.PI * (0.16 + t * 0.78)) * 0.72) * (1 - t * 0.32);
    const seg = leaflet(px, py, ((ta - 60) * Math.PI) / 180, ll) + leaflet(px, py, ((ta + 60) * Math.PI) / 180, ll);
    if (i % 2 === 0) dA += seg;
    else dB += seg;
  }
  const tipPhi = (tan(1) * Math.PI) / 180;
  dB += leaflet(x2, y2, tipPhi, len * 0.14);
  return (
    `<g>` +
    strokePath(d, fill, Math.max(2, len * 0.022)) +
    `<path d="${dA}" fill="${fill}"/><path d="${dB}" fill="${light}"/>` +
    `</g>`
  );
}

function fairyString(
  s: Scene,
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  n: number,
  cols: string[],
  seed = 1,
  haloR = 24,
): string {
  const r = rng(seed);
  const pts: string[] = [];
  const pt = (t: number): [number, number] => [
    (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2,
    (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2,
  ];
  for (let i = 0; i <= 22; i++) {
    const p = pt(i / 22);
    pts.push(`${f(p[0])},${f(p[1])}`);
  }
  let g = `<polyline points="${pts.join(" ")}" fill="none" stroke="#2a1c1a" stroke-width="1.9" opacity="0.85"/>`;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.55) / (n + 0.1);
    const [bx, by] = pt(t);
    const c = cols[i % cols.length];
    g += s.halo(bx, by + 7, haloR + r() * 8, c, 0.62, 0.35);
    g += dot(bx, by + 7, 4.4 + r() * 1.2, c);
    g += dot(bx - 1.2, by + 5.6, 1.5, "#fffbe6", 0.95);
    g += `<rect x="${f(bx - 2.3)}" y="${f(by + 0.5)}" width="4.6" height="3.4" rx="1" fill="#33221d"/>`;
  }
  return g;
}

function kid(
  x: number,
  y: number,
  sc: number,
  skin: string,
  hair: string,
  shirt: string,
  pants: string,
  pose: "cup" | "sit" | "reach" | "read" = "sit",
  flip = 1,
  hairStyle: "bun" | "short" | "pigtail" = "bun",
  rot = 0,
): string {
  const leg =
    pose === "sit" || pose === "read"
      ? `<path d="M-9 -2 L-11 18 Q-11 23 -6 23 L-1 23 Q2 23 2 18 L0 -2 Z" fill="${pants}"/><path d="M8 -2 L11 16 Q12 21 16 21 L21 21 Q25 21 23 16 L15 -2 Z" fill="${pants}"/><ellipse cx="-4" cy="29" rx="7" ry="4.5" fill="#4a3228"/><ellipse cx="18" cy="28" rx="7" ry="4.5" fill="#4a3228"/>`
      : `<path d="M-9 0 L-8 30" stroke="${pants}" stroke-width="9" stroke-linecap="round"/><path d="M8 0 L8 30" stroke="${pants}" stroke-width="9" stroke-linecap="round"/><ellipse cx="-8" cy="33" rx="7" ry="4.5" fill="#4a3228"/><ellipse cx="8" cy="33" rx="7" ry="4.5" fill="#4a3228"/>`;
  let arms = "";
  if (pose === "cup" || pose === "reach") {
    arms =
      `<path d="M-11 -34 C-20 -32 -24 -40 -22 -50" fill="none" stroke="${shirt}" stroke-width="8" stroke-linecap="round"/><circle cx="-22" cy="-51" r="4.5" fill="${skin}"/>` +
      `<path d="M11 -34 C20 -36 26 -44 28 -52" fill="none" stroke="${shirt}" stroke-width="8" stroke-linecap="round"/><circle cx="29" cy="-53" r="4.5" fill="${skin}"/>`;
    if (pose === "cup") {
      arms += `<g transform="translate(31 -61)"><path d="M-8 -8 L8 -8 L6 6 Q0 10 -6 6 Z" fill="#fff3dc"/><path d="M-7 -4 L7 -4" stroke="#e58a6a" stroke-width="3"/><path d="M8 -6 Q14 -5 13 1 Q12 5 6 4" fill="none" stroke="#fff3dc" stroke-width="2.8"/><ellipse cx="0" cy="-8" rx="8" ry="2.6" fill="#c9783f"/></g>`;
    }
  } else if (pose === "read") {
    arms =
      `<path d="M-11 -34 C-18 -28 -18 -18 -10 -14" fill="none" stroke="${shirt}" stroke-width="8" stroke-linecap="round"/><circle cx="-9" cy="-13" r="4.5" fill="${skin}"/>` +
      `<path d="M11 -34 C18 -28 18 -18 10 -14" fill="none" stroke="${shirt}" stroke-width="8" stroke-linecap="round"/><circle cx="9" cy="-13" r="4.5" fill="${skin}"/>`;
  } else {
    arms =
      `<path d="M-11 -34 C-17 -26 -15 -14 -10 -8" fill="none" stroke="${shirt}" stroke-width="8" stroke-linecap="round"/><circle cx="-10" cy="-7" r="4.5" fill="${skin}"/>` +
      `<path d="M11 -34 C18 -28 18 -16 14 -8" fill="none" stroke="${shirt}" stroke-width="8" stroke-linecap="round"/><circle cx="14" cy="-7" r="4.5" fill="${skin}"/>`;
  }
  const hairBack =
    hairStyle === "bun"
      ? `<circle cx="0" cy="-69" r="10" fill="${hair}"/>`
      : hairStyle === "pigtail"
        ? `<circle cx="-18" cy="-48" r="8.5" fill="${hair}"/><circle cx="18" cy="-48" r="8.5" fill="${hair}"/>`
        : `<path d="M-18 -52 Q-21 -36 -13 -34 L-12 -48 Z" fill="${hair}"/><path d="M18 -52 Q21 -36 13 -34 L12 -48 Z" fill="${hair}"/>`;
  const fringe =
    hairStyle === "short"
      ? `<path d="M-17 -52 C-16 -68 14 -70 17 -54 C10 -60 2 -56 -4 -50 C-8 -56 -13 -56 -17 -52 Z" fill="${hair}"/>`
      : `<path d="M-17 -50 C-15 -66 14 -68 17 -52 C8 -58 -2 -58 -17 -50 Z" fill="${hair}"/>`;
  return (
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc * flip)} ${f(sc)})">` +
    leg +
    arms +
    `<path d="M-13 -38 C-14 -24 -12 -10 0 -8 C12 -10 14 -24 13 -38 Z" fill="${shirt}"/>` +
    hairBack +
    `<circle cx="0" cy="-52" r="17" fill="${skin}"/>` +
    fringe +
    `<circle cx="-6" cy="-51" r="1.9" fill="#3a2630"/><circle cx="6" cy="-51" r="1.9" fill="#3a2630"/>` +
    `<circle cx="-3" cy="-52.6" r="0.7" fill="#fff"/><circle cx="9" cy="-52.6" r="0.7" fill="#fff"/>` +
    `<path d="M-3 -45 Q0 -42.4 3 -45" fill="none" stroke="#b5544a" stroke-width="1.6" stroke-linecap="round"/>` +
    `<circle cx="-11" cy="-46" r="2.6" fill="#ff9a8a" opacity="0.55"/><circle cx="11" cy="-46" r="2.6" fill="#ff9a8a" opacity="0.55"/>` +
    `</g>`
  );
}

function spool(
  x: number,
  y: number,
  w: number,
  h: number,
  thread: string,
  threadLight: string,
): string {
  const tw = w * 1.28;
  let g = `<g>`;
  g += `<ellipse cx="${f(x)}" cy="${f(y + h + 4)}" rx="${f(tw * 0.6)}" ry="${f(tw * 0.16)}" fill="#3a1f12" opacity="0.3"/>`;
  g += `<rect x="${f(x - w * 0.42)}" y="${f(y + h * 0.12)}" width="${f(w * 0.84)}" height="${f(h * 0.76)}" fill="${thread}"/>`;
  for (let i = 0; i < 7; i++) {
    const yy = y + h * 0.17 + i * h * 0.09;
    g += `<path d="M${f(x - w * 0.42)} ${f(yy + 3)} Q${f(x)} ${f(yy - 4)} ${f(x + w * 0.42)} ${f(yy + 3)}" fill="none" stroke="${threadLight}" stroke-width="${f(Math.max(1.6, w * 0.045))}" opacity="0.62"/>`;
  }
  g += `<ellipse cx="${f(x)}" cy="${f(y + h * 0.12)}" rx="${f(tw / 2)}" ry="${f(tw * 0.16)}" fill="#e2b27a"/>`;
  g += `<ellipse cx="${f(x)}" cy="${f(y + h * 0.12)}" rx="${f(tw / 2)}" ry="${f(tw * 0.16)}" fill="none" stroke="#b9824c" stroke-width="2"/>`;
  g += `<ellipse cx="${f(x)}" cy="${f(y + h * 0.88)}" rx="${f(tw / 2)}" ry="${f(tw * 0.16)}" fill="#c9925a"/>`;
  g += `<ellipse cx="${f(x)}" cy="${f(y + h * 0.88)}" rx="${f(tw / 2)}" ry="${f(tw * 0.16)}" fill="none" stroke="#9a6a3e" stroke-width="2"/>`;
  g += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(tw / 2)}" ry="${f(tw * 0.16)}" fill="#f0c68e"/>`;
  g += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(tw / 2)}" ry="${f(tw * 0.16)}" fill="none" stroke="#c08a52" stroke-width="2"/>`;
  g += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(tw * 0.13)}" ry="${f(tw * 0.045)}" fill="#6b3f22" opacity="0.5"/>`;
  return g + `</g>`;
}

function mapleLeaf(
  x: number,
  y: number,
  s: number,
  rot: number,
  fill: string,
  vein = "#7a3a1e",
  opacity = 1,
): string {
  const d =
    "M0 22 C-4 12 -18 12 -26 20 C-20 8 -22 2 -30 -2 C-20 -6 -14 -10 -10 -18 C-6 -12 -2 -10 0 -22 C2 -10 6 -12 10 -18 C14 -10 20 -6 30 -2 C22 2 20 8 26 20 C18 12 4 12 0 22 Z M0 22 L0 34";
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s)})"${opacity < 1 ? ` opacity="${f(opacity)}"` : ""}><path d="${d}" fill="${fill}"/><path d="M0 20 L0 10 M0 12 L-15 9 M0 12 L15 9" fill="none" stroke="${vein}" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/></g>`;
}

function pumpkin(
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  dark: string,
  light: string,
  stem = "#6b4a2a",
): string {
  const rw = w / 2;
  let g = `<g transform="translate(${f(x)} ${f(y)})">`;
  g += `<ellipse cx="0" cy="4" rx="${f(rw * 1.06)}" ry="${f(h * 0.14)}" fill="#2d160c" opacity="0.32"/>`;
  g += `<ellipse cx="${f(-rw * 0.42)}" cy="${f(-h * 0.46)}" rx="${f(rw * 0.42)}" ry="${f(h * 0.5)}" fill="${dark}"/>`;
  g += `<ellipse cx="${f(rw * 0.42)}" cy="${f(-h * 0.46)}" rx="${f(rw * 0.42)}" ry="${f(h * 0.5)}" fill="${dark}"/>`;
  g += `<ellipse cx="0" cy="${f(-h * 0.48)}" rx="${f(rw * 0.58)}" ry="${f(h * 0.52)}" fill="${fill}"/>`;
  g += `<ellipse cx="${f(-rw * 0.2)}" cy="${f(-h * 0.62)}" rx="${f(rw * 0.16)}" ry="${f(h * 0.26)}" fill="${light}" opacity="0.55"/>`;
  g += `<path d="M${f(-rw * 0.52)} ${f(-h * 0.78)} Q${f(-rw * 0.6)} ${f(-h * 0.46)} ${f(-rw * 0.44)} ${f(-h * 0.08)}" fill="none" stroke="${dark}" stroke-width="3" opacity="0.5"/>`;
  g += `<path d="M${f(rw * 0.52)} ${f(-h * 0.78)} Q${f(rw * 0.6)} ${f(-h * 0.46)} ${f(rw * 0.44)} ${f(-h * 0.08)}" fill="none" stroke="${dark}" stroke-width="3" opacity="0.5"/>`;
  g += `<path d="M0 ${f(-h * 0.92)} Q${f(rw * 0.08)} ${f(-h * 1.1)} ${f(rw * 0.22)} ${f(-h * 1.14)} L${f(rw * 0.18)} ${f(-h * 1.02)} Q${f(rw * 0.06)} ${f(-h * 0.98)} ${f(rw * 0.12)} ${f(-h * 0.9)} Z" fill="${stem}"/>`;
  g += `<path d="M${f(rw * 0.2)} ${f(-h * 1.08)} Q${f(rw * 0.42)} ${f(-h * 1.2)} ${f(rw * 0.5)} ${f(-h * 1.08)}" fill="none" stroke="${stem}" stroke-width="3" stroke-linecap="round"/>`;
  return g + `</g>`;
}

function spiceJar(
  x: number,
  baseY: number,
  w: number,
  h: number,
  spice: string,
  lid: string,
  label: string,
  accent: string,
  motif: "star" | "leaf" | "dot" | "chili" | "anise" | "seed",
): string {
  const top = baseY - h;
  const lw = w * 0.62;
  const lh = h * 0.36;
  const lx = x - lw / 2;
  const ly = top + h * 0.3;
  const cy = ly + lh / 2;
  let m = "";
  if (motif === "star") m = star5(x, cy, lh * 0.28, accent, 1, -90, 0.5);
  else if (motif === "leaf")
    m =
      leaf(x - lh * 0.2, cy + 2, lh * 0.48, -42, accent, "#fff") +
      leaf(x + lh * 0.02, cy, lh * 0.42, 18, accent, "#fff");
  else if (motif === "dot")
    m =
      `<circle cx="${f(x)}" cy="${f(cy)}" r="${f(lh * 0.2)}" fill="${accent}"/>` +
      `<circle cx="${f(x - lw * 0.2)}" cy="${f(cy)}" r="${f(lh * 0.085)}" fill="${accent}"/>` +
      `<circle cx="${f(x + lw * 0.2)}" cy="${f(cy)}" r="${f(lh * 0.085)}" fill="${accent}"/>`;
  else if (motif === "chili")
    m =
      `<path d="M${f(x - lw * 0.2)} ${f(cy - lh * 0.15)} Q${f(x)} ${f(cy - lh * 0.3)} ${f(x + lw * 0.22)} ${f(cy + lh * 0.06)} Q${f(x)} ${f(cy + lh * 0.1)} ${f(x - lw * 0.16)} ${f(cy + lh * 0.16)} Z" fill="${accent}"/>` +
      `<path d="M${f(x - lw * 0.22)} ${f(cy - lh * 0.16)} l${f(-lw * 0.1)} ${f(-lh * 0.08)}" stroke="#5f8a5a" stroke-width="2" stroke-linecap="round"/>`;
  else if (motif === "anise")
    m =
      star5(x, cy, lh * 0.3, accent, 1, -90, 0.34) +
      `<circle cx="${f(x)}" cy="${f(cy)}" r="2" fill="#fff3dc"/>`;
  else
    m =
      `<ellipse cx="${f(x - lw * 0.16)}" cy="${f(cy - 2)}" rx="3" ry="4.4" fill="${accent}" transform="rotate(-20 ${f(x - lw * 0.16)} ${f(cy - 2)})"/>` +
      `<ellipse cx="${f(x + lw * 0.06)}" cy="${f(cy + 2)}" rx="3" ry="4.4" fill="${accent}" transform="rotate(16 ${f(x + lw * 0.06)} ${f(cy + 2)})"/>` +
      `<ellipse cx="${f(x + lw * 0.2)}" cy="${f(cy - 4)}" rx="2.6" ry="3.8" fill="${accent}" transform="rotate(30 ${f(x + lw * 0.2)} ${f(cy - 4)})"/>`;
  return (
    `<g>` +
    `<ellipse cx="${f(x + 3)}" cy="${f(baseY + 2)}" rx="${f(w * 0.56)}" ry="5" fill="#3a1c10" opacity="0.22"/>` +
    `<rect x="${f(x - w / 2)}" y="${f(top)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.22)}" fill="#fff7e8" opacity="0.55"/>` +
    `<path d="M${f(x - w / 2 + 3)} ${f(top + h * 0.34)} Q${f(x + 2)} ${f(top + h * 0.24)} ${f(x + w / 2 - 3)} ${f(top + h * 0.36)} L${f(x + w / 2 - 3)} ${f(baseY - 8)} Q${f(x + w / 2 - 5)} ${f(baseY - 2)} ${f(x + w / 2 - 10)} ${f(baseY - 2)} L${f(x - w / 2 + 10)} ${f(baseY - 2)} Q${f(x - w / 2 + 5)} ${f(baseY - 2)} ${f(x - w / 2 + 3)} ${f(baseY - 8)} Z" fill="${spice}"/>` +
    `<path d="M${f(x - w / 2 + 3)} ${f(top + h * 0.42)} Q${f(x + 1)} ${f(top + h * 0.32)} ${f(x + w / 2 - 3)} ${f(top + h * 0.44)}" fill="none" stroke="#fff3dc" stroke-width="3" opacity="0.45"/>` +
    `<rect x="${f(x - w / 2)}" y="${f(top)}" width="${f(w)}" height="${f(h)}" rx="${f(w * 0.22)}" fill="none" stroke="${spice}" stroke-width="2.6" opacity="0.7"/>` +
    `<path d="M${f(x - w * 0.32)} ${f(top + h * 0.2)} Q${f(x - w * 0.36)} ${f(top + h * 0.44)} ${f(x - w * 0.32)} ${f(top + h * 0.7)}" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
    `<rect x="${f(x - w / 2 - 2)}" y="${f(top - 9)}" width="${f(w + 4)}" height="12" rx="4" fill="${lid}"/>` +
    `<rect x="${f(x - w / 2 + 2)}" y="${f(top - 9)}" width="${f(w - 4)}" height="3.4" rx="2" fill="#fff6e0" opacity="0.5"/>` +
    `<rect x="${f(lx)}" y="${f(ly)}" width="${f(lw)}" height="${f(lh)}" rx="4" fill="${label}"/>` +
    `<rect x="${f(lx)}" y="${f(ly)}" width="${f(lw)}" height="${f(lh)}" rx="4" fill="none" stroke="${accent}" stroke-width="2.2" opacity="0.8"/>` +
    m +
    `<ellipse cx="${f(x + w * 0.28)}" cy="${f(top + h * 0.16)}" rx="2" ry="4" fill="#fff" opacity="0.5"/>` +
    `</g>`
  );
}

function bubble(x: number, y: number, r: number, o = 0.85, tint = "#ffffff"): string {
  return (
    `<g opacity="${f(o)}">` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${tint}" fill-opacity="0.22" stroke="${tint}" stroke-width="${f(Math.max(1.4, r * 0.09))}" stroke-opacity="0.88"/>` +
    `<path d="M${f(x - r * 0.56)} ${f(y - r * 0.28)} Q${f(x - r * 0.44)} ${f(y - r * 0.62)} ${f(x - r * 0.08)} ${f(y - r * 0.66)}" fill="none" stroke="#ffffff" stroke-width="${f(Math.max(1.6, r * 0.13))}" stroke-linecap="round" opacity="0.88"/>` +
    `<circle cx="${f(x + r * 0.42)}" cy="${f(y + r * 0.34)}" r="${f(Math.max(1, r * 0.1))}" fill="#ffffff" opacity="0.72"/>` +
    `</g>`
  );
}

function bookRow(
  x0: number,
  x1: number,
  baseY: number,
  maxH: number,
  seed: number,
  palette: string[],
  band = "#f6e2c0",
): string {
  const r = rng(seed);
  let x = x0;
  let g = "";
  while (x < x1 - 9) {
    const w = Math.min(x1 - x, 12 + Math.floor(r() * 12));
    if (w < 9) break;
    const h = maxH * (0.68 + r() * 0.32);
    const c = palette[Math.floor(r() * palette.length)];
    const y = baseY - h;
    g += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="2.4" fill="${c}"/>`;
    g += `<rect x="${f(x + 2)}" y="${f(y + 4)}" width="${f(Math.max(2.4, w * 0.24))}" height="${f(h - 9)}" rx="1.2" fill="#ffffff" opacity="0.15"/>`;
    if (r() < 0.8) {
      const by = y + h * (0.14 + r() * 0.08);
      g += `<rect x="${f(x + 1)}" y="${f(by)}" width="${f(w - 2)}" height="3.2" fill="${band}" opacity="0.75"/>`;
      g += `<rect x="${f(x + 1)}" y="${f(baseY - h * 0.2)}" width="${f(w - 2)}" height="2.8" fill="${band}" opacity="0.6"/>`;
    }
    const m = r();
    if (m < 0.38)
      g += `<circle cx="${f(x + w / 2)}" cy="${f(y + h * 0.42)}" r="${f(Math.min(3.2, w * 0.15))}" fill="${band}" opacity="0.82"/>`;
    else if (m < 0.62)
      g += `<rect x="${f(x + w * 0.3)}" y="${f(y + h * 0.28)}" width="${f(w * 0.4)}" height="${f(h * 0.22)}" rx="2" fill="${band}" opacity="0.62"/>`;
    else if (m < 0.8)
      g += `<path d="M${f(x + w / 2)} ${f(y + h * 0.26)} l${f(w * 0.26)} ${f(h * 0.14)} l${f(-w * 0.26)} ${f(h * 0.14)} l${f(-w * 0.26)} ${f(-h * 0.14)} Z" fill="${band}" opacity="0.65"/>`;
    x += w + 0.8 + (r() < 0.12 ? 3 : 0);
  }
  return `<g>${g}</g>`;
}

function roseC(
  x: number,
  y: number,
  r: number,
  rot: number,
  cOuter: string,
  cMid: string,
  cInner: string,
  line: string,
): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})">`;
  g += `<circle r="${f(r * 0.94)}" fill="${cOuter}"/>`;
  for (let i = 0; i < 5; i++) {
    g += `<ellipse cx="0" cy="${f(-r * 0.34)}" rx="${f(r * 0.42)}" ry="${f(r * 0.54)}" fill="${cMid}" transform="rotate(${i * 72 + 12})"/>`;
  }
  g += `<circle r="${f(r * 0.46)}" fill="${cInner}"/>`;
  g += `<path d="M${f(-r * 0.26)} ${f(r * 0.06)} C${f(-r * 0.3)} ${f(-r * 0.26)} ${f(r * 0.2)} ${f(-r * 0.32)} ${f(r * 0.26)} ${f(-r * 0.06)} C${f(r * 0.3)} ${f(r * 0.14)} 0 ${f(r * 0.22)} ${f(-r * 0.06)} ${f(r * 0.06)}" fill="none" stroke="${line}" stroke-width="${f(Math.max(1.8, r * 0.09))}" stroke-linecap="round" opacity="0.6"/>`;
  g += `<circle r="${f(r * 0.15)}" fill="${line}" opacity="0.55"/>`;
  return g + `</g>`;
}

function roseSmallC(
  x: number,
  y: number,
  r: number,
  rot: number,
  cOuter: string,
  cMid: string,
  cInner: string,
  line: string,
): string {
  let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})">`;
  g += `<circle r="${f(r * 0.9)}" fill="${cOuter}"/>`;
  for (let i = 0; i < 5; i++) {
    g += `<ellipse cx="0" cy="${f(-r * 0.42)}" rx="${f(r * 0.36)}" ry="${f(r * 0.48)}" fill="${cMid}" transform="rotate(${i * 72})"/>`;
  }
  g += `<circle r="${f(r * 0.36)}" fill="${cInner}"/>`;
  g += `<path d="M${f(-r * 0.16)} ${f(r * 0.04)} C${f(-r * 0.2)} ${f(-r * 0.18)} ${f(r * 0.14)} ${f(-r * 0.22)} ${f(r * 0.18)} ${f(-r * 0.02)} C${f(r * 0.2)} ${f(r * 0.12)} 0 ${f(r * 0.16)} ${f(-r * 0.04)} ${f(r * 0.04)}" fill="none" stroke="${line}" stroke-width="${f(Math.max(1.6, r * 0.1))}" stroke-linecap="round" opacity="0.55"/>`;
  return g + `</g>`;
}

/* ================================================================== */
/* 175 — The Potted Fern                                               */
/* ================================================================== */

export function card175(s: Scene): void {
  const wall = s.lin([
    [0, "#fff2d8"],
    [0.4, "#f8ddb4"],
    [0.72, "#ecc592"],
    [1, "#c68e63"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // soft wallpaper motif
  for (const [wx, wy] of [[22, 150], [24, 320], [20, 480], [578, 210], [580, 380], [576, 500]] as const) {
    s.add(
      `<g opacity="0.3" fill="#d08f62">` +
        `<ellipse cx="${wx - 5}" cy="${wy - 5}" rx="7" ry="3.4" transform="rotate(-40 ${wx - 5} ${wy - 5})"/>` +
        `<ellipse cx="${wx + 5}" cy="${wy - 5}" rx="7" ry="3.4" transform="rotate(40 ${wx + 5} ${wy - 5})"/>` +
        `<circle cx="${wx}" cy="${wy + 5}" r="3"/>` +
        `</g>`,
    );
  }
  s.add(s.halo(300, 270, 330, "#fff4cc", 0.65, 0.42));

  // window arch geometry
  const arch = "M72 546 L72 176 Q72 70 300 50 Q528 70 528 176 L528 546 Z";
  const wc = s.clipRaw(`<path d="${arch}"/>`);
  const sky = s.linAt(
    [
      [0, "#9edbe6"],
      [0.48, "#d8f2e0"],
      [1, "#fdf1c4"],
    ],
    72,
    50,
    72,
    546,
  );
  s.add(`<g clip-path="${wc}">`);
  s.add(`<rect x="60" y="40" width="480" height="520" fill="${sky}"/>`);
  s.add(s.halo(430, 148, 168, "#fff7cf", 0.95, 0.32));
  s.add(`<circle cx="430" cy="148" r="40" fill="#fff9df"/>`);
  s.add(cloud(160, 142, 96, "#ffffff", 0.8), cloud(340, 196, 62, "#ffffff", 0.55));
  s.add(ridge([[60, 404], [150, 360], [250, 384], [340, 350], [440, 380], [540, 362]], "#9cc8a0", 560, { opacity: 0.9 }));
  s.add(
    foliageCluster(112, 432, 72, ["#5e9c78", "#79b58a", "#4b8668"], 1751, 10),
    foliageCluster(304, 452, 80, ["#67a781", "#4d8c6c", "#86c092"], 1752, 11),
    foliageCluster(494, 438, 78, ["#5e9c78", "#4b8668", "#79b58a"], 1753, 10),
  );
  // garden fence
  for (let fx = 92; fx < 514; fx += 34) {
    s.add(`<rect x="${fx}" y="452" width="8" height="54" rx="4" fill="#fdf6e6" opacity="0.72"/>`);
  }
  s.add(`<rect x="80" y="470" width="440" height="6" fill="#fdf6e6" opacity="0.68"/>`);
  s.add(scatter(1754, 30, [84, 386, 518, 540], ["#ffffff", "#ffd6df", "#ffe9a8", "#ffb4c2"], 2, 4.4, 0.5, 0.95));
  // butterfly
  s.add(
    `<g transform="translate(378 314) rotate(-18)">` +
      `<ellipse cx="-7" cy="-4" rx="8" ry="10" fill="#ffb36b" opacity="0.92"/>` +
      `<ellipse cx="7" cy="-4" rx="8" ry="10" fill="#ffc98a" opacity="0.92"/>` +
      `<ellipse cx="-5" cy="7" rx="5" ry="6" fill="#ff9a6b" opacity="0.88"/>` +
      `<ellipse cx="5" cy="7" rx="5" ry="6" fill="#ffb887" opacity="0.88"/>` +
      `<rect x="-1.2" y="-8" width="2.4" height="18" rx="1.2" fill="#5a3a2a"/>` +
      `</g>`,
  );
  for (const [bx, by, br, bc, bo] of [
    [150, 226, 38, "#ffffff", 0.26],
    [478, 328, 46, "#fff6d0", 0.3],
    [238, 320, 26, "#ffffff", 0.22],
    [96, 356, 30, "#ffe6b0", 0.26],
  ] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="${bc}" opacity="${bo}" filter="${s.blur(4)}"/>`);
  }
  // glass reflection bands
  s.add(
    `<path d="M116 92 L170 66 L108 320 L74 320 Z" fill="#ffffff" opacity="0.18"/>`,
    `<path d="M196 58 L222 52 L138 430 L112 430 Z" fill="#ffffff" opacity="0.11"/>`,
    `<path d="M344 80 L398 96 L330 360 L294 360 Z" fill="#ffffff" opacity="0.09"/>`,
  );
  s.add(`</g>`);

  // window frame
  s.add(`<path d="${arch}" fill="none" stroke="#3f7f79" stroke-width="28" stroke-linejoin="round"/>`);
  s.add(`<path d="${arch}" fill="none" stroke="#f8ecd6" stroke-width="14" stroke-linejoin="round"/>`);
  s.add(`<path d="${arch}" fill="none" stroke="#cbb28c" stroke-width="3" opacity="0.7"/>`);
  // muntins
  s.add(
    `<rect x="292" y="54" width="16" height="494" fill="#f8ecd6"/>`,
    `<rect x="289" y="54" width="4" height="494" fill="#cbb28c" opacity="0.75"/>`,
    `<path d="M88 286 L512 286" stroke="#f8ecd6" stroke-width="15"/>`,
    `<path d="M88 292 L512 292" stroke="#cbb28c" stroke-width="3" opacity="0.7"/>`,
    `<circle cx="300" cy="64" r="15" fill="#f8ecd6"/><circle cx="300" cy="64" r="7" fill="#3f7f79"/>`,
  );
  // light shafts & dust
  s.add(s.halo(300, 300, 280, "#fff1bb", 0.3, 0.5));
  s.add(lightShaft(s, [[100, 96], [430, 170], [300, 560], [60, 560]], "#fff2bf", 0.2, 12));
  s.add(dust(1755, 30, [150, 200], [430, 548], 92, ["#fff6d8", "#ffe9a8"], { rMin: 1, rMax: 3, sparkle: 0.32, oMin: 0.25, oMax: 0.8 }));

  // curtains
  const rod = `<rect x="0" y="20" width="600" height="11" fill="#8a5a3c"/><circle cx="596" cy="25" r="10" fill="#a06a46"/>`;
  s.add(rod);
  const curL = s.linAt(
    [
      [0, "#7fb6ae"],
      [0.5, "#5d9e97"],
      [1, "#3f7c7a"],
    ],
    0,
    20,
    180,
    600,
  );
  const curR = s.linAt(
    [
      [0, "#3f7c7a"],
      [0.6, "#5d9e97"],
      [1, "#84bbb2"],
    ],
    600,
    20,
    420,
    600,
  );
  s.add(
    `<path d="M0 22 L112 22 C100 130 86 250 88 360 C90 450 66 530 40 612 L0 612 Z" fill="${curL}"/>`,
    `<path d="M6 30 C26 150 40 250 34 356 C30 450 16 540 4 600" fill="none" stroke="#2f6664" stroke-width="4" opacity="0.4"/>`,
    `<path d="M54 30 C48 150 44 250 50 356 C56 456 40 540 26 604" fill="none" stroke="#bfe3da" stroke-width="4" opacity="0.5"/>`,
    `<path d="M92 22 C84 120 72 240 74 350 C76 442 58 534 34 612 L46 612 C70 534 88 444 86 352 C84 244 96 124 106 22 Z" fill="#d8b47e"/>`,
    `<path d="M0 22 L112 22 L112 44 L0 44 Z" fill="#3f7c7a" opacity="0.55"/>`,
    `<path d="M600 22 L486 22 C498 130 512 250 510 360 C508 450 532 530 558 612 L600 612 Z" fill="${curR}"/>`,
    `<path d="M594 30 C574 150 560 250 566 356 C570 450 584 540 596 600" fill="none" stroke="#2f6664" stroke-width="4" opacity="0.4"/>`,
    `<path d="M546 30 C552 150 556 250 550 356 C544 456 560 540 574 604" fill="none" stroke="#bfe3da" stroke-width="4" opacity="0.5"/>`,
    `<path d="M508 22 C516 120 528 240 526 350 C524 442 542 534 566 612 L554 612 C530 534 512 444 514 352 C516 244 504 124 494 22 Z" fill="#d8b47e"/>`,
    `<path d="M600 22 L486 22 L486 44 L600 44 Z" fill="#3f7c7a" opacity="0.55"/>`,
  );
  for (const rx of [30, 66, 100, 500, 536, 572]) {
    s.add(`<circle cx="${rx}" cy="22" r="8" fill="none" stroke="#d8b47e" stroke-width="4"/>`);
  }

  // wainscoting
  const wains = s.lin([
    [0, "#4f8d87"],
    [0.6, "#3c7773"],
    [1, "#285a5b"],
  ]);
  s.add(`<rect x="0" y="592" width="600" height="208" fill="${wains}"/>`);
  s.add(`<rect x="0" y="592" width="600" height="12" fill="#7fb1a6"/>`);
  s.add(`<rect x="0" y="604" width="600" height="7" fill="#214c4e" opacity="0.55"/>`);
  for (const gx of [98, 298, 498]) {
    s.add(
      `<rect x="${gx}" y="622" width="4" height="164" fill="#234f51" opacity="0.55"/>`,
      `<rect x="${gx + 4}" y="622" width="3" height="164" fill="#7fb1a6" opacity="0.35"/>`,
    );
  }
  s.add(`<path d="M180 610 L380 610 L450 800 L110 800 Z" fill="#ffe7b0" opacity="0.16"/>`);

  // sill
  const sillTop = s.linAt(
    [
      [0, "#f6d6a4"],
      [0.5, "#e8b980"],
      [1, "#c9925e"],
    ],
    20,
    546,
    580,
    572,
  );
  const sillFront = s.linAt(
    [
      [0, "#b97b4c"],
      [0.5, "#9c633c"],
      [1, "#734428"],
    ],
    20,
    566,
    20,
    604,
  );
  s.add(
    `<rect x="22" y="592" width="556" height="10" fill="#163638" opacity="0.45"/>`,
    `<path d="M22 548 L578 548 L588 568 L12 568 Z" fill="${sillTop}"/>`,
    `<rect x="12" y="568" width="576" height="32" rx="4" fill="${sillFront}"/>`,
    `<rect x="12" y="568" width="576" height="5" fill="#e3b583" opacity="0.65"/>`,
    `<path d="M50 580 Q150 576 250 582 M330 578 Q420 584 520 578" fill="none" stroke="#6e4026" stroke-width="2.4" opacity="0.5"/>`,
    `<path d="M46 598 L46 618 Q58 620 62 600 Z" fill="#7c4a2c"/><path d="M554 598 L554 618 Q542 620 538 600 Z" fill="#7c4a2c"/>`,
  );

  // watering can (left)
  const canG = s.linAt(
    [
      [0, "#7cc0b7"],
      [0.45, "#4d9892"],
      [1, "#2e6b6b"],
    ],
    52,
    470,
    132,
    566,
  );
  s.add(
    `<ellipse cx="92" cy="556" rx="48" ry="9" fill="#5b3520" opacity="0.32"/>`,
    `<path d="M62 512 L24 464 L12 470 L48 522 Z" fill="#3f8580"/>`,
    `<ellipse cx="18" cy="460" rx="15" ry="17" fill="#4f9a94" transform="rotate(-38 18 460)"/>`,
    `<ellipse cx="18" cy="460" rx="10" ry="12" fill="#2f6b6b" transform="rotate(-38 18 460)"/>`,
    dot(10, 452, 1.8, "#bfe6dc", 0.8),
    dot(20, 449, 1.8, "#bfe6dc", 0.8),
    dot(25, 458, 1.8, "#bfe6dc", 0.8),
    dot(14, 461, 1.8, "#bfe6dc", 0.8),
    `<path d="M132 486 C168 490 168 540 132 544" fill="none" stroke="#468f8a" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M132 486 C160 492 160 536 132 544" fill="none" stroke="#8ccac1" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`,
    `<rect x="52" y="476" width="82" height="82" rx="16" fill="${canG}"/>`,
    `<ellipse cx="93" cy="476" rx="34" ry="9" fill="#2c6666"/>`,
    `<ellipse cx="93" cy="477" rx="28" ry="6" fill="#1e4b4d"/>`,
    `<rect x="52" y="500" width="82" height="8" fill="#f2d9a8" opacity="0.85"/>`,
    `<path d="M60 486 Q56 520 60 544" fill="none" stroke="#d9f0e9" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    `<g opacity="0.85" transform="translate(94 526)">` +
      [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="5" ry="8" fill="#fff0d0" transform="rotate(${a})"/>`).join("") +
      `<circle r="4.5" fill="#ffd27a"/></g>`,
  );

  // big fern (back fronds)
  const frondSpecs: Array<[number, number, number, number, number, string, string]> = [
    [326, 462, 190, -166, -22, "#2f7d5a", "#6db884"],
    [326, 460, 214, -142, -16, "#357f5e", "#79c08c"],
    [330, 456, 226, -114, 8, "#2c7756", "#6cb884"],
    [332, 456, 214, -88, 16, "#357f5e", "#82c490"],
    [336, 458, 188, -60, 12, "#2f7d5a", "#79c08c"],
    [338, 462, 140, -38, 18, "#357f5e", "#6db884"],
    [340, 468, 98, -20, 14, "#2c7756", "#79c08c"],
    [322, 466, 148, -178, -26, "#3a8a66", "#8acb93"],
  ];
  for (const [fx, fy, fl, fa, fb, ff, fc] of frondSpecs) {
    s.add(fernFrond(fx, fy, fl, fa, fb, ff, fc, 8, 0.27));
  }

  // big terracotta pot
  const potG = s.linAt(
    [
      [0, "#f29a62"],
      [0.4, "#e07a49"],
      [0.8, "#c25e34"],
      [1, "#9c4426"],
    ],
    266,
    470,
    396,
    570,
  );
  const rimG = s.linAt(
    [
      [0, "#f8a873"],
      [0.5, "#e0804e"],
      [1, "#b3532e"],
    ],
    258,
    462,
    404,
    464,
  );
  s.add(
    `<ellipse cx="332" cy="562" rx="86" ry="13" fill="#c25e34"/>`,
    `<ellipse cx="332" cy="560" rx="86" ry="12" fill="#e58a58"/>`,
    `<path d="M270 480 L394 480 L378 556 Q332 570 286 556 Z" fill="${potG}"/>`,
    `<path d="M282 494 Q298 484 318 482" fill="none" stroke="#ffd0a4" stroke-width="6" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M290 514 L374 514" stroke="#fff0d6" stroke-width="4" opacity="0.65"/>`,
    `<g fill="#fff0d6" opacity="0.72">` +
      [304, 322, 340, 358, 370].map((px) => `<path d="M${px - 5} 530 L${px} 520 L${px + 5} 530 Z"/>`).join("") +
      `</g>`,
    `<path d="M294 546 Q332 554 370 546" fill="none" stroke="#8f3c20" stroke-width="4" opacity="0.45"/>`,
    `<rect x="258" y="460" width="148" height="28" rx="11" fill="${rimG}"/>`,
    `<ellipse cx="332" cy="462" rx="64" ry="10" fill="#40241a"/>`,
    `<ellipse cx="332" cy="464" rx="56" ry="8" fill="#5b3724"/>`,
    `<rect x="272" y="464" width="44" height="6" rx="3" fill="#ffd6aa" opacity="0.5"/>`,
  );

  // little sign stake with heart (no text)
  s.add(
    `<path d="M388 470 Q390 446 398 432" fill="none" stroke="#a8743f" stroke-width="5" stroke-linecap="round"/>`,
    `<g transform="translate(400 428) rotate(12)"><rect x="-15" y="-11" width="30" height="22" rx="4" fill="#fff0d4"/><rect x="-15" y="-11" width="30" height="22" rx="4" fill="none" stroke="#c9925a" stroke-width="2"/>${heart(0, 1, 7, "#e0705a")}</g>`,
  );

  // curious cat peeking
  const fur = s.linAt(
    [
      [0, "#f9ddb0"],
      [0.55, "#efc188"],
      [1, "#d69a5c"],
    ],
    410,
    405,
    490,
    500,
  );
  s.add(
    `<ellipse cx="478" cy="524" rx="44" ry="46" fill="#e2a468"/>`,
    `<g transform="translate(468 430)">` +
      // ears
      `<path d="M-36 -18 L-34 -62 Q-32 -67 -27 -63 L-6 -42 Z" fill="#e2a468"/>` +
      `<path d="M-30 -26 L-29 -52 L-12 -40 Z" fill="#f4a8a0"/>` +
      `<path d="M36 -18 L34 -62 Q32 -67 27 -63 L6 -42 Z" fill="#e2a468"/>` +
      `<path d="M30 -26 L29 -52 L12 -40 Z" fill="#f4a8a0"/>` +
      // head
      `<ellipse cx="0" cy="2" rx="45" ry="39" fill="${fur}"/>` +
      // forehead patch & stripes
      `<path d="M-8 -36 Q0 -24 8 -36 Q16 -26 10 -16 Q0 -26 -10 -16 Q-16 -26 -8 -36 Z" fill="#d98f52" opacity="0.75"/>` +
      `<path d="M-22 -34 L-18 -24 M0 -40 L0 -28 M22 -34 L18 -24" stroke="#b96f3c" stroke-width="4.5" stroke-linecap="round" opacity="0.7"/>` +
      // eyes
      `<ellipse cx="-17" cy="0" rx="10" ry="11" fill="#3a382c"/>` +
      `<ellipse cx="-17" cy="0.5" rx="7.6" ry="8.8" fill="#e6b647"/>` +
      `<ellipse cx="-17" cy="0.5" rx="3" ry="7" fill="#261f1a"/>` +
      `<circle cx="-19.8" cy="-2.6" r="2.3" fill="#fff"/>` +
      `<ellipse cx="17" cy="0" rx="10" ry="11" fill="#3a382c"/>` +
      `<ellipse cx="17" cy="0.5" rx="7.6" ry="8.8" fill="#e6b647"/>` +
      `<ellipse cx="17" cy="0.5" rx="3" ry="7" fill="#261f1a"/>` +
      `<circle cx="14.2" cy="-2.6" r="2.3" fill="#fff"/>` +
      // cheeks & muzzle
      `<ellipse cx="-28" cy="16" rx="9" ry="6" fill="#f5a58c" opacity="0.55"/>` +
      `<ellipse cx="28" cy="16" rx="9" ry="6" fill="#f5a58c" opacity="0.55"/>` +
      `<ellipse cx="0" cy="19" rx="21" ry="14" fill="#fff3dd"/>` +
      `<path d="M-5 12 Q0 9 5 12 Q3 18 0 19 Q-3 18 -5 12 Z" fill="#e58a7a"/>` +
      `<path d="M0 19 Q-6 24 -11 20 M0 19 Q6 24 11 20" fill="none" stroke="#7a4c38" stroke-width="2.2" stroke-linecap="round"/>` +
      // whiskers
      `<g stroke="#fff8ea" stroke-width="1.8" stroke-linecap="round" opacity="0.9"><path d="M-16 18 L-58 12 M-17 22 L-60 24 M-15 25 L-52 35 M16 18 L58 12 M17 22 L60 24 M15 25 L52 35"/></g>` +
      `</g>`,
  );
  // paws on sill
  s.add(
    `<ellipse cx="428" cy="548" rx="24" ry="15" fill="#fbe6c2"/>`,
    `<ellipse cx="428" cy="546" rx="22" ry="13" fill="#fff0d4"/>`,
    `<path d="M418 544 L419 554 M428 542 L428 554 M438 544 L437 554" stroke="#c98e5c" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>`,
    `<ellipse cx="498" cy="548" rx="24" ry="15" fill="#fbe6c2"/>`,
    `<ellipse cx="498" cy="546" rx="22" ry="13" fill="#fff0d4"/>`,
    `<path d="M488 544 L489 554 M498 542 L498 554 M508 544 L507 554" stroke="#c98e5c" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>`,
  );

  // foreground fern fronds crossing in front of the cat's chest
  s.add(
    fernFrond(346, 456, 126, 12, -14, "#3a8a66", "#8acb93", 7, 0.26),
    fernFrond(346, 458, 104, 24, -8, "#2f7d5a", "#7cc48a", 6, 0.25),
    fernFrond(318, 466, 132, -146, -8, "#357f5e", "#82c490", 7, 0.25),
  );

  // right pot with upright leaves (in front of cat's body)
  const creamPot = s.linAt(
    [
      [0, "#fff3dc"],
      [0.5, "#efd7b2"],
      [1, "#cfa878"],
    ],
    508,
    500,
    590,
    568,
  );
  s.add(
    `<ellipse cx="548" cy="560" rx="44" ry="8" fill="#5b3520" opacity="0.3"/>`,
    leaf(544, 498, 132, -104, "#3b8a68", "#9bd6a0"),
    leaf(548, 498, 146, -88, "#2f7a5b", "#8acb93"),
    leaf(552, 498, 122, -70, "#4a9a74", "#b2e3b2"),
    leaf(538, 498, 104, -122, "#2f7a5b", "#8acb93"),
    leaf(558, 498, 96, -54, "#3b8a68", "#9bd6a0"),
    fernFrond(540, 502, 104, -170, 14, "#2f7d5a", "#7cc48a", 6, 0.25),
    `<path d="M514 506 L582 506 L576 558 Q548 566 520 558 Z" fill="${creamPot}"/>`,
    `<rect x="506" y="492" width="84" height="20" rx="9" fill="#4f918a"/>`,
    `<rect x="514" y="514" width="68" height="7" fill="#e68a6a" opacity="0.8"/>`,
    `<path d="M522 532 Q548 540 574 532" fill="none" stroke="#d9b98c" stroke-width="2.4" opacity="0.7"/>`,
    `<path d="M522 502 Q522 534 526 554" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
  );

  // small left pot with baby fern
  s.add(
    `<ellipse cx="208" cy="558" rx="34" ry="7" fill="#5b3520" opacity="0.28"/>`,
    fernFrond(206, 506, 74, -140, -10, "#357f5e", "#82c490", 5, 0.3),
    fernFrond(208, 506, 86, -92, 6, "#2f7d5a", "#7cc48a", 5, 0.3),
    fernFrond(210, 506, 72, -44, 12, "#3a8a66", "#9bd6a0", 5, 0.3),
    fernFrond(204, 508, 62, -112, -6, "#4a9a74", "#b2e3b2", 4, 0.3),
    `<path d="M182 512 L234 512 L228 554 Q208 562 188 554 Z" fill="${s.linAt([[0, "#f0925c"], [0.5, "#dd7446"], [1, "#a94a2b"]], 180, 510, 236, 560)}"/>`,
    `<rect x="176" y="502" width="64" height="16" rx="7" fill="#ec8752"/>`,
    `<path d="M190 514 L190 548" fill="none" stroke="#ffd0a4" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
    `<ellipse cx="208" cy="504" rx="25" ry="4.5" fill="#4a2a1c"/>`,
  );

  // fiddlehead curl & trailing vine
  s.add(
    strokePath("M356 452 C372 430 386 420 388 404 C390 390 376 386 372 396 C369 404 378 408 382 402", "#4a9a74", 4.5),
    `<g>` +
      [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const vx = 394 - i * 12;
        const vy = 566 + i * 16;
        return leaf(vx, vy, 22, i % 2 ? 140 : 40, i % 2 ? "#357f5e" : "#4a9a74", "#9bd6a0");
      }).join("") +
      `</g>`,
  );
  // ladybug on frond
  s.add(
    `<g transform="translate(238 386) rotate(-24)"><ellipse rx="9" ry="7" fill="#d94f45"/><circle cx="-3" cy="-2" r="1.8" fill="#2f201c"/><circle cx="3" cy="2" r="1.8" fill="#2f201c"/><circle cx="-8" cy="-3" r="4" fill="#2f201c"/><path d="M3 -6 L3 6" stroke="#2f201c" stroke-width="1.2"/></g>`,
  );

  s.vignette(0.24, "#3a1d10");
}

/* ================================================================== */
/* 176 — The Snow Day Kitchen                                          */
/* ================================================================== */

export function card176(s: Scene): void {
  const wall = s.lin([
    [0, "#ffe4be"],
    [0.35, "#f9c796"],
    [0.72, "#efa97c"],
    [1, "#d98e6c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(scatter(1761, 30, [0, 10, 600, 556], ["#fff6e4", "#ffd9b8"], 2, 5, 0.2, 0.42));
  for (const [px, py] of [[26, 90], [20, 240], [26, 390], [578, 96], [582, 250], [576, 404]] as const) {
    s.add(`<g transform="translate(${px} ${py})" opacity="0.32" fill="#d98e62"><ellipse cx="-5" cy="-2" rx="6" ry="3" transform="rotate(-35 -5 -2)"/><ellipse cx="5" cy="-2" rx="6" ry="3" transform="rotate(35 5 -2)"/><circle cx="0" cy="5" r="2.6"/></g>`);
  }

  // window with snowy view
  const wClip = s.clipRaw(`<rect x="52" y="56" width="292" height="332" rx="16"/>`);
  const snowSky = s.linAt(
    [
      [0, "#1e2e62"],
      [0.42, "#415a99"],
      [0.76, "#8ca5d4"],
      [1, "#d7e3f4"],
    ],
    52,
    56,
    52,
    388,
  );
  s.add(`<g clip-path="${wClip}">`);
  s.add(`<rect x="46" y="48" width="304" height="348" fill="${snowSky}"/>`);
  s.add(s.halo(278, 128, 130, "#c3d6ff", 0.45, 0.35));
  s.add(crescent(278, 128, 24, "#fff6d8", 30, 0.9));
  s.add(`<circle cx="94" cy="104" r="2" fill="#fff" opacity="0.8"/><circle cx="146" cy="152" r="1.6" fill="#fff" opacity="0.7"/><circle cx="236" cy="86" r="1.8" fill="#fff" opacity="0.85"/><circle cx="316" cy="118" r="1.5" fill="#fff" opacity="0.7"/>`);
  s.add(ridge([[46, 302], [130, 270], [220, 288], [300, 266], [360, 280]], "#e9f1fc", 400, { opacity: 0.95 }));
  s.add(ridge([[46, 348], [140, 320], [240, 336], [360, 314]], "#c6d7ef", 400, { opacity: 0.92 }));
  s.add(
    pine(100, 330, 98, "#2d4a6b", 1, "#f4f8ff"),
    pine(152, 338, 68, "#34557a", 1, "#eef5ff"),
    pine(306, 336, 88, "#2a4464", 1, "#f4f8ff"),
  );
  // tiny distant cottage
  s.add(
    `<g transform="translate(212 302)">` +
      `<rect x="-18" y="-16" width="36" height="26" fill="#3d4f7a"/>` +
      `<path d="M-23 -16 L0 -33 L23 -16 Z" fill="#e8f0fb"/>` +
      `<rect x="-6" y="-8" width="9" height="10" fill="#ffd27a"/>` +
      `<rect x="9" y="-30" width="6" height="13" fill="#36466e"/>` +
      `<circle cx="12" cy="-36" r="4" fill="#dfe8f6" opacity="0.55"/>` +
      `</g>`,
  );
  s.add(scatter(1762, 46, [56, 60, 340, 372], ["#ffffff", "#dce9ff"], 1.2, 3.6, 0.45, 0.95));
  s.add(
    snowflake(98, 104, 9, "#ffffff", 0.92, 10, 1.8),
    snowflake(170, 78, 6, "#ffffff", 0.82, 25, 1.4),
    snowflake(300, 166, 8, "#ffffff", 0.88, 0, 1.6),
    snowflake(124, 214, 7, "#ffffff", 0.82, 18, 1.4),
    snowflake(258, 254, 10, "#ffffff", 0.92, 12, 2),
    snowflake(74, 300, 6, "#ffffff", 0.72, 0, 1.2),
  );
  // frost in corners
  s.add(
    `<path d="M52 56 L118 56 Q86 90 52 108 Z" fill="#ffffff" opacity="0.34"/>`,
    `<path d="M344 388 L344 324 Q310 352 282 388 Z" fill="#ffffff" opacity="0.3"/>`,
    strokePath("M62 68 L92 94 M70 58 L98 82 M80 56 L104 74", "#ffffff", 2.2, 'opacity="0.6"'),
    strokePath("M330 372 L300 344 M338 356 L314 332 M322 378 L292 362", "#ffffff", 2.2, 'opacity="0.55"'),
  );
  s.add(`</g>`);
  // window frame & muntins
  s.add(
    `<rect x="44" y="48" width="308" height="348" rx="22" fill="none" stroke="#6b3b28" stroke-width="18"/>`,
    `<rect x="56" y="60" width="284" height="324" rx="14" fill="none" stroke="#f7e4c8" stroke-width="6" opacity="0.78"/>`,
    `<rect x="192" y="56" width="12" height="332" fill="#6b3b28"/>`,
    `<rect x="195" y="56" width="3" height="332" fill="#a56a48" opacity="0.75"/>`,
    `<rect x="52" y="216" width="292" height="12" fill="#6b3b28"/>`,
    `<rect x="52" y="219" width="292" height="3" fill="#a56a48" opacity="0.75"/>`,
  );

  // snow on outer sill + sill board
  s.add(
    `<path d="M36 394 Q92 376 158 390 Q224 372 300 388 Q340 378 366 396 L366 420 L36 420 Z" fill="#f4f8ff"/>`,
    `<path d="M60 400 Q120 388 200 398" fill="none" stroke="#c9d9ef" stroke-width="3" opacity="0.7"/>`,
    `<rect x="28" y="414" width="344" height="24" rx="8" fill="#7a4630"/>`,
    `<rect x="28" y="414" width="344" height="6" rx="3" fill="#b07a56" opacity="0.8"/>`,
    `<ellipse cx="188" cy="442" rx="160" ry="10" fill="#5a2e1c" opacity="0.28"/>`,
  );

  // pendant lamp + glow
  s.add(
    s.halo(446, 134, 140, "#ffe0a0", 0.55, 0.36),
    `<rect x="444" y="0" width="4" height="78" fill="#4a2b20"/>`,
    `<path d="M402 126 Q408 78 446 70 Q484 78 490 126 Z" fill="${s.linAt([[0, "#f6b06e"], [0.5, "#e2835c"], [1, "#b8554a"]], 446, 70, 446, 126)}"/>`,
    `<ellipse cx="446" cy="126" rx="44" ry="9" fill="#b8554a"/>`,
    `<ellipse cx="446" cy="127" rx="38" ry="7" fill="#ffe9b8"/>`,
    `<ellipse cx="446" cy="140" rx="15" ry="18" fill="#fff3c2" filter="${s.glow(7, 2)}"/>`,
    `<rect x="438" y="66" width="16" height="8" rx="4" fill="#8a4a3a"/>`,
  );

  // wall shelf 1 with jars & dishes
  const shelfWood = s.linAt(
    [
      [0, "#b97a4c"],
      [0.5, "#9a6038"],
      [1, "#74442a"],
    ],
    384,
    164,
    384,
    182,
  );
  s.add(
    `<path d="M396 180 L396 202 L418 180 Z" fill="#8a5432"/>`,
    `<path d="M566 180 L566 202 L544 180 Z" fill="#8a5432"/>`,
    `<rect x="386" y="164" width="198" height="14" rx="5" fill="${shelfWood}"/>`,
    `<rect x="386" y="164" width="198" height="4" rx="2" fill="#d9a070" opacity="0.7"/>`,
    // honey jar
    `<rect x="404" y="118" width="36" height="46" rx="8" fill="#f7c15c" opacity="0.92"/>`,
    `<rect x="404" y="118" width="36" height="46" rx="8" fill="none" stroke="#c98a3a" stroke-width="3"/>`,
    `<rect x="408" y="130" width="28" height="10" rx="3" fill="#fff3d2" opacity="0.55"/>`,
    `<rect x="402" y="109" width="40" height="12" rx="4" fill="#e07a5a"/>`,
    `<path d="M408 113 L436 113" stroke="#fff3d2" stroke-width="2" opacity="0.6"/>`,
    // cocoa jar
    `<rect x="448" y="128" width="34" height="36" rx="7" fill="#8a5436" opacity="0.92"/>`,
    `<rect x="448" y="128" width="34" height="36" rx="7" fill="none" stroke="#d9b48a" stroke-width="3"/>`,
    `<rect x="446" y="120" width="38" height="11" rx="4" fill="#5d9e96"/>`,
    `<rect x="452" y="140" width="26" height="14" rx="3" fill="#ffd9a8" opacity="0.4"/>`,
    // bowl stack
    `<ellipse cx="512" cy="160" rx="24" ry="7" fill="#f6ead2"/><ellipse cx="512" cy="152" rx="24" ry="7" fill="#5d9e96"/><ellipse cx="512" cy="144" rx="24" ry="7" fill="#f6ead2"/><ellipse cx="512" cy="136" rx="20" ry="6" fill="#e07a5a"/>`,
    // little teapot
    `<ellipse cx="558" cy="146" rx="20" ry="18" fill="#f2c48a"/>`,
    `<path d="M538 144 Q528 138 530 154 Q532 160 540 158" fill="none" stroke="#e07a5a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M577 140 Q592 142 586 156" fill="none" stroke="#f2c48a" stroke-width="6" stroke-linecap="round"/>`,
    `<ellipse cx="558" cy="130" rx="12" ry="5" fill="#e07a5a"/><circle cx="558" cy="124" r="4.5" fill="#ffe08a"/>`,
    `<path d="M546 146 Q558 160 572 146" fill="none" stroke="#fff3d2" stroke-width="3" opacity="0.6"/>`,
  );
  // hanging utensils under shelf
  s.add(
    `<path d="M414 178 L414 214" stroke="#b7683c" stroke-width="3"/><circle cx="414" cy="222" r="11" fill="none" stroke="#c97a4a" stroke-width="4"/>`,
    `<path d="M446 178 L446 210" stroke="#b7683c" stroke-width="3"/><ellipse cx="446" cy="222" rx="9" ry="13" fill="#d99a62"/><path d="M446 214 L446 230 M441 220 L451 220 M441 226 L451 226" stroke="#a5623a" stroke-width="1.8"/>`,
    // shelf 2
    `<rect x="402" y="296" width="182" height="12" rx="4" fill="${shelfWood}"/>`,
    `<path d="M412 308 L412 326 L430 308 Z" fill="#8a5432"/><path d="M574 308 L574 326 L556 308 Z" fill="#8a5432"/>`,
    // plates
    `<ellipse cx="434" cy="290" rx="24" ry="6" fill="#f6ead2"/><ellipse cx="434" cy="283" rx="24" ry="6" fill="#8fb8b0"/><ellipse cx="434" cy="276" rx="24" ry="6" fill="#f6ead2"/>`,
    // tiny plant pot
    `<path d="M474 270 L504 270 L500 296 L478 296 Z" fill="#e07a5a"/>`,
    `<rect x="471" y="264" width="36" height="9" rx="4" fill="#c25e3e"/>`,
    fernFrond(489, 266, 42, -104, -4, "#3a8a66", "#8acb93", 4, 0.34),
    fernFrond(489, 266, 38, -62, 6, "#357f5e", "#7cc48a", 4, 0.34),
    fernFrond(489, 266, 34, -134, -4, "#4a9a74", "#9bd6a0", 3, 0.34),
    // mugs hanging on hooks
    `<path d="M528 296 L528 282 Q528 276 534 276" fill="none" stroke="#8a5432" stroke-width="4"/><path d="M520 286 L542 286 L539 306 Q531 312 523 306 Z" fill="#8fb8b0"/><path d="M542 290 Q552 292 548 302 Q545 305 540 303" fill="none" stroke="#8fb8b0" stroke-width="4"/>`,
    `<path d="M566 296 L566 282 Q566 276 572 276" fill="none" stroke="#8a5432" stroke-width="4"/><path d="M558 286 L580 286 L577 306 Q569 312 561 306 Z" fill="#f2c48a"/><path d="M558 293 L580 293" stroke="#e07a5a" stroke-width="4"/>`,
  );

  // garland of warm lights
  s.add(fairyString(s, 338, 28, 474, 84, 604, 26, 6, ["#ffe08a", "#ffb4a2", "#fff3c2"], 1763, 22));

  // table surface
  const tableG = s.linAt(
    [
      [0, "#cf8952"],
      [0.4, "#b36d3f"],
      [1, "#7c4528"],
    ],
    0,
    566,
    0,
    800,
  );
  s.add(
    `<rect x="0" y="566" width="600" height="234" fill="${tableG}"/>`,
    `<rect x="0" y="566" width="600" height="11" fill="#e8a972"/>`,
    `<rect x="0" y="577" width="600" height="6" fill="#84492a" opacity="0.5"/>`,
    `<path d="M0 650 Q180 642 360 652 Q480 658 600 648" fill="none" stroke="#8a4f2e" stroke-width="3" opacity="0.45"/>`,
    `<path d="M0 720 Q200 714 420 726 Q520 730 600 718" fill="none" stroke="#7a4427" stroke-width="3" opacity="0.45"/>`,
    `<path d="M70 600 Q140 606 200 600 M420 780 Q500 772 560 782" fill="none" stroke="#e3a36e" stroke-width="2.4" opacity="0.35"/>`,
  );
  // runner cloth
  s.add(
    `<path d="M62 596 L350 596 L378 772 L26 772 Z" fill="#fff1da"/>`,
    `<path d="M62 596 L74 596 L40 772 L26 772 Z" fill="#e88a76"/>`,
    `<path d="M338 596 L350 596 L378 772 L364 772 Z" fill="#e88a76"/>`,
    `<path d="M72 620 L342 620 M64 652 L348 652 M56 684 L357 684 M48 716 L366 716 M40 748 L374 748" stroke="#e88a76" stroke-width="2.4" opacity="0.35"/>`,
  );

  // baking tray + parchment
  s.add(
    `<path d="M100 618 L348 610 L372 712 L78 720 Z" fill="#b9824a"/>`,
    `<path d="M100 618 L348 610 L372 712 L78 720 Z" fill="none" stroke="#8a5a30" stroke-width="5" stroke-linejoin="round"/>`,
    `<path d="M116 626 L334 620 L354 700 L96 707 Z" fill="#fff7e6"/>`,
    `<path d="M116 626 L334 620 L354 700 L96 707 Z" fill="none" stroke="#ecd4ae" stroke-width="2.4"/>`,
    `<ellipse cx="228" cy="724" rx="162" ry="14" fill="#4a2414" opacity="0.25"/>`,
  );
  // star cookies
  const baseCookie = "#d99a55";
  s.add(
    starCookie(144, 654, 24, -14, baseCookie, "#ffd9e0", ["#e05a6a", "#ffffff"]),
    starCookie(192, 640, 23, 8, baseCookie, "#fffaf0", ["#5fb3a8", "#f2a65a"]),
    starCookie(238, 658, 25, -6, baseCookie),
    starCookie(292, 640, 23, 12, baseCookie, "#8fd0c5", ["#ffffff", "#ffe08a"]),
    starCookie(332, 668, 19, -8, baseCookie, "#ffd9a8", ["#e05a6a"]),
    starCookie(174, 686, 20, 10, baseCookie),
    starCookie(290, 686, 20, -12, baseCookie),
    // icing being piped on center cookie
    `<path d="M252 604 Q240 622 240 640 Q240 648 246 650 Q254 646 250 636" fill="none" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M230 654 Q238 646 244 654 Q250 662 258 654" fill="none" stroke="#ffb4c4" stroke-width="4" stroke-linecap="round"/>`,
    dot(236, 664, 2.6, "#e05a6a"),
  );
  // flour dusting & crumbs
  s.add(scatter(1764, 26, [74, 596, 356, 748], ["#fff7ea", "#ffe6c8"], 1.4, 4.2, 0.3, 0.7));

  // piping bag in bear's paw
  s.add(
    `<ellipse cx="292" cy="532" rx="94" ry="18" fill="#3a1c10" opacity="0.16"/>`,
    `<g transform="translate(288 516) rotate(22)">` +
      `<path d="M-22 -26 Q0 -36 22 -26 L8 40 L-8 40 Z" fill="#fff3e0"/>` +
      `<path d="M-17 -14 L17 -14 L4 36 L-4 36 Z" fill="#ffe2d6"/>` +
      `<path d="M-22 -26 Q0 -34 22 -26 L20 -12 Q0 -20 -20 -12 Z" fill="#e88a76"/>` +
      `<path d="M-10 40 L10 40 L6 58 L-6 58 Z" fill="#9aa6b2"/>` +
      `<path d="M-6 56 L6 56 L0 74 Z" fill="#c9d4de"/>` +
      `</g>`,
  );

  // bear cub body, apron, arms
  const furG = s.linAt(
    [
      [0, "#cc8756"],
      [0.5, "#ad683d"],
      [1, "#834829"],
    ],
    318,
    360,
    468,
    560,
  );
  const furD = "#9a5a34";
  s.add(
    `<ellipse cx="394" cy="552" rx="98" ry="96" fill="${furG}"/>`,
    // apron straps + bib
    `<path d="M356 492 L346 446 M432 492 L442 446" stroke="#7ab5a6" stroke-width="13" stroke-linecap="round"/>`,
    `<path d="M352 488 Q394 468 436 488 L450 580 L338 580 Z" fill="${s.linAt([[0, "#a6d8c8"], [1, "#6fa99c"]], 394, 478, 394, 580)}"/>`,
    `<path d="M368 512 Q394 504 420 512 L418 540 Q394 548 370 540 Z" fill="#fff3dc" opacity="0.85"/>`,
    heart(394, 526, 10, "#e57b6a"),
    dot(360, 500, 4.5, "#fff3dc"),
    dot(428, 500, 4.5, "#fff3dc"),
    // bear head
    `<circle cx="338" cy="364" r="25" fill="${furG}"/><circle cx="338" cy="364" r="14" fill="#e2a07c"/>`,
    `<circle cx="450" cy="364" r="25" fill="${furG}"/><circle cx="450" cy="364" r="14" fill="#e2a07c"/>`,
    `<ellipse cx="394" cy="424" rx="64" ry="60" fill="${furG}"/>`,
    `<path d="M352 386 Q374 374 396 376" fill="none" stroke="#e9b284" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`,
    // fur tuft
    `<path d="M382 366 Q394 356 406 366 Q398 372 394 368 Q390 372 382 366 Z" fill="${furD}"/>`,
    // eyes looking down-left
    `<ellipse cx="366" cy="422" rx="7.5" ry="9" fill="#33201a"/>`,
    `<circle cx="364" cy="419" r="2.6" fill="#fff"/>`,
    `<ellipse cx="416" cy="424" rx="7.5" ry="9" fill="#33201a"/>`,
    `<circle cx="414" cy="421" r="2.6" fill="#fff"/>`,
    `<path d="M354 406 Q366 400 378 406 M404 408 Q416 402 428 408" fill="none" stroke="#7a4426" stroke-width="3.5" stroke-linecap="round"/>`,
    // cheeks
    `<ellipse cx="344" cy="454" rx="13" ry="8" fill="#f08f7a" opacity="0.5"/>`,
    `<ellipse cx="444" cy="454" rx="13" ry="8" fill="#f08f7a" opacity="0.5"/>`,
    // muzzle
    `<ellipse cx="394" cy="456" rx="35" ry="26" fill="#f7dcbe"/>`,
    `<path d="M383 442 Q394 434 405 442 Q403 452 394 455 Q385 452 383 442 Z" fill="#3a251f"/>`,
    `<path d="M394 455 Q394 466 384 466 M394 455 Q394 466 404 466" fill="none" stroke="#6a4534" stroke-width="2.6" stroke-linecap="round"/>`,
    // flour smudges
    `<ellipse cx="428" cy="466" rx="9" ry="5" fill="#fff8ec" opacity="0.55"/>`,
    `<ellipse cx="360" cy="400" rx="6" ry="4" fill="#fff8ec" opacity="0.45"/>`,
    // arms
    `<path d="M334 518 C310 534 292 542 278 540" fill="none" stroke="${furD}" stroke-width="30" stroke-linecap="round"/>`,
    `<ellipse cx="278" cy="536" rx="24" ry="20" fill="#a8623a"/>`,
    `<path d="M266 530 L272 542 M276 528 L280 542" stroke="#7a4224" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M454 516 C466 544 464 574 452 598" fill="none" stroke="${furD}" stroke-width="30" stroke-linecap="round"/>`,
    `<ellipse cx="450" cy="604" rx="27" ry="20" fill="#a8623a"/>`,
    `<path d="M440 598 L444 612 M452 596 L454 612 M464 598 L464 610" stroke="#7a4224" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
  );
  // paw over piping bag
  s.add(
    `<ellipse cx="286" cy="526" rx="23" ry="19" fill="#a8623a"/>`,
    `<ellipse cx="286" cy="522" rx="19" ry="14" fill="#b96f42"/>`,
    `<path d="M276 516 L280 530 M288 514 L290 530" stroke="#7a4224" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>`,
  );

  // cookie cutters & mug & bowl
  s.add(
    `<g transform="translate(392 636) rotate(-14)"><path d="${"M0 -14 L4 -4 L15 -4 L6 3 L9 14 L0 7 L-9 14 L-6 3 L-15 -4 L-4 -4 Z"}" fill="none" stroke="#c9d2da" stroke-width="4" stroke-linejoin="round"/></g>`,
    `<g transform="translate(420 668) rotate(10)"><path d="M0 9 C-3 5 -14 -1 -14 -8 C-14 -14 -5 -15 0 -8 C5 -15 14 -14 14 -8 C14 -1 3 5 0 9 Z" fill="none" stroke="#c9d2da" stroke-width="4" stroke-linejoin="round"/></g>`,
    // mug of cocoa
    `<ellipse cx="526" cy="708" rx="42" ry="9" fill="#3a1c10" opacity="0.28"/>`,
    `<path d="M544 676 Q570 676 566 696 Q562 706 542 704" fill="none" stroke="#f2d9b8" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M498 668 L554 668 L548 706 Q526 716 504 706 Z" fill="#fff1dc"/>`,
    `<path d="M504 694 L548 694 L548 706 Q526 716 504 706 Z" fill="#e88a76"/>`,
    heart(526, 684, 11, "#e05a6a"),
    `<ellipse cx="526" cy="668" rx="28" ry="8" fill="#8a4f34"/>`,
    `<ellipse cx="518" cy="665" rx="8" ry="5" fill="#fff8ec"/><ellipse cx="534" cy="667" rx="7" ry="4.4" fill="#ffe6d0"/>`,
    steam(526, 656, 58, "#fff3e4", 0.55, 4.5, 1765),
    // bowl of icing
    `<ellipse cx="468" cy="772" rx="62" ry="10" fill="#3a1c10" opacity="0.28"/>`,
    `<path d="M416 738 Q468 750 520 738 Q508 772 468 772 Q428 772 416 738 Z" fill="#fff3dc"/>`,
    `<path d="M416 738 Q468 750 520 738 Q512 750 468 752 Q424 750 416 738 Z" fill="#f2d9b8"/>`,
    `<ellipse cx="468" cy="738" rx="52" ry="12" fill="#ffd3da"/>`,
    `<path d="M436 738 Q468 724 500 738 Q486 746 468 740 Q450 746 436 738 Z" fill="#fff8f2"/>`,
    `<path d="M452 734 Q468 726 486 736" fill="none" stroke="#f4a6b2" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M498 730 L542 694" stroke="#c9925a" stroke-width="8" stroke-linecap="round"/>`,
    `<ellipse cx="546" cy="690" rx="12" ry="8" fill="#e2b27a" transform="rotate(-38 546 690)"/>`,
  );

  s.vignette(0.26, "#3a1a12");
}

/* ================================================================== */
/* 177 — The Treehouse Tea Club                                        */
/* ================================================================== */

export function card177(s: Scene): void {
  const sky = s.lin([
    [0, "#10173a"],
    [0.3, "#222b5a"],
    [0.56, "#483c70"],
    [0.78, "#a45672"],
    [1, "#e08a6a"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(starfield(1771, 64, [0, 0, 600, 460], ["#fff6d8", "#ffe6a0", "#cfe2ff"], { rMax: 1.9, sparkle: 0.22, sparkleR: 5.5 }));
  s.add(s.halo(492, 110, 120, "#fff0c0", 0.6, 0.35));
  s.add(crescent(492, 110, 34, "#fff3c8", 22));
  s.add(cloud(118, 154, 104, "#574d86", 0.55), cloud(356, 92, 76, "#655690", 0.5), cloud(534, 228, 94, "#7a5586", 0.45));
  // distant hills & pines
  s.add(ridge([[0, 622], [120, 584], [240, 606], [370, 576], [500, 602], [600, 582]], "#2a3158", 820, { opacity: 0.95 }));
  for (const [px, py, ph, pc] of [[26, 676, 124, "#131c38"], [92, 692, 96, "#172241"], [182, 680, 112, "#131c38"], [476, 684, 118, "#131c38"], [546, 694, 96, "#172241"], [590, 678, 104, "#131c38"]] as const) {
    s.add(pine(px, py, ph, pc, 0.96));
  }
  s.add(ridge([[0, 694], [140, 666], [292, 690], [442, 662], [600, 686]], s.lin([[0, "#1e3a3e"], [1, "#122831"]]), 820));
  s.add(s.halo(330, 500, 260, "#ffb65e", 0.32, 0.44));

  // canopy (back)
  const canCols = ["#0f2a34", "#143a3d", "#1c4a44", "#266050"];
  s.add(
    foliageCluster(58, 78, 112, canCols, 1772, 14),
    foliageCluster(232, 54, 122, canCols, 1773, 16),
    foliageCluster(432, 62, 120, canCols, 1774, 15),
    foliageCluster(562, 122, 94, canCols, 1775, 12),
    foliageCluster(524, 244, 72, canCols, 1776, 10),
    foliageCluster(78, 232, 82, canCols, 1777, 11),
  );
  s.add(
    foliageCluster(170, 104, 40, ["#2d6a58", "#3c8164", "#34735c"], 17721, 7),
    foliageCluster(368, 92, 44, ["#2d6a58", "#3c8164", "#34735c"], 17722, 7),
    foliageCluster(524, 152, 34, ["#2d6a58", "#34735c"], 17723, 6),
  );
  // branch to the right
  s.add(
    `<path d="M176 372 C282 348 404 314 588 258 L596 276 C426 336 300 374 196 408 Z" fill="#3a221f"/>`,
    `<path d="M200 386 C310 356 430 324 584 272" fill="none" stroke="#8a5234" stroke-width="4" opacity="0.6"/>`,
    `<path d="M420 326 C452 348 486 352 520 340" fill="none" stroke="#3a221f" stroke-width="10" stroke-linecap="round"/>`,
  );

  // trunk
  const trunkG = s.linAt(
    [
      [0, "#2a1a1c"],
      [0.45, "#4c2d25"],
      [1, "#7a4a30"],
    ],
    84,
    300,
    232,
    800,
  );
  s.add(
    `<path d="M46 810 C72 704 94 610 114 506 C128 432 130 350 120 246 L198 240 C192 350 202 432 216 506 C242 612 274 704 304 810 Z" fill="${trunkG}"/>`,
    `<path d="M140 300 C136 420 150 520 172 620 C190 700 204 760 214 808" fill="none" stroke="#1c1114" stroke-width="5" opacity="0.55"/>`,
    `<path d="M172 260 C168 380 184 480 210 590 C228 662 244 730 262 808" fill="none" stroke="#a06a44" stroke-width="5" opacity="0.45"/>`,
    `<path d="M128 600 C106 660 78 730 40 800 L118 806 C124 760 142 700 160 650 Z" fill="#3e2520"/>`,
    `<path d="M232 640 C268 700 302 752 346 804 L268 806 C248 754 224 706 204 664 Z" fill="#3e2520"/>`,
  );

  // support braces + deck
  s.add(
    `<path d="M150 612 L188 500" stroke="#4a2b22" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M158 644 L356 500" stroke="#4a2b22" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M158 646 L356 502" stroke="#8a5a38" stroke-width="3" stroke-linecap="round" opacity="0.5"/>`,
    `<rect x="114" y="472" width="438" height="24" rx="4" fill="#7a4a2e"/>`,
    `<rect x="114" y="472" width="438" height="7" rx="3" fill="#b9794a"/>`,
    `<rect x="120" y="494" width="426" height="12" fill="#4e2d20"/>`,
    `<path d="M196 476 L196 492 M278 476 L278 492 M360 476 L360 492 M442 476 L442 492 M524 476 L524 492" stroke="#532f20" stroke-width="2.4" opacity="0.7"/>`,
  );

  // ladder
  s.add(
    `<g stroke-linecap="round">` +
      `<path d="M150 500 L98 786" stroke="#8a5a36" stroke-width="9"/>` +
      `<path d="M198 500 L146 786" stroke="#8a5a36" stroke-width="9"/>` +
      `<path d="M146 504 L94 782" stroke="#c08a56" stroke-width="3" opacity="0.6"/>` +
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const yy = 530 + i * 34;
        const xx = 150 - ((yy - 500) / 286) * 52;
        return `<path d="M${f(xx - 4)} ${yy} L${f(xx + 46)} ${yy}" stroke="#b07a4a" stroke-width="7"/>`;
      }).join("") +
      `</g>`,
  );

  // treehouse
  const houseWood = s.linAt(
    [
      [0, "#8f5a38"],
      [0.5, "#70412a"],
      [1, "#4a2a1f"],
    ],
    140,
    304,
    318,
    474,
  );
  s.add(
    // house shadow on deck
    `<ellipse cx="228" cy="476" rx="106" ry="8" fill="#22120e" opacity="0.45"/>`,
    // chimney
    `<rect x="270" y="244" width="26" height="48" fill="#8a4a3a"/>`,
    `<rect x="266" y="240" width="34" height="10" rx="3" fill="#5a2f2a"/>`,
    strokePath("M283 232 C274 218 292 208 284 192 C278 180 292 172 288 160", "#d9c9dc", 6, 'opacity="0.4"'),
    strokePath("M292 226 C286 216 300 206 293 194", "#d9c9dc", 4, 'opacity="0.28"'),
    // walls
    `<rect x="140" y="302" width="176" height="172" fill="${houseWood}"/>`,
    `<path d="M140 330 L316 330 M140 358 L316 358 M140 386 L316 386 M140 414 L316 414 M140 442 L316 442" stroke="#3c2119" stroke-width="2.6" opacity="0.55"/>`,
    `<path d="M168 304 L168 472 M262 304 L262 472" stroke="#3c2119" stroke-width="2.4" opacity="0.35"/>`,
    // roof
    `<path d="M108 314 L228 232 L348 314 Z" fill="${s.linAt([[0, "#8a4036"], [0.6, "#5b2c2c"], [1, "#3a1e24"]], 228, 232, 228, 314)}"/>`,
    `<path d="M116 310 L228 236 L340 310" fill="none" stroke="#d98a5a" stroke-width="4" opacity="0.55"/>`,
    `<path d="M142 292 Q158 300 174 292 M190 266 Q206 274 222 266 M238 266 Q254 274 270 266 M286 292 Q302 300 318 292" fill="none" stroke="#2f181f" stroke-width="3" opacity="0.6"/>`,
    // round window
    s.halo(184, 358, 80, "#ffcf7a", 0.55, 0.4),
    `<circle cx="184" cy="358" r="27" fill="#4a2b20"/>`,
    `<circle cx="184" cy="358" r="21" fill="${s.radAt([[0, "#fff3c2"], [0.6, "#ffcf7a"], [1, "#f09a52"]], 184, 358, 24)}"/>`,
    `<path d="M163 358 L205 358 M184 337 L184 379" stroke="#4a2b20" stroke-width="4"/>`,
    // flower box
    `<rect x="162" y="388" width="46" height="12" rx="3" fill="#7a4a2c"/>`,
    dot(172, 388, 5, "#ffb4a2"), dot(184, 384, 5.5, "#ffe08a"), dot(196, 388, 5, "#ffb4a2"),
    // glowing door
    s.halo(272, 432, 92, "#ffb65e", 0.6, 0.4),
    `<path d="M246 474 L246 408 Q246 380 274 380 Q302 380 302 408 L302 474 Z" fill="#3a2019"/>`,
    `<path d="M252 474 L252 409 Q252 386 275 386 Q296 386 296 409 L296 474 Z" fill="${s.linAt([[0, "#fff3c2"], [0.5, "#ffcf7a"], [1, "#f09a52"]], 274, 386, 274, 474)}"/>`,
    `<rect x="262" y="420" width="10" height="12" rx="3" fill="#e07a4a" opacity="0.7"/>`,
    `<ellipse cx="274" cy="474" rx="36" ry="6" fill="#ffcf7a" opacity="0.5"/>`,
  );

  // corner deck railing
  s.add(
    `<rect x="512" y="436" width="12" height="44" rx="4" fill="#7a4a2e"/>`,
    `<circle cx="518" cy="430" r="9" fill="#a06a42"/>`,
    `<rect x="472" y="444" width="48" height="7" rx="3" fill="#8a5a36"/>`,
    `<rect x="486" y="450" width="7" height="26" fill="#7a4a2e"/>`,
  );

  // tea table on deck
  s.add(
    `<ellipse cx="398" cy="476" rx="58" ry="10" fill="#1c0f0c" opacity="0.45"/>`,
    `<rect x="392" y="444" width="12" height="32" fill="#5a3524"/>`,
    `<ellipse cx="398" cy="476" rx="32" ry="7" fill="#5a3524"/>`,
    `<ellipse cx="398" cy="440" rx="66" ry="17" fill="#f2d9b4"/>`,
    `<path d="M332 440 Q398 464 464 440 L464 449 Q398 473 332 449 Z" fill="#e07a6a"/>`,
    `<ellipse cx="398" cy="440" rx="66" ry="17" fill="none" stroke="#c99a6a" stroke-width="2.4"/>`,
    // little lantern on table
    s.halo(364, 420, 46, "#ffe08a", 0.6, 0.4),
    `<rect x="356" y="410" width="16" height="22" rx="5" fill="#ffe9a8" opacity="0.9"/>`,
    `<rect x="356" y="410" width="16" height="22" rx="5" fill="none" stroke="#b9793a" stroke-width="2.4"/>`,
    `<rect x="359" y="404" width="10" height="6" rx="2" fill="#8a5a36"/>`,
    dot(364, 421, 4, "#fff6c8"),
    // teapot
    `<ellipse cx="410" cy="428" rx="23" ry="17" fill="#f2b8a0"/>`,
    `<path d="M431 424 Q446 426 441 438 Q438 442 430 438" fill="none" stroke="#f2b8a0" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M388 424 Q376 420 378 432 Q380 438 390 436" fill="none" stroke="#f2b8a0" stroke-width="5" stroke-linecap="round"/>`,
    `<ellipse cx="410" cy="412" rx="13" ry="5" fill="#e07a6a"/><circle cx="410" cy="406" r="4.5" fill="#ffe08a"/>`,
    dot(402, 428, 3, "#fff3dc"), dot(416, 432, 3, "#fff3dc"),
    // cups
    `<path d="M340 434 L354 434 L352 443 Q347 446 342 443 Z" fill="#fff3dc"/>`,
    `<path d="M438 430 L452 430 L450 439 Q445 442 440 439 Z" fill="#fff3dc"/>`,
    dot(442, 431, 2.2, "#c9783f"), dot(344, 435, 2.2, "#c9783f"),
    steam(410, 404, 38, "#fff3e4", 0.45, 3.5, 17731),
  );

  // children
  s.add(
    `<rect x="288" y="472" width="52" height="28" rx="4" fill="#6b4029"/>`,
    `<rect x="288" y="472" width="52" height="6" fill="#a06a42"/>`,
    `<rect x="454" y="472" width="52" height="28" rx="4" fill="#6b4029"/>`,
    `<rect x="454" y="472" width="52" height="6" fill="#a06a42"/>`,
    kid(318, 446, 1.04, "#f6c9a4", "#5a3526", "#f2a65a", "#3f6b78", "cup", 1, "bun", 3),
    kid(480, 448, 1.0, "#c98e62", "#2f2422", "#7fb9ae", "#8a4b3a", "cup", -1, "pigtail", -3),
  );

  // baby lanterns & fairy lights
  s.add(
    `<path d="M502 302 L502 318" stroke="#2a1c1a" stroke-width="2.4"/>`,
    s.halo(502, 340, 58, "#ffb65e", 0.65, 0.38),
    `<ellipse cx="502" cy="338" rx="22" ry="26" fill="${s.linAt([[0, "#ffe6a8"], [0.5, "#ffb65e"], [1, "#e07a4a"]], 502, 312, 502, 364)}"/>`,
    `<rect x="494" y="309" width="16" height="7" rx="3" fill="#5a3524"/>`,
    `<rect x="494" y="360" width="16" height="6" rx="3" fill="#5a3524"/>`,
    `<path d="M502 314 L502 362 M487 326 Q502 334 517 326 M487 350 Q502 342 517 350" fill="none" stroke="#c96a4a" stroke-width="2" opacity="0.6"/>`,
    dot(502, 340, 5, "#fff6c8"),
  );
  s.add(
    fairyString(s, 228, 236, 356, 320, 468, 280, 7, ["#ffe08a", "#ffb46b", "#fff3c2"], 1778, 25),
    fairyString(s, 318, 306, 476, 352, 600, 262, 7, ["#ffb46b", "#ffe08a", "#ffd8a0"], 1779, 25),
    fairyString(s, 132, 506, 330, 544, 536, 506, 9, ["#ffe08a", "#ffb46b", "#fff3c2"], 1780, 20),
  );

  // foreground slope, foliage, rabbit, fireflies
  s.add(ridge([[0, 768], [130, 744], [280, 762], [430, 738], [600, 760]], s.lin([[0, "#0c2028"], [1, "#07161d"]]), 820));
  s.add(
    foliageCluster(34, 768, 86, ["#0a1d24", "#0e2a2c", "#07161d"], 1781, 12),
    foliageCluster(574, 770, 88, ["#0a1d24", "#0e2a2c", "#07161d"], 1782, 12),
  );
  // rabbit looking up
  s.add(
    `<g transform="translate(488 744)">` +
      `<ellipse cx="0" cy="2" rx="30" ry="26" fill="#b9b3d6"/>` +
      `<ellipse cx="-18" cy="-6" rx="12" ry="20" fill="#c9c4e4" transform="rotate(-24 -18 -6)"/>` +
      `<ellipse cx="-24" cy="-8" rx="6" ry="14" fill="#f2b8c4" transform="rotate(-24 -24 -8)"/>` +
      `<ellipse cx="2" cy="-10" rx="11" ry="19" fill="#c9c4e4" transform="rotate(8 2 -10)"/>` +
      `<ellipse cx="2" cy="-11" rx="5.4" ry="13" fill="#f2b8c4" transform="rotate(8 2 -11)"/>` +
      `<circle cx="-12" cy="-2" r="19" fill="#c5c0e0"/>` +
      `<circle cx="-19" cy="-10" r="3" fill="#2a2438"/><circle cx="-20" cy="-11" r="1" fill="#fff"/>` +
      `<circle cx="-27" cy="-2" r="2.6" fill="#e88a9a"/>` +
      `<circle cx="26" cy="6" r="10" fill="#fff3ea"/>` +
      `</g>`,
  );
  for (const [fx, fy, fr] of [[62, 706, 16], [130, 742, 11], [220, 722, 13], [300, 756, 10], [412, 706, 15], [550, 728, 12], [342, 690, 9]] as const) {
    s.add(s.halo(fx, fy, fr * 2.2, "#ffe08a", 0.55, 0.35), dot(fx, fy, fr * 0.24, "#fff6c8"));
  }

  s.vignette(0.3, "#080b20");
}

/* ================================================================== */
/* 178 — The Record Player                                             */
/* ================================================================== */

export function card178(s: Scene): void {
  const wall = s.lin([
    [0, "#1d3a46"],
    [0.45, "#28505a"],
    [0.8, "#1f3e49"],
    [1, "#162c36"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // wallpaper stripes & tiny diamonds
  for (let sx = 24; sx < 600; sx += 48) {
    s.add(`<rect x="${sx}" y="0" width="3" height="540" fill="#8fc7c0" opacity="0.09"/>`);
  }
  s.add(scatter(1781, 26, [10, 20, 590, 520], ["#a8ddd2", "#f2c98a"], 1.6, 3.4, 0.14, 0.3));
  // wainscoting
  s.add(
    `<rect x="0" y="520" width="600" height="94" fill="${s.lin([[0, "#24454d"], [1, "#132a32"]])}"/>`,
    `<rect x="0" y="516" width="600" height="12" fill="#3f6f70"/>`,
    `<rect x="0" y="528" width="600" height="5" fill="#0e242c" opacity="0.6"/>`,
    `<rect x="0" y="600" width="600" height="16" fill="#0f242b"/>`,
    `<rect x="0" y="600" width="600" height="4" fill="#3f6f70"/>`,
    `<rect x="60" y="544" width="166" height="44" rx="3" fill="none" stroke="#0f2830" stroke-width="3" opacity="0.6"/>`,
    `<rect x="252" y="544" width="166" height="44" rx="3" fill="none" stroke="#0f2830" stroke-width="3" opacity="0.6"/>`,
    `<rect x="444" y="544" width="130" height="44" rx="3" fill="none" stroke="#0f2830" stroke-width="3" opacity="0.6"/>`,
  );
  // floor
  s.add(
    `<rect x="0" y="616" width="600" height="184" fill="${s.lin([[0, "#6b3d28"], [0.5, "#56301f"], [1, "#331b14"]])}"/>`,
    `<path d="M0 648 L600 640 M0 694 L600 686 M0 748 L600 738" stroke="#2e1811" stroke-width="3" opacity="0.5"/>`,
    `<path d="M100 616 L70 800 M260 616 L252 800 M420 616 L450 800 M560 616 L600 700" stroke="#2e1811" stroke-width="2.4" opacity="0.4"/>`,
  );
  // warm lamp glow on wall
  s.add(s.halo(516, 356, 250, "#ffcb7a", 0.42, 0.4));

  // framed picture
  s.add(
    `<rect x="68" y="118" width="142" height="146" rx="6" fill="#8a5a34"/>`,
    `<rect x="78" y="128" width="122" height="126" rx="3" fill="${s.linAt([[0, "#f4d9a8"], [0.55, "#e8a06a"], [1, "#5d6f7a"]], 78, 128, 78, 254)}"/>`,
    `<path d="M78 216 Q112 190 140 210 Q170 192 200 214 L200 254 L78 254 Z" fill="#3e6f74"/>`,
    `<path d="M78 230 Q118 212 152 226 Q178 216 200 228 L200 254 L78 254 Z" fill="#264f58"/>`,
    `<circle cx="166" cy="160" r="12" fill="#fff3c8"/>`,
    `<rect x="68" y="118" width="142" height="146" rx="6" fill="none" stroke="#c08a4a" stroke-width="4"/>`,
    `<path d="M148 118 L148 112 M132 112 L164 112" stroke="#c08a4a" stroke-width="3" stroke-linecap="round"/>`,
  );
  // small botanical print
  s.add(
    `<rect x="240" y="142" width="74" height="92" rx="5" fill="#e8d4b0" stroke="#8a5a34" stroke-width="7"/>`,
    leaf(277, 210, 48, -90, "#4f8f78", "#a8d6b8"),
    leaf(277, 202, 32, -140, "#3f7d6c", "#a8d6b8"),
    leaf(277, 196, 32, -40, "#3f7d6c", "#a8d6b8"),
    `<circle cx="277" cy="164" r="9" fill="#e58a6a"/><circle cx="277" cy="164" r="4" fill="#ffd98a"/>`,
  );

  // console table
  s.add(
    `<ellipse cx="218" cy="702" rx="180" ry="18" fill="#140b0a" opacity="0.5"/>`,
    `<path d="M66 650 L84 650 L76 702 L60 702 Z" fill="#4a2818"/>`,
    `<path d="M352 650 L370 650 L378 702 L362 702 Z" fill="#4a2818"/>`,
    `<rect x="56" y="544" width="324" height="108" rx="8" fill="${s.linAt([[0, "#995c36"], [0.5, "#7a4528"], [1, "#4e2a1a"]], 56, 544, 56, 652)}"/>`,
    `<rect x="46" y="532" width="344" height="20" rx="6" fill="#c07c48"/>`,
    `<rect x="46" y="532" width="344" height="5" rx="2" fill="#e8ae7a" opacity="0.7"/>`,
    `<rect x="74" y="576" width="134" height="54" rx="5" fill="#6b3c22" stroke="#4a2917" stroke-width="2.5"/>`,
    `<rect x="228" y="576" width="134" height="54" rx="5" fill="#6b3c22" stroke="#4a2917" stroke-width="2.5"/>`,
    `<circle cx="141" cy="602" r="7" fill="#f2c26a"/><circle cx="295" cy="602" r="7" fill="#f2c26a"/>`,
    `<path d="M84 584 L198 584 M238 584 L352 584" stroke="#a06a42" stroke-width="2.4" opacity="0.5"/>`,
  );
  // record sleeves leaning against console
  s.add(
    `<g transform="translate(58 648)">` +
      `<g transform="rotate(-14)"><rect x="-42" y="-66" width="80" height="80" rx="4" fill="#e07a6a"/><circle cx="-2" cy="-26" r="25" fill="#2c2a38"/><circle cx="-2" cy="-26" r="9" fill="#f2c26a"/><circle cx="-2" cy="-26" r="2.6" fill="#2c2a38"/><rect x="-36" y="-60" width="68" height="10" rx="3" fill="#fff1da" opacity="0.6"/></g>` +
      `<g transform="translate(16 4) rotate(4)"><rect x="-38" y="-62" width="76" height="76" rx="4" fill="#f2c26a"/><circle cx="0" cy="-24" r="23" fill="#3d6f74"/><circle cx="0" cy="-24" r="8" fill="#fff1da"/><circle cx="0" cy="-24" r="2.4" fill="#3d6f74"/><path d="M-30 -52 L30 -52" stroke="#b56a3a" stroke-width="5" opacity="0.6"/></g>` +
      `</g>`,
  );

  // record player
  const lidG = s.linAt(
    [
      [0, "#9a5a34"],
      [0.5, "#7a4226"],
      [1, "#512a19"],
    ],
    92,
    330,
    92,
    474,
  );
  s.add(
    `<ellipse cx="214" cy="544" rx="132" ry="8" fill="#22100a" opacity="0.45"/>`,
    // lid
    `<rect x="90" y="330" width="240" height="146" rx="16" fill="${lidG}"/>`,
    `<rect x="104" y="344" width="212" height="118" rx="10" fill="#5e3250" opacity="0.85"/>`,
    `<rect x="104" y="344" width="212" height="118" rx="10" fill="none" stroke="#3a1e1c" stroke-width="3"/>`,
    `<ellipse cx="210" cy="372" rx="40" ry="12" fill="none" stroke="#f2c98a" stroke-width="3" opacity="0.65"/>`,
    heart(210, 372, 7, "#f2c98a", 'opacity="0.8"'),
    // speaker grille
    `<g fill="#f2c98a" opacity="0.3">` +
      [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${124 + i * 30}" y="396" width="10" height="50" rx="4"/>`).join("") +
      `</g>`,
    `<rect x="90" y="330" width="240" height="146" rx="16" fill="none" stroke="#3c2016" stroke-width="4"/>`,
    // base top
    `<path d="M92 490 L336 490 L356 462 L112 462 Z" fill="#b06a3c"/>`,
    `<path d="M92 490 L336 490 L336 500 L92 500 Z" fill="#6b3a22"/>`,
    // base front
    `<rect x="86" y="496" width="254" height="56" rx="10" fill="${s.linAt([[0, "#834a2a"], [0.5, "#66361f"], [1, "#42200f"]], 86, 496, 86, 552)}"/>`,
    `<rect x="86" y="496" width="254" height="8" rx="4" fill="#b9794a"/>`,
    `<rect x="98" y="514" width="118" height="8" rx="4" fill="#42200f" opacity="0.75"/>`,
    `<rect x="98" y="514" width="118" height="8" rx="4" fill="none" stroke="#c08a4a" stroke-width="1.6" opacity="0.7"/>`,
    `<circle cx="300" cy="524" r="7" fill="#e0b06a"/><circle cx="324" cy="524" r="7" fill="#e0b06a"/>`,
    `<circle cx="300" cy="524" r="3" fill="#7a4a2a"/><circle cx="324" cy="524" r="3" fill="#7a4a2a"/>`,
    dot(112, 538, 4.5, "#ffd98a"),
    // platter / vinyl
    `<ellipse cx="214" cy="470" rx="88" ry="27" fill="#16141c"/>`,
    `<ellipse cx="214" cy="466" rx="88" ry="27" fill="#23202c"/>`,
    `<ellipse cx="214" cy="466" rx="70" ry="21" fill="none" stroke="#4a4658" stroke-width="2" opacity="0.8"/>`,
    `<ellipse cx="214" cy="466" rx="52" ry="15.5" fill="none" stroke="#4a4658" stroke-width="1.8" opacity="0.65"/>`,
    `<ellipse cx="214" cy="466" rx="34" ry="10" fill="none" stroke="#5a566a" stroke-width="1.6" opacity="0.6"/>`,
    `<path d="M140 456 Q170 442 214 440" fill="none" stroke="#8f8aa8" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`,
    `<ellipse cx="214" cy="466" rx="23" ry="8" fill="#e88a5a"/>`,
    `<ellipse cx="214" cy="466" rx="23" ry="8" fill="none" stroke="#ffd9a0" stroke-width="1.8" opacity="0.75"/>`,
    `<circle cx="214" cy="466" r="3" fill="#fff3d0"/>`,
    `<path d="M232 462 L248 466 M226 470 L236 474" stroke="#ffd9a0" stroke-width="2" opacity="0.7"/>`,
    // tonearm
    `<circle cx="318" cy="454" r="10" fill="#c9d2da"/><circle cx="318" cy="454" r="5" fill="#7a8490"/>`,
    `<path d="M318 454 L262 476" stroke="#d9e0e8" stroke-width="6" stroke-linecap="round"/>`,
    `<rect x="250" y="472" width="22" height="12" rx="3" fill="#8a94a0" transform="rotate(18 261 478)"/>`,
    `<circle cx="332" cy="448" r="8" fill="#9aa4b0"/>`,
  );

  // spinning accent arcs
  s.add(
    strokePath("M148 422 Q120 436 128 462", "#ffe1a8", 3.5, 'opacity="0.6"'),
    strokePath("M286 422 Q304 430 308 448", "#ffe1a8", 3.5, 'opacity="0.55"'),
    sparkle(132, 410, 8, "#ffe6b0", 0.8, 12),
    sparkle(300, 404, 6, "#ffe6b0", 0.7, 20),
  );

  // floor lamp
  s.add(
    `<ellipse cx="516" cy="700" rx="50" ry="13" fill="#140b0a" opacity="0.5"/>`,
    `<ellipse cx="516" cy="696" rx="44" ry="11" fill="#b98a4a"/>`,
    `<ellipse cx="516" cy="692" rx="36" ry="8" fill="#e0b06a"/>`,
    `<rect x="512" y="388" width="8" height="306" fill="${s.linAt([[0, "#f2c98a"], [1, "#8a5a2a"]], 512, 388, 520, 388)}"/>`,
    s.halo(516, 356, 220, "#ffcf7a", 0.62, 0.35),
    `<path d="M448 286 L584 286 L556 390 L476 390 Z" fill="${s.linAt([[0, "#ffe6b0"], [0.45, "#f7b877"], [1, "#e07a5a"]], 516, 286, 516, 390)}"/>`,
    `<path d="M448 286 L584 286 L578 306 L454 306 Z" fill="#fff1cf" opacity="0.55"/>`,
    `<ellipse cx="516" cy="390" rx="40" ry="8" fill="#fff3c8"/>`,
    `<ellipse cx="516" cy="392" rx="14" ry="11" fill="#fffbe8" filter="${s.glow(8, 2)}"/>`,
    `<path d="M522 392 L526 452" stroke="#e0b06a" stroke-width="2.4"/><circle cx="526" cy="456" r="4.5" fill="#e0b06a"/>`,
    `<path d="M452 286 Q516 276 580 286" fill="none" stroke="#c96a4a" stroke-width="4" opacity="0.5"/>`,
  );
  // light pool on rug/floor from lamp
  s.add(`<ellipse cx="470" cy="740" rx="180" ry="58" fill="#ffcf7a" opacity="0.12" filter="${s.blur(10)}"/>`);

  // oval rug
  s.add(
    `<ellipse cx="320" cy="726" rx="298" ry="86" fill="#7a2f3c"/>`,
    `<ellipse cx="320" cy="724" rx="280" ry="79" fill="#a84a55"/>`,
    `<ellipse cx="320" cy="724" rx="240" ry="65" fill="none" stroke="#f2c9a0" stroke-width="5" opacity="0.75"/>`,
    `<ellipse cx="320" cy="724" rx="196" ry="52" fill="#c97f6e"/>`,
    `<ellipse cx="320" cy="724" rx="150" ry="38" fill="none" stroke="#f7dcb4" stroke-width="4" opacity="0.7"/>`,
    `<ellipse cx="320" cy="724" rx="104" ry="25" fill="#e0a878"/>`,
  );
  for (let i = 0; i < 18; i++) {
    const a = Math.PI * 0.08 + (i / 17) * Math.PI * 0.84;
    const fx = 22 - (i < 9 ? 2 : 4) + Math.cos(a) * 2;
    const fy = 724 + Math.sin(a) * 78;
    s.add(`<path d="M${f(22 - (i < 9 ? 0 : 0))} ${f(fy - 8)} L${f(4)} ${f(fy)}" stroke="#f2c9a0" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`);
    s.add(`<path d="M598 ${f(fy - 8)} L616 ${f(fy)}" stroke="#f2c9a0" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`);
  }

  // dog listening
  const dogBody = s.linAt(
    [
      [0, "#f2cc98"],
      [0.55, "#dca86c"],
      [1, "#b97c48"],
    ],
    368,
    590,
    508,
    740,
  );
  s.add(
    `<ellipse cx="436" cy="762" rx="104" ry="17" fill="#2a1510" opacity="0.45"/>`,
    // tail
    `<path d="M486 704 C548 694 574 644 540 606 C558 646 538 676 484 678 Z" fill="#c98d56"/>`,
    `<path d="M542 622 C550 638 546 652 536 664" fill="none" stroke="#f6e2c2" stroke-width="12" stroke-linecap="round" opacity="0.7"/>`,
    // body
    `<path d="M362 746 C346 694 350 624 388 596 C430 574 494 600 502 662 C508 704 496 740 490 750 L368 750 Z" fill="${dogBody}"/>`,
    `<ellipse cx="468" cy="702" rx="46" ry="54" fill="#c48a56"/>`,
    `<ellipse cx="470" cy="700" rx="26" ry="34" fill="#b37644" opacity="0.55"/>`,
    // chest fluff
    `<ellipse cx="404" cy="680" rx="38" ry="60" fill="#fbe8c8"/>`,
    `<path d="M372 662 Q380 672 388 660 Q396 672 406 658 Q416 672 426 662" fill="none" stroke="#e8c79a" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
    // front legs
    `<rect x="382" y="680" width="24" height="70" rx="11" fill="#f6ddb8"/>`,
    `<rect x="420" y="674" width="24" height="76" rx="11" fill="#f2d2a4"/>`,
    `<ellipse cx="394" cy="752" rx="23" ry="12" fill="#fff0d4"/>`,
    `<ellipse cx="432" cy="750" rx="23" ry="12" fill="#fff0d4"/>`,
    `<path d="M384 748 L386 760 M394 746 L395 760 M404 748 L402 758 M422 746 L424 760 M432 744 L433 760 M442 746 L440 758" stroke="#b98a5c" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>`,
    // collar
    `<path d="M366 600 Q398 622 432 598" fill="none" stroke="#3f8a86" stroke-width="13" stroke-linecap="round"/>`,
    `<circle cx="402" cy="620" r="9" fill="#ffd27a"/><circle cx="402" cy="620" r="4" fill="#e0a64a"/>`,
  );
  // dog head, tilted
  s.add(
    `<g transform="translate(396 562) rotate(-15)">` +
      // floppy ear (left)
      `<path d="M-28 -26 C-62 -30 -84 8 -74 44 C-70 58 -52 58 -46 44 C-42 28 -40 10 -28 2 Z" fill="#9c6238"/>` +
      `<path d="M-64 24 C-62 40 -52 48 -46 42" fill="none" stroke="#c98d5a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      // perked ear (right)
      `<path d="M22 -32 C34 -78 64 -74 62 -36 C60 -18 46 -10 38 -14 Z" fill="#a66a3c"/>` +
      `<path d="M33 -35 C40 -61 53 -56 52 -37 Z" fill="#e8b29a"/>` +
      // head
      `<ellipse cx="0" cy="0" rx="51" ry="45" fill="${s.linAt([[0, "#f6d2a0"], [0.6, "#e6b278"], [1, "#c98d58"]], -40, -40, 40, 40)}"/>` +
      `<ellipse cx="-16" cy="-6" rx="21" ry="18" fill="#b97a48" opacity="0.8"/>` +
      // forehead tuft
      `<path d="M-6 -36 Q2 -48 10 -36 Q4 -40 0 -32 Q-4 -40 -6 -36 Z" fill="#f6d2a0"/>` +
      // eye
      `<circle cx="-17" cy="-4" r="8" fill="#2c211b"/>` +
      `<circle cx="-19.6" cy="-7" r="2.8" fill="#fff"/>` +
      `<circle cx="-14" cy="0" r="1.4" fill="#6b4a32"/>` +
      `<path d="M-30 -16 Q-18 -24 -6 -17" fill="none" stroke="#7a4c2c" stroke-width="3.6" stroke-linecap="round"/>` +
      // muzzle
      `<ellipse cx="-37" cy="14" rx="27" ry="20" fill="#fff0d8"/>` +
      `<path d="M-58 3 Q-66 8 -60 16 Q-56 20 -50 16 Q-56 12 -52 6 Z" fill="#3a2822"/>` +
      `<path d="M-58 16 Q-50 26 -40 18" fill="none" stroke="#6a4534" stroke-width="2.8" stroke-linecap="round"/>` +
      `<path d="M-46 18 Q-41 24 -36 20" fill="none" stroke="#e88a7a" stroke-width="3.4" stroke-linecap="round"/>` +
      // eyebrow & blush
      `<path d="M-32 -20 Q-20 -26 -8 -20" fill="none" stroke="#7a4c2c" stroke-width="3.4" stroke-linecap="round"/>` +
      `<ellipse cx="8" cy="10" rx="12" ry="7" fill="#f08f7a" opacity="0.45"/>` +
      dot(-52, 10, 1.6, "#b98a6a"), dot(-54, 14, 1.6, "#b98a6a"), dot(-50, 17, 1.6, "#b98a6a") +
      `</g>`,
  );

  // musical notes & sound ribbon
  s.add(
    strokePath("M242 420 C300 356 392 336 448 284", "#ffe0a0", 4, 'stroke-dasharray="3 12" opacity="0.55"'),
    s.halo(278, 392, 34, "#ffd98a", 0.5, 0.4),
    note(278, 392, 1.15, "#ffe6a8", { type: "eighth", rot: -10 }),
    s.halo(334, 348, 36, "#ffd98a", 0.5, 0.4),
    note(334, 350, 1.3, "#ffcf8a", { type: "beamed", rot: 6 }),
    s.halo(398, 298, 32, "#ffb4a2", 0.45, 0.4),
    note(398, 300, 1.05, "#ffb4a2", { type: "eighth", rot: -14 }),
    s.halo(454, 354, 30, "#a8e0d8", 0.45, 0.4),
    note(454, 356, 0.95, "#a8e0d8", { type: "single", rot: 12 }),
    s.halo(300, 270, 28, "#ffe6a8", 0.4, 0.4),
    note(300, 272, 0.85, "#ffe6a8", { type: "single", rot: -8 }),
    s.halo(492, 208, 30, "#ffe6a8", 0.42, 0.4),
    note(492, 210, 1.0, "#ffe6a8", { type: "eighth", rot: 10 }),
    sparkle(360, 268, 8, "#fff3d0", 0.8, 12),
    sparkle(430, 230, 6, "#ffe6b0", 0.75, 30),
    sparkle(250, 318, 6, "#ffd9a0", 0.7, 0),
    sparkle(548, 240, 5, "#fff3d0", 0.7, 15),
  );

  // cozy foreground: yarn basket bottom-left
  s.add(
    `<ellipse cx="72" cy="792" rx="80" ry="14" fill="#100908" opacity="0.55"/>`,
    `<path d="M8 726 L136 726 L124 790 Q72 802 20 790 Z" fill="${s.linAt([[0, "#c98a56"], [1, "#7a4a2a"]], 8, 726, 136, 792)}"/>`,
    `<ellipse cx="72" cy="726" rx="64" ry="13" fill="#8a5a36"/>`,
    `<ellipse cx="72" cy="726" rx="56" ry="10" fill="#5e3822"/>`,
    `<path d="M22 744 L122 744 M26 762 L118 762 M34 778 L112 778" stroke="#6b3f24" stroke-width="3" opacity="0.6"/>`,
    `<circle cx="52" cy="716" r="24" fill="#e07a6a"/><path d="M36 708 Q52 722 68 706 M38 724 Q54 730 66 718" fill="none" stroke="#f7b0a0" stroke-width="3" opacity="0.7"/>`,
    `<circle cx="88" cy="712" r="20" fill="#6fa9a2"/><path d="M74 706 Q88 718 102 704 M76 720 Q90 724 100 714" fill="none" stroke="#b2ddd4" stroke-width="3" opacity="0.7"/>`,
    `<path d="M86 700 L118 664 M94 704 L126 670" stroke="#d9b98a" stroke-width="4" stroke-linecap="round"/>`,
    `<circle cx="120" cy="662" r="4" fill="#e8c79a"/>`,
    `<path d="M48 720 C20 704 4 728 24 752" fill="none" stroke="#e07a6a" stroke-width="5" stroke-linecap="round"/>`,
  );

  s.vignette(0.34, "#081018");
}

/* ================================================================== */
/* 179 — The Autumn Porch                                              */
/* ================================================================== */

export function card179(s: Scene): void {
  const sky = s.lin([
    [0, "#8fc9c4"],
    [0.35, "#cfe0c4"],
    [0.62, "#f6ddb0"],
    [0.85, "#f4b274"],
    [1, "#e99a5c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // sun & halo
  s.add(s.halo(468, 250, 240, "#fff2c2", 0.8, 0.32));
  s.add(`<circle cx="468" cy="250" r="46" fill="#fff6d4"/>`);
  s.add(cloud(150, 112, 104, "#ffffff", 0.35), cloud(420, 168, 84, "#fff3dc", 0.4), cloud(544, 86, 70, "#ffffff", 0.3));

  // distant autumn hills & trees
  s.add(ridge([[280, 420], [360, 386], [450, 404], [530, 372], [600, 390]], "#bf7a55", 620, { opacity: 0.85 }));
  s.add(ridge([[280, 470], [370, 430], [470, 452], [540, 420], [600, 438]], "#9c5840", 700, { opacity: 0.9 }));
  s.add(
    roundTree(374, 492, 76, 66, "#6b3a28", "#c96a3a", "#e8a04a", "#f2c25a"),
    roundTree(486, 504, 96, 80, "#5a3024", "#b55632", "#e08a42", "#f4c45e"),
    roundTree(586, 512, 112, 88, "#4f2c22", "#a8482e", "#d97a3a", "#f2b04a"),
    roundTree(320, 516, 54, 48, "#6b3a28", "#d98a3a", "#f2c25a"),
  );
  s.add(foliageCluster(424, 470, 36, ["#d97a3a", "#e8a84a", "#b55632"], 1791, 8));
  s.add(foliageCluster(556, 452, 38, ["#c96a3a", "#e8a84a", "#9c4a30"], 1792, 8));
  // distant fence & barn roof
  s.add(
    `<path d="M518 448 L562 426 L606 448 Z" fill="#8a4a38" opacity="0.85"/>`,
    `<rect x="540" y="446" width="40" height="24" fill="#a85e42" opacity="0.85"/>`,
    `<g fill="#f2e0c0" opacity="0.65">` +
      [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${300 + i * 36}" y="520" width="8" height="40" rx="3"/>`).join("") +
      `</g>`,
    `<rect x="296" y="530" width="310" height="6" fill="#f2e0c0" opacity="0.6"/>`,
  );
  // soft ground meadow behind railing
  s.add(ridge([[280, 548], [370, 530], [470, 544], [600, 524]], "#7a8a4a", 700, { opacity: 0.85 }));

  // house wall (left)
  const siding = s.linAt(
    [
      [0, "#f6e2be"],
      [0.55, "#ecd0a2"],
      [1, "#cfa878"],
    ],
    0,
    40,
    290,
    640,
  );
  s.add(`<path d="M0 0 L292 0 L292 640 L0 640 Z" fill="${siding}"/>`);
  for (let sy = 58; sy < 640; sy += 28) {
    s.add(`<path d="M0 ${sy} L292 ${sy}" stroke="#c09a6c" stroke-width="3" opacity="0.45"/>`);
  }
  // warm light spill on wall
  s.add(`<path d="M0 360 L290 310 L290 470 L0 560 Z" fill="#ffe3a8" opacity="0.16"/>`);
  // corner trim
  s.add(
    `<rect x="278" y="0" width="16" height="640" fill="#3f7b76"/>`,
    `<rect x="278" y="0" width="5" height="640" fill="#8fc0b6" opacity="0.6"/>`,
    `<rect x="256" y="0" width="10" height="640" fill="#d9b988" opacity="0.5"/>`,
  );
  // roof beam
  s.add(
    `<path d="M0 0 L420 0 L420 26 L392 46 L0 46 Z" fill="${s.linAt([[0, "#6b3d2c"], [1, "#3d2118"]], 0, 0, 0, 46)}"/>`,
    `<rect x="0" y="42" width="396" height="10" fill="#2c1712"/>`,
    `<path d="M0 36 L392 36" stroke="#b9794a" stroke-width="4" opacity="0.55"/>`,
    `<path d="M60 46 L60 640" stroke="#c9a070" stroke-width="3" opacity="0.4"/>`,
  );

  // window
  s.add(
    s.halo(132, 240, 160, "#ffd98a", 0.45, 0.4),
    `<rect x="48" y="126" width="168" height="228" rx="10" fill="#3f7b76"/>`,
    `<rect x="62" y="140" width="140" height="200" rx="5" fill="${s.linAt([[0, "#fff2c4"], [0.5, "#ffd588"], [1, "#f2a95a"]], 62, 140, 62, 340)}"/>`,
    `<path d="M62 140 L96 140 Q82 190 62 202 Z" fill="#e07a6a" opacity="0.75"/>`,
    `<path d="M202 140 L168 140 Q182 190 202 202 Z" fill="#e07a6a" opacity="0.75"/>`,
    `<path d="M62 236 L202 236 M132 140 L132 340" stroke="#3f7b76" stroke-width="8"/>`,
    `<rect x="48" y="126" width="168" height="228" rx="10" fill="none" stroke="#2c5f5c" stroke-width="4"/>`,
    `<path d="M70 330 Q100 306 132 318 Q166 302 194 322" fill="none" stroke="#d98a4a" stroke-width="4" opacity="0.5"/>`,
    // flower box
    `<rect x="52" y="348" width="160" height="26" rx="5" fill="#7a4a2e"/>`,
    `<rect x="52" y="348" width="160" height="6" rx="3" fill="#b9794a"/>`,
    foliageCluster(88, 344, 24, ["#4f8a5a", "#6aa46a", "#3f7550"], 1793, 7),
    foliageCluster(176, 344, 24, ["#4f8a5a", "#6aa46a", "#3f7550"], 1794, 7),
    flowerHead(78, 338, 15, "#f2a04a", "#8a3a22", 7, 10),
    flowerHead(108, 330, 13, "#fff0d0", "#e8a03a", 7, 0),
    flowerHead(136, 340, 15, "#e07a4a", "#ffd27a", 7, 15),
    flowerHead(164, 330, 13, "#f4c25a", "#8a3a22", 7, 5),
    flowerHead(192, 340, 14, "#fff0d0", "#e8a03a", 6, 10),
  );

  // wreath on siding
  s.add(
    `<circle cx="150" cy="470" r="42" fill="none" stroke="#7a5a34" stroke-width="12"/>`,
    `<circle cx="150" cy="470" r="42" fill="none" stroke="#a07a44" stroke-width="5" opacity="0.6"/>`,
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
      const a = (i / 12) * Math.PI * 2;
      const lx = 150 + Math.cos(a) * 44;
      const ly = 470 + Math.sin(a) * 44;
      const cols = ["#e08a3a", "#c95a32", "#f2b84a", "#9c4a30"];
      return `<ellipse cx="${f(lx)}" cy="${f(ly)}" rx="12" ry="7" fill="${cols[i % 4]}" transform="rotate(${f((i / 12) * 360 + 20)} ${f(lx)} ${f(ly)})"/>`;
    }),
    dot(136, 448, 4.5, "#c9482e"), dot(164, 450, 4.5, "#c9482e"), dot(176, 486, 4.5, "#c9482e"), dot(124, 490, 4.5, "#c9482e"),
    `<path d="M136 510 L150 500 L164 510 L158 524 L142 524 Z" fill="#3f7b76"/><circle cx="150" cy="508" r="5" fill="#8fc0b6"/>`,
  );

  // hanging lantern from beam
  s.add(
    `<path d="M346 46 L346 78" stroke="#2c1712" stroke-width="4"/>`,
    s.halo(346, 112, 100, "#ffd58a", 0.65, 0.35),
    `<path d="M326 96 L366 96 L358 78 L334 78 Z" fill="#4a2a1e"/>`,
    `<rect x="330" y="96" width="32" height="58" rx="6" fill="${s.linAt([[0, "#fff2c0"], [0.5, "#ffc46a"], [1, "#e88a4a"]], 346, 96, 346, 154)}"/>`,
    `<rect x="330" y="96" width="32" height="58" rx="6" fill="none" stroke="#4a2a1e" stroke-width="4"/>`,
    `<path d="M346 100 L346 150 M332 114 L360 114 M332 136 L360 136" stroke="#8a4a2a" stroke-width="2.4" opacity="0.7"/>`,
    `<rect x="328" y="152" width="36" height="10" rx="4" fill="#4a2a1e"/>`,
    `<ellipse cx="346" cy="128" rx="7" ry="14" fill="#fff8dc" filter="${s.glow(6, 2)}"/>`,
  );

  // railing (right of house)
  s.add(
    `<rect x="292" y="462" width="316" height="13" rx="4" fill="#f2e2c6"/>`,
    `<rect x="292" y="462" width="316" height="4" rx="2" fill="#fff6e6" opacity="0.8"/>`,
    `<rect x="292" y="498" width="316" height="8" fill="#c9b594"/>`,
    `<rect x="292" y="546" width="316" height="12" rx="4" fill="#e2ceac"/>`,
  );
  for (let rx = 314; rx < 600; rx += 36) {
    s.add(
      `<rect x="${rx}" y="474" width="9" height="74" rx="4" fill="#eddcbe"/>`,
      `<rect x="${rx}" y="474" width="3" height="74" fill="#fff6e6" opacity="0.7"/>`,
      `<rect x="${rx + 6}" y="474" width="3" height="74" fill="#b9a584" opacity="0.6"/>`,
    );
  }
  // newel post
  s.add(
    `<rect x="278" y="444" width="28" height="206" rx="6" fill="#ead8b8"/>`,
    `<rect x="278" y="444" width="8" height="206" fill="#fff6e6" opacity="0.7"/>`,
    `<rect x="272" y="438" width="40" height="14" rx="5" fill="#d9c4a0"/>`,
    `<circle cx="292" cy="426" r="15" fill="#f2e2c6"/><circle cx="286" cy="420" r="6" fill="#fff6e6" opacity="0.7"/>`,
    `<rect x="278" y="632" width="28" height="14" rx="4" fill="#cdb894"/>`,
  );

  // deck floor
  s.add(
    `<rect x="0" y="628" width="600" height="172" fill="${s.linAt([[0, "#a5633e"], [0.45, "#8a4f32"], [1, "#633724"]], 0, 628, 0, 800)}"/>`,
    `<rect x="0" y="628" width="600" height="12" fill="#3f2418" opacity="0.5"/>`,
    `<path d="M0 672 L600 668 M0 718 L600 712 M0 768 L600 760" stroke="#4e2a1c" stroke-width="3" opacity="0.55"/>`,
    `<path d="M120 640 L80 800 M310 640 L300 800 M500 640 L540 800" stroke="#4e2a1c" stroke-width="2.6" opacity="0.4"/>`,
    `<path d="M180 690 L330 690 M420 734 L560 734 M40 746 L190 746" stroke="#d99a68" stroke-width="2.4" opacity="0.3"/>`,
  );
  // long warm sunlit patch & shadows
  s.add(
    `<path d="M300 640 L600 640 L600 720 L240 700 Z" fill="#ffd28a" opacity="0.2"/>`,
    `<ellipse cx="352" cy="716" rx="150" ry="24" fill="#2e160e" opacity="0.32"/>`,
  );

  // rocking chair
  const woodG = s.linAt(
    [
      [0, "#b9794a"],
      [0.5, "#8f5934"],
      [1, "#5e3720"],
    ],
    280,
    390,
    440,
    710,
  );
  const woodD = "#5e3720";
  s.add(
    `<g transform="translate(352 0)">` +
      // rockers
      `<path d="M-132 692 Q-14 742 116 686" fill="none" stroke="${woodD}" stroke-width="13" stroke-linecap="round"/>`,
      `<path d="M-124 688 Q-14 733 104 684" fill="none" stroke="#c08a5a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
      `<path d="M-82 724 Q40 766 162 712" fill="none" stroke="${woodD}" stroke-width="11" stroke-linecap="round" opacity="0.85"/>`,
      // back posts & spindles
      `<path d="M44 596 C44 530 50 460 58 392" fill="none" stroke="${woodG}" stroke-width="13" stroke-linecap="round"/>`,
      `<path d="M104 600 C108 534 116 466 126 400" fill="none" stroke="${woodG}" stroke-width="13" stroke-linecap="round"/>`,
      `<path d="M50 392 Q90 370 132 398" fill="none" stroke="${woodG}" stroke-width="14" stroke-linecap="round"/>`,
      `<path d="M52 390 Q90 372 130 396" fill="none" stroke="#d9a674" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`,
      `<circle cx="50" cy="392" r="8" fill="${woodG}"/><circle cx="132" cy="398" r="8" fill="${woodG}"/>`,
      ...[0, 1, 2, 3, 4].map((i) => {
        const t = i / 4;
        const x1 = 60 + t * 38;
        const y1 = 584 - t * 6;
        const x2 = 66 + t * 54;
        const y2 = 412 + t * 8;
        return `<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="#7a4a2c" stroke-width="6" stroke-linecap="round"/>`;
      }).join("") +
      // legs
      `<path d="M-64 600 L-68 692 M-26 606 L-28 704 M86 602 L98 692 M56 598 L64 688" stroke="${woodG}" stroke-width="11" stroke-linecap="round"/>`,
      // seat
      `<path d="M-88 586 Q-30 572 54 584 L112 600 Q66 618 -34 612 Q-80 606 -88 586 Z" fill="${woodG}"/>`,
      // armrest
      `<path d="M46 486 Q0 472 -70 492" fill="none" stroke="${woodG}" stroke-width="12" stroke-linecap="round"/>`,
      `<path d="M48 484 Q0 471 -68 490" fill="none" stroke="#d9a674" stroke-width="3.6" stroke-linecap="round" opacity="0.6"/>`,
      `<path d="M-62 496 C-64 530 -68 566 -66 600" fill="none" stroke="${woodG}" stroke-width="10" stroke-linecap="round"/>`,
      `<circle cx="-62" cy="496" r="8" fill="${woodG}"/>`,
      // plaid cushion
      `<path d="M-92 580 Q-34 556 56 570 Q66 594 -20 604 Q-86 602 -92 580 Z" fill="#d97a6e"/>`,
      `<path d="M-84 574 Q-34 556 50 568 M-84 586 Q-30 570 54 582" fill="none" stroke="#f7e0c0" stroke-width="4" opacity="0.65"/>`,
      `<path d="M-40 562 L-42 598 M8 562 L10 600" stroke="#4f8f8a" stroke-width="4" opacity="0.6"/>`,
      // throw over armrest
      `<path d="M-66 490 C-98 508 -108 562 -98 618 L-56 610 C-66 562 -58 520 -34 502 Z" fill="#4f8f8a"/>`,
      `<path d="M-92 520 Q-70 516 -48 522 M-100 554 Q-76 550 -54 556 M-102 584 Q-78 580 -56 588" fill="none" stroke="#f7e0c0" stroke-width="4" opacity="0.7"/>`,
      `<path d="M-98 618 L-92 632 M-86 616 L-82 630 M-74 614 L-70 628 M-62 612 L-60 624" stroke="#f7e0c0" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`,
      // sleeping cat
      `<ellipse cx="-10" cy="556" rx="56" ry="38" fill="${s.linAt([[0, "#f4ad62"], [0.6, "#e08a44"], [1, "#b96a34"]], -60, 520, 40, 594)}"/>`,
      `<path d="M-52 536 Q-36 546 -22 538 M-58 556 Q-42 566 -26 558 M-48 576 Q-32 584 -18 576" fill="none" stroke="#b9662e" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`,
      `<path d="M-56 572 C-34 594 28 598 46 572 C54 586 34 600 -6 600 C-40 600 -62 590 -56 572 Z" fill="#e08a44"/>`,
      `<path d="M-52 586 Q-16 600 22 592" fill="none" stroke="#f7c68a" stroke-width="11" stroke-linecap="round"/>`,
      `<path d="M-42 587 L-38 597 M-26 592 L-24 600 M-8 594 L-8 601" stroke="#a85a28" stroke-width="4" stroke-linecap="round"/>`,
      // cat head
      `<path d="M8 534 L14 510 L32 526 Z" fill="#e8944a"/><path d="M15 531 L18 518 L27 526 Z" fill="#f4b0a0"/>`,
      `<path d="M42 526 L58 512 L60 536 Z" fill="#e8944a"/><path d="M47 526 L56 518 L57 530 Z" fill="#f4b0a0"/>`,
      `<circle cx="34" cy="544" r="27" fill="#f0a35c"/>`,
      `<path d="M22 528 Q28 534 34 528 Q40 534 46 528" fill="none" stroke="#b9662e" stroke-width="3.6" stroke-linecap="round"/>`,
      `<ellipse cx="23" cy="546" rx="5" ry="4" fill="none" stroke="#5e3720" stroke-width="2.6" stroke-linecap="round"/>`,
      `<ellipse cx="45" cy="546" rx="5" ry="4" fill="none" stroke="#5e3720" stroke-width="2.6" stroke-linecap="round"/>`,
      `<ellipse cx="34" cy="558" rx="13" ry="9" fill="#fff0d8"/>`,
      `<path d="M31 553 Q34 551 37 553 Q36 557 34 558 Q32 557 31 553 Z" fill="#d97a6a"/>`,
      `<path d="M34 558 Q30 562 27 559 M34 558 Q38 562 41 559" fill="none" stroke="#7a4c38" stroke-width="2" stroke-linecap="round"/>`,
      `<g stroke="#fff8ea" stroke-width="1.6" stroke-linecap="round" opacity="0.9"><path d="M22 556 L4 552 M22 560 L2 562 M24 563 L8 570 M46 556 L64 552 M46 560 L66 562 M44 563 L60 570"/></g>`,
      `<ellipse cx="16" cy="560" rx="8" ry="6" fill="#fff0d8"/><ellipse cx="52" cy="562" rx="8" ry="6" fill="#fff0d8"/>`,
      `</g>`,
  );

  // side table with cider
  s.add(
    `<ellipse cx="180" cy="700" rx="56" ry="10" fill="#2e160e" opacity="0.35"/>`,
    `<path d="M168 600 L152 690 M192 600 L206 690 M180 600 L180 700" stroke="#6b4126" stroke-width="9" stroke-linecap="round"/>`,
    `<ellipse cx="180" cy="568" rx="60" ry="15" fill="#a86a40"/>`,
    `<ellipse cx="180" cy="563" rx="60" ry="15" fill="#d9a06a"/>`,
    `<ellipse cx="180" cy="563" rx="60" ry="15" fill="none" stroke="#a86a40" stroke-width="3"/>`,
    // mug of cider
    s.halo(174, 540, 48, "#ffe0b0", 0.45, 0.4),
    `<ellipse cx="174" cy="566" rx="26" ry="6" fill="#4a2818" opacity="0.35"/>`,
    `<path d="M192 540 Q214 540 210 554 Q207 562 190 560" fill="none" stroke="#f0d2a8" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M150 520 L198 520 L194 562 Q174 570 154 562 Z" fill="#fff0d6"/>`,
    `<path d="M150 520 L198 520 L197 530 L151 530 Z" fill="#e07a5a"/>`,
    `<path d="M154 548 L194 548 L194 562 Q174 570 154 562 Z" fill="#d97a4a"/>`,
    leaf(174, 546, 22, -90, "#e8a04a", "#fff0c0"),
    `<ellipse cx="174" cy="520" rx="24" ry="7" fill="#b8642e"/>`,
    `<ellipse cx="174" cy="520" rx="20" ry="5" fill="#d98a4a"/>`,
    `<path d="M184 518 L198 494" stroke="#6b3a22" stroke-width="5" stroke-linecap="round"/>`,
    steam(168, 504, 62, "#fff6e8", 0.6, 4.5, 1795),
  );

  // pumpkins
  s.add(
    pumpkin(106, 746, 180, 126, "#e8893a", "#c9652a", "#f6b05e", "#6b4a2a"),
    pumpkin(528, 734, 124, 94, "#f2d8a8", "#d9b47e", "#fff0d0", "#5f8a5a"),
    pumpkin(268, 766, 76, 58, "#e0763a", "#bf5628", "#f2a05a", "#6b4a2a"),
    // curly vines
    strokePath("M186 690 C212 676 224 690 214 702 C206 710 196 702 202 696", "#6b8a3a", 4),
    strokePath("M470 700 C492 684 510 694 504 708", "#6b8a3a", 4),
    leaf(58, 706, 40, -154, "#6b8a3a", "#a8b86a"),
    leaf(150, 678, 44, -30, "#c96a2e", "#f2b05a"),
    leaf(560, 696, 38, -160, "#8a8a3a", "#c9c07a"),
  );

  // scattered & falling maple leaves
  for (const [lx, ly, ls, lr, lc, lo] of [
    [62, 240, 1.0, 24, "#e07a36", 0.95],
    [230, 150, 0.85, -30, "#d95a2e", 0.9],
    [318, 220, 0.7, 40, "#f2b04a", 0.9],
    [390, 166, 0.9, -12, "#c94a2e", 0.9],
    [546, 190, 0.8, 32, "#e8903a", 0.9],
    [436, 328, 0.75, -40, "#f2c25a", 0.9],
    [584, 356, 0.7, 15, "#d96a32", 0.85],
    [26, 570, 0.8, -18, "#e08a3a", 0.92],
    [256, 612, 0.7, 28, "#c95a2e", 0.9],
    [556, 610, 0.8, -22, "#f2b04a", 0.92],
    [322, 752, 0.75, 16, "#d96a32", 0.9],
    [470, 786, 0.7, -30, "#f2b04a", 0.9],
    [28, 788, 0.85, 12, "#c95a2e", 0.9],
    [210, 744, 0.65, -8, "#f2c25a", 0.9],
    [586, 760, 0.75, 34, "#e08a3a", 0.9],
  ] as const) {
    s.add(mapleLeaf(lx, ly, ls, lr, lc, "#7a3a1e", lo));
  }
  // light rays & floating dust
  s.add(lightShaft(s, [[470, 250], [600, 210], [600, 560], [330, 470]], "#ffe9b8", 0.18, 12));
  s.add(dust(1796, 18, [360, 300], [540, 520], 70, ["#fff3cc", "#ffe0a0"], { rMin: 1, rMax: 2.6, sparkle: 0.3, oMin: 0.3, oMax: 0.75 }));

  s.vignette(0.26, "#2e140c");
}

/* ================================================================== */
/* 180 — The Mouse House                                               */
/* ================================================================== */

export function card180(s: Scene): void {
  const outer = s.lin([
    [0, "#5a2a2e"],
    [0.45, "#7c3c38"],
    [1, "#3a1a20"],
  ]);
  s.add(`<rect width="600" height="800" fill="${outer}"/>`);
  // soft bokeh in outer room
  for (const [bx, by, br, bc, bo] of [[60, 90, 46, "#ffcf8a", 0.22], [548, 130, 54, "#ffb47a", 0.2], [40, 420, 38, "#ffd9a0", 0.16], [566, 470, 44, "#ffc07a", 0.16], [552, 640, 36, "#ffd9a0", 0.16], [44, 680, 34, "#ffd9a0", 0.14]] as const) {
    s.add(`<circle cx="${bx}" cy="${by}" r="${br}" fill="${bc}" opacity="${bo}" filter="${s.blur(6)}"/>`);
  }
  s.add(scatter(1801, 18, [0, 0, 600, 760], ["#ffe6b8", "#ffd0a0"], 1.4, 3.4, 0.2, 0.55));
  // tabletop the dollhouse sits on
  s.add(
    `<rect x="0" y="758" width="600" height="42" fill="${s.lin([[0, "#b06a3e"], [1, "#6b3a22"]])}"/>`,
    `<rect x="0" y="758" width="600" height="8" fill="#e0a06a"/>`,
    `<path d="M0 780 Q160 772 320 782 Q460 790 600 776" fill="none" stroke="#7a4426" stroke-width="3" opacity="0.5"/>`,
    `<ellipse cx="300" cy="762" rx="268" ry="16" fill="#1e0c0a" opacity="0.5"/>`,
  );

  // dollhouse roof exterior
  s.add(
    `<path d="M300 20 L580 158 L556 178 L300 54 L44 178 L20 158 Z" fill="${s.linAt([[0, "#d9724a"], [0.6, "#a84a38"], [1, "#7a302c"]], 300, 20, 300, 178)}"/>`,
    `<path d="M300 30 L564 162" fill="none" stroke="#f2a06a" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
  );
  // roof shingle scallops
  for (let i = 0; i < 8; i++) {
    const t = (i + 1) / 9;
    const lx = 300 - t * 266;
    const ly = 26 + t * 132;
    const rx = 300 + t * 266;
    s.add(
      `<path d="M${f(lx - 12)} ${f(ly + 12)} Q${f(lx)} ${f(ly + 26)} ${f(lx + 12)} ${f(ly + 12)}" fill="none" stroke="#6b2a28" stroke-width="3.5" opacity="0.65"/>`,
      `<path d="M${f(rx - 12)} ${f(ly + 12)} Q${f(rx)} ${f(ly + 26)} ${f(rx + 12)} ${f(ly + 12)}" fill="none" stroke="#6b2a28" stroke-width="3.5" opacity="0.65"/>`,
    );
  }
  // chimney on roof
  s.add(
    `<rect x="468" y="124" width="30" height="58" fill="#a85a44" transform="rotate(24 483 153)"/>`,
    `<rect x="460" y="114" width="44" height="12" rx="4" fill="#6b2f2c" transform="rotate(24 482 120)"/>`,
  );

  // cutaway interior clip
  const innerClip = s.clipRaw(`<path d="M300 58 L534 176 L534 754 L66 754 L66 176 Z"/>`);
  s.add(
    `<path d="M300 50 L546 172 L546 760 L54 760 L54 172 Z" fill="#c9925a"/>`,
    `<path d="M62 168 L300 48 L538 168 L538 756 L62 756 Z" fill="#f3d7b2"/>`,
  );
  s.add(`<g clip-path="${innerClip}">`);
  // interior wall
  s.add(`<rect x="62" y="54" width="476" height="704" fill="${s.linAt([[0, "#fbe3c2"], [0.45, "#f8d3a8"], [1, "#e8b488"]], 62, 54, 540, 760)}"/>`);
  // loft sloped ceiling shading
  s.add(
    `<path d="M300 58 L534 176 L534 366 L66 366 L66 176 Z" fill="${s.linAt([[0, "#f7d9b4"], [1, "#eabf92"]], 300, 58, 300, 366)}" opacity="0.85"/>`,
    `<path d="M66 176 L300 58 L534 176" fill="none" stroke="#c98a5a" stroke-width="6" opacity="0.7"/>`,
  );
  // wallpaper sprigs on main wall
  for (let gy = 0; gy < 5; gy++) {
    for (let gx = 0; gx < 7; gx++) {
      const px = 96 + gx * 68 + (gy % 2 ? 34 : 0);
      const py = 408 + gy * 58;
      if (px > 520) continue;
      s.add(`<g transform="translate(${px} ${py})" opacity="0.35" fill="#e08a7a"><ellipse cx="-6" cy="-2" rx="6.5" ry="3.2" transform="rotate(-35 -6 -2)"/><ellipse cx="6" cy="-2" rx="6.5" ry="3.2" transform="rotate(35 6 -2)"/><circle cx="0" cy="5" r="3"/><path d="M0 8 L0 18" stroke="#8aa86a" stroke-width="2.4" stroke-linecap="round"/></g>`);
    }
  }

  // loft: round window
  s.add(
    s.halo(300, 232, 120, "#f6e2b8", 0.5, 0.4),
    `<circle cx="300" cy="232" r="48" fill="#8a5434"/>`,
    `<circle cx="300" cy="232" r="40" fill="${s.linAt([[0, "#27325e"], [0.6, "#4d5a92"], [1, "#9a8ab0"]], 300, 192, 300, 272)}"/>`,
    crescent(314, 218, 13, "#fff3c8", 24),
    dot(282, 214, 1.8, "#fff"), dot(294, 246, 1.4, "#fff"), dot(326, 248, 1.6, "#fff"), dot(278, 236, 1.2, "#fff"),
    `<path d="M260 232 L340 232 M300 192 L300 272" stroke="#8a5434" stroke-width="6"/>`,
    `<path d="M252 214 Q232 230 240 274 L224 296 Q254 270 252 214 Z" fill="#e07a6a"/>`,
    `<path d="M348 214 Q368 230 360 274 L376 296 Q346 270 348 214 Z" fill="#e07a6a"/>`,
    `<rect x="222" y="270" width="10" height="18" rx="4" fill="#ffd98a"/>`,
  );
  // loft lamp
  s.add(
    `<path d="M446 172 L446 214" stroke="#6b3a22" stroke-width="3"/>`,
    s.halo(446, 236, 66, "#ffd98a", 0.55, 0.4),
    `<path d="M426 230 Q430 212 446 210 Q462 212 466 230 Z" fill="#e07a6a"/>`,
    `<ellipse cx="446" cy="230" rx="20" ry="6" fill="#ffe9b8"/>`,
    `<circle cx="446" cy="238" r="7" fill="#fff3c0" filter="${s.glow(5, 2)}"/>`,
  );
  // loft floor beam + floor
  s.add(
    `<rect x="66" y="346" width="468" height="22" fill="#6b3d26"/>`,
    `<rect x="66" y="346" width="468" height="6" fill="#b9794a"/>`,
    `<rect x="66" y="360" width="468" height="8" fill="#3f2216" opacity="0.55"/>`,
  );
  // loft bed
  s.add(
    `<ellipse cx="266" cy="348" rx="150" ry="9" fill="#3a1c10" opacity="0.35"/>`,
    `<path d="M126 348 L126 294 Q138 276 152 294 L152 348 Z" fill="#9a5c38"/>`,
    `<path d="M132 348 L132 300 Q140 288 148 300 L148 348 Z" fill="#c98858"/>`,
    `<rect x="136" y="316" width="282" height="16" rx="5" fill="#8a5030"/>`,
    `<rect x="148" y="306" width="258" height="20" rx="8" fill="#fff3e0"/>`,
    // pillow
    `<g transform="rotate(-6 198 300)"><rect x="158" y="278" width="88" height="44" rx="18" fill="#fff8ec"/><path d="M162 292 Q200 300 242 290" fill="none" stroke="#e8d4b8" stroke-width="3" opacity="0.7"/><path d="M164 312 Q200 320 240 310" fill="none" stroke="#e8d4b8" stroke-width="3" opacity="0.65"/></g>`,
    `<rect x="154" y="292" width="10" height="36" rx="5" fill="#f3d7b2" opacity="0.7"/>`,
    // sleeping baby mouse on pillow
    `<circle cx="224" cy="292" r="13" fill="#c9a07a"/><circle cx="214" cy="282" r="7" fill="#c9a07a"/><circle cx="214" cy="282" r="3.6" fill="#f2b0a4"/><circle cx="234" cy="282" r="7" fill="#c9a07a"/><circle cx="234" cy="282" r="3.6" fill="#f2b0a4"/>`,
    `<path d="M218 294 Q222 297 226 294" fill="none" stroke="#5a3a2c" stroke-width="2" stroke-linecap="round"/><circle cx="230" cy="296" r="2.2" fill="#e88a8a"/>`,
    // patchwork quilt
    `<path d="M240 300 Q320 290 400 302 L414 336 Q330 344 250 336 Z" fill="#d97a6e"/>`,
    ...[0, 1, 2, 3, 4].map((i) => `<path d="M${250 + i * 34} 300 L${250 + i * 36} 338" stroke="#8a3a32" stroke-width="2.4" opacity="0.5"/>`).join(""),
    `<path d="M246 314 Q320 308 404 316 M248 326 Q325 320 410 328" stroke="#f7e0c0" stroke-width="2.6" opacity="0.6" fill="none"/>`,
    `<rect x="276" y="302" width="34" height="16" fill="#5d9e96" opacity="0.8"/><rect x="344" y="304" width="34" height="16" fill="#f2c25a" opacity="0.85"/><rect x="310" y="320" width="34" height="16" fill="#f2c25a" opacity="0.8"/><rect x="378" y="322" width="30" height="14" fill="#5d9e96" opacity="0.8"/>`,
    `<path d="M400 302 Q424 330 418 348 L396 346 Q402 326 396 306 Z" fill="#f3d7b2"/>`,
    `<path d="M404 338 L410 350 M412 340 L414 352 M396 342 L398 354" stroke="#c9a070" stroke-width="2.4" stroke-linecap="round"/>`,
    // bed leg
    `<rect x="402" y="332" width="12" height="18" fill="#7a4628"/>`,
  );

  // kitchen: floor
  s.add(
    `<rect x="62" y="696" width="476" height="60" fill="#e6c49a"/>`,
    `<rect x="62" y="696" width="476" height="12" fill="#a56a44"/>`,
    `<rect x="62" y="696" width="476" height="4" fill="#d99a62"/>`,
  );
  // checker tiles
  for (let r = 0; r < 3; r++) {
    const y0 = 708 + r * 16;
    for (let c = 0; c < 10; c++) {
      const x0 = 62 + c * 48 - r * 6;
      const fill = (r + c) % 2 === 0 ? "#f6e2c4" : (r + c) % 4 === 0 ? "#7fae9f" : "#d98f6a";
      s.add(`<path d="M${x0} ${y0} L${x0 + 48} ${y0} L${x0 + 46} ${y0 + 16} L${x0 - 2} ${y0 + 16} Z" fill="${fill}" opacity="${r === 2 && (r + c) % 2 === 0 ? 0.95 : 0.85}"/>`);
    }
  }
  s.add(`<rect x="62" y="708" width="476" height="48" fill="#3a1c12" opacity="0.08"/>`);

  // bunting under beam
  s.add(
    `<path d="M80 376 Q300 402 520 376" fill="none" stroke="#8a5a3c" stroke-width="2.6"/>`,
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const t = (i + 0.5) / 8;
      const bx = 80 + t * 440;
      const by = 376 + Math.sin(Math.PI * t) * 26;
      const cols = ["#e07a6a", "#5d9e96", "#f2c25a", "#fff3dc"];
      return `<path d="M${f(bx - 13)} ${f(by)} L${f(bx + 13)} ${f(by)} L${f(bx)} ${f(by + 24)} Z" fill="${cols[i % 4]}"/>`;
    }),
  );

  // brick hearth / stove (left)
  s.add(
    `<rect x="82" y="482" width="124" height="218" fill="${s.linAt([[0, "#c97a5a"], [0.5, "#b0614a"], [1, "#8a4538"]], 82, 482, 206, 700)}"/>`,
  );
  // brick pattern
  for (let row = 0; row < 9; row++) {
    const by = 496 + row * 23;
    s.add(`<path d="M82 ${by} L206 ${by}" stroke="#7a3c32" stroke-width="2.6" opacity="0.55"/>`);
    const off = row % 2 ? 20 : 0;
    for (let bx = 92 + off; bx < 204; bx += 40) {
      s.add(`<path d="M${bx} ${by} L${bx} ${by + 23}" stroke="#7a3c32" stroke-width="2.4" opacity="0.5"/>`);
    }
  }
  // mantel shelf
  s.add(
    `<rect x="70" y="474" width="142" height="16" rx="5" fill="#8a5434"/>`,
    `<rect x="70" y="474" width="142" height="5" rx="2" fill="#d9a070"/>`,
    `<path d="M84 490 L84 508 L100 490 Z" fill="#6b3e28"/><path d="M198 490 L198 508 L182 490 Z" fill="#6b3e28"/>`,
  );
  // items on mantel: copper kettle, jar, candle
  s.add(
    `<ellipse cx="108" cy="474" rx="20" ry="18" fill="${s.linAt([[0, "#f6c07a"], [0.5, "#d98a4a"], [1, "#a85a2e"]], 88, 456, 128, 492)}"/>`,
    `<path d="M90 462 Q74 456 78 470" fill="none" stroke="#d98a4a" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M127 462 Q140 466 132 476" fill="none" stroke="#c97a3a" stroke-width="5" stroke-linecap="round"/>`,
    `<ellipse cx="108" cy="456" rx="11" ry="4" fill="#8a4a2a"/><circle cx="108" cy="450" r="4" fill="#f2c25a"/>`,
    `<path d="M96 466 Q108 478 120 466" fill="none" stroke="#ffe0b0" stroke-width="3" opacity="0.6"/>`,
    `<rect x="148" y="446" width="22" height="28" rx="5" fill="#f2c25a" opacity="0.9"/><rect x="146" y="438" width="26" height="9" rx="3" fill="#e07a6a"/>`,
    `<rect x="180" y="446" width="14" height="28" rx="3" fill="#fff3dc"/><rect x="179" y="442" width="16" height="6" rx="2" fill="#c9925a"/>`,
    `<ellipse cx="187" cy="438" rx="4" ry="7" fill="#ffcf6a" filter="${s.glow(4, 2)}"/>`,
  );
  // oven mouth
  s.add(
    s.halo(144, 596, 120, "#ffb65e", 0.65, 0.4),
    `<path d="M108 646 L108 584 Q108 546 144 546 Q180 546 180 584 L180 646 Z" fill="#3a1e18"/>`,
    `<path d="M114 642 L114 586 Q114 552 144 552 Q174 552 174 586 L174 642 Z" fill="${s.radAt([[0, "#fff3c0"], [0.45, "#ffc25e"], [1, "#e06a32"]], 144, 620, 80)}"/>`,
    // flames
    `<path d="M124 640 C118 622 132 614 136 600 C144 614 148 624 156 628 C158 614 164 606 168 596 C176 614 178 628 168 642 Z" fill="#ffe08a"/>`,
    `<path d="M132 640 C128 628 136 620 142 610 C148 622 154 628 162 634 C156 642 140 644 132 640 Z" fill="#fff6d0"/>`,
    // logs
    `<path d="M118 642 L170 646 M118 650 L170 644" stroke="#5a2e1c" stroke-width="7" stroke-linecap="round"/>`,
    // oven rim brick arch
    `<path d="M100 648 L100 582 Q100 538 144 538 Q188 538 188 582 L188 648" fill="none" stroke="#7a3a2c" stroke-width="8"/>`,
    // oven door open to the right
    `<path d="M186 560 L212 568 L212 654 L186 646 Z" fill="#7a4030"/>`,
    `<circle cx="206" cy="610" r="5" fill="#f2c25a"/>`,
    // hearth base
    `<rect x="94" y="648" width="108" height="50" fill="#9a5442"/>`,
    `<rect x="90" y="644" width="116" height="10" rx="4" fill="#6b3a2c"/>`,
    `<path d="M104 664 L192 664 M104 678 L192 678" stroke="#7a3c32" stroke-width="2.4" opacity="0.5"/>`,
    // firewood beside hearth
    `<g stroke-linecap="round"><path d="M74 690 L128 682" stroke="#7a4a2a" stroke-width="11"/><path d="M76 678 L126 688" stroke="#8a5630" stroke-width="10"/></g>`,
    `<ellipse cx="130" cy="684" rx="6" ry="5" fill="#d9a06a"/><ellipse cx="76" cy="678" rx="5" ry="4" fill="#d9a06a"/>`,
  );

  // back wall round window (center)
  s.add(
    s.halo(304, 452, 92, "#fff0c0", 0.45, 0.4),
    `<circle cx="304" cy="452" r="42" fill="#8a5434"/>`,
    `<circle cx="304" cy="452" r="34" fill="${s.linAt([[0, "#2a3360"], [0.55, "#58629a"], [1, "#c98a9a"]], 304, 418, 304, 486)}"/>`,
    crescent(316, 440, 11, "#fff3c8", 24),
    dot(288, 436, 1.7, "#fff"), dot(300, 466, 1.4, "#fff"), dot(324, 468, 1.5, "#fff"),
    `<path d="M270 452 L338 452 M304 418 L304 486" stroke="#8a5434" stroke-width="5"/>`,
    `<path d="M268 436 Q250 450 256 480 L244 492 Q270 480 268 436 Z" fill="#e8897a"/>`,
    `<path d="M340 436 Q358 450 352 480 L364 492 Q338 480 340 436 Z" fill="#e8897a"/>`,
    `<rect x="244" y="482" width="120" height="9" rx="4" fill="#8a5434"/>`,
  );

  // shelves on right wall
  s.add(
    `<rect x="404" y="460" width="118" height="11" rx="4" fill="#9a5c38"/>`,
    `<path d="M414 471 L414 488 L430 471 Z" fill="#7a4428"/><path d="M512 471 L512 488 L496 471 Z" fill="#7a4428"/>`,
    // jars
    `<rect x="414" y="430" width="22" height="30" rx="5" fill="#f2c25a" opacity="0.9"/><rect x="412" y="424" width="26" height="8" rx="3" fill="#5d9e96"/>`,
    `<rect x="442" y="436" width="20" height="24" rx="5" fill="#d97a6a" opacity="0.9"/><rect x="440" y="430" width="24" height="8" rx="3" fill="#f2c25a"/>`,
    `<ellipse cx="484" cy="452" rx="18" ry="5" fill="#fff3dc"/><ellipse cx="484" cy="445" rx="18" ry="5" fill="#5d9e96"/><ellipse cx="484" cy="438" rx="18" ry="5" fill="#fff3dc"/>`,
    `<ellipse cx="508" cy="446" rx="9" ry="14" fill="#e07a6a"/><path d="M508 432 Q514 426 516 434" fill="none" stroke="#5d9e96" stroke-width="4" stroke-linecap="round"/>`,
    // second shelf
    `<rect x="412" y="550" width="110" height="10" rx="4" fill="#9a5c38"/>`,
    `<path d="M420 560 L420 576 L434 560 Z" fill="#7a4428"/>`,
    // tiny picture
    `<rect x="432" y="494" width="58" height="46" rx="4" fill="#fff0d4" stroke="#b9794a" stroke-width="5"/>`,
    flowerHead(461, 514, 12, "#e07a6a", "#f2c25a", 6, 10),
    `<path d="M461 524 L461 538 M461 530 Q452 524 448 530 M461 530 Q470 524 474 530" fill="none" stroke="#6aa46a" stroke-width="3" stroke-linecap="round"/>`,
    // cups & plate on second shelf
    `<path d="M426 538 L442 538 L440 550 Q434 554 428 550 Z" fill="#fff3dc"/><path d="M426 543 L442 543" stroke="#e07a6a" stroke-width="3"/>`,
    `<path d="M452 536 L468 536 L466 550 Q460 554 454 550 Z" fill="#8fb8b0"/>`,
    `<ellipse cx="498" cy="544" rx="22" ry="6" fill="#fff3dc"/><ellipse cx="498" cy="538" rx="22" ry="6" fill="#f2c25a"/>`,
    // tiny potted herb
    `<path d="M480 524 L502 524 L499 550 L483 550 Z" fill="#d97a5a"/><rect x="478" y="518" width="26" height="8" rx="3" fill="#b95a44"/>`,
    fernFrond(491, 520, 34, -100, -4, "#3a8a66", "#8acb93", 4, 0.34),
    fernFrond(491, 520, 30, -64, 4, "#357f5e", "#7cc48a", 4, 0.34),
  );

  // hanging herbs from beam
  s.add(
    `<path d="M340 368 L340 392" stroke="#8a5a3c" stroke-width="2.4"/><ellipse cx="340" cy="404" rx="12" ry="16" fill="#6aa46a"/><path d="M334 394 L340 420 M346 394 L340 418 M334 406 L346 406" stroke="#3f7550" stroke-width="2.4"/>`,
    `<path d="M372 370 L372 390" stroke="#8a5a3c" stroke-width="2.4"/><path d="M364 394 L380 394 L376 418 L368 418 Z" fill="#e07a6a"/><path d="M364 394 L380 394" stroke="#f2c25a" stroke-width="4"/>`,
  );

  // floor cushion (pillow) & matchbox with mouse child (left foreground)
  s.add(
    `<g transform="translate(160 690) rotate(-8)"><ellipse cx="0" cy="14" rx="46" ry="8" fill="#2a120c" opacity="0.35"/><rect x="-40" y="-20" width="80" height="36" rx="16" fill="#7fb0a4"/><path d="M-34 -8 Q0 -2 34 -8" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.7"/><circle cx="-42" cy="0" r="6" fill="#f2c25a"/><circle cx="42" cy="0" r="6" fill="#f2c25a"/></g>`,
    // matchbox
    `<g transform="translate(96 730) rotate(-4)"><rect x="0" y="0" width="64" height="28" rx="3" fill="#f2d9b4"/><rect x="6" y="0" width="58" height="28" rx="3" fill="#e07a6a"/><rect x="12" y="6" width="46" height="16" rx="2" fill="#fff3dc"/><circle cx="35" cy="14" r="6" fill="#f2c25a"/><path d="M14 28 L58 28" stroke="#8a3a32" stroke-width="4"/></g>`,
  );
  // tiny mouse child on matchbox
  s.add(
    `<g transform="translate(128 706)">` +
      `<path d="M-8 10 C-24 16 -26 28 -14 28" fill="none" stroke="#c99a7a" stroke-width="4" stroke-linecap="round"/>` +
      `<ellipse cx="0" cy="4" rx="13" ry="16" fill="#f2a08a"/>` +
      `<circle cx="-12" cy="-20" r="10" fill="#c9a07a"/><circle cx="-12" cy="-20" r="5" fill="#f2b0a4"/>` +
      `<circle cx="12" cy="-22" r="10" fill="#c9a07a"/><circle cx="12" cy="-22" r="5" fill="#f2b0a4"/>` +
      `<circle cx="0" cy="-10" r="17" fill="#d9b08a"/>` +
      `<circle cx="6" cy="-12" r="2.6" fill="#3a251f"/><circle cx="7" cy="-13" r="0.9" fill="#fff"/>` +
      `<circle cx="14" cy="-6" r="3" fill="#e88a8a"/>` +
      `<path d="M9 -3 Q12 -1 15 -4" fill="none" stroke="#6b4534" stroke-width="1.6" stroke-linecap="round"/>` +
      `<g stroke="#fff8ea" stroke-width="1.2" stroke-linecap="round"><path d="M14 -8 L26 -10 M14 -5 L26 -3"/></g>` +
      `<ellipse cx="-4" cy="12" rx="6" ry="4" fill="#d9b08a"/>` +
      `</g>`,
  );

  // table (center-right)
  s.add(
    `<ellipse cx="376" cy="694" rx="120" ry="14" fill="#2a120c" opacity="0.38"/>`,
    // pedestal
    `<rect x="364" y="620" width="24" height="70" fill="#8a5434"/>`,
    `<rect x="368" y="620" width="7" height="70" fill="#c98a5a" opacity="0.6"/>`,
    `<ellipse cx="376" cy="690" rx="46" ry="10" fill="#6b3d26"/>`,
    `<ellipse cx="376" cy="687" rx="40" ry="8" fill="#a06a42"/>`,
    // cloth top
    `<ellipse cx="376" cy="606" rx="110" ry="30" fill="#e88a7a"/>`,
    `<ellipse cx="376" cy="602" rx="110" ry="30" fill="#fff3dc"/>`,
    `<ellipse cx="376" cy="602" rx="104" ry="27" fill="none" stroke="#e88a7a" stroke-width="4" opacity="0.8"/>`,
    `<ellipse cx="376" cy="602" rx="82" ry="20" fill="none" stroke="#e88a7a" stroke-width="2.4" stroke-dasharray="3 8" opacity="0.7"/>`,
  );
  // table items
  s.add(
    // plate of seed cookies
    `<ellipse cx="374" cy="600" rx="32" ry="9" fill="#d9a06a"/>`,
    `<ellipse cx="374" cy="597" rx="28" ry="7.5" fill="#fff7e6"/>`,
    `<circle cx="362" cy="594" r="6" fill="#d99a55"/><circle cx="378" cy="592" r="6" fill="#e8b06a"/><circle cx="390" cy="597" r="5.4" fill="#d99a55"/><circle cx="370" cy="600" r="5" fill="#c98645"/>`,
    // acorn cup left
    `<ellipse cx="336" cy="600" rx="17" ry="5" fill="#c9925a"/>`,
    `<path d="M322 590 L350 590 L346 600 Q336 605 326 600 Z" fill="#c98a56"/>`,
    `<path d="M322 590 L350 590 L349 594 L323 594 Z" fill="#8a5434"/>`,
    `<path d="M350 592 Q358 592 356 598 Q354 601 349 599" fill="none" stroke="#c98a56" stroke-width="3.5"/>`,
    // acorn cup right
    `<ellipse cx="436" cy="602" rx="17" ry="5" fill="#c9925a"/>`,
    `<path d="M422 592 L450 592 L446 602 Q436 607 426 602 Z" fill="#d99a62"/>`,
    `<path d="M422 592 L450 592 L449 596 L423 596 Z" fill="#8a5434"/>`,
    `<path d="M422 594 Q414 594 416 600 Q418 603 423 601" fill="none" stroke="#d99a62" stroke-width="3.5"/>`,
    // teapot
    s.halo(408, 566, 54, "#ffe0b0", 0.4, 0.4),
    `<ellipse cx="402" cy="600" rx="30" ry="7" fill="#3a1c10" opacity="0.25"/>`,
    `<path d="M380 578 Q366 574 370 588 Q372 594 384 592" fill="none" stroke="#e88a7a" stroke-width="7" stroke-linecap="round"/>`,
    `<ellipse cx="408" cy="575" rx="28" ry="23" fill="${s.linAt([[0, "#f7b09a"], [0.5, "#ec8a76"], [1, "#c95f52"]], 384, 554, 432, 598)}"/>`,
    `<path d="M432 570 Q450 574 444 588 Q440 594 430 588" fill="none" stroke="#ec8a76" stroke-width="7" stroke-linecap="round"/>`,
    `<ellipse cx="408" cy="554" rx="16" ry="6" fill="#c95f52"/><circle cx="408" cy="547" r="5.5" fill="#f2c25a"/>`,
    `<path d="M392 566 Q402 576 414 564" fill="none" stroke="#fff3dc" stroke-width="3" opacity="0.65"/>`,
    flowerHead(408, 578, 9, "#fff3dc", "#f2c25a", 5, 15),
    dot(396, 586, 2.6, "#fff3dc"), dot(422, 584, 2.6, "#fff3dc"),
    steam(408, 542, 44, "#fff3e4", 0.5, 3.6, 1802),
  );

  // host mouse in apron with thimble kettle
  const mouseFur = "#b98862";
  const mouseLight = "#e6c4a2";
  s.add(
    `<ellipse cx="274" cy="696" rx="40" ry="8" fill="#2a120c" opacity="0.35"/>`,
    // tail
    `<path d="M256 674 C214 676 206 648 224 640 C208 654 218 664 256 660" fill="none" stroke="#c99a7a" stroke-width="6" stroke-linecap="round"/>`,
    // feet
    `<ellipse cx="258" cy="692" rx="12" ry="6" fill="#d9b08a"/><ellipse cx="288" cy="692" rx="12" ry="6" fill="#d9b08a"/>`,
    // dress & apron
    `<path d="M250 674 C246 644 256 620 274 616 C292 620 302 644 298 674 Z" fill="#d97a6a"/>`,
    `<path d="M258 624 L290 624 L296 676 Q274 686 252 676 Z" fill="#fff3dc"/>`,
    `<path d="M258 630 L290 630" stroke="#e88a7a" stroke-width="4"/>`,
    `<path d="M264 650 Q274 658 284 650 L282 666 Q274 670 266 666 Z" fill="#f7e0c8"/>`,
    heart(274, 656, 6, "#e07a6a"),
    // arms
    `<path d="M256 634 C240 640 234 652 240 658" fill="none" stroke="${mouseFur}" stroke-width="10" stroke-linecap="round"/><circle cx="241" cy="659" r="6" fill="${mouseLight}"/>`,
    `<path d="M292 634 C308 630 320 620 326 610" fill="none" stroke="${mouseFur}" stroke-width="10" stroke-linecap="round"/><circle cx="327" cy="608" r="6" fill="${mouseLight}"/>`,
    // head
    `<circle cx="258" cy="576" r="21" fill="${mouseFur}"/><circle cx="258" cy="576" r="12" fill="#e8a894"/>`,
    `<circle cx="302" cy="574" r="21" fill="${mouseFur}"/><circle cx="302" cy="574" r="12" fill="#e8a894"/>`,
    `<circle cx="280" cy="594" r="27" fill="${mouseFur}"/>`,
    `<ellipse cx="280" cy="600" rx="20" ry="12" fill="${mouseLight}"/>`,
    `<ellipse cx="296" cy="608" rx="17" ry="12" fill="${mouseLight}"/>`,
    `<ellipse cx="312" cy="608" rx="5" ry="4.4" fill="#e07a8a"/>`,
    `<circle cx="286" cy="588" r="4.8" fill="#33201a"/><circle cx="284.4" cy="586.4" r="1.7" fill="#fff"/>`,
    `<path d="M278 580 Q286 576 294 580" fill="none" stroke="#7a4c2c" stroke-width="2.4" stroke-linecap="round"/>`,
    `<ellipse cx="300" cy="598" rx="8" ry="4.6" fill="#f58a8a" opacity="0.5"/>`,
    `<path d="M310 612 Q306 618 300 615" fill="none" stroke="#7a4c38" stroke-width="2.2" stroke-linecap="round"/>`,
    `<g stroke="#fff8ea" stroke-width="1.6" stroke-linecap="round"><path d="M314 604 L338 598 M315 609 L339 610 M312 614 L334 622"/></g>`,
    // apron bow at back & kerchief
    `<path d="M324 590 L314 596 L310 586 Z" fill="#e07a6a"/><path d="M330 594 L326 588" stroke="#e07a6a" stroke-width="4" stroke-linecap="round"/>`,
  );
  // thimble kettle + tea stream
  s.add(
    `<g transform="translate(336 566) rotate(-34)">` +
      // spout
      `<path d="M-6 -24 Q-24 -34 -34 -30 L-30 -22 Q-18 -26 -6 -16 Z" fill="#c9d2da"/>` +
      // body thimble
      `<path d="M-18 -22 L18 -22 Q22 4 14 22 L-14 22 Q-22 4 -18 -22 Z" fill="${s.linAt([[0, "#f2f6fa"], [0.45, "#b9c6d2"], [1, "#7f8f9e"]], -18, -22, 18, 24)}"/>` +
      `<path d="M-12 -22 L12 -22 L12 -4 Q0 2 -12 -4 Z" fill="#dfe8f0"/>` +
      // dimples
      `<g fill="#6f8090" opacity="0.65">` +
      [0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => `<circle cx="${-11 + col * 7.4 + (row % 2 ? 3 : 0)}" cy="${-8 + row * 9}" r="2.1"/>`).join(""),
      ).join("") +
      `</g>` +
      // handle
      `<path d="M-16 -22 Q0 -46 18 -22" fill="none" stroke="#8f9dab" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M-14 -22 Q0 -42 16 -22" fill="none" stroke="#e2ebf2" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>` +
      `</g>`,
    // spout lip position approx (318, 556); tea stream to left acorn cup
    `<path d="M318 556 Q314 572 330 584" fill="none" stroke="#e0a04a" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M318 556 Q314 572 330 584" fill="none" stroke="#ffe0a0" stroke-width="2" stroke-linecap="round" opacity="0.7"/>`,
    dot(332, 588, 3, "#ffe0a0"),
    dot(340, 592, 2.4, "#ffe0a0"),
    dot(322, 580, 2.2, "#ffe0a0"),
  );

  // spool stool with guest mouse (right)
  s.add(
    spool(476, 620, 56, 74, "#4f9a92", "#8fd0c4"),
    // guest mouse sitting on spool
    `<ellipse cx="476" cy="620" rx="30" ry="8" fill="#2a120c" opacity="0.3"/>`,
    // tail
    `<path d="M496 634 C528 640 536 660 520 668" fill="none" stroke="#c99a7a" stroke-width="5.5" stroke-linecap="round"/>`,
    // legs dangling
    `<path d="M462 626 L456 650 M490 626 L496 650" stroke="#c98e62" stroke-width="8" stroke-linecap="round"/>`,
    `<ellipse cx="454" cy="654" rx="8" ry="5" fill="#e0b68e"/><ellipse cx="498" cy="654" rx="8" ry="5" fill="#e0b68e"/>`,
    // dress
    `<path d="M456 610 C452 588 462 574 476 570 C490 574 500 588 496 610 Z" fill="#5d9e96"/>`,
    `<path d="M458 610 L494 610" stroke="#d8f0e8" stroke-width="3" opacity="0.7"/>`,
    // arms holding cup
    `<path d="M460 588 C448 590 442 596 440 602" fill="none" stroke="#b98862" stroke-width="9" stroke-linecap="round"/><circle cx="440" cy="603" r="5.4" fill="#e6c4a2"/>`,
    `<path d="M492 588 C502 590 508 596 510 602" fill="none" stroke="#b98862" stroke-width="9" stroke-linecap="round"/><circle cx="510" cy="603" r="5.4" fill="#e6c4a2"/>`,
    // acorn cup in hands
    `<path d="M444 592 L470 592 L466 604 Q457 608 448 604 Z" fill="#d99a62"/><path d="M444 592 L470 592 L469 597 L445 597 Z" fill="#8a5434"/>`,
    // head
    `<circle cx="460" cy="548" r="16" fill="#b98862"/><circle cx="460" cy="548" r="9" fill="#e8a894"/>`,
    `<circle cx="496" cy="544" r="16" fill="#b98862"/><circle cx="496" cy="544" r="9" fill="#e8a894"/>`,
    `<circle cx="474" cy="566" r="25" fill="#b98862"/>`,
    `<ellipse cx="466" cy="572" rx="18" ry="11" fill="#e6c4a2"/>`,
    `<ellipse cx="452" cy="572" rx="5" ry="4.2" fill="#e07a8a"/>`,
    `<circle cx="468" cy="558" r="4.4" fill="#33201a"/><circle cx="466.6" cy="556.6" r="1.6" fill="#fff"/>`,
    `<ellipse cx="456" cy="564" rx="7" ry="4" fill="#f58a8a" opacity="0.5"/>`,
    `<path d="M448 576 Q452 580 458 577" fill="none" stroke="#7a4c38" stroke-width="2" stroke-linecap="round"/>`,
    `<g stroke="#fff8ea" stroke-width="1.5" stroke-linecap="round"><path d="M444 566 L422 560 M444 571 L420 572 M446 576 L424 584"/></g>`,
    // flower in hair
    flowerHead(500, 536, 9, "#fff3dc", "#f2c25a", 5, 10),
  );

  // foreground spool with needle & thread (bottom right)
  s.add(
    spool(548, 694, 40, 52, "#e2a45c", "#ffe0b0"),
    `<path d="M556 700 L584 668" stroke="#d9e0e8" stroke-width="4" stroke-linecap="round"/>`,
    `<ellipse cx="586" cy="665" rx="3" ry="6" fill="none" stroke="#d9e0e8" stroke-width="2.2" transform="rotate(38 586 665)"/>`,
    `<path d="M548 700 C524 702 518 686 530 678 C540 672 548 684 536 690" fill="none" stroke="#e07a6a" stroke-width="3.6" stroke-linecap="round"/>`,
  );

  s.add(`</g>`);
  // cutaway wall edges
  s.add(
    `<path d="M300 50 L546 172 L546 760 L54 760 L54 172 Z" fill="none" stroke="#f6e2c0" stroke-width="16" stroke-linejoin="round"/>`,
    `<path d="M300 50 L546 172 L546 760 L54 760 L54 172 Z" fill="none" stroke="#b9824c" stroke-width="5" stroke-linejoin="round"/>`,
    `<path d="M66 348 L534 348 M66 366 L534 366" fill="none" stroke="#8a5434" stroke-width="5" opacity="0.6"/>`,
  );
  // tiny heart on roof apex
  s.add(
    `<circle cx="300" cy="34" r="14" fill="#f6e2c0"/>`,
    heart(300, 35, 9, "#e07a6a"),
  );

  s.vignette(0.3, "#1e0a0c");
}

/* ================================================================== */
/* 181 — The Rainy Day Puzzle                                          */
/* ================================================================== */

export function card181(s: Scene): void {
  const wall = s.lin([
    [0, "#f7dfb8"],
    [0.45, "#eec594"],
    [1, "#d29c6e"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  for (let sx = 22; sx < 600; sx += 44) {
    s.add(`<rect x="${sx}" y="0" width="3" height="560" fill="#c9925e" opacity="0.16"/>`);
  }
  s.add(scatter(1810, 22, [0, 0, 600, 520], ["#fff3d8", "#f6c9a0"], 1.8, 4, 0.18, 0.4));

  // rainy window
  const wClip = s.clipRaw(`<path d="M44 352 L44 78 Q44 46 76 46 L330 46 Q362 46 362 78 L362 352 Z"/>`);
  const storm = s.linAt(
    [
      [0, "#2c3f58"],
      [0.42, "#506a88"],
      [0.78, "#8299ae"],
      [1, "#a8bcc6"],
    ],
    44,
    46,
    44,
    352,
  );
  s.add(`<g clip-path="${wClip}">`);
  s.add(`<rect x="30" y="36" width="344" height="326" fill="${storm}"/>`);
  s.add(cloud(118, 114, 152, "#3a506c", 0.8), cloud(286, 92, 122, "#475e7c", 0.72), cloud(208, 148, 160, "#6a819a", 0.55));
  // distant rooftop silhouettes
  s.add(
    `<path d="M30 328 L30 254 L82 254 L102 226 L130 254 L170 254 L184 238 L206 254 L248 254 L270 220 L304 254 L338 254 L362 240 L362 352 L30 352 Z" fill="#2c3d55"/>`,
    `<rect x="66" y="270" width="10" height="12" fill="#ffd27a" opacity="0.85"/><rect x="106" y="270" width="8" height="10" fill="#ffd27a" opacity="0.7"/><rect x="230" y="274" width="10" height="12" fill="#ffd27a" opacity="0.8"/><rect x="292" y="268" width="9" height="11" fill="#ffd27a" opacity="0.65"/>`,
    // swaying tree
    `<path d="M322 352 C316 310 330 280 318 248 C308 282 298 302 288 318" fill="none" stroke="#233248" stroke-width="10" stroke-linecap="round"/>`,
    foliageCluster(310, 244, 44, ["#24384e", "#2d465c", "#1d2f44"], 1811, 9),
  );
  // diagonal rain
  const rr = rng(1812);
  for (let i = 0; i < 74; i++) {
    const x = 46 + rr() * 320;
    const y = 50 + rr() * 288;
    const l = 9 + rr() * 20;
    s.add(`<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - l * 0.36)}" y2="${f(y + l)}" stroke="#e2eef6" stroke-width="${f(0.9 + rr() * 1.3)}" opacity="${f(0.25 + rr() * 0.42)}" stroke-linecap="round"/>`);
  }
  // droplet trails on glass
  for (const [dx, dy, dl] of [[96, 96, 54], [154, 150, 78], [236, 74, 42], [288, 126, 66], [318, 176, 40], [76, 236, 52], [206, 262, 58], [128, 290, 34]] as const) {
    s.add(
      strokePath(`M${dx} ${dy} Q${dx + 5} ${dy + dl * 0.5} ${dx - 2} ${dy + dl}`, "#dceaf5", 2.4, 'opacity="0.55"'),
      `<ellipse cx="${dx - 2}" cy="${dy + dl}" rx="4.2" ry="6" fill="#e8f3fa" opacity="0.75"/>`,
      `<circle cx="${dx - 3.2}" cy="${dy + dl - 1.8}" r="1.4" fill="#ffffff" opacity="0.9"/>`,
    );
  }
  s.add(snowflake(104, 152, 7, "#ffffff", 0.35, 0, 1.6), snowflake(300, 286, 6, "#ffffff", 0.3, 15, 1.4));
  s.add(`<rect x="30" y="36" width="344" height="326" fill="#bfd4e2" opacity="0.1"/>`);
  s.add(`</g>`);
  // window frame
  s.add(
    `<path d="M44 352 L44 78 Q44 46 76 46 L330 46 Q362 46 362 78 L362 352 Z" fill="none" stroke="#6b3b28" stroke-width="18"/>`,
    `<path d="M54 350 L54 80 Q54 56 78 56 L328 56 Q352 56 352 80 L352 350 Z" fill="none" stroke="#f7e4c6" stroke-width="5" opacity="0.75"/>`,
    `<rect x="198" y="52" width="12" height="298" fill="#6b3b28"/>`,
    `<rect x="201" y="52" width="3" height="298" fill="#a56a48" opacity="0.7"/>`,
    `<rect x="48" y="196" width="312" height="12" fill="#6b3b28"/>`,
    `<rect x="48" y="199" width="312" height="3" fill="#a56a48" opacity="0.7"/>`,
  );
  // curtains & valance
  const curT = s.linAt(
    [
      [0, "#e88a76"],
      [0.6, "#d97364"],
      [1, "#b9564e"],
    ],
    20,
    30,
    80,
    420,
  );
  s.add(
    `<rect x="14" y="28" width="378" height="9" rx="4" fill="#7a4a2c"/><circle cx="12" cy="32" r="9" fill="#a06a42"/><circle cx="394" cy="32" r="9" fill="#a06a42"/>`,
    `<path d="M22 34 L82 34 C72 80 60 150 64 240 C66 320 56 390 40 448 L22 448 Z" fill="${curT}"/>`,
    `<path d="M40 38 C36 130 34 220 38 330 C40 380 36 420 32 444" fill="none" stroke="#f7c0ac" stroke-width="4" opacity="0.55"/>`,
    `<path d="M384 34 L326 34 C336 80 348 150 344 240 C342 320 352 390 368 448 L384 448 Z" fill="${curT}"/>`,
    `<path d="M366 38 C370 130 372 220 368 330 C366 380 370 420 374 444" fill="none" stroke="#f7c0ac" stroke-width="4" opacity="0.55"/>`,
    `<path d="M84 34 L324 34 L324 62 Q268 80 204 58 Q140 80 84 62 Z" fill="#e88a76"/>`,
    `<path d="M84 34 L324 34 L324 46 Q268 62 204 42 Q140 62 84 46 Z" fill="#f7c0ac" opacity="0.6"/>`,
  );
  // sill & small candle jar
  s.add(
    `<rect x="24" y="352" width="358" height="20" rx="8" fill="#7a4630"/>`,
    `<rect x="24" y="352" width="358" height="6" rx="3" fill="#b07a56" opacity="0.8"/>`,
    `<ellipse cx="200" cy="382" rx="166" ry="9" fill="#5a2e1c" opacity="0.25"/>`,
    // candle jar on sill
    s.halo(334, 330, 42, "#ffd98a", 0.55, 0.4),
    `<rect x="322" y="316" width="24" height="34" rx="7" fill="#ffe8a8" opacity="0.85"/>`,
    `<rect x="322" y="316" width="24" height="34" rx="7" fill="none" stroke="#d9a06a" stroke-width="2.4"/>`,
    `<rect x="320" y="310" width="28" height="9" rx="3" fill="#b9794a"/>`,
    `<ellipse cx="334" cy="336" rx="4.5" ry="8" fill="#fff6d0"/>`,
  );

  // pendant lamp
  s.add(
    s.halo(492, 154, 140, "#ffda96", 0.55, 0.36),
    `<rect x="490" y="0" width="4" height="82" fill="#4a2b20"/>`,
    `<path d="M452 144 Q456 94 492 86 Q528 94 532 144 Z" fill="${s.linAt([[0, "#8fc0b4"], [0.55, "#5d9e96"], [1, "#3f7b76"]], 492, 86, 492, 144)}"/>`,
    `<ellipse cx="492" cy="144" rx="40" ry="8" fill="#3f7b76"/>`,
    `<ellipse cx="492" cy="145" rx="34" ry="6" fill="#fff0c0"/>`,
    `<ellipse cx="492" cy="158" rx="12" ry="15" fill="#fff3c4" filter="${s.glow(7, 2)}"/>`,
  );
  // wall shelf right
  s.add(
    `<path d="M466 302 L466 322 L486 302 Z" fill="#8a5432"/><path d="M580 302 L580 322 L560 302 Z" fill="#8a5432"/>`,
    `<rect x="454" y="288" width="140" height="13" rx="5" fill="#a8643c"/>`,
    `<rect x="454" y="288" width="140" height="4" rx="2" fill="#d9a06a" opacity="0.7"/>`,
    // little plant
    `<path d="M472 264 L502 264 L498 288 L476 288 Z" fill="#e88a6a"/><rect x="470" y="258" width="34" height="8" rx="3" fill="#c96a54"/>`,
    fernFrond(487, 260, 42, -106, -4, "#3a8a66", "#8acb93", 4, 0.34),
    fernFrond(487, 260, 36, -64, 4, "#357f5e", "#7cc48a", 4, 0.34),
    // books
    `<rect x="516" y="262" width="18" height="26" rx="3" fill="#5d9e96"/><rect x="534" y="258" width="18" height="30" rx="3" fill="#e8a63a"/><rect x="552" y="266" width="16" height="22" rx="3" fill="#d97a6a"/>`,
    `<path d="M538 258 L552 256 L554 264 L538 266 Z" fill="#fff3dc"/>`,
  );

  // children (behind table)
  const skinL = "#f8cfa8";
  const skinR = "#d9a074";
  s.add(
    // left child torso
    `<ellipse cx="184" cy="526" rx="88" ry="12" fill="#3a1c10" opacity="0.22"/>`,
    `<path d="M144 540 C140 484 154 448 186 442 C222 446 238 482 234 540 Z" fill="#e8a63a"/>`,
    `<path d="M170 442 Q188 470 208 440" fill="none" stroke="#fff3dc" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M152 492 L226 492 M148 518 L230 518" stroke="#c9842a" stroke-width="3.4" opacity="0.55"/>`,
    `<circle cx="188" cy="484" r="4" fill="#fff3dc"/><circle cx="188" cy="506" r="4" fill="#fff3dc"/>`,
    // left child head
    `<circle cx="158" cy="372" r="17" fill="#b8583a"/><circle cx="226" cy="368" r="17" fill="#b8583a"/>`,
    `<circle cx="190" cy="398" r="43" fill="${skinL}"/>`,
    `<path d="M148 396 C146 360 176 344 204 350 C226 354 236 376 232 396 C222 378 208 370 190 366 C176 374 162 380 148 396 Z" fill="#b8583a"/>`,
    `<path d="M160 370 Q158 386 162 400 M224 370 Q226 386 222 400" stroke="#b8583a" stroke-width="9" stroke-linecap="round"/>`,
    `<ellipse cx="176" cy="400" rx="6.5" ry="8" fill="#33201a"/><ellipse cx="210" cy="402" rx="6.5" ry="8" fill="#33201a"/>`,
    `<circle cx="178.4" cy="397.4" r="2.2" fill="#fff"/><circle cx="212.4" cy="399.4" r="2.2" fill="#fff"/>`,
    `<path d="M164 386 Q174 380 184 386 M202 388 Q212 382 222 388" fill="none" stroke="#7a3f28" stroke-width="3" stroke-linecap="round"/>`,
    `<ellipse cx="160" cy="422" rx="10" ry="6" fill="#f28f7a" opacity="0.55"/><ellipse cx="218" cy="424" rx="10" ry="6" fill="#f28f7a" opacity="0.55"/>`,
    `<path d="M178 428 Q190 440 202 428 Q190 434 178 428 Z" fill="#b5544a"/>`,
    `<path d="M182 432 Q190 436 198 432" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    dot(172, 414, 1.6, "#c98a5c"), dot(178, 418, 1.6, "#c98a5c"), dot(206, 416, 1.6, "#c98a5c"),
  );
  // right child torso + head
  s.add(
    `<path d="M388 546 C384 488 398 450 432 444 C468 448 484 486 480 546 Z" fill="#5d9e96"/>`,
    `<path d="M414 444 Q432 472 452 442" fill="none" stroke="#fff3dc" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M396 498 L474 498 M392 524 L478 524" stroke="#3f7b76" stroke-width="3.4" opacity="0.55"/>`,
    `<path d="M412 464 L452 464 L450 480 L414 480 Z" fill="#4f8f88" opacity="0.6"/>`,
    `<circle cx="434" cy="400" r="43" fill="${skinR}"/>`,
    `<path d="M392 396 C390 356 424 340 454 350 C472 356 480 378 476 398 C464 378 444 368 422 366 C410 372 400 382 392 396 Z" fill="#33241f"/>`,
    `<path d="M428 360 Q446 352 464 362" fill="none" stroke="#4f3a32" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
    `<ellipse cx="418" cy="402" rx="6.5" ry="8" fill="#2a1a16"/><ellipse cx="452" cy="404" rx="6.5" ry="8" fill="#2a1a16"/>`,
    `<circle cx="416" cy="399" r="2.2" fill="#fff"/><circle cx="450" cy="401" r="2.2" fill="#fff"/>`,
    `<path d="M406 388 Q416 382 426 388 M442 390 Q452 384 462 390" fill="none" stroke="#2a1a16" stroke-width="3" stroke-linecap="round"/>`,
    `<ellipse cx="402" cy="424" rx="9" ry="5.5" fill="#f28f7a" opacity="0.5"/><ellipse cx="462" cy="426" rx="9" ry="5.5" fill="#f28f7a" opacity="0.5"/>`,
    `<path d="M418 428 Q434 444 450 430" fill="none" stroke="#8a3f32" stroke-width="4" stroke-linecap="round"/>`,
    dot(414, 416, 1.6, "#b07a4a"), dot(420, 420, 1.6, "#b07a4a"), dot(448, 418, 1.6, "#b07a4a"),
  );

  // table
  const tableG = s.linAt(
    [
      [0, "#c98752"],
      [0.35, "#ad6c3e"],
      [1, "#7a4528"],
    ],
    0,
    520,
    0,
    800,
  );
  s.add(
    `<path d="M0 530 Q160 520 320 524 Q480 526 600 516 L600 800 L0 800 Z" fill="${tableG}"/>`,
    `<path d="M0 530 Q160 520 320 524 Q480 526 600 516" fill="none" stroke="#eab079" stroke-width="10"/>`,
    `<path d="M0 546 Q160 536 320 540 Q480 542 600 532" fill="none" stroke="#7a4427" stroke-width="5" opacity="0.4"/>`,
    `<path d="M0 652 Q180 644 380 656 Q500 660 600 650 M0 736 Q200 730 420 744 Q520 748 600 736" fill="none" stroke="#7a4427" stroke-width="3" opacity="0.45"/>`,
    `<path d="M110 580 Q190 588 270 582 M420 700 Q490 706 560 696" fill="none" stroke="#e3a36e" stroke-width="2.4" opacity="0.35"/>`,
  );

  // puzzle mat & puzzle
  const ptG = "translate(305 646) rotate(-2) skewX(-8)";
  const picSky = s.lin([
    [0, "#ffb98a"],
    [0.55, "#ffd9a8"],
    [1, "#fff3d0"],
  ]);
  const pic =
    `<g>` +
    `<rect x="-180" y="-105" width="360" height="210" fill="${picSky}"/>` +
    s.halo(-96, -46, 74, "#fff3c4", 0.9, 0.35) +
    `<circle cx="-96" cy="-46" r="27" fill="#fff6d4"/>` +
    cloud(-12, -64, 76, "#ffffff", 0.82) +
    cloud(118, -50, 58, "#ffffff", 0.68) +
    ridge([[-180, 46], [-90, 14], [0, 40], [90, 12], [180, 40]], "#8cb890", 105) +
    ridge([[-180, 78], [-70, 50], [40, 74], [180, 46]], "#4f8f6e", 105) +
    `<path d="M-180 90 Q-60 76 30 88 Q100 96 180 82 L180 105 L-180 105 Z" fill="#7fb8c8" opacity="0.85"/>` +
    `<g transform="translate(24 -16) scale(0.76)">` +
    `<path d="M0 -78 C46 -78 64 -30 42 12 C30 32 16 42 0 42 C-16 42 -30 32 -42 12 C-64 -30 -46 -78 0 -78 Z" fill="#fff3dc"/>` +
    `<path d="M0 -78 C18 -78 26 -34 14 30 C8 38 4 42 0 42 Z" fill="#5f9e96"/>` +
    `<path d="M0 -78 C-18 -78 -26 -34 -14 30 C-8 38 -4 42 0 42 Z" fill="#e88a6a"/>` +
    `<path d="M-20 -64 C-10 -40 -8 0 -12 30 M20 -64 C10 -40 8 0 12 30" fill="none" stroke="#c96a54" stroke-width="3" opacity="0.5"/>` +
    `<path d="M-14 42 L-10 58 M14 42 L10 58" stroke="#6b4a32" stroke-width="2.4"/>` +
    `<rect x="-14" y="56" width="28" height="20" rx="4" fill="#a8683e"/><path d="M-14 61 L14 61" stroke="#6b4a32" stroke-width="2.4"/>` +
    `</g>` +
    gull(-50, -68, 0.5, "#7a5a4a", 0.7, 3) +
    gull(118, -80, 0.45, "#7a5a4a", 0.65, 3) +
    `</g>`;
  const fullClip = s.clipRaw(`<rect x="-180" y="-105" width="360" height="210" rx="16"/>`);
  const pieceShape = "M0 0 L90 0 L90 25 A13 13 0 0 1 90 51 L90 70 L65 70 A13 13 0 0 1 39 70 L0 70 Z";
  const pieceClip = s.clipRaw(`<path d="${pieceShape}"/>`);
  s.add(
    // mat
    `<ellipse cx="306" cy="744" rx="208" ry="22" fill="#3a1c10" opacity="0.28"/>`,
    `<g transform="${ptG}">` +
      `<rect x="-196" y="-121" width="392" height="242" rx="24" fill="#3a1c14" opacity="0.35" transform="translate(4 6)"/>` +
      `<rect x="-196" y="-121" width="392" height="242" rx="24" fill="#4f8f8a"/>` +
      `<rect x="-196" y="-121" width="392" height="242" rx="24" fill="none" stroke="#f2d9b4" stroke-width="5" opacity="0.75"/>` +
      `<path d="M-184 -112 L184 -112 M-184 112 L184 112" stroke="#8fc0b4" stroke-width="3" stroke-dasharray="4 9" opacity="0.65"/>` +
      `</g>`,
    // assembled puzzle
    `<g transform="${ptG}">` +
      `<g clip-path="${fullClip}">` +
      pic +
      // jigsaw cut lines
      strokePath("M-90 -105 L-90 -58 A13 13 0 0 1 -90 -32 L-90 105", "#fff3dc", 3.2, 'opacity="0.82"') +
      strokePath("M0 -105 L0 -58 A13 13 0 0 1 0 -32 L0 105", "#fff3dc", 3.2, 'opacity="0.82"') +
      strokePath("M90 -105 L90 -58 A13 13 0 0 1 90 -32 L90 105", "#fff3dc", 3.2, 'opacity="0.82"') +
      strokePath("M-180 -35 L-56 -35 A13 13 0 0 1 -30 -35 L180 -35", "#fff3dc", 3.2, 'opacity="0.82"') +
      strokePath("M-180 35 L-56 35 A13 13 0 0 1 -30 35 L180 35", "#fff3dc", 3.2, 'opacity="0.82"') +
      `</g>` +
      `<rect x="-180" y="-105" width="360" height="210" rx="16" fill="none" stroke="#8a5a38" stroke-width="4"/>` +
      // missing piece area
      `<g transform="translate(0 -105)">` +
      `<path d="${pieceShape}" fill="${s.linAt([[0, "#74452a"], [1, "#96603c"]], 0, 0, 90, 70)}"/>` +
      `<path d="M10 10 L80 10 M10 10 L10 60" stroke="#3f2416" stroke-width="4" opacity="0.4" fill="none"/>` +
      `<path d="M18 56 Q40 46 64 56" stroke="#5a3320" stroke-width="3" opacity="0.35" fill="none"/>` +
      `<path d="${pieceShape}" fill="none" stroke="#fff3dc" stroke-width="3.6" stroke-dasharray="7 6" opacity="0.9"/>` +
      `</g>` +
      `</g>`,
  );

  // child 1 arms resting on table edge
  s.add(
    `<path d="M148 482 C144 510 148 534 156 546" fill="none" stroke="#e8a63a" stroke-width="24" stroke-linecap="round"/>`,
    `<ellipse cx="158" cy="550" rx="14" ry="11" fill="${skinL}"/>`,
    `<path d="M152 546 L155 556 M160 544 L162 556 M168 546 L168 554" stroke="#c98a5c" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M226 482 C236 508 236 532 228 546" fill="none" stroke="#e8a63a" stroke-width="24" stroke-linecap="round"/>`,
    `<ellipse cx="226" cy="550" rx="14" ry="11" fill="${skinL}"/>`,
    `<path d="M220 546 L223 556 M228 544 L230 556 M236 546 L236 554" stroke="#c98a5c" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`,
  );
  // missing puzzle piece held by right child
  s.add(
    `<g transform="translate(300 470) rotate(-10) scale(0.9)">` +
      `<g transform="translate(4 6)"><path d="${pieceShape}" fill="#2a140c" opacity="0.28"/></g>` +
      `<g clip-path="${pieceClip}"><g transform="translate(0 105)">${pic}</g></g>` +
      `<path d="${pieceShape}" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.92"/>` +
      `</g>`,
  );
  // right child arm & hand placing the piece
  s.add(
    `<path d="M398 484 C400 512 394 526 384 534" fill="none" stroke="#5d9e96" stroke-width="24" stroke-linecap="round"/>`,
    `<path d="M388 528 C382 536 376 542 370 546" fill="none" stroke="${skinR}" stroke-width="17" stroke-linecap="round"/>`,
    `<ellipse cx="366" cy="548" rx="14" ry="12" fill="${skinR}"/>`,
    `<path d="M360 542 Q372 544 376 552" fill="none" stroke="#b07a4a" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>`,
    `<ellipse cx="382" cy="538" rx="7" ry="10" fill="${skinR}" transform="rotate(34 382 538)"/>`,
    // right child other hand on table
    `<path d="M470 486 C486 510 490 532 480 548" fill="none" stroke="#5d9e96" stroke-width="24" stroke-linecap="round"/>`,
    `<ellipse cx="478" cy="552" rx="15" ry="11" fill="${skinR}"/>`,
    `<path d="M470 550 L474 560 M478 548 L481 560 M486 550 L487 558" stroke="#b07a4a" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`,
  );

  // plate of cookies
  s.add(
    `<ellipse cx="512" cy="718" rx="60" ry="18" fill="#3a1c10" opacity="0.3"/>`,
    `<ellipse cx="512" cy="710" rx="58" ry="17" fill="#fff3dc"/>`,
    `<ellipse cx="512" cy="710" rx="46" ry="12" fill="none" stroke="#e07a6a" stroke-width="3" opacity="0.6"/>`,
    ...[
      [488, 700, 15, 0],
      [520, 694, 14, 1],
      [538, 708, 14, 2],
      [504, 714, 14, 3],
    ].map(([cx, cy, r, k]) => {
      let ck = `<ellipse cx="${cx}" cy="${cy + 2}" rx="${r}" ry="${(r as number) * 0.7}" fill="#a86a3a" opacity="0.35"/>`;
      ck += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${(r as number) * 0.74}" fill="${k === 1 ? "#c98645" : "#d99a55"}"/>`;
      ck += `<circle cx="${(cx as number) - 5}" cy="${(cy as number) - 2}" r="2.6" fill="#5a3220"/><circle cx="${(cx as number) + 4}" cy="${(cy as number) + 2}" r="2.4" fill="#5a3220"/><circle cx="${(cx as number) + 6}" cy="${(cy as number) - 4}" r="2" fill="#5a3220"/>`;
      return ck;
    }),
  );
  // mug of cocoa
  s.add(
    `<ellipse cx="92" cy="710" rx="42" ry="10" fill="#3a1c10" opacity="0.3"/>`,
    `<path d="M110 678 Q136 678 132 698 Q128 708 108 706" fill="none" stroke="#f2d9b8" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M62 670 L118 670 L112 708 Q90 718 68 708 Z" fill="#7fb0a4"/>`,
    `<path d="M66 698 L114 698 L112 708 Q90 718 68 708 Z" fill="#5d9e96"/>`,
    heart(90, 686, 11, "#fff3dc"),
    `<ellipse cx="90" cy="670" rx="28" ry="8" fill="#8a4f34"/>`,
    `<ellipse cx="84" cy="667" rx="8" ry="5" fill="#fff8ec"/><ellipse cx="98" cy="669" rx="7" ry="4.4" fill="#ffe6d0"/>`,
    steam(90, 658, 56, "#fff3e4", 0.55, 4.5, 1813),
  );
  // a couple of loose puzzle-piece shaped crumbs / sparkle
  s.add(sparkle(428, 512, 6, "#fff3c8", 0.8, 10), sparkle(336, 508, 5, "#fff3c8", 0.7, -8), sparkle(300, 560, 4, "#ffe6b0", 0.6, 15));
  s.add(dust(1814, 16, [300, 340], [520, 560], 80, ["#fff3d0", "#ffe6b0"], { rMin: 1, rMax: 2.6, sparkle: 0.25, oMin: 0.25, oMax: 0.65 }));

  s.vignette(0.28, "#2e160e");
}

/* ================================================================== */
/* 182 — The Bread Oven                                                */
/* ================================================================== */

export function card182(s: Scene): void {
  const wall = s.lin([
    [0, "#fbe2be"],
    [0.4, "#f4c692"],
    [0.78, "#e6a878"],
    [1, "#cf8c62"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(scatter(1821, 28, [0, 0, 600, 660], ["#fff3d8", "#f6c9a0"], 2, 5, 0.2, 0.4));
  // distant warm window top-left? shelf instead
  s.add(s.halo(400, 490, 300, "#ffb45e", 0.4, 0.42));

  // flour shelves upper left
  s.add(
    `<rect x="14" y="220" width="230" height="14" rx="5" fill="#a8643c"/>`,
    `<rect x="14" y="220" width="230" height="4" rx="2" fill="#d9a06a" opacity="0.7"/>`,
    `<path d="M26 234 L26 254 L46 234 Z" fill="#8a5432"/><path d="M228 234 L228 254 L208 234 Z" fill="#8a5432"/>`,
    // loaves on shelf
    `<ellipse cx="58" cy="204" rx="32" ry="20" fill="${s.linAt([[0, "#f0b86c"], [0.6, "#c9823e"], [1, "#9a5a2a"]], 26, 184, 90, 220)}"/>`,
    `<path d="M40 190 Q52 204 66 188 M52 186 Q64 200 78 186" fill="none" stroke="#7a4424" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`,
    `<ellipse cx="124" cy="200" rx="36" ry="22" fill="${s.linAt([[0, "#e8a860"], [0.6, "#bf7638"], [1, "#8f5128"]], 88, 178, 160, 222)}"/>`,
    `<path d="M102 192 Q120 204 140 188 M112 214 Q128 220 142 212" fill="none" stroke="#6f3f22" stroke-width="3.2" stroke-linecap="round" opacity="0.6"/>`,
    // jar
    `<rect x="172" y="176" width="30" height="44" rx="7" fill="#fff3dc" opacity="0.7"/>`,
    `<rect x="172" y="194" width="30" height="26" rx="4" fill="#f2c25a"/>`,
    `<rect x="172" y="176" width="30" height="44" rx="7" fill="none" stroke="#c9925a" stroke-width="2.6"/>`,
    `<rect x="170" y="168" width="34" height="11" rx="4" fill="#e07a5a"/>`,
    // little plant
    `<path d="M214 198 L240 198 L236 220 L218 220 Z" fill="#7fb0a4"/>`,
    fernFrond(227, 200, 34, -100, -4, "#3a8a66", "#8acb93", 4, 0.34),
    fernFrond(227, 200, 30, -62, 4, "#4a9a74", "#9bd6a0", 4, 0.34),
    // hooks with garlic & dried herbs
    `<path d="M56 236 L56 262" stroke="#8a5432" stroke-width="2.6"/><circle cx="56" cy="278" r="17" fill="#fff7ea"/><path d="M48 266 Q56 272 64 266 M44 282 Q56 290 68 282" fill="none" stroke="#e0c9a8" stroke-width="2.4"/>`,
    `<path d="M92 236 L92 258" stroke="#8a5432" stroke-width="2.6"/><path d="M82 258 Q76 280 86 300 Q92 286 92 262 Q94 286 100 300 Q110 280 102 258 Z" fill="#d9a04a"/><path d="M92 260 L92 298" stroke="#8a5432" stroke-width="2.6"/>`,
    `<path d="M196 236 L196 258" stroke="#8a5432" stroke-width="2.6"/><ellipse cx="196" cy="272" rx="14" ry="18" fill="#c9a06a"/><path d="M190 258 L196 286 M202 258 L196 286" stroke="#8a6a42" stroke-width="2.2"/>`,
  );

  // brick oven
  const ovenClip = s.clipRaw(`<path d="M276 696 L276 452 Q276 286 396 286 Q516 286 516 452 L516 696 Z"/>`);
  s.add(
    `<ellipse cx="398" cy="700" rx="150" ry="18" fill="#3a1a10" opacity="0.35"/>`,
    `<path d="M276 696 L276 452 Q276 286 396 286 Q516 286 516 452 L516 696 Z" fill="${s.linAt([[0, "#e09468"], [0.45, "#c7704c"], [0.8, "#a4533c"], [1, "#7a3a30"]], 276, 286, 516, 700)}"/>`,
    `<g clip-path="${ovenClip}">`,
  );
  // brick rows
  for (let row = 0; row < 15; row++) {
    const by = 296 + row * 28;
    s.add(`<path d="M270 ${by} Q396 ${by + 6} 522 ${by}" fill="none" stroke="#7a3a2c" stroke-width="3" opacity="0.55"/>`);
    for (let bx = 286 + (row % 2 ? 28 : 0); bx < 520; bx += 58) {
      s.add(`<path d="M${bx} ${by} Q${bx + 2} ${by + 14} ${bx} ${by + 28}" fill="none" stroke="#7a3a2c" stroke-width="2.6" opacity="0.45"/>`);
    }
  }
  // warm brick highlights near mouth
  s.add(`<ellipse cx="396" cy="520" rx="140" ry="130" fill="#ffcf7a" opacity="0.16" filter="${s.blur(12)}"/>`);
  s.add(`</g>`);
  // arch ring bricks around mouth
  s.add(
    `<path d="M300 638 L300 494 Q300 404 396 404 Q492 404 492 494 L492 638" fill="none" stroke="#8a4434" stroke-width="14" opacity="0.85"/>`,
    `<path d="M300 638 L300 494 Q300 404 396 404 Q492 404 492 494 L492 638" fill="none" stroke="#e09a6a" stroke-width="4" opacity="0.5" stroke-dasharray="13 12"/>`,
  );
  // oven mouth
  s.add(
    s.halo(396, 548, 170, "#ffb057", 0.7, 0.42),
    `<path d="M318 636 L318 502 Q318 438 396 438 Q474 438 474 502 L474 636 Z" fill="#33160f"/>`,
    `<path d="M326 632 L326 504 Q326 448 396 448 Q466 448 466 504 L466 632 Z" fill="${s.radAt([[0, "#fff6c8"], [0.4, "#ffd070"], [0.75, "#f28a3a"], [1, "#b84824"]], 396, 590, 130)}"/>`,
    // flames behind loaf
    `<path d="M342 600 C334 572 352 558 358 536 C370 558 376 574 388 580 C392 558 404 540 414 520 C426 550 438 566 440 590 C450 570 462 562 468 552 C474 578 468 606 452 616 L342 616 Z" fill="#ffb04a" opacity="0.9"/>`,
    `<path d="M354 604 C348 584 362 572 368 556 C378 574 386 584 396 588 C400 572 408 560 416 546 C424 566 434 578 438 594 C446 582 452 578 458 572 C460 590 452 606 440 614 Z" fill="#ffe08a"/>`,
    // oven rack
    `<rect x="318" y="608" width="156" height="12" fill="#6b3a2c"/>`,
    `<rect x="318" y="608" width="156" height="4" fill="#b9794a"/>`,
    // loaf inside oven
    `<ellipse cx="396" cy="596" rx="58" ry="24" fill="#3f1e12" opacity="0.45"/>`,
  );
  // hero loaf inside oven
  s.add(
    `<ellipse cx="394" cy="592" rx="56" ry="30" fill="${s.radAt([[0, "#f6b55e"], [0.55, "#d9843a"], [1, "#a85a26"]], 380, 578, 72)}"/>`,
    `<path d="M354 586 Q394 548 438 584 Q416 574 396 570 Q374 574 354 586 Z" fill="#ffe09a" opacity="0.55"/>`,
    `<path d="M364 584 Q380 578 392 586 M386 574 Q404 568 418 578 M408 588 Q424 584 436 592" fill="none" stroke="#8a4a22" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M350 598 Q394 618 442 598" fill="none" stroke="#8f4a24" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    // embers & sparks
    `<circle cx="336" cy="624" r="4" fill="#fff0a8"/><circle cx="362" cy="628" r="3" fill="#ffe08a"/><circle cx="428" cy="628" r="3.4" fill="#fff0a8"/><circle cx="460" cy="622" r="3.6" fill="#ffe08a"/>`,
  );
  // steam rising from oven mouth
  s.add(
    steam(392, 436, 140, "#fff3e0", 0.42, 7, 1822),
    steam(430, 442, 110, "#fff3e0", 0.3, 5, 1823),
  );
  // oven base / stone ledge
  s.add(
    `<path d="M258 690 L534 690 L548 724 L244 724 Z" fill="${s.linAt([[0, "#c98a62"], [0.5, "#a5644a"], [1, "#7a4536"]], 258, 690, 258, 724)}"/>`,
    `<path d="M258 690 L534 690 L534 702 L258 702 Z" fill="#e8ac80" opacity="0.65"/>`,
    `<rect x="244" y="724" width="304" height="16" rx="4" fill="#7a4536"/>`,
    `<path d="M322 692 L322 722 M396 692 L396 722 M470 692 L470 722" stroke="#6b3a2c" stroke-width="3" opacity="0.55"/>`,
  );

  // floor
  s.add(
    `<rect x="0" y="708" width="600" height="92" fill="${s.linAt([[0, "#c9875e"], [0.5, "#a9664a"], [1, "#7a4434"]], 0, 708, 0, 800)}"/>`,
    `<rect x="0" y="706" width="600" height="10" fill="#6b3a28"/>`,
    `<path d="M0 742 L600 738 M0 774 L600 768" stroke="#63342a" stroke-width="3" opacity="0.5"/>`,
    `<path d="M110 716 L84 800 M260 716 L250 800 M420 716 L440 800 M560 716 L596 800" stroke="#63342a" stroke-width="2.6" opacity="0.4"/>`,
  );

  // baker figure
  const skin = "#f6c9a2";
  const blouse = "#7fb09a";
  const apron = s.linAt(
    [
      [0, "#fff6e6"],
      [0.5, "#f2e0c4"],
      [1, "#d2b48e"],
    ],
    100,
    410,
    200,
    740,
  );
  s.add(
    `<ellipse cx="146" cy="758" rx="86" ry="14" fill="#3a1a10" opacity="0.4"/>`,
    // skirt & legs
    `<path d="M122 700 L116 748 M172 700 L180 748" stroke="#d9a074" stroke-width="14" stroke-linecap="round"/>`,
    `<ellipse cx="114" cy="754" rx="20" ry="10" fill="#6b3a2c"/><ellipse cx="182" cy="754" rx="19" ry="10" fill="#6b3a2c"/>`,
    // apron skirt
    `<path d="M92 512 L196 512 L216 720 Q150 742 76 722 Z" fill="${apron}"/>`,
    `<path d="M92 512 L196 512 L197 538 L90 538 Z" fill="#e88a76" opacity="0.85"/>`,
    `<path d="M112 560 L110 706 M150 556 L150 720 M188 560 L192 706" stroke="#d9bfa0" stroke-width="3" opacity="0.65"/>`,
    // pocket with wooden spoon
    `<path d="M120 610 Q150 620 180 610 L176 654 Q150 662 124 654 Z" fill="#f7e8d2" stroke="#d2b48e" stroke-width="2.4"/>`,
    `<path d="M148 648 L162 590" stroke="#a8643c" stroke-width="6" stroke-linecap="round"/><ellipse cx="164" cy="584" rx="8" ry="11" fill="#c9824a"/>`,
    // blouse torso
    `<path d="M102 406 C96 448 98 488 108 520 L182 520 C194 484 196 442 184 404 Z" fill="${blouse}"/>`,
    `<path d="M102 470 Q146 486 190 470" fill="none" stroke="#5d8f7c" stroke-width="3" opacity="0.5"/>`,
    // neck & scarf
    `<rect x="132" y="374" width="26" height="30" rx="10" fill="${skin}"/>`,
    `<path d="M118 398 Q142 422 170 398 Q146 410 118 398 Z" fill="#e0755e"/>`,
    `<path d="M160 408 L186 434 L170 442 L150 414 Z" fill="#e0755e"/>`,
    // apron bib & straps
    `<path d="M114 412 L176 412 L186 524 L106 524 Z" fill="${apron}"/>`,
    `<path d="M114 412 L102 394 M176 412 L190 392" stroke="#d9bfa0" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M106 524 L186 524" stroke="#e88a76" stroke-width="7"/>`,
    `<circle cx="182" cy="448" r="6" fill="#e88a76"/>`,
    // head
    `<circle cx="148" cy="344" r="45" fill="${skin}"/>`,
    `<circle cx="180" cy="310" r="20" fill="#a8502e"/>`,
    `<path d="M104 346 C102 306 132 284 162 290 C184 294 196 314 192 338 C176 316 158 310 140 312 C126 318 114 330 104 346 Z" fill="#a8502e"/>`,
    `<path d="M110 326 C120 300 146 286 168 296" fill="none" stroke="#e88a5a" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    // face looking right
    `<ellipse cx="164" cy="346" rx="6" ry="7.5" fill="#33201a"/><ellipse cx="188" cy="346" rx="5" ry="7" fill="#33201a"/>`,
    `<circle cx="166" cy="343.6" r="2" fill="#fff"/><circle cx="190" cy="343.6" r="1.8" fill="#fff"/>`,
    `<path d="M154 332 Q164 326 174 332 M180 332 Q188 328 194 334" fill="none" stroke="#7a3f28" stroke-width="3" stroke-linecap="round"/>`,
    `<ellipse cx="150" cy="368" rx="11" ry="7" fill="#f28f7a" opacity="0.55"/>`,
    `<ellipse cx="186" cy="368" rx="9" ry="6" fill="#f28f7a" opacity="0.55"/>`,
    `<path d="M168 364 Q178 374 186 364" fill="none" stroke="#a85444" stroke-width="3.4" stroke-linecap="round"/>`,
    `<ellipse cx="180" cy="358" rx="8" ry="5" fill="#7a4a2c" opacity="0.85"/>`,
    // ear
    `<ellipse cx="118" cy="350" rx="8" ry="11" fill="${skin}"/><circle cx="114" cy="362" r="4" fill="#f2c25a"/>`,
    // flour smear on cheek
    `<ellipse cx="128" cy="360" rx="10" ry="5" fill="#fff" opacity="0.75"/>`,
    // apron flour dusting
    `<ellipse cx="120" cy="588" rx="18" ry="8" fill="#fff" opacity="0.55"/><ellipse cx="166" cy="682" rx="24" ry="10" fill="#fff" opacity="0.5"/>`,
  );

  // wooden peel + loaf
  s.add(
    `<ellipse cx="372" cy="628" rx="52" ry="12" fill="#3a1a10" opacity="0.3"/>`,
    `<path d="M212 498 L342 592" stroke="#a8643c" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M212 496 L340 589" stroke="#e0a06a" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
    `<ellipse cx="360" cy="602" rx="44" ry="20" fill="#b9794a" transform="rotate(26 360 602)"/>`,
    `<ellipse cx="358" cy="598" rx="42" ry="18" fill="#d99a62" transform="rotate(26 358 598)"/>`,
    // loaf on peel
    `<ellipse cx="356" cy="590" rx="34" ry="24" fill="${s.radAt([[0, "#f6bd6c"], [0.55, "#d98a40"], [1, "#a85c28"]], 346, 578, 48)}"/>`,
    `<path d="M332 582 Q356 560 382 580 Q364 572 356 568 Q344 574 332 582 Z" fill="#ffe2a0" opacity="0.6"/>`,
    `<path d="M338 584 Q350 576 360 586 M356 572 Q368 566 378 576 M366 590 Q378 586 386 594" fill="none" stroke="#8a4a22" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`,
    // steam from peel loaf
    steam(356, 562, 58, "#fff3e2", 0.5, 4.2, 1824),
  );

  // baker arms reaching to peel
  s.add(
    `<path d="M108 434 C120 474 158 494 208 500" fill="none" stroke="${blouse}" stroke-width="30" stroke-linecap="round"/>`,
    `<path d="M180 494 C190 500 202 502 212 502" fill="none" stroke="${skin}" stroke-width="21" stroke-linecap="round"/>`,
    `<ellipse cx="216" cy="500" rx="16" ry="13" fill="${skin}"/>`,
    `<path d="M174 436 C200 458 228 482 250 502" fill="none" stroke="${blouse}" stroke-width="30" stroke-linecap="round"/>`,
    `<path d="M236 492 C248 500 258 506 268 510" fill="none" stroke="${skin}" stroke-width="21" stroke-linecap="round"/>`,
    `<ellipse cx="270" cy="512" rx="16" ry="13" fill="${skin}"/>`,
    // rolled cuffs
    `<ellipse cx="242" cy="496" rx="15" ry="11" fill="#a8d0be" transform="rotate(38 242 496)"/>`,
    `<ellipse cx="166" cy="490" rx="15" ry="11" fill="#a8d0be" transform="rotate(14 166 490)"/>`,
    // flour on hands
    `<ellipse cx="216" cy="496" rx="9" ry="5" fill="#fff" opacity="0.8"/><ellipse cx="270" cy="508" rx="9" ry="5" fill="#fff" opacity="0.8"/>`,
    `<circle cx="206" cy="510" r="2.4" fill="#fff" opacity="0.85"/><circle cx="238" cy="522" r="2" fill="#fff" opacity="0.8"/><circle cx="284" cy="498" r="2.2" fill="#fff" opacity="0.8"/>`,
  );
  // flour dust cloud
  s.add(
    s.halo(224, 508, 90, "#fff8ec", 0.5, 0.35),
    scatter(1825, 28, [166, 438, 318, 566], ["#fffaf0", "#fff3dc"], 1.4, 4.4, 0.35, 0.85),
  );

  // cat in warm light patch
  const catFur = s.linAt(
    [
      [0, "#f6b26a"],
      [0.55, "#e08a48"],
      [1, "#b8642e"],
    ],
    500,
    620,
    560,
    760,
  );
  s.add(
    `<ellipse cx="530" cy="764" rx="62" ry="12" fill="#3a1a10" opacity="0.4"/>`,
    `<ellipse cx="528" cy="730" rx="70" ry="30" fill="#ffd98a" opacity="0.22" filter="${s.blur(6)}"/>`,
    // tail
    `<path d="M552 748 C596 746 604 714 580 696 C592 720 576 730 548 728 Z" fill="#d07a3c"/>`,
    `<path d="M582 706 Q590 712 588 722" fill="none" stroke="#f6c88a" stroke-width="8" stroke-linecap="round" opacity="0.8"/>`,
    // body
    `<path d="M490 760 C484 716 496 678 530 672 C562 676 574 714 568 760 Z" fill="${catFur}"/>`,
    `<ellipse cx="526" cy="710" rx="22" ry="30" fill="#fff3dc"/>`,
    // front paws
    `<ellipse cx="508" cy="758" rx="15" ry="10" fill="#f6c88a"/><ellipse cx="544" cy="758" rx="15" ry="10" fill="#f6c88a"/>`,
    `<path d="M502 756 L504 764 M510 754 L512 764 M538 754 L540 764 M546 756 L548 764" stroke="#a85a2c" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`,
    // stripes
    `<path d="M494 704 Q506 712 516 704 M490 722 Q502 730 512 722 M566 698 Q556 708 548 700 M568 718 Q558 726 548 718" fill="none" stroke="#a85a2c" stroke-width="4.5" stroke-linecap="round" opacity="0.6"/>`,
    // head
    `<path d="M492 650 L494 622 L514 636 Z" fill="#e8944a"/><path d="M497 646 L498 630 L509 638 Z" fill="#f4b0a0"/>`,
    `<path d="M530 634 L552 620 L556 648 Z" fill="#e8944a"/><path d="M537 636 L548 628 L550 643 Z" fill="#f4b0a0"/>`,
    `<circle cx="522" cy="660" r="32" fill="${catFur}"/>`,
    `<path d="M508 642 Q514 648 520 642 Q526 648 532 642" fill="none" stroke="#a85a2c" stroke-width="3.6" stroke-linecap="round"/>`,
    `<ellipse cx="508" cy="658" rx="6.5" ry="7.5" fill="#3f3a2a"/><ellipse cx="509" cy="659" rx="4.6" ry="5.8" fill="#e8c04a"/><ellipse cx="509" cy="659" rx="2.2" ry="5" fill="#2a1c16"/><circle cx="507.4" cy="656.4" r="1.6" fill="#fff"/>`,
    `<ellipse cx="536" cy="658" rx="6.5" ry="7.5" fill="#3f3a2a"/><ellipse cx="537" cy="659" rx="4.6" ry="5.8" fill="#e8c04a"/><ellipse cx="537" cy="659" rx="2.2" ry="5" fill="#2a1c16"/><circle cx="535.4" cy="656.4" r="1.6" fill="#fff"/>`,
    `<ellipse cx="521" cy="676" rx="16" ry="11" fill="#fff3dc"/>`,
    `<path d="M518 670 Q521 668 524 670 Q523 675 521 676 Q519 675 518 670 Z" fill="#e58a7a"/>`,
    `<path d="M521 676 Q516 681 512 677 M521 676 Q526 681 530 677" fill="none" stroke="#7a4c38" stroke-width="2.2" stroke-linecap="round"/>`,
    `<g stroke="#fff8ea" stroke-width="1.8" stroke-linecap="round" opacity="0.9"><path d="M507 674 L484 670 M507 678 L482 680 M508 682 L488 690 M535 674 L558 670 M535 678 L560 680 M534 682 L554 690"/></g>`,
    `<ellipse cx="521" cy="706" rx="19" ry="12" fill="#f6c88a" opacity="0.85"/>`,
  );

  // warm light shaft & foreground flour
  s.add(lightShaft(s, [[396, 438], [300, 200], [600, 120]], "#ffe3a8", 0.14, 14));
  s.add(scatter(1826, 18, [30, 716, 250, 790], ["#fff8ec", "#fff0d8"], 1.6, 4, 0.35, 0.75));
  s.add(dust(1827, 20, [260, 360], [470, 600], 110, ["#fff3d0", "#ffe2a0"], { rMin: 1, rMax: 2.8, sparkle: 0.28, oMin: 0.25, oMax: 0.75 }));

  s.vignette(0.28, "#2e120c");
}

/* ================================================================== */
/* 183 — The Afternoon Nap                                             */
/* ================================================================== */

export function card183(s: Scene): void {
  const sky = s.lin([
    [0, "#a9dedb"],
    [0.45, "#d9efd9"],
    [0.75, "#f9e8bc"],
    [1, "#f6d092"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(318, 170, 250, "#fff6cf", 0.85, 0.32));
  s.add(`<circle cx="318" cy="170" r="44" fill="#fff8dc"/>`);
  s.add(`<circle cx="318" cy="170" r="62" fill="none" stroke="#fff3c4" stroke-width="4" opacity="0.45"/>`);
  s.add(cloud(128, 198, 104, "#ffffff", 0.7), cloud(486, 160, 86, "#ffffff", 0.6), cloud(420, 256, 66, "#fff8e8", 0.55));
  // distant hills & orchard
  s.add(ridge([[0, 586], [120, 552], [250, 574], [380, 542], [500, 566], [600, 548]], "#9cc79c", 760, { opacity: 0.9 }));
  s.add(ridge([[0, 632], [130, 600], [270, 620], [400, 590], [530, 612], [600, 598]], "#7db08a", 760));
  // distant tiny farmhouse & trees
  s.add(
    `<g transform="translate(392 566)"><rect x="-16" y="-18" width="32" height="22" fill="#e8c9a0"/><path d="M-22 -18 L0 -34 L22 -18 Z" fill="#c96a4a"/><rect x="-6" y="-10" width="8" height="8" fill="#ffd27a"/><rect x="8" y="-32" width="6" height="14" fill="#a85a44"/></g>`,
    ...[
      [58, 572, 24],
      [98, 584, 20],
      [142, 578, 22],
      [486, 570, 24],
      [528, 582, 22],
      [566, 574, 20],
    ].map(([tx, ty, tr]) => `<circle cx="${tx}" cy="${ty}" r="${tr}" fill="#5f9a72"/><rect x="${tx - 2.5}" y="${ty + tr - 4}" width="5" height="${tr * 0.7}" fill="#7a4a30"/>`),
  );
  // meadow
  s.add(ridge([[0, 674], [130, 648], [280, 668], [430, 640], [600, 662]], s.lin([[0, "#90bf6a"], [1, "#5f9a64"]]), 820));
  s.add(ridge([[0, 742], [150, 716], [310, 736], [470, 710], [600, 730]], s.lin([[0, "#78ad5e"], [1, "#447d56"]]), 820));

  // trees: trunks & branches
  const trunkG = s.linAt(
    [
      [0, "#4a2c22"],
      [0.5, "#6b4130"],
      [1, "#8f5a3c"],
    ],
    0,
    300,
    140,
    800,
  );
  s.add(
    // left apple tree
    `<path d="M-10 810 C24 720 40 620 46 520 C50 450 42 400 28 330 L106 318 C100 400 108 470 104 540 C98 640 112 730 144 810 Z" fill="${trunkG}"/>`,
    `<path d="M68 360 C66 450 76 540 86 630 C90 690 100 750 116 806" fill="none" stroke="#3a2119" stroke-width="5" opacity="0.5"/>`,
    `<path d="M84 370 C84 460 96 540 108 630" fill="none" stroke="#b07a52" stroke-width="4" opacity="0.45"/>`,
    `<path d="M98 520 C136 494 172 472 214 444 L224 462 C182 492 144 514 104 544 Z" fill="#5e3a2a"/>`,
    `<path d="M94 540 C120 462 150 400 196 350" fill="none" stroke="#5e3a2a" stroke-width="13" stroke-linecap="round"/>`,
    // right apple tree
    `<path d="M616 810 C590 720 578 620 574 524 C570 452 580 398 594 332 L512 322 C518 402 510 472 512 544 C518 644 502 732 474 810 Z" fill="${trunkG}"/>`,
    `<path d="M546 362 C548 452 538 542 528 632 C524 692 514 752 498 806" fill="none" stroke="#3a2119" stroke-width="5" opacity="0.5"/>`,
    `<path d="M528 370 C528 460 516 540 504 630" fill="none" stroke="#b07a52" stroke-width="4" opacity="0.45"/>`,
    `<path d="M510 500 C478 472 446 450 410 422 L400 440 C436 470 472 492 506 522 Z" fill="#5e3a2a"/>`,
    `<path d="M514 520 C488 446 456 392 412 350" fill="none" stroke="#5e3a2a" stroke-width="12" stroke-linecap="round"/>`,
  );

  // canopy foliage
  const canA = ["#2f6b4a", "#3f8056", "#549a62", "#6cae6a"];
  s.add(
    foliageCluster(44, 96, 118, canA, 1831, 15),
    foliageCluster(186, 54, 96, canA, 1832, 13),
    foliageCluster(86, 240, 88, canA, 1833, 11),
    foliageCluster(556, 76, 116, canA, 1834, 15),
    foliageCluster(432, 46, 96, canA, 1835, 13),
    foliageCluster(548, 232, 86, canA, 1836, 11),
  );
  s.add(
    foliageCluster(110, 110, 46, ["#82bd6e", "#a4d27c", "#6cae6a"], 1837, 8),
    foliageCluster(480, 96, 46, ["#82bd6e", "#a4d27c", "#6cae6a"], 1838, 8),
    foliageCluster(170, 250, 34, ["#82bd6e", "#a4d27c"], 1839, 6),
    foliageCluster(452, 244, 34, ["#82bd6e", "#a4d27c"], 1840, 6),
  );
  // leaf details in canopy
  for (const [lx, ly, la, lc] of [[60, 150, 30, "#8fc978"], [130, 76, -20, "#a8d684"], [236, 118, 50, "#6fae66"], [300, 72, -40, "#8fc978"], [352, 100, 20, "#a8d684"], [410, 138, -30, "#6fae66"], [500, 160, 40, "#8fc978"], [560, 120, -50, "#a8d684"], [90, 300, 24, "#8fc978"], [520, 292, -24, "#8fc978"]] as const) {
    s.add(leaf(lx, ly, 26, la, lc, "#c9e8a2"));
  }
  // apples in branches
  const apple = (ax: number, ay: number, ar: number, c1: string, rot = 0) =>
    `<g transform="translate(${ax} ${ay}) rotate(${rot})">` +
    `<path d="M0 -${ar} L0 -${ar - 6}" stroke="#5e3a2a" stroke-width="2.6" stroke-linecap="round"/>` +
    `<ellipse cx="6" cy="-${ar + 2}" rx="${ar * 0.56}" ry="${ar * 0.26}" fill="#5f9a58" transform="rotate(-24 6 -${ar + 2})"/>` +
    `<circle cx="0" cy="0" r="${ar}" fill="${c1}"/>` +
    `<ellipse cx="${-ar * 0.32}" cy="${-ar * 0.28}" rx="${ar * 0.34}" ry="${ar * 0.24}" fill="#fff3c8" opacity="0.45" transform="rotate(-30 ${-ar * 0.32} ${-ar * 0.28})"/>` +
    `</g>`;
  s.add(
    apple(86, 186, 13, "#e2563f"),
    apple(126, 128, 12, "#f08a3a"),
    apple(232, 96, 12, "#e2563f", 10),
    apple(300, 132, 11, "#f2b23a"),
    apple(352, 78, 12, "#e2563f", -8),
    apple(462, 96, 13, "#e2563f"),
    apple(520, 150, 12, "#f08a3a", 12),
    apple(414, 190, 11, "#e2563f", -6),
    apple(532, 262, 12, "#e2563f"),
    apple(70, 290, 12, "#f2b23a", 6),
    apple(478, 294, 11, "#f08a3a", -10),
    apple(168, 204, 10, "#e2563f", 8),
  );

  // hammock (ropes & back body)
  s.add(
    `<path d="M104 464 L190 450" stroke="#b9794a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M508 452 L448 448" stroke="#b9794a" stroke-width="6" stroke-linecap="round"/>`,
    `<ellipse cx="316" cy="732" rx="168" ry="22" fill="#2d4a32" opacity="0.28"/>`,
    // hammock body
    `<path d="M180 444 C232 512 392 514 446 440 L458 472 C408 612 224 620 172 480 Z" fill="#fff3dc"/>`,
    `<path d="M180 444 C232 512 392 514 446 440 L450 452 C396 524 234 524 176 460 Z" fill="#e07a6a"/>`,
    `<path d="M176 474 C228 548 390 550 452 468 L456 486 C394 566 228 564 172 492 Z" fill="#5d9e96"/>`,
    `<path d="M172 504 C220 576 392 578 456 500 L458 518 C396 596 220 594 170 522 Z" fill="#f2b84a"/>`,
    `<path d="M170 534 C218 600 392 602 456 530 L454 548 C392 618 220 616 170 552 Z" fill="#e07a6a"/>`,
    // hammock rim shadow / highlight
    `<path d="M180 444 C232 512 392 514 446 440" fill="none" stroke="#fff6e6" stroke-width="5" opacity="0.8"/>`,
    `<path d="M172 480 C224 620 408 612 458 472" fill="none" stroke="#b95a4a" stroke-width="3" opacity="0.55"/>`,
  );
  // fringes at ends
  for (const [fx, fy, ang] of [[182, 452, 150], [188, 470, 162], [180, 488, 174], [446, 446, 28], [452, 464, 16], [450, 482, 6]] as const) {
    s.add(`<path d="M${fx} ${fy} l${f(Math.cos((ang * Math.PI) / 180) * 20)} ${f(Math.sin((ang * Math.PI) / 180) * 20)}" stroke="#f2d9b4" stroke-width="4" stroke-linecap="round"/>`);
  }

  // pillow
  s.add(
    `<g transform="rotate(-10 246 452)">` +
      `<path d="M200 430 Q242 414 288 428 Q302 452 288 476 Q242 488 200 474 Q186 452 200 430 Z" fill="#fff6e6"/>` +
      `<path d="M206 440 Q244 430 284 440 M206 466 Q246 474 284 464" fill="none" stroke="#5d9e96" stroke-width="4" opacity="0.6"/>` +
      `<path d="M214 446 Q244 452 278 444" fill="none" stroke="#e07a6a" stroke-width="3" opacity="0.6"/>` +
      `</g>`,
  );

  // child
  const skin = "#f8cfa8";
  s.add(
    // legs & shorts
    `<path d="M380 486 C402 480 420 470 434 456 L448 470 C430 490 406 502 382 506 Z" fill="#e07a6a"/>`,
    `<path d="M430 460 C446 448 460 438 474 434" fill="none" stroke="${skin}" stroke-width="18" stroke-linecap="round"/>`,
    `<path d="M438 486 C452 476 464 464 478 458" fill="none" stroke="${skin}" stroke-width="18" stroke-linecap="round"/>`,
    `<ellipse cx="480" cy="430" rx="15" ry="9" fill="${skin}" transform="rotate(-22 480 430)"/>`,
    `<ellipse cx="485" cy="456" rx="15" ry="9" fill="${skin}" transform="rotate(-22 485 456)"/>`,
    // torso shirt
    `<path d="M288 458 C318 442 364 450 392 476 C400 494 390 512 372 514 C342 514 302 496 282 478 Z" fill="#8fc0b4"/>`,
    `<path d="M300 470 Q336 462 372 480 M306 486 Q340 482 372 498" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.65"/>`,
    // arm resting/hanging over edge
    `<path d="M384 480 C408 494 424 514 424 542" fill="none" stroke="#8fc0b4" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M424 536 C426 552 426 564 422 574" fill="none" stroke="${skin}" stroke-width="15" stroke-linecap="round"/>`,
    `<ellipse cx="421" cy="580" rx="11" ry="13" fill="${skin}"/>`,
    `<path d="M416 584 L417 592 M422 584 L422 592" stroke="#c98a5c" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`,
    // head
    `<circle cx="270" cy="448" r="35" fill="${skin}"/>`,
    `<path d="M234 448 C230 416 258 398 284 404 C304 410 312 432 306 454 C294 434 278 426 262 424 C252 428 242 438 234 448 Z" fill="#7a4a2e"/>`,
    `<path d="M292 410 Q302 410 310 404 Q306 420 290 422 Z" fill="#7a4a2e"/>`,
    `<path d="M248 452 Q256 458 264 452" fill="none" stroke="#3a251f" stroke-width="3.4" stroke-linecap="round"/>`,
    `<path d="M280 452 Q288 458 296 452" fill="none" stroke="#3a251f" stroke-width="3.4" stroke-linecap="round"/>`,
    `<path d="M260 470 Q272 480 284 468" fill="none" stroke="#b5544a" stroke-width="3.2" stroke-linecap="round"/>`,
    `<ellipse cx="250" cy="466" rx="9" ry="5.5" fill="#f28f7a" opacity="0.55"/><ellipse cx="290" cy="466" rx="9" ry="5.5" fill="#f28f7a" opacity="0.55"/>`,
    `<path d="M270 458 Q272 462 274 458" fill="none" stroke="#c98a6a" stroke-width="2.4" stroke-linecap="round"/>`,
    dot(258, 462, 1.5, "#c9865c"), dot(264, 466, 1.5, "#c9865c"), dot(280, 464, 1.5, "#c9865c"),
    // little flower tucked in hair
    flowerHead(240, 418, 10, "#fff3dc", "#f2b84a", 5, 15),
  );

  // cat sleeping on child's chest
  s.add(
    `<g transform="translate(340 480) rotate(-6)">` +
      `<ellipse cx="0" cy="2" rx="37" ry="27" fill="${s.linAt([[0, "#cfc6d8"], [0.55, "#a89cb8"], [1, "#7a6f92"]], -30, -20, 30, 26)}"/>` +
      `<path d="M-26 -10 Q-14 -2 -4 -10 M-28 6 Q-16 14 -4 6" fill="none" stroke="#7a6f92" stroke-width="4.4" stroke-linecap="round" opacity="0.65"/>` +
      // tail wrapping
      `<path d="M-30 10 C-34 28 4 34 26 20" fill="none" stroke="#857aa0" stroke-width="12" stroke-linecap="round"/>` +
      `<path d="M-14 26 L-12 34 M0 28 L0 35 M14 26 L16 33" stroke="#5f5578" stroke-width="3.4" stroke-linecap="round"/>` +
      // head
      `<path d="M16 -16 L18 -34 L32 -22 Z" fill="#a89cb8"/><path d="M20 -18 L21 -28 L28 -22 Z" fill="#f2b0b8"/>` +
      `<path d="M40 -20 L52 -32 L52 -12 Z" fill="#a89cb8"/><path d="M42 -20 L49 -26 L49 -16 Z" fill="#f2b0b8"/>` +
      `<circle cx="31" cy="-4" r="21" fill="#c9bfd8"/>` +
      `<path d="M22 -4 Q26 0 30 -4 M34 -4 Q38 0 42 -4" fill="none" stroke="#3a2f48" stroke-width="2.6" stroke-linecap="round"/>` +
      `<path d="M29 4 Q31 2 33 4 Q32 8 31 8 Q30 8 29 4 Z" fill="#e58a9a"/>` +
      `<path d="M31 8 Q28 11 25 9 M31 8 Q34 11 37 9" fill="none" stroke="#5a4f70" stroke-width="1.8" stroke-linecap="round"/>` +
      `<g stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity="0.85"><path d="M22 4 L4 2 M22 8 L2 10 M40 4 L58 2 M40 8 L60 10"/></g>` +
      `<ellipse cx="-8" cy="14" rx="10" ry="7" fill="#e8e0f0"/>` +
      `</g>`,
  );
  // open book on hammock
  s.add(
    `<g transform="translate(396 528) rotate(8)">` +
      `<path d="M-30 -8 L0 -2 L0 18 L-30 12 Z" fill="#fff6e6"/><path d="M30 -8 L0 -2 L0 18 L30 12 Z" fill="#f2e2c8"/>` +
      `<path d="M-30 -8 L0 -2 L0 18 L-30 12 Z" fill="none" stroke="#c96a54" stroke-width="3"/>` +
      `<path d="M30 -8 L0 -2 L0 18 L30 12 Z" fill="none" stroke="#c96a54" stroke-width="3"/>` +
      `<path d="M-24 -2 L-4 3 M-24 4 L-4 9 M6 3 L26 -2 M6 9 L26 4" stroke="#c9926a" stroke-width="2" opacity="0.6"/>` +
      `</g>`,
  );
  // tiny nap sparkles above cat
  s.add(sparkle(404, 428, 8, "#fff6d8", 0.85, 10), sparkle(430, 406, 6, "#fff6d8", 0.75, -8), sparkle(384, 404, 5, "#fff6d8", 0.7, 20));

  // dappled light & breeze swirls
  s.add(
    `<path d="M170 300 C210 286 240 300 262 286" fill="none" stroke="#fff8e0" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M456 342 C480 326 508 334 524 316" fill="none" stroke="#fff8e0" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
    lightShaft(s, [[318, 170], [250, 640], [420, 660]], "#fff3c0", 0.22, 12),
  );
  // drifting leaves
  for (const [lx, ly, lr, lc] of [[196, 356, -20, "#7fb86a"], [436, 350, 30, "#8fc978"], [538, 380, -40, "#a8d684"], [70, 430, 15, "#8fc978"], [300, 320, 50, "#b2dc8c"], [560, 500, -15, "#7fb86a"]] as const) {
    s.add(leaf(lx, ly, 24, lr, lc, "#d9f0b8"));
  }

  // foreground meadow flowers & basket
  s.add(
    s.halo(316, 700, 160, "#fff0c0", 0.35, 0.45),
  );
  // picnic basket bottom-left
  s.add(
    `<g transform="translate(86 746)">` +
      `<ellipse cx="0" cy="34" rx="66" ry="12" fill="#2d4a32" opacity="0.35"/>` +
      `<path d="M-46 -22 Q0 -64 46 -22" fill="none" stroke="#b9794a" stroke-width="8" stroke-linecap="round"/>` +
      `<path d="M-52 -18 L52 -18 L44 30 Q0 40 -44 30 Z" fill="${s.linAt([[0, "#d99a62"], [1, "#9a5e36"]], -52, -18, 52, 34)}"/>` +
      `<path d="M-52 -18 L52 -18 L50 -6 L-50 -6 Z" fill="#e8b47e"/>` +
      `<path d="M-34 4 L-30 32 M-12 6 L-10 36 M12 6 L10 36 M34 4 L30 32" stroke="#7a4626" stroke-width="3.4" opacity="0.6"/>` +
      `<path d="M-52 -4 L52 -4 M-46 14 L46 14" stroke="#7a4626" stroke-width="3" opacity="0.5"/>` +
      `<circle cx="-22" cy="-22" r="17" fill="#e2563f"/><circle cx="14" cy="-24" r="16" fill="#f2b23a"/><circle cx="30" cy="-14" r="14" fill="#e2563f"/>` +
      `<path d="M-28 -34 L-24 -40" stroke="#5e3a2a" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M-32 -30 Q-34 -40 -26 -42" fill="none" stroke="#5f9a58" stroke-width="5" stroke-linecap="round"/>` +
      `</g>`,
  );
  // grass & wildflowers foreground
  for (const [gx, gy, gs, gc] of [[36, 790, 42, "#3f7550"], [140, 792, 46, "#3f7550"], [214, 782, 38, "#4f8a5a"], [300, 796, 44, "#3f7550"], [386, 788, 40, "#4f8a5a"], [470, 794, 46, "#3f7550"], [556, 786, 42, "#4f8a5a"]] as const) {
    s.add(grassTuft(gx, gy, gs, gc));
  }
  s.add(
    wildflower(250, 790, 44, 12, "#fff3dc", "#f2b84a", "#3f7550", 7, 3),
    wildflower(332, 786, 38, 11, "#ffd9e0", "#f2b84a", "#3f7550", 6, -4),
    wildflower(430, 790, 42, 12, "#fff3dc", "#f2b84a", "#3f7550", 7, 4),
    wildflower(512, 782, 36, 10, "#ffd9e0", "#f2b84a", "#3f7550", 6, -3),
    wildflower(184, 778, 34, 10, "#fff3dc", "#e8a03a", "#3f7550", 6, 2),
    wildflower(590, 790, 40, 11, "#ffd9e0", "#f2b84a", "#3f7550", 6, -4),
  );
  // butterflies
  s.add(
    `<g transform="translate(486 354) rotate(-16)"><ellipse cx="-8" cy="-5" rx="9" ry="11" fill="#ffd27a" opacity="0.9"/><ellipse cx="8" cy="-5" rx="9" ry="11" fill="#ffe0a0" opacity="0.9"/><ellipse cx="-6" cy="7" rx="6" ry="7" fill="#f2b84a" opacity="0.85"/><ellipse cx="6" cy="7" rx="6" ry="7" fill="#ffd27a" opacity="0.85"/><rect x="-1.3" y="-9" width="2.6" height="20" rx="1.3" fill="#5a3a2a"/></g>`,
    `<g transform="translate(152 318) rotate(14) scale(0.8)"><ellipse cx="-8" cy="-5" rx="9" ry="11" fill="#fff3dc" opacity="0.9"/><ellipse cx="8" cy="-5" rx="9" ry="11" fill="#ffe9c0" opacity="0.9"/><ellipse cx="-6" cy="7" rx="6" ry="7" fill="#ffe0c0" opacity="0.85"/><ellipse cx="6" cy="7" rx="6" ry="7" fill="#fff3dc" opacity="0.85"/><rect x="-1.3" y="-9" width="2.6" height="20" rx="1.3" fill="#5a3a2a"/></g>`,
  );

  s.vignette(0.24, "#1e3a22");
}

/* ================================================================== */
/* 184 — The Spice Shelf                                               */
/* ================================================================== */

export function card184(s: Scene): void {
  const wallG = s.lin([
    [0, "#fce6c4"],
    [0.45, "#f4cb98"],
    [1, "#e2ab78"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wallG}"/>`);
  s.add(s.halo(560, 70, 280, "#fff2c8", 0.75, 0.4));
  // backsplash tiles
  const tileG = s.lin([
    [0, "#74aca2"],
    [0.5, "#5f9a90"],
    [1, "#4a837d"],
  ]);
  s.add(`<rect x="0" y="500" width="600" height="168" fill="${tileG}"/>`);
  for (let r = 0; r < 4; r++) {
    const y = 500 + r * 42;
    for (let c = 0; c < 14; c++) {
      const x = -6 + c * 45;
      if ((r * 3 + c * 5) % 7 === 0) {
        s.add(`<rect x="${x}" y="${y}" width="42" height="39" rx="4" fill="#a8d4c6" opacity="0.5"/>`);
      } else if ((r * 2 + c * 3) % 11 === 0) {
        s.add(`<rect x="${x}" y="${y}" width="42" height="39" rx="4" fill="#3f7672" opacity="0.45"/>`);
      }
    }
  }
  s.add(
    `<path d="M0 542 H600 M0 584 H600 M0 626 H600 M0 668 H600" stroke="#d8ece2" stroke-width="3" opacity="0.4"/>`,
    `<path d="M-6 500 V668 M39 500 V668 M84 500 V668 M129 500 V668 M174 500 V668 M219 500 V668 M264 500 V668 M309 500 V668 M354 500 V668 M399 500 V668 M444 500 V668 M489 500 V668 M534 500 V668 M579 500 V668" stroke="#d8ece2" stroke-width="3" opacity="0.35"/>`,
    `<path d="M0 500 H600" stroke="#f6e2c4" stroke-width="8"/>`,
    `<path d="M0 504 H600" stroke="#c9925a" stroke-width="3" opacity="0.6"/>`,
  );
  // sunlit sheen on tiles
  s.add(`<path d="M340 500 L520 500 L430 668 L270 668 Z" fill="#fff6d8" opacity="0.16"/>`);

  // shelves
  const boardG = s.linAt(
    [
      [0, "#cf9158"],
      [0.5, "#ab6b3e"],
      [1, "#7c4828"],
    ],
    200,
    240,
    200,
    262,
  );
  for (const by of [244, 390, 536]) {
    s.add(
      `<rect x="200" y="${by + 12}" width="12" height="24" rx="3" fill="#8a5432"/>`,
      `<path d="M214 ${by + 14} L214 ${by + 38} L236 ${by + 14} Z" fill="#945a34"/>`,
      `<path d="M580 ${by + 14} L580 ${by + 38} L558 ${by + 14} Z" fill="#945a34"/>`,
      `<rect x="196" y="${by}" width="394" height="15" rx="5" fill="${boardG}"/>`,
      `<rect x="196" y="${by + 2}" width="394" height="4" rx="2" fill="#edb782" opacity="0.72"/>`,
      `<rect x="196" y="${by + 12}" width="394" height="4" fill="#5e341e" opacity="0.55"/>`,
    );
  }
  // little shelf top decor: small trailing plant & bowl
  s.add(
    `<path d="M552 244 L584 244 L580 222 L556 222 Z" fill="#e8896a"/>`,
    `<rect x="550" y="216" width="36" height="9" rx="4" fill="#c96a54"/>`,
    fernFrond(568, 220, 34, -100, -4, "#3a8a66", "#8acb93", 4, 0.32),
    fernFrond(568, 220, 28, -60, 4, "#357f5e", "#7cc48a", 4, 0.32),
    `<path d="M540 226 C556 240 542 260 524 254" fill="none" stroke="#4a9a74" stroke-width="4" stroke-linecap="round"/>`,
    leaf(532, 248, 18, 150, "#4a9a74", "#9bd6a0"),
    leaf(522, 256, 16, 110, "#357f5e", "#7cc48a"),
  );

  // jars — top shelf (base 244)
  s.add(
    spiceJar(252, 244, 40, 92, "#d94f3a", "#c9925a", "#fff3dc", "#d94f3a", "star"),
    spiceJar(306, 244, 42, 104, "#f2b02e", "#e0b06a", "#fff3dc", "#d9822a", "dot"),
    spiceJar(362, 244, 38, 88, "#7fa84a", "#c9925a", "#fff8e8", "#4f8a4a", "leaf"),
    spiceJar(416, 244, 44, 102, "#f08a2a", "#e0b06a", "#fff3dc", "#e07a2a", "star"),
    spiceJar(472, 244, 40, 94, "#a8643a", "#c9925a", "#fff3dc", "#8a5434", "seed"),
    spiceJar(524, 244, 42, 106, "#d9707a", "#e0b06a", "#fff3dc", "#c95a6a", "dot"),
  );
  // middle shelf (base 390)
  s.add(
    spiceJar(246, 390, 44, 100, "#e2a02e", "#e0b06a", "#fff3dc", "#c9822a", "star"),
    spiceJar(306, 390, 40, 88, "#c9482e", "#c9925a", "#fff8e8", "#c9482e", "chili"),
    spiceJar(362, 390, 42, 98, "#e8c04a", "#e0b06a", "#fff3dc", "#c99a2a", "dot"),
    spiceJar(420, 390, 38, 84, "#6aa86a", "#c9925a", "#fff3dc", "#4f8a4a", "leaf"),
    spiceJar(476, 390, 42, 96, "#9c5e38", "#c9925a", "#fff3dc", "#7a4626", "anise"),
    spiceJar(530, 390, 42, 100, "#f2d9a8", "#e0b06a", "#fff3dc", "#c9a06a", "seed"),
  );
  // small stacked tins right side of middle shelf
  s.add(
    `<rect x="560" y="366" width="28" height="24" rx="4" fill="#5d9e96"/><rect x="558" y="360" width="32" height="8" rx="3" fill="#3f7b76"/>`,
    `<rect x="562" y="344" width="24" height="18" rx="4" fill="#e07a6a"/><rect x="560" y="340" width="28" height="6" rx="3" fill="#c95f52"/>`,
    `<circle cx="574" cy="378" r="5" fill="#fff3dc" opacity="0.6"/>`,
  );
  // lower shelf (base 536)
  s.add(
    spiceJar(248, 536, 40, 86, "#e87a3a", "#c9925a", "#fff3dc", "#d96a2a", "dot"),
    spiceJar(300, 536, 42, 94, "#8fb06a", "#e0b06a", "#fff8e8", "#5f8a4a", "leaf"),
    spiceJar(354, 536, 40, 84, "#e2a84a", "#c9925a", "#fff3dc", "#c9882a", "star"),
    spiceJar(410, 536, 42, 96, "#d96a7a", "#e0b06a", "#fff3dc", "#c95a6a", "anise"),
    spiceJar(468, 536, 38, 84, "#7a523a", "#c9925a", "#fff8e8", "#5f3a2a", "seed"),
    spiceJar(524, 536, 42, 98, "#f2a02e", "#e0b06a", "#fff3dc", "#e08a2a", "chili"),
  );
  s.add(
    `<ellipse cx="576" cy="532" rx="18" ry="5" fill="#f6ead2"/><ellipse cx="576" cy="524" rx="18" ry="5" fill="#e88a6a"/><ellipse cx="576" cy="516" rx="18" ry="5" fill="#5d9e96"/>`,
  );
  // hanging utensils under lower shelf
  s.add(
    `<path d="M280 552 L280 588" stroke="#b9794a" stroke-width="4"/><ellipse cx="280" cy="606" rx="16" ry="20" fill="none" stroke="#c98852" stroke-width="5"/><path d="M272 596 L288 616 M288 596 L272 616" stroke="#c98852" stroke-width="3" opacity="0.7"/>`,
    `<path d="M320 552 L320 592" stroke="#b9794a" stroke-width="4"/><ellipse cx="320" cy="610" rx="14" ry="18" fill="#c9824a"/><path d="M320 598 L320 622" stroke="#8a5434" stroke-width="4"/>`,
    `<path d="M386 552 L386 582" stroke="#b9794a" stroke-width="3"/><path d="M380 582 Q374 604 384 620 Q390 608 390 584 Q392 608 398 620 Q406 604 398 582 Z" fill="#d9a04a"/><path d="M390 584 L390 616" stroke="#8a5432" stroke-width="2.4"/>`,
  );

  // cook
  const skinC = "#f4c69e";
  const blouseC = "#fbe8c8";
  const apronC = s.linAt(
    [
      [0, "#6fb0a6"],
      [0.5, "#4f948c"],
      [1, "#357673"],
    ],
    84,
    500,
    194,
    670,
  );
  s.add(
    `<ellipse cx="140" cy="744" rx="92" ry="16" fill="#3a1c10" opacity="0.32"/>`,
    // torso blouse
    `<path d="M80 666 C68 594 74 520 100 486 C118 464 154 462 172 484 C198 514 200 590 194 666 Z" fill="${blouseC}"/>`,
    `<path d="M96 486 C112 472 148 470 168 486" fill="none" stroke="#e0c39a" stroke-width="4" opacity="0.7"/>`,
    // apron
    `<path d="M102 502 L170 500 L196 666 L84 666 Z" fill="${apronC}"/>`,
    `<path d="M102 502 L92 470 M170 500 L180 466" stroke="#4f948c" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M92 542 L184 542" stroke="#fff3dc" stroke-width="6" opacity="0.7"/>`,
    `<path d="M120 574 L168 574 L164 612 Q144 620 124 612 Z" fill="#fff3dc" opacity="0.35"/>`,
    // neck
    `<rect x="114" y="448" width="26" height="30" rx="10" fill="${skinC}"/>`,
    `<path d="M108 478 Q128 492 148 476" fill="none" stroke="#e88a6a" stroke-width="7" stroke-linecap="round"/>`,
    // head
    `<circle cx="92" cy="386" r="22" fill="#5a3326"/>`,
    `<path d="M74 394 Q82 372 104 374" fill="none" stroke="#8a5236" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    `<circle cx="128" cy="420" r="44" fill="${skinC}"/>`,
    `<path d="M86 424 C82 384 110 362 142 368 C166 372 180 394 176 418 C160 396 142 388 122 388 C106 394 96 410 86 424 Z" fill="#5a3326"/>`,
    `<path d="M100 386 Q96 402 100 416" fill="none" stroke="#8a5236" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M112 388 Q118 402 112 420" fill="none" stroke="#8a5236" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
    // face looking up-right
    `<ellipse cx="140" cy="416" rx="6.5" ry="8" fill="#33201a"/><ellipse cx="164" cy="410" rx="6" ry="7.6" fill="#33201a"/>`,
    `<circle cx="142.4" cy="413" r="2.2" fill="#fff"/><circle cx="166" cy="407" r="2" fill="#fff"/>`,
    `<path d="M128 402 Q140 396 150 402 M156 396 Q166 392 174 398" fill="none" stroke="#5a3326" stroke-width="3.2" stroke-linecap="round"/>`,
    `<path d="M154 424 Q158 428 154 431" fill="none" stroke="#c98a62" stroke-width="2.6" stroke-linecap="round"/>`,
    `<ellipse cx="136" cy="438" rx="11" ry="7" fill="#f28f7a" opacity="0.55"/>`,
    `<path d="M144 442 Q154 454 166 440 Q156 438 144 442 Z" fill="#a85444"/>`,
    `<path d="M148 446 Q155 450 162 444" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    `<ellipse cx="92" cy="430" rx="8" ry="11" fill="${skinC}"/><circle cx="88" cy="440" r="4" fill="#f2c25a"/>`,
    dot(150, 434, 1.5, "#c9865c"), dot(144, 438, 1.5, "#c9865c"),
    // raised arm to jar (sleeve + forearm + hand)
    `<path d="M170 504 C196 486 212 462 218 442" fill="none" stroke="${blouseC}" stroke-width="31" stroke-linecap="round"/>`,
    `<ellipse cx="216" cy="446" rx="17" ry="12" fill="#ecd4b0" transform="rotate(-46 216 446)"/>`,
    `<path d="M214 444 C222 416 226 394 230 374" fill="none" stroke="${skinC}" stroke-width="21" stroke-linecap="round"/>`,
    s.halo(244, 340, 66, "#ffe9b0", 0.5, 0.4),
    `<ellipse cx="234" cy="360" rx="14" ry="17" fill="${skinC}" transform="rotate(18 234 360)"/>`,
    `<path d="M244 348 L254 350 M246 358 L257 359 M245 368 L255 370" stroke="#c98a62" stroke-width="2.6" stroke-linecap="round"/>`,
    sparkle(200, 310, 7, "#fff3c8", 0.85, 10),
    sparkle(276, 286, 5, "#fff3c8", 0.7, 0),
    sparkle(258, 318, 4, "#ffe6a8", 0.7, 20),
  );

  // counter
  const counterG = s.linAt(
    [
      [0, "#d59862"],
      [0.35, "#b8774a"],
      [1, "#7e4a2e"],
    ],
    0,
    664,
    0,
    800,
  );
  s.add(
    `<rect x="0" y="664" width="600" height="136" fill="${counterG}"/>`,
    `<rect x="0" y="664" width="600" height="11" fill="#efb680"/>`,
    `<rect x="0" y="675" width="600" height="5" fill="#7a4427" opacity="0.45"/>`,
    `<path d="M0 726 Q160 720 330 728 Q470 734 600 724" fill="none" stroke="#7a4427" stroke-width="3" opacity="0.4"/>`,
    `<path d="M0 770 Q180 762 380 774 Q510 780 600 768" fill="none" stroke="#658" stroke-width="0" opacity="0"/>`,
  );
  // left hand resting on counter
  s.add(
    `<path d="M90 502 C70 542 68 584 78 614" fill="none" stroke="${blouseC}" stroke-width="31" stroke-linecap="round"/>`,
    `<ellipse cx="78" cy="612" rx="17" ry="12" fill="#ecd4b0" transform="rotate(12 78 612)"/>`,
    `<path d="M80 610 C96 636 104 652 110 664" fill="none" stroke="${skinC}" stroke-width="21" stroke-linecap="round"/>`,
    `<ellipse cx="112" cy="668" rx="15" ry="12" fill="${skinC}"/>`,
    `<path d="M104 666 L106 677 M113 664 L116 677 M122 666 L123 675" stroke="#c98a62" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>`,
  );

  // bubbling pot on stove (right)
  s.add(
    `<ellipse cx="488" cy="684" rx="104" ry="17" fill="#3a1c10" opacity="0.35"/>`,
    `<ellipse cx="488" cy="678" rx="96" ry="18" fill="#3a2a32"/>`,
    `<ellipse cx="488" cy="674" rx="88" ry="14" fill="#584650"/>`,
    `<path d="M420 672 L556 672 M436 682 L540 682 M452 690 L524 690" stroke="#1f1418" stroke-width="6" stroke-linecap="round"/>`,
    // little flames under pot
    `<path d="M446 682 C442 668 450 660 454 652 C460 664 462 672 468 678 Z" fill="#ffb04a"/>`,
    `<path d="M472 684 C470 672 476 664 480 656 C486 668 488 674 492 680 Z" fill="#8fd0e8"/>`,
    `<path d="M500 684 C498 670 506 662 510 654 C516 668 518 674 522 680 Z" fill="#ffb04a"/>`,
    `<path d="M526 682 C524 670 530 662 534 656 C540 668 542 674 544 680 Z" fill="#8fd0e8"/>`,
    // pot handles
    `<path d="M412 596 C380 592 376 618 396 628 C404 632 412 628 416 620" fill="none" stroke="#b85a36" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M562 596 C594 592 598 618 578 628 C570 632 562 628 558 620" fill="none" stroke="#b85a36" stroke-width="11" stroke-linecap="round"/>`,
    // pot body
    `<path d="M408 592 C404 640 424 670 486 672 C548 670 568 640 564 592 Z" fill="${s.linAt([[0, "#f2a85a"], [0.4, "#d97f42"], [0.8, "#b05832"], [1, "#7f3a26"]], 408, 592, 564, 672)}"/>`,
    `<path d="M424 606 C420 634 430 654 452 664" fill="none" stroke="#ffe0b0" stroke-width="7" stroke-linecap="round" opacity="0.5"/>`,
    `<path d="M436 660 Q486 676 536 660" fill="none" stroke="#7f3a26" stroke-width="4" opacity="0.45"/>`,
    // rim & bubbling soup
    `<ellipse cx="486" cy="590" rx="80" ry="19" fill="#8a3f26"/>`,
    `<ellipse cx="486" cy="590" rx="73" ry="15" fill="#a84a2a"/>`,
    `<ellipse cx="486" cy="590" rx="68" ry="12.6" fill="${s.radAt([[0, "#ffd27a"], [0.5, "#e87a3c"], [1, "#c9542e"]], 486, 590, 74)}"/>`,
    // bubbles & flecks in soup
    `<circle cx="452" cy="588" r="9" fill="#ffb45e" opacity="0.9"/><circle cx="448" cy="585" r="2.6" fill="#fff6d8"/>`,
    `<circle cx="484" cy="584" r="11" fill="#ffc06a" opacity="0.9"/><circle cx="480" cy="580" r="3" fill="#fff6d8"/>`,
    `<circle cx="514" cy="590" r="8" fill="#ffb45e" opacity="0.9"/><circle cx="511" cy="587" r="2.2" fill="#fff6d8"/>`,
    `<circle cx="466" cy="596" r="5" fill="#ffd990"/><circle cx="500" cy="596" r="6" fill="#ffd27a"/><circle cx="528" cy="586" r="4.5" fill="#ffd990"/>`,
    dot(456, 594, 2.6, "#5f9a4a"), dot(474, 590, 2.4, "#c9482e"), dot(494, 598, 2.6, "#5f9a4a"), dot(510, 584, 2.4, "#c9482e"), dot(438, 592, 2.2, "#5f9a4a"),
    // wooden ladle
    `<path d="M456 582 L400 528" stroke="#a8643c" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M454 580 L402 530" stroke="#e0a06a" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
    `<circle cx="396" cy="524" r="11" fill="#c98852"/><circle cx="396" cy="524" r="4.6" fill="#8a5434"/>`,
    // steam & aroma
    steam(486, 568, 186, "#fff6ea", 0.55, 7, 1841),
    steam(452, 574, 142, "#fff3e0", 0.38, 5, 1842),
    steam(522, 574, 122, "#fff3e0", 0.34, 4.5, 1843),
  );
  // coloured aroma curls
  s.add(
    strokePath("M470 548 C452 522 486 506 468 480 C456 462 478 448 470 430", "#f2b04a", 3.4, 'opacity="0.55"'),
    strokePath("M504 544 C522 520 496 504 514 480", "#e0705a", 3.2, 'opacity="0.5"'),
    strokePath("M488 520 C476 504 496 492 486 474", "#7fb090", 3, 'opacity="0.5"'),
  );

  // counter foreground spice board
  s.add(
    `<g transform="translate(58 738) rotate(-5)">` +
      `<ellipse cx="4" cy="16" rx="92" ry="14" fill="#3a1c10" opacity="0.3"/>` +
      `<path d="M-78 -32 L74 -32 Q92 -32 92 -12 L92 22 Q92 34 76 34 L-78 34 Q-92 34 -92 20 L-92 -16 Q-92 -32 -78 -32 Z" fill="#c98852"/>` +
      `<path d="M-78 -32 L74 -32 Q92 -32 92 -12 L92 4 Q20 -2 -92 -4 L-92 -16 Q-92 -32 -78 -32 Z" fill="#e0a06a"/>` +
      `<circle cx="78" cy="-12" r="7" fill="#8a5434"/>` +
      // star anise
      star5(-56, 10, 15, "#6b3a26", 1, -90, 0.36), star5(-34, 18, 12, "#7a462e", 1, -70, 0.36), star5(-66, 24, 9, "#5a3020", 1, -100, 0.36),
      // cinnamon sticks
      `<g transform="rotate(-8 -6 8)"><rect x="-12" y="-26" width="14" height="50" rx="6" fill="#a8643a"/><rect x="4" y="-22" width="14" height="46" rx="6" fill="#c9824a"/><path d="M-8 -22 L-4 18 M8 -18 L12 20" stroke="#7a4626" stroke-width="2.4" opacity="0.6"/></g>`,
      // dried chilies
      `<path d="M18 16 Q40 4 58 14 Q42 18 24 26 Z" fill="#d9482e"/><path d="M20 16 L12 12" stroke="#5f8a4a" stroke-width="3" stroke-linecap="round"/>`,
      `<path d="M30 26 Q54 20 68 30 Q50 32 34 36 Z" fill="#c9382a"/><path d="M32 26 L24 22" stroke="#5f8a4a" stroke-width="3" stroke-linecap="round"/>`,
      // small bowl of turmeric
      `<ellipse cx="40" cy="52" rx="27" ry="8" fill="#3a1c10" opacity="0.3"/>` +
      `<path d="M14 38 Q40 46 66 38 Q60 58 40 60 Q20 58 14 38 Z" fill="#f6ead2"/>` +
      `<path d="M14 38 Q40 46 66 38 Q62 48 40 50 Q18 48 14 38 Z" fill="#e6d2b0"/>` +
      `<ellipse cx="40" cy="38" rx="24" ry="7" fill="#f2b02e"/>` +
      `<ellipse cx="34" cy="36" rx="10" ry="4" fill="#ffd27a"/>` +
      `</g>`,
    // scattered spice dots on counter
    scatter(1844, 26, [40, 676, 590, 790], ["#d9482e", "#f2b02e", "#7fa84a", "#a8643a", "#fff3dc"], 1.4, 3.4, 0.4, 0.85),
  );
  // small saffron bowl bottom-center
  s.add(
    `<ellipse cx="334" cy="766" rx="42" ry="11" fill="#3a1c10" opacity="0.3"/>`,
    `<path d="M298 742 Q334 752 370 742 Q362 768 334 770 Q306 768 298 742 Z" fill="#5d9e96"/>`,
    `<path d="M298 742 Q334 752 370 742 Q364 752 334 755 Q304 752 298 742 Z" fill="#7fb8ae"/>`,
    `<ellipse cx="334" cy="742" rx="36" ry="9" fill="#f2a02e"/>`,
    `<path d="M314 740 Q328 734 344 740 M322 744 Q336 738 350 744 M328 738 Q340 732 352 738" fill="none" stroke="#c9482e" stroke-width="2.6" stroke-linecap="round"/>`,
  );

  // sunbeam & dust
  s.add(lightShaft(s, [[600, 20], [600, 180], [416, 640], [320, 560]], "#fff2c4", 0.18, 14));
  s.add(dust(1845, 24, [250, 180], [560, 560], 100, ["#fff6d8", "#ffe6a8"], { rMin: 1, rMax: 3, sparkle: 0.34, oMin: 0.25, oMax: 0.8 }));
  s.add(dust(1846, 12, [380, 300], [500, 520], 40, ["#ffd27a", "#ff9a6a"], { rMin: 1, rMax: 2.4, sparkle: 0.2, oMin: 0.3, oMax: 0.7 }));

  s.vignette(0.22, "#2e160e");
}

/* ================================================================== */
/* 185 — The Lantern Camp                                              */
/* ================================================================== */

export function card185(s: Scene): void {
  const sky = s.lin([
    [0, "#070f2a"],
    [0.34, "#11214a"],
    [0.66, "#21395e"],
    [1, "#2f4c5c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  // milky way band
  s.add(
    `<g transform="rotate(-24 300 250)">` +
      `<ellipse cx="300" cy="230" rx="360" ry="54" fill="#8a9adc" opacity="0.14" filter="${s.blur(18)}"/>` +
      `<ellipse cx="260" cy="246" rx="240" ry="26" fill="#d9c4f0" opacity="0.12" filter="${s.blur(12)}"/>` +
      `</g>`,
  );
  s.add(starfield(1851, 110, [0, 0, 600, 520], ["#fff6d8", "#ffe6a0", "#cfe2ff"], { rMax: 2.1, sparkle: 0.24, sparkleR: 6 }));
  s.add(s.halo(102, 108, 110, "#fff0c0", 0.55, 0.35));
  s.add(crescent(102, 108, 36, "#fff3c8", 24));
  s.add(sparkle(180, 84, 9, "#fff6d8", 0.9, 12), sparkle(472, 96, 8, "#fff6d8", 0.85, 0), sparkle(540, 190, 7, "#ffe6a0", 0.8, 20), sparkle(64, 232, 6, "#cfe2ff", 0.75, 8), sparkle(232, 150, 6, "#fff6d8", 0.7, -10));
  s.add(cloud(190, 378, 150, "#2a3d66", 0.35), cloud(500, 334, 130, "#2d426c", 0.3));

  // distant mountains
  s.add(
    ridge([[0, 540], [104, 474], [222, 512], [334, 452], [468, 502], [600, 462]], s.lin([[0, "#22365c"], [1, "#162a48"]]), 820, { opacity: 0.95 }),
    ridge([[0, 588], [150, 538], [300, 566], [450, 528], [600, 556]], "#16263f", 820),
  );
  // snow caps / ridge highlight
  s.add(strokePath("M104 474 L134 492 L156 484 M334 452 L368 474 L394 468", "#6a82b0", 3.4, 'opacity="0.5"'));

  // forest silhouettes
  const pines: Array<[number, number, number, string, number]> = [
    [26, 640, 150, "#0b182c", 0.95],
    [78, 656, 112, "#0e1e34", 0.95],
    [140, 642, 132, "#0b182c", 0.95],
    [196, 652, 98, "#0e1e34", 0.9],
    [558, 640, 146, "#0b182c", 0.95],
    [604, 664, 122, "#0b182c", 0.95],
    [472, 650, 100, "#0e1e34", 0.9],
  ];
  for (const [px, py, ph, pc, po] of pines) {
    s.add(pine(px, py, ph, pc, po));
  }
  // ground layers
  s.add(
    ridge([[0, 654], [140, 632], [300, 648], [450, 626], [600, 644]], s.lin([[0, "#213f48"], [1, "#122a34"]]), 820),
    ridge([[0, 724], [160, 698], [320, 716], [480, 692], [600, 710]], s.lin([[0, "#284e46"], [1, "#132d30"]]), 820),
  );
  // warm ambient glow behind tent & lantern
  s.add(s.halo(360, 560, 300, "#ffb45e", 0.36, 0.42));

  // tent
  const canvasG = s.linAt(
    [
      [0, "#e2b07a"],
      [0.45, "#c98f5c"],
      [1, "#9c623c"],
    ],
    392,
    228,
    392,
    668,
  );
  s.add(
    `<ellipse cx="394" cy="676" rx="200" ry="24" fill="#0a141c" opacity="0.55"/>`,
    `<path d="M394 226 L208 668 L576 668 Z" fill="${canvasG}"/>`,
    // shade panel left
    `<path d="M394 226 L208 668 L320 668 Z" fill="#6b3a28" opacity="0.25"/>`,
    // seams
    `<path d="M394 226 L286 668 M394 226 L502 668" stroke="#8a5434" stroke-width="3" opacity="0.45" fill="none"/>`,
    // decorative stripes across lower canvas
    `<path d="M242 600 Q392 630 542 594 L554 624 Q392 660 230 628 Z" fill="#5d9e96" opacity="0.85"/>`,
    `<path d="M234 634 Q392 666 550 630 L562 656 Q392 690 224 658 Z" fill="#e07a6a" opacity="0.85"/>`,
    // canvas patch
    `<rect x="470" y="470" width="34" height="30" rx="4" fill="#f2c98a" stroke="#a56a44" stroke-width="2.4" transform="rotate(12 487 485)"/>`,
    `<path d="M478 476 L496 496 M494 474 L476 496" stroke="#a56a44" stroke-width="2" opacity="0.6"/>`,
  );
  // guy ropes & pegs
  s.add(
    strokePath("M300 520 L176 688", "#d9c4a0", 3.2, 'opacity="0.65"'),
    strokePath("M496 520 L596 680", "#d9c4a0", 3.2, 'opacity="0.65"'),
    `<path d="M170 684 L184 692" stroke="#a86a44" stroke-width="6" stroke-linecap="round"/><path d="M590 676 L604 684" stroke="#a86a44" stroke-width="6" stroke-linecap="round"/>`,
  );
  // tent opening
  const openClip = s.clipRaw(`<path d="M394 282 L320 664 L468 664 Z"/>`);
  s.add(
    `<path d="M394 282 L320 664 L468 664 Z" fill="#3a2018"/>`,
    `<g clip-path="${openClip}">`,
    `<rect x="308" y="276" width="172" height="396" fill="${s.linAt([[0, "#ffe9b0"], [0.45, "#ffc266"], [0.8, "#ef8a3e"], [1, "#b9562e"]], 394, 290, 394, 664)}"/>`,
    s.halo(394, 548, 170, "#fff6d0", 0.7, 0.4),
    // family silhouettes
    `<g fill="#7a3a28" opacity="0.9">` +
      // adult left (profile facing right, low ponytail)
      `<circle cx="352" cy="542" r="17"/><path d="M342 528 C328 532 322 550 326 568 C334 560 338 550 342 540 Z"/><path d="M367 536 Q378 545 367 552 Z"/>` +
      `<path d="M324 600 C326 574 340 562 356 562 C374 562 388 576 392 604 L394 664 L322 664 Z"/>` +
      `<path d="M374 588 Q386 600 392 614 L384 620 Q374 604 362 598 Z"/>` +
      // adult right (profile facing left, low ponytail)
      `<circle cx="436" cy="546" r="17"/><path d="M446 532 C460 536 466 554 462 572 C454 564 450 554 446 544 Z"/><path d="M421 540 Q410 549 421 556 Z"/>` +
      `<path d="M404 604 C408 576 424 564 440 564 C458 564 468 578 470 604 L472 664 L400 664 Z"/>` +
      `<path d="M452 592 Q436 606 408 618 L412 626 Q444 616 464 602 Z"/>` +
      // child in the middle
      `<circle cx="394" cy="590" r="13"/><path d="M384 581 Q390 572 398 578 Q394 582 392 586 Z"/>` +
      `<path d="M376 630 C378 612 386 604 394 604 C402 604 412 612 414 630 L416 664 L372 664 Z"/>` +
      `</g>`,
    // warm rim highlights on shoulders
    `<path d="M330 598 Q346 578 368 580 M464 602 Q448 580 426 582" fill="none" stroke="#ffd58a" stroke-width="3.4" stroke-linecap="round" opacity="0.62"/>`,
    `<path d="M386 616 Q394 608 404 616" fill="none" stroke="#ffd58a" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
    // interior lantern
    `<path d="M394 282 L394 322" stroke="#6b3422" stroke-width="2.4"/>`,
    s.halo(394, 336, 36, "#fff6d0", 0.8, 0.4),
    `<rect x="386" y="324" width="16" height="22" rx="5" fill="#fff6d0"/>`,
    `<rect x="384" y="320" width="20" height="6" rx="2" fill="#6b3422"/>`,
    // blankets & pillows inside
    `<path d="M320 626 Q344 606 370 622 L372 664 L318 664 Z" fill="#e88a7a"/>`,
    `<path d="M328 632 Q344 624 360 632 M326 646 Q344 638 362 646" fill="none" stroke="#f7e0c0" stroke-width="3.4" opacity="0.7"/>`,
    `<path d="M416 630 Q442 612 470 630 L470 664 L412 664 Z" fill="#5d9e96"/>`,
    `<path d="M422 640 Q442 632 462 640 M420 652 Q442 644 466 652" fill="none" stroke="#f7e0c0" stroke-width="3.4" opacity="0.65"/>`,
    `<ellipse cx="346" cy="614" rx="24" ry="12" fill="#fff3dc" opacity="0.9"/>`,
    `<ellipse cx="448" cy="616" rx="22" ry="11" fill="#f2c98a" opacity="0.9"/>`,
    `</g>`,
    // opening edge trim & flaps
    `<path d="M394 282 L320 664 M394 282 L468 664" fill="none" stroke="#f2d9b4" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M394 282 L320 664 M394 282 L468 664" fill="none" stroke="#a56a44" stroke-width="2.4" opacity="0.5"/>`,
    `<path d="M376 270 C340 356 314 492 292 664 L260 664 C282 500 314 356 356 262 Z" fill="#d9a26a"/>`,
    `<path d="M412 270 C448 356 474 492 496 664 L528 664 C506 500 474 356 432 262 Z" fill="#c9925a"/>`,
    `<path d="M376 270 C340 356 314 492 292 664" fill="none" stroke="#f2d9b4" stroke-width="4" opacity="0.65"/>`,
    `<path d="M412 270 C448 356 474 492 496 664" fill="none" stroke="#f2d9b4" stroke-width="4" opacity="0.65"/>`,
    // tie-backs on flaps
    `<ellipse cx="334" cy="480" rx="18" ry="6" fill="#e07a6a" transform="rotate(-20 334 480)"/>`,
    `<ellipse cx="452" cy="480" rx="18" ry="6" fill="#e07a6a" transform="rotate(20 452 480)"/>`,
    `<path d="M394 226 L394 270" stroke="#f2d9b4" stroke-width="5" opacity="0.6"/>`,
  );
  // light spill on ground
  s.add(
    `<path d="M322 664 L468 664 L560 706 Q394 744 226 704 Z" fill="#ffc46a" opacity="0.24" filter="${s.blur(8)}"/>`,
  );

  // tent pole & glass lantern
  const poleG = s.linAt(
    [
      [0, "#8a5a38"],
      [0.5, "#c98a56"],
      [1, "#6b4026"],
    ],
    284,
    160,
    302,
    160,
  );
  s.add(
    `<ellipse cx="294" cy="714" rx="42" ry="10" fill="#0a141c" opacity="0.5"/>`,
    `<rect x="286" y="146" width="13" height="566" rx="6" fill="${poleG}"/>`,
    `<path d="M292 184 L350 168" stroke="#a86a42" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M292 182 L350 166" stroke="#e0a06a" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`,
    `<path d="M292 218 L338 178" stroke="#8a5a38" stroke-width="8" stroke-linecap="round"/>`,
    `<ellipse cx="292" cy="188" rx="12" ry="6" fill="#e8c08a"/><ellipse cx="292" cy="226" rx="12" ry="6" fill="#e8c08a"/>`,
    // grass base
    grassTuft(274, 710, 28, "#1f4038"),
    grassTuft(316, 712, 26, "#1f4038"),
    // lantern chain
    `<path d="M342 170 L342 196" stroke="#3a2a30" stroke-width="3"/>`,
    s.halo(342, 250, 180, "#ffc266", 0.72, 0.36),
    `<circle cx="342" cy="198" r="9" fill="none" stroke="#8a7a6a" stroke-width="4"/>`,
    `<rect x="334" y="208" width="16" height="12" rx="3" fill="#4a3a42"/>`,
    `<path d="M314 234 L370 234 L358 212 L326 212 Z" fill="${s.linAt([[0, "#6b5a62"], [1, "#3a2a32"]], 342, 212, 342, 234)}"/>`,
    `<path d="M318 236 Q318 284 342 290 Q366 284 366 236 Z" fill="${s.radAt([[0, "#fffbe8"], [0.45, "#ffd070"], [0.82, "#f28a3a"], [1, "#d96a2e"]], 342, 262, 34)}"/>`,
    `<ellipse cx="342" cy="264" rx="8.5" ry="17" fill="#fffbe8" filter="${s.glow(6, 2)}"/>`,
    `<path d="M342 248 Q348 260 342 274 Q336 260 342 248 Z" fill="#ffffff" opacity="0.85"/>`,
    // cage
    `<path d="M318 236 L318 288 M366 236 L366 288 M330 234 L330 286 M354 234 L354 286" stroke="#4a3a42" stroke-width="3.2" opacity="0.75"/>`,
    `<path d="M316 256 L368 256" stroke="#4a3a42" stroke-width="3.2" opacity="0.75"/>`,
    `<path d="M320 234 L364 234" stroke="#b9794a" stroke-width="4" opacity="0.8"/>`,
    `<path d="M312 290 L372 290 L364 308 L320 308 Z" fill="${s.linAt([[0, "#6b5a62"], [1, "#33242c"]], 342, 290, 342, 308)}"/>`,
    `<rect x="326" y="304" width="32" height="7" rx="3" fill="#4a3a42"/>`,
    `<circle cx="342" cy="250" r="3.4" fill="#fff" opacity="0.9"/>`,
  );
  // light beams from lantern
  s.add(
    lightShaft(s, [[342, 252], [130, 610], [580, 600]], "#ffc978", 0.16, 12),
  );

  // log in foreground left
  const barkG = s.linAt(
    [
      [0, "#7a4a30"],
      [0.45, "#5a3424"],
      [1, "#33201a"],
    ],
    0,
    686,
    0,
    772,
  );
  s.add(
    `<ellipse cx="130" cy="782" rx="200" ry="16" fill="#0a141c" opacity="0.55"/>`,
    `<path d="M-30 696 Q110 676 258 690 L264 762 Q110 778 -30 764 Z" fill="${barkG}"/>`,
    `<path d="M-30 708 Q100 690 250 700 M-30 738 Q110 722 256 730" fill="none" stroke="#2a1814" stroke-width="4" opacity="0.55"/>`,
    `<path d="M20 694 Q60 706 96 692 Q140 686 176 696 Q214 690 246 694" fill="none" stroke="#e0a06a" stroke-width="4" opacity="0.5"/>`,
    // moss
    `<path d="M-24 756 Q30 738 84 752 Q120 758 150 750 L150 768 Q60 778 -24 766 Z" fill="#3f7a4a" opacity="0.65"/>`,
    `<path d="M196 760 Q228 748 262 756 L262 768 Q226 774 196 768 Z" fill="#3f7a4a" opacity="0.55"/>`,
    // cut end
    `<ellipse cx="262" cy="726" rx="26" ry="39" fill="#8a5a38"/>`,
    `<ellipse cx="262" cy="726" rx="21" ry="33" fill="#d9a06a"/>`,
    `<ellipse cx="262" cy="726" rx="14" ry="22" fill="none" stroke="#a56a44" stroke-width="2.6" opacity="0.7"/>`,
    `<ellipse cx="262" cy="726" rx="7" ry="11" fill="none" stroke="#a56a44" stroke-width="2.4" opacity="0.65"/>`,
    `<path d="M262 726 L276 718 M262 726 L252 740" stroke="#a56a44" stroke-width="2.2" opacity="0.6"/>`,
  );
  // cocoa mugs on log
  s.add(
    // back mug
    s.halo(152, 646, 46, "#ffe0a8", 0.45, 0.4),
    `<path d="M162 652 Q180 652 176 666 Q173 674 160 672" fill="none" stroke="#f2c9a0" stroke-width="7" stroke-linecap="round"/>`,
    `<path d="M130 632 L166 632 L162 676 Q148 682 134 676 Z" fill="#fff0d8"/>`,
    `<path d="M134 660 L162 660 L162 676 Q148 682 134 676 Z" fill="#e88a6a"/>`,
    `<path d="M130 644 L166 644" stroke="#5d9e96" stroke-width="5"/>`,
    `<ellipse cx="148" cy="632" rx="18" ry="6" fill="#8a4f34"/>`,
    `<ellipse cx="143" cy="630" rx="5.5" ry="3.6" fill="#fff8ec"/><ellipse cx="154" cy="631" rx="4.6" ry="3.2" fill="#ffe6d0"/>`,
    steam(148, 620, 62, "#fff3e4", 0.58, 4.4, 1852),
    // front mug
    `<path d="M108 658 Q86 658 90 672 Q93 682 106 680" fill="none" stroke="#e8c9a0" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M52 640 L104 640 L98 686 Q78 694 58 686 Z" fill="#fff3dc"/>`,
    `<path d="M56 672 L100 672 L98 686 Q78 694 58 686 Z" fill="#5d9e96"/>`,
    heart(78, 658, 10, "#e07a6a"),
    `<ellipse cx="78" cy="640" rx="26" ry="8" fill="#8a4f34"/>`,
    `<ellipse cx="72" cy="637" rx="7" ry="4.6" fill="#fff8ec"/><ellipse cx="86" cy="639" rx="6.4" ry="4" fill="#ffe6d0"/>`,
    steam(78, 626, 74, "#fff3e4", 0.6, 5, 1853),
  );
  // folded plaid blanket on log
  s.add(
    `<path d="M180 690 Q218 678 254 690 L252 766 Q236 774 218 766 L208 752 L182 758 Z" fill="#d97a6a"/>`,
    `<path d="M182 704 Q218 696 252 704 M184 724 Q218 716 252 724 M186 744 Q218 738 250 744" fill="none" stroke="#f7e0c0" stroke-width="4.4" opacity="0.72"/>`,
    `<path d="M206 686 L204 756 M228 684 L226 764" stroke="#4f8f8a" stroke-width="5" opacity="0.65"/>`,
    `<path d="M182 758 L180 772 M192 756 L192 770 M204 752 L206 766 M220 766 L222 780 M236 768 L238 782 M250 764 L252 778" stroke="#f7e0c0" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`,
  );
  // tiny mushrooms beside log
  s.add(
    `<g transform="translate(38 736)"><rect x="-4" y="0" width="8" height="18" rx="3" fill="#f2e0c8"/><path d="M-17 2 Q0 -18 17 2 Z" fill="#d95a4a"/><circle cx="-7" cy="-4" r="2.6" fill="#fff3dc"/><circle cx="6" cy="-2" r="2.2" fill="#fff3dc"/></g>`,
    `<g transform="translate(462 770) scale(0.8)"><rect x="-4" y="0" width="8" height="18" rx="3" fill="#f2e0c8"/><path d="M-17 2 Q0 -18 17 2 Z" fill="#d95a4a"/><circle cx="-7" cy="-4" r="2.6" fill="#fff3dc"/><circle cx="6" cy="-2" r="2.2" fill="#fff3dc"/></g>`,
  );
  // foreground grass, flowers, fireflies
  for (const [gx, gy, gs, gc] of [[24, 792, 44, "#16322e"], [92, 798, 40, "#1a3832"], [180, 794, 42, "#16322e"], [270, 798, 38, "#1a3832"], [360, 796, 44, "#16322e"], [444, 798, 40, "#1a3832"], [530, 792, 46, "#16322e"], [586, 798, 38, "#1a3832"]] as const) {
    s.add(grassTuft(gx, gy, gs, gc));
  }
  s.add(
    wildflower(330, 796, 34, 9, "#cfe2ff", "#ffe08a", "#1a3832", 6, 3),
    wildflower(408, 794, 30, 8, "#fff3dc", "#ffe08a", "#1a3832", 6, -3),
    wildflower(552, 792, 34, 9, "#cfe2ff", "#ffe08a", "#1a3832", 6, 3),
  );
  for (const [fx, fy, fr] of [[228, 664, 14], [300, 606, 12], [264, 754, 10], [438, 690, 13], [572, 620, 14], [512, 736, 11], [168, 616, 9], [376, 746, 9]] as const) {
    s.add(s.halo(fx, fy, fr * 2.3, "#ffe08a", 0.55, 0.35), dot(fx, fy, fr * 0.24, "#fff6c8"));
  }
  s.add(dust(1854, 20, [220, 520], [520, 680], 90, ["#ffe6a0", "#fff3d0"], { rMin: 1, rMax: 2.6, sparkle: 0.3, oMin: 0.3, oMax: 0.8 }));

  s.vignette(0.34, "#05091a");
}

/* ================================================================== */
/* 186 — The Bathtub Boat                                              */
/* ================================================================== */

export function card186(s: Scene): void {
  const wall = s.lin([
    [0, "#fff1db"],
    [0.45, "#f6e2c4"],
    [1, "#d5e8dd"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(scatter(1861, 26, [0, 0, 600, 372], ["#bfe2d8", "#f7c9b4", "#fff8ea"], 3, 8, 0.25, 0.5));
  // tile wainscot
  s.add(
    `<rect x="0" y="372" width="600" height="330" fill="${s.lin([[0, "#d3eae0"], [0.5, "#b8ded4"], [1, "#8fc2bc"]])}"/>`,
    `<rect x="0" y="364" width="600" height="16" fill="#fff6e6"/>`,
    `<rect x="0" y="378" width="600" height="5" fill="#7fb0a8" opacity="0.6"/>`,
  );
  for (let r = 0; r < 7; r++) {
    const y = 384 + r * 46;
    s.add(`<path d="M0 ${y} H600" stroke="#ffffff" stroke-width="3" opacity="0.55"/>`);
    for (let c = 0; c < 13; c++) {
      const x = 4 + c * 47 + (r % 2 ? 22 : 0);
      s.add(`<path d="M${x} ${y} V${y + 46}" stroke="#ffffff" stroke-width="3" opacity="0.5"/>`);
      if ((r + c) % 5 === 0) {
        s.add(`<rect x="${x + 4}" y="${y + 4}" width="39" height="38" rx="5" fill="#e8f7f0" opacity="0.55"/>`);
      }
    }
  }
  // floor
  s.add(
    `<rect x="0" y="702" width="600" height="98" fill="${s.lin([[0, "#bfe0d6"], [1, "#8fbfb8"]])}"/>`,
    `<rect x="0" y="698" width="600" height="10" fill="#6fa29c"/>`,
  );
  for (let r = 0; r < 3; r++) {
    const y0 = 708 + r * 31;
    for (let c = 0; c < 11; c++) {
      const x0 = -10 + c * 62 - r * 12;
      const fill = (r + c) % 2 === 0 ? "#e8f4ec" : (r + c) % 4 === 0 ? "#f2c9b8" : "#9acbc4";
      s.add(`<path d="M${x0} ${y0} L${x0 + 62} ${y0} L${x0 + 60} ${y0 + 30} L${x0 - 2} ${y0 + 30} Z" fill="${fill}" opacity="0.85"/>`);
    }
  }
  // bath mat
  s.add(
    `<ellipse cx="306" cy="768" rx="190" ry="28" fill="#b85a5e"/>`,
    `<ellipse cx="306" cy="764" rx="188" ry="27" fill="#e88a8a"/>`,
    `<ellipse cx="306" cy="764" rx="158" ry="20" fill="none" stroke="#fff3dc" stroke-width="5" opacity="0.75"/>`,
    `<ellipse cx="306" cy="764" rx="120" ry="14" fill="#f6b0a4"/>`,
  );
  for (let i = 0; i < 12; i++) {
    const fx = 130 + i * 32;
    s.add(`<path d="M${fx} 786 l-4 12 M${fx + 6} 788 l2 10" stroke="#fff3dc" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>`);
  }

  // window upper left
  const wClip = s.clipRaw(`<path d="M44 216 L44 84 Q44 54 74 54 L150 54 Q180 54 180 84 L180 216 Z"/>`);
  s.add(`<g clip-path="${wClip}">`);
  s.add(`<rect x="36" y="46" width="152" height="180" fill="${s.linAt([[0, "#8fd2e4"], [0.6, "#cfeef0"], [1, "#fff3cf"]], 44, 54, 44, 216)}"/>`);
  s.add(s.halo(142, 92, 62, "#fff6d0", 0.85, 0.4), `<circle cx="142" cy="92" r="22" fill="#fff8dc"/>`);
  s.add(cloud(88, 136, 56, "#ffffff", 0.85), cloud(146, 176, 40, "#ffffff", 0.65));
  s.add(`</g>`);
  s.add(
    `<path d="M44 216 L44 84 Q44 54 74 54 L150 54 Q180 54 180 84 L180 216 Z" fill="none" stroke="#5f9e96" stroke-width="14"/>`,
    `<path d="M44 216 L44 84 Q44 54 74 54 L150 54 Q180 54 180 84 L180 216 Z" fill="none" stroke="#fff6e6" stroke-width="4" opacity="0.75"/>`,
    `<path d="M112 56 L112 216 M46 136 L178 136" stroke="#5f9e96" stroke-width="8"/>`,
    `<rect x="34" y="214" width="156" height="14" rx="6" fill="#5f9e96"/>`,
    `<rect x="34" y="214" width="156" height="4" rx="2" fill="#9fd0c4" opacity="0.7"/>`,
  );
  // warm light shaft from window
  s.add(lightShaft(s, [[120, 150], [330, 250], [300, 646], [60, 600]], "#fff3c8", 0.18, 12));

  // shelf upper right with towels & plant
  s.add(
    `<path d="M410 176 L410 198 L430 176 Z" fill="#5f9e96"/><path d="M570 176 L570 198 L550 176 Z" fill="#5f9e96"/>`,
    `<rect x="394" y="164" width="188" height="14" rx="5" fill="#f6ead2"/>`,
    `<rect x="394" y="164" width="188" height="4" rx="2" fill="#ffffff" opacity="0.8"/>`,
    // folded towels
    `<rect x="410" y="142" width="76" height="11" rx="5" fill="#e88a8a"/><rect x="414" y="131" width="68" height="11" rx="5" fill="#fff3dc"/><rect x="410" y="120" width="72" height="11" rx="5" fill="#7fb0a8"/>`,
    `<path d="M418 144 L476 144 M422 133 L472 133" stroke="#ffffff" stroke-width="2.4" opacity="0.6"/>`,
    // jars
    `<rect x="498" y="128" width="24" height="36" rx="7" fill="#b8e0e8" opacity="0.8"/><rect x="498" y="128" width="24" height="36" rx="7" fill="none" stroke="#6fa2a8" stroke-width="2.4"/><rect x="496" y="122" width="28" height="9" rx="3" fill="#e8b47e"/>`,
    `<rect x="530" y="134" width="20" height="30" rx="6" fill="#ffd9d0" opacity="0.85"/><rect x="530" y="134" width="20" height="30" rx="6" fill="none" stroke="#c98a86" stroke-width="2.4"/><rect x="528" y="128" width="24" height="8" rx="3" fill="#e8b47e"/>`,
    // little plant
    `<path d="M556 148 L582 148 L578 164 L560 164 Z" fill="#fff3dc"/><rect x="554" y="142" width="30" height="8" rx="3" fill="#6fa2a8"/>`,
    fernFrond(569, 144, 34, -102, -4, "#3a8a66", "#8acb93", 4, 0.34),
    fernFrond(569, 144, 30, -62, 4, "#357f5e", "#7cc48a", 4, 0.34),
  );
  // pendant light
  s.add(
    s.halo(300, 110, 130, "#ffe6b8", 0.45, 0.4),
    `<rect x="298" y="0" width="4" height="46" fill="#6b4a3a"/>`,
    `<path d="M258 100 Q264 56 300 48 Q336 56 342 100 Z" fill="${s.linAt([[0, "#fff3d8"], [0.5, "#f6d9a8"], [1, "#d9b07a"]], 300, 48, 300, 100)}"/>`,
    `<ellipse cx="300" cy="100" rx="42" ry="8" fill="#c9925a"/>`,
    `<ellipse cx="300" cy="101" rx="34" ry="6" fill="#fff3c8"/>`,
    `<ellipse cx="300" cy="112" rx="11" ry="13" fill="#fff6d4" filter="${s.glow(6, 2)}"/>`,
  );

  // puppy body behind tub (right)
  const pupG = s.linAt(
    [
      [0, "#f6c988"],
      [0.55, "#e0a25e"],
      [1, "#b9763c"],
    ],
    500,
    420,
    570,
    600,
  );
  s.add(
    `<ellipse cx="548" cy="700" rx="58" ry="12" fill="#2a1610" opacity="0.35"/>`,
    // tail
    `<path d="M568 520 C598 492 604 456 586 430 C592 464 576 484 552 498 Z" fill="#d99a56"/>`,
    `<path d="M588 436 Q598 420 604 434" fill="none" stroke="#d99a56" stroke-width="10" stroke-linecap="round"/>`,
    // body
    `<path d="M506 632 C496 574 504 506 540 476 C572 470 590 512 586 570 C584 614 572 648 560 668 L512 668 Z" fill="${pupG}"/>`,
    `<ellipse cx="548" cy="596" rx="34" ry="52" fill="#f8dfbe"/>`,
    // back leg
    `<ellipse cx="548" cy="676" rx="26" ry="20" fill="#f2c48a"/><path d="M532 674 L534 686 M546 672 L548 686 M560 674 L560 686" stroke="#b9763c" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
  );

  // bathtub body
  const tubG = s.linAt(
    [
      [0, "#fffaf0"],
      [0.4, "#f7efe0"],
      [0.75, "#dce8e2"],
      [1, "#a8c8c4"],
    ],
    90,
    450,
    510,
    650,
  );
  s.add(
    `<ellipse cx="300" cy="706" rx="230" ry="22" fill="#2a1610" opacity="0.32"/>`,
    // back feet
    `<path d="M214 646 C206 666 210 686 224 692 C236 694 244 686 240 676 C236 668 230 662 230 646 Z" fill="#b9883e"/>`,
    `<path d="M386 646 C394 666 390 686 376 692 C364 694 356 686 360 676 C364 668 370 662 370 646 Z" fill="#b9883e"/>`,
    // tub body
    `<path d="M84 450 C86 556 120 634 170 648 L430 648 C480 634 514 556 516 450 Z" fill="${tubG}"/>`,
    `<path d="M104 470 C108 556 136 618 180 636" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity="0.75"/>`,
    `<path d="M496 470 C492 556 464 618 420 636" fill="none" stroke="#7fa8a4" stroke-width="7" stroke-linecap="round" opacity="0.45"/>`,
    // gold band
    `<path d="M142 620 Q300 658 458 620 L452 636 Q300 672 148 636 Z" fill="#e8b86a" opacity="0.8"/>`,
    `<path d="M148 628 Q300 664 452 628" fill="none" stroke="#fff0c0" stroke-width="3" opacity="0.7"/>`,
    // front claw feet
    `<path d="M168 640 C156 658 154 684 166 698 C178 708 196 704 200 690 C202 678 192 666 190 646 Z" fill="${s.linAt([[0, "#f2c878"], [0.5, "#c9923e"], [1, "#8a5a26"]], 154, 640, 200, 700)}"/>`,
    `<path d="M166 690 Q176 698 186 692" fill="none" stroke="#7a4a1e" stroke-width="3.4" stroke-linecap="round"/>`,
    `<path d="M432 640 C444 658 446 684 434 698 C422 708 404 704 400 690 C398 678 408 666 410 646 Z" fill="${s.linAt([[0, "#f2c878"], [0.5, "#c9923e"], [1, "#8a5a26"]], 400, 640, 446, 700)}"/>`,
    `<path d="M434 690 Q424 698 414 692" fill="none" stroke="#7a4a1e" stroke-width="3.4" stroke-linecap="round"/>`,
    // rim back + inner
    `<ellipse cx="300" cy="450" rx="218" ry="44" fill="#e2ece8"/>`,
    `<ellipse cx="300" cy="446" rx="218" ry="44" fill="#fffaf0"/>`,
    `<ellipse cx="300" cy="448" rx="196" ry="34" fill="#8fc8c4"/>`,
    `<ellipse cx="300" cy="450" rx="192" ry="31" fill="${s.linAt([[0, "#d9f2ee"], [0.5, "#a8ded8"], [1, "#6fb2b0"]], 300, 420, 300, 482)}"/>`,
  );

  // child in the tub (left)
  const skin = "#f8cfa8";
  s.add(
    // torso/swimsuit
    `<path d="M132 486 C130 448 154 426 190 424 C224 424 246 446 250 486 Z" fill="#e88a7a"/>`,
    `<path d="M140 466 Q190 448 242 468" fill="none" stroke="#fff3dc" stroke-width="7" opacity="0.85"/>`,
    `<path d="M134 482 Q190 462 248 482" fill="none" stroke="#5d9e96" stroke-width="6" opacity="0.8"/>`,
    // raised arms
    `<path d="M146 456 C128 436 114 414 106 392" fill="none" stroke="${skin}" stroke-width="21" stroke-linecap="round"/>`,
    `<circle cx="104" cy="386" r="14" fill="${skin}"/>`,
    `<path d="M94 378 L88 370 M102 374 L100 364 M112 378 L114 368" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M238 452 C256 434 268 414 278 392" fill="none" stroke="${skin}" stroke-width="21" stroke-linecap="round"/>`,
    `<circle cx="281" cy="386" r="14" fill="${skin}"/>`,
    `<path d="M273 376 L270 366 M282 374 L282 364 M292 378 L296 369" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>`,
    // head
    `<circle cx="192" cy="352" r="41" fill="${skin}"/>`,
    `<path d="M150 356 C146 322 168 300 196 302 C222 304 238 326 234 356 C224 334 210 324 194 322 C176 326 162 338 150 356 Z" fill="#6b3f2a"/>`,
    `<path d="M152 350 Q148 368 156 384" fill="none" stroke="#6b3f2a" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M230 348 Q234 366 226 382" fill="none" stroke="#6b3f2a" stroke-width="10" stroke-linecap="round"/>`,
    // happy closed eyes & open laugh
    `<path d="M168 352 Q176 342 184 352" fill="none" stroke="#3a251f" stroke-width="4.4" stroke-linecap="round"/>`,
    `<path d="M200 350 Q208 340 216 350" fill="none" stroke="#3a251f" stroke-width="4.4" stroke-linecap="round"/>`,
    `<path d="M160 338 Q170 332 180 336 M204 334 Q214 330 224 336" fill="none" stroke="#6b3f2a" stroke-width="3.2" stroke-linecap="round"/>`,
    `<ellipse cx="162" cy="372" rx="11" ry="7" fill="#f28f7a" opacity="0.58"/><ellipse cx="222" cy="370" rx="11" ry="7" fill="#f28f7a" opacity="0.58"/>`,
    `<path d="M176 368 Q192 392 210 366 Q192 374 176 368 Z" fill="#a8483e"/>`,
    `<path d="M182 372 Q192 382 202 370 Q192 376 182 372 Z" fill="#f2b0a4" opacity="0.85"/>`,
    `<path d="M184 372 Q192 376 200 370" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    // soap foam crown on head
    `<circle cx="164" cy="316" r="15" fill="#ffffff" opacity="0.92"/><circle cx="184" cy="302" r="19" fill="#ffffff" opacity="0.95"/><circle cx="206" cy="312" r="16" fill="#ffffff" opacity="0.92"/><circle cx="222" cy="326" r="11" fill="#ffffff" opacity="0.9"/><circle cx="152" cy="332" r="9" fill="#ffffff" opacity="0.88"/>`,
    `<path d="M176 294 Q184 288 194 292" fill="none" stroke="#cfe8f0" stroke-width="4" stroke-linecap="round"/>`,
    // water droplets
    dot(132, 356, 3, "#bfe4ee", 0.9), dot(246, 340, 3.4, "#bfe4ee", 0.9), dot(118, 408, 2.6, "#bfe4ee", 0.85),
  );

  // toy sailboat
  s.add(
    `<ellipse cx="342" cy="496" rx="58" ry="12" fill="#3f8a88" opacity="0.4"/>`,
    `<ellipse cx="342" cy="490" rx="52" ry="10" fill="none" stroke="#ffffff" stroke-width="3.4" opacity="0.7"/>`,
    // mast & sails
    `<rect x="336" y="368" width="7" height="104" rx="3" fill="#8a5434"/>`,
    `<circle cx="339.5" cy="366" r="6" fill="#e8b86a"/>`,
    `<path d="M342 376 Q390 404 386 456 L344 452 Z" fill="#fff3dc"/>`,
    `<path d="M348 388 Q374 412 376 452 L352 450 Z" fill="#e88a7a" opacity="0.85"/>`,
    `<path d="M342 384 Q378 410 382 450" fill="none" stroke="#fff3dc" stroke-width="20" opacity="0.4"/>`,
    `<path d="M334 392 Q302 420 300 450 L334 450 Z" fill="#7fb8b2"/>`,
    `<path d="M326 410 Q310 428 308 446 L326 446 Z" fill="#fff3dc" opacity="0.75"/>`,
    `<path d="M339 368 L368 374 L339 384 Z" fill="#e88a7a"/>`,
    // hull
    `<path d="M288 458 Q342 482 400 456 L386 492 Q342 512 304 492 Z" fill="${s.linAt([[0, "#f2b06a"], [0.5, "#d98a4a"], [1, "#a8643a"]], 290, 456, 396, 500)}"/>`,
    `<path d="M294 470 Q342 490 396 468" fill="none" stroke="#fff3dc" stroke-width="5" opacity="0.8"/>`,
    `<path d="M308 486 Q342 498 380 484" fill="none" stroke="#8a5434" stroke-width="3" opacity="0.55"/>`,
    // tiny porthole
    `<circle cx="342" cy="476" r="6" fill="#5d9e96"/><circle cx="342" cy="476" r="2.6" fill="#fff3dc"/>`,
  );

  // foam & bubbles inside tub around boat/child
  s.add(
    `<circle cx="150" cy="466" r="26" fill="#ffffff" opacity="0.95"/>`,
    `<circle cx="182" cy="474" r="22" fill="#ffffff" opacity="0.95"/>`,
    `<circle cx="120" cy="478" r="20" fill="#f4fbf8" opacity="0.95"/>`,
    `<circle cx="238" cy="478" r="20" fill="#ffffff" opacity="0.92"/>`,
    `<circle cx="266" cy="470" r="18" fill="#ffffff" opacity="0.94"/>`,
    `<circle cx="292" cy="482" r="16" fill="#f4fbf8" opacity="0.9"/>`,
    `<circle cx="398" cy="468" r="20" fill="#ffffff" opacity="0.94"/>`,
    `<circle cx="430" cy="478" r="22" fill="#ffffff" opacity="0.95"/>`,
    `<circle cx="464" cy="466" r="18" fill="#f4fbf8" opacity="0.92"/>`,
    `<circle cx="378" cy="480" r="14" fill="#ffffff" opacity="0.9"/>`,
    bubble(136, 486, 20, 0.9), bubble(250, 490, 16, 0.88), bubble(414, 488, 18, 0.9), bubble(468, 486, 14, 0.88), bubble(304, 494, 13, 0.86), bubble(200, 494, 12, 0.86),
  );

  // front rim arc (over items)
  s.add(
    `<path d="M82 448 A218 44 0 0 0 518 448" fill="none" stroke="#e2ece8" stroke-width="24" stroke-linecap="round"/>`,
    `<path d="M82 448 A218 44 0 0 0 518 448" fill="none" stroke="#fffaf0" stroke-width="18" stroke-linecap="round"/>`,
    `<path d="M96 466 A206 40 0 0 0 504 466" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
  );
  // faucet & towel on left rim
  s.add(
    `<path d="M102 448 L102 398 Q102 384 116 384 L134 384 Q146 384 146 398 L146 410" fill="none" stroke="#d9a84a" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M104 444 L104 400 Q104 388 116 388" fill="none" stroke="#fff0c0" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>`,
    `<ellipse cx="92" cy="426" rx="14" ry="7" fill="#e8b85a"/><circle cx="92" cy="426" r="4" fill="#b9823a"/>`,
    `<path d="M92 420 L92 406 M86 406 L98 406" stroke="#d9a84a" stroke-width="6" stroke-linecap="round"/>`,
    `<circle cx="146" cy="418" r="4.4" fill="#bfe4ee" opacity="0.9"/>`,
    // towel over rim edge
    `<path d="M128 464 Q150 454 174 464 L180 570 Q160 582 142 572 Z" fill="#e88a8a"/>`,
    `<path d="M136 470 L148 574 M152 468 L164 576 M166 468 L176 570" stroke="#fff3dc" stroke-width="5" opacity="0.75"/>`,
    `<path d="M144 574 L142 588 M156 578 L156 592 M170 574 L174 588" stroke="#fff3dc" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>`,
  );

  // puppy arms & collar reaching over right rim
  s.add(
    `<path d="M552 486 C540 468 526 452 514 442" fill="none" stroke="#e0a25e" stroke-width="25" stroke-linecap="round"/>`,
    `<path d="M538 488 C514 474 490 460 470 450" fill="none" stroke="#d99a56" stroke-width="23" stroke-linecap="round"/>`,
    `<path d="M550 480 C538 464 524 450 514 440" fill="none" stroke="#f6cc92" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M454 424 Q492 446 532 410" fill="none" stroke="#3f8a86" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M454 424 Q492 446 532 410" fill="none" stroke="#8fd0c4" stroke-width="3.4" stroke-linecap="round" opacity="0.6"/>`,
    `<circle cx="492" cy="438" r="10" fill="#ffd27a"/><circle cx="492" cy="438" r="4.4" fill="#e0a64a"/>`,
    // collar across neck
    `<path d="M520 456 Q550 480 584 452" fill="none" stroke="#3f8a86" stroke-width="13" stroke-linecap="round"/>`,
    `<path d="M522 452 Q550 474 582 448" fill="none" stroke="#8fd0c4" stroke-width="3.6" stroke-linecap="round" opacity="0.65"/>`,
    `<circle cx="552" cy="476" r="10" fill="#ffd27a"/><circle cx="552" cy="476" r="4.4" fill="#e0a64a"/>`,
  );
  // puppy head & paws over right rim
  s.add(
    // paws on rim
    `<ellipse cx="468" cy="446" rx="25" ry="17" fill="#f2c48a" transform="rotate(-10 468 446)"/>`,
    `<ellipse cx="470" cy="448" rx="20" ry="12" fill="#fbe4c4" transform="rotate(-10 470 448)"/>`,
    `<path d="M460 444 L462 456 M470 442 L472 456 M480 444 L480 454" stroke="#b9763c" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
    `<ellipse cx="516" cy="436" rx="25" ry="17" fill="#e8b472" transform="rotate(14 516 436)"/>`,
    `<ellipse cx="518" cy="438" rx="20" ry="12" fill="#fbe4c4" transform="rotate(14 518 438)"/>`,
    `<path d="M508 434 L512 446 M518 432 L522 446 M528 436 L528 446" stroke="#b9763c" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
    // head group (tilted)
    `<g transform="translate(492 380) rotate(8)">` +
      // far ear (perked)
      `<path d="M22 -34 C36 -74 64 -68 60 -32 C58 -16 46 -8 38 -12 Z" fill="#c98a52"/>` +
      `<path d="M32 -36 C38 -58 50 -54 49 -36 Z" fill="#f2b8a4"/>` +
      // floppy ear (left/down)
      `<path d="M-26 -26 C-58 -26 -74 10 -62 44 C-56 58 -38 56 -34 42 C-30 26 -28 8 -18 2 Z" fill="#c98a52"/>` +
      `<path d="M-56 22 C-54 38 -46 46 -38 42" fill="none" stroke="#f2c48a" stroke-width="4" stroke-linecap="round" opacity="0.6"/>` +
      // head
      `<ellipse cx="0" cy="0" rx="45" ry="41" fill="${pupG}"/>` +
      `<ellipse cx="-18" cy="-8" rx="18" ry="16" fill="#d99a56" opacity="0.75"/>` +
      // eyes looking left/down at bubbles
      `<circle cx="-20" cy="-6" r="7.6" fill="#2e211b"/><circle cx="-22.4" cy="-8.6" r="2.6" fill="#fff"/>` +
      `<circle cx="-20" cy="-2" r="1.6" fill="#f2c48a"/>` +
      `<circle cx="16" cy="-8" r="7.6" fill="#2e211b"/><circle cx="13.6" cy="-10.6" r="2.6" fill="#fff"/>` +
      `<path d="M-32 -19 Q-20 -26 -8 -19 M6 -21 Q16 -28 28 -21" fill="none" stroke="#8a5434" stroke-width="3.4" stroke-linecap="round"/>` +
      // muzzle
      `<ellipse cx="-36" cy="12" rx="25" ry="19" fill="#fbe8cc"/>` +
      `<path d="M-54 2 Q-64 6 -60 14 Q-56 18 -48 12 Q-54 10 -50 4 Z" fill="#33221c"/>` +
      // open happy mouth & tongue
      `<path d="M-56 16 Q-48 32 -34 22 Z" fill="#7a3228"/>` +
      `<path d="M-48 22 Q-42 38 -34 28 Q-36 22 -42 20 Z" fill="#f28a92"/>` +
      `<path d="M-58 15 Q-48 20 -38 16" fill="none" stroke="#5a3326" stroke-width="2.8" stroke-linecap="round"/>` +
      `<ellipse cx="10" cy="10" rx="10" ry="6" fill="#f28f7a" opacity="0.5"/>` +
      // bubble on nose
      bubble(-62, 4, 8, 0.9) +
      `</g>`,
  );

  // overflowing bubbles & floating bubbles
  s.add(
    bubble(74, 448, 28, 0.92), bubble(52, 480, 22, 0.9), bubble(98, 494, 18, 0.88), bubble(64, 516, 14, 0.86), bubble(120, 430, 16, 0.9), bubble(40, 440, 14, 0.88),
    bubble(540, 468, 20, 0.88), bubble(566, 442, 14, 0.86), bubble(524, 494, 14, 0.86),
    // floating bubbles
    bubble(84, 360, 18, 0.82, "#ffe6ee"), bubble(140, 280, 24, 0.78, "#e2f6ff"), bubble(56, 286, 11, 0.78), bubble(214, 232, 15, 0.8, "#fff0e0"),
    bubble(330, 260, 20, 0.8, "#ffeaf0"), bubble(398, 208, 11, 0.78), bubble(462, 268, 24, 0.8, "#e6f8ff"), bubble(548, 306, 16, 0.8, "#ffeaee"),
    bubble(566, 252, 10, 0.76), bubble(300, 178, 12, 0.76, "#fff3e0"), bubble(212, 150, 17, 0.76, "#e6f8ff"), bubble(490, 154, 14, 0.76),
    bubble(610 - 40, 206, 8, 0.8), bubble(366, 138, 8, 0.75, "#ffeaee"), bubble(104, 202, 9, 0.76),
    sparkle(206, 196, 8, "#ffffff", 0.85, 10), sparkle(420, 232, 7, "#fff6d8", 0.8, -8), sparkle(524, 196, 6, "#ffffff", 0.8, 15), sparkle(270, 120, 6, "#fff6d8", 0.75, 0), sparkle(126, 252, 5, "#ffffff", 0.75, 20),
  );

  s.add(s.halo(300, 540, 240, "#fff6e0", 0.22, 0.5));
  s.vignette(0.24, "#1c3a3e");
}

/* ================================================================== */
/* 187 — The Winter Window                                             */
/* ================================================================== */

export function card187(s: Scene): void {
  const wall = s.lin([
    [0, "#f6d6a8"],
    [0.45, "#eaba88"],
    [1, "#c98e60"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // wainscot below sill
  s.add(
    `<rect x="0" y="614" width="600" height="144" fill="${s.lin([[0, "#b87547"], [0.5, "#965a36"], [1, "#6f3f28"]])}"/>`,
    `<rect x="0" y="614" width="600" height="10" fill="#e0a06a"/>`,
    `<rect x="0" y="624" width="600" height="6" fill="#5e3522" opacity="0.5"/>`,
    `<rect x="52" y="644" width="150" height="92" rx="5" fill="none" stroke="#6b3d26" stroke-width="4" opacity="0.65"/>`,
    `<rect x="398" y="644" width="150" height="92" rx="5" fill="none" stroke="#6b3d26" stroke-width="4" opacity="0.65"/>`,
    `<rect x="52" y="648" width="150" height="6" fill="#e0a06a" opacity="0.4"/>`,
    `<rect x="0" y="746" width="600" height="10" fill="#5a3320"/>`,
    // floor
    `<rect x="0" y="754" width="600" height="46" fill="${s.lin([[0, "#c98852"], [1, "#8a5434"]])}"/>`,
    `<path d="M0 776 H600 M120 754 L100 800 M300 754 L296 800 M480 754 L500 800" stroke="#6b3f28" stroke-width="3" opacity="0.5"/>`,
  );
  // arch window clip
  const arch = "M54 566 L54 156 Q54 44 300 44 Q546 44 546 156 L546 566 Z";
  const wc = s.clipRaw(`<path d="${arch}"/>`);
  const night = s.linAt(
    [
      [0, "#13214c"],
      [0.35, "#2a447c"],
      [0.7, "#5e7fae"],
      [1, "#b7cfe2"],
    ],
    54,
    44,
    54,
    566,
  );
  s.add(`<g clip-path="${wc}">`);
  s.add(`<rect x="40" y="34" width="520" height="540" fill="${night}"/>`);
  s.add(starfield(1871, 46, [60, 56, 540, 330], ["#fff6d8", "#ffe6a0", "#cfe2ff"], { rMax: 1.8, sparkle: 0.24, sparkleR: 5 }));
  s.add(s.halo(462, 144, 120, "#fff0c0", 0.6, 0.35));
  s.add(crescent(462, 144, 34, "#fff3c8", 22));
  s.add(cloud(150, 214, 130, "#3a5286", 0.6), cloud(388, 260, 110, "#456092", 0.5));
  // snowy hills
  s.add(
    ridge([[40, 468], [140, 434], [250, 456], [360, 424], [470, 450], [560, 428]], "#c6d8ec", 580, { opacity: 0.92 }),
    ridge([[40, 522], [130, 496], [260, 516], [390, 488], [560, 508]], "#eaf2fb", 580),
  );
  // snow-laden pines
  s.add(
    pine(120, 522, 132, "#2a4668", 1, "#f6faff"),
    pine(184, 530, 96, "#31527a", 1, "#eef5ff"),
    pine(432, 528, 124, "#2a4668", 1, "#f6faff"),
    pine(498, 534, 92, "#31527a", 1, "#eef5ff"),
  );
  // distant cottage with warm window
  s.add(
    `<g transform="translate(316 470)">` +
      `<rect x="-22" y="-20" width="44" height="32" fill="#3f5276"/>` +
      `<path d="M-28 -20 L0 -42 L28 -20 Z" fill="#f2f8ff"/>` +
      `<rect x="-8" y="-10" width="12" height="12" fill="#ffd27a"/>` +
      `<rect x="12" y="-36" width="8" height="18" fill="#3f5276"/><path d="M10 -38 L26 -38" stroke="#f2f8ff" stroke-width="5"/>` +
      `</g>`,
  );
  // falling snow
  s.add(scatter(1872, 58, [58, 56, 542, 560], ["#ffffff", "#e2eefc"], 1.2, 4, 0.45, 0.95));
  s.add(
    snowflake(112, 118, 10, "#ffffff", 0.92, 12, 2),
    snowflake(206, 84, 7, "#ffffff", 0.82, 0, 1.6),
    snowflake(348, 112, 9, "#ffffff", 0.88, 20, 1.8),
    snowflake(508, 92, 7, "#ffffff", 0.82, 8, 1.5),
    snowflake(96, 254, 8, "#ffffff", 0.82, 18, 1.6),
    snowflake(524, 320, 9, "#ffffff", 0.85, 22, 1.8),
    snowflake(140, 392, 7, "#ffffff", 0.8, 6, 1.5),
    snowflake(470, 408, 8, "#ffffff", 0.82, 14, 1.6),
    snowflake(238, 478, 6, "#ffffff", 0.78, 0, 1.4),
  );
  // frost along corners and bottom
  s.add(
    `<path d="M54 44 L150 44 Q110 92 54 128 Z" fill="#eaf4ff" opacity="0.5"/>`,
    `<path d="M546 44 L454 44 Q494 92 546 126 Z" fill="#eaf4ff" opacity="0.48"/>`,
    `<path d="M54 566 L54 470 Q96 512 128 566 Z" fill="#eaf4ff" opacity="0.52"/>`,
    `<path d="M546 566 L546 486 Q506 524 476 566 Z" fill="#eaf4ff" opacity="0.5"/>`,
    strokePath("M64 128 Q96 104 126 68 M70 168 Q104 144 142 136 M90 200 Q110 178 134 172", "#ffffff", 3.4, 'opacity="0.55"'),
    strokePath("M536 128 Q500 102 468 66 M530 170 Q494 146 456 138 M510 204 Q488 182 462 174", "#ffffff", 3.4, 'opacity="0.52"'),
    strokePath("M68 508 Q102 520 132 552 M74 486 Q106 496 132 520", "#ffffff", 3.2, 'opacity="0.5"'),
    strokePath("M532 510 Q498 522 468 554 M526 488 Q494 498 468 522", "#ffffff", 3.2, 'opacity="0.48"'),
    snowflake(118, 86, 22, "#ffffff", 0.55, 10, 2.2),
    snowflake(488, 88, 22, "#ffffff", 0.55, 18, 2.2),
    snowflake(92, 540, 15, "#ffffff", 0.5, 0, 2),
    snowflake(512, 540, 15, "#ffffff", 0.5, 12, 2),
  );
  // foggy patch & finger doodles
  s.add(
    `<ellipse cx="368" cy="410" rx="126" ry="112" fill="#ffffff" opacity="0.3" filter="${s.blur(9)}"/>`,
    `<ellipse cx="404" cy="446" rx="82" ry="70" fill="#ffffff" opacity="0.22" filter="${s.blur(7)}"/>`,
  );
  // heart doodle
  s.add(
    `<path d="${heartPathD(354, 396, 46)}" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>`,
    `<path d="${heartPathD(354, 396, 46)}" fill="none" stroke="#456496" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  );
  // sun doodle
  s.add(
    `<g transform="translate(444 330)">` +
      [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const x1 = Math.cos((a * Math.PI) / 180) * 30;
        const y1 = Math.sin((a * Math.PI) / 180) * 30;
        const x2 = Math.cos((a * Math.PI) / 180) * 44;
        const y2 = Math.sin((a * Math.PI) / 180) * 44;
        return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#456496" stroke-width="6.5" stroke-linecap="round"/>`;
      }).join("") +
      `<circle r="22" fill="none" stroke="#456496" stroke-width="6.5"/>` +
      `<path d="M-10 -3 Q-6 -8 -2 -3 M6 -3 Q10 -8 14 -3 M-8 8 Q0 15 8 8" fill="none" stroke="#456496" stroke-width="4.6" stroke-linecap="round"/>` +
      `</g>`,
  );
  // star doodle & little snowflakes drawn
  const starD = (cx: number, cy: number, ro: number, ri: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 === 0 ? ro : ri;
      const a = (-90 + i * 36) * (Math.PI / 180);
      pts.push(`${f(cx + Math.cos(a) * rr)},${f(cy + Math.sin(a) * rr)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="none" stroke="#456496" stroke-width="5.4" stroke-linejoin="round"/>`;
  };
  s.add(
    starD(424, 456, 20, 9),
    starD(316, 312, 14, 6.4),
    `<path d="M300 448 Q316 436 334 448 Q352 460 370 446" fill="none" stroke="#456496" stroke-width="5.4" stroke-linecap="round"/>`,
    `<g transform="translate(388 300)" stroke="#456496" stroke-width="4.4" stroke-linecap="round"><path d="M0 -12 V12 M-11 -6 L11 6 M-11 6 L11 -6"/></g>`,
  );
  s.add(`</g>`);
  // window frame
  s.add(
    `<path d="${arch}" fill="none" stroke="#5a3324" stroke-width="24" stroke-linejoin="round"/>`,
    `<path d="${arch}" fill="none" stroke="#f2d9b0" stroke-width="8" stroke-linejoin="round"/>`,
    `<path d="${arch}" fill="none" stroke="#a56a44" stroke-width="3" opacity="0.65"/>`,
    `<rect x="292" y="48" width="16" height="518" fill="#5a3324"/>`,
    `<rect x="289" y="48" width="4" height="518" fill="#a56a44" opacity="0.75"/>`,
    `<path d="M60 286 L540 286" stroke="#5a3324" stroke-width="15"/>`,
    `<path d="M60 292 L540 292" stroke="#a56a44" stroke-width="3.4" opacity="0.75"/>`,
    `<circle cx="300" cy="58" r="15" fill="#5a3324"/><circle cx="300" cy="58" r="7" fill="#f2d9b0"/>`,
  );
  // curtains at edges
  const curL = s.linAt(
    [
      [0, "#e88a76"],
      [0.6, "#cf6e64"],
      [1, "#a84e4a"],
    ],
    0,
    20,
    80,
    480,
  );
  s.add(
    `<rect x="0" y="18" width="600" height="10" fill="#5a3324"/><circle cx="6" cy="23" r="10" fill="#8a5434"/><circle cx="594" cy="23" r="10" fill="#8a5434"/>`,
    `<path d="M0 24 L66 24 C58 120 54 220 58 320 C60 382 52 440 34 486 L0 486 Z" fill="${curL}"/>`,
    `<path d="M24 28 C20 140 22 260 24 380 C26 424 20 456 12 480" fill="none" stroke="#f7c0ac" stroke-width="4.4" opacity="0.55"/>`,
    `<path d="M600 24 L534 24 C542 120 546 220 542 320 C540 382 548 440 566 486 L600 486 Z" fill="${curL}"/>`,
    `<path d="M576 28 C580 140 578 260 576 380 C574 424 580 456 588 480" fill="none" stroke="#f7c0ac" stroke-width="4.4" opacity="0.55"/>`,
    `<path d="M36 322 Q52 334 58 320 M564 322 Q548 334 542 320" fill="none" stroke="#ffd98a" stroke-width="8" stroke-linecap="round"/>`,
  );
  // sill
  s.add(
    `<rect x="30" y="562" width="540" height="22" rx="7" fill="#e0a06a"/>`,
    `<rect x="30" y="562" width="540" height="6" rx="3" fill="#f8d0a0" opacity="0.8"/>`,
    `<rect x="36" y="584" width="528" height="32" rx="4" fill="#965a36"/>`,
    `<rect x="36" y="584" width="528" height="5" fill="#cf8a56" opacity="0.6"/>`,
    `<path d="M60 598 Q180 594 300 600 M330 596 Q440 602 540 596" fill="none" stroke="#6b3d26" stroke-width="2.4" opacity="0.5"/>`,
    `<path d="M50 614 L50 634 Q62 636 66 616 Z" fill="#7c4a2c"/><path d="M550 614 L550 634 Q538 636 534 616 Z" fill="#7c4a2c"/>`,
    `<ellipse cx="300" cy="622" rx="270" ry="9" fill="#4a2416" opacity="0.22"/>`,
  );

  // mittens drying on string over sill edge
  s.add(
    strokePath("M366 584 Q420 594 476 582", "#fff3dc", 3, 'opacity="0.85"'),
    `<circle cx="366" cy="584" r="4.4" fill="#c9925a"/><circle cx="476" cy="582" r="4.4" fill="#c9925a"/>`,
    // teal mitten
    `<g transform="translate(398 588) rotate(-4)">` +
      `<path d="M-17 0 L17 0 L17 18 L-17 18 Z" fill="#8fc0b6"/>` +
      `<path d="M-17 6 L17 6 M-17 12 L17 12" stroke="#fff3dc" stroke-width="3" opacity="0.7"/>` +
      `<path d="M-18 18 L18 18 L20 46 Q20 66 2 68 Q-18 68 -18 48 Z" fill="#4f918a"/>` +
      `<path d="M-18 32 Q-38 32 -36 46 Q-34 54 -22 52 L-18 48 Z" fill="#4f918a"/>` +
      `<path d="M0 24 L0 30 M-8 36 L8 36 M0 36 L0 48 M-6 48 L6 48 M0 48 L0 58" stroke="#fff3dc" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>` +
      `<circle cx="0" cy="68" r="4" fill="#e07a6a"/><circle cx="-8" cy="53" r="3.6" fill="#e07a6a"/><circle cx="8" cy="53" r="3.6" fill="#e07a6a"/>` +
      `</g>`,
    // rose mitten
    `<g transform="translate(448 586) rotate(4)">` +
      `<path d="M-16 0 L16 0 L16 18 L-16 18 Z" fill="#f2d0a8"/>` +
      `<path d="M-16 6 L16 6 M-16 12 L16 12" stroke="#fff3dc" stroke-width="3" opacity="0.7"/>` +
      `<path d="M-17 18 L17 18 L19 44 Q19 64 2 66 Q-17 66 -17 46 Z" fill="#e07a6a"/>` +
      `<path d="M-17 32 Q-36 32 -34 45 Q-32 53 -21 51 L-17 47 Z" fill="#e07a6a"/>` +
      `<path d="M0 26 L0 56 M-7 32 L7 32 M-8 44 L8 44 M-5 52 L5 52" stroke="#fff3dc" stroke-width="3.4" stroke-linecap="round" opacity="0.85"/>` +
      `<circle cx="0" cy="67" r="4" fill="#5d9e96"/><circle cx="-7" cy="52" r="3.4" fill="#5d9e96"/><circle cx="7" cy="52" r="3.4" fill="#5d9e96"/>` +
      `</g>`,
    // droplets under mittens
    `<path d="M394 664 Q398 674 394 678 Q390 674 394 664 Z" fill="#bfe4ee" opacity="0.85"/>`,
    `<path d="M446 660 Q450 670 446 674 Q442 670 446 660 Z" fill="#bfe4ee" opacity="0.85"/>`,
  );

  // candle on right of sill
  s.add(
    s.halo(512, 478, 160, "#ffcf7a", 0.58, 0.36),
    `<ellipse cx="512" cy="566" rx="42" ry="10" fill="#a86a2a"/>`,
    `<ellipse cx="512" cy="562" rx="42" ry="10" fill="#e8b056"/>`,
    `<ellipse cx="512" cy="560" rx="32" ry="7" fill="#ffe2a0"/>`,
    `<path d="M544 540 Q574 540 570 554 Q566 564 542 560" fill="none" stroke="#d9a84a" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M492 560 L494 498 Q512 490 530 498 L532 560 Q512 568 492 560 Z" fill="${s.linAt([[0, "#fff3d0"], [0.45, "#f6d28a"], [1, "#d9a04e"]], 492, 494, 532, 564)}" stroke="#b9843a" stroke-width="2.6"/>`,
    `<path d="M494 512 Q502 520 498 536 Q496 546 500 556" fill="none" stroke="#fffaf0" stroke-width="6" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M528 510 Q538 522 532 540 Q530 550 534 558" fill="none" stroke="#c9924a" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`,
    `<ellipse cx="512" cy="496" rx="19" ry="6" fill="#ffe6b0"/>`,
    `<path d="M512 494 L512 482" stroke="#4a2a1a" stroke-width="3.8" stroke-linecap="round"/>`,
    `<path d="M512 450 Q531 474 512 494 Q493 474 512 450 Z" fill="#ff9a3c"/>`,
    `<path d="M512 460 Q524 476 512 490 Q500 476 512 460 Z" fill="#ffe08a"/>`,
    `<path d="M512 470 Q518 480 512 488 Q506 480 512 470 Z" fill="#fffbe8"/>`,
    `<ellipse cx="512" cy="478" rx="26" ry="32" fill="#ffe6a0" opacity="0.32" filter="${s.blur(5)}"/>`,
  );

  // child drawing on foggy glass
  const skin = "#f8cfa8";
  const sweater = s.linAt(
    [
      [0, "#e88a7a"],
      [0.55, "#cf6a62"],
      [1, "#a84c4c"],
    ],
    120,
    470,
    230,
    710,
  );
  s.add(
    `<ellipse cx="166" cy="784" rx="86" ry="12" fill="#2e160e" opacity="0.35"/>`,
    // legs & slippers
    `<path d="M136 690 L134 762" stroke="#4f918a" stroke-width="24" stroke-linecap="round"/>`,
    `<path d="M188 690 L194 762" stroke="#4f918a" stroke-width="24" stroke-linecap="round"/>`,
    `<path d="M132 724 L134 762 M190 724 L194 762" stroke="#8fc0b6" stroke-width="4" stroke-dasharray="4 8" opacity="0.7"/>`,
    `<ellipse cx="126" cy="772" rx="26" ry="12" fill="#fff3dc"/><ellipse cx="200" cy="772" rx="26" ry="12" fill="#fff3dc"/>`,
    `<path d="M110 768 Q126 760 142 768 M186 768 Q200 760 214 768" fill="none" stroke="#e07a6a" stroke-width="5" stroke-linecap="round"/>`,
    // sweater tunic
    `<path d="M118 520 C112 580 110 650 112 708 L212 708 C218 650 216 578 208 518 C194 494 136 494 118 520 Z" fill="${sweater}"/>`,
    `<path d="M122 592 Q164 602 210 590 M116 686 Q164 696 212 684" fill="none" stroke="#fff3dc" stroke-width="7" opacity="0.8"/>`,
    // nordic pattern diamonds
    ...[0, 1, 2, 3, 4].map((i) => `<path d="M${136 + i * 16} 602 l6 8 l-6 8 l-6 -8 Z M${136 + i * 16} 670 l6 8 l-6 8 l-6 -8 Z" fill="#fff3dc" opacity="0.85"/>`),
    // scarf
    `<path d="M124 492 Q164 512 208 490 L212 512 Q164 534 120 514 Z" fill="#4f918a"/>`,
    `<path d="M196 508 L216 556 L198 562 L180 516 Z" fill="#4f918a"/>`,
    `<path d="M206 550 L220 548 M202 560 L216 558" stroke="#fff3dc" stroke-width="4" stroke-linecap="round"/>`,
    // head
    `<circle cx="140" cy="398" r="21" fill="#a8502e"/>`,
    `<path d="M128 412 Q136 388 160 392" fill="none" stroke="#e88a5a" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    `<circle cx="166" cy="428" r="43" fill="${skin}"/>`,
    `<path d="M126 432 C122 392 150 370 180 376 C204 380 216 402 212 426 C196 404 178 396 160 396 C144 402 134 416 126 432 Z" fill="#a8502e"/>`,
    `<path d="M136 424 Q132 440 138 456" fill="none" stroke="#a8502e" stroke-width="9" stroke-linecap="round"/>`,
    // face looking up-right
    `<ellipse cx="178" cy="420" rx="6.5" ry="8" fill="#33201a"/><ellipse cx="200" cy="414" rx="5.6" ry="7.2" fill="#33201a"/>`,
    `<circle cx="180.4" cy="417" r="2.2" fill="#fff"/><circle cx="202" cy="411" r="2" fill="#fff"/>`,
    `<path d="M166 406 Q178 400 188 406 M194 400 Q202 396 210 402" fill="none" stroke="#7a3f28" stroke-width="3.2" stroke-linecap="round"/>`,
    `<path d="M192 428 Q196 432 192 435" fill="none" stroke="#c98a62" stroke-width="2.6" stroke-linecap="round"/>`,
    `<ellipse cx="174" cy="442" rx="11" ry="7" fill="#f28f7a" opacity="0.58"/>`,
    `<path d="M180 446 Q190 458 202 444 Q192 442 180 446 Z" fill="#a8483e"/>`,
    `<path d="M184 450 Q191 454 198 448" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    dot(182, 436, 1.5, "#c9865c"), dot(176, 440, 1.5, "#c9865c"),
    // left arm down
    `<path d="M124 530 C112 570 112 616 124 650" fill="none" stroke="${sweater}" stroke-width="30" stroke-linecap="round"/>`,
    `<ellipse cx="126" cy="656" rx="14" ry="16" fill="${skin}"/>`,
  );
  // raised arm touching glass
  s.add(
    `<path d="M200 522 C224 500 250 466 266 424" fill="none" stroke="${sweater}" stroke-width="30" stroke-linecap="round"/>`,
    `<path d="M258 430 C270 404 282 378 292 356" fill="none" stroke="${skin}" stroke-width="19" stroke-linecap="round"/>`,
    `<ellipse cx="297" cy="348" rx="13" ry="12" fill="${skin}" transform="rotate(-30 297 348)"/>`,
    `<path d="M300 338 L314 326" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>`,
    `<circle cx="316" cy="324" r="5.4" fill="${skin}"/>`,
    s.halo(318, 328, 26, "#d9ecff", 0.6, 0.4),
    sparkle(322, 320, 6, "#ffffff", 0.9, 10),
    sparkle(334, 336, 4, "#ffffff", 0.8, 0),
  );

  // warm dust & reflections
  s.add(dust(1873, 20, [420, 430], [540, 560], 60, ["#ffe6a8", "#fff3d0"], { rMin: 1, rMax: 2.8, sparkle: 0.3, oMin: 0.3, oMax: 0.75 }));
  s.add(dust(1874, 16, [120, 240], [360, 380], 80, ["#dcecff", "#ffffff"], { rMin: 1, rMax: 2.4, sparkle: 0.2, oMin: 0.2, oMax: 0.6 }));

  s.vignette(0.26, "#1e1430");
}

/* ================================================================== */
/* 188 — The Honey Toast                                               */
/* ================================================================== */

export function card188(s: Scene): void {
  const wall = s.lin([
    [0, "#fff1d2"],
    [0.45, "#f9dfae"],
    [1, "#edc288"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  s.add(s.halo(520, 90, 250, "#fff6d8", 0.7, 0.4));
  // window
  const wClip = s.clipRaw(`<path d="M40 388 L40 112 Q40 46 110 46 L300 46 Q370 46 370 112 L370 388 Z"/>`);
  s.add(`<g clip-path="${wClip}">`);
  s.add(`<rect x="30" y="36" width="352" height="362" fill="${s.linAt([[0, "#9fe0e8"], [0.5, "#d9f4e4"], [1, "#fff3c8"]], 40, 46, 40, 388)}"/>`);
  s.add(s.halo(310, 114, 170, "#fff8d0", 0.9, 0.34), `<circle cx="310" cy="114" r="38" fill="#fff9e0"/>`);
  s.add(cloud(140, 150, 90, "#ffffff", 0.85), cloud(270, 190, 60, "#ffffff", 0.6));
  s.add(ridge([[30, 312], [120, 274], [220, 296], [310, 268], [380, 282]], "#a8d29a", 430));
  s.add(ridge([[30, 352], [130, 326], [240, 344], [380, 318]], "#78b47a", 430));
  // garden flowers & fence
  s.add(foliageCluster(92, 356, 52, ["#5f9e6e", "#7ab884", "#4f8a64"], 1881, 9), foliageCluster(300, 362, 52, ["#5f9e6e", "#7ab884", "#4f8a64"], 1882, 9));
  s.add(scatter(1883, 22, [60, 300, 360, 380], ["#ffffff", "#ffd9e0", "#ffe08a", "#ffb4a2"], 2.4, 4.8, 0.6, 0.95));
  s.add(
    ...[[84, 392, 0.75, "#ffd27a"] as const, [404, 404, 0.6, "#fff3dc"] as const].map(([bx, by, bs, bc]) => ``),
    `<path d="M58 236 L110 150 L162 236 Z" fill="#ffffff" opacity="0.2"/>`,
  );
  s.add(`</g>`);
  s.add(
    `<path d="M40 388 L40 112 Q40 46 110 46 L300 46 Q370 46 370 112 L370 388 Z" fill="none" stroke="#6b3b28" stroke-width="18"/>`,
    `<path d="M50 388 L50 116 Q50 56 112 56 L300 56 Q360 56 360 116 L360 388 Z" fill="none" stroke="#fff1d8" stroke-width="5" opacity="0.8"/>`,
    `<rect x="199" y="52" width="11" height="336" fill="#6b3b28"/>`,
    `<rect x="46" y="214" width="318" height="11" fill="#6b3b28"/>`,
    `<rect x="202" y="52" width="3" height="336" fill="#a56a48" opacity="0.7"/>`,
  );
  // curtains
  s.add(
    `<rect x="10" y="24" width="384" height="9" rx="4" fill="#6b3b28"/><circle cx="10" cy="28" r="9" fill="#8a5434"/><circle cx="394" cy="28" r="9" fill="#8a5434"/>`,
    `<path d="M18 30 L76 30 C68 80 58 150 62 230 C64 300 54 360 42 404 L18 404 Z" fill="#5d9e96"/>`,
    `<path d="M36 34 C32 120 32 210 36 300 C38 350 34 380 30 400" fill="none" stroke="#a8d6cc" stroke-width="4" opacity="0.55"/>`,
    `<path d="M392 30 L336 30 C344 80 354 150 350 230 C348 300 358 360 370 404 L392 404 Z" fill="#5d9e96"/>`,
    `<path d="M376 34 C380 120 380 210 376 300 C374 350 378 380 382 400" fill="none" stroke="#a8d6cc" stroke-width="4" opacity="0.55"/>`,
    `<path d="M30 232 Q52 244 64 228 M380 232 Q358 244 346 228" fill="none" stroke="#f2c98a" stroke-width="8" stroke-linecap="round"/>`,
  );

  // right wall: framed honeycomb art & shelf
  s.add(
    `<rect x="444" y="86" width="112" height="116" rx="6" fill="#8a5a34"/>`,
    `<rect x="454" y="96" width="92" height="96" rx="3" fill="#fff3d8"/>`,
    // honeycomb hexes
    `<g fill="none" stroke="#e8a02e" stroke-width="4" stroke-linejoin="round">` +
      [0, 1, 2].map((i) => `<polygon points="${470 + (i % 2) * 20 + Math.floor(i / 2) * 0},${118 + i * 18}"/>`).join("") +
      `<path d="M468 128 l10 -18 l10 18 l-10 18 Z M488 146 l10 -18 l10 18 l-10 18 Z M488 110 l10 -18 l10 18 l-10 18 Z M508 128 l10 -18 l10 18 l-10 18 Z M468 164 l10 -18 l10 18 l-10 18 Z"/>` +
      `</g>`,
    `<circle cx="500" cy="150" r="8" fill="#f2b02e"/><ellipse cx="520" cy="128" rx="5" ry="4" fill="#f2b02e"/>`,
    `<rect x="444" y="86" width="112" height="116" rx="6" fill="none" stroke="#c08a4a" stroke-width="4"/>`,
    // shelf
    `<path d="M430 286 L430 308 L450 286 Z" fill="#8a5432"/><path d="M590 286 L590 308 L570 286 Z" fill="#8a5432"/>`,
    `<rect x="420" y="272" width="180" height="14" rx="5" fill="#b9794a"/>`,
    `<rect x="420" y="272" width="180" height="4" rx="2" fill="#e8b47e" opacity="0.75"/>`,
    // plant pot & little honey jar on shelf
    `<path d="M438 248 L470 248 L466 272 L442 272 Z" fill="#e07a6a"/><rect x="436" y="242" width="36" height="8" rx="3" fill="#c95f52"/>`,
    fernFrond(454, 244, 40, -102, -4, "#3a8a66", "#8acb93", 4, 0.34),
    fernFrond(454, 244, 34, -62, 4, "#357f5e", "#7cc48a", 4, 0.34),
    `<rect x="508" y="242" width="34" height="30" rx="7" fill="#f2b02e" opacity="0.9"/><rect x="508" y="242" width="34" height="30" rx="7" fill="none" stroke="#c98a3a" stroke-width="2.4"/>`,
    `<rect x="506" y="234" width="38" height="10" rx="3" fill="#fff3dc"/><path d="M510 248 L540 248" stroke="#fff3dc" stroke-width="5" opacity="0.5"/>`,
    `<circle cx="525" cy="258" r="5" fill="#fff3dc" opacity="0.65"/>`,
    `<circle cx="560" cy="256" r="15" fill="#e07a6a"/><circle cx="560" cy="248" r="10" fill="#e07a6a"/><path d="M560 240 Q566 226 574 230" fill="none" stroke="#6aa46a" stroke-width="4" stroke-linecap="round"/>`,
  );

  // table with gingham cloth
  const tableG = s.linAt(
    [
      [0, "#fff8e8"],
      [0.5, "#fff1d6"],
      [1, "#f2d9ae"],
    ],
    0,
    554,
    0,
    800,
  );
  s.add(
    `<path d="M0 556 Q300 544 600 552 L600 800 L0 800 Z" fill="${tableG}"/>`,
    `<path d="M0 556 Q300 544 600 552" fill="none" stroke="#ffffff" stroke-width="8" opacity="0.8"/>`,
  );
  // gingham lines
  for (let i = 0; i < 10; i++) {
    const y = 584 + i * 24;
    s.add(`<path d="M0 ${y} Q300 ${y - 6} 600 ${y - 2}" stroke="#f4b85e" stroke-width="11" opacity="0.34" fill="none"/>`);
  }
  for (let i = 0; i < 12; i++) {
    const x = 14 + i * 52;
    s.add(`<path d="M${x + 40} 558 L${x - 20} 800" stroke="#f4b85e" stroke-width="11" opacity="0.3"/>`);
  }

  // bear
  const furG = s.linAt(
    [
      [0, "#e2a468"],
      [0.5, "#c98548"],
      [1, "#9c6034"],
    ],
    170,
    330,
    306,
    520,
  );
  const furD = "#a86a3c";
  s.add(
    `<ellipse cx="232" cy="566" rx="108" ry="96" fill="${furG}"/>`,
    // apron bib
    `<path d="M196 498 L268 498 L276 590 L188 590 Z" fill="#fff3dc"/>`,
    `<path d="M196 498 L186 474 M268 498 L278 472" stroke="#e8b47e" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M190 586 L274 586" stroke="#e07a6a" stroke-width="8"/>`,
    `<path d="M208 528 Q232 522 256 528 L254 552 Q232 560 210 552 Z" fill="#f6e2c0"/>`,
    // little honey pot motif
    `<path d="M220 536 L244 536 L241 550 Q232 554 223 550 Z" fill="#f2b02e"/><path d="M222 534 L242 534" stroke="#c98a3a" stroke-width="3"/>`,
    // ears & head
    `<circle cx="180" cy="332" r="25" fill="${furG}"/><circle cx="180" cy="332" r="14" fill="#f2c4a0"/>`,
    `<circle cx="292" cy="332" r="25" fill="${furG}"/><circle cx="292" cy="332" r="14" fill="#f2c4a0"/>`,
    `<ellipse cx="236" cy="390" rx="63" ry="59" fill="${furG}"/>`,
    `<path d="M194 352 Q216 340 238 342" fill="none" stroke="#f6d2a4" stroke-width="7" stroke-linecap="round" opacity="0.55"/>`,
    `<path d="M224 332 Q236 322 248 332 Q240 338 236 334 Q232 338 224 332 Z" fill="${furD}"/>`,
    // eyes looking down-right
    `<ellipse cx="252" cy="392" rx="7.5" ry="9" fill="#33201a"/><circle cx="254.4" cy="389" r="2.6" fill="#fff"/>`,
    `<ellipse cx="284" cy="388" rx="7.2" ry="8.6" fill="#33201a"/><circle cx="286.2" cy="385.2" r="2.4" fill="#fff"/>`,
    `<path d="M242 376 Q252 370 264 376 M274 372 Q284 366 294 372" fill="none" stroke="#7a4426" stroke-width="3.4" stroke-linecap="round"/>`,
    `<ellipse cx="190" cy="422" rx="13" ry="8" fill="#f08f7a" opacity="0.52"/><ellipse cx="288" cy="418" rx="12" ry="7.5" fill="#f08f7a" opacity="0.52"/>`,
    // muzzle
    `<ellipse cx="244" cy="424" rx="35" ry="26" fill="#f7dcbe"/>`,
    `<path d="M233 410 Q244 402 255 410 Q253 420 244 423 Q235 420 233 410 Z" fill="#3a251f"/>`,
    `<path d="M244 423 Q238 434 228 430 M244 423 Q250 434 260 430" fill="none" stroke="#6a4534" stroke-width="2.6" stroke-linecap="round"/>`,
    `<path d="M238 432 Q244 440 250 432" fill="#e07a6a" opacity="0.8"/>`,
    // left paw on table near jar
    `<path d="M164 520 C142 552 136 580 144 602" fill="none" stroke="${furD}" stroke-width="31" stroke-linecap="round"/>`,
    `<ellipse cx="150" cy="610" rx="28" ry="21" fill="#a8623a"/>`,
    `<path d="M138 604 L142 618 M152 602 L154 618 M166 604 L166 616" stroke="#7a4224" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/>`,
    // right arm raised holding dipper
    `<path d="M292 512 C310 512 324 520 328 534" fill="none" stroke="${furD}" stroke-width="31" stroke-linecap="round"/>`,
    `<ellipse cx="326" cy="540" rx="26" ry="21" fill="#a8623a"/>`,
  );
  // honey dipper & stream
  s.add(
    s.halo(318, 606, 90, "#ffd76a", 0.45, 0.4),
    `<g transform="translate(312 520) rotate(10)">` +
      `<rect x="-7" y="-44" width="14" height="68" rx="7" fill="#b97a46"/>` +
      `<rect x="-3" y="-40" width="4" height="58" rx="2" fill="#e8b47e" opacity="0.6"/>` +
      `<ellipse cx="0" cy="28" rx="20" ry="9" fill="#c98a52"/><ellipse cx="0" cy="38" rx="22" ry="9.5" fill="#b97a46"/><ellipse cx="0" cy="48" rx="18" ry="8.5" fill="#c98a52"/>` +
      `<path d="M-17 26 Q0 36 17 26 L19 34 Q0 44 -19 34 Z" fill="#f2b02e"/>` +
      `<path d="M-19 38 Q0 48 19 38 L16 46 Q0 54 -16 46 Z" fill="#e89a2e"/>` +
      `<path d="M-19 50 Q0 58 19 50 Q12 62 0 64 Q-12 62 -19 50 Z" fill="#f2b02e"/>` +
      `</g>`,
    // honey stream
    `<path d="M304 580 C294 600 310 608 312 622 C314 634 322 642 330 650" fill="none" stroke="#e89024" stroke-width="16" stroke-linecap="round"/>`,
    `<path d="M304 580 C294 600 310 608 312 622 C314 634 322 642 330 650" fill="none" stroke="#f8b83a" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M304 580 C294 600 310 608 312 622 C314 634 322 642 330 650" fill="none" stroke="#ffe69a" stroke-width="4" stroke-linecap="round" opacity="0.9"/>`,
    `<ellipse cx="331" cy="654" rx="19" ry="9" fill="#f2a02e"/>`,
    `<ellipse cx="327" cy="651" rx="8" ry="3.4" fill="#ffe08a"/>`,
    `<circle cx="291" cy="612" r="6" fill="#f6b83a"/><circle cx="304" cy="640" r="5" fill="#f6b83a"/><circle cx="340" cy="630" r="4.4" fill="#f6b83a"/>`,
    sparkle(342, 600, 6, "#fff3c0", 0.85, 10),
    sparkle(288, 578, 5, "#fff3c0", 0.75, 0),
  );
  // paw over dipper handle
  s.add(
    `<ellipse cx="322" cy="544" rx="24" ry="19" fill="#a8623a"/>`,
    `<ellipse cx="320" cy="540" rx="19" ry="14" fill="#b96f42"/>`,
    `<path d="M310 534 L314 548 M322 532 L324 548" stroke="#7a4224" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>`,
  );

  // toast on plate
  const toast = (x: number, y: number, rot: number, sc: number, butter: boolean) => {
    const crust = "M-46 -18 C-50 -52 -22 -58 0 -44 C22 -58 50 -52 46 -18 L46 32 Q46 46 32 46 L-32 46 Q-46 46 -46 32 Z";
    return (
      `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${sc})">` +
      `<path d="${crust}" fill="#a86436"/>` +
      `<g transform="translate(0 6) scale(0.88)"><path d="${crust}" fill="#f2c274"/></g>` +
      `<g transform="translate(0 6) scale(0.88)"><path d="${crust}" fill="none" stroke="#ffe0a0" stroke-width="4" opacity="0.5"/></g>` +
      `<circle cx="-24" cy="-12" r="3" fill="#d99a52" opacity="0.6"/><circle cx="-14" cy="16" r="2.6" fill="#d99a52" opacity="0.55"/><circle cx="18" cy="-20" r="2.4" fill="#d99a52" opacity="0.55"/><circle cx="24" cy="20" r="3" fill="#d99a52" opacity="0.5"/>` +
      (butter
        ? `<rect x="-18" y="-14" width="32" height="24" rx="5" fill="#ffe07a" transform="rotate(-8)"/><path d="M-12 -6 L8 -10" stroke="#fff6c8" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`
        : "") +
      `<path d="M-24 18 Q-4 8 20 16 M-10 28 Q12 20 30 26" fill="none" stroke="#f2a02e" stroke-width="7" stroke-linecap="round" opacity="0.9"/>` +
      `<path d="M-22 15 Q-4 6 18 13" fill="none" stroke="#ffe08a" stroke-width="2.8" stroke-linecap="round" opacity="0.85"/>` +
      `</g>`
    );
  };
  s.add(
    `<ellipse cx="314" cy="704" rx="144" ry="32" fill="#3a1c10" opacity="0.28"/>`,
    `<ellipse cx="312" cy="692" rx="136" ry="32" fill="#fff8ec"/>`,
    `<ellipse cx="312" cy="692" rx="136" ry="32" fill="none" stroke="#5d9e96" stroke-width="6"/>`,
    `<ellipse cx="312" cy="688" rx="114" ry="24" fill="#fff3dc"/>`,
    toast(280, 658, -9, 1.08, false),
    toast(346, 664, 7, 1.12, true),
    // honey pool on toast
    `<ellipse cx="334" cy="668" rx="20" ry="8" fill="#f2a02e" transform="rotate(7 334 668)"/>`,
    `<ellipse cx="330" cy="665" rx="9" ry="3.4" fill="#ffe08a" transform="rotate(7 330 665)"/>`,
    `<path d="M366 686 Q374 696 366 700 Q358 696 366 686 Z" fill="#f2a02e"/>`,
    `<path d="M286 690 Q292 698 286 702 Q280 698 286 690 Z" fill="#f2a02e"/>`,
  );

  // honey jar (left)
  s.add(
    `<ellipse cx="138" cy="706" rx="64" ry="12" fill="#3a1c10" opacity="0.28"/>`,
    `<rect x="98" y="590" width="80" height="106" rx="18" fill="#fff7e6" opacity="0.5"/>`,
    `<path d="M100 612 Q138 598 176 612 L176 682 Q176 694 162 696 L114 696 Q100 694 100 682 Z" fill="${s.linAt([[0, "#ffcf5a"], [0.5, "#f2a62e"], [1, "#c97a1e"]], 100, 600, 176, 696)}"/>`,
    `<rect x="98" y="590" width="80" height="106" rx="18" fill="none" stroke="#c9923a" stroke-width="4"/>`,
    `<path d="M112 614 Q106 644 112 676" fill="none" stroke="#fff3c8" stroke-width="6" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M100 612 Q138 598 176 612" fill="none" stroke="#fff3c8" stroke-width="4" opacity="0.55"/>`,
    // cloth lid
    `<path d="M92 588 Q138 564 184 588 L180 608 Q138 594 96 608 Z" fill="#e88a7a"/>`,
    `<path d="M104 584 L100 602 M124 576 L122 598 M146 572 L146 596 M166 576 L168 598" stroke="#fff3dc" stroke-width="4" opacity="0.7"/>`,
    `<path d="M94 602 Q138 590 182 602" fill="none" stroke="#c9925a" stroke-width="5" stroke-linecap="round"/>`,
    `<path d="M178 602 Q198 596 196 610 Q192 618 180 610" fill="none" stroke="#c9925a" stroke-width="4" stroke-linecap="round"/>`,
    // label
    `<rect x="114" y="628" width="48" height="46" rx="6" fill="#fff3dc"/>`,
    `<rect x="114" y="628" width="48" height="46" rx="6" fill="none" stroke="#c98a3a" stroke-width="2.6"/>`,
    heart(138, 648, 11, "#e07a6a"),
    `<path d="M124 660 L152 660" stroke="#c98a3a" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
    // honeycomb piece beside jar
    `<g transform="translate(190 700) rotate(12)"><path d="M0 0 l12 -7 l12 7 l0 14 l-12 7 l-12 -7 Z" fill="#f2b02e"/><path d="M12 14 l12 -7 l12 7 l0 14 l-12 7 l-12 -7 Z" fill="#f6c04a"/><path d="M-12 14 l12 -7 l12 7 l0 14 l-12 7 l-12 -7 Z" fill="#e89a2e"/></g>`,
    // little bee near jar
    `<g transform="translate(86 556) rotate(-18)"><ellipse cx="0" cy="0" rx="11" ry="8" fill="#f2b02e"/><path d="M-4 -6 L-4 6 M3 -7 L3 7" stroke="#3a251f" stroke-width="3"/><ellipse cx="-4" cy="-10" rx="8" ry="5" fill="#ffffff" opacity="0.65"/><ellipse cx="6" cy="-10" rx="8" ry="5" fill="#ffffff" opacity="0.65"/><circle cx="11" cy="-1" r="2" fill="#3a251f"/></g>`,
  );

  // teapot & teacup (right)
  s.add(
    s.halo(476, 610, 70, "#fff3d8", 0.35, 0.4),
    `<ellipse cx="470" cy="702" rx="76" ry="12" fill="#3a1c10" opacity="0.26"/>`,
    `<path d="M510 650 Q552 648 544 676 Q538 688 508 682" fill="none" stroke="#f2d9b8" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M430 636 Q402 630 408 652 Q412 664 432 660" fill="none" stroke="#f2d9b8" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M470 604 C440 606 426 634 432 662 C438 690 462 702 486 698 C512 692 526 668 524 642 C522 620 506 604 486 602 Z" fill="${s.linAt([[0, "#fffaf0"], [0.55, "#f6e2c4"], [1, "#d9b48e"]], 428, 604, 524, 698)}"/>`,
    `<path d="M448 624 Q458 610 474 608" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.75"/>`,
    // rose motif
    roseSmall(486, 650, 17, 10, "#e88a7a", "#f2a89a", "#fbe0d2", "#b8544a"),
    leaf(476, 664, 24, 150, "#5f9a6a", "#a8d6a8"),
    leaf(498, 638, 22, -40, "#4f8a5e", "#a8d6a8"),
    `<path d="M432 668 Q470 684 518 664" fill="none" stroke="#e0b06a" stroke-width="4" opacity="0.7"/>`,
    `<ellipse cx="478" cy="602" rx="28" ry="9" fill="#f6e2c4"/>`,
    `<ellipse cx="478" cy="596" rx="19" ry="7" fill="#f2c98a"/>`,
    roseSmall(478, 588, 10, 0, "#e88a7a", "#f2a89a", "#fbe0d2", "#b8544a"),
    // teacup
    `<ellipse cx="546" cy="734" rx="44" ry="10" fill="#3a1c10" opacity="0.25"/>`,
    `<ellipse cx="544" cy="724" rx="42" ry="10" fill="#fff8ec"/>`,
    `<ellipse cx="544" cy="724" rx="42" ry="10" fill="none" stroke="#5d9e96" stroke-width="4"/>`,
    `<path d="M574 692 Q594 692 590 706 Q586 716 572 712" fill="none" stroke="#fff8ec" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M514 686 L574 686 L568 720 Q544 730 520 720 Z" fill="#fff8ec"/>`,
    `<path d="M518 706 L570 706 L568 720 Q544 730 520 720 Z" fill="#e88a7a"/>`,
    roseSmall(544, 696, 10, 0, "#e88a7a", "#f2a89a", "#fbe0d2", "#b8544a"),
    `<ellipse cx="544" cy="686" rx="28" ry="7" fill="#c9823a"/>`,
    `<path d="M554 672 Q576 670 576 686 Q576 692 570 690" fill="#ffe08a" opacity="0.9"/>`,
    steam(544, 674, 54, "#fff6ea", 0.55, 4.4, 1884),
    steam(478, 588, 66, "#fff6ea", 0.5, 4.6, 1885),
  );

  // light shafts & foreground details
  s.add(lightShaft(s, [[310, 114], [430, 360], [360, 690], [120, 640]], "#fff3c0", 0.17, 12));
  s.add(dust(1886, 22, [150, 200], [480, 600], 100, ["#fff8d8", "#ffe6a0"], { rMin: 1, rMax: 3, sparkle: 0.32, oMin: 0.25, oMax: 0.75 }));
  s.add(scatter(1887, 20, [90, 610, 540, 760], ["#d99a52", "#f2c274", "#f2a02e"], 1.4, 3.4, 0.4, 0.8));
  s.add(sparkle(408, 606, 6, "#fff3c0", 0.8, 10), sparkle(258, 640, 5, "#fff3c0", 0.7, 0), sparkle(448, 560, 5, "#ffe6a8", 0.7, 15));

  s.vignette(0.24, "#2e160e");
}

/* ================================================================== */
/* 189 — The Bookshelf Ladder                                          */
/* ================================================================== */

export function card189(s: Scene): void {
  const wall = s.lin([
    [0, "#1f2b3a"],
    [0.5, "#2a3a44"],
    [1, "#17222c"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // crown molding & top warm glow
  s.add(
    `<rect x="0" y="0" width="600" height="28" fill="#2f2018"/>`,
    `<rect x="0" y="24" width="600" height="8" fill="#5a3a28"/>`,
    s.halo(520, 360, 260, "#ffcf7a", 0.36, 0.42),
  );
  // floor
  s.add(
    `<rect x="0" y="724" width="600" height="76" fill="${s.lin([[0, "#6b3d28"], [0.5, "#55301f"], [1, "#331b14"]])}"/>`,
    `<path d="M0 748 H600 M0 774 H600 M150 724 L120 800 M310 724 L300 800 M470 724 L500 800" stroke="#2e1811" stroke-width="3" opacity="0.5"/>`,
    `<ellipse cx="330" cy="756" rx="270" ry="44" fill="#ffcf7a" opacity="0.1" filter="${s.blur(10)}"/>`,
  );
  // bookshelf case
  s.add(
    `<rect x="24" y="32" width="540" height="702" rx="8" fill="#3a2218"/>`,
    `<rect x="42" y="50" width="504" height="672" fill="#25161a"/>`,
    // vertical planks on back panel
    `<path d="M126 50 V722 M210 50 V722 M294 50 V722 M378 50 V722 M462 50 V722" stroke="#1a0f14" stroke-width="3" opacity="0.55"/>`,
  );
  // shelves boards & rows
  const palA = ["#d97a6a", "#e8b04a", "#5d9e96", "#f2d9b4", "#9c5e86", "#7fae6a", "#c96a4a", "#4f86a6", "#e6c27a", "#b95a6e", "#6a8a9a", "#d9a06a"];
  const palB = ["#e88a5a", "#4f8f88", "#f2c25a", "#b85a6a", "#8fb07a", "#f6e2c4", "#7a6aa8", "#c9503e", "#5f9eb0", "#d99a56"];
  const shelfYs = [178, 314, 450, 586, 716];
  // rows first (so boards overlap bottom edge)
  s.add(
    bookRow(54, 238, 178, 112, 1891, palA),
    bookRow(344, 534, 178, 108, 1892, palB),
    bookRow(54, 174, 314, 112, 1893, palB),
    bookRow(262, 534, 314, 110, 1894, palA),
    bookRow(54, 300, 450, 114, 1895, palA),
    bookRow(420, 534, 450, 108, 1896, palB),
    bookRow(54, 334, 586, 112, 1897, palB),
    bookRow(414, 534, 586, 112, 1898, palA),
    bookRow(54, 182, 716, 104, 1899, palA),
    bookRow(442, 534, 716, 104, 1900, palB),
  );
  // shelf boards
  for (const sy of shelfYs) {
    s.add(
      `<rect x="34" y="${sy}" width="520" height="16" rx="3" fill="${s.linAt([[0, "#b9794a"], [0.5, "#8a5432"], [1, "#5a3320"]], 34, sy, 34, sy + 16)}"/>`,
      `<rect x="34" y="${sy}" width="520" height="4" fill="#e0a06a" opacity="0.65"/>`,
      `<rect x="42" y="${sy + 16}" width="504" height="10" fill="#120a0c" opacity="0.45"/>`,
    );
  }
  // frame sides & top
  s.add(
    `<rect x="20" y="28" width="26" height="708" rx="4" fill="${s.linAt([[0, "#a86a42"], [1, "#5e3622"]], 20, 28, 46, 736)}"/>`,
    `<rect x="544" y="28" width="26" height="708" rx="4" fill="${s.linAt([[0, "#a86a42"], [1, "#5e3622"]], 544, 28, 570, 736)}"/>`,
    `<rect x="14" y="24" width="562" height="24" rx="5" fill="#8a5432"/>`,
    `<rect x="14" y="24" width="562" height="6" rx="3" fill="#d9a06a" opacity="0.6"/>`,
    `<rect x="10" y="716" width="570" height="20" rx="4" fill="#7a4a2e"/>`,
    `<rect x="10" y="716" width="570" height="5" rx="2" fill="#c98a56" opacity="0.6"/>`,
  );
  // brass rolling rail
  s.add(
    `<rect x="16" y="68" width="570" height="9" rx="4" fill="${s.lin([[0, "#ffe0a0"], [0.5, "#d9a84a"], [1, "#8a5a2a"]])}"/>`,
    `<circle cx="24" cy="72" r="9" fill="#c9923a"/><circle cx="578" cy="72" r="9" fill="#c9923a"/>`,
    `<rect x="84" y="62" width="10" height="22" rx="3" fill="#7a4a2e"/><rect x="516" y="62" width="10" height="22" rx="3" fill="#7a4a2e"/>`,
  );

  // shelf decor row 1: globe + stacked books
  s.add(
    `<path d="M262 178 C246 160 260 132 282 132 C306 132 312 160 296 178 Z" fill="#3a5a60"/>` +
      `<circle cx="280" cy="150" r="22" fill="#5d9e96"/><path d="M262 146 Q274 136 288 142 Q298 150 286 158 Q272 168 264 158 Z" fill="#e8c98a" opacity="0.85"/>` +
      `<path d="M282 172 Q284 162 296 168 Q302 160 296 154" fill="none" stroke="#e8c98a" stroke-width="5" opacity="0.7"/>`,
    `<path d="M254 178 L286 178 L292 186 L248 186 Z" fill="#c9925a"/><rect x="264" y="162" width="10" height="16" fill="#8a5a34"/>`,
    `<g transform="translate(316 178)"><rect x="-14" y="-14" width="40" height="14" rx="3" fill="#e07a6a"/><rect x="-10" y="-26" width="34" height="12" rx="3" fill="#f2c25a"/><rect x="-6" y="-36" width="28" height="10" rx="3" fill="#5d9e96"/></g>`,
  );
  // row 2 decor: potted plant
  s.add(
    `<path d="M190 288 L234 288 L228 314 L196 314 Z" fill="#e08a6a"/><rect x="187" y="282" width="50" height="9" rx="4" fill="#c96a52"/>`,
    fernFrond(212, 286, 52, -104, -4, "#3a8a66", "#8acb93", 5, 0.34),
    fernFrond(212, 286, 48, -60, 6, "#357f5e", "#7cc48a", 5, 0.34),
    fernFrond(212, 286, 42, -140, -6, "#4a9a74", "#9bd6a0", 4, 0.34),
    `<circle cx="234" cy="278" r="6" fill="#f2c25a"/><circle cx="192" cy="276" r="5" fill="#e88a7a"/>`,
  );
  // row 3 decor: horizontal book stack & vase
  s.add(
    `<rect x="312" y="434" width="74" height="16" rx="3" fill="#d97a6a"/><rect x="318" y="420" width="68" height="15" rx="3" fill="#f2c25a"/><rect x="310" y="406" width="70" height="15" rx="3" fill="#5d9e96"/>`,
    `<rect x="316" y="436" width="8" height="10" fill="#fff3dc" opacity="0.6"/><rect x="322" y="422" width="8" height="10" fill="#fff3dc" opacity="0.6"/>`,
    `<circle cx="352" cy="394" r="12" fill="#fff3dc"/><path d="M352 378 Q356 366 366 364" fill="none" stroke="#e07a6a" stroke-width="5" stroke-linecap="round"/>`,
    // photo frame
    `<rect x="398" y="404" width="44" height="46" rx="4" fill="#c9925a"/><rect x="403" y="409" width="34" height="36" fill="#fff3dc"/>`,
    `<path d="M403 436 L416 422 L426 432 L437 416 L437 445 L403 445 Z" fill="#5d9e96"/><circle cx="428" cy="418" r="5" fill="#f2c25a"/>`,
    `<path d="M404 404 L434 404" stroke="#8a5432" stroke-width="4"/>`,
  );
  // row 4 decor: trailing plant pot
  s.add(
    `<path d="M352 560 L392 560 L386 586 L358 586 Z" fill="#7fb0a4"/><rect x="349" y="554" width="46" height="9" rx="4" fill="#5d9e96"/>`,
    `<path d="M372 558 C360 556 340 562 336 590 C334 612 344 628 336 650" fill="none" stroke="#4a9a74" stroke-width="4" stroke-linecap="round"/>`,
    ...[0, 1, 2, 3, 4, 5].map((i) => {
      const lx = 344 - (i % 2) * 10 + (i > 3 ? -4 : 0);
      const ly = 580 + i * 13;
      return leaf(lx, ly, 22, i % 2 ? 160 : 35, i % 2 ? "#357f5e" : "#4a9a74", "#9bd6a0");
    }).join(""),
    fernFrond(366, 556, 36, -96, -2, "#3a8a66", "#8acb93", 4, 0.34),
    fernFrond(380, 556, 32, -58, 4, "#357f5e", "#7cc48a", 4, 0.34),
  );

  // ladder
  const railAG = s.linAt(
    [
      [0, "#e0a468"],
      [0.5, "#b9794a"],
      [1, "#8a5632"],
    ],
    180,
    80,
    244,
    770,
  );
  const rungsT = [0.12, 0.23, 0.34, 0.45, 0.56, 0.67, 0.78, 0.89];
  const pL = (t: number): [number, number] => [176 + 210 * t, 770 - 692 * t];
  const pR = (t: number): [number, number] => [244 + 204 * t, 778 - 688 * t];
  s.add(
    `<ellipse cx="212" cy="782" rx="112" ry="14" fill="#160c0c" opacity="0.5"/>`,
    // back rail
    `<path d="M244 778 L448 90" stroke="#8a5632" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M248 772 L450 92" stroke="#c98a56" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
  );
  // rungs
  for (const t of rungsT) {
    const [x1, y1] = pL(t);
    const [x2, y2] = pR(t);
    s.add(
      `<path d="M${f(x1 - 4)} ${f(y1 + 4)} L${f(x2 + 4)} ${f(y2 + 6)}" stroke="#4e2c1c" stroke-width="14" stroke-linecap="round" opacity="0.6"/>`,
      `<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="#d99a5c" stroke-width="12" stroke-linecap="round"/>`,
      `<path d="M${f(x1 + 2)} ${f(y1 - 3)} L${f(x2 + 1)} ${f(y2 - 3)}" stroke="#f6c890" stroke-width="3.4" stroke-linecap="round" opacity="0.65"/>`,
    );
  }
  // front rail & top hooks/wheels
  s.add(
    `<path d="M176 770 L386 78" stroke="#6e4228" stroke-width="15" stroke-linecap="round"/>`,
    `<path d="M176 770 L386 78" stroke="${railAG}" stroke-width="13" stroke-linecap="round"/>`,
    `<path d="M180 764 L388 80" stroke="#f2bd86" stroke-width="3.8" stroke-linecap="round" opacity="0.65"/>`,
    // top caster brackets on rail
    `<rect x="374" y="64" width="22" height="18" rx="6" fill="#8a5a34"/><circle cx="385" cy="60" r="7" fill="#e0b06a"/><circle cx="385" cy="60" r="3" fill="#8a5a34"/>`,
    `<rect x="434" y="74" width="22" height="18" rx="6" fill="#8a5a34" transform="rotate(12 445 83)"/><circle cx="448" cy="72" r="7" fill="#e0b06a"/><circle cx="448" cy="72" r="3" fill="#8a5a34"/>`,
    // bottom wheels
    `<circle cx="172" cy="780" r="15" fill="#2e2226"/><circle cx="172" cy="780" r="7" fill="#d9a84a"/><circle cx="172" cy="780" r="2.6" fill="#5a3a26"/>`,
    `<circle cx="242" cy="788" r="15" fill="#2e2226"/><circle cx="242" cy="788" r="7" fill="#d9a84a"/><circle cx="242" cy="788" r="2.6" fill="#5a3a26"/>`,
  );

  // sleeping cat on the top rung
  const [tx1, ty1] = pL(0.89);
  const [tx2, ty2] = pR(0.89);
  const catX = (tx1 + tx2) / 2;
  const catY = (ty1 + ty2) / 2;
  s.add(
    s.halo(catX, catY - 14, 74, "#ffe0a8", 0.35, 0.4),
    `<g transform="translate(${f(catX)} ${f(catY - 18)})">` +
      // tail hanging down the ladder
      `<path d="M34 6 C64 12 68 38 52 58 C58 36 44 24 26 18 Z" fill="#e0914a"/>`,
      `<path d="M58 34 Q66 40 62 48" fill="none" stroke="#f6cc94" stroke-width="8" stroke-linecap="round" opacity="0.8"/>`,
      // body
      `<ellipse cx="4" cy="0" rx="46" ry="28" fill="${s.linAt([[0, "#f6c487"], [0.55, "#e59a54"], [1, "#bd743a"]], -40, -24, 40, 26)}"/>`,
      `<path d="M-16 -18 Q-4 -10 8 -18 M-8 8 Q6 16 20 8 M6 -22 Q16 -14 26 -20" fill="none" stroke="#bd743a" stroke-width="4.4" stroke-linecap="round" opacity="0.65"/>`,
      // white patch
      `<ellipse cx="24" cy="10" rx="18" ry="12" fill="#fff3dc"/>`,
      // head
      `<path d="M-44 -22 L-46 -42 L-28 -30 Z" fill="#e59a54"/><path d="M-41 -25 L-42 -35 L-32 -29 Z" fill="#f4b0a0"/>`,
      `<path d="M-22 -26 L-12 -44 L-4 -28 Z" fill="#e59a54"/><path d="M-20 -28 L-14 -38 L-9 -29 Z" fill="#f4b0a0"/>`,
      `<circle cx="-24" cy="-14" r="22" fill="#f2b06c"/>`,
      `<path d="M-34 -26 Q-30 -22 -26 -26 Q-22 -22 -18 -26" fill="none" stroke="#bd743a" stroke-width="3" stroke-linecap="round"/>`,
      `<path d="M-34 -14 Q-30 -9 -26 -14 M-24 -14 Q-20 -9 -16 -14" fill="none" stroke="#3a271f" stroke-width="2.8" stroke-linecap="round"/>`,
      `<ellipse cx="-25" cy="-4" rx="11" ry="7.5" fill="#fff3dc"/>`,
      `<path d="M-28 -8 Q-25 -10 -22 -8 Q-23 -4 -25 -4 Q-27 -4 -28 -8 Z" fill="#e58a7a"/>`,
      `<path d="M-25 -4 Q-28 0 -31 -2 M-25 -4 Q-22 0 -19 -2" fill="none" stroke="#7a4c38" stroke-width="1.8" stroke-linecap="round"/>`,
      `<path d="M-34 -2 L-56 -6 M-34 2 L-58 2 M-33 6 L-52 12" stroke="#fff8ea" stroke-width="1.6" stroke-linecap="round" opacity="0.9"/>`,
      // paws tucked
      `<ellipse cx="-44" cy="16" rx="12" ry="8" fill="#fff3dc"/><ellipse cx="-22" cy="20" rx="12" ry="8" fill="#fff3dc"/>`,
      `<path d="M-48 16 L-47 22 M-42 14 L-41 22 M-26 20 L-25 26 M-20 18 L-19 26" stroke="#c98a5c" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>`,
      `</g>`,
    // nap sparkles
    sparkle(catX + 14, catY - 62, 7, "#fff3d0", 0.85, 10),
    sparkle(catX + 38, catY - 78, 5, "#fff3d0", 0.75, 0),
    sparkle(catX - 10, catY - 54, 4, "#ffe6b0", 0.7, 18),
  );

  // floor lamp right
  s.add(
    `<ellipse cx="522" cy="768" rx="56" ry="13" fill="#140c0c" opacity="0.5"/>`,
    `<ellipse cx="522" cy="762" rx="48" ry="11" fill="#b98a4a"/>`,
    `<ellipse cx="522" cy="758" rx="38" ry="8" fill="#e0b06a"/>`,
    `<rect x="518" y="446" width="8" height="312" fill="${s.linAt([[0, "#f2c98a"], [1, "#8a5a2a"]], 518, 446, 526, 446)}"/>`,
    s.halo(522, 396, 250, "#ffcf7a", 0.62, 0.36),
    `<path d="M454 330 L590 330 L562 440 L482 440 Z" fill="${s.linAt([[0, "#ffe8b0"], [0.45, "#f7b877"], [1, "#e07a5a"]], 522, 330, 522, 440)}"/>`,
    `<path d="M454 330 L590 330 L584 350 L460 350 Z" fill="#fff3d0" opacity="0.55"/>`,
    `<ellipse cx="522" cy="440" rx="40" ry="8" fill="#fff3c8"/>`,
    `<ellipse cx="522" cy="442" rx="14" ry="11" fill="#fffbe8" filter="${s.glow(8, 2)}"/>`,
    `<path d="M528 442 L532 494" stroke="#e0b06a" stroke-width="2.4"/><circle cx="532" cy="498" r="4.6" fill="#e0b06a"/>`,
    `<path d="M458 330 Q522 320 586 330" fill="none" stroke="#c96a4a" stroke-width="4" opacity="0.5"/>`,
  );

  // armchair with plaid blanket (bottom-left)
  s.add(
    `<ellipse cx="74" cy="786" rx="130" ry="18" fill="#120a0c" opacity="0.5"/>`,
    `<path d="M-30 800 L-30 620 C-30 576 8 556 46 566 C74 574 92 602 92 640 L118 640 C152 636 172 660 168 698 L160 800 Z" fill="${s.linAt([[0, "#4f8f88"], [0.5, "#3a7372"], [1, "#234c52"]], -30, 560, 160, 800)}"/>`,
    `<path d="M-20 640 Q20 620 70 632" fill="none" stroke="#8fc0b4" stroke-width="5" opacity="0.5"/>`,
    `<ellipse cx="94" cy="694" rx="76" ry="26" fill="#5d9e96"/>`,
    `<ellipse cx="94" cy="690" rx="66" ry="20" fill="#4f8f88"/>`,
    // plaid throw blanket draped on arm
    `<path d="M58 640 Q100 624 146 646 L156 790 Q126 806 96 796 L86 760 L64 770 Z" fill="#d97a6a"/>`,
    `<path d="M66 664 Q104 652 148 668 M70 692 Q108 680 150 696 M74 720 Q112 708 152 724 M78 748 Q114 738 154 752" fill="none" stroke="#f7e0c0" stroke-width="5" opacity="0.72"/>`,
    `<path d="M96 642 L100 794 M126 640 L130 800" stroke="#4f8f88" stroke-width="5" opacity="0.65"/>`,
    `<path d="M96 796 L94 810 M110 800 L110 812 M126 802 L128 812 M142 798 L146 810" stroke="#f7e0c0" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>`,
  );
  // books stacked on floor near ladder
  s.add(
    `<g transform="translate(300 756) rotate(-3)"><rect x="-40" y="0" width="84" height="15" rx="3" fill="#8a5a34"/><rect x="-35" y="-15" width="74" height="15" rx="3" fill="#c96a4a"/><rect x="-30" y="-29" width="66" height="14" rx="3" fill="#e8b04a"/><rect x="-24" y="-41" width="54" height="12" rx="3" fill="#5d9e96"/><rect x="-30" y="4" width="8" height="8" fill="#fff3dc" opacity="0.6"/></g>`,
  );

  s.vignette(0.34, "#081018");
}

/* ================================================================== */
/* 190 — The Garden Tea Table                                          */
/* ================================================================== */

export function card190(s: Scene): void {
  const sky = s.lin([
    [0, "#a6dee6"],
    [0.32, "#cdeede"],
    [0.6, "#f7f0cc"],
    [1, "#fbe3b2"],
  ]);
  s.add(`<rect width="600" height="800" fill="${sky}"/>`);
  s.add(s.halo(498, 112, 250, "#fff6cf", 0.85, 0.34));
  s.add(`<circle cx="498" cy="112" r="42" fill="#fff8dc"/>`);
  s.add(cloud(128, 126, 104, "#ffffff", 0.7), cloud(344, 172, 76, "#ffffff", 0.55), cloud(508, 216, 86, "#fff8e8", 0.5));
  // distant hills & blurred garden
  s.add(
    ridge([[0, 470], [120, 434], [260, 452], [400, 420], [520, 444], [600, 428]], "#a8d2a4", 760, { opacity: 0.9 }),
    foliageCluster(86, 462, 88, ["#6faa7a", "#88be8a", "#5a946c"], 1901, 12),
    foliageCluster(516, 460, 94, ["#6faa7a", "#88be8a", "#5a946c"], 1902, 12),
    foliageCluster(300, 500, 128, ["#7fb88a", "#98ca98", "#689e78"], 1903, 14),
  );
  s.add(scatter(1904, 42, [36, 414, 568, 552], ["#ffffff", "#ffd9e0", "#ffe08a", "#ffc4b0"], 3, 7, 0.5, 0.9));
  // lawn & path
  s.add(
    ridge([[0, 566], [120, 544], [260, 558], [400, 538], [600, 556]], "#96c48e", 820),
    ridge([[0, 650], [140, 624], [300, 640], [460, 618], [600, 636]], "#74ac7a", 820),
    `<path d="M252 552 Q274 520 288 496 L320 496 Q330 526 356 552 L446 800 L158 800 Z" fill="#f4e4c4"/>`,
    `<path d="M272 560 Q300 548 330 560 M248 614 Q302 598 356 616 M224 674 Q300 654 382 678 M200 740 Q300 714 404 744" fill="none" stroke="#d9c4a0" stroke-width="3.4" opacity="0.7"/>`,
    `<path d="M280 578 L248 620 M330 584 L366 622 M270 642 L238 686 M346 650 L382 692" stroke="#d9c4a0" stroke-width="3" opacity="0.55"/>`,
  );

  // arbor / trellis
  const archMain = "M126 600 L126 302 C126 172 204 98 300 98 C396 98 474 172 474 302 L474 600";
  const archIn = "M152 592 L152 308 C152 196 216 128 300 128 C384 128 448 196 448 308 L448 592";
  s.add(
    `<path d="${archMain}" fill="none" stroke="#8fb8aa" stroke-width="16" stroke-linecap="round" transform="translate(4 4)" opacity="0.55"/>`,
    `<path d="${archMain}" fill="none" stroke="#fbf7ea" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="${archMain}" fill="none" stroke="#d9e6da" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="${archIn}" fill="none" stroke="#fbf7ea" stroke-width="7" stroke-linecap="round" opacity="0.92"/>`,
    // lattice crossbars along posts
    ...[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const y = 320 + i * 38;
      return `<path d="M126 ${y} L152 ${y + 18} M152 ${y} L126 ${y + 18} M448 ${y} L474 ${y + 18} M448 ${y + 18} L474 ${y}" stroke="#fbf7ea" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
    }).join(""),
    // lattice across arch
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
      const a = Math.PI * (0.08 + (i / 8) * 0.84);
      const x1 = 300 - Math.cos(a) * 174;
      const y1 = 302 - Math.sin(a) * 204;
      const x2 = 300 - Math.cos(a) * 148;
      const y2 = 302 - Math.sin(a) * 174;
      return `<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="#fbf7ea" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`;
    }).join(""),
  );
  // hanging lantern from arch apex
  s.add(
    `<path d="M300 104 L300 136" stroke="#7a9a90" stroke-width="3"/>`,
    s.halo(300, 170, 76, "#ffe0a0", 0.55, 0.4),
    `<path d="M282 152 L318 152 L310 136 L290 136 Z" fill="#5f9e96"/>`,
    `<path d="M284 152 L316 152 Q320 180 300 188 Q280 180 284 152 Z" fill="${s.radAt([[0, "#fff8dc"], [0.5, "#ffe0a0"], [1, "#f2b860"]], 300, 166, 28)}"/>`,
    `<path d="M300 152 L300 184 M290 156 Q300 168 310 156" fill="none" stroke="#5f9e96" stroke-width="2.6" opacity="0.7"/>`,
    `<rect x="290" y="186" width="20" height="7" rx="3" fill="#5f9e96"/>`,
  );
  // climbing rose vines & blooms on arbor
  s.add(
    `<path d="M134 590 C154 520 122 470 146 410 C164 360 132 330 150 280 C168 230 216 190 252 150 C282 118 330 108 370 118 C414 130 452 176 456 240 C460 310 436 356 462 420 C482 472 462 536 470 590" fill="none" stroke="#4f8a5a" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M300 98 C284 78 316 86 322 108 C340 92 350 120 330 128 C310 140 286 124 300 98 Z" fill="#4f8a5a"/>`,
  );
  for (const [lx, ly, la, lc] of [
    [130, 520, 150, "#5f9a62"], [146, 462, 30, "#6faa6a"], [134, 404, 150, "#5f9a62"], [144, 344, 20, "#6faa6a"], [152, 286, 140, "#5f9a62"], [214, 176, 150, "#5f9a62"], [262, 138, 30, "#6faa6a"], [322, 122, 140, "#5f9a62"], [384, 140, 40, "#6faa6a"], [432, 186, 150, "#5f9a62"], [458, 246, 20, "#6faa6a"], [454, 310, 140, "#5f9a62"], [446, 378, 30, "#6faa6a"], [466, 448, 150, "#5f9a62"], [470, 570, 140, "#5f9a62"],
  ] as const) {
    s.add(leaf(lx, ly, 26, la, lc, "#b8dcae"));
  }
  s.add(
    roseC(148, 468, 26, 10, "#f2a0a0", "#f7c0b0", "#fbe0d4", "#b8545a"),
    roseC(140, 360, 22, 30, "#fff0dc", "#f7d8c0", "#fff8ec", "#c98a6a"),
    roseC(170, 238, 25, 0, "#f4a6b0", "#f9c8c4", "#fde6dc", "#b85460"),
    roseC(248, 146, 23, 18, "#ffd9b0", "#ffe6c8", "#fff3e0", "#c98a5a"),
    roseC(344, 112, 26, -10, "#f2a0a0", "#f7c0b0", "#fbe0d4", "#b8545a"),
    roseC(428, 184, 24, 12, "#ffe6c0", "#fff0d8", "#fff8ec", "#c9925a"),
    roseC(458, 262, 22, 0, "#f4a6b0", "#f9c8c4", "#fde6dc", "#b85460"),
    roseC(450, 420, 24, 20, "#f2a0a0", "#f7c0b0", "#fbe0d4", "#b8545a"),
    roseSmallC(300, 110, 16, 12, "#f2a0a0", "#f7c0b0", "#fbe0d4", "#b8545a"),
  );

  // wrought-iron chairs at sides (behind table edges)
  s.add(
    // left chair
    `<path d="M34 776 L40 488 C40 462 94 462 96 490 L92 662" fill="none" stroke="#2f4a46" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M54 492 L58 650 M78 490 L78 644" stroke="#3f5e58" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M40 540 C62 528 78 528 96 540" fill="none" stroke="#3f5e58" stroke-width="6"/>`,
    `<ellipse cx="76" cy="672" rx="58" ry="19" fill="#2f4a46"/>`,
    `<ellipse cx="76" cy="664" rx="56" ry="18" fill="#e88a7a"/>`,
    `<ellipse cx="76" cy="664" rx="44" ry="11" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.7"/>`,
    `<path d="M34 686 C26 724 22 752 20 780 M108 686 C120 724 128 750 132 778 M76 684 L76 772" fill="none" stroke="#2f4a46" stroke-width="9" stroke-linecap="round"/>`,
    // right chair
    `<path d="M566 776 L560 488 C560 462 506 462 504 490 L508 662" fill="none" stroke="#2f4a46" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M546 492 L542 650 M522 490 L522 644" stroke="#3f5e58" stroke-width="6" stroke-linecap="round"/>`,
    `<path d="M560 540 C538 528 522 528 504 540" fill="none" stroke="#3f5e58" stroke-width="6"/>`,
    `<ellipse cx="524" cy="672" rx="58" ry="19" fill="#2f4a46"/>`,
    `<ellipse cx="524" cy="664" rx="56" ry="18" fill="#7fb0a4"/>`,
    `<ellipse cx="524" cy="664" rx="44" ry="11" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.7"/>`,
    `<path d="M466 686 C454 724 446 752 444 780 M592 688 C600 724 606 750 608 778 M524 684 L524 772" fill="none" stroke="#2f4a46" stroke-width="9" stroke-linecap="round"/>`,
  );

  // table iron base
  const iron = "#2f4a46";
  s.add(
    `<ellipse cx="300" cy="756" rx="196" ry="26" fill="#3a5034" opacity="0.32"/>`,
    `<path d="M300 700 C244 706 190 724 176 750 C168 766 194 776 212 760 C236 738 270 722 300 718" fill="none" stroke="${iron}" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M300 700 C356 706 410 724 424 750 C432 766 406 776 388 760 C364 738 330 722 300 718" fill="none" stroke="${iron}" stroke-width="11" stroke-linecap="round"/>`,
    `<path d="M300 710 C286 726 282 742 296 750 C312 760 326 744 314 732" fill="none" stroke="${iron}" stroke-width="9" stroke-linecap="round"/>`,
    `<circle cx="180" cy="750" r="12" fill="none" stroke="${iron}" stroke-width="7"/><circle cx="420" cy="750" r="12" fill="none" stroke="${iron}" stroke-width="7"/>`,
    `<rect x="290" y="600" width="20" height="120" rx="6" fill="${iron}"/>`,
    `<path d="M296 610 L296 708" stroke="#5f8a80" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    // table top edge shadow & cloth
    `<ellipse cx="300" cy="582" rx="194" ry="46" fill="#8fa89a" opacity="0.5"/>`,
    `<ellipse cx="300" cy="574" rx="194" ry="46" fill="#fff8ec"/>`,
    `<ellipse cx="300" cy="562" rx="194" ry="46" fill="#fffdf6"/>`,
  );
  // lace edge scallops
  for (let i = 0; i < 15; i++) {
    const a = Math.PI * (0.04 + (i / 14) * 0.92);
    const x = 300 + Math.cos(a) * -186;
    const y = 574 + Math.sin(a) * 42;
    s.add(`<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="#fff8ec"/>`);
  }
  s.add(
    `<ellipse cx="300" cy="562" rx="194" ry="46" fill="none" stroke="#cfe2d6" stroke-width="3"/>`,
    `<ellipse cx="300" cy="562" rx="160" ry="34" fill="none" stroke="#e8d4b8" stroke-width="2.4" stroke-dasharray="3 8" opacity="0.8"/>`,
    // blossoms pattern on cloth edge
    dot(136, 556, 4, "#f4a6b0", 0.8), dot(178, 588, 4, "#a8d4b4", 0.8), dot(300, 600, 4, "#f4a6b0", 0.8), dot(420, 588, 4, "#a8d4b4", 0.8), dot(466, 554, 4, "#f4a6b0", 0.8),
  );

  // kettle (left)
  s.add(
    s.halo(204, 502, 56, "#fff3d8", 0.45, 0.4),
    `<ellipse cx="196" cy="554" rx="46" ry="10" fill="#8fa89a" opacity="0.4"/>`,
    `<path d="M220 522 C242 516 250 504 248 488" fill="none" stroke="#fff8ec" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M220 522 C240 518 248 506 247 492" fill="none" stroke="#e8d0b4" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M170 508 C152 484 190 464 212 484" fill="none" stroke="#d9a84a" stroke-width="9" stroke-linecap="round"/>`,
    `<path d="M170 508 C152 484 190 464 212 484" fill="none" stroke="#fff0c0" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`,
    `<path d="M162 540 C158 516 170 500 196 498 C222 500 234 516 230 540 C226 554 208 560 196 560 C184 560 166 554 162 540 Z" fill="${s.linAt([[0, "#fffdf6"], [0.55, "#f6e8d2"], [1, "#d6bca0"]], 160, 500, 232, 560)}"/>`,
    `<ellipse cx="196" cy="502" rx="22" ry="8" fill="#e8d4b4"/>`,
    `<circle cx="196" cy="494" r="8" fill="#e0b060"/><circle cx="196" cy="494" r="3.4" fill="#fff3c8"/>`,
    roseSmallC(196, 530, 15, 0, "#f2a0a0", "#f7c0b0", "#fbe0d4", "#b8545a"),
    leaf(182, 542, 22, 150, "#5f9a6a", "#a8d6a8"),
    leaf(212, 520, 20, -40, "#4f8a5e", "#a8d6a8"),
    `<path d="M164 544 Q196 560 228 544" fill="none" stroke="#c9a06a" stroke-width="4" opacity="0.75"/>`,
    steam(248, 480, 68, "#fffaf0", 0.55, 4.6, 1905),
  );
  // teapot (center)
  s.add(
    s.halo(304, 494, 66, "#fff8e8", 0.4, 0.4),
    `<ellipse cx="304" cy="556" rx="58" ry="12" fill="#8fa89a" opacity="0.42"/>`,
    // handle & spout
    `<path d="M344 512 C378 506 378 546 342 542" fill="none" stroke="#fff8ec" stroke-width="12" stroke-linecap="round"/>`,
    `<path d="M346 512 C372 508 372 540 344 539" fill="none" stroke="#e8d0b4" stroke-width="3.4" stroke-linecap="round" opacity="0.7"/>`,
    `<path d="M270 516 C246 518 238 502 240 482 L254 480 C254 498 262 508 278 506 Z" fill="#fffdf6"/>`,
    `<path d="M242 484 L252 482" stroke="#e0b060" stroke-width="5" stroke-linecap="round"/>`,
    // body
    `<ellipse cx="304" cy="520" rx="48" ry="36" fill="${s.linAt([[0, "#fffdf6"], [0.55, "#f6e8d2"], [1, "#d2b89c"]], 256, 484, 352, 556)}"/>`,
    `<path d="M262 538 Q304 556 346 538" fill="none" stroke="#e0b060" stroke-width="5" opacity="0.85"/>`,
    `<path d="M270 500 Q282 490 298 488" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
    // lid
    `<ellipse cx="304" cy="488" rx="26" ry="9" fill="#e8d4b4"/>`,
    `<ellipse cx="304" cy="484" rx="18" ry="7" fill="#fff8ec"/>`,
    roseSmallC(304, 476, 10, 0, "#f2a0a0", "#f7c0b0", "#fbe0d4", "#b8545a"),
    // floral motif
    roseSmallC(292, 520, 17, 10, "#f2a0a0", "#f7c0b0", "#fbe0d4", "#b8545a"),
    roseSmallC(326, 530, 12, 0, "#ffd9b0", "#ffe6c8", "#fff3e0", "#c98a5a"),
    leaf(276, 534, 22, 150, "#5f9a6a", "#a8d6a8"),
    leaf(312, 506, 20, -40, "#4f8a5e", "#a8d6a8"),
    leaf(338, 516, 18, -20, "#5f9a6a", "#a8d6a8"),
    steam(242, 470, 74, "#fffaf0", 0.5, 4.6, 1906),
  );
  // teacups
  const cup = (x: number, y: number, flip = 1) =>
    `<g transform="translate(${x} ${y}) scale(${flip} 1)">` +
    `<ellipse cx="0" cy="18" rx="34" ry="9" fill="#8fa89a" opacity="0.42"/>` +
    `<ellipse cx="0" cy="14" rx="34" ry="9" fill="#fff8ec"/>` +
    `<ellipse cx="0" cy="14" rx="34" ry="9" fill="none" stroke="#e0b060" stroke-width="3"/>` +
    `<path d="M22 -10 Q40 -10 36 2 Q33 10 20 8" fill="none" stroke="#fff8ec" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M-24 -16 L24 -16 L19 10 Q0 17 -19 10 Z" fill="#fffdf6"/>` +
    `<path d="M-21 2 L21 2 L19 10 Q0 17 -19 10 Z" fill="#7fb0a4" opacity="0.5"/>` +
    `<ellipse cx="0" cy="-16" rx="24" ry="6.4" fill="#fff8ec"/>` +
    `<ellipse cx="0" cy="-15" rx="20" ry="4.8" fill="#c9823a"/>` +
    roseSmallC(0, 0, 9, 0, "#f2a0a0", "#f7c0b0", "#fbe0d4", "#b8545a") +
    `<path d="M-6 -22 Q-2 -34 4 -40" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` +
    `</g>`;
  s.add(cup(228, 554, 1), cup(382, 550, -1));
  // plate of macarons & sugar bowl
  s.add(
    `<ellipse cx="304" cy="584" rx="48" ry="12" fill="#8fa89a" opacity="0.42"/>`,
    `<ellipse cx="304" cy="578" rx="48" ry="12" fill="#fff8ec"/>`,
    `<ellipse cx="304" cy="578" rx="48" ry="12" fill="none" stroke="#e0b060" stroke-width="3"/>`,
    // macarons
    `<g transform="translate(284 568)"><ellipse cx="0" cy="0" rx="17" ry="7" fill="#f4a6b0"/><ellipse cx="0" cy="-5" rx="17" ry="7" fill="#f9c4c4"/><rect x="-16" y="-4" width="32" height="5" rx="2" fill="#fff3dc"/><ellipse cx="0" cy="-9" rx="15" ry="6" fill="#fbd8d8"/></g>`,
    `<g transform="translate(312 572)"><ellipse cx="0" cy="0" rx="17" ry="7" fill="#a8d0a8"/><ellipse cx="0" cy="-5" rx="17" ry="7" fill="#c8e2b8"/><rect x="-16" y="-4" width="32" height="5" rx="2" fill="#fff3dc"/><ellipse cx="0" cy="-9" rx="15" ry="6" fill="#dcecc8"/></g>`,
    `<g transform="translate(334 564)"><ellipse cx="0" cy="0" rx="15" ry="6.4" fill="#f2c98a"/><ellipse cx="0" cy="-4" rx="15" ry="6.4" fill="#ffe0b0"/><rect x="-14" y="-4" width="28" height="4.4" rx="2" fill="#fff8ec"/><ellipse cx="0" cy="-8" rx="13" ry="5.4" fill="#fff0d0"/></g>`,
    // sugar bowl
    `<g transform="translate(434 542)"><ellipse cx="0" cy="14" rx="24" ry="6" fill="#8fa89a" opacity="0.4"/><path d="M-18 -6 L18 -6 L15 12 Q0 17 -15 12 Z" fill="#fffdf6"/><ellipse cx="0" cy="-6" rx="18" ry="6" fill="#fff8ec"/><path d="M-14 4 L14 4" stroke="#7fb0a4" stroke-width="4"/><circle cx="0" cy="-14" r="5" fill="#e0b060"/><path d="M14 -2 L26 -8" stroke="#e0b060" stroke-width="4" stroke-linecap="round"/></g>`,
  );

  // foreground rose bushes
  s.add(
    foliageCluster(54, 744, 86, ["#2f6a4a", "#3f7d56", "#4f8f60", "#285e44"], 1907, 16),
    foliageCluster(556, 736, 82, ["#2f6a4a", "#3f7d56", "#4f8f60", "#285e44"], 1908, 15),
  );
  s.add(
    roseC(38, 746, 36, 12, "#e88a8a", "#f2b0a4", "#fbd4c4", "#a84a54"),
    roseC(90, 726, 28, 0, "#fff0dc", "#f7d8c0", "#fff8ec", "#c98a6a"),
    roseC(70, 776, 26, 20, "#f4a6b0", "#f9c8c4", "#fde6dc", "#b85460"),
    roseC(128, 768, 24, -8, "#ffd0a0", "#ffe0c0", "#fff0dc", "#c9825a"),
    roseSmallC(148, 720, 16, 10, "#f2a0a0", "#f7c0b0", "#fbe0d4", "#b8545a"),
    roseSmallC(30, 700, 15, 0, "#fff0dc", "#f7d8c0", "#fff8ec", "#c98a6a"),
    roseC(556, 744, 34, -10, "#f4a6b0", "#f9c8c4", "#fde6dc", "#b85460"),
    roseC(512, 764, 26, 12, "#fff0dc", "#f7d8c0", "#fff8ec", "#c98a6a"),
    roseC(580, 778, 24, 0, "#e88a8a", "#f2b0a4", "#fbd4c4", "#a84a54"),
    roseSmallC(538, 712, 16, 20, "#ffd0a0", "#ffe0c0", "#fff0dc", "#c9825a"),
    // leaves around foreground
    ...[
      [10, 700, 30, -40, "#4f8f60"], [112, 742, 28, -130, "#3f7d56"], [154, 790, 26, -150, "#4f8f60"],
      [484, 750, 28, -50, "#3f7d56"], [566, 700, 28, -110, "#4f8f60"], [450, 786, 26, -30, "#4f8f60"],
    ].map(([lx, ly, ll, la, lc]) => leaf(lx as number, ly as number, ll as number, la as number, lc as string, "#a8d6a8")),
    // small daisies & lavender sprigs
    ...[
      [166, 754, 12, "#fff3dc", "#f2b84a"], [442, 744, 12, "#fff3dc", "#f2b84a"], [190, 786, 11, "#ffd9e0", "#f2b84a"], [420, 782, 11, "#fff3dc", "#f2b84a"],
    ].map(([fx, fy, fr, pc, cc]) => flowerHead(fx as number, fy as number, fr as number, pc as string, cc as string, 8, 10)),
    ...[
      [122, 792, -12], [168, 774, 8], [462, 778, -6],
    ].map(([lx, ly, lean]) => wildflower(lx as number, ly as number, 46, 9, "#c9b8e8", "#f2c25a", "#4f8a5e", 7, lean as number)),
  );

  // butterflies
  const butterfly = (x: number, y: number, s: number, rot: number, c1: string, c2: string) =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})">` +
    `<ellipse cx="-9" cy="-5" rx="10" ry="13" fill="${c1}" transform="rotate(-18 -9 -5)"/><ellipse cx="9" cy="-5" rx="10" ry="13" fill="${c2}" transform="rotate(18 9 -5)"/>` +
    `<ellipse cx="-7" cy="8" rx="7" ry="8" fill="${c1}" opacity="0.85"/><ellipse cx="7" cy="8" rx="7" ry="8" fill="${c2}" opacity="0.85"/>` +
    `<circle cx="-10" cy="-6" r="3" fill="#fff" opacity="0.55"/><circle cx="10" cy="-6" r="3" fill="#fff" opacity="0.55"/>` +
    `<rect x="-1.6" y="-10" width="3.2" height="22" rx="1.6" fill="#4a382e"/>` +
    `<path d="M0 -10 Q-5 -18 -8 -18 M0 -10 Q5 -18 8 -18" fill="none" stroke="#4a382e" stroke-width="1.6" stroke-linecap="round"/>` +
    `</g>`;
  s.add(
    strokePath("M110 496 C136 470 160 486 176 452 C190 424 222 428 236 404", "#fff8e8", 2.6, 'stroke-dasharray="2 8" opacity="0.7"'),
    butterfly(112, 490, 1.15, -16, "#ffd27a", "#ffe6a8"),
    butterfly(238, 400, 0.95, 12, "#f4a6b0", "#fbd0c4"),
    strokePath("M424 414 C452 392 480 408 504 380", "#fff8e8", 2.6, 'stroke-dasharray="2 8" opacity="0.7"'),
    butterfly(424, 414, 1.05, 18, "#a8d8e8", "#d8f0f4"),
    butterfly(506, 378, 0.85, -10, "#ffe08a", "#fff0c0"),
    butterfly(186, 610, 0.8, 20, "#d8c8f4", "#efe4ff"),
  );

  // sunbeams, petals & sparkles
  s.add(lightShaft(s, [[498, 112], [600, 60], [560, 560], [300, 480]], "#fff3c4", 0.18, 14));
  s.add(dust(1909, 16, [140, 220], [500, 560], 110, ["#fff8dc", "#ffe6a0", "#ffd9e0"], { rMin: 1, rMax: 3, sparkle: 0.3, oMin: 0.25, oMax: 0.75 }));
  for (const [px, py, pr, pc] of [[152, 336, 14, "#ffd9e0"], [372, 298, 16, "#fff3dc"], [492, 300, 12, "#f4a6b0"], [104, 566, 12, "#f4a6b0"], [534, 584, 12, "#fff3dc"]] as const) {
    s.add(`<ellipse cx="${px}" cy="${py}" rx="${pr}" ry="${pr * 0.52}" fill="${pc}" opacity="0.85" transform="rotate(${pr * 3} ${px} ${py})"/>`);
  }
  s.add(sparkle(250, 310, 8, "#fff8e0", 0.85, 10), sparkle(380, 230, 6, "#fff8e0", 0.75, 0), sparkle(170, 700, 6, "#fff8e0", 0.75, 15), sparkle(512, 610, 6, "#fff8e0", 0.7, 8));

  s.vignette(0.22, "#1e3a2a");
}

/* ================================================================== */
/* 191 — The Puppy's Bedtime                                           */
/* ================================================================== */

export function card191(s: Scene): void {
  const wall = s.lin([
    [0, "#1e294e"],
    [0.45, "#2e3760"],
    [0.8, "#423f68"],
    [1, "#4e4264"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // subtle night wallpaper stars & dots
  s.add(scatter(1911, 34, [0, 0, 600, 560], ["#ffe6a8", "#b8c8f0", "#f7c9c4"], 1.6, 4, 0.16, 0.4));
  for (const [sx, sy, sr] of [[356, 128, 7], [430, 196, 5], [252, 86, 5], [492, 262, 6], [580, 132, 5], [48, 336, 5], [122, 404, 4]] as const) {
    s.add(sparkle(sx, sy, sr, "#ffe6a8", 0.35, 10));
  }
  s.add(s.halo(556, 512, 270, "#ffcf7a", 0.42, 0.42));
  // floor
  s.add(
    `<rect x="0" y="740" width="600" height="60" fill="${s.lin([[0, "#4a2c24"], [0.5, "#38201c"], [1, "#201214"]])}"/>`,
    `<path d="M0 762 H600 M0 784 H600 M140 740 L110 800 M320 740 L310 800 M500 740 L530 800" stroke="#1c1012" stroke-width="3" opacity="0.6"/>`,
    `<rect x="0" y="736" width="600" height="8" fill="#28161a"/>`,
    // rug at bottom
    `<ellipse cx="320" cy="784" rx="232" ry="30" fill="#7a3f52"/>`,
    `<ellipse cx="320" cy="780" rx="220" ry="26" fill="#a85a6a"/>`,
    `<ellipse cx="320" cy="780" rx="176" ry="18" fill="none" stroke="#f2c98a" stroke-width="4" opacity="0.65"/>`,
    `<ellipse cx="320" cy="780" rx="128" ry="11" fill="#d98a8a"/>`,
  );

  // window upper-left
  const wClip = s.clipRaw(`<path d="M40 290 L40 106 Q40 46 104 46 L166 46 Q232 46 232 106 L232 290 Z"/>`);
  s.add(`<g clip-path="${wClip}">`);
  s.add(`<rect x="30" y="36" width="212" height="262" fill="${s.linAt([[0, "#0f1b44"], [0.45, "#273a70"], [0.8, "#5a6ca0"], [1, "#a8b4d8"]], 40, 46, 40, 290)}"/>`);
  s.add(starfield(1912, 34, [44, 56, 228, 230], ["#fff6d8", "#ffe6a0", "#cfe2ff"], { rMax: 1.8, sparkle: 0.26, sparkleR: 5 }));
  s.add(s.halo(182, 114, 80, "#fff0c0", 0.6, 0.35));
  s.add(crescent(182, 114, 26, "#fff3c8", 22));
  s.add(cloud(96, 164, 84, "#3a4c80", 0.55));
  s.add(ridge([[30, 246], [100, 224], [170, 240], [240, 220]], "#2a3c68", 310));
  // tiny village roofs
  s.add(`<path d="M46 276 L46 256 L74 256 L86 240 L100 256 L128 256 L128 276 Z" fill="#1c2c54"/><rect x="60" y="260" width="7" height="8" fill="#ffd27a" opacity="0.85"/><rect x="96" y="260" width="6" height="7" fill="#ffd27a" opacity="0.75"/><path d="M156 278 L156 258 L180 258 L188 244 L202 258 L228 258 L228 278 Z" fill="#1c2c54"/>`);
  s.add(snowflake(84, 96, 7, "#ffffff", 0.7, 10, 1.6), snowflake(196, 182, 6, "#ffffff", 0.6, 0, 1.4));
  s.add(`</g>`);
  s.add(
    `<path d="M40 290 L40 106 Q40 46 104 46 L166 46 Q232 46 232 106 L232 290 Z" fill="none" stroke="#f2d9b8" stroke-width="15"/>`,
    `<path d="M40 290 L40 106 Q40 46 104 46 L166 46 Q232 46 232 106 L232 290 Z" fill="none" stroke="#9a6a42" stroke-width="4" opacity="0.55"/>`,
    `<rect x="130" y="50" width="10" height="240" fill="#f2d9b8"/>`,
    `<rect x="44" y="164" width="184" height="10" fill="#f2d9b8"/>`,
    `<rect x="28" y="288" width="216" height="16" rx="7" fill="#f2d9b8"/>`,
    `<rect x="28" y="288" width="216" height="5" rx="2" fill="#fff6e6" opacity="0.7"/>`,
    // curtains
    `<rect x="16" y="20" width="244" height="8" rx="4" fill="#8a5a3c"/><circle cx="14" cy="24" r="8" fill="#b9794a"/><circle cx="262" cy="24" r="8" fill="#b9794a"/>`,
    `<path d="M22 26 L72 26 C66 100 58 190 64 280 C66 330 54 370 38 396 L22 396 Z" fill="#4f8f8a"/>`,
    `<path d="M38 30 C34 120 34 220 36 310 C38 346 34 370 30 390" fill="none" stroke="#9fd0c4" stroke-width="4" opacity="0.55"/>`,
    `<path d="M258 26 L212 26 C218 100 226 190 220 280 C218 330 230 370 246 396 L258 396 Z" fill="#4f8f8a"/>`,
    `<path d="M242 30 C246 120 246 220 244 310 C242 346 246 370 250 390" fill="none" stroke="#9fd0c4" stroke-width="4" opacity="0.55"/>`,
    `<path d="M34 286 Q52 298 62 284 M246 286 Q228 298 218 284" fill="none" stroke="#ffd98a" stroke-width="7" stroke-linecap="round"/>`,
    // little plant on sill
    `<path d="M84 272 L114 272 L110 292 L88 292 Z" fill="#e08a6a"/><rect x="82" y="266" width="34" height="8" rx="3" fill="#c96a52"/>`,
    fernFrond(99, 268, 28, -102, -3, "#4a9a74", "#8ad6a0", 4, 0.34),
    fernFrond(99, 268, 24, -64, 4, "#357f5e", "#7cc48a", 4, 0.34),
  );

  // star & moon garland across top
  s.add(
    `<path d="M252 42 Q380 96 500 38 Q548 24 598 40" fill="none" stroke="#c9a06a" stroke-width="2.6" opacity="0.8"/>`,
  );
  const garPos: Array<[number, number, "star" | "moon" | "star2"]> = [[286, 62, "star"], [336, 78, "moon"], [386, 84, "star2"], [438, 78, "star"], [488, 62, "moon"], [536, 46, "star2"], [572, 40, "star"]];
  for (let i = 0; i < garPos.length; i++) {
    const [gx, gy, kind] = garPos[i];
    const cols = ["#ffe6a8", "#f7c9a8", "#a8d8d0"];
    const c = cols[i % 3];
    s.add(
      `<path d="M${gx} ${gy} L${gx} ${gy + 12}" stroke="#c9a06a" stroke-width="2"/>`,
      kind === "star"
        ? star5(gx, gy + 24, 12, c, 0.95, -90, 0.48)
        : kind === "star2"
          ? star5(gx, gy + 24, 10, c, 0.95, -80, 0.5)
          : crescent(gx, gy + 24, 11, c, 30, 0.95),
    );
  }
  // framed star picture on right wall
  s.add(
    `<rect x="486" y="128" width="82" height="98" rx="6" fill="#b9794a"/>`,
    `<rect x="494" y="136" width="66" height="82" rx="3" fill="#3a4a78"/>`,
    star5(526, 170, 18, "#ffe08a", 1, -90, 0.46),
    star5(544, 196, 7, "#fff3dc", 0.9),
    star5(508, 200, 6, "#f7c9c4", 0.9),
    `<rect x="486" y="128" width="82" height="98" rx="6" fill="none" stroke="#e0a46a" stroke-width="4"/>`,
  );

  // bed
  s.add(
    `<ellipse cx="286" cy="768" rx="250" ry="22" fill="#120a10" opacity="0.55"/>`,
    // headboard
    `<path d="M18 744 L18 382 C18 350 46 336 64 360 C84 338 106 360 102 398 L102 744 Z" fill="${s.linAt([[0, "#8a5a3c"], [0.5, "#6b402c"], [1, "#46261e"]], 18, 344, 102, 744)}"/>`,
    `<path d="M32 730 L32 398 C32 376 48 368 58 384" fill="none" stroke="#c98a56" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    `<circle cx="60" cy="356" r="15" fill="#8a5a3c"/>`,
    // bed legs
    `<rect x="76" y="722" width="22" height="46" rx="5" fill="#3f2218"/><rect x="466" y="716" width="22" height="50" rx="5" fill="#3f2218"/>`,
    // mattress
    `<rect x="52" y="516" width="452" height="208" rx="30" fill="${s.linAt([[0, "#f6e6cc"], [0.5, "#e8d2b2"], [1, "#c4a888"]], 52, 516, 504, 724)}"/>`,
    `<rect x="52" y="672" width="452" height="60" rx="16" fill="#d9c0a0"/>`,
    `<rect x="52" y="672" width="452" height="8" fill="#a88460" opacity="0.5"/>`,
  );
  // pillows
  s.add(
    `<g transform="rotate(-6 116 496)">` +
      `<rect x="62" y="446" width="106" height="90" rx="32" fill="#fff3dc"/>` +
      `<path d="M74 462 Q116 454 156 462 M74 520 Q116 528 156 520" fill="none" stroke="#e0c8a8" stroke-width="4" opacity="0.75"/>` +
      `<path d="M66 458 Q116 446 164 458 L164 470 Q116 458 66 470 Z" fill="#a8d4c8" opacity="0.8"/>` +
      `<path d="M70 478 Q116 470 160 478 M70 506 Q116 498 160 506" fill="none" stroke="#8fc0b4" stroke-width="3" opacity="0.55"/>` +
      `</g>`,
    `<g transform="rotate(5 186 506)">` +
      `<rect x="144" y="468" width="88" height="76" rx="28" fill="#e88a7a"/>` +
      `<circle cx="168" cy="490" r="4" fill="#fff3dc" opacity="0.7"/><circle cx="196" cy="486" r="3.4" fill="#fff3dc" opacity="0.65"/><circle cx="210" cy="512" r="4" fill="#fff3dc" opacity="0.7"/><circle cx="176" cy="520" r="3.4" fill="#fff3dc" opacity="0.65"/>` +
      `<path d="M150 512 Q188 508 226 514" fill="none" stroke="#fff3dc" stroke-width="4" opacity="0.55"/>` +
      `</g>`,
  );

  // child sitting up reading
  const skin = "#f8cfa8";
  const pj = s.linAt(
    [
      [0, "#fff3dc"],
      [0.6, "#f2e0c0"],
      [1, "#d9c09c"],
    ],
    256,
    474,
    356,
    580,
  );
  s.add(
    // torso pajamas
    `<path d="M252 588 C246 544 258 498 286 480 C314 470 342 482 354 512 C362 544 360 572 356 596 Z" fill="${pj}"/>`,
    `<path d="M284 480 Q304 502 328 480" fill="none" stroke="#5d9e96" stroke-width="8" stroke-linecap="round"/>`,
    `<path d="M276 516 L338 516 M280 548 L348 548" stroke="#c9b08c" stroke-width="3" opacity="0.55"/>`,
    `<circle cx="302" cy="532" r="4" fill="#5d9e96"/><circle cx="304" cy="566" r="4" fill="#5d9e96"/>`,
    star5(280, 574, 6, "#e8b04a", 0.85), star5(328, 576, 5, "#5d9e96", 0.8), star5(318, 536, 5, "#e8b04a", 0.8), star5(272, 540, 4.4, "#5d9e96", 0.75),
    // head
    `<circle cx="300" cy="424" r="42" fill="${skin}"/>`,
    `<path d="M260 428 C256 392 280 366 308 368 C334 370 348 394 344 420 C330 398 312 390 296 390 C280 396 270 410 260 428 Z" fill="#6b3f2a"/>`,
    `<path d="M332 376 Q346 368 350 380 Q342 392 328 390 Z" fill="#6b3f2a"/>`,
    `<path d="M268 388 Q272 400 266 416" fill="none" stroke="#8a5436" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`,
    // eyes looking down-left at book
    `<ellipse cx="282" cy="424" rx="6.4" ry="7.6" fill="#33201a"/><ellipse cx="308" cy="426" rx="6.4" ry="7.6" fill="#33201a"/>`,
    `<circle cx="280" cy="426.4" r="2.2" fill="#fff"/><circle cx="306" cy="428.4" r="2.2" fill="#fff"/>`,
    `<path d="M270 410 Q280 404 290 409 M298 410 Q310 404 320 410" fill="none" stroke="#6b3f2a" stroke-width="3.2" stroke-linecap="round"/>`,
    `<path d="M294 432 Q290 438 296 438" fill="none" stroke="#c98a62" stroke-width="2.6" stroke-linecap="round"/>`,
    `<ellipse cx="270" cy="442" rx="10" ry="6.4" fill="#f28f7a" opacity="0.58"/><ellipse cx="322" cy="444" rx="10" ry="6.4" fill="#f28f7a" opacity="0.58"/>`,
    `<path d="M288 448 Q300 458 312 448" fill="none" stroke="#a85046" stroke-width="3.4" stroke-linecap="round"/>`,
    dot(278, 438, 1.5, "#c9865c"), dot(284, 442, 1.5, "#c9865c"), dot(314, 440, 1.5, "#c9865c"),
  );

  // quilt on bed
  const quiltPath = "M226 566 Q310 546 388 560 Q448 550 500 568 L502 722 Q370 738 236 724 Q220 646 226 566 Z";
  const quiltClip = s.clipRaw(`<path d="${quiltPath}"/>`);
  s.add(
    `<path d="${quiltPath}" fill="#3f6b8a"/>`,
    `<g clip-path="${quiltClip}">`,
    // patchwork squares
    ...Array.from({ length: 20 }, (_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = 224 + col * 60 + (row % 2 ? 8 : 0);
      const y = 562 + row * 42;
      const cols = ["#3f6b8a", "#5d9e96", "#d97a7a", "#e8c49a", "#7a6a9c", "#e8b04a", "#4f8a8a", "#c96a6a"];
      return `<rect x="${x}" y="${y}" width="52" height="42" rx="4" fill="${cols[(i * 3 + row * 3) % cols.length]}" opacity="0.9"/>`;
    }),
    // quilting stitches & motifs
    ...[0, 1, 2, 3].map((i) => `<path d="M230 ${586 + i * 42} Q360 ${578 + i * 42} 500 ${588 + i * 42}" fill="none" stroke="#fff3dc" stroke-width="3" stroke-dasharray="4 6" opacity="0.65"/>`).join(""),
    star5(276, 612, 12, "#ffe2a0", 0.95, -90, 0.46), star5(394, 640, 11, "#ffe2a0", 0.9, -90, 0.46), star5(316, 682, 9, "#fff3dc", 0.85),
    crescent(444, 612, 12, "#ffe2a0", 24, 0.9), crescent(342, 610, 10, "#fff3dc", 30, 0.8),
    `<circle cx="474" cy="682" r="5" fill="#ffe2a0" opacity="0.85"/><circle cx="248" cy="664" r="4.4" fill="#fff3dc" opacity="0.8"/>`,
    `</g>`,
    // quilt top fold trim
    `<path d="M226 566 Q310 546 388 560 Q448 550 500 568" fill="none" stroke="#fff3dc" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M226 566 Q310 546 388 560 Q448 550 500 568" fill="none" stroke="#e8b04a" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>`,
    `<path d="M502 722 Q370 738 236 724" fill="none" stroke="#2a4a62" stroke-width="6" opacity="0.6"/>`,
    `<path d="M236 724 L232 736 M268 729 L266 741 M304 732 L304 744 M340 734 L342 746 M376 734 L379 746 M412 732 L416 744 M448 729 L453 741 M480 726 L486 738" stroke="#f2d9b4" stroke-width="4" stroke-linecap="round"/>`,
  );

  // child arms & storybook
  s.add(
    // far arm
    `<path d="M340 520 C360 530 380 540 390 548" fill="none" stroke="${pj}" stroke-width="24" stroke-linecap="round"/>`,
    `<ellipse cx="392" cy="551" rx="13" ry="10" fill="${skin}"/>`,
    // book cover
    `<path d="M304 530 L350 516 L400 528 L402 582 L352 568 L306 582 Z" fill="#b95a6a"/>`,
    `<path d="M310 530 L350 520 L396 530 L398 574 L352 562 L310 574 Z" fill="#fff3dc"/>`,
    `<path d="M350 520 L352 562" stroke="#c9925a" stroke-width="3"/>`,
    // left page drawings
    `<path d="M322 538 Q334 524 346 538 Q338 548 324 544" fill="none" stroke="#5d7aa8" stroke-width="3" stroke-linecap="round"/>`,
    `<circle cx="334" cy="536" r="7" fill="#ffe08a"/>`,
    star5(330, 554, 5, "#e8b04a", 0.9),
    // right page drawings
    `<path d="M360 542 Q378 534 392 544" fill="none" stroke="#5d9e96" stroke-width="3" stroke-linecap="round"/>`,
    `<circle cx="372" cy="538" r="6" fill="#fff3dc" stroke="#8a9ab8" stroke-width="2"/>`,
    `<path d="M362 556 Q376 548 390 556 L388 560 Q376 554 364 560 Z" fill="#e8a05a"/>`,
    `<rect x="372" y="544" width="3" height="12" fill="#8a5434"/><path d="M375 544 L386 548 L375 552 Z" fill="#e88a7a"/>`,
    // left arm & hands holding book
    `<path d="M262 514 C266 534 276 552 296 562" fill="none" stroke="${pj}" stroke-width="24" stroke-linecap="round"/>`,
    `<ellipse cx="298" cy="564" rx="13" ry="10" fill="${skin}" transform="rotate(20 298 564)"/>`,
    `<ellipse cx="392" cy="552" rx="14" ry="10" fill="${skin}" transform="rotate(-18 392 552)"/>`,
    `<path d="M388 548 Q398 550 400 558 M394 544 Q402 546 404 552" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>`,
  );
  // child pajama sleeve stripes / stars
  s.add(
    star5(270, 540, 5, "#5d9e96", 0.85), star5(366, 520, 4.6, "#e8b04a", 0.85),
  );

  // puppy curled under small blanket
  const pupG = s.linAt(
    [
      [0, "#f6cf94"],
      [0.55, "#e5a865"],
      [1, "#bd7c44"],
    ],
    400,
    618,
    500,
    690,
  );
  s.add(
    // body
    `<ellipse cx="452" cy="654" rx="58" ry="40" fill="${pupG}"/>`,
    `<path d="M498 630 C512 646 514 668 502 682" fill="none" stroke="#e5a865" stroke-width="16" stroke-linecap="round"/>`,
    `<ellipse cx="512" cy="676" rx="10" ry="8" fill="#fff0d4"/>`,
    // small striped blanket on puppy's back
    `<path d="M420 628 Q462 606 504 624 L510 668 Q466 684 424 674 Q414 650 420 628 Z" fill="#e88a7a"/>`,
    `<path d="M426 640 Q464 620 506 636 M424 656 Q464 638 508 654" fill="none" stroke="#fff3dc" stroke-width="5" opacity="0.78"/>`,
    `<path d="M446 622 L448 676 M474 616 L478 678 M500 622 L504 672" stroke="#5d9e96" stroke-width="5" opacity="0.65"/>`,
    `<path d="M424 674 L420 686 M436 676 L434 688 M448 678 L448 690 M462 678 L462 690 M476 678 L478 690 M490 674 L494 686 M504 670 L508 682" stroke="#fff3dc" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>`,
    // head resting on paws
    `<ellipse cx="408" cy="686" rx="17" ry="10" fill="#fff0d4"/><ellipse cx="438" cy="690" rx="17" ry="10" fill="#fff0d4"/>`,
    `<path d="M400 684 L402 694 M408 682 L410 694 M432 688 L434 698 M440 686 L442 698" stroke="#c98a5c" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>`,
    `<path d="M374 636 C354 630 344 654 352 676 C358 690 376 690 380 676 C382 662 380 648 386 642 Z" fill="#c98a52"/>`,
    `<path d="M400 604 C414 580 438 592 430 614 C426 624 412 626 404 618 Z" fill="#c98a52"/>`,
    `<path d="M408 610 C416 596 428 600 424 614 Z" fill="#f2b0a0"/>`,
    `<circle cx="398" cy="646" r="35" fill="${pupG}"/>`,
    `<ellipse cx="376" cy="656" rx="21" ry="16" fill="#fff0d4"/>`,
    // sleepy closed eyes
    `<path d="M384 640 Q390 646 396 640 M408 640 Q414 646 420 640" fill="none" stroke="#3a281f" stroke-width="3.4" stroke-linecap="round"/>`,
    `<path d="M376 628 Q384 622 392 628 M404 624 Q412 618 422 626" fill="none" stroke="#a8683c" stroke-width="2.8" stroke-linecap="round" opacity="0.75"/>`,
    `<ellipse cx="362" cy="664" rx="8" ry="6" fill="#3a2822"/>`,
    `<path d="M362 670 Q368 678 378 672" fill="none" stroke="#8a5a44" stroke-width="2.6" stroke-linecap="round"/>`,
    `<path d="M372 670 Q378 682 388 674 Q382 668 376 668 Z" fill="#f28a92"/>`,
    `<ellipse cx="424" cy="662" rx="9" ry="5.5" fill="#f28f7a" opacity="0.55"/>`,
    `<g stroke="#fff8ea" stroke-width="1.8" stroke-linecap="round" opacity="0.9"><path d="M366 660 L344 654 M366 665 L342 668 M384 668 L366 678"/></g>`,
    // collar
    `<path d="M424 668 Q438 676 452 668" fill="none" stroke="#4f918a" stroke-width="8" stroke-linecap="round"/>`,
    `<circle cx="444" cy="678" r="6" fill="#ffd27a"/><circle cx="444" cy="678" r="2.6" fill="#e0a64a"/>`,
  );
  // sleepy stars / heart above puppy & child
  s.add(
    sparkle(462, 590, 7, "#ffe6a8", 0.85, 10),
    sparkle(482, 572, 5, "#ffe6a8", 0.75, 0),
    heart(474, 606, 8, "#f7c0b0", 'opacity="0.8"'),
    sparkle(250, 358, 6, "#fff3d0", 0.7, 15),
  );

  // nightstand + mushroom nightlight (right)
  s.add(
    `<ellipse cx="556" cy="772" rx="56" ry="12" fill="#120a10" opacity="0.55"/>`,
    `<rect x="522" y="572" width="72" height="186" rx="6" fill="${s.linAt([[0, "#9a6844"], [0.5, "#7a4c32"], [1, "#4c2c20"]], 522, 572, 594, 758)}"/>`,
    `<rect x="510" y="552" width="96" height="22" rx="6" fill="#c98a56"/>`,
    `<rect x="510" y="552" width="96" height="6" rx="3" fill="#f2c08a" opacity="0.7"/>`,
    `<rect x="530" y="612" width="56" height="48" rx="5" fill="none" stroke="#4c2c20" stroke-width="3.4" opacity="0.75"/>`,
    `<circle cx="558" cy="636" r="7" fill="#f2c26a"/><circle cx="558" cy="636" r="3" fill="#a86a3a"/>`,
    `<rect x="522" y="744" width="14" height="24" rx="4" fill="#3f2218"/><rect x="580" y="744" width="14" height="24" rx="4" fill="#3f2218"/>`,
    // tiny cup on nightstand front
    `<ellipse cx="536" cy="742" rx="16" ry="5" fill="#ffcf7a" opacity="0.25"/>`,
    // nightlight
    s.halo(556, 514, 210, "#ffcf7a", 0.68, 0.34),
    `<ellipse cx="556" cy="550" rx="30" ry="8" fill="#8a5a3c"/>`,
    `<ellipse cx="556" cy="546" rx="26" ry="7" fill="#e8c090"/>`,
    `<path d="M542 546 L544 520 Q556 514 568 520 L570 546 Q556 552 542 546 Z" fill="#fff3dc"/>`,
    `<path d="M542 532 L570 532" stroke="#f2c98a" stroke-width="4" opacity="0.7"/>`,
    `<path d="M516 524 Q522 478 556 474 Q590 478 596 524 Q556 538 516 524 Z" fill="${s.linAt([[0, "#ffd27a"], [0.5, "#f29a7a"], [1, "#d96a6a"]], 556, 474, 556, 534)}"/>`,
    `<ellipse cx="556" cy="524" rx="40" ry="10" fill="#e88a7a"/>`,
    `<ellipse cx="556" cy="524" rx="32" ry="7" fill="#ffe6b0"/>`,
    `<circle cx="534" cy="504" r="6" fill="#fff3dc" opacity="0.9"/><circle cx="562" cy="492" r="7.4" fill="#fff3dc" opacity="0.9"/><circle cx="580" cy="512" r="5" fill="#fff3dc" opacity="0.85"/><circle cx="548" cy="516" r="4" fill="#fff3dc" opacity="0.85"/>`,
    `<ellipse cx="556" cy="504" rx="20" ry="16" fill="#fff8e0" opacity="0.45" filter="${s.blur(5)}"/>`,
  );
  // book on nightstand beside lamp base
  s.add(
    `<g transform="translate(530 676) rotate(-4)"><rect x="-22" y="0" width="46" height="10" rx="2" fill="#5d9e96"/><rect x="-18" y="-9" width="42" height="9" rx="2" fill="#e88a7a"/><rect x="-14" y="-17" width="36" height="8" rx="2" fill="#f2c25a"/></g>`,
  );

  // bunny slippers on floor
  s.add(
    `<g transform="translate(148 776) rotate(-8)">` +
      `<ellipse cx="0" cy="4" rx="30" ry="13" fill="#fff3dc"/>` +
      `<path d="M-18 -6 C-26 -26 -38 -30 -34 -14 C-32 -6 -24 -2 -18 0 Z" fill="#fff3dc"/><path d="M-24 -10 C-28 -20 -32 -22 -30 -14 Z" fill="#f4b0b0"/>` +
      `<path d="M-4 -10 C-8 -32 -20 -38 -18 -22 C-16 -12 -8 -6 -4 -2 Z" fill="#fff3dc"/><path d="M-10 -16 C-12 -26 -16 -28 -15 -20 Z" fill="#f4b0b0"/>` +
      `<circle cx="-26" cy="0" r="5" fill="#f2a0a0"/><circle cx="-20" cy="2" r="1.8" fill="#3a281f"/>` +
      `</g>`,
    `<g transform="translate(214 782) rotate(4) scale(0.92)">` +
      `<ellipse cx="0" cy="4" rx="30" ry="13" fill="#fff3dc"/>` +
      `<path d="M-18 -6 C-26 -26 -38 -30 -34 -14 C-32 -6 -24 -2 -18 0 Z" fill="#fff3dc"/><path d="M-24 -10 C-28 -20 -32 -22 -30 -14 Z" fill="#f4b0b0"/>` +
      `<path d="M-4 -10 C-8 -32 -20 -38 -18 -22 C-16 -12 -8 -6 -4 -2 Z" fill="#fff3dc"/><path d="M-10 -16 C-12 -26 -16 -28 -15 -20 Z" fill="#f4b0b0"/>` +
      `<circle cx="-26" cy="0" r="5" fill="#f2a0a0"/><circle cx="-20" cy="2" r="1.8" fill="#3a281f"/>` +
      `</g>`,
  );

  // cool moonbeam + warm glows + dust
  s.add(lightShaft(s, [[120, 150], [236, 190], [360, 620], [96, 700]], "#cfe0ff", 0.14, 12));
  s.add(dust(1913, 28, [400, 380], [560, 640], 100, ["#ffe6a0", "#fff3d0"], { rMin: 1, rMax: 3, sparkle: 0.34, oMin: 0.3, oMax: 0.8 }));
  s.add(dust(1914, 14, [120, 200], [320, 520], 80, ["#cfe0ff", "#ffffff"], { rMin: 1, rMax: 2.4, sparkle: 0.2, oMin: 0.2, oMax: 0.6 }));

  s.vignette(0.34, "#0c0a20");
}

/* ================================================================== */
/* 192 — The Welcome Mat                                               */
/* ================================================================== */

export function card192(s: Scene): void {
  const wall = s.lin([
    [0, "#fff2d8"],
    [0.5, "#f8e2bc"],
    [1, "#ecd0a2"],
  ]);
  s.add(`<rect width="600" height="800" fill="${wall}"/>`);
  // siding clapboards
  for (let sy = 46; sy < 600; sy += 28) {
    s.add(`<path d="M0 ${sy} H600" stroke="#d9bc90" stroke-width="3" opacity="0.55"/>`);
  }
  // top porch beam / roof shadow
  s.add(
    `<rect x="0" y="0" width="600" height="34" fill="${s.lin([[0, "#6b3f2c"], [1, "#3f2418"]])}"/>`,
    `<rect x="0" y="30" width="600" height="10" fill="#2a160f" opacity="0.55"/>`,
    `<path d="M0 22 H600" stroke="#b9794a" stroke-width="4" opacity="0.5"/>`,
  );
  s.add(s.halo(520, 60, 280, "#fff4cf", 0.75, 0.4));
  // sunbeam wash on wall
  s.add(`<path d="M360 34 L600 34 L600 360 L250 560 Z" fill="#fff3c4" opacity="0.16"/>`);

  // door frame & door
  s.add(
    `<ellipse cx="276" cy="596" rx="176" ry="16" fill="#6b4a2c" opacity="0.25"/>`,
    `<rect x="122" y="88" width="308" height="502" rx="10" fill="#fff8ec"/>`,
    `<rect x="122" y="88" width="308" height="502" rx="10" fill="none" stroke="#c9a878" stroke-width="4"/>`,
    `<rect x="136" y="102" width="280" height="478" rx="8" fill="#3f7f79"/>`,
    `<rect x="148" y="114" width="256" height="456" rx="6" fill="${s.linAt([[0, "#6fb0a4"], [0.45, "#4f948c"], [1, "#357673"]], 148, 114, 404, 570)}"/>`,
    `<path d="M156 120 Q276 104 396 120" fill="none" stroke="#a8d8cc" stroke-width="5" opacity="0.55"/>`,
    // door panels
    `<rect x="174" y="156" width="86" height="164" rx="6" fill="#5fa59c" stroke="#2f6662" stroke-width="4"/>`,
    `<rect x="178" y="160" width="78" height="156" rx="4" fill="none" stroke="#bfe6da" stroke-width="3" opacity="0.55"/>`,
    `<rect x="292" y="156" width="86" height="164" rx="6" fill="#5fa59c" stroke="#2f6662" stroke-width="4"/>`,
    `<rect x="296" y="160" width="78" height="156" rx="4" fill="none" stroke="#bfe6da" stroke-width="3" opacity="0.55"/>`,
    `<rect x="174" y="366" width="86" height="164" rx="6" fill="#5fa59c" stroke="#2f6662" stroke-width="4"/>`,
    `<rect x="178" y="370" width="78" height="156" rx="4" fill="none" stroke="#bfe6da" stroke-width="3" opacity="0.5"/>`,
    `<rect x="292" y="366" width="86" height="164" rx="6" fill="#5fa59c" stroke="#2f6662" stroke-width="4"/>`,
    `<rect x="296" y="370" width="78" height="156" rx="4" fill="none" stroke="#bfe6da" stroke-width="3" opacity="0.5"/>`,
    // mail slot
    `<rect x="242" y="338" width="68" height="18" rx="5" fill="#d9a84a"/><rect x="248" y="342" width="56" height="6" rx="3" fill="#6b4a2a"/><circle cx="254" cy="347" r="2.4" fill="#fff0c0"/><circle cx="298" cy="347" r="2.4" fill="#fff0c0"/>`,
    // handle & lock
    `<rect x="390" y="344" width="16" height="44" rx="6" fill="#d9a84a"/>`,
    `<circle cx="398" cy="362" r="11" fill="#e8b85a"/><circle cx="398" cy="362" r="5" fill="#a86a2a"/>`,
    `<path d="M398 362 C414 360 420 372 412 382 C404 390 392 382 398 374" fill="none" stroke="#e8b85a" stroke-width="7" stroke-linecap="round"/>`,
    `<circle cx="398" cy="408" r="5" fill="#c9923a"/>`,
    // threshold
    `<rect x="120" y="576" width="312" height="16" rx="4" fill="#d9a84a"/>`,
    `<rect x="120" y="576" width="312" height="5" rx="2" fill="#ffe0a0" opacity="0.7"/>`,
  );

  // daisy wreath on door
  const daisy = (x: number, y: number, r: number, rot: number, petal = "#ffffff", center = "#f2c23a") =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})">` +
    Array.from({ length: 10 }, (_, i) => `<ellipse cx="0" cy="${f(-r * 0.62)}" rx="${f(r * 0.24)}" ry="${f(r * 0.44)}" fill="${petal}" transform="rotate(${i * 36})"/>`).join("") +
    `<circle r="${f(r * 0.34)}" fill="${center}"/><circle cx="${f(-r * 0.1)}" cy="${f(-r * 0.1)}" r="${f(r * 0.12)}" fill="#fff0a8" opacity="0.8"/>` +
    `</g>`;
  s.add(
    `<circle cx="276" cy="252" r="62" fill="none" stroke="#3f7a54" stroke-width="20"/>`,
    `<circle cx="276" cy="252" r="62" fill="none" stroke="#5a9a66" stroke-width="12" stroke-dasharray="18 10"/>`,
  );
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const lx = 276 + Math.cos(a) * 62;
    const ly = 252 + Math.sin(a) * 62;
    s.add(leaf(lx, ly, 26, (a * 180) / Math.PI + (i % 2 ? 40 : -40), i % 2 ? "#4f8f60" : "#6aa86a", "#b8dcae"));
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.35;
    const fx = 276 + Math.cos(a) * 62;
    const fy = 252 + Math.sin(a) * 62;
    s.add(daisy(fx, fy, i % 2 ? 16 : 19, (a * 180) / Math.PI));
  }
  s.add(
    daisy(276, 188, 17, 10),
    // bow
    `<path d="M276 316 L252 300 L250 326 Z" fill="#e07a6a"/><path d="M276 316 L300 300 L302 326 Z" fill="#e07a6a"/>`,
    `<circle cx="276" cy="316" r="9" fill="#c95f52"/>`,
    `<path d="M270 324 L260 348 M282 324 L294 344" stroke="#e07a6a" stroke-width="7" stroke-linecap="round"/>`,
  );

  // right side window with flower box
  s.add(
    `<rect x="452" y="122" width="122" height="270" rx="8" fill="#fff8ec"/>`,
    `<rect x="460" y="130" width="106" height="254" rx="4" fill="${s.linAt([[0, "#8fd0e4"], [0.6, "#d3eef0"], [1, "#fff3cc"]], 460, 130, 460, 384)}"/>`,
    `<rect x="460" y="130" width="106" height="254" rx="4" fill="none" stroke="#6b3b28" stroke-width="5"/>`,
    `<circle cx="540" cy="176" r="20" fill="#fff8dc"/>`,
    cloud(502, 214, 54, "#ffffff", 0.85),
    `<path d="M460 326 Q510 300 566 322 L566 384 L460 384 Z" fill="#a8d29a"/>`,
    `<path d="M508 130 L508 384 M460 252 L566 252" stroke="#fff8ec" stroke-width="8"/>`,
    `<rect x="442" y="384" width="142" height="16" rx="6" fill="#fff8ec"/>`,
    // curtains
    `<path d="M460 136 L490 136 Q478 200 484 260 Q486 300 476 330 L460 330 Z" fill="#f2b0a0"/>`,
    `<path d="M566 136 L536 136 Q548 200 542 260 Q540 300 550 330 L566 330 Z" fill="#f2b0a0"/>`,
    // flower box
    `<rect x="448" y="396" width="130" height="30" rx="5" fill="#e07a6a"/>`,
    `<rect x="448" y="396" width="130" height="8" rx="4" fill="#f4a08a"/>`,
    foliageCluster(482, 396, 22, ["#4f8f60", "#6aa86a", "#3f7a54"], 1921, 7),
    foliageCluster(544, 396, 22, ["#4f8f60", "#6aa86a", "#3f7a54"], 1922, 7),
    daisy(472, 384, 13, 0),
    daisy(496, 376, 14, 12),
    daisy(522, 386, 12, 6),
    daisy(546, 374, 14, 0),
    daisy(566, 388, 12, 18),
  );

  // floor
  s.add(
    `<rect x="0" y="592" width="600" height="208" fill="${s.linAt([[0, "#d99a62"], [0.4, "#bd7c4c"], [1, "#8a5634"]], 0, 592, 0, 800)}"/>`,
    `<rect x="0" y="592" width="600" height="12" fill="#6b3f28" opacity="0.45"/>`,
    `<rect x="0" y="592" width="600" height="4" fill="#f2bd86" opacity="0.6"/>`,
    `<path d="M0 642 H600 M0 696 H600 M0 754 H600" stroke="#7a4828" stroke-width="3" opacity="0.5"/>`,
    `<path d="M120 600 L96 800 M300 600 L292 800 M480 600 L508 800" stroke="#7a4828" stroke-width="2.6" opacity="0.4"/>`,
    `<path d="M40 672 Q180 664 320 672 M360 724 Q470 716 580 724" fill="none" stroke="#f2bd86" stroke-width="2.6" opacity="0.35"/>`,
  );
  // sunlit patch & leaf shadows on floor/door
  s.add(
    `<path d="M330 592 L600 592 L600 760 L250 720 Z" fill="#ffe0a0" opacity="0.2"/>`,
    `<circle cx="480" cy="628" r="26" fill="#6b4028" opacity="0.1"/><circle cx="540" cy="660" r="18" fill="#6b4028" opacity="0.1"/><circle cx="410" cy="740" r="22" fill="#6b4028" opacity="0.08"/>`,
  );

  // round woven welcome mat (no lettering — braided rings with daisy centre)
  const mx = 280;
  const my = 708;
  s.add(
    `<ellipse cx="${mx}" cy="${my + 8}" rx="204" ry="68" fill="#3a1c10" opacity="0.32"/>`,
    `<ellipse cx="${mx}" cy="${my}" rx="200" ry="66" fill="#8f6a44"/>`,
    `<ellipse cx="${mx}" cy="${my}" rx="200" ry="66" fill="none" stroke="#6b4a2c" stroke-width="5"/>`,
    `<ellipse cx="${mx}" cy="${my}" rx="186" ry="60" fill="#f2d9b4"/>`,
    `<ellipse cx="${mx}" cy="${my}" rx="168" ry="53" fill="#c98a5a"/>`,
    `<ellipse cx="${mx}" cy="${my}" rx="150" ry="46" fill="#fff0d6"/>`,
    `<ellipse cx="${mx}" cy="${my}" rx="132" ry="39" fill="#5d9e96"/>`,
    `<ellipse cx="${mx}" cy="${my}" rx="114" ry="32" fill="#f2d9b4"/>`,
    `<ellipse cx="${mx}" cy="${my}" rx="94" ry="25" fill="#e08a6a"/>`,
    `<ellipse cx="${mx}" cy="${my}" rx="74" ry="18" fill="#fff0d6"/>`,
  );
  // woven braid ticks around rings
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const c = Math.cos(a);
    const sn = Math.sin(a);
    s.add(
      `<path d="M${f(mx + c * 176)} ${f(my + sn * 57)} L${f(mx + c * 162)} ${f(my + sn * 51)}" stroke="#f2d9b4" stroke-width="4.4" stroke-linecap="round" opacity="0.75"/>`,
      `<path d="M${f(mx + c * 140)} ${f(my + sn * 44)} L${f(mx + c * 128)} ${f(my + sn * 39)}" stroke="#e8c49a" stroke-width="4.4" stroke-linecap="round" opacity="0.75"/>`,
    );
  }
  // mat outer tassels
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const x1 = mx + Math.cos(a) * 200;
    const y1 = my + Math.sin(a) * 66;
    const x2 = mx + Math.cos(a) * 216;
    const y2 = my + Math.sin(a) * 73;
    s.add(`<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="#e8c49a" stroke-width="5" stroke-linecap="round"/>`);
  }
  // daisy & hearts woven into mat border
  s.add(
    daisy(mx - 150, my + 18, 16, 10, "#fff8ec", "#f2c23a"),
    daisy(mx + 150, my + 18, 16, 0, "#fff8ec", "#f2c23a"),
    heart(mx - 104, my + 44, 7, "#fff3dc", 'opacity="0.85"'),
    heart(mx + 104, my + 44, 7, "#fff3dc", 'opacity="0.85"'),
  );

  // potted daisies left of door
  const pot = s.linAt(
    [
      [0, "#f29a6a"],
      [0.5, "#dd7448"],
      [1, "#b35230"],
    ],
    34,
    624,
    124,
    720,
  );
  s.add(
    `<ellipse cx="80" cy="720" rx="58" ry="11" fill="#3a1c10" opacity="0.35"/>`,
    // stems & leaves
    `<path d="M78 640 C60 600 42 574 38 552 M80 640 C70 592 72 548 68 512 M82 640 C96 594 108 566 112 540 M82 640 C94 614 116 600 126 592 M76 640 C56 610 34 604 24 596" fill="none" stroke="#4f8f60" stroke-width="6" stroke-linecap="round"/>`,
    leaf(52, 594, 34, -150, "#4f8f60", "#a8d6a8"),
    leaf(60, 580, 32, -30, "#5f9a6a", "#a8d6a8"),
    leaf(78, 574, 34, 140, "#4f8f60", "#a8d6a8"),
    leaf(96, 598, 34, 25, "#5f9a6a", "#a8d6a8"),
    leaf(64, 616, 30, 160, "#3f7a54", "#a8d6a8"),
    leaf(102, 622, 30, 20, "#4f8f60", "#a8d6a8"),
    // flowers
    daisy(36, 546, 24, 10),
    daisy(68, 502, 26, 0),
    daisy(112, 534, 23, 14),
    daisy(130, 588, 19, 0),
    daisy(22, 590, 18, 12),
    daisy(86, 552, 20, 20),
    daisy(56, 566, 17, 0),
    // pot
    `<path d="M34 636 L126 636 L112 712 Q80 724 46 712 Z" fill="${pot}"/>`,
    `<rect x="26" y="622" width="106" height="22" rx="9" fill="#e8885a"/>`,
    `<rect x="26" y="622" width="106" height="7" rx="3" fill="#ffc49a" opacity="0.65"/>`,
    `<path d="M62 646 L54 700" fill="none" stroke="#ffd0a4" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
    `<g fill="#fff0d6" opacity="0.78">` + [54, 72, 90, 106].map((px) => `<path d="M${px - 5} 660 L${px} 650 L${px + 5} 660 Z"/>`).join("") + `</g>`,
    `<ellipse cx="80" cy="636" rx="40" ry="7" fill="#4a2a1c"/>`,
    `<ellipse cx="80" cy="636" rx="32" ry="5" fill="#5e3824"/>`,
  );
  // smaller daisy pot right of door
  s.add(
    `<ellipse cx="504" cy="722" rx="46" ry="9" fill="#3a1c10" opacity="0.35"/>`,
    `<path d="M500 644 C486 616 478 598 476 582 M502 644 C500 610 506 586 508 568 M506 644 C520 616 534 604 542 592 M500 644 C482 624 470 618 462 612" fill="none" stroke="#4f8f60" stroke-width="5.4" stroke-linecap="round"/>`,
    leaf(486, 612, 28, -146, "#4f8f60", "#a8d6a8"),
    leaf(506, 606, 28, -34, "#5f9a6a", "#a8d6a8"),
    leaf(520, 620, 30, 30, "#4f8f60", "#a8d6a8"),
    leaf(482, 632, 26, 160, "#3f7a54", "#a8d6a8"),
    daisy(474, 578, 21, 0),
    daisy(508, 562, 22, 14),
    daisy(544, 588, 20, 6),
    daisy(460, 608, 17, 12),
    daisy(496, 592, 18, 10),
    daisy(524, 576, 16, 0),
    `<path d="M466 648 L542 648 L532 714 Q504 724 476 714 Z" fill="${s.linAt([[0, "#7fb8ae"], [0.5, "#5d9e96"], [1, "#3f7f79"]], 466, 648, 542, 716)}"/>`,
    `<rect x="458" y="636" width="92" height="20" rx="8" fill="#6fa8a0"/>`,
    `<rect x="458" y="636" width="92" height="6" rx="3" fill="#a8d8c8" opacity="0.65"/>`,
    `<g fill="#fff3dc" opacity="0.8">` + [484, 502, 520].map((px) => `<circle cx="${px}" cy="678" r="4.4"/>`).join("") + `</g>`,
    `<ellipse cx="504" cy="648" rx="34" ry="6" fill="#3f2a20" opacity="0.65"/>`,
  );

  // sleeping round puppy on the mat
  const pupG = s.linAt(
    [
      [0, "#ffe6b8"],
      [0.5, "#f6cf92"],
      [1, "#dba65e"],
    ],
    196,
    612,
    386,
    724,
  );
  s.add(
    `<ellipse cx="286" cy="730" rx="112" ry="22" fill="#2e160e" opacity="0.35"/>`,
    // tail curled around
    `<path d="M356 704 C392 706 408 690 394 674 C386 664 370 664 362 674" fill="none" stroke="#e8b26a" stroke-width="20" stroke-linecap="round"/>`,
    `<path d="M384 670 Q396 678 392 690" fill="none" stroke="#fff3dc" stroke-width="12" stroke-linecap="round" opacity="0.8"/>`,
    // body
    `<ellipse cx="296" cy="672" rx="96" ry="62" fill="${pupG}"/>`,
    `<path d="M212 682 C236 706 284 716 332 706" fill="none" stroke="#d99a56" stroke-width="4" opacity="0.5"/>`,
    `<path d="M334 626 Q356 634 376 626 M350 648 Q372 654 388 644" fill="none" stroke="#d99a56" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
    // soft fur patch
    `<ellipse cx="328" cy="660" rx="38" ry="34" fill="#f2bd7a" opacity="0.7"/>`,
    // front paws tucked
    `<ellipse cx="238" cy="712" rx="23" ry="14" fill="#fff0d4"/><ellipse cx="284" cy="718" rx="23" ry="14" fill="#fff0d4"/>`,
    `<path d="M228 710 L230 720 M238 708 L240 720 M248 710 L248 720 M274 716 L276 726 M284 714 L286 726 M294 716 L294 726" stroke="#c98a5c" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>`,
    // floppy left ear
    `<path d="M192 634 C164 628 152 656 162 684 C168 700 190 700 196 684 C200 668 198 652 206 644 Z" fill="#d99a56"/>`,
    `<path d="M170 662 C174 678 184 686 192 680" fill="none" stroke="#f6cf92" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
    // perky right ear
    `<path d="M254 618 C260 586 286 584 292 610 C294 624 282 634 270 630 Z" fill="#d99a56"/>`,
    `<path d="M264 616 C268 598 281 598 284 612 Z" fill="#f2b0a0"/>`,
    // head
    `<ellipse cx="232" cy="660" rx="52" ry="46" fill="${pupG}"/>`,
    `<ellipse cx="214" cy="644" rx="20" ry="18" fill="#f2c48a" opacity="0.7"/>`,
    // sleepy closed eyes
    `<path d="M204 658 Q212 666 220 658" fill="none" stroke="#3f2a20" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M238 658 Q246 666 254 658" fill="none" stroke="#3f2a20" stroke-width="4" stroke-linecap="round"/>`,
    `<path d="M196 646 Q206 640 216 646 M234 644 Q244 638 256 646" fill="none" stroke="#b97a44" stroke-width="3.2" stroke-linecap="round" opacity="0.7"/>`,
    // muzzle & nose & smile
    `<ellipse cx="212" cy="682" rx="26" ry="18" fill="#fff3dc"/>`,
    `<path d="M200 670 Q212 664 224 670 Q221 680 212 682 Q203 680 200 670 Z" fill="#3a2822"/>`,
    `<path d="M212 682 Q206 690 198 686 M212 682 Q218 690 226 686" fill="none" stroke="#7a4c38" stroke-width="2.6" stroke-linecap="round"/>`,
    `<path d="M208 688 Q212 696 218 688" fill="#f28a92" opacity="0.85"/>`,
    `<ellipse cx="262" cy="674" rx="10" ry="6.5" fill="#f28f7a" opacity="0.55"/>`,
    // collar & heart tag
    `<path d="M270 690 Q286 698 302 688" fill="none" stroke="#4f918a" stroke-width="10" stroke-linecap="round"/>`,
    `<circle cx="290" cy="704" r="10" fill="#ffd27a"/>` + heart(290, 705, 5.4, "#e07a6a"),
    `<g stroke="#fff8ea" stroke-width="1.8" stroke-linecap="round" opacity="0.9"><path d="M194 676 L168 672 M194 682 L166 686 M228 684 L212 694"/></g>`,
    // little bubble / sleepy star
    sparkle(322, 606, 7, "#fff6d8", 0.85, 10),
    sparkle(344, 590, 5, "#fff6d8", 0.72, 0),
    heart(306, 616, 8, "#f7b0a0", 'opacity="0.85"'),
  );

  // watering can bottom right foreground
  s.add(
    `<ellipse cx="536" cy="782" rx="58" ry="10" fill="#3a1c10" opacity="0.35"/>`,
    `<path d="M500 742 L462 706 L450 714 L486 752 Z" fill="#4f948c"/>`,
    `<ellipse cx="454" cy="704" rx="15" ry="17" fill="#5fa59c" transform="rotate(-38 454 704)"/>`,
    `<ellipse cx="454" cy="704" rx="9" ry="11" fill="#357673" transform="rotate(-38 454 704)"/>`,
    `<path d="M570 738 C600 742 600 774 570 778" fill="none" stroke="#4f948c" stroke-width="10" stroke-linecap="round"/>`,
    `<rect x="492" y="734" width="80" height="46" rx="12" fill="${s.linAt([[0, "#8fc8bc"], [0.5, "#5fa59c"], [1, "#357673"]], 492, 734, 572, 782)}"/>`,
    `<ellipse cx="532" cy="734" rx="34" ry="9" fill="#2f6663"/>`,
    `<ellipse cx="532" cy="735" rx="27" ry="6" fill="#1f4c4c"/>`,
    `<path d="M500 746 Q496 762 500 774" fill="none" stroke="#d9f0e9" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`,
    daisy(534, 760, 12, 10, "#fff3dc", "#f2c23a"),
  );

  // butterflies, falling petals, sunbeams
  s.add(
    `<g transform="translate(164 470) rotate(-16)"><ellipse cx="-8" cy="-5" rx="9" ry="11" fill="#ffd27a" opacity="0.92"/><ellipse cx="8" cy="-5" rx="9" ry="11" fill="#ffe6a8" opacity="0.92"/><ellipse cx="-6" cy="7" rx="6" ry="7" fill="#f2b84a" opacity="0.88"/><ellipse cx="6" cy="7" rx="6" ry="7" fill="#ffd27a" opacity="0.88"/><rect x="-1.3" y="-9" width="2.6" height="20" rx="1.3" fill="#5a3a2a"/></g>`,
    `<g transform="translate(560 454) rotate(14) scale(0.85)"><ellipse cx="-8" cy="-5" rx="9" ry="11" fill="#f4a6b0" opacity="0.92"/><ellipse cx="8" cy="-5" rx="9" ry="11" fill="#fbd0c4" opacity="0.92"/><ellipse cx="-6" cy="7" rx="6" ry="7" fill="#e88a9a" opacity="0.88"/><ellipse cx="6" cy="7" rx="6" ry="7" fill="#f4a6b0" opacity="0.88"/><rect x="-1.3" y="-9" width="2.6" height="20" rx="1.3" fill="#5a3a2a"/></g>`,
    // tiny bee near left daisies
    `<g transform="translate(152 536) rotate(-20)"><ellipse cx="0" cy="0" rx="10" ry="7" fill="#f2b02e"/><path d="M-4 -5 L-4 5 M2 -6 L2 6" stroke="#3a251f" stroke-width="2.6"/><ellipse cx="-4" cy="-9" rx="7" ry="4.4" fill="#ffffff" opacity="0.65"/><ellipse cx="5" cy="-9" rx="7" ry="4.4" fill="#ffffff" opacity="0.65"/><circle cx="10" cy="-1" r="2" fill="#3a251f"/></g>`,
  );
  // scattered daisy petals
  for (const [px, py, pr, pc, pRot] of [[128, 430, 9, "#ffffff", -20], [206, 388, 8, "#fff3dc", 15], [354, 412, 9, "#ffffff", 30], [424, 356, 8, "#ffe6c0", -12], [578, 528, 9, "#ffffff", 20], [342, 560, 8, "#fff3dc", -25], [468, 594, 8, "#ffffff", 10], [96, 746, 8, "#fff3dc", 24]] as const) {
    s.add(`<ellipse cx="${px}" cy="${py}" rx="${pr}" ry="${pr * 0.48}" fill="${pc}" opacity="0.88" transform="rotate(${pRot} ${px} ${py})"/>`);
  }
  s.add(lightShaft(s, [[520, 60], [600, 40], [520, 620], [250, 560]], "#fff3c4", 0.18, 14));
  s.add(dust(1923, 26, [160, 220], [540, 660], 110, ["#fff8dc", "#ffe6a0"], { rMin: 1, rMax: 3, sparkle: 0.34, oMin: 0.25, oMax: 0.75 }));
  s.add(sparkle(380, 296, 7, "#fff6d8", 0.85, 10), sparkle(118, 410, 6, "#fff6d8", 0.75, 0), sparkle(586, 596, 6, "#fff6d8", 0.7, 16));

  s.vignette(0.2, "#2e1a0e");
}

export const hearthB: Array<(s: Scene) => void> = [
  card175,
  card176,
  card177,
  card178,
  card179,
  card180,
  card181,
  card182,
  card183,
  card184,
  card185,
  card186,
  card187,
  card188,
  card189,
  card190,
  card191,
  card192,
];

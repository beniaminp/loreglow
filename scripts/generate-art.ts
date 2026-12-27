/**
 * Deterministic card-art generator for the storybook deck.
 *
 *   npx tsx scripts/generate-art.ts
 *
 * Writes 264 self-contained, original SVG illustrations to public/cards/.
 * Each scene is composed by code in scripts/art/scenes-*.ts using the tiny
 * illustration kit in scripts/art/kit.ts (gradients, glow, grain, storybook
 * primitives). No external images, fonts, scripts, or text are embedded.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Scene } from "./art/kit.ts";
import { scenesA } from "./art/scenes-a.ts";
import { scenesB } from "./art/scenes-b.ts";
import { scenesC } from "./art/scenes-c.ts";
import { scenesD } from "./art/scenes-d.ts";
import { scenesE } from "./art/scenes-e.ts";
import { scenesF } from "./art/scenes-f.ts";
import { scenesG } from "./art/scenes-g.ts";
import { scenesH } from "./art/scenes-h.ts";
import { scenesI } from "./art/scenes-i.ts";
import { cosmosA } from "./art/scenes-cosmos-a.ts";
import { cosmosB } from "./art/scenes-cosmos-b.ts";
import { beastsA } from "./art/scenes-beasts-a.ts";
import { beastsB } from "./art/scenes-beasts-b.ts";
import { hearthA } from "./art/scenes-hearth-a.ts";
import { hearthB } from "./art/scenes-hearth-b.ts";
import { wildA } from "./art/scenes-wild-a.ts";
import { wildB } from "./art/scenes-wild-b.ts";
import { machinesA } from "./art/scenes-machines-a.ts";
import { machinesB } from "./art/scenes-machines-b.ts";

const scenes = [
  ...scenesA,
  ...scenesB,
  ...scenesC,
  ...scenesD,
  ...scenesE,
  ...scenesF,
  ...scenesG,
  ...scenesH,
  ...scenesI,
  ...cosmosA,
  ...cosmosB,
  ...beastsA,
  ...beastsB,
  ...hearthA,
  ...hearthB,
  ...wildA,
  ...wildB,
  ...machinesA,
  ...machinesB,
];

if (scenes.length !== 264 && process.env.ART_PARTIAL !== "1") {
  throw new Error(`Expected 264 scene functions, found ${scenes.length}`);
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "cards");
mkdirSync(outDir, { recursive: true });

let total = 0;
let largest = 0;
scenes.forEach((draw, i) => {
  const num = String(i + 1).padStart(2, "0");
  const s = new Scene(i + 1);
  draw(s);
  const svg = s.render();
  const file = join(outDir, `card-${num}.svg`);
  writeFileSync(file, svg, "utf8");
  const kb = svg.length / 1024;
  total += kb;
  largest = Math.max(largest, kb);
  console.log(`card-${num}.svg  ${kb.toFixed(1).padStart(5)} KB  ${String(s.body.length).padStart(3)} layers`);
});
console.log(`\nWrote ${scenes.length} SVGs to public/cards/ — ${total.toFixed(1)} KB total, largest ${largest.toFixed(1)} KB.`);

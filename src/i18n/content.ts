import type { DeckThemeId } from "../../shared/cards";

type Translate = (key: string, vars?: Record<string, string | number | undefined>) => string;

const THEME_NAME_KEYS: Record<DeckThemeId, string> = {
  all: "Full Deck",
  classic: "Storybook Classics",
  cosmos: "Cosmic Voyages",
  beasts: "Enchanted Beasts",
  hearth: "Cozy Hearth",
  wild: "Wild Earth",
  machines: "Dream Machines",
};

const THEME_SHORT_KEYS: Record<DeckThemeId, string> = {
  all: "Full deck",
  classic: "Classics",
  cosmos: "Cosmos",
  beasts: "Beasts",
  hearth: "Hearth",
  wild: "Wild",
  machines: "Machines",
};

const THEME_DESCRIPTION: Record<DeckThemeId, string> = {
  all: "Every original card from all six collections.",
  classic: "84 dreamlike scenes of moons, foxes, lighthouses, music trees and quiet magic.",
  cosmos: "36 playful adventures among planets, comets, astronauts and friendly galaxies.",
  beasts: "36 curious creatures from flower-napping dragons to griffin bakers and shy trolls.",
  hearth: "36 soft, glowing moments of tea, baking, reading nooks, cushions and gentle pets.",
  wild: "36 breathtaking corners of the natural world, from coral nurseries to redwood nights.",
  machines: "36 whimsical contraptions, flying machines, mechanical creatures and dream factories.",
};

const THEME_TAGLINE: Record<DeckThemeId, string> = {
  all: "Every original card from all six collections.",
  classic: "The original dreamlike deck",
  cosmos: "Rockets, ringed worlds & starry wanderers",
  beasts: "Dragons, unicorns & gentle monsters",
  hearth: "Warm kitchens, rainy windows & tiny comforts",
  wild: "Jungles, summits, storms & far horizons",
  machines: "Impossible inventions & clockwork wonders",
};

export function deckThemeName(t: Translate, id: DeckThemeId | string | undefined): string {
  return t(THEME_NAME_KEYS[(id ?? "all") as DeckThemeId] ?? THEME_NAME_KEYS.all);
}

export function deckThemeShort(t: Translate, id: DeckThemeId | string | undefined): string {
  return t(THEME_SHORT_KEYS[(id ?? "all") as DeckThemeId] ?? THEME_SHORT_KEYS.all);
}

export function deckThemeDescription(t: Translate, id: DeckThemeId | string | undefined): string {
  return t(THEME_DESCRIPTION[(id ?? "all") as DeckThemeId] ?? THEME_DESCRIPTION.all);
}

export function deckThemeTagline(t: Translate, id: DeckThemeId | string | undefined): string {
  return t(THEME_TAGLINE[(id ?? "all") as DeckThemeId] ?? THEME_TAGLINE.all);
}

/** "Classics deck", "Full deck", etc. */
export function deckThemeDeckLabel(t: Translate, id: DeckThemeId | string | undefined): string {
  if ((id ?? "all") === "all") return t("Full deck");
  return t("{name} deck", { name: deckThemeShort(t, id) });
}

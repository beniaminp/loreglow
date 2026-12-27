import { describe, expect, it } from "vitest";
import { ABSTRACT_CLUES, abstractCluesFor } from "../../shared/abstract-clues";
import { CARDS } from "../../shared/cards";
import {
  addBotPlayer,
  addHumanPlayer,
  createWaitingState,
  startGame,
  type GamePlayer,
  type GameState,
} from "../src/game/engine";
import { chooseBotStorytellerMove } from "../src/game/bots";
import { seededRng } from "./helpers";

const EXPECTED_IDS = Array.from(
  { length: 264 },
  (_, index) => `c${String(index + 1).padStart(2, "0")}`,
);

const FORBIDDEN = /card|image|picture|drawing/i;
const BAD_QUOTES = /["“”‘’]/;

describe("abstract clues", () => {
  it("covers all 264 cards c01..c264 in order", () => {
    expect(Object.keys(ABSTRACT_CLUES)).toEqual(EXPECTED_IDS);
    expect(Object.keys(ABSTRACT_CLUES)).toHaveLength(264);
    expect(CARDS.map((card) => card.id)).toEqual(EXPECTED_IDS);
  });

  it("gives every card two distinct, short, non-empty clues without forbidden words", () => {
    for (const id of EXPECTED_IDS) {
      const clues = ABSTRACT_CLUES[id];
      expect(clues, id).toHaveLength(2);

      const [first, second] = clues;
      expect(first.trim().length, id).toBeGreaterThan(0);
      expect(second.trim().length, id).toBeGreaterThan(0);
      expect(first.trim().toLowerCase(), id).not.toBe(second.trim().toLowerCase());

      for (const clue of clues) {
        const words = clue.trim().split(/\s+/).filter(Boolean);
        expect(words.length, clue).toBeGreaterThanOrEqual(2);
        expect(words.length, clue).toBeLessThanOrEqual(8);
        expect(clue, clue).not.toMatch(FORBIDDEN);
        expect(clue, clue).not.toMatch(BAD_QUOTES);
      }
    }
  });

  it("keeps all 528 clues globally unique", () => {
    const clues = Object.values(ABSTRACT_CLUES).flat();
    expect(clues).toHaveLength(528);

    const normalized = clues.map((clue) => clue.trim().toLowerCase());
    expect(new Set(normalized).size).toBe(528);
  });

  it("exposes abstractCluesFor with missing-card and copy-safety behavior", () => {
    for (const card of CARDS) {
      expect(abstractCluesFor(card.id)).toEqual([...ABSTRACT_CLUES[card.id]]);
    }

    expect(abstractCluesFor("c00")).toEqual([]);
    expect(abstractCluesFor("c265")).toEqual([]);
    expect(abstractCluesFor("")).toEqual([]);

    const copy = abstractCluesFor("c01");
    copy.push("Mutated");
    expect(ABSTRACT_CLUES.c01).toHaveLength(2);
  });

  it("lets the bot storyteller pick a hand card and one of that card's abstract clues", () => {
    for (const cardId of EXPECTED_IDS) {
      const bot = { hand: [cardId] } as unknown as GamePlayer;
      const move = chooseBotStorytellerMove({} as GameState, bot, seededRng(7));

      expect(move.cardId).toBe(cardId);
      expect(abstractCluesFor(cardId)).toContain(move.clue);
    }
  });

  it("is deterministic across seeded bot games and never leaves the abstract list", () => {
    for (let seed = 1; seed <= 12; seed += 1) {
      const state = createWaitingState(4, 1000);
      const human = addHumanPlayer(state, { userId: seed, name: "Teller", now: 1000 });
      for (let index = 0; index < 3; index += 1) {
        addBotPlayer(state, { name: `Keeper ${index + 1}`, now: 1100 + index });
      }
      startGame(state, human.id, 2000, seededRng(seed * 31));

      const bots = state.players.filter((player) => player.isBot);
      expect(bots).toHaveLength(3);

      for (const bot of bots) {
        const first = chooseBotStorytellerMove(state, bot, seededRng(seed));
        const second = chooseBotStorytellerMove(state, bot, seededRng(seed));
        expect(first).toEqual(second);
        expect(bot.hand).toContain(first.cardId);
        expect(abstractCluesFor(first.cardId)).toContain(first.clue);
      }
    }
  });
});

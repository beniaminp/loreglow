import { abstractCluesFor } from "../../../shared/abstract-clues";
import { getCard } from "../../../shared/cards";
import {
  GamePlayer,
  GameState,
  Rng,
  requiredSubmissionsFor,
  shuffle,
} from "./engine";

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "been", "but", "by", "for", "from",
  "in", "into", "is", "it", "its", "of", "on", "or", "over", "the", "their",
  "them", "there", "these", "they", "this", "through", "to", "under", "where",
  "while", "with", "without", "above", "across", "after", "all", "around", "away",
  "beneath", "beside", "between", "down", "each", "every", "finds", "has", "have",
  "her", "his", "inside", "like", "made", "make", "makes", "more", "most", "near",
  "not", "one", "onto", "other", "out", "own", "she", "some", "than", "that", "upon",
  "very", "was", "were", "who", "will", "your",
]);

function stem(word: string): string {
  const w = word.toLowerCase().replace(/['’]s$/, "");
  if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
  if (w.length > 4 && w.endsWith("es") && !w.endsWith("ses")) return w.slice(0, -1);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

export function clueTokens(clue: string): string[] {
  return clue
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
    .map(stem);
}

/**
 * Scores how strongly a card's motifs match the words in a clue.
 * Uses stemmed tokens plus the full tag phrase ("post office", "ice cream").
 */
export function clueRelevance(cardId: string, clue: string): number {
  const card = getCard(cardId);
  const tokens = clueTokens(clue);
  const tokenSet = new Set(tokens);
  const lowerClue = ` ${clue.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  let matches = 0;

  for (const tag of card.tags) {
    if (tag.includes(" ") && lowerClue.includes(` ${tag} `)) {
      matches += 1;
      continue;
    }
    const tagWords = tag.split(/\s+/).map(stem);
    const matched = tagWords.every((word) => {
      if (tokenSet.has(word)) return true;
      if (word.length < 4) return false;
      return tokens.some((token) => token.includes(word) || (token.length >= 4 && word.includes(token)));
    });
    if (matched) matches += 1;
  }
  return matches;
}

export function chooseBotStorytellerMove(
  state: GameState,
  bot: GamePlayer,
  rng: Rng = Math.random,
): { cardId: string; clue: string } {
  if (bot.hand.length === 0) throw new Error("Bot has no cards to choose from");
  const hand = shuffle(bot.hand, rng);
  const cardId = hand[0];
  const card = getCard(cardId);
  const abstractClues = abstractCluesFor(cardId);
  const clues =
    abstractClues.length > 0
      ? abstractClues
      : card.clues.length > 0
        ? card.clues
        : [card.title];
  const clue = clues[Math.floor(rng() * clues.length) % clues.length];
  return { cardId, clue };
}

export function chooseBotSubmission(
  state: GameState,
  bot: GamePlayer,
  rng: Rng = Math.random,
): string[] {
  const clue = state.clue ?? "";
  const needed = requiredSubmissionsFor(state);
  const ranked = shuffle(bot.hand, rng)
    .map((cardId) => ({
      cardId,
      score: clueRelevance(cardId, clue) * 3.5 + rng() * 2.4,
    }))
    .sort((a, b) => b.score - a.score);
  return ranked.slice(0, needed).map((entry) => entry.cardId);
}

export function chooseBotVote(
  state: GameState,
  bot: GamePlayer,
  rng: Rng = Math.random,
): string {
  const clue = state.clue ?? "";
  const candidates = state.tableCards.filter((card) => card.ownerId !== bot.id);
  if (candidates.length === 0) throw new Error("No cards available to vote for");
  const ranked = candidates
    .map((card) => {
      const relevance = clueRelevance(card.cardId, clue);
      // A pinch of serendipity keeps computer players from feeling mechanical.
      const intuition = rng() * 2.2;
      return { cardId: card.cardId, score: relevance * 3.5 + intuition };
    })
    .sort((a, b) => b.score - a.score);
  return ranked[0].cardId;
}

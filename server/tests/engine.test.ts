import { describe, expect, it } from "vitest";
import {
  CARDS,
  TARGET_SCORE,
  THREE_PLAYER_TARGET_SCORE,
  WEAVE_SECONDS,
  cardsForDeck,
  getCard,
} from "../../shared/cards";
import {
  GameError,
  abandonPlayer,
  addBotPlayer,
  addHumanPlayer,
  advanceRound,
  beginVoting,
  castVote,
  chooseStorytellerCard,
  createWaitingState,
  disableAutoPilot,
  enableAutoPilot,
  finalizeReveal,
  pendingActorIds,
  requiredSubmissionsFor,
  startGame,
  submitCards,
  type GameState,
} from "../src/game/engine";
import {
  chooseBotStorytellerMove,
  chooseBotSubmission,
  chooseBotVote,
  clueRelevance,
} from "../src/game/bots";
import { seededRng } from "./helpers";

function makeState(playerCount: number, rng = seededRng(7)): GameState {
  const state = createWaitingState(6, 1000);
  for (let i = 0; i < playerCount; i++) {
    addHumanPlayer(state, { userId: i + 1, name: `Player ${i + 1}`, now: 1000 + i });
  }
  startGame(state, "p1", 2000, rng);
  return state;
}

function expectGameError(fn: () => unknown, code: string): void {
  try {
    fn();
  } catch (error) {
    expect(error).toBeInstanceOf(GameError);
    expect((error as GameError).code).toBe(code);
    return;
  }
  throw new Error(`Expected GameError ${code}, but nothing was thrown`);
}

describe("setup and dealing", () => {
  it("requires 3–6 seats and a host to start", () => {
    expectGameError(() => createWaitingState(2), "INVALID_MAX_PLAYERS");
    expectGameError(() => createWaitingState(7), "INVALID_MAX_PLAYERS");

    const state = createWaitingState(4, 100);
    addHumanPlayer(state, { userId: 1, name: "Ada", now: 100 });
    expectGameError(() => startGame(state, "p1"), "NOT_ENOUGH_PLAYERS");
    addBotPlayer(state, { name: "Mira", now: 100 });
    expectGameError(() => startGame(state, "p1"), "NOT_ENOUGH_PLAYERS");
    addBotPlayer(state, { name: "Orin", now: 100 });
    expect(() => startGame(state, "p1", 200, seededRng(1))).not.toThrow();
    expect(state.phase).toBe("storytelling");
    // Every table now uses six-card hands and a single Echo per Seeker.
    expect(state.players.find((p) => p.id === "p1")?.hand).toHaveLength(6);
    expect(state.deck).toHaveLength(CARDS.length - 18);
    // Three players race to 15; four to six players race to 25.
    expect(state.targetScore).toBe(THREE_PLAYER_TARGET_SCORE);
    expect(state.handSize).toBe(6);
    expect(state.requiredSubmissions).toBe(1);
  });

  it("deals six cards to everyone and sets the target to 15 for three players or 25 otherwise", () => {
    const three = makeState(3);
    expect(three.handSize).toBe(6);
    expect(three.requiredSubmissions).toBe(1);
    expect(three.targetScore).toBe(15);
    for (const player of three.players) expect(player.hand).toHaveLength(6);
    expect(three.deck).toHaveLength(CARDS.length - 18);

    for (const count of [4, 5, 6]) {
      const state = makeState(count);
      expect(state.handSize).toBe(6);
      expect(state.requiredSubmissions).toBe(1);
      expect(state.targetScore).toBe(TARGET_SCORE);
      expect(state.targetScore).toBe(25);
      for (const player of state.players) expect(player.hand).toHaveLength(6);
      expect(state.deck).toHaveLength(CARDS.length - count * 6);
    }
  });

  it("only lets the host start and never seats too many players", () => {
    const state = createWaitingState(3, 100);
    addHumanPlayer(state, { userId: 1, name: "Ada", now: 100 });
    addHumanPlayer(state, { userId: 2, name: "Bo", now: 100 });
    addBotPlayer(state, { name: "Mira", now: 100 });
    expectGameError(() => startGame(state, "p2"), "HOST_ONLY");
    expectGameError(() => addBotPlayer(state, { name: "Extra" }), "TABLE_FULL");
    addHumanPlayer; // keep import referenced
  });
});

describe("storytelling, submissions and votes", () => {
  it("validates storyteller card and clue", () => {
    const state = makeState(4);
    const host = state.players[0];
    const otherCard = state.players[1].hand[0];

    expectGameError(() => chooseStorytellerCard(state, "p2", state.players[1].hand[0], "hi"), "STORYTELLER_ONLY");
    expectGameError(() => chooseStorytellerCard(state, host.id, otherCard, "hi"), "CARD_NOT_IN_HAND");
    expectGameError(() => chooseStorytellerCard(state, host.id, host.hand[0], "   "), "CLUE_REQUIRED");
    expectGameError(() => chooseStorytellerCard(state, host.id, host.hand[0], "x".repeat(141)), "CLUE_TOO_LONG");

    const chosen = host.hand[0];
    chooseStorytellerCard(state, host.id, chosen, "  a   paper boat  ");
    expect(state.phase).toBe("submitting");
    expect(state.clue).toBe("a paper boat");
    expect(state.storytellerCardId).toBe(chosen);
    expect(host.hand).not.toContain(chosen);
    expect(host.submitted).toEqual([chosen]);
    expect(pendingActorIds(state)).toEqual(["p2", "p3", "p4"]);
  });

  it("validates submissions, enters the Weave beat, then opens voting", () => {
    const state = makeState(4);
    chooseStorytellerCard(state, "p1", state.players[0].hand[0], "a quiet secret");
    const p2 = state.players[1];
    const p2Card = p2.hand[0];
    const p3Card = state.players[2].hand[0];

    expectGameError(() => submitCards(state, "p1", [state.players[0].hand[0]]), "STORYTELLER_CANNOT_SUBMIT");
    expectGameError(() => submitCards(state, "p2", []), "WRONG_CARD_COUNT");
    expectGameError(() => submitCards(state, "p2", [p2Card, p3Card]), "WRONG_CARD_COUNT");
    expectGameError(() => submitCards(state, "p2", [p3Card]), "CARD_NOT_IN_HAND");

    submitCards(state, "p2", [p2Card]);
    expectGameError(() => submitCards(state, "p2", [p2.hand[0]]), "ALREADY_SUBMITTED");
    expect(state.phase).toBe("submitting");
    submitCards(state, "p3", [p3Card]);
    expect(state.phase).toBe("submitting");
    submitCards(state, "p4", [state.players[3].hand[0]], undefined, 4000);

    // New fifth beat: the cards are shuffled face-down before guessing opens.
    expect(state.phase).toBe("weaving");
    expect(state.autoAdvanceAt).toBe(4000 + WEAVE_SECONDS * 1000);
    expect(state.tableCards).toHaveLength(4);
    expect(new Set(state.tableCards.map((c) => c.cardId)).size).toBe(4);
    expect(state.tableCards.filter((c) => c.ownerId === "p1")).toHaveLength(1);
    expect(state.players.every((p) => p.voteFor === null)).toBe(true);
    expect(pendingActorIds(state)).toEqual([]);
    expectGameError(() => castVote(state, "p2", state.tableCards[0].cardId, 4500), "WRONG_PHASE");
    const firstCard = state.tableCards[0].cardId;
    beginVoting(state);
    expect(state.phase).toBe("voting");
    expect(state.autoAdvanceAt).toBeNull();
    expect(pendingActorIds(state)).toEqual(["p2", "p3", "p4"]);
    expect(state.tableCards[0].cardId).toBe(firstCard);
    expectGameError(() => beginVoting(state), "WRONG_PHASE");
  });

  it("prevents lorekeeper votes, self-votes and duplicate votes", () => {
    const state = makeState(4);
    chooseStorytellerCard(state, "p1", state.players[0].hand[0], "clue");
    for (const id of ["p2", "p3", "p4"]) {
      const player = state.players.find((p) => p.id === id)!;
      submitCards(state, id, [player.hand[0]]);
    }
    beginVoting(state);
    const story = state.tableCards.find((c) => c.ownerId === "p1")!;
    const ownP2 = state.tableCards.find((c) => c.ownerId === "p2")!;
    const other = state.tableCards.find((c) => c.ownerId === "p3")!;

    expectGameError(() => castVote(state, "p1", story.cardId), "STORYTELLER_CANNOT_VOTE");
    expectGameError(() => castVote(state, "p2", ownP2.cardId), "OWN_CARD");
    expectGameError(() => castVote(state, "p2", "c9999"), "CARD_NOT_ON_TABLE");

    castVote(state, "p2", story.cardId, 3000);
    expectGameError(() => castVote(state, "p2", other.cardId), "ALREADY_VOTED");
    expect(state.phase).toBe("voting");
    expect(state.roundResult).toBeNull();
  });
});

describe("scoring", () => {
  function playToVoting(playerCount: number, rng = seededRng(21)) {
    const state = makeState(playerCount, rng);
    chooseStorytellerCard(state, "p1", state.players[0].hand[0], "a moonlit clue");
    for (const player of state.players.slice(1)) {
      submitCards(state, player.id, [player.hand[0]], rng);
    }
    expect(state.phase).toBe("weaving");
    beginVoting(state);
    const story = state.tableCards.find((c) => c.ownerId === "p1")!.cardId;
    const cardOf = (ownerId: string) => state.tableCards.find((c) => c.ownerId === ownerId)!.cardId;
    return { state, story, cardOf };
  }

  it("rewards a solo finder with the +1 solo bonus and Echo owners with 1 per vote", () => {
    const { state, story, cardOf } = playToVoting(4);
    // p2 alone finds the card. p3 votes for p4's Echo, p4 votes for p3's Echo.
    castVote(state, "p2", story, 3000);
    castVote(state, "p3", cardOf("p4"), 3000);
    castVote(state, "p4", cardOf("p3"), 3001);

    expect(state.phase).toBe("reveal");
    const result = state.roundResult!;
    expect(result.allOrNone).toBe(false);
    expect(result.soloFinder).toBe(true);
    expect(result.correctCount).toBe(1);
    expect(result.voterCount).toBe(3);
    expect(result.correctPlayerIds).toEqual(["p2"]);
    // Lorekeeper 4 (3 + solo bonus), solo Seeker 3, Echo owners 1 each.
    expect(result.basePoints).toEqual({ p1: 4, p2: 3, p3: 0, p4: 0 });
    expect(result.bonuses).toEqual({ p1: 0, p2: 0, p3: 1, p4: 1 });
    expect(result.points).toEqual({ p1: 4, p2: 3, p3: 1, p4: 1 });
    expect(state.players.map((p) => p.score)).toEqual([4, 3, 1, 1]);
    expect(state.autoAdvanceAt).toBe(3001 + 10_000);
    expect(state.winnerIds).toEqual([]);
    expect(state.roundHistory).toHaveLength(1);
    expect(state.roundHistory[0]).toMatchObject({
      round: 1,
      clue: "a moonlit clue",
      storytellerId: "p1",
      correctCount: 1,
      voterCount: 3,
      allOrNone: false,
      soloFinder: true,
      points: { p1: 4, p2: 3, p3: 1, p4: 1 },
    });

    const byCard = Object.fromEntries(result.cards.map((c) => [c.cardId, c]));
    expect(byCard[story].voterIds).toEqual(["p2"]);
    expect(byCard[cardOf("p3")].voterIds).toEqual(["p4"]);
    expect(byCard[cardOf("p4")].voterIds).toEqual(["p3"]);
  });

  it("awards balanced points without the solo bonus when multiple Seekers find the card", () => {
    const { state, story, cardOf } = playToVoting(4);
    // p2 and p3 find the card (2 of 3); p4 votes for p2's Echo.
    castVote(state, "p2", story, 3000);
    castVote(state, "p3", story, 3000);
    castVote(state, "p4", cardOf("p2"), 3000);

    const result = state.roundResult!;
    expect(result.allOrNone).toBe(false);
    expect(result.soloFinder).toBe(false);
    expect(result.basePoints).toEqual({ p1: 3, p2: 2, p3: 2, p4: 0 });
    expect(result.bonuses).toEqual({ p1: 0, p2: 1, p3: 0, p4: 0 });
    expect(result.points).toEqual({ p1: 3, p2: 3, p3: 2, p4: 0 });
    expect(state.players.map((p) => p.score)).toEqual([3, 3, 2, 0]);
    expect(state.phase).toBe("reveal");
  });

  it("gives every Seeker 1 point with no Echo bonuses when nobody guesses correctly", () => {
    const { state, cardOf } = playToVoting(4);
    castVote(state, "p2", cardOf("p3"), 3000);
    castVote(state, "p3", cardOf("p4"), 3000);
    castVote(state, "p4", cardOf("p2"), 3000);

    expect(state.phase).toBe("reveal");
    const result = state.roundResult!;
    expect(result.allOrNone).toBe(true);
    expect(result.soloFinder).toBe(false);
    expect(result.basePoints).toEqual({ p1: 0, p2: 1, p3: 1, p4: 1 });
    expect(result.bonuses).toEqual({ p1: 0, p2: 0, p3: 0, p4: 0 });
    expect(result.points).toEqual({ p1: 0, p2: 1, p3: 1, p4: 1 });
  });

  it("gives every Seeker 1 point when everybody guesses correctly and ends at the target", () => {
    const { state, story } = playToVoting(4);
    state.targetScore = 1;
    castVote(state, "p2", story, 3000);
    castVote(state, "p3", story, 3000);
    castVote(state, "p4", story, 3000);

    const result = state.roundResult!;
    expect(result.allOrNone).toBe(true);
    expect(result.soloFinder).toBe(false);
    expect(result.correctCount).toBe(3);
    expect(result.points).toEqual({ p1: 0, p2: 1, p3: 1, p4: 1 });
    expect(state.phase).toBe("finished");
    expect(state.finishedAt).toBe(3000);
    expect(state.winnerIds.sort()).toEqual(["p2", "p3", "p4"]);
  });

  it("ends the game when a player reaches the target and picks only the highest score", () => {
    const { state, story, cardOf } = playToVoting(4);
    state.targetScore = 4;
    // p2 is the solo finder (3 + 1 solo bonus) and owns the Echo both p3 and p4 voted for (+2) => 5.
    castVote(state, "p2", story, 4000);
    castVote(state, "p3", cardOf("p2"), 4000);
    castVote(state, "p4", cardOf("p2"), 4000);

    const result = state.roundResult!;
    expect(result.soloFinder).toBe(true);
    expect(result.basePoints).toEqual({ p1: 4, p2: 3, p3: 0, p4: 0 });
    expect(result.bonuses).toEqual({ p1: 0, p2: 2, p3: 0, p4: 0 });
    expect(result.points).toEqual({ p1: 4, p2: 5, p3: 0, p4: 0 });
    expect(state.phase).toBe("finished");
    expect(state.winnerIds).toEqual(["p2"]);
  });

  it("shares the victory on a tied top score", () => {
    const { state, story, cardOf } = playToVoting(4);
    state.targetScore = 4;
    // p2 solo finds the card (+3 base +1 solo = 4, plus +1 Echo vote = 5? keep one Echo vote to test tie)
    // p2 finds it alone; p3 votes p3? own is forbidden, so p4's Echo; p4 votes for p2's Echo.
    castVote(state, "p2", story, 4000);
    castVote(state, "p3", cardOf("p4"), 4000);
    castVote(state, "p4", cardOf("p2"), 4000);

    // p1 Lorekeeper 4, p2 solo Seeker 3 + 1 Echo bonus = 4, p4 Echo 1.
    expect(state.players.map((p) => p.score)).toEqual([4, 4, 0, 1]);
    expect(state.phase).toBe("finished");
    expect(state.winnerIds.sort()).toEqual(["p1", "p2"]);
  });
});

describe("three-player table", () => {
  it("uses standard six-card hands, three cards on the table and a 15-point race", () => {
    const state = makeState(3);
    expect(state.targetScore).toBe(15);
    expect(state.handSize).toBe(6);
    expect(state.requiredSubmissions).toBe(1);
    const p1 = state.players[0];
    const p2 = state.players[1];
    const p3 = state.players[2];
    chooseStorytellerCard(state, "p1", p1.hand[0], "a storm in a teacup");
    expectGameError(() => submitCards(state, "p2", [p2.hand[0], p2.hand[1]]), "WRONG_CARD_COUNT");

    const p2Card = p2.hand[0];
    const p3Card = p3.hand[0];
    submitCards(state, "p2", [p2Card]);
    expect(state.phase).toBe("submitting");
    submitCards(state, "p3", [p3Card]);
    expect(state.phase).toBe("weaving");
    expect(state.tableCards).toHaveLength(3);
    expect(state.tableCards.filter((c) => c.ownerId === "p2").map((c) => c.cardId)).toEqual([p2Card]);
    beginVoting(state);

    const story = state.tableCards.find((c) => c.ownerId === "p1")!.cardId;
    expectGameError(() => castVote(state, "p2", p2Card), "OWN_CARD");
    castVote(state, "p2", story, 5000);
    // p3 votes for p2's Echo.
    castVote(state, "p3", p2Card, 5000);

    const result = state.roundResult!;
    expect(result.correctCount).toBe(1);
    expect(result.voterCount).toBe(2);
    expect(result.allOrNone).toBe(false);
    expect(result.soloFinder).toBe(true);
    // Solo finder: Lorekeeper 4, Seeker p2 3 + 1 Echo vote bonus = 4, p3 0.
    expect(result.basePoints).toEqual({ p1: 4, p2: 3, p3: 0 });
    expect(result.bonuses.p2).toBe(1);
    expect(result.points).toEqual({ p1: 4, p2: 4, p3: 0 });
    expect(state.phase).toBe("reveal");
  });

  it("awards flat 1 point to Seekers when both of them find the card", () => {
    const state = makeState(3);
    chooseStorytellerCard(state, "p1", state.players[0].hand[0], "clue");
    submitCards(state, "p2", [state.players[1].hand[0]]);
    submitCards(state, "p3", [state.players[2].hand[0]]);
    beginVoting(state);
    const story = state.tableCards.find((c) => c.ownerId === "p1")!.cardId;
    castVote(state, "p2", story, 3000);
    castVote(state, "p3", story, 3000);

    const result = state.roundResult!;
    expect(result.allOrNone).toBe(true);
    expect(result.soloFinder).toBe(false);
    expect(result.points).toEqual({ p1: 0, p2: 1, p3: 1 });
    expect(state.phase).toBe("reveal");
  });

  it("refills each hand to 6, keeps the 15-point target and rotates the lorekeeper", () => {
    const rng = seededRng(55);
    const state = makeState(3, rng);
    chooseStorytellerCard(state, "p1", state.players[0].hand[0], "tiny ships");
    submitCards(state, "p2", [state.players[1].hand[0]], rng);
    submitCards(state, "p3", [state.players[2].hand[0]], rng);
    beginVoting(state);
    const story = state.tableCards.find((c) => c.ownerId === "p1")!.cardId;
    castVote(state, "p2", story, 3000);
    castVote(state, "p3", state.tableCards.find((c) => c.ownerId === "p2")!.cardId, 3000);
    expect(state.roundResult).not.toBeNull();

    advanceRound(state, rng);
    expect(state.phase).toBe("storytelling");
    expect(state.round).toBe(2);
    expect(state.storytellerId).toBe("p2");
    expect(state.targetScore).toBe(15);
    expect(state.roundResult).toBeNull();
    expect(state.tableCards).toHaveLength(0);
    for (const player of state.players) {
      expect(player.hand).toHaveLength(6);
      expect(new Set(player.hand).size).toBe(6);
      expect(player.submitted).toEqual([]);
      expect(player.voteFor).toBeNull();
    }
    const totalOwned = state.players.reduce((sum, p) => sum + p.hand.length, 0) + state.deck.length + state.discard.length;
    expect(totalOwned).toBe(CARDS.length);
    expect(state.discard).toHaveLength(3);
  });
});

describe("round advancement, recycling and autopilot", () => {
  it("recycles discarded cards every round in a 36-card themed deck at a full six-player table", () => {
    const rng = seededRng(99);
    const state = createWaitingState(6, 1000, 30, "cosmos");
    for (let i = 0; i < 6; i++) addHumanPlayer(state, { userId: i + 1, name: `Player ${i + 1}`, now: 1000 + i });
    startGame(state, "p1", 2000, rng);
    state.targetScore = 1000; // Keep the game going through many reshuffles.
    const cosmosIds = new Set(cardsForDeck("cosmos").map((card) => card.id));
    expect(cosmosIds.size).toBe(36);
    expect(state.deckTheme).toBe("cosmos");
    for (const player of state.players) {
      expect(player.hand).toHaveLength(6);
      player.autoPilot = true;
      for (const card of player.hand) expect(cosmosIds.has(card)).toBe(true);
    }
    // 36 cards, 6 players x 6 cards: every card is dealt, none left in the draw pile.
    expect(state.deck).toHaveLength(0);

    let reshuffled = false;
    let roundsPlayed = 0;
    let guard = 0;
    while (roundsPlayed < 10 && guard < 1000) {
      guard += 1;
      if (state.phase === "storytelling") {
        const story = state.players.find((p) => p.id === state.storytellerId)!;
        const move = chooseBotStorytellerMove(state, story, rng);
        chooseStorytellerCard(state, story.id, move.cardId, move.clue);
      } else if (state.phase === "submitting") {
        for (const id of pendingActorIds(state)) {
          const actor = state.players.find((p) => p.id === id)!;
          submitCards(state, id, chooseBotSubmission(state, actor, rng), rng);
        }
      } else if (state.phase === "weaving") {
        beginVoting(state);
      } else if (state.phase === "voting") {
        for (const id of pendingActorIds(state)) {
          const actor = state.players.find((p) => p.id === id)!;
          castVote(state, id, chooseBotVote(state, actor, rng), 5000 + guard);
        }
      } else if (state.phase === "reveal") {
        const deckBefore = state.deck.length;
        const discardBefore = state.discard.length;
        advanceRound(state, rng);
        roundsPlayed += 1;
        expect(state.phase).toBe("storytelling");
        for (const player of state.players) {
          expect(player.hand).toHaveLength(6);
          for (const card of player.hand) expect(cosmosIds.has(card)).toBe(true);
        }
        // The six played cards are discarded and immediately shuffled back to refill all six hands.
        expect(deckBefore).toBe(0);
        expect(discardBefore).toBe(0);
        const total =
          state.players.reduce((sum, p) => sum + p.hand.length, 0) +
          state.deck.length +
          state.discard.length +
          state.tableCards.length;
        expect(total).toBe(36);
        expect(state.deck).toHaveLength(0);
        expect(state.discard).toHaveLength(0);
        reshuffled = true;
      }
    }
    expect(guard).toBeLessThan(1000);
    expect(roundsPlayed).toBe(10);
    expect(reshuffled).toBe(true);
    expect(state.phase).toBe("storytelling");
    expect(state.roundHistory).toHaveLength(10);
    expect(state.roundHistory.map((entry) => entry.round)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(new Set(state.players.flatMap((p) => p.hand)).size).toBe(36);
  });

  it("deals only cards from the selected themed deck", () => {
    for (const theme of ["classic", "cosmos", "beasts", "hearth", "wild", "machines"] as const) {
      const state = createWaitingState(4, 1000, 30, theme);
      for (let i = 0; i < 4; i++) addHumanPlayer(state, { userId: i + 1, name: `Player ${i + 1}`, now: 1000 + i });
      startGame(state, "p1", 2000, seededRng(17));
      const allowed = new Set(cardsForDeck(theme).map((card) => card.id));
      expect(state.deckTheme).toBe(theme);
      expect(allowed.size).toBeGreaterThanOrEqual(36);
      for (const player of state.players) {
        expect(player.hand).toHaveLength(6);
        for (const cardId of player.hand) {
          expect(allowed.has(cardId)).toBe(true);
          expect(getCard(cardId).theme).toBe(theme);
        }
      }
      expect(state.deck).toHaveLength(allowed.size - 24);
      for (const cardId of state.deck) expect(allowed.has(cardId)).toBe(true);
    }
    const all = createWaitingState(4, 1000, 30, "all");
    for (let i = 0; i < 4; i++) addHumanPlayer(all, { userId: i + 1, name: `Player ${i + 1}`, now: 1000 + i });
    startGame(all, "p1", 2000, seededRng(17));
    expect(all.deck).toHaveLength(CARDS.length - 24);
  });

  it("rejects advancing outside the reveal phase", () => {
    const state = makeState(4);
    expectGameError(() => advanceRound(state), "WRONG_PHASE");
  });

  it("hands host controls to a present human when the host abandons an active game", () => {
    const state = makeState(4);
    expect(state.hostPlayerId).toBe("p1");
    abandonPlayer(state, "p1");
    expect(state.hostPlayerId).toBe("p2");
    expect(state.players.find((p) => p.id === "p2")?.isHost).toBe(true);
    expect(state.players.find((p) => p.id === "p1")?.isHost).toBe(false);
    // If p2 is also abandoned, host goes to p3 rather than back to an abandoned seat.
    abandonPlayer(state, "p2");
    expect(state.hostPlayerId).toBe("p3");
    for (const id of ["p3", "p4"]) abandonPlayer(state, id);
    expect(state.hostPlayerId).toBeNull();
  });

  it("marks disconnected humans as autopilot only while a game is live", () => {
    const state = makeState(4);
    expect(enableAutoPilot(state, "p2")).toBe(true);
    expect(enableAutoPilot(state, "p2")).toBe(false);
    expect(state.players[1].autoPilot).toBe(true);
    expect(disableAutoPilot(state, "p2")).toBe(true);
    expect(state.players[1].autoPilot).toBe(false);

    const waiting = createWaitingState(4, 1000);
    addHumanPlayer(waiting, { userId: 1, name: "Ada", now: 1000 });
    expect(enableAutoPilot(waiting, "p1")).toBe(false);
  });

  it("finalizeReveal is exported and validates phase", () => {
    const state = makeState(4);
    expectGameError(() => finalizeReveal(state), "WRONG_PHASE");
    expect(requiredSubmissionsFor(state)).toBe(1);
  });
});

describe("computer players", () => {
  it("recognises visual motifs in clues", () => {
    expect(clueRelevance("c02", "A fox carries a lantern through the snowy forest at night.")).toBeGreaterThanOrEqual(5);
    expect(clueRelevance("c42", "A post office on a cloud sorting starry letters")).toBeGreaterThanOrEqual(3);
    expect(clueRelevance("c11", "zzz qqq")).toBe(0);
  });

  it("finishes full games with every seat on autopilot for 3, 4 and 6 players", () => {
    for (const playerCount of [3, 4, 6]) {
      const rng = seededRng(100 + playerCount);
      const state = makeState(playerCount, rng);
      for (const player of state.players) player.autoPilot = true;

      let guard = 0;
      while (state.phase !== "finished" && guard < 5000) {
        guard += 1;
        if (state.phase === "reveal") {
          advanceRound(state, rng);
          continue;
        }
        if (state.phase === "weaving") {
          beginVoting(state);
          continue;
        }
        const pending = pendingActorIds(state);
        if (pending.length === 0) throw new Error(`No pending actors in phase ${state.phase}`);
        const actorId = pending[0];
        const actor = state.players.find((p) => p.id === actorId)!;
        if (state.phase === "storytelling") {
          const move = chooseBotStorytellerMove(state, actor, rng);
          chooseStorytellerCard(state, actorId, move.cardId, move.clue);
        } else if (state.phase === "submitting") {
          submitCards(state, actorId, chooseBotSubmission(state, actor, rng), rng);
        } else if (state.phase === "voting") {
          castVote(state, actorId, chooseBotVote(state, actor, rng), 10_000 + guard);
        }
      }
      expect(state.phase).toBe("finished");
      expect(guard).toBeLessThan(5000);
      expect(state.winnerIds.length).toBeGreaterThanOrEqual(1);
      const top = Math.max(...state.players.map((p) => p.score));
      expect(top).toBeGreaterThanOrEqual(state.targetScore);
      expect(state.targetScore).toBe(playerCount === 3 ? THREE_PLAYER_TARGET_SCORE : TARGET_SCORE);
      for (const winnerId of state.winnerIds) {
        expect(state.players.find((p) => p.id === winnerId)?.score).toBe(top);
      }
      expect(state.round).toBeGreaterThan(3);
      // No card was duplicated or lost at the end of the game.
      const allCardIds = new Set<string>();
      let count = 0;
      for (const player of state.players) {
        for (const card of player.hand) {
          allCardIds.add(card);
          count += 1;
        }
      }
      for (const card of state.deck) {
        allCardIds.add(card);
        count += 1;
      }
      for (const card of state.discard) {
        allCardIds.add(card);
        count += 1;
      }
      for (const card of state.tableCards) {
        allCardIds.add(card.cardId);
        count += 1;
      }
      expect(count).toBe(CARDS.length);
      expect(allCardIds.size).toBe(CARDS.length);
    }
  });

  it("chooses one Echo card from hand for Seeker bots at every table size", () => {
    const rng = seededRng(3);
    const state = makeState(3, rng);
    chooseStorytellerCard(state, "p1", state.players[0].hand[0], "a tiny ship in a teacup");
    const pick = chooseBotSubmission(state, state.players[1], rng);
    expect(pick).toHaveLength(1);
    expect(state.players[1].hand).toContain(pick[0]);
    const four = makeState(4, rng);
    chooseStorytellerCard(four, "p1", four.players[0].hand[0], "a moonlit clue");
    const pick4 = chooseBotSubmission(four, four.players[1], rng);
    expect(pick4).toHaveLength(1);
    expect(four.players[1].hand).toContain(pick4[0]);
  });
});

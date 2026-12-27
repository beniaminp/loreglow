import { describe, expect, it } from "vitest";
import { buildGameView, buildTableSummary, type GameRecord } from "../src/game/views";
import {
  addHumanPlayer,
  beginVoting,
  castVote,
  chooseStorytellerCard,
  createWaitingState,
  startGame,
  submitCards,
  type GameState,
} from "../src/game/engine";
import { seededRng } from "./helpers";

function recordFor(state: GameState, id = 1): GameRecord {
  return {
    id,
    name: "Test Table",
    maxPlayers: state.maxPlayers,
    isPublic: true,
    status: state.phase === "waiting" ? "waiting" : state.phase === "finished" ? "finished" : "playing",
    createdByUserId: 1,
    createdAt: state.createdAt,
    updatedAt: Date.now(),
    state,
  };
}

function makeGame(count: number): GameState {
  const state = createWaitingState(6, 1000);
  for (let i = 0; i < count; i++) addHumanPlayer(state, { userId: i + 1, name: `Player ${i + 1}`, now: 1000 });
  startGame(state, "p1", 2000, seededRng(11));
  return state;
}

describe("private game views", () => {
  it("hides hands, the storyteller's chosen card and other players' pending submissions", () => {
    const state = makeGame(4);
    const record = recordFor(state);

    const beforeClue = buildGameView(record, 2);
    expect(beforeClue.phase).toBe("storytelling");
    expect(beforeClue.clue).toBeNull();
    expect(beforeClue.tableCards).toEqual([]);
    expect(beforeClue.you.hand).toEqual(state.players[1].hand);
    expect(beforeClue.players.find((p) => p.id === "p2")?.handCount).toBe(6);
    expect(beforeClue.you.canAct).toBe(false);
    // No other player's hand and no selected storyteller card in the serialized view.
    const serialized = JSON.stringify(beforeClue);
    expect(serialized).not.toContain("storytellerCardId");
    expect(serialized).not.toContain('"deck":');
    expect(serialized).not.toContain('"discard":');
    expect(beforeClue.you.hand).toEqual(state.players[1].hand);
    // Other players' hands must never leak into a private view.
    for (const player of state.players.filter((p) => p.id !== "p2")) {
      for (const card of player.hand) {
        expect(serialized).not.toContain(card);
      }
    }

    const p1 = state.players[0];
    const chosen = p1.hand[0];
    chooseStorytellerCard(state, "p1", chosen, "a moonlit secret");
    const hostView = buildGameView(record, 1);
    expect(hostView.you.canAct).toBe(false);
    expect(hostView.you.submitted).toEqual([chosen]);
    expect(hostView.tableCards).toEqual([]);
    expect(hostView.clue).toBe("a moonlit secret");

    const p2View = buildGameView(record, 2);
    expect(p2View.you.canAct).toBe(true);
    expect(p2View.players.find((p) => p.id === "p1")?.hasSubmitted).toBe(true);
    expect(p2View.tableCards).toEqual([]);
    const submittingJson = JSON.stringify(p2View);
    expect(submittingJson).not.toContain("storytellerCardId");
    expect(submittingJson).not.toContain(chosen);

    const p2Card = state.players[1].hand[0];
    const p3Card = state.players[2].hand[0];
    submitCards(state, "p2", [p2Card]);
    const p3View = buildGameView(record, 3);
    expect(p3View.players.find((p) => p.id === "p2")?.hasSubmitted).toBe(true);
    expect(p3View.players.find((p) => p.id === "p3")?.hasSubmitted).toBe(false);
    expect(p3View.tableCards).toEqual([]);
    // The identity of p2's submitted card is not leaked before the reveal.
    expect(JSON.stringify(p3View)).not.toContain(p2Card);
  });

  it("keeps owners and votes secret during voting, while marking the viewer's own cards", () => {
    const state = makeGame(4);
    const record = recordFor(state);
    chooseStorytellerCard(state, "p1", state.players[0].hand[0], "a paper boat");
    const p2Card = state.players[1].hand[0];
    const p3Card = state.players[2].hand[0];
    const p4Card = state.players[3].hand[0];
    submitCards(state, "p2", [p2Card]);
    submitCards(state, "p3", [p3Card]);
    submitCards(state, "p4", [p4Card]);
    expect(state.phase).toBe("weaving");
    // During the Weave beat nobody — not even the owners — is shown ownership.
    const weavingView = buildGameView(record, 2);
    expect(weavingView.phase).toBe("weaving");
    expect(weavingView.tableCards).toHaveLength(4);
    expect(weavingView.tableCards.every((card) => card.ownerId === null && card.isOwn === false)).toBe(true);
    expect(weavingView.you.canAct).toBe(false);
    expect(weavingView.roundResult).toBeNull();
    expect(weavingView.deckTheme).toBe("all");
    beginVoting(state);
    expect(state.phase).toBe("voting");
    const storyCard = state.tableCards.find((c) => c.ownerId === "p1")!.cardId;

    const p2View = buildGameView(record, 2);
    expect(p2View.tableCards).toHaveLength(4);
    for (const card of p2View.tableCards) {
      expect(card.ownerId).toBeNull();
      expect(card.voterIds).toEqual([]);
      expect(card.isStorytellerCard).toBe(false);
    }
    expect(p2View.tableCards.filter((c) => c.isOwn).map((c) => c.cardId)).toEqual([p2Card]);
    expect(p2View.you.canAct).toBe(true);
    expect(p2View.you.voteFor).toBeNull();
    expect(p2View.players.every((p) => !p.hasVoted)).toBe(true);
    expect(JSON.stringify(p2View)).not.toContain('"ownerId":"p1"');
    expect(JSON.stringify(p2View)).not.toContain('"ownerId":"p2"');
    expect(JSON.stringify(p2View)).not.toContain("storytellerCardId");

    const storyView = buildGameView(record, 1);
    expect(storyView.you.canAct).toBe(false);
    expect(storyView.tableCards.map((c) => c.ownerId)).toEqual([null, null, null, null]);

    castVote(state, "p2", storyCard, 3000);
    // p2 knows their own vote, but p3 cannot see it yet.
    expect(buildGameView(record, 2).you.voteFor).toBe(storyCard);
    expect(buildGameView(record, 2).you.canAct).toBe(false);
    const p3View = buildGameView(record, 3);
    expect(p3View.you.voteFor).toBeNull();
    expect(p3View.players.find((p) => p.id === "p2")?.hasVoted).toBe(true);
    expect(JSON.stringify(p3View)).not.toContain(`"voteFor":"${storyCard}"`);

    castVote(state, "p3", state.tableCards.find((c) => c.ownerId === "p4")!.cardId, 3000);
    expect(state.phase).toBe("voting");
    expect(buildGameView(record, 4).tableCards.every((c) => c.ownerId === null)).toBe(true);

    castVote(state, "p4", state.tableCards.find((c) => c.ownerId === "p3")!.cardId, 3000);
    expect(state.phase).toBe("reveal");

    const revealed = buildGameView(record, 2);
    expect(revealed.roundResult).not.toBeNull();
    expect(revealed.you.canAct).toBe(false);
    expect(revealed.tableCards.every((c) => c.ownerId !== null)).toBe(true);
    expect(revealed.tableCards.filter((c) => c.isStorytellerCard).map((c) => c.cardId)).toEqual([storyCard]);
    expect(revealed.tableCards.find((c) => c.cardId === storyCard)?.voterIds).toEqual(["p2"]);
    const revealedP2Card = revealed.tableCards.find((c) => c.ownerId === "p2");
    expect(revealedP2Card?.isOwn).toBe(true);
    expect(revealed.roundResult?.correctPlayerIds).toEqual(["p2"]);
    expect(revealed.roundResult?.points.p3).toBe(1);
    expect(revealed.roundHistory).toHaveLength(1);
    expect(revealed.roundHistory[0]).toMatchObject({ round: 1, clue: "a paper boat", correctCount: 1, voterCount: 3 });
  });

  it("uses three cards and single Echo cards in a three-player game", () => {
    const state = makeGame(3);
    const record = recordFor(state);
    chooseStorytellerCard(state, "p1", state.players[0].hand[0], "a tiny storm");
    const p2 = state.players[1];
    const p3 = state.players[2];
    submitCards(state, "p2", [p2.hand[0]]);
    submitCards(state, "p3", [p3.hand[0]]);
    expect(state.phase).toBe("weaving");
    beginVoting(state);

    const view = buildGameView(record, 2);
    expect(view.tableCards).toHaveLength(3);
    expect(view.tableCards.filter((c) => c.isOwn)).toHaveLength(1);
    expect(view.you.canAct).toBe(true);
    expect(view.tableCards.every((c) => c.ownerId === null)).toBe(true);
    expect(view.players.find((p) => p.id === "p2")?.hasSubmitted).toBe(true);
    expect(view.targetScore).toBe(15);
    expect(view.deckTheme).toBe("all");
  });
});

describe("table summaries and waiting room views", () => {
  it("summarizes waiting tables and flags membership", () => {
    const state = createWaitingState(4, 500);
    addHumanPlayer(state, { userId: 1, name: "Ada", now: 500 });
    addHumanPlayer(state, { userId: 2, name: "Bo", now: 500 });
    const record = recordFor(state);
    const forBo = buildTableSummary(record, 2);
    expect(forBo.status).toBe("waiting");
    expect(forBo.playerCount).toBe(2);
    expect(forBo.hostName).toBe("Ada");
    expect(forBo.isMember).toBe(true);
    expect(forBo.players.map((p) => p.name)).toEqual(["Ada", "Bo"]);
    expect(buildTableSummary(record, 3).isMember).toBe(false);
    expect(buildTableSummary(record, null).isMember).toBe(false);
  });
});

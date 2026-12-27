import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { Store } from "../src/db";
import { GameManager, type ManagerOptions } from "../src/manager";
import type { GameView, HistoryResponse, LobbyPayload, TableSummary } from "../../shared/types";
import { sleep, waitFor } from "./helpers";
import { cardsForDeck } from "../../shared/cards";

interface TestContext {
  store: Store;
  manager: GameManager;
  app: ReturnType<typeof createApp>;
}

const contexts: TestContext[] = [];

afterEach(() => {
  for (const context of contexts.splice(0)) {
    context.manager.shutdown();
    context.store.close();
  }
});

function makeContext(options: ManagerOptions = {}): TestContext {
  const store = new Store(":memory:");
  const manager = new GameManager(store, {
    botDelayMs: [2, 6],
    autoAdvanceExtraMs: 3,
    revealDurationMs: 15,
    weaveDurationMs: 12,
    disconnectGraceMs: 35,
    ...options,
  });
  manager.init();
  const app = createApp({ store, manager });
  const context = { store, manager, app };
  contexts.push(context);
  return context;
}

async function signup(
  app: TestContext["app"],
  username: string,
  displayName: string,
  password = "password123",
) {
  const agent = request.agent(app);
  const response = await agent.post("/api/auth/register").send({ username, displayName, password });
  expect(response.status).toBe(201);
  return { agent, user: response.body.user as { id: number; username: string; displayName: string } };
}

describe("authentication API", () => {
  it("registers, logs in, logs out and validates input", async () => {
    const { app } = makeContext();

    const bad = await request(app)
      .post("/api/auth/register")
      .send({ username: "x", displayName: "A", password: "short" });
    expect(bad.status).toBe(400);
    expect(bad.body.code).toBe("VALIDATION");

    const alice = await signup(app, "Alice_1", "Alice Wonder");
    expect(alice.user.username).toBe("alice_1");
    expect(alice.user.displayName).toBe("Alice Wonder");
    expect(JSON.stringify(alice.user)).not.toContain("password");

    const me = await alice.agent.get("/api/auth/me");
    expect(me.status).toBe(200);
    expect(me.body.user.id).toBe(alice.user.id);

    const duplicate = await request(app)
      .post("/api/auth/register")
      .send({ username: "alice_1", displayName: "Another Alice", password: "password123" });
    expect(duplicate.status).toBe(409);
    expect(duplicate.body.code).toBe("USERNAME_TAKEN");

    const wrong = await request(app)
      .post("/api/auth/login")
      .send({ username: "alice_1", password: "not-the-password" });
    expect(wrong.status).toBe(401);
    expect(wrong.body.code).toBe("INVALID_CREDENTIALS");

    const loginAgent = request.agent(app);
    const login = await loginAgent.post("/api/auth/login").send({ username: "ALICE_1", password: "password123" });
    expect(login.status).toBe(200);
    expect(login.body.user.id).toBe(alice.user.id);
    expect((await loginAgent.get("/api/auth/me")).status).toBe(200);

    const logout = await loginAgent.post("/api/auth/logout");
    expect(logout.status).toBe(204);
    expect((await loginAgent.get("/api/auth/me")).status).toBe(401);

    // The other session (agent) stays valid after one session logs out.
    expect((await alice.agent.get("/api/auth/me")).status).toBe(200);

    expect((await request(app).get("/api/tables")).status).toBe(401);
    expect((await request(app).get("/api/history")).status).toBe(401);
  });
});

describe("tables, lobby and membership", () => {
  it("lists public tables, hides private ones, joins, adds bots and starts", async () => {
    const { app, manager } = makeContext();
    const ada = await signup(app, "ada", "Ada Lovelace");
    const bo = await signup(app, "bo_chen", "Bo Chen");
    const cy = await signup(app, "cy_price", "Cy Price");
    const di = await signup(app, "di_ross", "Di Ross");

    const invalid = await ada.agent.post("/api/tables").send({ name: "x", maxPlayers: 9, isPublic: true });
    expect(invalid.status).toBe(400);

    const created = await ada.agent
      .post("/api/tables")
      .send({ name: "Friday Night", maxPlayers: 4, isPublic: true });
    expect(created.status).toBe(201);
    const gameId = created.body.gameId as number;
    expect(created.body.table.isMember).toBe(true);

    const adaLobby = (await ada.agent.get("/api/tables")).body as LobbyPayload;
    expect(adaLobby.activeTableId).toBe(gameId);
    expect(adaLobby.tables).toHaveLength(1);
    expect(adaLobby.tables[0].name).toBe("Friday Night");

    const boLobby = (await bo.agent.get("/api/tables")).body as LobbyPayload;
    expect(boLobby.tables[0].isMember).toBe(false);

    // A private table is not listed but can be fetched by link.
    const privateRes = await bo.agent
      .post("/api/tables")
      .send({ name: "Secret Garden", maxPlayers: 3, isPublic: false });
    expect(privateRes.status).toBe(201);
    const privateId = privateRes.body.gameId as number;
    const adaLobbyWithPrivate = (await ada.agent.get("/api/tables")).body as LobbyPayload;
    expect(adaLobbyWithPrivate.tables.map((t) => t.id)).not.toContain(privateId);
    expect((await ada.agent.get(`/api/tables/${privateId}`)).body.table.name).toBe("Secret Garden");
    expect((await ada.agent.get("/api/tables/99999")).status).toBe(404);

    // Bo joins Ada's table. Joining auto-leaves Bo's own waiting room, which closes.
    const join = await bo.agent.post(`/api/tables/${gameId}/join`);
    expect(join.status).toBe(200);
    expect(join.body.gameId).toBe(gameId);
    expect((await bo.agent.get(`/api/tables/${privateId}`)).status).toBe(404);

    // Idempotent re-join while still in the waiting room.
    expect((await bo.agent.post(`/api/tables/${gameId}/join`)).status).toBe(200);

    expect((await cy.agent.post(`/api/tables/${gameId}/join`)).status).toBe(200);

    // Only the host can add bots or start.
    expect((await cy.agent.post(`/api/tables/${gameId}/bots`)).status).toBe(403);
    expect((await cy.agent.post(`/api/tables/${gameId}/start`)).body.code).toBe("HOST_ONLY");
    expect((await di.agent.post(`/api/tables/${gameId}/start`)).status).toBe(403);

    const botRes = await ada.agent.post(`/api/tables/${gameId}/bots`);
    expect(botRes.status).toBe(201);
    const fullRes = await ada.agent.post(`/api/tables/${gameId}/bots`);
    expect(fullRes.status).toBe(409);
    expect(fullRes.body.code).toBe("TABLE_FULL");

    // Table is full: Di cannot join.
    const fullJoin = await di.agent.post(`/api/tables/${gameId}/join`);
    expect(fullJoin.status).toBe(409);
    expect(fullJoin.body.code).toBe("TABLE_FULL");

    // Host removes the bot and adds it back.
    const waitingView = manager.getGameView(ada.user.id, gameId);
    const bot = waitingView.players.find((p) => p.isBot)!;
    expect((await cy.agent.delete(`/api/tables/${gameId}/bots/${bot.id}`)).status).toBe(403);
    expect((await ada.agent.delete(`/api/tables/${gameId}/bots/${bot.id}`)).status).toBe(200);
    expect((await ada.agent.post(`/api/tables/${gameId}/bots`)).status).toBe(201);

    const lobbyBeforeStart = (await ada.agent.get("/api/tables")).body as LobbyPayload;
    const summary = lobbyBeforeStart.tables.find((t) => t.id === gameId) as TableSummary;
    expect(summary.status).toBe("waiting");
    expect(summary.playerCount).toBe(4);
    expect(summary.hostName).toBe("Ada Lovelace");
    expect(summary.players.filter((p) => p.isBot)).toHaveLength(1);

    const start = await ada.agent.post(`/api/tables/${gameId}/start`);
    expect(start.status).toBe(200);
    expect((await ada.agent.post(`/api/tables/${gameId}/start`)).status).toBe(409);

    const adaView = (await ada.agent.get(`/api/tables/${gameId}/game`)).body.game as GameView;
    expect(adaView.phase).toBe("storytelling");
    expect(adaView.you.isStoryteller).toBe(true);
    expect(adaView.you.hand).toHaveLength(6);
    const boView = (await bo.agent.get(`/api/tables/${gameId}/game`)).body.game as GameView;
    expect(boView.you.isStoryteller).toBe(false);
    expect(boView.you.hand).toHaveLength(6);
    expect(boView.you.hand).not.toEqual(adaView.you.hand);
    expect((await di.agent.get(`/api/tables/${gameId}/game`)).status).toBe(403);
    expect((await di.agent.post(`/api/tables/${gameId}/join`)).body.code).toBe("GAME_IN_PROGRESS");

    const lobbyPlaying = (await ada.agent.get("/api/tables")).body as LobbyPayload;
    expect(lobbyPlaying.tables.find((t) => t.id === gameId)?.status).toBe("playing");

    // Starting or joining anything else while playing is blocked with a pointer to the active table.
    const secondTable = await ada.agent.post("/api/tables").send({ name: "Another", maxPlayers: 4, isPublic: true });
    expect(secondTable.status).toBe(409);
    expect(secondTable.body.code).toBe("IN_ACTIVE_GAME");
    expect(secondTable.body.gameId).toBe(gameId);

    // Cy leaves the active game: a computer takes over, and Cy may open a new table.
    const leave = await cy.agent.post(`/api/tables/${gameId}/leave`);
    expect(leave.status).toBe(200);
    const afterLeave = manager.getGameView(ada.user.id, gameId);
    const cyPlayer = afterLeave.players.find((p) => p.name === "Cy Price")!;
    expect(cyPlayer.autoPilot).toBe(true);
    expect(cyPlayer.abandoned).toBe(true);
    const cyOldView = (await cy.agent.get(`/api/tables/${gameId}/game`)).body.game as GameView;
    expect(cyOldView.you.autoPilot).toBe(true);
    const newTable = await cy.agent.post("/api/tables").send({ name: "Cy's Return", maxPlayers: 3, isPublic: true });
    expect(newTable.status).toBe(201);
    expect((await cy.agent.get("/api/tables")).body.activeTableId).toBe(newTable.body.gameId);
  });

  it("names computer players without reusing a human player's name", async () => {
    const { app, manager } = makeContext();
    const host = await signup(app, "mira_host", "Mira Vale");
    const created = await host.agent
      .post("/api/tables")
      .send({ name: "No Clones", maxPlayers: 4, isPublic: true });
    const gameId = created.body.gameId as number;
    await host.agent.post(`/api/tables/${gameId}/bots`);
    await host.agent.post(`/api/tables/${gameId}/bots`);
    const names = manager.getGameView(host.user.id, gameId).players.map((p) => p.name.toLowerCase());
    expect(names[0]).toBe("mira vale");
    expect(names[1]).not.toBe("mira");
    expect(new Set(names).size).toBe(3);
  });

  it("transfers host when the host leaves a waiting room", async () => {
    const { app, manager } = makeContext();
    const ada = await signup(app, "ada", "Ada Lovelace");
    const bo = await signup(app, "bo_chen", "Bo Chen");
    const created = await ada.agent.post("/api/tables").send({ name: "Host Swap", maxPlayers: 4, isPublic: true });
    const gameId = created.body.gameId as number;
    await bo.agent.post(`/api/tables/${gameId}/join`);
    expect((await ada.agent.post(`/api/tables/${gameId}/leave`)).status).toBe(200);
    const view = manager.getGameView(bo.user.id, gameId);
    expect(view.you.isHost).toBe(true);
    expect(view.players).toHaveLength(1);
    expect((await ada.agent.get(`/api/tables/${gameId}`)).status).toBe(200);
  });
});

describe("full game with computer players and history", () => {
  it("plays a complete game to 25 points and records history for the host", async () => {
    const { app, manager } = makeContext();
    const host = await signup(app, "hana", "Hana Storyteller");
    const created = await host.agent
      .post("/api/tables")
      .send({ name: "Bots Night", maxPlayers: 4, isPublic: true });
    const gameId = created.body.gameId as number;
    for (let i = 0; i < 3; i++) {
      expect((await host.agent.post(`/api/tables/${gameId}/bots`)).status).toBe(201);
    }
    expect((await host.agent.post(`/api/tables/${gameId}/start`)).status).toBe(200);

    const deadline = Date.now() + 12_000;
    let finalView: GameView | null = null;
    let guard = 0;
    while (Date.now() < deadline) {
      guard += 1;
      const view = manager.getGameView(host.user.id, gameId);
      if (view.phase === "finished") {
        finalView = view;
        break;
      }
      if (view.you.canAct) {
        if (view.phase === "storytelling") {
          manager.chooseStoryteller(host.user.id, gameId, view.you.hand[0], `A moonlit clue for round ${view.round}`);
        } else if (view.phase === "submitting") {
          manager.submitCards(host.user.id, gameId, view.you.hand.slice(0, view.requiredSubmissions));
        } else if (view.phase === "voting") {
          const target = view.tableCards.find((card) => !card.isOwn);
          expect(target).toBeDefined();
          manager.castVote(host.user.id, gameId, target!.cardId);
        }
      }
      await sleep(6);
    }
    expect(finalView, "game should finish before the timeout").not.toBeNull();
    expect(guard).toBeLessThan(10_000);
    expect(finalView!.winnerIds.length).toBeGreaterThanOrEqual(1);
    expect(Math.max(...finalView!.players.map((p) => p.score))).toBeGreaterThanOrEqual(25);
    expect(finalView!.players.filter((p) => p.isBot)).toHaveLength(3);
    expect(finalView!.you.canAct).toBe(false);

    const historyRes = await host.agent.get("/api/history");
    expect(historyRes.status).toBe(200);
    const history = historyRes.body as HistoryResponse;
    expect(history.games).toHaveLength(1);
    const game = history.games[0];
    expect(game.id).toBe(gameId);
    expect(game.name).toBe("Bots Night");
    expect(game.targetScore).toBe(25);
    expect(game.playerCount).toBe(4);
    expect(game.rounds).toBe(finalView!.round);
    expect(game.players).toHaveLength(4);
    expect(game.players.filter((p) => p.isBot)).toHaveLength(3);
    expect(game.roundDetails).toHaveLength(game.rounds);
    expect(game.roundDetails[0].clue).toContain("moonlit clue for round 1");
    expect(game.roundDetails.at(-1)?.round).toBe(game.rounds);
    expect(game.roundDetails.every((entry) => entry.correctCount >= 0 && entry.voterCount === 3)).toBe(true);
    const me = finalView!.players.find((p) => p.isYou)!;
    expect(game.myScore).toBe(me.score);
    expect(game.won).toBe(finalView!.winnerIds.includes(me.id));
    expect(game.abandoned).toBe(false);
    expect(history.stats.gamesPlayed).toBe(1);
    expect(history.stats.wins).toBe(game.won ? 1 : 0);
    expect(history.stats.bestScore).toBe(me.score);

    // Finished games no longer count as an active table.
    const lobby = (await host.agent.get("/api/tables")).body as LobbyPayload;
    expect(lobby.activeTableId).toBeNull();
    expect(lobby.tables.find((t) => t.id === gameId)).toBeUndefined();

    // Finished game views remain accessible to their participants.
    const finishedView = (await host.agent.get(`/api/tables/${gameId}/game`)).body.game as GameView;
    expect(finishedView.phase).toBe("finished");
    expect(finishedView.roundResult).not.toBeNull();
    expect((await host.agent.post(`/api/tables/${gameId}/leave`)).status).toBe(409);
  });

  it("returns an empty history for new accounts", async () => {
    const { app } = makeContext();
    const newbie = await signup(app, "newbie", "New Player");
    const res = await newbie.agent.get("/api/history");
    expect(res.status).toBe(200);
    expect(res.body.games).toEqual([]);
    expect(res.body.stats).toMatchObject({
      gamesPlayed: 0,
      wins: 0,
      winRate: 0,
      bestScore: 0,
      averageScore: 0,
    });
  });
});

async function driveGameToFinish(
  manager: GameManager,
  gameId: number,
  userIds: number[],
  clueBase = "A moonlit clue",
): Promise<GameView[]> {
  const deadline = Date.now() + 15_000;
  let guard = 0;
  while (Date.now() < deadline) {
    guard += 1;
    const views = userIds.map((userId) => manager.getGameView(userId, gameId));
    if (views[0].phase === "finished") return views;
    const actorIndex = views.findIndex((view) => view.you.canAct);
    if (actorIndex >= 0) {
      const owner = views[actorIndex];
      const actingUser = userIds[actorIndex];
      if (owner.phase === "storytelling") {
        manager.chooseStoryteller(actingUser, gameId, owner.you.hand[0], `${clueBase} for round ${owner.round}`);
      } else if (owner.phase === "submitting") {
        manager.submitCards(actingUser, gameId, owner.you.hand.slice(0, owner.requiredSubmissions));
      } else if (owner.phase === "voting") {
        const target = owner.tableCards.find((card) => !card.isOwn);
        expect(target).toBeDefined();
        manager.castVote(actingUser, gameId, target!.cardId);
      }
    }
    await sleep(6);
  }
  throw new Error("Game did not finish before the test deadline");
}

describe("quick play, rematch and reactions support", () => {
  it("quick play starts a 4-player game against three computers and blocks a second active game", async () => {
    const { app, manager } = makeContext();
    const host = await signup(app, "quick_quinn", "Quick Quinn");
    // An abandoned waiting room should be cleaned up automatically.
    const waiting = await host.agent
      .post("/api/tables")
      .send({ name: "Old Waiting Room", maxPlayers: 4, isPublic: true });
    expect(waiting.status).toBe(201);

    const quick = await host.agent.post("/api/tables/quick");
    expect(quick.status).toBe(201);
    const gameId = quick.body.gameId as number;
    expect((await host.agent.get(`/api/tables/${waiting.body.gameId}`)).status).toBe(404);

    const view = manager.getGameView(host.user.id, gameId);
    expect(view.phase).toBe("storytelling");
    expect(view.name).toBe("Quick's Quick Story");
    expect(view.players).toHaveLength(4);
    expect(view.players.filter((p) => p.isBot)).toHaveLength(3);
    expect(view.you.isHost).toBe(true);
    expect(view.you.isStoryteller).toBe(true);
    expect(view.players.every((p) => p.name.toLowerCase() !== "quick")).toBe(true);

    const blocked = await host.agent.post("/api/tables/quick");
    expect(blocked.status).toBe(409);
    expect(blocked.body.code).toBe("IN_ACTIVE_GAME");
    expect(blocked.body.gameId).toBe(gameId);

    const finalViews = await driveGameToFinish(manager, gameId, [host.user.id], "Quick clue");
    expect(finalViews[0].phase).toBe("finished");
  });

  it("lets only the host rematch, re-seats humans and bots, and keeps the old game in history", async () => {
    const { app, manager } = makeContext();
    const host = await signup(app, "rematch_host", "Remy Host");
    const guest = await signup(app, "rematch_guest", "Gale Guest");
    const created = await host.agent
      .post("/api/tables")
      .send({ name: "Rematch Rally", maxPlayers: 4, isPublic: true });
    const gameId = created.body.gameId as number;
    await guest.agent.post(`/api/tables/${gameId}/join`);
    await host.agent.post(`/api/tables/${gameId}/bots`);
    await host.agent.post(`/api/tables/${gameId}/start`);

    // A rematch cannot be requested while the game is still being played.
    const tooEarly = await host.agent.post(`/api/tables/${gameId}/rematch`);
    expect(tooEarly.status).toBe(409);
    expect(tooEarly.body.code).toBe("NOT_FINISHED");

    const finalViews = await driveGameToFinish(manager, gameId, [host.user.id, guest.user.id], "Rematch clue");
    expect(finalViews[0].phase).toBe("finished");
    expect(finalViews[1].phase).toBe("finished");

    // Only the host may call rematch.
    const guestAttempt = await guest.agent.post(`/api/tables/${gameId}/rematch`);
    expect(guestAttempt.status).toBe(403);
    expect(guestAttempt.body.code).toBe("HOST_ONLY");

    let rematchEvents: unknown[] = [];
    manager.setHooks({
      onRematch: (payload) => {
        rematchEvents.push(payload);
      },
    });

    const rematch = await host.agent.post(`/api/tables/${gameId}/rematch`);
    expect(rematch.status).toBe(201);
    const rematchId = rematch.body.gameId as number;
    expect(rematchId).not.toBe(gameId);
    expect(rematchEvents).toHaveLength(1);
    expect(rematchEvents[0]).toMatchObject({ oldGameId: gameId, newGameId: rematchId, byPlayerId: "p1" });

    const hostView = manager.getGameView(host.user.id, rematchId);
    const guestView = manager.getGameView(guest.user.id, rematchId);
    expect(hostView.phase).toBe("waiting");
    expect(hostView.name).toBe("Rematch Rally · Rematch");
    expect(hostView.you.isHost).toBe(true);
    expect(guestView.you.isHost).toBe(false);
    expect(hostView.players).toHaveLength(3);
    expect(hostView.players.filter((p) => p.isBot)).toHaveLength(1);
    expect(hostView.players.map((p) => p.name).sort()).toEqual(["Gale Guest", "Mira", "Remy Host"].sort());

    // Both humans have a seat waiting for them in the new table.
    for (const player of [host, guest]) {
      const lobby = (await player.agent.get("/api/tables")).body as LobbyPayload;
      expect(lobby.activeTableId).toBe(rematchId);
    }

    // A second rematch request is blocked while the host is already seated in a live table.
    const again = await host.agent.post(`/api/tables/${gameId}/rematch`);
    expect(again.status).toBe(409);
    expect(again.body.code).toBe("IN_ACTIVE_GAME");
    expect(again.body.gameId).toBe(rematchId);

    // The old game keeps its history, and the new table can be started.
    expect((await host.agent.post(`/api/tables/${rematchId}/start`)).status).toBe(200);
    const started = manager.getGameView(host.user.id, rematchId);
    expect(started.phase).toBe("storytelling");
    const history = (await host.agent.get("/api/history")).body as HistoryResponse;
    expect(history.games).toHaveLength(1);
    expect(history.games[0].id).toBe(gameId);
  });
});

describe("themed decks", () => {
  it("creates themed tables, validates theme ids and deals only cards from the chosen collection", async () => {
    const { app, manager } = makeContext();
    const host = await signup(app, "theme_host", "Tessa Theme");
    const invalid = await host.agent
      .post("/api/tables")
      .send({ name: "Bad Theme", maxPlayers: 4, isPublic: true, theme: "nonsense" });
    expect(invalid.status).toBe(400);
    expect(invalid.body.code).toBe("VALIDATION");
    const invalidQuick = await host.agent.post("/api/tables/quick").send({ theme: "nonsense" });
    expect(invalidQuick.status).toBe(400);
    expect(invalidQuick.body.code).toBe("VALIDATION");

    const created = await host.agent
      .post("/api/tables")
      .send({ name: "Cosmic Night", maxPlayers: 4, isPublic: true, theme: "cosmos" });
    expect(created.status).toBe(201);
    const gameId = created.body.gameId as number;
    expect(created.body.table.deckTheme).toBe("cosmos");
    const lobby = (await host.agent.get("/api/tables")).body as LobbyPayload;
    expect(lobby.tables.find((t) => t.id === gameId)?.deckTheme).toBe("cosmos");

    for (let i = 0; i < 3; i++) expect((await host.agent.post(`/api/tables/${gameId}/bots`)).status).toBe(201);
    expect((await host.agent.post(`/api/tables/${gameId}/start`)).status).toBe(200);
    const view = manager.getGameView(host.user.id, gameId);
    expect(view.deckTheme).toBe("cosmos");
    const allowed = new Set(cardsForDeck("cosmos").map((card) => card.id));
    for (const card of view.you.hand) expect(allowed.has(card)).toBe(true);

    // White-box check that every bot was dealt from the same themed deck.
    const live = (manager as unknown as {
      games: Map<number, { state: { players: Array<{ hand: string[] }>; deck: string[] } }>;
    }).games.get(gameId)!;
    const dealt = [...live.state.players.flatMap((p) => p.hand), ...live.state.deck];
    expect(dealt).toHaveLength(36);
    expect(new Set(dealt).size).toBe(36);
    for (const cardId of dealt) expect(allowed.has(cardId)).toBe(true);

    // Quick play can also target a themed collection.
    const other = await signup(app, "theme_quick", "Quinn Quick");
    expect((await other.agent.post("/api/tables/quick").send({ theme: "hearth" })).status).toBe(201);
    const otherLobby = (await other.agent.get("/api/tables")).body as LobbyPayload;
    const quickId = otherLobby.activeTableId!;
    const quickView = manager.getGameView(other.user.id, quickId);
    expect(quickView.deckTheme).toBe("hearth");
    expect(quickView.players).toHaveLength(4);
    const hearthIds = new Set(cardsForDeck("hearth").map((card) => card.id));
    for (const card of quickView.you.hand) expect(hearthIds.has(card)).toBe(true);
  });

  it("preserves the chosen collection and three-player target across a rematch", async () => {
    const { app, manager } = makeContext();
    const host = await signup(app, "cosmic_rematch", "Cora Cosmos");
    const created = await host.agent
      .post("/api/tables")
      .send({ name: "Cosmic Rematch", maxPlayers: 3, isPublic: true, theme: "cosmos" });
    expect(created.status).toBe(201);
    const gameId = created.body.gameId as number;
    expect((await host.agent.post(`/api/tables/${gameId}/bots`)).status).toBe(201);
    expect((await host.agent.post(`/api/tables/${gameId}/bots`)).status).toBe(201);
    expect((await host.agent.post(`/api/tables/${gameId}/start`)).status).toBe(200);

    const started = manager.getGameView(host.user.id, gameId);
    expect(started.deckTheme).toBe("cosmos");
    expect(started.targetScore).toBe(15);
    expect(started.players).toHaveLength(3);

    const allowed = new Set(cardsForDeck("cosmos").map((card) => card.id));
    await host.agent.post(`/api/tables/${gameId}/start`).expect(409);
    const finalViews = await driveGameToFinish(manager, gameId, [host.user.id], "Cosmic clue");
    expect(finalViews[0].phase).toBe("finished");
    for (const card of finalViews[0].you.hand) expect(allowed.has(card)).toBe(true);

    const rematch = await host.agent.post(`/api/tables/${gameId}/rematch`);
    expect(rematch.status).toBe(201);
    const rematchId = rematch.body.gameId as number;
    const waiting = manager.getGameView(host.user.id, rematchId);
    expect(waiting.phase).toBe("waiting");
    expect(waiting.deckTheme).toBe("cosmos");
    expect(waiting.targetScore).toBe(15);
    expect(waiting.players).toHaveLength(3);
    expect(waiting.players.filter((p) => p.isBot)).toHaveLength(2);

    expect((await host.agent.post(`/api/tables/${rematchId}/start`)).status).toBe(200);
    const restarted = manager.getGameView(host.user.id, rematchId);
    expect(restarted.phase).toBe("storytelling");
    expect(restarted.deckTheme).toBe("cosmos");
    expect(restarted.targetScore).toBe(15);
    for (const card of restarted.you.hand) expect(allowed.has(card)).toBe(true);
  });
});

describe("disconnect autopilot", () => {
  it("hands a disconnected seat to autopilot after the grace period and returns control on reconnect", async () => {
    const { app, manager } = makeContext({ disconnectGraceMs: 40 });
    const ada = await signup(app, "ada", "Ada Lovelace");
    const bo = await signup(app, "bo_chen", "Bo Chen");
    const created = await ada.agent.post("/api/tables").send({ name: "Signal Test", maxPlayers: 4, isPublic: true });
    const gameId = created.body.gameId as number;
    await bo.agent.post(`/api/tables/${gameId}/join`);
    await ada.agent.post(`/api/tables/${gameId}/bots`);
    await ada.agent.post(`/api/tables/${gameId}/start`);

    const boId = manager.getGameView(bo.user.id, gameId).you.playerId;
    manager.onSocketSubscribed(bo.user.id, gameId);
    manager.onSocketUnsubscribed(bo.user.id, gameId);

    const offline = manager.getGameView(ada.user.id, gameId);
    expect(offline.players.find((p) => p.id === boId)?.connected).toBe(false);
    expect(offline.players.find((p) => p.id === boId)?.autoPilot).toBe(false);

    await waitFor(() => manager.getGameView(ada.user.id, gameId).players.find((p) => p.id === boId)?.autoPilot === true, 2000, 10);
    const autopilot = manager.getGameView(ada.user.id, gameId);
    expect(autopilot.players.find((p) => p.id === boId)?.autoPilot).toBe(true);
    expect(autopilot.players.find((p) => p.id === boId)?.connected).toBe(false);

    // Reconnecting immediately returns the seat to the human.
    manager.onSocketSubscribed(bo.user.id, gameId);
    const back = manager.getGameView(ada.user.id, gameId);
    expect(back.players.find((p) => p.id === boId)?.autoPilot).toBe(false);
    expect(back.players.find((p) => p.id === boId)?.connected).toBe(true);
    manager.onSocketUnsubscribed(bo.user.id, gameId);
  });
});

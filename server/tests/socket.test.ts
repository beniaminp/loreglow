import http from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { Server } from "socket.io";
import { io as ioClient, type Socket } from "socket.io-client";
import type { GameView, LobbyPayload } from "../../shared/types";
import type { ReactionEvent, RematchEvent } from "../../shared/reactions";
import { createApp } from "../src/app";
import { Store } from "../src/db";
import { GameManager, type ManagerOptions } from "../src/manager";
import { broadcastGame, broadcastLobby, broadcastRematch, setupSockets } from "../src/sockets";
import { waitFor } from "./helpers";

interface SocketTestContext {
  baseUrl: string;
  manager: GameManager;
  io: Server;
  sockets: Socket[];
}

const cleanups: Array<() => Promise<void> | void> = [];

afterEach(async () => {
  for (const cleanup of cleanups.splice(0).reverse()) {
    await cleanup();
  }
});

async function createSocketContext(options: ManagerOptions = {}): Promise<SocketTestContext> {
  const store = new Store(":memory:");
  const manager = new GameManager(store, {
    botDelayMs: [4, 10],
    autoAdvanceExtraMs: 3,
    revealDurationMs: 30,
    weaveDurationMs: 25,
    disconnectGraceMs: 40,
    ...options,
  });
  const app = createApp({ store, manager });
  const httpServer = http.createServer(app);
  const io = new Server(httpServer);

  manager.setHooks({
    onGameChanged: (gameId) => {
      void broadcastGame(io, manager, gameId);
    },
    onLobbyChanged: () => {
      void broadcastLobby(io, manager);
    },
  });
  manager.init();
  setupSockets(io, store, manager);

  await new Promise<void>((resolve) => httpServer.listen(0, "127.0.0.1", resolve));
  const port = (httpServer.address() as AddressInfo).port;
  const sockets: Socket[] = [];

  cleanups.push(async () => {
    for (const socket of sockets) socket.disconnect();
    manager.shutdown();
    await new Promise<void>((resolve) => io.close(() => resolve()));
    if (httpServer.listening) {
      await new Promise<void>((resolve) => httpServer.close(() => resolve()));
    }
    store.close();
  });

  return { baseUrl: `http://127.0.0.1:${port}`, manager, io, sockets };
}

function connectSocket(baseUrl: string, cookie: string): Promise<Socket> {
  return new Promise((resolve, reject) => {
    const socket = ioClient(baseUrl, {
      extraHeaders: { Cookie: cookie },
      transports: ["websocket"],
      reconnection: false,
      forceNew: true,
      timeout: 3000,
    });
    const timer = setTimeout(() => reject(new Error("socket connect timeout")), 3500);
    socket.once("connect", () => {
      clearTimeout(timer);
      resolve(socket);
    });
    socket.once("connect_error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
  });
}

type Ack = { ok: boolean; error?: string; code?: string };

function emitAck(socket: Socket, event: string, ...args: unknown[]): Promise<Ack> {
  return new Promise((resolve) => {
    socket.emit(event, ...args, (ack: Ack) => resolve(ack));
  });
}

function trackStates(socket: Socket, gameId: number) {
  let latest: GameView | null = null;
  socket.on("game:state", (view: GameView) => {
    if (view.gameId === gameId) latest = view;
  });
  return () => latest as GameView | null;
}

function trackLobby(socket: Socket) {
  let latest: LobbyPayload | null = null;
  socket.on("lobby:update", (payload: LobbyPayload) => {
    latest = payload;
  });
  return () => latest as LobbyPayload | null;
}

describe("Socket.IO realtime game", () => {
  it("rejects unauthenticated sockets", async () => {
    const server = await createSocketContext();
    const error = await new Promise<Error>((resolve) => {
      const socket = ioClient(server.baseUrl, {
        transports: ["websocket"],
        reconnection: false,
        forceNew: true,
        timeout: 2500,
      });
      socket.once("connect_error", (err) => {
        socket.disconnect();
        resolve(err);
      });
      socket.once("connect", () => {
        socket.disconnect();
        resolve(new Error("unexpectedly connected"));
      });
    });
    expect(error.message).toMatch(/unauthorized/i);
  });

  it("plays through clue, submission, secret vote and reveal over sockets", async () => {
    const server = await createSocketContext();
    // Use the HTTP API on the same server for account and table setup.
    const register = async (username: string, displayName: string) => {
      const response = await fetch(`${server.baseUrl}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, displayName, password: "password123" }),
      });
      expect(response.status).toBe(201);
      const cookie = (response.headers.get("set-cookie") ?? "").split(";")[0];
      const body = (await response.json()) as { user: { id: number; username: string; displayName: string } };
      return { cookie, user: body.user };
    };
    const apiPost = async (path: string, cookie: string, body?: unknown) => {
      const response = await fetch(`${server.baseUrl}/api${path}`, {
        method: "POST",
        headers: {
          Cookie: cookie,
          ...(body ? { "Content-Type": "application/json" } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      });
      return { status: response.status, body: (await response.json()) as Record<string, unknown> };
    };

    const ada = await register("ada_s", "Ada Lovelace");
    const bo = await register("bo_s", "Bo Chen");
    const adaSocket = await connectSocket(server.baseUrl, ada.cookie);
    const boSocket = await connectSocket(server.baseUrl, bo.cookie);
    server.sockets.push(adaSocket, boSocket);

    const lobbyA = trackLobby(adaSocket);
    const lobbyB = trackLobby(boSocket);
    expect((await emitAck(adaSocket, "lobby:subscribe")).ok).toBe(true);
    expect((await emitAck(boSocket, "lobby:subscribe")).ok).toBe(true);
    await waitFor(() => lobbyA() !== null && lobbyB() !== null);

    const created = await apiPost("/tables", ada.cookie, {
      name: "Socket Soirée",
      maxPlayers: 4,
      isPublic: true,
    });
    expect(created.status).toBe(201);
    const gameId = created.body.gameId as number;
    await waitFor(() => lobbyB()?.tables.some((t) => t.id === gameId) === true);

    expect((await apiPost(`/tables/${gameId}/join`, bo.cookie)).status).toBe(200);
    expect((await apiPost(`/tables/${gameId}/bots`, ada.cookie)).status).toBe(201);
    expect((await apiPost(`/tables/${gameId}/bots`, ada.cookie)).status).toBe(201);
    await waitFor(() => lobbyB()?.tables.find((t) => t.id === gameId)?.playerCount === 4);

    // Non-members cannot subscribe to a game room.
    expect((await emitAck(boSocket, "game:subscribe", { gameId: 99999 })).ok).toBe(false);

    const stateA = trackStates(adaSocket, gameId);
    const stateB = trackStates(boSocket, gameId);
    expect((await emitAck(adaSocket, "game:subscribe", { gameId })).ok).toBe(true);
    expect((await emitAck(boSocket, "game:subscribe", { gameId })).ok).toBe(true);
    await waitFor(() => stateA()?.phase === "waiting" && stateB()?.phase === "waiting");
    expect(stateA()?.you.isHost).toBe(true);
    expect(stateB()?.you.isHost).toBe(false);
    expect(stateB()?.players.every((p) => p.connected)).toBe(true);
    expect(lobbyA()?.tables.find((t) => t.id === gameId)?.isMember).toBe(true);

    expect((await apiPost(`/tables/${gameId}/start`, bo.cookie)).status).toBe(403);
    expect((await apiPost(`/tables/${gameId}/start`, ada.cookie)).status).toBe(200);
    await waitFor(() => stateA()?.phase === "storytelling" && stateB()?.phase === "storytelling");
    expect(stateA()?.you.isStoryteller).toBe(true);
    expect(stateA()?.you.canAct).toBe(true);
    expect(stateB()?.you.isStoryteller).toBe(false);
    expect(stateB()?.you.canAct).toBe(false);
    expect(stateB()?.you.hand).toHaveLength(6);
    expect(stateA()?.you.hand).not.toEqual(stateB()?.you.hand);
    await waitFor(() => lobbyA()?.tables.find((t) => t.id === gameId)?.status === "playing");

    // Only the storyteller can give the clue.
    const boStateBefore = stateB()!;
    const early = await emitAck(boSocket, "game:choose-storyteller", {
      gameId,
      cardId: boStateBefore.you.hand[0],
      clue: "too soon",
    });
    expect(early.ok).toBe(false);
    expect(early.code).toBe("STORYTELLER_ONLY");

    const emptyClue = await emitAck(adaSocket, "game:choose-storyteller", {
      gameId,
      cardId: stateA()!.you.hand[0],
      clue: "   ",
    });
    expect(emptyClue.ok).toBe(false);
    expect(emptyClue.code).toBe("VALIDATION");

    const storyCard = stateA()!.you.hand[0];
    const clue = "A paper boat sails across a moonlit sea.";
    expect(
      (await emitAck(adaSocket, "game:choose-storyteller", { gameId, cardId: storyCard, clue })).ok,
    ).toBe(true);
    await waitFor(() => stateB()?.phase === "submitting" && stateB()?.clue === clue);
    expect(stateB()?.you.canAct).toBe(true);
    expect(stateB()?.tableCards).toEqual([]);
    expect(stateB()?.players.find((p) => p.isStoryteller)?.hasSubmitted).toBe(true);
    expect(stateA()?.you.canAct).toBe(false);
    expect(JSON.stringify(stateB())).not.toContain(storyCard);

    const boCard = stateB()!.you.hand[0];
    const submitOwn = await emitAck(adaSocket, "game:submit-cards", { gameId, cardIds: [stateA()!.you.hand[0]] });
    expect(submitOwn.ok).toBe(false);
    expect(submitOwn.code).toBe("STORYTELLER_CANNOT_SUBMIT");

    expect((await emitAck(boSocket, "game:submit-cards", { gameId, cardIds: [boCard] })).ok).toBe(true);
    await waitFor(() => stateB()?.phase === "voting", 3000);
    const votingB = stateB()!;
    expect(votingB.clue).toBe(clue);
    expect(votingB.tableCards).toHaveLength(4);
    expect(votingB.tableCards.every((c) => c.ownerId === null && c.voterIds.length === 0)).toBe(true);
    expect(votingB.tableCards.find((c) => c.cardId === boCard)?.isOwn).toBe(true);
    expect(votingB.you.canAct).toBe(true);
    expect(JSON.stringify(votingB)).not.toContain('"ownerId":"');
    await waitFor(() => stateA()?.phase === "voting");
    expect(stateA()?.you.canAct).toBe(false);

    // The storyteller cannot vote; the voter cannot vote for their own card.
    const storyVote = await emitAck(adaSocket, "game:vote", { gameId, cardId: boCard });
    expect(storyVote.ok).toBe(false);
    expect(storyVote.code).toBe("STORYTELLER_CANNOT_VOTE");
    const ownVote = await emitAck(boSocket, "game:vote", { gameId, cardId: boCard });
    expect(ownVote.ok).toBe(false);
    expect(ownVote.code).toBe("OWN_CARD");

    const target = votingB.tableCards.find((c) => !c.isOwn)!;
    expect((await emitAck(boSocket, "game:vote", { gameId, cardId: target.cardId })).ok).toBe(true);
    await waitFor(() => {
      const phase = stateB()?.phase;
      return phase === "reveal" || phase === "finished";
    });
    const revealedB = stateB()!;
    expect(revealedB.roundResult).not.toBeNull();
    expect(revealedB.you.canAct).toBe(false);
    expect(revealedB.tableCards.every((c) => c.ownerId !== null)).toBe(true);
    expect(revealedB.tableCards.filter((c) => c.isStorytellerCard)).toHaveLength(1);
    expect(revealedB.tableCards.find((c) => c.isStorytellerCard)?.cardId).toBe(storyCard);
    expect(JSON.stringify(revealedB.you.hand)).not.toContain(storyCard);
    expect(revealedB.players.reduce((sum, p) => sum + p.score, 0)).toBeGreaterThan(0);

    // The reveal timer advances to round 2 and the bot storyteller gives a clue.
    await waitFor(() => (stateB()?.round ?? 0) >= 2, 3000);
    const secondRound = stateB()!;
    expect(secondRound.round).toBe(2);
    expect(secondRound.winnerIds).toEqual([]);
    expect(secondRound.players.find((p) => p.isStoryteller)?.name).toBe("Bo Chen");
    expect(secondRound.players.find((p) => p.isStoryteller)?.isYou).toBe(true);

    const next = await emitAck(boSocket, "game:continue", { gameId });
    expect(next.ok).toBe(false);

    // Reactions are validated, attributed to the sender and broadcast to the whole room.
    let lastReaction: ReactionEvent | null = null;
    adaSocket.on("game:reaction", (payload: ReactionEvent) => {
      if (payload.gameId === gameId) lastReaction = payload;
    });
    const badReaction = await emitAck(boSocket, "game:react", { gameId, emoji: "<script>" });
    expect(badReaction.ok).toBe(false);
    expect(badReaction.code).toBe("INVALID_REACTION");
    // Two reactions sent back-to-back: the first lands, the second is throttled.
    const firstReactionPromise = emitAck(boSocket, "game:react", { gameId, emoji: "😮" });
    const secondReactionPromise = emitAck(boSocket, "game:react", { gameId, emoji: "🔥" });
    const [goodReaction, throttled] = await Promise.all([firstReactionPromise, secondReactionPromise]);
    expect(goodReaction.ok).toBe(true);
    expect(throttled.ok).toBe(false);
    expect(throttled.code).toBe("SLOW_DOWN");
    await waitFor(() => lastReaction?.emoji === "😮" && lastReaction.playerName === "Bo Chen");
    expect(lastReaction!.playerId).toBeTruthy();
    expect(lastReaction!.at).toBeGreaterThan(0);

    // Rematch notifications are delivered to every participant in the finished game's room.
    let rematchEvent: RematchEvent | null = null;
    adaSocket.on("game:rematch", (payload: RematchEvent) => {
      rematchEvent = payload;
    });
    broadcastRematch(server.io as unknown as Parameters<typeof broadcastRematch>[0], {
      oldGameId: gameId,
      newGameId: gameId + 100,
      byPlayerId: stateA()!.you.playerId,
      byName: "Ada Lovelace",
    });
    await waitFor(() => rematchEvent?.newGameId === gameId + 100);
    expect(rematchEvent!.oldGameId).toBe(gameId);
    expect(rematchEvent!.byName).toBe("Ada Lovelace");
  });

  it("hands a disconnected player to autopilot and restores control when they reconnect", async () => {
    const server = await createSocketContext({ disconnectGraceMs: 60 });
    const register = async (username: string, displayName: string) => {
      const response = await fetch(`${server.baseUrl}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, displayName, password: "password123" }),
      });
      expect(response.status).toBe(201);
      const cookie = (response.headers.get("set-cookie") ?? "").split(";")[0];
      return { cookie };
    };
    const apiPost = async (path: string, cookie: string, body?: unknown) => {
      const response = await fetch(`${server.baseUrl}/api${path}`, {
        method: "POST",
        headers: { Cookie: cookie, ...(body ? { "Content-Type": "application/json" } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
      return { status: response.status, body: (await response.json()) as Record<string, unknown> };
    };

    const ada = await register("ada_dc", "Ada");
    const bo = await register("bo_dc", "Bo");
    const adaSocket = await connectSocket(server.baseUrl, ada.cookie);
    const boSocket = await connectSocket(server.baseUrl, bo.cookie);
    server.sockets.push(adaSocket);

    const created = await apiPost("/tables", ada.cookie, { name: "Presence", maxPlayers: 4, isPublic: true });
    const gameId = created.body.gameId as number;
    await apiPost(`/tables/${gameId}/join`, bo.cookie);
    await apiPost(`/tables/${gameId}/bots`, ada.cookie);
    await apiPost(`/tables/${gameId}/start`, ada.cookie);

    const stateA = trackStates(adaSocket, gameId);
    const stateB = trackStates(boSocket, gameId);
    expect((await emitAck(adaSocket, "game:subscribe", { gameId })).ok).toBe(true);
    expect((await emitAck(boSocket, "game:subscribe", { gameId })).ok).toBe(true);
    // A repeated subscribe on the same socket must be idempotent and not double-count presence.
    expect((await emitAck(boSocket, "game:subscribe", { gameId })).ok).toBe(true);
    await waitFor(() => stateA()?.phase === "storytelling" && stateB()?.phase === "storytelling");
    expect(stateA()?.players.find((p) => p.name === "Bo")?.connected).toBe(true);
    expect(stateB()?.players.find((p) => p.name === "Bo")?.connected).toBe(true);

    boSocket.disconnect();
    await waitFor(() => stateA()?.players.find((p) => p.name === "Bo")?.connected === false, 2000);
    expect(stateA()?.players.find((p) => p.name === "Bo")?.autoPilot).toBe(false);
    await waitFor(() => stateA()?.players.find((p) => p.name === "Bo")?.autoPilot === true, 2000);

    const boAgain = await connectSocket(server.baseUrl, bo.cookie);
    server.sockets.push(boAgain);
    expect((await emitAck(boAgain, "game:subscribe", { gameId })).ok).toBe(true);
    await waitFor(() => stateA()?.players.find((p) => p.name === "Bo")?.autoPilot === false, 2000);
    const restored = stateA()!.players.find((p) => p.name === "Bo")!;
    expect(restored.connected).toBe(true);
    expect(restored.autoPilot).toBe(false);
  });
});

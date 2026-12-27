import { randomUUID } from "node:crypto";
import type { Server, Socket } from "socket.io";
import { z } from "zod";
import { CLUE_MAX_LENGTH } from "../../shared/cards";
import type { AuthUser, GameView } from "../../shared/types";
import { isReactionEmoji, type ReactionEvent, type RematchEvent } from "../../shared/reactions";
import { resolveSession } from "./auth";
import type { Store } from "./db";
import { GameError } from "./game/engine";
import type { GameManager } from "./manager";

export interface GameActionAck {
  ok: boolean;
  error?: string;
  code?: string;
}

interface ServerToClientEvents {
  "game:state": (view: GameView) => void;
  "game:closed": (payload: { gameId: number; reason: string }) => void;
  "game:reaction": (payload: ReactionEvent) => void;
  "game:rematch": (payload: RematchEvent) => void;
  "lobby:update": (payload: ReturnType<GameManager["getLobby"]>) => void;
}

interface ClientToServerEvents {
  "lobby:subscribe": (ack?: (result: GameActionAck) => void) => void;
  "lobby:unsubscribe": () => void;
  "game:subscribe": (payload: { gameId: number }, ack?: (result: GameActionAck) => void) => void;
  "game:unsubscribe": (payload: { gameId: number }) => void;
  "game:choose-storyteller": (
    payload: { gameId: number; cardId: string; clue: string },
    ack?: (result: GameActionAck) => void,
  ) => void;
  "game:submit-cards": (
    payload: { gameId: number; cardIds: string[] },
    ack?: (result: GameActionAck) => void,
  ) => void;
  "game:vote": (
    payload: { gameId: number; cardId: string },
    ack?: (result: GameActionAck) => void,
  ) => void;
  "game:continue": (payload: { gameId: number }, ack?: (result: GameActionAck) => void) => void;
  "game:react": (
    payload: { gameId: number; emoji: string },
    ack?: (result: GameActionAck) => void,
  ) => void;
}

interface InterServerEvents {}

interface SocketData {
  user: AuthUser;
  games: Set<number>;
}

type GameSocket = Socket<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>;
type GameServer = Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>;

const gameIdOnly = z.object({
  gameId: z.coerce.number().int().positive(),
});

const chooseSchema = gameIdOnly.extend({
  cardId: z.string().min(1).max(24),
  clue: z.string().trim().min(1, "Give the other players a clue.").max(CLUE_MAX_LENGTH, `Keep your clue to ${CLUE_MAX_LENGTH} characters or fewer.`),
});

const submitSchema = gameIdOnly.extend({
  cardIds: z.array(z.string().min(1).max(24)).min(1).max(2),
});

const voteSchema = gameIdOnly.extend({
  cardId: z.string().min(1).max(24),
});

const reactSchema = gameIdOnly.extend({
  emoji: z.string().min(1).max(8),
});

export function broadcastRematch(io: GameServer, payload: RematchEvent): void {
  io.to(gameRoom(payload.oldGameId)).emit("game:rematch", payload);
}

export function gameRoom(gameId: number): string {
  return `game:${gameId}`;
}

function fail(error: unknown): GameActionAck {
  if (error instanceof GameError) {
    return { ok: false, error: error.message, code: error.code };
  }
  console.error("Socket action failed", error);
  return { ok: false, error: "Something went wrong. Please try again.", code: "INTERNAL" };
}

function validationFail(error: z.ZodError): GameActionAck {
  return { ok: false, error: error.issues[0]?.message ?? "Invalid request.", code: "VALIDATION" };
}

export async function broadcastGame(
  io: GameServer,
  manager: GameManager,
  gameId: number,
): Promise<void> {
  try {
    const sockets = await io.in(gameRoom(gameId)).fetchSockets();
    for (const socket of sockets) {
      const userId = socket.data.user?.id;
      if (!userId) continue;
      try {
        socket.emit("game:state", manager.getGameView(userId, gameId));
      } catch (error) {
        if (error instanceof GameError && (error.code === "TABLE_NOT_FOUND" || error.code === "NOT_SEATED")) {
          socket.emit("game:closed", { gameId, reason: error.message });
          socket.leave(gameRoom(gameId));
          socket.data.games.delete(gameId);
        }
      }
    }
  } catch (error) {
    console.error("Failed to broadcast game state", error);
  }
}

export async function broadcastLobby(io: GameServer, manager: GameManager): Promise<void> {
  try {
    const sockets = await io.in("lobby").fetchSockets();
    for (const socket of sockets) {
      const userId = socket.data.user?.id;
      if (!userId) continue;
      socket.emit("lobby:update", manager.getLobby(userId));
    }
  } catch (error) {
    console.error("Failed to broadcast lobby", error);
  }
}

export function setupSockets(io: GameServer, store: Store, manager: GameManager): void {
  io.use((socket, next) => {
    const session = resolveSession(store, socket.handshake.headers.cookie);
    if (!session) {
      next(new Error("unauthorized"));
      return;
    }
    socket.data.user = session.user;
    socket.data.games = new Set<number>();
    next();
  });

  io.on("connection", (socket: GameSocket) => {
    const user = socket.data.user;

    socket.on("lobby:subscribe", (ack) => {
      socket.join("lobby");
      socket.emit("lobby:update", manager.getLobby(user.id));
      ack?.({ ok: true });
    });

    socket.on("lobby:unsubscribe", () => {
      socket.leave("lobby");
    });

    socket.on("game:subscribe", (payload, ack) => {
      const parsed = gameIdOnly.safeParse(payload);
      if (!parsed.success) {
        ack?.(validationFail(parsed.error));
        return;
      }
      const gameId = parsed.data.gameId;
      try {
        // Check membership before joining the room.
        manager.getGameView(user.id, gameId);
        const alreadySubscribed = socket.data.games.has(gameId);
        socket.join(gameRoom(gameId));
        socket.data.games.add(gameId);
        // Presence is reference-counted per socket, so repeated subscribes must be idempotent.
        const fresh = alreadySubscribed
          ? manager.getGameView(user.id, gameId)
          : manager.onSocketSubscribed(user.id, gameId);
        socket.emit("game:state", fresh);
        ack?.({ ok: true });
      } catch (error) {
        ack?.(fail(error));
      }
    });

    socket.on("game:unsubscribe", (payload) => {
      const parsed = gameIdOnly.safeParse(payload);
      if (!parsed.success) return;
      const gameId = parsed.data.gameId;
      if (!socket.data.games.delete(gameId)) return;
      socket.leave(gameRoom(gameId));
      manager.onSocketUnsubscribed(user.id, gameId);
    });

    socket.on("game:choose-storyteller", (payload, ack) => {
      const parsed = chooseSchema.safeParse(payload);
      if (!parsed.success) {
        ack?.(validationFail(parsed.error));
        return;
      }
      try {
        manager.chooseStoryteller(user.id, parsed.data.gameId, parsed.data.cardId, parsed.data.clue);
        ack?.({ ok: true });
      } catch (error) {
        ack?.(fail(error));
      }
    });

    socket.on("game:submit-cards", (payload, ack) => {
      const parsed = submitSchema.safeParse(payload);
      if (!parsed.success) {
        ack?.(validationFail(parsed.error));
        return;
      }
      try {
        manager.submitCards(user.id, parsed.data.gameId, parsed.data.cardIds);
        ack?.({ ok: true });
      } catch (error) {
        ack?.(fail(error));
      }
    });

    socket.on("game:vote", (payload, ack) => {
      const parsed = voteSchema.safeParse(payload);
      if (!parsed.success) {
        ack?.(validationFail(parsed.error));
        return;
      }
      try {
        manager.castVote(user.id, parsed.data.gameId, parsed.data.cardId);
        ack?.({ ok: true });
      } catch (error) {
        ack?.(fail(error));
      }
    });

    socket.on("game:continue", (payload, ack) => {
      const parsed = gameIdOnly.safeParse(payload);
      if (!parsed.success) {
        ack?.(validationFail(parsed.error));
        return;
      }
      try {
        manager.advanceRound(user.id, parsed.data.gameId);
        ack?.({ ok: true });
      } catch (error) {
        ack?.(fail(error));
      }
    });

    let lastReactionAt = 0;
    socket.on("game:react", (payload, ack) => {
      const parsed = reactSchema.safeParse(payload);
      if (!parsed.success) {
        ack?.(validationFail(parsed.error));
        return;
      }
      if (!isReactionEmoji(parsed.data.emoji)) {
        ack?.({ ok: false, code: "INVALID_REACTION", error: "That reaction isn't available." });
        return;
      }
      const now = Date.now();
      if (now - lastReactionAt < 120) {
        ack?.({ ok: false, code: "SLOW_DOWN", error: "Give the last reaction a moment to land." });
        return;
      }
      try {
        const view = manager.getGameView(user.id, parsed.data.gameId);
        const me = view.players.find((player) => player.isYou);
        if (!me || me.abandoned) {
          ack?.({ ok: false, code: "NOT_SEATED", error: "You are not seated at this table." });
          return;
        }
        lastReactionAt = now;
        const reaction: ReactionEvent = {
          id: randomUUID(),
          gameId: parsed.data.gameId,
          playerId: me.id,
          playerName: me.name,
          emoji: parsed.data.emoji,
          at: now,
        };
        io.to(gameRoom(parsed.data.gameId)).emit("game:reaction", reaction);
        ack?.({ ok: true });
      } catch (error) {
        ack?.(fail(error));
      }
    });

    socket.on("disconnect", () => {
      for (const gameId of socket.data.games) {
        manager.onSocketUnsubscribed(user.id, gameId);
      }
      socket.data.games.clear();
    });
  });
}

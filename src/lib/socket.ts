import { io, type Socket } from "socket.io-client";
import type { GameView, LobbyPayload } from "../../shared/types";
import type { ReactionEvent, RematchEvent } from "../../shared/reactions";

export interface ActionAck {
  ok: boolean;
  error?: string;
  code?: string;
}

export interface ServerToClientEvents {
  "game:state": (view: GameView) => void;
  "game:closed": (payload: { gameId: number; reason: string }) => void;
  "game:reaction": (payload: ReactionEvent) => void;
  "game:rematch": (payload: RematchEvent) => void;
  "lobby:update": (payload: LobbyPayload) => void;
}

export interface ClientToServerEvents {
  "lobby:subscribe": (ack?: (result: ActionAck) => void) => void;
  "lobby:unsubscribe": () => void;
  "game:subscribe": (payload: { gameId: number }, ack?: (result: ActionAck) => void) => void;
  "game:unsubscribe": (payload: { gameId: number }) => void;
  "game:choose-storyteller": (
    payload: { gameId: number; cardId: string; clue: string },
    ack?: (result: ActionAck) => void,
  ) => void;
  "game:submit-cards": (
    payload: { gameId: number; cardIds: string[] },
    ack?: (result: ActionAck) => void,
  ) => void;
  "game:vote": (payload: { gameId: number; cardId: string }, ack?: (result: ActionAck) => void) => void;
  "game:continue": (payload: { gameId: number }, ack?: (result: ActionAck) => void) => void;
  "game:react": (payload: { gameId: number; emoji: string }, ack?: (result: ActionAck) => void) => void;
}

export type AppSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

let socket: AppSocket | null = null;

export function getSocket(): AppSocket {
  if (!socket) {
    socket = io({
      withCredentials: true,
      autoConnect: true,
      reconnection: true,
      reconnectionDelay: 400,
      reconnectionDelayMax: 4000,
    });
  }
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
}

type AckEvents =
  | "lobby:subscribe"
  | "game:subscribe"
  | "game:choose-storyteller"
  | "game:submit-cards"
  | "game:vote"
  | "game:continue"
  | "game:react";

/** Emits an event and resolves with its acknowledgement (or a timeout error). */
export function emitAck(
  socket: AppSocket,
  event: "lobby:subscribe",
  ...args: []
): Promise<ActionAck>;
export function emitAck(
  socket: AppSocket,
  event: "game:subscribe",
  payload: { gameId: number },
): Promise<ActionAck>;
export function emitAck(
  socket: AppSocket,
  event: "game:choose-storyteller",
  payload: { gameId: number; cardId: string; clue: string },
): Promise<ActionAck>;
export function emitAck(
  socket: AppSocket,
  event: "game:submit-cards",
  payload: { gameId: number; cardIds: string[] },
): Promise<ActionAck>;
export function emitAck(
  socket: AppSocket,
  event: "game:vote",
  payload: { gameId: number; cardId: string },
): Promise<ActionAck>;
export function emitAck(
  socket: AppSocket,
  event: "game:continue",
  payload: { gameId: number },
): Promise<ActionAck>;
export function emitAck(
  socket: AppSocket,
  event: "game:react",
  payload: { gameId: number; emoji: string },
): Promise<ActionAck>;
export function emitAck(socket: AppSocket, event: AckEvents, ...args: unknown[]): Promise<ActionAck> {
  return new Promise((resolve) => {
    let settled = false;
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      resolve({ ok: false, code: "TIMEOUT", error: "The server took too long to respond. Please try again." });
    }, 8000);
    const callback = (result: ActionAck) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(result && typeof result === "object" ? result : { ok: true });
    };
    // The overloads above type-check call sites; this dynamic call is safe.
    (socket.emit as unknown as (ev: string, ...rest: unknown[]) => void)(event, ...args, callback);
  });
}

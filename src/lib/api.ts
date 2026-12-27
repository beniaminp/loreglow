import type {
  AuthUser,
  GameView,
  HistoryResponse,
  LobbyPayload,
  TableSummary,
} from "../../shared/types";

export class ApiError extends Error {
  status: number;
  code: string;
  data: Record<string, unknown>;

  constructor(status: number, code: string, message: string, data: Record<string, unknown> = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      credentials: "same-origin",
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new ApiError(0, "NETWORK", "Can't reach the game server. Check your connection and try again.");
  }

  if (response.status === 204) return undefined as T;

  let payload: Record<string, unknown> = {};
  try {
    payload = (await response.json()) as Record<string, unknown>;
  } catch {
    // Non-JSON response, e.g. proxy error.
  }

  if (!response.ok) {
    const error = typeof payload.error === "string" ? payload.error : "Something went wrong. Please try again.";
    const code = typeof payload.code === "string" ? payload.code : "REQUEST_FAILED";
    throw new ApiError(response.status, code, error, payload);
  }
  return payload as T;
}

export const api = {
  me: () => request<{ user: AuthUser }>("/auth/me"),
  register: (input: { username: string; displayName: string; password: string }) =>
    request<{ user: AuthUser }>("/auth/register", { method: "POST", body: JSON.stringify(input) }),
  login: (input: { username: string; password: string }) =>
    request<{ user: AuthUser }>("/auth/login", { method: "POST", body: JSON.stringify(input) }),
  logout: () => request<void>("/auth/logout", { method: "POST" }),
  getLobby: () => request<LobbyPayload>("/tables"),
  quickPlay: (theme: string = "all") =>
    request<{ gameId: number }>("/tables/quick", {
      method: "POST",
      body: JSON.stringify({ theme }),
    }),
  rematch: (gameId: number) => request<{ gameId: number }>(`/tables/${gameId}/rematch`, { method: "POST" }),
  createTable: (input: { name: string; maxPlayers: number; isPublic: boolean; theme: string }) =>
    request<{ gameId: number; table: TableSummary }>("/tables", {
      method: "POST",
      body: JSON.stringify(input),
    }),
  getTable: (gameId: number) => request<{ table: TableSummary }>(`/tables/${gameId}`),
  joinTable: (gameId: number) => request<{ gameId: number }>(`/tables/${gameId}/join`, { method: "POST" }),
  addBot: (gameId: number) => request<{ gameId: number }>(`/tables/${gameId}/bots`, { method: "POST" }),
  removeBot: (gameId: number, botId: string) =>
    request<{ ok: true }>(`/tables/${gameId}/bots/${encodeURIComponent(botId)}`, { method: "DELETE" }),
  startGame: (gameId: number) => request<{ gameId: number }>(`/tables/${gameId}/start`, { method: "POST" }),
  leaveTable: (gameId: number) =>
    request<{ ok: true; deleted: boolean }>(`/tables/${gameId}/leave`, { method: "POST" }),
  getGame: (gameId: number) => request<{ game: GameView }>(`/tables/${gameId}/game`),
  getHistory: () => request<HistoryResponse>("/history"),
};

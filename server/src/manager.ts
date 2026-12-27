import {
  BOT_NAMES,
  DISCONNECT_AUTOPILOT_MS,
  WEAVE_SECONDS,
  type DeckThemeId,
} from "../../shared/cards";
import type {
  AuthUser,
  GameView,
  LobbyPayload,
  TableSummary,
} from "../../shared/types";
import type { RematchEvent } from "../../shared/reactions";
import type { Store } from "./db";
import {
  GameError,
  Rng,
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
  getPlayer,
  pendingActorIds,
  playerForUser,
  removeBot,
  removeWaitingPlayer,
  startGame as startGameEngine,
  submitCards,
} from "./game/engine";
import {
  chooseBotStorytellerMove,
  chooseBotSubmission,
  chooseBotVote,
} from "./game/bots";
import { GameRecord, buildGameView, buildTableSummary } from "./game/views";

export interface ManagerHooks {
  onGameChanged?: (gameId: number) => void;
  onLobbyChanged?: () => void;
  onRematch?: (payload: RematchEvent) => void;
}

export interface ManagerOptions {
  botDelayMs?: [number, number];
  disconnectGraceMs?: number;
  autoAdvanceExtraMs?: number;
  /** Override the reveal countdown (used by automated tests). */
  revealDurationMs?: number;
  /** How long the Weave beat lasts before guessing opens. Defaults to 2 seconds. */
  weaveDurationMs?: number;
  /** Override the winning score (used by automated tests). Defaults to 25 / 15 for three players. */
  targetScore?: number;
  rng?: Rng;
}

function presenceKey(gameId: number, playerId: string): string {
  return `${gameId}:${playerId}`;
}

export class GameManager {
  private games = new Map<number, GameRecord>();
  private actionTimers = new Map<number, Set<NodeJS.Timeout>>();
  private advanceTimers = new Map<number, NodeJS.Timeout>();
  private disconnectTimers = new Map<string, NodeJS.Timeout>();
  private onlineCounts = new Map<string, number>();
  private hooks: ManagerHooks = {};
  private botDelayMs: [number, number];
  private disconnectGraceMs: number;
  private autoAdvanceExtraMs: number;
  private revealDurationMs?: number;
  private weaveDurationMs: number;
  private targetScoreOverride: number | null;
  private rng: Rng;

  constructor(
    private store: Store,
    options: ManagerOptions = {},
  ) {
    this.botDelayMs = options.botDelayMs ?? [650, 1500];
    this.disconnectGraceMs = options.disconnectGraceMs ?? DISCONNECT_AUTOPILOT_MS;
    this.autoAdvanceExtraMs = options.autoAdvanceExtraMs ?? 100;
    this.revealDurationMs = options.revealDurationMs;
    this.weaveDurationMs = options.weaveDurationMs ?? WEAVE_SECONDS * 1000;
    this.targetScoreOverride = options.targetScore ?? null;
    this.rng = options.rng ?? Math.random;
  }

  setHooks(hooks: ManagerHooks): void {
    this.hooks = hooks;
  }

  /** Loads unfinished games from SQLite and restores timers. */
  init(): void {
    const records = this.store.getActiveGames();
    const now = Date.now();
    for (const record of records) {
      for (const player of record.state.players) {
        if (!player.isBot) player.connected = false;
      }
      this.games.set(record.id, record);
    }
    for (const record of records) {
      if (record.status === "playing") {
        for (const player of record.state.players) {
          if (!player.isBot && !player.autoPilot && !player.abandoned) {
            this.armDisconnectTimer(record.id, player.id);
          }
        }
        this.scheduleAutomation(record);
      }
    }
    void now;
  }

  shutdown(): void {
    for (const record of this.games.values()) {
      this.clearAllTimers(record.id);
    }
    this.games.clear();
    this.onlineCounts.clear();
  }

  private clearActionTimers(gameId: number): void {
    const set = this.actionTimers.get(gameId);
    if (set) {
      for (const timer of set) clearTimeout(timer);
      this.actionTimers.delete(gameId);
    }
  }

  private clearAdvanceTimer(gameId: number): void {
    const timer = this.advanceTimers.get(gameId);
    if (timer) clearTimeout(timer);
    this.advanceTimers.delete(gameId);
  }

  private clearDisconnectTimer(key: string): void {
    const timer = this.disconnectTimers.get(key);
    if (timer) clearTimeout(timer);
    this.disconnectTimers.delete(key);
  }

  private clearAllTimers(gameId: number): void {
    this.clearActionTimers(gameId);
    this.clearAdvanceTimer(gameId);
    for (const [key, timer] of this.disconnectTimers) {
      if (key.startsWith(`${gameId}:`)) {
        clearTimeout(timer);
        this.disconnectTimers.delete(key);
      }
    }
  }

  private random(): number {
    return this.rng();
  }

  private emitGame(record: GameRecord, lobbyChanged = false): void {
    record.updatedAt = Date.now();

    if (record.state.phase === "finished") {
      record.status = "finished";
      this.store.updateGame(record);
      this.games.delete(record.id);
      this.clearAllTimers(record.id);
      this.hooks.onLobbyChanged?.();
      this.hooks.onGameChanged?.(record.id);
      return;
    }

    record.status = record.state.phase === "waiting" ? "waiting" : "playing";
    if (record.state.phase === "reveal" && this.revealDurationMs !== undefined) {
      record.state.autoAdvanceAt = Date.now() + this.revealDurationMs;
    }
    if (record.state.phase === "weaving") {
      record.state.autoAdvanceAt = Date.now() + this.weaveDurationMs;
    }
    this.store.updateGame(record);
    this.games.set(record.id, record);
    this.scheduleAutomation(record);
    this.hooks.onGameChanged?.(record.id);
    if (lobbyChanged) this.hooks.onLobbyChanged?.();
  }

  private getRecord(gameId: number): GameRecord | null {
    return this.games.get(gameId) ?? this.store.getGame(gameId);
  }

  private requireLiveRecord(gameId: number): GameRecord {
    const record = this.games.get(gameId);
    if (record) return record;
    const stored = this.store.getGame(gameId);
    if (!stored) throw new GameError("TABLE_NOT_FOUND", "That table no longer exists.", 404);
    if (stored.status === "finished") {
      throw new GameError("GAME_FINISHED", "This game has already finished.", 409);
    }
    return stored;
  }

  private activeMembership(userId: number): { record: GameRecord; playerId: string } | null {
    for (const record of this.games.values()) {
      if (record.status === "finished") continue;
      const player = record.state.players.find((p) => p.userId === userId && !p.abandoned);
      if (player) return { record, playerId: player.id };
    }
    return null;
  }

  private actingPlayer(record: GameRecord, userId: number) {
    const player = playerForUser(record.state, userId);
    if (!player) throw new GameError("NOT_SEATED", "You are not seated at this table.", 403);
    if (player.abandoned) throw new GameError("LEFT_GAME", "You have left this game.", 409);
    if (player.autoPilot) {
      throw new GameError("AUTO_PILOT", "Your seat is in autopilot after a disconnect. Reconnect to take control.", 409);
    }
    return player;
  }

  private removeUserFromOtherWaitingTables(userId: number, exceptGameId: number | null): void {
    for (const record of [...this.games.values()]) {
      if (record.id === exceptGameId || record.status !== "waiting") continue;
      const player = playerForUser(record.state, userId);
      if (!player) continue;
      const empty = removeWaitingPlayer(record.state, player.id);
      this.clearAllTimers(record.id);
      if (empty) {
        this.store.deleteGame(record.id);
        this.games.delete(record.id);
      } else {
        record.updatedAt = Date.now();
        this.store.updateGame(record);
      }
      this.hooks.onGameChanged?.(record.id);
    }
  }

  createTable(
    user: AuthUser,
    name: string,
    maxPlayers: number,
    isPublic: boolean,
    deckTheme: DeckThemeId = "all",
  ): GameRecord {
    const active = this.activeMembership(user.id);
    if (active?.record.status === "playing") {
      throw new GameError(
        "IN_ACTIVE_GAME",
        "Finish or leave your current game before starting a new table.",
        409,
        { gameId: active.record.id },
      );
    }
    this.removeUserFromOtherWaitingTables(user.id, null);

    const now = Date.now();
    const state = createWaitingState(maxPlayers, now, this.targetScoreOverride, deckTheme);
    addHumanPlayer(state, { userId: user.id, name: user.displayName, now });
    const record = this.store.insertGame({
      name,
      maxPlayers,
      isPublic,
      status: "waiting",
      createdByUserId: user.id,
      createdAt: now,
      updatedAt: now,
      state,
    });
    this.games.set(record.id, record);
    this.store.updateGame(record);
    this.hooks.onGameChanged?.(record.id);
    this.hooks.onLobbyChanged?.();
    return record;
  }

  /** Creates a ready-to-play 4-player game against three computer rivals in one step. */
  quickPlay(user: AuthUser, deckTheme: DeckThemeId = "all"): GameRecord {
    const active = this.activeMembership(user.id);
    if (active?.record.status === "playing") {
      throw new GameError(
        "IN_ACTIVE_GAME",
        "Finish or leave your current game before starting a new one.",
        409,
        { gameId: active.record.id },
      );
    }
    this.removeUserFromOtherWaitingTables(user.id, null);

    const now = Date.now();
    const state = createWaitingState(4, now, this.targetScoreOverride, deckTheme);
    addHumanPlayer(state, { userId: user.id, name: user.displayName, now });
    const firstName = (user.displayName.trim().split(/\s+/)[0] ?? "").toLowerCase();
    const botNames = BOT_NAMES.filter((name) => name.toLowerCase() !== firstName).slice(0, 3);
    for (const botName of botNames) addBotPlayer(state, { name: botName, now });
    const host = playerForUser(state, user.id);
    if (!host) throw new GameError("PLAYER_NOT_FOUND", "Could not seat you at the quick-play table.", 500);
    startGameEngine(state, host.id, now, this.rng);

    const firstNameDisplay = user.displayName.trim().split(/\s+/)[0] || "Your";
    const record = this.store.insertGame({
      name: `${firstNameDisplay}'s Quick Story`.slice(0, 40),
      maxPlayers: 4,
      isPublic: true,
      status: "playing",
      createdByUserId: user.id,
      createdAt: now,
      updatedAt: now,
      state,
    });
    this.games.set(record.id, record);
    this.emitGame(record, true);
    return record;
  }

  /** After a finished game, the host can gather the same humans and bots at a fresh table. */
  rematch(user: AuthUser, gameId: number): GameRecord {
    const old = this.store.getGame(gameId);
    if (!old) throw new GameError("TABLE_NOT_FOUND", "That table no longer exists.", 404);
    if (old.status !== "finished") {
      throw new GameError("NOT_FINISHED", "A rematch can only be started after the game finishes.", 409);
    }
    const requester = old.state.players.find((p) => p.userId === user.id);
    if (!requester || requester.abandoned) {
      throw new GameError("NOT_SEATED", "Only a player from the finished game can request a rematch.", 403);
    }
    if (old.state.hostPlayerId !== requester.id) {
      throw new GameError("HOST_ONLY", "Only the host can gather everyone for a rematch.", 403);
    }

    const active = this.activeMembership(user.id);
    if (active) {
      throw new GameError(
        "IN_ACTIVE_GAME",
        "You're already in another game. Finish or leave it before starting a rematch.",
        409,
        { gameId: active.record.id },
      );
    }
    this.removeUserFromOtherWaitingTables(user.id, null);

    const now = Date.now();
    const state = createWaitingState(
      old.maxPlayers,
      now,
      old.state.targetScoreOverride ?? null,
      old.state.deckTheme ?? "all",
    );
    addHumanPlayer(state, { userId: user.id, name: user.displayName, now });

    // Re-seat the other humans who aren't currently committed to another live game.
    const otherHumans = old.state.players
      .filter((p) => p.userId !== null && p.userId !== user.id && !p.abandoned)
      .sort((a, b) => a.seat - b.seat);
    for (const other of otherHumans) {
      const theirActive = this.activeMembership(other.userId!);
      if (theirActive?.record.status === "playing") continue;
      this.removeUserFromOtherWaitingTables(other.userId!, null);
      addHumanPlayer(state, { userId: other.userId!, name: other.name, now });
    }

    // Re-create the computer players from the finished table.
    const oldBots = old.state.players.filter((p) => p.isBot).sort((a, b) => a.seat - b.seat);
    for (const bot of oldBots) {
      if (state.players.length >= state.maxPlayers) break;
      addBotPlayer(state, { name: bot.name, now });
    }

    const baseName = old.name.replace(/\s*·\s*Rematch$/i, "").trim() || "Story Time";
    const name = `${baseName.slice(0, 30).trimEnd()} · Rematch`;
    const record = this.store.insertGame({
      name,
      maxPlayers: old.maxPlayers,
      isPublic: old.isPublic,
      status: "waiting",
      createdByUserId: user.id,
      createdAt: now,
      updatedAt: now,
      state,
    });
    this.games.set(record.id, record);
    this.store.updateGame(record);
    this.hooks.onGameChanged?.(record.id);
    this.hooks.onLobbyChanged?.();
    this.hooks.onRematch?.({
      oldGameId: gameId,
      newGameId: record.id,
      byPlayerId: requester.id,
      byName: user.displayName,
    });
    return record;
  }

  joinTable(user: AuthUser, gameId: number): GameRecord {
    const record = this.requireLiveRecord(gameId);
    if (record.status === "finished") {
      throw new GameError("GAME_FINISHED", "This game has already finished.", 409);
    }
    const existing = playerForUser(record.state, user.id);
    if (existing && !existing.abandoned) return record;
    if (existing?.abandoned) {
      throw new GameError("LEFT_GAME", "You already left this game. Start or join another table.", 409);
    }
    if (record.status !== "waiting") {
      throw new GameError("GAME_IN_PROGRESS", "This game is already in progress.", 409);
    }
    const active = this.activeMembership(user.id);
    if (active && active.record.status === "playing") {
      throw new GameError(
        "IN_ACTIVE_GAME",
        "Finish or leave your current game before joining another table.",
        409,
        { gameId: active.record.id },
      );
    }
    if (record.state.players.length >= record.maxPlayers) {
      throw new GameError("TABLE_FULL", "This table is full.", 409);
    }
    this.removeUserFromOtherWaitingTables(user.id, gameId);
    const now = Date.now();
    addHumanPlayer(record.state, { userId: user.id, name: user.displayName, now });
    this.emitGame(record, true);
    return record;
  }

  addBot(user: AuthUser, gameId: number): GameRecord {
    const record = this.requireLiveRecord(gameId);
    const actor = this.actingPlayer(record, user.id);
    if (record.state.hostPlayerId !== actor.id) {
      throw new GameError("HOST_ONLY", "Only the host can add computer players.", 403);
    }
    if (record.state.phase !== "waiting") {
      throw new GameError("ALREADY_STARTED", "The game has already started.", 409);
    }
    if (record.state.players.length >= record.maxPlayers) {
      throw new GameError("TABLE_FULL", "All seats at this table are filled.", 409);
    }
    // Avoid a computer player sharing the host's name or first name (e.g. host "Mira" + bot "Mira").
    const usedFullNames = new Set(record.state.players.map((p) => p.name.toLowerCase()));
    const usedFirstNames = new Set(
      record.state.players.map((p) => p.name.trim().split(/\s+/)[0]?.toLowerCase() ?? ""),
    );
    let botName = BOT_NAMES.find((n) => !usedFullNames.has(n.toLowerCase()) && !usedFirstNames.has(n.toLowerCase()));
    if (!botName) {
      botName = BOT_NAMES.find((n) => !usedFullNames.has(n.toLowerCase()));
    }
    if (!botName) {
      const used = new Set(record.state.players.map((p) => p.name.toLowerCase()));
      let index = 2;
      while (used.has(`weaver ${index}`)) index++;
      botName = `Weaver ${index}`;
    }
    addBotPlayer(record.state, { name: botName, now: Date.now() });
    this.emitGame(record, true);
    return record;
  }

  removeBot(user: AuthUser, gameId: number, botPlayerId: string): GameRecord {
    const record = this.requireLiveRecord(gameId);
    const actor = this.actingPlayer(record, user.id);
    removeBot(record.state, actor.id, botPlayerId);
    this.emitGame(record, true);
    return record;
  }

  startGame(user: AuthUser, gameId: number): GameRecord {
    const record = this.requireLiveRecord(gameId);
    const actor = this.actingPlayer(record, user.id);
    startGameEngine(record.state, actor.id, Date.now(), this.rng);
    this.emitGame(record, true);
    return record;
  }

  leaveTable(user: AuthUser, gameId: number): { deleted: boolean } {
    const record = this.games.get(gameId);
    if (!record) {
      const stored = this.store.getGame(gameId);
      if (!stored) throw new GameError("TABLE_NOT_FOUND", "That table no longer exists.", 404);
      if (stored.status === "finished") {
        throw new GameError("GAME_FINISHED", "This game has already finished.", 409);
      }
      return { deleted: false };
    }
    const player = playerForUser(record.state, user.id);
    if (!player) throw new GameError("NOT_SEATED", "You are not seated at this table.", 403);
    if (player.abandoned) return { deleted: false };

    if (record.state.phase === "waiting") {
      const empty = removeWaitingPlayer(record.state, player.id);
      this.clearAllTimers(record.id);
      if (empty) {
        this.store.deleteGame(record.id);
        this.games.delete(record.id);
        this.hooks.onGameChanged?.(record.id);
        this.hooks.onLobbyChanged?.();
        return { deleted: true };
      }
      this.emitGame(record, true);
      return { deleted: false };
    }

    abandonPlayer(record.state, player.id);
    const presence = presenceKey(record.id, player.id);
    this.onlineCounts.delete(presence);
    this.clearDisconnectTimer(presence);
    this.emitGame(record, true);
    return { deleted: false };
  }

  chooseStoryteller(userId: number, gameId: number, cardId: string, clue: string): void {
    const record = this.requireLiveRecord(gameId);
    const actor = this.actingPlayer(record, userId);
    chooseStorytellerCard(record.state, actor.id, cardId, clue);
    this.emitGame(record);
  }

  submitCards(userId: number, gameId: number, cardIds: string[]): void {
    const record = this.requireLiveRecord(gameId);
    const actor = this.actingPlayer(record, userId);
    submitCards(record.state, actor.id, cardIds, this.rng);
    this.emitGame(record);
  }

  castVote(userId: number, gameId: number, cardId: string): void {
    const record = this.requireLiveRecord(gameId);
    const actor = this.actingPlayer(record, userId);
    castVote(record.state, actor.id, cardId, Date.now());
    this.emitGame(record);
  }

  advanceRound(userId: number, gameId: number): void {
    const record = this.requireLiveRecord(gameId);
    const actor = this.actingPlayer(record, userId);
    if (record.state.phase !== "reveal") {
      throw new GameError("WRONG_PHASE", "The round is not waiting to advance.", 409);
    }
    if (actor.id !== record.state.hostPlayerId) {
      throw new GameError("HOST_ONLY", "Only the host can start the next round early.", 403);
    }
    advanceRound(record.state, this.rng);
    this.emitGame(record);
  }

  // ---------------------------------------------------------------------------
  // Views & lobby
  // ---------------------------------------------------------------------------

  getLobby(userId: number): LobbyPayload {
    const tables: TableSummary[] = [];
    for (const record of this.games.values()) {
      if (record.status === "finished") continue;
      const summary = buildTableSummary(record, userId);
      if (record.isPublic || summary.isMember) tables.push(summary);
    }
    tables.sort((a, b) => {
      const order = { waiting: 0, playing: 1, finished: 2 } as const;
      return order[a.status] - order[b.status] || b.createdAt - a.createdAt;
    });
    const active = this.activeMembership(userId);
    return { tables, activeTableId: active?.record.id ?? null };
  }

  getTableSummary(userId: number | null, gameId: number): TableSummary {
    const record = this.getRecord(gameId);
    if (!record) throw new GameError("TABLE_NOT_FOUND", "That table no longer exists.", 404);
    return buildTableSummary(record, userId);
  }

  getGameView(userId: number, gameId: number): GameView {
    const record = this.getRecord(gameId);
    if (!record) throw new GameError("TABLE_NOT_FOUND", "That table no longer exists.", 404);
    if (!playerForUser(record.state, userId)) {
      throw new GameError("NOT_SEATED", "You are not seated at this table.", 403);
    }
    return buildGameView(record, userId);
  }

  // ---------------------------------------------------------------------------
  // Socket presence
  // ---------------------------------------------------------------------------

  /**
   * Called after a socket has joined the game's room.
   * Returns the private view for that user.
   */
  onSocketSubscribed(userId: number, gameId: number): GameView {
    const record = this.getRecord(gameId);
    if (!record) throw new GameError("TABLE_NOT_FOUND", "That table no longer exists.", 404);
    const player = playerForUser(record.state, userId);
    if (!player) throw new GameError("NOT_SEATED", "You are not seated at this table.", 403);

    if (record.status !== "finished" && !player.abandoned) {
      this.playerConnected(record, player.id);
    }
    return buildGameView(record, userId);
  }

  onSocketUnsubscribed(userId: number, gameId: number): void {
    const record = this.games.get(gameId);
    if (!record || record.status === "finished") return;
    const player = playerForUser(record.state, userId);
    if (!player || player.abandoned) return;
    this.playerDisconnected(record, player.id);
  }

  private playerConnected(record: GameRecord, playerId: string): void {
    const key = presenceKey(record.id, playerId);
    const count = (this.onlineCounts.get(key) ?? 0) + 1;
    this.onlineCounts.set(key, count);
    if (count > 1) return;

    this.clearDisconnectTimer(key);
    const player = getPlayer(record.state, playerId);
    if (!player || player.isBot) return;
    let changed = false;
    if (!player.connected) {
      player.connected = true;
      changed = true;
    }
    if (player.autoPilot) {
      player.autoPilot = false;
      changed = true;
    }
    if (changed) this.emitGame(record);
  }

  private playerDisconnected(record: GameRecord, playerId: string): void {
    const key = presenceKey(record.id, playerId);
    const count = Math.max(0, (this.onlineCounts.get(key) ?? 0) - 1);
    if (count > 0) {
      this.onlineCounts.set(key, count);
      return;
    }
    this.onlineCounts.delete(key);
    const player = getPlayer(record.state, playerId);
    if (!player || player.isBot) return;
    if (player.connected) {
      player.connected = false;
      this.emitGame(record);
    }
    if (record.status === "playing" && !player.autoPilot && !player.abandoned) {
      this.armDisconnectTimer(record.id, playerId);
    }
  }

  private armDisconnectTimer(gameId: number, playerId: string): void {
    const key = presenceKey(gameId, playerId);
    this.clearDisconnectTimer(key);
    const timer = setTimeout(() => {
      this.disconnectTimers.delete(key);
      if ((this.onlineCounts.get(key) ?? 0) > 0) return;
      const record = this.games.get(gameId);
      if (!record || record.status !== "playing") return;
      const changed = enableAutoPilot(record.state, playerId);
      if (changed) this.emitGame(record);
    }, this.disconnectGraceMs);
    this.disconnectTimers.set(key, timer);
  }

  // ---------------------------------------------------------------------------
  // Computer & autopilot turns
  // ---------------------------------------------------------------------------

  private scheduleAutomation(record: GameRecord): void {
    this.clearActionTimers(record.id);
    this.clearAdvanceTimer(record.id);
    const state = record.state;
    if (state.phase === "waiting" || state.phase === "finished") return;

    if (state.phase === "weaving") {
      const target = state.autoAdvanceAt ?? Date.now() + WEAVE_SECONDS * 1000;
      const delay = Math.max(0, target - Date.now()) + this.autoAdvanceExtraMs;
      const timer = setTimeout(() => {
        this.advanceTimers.delete(record.id);
        const current = this.games.get(record.id);
        if (!current || current.state.phase !== "weaving") return;
        const due = current.state.autoAdvanceAt ?? 0;
        if (due > Date.now()) {
          this.scheduleAutomation(current);
          return;
        }
        try {
          beginVoting(current.state);
          this.emitGame(current);
        } catch (error) {
          console.error("Failed to open voting after weaving", error);
        }
      }, delay);
      this.advanceTimers.set(record.id, timer);
      return;
    }

    if (state.phase === "reveal") {
      const target = state.autoAdvanceAt ?? Date.now() + 10_000;
      const delay = Math.max(0, target - Date.now()) + this.autoAdvanceExtraMs;
      const timer = setTimeout(() => {
        this.advanceTimers.delete(record.id);
        const current = this.games.get(record.id);
        if (!current || current.state.phase !== "reveal") return;
        const due = current.state.autoAdvanceAt ?? 0;
        if (due > Date.now()) {
          this.scheduleAutomation(current);
          return;
        }
        try {
          advanceRound(current.state, this.rng);
          this.emitGame(current);
        } catch (error) {
          console.error("Failed to advance round", error);
        }
      }, delay);
      this.advanceTimers.set(record.id, timer);
      return;
    }

    const pending = pendingActorIds(state);
    const timers = new Set<NodeJS.Timeout>();
    let order = 0;
    for (const playerId of pending) {
      const player = getPlayer(state, playerId);
      if (!player || !(player.isBot || player.autoPilot)) continue;
      const [min, max] = this.botDelayMs;
      const delay = min + this.random() * Math.max(0, max - min) + order * 90;
      order += 1;
      const timer = setTimeout(() => {
        timers.delete(timer);
        this.runAutomatedAction(record.id, playerId);
      }, delay);
      timers.add(timer);
    }
    if (timers.size > 0) this.actionTimers.set(record.id, timers);
  }

  private runAutomatedAction(gameId: number, playerId: string): void {
    const record = this.games.get(gameId);
    if (!record) return;
    const state = record.state;
    if (
      state.phase === "waiting" ||
      state.phase === "finished" ||
      state.phase === "reveal" ||
      state.phase === "weaving"
    ) {
      return;
    }
    const player = getPlayer(state, playerId);
    if (!player || !(player.isBot || player.autoPilot)) return;
    if (!pendingActorIds(state).includes(playerId)) return;

    try {
      if (state.phase === "storytelling") {
        if (state.storytellerId !== playerId) return;
        const move = chooseBotStorytellerMove(state, player, this.rng);
        chooseStorytellerCard(state, playerId, move.cardId, move.clue);
      } else if (state.phase === "submitting") {
        const cards = chooseBotSubmission(state, player, this.rng);
        submitCards(state, playerId, cards, this.rng);
      } else if (state.phase === "voting") {
        const cardId = chooseBotVote(state, player, this.rng);
        castVote(state, playerId, cardId, Date.now());
      }
      this.emitGame(record);
    } catch (error) {
      if (error instanceof GameError) {
        console.warn(`Computer action skipped (${error.code}): ${error.message}`);
      } else {
        console.error("Computer action failed", error);
      }
      this.scheduleAutomation(record);
    }
  }
}

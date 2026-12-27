import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import type {
  AuthUser,
  HistoryGame,
  HistoryResponse,
  TableStatus,
  PlayerStats,
} from "../../shared/types";
import type { GameState } from "./game/engine";
import type { GameRecord } from "./game/views";

interface UserRow {
  id: number;
  username: string;
  display_name: string;
  password_hash: string;
  created_at: number;
}

interface GameRow {
  id: number;
  name: string;
  max_players: number;
  is_public: number;
  status: TableStatus;
  created_by_user_id: number | null;
  created_at: number;
  updated_at: number;
  finished_at: number | null;
  state_json: string;
}

export interface UserWithHash extends AuthUser {
  passwordHash: string;
}

export class Store {
  readonly db: Database.Database;

  constructor(databasePath: string) {
    if (databasePath !== ":memory:") {
      fs.mkdirSync(path.dirname(path.resolve(databasePath)), { recursive: true });
    }
    this.db = new Database(databasePath);
    this.db.pragma("journal_mode = WAL");
    this.db.pragma("foreign_keys = ON");
    this.migrate();
  }

  private migrate(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE COLLATE NOCASE,
        display_name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        created_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS sessions (
        token_hash TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        created_at INTEGER NOT NULL,
        expires_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

      CREATE TABLE IF NOT EXISTS games (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        max_players INTEGER NOT NULL,
        is_public INTEGER NOT NULL DEFAULT 1,
        status TEXT NOT NULL DEFAULT 'waiting',
        created_by_user_id INTEGER,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        finished_at INTEGER,
        state_json TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_games_status ON games(status);

      CREATE TABLE IF NOT EXISTS game_players (
        game_id INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
        player_id TEXT NOT NULL,
        user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        name TEXT NOT NULL,
        seat INTEGER NOT NULL,
        is_bot INTEGER NOT NULL DEFAULT 0,
        score INTEGER NOT NULL DEFAULT 0,
        is_winner INTEGER NOT NULL DEFAULT 0,
        abandoned INTEGER NOT NULL DEFAULT 0,
        joined_at INTEGER NOT NULL,
        PRIMARY KEY (game_id, player_id)
      );
      CREATE INDEX IF NOT EXISTS idx_game_players_user ON game_players(user_id);
    `);
  }

  close(): void {
    this.db.close();
  }

  private toAuthUser(row: UserRow): AuthUser {
    return {
      id: row.id,
      username: row.username,
      displayName: row.display_name,
      createdAt: row.created_at,
    };
  }

  createUser(input: {
    username: string;
    displayName: string;
    passwordHash: string;
    now: number;
  }): AuthUser {
    const result = this.db
      .prepare(
        "INSERT INTO users (username, display_name, password_hash, created_at) VALUES (?, ?, ?, ?)",
      )
      .run(input.username, input.displayName, input.passwordHash, input.now);
    return {
      id: Number(result.lastInsertRowid),
      username: input.username,
      displayName: input.displayName,
      createdAt: input.now,
    };
  }

  findUserByUsername(username: string): UserWithHash | null {
    const row = this.db
      .prepare("SELECT * FROM users WHERE username = ? COLLATE NOCASE")
      .get(username) as UserRow | undefined;
    if (!row) return null;
    return { ...this.toAuthUser(row), passwordHash: row.password_hash };
  }

  findUserById(id: number): AuthUser | null {
    const row = this.db.prepare("SELECT * FROM users WHERE id = ?").get(id) as UserRow | undefined;
    return row ? this.toAuthUser(row) : null;
  }

  createSession(tokenHash: string, userId: number, now: number, expiresAt: number): void {
    this.db
      .prepare("INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)")
      .run(tokenHash, userId, now, expiresAt);
  }

  getUserBySession(tokenHash: string, now: number): AuthUser | null {
    const row = this.db
      .prepare(
        `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
         WHERE s.token_hash = ? AND s.expires_at > ?`,
      )
      .get(tokenHash, now) as UserRow | undefined;
    return row ? this.toAuthUser(row) : null;
  }

  deleteSession(tokenHash: string): void {
    this.db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(tokenHash);
  }

  purgeExpiredSessions(now: number): void {
    this.db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(now);
  }

  private rowToRecord(row: GameRow): GameRecord {
    return {
      id: row.id,
      name: row.name,
      maxPlayers: row.max_players,
      isPublic: row.is_public === 1,
      status: row.status,
      createdByUserId: row.created_by_user_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      state: JSON.parse(row.state_json) as GameState,
    };
  }

  insertGame(record: Omit<GameRecord, "id">): GameRecord {
    const result = this.db
      .prepare(
        `INSERT INTO games (name, max_players, is_public, status, created_by_user_id, created_at, updated_at, finished_at, state_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        record.name,
        record.maxPlayers,
        record.isPublic ? 1 : 0,
        record.status,
        record.createdByUserId,
        record.createdAt,
        record.updatedAt,
        record.state.finishedAt,
        JSON.stringify(record.state),
      );
    return { ...record, id: Number(result.lastInsertRowid) };
  }

  updateGame(record: GameRecord): void {
    const persist = this.db.transaction(() => {
      this.db
        .prepare(
          `UPDATE games SET name = ?, status = ?, updated_at = ?, finished_at = ?, state_json = ?
           WHERE id = ?`,
        )
        .run(
          record.name,
          record.status,
          record.updatedAt,
          record.state.finishedAt,
          JSON.stringify(record.state),
          record.id,
        );
      this.db.prepare("DELETE FROM game_players WHERE game_id = ?").run(record.id);
      const insertPlayer = this.db.prepare(
        `INSERT INTO game_players (game_id, player_id, user_id, name, seat, is_bot, score, is_winner, abandoned, joined_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      );
      for (const player of record.state.players) {
        insertPlayer.run(
          record.id,
          player.id,
          player.userId,
          player.name,
          player.seat,
          player.isBot ? 1 : 0,
          player.score,
          record.state.winnerIds.includes(player.id) ? 1 : 0,
          player.abandoned ? 1 : 0,
          player.joinedAt,
        );
      }
    });
    persist();
  }

  deleteGame(id: number): void {
    this.db.prepare("DELETE FROM games WHERE id = ?").run(id);
  }

  getGame(id: number): GameRecord | null {
    const row = this.db.prepare("SELECT * FROM games WHERE id = ?").get(id) as GameRow | undefined;
    return row ? this.rowToRecord(row) : null;
  }

  getActiveGames(): GameRecord[] {
    const rows = this.db
      .prepare("SELECT * FROM games WHERE status IN ('waiting', 'playing') ORDER BY created_at DESC")
      .all() as GameRow[];
    return rows.map((row) => this.rowToRecord(row));
  }

  getHistory(userId: number, limit = 50): HistoryResponse {
    const rows = this.db
      .prepare(
        `SELECT g.id, g.name, g.finished_at, g.state_json, gp.score, gp.is_winner, gp.abandoned
         FROM games g
         JOIN game_players gp ON gp.game_id = g.id
         WHERE gp.user_id = ? AND g.status = 'finished'
         ORDER BY g.finished_at DESC, g.id DESC
         LIMIT ?`,
      )
      .all(userId, limit) as Array<{
      id: number;
      name: string;
      finished_at: number | null;
      state_json: string;
      score: number;
      is_winner: number;
      abandoned: number;
    }>;

    const games: HistoryGame[] = rows.map((row) => {
      const state = JSON.parse(row.state_json) as GameState;
      const players = [...state.players].sort((a, b) => b.score - a.score || a.seat - b.seat);
      const myPlayer = players.find((p) => p.userId === userId);
      const myScore = myPlayer?.score ?? row.score;
      const placement = 1 + players.filter((p) => p.score > myScore).length;
      const roundDetails = (state.roundHistory ?? []).map((entry) => ({
        round: entry.round,
        clue: entry.clue,
        storyteller: state.players.find((p) => p.id === entry.storytellerId)?.name ?? "Storyteller",
        allOrNone: entry.allOrNone,
        correctCount: entry.correctCount,
        voterCount: entry.voterCount,
        soloFinder: Boolean(entry.soloFinder),
        points: state.players
          .filter((p) => (entry.points[p.id] ?? 0) > 0)
          .map((p) => ({ name: p.name, points: entry.points[p.id] ?? 0, isYou: p.userId === userId })),
      }));
      return {
        id: row.id,
        name: row.name,
        finishedAt: row.finished_at ?? state.finishedAt ?? 0,
        startedAt: state.startedAt,
        rounds: state.round,
        targetScore: state.targetScore,
        myScore,
        placement,
        won: row.is_winner === 1,
        abandoned: row.abandoned === 1,
        playerCount: players.length,
        roundDetails,
        players: players.map((p) => ({
          name: p.name,
          score: p.score,
          isWinner: state.winnerIds.includes(p.id),
          isBot: p.isBot,
          isYou: p.userId === userId,
        })),
      };
    });

    const gamesPlayed = games.length;
    const wins = games.filter((g) => g.won).length;
    const totalScore = games.reduce((sum, g) => sum + g.myScore, 0);
    const bestScore = games.reduce((max, g) => Math.max(max, g.myScore), 0);
    const stats: PlayerStats = {
      gamesPlayed,
      wins,
      winRate: gamesPlayed === 0 ? 0 : wins / gamesPlayed,
      bestScore,
      averageScore: gamesPlayed === 0 ? 0 : Math.round((totalScore / gamesPlayed) * 10) / 10,
      favoriteClue: null,
    };
    return { stats, games };
  }
}

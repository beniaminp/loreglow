import type { DeckThemeId } from "./cards";

export type GamePhase =
  | "waiting"
  | "storytelling"
  | "submitting"
  | "weaving"
  | "voting"
  | "reveal"
  | "finished";

export type TableStatus = "waiting" | "playing" | "finished";

export interface TablePlayerSummary {
  id: string;
  name: string;
  isBot: boolean;
  isHost: boolean;
  color: string;
}

export interface TableSummary {
  id: number;
  name: string;
  isPublic: boolean;
  status: TableStatus;
  maxPlayers: number;
  playerCount: number;
  targetScore: number;
  deckTheme: DeckThemeId;
  hostName: string | null;
  players: TablePlayerSummary[];
  createdAt: number;
  startedAt: number | null;
  finishedAt: number | null;
  isMember: boolean;
}

export interface PlayerView {
  id: string;
  name: string;
  seat: number;
  color: string;
  isBot: boolean;
  isHost: boolean;
  isYou: boolean;
  connected: boolean;
  autoPilot: boolean;
  abandoned: boolean;
  score: number;
  handCount: number;
  submittedCount: number;
  hasSubmitted: boolean;
  hasVoted: boolean;
  isStoryteller: boolean;
  isWinner: boolean;
}

export interface TableCardView {
  cardId: string;
  /** Null while voting is still secret. */
  ownerId: string | null;
  voterIds: string[];
  isOwn: boolean;
  isStorytellerCard: boolean;
}

export interface RoundHistoryEntry {
  round: number;
  clue: string;
  storytellerId: string;
  storytellerCardId: string;
  correctCount: number;
  voterCount: number;
  allOrNone: boolean;
  soloFinder: boolean;
  points: Record<string, number>;
}

export interface RoundResultView {
  round: number;
  clue: string;
  storytellerId: string;
  storytellerCardId: string;
  cards: Array<{ cardId: string; ownerId: string; voterIds: string[] }>;
  correctPlayerIds: string[];
  allOrNone: boolean;
  soloFinder: boolean;
  correctCount: number;
  voterCount: number;
  points: Record<string, number>;
  basePoints: Record<string, number>;
  bonuses: Record<string, number>;
}

export interface GameView {
  gameId: number;
  name: string;
  isPublic: boolean;
  phase: GamePhase;
  targetScore: number;
  deckTheme: DeckThemeId;
  maxPlayers: number;
  handSize: number;
  requiredSubmissions: number;
  round: number;
  hostPlayerId: string | null;
  players: PlayerView[];
  you: {
    playerId: string;
    isHost: boolean;
    isStoryteller: boolean;
    hand: string[];
    submitted: string[];
    voteFor: string | null;
    canAct: boolean;
    autoPilot: boolean;
  };
  storytellerId: string | null;
  clue: string | null;
  tableCards: TableCardView[];
  roundResult: RoundResultView | null;
  /** Completed rounds, oldest first. Useful for the end-of-game story recap. */
  roundHistory: RoundHistoryEntry[];
  winnerIds: string[];
  createdAt: number;
  startedAt: number | null;
  finishedAt: number | null;
  autoAdvanceAt: number | null;
  serverNow: number;
}

export interface LobbyPayload {
  tables: TableSummary[];
  activeTableId: number | null;
}

export interface HistoryRound {
  round: number;
  clue: string;
  storyteller: string;
  allOrNone: boolean;
  correctCount: number;
  voterCount: number;
  soloFinder: boolean;
  points: Array<{ name: string; points: number; isYou: boolean }>;
}

export interface HistoryGame {
  id: number;
  name: string;
  finishedAt: number;
  startedAt: number | null;
  rounds: number;
  targetScore: number;
  myScore: number;
  placement: number;
  won: boolean;
  abandoned: boolean;
  playerCount: number;
  roundDetails: HistoryRound[];
  players: Array<{
    name: string;
    score: number;
    isWinner: boolean;
    isBot: boolean;
    isYou: boolean;
  }>;
}

export interface PlayerStats {
  gamesPlayed: number;
  wins: number;
  winRate: number;
  bestScore: number;
  averageScore: number;
  favoriteClue?: string | null;
}

export interface HistoryResponse {
  stats: PlayerStats;
  games: HistoryGame[];
}

export interface AuthUser {
  id: number;
  username: string;
  displayName: string;
  createdAt: number;
}

import { SEAT_THEMES, TARGET_SCORE, THREE_PLAYER_TARGET_SCORE } from "../../../shared/cards";
import type {
  GameView,
  PlayerView,
  RoundResultView,
  TableCardView,
  TablePlayerSummary,
  TableStatus,
  TableSummary,
} from "../../../shared/types";
import {
  GamePlayer,
  GameState,
  playerForUser,
  sortPlayers,
} from "./engine";

export interface GameRecord {
  id: number;
  name: string;
  maxPlayers: number;
  isPublic: boolean;
  status: TableStatus;
  createdByUserId: number | null;
  createdAt: number;
  updatedAt: number;
  state: GameState;
}

/**
 * Before a game starts, show the target the table would use if it started now:
 * 15 light with exactly three players (or a three-seat table), otherwise 25.
 */
export function displayTargetScore(state: GameState): number {
  if (state.phase !== "waiting") return state.targetScore;
  if (state.targetScoreOverride) return state.targetScoreOverride;
  const projected = state.players.length === 3 || (state.maxPlayers === 3 && state.players.length < 3);
  return projected ? THREE_PLAYER_TARGET_SCORE : TARGET_SCORE;
}

export function seatColor(seat: number): string {
  return SEAT_THEMES[seat % SEAT_THEMES.length].color;
}

export function summaryPlayer(player: GamePlayer): TablePlayerSummary {
  return {
    id: player.id,
    name: player.name,
    isBot: player.isBot,
    isHost: player.isHost,
    color: seatColor(player.seat),
  };
}

export function buildTableSummary(record: GameRecord, viewerUserId: number | null): TableSummary {
  const state = record.state;
  const host = state.players.find((p) => p.isHost) ?? state.players.find((p) => p.id === state.hostPlayerId);
  return {
    id: record.id,
    name: record.name,
    isPublic: record.isPublic,
    status: record.status,
    maxPlayers: record.maxPlayers,
    playerCount: state.players.length,
    targetScore: displayTargetScore(state),
    deckTheme: state.deckTheme ?? "all",
    hostName: host?.name ?? null,
    players: sortPlayers(state.players).map(summaryPlayer),
    createdAt: record.createdAt,
    startedAt: state.startedAt,
    finishedAt: state.finishedAt,
    isMember:
      viewerUserId !== null &&
      state.players.some((p) => p.userId === viewerUserId && !p.abandoned),
  };
}

export function playerView(
  state: GameState,
  player: GamePlayer,
  viewer: GamePlayer,
): PlayerView {
  const isStoryteller = state.storytellerId === player.id;
  const hasSubmitted =
    state.phase === "waiting"
      ? false
      : isStoryteller
        ? state.phase !== "storytelling"
        : player.submitted.length > 0;
  return {
    id: player.id,
    name: player.name,
    seat: player.seat,
    color: seatColor(player.seat),
    isBot: player.isBot,
    isHost: state.hostPlayerId === player.id,
    isYou: player.id === viewer.id,
    connected: player.connected,
    autoPilot: player.autoPilot,
    abandoned: player.abandoned,
    score: player.score,
    handCount: player.hand.length,
    submittedCount: player.submitted.length,
    hasSubmitted,
    hasVoted: player.voteFor !== null,
    isStoryteller,
    isWinner: state.winnerIds.includes(player.id),
  };
}

export function buildGameView(record: GameRecord, userId: number): GameView {
  const state = record.state;
  const viewer = playerForUser(state, userId);
  if (!viewer) throw new Error("Viewer is not seated at this table");

  const phase = state.phase;
  const revealLike = phase === "reveal" || phase === "finished";
  const result: RoundResultView | null =
    revealLike && state.roundResult ? { ...state.roundResult } : null;

  let tableCards: TableCardView[] = [];
  if (phase === "voting" || phase === "weaving") {
    // During the Weave beat and secret voting, nobody sees who owns which card.
    tableCards = state.tableCards.map((card) => ({
      cardId: card.cardId,
      ownerId: null,
      voterIds: [],
      isOwn: phase === "voting" && card.ownerId === viewer.id,
      isStorytellerCard: false,
    }));
  } else if (revealLike && result) {
    tableCards = result.cards.map((card) => ({
      cardId: card.cardId,
      ownerId: card.ownerId,
      voterIds: [...card.voterIds],
      isOwn: card.ownerId === viewer.id,
      isStorytellerCard: card.ownerId === result.storytellerId,
    }));
  }

  let canAct = false;
  if (!viewer.autoPilot) {
    if (phase === "storytelling") canAct = viewer.id === state.storytellerId;
    if (phase === "submitting") {
      canAct = viewer.id !== state.storytellerId && viewer.submitted.length === 0;
    }
    if (phase === "voting") {
      canAct = viewer.id !== state.storytellerId && viewer.voteFor === null;
    }
  }
  if (phase === "waiting" || phase === "reveal" || phase === "finished") canAct = false;

  return {
    gameId: record.id,
    name: record.name,
    isPublic: record.isPublic,
    phase,
    targetScore: displayTargetScore(state),
    deckTheme: state.deckTheme ?? "all",
    maxPlayers: record.maxPlayers,
    handSize: state.handSize,
    requiredSubmissions: state.requiredSubmissions,
    round: state.round,
    hostPlayerId: state.hostPlayerId,
    players: sortPlayers(state.players).map((p) => playerView(state, p, viewer)),
    you: {
      playerId: viewer.id,
      isHost: state.hostPlayerId === viewer.id,
      isStoryteller: viewer.id === state.storytellerId,
      hand: [...viewer.hand],
      submitted: [...viewer.submitted],
      voteFor: viewer.voteFor,
      canAct,
      autoPilot: viewer.autoPilot,
    },
    storytellerId: state.storytellerId,
    clue: phase === "storytelling" || phase === "waiting" ? null : state.clue,
    tableCards,
    roundResult: result,
    roundHistory: (state.roundHistory ?? []).map((entry) => ({ ...entry, points: { ...entry.points } })),
    winnerIds: [...state.winnerIds],
    createdAt: state.createdAt,
    startedAt: state.startedAt,
    finishedAt: state.finishedAt,
    autoAdvanceAt: state.autoAdvanceAt,
    serverNow: Date.now(),
  };
}

import {
  CARDS,
  HAND_SIZE,
  MAX_PLAYERS,
  MIN_PLAYERS,
  TARGET_SCORE,
  WEAVE_SECONDS,
  cardsForDeck,
  getCard,
  targetScoreForPlayers,
  type DeckThemeId,
} from "../../../shared/cards";
import type { GamePhase, RoundHistoryEntry } from "../../../shared/types";

export type { GamePhase };

export type Rng = () => number;

export class GameError extends Error {
  code: string;
  status: number;
  data?: Record<string, unknown>;

  constructor(code: string, message: string, status = 400, data?: Record<string, unknown>) {
    super(message);
    this.name = "GameError";
    this.code = code;
    this.status = status;
    this.data = data;
  }
}

export interface GamePlayer {
  id: string;
  userId: number | null;
  name: string;
  seat: number;
  isBot: boolean;
  isHost: boolean;
  connected: boolean;
  autoPilot: boolean;
  abandoned: boolean;
  score: number;
  hand: string[];
  submitted: string[];
  voteFor: string | null;
  joinedAt: number;
}

export interface TableCard {
  cardId: string;
  ownerId: string;
}

export interface RevealedCard {
  cardId: string;
  ownerId: string;
  voterIds: string[];
}

export interface RoundResult {
  round: number;
  clue: string;
  storytellerId: string;
  storytellerCardId: string;
  cards: RevealedCard[];
  correctPlayerIds: string[];
  allOrNone: boolean;
  soloFinder: boolean;
  correctCount: number;
  voterCount: number;
  points: Record<string, number>;
  basePoints: Record<string, number>;
  bonuses: Record<string, number>;
}

export interface GameState {
  phase: GamePhase;
  targetScore: number;
  /** When set (tests only), overrides the standard 25 / 15-point race. */
  targetScoreOverride: number | null;
  /** Which collection the draw pile is built from. */
  deckTheme: DeckThemeId;
  maxPlayers: number;
  handSize: number;
  requiredSubmissions: number;
  players: GamePlayer[];
  nextPlayerSeq: number;
  hostPlayerId: string | null;
  round: number;
  storytellerId: string | null;
  clue: string | null;
  storytellerCardId: string | null;
  tableCards: TableCard[];
  roundResult: RoundResult | null;
  roundHistory: RoundHistoryEntry[];
  deck: string[];
  discard: string[];
  winnerIds: string[];
  createdAt: number;
  startedAt: number | null;
  finishedAt: number | null;
  autoAdvanceAt: number | null;
}

export function createWaitingState(
  maxPlayers: number,
  now = Date.now(),
  targetScoreOverride: number | null = null,
  deckTheme: DeckThemeId = "all",
): GameState {
  if (!Number.isInteger(maxPlayers) || maxPlayers < MIN_PLAYERS || maxPlayers > MAX_PLAYERS) {
    throw new GameError("INVALID_MAX_PLAYERS", `Tables must seat ${MIN_PLAYERS}–${MAX_PLAYERS} players.`);
  }
  const deckSize = cardsForDeck(deckTheme).length;
  if (deckSize < maxPlayers * HAND_SIZE) {
    throw new GameError("DECK_TOO_SMALL", "That deck does not have enough cards for this table size.");
  }
  return {
    phase: "waiting",
    targetScore: targetScoreOverride ?? TARGET_SCORE,
    targetScoreOverride,
    deckTheme,
    maxPlayers,
    handSize: HAND_SIZE,
    requiredSubmissions: 1,
    players: [],
    nextPlayerSeq: 1,
    hostPlayerId: null,
    round: 0,
    storytellerId: null,
    clue: null,
    storytellerCardId: null,
    tableCards: [],
    roundResult: null,
    roundHistory: [],
    deck: [],
    discard: [],
    winnerIds: [],
    createdAt: now,
    startedAt: null,
    finishedAt: null,
    autoAdvanceAt: null,
  };
}

export function sortPlayers(players: GamePlayer[]): GamePlayer[] {
  return [...players].sort((a, b) => a.seat - b.seat);
}

export function getPlayer(state: GameState, playerId: string): GamePlayer | undefined {
  return state.players.find((p) => p.id === playerId);
}

export function requirePlayer(state: GameState, playerId: string): GamePlayer {
  const player = getPlayer(state, playerId);
  if (!player) throw new GameError("PLAYER_NOT_FOUND", "You are not seated at this table.", 403);
  return player;
}

export function playerForUser(state: GameState, userId: number): GamePlayer | undefined {
  return state.players.find((p) => p.userId === userId);
}

export function shuffle<T>(items: T[], rng: Rng = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function freeSeat(state: GameState): number | null {
  const taken = new Set(state.players.map((p) => p.seat));
  for (let seat = 0; seat < state.maxPlayers; seat++) {
    if (!taken.has(seat)) return seat;
  }
  return null;
}

function newPlayer(
  state: GameState,
  input: { userId: number | null; name: string; isBot: boolean; now: number },
): GamePlayer {
  if (state.phase !== "waiting") {
    throw new GameError("ALREADY_STARTED", "This game has already started.", 409);
  }
  if (state.players.length >= state.maxPlayers) {
    throw new GameError("TABLE_FULL", "This table is full.", 409);
  }
  if (input.userId !== null && state.players.some((p) => p.userId === input.userId)) {
    throw new GameError("ALREADY_SEATED", "You are already seated at this table.", 409);
  }
  const seat = freeSeat(state);
  if (seat === null) throw new GameError("TABLE_FULL", "This table is full.", 409);
  const player: GamePlayer = {
    id: `p${state.nextPlayerSeq++}`,
    userId: input.userId,
    name: input.name,
    seat,
    isBot: input.isBot,
    isHost: false,
    connected: true,
    autoPilot: false,
    abandoned: false,
    score: 0,
    hand: [],
    submitted: [],
    voteFor: null,
    joinedAt: input.now,
  };
  state.players.push(player);
  state.players = sortPlayers(state.players);
  if (state.hostPlayerId === null) {
    state.hostPlayerId = player.id;
    player.isHost = true;
  }
  return player;
}

export function addHumanPlayer(
  state: GameState,
  input: { userId: number; name: string; now?: number },
): GamePlayer {
  return newPlayer(state, {
    userId: input.userId,
    name: input.name,
    isBot: false,
    now: input.now ?? Date.now(),
  });
}

export function addBotPlayer(
  state: GameState,
  input: { name: string; now?: number },
): GamePlayer {
  return newPlayer(state, {
    userId: null,
    name: input.name,
    isBot: true,
    now: input.now ?? Date.now(),
  });
}

function transferHost(state: GameState): void {
  for (const p of state.players) p.isHost = false;
  // Prefer a present human; never hand host controls to an abandoned seat.
  const humans = sortPlayers(state.players).filter((p) => !p.isBot && !p.abandoned);
  const nextHuman = humans.find((p) => p.connected) ?? humans[0];
  if (nextHuman) {
    nextHuman.isHost = true;
    state.hostPlayerId = nextHuman.id;
  } else {
    state.hostPlayerId = null;
  }
}

/**
 * Removes a player while the table is still waiting.
 * Returns true when no humans remain and the table should be deleted.
 */
export function removeWaitingPlayer(state: GameState, playerId: string): boolean {
  if (state.phase !== "waiting") {
    throw new GameError("ALREADY_STARTED", "The game has already started.", 409);
  }
  const player = requirePlayer(state, playerId);
  state.players = state.players.filter((p) => p.id !== playerId);
  if (player.isHost || state.hostPlayerId === playerId) transferHost(state);
  return !state.players.some((p) => !p.isBot);
}

/** Host-only removal of a computer player while waiting. */
export function removeBot(
  state: GameState,
  actorId: string,
  botPlayerId: string,
): void {
  if (state.phase !== "waiting") throw new GameError("ALREADY_STARTED", "The game has already started.", 409);
  const actor = requirePlayer(state, actorId);
  if (actor.id !== state.hostPlayerId) throw new GameError("HOST_ONLY", "Only the host can remove computer players.", 403);
  const bot = requirePlayer(state, botPlayerId);
  if (!bot.isBot) throw new GameError("NOT_A_BOT", "Only computer players can be removed.", 400);
  state.players = state.players.filter((p) => p.id !== botPlayerId);
}

/** A player leaves an active game and a computer takes over their seat. */
export function abandonPlayer(state: GameState, playerId: string): void {
  const player = requirePlayer(state, playerId);
  player.abandoned = true;
  player.connected = false;
  player.autoPilot = true;
  player.isHost = false;
  if (state.hostPlayerId === playerId) transferHost(state);
}

export function nextSeatWithHuman(state: GameState, afterSeat: number): GamePlayer | null {
  const ordered = sortPlayers(state.players);
  if (ordered.length === 0) return null;
  const after = ordered.filter((p) => p.seat > afterSeat).concat(ordered.filter((p) => p.seat <= afterSeat));
  return after.find((p) => !p.isBot && !p.abandoned) ?? null;
}

function deal(state: GameState): void {
  for (const player of sortPlayers(state.players)) {
    player.hand = [];
    player.submitted = [];
    player.voteFor = null;
  }
  for (let i = 0; i < state.handSize; i++) {
    for (const player of sortPlayers(state.players)) {
      const card = state.deck.pop();
      if (!card) throw new GameError("DECK_TOO_SMALL", "Not enough cards to deal.");
      player.hand.push(card);
    }
  }
}

export function startGame(
  state: GameState,
  actorId: string,
  now = Date.now(),
  rng: Rng = Math.random,
): void {
  if (state.phase !== "waiting") throw new GameError("ALREADY_STARTED", "This game has already started.", 409);
  const actor = requirePlayer(state, actorId);
  if (state.hostPlayerId !== actor.id) throw new GameError("HOST_ONLY", "Only the host can start the game.", 403);
  if (state.players.length < MIN_PLAYERS) {
    throw new GameError("NOT_ENOUGH_PLAYERS", `At least ${MIN_PLAYERS} players are needed. Add a computer player if friends are still joining.`);
  }
  if (state.players.length > MAX_PLAYERS) {
    throw new GameError("TOO_MANY_PLAYERS", `At most ${MAX_PLAYERS} players can sit at a table.`);
  }

  const count = state.players.length;
  state.handSize = HAND_SIZE;
  state.requiredSubmissions = 1;
  state.targetScore = targetScoreForPlayers(count, state.targetScoreOverride ?? null);
  state.round = 1;
  state.phase = "storytelling";
  state.startedAt = now;
  state.finishedAt = null;
  state.winnerIds = [];
  state.roundResult = null;
  state.roundHistory = [];
  state.tableCards = [];
  state.discard = [];
  state.clue = null;
  state.storytellerCardId = null;
  state.autoAdvanceAt = null;
  state.deckTheme = state.deckTheme ?? "all";
  state.deck = shuffle(
    cardsForDeck(state.deckTheme).map((card) => card.id),
    rng,
  );
  for (const player of state.players) {
    player.score = 0;
    player.abandoned = false;
  }
  deal(state);

  const host = getPlayer(state, actorId);
  state.storytellerId = host && !host.isBot ? host.id : sortPlayers(state.players)[0].id;
}

export function isStoryteller(state: GameState, playerId: string): boolean {
  return state.storytellerId === playerId;
}

function assertPlaying(state: GameState): void {
  if (state.phase === "waiting") throw new GameError("NOT_STARTED", "The game has not started yet.", 409);
  if (state.phase === "finished") throw new GameError("GAME_FINISHED", "This game has finished.", 409);
}

export function chooseStorytellerCard(
  state: GameState,
  actorId: string,
  cardId: string,
  rawClue: string,
): void {
  assertPlaying(state);
  if (state.phase !== "storytelling") {
    throw new GameError("WRONG_PHASE", "The Lorekeeper has already given a clue this round.", 409);
  }
  const actor = requirePlayer(state, actorId);
  if (state.storytellerId !== actorId) {
    throw new GameError("STORYTELLER_ONLY", "Only the Lorekeeper chooses a card and gives a clue.", 403);
  }
  if (!actor.hand.includes(cardId)) {
    throw new GameError("CARD_NOT_IN_HAND", "That card is not in your hand.");
  }
  const clue = rawClue.trim().replace(/\s+/g, " ");
  if (clue.length < 1) throw new GameError("CLUE_REQUIRED", "Give the other players a clue.");
  if (clue.length > 140) throw new GameError("CLUE_TOO_LONG", "Keep your clue to 140 characters or fewer.");

  actor.hand = actor.hand.filter((id) => id !== cardId);
  actor.submitted = [cardId];
  state.storytellerCardId = cardId;
  state.clue = clue;
  for (const player of state.players) player.voteFor = null;
  state.phase = "submitting";
}

export function requiredSubmissionsFor(_state: GameState): number {
  return 1;
}

export function submitCards(
  state: GameState,
  actorId: string,
  rawCardIds: string[],
  rng: Rng = Math.random,
  now = Date.now(),
): void {
  assertPlaying(state);
  if (state.phase !== "submitting") {
    throw new GameError("WRONG_PHASE", "The table is not accepting cards right now.", 409);
  }
  const actor = requirePlayer(state, actorId);
  if (actorId === state.storytellerId) {
    throw new GameError("STORYTELLER_CANNOT_SUBMIT", "The Lorekeeper does not submit an Echo.", 403);
  }
  if (actor.submitted.length > 0) {
    throw new GameError("ALREADY_SUBMITTED", "You already submitted your card for this round.", 409);
  }
  const required = requiredSubmissionsFor(state);
  const cardIds = [...new Set(rawCardIds)];
  if (cardIds.length !== rawCardIds.length) {
    throw new GameError("DUPLICATE_CARD", "Choose different cards.");
  }
  if (cardIds.length !== required) {
    throw new GameError("WRONG_CARD_COUNT", "Submit one card that matches the clue.");
  }
  for (const cardId of cardIds) {
    if (!actor.hand.includes(cardId)) {
      throw new GameError("CARD_NOT_IN_HAND", "One of those cards is not in your hand.");
    }
  }

  actor.hand = actor.hand.filter((id) => !cardIds.includes(id));
  actor.submitted = cardIds;

  const others = state.players.filter((p) => p.id !== state.storytellerId);
  if (others.every((p) => p.submitted.length === required)) {
    const tableCards: TableCard[] = [];
    if (!state.storytellerCardId) throw new GameError("MISSING_STORYTELLER_CARD", "The Lorekeeper has not chosen a card.");
    tableCards.push({ cardId: state.storytellerCardId, ownerId: state.storytellerId! });
    for (const player of sortPlayers(others)) {
      for (const cardId of player.submitted) tableCards.push({ cardId, ownerId: player.id });
    }
    state.tableCards = shuffle(tableCards, rng);
    state.roundResult = null;
    state.phase = "weaving";
    for (const player of state.players) player.voteFor = null;
    // Short, dramatic beat: cards are shuffled behind their backs before guessing opens.
    state.autoAdvanceAt = now + WEAVE_SECONDS * 1000;
  }
}

/** Ends the Weave beat and opens the guessing phase. Driven by the server timer. */
export function beginVoting(state: GameState): void {
  if (state.phase !== "weaving") {
    throw new GameError("WRONG_PHASE", "The cards are not being woven right now.", 409);
  }
  state.phase = "voting";
  state.autoAdvanceAt = null;
  for (const player of state.players) player.voteFor = null;
}

export function castVote(
  state: GameState,
  actorId: string,
  cardId: string,
  now = Date.now(),
): void {
  assertPlaying(state);
  if (state.phase !== "voting") {
    throw new GameError("WRONG_PHASE", "Voting is not open right now.", 409);
  }
  const actor = requirePlayer(state, actorId);
  if (actorId === state.storytellerId) {
    throw new GameError("STORYTELLER_CANNOT_VOTE", "The Lorekeeper does not guess.", 403);
  }
  if (actor.voteFor !== null) {
    throw new GameError("ALREADY_VOTED", "Your vote is already locked in.", 409);
  }
  const target = state.tableCards.find((card) => card.cardId === cardId);
  if (!target) throw new GameError("CARD_NOT_ON_TABLE", "That card is not on the table.");
  if (target.ownerId === actorId) {
    throw new GameError("OWN_CARD", "You cannot vote for your own card.");
  }
  actor.voteFor = cardId;

  const voters = state.players.filter((p) => p.id !== state.storytellerId);
  if (voters.every((p) => p.voteFor !== null)) {
    finalizeReveal(state, now);
  }
}

export function finalizeReveal(state: GameState, now = Date.now()): void {
  if (state.phase !== "voting") throw new GameError("WRONG_PHASE", "Voting is not open right now.", 409);
  const { storytellerId, storytellerCardId, clue } = state;
  if (!storytellerId || !storytellerCardId || !clue) {
    throw new GameError("INCOMPLETE_ROUND", "This round is missing its Lorekeeper card.");
  }
  const voters = state.players.filter((p) => p.id !== storytellerId);
  const correctPlayerIds = voters.filter((p) => p.voteFor === storytellerCardId).map((p) => p.id);
  const allOrNone = correctPlayerIds.length === 0 || correctPlayerIds.length === voters.length;
  const soloFinder = !allOrNone && correctPlayerIds.length === 1;

  const points: Record<string, number> = {};
  const basePoints: Record<string, number> = {};
  const bonuses: Record<string, number> = {};
  for (const player of state.players) {
    points[player.id] = 0;
    basePoints[player.id] = 0;
    bonuses[player.id] = 0;
  }

  if (allOrNone) {
    // Flat round: the Lorekeeper scores 0 and every Seeker takes 1 light. No Echo bonuses.
    for (const voter of voters) {
      basePoints[voter.id] = 1;
      points[voter.id] = 1;
    }
  } else {
    // Balanced clue: Lorekeeper 3, correct Seekers 2. If exactly one Seeker found it,
    // both get +1 (Lorekeeper 4, solo Seeker 3). Every Echo earns its owner 1 per vote.
    const keeperBase = soloFinder ? 4 : 3;
    const correctBase = soloFinder ? 3 : 2;
    basePoints[storytellerId] = keeperBase;
    points[storytellerId] = keeperBase;
    for (const voter of voters) {
      if (correctPlayerIds.includes(voter.id)) {
        basePoints[voter.id] = correctBase;
        points[voter.id] = correctBase;
      }
    }
    for (const card of state.tableCards) {
      if (card.ownerId === storytellerId) continue;
      const bonus = voters.filter((v) => v.voteFor === card.cardId).length;
      bonuses[card.ownerId] = (bonuses[card.ownerId] ?? 0) + bonus;
    }
    for (const voter of voters) {
      points[voter.id] += bonuses[voter.id] ?? 0;
    }
  }

  for (const player of state.players) player.score += points[player.id] ?? 0;

  const cards: RevealedCard[] = state.tableCards.map((card) => ({
    cardId: card.cardId,
    ownerId: card.ownerId,
    voterIds: voters.filter((v) => v.voteFor === card.cardId).map((v) => v.id),
  }));

  state.roundResult = {
    round: state.round,
    clue,
    storytellerId,
    storytellerCardId,
    cards,
    correctPlayerIds,
    allOrNone,
    soloFinder,
    correctCount: correctPlayerIds.length,
    voterCount: voters.length,
    points,
    basePoints,
    bonuses,
  };
  if (!state.roundHistory) state.roundHistory = [];
  state.roundHistory.push({
    round: state.round,
    clue,
    storytellerId,
    storytellerCardId,
    correctCount: correctPlayerIds.length,
    voterCount: voters.length,
    allOrNone,
    soloFinder,
    points: { ...points },
  });

  const maxScore = Math.max(...state.players.map((p) => p.score));
  if (maxScore >= state.targetScore) {
    state.winnerIds = state.players.filter((p) => p.score === maxScore).map((p) => p.id);
    state.phase = "finished";
    state.finishedAt = now;
    state.autoAdvanceAt = null;
  } else {
    state.phase = "reveal";
    state.autoAdvanceAt = now + 10_000;
  }
}

export function nextStoryteller(state: GameState): string {
  const ordered = sortPlayers(state.players);
  const current = ordered.find((p) => p.id === state.storytellerId);
  if (!current) return ordered[0].id;
  for (let offset = 1; offset <= ordered.length; offset++) {
    const candidate = ordered[(ordered.indexOf(current) + offset) % ordered.length];
    if (candidate) return candidate.id;
  }
  return ordered[0].id;
}

export function refillHands(state: GameState, rng: Rng = Math.random): void {
  for (const player of sortPlayers(state.players)) {
    while (player.hand.length < state.handSize) {
      if (state.deck.length === 0) {
        if (state.discard.length === 0) {
          throw new GameError("DECK_EXHAUSTED", "No cards remain to draw.");
        }
        state.deck = shuffle(state.discard, rng);
        state.discard = [];
      }
      const card = state.deck.pop();
      if (card) player.hand.push(card);
    }
  }
}

export function advanceRound(state: GameState, rng: Rng = Math.random): void {
  if (state.phase !== "reveal") {
    throw new GameError("WRONG_PHASE", "The next round can only begin after a reveal.", 409);
  }
  for (const card of state.tableCards) state.discard.push(card.cardId);
  state.tableCards = [];
  state.clue = null;
  state.storytellerCardId = null;
  state.roundResult = null;
  state.autoAdvanceAt = null;
  for (const player of state.players) {
    player.submitted = [];
    player.voteFor = null;
  }
  refillHands(state, rng);
  state.storytellerId = nextStoryteller(state);
  state.round += 1;
  state.phase = "storytelling";
}

export function pendingActorIds(state: GameState): string[] {
  switch (state.phase) {
    case "storytelling":
      return state.storytellerId ? [state.storytellerId] : [];
    case "submitting":
      return state.players
        .filter((p) => p.id !== state.storytellerId && p.submitted.length === 0)
        .map((p) => p.id);
    case "voting":
      return state.players
        .filter((p) => p.id !== state.storytellerId && p.voteFor === null)
        .map((p) => p.id);
    default:
      return [];
  }
}

/**
 * Makes a disconnected human's seat computer-controlled.
 * The player keeps their account, name and score; it is still their game.
 */
export function enableAutoPilot(state: GameState, playerId: string): boolean {
  if (state.phase === "waiting" || state.phase === "finished") return false;
  const player = getPlayer(state, playerId);
  if (!player || player.isBot || player.autoPilot) return false;
  player.autoPilot = true;
  player.connected = false;
  return true;
}

export function disableAutoPilot(state: GameState, playerId: string): boolean {
  const player = getPlayer(state, playerId);
  if (!player || player.isBot || !player.autoPilot) return false;
  player.autoPilot = false;
  return true;
}

export function publicCardIds(state: GameState): string[] {
  return state.tableCards.map((card) => card.cardId);
}

export function validateClueText(clue: string): string {
  const cleaned = clue.trim().replace(/\s+/g, " ");
  if (!cleaned) throw new GameError("CLUE_REQUIRED", "Give the other players a clue.");
  if (cleaned.length > 140) throw new GameError("CLUE_TOO_LONG", "Keep your clue to 140 characters or fewer.");
  return cleaned;
}

export function cardTitle(cardId: string): string {
  return getCard(cardId).title;
}

/** Number of cards in the draw pool for a deck theme (used by tests and validation). */
export function deckSizeFor(theme: DeckThemeId): number {
  return cardsForDeck(theme).length;
}

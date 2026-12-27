/** Quick reactions players can send to the table. Keep this list short and friendly. */
export const REACTIONS = ["😄", "😮", "🤔", "👏", "🔥", "💜"] as const;

export type ReactionEmoji = (typeof REACTIONS)[number];

export function isReactionEmoji(value: string): value is ReactionEmoji {
  return (REACTIONS as readonly string[]).includes(value);
}

export interface ReactionEvent {
  id: string;
  gameId: number;
  playerId: string;
  playerName: string;
  emoji: ReactionEmoji;
  at: number;
}

export interface RematchEvent {
  oldGameId: number;
  newGameId: number;
  byPlayerId: string;
  byName: string;
}

import { Quote } from "lucide-react";
import type { GameView } from "../../../shared/types";
import { LumenToken } from "../LumenToken";

export function ClueBanner({
  view,
  compact = false,
}: {
  view: GameView;
  compact?: boolean;
}) {
  if (!view.clue) return null;
  const storyteller = view.players.find((p) => p.isStoryteller);
  return (
    <div className={`clue-banner ${compact ? "clue-banner--compact" : ""}`}>
      <span className="clue-banner__mark" aria-hidden="true">
        <Quote size={18} fill="currentColor" />
      </span>
      <div className="clue-banner__content">
        <span className="clue-banner__label">The clue</span>
        <blockquote>{view.clue}</blockquote>
      </div>
      {storyteller && (
        <div className="clue-banner__by" title={`Clue by ${storyteller.name}`}>
          <LumenToken color={storyteller.color} size={compact ? 24 : 30} />
          <span>
            <small>Lorekeeper</small>
            <strong>{storyteller.isYou ? "You" : storyteller.name}</strong>
          </span>
        </div>
      )}
    </div>
  );
}

import { ArrowRight, Clock3, Crown, Eye, EyeOff, Sparkles, Star } from "lucide-react";
import type { GameView, PlayerView, RoundResultView } from "../../../shared/types";
import { LumenToken } from "../LumenToken";
import { StoryCard } from "../StoryCard";
import { Spinner } from "../Spinner";

interface RevealViewProps {
  view: GameView;
  isHost: boolean;
  onContinue: () => void;
  continuing: boolean;
  countdown: number;
  progress: number;
}

function pointNote(player: PlayerView, result: RoundResultView): string {
  if (result.allOrNone) {
    if (player.isStoryteller) {
      return result.correctCount === 0
        ? "Lorekeeper · nobody found the card, 0"
        : "Lorekeeper · everyone found the card, 0";
    }
    return result.correctCount === 0 ? "Missed it · flat round +1" : "Found it · flat round +1";
  }
  const parts: string[] = [];
  if (player.isStoryteller) {
    return result.soloFinder ? "Lorekeeper · base +3 & solo bonus +1" : "Lorekeeper · base +3";
  }
  if (result.correctPlayerIds.includes(player.id)) {
    parts.push(result.soloFinder ? "Solo finder · base +2 & solo bonus +1" : "Found it · base +2");
  }
  const bonus = result.bonuses[player.id] ?? 0;
  if (bonus > 0) parts.push(`${bonus} Echo ${bonus === 1 ? "vote" : "votes"} +${bonus}`);
  return parts.length > 0 ? parts.join(" · ") : "No light this round";
}

export function RevealView({
  view,
  isHost,
  onContinue,
  continuing,
  countdown,
  progress,
}: RevealViewProps) {
  const result = view.roundResult;
  if (!result) return null;

  const players = [...view.players].sort((a, b) => a.seat - b.seat);
  const byId = new Map(players.map((player) => [player.id, player]));
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score || a.seat - b.seat);

  const nobody = result.correctCount === 0;
  const everybody = result.correctCount === result.voterCount;
  const bannerTone = result.allOrNone ? (nobody ? "miss" : "all") : "some";
  const bannerTitle = result.allOrNone
    ? nobody
      ? "Nobody found the Lorekeeper's card."
      : "Everybody found the Lorekeeper's card!"
    : `${result.correctCount} of ${result.voterCount} Seekers found the Lorekeeper's card.`;
  const bannerText = result.allOrNone
    ? "A clue off the path. The Lorekeeper scores 0; every Seeker takes 1 light. No Echo bonuses apply."
    : result.soloFinder
      ? "Exactly one Seeker found it! Solo bonus: Lorekeeper +4, solo Seeker +3, and every Echo earns 1 per vote."
      : "A beautifully balanced clue. Lorekeeper +3, each correct Seeker +2, and Echoes earn 1 per vote.";
  const BannerIcon = result.allOrNone ? (nobody ? EyeOff : Eye) : Sparkles;

  return (
    <div className="reveal-view">
      <div className={`result-banner result-banner--${bannerTone}`}>
        <span className="result-banner__icon">
          <BannerIcon size={22} aria-hidden="true" />
        </span>
        <div>
          <h2>{bannerTitle}</h2>
          <p>{bannerText}</p>
        </div>
        <div className="result-banner__scores">
          <span className="result-banner__label">Top scores</span>
          <div>
            {sortedPlayers.slice(0, 3).map((player) => (
              <span key={player.id} className="result-banner__score">
                <LumenToken color={player.color} size={22} />
                {player.score}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="reveal-grid" aria-label="Revealed cards and guesses">
        {view.tableCards.map((card, index) => {
          const owner = card.ownerId ? byId.get(card.ownerId) : undefined;
          const voters = card.voterIds.map((id) => byId.get(id)).filter((p): p is PlayerView => Boolean(p));
          const ownerBonus = card.ownerId ? (result.bonuses[card.ownerId] ?? 0) : 0;
          const isStory = card.isStorytellerCard;
          return (
            <article key={card.cardId} className={`reveal-card ${isStory ? "reveal-card--story" : ""}`}>
              <StoryCard
                cardId={card.cardId}
                badgeNumber={index + 1}
                showTitleAlways
                cornerBadge={
                  isStory ? (
                    <span className="card-ribbon card-ribbon--story">
                      <Crown size={11} aria-hidden="true" /> Lorekeeper
                    </span>
                  ) : ownerBonus > 0 ? (
                    <span className="card-ribbon card-ribbon--bonus">
                      <Star size={11} fill="currentColor" aria-hidden="true" /> +{ownerBonus} bonus
                    </span>
                  ) : undefined
                }
              />
              <div className="reveal-card__meta">
                {owner && (
                  <div className="reveal-card__owner">
                    <LumenToken color={owner.color} size={20} />
                    <span>
                      <strong>{owner.name}</strong>
                      {owner.isYou ? " (you)" : ""}
                    </span>
                    <span className={`reveal-card__role ${isStory ? "is-story" : ""}`}>
                      {isStory ? "Lorekeeper's card" : "Echo"}
                    </span>
                    <span className={`reveal-card__pts ${result.points[owner.id] > 0 ? "has-pts" : ""}`}>
                      +{result.points[owner.id] ?? 0}
                    </span>
                  </div>
                )}
                <div className="reveal-card__votes">
                  <span className="reveal-card__votes-label">Guesses</span>
                  {voters.length === 0 ? (
                    <span className="voter-empty">No one guessed here</span>
                  ) : (
                    <span className="voter-list">
                      {voters.map((voter) => (
                        <span key={voter.id} className="voter-chip" title={voter.name}>
                          <LumenToken color={voter.color} size={20} />
                          <span>
                            {voter.name}
                            {voter.isYou ? " (you)" : ""}
                          </span>
                        </span>
                      ))}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="points-panel">
        <div className="points-panel__head">
          <h3>Light this round</h3>
          <span>
            Round {result.round} · clue “{result.clue}”
          </span>
        </div>
        <ul className="points-list">
          {players.map((player) => {
            const points = result.points[player.id] ?? 0;
            return (
              <li
                key={player.id}
                className={`points-row ${player.isYou ? "is-you" : ""} ${points > 0 ? "has-points" : ""}`}
              >
                <LumenToken color={player.color} size={28} />
                <span className="points-row__name">
                  {player.name}
                  {player.isYou && <em>you</em>}
                </span>
                <span className="points-row__note">{pointNote(player, result)}</span>
                <span className={`points-row__total ${points === 0 ? "is-zero" : ""}`}>
                  {points > 0 ? `+${points}` : "0"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="reveal-footer">
        <div className="reveal-footer__timer">
          <span className="reveal-footer__timer-label">
            <Clock3 size={15} aria-hidden="true" />
            {countdown <= 0 ? "Starting the next round…" : `Next round in ${countdown}s`}
          </span>
          <div className="timer-bar" aria-hidden="true">
            <span style={{ width: `${Math.round(Math.min(1, Math.max(0, progress)) * 100)}%` }} />
          </div>
        </div>
        {isHost ? (
          <button type="button" className="btn btn--primary" onClick={onContinue} disabled={continuing}>
            {continuing ? <Spinner size={16} /> : <ArrowRight size={17} aria-hidden="true" />}
            {continuing ? "Shuffling…" : "Next round now"}
          </button>
        ) : (
          <span className="reveal-footer__wait">
            <Spinner size={15} /> The next Lorekeeper is getting ready
          </span>
        )}
      </div>
    </div>
  );
}

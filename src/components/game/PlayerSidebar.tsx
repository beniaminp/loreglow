import { Bot, Check, Crown, Eye, Lock, MoonStar, Sparkles, Vote, WifiOff } from "lucide-react";
import type { GameView, PlayerView } from "../../../shared/types";
import { LumenToken } from "../LumenToken";

interface PlayerStatus {
  label: string;
  tone: "active" | "done" | "idle" | "gold";
}

function statusFor(view: GameView, player: PlayerView): PlayerStatus | null {
  const isThinking = player.isBot || player.autoPilot;
  switch (view.phase) {
    case "storytelling":
      return player.isStoryteller
        ? { label: isThinking ? "Choosing a clue…" : "Choosing a clue", tone: "active" }
        : { label: "Waiting", tone: "idle" };
    case "submitting":
      if (player.isStoryteller) return { label: "Clue given", tone: "done" };
      if (player.hasSubmitted) return { label: "Echo in", tone: "done" };
      return { label: isThinking ? "Thinking…" : "Choosing an Echo", tone: "active" };
    case "weaving":
      return { label: "Weaving…", tone: "active" };
    case "voting":
      if (player.isStoryteller) return { label: "Watching", tone: "idle" };
      if (player.hasVoted) return { label: "Guessed", tone: "done" };
      return { label: isThinking ? "Thinking…" : "Guessing", tone: "active" };
    case "reveal":
      return player.isStoryteller ? { label: "Lorekeeper", tone: "gold" } : null;
    case "finished":
      return player.isWinner ? { label: "Winner", tone: "gold" } : null;
    default:
      return null;
  }
}

export function PlayerSidebar({ view }: { view: GameView }) {
  const players = [...view.players].sort((a, b) => a.seat - b.seat);
  return (
    <aside className="game-sidebar" aria-label="Players and scores">
      <div className="game-sidebar__head">
        <div>
          <span className="game-sidebar__eyebrow">At the table</span>
          <h2>Scoreboard</h2>
        </div>
        <span className="game-sidebar__target">
          <MoonStar size={13} aria-hidden="true" /> First to {view.targetScore}
        </span>
      </div>

      <ul className="score-list">
        {players.map((player) => {
          const status = statusFor(view, player);
          const progress = Math.min(100, Math.round((player.score / view.targetScore) * 100));
          return (
            <li
              key={player.id}
              className={`score-row ${player.isYou ? "is-you" : ""} ${player.isStoryteller ? "is-storyteller" : ""}`}
            >
              <div className="score-row__avatar">
                <LumenToken color={player.color} size={36} />
                {player.isStoryteller && (
                  <span className="score-row__crown" title="Lorekeeper">
                    <Crown size={11} aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="score-row__main">
                <div className="score-row__top">
                  <span className="score-row__name">
                    {player.name}
                    {player.isYou && <em>you</em>}
                    {player.isBot && <Bot size={12} aria-label="Computer player" />}
                    {!player.isBot && player.autoPilot && <span className="mini-flag mini-flag--amber">Autopilot</span>}
                    {!player.isBot && !player.autoPilot && !player.connected && (
                      <span className="mini-flag mini-flag--muted" title="Disconnected">
                        <WifiOff size={11} aria-label="Away" />
                      </span>
                    )}
                  </span>
                  <span className="score-row__score" aria-label={`${player.score} light`}>
                    {player.score}
                  </span>
                </div>
                <div className="score-row__progress" aria-hidden="true">
                  <span style={{ width: `${progress}%`, background: player.color }} />
                </div>
                {status && (
                  <span className={`score-status score-status--${status.tone}`}>
                    {status.tone === "done" && <Check size={11} strokeWidth={3} aria-hidden="true" />}
                    {status.tone === "active" && <span className="score-status__pulse" aria-hidden="true" />}
                    {status.label === "Guessed" && <Lock size={10} aria-hidden="true" />}
                    {status.label === "Winner" && <Sparkles size={11} aria-hidden="true" />}
                    {status.label === "Watching" && <Eye size={11} aria-hidden="true" />}
                    {status.label}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="game-sidebar__foot">
        <Vote size={13} aria-hidden="true" />
        <span>
          {players.length === 3
            ? `Three-player table · first to ${view.targetScore} light.`
            : `${players.length} weavers · ${view.handSize} cards each · first to ${view.targetScore}.`}
        </span>
      </div>
    </aside>
  );
}

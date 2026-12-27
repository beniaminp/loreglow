import { Bot, Check, Crown, Eye, Lock, MoonStar, Sparkles, Vote, WifiOff } from "lucide-react";
import type { GameView, PlayerView } from "../../../shared/types";
import { LumenToken } from "../LumenToken";
import { useI18n } from "../../i18n/LanguageContext";

type StatusIcon = "lock" | "sparkles" | "eye";

interface PlayerStatus {
  label: string;
  tone: "active" | "done" | "idle" | "gold";
  icon?: StatusIcon;
}

function statusFor(view: GameView, player: PlayerView, t: (key: string) => string): PlayerStatus | null {
  const isThinking = player.isBot || player.autoPilot;
  switch (view.phase) {
    case "storytelling":
      return player.isStoryteller
        ? { label: isThinking ? t("Choosing a clue…") : t("Choosing a clue"), tone: "active" }
        : { label: t("Waiting"), tone: "idle" };
    case "submitting":
      if (player.isStoryteller) return { label: t("Clue given"), tone: "done" };
      if (player.hasSubmitted) return { label: t("Echo in"), tone: "done" };
      return { label: isThinking ? t("Thinking…") : t("Choosing an Echo"), tone: "active" };
    case "weaving":
      return { label: t("Weaving…"), tone: "active" };
    case "voting":
      if (player.isStoryteller) return { label: t("Watching"), tone: "idle", icon: "eye" };
      if (player.hasVoted) return { label: t("Guessed"), tone: "done", icon: "lock" };
      return { label: isThinking ? t("Thinking…") : t("Guessing"), tone: "active" };
    case "reveal":
      return player.isStoryteller ? { label: t("Lorekeeper"), tone: "gold" } : null;
    case "finished":
      return player.isWinner ? { label: t("Winner"), tone: "gold", icon: "sparkles" } : null;
    default:
      return null;
  }
}

export function PlayerSidebar({ view }: { view: GameView }) {
  const { t } = useI18n();
  const players = [...view.players].sort((a, b) => a.seat - b.seat);
  return (
    <aside className="game-sidebar" aria-label={t("Players and scores")}>
      <div className="game-sidebar__head">
        <div>
          <span className="game-sidebar__eyebrow">{t("At the table")}</span>
          <h2>{t("Scoreboard")}</h2>
        </div>
        <span className="game-sidebar__target">
          <MoonStar size={13} aria-hidden="true" /> {t("First to {target}", { target: view.targetScore })}
        </span>
      </div>

      <ul className="score-list">
        {players.map((player) => {
          const status = statusFor(view, player, t);
          const progress = Math.min(100, Math.round((player.score / view.targetScore) * 100));
          return (
            <li
              key={player.id}
              className={`score-row ${player.isYou ? "is-you" : ""} ${player.isStoryteller ? "is-storyteller" : ""}`}
            >
              <div className="score-row__avatar">
                <LumenToken color={player.color} size={36} />
                {player.isStoryteller && (
                  <span className="score-row__crown" title={t("Lorekeeper")}>
                    <Crown size={11} aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="score-row__main">
                <div className="score-row__top">
                  <span className="score-row__name">
                    {player.name}
                    {player.isYou && <em>{t("you")}</em>}
                    {player.isBot && <Bot size={12} aria-label={t("Computer player")} />}
                    {!player.isBot && player.autoPilot && <span className="mini-flag mini-flag--amber">{t("Autopilot")}</span>}
                    {!player.isBot && !player.autoPilot && !player.connected && (
                      <span className="mini-flag mini-flag--muted" title={t("Disconnected")}>
                        <WifiOff size={11} aria-label={t("Away")} />
                      </span>
                    )}
                  </span>
                  <span className="score-row__score" aria-label={t("{score} light", { score: player.score })}>
                    {player.score}
                  </span>
                </div>
                <div className="score-row__progress" aria-hidden="true">
                  <span style={{ width: `${progress}%`, background: player.color }} />
                </div>
                {status && (
                  <span className={`score-status score-status--${status.tone}`}>
                    {status.tone === "done" && !status.icon && <Check size={11} strokeWidth={3} aria-hidden="true" />}
                    {status.tone === "active" && <span className="score-status__pulse" aria-hidden="true" />}
                    {status.icon === "lock" && <Lock size={10} aria-hidden="true" />}
                    {status.icon === "sparkles" && <Sparkles size={11} aria-hidden="true" />}
                    {status.icon === "eye" && <Eye size={11} aria-hidden="true" />}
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
            ? t("Three-player table · first to {target} light.", { target: view.targetScore })
            : t("{players} weavers · {cards} cards each · first to {target}.", {
                players: players.length,
                cards: view.handSize,
                target: view.targetScore,
              })}
        </span>
      </div>
    </aside>
  );
}

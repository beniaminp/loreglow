import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  ChevronDown,
  Crown,
  History as HistoryIcon,
  Layers,
  RefreshCw,
  Sparkles,
  Target,
  Trophy,
  Users,
  WifiOff,
} from "lucide-react";
import type { HistoryGame, HistoryResponse } from "../../shared/types";
import { AppShell } from "../components/AppShell";
import { CardBack } from "../components/CardBack";
import { LumenToken } from "../components/LumenToken";
import { TranslatedText } from "../components/TranslatedText";
import { useAuth } from "../context/AuthContext";
import { useI18n } from "../i18n/LanguageContext";
import { api, ApiError } from "../lib/api";
import { formatDate, formatDateTime, formatPercent, formatPlacement } from "../lib/format";
import { SEAT_THEMES, getCard } from "../../shared/cards";

export function HistoryPage() {
  const { user } = useAuth();
  const { t, tp } = useI18n();
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  useEffect(() => {
    document.title = t("Your story so far · Loreglow");
  }, [t]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await api.getHistory());
    } catch (err) {
      setError(
        err instanceof ApiError ? t(err.message) : t("Couldn't load your history. Please try again."),
      );
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void load();
  }, [load]);

  const toggle = (id: number) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const stats = data?.stats;
  const games = data?.games ?? [];
  const firstName = user?.displayName.split(/\s+/)[0] ?? t("weaver");

  return (
    <AppShell>
      <div className="history-page">
        <div className="container">
          <header className="history-hero">
            <div>
              <span className="eyebrow eyebrow--plain">
                <HistoryIcon size={14} aria-hidden="true" /> {t("Your story so far")}
              </span>
              <h1>
                {t("Every table leaves")} <em>{t("a trace.")}</em>
              </h1>
              <p>
                {t(
                  "{name}, here are the games you've finished, the clues that were guessed and the Echoes that fooled your friends. Your seat stays in the story even if autopilot had to finish a round for you.",
                  { name: firstName },
                )}
              </p>
            </div>
            <Link to="/lobby" className="btn btn--primary btn--lg">
              {t("Find a table")} <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </header>

          <section className="history-stats" aria-label={t("Lifetime statistics")}>
            <StatCard
              icon={<Layers size={20} aria-hidden="true" />}
              tone="violet"
              value={stats ? String(stats.gamesPlayed) : "—"}
              label={t("Games played")}
              hint={
                stats && stats.gamesPlayed > 0
                  ? tp(stats.gamesPlayed, "{count} story told", "{count} stories told")
                  : t("Your first story awaits")
              }
            />
            <StatCard
              icon={<Trophy size={20} aria-hidden="true" />}
              tone="gold"
              value={stats ? String(stats.wins) : "—"}
              label={t("Wins")}
              hint={stats && stats.wins > 0 ? t("Top of the scoreboard") : t("A win is waiting to happen")}
            />
            <StatCard
              icon={<Target size={20} aria-hidden="true" />}
              tone="teal"
              value={stats ? formatPercent(stats.winRate) : "—"}
              label={t("Win rate")}
              hint={t("Victories per finished game")}
            />
            <StatCard
              icon={<Sparkles size={20} aria-hidden="true" />}
              tone="coral"
              value={stats ? String(stats.bestScore) : "—"}
              label={t("Best light")}
              hint={
                stats && stats.gamesPlayed > 0
                  ? t("Average {score} light", { score: stats.averageScore })
                  : t("First to 25 takes the night")
              }
            />
          </section>

          {loading ? (
            <div className="history-list" aria-label={t("Loading history")}>
              {[0, 1, 2].map((index) => (
                <div key={index} className="history-item history-item--skeleton">
                  <span className="skeleton skeleton--pill" />
                  <span className="skeleton skeleton--title" />
                  <span className="skeleton skeleton--line" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="state-card">
              <span className="state-card__icon state-card__icon--error">
                <WifiOff size={26} aria-hidden="true" />
              </span>
              <h2>{t("Your storybook wouldn't open")}</h2>
              <p>{error}</p>
              <button type="button" className="btn btn--primary" onClick={() => void load()}>
                <RefreshCw size={16} aria-hidden="true" /> {t("Try again")}
              </button>
            </div>
          ) : games.length === 0 ? (
            <EmptyHistory />
          ) : (
            <>
              <div className="history-list__head">
                <h2>{t("Finished games")}</h2>
                <span>
                  {tp(games.length, "{count} game", "{count} games")} · {t("newest first")}
                </span>
              </div>
              <div className="history-list">
                {games.map((game, index) => (
                  <HistoryItem
                    key={game.id}
                    game={game}
                    index={index}
                    open={expanded.has(game.id)}
                    onToggle={() => toggle(game.id)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </AppShell>
  );
}

function StatCard({
  icon,
  tone,
  value,
  label,
  hint,
}: {
  icon: React.ReactNode;
  tone: "violet" | "gold" | "teal" | "coral";
  value: string;
  label: string;
  hint: string;
}) {
  return (
    <article className={`history-stat history-stat--${tone}`}>
      <div className="history-stat__top">
        <span className="history-stat__icon">{icon}</span>
        <span className="history-stat__label">{label}</span>
      </div>
      <strong className="history-stat__value">{value}</strong>
      <span className="history-stat__hint">{hint}</span>
    </article>
  );
}

function HistoryItem({
  game,
  index,
  open,
  onToggle,
}: {
  game: HistoryGame;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const { t, tp, language } = useI18n();
  const winners = game.players.filter((p) => p.isWinner);
  const otherWinnerNames = winners.filter((p) => !p.isYou).map((p) => p.name);
  const winnerNames = winners.map((p) => (p.isYou ? t("You") : p.name));
  const resultTitle = game.won
    ? winners.length > 1
      ? t("Shared victory")
      : t("Winner")
    : formatPlacement(game.placement, language);
  const card = game.won
    ? getCard(["c24", "c06", "c01", "c35"][index % 4])
    : getCard(["c25", "c18", "c30"][index % 3]);

  return (
    <article className={`history-item ${game.won ? "history-item--won" : ""} ${open ? "is-open" : ""}`}>
      <div className="history-item__main">
        <div className="history-item__art" aria-hidden="true">
          <CardBack size="xs" className="history-item__art-back" />
          <div className="history-item__art-front">
            <img src={card.image} alt="" />
          </div>
        </div>

        <div className="history-item__info">
          <div className="history-item__badges">
            <span className={`result-pill ${game.won ? "result-pill--won" : game.placement <= 2 ? "result-pill--podium" : ""}`}>
              {game.won ? <Crown size={13} aria-hidden="true" /> : <Trophy size={13} aria-hidden="true" />}
              {resultTitle}
            </span>
            {game.abandoned && <span className="tag tag--muted">{t("Autopilot finished")}</span>}
          </div>
          <h3><TranslatedText text={game.name} /></h3>
          <p className="history-item__meta">
            <span>
              <CalendarDays size={14} aria-hidden="true" /> {formatDate(game.finishedAt, language)}
            </span>
            <span>
              <Users size={14} aria-hidden="true" /> {tp(game.playerCount, "{count} player", "{count} players")}
            </span>
            <span>
              <Layers size={14} aria-hidden="true" /> {tp(game.rounds, "{count} round", "{count} rounds")}
            </span>
            <span>
              <Target size={14} aria-hidden="true" /> {t("to {score}", { score: game.targetScore })}
            </span>
          </p>
          <p className="history-item__summary">
            {game.won ? (
              winners.length > 1 ? (
                <>{t("You shared the victory with {names}.", { names: otherWinnerNames.join(" & ") })}</>
              ) : (
                <>{t("You out-told the table and took the win.")}</>
              )
            ) : (
              <>
                {t("{name} took the night. You finished with", { name: winnerNames.join(" & ") })}{" "}
                <strong>{t("{score} light", { score: game.myScore })}</strong>.
              </>
            )}
          </p>
        </div>

        <div className="history-item__score">
          <span className="history-item__score-label">{t("Your score")}</span>
          <strong>{game.myScore}</strong>
          <span className="history-item__score-sub">
            {t("of {score} target", { score: game.targetScore })}
          </span>
        </div>

        <button
          type="button"
          className="btn btn--ghost btn--sm history-item__toggle"
          onClick={onToggle}
          aria-expanded={open}
        >
          {t("Standings")} <ChevronDown size={15} className={open ? "is-rotated" : ""} aria-hidden="true" />
        </button>
      </div>

      {open && (
        <div className="history-item__details">
          <div className="history-item__details-head">
            <span>{t("Final standings")}</span>
            <span>{t("Finished {date}", { date: formatDateTime(game.finishedAt, language) })}</span>
          </div>
          <ol className="standings">
            {game.players.map((player, playerIndex) => (
              <li key={`${player.name}-${playerIndex}`} className={player.isYou ? "is-you" : ""}>
                <span className="standings__place">{playerIndex + 1}</span>
                <LumenToken color={SEAT_THEMES[playerIndex % SEAT_THEMES.length].color} size={30} />
                <span className="standings__name">
                  {player.name}
                  {player.isYou && <em>{t("you")}</em>}
                  {player.isBot && (
                    <span className="standings__bot">
                      <Bot size={11} aria-hidden="true" /> {t("computer")}
                    </span>
                  )}
                </span>
                {player.isWinner && (
                  <span className="standings__crown">
                    <Crown size={14} aria-hidden="true" /> {t("Winner")}
                  </span>
                )}
                <strong className="standings__score">{player.score}</strong>
              </li>
            ))}
          </ol>

          {game.roundDetails && game.roundDetails.length > 0 && (
            <div className="history-rounds">
              <h4>{t("Round by round")}</h4>
              <ol>
                {game.roundDetails.map((entry) => {
                  const outcome = entry.allOrNone
                    ? entry.correctCount === 0
                      ? t("Nobody found the card")
                      : t("Everyone found the card")
                    : `${t("{correct} of {voters} found the card", {
                        correct: entry.correctCount,
                        voters: entry.voterCount,
                      })}${entry.soloFinder ? ` · ${t("solo bonus")}` : ""}`;
                  return (
                    <li key={entry.round}>
                      <span className="history-rounds__num">{entry.round}</span>
                      <div className="history-rounds__body">
                        <div className="history-rounds__top">
                          <span className="history-rounds__by">
                            {entry.storyteller} · {t("Lorekeeper")}
                          </span>
                          <span className={`history-rounds__outcome ${entry.allOrNone ? "is-miss" : "is-hit"}`}>
                            {outcome}
                          </span>
                        </div>
                        <blockquote>“<TranslatedText text={entry.clue} />”</blockquote>
                        {entry.points.length > 0 && (
                          <div className="history-rounds__points">
                            {entry.points.map((point, pointIndex) => (
                              <span key={`${point.name}-${pointIndex}`}>
                                {point.isYou ? t("You") : point.name} <b>+{point.points}</b>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function EmptyHistory() {
  const { t } = useI18n();
  return (
    <div className="empty-history">
      <div className="empty-history__art" aria-hidden="true">
        <CardBack size="md" className="empty-history__back empty-history__back--left" />
        <CardBack size="md" className="empty-history__back empty-history__back--right" />
        <div className="empty-history__front">
          <img src={getCard("c42").image} alt="" />
        </div>
        <span className="empty-history__spark empty-history__spark--one" />
        <span className="empty-history__spark empty-history__spark--two" />
      </div>
      <div className="empty-history__copy">
        <span className="eyebrow eyebrow--plain">
          <Sparkles size={14} aria-hidden="true" /> {t("A blank first page")}
        </span>
        <h2>{t("Your storybook is waiting for its first tale.")}</h2>
        <p>
          {t(
            "Finish a game and it will appear here with the final standings, your score and how you placed. Open a table, add a few computer rivals if you like, and let the first clue work its magic.",
          )}
        </p>
        <Link to="/lobby" className="btn btn--primary btn--lg">
          {t("Go to the lobby")} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

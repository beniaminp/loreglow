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
import { useAuth } from "../context/AuthContext";
import { api, ApiError } from "../lib/api";
import { formatDate, formatDateTime, formatPercent, ordinal, pluralize } from "../lib/format";
import { SEAT_THEMES, getCard } from "../../shared/cards";

export function HistoryPage() {
  const { user } = useAuth();
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  useEffect(() => {
    document.title = "Your story so far · Loreglow";
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await api.getHistory());
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Couldn't load your history. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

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
  const firstName = user?.displayName.split(/\s+/)[0] ?? "weaver";

  return (
    <AppShell>
      <div className="history-page">
        <div className="container">
          <header className="history-hero">
            <div>
              <span className="eyebrow eyebrow--plain">
                <HistoryIcon size={14} aria-hidden="true" /> Your story so far
              </span>
              <h1>
                Every table leaves <em>a trace.</em>
              </h1>
              <p>
                {firstName}, here are the games you've finished, the clues that were guessed and the
                Echoes that fooled your friends. Your seat stays in the story even if autopilot had to
                finish a round for you.
              </p>
            </div>
            <Link to="/lobby" className="btn btn--primary btn--lg">
              Find a table <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </header>

          <section className="history-stats" aria-label="Lifetime statistics">
            <StatCard
              icon={<Layers size={20} aria-hidden="true" />}
              tone="violet"
              value={stats ? String(stats.gamesPlayed) : "—"}
              label="Games played"
              hint={stats && stats.gamesPlayed > 0 ? `${stats.gamesPlayed} ${pluralize(stats.gamesPlayed, "story")} told` : "Your first story awaits"}
            />
            <StatCard
              icon={<Trophy size={20} aria-hidden="true" />}
              tone="gold"
              value={stats ? String(stats.wins) : "—"}
              label="Wins"
              hint={stats && stats.wins > 0 ? "Top of the scoreboard" : "A win is waiting to happen"}
            />
            <StatCard
              icon={<Target size={20} aria-hidden="true" />}
              tone="teal"
              value={stats ? formatPercent(stats.winRate) : "—"}
              label="Win rate"
              hint="Victories per finished game"
            />
            <StatCard
              icon={<Sparkles size={20} aria-hidden="true" />}
              tone="coral"
              value={stats ? String(stats.bestScore) : "—"}
              label="Best light"
              hint={stats && stats.gamesPlayed > 0 ? `Average ${stats.averageScore} light` : "First to 25 takes the night"}
            />
          </section>

          {loading ? (
            <div className="history-list" aria-label="Loading history">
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
              <h2>Your storybook wouldn't open</h2>
              <p>{error}</p>
              <button type="button" className="btn btn--primary" onClick={() => void load()}>
                <RefreshCw size={16} aria-hidden="true" /> Try again
              </button>
            </div>
          ) : games.length === 0 ? (
            <EmptyHistory />
          ) : (
            <>
              <div className="history-list__head">
                <h2>Finished games</h2>
                <span>
                  {games.length} {pluralize(games.length, "game")} · newest first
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
  const winners = game.players.filter((p) => p.isWinner);
  const winnerNames = winners.map((p) => (p.isYou ? "You" : p.name));
  const resultTitle = game.won
    ? winners.length > 1
      ? "Shared victory"
      : "Winner"
    : `${ordinal(game.placement)} place`;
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
            {game.abandoned && <span className="tag tag--muted">Autopilot finished</span>}
          </div>
          <h3>{game.name}</h3>
          <p className="history-item__meta">
            <span>
              <CalendarDays size={14} aria-hidden="true" /> {formatDate(game.finishedAt)}
            </span>
            <span>
              <Users size={14} aria-hidden="true" /> {game.playerCount} players
            </span>
            <span>
              <Layers size={14} aria-hidden="true" /> {game.rounds} {pluralize(game.rounds, "round")}
            </span>
            <span>
              <Target size={14} aria-hidden="true" /> to {game.targetScore}
            </span>
          </p>
          <p className="history-item__summary">
            {game.won ? (
              winners.length > 1 ? (
                <>You shared the victory with {winnerNames.filter((name) => name !== "You").join(" & ")}.</>
              ) : (
                <>You out-told the table and took the win.</>
              )
            ) : (
              <>
                {winnerNames.join(" & ")} took the night. You finished with <strong>{game.myScore} light</strong>.
              </>
            )}
          </p>
        </div>

        <div className="history-item__score">
          <span className="history-item__score-label">Your score</span>
          <strong>{game.myScore}</strong>
          <span className="history-item__score-sub">of {game.targetScore} target</span>
        </div>

        <button
          type="button"
          className="btn btn--ghost btn--sm history-item__toggle"
          onClick={onToggle}
          aria-expanded={open}
        >
          Standings <ChevronDown size={15} className={open ? "is-rotated" : ""} aria-hidden="true" />
        </button>
      </div>

      {open && (
        <div className="history-item__details">
          <div className="history-item__details-head">
            <span>Final standings</span>
            <span>Finished {formatDateTime(game.finishedAt)}</span>
          </div>
          <ol className="standings">
            {game.players.map((player, playerIndex) => (
              <li key={`${player.name}-${playerIndex}`} className={player.isYou ? "is-you" : ""}>
                <span className="standings__place">{playerIndex + 1}</span>
                <LumenToken color={SEAT_THEMES[playerIndex % SEAT_THEMES.length].color} size={30} />
                <span className="standings__name">
                  {player.name}
                  {player.isYou && <em>you</em>}
                  {player.isBot && (
                    <span className="standings__bot">
                      <Bot size={11} aria-hidden="true" /> computer
                    </span>
                  )}
                </span>
                {player.isWinner && (
                  <span className="standings__crown">
                    <Crown size={14} aria-hidden="true" /> Winner
                  </span>
                )}
                <strong className="standings__score">{player.score}</strong>
              </li>
            ))}
          </ol>

          {game.roundDetails && game.roundDetails.length > 0 && (
            <div className="history-rounds">
              <h4>Round by round</h4>
              <ol>
                {game.roundDetails.map((entry) => {
                  const outcome = entry.allOrNone
                    ? entry.correctCount === 0
                      ? "Nobody found the card"
                      : "Everyone found the card"
                    : `${entry.correctCount} of ${entry.voterCount} found the card${entry.soloFinder ? " · solo bonus" : ""}`;
                  return (
                    <li key={entry.round}>
                      <span className="history-rounds__num">{entry.round}</span>
                      <div className="history-rounds__body">
                        <div className="history-rounds__top">
                          <span className="history-rounds__by">{entry.storyteller} · Lorekeeper</span>
                          <span className={`history-rounds__outcome ${entry.allOrNone ? "is-miss" : "is-hit"}`}>
                            {outcome}
                          </span>
                        </div>
                        <blockquote>“{entry.clue}”</blockquote>
                        {entry.points.length > 0 && (
                          <div className="history-rounds__points">
                            {entry.points.map((point, pointIndex) => (
                              <span key={`${point.name}-${pointIndex}`}>
                                {point.isYou ? "You" : point.name} <b>+{point.points}</b>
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
          <Sparkles size={14} aria-hidden="true" /> A blank first page
        </span>
        <h2>Your storybook is waiting for its first tale.</h2>
        <p>
          Finish a game and it will appear here with the final standings, your score and how you placed.
          Open a table, add a few computer rivals if you like, and let the first clue work its magic.
        </p>
        <Link to="/lobby" className="btn btn--primary btn--lg">
          Go to the lobby <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

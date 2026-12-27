import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import { ArrowRight, Bot, Crown, History as HistoryIcon, RotateCcw, Sparkles, Star, Trophy } from "lucide-react";
import type { GameView } from "../../../shared/types";
import type { RematchEvent } from "../../../shared/reactions";
import { LumenToken } from "../LumenToken";
import { Spinner } from "../Spinner";
import { useToast } from "../../context/ToastContext";
import { api, ApiError } from "../../lib/api";
import { getSocket } from "../../lib/socket";
import { getCard } from "../../../shared/cards";

const CONFETTI_COLORS = ["#f4b860", "#ff7d6b", "#5fd4c4", "#a78bfa", "#ffe7a8", "#ffffff"];

export function FinishedScreen({ view }: { view: GameView }) {
  const navigate = useNavigate();
  const socket = getSocket();
  const { notify } = useToast();
  const [rematching, setRematching] = useState(false);
  const players = useMemo(
    () => [...view.players].sort((a, b) => b.score - a.score || a.seat - b.seat),
    [view.players],
  );
  const winners = players.filter((p) => view.winnerIds.includes(p.id));
  const youWon = winners.some((p) => p.isYou);
  const tie = winners.length > 1;
  const winnerNames = winners.map((p) => (p.isYou ? "You" : p.name));
  const byId = new Map(players.map((player) => [player.id, player]));
  const recap = view.roundHistory ?? [];
  const topScore = players[0]?.score ?? 0;
  const lastClue = view.roundResult?.clue;

  // If the host gathers everyone for a rematch, the other seated humans follow along automatically.
  useEffect(() => {
    const onRematch = (payload: RematchEvent) => {
      if (payload.oldGameId !== view.gameId) return;
      if (payload.byPlayerId === view.you.playerId) return;
      notify(`${payload.byName} started a rematch. Taking you to the new table…`, "success");
      navigate(`/table/${payload.newGameId}`);
    };
    socket.on("game:rematch", onRematch);
    return () => {
      socket.off("game:rematch", onRematch);
    };
  }, [socket, view.gameId, view.you.playerId, navigate, notify]);

  const handleRematch = async () => {
    if (rematching) return;
    setRematching(true);
    try {
      const { gameId } = await api.rematch(view.gameId);
      navigate(`/table/${gameId}`);
    } catch (error) {
      setRematching(false);
      if (error instanceof ApiError) {
        if (error.code === "IN_ACTIVE_GAME" && typeof error.data.gameId === "number") {
          notify("You already have a seat waiting at another table. Taking you there.", "info");
          navigate(`/table/${error.data.gameId}`);
          return;
        }
        notify(error.message, "error");
      } else {
        notify("Couldn't start a rematch. Please try again.", "error");
      }
    }
  };

  useEffect(() => {
    document.title = youWon ? "Victory! · Loreglow" : "Game finished · Loreglow";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    const duration = 1600;
    const end = Date.now() + duration;
    try {
      confetti({
        particleCount: 110,
        spread: 95,
        startVelocity: 42,
        origin: { y: 0.58 },
        colors: CONFETTI_COLORS,
        zIndex: 2000,
      });
    } catch {
      // Confetti is purely decorative.
    }
    const frame = () => {
      if (!active || Date.now() > end) return;
      try {
        confetti({
          particleCount: 3,
          angle: 62,
          spread: 58,
          origin: { x: 0.02, y: 0.72 },
          colors: CONFETTI_COLORS,
          zIndex: 2000,
        });
        confetti({
          particleCount: 3,
          angle: 118,
          spread: 58,
          origin: { x: 0.98, y: 0.72 },
          colors: CONFETTI_COLORS,
          zIndex: 2000,
        });
      } catch {
        // Ignore decorative errors.
      }
      window.requestAnimationFrame(frame);
    };
    window.requestAnimationFrame(frame);
    return () => {
      active = false;
      // Remove the global confetti canvas when leaving the finished screen so it never bleeds onto other pages.
      try {
        confetti.reset();
      } catch {
        // Ignore decorative errors.
      }
    };
  }, [youWon]);

  return (
    <div className="finished-screen">
      <div className="finished-hero">
        <div className="finished-hero__art" aria-hidden="true">
          <img src={getCard(youWon ? "c24" : "c42").image} alt="" />
          <img src={getCard(youWon ? "c06" : "c25").image} alt="" />
        </div>
        <span className="finished-hero__medal">
          {youWon ? <Crown size={32} aria-hidden="true" /> : <Trophy size={32} aria-hidden="true" />}
        </span>
        <span className="eyebrow eyebrow--plain">
          <Sparkles size={14} aria-hidden="true" /> The story comes to a close
        </span>
        <h2>
          {youWon ? (
            tie && winnerNames.length > 1 ? (
              <>
                You <em>share the crown!</em>
              </>
            ) : (
              <>
                You <em>out-told the table!</em>
              </>
            )
          ) : tie ? (
            <>
              {winners.map((p) => p.name).join(" & ")} <em>share the victory.</em>
            </>
          ) : (
            <>
              {winners[0]?.name ?? "The winner"} <em>takes the night.</em>
            </>
          )}
        </h2>
        <p className="finished-hero__sub">
          {view.round} {view.round === 1 ? "round" : "rounds"} · {players.length} players · first to{" "}
          {view.targetScore} · winning score {topScore}
        </p>
        {lastClue && (
          <p className="finished-hero__clue">
            The last clue was <em>“{lastClue}”</em>
          </p>
        )}
      </div>

      <div className="final-board">
        <div className="final-board__head">
          <h3>Final standings</h3>
          <span>{view.name}</span>
        </div>
        <ol className="final-list">
          {players.map((player, index) => {
            const isWinner = view.winnerIds.includes(player.id);
            const width = topScore > 0 ? Math.max(6, Math.round((player.score / topScore) * 100)) : 100;
            return (
              <li
                key={player.id}
                className={`final-row ${isWinner ? "is-winner" : ""} ${player.isYou ? "is-you" : ""}`}
              >
                <span className="final-row__rank">{index + 1}</span>
                <LumenToken color={player.color} size={42} />
                <div className="final-row__main">
                  <div className="final-row__top">
                    <span className="final-row__name">
                      {player.name}
                      {player.isYou && <em>you</em>}
                      {player.isBot && (
                        <span className="final-row__bot">
                          <Bot size={11} aria-hidden="true" /> computer
                        </span>
                      )}
                      {isWinner && (
                        <span className="final-row__crown">
                          <Crown size={12} aria-hidden="true" /> {tie ? "Co-winner" : "Winner"}
                        </span>
                      )}
                    </span>
                    <span className="final-row__points">
                      <strong>{player.score}</strong> light
                    </span>
                  </div>
                  <div className="final-row__bar" aria-hidden="true">
                    <span style={{ width: `${width}%`, background: player.color }} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {recap.length > 0 && (
        <div className="story-recap">
          <div className="story-recap__head">
            <h3>How the story unfolded</h3>
            <span>
              {recap.length} {recap.length === 1 ? "round" : "rounds"} of clues &amp; guesses
            </span>
          </div>
          <ol className="story-recap__list">
            {recap.map((entry) => {
              const story = byId.get(entry.storytellerId);
              const outcome = entry.allOrNone
                ? entry.correctCount === 0
                  ? "Nobody found the card"
                  : "Everyone found the card"
                : `${entry.correctCount} of ${entry.voterCount} found the card${entry.soloFinder ? " · solo bonus" : ""}`;
              const scorers = players.filter((player) => (entry.points[player.id] ?? 0) > 0);
              return (
                <li key={entry.round} className="story-recap__item">
                  <span className="story-recap__round">{entry.round}</span>
                  <div className="story-recap__body">
                    <div className="story-recap__top">
                      {story && (
                        <span className="story-recap__storyteller">
                          <LumenToken color={story.color} size={21} />
                          {story.isYou ? "You" : story.name}
                          {!story.isYou && <em>told</em>}
                        </span>
                      )}
                      <span className={`story-recap__outcome ${entry.allOrNone ? "is-miss" : "is-hit"}`}>
                        {outcome}
                      </span>
                    </div>
                    <blockquote>“{entry.clue}”</blockquote>
                    {scorers.length > 0 && (
                      <div className="story-recap__points">
                        {scorers.map((player) => (
                          <span key={player.id}>
                            {player.isYou ? "You" : player.name}{" "}
                            <b>+{entry.points[player.id]}</b>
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

      <div className="finished-actions">
        {view.you.isHost && (
          <button
            type="button"
            className="btn btn--primary btn--lg"
            onClick={() => void handleRematch()}
            disabled={rematching}
          >
            {rematching ? <Spinner size={18} /> : <RotateCcw size={18} aria-hidden="true" />}
            {rematching ? "Gathering everyone…" : "Play again"}
          </button>
        )}
        <button
          type="button"
          className={`btn ${view.you.isHost ? "btn--ghost" : "btn--primary"} btn--lg`}
          onClick={() => navigate("/lobby")}
        >
          Back to the lobby <ArrowRight size={18} aria-hidden="true" />
        </button>
        <button type="button" className="btn btn--ghost btn--lg" onClick={() => navigate("/history")}>
          <HistoryIcon size={17} aria-hidden="true" /> View your history
        </button>
      </div>
      <p className="finished-note">
        <Star size={13} aria-hidden="true" />{" "}
        {view.you.isHost
          ? "Play again gathers this table — humans and computer rivals — at a fresh rematch table."
          : "This game is saved to your history. The host can gather everyone for a rematch."}
      </p>
    </div>
  );
}

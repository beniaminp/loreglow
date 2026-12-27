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
import { useI18n } from "../../i18n/LanguageContext";
import { TranslatedText } from "../TranslatedText";

const CONFETTI_COLORS = ["#f4b860", "#ff7d6b", "#5fd4c4", "#a78bfa", "#ffe7a8", "#ffffff"];

export function FinishedScreen({ view }: { view: GameView }) {
  const navigate = useNavigate();
  const socket = getSocket();
  const { notify } = useToast();
  const { t, tp } = useI18n();
  const [rematching, setRematching] = useState(false);
  const players = useMemo(
    () => [...view.players].sort((a, b) => b.score - a.score || a.seat - b.seat),
    [view.players],
  );
  const winners = players.filter((p) => view.winnerIds.includes(p.id));
  const youWon = winners.some((p) => p.isYou);
  const tie = winners.length > 1;
  const winnerNames = winners.map((p) => (p.isYou ? t("You") : p.name));
  const byId = new Map(players.map((player) => [player.id, player]));
  const recap = view.roundHistory ?? [];
  const topScore = players[0]?.score ?? 0;
  const lastClue = view.roundResult?.clue;

  // If the host gathers everyone for a rematch, the other seated humans follow along automatically.
  useEffect(() => {
    const onRematch = (payload: RematchEvent) => {
      if (payload.oldGameId !== view.gameId) return;
      if (payload.byPlayerId === view.you.playerId) return;
      notify(t("{name} started a rematch. Taking you to the new table…", { name: payload.byName }), "success");
      navigate(`/table/${payload.newGameId}`);
    };
    socket.on("game:rematch", onRematch);
    return () => {
      socket.off("game:rematch", onRematch);
    };
  }, [socket, view.gameId, view.you.playerId, navigate, notify, t]);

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
          notify(t("You already have a seat waiting at another table. Taking you there."), "info");
          navigate(`/table/${error.data.gameId}`);
          return;
        }
        notify(t(error.message), "error");
      } else {
        notify(t("Couldn't start a rematch. Please try again."), "error");
      }
    }
  };

  useEffect(() => {
    document.title = youWon ? t("Victory! · Loreglow") : t("Game finished · Loreglow");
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
  }, [youWon, t]);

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
          <Sparkles size={14} aria-hidden="true" /> {t("The story comes to a close")}
        </span>
        <h2>
          {youWon ? (
            tie && winnerNames.length > 1 ? (
              <>
                {t("You")} <em>{t("share the crown!")}</em>
              </>
            ) : (
              <>
                {t("You")} <em>{t("out-told the table!")}</em>
              </>
            )
          ) : tie ? (
            <>
              {winners.map((p) => p.name).join(" & ")} <em>{t("share the victory.")}</em>
            </>
          ) : (
            <>
              {winners[0]?.name ?? t("The winner")} <em>{t("takes the night.")}</em>
            </>
          )}
        </h2>
        <p className="finished-hero__sub">
          {tp(view.round, "{count} round", "{count} rounds")} ·{" "}
          {tp(players.length, "{count} player", "{count} players")} ·{" "}
          {t("first to {target} · winning score {score}", { target: view.targetScore, score: topScore })}
        </p>
        {lastClue && (
          <p className="finished-hero__clue">
            {t("The last clue was")}{" "}
            <em>
              “<TranslatedText text={lastClue} skip={view.roundResult?.storytellerId === view.you.playerId} />”
            </em>
          </p>
        )}
      </div>

      <div className="final-board">
        <div className="final-board__head">
          <h3>{t("Final standings")}</h3>
          <span><TranslatedText text={view.name} /></span>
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
                      {player.isYou && <em>{t("you")}</em>}
                      {player.isBot && (
                        <span className="final-row__bot">
                          <Bot size={11} aria-hidden="true" /> {t("computer")}
                        </span>
                      )}
                      {isWinner && (
                        <span className="final-row__crown">
                          <Crown size={12} aria-hidden="true" /> {tie ? t("Co-winner") : t("Winner")}
                        </span>
                      )}
                    </span>
                    <span className="final-row__points">
                      <strong>{player.score}</strong> {t("light")}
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
            <h3>{t("How the story unfolded")}</h3>
            <span>
              {tp(recap.length, "{count} round of clues & guesses", "{count} rounds of clues & guesses")}
            </span>
          </div>
          <ol className="story-recap__list">
            {recap.map((entry) => {
              const story = byId.get(entry.storytellerId);
              const outcome = entry.allOrNone
                ? entry.correctCount === 0
                  ? t("Nobody found the card")
                  : t("Everyone found the card")
                : entry.soloFinder
                  ? t("{correct} of {voters} found the card · solo bonus", {
                      correct: entry.correctCount,
                      voters: entry.voterCount,
                    })
                  : t("{correct} of {voters} found the card", {
                      correct: entry.correctCount,
                      voters: entry.voterCount,
                    });
              const scorers = players.filter((player) => (entry.points[player.id] ?? 0) > 0);
              return (
                <li key={entry.round} className="story-recap__item">
                  <span className="story-recap__round">{entry.round}</span>
                  <div className="story-recap__body">
                    <div className="story-recap__top">
                      {story && (
                        <span className="story-recap__storyteller">
                          <LumenToken color={story.color} size={21} />
                          {story.isYou ? t("You") : story.name}
                          {!story.isYou && <em>{t("told")}</em>}
                        </span>
                      )}
                      <span className={`story-recap__outcome ${entry.allOrNone ? "is-miss" : "is-hit"}`}>
                        {outcome}
                      </span>
                    </div>
                    <blockquote>“<TranslatedText text={entry.clue} skip={entry.storytellerId === view.you.playerId} />”</blockquote>
                    {scorers.length > 0 && (
                      <div className="story-recap__points">
                        {scorers.map((player) => (
                          <span key={player.id}>
                            {player.isYou ? t("You") : player.name}{" "}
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
            {rematching ? t("Gathering everyone…") : t("Play again")}
          </button>
        )}
        <button
          type="button"
          className={`btn ${view.you.isHost ? "btn--ghost" : "btn--primary"} btn--lg`}
          onClick={() => navigate("/lobby")}
        >
          {t("Back to the lobby")} <ArrowRight size={18} aria-hidden="true" />
        </button>
        <button type="button" className="btn btn--ghost btn--lg" onClick={() => navigate("/history")}>
          <HistoryIcon size={17} aria-hidden="true" /> {t("View your history")}
        </button>
      </div>
      <p className="finished-note">
        <Star size={13} aria-hidden="true" />{" "}
        {view.you.isHost
          ? t("Play again gathers this table — humans and computer rivals — at a fresh rematch table.")
          : t("This game is saved to your history. The host can gather everyone for a rematch.")}
      </p>
    </div>
  );
}

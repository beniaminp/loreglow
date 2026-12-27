import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deckThemeById } from "../../shared/cards";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Clock3,
  Globe2,
  Layers,
  Lock,
  LogOut,
  RefreshCw,
  Sparkles,
  UserPlus,
  Users,
  WifiOff,
} from "lucide-react";
import type { GameView, TableSummary } from "../../shared/types";
import { AppShell } from "../components/AppShell";
import { GameTable } from "../components/game/GameTable";
import { WaitingRoom } from "../components/game/WaitingRoom";
import { LumenToken } from "../components/LumenToken";
import { Spinner, LoadingScreen } from "../components/Spinner";
import { useToast } from "../context/ToastContext";
import { api, ApiError } from "../lib/api";
import { emitAck, getSocket } from "../lib/socket";

export function TablePage() {
  const params = useParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const gameId = Number(params.gameId);
  const validId = Number.isInteger(gameId) && gameId > 0;

  const [summary, setSummary] = useState<TableSummary | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState<{ message: string; notFound: boolean } | null>(null);
  const [member, setMember] = useState(false);
  const [game, setGame] = useState<GameView | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");
  const [retryTick, setRetryTick] = useState(0);
  const [joining, setJoining] = useState(false);
  const [connected, setConnected] = useState(false);
  const joiningRef = useRef(false);

  const loadSummary = useCallback(async () => {
    if (!validId) {
      setSummaryError({ message: "That table link doesn't look right.", notFound: true });
      setSummaryLoading(false);
      return;
    }
    setSummaryError(null);
    try {
      const { table } = await api.getTable(gameId);
      setSummary(table);
      if (table.isMember) setMember(true);
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 401) {
          navigate("/login", { replace: true, state: { from: `/table/${gameId}` } });
          return;
        }
        setSummaryError({ message: error.message, notFound: error.status === 404 });
      } else {
        setSummaryError({ message: "Couldn't load this table. Please try again.", notFound: false });
      }
    } finally {
      setSummaryLoading(false);
    }
  }, [gameId, validId, navigate]);

  useEffect(() => {
    setSummary(null);
    setGame(null);
    setMember(false);
    setSubscribed(false);
    setSubscribeError("");
    setSummaryLoading(true);
    setSummaryError(null);
    void loadSummary();
  }, [loadSummary]);

  // Subscribe to live game state once we know the user is seated.
  useEffect(() => {
    if (!member || !validId) return;
    const socket = getSocket();
    let active = true;

    const onState = (next: GameView) => {
      if (!active || next.gameId !== gameId) return;
      setGame(next);
      setSubscribed(true);
      setSubscribeError("");
    };
    const onClosed = (payload: { gameId: number; reason: string }) => {
      if (!active || payload.gameId !== gameId) return;
      notify("This table is no longer available.", "info");
      navigate("/lobby");
    };
    const subscribe = () => {
      setConnected(true);
      void emitAck(socket, "game:subscribe", { gameId }).then((ack) => {
        if (!active) return;
        if (!ack.ok) {
          if (ack.code === "TABLE_NOT_FOUND") {
            notify("That table no longer exists.", "info");
            navigate("/lobby");
            return;
          }
          if (ack.code === "NOT_SEATED") {
            setMember(false);
            void loadSummary();
            return;
          }
          setSubscribeError(ack.error ?? "Couldn't join the game room.");
        }
      });
    };
    const onConnect = () => {
      subscribe();
    };
    const onDisconnect = () => {
      if (active) setConnected(false);
    };

    socket.on("game:state", onState);
    socket.on("game:closed", onClosed);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    setConnected(socket.connected);
    if (socket.connected) subscribe();
    else socket.connect();

    return () => {
      active = false;
      socket.off("game:state", onState);
      socket.off("game:closed", onClosed);
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      if (socket.connected) socket.emit("game:unsubscribe", { gameId });
    };
  }, [member, validId, gameId, retryTick, loadSummary, navigate, notify]);

  useEffect(() => {
    if (game) {
      document.title =
        game.phase === "waiting"
          ? `${game.name} · Waiting room · Loreglow`
          : game.phase === "finished"
            ? `Finished · ${game.name} · Loreglow`
            : `Round ${game.round} · ${game.name} · Loreglow`;
    } else {
      document.title = "Your table · Loreglow";
    }
  }, [game]);

  const handleLeave = useCallback(async () => {
    // If a live game view exists, use its phase; otherwise fall back to the summary shown in the gate.
    const wasWaiting = game ? game.phase === "waiting" : summary?.status === "waiting";
    await api.leaveTable(gameId);
    notify(
      wasWaiting
        ? "You left the table."
        : "A computer has taken over your seat. Your final score will still be saved to your history.",
      "info",
    );
    navigate("/lobby");
  }, [game, gameId, navigate, notify, summary]);

  const handleJoin = async () => {
    if (joiningRef.current) return;
    joiningRef.current = true;
    setJoining(true);
    try {
      await api.joinTable(gameId);
      setSummary((prev) =>
        prev
          ? { ...prev, isMember: true, playerCount: Math.min(prev.maxPlayers, prev.playerCount + 1) }
          : prev,
      );
      setMember(true);
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === "IN_ACTIVE_GAME" && typeof error.data.gameId === "number") {
          notify("You're already in another game. Taking you back to your seat.", "info");
          navigate(`/table/${error.data.gameId}`);
          return;
        }
        notify(error.message, "error");
        if (["TABLE_FULL", "GAME_IN_PROGRESS", "GAME_FINISHED", "TABLE_NOT_FOUND"].includes(error.code)) {
          void loadSummary();
        }
      } else {
        notify("Couldn't join that table. Please try again.", "error");
      }
    } finally {
      joiningRef.current = false;
      setJoining(false);
    }
  };

  let content: React.ReactNode;
  if (summaryLoading && !member) {
    content = <LoadingScreen label="Finding your table…" />;
  } else if (summaryError && !member) {
    content = (
      <div className="container">
        <div className="state-card table-error-card">
          <span className="state-card__icon state-card__icon--error">
            {summaryError.notFound ? <WifiOff size={26} aria-hidden="true" /> : <RefreshCw size={26} aria-hidden="true" />}
          </span>
          <h1>{summaryError.notFound ? "This table has wandered off." : "We couldn't open the door."}</h1>
          <p>{summaryError.message}</p>
          <div className="state-card__actions">
            <button type="button" className="btn btn--ghost" onClick={() => void loadSummary()}>
              <RefreshCw size={16} aria-hidden="true" /> Try again
            </button>
            <Link to="/lobby" className="btn btn--primary">
              <ArrowLeft size={16} aria-hidden="true" /> Back to the lobby
            </Link>
          </div>
        </div>
      </div>
    );
  } else if (!member && summary) {
    content = (
      <JoinGate
        summary={summary}
        joining={joining}
        onJoin={() => void handleJoin()}
        onRefresh={() => void loadSummary()}
      />
    );
  } else if (member && !game) {
    content = subscribeError ? (
      <div className="container">
        <div className="state-card table-error-card">
          <span className="state-card__icon state-card__icon--error">
            <WifiOff size={26} aria-hidden="true" />
          </span>
          <h1>We couldn't take your seat</h1>
          <p>{subscribeError}</p>
          <div className="state-card__actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setSubscribeError("");
                setRetryTick((tick) => tick + 1);
              }}
            >
              <RefreshCw size={16} aria-hidden="true" /> Try again
            </button>
            <Link to="/lobby" className="btn btn--primary">
              <ArrowLeft size={16} aria-hidden="true" /> Back to the lobby
            </Link>
          </div>
        </div>
      </div>
    ) : (
      <LoadingScreen label={subscribed ? "Shuffling the cards…" : "Finding your seat…"} />
    );
  } else if (game && game.phase === "waiting") {
    content = <WaitingRoom view={game} onLeave={handleLeave} />;
  } else if (game) {
    content = <GameTable view={game} connected={connected} onLeave={handleLeave} />;
  } else {
    content = <LoadingScreen label="Finding your seat…" />;
  }

  return <AppShell wide>{content}</AppShell>;
}

function JoinGate({
  summary,
  joining,
  onJoin,
  onRefresh,
}: {
  summary: TableSummary;
  joining: boolean;
  onJoin: () => void;
  onRefresh: () => void;
}) {
  const isOpen = summary.status === "waiting";
  const isFull = summary.playerCount >= summary.maxPlayers;
  const canJoin = isOpen && !isFull;
  const players = summary.players;
  const emptySeats = Math.max(0, summary.maxPlayers - summary.playerCount);
  const deck = deckThemeById(summary.deckTheme ?? "all");

  return (
    <div className="container join-gate-page">
      <div className="join-gate">
        <div className="join-gate__art" aria-hidden="true">
          <div className="join-gate__halo" />
          {players.slice(0, 4).map((player, index) => (
            <span key={player.id} className={`join-gate__token join-gate__token--${index + 1}`}>
              <LumenToken color={player.color} size={46} />
            </span>
          ))}
          {players.length === 0 && (
            <span className="join-gate__token join-gate__token--1">
              <LumenToken color="#f2a93b" size={46} />
            </span>
          )}
        </div>

        <div className="join-gate__badges">
          <span className={`status-pill ${isOpen ? "status-pill--open" : "status-pill--playing"}`}>
            <span className="status-pill__dot" />
            {isOpen ? "Open table" : summary.status === "finished" ? "Finished" : "In progress"}
          </span>
          <span className="table-card__meta">
            {summary.isPublic ? <Globe2 size={13} aria-hidden="true" /> : <Lock size={13} aria-hidden="true" />}
            {summary.isPublic ? "Public" : "Private invite"} · Table #{summary.id}
          </span>
          <span
            className="status-pill status-pill--deck"
            style={{ "--deck-accent": deck.accent } as CSSProperties}
            title={deck.description}
          >
            <Layers size={13} aria-hidden="true" /> {deck.name}
          </span>
        </div>

        <span className="eyebrow eyebrow--plain">
          <Sparkles size={14} aria-hidden="true" />
          {canJoin ? "You've been invited to a table" : "Peek through the window"}
        </span>
        <h1>{summary.name}</h1>
        <p className="join-gate__lead">
          {canJoin ? (
            <>
              <strong>{summary.hostName ?? "The host"}</strong> has saved you a seat
              {summary.isPublic ? "" : " at this private table"}. Pull up a chair, add your name to the
              story, and wait for the cards to be dealt.
            </>
          ) : isOpen && isFull ? (
            "Every seat at this table is taken right now. If someone leaves before the game begins, a seat may open up."
          ) : summary.status === "finished" ? (
            "This story has already reached its final page. Open a fresh table and start a new one."
          ) : (
            "The cards are already in play at this table. You can't join a game that has started, but there are plenty of other stories waiting in the lobby."
          )}
        </p>

        <div className="join-gate__seats">
          <div className="join-gate__seats-head">
            <span>
              <Users size={15} aria-hidden="true" /> {summary.playerCount} of {summary.maxPlayers} seats filled
            </span>
            <span>
              <Clock3 size={14} aria-hidden="true" /> First to {summary.targetScore} light
            </span>
          </div>
          <div className="join-gate__seat-row">
            {players.map((player) => (
              <span key={player.id} className="join-gate__player">
                <LumenToken color={player.color} size={28} />
                {player.name}
                {player.isBot && <Bot size={12} aria-label="Computer player" />}
                {player.isHost && <em>host</em>}
              </span>
            ))}
            {Array.from({ length: emptySeats }).map((_, index) => (
              <span key={`empty-${index}`} className="join-gate__player join-gate__player--empty">
                <UserPlus size={14} aria-hidden="true" /> Open seat
              </span>
            ))}
          </div>
        </div>

        <div className="join-gate__actions">
          {canJoin ? (
            <button type="button" className="btn btn--primary btn--lg" onClick={onJoin} disabled={joining}>
              {joining ? <Spinner size={18} /> : <ArrowRight size={18} aria-hidden="true" />}
              {joining ? "Finding your seat…" : "Take a seat at this table"}
            </button>
          ) : (
            <button type="button" className="btn btn--ghost" onClick={onRefresh}>
              <RefreshCw size={16} aria-hidden="true" /> Check again
            </button>
          )}
          <Link to="/lobby" className="btn btn--ghost btn--lg">
            <ArrowLeft size={17} aria-hidden="true" /> Back to the lobby
          </Link>
        </div>
        <p className="join-gate__note">
          <LogOut size={13} aria-hidden="true" /> You need a free account to sit down. It only takes a moment.
        </p>
      </div>
    </div>
  );
}

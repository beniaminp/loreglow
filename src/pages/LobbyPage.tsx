import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Clock3,
  Globe2,
  History as HistoryIcon,
  Lock,
  Plus,
  RefreshCw,
  Sparkles,
  Trophy,
  Users,
  WifiOff,
} from "lucide-react";
import type { HistoryResponse, LobbyPayload, TableSummary } from "../../shared/types";
import { AppShell } from "../components/AppShell";
import { CardBack } from "../components/CardBack";
import { CreateTableModal } from "../components/CreateTableModal";
import { LumenToken } from "../components/LumenToken";
import { Spinner } from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useI18n } from "../i18n/LanguageContext";
import { deckThemeDeckLabel, deckThemeDescription, deckThemeName } from "../i18n/content";
import { api, ApiError } from "../lib/api";
import { emitAck, getSocket } from "../lib/socket";
import { formatPercent, formatRelativeTime } from "../lib/format";
import { deckThemeById, getCard } from "../../shared/cards";
import { useTranslatedText } from "../hooks/useTranslatedText";

type Filter = "open" | "playing" | "all";
const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "open", label: "Open tables" },
  { id: "playing", label: "In progress" },
  { id: "all", label: "All tables" },
];

export function LobbyPage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [lobby, setLobby] = useState<LobbyPayload | null>(null);
  const [history, setHistory] = useState<HistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [filter, setFilter] = useState<Filter>("open");
  const [createOpen, setCreateOpen] = useState(false);
  const [joiningId, setJoiningId] = useState<number | null>(null);
  const [quickStarting, setQuickStarting] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);
  const joiningRef = useRef(false);
  const quickRef = useRef(false);

  useEffect(() => {
    document.title = t("The Lobby · Loreglow");
  }, [t]);

  const refresh = useCallback(async () => {
    setRefreshTick((tick) => tick + 1);
    try {
      const [nextLobby, nextHistory] = await Promise.all([api.getLobby(), api.getHistory()]);
      setLobby(nextLobby);
      setHistory(nextHistory);
      setLoadError("");
    } catch (error) {
      if (error instanceof ApiError) {
        setLoadError(error.message);
        if (error.status === 401) navigate("/login", { replace: true });
      } else {
        setLoadError(t("Couldn't load the lobby. Please try again."));
      }
    } finally {
      setLoading(false);
    }
  }, [navigate, t]);

  useEffect(() => {
    void refresh();
    // Refresh when the tab regains focus (e.g. after a game finishes in another tab).
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        api
          .getLobby()
          .then((next) => setLobby(next))
          .catch(() => undefined);
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [refresh]);

  useEffect(() => {
    const socket = getSocket();
    let active = true;
    const onUpdate = (payload: LobbyPayload) => {
      if (!active) return;
      setLobby(payload);
      setLoadError("");
      setLoading(false);
    };
    const subscribe = () => {
      void emitAck(socket, "lobby:subscribe");
    };
    socket.on("lobby:update", onUpdate);
    socket.on("connect", subscribe);
    if (socket.connected) subscribe();
    return () => {
      active = false;
      socket.off("lobby:update", onUpdate);
      socket.off("connect", subscribe);
      if (socket.connected) socket.emit("lobby:unsubscribe");
    };
  }, []);

  // Re-fetch history occasionally when lobby updates (e.g. after another game ends).
  useEffect(() => {
    if (!lobby || refreshTick < 0) return;
    api
      .getHistory()
      .then(setHistory)
      .catch(() => undefined);
  }, [lobby?.tables.length, lobby?.activeTableId, refreshTick]);

  const counts = useMemo(() => {
    const tables = lobby?.tables ?? [];
    return {
      open: tables.filter((t) => t.status === "waiting").length,
      playing: tables.filter((t) => t.status === "playing").length,
      all: tables.length,
    };
  }, [lobby]);

  const filtered = useMemo(() => {
    const tables = lobby?.tables ?? [];
    if (filter === "open") return tables.filter((t) => t.status === "waiting");
    if (filter === "playing") return tables.filter((t) => t.status === "playing");
    return tables;
  }, [lobby, filter]);

  const activeTable = lobby?.tables.find((t) => t.id === lobby.activeTableId) ?? null;
  const activeTableName = useTranslatedText(activeTable?.name);
  const stats = history?.stats;
  const firstName = user?.displayName.split(/\s+/)[0] ?? t("weaver");

  const handleQuickPlay = async () => {
    if (quickRef.current) return;
    quickRef.current = true;
    setQuickStarting(true);
    try {
      const { gameId } = await api.quickPlay();
      navigate(`/table/${gameId}`);
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === "IN_ACTIVE_GAME" && typeof error.data.gameId === "number") {
          notify(t("You're already in a game. Taking you back to your seat."), "info");
          navigate(`/table/${error.data.gameId}`);
        } else {
          notify(t(error.message), "error");
        }
      } else {
        notify(t("Couldn't start a quick game. Please try again."), "error");
      }
    } finally {
      quickRef.current = false;
      setQuickStarting(false);
    }
  };

  const handleJoin = async (table: TableSummary) => {
    if (joiningRef.current) return;
    if (table.isMember) {
      navigate(`/table/${table.id}`);
      return;
    }
    joiningRef.current = true;
    setJoiningId(table.id);
    try {
      await api.joinTable(table.id);
      navigate(`/table/${table.id}`);
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === "IN_ACTIVE_GAME" && typeof error.data.gameId === "number") {
          notify(t("You're already in another game. Taking you back to your seat."), "info");
          navigate(`/table/${error.data.gameId}`);
        } else if (error.code === "TABLE_FULL") {
          notify(t("That table filled up just before you sat down."), "error");
          void refresh();
        } else if (error.code === "TABLE_NOT_FOUND" || error.code === "GAME_FINISHED") {
          notify(t("That table is no longer open."), "info");
          void refresh();
        } else {
          notify(t(error.message), "error");
        }
      } else {
        notify(t("Couldn't join that table. Please try again."), "error");
      }
    } finally {
      joiningRef.current = false;
      setJoiningId(null);
    }
  };

  return (
    <AppShell>
      <div className="lobby-page">
        <div className="container">
          <header className="lobby-hero">
            <div className="lobby-hero__copy">
              <span className="eyebrow eyebrow--plain">
                <Sparkles size={14} aria-hidden="true" /> {t("The lobby")}
              </span>
              <h1>
                {t("Welcome back,")} <em>{firstName}.</em>
              </h1>
              <p>
                {t(
                  "Pull up a chair, join an open table, or set out a fresh one and invite your favourite people. The cards are already whispering.",
                )}
              </p>
            </div>
            <div className="lobby-hero__actions">
              <button type="button" className="btn btn--primary btn--lg" onClick={() => setCreateOpen(true)}>
                <Plus size={19} aria-hidden="true" /> {t("Create a table")}
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--lg lobby-quick-btn"
                onClick={() => void handleQuickPlay()}
                disabled={quickStarting}
              >
                {quickStarting ? <Spinner size={17} /> : <Bot size={18} aria-hidden="true" />}
                {quickStarting ? t("Finding rivals…") : t("Quick play vs computers")}
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--icon"
                onClick={() => void refresh()}
                aria-label={t("Refresh lobby")}
                title={t("Refresh lobby")}
              >
                <RefreshCw size={17} />
              </button>
            </div>
          </header>

          {activeTable && (
            <div className="active-banner">
              <div className="active-banner__icon">
                <span className="live-dot" />
                <LumenToken color="#f4b64a" size={34} />
              </div>
              <div className="active-banner__copy">
                <strong>{t("You still have a seat at “{table}”", { table: activeTableName })}</strong>
                <span>
                  {activeTable.status === "waiting"
                    ? t("The table is waiting for the game to begin.")
                    : t("A round is in progress — jump back in before the others finish the story.")}
                </span>
              </div>
              <Link to={`/table/${activeTable.id}`} className="btn btn--gold">
                {t("Return to table")} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}

          <section className="lobby-stats" aria-label={t("Your game history at a glance")}>
            <div className="lobby-stat">
              <span className="lobby-stat__icon">
                <Users size={17} aria-hidden="true" />
              </span>
              <div>
                <span className="lobby-stat__value">{stats ? stats.gamesPlayed : "—"}</span>
                <span className="lobby-stat__label">{t("Games played")}</span>
              </div>
            </div>
            <div className="lobby-stat">
              <span className="lobby-stat__icon lobby-stat__icon--gold">
                <Trophy size={17} aria-hidden="true" />
              </span>
              <div>
                <span className="lobby-stat__value">{stats ? stats.wins : "—"}</span>
                <span className="lobby-stat__label">{t("Wins")}</span>
              </div>
            </div>
            <div className="lobby-stat">
              <span className="lobby-stat__icon lobby-stat__icon--teal">
                <Sparkles size={17} aria-hidden="true" />
              </span>
              <div>
                <span className="lobby-stat__value">{stats ? formatPercent(stats.winRate) : "—"}</span>
                <span className="lobby-stat__label">{t("Win rate")}</span>
              </div>
            </div>
            <div className="lobby-stat">
              <span className="lobby-stat__icon lobby-stat__icon--coral">
                <HistoryIcon size={17} aria-hidden="true" />
              </span>
              <div>
                <span className="lobby-stat__value">{stats ? stats.bestScore : "—"}</span>
                <span className="lobby-stat__label">{t("Best light")}</span>
              </div>
            </div>
            <Link to="/history" className="lobby-stats__link">
              {t("Full history")} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </section>

          <div className="lobby-toolbar">
            <div className="tabs" role="tablist" aria-label={t("Filter tables")}>
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  className={`tab ${filter === item.id ? "is-active" : ""}`}
                  onClick={() => setFilter(item.id)}
                >
                  {t(item.label)}
                  <span className="tab__count">{counts[item.id]}</span>
                </button>
              ))}
            </div>
            <span className="lobby-toolbar__live">
              <span className="live-dot" /> {t("Live from the server")}
            </span>
          </div>

          {loading && !lobby ? (
            <div className="table-grid" aria-label={t("Loading tables")}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="table-card table-card--skeleton">
                  <span className="skeleton skeleton--pill" />
                  <span className="skeleton skeleton--title" />
                  <span className="skeleton skeleton--line" />
                  <span className="skeleton skeleton--seats" />
                  <span className="skeleton skeleton--button" />
                </div>
              ))}
            </div>
          ) : loadError && !lobby ? (
            <div className="state-card">
              <span className="state-card__icon state-card__icon--error">
                <WifiOff size={26} aria-hidden="true" />
              </span>
              <h2>{t("We couldn't reach the lobby")}</h2>
              <p>{t(loadError)}</p>
              <button type="button" className="btn btn--primary" onClick={() => void refresh()}>
                <RefreshCw size={16} aria-hidden="true" /> {t("Try again")}
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <EmptyLobby
              filter={filter}
              hasActive={Boolean(activeTable)}
              onCreate={() => setCreateOpen(true)}
              onQuickPlay={() => void handleQuickPlay()}
              quickStarting={quickStarting}
            />
          ) : (
            <div className="table-grid">
              {filtered.map((table) => (
                <TableCard
                  key={table.id}
                  table={table}
                  currentUserId={user?.id ?? null}
                  joining={joiningId === table.id}
                  onJoin={() => void handleJoin(table)}
                />
              ))}
            </div>
          )}

          <p className="lobby-footnote">
            <Lock size={13} aria-hidden="true" />{" "}
            {t("Private tables stay out of this list — share their link directly. Tables refresh live as friends arrive.")}
          </p>
        </div>
      </div>

      <CreateTableModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={(gameId) => {
          setCreateOpen(false);
          notify(t("Your table is ready. Invite your players or add computer rivals."), "success");
          navigate(`/table/${gameId}`);
        }}
      />
    </AppShell>
  );
}

function TableCard({
  table,
  currentUserId,
  joining,
  onJoin,
}: {
  table: TableSummary;
  currentUserId: number | null;
  joining: boolean;
  onJoin: () => void;
}) {
  const { t, tp, language } = useI18n();
  const tableName = useTranslatedText(table.name);
  const isOpen = table.status === "waiting";
  const isFull = table.playerCount >= table.maxPlayers;
  const emptySeats = Math.max(0, table.maxPlayers - table.playerCount);
  const canJoin = isOpen && !isFull;
  const isMember = table.isMember;
  const botCount = table.players.filter((p) => p.isBot).length;
  const deck = deckThemeById(table.deckTheme ?? "all");
  const deckName = deckThemeName(t, deck.id);
  const deckLabel = deckThemeDeckLabel(t, deck.id);

  let action: React.ReactNode;
  if (isMember) {
    action = (
      <button type="button" className="btn btn--primary btn--block" onClick={onJoin}>
        {t("Take your seat")} <ArrowRight size={16} aria-hidden="true" />
      </button>
    );
  } else if (canJoin) {
    action = (
      <button type="button" className="btn btn--primary btn--block" onClick={onJoin} disabled={joining}>
        {joining ? (
          <>
            <Spinner size={16} /> {t("Finding your seat…")}
          </>
        ) : (
          <>
            {t("Join table")} <ArrowRight size={16} aria-hidden="true" />
          </>
        )}
      </button>
    );
  } else if (!isOpen) {
    action = (
      <button type="button" className="btn btn--ghost btn--block" disabled>
        {t("Game in progress")}
      </button>
    );
  } else {
    action = (
      <button type="button" className="btn btn--ghost btn--block" disabled>
        {t("Table full")}
      </button>
    );
  }

  void currentUserId;

  return (
    <article className={`table-card table-card--${table.status}`}>
      <div className="table-card__top">
        <span className={`status-pill ${isOpen ? "status-pill--open" : "status-pill--playing"}`}>
          <span className="status-pill__dot" />
          {isOpen ? t("Open table") : t("In progress")}
        </span>
        <span className="table-card__meta">
          {table.isPublic ? <Globe2 size={13} aria-hidden="true" /> : <Lock size={13} aria-hidden="true" />}
          {table.isPublic ? t("Public") : t("Private")} · #{table.id}
        </span>
      </div>

      <div className="table-card__title-row">
        <h3>{tableName}</h3>
        {isMember && <span className="you-badge">{t("You're seated")}</span>}
      </div>
      <p className="table-card__host">
        {t("Hosted by")} <strong>{table.hostName ?? t("a host")}</strong>
        {botCount > 0 && (
          <>
            {" "}
            · {tp(botCount, "1 computer rival", "{count} computer rivals")}
          </>
        )}
      </p>

      <div className="table-card__seats" aria-label={t("{filled} of {total} seats filled", { filled: table.playerCount, total: table.maxPlayers })}>
        {table.players.map((player) => (
          <div key={player.id} className={`seat-chip ${player.isBot ? "seat-chip--bot" : ""}`}>
            <LumenToken color={player.color} size={30} />
            <span className="seat-chip__name">
              {player.name}
              {player.isBot && <Bot size={11} aria-hidden="true" />}
            </span>
          </div>
        ))}
        {Array.from({ length: emptySeats }).map((_, index) => (
          <div key={`empty-${index}`} className="seat-chip seat-chip--empty" aria-hidden="true">
            <span className="seat-chip__empty-token">
              <Plus size={14} />
            </span>
            <span className="seat-chip__name">{t("Open seat")}</span>
          </div>
        ))}
      </div>

      <div className="table-card__progress">
        <div className="seat-dots" aria-hidden="true">
          {Array.from({ length: table.maxPlayers }).map((_, index) => (
            <span key={index} className={index < table.playerCount ? "is-filled" : ""} />
          ))}
        </div>
        <span className="table-card__deck-wrap" title={`${deckName} · ${t("{count} cards", { count: deck.count })}`}>
          {table.playerCount}/{table.maxPlayers} {t("seats")} · {t("first to {target}", { target: table.targetScore })} ·{" "}
          <span className="table-card__deck">
            <span className="table-card__deck-dot" style={{ background: deck.accent }} />
            {deckLabel}
          </span>
        </span>
      </div>

      <div className="table-card__footer">
        <span className="table-card__time">
          <Clock3 size={14} aria-hidden="true" /> {t("Opened {time}", { time: formatRelativeTime(table.createdAt, Date.now(), language) })}
        </span>
        {action}
      </div>
    </article>
  );
}

function EmptyLobby({
  filter,
  hasActive,
  onCreate,
  onQuickPlay,
  quickStarting,
}: {
  filter: Filter;
  hasActive: boolean;
  onCreate: () => void;
  onQuickPlay: () => void;
  quickStarting: boolean;
}) {
  const { t } = useI18n();
  const card = getCard(filter === "playing" ? "c18" : "c16");
  return (
    <div className="empty-lobby">
      <div className="empty-lobby__art" aria-hidden="true">
        <CardBack size="sm" className="empty-lobby__back empty-lobby__back--left" />
        <div className="empty-lobby__front">
          <img src={card.image} alt="" />
        </div>
        <CardBack size="sm" className="empty-lobby__back empty-lobby__back--right" />
      </div>
      <div className="empty-lobby__copy">
        <h2>
          {filter === "playing"
            ? t("No stories are unfolding just yet.")
            : filter === "open"
              ? hasActive
                ? t("No other tables are open right now.")
                : t("The tables are quiet… for now.")
              : t("Nothing at the tables yet.")}
        </h2>
        <p>
          {filter === "playing"
            ? t("Check back in a moment, or open a table of your own and be the first to deal.")
            : t(
                "Open a table, share the invite link with your favourite people, and add computer players if you need a few more voices around the fire.",
              )}
        </p>
        <div className="empty-lobby__actions">
          <button type="button" className="btn btn--primary btn--lg" onClick={onCreate}>
            <Plus size={18} aria-hidden="true" /> {t("Create the first table")}
          </button>
          <button type="button" className="btn btn--ghost btn--lg" onClick={onQuickPlay} disabled={quickStarting}>
            {quickStarting ? <Spinner size={17} /> : <Bot size={18} aria-hidden="true" />}
            {quickStarting ? t("Finding rivals…") : t("Quick play vs computers")}
          </button>
        </div>
      </div>
    </div>
  );
}

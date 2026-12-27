import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { deckThemeById } from "../../../shared/cards";
import {
  Bot,
  Check,
  Clock3,
  Copy,
  Crown,
  Globe2,
  Layers,
  LogOut,
  Play,
  Plus,
  Sparkles,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import type { GameView, PlayerView } from "../../../shared/types";
import { getCard } from "../../../shared/cards";
import { LumenToken } from "../LumenToken";
import { Spinner } from "../Spinner";
import { api, ApiError } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { useI18n } from "../../i18n/LanguageContext";
import { deckThemeDescription, deckThemeName } from "../../i18n/content";
import { TranslatedText } from "../TranslatedText";

interface WaitingRoomProps {
  view: GameView;
  onLeave: () => Promise<void>;
}

export function WaitingRoom({ view, onLeave }: WaitingRoomProps) {
  const { notify } = useToast();
  const { t, tp } = useI18n();
  const [addingBot, setAddingBot] = useState(false);
  const [removingBotId, setRemovingBotId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const players = [...view.players].sort((a, b) => a.seat - b.seat);
  const seats = Array.from({ length: view.maxPlayers }, (_, seat) => ({
    seat,
    player: players.find((p) => p.seat === seat) ?? null,
  }));
  const filled = players.length;
  const emptySeats = view.maxPlayers - filled;
  const host = players.find((p) => p.isHost);
  const isHost = view.you.isHost;
  const canStart = filled >= 3;
  const needed = Math.max(0, 3 - filled);
  const deck = deckThemeById(view.deckTheme ?? "all");

  const inviteUrl = `${window.location.origin}/table/${view.gameId}`;

  const copyInvite = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(inviteUrl);
      } else {
        const input = document.createElement("textarea");
        input.value = inviteUrl;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      notify(t("Invite link copied. Send it to your people!"), "success");
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      notify(t("Couldn't copy automatically — select the link and copy it manually."), "error");
    }
  };

  const handleAddBot = async () => {
    if (addingBot) return;
    setAddingBot(true);
    try {
      await api.addBot(view.gameId);
    } catch (error) {
      notify(
        error instanceof ApiError ? t(error.message) : t("Couldn't add a computer player."),
        "error",
      );
    } finally {
      setAddingBot(false);
    }
  };

  const handleRemoveBot = async (botId: string) => {
    if (removingBotId) return;
    setRemovingBotId(botId);
    try {
      await api.removeBot(view.gameId, botId);
    } catch (error) {
      notify(
        error instanceof ApiError ? t(error.message) : t("Couldn't remove that computer player."),
        "error",
      );
    } finally {
      setRemovingBotId(null);
    }
  };

  const handleStart = async () => {
    if (starting) return;
    setStarting(true);
    try {
      await api.startGame(view.gameId);
    } catch (error) {
      notify(
        error instanceof ApiError ? t(error.message) : t("Couldn't start the game. Please try again."),
        "error",
      );
      setStarting(false);
    }
  };

  const handleLeave = async () => {
    if (leaving) return;
    setLeaving(true);
    try {
      await onLeave();
    } catch (error) {
      notify(
        error instanceof ApiError ? t(error.message) : t("Couldn't leave the table. Please try again."),
        "error",
      );
      setLeaving(false);
    }
  };

  return (
    <div className="waiting-page">
      <div className="container container--wide">
        <div className="waiting-topbar">
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => void handleLeave()} disabled={leaving}>
            {leaving ? <Spinner size={15} /> : <LogOut size={15} aria-hidden="true" />}
            {t("Leave table")}
          </button>
          <div className="waiting-topbar__meta">
            <span className="status-pill status-pill--open">
              <Globe2 size={13} aria-hidden="true" />
              {view.isPublic ? t("Public table") : t("Private table")}
            </span>
            <span
              className="status-pill status-pill--deck"
              style={{ "--deck-accent": deck.accent } as CSSProperties}
              title={deckThemeDescription(t, deck.id)}
            >
              <Layers size={13} aria-hidden="true" />
              {deckThemeName(t, deck.id)} · {tp(deck.count, "{count} card", "{count} cards")}
            </span>
            <span className="waiting-topbar__tag">
              <Sparkles size={13} aria-hidden="true" /> {t("Waiting for players")}
            </span>
          </div>
        </div>

        <header className="waiting-hero">
          <span className="eyebrow eyebrow--plain">
            <Clock3 size={14} aria-hidden="true" />{" "}
            {t("Waiting room · Table #{id}", { id: view.gameId })}
          </span>
          <h1><TranslatedText text={view.name} /></h1>
          <p>
            {isHost
              ? t(
                  "Your table is set. Invite friends, add computer players to fill any gaps, and start when at least three seats are filled.",
                )
              : host
                ? t(
                    "You've claimed a seat. {host} is setting the table — the game begins once they start it.",
                    { host: host.name },
                  )
                : t(
                    "You've claimed a seat. The host is setting the table — the game begins once they start it.",
                  )}
          </p>
        </header>

        <div className="waiting-layout">
          <section className="waiting-main">
            <div className="panel waiting-seats-panel">
              <div className="panel__head">
                <div>
                  <h2>
                    <Users size={19} aria-hidden="true" /> {t("Seats at the table")}
                  </h2>
                  <p>
                    {t("{filled} of {total} seats filled", { filled, total: view.maxPlayers })}
                    {emptySeats > 0
                      ? ` · ${t("{count} still open", { count: emptySeats })}`
                      : ` · ${t("every chair is taken")}`}
                  </p>
                </div>
                <div className="seat-counter" aria-hidden="true">
                  {seats.map(({ seat, player }) => (
                    <span key={seat} className={player ? "is-filled" : ""} style={player ? { background: player.color } : undefined} />
                  ))}
                </div>
              </div>

              <ul className="seat-grid">
                {seats.map(({ seat, player }) => (
                  <li key={seat} className={`seat-slot ${player ? "is-filled" : "is-empty"}`}>
                    {player ? (
                      <SeatCard
                        player={player}
                        canRemove={isHost && player.isBot}
                        removing={removingBotId === player.id}
                        onRemove={() => void handleRemoveBot(player.id)}
                      />
                    ) : (
                      <div className="seat-slot__empty">
                        <span className="seat-slot__empty-icon">
                          <Plus size={19} aria-hidden="true" />
                        </span>
                        <div>
                          <strong>{t("Open seat")}</strong>
                          <span>{t("Seat {seat} · waiting for a player", { seat: seat + 1 })}</span>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>

              {filled === 3 && (
                <div className="callout callout--rule">
                  <Sparkles size={18} aria-hidden="true" />
                  <p>
                    <strong>{t("Three-player table.")}</strong>{" "}
                    {t(
                      "With three players you play to 15 light instead of 25. Everyone still holds 6 cards and each Seeker submits one Echo per round, so three cards reach the table.",
                    )}
                  </p>
                </div>
              )}

              {isHost ? (
                <div className="waiting-actions">
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => void handleAddBot()}
                    disabled={addingBot || emptySeats === 0}
                  >
                    {addingBot ? <Spinner size={16} /> : <Bot size={17} aria-hidden="true" />}
                    {emptySeats === 0
                      ? t("Every seat is filled")
                      : addingBot
                        ? t("Inviting a rival…")
                        : t("Add a computer player")}
                  </button>
                  <button
                    type="button"
                    className="btn btn--primary btn--lg"
                    onClick={() => void handleStart()}
                    disabled={!canStart || starting}
                    title={
                      !canStart
                        ? tp(
                            needed,
                            "Add {count} more player to begin",
                            "Add {count} more players to begin",
                          )
                        : undefined
                    }
                  >
                    {starting ? (
                      <>
                        <Spinner size={17} /> {t("Dealing the cards…")}
                      </>
                    ) : (
                      <>
                        <Play size={18} fill="currentColor" aria-hidden="true" /> {t("Start the game")}
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="waiting-waitnote">
                  <span className="pulse-avatar">
                    {host ? <LumenToken color={host.color} size={34} /> : <Spinner size={20} />}
                  </span>
                  <p>
                    <strong>
                      {host
                        ? t("Waiting for {host} to start…", { host: host.name })
                        : t("Waiting for the host…")}
                    </strong>
                    <span>{t("You can copy the invite link while you wait.")}</span>
                  </p>
                </div>
              )}

              {isHost && !canStart && (
                <p className="waiting-hint">
                  <UserPlus size={15} aria-hidden="true" />
                  {tp(
                    needed,
                    "Need {count} more player — invite a friend or add a computer player to begin.",
                    "Need {count} more players — invite a friend or add a computer player to begin.",
                  )}
                </p>
              )}
            </div>

            <div className="panel waiting-invite-panel">
              <div className="waiting-invite-panel__icon">
                <UserPlus size={20} aria-hidden="true" />
              </div>
              <div className="waiting-invite-panel__copy">
                <h3>{t("Invite your players")}</h3>
                <p>{t("Send this link to anyone on your network. They'll need their own account to take a seat.")}</p>
                <div className="invite-link">
                  <code>{inviteUrl}</code>
                  <button type="button" className="btn btn--gold btn--sm" onClick={() => void copyInvite()}>
                    {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                    {copied ? t("Copied") : t("Copy link")}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <aside className="waiting-aside">
            <div className="panel how-panel">
              <h2>
                <Sparkles size={18} aria-hidden="true" /> {t("While you wait")}
              </h2>
              <ol className="how-panel__steps">
                <li>
                  <span>1</span>
                  <div>
                    <strong>{t("The Lorekeeper gives a clue")}</strong>
                    <p>{t("One hidden card from their hand inspires a word or phrase.")}</p>
                  </div>
                </li>
                <li>
                  <span>2</span>
                  <div>
                    <strong>{t("Seekers slip in Echoes")}</strong>
                    <p>{t("Pick one card from your hand that could pass for the Lorekeeper's.")}</p>
                  </div>
                </li>
                <li>
                  <span>3</span>
                  <div>
                    <strong>{t("Weave the threads")}</strong>
                    <p>{t("All cards are shuffled face down for a dramatic beat.")}</p>
                  </div>
                </li>
                <li>
                  <span>4</span>
                  <div>
                    <strong>{t("Guess in secret")}</strong>
                    <p>{t("Find the Lorekeeper's card — never your own Echo.")}</p>
                  </div>
                </li>
                <li>
                  <span>5</span>
                  <div>
                    <strong>{t("Share the light")}</strong>
                    <p>
                      {t("Some, but not all, should guess right. First to {target} light wins.", {
                        target: view.targetScore,
                      })}
                    </p>
                  </div>
                </li>
              </ol>
              <Link to="/rules" className="text-link">
                {t("Read the full rules")}
              </Link>
            </div>

            <div className="panel peek-panel">
              <div className="peek-panel__art" aria-hidden="true">
                <img src={getCard("c06").image} alt="" />
                <img src={getCard("c01").image} alt="" />
              </div>
              <div className="peek-panel__copy">
                <span className="eyebrow eyebrow--plain">{t("A small ritual")}</span>
                <p>
                  {t(
                    "Before you begin, agree on a clue style: one word, a lyric, a feeling, a tiny story. The best tables invent their own house rules for clues.",
                  )}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function SeatCard({
  player,
  canRemove,
  removing,
  onRemove,
}: {
  player: PlayerView;
  canRemove: boolean;
  removing: boolean;
  onRemove: () => void;
}) {
  const { t } = useI18n();
  return (
    <div className={`seat-player ${player.isYou ? "is-you" : ""} ${player.isBot ? "is-bot" : ""}`}>
      <div className="seat-player__avatar">
        <LumenToken color={player.color} size={46} />
      </div>
      <div className="seat-player__info">
        <strong>
          {player.name}
          {player.isBot && <Bot size={13} aria-label={t("Computer player")} />}
        </strong>
        <div className="seat-player__tags">
          {player.isYou && <span className="tag tag--you">{t("You")}</span>}
          {player.isHost && (
            <span className="tag tag--host">
              <Crown size={11} aria-hidden="true" /> {t("Host")}
            </span>
          )}
          {player.isBot && <span className="tag tag--bot">{t("Computer")}</span>}
          {!player.isBot && !player.connected && <span className="tag tag--away">{t("Away")}</span>}
        </div>
      </div>
      {canRemove && (
        <button
          type="button"
          className="seat-player__remove"
          onClick={onRemove}
          disabled={removing}
          aria-label={t("Remove {name}", { name: player.name })}
          title={t("Remove computer player")}
        >
          {removing ? <Spinner size={14} /> : <X size={16} />}
        </button>
      )}
    </div>
  );
}

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Bot,
  Check,
  Crown,
  Eye,
  Info,
  Layers,
  Lightbulb,
  Lock,
  LogOut,
  Send,
  SmilePlus,
  Sparkles,
  Vote,
  WifiOff,
} from "lucide-react";
import type { GameView } from "../../../shared/types";
import { REACTIONS, type ReactionEvent } from "../../../shared/reactions";
import { CLUE_MAX_LENGTH, deckThemeById, getCard } from "../../../shared/cards";
import { useToast } from "../../context/ToastContext";
import { emitAck, getSocket } from "../../lib/socket";
import { Modal } from "../Modal";
import { LumenToken } from "../LumenToken";
import { Spinner } from "../Spinner";
import { StoryCard } from "../StoryCard";
import { CardBack } from "../CardBack";
import { ClueBanner } from "./ClueBanner";
import { FinishedScreen } from "./FinishedScreen";
import { GameHelpModal } from "./GameHelpModal";
import { HandDock } from "./HandDock";
import { PhaseStepper } from "./PhaseStepper";
import { PlayerSidebar } from "./PlayerSidebar";
import { RevealView } from "./RevealView";
import { ScoreTrack } from "./ScoreTrack";

interface GameTableProps {
  view: GameView;
  connected: boolean;
  onLeave: () => Promise<void>;
}

export function GameTable({ view, connected, onLeave }: GameTableProps) {
  const { notify } = useToast();
  const navigate = useNavigate();
  const socket = getSocket();

  const [selectedHand, setSelectedHand] = useState<string[]>([]);
  const [clue, setClue] = useState("");
  const [selectedVote, setSelectedVote] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [continuing, setContinuing] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [reactOpen, setReactOpen] = useState(false);
  const [reactions, setReactions] = useState<ReactionEvent[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const serverOffset = useRef(0);
  const reactRef = useRef<HTMLDivElement>(null);
  const reactionTimers = useRef<Set<number>>(new Set());
  const votingKeysRef = useRef<{ select: (index: number) => void; confirm: () => void }>({
    select: () => {},
    confirm: () => {},
  });

  const phase = view.phase;
  const phaseKey = `${view.gameId}:${view.round}:${phase}`;
  const players = useMemo(() => [...view.players].sort((a, b) => a.seat - b.seat), [view.players]);
  const you = players.find((p) => p.isYou);
  const storyteller = players.find((p) => p.isStoryteller);
  const nonStorytellers = players.filter((p) => !p.isStoryteller);
  const required = view.requiredSubmissions;
  const isStory = Boolean(you?.isStoryteller);
  const voterCount = nonStorytellers.length;
  const votedCount = nonStorytellers.filter((p) => p.hasVoted).length;

  // Reset local form state whenever the round or phase changes.
  useEffect(() => {
    setSelectedHand([]);
    setClue("");
    setSelectedVote(null);
    setPending(false);
    setContinuing(false);
  }, [phaseKey]);

  useEffect(() => {
    serverOffset.current = view.serverNow - Date.now();
  }, [view.serverNow]);

  useEffect(() => {
    const base = `Round ${view.round} · ${view.name} · Loreglow`;
    if (phase === "finished") {
      document.title = `Finished · ${view.name} · Loreglow`;
      return;
    }
    if (view.you.canAct && ["storytelling", "submitting", "voting"].includes(phase)) {
      document.title = `Your move · ${base}`;
      return;
    }
    document.title = base;
  }, [phase, view.name, view.round, view.you.canAct]);

  useEffect(() => {
    if (phase !== "reveal") return;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [phase, view.autoAdvanceAt]);

  // Floating emoji reactions broadcast by anyone at the table.
  useEffect(() => {
    const onReaction = (payload: ReactionEvent) => {
      if (payload.gameId !== view.gameId) return;
      setReactions((current) => [...current.slice(-4), payload]);
      const timer = window.setTimeout(() => {
        reactionTimers.current.delete(timer);
        setReactions((current) => current.filter((item) => item.id !== payload.id));
      }, 2900);
      reactionTimers.current.add(timer);
    };
    socket.on("game:reaction", onReaction);
    return () => {
      socket.off("game:reaction", onReaction);
    };
  }, [socket, view.gameId]);

  useEffect(
    () => () => {
      for (const timer of reactionTimers.current) window.clearTimeout(timer);
      reactionTimers.current.clear();
    },
    [],
  );

  useEffect(() => {
    if (!reactOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (reactRef.current && !reactRef.current.contains(event.target as Node)) setReactOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setReactOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [reactOpen]);

  // Desktop-friendly voting: number keys select a card, Enter confirms.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (phase !== "voting" || !view.you.canAct || view.you.voteFor) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (/^[1-9]$/.test(event.key)) {
        const index = Number(event.key) - 1;
        if (index < view.tableCards.length) {
          event.preventDefault();
          votingKeysRef.current.select(index);
        }
      } else if (event.key === "Enter") {
        event.preventDefault();
        votingKeysRef.current.confirm();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, view.you.canAct, view.you.voteFor, view.tableCards.length]);

  if (!you) return null;

  // Never let a stale local clock briefly show "starting next round" on the first reveal frame.
  const serverNow = Math.max(now + serverOffset.current, view.serverNow);
  const remainingMs = view.autoAdvanceAt ? view.autoAdvanceAt - serverNow : 0;
  const countdown = phase === "reveal" ? Math.max(0, Math.ceil(remainingMs / 1000)) : 0;
  const progress = phase === "reveal" && view.autoAdvanceAt ? 1 - remainingMs / 10_000 : 0;

  const toggleHandCard = (cardId: string) => {
    if (!view.you.canAct || pending) return;
    if (selectedHand.includes(cardId)) {
      setSelectedHand(selectedHand.filter((id) => id !== cardId));
      return;
    }
    if (selectedHand.length < required) {
      setSelectedHand([...selectedHand, cardId]);
      return;
    }
    if (required === 1) {
      setSelectedHand([cardId]);
      return;
    }
    notify("Pick one Echo card at a time.", "info");
  };

  const submitClue = async (event?: FormEvent) => {
    event?.preventDefault();
    if (pending) return;
    if (selectedHand.length !== 1) {
      notify("Choose a card from your hand to hide behind the clue.", "info");
      return;
    }
    const clean = clue.trim().replace(/\s+/g, " ");
    if (!clean) {
      notify("Give the table a clue — a word, a phrase, a little mystery.", "info");
      return;
    }
    if (clean.length > CLUE_MAX_LENGTH) {
      notify(`Keep your clue to ${CLUE_MAX_LENGTH} characters or fewer.`, "info");
      return;
    }
    setPending(true);
    const result = await emitAck(socket, "game:choose-storyteller", {
      gameId: view.gameId,
      cardId: selectedHand[0],
      clue: clean,
    });
    if (!result.ok) {
      setPending(false);
      notify(result.error ?? "Couldn't share that clue. Please try again.", "error");
    }
  };

  const submitDecoys = async () => {
    if (pending) return;
    if (selectedHand.length !== required) {
      notify(required === 2 ? "Choose one Echo to submit." : "Choose one Echo to submit.", "info");
      return;
    }
    setPending(true);
    const result = await emitAck(socket, "game:submit-cards", {
      gameId: view.gameId,
      cardIds: selectedHand,
    });
    if (!result.ok) {
      setPending(false);
      notify(result.error ?? "Couldn't submit those cards. Please try again.", "error");
    }
  };

  const confirmVote = async () => {
    if (pending) return;
    if (!selectedVote) {
      notify("Select the card you think belongs to the Lorekeeper.", "info");
      return;
    }
    setPending(true);
    const result = await emitAck(socket, "game:vote", {
      gameId: view.gameId,
      cardId: selectedVote,
    });
    if (!result.ok) {
      setPending(false);
      notify(result.error ?? "Couldn't record your guess. Please try again.", "error");
    }
  };

  votingKeysRef.current = {
    select: (index: number) => {
      const card = view.tableCards[index];
      if (!card || card.isOwn || view.you.voteFor || !view.you.canAct || pending) return;
      setSelectedVote(card.cardId);
    },
    confirm: () => {
      if (pending || selectedVote === null || !view.you.canAct || view.you.voteFor) return;
      void confirmVote();
    },
  };

  const continueRound = async () => {
    if (continuing) return;
    setContinuing(true);
    const result = await emitAck(socket, "game:continue", { gameId: view.gameId });
    if (!result.ok) {
      setContinuing(false);
      notify(result.error ?? "Couldn't start the next round yet.", "error");
    }
  };

  const sendReaction = async (emoji: string) => {
    setReactOpen(false);
    const result = await emitAck(socket, "game:react", { gameId: view.gameId, emoji });
    if (!result.ok) {
      notify(result.error ?? "Couldn't send that reaction. Try again in a moment.", "error");
    }
  };

  const handleLeave = async () => {
    if (leaving) return;
    setLeaving(true);
    try {
      await onLeave();
    } catch (error) {
      setLeaving(false);
      notify(error instanceof Error ? error.message : "Couldn't leave the game. Please try again.", "error");
    }
  };

  const activeVote = view.you.voteFor ?? selectedVote;
  const deckInfo = deckThemeById(view.deckTheme ?? "all");
  const tableCardTotal = 1 + nonStorytellers.length * required;
  const cardsOnTable =
    1 + nonStorytellers.reduce((total, player) => total + player.submittedCount, 0);
  const waitingFor = nonStorytellers.filter((p) => !p.hasSubmitted);
  const pendingClue = phase === "submitting" && isStory;
  const clueSubmitterWaiting = phase === "submitting" && !isStory && view.you.submitted.length > 0;

  return (
    <div className="game-page">
      <div className="container container--wide">
        <header className="game-header">
          <div className="game-header__title">
            <span className="game-header__eyebrow">
              Table #{view.gameId} · {view.isPublic ? "Public" : "Private"} · {deckInfo.name}
            </span>
            <div className="game-header__name-row">
              <h1>{view.name}</h1>
              <span className="round-pill">
                {phase === "finished" ? "Finished" : `Round ${view.round}`}
              </span>
            </div>
          </div>
          <div className="game-header__phase">
            <PhaseStepper phase={phase} />
          </div>
          <div className="game-header__actions">
            <div className="reaction-picker" ref={reactRef}>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setReactOpen((open) => !open)}
                aria-expanded={reactOpen}
                aria-haspopup="menu"
                aria-label="Send a reaction"
              >
                <SmilePlus size={15} aria-hidden="true" />
                <span className="reaction-picker__label">React</span>
              </button>
              {reactOpen && (
                <div className="reaction-popover" role="menu" aria-label="Send a reaction to the table">
                  {REACTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      role="menuitem"
                      className="reaction-popover__emoji"
                      onClick={() => void sendReaction(emoji)}
                      aria-label={`Send reaction ${emoji}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {phase === "finished" ? (
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => navigate("/lobby")}>
                Back to the lobby
              </button>
            ) : (
              <>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setHelpOpen(true)}>
                  <BookOpen size={15} aria-hidden="true" /> Rules
                </button>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setLeaveOpen(true)}>
                  <LogOut size={15} aria-hidden="true" /> Leave game
                </button>
              </>
            )}
          </div>
        </header>

        {!connected && (
          <div className="connection-banner" role="status">
            <WifiOff size={16} aria-hidden="true" />
            <span>
              Connection lost — trying to reconnect. Your seat is held; if you're away more than 45 seconds,
              autopilot takes over until you return.
            </span>
          </div>
        )}

        {phase === "finished" ? (
          <FinishedScreen view={view} />
        ) : (
          <>
            <ScoreTrack view={view} />
            <div className="game-layout">
              <PlayerSidebar view={view} />

              <section className="game-stage" aria-live="polite">
              {/* ---------------------------------------------------------------- */}
              {/* STORYTELLING                                                     */}
              {/* ---------------------------------------------------------------- */}
              {phase === "storytelling" && isStory && (
                <div className="storyteller-view">
                  <form className="storyteller-console" onSubmit={submitClue}>
                    <div className="storyteller-console__head">
                      <span className="storyteller-console__badge">
                        <Crown size={18} aria-hidden="true" /> You're the Lorekeeper
                      </span>
                      <span className="storyteller-console__round">Round {view.round}</span>
                    </div>
                    <h2>
                      Choose a card, then give a clue that lives on a <em>tightrope.</em>
                    </h2>
                    <p>
                      Too obvious and everyone finds your card. Too strange and nobody does. Either way, you
                      score nothing. Aim for the sweet spot: some — but not all — will guess it.
                    </p>
                    <label htmlFor="clue-input" className="storyteller-console__label">
                      Your clue
                    </label>
                    <div className="clue-input">
                      <textarea
                        id="clue-input"
                        value={clue}
                        onChange={(event) => setClue(event.target.value)}
                        placeholder="A word, a phrase, a memory, a song…"
                        rows={2}
                        maxLength={CLUE_MAX_LENGTH}
                        disabled={pending}
                        onKeyDown={(event) => {
                          if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                            event.preventDefault();
                            void submitClue();
                          }
                        }}
                      />
                      <span className={`clue-input__count ${clue.length > CLUE_MAX_LENGTH - 20 ? "is-near" : ""}`}>
                        {clue.length}/{CLUE_MAX_LENGTH}
                      </span>
                    </div>
                    <div className="storyteller-console__footer">
                      <span className="storyteller-console__hint">
                        <Lightbulb size={15} aria-hidden="true" />
                        {selectedHand.length === 1
                          ? `“${getCard(selectedHand[0]).title}” is tucked behind your clue.`
                          : "First pick one card from your hand below."}
                      </span>
                      <button
                        type="submit"
                        className="btn btn--primary btn--lg"
                        disabled={pending || selectedHand.length !== 1 || clue.trim().length === 0}
                      >
                        {pending ? <Spinner size={17} /> : <Send size={17} aria-hidden="true" />}
                        {pending ? "Sharing…" : "Share the clue"}
                      </button>
                    </div>
                  </form>

                  <HandDock
                    cardIds={view.you.hand}
                    selectable
                    selectedIds={selectedHand}
                    maxSelectable={1}
                    onToggle={toggleHandCard}
                    pending={pending}
                    hint="Pick the one card your clue will hide behind. No need to show it — we'll keep its identity secret."
                    footnote="The other players each slip an Echo into the pile, then everyone guesses."
                  />
                </div>
              )}

              {phase === "storytelling" && !isStory && storyteller && (
                <div className="planning-view">
                  <div className="waiting-clue">
                    <div className="waiting-clue__orbit" aria-hidden="true">
                      <span className="waiting-clue__ring waiting-clue__ring--one" />
                      <span className="waiting-clue__ring waiting-clue__ring--two" />
                      <LumenToken color={storyteller.color} size={78} />
                      <span className="waiting-clue__spark waiting-clue__spark--one">
                        <Sparkles size={17} />
                      </span>
                      <span className="waiting-clue__spark waiting-clue__spark--two">
                        <Lightbulb size={15} />
                      </span>
                    </div>
                    <span className="eyebrow eyebrow--plain">
                      <Crown size={14} aria-hidden="true" /> {storyteller.isYou ? "You" : storyteller.name} · Lorekeeper
                    </span>
                    <h2>{storyteller.name} is dreaming up a clue…</h2>
                    <p>
                      They're choosing one secret card from their hand and finding the words to hide it
                      behind. Study your own hand while you wait — you'll need a card that fits whatever
                      they say next.
                    </p>
                    <div className="waiting-clue__tips">
                      <span>
                        <Lightbulb size={14} aria-hidden="true" /> Clues can be a word, a line from a song, or
                        a tiny story.
                      </span>
                      <span>
                        <Layers size={14} aria-hidden="true" /> When the clue arrives, choose an Echo that
                        feels like it belongs.
                      </span>
                    </div>
                  </div>

                  <HandDock
                    cardIds={view.you.hand}
                    selectable={false}
                    selectedIds={[]}
                    maxSelectable={required}
                    hint="Preview only — you'll choose your matching card once the clue is revealed."
                  />
                </div>
              )}

              {/* ---------------------------------------------------------------- */}
              {/* SUBMITTING ECHOES                                                */}
              {/* ---------------------------------------------------------------- */}
              {phase === "submitting" && (
                <div className="submitting-view">
                  <ClueBanner view={view} />

                  <div className="submitting-head">
                    {view.you.canAct ? (
                      <div className="stage-instruction">
                        <span className="stage-instruction__icon">
                          <Layers size={21} aria-hidden="true" />
                        </span>
                        <div>
                          <h2>Choose an Echo that could pass for the Lorekeeper's card</h2>
                          <p>
                            Pick one card from your hand that fits the clue well enough to steal a guess or
                            two — but don't make it too obvious.
                          </p>
                        </div>
                      </div>
                    ) : pendingClue ? (
                      <div className="stage-waiting">
                        <span className="stage-waiting__spin">
                          <Spinner size={20} />
                        </span>
                        <div>
                          <h2>Your clue is out in the world.</h2>
                          <p>
                            {waitingFor.length === 0
                              ? "Everyone has chosen an Echo. Weaving the cards…"
                              : `Waiting for ${waitingFor.map((p) => (p.isYou ? "you" : p.name)).join(", ")} to choose an Echo.`}
                          </p>
                        </div>
                      </div>
                    ) : clueSubmitterWaiting ? (
                      <div className="stage-waiting">
                        <span className="stage-waiting__check">
                          <Check size={20} strokeWidth={3} aria-hidden="true" />
                        </span>
                        <div>
                          <h2>Your Echo is woven into the pile.</h2>
                          <p>
                            {waitingFor.length === 0
                              ? "Every Echo is in. Weaving the cards…"
                              : `Waiting for ${waitingFor.map((p) => p.name).join(", ")} to choose. The cards stay hidden until the Weave is done.`}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="stage-waiting">
                        <span className="stage-waiting__spin">
                          <Spinner size={20} />
                        </span>
                        <div>
                          <h2>Choosing Echoes…</h2>
                          <p>Waiting for the rest of the table.</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="table-gathering" aria-label={`${cardsOnTable} of ${tableCardTotal} cards are on the table`}>
                    <div className="table-gathering__head">
                      <span className="table-gathering__label">
                        <Sparkles size={14} aria-hidden="true" /> The Echoes are gathering
                      </span>
                      <span className="table-gathering__count">
                        {cardsOnTable} of {tableCardTotal} on the table
                      </span>
                    </div>
                    <div className="table-gathering__row">
                      {Array.from({ length: tableCardTotal }).map((_, index) =>
                        index < cardsOnTable ? (
                          <CardBack key={index} size="sm" className="table-gathering__back is-in" />
                        ) : (
                          <div key={index} className="table-gathering__slot" aria-hidden="true">
                            <span>{index + 1}</span>
                          </div>
                        ),
                      )}
                    </div>
                    <p className="table-gathering__note">
                      Every card is shuffled together face down before anyone sees them. Nobody will know
                      which card came from whose hand — until the guesses are counted.
                    </p>
                  </div>

                  <HandDock
                    cardIds={view.you.hand}
                    selectable={view.you.canAct}
                    selectedIds={selectedHand}
                    maxSelectable={required}
                    onToggle={toggleHandCard}
                    pending={pending}
                    hint={
                      view.you.canAct
                        ? "Pick one card that could plausibly echo the clue."
                        : isStory
                          ? "These are the cards you kept. You'll draw back up to a full hand next round."
                          : "Your remaining cards. You'll draw back up to a full hand after the round."
                    }
                    confirmLabel="Submit Echo"
                    onConfirm={() => void submitDecoys()}
                    confirmDisabled={selectedHand.length !== required}
                    footnote={
                      view.you.canAct
                        ? "Once submitted, your Echo is locked in. After the Weave, you'll guess on the revealed cards."
                        : undefined
                    }
                  />
                </div>
              )}

              {/* ---------------------------------------------------------------- */}
              {/* WEAVING (extra fifth beat)                                       */}
              {/* ---------------------------------------------------------------- */}
              {phase === "weaving" && (
                <div className="weaving-view">
                  <ClueBanner view={view} compact />
                  <div className="weaving-stage">
                    <span className="eyebrow eyebrow--plain">
                      <Sparkles size={14} aria-hidden="true" /> Step 3 · Weaving the threads
                    </span>
                    <h2>The cards are being woven together.</h2>
                    <p>
                      {isStory
                        ? "Your clue and every Echo are being shuffled face down. Guessing opens in a heartbeat."
                        : "Every Echo is in. The cards are shuffled face down — get ready to find the Lorekeeper's card."}
                    </p>
                    <div className="weaving-fan" aria-hidden="true">
                      {view.tableCards.map((card, index) => {
                        const total = view.tableCards.length;
                        return (
                          <div
                            key={card.cardId}
                            className="weaving-card"
                            style={
                              {
                                "--x": `${(index - (total - 1) / 2) * 58}px`,
                                "--r": `${(index - (total - 1) / 2) * 7}deg`,
                                "--i": index,
                                zIndex: index,
                              } as CSSProperties
                            }
                          >
                            <CardBack size="md" />
                          </div>
                        );
                      })}
                    </div>
                    <span className="weaving-stage__whisper">
                      <Sparkles size={14} aria-hidden="true" /> No more clues. No more Echoes. Only instinct.
                    </span>
                  </div>
                </div>
              )}

              {/* ---------------------------------------------------------------- */}
              {/* GUESSING                                                         */}
              {/* ---------------------------------------------------------------- */}
              {phase === "voting" && (
                <div className="voting-view">
                  <ClueBanner view={view} compact />

                  <div className="voting-head">
                    <span className="eyebrow eyebrow--plain">
                      <Vote size={14} aria-hidden="true" /> Step 4 · Find the Lorekeeper's card
                    </span>
                    <h2>
                      {isStory
                        ? "Your clue is doing its work. Let them wonder."
                        : view.you.voteFor
                          ? "Your guess is locked in."
                          : `Which card belongs to ${storyteller?.name ?? "the Lorekeeper"}?`}
                    </h2>
                    <p>
                      {isStory
                        ? "You don't guess this round. Watch the others study the cards — some will find yours, some will fall for an Echo."
                        : view.you.voteFor
                          ? votedCount >= voterCount
                            ? "All guesses are in. Counting them up…"
                            : `${votedCount} of ${voterCount} guesses are in. Waiting for the rest of the table.`
                          : "Choose the card you think the Lorekeeper hid behind their clue. You can't guess your own Echo."}
                    </p>
                    {!isStory && !view.you.voteFor && view.you.canAct && (
                      <span className="voting-shortcut-hint">
                        Press <kbd>1</kbd>–<kbd>{view.tableCards.length}</kbd> to pick a card · <kbd>Enter</kbd> to confirm
                      </span>
                    )}
                  </div>

                  <div className={`vote-grid vote-grid--${view.tableCards.length}`} role="group" aria-label="Cards on the table">
                    {view.tableCards.map((card, index) => {
                      const selected = activeVote === card.cardId;
                      const locked = Boolean(view.you.voteFor);
                      const disabled =
                        !view.you.canAct || card.isOwn || locked || pending || isStory;
                      return (
                        <div
                          key={card.cardId}
                          className={`vote-card ${card.isOwn ? "is-own" : ""} ${selected ? "is-chosen" : ""}`}
                        >
                          <StoryCard
                            cardId={card.cardId}
                            badgeNumber={index + 1}
                            selected={selected}
                            disabled={disabled}
                            onClick={
                              disabled
                                ? undefined
                                : () => {
                                    setSelectedVote(card.cardId);
                                  }
                            }
                            cornerBadge={
                              card.isOwn ? (
                                <span className="card-ribbon card-ribbon--yours">
                                  {isStory ? "Your card" : "Your Echo"}
                                </span>
                              ) : undefined
                            }
                            ariaLabel={`Card ${index + 1}${card.isOwn ? ", your card, cannot guess" : ", guess this card"}`}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="vote-bar">
                    <div className="vote-bar__status">
                      {isStory ? (
                        <>
                          <span className="vote-bar__icon vote-bar__icon--gold">
                            <Crown size={17} aria-hidden="true" />
                          </span>
                          <p>
                            <strong>Lorekeeper's view.</strong> {votedCount} of {voterCount} guesses are in.
                            Your own card is marked for you.
                          </p>
                        </>
                      ) : view.you.voteFor ? (
                        <>
                          <span className="vote-bar__icon vote-bar__icon--done">
                            {votedCount >= voterCount ? <Check size={17} aria-hidden="true" /> : <Spinner size={16} />}
                          </span>
                          <p>
                            <strong>Guess locked.</strong>{" "}
                            {votedCount >= voterCount
                              ? "Revealing the truth…"
                              : `${voterCount - votedCount} ${voterCount - votedCount === 1 ? "player is" : "players are"} still deciding.`}
                          </p>
                        </>
                      ) : (
                        <>
                          <span className="vote-bar__icon">
                            <Info size={17} aria-hidden="true" />
                          </span>
                          <p>
                            <strong>Take your time.</strong> Your guess stays secret until everyone has
                            chosen.
                          </p>
                        </>
                      )}
                      <div className="vote-dots" aria-hidden="true">
                        {Array.from({ length: voterCount }).map((_, index) => (
                          <span key={index} className={index < votedCount ? "is-in" : ""} />
                        ))}
                      </div>
                    </div>

                    {!isStory && !view.you.voteFor && (
                      <button
                        type="button"
                        className="btn btn--primary btn--lg"
                        onClick={() => void confirmVote()}
                        disabled={!selectedVote || !view.you.canAct || pending}
                      >
                        {pending ? <Spinner size={17} /> : <Lock size={17} aria-hidden="true" />}
                        {pending ? "Locking in…" : "Confirm guess"}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* ---------------------------------------------------------------- */}
              {/* REVEAL                                                           */}
              {/* ---------------------------------------------------------------- */}
              {phase === "reveal" && (
                <div className="reveal-view-wrap">
                  <ClueBanner view={view} compact />
                  <RevealView
                    view={view}
                    isHost={view.you.isHost}
                    onContinue={() => void continueRound()}
                    continuing={continuing}
                    countdown={countdown}
                    progress={progress}
                  />
                </div>
              )}
            </section>
            </div>
          </>
        )}
      </div>

      <Modal
        open={leaveOpen}
        onClose={() => {
          if (!leaving) setLeaveOpen(false);
        }}
        title="Leave this game?"
        size="sm"
      >
        <p className="confirm-text">
          If you leave now, a computer takes over your seat immediately so the story can keep going. Your
          final score will still be saved to your history, but you won't be able to rejoin this table.
        </p>
        <div className="modal-actions">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setLeaveOpen(false)}
            disabled={leaving}
            data-autofocus
          >
            Stay in the game
          </button>
          <button type="button" className="btn btn--danger" onClick={() => void handleLeave()} disabled={leaving}>
            {leaving ? <Spinner size={16} /> : <LogOut size={16} aria-hidden="true" />}
            {leaving ? "Leaving…" : "Leave table"}
          </button>
        </div>
      </Modal>

      <GameHelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      <div className="reaction-floats" aria-live="polite">
        {reactions.map((reaction) => (
          <div key={reaction.id} className="reaction-float">
            <span className="reaction-float__emoji">{reaction.emoji}</span>
            <span className="reaction-float__name">{reaction.playerName}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

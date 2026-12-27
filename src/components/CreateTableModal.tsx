import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { Bot, Globe2, Layers, Lock, Sparkles, Users } from "lucide-react";
import { DECK_THEMES, type DeckThemeId } from "../../shared/cards";
import { Modal } from "./Modal";
import { Spinner } from "./Spinner";
import { api, ApiError } from "../lib/api";
import { useI18n } from "../i18n/LanguageContext";
import { deckThemeDescription, deckThemeName } from "../i18n/content";

interface CreateTableModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: (gameId: number) => void;
}

const SEAT_OPTIONS = [
  { seats: 3, label: "Three", note: "Players race to 15 light" },
  { seats: 4, label: "Four", note: "Classic table · race to 25" },
  { seats: 5, label: "Five", note: "Room for a crowd · to 25" },
  { seats: 6, label: "Six", note: "A full house · race to 25" },
];

export function CreateTableModal({ open, onClose, onCreated }: CreateTableModalProps) {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [maxPlayers, setMaxPlayers] = useState(4);
  const [isPublic, setIsPublic] = useState(true);
  const [theme, setTheme] = useState<DeckThemeId>("all");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName("");
    setMaxPlayers(4);
    setIsPublic(true);
    setTheme("all");
    setError("");
    setSubmitting(false);
  }, [open]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Give your table a name of at least 2 characters.");
      return;
    }
    if (trimmed.length > 40) {
      setError("Table names can be at most 40 characters.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const { gameId } = await api.createTable({ name: trimmed, maxPlayers, isPublic, theme });
      onCreated(gameId);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.code === "IN_ACTIVE_GAME" && typeof err.data.gameId === "number") {
          setError("You're already in a game. Finish or leave it before opening a new table.");
        } else {
          setError(err.message);
        }
      } else {
        setError("Couldn't create the table. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        if (!submitting) onClose();
      }}
      title={t("Open a new table")}
      subtitle={t("Name it, choose how many seats to set out, then invite your players.")}
      size="md"
    >
      <form className="create-form" onSubmit={handleSubmit}>
        {error && (
          <div className="form-alert" role="alert">
            {t(error)}
          </div>
        )}

        <div className="field">
          <label htmlFor="table-name">{t("Table name")}</label>
          <div className="field__control">
            <Sparkles size={18} aria-hidden="true" />
            <input
              id="table-name"
              data-autofocus
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (error) setError("");
              }}
              placeholder={t("Friday night at the Moonshine Café")}
              maxLength={40}
              autoComplete="off"
              aria-describedby="table-name-hint"
            />
          </div>
          <p className="field__hint" id="table-name-hint">
            {name.trim().length > 0
              ? t("{count}/40 characters", { count: name.trim().length })
              : t("Pick something with a little atmosphere.")}
          </p>
        </div>

        <fieldset className="choice-group">
          <legend>
            <Users size={16} aria-hidden="true" /> {t("How many seats?")}
          </legend>
          <div className="seat-options">
            {SEAT_OPTIONS.map((option) => (
              <button
                key={option.seats}
                type="button"
                className={`seat-option ${maxPlayers === option.seats ? "is-selected" : ""}`}
                onClick={() => setMaxPlayers(option.seats)}
                aria-pressed={maxPlayers === option.seats}
                aria-label={`${t(option.label)} — ${t(option.note)}`}
              >
                <span className="seat-option__number">{option.seats}</span>
                <span className="seat-option__label">{t(option.label)}</span>
                <span className="seat-option__note">{t(option.note)}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="choice-group">
          <legend>
            <Layers size={16} aria-hidden="true" /> {t("Which deck will you play?")}
          </legend>
          <div className="theme-options">
            {DECK_THEMES.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`theme-option ${theme === option.id ? "is-selected" : ""}`}
                style={{ "--deck-accent": option.accent } as CSSProperties}
                onClick={() => setTheme(option.id as DeckThemeId)}
                aria-pressed={theme === option.id}
                aria-label={`${deckThemeName(t, option.id)}, ${option.count} ${t("cards")}`}
              >
                <span className="theme-option__dot" aria-hidden="true" />
                <span className="theme-option__text">
                  <strong>{deckThemeName(t, option.id)}</strong>
                  <small>{t("{count} cards", { count: option.count })}</small>
                </span>
              </button>
            ))}
          </div>
          <p className="theme-options__hint">{deckThemeDescription(t, theme)}</p>
        </fieldset>

        <fieldset className="choice-group">
          <legend>
            <Globe2 size={16} aria-hidden="true" /> {t("Who can find it?")}
          </legend>
          <div className="visibility-options">
            <button
              type="button"
              className={`visibility-option ${isPublic ? "is-selected" : ""}`}
              onClick={() => setIsPublic(true)}
              aria-pressed={isPublic}
            >
              <span className="visibility-option__icon">
                <Globe2 size={19} aria-hidden="true" />
              </span>
              <span>
                <strong>{t("Public table")}</strong>
                <small>{t("Listed in the lobby for anyone to join.")}</small>
              </span>
            </button>
            <button
              type="button"
              className={`visibility-option ${!isPublic ? "is-selected" : ""}`}
              onClick={() => setIsPublic(false)}
              aria-pressed={!isPublic}
            >
              <span className="visibility-option__icon">
                <Lock size={19} aria-hidden="true" />
              </span>
              <span>
                <strong>{t("Private table")}</strong>
                <small>{t("Hidden from the lobby — join by invite link.")}</small>
              </span>
            </button>
          </div>
        </fieldset>

        <div className="create-form__note">
          <Bot size={17} aria-hidden="true" />
          <p>{t("Friends scarce? You can add computer players in the waiting room to fill empty seats.")}</p>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn--ghost" onClick={onClose} disabled={submitting}>
            {t("Cancel")}
          </button>
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? (
              <>
                <Spinner size={17} /> {t("Setting the table…")}
              </>
            ) : (
              t("Create table")
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}

import { Check, Send } from "lucide-react";
import { getCard } from "../../../shared/cards";
import { StoryCard } from "../StoryCard";
import { Spinner } from "../Spinner";
import { useI18n } from "../../i18n/LanguageContext";

interface HandDockProps {
  cardIds: string[];
  selectable: boolean;
  selectedIds: string[];
  maxSelectable: number;
  onToggle?: (cardId: string) => void;
  hint: string;
  pending?: boolean;
  confirmLabel?: string;
  onConfirm?: () => void;
  confirmDisabled?: boolean;
  footnote?: string;
}

export function HandDock({
  cardIds,
  selectable,
  selectedIds,
  maxSelectable,
  onToggle,
  hint,
  pending = false,
  confirmLabel,
  onConfirm,
  confirmDisabled = false,
  footnote,
}: HandDockProps) {
  const { t, tp } = useI18n();
  const sorted = [...cardIds].sort((a, b) => getCard(a).number - getCard(b).number);
  const showConfirm = Boolean(confirmLabel && onConfirm);

  return (
    <section className={`hand-dock ${selectable ? "hand-dock--selectable" : "hand-dock--static"}`} aria-label={t("Your hand")}>
      <div className="hand-dock__bar">
        <div className="hand-dock__title">
          <span className="hand-dock__eyebrow">{t("Your hand")}</span>
          <span className="hand-dock__count">
            {tp(cardIds.length, "{count} card", "{count} cards")}
          </span>
        </div>
        <p className="hand-dock__hint">{hint}</p>
        {selectable && (
          <span className={`selection-pill ${selectedIds.length === maxSelectable ? "is-complete" : ""}`}>
            {selectedIds.length === maxSelectable && <Check size={13} strokeWidth={3} aria-hidden="true" />}
            {t("{selected} of {max} selected", { selected: selectedIds.length, max: maxSelectable })}
          </span>
        )}
      </div>

      <div className="hand-scroll">
        <div className="hand-row">
          {sorted.map((cardId) => {
            const selected = selectedIds.includes(cardId);
            if (selectable && onToggle) {
              return (
                <StoryCard
                  key={cardId}
                  cardId={cardId}
                  selected={selected}
                  disabled={pending}
                  onClick={() => onToggle(cardId)}
                  className="hand-card"
                />
              );
            }
            return <StoryCard key={cardId} cardId={cardId} className="hand-card hand-card--static" dimmed={pending} />;
          })}
        </div>
      </div>

      {(showConfirm || (selectable && footnote)) && (
        <div className={`hand-dock__actions ${showConfirm ? "hand-dock__actions--confirm" : "hand-dock__actions--text"}`}>
          <span className="hand-dock__footnote">{footnote}</span>
          {showConfirm && (
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={onConfirm}
              disabled={confirmDisabled || pending}
            >
              {pending ? <Spinner size={17} /> : <Send size={17} aria-hidden="true" />}
              {pending ? t("Sending…") : confirmLabel}
            </button>
          )}
        </div>
      )}
    </section>
  );
}

import { Check } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { getCard } from "../../shared/cards";
import { useI18n } from "../i18n/LanguageContext";

interface StoryCardProps {
  cardId: string;
  selected?: boolean;
  dimmed?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  /** Number shown in the corner. Used for table positions during voting/reveal. */
  badgeNumber?: number | string;
  /** Small badge shown in the top-right corner. */
  cornerBadge?: ReactNode;
  showTitleAlways?: boolean;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  children?: ReactNode;
}

export function StoryCard({
  cardId,
  selected = false,
  dimmed = false,
  disabled = false,
  onClick,
  badgeNumber,
  cornerBadge,
  showTitleAlways = false,
  className = "",
  style,
  ariaLabel,
  children,
}: StoryCardProps) {
  const { t } = useI18n();
  const card = getCard(cardId);
  const interactive = typeof onClick === "function";
  const classes = [
    "story-card",
    selected ? "is-selected" : "",
    dimmed ? "is-dimmed" : "",
    disabled ? "is-disabled" : "",
    showTitleAlways ? "shows-title" : "",
    interactive ? "is-interactive" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <div className="story-card__frame">
        <div className="story-card__art">
          <img src={card.image} alt="" draggable={false} loading="lazy" />
        </div>
        {badgeNumber !== undefined && <span className="story-card__index">{badgeNumber}</span>}
        {cornerBadge && <span className="story-card__corner">{cornerBadge}</span>}
        {selected && (
          <span className="story-card__check" aria-hidden="true">
            <Check size={15} strokeWidth={3} />
          </span>
        )}
        <div className="story-card__title-veil">
          <span>{card.title}</span>
        </div>
        {children}
      </div>
    </>
  );

  if (interactive) {
    return (
      <button
        type="button"
        className={classes}
        style={style}
        onClick={onClick}
        disabled={disabled}
        aria-pressed={selected}
        aria-label={ariaLabel ?? `${card.title}${selected ? `, ${t("selected")}` : ""}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className={classes} style={style}>
      {content}
    </div>
  );
}

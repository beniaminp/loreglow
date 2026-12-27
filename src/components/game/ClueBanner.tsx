import { Quote } from "lucide-react";
import type { GameView } from "../../../shared/types";
import { LumenToken } from "../LumenToken";
import { useI18n } from "../../i18n/LanguageContext";
import { useTranslatedText } from "../../hooks/useTranslatedText";

export function ClueBanner({
  view,
  compact = false,
}: {
  view: GameView;
  compact?: boolean;
}) {
  const { t } = useI18n();
  const storyteller = view.players.find((p) => p.isStoryteller);
  const displayClue = useTranslatedText(view.clue, { skip: Boolean(storyteller?.isYou) });
  if (!view.clue) return null;
  return (
    <div className={`clue-banner ${compact ? "clue-banner--compact" : ""}`}>
      <span className="clue-banner__mark" aria-hidden="true">
        <Quote size={18} fill="currentColor" />
      </span>
      <div className="clue-banner__content">
        <span className="clue-banner__label">{t("The clue")}</span>
        <blockquote>{displayClue}</blockquote>
      </div>
      {storyteller && (
        <div className="clue-banner__by" title={t("Clue by {name}", { name: storyteller.name })}>
          <LumenToken color={storyteller.color} size={compact ? 24 : 30} />
          <span>
            <small>{t("Lorekeeper")}</small>
            <strong>{storyteller.isYou ? t("You") : storyteller.name}</strong>
          </span>
        </div>
      )}
    </div>
  );
}

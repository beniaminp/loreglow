import { Check, Eye, Layers, Lightbulb, Sparkles, Vote } from "lucide-react";
import type { GamePhase } from "../../../shared/types";
import { useI18n } from "../../i18n/LanguageContext";

const STEPS: Array<{ key: Exclude<GamePhase, "waiting" | "finished">; label: string; icon: typeof Lightbulb }> = [
  { key: "storytelling", label: "Clue", icon: Lightbulb },
  { key: "submitting", label: "Echoes", icon: Layers },
  { key: "weaving", label: "Weave", icon: Sparkles },
  { key: "voting", label: "Guess", icon: Vote },
  { key: "reveal", label: "Reveal", icon: Eye },
];

export function PhaseStepper({ phase }: { phase: GamePhase }) {
  const { t } = useI18n();
  const activeIndex = phase === "finished" ? STEPS.length : STEPS.findIndex((step) => step.key === phase);
  return (
    <ol className="phase-stepper" aria-label={t("Round progress")}>
      {STEPS.map((step, index) => {
        const Icon = step.icon;
        const state = index < activeIndex ? "done" : index === activeIndex ? "active" : "todo";
        return (
          <li
            key={step.key}
            className={`phase-step phase-step--${state}`}
            aria-current={state === "active" ? "step" : undefined}
          >
            <span className="phase-step__dot">
              {state === "done" ? <Check size={13} strokeWidth={3} aria-hidden="true" /> : <Icon size={14} aria-hidden="true" />}
            </span>
            <span className="phase-step__label">{t(step.label)}</span>
            {index < STEPS.length - 1 && <span className="phase-step__line" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}

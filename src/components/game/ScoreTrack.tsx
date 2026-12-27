import type { CSSProperties } from "react";
import { Sparkles } from "lucide-react";
import type { GameView } from "../../../shared/types";
import { LumenToken } from "../LumenToken";
import { useI18n } from "../../i18n/LanguageContext";

/**
 * Loreglow's board: a constellation track from 0 to the target score with five stepping stones.
 * Every player's Lumen spark floats along the track at their current score.
 */
export function ScoreTrack({ view }: { view: GameView }) {
  const { t } = useI18n();
  const target = Math.max(1, view.targetScore);
  const segments = target % 5 === 0 ? 5 : target % 3 === 0 ? 3 : target <= 10 ? Math.max(1, Math.min(target, 4)) : 5;
  const nodes = Array.from({ length: segments + 1 }, (_, index) => Math.round((target * index) / segments));

  const sorted = [...view.players].sort((a, b) => a.score - b.score || a.seat - b.seat);
  const laneValues: number[][] = [[], [], []];
  const placed = sorted.map((player) => {
    const pct = Math.max(0, Math.min(100, (player.score / target) * 100));
    const near = (lane: number) => laneValues[lane].filter((value) => Math.abs(value - pct) < 8).length;

    let lane = -1;
    for (let index = 0; index < laneValues.length; index++) {
      if (near(index) === 0) {
        lane = index;
        break;
      }
    }
    if (lane === -1) {
      let fewest = Infinity;
      lane = 0;
      for (let index = 0; index < laneValues.length; index++) {
        const count = near(index);
        if (count < fewest) {
          fewest = count;
          lane = index;
        }
      }
    }
    const shift = near(lane) * 21;
    laneValues[lane].push(pct);
    return { player, pct, lane, shift };
  });

  return (
    <section className="score-track" aria-label={t("Constellation Track — first to {target} light", { target })}>
      <div className="score-track__head">
        <span className="score-track__title">
          <Sparkles size={15} aria-hidden="true" /> {t("Constellation Track")}
        </span>
        <span className="score-track__meta">
          {t("First to {target} light", { target })}
          {view.players.length === 3 ? ` · ${t("three-player table")}` : ""}
        </span>
      </div>
      <div className="score-track__rail">
        <div className="score-track__line" aria-hidden="true" />
        {placed.map(({ player, pct, lane, shift }) => (
          <div
            key={player.id}
            className={`score-track__token ${player.isYou ? "is-you" : ""} ${player.isStoryteller ? "is-keeper" : ""}`}
            style={
              {
                left: `${pct}%`,
                "--track-top": `${6 + lane * 25}px`,
                "--track-shift": `${shift}px`,
                // Phone rail: same lanes squeezed into a slim track (see table.css mobile rules).
                "--track-top-sm": `${lane * 9}px`,
                "--track-shift-sm": `${shift * 0.55}px`,
              } as CSSProperties
            }
            title={`${player.name}: ${player.score} / ${target}`}
            aria-label={t("{name}: {score} of {target}", { name: player.name, score: player.score, target })}
          >
            <LumenToken color={player.color} size={28} />
          </div>
        ))}
        {nodes.map((value, index) => (
          <div key={index} className="score-track__node" style={{ left: `${(value / target) * 100}%` }}>
            <span className="score-track__dot" aria-hidden="true" />
            <span className="score-track__label">{value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

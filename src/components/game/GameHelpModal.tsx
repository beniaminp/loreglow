import { Clock3, Crown, Eye, Layers, Lightbulb, Scale, Sparkles, Vote } from "lucide-react";
import { Modal } from "../Modal";

const STEPS = [
  {
    icon: Lightbulb,
    title: "The Lorekeeper gives a clue",
    text: "One player becomes the Lorekeeper, hides a card and says a word or phrase inspired by it.",
  },
  {
    icon: Layers,
    title: "Seekers weave in Echoes",
    text: "Everyone else adds one Echo card from their hand that could pass for the Lorekeeper's card.",
  },
  {
    icon: Sparkles,
    title: "The Weave",
    text: "A brief hush falls while all cards are shuffled together and laid face down.",
  },
  {
    icon: Vote,
    title: "Seekers guess",
    text: "Cards are revealed by number. Each Seeker secretly picks one card — never their own Echo.",
  },
  {
    icon: Scale,
    title: "The reveal",
    text: "The Lorekeeper's card is shown, guesses are counted and every point of light is awarded.",
  },
];

export function GameHelpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Quick rules & scoring"
      subtitle="Loreglow in a nutshell — your seat and the timer wait while this is open."
      size="lg"
    >
      <div className="help-modal">
        <div className="help-modal__steps">
          <h3>
            <Sparkles size={16} aria-hidden="true" /> A round in five steps
          </h3>
          <ol>
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <span className="help-modal__step-icon">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <div>
                  <strong>
                    {index + 1}. {title}
                  </strong>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="help-modal__scoring">
          <h3>
            <Crown size={16} aria-hidden="true" /> How light is scored
          </h3>
          <div className="help-modal__rule help-modal__rule--danger">
            <div className="help-modal__rule-title">
              <strong>Flat round:</strong> nobody or everybody finds the Lorekeeper's card
            </div>
            <div className="help-modal__rule-points">
              <span>
                Lorekeeper <b>0</b>
              </span>
              <span className="is-good">
                Every Seeker <b>+1</b>
              </span>
            </div>
            <p>No Echo bonuses apply in a flat round.</p>
          </div>
          <div className="help-modal__rule help-modal__rule--sweet">
            <div className="help-modal__rule-title">
              <strong>Balanced clue:</strong> some — but not all — Seekers find the card
            </div>
            <div className="help-modal__rule-points">
              <span className="is-good">
                Lorekeeper <b>+3</b>
              </span>
              <span className="is-good">
                Correct Seeker <b>+2</b>
              </span>
              <span className="is-gold">
                Each vote on your Echo <b>+1</b>
              </span>
            </div>
            <p>
              <strong>Solo bonus:</strong> if exactly one Seeker finds the card, the Lorekeeper earns{" "}
              <b>+4</b> and that solo Seeker earns <b>+3</b> instead. Echo votes still add +1 each.
            </p>
          </div>
        </div>

        <div className="help-modal__notes">
          <p>
            <strong>Race to the light:</strong> first to <strong>25 light</strong> wins at 4–6 players;
            three-player tables play to <strong>15 light</strong>. Tied leaders share the victory. Everyone
            holds six cards and submits one Echo each round.
          </p>
          <p>
            <Clock3 size={14} aria-hidden="true" />
            <span>
              The Weave lasts a couple of seconds. After each reveal the next round starts in about 10
              seconds; the host can start it sooner.
            </span>
          </p>
          <p>
            <Eye size={14} aria-hidden="true" />
            <span>
              You can't guess your own Echo. Disconnected players are covered by autopilot so the table
              never stalls.
            </span>
          </p>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn--primary" onClick={onClose} data-autofocus>
            Back to the round
          </button>
        </div>
      </div>
    </Modal>
  );
}

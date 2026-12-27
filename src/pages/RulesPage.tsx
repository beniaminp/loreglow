import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Crown,
  Eye,
  Layers,
  Lightbulb,
  Scale,
  Shuffle,
  Sparkles,
  Trophy,
  Users,
  Vote,
} from "lucide-react";
import { AppShell } from "../components/AppShell";
import { LumenToken } from "../components/LumenToken";
import { useAuth } from "../context/AuthContext";
import { SEAT_THEMES } from "../../shared/cards";

const FLOW = [
  {
    icon: Lightbulb,
    title: "The Lorekeeper gives a clue",
    body: "The Lorekeeper looks at their six cards, chooses one without showing it, and says a word, phrase or sentence inspired by it. A clue can be poetic, funny, borrowed from a song, or just a feeling — anything that paints a picture without giving the card away.",
  },
  {
    icon: Layers,
    title: "Seekers weave in an Echo",
    body: "Every other player secretly chooses one card from their own hand that could fit the clue, and slips it face down to the Lorekeeper. These are Echo cards. The Lorekeeper shuffles all Echoes together with their own hidden card.",
  },
  {
    icon: Shuffle,
    title: "The Weave",
    body: "A brief, dramatic hush: the shuffled cards are laid face down in a numbered row — one card per player — before anyone is allowed to look. This is the Weave, Loreglow's extra beat between choosing cards and guessing.",
  },
  {
    icon: Vote,
    title: "Seekers guess in secret",
    body: "The cards are revealed by number. Each Seeker secretly chooses the card they believe is the Lorekeeper's. You may never guess your own Echo. When every Seeker has chosen, the guesses are revealed together.",
  },
  {
    icon: Scale,
    title: "The reveal and the light",
    body: "The Lorekeeper turns over their card and the table counts the light. Balanced clues reward everyone; clues that are too obvious or too obscure fall flat. Echo owners collect a little extra light for every guess that lands on their Echo.",
  },
];

export function RulesPage() {
  const { user } = useAuth();
  const ctaTo = user ? "/lobby" : "/register";

  useEffect(() => {
    document.title = "How to play · Loreglow";
  }, []);

  return (
    <AppShell>
      <div className="rules-page">
        <div className="container rules-container">
          <header className="rules-hero">
            <span className="eyebrow eyebrow--plain">
              <BookOpen size={14} aria-hidden="true" /> The Loreglow rulebook
            </span>
            <h1>
              How to play <em>Loreglow</em>
            </h1>
            <p>
              Loreglow is an original party game of dreamlike pictures, subtle clues and playful
              misdirection for 3–6 players. One player takes the role of Lorekeeper and hides a card behind
              a clue; everyone else weaves in a convincing Echo of their own, then tries to guess which card
              belongs to the Lorekeeper.
            </p>
            <div className="rules-hero__meta">
              <span>
                <Users size={15} aria-hidden="true" /> 3–6 players
              </span>
              <span>
                <Trophy size={15} aria-hidden="true" /> First to 25 light · 15 at three players
              </span>
              <span>
                <Sparkles size={15} aria-hidden="true" /> 264 original cards in six collections
              </span>
            </div>
          </header>

          <div className="rules-layout">
            <div className="rules-main">
              <section className="rule-section">
                <div className="rule-section__head">
                  <span className="rule-number">01</span>
                  <h2>Setting up</h2>
                </div>
                <ul className="rule-list">
                  <li>
                    <strong>Sit 3 to 6 players around the table and choose a deck.</strong> Play with the full
                    264-card library, the original Storybook Classics collection, or one of five 36-card
                    themed decks: Cosmic Voyages, Enchanted Beasts, Cozy Hearth, Wild Earth or Dream
                    Machines. Each player takes a coloured Lumen token and places it at 0 on the
                    Constellation Track.
                  </li>
                  <li>
                    <strong>Deal six cards to every player</strong> and keep your hand secret. The rest of
                    the deck forms the draw pile.
                  </li>
                  <li>
                    <strong>Choose the first Lorekeeper.</strong> At an online table the host begins as
                    Lorekeeper. After each round the role passes clockwise to the next player.
                  </li>
                  <li>
                    <strong>Set your target.</strong> Three-player tables race to <strong>15 light</strong>;
                    tables of four to six players race to <strong>25 light</strong>.
                  </li>
                </ul>
              </section>

              <section className="rule-section">
                <div className="rule-section__head">
                  <span className="rule-number">02</span>
                  <h2>A round in five steps</h2>
                </div>
                <div className="rule-flow">
                  {FLOW.map(({ icon: Icon, title, body }, index) => (
                    <article className="rule-flow__item" key={title}>
                      <span className="rule-flow__icon">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div>
                        <h3>
                          <span className="rule-flow__step">Step {index + 1}</span> {title}
                        </h3>
                        <p>{body}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="rule-section" id="scoring">
                <div className="rule-section__head">
                  <span className="rule-number">03</span>
                  <h2>Scoring the light</h2>
                </div>
                <p className="rule-lead">
                  A good clue is a walk along a glowing thread: if it is too clear, everyone finds the
                  Lorekeeper's card; if it is too foggy, nobody does. Either extreme makes a{" "}
                  <strong>flat round</strong>. The sweet spot is a <strong>balanced clue</strong> — some,
                  but not all, Seekers find the card.
                </p>
                <div className="table-scroll">
                  <table className="rules-table">
                    <thead>
                      <tr>
                        <th>Round type</th>
                        <th>Lorekeeper</th>
                        <th>Seekers who found the card</th>
                        <th>Echo owners</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Flat round</strong> — <strong>nobody</strong> or <strong>everyone</strong>{" "}
                          guesses the Lorekeeper's card
                        </td>
                        <td>
                          <span className="pts pts--zero">0</span>
                        </td>
                        <td>
                          <span className="pts">+1 each</span> <small>(every Seeker, whether right or wrong)</small>
                        </td>
                        <td>No Echo bonuses</td>
                      </tr>
                      <tr className="is-highlight">
                        <td>
                          <strong>Balanced clue</strong> — <strong>some, but not all,</strong> Seekers guess
                          the Lorekeeper's card
                        </td>
                        <td>
                          <span className="pts">+3</span>{" "}
                          <small>
                            (<span className="pts pts--gold">+4</span> with the solo bonus)
                          </small>
                        </td>
                        <td>
                          <span className="pts">+2 each</span>{" "}
                          <small>
                            (the solo finder earns <span className="pts pts--gold">+3</span>)
                          </small>
                        </td>
                        <td>
                          <span className="pts pts--gold">+1 per guess</span> placed on their Echo
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="rule-callout rule-callout--solo">
                  <LumenToken color={SEAT_THEMES[1].color} size={34} />
                  <p>
                    <strong>The solo spark.</strong> If exactly one Seeker finds the Lorekeeper's card, the
                    clue was perfectly balanced for that player. The Lorekeeper earns 4 light instead of 3,
                    and the solo Seeker earns 3 instead of 2. Echo guesses are still worth 1 light each —
                    including any guess placed on the solo Seeker's own Echo.
                  </p>
                </div>
                <div className="rule-callout">
                  <LumenToken color={SEAT_THEMES[2].color} size={34} />
                  <p>
                    <strong>Worked example.</strong> Four players: the Lorekeeper, and three Seekers. Only
                    one Seeker finds the Lorekeeper's card — a solo find. One of the other two Seekers
                    guesses the solo finder's Echo, and the last Seeker guesses a different Echo. The
                    Lorekeeper earns 4 light, the solo Seeker earns 3 + 1 = 4, the Echo owner earns 1, and
                    the last Seeker earns 0.
                  </p>
                </div>
              </section>

              <section className="rule-section">
                <div className="rule-section__head">
                  <span className="rule-number">04</span>
                  <h2>The Constellation Track &amp; end of the game</h2>
                </div>
                <ul className="rule-list">
                  <li>
                    <strong>Move your Lumen.</strong> Each player's Lumen token advances along the
                    Constellation Track by the light they earned. The online board shows every milestone at
                    a glance — five glowing stepping stones from 0 to your target.
                  </li>
                  <li>
                    <strong>Refresh your hand.</strong> All cards played this round go to the discard pile.
                    Every player draws back up to six cards. If the draw pile runs out, the discard pile is
                    shuffled back into it. In a 36-card themed deck at a full six-player table, the six
                    played cards are recycled every single round.
                  </li>
                  <li>
                    <strong>The role rotates.</strong> The player clockwise from the current Lorekeeper
                    becomes the next Lorekeeper.
                  </li>
                  <li>
                    <strong>The game ends immediately</strong> when one or more players reach or pass the
                    target at the end of a round. The highest score wins; tied leaders share the victory.
                  </li>
                </ul>
              </section>

              <section className="rule-section rule-section--variant">
                <div className="rule-section__head">
                  <span className="rule-number">05</span>
                  <h2>Three-player tables</h2>
                </div>
                <p>
                  Three players keep the exact same five-step round, six-card hands and single-Echo rule —
                  there is no separate two-card variant to memorise. Because there are only two Seekers and
                  three cards on the table, three-player tables race to <strong>15 light</strong> instead of
                  25. The flat-round award is still 1 light per Seeker, and the solo spark still gives the
                  Lorekeeper 4 and the solo Seeker 3.
                </p>
              </section>

              <section className="rule-section rule-section--digital">
                <div className="rule-section__head">
                  <span className="rule-number">06</span>
                  <h2>Playing the online edition</h2>
                </div>
                <ul className="rule-list">
                  <li>
                    <strong>Tables &amp; invitations.</strong> Public tables appear in the lobby; private
                    tables stay hidden and join through their invite link. A table seats 3 to 6 players and
                    the host chooses the deck before opening it.
                  </li>
                  <li>
                    <strong>Computer Seekers &amp; Quick Play.</strong> The host can add computer players,
                    or use <strong>Quick play vs computers</strong> for an instant four-player game against
                    three bots. Computer players give authored clues, choose Echoes by matching clue motifs
                    to card tags, and guess with a pinch of intuition.
                  </li>
                  <li>
                    <strong>Weave &amp; reveal timing.</strong> The Weave lasts about two seconds. After a
                    reveal, the next round starts automatically after about ten seconds; the host can start
                    it sooner.
                  </li>
                  <li>
                    <strong>Stepping away.</strong> If you disconnect or leave during a game, autopilot
                    covers your seat so the table never stalls. Reconnect within 45 seconds to take back
                    control. Your final score still lands in your history.
                  </li>
                  <li>
                    <strong>264 original cards.</strong> Storybook Classics holds 84 dreamlike favorites.
                    Five themed collections — Cosmic Voyages, Enchanted Beasts, Cozy Hearth, Wild Earth and
                    Dream Machines — add 36 original cards each. Browse, search and filter them all in the{" "}
                    <Link to="/cards" className="rules-inline-link">
                      card gallery
                    </Link>
                    .
                  </li>
                  <li>
                    <strong>Rematches, reactions &amp; recaps.</strong> When a game ends the host can press{" "}
                    <strong>Play again</strong> to gather the same humans and bots at a fresh table. Send
                    floating reactions during play, and revisit every round's clue, outcome and scorers in
                    your history.
                  </li>
                </ul>
              </section>
            </div>

            <aside className="rules-aside">
              <div className="rules-aside__card">
                <span className="rules-aside__icon">
                  <Crown size={22} aria-hidden="true" />
                </span>
                <h3>The Lorekeeper's creed</h3>
                <ul>
                  <li>Too clear? Everyone finds it — flat round, you earn 0.</li>
                  <li>Too foggy? Nobody finds it — flat round, you earn 0.</li>
                  <li>Balanced? Some find it: you earn 3 light, or 4 with a solo finder.</li>
                </ul>
              </div>
              <div className="rules-aside__card rules-aside__card--soft">
                <span className="rules-aside__icon">
                  <Bot size={22} aria-hidden="true" />
                </span>
                <h3>Tips for weaving Echoes</h3>
                <ul>
                  <li>Choose a card that fits the clue in a slightly different way.</li>
                  <li>Every guess on your Echo earns you 1 light — even if you guessed wrong.</li>
                  <li>Never guess your own Echo. If exactly one Seeker finds the card, both of you earn extra.</li>
                </ul>
              </div>
              <div className="rules-aside__cta">
                <Eye size={18} aria-hidden="true" />
                <p>Ready to see what the cards are hiding?</p>
                <Link to={ctaTo} className="btn btn--primary btn--block">
                  {user ? "Go to the lobby" : "Create an account"} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

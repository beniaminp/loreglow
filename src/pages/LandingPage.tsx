import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Clock3,
  History,
  Layers,
  Lightbulb,
  MessagesSquare,
  MoonStar,
  Scale,
  Shuffle,
  Sparkles,
  Stars,
  Trophy,
  Users,
  Vote,
} from "lucide-react";
import { Brand } from "../components/Brand";
import { SiteFooter } from "../components/AppShell";
import { useAuth } from "../context/AuthContext";
import { getCard } from "../../shared/cards";

const STARS = [
  [6, 14, 1.6, 0.8], [14, 32, 1.1, 0.5], [22, 9, 1.8, 0.9], [29, 25, 1, 0.45], [36, 12, 1.3, 0.6],
  [44, 30, 1.7, 0.7], [52, 8, 1.1, 0.5], [58, 22, 2, 0.8], [65, 13, 1.1, 0.5], [71, 33, 1.5, 0.65],
  [79, 9, 1.6, 0.75], [86, 25, 1.2, 0.55], [93, 15, 1.9, 0.85], [97, 38, 1, 0.4], [10, 52, 1.2, 0.5],
  [18, 68, 1.5, 0.55], [27, 44, 1, 0.4], [34, 58, 1.4, 0.6], [49, 48, 1.1, 0.45], [61, 63, 1.5, 0.55],
  [74, 50, 1.2, 0.5], [83, 69, 1.6, 0.6], [91, 47, 1.1, 0.45], [96, 76, 1.3, 0.45], [4, 80, 1.3, 0.5],
  [41, 86, 1.1, 0.35], [68, 88, 1.4, 0.4], [88, 90, 1.2, 0.35], [55, 38, 1.3, 0.55], [15, 91, 1.2, 0.4],
] as const;

const HERO_CARDS = [
  { id: "c06", className: "hero-card--far-left" },
  { id: "c02", className: "hero-card--left" },
  { id: "c01", className: "hero-card--center" },
  { id: "c35", className: "hero-card--right" },
  { id: "c24", className: "hero-card--far-right" },
];

const STEPS = [
  {
    icon: Lightbulb,
    k: "01",
    title: "The Lorekeeper's clue",
    text: "One player hides a card and gives a clue — a word, a phrase, a feeling. Never show the card.",
  },
  {
    icon: Layers,
    k: "02",
    title: "Weave an Echo",
    text: "Every Seeker secretly chooses a card from their own hand that fits the clue, hoping to draw guesses away.",
  },
  {
    icon: Shuffle,
    k: "03",
    title: "The Weave",
    text: "A short, dramatic hush: every card is shuffled together and laid face down before anyone may look.",
  },
  {
    icon: Vote,
    k: "04",
    title: "Guess in secret",
    text: "The cards are revealed. Every Seeker guesses which one belongs to the Lorekeeper — never their own Echo.",
  },
  {
    icon: Scale,
    k: "05",
    title: "Share the light",
    text: "Balance the clue: some, but not all, should find it. Move your Lumen along the Constellation Track.",
  },
];

export function LandingPage() {
  const { user } = useAuth();
  const primaryTo = user ? "/lobby" : "/register";
  const secondaryTo = user ? "/rules" : "/login";

  useEffect(() => {
    document.title = "Loreglow — Every picture keeps a secret";
  }, []);

  return (
    <div className="landing">
      <header className="landing-header">
        <div className="container landing-header__inner">
          <Brand />
          <nav className="landing-nav" aria-label="Landing navigation">
            <a href="#how-it-works">How it works</a>
            <a href="#scoring">Scoring</a>
            <a href="#play">Play together</a>
            <Link to="/cards">Card gallery</Link>
            <Link to="/rules">Full rules</Link>
          </nav>
          <div className="landing-header__actions">
            {user ? (
              <>
                <Link to="/history" className="btn btn--ghost btn--sm">
                  Your history
                </Link>
                <Link to="/lobby" className="btn btn--primary btn--sm">
                  Enter lobby
                  <ArrowRight size={15} />
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn--ghost btn--sm">
                  Sign in
                </Link>
                <Link to="/register" className="btn btn--primary btn--sm">
                  Create account
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero__sky" aria-hidden="true">
          {STARS.map(([left, top, size, opacity], index) => (
            <span
              key={index}
              className="hero__star"
              style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, opacity }}
            />
          ))}
          <span className="hero__glow hero__glow--gold" />
          <span className="hero__glow hero__glow--teal" />
          <span className="hero__glow hero__glow--violet" />
        </div>

        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              A game of dreams, clues &amp; mischief
            </span>
            <h1>
              Every picture
              <br />
              keeps a <em>secret.</em>
            </h1>
            <p className="hero__lead">
              One Lorekeeper. A handful of dreamlike cards. A clue that is never quite obvious enough.
              Gather your favourite people — or a few clever computer rivals — and see who can read between
              the pictures in Loreglow, a game of dreamlike clues, Echoes and light.
            </p>
            <div className="hero__actions">
              <Link to={primaryTo} className="btn btn--primary btn--lg">
                {user ? "Enter the lobby" : "Start a story"}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to={secondaryTo} className="btn btn--ghost btn--lg">
                {user ? "Read the rules" : "I already have an account"}
              </Link>
            </div>
            <ul className="hero__facts" aria-label="Game facts">
              <li>
                <Users size={16} aria-hidden="true" /> 3–6 players
              </li>
              <li>
                <Bot size={16} aria-hidden="true" /> Computer rivals
              </li>
              <li>
                <Trophy size={16} aria-hidden="true" /> First to 25 light
              </li>
            </ul>
          </div>

          <div className="hero__art" aria-label="A fan of dreamlike illustrated story cards">
            {HERO_CARDS.map(({ id, className }) => {
              const card = getCard(id);
              return (
                <div key={id} className={`hero-card ${className}`}>
                  <img src={card.image} alt={card.title} draggable={false} />
                </div>
              );
            })}
            <div className="hero-bubble hero-bubble--clue">
              <span className="hero-bubble__label">The Lorekeeper's clue</span>
              <span className="hero-bubble__quote">“A paper boat sails across a moonlit sea…”</span>
            </div>
            <div className="hero-bubble hero-bubble--vote">
              <span className="hero-bubble__lumens" aria-hidden="true">
                <i style={{ background: "#f26b4e" }} />
                <i style={{ background: "#2bb3a3" }} />
                <i style={{ background: "#f2a93b" }} />
              </span>
              <span>
                <strong>3 of 4</strong> found the card
              </span>
            </div>
          </div>
        </div>
        <div className="hero__horizon" aria-hidden="true">
          <svg viewBox="0 0 1440 140" preserveAspectRatio="none">
            <path d="M0,80 C240,150 420,20 720,64 C980,102 1160,38 1440,86 L1440,140 L0,140 Z" fill="#0f0c24" />
            <path
              d="M0,104 C260,140 460,52 760,86 C1020,116 1210,66 1440,104 L1440,140 L0,140 Z"
              fill="#0b081c"
              opacity="0.8"
            />
          </svg>
        </div>
      </section>

      <section className="section how-section" id="how-it-works">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow eyebrow--plain">A round at the table</span>
            <h2>
              Five bright steps, <em>endless interpretations.</em>
            </h2>
            <p>
              Loreglow is a game of dreamlike clues, clever Echoes and shared light. The rules take a minute;
              the arguments about what that picture meant last all evening.
            </p>
          </div>
          <ol className="steps-grid">
            {STEPS.map(({ icon: Icon, k, title, text }, index) => (
              <li key={k} className="step-card">
                <div className="step-card__top">
                  <span className="step-card__icon">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="step-card__num">{k}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                {index < STEPS.length - 1 && <span className="step-card__arrow" aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <div className="how-note">
            <MessagesSquare size={18} aria-hidden="true" />
            <p>
              <strong>Three players?</strong> Everyone still holds six cards and submits one Echo, so three
              cards reach the table — and the race is to 15 light instead of 25. Everything else stays the same.
            </p>
          </div>
        </div>
      </section>

      <section className="section scoring-section" id="scoring">
        <div className="container scoring-grid">
          <div className="scoring-copy">
            <span className="eyebrow eyebrow--plain">The Lorekeeper's tightrope</span>
            <h2>
              Not too obvious. <em>Not too strange.</em>
            </h2>
            <p>
              A perfect clue lives in the middle. If nobody can find your card, or everybody finds it far too
              easily, the round goes flat: the Lorekeeper earns nothing while every Seeker takes one point of
              light.
            </p>
            <p>
              When some — but not all — Seekers find the Lorekeeper's card, the Lorekeeper earns three light
              and each correct Seeker earns two. If exactly one Seeker finds it, both earn one extra as a{" "}
              <strong>solo spark</strong>. Every guess on an Echo earns its owner one light per guess.
            </p>
            <Link to="/rules" className="text-link">
              Read the full rules <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="score-card">
            <div className="score-card__head">
              <MoonStar size={20} aria-hidden="true" />
              <span>How the light lands</span>
            </div>
            <div className="score-row score-row--danger">
              <div className="score-row__label">
                <strong>Flat round</strong>
                <span>— nobody or everybody found the Lorekeeper's card</span>
              </div>
              <div className="score-row__values">
                <span className="score-pill">Lorekeeper <b>0</b></span>
                <span className="score-pill score-pill--good">Every Seeker <b>+1 light</b></span>
                <span className="score-pill">No Echo bonuses</span>
              </div>
            </div>
            <div className="score-row score-row--sweet">
              <div className="score-row__label">
                <strong>Balanced clue</strong>
                <span>— some, but not all, found the Lorekeeper's card</span>
              </div>
              <div className="score-row__values">
                <span className="score-pill score-pill--good">Lorekeeper <b>+3</b> <small>(+4 solo)</small></span>
                <span className="score-pill score-pill--good">Correct Seeker <b>+2</b> <small>(+3 solo)</small></span>
                <span className="score-pill score-pill--gold">Each guess on your Echo <b>+1</b></span>
              </div>
            </div>
            <p className="score-card__foot">
              First to 25 light wins at 4–6 players; three-player tables race to 15 light. Highest light wins
              and tied leaders share the victory.
            </p>
          </div>
        </div>
      </section>

      <section className="section features-section" id="play">
        <div className="container">
          <div className="section-heading section-heading--left">
            <span className="eyebrow eyebrow--plain">Built for game night</span>
            <h2>
              Your table, <em>wherever it is.</em>
            </h2>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-card__art feature-card__art--table">
                <img src={getCard("c10").image} alt="" />
                <img src={getCard("c22").image} alt="" />
                <img src={getCard("c42").image} alt="" />
              </div>
              <div className="feature-card__body">
                <span className="feature-card__icon">
                  <Users size={19} aria-hidden="true" />
                </span>
                <h3>Open tables &amp; invite links</h3>
                <p>
                  Browse public tables in the lobby or share a private link. Friends join from any device on
                  your network — no downloads, no fuss. Choose the full library or one of five 36-card
                  themed collections, or hit Quick play to face three computer rivals.
                </p>
              </div>
            </article>
            <article className="feature-card">
              <div className="feature-card__art feature-card__art--bot">
                <img src={getCard("c36").image} alt="" />
                <div className="feature-card__bot-badge">
                  <Bot size={18} aria-hidden="true" />
                  <span>Mira joins the table</span>
                </div>
              </div>
              <div className="feature-card__body">
                <span className="feature-card__icon">
                  <Bot size={19} aria-hidden="true" />
                </span>
                <h3>Computer rivals, ready anytime</h3>
                <p>
                  Not enough people for a full table? Add computer Seeker bots who give clues, choose
                  plausible Echoes and guess. Quick play seats you with three of them in one click.
                </p>
              </div>
            </article>
            <article className="feature-card">
              <div className="feature-card__art feature-card__art--history">
                <img src={getCard("c25").image} alt="" />
                <div className="feature-card__history-lines" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="feature-card__body">
                <span className="feature-card__icon">
                  <History size={19} aria-hidden="true" />
                </span>
                <h3>A history of your stories</h3>
                <p>
                  Every finished game is saved to your account: final standings, scores, rounds and how you
                  placed. Relive your best clues and settle old scores.
                </p>
              </div>
            </article>
          </div>
          <div className="features-more">
            <Link to="/cards" className="btn btn--ghost">
              <Sparkles size={16} aria-hidden="true" /> Explore all 264 original cards
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__glow" aria-hidden="true" />
            <div className="cta-band__copy">
              <span className="eyebrow eyebrow--plain eyebrow--onband">
                <Clock3 size={14} aria-hidden="true" /> Game night starts in about a minute
              </span>
              <h2>
                Gather around. <em>The cards are already dreaming.</em>
              </h2>
              <p>
                Create a free account, open a table and send the link to your favourite people. Two
                hundred and sixty-four original illustrated cards across six collections are waiting to be
                misunderstood.
              </p>
            </div>
            <div className="cta-band__actions">
              <Link to={primaryTo} className="btn btn--primary btn--lg">
                {user ? "Enter the lobby" : "Create your account"}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              {!user && (
                <Link to="/login" className="btn btn--ghost btn--lg">
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

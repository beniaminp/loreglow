import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Images,
  Layers,
  Quote,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CARDS,
  DECK_THEMES,
  deckThemeById,
  getCard,
  type CardDefinition,
  type DeckThemeId,
} from "../../shared/cards";
import { AppShell } from "../components/AppShell";
import { CardBack } from "../components/CardBack";
import { Modal } from "../components/Modal";
import { StoryCard } from "../components/StoryCard";
import { abstractCluesFor } from "../../shared/abstract-clues";
import { useI18n } from "../i18n/LanguageContext";
import { deckThemeDescription, deckThemeName } from "../i18n/content";
import { useTranslatedText } from "../hooks/useTranslatedText";

function GalleryClue({ clue }: { clue: string }) {
  const translated = useTranslatedText(clue);
  return <li>{translated}</li>;
}

function capitalize(value: string): string {
  return value.replace(/\b\w/g, (char) => char.toUpperCase());
}

function topMotifsFor(cards: CardDefinition[], limit = 14): string[] {
  const counts = new Map<string, number>();
  for (const card of cards) {
    for (const tag of card.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([tag]) => tag);
}

function matchesQuery(card: CardDefinition, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  if (String(card.number) === needle) return true;
  if (card.title.toLowerCase().includes(needle)) return true;
  if (card.tags.some((tag) => tag.toLowerCase().includes(needle))) return true;
  const clues = [...abstractCluesFor(card.id), ...card.clues];
  if (clues.some((clue) => clue.toLowerCase().includes(needle))) return true;
  return false;
}

export function GalleryPage() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [activeTheme, setActiveTheme] = useState<DeckThemeId>("all");
  const [activeMotif, setActiveMotif] = useState("all");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    document.title = t("The Card Gallery · Loreglow");
  }, [t]);

  const themeCards = useMemo(
    () => (activeTheme === "all" ? CARDS : CARDS.filter((card) => card.theme === activeTheme)),
    [activeTheme],
  );
  const topMotifs = useMemo(() => topMotifsFor(themeCards), [themeCards]);
  const activeThemeInfo = deckThemeById(activeTheme);

  const filtered = useMemo(() => {
    return themeCards.filter((card) => {
      if (activeMotif !== "all" && !card.tags.includes(activeMotif)) return false;
      return matchesQuery(card, query);
    });
  }, [themeCards, query, activeMotif]);

  const selectTheme = (theme: DeckThemeId) => {
    setActiveTheme(theme);
    setActiveMotif("all");
  };

  const openCard = openId ? getCard(openId) : null;
  const openIndex = openCard ? filtered.findIndex((card) => card.id === openCard.id) : -1;

  const step = (delta: number) => {
    if (!openCard || filtered.length === 0) return;
    const index = filtered.findIndex((card) => card.id === openCard.id);
    const safeIndex = index === -1 ? 0 : index;
    const next = filtered[(safeIndex + delta + filtered.length) % filtered.length];
    setOpenId(next.id);
  };

  useEffect(() => {
    if (!openId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  });

  const clearFilters = () => {
    setQuery("");
    setActiveTheme("all");
    setActiveMotif("all");
  };

  return (
    <AppShell>
      <div className="gallery-page">
        <div className="container">
          <header className="gallery-hero">
            <div className="gallery-hero__copy">
              <span className="eyebrow eyebrow--plain">
                <Images size={14} aria-hidden="true" /> {t("The card gallery")}
              </span>
              <h1>
                {t("{count} windows into", { count: CARDS.length })} <em>{t("other worlds.")}</em>
              </h1>
              <p>
                {t(
                  "Every card is an original illustration made for this game — no words on the art, no two scenes alike. Explore the original Storybook Classics or step into five themed collections of 36 cards: Cosmic Voyages, Enchanted Beasts, Cozy Hearth, Wild Earth and Dream Machines.",
                )}
              </p>
              <div className="gallery-hero__meta">
                <span>
                  <Sparkles size={14} aria-hidden="true" />{" "}
                  {t("{count} original cards", { count: CARDS.length })}
                </span>
                <span>
                  <Layers size={14} aria-hidden="true" />{" "}
                  {t("{count} collections", { count: DECK_THEMES.length })}
                </span>
                <span>{t("36 cards in every themed deck")}</span>
              </div>
            </div>
            <div className="gallery-hero__art" aria-hidden="true">
              <CardBack size="md" className="gallery-hero__back gallery-hero__back--left" />
              <div className="gallery-hero__front gallery-hero__front--back">
                <img src={getCard("c264").image} alt="" />
              </div>
              <div className="gallery-hero__front gallery-hero__front--front">
                <img src={getCard("c85").image} alt="" />
              </div>
              <CardBack size="md" className="gallery-hero__back gallery-hero__back--right" />
            </div>
          </header>

          <div className="gallery-themes" role="tablist" aria-label={t("Card collections")}>
            {DECK_THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                role="tab"
                aria-selected={activeTheme === theme.id}
                className={`gallery-theme-tab ${activeTheme === theme.id ? "is-active" : ""}`}
                style={{ "--deck-accent": theme.accent } as CSSProperties}
                onClick={() => selectTheme(theme.id as DeckThemeId)}
              >
                <span className="gallery-theme-tab__dot" aria-hidden="true" />
                <span className="gallery-theme-tab__name">{deckThemeName(t, theme.id)}</span>
                <span className="gallery-theme-tab__count">{theme.count}</span>
              </button>
            ))}
          </div>
          <div className="gallery-theme-note">
            <span
              className="gallery-theme-note__dot"
              style={{ background: activeThemeInfo.accent }}
              aria-hidden="true"
            />
            <p>
              <strong>{deckThemeName(t, activeThemeInfo.id)}</strong> — {deckThemeDescription(t, activeThemeInfo.id)}
            </p>
          </div>

          <div className="gallery-controls">
            <div className="gallery-search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("Search a title, a motif, a clue idea…")}
                aria-label={t("Search cards")}
              />
              {query && (
                <button
                  type="button"
                  className="gallery-search__clear"
                  onClick={() => setQuery("")}
                  aria-label={t("Clear search")}
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <span className="gallery-count" aria-live="polite">
              {t("Showing")} <strong>{filtered.length}</strong> {t("of")} {CARDS.length} {t("cards")}
            </span>
          </div>

          <div className="gallery-motifs" role="group" aria-label={t("Filter cards by motif")}>
            <button
              type="button"
              className={`motif-chip ${activeMotif === "all" ? "is-active" : ""}`}
              onClick={() => setActiveMotif("all")}
              aria-pressed={activeMotif === "all"}
            >
              {t("All cards")}
            </button>
            {topMotifs.map((motif) => (
              <button
                key={motif}
                type="button"
                className={`motif-chip ${activeMotif === motif ? "is-active" : ""}`}
                onClick={() => setActiveMotif(motif)}
                aria-pressed={activeMotif === motif}
              >
                {capitalize(motif)}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="gallery-empty">
              <span className="gallery-empty__icon">
                <Search size={26} aria-hidden="true" />
              </span>
              <h2>{t("No cards match that search.")}</h2>
              <p>
                {t("Try a different word or collection, or clear the filters to wander through all {count} pictures again.", {
                  count: CARDS.length,
                })}
              </p>
              <button type="button" className="btn btn--primary" onClick={clearFilters}>
                <RotateCcw size={16} aria-hidden="true" /> {t("Clear filters")}
              </button>
            </div>
          ) : (
            <div className="gallery-grid">
              {filtered.map((card) => (
                <div className="gallery-card" key={card.id}>
                  <StoryCard
                    cardId={card.id}
                    badgeNumber={card.number}
                    showTitleAlways
                    onClick={() => setOpenId(card.id)}
                    ariaLabel={t("Open card {number}: {title}", { number: card.number, title: card.title })}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="gallery-footer-note">
            <p>
              {t("Looking for a place to play them?")}{" "}
              <Link to="/lobby" className="text-link">
                {t("Open the lobby")} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>

        <Modal
          open={Boolean(openCard)}
          onClose={() => setOpenId(null)}
          title={openCard?.title ?? ""}
          subtitle={
            openCard
              ? t("Card {number} of {total} · {collection} · {count} visual motifs", {
                  number: openCard.number,
                  total: CARDS.length,
                  collection: deckThemeName(t, openCard.theme),
                  count: openCard.tags.length,
                })
              : undefined
          }
          size="lg"
        >
          {openCard && (
            <div className="gallery-lightbox">
              <div className="gallery-lightbox__art">
                <img src={openCard.image} alt={openCard.title} />
              </div>
              <div className="gallery-lightbox__info">
                <button
                  type="button"
                  className="gallery-lightbox__collection"
                  style={{ "--deck-accent": deckThemeById(openCard.theme).accent } as CSSProperties}
                  onClick={() => {
                    selectTheme(openCard.theme);
                    setOpenId(null);
                  }}
                  title={t("Show this collection")}
                >
                  <Layers size={13} aria-hidden="true" />
                  {deckThemeName(t, openCard.theme)}
                </button>
                <div className="gallery-lightbox__tags">
                  {openCard.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`motif-chip motif-chip--small ${activeMotif === tag ? "is-active" : ""}`}
                      onClick={() => {
                        setActiveMotif(tag);
                        setOpenId(null);
                      }}
                      title={t("Show cards with the motif “{motif}”", { motif: tag })}
                    >
                      {capitalize(tag)}
                    </button>
                  ))}
                </div>
                <div className="gallery-lightbox__clues">
                  <h3>
                    <Quote size={15} aria-hidden="true" /> {t("Clue ideas from this deck")}
                  </h3>
                  <ul>
                    {abstractCluesFor(openCard.id).map((clue) => (
                      <GalleryClue key={clue} clue={clue} />
                    ))}
                  </ul>
                  <p>
                    {t(
                      "In a real game, any word or phrase goes — these are just sparks to show how the picture plays with language. Computer Lorekeepers draw from this list.",
                    )}
                  </p>
                </div>
                <div className="gallery-lightbox__nav">
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => step(-1)}
                    disabled={filtered.length < 2}
                    aria-label={t("Previous card")}
                  >
                    <ArrowLeft size={15} aria-hidden="true" /> {t("Previous")}
                  </button>
                  <span>
                    {openIndex >= 0 ? openIndex + 1 : "–"} / {filtered.length}
                  </span>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => step(1)}
                    disabled={filtered.length < 2}
                    aria-label={t("Next card")}
                  >
                    {t("Next")} <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </AppShell>
  );
}

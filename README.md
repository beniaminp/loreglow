# Loreglow

> Every picture keeps a secret.

**Loreglow** is an original real-time party game of dreamlike pictures, subtle clues, clever Echoes and shared light. One player becomes the **Lorekeeper**, hides a card behind a clue, and everyone else weaves in a convincing **Echo** before trying to guess which card is really theirs.

Loreglow is a self-hosted web game for 3–6 players: play with friends on your LAN, or jump into a one-click game against three computer rivals. It ships with **264 original illustrated cards** across six collections, accounts, public and private tables, live reactions, rematches, themed decks, a searchable card gallery, a round-by-round history, a **mobile-first game table**, and a **fully localized interface in English, Romanian and Dutch** with automatic translation of player-written clues and table names.

![Loreglow landing page](docs/screenshots/landing.jpg)

> **Originality:** Loreglow is an original game. Its name, terminology, five-step round, scoring system, Constellation Track, rules text, software and all 264 illustrations were created for this project. No third-party artwork, trademarks or rulebook text are used.

## Contents

- [At a glance](#at-a-glance)
- [Screenshots](#screenshots)
- [Quick start](#quick-start)
- [Play on your LAN](#play-on-your-lan)
- [How to play Loreglow](#how-to-play-loreglow)
- [Collections & the card gallery](#collections--the-card-gallery)
- [Computer rivals & table features](#computer-rivals--table-features)
- [Configuration](#configuration)
- [Testing](#testing)
- [Architecture](#architecture)
- [Project layout](#project-layout)

## At a glance

- **A five-step round:** Clue → Echoes → Weave → Guess → Reveal. Every round has its own rhythm, with a short dramatic Weave beat between collecting Echoes and opening the guesses.
- **Three languages & automatic translation:** switch between English, Română and Nederlands anywhere in the header. The interface is fully translated, dates and ordinals follow the chosen locale, and clues and table names written by other players (or by computer Lorekeepers) are automatically translated into your language through a free translation API — with caching and graceful fallback to the original text when offline.
- **Mobile-first play:** on phones the game page becomes an immersive single-screen table: the clue, the cards in play and your own hand fit together in one viewport, with compact controls and safe-area support.
- **Abstract computer clues:** computer Lorekeepers draw from a dedicated bank of two short, poetic, abstract clues per card instead of literal scene descriptions, so their clues feel mysterious rather than obvious.
- **Original scoring in "light":** a balanced clue earns the Lorekeeper 3 light and each correct Seeker 2; if exactly one Seeker finds it, both earn a **solo spark** (+1 each). Every guess on an Echo earns its owner 1 light per guess. A flat round (nobody or everybody finds the clue's card) gives the Lorekeeper 0 and every Seeker 1 light, with no Echo bonuses.
- **New race targets:** 4–6 player tables race to **25 light**; three-player tables race to **15 light**.
- **A visible board:** the **Constellation Track** carries every player's floating Lumen spark along a segmented path of milestone stars (five stepping stones from 0 to the target).
- **Six collections, 264 original cards:**
  - **Storybook Classics** — 84 cards
  - **Cosmic Voyages** — 36 cards
  - **Enchanted Beasts** — 36 cards
  - **Cozy Hearth** — 36 cards
  - **Wild Earth** — 36 cards
  - **Dream Machines** — 36 cards
- **Themed tables:** when opening a table, choose the Full Deck (264 cards) or any single collection. Each 36-card themed deck is exactly big enough for a full six-player table and recycles its discard pile every round.
- **Accounts:** register with a username, display name and password; passwords are hashed with bcrypt and sessions use HttpOnly cookies stored in SQLite.
- **Public lobby & private invites:** watch open tables update live over Socket.IO, join from the lobby, or share a private invite link that stays hidden from the list.
- **Computer rivals & one-click Quick Play:** add bots at any table, or hit **Quick play vs computers** in the lobby for an instant four-player game against three bots.
- **45-second autopilot safety net:** if a player disconnects or leaves mid-game, autopilot covers their seat so the table never stalls. Reconnect within 45 seconds to take back control.
- **Rematches:** when a game finishes, the host can press **Play again** to gather the same humans and bots at a fresh table; connected players follow automatically.
- **Reactions, quick help & keyboard play:** send floating emoji reactions, open the rules/scoring refresher without leaving your seat, and guess with number keys + Enter on desktop.
- **Story recaps & history:** the finished screen tells the story of every round (Lorekeeper, clue, outcome, scorers and solo sparks). Expanded history items include the same round-by-round recap alongside final standings and lifetime stats.
- **No external assets:** fonts, illustrations and scripts are all served locally, so everything works on an isolated LAN without internet access.

## Screenshots

| The lobby | Weaving an Echo |
| --- | --- |
| ![Lobby](docs/screenshots/lobby.jpg) | ![Submitting an Echo](docs/screenshots/submitting.jpg) |
| **The Weave** | **Guessing in secret** |
| ![The Weave](docs/screenshots/weaving.jpg) | ![Guessing](docs/screenshots/voting.jpg) |
| **The reveal & light** | **The card gallery** |
| ![Reveal and scoring](docs/screenshots/reveal.jpg) | ![Card gallery](docs/screenshots/gallery.jpg) |
| **Your history & round recap** | **End of the story** |
| ![History](docs/screenshots/history.jpg) | ![Finished game with story recap](docs/screenshots/finished.jpg) |
| **A card up close** | **Create a themed table** |
| ![Gallery lightbox](docs/screenshots/gallery-modal.jpg) | ![Themed table](docs/screenshots/create-table.jpg) |

### On a phone

The immersive mobile table keeps the clue, the cards in play and your whole hand on one screen — with compact score chips, a slim Constellation Track and icon-only game controls.

<img src="docs/screenshots/mobile.jpg" alt="Mobile Loreglow table showing the clue, the Echo gathering strip, six hand cards and the Submit Echo button on one screen" width="360" />

## Quick start

Requirements: **Node.js 22+** and npm. The project uses SQLite via `better-sqlite3`; no external database or service is needed.

```bash
npm install
npm run build
npm start
```

Open **http://localhost:3000**. The server binds to `0.0.0.0` by default.

For development with hot reload:

```bash
npm run dev
# Vite UI:    http://localhost:5180
# API/socket: http://localhost:3000 (proxied by Vite)
```

### Tests and checks

```bash
npm run typecheck    # strict TypeScript across client, server, shared and tests
npm test             # 63 Vitest unit/API/Socket.IO/i18n/translation tests
npm run test:e2e     # 8 Playwright browser flows against a separate test DB
```

The Playwright suite starts its own server on port `3100` with a separate `data/e2e.db`, a short target score, a fast Weave and quick computer turns so complete games can be played in the browser within seconds. Production rules and pacing are untouched.

## Play on your LAN

`npm start` listens on every network interface. Find the server's address and share it with players on the same network:

```bash
hostname -I
# e.g. 192.168.1.42  ->  players open http://192.168.1.42:3000
```

Make sure inbound TCP port `3000` is allowed by the host firewall. Each player creates their own account from their own phone, tablet or computer, then joins a public table from the lobby or opens the invite link you send them. The app needs no internet access at play time.

> The current deployment in this workspace is running as a systemd service on **http://178.105.82.130:3000** (host address `178.105.82.130`, port `3000`).

### Run it persistently with systemd

A ready unit template lives in [`deploy/loreglow.service`](deploy/loreglow.service). Adjust `WorkingDirectory`, `ReadWritePaths` and `DATABASE_PATH` to your checkout path, then:

```bash
sudo cp deploy/loreglow.service /etc/systemd/system/loreglow.service
# edit the paths inside if your checkout is not /opt/loreglow
sudo systemctl daemon-reload
sudo systemctl enable --now loreglow
sudo systemctl status loreglow
```

The service runs `dist/server/index.js` on `0.0.0.0:3000`, restarts on failure and starts again after reboot. Data lives in `data/loreglow.db` (SQLite WAL mode).

If you expose the game beyond your LAN, put it behind an HTTPS reverse proxy and set `COOKIE_SECURE=true` and `TRUST_PROXY=1`. The app expects same-origin requests, so a proxy on the same hostname works cleanly.

## How to play Loreglow

Loreglow is played by 3–6 players. Everyone holds six cards and submits one Echo card per round.

### Setup

1. **Choose a deck** — the Full Deck (264 cards), Storybook Classics (84), or one of five 36-card themed collections.
2. **Take a Lumen** — each player gets a coloured Lumen spark and places it at 0 on the **Constellation Track**.
3. **Deal six cards** to every player. Keep your hand secret. The rest forms the draw pile.
4. **Choose the first Lorekeeper** — at an online table the host starts as Lorekeeper; the role then passes clockwise each round.
5. **Set the target** — 25 light for 4–6 players, 15 light for a three-player table.

### A round in five steps

1. **Clue** — the Lorekeeper picks one card from their hand without revealing it, then says a word, phrase or sentence inspired by it.
2. **Echoes** — every other player (a Seeker) secretly chooses one card from their own hand that could pass for the Lorekeeper's card. These are Echo cards. All Echoes are handed to the Lorekeeper, who shuffles them together with their own card.
3. **Weave** — all shuffled cards are laid face down in a numbered row (one card per player) for a short beat while the table waits. In the app this is a distinct two-second phase with its own animation and step on the round tracker.
4. **Guess** — the cards are revealed by number. Each Seeker secretly chooses the card they believe belongs to the Lorekeeper. You can never guess your own Echo. When every Seeker has chosen, all guesses are revealed together.
5. **Reveal** — the Lorekeeper's card is shown and light is awarded.

### Scoring

| Round type | Lorekeeper | Seekers who found the card | Echo owners |
| --- | --- | --- | --- |
| **Flat round** — nobody or everybody finds the Lorekeeper's card | **0** | **+1 each** (every Seeker, right or wrong) | No Echo bonuses |
| **Balanced clue** — some, but not all, Seekers find the card | **+3** (or **+4** with the solo spark) | **+2 each** (the solo finder earns **+3**) | **+1 per guess** placed on their Echo |

**The solo spark:** if exactly one Seeker finds the Lorekeeper's card, the Lorekeeper earns 4 instead of 3 and that solo Seeker earns 3 instead of 2. Echo bonuses still apply.

**Worked example (4 players):** only one Seeker finds the Lorekeeper's card. One of the other two Seekers guesses the solo finder's Echo, and the last Seeker guesses a different Echo. The Lorekeeper earns 4, the solo finder earns 3 + 1 = 4, one Echo owner earns 1, and the last Seeker earns 0.

### End of round & end of game

- All played cards go to the discard pile. Every player draws back up to six cards. If the draw pile runs out, the discard pile is shuffled back into it. In a 36-card themed deck at a six-player table, the six played cards are recycled every round.
- The Lorekeeper role passes clockwise to the next player.
- Each Lumen advances along the **Constellation Track** by the light earned. The online track shows milestones as glowing five-step constellations up to the target.
- The game ends immediately when one or more players reach or pass the target at the end of a round. The highest total wins; tied leaders share the victory.

### Three-player tables

Three players use the same six-card hands, one Echo per Seeker and five-step round. With only three cards on the table the race is shorter, so three-player tables play to **15 light** instead of 25.

## Languages & automatic translation

Loreglow ships with three complete interface languages:

| Language | Code | Locale |
| --- | --- | --- |
| English | `en` | `en-US` |
| Română | `ro` | `ro-RO` |
| Nederlands | `nl` | `nl-NL` |

Pick a language from the **globe selector** in the header. Your choice is saved in `localStorage` (`loreglow.language`) and applied to `<html lang>`; first-time visitors are matched from their browser language list. All buttons, rules, help, game states, reveal tables, history, gallery controls and theme names/descriptions are localized.

**Player-written text is translated automatically.** When a Romanian player writes a clue in Romanian, an English or Dutch player sees it in their own language — and vice versa. The same applies to table names and to the abstract clues spoken by computer Lorekeepers. Gallery clue ideas are translated on demand too.

- On display, the client calls `POST /api/translate` with the trimmed text and the viewer's language; the original text is shown immediately and replaced when the translation arrives, so nothing ever blocks gameplay.
- The server uses free, keyless public translation endpoints: Google Translate's gtx endpoint first, with MyMemory as a fallback. Results are cached in memory (up to 2,000 entries), duplicate in-flight requests are coalesced, and the endpoint is lightly rate-limited.
- Translation is best-effort: if the API is unreachable (for example on an isolated LAN with no internet), the original text stays visible and the rest of the game works normally.
- The API contract is `POST /api/translate` with `{ "text": "...", "target": "en" | "ro" | "nl", "source"?: "en" | "ro" | "nl" }` → `{ translatedText, sourceLanguage, targetLanguage, provider: "google" | "mymemory" | "identity", cached }`. Validation errors return 400, rate limits 429, and provider failures 502 `TRANSLATION_FAILED`.

## Collections & the card gallery

All 264 cards are original vector illustrations rendered deterministically by `scripts/generate-art.ts` (and `scripts/art/`). Each card has authored motifs and two abstract clues in `shared/abstract-clues.ts` that power the computer Lorekeepers; descriptive clue metadata is also kept on each card for search.

| Collection | Cards | Mood |
| --- | --- | --- |
| **Storybook Classics** | 84 | The original dreamlike deck: moons, foxes, lighthouses, music trees and quiet magic |
| **Cosmic Voyages** | 36 | Rockets, ringed worlds, star trains, alien tea parties and comet fish |
| **Enchanted Beasts** | 36 | Flower-napping dragons, griffin bakers, unicorns, shy trolls and a three-headed puppy |
| **Cozy Hearth** | 36 | Rainy windows, cinnamon buns, reading nooks, blanket forts and warm kitchens |
| **Wild Earth** | 36 | Jungles, coral nurseries, mountain goats, redwoods, storms and wild horses |
| **Dream Machines** | 36 | Cloud typewriters, clockwork jellyfish, dream factories, floating elevators and star looms |

Open **Cards** in the navigation (or `/cards`) to browse the whole library:

- Filter by **collection** or by one of the most common **motifs**.
- Search by title, motif, clue idea or card number.
- Click any card to open a lightbox with its full illustration, motif chips and its two abstract clue ideas (automatically translated into your language).
- Flip through filtered cards with **Previous / Next** or the keyboard ← / → arrows.

### Regenerate the art

```bash
npm run art:generate
```

The generator uses a deterministic custom SVG illustration kit with no external images, fonts or text embedded in the art. Every card is self-contained and under 70 KB.

The gallery's clue ideas come from the same abstract clue bank the computer Lorekeepers use, so the examples demonstrate how a clue should feel: evocative and a little indirect rather than a literal inventory of the picture. Search matches card titles, motifs, numbers and both abstract and descriptive clue text.

## Computer rivals & table features

- **Computer players** — add bots in the waiting room (the host can remove them again before starting), or use **Quick play vs computers** for an instant 4-player game against three bots.
- **How bots think** — as Lorekeeper they choose a card and give one of its two short, abstract clues from `shared/abstract-clues.ts` (poetic and indirect rather than a literal scene description). As Seekers they score each card in hand by how many motifs match the clue's words (with stemming, phrase matching and a little randomness), pick the strongest as their Echo, and later guess the revealed card with the best match, excluding their own Echo, with a pinch of intuition. Their abstract clues are automatically translated for players using Romanian or Dutch.
- **Reactions** — send one of six emoji from the game header; floating bubbles show who reacted. The server validates the emoji allow-list and rate-limits rapid sends.
- **In-game rules** — the **Rules** button opens a quick refresher without leaving the table or triggering autopilot.
- **Keyboard play** — during guessing, press `1`–`6` to select a card and `Enter` to confirm; Lorekeepers can share a clue with `Ctrl/Cmd + Enter`.
- **Rematch** — at the end of a game, the host can press **Play again** to recreate the table with the same bots and humans (humans who aren't busy elsewhere are re-seated automatically). Connected humans are notified and follow along.
- **Autopilot** — disconnected or departed seats are played by the bot logic after a grace period; reconnecting restores control. If you explicitly leave, your seat is covered and your final score still lands in your history.
- **Round recaps** — every finished game stores a round-by-round story used on the finished screen and in expanded history items.

## Configuration

All settings are environment variables with sensible defaults (see [`.env.example`](.env.example)):

| Variable | Default | Purpose |
| --- | --- | --- |
| `HOST` | `0.0.0.0` | Network interface to bind. Use `127.0.0.1` to restrict to localhost. |
| `PORT` | `3000` | HTTP + WebSocket port. |
| `DATABASE_PATH` | `./data/loreglow.db` | SQLite database file; folders are created on startup. Use `:memory:` for tests. |
| `NODE_ENV` | — | `production` serves the built client from `dist/client`. |
| `COOKIE_SECURE` | `false` | Set `true` when served over HTTPS so session cookies get the `Secure` flag. |
| `TRUST_PROXY` | `0` | Set `1` behind a trusted reverse proxy for correct client IPs. |
| `LOREGLOW_TARGET_SCORE` | `25` / `15` for 3 players | Test-only override of the winning score used by the E2E suite. |
| `LOREGLOW_WEAVE_MS` | `2000` | Test-only override of the Weave beat. |
| `LOREGLOW_REVEAL_MS` | `10000` | Test-only override of the reveal countdown. |
| `LOREGLOW_BOT_MIN_MS`, `LOREGLOW_BOT_MAX_MS` | `650`, `1500` | Test-only override of computer turn pacing. |

Sessions last 30 days. Expired sessions are purged at startup and every 6 hours. Authentication endpoints are lightly rate-limited per IP (40 attempts per 10 minutes).

## Testing

- **`npm run typecheck`** — strict TypeScript for the React client, Node server, shared types and tests.
- **`npm test`** — 63 Vitest tests across seven files:
  - `server/tests/engine.test.ts`: six-card dealing, 5-step round including the Weave phase, flat/balanced/solo-finder scoring, 15/25-light targets, 3-player format, the 36-card themed deck recycling every round at a full six-player table, 264-card accounting, autopilot flags, bot simulation and full autopilot games for 3, 4 and 6 players.
  - `server/tests/views.test.ts`: hidden-information guarantees. Other hands, the Lorekeeper's chosen card, card ownership during the Weave and guessing, and other players' guesses never leak before the reveal.
  - `server/tests/api.test.ts`: registration/login/session cookies, lobby filtering, private tables, host-only actions, capacity limits, active-game conflicts, host transfer, leaving mid-game, full games with history/stats and round recaps, quick play, rematch, themed-table validation and themed dealing, rematch theme/target preservation, and disconnect-to-autopilot.
  - `server/tests/socket.test.ts`: real Socket.IO connections — authentication, lobby broadcasts, room subscriptions, rule errors returned as acknowledgements, secret guessing, reveal, auto-advance to the next Lorekeeper, validated and rate-limited reactions, rematch broadcasts and disconnect/reconnect seat recovery.
  - `server/tests/abstract-clues.test.ts`: complete coverage of all 264 abstract clue entries, word-count/uniqueness rules, bot storyteller selection and seeded bot games.
  - `server/tests/translate.test.ts`: mocked automatic-translation provider tests — provider parsing, MyMemory fallback, caching/deduplication, input validation, identity cases and failure handling.
  - `server/tests/i18n.test.ts`: Romanian and Dutch dictionaries cover every UI source string, preserve interpolation placeholders, and fall back to English cleanly.
- **`npm run test:e2e`** — 8 Playwright Chromium flows:
  1. Landing page to registration.
  2. Visitors switch the interface to Romanian and Dutch, see the page translated, and keep their choice after a reload.
  3. A new account creates a public 4-seat table, adds 3 computer rivals, plays a complete game through the real UI, checks the finished screen and story recap, expands History and final standings, then starts a host rematch with the same bots.
  4. Two separate browser sessions register, meet at a public table via the live lobby, play a three-player round, send a reaction across browsers, and both see the reveal.
  5. Quick play starts a 4-player game against three computers; the quick rules modal opens without leaving the game, reactions float up, and leaving hands the seat to autopilot.
  6. A host opens a themed table from Cosmic Voyages (36 cards) and starts a game dealt only from that collection.
  7. The card gallery renders all 264 cards, filters by collection and motif, searches, handles empty results, and flips through lightbox cards by button and arrow keys.
  8. A private table stays invisible in the lobby but is joinable through its invite link.

E2E tests run against a separate server/database on port `3100`; they never touch the production database.

## Architecture

- **Client** — React 19 + TypeScript + Vite, React Router, Socket.IO client, `canvas-confetti`, Lucide icons, self-hosted Fraunces & Manrope variable fonts, a lightweight typed i18n context (`src/i18n/`) and an auto-translation display hook (`src/hooks/useTranslatedText.ts`).
- **Server** — Node.js 22, Express 4, Socket.IO 4, Zod validation, `better-sqlite3`, bcryptjs, opaque session tokens hashed with SHA-256 in SQLite. The server is bundled with esbuild to `dist/server/index.js`.
- **Shared** — card catalogue with collections, themes, motifs, clues and seat themes; abstract computer clue bank (`shared/abstract-clues.ts`); reaction/rematch event types; view and history models imported by client and server.
- **Game state** — one authoritative state machine (`server/src/game/engine.ts`) with pure validation functions: `waiting → storytelling → submitting → weaving → voting → reveal → finished`. The manager persists every transition as JSON in SQLite, restores unfinished games on restart, and runs timers for bots, autopilot, the Weave beat, reveal auto-advance and disconnect grace periods. Clients receive only a per-player projection (`server/src/game/views.ts`).
- **Concurrency** — Node is single-threaded and all game mutations run synchronously against the in-memory live table, so actions are serialized without race conditions. Lobby lists are derived live and pushed to subscribed lobby sockets.
- **Persistence** — `users`, `sessions`, `games` (live/finished snapshot + status) and `game_players` (history rows per seat). Finished games are removed from the live map and served from SQLite.

### API overview

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | — | Liveness probe |
| `POST` | `/api/auth/register` | — | Create account and start session |
| `POST` | `/api/auth/login` | — | Sign in |
| `POST` | `/api/auth/logout` | cookie | End session |
| `GET` | `/api/auth/me` | cookie | Current user |
| `GET` | `/api/tables` | cookie | Live lobby (public tables + your private ones) |
| `POST` | `/api/tables` | cookie | Create table (`name`, `maxPlayers` 3–6, `isPublic`, `theme`) |
| `POST` | `/api/tables/quick` | cookie | Quick play against 3 computers (optional `theme`) |
| `GET` | `/api/tables/:id` | cookie | Table summary / invite preview |
| `POST` | `/api/tables/:id/rematch` | finished-game host | Gather the same humans and bots at a new waiting table |
| `POST` | `/api/tables/:id/join` | cookie | Take a seat |
| `POST` | `/api/tables/:id/bots` | host | Add computer player |
| `DELETE` | `/api/tables/:id/bots/:botId` | host | Remove computer player |
| `POST` | `/api/tables/:id/start` | host | Start game (3+ players) |
| `POST` | `/api/tables/:id/leave` | cookie | Leave waiting room or hand seat to autopilot |
| `GET` | `/api/tables/:id/game` | seated | Private game view |
| `GET` | `/api/history` | cookie | Finished games, round details and lifetime stats |
| `POST` | `/api/translate` | public | Translate short text between `en`, `ro` and `nl` (cached, rate-limited) |

Socket.IO events: `lobby:subscribe`, `game:subscribe`, `game:unsubscribe`, `game:choose-storyteller`, `game:submit-cards`, `game:vote`, `game:continue`, `game:react`; server emits `game:state`, `game:closed`, `game:reaction`, `game:rematch` and `lobby:update`. Every action acknowledges `{ ok, code?, error? }`.

## Project layout

```text
loreglow/
├── e2e/                      Playwright browser flows
├── deploy/loreglow.service   systemd unit template
├── docs/screenshots/         README screenshots
├── public/
│   ├── cards/                264 original SVG illustrations
│   └── favicon.svg
├── scripts/
│   ├── generate-art.ts       Deterministic card illustration generator
│   └── art/                  Storybook illustration kit + themed scene modules
├── server/
│   ├── src/
│   │   ├── game/             engine.ts, bots.ts, views.ts
│   │   ├── app.ts            Express app
│   │   ├── auth.ts           Cookie sessions
│   │   ├── db.ts             SQLite store and history queries
│   │   ├── manager.ts        Live tables, timers (Weave/reveal/autopilot), rematches
│   │   ├── translate.ts      Free auto-translation client (Google gtx + MyMemory, cache)
│   │   ├── routes.ts         REST API
│   │   ├── sockets.ts        Socket.IO auth, actions, reactions and broadcasts
│   │   └── index.ts          Production entrypoint
│   └── tests/                Vitest suites
├── shared/
│   ├── cards.ts              Card catalogue (264 cards), collections, clues, seat themes
│   ├── abstract-clues.ts     Two short abstract clues per card for computer Lorekeepers
│   ├── reactions.ts          Allowed reactions, reaction + rematch event types
│   └── types.ts              Shared client/server view, history and round types
├── src/
│   ├── components/           UI primitives, Lumen tokens, game table, help modal, board track
│   ├── context/              Auth + toast providers
│   ├── hooks/                Auto-translated text hook
│   ├── i18n/                 Language context, EN→RO/NL dictionaries and theme helpers
│   ├── lib/                  API client, socket client, formatters, translate helper
│   ├── pages/                Landing, Auth, Lobby, Table, History, Rules, Gallery
│   └── styles/               Handcrafted CSS (base, landing, lobby, table, history, gallery)
├── data/                     SQLite database (gitignored)
└── dist/                     Production build (gitignored)
```

## License

Code and original card artwork in this repository are released under the [MIT License](LICENSE). Loreglow is an original project; all names, rules, terminology and illustrations belong to this codebase.

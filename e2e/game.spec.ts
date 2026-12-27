import { expect, test, type Browser, type BrowserContext, type Page } from "@playwright/test";

function uniqueUser(prefix: string): { username: string; displayName: string } {
  const suffix = `${Date.now().toString(36)}${Math.floor(Math.random() * 900 + 100)}`;
  return {
    username: `${prefix}_${suffix}`.slice(0, 20),
    displayName: `${prefix === "e2e" ? "E2E" : "Rival"} ${suffix.slice(-4).toUpperCase()}`,
  };
}

async function registerViaUi(page: Page, prefix = "e2e"): Promise<{ username: string; displayName: string }> {
  const user = uniqueUser(prefix);
  await page.goto("/register");
  await page.locator("#displayName").fill(user.displayName);
  await page.locator("#username").fill(user.username);
  await page.locator("#password").fill("password123");
  await page.getByRole("button", { name: /Create my account/i }).click();
  await expect(page).toHaveURL(/\/lobby$/);
  await expect(page.getByRole("heading", { name: new RegExp(`Welcome back`, "i") })).toBeVisible();
  return user;
}

async function createTableViaUi(page: Page, name: string, seats: 3 | 4 | 5 | 6, isPublic = true) {
  await page.getByRole("button", { name: /Create a table/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.locator("#table-name").fill(name);
  await page.getByRole("button", { name: new RegExp(`^${["", "", "", "Three", "Four", "Five", "Six"][seats]}\\b`, "i") }).click();
  if (!isPublic) {
    await page.getByRole("button", { name: /Private table/i }).click();
  }
  await page.getByRole("dialog").getByRole("button", { name: /^Create table$/i }).click();
  await expect(page).toHaveURL(/\/table\/\d+$/);
  await expect(page.locator(".waiting-page")).toBeVisible();
  await expect(page.getByRole("heading", { name, level: 1 })).toBeVisible();
}

async function addBots(page: Page, count: number) {
  const current = await page.locator(".seat-player").count();
  for (let i = 0; i < count; i++) {
    await page.getByRole("button", { name: /Add a computer player/i }).click();
    await expect(page.locator(".seat-player")).toHaveCount(current + i + 1);
  }
}

async function selectHandCards(page: Page, needed?: number) {
  const dock = page.locator(".hand-dock--selectable");
  await expect(dock).toBeVisible();
  const pill = await dock.locator(".selection-pill").innerText();
  const required = needed ?? Number(pill.match(/of\s+(\d+)/)?.[1] ?? 1);
  for (let i = 0; i < required; i++) {
    await dock.locator(".story-card.is-interactive:not(.is-selected)").first().click();
  }
  await expect(dock.locator(".selection-pill")).toContainText(`${required} of ${required}`);
}

test("landing page invites a new player to register", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Every picture keeps a secret/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Start a story/i })).toBeVisible();
  await page.getByRole("link", { name: /^Create account$/i }).first().click();
  await expect(page).toHaveURL(/\/register$/);
  await expect(page.getByRole("heading", { name: /Join the table/i })).toBeVisible();
});

test("visitors can switch between English, Romanian and Dutch and the choice persists", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  const switcher = page.locator(".landing-header .lang-switcher select");
  await expect(switcher).toBeVisible();
  await expect(page.getByRole("heading", { name: /Every picture keeps a secret/i })).toBeVisible();

  await switcher.selectOption("ro");
  await expect(page.locator("html")).toHaveAttribute("lang", "ro");
  await expect(page.locator(".hero h1")).toContainText("Fiecare imagine");
  await expect(page.locator(".hero h1")).toContainText("secret.");
  await expect(page.locator(".landing-header").getByRole("link", { name: /^Creează cont$/ })).toBeVisible();

  await switcher.selectOption("nl");
  await expect(page.locator("html")).toHaveAttribute("lang", "nl");
  await expect(page.locator(".hero h1")).toContainText("Elk plaatje");
  await expect(page.locator(".hero h1")).toContainText("geheim.");
  await expect(page.locator(".landing-header").getByRole("link", { name: /^Account aanmaken$/ })).toBeVisible();

  // The chosen language is saved and restored after a reload.
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "nl");
  await expect(page.locator(".hero h1")).toContainText("Elk plaatje");
  await page.locator(".landing-header .lang-switcher select").selectOption("en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { name: /Every picture keeps a secret/i })).toBeVisible();
});

test("a player creates a table, beats computer rivals and finds the game in history", async ({ page }) => {
  await registerViaUi(page);
  await expect(page.locator(".empty-lobby")).toBeVisible();

  await createTableViaUi(page, "E2E Moonlit Night", 4, true);
  await expect(page.locator(".waiting-page")).toContainText("1 of 4 seats filled");
  await addBots(page, 3);
  await expect(page.locator(".waiting-page")).toContainText("4 of 4 seats filled");
  await expect(page.locator(".seat-player.is-bot")).toHaveCount(3);

  await page.getByRole("button", { name: /Start the game/i }).click();
  await expect(page.locator(".storyteller-console")).toBeVisible();

  const clues = [
    "A paper boat sails across a moonlit sea.",
    "A quiet light in the snowy forest.",
    "A tiny ship caught in a teacup storm.",
    "A golden key sleeping among roses.",
    "A little town floating between the stars.",
    "A friendly monster pouring tea for friends.",
  ];

  let wentThroughReveal = false;
  let submittedAsGuesser = false;
  let voted = false;
  const deadline = Date.now() + 75_000;
  let round = 1;

  while (Date.now() < deadline) {
    if (await page.locator(".finished-screen").isVisible().catch(() => false)) break;

    if (await page.locator(".storyteller-console").isVisible().catch(() => false)) {
      await page.locator(".hand-card").first().click();
      await expect(page.locator(".hand-card.is-selected")).toHaveCount(1);
      await page.locator("#clue-input").fill(clues[round % clues.length]);
      await page.getByRole("button", { name: /Share the clue/i }).click();
      await page.waitForTimeout(200);
    } else if (await page.locator(".submitting-view").isVisible().catch(() => false)) {
      if ((await page.locator(".hand-dock--selectable").count()) > 0) {
        await selectHandCards(page, 1);
        await page.getByRole("button", { name: /^Submit Echo$/i }).click();
        submittedAsGuesser = true;
        await page.waitForTimeout(200);
      }
    } else if (await page.locator(".voting-view").isVisible().catch(() => false)) {
      const confirm = page.getByRole("button", { name: /Confirm guess/i });
      if ((await confirm.count()) > 0 && (await confirm.isVisible().catch(() => false))) {
        const eligible = page.locator(".vote-card .story-card.is-interactive");
        await expect(eligible.first()).toBeVisible();
        await eligible.first().click();
        await expect(page.locator(".vote-card.is-chosen")).toHaveCount(1);
        await confirm.click();
        voted = true;
        await page.waitForTimeout(200);
      }
    } else if (await page.locator(".reveal-view").isVisible().catch(() => false)) {
      if (!wentThroughReveal) {
        wentThroughReveal = true;
        await expect(page.locator(".result-banner")).toBeVisible();
        await expect(page.locator(".points-panel")).toBeVisible();
        await expect(page.locator(".clue-banner blockquote")).not.toBeEmpty();
        await page.screenshot({ path: "/tmp/opencode/e2e-reveal.png" });
      }
      const next = page.getByRole("button", { name: /Next round now/i });
      if ((await next.count()) > 0) {
        await next.click({ timeout: 1500 }).catch(() => undefined);
        round += 1;
        await page.waitForTimeout(250);
      }
    }
    await page.waitForTimeout(200);
  }

  await expect(page.locator(".finished-screen")).toBeVisible({ timeout: 15_000 });
  expect(wentThroughReveal).toBe(true);
  expect(submittedAsGuesser).toBe(true);
  expect(voted).toBe(true);
  await expect(page.locator(".final-row")).toHaveCount(4);
  await expect(page.locator(".finished-hero h2")).toBeVisible();
  await page.screenshot({ path: "/tmp/opencode/e2e-finished.png" });
  const finishedUrl = page.url();

  await page.getByRole("button", { name: /View your history/i }).click();
  await expect(page).toHaveURL(/\/history$/);
  await expect(page.locator(".history-item")).toHaveCount(1);
  await expect(page.locator(".history-item").first()).toContainText("E2E Moonlit Night");
  await expect(page.locator(".history-stat__value").first()).toHaveText("1");
  await page.getByRole("button", { name: /Standings/i }).click();
  await expect(page.locator(".standings li")).toHaveCount(4);
  await page.screenshot({ path: "/tmp/opencode/e2e-history.png" });

  // The host can gather the same humans and bots at a fresh rematch table.
  await page.goto(finishedUrl);
  await expect(page.locator(".finished-screen")).toBeVisible();
  await page.getByRole("button", { name: /Play again/i }).click();
  await expect(page).toHaveURL(/\/table\/\d+$/);
  await expect(page.locator(".waiting-page")).toBeVisible();
  await expect(page.getByRole("heading", { name: /E2E Moonlit Night · Rematch/i })).toBeVisible();
  await expect(page.locator(".seat-player")).toHaveCount(4);
  await expect(page.locator(".seat-player.is-bot")).toHaveCount(3);
  await expect(page.getByRole("button", { name: /Start the game/i })).toBeEnabled();
});

async function newPlayerPage(browser: Browser, baseURL: string): Promise<{ context: BrowserContext; page: Page }> {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  return { context, page };
}

test("two people meet at a public table and play a three-player round together", async ({ browser, baseURL }) => {
  const url = baseURL!;
  const host = await newPlayerPage(browser, url);
  const guest = await newPlayerPage(browser, url);

  try {
    await registerViaUi(host.page, "e2e");
    await createTableViaUi(host.page, "E2E Shared Table", 3, true);
    const inviteLink = (await host.page.locator(".invite-link code").innerText()).trim();
    expect(inviteLink).toContain("/table/");

    await registerViaUi(guest.page, "e2e");
    // The new public table is visible in the lobby thanks to the live lobby updates.
    const card = guest.page.locator(".table-card", { hasText: "E2E Shared Table" });
    await expect(card).toBeVisible();
    await expect(card).toContainText("1/3 seats");
    await card.getByRole("button", { name: /Join table/i }).click();
    await expect(guest.page).toHaveURL(/\/table\/\d+$/);
    await expect(guest.page.locator(".waiting-page")).toBeVisible();
    await expect(guest.page.locator(".waiting-page")).toContainText("2 of 3 seats filled");

    // The host sees the guest arrive live.
    await expect(host.page.locator(".seat-player")).toHaveCount(2);
    await addBots(host.page, 1);
    await expect(host.page.locator(".callout--rule")).toContainText("Three-player table");
    await expect(host.page.locator(".callout--rule")).toContainText("15 light");
    await host.page.getByRole("button", { name: /Start the game/i }).click();

    // Host is the storyteller.
    await expect(host.page.locator(".storyteller-console")).toBeVisible();
    await expect(guest.page.locator(".waiting-clue")).toBeVisible();
    await expect(guest.page.locator(".waiting-clue")).toContainText("dreaming up a clue");
    await expect(guest.page.locator(".hand-card")).toHaveCount(6);

    await host.page.locator(".hand-card").nth(2).click();
    await host.page.locator("#clue-input").fill("A lantern in the winter woods.");
    await host.page.getByRole("button", { name: /Share the clue/i }).click();

    // Guest sees the clue and submits one Echo. The Weave beat passes before guessing opens.
    await expect(guest.page.locator(".clue-banner blockquote")).toHaveText("A lantern in the winter woods.");
    await expect(guest.page.locator(".waiting-clue")).toHaveCount(0);
    await selectHandCards(guest.page, 1);
    await guest.page.getByRole("button", { name: /Submit Echo/i }).click();

    // Bot submits; after the Weave, guessing begins. Guest sees their own Echo marked.
    await expect(guest.page.locator(".voting-view")).toBeVisible();
    await expect(guest.page.locator(".vote-grid .vote-card")).toHaveCount(3);
    await expect(guest.page.locator(".card-ribbon--yours")).toHaveCount(1);
    await expect(guest.page.locator(".vote-card .story-card.is-interactive")).toHaveCount(2);
    await expect(host.page.locator(".voting-view")).toBeVisible();
    await expect(host.page.locator(".vote-grid .vote-card")).toHaveCount(3);

    await guest.page.locator(".vote-card .story-card.is-interactive").first().click();

    // The guest sends a quick reaction; the host sees it float up at their table.
    await guest.page.getByRole("button", { name: /Send a reaction/i }).click();
    await guest.page.getByRole("menuitem", { name: /Send reaction 👏/i }).click();
    await expect(host.page.locator(".reaction-float", { hasText: "👏" })).toBeVisible();
    await expect(host.page.locator(".reaction-float", { hasText: "👏" })).toContainText(/E2E|Rival/);

    // Confirming locks the vote in; the bot's vote finishes the round and both humans see the reveal.
    await guest.page.getByRole("button", { name: /Confirm guess/i }).click();
    await expect(host.page.locator(".reveal-view")).toBeVisible({ timeout: 15_000 });
    await expect(guest.page.locator(".reveal-view")).toBeVisible({ timeout: 15_000 });
    await expect(host.page.locator(".result-banner")).toBeVisible();
    await expect(host.page.locator(".reveal-grid .reveal-card")).toHaveCount(3);
    await expect(host.page.locator(".reveal-card--story")).toHaveCount(1);
    await expect(guest.page.locator(".reveal-card--story")).toHaveCount(1);
    await expect(guest.page.locator(".points-list .points-row")).toHaveCount(3);
    await host.page.screenshot({ path: "/tmp/opencode/e2e-multiplayer-reveal.png" });
  } finally {
    await host.context.close();
    await guest.context.close();
  }
});

test("quick play starts a game against three computers, with in-game rules help and reactions", async ({ page }) => {
  await registerViaUi(page);
  await page.locator(".lobby-hero__actions").getByRole("button", { name: /Quick play vs computers/i }).click();
  await expect(page).toHaveURL(/\/table\/\d+$/);
  await expect(page.locator(".storyteller-console")).toBeVisible();
  await expect(page.locator(".score-track")).toBeVisible();
  await expect(page.locator(".score-track__label")).toHaveCount(4);
  await expect(page.locator(".phase-step")).toHaveCount(5);
  await expect(page.locator(".game-sidebar .score-row")).toHaveCount(4);
  await expect(page.locator(".game-sidebar .score-row.is-you .score-row__crown")).toHaveCount(1);
  await expect(page.locator(".game-sidebar .score-row.is-you")).toContainText("you");
  await expect(page.locator(".game-header__title")).toContainText("Round 1");

  // Opening and closing the quick rules keeps the player seated.
  await page.getByRole("button", { name: /^Rules$/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog")).toContainText("Quick rules & scoring");
  await expect(page.getByRole("dialog")).toContainText("Flat round:");
  await expect(page.getByRole("dialog")).toContainText("Solo bonus:");
  await page.getByRole("button", { name: /Back to the round/i }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  // Reactions can be sent from the header and appear as floating bubbles.
  await page.getByRole("button", { name: /Send a reaction/i }).click();
  await page.getByRole("menuitem", { name: /Send reaction 😮/i }).click();
  await expect(page.locator(".reaction-float", { hasText: "😮" })).toBeVisible();
  await expect(page.locator(".reaction-float", { hasText: "😮" })).toContainText(/E2E/);

  // Leaving a live game asks for confirmation and hands the seat to autopilot.
  await page.getByRole("button", { name: /Leave game/i }).click();
  await expect(page.getByRole("dialog")).toContainText("Leave this game?");
  await page.getByRole("button", { name: /Leave table/i }).click();
  await expect(page).toHaveURL(/\/lobby$/);
  await page.getByRole("tab", { name: /In progress/i }).click();
  const leftBehind = page.locator(".table-card--playing", { hasText: "E2E's Quick Story" });
  await expect(leftBehind).toHaveCount(1);
  await expect(leftBehind).toContainText("In progress");
});

test("a host can open a themed table from one of the 36-card collections", async ({ page }) => {
  await registerViaUi(page);
  await page.getByRole("button", { name: /Create a table/i }).click();
  await page.locator("#table-name").fill("Cosmic Soirée");
  await page.getByRole("button", { name: /^Four\b/i }).click();
  const cosmosOption = page.getByRole("button", { name: /Cosmic Voyages, 36 cards/i });
  await cosmosOption.click();
  await expect(cosmosOption).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".theme-options__hint")).toContainText("36 playful adventures");
  await page.getByRole("dialog").getByRole("button", { name: /^Create table$/i }).click();
  await expect(page).toHaveURL(/\/table\/\d+$/);
  await expect(page.locator(".waiting-page")).toBeVisible();
  await expect(page.locator(".waiting-topbar")).toContainText("Cosmic Voyages · 36 cards");
  await addBots(page, 3);
  await page.getByRole("button", { name: /Start the game/i }).click();
  await expect(page.locator(".storyteller-console")).toBeVisible();
  await expect(page.locator(".game-header__eyebrow")).toContainText("Cosmic Voyages");
  const firstCard = await page.locator(".hand-card img").first().getAttribute("src");
  expect(firstCard).toMatch(/^\/cards\/card-(8[5-9]|9\d|1[01]\d|120)\.svg$/);
});

test("the card gallery lets visitors browse, search, filter and flip through all 264 cards", async ({ page }) => {
  await page.goto("/cards");
  await expect(page.getByRole("heading", { name: /264 windows into other worlds/i })).toBeVisible();
  await expect(page.locator(".gallery-card")).toHaveCount(264);
  await expect(page.locator(".gallery-count")).toContainText("Showing 264 of 264 cards");

  // Collection tabs: Full Deck plus 6 collections, 36 cards in each themed deck.
  await expect(page.locator(".gallery-themes .gallery-theme-tab")).toHaveCount(7);
  await page.getByRole("tab", { name: /Cosmic Voyages/i }).click();
  await expect(page.locator(".gallery-card")).toHaveCount(36);
  await expect(page.locator(".gallery-count")).toContainText("Showing 36 of 264 cards");
  await expect(page.locator(".gallery-theme-note")).toContainText("Cosmic Voyages");
  await expect(page.locator(".gallery-theme-note")).toContainText("36 playful adventures");
  await page.locator(".gallery-card .story-card").first().click();
  await expect(page.getByRole("dialog").locator(".modal-title")).toHaveText("Rocket Garden");
  await expect(page.getByRole("dialog")).toContainText("Cosmic Voyages");
  await page.getByRole("button", { name: /Close dialog/i }).click();
  await page.getByRole("tab", { name: /Full Deck/i }).click();
  await expect(page.locator(".gallery-card")).toHaveCount(264);

  const search = page.getByRole("searchbox", { name: /Search cards/i });
  await search.fill("paper");
  await expect(page.locator(".gallery-count")).not.toContainText("Showing 264 of 264");
  const paperCount = await page.locator(".gallery-card").count();
  expect(paperCount).toBeGreaterThan(0);
  expect(paperCount).toBeLessThan(264);
  await expect(page.locator(".gallery-count")).toContainText(`Showing ${paperCount} of 264 cards`);
  await page.getByRole("button", { name: /Clear search/i }).click();
  await expect(page.locator(".gallery-card")).toHaveCount(264);

  // Pick the first motif chip below "All cards" and check it narrows the grid.
  const firstMotif = page.locator(".gallery-motifs .motif-chip").nth(1);
  const motifName = (await firstMotif.innerText()).trim();
  await firstMotif.click();
  const motifCount = await page.locator(".gallery-card").count();
  expect(motifCount).toBeGreaterThan(0);
  expect(motifCount).toBeLessThan(264);
  await expect(page.locator(".gallery-motifs .motif-chip.is-active")).toHaveText(motifName);
  await page.locator(".gallery-motifs .motif-chip", { hasText: /^All cards$/ }).click();
  await expect(page.locator(".gallery-card")).toHaveCount(264);

  await search.fill("zzzz-no-such-card");
  await expect(page.locator(".gallery-empty")).toBeVisible();
  await page.getByRole("button", { name: /Clear filters/i }).click();
  await expect(page.locator(".gallery-card")).toHaveCount(264);

  // Open the first card in a lightbox and flip to the next one.
  await page.locator(".gallery-card .story-card").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "The Moon Boat" })).toBeVisible();
  await expect(dialog).toContainText("Clue ideas from this deck");
  await expect(dialog.locator(".gallery-lightbox__art img")).toHaveAttribute("src", "/cards/card-01.svg");
  await page.getByRole("button", { name: /Next card/i }).click();
  await expect(dialog.getByRole("heading", { name: "Fox Lantern" })).toBeVisible();
  await expect(dialog.locator(".gallery-lightbox__art img")).toHaveAttribute("src", "/cards/card-02.svg");
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("heading", { name: "Sky Whale" })).toBeVisible();
  await page.getByRole("button", { name: /Close dialog/i }).click();
  await expect(dialog).toHaveCount(0);
});

test("a private invite link seats a friend who is not in the lobby", async ({ browser, baseURL }) => {
  const url = baseURL!;
  const host = await newPlayerPage(browser, url);
  const guest = await newPlayerPage(browser, url);

  try {
    await registerViaUi(host.page, "e2e");
    await createTableViaUi(host.page, "E2E Secret Garden", 4, false);
    const inviteLink = (await host.page.locator(".invite-link code").innerText()).trim();

    await registerViaUi(guest.page, "rival");
    // A private table never appears in the lobby, even while other public tables are listed.
    await expect(guest.page.locator(".table-card", { hasText: "E2E Secret Garden" })).toHaveCount(0);

    await guest.page.goto(inviteLink);
    await expect(guest.page.locator(".join-gate")).toBeVisible();
    await expect(guest.page.locator(".join-gate h1")).toHaveText("E2E Secret Garden");
    await guest.page.getByRole("button", { name: /Take a seat at this table/i }).click();
    await expect(guest.page.locator(".waiting-page")).toBeVisible();
    await expect(guest.page.locator(".waiting-page")).toContainText("2 of 4 seats filled");
    await expect(guest.page.locator(".seat-player")).toHaveCount(2);
    await expect(host.page.locator(".seat-player")).toHaveCount(2);
    await expect(guest.page.locator(".seat-player.is-you")).toContainText(/Rival/);

    // A seated player can reopen the invite link later and resume the game.
    await addBots(host.page, 2);
    await expect(host.page.locator(".seat-player")).toHaveCount(4);
    await host.page.getByRole("button", { name: /Start the game/i }).click();
    await expect(host.page.locator(".storyteller-console")).toBeVisible();
    await guest.page.goto(inviteLink);
    await expect(guest.page.locator(".waiting-clue")).toBeVisible();
    await expect(guest.page.locator(".hand-card")).toHaveCount(6);
  } finally {
    await host.context.close();
    await guest.context.close();
  }
});

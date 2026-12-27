import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp } from "../src/app";
import { Store } from "../src/db";
import { GameManager } from "../src/manager";
import {
  createTranslator,
  TranslationError,
  type TranslateFetch,
} from "../src/translate";
import {
  clearTranslationCache,
  prefetchTranslation,
  translateForDisplay,
} from "../../src/lib/translate";

interface TestContext {
  store: Store;
  manager: GameManager;
}

const contexts: TestContext[] = [];

afterEach(() => {
  for (const context of contexts.splice(0)) {
    context.manager.shutdown();
    context.store.close();
  }
  vi.unstubAllGlobals();
  clearTranslationCache();
});

function makeApp(
  fetchImpl: TranslateFetch,
  options: { timeoutMs?: number; maxCacheSize?: number } = {},
) {
  const store = new Store(":memory:");
  const manager = new GameManager(store, {
    botDelayMs: [2, 6],
    autoAdvanceExtraMs: 3,
    revealDurationMs: 15,
    weaveDurationMs: 12,
    disconnectGraceMs: 35,
  });
  manager.init();
  const translator = createTranslator({ fetch: fetchImpl, ...options });
  const app = createApp({ store, manager, translator });
  contexts.push({ store, manager });
  return { app, translator };
}

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function googleResponse(translatedText: string, detectedLanguage: string): Response {
  return jsonResponse([[[translatedText, "source text", null, null, 10]], null, detectedLanguage]);
}

function myMemoryResponse(translatedText: string): Response {
  return jsonResponse({ responseData: { translatedText }, responseStatus: 200 });
}

describe("translation API", () => {
  it("validates request bodies with 400 and never calls the network", async () => {
    const fetchMock = vi.fn(async (_input: string, _init?: RequestInit): Promise<Response> => {
      throw new Error("should not fetch");
    });
    const { app } = makeApp(fetchMock);

    const badBodies: Array<Record<string, unknown>> = [
      {},
      { text: "   ", target: "ro" },
      { text: "Hello", target: "de" },
      { text: "Hello" },
      { text: 42, target: "ro" },
      { text: "Hello", target: "ro", source: "fr" },
      { text: "x".repeat(501), target: "ro" },
    ];
    for (const body of badBodies) {
      const res = await request(app).post("/api/translate").send(body);
      expect(res.status).toBe(400);
      expect(res.body.code).toBe("VALIDATION");
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns identity for same-language or already-matching text", async () => {
    const fetchMock = vi.fn(async (_input: string, _init?: RequestInit): Promise<Response> =>
      googleResponse("Hello there", "en"),
    );
    const { app } = makeApp(fetchMock);

    const sameLanguage = await request(app)
      .post("/api/translate")
      .send({ text: "  A moonlit secret  ", target: "ro", source: "ro" });
    expect(sameLanguage.status).toBe(200);
    expect(sameLanguage.body).toEqual({
      translatedText: "A moonlit secret",
      sourceLanguage: "ro",
      targetLanguage: "ro",
      provider: "identity",
      cached: false,
    });
    expect(fetchMock).not.toHaveBeenCalled();

    // Auto-detected source equal to the target is also identity.
    const detected = await request(app)
      .post("/api/translate")
      .send({ text: "Hello there", target: "en" });
    expect(detected.status).toBe(200);
    expect(detected.body).toMatchObject({
      translatedText: "Hello there",
      sourceLanguage: "en",
      targetLanguage: "en",
      provider: "identity",
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("parses Google Translate responses and joins translated segments", async () => {
    const fetchMock = vi.fn(async (input: string): Promise<Response> => {
      const url = new URL(input);
      expect(`${url.origin}${url.pathname}`).toBe("https://translate.googleapis.com/translate_a/single");
      expect(url.searchParams.get("client")).toBe("gtx");
      expect(url.searchParams.get("sl")).toBe("auto");
      expect(url.searchParams.get("tl")).toBe("ro");
      expect(url.searchParams.get("dt")).toBe("t");
      expect(url.searchParams.get("q")).toBe("A moonlit secret");
      return jsonResponse([
        [
          ["Un secret ", "A moonlit secret", null, null, 10],
          ["luné", "", null, null, 10],
        ],
        null,
        "en",
      ]);
    });
    const { app } = makeApp(fetchMock);

    const res = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro" });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      translatedText: "Un secret luné",
      sourceLanguage: "en",
      targetLanguage: "ro",
      provider: "google",
      cached: false,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("uses an explicit source language in the Google request", async () => {
    const fetchMock = vi.fn(async (input: string): Promise<Response> => {
      const url = new URL(input);
      expect(url.searchParams.get("sl")).toBe("en");
      return googleResponse("Un secret luné", "en");
    });
    const { app } = makeApp(fetchMock);

    const res = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro", source: "en" });
    expect(res.status).toBe(200);
    expect(res.body.translatedText).toBe("Un secret luné");
  });

  it("falls back to MyMemory when Google fails", async () => {
    const urls: string[] = [];
    const fetchMock = vi.fn(async (input: string): Promise<Response> => {
      urls.push(input);
      if (input.startsWith("https://translate.googleapis.com/")) {
        return new Response("Service Unavailable", { status: 503 });
      }
      expect(input.startsWith("https://api.mymemory.translated.net/get")).toBe(true);
      const url = new URL(input);
      expect(url.searchParams.get("q")).toBe("A moonlit secret");
      expect(url.searchParams.get("langpair")).toBe("en|nl");
      return myMemoryResponse("Een geheim in het maanlicht");
    });
    const { app } = makeApp(fetchMock);

    const res = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "nl", source: "en" });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      translatedText: "Een geheim in het maanlicht",
      sourceLanguage: "en",
      targetLanguage: "nl",
      provider: "mymemory",
      cached: false,
    });
    expect(urls).toHaveLength(2);
  });

  it("caches translations and reports cache hits without extra requests", async () => {
    const fetchMock = vi.fn(async (input: string): Promise<Response> => {
      const target = new URL(input).searchParams.get("tl");
      return googleResponse(target === "ro" ? "Un secret luné" : "Een geheim", "en");
    });
    const { app } = makeApp(fetchMock);

    const first = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro" });
    expect(first.status).toBe(200);
    expect(first.body.cached).toBe(false);

    const second = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro" });
    expect(second.status).toBe(200);
    expect(second.body.cached).toBe(true);
    expect(second.body.translatedText).toBe("Un secret luné");
    expect(second.body.provider).toBe("google");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // A different target uses a separate cache key.
    const otherTarget = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "nl" });
    expect(otherTarget.status).toBe(200);
    expect(otherTarget.body.cached).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    // Same text and target but an explicit source is also a separate key.
    const explicitSource = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro", source: "en" });
    expect(explicitSource.body.cached).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("deduplicates identical concurrent translations", async () => {
    let resolveFetch: ((response: Response) => void) | undefined;
    const fetchMock = vi.fn(
      (_input: string, _init?: RequestInit): Promise<Response> =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );
    const { app } = makeApp(fetchMock);

    const first = request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro" })
      .then((res) => res);
    const second = request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro" })
      .then((res) => res);

    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    resolveFetch!(googleResponse("Un secret luné", "en"));
    const [r1, r2] = await Promise.all([first, second]);

    expect(r1.status).toBe(200);
    expect(r2.status).toBe(200);
    expect(r1.body.translatedText).toBe("Un secret luné");
    expect(r2.body.translatedText).toBe("Un secret luné");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("returns 502 TRANSLATION_FAILED when both providers fail", async () => {
    const fetchMock = vi.fn(async (input: string): Promise<Response> => {
      if (input.startsWith("https://translate.googleapis.com/")) {
        throw new Error("network down");
      }
      return jsonResponse({ responseStatus: 500, responseData: { translatedText: "error" } });
    });
    const { app } = makeApp(fetchMock);

    const res = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro" });
    expect(res.status).toBe(502);
    expect(res.body.code).toBe("TRANSLATION_FAILED");
    expect(typeof res.body.error).toBe("string");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("times out hanging providers and throws a typed error mapped to 502", async () => {
    const fetchMock = vi.fn(
      (_input: string, _init?: RequestInit): Promise<Response> => new Promise<Response>(() => {}),
    );
    const translator = createTranslator({ fetch: fetchMock, timeoutMs: 25 });
    await expect(translator.translate("A moonlit secret", "ro")).rejects.toBeInstanceOf(TranslationError);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    const { app } = makeApp(fetchMock, { timeoutMs: 25 });
    const res = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro" });
    expect(res.status).toBe(502);
    expect(res.body.code).toBe("TRANSLATION_FAILED");
  });

  it("works without a session and with an existing session cookie", async () => {
    const fetchMock = vi.fn(async (_input: string): Promise<Response> =>
      googleResponse("Un secret luné", "en"),
    );
    const { app } = makeApp(fetchMock);

    const anonymous = await request(app)
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro" });
    expect(anonymous.status).toBe(200);

    const agent = request.agent(app);
    const registered = await agent.post("/api/auth/register").send({
      username: "translator_user",
      displayName: "Tessa Translate",
      password: "password123",
    });
    expect(registered.status).toBe(201);
    const withCookie = await agent
      .post("/api/translate")
      .send({ text: "A moonlit secret", target: "ro" });
    expect(withCookie.status).toBe(200);
    expect(withCookie.body.translatedText).toBe("Un secret luné");
  });
});

describe("client translation helper", () => {
  it("skips trivial text, caches results, dedupes requests and never throws", async () => {
    const fetchMock = vi.fn(async (_input: string | URL | Request, _init?: RequestInit): Promise<Response> =>
      jsonResponse({ translatedText: "Un secret luné" }),
    );
    vi.stubGlobal("fetch", fetchMock);

    expect(await translateForDisplay("   ", "ro")).toBe("   ");
    expect(await translateForDisplay("12345", "ro")).toBe("12345");
    expect(await translateForDisplay("🌙✨", "ro")).toBe("🌙✨");
    const longText = "x".repeat(501);
    expect(await translateForDisplay(longText, "ro")).toBe(longText);
    expect(fetchMock).not.toHaveBeenCalled();

    const [a, b] = await Promise.all([
      translateForDisplay("A moonlit secret", "ro", "en"),
      translateForDisplay("A moonlit secret", "ro", "en"),
    ]);
    expect(a).toBe("Un secret luné");
    expect(b).toBe("Un secret luné");
    expect(await translateForDisplay("A moonlit secret", "ro", "en")).toBe("Un secret luné");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [input, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(input).toBe("/api/translate");
    expect(init.credentials).toBe("same-origin");
    expect(JSON.parse(String(init.body))).toEqual({
      text: "A moonlit secret",
      target: "ro",
      source: "en",
    });

    fetchMock.mockImplementationOnce(async () =>
      jsonResponse({ error: "Translation failed.", code: "TRANSLATION_FAILED" }, 502),
    );
    expect(await translateForDisplay("Another clue", "nl")).toBe("Another clue");

    fetchMock.mockImplementationOnce(async () => {
      throw new Error("offline");
    });
    expect(await translateForDisplay("Offline clue", "nl")).toBe("Offline clue");

    // Same language does not call the API.
    const callsBefore = fetchMock.mock.calls.length;
    expect(await translateForDisplay("Same language", "en", "en")).toBe("Same language");
    expect(fetchMock.mock.calls.length).toBe(callsBefore);
  });

  it("prefetches translations in the background", async () => {
    const fetchMock = vi.fn(async (): Promise<Response> =>
      jsonResponse({ translatedText: "Prefetched clue" }),
    );
    vi.stubGlobal("fetch", fetchMock);

    prefetchTranslation("Prefetch me", "ro");
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    expect(await translateForDisplay("Prefetch me", "ro")).toBe("Prefetched clue");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

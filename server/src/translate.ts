/**
 * On-demand translation of short user-generated text (clues, table names)
 * using free, keyless public translation endpoints.
 *
 * Primary provider: Google Translate's gtx endpoint.
 * Fallback provider: MyMemory's public API.
 */

export const SUPPORTED_LANGUAGES = ["en", "ro", "nl"] as const;
export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number];

export const MAX_TRANSLATE_TEXT_LENGTH = 500;
export const DEFAULT_TRANSLATE_TIMEOUT_MS = 6000;
export const DEFAULT_MAX_CACHE_ENTRIES = 2000;

const GOOGLE_ENDPOINT = "https://translate.googleapis.com/translate_a/single";
const MYMEMORY_ENDPOINT = "https://api.mymemory.translated.net/get";

export type TranslationProvider = "google" | "mymemory" | "identity";

export interface TranslationResult {
  translatedText: string;
  sourceLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  provider: TranslationProvider;
  cached: boolean;
}

export type TranslateFetch = (input: string, init?: RequestInit) => Promise<Response>;

export interface TranslatorOptions {
  /** Injection point for tests; defaults to global fetch. */
  fetch?: TranslateFetch;
  /** Per-provider request timeout in milliseconds. */
  timeoutMs?: number;
  /** Maximum number of cached translations. */
  maxCacheSize?: number;
}

export class TranslationError extends Error {
  readonly code = "TRANSLATION_FAILED" as const;

  constructor(
    message = "Translation is unavailable right now. Please try again.",
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = "TranslationError";
  }
}

export class TranslationInputError extends Error {
  readonly code = "VALIDATION" as const;

  constructor(message: string) {
    super(message);
    this.name = "TranslationInputError";
  }
}

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === "string" && (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

function normalizeText(text: string): string {
  if (typeof text !== "string") {
    throw new TranslationInputError("Enter some text to translate.");
  }
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) {
    throw new TranslationInputError("Enter some text to translate.");
  }
  if (normalized.length > MAX_TRANSLATE_TEXT_LENGTH) {
    throw new TranslationInputError(
      `Text to translate must be at most ${MAX_TRANSLATE_TEXT_LENGTH} characters.`,
    );
  }
  return normalized;
}

function normalizeLanguageTag(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const base = raw.trim().toLowerCase().split(/[-_]/)[0];
  return base || undefined;
}

const ROMANIAN_HINTS = new Set([
  "și",
  "în",
  "este",
  "un",
  "o",
  "la",
  "cu",
  "pe",
  "din",
  "care",
  "pentru",
  "nu",
  "se",
  "mai",
  "ca",
  "sau",
  "dar",
  "ce",
  "cum",
  "unde",
  "când",
  "sunt",
  "are",
  "au",
  "fost",
  "acest",
  "această",
  "acesta",
  "aceasta",
  "lui",
  "ei",
  "lor",
  "eu",
  "tu",
  "el",
  "ea",
  "noi",
  "voi",
  "ele",
]);

const DUTCH_HINTS = new Set([
  "de",
  "het",
  "een",
  "van",
  "en",
  "in",
  "is",
  "op",
  "met",
  "voor",
  "niet",
  "zijn",
  "maar",
  "dat",
  "dit",
  "ik",
  "je",
  "hij",
  "zij",
  "wij",
  "jullie",
  "hoe",
  "wat",
  "waar",
  "ook",
  "naar",
  "uit",
  "bij",
  "als",
  "dan",
  "deze",
  "die",
  "heeft",
  "hebben",
  "wordt",
  "worden",
  "kan",
  "kunnen",
  "mijn",
  "jouw",
  "onze",
]);

const ENGLISH_HINTS = new Set([
  "the",
  "a",
  "an",
  "and",
  "of",
  "to",
  "in",
  "is",
  "for",
  "with",
  "on",
  "that",
  "this",
  "it",
  "you",
  "are",
  "was",
  "were",
  "be",
  "been",
  "have",
  "has",
  "had",
  "do",
  "does",
  "did",
  "not",
  "but",
  "or",
  "as",
  "at",
  "by",
  "from",
  "they",
  "we",
  "he",
  "she",
  "his",
  "her",
  "their",
  "our",
  "your",
  "my",
  "i",
  "me",
  "him",
  "them",
  "us",
  "what",
  "how",
  "where",
  "when",
  "who",
  "why",
]);

/** Lightweight fallback detection used only when auto-detection is unavailable. */
function guessSourceLanguage(text: string, target: LanguageCode): LanguageCode {
  if (/[ăâîșțĂÂÎȘȚ]/.test(text)) return "ro";
  const tokens = text.toLowerCase().match(/\p{L}+/gu) ?? [];
  let ro = 0;
  let nl = 0;
  let en = 0;
  for (const token of tokens) {
    if (ROMANIAN_HINTS.has(token)) ro += 1;
    if (DUTCH_HINTS.has(token)) nl += 1;
    if (ENGLISH_HINTS.has(token)) en += 1;
  }
  const scores: Record<LanguageCode, number> = { ro, nl, en };
  const best = Math.max(ro, nl, en);
  if (best > 0) {
    let candidates = SUPPORTED_LANGUAGES.filter((language) => scores[language] === best);
    if (candidates.length > 1) {
      const nonTarget = candidates.filter((language) => language !== target);
      if (nonTarget.length > 0) candidates = nonTarget;
    }
    return candidates[0];
  }
  return target === "en" ? "ro" : "en";
}

async function fetchJson(fetchFn: TranslateFetch, url: string, timeoutMs: number): Promise<unknown> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error("Translation request timed out."));
    }, timeoutMs);
  });

  const request = (async () => {
    const response = await fetchFn(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Translation provider returned HTTP ${response.status}.`);
    }
    return (await response.json()) as unknown;
  })();

  try {
    return await Promise.race([request, timeout]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

interface ParsedGoogleResponse {
  translatedText: string;
  detectedLanguage?: string;
}

function parseGoogleResponse(payload: unknown): ParsedGoogleResponse | null {
  if (!Array.isArray(payload)) return null;
  const segments = payload[0];
  if (!Array.isArray(segments)) return null;
  let translatedText = "";
  for (const segment of segments) {
    if (Array.isArray(segment) && typeof segment[0] === "string") {
      translatedText += segment[0];
    }
  }
  translatedText = translatedText.trim();
  if (!translatedText) return null;
  const rawSource = Array.isArray(payload[2]) ? payload[2][0] : payload[2];
  const detectedLanguage = typeof rawSource === "string" ? rawSource : undefined;
  return { translatedText, detectedLanguage };
}

interface ParsedMyMemoryResponse {
  translatedText: string;
  detectedLanguage?: string;
}

function parseMyMemoryResponse(payload: unknown): ParsedMyMemoryResponse | null {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;
  if (record.quotaFinished === true) return null;
  const status = record.responseStatus;
  if (status !== undefined && status !== null && Number(status) !== 200) return null;
  const data = record.responseData;
  if (!data || typeof data !== "object") return null;
  const dataRecord = data as Record<string, unknown>;
  const translated = dataRecord.translatedText;
  if (typeof translated !== "string") return null;
  const translatedText = translated.trim();
  if (!translatedText || /MYMEMORY WARNING/i.test(translatedText)) return null;
  const detectedLanguage =
    typeof dataRecord.detectedLanguage === "string" ? dataRecord.detectedLanguage : undefined;
  return { translatedText, detectedLanguage };
}

interface RawTranslation {
  translatedText: string;
  detectedLanguage?: string;
  provider: "google" | "mymemory";
  fallbackSource?: LanguageCode;
}

function buildResult(
  originalText: string,
  target: LanguageCode,
  requestedSource: LanguageCode | undefined,
  raw: RawTranslation,
): Omit<TranslationResult, "cached"> {
  const translatedText = raw.translatedText.trim();
  const detectedTag = normalizeLanguageTag(raw.detectedLanguage);
  const detectedSupported = detectedTag && isLanguageCode(detectedTag) ? detectedTag : undefined;
  const sourceLanguage: LanguageCode =
    requestedSource ?? detectedSupported ?? raw.fallbackSource ?? guessSourceLanguage(originalText, target);

  if (
    detectedTag === target ||
    (requestedSource !== undefined && requestedSource === target) ||
    translatedText === originalText
  ) {
    return {
      translatedText: originalText,
      sourceLanguage: detectedTag === target ? target : sourceLanguage,
      targetLanguage: target,
      provider: "identity",
    };
  }

  return {
    translatedText,
    sourceLanguage,
    targetLanguage: target,
    provider: raw.provider,
  };
}

/** Shared translator with bounded cache and in-flight request deduplication. */
export class Translator {
  private readonly fetchFn: TranslateFetch;
  private readonly timeoutMs: number;
  private readonly maxCacheSize: number;
  private readonly cache = new Map<string, Omit<TranslationResult, "cached">>();
  private readonly inflight = new Map<string, Promise<TranslationResult>>();

  constructor(options: TranslatorOptions = {}) {
    this.fetchFn = options.fetch ?? ((input, init) => globalThis.fetch(input, init));
    this.timeoutMs =
      options.timeoutMs !== undefined && options.timeoutMs > 0
        ? options.timeoutMs
        : DEFAULT_TRANSLATE_TIMEOUT_MS;
    this.maxCacheSize =
      options.maxCacheSize !== undefined && options.maxCacheSize >= 1
        ? Math.floor(options.maxCacheSize)
        : DEFAULT_MAX_CACHE_ENTRIES;
  }

  clearCache(): void {
    this.cache.clear();
    this.inflight.clear();
  }

  async translate(text: string, target: LanguageCode, source?: LanguageCode): Promise<TranslationResult> {
    const normalized = normalizeText(text);
    if (!isLanguageCode(target)) {
      throw new TranslationInputError("Language must be one of: en, ro, nl.");
    }
    if (source !== undefined && !isLanguageCode(source)) {
      throw new TranslationInputError("Language must be one of: en, ro, nl.");
    }

    if (source === target) {
      return {
        translatedText: normalized,
        sourceLanguage: target,
        targetLanguage: target,
        provider: "identity",
        cached: false,
      };
    }

    const key = `${source ?? "auto"}:${target}:${normalized}`;
    const cached = this.cache.get(key);
    if (cached) {
      return { ...cached, cached: true };
    }

    const existing = this.inflight.get(key);
    if (existing) return existing;

    const task = this.performTranslation(normalized, target, source, key);
    this.inflight.set(key, task);
    const cleanup = () => {
      if (this.inflight.get(key) === task) this.inflight.delete(key);
    };
    void task.then(cleanup, cleanup);
    return task;
  }

  private cacheSet(key: string, value: Omit<TranslationResult, "cached">): void {
    if (this.cache.has(key)) this.cache.delete(key);
    this.cache.set(key, value);
    while (this.cache.size > this.maxCacheSize) {
      const oldest = this.cache.keys().next().value;
      if (oldest === undefined) break;
      this.cache.delete(oldest);
    }
  }

  private async performTranslation(
    text: string,
    target: LanguageCode,
    source: LanguageCode | undefined,
    key: string,
  ): Promise<TranslationResult> {
    const attempts: Array<() => Promise<RawTranslation>> = [
      () => this.translateWithGoogle(text, target, source),
      () => this.translateWithMyMemory(text, target, source),
    ];

    let lastError: unknown;
    for (const attempt of attempts) {
      try {
        const raw = await attempt();
        const result = buildResult(text, target, source, raw);
        this.cacheSet(key, result);
        return { ...result, cached: false };
      } catch (error) {
        lastError = error;
      }
    }
    throw new TranslationError(
      "Translation is unavailable right now. Please try again.",
      { cause: lastError },
    );
  }

  private async translateWithGoogle(
    text: string,
    target: LanguageCode,
    source: LanguageCode | undefined,
  ): Promise<RawTranslation> {
    const url = new URL(GOOGLE_ENDPOINT);
    url.searchParams.set("client", "gtx");
    url.searchParams.set("sl", source ?? "auto");
    url.searchParams.set("tl", target);
    url.searchParams.set("dt", "t");
    url.searchParams.set("q", text);
    const payload = await fetchJson(this.fetchFn, url.toString(), this.timeoutMs);
    const parsed = parseGoogleResponse(payload);
    if (!parsed) throw new Error("Unexpected response from Google Translate.");
    return {
      translatedText: parsed.translatedText,
      detectedLanguage: parsed.detectedLanguage,
      provider: "google",
    };
  }

  private async translateWithMyMemory(
    text: string,
    target: LanguageCode,
    source: LanguageCode | undefined,
  ): Promise<RawTranslation> {
    const fallbackSource = source ?? guessSourceLanguage(text, target);
    const url = new URL(MYMEMORY_ENDPOINT);
    url.searchParams.set("q", text);
    url.searchParams.set("langpair", `${fallbackSource}|${target}`);
    const payload = await fetchJson(this.fetchFn, url.toString(), this.timeoutMs);
    const parsed = parseMyMemoryResponse(payload);
    if (!parsed) throw new Error("Unexpected response from MyMemory.");
    return {
      translatedText: parsed.translatedText,
      detectedLanguage: parsed.detectedLanguage,
      provider: "mymemory",
      fallbackSource,
    };
  }
}

export function createTranslator(options: TranslatorOptions = {}): Translator {
  return new Translator(options);
}

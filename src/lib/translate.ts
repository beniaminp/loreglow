export type TranslateLanguage = "en" | "ro" | "nl";

const MAX_TRANSLATION_LENGTH = 500;
const MAX_CACHE_ENTRIES = 2000;

const cache = new Map<string, string>();
const inflight = new Map<string, Promise<string>>();
let cacheGeneration = 0;

function shouldSkipTranslation(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > MAX_TRANSLATION_LENGTH) return true;
  // Numbers, emoji, punctuation and other letter-free text carry nothing to translate.
  return !/\p{L}/u.test(trimmed);
}

function cacheKey(text: string, target: TranslateLanguage, source?: TranslateLanguage): string {
  return `${source ?? "auto"}:${target}:${text}`;
}

function cacheSet(key: string, value: string): void {
  if (cache.has(key)) cache.delete(key);
  cache.set(key, value);
  while (cache.size > MAX_CACHE_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest === undefined) break;
    cache.delete(oldest);
  }
}

/**
 * Translate short display text through the server. Never rejects: returns the
 * original text unchanged on any failure or when translation is not needed.
 */
export async function translateForDisplay(
  text: string,
  target: TranslateLanguage,
  source?: TranslateLanguage,
): Promise<string> {
  if (typeof text !== "string" || shouldSkipTranslation(text)) return text;
  if (source === target) return text;

  const trimmed = text.trim();
  const key = cacheKey(trimmed, target, source);
  const cached = cache.get(key);
  if (cached !== undefined) return cached;

  const existing = inflight.get(key);
  if (existing) return existing;

  const generation = cacheGeneration;
  const request = (async (): Promise<string> => {
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed, target, ...(source ? { source } : {}) }),
      });
      if (!response.ok) return text;
      const payload = (await response.json()) as { translatedText?: unknown } | null;
      if (
        !payload ||
        typeof payload.translatedText !== "string" ||
        payload.translatedText.trim().length === 0
      ) {
        return text;
      }
      if (generation === cacheGeneration) {
        cacheSet(key, payload.translatedText);
      }
      return payload.translatedText;
    } catch {
      return text;
    }
  })();

  inflight.set(key, request);
  const cleanup = () => {
    if (inflight.get(key) === request) inflight.delete(key);
  };
  void request.then(cleanup, cleanup);
  return request;
}

/** Warm the cache in the background; failures are silently ignored. */
export function prefetchTranslation(
  text: string,
  target: TranslateLanguage,
  source?: TranslateLanguage,
): void {
  void translateForDisplay(text, target, source);
}

/** Clear cached translations and forget in-flight requests (used by tests/logout). */
export function clearTranslationCache(): void {
  cache.clear();
  inflight.clear();
  cacheGeneration += 1;
}

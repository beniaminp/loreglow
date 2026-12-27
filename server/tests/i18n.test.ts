import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { ro } from "../../src/i18n/ro";
import { nl } from "../../src/i18n/nl";
import { translate, translateCount } from "../../src/i18n/translations";

const here = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.resolve(here, "../../src");

function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "i18n") continue;
      out.push(...sourceFiles(full));
    } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
      out.push(full);
    }
  }
  return out;
}

function decodeKey(raw: string): string {
  return raw.replace(/\\(["'\\])/g, "$1");
}

function collectKeys(): string[] {
  const keys = new Set<string>();
  for (const file of sourceFiles(srcRoot)) {
    const source = fs.readFileSync(file, "utf8");
    for (const match of source.matchAll(/(?<![A-Za-z0-9_])t\(\s*"((?:[^"\\]|\\.)*)"/g)) {
      keys.add(decodeKey(match[1]));
    }
    for (const match of source.matchAll(/(?<![A-Za-z0-9_])t\(\s*'((?:[^'\\]|\\.)*)'/g)) {
      keys.add(decodeKey(match[1]));
    }
    for (const match of source.matchAll(/(?<![A-Za-z0-9_])t\(\s*`([^`$]*)`/g)) {
      keys.add(match[1]);
    }
    for (const match of source.matchAll(
      /(?<![A-Za-z0-9_])tp\([^,]+,\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"/g,
    )) {
      keys.add(decodeKey(match[1]));
      keys.add(decodeKey(match[2]));
    }
  }
  // Theme names, descriptions and taglines live in content.ts and are translated indirectly.
  const content = fs.readFileSync(path.join(srcRoot, "i18n/content.ts"), "utf8");
  for (const match of content.matchAll(/:\s*"((?:[^"\\]|\\.)*)"/g)) {
    keys.add(decodeKey(match[1]));
  }
  // Locale-aware formatters in lib/format.ts.
  for (const key of ["just now", "{minutes}m ago", "{hours}h ago", "{days}d ago", "placement #{place}"]) {
    keys.add(key);
  }
  // Labels and notes selected dynamically.
  for (const key of ["Open tables", "In progress", "All tables", "Three", "Four", "Five", "Six"]) {
    keys.add(key);
  }
  return [...keys];
}

function placeholders(value: string): string[] {
  return [...new Set([...value.matchAll(/\{\w+\}/g)].map((match) => match[0]))].sort();
}

describe("Romanian and Dutch UI translations", () => {
  const keys = collectKeys();

  for (const [language, dictionary] of [
    ["ro", ro],
    ["nl", nl],
  ] as const) {
    it(`${language} covers every UI source key with matching placeholders`, () => {
      const missing = keys.filter((key) => !(key in dictionary));
      expect(missing).toEqual([]);
      for (const key of keys) {
        const value = dictionary[key];
        expect(value.trim().length, `empty translation for ${key}`).toBeGreaterThan(0);
        expect(placeholders(value), `placeholder mismatch for ${key}`).toEqual(placeholders(key));
      }
    });
  }

  it("interpolates and falls back to English", () => {
    expect(translate("en", "Round {round}", { round: 4 })).toBe("Round 4");
    expect(translate("ro", "Round {round}", { round: 4 })).toBe("Runda 4");
    expect(translate("nl", "Round {round}", { round: 4 })).toBe("Ronde 4");
    expect(translate("ro", "Untranslated key")).toBe("Untranslated key");
    expect(translateCount("en", 1, "{count} card", "{count} cards")).toBe("1 card");
    expect(translateCount("en", 3, "{count} card", "{count} cards")).toBe("3 cards");
    expect(translateCount("ro", 1, "{count} card", "{count} cards")).toBe("1 carte");
    expect(translateCount("nl", 3, "{count} card", "{count} cards")).toBe("3 kaarten");
    expect(ro["Every picture"]).toBe("Fiecare imagine");
    expect(nl["Every picture"]).toBe("Elk plaatje");
  });
});

import { ro } from "./ro";
import { nl } from "./nl";

export type Language = "en" | "ro" | "nl";
export type TranslationVars = Record<string, string | number | undefined>;

export interface LanguageOption {
  code: Language;
  /** English name of the language */
  label: string;
  /** Name shown in the language switcher */
  nativeLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "ro", label: "Romanian", nativeLabel: "Română" },
  { code: "nl", label: "Dutch", nativeLabel: "Nederlands" },
];

export const LOCALES: Record<Language, string> = {
  en: "en-US",
  ro: "ro-RO",
  nl: "nl-NL",
};

const DICTIONARIES: Record<Exclude<Language, "en">, Record<string, string>> = { ro, nl };

function interpolate(template: string, vars?: TranslationVars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = vars[name];
    return value === undefined ? match : String(value);
  });
}

/** Translate an English source phrase into the requested language. Falls back to English. */
export function translate(language: Language, key: string, vars?: TranslationVars): string {
  const template = language === "en" ? key : (DICTIONARIES[language][key] ?? key);
  return interpolate(template, vars);
}

/** Choose the singular/plural source phrase for the count, then translate it. */
export function translateCount(
  language: Language,
  count: number,
  oneKey: string,
  otherKey: string,
  vars?: TranslationVars,
): string {
  return translate(language, count === 1 ? oneKey : otherKey, { count, ...vars });
}

export function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "ro" || value === "nl";
}

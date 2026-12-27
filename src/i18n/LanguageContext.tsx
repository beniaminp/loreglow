import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  LOCALES,
  isLanguage,
  translate,
  translateCount,
  type Language,
  type TranslationVars,
} from "./translations";

const STORAGE_KEY = "loreglow.language";

function detectInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
    const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const candidate of candidates) {
      const base = candidate.toLowerCase().split("-")[0];
      if (base === "ro" || base === "nl" || base === "en") return base;
    }
  } catch {
    // Storage or navigator unavailable (private modes, embedded browsers).
  }
  return "en";
}

interface I18nContextValue {
  language: Language;
  locale: string;
  setLanguage: (language: Language) => void;
  t: (key: string, vars?: TranslationVars) => string;
  /** Picks oneKey when count === 1, otherwise otherKey, then translates with `count` supplied. */
  tp: (count: number, oneKey: string, otherKey: string, vars?: TranslationVars) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => detectInitialLanguage());

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage failures.
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    if (isLanguage(next)) setLanguageState(next);
  }, []);

  const t = useCallback(
    (key: string, vars?: TranslationVars) => translate(language, key, vars),
    [language],
  );
  const tp = useCallback(
    (count: number, oneKey: string, otherKey: string, vars?: TranslationVars) =>
      translateCount(language, count, oneKey, otherKey, vars),
    [language],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ language, locale: LOCALES[language], setLanguage, t, tp }),
    [language, setLanguage, t, tp],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside LanguageProvider");
  return context;
}

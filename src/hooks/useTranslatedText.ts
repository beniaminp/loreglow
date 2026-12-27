import { useEffect, useState } from "react";
import { useI18n } from "../i18n/LanguageContext";
import { translateForDisplay } from "../lib/translate";

interface TranslatedState {
  source: string;
  language: string;
  value: string;
}

/**
 * Shows `text` translated into the viewer's chosen language for user-generated content.
 * Renders the original text immediately, then swaps in the translation when the free API answers.
 * Falls back silently to the original text when offline or when the translation fails.
 */
export function useTranslatedText(text: string | null | undefined, options: { skip?: boolean } = {}): string {
  const { language } = useI18n();
  const source = text ?? "";
  const skip = Boolean(options.skip);
  const [state, setState] = useState<TranslatedState | null>(null);

  useEffect(() => {
    if (skip || !source.trim()) return;
    let cancelled = false;
    const trimmed = source.trim();
    void translateForDisplay(trimmed, language).then((value) => {
      if (!cancelled) setState({ source: trimmed, language, value });
    });
    return () => {
      cancelled = true;
    };
  }, [source, language, skip]);

  if (skip || !source.trim()) return source;
  const trimmed = source.trim();
  if (state && state.source === trimmed && state.language === language) return state.value;
  return source;
}

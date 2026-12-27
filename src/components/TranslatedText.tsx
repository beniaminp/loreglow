import { useTranslatedText } from "../hooks/useTranslatedText";

/** Inline auto-translated text for clues, table names and other player-authored content. */
export function TranslatedText({ text, skip = false }: { text: string; skip?: boolean }) {
  const translated = useTranslatedText(text, { skip });
  return <>{translated}</>;
}

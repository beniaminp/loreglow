import { Globe } from "lucide-react";
import { LANGUAGES, type Language } from "../i18n/translations";
import { useI18n } from "../i18n/LanguageContext";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, t } = useI18n();
  return (
    <label className={`lang-switcher ${compact ? "lang-switcher--compact" : ""}`} title={t("Change language")}>
      <Globe size={15} aria-hidden="true" />
      <span className="sr-only">{t("Language")}</span>
      <select
        aria-label={t("Language")}
        value={language}
        onChange={(event) => setLanguage(event.target.value as Language)}
      >
        {LANGUAGES.map((option) => (
          <option key={option.code} value={option.code}>
            {option.nativeLabel}
          </option>
        ))}
      </select>
    </label>
  );
}

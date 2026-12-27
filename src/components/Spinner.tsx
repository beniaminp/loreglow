import { useI18n } from "../i18n/LanguageContext";

export function Spinner({ size = 22, label }: { size?: number; label?: string }) {
  const { t } = useI18n();
  return (
    <span
      className="spinner"
      role="status"
      aria-label={label ?? t("Loading")}
      style={{ width: size, height: size }}
    />
  );
}

export function LoadingScreen({ label }: { label?: string }) {
  const { t } = useI18n();
  return (
    <div className="loading-screen">
      <div className="loading-screen__cards" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p>{label ?? t("Shuffling the cards…")}</p>
    </div>
  );
}

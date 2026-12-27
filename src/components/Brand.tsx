import { useId } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/LanguageContext";

export function Brand({ to = "/", compact = false }: { to?: string; compact?: boolean }) {
  const { t } = useI18n();
  // Unique gradient id per instance: duplicate ids can break the moon when one brand is display:none (mobile auth).
  const gradientId = `brand-moon-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <Link to={to} className={`brand ${compact ? "brand--compact" : ""}`} aria-label={t("Loreglow — home")}>
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 44 44" role="presentation">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffe7a8" />
              <stop offset="1" stopColor="#f1a34c" />
            </linearGradient>
          </defs>
          <circle cx="22" cy="22" r="21" fill="rgba(255,255,255,0.06)" stroke="rgba(255,227,168,0.35)" strokeWidth="1" />
          <path
            d="M27.2 8.6a14.6 14.6 0 1 0 8.6 23.4A12.3 12.3 0 0 1 27.2 8.6Z"
            fill={`url(#${gradientId})`}
          />
          <path d="M31.4 10.6l1.5 3.3 3.5.4-2.6 2.4.7 3.5-3.1-1.8-3.1 1.8.7-3.5-2.6-2.4 3.5-.4Z" fill="#fff4d6" />
          <circle cx="12.4" cy="12.8" r="1.2" fill="#fff4d6" />
          <circle cx="35.2" cy="31.6" r="1" fill="#ffb4a2" />
        </svg>
      </span>
      <span className="brand__text">
        <span className="brand__word">Loreglow</span>
        {!compact && <span className="brand__tag">{t("story game")}</span>}
      </span>
    </Link>
  );
}

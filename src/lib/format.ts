import { LOCALES, translate, type Language } from "../i18n/translations";

export function formatRelativeTime(timestamp: number, now = Date.now(), language: Language = "en"): string {
  const diff = Math.max(0, now - timestamp);
  const seconds = Math.floor(diff / 1000);
  if (seconds < 45) return translate(language, "just now");
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return translate(language, "{minutes}m ago", { minutes: Math.max(1, minutes) });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return translate(language, "{hours}h ago", { hours });
  const days = Math.floor(hours / 24);
  if (days < 7) return translate(language, "{days}d ago", { days });
  return formatDate(timestamp, language);
}

export function formatDate(timestamp: number, language: Language = "en"): string {
  return new Intl.DateTimeFormat(LOCALES[language], {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(timestamp));
}

export function formatDateTime(timestamp: number, language: Language = "en"): string {
  return new Intl.DateTimeFormat(LOCALES[language], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

export function ordinal(n: number, language: Language = "en"): string {
  if (language !== "en") return String(n);
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

/** "4th place" in English, "locul 4" in Romanian, "plek 4" in Dutch. */
export function formatPlacement(place: number, language: Language = "en"): string {
  if (language === "en") return `${ordinal(place)} place`;
  return translate(language, "placement #{place}", { place });
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : (plural ?? `${singular}s`);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function formatPercent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

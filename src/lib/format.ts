/** Locale-aware formatting. Always UTC so server and client render identical text. */
const LOCALE: Record<string, string> = { en: "en-GB", sw: "sw-KE" };

export function formatDateTime(iso: string, lang: string): string {
  return new Intl.DateTimeFormat(LOCALE[lang] ?? "en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(iso)) + " UTC";
}

export function formatDate(iso: string, lang: string): string {
  return new Intl.DateTimeFormat(LOCALE[lang] ?? "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function formatPi(amount: number, lang: string): string {
  return `${new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", { maximumFractionDigits: 2 }).format(amount)} π`;
}

export const COUNTRY_NAMES: Record<string, string> = {
  KE: "Kenya",
  UG: "Uganda",
  TZ: "Tanzania",
  RW: "Rwanda",
  NG: "Nigeria",
  GH: "Ghana",
};

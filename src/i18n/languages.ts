import type { LanguageCode } from "@/domain/types";

export interface LanguageInfo {
  code: LanguageCode;
  nativeName: string;
  dir: "ltr" | "rtl";
  /** "available" = full UI translation shipped. "planned" = architecture ready, strings not yet written. */
  status: "available" | "planned";
}

export const LANGUAGES: LanguageInfo[] = [
  { code: "en", nativeName: "English", dir: "ltr", status: "available" },
  { code: "sw", nativeName: "Kiswahili", dir: "ltr", status: "available" },
  { code: "fr", nativeName: "Français", dir: "ltr", status: "planned" },
  { code: "ar", nativeName: "العربية", dir: "rtl", status: "planned" },
  { code: "es", nativeName: "Español", dir: "ltr", status: "planned" },
  { code: "pt", nativeName: "Português", dir: "ltr", status: "planned" },
  { code: "hi", nativeName: "हिन्दी", dir: "ltr", status: "planned" },
];

export const DEFAULT_LANGUAGE: LanguageCode = "en";

export function isAvailableLanguage(code: string | null | undefined): code is LanguageCode {
  return LANGUAGES.some((l) => l.code === code && l.status === "available");
}

export function languageDir(code: string): "ltr" | "rtl" {
  return LANGUAGES.find((l) => l.code === code)?.dir ?? "ltr";
}

/** Cookie (not localStorage) so the server renders the chosen language and hydration matches. */
export const LANGUAGE_COOKIE = "proofwork_lang";

export function readLanguageCookie(cookieHeader: string | null | undefined): LanguageCode {
  const match = (cookieHeader ?? "").match(new RegExp(`(?:^|;\\s*)${LANGUAGE_COOKIE}=([^;]+)`));
  const value = match?.[1] ? decodeURIComponent(match[1]) : null;
  return isAvailableLanguage(value) ? value : DEFAULT_LANGUAGE;
}

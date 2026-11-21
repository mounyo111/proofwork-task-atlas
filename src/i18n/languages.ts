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
export const LANGUAGE_STORAGE_KEY = "proofwork.language";

export function isAvailableLanguage(code: string | null | undefined): code is LanguageCode {
  return LANGUAGES.some((l) => l.code === code && l.status === "available");
}

export function languageDir(code: string): "ltr" | "rtl" {
  return LANGUAGES.find((l) => l.code === code)?.dir ?? "ltr";
}

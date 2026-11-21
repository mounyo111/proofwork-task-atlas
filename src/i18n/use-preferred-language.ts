import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";

import type { LanguageCode } from "@/domain/types";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  isAvailableLanguage,
  languageDir,
} from "./languages";

function applyDocumentLanguage(code: string) {
  document.documentElement.lang = code;
  document.documentElement.dir = languageDir(code);
}

/** Call once at the app root: restores the stored language after hydration. */
export function useRestoreLanguage() {
  const { i18n } = useTranslation();
  useEffect(() => {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const code = isAvailableLanguage(stored) ? stored : DEFAULT_LANGUAGE;
    if (i18n.language !== code) void i18n.changeLanguage(code);
    applyDocumentLanguage(code);
  }, [i18n]);
}

/** Current language plus a setter that persists the preference (moves to the user profile once auth exists). */
export function usePreferredLanguage() {
  const { i18n } = useTranslation();
  const setLanguage = useCallback(
    (code: LanguageCode) => {
      if (!isAvailableLanguage(code)) return;
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
      void i18n.changeLanguage(code);
      applyDocumentLanguage(code);
    },
    [i18n],
  );
  return { language: (i18n.language || DEFAULT_LANGUAGE) as LanguageCode, setLanguage };
}

import { useRouter } from "@tanstack/react-router";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";

import type { LanguageCode } from "@/domain/types";
import { DEFAULT_LANGUAGE, LANGUAGE_COOKIE, isAvailableLanguage, languageDir } from "./languages";

/**
 * Current language plus a setter that persists the preference in a cookie
 * (moves to the user profile once sign-in exists). Uses the per-request i18n
 * instance provided in src/routes/__root.tsx.
 */
export function usePreferredLanguage() {
  const { i18n } = useTranslation();
  const router = useRouter({ warn: false });
  const setLanguage = useCallback(
    (code: LanguageCode) => {
      if (!isAvailableLanguage(code)) return;
      document.cookie = `${LANGUAGE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
      document.documentElement.lang = code;
      document.documentElement.dir = languageDir(code);
      void i18n.changeLanguage(code);
      // Re-read the cookie in the root route so page titles and the page's language tag follow.
      void router?.invalidate();
    },
    [i18n, router],
  );
  return { language: (i18n.language || DEFAULT_LANGUAGE) as LanguageCode, setLanguage };
}

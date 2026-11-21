/**
 * ProofWork Lingua — interface i18n.
 * SSR always renders the default language; the stored preference is applied after hydration
 * (see usePreferredLanguage) to avoid hydration mismatches.
 */
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en";
import sw from "./locales/sw";
import { DEFAULT_LANGUAGE } from "./languages";

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: { en: { translation: en }, sw: { translation: sw } },
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: ["en", "sw"],
    interpolation: { escapeValue: false },
    initAsync: false,
    returnNull: false,
  });
}

export default i18n;

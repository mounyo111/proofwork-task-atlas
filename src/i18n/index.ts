/**
 * ProofWork Lingua — interface i18n.
 * The base instance is initialised synchronously (resources are bundled, no network), so it is
 * ready before anything renders. Pages never use it directly: the root route calls
 * createRequestI18n() with the language from the cookie (see initial-language.ts), so the server
 * and browser render the same language and server requests never share a language setting.
 */
import i18n, { type i18n as I18nInstance } from "i18next";
import { initReactI18next } from "react-i18next";

import type { LanguageCode } from "@/domain/types";
import en from "./locales/en";
import sw from "./locales/sw";
import operationalEn from "./locales/operational/en";
import operationalSw from "./locales/operational/sw";
import { DEFAULT_LANGUAGE } from "./languages";

const resources = { en: { translation: { ...en, operational: operationalEn } }, sw: { translation: { ...sw, operational: operationalSw } } };

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources,
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: ["en", "sw"],
    interpolation: { escapeValue: false },
    initAsync: false,
    returnNull: false,
  });
} else {
  // Hot reload during development re-runs this file on an already-initialised instance:
  // refresh the text so edits to the locale files show up without a server restart.
  for (const [lng, bundle] of Object.entries(resources)) {
    i18n.addResourceBundle(lng, "translation", bundle.translation, true, true);
  }
}

/** A ready-to-use instance already set to `language` — no async step, so the first render is correct. */
export function createRequestI18n(language: LanguageCode): I18nInstance {
  return i18n.cloneInstance({ lng: language, initAsync: false });
}

export default i18n;

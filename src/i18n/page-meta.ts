import i18n from "@/i18n";
import type { LanguageCode } from "@/domain/types";
import type en from "./locales/en";

export type PageMetaKey = keyof (typeof en)["meta"];

/**
 * Browser-tab title and description in the visitor's language. Uses a fixed-language
 * translator, so it never changes the shared instance's language (safe on the server).
 */
export function pageMeta(language: LanguageCode | undefined, page: PageMetaKey) {
  const t = i18n.getFixedT(language ?? "en");
  const title = t(`meta.${page}.title`);
  const description = t(`meta.${page}.description`);
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

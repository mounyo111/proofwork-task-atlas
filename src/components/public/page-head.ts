import type { LanguageCode } from "@/domain/types";
import { pageMeta } from "@/i18n/page-meta";
import { publicPages, type PublicPage } from "./page-data";
import type { PageMetaKey } from "@/i18n/page-meta";

export function informationPageHead(language: LanguageCode | undefined, page: PageMetaKey, path: string, preview = false) {
  return {
    meta: [
      ...pageMeta(language, page),
      { property: "og:url", content: path },
      { property: "og:locale", content: language === "sw" ? "sw_KE" : "en_US" },
      { name: "robots", content: preview ? "noindex,follow" : "index,follow" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}

export function publicPageHead(language: LanguageCode | undefined, page: PublicPage) {
  const details = publicPages[page];
  return {
    meta: [
      ...pageMeta(language, page),
      { property: "og:url", content: details.path },
      { property: "og:image", content: details.share },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:locale", content: language === "sw" ? "sw_KE" : "en_US" },
      { name: "twitter:image", content: details.share },
      { name: "robots", content: "index,follow" },
    ],
    // No production address has been assigned. Self-referencing paths remain valid
    // on the first published host; do not guess a domain or canonicalise to preview.
    links: [{ rel: "canonical", href: details.path }],
  };
}

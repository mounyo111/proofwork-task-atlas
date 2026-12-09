import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { publicPageHead } from "@/components/public/page-head";
import { WORKSPACE_NAV } from "@/config/navigation";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  for (const group of Object.values(WORKSPACE_NAV).flat()) {
    for (const item of group.items) {
      it(`preserves a destination for ${item.to}`, () => {
        const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
        expect(router.matchRoutes(item.to).at(-1)?.pathname.replace(/\/$/, "")).toBe(item.to);
      });
    }
  }
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  const publicRoutes = [
    ["product", "/product"],
    ["how", "/how-it-works"],
    ["businesses", "/businesses"],
    ["pioneers", "/pioneers"],
  ] as const;

  for (const [page, path] of publicRoutes) {
    it(`preserves the public ${path} address`, () => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
    });

    it(`keeps ${path} metadata page-specific in both languages`, () => {
      const english = publicPageHead("en", page);
      const kiswahili = publicPageHead("sw", page);
      expect(english.links).toEqual([{ rel: "canonical", href: path }]);
      expect(kiswahili.links).toEqual(english.links);
      expect(english.meta.find(m => "property" in m && m.property === "og:url")?.content).toBe(path);
      expect(kiswahili.meta.find(m => "property" in m && m.property === "og:locale")?.content).toBe("sw_KE");
      expect(english.meta.find(m => "title" in m)?.title).not.toBe(kiswahili.meta.find(m => "title" in m)?.title);
      for (const head of [english, kiswahili]) {
        const image = head.meta.find(m => "property" in m && m.property === "og:image")?.content;
        expect(image).toMatch(/^https:\/\//);
        expect(head.meta.find(m => "name" in m && m.name === "twitter:image")?.content).toBe(image);
      }
    });
  }
});

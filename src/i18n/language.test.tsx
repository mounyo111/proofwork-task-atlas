import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { act, cleanup, render, screen } from "@testing-library/react";
import i18next from "i18next";
import { I18nextProvider, useTranslation } from "react-i18next";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import i18n, { createRequestI18n } from "@/i18n";
import { getInitialLanguage } from "@/i18n/initial-language";
import { LANGUAGE_COOKIE, readLanguageCookie } from "@/i18n/languages";
import { usePreferredLanguage } from "@/i18n/use-preferred-language";
import { routeTree } from "@/routeTree.gen";

// Outside the Start compiler, getInitialLanguage runs its server branch; feed it the browser
// cookie so a test "request" carries exactly what the browser stored.
vi.mock("@tanstack/react-start/server", () => ({
  getRequestHeader: (name: string) => (name === "cookie" ? document.cookie : undefined),
}));

const EN_TITLE = "Requester overview";
const SW_TITLE = "Muhtasari wa mwombaji";

function clearCookie() {
  document.cookie = `${LANGUAGE_COOKIE}=; path=/; max-age=0`;
}

/** Records every title it ever renders, so a flash of the wrong language is caught. */
function Title({ seen }: { seen: string[] }) {
  const { t } = useTranslation();
  const text = t("requester.overviewTitle");
  seen.push(text);
  return <h1>{text}</h1>;
}

function Switcher() {
  const { setLanguage } = usePreferredLanguage();
  return (
    <>
      <button onClick={() => setLanguage("sw")}>sw</button>
      <button onClick={() => setLanguage("en")}>en</button>
    </>
  );
}

beforeEach(clearCookie);
afterEach(() => {
  cleanup();
  clearCookie();
});

describe("language system", () => {
  it("1. initialises synchronously with English and Kiswahili before anything renders", () => {
    expect(i18n.isInitialized).toBe(true);
    expect(i18n.hasResourceBundle("en", "translation")).toBe(true);
    expect(i18n.hasResourceBundle("sw", "translation")).toBe(true);
    expect(typeof i18n.changeLanguage).toBe("function");
  });

  it("2. defaults to English when no language has been saved", () => {
    expect(readLanguageCookie(undefined)).toBe("en");
    expect(getInitialLanguage()).toBe("en");
    expect(readLanguageCookie(`${LANGUAGE_COOKIE}=fr`)).toBe("en"); // planned, not available yet
  });

  it("3. restores a saved Kiswahili preference on the very first render", () => {
    document.cookie = `${LANGUAGE_COOKIE}=sw; path=/`;
    const seen: string[] = [];
    render(
      <I18nextProvider i18n={createRequestI18n(getInitialLanguage())}>
        <Title seen={seen} />
      </I18nextProvider>,
    );
    expect(screen.getByRole("heading")).toHaveTextContent(SW_TITLE);
    expect(seen).not.toContain(EN_TITLE);
  });

  it("4. restores a saved English preference", () => {
    document.cookie = `${LANGUAGE_COOKIE}=en; path=/`;
    const seen: string[] = [];
    render(
      <I18nextProvider i18n={createRequestI18n(getInitialLanguage())}>
        <Title seen={seen} />
      </I18nextProvider>,
    );
    expect(screen.getByRole("heading")).toHaveTextContent(EN_TITLE);
    expect(seen).not.toContain(SW_TITLE);
  });

  it("5. switching language updates the screen immediately and keeps what the user typed", () => {
    render(
      <I18nextProvider i18n={createRequestI18n("en")}>
        <Title seen={[]} />
        <input aria-label="draft" defaultValue="" />
        <Switcher />
      </I18nextProvider>,
    );
    const input = screen.getByLabelText("draft") as HTMLInputElement;
    input.value = "Photograph the shop front";
    act(() => screen.getByText("sw").click());
    expect(screen.getByRole("heading")).toHaveTextContent(SW_TITLE);
    expect(document.documentElement.lang).toBe("sw");
    expect((screen.getByLabelText("draft") as HTMLInputElement).value).toBe("Photograph the shop front");
  });

  it("6. a saved choice survives a reload with no English flash", () => {
    render(
      <I18nextProvider i18n={createRequestI18n("en")}>
        <Switcher />
      </I18nextProvider>,
    );
    act(() => screen.getByText("sw").click());
    cleanup(); // the "reload": everything in memory is gone, only the cookie remains

    const seen: string[] = [];
    render(
      <I18nextProvider i18n={createRequestI18n(getInitialLanguage())}>
        <Title seen={seen} />
      </I18nextProvider>,
    );
    expect(screen.getByRole("heading")).toHaveTextContent(SW_TITLE);
    expect(seen.every((s) => s === SW_TITLE)).toBe(true);
  });

  it("7. the language stays the same while moving between pages", async () => {
    document.cookie = `${LANGUAGE_COOKIE}=sw; path=/`;
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: ["/product"] }),
    });
    await router.load();
    const rootLanguage = () => (router.state.matches[0]?.context as { language?: string }).language;
    expect(rootLanguage()).toBe("sw");
    for (const to of ["/businesses", "/requester", "/pioneer", "/admin"] as const) {
      await router.navigate({ to });
      expect(rootLanguage()).toBe("sw");
    }
  });

  it("8. a phrase missing in Kiswahili falls back to English instead of breaking", () => {
    const inst = i18next.createInstance();
    void inst.init({
      ...i18n.options,
      resources: { en: { translation: { only: "English only" } }, sw: { translation: {} } },
      lng: "sw",
    });
    expect(inst.t("only" as never)).toBe("English only");
  });

  it("9. pages still render when no translations are loaded at all", () => {
    const empty = i18next.createInstance();
    void empty.init({ resources: {}, lng: "sw", initAsync: false });
    render(
      <I18nextProvider i18n={empty}>
        <Title seen={[]} />
      </I18nextProvider>,
    );
    expect(screen.getByRole("heading")).toHaveTextContent("requester.overviewTitle");
  });

  it("10. language setup cannot be dropped from the published build", () => {
    // Root cause of the earlier blank screen: package.json declares sideEffects:false, so an
    // import used only for its side effects (import "@/i18n") is removed when publishing.
    const srcDir = path.resolve(__dirname, "..");
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const full = path.join(dir, name);
        if (statSync(full).isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(name)) files.push(full);
      }
    };
    walk(srcDir);
    const sideEffectOnly = /^\s*import\s+["'](@\/i18n|(\.\.?\/)+i18n)(\/index)?["']/m;
    expect(files.filter((f) => sideEffectOnly.test(readFileSync(f, "utf8")))).toEqual([]);

    const root = readFileSync(path.join(srcDir, "routes", "__root.tsx"), "utf8");
    expect(root).toMatch(/import\s*\{\s*createRequestI18n\s*\}\s*from\s*["']\.\.\/i18n["']/);
    expect(root).toMatch(/<I18nextProvider i18n=\{i18nInstance\}>/);
  });
});

describe("chosen language reaches every screen", () => {
  it("every status, category, reason and type has wording in English and Kiswahili", async () => {
    const D = await import("@/domain/types");
    const en = (await import("@/i18n/locales/en")).default as Record<string, unknown>;
    const sw = (await import("@/i18n/locales/sw")).default as Record<string, unknown>;
    const groups: [readonly string[], string][] = [
      [D.TASK_STATUSES, "taskStatus"],
      [D.PAYMENT_STATUSES, "paymentStatus"],
      [D.EVIDENCE_TYPES, "evidenceType"],
      [D.LOCATION_VERIFICATION_POLICIES, "verificationPolicy"],
      [D.TASK_CATEGORIES, "category"],
      [D.INELIGIBILITY_REASONS, "eligibility.reason"],
      [D.EXECUTION_MODES, "executionMode"],
      [D.REQUESTER_TYPES, "requesterType"],
    ];
    const get = (o: unknown, key: string) =>
      key.split(".").reduce<unknown>((a, p) => (a as Record<string, unknown> | undefined)?.[p], o);
    const missing: string[] = [];
    for (const [values, group] of groups) {
      for (const [name, locale] of [["en", en], ["sw", sw]] as const) {
        for (const v of values) if (typeof get(locale, `${group}.${v}`) !== "string") missing.push(`${name}:${group}.${v}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("browser-tab titles follow the saved language", async () => {
    const { pageMeta } = await import("@/i18n/page-meta");
    expect(pageMeta("sw", "admin")[0]).toEqual({ title: "Msimamizi — ProofWork" });
    expect(pageMeta("en", "admin")[0]).toEqual({ title: "Admin — ProofWork" });
    expect(i18n.language).toBe("en"); // the shared instance is never switched
  });

  it("the last-resort error page uses the saved language", async () => {
    const { renderErrorPage } = await import("@/lib/error-page");
    const swPage = renderErrorPage(`${LANGUAGE_COOKIE}=sw`);
    expect(swPage).toContain('<html lang="sw">');
    expect(swPage).toContain("Ukurasa huu haukupakia");
    expect(renderErrorPage(null)).toContain("This page didn't load");
  });
});

import { createFileRoute, Link } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { useTranslation } from "react-i18next";

import { AgentCode } from "@/components/landing/Landing";
import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";
import { informationPageHead } from "@/components/public/page-head";

export const Route = createFileRoute("/ai-agents")({
  head: ({ match }) => informationPageHead(match.context.language, "aiAgents", "/ai-agents", false),
  component: Page,
});

const SECTIONS = ["what", "why", "structured", "geo", "evidence"] as const;

function Page() {
  const { t } = useTranslation();
  return (
    <PublicLayout>
      <PublicPageHero eyebrow={t("landing.agents.eyebrow")} title={t("landing.agents.title")} body={t("landing.agents.body")} />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div role="note" className="flex gap-3 rounded-lg border border-warning/30 bg-warning-soft p-4 text-sm">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">{t("agentsPage.statusTitle")}</p>
            <p className="mt-1">{t("agentsPage.statusBody")}</p>
          </div>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {SECTIONS.map((k) => (
            <section key={k}>
              <h2 className="text-xl font-semibold">{t(`agentsPage.${k}Title`)}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t(`agentsPage.${k}Body`)}</p>
            </section>
          ))}
        </div>
        <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="text-xl font-semibold">{t("agentsPage.apiTitle")}</h2>
            <ol className="mt-4 space-y-3">
              {(["create", "track", "receive"] as const).map((k, i) => (
                <li key={k} className="flex gap-3 text-sm">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-soft font-mono text-xs text-teal-strong">{i + 1}</span>
                  {t(`agentsPage.apiSteps.${k}`)}
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 rounded-xl bg-navy p-1"><AgentCode /></div>
        </section>
        <Link to="/" className="mt-12 inline-block text-sm font-medium text-teal-strong hover:underline">{t("agentsPage.backHome")}</Link>
      </div>
    </PublicLayout>
  );
}

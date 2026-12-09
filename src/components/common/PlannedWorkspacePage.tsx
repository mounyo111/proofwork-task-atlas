import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { SampleDataNotice } from "./SampleDataNotice";
import type { NavKey, Workspace } from "@/config/navigation";
import type { LanguageCode } from "@/domain/types";
import en from "@/i18n/locales/en";
import sw from "@/i18n/locales/sw";
import operationalEn from "@/i18n/locales/operational/en";
import operationalSw from "@/i18n/locales/operational/sw";

export function workspacePreviewHead(language: LanguageCode | undefined, workspace: Workspace, section: NavKey, path: string) {
  const messages = language === "sw" ? sw : en;
  const title = `${messages.nav[section]} — ${messages.nav[workspace]} — ProofWork`;
  const description = (language === "sw" ? operationalSw : operationalEn).description;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex,follow" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}

export function PlannedWorkspacePage({ section, workspace }: { section: NavKey; workspace: Workspace }) {
  const { t } = useTranslation();
  return <section className="space-y-6">
    <div>
      <p className="text-sm font-medium text-teal-strong">{t("common.plannedStage")}</p>
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{t(`nav.${section}`)}</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{t("pages.common.previewBody")}</p>
    </div>
    <SampleDataNotice />
    <Button asChild variant="outline"><Link to={workspace === "requester" ? "/requester" : workspace === "pioneer" ? "/pioneer" : "/admin"}>{t("nav.overview")}</Link></Button>
  </section>;
}
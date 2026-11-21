import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PageHeader } from "@/components/common/PageHeader";
import { SampleDataNotice } from "@/components/common/SampleDataNotice";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

export const Route = createFileRoute("/pioneer")({
  head: () => ({
    meta: [
      { title: "Pioneer — ProofWork" },
      { name: "description", content: "ProofWork Pioneer workspace (foundation preview)." },
      { property: "og:title", content: "Pioneer — ProofWork" },
      { property: "og:description", content: "ProofWork Pioneer workspace (foundation preview)." },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <WorkspaceShell workspace="pioneer">
      <div className="space-y-6">
        <PageHeader title={t("pioneer.discoverTitle")} description={t("pioneer.overviewBody")} />
        <SampleDataNotice />
      </div>
    </WorkspaceShell>
  );
}

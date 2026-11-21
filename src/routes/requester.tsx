import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PageHeader } from "@/components/common/PageHeader";
import { SampleDataNotice } from "@/components/common/SampleDataNotice";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

export const Route = createFileRoute("/requester")({
  head: () => ({
    meta: [
      { title: "Requester — ProofWork" },
      { name: "description", content: "ProofWork Requester workspace (foundation preview)." },
      { property: "og:title", content: "Requester — ProofWork" },
      { property: "og:description", content: "ProofWork Requester workspace (foundation preview)." },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <WorkspaceShell workspace="requester">
      <div className="space-y-6">
        <PageHeader title={t("requester.overviewTitle")} description={t("requester.overviewBody")} />
        <SampleDataNotice />
      </div>
    </WorkspaceShell>
  );
}

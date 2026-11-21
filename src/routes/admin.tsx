import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PageHeader } from "@/components/common/PageHeader";
import { SampleDataNotice } from "@/components/common/SampleDataNotice";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — ProofWork" },
      { name: "description", content: "ProofWork Admin workspace (foundation preview)." },
      { property: "og:title", content: "Admin — ProofWork" },
      { property: "og:description", content: "ProofWork Admin workspace (foundation preview)." },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <WorkspaceShell workspace="admin">
      <div className="space-y-6">
        <PageHeader title={t("admin.overviewTitle")} description={t("admin.overviewBody")} />
        <SampleDataNotice />
      </div>
    </WorkspaceShell>
  );
}

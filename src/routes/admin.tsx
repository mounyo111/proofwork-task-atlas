import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { pageMeta } from "@/i18n/page-meta";
import { PageHeader } from "@/components/common/PageHeader";
import { SampleDataNotice } from "@/components/common/SampleDataNotice";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

export const Route = createFileRoute("/admin")({
  head: ({ match }) => ({ meta: pageMeta(match.context.language, "admin") }),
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

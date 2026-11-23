import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { pageMeta } from "@/i18n/page-meta";
import { PageHeader } from "@/components/common/PageHeader";
import { SampleDataNotice } from "@/components/common/SampleDataNotice";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

export const Route = createFileRoute("/pioneer")({
  head: ({ match }) => ({ meta: pageMeta(match.context.language, "pioneer") }),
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

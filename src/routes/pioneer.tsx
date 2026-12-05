import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { informationPageHead } from "@/components/public/page-head";
import { PageHeader } from "@/components/common/PageHeader";
import { SampleDataNotice } from "@/components/common/SampleDataNotice";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

export const Route = createFileRoute("/pioneer")({
  head: ({ match }) => informationPageHead(match.context.language, "pioneer", "/pioneer", true),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  const location = useLocation();
  return (
    <WorkspaceShell workspace="pioneer">
      {location.pathname === "/pioneer" ? <div className="space-y-6">
        <PageHeader title={t("pioneer.discoverTitle")} description={t("pioneer.overviewBody")} />
        <SampleDataNotice />
      </div> : <Outlet />}
    </WorkspaceShell>
  );
}

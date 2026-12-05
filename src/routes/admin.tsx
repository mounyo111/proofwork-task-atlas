import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { informationPageHead } from "@/components/public/page-head";
import { PageHeader } from "@/components/common/PageHeader";
import { SampleDataNotice } from "@/components/common/SampleDataNotice";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

export const Route = createFileRoute("/admin")({
  head: ({ match }) => informationPageHead(match.context.language, "admin", "/admin", true),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  const location = useLocation();
  return (
    <WorkspaceShell workspace="admin">
      {location.pathname === "/admin" ? <div className="space-y-6">
        <PageHeader title={t("admin.overviewTitle")} description={t("admin.overviewBody")} />
        <SampleDataNotice />
      </div> : <Outlet />}
    </WorkspaceShell>
  );
}

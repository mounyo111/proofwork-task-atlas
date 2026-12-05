import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { informationPageHead } from "@/components/public/page-head";
import { PageHeader } from "@/components/common/PageHeader";
import { SampleDataNotice } from "@/components/common/SampleDataNotice";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

export const Route = createFileRoute("/requester")({
  head: ({ match }) => informationPageHead(match.context.language, "requester", "/requester", true),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  const location = useLocation();
  return (
    <WorkspaceShell workspace="requester">
      {location.pathname === "/requester" ? <div className="space-y-6">
        <PageHeader title={t("requester.overviewTitle")} description={t("requester.overviewBody")} />
        <SampleDataNotice />
      </div> : <Outlet />}
    </WorkspaceShell>
  );
}

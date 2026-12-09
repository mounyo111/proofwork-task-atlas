import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/admin/settings")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "platformSettings", "/admin/settings"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="admin" section="platformSettings" />;
}

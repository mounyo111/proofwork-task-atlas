import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/admin/settings")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "platformSettings", "/admin/settings"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="admin" section="platformSettings" />;
}

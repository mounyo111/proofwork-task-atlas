import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/admin/tasks")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "monitoring", "/admin/tasks"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="admin" section="monitoring" />;
}

import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/admin/disputes")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "disputes", "/admin/disputes"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="admin" section="disputes" />;
}

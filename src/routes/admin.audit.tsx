import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/admin/audit")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "audit", "/admin/audit"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="admin" section="audit" />;
}

import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/admin/users")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "users", "/admin/users"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="admin" section="users" />;
}

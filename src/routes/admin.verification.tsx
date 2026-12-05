import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/admin/verification")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "verificationQueue", "/admin/verification"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="admin" section="verificationQueue" />;
}

import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/admin/evidence")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "evidenceReview", "/admin/evidence"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="admin" section="evidenceReview" />;
}

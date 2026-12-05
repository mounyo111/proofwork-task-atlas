import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/requester/reports")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "reports", "/requester/reports"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="requester" section="reports" />;
}

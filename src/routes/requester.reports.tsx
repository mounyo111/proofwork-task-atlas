import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/requester/reports")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "reports", "/requester/reports"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="requester" section="reports" />;
}

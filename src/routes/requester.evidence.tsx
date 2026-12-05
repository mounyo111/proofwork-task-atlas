import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/requester/evidence")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "evidenceResults", "/requester/evidence"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="requester" section="evidenceResults" />;
}

import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/requester/organisation")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "organisation", "/requester/organisation"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="requester" section="organisation" />;
}

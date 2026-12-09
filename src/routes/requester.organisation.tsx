import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/requester/organisation")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "organisation", "/requester/organisation"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="requester" section="organisation" />;
}

import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/requester/settings")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "account", "/requester/settings"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="requester" section="account" />;
}

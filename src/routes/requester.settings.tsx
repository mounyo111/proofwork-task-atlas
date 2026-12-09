import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/requester/settings")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "account", "/requester/settings"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="requester" section="account" />;
}

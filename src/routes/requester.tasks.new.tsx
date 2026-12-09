import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/requester/tasks/new")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "createTask", "/requester/tasks/new"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="requester" section="createTask" />;
}

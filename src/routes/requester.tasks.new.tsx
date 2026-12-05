import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/requester/tasks/new")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "createTask", "/requester/tasks/new"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="requester" section="createTask" />;
}

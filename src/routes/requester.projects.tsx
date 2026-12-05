import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/requester/projects")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "projects", "/requester/projects"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="requester" section="projects" />;
}

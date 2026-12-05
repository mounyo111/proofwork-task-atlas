import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/pioneer/discover")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "discover", "/pioneer/discover"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="pioneer" section="discover" />;
}

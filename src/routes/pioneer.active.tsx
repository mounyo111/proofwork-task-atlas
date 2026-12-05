import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/pioneer/active")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "activeTasks", "/pioneer/active"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="pioneer" section="activeTasks" />;
}

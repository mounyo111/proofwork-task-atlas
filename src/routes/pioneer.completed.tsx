import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/pioneer/completed")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "completed", "/pioneer/completed"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="pioneer" section="completed" />;
}

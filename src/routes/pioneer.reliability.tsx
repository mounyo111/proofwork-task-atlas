import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/pioneer/reliability")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "reliability", "/pioneer/reliability"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="pioneer" section="reliability" />;
}

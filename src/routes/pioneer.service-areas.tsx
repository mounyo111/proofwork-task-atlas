import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/pioneer/service-areas")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "serviceAreas", "/pioneer/service-areas"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="pioneer" section="serviceAreas" />;
}

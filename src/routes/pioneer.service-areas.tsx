import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/pioneer/service-areas")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "serviceAreas", "/pioneer/service-areas"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="pioneer" section="serviceAreas" />;
}

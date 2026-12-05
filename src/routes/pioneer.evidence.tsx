import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/pioneer/evidence")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "submitEvidence", "/pioneer/evidence"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="pioneer" section="submitEvidence" />;
}

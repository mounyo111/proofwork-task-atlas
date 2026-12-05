import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/pioneer/earnings")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "earnings", "/pioneer/earnings"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="pioneer" section="earnings" />;
}

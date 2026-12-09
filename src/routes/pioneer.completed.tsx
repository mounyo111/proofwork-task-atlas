import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/pioneer/completed")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "completed", "/pioneer/completed"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="pioneer" section="completed" />;
}

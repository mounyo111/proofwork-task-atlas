import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/pioneer/reliability")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "reliability", "/pioneer/reliability"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="pioneer" section="reliability" />;
}

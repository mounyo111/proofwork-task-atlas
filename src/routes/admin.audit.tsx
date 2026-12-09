import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/admin/audit")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "audit", "/admin/audit"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="admin" section="audit" />;
}

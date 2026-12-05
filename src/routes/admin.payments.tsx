import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/admin/payments")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "admin", "payments", "/admin/payments"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="admin" section="payments" />;
}

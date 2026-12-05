import { createFileRoute } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/pioneer/settings")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "accountLanguage", "/pioneer/settings"),
  component: Page,
});

function Page() {
  return <PlannedWorkspacePage workspace="pioneer" section="accountLanguage" />;
}

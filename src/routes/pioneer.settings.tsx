import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";

export const Route = createFileRoute("/pioneer/settings")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "pioneer", "accountLanguage", "/pioneer/settings"),
  component: Page,
});

function Page() {
  return <OperationalPage workspace="pioneer" section="accountLanguage" />;
}

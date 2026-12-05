import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { PlannedWorkspacePage, workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";

export const Route = createFileRoute("/requester/tasks")({
  head: ({ match }) => workspacePreviewHead(match.context.language, "requester", "tasks", "/requester/tasks"),
  component: Page,
});

function Page() {
  const location = useLocation();
  if (location.pathname !== "/requester/tasks") return <Outlet />;
  return <PlannedWorkspacePage workspace="requester" section="tasks" />;
}

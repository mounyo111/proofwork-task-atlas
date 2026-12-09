import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";
export const Route=createFileRoute("/requester/tasks/")({head:({match})=>workspacePreviewHead(match.context.language,"requester","tasks","/requester/tasks"),component:Page});
function Page(){return <OperationalPage workspace="requester" section="tasks"/>;}

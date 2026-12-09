import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";
export const Route=createFileRoute("/requester/")({head:({match})=>workspacePreviewHead(match.context.language,"requester","overview","/requester"),component:Page});
function Page() {return <OperationalPage workspace="requester" section="overview"/>;}

import { createFileRoute } from "@tanstack/react-router";
import { workspacePreviewHead } from "@/components/common/PlannedWorkspacePage";
import { OperationalPage } from "@/components/workspace/OperationalPages";
export const Route=createFileRoute("/pioneer/")({head:({match})=>workspacePreviewHead(match.context.language,"pioneer","overview","/pioneer"),component:Page});
function Page() {return <OperationalPage workspace="pioneer" section="overview"/>;}

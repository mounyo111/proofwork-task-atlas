import { createFileRoute } from '@tanstack/react-router';
import { WorkspaceShell } from '@/components/layout/WorkspaceShell';
import { TaskDetail } from '@/components/workspace/TaskDetail';
import { workspacePreviewHead } from '@/components/common/PlannedWorkspacePage';
export const Route=createFileRoute('/tasks/$taskId')({head:({match,params})=>workspacePreviewHead(match.context.language,'requester','tasks',`/tasks/${params.taskId}`),component:Page});
function Page(){const {taskId}=Route.useParams();return <WorkspaceShell workspace="requester"><TaskDetail key={taskId} taskId={taskId}/></WorkspaceShell>;}

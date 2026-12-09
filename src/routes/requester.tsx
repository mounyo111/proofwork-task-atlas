import { createFileRoute, Outlet } from "@tanstack/react-router";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";
export const Route = createFileRoute("/requester")({ component: Page });
function Page() { return <WorkspaceShell workspace="requester"><Outlet /></WorkspaceShell>; }

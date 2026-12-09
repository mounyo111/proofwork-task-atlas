import { createFileRoute, Outlet } from "@tanstack/react-router";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";
export const Route = createFileRoute("/admin")({ component: Page });
function Page() { return <WorkspaceShell workspace="admin"><Outlet /></WorkspaceShell>; }

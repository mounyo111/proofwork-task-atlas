import { createFileRoute, Outlet } from "@tanstack/react-router";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";
export const Route = createFileRoute("/pioneer")({ component: Page });
function Page() { return <WorkspaceShell workspace="pioneer"><Outlet /></WorkspaceShell>; }

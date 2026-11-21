/**
 * Workspace navigation. Labels are i18n keys under "nav.*".
 * Visibility here is UX only — access will be enforced server-side per role.
 */
import {
  Activity,
  BadgeCheck,
  BarChart3,
  Bot,
  Building2,
  ClipboardCheck,
  ClipboardList,
  Compass,
  FileCheck2,
  FolderKanban,
  Gavel,
  LayoutDashboard,
  ListChecks,
  MapPinned,
  PlusCircle,
  ScrollText,
  Settings,
  ShieldCheck,
  Upload,
  UserCog,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type Workspace = "requester" | "pioneer" | "admin";

export type NavKey =
  | "overview" | "createTask" | "tasks" | "projects" | "evidenceResults" | "reports" | "organisation" | "account"
  | "discover" | "activeTasks" | "submitEvidence" | "completed" | "earnings" | "reliability" | "serviceAreas" | "accountLanguage"
  | "operations" | "monitoring" | "evidenceReview" | "verificationQueue" | "disputes" | "users" | "payments" | "audit" | "platformSettings";

export type GroupKey = "groupWork" | "groupTrust" | "groupAccount" | "groupPlatform";

export interface NavItem {
  key: NavKey;
  to: string;
  icon: LucideIcon;
  exact?: boolean;
}

export interface NavGroup {
  key: GroupKey;
  items: NavItem[];
}

export const WORKSPACE_NAV: Record<Workspace, NavGroup[]> = {
  requester: [
    {
      key: "groupWork",
      items: [
        { key: "overview", to: "/requester", icon: LayoutDashboard, exact: true },
        { key: "createTask", to: "/requester/tasks/new", icon: PlusCircle, exact: true },
        { key: "tasks", to: "/requester/tasks", icon: ClipboardList },
        { key: "projects", to: "/requester/projects", icon: FolderKanban },
        { key: "evidenceResults", to: "/requester/evidence", icon: FileCheck2 },
        { key: "reports", to: "/requester/reports", icon: BarChart3 },
      ],
    },
    {
      key: "groupAccount",
      items: [
        { key: "organisation", to: "/requester/organisation", icon: Building2 },
        { key: "account", to: "/requester/settings", icon: Settings },
      ],
    },
  ],
  pioneer: [
    {
      key: "groupWork",
      items: [
        { key: "overview", to: "/pioneer", icon: LayoutDashboard, exact: true },
        { key: "discover", to: "/pioneer/discover", icon: Compass },
        { key: "activeTasks", to: "/pioneer/active", icon: ListChecks },
        { key: "submitEvidence", to: "/pioneer/evidence", icon: Upload },
        { key: "completed", to: "/pioneer/completed", icon: ClipboardCheck },
      ],
    },
    {
      key: "groupAccount",
      items: [
        { key: "earnings", to: "/pioneer/earnings", icon: Wallet },
        { key: "reliability", to: "/pioneer/reliability", icon: BadgeCheck },
        { key: "serviceAreas", to: "/pioneer/service-areas", icon: MapPinned },
        { key: "accountLanguage", to: "/pioneer/settings", icon: Settings },
      ],
    },
  ],
  admin: [
    {
      key: "groupPlatform",
      items: [
        { key: "operations", to: "/admin", icon: Activity, exact: true },
        { key: "monitoring", to: "/admin/tasks", icon: ClipboardList },
      ],
    },
    {
      key: "groupTrust",
      items: [
        { key: "evidenceReview", to: "/admin/evidence", icon: FileCheck2 },
        { key: "verificationQueue", to: "/admin/verification", icon: Bot },
        { key: "disputes", to: "/admin/disputes", icon: Gavel },
        { key: "payments", to: "/admin/payments", icon: Wallet },
        { key: "audit", to: "/admin/audit", icon: ScrollText },
      ],
    },
    {
      key: "groupAccount",
      items: [
        { key: "users", to: "/admin/users", icon: Users },
        { key: "platformSettings", to: "/admin/settings", icon: UserCog },
      ],
    },
  ],
};

/** Bottom tab bar on mobile — Pioneers mostly work from phones. */
export const PIONEER_MOBILE_TABS: NavKey[] = ["overview", "discover", "activeTasks", "earnings"];

export const WORKSPACE_ICON: Record<Workspace, LucideIcon> = {
  requester: Building2,
  pioneer: Compass,
  admin: ShieldCheck,
};

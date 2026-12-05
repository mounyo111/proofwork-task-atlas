import { Link, type LinkProps } from "@tanstack/react-router";
import { Info, Menu } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { Logo } from "@/components/brand/Logo";
import { SampleBadge } from "@/components/common/StatusBadges";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  PIONEER_MOBILE_TABS,
  WORKSPACE_ICON,
  WORKSPACE_NAV,
  type NavItem,
  type Workspace,
} from "@/config/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

const WORKSPACE_HOME: Record<Workspace, NonNullable<LinkProps["to"]>> = {
  requester: "/requester",
  pioneer: "/pioneer",
  admin: "/admin",
};

function NavLinks({ workspace, onNavigate }: { workspace: Workspace; onNavigate?: () => void }) {
  const { t } = useTranslation();
  return (
    <nav className="space-y-6" aria-label={t("common.workspace")}>
      {WORKSPACE_NAV[workspace].map((group) => (
        <div key={group.key}>
          <p className="eyebrow mb-2 px-3 text-sidebar-foreground/50">{t(`nav.${group.key}`)}</p>
          <ul className="space-y-0.5">
            {group.items.map((item) => (
              <li key={item.key}>
                <SidebarLink item={item} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function SidebarLink({ item, onNavigate }: { item: NavItem; onNavigate?: (() => void) | undefined }) {
  const { t } = useTranslation();
  const Icon = item.icon;
  return (
    <Link
      to={item.to as NonNullable<LinkProps["to"]>}
      onClick={onNavigate}
      activeOptions={{ exact: item.exact ?? false }}
      className="group flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[status=active]:bg-sidebar-accent data-[status=active]:text-sidebar-accent-foreground"
    >
      <Icon className="size-4 shrink-0 opacity-70 group-data-[status=active]:text-sidebar-primary group-data-[status=active]:opacity-100" aria-hidden />
      <span className="truncate">{t(`nav.${item.key}`)}</span>
    </Link>
  );
}

function WorkspaceSwitcher({ current, onNavigate }: { current: Workspace; onNavigate?: (() => void) | undefined }) {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-3 gap-1 rounded-lg bg-sidebar-accent/60 p-1" role="tablist" aria-label={t("common.workspace")}>
      {(Object.keys(WORKSPACE_HOME) as Workspace[]).map((w) => {
        const Icon = WORKSPACE_ICON[w];
        const active = w === current;
        return (
          <Link
            key={w}
            to={WORKSPACE_HOME[w]}
            onClick={onNavigate}
            role="tab"
            aria-selected={active}
            className={cn(
              "flex flex-col items-center gap-1 rounded-md px-1 py-1.5 text-[0.7rem] font-medium transition-colors",
              active ? "bg-sidebar text-sidebar-accent-foreground shadow-card" : "text-sidebar-foreground/70 hover:text-sidebar-accent-foreground",
            )}
          >
            <Icon className={cn("size-3.5", active && "text-sidebar-primary")} aria-hidden />
            {t(`nav.${w}`)}
          </Link>
        );
      })}
    </div>
  );
}

function SidebarBody({ workspace, onNavigate }: { workspace: Workspace; onNavigate?: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="flex h-full flex-col gap-6 bg-sidebar px-3 py-5">
      <Link to="/" className="px-2" onClick={onNavigate}>
        <Logo tone="light" />
      </Link>
      <WorkspaceSwitcher current={workspace} onNavigate={onNavigate} />
      <div className="flex-1 overflow-y-auto">
        <NavLinks workspace={workspace} {...(onNavigate ? { onNavigate } : {})} />
      </div>
      <div className="rounded-lg border border-sidebar-border p-3 text-xs text-sidebar-foreground/80">
        <p className="flex items-center gap-1.5 font-medium text-sidebar-accent-foreground">
          <Info className="size-3.5 text-sidebar-primary" aria-hidden />
          {t("common.previewMode")}
        </p>
        <p className="mt-1 leading-relaxed">{t("common.previewModeHint")}</p>
      </div>
    </div>
  );
}

export function WorkspaceShell({ workspace, children }: { workspace: Workspace; children: ReactNode }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const mobileTabs =
    workspace === "pioneer"
      ? WORKSPACE_NAV.pioneer.flatMap((g) => g.items).filter((i) => PIONEER_MOBILE_TABS.includes(i.key))
      : [];

  return (
    <div className="min-h-screen bg-surface">
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 border-e border-sidebar-border lg:block">
        <SidebarBody workspace={workspace} />
      </aside>

      <div className="lg:ps-64">
        <header className="sticky top-0 z-20 grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b bg-background/90 px-4 backdrop-blur sm:flex sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("common.menu")}>
                <Menu aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 border-sidebar-border bg-sidebar p-0">
              <SheetHeader className="sr-only">
                <SheetTitle>{t("common.menu")}</SheetTitle>
              </SheetHeader>
              <SidebarBody workspace={workspace} onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <Link to="/" className="min-w-0 lg:hidden">
            <Logo />
          </Link>
          </div>
          <div className="ms-auto flex shrink-0 items-center gap-2">
            <div className="hidden sm:block"><SampleBadge /></div>
            <LanguageSwitcher />
            <span className="flex size-8 items-center justify-center rounded-full bg-navy font-mono text-xs font-semibold text-navy-foreground" aria-hidden>
              {workspace === "pioneer" ? "AW" : workspace === "admin" ? "OP" : "SR"}
            </span>
          </div>
        </header>

        <main className={cn("mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8", mobileTabs.length > 0 && "pb-24 lg:pb-8")}>
          {children}
        </main>
      </div>

      {mobileTabs.length > 0 ? (
        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t bg-background lg:hidden" aria-label={t("common.workspace")}>
          {mobileTabs.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.key}
                to={item.to as NonNullable<LinkProps["to"]>}
                activeOptions={{ exact: item.exact ?? false }}
                className="flex flex-col items-center gap-1 py-2.5 text-[0.68rem] font-medium text-muted-foreground data-[status=active]:text-teal-strong"
              >
                <Icon className="size-5" aria-hidden />
                <span className="max-w-full truncate px-1">{t(`nav.${item.key}`)}</span>
              </Link>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}

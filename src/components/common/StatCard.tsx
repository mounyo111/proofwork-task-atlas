import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function StatCard({ label, value, icon: Icon, hint, className }: { label: string; value: string | number; icon?: LucideIcon; hint?: string; className?: string }) {
  return (
    <div className={cn("rounded-xl border bg-card p-4 shadow-card", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        {Icon ? <Icon className="size-4 text-teal-strong" aria-hidden /> : null}
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-foreground">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

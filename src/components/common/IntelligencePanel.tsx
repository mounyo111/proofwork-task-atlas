import { BrainCircuit, FileSearch, MapPinned, ShieldAlert, FileBarChart } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  { key: "task", icon: BrainCircuit },
  { key: "geo", icon: MapPinned },
  { key: "evidence", icon: FileSearch },
  { key: "risk", icon: ShieldAlert },
  { key: "result", icon: FileBarChart },
] as const;

/** Honest status of the five planned AI capabilities. None are implemented in stage 1. */
export function IntelligencePanel({ className, compact }: { className?: string; compact?: boolean }) {
  const { t } = useTranslation();
  return (
    <section className={cn("rounded-xl border bg-card shadow-card", className)}>
      <header className="border-b px-4 py-3">
        <h2 className="text-sm font-semibold">{t("intelligence.title")}</h2>
        {!compact ? <p className="mt-1 text-xs text-muted-foreground">{t("intelligence.subtitle")}</p> : null}
      </header>
      <ul className="divide-y">
        {CAPABILITIES.map(({ key, icon: Icon }) => (
          <li key={key} className="flex items-start gap-3 px-4 py-3">
            <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{t(`intelligence.${key}.name`)}</p>
              {!compact ? <p className="text-xs text-muted-foreground">{t(`intelligence.${key}.body`)}</p> : null}
            </div>
            <Badge variant="neutral">{t("intelligence.statusPlanned")}</Badge>
          </li>
        ))}
      </ul>
      <p className="border-t bg-surface px-4 py-2.5 text-xs text-muted-foreground">{t("intelligence.guardrail")}</p>
    </section>
  );
}

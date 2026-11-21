import { FlaskConical } from "lucide-react";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";

export function SampleDataNotice({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <div role="note" className={cn("flex items-start gap-2.5 rounded-lg border border-warning/30 bg-warning-soft px-3.5 py-2.5 text-sm text-foreground", className)}>
      <FlaskConical className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
      <p>
        <span className="font-semibold">{t("common.sampleData")}.</span> {t("common.sampleDataNotice")}
      </p>
    </div>
  );
}

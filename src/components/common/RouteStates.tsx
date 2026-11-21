import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { SearchX, TriangleAlert } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function RouteError({ error }: ErrorComponentProps) {
  const { t } = useTranslation();
  const router = useRouter();
  console.error(error);
  return (
    <div role="alert" className="flex flex-col items-center rounded-xl border bg-card px-6 py-12 text-center shadow-card">
      <TriangleAlert className="size-6 text-danger" aria-hidden />
      <p className="mt-3 font-semibold">{t("common.errorTitle")}</p>
      <p className="mt-1 text-sm text-muted-foreground">{t("common.errorBody")}</p>
      <Button className="mt-4" size="sm" onClick={() => router.invalidate()}>
        {t("common.retry")}
      </Button>
    </div>
  );
}

export function RouteNotFound() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center rounded-xl border bg-card px-6 py-12 text-center shadow-card">
      <SearchX className="size-6 text-muted-foreground" aria-hidden />
      <p className="mt-3 font-semibold">{t("common.notFoundTitle")}</p>
      <p className="mt-1 text-sm text-muted-foreground">{t("common.notFoundBody")}</p>
      <Button asChild variant="outline" size="sm" className="mt-4">
        <Link to="/">{t("common.back")}</Link>
      </Button>
    </div>
  );
}

export function RoutePending() {
  return (
    <div className="space-y-4" aria-busy>
      <Skeleton className="h-8 w-64" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}

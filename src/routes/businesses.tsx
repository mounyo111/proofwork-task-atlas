import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { pageMeta } from "@/i18n/page-meta";
import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/businesses")({
  head: ({ match }) => ({ meta: pageMeta(match.context.language, "businesses") }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <PublicLayout>
      <PublicPageHero title={t("businesses.title")} body={t("businesses.body")} />
    </PublicLayout>
  );
}

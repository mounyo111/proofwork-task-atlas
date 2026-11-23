import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { pageMeta } from "@/i18n/page-meta";
import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/privacy")({
  head: ({ match }) => ({ meta: pageMeta(match.context.language, "privacy") }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <PublicLayout>
      <PublicPageHero title={t("legal.privacyTitle")} body={t("legal.placeholder")} />
    </PublicLayout>
  );
}

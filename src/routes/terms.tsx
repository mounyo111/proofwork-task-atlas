import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { informationPageHead } from "@/components/public/page-head";
import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/terms")({
  head: ({ match }) => informationPageHead(match.context.language, "terms", "/terms", true),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <PublicLayout>
      <PublicPageHero title={t("legal.termsTitle")} body={t("legal.placeholder")} />
    </PublicLayout>
  );
}

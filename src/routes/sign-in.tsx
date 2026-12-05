import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { informationPageHead } from "@/components/public/page-head";
import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/sign-in")({
  head: ({ match }) => informationPageHead(match.context.language, "signIn", "/sign-in", true),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <PublicLayout>
      <PublicPageHero title={t("signIn.title")} body={t("signIn.piUnavailable")} />
    </PublicLayout>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms — ProofWork" },
      { name: "description", content: "ProofWork terms of service placeholder." },
      { property: "og:title", content: "Terms — ProofWork" },
      { property: "og:description", content: "ProofWork terms of service placeholder." },
    ],
  }),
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

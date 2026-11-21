import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/pioneers")({
  head: () => ({
    meta: [
      { title: "For Pioneers — ProofWork" },
      { name: "description", content: "Discover eligible tasks near you, in your language." },
      { property: "og:title", content: "For Pioneers — ProofWork" },
      { property: "og:description", content: "Discover eligible tasks near you, in your language." },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <PublicLayout>
      <PublicPageHero title={t("pioneers.title")} body={t("pioneers.body")} />
    </PublicLayout>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Product — ProofWork" },
      { name: "description", content: "The seven pillars of the ProofWork human execution platform." },
      { property: "og:title", content: "Product — ProofWork" },
      { property: "og:description", content: "The seven pillars of the ProofWork human execution platform." },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <PublicLayout>
      <PublicPageHero title={t("product.title")} body={t("product.body")} />
    </PublicLayout>
  );
}

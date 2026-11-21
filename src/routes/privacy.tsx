import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — ProofWork" },
      { name: "description", content: "ProofWork privacy policy placeholder." },
      { property: "og:title", content: "Privacy — ProofWork" },
      { property: "og:description", content: "ProofWork privacy policy placeholder." },
    ],
  }),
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

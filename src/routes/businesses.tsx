import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/businesses")({
  head: () => ({
    meta: [
      { title: "For businesses — ProofWork" },
      { name: "description", content: "Verified real-world work for businesses, organisations and AI agents." },
      { property: "og:title", content: "For businesses — ProofWork" },
      { property: "og:description", content: "Verified real-world work for businesses, organisations and AI agents." },
    ],
  }),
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

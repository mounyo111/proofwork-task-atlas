import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — ProofWork" },
      { name: "description", content: "From request to verified result: create, structure, match, execute, verify." },
      { property: "og:title", content: "How it works — ProofWork" },
      { property: "og:description", content: "From request to verified result: create, structure, match, execute, verify." },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  return (
    <PublicLayout>
      <PublicPageHero title={t("how.title")} body={t("how.body")} />
    </PublicLayout>
  );
}

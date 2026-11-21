import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: [
      { title: "Sign in — ProofWork" },
      { name: "description", content: "Sign in to ProofWork with Pi Network (coming in a later stage)." },
      { property: "og:title", content: "Sign in — ProofWork" },
      { property: "og:description", content: "Sign in to ProofWork with Pi Network (coming in a later stage)." },
    ],
  }),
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

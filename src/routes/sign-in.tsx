import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

import { informationPageHead } from "@/components/public/page-head";
import { PublicLayout, PublicPageHero } from "@/components/layout/PublicLayout";
import { LinkPiButton, SignInControls, useWorkspaceAuth } from "@/components/workspace/Auth";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/sign-in")({
  head: ({ match }) => informationPageHead(match.context.language, "signIn", "/sign-in", true),
  component: Page,
});

function Page() {
  const { t } = useTranslation();
  const { user } = useWorkspaceAuth();
  return (
    <PublicLayout>
      <PublicPageHero title={t("signIn.title")} body={t("signIn.piUnavailable")} />
      <section className="mx-auto max-w-6xl space-y-5 px-4 py-10 sm:px-6">
        <p className="max-w-2xl text-muted-foreground">{t("operational.termsNote")}</p>
        {user ? <div className="space-y-4"><div className="flex flex-wrap gap-3"><Button asChild><Link to="/requester">{t("nav.requester")}</Link></Button><Button asChild variant="outline"><Link to="/pioneer">{t("nav.pioneer")}</Link></Button></div><p className="text-sm text-muted-foreground">{t("signIn.linkPiNote")}</p><LinkPiButton /></div> : <SignInControls />}
      </section>
    </PublicLayout>
  );
}

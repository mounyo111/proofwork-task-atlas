import { createFileRoute } from "@tanstack/react-router";

import { PublicLayout } from "@/components/layout/PublicLayout";
import { Agents, FinalCta, Geo, Hero, HowSteps, Network, Problem, Trust } from "@/components/landing/Landing";
import { pageMeta } from "@/i18n/page-meta";

export const Route = createFileRoute("/")({
  head: ({ match }) => ({ meta: pageMeta(match.context.language, "home") }),
  component: Index,
});

function Index() {
  return (
    <PublicLayout>
      <Hero />
      <Problem />
      <HowSteps />
      <Network />
      <Agents />
      <Trust />
      <Geo />
      <FinalCta />
    </PublicLayout>
  );
}

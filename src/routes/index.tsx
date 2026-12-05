import { createFileRoute } from "@tanstack/react-router";

import { PublicLayout } from "@/components/layout/PublicLayout";
import { Agents, FinalCta, Geo, Hero, HowSteps, Network, Problem, Trust } from "@/components/landing/Landing";
import { informationPageHead } from "@/components/public/page-head";

export const Route = createFileRoute("/")({
  head: ({ match }) => informationPageHead(match.context.language, "home", "/", false),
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

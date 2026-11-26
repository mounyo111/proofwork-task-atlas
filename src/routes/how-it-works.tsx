import { createFileRoute } from "@tanstack/react-router";
import { HowPage } from "@/components/public/PublicPages";
import { publicPageHead } from "@/components/public/page-head";

export const Route = createFileRoute("/how-it-works")({
  head: ({ match }) => publicPageHead(match.context.language, "how"),
  component: HowPage,
});

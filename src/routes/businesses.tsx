import { createFileRoute } from "@tanstack/react-router";
import { BusinessesPage } from "@/components/public/PublicPages";
import { publicPageHead } from "@/components/public/page-head";

export const Route = createFileRoute("/businesses")({
  head: ({ match }) => publicPageHead(match.context.language, "businesses"),
  component: BusinessesPage,
});

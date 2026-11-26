import { createFileRoute } from "@tanstack/react-router";
import { PioneersPage } from "@/components/public/PublicPages";
import { publicPageHead } from "@/components/public/page-head";

export const Route = createFileRoute("/pioneers")({
  head: ({ match }) => publicPageHead(match.context.language, "pioneers"),
  component: PioneersPage,
});

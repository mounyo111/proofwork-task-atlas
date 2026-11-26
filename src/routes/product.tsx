import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/public/PublicPages";
import { publicPageHead } from "@/components/public/page-head";

export const Route = createFileRoute("/product")({
  head: ({ match }) => publicPageHead(match.context.language, "product"),
  component: ProductPage,
});

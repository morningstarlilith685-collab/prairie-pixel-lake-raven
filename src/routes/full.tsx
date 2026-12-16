import { createFileRoute } from "@tanstack/react-router";
import { Paywall } from "@/components/paywall";

export const Route = createFileRoute("/full")({
  component: Paywall,
  head: () => ({
    meta: [
      { title: "Unwritten — Full game, $5" },
      {
        name: "description",
        content: "The free chapter is one night. The rest of Unwritten: The Painting Trap is $5.00.",
      },
    ],
  }),
});

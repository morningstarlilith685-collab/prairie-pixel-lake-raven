import { createFileRoute } from "@tanstack/react-router";
import { PaintingTrap } from "@/components/painting-trap";
import { FullGate } from "@/components/paywall";

export const Route = createFileRoute("/trap")({
  component: function TrapPage() {
    return (
      <FullGate>
        <PaintingTrap />
      </FullGate>
    );
  },
  head: () => ({
    meta: [
      { title: "Unwritten — The Painting Trap" },
      {
        name: "description",
        content: "Full game. You are the girl in the painting. A witch, a father on the stairs, and five endings.",
      },
    ],
  }),
});

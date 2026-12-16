import { createFileRoute } from "@tanstack/react-router";
import { FalseRoad } from "@/components/false-road";
import { FullGate } from "@/components/paywall";

export const Route = createFileRoute("/road")({
  component: function RoadPage() {
    return (
      <FullGate>
        <FalseRoad />
      </FullGate>
    );
  },
  head: () => ({
    meta: [
      { title: "Unwritten — The False Road" },
      {
        name: "description",
        content: "Full game. A boy, a road that lies, and a painting that remembers what you look at.",
      },
    ],
  }),
});

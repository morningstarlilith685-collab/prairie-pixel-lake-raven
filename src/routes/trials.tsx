import { createFileRoute } from "@tanstack/react-router";
import { SixTrials } from "@/components/six-trials";
import { FullGate } from "@/components/paywall";

export const Route = createFileRoute("/trials")({
  component: function TrialsPage() {
    return (
      <FullGate>
        <SixTrials />
      </FullGate>
    );
  },
  head: () => ({
    meta: [
      { title: "Unwritten — Six Trials" },
      {
        name: "description",
        content: "Full game. The girl escaped. Six rooms stand between her and the door.",
      },
    ],
  }),
});

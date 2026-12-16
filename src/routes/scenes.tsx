import { createFileRoute } from "@tanstack/react-router";
import { SixScenes } from "@/components/six-scenes";
import { FullGate } from "@/components/paywall";

export const Route = createFileRoute("/scenes")({
  component: function ScenesPage() {
    return (
      <FullGate>
        <SixScenes />
      </FullGate>
    );
  },
  head: () => ({
    meta: [
      { title: "Unwritten — Six Scenes" },
      {
        name: "description",
        content: "Six interactive horror scenes in the full game. The girl, the boy, and two children the house has not named.",
      },
    ],
  }),
});

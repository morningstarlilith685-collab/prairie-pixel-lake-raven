import { createFileRoute } from "@tanstack/react-router";
import { EpisodeRun } from "@/components/episode-run";
import { FullGate } from "@/components/paywall";
import { unwrittenHooks } from "@/lib/unwritten-hooks";

export const Route = createFileRoute("/hooks")({
  component: function UnwrittenHooks() {
    return (
      <FullGate>
        <EpisodeRun episodes={unwrittenHooks} storageKey="unwritten-hooks" />
      </FullGate>
    );
  },
  head: () => ({
    meta: [
      { title: "Unwritten — Five Hooks" },
      {
        name: "description",
        content: "Full game. Five supernatural episodes. A girl, a boy, a garden, and a father who must not paint her young again.",
      },
    ],
  }),
});

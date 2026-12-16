import { createFileRoute } from "@tanstack/react-router";
import { NightChapter } from "@/components/night-chapter";

export const Route = createFileRoute("/chapter")({
  component: NightChapter,
  head: () => ({
    meta: [
      { title: "Unwritten — The Night She Got Out" },
      {
        name: "description",
        content:
          "A free gothic horror chapter. A witch who loved him first, a meal he does not remember, and a door that might open. The full game is $5.",
      },
    ],
  }),
});

import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { beats, type Choice } from "@/lib/night";
import { Paywall } from "@/components/paywall";

type Phase = "read" | "look" | "choose" | "echo" | "end";

type Save = {
  index: number;
  phase: Phase;
  notes: { id: string; title: string; body: string }[];
  flags: string[];
  echo: string;
  pay: boolean;
};

const KEY = "unwritten-night";

const empty: Save = { index: 0, phase: "read", notes: [], flags: [], echo: "", pay: false };

function endingCopy(flags: string[]) {
  if (flags.includes("stayed")) {
    return {
      title: "You stayed.",
      body: "The door is open and you do not use it. She will not apologize. He is still at the table, waiting for a daughter small enough to recognize. The plate stays face-down, which is not the same as unknown.",
    };
  }
  if (flags.includes("with-him")) {
    return {
      title: "You brought him out.",
      body: flags.includes("let-him")
        ? "He is in the rain, and he thanked you for letting him finish. The truth is in your mouth. It is not in his. She is still loved, and still not chosen."
        : "He is outside and he does not know what he ate. He keeps asking if you are still little. You do not know which answer keeps him standing.",
    };
  }
  return {
    title: "You got out.",
    body: flags.includes("named")
      ? "You made her give you the reason and not the act. The rain is real. So are the years. He is still in the house with a hand over his mouth."
      : "The street is the same night, or it is years later. You will not know which until someone fails to recognize you. The pot in the kitchen is still warm.",
  };
}

export function NightChapter() {
  const [save, setSave] = useState<Save>(empty);
  const [ready, setReady] = useState(false);
  const [journal, setJournal] = useState(false);
  const [seen, setSeen] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Save;
        if (parsed && typeof parsed.index === "number") setSave({ ...empty, ...parsed });
      } catch {
        /* fresh night */
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(save));
  }, [ready, save]);

  useEffect(() => {
    if (ready) window.scrollTo(0, 0);
  }, [save.index, save.phase, ready]);

  if (!ready) return <main className="min-h-dvh bg-bg" />;
  if (save.pay) return <Paywall onClose={() => setSave((current) => ({ ...current, pay: false }))} />;

  if (save.phase === "end") {
    const end = endingCopy(save.flags);
    return (
      <main className="mx-auto min-h-dvh max-w-2xl px-5 py-10">
        <p className="text-xs tracking-widest text-rose uppercase">End of the free chapter</p>
        <h1 className="font-display mt-3 text-5xl text-fg">{end.title}</h1>
        <p className="mt-6 text-lg leading-relaxed">{end.body}</p>
        <p className="mt-4 text-sm text-muted">
          {save.flags.includes("believed")
            ? "The boy is still running. You believed him. That did not bring the roof closer."
            : "The boy is still on the road. You did not stay long enough for him to be believed."}
        </p>
        <button
          type="button"
          onClick={() => setSave((current) => ({ ...current, pay: true }))}
          className="mt-8 h-12 w-full rounded-card bg-gold font-semibold text-bg"
        >
          Open the rest of the house — $5.00
        </button>
        <button
          type="button"
          onClick={() => setSave(empty)}
          className="mt-3 h-12 w-full rounded-card border border-line text-fg"
        >
          Walk the night again
        </button>
        <Link to="/" className="mt-4 block text-center text-sm text-gold">
          Cover
        </Link>
      </main>
    );
  }

  const beat = beats[save.index];

  function inspect(id: string, title: string, body: string) {
    setSeen(body);
    setSave((current) => {
      if (current.notes.some((note) => note.id === id)) return current;
      return { ...current, notes: [...current.notes, { id, title, body }] };
    });
  }

  function choose(choice: Choice) {
    setSave((current) => ({
      ...current,
      phase: "echo",
      echo: choice.echo,
      flags: current.flags.includes(choice.flag) ? current.flags : [...current.flags, choice.flag],
    }));
  }

  function next() {
    setSeen("");
    setSave((current) => {
      if (current.index >= beats.length - 1) return { ...current, phase: "end", echo: "" };
      return { ...current, index: current.index + 1, phase: "read", echo: "" };
    });
  }

  return (
    <main className="mx-auto min-h-dvh max-w-2xl px-5 py-6 pb-24">
      <div className="flex items-center justify-between gap-3">
        <Link to="/" className="text-xs tracking-widest text-muted uppercase">
          Cover
        </Link>
        <p className="text-xs tracking-widest text-gold uppercase">
          {save.index + 1} / {beats.length}
        </p>
        <button type="button" onClick={() => setJournal((open) => !open)} className="text-xs tracking-widest text-gold uppercase">
          Notes {save.notes.length}
        </button>
      </div>
      <div className="mt-4 flex gap-1">
        {beats.map((item, index) => (
          <div key={item.id} className={`h-1 flex-1 rounded ${index <= save.index ? "bg-gold" : "bg-line"}`} />
        ))}
      </div>

      {journal && (
        <aside className="mt-4 rounded-card border border-line bg-surface p-4">
          <h2 className="text-xs tracking-widest text-gold uppercase">What you kept</h2>
          {save.notes.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Nothing yet. Look before you choose.</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {save.notes.map((note) => (
                <li key={note.id}>
                  <p className="text-sm text-fg">{note.title}</p>
                  <p className="text-sm text-muted">{note.body}</p>
                </li>
              ))}
            </ul>
          )}
        </aside>
      )}

      <img src={beat.art} alt="" className="mt-4 aspect-video w-full rounded-card border border-line object-cover" />
      {save.index === 0 && (
        <figure className="mt-3 overflow-hidden rounded-card border border-line">
          <video
            src="/videos/concept-cut.mp4"
            poster="/art/poster-horror.jpg"
            controls
            playsInline
            preload="metadata"
            className="aspect-video w-full bg-bg object-cover"
          />
          <figcaption className="border-t border-line bg-raised px-4 py-3 text-sm text-muted">
            Concept motion trailer. Not footage from the game.
          </figcaption>
        </figure>
      )}
      {beat.video && save.index !== 0 && (
        <video
          src={beat.video}
          poster={beat.art}
          controls
          playsInline
          preload="none"
          className="mt-3 aspect-video w-full rounded-card border border-line bg-bg object-cover"
        />
      )}

      <h1 className="font-display mt-5 text-4xl text-fg">{beat.title}</h1>

      {save.phase === "read" && (
        <>
          <div className="mt-4 space-y-4 text-lg leading-relaxed">
            {beat.lines.map((line) => (
              <p key={line.slice(0, 32)}>{line}</p>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSave((current) => ({ ...current, phase: "look" }))}
            className="mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg"
          >
            Look closer
          </button>
        </>
      )}

      {save.phase === "look" && (
        <>
          <div className="mt-4 space-y-2">
            {beat.spots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => inspect(spot.id, spot.name, spot.body)}
                className="block min-h-12 w-full rounded-card border border-line px-4 py-3 text-left"
              >
                {spot.name}
              </button>
            ))}
          </div>
          {seen && <p className="mt-4 border-l border-gold/60 pl-3 text-sm text-gold">{seen}</p>}
          <button
            type="button"
            onClick={() => {
              setSeen("");
              setSave((current) => ({ ...current, phase: "choose" }));
            }}
            className="mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg"
          >
            Choose
          </button>
        </>
      )}

      {save.phase === "choose" && (
        <div className="mt-6 space-y-2">
          <h2 className="text-xs tracking-widest text-gold uppercase">What do you do</h2>
          {beat.choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => choose(choice)}
              className="block min-h-12 w-full rounded-card border border-line px-4 py-3 text-left"
            >
              {choice.label}
            </button>
          ))}
        </div>
      )}

      {save.phase === "echo" && (
        <section className="mt-6">
          <h2 className="text-xs tracking-widest text-rose uppercase">What it costs</h2>
          <p className="mt-3 text-lg leading-relaxed">{save.echo}</p>
          <p className="mt-4 text-muted">{beat.cliff}</p>
          <button type="button" onClick={next} className="mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg">
            {save.index === beats.length - 1 ? "Face the ending" : "The next room"}
          </button>
        </section>
      )}
    </main>
  );
}

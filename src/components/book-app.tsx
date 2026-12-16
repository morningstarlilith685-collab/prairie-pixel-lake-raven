import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, ChevronLeft, ChevronRight, List, Music, RotateCcw, VolumeX } from "lucide-react";
import { book, chapters } from "@/lib/book";
import { DreadScene } from "@/components/dread-scene";
import { Paywall } from "@/components/paywall";
import { startScore } from "@/components/score";
import { useUnlocked } from "@/lib/access";

const STORAGE_KEY = "unwritten-chapter";
const MUSIC_KEY = "unwritten-music";

export function BookApp() {
  const [index, setIndex] = useState(-1);
  const [resume, setResume] = useState<number | null>(null);
  const [contentsOpen, setContentsOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [dread, setDread] = useState<string | null>(null);
  const [pay, setPay] = useState(false);
  const access = useUnlocked();
  const stopMusic = useRef<(() => void) | null>(null);
  const musicReady = useRef(false);

  useEffect(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (Number.isFinite(saved) && saved >= 0 && saved < chapters.length) setResume(saved);
  }, []);

  useEffect(() => {
    if (localStorage.getItem(MUSIC_KEY) !== "1") return;
    const arm = () => setMusicOn(true);
    window.addEventListener("pointerdown", arm, { once: true });
    return () => window.removeEventListener("pointerdown", arm);
  }, []);

  useEffect(() => {
    if (!musicReady.current) {
      musicReady.current = true;
      if (!musicOn) return;
    }
    localStorage.setItem(MUSIC_KEY, musicOn ? "1" : "0");
    stopMusic.current?.();
    stopMusic.current = null;
    if (!musicOn) return;
    stopMusic.current = startScore();
    return () => {
      stopMusic.current?.();
      stopMusic.current = null;
    };
  }, [musicOn]);

  useEffect(() => {
    if (index >= 0) {
      localStorage.setItem(STORAGE_KEY, String(index));
      setResume(index);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [index]);

  if (pay && index < 0) {
    return <Paywall onClose={() => setPay(false)} />;
  }

  if (index < 0) {
    return (
      <Cover
        unlocked={access.on}
        resume={resume}
        musicOn={musicOn}
        onToggleMusic={() => setMusicOn((on) => !on)}
        onBegin={() => (access.on ? setIndex(0) : setPay(true))}
        onContinue={(n) => (access.on ? setIndex(n) : setPay(true))}
        onOpen={(n) => (access.on ? setIndex(n) : setPay(true))}
      />
    );
  }

  const chapter = chapters[index];

  return (
    <div className="min-h-dvh pb-28">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
          <button type="button" onClick={() => setIndex(-1)} className="text-xs tracking-widest text-muted uppercase">
            Cover
          </button>
          <p className="min-w-0 flex-1 truncate text-center text-xs tracking-widest text-gold uppercase">
            {chapter.number} · {chapter.title}
          </p>
          <button type="button" onClick={() => setContentsOpen(true)} aria-label="Contents" className="text-gold">
            <List className="size-5" />
          </button>
          <MusicButton on={musicOn} onToggle={() => setMusicOn((on) => !on)} />
        </div>
      </header>

      <article className="mx-auto max-w-2xl px-5 pt-8">
        <p className="font-display text-sm tracking-widest text-gold uppercase">Chapter {chapter.number}</p>
        <h1 className="font-display mt-2 text-4xl leading-tight text-fg sm:text-5xl">{chapter.title}</h1>
        <figure className="mt-6 overflow-hidden rounded-card border border-line">
          <img src={chapter.image} alt={chapter.imageAlt} className="aspect-video w-full object-cover" />
        </figure>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-fg">
          {chapter.paragraphs.map((paragraph, i) => (
            <Fragment key={paragraph.slice(0, 32)}>
              <p className={i === 0 ? "dropcap" : undefined}>{paragraph}</p>
              {chapter.scenes
                ?.filter((scene) => scene.after === i)
                .map((scene) => (
                  <figure key={scene.title} className="my-8 overflow-hidden rounded-card border border-line">
                    <img src={scene.image} alt={scene.alt} className="aspect-video w-full object-cover" />
                    <figcaption className="border-t border-line bg-raised px-4 py-3">
                      <p className="font-display text-xs tracking-widest text-gold uppercase">
                        {scene.kind === "scare" ? "Scare" : scene.kind === "mystery" ? "Mystery" : "Clue"}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-fg">{scene.clue}</p>
                      {scene.play && (
                        <button
                          type="button"
                          onClick={() => setDread(scene.play ?? null)}
                          className="mt-3 inline-flex h-10 items-center rounded-card border border-gold px-3 text-xs tracking-widest text-gold uppercase"
                        >
                          Enter · 30 seconds
                        </button>
                      )}
                    </figcaption>
                  </figure>
                ))}
            </Fragment>
          ))}
        </div>
        {index === chapters.length - 1 && (
          <p className="font-display mt-10 text-center text-2xl text-gold italic">{book.close}</p>
        )}
      </article>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-card border border-line text-fg disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
            Previous
          </button>
          <p className="w-16 text-center text-sm text-muted">
            {index + 1}/{chapters.length}
          </p>
          <button
            type="button"
            onClick={() => setIndex(index === chapters.length - 1 ? -1 : index + 1)}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-card bg-gold font-semibold text-bg"
          >
            {index === chapters.length - 1 ? "Cover" : "Next"}
            <ChevronRight className="size-4" />
          </button>
        </div>
      </nav>

      {contentsOpen && (
        <div className="fixed inset-0 z-30 bg-black/70" onClick={() => setContentsOpen(false)}>
          <aside
            className="ml-auto h-full w-full overflow-y-auto bg-surface p-6 sm:max-w-md"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl text-gold">Contents</h2>
              <button type="button" onClick={() => setContentsOpen(false)} className="text-sm text-muted">
                Close
              </button>
            </div>
            <ol className="mt-6">
              {chapters.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setIndex(i);
                      setContentsOpen(false);
                    }}
                    className={`flex w-full items-baseline gap-3 py-3 text-left ${i === index ? "text-gold" : "text-fg"}`}
                  >
                    <span className="w-8 font-display">{item.number}</span>
                    <span className="flex-1">{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => {
                setIndex(-1);
                setContentsOpen(false);
              }}
              className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-card border border-line text-muted"
            >
              <RotateCcw className="size-4" />
              Return to the cover
            </button>
          </aside>
        </div>
      )}

      {dread && <DreadScene id={dread} onClose={() => setDread(null)} />}
    </div>
  );
}

function Cover({
  unlocked,
  resume,
  musicOn,
  onToggleMusic,
  onBegin,
  onContinue,
  onOpen,
}: {
  unlocked: boolean;
  resume: number | null;
  musicOn: boolean;
  onToggleMusic: () => void;
  onBegin: () => void;
  onContinue: (n: number) => void;
  onOpen: (n: number) => void;
}) {
  return (
    <main className="mx-auto min-h-dvh max-w-2xl px-5 py-8">
      <div className="flex items-center justify-between">
        <p className="text-xs tracking-widest text-gold uppercase">A gothic novel</p>
        <MusicButton on={musicOn} onToggle={onToggleMusic} labeled />
      </div>
      <h1 className="font-display mt-3 text-center text-6xl leading-none text-fg sm:text-7xl">{book.title}</h1>
      <p className="font-display mt-2 text-center text-2xl text-gold italic">{book.subtitle}</p>
      <figure className="mt-6 overflow-hidden rounded-card border border-line">
        <video
          src="/videos/horror-trailer.mp4"
          poster="/art/poster-horror.jpg"
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full bg-black object-cover"
        />
        <figcaption className="flex items-baseline gap-3 border-t border-line bg-raised px-4 py-3">
          <span className="font-display text-xs tracking-widest text-gold uppercase">Trailer</span>
          <span className="text-sm text-muted">Will we bring her home?</span>
        </figcaption>
      </figure>
      <img
        src="/art/banner.jpg"
        alt="Title plate: Unwritten, The Painting Trap, with a veiled woman and candlelight."
        className="mt-6 w-full rounded-card border border-line object-cover"
      />
      <p className="mt-6 text-center text-lg leading-relaxed text-muted">{book.epigraph}</p>
      <p className="mt-4 text-center leading-relaxed text-fg">
        One night is free. She got out. He is still eating. The rest of the house is five dollars.
      </p>
      <Link
        to="/chapter"
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-card bg-gold font-semibold text-bg"
      >
        Play the free chapter
      </Link>
      <Link
        to="/full"
        className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-card border border-gold text-gold"
      >
        {unlocked ? "The full game is open" : "Full game — $5.00"}
      </Link>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onBegin}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-card border border-line text-fg"
        >
          <BookOpen className="size-4" />
          {unlocked ? "Begin the novel" : "Novel — $5.00"}
        </button>
        {resume !== null && unlocked && (
          <button
            type="button"
            onClick={() => onContinue(resume)}
            className="inline-flex h-12 flex-1 items-center justify-center rounded-card border border-line text-fg"
          >
            Continue · {chapters[resume].title}
          </button>
        )}
      </div>
      <Link
        to={unlocked ? "/road" : "/full"}
        className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-card border border-line text-fg"
      >
        {unlocked ? "The false road" : "The false road — $5.00"}
      </Link>
      <Link
        to={unlocked ? "/hooks" : "/full"}
        className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-card border border-line text-fg"
      >
        {unlocked ? "Five hooks" : "Five hooks — $5.00"}
      </Link>
      <Link
        to={unlocked ? "/trap" : "/full"}
        className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-card border border-line text-fg"
      >
        {unlocked ? "The painting trap" : "The painting trap — $5.00"}
      </Link>
      <Link
        to={unlocked ? "/scenes" : "/full"}
        className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-card border border-line text-fg"
      >
        {unlocked ? "Six scenes" : "Six scenes — $5.00"}
      </Link>
      <section className="mt-10">
        <h2 className="font-display text-2xl text-fg">Contents</h2>
        <ol className="mt-3 divide-y divide-line border-y border-line">
          {chapters.map((chapter, i) => (
            <li key={chapter.id}>
              <button type="button" onClick={() => onOpen(i)} className="flex w-full items-baseline gap-4 py-3 text-left">
                <span className="w-8 font-display text-gold">{chapter.number}</span>
                <span className="flex-1 text-fg">{chapter.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}

function MusicButton({ on, onToggle, labeled }: { on: boolean; onToggle: () => void; labeled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={on}
      className="inline-flex items-center gap-2 text-xs tracking-widest text-gold uppercase"
    >
      {on ? <Music className="size-4" /> : <VolumeX className="size-4" />}
      {labeled ? (on ? "Sound on" : "Sound off") : <span className="sr-only">{on ? "Sound on" : "Sound off"}</span>}
    </button>
  );
}

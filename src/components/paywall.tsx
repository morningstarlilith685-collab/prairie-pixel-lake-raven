import { Link } from "@tanstack/react-router";
import { FULL_PRICE, useUnlocked } from "@/lib/access";

const included = [
  ["The six scenes", "The girl, the road boy, and the two children the house has not named."],
  ["The false road", "A boy who runs and never arrives."],
  ["Five hooks", "Short nights. The garden does not age."],
  ["The painting trap", "Five endings. None of them are kind."],
  ["Six trials", "The rooms after she tears herself out of the frame."],
  ["The novel", "The linear book, from the empty rooms to the last unpainted inch."],
];

export function Paywall({ onClose }: { onClose?: () => void }) {
  const { on, unlock } = useUnlocked();

  if (on) {
    return (
      <main className="mx-auto min-h-dvh max-w-2xl px-5 py-10">
        <p className="text-xs tracking-widest text-gold uppercase">Full game</p>
        <h1 className="font-display mt-3 text-5xl text-fg">The house is open.</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">Saved on this device.</p>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          <li><Link to="/scenes" className="block py-4 text-fg">Six scenes</Link></li>
          <li><Link to="/road" className="block py-4 text-fg">The false road</Link></li>
          <li><Link to="/hooks" className="block py-4 text-fg">Five hooks</Link></li>
          <li><Link to="/trap" className="block py-4 text-fg">The painting trap</Link></li>
          <li><Link to="/trials" className="block py-4 text-fg">Six trials</Link></li>
          <li><Link to="/" className="block py-4 text-fg">The novel, from the cover</Link></li>
        </ul>
        {onClose ? (
          <button type="button" onClick={onClose} className="mt-8 h-12 w-full rounded-card border border-line text-fg">
            Back
          </button>
        ) : (
          <Link to="/" className="mt-8 block text-sm text-gold">Cover</Link>
        )}
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-dvh max-w-2xl px-5 py-10">
      <p className="text-xs tracking-widest text-rose uppercase">The free chapter ends</p>
      <h1 className="font-display mt-3 text-5xl leading-tight text-fg">The rest of the house is ${FULL_PRICE}.</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        One night is free. The other rooms, the road, and the novel stay shut until you open them.
      </p>
      <ul className="mt-8 space-y-4">
        {included.map(([title, body]) => (
          <li key={title} className="border-l border-gold/50 pl-4">
            <p className="text-fg">{title}</p>
            <p className="text-sm text-muted">{body}</p>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={unlock}
        className="mt-8 h-12 w-full rounded-card bg-gold font-semibold text-bg"
      >
        Unlock the full game — ${FULL_PRICE}
      </button>
      <p className="mt-3 text-center text-sm text-muted">
        The price is $5.00. This preview saves the unlock on this device. A card is not charged.
      </p>
      {onClose ? (
        <button type="button" onClick={onClose} className="mt-6 block w-full text-center text-sm text-gold">
          Back to the cover
        </button>
      ) : (
        <Link to="/" className="mt-6 block text-center text-sm text-gold">
          Back to the cover
        </Link>
      )}
    </main>
  );
}

export function FullGate({ children }: { children: React.ReactNode }) {
  const { on, ready } = useUnlocked();
  if (!ready) return <main className="min-h-dvh bg-bg" />;
  if (!on) return <Paywall />;
  return children;
}

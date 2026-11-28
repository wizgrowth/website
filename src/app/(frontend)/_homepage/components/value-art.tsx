// The small pattern illustrations in the statement section: one per value, and an orbit for the
// closing line. Flat strokes and fills in the system's colours, no words. Decorative (aria-hidden).
// Server components; no state.

const STROKE = 1.5;

/** "Clarity first": rings closing in on one point, with cross-hairs. */
export function ClarityArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" className="h-24 w-auto">
      <circle cx="80" cy="50" r="44" strokeWidth={STROKE} className="stroke-foreground/15" />
      <circle cx="80" cy="50" r="30" strokeWidth={STROKE} className="stroke-foreground/30" />
      <circle cx="80" cy="50" r="16" strokeWidth={STROKE} className="stroke-foreground/60" />
      <path
        d="M80 2v20M80 78v20M20 50h20M120 50h20"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-foreground/40"
      />
      <circle cx="80" cy="50" r="5" className="fill-primary" />
    </svg>
  );
}

/** "Built together": two shapes overlapping, one coral. */
export function TogetherArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" className="h-24 w-auto">
      <circle
        cx="62"
        cy="50"
        r="34"
        strokeWidth={STROKE}
        className="fill-primary/25 stroke-primary"
      />
      <circle
        cx="98"
        cy="50"
        r="34"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/60"
      />
      <circle cx="62" cy="50" r="3.5" className="fill-primary" />
      <circle cx="98" cy="50" r="3.5" className="fill-foreground/60" />
      <path
        d="M80 28v44"
        strokeWidth={STROKE}
        strokeDasharray="3 4"
        className="stroke-foreground/30"
      />
    </svg>
  );
}

/** "Always moving": a stair of steps climbing to an arrow. */
export function MovingArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" className="h-24 w-auto">
      <path
        d="M14 88h34V66h34V44h34V22"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-foreground/50"
      />
      <path
        d="M14 88h34V66h34V44h34V22"
        strokeWidth={STROKE}
        strokeDasharray="1 7"
        strokeLinecap="round"
        className="stroke-foreground/20"
        transform="translate(0 10)"
      />
      <path
        d="m108 34 12-14 12 14"
        strokeWidth={STROKE + 0.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
      <circle cx="14" cy="88" r="4" className="fill-foreground/60" />
      <circle cx="48" cy="66" r="4" className="fill-foreground/40" />
      <circle cx="82" cy="44" r="4" className="fill-foreground/40" />
      <circle cx="120" cy="22" r="5" className="fill-primary" />
    </svg>
  );
}

/** Rings around a point with one coral ring and a dot travelling it: the brand people return to. */
export function OrbitArt() {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="size-full">
      {[70, 110, 150, 190].map((radius) => (
        <circle
          key={radius}
          cx="200"
          cy="200"
          r={radius}
          strokeWidth={STROKE}
          className="stroke-on-dark/10"
        />
      ))}
      <circle cx="200" cy="200" r="130" strokeWidth={STROKE} className="stroke-primary/70" />
      <circle cx="200" cy="200" r="6" className="fill-on-dark/60" />
      <circle cx="313" cy="135" r="9" className="fill-primary" />
    </svg>
  );
}

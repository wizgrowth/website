// The wordless drawings on the Work page: the growth curve in the flagship card, one drawing for each of the two
// chapters of the founder's track record, and one for each part of a case study. Flat strokes and fills in the
// system's colours with one coral accent each, no words. The first is drawn for a dark surface, the chapters for
// the canvas, the case-study parts for the dark band. Decorative (aria-hidden). Server components; no state. The
// recipe is in design-system/section-playbook.md.

const STROKE = 1.5;

/** "From zero to a compounding inbound engine": a curve rising from a hollow zero to a coral one, the area under it tinted. */
export function GrowthArt() {
  return (
    <svg
      viewBox="4 0 320 132"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full"
    >
      <path
        d="M10 124h300"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/30"
      />
      <path
        d="M10 124C60 122 100 118 140 104S220 60 260 36S300 18 310 12V124Z"
        className="fill-primary/15"
      />
      <path
        d="M10 124C60 122 100 118 140 104S220 60 260 36S300 18 310 12"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-primary"
      />
      <circle
        cx="10"
        cy="124"
        r="5"
        strokeWidth={STROKE}
        className="fill-surface-dark stroke-on-dark/60"
      />
      <circle cx="310" cy="12" r="11" strokeWidth={STROKE} className="stroke-primary/50" />
      <circle cx="310" cy="12" r="6" className="fill-primary" />
    </svg>
  );
}

/** "SurveySparrow": experiments, each judged by its numbers; the one that won is coral. */
export function ExperimentsArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <rect
        x="14"
        y="16"
        width="40"
        height="68"
        rx="6"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/40"
      />
      <rect
        x="60"
        y="16"
        width="40"
        height="68"
        rx="6"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/40"
      />
      <rect
        x="106"
        y="16"
        width="40"
        height="68"
        rx="6"
        strokeWidth={STROKE}
        className="fill-primary/20 stroke-primary"
      />
      <path
        d="M24 74V62M34 74V54M44 74V66"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-foreground/35"
      />
      <path
        d="M70 74V58M80 74V64M90 74V68"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-foreground/35"
      />
      <path
        d="M116 74V50M126 74V38M136 74V28"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-primary"
      />
      <circle cx="34" cy="28" r="3" className="fill-foreground/40" />
      <circle cx="80" cy="28" r="3" className="fill-foreground/40" />
      <circle cx="126" cy="28" r="3" className="fill-primary" />
    </svg>
  );
}

/** "Emvigo Technologies": four channels (search, content, paid, analytics) under one hat, feeding one inbound pipeline. */
export function EngineArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <path
        d="M26 18L82 46M26 38L82 48M26 62L82 52M26 82L82 54"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-foreground/30"
      />
      <circle
        cx="22"
        cy="18"
        r="6"
        strokeWidth={STROKE}
        className="fill-background stroke-foreground/50"
      />
      <circle
        cx="22"
        cy="38"
        r="6"
        strokeWidth={STROKE}
        className="fill-background stroke-foreground/50"
      />
      <circle
        cx="22"
        cy="62"
        r="6"
        strokeWidth={STROKE}
        className="fill-background stroke-foreground/50"
      />
      <circle
        cx="22"
        cy="82"
        r="6"
        strokeWidth={STROKE}
        className="fill-background stroke-foreground/50"
      />
      <circle
        cx="94"
        cy="50"
        r="16"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path d="M110 50h22" strokeWidth={STROKE} strokeLinecap="round" className="stroke-primary" />
      <path
        d="M126 44l8 6-8 6"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
      <circle cx="148" cy="50" r="7" className="fill-primary" />
    </svg>
  );
}

/** "The baseline": a ruler with a coral zero, and the bar of where the numbers stood, with its denominator. */
export function BaselineArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <path
        d="M20 76h124"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/40"
      />
      <path
        d="M20 76v6M50 76v4M80 76v6M110 76v4M140 76v6"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/40"
      />
      <rect
        x="20"
        y="40"
        width="32"
        height="36"
        rx="3"
        strokeWidth={STROKE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <path
        d="M52 40h92"
        strokeWidth={STROKE}
        strokeDasharray="3 4"
        className="stroke-on-dark/30"
      />
      <path d="M20 82l-5 9h10Z" className="fill-primary" />
    </svg>
  );
}

/** "What we tried, including the failures": attempts crossed out, and the one that worked, coral. */
export function TriedArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <rect
        x="12"
        y="28"
        width="40"
        height="44"
        rx="6"
        strokeWidth={STROKE}
        strokeDasharray="3 4"
        className="stroke-on-dark/40"
      />
      <rect
        x="60"
        y="28"
        width="40"
        height="44"
        rx="6"
        strokeWidth={STROKE}
        strokeDasharray="3 4"
        className="stroke-on-dark/40"
      />
      <rect
        x="108"
        y="28"
        width="40"
        height="44"
        rx="6"
        strokeWidth={STROKE}
        className="fill-primary/25 stroke-primary"
      />
      <path
        d="M26 44l12 12M38 44L26 56"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/50"
      />
      <path
        d="M74 44l12 12M86 44L74 56"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/50"
      />
      <path
        d="M120 50l5 5 10-10"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
    </svg>
  );
}

/** "The verified outcome": a screenshot, with a coral seal that says it was checked. */
export function VerifiedArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <rect
        x="26"
        y="10"
        width="100"
        height="72"
        rx="8"
        strokeWidth={STROKE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <path d="M26 26h100" strokeWidth={STROKE} className="stroke-on-dark/30" />
      <circle cx="36" cy="18" r="2.5" className="fill-on-dark/40" />
      <circle cx="45" cy="18" r="2.5" className="fill-on-dark/40" />
      <path
        d="M38 62l16-12 14 8 18-18"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-on-dark/50"
      />
      <circle cx="118" cy="74" r="16" className="fill-surface-dark-elevated" />
      <circle
        cx="118"
        cy="74"
        r="14"
        strokeWidth={STROKE}
        className="fill-primary/25 stroke-primary"
      />
      <path
        d="M111 74l5 5 9-9"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
    </svg>
  );
}

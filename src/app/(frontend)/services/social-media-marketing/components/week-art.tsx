// The wordless drawings on the weekly rhythm's day tiles, Monday to Friday: an open book (authority), a checked sheet
// (proof), two speech bubbles (conversation), an arrow into a door (conversion) and an ear with sound reaching it
// (learn). Flat strokes and fills in the system's colours with one coral accent each, no words. Each viewBox is cropped
// to its drawing so the left edge sits flush with the tile's text. Decorative (aria-hidden); server components.

const STROKE = 1.5;
const SVG = 'h-24 w-auto';

/** Monday, authority: an open book with a coral bookmark. */
export function AuthorityArt() {
  return (
    <svg viewBox="0 0 132 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d="M66 26C46 14 22 14 1 20V78C22 72 46 74 66 86Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path
        d="M66 26C86 14 110 14 131 20V78C110 72 86 74 66 86Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path
        d="M66 26V86"
        strokeWidth={STROKE}
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/40"
      />
      <path
        d="M12 34c14-2 28 0 44 7M12 46c14-2 28 0 44 7M12 58c14-2 28 0 44 7"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/25"
      />
      <path
        d="M76 41c16-7 30-9 44-7M76 53c16-7 30-9 44-7"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/25"
      />
      <path
        d="M98 15V52l8-7 8 7V16"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="fill-primary/30 stroke-primary"
      />
    </svg>
  );
}

/** Tuesday, proof: a sheet with ticked lines and a coral seal. */
export function ProofArt() {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <rect
        x="1"
        y="4"
        width="76"
        height="88"
        rx="6"
        strokeWidth={STROKE}
        vectorEffect="non-scaling-stroke"
        className="fill-background stroke-foreground/50"
      />
      <rect
        x="12"
        y="15"
        width="14"
        height="14"
        rx="3"
        strokeWidth={STROKE}
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/40"
      />
      <path
        d="M13.75 22l3.5 3.5 7-7"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/50"
      />
      <rect
        x="12"
        y="39"
        width="14"
        height="14"
        rx="3"
        strokeWidth={STROKE}
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/40"
      />
      <path
        d="M13.75 46l3.5 3.5 7-7"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/50"
      />
      <path
        d="M34 22h32M34 46h32M34 70h20"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/25"
      />
      <circle
        cx="79"
        cy="74"
        r="16"
        strokeWidth={STROKE}
        vectorEffect="non-scaling-stroke"
        className="fill-primary/25 stroke-primary"
      />
      <path
        d="M73 74.5l4 4 8-8"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-primary"
      />
    </svg>
  );
}

const BUBBLE_ONE =
  'M11 4H69A10 10 0 0 1 79 14V44A10 10 0 0 1 69 54H36L20 68V54H11A10 10 0 0 1 1 44V14A10 10 0 0 1 11 4Z';
const BUBBLE_TWO =
  'M72 40H109A10 10 0 0 1 119 50V70A10 10 0 0 1 109 80H106V92L92 80H72A10 10 0 0 1 62 70V50A10 10 0 0 1 72 40Z';

/** Wednesday, conversation: a message and the coral reply. */
export function ConversationArt() {
  return (
    <svg viewBox="0 0 120 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d={BUBBLE_ONE}
        strokeWidth={STROKE}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path
        d="M14 20h40M14 31h52M14 42h28"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/25"
      />
      <path d={BUBBLE_TWO} className="fill-card" />
      <path
        d={BUBBLE_TWO}
        strokeWidth={STROKE}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="fill-primary/25 stroke-primary"
      />
      <path
        d="M74 56h34M74 66h20"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-primary/60"
      />
    </svg>
  );
}

/** Thursday, conversion: a path leading to an arrow and a coral door. */
export function ConversionArt() {
  return (
    <svg viewBox="0 0 104 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d="M1 90H103"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/25"
      />
      <rect
        x="56"
        y="8"
        width="46"
        height="82"
        rx="3"
        strokeWidth={STROKE}
        vectorEffect="non-scaling-stroke"
        className="fill-foreground/10 stroke-foreground/50"
      />
      <rect
        x="63"
        y="15"
        width="32"
        height="75"
        rx="2"
        strokeWidth={STROKE}
        vectorEffect="non-scaling-stroke"
        className="fill-primary/25 stroke-primary"
      />
      <circle cx="88" cy="56" r="2.5" className="fill-primary" />
      <path
        d="M1 56H8M16 56H24"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/30"
      />
      <path
        d="M32 56H46M39 49L46 56L39 63"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/50"
      />
    </svg>
  );
}

/** Friday, learn: an ear, with the sound that reaches it. */
export function LearnArt() {
  return (
    <svg viewBox="0 0 112 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d="M8 26c-8 12-8 32 0 44"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/30"
      />
      <path
        d="M28 36c-6 8-6 22 0 30"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-primary"
      />
      <path
        d="M68 4C44 4 36 24 40 40C43 52 50 56 50 68C50 80 60 90 72 90C86 90 92 80 92 70C92 58 110 54 110 34C110 16 92 4 68 4Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path
        d="M70 22C56 22 54 38 62 46C68 52 74 54 74 62"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-foreground/40"
      />
    </svg>
  );
}

export const WEEK_ART = [AuthorityArt, ProofArt, ConversationArt, ConversionArt, LearnArt] as const;

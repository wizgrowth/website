// The flat drawings that stand in for an article's cover when the CMS has no picture (or it fails to load): one
// for the topics about search and one for the rest. Ink hairlines and soft fills on the cream card with one
// coral accent, no words, no photographs. They fill their box (slice) like a cover image. Decorative
// (aria-hidden). Server components; no state.

const STROKE = 1.5;

const SVG = 'block size-full';

// A small mouse pointer, drawn at a position and angle.
function Pointer({ x, y, turn, strong }: { x: number; y: number; turn: number; strong?: boolean }) {
  return (
    <path
      d="M0 0v26l7-6 5 11 6-3-5-11h10Z"
      transform={`translate(${x} ${y}) rotate(${turn})`}
      strokeWidth={STROKE}
      strokeLinejoin="round"
      className={
        strong
          ? 'fill-foreground/20 stroke-foreground/50'
          : 'fill-foreground/10 stroke-foreground/30'
      }
    />
  );
}

/** Search: a magnifying glass finds a speech bubble among the pointers of everyone looking. */
export function SearchCoverArt() {
  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={SVG}
    >
      <Pointer x={30} y={36} turn={-12} />
      <Pointer x={98} y={226} turn={18} strong />
      <Pointer x={176} y={44} turn={8} />
      <Pointer x={372} y={30} turn={-20} strong />
      <Pointer x={410} y={150} turn={14} />
      <Pointer x={330} y={250} turn={-8} />
      <Pointer x={44} y={140} turn={22} />
      <circle
        cx="240"
        cy="150"
        r="76"
        strokeWidth={STROKE}
        className="fill-background/70 stroke-foreground/50"
      />
      <circle cx="240" cy="150" r="64" strokeWidth={STROKE} className="stroke-foreground/20" />
      <path
        d="M296 206l56 56"
        strokeWidth="12"
        strokeLinecap="round"
        className="stroke-foreground/50"
      />
      <path
        d="M206 124h68a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-34l-18 16v-16h-16a10 10 0 0 1-10-10v-26a10 10 0 0 1 10-10Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-primary/30 stroke-primary"
      />
      <circle cx="222" cy="147" r="4" className="fill-primary" />
      <circle cx="240" cy="147" r="4" className="fill-primary" />
      <circle cx="258" cy="147" r="4" className="fill-primary" />
    </svg>
  );
}

/** Answers: an open book with an answer rising from it in a coral bubble. */
export function AnswersCoverArt() {
  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={SVG}
    >
      <path
        d="M240 262c-40-26-96-32-150-18V122c54-14 110-8 150 18Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-background/70 stroke-foreground/50"
      />
      <path
        d="M240 262c40-26 96-32 150-18V122c-54-14-110-8-150 18Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-background/70 stroke-foreground/50"
      />
      <path
        d="M118 158c30-6 64-4 96 10M118 182c30-6 64-4 96 10M118 206c30-6 64-4 96 10"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-foreground/30"
      />
      <path
        d="M362 158c-30-6-64-4-96 10M362 182c-30-6-64-4-96 10M362 206c-30-6-64-4-96 10"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-foreground/30"
      />
      <path d="M240 140v122" strokeWidth={STROKE} className="stroke-foreground/40" />
      <path
        d="M204 52h72a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14h-40l-22 20v-20h-10a14 14 0 0 1-14-14V66a14 14 0 0 1 14-14Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-primary/30 stroke-primary"
      />
      <path
        d="M212 76h56M212 92h36"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-primary"
      />
    </svg>
  );
}

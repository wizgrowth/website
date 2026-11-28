// The wordless drawings on the academy hub: one for each starting point (on the canvas) and one for each thing that
// makes the teaching different (on the dark band). Flat strokes and fills in the system's colours with one coral
// accent each, no words. Decorative (aria-hidden). Server components; no state. The recipe is in
// design-system/section-playbook.md.

const STROKE = 1.5;
const SVG = 'h-24 w-auto';

/** "Starting out": a seedling growing from an open book. */
export function StartingArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d="M80 84c-14-8-34-10-52-4V48c18-6 38-4 52 4Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path
        d="M80 84c14-8 34-10 52-4V48c-18-6-38-4-52 4Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path d="M80 52v32" strokeWidth={STROKE} className="stroke-foreground/40" />
      <path
        d="M80 50V28"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-foreground/60"
      />
      <path
        d="M80 36C66 36 62 26 62 20c14 0 20 6 18 16Z"
        strokeWidth={STROKE}
        className="fill-card stroke-foreground/60"
      />
      <path
        d="M80 30c0-12 8-18 22-18 0 12-8 20-22 18Z"
        strokeWidth={STROKE}
        className="fill-primary/30 stroke-primary"
      />
    </svg>
  );
}

/** "Already working": one channel growing into a network you own. */
export function WorkingArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d="M80 50L36 22M80 50L124 22M80 50L36 78M80 50L124 78"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-foreground/30"
      />
      <circle
        cx="36"
        cy="22"
        r="9"
        strokeWidth={STROKE}
        className="fill-background stroke-foreground/50"
      />
      <circle
        cx="124"
        cy="22"
        r="9"
        strokeWidth={STROKE}
        className="fill-background stroke-foreground/50"
      />
      <circle
        cx="36"
        cy="78"
        r="9"
        strokeWidth={STROKE}
        className="fill-background stroke-foreground/50"
      />
      <circle
        cx="124"
        cy="78"
        r="9"
        strokeWidth={STROKE}
        className="fill-background stroke-foreground/50"
      />
      <circle
        cx="80"
        cy="50"
        r="16"
        strokeWidth={STROKE}
        className="fill-primary/25 stroke-primary"
      />
      <circle cx="80" cy="50" r="5" className="fill-primary" />
    </svg>
  );
}

/** "Running a business": a shopfront with an awning and a coral door. */
export function BusinessArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <rect
        x="30"
        y="40"
        width="100"
        height="46"
        rx="3"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path
        d="M24 40l8-22h96l8 22ZM56 40v-0M84 40v-0"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-card stroke-foreground/50"
      />
      <path
        d="M52 18l-4 22M76 18l-2 22M100 18l2 22M124 18l4 22"
        strokeWidth={STROKE}
        className="stroke-foreground/30"
      />
      <rect
        x="68"
        y="56"
        width="24"
        height="30"
        rx="2"
        strokeWidth={STROKE}
        className="fill-primary/25 stroke-primary"
      />
      <circle cx="87" cy="72" r="2" className="fill-primary" />
      <rect
        x="38"
        y="52"
        width="20"
        height="16"
        rx="2"
        strokeWidth={STROKE}
        className="stroke-foreground/40"
      />
      <rect
        x="102"
        y="52"
        width="20"
        height="16"
        rx="2"
        strokeWidth={STROKE}
        className="stroke-foreground/40"
      />
    </svg>
  );
}

/** "Real website": a browser window with a chart on it and a coral pointer. */
export function SiteArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <rect
        x="22"
        y="12"
        width="116"
        height="76"
        rx="8"
        strokeWidth={STROKE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <path d="M22 28h116" strokeWidth={STROKE} className="stroke-on-dark/30" />
      <circle cx="33" cy="20" r="2.5" className="fill-on-dark/40" />
      <circle cx="42" cy="20" r="2.5" className="fill-on-dark/40" />
      <path
        d="M36 72l22-18 18 10 28-26"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-on-dark/60"
      />
      <path
        d="M96 62v26l6-5 4 9 5-2-4-9h8Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-primary stroke-primary"
      />
    </svg>
  );
}

/** "Personal review": your page, and a coral comment on it with a tick. */
export function ReviewArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <rect
        x="34"
        y="10"
        width="68"
        height="80"
        rx="6"
        strokeWidth={STROKE}
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <path
        d="M46 28h44M46 42h44M46 56h28"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/30"
      />
      <path
        d="M92 46h40a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-22l-10 9v-9h-8a8 8 0 0 1-8-8V54a8 8 0 0 1 8-8Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-primary/25 stroke-primary"
      />
      <path
        d="M104 63l6 6 12-12"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary"
      />
    </svg>
  );
}

/** "Small batch": fifteen seats, yours the coral one. */
export function BatchArt() {
  const columns = [28, 50, 72, 94, 116];
  const rows = [24, 50, 76];
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      {rows.flatMap((y, r) =>
        columns.map((x, c) =>
          r === 1 && c === 2 ? (
            <g key={`${r}${c}`}>
              <circle cx={x} cy={y} r="11" strokeWidth={STROKE} className="stroke-primary/50" />
              <circle cx={x} cy={y} r="6" className="fill-primary" />
            </g>
          ) : (
            <circle
              key={`${r}${c}`}
              cx={x}
              cy={y}
              r="6"
              strokeWidth={STROKE}
              className="fill-on-dark/10 stroke-on-dark/40"
            />
          ),
        ),
      )}
    </svg>
  );
}

/** "Fees upfront": a price tag, published before you ask. */
export function FeesArt() {
  // The viewBox is cropped to the drawing, so its left edge sits flush with the text beside or under it in a card.
  return (
    <svg viewBox="40.5 14.5 93 80" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d="M42 16h46l36 36a8 8 0 0 1 0 11L96 91a8 8 0 0 1-11 0L42 48Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-on-dark/10 stroke-on-dark/40"
      />
      <circle
        cx="62"
        cy="34"
        r="6"
        strokeWidth={STROKE}
        className="fill-primary/25 stroke-primary"
      />
      <path
        d="M78 52l22 22M72 62l16 16"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-on-dark/40"
      />
      <circle cx="62" cy="34" r="2" className="fill-primary" />
    </svg>
  );
}

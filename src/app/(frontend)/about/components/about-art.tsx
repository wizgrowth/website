// The wordless drawings on the About page: the flywheel in the opening panel and one small drawing for each of
// the four ways we work. Flat strokes and fills in the system's colours, one coral accent each, no words.
// Decorative (aria-hidden). Server components; no state. The recipe is in design-system/section-playbook.md.

const STROKE = 1.5;

/**
 * "One company, one flywheel": a track the two halves run round, each feeding the other. Coral is the
 * agency's side, ink the academy's; a chevron on each side shows the direction and two dots are mid-flight.
 */
export function FlywheelArt() {
  return (
    <svg
      viewBox="0 0 560 240"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full"
    >
      <ellipse
        cx="280"
        cy="120"
        rx="190"
        ry="76"
        strokeWidth={STROKE}
        strokeDasharray="3 5"
        className="stroke-foreground/30"
      />
      <path
        d="M272 36l12 8-12 8M288 188l-12 8 12 8"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-foreground/60"
      />

      <circle cx="90" cy="120" r="68" strokeWidth={STROKE} className="stroke-foreground/10" />
      <circle cx="90" cy="120" r="52" strokeWidth={STROKE} className="stroke-foreground/15" />
      <circle cx="90" cy="120" r="36" className="fill-background" />
      <circle
        cx="90"
        cy="120"
        r="34"
        strokeWidth={STROKE}
        className="fill-primary/25 stroke-primary"
      />
      <circle cx="90" cy="120" r="10" className="fill-primary" />

      <circle cx="470" cy="120" r="68" strokeWidth={STROKE} className="stroke-foreground/10" />
      <circle cx="470" cy="120" r="52" strokeWidth={STROKE} className="stroke-foreground/15" />
      <circle cx="470" cy="120" r="36" className="fill-background" />
      <circle
        cx="470"
        cy="120"
        r="34"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/60"
      />
      <circle cx="470" cy="120" r="10" className="fill-foreground/60" />

      <circle cx="146" cy="66" r="4.5" className="fill-primary" />
      <circle cx="414" cy="174" r="4.5" className="fill-foreground/60" />
    </svg>
  );
}

/** "Honest": figures, each with its source, and one marked. */
export function HonestArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <path
        d="M14 82h132"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-foreground/30"
      />
      <path
        d="M14 50h132"
        strokeWidth={STROKE}
        strokeDasharray="3 4"
        className="stroke-foreground/30"
      />
      <rect
        x="26"
        y="58"
        width="18"
        height="24"
        rx="3"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/40"
      />
      <rect
        x="52"
        y="40"
        width="18"
        height="42"
        rx="3"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/40"
      />
      <rect
        x="78"
        y="22"
        width="18"
        height="60"
        rx="3"
        strokeWidth={STROKE}
        className="fill-primary/25 stroke-primary"
      />
      <rect
        x="104"
        y="48"
        width="18"
        height="34"
        rx="3"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/40"
      />
      <circle cx="35" cy="91" r="3" strokeWidth={STROKE} className="stroke-foreground/40" />
      <circle cx="61" cy="91" r="3" strokeWidth={STROKE} className="stroke-foreground/40" />
      <circle cx="87" cy="91" r="3" className="fill-primary" />
      <circle cx="113" cy="91" r="3" strokeWidth={STROKE} className="stroke-foreground/40" />
    </svg>
  );
}

/** "Warm": two plain, friendly speech bubbles, one answering the other. */
export function WarmArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <path
        d="M30 14H70A14 14 0 0 1 84 28V40A14 14 0 0 1 70 54H16V28A14 14 0 0 1 30 14Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-foreground/10 stroke-foreground/50"
      />
      <path
        d="M28 30h38M28 40h24"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-foreground/40"
      />
      <path
        d="M90 40H130A14 14 0 0 1 144 54V80H90A14 14 0 0 1 76 66V54A14 14 0 0 1 90 40Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-primary/25 stroke-primary"
      />
      <path
        d="M90 56h40M90 66h26"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-primary"
      />
    </svg>
  );
}

/** "Confident": one point of view, a flag, standing on the work that backs it. */
export function ConfidentArt() {
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      <path
        d="M14 86h132"
        strokeWidth={STROKE}
        strokeLinecap="round"
        className="stroke-foreground/30"
      />
      <rect
        x="36"
        y="58"
        width="16"
        height="28"
        rx="2"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/40"
      />
      <rect
        x="72"
        y="58"
        width="16"
        height="28"
        rx="2"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/40"
      />
      <rect
        x="108"
        y="58"
        width="16"
        height="28"
        rx="2"
        strokeWidth={STROKE}
        className="fill-foreground/10 stroke-foreground/40"
      />
      <rect
        x="26"
        y="50"
        width="108"
        height="8"
        rx="2"
        strokeWidth={STROKE}
        className="fill-foreground/15 stroke-foreground/50"
      />
      <path d="M80 50V14" strokeWidth={STROKE} strokeLinecap="round" className="stroke-primary" />
      <path
        d="M80 14l28 9-28 9Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        className="fill-primary stroke-primary"
      />
    </svg>
  );
}

/** "In motion": the quarter so far, a grid of days filling in up to today, coral. */
export function MotionArt() {
  const columns = [28, 54, 80, 106, 132];
  const rows = [24, 50, 76];
  return (
    <svg
      viewBox="0 0 160 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-24 w-auto"
    >
      {rows.map((y, r) =>
        columns.map((x, c) => {
          const index = r * columns.length + c;
          if (index === 11) return null;
          if (index > 11)
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="5"
                strokeWidth={STROKE}
                className="stroke-foreground/15"
              />
            );
          if (index > 7)
            return <circle key={index} cx={x} cy={y} r="5" className="fill-foreground/35" />;
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="5"
              strokeWidth={STROKE}
              className="stroke-foreground/35"
            />
          );
        }),
      )}
      <circle cx="54" cy="76" r="11" strokeWidth={STROKE} className="stroke-primary/50" />
      <circle cx="54" cy="76" r="5" className="fill-primary" />
    </svg>
  );
}

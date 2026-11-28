// The wordless drawings on the marketing consultation page: one for each decision in the plan (keep, fix, stop,
// start) and one for each way of working together. Flat strokes and soft fills in the system's colours with one coral
// accent each, no words. Each drawing is cropped to its shapes, so its left edge is flush with the text under it.
// Decorative (aria-hidden), server components, no state. The recipe is in design-system/section-playbook.md.

const STROKE = 1.5;
const HAIRLINE = 'stroke-foreground/25';
const SOFT = 'fill-foreground/5';
const SVG = 'h-24 w-auto';

const line = { strokeWidth: STROKE, vectorEffect: 'non-scaling-stroke' } as const;
const round = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Keep: a tick in a circle, with a faint ring round it (what already works, held steady). */
export function KeepArt() {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <circle cx="48" cy="48" r="46.5" {...line} className={`${SOFT} ${HAIRLINE}`} />
      <circle cx="48" cy="48" r="38" {...line} strokeDasharray="3 5" className={HAIRLINE} />
      <circle cx="48" cy="48" r="29" {...line} className="fill-primary/20 stroke-primary" />
      <path d="M34 49l9 9 19-19" {...line} {...round} className="stroke-primary" />
    </svg>
  );
}

/** Fix: a wrench and a screwdriver crossed (the thing that is broken, put right). */
export function FixArt() {
  return (
    <svg viewBox="7.25 2.75 86 86" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <g transform="translate(48 48) rotate(45) scale(1.3) translate(-48 -47)">
        <path
          d="M42 7.03V24H54V7.03A18 18 0 0 1 54 40.97V82a6 6 0 0 1-12 0V40.97A18 18 0 0 1 42 7.03Z"
          {...line}
          {...round}
          className={`fill-foreground/10 ${HAIRLINE.replace('/25', '/50')}`}
        />
      </g>
      <g transform="translate(48 48) rotate(-45) scale(1.3) translate(-48 -44)">
        <path
          d="M46 30v46l2 6 2-6V30Z"
          {...line}
          {...round}
          className="fill-foreground/10 stroke-foreground/50"
        />
        <rect
          x="43"
          y="6"
          width="10"
          height="24"
          rx="5"
          {...line}
          className="fill-primary/20 stroke-primary"
        />
      </g>
    </svg>
  );
}

/** Stop: lines of spend running into a coral bar, and fading out on the other side. */
export function StopArt() {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      {[24, 48, 72].map((y) => (
        <g key={y}>
          <circle cx="4" cy={y} r="2.5" className="fill-foreground/20" />
          <path d={`M4 ${y}H58`} {...line} {...round} className={HAIRLINE} />
          <path
            d={`M82 ${y}H94`}
            {...line}
            {...round}
            strokeDasharray="2 5"
            className="stroke-foreground/20"
          />
        </g>
      ))}
      <rect
        x="62"
        y="8"
        width="12"
        height="80"
        rx="6"
        {...line}
        className="fill-primary stroke-primary"
      />
    </svg>
  );
}

/** Start: a path of experiments climbing, the last step a coral arrow. */
export function StartArt() {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path d="M1.5 4v90H94" {...line} {...round} className={HAIRLINE} />
      <path d="M14 80L38 62L62 48" {...line} {...round} className="stroke-foreground/50" />
      <circle
        cx="14"
        cy="80"
        r="4.5"
        {...line}
        className={`fill-background stroke-foreground/50`}
      />
      <circle
        cx="38"
        cy="62"
        r="4.5"
        {...line}
        className={`fill-background stroke-foreground/50`}
      />
      <circle cx="62" cy="48" r="4.5" {...line} className="fill-background stroke-foreground/50" />
      <path d="M62 48L90 14" {...line} {...round} className="stroke-primary" />
      <path d="M72 14H90V32" {...line} {...round} className="stroke-primary" />
    </svg>
  );
}

/** One-off consultation: a single page, signed off with a coral seal. */
export function OneOffArt() {
  return (
    <svg viewBox="0 0 84 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <rect
        x="1.5"
        y="4"
        width="60"
        height="88"
        rx="6"
        {...line}
        className={`${SOFT} ${HAIRLINE}`}
      />
      {[24, 38, 52].map((y) => (
        <path key={y} d={`M13 ${y}H49`} {...line} {...round} className={HAIRLINE} />
      ))}
      <path d="M13 66H31" {...line} {...round} className={HAIRLINE} />
      <circle cx="62" cy="70" r="19" {...line} className="fill-primary/20 stroke-primary" />
      <path d="M53 70l6 6 12-12" {...line} {...round} className="stroke-primary" />
    </svg>
  );
}

/** Monthly advisory: a ring that comes round again, a coral marker on it, a small dashboard inside. */
export function MonthlyArt() {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <circle cx="48" cy="48" r="46.5" {...line} strokeDasharray="3 5" className={HAIRLINE} />
      <path d="M28 66H68" {...line} {...round} className={HAIRLINE} />
      <rect
        x="28"
        y="52"
        width="10"
        height="14"
        rx="2"
        {...line}
        className={`${SOFT} stroke-foreground/50`}
      />
      <rect
        x="43"
        y="42"
        width="10"
        height="24"
        rx="2"
        {...line}
        className={`${SOFT} stroke-foreground/50`}
      />
      <rect
        x="58"
        y="32"
        width="10"
        height="34"
        rx="2"
        {...line}
        className={`${SOFT} stroke-foreground/50`}
      />
      <circle cx="80.9" cy="15.1" r="6" className="fill-primary" />
    </svg>
  );
}

/** Agency second opinion: a magnifier held over someone else's page. */
export function SecondOpinionArt() {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <rect
        x="1.5"
        y="8"
        width="58"
        height="80"
        rx="6"
        {...line}
        className={`${SOFT} ${HAIRLINE}`}
      />
      {[26, 40, 54, 68].map((y) => (
        <path key={y} d={`M12 ${y}H46`} {...line} {...round} className={HAIRLINE} />
      ))}
      <circle cx="58" cy="52" r="24" {...line} className="fill-primary/10 stroke-primary" />
      <path d="M75.5 69.5L92 86" {...line} {...round} className="stroke-primary" />
    </svg>
  );
}

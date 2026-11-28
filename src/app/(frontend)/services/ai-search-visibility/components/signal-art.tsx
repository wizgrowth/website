// The wordless drawings for the five evidence signals: flat strokes and soft fills in the system's colours, one coral
// accent each, no words. Decorative (aria-hidden), server components, no state. The recipe is in
// design-system/section-playbook.md.

const LINE = {
  strokeWidth: 1.5,
  vectorEffect: 'non-scaling-stroke',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const SVG = 'h-28 w-auto';

/** Entity clarity: one identity card, repeated the same way on every place that describes the brand. */
function EntityArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d="M70 50C88 50 88 22 104 22M70 50H104M70 50C88 50 88 78 104 78"
        {...LINE}
        className="stroke-foreground/30"
      />
      <rect
        x="14"
        y="22"
        width="56"
        height="56"
        rx="6"
        {...LINE}
        className="fill-primary/15 stroke-primary"
      />
      <circle cx="30" cy="40" r="6" className="fill-primary" />
      <path d="M24 58h36M24 68h24" {...LINE} className="stroke-foreground/40" />
      {[12, 40, 68].map((y) => (
        <g key={y}>
          <rect
            x="104"
            y={y}
            width="42"
            height="20"
            rx="4"
            {...LINE}
            className="fill-foreground/10 stroke-foreground/40"
          />
          <circle cx="114" cy={y + 10} r="3" className="fill-foreground/40" />
          <path d={`M122 ${y + 10}h16`} {...LINE} className="stroke-foreground/40" />
        </g>
      ))}
    </svg>
  );
}

/** Answer-ready content: the answer first, in a coral block, then the evidence and depth under it. */
function AnswerArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <rect
        x="36"
        y="8"
        width="88"
        height="84"
        rx="6"
        {...LINE}
        className="fill-foreground/6 stroke-foreground/40"
      />
      <rect
        x="46"
        y="20"
        width="68"
        height="16"
        rx="3"
        {...LINE}
        className="fill-primary/20 stroke-primary"
      />
      <path d="M46 52h68M46 62h68M46 72h44" {...LINE} className="stroke-foreground/30" />
    </svg>
  );
}

/** First-party evidence: your own numbers rising past a dashed benchmark, the latest bar in coral. */
function EvidenceArt() {
  const bars = [
    { x: 36, h: 20 },
    { x: 60, h: 32 },
    { x: 84, h: 44 },
    { x: 108, h: 58 },
  ];
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path d="M20 86H140" {...LINE} className="stroke-foreground/40" />
      {bars.map((bar, index) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={86 - bar.h}
          width="16"
          height={bar.h}
          rx="2"
          {...LINE}
          className={
            index === bars.length - 1
              ? 'fill-primary/25 stroke-primary'
              : 'fill-foreground/10 stroke-foreground/40'
          }
        />
      ))}
      <path d="M20 52H140" strokeDasharray="3 5" {...LINE} className="stroke-foreground/30" />
    </svg>
  );
}

/** Third-party authority: other people speaking about the brand, one voice in coral. */
function AuthorityArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d="M20 12h54a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8H36l-10 8v-8h-6a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8Z"
        {...LINE}
        className="fill-foreground/6 stroke-foreground/40"
      />
      <path d="M24 24h46M24 32h26" {...LINE} className="stroke-foreground/30" />
      <path
        d="M92 36h48a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-6v8l-10-8H92a8 8 0 0 1-8-8V44a8 8 0 0 1 8-8Z"
        {...LINE}
        className="fill-primary/20 stroke-primary"
      />
      <path d="M96 48h40M96 56h22" {...LINE} className="stroke-primary/60" />
      <path
        d="M20 66h38a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8H30l-10 6v-6a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8Z"
        {...LINE}
        className="fill-foreground/6 stroke-foreground/40"
      />
    </svg>
  );
}

/** Technical access and measurement: a page that can be read, and a line that shows the movement. */
function TechnicalArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <rect
        x="14"
        y="8"
        width="132"
        height="84"
        rx="6"
        {...LINE}
        className="fill-foreground/6 stroke-foreground/40"
      />
      <path d="M14 26H146M24 17h24" {...LINE} className="stroke-foreground/40" />
      <path d="M26 78H134" {...LINE} className="stroke-foreground/25" />
      <path d="M26 70L50 60L72 64L98 48L124 40" {...LINE} className="stroke-foreground/50" />
      <circle cx="124" cy="40" r="6" className="fill-primary" />
    </svg>
  );
}

/** The five drawings in the order of `EVIDENCE_SIGNALS`. */
export const SIGNAL_ART = [EntityArt, AnswerArt, EvidenceArt, AuthorityArt, TechnicalArt] as const;

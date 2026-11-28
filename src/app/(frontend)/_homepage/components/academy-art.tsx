import { polygonPoints } from '@/app/components/pattern/geometry';

// The academy bento's drawings: flat, wordless, in ink at low strength with one coral accent, drawn for the
// canvas and cream tiles. Decorative (aria-hidden). Server components; no state. Polygons rather than circles,
// so the section differs from the circle patterns elsewhere on the page.
//   Offer       watching (a play triangle, dashed) to working it out (a solid hexagon with a coral heart)
//   Strategy    a plan drawn out from one point to the corners of a hexagon
//   Experiment  a hypothesis (dashed square) and its test (solid square, coral dot)
//   Result      three bars rising, the last one coral

const SVG = 'h-full max-h-28 w-auto';
const LINE = { strokeWidth: 1.5, vectorEffect: 'non-scaling-stroke' } as const;

/** "Less watching. More working it out.": from a dashed play triangle to a solid hexagon. */
export function OfferArt() {
  return (
    <svg
      viewBox="0 0 480 280"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="h-full max-h-[320px] w-full"
    >
      <polygon
        points={polygonPoints(80, 140, 3, 60, 0)}
        strokeDasharray="4 5"
        {...LINE}
        className="stroke-foreground/30"
      />
      <path
        d="M164 140H242M228 126l14 14-14 14"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...LINE}
        className="stroke-foreground/40"
      />
      <polygon
        points={polygonPoints(372, 140, 6, 96, 0)}
        {...LINE}
        className="fill-foreground/[0.05] stroke-foreground/55"
      />
      <polygon
        points={polygonPoints(372, 140, 6, 58, 0)}
        {...LINE}
        className="stroke-foreground/30"
      />
      <polygon
        points={polygonPoints(372, 140, 6, 26, 0)}
        {...LINE}
        className="stroke-foreground/20"
      />
      <circle cx={372} cy={140} r={10} className="fill-primary" />
    </svg>
  );
}

/** "Find the strategy.": a plan drawn out from one point to the corners of a hexagon. */
export function StrategyArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <polygon
        points={polygonPoints(80, 50, 6, 46, 0)}
        strokeDasharray="3 4"
        {...LINE}
        className="stroke-foreground/25"
      />
      <polygon
        points={polygonPoints(80, 50, 6, 32, 0)}
        {...LINE}
        className="stroke-foreground/50"
      />
      <path
        d="M80 50L112 50M80 50L64 22.3M80 50L64 77.7"
        strokeLinecap="round"
        {...LINE}
        className="stroke-foreground/30"
      />
      <circle cx={80} cy={50} r={5} className="fill-primary" />
    </svg>
  );
}

/** "Run the experiment.": a hypothesis (dashed) and its test (solid, with a coral dot). */
export function ExperimentArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <rect
        x={20}
        y={26}
        width={48}
        height={48}
        rx={8}
        strokeDasharray="3 4"
        {...LINE}
        className="stroke-foreground/30"
      />
      <path
        d="M76 50H84M80 46l4 4-4 4"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...LINE}
        className="stroke-foreground/40"
      />
      <rect
        x={92}
        y={26}
        width={48}
        height={48}
        rx={8}
        {...LINE}
        className="fill-foreground/[0.05] stroke-foreground/55"
      />
      <circle cx={116} cy={50} r={6} className="fill-primary" />
    </svg>
  );
}

/** "Read the result.": three bars rising, the last one coral. */
export function ResultArt() {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path d="M24 84H136" {...LINE} className="stroke-foreground/20" />
      <rect x={36} y={56} width={22} height={28} rx={4} className="fill-foreground/20" />
      <rect x={69} y={38} width={22} height={46} rx={4} className="fill-foreground/35" />
      <rect x={102} y={16} width={22} height={68} rx={4} className="fill-primary" />
    </svg>
  );
}

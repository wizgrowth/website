// The loop as one wordless drawing: five circles on a ring, the first (where the work starts) in coral, and an
// arrowhead showing the way round. Flat strokes in the system's colours, decorative (aria-hidden), no state.

const LINE = {
  strokeWidth: 1.5,
  vectorEffect: 'non-scaling-stroke',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const CENTRE = 100;
const RADIUS = 70;
const NODES = 5;

/** A point on the ring, `turn` of the way round from the top (clockwise). */
function onRing(turn: number, radius = RADIUS) {
  const angle = -Math.PI / 2 + turn * 2 * Math.PI;
  return { x: CENTRE + radius * Math.cos(angle), y: CENTRE + radius * Math.sin(angle), angle };
}

const round = (value: number) => value.toFixed(1);

// An arrowhead on the ring halfway between the first and second circle, pointing clockwise.
function arrowhead() {
  const { x, y, angle } = onRing(0.5 / NODES);
  const tangent = { x: -Math.sin(angle), y: Math.cos(angle) };
  const normal = { x: -tangent.y, y: tangent.x };
  const back = { x: x - tangent.x * 8, y: y - tangent.y * 8 };
  const a = { x: back.x + normal.x * 5, y: back.y + normal.y * 5 };
  const b = { x: back.x - normal.x * 5, y: back.y - normal.y * 5 };
  return `M${round(a.x)} ${round(a.y)}L${round(x)} ${round(y)}L${round(b.x)} ${round(b.y)}`;
}

export function LoopArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="12 12 176 176"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <circle cx={CENTRE} cy={CENTRE} r={RADIUS} {...LINE} className="stroke-foreground/25" />
      <circle
        cx={CENTRE}
        cy={CENTRE}
        r="38"
        strokeDasharray="3 5"
        {...LINE}
        className="stroke-foreground/25"
      />
      <circle cx={CENTRE} cy={CENTRE} r="14" className="fill-foreground/10" />
      <path d={arrowhead()} {...LINE} className="stroke-foreground/50" />
      {Array.from({ length: NODES }, (_, index) => {
        const { x, y } = onRing(index / NODES);
        const first = index === 0;
        return (
          <g key={index}>
            <circle
              cx={round(x)}
              cy={round(y)}
              r="14"
              {...LINE}
              className={
                first ? 'fill-primary/25 stroke-primary' : 'fill-background stroke-foreground/50'
              }
            />
            <circle
              cx={round(x)}
              cy={round(y)}
              r="4"
              className={first ? 'fill-primary' : 'fill-foreground/40'}
            />
          </g>
        );
      })}
    </svg>
  );
}

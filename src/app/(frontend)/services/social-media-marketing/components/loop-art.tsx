// The conversation loop as a flat wheel on the dark band: four arcs with arrowheads running clockwise round a centre,
// four nodes between them (publish at the top, then listen, reply and learn), the arc that closes the loop back to
// the top in coral. No words. Decorative (aria-hidden); a server component.

const STROKE = 1.5;
const C = 160; // the centre of the 320 x 320 box
const R = 104; // the wheel's radius
const NODE = 24; // the radius of a node

const rad = (deg: number) => (deg * Math.PI) / 180;
const point = (deg: number, r = R) => ({
  x: C + r * Math.cos(rad(deg)),
  y: C + r * Math.sin(rad(deg)),
});
const fmt = (n: number) => n.toFixed(2);

/** The arc from the node at `from` to the one 90 degrees on (clockwise), stopping short of both, and its arrowhead. */
function arc(from: number) {
  const start = point(from + 17);
  const tip = point(from + 73);
  const base = point(from + 65);
  // The arrowhead: its tip on the wheel, its base 8 degrees back, 6 either side of the wheel (along the radius).
  const nx = Math.cos(rad(from + 65));
  const ny = Math.sin(rad(from + 65));
  const head = `M${fmt(tip.x)} ${fmt(tip.y)}L${fmt(base.x + nx * 6)} ${fmt(base.y + ny * 6)}L${fmt(base.x - nx * 6)} ${fmt(base.y - ny * 6)}Z`;
  const line = `M${fmt(start.x)} ${fmt(start.y)}A${R} ${R} 0 0 1 ${fmt(base.x)} ${fmt(base.y)}`;
  return { line, head };
}

// Top, right, bottom, left: publish, listen, reply, learn.
const NODES = [-90, 0, 90, 180] as const;

export function LoopWheel() {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="size-full max-h-[400px] max-w-[400px]"
    >
      <circle
        cx={C}
        cy={C}
        r="150"
        strokeWidth={STROKE}
        strokeDasharray="3 6"
        vectorEffect="non-scaling-stroke"
        className="stroke-on-dark/25"
      />
      <circle
        cx={C}
        cy={C}
        r="60"
        strokeWidth={STROKE}
        vectorEffect="non-scaling-stroke"
        className="fill-on-dark/5 stroke-on-dark/25"
      />
      <circle
        cx={C}
        cy={C}
        r="30"
        strokeWidth={STROKE}
        vectorEffect="non-scaling-stroke"
        className="stroke-on-dark/25"
      />
      <circle cx={C} cy={C} r="8" className="fill-on-dark/40" />
      {NODES.map((from, index) => {
        const { line, head } = arc(from);
        const closing = index === NODES.length - 1;
        return (
          <g key={from}>
            <path
              d={line}
              strokeWidth={STROKE}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className={closing ? 'stroke-primary' : 'stroke-on-dark/50'}
            />
            <path
              d={head}
              strokeWidth={STROKE}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              className={
                closing ? 'fill-primary stroke-primary' : 'fill-on-dark/50 stroke-on-dark/50'
              }
            />
          </g>
        );
      })}
      {NODES.map((deg) => {
        const { x, y } = point(deg);
        return (
          <circle
            key={deg}
            cx={fmt(x)}
            cy={fmt(y)}
            r={NODE}
            strokeWidth={STROKE}
            vectorEffect="non-scaling-stroke"
            className="fill-surface-dark stroke-on-dark/40"
          />
        );
      })}
      {/* Publish: an arrow leaving. */}
      <path
        d="M160 66V46M153 53L160 46L167 53"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-on-dark/60"
      />
      {/* Listen: sound arriving. */}
      <path
        d="M259 152a10 10 0 0 1 0 16M266 147a18 18 0 0 1 0 26"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-on-dark/60"
      />
      {/* Reply: a small bubble. */}
      <path
        d="M152 256H168A3 3 0 0 1 171 259V266A3 3 0 0 1 168 269H162L156 274V269H152A3 3 0 0 1 149 266V259A3 3 0 0 1 152 256Z"
        strokeWidth={STROKE}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-on-dark/60"
      />
      {/* Learn: rising bars. */}
      <path
        d="M49 167V160M56 167V153M63 167V146"
        strokeWidth={STROKE}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-on-dark/60"
      />
    </svg>
  );
}

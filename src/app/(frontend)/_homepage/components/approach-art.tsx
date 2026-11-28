// The three illustrations of the approach section, one per step, drawn for the dark band: flat strokes and
// fills in cream at low strength with one coral accent. No words, no patterns, decorative (aria-hidden).
// Server components; no state. Each is a metaphor for its step's journey (from, to):
//   Listen first    context to clarity      a noisy sound wave settling into one clear peak
//   Build together  strategy to action      blocks stacking up, the last one coral
//   Move forward    learning to momentum    circles growing along a rising path

const SVG = 'size-full max-h-[320px] max-w-[480px]';

// Heights of the 25 bars: the first twelve are noise (the context), the rest settle into a clean peak.
const NOISE = [34, 96, 52, 140, 28, 110, 64, 150, 40, 88, 120, 58];
const CLEAR = [60, 80, 100, 122, 142, 160, 142, 122, 100, 80, 60, 44, 34];
const PEAK = NOISE.length + 5;

/** "Listen first": a noisy sound wave settling into one clear peak. */
export function ListenArt() {
  const bars = [...NOISE, ...CLEAR];
  return (
    <svg viewBox="0 0 480 320" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      {bars.map((height, index) => {
        const tone =
          index === PEAK
            ? 'fill-primary'
            : index < NOISE.length
              ? 'fill-on-dark/25'
              : 'fill-on-dark/55';
        return (
          <rect
            key={index}
            x={24 + index * 18}
            y={160 - height / 2}
            width={8}
            height={height}
            rx={4}
            className={tone}
          />
        );
      })}
    </svg>
  );
}

// Columns of blocks: 1, 2, 3 and 4 high.
const BLOCK = 56;
const GAP = 10;
const COLUMNS = [1, 2, 3, 4] as const;

/** "Build together": blocks stacking up, drawn from a dashed outline to solid, the top one coral. */
export function BuildArt() {
  const left = (480 - (COLUMNS.length * BLOCK + (COLUMNS.length - 1) * GAP)) / 2;
  return (
    <svg viewBox="0 0 480 320" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      {COLUMNS.map((count, column) =>
        Array.from({ length: count }, (_, row) => {
          const top = column === COLUMNS.length - 1 && row === count - 1;
          const style = top
            ? 'fill-primary stroke-primary'
            : column === 0
              ? 'stroke-on-dark/30'
              : column === 1
                ? 'stroke-on-dark/40'
                : 'fill-on-dark/[0.06] stroke-on-dark/50';
          return (
            <rect
              key={`${column}:${row}`}
              x={left + column * (BLOCK + GAP)}
              y={284 - (row + 1) * BLOCK - row * GAP}
              width={BLOCK}
              height={BLOCK}
              rx={10}
              strokeWidth={1.5}
              strokeDasharray={column === 0 ? '4 5' : undefined}
              vectorEffect="non-scaling-stroke"
              className={style}
            />
          );
        }),
      )}
    </svg>
  );
}

// Circles along a rising path: [x, y, radius].
const PATH: readonly (readonly [number, number, number])[] = [
  [44, 250, 6],
  [104, 232, 9],
  [170, 208, 14],
  [246, 176, 20],
  [334, 138, 28],
  [420, 96, 38],
];

/** "Move forward": circles growing along a rising path, the last one coral. */
export function MoveArt() {
  return (
    <svg viewBox="0 0 480 320" fill="none" aria-hidden="true" focusable="false" className={SVG}>
      <path
        d="M44 250 C90 246 130 226 170 208 S290 160 334 138 S400 108 420 96"
        strokeWidth={1.5}
        strokeDasharray="3 6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-on-dark/25"
      />
      {PATH.map(([x, y, r], index) => {
        const last = index === PATH.length - 1;
        return (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={r}
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            className={
              last
                ? 'fill-primary/15 stroke-primary'
                : index < 3
                  ? 'fill-none stroke-on-dark/25'
                  : 'fill-none stroke-on-dark/50'
            }
          />
        );
      })}
      <circle cx={420} cy={96} r={5} className="fill-primary" />
    </svg>
  );
}

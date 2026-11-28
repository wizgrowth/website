import { cn } from '@/lib/utils';
import {
  CAIRO_PERIOD,
  cairoPentagons,
  polar,
  polygonPoints,
  snubSquareTiles,
  steps,
  type Point,
} from './geometry';

// The site's signature: circle geometry, the grids Islamic geometric design is built on (overlapping
// circles on a lattice, tangent rings, rosettes of circles), and polygon tilings (a honeycomb of hexagons,
// octagons with squares between them, plus triangles, squares, the Cairo tiling of pentagons, eight-pointed stars, Greek crosses, dodecagons, prayer-niche arches, six-pointed stars, tumbling blocks, herringbone brickwork, tilted pinwheel squares and hexagon-and-square florets). Drawn quietly, in the system's own colours:
// hairlines in cream (or ink, on a cream card), one soft coral accent, a faint tint. Meant to fill empty
// areas and sit behind a card, never to compete with it.
//
// Decorative: always aria-hidden. A server component; fills its (positioned) parent.

export type PatternKind =
  | 'beads'
  | 'bloom'
  | 'weave'
  | 'rings'
  | 'scales'
  | 'rosette'
  | 'triangles'
  | 'squares'
  | 'pentagons'
  | 'hexagons'
  | 'octagons'
  | 'stars'
  | 'crosses'
  | 'dodecagons'
  | 'niches'
  | 'hexagrams'
  | 'blocks'
  | 'herringbone'
  | 'pinwheels'
  | 'florets'
  | 'kagome'
  | 'twelvefold'
  | 'bunting'
  | 'quilt'
  | 'maze'
  | 'jali';
export type PatternTone = 'dark' | 'cream';

type GeometricPatternProps = {
  kind: PatternKind;
  /** The surface the pattern sits on: `dark` on `bg-surface-dark`, `cream` on `bg-card`. */
  tone?: PatternTone;
  /** The scale of a lattice, in px (its circle radius or pitch). Ignored by the rosette. */
  size?: number;
  /** Start the lattice at the middle of the box instead of its corner, so a circular frame is symmetric. */
  centered?: boolean;
  className?: string;
};

type Palette = {
  line: string;
  soft: string;
  tint: string;
  ground: string;
  accentLine: string;
  accentSoft: string;
  accent: string;
  dot: string;
};

const PALETTES: Record<PatternTone, Palette> = {
  dark: {
    line: 'stroke-on-dark/15',
    soft: 'fill-on-dark/[0.012]',
    tint: 'fill-surface-dark-elevated',
    ground: 'fill-surface-dark',
    accentLine: 'stroke-primary/50',
    accentSoft: 'fill-primary/15',
    accent: 'fill-primary',
    dot: 'fill-on-dark/25',
  },
  cream: {
    line: 'stroke-foreground/15',
    soft: 'fill-foreground/[0.012]',
    tint: 'fill-surface-cream',
    ground: 'fill-card',
    accentLine: 'stroke-primary/50',
    accentSoft: 'fill-primary/15',
    accent: 'fill-primary',
    dot: 'fill-foreground/25',
  },
};

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** One circle with a one-pixel hairline that stays one pixel when the SVG is scaled. */
function Ring({ cx, cy, r, className }: { cx: number; cy: number; r: number; className: string }) {
  return (
    <circle
      cx={cx.toFixed(2)}
      cy={cy.toFixed(2)}
      r={r.toFixed(2)}
      vectorEffect="non-scaling-stroke"
      strokeWidth={1}
      className={className}
    />
  );
}

/** The flower of life: circles on a hexagonal lattice, each centred on its neighbours' edges. Hairlines only. */
function Bloom({ r, p }: { r: number; p: Palette }) {
  const h = (r * Math.sqrt(3)) / 2;
  const nodes = range(-2, 4).flatMap((j) =>
    range(-2, 3).map((i) => ({ x: i * r + (j % 2 ? r / 2 : 0), y: j * h, key: `${i}:${j}` })),
  );
  return (
    <>
      {nodes.map((n) => (
        <Ring key={n.key} cx={n.x} cy={n.y} r={r} className={cn(p.soft, p.line)} />
      ))}
    </>
  );
}

/** Two square lattices of circles, half a step apart: cream lines crossed by coral ones. */
function Weave({ s, p }: { s: number; p: Palette }) {
  const r = s * Math.SQRT1_2;
  const cells = range(-1, 2).flatMap((j) => range(-1, 2).map((i) => ({ i, j })));
  return (
    <>
      {cells.map(({ i, j }) => (
        <g key={`${i}:${j}`}>
          <Ring cx={i * s} cy={j * s} r={r} className={cn('fill-none', p.line)} />
          <Ring
            cx={(i + 0.5) * s}
            cy={(j + 0.5) * s}
            r={r}
            className={cn('fill-none', p.accentLine)}
          />
        </g>
      ))}
    </>
  );
}

/** Tangent rings on a square lattice, tinted in a checkerboard, a coral dot in the tinted ones. */
function Rings({ s, p }: { s: number; p: Palette }) {
  const cells = range(-1, 2).flatMap((j) => range(-1, 2).map((i) => ({ i, j })));
  return (
    <>
      {cells.map(({ i, j }) => {
        const filled = (i + j) % 2 === 0;
        const cx = i * s;
        const cy = j * s;
        return (
          <g key={`${i}:${j}`}>
            <Ring cx={cx} cy={cy} r={s / 2} className={cn(filled ? p.tint : 'fill-none', p.line)} />
            <Ring cx={cx} cy={cy} r={s * 0.34} className={cn('fill-none', p.line)} />
            <Ring
              cx={cx}
              cy={cy}
              r={s * 0.18}
              className={cn(filled ? p.accentSoft : 'fill-none', p.line)}
            />
            {filled ? <circle cx={cx} cy={cy} r={s * 0.05} className={p.accent} /> : null}
          </g>
        );
      })}
    </>
  );
}

/**
 * Beads: circles that only touch, on a hexagonal lattice. Nothing overlaps, so it is the quietest kind:
 * a hairline circle with a dot at its centre, every other row tinted coral.
 */
function Beads({ r, p }: { r: number; p: Palette }) {
  const h = r * Math.sqrt(3);
  const nodes: { x: number; y: number; tinted: boolean }[] = [
    ...[0, 2 * r].flatMap((x) => [0, 2 * h].map((y) => ({ x, y, tinted: false }))),
    ...[-r, r, 3 * r].map((x) => ({ x, y: h, tinted: true })),
  ];
  return (
    <>
      {nodes.map((n) => (
        <g key={`${n.x}:${n.y}`}>
          <Ring
            cx={n.x}
            cy={n.y}
            r={r - 0.5}
            className={cn(n.tinted ? p.accentSoft : 'fill-none', p.line)}
          />
          <circle cx={n.x} cy={n.y} r={r * 0.1} className={p.dot} />
        </g>
      ))}
    </>
  );
}

/** Overlapping scales: rows of circles, each row covering the one above, three rings in each. */
function Scales({ r, p }: { r: number; p: Palette }) {
  const rows = range(-2, 6);
  return (
    <>
      {rows.flatMap((j) =>
        range(-1, 2).map((i) => {
          const cx = i * 2 * r + (j % 2 ? r : 0);
          const cy = j * r * 0.5;
          const accent = ((j % 4) + 4) % 4 === 0;
          return (
            <g key={`${i}:${j}`}>
              <Ring cx={cx} cy={cy} r={r} className={cn(p.ground, p.line)} />
              <Ring cx={cx} cy={cy} r={r * 0.68} className={cn('fill-none', p.line)} />
              <Ring
                cx={cx}
                cy={cy}
                r={r * 0.36}
                className={cn('fill-none', accent ? p.accentLine : p.line)}
              />
            </g>
          );
        }),
      )}
    </>
  );
}

/** A rosette of circles: twelve overlapping petals round a coral centre, with a ring of small circles. */
function Rosette({ p }: { p: Palette }) {
  const R = 100;
  return (
    <>
      {steps(12).map((a) => {
        const c = polar(0, 0, R * 0.5, a);
        return <Ring key={a} cx={c.x} cy={c.y} r={R * 0.5} className={cn(p.soft, p.line)} />;
      })}
      {steps(12, Math.PI / 12).map((a, k) => {
        const c = polar(0, 0, R * 0.86, a);
        return (
          <Ring
            key={a}
            cx={c.x}
            cy={c.y}
            r={R * 0.14}
            className={cn(k % 2 ? p.accentSoft : 'fill-none', p.accentLine)}
          />
        );
      })}
      <Ring cx={0} cy={0} r={R * 1.02} className={cn('fill-none', p.line)} />
      <Ring cx={0} cy={0} r={R * 0.5} className={cn('fill-none', p.line)} />
      <circle r={R * 0.14} className={cn(p.accent, 'opacity-90')} />
    </>
  );
}

/** One hairline polygon, one pixel at any scale. */
function Poly({ points, className }: { points: string; className: string }) {
  return (
    <polygon
      points={points}
      vectorEffect="non-scaling-stroke"
      strokeWidth={1}
      strokeLinejoin="round"
      className={className}
    />
  );
}

/**
 * Triangles: the triangular tiling, equilateral triangles sharing their edges. One up-pointing triangle in
 * three is tinted coral. `s` is the side.
 */
function Triangles({ s, p }: { s: number; p: Palette }) {
  const h = (s * Math.sqrt(3)) / 2;
  const cells = range(-1, 6).flatMap((row) =>
    range(-2, 4).map((col) => {
      const x = col * s + (((row % 2) + 2) % 2) * (s / 2);
      const top = row * h;
      const bottom = top + h;
      return {
        key: `${col}:${row}`,
        up: `${x},${bottom} ${x + s},${bottom} ${x + s / 2},${top}`,
        down: `${x + s / 2},${top} ${x + (3 * s) / 2},${top} ${x + s},${bottom}`,
        tinted: (((col + row) % 3) + 3) % 3 === 0,
      };
    }),
  );
  return (
    <>
      {cells.map((cell) => (
        <g key={cell.key}>
          <Poly points={cell.up} className={cn(cell.tinted ? p.accentSoft : 'fill-none', p.line)} />
          <Poly points={cell.down} className={cn('fill-none', p.line)} />
        </g>
      ))}
    </>
  );
}

/**
 * Squares: a grid of squares, each with a diamond joining the middles of its sides. Alternate squares are
 * tinted coral and take the coral hairline. `s` is the side.
 */
function Squares({ s, p }: { s: number; p: Palette }) {
  const cells = range(-1, 2).flatMap((row) =>
    range(-1, 2).map((col) => ({
      key: `${col}:${row}`,
      x: col * s,
      y: row * s,
      tinted: (((col + row) % 2) + 2) % 2 === 0,
    })),
  );
  return (
    <>
      {cells.map((cell) => (
        <g key={cell.key}>
          <Poly
            points={polygonPoints(cell.x + s / 2, cell.y + s / 2, 4, s / Math.SQRT2, Math.PI / 4)}
            className={cn(cell.tinted ? p.accentSoft : 'fill-none', p.line)}
          />
          <Poly
            points={polygonPoints(cell.x + s / 2, cell.y + s / 2, 4, s / 2, 0)}
            className={cn('fill-none', cell.tinted ? p.accentLine : p.line)}
          />
        </g>
      ))}
    </>
  );
}

/**
 * Pentagons: the Cairo tiling, congruent pentagons that fit together with no gaps (regular pentagons cannot
 * tile). One orientation in four is tinted coral. `s` is the side of the squares it is built from.
 */
function Pentagons({ s, p }: { s: number; p: Palette }) {
  return (
    <>
      {cairoPentagons().map((pentagon, index) => (
        <Poly
          key={index}
          points={pentagon.points
            .map((q) => `${(q.x * s).toFixed(2)},${(q.y * s).toFixed(2)}`)
            .join(' ')}
          className={cn(pentagon.tinted ? p.accentSoft : 'fill-none', p.line)}
        />
      ))}
    </>
  );
}

/**
 * A honeycomb: pointy-top hexagons that share their edges, so nothing overlaps. One cell in three is tinted
 * coral and carries a smaller hexagon; the rest are hairlines. `r` is the hexagon's circumradius.
 */
function Hexagons({ r, p }: { r: number; p: Palette }) {
  const w = Math.sqrt(3) * r;
  const cells = range(-1, 3).flatMap((row) =>
    range(-4, 4).map((col) => ({
      key: `${col}:${row}`,
      x: w * (col + row / 2),
      y: 1.5 * r * row,
      tinted: (((col - row) % 3) + 3) % 3 === 0,
    })),
  );
  return (
    <>
      {cells.map((cell) => (
        <g key={cell.key}>
          <Poly
            points={polygonPoints(cell.x, cell.y, 6, r, -Math.PI / 2)}
            className={cn(cell.tinted ? p.accentSoft : 'fill-none', p.line)}
          />
          {cell.tinted ? (
            <Poly
              points={polygonPoints(cell.x, cell.y, 6, r * 0.5, -Math.PI / 2)}
              className={cn('fill-none', p.accentLine)}
            />
          ) : null}
        </g>
      ))}
    </>
  );
}

/**
 * Octagons and squares, the classic 4.8.8 tiling: octagons on a square lattice with a small diamond in each
 * gap. The diamonds are tinted coral; each octagon carries a smaller one turned by 22.5 degrees. `s` is the
 * side of every polygon.
 */
function Octagons({ s, p }: { s: number; p: Palette }) {
  const a = s * (1 + Math.SQRT2);
  const octagonRadius = s / (2 * Math.sin(Math.PI / 8));
  const squareRadius = s / Math.SQRT2;
  const corners = [
    [0, 0],
    [a, 0],
    [0, a],
    [a, a],
  ] as const;
  return (
    <>
      {corners.map(([x, y]) => (
        <g key={`${x}:${y}`}>
          <Poly
            points={polygonPoints(x, y, 8, octagonRadius, Math.PI / 8)}
            className={cn(p.soft, p.line)}
          />
          <Poly
            points={polygonPoints(x, y, 8, octagonRadius * 0.6, 0)}
            className={cn('fill-none', p.line)}
          />
        </g>
      ))}
      <Poly
        points={polygonPoints(a / 2, a / 2, 4, squareRadius, 0)}
        className={cn(p.accentSoft, p.accentLine)}
      />
    </>
  );
}

/**
 * Eight-pointed stars: each is one star outline (the shape two squares make when one is turned 45 degrees), with
 * its tips touching the next star's along the axes. A small square in every gap, between four stars, is tinted
 * coral. `r` is the distance from a star's centre to its tips (half the distance between star centres).
 */
function Stars({ r, p }: { r: number; p: Palette }) {
  const inner = (r * Math.SQRT1_2) / Math.cos(Math.PI / 8);
  const star = Array.from({ length: 16 }, (_, k) =>
    polar(r, r, k % 2 === 0 ? r : inner, (k * Math.PI) / 8),
  )
    .map((q) => `${q.x.toFixed(2)},${q.y.toFixed(2)}`)
    .join(' ');
  const gap = r * (1 - Math.SQRT1_2);
  const corners = [
    [0, 0],
    [2 * r, 0],
    [0, 2 * r],
    [2 * r, 2 * r],
  ] as const;
  return (
    <>
      <Poly points={star} className={cn(p.soft, p.line)} />
      {corners.map(([x, y]) => (
        <Poly
          key={`${x}:${y}`}
          points={polygonPoints(x, y, 4, gap * Math.SQRT2, Math.PI / 4)}
          className={cn(p.accentSoft, p.accentLine)}
        />
      ))}
    </>
  );
}

/**
 * Crosses: the tiling of the plane by Greek crosses (five unit squares each), each one the next shifted by
 * (2, 1) or (-1, 2). One cross in five is tinted coral and carries its centre square. `u` is the side of the
 * unit square.
 */
function Crosses({ u, p }: { u: number; p: Palette }) {
  const outline = [
    [1, 0],
    [2, 0],
    [2, 1],
    [3, 1],
    [3, 2],
    [2, 2],
    [2, 3],
    [1, 3],
    [1, 2],
    [0, 2],
    [0, 1],
    [1, 1],
  ] as const;
  const crosses = range(-4, 4)
    .flatMap((i) => range(-4, 4).map((j) => ({ i, j, x: 2 * i - j, y: i + 2 * j })))
    .filter((c) => c.x > -3 && c.x < 5 && c.y > -3 && c.y < 5)
    .map((c) => ({ ...c, tinted: (((c.i + 2 * c.j) % 5) + 5) % 5 === 0 }));
  const points = (x: number, y: number) =>
    outline
      .map(([px, py]) => `${((x + px) * u).toFixed(2)},${((y + py) * u).toFixed(2)}`)
      .join(' ');
  return (
    <>
      {crosses.map((c) => (
        <g key={`${c.i}:${c.j}`}>
          <Poly
            points={points(c.x, c.y)}
            className={cn(c.tinted ? p.accentSoft : 'fill-none', p.line)}
          />
          {c.tinted ? (
            <Poly
              points={`${(c.x + 1) * u},${(c.y + 1) * u} ${(c.x + 2) * u},${(c.y + 1) * u} ${(c.x + 2) * u},${(c.y + 2) * u} ${(c.x + 1) * u},${(c.y + 2) * u}`}
              className={cn('fill-none', p.accentLine)}
            />
          ) : null}
        </g>
      ))}
    </>
  );
}

/**
 * Dodecagons and triangles, the 3.12.12 tiling: twelve-sided cells that share their edges on a hexagonal lattice,
 * with an equilateral triangle in every gap (tinted coral). Large, quiet cells. `r` is the distance from a cell's
 * centre to its corners.
 */
function Dodecagons({ r, p }: { r: number; p: Palette }) {
  const apothem = r * Math.cos(Math.PI / 12);
  const d = 2 * apothem;
  const h = (d * Math.sqrt(3)) / 2;
  const side = 2 * r * Math.sin(Math.PI / 12);
  const rho = side / Math.sqrt(3);
  const cells = range(-2, 3).flatMap((j) =>
    range(-3, 2).map((i) => ({ i, j, x: i * d + (j * d) / 2, y: j * h })),
  );
  const near = (x: number, y: number, m: number) => x > -m && x < d + m && y > -m && y < 2 * h + m;
  return (
    <>
      {cells
        .filter((c) => near(c.x, c.y, r))
        .map((c) => (
          <Poly
            key={`d${c.i}:${c.j}`}
            points={polygonPoints(c.x, c.y, 12, r, Math.PI / 12)}
            className={cn(p.soft, p.line)}
          />
        ))}
      {cells
        .flatMap((c) => [
          { key: `u${c.i}:${c.j}`, x: c.x + d / 2, y: c.y + h / 3, turn: Math.PI / 2 },
          { key: `n${c.i}:${c.j}`, x: c.x + d, y: c.y + (2 * h) / 3, turn: -Math.PI / 2 },
        ])
        .filter((t) => near(t.x, t.y, rho))
        .map((t) => (
          <Poly
            key={t.key}
            points={polygonPoints(t.x, t.y, 3, rho, t.turn)}
            className={cn(p.accentSoft, p.accentLine)}
          />
        ))}
    </>
  );
}

/**
 * Niches: rows of pointed arches (the shape of a prayer niche) laid like bricks, each row half an arch along from the
 * one below, with the small corner pieces above each arch tinted coral. `u` is half the width of an arch.
 */
function Niches({ u, p }: { u: number; p: Palette }) {
  const w = 2 * u;
  const h = 3 * u;
  const k = h * 0.42;
  const arch = (x: number, y: number) =>
    `M${x},${y + h}V${y + k}Q${x},${y + k * 0.3} ${x + w / 2},${y}Q${x + w},${y + k * 0.3} ${x + w},${y + k}V${y + h}Z`;
  const spandrels = (x: number, y: number) =>
    `M${x},${y + k}Q${x},${y + k * 0.3} ${x + w / 2},${y}H${x}ZM${x + w},${y + k}Q${x + w},${y + k * 0.3} ${x + w / 2},${y}H${x + w}Z`;
  const cells = [
    { x: 0, y: 0 },
    { x: -w / 2, y: h },
    { x: w / 2, y: h },
    { x: 0, y: 2 * h },
    { x: -w, y: 0 },
    { x: w, y: 0 },
  ];
  return (
    <>
      {cells.map((c) => (
        <g key={`${c.x}:${c.y}`}>
          <path
            d={spandrels(c.x, c.y)}
            vectorEffect="non-scaling-stroke"
            className={cn(p.accentSoft, 'stroke-none')}
          />
          <path
            d={arch(c.x, c.y)}
            vectorEffect="non-scaling-stroke"
            strokeWidth={1}
            strokeLinejoin="round"
            className={cn(p.soft, p.line)}
          />
        </g>
      ))}
    </>
  );
}

/**
 * Hexagrams: six-pointed stars, each one outline (two triangles, one turned upside down), their tips touching along the
 * six lattice directions, with a small coral ring in every gap. `r` is the distance from a star's centre to its tips.
 */
function Hexagrams({ r, p }: { r: number; p: Palette }) {
  const inner = r / Math.sqrt(3);
  const d = 2 * r;
  const h = r * Math.sqrt(3);
  const star = (cx: number, cy: number) =>
    Array.from({ length: 12 }, (_, k) => polar(cx, cy, k % 2 === 0 ? r : inner, (k * Math.PI) / 6))
      .map((q) => `${q.x.toFixed(2)},${q.y.toFixed(2)}`)
      .join(' ');
  const centres = range(-2, 3).flatMap((j) =>
    range(-3, 2).map((i) => ({ i, j, x: i * d + j * r, y: j * h })),
  );
  const near = (x: number, y: number, m: number) => x > -m && x < d + m && y > -m && y < 2 * h + m;
  return (
    <>
      {centres
        .filter((c) => near(c.x, c.y, r))
        .map((c) => (
          <Poly key={`s${c.i}:${c.j}`} points={star(c.x, c.y)} className={cn(p.soft, p.line)} />
        ))}
      {centres
        .flatMap((c) => [
          { key: `a${c.i}:${c.j}`, x: c.x + r, y: c.y + h / 3 },
          { key: `b${c.i}:${c.j}`, x: c.x + 2 * r, y: c.y + (2 * h) / 3 },
        ])
        .filter((t) => near(t.x, t.y, r * 0.2))
        .map((t) => (
          <Ring
            key={t.key}
            cx={t.x}
            cy={t.y}
            r={r * 0.14}
            className={cn(p.accentSoft, p.accentLine)}
          />
        ))}
    </>
  );
}

/**
 * Blocks: the rhombille tiling ("tumbling blocks"), each hexagon cut into three rhombi that meet at its centre, so the
 * lattice reads as a stack of cubes. One face of every cube is tinted coral, one a shade of the surface, one left
 * open. `r` is the hexagon's circumradius.
 */
function Blocks({ r, p }: { r: number; p: Palette }) {
  const w = Math.sqrt(3) * r;
  const hexes = range(-1, 3)
    .flatMap((row) =>
      range(-3, 3).map((col) => ({
        key: `${col}:${row}`,
        x: w * (col + row / 2),
        y: 1.5 * r * row,
      })),
    )
    .filter((c) => c.x > -r && c.x < w + r && c.y > -r && c.y < 4 * r);
  const faces = [p.accentSoft, p.tint, 'fill-none'];
  return (
    <>
      {hexes.map((c) => {
        const v = steps(6, -Math.PI / 2).map((a) => polar(c.x, c.y, r, a));
        return [0, 2, 4].map((k, face) => (
          <Poly
            key={`${c.key}:${k}`}
            points={[c, v[k], v[k + 1], v[(k + 2) % 6]]
              .map((q) => `${q.x.toFixed(2)},${q.y.toFixed(2)}`)
              .join(' ')}
            className={cn(faces[face], p.line)}
          />
        ));
      })}
    </>
  );
}

/**
 * Herringbone: bricks twice as long as they are wide, laid in a zigzag, each horizontal brick with a vertical one
 * standing on its left end. One vertical brick in two along the staircase is tinted coral. `u` is the brick's width
 * (its length is 2u).
 */
function Herringbone({ u, p }: { u: number; p: Palette }) {
  const period = 4 * u;
  const bricks = range(0, 3).flatMap((m) =>
    range(-1, 1).flatMap((i) =>
      range(-1, 1).flatMap((j) => {
        const x = (m + 4 * i) * u;
        const y = (m + 4 * j) * u;
        return [
          { key: `h${m}:${i}:${j}`, x, y, w: 2 * u, h: u, tinted: false },
          { key: `v${m}:${i}:${j}`, x, y: y + u, w: u, h: 2 * u, tinted: m % 2 === 0 },
        ];
      }),
    ),
  );
  return (
    <>
      {bricks
        .filter((b) => b.x < period && b.x + b.w > 0 && b.y < period && b.y + b.h > 0)
        .map((b) => (
          <Poly
            key={b.key}
            points={`${b.x},${b.y} ${b.x + b.w},${b.y} ${b.x + b.w},${b.y + b.h} ${b.x},${b.y + b.h}`}
            className={cn(b.tinted ? p.accentSoft : 'fill-none', b.tinted ? p.accentLine : p.line)}
          />
        ))}
    </>
  );
}

/**
 * Pinwheels: the snub square tiling, squares turned 15 degrees one way and the other in a checkerboard, touching at
 * their corners, with an equilateral triangle in every gap. The squares turned one way are tinted coral. `s` is the
 * side of a square.
 */
function Pinwheels({ s, p }: { s: number; p: Palette }) {
  const { squares, triangles } = snubSquareTiles();
  const points = (corners: Point[]) =>
    corners.map((q) => `${(q.x * s).toFixed(2)},${(q.y * s).toFixed(2)}`).join(' ');
  return (
    <>
      {squares.map((square, index) => (
        <Poly
          key={`s${index}`}
          points={points(square.corners)}
          className={cn(
            square.tilted ? p.accentSoft : 'fill-none',
            square.tilted ? p.accentLine : p.line,
          )}
        />
      ))}
      {triangles.map((triangle, index) => (
        <Poly key={`t${index}`} points={points(triangle)} className={cn('fill-none', p.line)} />
      ))}
    </>
  );
}

/**
 * Florets: the 3.4.6.4 tiling. A hexagon with a square on each of its six edges (the petals) and an equilateral
 * triangle in every gap between squares; the triangles are tinted coral. `e` is the edge every polygon shares.
 */
function Florets({ e, p }: { e: number; p: Palette }) {
  const d = (Math.sqrt(3) + 1) * e;
  const lattice = (i: number, j: number): Point => ({
    x: (i + j / 2) * d,
    y: (j * d * Math.sqrt(3)) / 2,
  });
  const width = d;
  const height = d * Math.sqrt(3);
  const near = (c: Point) => c.x > -e && c.x < width + e && c.y > -e && c.y < height + e;
  const cells = range(-3, 3).flatMap((j) => range(-3, 3).map((i) => ({ i, j, c: lattice(i, j) })));
  const mid = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  return (
    <>
      {cells.flatMap(({ i, j, c }) => {
        const a = lattice(i + 1, j);
        const b = lattice(i, j + 1);
        const ab = lattice(i + 1, j + 1);
        const back = lattice(i - 1, j + 1);
        const shapes: { key: string; points: string; tint: boolean; centre: Point }[] = [];
        shapes.push({
          key: `h${i}:${j}`,
          centre: c,
          tint: false,
          points: polygonPoints(c.x, c.y, 6, e, Math.PI / 6),
        });
        // a square on each of the three edges that run forward from this hexagon
        for (const [n, name] of [
          [a, 'a'],
          [b, 'b'],
          [back, 'c'],
        ] as const) {
          const m = mid(c, n);
          const angle = Math.atan2(n.y - c.y, n.x - c.x);
          shapes.push({
            key: `${name}${i}:${j}`,
            centre: m,
            tint: false,
            points: polygonPoints(m.x, m.y, 4, e / Math.SQRT2, angle + Math.PI / 4),
          });
        }
        // the two triangles of the lattice cell (c, a, b) and (a, b, ab)
        const up = { x: (c.x + a.x + b.x) / 3, y: (c.y + a.y + b.y) / 3 };
        const down = { x: (a.x + b.x + ab.x) / 3, y: (a.y + b.y + ab.y) / 3 };
        shapes.push({
          key: `u${i}:${j}`,
          centre: up,
          tint: true,
          points: polygonPoints(up.x, up.y, 3, e / Math.sqrt(3), (7 * Math.PI) / 6),
        });
        shapes.push({
          key: `d${i}:${j}`,
          centre: down,
          tint: true,
          points: polygonPoints(down.x, down.y, 3, e / Math.sqrt(3), Math.PI / 6),
        });
        return shapes
          .filter((shape) => near(shape.centre))
          .map((shape) => (
            <Poly
              key={shape.key}
              points={shape.points}
              className={cn(
                shape.tint ? p.accentSoft : 'fill-none',
                shape.tint ? p.accentLine : p.line,
              )}
            />
          ));
      })}
    </>
  );
}

/**
 * Kagome: the 3.6.3.6 tiling (the trihexagonal tiling). Hexagons touch at their corners and the gaps between them
 * are equilateral triangles, so the lattice reads as a net of six-pointed stars. The triangles that point up are
 * tinted coral. `e` is the edge of every polygon.
 */
function Kagome({ e, p }: { e: number; p: Palette }) {
  const h = (e * Math.sqrt(3)) / 2;
  const width = 2 * e;
  const height = 4 * h;
  const cells = range(-2, 3).flatMap((j) =>
    range(-3, 2).map((i) => ({ i, j, x: 2 * e * i + e * j, y: 2 * h * j })),
  );
  const near = (x: number, y: number, m: number) =>
    x > -m && x < width + m && y > -m && y < height + m;
  return (
    <>
      {cells
        .filter((c) => near(c.x, c.y, e))
        .map((c) => (
          <g key={`h${c.i}:${c.j}`}>
            <Poly points={polygonPoints(c.x, c.y, 6, e, 0)} className={cn(p.tint, p.line)} />
            <Poly
              points={polygonPoints(c.x, c.y, 6, e * 0.5, Math.PI / 6)}
              className={cn('fill-none', p.line)}
            />
          </g>
        ))}
      {cells
        .flatMap((c) => [
          { key: `a${c.i}:${c.j}`, x: c.x + e, y: c.y + (2 * h) / 3, up: true },
          { key: `b${c.i}:${c.j}`, x: c.x + 2 * e, y: c.y + (4 * h) / 3, up: false },
        ])
        .filter((t) => near(t.x, t.y, e))
        .map((t) => (
          <Poly
            key={t.key}
            points={polygonPoints(t.x, t.y, 3, e / Math.sqrt(3), t.up ? -Math.PI / 2 : Math.PI / 2)}
            className={cn(t.up ? p.accentSoft : 'fill-none', t.up ? p.accentLine : p.line)}
          />
        ))}
    </>
  );
}

/**
 * Twelvefold: the 4.6.12 tiling. Large twelve-sided cells (each carrying a smaller tinted one) touch their neighbours
 * across a square; a hexagon sits between every three. The squares are tinted coral. `e` is the edge of every polygon.
 */
function Twelvefold({ e, p }: { e: number; p: Palette }) {
  const R = e / (2 * Math.sin(Math.PI / 12));
  const D = e * (3 + Math.sqrt(3));
  const width = D;
  const height = D * Math.sqrt(3);
  const lattice = (i: number, j: number): Point => ({
    x: (i + j / 2) * D,
    y: (j * D * Math.sqrt(3)) / 2,
  });
  const near = (c: Point, m: number) => c.x > -m && c.x < width + m && c.y > -m && c.y < height + m;
  const cells = range(-3, 3).flatMap((j) => range(-4, 3).map((i) => ({ i, j, c: lattice(i, j) })));
  return (
    <>
      {cells.flatMap(({ i, j, c }) => {
        const shapes: {
          key: string;
          points: string;
          at: Point;
          kind: 'big' | 'inner' | 'hex' | 'square';
        }[] = [];
        shapes.push({
          key: `d${i}:${j}`,
          at: c,
          kind: 'big',
          points: polygonPoints(c.x, c.y, 12, R, Math.PI / 12),
        });
        shapes.push({
          key: `n${i}:${j}`,
          at: c,
          kind: 'inner',
          points: polygonPoints(c.x, c.y, 12, R * 0.5, 0),
        });
        // a square across each of the three edges that run forward from this cell
        for (const [di, dj, name] of [
          [1, 0, 'a'],
          [0, 1, 'b'],
          [-1, 1, 'c'],
        ] as const) {
          const n = lattice(i + di, j + dj);
          const m = { x: (c.x + n.x) / 2, y: (c.y + n.y) / 2 };
          const angle = Math.atan2(n.y - c.y, n.x - c.x);
          shapes.push({
            key: `s${name}${i}:${j}`,
            at: m,
            kind: 'square',
            points: polygonPoints(m.x, m.y, 4, e / Math.SQRT2, angle + Math.PI / 4),
          });
        }
        // a hexagon at the middle of each of the two triangles of the lattice cell
        const a = lattice(i + 1, j);
        const b = lattice(i, j + 1);
        const ab = lattice(i + 1, j + 1);
        const up = { x: (c.x + a.x + b.x) / 3, y: (c.y + a.y + b.y) / 3 };
        const down = { x: (a.x + b.x + ab.x) / 3, y: (a.y + b.y + ab.y) / 3 };
        shapes.push({
          key: `u${i}:${j}`,
          at: up,
          kind: 'hex',
          points: polygonPoints(up.x, up.y, 6, e, 0),
        });
        shapes.push({
          key: `w${i}:${j}`,
          at: down,
          kind: 'hex',
          points: polygonPoints(down.x, down.y, 6, e, 0),
        });
        return shapes
          .filter((shape) => near(shape.at, R))
          .map((shape) => (
            <Poly
              key={shape.key}
              points={shape.points}
              className={cn(
                shape.kind === 'square' && cn(p.accentSoft, p.accentLine),
                shape.kind === 'inner' && cn(p.tint, p.line),
                (shape.kind === 'big' || shape.kind === 'hex') && cn(p.soft, p.line),
              )}
            />
          ));
      })}
    </>
  );
}

/**
 * Bunting: the elongated triangular tiling (3.3.3.4.4). A row of squares, then a row of triangles pointing up and
 * down in turn, then squares again, each square row half a square along from the last. The triangles that point down
 * are tinted coral. `e` is the edge of every polygon.
 */
function Bunting({ e, p }: { e: number; p: Palette }) {
  const h = (e * Math.sqrt(3)) / 2;
  const band = e + h;
  const rows = range(-1, 3);
  const cols = range(-1, 2);
  return (
    <>
      {rows.flatMap((row) =>
        cols.flatMap((col) => {
          const y = row * band;
          const shift = row % 2 === 0 ? 0 : e / 2;
          const x = col * e + shift;
          return [
            <Poly
              key={`s${row}:${col}`}
              points={`${x},${y} ${x + e},${y} ${x + e},${y + e} ${x},${y + e}`}
              className={cn(p.soft, p.line)}
            />,
            <Poly
              key={`d${row}:${col}`}
              points={`${x},${y + e} ${x + e},${y + e} ${x + e / 2},${y + e + h}`}
              className={cn(p.accentSoft, p.accentLine)}
            />,
            <Poly
              key={`u${row}:${col}`}
              points={`${x + e / 2},${y + e + h} ${x + (3 * e) / 2},${y + e + h} ${x + e},${y + e}`}
              className={cn('fill-none', p.line)}
            />,
          ];
        }),
      )}
    </>
  );
}

/**
 * Quilt: the Pythagorean tiling, squares of two sizes (three units and two) that fit with no gaps, each large square
 * with a small one on its right, the whole lattice turned by the ratio of the two. The small squares are tinted
 * coral. `u` is the unit; the pattern repeats every 13 units.
 */
function Quilt({ u, p }: { u: number; p: Palette }) {
  const big = 3 * u;
  const small = 2 * u;
  const period = 13 * u;
  const cells = range(-8, 8).flatMap((m) =>
    range(-8, 8).map((n) => ({ m, n, x: m * 3 * u - n * 2 * u, y: m * 2 * u + n * 3 * u })),
  );
  const near = (x: number, y: number) =>
    x > -big && x < period + big && y > -big && y < period + big;
  return (
    <>
      {cells
        .filter((c) => near(c.x, c.y))
        .flatMap((c) => [
          <Poly
            key={`b${c.m}:${c.n}`}
            points={`${c.x},${c.y} ${c.x + big},${c.y} ${c.x + big},${c.y + big} ${c.x},${c.y + big}`}
            className={cn(p.soft, p.line)}
          />,
          <Poly
            key={`s${c.m}:${c.n}`}
            points={`${c.x + big},${c.y} ${c.x + big + small},${c.y} ${c.x + big + small},${c.y + small} ${c.x + big},${c.y + small}`}
            className={cn(p.accentSoft, p.accentLine)}
          />,
        ])}
    </>
  );
}

// ---- The maze ---------------------------------------------------------------------------------------------
// A Truchet maze: a grid of square cells, each holding two quarter-circle arcs that join the middles of its sides
// (either the top-left and bottom-right corners' arcs, or the top-right and bottom-left ones), so the arcs of
// neighbouring cells meet and the lines wander and close into loops. Which way each cell is turned comes from a
// seeded generator, so the drawing is the same on the server and in the browser and the same on every page. One
// path through it is traced in coral: it enters at the edge, winds toward the middle and stops at a coral point.
// Unlike the other kinds it is one drawing (like the rosette), not a tile that repeats: the thread must exist once.

const MAZE_N = 36;
const MAZE_U = 16;
// Sides of a cell: 0 top, 1 right, 2 bottom, 3 left.
type MazeStep = { i: number; j: number; from: number; to: number };

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A cell turned one way joins top with left and right with bottom; turned the other way, top with right and bottom with left.
const MAZE_PARTNER = [
  [3, 2, 1, 0], // not flipped: top-left, right-bottom
  [1, 0, 3, 2], // flipped: top-right, bottom-left
] as const;
const STEP: Record<number, [number, number]> = { 0: [0, -1], 1: [1, 0], 2: [0, 1], 3: [-1, 0] };

function buildMaze() {
  for (let seed = 404; seed < 4040; seed++) {
    const rand = seeded(seed);
    const flip = Array.from({ length: MAZE_N * MAZE_N }, () => (rand() < 0.5 ? 1 : 0));
    const at = (i: number, j: number) => flip[j * MAZE_N + i];
    const mid = MAZE_N / 2;
    let best: MazeStep[] | null = null;
    // Try every way in along the four edges; keep the longest thread that ends at the middle without leaving the grid.
    const starts: MazeStep[] = [];
    for (let k = 0; k < MAZE_N; k++) {
      starts.push({ i: 0, j: k, from: 3, to: 0 });
      starts.push({ i: MAZE_N - 1, j: k, from: 1, to: 0 });
      starts.push({ i: k, j: 0, from: 0, to: 0 });
      starts.push({ i: k, j: MAZE_N - 1, from: 2, to: 0 });
    }
    for (const start of starts) {
      const path: MazeStep[] = [];
      const seen = new Set<string>();
      let { i, j, from } = start;
      while (i >= 0 && j >= 0 && i < MAZE_N && j < MAZE_N && path.length < 160) {
        const key = `${i}:${j}:${from}`;
        if (seen.has(key)) break;
        seen.add(key);
        const to = MAZE_PARTNER[at(i, j)][from];
        path.push({ i, j, from, to });
        const [di, dj] = STEP[to];
        i += di;
        j += dj;
        from = (to + 2) % 4;
        const last = path[path.length - 1];
        const near = Math.abs(last.i - mid) <= 1 && Math.abs(last.j - mid) <= 1;
        if (near && path.length >= 34 && (!best || path.length > best.length)) best = [...path];
      }
    }
    if (best) return { flip, thread: best };
  }
  return { flip: [] as number[], thread: [] as MazeStep[] };
}

const MAZE = buildMaze();

/** The quarter arc that joins two sides of a cell, as an SVG path segment. */
function mazeArc(i: number, j: number, a: number, b: number) {
  const u = MAZE_U;
  const x = i * u;
  const y = j * u;
  const r = u / 2;
  const point = (side: number) =>
    side === 0
      ? [x + r, y]
      : side === 1
        ? [x + u, y + r]
        : side === 2
          ? [x + r, y + u]
          : [x, y + r];
  const [x1, y1] = point(a);
  const [x2, y2] = point(b);
  // The arc is centred on the corner the two sides share; its direction follows from which corner that is.
  const corner = new Set([a, b]);
  const sweep = (corner.has(0) && corner.has(3)) || (corner.has(1) && corner.has(2)) ? 1 : 0;
  // From the horizontal-side midpoint to the vertical-side midpoint, clockwise around top-left and bottom-right.
  const [sx, sy, ex, ey] = a === 0 || a === 2 ? [x1, y1, x2, y2] : [x2, y2, x1, y1];
  return `M${sx} ${sy}A${r} ${r} 0 0 ${sweep} ${ex} ${ey}`;
}

function Maze({ p, className }: { p: Palette; className?: string }) {
  const size = MAZE_N * MAZE_U;
  const onThread = new Set(
    MAZE.thread.map((s) => `${s.i}:${s.j}:${Math.min(s.from, s.to)}${Math.max(s.from, s.to)}`),
  );
  let lines = '';
  for (let j = 0; j < MAZE_N; j++) {
    for (let i = 0; i < MAZE_N; i++) {
      const f = MAZE.flip[j * MAZE_N + i];
      const pairs = f
        ? [
            [0, 1],
            [2, 3],
          ]
        : [
            [0, 3],
            [1, 2],
          ];
      for (const [a, b] of pairs) {
        if (!onThread.has(`${i}:${j}:${Math.min(a, b)}${Math.max(a, b)}`))
          lines += mazeArc(i, j, a, b);
      }
    }
  }
  const thread = MAZE.thread.map((s) => mazeArc(s.i, s.j, s.from, s.to)).join('');
  const end = MAZE.thread[MAZE.thread.length - 1];
  const r = MAZE_U / 2;
  const endPoint = end
    ? [
        end.i * MAZE_U + (end.to === 1 ? MAZE_U : end.to === 3 ? 0 : r),
        end.j * MAZE_U + (end.to === 2 ? MAZE_U : end.to === 0 ? 0 : r),
      ]
    : [size / 2, size / 2];
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={cn('absolute size-full', className)}
    >
      {/* Mirrored, so the coral thread winds in from the side of the circle that shows when it sits half off the right edge. */}
      <g transform={`translate(${size} 0) scale(-1 1)`}>
        <path
          d={lines}
          fill="none"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          className={p.line}
        />
        <path
          d={thread}
          fill="none"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-primary"
        />
        <circle cx={endPoint[0]} cy={endPoint[1]} r={MAZE_U * 1.1} className="fill-primary/20" />
        <circle cx={endPoint[0]} cy={endPoint[1]} r={MAZE_U * 0.42} className="fill-primary" />
      </g>
    </svg>
  );
}

/**
 * Jali: a lattice screen. Two sets of diagonal lines cross to make diamonds; every other diamond is a tinted tile with a
 * smaller coral-edged diamond inside, and a small coral ring sits where the lines cross. `u` is the half-diagonal of a
 * diamond; the pattern repeats every 2u.
 */
function Jali({ u, p }: { u: number; p: Palette }) {
  const d = 2 * u;
  const diamond = (cx: number, cy: number, k: number) =>
    `${cx},${cy - k} ${cx + k},${cy} ${cx},${cy + k} ${cx - k},${cy}`;
  return (
    <>
      {[0, d].map((y) => (
        <g key={y}>
          <Poly points={diamond(u, y, u)} className={cn(p.tint, p.line)} />
          <Poly points={diamond(u, y, u * 0.5)} className={cn('fill-none', p.accentLine)} />
        </g>
      ))}
      <path
        d={`M0 0L${d} ${d}M0 ${d}L${d} 0`}
        fill="none"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
        className={p.line}
      />
      {[
        [u, u],
        [0, 0],
        [d, 0],
        [0, d],
        [d, d],
      ].map(([x, y]) => (
        <Ring
          key={`${x}:${y}`}
          cx={x}
          cy={y}
          r={u * 0.2}
          className={cn(p.accentSoft, p.accentLine)}
        />
      ))}
    </>
  );
}

const DEFAULT_SIZE: Record<Exclude<PatternKind, 'rosette'>, number> = {
  triangles: 36,
  squares: 40,
  pentagons: 40,
  hexagons: 28,
  octagons: 26,
  stars: 22,
  crosses: 16,
  dodecagons: 40,
  niches: 16,
  hexagrams: 26,
  blocks: 16,
  herringbone: 14,
  pinwheels: 22,
  florets: 14,
  kagome: 20,
  twelvefold: 12,
  bunting: 20,
  quilt: 8,
  maze: 16,
  jali: 18,
  beads: 32,
  bloom: 44,
  weave: 72,
  rings: 56,
  scales: 28,
};

export function GeometricPattern({
  kind,
  tone = 'dark',
  size,
  centered = false,
  className,
}: GeometricPatternProps) {
  const p = PALETTES[tone];

  if (kind === 'rosette') {
    return (
      <svg
        viewBox="-110 -110 220 220"
        aria-hidden="true"
        focusable="false"
        className={cn('absolute size-full', className)}
      >
        <Rosette p={p} />
      </svg>
    );
  }

  if (kind === 'maze') return <Maze p={p} className={className} />;

  const unit = size ?? DEFAULT_SIZE[kind];
  // The repeat of each lattice: [width, height].
  const repeat: Record<typeof kind, [number, number]> = {
    bloom: [unit, unit * Math.sqrt(3)],
    weave: [unit, unit],
    rings: [unit * 2, unit * 2],
    scales: [unit * 2, unit * 2],
    beads: [unit * 2, unit * 2 * Math.sqrt(3)],
    triangles: [3 * unit, 3 * Math.sqrt(3) * unit],
    squares: [2 * unit, 2 * unit],
    pentagons: [CAIRO_PERIOD * unit, CAIRO_PERIOD * unit],
    hexagons: [3 * Math.sqrt(3) * unit, 3 * unit],
    octagons: [unit * (1 + Math.SQRT2), unit * (1 + Math.SQRT2)],
    stars: [unit * 2, unit * 2],
    crosses: [unit * 5, unit * 5],
    dodecagons: [
      2 * unit * Math.cos(Math.PI / 12),
      unit * Math.cos(Math.PI / 12) * 2 * Math.sqrt(3),
    ],
    niches: [unit * 2, unit * 6],
    hexagrams: [unit * 2, unit * 2 * Math.sqrt(3)],
    blocks: [unit * Math.sqrt(3), unit * 3],
    herringbone: [unit * 4, unit * 4],
    pinwheels: [CAIRO_PERIOD * unit, CAIRO_PERIOD * unit],
    florets: [unit * (Math.sqrt(3) + 1), unit * (Math.sqrt(3) + 1) * Math.sqrt(3)],
    kagome: [unit * 2, unit * 2 * Math.sqrt(3)],
    twelvefold: [unit * (3 + Math.sqrt(3)), unit * (3 + Math.sqrt(3)) * Math.sqrt(3)],
    bunting: [unit, 2 * unit * (1 + Math.sqrt(3) / 2)],
    quilt: [unit * 13, unit * 13],
    jali: [unit * 2, unit * 2],
  };
  const [width, height] = repeat[kind];
  const id = `geo-${kind}-${unit}-${tone}${centered ? '-c' : ''}`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn('absolute inset-0 size-full', className)}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          x={centered ? '50%' : 0}
          y={centered ? '50%' : 0}
          patternUnits="userSpaceOnUse"
        >
          {kind === 'bloom' ? <Bloom r={unit} p={p} /> : null}
          {kind === 'weave' ? <Weave s={unit} p={p} /> : null}
          {kind === 'rings' ? <Rings s={unit} p={p} /> : null}
          {kind === 'scales' ? <Scales r={unit} p={p} /> : null}
          {kind === 'beads' ? <Beads r={unit} p={p} /> : null}
          {kind === 'triangles' ? <Triangles s={unit} p={p} /> : null}
          {kind === 'squares' ? <Squares s={unit} p={p} /> : null}
          {kind === 'pentagons' ? <Pentagons s={unit} p={p} /> : null}
          {kind === 'hexagons' ? <Hexagons r={unit} p={p} /> : null}
          {kind === 'octagons' ? <Octagons s={unit} p={p} /> : null}
          {kind === 'stars' ? <Stars r={unit} p={p} /> : null}
          {kind === 'crosses' ? <Crosses u={unit} p={p} /> : null}
          {kind === 'dodecagons' ? <Dodecagons r={unit} p={p} /> : null}
          {kind === 'niches' ? <Niches u={unit} p={p} /> : null}
          {kind === 'hexagrams' ? <Hexagrams r={unit} p={p} /> : null}
          {kind === 'blocks' ? <Blocks r={unit} p={p} /> : null}
          {kind === 'herringbone' ? <Herringbone u={unit} p={p} /> : null}
          {kind === 'pinwheels' ? <Pinwheels s={unit} p={p} /> : null}
          {kind === 'florets' ? <Florets e={unit} p={p} /> : null}
          {kind === 'kagome' ? <Kagome e={unit} p={p} /> : null}
          {kind === 'twelvefold' ? <Twelvefold e={unit} p={p} /> : null}
          {kind === 'bunting' ? <Bunting e={unit} p={p} /> : null}
          {kind === 'quilt' ? <Quilt u={unit} p={p} /> : null}
          {kind === 'jali' ? <Jali u={unit} p={p} /> : null}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

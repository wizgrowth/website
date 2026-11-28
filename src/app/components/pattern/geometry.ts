// Geometry for the site's signature pattern: circles on lattices (after the circle grids that Islamic
// geometric design is built on) and regular polygons (hexagons, octagons and squares). Pure functions, no
// dependencies.

export type Point = { x: number; y: number };

/** A point at a distance and angle (radians) from a centre. */
export function polar(cx: number, cy: number, radius: number, angle: number): Point {
  return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
}

/** `count` angles evenly spaced round a circle, the first at `offset`. */
export function steps(count: number, offset = 0): number[] {
  return Array.from({ length: count }, (_, i) => offset + (i * 2 * Math.PI) / count);
}

/** The `points` attribute of a regular polygon: `sides` vertices on a circle of `radius`, the first at `rotation`. */
export function polygonPoints(
  cx: number,
  cy: number,
  sides: number,
  radius: number,
  rotation = 0,
): string {
  return steps(sides, rotation)
    .map((angle) => {
      const p = polar(cx, cy, radius, angle);
      return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
    })
    .join(' ');
}

// ---- The Cairo pentagonal tiling ------------------------------------------------------------------------
// Regular pentagons cannot tile the plane, but this tiling of congruent pentagons (four equal sides and one
// shorter) can. It is the dual of the snub square tiling (3.3.4.3.4): squares of side 1 sit on a square lattice
// turned 45 degrees (steps of (A, A) and (A, -A)), rotated +15 and -15 degrees in a checkerboard, touching at
// their corners with equilateral triangles in the gaps. Each vertex of that tiling has five faces round it (two
// squares, three triangles); joining their centres gives one pentagon.

const A = (1 + Math.sqrt(3)) / (2 * Math.SQRT2);
/** The tiling repeats every `CAIRO_PERIOD` (in units of the squares' side) both across and down. */
export const CAIRO_PERIOD = 2 * A;

const pointKey = (p: Point) => `${Math.round(p.x * 1000)}:${Math.round(p.y * 1000)}`;

type SnubSquare = { center: Point; corners: Point[]; tilted: boolean };
type SnubTiling = { squares: SnubSquare[]; vertices: Point[]; triangles: number[][] };

let snubCache: SnubTiling | null = null;

/**
 * The snub square tiling (3.3.4.3.4) round the origin: squares of side 1 turned +15 or -15 degrees in a checkerboard
 * (`tilted` marks the +15 ones), their corner points, and the equilateral triangles in the gaps as triples of corner
 * indices. The Cairo pentagons and the `pinwheels` pattern are both read off it.
 */
function snubSquareTiling(): SnubTiling {
  if (snubCache) return snubCache;
  const squares: SnubSquare[] = [];
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      const tilted = (i + j) % 2 === 0;
      const theta = ((tilted ? 1 : -1) * 15 * Math.PI) / 180;
      const center = { x: (i + j) * A, y: (i - j) * A };
      const corners = [0, 1, 2, 3].map((k) =>
        polar(center.x, center.y, 1 / Math.SQRT2, theta + Math.PI / 4 + (k * Math.PI) / 2),
      );
      squares.push({ center, corners, tilted });
    }
  }
  const vertexMap = new Map<string, Point>();
  for (const square of squares) for (const c of square.corners) vertexMap.set(pointKey(c), c);
  const vertices = [...vertexMap.values()];
  const adjacent = (a: Point, b: Point) => Math.abs(Math.hypot(a.x - b.x, a.y - b.y) - 1) < 1e-3;
  const neighbours = vertices.map((a, i) =>
    vertices.flatMap((b, j) => (i !== j && adjacent(a, b) ? [j] : [])),
  );
  const triangles: number[][] = [];
  vertices.forEach((_, i) => {
    for (const j of neighbours[i]) {
      if (j <= i) continue;
      for (const k of neighbours[j]) {
        if (k > j && neighbours[i].includes(k)) triangles.push([i, j, k]);
      }
    }
  });
  snubCache = { squares, vertices, triangles };
  return snubCache;
}

export type SnubTiles = {
  squares: { corners: Point[]; tilted: boolean }[];
  triangles: Point[][];
};

let snubTilesCache: SnubTiles | null = null;

/** The squares and triangles of the snub square tiling that touch one repeat of it (side 1; the repeat is `CAIRO_PERIOD`). */
export function snubSquareTiles(): SnubTiles {
  if (snubTilesCache) return snubTilesCache;
  const { squares, vertices, triangles } = snubSquareTiling();
  const touches = (c: Point) =>
    c.x > -1 && c.x < CAIRO_PERIOD + 1 && c.y > -1 && c.y < CAIRO_PERIOD + 1;
  snubTilesCache = {
    squares: squares
      .filter((square) => touches(square.center))
      .map(({ corners, tilted }) => ({ corners, tilted })),
    triangles: triangles
      .map((triangle) => triangle.map((n) => vertices[n]))
      .filter((corners) =>
        touches({
          x: corners.reduce((sum, q) => sum + q.x, 0) / 3,
          y: corners.reduce((sum, q) => sum + q.y, 0) / 3,
        }),
      ),
  };
  return snubTilesCache;
}

export type CairoPentagon = { points: Point[]; tinted: boolean };

let cairoCache: CairoPentagon[] | null = null;

/** The pentagons that touch one repeat of the tiling, with one orientation in four marked `tinted`. */
export function cairoPentagons(): CairoPentagon[] {
  if (cairoCache) return cairoCache;
  const key = pointKey;
  const { squares, vertices, triangles } = snubSquareTiling();
  const result: CairoPentagon[] = [];
  vertices.forEach((v, index) => {
    const faces: Point[] = [];
    for (const square of squares) {
      if (square.corners.some((c) => key(c) === key(v))) faces.push(square.center);
    }
    for (const triangle of triangles) {
      if (triangle.includes(index)) {
        faces.push({
          x: triangle.reduce((sum, n) => sum + vertices[n].x, 0) / 3,
          y: triangle.reduce((sum, n) => sum + vertices[n].y, 0) / 3,
        });
      }
    }
    if (faces.length !== 5) return;
    faces.sort((a, b) => Math.atan2(a.y - v.y, a.x - v.x) - Math.atan2(b.y - v.y, b.x - v.x));
    const mid = {
      x: faces.reduce((sum, f) => sum + f.x, 0) / 5,
      y: faces.reduce((sum, f) => sum + f.y, 0) / 5,
    };
    // keep the pentagons that touch the repeat [0, P] x [0, P]
    const margin = 1;
    if (
      mid.x < -margin ||
      mid.x > CAIRO_PERIOD + margin ||
      mid.y < -margin ||
      mid.y > CAIRO_PERIOD + margin
    )
      return;
    // orientation class: the pentagon's axis points at 45, 135, 225 or 315 degrees
    const angle = ((Math.atan2(mid.y - v.y, mid.x - v.x) * 180) / Math.PI + 360) % 360;
    result.push({ points: faces, tinted: Math.floor(angle / 90) === 0 });
  });
  cairoCache = result;
  return result;
}

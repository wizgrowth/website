import { cn } from '@/lib/utils';
import { GeometricPattern, type PatternKind, type PatternTone } from './geometric-pattern';

// A single big circle with a pattern inside it: a medallion. The disc is a shade off the surface it
// sits on, the pattern fills it from its centre, a soft vignette takes it out toward the rim, and one
// fine orange ring is the circle's edge (nothing else sits on top of the pattern). Position it with `className` (centred, half off an edge,
// cropped into a corner): it is absolutely positioned, so give it a positioned, clipped parent.
//
// Decorative: always aria-hidden. A server component.

type MedallionProps = {
  /** The pattern inside the circle. */
  kind: Exclude<PatternKind, 'rosette'>;
  tone?: PatternTone;
  /** The pattern's scale, in px. */
  size?: number;
  /** Position and size: e.g. `left-1/2 top-1/2 w-[560px] -translate-x-1/2 -translate-y-1/2`. */
  className?: string;
  /** Anything drawn over the pattern, inside the circle (a rosette, say). */
  children?: React.ReactNode;
};

// One fine orange ring is the circle's edge; there is nothing else on top of the pattern.
const TONES: Record<PatternTone, { disc: string; rim: string; vignette: string }> = {
  dark: {
    disc: 'bg-surface-dark-elevated/60',
    rim: 'border-primary/60',
    vignette: 'bg-[radial-gradient(closest-side,transparent_70%,hsl(var(--surface-dark)/0.9))]',
  },
  cream: {
    disc: 'bg-surface-cream/60',
    rim: 'border-primary/60',
    vignette: 'bg-[radial-gradient(closest-side,transparent_70%,hsl(var(--card)/0.9))]',
  },
};

export function Medallion({ kind, tone = 'dark', size, className, children }: MedallionProps) {
  const t = TONES[tone];
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute aspect-square overflow-clip rounded-full border',
        t.disc,
        t.rim,
        className,
      )}
    >
      <GeometricPattern kind={kind} tone={tone} size={size} centered />
      <div className={cn('absolute inset-0', t.vignette)} />
      {children}
    </div>
  );
}

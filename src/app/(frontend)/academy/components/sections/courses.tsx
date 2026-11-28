import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { GeometricPattern, type PatternKind } from '@/app/components/pattern/geometric-pattern';
import { cardVariants } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';
import { Accent, Band, BandHead } from '@/app/components/band/band';
import { COURSES } from '../../constants/hub';

// The three courses are the bento's three surfaces: the first (the 12-week course) cream, the second outline, the third dark.
const SURFACE = ['default', 'outline', 'dark'] as const;

// Each card's cap is its own pattern, a full lattice filling the strip (never the same kind twice on the site):
// building blocks for the beginner course, woven brickwork for the mentorship, turning squares for the owners.
const CAPS: readonly { kind: PatternKind; size: number }[] = [
  { kind: 'blocks', size: 16 },
  { kind: 'herringbone', size: 14 },
  { kind: 'pinwheels', size: 24 },
];

/**
 * "Our courses": the three courses as three tiles of different surfaces; each tile is the link to its page. Every
 * tile starts with a cap, a strip of its own pattern across the full width of the card, flush with its edges.
 */
export function Courses() {
  return (
    <Band id="courses">
      <BandHead
        title={
          <>
            Choose the path that fits <Accent>where you are now.</Accent>
          </>
        }
      />
      <ol role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-3">
        {COURSES.map((course, index) => {
          const dark = SURFACE[index] === 'dark';
          return (
            <li key={course.href} className="grid">
              <a
                href={course.href}
                className={cn(
                  cardVariants({ variant: SURFACE[index] }),
                  'group grid grid-rows-[auto_1fr] overflow-clip rounded-xl border transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  SURFACE[index] !== 'outline' && 'border-transparent',
                )}
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    'relative h-28 overflow-clip border-b',
                    dark ? 'border-surface-dark-elevated bg-surface-dark' : 'border-border bg-card',
                  )}
                >
                  <GeometricPattern
                    kind={CAPS[index].kind}
                    size={CAPS[index].size}
                    tone={dark ? 'dark' : 'cream'}
                  />
                </div>
                <div className="grid content-between gap-12 p-6 md:p-8">
                  <div className="grid gap-8">
                    <span
                      className={cn(
                        'text-nav-link',
                        dark ? 'text-on-dark-soft' : 'text-muted-foreground',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-display-sm">{course.title}</h3>
                    <div
                      className={cn(
                        'grid gap-1 text-body-sm',
                        dark ? 'text-on-dark-soft' : 'text-body',
                      )}
                    >
                      <b className={cn('text-title-sm', dark ? 'text-on-dark' : 'text-foreground')}>
                        {course.headline}
                      </b>
                      <span>{course.audience}</span>
                      <span>{course.detail}</span>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'grid size-10 place-items-center rounded-full',
                      dark
                        ? 'bg-surface-dark-elevated text-on-dark'
                        : SURFACE[index] === 'default'
                          ? 'bg-background text-foreground'
                          : 'bg-secondary text-foreground',
                    )}
                  >
                    <ArrowTopRightIcon />
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ol>
    </Band>
  );
}

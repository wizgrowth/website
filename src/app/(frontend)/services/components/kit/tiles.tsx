import type { ReactNode } from 'react';
import { TickIcon } from '@/app/components/icons/lucide-icons';
import type { RadixIcon } from '@/app/components/icons/radix-icons';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';

/**
 * The small building blocks the service pages share, in the Claude look and the settled text recipe (a title and its
 * sentence are one group, 8 apart; 32 between groups): numbered step tiles, point tiles with an icon, and the scope
 * card.
 */

type Surface = 'outline' | 'cream' | 'dark';

const CARD = { outline: 'outline', cream: 'default', dark: 'dark-elevated' } as const;

// Five steps sit as three tiles over two wider ones; four as a row of four; the rest as rows of three.
function spanClass(count: number, index: number) {
  if (count === 5) return index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
  return '';
}

function gridClass(count: number) {
  if (count === 5) return 'md:grid-cols-2 lg:grid-cols-6';
  if (count === 4) return 'md:grid-cols-2 lg:grid-cols-4';
  if (count === 3) return 'md:grid-cols-3';
  return 'md:grid-cols-2 lg:grid-cols-3';
}

type Step = {
  title: string;
  copy: string;
  /** A small word beside the numeral (the journey stage this step belongs to). */
  label?: string;
};

/**
 * A process or a journey as numbered tiles: a big coral numeral, the title and its sentence. `surface` is the tile's
 * own surface (outline on a cream band, cream on the canvas, elevated on a dark band).
 */
export function StepTiles({
  steps,
  surface = 'outline',
}: {
  steps: readonly Step[];
  surface?: Surface;
}) {
  const dark = surface === 'dark';
  return (
    <ol
      role="list"
      className={cn('m-0 grid list-none grid-cols-1 gap-4 p-0', gridClass(steps.length))}
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={cn(
            'grid',
            steps.length === 5 && index === 4 && 'md:col-span-2 lg:col-span-3',
            spanClass(steps.length, index),
          )}
        >
          <Card variant={CARD[surface]} className="grid content-start gap-8 p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <span aria-hidden="true" className="font-serif text-display-sm text-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              {step.label ? (
                <span
                  className={cn(
                    'text-nav-link',
                    dark ? 'text-on-dark-soft' : 'text-muted-foreground',
                  )}
                >
                  {step.label}
                </span>
              ) : null}
            </div>
            <div className="grid gap-2">
              <h3 className="text-title-md">{step.title}</h3>
              <p className={cn('text-body-md', dark ? 'text-on-dark-soft' : 'text-body')}>
                {step.copy}
              </p>
            </div>
          </Card>
        </li>
      ))}
    </ol>
  );
}

type Point = { title: string; copy: string };

/** Short facts about how we work (pricing, targets, guarantees) as tiles: an icon in a circle, the title, its sentence. */
export function PointTiles({
  points,
  icons,
  surface = 'outline',
}: {
  points: readonly Point[];
  icons: readonly RadixIcon[];
  surface?: Surface;
}) {
  const dark = surface === 'dark';
  return (
    <ul role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
      {points.map((point, index) => {
        const Icon = icons[index];
        return (
          <li key={point.title} className="grid">
            <Card variant={CARD[surface]} className="grid content-start gap-8 p-6 md:p-8">
              <span
                aria-hidden="true"
                className={cn(
                  'grid size-10 place-items-center rounded-full',
                  dark
                    ? 'bg-surface-dark text-on-dark'
                    : surface === 'cream'
                      ? 'bg-background text-foreground'
                      : 'bg-secondary text-foreground',
                )}
              >
                <Icon className="size-5" />
              </span>
              <div className="grid gap-2">
                <h3 className="text-title-md">{point.title}</h3>
                <p className={cn('text-body-md', dark ? 'text-on-dark-soft' : 'text-body')}>
                  {point.copy}
                </p>
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

/** What is in scope: one cream card, the items as a two-column list of ticks. */
export function ScopeCard({ items, children }: { items: readonly string[]; children?: ReactNode }) {
  return (
    <Card className="grid gap-8 rounded-xl p-6 md:p-12">
      <ul className="m-0 grid list-none gap-x-12 gap-y-4 p-0 md:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-body-md text-body"
          >
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-6 place-items-center rounded-full bg-background text-foreground"
            >
              <TickIcon className="size-4" />
            </span>
            {item}
          </li>
        ))}
      </ul>
      {children}
    </Card>
  );
}

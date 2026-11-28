import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Tone = 'canvas' | 'cream' | 'dark';

const TONES: Record<Tone, string> = {
  canvas: '',
  cream: 'bg-muted',
  dark: 'bg-surface-dark text-on-dark',
};

type BandProps = Omit<ComponentProps<'section'>, 'children'> & {
  tone?: Tone;
  children: ReactNode;
};

/**
 * A page band: a full-width section on the canvas, cream or dark surface (never two neighbours the same), with the
 * page container inside and 48 between its parts. Sections with an id leave room for the sticky header.
 */
export function Band({ tone = 'canvas', id, className, children, ...props }: BandProps) {
  return (
    <section
      id={id}
      className={cn('py-16 md:py-24', id && 'scroll-mt-24', TONES[tone], className)}
      {...props}
    >
      <div className="container grid grid-cols-1 gap-12">{children}</div>
    </section>
  );
}

/** The coral half of a heading (or its second line). */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-primary">{children}</span>;
}

type BandHeadProps = {
  /** The `h2`'s content: the words, a `<br />` and an `Accent`. */
  title: ReactNode;
  /** The paragraph beside the heading (a node, so a section can pass several). Omit for a heading on its own. */
  lede?: ReactNode;
  /** One action (a button) at the right end of the header, in place of the paragraph; below the heading on phones. */
  action?: ReactNode;
  tone?: Tone;
};

/**
 * The editorial header of a band: the heading on the left (serif `display-lg`), the paragraph on the right in the
 * intro style (`title-md`), the same measure as the other pages.
 */
export function BandHead({ title, lede, action, tone = 'canvas' }: BandHeadProps) {
  const dark = tone === 'dark';
  return (
    <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-x-8">
      <h2 className="text-balance font-serif text-display-lg lg:col-span-7">{title}</h2>
      {lede ? (
        <div
          className={cn(
            'grid max-w-[52ch] gap-4 text-pretty text-title-md lg:col-span-5 lg:col-start-8',
            dark ? 'text-on-dark-soft' : 'text-body-strong',
          )}
        >
          {lede}
        </div>
      ) : null}
      {action ? (
        <div className="flex lg:col-span-5 lg:col-start-8 lg:justify-end">{action}</div>
      ) : null}
    </div>
  );
}

import type { ReactNode } from 'react';
import type { PatternKind } from '@/app/components/pattern/geometric-pattern';
import { Medallion } from '@/app/components/pattern/medallion';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';

/** The coral words in a hero headline. */
export function HeroAccent({ children }: { children: ReactNode }) {
  return <span className="text-primary">{children}</span>;
}

/**
 * The small line under a hero headline (in sans, inside the `h1`). It sits inside the headline, so it resets the
 * headline's tight tracking.
 */
export function HeroTail({ children }: { children: ReactNode }) {
  return (
    <span className="mt-6 block font-sans text-title-md text-body-strong [letter-spacing:0]">
      {children}
    </span>
  );
}

type HeroCardProps = {
  /** The pattern inside the card's medallion: one kind per family of pages (never the same kind twice on the site). */
  kind: Exclude<PatternKind, 'rosette'>;
  /** The pattern's scale in px. */
  size: number;
  /** The card's content: a grid the card lays out itself (a sentence and a panel, usually). */
  children: ReactNode;
  className?: string;
  /** Where the medallion sits, when the content leaves its empty space somewhere else than the right edge. */
  medallionClassName?: string;
};

/**
 * The hero's centrepiece, built like the home page's goal card: one wide dark card at container width. Behind its
 * content sits one dark medallion, half off the right edge in the space the content leaves empty (cards whose
 * content is only text would otherwise read as plain). Put solid dark backgrounds on anything that crosses it.
 */
export function HeroCard({ kind, size, children, className, medallionClassName }: HeroCardProps) {
  return (
    <Card
      variant="dark"
      className={cn(
        'relative isolate grid gap-8 overflow-clip rounded-xl p-6 text-left md:p-8 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-12 lg:p-12',
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Medallion
          tone="dark"
          kind={kind}
          size={size}
          className={cn(
            '-bottom-40 -right-24 w-[340px] opacity-70 lg:bottom-auto lg:right-0 lg:top-1/2 lg:w-[560px] lg:-translate-y-1/2 lg:translate-x-[38%]',
            medallionClassName,
          )}
        />
      </div>
      {children}
    </Card>
  );
}

type PageHeroProps = {
  /** The `h1`'s content: the words, a `HeroAccent`, and (optionally) a `HeroTail`. */
  title: ReactNode;
  copy: string;
  /** The hero's buttons. */
  actions: ReactNode;
  /** A small line under the buttons (muted), when the page has one. */
  note?: string;
  /** The centrepiece: a `HeroCard`. */
  card: ReactNode;
};

/**
 * The first section of a page, laid out exactly like the home page's hero (the owner's choice, and the design
 * system's own composition): the headline, one paragraph and two buttons, centred; then one big dark card at
 * container width on a soft coral glow. Nothing moves.
 */
export function PageHero({ title, copy, actions, note, card }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-clip pb-16 pt-12 md:pb-24 md:pt-24">
      <div className="container grid justify-items-center gap-6 text-center">
        <h1 className="max-w-[24ch] text-balance font-serif text-display-xl">{title}</h1>
        <p className="max-w-[52ch] text-pretty text-body-md text-body">{copy}</p>
        <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          {actions}
        </div>
        {note ? <p className="text-caption text-muted-foreground">{note}</p> : null}
      </div>
      <div className="container mt-12 md:mt-16">
        <div className="relative">
          {/* The glow: coral at low strength, wider than the card, behind it. Decorative. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[8%] -bottom-[14%] -top-[24%] -z-10 bg-[radial-gradient(ellipse_closest-side,hsl(var(--primary)/0.34),hsl(var(--primary)/0.15)_55%,transparent)]"
          />
          {card}
        </div>
      </div>
    </section>
  );
}

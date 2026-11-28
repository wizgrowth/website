import type { ReactNode } from 'react';
import { Medallion } from '@/app/components/pattern/medallion';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';

type CalloutProps = {
  children: ReactNode;
  /** `md` for a short line (display-md), `sm` for a sentence or two (display-sm). */
  size?: 'md' | 'sm';
  /** `h2` when the callout IS the band's heading (a band that is only a heading and a sentence has no header above it). */
  as?: 'p' | 'h2';
};

/**
 * The dark call-out that ends a statement band: the key line (or a sentence) large in serif, with a `twelvefold`
 * medallion half off its right edge (the About story's recipe). Put `<span className="text-primary">` on the words
 * that carry the point.
 */
export function Callout({ children, size = 'md', as: Tag = 'p' }: CalloutProps) {
  return (
    <Card
      variant="dark"
      className="relative isolate grid min-h-[280px] content-center overflow-clip rounded-xl p-8 md:p-16 lg:grid-cols-[7fr_5fr] lg:items-center"
    >
      <Tag
        className={cn(
          'relative z-10 text-balance font-serif',
          size === 'md' ? 'text-display-md' : 'text-display-sm',
        )}
      >
        {children}
      </Tag>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Medallion
          tone="dark"
          kind="twelvefold"
          size={12}
          className="-bottom-32 -right-24 w-[320px] opacity-60 lg:bottom-auto lg:-right-40 lg:top-1/2 lg:w-[560px] lg:-translate-y-1/2"
        />
      </div>
    </Card>
  );
}

type CtaCardProps = {
  /** The question or sentence, large in serif. */
  title: ReactNode;
  /** The coral button (or any action). */
  action: ReactNode;
};

/**
 * A short call to action at container width: a sentence large in serif and one action, on a dark card with a
 * `bunting` medallion half off its right edge. Used where a page asks one question before its FAQ; the sentence is the
 * band's `h2`.
 */
export function CtaCard({ title, action }: CtaCardProps) {
  return (
    <Card
      variant="dark"
      className="relative isolate grid min-h-[280px] content-center justify-items-start gap-8 overflow-clip rounded-xl p-8 md:p-16"
    >
      <h2 className="relative z-10 max-w-[28ch] text-balance font-serif text-display-md">
        {title}
      </h2>
      {/* A long label wraps instead of running past a phone's edge; a short one keeps the 40px button. */}
      <div className="relative z-10 max-w-full [&>a]:h-auto [&>a]:min-h-10 [&>a]:whitespace-normal [&>a]:py-2 [&>a]:text-left [&>a]:text-nav-link">
        {action}
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Medallion
          tone="dark"
          kind="bunting"
          size={20}
          className="-bottom-32 -right-24 w-[320px] opacity-60 lg:bottom-auto lg:-right-40 lg:top-1/2 lg:w-[560px] lg:-translate-y-1/2"
        />
      </div>
    </Card>
  );
}

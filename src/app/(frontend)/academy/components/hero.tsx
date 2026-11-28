import type { ComponentProps } from 'react';
import {
  HeroAccent,
  HeroCard as BaseHeroCard,
  HeroTail,
  PageHero,
} from '@/app/components/page-hero/page-hero';
import { Badge } from '@/app/components/ui/badge';

export { HeroAccent, HeroTail };
/** Every academy page opens with the shared hero: a centred stack, then one big dark card. */
export { PageHero as AcademyHero };

type HeroCardProps = Omit<ComponentProps<typeof BaseHeroCard>, 'kind' | 'size' | 'children'> & {
  /** The "in short" sentence (for search engines and readers): its content, starting with a `strong`. */
  inShort: React.ReactNode;
  /** The right half of the card: the facts (`HeroFacts`) or the topics (`HeroTopics`). */
  children: React.ReactNode;
};

/**
 * The academy's hero card: the shared dark card with the `florets` medallion, the "in short" sentence (running
 * text on dark) on the left and, on the right, what the page is about in a glance.
 */
export function HeroCard({ inShort, children, ...props }: HeroCardProps) {
  return (
    <BaseHeroCard kind="florets" size={22} {...props}>
      <p className="max-w-[44ch] text-body-md text-on-dark-soft [&_strong]:text-title-sm [&_strong]:text-on-dark">
        {inShort}
      </p>
      {children}
    </BaseHeroCard>
  );
}

type Fact = { label: string; value: string };

/** The six facts (duration, fee, batch size...), in the card: each a hairline, its label small and quiet, its value under it. `data-facts` marks the grid. */
export function HeroFacts({ facts }: { facts: readonly Fact[] }) {
  return (
    <div data-facts="" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="grid content-start gap-2 border-t border-surface-dark-elevated pt-4"
        >
          <span className="text-caption text-on-dark-soft">{fact.label}</span>
          <b className="text-title-md">{fact.value}</b>
        </div>
      ))}
    </div>
  );
}

/** The topics the courses cover (the hub's card), as a wrapping row of outline badges on the dark card. */
export function HeroTopics({ topics }: { topics: readonly string[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {topics.map((topic) => (
        <li key={topic}>
          <Badge
            variant="outline"
            className="border-surface-dark-elevated bg-surface-dark px-4 py-2 text-on-dark"
          >
            {topic}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

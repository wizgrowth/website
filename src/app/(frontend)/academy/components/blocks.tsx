import type { ReactNode } from 'react';
import { CrossIcon, TickIcon } from '@/app/components/icons/lucide-icons';
import { Badge } from '@/app/components/ui/badge';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';
import { FeesArt } from './academy-art';

/**
 * The small building blocks the course pages share, all in the Claude look and the settled text recipe (a title and
 * its sentence are one group, 8 apart; 32 between groups): the facts strip, the fit check, numbered tiles, theme
 * tiles, the tool badges and the price card.
 */

type Pane = { title: string; items: readonly string[] };

/**
 * "Yes, if..." beside "Not for you if...": two cards (the first cream with coral ticks, the second outline with
 * muted crosses), their items as a plain list.
 */
export function FitCheck({ yes, no }: { yes: Pane; no: Pane }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[7fr_5fr]">
      <Card className="grid content-start gap-8 rounded-xl p-6 md:p-8">
        <h3 className="font-serif text-display-sm">{yes.title}</h3>
        <ul className="m-0 grid list-none gap-4 p-0">
          {yes.items.map((item) => (
            <li
              key={item}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-body-md text-body"
            >
              <TickIcon aria-hidden="true" className="mt-1 size-4 text-primary-active" />
              {item}
            </li>
          ))}
        </ul>
      </Card>
      <Card variant="outline" className="grid content-start gap-8 rounded-xl p-6 md:p-8">
        <h3 className="font-serif text-display-sm">{no.title}</h3>
        <ul className="m-0 grid list-none gap-4 p-0">
          {no.items.map((item) => (
            <li
              key={item}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-body-md text-body"
            >
              <CrossIcon aria-hidden="true" className="mt-1 size-4 text-muted-foreground" />
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

/** Numbered sentences (what you will be able to do, what you leave with) as outline tiles with a big coral numeral. */
export function NumberTiles({ items }: { items: readonly string[] }) {
  return (
    <ol role="list" className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
      {items.map((item, index) => (
        <li key={item} className="grid">
          <Card variant="outline" className="grid content-start gap-4 p-6 md:p-8">
            <span aria-hidden="true" className="font-serif text-display-sm text-primary">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="text-body-md text-body">{item}</p>
          </Card>
        </li>
      ))}
    </ol>
  );
}

type Theme = { label: string; title: string; copy: string };

/** A list of months or weeks as outline tiles: the label, the title and its sentence. */
export function ThemeTiles({ themes }: { themes: readonly Theme[] }) {
  return (
    <ol
      role="list"
      className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3"
    >
      {themes.map((theme) => (
        <li key={theme.label} className="grid">
          <Card variant="outline" className="grid content-start gap-8 p-6 md:p-8">
            <span className="text-nav-link text-muted-foreground">{theme.label}</span>
            <div className="grid gap-2">
              <h3 className="text-title-md">{theme.title}</h3>
              <p className="text-body-sm text-body">{theme.copy}</p>
            </div>
          </Card>
        </li>
      ))}
    </ol>
  );
}

/** The tools, as one wrapping row of badges on the dark band: they come second to the thinking. */
export function ToolBadges({ tools }: { tools: readonly string[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {tools.map((tool) => (
        <li key={tool}>
          <Badge variant="outline" className="border-surface-dark-elevated px-4 py-2 text-on-dark">
            {tool}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

type PriceCardProps = {
  figure: string;
  per: string;
  /** The terms, each a short block of text (a `p`, its first words may be a `b`): one tile each. */
  terms: readonly ReactNode[];
};

/**
 * The fee as a small bento (the settled recipe's dark price tile): on the left one tall dark tile with a price-tag
 * drawing and the price very large in serif, on the right the terms as stacked tiles (the first cream, the rest outline),
 * each with a tick in a circle. It replaces the old layout, the small print in plain text beside a dark card.
 */
export function PriceCard({ figure, per, terms }: PriceCardProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[5fr_7fr]">
      <Card variant="dark" className="grid content-between gap-12 rounded-xl p-8 md:p-12">
        <div aria-hidden="true">
          <FeesArt />
        </div>
        <div className="grid gap-2">
          <p className="font-serif text-display-xl tabular-nums">{figure}</p>
          <p className="text-body-md text-on-dark-soft">{per}</p>
        </div>
      </Card>
      <div className="grid gap-4 lg:grid-rows-[repeat(auto-fit,minmax(0,1fr))]">
        {terms.map((term, index) => (
          <Card
            key={index}
            variant={index === 0 ? 'default' : 'outline'}
            className="grid grid-cols-[auto_minmax(0,1fr)] content-center items-start gap-6 rounded-xl p-6 md:p-8"
          >
            <span
              aria-hidden="true"
              className={cn(
                'grid size-10 place-items-center rounded-full text-foreground',
                index === 0 ? 'bg-background' : 'bg-secondary',
              )}
            >
              <TickIcon aria-hidden="true" className="size-5" />
            </span>
            <div className="grid gap-2 pt-2 text-body-md text-body [&_b]:text-title-sm [&_b]:text-foreground">
              {term}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

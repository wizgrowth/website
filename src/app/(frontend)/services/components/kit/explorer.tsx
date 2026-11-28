'use client';

import { useState, type ReactNode } from 'react';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { Card } from '@/app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { cn } from '@/lib/utils';

export type ExplorerItem = {
  id: string;
  /** The row's label. */
  name: string;
  /** What the dark panel shows when the row is picked (rendered on the server). */
  panel: ReactNode;
};

type ExplorerProps = {
  items: readonly ExplorerItem[];
  /** The tab list's accessible name. */
  label: string;
  /** The pattern behind the panel (a `Medallion`), decorative. */
  backdrop?: ReactNode;
  /** `dark` when the explorer sits on a dark band: the rows and the panel take the elevated surface. */
  tone?: 'light' | 'dark';
};

/**
 * A list of rows and the dark panel beside it. Pick a row (hover, focus or click) to see its panel; the picked row
 * has the coral border. Every panel is in the HTML, stacked in one grid cell so the card never changes height; the
 * script only chooses which one is visible.
 */
export function Explorer({ items, label, backdrop, tone = 'light' }: ExplorerProps) {
  const [active, setActive] = useState(items[0].id);
  const dark = tone === 'dark';

  return (
    <Tabs
      value={active}
      onValueChange={setActive}
      orientation="vertical"
      className="grid grid-cols-1 gap-4 lg:grid-cols-[5fr_7fr]"
    >
      <TabsList
        aria-label={label}
        className={cn('grid h-auto w-full gap-2', dark ? 'text-on-dark' : 'text-foreground')}
      >
        {items.map((item, index) => (
          <TabsTrigger
            key={item.id}
            value={item.id}
            onMouseEnter={() => setActive(item.id)}
            className={cn(
              'group grid min-h-14 w-full grid-cols-[2rem_1fr_auto] items-center justify-start gap-3 whitespace-normal rounded-lg border px-6 py-4 text-left text-title-md transition-colors hover:border-primary/60 data-[state=active]:border-primary',
              dark
                ? 'border-surface-dark-elevated bg-surface-dark-elevated text-on-dark focus-visible:ring-offset-surface-dark data-[state=active]:bg-surface-dark-elevated data-[state=active]:text-on-dark'
                : 'border-border bg-background text-foreground data-[state=active]:bg-background',
            )}
          >
            <span
              aria-hidden="true"
              className={cn('text-nav-link', dark ? 'text-on-dark-soft' : 'text-muted-foreground')}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{item.name}</span>
            <span
              aria-hidden="true"
              className={cn(
                'grid size-8 place-items-center rounded-full transition-transform group-data-[state=active]:rotate-0 group-data-[state=inactive]:-rotate-12',
                dark ? 'bg-surface-dark' : 'bg-secondary',
              )}
            >
              <ArrowTopRightIcon />
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      <Card
        variant={dark ? 'dark-elevated' : 'dark'}
        className="relative isolate grid overflow-clip rounded-xl p-6 md:p-12"
      >
        {backdrop ? (
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            {backdrop}
          </div>
        ) : null}
        {items.map((item) => (
          <TabsContent
            key={item.id}
            value={item.id}
            forceMount
            className={cn(
              'col-start-1 row-start-1 mt-0 grid animate-fade content-center gap-8 motion-reduce:animate-none',
              'data-[state=inactive]:pointer-events-none data-[state=inactive]:invisible',
            )}
          >
            {item.panel}
          </TabsContent>
        ))}
      </Card>
    </Tabs>
  );
}

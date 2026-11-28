'use client';

import { useState, type ReactNode } from 'react';
import { buttonVariants } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';

export type Discipline = {
  id: string;
  title: string;
  copy: string;
  outcome: string;
  linkLabel: string;
  href: string;
};

type DisciplineTourProps = {
  disciplines: readonly Discipline[];
  /** One illustration per discipline, keyed by its id. Rendered on the server. */
  panes: Record<string, ReactNode>;
  /** The signature pattern behind each illustration (the panel), keyed by id. Decorative. */
  backdrops: Record<string, ReactNode>;
  /** The same pattern as a strip on each discipline's card, keyed by id. Decorative. */
  swatches: Record<string, ReactNode>;
};

/**
 * Three disciplines. The tabs pick the illustration in the panel, which sits on a geometric pattern of
 * its own (the site's signature, see components/pattern); every discipline's words stay on the page
 * the whole time, in cards with the same pattern as a strip, and the picked one is outlined. Every
 * illustration is in the HTML (and keeps its state when hidden); only one is visible. The patterns
 * cross-fade; nothing moves.
 */
export function DisciplineTour({ disciplines, panes, backdrops, swatches }: DisciplineTourProps) {
  const [active, setActive] = useState(disciplines[0].id);

  return (
    <Tabs value={active} onValueChange={setActive} className="mt-12">
      <TabsList aria-label="Pick a discipline" className="flex flex-wrap">
        {disciplines.map((discipline) => (
          <TabsTrigger key={discipline.id} value={discipline.id} className="min-h-11">
            {discipline.title}
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="relative isolate mt-4 grid place-items-center overflow-clip rounded-xl bg-card px-4 py-12 sm:px-8 lg:min-h-[560px] lg:px-16 lg:py-16">
        {disciplines.map((discipline) => (
          <div
            key={discipline.id}
            aria-hidden="true"
            data-active={active === discipline.id}
            className="absolute inset-0 -z-10 transition-opacity duration-500 data-[active=false]:opacity-0 motion-reduce:transition-none"
          >
            {backdrops[discipline.id]}
          </div>
        ))}
        {disciplines.map((discipline) => (
          <TabsContent
            key={discipline.id}
            value={discipline.id}
            forceMount
            className="mt-0 w-[min(100%,640px)] min-w-0 data-[state=inactive]:hidden"
          >
            <Card
              variant="outline"
              id={`pane-${discipline.id}`}
              className="animate-fade p-6 shadow-[0_1px_3px_rgba(20,20,19,0.08)] motion-reduce:animate-none sm:p-8"
            >
              {panes[discipline.id]}
            </Card>
          </TabsContent>
        ))}
      </div>

      <ol className="m-0 mt-4 grid list-none gap-4 p-0 lg:grid-cols-3">
        {disciplines.map((discipline) => (
          <li key={discipline.id} className="grid">
            <Card
              variant="outline"
              data-active={active === discipline.id}
              className="grid grid-rows-[auto_1fr] content-start overflow-clip transition-colors data-[active=true]:border-primary"
            >
              <div aria-hidden="true" className="relative h-24 overflow-clip bg-card">
                {swatches[discipline.id]}
              </div>
              <div className="grid content-start">
                <CardHeader className="pt-6 md:pt-8">
                  <CardTitle>{discipline.title}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-2 pt-2 md:pt-2">
                  <p className="text-body-md text-body">{discipline.copy}</p>
                  <p className="mt-6 text-title-sm text-foreground">{discipline.outcome}</p>
                  <a href={discipline.href} className={buttonVariants({ variant: 'link' })}>
                    {discipline.linkLabel}
                  </a>
                </CardContent>
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </Tabs>
  );
}

'use client';

import { useState } from 'react';
import { TickIcon } from '@/app/components/icons/lucide-icons';
import { HeroCard } from '@/app/components/page-hero/page-hero';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import type { Situation } from '../constants/consult';

type TriageCardProps = {
  /** The four situations, each with the likely first move and what we would check first. */
  situations: readonly Situation[];
  /** The facts under the picker (where we are, who we work with, the plan in writing). */
  facts: readonly string[];
};

/**
 * The hero's situation picker, as the hero card: four situations on the left (the picked one has the coral border),
 * and the likely first move for it on a solid dark panel on the right. Every situation's answer is in the HTML,
 * stacked in one grid cell so the card never changes height; picking another only swaps which one shows. The three
 * old element ids (`triage-title`, `triage-copy`, `triage-list`) sit on whichever answer is showing.
 */
export function TriageCard({ situations, facts }: TriageCardProps) {
  const [selected, setSelected] = useState<string>(situations[0].key);

  return (
    <section aria-label="Marketing consultation diagnostic preview">
      <Tabs value={selected} onValueChange={setSelected} orientation="vertical">
        <HeroCard kind="kagome" size={20}>
          <div className="grid content-center gap-8">
            <div className="grid gap-2">
              <p className="text-caption text-on-dark-soft">30-minute growth check</p>
              <h2 className="text-title-lg">Pick the situation closest to yours.</h2>
            </div>
            <TabsList
              aria-label="What feels unclear?"
              className="grid h-auto w-full gap-2 text-on-dark"
            >
              {situations.map((situation, index) => (
                <TabsTrigger
                  key={situation.key}
                  value={situation.key}
                  data-triage={situation.key}
                  className="grid min-h-12 w-full grid-cols-[1.5rem_1fr] items-center justify-start gap-2 whitespace-normal rounded-lg border border-surface-dark-elevated bg-surface-dark px-4 py-3 text-left text-nav-link text-on-dark focus-visible:ring-offset-surface-dark data-[state=active]:border-primary data-[state=active]:bg-surface-dark-elevated data-[state=active]:text-on-dark"
                >
                  <span aria-hidden="true" className="text-caption text-on-dark-soft">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {situation.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {facts.map((fact) => (
                <li key={fact}>
                  <Badge
                    variant="outline"
                    className="border-surface-dark-elevated bg-surface-dark px-4 py-2 text-on-dark"
                  >
                    {fact}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>

          <div
            aria-live="polite"
            className="grid rounded-lg border border-surface-dark-elevated bg-surface-dark p-6 md:p-8"
          >
            {situations.map((situation) => {
              const active = situation.key === selected;
              return (
                <TabsContent
                  key={situation.key}
                  value={situation.key}
                  forceMount
                  className="col-start-1 row-start-1 mt-0 grid animate-fade content-start gap-8 data-[state=inactive]:pointer-events-none data-[state=inactive]:invisible motion-reduce:animate-none"
                >
                  <div className="grid gap-2">
                    <p className="text-caption text-on-dark-soft">Likely first move</p>
                    <h3
                      id={active ? 'triage-title' : undefined}
                      className="max-w-[24ch] text-balance font-serif text-display-sm"
                    >
                      {situation.title}
                    </h3>
                    <p
                      id={active ? 'triage-copy' : undefined}
                      className="max-w-[48ch] text-body-md text-on-dark-soft"
                    >
                      {situation.copy}
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <p className="text-caption text-on-dark-soft">We’d check first</p>
                    <ul
                      id={active ? 'triage-list' : undefined}
                      className="m-0 grid list-none gap-3 p-0"
                    >
                      {situation.checks.map((check) => (
                        <li
                          key={check}
                          className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-body-md text-on-dark"
                        >
                          <TickIcon aria-hidden="true" className="mt-1 size-4 text-primary" />
                          {check}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>
              );
            })}
          </div>
        </HeroCard>
      </Tabs>
    </section>
  );
}

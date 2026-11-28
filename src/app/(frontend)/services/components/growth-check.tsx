'use client';

import { useState } from 'react';
import { TickIcon } from '@/app/components/icons/lucide-icons';
import { HeroCard } from '@/app/components/page-hero/page-hero';
import { buttonVariants } from '@/app/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { cn } from '@/lib/utils';
import { GROWTH_CHECK, JOURNEY_STAGES, type ProblemKey } from '../constants/hub';

/**
 * The hero's growth check, as the hero card: six sentences on the left, and the one you pick shows the likely
 * starting service, where in the journey the bottleneck sits and what we would inspect first on the right. It is a
 * guide, not an audit. Every answer is in the HTML, stacked in one grid cell so the card never changes height; picking
 * another only swaps which one shows.
 */
export function GrowthCheck() {
  const [selected, setSelected] = useState<ProblemKey>('found');
  const current = GROWTH_CHECK.find((option) => option.key === selected) ?? GROWTH_CHECK[0];
  const lastStage = Math.max(...current.stages);

  return (
    <section
      id="growth-check"
      aria-label="WizGrowth growth starting-point checker"
      className="scroll-mt-24"
    >
      <Tabs
        value={selected}
        onValueChange={(value) => setSelected(value as ProblemKey)}
        orientation="vertical"
      >
        <HeroCard kind="kagome" size={20}>
          <div className="grid content-center gap-6">
            <div className="grid gap-2">
              <p className="text-title-lg">What feels stuck?</p>
              <p className="text-body-md text-on-dark-soft">Pick the closest sentence.</p>
            </div>
            <TabsList
              aria-label="Choose a growth problem"
              className="grid h-auto w-full gap-2 text-on-dark"
            >
              {GROWTH_CHECK.map((option, index) => (
                <TabsTrigger
                  key={option.key}
                  value={option.key}
                  className="grid min-h-12 w-full grid-cols-[1.5rem_1fr] items-center justify-start gap-2 whitespace-normal rounded-lg border border-surface-dark-elevated bg-surface-dark px-4 py-3 text-left text-nav-link text-on-dark focus-visible:ring-offset-surface-dark data-[state=active]:border-primary data-[state=active]:bg-surface-dark-elevated data-[state=active]:text-on-dark"
                >
                  <span aria-hidden="true" className="text-caption text-on-dark-soft">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {option.option}
                </TabsTrigger>
              ))}
            </TabsList>
            <p className="text-caption text-on-dark-soft">
              This is a starting-point guide, not an automated audit.
            </p>
          </div>

          <div
            aria-live="polite"
            className="grid content-center gap-8 rounded-lg border border-surface-dark-elevated bg-surface-dark/80 p-6 md:p-8"
          >
            <div className="grid gap-4">
              <p className="text-caption text-on-dark-soft">
                Bottleneck: {JOURNEY_STAGES[lastStage]}
              </p>
              <div aria-label="Customer journey bottleneck" className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-[12.5%] top-[5px] h-px bg-surface-dark-elevated"
                />
                <div
                  aria-hidden="true"
                  className="absolute top-0 size-[11px] -translate-x-1/2 rounded-full bg-primary shadow-[0_0_0_5px_hsl(var(--primary)/0.2)] transition-[left] duration-500 motion-reduce:transition-none"
                  style={{ left: `${12.5 + lastStage * 25}%` }}
                />
                <ol className="relative m-0 grid list-none grid-cols-4 p-0">
                  {JOURNEY_STAGES.map((stage, index) => {
                    const active = current.stages.includes(index);
                    return (
                      <li
                        key={stage}
                        className={cn(
                          'grid justify-items-center gap-2 pt-5 text-caption transition-colors duration-300',
                          active ? 'text-on-dark' : 'text-on-dark-soft',
                        )}
                      >
                        {stage}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            <div className="grid">
              {GROWTH_CHECK.map((option) => (
                <TabsContent
                  key={option.key}
                  value={option.key}
                  forceMount
                  className="col-start-1 row-start-1 mt-0 grid animate-fade content-start gap-8 data-[state=inactive]:pointer-events-none data-[state=inactive]:invisible motion-reduce:animate-none md:grid-cols-2 md:gap-12"
                >
                  <div className="grid content-start gap-8">
                    <div className="grid gap-2">
                      <span className="text-caption text-on-dark-soft">Likely starting point</span>
                      <p className="font-serif text-display-sm">{option.service}</p>
                      <p className="text-body-md text-on-dark-soft">{option.why}</p>
                    </div>
                    <p className="text-nav-link text-on-dark-soft">
                      Supporting move: <span className="text-on-dark">{option.support}</span>
                    </p>
                    <a
                      href={option.href}
                      className={cn(buttonVariants({ variant: 'dark' }), 'justify-self-start')}
                    >
                      {option.cta}
                    </a>
                  </div>
                  <div className="grid content-start gap-2">
                    <span className="text-caption text-on-dark-soft">We would inspect first</span>
                    <ul className="m-0 grid list-none gap-3 p-0">
                      {option.inspect.map((item) => (
                        <li
                          key={item}
                          className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-body-md text-on-dark"
                        >
                          <TickIcon aria-hidden="true" className="mt-1 size-4 text-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>
              ))}
            </div>
          </div>
        </HeroCard>
      </Tabs>
    </section>
  );
}

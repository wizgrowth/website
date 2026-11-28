'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import { EnquiryLink } from '@/app/components/enquiry/enquiry-link';
import { Badge } from '@/app/components/ui/badge';
import { buttonVariants } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Separator } from '@/app/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { cn } from '@/lib/utils';

export type Goal = {
  id: string;
  /** The tab label. */
  name: string;
  /** The channel it belongs to, shown above the tip. */
  channel: string;
  title: string;
  copy: string;
  cta: string;
  href: string;
};

type GoalSwitcherProps = {
  intro: { title: string; sub: string };
  goals: readonly Goal[];
  foot: { cta: string };
  /** One small illustration per goal, keyed by its id. Decorative; rendered on the server. */
  visuals: Record<string, ReactNode>;
};

// The card's pattern: a coral glow in the top-right corner over a fine dot grid.
const PATTERN = {
  backgroundImage:
    'radial-gradient(circle at 100% 0%, hsl(var(--primary) / 0.3), transparent 45%), radial-gradient(hsl(var(--on-dark) / 0.07) 1px, transparent 1px)',
  backgroundSize: 'auto, 22px 22px',
} as const;

/**
 * "A small step to try", as one wide card: the title and subtitle on the left, the three goals as tabs
 * on the right, and the picked goal expanded below: its tip and link on one side, a photograph with a
 * small illustration of that goal on the other. Every tip is in the HTML, stacked in one grid cell so
 * the card never changes height; the script only chooses which one is visible.
 */
export function GoalSwitcher({ intro, goals, foot, visuals }: GoalSwitcherProps) {
  const [active, setActive] = useState(goals[0].id);

  return (
    <Tabs value={active} onValueChange={setActive}>
      <Card
        variant="dark"
        data-goal-card
        style={PATTERN}
        className="relative isolate grid w-full animate-rise gap-6 rounded-xl p-6 text-left motion-reduce:animate-none md:p-8"
      >
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end md:gap-8">
          <div className="grid gap-1">
            <p className="text-title-lg">{intro.title}</p>
            <p className="text-body-md text-on-dark-soft">{intro.sub}</p>
          </div>
          <TabsList
            aria-label="Pick a goal"
            className="grid w-full grid-cols-3 text-on-dark-soft md:flex md:w-auto"
          >
            {goals.map((goal) => (
              <TabsTrigger
                key={goal.id}
                value={goal.id}
                className="min-h-11 whitespace-normal px-3 text-center focus-visible:ring-offset-surface-dark data-[state=active]:bg-surface-dark-elevated data-[state=active]:text-on-dark"
              >
                {goal.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <Separator className="bg-surface-dark-elevated" />

        <div className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div className="grid self-center">
            {goals.map((goal) => (
              <TabsContent
                key={goal.id}
                value={goal.id}
                forceMount
                className="col-start-1 row-start-1 mt-0 grid animate-fade content-start justify-items-start gap-8 data-[state=inactive]:pointer-events-none data-[state=inactive]:invisible motion-reduce:animate-none"
              >
                <Badge variant="outline" className="border-on-dark-soft/40 text-on-dark">
                  {goal.channel}
                </Badge>
                <div className="grid gap-3">
                  <h2 className="text-balance font-serif text-display-md">{goal.title}</h2>
                  <p className="max-w-[46ch] text-body-md text-on-dark-soft">{goal.copy}</p>
                </div>
                <a href={goal.href} className={buttonVariants({ variant: 'dark' })}>
                  {goal.cta}
                </a>
              </TabsContent>
            ))}
          </div>

          {/* The photograph with the picked goal's illustration floating over it. Decorative. */}
          <div
            aria-hidden="true"
            className="relative isolate grid min-h-[300px] place-items-center overflow-clip rounded-lg lg:min-h-[380px]"
          >
            <Image
              src="/home/hero-2560.webp"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 700px"
              className="-z-10 object-cover object-[32%_55%]"
            />
            <div className="absolute inset-0 -z-10 bg-surface-dark/25" />
            {goals.map((goal) => (
              <div
                key={goal.id}
                data-active={goal.id === active}
                className={cn(
                  'col-start-1 row-start-1 grid w-full place-items-center px-6 py-12 transition-[opacity,transform] duration-300 motion-reduce:transition-none',
                  'data-[active=false]:pointer-events-none data-[active=false]:translate-y-2 data-[active=false]:opacity-0',
                )}
              >
                {visuals[goal.id]}
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-surface-dark-elevated" />

        <div className="flex justify-end">
          <EnquiryLink
            href="#contact"
            goal="unsure"
            className={cn(
              buttonVariants({ variant: 'link', size: 'sm' }),
              'text-on-dark underline',
            )}
          >
            {foot.cta}
          </EnquiryLink>
        </div>
      </Card>
    </Tabs>
  );
}

'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Badge } from '@/app/components/ui/badge';

export type ApproachStep = {
  /** Keys this step's illustration in `art`. */
  id: string;
  title: string;
  copy: string;
  note: string;
  /** The panel's view of this step. */
  card: { name: string; from: string; to: string };
};

type ApproachScrollerProps = {
  steps: readonly ApproachStep[];
  /** One illustration per step, keyed by its id. Decorative; rendered on the server. */
  art: Record<string, ReactNode>;
};

/**
 * On the dark band: a sticky panel beside the steps. As each step reaches the middle of the screen the
 * panel cross-fades to that step's illustration and its journey (name, from and to, progress); the step
 * itself lights up with a coral rule. Below 1024px the panel is hidden and each step carries its own
 * illustration above its text. Without JavaScript the panel stays on step one and the steps read as a
 * plain list. Nothing moves except the cross-fade (and none of it under reduced motion).
 */
export function ApproachScroller({ steps, art }: ApproachScrollerProps) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    for (const element of stepRefs.current) if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const fade =
    'transition-opacity duration-500 motion-reduce:transition-none data-[active=false]:opacity-0';

  return (
    <div className="container grid grid-cols-1 gap-12 lg:grid-cols-[5fr_6fr] lg:gap-24">
      <div className="hidden lg:block">
        <div className="sticky top-[calc(64px+2rem)]">
          <div className="grid overflow-clip rounded-xl bg-surface-dark-elevated">
            {/* The illustration: one cell, the three drawings stacked and cross-faded. */}
            <div className="grid min-h-[340px] place-items-center p-8">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  aria-hidden="true"
                  data-art
                  data-active={index === active}
                  className={`grid size-full place-items-center [grid-area:1/1] ${fade}`}
                >
                  {art[step.id]}
                </div>
              ))}
            </div>

            {/* The journey: which step, its name, from and to, and how far along. */}
            <div aria-hidden="true" className="grid gap-8 border-t border-on-dark/10 p-8">
              <div className="grid">
                {steps.map((step, index) => (
                  <div
                    key={step.id}
                    data-active={index === active}
                    className={`grid content-start gap-8 [grid-area:1/1] ${fade}`}
                  >
                    <div className="grid gap-2">
                      <p className="text-caption text-on-dark-soft">
                        {index + 1} of {steps.length}
                      </p>
                      <p className="font-serif text-display-sm text-on-dark">{step.card.name}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="border-on-dark-soft text-on-dark">
                        {step.card.from}
                      </Badge>
                      <i className="h-px flex-1 bg-on-dark-soft" />
                      <Badge className="bg-on-dark text-surface-dark">{step.card.to}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div className="h-0.5 overflow-hidden rounded-full bg-on-dark/20">
                <i
                  style={{ transform: `scaleX(${(active + 1) / steps.length})` }}
                  className="block h-full origin-left bg-on-dark transition-transform duration-[420ms] ease-expo motion-reduce:transition-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ol className="m-0 grid list-none p-0 lg:pb-24">
        {steps.map((step, index) => (
          <li
            key={step.id}
            ref={(element) => {
              stepRefs.current[index] = element;
            }}
            data-index={index}
            data-active={index === active}
            className="group grid content-center gap-8 border-t border-on-dark/10 py-12 transition-colors duration-500 motion-reduce:transition-none lg:min-h-[36svh] lg:data-[active=true]:border-primary"
          >
            {/* Phones: the step's own illustration (the sticky panel is hidden below 1024px). */}
            <div
              aria-hidden="true"
              data-art-inline
              className="grid aspect-[3/2] place-items-center rounded-lg bg-surface-dark-elevated p-6 lg:hidden"
            >
              {art[step.id]}
            </div>
            <div className="grid gap-2">
              <h3 className="font-serif text-display-sm text-on-dark transition-colors duration-500 motion-reduce:transition-none lg:text-on-dark-soft lg:group-data-[active=true]:text-on-dark">
                {step.title}
              </h3>
              <p className="max-w-[48ch] text-body-md text-on-dark-soft">{step.copy}</p>
            </div>
            <p className="text-body-sm text-faint">{step.note}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

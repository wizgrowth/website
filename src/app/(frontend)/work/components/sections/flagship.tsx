import { Medallion } from '@/app/components/pattern/medallion';
import { Card } from '@/app/components/ui/card';
import { FLAGSHIP } from '../../constants/work';
import { GrowthArt } from '../work-art';

/**
 * The one engagement we can describe without naming the client, on a cream band: one wide cream panel at
 * container width with a crosses medallion half off its right edge (from 1024px; below that it sits in the
 * bottom-right corner behind the dark card, so it is never behind the text). On the left the text (the headline
 * with its story, 12 apart; the small label above it was removed at the owner's request); on the right a dark
 * card over the medallion with the growth curve and the figure, "0→1", in large serif with its caption 8 below.
 */
export function Flagship() {
  return (
    <section aria-label="Flagship engagement" className="bg-muted py-16 md:py-24">
      <div className="container">
        <h2 className="sr-only">Flagship engagement</h2>
        <div className="relative isolate grid gap-12 overflow-clip rounded-xl bg-card p-6 md:p-12 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16 lg:p-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Medallion
              tone="cream"
              kind="crosses"
              size={18}
              className="bottom-0 right-0 w-[min(560px,130%)] translate-x-1/3 translate-y-1/3 lg:bottom-auto lg:top-1/2 lg:w-[min(760px,150%)] lg:-translate-y-1/2 lg:translate-x-1/2"
            />
          </div>

          <div className="grid gap-3">
            <h3 className="font-serif text-display-md">{FLAGSHIP.title}</h3>
            <p className="max-w-[56ch] text-body-md text-body">{FLAGSHIP.copy}</p>
          </div>

          <Card
            variant="dark"
            className="grid gap-8 rounded-xl p-6 shadow-[0_1px_3px_rgba(20,20,19,0.08)] md:p-8"
          >
            <div aria-hidden="true">
              <GrowthArt />
            </div>
            <div className="grid gap-2">
              <p className="font-serif text-display-xl tabular-nums">{FLAGSHIP.figure}</p>
              <p className="max-w-[28ch] text-body-md text-on-dark-soft">
                {FLAGSHIP.figureCaption}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

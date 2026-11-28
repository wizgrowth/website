import type { ComponentType } from 'react';
import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { DECISIONS, type DecisionKey } from '../../constants/consult';
import { FixArt, KeepArt, StartArt, StopArt } from '../consult-art';

const ART: Record<DecisionKey, ComponentType> = {
  keep: KeepArt,
  fix: FixArt,
  stop: StopArt,
  start: StartArt,
};

/** "A decision document. Not a motivational call.": the written plan as four tiles, one drawing each (keep, fix, stop, start), on the canvas. */
export function Plan() {
  return (
    <Band>
      <BandHead
        title={
          <>
            A decision document. <br />
            <Accent>Not a motivational call.</Accent>
          </>
        }
        lede={
          <p>
            Every consultation ends with a written plan. Each recommendation is tied to your own
            numbers, a rough budget and the metric it is expected to move. You can execute it with
            your team, your current agency, or with us.
          </p>
        }
      />
      <ul
        role="list"
        className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-4"
      >
        {DECISIONS.map((decision) => {
          const Art = ART[decision.key];
          return (
            <li key={decision.key} className="grid">
              <Card className="grid content-start gap-8 p-6 md:p-8">
                <Art />
                <div className="grid gap-2">
                  <h3 className="font-serif text-display-md">{decision.title}</h3>
                  <p className="text-body-md text-body">{decision.copy}</p>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
      <div className="grid gap-2 border-t border-border pt-6 md:flex md:flex-wrap md:items-baseline md:gap-x-6">
        <p className="text-title-sm text-foreground">You own the plan.</p>
        <p className="text-body-md text-body">No obligation to hire WizGrowth to run it.</p>
      </div>
    </Band>
  );
}

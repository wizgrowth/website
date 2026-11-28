import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Card } from '@/app/components/ui/card';
import { StepTiles } from '../../../components/kit';
import { LOOP_NODES, LOOP_STEPS } from '../../constants/ai';
import { LoopArt } from '../loop-art';

/**
 * "A visibility loop, not a one-off trick.": the loop as a drawing (five circles on a ring, the first in coral) beside
 * its five stages as text, then the five steps as tiles, on a cream band.
 */
export function Loop() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            A visibility loop,
            <br />
            <Accent>not a one-off trick.</Accent>
          </>
        }
        lede={
          <p>
            We establish a baseline, improve the evidence around the brand, then repeat the same
            buyer questions over time so progress is visible rather than anecdotal.
          </p>
        }
      />
      <Card
        variant="outline"
        className="grid gap-8 rounded-xl p-6 md:p-12 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16"
      >
        <div aria-hidden="true" className="grid place-items-center rounded-lg bg-muted p-6 md:p-8">
          <LoopArt className="w-full max-w-[320px]" />
        </div>
        <ol role="list" className="m-0 grid list-none gap-4 p-0">
          {LOOP_NODES.map((node, index) => (
            <li
              key={node.label}
              className={
                index === 0
                  ? 'grid gap-2 sm:grid-cols-[8rem_1fr] sm:gap-4'
                  : 'grid gap-2 border-t border-border pt-4 sm:grid-cols-[8rem_1fr] sm:gap-4'
              }
            >
              <span className="text-title-sm">{node.label}</span>
              <span className="text-body-md text-body">{node.copy}</span>
            </li>
          ))}
        </ol>
      </Card>
      <StepTiles steps={LOOP_STEPS} />
    </Band>
  );
}

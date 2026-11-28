import { Accent, Band, BandHead } from '@/app/components/band/band';
import { StepTiles } from '../../../components/kit';
import { PROCESS_STEPS } from '../../constants/seo';

/** "Less mystery. More method.": the five steps of the work, on a cream band. */
export function Process() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Less mystery.
            <br />
            <Accent>More method.</Accent>
          </>
        }
        lede={
          <p>
            You see what we see. The work starts with evidence, moves in priority order, and gets
            reviewed against business outcomes — not a pile of completed tasks.
          </p>
        }
      />
      <StepTiles steps={PROCESS_STEPS} />
    </Band>
  );
}

import { Accent, Band, BandHead } from '@/app/components/band/band';
import { SYSTEM_STEPS } from '../../constants/hub';
import { StepTiles } from '../kit';

/** "One customer journey. Several jobs to do.": how the services hand work to one another, as four tiles. */
export function System() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            One customer journey.
            <br />
            <Accent>Several jobs to do.</Accent>
          </>
        }
        lede={
          <p>
            Not every engagement needs all six services. But when several are involved, they should
            hand work to one another instead of creating six separate marketing plans.
          </p>
        }
      />
      <StepTiles steps={SYSTEM_STEPS} />
    </Band>
  );
}

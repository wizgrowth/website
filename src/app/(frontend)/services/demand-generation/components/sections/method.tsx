import { Accent, Band, BandHead } from '@/app/components/band/band';
import { StepTiles } from '../../../components/kit';
import { METHOD_STEPS } from '../../constants/demand';

/** "How we run it.": the five rules of the work, as outline tiles on a cream band. */
export function Method() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            How we <Accent>run it.</Accent>
          </>
        }
      />
      <StepTiles steps={METHOD_STEPS} />
    </Band>
  );
}

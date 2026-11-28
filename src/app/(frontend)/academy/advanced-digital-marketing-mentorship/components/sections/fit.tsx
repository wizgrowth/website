import { Accent, Band, BandHead } from '@/app/components/band/band';
import { FitCheck } from '../../../components/blocks';
import { FIT } from '../../constants/mentorship';

/** "Is this for you?": an assumption that you can already execute. */
export function Fit() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Is this <Accent>for you?</Accent>
          </>
        }
        lede={
          <p>
            This track assumes you can already execute. The gap it targets is strategy, measurement,
            leadership and the confidence to own an organic-growth number.
          </p>
        }
      />
      <FitCheck yes={FIT[0]} no={FIT[1]} />
    </Band>
  );
}

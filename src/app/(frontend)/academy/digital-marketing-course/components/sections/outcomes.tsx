import { Accent, Band, BandHead } from '@/app/components/band/band';
import { NumberTiles } from '../../../components/blocks';
import { OUTCOMES } from '../../constants/course';

/** "What you will be able to do" by week 12, on a cream band. */
export function Outcomes() {
  return (
    <Band>
      <BandHead
        title={
          <>
            What you will be able <Accent>to do.</Accent>
          </>
        }
      />
      <NumberTiles items={OUTCOMES} />
    </Band>
  );
}

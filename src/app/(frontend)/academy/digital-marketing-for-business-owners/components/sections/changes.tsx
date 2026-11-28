import { Accent, Band, BandHead } from '@/app/components/band/band';
import { NumberTiles } from '../../../components/blocks';
import { OUTCOMES } from '../../constants/owners';

/** "What changes": five things an owner can do afterwards, on a cream band. */
export function Changes() {
  return (
    <Band>
      <BandHead
        title={
          <>
            Know what to do.
            <br />
            <Accent>Know what to question.</Accent>
          </>
        }
      />
      <NumberTiles items={OUTCOMES} />
    </Band>
  );
}

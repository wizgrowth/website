import { Accent, Band, BandHead } from '@/app/components/band/band';
import { NumberTiles } from '../blocks';
import { PROOF } from '../../constants/hub';

/** "What you leave with": four things you can show, on a cream band. */
export function Proof() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Not another certificate.
            <br />
            <Accent>Proof you can show.</Accent>
          </>
        }
      />
      <NumberTiles items={PROOF} />
    </Band>
  );
}

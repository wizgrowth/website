import { Accent, Band, BandHead } from '@/app/components/band/band';
import { FitCheck } from '../../../components/blocks';
import { FIT } from '../../constants/owners';

/** "Useful if you want control": who the programme suits. */
export function Fit() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Useful if you want <Accent>control.</Accent>
          </>
        }
        lede={
          <p>
            This is for owners who want to understand organic growth well enough to run it
            themselves, guide a junior, or brief an agency without guessing.
          </p>
        }
      />
      <FitCheck yes={FIT[0]} no={FIT[1]} />
    </Band>
  );
}

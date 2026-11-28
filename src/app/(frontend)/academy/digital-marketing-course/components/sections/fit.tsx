import { Accent, Band, BandHead } from '@/app/components/band/band';
import { FitCheck } from '../../../components/blocks';
import { FIT } from '../../constants/course';

/** "Is this course for you?": who it suits, and who it does not. */
export function Fit() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Is this course <Accent>for you?</Accent>
          </>
        }
        lede={
          <p>
            It starts from zero, but it is not passive. You need a laptop, stable internet and 6–8
            hours a week including class and project work.
          </p>
        }
      />
      <FitCheck yes={FIT[0]} no={FIT[1]} />
    </Band>
  );
}

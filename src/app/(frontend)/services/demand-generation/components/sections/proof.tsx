import { Accent, Band, BandHead } from '@/app/components/band/band';
import { BarChartIcon, LockClosedIcon, MixIcon } from '@/app/components/icons/radix-icons';
import { buttonVariants } from '@/app/components/ui/button';
import { PointTiles } from '../../../components/kit';
import { PROOF_POINTS } from '../../constants/demand';

const POINTS = PROOF_POINTS.map((point) => ({ title: point.label, copy: point.copy }));

/** "A paid system you can actually interrogate.": what the client gets, as three tiles on the canvas, and the action at the right end of the header. */
export function Proof() {
  return (
    <Band>
      <BandHead
        title={
          <>
            A paid system you can <Accent>actually interrogate.</Accent>
          </>
        }
        action={
          <a href="#contact" className={buttonVariants()}>
            Pressure-test my funnel
          </a>
        }
      />
      <PointTiles points={POINTS} icons={[BarChartIcon, MixIcon, LockClosedIcon]} surface="cream" />
    </Band>
  );
}

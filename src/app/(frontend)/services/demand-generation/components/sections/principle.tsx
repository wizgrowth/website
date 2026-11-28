import { Accent, Band, BandHead } from '@/app/components/band/band';
import { Callout } from '../../../components/kit';

/** "Spend is easy. Signal is hard.": fix the measurement chain before the budget, on a cream band ending on a dark call-out. */
export function Principle() {
  return (
    <Band tone="cream">
      <BandHead
        title={
          <>
            Spend is easy.
            <br />
            <Accent>Signal is hard.</Accent>
          </>
        }
        lede={
          <p>
            More budget does not repair weak tracking, an unclear offer or a landing page that leaks
            intent.
          </p>
        }
      />
      <Callout size="sm">
        We fix the measurement chain first, then use{' '}
        <span className="text-primary">
          paid media to learn where demand is real and what deserves to scale.
        </span>
      </Callout>
    </Band>
  );
}

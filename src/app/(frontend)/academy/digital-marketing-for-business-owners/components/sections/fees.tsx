import { Accent, Band, BandHead } from '@/app/components/band/band';
import { PriceCard } from '../../../components/blocks';

/** The fees: one clear fee, credited if you move to consulting.  */
export function Fees() {
  return (
    <Band id="fees">
      <BandHead
        title={
          <>
            Six weeks.
            <br />
            <Accent>One clear fee.</Accent>
          </>
        }
      />
      <PriceCard
        figure="₹30,000"
        per="/ 6 weeks"
        terms={[
          <p key="credit">
            If you decide within three months that you would rather have WizGrowth take ownership of
            your organic growth, the full course fee is credited against the first month of the
            Founder Growth Partner consulting engagement.
          </p>,
        ]}
      />
    </Band>
  );
}

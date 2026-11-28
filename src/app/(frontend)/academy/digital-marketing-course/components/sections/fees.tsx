import { Accent, Band, BandHead } from '@/app/components/band/band';
import { PriceCard } from '../../../components/blocks';

/** The fee, plainly: ₹30,000, and what is and is not included. */
export function Fees() {
  return (
    <Band id="fees">
      <BandHead
        title={
          <>
            Fees, <Accent>plainly.</Accent>
          </>
        }
      />
      <PriceCard
        figure="₹30,000"
        per="/ 12 weeks"
        terms={[
          <p key="fee">
            <b>Course fee: ₹30,000.</b> Pay in full or in three instalments. The only extra cost is
            your own domain, hosting and a small ad budget of about ₹2,000–3,000.
          </p>,
          <p key="refund">Refund in full if you withdraw before the third session.</p>,
        ]}
      />
    </Band>
  );
}

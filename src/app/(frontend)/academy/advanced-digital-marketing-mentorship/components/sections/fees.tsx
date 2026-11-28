import { Accent, Band, BandHead } from '@/app/components/band/band';
import { PriceCard } from '../../../components/blocks';

/** The fees: start with the course, continue with the mentorship if it is useful.  */
export function Fees() {
  return (
    <Band id="fees">
      <BandHead
        title={
          <>
            Start with the course.
            <br />
            <Accent>Continue if useful.</Accent>
          </>
        }
      />
      <PriceCard
        figure="₹30,000"
        per="/ 12 weeks"
        terms={[
          <p key="course">
            <b>The 12-week course is ₹30,000.</b> Three private calls are included.
          </p>,
          <p key="after">
            Afterwards, mentorship is ₹10,000 a month and you can cancel any month.
          </p>,
        ]}
      />
    </Band>
  );
}

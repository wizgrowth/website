import { Cta } from '../cta';
import { LeadButton } from '../lead-button';
import { whatsapp } from '../../lib/whatsapp';

/** The close: 15 seats, ₹30,000, and the WhatsApp button. */
export function Closing() {
  return (
    <Cta
      code="15"
      title={
        <>
          15 seats.
          <br />
          ₹30,000.
        </>
      }
      copy="Each batch is capped at 15 students. The full 12-week course fee is ₹30,000, with instalment options available."
      action={
        <LeadButton
          variant="outline"
          course="Digital Marketing Course with AI"
          href={whatsapp("Hi WizGrowth Academy — I'd like details about the next batch.")}
        >
          Message us on WhatsApp
        </LeadButton>
      }
    />
  );
}

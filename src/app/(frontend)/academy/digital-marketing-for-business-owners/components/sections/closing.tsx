import { Cta } from '../../../components/cta';
import { LeadButton } from '../../../components/lead-button';
import { whatsapp } from '../../../lib/whatsapp';
import { COURSE_NAME, WHATSAPP_TEXT } from '../../constants/owners';

/** The close: learn it or delegate it. */
export function Closing() {
  return (
    <Cta
      code="10"
      title="Know whether to learn it or delegate it."
      copy="Book a 15-minute fit call and WizGrowth will tell you whether the course or consulting is the better route."
      action={
        <LeadButton variant="outline" course={COURSE_NAME} href={whatsapp(WHATSAPP_TEXT)}>
          Book a fit call
        </LeadButton>
      }
    />
  );
}

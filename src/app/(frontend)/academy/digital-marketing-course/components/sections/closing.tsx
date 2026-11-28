import { Cta } from '../../../components/cta';
import { LeadButton } from '../../../components/lead-button';
import { whatsapp } from '../../../lib/whatsapp';
import { COURSE_NAME } from '../../constants/course';

/** The close: reserve a seat. */
export function Closing() {
  return (
    <Cta
      code="12"
      title="Ready to build something real?"
      copy="15 seats per batch. Message WizGrowth with your background and we will tell you whether the course fits — including if it does not."
      action={
        <LeadButton
          variant="outline"
          course={COURSE_NAME}
          href={whatsapp(
            "Hi WizGrowth Academy — I'd like to join the next 12-week Digital Marketing Course with AI.",
          )}
        >
          Reserve a seat on WhatsApp
        </LeadButton>
      }
    />
  );
}

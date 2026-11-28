import { Cta } from '../../../components/cta';
import { LeadButton } from '../../../components/lead-button';
import { whatsapp } from '../../../lib/whatsapp';
import { COURSE_NAME, WHATSAPP_TEXT } from '../../constants/mentorship';

/** The close: eight seats, bring real work. */
export function Closing() {
  return (
    <Cta
      code="08"
      title={
        <>
          Eight seats.
          <br />
          Bring real work.
        </>
      }
      copy="Message WizGrowth with your current role and the website you would work on."
      action={
        <LeadButton variant="outline" course={COURSE_NAME} href={whatsapp(WHATSAPP_TEXT)}>
          Apply on WhatsApp
        </LeadButton>
      }
    />
  );
}

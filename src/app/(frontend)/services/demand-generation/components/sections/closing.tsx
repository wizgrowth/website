import { ContactBand } from '@/app/components/contact-band/contact-band';
import { CLOSING_EMAIL_HREF, CLOSING_WHATSAPP_HREF } from '../../constants/demand';

/** The close (`#contact`): bring the numbers. Both actions are plain links with a pre-written brief. */
export function Closing() {
  return (
    <ContactBand
      meta="Bring us the numbers"
      title="Give us the numbers before you give us the budget."
      wideTitle
      body="Share monthly spend, leads, cost per lead and close rate if you have them. We’ll use the first conversation to find where the economics break before recommending another campaign."
      primary={{ href: CLOSING_EMAIL_HREF, label: 'Send my funnel numbers' }}
      secondary={{ href: CLOSING_WHATSAPP_HREF, label: 'Send numbers on WhatsApp', external: true }}
    />
  );
}

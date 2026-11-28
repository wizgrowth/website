import { ContactBand } from '@/app/components/contact-band/contact-band';
import { CLOSING_EMAIL_HREF, CLOSING_WHATSAPP_HREF } from '../../constants/social';

/** The close (`#contact`): send the handles. Both actions are plain links with a pre-written brief. */
export function Closing() {
  return (
    <ContactBand
      meta="Make the feed earn its place"
      title="Send the handles. We’ll look for the gap between posting and response."
      wideTitle
      body="Share the accounts, audience and the one business result social should support. We’ll use the first conversation to diagnose whether the problem is positioning, format, cadence, community or conversion."
      primary={{ href: CLOSING_EMAIL_HREF, label: 'Send my handles' }}
      secondary={{ href: CLOSING_WHATSAPP_HREF, label: 'Send handles on WhatsApp', external: true }}
    />
  );
}

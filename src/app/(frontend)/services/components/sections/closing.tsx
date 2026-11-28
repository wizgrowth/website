import { ContactBand } from '@/app/components/contact-band/contact-band';
import { CLOSING_EMAIL_HREF, CLOSING_WHATSAPP_HREF } from '../../constants/hub';

/** The close: send the website, the goal and what is stuck. Both actions are plain links with a pre-written brief. */
export function Closing() {
  return (
    <ContactBand
      meta="Not sure which service?"
      title="Tell us where growth feels stuck."
      body="You do not need to diagnose the channel before talking to us. Send the website, what you are trying to grow, and what is not working. We’ll tell you which lever we would inspect first — including when the answer is not one of ours. Website + goal + problem is enough to start."
      primary={{ href: CLOSING_EMAIL_HREF, label: 'Tell us what’s stuck' }}
      secondary={{ href: CLOSING_WHATSAPP_HREF, label: 'Send it on WhatsApp', external: true }}
    />
  );
}

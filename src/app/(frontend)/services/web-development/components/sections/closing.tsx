import { ContactBand } from '@/app/components/contact-band/contact-band';
import { CLOSING_EMAIL_HREF, CLOSING_WHATSAPP_HREF } from '../../constants/web';

/** The close (`#contact`): send the site. Both actions are plain links with a pre-written brief. */
export function Closing() {
  return (
    <ContactBand
      meta="Show us the site"
      title="Send the URL. Tell us the one action the site should make easier."
      wideTitle
      body="Share the current site and the primary conversion goal — enquiry, demo, purchase or something else. We’ll use that context to review the decision path before discussing a rebuild."
      primary={{ href: CLOSING_EMAIL_HREF, label: 'Send my website' }}
      secondary={{ href: CLOSING_WHATSAPP_HREF, label: 'Send URL on WhatsApp', external: true }}
    />
  );
}

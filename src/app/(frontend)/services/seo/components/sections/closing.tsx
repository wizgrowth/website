import { ContactBand } from '@/app/components/contact-band/contact-band';
import { CLOSING_EMAIL_HREF, CLOSING_WHATSAPP_HREF } from '../../constants/seo';

/** The close (`#contact`): send the site. Both actions are plain links with a pre-written brief. */
export function Closing() {
  return (
    <ContactBand
      meta="Talk to WizGrowth"
      title="Send the site. We’ll show you where search and the page stop matching."
      wideTitle
      body="Share the URL, target market and the search you care about. We’ll use that context to make the first conversation specific — what we’d investigate first, what can wait, and whether SEO is the right lever."
      primary={{ href: CLOSING_EMAIL_HREF, label: 'Send my website' }}
      secondary={{ href: CLOSING_WHATSAPP_HREF, label: 'Send URL on WhatsApp', external: true }}
    />
  );
}

import { ContactBand } from '@/app/components/contact-band/contact-band';
import { WA_BOOK_CALL, WA_GROWTH } from '@/app/components/wg/constants';

/**
 * The close: start on WhatsApp. The shared coral call-out band with this page's words and links: "Book a growth call"
 * is the WhatsApp booking link and "WhatsApp us" the general one. It has the id the header's "Let's talk"
 * falls back to without JavaScript.
 */
export function Closing() {
  return (
    <ContactBand
      meta="Talk to us"
      title="Prefer to start on WhatsApp?"
      body="It’s the fastest channel we run — say hi and tell us what you’re growing."
      primary={{ href: WA_BOOK_CALL, label: 'Book a growth call' }}
      secondary={{ href: WA_GROWTH, label: 'WhatsApp us' }}
    />
  );
}

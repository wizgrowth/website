import { ContactBand } from '@/app/components/contact-band/contact-band';
import { CLOSING_EMAIL_HREF, CLOSING_WHATSAPP_HREF } from '../../constants/content';

/** The close (`#contact`): bring us one topic. Both actions are plain links with a pre-written brief. */
export function Closing() {
  return (
    <ContactBand
      meta="Bring us one topic"
      title="Give us the audience and the offer. We’ll find the question worth owning."
      wideTitle
      body="Share your site, who you sell to and the product or service you want to grow. We’ll use the first conversation to identify the strongest content gap and the angle we would test first."
      primary={{ href: CLOSING_EMAIL_HREF, label: 'Send my site + audience' }}
      secondary={{
        href: CLOSING_WHATSAPP_HREF,
        label: 'Send one topic on WhatsApp',
        external: true,
      }}
    />
  );
}

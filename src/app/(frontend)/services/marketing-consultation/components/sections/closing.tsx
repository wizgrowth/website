import { ContactBand } from '@/app/components/contact-band/contact-band';
import { EMAIL_HREF, WHATSAPP_HREF } from '../../constants/consult';

/** The close (`#contact`): "Bring the data. Leave with a decision." Both actions are plain links with a pre-written brief. */
export function Closing() {
  return (
    <ContactBand
      meta="Start with the numbers"
      title="Bring the data. Leave with a decision."
      wideTitle
      body="Thirty minutes is enough to see whether the next problem is tracking, channel spend, conversion, search visibility or the strategy itself. If we are not the right fit, we’ll say that too."
      primary={{ href: EMAIL_HREF, label: 'Book the free consultation' }}
      secondary={{
        href: WHATSAPP_HREF,
        label: 'Send the situation on WhatsApp',
        external: true,
      }}
    />
  );
}

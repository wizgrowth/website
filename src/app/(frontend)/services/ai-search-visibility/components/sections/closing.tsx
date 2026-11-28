import { ContactBand } from '@/app/components/contact-band/contact-band';
import { CLOSING_EMAIL_HREF, CLOSING_WHATSAPP_HREF } from '../../constants/ai';

/** The close (`#contact`): three buyer questions. Both actions are plain links with a pre-written brief. */
export function Closing() {
  return (
    <ContactBand
      meta="Talk to WizGrowth"
      title="Give us three buyer questions. We’ll check the signals behind the answers."
      wideTitle
      body="Share your brand or website and three questions buyers might ask ChatGPT, Perplexity, Gemini or Google AI experiences. We’ll use them to focus the first conversation on visibility gaps, not generic GEO theory."
      primary={{ href: CLOSING_EMAIL_HREF, label: 'Send my 3 questions' }}
      secondary={{
        href: CLOSING_WHATSAPP_HREF,
        label: 'Send questions on WhatsApp',
        external: true,
      }}
    />
  );
}

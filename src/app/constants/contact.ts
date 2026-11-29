import { CONTACT } from '@/app/components/wg/constants';

// Contact details used by the site chrome and the enquiry. The phone and email
// come from the one place the rest of the site already reads them.
export const PHONE_DISPLAY = CONTACT.phoneDisplay;
export const PHONE_HREF = CONTACT.phoneHref;
export const EMAIL = CONTACT.email;
export const EMAIL_HREF = CONTACT.emailHref;

export const WHATSAPP_NUMBER = '917907551261';

/** A WhatsApp link that opens a chat with this text ready to send. */
export function whatsappUrl(text: string) {
  const url = new URL('https://api.whatsapp.com/send/');
  url.searchParams.set('phone', WHATSAPP_NUMBER);
  url.searchParams.set('text', text);
  url.searchParams.set('type', 'phone_number');
  url.searchParams.set('app_absent', '0');
  return url.href;
}

export const WHATSAPP_HELLO_URL = whatsappUrl(
  'Hi WizGrowth — I’d like to talk about growing my business.',
);

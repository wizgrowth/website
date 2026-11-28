import { WhatsAppIcon } from '@/app/components/icons/whatsapp-icon';
import { buttonVariants } from '@/app/components/ui/button';
import { WHATSAPP_HELLO_URL } from '@/app/constants/contact';
import { cn } from '@/lib/utils';

/** The floating "Chat on WhatsApp" button, fixed to the bottom right of every screen. */
export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_HELLO_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with WizGrowth on WhatsApp (opens in a new tab)"
      title="Chat on WhatsApp"
      className={cn(
        buttonVariants({ variant: 'outline' }),
        'fixed bottom-6 right-6 z-[200] size-12 rounded-full p-0 shadow-[0_2px_8px_rgba(20,20,19,0.16)] sm:w-auto sm:px-4',
      )}
    >
      <WhatsAppIcon />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}

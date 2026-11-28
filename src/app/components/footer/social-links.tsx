import { WhatsAppIcon } from '@/app/components/icons/whatsapp-icon';
import { buttonVariants } from '@/app/components/ui/button';
import { WHATSAPP_HELLO_URL } from '@/app/constants/contact';
import { cn } from '@/lib/utils';

// The four social channels. Icons are inline so there is nothing to load and they
// take their colour from the text around them.
const OUTLINE =
  'size-5 fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]';
const SOLID = 'size-5 fill-current stroke-none';

const CHANNELS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/wiz_growth/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={OUTLINE}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/wiz-growth/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={SOLID}>
        <path d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9H7v12H3.5ZM10 9h3.3v1.7A3.9 3.9 0 0 1 16.8 8.7C20.6 8.7 21 11.1 21 14.2V21h-3.5v-6.1c0-1.5 0-3.3-2-3.3s-2.1 1.6-2.1 3.2V21H10Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/wiz_growth',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={SOLID}>
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.3l7.9-9.1L1.4 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7 3.9H5.2L17.8 20Z" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: WHATSAPP_HELLO_URL,
    icon: <WhatsAppIcon className={SOLID} />,
  },
];

// On the footer's dark band, so the buttons are the dark variant (44px, for touch).
export function SocialLinks() {
  return (
    <div role="group" aria-label="WizGrowth social channels" className="flex gap-2">
      {CHANNELS.map((channel) => (
        <a
          key={channel.name}
          href={channel.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WizGrowth on ${channel.name} (opens in a new tab)`}
          title={channel.name}
          className={cn(buttonVariants({ variant: 'dark', size: 'icon' }), 'size-11')}
        >
          {channel.icon}
        </a>
      ))}
    </div>
  );
}

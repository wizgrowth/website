import { EnvelopeClosedIcon, MobileIcon, type RadixIcon } from '@/app/components/icons/radix-icons';
import { WhatsAppIcon } from '@/app/components/icons/whatsapp-icon';
import { buttonVariants } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';
import { CHANNELS } from '../../constants/contact';
import { ChatArt } from '../contact-art';

const ICONS: Record<string, RadixIcon> = { Call: MobileIcon, Email: EnvelopeClosedIcon };

/**
 * The three ways in, as a bento grid on a cream band: WhatsApp, the fastest and the one with the page's coral
 * button, is the big dark tile with a chat drawing; Call and Email are outline tiles beside it. Each tile is set
 * with the text recipe: [icon and label] [title and sentence] [action], 8 inside, 32 between. Two columns from
 * 768px (the big tile spans both), the grid from 1024px, one column on phones.
 */
export function Channels() {
  const [primary, ...others] = CHANNELS;
  return (
    <section aria-label="Contact channels" className="bg-muted py-16 md:py-24">
      <div className="container">
        <h2 className="sr-only">Ways to reach us</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          <Card
            variant="dark"
            className="grid grid-rows-[1fr_auto] gap-8 rounded-xl p-6 md:col-span-2 md:p-8 lg:col-span-6 lg:row-span-2"
          >
            <div
              aria-hidden="true"
              className="grid min-h-[200px] content-center justify-items-start"
            >
              <ChatArt />
            </div>
            <div className="grid gap-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-dark-elevated"
                >
                  <WhatsAppIcon className="fill-primary" />
                </span>
                <p className="text-nav-link text-on-dark-soft">{primary.label}</p>
              </div>
              <div className="grid gap-3">
                <h3 className="font-serif text-display-md">{primary.title}</h3>
                <p className="max-w-[44ch] text-body-md text-on-dark-soft">{primary.copy}</p>
              </div>
              <a href={primary.href} className={cn(buttonVariants(), 'justify-self-start')}>
                {primary.action}
              </a>
            </div>
          </Card>

          {others.map((channel) => {
            const Icon = ICONS[channel.title];
            return (
              <Card
                key={channel.title}
                variant="outline"
                className="grid content-between gap-8 p-6 md:p-8 lg:col-span-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary"
                  >
                    <Icon className="size-5" />
                  </span>
                  <p className="text-nav-link text-muted-foreground">{channel.label}</p>
                </div>
                <div className="grid gap-2">
                  <h3 className="text-title-md">{channel.title}</h3>
                  <p className="max-w-[44ch] text-body-md text-body">{channel.copy}</p>
                </div>
                <a
                  href={channel.href}
                  className={cn(buttonVariants({ variant: 'outline' }), 'justify-self-start')}
                >
                  {channel.action}
                </a>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

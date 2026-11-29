import { EnvelopeClosedIcon, MobileIcon } from '@/app/components/icons/radix-icons';
import { WhatsAppIcon } from '@/app/components/icons/whatsapp-icon';
import { buttonVariants } from '@/app/components/ui/button';
import { Card, cardVariants } from '@/app/components/ui/card';
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from '@/app/constants/contact';
import { WA_GROWTH } from '@/app/components/wg/constants';
import { cn } from '@/lib/utils';

type Action = {
  href: string;
  label: string;
  /** Opens in a new tab (WhatsApp and other sites). */
  external?: boolean;
};

type ContactBandProps = {
  /** The small line above the sentence, on the dark card. */
  meta?: string;
  title?: string;
  /** A long headline (more than a short sentence) needs the wider measure. */
  wideTitle?: boolean;
  body?: string;
  primary?: Action;
  secondary?: Action;
};

const TILE =
  'flex items-center gap-4 p-4 transition-colors md:p-6 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

/**
 * The close for a content page on the Claude look: one coral call-out band the width of the container, then the
 * phone and the email as two link tiles. The same shape as the home page's closing. Left, the headline and the
 * one primary action (the inverse outline button, since the coral is the page's single coral surface and white on
 * coral is only for large type). Right, a dark card with the small line, the sentence and the WhatsApp action
 * (small text goes on the dark card, never on the coral). Every prop has the standard copy as its default, so
 * `<ContactBand />` is the usual "Tell us what you’re trying to grow". The section has the id the header's
 * "Let's talk" falls back to without JavaScript; the primary action is a plain link (default `/contact/`, a real
 * booking form), not the enquiry dialog. Groups follow the text recipe: 8 or 16 inside, 32 between.
 */
export function ContactBand({
  meta = 'Talk to us',
  title = 'Tell us what you’re trying to grow',
  wideTitle = false,
  body = 'Thirty minutes on a call. We’ll look at your numbers, tell you what we’d fix first, and put it in writing. If we’re not the right fit, we’ll say that too.',
  primary = { href: '/contact/', label: 'Book a growth call' },
  secondary = { href: WA_GROWTH, label: 'WhatsApp us' },
}: ContactBandProps) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 py-16 md:py-24">
      <div className="container grid grid-cols-1 gap-4">
        <Card
          variant="primary"
          className="grid grid-cols-1 gap-12 rounded-xl p-8 md:p-12 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-16 lg:p-16"
        >
          <div className="grid justify-items-start gap-8">
            <h2
              id="contact-title"
              className={cn(
                'text-balance font-serif text-display-lg',
                wideTitle ? 'max-w-[24ch]' : 'max-w-[16ch]',
              )}
            >
              {title}
            </h2>
            <a
              href={primary.href}
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-auto min-h-10 max-w-full whitespace-normal py-2 text-left text-nav-link',
              )}
              {...(primary.external ? { target: '_blank', rel: 'noopener' } : {})}
            >
              {primary.label}
            </a>
          </div>

          <div className={cn(cardVariants({ variant: 'dark' }), 'grid gap-8 p-6 md:p-8')}>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-dark-elevated"
              >
                <WhatsAppIcon className="fill-primary" />
              </span>
              <p className="text-nav-link text-on-dark">{meta}</p>
            </div>
            <p className="text-body-md text-on-dark-soft">{body}</p>
            <a
              href={secondary.href}
              className={cn(
                buttonVariants({ variant: 'dark' }),
                'justify-self-start',
                'h-auto min-h-10 max-w-full whitespace-normal py-2 text-left text-nav-link',
              )}
              {...(secondary.external ? { target: '_blank', rel: 'noopener' } : {})}
            >
              {secondary.label}
            </a>
          </div>
        </Card>

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          <li className="grid">
            <a href={PHONE_HREF} className={cn(cardVariants({ variant: 'outline' }), TILE)}>
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary"
              >
                <MobileIcon className="size-5" />
              </span>
              <span className="min-w-0 text-title-sm text-foreground">{PHONE_DISPLAY}</span>
            </a>
          </li>
          <li className="grid">
            <a href={EMAIL_HREF} className={cn(cardVariants({ variant: 'outline' }), TILE)}>
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary"
              >
                <EnvelopeClosedIcon className="size-5" />
              </span>
              <span className="min-w-0 text-title-sm text-foreground [overflow-wrap:anywhere]">
                {EMAIL}
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

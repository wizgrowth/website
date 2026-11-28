import { EnquiryLink } from '@/app/components/enquiry/enquiry-link';
import { WhatsAppIcon } from '@/app/components/icons/whatsapp-icon';
import { buttonVariants } from '@/app/components/ui/button';
import { Card, cardVariants } from '@/app/components/ui/card';
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from '@/app/constants/contact';
import { cn } from '@/lib/utils';

const HANDOFF = [
  { label: 'Interested in', value: 'SEO & search' },
  { label: 'Timing', value: 'Ready to start' },
  { label: 'My goal', value: 'A sentence or two is enough.' },
] as const;

const TILE =
  'flex items-center gap-4 p-4 transition-colors md:p-6 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

/**
 * The close, as one coral call-out band the width of the container: the headline, the statement and the
 * action on the left (the one coral surface on the page, with large type only, since white on coral is 3.3:1),
 * and on the right a dark card previewing the WhatsApp message the enquiry prepares (no caption under it). Under it, the email and
 * the phone as two link tiles. The groups follow the settled text recipe: 8 or 16 inside, 32 between.
 */
export function Closing() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 py-16 md:py-24">
      <div className="container grid grid-cols-1 gap-4">
        <Card
          variant="primary"
          className="grid grid-cols-1 gap-12 rounded-xl p-8 md:p-12 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-16 lg:p-16"
        >
          <div className="grid justify-items-start gap-8">
            <div className="grid gap-4">
              <h2 id="contact-title" className="text-balance font-serif text-display-lg">
                Let’s make
                <br />
                what’s next.
              </h2>
              <p className="font-serif text-display-sm">
                A new challenge. A bigger ambition.
                <br />
                A better way forward.
                <br />
                It starts with a conversation.
              </p>
            </div>
            <EnquiryLink href={EMAIL_HREF} className={buttonVariants({ variant: 'outline' })}>
              Start a conversation
            </EnquiryLink>
          </div>

          <div className={cn(cardVariants({ variant: 'dark' }), 'grid gap-8 p-6 md:p-8')}>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-dark-elevated"
              >
                <WhatsAppIcon className="fill-primary" />
              </span>
              <p className="grid">
                <span className="text-nav-link text-on-dark">WhatsApp</span>
                <span className="text-caption text-on-dark-soft">{PHONE_DISPLAY}</span>
              </p>
            </div>

            <div className="grid gap-4">
              <p className="rounded-lg rounded-tl-xs bg-surface-dark-elevated p-4 text-body-md text-on-dark">
                Hi WizGrowth - I would like to talk about growing my business.
              </p>
              <dl className="m-0 grid gap-2 text-body-sm">
                {HANDOFF.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3 border-t border-surface-dark-elevated pt-2"
                  >
                    <dt className="text-on-dark-soft">{row.label}</dt>
                    <dd className="m-0 text-on-dark">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Card>

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          <li className="grid">
            <a href={EMAIL_HREF} className={cn(cardVariants({ variant: 'outline' }), TILE)}>
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 fill-none stroke-foreground [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <span className="min-w-0 text-title-sm text-foreground [overflow-wrap:anywhere]">
                {EMAIL}
              </span>
            </a>
          </li>
          <li className="grid">
            <a href={PHONE_HREF} className={cn(cardVariants({ variant: 'outline' }), TILE)}>
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 fill-none stroke-foreground [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7]"
                >
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                </svg>
              </span>
              <span className="min-w-0 text-title-sm text-foreground">{PHONE_DISPLAY}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

import { EnquiryLink } from '@/app/components/enquiry/enquiry-link';
import { Medallion } from '@/app/components/pattern/medallion';
import { cardVariants } from '@/app/components/ui/card';
import { Separator } from '@/app/components/ui/separator';
import { Wordmark } from '@/app/components/wordmark/wordmark';
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from '@/app/constants/contact';
import { ACADEMY_LINKS, AGENCY_LINKS } from '@/app/constants/site-links';
import { cn } from '@/lib/utils';
import { SocialLinks } from './social-links';

// Claude design system footer, with the site's signature: a dark band, soft light text, then a panel with a
// hairline whose orange-ringed circle of pentagons (the Cairo tiling) sits half off its edge behind the review
// cards, and last a huge wordmark as wide as the container. Links are the soft colour and turn full on-dark with
// an underline when hovered or focused. Groups follow the settled text recipe: 8 inside, 32 between.
const LINK =
  'rounded-xs underline-offset-[0.3em] transition-colors hover:text-on-dark hover:underline focus-visible:text-on-dark focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
const COLUMN_HEAD = 'text-title-sm text-on-dark';
const REVIEW = cn(
  cardVariants({ variant: 'dark-elevated' }),
  'grid gap-2 p-6 transition-colors hover:bg-surface-dark-soft',
  LINK,
);

/**
 * The site footer: the brand and its links, the contact details, the hours, the review profiles, a quote, the
 * copyright, and the wordmark.
 */
export function Footer() {
  return (
    <footer id="site-footer" className="bg-surface-dark pt-16 text-body-sm text-on-dark-soft">
      <div className="container grid gap-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="grid content-start justify-items-start gap-8 lg:col-span-4">
            <p className="font-serif text-display-sm text-on-dark">
              Independent thinking.
              <br />
              Forward momentum.
            </p>
            <div className="grid justify-items-start gap-4">
              <p>Let’s stay connected</p>
              <SocialLinks />
            </div>
            <nav aria-label="More" className="flex gap-6">
              <a href="/blog/" className={LINK}>
                Journal
              </a>
              <EnquiryLink href="#contact" className={LINK}>
                Let’s talk
              </EnquiryLink>
            </nav>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:col-span-8 lg:grid-cols-3">
            <nav aria-label="Agency" className="grid content-start gap-4">
              <h3 className={COLUMN_HEAD}>
                <a href="/services/" className={LINK}>
                  Agency
                </a>
              </h3>
              {AGENCY_LINKS.map((link) => (
                <a key={link.href} href={link.href} className={LINK}>
                  {link.title}
                </a>
              ))}
            </nav>

            <nav aria-label="Academy" className="grid content-start gap-4">
              <h3 className={COLUMN_HEAD}>
                <a href="/academy/" className={LINK}>
                  Academy
                </a>
              </h3>
              {ACADEMY_LINKS.map((link) => (
                <a key={link.href} href={link.href} className={LINK}>
                  {link.title}
                </a>
              ))}
            </nav>

            <div className="col-span-2 grid content-start gap-8 lg:col-span-1">
              <div className="grid gap-4">
                <h3 className={COLUMN_HEAD}>Say hello</h3>
                <address className="grid gap-2 not-italic">
                  <a href={PHONE_HREF} className={LINK}>
                    {PHONE_DISPLAY}
                  </a>
                  <a href={EMAIL_HREF} className={LINK}>
                    {EMAIL}
                  </a>
                  <span>Kerala, India</span>
                </address>
              </div>
              <div className="grid gap-4">
                <h3 className={COLUMN_HEAD}>Opening Hours</h3>
                <dl className="m-0 grid gap-2">
                  <div className="flex max-w-60 justify-between gap-4">
                    <dt>Mon - Fri</dt>
                    <dd className="m-0 text-on-dark">9AM - 8PM</dd>
                  </div>
                  <div className="flex max-w-60 justify-between gap-4">
                    <dt>Sat - Sun</dt>
                    <dd className="m-0 text-on-dark">10AM - 5PM</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="relative isolate grid grid-cols-1 gap-12 overflow-clip rounded-xl border border-surface-dark-elevated p-8 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:p-12">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Medallion
              tone="dark"
              kind="pentagons"
              size={44}
              className="left-1/2 top-full w-[min(560px,190%)] opacity-80 -translate-x-1/2 -translate-y-1/3 lg:left-auto lg:right-0 lg:top-1/2 lg:w-[620px] lg:translate-x-1/3 lg:-translate-y-1/2"
            />
          </div>

          <div className="grid content-start gap-8 lg:col-span-6">
            <h3 className="font-serif text-display-md text-on-dark">
              A little proof.
              <br />
              Not just promises.
            </h3>
            <blockquote className="m-0 grid max-w-[44ch] gap-2">
              <p className="font-serif text-display-sm text-on-dark">
                “Beware of little expenses, a small leak will sink a great ship”
              </p>
              <cite className="not-italic">Benjamin Franklin</cite>
            </blockquote>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
            <a
              href="https://clutch.co/profile/wizgrowth"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Read WizGrowth reviews on Clutch (opens in a new tab)"
              className={REVIEW}
            >
              <strong className="text-title-md text-on-dark">Clutch</strong>
              <span>Read our reviews</span>
            </a>
            <a
              href="https://www.trustpilot.com/review/wizgrowth.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Read WizGrowth reviews on Trustpilot (opens in a new tab)"
              className={REVIEW}
            >
              <strong className="text-title-md text-on-dark">Trustpilot</strong>
              <span>Read our reviews</span>
            </a>
          </div>
        </div>

        <div className="grid gap-8">
          <Separator className="bg-surface-dark-elevated" />
          <p className="text-caption">Copyright © WizGrowth Inc. 2026</p>
        </div>

        <a
          href="#top"
          aria-label="WizGrowth home"
          className="block rounded-xs pb-8 [container-type:inline-size]"
        >
          <Wordmark size="xl" className="block text-on-dark" />
        </a>
      </div>
    </footer>
  );
}

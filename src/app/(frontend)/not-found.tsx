import { Medallion } from '@/app/components/pattern/medallion';
import { buttonVariants } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';

export const metadata = {
  title: 'Page not found',
  description: 'The page you asked for is not here. Start from the WizGrowth home page.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Page not found',
    description: 'Page not found',
    type: 'website',
  },
};

/**
 * The 404 for every URL on the site: inside the root layout, so the header and footer are there to help. One wide dark
 * card on the hero's coral glow. Behind the words, half off the right edge, sits the page's own medallion: a maze, with
 * one coral thread that winds in from the edge and stops at a coral point. The way in ends nowhere, like the page.
 */
export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="relative isolate overflow-clip py-16 md:py-24"
    >
      <div className="container">
        <div className="relative">
          {/* The hero's soft coral glow, wider than the card, behind it. Decorative. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[8%] -bottom-[16%] -top-[24%] -z-10 bg-[radial-gradient(ellipse_closest-side,hsl(var(--primary)/0.34),hsl(var(--primary)/0.15)_55%,transparent)]"
          />
          <Card
            variant="dark"
            className="relative isolate grid content-start overflow-clip rounded-xl p-8 text-left md:p-16 lg:min-h-[520px] lg:grid-cols-[7fr_5fr] lg:content-center lg:items-center"
          >
            <div className="relative z-10 grid justify-items-start gap-8">
              <div className="grid gap-4">
                <p className="font-serif text-display-md tabular-nums text-primary">404</p>
                <h1
                  id="not-found-title"
                  className="max-w-[16ch] text-balance font-serif text-display-xl"
                >
                  This page <span className="text-primary">isn’t here.</span>
                </h1>
                <p className="max-w-[44ch] text-pretty text-title-md text-on-dark-soft">
                  The link may be out of date, or the page may have moved. The work is all still
                  here — start from the home page, or tell us what you were looking for.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a href="/" className={buttonVariants()}>
                  Back to home
                </a>
                <a href="/contact/" className={buttonVariants({ variant: 'dark' })}>
                  Talk to us
                </a>
              </div>
            </div>
            {/* On a phone the circle sits in this empty strip under the buttons, so the whole thread shows. */}
            <div aria-hidden="true" className="h-48 lg:hidden" />
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <Medallion
                tone="dark"
                kind="maze"
                className="-bottom-20 -right-12 w-[320px] opacity-80 lg:bottom-auto lg:right-0 lg:top-1/2 lg:w-[640px] lg:-translate-y-1/2 lg:translate-x-[34%]"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

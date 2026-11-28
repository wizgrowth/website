import { EnquiryLink } from '@/app/components/enquiry/enquiry-link';
import { buttonVariants } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';
import { ExperimentArt, OfferArt, ResultArt, StrategyArt } from '../academy-art';

const JOURNEY = [
  {
    title: 'Find the strategy.',
    copy: 'Audience, intent, positioning and the problem worth solving.',
    art: <StrategyArt />,
  },
  {
    title: 'Run the experiment.',
    copy: 'Turn a clear hypothesis into content, a campaign or a landing page.',
    art: <ExperimentArt />,
  },
  {
    title: 'Read the result.',
    copy: 'Understand what happened and decide what to try next.',
    art: <ResultArt />,
  },
] as const;

/**
 * The academy as a bento grid: an editorial header (headline left, intro and link right), then tiles of
 * different sizes and surfaces on a 12-column grid: one big cream tile (the offer, with its drawing), the
 * three steps as small outline tiles (each with a drawing), and the price on a dark tile. Each tile is set
 * with the settled text recipe (groups, 8 inside, 32 between). Below 1024px the grid is two columns, then one.
 * The steps stay an ordered list (`contents` lets the items sit in the grid).
 */
export function Academy() {
  return (
    <section id="academy" aria-labelledby="academy-title" className="scroll-mt-24 py-16 md:py-24">
      <div className="container grid grid-cols-1 gap-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-x-8">
          <h2 id="academy-title" className="font-serif text-display-lg lg:col-span-7">
            Learn it.
            <br />
            Then do it.
          </h2>
          <div className="grid justify-items-start gap-8 lg:col-span-4 lg:col-start-9">
            <p className="max-w-[44ch] text-title-md text-body-strong">
              For the people behind the next big move. Get closer to the thinking, tools and
              everyday decisions that shape growth marketing.
            </p>
            <a href="/academy/" className={buttonVariants({ variant: 'link' })}>
              Inside the academy
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:auto-rows-[minmax(300px,auto)] lg:grid-cols-12">
          <Card className="grid grid-rows-[auto_1fr] gap-8 p-6 md:col-span-2 md:p-8 lg:col-span-6 lg:row-span-2">
            <div className="grid gap-3">
              <h3 className="font-serif text-display-md">
                Less watching.
                <br />
                More working it out.
              </h3>
              <p className="max-w-[44ch] text-body-md text-body">
                A proposed learning journey that connects marketing ideas with the decisions behind
                them.
              </p>
            </div>
            <div aria-hidden="true" className="grid min-h-[200px] place-items-center">
              <OfferArt />
            </div>
          </Card>

          <ol role="list" className="contents list-none">
            {JOURNEY.map((step) => (
              <li key={step.title} className="grid lg:col-span-3">
                <Card
                  variant="outline"
                  className="grid content-between justify-items-center gap-8 p-6 text-center md:p-8"
                >
                  <div aria-hidden="true" className="grid h-24 place-items-center">
                    {step.art}
                  </div>
                  <div className="grid justify-items-center gap-2">
                    <h4 className="text-title-md">{step.title}</h4>
                    <p className="text-body-md text-body">{step.copy}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>

          <Card variant="dark" className="grid content-between gap-8 p-6 md:p-8 lg:col-span-3">
            <div className="grid gap-2">
              <p className="font-serif text-display-sm tabular-nums">₹30,000</p>
              <p className="text-body-md text-on-dark-soft">
                Twelve weeks, ₹30,000, a new batch every month. Full syllabus and dates on the{' '}
                <a
                  href="/academy/"
                  className="rounded-xs text-on-dark underline underline-offset-[0.2em]"
                >
                  academy page
                </a>
                .
              </p>
            </div>
            <EnquiryLink
              href="/academy/"
              goal="academy"
              onlyIfEmpty
              className={cn(buttonVariants(), 'justify-self-start')}
            >
              Ask about the academy
            </EnquiryLink>
          </Card>
        </div>
      </div>
    </section>
  );
}

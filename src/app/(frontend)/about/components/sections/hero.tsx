import { Medallion } from '@/app/components/pattern/medallion';
import { Card } from '@/app/components/ui/card';
import { FlywheelArt } from '../about-art';

/**
 * The opening: an editorial header (the headline left, who the company is right, the paragraph the same width as the
 * story's below), then one wide cream panel at container width with a honeycomb medallion behind a card that draws
 * the flywheel in a picture. The panel follows the settled recipe (cream, one medallion much bigger than the card
 * on it).
 */
export function Hero() {
  return (
    <section aria-labelledby="about-title" className="py-12 md:py-16">
      <div className="container grid grid-cols-1 gap-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-x-8">
          <h1 id="about-title" className="font-serif text-display-xl lg:col-span-7">
            <span className="block">Grow brands.</span> <span className="block">Grow people.</span>
          </h1>
          <p className="max-w-[52ch] text-pretty text-title-md text-body-strong lg:col-span-5 lg:col-start-8">
            WizGrowth is a growth marketing agency and digital marketing academy in Kochi, Kerala —
            one company, one flywheel. The agency runs growth as a craft for brands across India and
            beyond; the academy trains the next generation of marketers on that same live work.
          </p>
        </div>

        <div className="relative isolate grid place-items-center overflow-clip rounded-xl bg-card px-4 py-12 sm:px-8 lg:min-h-[480px] lg:px-16 lg:py-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Medallion
              tone="cream"
              kind="hexagons"
              size={34}
              className="left-1/2 top-1/2 w-[min(820px,170%)] -translate-x-1/2 -translate-y-1/2"
            />
          </div>
          <Card
            variant="outline"
            className="w-[min(100%,640px)] p-6 shadow-[0_1px_3px_rgba(20,20,19,0.08)] sm:p-8"
          >
            <FlywheelArt />
          </Card>
        </div>
      </div>
    </section>
  );
}

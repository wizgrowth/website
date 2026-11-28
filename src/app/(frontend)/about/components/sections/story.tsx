import { Medallion } from '@/app/components/pattern/medallion';
import { Card } from '@/app/components/ui/card';

/**
 * Why the agency and the academy are one company: on a cream band, an editorial header (the argument), then the
 * one line it ends on as a dark call-out with a squares medallion half off its edge (the statement section's
 * recipe on the home page). The line is the paragraph's last sentence, set large instead of in bold.
 */
export function Story() {
  return (
    <section aria-labelledby="story-title" className="bg-muted py-16 md:py-24">
      <div className="container grid grid-cols-1 gap-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-x-8">
          <h2 id="story-title" className="text-balance font-serif text-display-lg lg:col-span-6">
            Why one company does both
          </h2>
          <p className="max-w-[52ch] text-pretty text-title-md text-body-strong lg:col-span-5 lg:col-start-8">
            Agencies hoard method; academies recycle theory. We built WizGrowth on the bet that each
            one fixes the other. Client campaigns generate the proof and playbooks the academy
            teaches from, and the academy produces the talent, referrals and community that
            strengthen the agency. Say it in one line:
          </p>
        </div>

        <Card
          variant="dark"
          className="relative isolate grid min-h-[320px] content-center overflow-clip rounded-xl p-8 md:p-16 lg:min-h-[340px] lg:grid-cols-[7fr_5fr] lg:items-center"
        >
          <p className="relative z-10 font-serif text-display-md first-letter:uppercase">
            <span className="text-on-dark-soft">we grow brands,</span>
            <br />
            and we grow the people
            <br />
            <span className="text-primary">who grow brands.</span>
          </p>
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Medallion
              tone="dark"
              kind="squares"
              size={40}
              className="-bottom-32 -right-24 w-[320px] opacity-60 lg:bottom-auto lg:-right-40 lg:top-1/2 lg:w-[560px] lg:-translate-y-1/2"
            />
          </div>
        </Card>
      </div>
    </section>
  );
}

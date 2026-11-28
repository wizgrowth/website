import { Card, cardVariants } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';
import { EnquiryButton } from '../enquiry-button';

/**
 * The close of the index: the coral call-out band (the home page's closing recipe). The headline and the one
 * action (the inverse button) on the coral; on the right a dark card with the small line and the sentence (small
 * text never sits on the coral).
 */
export function BottomCta() {
  return (
    <section aria-labelledby="journal-cta-title" className="py-16 md:py-24">
      <div className="container">
        <Card
          variant="primary"
          className="grid grid-cols-1 gap-12 rounded-xl p-8 md:p-12 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-16 lg:p-16"
        >
          <div className="grid justify-items-start gap-8">
            <h2 id="journal-cta-title" className="text-balance font-serif text-display-lg">
              Your growth story.
              <br />
              What happens next?
            </h2>
            <EnquiryButton label="Let’s work on my growth" variant="outline" />
          </div>
          <div className={cn(cardVariants({ variant: 'dark' }), 'grid gap-8 p-6 md:p-8')}>
            <p className="text-nav-link text-on-dark-soft">From a good read to a good next step</p>
            <p className="text-body-md text-on-dark">
              Bring us the question you’re working through. We’ll help you find a clearer direction.
            </p>
            <p className="text-caption text-on-dark-soft">Start with a short brief.</p>
          </div>
        </Card>
      </div>
    </section>
  );
}

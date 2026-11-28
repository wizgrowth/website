import type { ReactNode } from 'react';
import { Card, cardVariants } from '@/app/components/ui/card';
import { cn } from '@/lib/utils';

type CtaProps = {
  /** The big figure on the dark card (15 seats, 12 weeks, 8, 10). */
  code: string;
  /** The heading's content. */
  title: ReactNode;
  copy: string;
  /** The button (`LeadButton`, in its `outline` variant on the coral). */
  action: ReactNode;
};

/**
 * The close of every academy page: the coral call-out band (the home page's closing recipe). The heading and the one
 * button on the coral; on the right a dark card with the figure large in serif and the sentence (small text never
 * sits on the coral). The section has `id="enquire"` and, inside it, `id="contact"` (the header's "Let's talk"
 * falls back to it without JavaScript).
 */
export function Cta({ code, title, copy, action }: CtaProps) {
  return (
    <section id="enquire" className="scroll-mt-24 py-16 md:py-24">
      <div className="container">
        <Card
          variant="primary"
          className="grid grid-cols-1 gap-12 rounded-xl p-8 md:p-12 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-16 lg:p-16"
        >
          <div id="contact" className="grid scroll-mt-24 justify-items-start gap-8">
            <h2 className="text-balance font-serif text-display-lg">{title}</h2>
            {action}
          </div>
          <div className={cn(cardVariants({ variant: 'dark' }), 'grid gap-4 p-6 md:p-8')}>
            <p className="font-serif text-display-xl tabular-nums text-primary">{code}</p>
            <p className="text-body-md text-on-dark-soft">{copy}</p>
          </div>
        </Card>
      </div>
    </section>
  );
}

import { Band } from '@/app/components/band/band';
import { buttonVariants } from '@/app/components/ui/button';
import { CtaCard } from '../../../components/kit';

/** The question before the FAQ: one sentence (the band's `h2`) and one button to `#contact`, on a dark card. */
export function Cta() {
  return (
    <Band>
      <CtaCard
        title="Do you already know the topic but not the angle?"
        action={
          <a href="#contact" className={buttonVariants()}>
            Turn one topic into a stronger angle
          </a>
        }
      />
    </Band>
  );
}

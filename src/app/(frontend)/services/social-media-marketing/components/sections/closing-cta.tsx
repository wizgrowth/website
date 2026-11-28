import { Band } from '@/app/components/band/band';
import { buttonVariants } from '@/app/components/ui/button';
import { CtaCard } from '../../../components/kit';

/** The question before the FAQ: one line (the band's `h2`) and one button that jumps to the contact section. */
export function ClosingCta() {
  return (
    <Band>
      <CtaCard
        title="If the calendar feels busy but the brand still feels invisible, the system needs work."
        action={
          <a href="#contact" className={buttonVariants()}>
            Pressure-test my publishing rhythm
          </a>
        }
      />
    </Band>
  );
}

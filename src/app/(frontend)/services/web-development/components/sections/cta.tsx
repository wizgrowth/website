import { Band } from '@/app/components/band/band';
import { buttonVariants } from '@/app/components/ui/button';
import { CtaCard } from '../../../components/kit';

/** "Before rebuilding the site, map where the current one loses the decision.": one question (the band's `h2`) and one action before the FAQ. */
export function Cta() {
  return (
    <Band>
      <CtaCard
        title="Before rebuilding the site, map where the current one loses the decision."
        action={
          <a href="#contact" className={buttonVariants()}>
            Map my conversion leaks
          </a>
        }
      />
    </Band>
  );
}

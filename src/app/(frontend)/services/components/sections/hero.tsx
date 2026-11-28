import { HeroAccent, PageHero } from '@/app/components/page-hero/page-hero';
import { buttonVariants } from '@/app/components/ui/button';
import { GrowthCheck } from '../growth-check';

/** The opening: the headline and two actions, then the growth check as the hero card. */
export function Hero() {
  return (
    <PageHero
      title={
        <>
          Six disciplines.
          <br />
          <HeroAccent>One useful starting point.</HeroAccent>
        </>
      }
      copy="You should not need to know whether the answer is SEO, paid media, content or web development. Tell us what feels stuck and the page will show you the most likely place to start."
      note="30-second check. No form. Pick the closest problem."
      actions={
        <>
          <a href="#growth-check" className={buttonVariants()}>
            Find my starting point
          </a>
          <a href="#services" className={buttonVariants({ variant: 'outline' })}>
            Browse all services
          </a>
        </>
      }
      card={<GrowthCheck />}
    />
  );
}

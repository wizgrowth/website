import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { buttonVariants } from '@/app/components/ui/button';
import { AcademyHero, HeroAccent, HeroCard, HeroFacts, HeroTail } from '../../../components/hero';
import { LeadButton } from '../../../components/lead-button';
import { whatsapp } from '../../../lib/whatsapp';
import { COURSE_NAME, FACTS, WHATSAPP_TEXT } from '../../constants/owners';

/** The business owners' hero: get found on Google and AI search. */
export function Hero() {
  return (
    <AcademyHero
      title={
        <>
          Digital Marketing <HeroAccent>for Business Owners.</HeroAccent>{' '}
          <HeroTail>Get found on Google and AI search.</HeroTail>
        </>
      }
      copy="Six weeks, one evening a week, working on your own business. Learn to do your own SEO, content and AI-search visibility — or learn how to judge the people you pay to do it."
      actions={
        <>
          <LeadButton course={COURSE_NAME} href={whatsapp(WHATSAPP_TEXT)}>
            Book a 15-minute fit call
          </LeadButton>
          <a href="/services/" className={buttonVariants({ variant: 'outline' })}>
            Prefer it done for you? <ArrowTopRightIcon aria-hidden="true" />
          </a>
        </>
      }
      card={
        <HeroCard
          inShort={
            <>
              <strong>WizGrowth Academy</strong> runs this digital marketing for business owners
              programme for founders who want to understand SEO, content and AI search. It runs for
              6 weeks, costs ₹30,000 and is capped at 10 owners.
            </>
          }
        >
          <HeroFacts facts={FACTS} />
        </HeroCard>
      }
    />
  );
}

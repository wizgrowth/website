import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { buttonVariants } from '@/app/components/ui/button';
import { AcademyHero, HeroAccent, HeroCard, HeroTail, HeroTopics } from '../hero';
import { LeadButton } from '../lead-button';
import { TOPICS } from '../../constants/hub';
import { whatsapp } from '../../lib/whatsapp';

const COURSE = 'Digital Marketing Course with AI';

/** The hub's hero: the promise, the enquiry button, and the link to the 12-week course. */
export function Hero() {
  return (
    <AcademyHero
      title={
        <>
          Digital marketing courses in Kerala <HeroAccent>for how people search now.</HeroAccent>{' '}
          <HeroTail>Google, ChatGPT and AI Overviews.</HeroTail>
        </>
      }
      copy="Batches of 15, taught live by a working SEO and content marketer. Learn on a real website you own and leave with rankings, published work and reporting you can show."
      actions={
        <>
          <LeadButton
            course={COURSE}
            href={whatsapp("Hi WizGrowth Academy — I'd like details about the next batch.")}
          >
            Enquire on WhatsApp
          </LeadButton>
          <a
            href="/academy/digital-marketing-course/"
            className={buttonVariants({ variant: 'outline' })}
          >
            See the 12-week course <ArrowTopRightIcon aria-hidden="true" />
          </a>
        </>
      }
      card={
        <HeroCard
          inShort={
            <>
              <strong>WizGrowth Academy</strong> is a digital marketing academy in Kochi running
              live digital marketing courses in Kerala for freshers, working marketers and business
              owners. The 12-week beginner course costs ₹30,000 and is capped at 15 students per
              batch.
            </>
          }
        >
          <HeroTopics topics={TOPICS} />
        </HeroCard>
      }
    />
  );
}

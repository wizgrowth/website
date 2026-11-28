import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { buttonVariants } from '@/app/components/ui/button';
import { AcademyHero, HeroAccent, HeroCard, HeroFacts, HeroTail } from '../../../components/hero';
import { LeadButton } from '../../../components/lead-button';
import { whatsapp } from '../../../lib/whatsapp';
import { COURSE_NAME, FACTS } from '../../constants/course';

/** The course hero: build something real in 12 weeks. */
export function Hero() {
  return (
    <AcademyHero
      title={
        <>
          Digital Marketing Course with AI <HeroAccent>in Kochi.</HeroAccent>{' '}
          <HeroTail>SEO, content and AI search — beginner to job-ready in 12 weeks.</HeroTail>
        </>
      }
      copy="Build a real website, rank it in Google, publish content built for AI search, run your first Google Ads campaign, and leave with a portfolio employers can check."
      actions={
        <>
          <LeadButton
            course={COURSE_NAME}
            href={whatsapp(
              "Hi WizGrowth Academy — I'd like to join the next 12-week Digital Marketing Course with AI.",
            )}
          >
            Reserve a seat
          </LeadButton>
          <a href="#curriculum" className={buttonVariants({ variant: 'outline' })}>
            See the curriculum <ArrowTopRightIcon aria-hidden="true" />
          </a>
        </>
      }
      card={
        <HeroCard
          inShort={
            <>
              <strong>WizGrowth Academy</strong> runs this digital marketing course in Kochi for
              final-year students, freshers and career-switchers. It runs for 12 weeks, costs
              ₹30,000 and is capped at 15 students.
            </>
          }
        >
          <HeroFacts facts={FACTS} />
        </HeroCard>
      }
    />
  );
}

import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { buttonVariants } from '@/app/components/ui/button';
import { AcademyHero, HeroAccent, HeroCard, HeroFacts, HeroTail } from '../../../components/hero';
import { LeadButton } from '../../../components/lead-button';
import { whatsapp } from '../../../lib/whatsapp';
import { COURSE_NAME, FACTS, WHATSAPP_TEXT } from '../../constants/mentorship';

/** The mentorship hero: from running one channel to owning organic growth. */
export function Hero() {
  return (
    <AcademyHero
      title={
        <>
          Advanced Digital Marketing Mentorship <HeroAccent>for Working Professionals.</HeroAccent>{' '}
          <HeroTail>Move from running one channel to owning organic growth.</HeroTail>
        </>
      }
      copy="For marketers with 1–5 years' experience who already execute SEO, content or social and want the next role. Work on a live business website, then continue in a small monthly mentorship group."
      actions={
        <>
          <LeadButton course={COURSE_NAME} href={whatsapp(WHATSAPP_TEXT)}>
            Apply on WhatsApp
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
              <strong>WizGrowth Academy</strong> runs this advanced digital marketing course for
              working professionals with 1–5 years of experience. The core course runs for 12 weeks
              at ₹30,000; optional mentorship continues at ₹10,000 a month.
            </>
          }
        >
          <HeroFacts facts={FACTS} />
        </HeroCard>
      }
    />
  );
}

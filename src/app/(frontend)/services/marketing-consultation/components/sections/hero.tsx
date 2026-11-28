import { HeroAccent, PageHero } from '@/app/components/page-hero/page-hero';
import { buttonVariants } from '@/app/components/ui/button';
import { EMAIL_HREF, HERO_FACTS, TRIAGE, WHATSAPP_HREF } from '../../constants/consult';
import { TriageCard } from '../triage-card';

/** The opening: "Marketing advice you can check against your own numbers.", two actions, and the 30-minute growth check (a situation picker) as the hero card. */
export function Hero() {
  return (
    <PageHero
      title={
        <>
          Marketing advice you can check against your own <HeroAccent>numbers.</HeroAccent>
        </>
      }
      copy="Most businesses we meet are spending on ads, an agency or a freelancer, and nobody can say clearly what’s paying off. We start with your actual numbers, tell you what’s working and what isn’t, and hand you a written plan. If you should keep your current agency, we’ll say so."
      actions={
        <>
          <a href={EMAIL_HREF} className={buttonVariants()}>
            Book a free consultation
          </a>
          <a
            href={WHATSAPP_HREF}
            className={buttonVariants({ variant: 'outline' })}
            target="_blank"
            rel="noopener"
          >
            WhatsApp us
          </a>
        </>
      }
      card={<TriageCard situations={TRIAGE} facts={HERO_FACTS} />}
    />
  );
}

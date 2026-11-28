import { EnquiryLink } from '@/app/components/enquiry/enquiry-link';
import { buttonVariants } from '@/app/components/ui/button';
import { cn } from '@/lib/utils';
import { CitedVisual, CommunityVisual, SearchVisual } from '../goal-visuals';
import { GoalSwitcher, type Goal } from '../goal-switcher';

const GOAL_INTRO = { title: 'A small step to try', sub: 'Pick a goal and find a starting point.' };
const GOAL_FOOT = { cta: 'Help me decide' };

const GOALS: readonly Goal[] = [
  {
    id: 'search',
    name: 'Get found.',
    channel: 'SEO',
    title: 'Answer a question your customers ask.',
    copy: 'Give that question a clear, useful page. Start with what your audience actually needs.',
    cta: 'See the SEO approach',
    href: '/services/seo/',
  },
  {
    id: 'ai',
    name: 'Get cited.',
    channel: 'AI visibility',
    title: 'Make your expertise easy to reference.',
    copy: 'Publish clear answers with examples and sources. Help AI tools understand what your business does.',
    cta: 'See the AI visibility approach',
    href: '/services/ai-search-visibility/',
  },
  {
    id: 'social',
    name: 'Build community.',
    channel: 'Social media',
    title: 'Give people a reason to join in.',
    copy: 'Share one useful idea, ask a real question, and reply. Build conversations, not just a busier feed.',
    cta: 'See the AI visibility service',
    href: '/services/ai-search-visibility/',
  },
];

/**
 * The first screen, laid out like a product page: the headline, one sentence and the action centred on
 * the canvas, then the goal guide as a single centred card on a soft coral glow, with the delta photograph
 * floating beside it on wide screens.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-clip pb-16 pt-12 md:pb-24 md:pt-24"
    >
      <div className="container grid justify-items-center gap-6 text-center">
        <h1 id="hero-title" className="font-serif text-display-xl">
          Great brands.
          <br />
          Bigger futures.
        </h1>
        <p className="max-w-[48ch] text-balance text-title-md text-body-strong">
          Get found. Get chosen. Keep growing. We bring search, demand and AI visibility together to
          move your brand forward.
        </p>
        <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <EnquiryLink href="#contact" className={cn(buttonVariants(), 'w-full sm:w-auto')}>
            Let’s talk growth
          </EnquiryLink>
          <a
            href="#expertise"
            className={cn(buttonVariants({ variant: 'outline' }), 'w-full sm:w-auto')}
          >
            What we do
          </a>
        </div>
        <p className="mt-2 text-body-sm text-muted-foreground">
          A growth marketing agency and academy in Kochi, Kerala.
        </p>
      </div>

      <div className="container mt-12 md:mt-16">
        <div className="relative">
          {/* The glow: coral at low strength, wider than the card, behind it. Decorative. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[8%] -bottom-[14%] -top-[24%] -z-10 bg-[radial-gradient(ellipse_closest-side,hsl(var(--primary)/0.34),hsl(var(--primary)/0.15)_55%,transparent)]"
          />
          <GoalSwitcher
            intro={GOAL_INTRO}
            goals={GOALS}
            foot={GOAL_FOOT}
            visuals={{ search: <SearchVisual />, ai: <CitedVisual />, social: <CommunityVisual /> }}
          />
        </div>
      </div>
    </section>
  );
}

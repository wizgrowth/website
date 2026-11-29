import type { BlogInner } from '@/payload-types';
import { WA_CAREER_REVIEW } from '@/app/components/wg/constants';
import type { GoalKey } from '@/app/components/enquiry/enquiry-goals';

export type Offer = {
  goal: GoalKey;
  title: string;
  copy: string;
  label: string;
  whatsapp?: string;
};

// The call to action at the end of an article, chosen by its topic. Goals are the ones the enquiry
// dialog offers; 'academy' pre-selects the academy route, as the home page's own academy buttons do.
const OFFERS: Record<string, Offer> = {
  career: {
    goal: 'academy',
    title: 'Stuck at the ₹6–8 LPA wall? Let’s look at why.',
    copy: 'A 30-minute review of your portfolio and your last two case studies, with the one thing to fix before your next negotiation. No pitch.',
    label: 'Book a career review',
    whatsapp: WA_CAREER_REVIEW,
  },
  academy: {
    goal: 'academy',
    title: 'Curious about learning this properly?',
    copy: 'Tell us what you want to be able to do in six months. We’ll say honestly whether the academy is the right route, and what to do if it isn’t.',
    label: 'Ask about the academy',
  },
  'seo-content': {
    goal: 'seo',
    title: 'Let’s connect your expertise with the people looking for it.',
    copy: 'Share your website and the searches you want to show up for. Use the brief to explain what you’ve tried and where it stalled.',
    label: 'Discuss my SEO',
  },
  ai: {
    goal: 'ai',
    title: 'Make your expertise easier to understand.',
    copy: 'Share your website and the questions buyers ask. Tell us where you want help with your AI visibility.',
    label: 'Discuss my AI visibility',
  },
  'local-business': {
    goal: 'seo',
    title: 'Get found by the customers nearest to you.',
    copy: 'Tell us where you are, who you serve and how people find you today. We’ll start with the gap that matters most.',
    label: 'Discuss my local visibility',
  },
  'business-owners': {
    goal: 'unsure',
    title: 'Start with the problem you want to solve.',
    copy: 'Share your audience, current challenge and constraints. You don’t need to choose a marketing channel first.',
    label: 'Find my next growth step',
  },
};

const DEFAULT_OFFER: Offer = {
  goal: 'unsure',
  title: 'Turn what you’ve read into your next growth step.',
  copy: 'Tell us what’s holding your business back. Let’s work out where search, content or your website can help.',
  label: 'Discuss my growth goals',
};

export function offerFor(post: Pick<BlogInner, 'category'>): Offer {
  return OFFERS[post.category?.[0] ?? ''] ?? DEFAULT_OFFER;
}

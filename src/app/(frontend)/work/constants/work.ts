import type { Crumb } from '@/app/components/breadcrumb/page-breadcrumb';

/** The page has no CMS record: this is its title and description. */
export const WORK_META = {
  path: '/work/',
  title: 'Work & Track Record — WizGrowth',
  description:
    'Where the WizGrowth method was built: growth roles at SurveySparrow and Emvigo Technologies, and a B2B funnel taken from zero to steady monthly inbound.',
} as const;

/** The visible trail and the BreadcrumbList structured data both read this. */
export const WORK_CRUMBS: Crumb[] = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work/' },
];

/** A titled sentence: a chapter of the founder's track record, or a part of a case study. */
export type Step = { title: string; copy: string };

// The flagship client is not named. The track record names the companies
// as places the founder worked, which is different and is fine.
export const FLAGSHIP = {
  title: 'From zero to a compounding inbound engine',
  copy: 'A complete marketing funnel built from scratch: SEO foundations and technical cleanup, answer-first content engineered for AI citations, and Google Ads for immediate pipeline. The result — consistent monthly organic conversions, with ChatGPT and Perplexity now naming the brand in buyer-intent answers. We’ll walk you through the live dashboards on a call.',
  figure: '0→1',
  figureCaption: 'Zero to monthly inbound — organic, AI-cited and paid',
} as const;

/** The two chapters that shaped how the founder works. */
export const CHAPTERS: readonly Step[] = [
  {
    title: 'SurveySparrow — global SaaS.',
    copy: 'Growth marketing inside a fast-scaling survey-software company competing in a crowded worldwide category — where every experiment had to justify itself in numbers.',
  },
  {
    title: 'Emvigo Technologies — B2B IT services.',
    copy: 'Built and ran the full marketing engine for a B2B technology services company: SEO, content, paid and analytics under one hat, from zero to a working inbound pipeline.',
  },
];

/** What every WizGrowth case study will contain. */
export const CASE_STUDY_PARTS: readonly Step[] = [
  {
    title: 'The baseline.',
    copy: 'Where the numbers stood before we touched anything — no “400% growth” without showing the denominator.',
  },
  {
    title: 'What we tried, including the failures.',
    copy: 'The structures that didn’t work teach more than the one that did.',
  },
  {
    title: 'The verified outcome.',
    copy: 'Screenshots, periods, and the client’s sign-off on every figure.',
  },
];

export const REVIEW_NOTE = {
  label: 'As client studies clear review',
  copy: 'They’ll appear here, to that standard. Until then, we’re happy to walk you through live dashboards and connect you with references on a call — ask, and we’ll set it up.',
} as const;

import type { Crumb } from '@/app/components/breadcrumb/page-breadcrumb';
import { CANONICAL_ORIGIN, ORG_ID } from '@/app/components/wg';

/** Metadata used when the page has no CMS record (it has none: all copy is in this folder). */
export const ABOUT_META = {
  path: '/about/',
  title: 'About WizGrowth — Grow Brands. Grow People.',
  description:
    'WizGrowth is a growth marketing agency and academy in Kochi, Kerala, founded by Vismaya Babu. Client campaigns power the curriculum; trained talent powers the agency.',
} as const;

/** The visible trail and the BreadcrumbList structured data both read this. */
export const ABOUT_CRUMBS: Crumb[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
];

export const ABOUT_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: `${CANONICAL_ORIGIN}/about/`,
  about: { '@id': ORG_ID },
};

/** The four working values: a word (the tile's title) and one sentence (it starts lower case; the tile capitalises it). */
export const VALUES = [
  {
    word: 'Honest',
    copy: 'real numbers with named sources — we publish the figures this industry keeps quiet, including the ones that make our own market look less shiny.',
  },
  { word: 'Warm', copy: 'plain language, generous teaching, no jargon walls.' },
  {
    word: 'Confident',
    copy: 'a point of view stated once and backed by work, never by adjectives.',
  },
  {
    word: 'In motion',
    copy: 'current campaigns and this quarter’s numbers, not a 2019 slide deck.',
  },
] as const;

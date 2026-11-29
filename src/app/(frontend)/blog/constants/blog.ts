import { CANONICAL_ORIGIN, ORG_ID } from '@/app/components/wg/constants';

/** Used when the `blog-home` global in the CMS has no SEO title or description of its own. */
export const BLOG_META = {
  path: '/blog/',
  title: 'The WizGrowth Blog — Good ideas. Clearer growth.',
  description:
    'Practical thinking on search, content, careers and websites from a working growth team in Kochi: salary reports, SEO guides and honest methods.',
} as const;

export const BLOG_CRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog/' },
];

export const BLOG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  url: `${CANONICAL_ORIGIN}/blog/`,
  name: 'The WizGrowth Blog',
  publisher: { '@id': ORG_ID },
};

/** Twelve cards a page: two rows of three on a wide screen. */
export const PAGE_SIZE = 12;

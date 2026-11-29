import {
  BarChartIcon,
  BookmarkIcon,
  ChatBubbleIcon,
  MagicWandIcon,
  MagnifyingGlassIcon,
  Pencil2Icon,
  PersonIcon,
  ReaderIcon,
  RocketIcon,
  TargetIcon,
  type RadixIcon,
} from '@/app/components/icons/radix-icons';
import { ACADEMY } from '@/app/components/wg/constants';

// The page registry: every static page of the site, once. The sitemap, /llms.txt, the header
// dropdowns, the phone menu and the footer all read this list, so adding a page is one folder under
// src/app/(frontend) and one entry here. `node scripts/check-pages.mjs` (part of `yarn verify`) fails
// when a page folder has no entry. Blog articles are not listed: they come from the CMS.
//
// Order matters: menus and /llms.txt list pages in this order. Menu names, order and Title Case are
// the owner's (2026-09-25); Web Development is reachable but not in the menus.

/** Which menu lists a page: a header dropdown (and its footer column), or the plain links after them. */
export type MenuGroup = 'agency' | 'academy' | 'nav';

/** The /llms.txt section a page is listed under. */
export type LlmsSection = 'Services' | 'Academy' | 'Articles' | 'Contact';

export type SitePage = {
  /** The address, with the trailing slash the site uses. */
  path: `/${string}/` | '/';
  /** The page's name in the menus and the footer. */
  name: string;
  /** Omitted: the page is in no menu. */
  menu?: { group: MenuGroup; icon: RadixIcon; blurb?: string };
  /** Omitted: the page is not in /llms.txt. */
  llms?: { section: LlmsSection; name: string; note: string };
  /** false keeps the page out of the sitemap. */
  sitemap?: false;
};

export const PAGES: readonly SitePage[] = [
  { path: '/', name: 'Home' },
  {
    path: '/services/',
    name: 'Services',
    llms: {
      section: 'Services',
      name: 'Services overview',
      note: 'the seven agency services and how engagements work',
    },
  },
  {
    path: '/services/ai-search-visibility/',
    name: 'AI Search Visibility',
    menu: {
      group: 'agency',
      icon: MagicWandIcon,
      blurb: 'Make your expertise easier to reference.',
    },
    llms: {
      section: 'Services',
      name: 'AI search visibility — GEO & AEO',
      note: 'entity engineering, citable content and original data that get brands named by ChatGPT, Perplexity and Google AI Overviews, with monthly citation tracking',
    },
  },
  {
    path: '/services/content-marketing/',
    name: 'Content Marketing',
    menu: { group: 'agency', icon: Pencil2Icon, blurb: 'Content built around intent and action.' },
    llms: {
      section: 'Services',
      name: 'Content marketing',
      note: 'articles built to rank in Google and get cited in AI answers',
    },
  },
  {
    path: '/services/social-media-marketing/',
    name: 'Social Media Marketing',
    menu: {
      group: 'agency',
      icon: ChatBubbleIcon,
      blurb: 'Useful content and real conversations.',
    },
    llms: {
      section: 'Services',
      name: 'Social media marketing',
      note: 'calendar, creative and community on conversion-tested templates',
    },
  },
  {
    path: '/services/seo/',
    name: 'Search Engine Optimisation',
    menu: {
      group: 'agency',
      icon: MagnifyingGlassIcon,
      blurb: 'Search and organic growth: content and technical foundations.',
    },
    llms: {
      section: 'Services',
      name: 'SEO',
      note: 'technical health, content that answers the real query, links earned by being worth citing',
    },
  },
  {
    path: '/services/marketing-consultation/',
    name: 'Marketing Consultation',
    menu: {
      group: 'agency',
      icon: ReaderIcon,
      blurb: 'An independent read of your numbers and a written plan.',
    },
    llms: {
      section: 'Services',
      name: 'Marketing consultation',
      note: 'an independent read of your numbers and a written 90-day plan; one-off, monthly advisory or an agency second opinion',
    },
  },
  {
    path: '/services/demand-generation/',
    name: 'Demand Generation',
    menu: { group: 'agency', icon: TargetIcon, blurb: 'Campaigns with a clear commercial job.' },
    llms: {
      section: 'Services',
      name: 'Demand generation',
      note: 'Google, Meta and LinkedIn — plus AI surfaces where buyers ask — reported against revenue, not impressions',
    },
  },
  {
    path: '/services/web-development/',
    name: 'Web Development',
    llms: {
      section: 'Services',
      name: 'Web design and development',
      note: 'fast static-first pages, under 2 seconds on 4G',
    },
  },
  {
    path: '/academy/',
    name: 'Academy',
    llms: {
      section: 'Academy',
      name: 'WizGrowth Academy',
      note: `${ACADEMY.weeks}-week digital marketing programme in Kochi, Kerala (in person or live online) — real client campaigns from week two, portfolio on graduation, ${ACADEMY.cadence}, fee ${ACADEMY.fee}`,
    },
  },
  {
    path: '/academy/digital-marketing-course/',
    name: 'Freshers',
    menu: { group: 'academy', icon: RocketIcon, blurb: 'Beginner to job-ready in 12 weeks.' },
    llms: {
      section: 'Academy',
      name: 'Digital Marketing Course with AI — for freshers',
      note: 'beginner to job-ready in twelve weeks on live client work',
    },
  },
  {
    path: '/academy/advanced-digital-marketing-mentorship/',
    name: 'Working Professionals',
    menu: {
      group: 'academy',
      icon: BarChartIcon,
      blurb: 'For working marketers ready to own growth.',
    },
    llms: {
      section: 'Academy',
      name: 'Advanced Digital Marketing Mentorship — for working professionals',
      note: 'for marketers ready to own growth',
    },
  },
  {
    path: '/academy/digital-marketing-for-business-owners/',
    name: 'Business Owners',
    menu: {
      group: 'academy',
      icon: PersonIcon,
      blurb: 'Learn to own or judge your organic growth.',
    },
    llms: {
      section: 'Academy',
      name: 'Digital Marketing for Business Owners',
      note: 'learn to own or judge your organic growth',
    },
  },
  { path: '/work/', name: 'Work' },
  {
    path: '/about/',
    name: 'About',
    menu: { group: 'nav', icon: PersonIcon },
    llms: {
      section: 'Contact',
      name: 'About WizGrowth',
      note: 'the company, the founder and how the agency and academy work together',
    },
  },
  {
    path: '/blog/',
    name: 'Journal',
    menu: { group: 'nav', icon: BookmarkIcon },
    llms: {
      section: 'Articles',
      name: 'Blog home',
      note: 'honest numbers, methods and career guidance for marketers and founders',
    },
  },
  {
    path: '/contact/',
    name: 'Contact',
    llms: {
      section: 'Contact',
      name: 'Contact WizGrowth',
      note: 'book a free 30-minute growth call, or WhatsApp +91 79075 51261',
    },
  },
];

/** A link in a menu or the footer. */
export type MenuLink = { href: string; title: string; blurb: string; icon: RadixIcon };

/** The pages a menu lists, in registry order. */
export function menuLinks(group: MenuGroup): MenuLink[] {
  return PAGES.flatMap((page) =>
    page.menu?.group === group
      ? [{ href: page.path, title: page.name, blurb: page.menu.blurb ?? '', icon: page.menu.icon }]
      : [],
  );
}

/** The pages /llms.txt lists under a section, in registry order. */
export function llmsPages(section: LlmsSection) {
  return PAGES.flatMap((page) =>
    page.llms?.section === section ? [{ path: page.path, ...page.llms }] : [],
  );
}

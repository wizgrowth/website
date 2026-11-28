import {
  BackpackIcon,
  BarChartIcon,
  ChatBubbleIcon,
  LayersIcon,
  MagicWandIcon,
  MagnifyingGlassIcon,
  Pencil2Icon,
  PersonIcon,
  ReaderIcon,
  RocketIcon,
  TargetIcon,
  BookmarkIcon,
  type RadixIcon,
} from '@/app/components/icons/radix-icons';
import { ACADEMY_LINKS, AGENCY_LINKS, type SiteLink } from '@/app/constants/site-links';

export type MenuKey = 'agency' | 'academy';

export type Menu = {
  label: string;
  /** The section's hub page: the intro tile of the dropdown links to it. */
  href: string;
  title: string;
  blurb: string;
  icon: RadixIcon;
  links: readonly SiteLink[];
};

// The two dropdowns. The same links feed the desktop dropdowns, the phone menu and the footer.
export const MENUS: Record<MenuKey, Menu> = {
  agency: {
    label: 'Agency',
    href: '/services/',
    title: 'Growth, joined up.',
    blurb: 'Search, demand and AI visibility working in the same direction.',
    icon: LayersIcon,
    links: AGENCY_LINKS,
  },
  academy: {
    label: 'Academy',
    href: '/academy/',
    title: 'Learn by doing.',
    blurb: 'Live, practical programmes built around real work.',
    icon: BackpackIcon,
    links: ACADEMY_LINKS,
  },
};

export const MENU_KEYS = Object.keys(MENUS) as MenuKey[];

// One icon per link, chosen by what the page is about (keyed by the link's href).
export const LINK_ICONS: Record<string, RadixIcon> = {
  '/services/ai-search-visibility/': MagicWandIcon,
  '/services/content-marketing/': Pencil2Icon,
  '/services/social-media-marketing/': ChatBubbleIcon,
  '/services/seo/': MagnifyingGlassIcon,
  '/services/marketing-consultation/': ReaderIcon,
  '/services/demand-generation/': TargetIcon,
  '/academy/digital-marketing-course/': RocketIcon,
  '/academy/advanced-digital-marketing-mentorship/': BarChartIcon,
  '/academy/digital-marketing-for-business-owners/': PersonIcon,
};

// Plain links that sit after the dropdowns.
export const NAV_LINKS = [
  { id: 'about', title: 'About', href: '/about/', icon: PersonIcon },
  { id: 'journal', title: 'Journal', href: '/blog/', icon: BookmarkIcon },
] as const;

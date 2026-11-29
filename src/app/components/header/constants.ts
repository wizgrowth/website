import { BackpackIcon, LayersIcon, type RadixIcon } from '@/app/components/icons/radix-icons';
import { menuLinks, type MenuLink } from '@/app/constants/pages';

export type MenuKey = 'agency' | 'academy';

export type Menu = {
  label: string;
  /** The section's hub page: the intro tile of the dropdown links to it. */
  href: string;
  title: string;
  blurb: string;
  icon: RadixIcon;
  links: readonly MenuLink[];
};

// The two dropdowns. Their links (name, blurb, icon) come from the page registry
// (src/app/constants/pages.ts), which also feeds the phone menu and the footer.
export const MENUS: Record<MenuKey, Menu> = {
  agency: {
    label: 'Agency',
    href: '/services/',
    title: 'Growth, joined up.',
    blurb: 'Search, demand and AI visibility working in the same direction.',
    icon: LayersIcon,
    links: menuLinks('agency'),
  },
  academy: {
    label: 'Academy',
    href: '/academy/',
    title: 'Learn by doing.',
    blurb: 'Live, practical programmes built around real work.',
    icon: BackpackIcon,
    links: menuLinks('academy'),
  },
};

export const MENU_KEYS = Object.keys(MENUS) as MenuKey[];

// Plain links that sit after the dropdowns.
export const NAV_LINKS = menuLinks('nav');

'use client';

import { ArrowRightIcon } from '@/app/components/icons/radix-icons';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/app/components/ui/navigation-menu';
import { cn } from '@/lib/utils';
import { LINK_ICONS, MENUS, MENU_KEYS, NAV_LINKS, type MenuKey } from '../constants';
import { MenuLink } from '../menu-link';

// The agency's six links sit in two columns beside the intro tile; the academy's three in one.
const PANEL: Record<MenuKey, string> = {
  agency: 'w-[min(840px,calc(100vw-48px))]',
  academy: 'w-[min(600px,calc(100vw-48px))]',
};
const LINKS: Record<MenuKey, string> = {
  agency: 'md:grid-cols-2',
  academy: '',
};

/**
 * The desktop menu bar: "Agency" and "Academy" open dropdowns (on hover for a mouse, on click or the arrow keys
 * for touch and keyboard: Radix handles both), then About and Journal. A dropdown is two parts: from 1024px an
 * intro tile on the left (the section's icon, its title and line, an arrow; the whole tile links to the section's
 * hub page), and the links on the right, each with its icon. Hidden under 768px, where MobileNav takes over.
 */
export function DesktopNav() {
  return (
    <NavigationMenu
      aria-label="Main navigation"
      // shadcn's switching transition: moving to the other menu slides the content across inside one shared panel
      // that resizes to fit. Opens 40ms after the pointer arrives (Radix's default is 200ms, which felt slow), and
      // moving to the other menu within 600ms opens it at once.
      delayDuration={40}
      skipDelayDuration={600}
      className="hidden justify-self-center md:flex"
    >
      <NavigationMenuList>
        {MENU_KEYS.map((key) => {
          const menu = MENUS[key];
          const MenuIcon = menu.icon;
          return (
            <NavigationMenuItem key={key}>
              <NavigationMenuTrigger>{menu.label}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className={cn('grid gap-2 p-2 lg:grid-cols-[15rem_1fr]', PANEL[key])}>
                  <NavigationMenuLink asChild>
                    <a
                      href={menu.href}
                      className="group/hub hidden content-between gap-8 rounded-lg bg-card p-6 transition-colors hover:bg-surface-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:grid"
                    >
                      <span className="flex items-center justify-between">
                        <span
                          aria-hidden="true"
                          className="grid size-10 place-items-center rounded-full bg-background text-foreground"
                        >
                          <MenuIcon className="size-5" />
                        </span>
                        <ArrowRightIcon
                          aria-hidden="true"
                          className="size-4 text-foreground transition-transform group-hover/hub:translate-x-1 motion-reduce:transition-none"
                        />
                      </span>
                      <span className="grid gap-2">
                        <span className="font-serif text-display-sm text-foreground">
                          {menu.title}
                        </span>
                        <span className="text-body-sm text-muted-foreground">{menu.blurb}</span>
                      </span>
                    </a>
                  </NavigationMenuLink>
                  <div className={cn('grid content-start gap-1', LINKS[key])}>
                    {menu.links.map((link) => (
                      <NavigationMenuLink key={link.href} asChild>
                        <MenuLink
                          href={link.href}
                          title={link.title}
                          blurb={link.blurb}
                          icon={LINK_ICONS[link.href]}
                        />
                      </NavigationMenuLink>
                    ))}
                  </div>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          );
        })}
        {NAV_LINKS.map((link) => (
          <NavigationMenuItem key={link.id}>
            <NavigationMenuLink asChild>
              <a href={link.href} className={navigationMenuTriggerStyle()}>
                {link.title}
              </a>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

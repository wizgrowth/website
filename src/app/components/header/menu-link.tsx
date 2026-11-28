import type { ComponentProps } from 'react';
import type { RadixIcon } from '@/app/components/icons/radix-icons';
import { cn } from '@/lib/utils';

type MenuLinkProps = ComponentProps<'a'> & {
  title: string;
  blurb: string;
  icon: RadixIcon;
};

/**
 * One menu entry, used by the desktop dropdowns and the phone menu: an icon in a small cream tile, the title
 * (16/500) and under it, 8 below, a line saying what it is (14, muted). The tile turns canvas on hover so it
 * stays visible on the cream hover. The group is NAMED (`group/link`): the dropdowns sit inside the nav list, which is
 * itself a `group`, so an unnamed `group-hover` would match whenever the pointer is anywhere on the menu. The whole entry is the link. Spreads its props onto the `<a>`, so it can sit
 * inside Radix's `NavigationMenuLink asChild`.
 */
export function MenuLink({ title, blurb, icon: Icon, className, ...props }: MenuLinkProps) {
  return (
    <a
      className={cn(
        'group/link grid grid-cols-[auto_1fr] items-start gap-4 rounded-md p-3 transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-none',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-md bg-secondary text-foreground transition-colors group-hover/link:bg-background group-focus-visible/link:bg-background"
      >
        <Icon className="size-5" />
      </span>
      <span className="grid gap-2">
        <span className="text-title-sm text-foreground">{title}</span>
        <span className="text-body-sm text-muted-foreground">{blurb}</span>
      </span>
    </a>
  );
}

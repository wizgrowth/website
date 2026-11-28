'use client';

import { useState } from 'react';
import { EnquiryLink } from '@/app/components/enquiry/enquiry-link';
import { ArrowRightIcon, HamburgerMenuIcon } from '@/app/components/icons/radix-icons';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';
import { Button, buttonVariants } from '@/app/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/app/components/ui/sheet';
import { Wordmark } from '@/app/components/wordmark/wordmark';
import { cn } from '@/lib/utils';
import { LINK_ICONS, MENUS, MENU_KEYS, NAV_LINKS } from '../constants';
import { MenuLink } from '../menu-link';

/**
 * The phone menu: an icon button in the header bar and a full-screen sheet it opens, with an accordion per
 * dropdown (the same icon entries as the desktop dropdowns), then About and Journal with their icons, then
 * "Let's talk". Hidden from 768px up, where DesktopNav takes over.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="md:hidden">
          <HamburgerMenuIcon className="!size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="full" aria-describedby={undefined} className="p-0">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <div className="container flex h-16 items-center">
          <Wordmark />
        </div>
        <nav aria-label="Main navigation" className="container grid gap-8 pb-12 pt-2">
          <div>
            <Accordion type="single" collapsible>
              {MENU_KEYS.map((key) => {
                const MenuIcon = MENUS[key].icon;
                return (
                  <AccordionItem key={key} value={key}>
                    <AccordionTrigger>
                      <span className="flex items-center gap-3">
                        <MenuIcon aria-hidden="true" className="size-5 text-muted-foreground" />
                        {MENUS[key].label}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="m-0 grid list-none gap-1 p-0">
                        {MENUS[key].links.map((link) => (
                          <li key={link.href}>
                            <MenuLink
                              href={link.href}
                              title={link.title}
                              blurb={link.blurb}
                              icon={LINK_ICONS[link.href]}
                            />
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
            <ul className="m-0 grid list-none p-0">
              {NAV_LINKS.map((link) => (
                <li key={link.id} className="border-b border-border">
                  <a href={link.href} className="flex items-center gap-3 py-5 text-title-md">
                    <link.icon aria-hidden="true" className="size-5 text-muted-foreground" />
                    {link.title}
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="ml-auto size-4 text-muted-foreground"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* The sheet closes first, then the enquiry opens (the click reaches both). */}
          <div onClick={() => setOpen(false)}>
            <EnquiryLink href="#contact" className={cn(buttonVariants(), 'w-full')}>
              Let&apos;s talk
              <ArrowRightIcon aria-hidden="true" />
            </EnquiryLink>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

import { EnquiryLink } from '@/app/components/enquiry/enquiry-link';
import { ArrowRightIcon } from '@/app/components/icons/radix-icons';
import { buttonVariants } from '@/app/components/ui/button';
import { Wordmark } from '@/app/components/wordmark/wordmark';
import { cn } from '@/lib/utils';
import { DesktopNav } from './desktop/desktop-nav';
import { MobileNav } from './mobile/mobile-nav';

// The site header (Claude design system: a 64px bar on the canvas with a hairline under it).
// The logo and "Let's talk" are server markup; the menus are the two client components.
// The menu switches from the phone sheet to the dropdowns at 768px.
export function Header() {
  return (
    <>
      <a
        href="#main"
        className={cn(buttonVariants(), 'fixed left-4 top-[-100px] z-[500] focus-visible:top-4')}
      >
        Skip to content
      </a>
      <header id="top" className="sticky top-0 z-[100] border-b border-border bg-background">
        <div className="container grid h-16 grid-cols-[auto_1fr_auto] items-center gap-6">
          <a
            href="/"
            aria-label="WizGrowth home"
            className="inline-flex min-w-max items-center rounded-xs"
          >
            <Wordmark className="text-foreground" />
          </a>

          <DesktopNav />

          <div className="flex items-center gap-2 justify-self-end">
            <EnquiryLink href="#contact" className={cn(buttonVariants(), 'hidden md:inline-flex')}>
              Let&apos;s talk
              <ArrowRightIcon aria-hidden="true" />
            </EnquiryLink>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}

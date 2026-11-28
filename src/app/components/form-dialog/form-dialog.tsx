'use client';

import { forwardRef, type ComponentPropsWithoutRef, type ElementRef, type ReactNode } from 'react';
import { TickIcon } from '@/app/components/icons/lucide-icons';
import { EnvelopeClosedIcon, MobileIcon } from '@/app/components/icons/radix-icons';
import { Medallion } from '@/app/components/pattern/medallion';
import { DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog';
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from '@/app/constants/contact';
import { cn } from '@/lib/utils';

type FormDialogContentProps = Omit<
  ComponentPropsWithoutRef<typeof DialogContent>,
  'title' | 'children'
> & {
  /** The dialog's heading, in serif: the words, and an `Accent`-style `span` for the coral half. */
  title: ReactNode;
  /** The sentence under the heading (the dialog's accessible description). */
  description: ReactNode;
  /** Short reassurances under the description, each with a tick. */
  points?: readonly ReactNode[];
  /** The form itself. */
  children: ReactNode;
};

/**
 * The shell of every form in a dialog (the site's enquiry, the academy's sheet): two panes. On the left a dark panel
 * with the heading in serif, the sentence, the reassurances with ticks, and the phone and email as two link tiles;
 * behind it, half off the corner, the `jali` medallion (the forms' pattern, shared by every dialog form). On the right
 * the form on the canvas. On a phone the dark panel is a header above the form and the contact tiles are left out
 * (the footer has them). The first focusable thing, the heading, takes `data-autofocus` for dialogs that start there.
 */
export const FormDialogContent = forwardRef<
  ElementRef<typeof DialogContent>,
  FormDialogContentProps
>(({ title, description, points, children, className, ...props }, ref) => (
  <DialogContent
    ref={ref}
    closeClassName="max-lg:bg-surface-dark-elevated max-lg:text-on-dark max-lg:hover:bg-surface-dark-soft max-lg:hover:text-on-dark"
    className={cn('max-w-[960px] gap-0 p-0 md:p-0 lg:grid-cols-[5fr_7fr]', className)}
    {...props}
  >
    <aside className="relative isolate grid content-between gap-12 overflow-clip bg-surface-dark p-6 text-on-dark md:p-8 lg:p-12">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Medallion
          tone="dark"
          kind="jali"
          size={18}
          className="-bottom-28 -right-28 w-[300px] opacity-70 lg:-bottom-44 lg:-left-28 lg:right-auto lg:w-[380px]"
        />
      </div>
      <div className="grid gap-8">
        <div className="grid gap-4 pr-12 lg:pr-0">
          <DialogTitle
            tabIndex={-1}
            data-autofocus
            className="text-balance font-serif text-display-md text-on-dark focus:outline-none"
          >
            {title}
          </DialogTitle>
          <DialogDescription className="text-pretty text-body-md text-on-dark-soft">
            {description}
          </DialogDescription>
        </div>
        {points?.length ? (
          <ul className="m-0 grid list-none gap-3 p-0">
            {points.map((point, index) => (
              <li
                key={index}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-body-sm text-on-dark-soft"
              >
                <TickIcon aria-hidden="true" className="mt-0.5 size-4 text-primary" />
                {point}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <ul className="m-0 hidden list-none gap-2 p-0 lg:grid">
        {[
          { href: PHONE_HREF, label: PHONE_DISPLAY, Icon: MobileIcon },
          { href: EMAIL_HREF, label: EMAIL, Icon: EnvelopeClosedIcon },
        ].map(({ href, label, Icon }) => (
          <li key={href} className="grid">
            <a
              href={href}
              className="flex items-center gap-3 rounded-lg bg-surface-dark-elevated p-3 text-nav-link text-on-dark transition-colors hover:bg-surface-dark-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-dark"
              >
                <Icon className="size-4" />
              </span>
              <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
    <div className="min-w-0 p-6 md:p-8 lg:p-12">{children}</div>
  </DialogContent>
));
FormDialogContent.displayName = 'FormDialogContent';

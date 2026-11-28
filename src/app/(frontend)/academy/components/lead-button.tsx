'use client';

import type { ComponentProps } from 'react';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { buttonVariants } from '@/app/components/ui/button';
import { cn } from '@/lib/utils';
import { useLeadSheet } from './lead-sheet';

type LeadButtonProps = Omit<ComponentProps<'a'>, 'href' | 'target' | 'rel' | 'onClick'> & {
  /** Where the link goes without JavaScript, or when opened in a new tab: a WhatsApp chat with a written message. */
  href: string;
  /** The course the sheet preselects. */
  course: string;
  /** `default` is the coral button; `outline` is the inverse button for the coral band. */
  variant?: 'default' | 'outline';
};

/**
 * A button that opens the academy's enquiry sheet. It is a real WhatsApp link first, so without JavaScript, or with
 * a modifier key held, it opens the chat in a new tab.
 */
export function LeadButton({
  course,
  href,
  variant = 'default',
  className,
  children,
  ...props
}: LeadButtonProps) {
  const { openLead } = useLeadSheet();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-lead-open=""
      data-lead-course={course}
      className={cn(buttonVariants({ variant }), className)}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        openLead(course);
      }}
      {...props}
    >
      {children}
      <ArrowTopRightIcon aria-hidden="true" />
    </a>
  );
}

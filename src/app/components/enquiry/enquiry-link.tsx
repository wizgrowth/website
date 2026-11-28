'use client';

import type { MouseEvent, ReactNode } from 'react';
import type { GoalKey } from './enquiry-goals';
import { useEnquiryActions } from './enquiry-provider';

type EnquiryLinkProps = {
  /** Where the link goes without JavaScript, or when opened in a new tab. */
  href: string;
  goal?: GoalKey;
  onlyIfEmpty?: boolean;
  /** Where the click came from, for analytics. Defaults to the page (`home`, `services/seo`, `journal` on the blog). */
  source?: string;
  /** A first line for the brief, used only when the visitor has written nothing. */
  brief?: string;
  className?: string;
  children: ReactNode;
};

/**
 * A link that opens the enquiry. It is a real anchor first, so it still goes
 * somewhere useful (a section, a mailto, a page) before the script loads or
 * when someone opens it in a new tab.
 */
export function EnquiryLink({
  href,
  goal,
  onlyIfEmpty,
  source,
  brief,
  className,
  children,
}: EnquiryLinkProps) {
  const { open } = useEnquiryActions();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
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
    open({ goal, onlyIfEmpty, source, brief, trigger: event.currentTarget });
  }

  return (
    <a href={href} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}

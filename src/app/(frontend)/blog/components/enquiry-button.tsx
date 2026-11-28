import { EnquiryLink } from '@/app/components/enquiry/enquiry-link';
import type { GoalKey } from '@/app/components/enquiry/enquiry-goals';
import { ArrowTopRightIcon } from '@/app/components/icons/radix-icons';
import { buttonVariants } from '@/app/components/ui/button';
import { cn } from '@/lib/utils';

type EnquiryButtonProps = {
  label: string;
  /** A goal the enquiry dialog knows: ai, seo, social, paid, website, unsure or academy. */
  goal?: GoalKey;
  /** Where the click came from, for analytics: `journal` on the index, the article's slug on an article. */
  source?: string;
  /** A first line for the brief (the article's title, on an article). */
  brief?: string;
  /** `default` is the coral primary button; `outline` is the inverse button for the coral band. */
  variant?: 'default' | 'outline';
  /** Spacing and size for where the button sits. */
  className?: string;
};

/**
 * Every call to action on the blog opens the site-wide enquiry dialog with the goal ticked
 * (only when nothing is ticked yet). It is a real link first: without JavaScript it reaches the
 * contact section of the home page.
 */
export function EnquiryButton({
  label,
  goal = 'unsure',
  source = 'journal',
  brief,
  variant = 'default',
  className,
}: EnquiryButtonProps) {
  return (
    <EnquiryLink
      href="/#contact"
      goal={goal}
      source={source}
      brief={brief}
      onlyIfEmpty
      className={cn(buttonVariants({ variant }), 'justify-self-start', className)}
    >
      {label}
      <ArrowTopRightIcon aria-hidden="true" />
    </EnquiryLink>
  );
}

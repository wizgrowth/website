import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

// Claude design system badges: pills. `default` is the cream pill; `coral` is the uppercase call-out
// tag (use sparingly: coral is for the primary action); `outline` is a hairline pill.
const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-caption transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-secondary text-secondary-foreground',
        coral: 'bg-primary text-primary-foreground text-caption-uppercase uppercase',
        outline: 'border border-border text-foreground',
        destructive: 'bg-destructive text-destructive-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

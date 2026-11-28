import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

// Claude design system cards: flat colour blocks, 12px radius, 32px padding, no shadow.
// `default` is the cream feature card; `outline` is a canvas card with a hairline; `dark` is the
// product-mockup card; `primary` is the coral call-out.
const cardVariants = cva('rounded-lg', {
  variants: {
    variant: {
      default: 'bg-card text-card-foreground',
      outline: 'border border-border bg-background text-foreground',
      soft: 'bg-muted text-foreground',
      dark: 'bg-surface-dark text-on-dark',
      'dark-elevated': 'bg-surface-dark-elevated text-on-dark',
      primary: 'bg-primary text-primary-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
});

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof cardVariants>
>(({ className, variant, ...props }, ref) => (
  <div ref={ref} className={cn(cardVariants({ variant }), className)} {...props} />
));
Card.displayName = 'Card';

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col gap-2 p-6 pb-0 md:p-8 md:pb-0', className)}
      {...props}
    />
  ),
);
CardHeader.displayName = 'CardHeader';

// A heading, so the page's outline stays right: pass `as="h2"` where the card sits under an h1.
const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> & { as?: 'h2' | 'h3' | 'h4' }
>(({ className, as: Tag = 'h3', ...props }, ref) => (
  <Tag ref={ref} className={cn('text-title-md', className)} {...props} />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('text-body-sm text-body', className)} {...props} />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('p-6 pt-4 first:pt-6 md:p-8 md:pt-4 md:first:pt-8', className)}
      {...props}
    />
  ),
);
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center p-6 pt-0 md:p-8 md:pt-0', className)}
      {...props}
    />
  ),
);
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent, cardVariants };

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

// The Claude design system's buttons (https://getdesign.md/claude/design-md): 40px high, 8px radius,
// 14px medium text. Coral is for the one primary action of a view. The reference darkens the primary
// (to `primary-active`) when pressed; we darken it on hover too, to the same colour, so every coral
// button reads as clickable. The outline, secondary and ghost buttons add a quiet cream hover.
// Focus is a 2px coral ring.
const baseButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        /** The primary action: coral. One per view. */
        default:
          'bg-primary text-primary-foreground hover:bg-primary-active active:bg-primary-active disabled:bg-primary-disabled disabled:text-muted-foreground',
        /** The secondary action: canvas with a hairline. */
        outline:
          'border border-border bg-background text-foreground hover:bg-secondary active:bg-surface-cream disabled:opacity-60',
        /** A filled cream button, for quieter actions on the canvas. */
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-surface-cream active:bg-surface-cream disabled:opacity-60',
        /** The secondary action on a dark band. */
        dark: 'bg-surface-dark-elevated text-on-dark hover:bg-surface-dark-soft active:bg-surface-dark disabled:opacity-60',
        ghost: 'text-foreground hover:bg-accent disabled:opacity-60',
        destructive:
          'bg-destructive text-destructive-foreground active:opacity-90 disabled:opacity-60',
        /** An inline text link. Darker coral than the button: it reaches 4.8:1 on the canvas. */
        link: 'justify-start rounded-xs text-left text-primary-active underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-5 py-3',
        sm: 'h-9 px-4',
        icon: 'size-9 rounded-full p-0',
      },
    },
    compoundVariants: [
      // A text link has no box: whatever the size, no fixed height or padding.
      { variant: 'link', className: 'h-auto p-0' },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

// The variants merged with tailwind-merge, so a class passed in (or a link's `p-0`) beats the size's
// padding even when `buttonVariants()` is used on an `<a>` and not through <Button>.
const buttonVariants = (props?: Parameters<typeof baseButtonVariants>[0]) =>
  cn(baseButtonVariants(props));

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof baseButtonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return <Comp className={buttonVariants({ variant, size, className })} ref={ref} {...props} />;
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };

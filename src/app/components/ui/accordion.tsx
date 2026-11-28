'use client';

import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { cva, type VariantProps } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';

const Accordion = AccordionPrimitive.Root;

// `rows` is a ruled list (a hairline under each item). `cards` makes each item its own rounded card on the
// canvas, with the coral border when it is open (the system's selected state). When it opens, the question's
// bottom padding eases from 24 to 8, so the answer sits 8px under its question (a title and its description
// are one group) and the card grows in one smooth, linear move.
const accordionItemVariants = cva('', {
  variants: {
    variant: {
      rows: 'border-b border-border',
      cards:
        'rounded-lg border border-border bg-background px-6 transition-colors duration-300 ease-linear data-[state=open]:border-primary [&>h3>button[data-state=open]]:pb-2',
    },
  },
  defaultVariants: { variant: 'rows' },
});

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> &
    VariantProps<typeof accordionItemVariants>
>(({ className, variant, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(accordionItemVariants({ variant }), className)}
    {...props}
  />
));
AccordionItem.displayName = 'AccordionItem';

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        'flex flex-1 items-center justify-between gap-6 py-5 text-left text-title-md transition-[padding] duration-300 ease-linear focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&[data-state=open]>svg]:rotate-180',
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-linear" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, forceMount, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    forceMount={forceMount}
    // Both ways are keyframe animations at a constant speed (linear, 300ms). Radix switches CSS transitions
    // off while it measures, so a transition cannot do this.
    // Without `forceMount` Radix unmounts the closed answer and the height keyframes run (0 to the measured
    // height and back).
    // With `forceMount` the answer stays in the DOM (for crawlers and readers without scripts). It is a grid
    // whose single row eases between 0fr and 1fr, which needs no measured height: Radix measures once, at
    // load, while the answer is collapsed, so a pixel height would be 0 the first time it opens. `invisible`
    // takes the collapsed answer out of the tab order and the accessibility tree; the keyframes keep it
    // visible while they run.
    className={cn(
      'text-body-md text-body motion-reduce:animate-none',
      forceMount
        ? 'grid data-[state=closed]:invisible data-[state=closed]:grid-rows-[0fr] data-[state=closed]:animate-accordion-rows-up data-[state=open]:grid-rows-[1fr] data-[state=open]:animate-accordion-rows-down'
        : 'overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
    )}
    {...props}
  >
    <div className={cn(forceMount && 'min-h-0 overflow-hidden')}>
      <div className={cn('pb-6 pt-0', className)}>{children}</div>
    </div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };

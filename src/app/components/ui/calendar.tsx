'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DayPicker } from 'react-day-picker';

import { buttonVariants } from '@/app/components/ui/button';
import { cn } from '@/lib/utils';

// shadcn's calendar (react-day-picker 8), in the Claude design system: one month that fills its container (each
// of the seven columns is a seventh of the width, each day a 40px target), the month in `title-sm`, the weekdays
// in `caption` and muted, the days as ghost buttons (14/500). Today is a cream block; the selected day has the
// coral border (the system's selected state, never a filled ink or coral block). Days of the neighbouring months
// show faintly (they stay pickable), so the last week of a month still offers days.

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-0', className)}
      classNames={{
        months: 'flex flex-col',
        month: 'w-full space-y-4',
        caption: 'relative flex items-center justify-center pt-1',
        caption_label: 'text-title-sm text-foreground',
        nav: 'flex items-center space-x-1',
        nav_button: cn(
          buttonVariants({ variant: 'outline' }),
          'size-8 bg-transparent p-0 opacity-70 hover:opacity-100',
        ),
        nav_button_previous: 'absolute left-0',
        nav_button_next: 'absolute right-0',
        table: 'w-full border-collapse',
        head_row: 'flex',
        head_cell: 'flex-1 text-caption text-muted-foreground',
        row: 'mt-2 flex w-full',
        cell: 'relative flex-1 p-0 text-center focus-within:relative focus-within:z-20',
        day: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-10 w-full border border-transparent p-0 aria-selected:opacity-100',
        ),
        day_selected: 'border-primary bg-secondary hover:bg-secondary focus:bg-secondary',
        day_today: 'bg-secondary text-foreground',
        day_outside: 'text-muted-foreground opacity-50',
        day_disabled: 'text-muted-foreground opacity-40',
        day_hidden: 'invisible',
        ...classNames,
      }}
      components={{
        IconLeft: ({ className: iconClass, ...iconProps }) => (
          <ChevronLeft className={cn('size-4', iconClass)} {...iconProps} />
        ),
        IconRight: ({ className: iconClass, ...iconProps }) => (
          <ChevronRight className={cn('size-4', iconClass)} {...iconProps} />
        ),
      }}
      {...props}
    />
  );
}
Calendar.displayName = 'Calendar';

export { Calendar };

import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// The type scale's sizes in tailwind.config.js (text-display-xl, text-body-md...) are
// declared here so tailwind-merge treats them as font sizes. Without this it reads
// "text-body-md text-muted-foreground" as two colours and drops one.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display-xl',
            'display-lg',
            'display-md',
            'display-sm',
            'title-lg',
            'nav-link',
            'title-md',
            'title-sm',
            'body-md',
            'body-sm',
            'caption',
            'caption-uppercase',
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

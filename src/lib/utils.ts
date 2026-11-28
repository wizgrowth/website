import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// The custom font sizes in tailwind.config.js (text-display, text-lead...) are
// declared here so tailwind-merge treats them as font sizes. Without this it reads
// "text-lead text-ink-2" as two colours and drops one.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display',
            'display-s',
            'section',
            'title',
            'lead',
            'figure',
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

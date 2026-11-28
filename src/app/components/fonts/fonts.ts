import { Albert_Sans, Inter, Newsreader } from 'next/font/google';

// Self-hosted by next/font at build time: no request to Google when the page
// loads, and a metric-matched fallback so the swap does not move the layout.
// The variables are picked up by the fontFamily entries in tailwind.config.js.
export const albertSans = Albert_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--ff-display',
});

export const newsreader = Newsreader({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--ff-body',
});

// The Claude design system's two voices: a serif for display headings (Newsreader, above) and a
// sans for everything else (Inter). The reference's own fonts are licensed; these are the free
// substitutes. Weights 400 and 500 only.
export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--ff-sans',
});

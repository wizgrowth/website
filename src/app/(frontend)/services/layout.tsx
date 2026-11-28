import type { ReactNode } from 'react';

// The services pages are on the Claude look like the rest of the site, so they need no type baseline of their own:
// the root layout's body (Inter on the canvas) applies. The layout stays as the section's own boundary.
export default function ServicesLayout({ children }: { children: ReactNode }) {
  return children;
}

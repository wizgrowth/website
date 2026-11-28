import type { ReactNode } from 'react';

// The blog is on the Claude look like the rest of the site: it takes the root layout's type baseline and focus
// ring. (It used to carry its own system sans, mono, white and lime; that look is gone.) This layout is kept as
// the place for anything the blog alone needs.
export default function BlogLayout({ children }: { children: ReactNode }) {
  return children;
}

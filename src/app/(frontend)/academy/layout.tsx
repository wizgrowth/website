import type { ReactNode } from 'react';
import { LeadSheetProvider } from './components/lead-sheet';

// The academy pages are on the Claude look like the rest of the site, so they take the root layout's type baseline
// and focus ring. This layout renders the academy's enquiry sheet once, around every page in the section.
export default function AcademyLayout({ children }: { children: ReactNode }) {
  return <LeadSheetProvider>{children}</LeadSheetProvider>;
}

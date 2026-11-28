// The site's two menus: one list feeds the header dropdowns, the mobile menu and
// the footer, so a link added here shows up everywhere. Order, names and Title
// Case are the owner's (2026-09-25); Web Development is reachable but not listed.
export type SiteLink = { href: string; title: string; blurb: string };

export const AGENCY_LINKS: readonly SiteLink[] = [
  { href: '/services/ai-search-visibility/', title: 'AI Search Visibility', blurb: 'Make your expertise easier to reference.' },
  { href: '/services/content-marketing/', title: 'Content Marketing', blurb: 'Content built around intent and action.' },
  { href: '/services/social-media-marketing/', title: 'Social Media Marketing', blurb: 'Useful content and real conversations.' },
  { href: '/services/seo/', title: 'Search Engine Optimisation', blurb: 'Search and organic growth: content and technical foundations.' },
  { href: '/services/marketing-consultation/', title: 'Marketing Consultation', blurb: 'An independent read of your numbers and a written plan.' },
  { href: '/services/demand-generation/', title: 'Demand Generation', blurb: 'Campaigns with a clear commercial job.' },
];

export const ACADEMY_LINKS: readonly SiteLink[] = [
  { href: '/academy/digital-marketing-course/', title: 'Freshers', blurb: 'Beginner to job-ready in 12 weeks.' },
  { href: '/academy/advanced-digital-marketing-mentorship/', title: 'Working Professionals', blurb: 'For working marketers ready to own growth.' },
  { href: '/academy/digital-marketing-for-business-owners/', title: 'Business Owners', blurb: 'Learn to own or judge your organic growth.' },
];

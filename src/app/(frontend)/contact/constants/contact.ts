import type { Crumb } from '@/app/components/breadcrumb/page-breadcrumb';
import { CANONICAL_ORIGIN, CONTACT, ORG_ID, WA_BOOK_CALL } from '@/app/components/wg/constants';

/** Used when the contact global in the CMS has no SEO title or description of its own. */
export const CONTACT_META = {
  path: '/contact/',
  title: 'Contact WizGrowth — Book a Free Growth Call',
  description:
    'WhatsApp, call or email WizGrowth in Kochi, Kerala. A free 30-minute growth call: we look at your numbers and tell you what we’d fix first, in writing.',
} as const;

/** The visible trail and the BreadcrumbList structured data both read this. */
export const CONTACT_CRUMBS: Crumb[] = [
  { label: 'Home', href: '/' },
  { label: 'Contact', href: '/contact/' },
];

export const CONTACT_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${CANONICAL_ORIGIN}/contact/`,
  about: { '@id': ORG_ID },
};

/** The three ways in. `primary` marks the one filled button: WhatsApp is the fastest channel. */
export const CHANNELS = [
  {
    label: 'Fastest',
    title: 'WhatsApp',
    copy: 'Replies within business hours, usually much faster. Tell us what you’re working on and we’ll take it from there.',
    action: 'WhatsApp us',
    href: WA_BOOK_CALL,
    primary: true,
  },
  {
    label: 'Direct',
    title: 'Call',
    copy: 'Mon–Fri 9am–8pm, Sat–Sun 10am–5pm IST. If we miss you, we call back the same working day.',
    action: `Call ${CONTACT.phoneDisplay}`,
    href: CONTACT.phoneHref,
    primary: false,
  },
  {
    label: 'Written',
    title: 'Email',
    copy: 'Best for briefs, RFPs and anything with attachments. We reply within one business day.',
    action: CONTACT.email,
    href: CONTACT.emailHref,
    primary: false,
  },
] as const;

/** What happens on the growth call. */
export const CALL_STEPS = [
  {
    title: 'We look at your numbers.',
    copy: 'Site, rankings, ads, whatever exists — you share a screen or send access, we come prepared.',
  },
  {
    title: 'You get our honest read.',
    copy: 'What we’d fix first and why — useful even if you never hire us.',
  },
  {
    title: 'Scope in writing, or a straight no.',
    copy: 'If we’re a fit, you get channels, targets, budgets and timelines on paper. If we’re not, we say so on the call.',
  },
] as const;

/** Thirty-minute slots from 09:00 to 16:30, offered once a date is chosen. */
export const TIME_SLOTS: readonly string[] = Array.from({ length: 16 }, (_, index) => {
  const hour = 9 + Math.floor(index / 2);
  const minutes = index % 2 === 0 ? '00' : '30';
  return `${String(hour).padStart(2, '0')}:${minutes}`;
});

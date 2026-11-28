// Generated once from the approved copy of this page (design/academy). Edit it here now.

export const PAGE = {
  path: '/academy/',
  title: 'Digital Marketing Courses in Kerala with AI | WizGrowth',
  description:
    'Live digital marketing courses in Kerala for SEO, content and AI search. ₹30,000, max 15 per batch, taught on real websites.',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.wizgrowth.com/#organization',
        name: 'WizGrowth',
        url: 'https://www.wizgrowth.com/',
        email: 'marketing@wizgrowth.com',
        telephone: '+91 79075 51261',
      },
      {
        '@type': 'LocalBusiness',
        '@id': 'https://www.wizgrowth.com/academy/#organization',
        name: 'WizGrowth Academy',
        url: 'https://www.wizgrowth.com/academy/',
        parentOrganization: {
          '@id': 'https://www.wizgrowth.com/#organization',
        },
        areaServed: [
          {
            '@type': 'City',
            name: 'Kochi',
          },
          {
            '@type': 'State',
            name: 'Kerala',
          },
        ],
        priceRange: '₹₹',
      },
    ],
  },
} as const;

export const AUDIENCES = [
  {
    title: 'Starting out',
    copy: 'Final-year students, graduates and freshers who want their first digital marketing role with work employers can verify.',
    href: '/academy/digital-marketing-course/',
  },
  {
    title: 'Already working',
    copy: "Marketers with 1–5 years' experience who want to move from executing one channel to owning organic growth.",
    href: '/academy/advanced-digital-marketing-mentorship/',
  },
  {
    title: 'Running a business',
    copy: 'Founders who want customers from Google and AI search without depending on ad spend for every visit.',
    href: '/academy/digital-marketing-for-business-owners/',
  },
] as const;

export const COURSES = [
  {
    tone: 'lime',
    href: '/academy/digital-marketing-course/',
    title: 'Digital Marketing Course with AI',
    headline: '12 weeks · ₹30,000',
    audience: 'Freshers and 0–2 years',
    detail: '₹30,000 · Max 15',
  },
  {
    tone: 'lilac',
    href: '/academy/advanced-digital-marketing-mentorship/',
    title: 'Advanced Digital Marketing Mentorship',
    headline: '12 weeks + mentorship',
    audience: "1–5 years' experience",
    detail: '₹30,000 + ₹10,000/month',
  },
  {
    tone: 'paper',
    href: '/academy/digital-marketing-for-business-owners/',
    title: 'Digital Marketing for Business Owners',
    headline: '6 weeks · ₹30,000',
    audience: 'Founders and owners',
    detail: 'One session a week',
  },
] as const;

export const DIFFERENCES = [
  {
    title: 'Real website',
    copy: 'You work on a site you own, not a sandbox project.',
  },
  {
    title: 'Personal review',
    copy: 'Your work is reviewed every week during live sessions.',
  },
  {
    title: 'Small batch',
    copy: 'Maximum 15 students so feedback stays personal.',
  },
  {
    title: 'Fees upfront',
    copy: 'Course fees and outcomes are published before you speak to us.',
  },
] as const;

export const PROOF = [
  'A live website with ranking data in Google Search Console.',
  'A portfolio of published work and content with measurable results.',
  'A reporting dashboard you can present to an employer or use for your business.',
  'A written review from your trainer and a WizGrowth completion letter.',
] as const;

/** The topics the courses cover: the hub hero's card shows them as badges. */
export const TOPICS = [
  'SEO',
  'Content',
  'AI search',
  'Google Ads',
  'Real projects',
  'Live mentoring',
] as const;

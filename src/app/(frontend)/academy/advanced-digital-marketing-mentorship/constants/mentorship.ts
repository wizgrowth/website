// Generated once from the approved copy of this page (design/academy). Edit it here now.

export const PAGE = {
  path: '/academy/advanced-digital-marketing-mentorship/',
  title: 'Advanced Digital Marketing for Professionals | WizGrowth',
  description:
    'Advanced digital marketing course for working professionals with 1–5 years of experience. 12 weeks plus optional monthly mentorship.',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        name: 'Advanced Digital Marketing Mentorship for Working Professionals',
        description:
          'A 12-week advanced digital marketing course for working professionals, with optional monthly mentorship afterwards.',
        courseMode: 'online',
        timeRequired: 'P12W',
        provider: {
          '@type': 'Organization',
          name: 'WizGrowth Academy',
          url: 'https://www.wizgrowth.com/academy/',
        },
        offers: {
          '@type': 'Offer',
          price: '30000',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Why join the same course as freshers?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The fundamentals are shared, but the second session each week reviews your own work at your level. Your private calls and tougher output requirements keep the professional track distinct.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I join the mentorship without the course?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Not in the first year. The mentorship assumes the shared method and vocabulary from the 12-week course.',
            },
          },
          {
            '@type': 'Question',
            name: 'Will my employer pay?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'They may. WizGrowth can provide an invoice and a syllabus letter on request.',
            },
          },
        ],
      },
    ],
  },
} as const;

export const FACTS = [
  {
    label: 'Course',
    value: '12 weeks',
  },
  {
    label: 'Private calls',
    value: '3 during course',
  },
  {
    label: 'After course',
    value: 'Monthly mentorship',
  },
  {
    label: 'Course fee',
    value: '₹30,000',
  },
  {
    label: 'Mentorship',
    value: '₹10,000/month',
  },
  {
    label: 'Group size',
    value: 'Max 8',
  },
] as const;

export const FIT = [
  {
    title: 'Yes, if...',
    items: [
      'You have 1–5 years in content, SEO, social or digital marketing.',
      'You are good at execution but want to learn strategy and measurement.',
      'You want to move towards SEO lead, content lead or organic-growth roles.',
      'You have a live website you are allowed to work on.',
    ],
  },
  {
    title: 'Not for you if...',
    items: [
      'You are a complete beginner.',
      'You want to switch specifically into performance marketing.',
      'You cannot commit two evenings a week for 12 weeks.',
    ],
  },
] as const;

export const OUTCOMES = [
  'An SEO growth plan for your site.',
  'A documented content operating system.',
  'An AI-visibility audit and 90-day plan.',
  'A monthly organic report leadership can use.',
] as const;

export const THEMES = [
  {
    label: 'MONTH 01',
    title: 'Advanced SEO',
    copy: 'Competitor gaps, internal linking at scale, multi-location SEO, template pages and traffic-drop recovery.',
  },
  {
    label: 'MONTH 02',
    title: 'Content operations',
    copy: 'Briefs, writers and AI, editorial systems, refresh and pruning, quality control and content ROI.',
  },
  {
    label: 'MONTH 03',
    title: 'AI search & brand visibility',
    copy: 'Entity building, digital PR, LLM citations, AI Overviews and practical visibility tracking.',
  },
  {
    label: 'MONTH 04',
    title: 'Measurement & reporting',
    copy: 'Search Console at scale, GA4 explorations, organic attribution, forecasting and leadership-ready dashboards.',
  },
  {
    label: 'MONTH 05',
    title: 'Paid + organic',
    copy: 'Google Ads for keyword testing, remarketing to organic visitors and when paid distribution is worth the spend.',
  },
  {
    label: 'MONTH 06',
    title: 'Growth strategy & career',
    copy: 'CMO-ready plans, presenting to leadership, managing writers and agencies, and negotiating the next role.',
  },
] as const;

export const FAQS = [
  {
    question: 'Why join the same course as freshers?',
    answer:
      'The fundamentals are shared, but the second session each week reviews your own work at your level. Your private calls and tougher output requirements keep the professional track distinct.',
  },
  {
    question: 'Can I join the mentorship without the course?',
    answer:
      'Not in the first year. The mentorship assumes the shared method and vocabulary from the 12-week course.',
  },
  {
    question: 'Will my employer pay?',
    answer: 'They may. WizGrowth can provide an invoice and a syllabus letter on request.',
  },
] as const;

export const COURSE_NAME = 'Advanced Digital Marketing Mentorship';
export const WHATSAPP_TEXT =
  "Hi WizGrowth Academy — I'd like to apply for the Advanced Digital Marketing Mentorship. My current role and the website I would work on:";

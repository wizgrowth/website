// Generated once from the approved copy of this page (design/academy). Edit it here now.

export const PAGE = {
  path: '/academy/digital-marketing-course/',
  title: 'Digital Marketing Course with AI in Kochi | WizGrowth',
  description:
    'Beginner to job-ready digital marketing course in Kochi: SEO, content, AI search and Google Ads. 12 weeks, ₹30,000, max 15 students.',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        name: 'Digital Marketing Course with AI in Kochi',
        description:
          'A 12-week live digital marketing course covering SEO, content, AI search, Google Ads and measurement.',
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
            name: 'Do I need a marketing or technical background?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Week 1 starts from zero. You need to be comfortable using a laptop and willing to write.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is there placement?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No placement is promised. You leave with a portfolio employers can verify, interview preparation and introductions to businesses and agencies in the WizGrowth network.',
            },
          },
          {
            '@type': 'Question',
            name: 'Why only 15 students?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Because the product is personal review of your work every week. The batch stays small so that standard does not slip.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is this online or in person?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Live online, with a Kerala-based batch. Occasional in-person meetups in Kochi can happen when the batch wants them.',
            },
          },
          {
            '@type': 'Question',
            name: 'Will this get me a performance-marketing job?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Not by itself. Google Ads is covered properly and Meta only at a basic level. If you want a Meta-focused career, this is not the most direct course.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is there a certificate?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, there is a completion letter. Your website, Search Console data and portfolio should matter more to an employer.',
            },
          },
        ],
      },
    ],
  },
} as const;

export const FACTS = [
  {
    label: 'Duration',
    value: '12 weeks',
  },
  {
    label: 'Sessions',
    value: '24 live sessions',
  },
  {
    label: 'Schedule',
    value: 'Thu–Fri / weekends',
  },
  {
    label: 'Fee',
    value: '₹30,000',
  },
  {
    label: 'Batch size',
    value: 'Max 15',
  },
  {
    label: 'Format',
    value: 'Live online',
  },
] as const;

export const FIT = [
  {
    title: 'Yes, if...',
    items: [
      'You are a final-year student or graduate from any stream.',
      'You are a fresher or have 0–2 years of experience in any field.',
      'You are switching into marketing and want practical proof of your work.',
      'You can spend 6–8 hours a week and are willing to write.',
      'You can budget about ₹2,000–3,000 for domain, hosting and a small ad test.',
    ],
  },
  {
    title: 'Not for you, honestly, if...',
    items: [
      'You specifically want a Meta ads or performance-marketing job.',
      'You want a recorded course you can watch entirely at your own pace.',
      'You are not ready to publish real work and have it reviewed live.',
    ],
  },
] as const;

export const OUTCOMES = [
  'Research keywords and map them to a real website.',
  'Build and optimise a site that Google can crawl, index and rank.',
  'Run a technical SEO audit and fix the issues it finds.',
  'Plan and publish content with AI tools while keeping it accurate and human.',
  'Make a brand easier to find in ChatGPT, Perplexity and AI Overviews.',
  'Set up and optimise a Google Search campaign with tracking.',
  'Read Search Console and GA4 and build a manager-ready report.',
  'Present your portfolio in an interview with proof instead of claims.',
] as const;

export const CHAPTERS = [
  {
    open: true,
    phase: '01 / FOUNDATION',
    title: 'Weeks 01–04',
    summary: 'Positioning · Website · Search · On-page SEO',
    weeks: [
      {
        code: 'W01',
        title: 'Marketing in 2026',
        copy: 'Customer journey, funnel, ICP, positioning, Google, social and AI discovery. Build: practice business, positioning and ICP.',
      },
      {
        code: 'W02',
        title: 'Websites that work',
        copy: 'Site structure, core pages, copy basics and trust signals. Build: website live with three core pages and analytics installed.',
      },
      {
        code: 'W03',
        title: 'How search works',
        copy: 'Crawling, indexing, ranking, intent and keyword research. Build: a 100-keyword map clustered by intent.',
      },
      {
        code: 'W04',
        title: 'On-page and local SEO',
        copy: 'Titles, metas, headings, internal links, schema, images and Google Business Profile. Build: every page optimised and indexed.',
      },
    ],
  },
  {
    open: false,
    phase: '02 / BUILD',
    title: 'Weeks 05–08',
    summary: 'Technical SEO · Content · AI-assisted production · AI search',
    weeks: [
      {
        code: 'W05',
        title: 'Technical SEO',
        copy: 'Speed, mobile, Core Web Vitals, crawl errors, sitemaps and redirects. Build: technical audit with fixes done.',
      },
      {
        code: 'W06',
        title: 'Content strategy',
        copy: 'Topic clusters, pillar pages, content calendar and funnel stages. Build: 3-month calendar and pillar article.',
      },
      {
        code: 'W07',
        title: 'AI-assisted content production',
        copy: 'Research, briefs, drafting, editing, fact-checking, brand voice and repurposing. Build: four articles and five social posts.',
      },
      {
        code: 'W08',
        title: 'Getting found in AI search',
        copy: 'How LLMs and AI Overviews choose sources, entities, structured content and off-page visibility. Build: AI-visibility audit and five placements.',
      },
    ],
  },
  {
    open: false,
    phase: '03 / GROW',
    title: 'Weeks 09–12',
    summary: 'Google Ads · Paid + organic · Measurement · Career',
    weeks: [
      {
        code: 'W09',
        title: 'Google Search Ads',
        copy: 'Campaign structure, match types, negatives, Quality Score, ad copy and conversion tracking. Build: a live Search campaign.',
      },
      {
        code: 'W10',
        title: 'Optimisation and Meta fundamentals',
        copy: 'Optimising Google Ads, how paid and organic work together, plus Meta basics. Build: optimisation write-up and small Meta test.',
      },
      {
        code: 'W11',
        title: 'Measurement',
        copy: 'Search Console, GA4, UTMs and Looker Studio. Build: your dashboard and present a five-minute report.',
      },
      {
        code: 'W12',
        title: 'Getting hired',
        copy: 'Roles, interviews, LinkedIn, portfolio and freelancing. Build: final portfolio and updated LinkedIn profile.',
      },
    ],
  },
] as const;

export const FAQS = [
  {
    question: 'Do I need a marketing or technical background?',
    answer:
      'No. Week 1 starts from zero. You need to be comfortable using a laptop and willing to write.',
  },
  {
    question: 'Is there placement?',
    answer:
      'No placement is promised. You leave with a portfolio employers can verify, interview preparation and introductions to businesses and agencies in the WizGrowth network.',
  },
  {
    question: 'Why only 15 students?',
    answer:
      'Because the product is personal review of your work every week. The batch stays small so that standard does not slip.',
  },
  {
    question: 'Is this online or in person?',
    answer:
      'Live online, with a Kerala-based batch. Occasional in-person meetups in Kochi can happen when the batch wants them.',
  },
  {
    question: 'Will this get me a performance-marketing job?',
    answer:
      'Not by itself. Google Ads is covered properly and Meta only at a basic level. If you want a Meta-focused career, this is not the most direct course.',
  },
  {
    question: 'Is there a certificate?',
    answer:
      'Yes, there is a completion letter. Your website, Search Console data and portfolio should matter more to an employer.',
  },
] as const;

export const COURSE_NAME = 'Digital Marketing Course with AI';

export const TOOLS = [
  'SEARCH CONSOLE',
  'GA4',
  'TAG MANAGER',
  'CHATGPT / CLAUDE',
  'PERPLEXITY',
  'GOOGLE ADS',
  'WORDPRESS / FRAMER',
  'LOOKER STUDIO',
] as const;

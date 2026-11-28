// Everything the services hub says that is data: the page's SEO fallback and
// structured data, and the copy behind its three interactive pieces (the growth
// check, the service list, the problem list). The sections read from here.

export const HUB_PATH = '/services/';

// Used when the `services` global in the CMS has no SEO fields of its own.
export const HUB_META = {
  title: 'Growth Marketing Services | WizGrowth Kochi',
  description:
    'Explore WizGrowth services across SEO, AI Search Visibility, demand generation, content marketing, social media and web development — connected around measurable growth.',
} as const;

// The design's JSON-LD, emitted beside the CMS schema and the breadcrumb list.
export const HUB_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'WizGrowth',
      url: 'https://www.wizgrowth.com/',
      email: 'marketing@wizgrowth.com',
      telephone: '+91 79075 51261',
    },
    {
      '@type': 'ItemList',
      name: 'WizGrowth growth marketing services',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          url: 'https://www.wizgrowth.com/services/seo/',
          name: 'SEO',
        },
        {
          '@type': 'ListItem',
          position: 2,
          url: 'https://www.wizgrowth.com/services/ai-search-visibility/',
          name: 'AI Search Visibility',
        },
        {
          '@type': 'ListItem',
          position: 3,
          url: 'https://www.wizgrowth.com/services/demand-generation/',
          name: 'Demand Generation',
        },
        {
          '@type': 'ListItem',
          position: 4,
          url: 'https://www.wizgrowth.com/services/content-marketing/',
          name: 'Content Marketing',
        },
        {
          '@type': 'ListItem',
          position: 5,
          url: 'https://www.wizgrowth.com/services/social-media-marketing/',
          name: 'Social Media Marketing',
        },
        {
          '@type': 'ListItem',
          position: 6,
          url: 'https://www.wizgrowth.com/services/web-development/',
          name: 'Web Development',
        },
      ],
    },
  ],
} as const;

/** The six problems the hero's growth check and the chooser both start from. */
export type ProblemKey = 'found' | 'ai' | 'paid' | 'message' | 'social' | 'site';

/** The customer journey the growth check lights up. */
export const JOURNEY_STAGES = ['Discover', 'Understand', 'Trust', 'Act'] as const;
/** Where the pulse sits (percent from the left) for each journey stage. */
export const JOURNEY_POSITIONS = [7, 35.7, 64.3, 93] as const;

export type GrowthCheckOption = {
  key: ProblemKey;
  /** The sentence on the button. */
  option: string;
  service: string;
  support: string;
  why: string;
  /** Indexes into JOURNEY_STAGES where the bottleneck is. */
  stages: readonly number[];
  inspect: readonly [string, string, string];
  href: string;
  cta: string;
};

export const GROWTH_CHECK: readonly GrowthCheckOption[] = [
  {
    key: 'found',
    option: 'People search. We barely appear.',
    service: 'SEO',
    support: 'Content marketing',
    why: 'Existing demand is there, but your pages are not visible enough at the moment of intent.',
    stages: [0],
    inspect: [
      'Indexing and technical health',
      'Queries already generating impressions',
      'Page and intent gaps',
    ],
    href: '/services/seo/',
    cta: 'See the SEO approach',
  },
  {
    key: 'ai',
    option: 'AI answers rarely mention us.',
    service: 'AI search visibility',
    support: 'SEO',
    why: 'Your brand may exist online, but AI-assisted search may not find enough clear, consistent evidence to reference it confidently.',
    stages: [0, 2],
    inspect: [
      'Buyer questions where competitors get named',
      'Entity consistency across public sources',
      'Evidence, mentions and citations already available',
    ],
    href: '/services/ai-search-visibility/',
    cta: 'See AI Search Visibility',
  },
  {
    key: 'paid',
    option: 'Ads spend, but the return is unclear.',
    service: 'Demand generation',
    support: 'Web development',
    why: 'The bottleneck is not necessarily more spend. It is knowing which audience, message and landing experience creates qualified pipeline.',
    stages: [0, 3],
    inspect: [
      'Conversion tracking before spend',
      'Cost per qualified lead by campaign',
      'Landing-page drop-off and offer clarity',
    ],
    href: '/services/demand-generation/',
    cta: 'See Demand Generation',
  },
  {
    key: 'message',
    option: 'Our expertise is hard to notice.',
    service: 'Content marketing',
    support: 'SEO',
    why: 'You have expertise, but it is not yet packaged around the questions buyers actually ask and the evidence they need to trust the answer.',
    stages: [1, 2],
    inspect: [
      'High-value buyer questions',
      'Existing expertise that is buried or fragmented',
      'Content gaps across search and AI discovery',
    ],
    href: '/services/content-marketing/',
    cta: 'See Content Marketing',
  },
  {
    key: 'social',
    option: 'We post. Useful conversations are rare.',
    service: 'Social media',
    support: 'Content marketing',
    why: 'Publishing is happening, but the content system may not be creating enough relevance, response or repeat attention.',
    stages: [1, 2],
    inspect: [
      'Which posts start actual conversations',
      'Content themes buyers return to',
      'Response and community patterns, not likes alone',
    ],
    href: '/services/social-media-marketing/',
    cta: 'See Social Media',
  },
  {
    key: 'site',
    option: 'Traffic arrives. Enquiries do not.',
    service: 'Web development',
    support: 'Content marketing',
    why: 'Attention is arriving, but the website may be making the offer hard to understand, trust or act on.',
    stages: [1, 2, 3],
    inspect: [
      'Where visitors abandon the journey',
      'Clarity of the offer and next action',
      'Speed, tracking and conversion friction',
    ],
    href: '/services/web-development/',
    cta: 'See Web Development',
  },
];

export type ServiceKey = 'seo' | 'ai' | 'demand' | 'content' | 'social' | 'web';

export type ServiceStage = {
  key: ServiceKey;
  /** The row label. */
  name: string;
  kicker: string;
  title: string;
  copy: string;
  /** The four hand-offs the service runs along (search, answer, trust, enquiry). */
  steps: readonly [string, string, string, string];
  link: string;
  href: string;
};

export const SERVICE_STAGES: readonly ServiceStage[] = [
  {
    key: 'seo',
    name: 'SEO',
    kicker: 'Organic search',
    title: 'Be found when intent is already there.',
    copy: 'Technical SEO, search intent, useful pages, local visibility and authority — built around qualified discovery rather than vanity rankings.',
    link: 'See SEO',
    href: '/services/seo/',
    steps: ['Search', 'Answer', 'Trust', 'Enquiry'],
  },
  {
    key: 'ai',
    name: 'AI Search Visibility',
    kicker: 'AI search visibility',
    title: 'Become easier to retrieve, understand and reference.',
    copy: 'Clearer entities, useful answers, first-party evidence, third-party authority and measurement across AI-assisted search experiences.',
    link: 'See AI Search Visibility',
    href: '/services/ai-search-visibility/',
    steps: ['Question', 'Sources', 'Signals', 'Citation'],
  },
  {
    key: 'demand',
    name: 'Demand Generation',
    kicker: 'Demand generation',
    title: 'Turn paid attention into a measurable learning loop.',
    copy: 'Tracking, media, landing pages, creative testing and optimisation connected to lead cost, pipeline and revenue.',
    link: 'See Demand Generation',
    href: '/services/demand-generation/',
    steps: ['Attention', 'Click', 'Lead', 'Pipeline'],
  },
  {
    key: 'content',
    name: 'Content Marketing',
    kicker: 'Content marketing',
    title: 'Turn expertise into something buyers can find and use.',
    copy: 'Question research, editorial strategy, evidence-led production, optimisation and refreshes designed for search, AI and human readers.',
    link: 'See Content Marketing',
    href: '/services/content-marketing/',
    steps: ['Question', 'Angle', 'Evidence', 'Publish'],
  },
  {
    key: 'social',
    name: 'Social Media',
    kicker: 'Social media',
    title: 'Make the brand easier to notice, remember and talk to.',
    copy: 'A consistent content system, platform-native creative and community management built around conversations rather than filler.',
    link: 'See Social Media',
    href: '/services/social-media-marketing/',
    steps: ['Publish', 'Listen', 'Reply', 'Learn'],
  },
  {
    key: 'web',
    name: 'Web Development',
    kicker: 'Web development',
    title: 'Turn attention into a clearer next step.',
    copy: 'Conversion-first structure, fast development, SEO foundations, analytics and a site your team can actually own after launch.',
    link: 'See Web Development',
    href: '/services/web-development/',
    steps: ['Land', 'Understand', 'Trust', 'Act'],
  },
];

/** The "All pages" index under the service list. */
export const SERVICE_INDEX = [
  { href: '/services/ai-search-visibility/', label: 'AI Search Visibility' },
  { href: '/services/content-marketing/', label: 'Content Marketing' },
  { href: '/services/social-media-marketing/', label: 'Social Media Marketing' },
  { href: '/services/seo/', label: 'Search Engine Optimisation' },
  { href: '/services/marketing-consultation/', label: 'Marketing Consultation' },
  { href: '/services/demand-generation/', label: 'Demand Generation' },
  { href: '/services/web-development/', label: 'Web Development' },
] as const;

export type Problem = {
  key: ProblemKey;
  text: string;
  answer: string;
  note: string;
  link: string;
  href: string;
};

export const PROBLEMS: readonly Problem[] = [
  {
    key: 'found',
    text: 'People search. We barely appear.',
    answer: 'Start with SEO.',
    note: 'SEO owns the gap between existing search demand and your visibility.',
    link: 'See the SEO approach',
    href: '/services/seo/',
  },
  {
    key: 'ai',
    text: 'AI answers name everyone except us.',
    answer: 'Start with AI Search Visibility.',
    note: 'AI Search Visibility owns the gap between what your brand knows and what AI-assisted search can confidently retrieve and reference.',
    link: 'See AI Search Visibility',
    href: '/services/ai-search-visibility/',
  },
  {
    key: 'paid',
    text: 'We spend on ads but cannot explain the return.',
    answer: 'Start with Demand Generation.',
    note: 'Demand Generation owns the gap between paid attention and a lead economics model you can trust.',
    link: 'See Demand Generation',
    href: '/services/demand-generation/',
  },
  {
    key: 'message',
    text: 'We have expertise. The market does not see it.',
    answer: 'Start with Content Marketing.',
    note: 'Content Marketing owns the gap between your expertise and the questions your market actually asks.',
    link: 'See Content Marketing',
    href: '/services/content-marketing/',
  },
  {
    key: 'social',
    text: 'We post. It rarely starts a useful conversation.',
    answer: 'Start with Social Media.',
    note: 'Social Media owns the gap between publishing activity and real audience conversation.',
    link: 'See Social Media',
    href: '/services/social-media-marketing/',
  },
  {
    key: 'site',
    text: 'Traffic arrives. The website loses the enquiry.',
    answer: 'Start with Web Development.',
    note: 'Web Development owns the gap between traffic arriving and a visitor understanding, trusting and taking the next step.',
    link: 'See Web Development',
    href: '/services/web-development/',
  },
];

/** "When services connect": the four hand-offs along one customer journey. */
export const SYSTEM_STEPS = [
  {
    label: 'Discover',
    title: 'Be found.',
    copy: 'SEO, AI visibility and paid demand put the brand in front of the right question.',
  },
  {
    label: 'Understand',
    title: 'Be clear.',
    copy: 'Content and page structure make the offer easy to understand and compare.',
  },
  {
    label: 'Trust',
    title: 'Be credible.',
    copy: 'Proof, authority, social presence and third-party evidence reduce doubt.',
  },
  {
    label: 'Act',
    title: 'Convert.',
    copy: 'The website, landing page and measurement system make the next action obvious and visible.',
  },
] as const;

// The closing section's two actions. They are plain links with a pre-written
// brief, so they work without JavaScript and nothing is sent from the page.
export const CLOSING_EMAIL_HREF =
  'mailto:marketing@wizgrowth.com?subject=Where%20is%20growth%20stuck%3F&body=Website%20URL%3A%0AWhat%20we%20are%20trying%20to%20grow%3A%0AWhat%20feels%20stuck%3A%0AAnything%20we%20have%20already%20tried%3A';
export const CLOSING_WHATSAPP_HREF =
  'https://api.whatsapp.com/send/?phone=917907551261&text=Hi%20WizGrowth%20%E2%80%94%20I%27m%20not%20sure%20which%20service%20I%20need.%20Website%3A%20%5BURL%5D.%20We%27re%20trying%20to%20grow%3A%20%5BGOAL%5D.%20What%20feels%20stuck%3A%20%5BPROBLEM%5D.';

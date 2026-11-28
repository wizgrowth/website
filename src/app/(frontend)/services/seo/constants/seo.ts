import type { ServicePageSeo } from '../../lib/service-seo';

// What the SEO page says about itself, and the copy behind its lists and
// widgets. The sections read from here; the FAQ is here because the FAQ
// section and the FAQPage structured data must say the same words.

export const SEO_PAGE = {
  path: '/services/seo/',
  cmsSlug: 'seo',
  name: 'SEO',
  title: 'SEO Services in Kochi & Kerala | WizGrowth',
  description:
    'SEO services in Kochi and Kerala built around qualified searches, technical health, useful content, authority and transparent reporting.',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'SEO Services',
    serviceType: 'Search Engine Optimisation',
    provider: { '@type': 'Organization', name: 'WizGrowth', url: 'https://www.wizgrowth.com/' },
    areaServed: ['Kochi', 'Kerala', 'India'],
    url: 'https://www.wizgrowth.com/services/seo/',
    description:
      'SEO services focused on qualified search demand, technical health, answer-first content, authority and transparent reporting.',
  },
  faqs: [
    {
      question: 'How long does SEO take to show results?',
      answer:
        'Some technical and visibility changes can appear within weeks, while meaningful traffic and enquiry growth usually takes longer. The timeline depends on your starting point, competition, authority and the amount of work required. We establish the baseline before setting expectations.',
    },
    {
      question: 'Do you guarantee rankings?',
      answer:
        'No. No agency controls Google’s rankings. We agree the work, priorities, reporting and commercial measures in writing, then show what moved and what did not.',
    },
    {
      question: 'Do you do local SEO for Kochi and Kerala businesses?',
      answer:
        'Yes. Where local search matters, the work can include Google Business Profile optimisation, local landing pages, reviews, citations and location-specific search demand.',
    },
    {
      question: 'What does SEO cost at WizGrowth?',
      answer:
        'SEO is scoped as a monthly engagement based on the condition of the site, competition, content needs and the amount of implementation required. We confirm scope and price after the initial growth call and review.',
    },
    {
      question: 'Is SEO still important when people search with AI?',
      answer:
        'Yes. Search behaviour is expanding rather than disappearing. Strong technical foundations, clear entities, useful content and credible authority support visibility across traditional search and AI-assisted search experiences. AI Search Visibility is treated as a related but distinct service when deeper citation and answer visibility work is needed.',
    },
  ],
} as const satisfies ServicePageSeo;

/** The example searches the hero's search box cycles through. */
export const SEARCH_QUERIES = [
  'SEO agency for B2B SaaS',
  'local SEO company Kochi',
  'technical SEO help',
  'SEO content strategy',
] as const;

export const HERO_PROOF = [
  { label: 'Focus', value: 'Qualified search demand' },
  { label: 'Measure', value: 'Visibility → traffic → enquiries' },
  { label: 'Report', value: 'Wins and misses, monthly' },
] as const;

export type CapabilityKey = 'technical' | 'intent' | 'content' | 'authority' | 'local';

export const CAPABILITIES: readonly {
  key: CapabilityKey;
  name: string;
  kicker: string;
  title: string;
  copy: string;
  tags: readonly string[];
}[] = [
  {
    key: 'technical',
    name: 'Technical SEO',
    kicker: 'Foundation',
    title: 'Make the site easy to crawl, understand and trust.',
    copy: 'We audit indexing, crawl paths, speed, site structure, canonicals, structured data and the technical issues that can quietly suppress otherwise strong pages.',
    tags: ['Crawl', 'Index', 'Structure'],
  },
  {
    key: 'intent',
    name: 'Search strategy',
    kicker: 'Demand',
    title: 'Target the searches that reveal real intent.',
    copy: 'Keyword volume alone is not strategy. We group searches by the job the buyer is trying to do, then map those needs to pages that deserve to exist.',
    tags: ['Intent', 'Demand', 'Mapping'],
  },
  {
    key: 'content',
    name: 'Answer-led content',
    kicker: 'Answer',
    title: 'Build the page a good search deserves.',
    copy: 'We improve or create pages that answer the core question early, then add the depth, proof and context a serious buyer needs before taking the next step.',
    tags: ['Content', 'Answers', 'Proof'],
  },
  {
    key: 'authority',
    name: 'Authority & links',
    kicker: 'Trust',
    title: 'Give other sites a reason to reference you.',
    copy: 'Authority comes from useful expertise, credible mentions, relevant citations, digital PR and assets worth linking to — not from buying volume.',
    tags: ['Digital PR', 'Citations', 'Links'],
  },
  {
    key: 'local',
    name: 'Local SEO',
    kicker: 'Place',
    title: 'Own the searches that happen close to home.',
    copy: 'For local businesses, we connect Google Business Profile, location pages, reviews, citations and local intent so proximity is supported by relevance and trust.',
    tags: ['Local', 'Google Business Profile', 'Reviews'],
  },
];

export const JOURNEY_STEPS = [
  { label: 'Search', title: 'Query', copy: 'A real need expressed in the customer’s own words.' },
  { label: 'Match', title: 'Page', copy: 'The right page exists and matches the intent clearly.' },
  {
    label: 'Value',
    title: 'Answer',
    copy: 'The page resolves the question quickly, then adds depth.',
  },
  {
    label: 'Proof',
    title: 'Trust',
    copy: 'Evidence, expertise, reputation and clarity reduce doubt.',
  },
  {
    label: 'Action',
    title: 'Enquiry',
    copy: 'The visitor can see the next useful step without hunting.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    title: 'Audit and baseline.',
    copy: 'Technical crawl, Search Console review, analytics, keyword demand, competitors and current visibility. We establish where the site is actually starting.',
  },
  {
    title: 'Fix the foundations.',
    copy: 'Indexing, site structure, internal links, speed, canonicals and structured data. Strong content performs better when the site underneath it is healthy.',
  },
  {
    title: 'Build for intent.',
    copy: 'We map commercial and informational searches to the right pages, then improve or create content around what the searcher genuinely needs.',
  },
  {
    title: 'Build authority.',
    copy: 'Useful digital PR, relevant citations, expert contributions and assets worth referencing. No link schemes or bought-link volume.',
  },
  {
    title: 'Review what moved.',
    copy: 'Monthly reviews connect rankings and visibility to traffic, enquiries and conversion behaviour — including what did not move and what changes next.',
  },
] as const;

export const SCOPE_ITEMS = [
  'Technical SEO audit and prioritised fixes',
  'Keyword, intent and competitor strategy',
  'On-page optimisation and structured data',
  'Content briefs, optimisation or full production',
  'Internal linking and information architecture',
  'Local SEO and Google Business Profile where relevant',
  'Digital PR, citations and authority-building',
  'Search Console, analytics and monthly reporting',
] as const;

export const HONESTY_POINTS = [
  {
    title: 'Pricing',
    copy: 'Monthly retainers are scoped after a free growth call and initial review.',
  },
  {
    title: 'Targets',
    copy: 'Priorities, measures and expected timelines go in writing before work begins.',
  },
  {
    title: 'Guarantees',
    copy: 'We do not guarantee a Google position. We guarantee the agreed work and transparent reporting.',
  },
] as const;

export const CLOSING_EMAIL_HREF =
  'mailto:marketing@wizgrowth.com?subject=SEO%20priority%20review&body=Website%20URL%3A%0ATarget%20market%3A%0ASearch%20/%20topic%20you%20care%20about%3A%0AAnything%20else%20we%20should%20know%3A';
export const CLOSING_WHATSAPP_HREF =
  'https://api.whatsapp.com/send/?phone=917907551261&text=Hi%20WizGrowth%20%E2%80%94%20I%E2%80%99d%20like%20an%20SEO%20priority%20review.%20Website%3A%20%5BURL%5D.%20Target%20market%3A%20%5BMARKET%5D.%20Search/topic%20I%20care%20about%3A%20%5BQUERY%5D.';

import type { ServicePageSeo } from '../../lib/service-seo';

// What the AI Search Visibility page says about itself, and the copy behind its
// lists and widgets. The sections read from here; the FAQ is here because the
// FAQ section and the structured data must say the same page.

export const AI_PAGE = {
  path: '/services/ai-search-visibility/',
  cmsSlug: 'ai-citations',
  name: 'AI Search Visibility',
  title: 'AI Search Visibility Services (GEO & AEO) | WizGrowth',
  description:
    'AI search visibility services from WizGrowth. Improve entity clarity, answer-ready content, authority and measurement across AI-assisted search experiences.',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'AI Search Visibility Services',
        alternateName: ['Generative Engine Optimization (GEO)', 'Answer Engine Optimization (AEO)'],
        serviceType: 'AI Search Visibility',
        provider: { '@type': 'Organization', name: 'WizGrowth', url: 'https://www.wizgrowth.com/' },
        areaServed: ['India', 'Kerala', 'Kochi'],
        url: 'https://www.wizgrowth.com/services/ai-search-visibility/',
        description:
          'AI search visibility services focused on entity clarity, answer-ready content, credible evidence, third-party authority and measurement across AI-assisted search experiences.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is AI Search Visibility?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'AI Search Visibility is the work of making a brand easier for AI-assisted search systems to understand, retrieve and reference when people ask relevant questions. It overlaps with SEO, GEO and AEO.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is AI Search Visibility the same as GEO or AEO?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'They overlap. GEO and AEO are industry labels for improving visibility in generated and answer-style search experiences. WizGrowth uses AI Search Visibility as the clearer buyer-facing service name.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can you guarantee my brand appears in ChatGPT or other AI answers?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Independent AI systems control their own outputs. WizGrowth can improve the public evidence, clarity and authority around a brand and track a fixed set of buyer questions over time, but cannot guarantee a model response.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need llms.txt or special AI schema?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No special AI-only markup is required for Google Search. Standard crawlability, accurate structured data, useful content and clear entity information remain the important foundations.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do you measure AI visibility?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'WizGrowth tracks a fixed set of buyer-intent questions across relevant AI-assisted search tools, logs brand mentions and citations where observable, and reviews AI-referred traffic and conversions where analytics exposes them.',
            },
          },
        ],
      },
    ],
  },
  faqs: [
    {
      question: 'What is AI Search Visibility?',
      answer:
        'AI Search Visibility is the work of making your brand easier for AI-assisted search systems to understand, retrieve and reference when people ask relevant questions. It includes entity clarity, useful answer-ready content, credible evidence, third-party authority and measurement.',
    },
    {
      question: 'Is AI Search Visibility the same as GEO or AEO?',
      answer:
        'They overlap. GEO and AEO are industry terms for improving visibility in generated and answer-style search experiences. We use AI Search Visibility as the clearer buyer-facing service name, while still using GEO and AEO where those terms help explain the discipline.',
    },
    {
      question: 'Can you guarantee my brand appears in ChatGPT, Gemini or Perplexity?',
      answer:
        'No. Independent AI systems control their own outputs. We can improve the public evidence, clarity and authority around your brand and track a fixed set of buyer questions over time, but we cannot guarantee a model response.',
    },
    {
      question: 'Do I need llms.txt or special AI schema?',
      answer:
        'No special AI-only markup is required for Google Search. Standard crawlability, accurate structured data, useful content and clear entity information remain the important foundations. We do not sell a technical file as a shortcut to AI visibility.',
    },
    {
      question: 'How do you measure AI visibility?',
      answer:
        'We track a fixed set of buyer-intent questions across relevant AI-assisted search tools, log brand mentions and citations where observable, compare competitor presence, and review AI-referred traffic and conversions where analytics exposes them.',
    },
  ],
} as const satisfies ServicePageSeo;

/** The example questions for the hero's mock AI window: it shows the first. */
export const HERO_QUERIES = [
  'Which agency can improve AI search visibility for a B2B brand?',
  'What makes a brand easier for AI search to reference?',
  'How do I measure visibility in AI-assisted search?',
] as const;

export const HERO_PROOF = [
  { label: 'Focus', value: 'Buyer questions & brand evidence' },
  { label: 'Measure', value: 'Mentions, citations, referral traffic' },
  { label: 'Reality', value: 'No guaranteed model output' },
] as const;

/** The four source chips in the hero's mock answer; `on` ones have the coral border and dot. */
export const HERO_SOURCES = [
  { label: 'Brand site', on: true },
  { label: 'Expert content', on: true },
  { label: 'Reviews', on: false },
  { label: 'Third-party sources', on: false },
] as const;

export const HERO_CITATIONS = ['[1] Site', '[2] Industry', '[3] Reviews'] as const;

/** "Five signals. One clearer brand.": the evidence stack rows. */
export const EVIDENCE_SIGNALS = [
  {
    title: 'Entity clarity',
    copy: 'Consistent facts about your company, services, people, products and locations across your site, structured data and trusted profiles.',
  },
  {
    title: 'Answer-ready content',
    copy: 'Definitions, comparisons, FAQs and practical pages that answer the core question early, then add the evidence and depth a buyer needs.',
  },
  {
    title: 'First-party evidence',
    copy: 'Original examples, benchmarks, case evidence, methods and data that give other people — and systems — something specific to reference.',
  },
  {
    title: 'Third-party authority',
    copy: 'Relevant mentions, reviews, directories, communities and editorial coverage that corroborate what your own website says.',
  },
  {
    title: 'Technical access & measurement',
    copy: 'Crawlable pages, accurate standard structured data, analytics and a repeatable visibility baseline so movement can be observed over time.',
  },
] as const;

/** The five source nodes on the visibility map, in the order `BUYER_QUESTIONS[].on` indexes them. */
export const MAP_SOURCES = [
  'Your site',
  'Expert content',
  'Reviews',
  'Industry sources',
  'Communities',
] as const;

/** The buyer questions the picker offers, and what each lights on the map (the first state lights the first question's sources). */
export const BUYER_QUESTIONS: readonly {
  label: string;
  question: string;
  answer: string;
  /** Indexes into `MAP_SOURCES`. */
  on: readonly number[];
}[] = [
  {
    label: 'Who should I hire?',
    question: 'Which AI search visibility agency should a B2B company consider?',
    answer:
      'Brands are more likely to be surfaced when their expertise is clear, corroborated and easy to retrieve across multiple trusted sources.',
    on: [0, 1, 3],
  },
  {
    label: 'What should I choose?',
    question: 'Which CRM is a good fit for a 50-person sales team?',
    answer:
      'Comparison-style questions reward clear product definitions, practical criteria, first-party evidence and independent third-party validation.',
    on: [0, 2, 4],
  },
  {
    label: 'How does this work?',
    question: 'How does AI search visibility differ from SEO?',
    answer:
      'Clear definitions, well-structured explanations and consistent entity context help systems connect a brand with the right topic and question.',
    on: [0, 1, 2],
  },
  {
    label: 'Which option fits me?',
    question: 'Which option fits a company that already ranks well in Google?',
    answer:
      'When traditional visibility is strong, the next gap may be brand clarity, third-party corroboration, referenceable evidence or measurement across AI-assisted search.',
    on: [1, 2, 3, 4],
  },
];

/** The five nodes around the loop's orbit diagram. */
export const LOOP_NODES = [
  { label: 'Baseline', copy: 'What gets named today?' },
  { label: 'Align', copy: 'Make the entity consistent.' },
  { label: 'Publish', copy: 'Create useful answers.' },
  { label: 'Earn', copy: 'Build external proof.' },
  { label: 'Track', copy: 'Repeat and measure.' },
] as const;

export const LOOP_STEPS = [
  {
    title: 'Baseline buyer questions.',
    copy: 'We define a fixed prompt set around real commercial questions and record current mentions, citations and competitors where observable.',
  },
  {
    title: 'Align the entity.',
    copy: 'We tighten how the brand, services, people and locations are described across the website, structured data and trusted profiles.',
  },
  {
    title: 'Publish stronger evidence.',
    copy: 'We build answer-ready pages, comparisons, FAQs, supporting examples and original assets around the questions buyers actually ask.',
  },
  {
    title: 'Earn corroboration.',
    copy: 'Relevant reviews, directories, editorial mentions, communities and digital PR help create independent evidence around the brand.',
  },
  {
    title: 'Track what changed.',
    copy: 'We repeat the same prompt set, monitor AI-referred traffic where available, and report movement without pretending the models are controllable.',
  },
] as const;

export const SCOPE_ITEMS = [
  'AI visibility baseline across a fixed buyer-question set',
  'Entity, brand and service-definition alignment',
  'Standard structured data and technical search foundations',
  'Answer-ready service, comparison, FAQ and supporting content',
  'Original examples, data assets and referenceable evidence',
  'Relevant third-party authority, reviews, directories and digital PR',
  'Monthly prompt-set tracking and competitor comparison',
  'AI-referral and conversion reporting where analytics exposes it',
] as const;

export const HONESTY_POINTS = [
  { title: 'Guarantees', copy: 'No agency controls what an independent AI system says.' },
  {
    title: 'Measurement',
    copy: 'We use a fixed question set so month-to-month changes are comparable.',
  },
  {
    title: 'Pricing',
    copy: 'Scope depends on the brand’s current visibility, content and authority baseline.',
  },
] as const;

export const CLOSING_EMAIL_HREF =
  'mailto:marketing@wizgrowth.com?subject=AI%20Search%20Visibility%20check&body=Brand%20/%20website%3A%0ABuyer%20question%201%3A%0ABuyer%20question%202%3A%0ABuyer%20question%203%3A';

export const CLOSING_WHATSAPP_HREF =
  'https://api.whatsapp.com/send/?phone=917907551261&text=Hi%20WizGrowth%20%E2%80%94%20I%E2%80%99d%20like%20an%20AI%20Search%20Visibility%20check.%20Brand/site%3A%20%5BURL%5D.%20Buyer%20questions%3A%201%29%20%5BQUESTION%5D%202%29%20%5BQUESTION%5D%203%29%20%5BQUESTION%5D.';

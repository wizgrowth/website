import type { ServicePageSeo } from '../../lib/service-seo';

// What the Demand Generation page says about itself, and the copy behind its
// lists. The sections read from here; the FAQ is here because the FAQ section
// and the FAQPage structured data must say the same words.

const FAQS = [
  {
    question: 'How quickly can paid campaigns produce useful data?',
    answer:
      'Campaigns can generate data quickly, but a stable cost per lead usually takes testing. We fix measurement first, then learn which audiences, messages and landing pages deserve more budget.',
  },
  {
    question: 'Who owns the ad accounts?',
    answer:
      'You do. WizGrowth works inside your accounts so the data, history and assets remain with your business.',
  },
  {
    question: 'Is there a minimum media budget?',
    answer:
      'The right budget depends on the market, sales value and channel. If the budget is too small to create a meaningful test, we will say so before taking on the work.',
  },
] as const;

export const DEMAND_PAGE = {
  path: '/services/demand-generation/',
  cmsSlug: 'performance-marketing',
  name: 'Demand Generation',
  title: 'Demand Generation Agency | PPC & Paid Media | WizGrowth',
  description:
    'Demand generation and PPC management from WizGrowth. Tracking, landing pages, creative testing and paid media tied to lead quality, pipeline and cost per lead.',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Demand Generation and PPC Services',
        provider: { '@type': 'Organization', name: 'WizGrowth', url: 'https://www.wizgrowth.com/' },
        url: 'https://www.wizgrowth.com/services/demand-generation/',
        description:
          'Paid media and demand generation focused on lead economics, conversion paths and transparent reporting.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  },
  faqs: FAQS,
} as const satisfies ServicePageSeo;

/** The three ad platforms along the top of the hero's funnel picture. */
export const FUNNEL_SOURCES = ['Google', 'Meta', 'LinkedIn'] as const;

/** What the hero says a lead should tell you, as the three proof points in the hero card. */
export const HERO_PROOF = [
  { label: 'Cost', value: 'What a lead costs' },
  { label: 'Change', value: 'Why that cost is moving' },
  { label: 'Budget', value: 'Which message deserves the next rupee' },
] as const;

/** "Who sees it?" ... "What was it worth?": the five questions of the funnel review, from media to pipeline. */
export const ECONOMICS = [
  { label: 'Media', question: 'Who sees it?' },
  { label: 'Click', question: 'Who responds?' },
  { label: 'Page', question: 'Who continues?' },
  { label: 'Lead', question: 'What did it cost?' },
  { label: 'Pipeline', question: 'What was it worth?' },
] as const;

export type LaneKey = 'test' | 'kill' | 'scale';

/** "Test. Kill. Scale.": the three states a campaign moves between, each with the cards that sit in it. */
export const LANES: readonly {
  key: LaneKey;
  number: string;
  name: string;
  title: string;
  copy: string;
  cards: readonly { label: string; text: string }[];
}[] = [
  {
    key: 'test',
    number: '01',
    name: 'Test',
    title: 'Learn fast.',
    copy: 'New audiences, hooks, landing-page angles and offers enter here with one clear hypothesis.',
    cards: [
      { label: 'Angle A', text: 'High-intent search / product-specific landing page' },
      { label: 'Angle B', text: 'Problem-led creative / shorter form' },
    ],
  },
  {
    key: 'kill',
    number: '02',
    name: 'Kill',
    title: 'Stop paying.',
    copy: 'If a route cannot produce enough useful signal, we cut it instead of defending sunk cost.',
    cards: [{ label: 'No signal', text: 'Clicks without qualified action' }],
  },
  {
    key: 'scale',
    number: '03',
    name: 'Scale',
    title: 'Earn budget.',
    copy: 'Winning combinations get more room only after the lead quality and economics make sense.',
    cards: [{ label: 'Strong signal', text: 'Message, audience and page align' }],
  },
];

export const METHOD_STEPS = [
  {
    number: '01',
    title: 'Tracking before spending.',
    copy: 'We verify conversion events, attribution and the actions that actually matter to sales. Bad tracking makes every later decision noisier.',
  },
  {
    number: '02',
    title: 'Funnel before budget.',
    copy: 'Landing pages, message match and form friction are reviewed before spend scales. Better conversion often beats simply buying more traffic.',
  },
  {
    number: '03',
    title: 'Structured channel tests.',
    copy: 'Google, Meta and LinkedIn are used where they fit the buyer. Each test has a hypothesis, a threshold and a next action.',
  },
  {
    number: '04',
    title: 'Creative without attachment.',
    copy: 'Hooks and formats rotate because fatigue is normal. Weak ideas leave; strong ideas get variations.',
  },
  {
    number: '05',
    title: 'Report against the business.',
    copy: 'Cost per lead, lead quality, pipeline and revenue sit above reach and impressions. Misses stay visible too.',
  },
] as const;

export const PROOF_POINTS = [
  {
    label: 'Measurement',
    copy: 'Account and tracking audit, conversion events and reporting logic.',
  },
  {
    label: 'Experiments',
    copy: 'Campaign strategy, creative testing and landing-page recommendations.',
  },
  {
    label: 'Control',
    copy: 'Your accounts, your data, and clear decisions on what stops or scales.',
  },
] as const;

export const CLOSING_EMAIL_HREF =
  'mailto:marketing@wizgrowth.com?subject=Demand%20generation%20funnel%20review&body=Monthly%20ad%20spend%3A%0ALeads%20per%20month%3A%0ACost%20per%20lead%20%28if%20known%29%3A%0AClose%20rate%20%28if%20known%29%3A%0AMain%20channels%3A';
export const CLOSING_WHATSAPP_HREF =
  'https://api.whatsapp.com/send/?phone=917907551261&text=Hi%20WizGrowth%20%E2%80%94%20I%E2%80%99d%20like%20to%20pressure-test%20our%20funnel.%20Monthly%20spend%3A%20%5BAMOUNT%5D.%20Leads/month%3A%20%5BNUMBER%5D.%20CPL%3A%20%5BAMOUNT%5D.%20Close%20rate%3A%20%5BRATE%5D.%20Main%20channels%3A%20%5BCHANNELS%5D.';

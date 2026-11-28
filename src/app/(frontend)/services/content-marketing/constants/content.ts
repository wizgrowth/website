import type { ServicePageSeo } from '../../lib/service-seo';

// What the Content Marketing page says about itself, and the copy behind its
// lists and widgets. The sections read from here; the FAQ is here because the
// FAQ section and the FAQPage structured data must say the same words.

export const CONTENT_PAGE = {
  path: '/services/content-marketing/',
  cmsSlug: 'content-marketing',
  name: 'Content Marketing',
  title: 'Content Marketing Agency | SEO Content Services | WizGrowth',
  description:
    'Content marketing from WizGrowth: question research, editorial strategy, evidence-led production, SEO structure, internal links and planned refreshes.',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Content Marketing Services',
        provider: { '@type': 'Organization', name: 'WizGrowth', url: 'https://www.wizgrowth.com/' },
        url: 'https://www.wizgrowth.com/services/content-marketing/',
        description:
          'Evidence-led content strategy and production designed for search visibility, buyer usefulness and long-term authority.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How often should a business publish?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'As often as it can publish something genuinely useful. For many brands that means a smaller number of strong pieces plus planned updates to existing pages, rather than daily filler.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you use AI in content production?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'AI can assist research, outlining and production, but the standard remains the same: useful expertise, accurate claims, real sources, human editing and a recognisable brand voice.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can content support both SEO and AI search visibility?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Clear answers, strong evidence, useful structure and credible authorship can support traditional search visibility while also making a page easier for answer systems to understand and reference.',
            },
          },
        ],
      },
    ],
  },
  faqs: [
    {
      question: 'How often should a business publish?',
      answer:
        'As often as it can publish something genuinely useful. For many brands that means a smaller number of strong pieces plus planned updates to existing pages, rather than daily filler.',
    },
    {
      question: 'Do you use AI in content production?',
      answer:
        'AI can assist research, outlining and production, but the standard remains the same: useful expertise, accurate claims, real sources, human editing and a recognisable brand voice.',
    },
    {
      question: 'Can content support both SEO and AI search visibility?',
      answer:
        'Yes. Clear answers, strong evidence, useful structure and credible authorship can support traditional search visibility while also making a page easier for answer systems to understand and reference.',
    },
  ],
} as const satisfies ServicePageSeo;

/** The three jobs the hero paragraph says good content does: the proof points in the hero card. */
export const HERO_PROOF = [
  { label: 'Answers', value: 'A real question' },
  { label: 'Proves', value: 'The answer' },
  { label: 'Gives', value: 'The reader a useful next step' },
] as const;

/** The three questions the hero's draft shows: the first is the draft's heading, the other two sit in its margin. Nothing types or moves. */
export const TYPED_QUESTIONS = [
  'What should a buyer understand before choosing you?',
  'What would a practitioner actually send to a client?',
  'What is missing from the answers already ranking?',
] as const;

export type DeskKey = 'question' | 'angle' | 'evidence' | 'draft' | 'edit' | 'refresh';

/** The six steps of the editorial desk: a tab each, and the paper it prints. */
export const DESK_STEPS: readonly {
  key: DeskKey;
  name: string;
  kicker: string;
  title: string;
  copy: string;
}[] = [
  {
    key: 'question',
    name: 'Question',
    kicker: 'Question 01',
    title: 'Start with what your buyer is actually trying to solve.',
    copy: 'We mine search demand, sales conversations, support questions and competitor gaps to find questions that deserve a page. The topic is only useful when it connects to a real decision.',
  },
  {
    key: 'angle',
    name: 'Angle',
    kicker: 'Angle 02',
    title: 'Give the question a point of view worth remembering.',
    copy: 'A useful page needs more than coverage. We decide what the piece should argue, clarify or simplify so it earns attention instead of repeating the average answer.',
  },
  {
    key: 'evidence',
    name: 'Evidence',
    kicker: 'Evidence 03',
    title: 'Collect proof before prose.',
    copy: 'Practitioner input, first-party examples, named sources and original observations are assembled before drafting so the article has something real to say.',
  },
  {
    key: 'draft',
    name: 'Draft',
    kicker: 'Draft 04',
    title: 'Answer early. Then earn the depth.',
    copy: 'The draft gives the core answer quickly, then adds examples, nuance, objections and internal links without padding the page to hit a word count.',
  },
  {
    key: 'edit',
    name: 'Edit',
    kicker: 'Edit 05',
    title: 'Remove anything that sounds borrowed.',
    copy: 'Human editing checks accuracy, rhythm, brand voice, claims, sourcing and whether a practitioner would be comfortable putting their name on the page.',
  },
  {
    key: 'refresh',
    name: 'Refresh',
    kicker: 'Refresh 06',
    title: 'Treat publishing as the beginning, not the finish.',
    copy: 'Pages with traction get revisited with fresh evidence, stronger links, clearer answers and new context so useful content stays useful.',
  },
];

/** "Evidence first. Draft second.": what goes into a piece before it is written. */
export const EVIDENCE_SOURCES = [
  { label: 'Search and buyer questions', tag: 'Intent' },
  { label: 'Practitioner input', tag: 'Expertise' },
  { label: 'First-party examples and data', tag: 'Proof' },
  { label: 'Named external sources', tag: 'Context' },
  { label: 'Internal links and next action', tag: 'Journey' },
] as const;

/** "A month should read like an issue, not a queue.": the three kinds of piece in a month. */
export const ISSUE_PIECES = [
  {
    label: 'Anchor',
    title: 'One substantial piece',
    copy: 'A useful answer that can carry search demand, expertise and internal links.',
  },
  {
    label: 'Support',
    title: 'Two supporting angles',
    copy: 'Smaller pieces that answer adjacent questions or deepen the topic.',
  },
  {
    label: 'Refresh',
    title: 'One existing winner',
    copy: 'Update proof, links, examples and structure where the page already has traction.',
  },
] as const;

export const CLOSING_EMAIL_HREF =
  'mailto:marketing@wizgrowth.com?subject=Content%20opportunity%20review&body=Website%3A%0ATarget%20audience%3A%0AProduct%20/%20service%20to%20grow%3A%0ATopic%20you%20are%20considering%20%28optional%29%3A';
export const CLOSING_WHATSAPP_HREF =
  'https://api.whatsapp.com/send/?phone=917907551261&text=Hi%20WizGrowth%20%E2%80%94%20I%E2%80%99d%20like%20a%20content%20opportunity%20review.%20Website%3A%20%5BURL%5D.%20Audience%3A%20%5BAUDIENCE%5D.%20Offer%3A%20%5BOFFER%5D.%20Topic%20I%E2%80%99m%20considering%3A%20%5BTOPIC%5D.';

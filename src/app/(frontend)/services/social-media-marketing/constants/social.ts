import type { ServicePageSeo } from '../../lib/service-seo';

// What the Social Media Marketing page says about itself, and the copy behind
// its lists. The sections read from here; the FAQ is here because the FAQ
// section and the FAQPage structured data must say the same words.

export const SOCIAL_PAGE = {
  path: '/services/social-media-marketing/',
  cmsSlug: 'social-media-marketing',
  name: 'Social Media Marketing',
  title: 'Social Media Marketing Agency Kochi | WizGrowth',
  description:
    'Social media marketing from WizGrowth: brand voice, content systems, publishing, community management and reporting tied to conversations and enquiries.',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Social Media Marketing Services',
        provider: {
          '@type': 'Organization',
          name: 'WizGrowth',
          url: 'https://www.wizgrowth.com/',
        },
        url: 'https://www.wizgrowth.com/services/social-media-marketing/',
        description:
          'Social media strategy, content production, publishing and community management built around useful conversations and business goals.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Which platforms do you manage?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Platform choice follows the audience and the job the channel needs to do. WizGrowth can support Instagram, LinkedIn, YouTube, X and WhatsApp, with the mix scoped around the business.',
            },
          },
          {
            '@type': 'Question',
            name: 'How many posts do you publish?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Cadence is scoped around quality, platform and available proof. We would rather publish fewer pieces with a clear job than fill a calendar for volume.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you handle comments and DMs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, where community management is in scope. Response windows and escalation rules are agreed in advance so sales or sensitive conversations reach the right person quickly.',
            },
          },
        ],
      },
    ],
  },
  faqs: [
    {
      question: 'Which platforms do you manage?',
      answer:
        'Platform choice follows the audience and the job the channel needs to do. WizGrowth can support Instagram, LinkedIn, YouTube, X and WhatsApp, with the mix scoped around the business.',
    },
    {
      question: 'How many posts do you publish?',
      answer:
        'Cadence is scoped around quality, platform and available proof. We would rather publish fewer pieces with a clear job than fill a calendar for volume.',
    },
    {
      question: 'Do you handle comments and DMs?',
      answer:
        'Yes, where community management is in scope. Response windows and escalation rules are agreed in advance so sales or sensitive conversations reach the right person quickly.',
    },
  ],
} as const satisfies ServicePageSeo;

/** What the hero's proof column says, taken from its paragraph: a recognisable brand, a reason for each post, feedback from the audience. */
export const HERO_PROOF = [
  { label: 'Voice', value: 'A recognisable brand voice' },
  { label: 'Publishing', value: 'Every post with a reason' },
  { label: 'Feedback', value: 'Comments, replies and saves' },
] as const;

/** The three posts on the hero's phone, one job each. */
export const FEED_POSTS = [
  { title: 'Authority post', copy: 'One useful point. One proof. One question worth answering.' },
  { title: 'Reply', copy: 'A real response creates the next topic.' },
  { title: 'Conversion post', copy: 'Move the right person from interest to a useful next step.' },
] as const;

/** The three reactions on the phone, one beside each post. */
export const REACTIONS = ['Saved +', 'Replying...', 'New question'] as const;

/** "One week": the band's heading, then Monday to Friday. */
export const WEEK_LABEL = { label: 'One week', title: 'Every post gets a job.' } as const;

/** Each day: its short name (the tile's numeral), the job it has (the meta line), then the title and sentence. */
export const WEEK_DAYS = [
  {
    day: 'Mon',
    name: 'Authority',
    title: 'Teach something useful.',
    copy: 'Share expertise your audience can use or challenge.',
  },
  {
    day: 'Tue',
    name: 'Proof',
    title: 'Show the work.',
    copy: 'Use examples, outcomes, process or behind-the-scenes evidence.',
  },
  {
    day: 'Wed',
    name: 'Conversation',
    title: 'Ask for a response.',
    copy: 'Use a question worth answering, not engagement bait.',
  },
  {
    day: 'Thu',
    name: 'Conversion',
    title: 'Make the next step clear.',
    copy: 'Connect the content to a service, resource or direct conversation.',
  },
  {
    day: 'Fri',
    name: 'Learn',
    title: 'Read the signals.',
    copy: 'Comments, saves, DMs and sales feedback shape the next week.',
  },
] as const;

/** The four steps of the loop, in order: the wheel runs clockwise from the top. */
export const LOOP_WORDS = ['Publish', 'Listen', 'Reply', 'Learn'] as const;

/** Where the conversations happen: the kind of conversation (the tile's meta line) and the channels. */
export const PLATFORMS = [
  { label: 'B2B', name: 'LinkedIn' },
  { label: 'Consumer', name: 'Instagram / YouTube' },
  { label: 'Direct', name: 'WhatsApp / DMs' },
] as const;

export const CLOSING_EMAIL_HREF =
  'mailto:marketing@wizgrowth.com?subject=Social%20content%20system%20review&body=Social%20handles%20/%20URLs%3A%0ATarget%20audience%3A%0APrimary%20business%20goal%20from%20social%3A%0AWhat%20feels%20stuck%20right%20now%3A';
export const CLOSING_WHATSAPP_HREF =
  'https://api.whatsapp.com/send/?phone=917907551261&text=Hi%20WizGrowth%20%E2%80%94%20I%E2%80%99d%20like%20a%20social%20content%20review.%20Handles%3A%20%5BLINKS%5D.%20Audience%3A%20%5BAUDIENCE%5D.%20Goal%3A%20%5BGOAL%5D.%20What%20feels%20stuck%3A%20%5BISSUE%5D.';

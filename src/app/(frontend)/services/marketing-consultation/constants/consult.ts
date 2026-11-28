import type { ServicePageSeo } from '../../lib/service-seo';

// What the marketing consultation page says about itself, and the copy behind its
// lists and widgets. The sections read from here; the FAQ is here because the FAQ
// section and the FAQPage structured data must say the same words.

export const CONSULT_PAGE = {
  path: '/services/marketing-consultation/',
  cmsSlug: null,
  name: 'Marketing Consultation',
  title: 'Marketing Consultation in Kochi & India | WizGrowth',
  description:
    'Marketing consultation for businesses that want a clear view of what is working, what is wasting budget, and what to do next. Audit, numbers and a written 90-day plan.',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Marketing Consultation',
        serviceType: 'Marketing Consultation',
        provider: { '@type': 'Organization', name: 'WizGrowth', url: 'https://www.wizgrowth.com/' },
        areaServed: ['India', 'Kerala', 'Kochi'],
        url: 'https://www.wizgrowth.com/services/marketing-consultation/',
        description:
          "Marketing consultation based on the client's own numbers, including marketing and tracking audit, channel review, website conversion review and a written 90-day plan.",
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.wizgrowth.com/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: 'https://www.wizgrowth.com/services/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Marketing consultation',
            item: 'https://www.wizgrowth.com/services/marketing-consultation/',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Do you work with businesses outside Kerala?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Most of the work can run online through calls, shared dashboards and written plans. WizGrowth is based in Kochi and meets clients in person in Kerala.',
            },
          },
          {
            '@type': 'Question',
            name: 'What does the free consultation cover?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Thirty minutes on a call to review the business context and numbers, identify what WizGrowth would fix first, and follow up in writing. If WizGrowth is not the right fit, the team says so.',
            },
          },
          {
            '@type': 'Question',
            name: 'What do you need from us to start?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'View access to analytics, ad accounts and ideally CRM or sales data. WizGrowth sends a short checklist after the discovery call.',
            },
          },
          {
            '@type': 'Question',
            name: "Can you review our current agency's work?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes. Second-opinion audits are part of the consultation offer. If the current agency's work is good, WizGrowth says so.",
            },
          },
          {
            '@type': 'Question',
            name: 'Do we have to hire you to run the marketing afterwards?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. The written plan belongs to the client and can be used with an internal team, current agency or another provider.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you fix our tracking as part of this?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "The audit checks whether conversions and revenue are measured correctly. If tracking needs fixing, the plan says exactly what to change, and the client's team, their developer or WizGrowth can do it.",
            },
          },
        ],
      },
    ],
  },
  faqs: [
    {
      question: 'Do you work with businesses outside Kerala?',
      answer:
        "Yes. Most of our work runs online, through calls, shared dashboards and written plans, so location doesn't matter. We're based in Kochi and meet clients in person in Kerala.",
    },
    {
      question: 'What does the free consultation cover?',
      answer:
        "Thirty minutes on a call. We'll look at your numbers, tell you what we'd fix first, and follow up in writing. If we're not the right fit, we'll tell you.",
    },
    {
      question: 'What do you need from us to start?',
      answer:
        "View access to your analytics, ad accounts and, ideally, your CRM or sales data. We'll send a short checklist after the discovery call.",
    },
    {
      question: "Can you review our current agency's work?",
      answer:
        "Yes, second-opinion audits are common. If their work is good, we'll say so. The audit's job is the truth, not a sales pitch.",
    },
    {
      question: 'Do we have to hire you to run the marketing afterwards?',
      answer: 'No. The plan is yours to use however you like.',
    },
    {
      question: 'Do you fix our tracking as part of this?',
      answer:
        'The audit checks whether your conversions and revenue are measured correctly. If tracking needs fixing, the plan says exactly what to change, and your team, your developer or we can do it.',
    },
  ],
} as const satisfies ServicePageSeo;

/** The hero's and the closing's two actions: a pre-written brief by email and by WhatsApp. */
export const EMAIL_HREF =
  'mailto:marketing@wizgrowth.com?subject=Free%20marketing%20consultation&body=Business%3A%0AWebsite%3A%0AWhat%20feels%20unclear%20right%20now%3A%0ACurrent%20marketing%20channels%3A';
export const WHATSAPP_HREF =
  'https://api.whatsapp.com/send/?phone=917907551261&text=Hi%20WizGrowth%20%E2%80%94%20I%E2%80%99d%20like%20a%20free%20marketing%20consultation.%20Business%3A%20%5BNAME%5D.%20Website%3A%20%5BURL%5D.%20What%20feels%20unclear%3A%20%5BISSUE%5D.';

export const HERO_FACTS = [
  'Based in Kochi',
  'Working across India',
  'Plan in writing before you commit',
] as const;

/** The situation picker in the hero: four situations, each with the likely first move. The first is the server HTML. */
export const TRIAGE = [
  {
    key: 'revenue',
    label: "Reports look good. Revenue doesn't.",
    title: 'Fix the measurement picture before changing spend.',
    copy: 'If reports and revenue disagree, the first job is to check conversion definitions, attribution and CRM handoff before making channel decisions.',
    checks: ['Conversion tracking', 'Revenue / CRM handoff', 'Channel contribution'],
  },
  {
    key: 'spend',
    label: "Ad spend is rising. Results aren't.",
    title: 'Find whether the leak is media, message or landing page.',
    copy: 'Rising spend is not automatically an ad-platform problem. We would separate traffic quality, creative fatigue, landing-page conversion and lead quality before moving budget.',
    checks: ['Cost per qualified lead', 'Landing-page conversion', 'Lead quality by source'],
  },
  {
    key: 'hire',
    label: "I'm about to hire an agency or marketer.",
    title: 'Define the job before you hire the person or agency.',
    copy: 'Before signing a retainer or hiring a lead, we would make the target, measurement model, channel priorities and 90-day responsibilities explicit.',
    checks: ['Growth target', 'Channel ownership', 'Reporting standard'],
  },
  {
    key: 'second',
    label: 'I need a second opinion on current work.',
    title: 'Audit the work without assuming the agency is the problem.',
    copy: 'A second opinion should test the numbers, strategy and execution. If the current agency is doing good work, that is a useful answer too.',
    checks: ['Scope vs delivery', 'Reporting accuracy', 'Commercial impact'],
  },
] as const;

export type Situation = (typeof TRIAGE)[number];
export type TriageKey = Situation['key'];

/** The sectors under "Who this is for", as a row of badges. `muted` is the one label set in grey. */
export const SECTORS: readonly { label: string; muted?: boolean }[] = [
  { label: 'D2C / e-commerce' },
  { label: 'SaaS / tech' },
  { label: 'Clinics / hospitals' },
  { label: 'Education' },
  { label: 'Real estate' },
  { label: 'Hotels' },
  { label: 'Exporters' },
  { label: 'Founders hiring marketing', muted: true },
];

export const DECISIONS = [
  {
    key: 'keep',
    title: 'Keep',
    copy: "What's already working, which channel or activity deserves more confidence, and where budget can stay or grow.",
  },
  {
    key: 'fix',
    title: 'Fix',
    copy: "What's broken in tracking, landing pages, campaign setup, search visibility or the handoff from lead to sale.",
  },
  {
    key: 'stop',
    title: 'Stop',
    copy: 'Where money or time is being spent without enough evidence that it contributes to pipeline or revenue.',
  },
  {
    key: 'start',
    title: 'Start',
    copy: 'The next experiments worth trying, with a rough budget, target metric and a reason for doing them now.',
  },
] as const;

export type DecisionKey = (typeof DECISIONS)[number]['key'];

export const PROCESS_STEPS: readonly { title: string; optional?: boolean; copy: string }[] = [
  {
    title: 'Discovery call.',
    copy: 'Thirty minutes on your goals, your market, and where your customers come from today. Free, with no obligation.',
  },
  {
    title: 'Audit.',
    copy: 'We review your tracking, ad accounts, website, search visibility and CRM. Most accounts measure the wrong conversions or double-count the right ones, so we fix the picture before giving advice.',
  },
  {
    title: 'Written plan.',
    copy: 'A 90-day plan covering what to keep, fix, stop and start, with budgets and target numbers.',
  },
  {
    title: 'Monthly advisory',
    optional: true,
    copy: 'A monthly review call that ends in decisions, backed by one dashboard and a written decision log, so each quarter you know what was tried and why.',
  },
];

export const INCLUDED = [
  { title: 'Marketing and tracking audit', tag: 'Measure' },
  { title: 'Channel and spend review across Google, Meta, LinkedIn and your CRM', tag: 'Spend' },
  { title: 'Website and conversion review', tag: 'Convert' },
  {
    title: 'Search visibility review, covering SEO, local listings and AI search citations',
    tag: 'Find',
  },
  { title: 'Written 90-day marketing plan', tag: 'Decide' },
  { title: 'GA4 and dashboard setup, where needed', tag: 'Track' },
  { title: 'Monthly advisory call and decision log, on retainer', tag: 'Review' },
] as const;

export const OPTIONS = [
  { title: 'One-off consultation', copy: 'Audit and written 90-day plan.' },
  { title: 'Monthly advisory', copy: 'Monthly review call, dashboard and decision log.' },
  {
    title: 'Agency second opinion',
    copy: "Independent audit of your current agency's work and reporting.",
  },
] as const;

export const PRINCIPLES = [
  {
    title: "We're honest about misses.",
    copy: "Our reviews name what didn't work alongside what did, because that's the only way results improve.",
  },
  {
    title: 'Advice comes from data, not opinion.',
    copy: "Every recommendation is tied to your own numbers, and we fix the tracking first if the numbers can't be trusted.",
  },
  {
    title: "You don't have to hire us afterwards.",
    copy: "Many clients take the plan to their own team or current agency. If you want us to run it, we'll quote separately.",
  },
  {
    title: 'One team from strategy to execution.',
    copy: 'If you do want help delivering the plan, the same team handles SEO, performance marketing, content, social, web development and analytics.',
  },
] as const;

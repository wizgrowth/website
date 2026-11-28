import type { ServicePageSeo } from '../../lib/service-seo';

// What the Web Development page says about itself, and the copy behind its
// lists. The sections read from here; the FAQ is here because the FAQ section
// and the FAQPage structured data must say the same words.

export const WEB_PAGE = {
  path: '/services/web-development/',
  cmsSlug: 'web-development',
  name: 'Web Development',
  title: 'Web Development Company Kochi | WizGrowth',
  description:
    'Web development from WizGrowth: conversion-first wireframes, brand-led design, fast builds, SEO foundations, analytics and handover.',
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'Web Development Services',
        provider: { '@type': 'Organization', name: 'WizGrowth', url: 'https://www.wizgrowth.com/' },
        url: 'https://www.wizgrowth.com/services/web-development/',
        description:
          'Conversion-focused website design and development with SEO, analytics and handover built into the project.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How long does a website build take?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A focused service or brochure site can often ship in weeks rather than months, but the exact timeline depends on page count, content readiness, integrations and review cycles. The plan is agreed before build starts.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you build on WordPress?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes when a team needs that editing workflow. When a lighter static-first build is the better fit for speed, security and maintenance, we will recommend that instead.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you maintain websites after launch?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Ongoing care can cover updates, monitoring and small improvements, or the site can be fully handed over with training and documentation.',
            },
          },
        ],
      },
    ],
  },
  faqs: [
    {
      question: 'How long does a website build take?',
      answer:
        'A focused service or brochure site can often ship in weeks rather than months, but the exact timeline depends on page count, content readiness, integrations and review cycles. The plan is agreed before build starts.',
    },
    {
      question: 'Do you build on WordPress?',
      answer:
        'Yes when a team needs that editing workflow. When a lighter static-first build is the better fit for speed, security and maintenance, we will recommend that instead.',
    },
    {
      question: 'Do you maintain websites after launch?',
      answer:
        'Yes. Ongoing care can cover updates, monitoring and small improvements, or the site can be fully handed over with training and documentation.',
    },
  ],
} as const satisfies ServicePageSeo;

/** The three facts in the hero card, taken from what the hero says (the path, the test of a finished site, where we start). */
export const HERO_PROOF = [
  { label: 'Focus', value: 'The path from click to action' },
  { label: 'Check', value: 'Offer, proof, next step, no friction' },
  { label: 'Start with', value: 'The one action visitors should take' },
] as const;

/** The six blocks of the page map ("Design the decision before the decoration."), top to bottom. */
export const PAGE_MAP_BLOCKS = [
  { number: '1', label: 'Navigation', text: 'Help people orient themselves.' },
  { number: '2', label: 'Hero', text: 'State the value without making them decode it.' },
  { number: '3', label: 'Next action', text: 'Give the right visitor somewhere useful to go.' },
  { number: '4', label: 'Proof', text: 'Reduce the reasons not to believe you.' },
  { number: '5', label: 'Depth', text: 'Answer the questions that delay a decision.' },
  { number: '6', label: 'Conversion', text: 'Make the final step obvious and easy.' },
] as const;

/** The six layers of "Six layers. One page.", bottom to top: layer n is drawn as the n-th sheet of the stack. */
export const BUILD_LAYERS = [
  { number: '01', title: 'Information architecture', tag: 'What exists' },
  { number: '02', title: 'Conversion-first wireframes', tag: 'What happens next' },
  { number: '03', title: 'Visual system', tag: 'How it feels' },
  { number: '04', title: 'Development', tag: 'How it runs' },
  { number: '05', title: 'SEO, schema and analytics', tag: 'How it is found and measured' },
  { number: '06', title: 'QA, handover and training', tag: 'How you own it' },
] as const;

/** The two sides of the platform decision. */
export const PLATFORM_CHOICES = [
  {
    key: 'static',
    label: 'Static-first',
    title: 'When editing is occasional.',
    copy: 'Useful when speed, security and a lighter technical footprint matter more than giving many people a daily visual editor.',
  },
  {
    key: 'cms',
    label: 'CMS or WordPress',
    title: 'When editing is part of the workflow.',
    copy: 'Useful when your team publishes and changes content frequently. We choose the platform around the people who have to live with it after launch.',
  },
] as const;

export const CLOSING_EMAIL_HREF =
  'mailto:marketing@wizgrowth.com?subject=Website%20conversion-path%20review&body=Current%20website%20URL%3A%0APrimary%20conversion%20action%3A%0AWhat%20is%20not%20working%20today%3A%0AAny%20pages%20you%20are%20most%20concerned%20about%3A';
export const CLOSING_WHATSAPP_HREF =
  'https://api.whatsapp.com/send/?phone=917907551261&text=Hi%20WizGrowth%20%E2%80%94%20I%E2%80%99d%20like%20a%20website%20conversion-path%20review.%20URL%3A%20%5BURL%5D.%20Primary%20action%3A%20%5BENQUIRY%20/%20DEMO%20/%20PURCHASE%20/%20OTHER%5D.%20Main%20issue%3A%20%5BISSUE%5D.';

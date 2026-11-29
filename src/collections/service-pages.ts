import type { CollectionConfig } from 'payload';
import { allow, hideFromAdmin, publicRead } from '@/access/permissions';
import { revalidatePaths } from '@/lib/revalidate';

// One document per service page, holding that page's SEO settings (the SEO tab, which the SEO
// plugin adds in payload.config.ts). The pages themselves, and all their text, are in code under
// src/app/(frontend)/services/; each page names its document by `cmsSlug`. The content fields
// this collection once had (headline, lead, steps, FAQs...) were read by nothing and were removed
// on 2026-11-30.
export const ServicePages: CollectionConfig = {
  slug: 'servicePages',
  labels: { singular: 'Service Page', plural: 'Service Pages' },
  admin: {
    hidden: hideFromAdmin('servicePages'),
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug'],
  },
  access: {
    read: publicRead('servicePages'),
    create: allow('servicePages', 'create'),
    update: allow('servicePages', 'update'),
    delete: allow('servicePages', 'delete'),
  },
  defaultSort: 'name',
  fields: [
    {
      label: 'Name',
      name: 'name',
      type: 'text',
      required: true,
      admin: { description: 'The name of the service, shown in this admin panel only.' },
    },
    {
      label: 'Slug',
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description:
          'Links this document to its page. Two pages were renamed and keep their old slug: "ai-citations" is /services/ai-search-visibility/ and "performance-marketing" is /services/demand-generation/.',
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (typeof data.slug === 'string') {
          data.slug = data.slug.trim();
        }
        return data;
      },
    ],
    afterChange: [
      async ({ doc }) => {
        // The service page, the hub that lists every service, and the home
        // page's service cards.
        await revalidatePaths([`/services/${doc.slug}`, '/services', '/', '/sitemap.xml']);
      },
    ],
  },
};

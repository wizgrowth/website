import type { GlobalConfig } from 'payload';
import { allow, hideFromAdmin, publicRead } from '@/access/permissions';
import { revalidateHook } from '@/lib/revalidate';

export const Services: GlobalConfig = {
  slug: 'services',
  admin: { hidden: hideFromAdmin('services') },
  access: {
    read: publicRead('services'),
    update: allow('services', 'update'),
  },
  // Only the SEO tab, which the SEO plugin adds (payload.config.ts): the page's text lives in code.
  // An empty tabs field makes the plugin skip its "Content" tab, which would have nothing in it.
  fields: [{ type: 'tabs', tabs: [] }],
  hooks: {
    afterChange: [revalidateHook(['/services'])],
  },
};

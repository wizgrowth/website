import type { GlobalConfig } from 'payload';
import { allow, hideFromAdmin, publicRead } from '@/access/permissions';
import { revalidateHook } from '@/lib/revalidate';

export const Academy: GlobalConfig = {
  slug: 'academy',
  admin: { hidden: hideFromAdmin('academy') },
  access: {
    read: publicRead('academy'),
    update: allow('academy', 'update'),
  },
  // Only the SEO tab, which the SEO plugin adds (payload.config.ts): the page's text lives in code.
  // An empty tabs field makes the plugin skip its "Content" tab, which would have nothing in it.
  fields: [{ type: 'tabs', tabs: [] }],
  hooks: {
    afterChange: [revalidateHook(['/academy'])],
  },
};

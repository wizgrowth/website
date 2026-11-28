import type { GlobalConfig } from 'payload';
import { allow, hideFromAdmin, publicRead } from '@/access/permissions';
import { revalidateHook } from '@/lib/revalidate';

export const BlogHome: GlobalConfig = {
  slug: 'blog-home',
  admin: { hidden: hideFromAdmin('blogHome') },
  access: {
    read: publicRead('blogHome'),
    update: allow('blogHome', 'update'),
  },
  fields: [
    {
      name: 'title', // required
      type: 'text', // required
      required: true,
    },
  ],
  hooks: {
    afterChange: [revalidateHook(['/blog'])],
  },
};

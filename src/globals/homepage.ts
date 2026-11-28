import type { GlobalConfig } from 'payload';
import { allow, hideFromAdmin, publicRead } from '@/access/permissions';
import { revalidateHook } from '@/lib/revalidate';

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  admin: { hidden: hideFromAdmin('homepage') },
  access: {
    read: publicRead('homepage'),
    update: allow('homepage', 'update'),
  },
  fields: [
    {
      name: 'Title', // required
      type: 'text', // required
      required: true,
    },
  ],
  hooks: {
    afterChange: [revalidateHook(['/'])],
  },
};

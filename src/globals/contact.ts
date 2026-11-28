import type { GlobalConfig } from 'payload';
import { allow, hideFromAdmin, publicRead } from '@/access/permissions';
import { revalidateHook } from '@/lib/revalidate';

export const Contact: GlobalConfig = {
  slug: 'contact',
  admin: { hidden: hideFromAdmin('contact') },
  access: {
    read: publicRead('contact'),
    update: allow('contact', 'update'),
  },
  fields: [
    {
      name: 'Title', // required
      type: 'text', // required
      required: true,
    },
  ],
  hooks: {
    afterChange: [revalidateHook(['/contact'])],
  },
};

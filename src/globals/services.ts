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
  fields: [
    {
      name: 'Title', // required
      type: 'text', // required
      required: true,
    },
  ],
  hooks: {
    afterChange: [revalidateHook(['/services'])],
  },
};
